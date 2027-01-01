-- 시터 서비스 설정(캔버스 15-1)과 사는 곳, 운영자 승인.
alter table public.sitter_profiles
  add column is_visible boolean not null default true,            -- 보호자 검색에 보이기
  add column accepts_repeat boolean not null default true,        -- 매주 반복 예약 받기
  add column accepts_two boolean not null default true,           -- 한 집 두 마리 함께
  add column accepts_sizes public.dog_size[] not null default '{small,medium}' check (cardinality(accepts_sizes) > 0),
  add column max_walks_per_day int not null default 3 check (max_walks_per_day between 1 and 8);

-- 사는 곳. 이웃에게 집이 드러나면 안 되므로 공개 표(sitter_profiles)와 나눈다. 본인과 운영자만 읽는다.
create table public.sitter_homes (
  user_id uuid primary key references public.sitter_profiles (user_id) on delete cascade,
  road_address text not null check (char_length(road_address) between 1 and 200),
  dong_code text not null check (dong_code ~ '^[0-9]{10}$'),
  dong_name text not null,
  complex_id text,
  building_name text,
  show_same_complex boolean not null default false,  -- 같은 아파트 보호자에게 "같은 아파트"로 보이기(시터가 켬)
  verified_at timestamptz,                            -- 운영자가 거주지를 확인한 때. 주소를 바꾸면 풀린다
  updated_at timestamptz not null default now()
);
alter table public.sitter_homes enable row level security;
revoke all on public.sitter_homes from public, anon, authenticated;
grant select on public.sitter_homes to authenticated;
create policy "내 사는 곳만 본다" on public.sitter_homes for select to authenticated using (user_id = auth.uid());

-- 서비스 설정을 한 번에 저장한다. 중간에 실패하면 아무것도 바뀌지 않는다.
-- 승인 상태, 패널티, 거주지 확인은 여기서 바꿀 수 없다.
create function public.save_sitter_settings(p jsonb)
returns void
language plpgsql security definer set search_path = ''
as $$
declare
  me uuid := auth.uid();
  home jsonb := p -> 'home';
begin
  if jsonb_typeof(p -> 'hours') is distinct from 'array' or jsonb_array_length(p -> 'hours') = 0 then
    raise exception '일하는 요일을 하나 이상 골라 주세요';
  end if;
  if exists (
    select 1 from jsonb_to_recordset(p -> 'hours') as h (weekday int, start_time time, end_time time)
    where h.start_time < time '06:00' or h.end_time > time '22:00' or h.end_time - h.start_time < interval '1 hour'
       or extract(minute from h.start_time)::int % 30 <> 0 or extract(minute from h.end_time)::int % 30 <> 0
       or h.weekday is null or h.start_time is null or h.end_time is null
  ) or (select count(*) <> count(distinct h.weekday) from jsonb_to_recordset(p -> 'hours') as h (weekday int)) then
    raise exception '일하는 시간을 다시 확인해 주세요';
  end if;
  if (p ->> 'price_30')::int is null or (p ->> 'price_60')::int is null or (p ->> 'price_90')::int is null then
    raise exception '가격을 정해 주세요';
  end if;

  update public.sitter_profiles set
    intro_line = nullif(btrim(p ->> 'intro_line'), ''),
    price_30 = (p ->> 'price_30')::int,
    price_60 = (p ->> 'price_60')::int,
    price_90 = (p ->> 'price_90')::int,
    booking_deadline_days = (p ->> 'booking_deadline_days')::int,
    free_cancel_days = (p ->> 'free_cancel_days')::int,
    is_visible = (p ->> 'is_visible')::boolean,
    accepts_repeat = (p ->> 'accepts_repeat')::boolean,
    accepts_two = (p ->> 'accepts_two')::boolean,
    accepts_sizes = array(select jsonb_array_elements_text(p -> 'accepts_sizes')::public.dog_size),
    max_walks_per_day = (p ->> 'max_walks_per_day')::int
  where user_id = me;
  if not found then
    raise exception '시터로 신청한 사람만 저장할 수 있어요';
  end if;

  delete from public.sitter_weekly_hours where sitter_id = me;
  insert into public.sitter_weekly_hours (sitter_id, weekday, start_time, end_time)
  select me, h.weekday, h.start_time, h.end_time
    from jsonb_to_recordset(p -> 'hours') as h (weekday int, start_time time, end_time time);

  insert into public.sitter_homes as s (user_id, road_address, dong_code, dong_name, complex_id, building_name, show_same_complex)
  values (me, home ->> 'road_address', home ->> 'dong_code', home ->> 'dong_name', home ->> 'complex_id', home ->> 'building_name',
          coalesce((home ->> 'show_same_complex')::boolean, false))
  on conflict (user_id) do update set
    road_address = excluded.road_address,
    dong_code = excluded.dong_code,
    dong_name = excluded.dong_name,
    complex_id = excluded.complex_id,
    building_name = excluded.building_name,
    show_same_complex = excluded.show_same_complex,
    verified_at = case when s.road_address = excluded.road_address and s.complex_id is not distinct from excluded.complex_id
                       then s.verified_at end,
    updated_at = now();
end;
$$;
revoke execute on function public.save_sitter_settings(jsonb) from public, anon;
grant execute on function public.save_sitter_settings(jsonb) to authenticated;

-- 운영자가 시터를 승인한다. Supabase SQL 편집기에서: select private.approve_sitter('사용자 ID');
create function private.approve_sitter(p_user uuid)
returns text
language plpgsql set search_path = ''
as $$
begin
  if not exists (select 1 from public.sitter_homes where user_id = p_user)
     or not exists (select 1 from public.sitter_weekly_hours where sitter_id = p_user) then
    raise exception '아직 서비스 설정을 마치지 않은 시터예요';
  end if;
  update public.sitter_profiles set status = 'approved', approved_at = now() where user_id = p_user and status = 'applied';
  if not found then
    raise exception '심사를 기다리는 시터가 아니에요';
  end if;
  update public.sitter_homes set verified_at = now() where user_id = p_user;
  return (select display_name from public.profiles where id = p_user) || ' 시터를 승인했어요';
end;
$$;
revoke execute on function private.approve_sitter(uuid) from public, anon, authenticated;
