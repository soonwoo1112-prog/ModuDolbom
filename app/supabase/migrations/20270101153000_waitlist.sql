-- 아직 열지 않은 동네의 대기 신청. 근거: docs/research/reviews-2026-12.md 3-2절
-- 연락처가 들어 있으므로 앱에서는 아무도 이 표를 직접 읽거나 쓸 수 없다.
-- 신청은 join_waitlist(), 인원수는 waitlist_count()로만 한다. 목록은 운영자(대시보드, 서비스 키)만 본다.

create table public.waitlist_signups (
  id uuid primary key default gen_random_uuid(),
  dong_code text not null check (dong_code ~ '^11[0-9]{8}$'),   -- 서울 법정동 코드
  dong_name text not null check (char_length(dong_name) between 1 and 20),  -- 운영자가 읽기 쉽게
  role text not null check (role in ('guardian', 'sitter')),
  contact text not null check (
    contact ~ '^01[016789][0-9]{7,8}$'
    or (contact ~ '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$' and char_length(contact) <= 254)
  ),
  consented_at timestamptz not null default now(),               -- 개인정보 수집에 동의한 때
  created_at timestamptz not null default now(),
  unique (dong_code, contact)                                    -- 같은 이웃은 한 번만 센다
);

alter table public.waitlist_signups enable row level security;
revoke all on public.waitlist_signups from public, anon, authenticated;

create function public.waitlist_count(p_dong_code text)
returns int language sql stable security definer set search_path = ''
as $$ select count(*)::int from public.waitlist_signups where dong_code = p_dong_code $$;

-- 신청하고 그 동네의 인원수를 돌려준다. 이미 신청한 연락처면 그대로 둔다.
create function public.join_waitlist(p_dong_code text, p_dong_name text, p_role text, p_contact text, p_consent boolean)
returns int
language plpgsql security definer set search_path = ''
as $$
declare
  v_contact text := lower(btrim(p_contact));
begin
  if p_consent is distinct from true then
    raise exception '개인정보 수집에 동의해야 신청할 수 있어요';
  end if;
  if position('@' in v_contact) = 0 then
    v_contact := regexp_replace(regexp_replace(v_contact, '[^0-9]', '', 'g'), '^820?', '0');
  end if;

  insert into public.waitlist_signups (dong_code, dong_name, role, contact)
  values (p_dong_code, p_dong_name, p_role, v_contact)
  on conflict (dong_code, contact) do nothing;

  return public.waitlist_count(p_dong_code);
end;
$$;

revoke execute on function public.waitlist_count(text) from public;
revoke execute on function public.join_waitlist(text, text, text, text, boolean) from public;
grant execute on function public.waitlist_count(text) to anon, authenticated;
grant execute on function public.join_waitlist(text, text, text, text, boolean) to anon, authenticated;
