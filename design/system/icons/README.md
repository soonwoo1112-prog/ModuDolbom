# 아이콘

Lucide(ISC 라이선스, https://lucide.dev)에서 모두돌봄이 쓰는 것만 골라 둔 24px 선 아이콘이에요. 선 굵기 2px, 끝은 둥글게.

- 앱: `expo-image`의 `<Image source={require(...svg)} tintColor={c.fgNeutral} style={{ width: 24, height: 24 }} />`로 그려요. 색은 `tintColor`로 바꿔요(파일은 검은색).
- 크기: 기본 24px(`size.icon`), 행 안 보조 아이콘 20px(`size.iconSmall`). 더 작게 쓰지 않아요(최소 16px).
- 글자 기호(‹, ✓, +)를 아이콘 대신 쓰지 않아요. 글꼴마다 굵기와 위치가 달라 화면이 덜 다듬어져 보여요.

| 이름 | 쓰는 곳 |
|---|---|
| chevron-left | 상단 바 뒤로 가기 |
| chevron-right | 목록 행 끝(다음 화면으로) |
| chevron-down | 펼치기 |
| check | 선택 표시(틱 원 안 14px) |
| plus | 강아지 등록하기, 추가 |
| minus | 숫자 하나 줄이기(Stepper) |
| search | 검색 칸(SearchBar) |
| x | 닫기, 지우기 |
| camera | 사진 추가 |
| mail | 이메일로 시작하기 |
| dog | 사진이 없는 강아지 자리 |
| paw | 산책 맡기기(보호자 역할), 예약 탭 |
| footprints | 산책 맡아 주기(시터 역할), 직접 산책 |
| heart, message | 소셜의 반응과 댓글 |
| map-pin | 동네, 만나는 곳 |
| bell | 알림 |
| alert | 오류 |
| users | 소셜 탭, 함께 걷기 |
| calendar | 캘린더 탭 |
| menu | 더보기 탭 |
| ellipsis-vertical | 화면 안 더보기 메뉴(채팅, 프로필 위 바 오른쪽) |
