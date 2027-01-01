# 색: 팔레트와 다크

> **이 문서를 읽고 나면**
> - 색 토큰 전체의 라이트, 다크 값을 한눈에 볼 수 있어요.
> - 다크 테마에서 무엇이 어떻게 바뀌는지 알 수 있어요.

## 원칙

- 바탕은 평평한 흰색, 색은 숲 초록 하나예요. 회색에는 초록빛이 아주 살짝 돌아요(색상 150).
- 값은 `oklch`(밝기, 채도, 색상)로 적어요. 밝기 숫자만 보고도 대비를 가늠할 수 있어서예요.
- **다크 테마는 뒤집기가 아니에요.** 단계마다 따로 골랐어요. 바탕은 초록빛이 살짝 도는 짙은 회색이고, 떠 있는 면일수록 조금 밝아요. 브랜드 채움은 그대로 두고, 초록 글자(`fg-brand`)만 밝게 올려요.

## 전체

표의 왼쪽 두 칸이 라이트와 다크예요. 칸에 손을 올리면 값이 보여요. 이 표는 `design/system/tokens.json`에서 바로 그려서, 토큰을 바꾸면 따라 바뀌어요.


| 토큰 | light | dark | 쓰는 곳 |
| --- | --- | --- | --- |
| `bg-layer-default` | oklch(100% 0 150) | oklch(16% 0.006 150) | 화면 바탕. 목록과 본문이 놓이는 기본 면. |
| `bg-layer-floating` | oklch(100% 0 150) | oklch(21% 0.008 150) | 떠 있는 면: 바텀시트, 스낵바 아래 시트, 메뉴. |
| `bg-layer-basement` | oklch(96.5% 0.004 150) | oklch(12% 0.005 150) | 가장 아래 면: 목록 묶음 사이 8px 띠, 지도 바탕, 예약 카드와 채팅 위 예약 바, 시간 휠과 달력 바탕. |
| `bg-neutral-weak` | oklch(95.5% 0.004 150) | oklch(25% 0.008 150) | 약한 채움: 칩, 보조 버튼(Neutral Weak), 스켈레톤, 사진 자리, 선택된 목록 행과 주소 행. |
| `bg-neutral-weak-pressed` | oklch(92.5% 0.004 150) | oklch(30% 0.008 150) | bg-neutral-weak를 누르는 동안. |
| `bg-neutral-solid` | oklch(25% 0.01 150) | oklch(93% 0.006 150) | 강한 중립 채움: 선택된 칩, 스낵바, 정산 금액 카드. 위 글자는 fg-on-neutral-solid. 버튼에는 쓰지 않습니다. |
| `bg-neutral-solid-pressed` | oklch(33% 0.01 150) | oklch(85% 0.006 150) | bg-neutral-solid를 누르는 동안. |
| `bg-brand-solid` | oklch(50% 0.13 152) | oklch(50% 0.13 152) | 숲 초록 채움. 화면에서 가장 중요한 행동 하나(요청 보내기, 산책 시작)와 선택된 체크박스. 위 글자는 fg-on-brand-solid. |
| `bg-brand-solid-pressed` | oklch(44% 0.115 152) | oklch(44% 0.115 152) | bg-brand-solid를 누르는 동안. |
| `bg-brand-weak` | oklch(96.5% 0.025 152) | oklch(26% 0.05 152) | 옅은 초록: "같은 아파트" 배지, 브랜드 배지 바탕. 반복 기간 띠와 선택된 목록 행에는 쓰지 않습니다(bg-neutral-weak). 위 글자는 fg-brand 또는 fg-neutral. |
| `bg-brand-weak-pressed` | oklch(93% 0.045 152) | oklch(31% 0.06 152) | bg-brand-weak를 누르는 동안. |
| `bg-critical-solid` | oklch(53% 0.19 27) | oklch(53% 0.19 27) | 되돌릴 수 없는 위험 행동 버튼(예약 취소 확정). 위 글자는 fg-on-critical-solid. |
| `bg-critical-weak` | oklch(96.5% 0.018 27) | oklch(26% 0.05 27) | 오류 콜아웃과 배지 바탕. 위 글자는 fg-critical. |
| `bg-informative-weak` | oklch(96.5% 0.018 250) | oklch(26% 0.05 250) | 안내 콜아웃 바탕(보험 안내). 위 글자는 fg-informative 또는 fg-neutral. |
| `bg-warning-weak` | oklch(97% 0.04 90) | oklch(28% 0.05 85) | 주의 콜아웃 바탕. 위 글자는 fg-warning 또는 fg-neutral. |
| `bg-disabled` | oklch(94% 0.004 150) | oklch(24% 0.006 150) | 비활성 버튼과 입력창 바탕. 위 글자는 fg-disabled. |
| `fg-neutral` | oklch(20% 0.01 150) | oklch(96% 0.004 150) | 본문과 제목. 모든 bg-layer와 bg-neutral-weak 위. |
| `fg-neutral-muted` | oklch(40% 0.01 150) | oklch(84% 0.006 150) | 두 번째 글자: 한 줄 소개, 설명. |
| `fg-neutral-subtle` | oklch(52% 0.008 150) | oklch(72% 0.006 150) | 세 번째 글자: 캡션, 시간, 태그 그룹, 비선택 탭 레이블. 모든 바탕 위 4.5:1 이상. |
| `fg-placeholder` | oklch(52% 0.006 150) | oklch(68% 0.006 150) | 입력창 자리표시자. |
| `fg-disabled` | oklch(72% 0.004 150) | oklch(45% 0.006 150) | 비활성 글자. 대비 기준에서 제외되므로 의미를 싣지 않습니다. |
| `fg-brand` | oklch(46% 0.12 152) | oklch(76% 0.14 152) | 초록 글자: bg-brand-weak 위 배지 글자, 반복 산책하는 날의 숫자와 점. 선택된 탭은 fg-neutral(굵게)이에요. |
| `fg-on-brand-solid` | oklch(100% 0 150) | oklch(100% 0 150) | bg-brand-solid 위 글자와 아이콘. |
| `fg-on-neutral-solid` | oklch(100% 0 150) | oklch(16% 0.006 150) | bg-neutral-solid 위 글자와 아이콘. |
| `fg-on-critical-solid` | oklch(100% 0 150) | oklch(100% 0 150) | bg-critical-solid 위 글자. |
| `fg-critical` | oklch(50% 0.19 27) | oklch(72% 0.16 27) | 오류 문장, 위험 메뉴 항목. |
| `fg-informative` | oklch(50% 0.16 250) | oklch(74% 0.12 250) | 안내 문장과 산책 경로선. |
| `fg-positive` | oklch(46% 0.12 152) | oklch(76% 0.14 152) | 확정, 산책 완료. 브랜드와 같은 초록 계열이라 항상 단어와 함께 씁니다. |
| `fg-warning` | oklch(50% 0.11 70) | oklch(82% 0.13 85) | 주의 문장. |
| `stroke-neutral-subtle` | oklch(92% 0.004 150) | oklch(24% 0.008 150) | 목록 구분선, 카드 테두리처럼 의미 없는 선. |
| `stroke-neutral-weak` | oklch(88% 0.004 150) | oklch(30% 0.008 150) | Neutral Outline 버튼과 칩 테두리(장식용). |
| `stroke-neutral-solid` | oklch(60% 0.006 150) | oklch(58% 0.006 150) | 입력창, 체크박스처럼 경계가 뜻을 가지는 컨트롤 테두리. 3:1 이상. |
| `stroke-neutral-contrast` | oklch(20% 0.01 150) | oklch(96% 0.004 150) | 포커스된 입력창 테두리, 선택된 Outline 칩. |
| `stroke-brand-solid` | oklch(46% 0.12 152) | oklch(70% 0.13 152) | Brand Outline 버튼 테두리. |
| `stroke-critical-solid` | oklch(50% 0.19 27) | oklch(70% 0.16 27) | 오류 입력창 테두리. |
| `stroke-focus-ring` | oklch(52% 0.16 250) | oklch(74% 0.12 250) | 키보드 포커스 링, 2px 실선. 모든 바탕 위 3:1 이상. |
| `bg-overlay` | #00000080 | #000000a6 | 바텀시트와 다이얼로그 뒤 어둡게 덮는 막. |
| `bg-transparent-pressed` | #0000000f | #ffffff14 | 바탕이 투명한 요소(목록 행, 아이콘 버튼, 탭)를 누르는 동안. |
| `bg-tint-sand` | oklch(94% 0.03 80) | oklch(30% 0.04 75) | 사진이 없는 사람 자리(이니셜 원) 바탕, 이름에서 고른 네 색 중 하나. 위 글자는 fg-tint-sand. |
| `fg-tint-sand` | oklch(42% 0.07 70) | oklch(86% 0.06 75) | bg-tint-sand 위 이니셜과 배변 기록 핀. |
| `bg-tint-sky` | oklch(94% 0.03 240) | oklch(30% 0.04 240) | 이니셜 원 바탕(하늘). 위 글자는 fg-tint-sky. |
| `fg-tint-sky` | oklch(42% 0.08 245) | oklch(84% 0.07 245) | bg-tint-sky 위 이니셜과 쉬 기록 핀. |
| `bg-tint-moss` | oklch(94% 0.035 140) | oklch(30% 0.045 140) | 이니셜 원 바탕(이끼). 위 글자는 fg-tint-moss. |
| `fg-tint-moss` | oklch(40% 0.08 145) | oklch(85% 0.08 145) | bg-tint-moss 위 이니셜. |
| `bg-tint-peach` | oklch(94% 0.035 40) | oklch(30% 0.045 40) | 이니셜 원 바탕(복숭아). 위 글자는 fg-tint-peach. |
| `fg-tint-peach` | oklch(45% 0.09 40) | oklch(85% 0.08 40) | bg-tint-peach 위 이니셜. |
| `fg-rating` | oklch(76% 0.15 78) | oklch(80% 0.15 78) | 별점의 별 아이콘에만. 글자에는 쓰지 않고, 옆에 숫자를 함께 씁니다(4.9). |

## 다크 테마에서 바뀌는 것

| | 라이트 | 다크 |
|---|---|---|
| 화면 바탕 | 흰색 | 짙은 회색 |
| 떠 있는 면 | 흰색 | 바탕보다 한 단계 밝은 회색 |
| 가장 아래 면(띠) | 옅은 회색 | 바탕보다 어두운 회색 |
| 숲 초록 채움 | 그대로 | 그대로 |
| 초록 글자 | 짙은 초록 | 밝은 초록 |
| 그림자 | 옅게 | 진하게(어두운 바탕에서도 보이게) |
| 로고 마크 | 숲색 | 흰 마크나 밝게 올린 초록 |

## 점검할 것

- [ ] 두 테마 모두에서 글자 대비가 4.5 이상이에요(위 표의 대비 칸)
- [ ] 입력창, 체크박스 테두리와 포커스 링은 3 이상이에요
- [ ] 다크 테마 화면을 따로 한 번 봤어요
