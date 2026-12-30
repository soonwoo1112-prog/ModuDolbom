# 컴포넌트 명세 (앱 옮기기용)

- 작성: 2026-12-30, 토큰 v4 기준
- 값은 모두 `design/system/tokens.json`의 이름이에요. 앱의 `npm run gen:tokens`가 만드는 이름(낙타 표기)으로 적었어요. 예: `size.buttonLarge`, `spacing.gutter`, `typography.buttonLarge`, `c.bgBrandSolid`.
- 그림: 캔버스 "페이지 4 · 출시 다듬기"의 "컴포넌트 상태" 보드.
- 출시 기준과 그 근거: [quality-bar.md](quality-bar.md)

## 공통 규칙

| 규칙 | 값 |
|---|---|
| 누름 | 배경을 `*-pressed` 토큰으로 + `motion.pressScale`(0.97, 가로 200px 넘으면 0.98), `durationPress` 120ms, `easeStandard`. 불투명도로 누름을 표현하지 않아요 |
| 고름 | 테두리 2px `fgNeutral` + 오른쪽 위 또는 오른쪽 끝 Tick(검은 원 안 흰 체크). 바탕은 그대로(`bgLayerDefault`). 초록은 고름에 쓰지 않아요 |
| 비활성 | 바탕 `bgDisabled`, 글자 `fgDisabled`. 누름 반응 없음. `accessibilityState.disabled` |
| 오류 | 테두리 2px `strokeCriticalSolid`, 아래 `detail` 글자 `fgCritical`, 앞에 alert 아이콘 16px |
| 포커스(키보드, 웹) | 2px `strokeFocusRing` 바깥 2px 띄움 |
| 누름 영역 | 최소 44×44(`size.touchMin`). 작으면 `hitSlop`으로 넓혀요 |
| 접근성 | 역할(`button`, `radio`, `checkbox`), 상태(`checked`, `disabled`, `busy`), 아이콘 버튼은 `accessibilityLabel` |
| 아이콘 | `design/system/icons/*.svg`, 24px. `expo-image`의 `tintColor`로 색을 입혀요 |

React Native에서 누름 크기 변화는 `react-native-reanimated`의 `useSharedValue` + `withTiming(0.97, { duration: 120 })`를 `Pressable`의 `onPressIn`/`onPressOut`에 걸어요. 줄이기 설정(`AccessibilityInfo.isReduceMotionEnabled`)이 켜져 있으면 크기는 1로 두고 색만 바꿔요.

---

## Button

화면의 행동. 한 화면에 초록(brand)은 하나.

| 크기 | 높이 | 모서리 | 좌우 안쪽 | 글자 | 아이콘 |
|---|---|---|---|---|---|
| large | `size.buttonLarge` 56 | `radius.r4` 16 | `spacing.x5` 20 | `buttonLarge` 17/24 600 | 20, 글자와 8 |
| medium | `size.buttonMedium` 40 | `radius.r3` 12 | `spacing.x4` 16 | `buttonMedium` 16/22 600 | 20, 글자와 6→8 |
| small | `size.buttonSmall` 36 | `radius.full` | `spacing.x3` 12 | `buttonSmall` 14/20 600 | 16, 글자와 4 |

| 종류 | 기본 | 누름 | 비활성 |
|---|---|---|---|
| brand | `bgBrandSolid` / `fgOnBrandSolid` | `bgBrandSolidPressed` | `bgDisabled` / `fgDisabled` |
| neutral | `bgNeutralWeak` / `fgNeutral` | `bgNeutralWeakPressed` | `bgDisabled` / `fgDisabled` |
| outline | 투명 + 1px `strokeNeutralWeak` / `fgNeutral` | `bgTransparentPressed` | 테두리 `strokeNeutralSubtle` / `fgDisabled` |
| ghost | 투명 / `fgNeutralMuted` | `bgTransparentPressed` | `fgDisabled` |
| critical | `bgCriticalSolid` / `fgOnCriticalSolid` | 명도 한 단계 아래 | `bgDisabled` |

- **불러오는 중:** 글자 자리에 같은 색 작은 원(20px)이 돌고, 너비는 그대로. `accessibilityState.busy`.
- **large는 가로를 꽉 채워요**(좌우 `gutter`). 둘을 나란히 둘 때만 `spacing.x2` 8 간격으로 반씩.
- **안내 모드(5-3 패턴):** 고를 것이 남았을 때 brand large 자리에 같은 크기의 `bgNeutralWeak` 칸 + `fgNeutralSubtle` 글자("산책할 강아지를 골라 주세요"). 누를 수 없고 `accessibilityRole="text"`. 고르는 순간 180ms 동안 색이 brand로 바뀌어요.

## BottomCTA (화면 아래 버튼 칸)

| 항목 | 값 |
|---|---|
| 위 여백 | `spacing.ctaGap` 12 |
| 아래 여백 | 안전 영역 + 12. 안전 영역이 0이면 20 |
| 좌우 | `spacing.gutter` 20 |
| 버튼 사이 | 8 (세로로 쌓을 때. 위가 주 버튼) |
| 위 경계 | 내용이 버튼 밑으로 스크롤될 때만 1px `strokeNeutralSubtle`. 평소에는 없음 |
| 키보드 | 키보드가 올라오면 키보드 바로 위에 붙어요(`KeyboardAvoidingView`, iOS padding) |

## TopNav

| 항목 | 값 |
|---|---|
| 높이 | `size.topNavigation` 56 |
| 좌우 | 4 (아이콘 버튼 44 안에 24 아이콘이 들어가서, 아이콘의 왼쪽 끝이 화면 끝에서 14, 글자 기준선 20과 시각적으로 맞아요) |
| 뒤로 | chevron-left 24, 44×44 누름 영역, `accessibilityLabel="뒤로 가기"` |
| 제목 | `cardTitle` 17/24 700, 가운데. 없어도 돼요(질문 화면은 제목을 본문에) |
| 오른쪽 | 단계 "1/2"는 `label` `fgNeutralSubtle`, 오른쪽 끝 20 |
| 아래 경계 | 스크롤했을 때만 1px `strokeNeutralSubtle` |

## ScreenHeader (질문 화면의 제목 묶음)

| 항목 | 값 |
|---|---|
| 위 | TopNav 아래 12 |
| 제목 | `screenTitle` 26/36 700 -0.6, 두 줄까지, 마침표 없음 |
| 제목 → 설명 | `spacing.stackTitle` 8 |
| 설명 | `body` 16/24 `fgNeutralSubtle`, 두 줄까지 |
| 묶음 → 내용 | `spacing.stackSection` 32 |

## TextField

| 항목 | 값 |
|---|---|
| 이름(레이블) | `label` 14/20 500 `fgNeutralMuted`, 입력창 위 8. 선택 항목은 이름 뒤 4 띄우고 "선택"(`label` `fgNeutralSubtle`) |
| 입력창 | 높이 `size.inputLarge` 52, 모서리 `radius.r4` 16, 좌우 안쪽 16, 글자 `body` 16 |
| 여러 줄 | 최소 높이 120, 위아래 안쪽 14→16, 글자 수 표시 오른쪽 아래 `detail` `fgNeutralSubtle` "0/500" |
| 아래 안내 | `detail` 13/19, 입력창 아래 8 |
| 필드 사이 | 24 |

| 상태 | 바탕 | 테두리 | 글자 |
|---|---|---|---|
| 기본 | `bgNeutralWeak` | 없음 | 자리 글자 `fgPlaceholder` |
| 포커스 | `bgLayerDefault` | 2px `fgNeutral` | `fgNeutral` |
| 입력됨 | `bgNeutralWeak` | 없음 | `fgNeutral`, 오른쪽에 x 지우기(20, 44 영역) |
| 오류 | `bgLayerDefault` | 2px `strokeCriticalSolid` | 아래 안내가 `fgCritical` + alert 16 |
| 비활성 | `bgDisabled` | 없음 | `fgDisabled` |

지금 앱은 포커스 테두리가 초록이에요. 초록은 행동 하나에만 쓰므로 `fgNeutral`로 바꿔요.

## ChoiceCard (역할 고르기처럼 큰 선택지)

| 항목 | 값 |
|---|---|
| 모양 | 가로 꽉, 모서리 `radius.r4` 16, 안쪽 20, 최소 높이 88 |
| 왼쪽 그림 | 48 원(`bgNeutralWeak`) 안 아이콘 24 `fgNeutral`. 그림과 글자 사이 16 |
| 글자 | 제목 `cardTitle` 17/24, 설명 `detail` 13/19 `fgNeutralSubtle`, 사이 4 |
| 오른쪽 | Tick 24, 글자와 12 |
| 카드 사이 | 12 |

| 상태 | 바탕 | 테두리 | Tick |
|---|---|---|---|
| 기본 | `bgLayerDefault` | 1px `strokeNeutralWeak` | 빈 원(1.5px `strokeNeutralWeak`) |
| 누름 | `bgNeutralWeak` | 1px `strokeNeutralWeak` | 그대로 |
| 고름 | `bgLayerDefault` | 2px `fgNeutral` | 검은 원 `bgNeutralSolid` + 흰 체크 14 |
| 비활성 | `bgDisabled` | 없음 | 없음 |

테두리 두께가 1에서 2로 바뀌어도 안쪽 글자가 움직이지 않게, 2px 테두리를 기본으로 두고 색만 바꿔요(기본일 때 바깥 1px는 투명).

## OptionRow (산책 길이처럼 한 줄 선택지)

| 항목 | 값 |
|---|---|
| 높이 | 최소 64, 안쪽 위아래 16 좌우 20, 모서리 `radius.r4` |
| 왼쪽 | 값 `price` 20/28 700(고정폭 숫자), 폭 64 고정이라 설명이 한 줄로 맞아요 |
| 가운데 | 설명 `body` 16/24 `fgNeutralSubtle` |
| 오른쪽 | Tick 24 |
| 행 사이 | 8 |
| 상태 | ChoiceCard와 같아요 |
| 고르면 넘어가는 화면 | 고름 표시를 `durationSelect` 180ms 보인 뒤 다음 질문 |

## Segmented (몸 크기처럼 2~4개를 나란히)

| 항목 | 값 |
|---|---|
| 칸 | 같은 폭, 사이 8, 높이 64, 모서리 `radius.r4` |
| 글자 | 값 `listTitle` 16/22 600, 아래 보조 `tag` 12/16 `fgNeutralSubtle`, 사이 2 |
| 상태 | 기본: 1px `strokeNeutralWeak` / 고름: 2px `fgNeutral`, 값 글자 그대로 `fgNeutral`(초록 아님) / 누름: `bgNeutralWeak` |

## Tick (선택 표시 원)

| 항목 | 값 |
|---|---|
| 크기 | `size.tick` 24, 체크 아이콘 14, 선 3px |
| 꺼짐 | 1.5px `strokeNeutralWeak`, 사진 위에서는 바탕 `rgba(0,0,0,0.24)` + 흰 1.5px |
| 켜짐 | `bgNeutralSolid` + 흰 체크. 사진 위에서는 흰 원 + 검은 체크 |
| 움직임 | 켜질 때 체크가 그려지는 180ms(`easeOutExpo`), 원은 크기 변화 없음 |
| 체크박스(약관 동의 등) | 유일하게 초록: 켜짐이 `bgBrandSolid`. 모양은 원이 아니라 모서리 6의 사각형 |

## DogPhoto

강아지 사진과, 사진이 없을 때의 자리.

| 항목 | 값 |
|---|---|
| 비율 | 1:1 |
| 모서리 | 타일 `radius.r4` 16, 목록 썸네일 48은 `radius.r3` 12, 원형은 채팅 머리와 피드 머리 줄만 |
| 사진 | `contentFit="cover"`, 바탕 `bgNeutralWeak`(불러오는 동안) |

**사진이 없을 때 (2026-12-30 결정)**

- 바탕은 그 강아지의 색 `bgTint*`, 가운데에 `icons/dog.svg`를 타일 폭의 40%(48 썸네일은 24) 크기, 색 `fgTint*`로 그려요.
- 강아지 색은 강아지 id로 정해요: id의 글자 코드 합을 4로 나눈 나머지 → 0 모래(Sand), 1 이끼(Moss), 2 하늘(Sky), 3 복숭아(Peach). 목록 순서가 바뀌어도 같은 강아지는 같은 색이에요.
- 내 강아지일 때만 오른쪽 아래에 카메라 배지: 32 원, `bgLayerDefault`, 1px `strokeNeutralSubtle`, camera 아이콘 16 `fgNeutral`, 타일 끝에서 8 안쪽. 누르면 사진 고르기.
- 이름 첫 글자는 쓰지 않아요. 첫 글자 동그라미는 사람(보호자, 시터) 자리에만 써요.

```ts
const TINTS = ['Sand', 'Moss', 'Sky', 'Peach'] as const;
export function dogTint(id: string) {
  let n = 0;
  for (let i = 0; i < id.length; i++) n += id.charCodeAt(i);
  const t = TINTS[n % 4];
  return { bg: `bgTint${t}` as const, fg: `fgTint${t}` as const };
}
```

## DogTile (예약 홈에서 강아지 고르기)

| 항목 | 값 |
|---|---|
| 배치 | 두 칸 격자, 사이 12. 한 마리면 반 칸. 마지막 칸은 "강아지 등록하기" |
| 사진 | DogPhoto 1:1 타일 |
| 이름 줄 | 사진 아래 12, `listTitle` 16/22 600. 아래 보조 `detail` 13/19 `fgNeutralSubtle`("진돗개 믹스, 중형"), 사이 2 |
| Tick | 사진 오른쪽 위 12 안쪽, 사진 위 스타일 |
| 고름 | 사진에 2px `fgNeutral` 테두리를 바깥으로 3px 띄워서(바탕색 간격) 그려요. 사진 자체는 줄지 않아요 |
| 누름 | 타일 전체 0.97 |
| 등록하기 칸 | 사진 자리와 같은 1:1, 바탕 `bgNeutralWeak`, 테두리 없음(점선 쓰지 않음), 가운데 plus 24 `fgNeutral` 위 48 원(`bgLayerDefault`). 아래 이름 줄 자리에 "강아지 등록하기" `listTitle` + "이름과 크기면 돼요" `detail` — 강아지 타일과 높이가 같아요 |

## AnswerRow (위에 쌓이는 고른 답)

| 항목 | 값 |
|---|---|
| 묶음 | 모서리 `radius.r4`, 바탕 `bgLayerBasement`, 위아래 안쪽 4, 아래 여백 24 |
| 한 줄 | 높이 48, 좌우 16. 왼쪽 이름 `detail` `fgNeutralSubtle` 폭 48, 값 `listTitle` 한 줄, 오른쪽 "바꾸기" `buttonSmall` `fgNeutralMuted` |
| 줄 사이 | 경계선 없음(같은 바탕 안에서 줄 간격으로 나눠요) |
| 누름 | 줄 바탕 `bgNeutralWeak` |
| 새 답이 쌓일 때 | 위에서 12 내려오며 나타남, `durationEnter` 280ms |

## SocialLoginButton

| 항목 | 값 |
|---|---|
| 크기 | Button large와 같아요: 56, `radius.r4`, 가로 꽉 |
| 로고 | 왼쪽 20 안쪽, 20×20. 각 회사가 준 로고 파일만(직접 그리지 않음) |
| 글자 | `buttonLarge`, 가운데 |
| 카카오 | 바탕 #FEE500, 글자 rgba(0,0,0,0.85), 말풍선 로고. 문구 "카카오로 시작하기" |
| Apple | 바탕 `bgNeutralSolid`(라이트에서 검정, 다크에서 흰색), 글자 `fgOnNeutralSolid`, Apple 로고. 문구 "Apple로 계속하기". iOS에서만 큰 버튼 |
| 네이버 | 원형 아이콘 버튼 56, 바탕 #03C75A, 흰 N 로고 |
| 이메일 | 원형 아이콘 버튼 56, 바탕 `bgNeutralWeak`, mail 24 |
| 누름 | 0.98 + 바탕을 4% 어둡게(브랜드 색이라 pressed 토큰 없음) |
| 불러오는 중 | 누른 버튼만 로고 자리에 작은 원이 돌고, 나머지 버튼은 비활성 |

## Notice (안내 상자)

| 항목 | 값 |
|---|---|
| 모양 | 모서리 `radius.r4`, 안쪽 20, 바탕 `bgLayerBasement`(일반), `bgBrandWeak`(완료), `bgCriticalWeak`(오류) |
| 글자 | 제목 `cardTitle`, 본문 `body`, 사이 4 |
| 아이콘 | 있으면 제목 왼쪽 24, 글자와 12 |
| 왼쪽 띠 | 쓰지 않아요 |

## Skeleton, EmptyState

| 항목 | 값 |
|---|---|
| Skeleton | 실제 내용과 같은 크기의 `bgNeutralWeak` 면, 같은 모서리. 1.2초 주기로 밝기가 숨쉬듯 바뀌어요(줄이기 설정에서는 멈춤) |
| EmptyState | 위아래 40, 가운데 정렬: 56 원(`bgNeutralWeak`) 안 아이콘 24 `fgNeutralMuted` → 16 → 제목 `cardTitle` → 4 → 설명 `body` `fgNeutralSubtle` → 24 → Button medium neutral 하나 |

## PhotoSlot (강아지 등록의 사진 칸)

| 항목 | 값 |
|---|---|
| 크기 | 120×120, 가운데, 모서리 `radius.r4` |
| 비어 있음 | DogPhoto의 "사진 없음" 모습(이름을 적으면 그 이름으로 정해질 색은 저장 뒤 id로 정해지므로, 등록 중에는 모래색) + 카메라 배지 |
| 사진 있음 | 사진 + 오른쪽 아래 카메라 배지(바꾸기) |
| 아래 | "사진 넣기" `buttonSmall` `fgNeutralMuted`, 8 아래. 선택 항목이에요 |
