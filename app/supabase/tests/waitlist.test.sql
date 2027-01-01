-- 동네 대기 신청과 프로필 인증 칸 잠금 테스트. booking-flow.test.sql 뒤에 이어서 돌린다.
reset role;
grant usage on schema test to anon;
grant execute on function test.expect(boolean, text) to anon;
grant execute on function test.expect_error(text, text) to anon;

-- 로그인하지 않은 사람
select set_config('request.jwt.claim.sub', '', false);
set role anon;
select test.expect(waitlist_count('1165010600') = 0, '아직 신청이 없으면 0명');
select test.expect(join_waitlist('1165010600', '잠원동', 'guardian', '010-1234-5678', true) = 1, '로그인 없이 대기 신청을 한다');
select test.expect(join_waitlist('1165010600', '잠원동', 'sitter', 'Bori@Example.com ', true) = 2, '이메일로도 신청한다');
select test.expect(join_waitlist('1165010600', '잠원동', 'guardian', '+82 10 1234 5678', true) = 2, '같은 연락처는 한 번만 센다');
select test.expect(waitlist_count('1165010700') = 0, '다른 동네 인원은 섞이지 않는다');
select test.expect_error($$select join_waitlist('1165010600', '잠원동', 'guardian', '01099998888', false)$$, '동의하지 않으면 신청할 수 없다');
select test.expect_error($$select join_waitlist('1165010600', '잠원동', 'guardian', '01099998888', null)$$, '동의 값이 비어도 신청할 수 없다');
select test.expect_error($$select join_waitlist('1165010600', '잠원동', 'guardian', '1234', true)$$, '잘못된 연락처는 막는다');
select test.expect_error($$select join_waitlist('1165010600', '잠원동', 'guardian', null, true)$$, '빈 연락처는 막는다');
select test.expect_error($$select join_waitlist('1165010600', '잠원동', 'admin', '01099998888', true)$$, '보호자와 시터만 고를 수 있다');
select test.expect_error($$select join_waitlist('abc', '잠원동', 'guardian', '01099998888', true)$$, '잘못된 동네 코드는 막는다');
select test.expect_error($$select contact from waitlist_signups$$, '로그인 안 한 사람은 연락처를 볼 수 없다');
select test.expect_error($$insert into waitlist_signups (dong_code, dong_name, role, contact) values ('1165010600', '잠원동', 'guardian', '01000000000')$$,
  '표에 직접 넣을 수 없다');

-- 로그인한 사람
set role authenticated;
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-00000000000f', false);
select test.expect_error($$select contact from waitlist_signups$$, '로그인해도 연락처를 볼 수 없다');
select test.expect_error($$update profiles set identity_verified_at = now() where id = auth.uid()$$, '본인 인증 완료를 스스로 켤 수 없다');
select test.expect_error($$update profiles set residence_verified_at = now() where id = auth.uid()$$, '거주지 인증 완료를 스스로 켤 수 없다');
select test.expect_error($$update profiles set complex_id = 'x', complex_name = '남의 아파트' where id = auth.uid()$$, '같은 아파트 정보를 스스로 바꿀 수 없다');
-- 가입 화면이 보내는 것과 같은 저장(보낸 칸을 id까지 모두 덮어씀)
insert into profiles (id, display_name, is_guardian, is_sitter, neighborhood) values (auth.uid(), '남남', true, false, '반포동')
  on conflict (id) do update set id = excluded.id, display_name = excluded.display_name, is_guardian = excluded.is_guardian,
    is_sitter = excluded.is_sitter, neighborhood = excluded.neighborhood;
select test.expect((select neighborhood = '반포동' from profiles where id = auth.uid()), '가입할 때 고른 동네가 저장된다');

reset role;
delete from auth.users where id = '00000000-0000-0000-0000-00000000000f';
insert into auth.users (id) values ('00000000-0000-0000-0000-00000000000f');
set role authenticated;
select test.expect_error($$insert into profiles (id, display_name, identity_verified_at) values (auth.uid(), '남남', now())$$,
  '가입할 때도 인증 완료를 넣을 수 없다');
reset role;
select test.expect((select count(*) from waitlist_signups) = 2, '운영자는 신청 목록을 본다');
