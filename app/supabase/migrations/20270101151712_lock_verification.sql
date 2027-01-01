-- 프로필의 인증 결과(본인 인증, 거주지 인증, 같은 아파트)는 운영 서버만 쓴다.
-- 전에는 로그인한 사람이 자기 프로필의 모든 칸을 바꿀 수 있어서, 인증 완료를 스스로 켤 수 있었다.
-- id는 가입 저장(upsert)이 같은 값으로 덮어쓰기 때문에 필요하다. 남의 id는 기존 정책이 막는다.
revoke insert, update on public.profiles from anon, authenticated;
grant insert (id, display_name, photo_path, is_guardian, is_sitter, neighborhood) on public.profiles to authenticated;
grant update (id, display_name, photo_path, is_guardian, is_sitter, neighborhood) on public.profiles to authenticated;
