# 모두돌봄 앱

iOS와 Android에서 함께 쓰는 모두돌봄 앱이에요. **React Native(Expo SDK 58) + Supabase**로 만들어요.
화면은 `design` 브랜치의 캔버스를, 동작은 `docs/product/`의 기획 문서를 따라요.

## 지금 된 것 (2026-12-30)

- **앱 뼈대:** 보호자 탭 5개(예약, 채팅, 소셜, 캘린더, 더보기), 시터 탭 5개(오늘, 채팅, 소셜, 캘린더, 더보기). iOS·Android는 OS 기본 탭 바, 웹 미리보기는 아래쪽 탭.
- **디자인 시스템 연결:** 색, 글자, 간격, 모서리, 크기 토큰을 디자인 시스템 원본에서 자동으로 만들어 써요. 라이트·다크 모두.
- **앱 이름과 아이콘:** 모두돌봄 로고(나란히 걷기 마크).
- **데이터베이스 설계:** 계정, 강아지, 주소, 시터 설정, 예약 요청 → 대화 → 둘 다 확정, 산책 기록, 후기. 권한(누가 무엇을 볼 수 있는지)까지.
- **예약 흐름 테스트 22개:** 요청, 시터 답, 대화, 둘 다 확정, 다른 시터 자동 닫힘, 그리고 남의 요청·주소·대화를 못 보는지.

각 탭 화면에는 아직 "만들 예정" 카드가 있어요. 어떤 캔버스 화면을 옮길지 적혀 있어요.

## 로그인 (2026-12-30)

- **이메일 링크 로그인:** 이메일을 넣으면 Supabase가 로그인 링크를 보내요. **앱이 있는 휴대폰에서** 메일을 열고 Sign in을 누르면 앱이 열리면서 로그인돼요.
- **맥 시뮬레이터에서 로그인:** 메일 링크는 요청한 기기에서만 열 수 있어요. 맥에서 메일의 Sign in 링크 주소를 복사해(누르지 말고) 이메일 화면의 "개발용 · 메일 링크 붙여넣기"에 넣어요. 개발 중에만 보여요.
- **처음 로그인하면 가입:** 역할 고르기(캔버스 20-1) → 이름 → 보호자 또는 시터 탭으로 가요. 시터는 "가입 신청" 상태로 시작해요.
- **화면 나누기:** 로그인 안 함 → 로그인 화면, 가입 전 → 가입 화면, 가입 후 → 역할에 맞는 탭. 더보기 탭 맨 위에 계정과 로그아웃이 있어요.
- **카카오·네이버·Apple 버튼:** 자리만 있고 누르면 "곧 열려요"가 떠요.
- **지금의 제한:** Supabase 기본 메일은 Supabase 팀에 등록된 이메일로만, 시간당 아주 적은 수만 보내져요. 출시 전에 메일 발송 서비스(예: Resend)를 연결하고, 그때 6자리 코드 방식으로 바꿔요.
- **Supabase 설정:** Authentication > URL Configuration의 Redirect URLs에 `exp://**`(Expo Go)와 `modudolbom://**`(앱)이 들어가 있어야 해요.

## 로그인 전 동네 확인 (2027-01-01)

- 로그인 전에 동네를 먼저 골라요. **반포동**이면 로그인으로, 아니면 대기 신청(역할, 연락처, 동의)으로 가고 그 동네에 신청한 이웃 수를 보여 줘요.
- 여는 동네는 `src/lib/area.ts`의 `OPEN_DONG_CODES`, 서울 동 목록은 `src/data/seoul-dongs.ts`에 있어요.
- **Supabase:** Modudolbom 프로젝트에 2027-01-01에 적용했어요(`20270101151453_waitlist` 대기 신청, `20270101151712_lock_verification` 인증 완료 칸 잠금). 신청 목록은 대시보드의 `waitlist_signups` 표에서 봐요.
- 계획과 출시 전에 확인할 것: `docs/superpowers/specs/2027-01-01-neighborhood-gate-design.md`

## 예약: 날짜, 시간, 만나는 곳 (2027-01-02)

- 길이 다음에 날짜(한 번, 매주 반복) → 시간(15분 단위, 날짜마다 다르게) → 만나는 곳 → 확인. 아직 요청은 저장하지 않아요(시터 목록과 함께 만들어요).
- 계산 규칙은 `src/lib/schedule.ts`(모두 한국 시간), 화면은 `src/components/booking/`에 있어요.
- 주소는 카카오 우편번호 검색(키 필요 없음, `react-native-webview`)으로 찾고, 열린 동네의 주소만 받아요.
- **Supabase:** `20270101160848_address_entry`(들어오는 방법, 공동현관 비밀번호, 동네 칸)를 2027-01-02에 적용했어요.
- 계획: `docs/superpowers/specs/2027-01-02-booking-when-where-design.md`

## 시터 서비스 설정 (2027-01-02)

- 시터 오늘 탭: 설정 전 → 가입 심사 중 → 승인됨. 더보기에서 서비스 설정과 다른 역할로 바꾸기.
- 계산 규칙은 `src/lib/sitter-settings.ts`, 저장은 서버 함수 `save_sitter_settings`가 한 번에 해요.
- **시터 승인(운영자):** Supabase SQL 편집기에서 `select private.approve_sitter('사용자 ID');`. 사는 곳 확인도 함께 표시돼요.
- **아직 실제 Supabase에 적용하지 않은 변경:** `20270102020000_sitter_settings`. 적용 전에는 시터 화면이 "시터 정보를 불러오지 못했어요"로 나와요.
- 계획: `docs/superpowers/specs/2027-01-02-sitter-request-design.md`

## 처음 실행하기

```bash
cd app
npm install
npx expo start
```

- **휴대폰에서 보기:** App Store나 Play 스토어에서 **Expo Go**를 설치하고, 터미널에 뜨는 QR 코드를 찍어요.
- **브라우저에서 보기:** 터미널에서 `w`를 눌러요.

처음 화면에서 "보호자로 둘러보기" 또는 "시터로 둘러보기"를 골라요. 로그인 화면을 만들면 이 화면은 바뀌어요.

## 서버(Supabase) 연결

아직 Supabase 프로젝트가 없어도 앱은 화면만으로 돌아가요. 연결하려면:

1. [supabase.com](https://supabase.com)에서 프로젝트를 만들어요. 지역은 **Seoul(ap-northeast-2)**.
2. `.env.example`을 `.env`로 복사하고, Settings > API Keys의 **Project URL**과 **Publishable key**를 넣어요. `.env`는 커밋하지 않아요.
3. 데이터베이스 만들기: **Modudolbom 프로젝트에는 2026-12-30에 적용했어요**(변경 기록 `20261230071822_core`). 새 프로젝트라면 `supabase/migrations/` 파일을 순서대로 적용해요.
4. 타입 다시 만들기: `npx supabase gen types typescript --project-id <프로젝트 ID> > src/lib/database.types.ts`

**Secret key(서비스 키)는 앱이나 `.env`에 절대 넣지 마세요.** 앱에 들어가는 건 Publishable key뿐이에요.

## 확인 명령

| 명령 | 하는 일 |
|---|---|
| `npm run typecheck` | 타입 검사 |
| `npm run lint` | 코드 규칙 검사 |
| `npm run test:unit` | 동네 찾기, 연락처 정리 테스트 (Node 22.18 이상) |
| `npm run test:db` | 로컬 PostgreSQL로 마이그레이션, 예약 흐름, 대기 신청 테스트 (PostgreSQL 15 이상 필요) |
| `npm run gen:tokens` | 디자인 토큰 다시 만들기 (아래 참고) |

## 폴더 구성

```
app/
├── src/
│   ├── app/                 화면(파일 하나가 화면 하나, Expo Router)
│   │   ├── index.tsx        개발용 첫 화면(보호자/시터 고르기)
│   │   ├── guardian/        보호자 탭 5개
│   │   └── sitter/          시터 탭 5개
│   ├── components/          공용 컴포넌트(AppText, Screen, 탭)
│   ├── theme/               디자인 토큰(tokens.ts는 자동 생성)
│   └── lib/                 Supabase 연결과 데이터베이스 타입
├── supabase/
│   ├── migrations/          데이터베이스 스키마
│   └── tests/               예약 흐름 테스트
├── assets/images/           앱 아이콘, 스플래시
└── scripts/gen-tokens.mjs   디자인 토큰 변환
```

## 디자인 토큰 업데이트

디자인 시스템이 바뀌면 원본을 가져와 다시 만들어요.

```bash
git show origin/design:design/system/tokens.json > src/theme/tokens.source.json
npm run gen:tokens
```

## 아직 안 된 것과 다음 단계

- **SUIT 글꼴:** 디자인 시스템의 제목 글꼴이에요. 지금은 woff2 파일밖에 없어서 휴대폰에서 못 읽어요. otf 또는 ttf를 받아 넣어야 해요. 그 전까지는 시스템 글꼴을 써요.
- **Android 적응형 아이콘:** 지금은 정사각형 아이콘 하나를 써요. 마크만 있는 전경 이미지를 따로 만들면 더 깔끔해져요.
- **앱 식별자:** `com.modudolbom.app`은 임시예요. 스토어에 올리기 전에 회사 도메인에 맞춰 확정해요.
- **첫 목표:** 실제 휴대폰에서 "로그인 → 예약 요청 → 시터가 대화 열기 → 둘 다 확정"이 돌아가는 것.
  1. Supabase 프로젝트 연결
  2. 로그인(카카오, Apple, 네이버)
  3. 예약 요청 화면(캔버스 1R~3)
  4. 시터 오늘 탭의 요청 받기(5, 5-1)
  5. 채팅과 둘 다 확정(4, 6)
- **데이터베이스에 남은 것:** 확정 후 산책 일정(walks) 만들기, 한쪽만 확정하고 3시간 지나면 풀기, 결제, 확정된 시터에게 산책 당일에만 주소 보여 주기.
