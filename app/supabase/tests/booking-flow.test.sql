-- 예약 흐름 테스트: 요청 → 시터 답 → 대화 → 둘 다 확정 → 다른 시터 닫힘. 권한(RLS)도 함께 확인한다.
-- 실행: supabase/tests/run.sh (로컬 PostgreSQL에서 supabase-stub.sql + 마이그레이션 + 이 파일)
\set ON_ERROR_STOP on

-- 사람: 보호자 G, 시터 S1·S2·S3, 상관없는 X
insert into auth.users (id) values
  ('00000000-0000-0000-0000-00000000000a'),
  ('00000000-0000-0000-0000-0000000000b1'),
  ('00000000-0000-0000-0000-0000000000b2'),
  ('00000000-0000-0000-0000-0000000000b3'),
  ('00000000-0000-0000-0000-00000000000f');

create schema test;
create function test.expect(cond boolean, what text) returns void language plpgsql as $$
begin
  if not coalesce(cond, false) then raise exception '실패: %', what; end if;
  raise notice '통과: %', what;
end $$;

create function test.expect_error(stmt text, what text) returns void language plpgsql as $$
begin
  begin
    execute stmt;
  exception when others then
    raise notice '통과: % (막힘: %)', what, sqlerrm;
    return;
  end;
  raise exception '실패: % (막혀야 하는데 됐어요)', what;
end $$;
grant execute on function test.expect(boolean, text) to authenticated;
grant execute on function test.expect_error(text, text) to authenticated;
grant usage on schema test to authenticated;

set role authenticated;

-- 각자 프로필
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-00000000000a', false);
insert into profiles (id, display_name) values (auth.uid(), '김하늘');
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-0000000000b1', false);
insert into profiles (id, display_name, is_sitter) values (auth.uid(), '이산책', true);
insert into sitter_profiles (user_id, intro_line) values (auth.uid(), '점심시간에 걸어요');
update sitter_profiles set price_30 = 12000, price_60 = 20000, price_90 = 28000 where user_id = auth.uid();
select test.expect_error($$update sitter_profiles set status = 'approved' where user_id = auth.uid()$$,
  '시터가 자기 승인 상태를 바꿀 수 없다');
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-0000000000b2', false);
insert into profiles (id, display_name, is_sitter) values (auth.uid(), '박걷기', true);
insert into sitter_profiles (user_id, price_60) values (auth.uid(), 18000);
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-0000000000b3', false);
insert into profiles (id, display_name, is_sitter) values (auth.uid(), '최동네', true);
insert into sitter_profiles (user_id, price_60) values (auth.uid(), 19000);
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-00000000000f', false);
insert into profiles (id, display_name) values (auth.uid(), '남남');
-- 가입 화면은 다시 눌러도 안전하게 저장해요: 프로필은 덮어쓰고, 시터 신청은 이미 있으면 그대로
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-0000000000b1', false);
insert into profiles (id, display_name, is_guardian, is_sitter) values (auth.uid(), '이산책', false, true)
  on conflict (id) do update set display_name = excluded.display_name, is_guardian = excluded.is_guardian, is_sitter = excluded.is_sitter;
insert into sitter_profiles (user_id) values (auth.uid()) on conflict (user_id) do nothing;
select test.expect((select price_60 = 20000 from sitter_profiles where user_id = auth.uid()),
  '가입을 다시 저장해도 시터 정보(가격)가 지워지지 않는다');
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-00000000000f', false);
select test.expect_error($$insert into profiles (id, display_name) values ('00000000-0000-0000-0000-0000000000b1', '사칭')$$,
  '남의 프로필을 만들 수 없다');

-- 보호자: 강아지, 주소, 요청(한 번, 60분), 시터 세 명에게 한 번에
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-00000000000a', false);
insert into dogs (id, owner_id, name, size) values ('00000000-0000-0000-0000-0000000000d1', auth.uid(), '보리', 'small');
insert into addresses (id, owner_id, road_address, pickup_note, is_default)
  values ('00000000-0000-0000-0000-0000000000ad', auth.uid(), '서울 강남구 역삼로 1', '공동현관 호출 101', true);
insert into booking_requests (id, guardian_id, duration_min, schedule, start_date, end_date, address_id, pickup_note)
  values ('00000000-0000-0000-0000-0000000000e1', auth.uid(), 60, 'once', '2027-01-08', '2027-01-08',
          '00000000-0000-0000-0000-0000000000ad', '공동현관 호출 101, 오늘은 경비실에 열쇠');
insert into booking_request_dogs values ('00000000-0000-0000-0000-0000000000e1', '00000000-0000-0000-0000-0000000000d1');
insert into booking_request_slots (request_id, day, start_time) values ('00000000-0000-0000-0000-0000000000e1', '2027-01-08', '15:00');
select test.expect_error($$insert into booking_request_slots (request_id, day, start_time) values ('00000000-0000-0000-0000-0000000000e1', '2027-01-09', '15:10')$$,
  '시간은 15분 단위만');
insert into request_targets (id, request_id, sitter_id) values
  ('00000000-0000-0000-0000-0000000000c1', '00000000-0000-0000-0000-0000000000e1', '00000000-0000-0000-0000-0000000000b1'),
  ('00000000-0000-0000-0000-0000000000c2', '00000000-0000-0000-0000-0000000000e1', '00000000-0000-0000-0000-0000000000b2'),
  ('00000000-0000-0000-0000-0000000000c3', '00000000-0000-0000-0000-0000000000e1', '00000000-0000-0000-0000-0000000000b3');

-- 상관없는 사람은 요청도 주소도 못 본다
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-00000000000f', false);
select test.expect((select count(*) from booking_requests) = 0, '상관없는 사람은 요청을 못 본다');
select test.expect((select count(*) from addresses) = 0, '남의 주소는 안 보인다');
select test.expect_error($$insert into request_targets (request_id, sitter_id) values ('00000000-0000-0000-0000-0000000000e1', '00000000-0000-0000-0000-0000000000b1')$$,
  '남의 요청에 시터를 넣을 수 없다');

-- 시터 S2는 거절, S1은 대화창 열기. S3는 답하지 않음
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-0000000000b2', false);
select test.expect((select count(*) from booking_requests) = 1, '요청받은 시터는 요청을 본다');
select test.expect((select count(*) from request_targets) = 1, '시터는 자기 줄만 본다(다른 시터 목록은 안 보임)');
select respond_to_request('00000000-0000-0000-0000-0000000000c2', 'declined');
select test.expect_error($$insert into messages (target_id, sender_id, body) values ('00000000-0000-0000-0000-0000000000c2', auth.uid(), '안녕하세요')$$,
  '거절한 대화에는 쓸 수 없다');

select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-0000000000b1', false);
select test.expect_error($$select respond_to_request('00000000-0000-0000-0000-0000000000c2', 'opened')$$,
  '다른 시터의 요청에 답할 수 없다');
select respond_to_request('00000000-0000-0000-0000-0000000000c1', 'opened');
insert into messages (target_id, sender_id, body) values ('00000000-0000-0000-0000-0000000000c1', auth.uid(), '보리 산책 가능해요!');

select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-00000000000a', false);
select test.expect((select count(*) from request_targets where status = 'opened') = 1, '보호자는 대화가 열린 걸 본다');
insert into messages (target_id, sender_id, body) values ('00000000-0000-0000-0000-0000000000c1', auth.uid(), '감사해요, 잘 부탁드려요');

-- 확정: 보호자 먼저 → 안내 메시지, 아직 pending
select confirm_booking('00000000-0000-0000-0000-0000000000c1');
select test.expect((select status = 'pending' from bookings), '한쪽만 확정하면 아직 대기');
select test.expect((select price_per_walk = 20000 from bookings), '시터의 60분 가격으로 예약');
select test.expect(exists (select 1 from messages where sender_id is null and body like '김하늘 보호자님이 산책을 확정했어요%'),
  '보호자가 먼저 확정하면 대화에 안내가 남는다');

select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-00000000000f', false);
select test.expect((select count(*) from messages) = 0, '상관없는 사람은 대화를 못 본다');
select test.expect_error($$select confirm_booking('00000000-0000-0000-0000-0000000000c1')$$, '상관없는 사람은 확정할 수 없다');

-- 시터도 확정 → 예약 완료, 답하지 않은 S3는 닫힘
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-0000000000b1', false);
select confirm_booking('00000000-0000-0000-0000-0000000000c1');
select test.expect((select status = 'confirmed' and confirmed_at is not null from bookings), '둘 다 확정하면 예약 완료');

select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-0000000000b3', false);
select test.expect((select status = 'closed' from request_targets), '다른 시터의 요청은 자동으로 닫힌다');
select test.expect_error($$select respond_to_request('00000000-0000-0000-0000-0000000000c3', 'opened')$$,
  '닫힌 요청에는 답할 수 없다');

select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-00000000000a', false);
select test.expect_error($$select confirm_booking('00000000-0000-0000-0000-0000000000c1')$$, '이미 확정된 예약은 다시 확정할 수 없다');
select test.expect((select count(*) from bookings) = 1, '보호자는 자기 예약을 본다');


select test.expect(not has_function_privilege('anon', 'private.is_target_participant(uuid)', 'execute')
  and not exists (select 1 from pg_proc p join pg_namespace n on n.oid = p.pronamespace
                  where n.nspname = 'public' and p.proname like 'is\_%'),
  '정책용 확인 함수는 API에 노출되지 않는다(private 스키마, 로그인 안 한 사람 실행 불가)');
select test.expect(true, '모든 예약 흐름 테스트 통과');
