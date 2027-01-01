-- 시터 서비스 설정, 사는 곳, 승인. booking-flow.test.sql의 시터 S1(b1), S2(b2)를 이어서 쓴다.
reset role;
create function test.settings(patch jsonb default '{}') returns jsonb language sql as $$
  select '{"intro_line":" 점심에 걸어요 ","price_30":15000,"price_60":25500,"price_90":36000,"booking_deadline_days":1,"free_cancel_days":2,
    "is_visible":true,"accepts_repeat":false,"accepts_two":true,"accepts_sizes":["small","large"],"max_walks_per_day":4,
    "hours":[{"weekday":1,"start_time":"11:30","end_time":"14:30"},{"weekday":6,"start_time":"10:00","end_time":"19:00"}],
    "home":{"road_address":"서울 서초구 신반포로 270","dong_code":"1165010700","dong_name":"반포동","complex_id":"C1","building_name":"반포아파트","show_same_complex":true}}'::jsonb || patch $$;
grant execute on function test.settings(jsonb) to authenticated;

set role authenticated;
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-0000000000b1', false);
select save_sitter_settings(test.settings());
select test.expect((select intro_line = '점심에 걸어요' and price_60 = 25500 and accepts_sizes = '{small,large}' and not accepts_repeat and max_walks_per_day = 4
  from sitter_profiles where user_id = auth.uid()), '시터가 서비스 설정을 저장한다');
select save_sitter_settings(test.settings('{"hours":[{"weekday":3,"start_time":"06:00","end_time":"22:00"}]}'));
select test.expect((select count(*) = 1 and min(weekday) = 3 from sitter_weekly_hours where sitter_id = auth.uid()), '일하는 시간은 새로 저장한 것으로 바뀐다');
select test.expect((select status = 'applied' from sitter_profiles where user_id = auth.uid()), '저장해도 승인 상태는 그대로다');

select test.expect_error($$select save_sitter_settings(test.settings('{"hours":[]}'))$$, '일하는 요일이 없으면 저장할 수 없다');
select test.expect_error($$select save_sitter_settings(test.settings('{"hours":[{"weekday":1,"start_time":"10:00","end_time":"10:30"}]}'))$$, '1시간보다 짧은 시간대는 막는다');
select test.expect_error($$select save_sitter_settings(test.settings('{"hours":[{"weekday":1,"start_time":"05:00","end_time":"10:00"}]}'))$$, '오전 6시 전은 막는다');
select test.expect_error($$select save_sitter_settings(test.settings('{"hours":[{"weekday":1,"start_time":"10:00","end_time":"12:00"},{"weekday":1,"start_time":"13:00","end_time":"15:00"}]}'))$$, '같은 요일을 두 번 넣을 수 없다');
select test.expect_error($$select save_sitter_settings(test.settings('{"price_30":null}'))$$, '가격이 없으면 저장할 수 없다');
select test.expect_error($$select save_sitter_settings(test.settings('{"accepts_sizes":[]}'))$$, '받는 강아지 크기를 하나 이상 고른다');
select test.expect_error($$select save_sitter_settings(test.settings() - 'home')$$, '사는 곳이 없으면 저장할 수 없다');
select test.expect((select count(*) = 1 from sitter_weekly_hours where sitter_id = auth.uid()), '저장에 실패하면 일하는 시간도 그대로다');

select test.expect_error($$select private.approve_sitter(auth.uid())$$, '시터가 스스로 승인할 수 없다');
select test.expect_error($$update sitter_homes set verified_at = now() where user_id = auth.uid()$$, '거주지 확인을 스스로 켤 수 없다');

-- 다른 사람
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-00000000000a', false);
select test.expect((select count(*) from sitter_homes) = 0, '보호자는 시터의 사는 곳을 볼 수 없다');
select test.expect_error($$select save_sitter_settings(test.settings())$$, '시터가 아니면 서비스 설정을 저장할 수 없다');

-- 운영자
reset role;
select test.expect_error($$select private.approve_sitter('00000000-0000-0000-0000-0000000000b2')$$, '설정을 마치지 않은 시터는 승인되지 않는다');
select private.approve_sitter('00000000-0000-0000-0000-0000000000b1');
select test.expect((select status = 'approved' and approved_at is not null from sitter_profiles where user_id = '00000000-0000-0000-0000-0000000000b1'), '운영자가 시터를 승인한다');
select test.expect_error($$select private.approve_sitter('00000000-0000-0000-0000-0000000000b1')$$, '이미 승인된 시터는 다시 승인하지 않는다');

set role authenticated;
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-0000000000b1', false);
select save_sitter_settings(test.settings('{"price_30":16000}'));
select test.expect((select verified_at is not null from sitter_homes), '가격만 바꾸면 거주지 확인은 그대로다');
select save_sitter_settings(jsonb_set(test.settings(), '{home,complex_id}', '"C2"'));
select test.expect((select verified_at is null from sitter_homes), '사는 곳을 바꾸면 거주지 확인이 풀린다');
select test.expect((select status = 'approved' from sitter_profiles where user_id = auth.uid()), '승인 상태는 그대로다');
reset role;
