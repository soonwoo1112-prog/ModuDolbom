-- 보안 점검(Supabase advisor) 대응: 정책이 속으로만 쓰는 확인 함수 5개를 API에 노출되지 않는 private 스키마로 옮긴다.
-- 정책은 함수를 이름이 아니라 내부 번호로 기억하므로, 옮겨도 그대로 작동한다.
-- 로그인한 사람의 정책 계산에는 필요하므로 authenticated에는 실행 권한을 남기고, anon과 public에서는 뺀다.

create schema if not exists private;
revoke all on schema private from public, anon;
grant usage on schema private to authenticated;

alter function public.is_request_guardian(uuid) set schema private;
alter function public.is_request_sitter(uuid) set schema private;
alter function public.is_target_participant(uuid) set schema private;
alter function public.is_walk_participant(uuid) set schema private;
alter function public.is_walk_sitter(uuid) set schema private;

revoke execute on function private.is_request_guardian(uuid) from public, anon;
revoke execute on function private.is_request_sitter(uuid) from public, anon;
revoke execute on function private.is_target_participant(uuid) from public, anon;
revoke execute on function private.is_walk_participant(uuid) from public, anon;
revoke execute on function private.is_walk_sitter(uuid) from public, anon;

grant execute on function private.is_request_guardian(uuid) to authenticated;
grant execute on function private.is_request_sitter(uuid) to authenticated;
grant execute on function private.is_target_participant(uuid) to authenticated;
grant execute on function private.is_walk_participant(uuid) to authenticated;
grant execute on function private.is_walk_sitter(uuid) to authenticated;
