-- 모두돌봄 첫 스키마: 계정, 강아지, 주소, 시터 설정, 예약 요청 → 대화 → 둘 다 확정, 산책 기록, 후기.
-- 근거 문서: docs/product/booking-flow.md, docs/product/matching.md, docs/business/operations.md
--
-- 흐름
--   보호자가 booking_requests를 만들고, 고른 시터마다 request_targets 한 줄씩 만든다(한 번에 여러 명).
--   시터가 대화창을 열면 target.status = 'opened', 그 target에 messages가 쌓인다.
--   confirm_booking()으로 보호자와 시터가 각각 확정한다. 둘 다 확정하면 bookings.status = 'confirmed',
--   같은 요청의 다른 target은 'closed'로 닫힌다. (결제는 이 순간에 붙인다: 다음 단계)
--   산책 한 번 한 번이 walks. 반복 예약은 walks가 여러 줄.

-- ─── 공용 ───────────────────────────────────────────────────────────────

create type public.dog_size as enum ('small', 'medium', 'large');
create type public.schedule_kind as enum ('once', 'repeat');
create type public.target_status as enum ('pending', 'opened', 'declined', 'closed');
create type public.booking_status as enum ('pending', 'confirmed', 'canceled', 'completed');
create type public.walk_status as enum ('scheduled', 'walking', 'done', 'canceled', 'no_show_sitter', 'no_show_guardian');
create type public.sitter_status as enum ('applied', 'approved', 'suspended', 'withdrawn');

-- ─── 계정 ───────────────────────────────────────────────────────────────

-- 로그인한 사람 한 명. 보호자이면서 시터일 수 있다.
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null check (char_length(display_name) between 1 and 20),
  photo_path text,
  is_guardian boolean not null default true,
  is_sitter boolean not null default false,
  identity_verified_at timestamptz,          -- 휴대폰 본인 인증
  -- 거주지 인증: 동네는 GPS, 같은 아파트는 주소 API의 건물(단지) 번호로 맞춘다
  neighborhood text,                          -- 예: 역삼동
  complex_id text,                            -- 같은 아파트 판단용(도로명주소 건물관리번호 등)
  complex_name text,                          -- 예: 역삼래미안
  residence_verified_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.dogs (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles (id) on delete cascade,
  name text not null check (char_length(name) between 1 and 20),
  size public.dog_size not null,
  breed text,
  birth_year int check (birth_year between 1990 and 2100),
  notes text,                                 -- 성격, 주의 사항
  photo_path text,
  created_at timestamptz not null default now()
);
create index on public.dogs (owner_id);

-- 보호자의 주소. 기본 주소 하나에 두 번째, 세 번째 주소가 더 있을 수 있다.
create table public.addresses (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles (id) on delete cascade,
  label text not null default '집',
  road_address text not null,
  detail text,
  complex_id text,
  lat double precision,
  lng double precision,
  pickup_note text,                           -- 저장된 픽업 안내. 예약할 때 바꿀 수 있다
  is_default boolean not null default false,
  created_at timestamptz not null default now()
);
create index on public.addresses (owner_id);
create unique index addresses_one_default on public.addresses (owner_id) where is_default;

-- ─── 시터 ───────────────────────────────────────────────────────────────

-- 시터가 직접 정하는 것: 가격, 예약 마감, 무료 취소 기한. 승인 상태와 노쇼 기록.
create table public.sitter_profiles (
  user_id uuid primary key references public.profiles (id) on delete cascade,
  intro_line text check (char_length(intro_line) <= 40),   -- 검색 결과의 한 줄 소개
  bio text,
  price_30 int check (price_30 > 0),
  price_60 int check (price_60 > 0),
  price_90 int check (price_90 > 0),
  booking_deadline_days int not null default 0 check (booking_deadline_days in (0, 1, 2, 3)),
  free_cancel_days int not null default 1 check (free_cancel_days in (1, 2, 3, 7)),
  status public.sitter_status not null default 'applied',
  approved_at timestamptz,
  suspended_until timestamptz,                -- 노쇼 두 번째: 30일 활동 정지
  rank_penalty_until timestamptz,             -- 노쇼 첫 번째: 7일 검색 순위 낮추기
  created_at timestamptz not null default now()
);

-- 매주 일할 수 있는 요일과 시간(0=일요일).
create table public.sitter_weekly_hours (
  id uuid primary key default gen_random_uuid(),
  sitter_id uuid not null references public.sitter_profiles (user_id) on delete cascade,
  weekday int not null check (weekday between 0 and 6),
  start_time time not null,
  end_time time not null check (end_time > start_time)
);
create index on public.sitter_weekly_hours (sitter_id);

-- 캘린더에서 날짜별로 "일할 수 있어요/쉬어요"만 바꾼다.
create table public.sitter_day_overrides (
  sitter_id uuid not null references public.sitter_profiles (user_id) on delete cascade,
  day date not null,
  available boolean not null,
  primary key (sitter_id, day)
);

-- ─── 예약 요청 ──────────────────────────────────────────────────────────

create table public.booking_requests (
  id uuid primary key default gen_random_uuid(),
  guardian_id uuid not null references public.profiles (id) on delete cascade,
  duration_min int not null check (duration_min in (30, 60, 90)),
  schedule public.schedule_kind not null,
  start_date date not null,
  end_date date,                              -- 반복 예약은 없을 수 있다(종료일 없는 반복)
  address_id uuid references public.addresses (id) on delete set null,
  pickup_note text,                           -- 이번 예약의 픽업 안내(주소에 저장된 것을 고친 값)
  is_urgent boolean not null default false,
  created_at timestamptz not null default now(),
  check (end_date is null or end_date >= start_date),
  check (schedule = 'repeat' or end_date is not null)
);
create index on public.booking_requests (guardian_id);

create table public.booking_request_dogs (
  request_id uuid not null references public.booking_requests (id) on delete cascade,
  dog_id uuid not null references public.dogs (id) on delete cascade,
  primary key (request_id, dog_id)
);

-- 언제 걷는지. 한 번은 날짜마다, 반복은 요일마다 한 줄. 날짜(요일)마다 시간이 다를 수 있다.
create table public.booking_request_slots (
  id uuid primary key default gen_random_uuid(),
  request_id uuid not null references public.booking_requests (id) on delete cascade,
  day date,
  weekday int check (weekday between 0 and 6),
  start_time time not null check (extract(minute from start_time)::int % 15 = 0),
  check ((day is null) <> (weekday is null))
);
create index on public.booking_request_slots (request_id);

-- 한 요청을 받은 시터 한 명. 시터가 대화창을 열면 opened, 거절하면 declined,
-- 다른 시터와 확정되면 closed. 대화(messages)는 이 줄에 붙는다.
create table public.request_targets (
  id uuid primary key default gen_random_uuid(),
  request_id uuid not null references public.booking_requests (id) on delete cascade,
  sitter_id uuid not null references public.sitter_profiles (user_id) on delete cascade,
  status public.target_status not null default 'pending',
  is_new_sitter_slot boolean not null default false,  -- 신규 시터 노출 보장으로 들어간 자리
  responded_at timestamptz,
  created_at timestamptz not null default now(),
  unique (request_id, sitter_id)
);
create index on public.request_targets (sitter_id, status);

create table public.messages (
  id uuid primary key default gen_random_uuid(),
  target_id uuid not null references public.request_targets (id) on delete cascade,
  sender_id uuid references public.profiles (id) on delete set null,  -- null이면 시스템 안내
  body text not null check (char_length(body) between 1 and 2000),
  created_at timestamptz not null default now()
);
create index on public.messages (target_id, created_at);

-- ─── 예약 확정 ──────────────────────────────────────────────────────────

-- 보호자와 시터가 둘 다 확정해야 confirmed. 한쪽만 확정하고 3시간이 지나면 풀린다(예약 작업으로 처리).
create table public.bookings (
  id uuid primary key default gen_random_uuid(),
  target_id uuid not null unique references public.request_targets (id) on delete cascade,
  request_id uuid not null references public.booking_requests (id) on delete cascade,
  guardian_id uuid not null references public.profiles (id),
  sitter_id uuid not null references public.sitter_profiles (user_id),
  price_per_walk int not null check (price_per_walk > 0),  -- 확정 시점의 시터 가격
  guardian_confirmed_at timestamptz,
  sitter_confirmed_at timestamptz,
  confirmed_at timestamptz,
  status public.booking_status not null default 'pending',
  created_at timestamptz not null default now()
);
create index on public.bookings (guardian_id);
create index on public.bookings (sitter_id);
-- 한 요청에는 확정된 예약이 하나만
create unique index bookings_one_confirmed_per_request
  on public.bookings (request_id) where status in ('confirmed', 'completed');

-- ─── 산책 ───────────────────────────────────────────────────────────────

create table public.walks (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.bookings (id) on delete cascade,
  scheduled_at timestamptz not null,
  started_at timestamptz,
  ended_at timestamptz,
  status public.walk_status not null default 'scheduled',
  distance_m int,
  sitter_comment text,
  created_at timestamptz not null default now()
);
create index on public.walks (booking_id, scheduled_at);

-- 산책 중 GPS 위치. 보호자는 실시간으로 보고, 끝나면 경로가 된다.
create table public.walk_points (
  id bigint generated always as identity primary key,
  walk_id uuid not null references public.walks (id) on delete cascade,
  recorded_at timestamptz not null,
  lat double precision not null,
  lng double precision not null,
  accuracy_m real
);
create index on public.walk_points (walk_id, recorded_at);

-- 산책 소식: 배변, 사진.
create table public.walk_events (
  id uuid primary key default gen_random_uuid(),
  walk_id uuid not null references public.walks (id) on delete cascade,
  kind text not null check (kind in ('pee', 'poop', 'photo')),
  photo_path text,
  happened_at timestamptz not null default now(),
  check (kind <> 'photo' or photo_path is not null)
);
create index on public.walk_events (walk_id);

create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  walk_id uuid not null unique references public.walks (id) on delete cascade,
  guardian_id uuid not null references public.profiles (id),
  sitter_id uuid not null references public.sitter_profiles (user_id),
  rating int not null check (rating between 1 and 5),
  body text,
  share_to_social boolean not null default true,  -- 기본으로 켜짐(booking-flow.md)
  created_at timestamptz not null default now()
);
create index on public.reviews (sitter_id);

-- ─── 권한 확인 함수 ─────────────────────────────────────────────────────
-- 정책끼리 서로를 읽다가 무한히 도는 것을 막으려고, 확인은 security definer 함수로 한다.

create function public.is_request_guardian(p_request uuid)
returns boolean language sql stable security definer set search_path = ''
as $$ select exists (select 1 from public.booking_requests r where r.id = p_request and r.guardian_id = auth.uid()) $$;

create function public.is_request_sitter(p_request uuid)
returns boolean language sql stable security definer set search_path = ''
as $$ select exists (select 1 from public.request_targets t where t.request_id = p_request and t.sitter_id = auth.uid()) $$;

-- 대화 참여자: 그 요청의 보호자, 또는 그 줄의 시터. 시터가 대화창을 연 뒤부터.
create function public.is_target_participant(p_target uuid)
returns boolean language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.request_targets t
    join public.booking_requests r on r.id = t.request_id
    where t.id = p_target and (t.sitter_id = auth.uid() or r.guardian_id = auth.uid())
  )
$$;

create function public.is_walk_participant(p_walk uuid)
returns boolean language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.walks w join public.bookings b on b.id = w.booking_id
    where w.id = p_walk and auth.uid() in (b.guardian_id, b.sitter_id)
  )
$$;

create function public.is_walk_sitter(p_walk uuid)
returns boolean language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.walks w join public.bookings b on b.id = w.booking_id
    where w.id = p_walk and b.sitter_id = auth.uid()
  )
$$;

-- ─── 행 수준 보안(RLS) ──────────────────────────────────────────────────

alter table public.profiles enable row level security;
alter table public.dogs enable row level security;
alter table public.addresses enable row level security;
alter table public.sitter_profiles enable row level security;
alter table public.sitter_weekly_hours enable row level security;
alter table public.sitter_day_overrides enable row level security;
alter table public.booking_requests enable row level security;
alter table public.booking_request_dogs enable row level security;
alter table public.booking_request_slots enable row level security;
alter table public.request_targets enable row level security;
alter table public.messages enable row level security;
alter table public.bookings enable row level security;
alter table public.walks enable row level security;
alter table public.walk_points enable row level security;
alter table public.walk_events enable row level security;
alter table public.reviews enable row level security;

-- 프로필, 강아지, 시터 정보, 후기는 앱 안에서 서로 보인다(소셜, 시터 프로필).
create policy "로그인하면 프로필을 본다" on public.profiles for select to authenticated using (true);
create policy "내 프로필을 만든다" on public.profiles for insert to authenticated with check (id = auth.uid());
create policy "내 프로필을 고친다" on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

create policy "로그인하면 강아지를 본다" on public.dogs for select to authenticated using (true);
create policy "내 강아지를 관리한다" on public.dogs for all to authenticated using (owner_id = auth.uid()) with check (owner_id = auth.uid());

-- 주소와 공동현관 정보는 본인만. 확정된 시터에게는 산책 당일에만 따로 보여 준다(다음 단계).
create policy "내 주소만 본다" on public.addresses for all to authenticated using (owner_id = auth.uid()) with check (owner_id = auth.uid());

create policy "로그인하면 시터 정보를 본다" on public.sitter_profiles for select to authenticated using (true);
create policy "내 시터 정보를 만든다" on public.sitter_profiles for insert to authenticated
  with check (user_id = auth.uid() and status = 'applied' and approved_at is null);
-- 가격, 소개, 예약·취소 규정만 시터가 고친다. 승인 상태와 패널티는 운영자(서비스 키)만.
create policy "내 시터 정보를 고친다" on public.sitter_profiles for update to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());
revoke update on public.sitter_profiles from authenticated;
grant update (intro_line, bio, price_30, price_60, price_90, booking_deadline_days, free_cancel_days)
  on public.sitter_profiles to authenticated;

create policy "로그인하면 일하는 시간을 본다" on public.sitter_weekly_hours for select to authenticated using (true);
create policy "내 일하는 시간을 관리한다" on public.sitter_weekly_hours for all to authenticated
  using (sitter_id = auth.uid()) with check (sitter_id = auth.uid());
create policy "로그인하면 쉬는 날을 본다" on public.sitter_day_overrides for select to authenticated using (true);
create policy "내 쉬는 날을 관리한다" on public.sitter_day_overrides for all to authenticated
  using (sitter_id = auth.uid()) with check (sitter_id = auth.uid());

create policy "요청의 보호자와 받은 시터가 본다" on public.booking_requests for select to authenticated
  using (guardian_id = auth.uid() or public.is_request_sitter(id));
create policy "보호자가 요청을 만든다" on public.booking_requests for insert to authenticated with check (guardian_id = auth.uid());
create policy "보호자가 요청을 지운다" on public.booking_requests for delete to authenticated using (guardian_id = auth.uid());

create policy "요청의 강아지를 본다" on public.booking_request_dogs for select to authenticated
  using (public.is_request_guardian(request_id) or public.is_request_sitter(request_id));
create policy "보호자가 내 강아지를 넣는다" on public.booking_request_dogs for insert to authenticated
  with check (public.is_request_guardian(request_id)
              and exists (select 1 from public.dogs d where d.id = dog_id and d.owner_id = auth.uid()));

create policy "요청의 시간을 본다" on public.booking_request_slots for select to authenticated
  using (public.is_request_guardian(request_id) or public.is_request_sitter(request_id));
create policy "보호자가 시간을 넣는다" on public.booking_request_slots for insert to authenticated
  with check (public.is_request_guardian(request_id));

create policy "보호자와 그 시터가 본다" on public.request_targets for select to authenticated
  using (sitter_id = auth.uid() or public.is_request_guardian(request_id));
create policy "보호자가 시터에게 요청한다" on public.request_targets for insert to authenticated
  with check (public.is_request_guardian(request_id) and status = 'pending');
-- 시터의 대화창 열기/거절은 respond_to_request()로만 한다.

create policy "대화 참여자가 본다" on public.messages for select to authenticated
  using (public.is_target_participant(target_id));
create policy "열린 대화에 참여자가 쓴다" on public.messages for insert to authenticated
  with check (
    sender_id = auth.uid()
    and public.is_target_participant(target_id)
    and exists (select 1 from public.request_targets t where t.id = target_id and t.status = 'opened')
  );

create policy "예약 당사자가 본다" on public.bookings for select to authenticated
  using (auth.uid() in (guardian_id, sitter_id));
-- 예약은 confirm_booking()으로만 만들고 바꾼다.

create policy "산책 당사자가 본다" on public.walks for select to authenticated using (public.is_walk_participant(id));
create policy "산책 위치를 당사자가 본다" on public.walk_points for select to authenticated using (public.is_walk_participant(walk_id));
create policy "시터가 산책 위치를 남긴다" on public.walk_points for insert to authenticated with check (public.is_walk_sitter(walk_id));
create policy "산책 소식을 당사자가 본다" on public.walk_events for select to authenticated using (public.is_walk_participant(walk_id));
create policy "시터가 산책 소식을 남긴다" on public.walk_events for insert to authenticated with check (public.is_walk_sitter(walk_id));

create policy "로그인하면 후기를 본다" on public.reviews for select to authenticated using (true);
create policy "그 산책의 보호자가 후기를 쓴다" on public.reviews for insert to authenticated
  with check (
    guardian_id = auth.uid()
    and exists (
      select 1 from public.walks w join public.bookings b on b.id = w.booking_id
      where w.id = walk_id and b.guardian_id = auth.uid() and b.sitter_id = reviews.sitter_id and w.status = 'done'
    )
  );

-- ─── 흐름 함수 ──────────────────────────────────────────────────────────

-- 시터가 요청에 답한다: 'opened'(대화창 열기) 또는 'declined'(거절).
create function public.respond_to_request(p_target uuid, p_answer public.target_status)
returns public.request_targets
language plpgsql security definer set search_path = ''
as $$
declare
  t public.request_targets;
begin
  if p_answer not in ('opened', 'declined') then
    raise exception '대화창 열기 또는 거절만 할 수 있어요';
  end if;

  update public.request_targets
     set status = p_answer, responded_at = now()
   where id = p_target and sitter_id = auth.uid() and status = 'pending'
  returning * into t;

  if t.id is null then
    raise exception '답할 수 있는 요청이 아니에요';
  end if;
  return t;
end;
$$;

-- 보호자나 시터가 확정을 누른다. 둘 다 누르면 예약이 확정되고, 같은 요청의 다른 시터는 닫힌다.
-- 한쪽만 눌렀을 때와 둘 다 눌렀을 때 대화에 안내 메시지를 남긴다(booking-flow.md 8절).
create function public.confirm_booking(p_target uuid)
returns public.bookings
language plpgsql security definer set search_path = ''
as $$
declare
  t public.request_targets;
  r public.booking_requests;
  sp public.sitter_profiles;
  b public.bookings;
  me uuid := auth.uid();
  my_side text;
  price int;
  guardian_name text;
  sitter_name text;
begin
  select * into t from public.request_targets where id = p_target for update;
  if t.id is null or t.status <> 'opened' then
    raise exception '열린 대화에서만 확정할 수 있어요';
  end if;
  select * into r from public.booking_requests where id = t.request_id;

  if me = r.guardian_id then
    my_side := 'guardian';
  elsif me = t.sitter_id then
    my_side := 'sitter';
  else
    raise exception '이 예약의 보호자나 시터만 확정할 수 있어요';
  end if;

  select * into sp from public.sitter_profiles where user_id = t.sitter_id;
  price := case r.duration_min when 30 then sp.price_30 when 60 then sp.price_60 else sp.price_90 end;
  if price is null then
    raise exception '시터가 이 산책 길이의 가격을 아직 정하지 않았어요';
  end if;

  insert into public.bookings (target_id, request_id, guardian_id, sitter_id, price_per_walk)
  values (t.id, r.id, r.guardian_id, t.sitter_id, price)
  on conflict (target_id) do nothing;

  select * into b from public.bookings where target_id = t.id for update;
  if b.status <> 'pending' then
    raise exception '이미 확정됐거나 취소된 예약이에요';
  end if;

  if my_side = 'guardian' then
    update public.bookings set guardian_confirmed_at = coalesce(guardian_confirmed_at, now())
     where id = b.id returning * into b;
  else
    update public.bookings set sitter_confirmed_at = coalesce(sitter_confirmed_at, now())
     where id = b.id returning * into b;
  end if;

  select display_name into guardian_name from public.profiles where id = r.guardian_id;
  select display_name into sitter_name from public.profiles where id = t.sitter_id;

  if b.guardian_confirmed_at is not null and b.sitter_confirmed_at is not null then
    update public.bookings set status = 'confirmed', confirmed_at = now() where id = b.id returning * into b;
    update public.request_targets set status = 'closed'
     where request_id = r.id and id <> t.id and status in ('pending', 'opened');
    update public.bookings set status = 'canceled'
     where request_id = r.id and id <> b.id and status = 'pending';
    insert into public.messages (target_id, sender_id, body)
    values (t.id, null, '예약이 확정됐어요.');
  elsif my_side = 'guardian' then
    insert into public.messages (target_id, sender_id, body)
    values (t.id, null, guardian_name || ' 보호자님이 산책을 확정했어요. 확정을 누르면 예약이 완료돼요.');
  else
    insert into public.messages (target_id, sender_id, body)
    values (t.id, null, sitter_name || ' 시터님이 산책을 확정했어요. 확정을 누르면 예약이 완료되고 결제돼요.');
  end if;

  return b;
end;
$$;

revoke execute on function public.respond_to_request(uuid, public.target_status) from public, anon;
revoke execute on function public.confirm_booking(uuid) from public, anon;
grant execute on function public.respond_to_request(uuid, public.target_status) to authenticated;
grant execute on function public.confirm_booking(uuid) to authenticated;
