# 색: 역할

> **이 문서를 읽고 나면**
> - 색 토큰 이름이 어떻게 지어졌는지 알 수 있어요.
> - 바탕, 글자, 테두리 자리마다 어떤 토큰을 쓰는지 알 수 있어요.

## 원칙

화면에는 색 값(`#00733A`, `oklch(...)`)을 직접 쓰지 않고 **역할 이름**을 써요. 역할로 쓰면 다크 테마에서 알맞은 색으로 저절로 바뀌고, 나중에 브랜드 색을 바꿔도 화면을 하나하나 고치지 않아도 돼요.

이름은 세 조각이에요: **자리 - 역할 - 세기**

| 조각 | 값 | 뜻 |
|---|---|---|
| 자리 | `bg` | 바탕(면, 버튼 채움) |
| | `fg` | 글자와 아이콘 |
| | `stroke` | 테두리와 선 |
| 역할 | `layer` | 화면의 층(바탕, 떠 있는 면, 가장 아래 면) |
| | `neutral` | 검정과 회색. 대부분의 것 |
| | `brand` | 숲 초록. [초록 쓰는 법](color-brand.html)을 따라요 |
| | `critical`, `warning`, `informative`, `positive` | 오류, 주의, 안내, 확정 |
| | `tint-*` | 강아지 색과 사람 자리 색(모래, 이끼, 하늘, 복숭아) |
| 세기 | `solid` / `weak` | 꽉 찬 색 / 옅은 색 |
| | `-pressed` | 누르는 동안 |
| | `muted`, `subtle` | 글자의 두 번째, 세 번째 단계 |

짝을 지켜요. `bg-brand-solid` 위 글자는 `fg-on-brand-solid`, `bg-critical-weak` 위 글자는 `fg-critical`처럼 표의 "쓰는 곳"에 적힌 짝으로 써요.

## 바탕


| 토큰 | light | dark | 쓰는 곳 |
| --- | --- | --- | --- |
| `bg-layer-default` | oklch(100% 0 150) | oklch(16% 0.006 150) | 화면 바탕. 목록과 본문이 놓이는 기본 면. |
| `bg-layer-floating` | oklch(100% 0 150) | oklch(21% 0.008 150) | 떠 있는 면: 바텀시트, 스낵바 아래 시트, 메뉴. |
| `bg-layer-basement` | oklch(96.5% 0.004 150) | oklch(12% 0.005 150) | 가장 아래 면: 목록 묶음 사이 8px 띠, 지도 바탕, 예약 카드와 채팅 위 예약 바, 시간 휠과 달력 바탕. |
| `bg-neutral-weak` | oklch(95.5% 0.004 150) | oklch(25% 0.008 150) | 약한 채움: 칩, 보조 버튼(Neutral Weak), 스켈레톤, 사진 자리, 선택된 목록 행과 주소 행. |
| `bg-neutral-weak-pressed` | oklch(92.5% 0.004 150) | oklch(30% 0.008 150) | bg-neutral-weak를 누르는 동안. |
| `bg-neutral-solid` | oklch(25% 0.01 150) | oklch(93% 0.006 150) | 강한 중립 채움: 선택된 칩, 스낵바, 정산 금액 카드. 위 글자는 fg-on-neutral-solid. 버튼에는 쓰지 않습니다. |
| `bg-neutral-solid-pressed` | oklch(33% 0.01 150) | oklch(85% 0.006 150) | bg-neutral-solid를 누르는 동안. |
| `bg-disabled` | oklch(94% 0.004 150) | oklch(24% 0.006 150) | 비활성 버튼과 입력창 바탕. 위 글자는 fg-disabled. |
| `bg-overlay` | #00000080 | #000000a6 | 바텀시트와 다이얼로그 뒤 어둡게 덮는 막. |
| `bg-transparent-pressed` | #0000000f | #ffffff14 | 바탕이 투명한 요소(목록 행, 아이콘 버튼, 탭)를 누르는 동안. |

## 글자와 아이콘

글자의 세 단계는 **제목과 본문(`fg-neutral`) → 설명(`fg-neutral-muted`) → 캡션과 시간(`fg-neutral-subtle`)** 이에요. 한 화면에서 이 셋이면 충분해요.


| 토큰 | light | dark | 쓰는 곳 |
| --- | --- | --- | --- |
| `fg-neutral` | oklch(20% 0.01 150) | oklch(96% 0.004 150) | 본문과 제목. 모든 bg-layer와 bg-neutral-weak 위. |
| `fg-neutral-muted` | oklch(40% 0.01 150) | oklch(84% 0.006 150) | 두 번째 글자: 한 줄 소개, 설명. |
| `fg-neutral-subtle` | oklch(52% 0.008 150) | oklch(72% 0.006 150) | 세 번째 글자: 캡션, 시간, 태그 그룹, 비선택 탭 레이블. 모든 바탕 위 4.5:1 이상. |
| `fg-placeholder` | oklch(52% 0.006 150) | oklch(68% 0.006 150) | 입력창 자리표시자. |
| `fg-disabled` | oklch(72% 0.004 150) | oklch(45% 0.006 150) | 비활성 글자. 대비 기준에서 제외되므로 의미를 싣지 않습니다. |
| `fg-on-neutral-solid` | oklch(100% 0 150) | oklch(16% 0.006 150) | bg-neutral-solid 위 글자와 아이콘. |

대비는 그 글자가 놓이는 바탕 위에서 잰 값이에요(라이트, 다크). 빨간 숫자는 기준(글자 4.5, 테두리 3)보다 낮다는 뜻이에요. 비활성 글자와 꾸미는 선(목록 구분선, 장식 테두리)은 기준에서 빠져요.

## 테두리와 선


| 토큰 | light | dark | 쓰는 곳 |
| --- | --- | --- | --- |
| `stroke-neutral-subtle` | oklch(92% 0.004 150) | oklch(24% 0.008 150) | 목록 구분선, 카드 테두리처럼 의미 없는 선. |
| `stroke-neutral-weak` | oklch(88% 0.004 150) | oklch(30% 0.008 150) | Neutral Outline 버튼과 칩 테두리(장식용). |
| `stroke-neutral-solid` | oklch(60% 0.006 150) | oklch(58% 0.006 150) | 입력창, 체크박스처럼 경계가 뜻을 가지는 컨트롤 테두리. 3:1 이상. |
| `stroke-neutral-contrast` | oklch(20% 0.01 150) | oklch(96% 0.004 150) | 포커스된 입력창 테두리, 선택된 Outline 칩. |
| `stroke-brand-solid` | oklch(46% 0.12 152) | oklch(70% 0.13 152) | Brand Outline 버튼 테두리. |
| `stroke-critical-solid` | oklch(50% 0.19 27) | oklch(70% 0.16 27) | 오류 입력창 테두리. |
| `stroke-focus-ring` | oklch(52% 0.16 250) | oklch(74% 0.12 250) | 키보드 포커스 링, 2px 실선. 모든 바탕 위 3:1 이상. |

## 상태 색

오류, 주의, 안내, 확정은 **단어와 함께** 써요. 색만 보고 뜻을 알아야 하는 화면은 만들지 않아요.


| 토큰 | light | dark | 쓰는 곳 |
| --- | --- | --- | --- |
| `bg-critical-solid` | oklch(53% 0.19 27) | oklch(53% 0.19 27) | 되돌릴 수 없는 위험 행동 버튼(예약 취소 확정). 위 글자는 fg-on-critical-solid. |
| `bg-critical-weak` | oklch(96.5% 0.018 27) | oklch(26% 0.05 27) | 오류 콜아웃과 배지 바탕. 위 글자는 fg-critical. |
| `bg-informative-weak` | oklch(96.5% 0.018 250) | oklch(26% 0.05 250) | 안내 콜아웃 바탕(보험 안내). 위 글자는 fg-informative 또는 fg-neutral. |
| `bg-warning-weak` | oklch(97% 0.04 90) | oklch(28% 0.05 85) | 주의 콜아웃 바탕. 위 글자는 fg-warning 또는 fg-neutral. |
| `fg-on-critical-solid` | oklch(100% 0 150) | oklch(100% 0 150) | bg-critical-solid 위 글자. |
| `fg-critical` | oklch(50% 0.19 27) | oklch(72% 0.16 27) | 오류 문장, 위험 메뉴 항목. |
| `fg-informative` | oklch(50% 0.16 250) | oklch(74% 0.12 250) | 안내 문장과 산책 경로선. |
| `fg-positive` | oklch(46% 0.12 152) | oklch(76% 0.14 152) | 확정, 산책 완료. 브랜드와 같은 초록 계열이라 항상 단어와 함께 씁니다. |
| `fg-warning` | oklch(50% 0.11 70) | oklch(82% 0.13 85) | 주의 문장. |

## 강아지 색과 사람 자리 색


| 토큰 | light | dark | 쓰는 곳 |
| --- | --- | --- | --- |
| `bg-tint-sand` | oklch(94% 0.03 80) | oklch(30% 0.04 75) | 사진이 없는 사람 자리(이니셜 원) 바탕, 이름에서 고른 네 색 중 하나. 위 글자는 fg-tint-sand. |
| `fg-tint-sand` | oklch(42% 0.07 70) | oklch(86% 0.06 75) | bg-tint-sand 위 이니셜과 배변 기록 핀. |
| `bg-tint-sky` | oklch(94% 0.03 240) | oklch(30% 0.04 240) | 이니셜 원 바탕(하늘). 위 글자는 fg-tint-sky. |
| `fg-tint-sky` | oklch(42% 0.08 245) | oklch(84% 0.07 245) | bg-tint-sky 위 이니셜과 쉬 기록 핀. |
| `bg-tint-moss` | oklch(94% 0.035 140) | oklch(30% 0.045 140) | 이니셜 원 바탕(이끼). 위 글자는 fg-tint-moss. |
| `fg-tint-moss` | oklch(40% 0.08 145) | oklch(85% 0.08 145) | bg-tint-moss 위 이니셜. |
| `bg-tint-peach` | oklch(94% 0.035 40) | oklch(30% 0.045 40) | 이니셜 원 바탕(복숭아). 위 글자는 fg-tint-peach. |
| `fg-tint-peach` | oklch(45% 0.09 40) | oklch(85% 0.08 40) | bg-tint-peach 위 이니셜. |
| `fg-rating` | oklch(76% 0.15 78) | oklch(80% 0.15 78) | 별점의 별 아이콘에만. 글자에는 쓰지 않고, 옆에 숫자를 함께 씁니다(4.9). |

## 하지 마요

- 색 값을 화면에 직접 쓰지 않아요.
- 역할이 맞지 않는 토큰을 "색이 비슷해서" 빌려 쓰지 않아요. 예: 확정 배지에 `fg-brand`를 쓰지 않고 `fg-positive`를 써요.
- 회색 단계를 새로 만들지 않아요. `muted`와 `subtle` 사이가 필요해 보이면 위계를 다시 봐요.
