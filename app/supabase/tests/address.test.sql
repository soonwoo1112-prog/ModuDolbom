-- 만나는 곳: 공동현관 비밀번호는 본인만 본다. booking-flow.test.sql의 사람과 요청을 이어서 쓴다.
reset role;
set role authenticated;
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-00000000000a', false);
update addresses set entry_method = 'code', entry_code = '#1203*', dong_code = '1165010700', dong_name = '반포동'
  where id = '00000000-0000-0000-0000-0000000000ad';
select test.expect((select entry_code = '#1203*' from addresses where id = '00000000-0000-0000-0000-0000000000ad'), '보호자는 자기 공동현관 비밀번호를 본다');
select test.expect_error($$update addresses set entry_method = 'open' where id = '00000000-0000-0000-0000-0000000000ad'$$, '열려 있는 현관에는 비밀번호를 남기지 않는다');
select test.expect_error($$update addresses set entry_method = 'key' where id = '00000000-0000-0000-0000-0000000000ad'$$, '들어오는 방법은 세 가지만');
select test.expect_error($$update addresses set pickup_note = repeat('가', 301) where id = '00000000-0000-0000-0000-0000000000ad'$$, '픽업 안내는 300자까지');
select test.expect_error($$insert into addresses (owner_id, road_address, is_default) values (auth.uid(), '서울 서초구 신반포로 1', true)$$, '기본 주소는 하나만');

-- 확정된 시터(S1)도 주소 표에서는 볼 수 없다
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-0000000000b1', false);
select test.expect((select count(*) from booking_requests) = 1, '시터는 요청은 본다');
select test.expect((select count(*) from addresses) = 0, '시터는 공동현관 비밀번호를 볼 수 없다');
reset role;
