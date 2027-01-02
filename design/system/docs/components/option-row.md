# OptionRow

산책 길이처럼 짧은 값을 고르는 한 줄 선택지예요. 고르면 바로 다음 질문으로 넘어갈 수 있어요.

> **이 문서를 읽고 나면**
> - 값과 설명이 있는 한 줄 선택지를 놓을 수 있어요.
> - 고르면 넘어가는 화면에서 고른 표시를 얼마나 보여 주는지 알 수 있어요.

```preview
<div class="r-rows" role="radiogroup" aria-label="산책 길이">
  <button class="r-row" type="button" role="radio" aria-checked="false" data-pick="len"><b style="width:64px;font:700 20px/28px var(--font-sans);font-variant-numeric:tabular-nums">30분</b><span style="flex:1;font:400 16px/24px var(--font-sans);color:var(--fg-neutral-subtle)">짧게 동네 한 바퀴</span><span class="r-tick">{{icon:check}}</span></button>
  <button class="r-row" type="button" role="radio" aria-checked="false" data-pick="len"><b style="width:64px;font:700 20px/28px var(--font-sans);font-variant-numeric:tabular-nums">60분</b><span style="flex:1;font:400 16px/24px var(--font-sans);color:var(--fg-neutral-subtle)">공원까지 다녀와요</span><span class="r-tick">{{icon:check}}</span></button>
  <button class="r-row" type="button" role="radio" aria-checked="false" data-pick="len"><b style="width:64px;font:700 20px/28px var(--font-sans);font-variant-numeric:tabular-nums">90분</b><span style="flex:1;font:400 16px/24px var(--font-sans);color:var(--fg-neutral-subtle)">시터와 대화로 정해요</span><span class="r-tick">{{icon:check}}</span></button>
</div>
```

## 언제 쓰나, 언제 안 쓰나

| 이럴 때 써요 | 이럴 때는 다른 부품을 써요 |
|---|---|
| 짧은 값 3~6개 중 하나(길이, 시간대, 횟수) | 설명이 긴 큰 선택지 → [ChoiceCard](choice-card.html) |
| 값마다 한 줄 설명이 도움이 될 때 | 2~4개를 나란히 → Segmented |
| | 정보를 보여 주고 이동 → [ListRow](list-row.html) |

## 구조

1. 줄(Container): 좌우 20px 안, 둥근 칸
2. 값: 왼쪽, 폭 64px로 고정해서 설명 줄이 맞아요
3. 설명: 가운데 한 줄
4. [Tick](tick.html): 오른쪽

## 속성

### 고르면 넘어가기

질문 하나에 답 하나인 화면(산책 길이)은 버튼 없이, 고르면 바로 다음 질문으로 넘어가요. 이때 **고른 표시를 180ms 보여 준 뒤** 넘어가요. 바로 넘어가면 무엇을 골랐는지 볼 틈이 없어요.

### 고른 뒤 버튼

답을 고친 뒤 확인이 필요한 화면은 아래 버튼 칸에 "30분 산책 맡기기"처럼 고른 값을 담은 버튼을 둬요.

## 상태

[ChoiceCard](choice-card.html)와 같아요.

| 상태 | 바탕 | 테두리 | Tick |
|---|---|---|---|
| 기본 | `bg-layer-default` | 1px `stroke-neutral-weak` | 빈 원 |
| 누름 | `bg-neutral-weak`, 0.98배 | 1px | 그대로 |
| 고름 | `bg-layer-default` | 2px `fg-neutral` | 검은 원 + 흰 체크 |
| 비활성(그날 안 되는 시간) | `bg-disabled` | 없음 | 없음, 설명에 이유 |

## 치수

| 자리 | 값 | 토큰 |
|---|---|---|
| 최소 높이 | 64px | |
| 안쪽 | 위아래 16px, 좌우 20px | `x4`, `x5` |
| 모서리 | 16px | `r4` |
| 값 | `price` 20/28 700, 고정폭 숫자, 폭 64px | |
| 설명 | `body` 16/24 `fg-neutral-subtle` | |
| 사이(값, 설명, Tick) | 12px | `x3` |
| 줄 사이 | 8px | `x2` |

## 움직임과 피드백

- 누름 0.98배(120ms), 고름 표시 180ms, 가벼운 진동(`hapticSelect`).
- 고르면 넘어가는 화면: 180ms 뒤 다음 질문이 아래에서 12px 올라오며 나타나고(280ms), 고른 답은 위 답 줄(AnswerRow)에 쌓여요.

## 문구

- 값은 숫자와 단위: "30분", "주 2회".
- 설명은 그 값이 어떤 느낌인지: "짧게 동네 한 바퀴". "30분 코스"처럼 값을 되풀이하지 않아요.

## 해요 / 하지 마요

```do 값의 폭을 맞추면 설명이 한 줄로 서요
<div class="r-rows">
  <div class="r-row"><b style="width:64px;font:700 20px/28px var(--font-sans)">30분</b><span style="flex:1;color:var(--fg-neutral-subtle)">짧게 동네 한 바퀴</span><span class="r-tick"></span></div>
  <div class="r-row"><b style="width:64px;font:700 20px/28px var(--font-sans)">60분</b><span style="flex:1;color:var(--fg-neutral-subtle)">공원까지 다녀와요</span><span class="r-tick"></span></div>
</div>
```

```dont 값과 설명을 한 덩어리로 쓰면 빠르게 훑어보기 어려워요
<div class="r-rows">
  <div class="r-row"><span style="flex:1">30분 코스 (짧은 산책)</span><span class="r-tick"></span></div>
  <div class="r-row"><span style="flex:1">60분 코스 (공원 산책)</span><span class="r-tick"></span></div>
</div>
```

## 비슷한 것과 비교

ChoiceCard, OptionRow, Segmented의 비교는 [ChoiceCard](choice-card.html#비슷한-것과-비교)에 있어요.

## 접근성

- 묶음은 `role="radiogroup"`, 줄마다 `role="radio"`와 `aria-checked`. 값과 설명이 한 번에 읽혀요("30분, 짧게 동네 한 바퀴").
- 고르면 넘어가는 화면에서는 포커스가 다음 질문의 제목으로 옮겨가요.

## 가져다 쓰기

**캔버스(웹)**

```html
<div class="r-rows" role="radiogroup" aria-label="산책 길이">
  <button class="r-row" type="button" role="radio" aria-checked="false">
    <b>30분</b><span>짧게 동네 한 바퀴</span><span class="r-tick">{{icon:check}}</span>
  </button>
</div>
```

**앱(React Native)**

```tsx
import { OptionRow, ChoiceStack } from '@/components/Choice';

<ChoiceStack label="산책 길이" gap={8}>
  <OptionRow value="30분" note="짧게 동네 한 바퀴" on={len === 30} onPress={() => pick(30)} />
</ChoiceStack>
```

## 쓰인 화면

- 예약 홈 산책 길이(`RHomeLength`), 예약 단계(`MainR`)

## 바뀐 기록

- 2027-01-02 · 사전에 처음 씀
