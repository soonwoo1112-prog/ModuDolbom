# ChoiceCard

역할 고르기처럼 설명이 필요한 큰 선택지예요. 2~3개 중 하나를 골라요.

> **이 문서를 읽고 나면**
> - 큰 선택지를 고른 모습까지 바르게 놓을 수 있어요.
> - ChoiceCard와 OptionRow 중 무엇을 쓸지 정할 수 있어요.

```preview
<div class="r-cards" role="radiogroup" aria-label="역할">
  <button class="r-card" type="button" role="radio" aria-checked="false" data-pick="role"><span class="r-card__ico">{{icon:paw}}</span><span class="r-card__text"><b>산책을 맡길래요</b><small>바쁜 날, 같은 동네 이웃에게 강아지 산책을 부탁해요</small></span><span class="r-tick">{{icon:check}}</span></button>
  <button class="r-card" type="button" role="radio" aria-checked="false" data-pick="role"><span class="r-card__ico">{{icon:footprints}}</span><span class="r-card__text"><b>산책을 맡아 줄래요</b><small>시간 날 때 이웃 강아지를 산책시키고 돈을 받아요</small></span><span class="r-tick">{{icon:check}}</span></button>
</div>
```

눌러서 골라 보세요.

## 언제 쓰나, 언제 안 쓰나

| 이럴 때 써요 | 이럴 때는 다른 부품을 써요 |
|---|---|
| 고르기 전에 설명이 필요할 때(역할, 요금 방식) | 짧은 값 여러 개(30분, 60분, 90분) → [OptionRow](option-row.html) |
| 선택지가 2~3개일 때 | 2~4개를 나란히 → Segmented |
| 그 화면의 질문 하나에 답할 때 | 여러 개를 고를 때 → Checkbox, [Chip](chip.html) |

## 구조

1. 카드(Container): 가로 꽉, 둥근 모서리
2. 왼쪽 그림: 48px 원 안 아이콘 24px
3. 글자: 제목 + 설명 한두 줄
4. 오른쪽: [Tick](tick.html)

## 속성

### 그림

- 아이콘이 있으면 왼쪽 48px 원(`bg-neutral-weak`)에 넣어요.
- 아이콘은 뜻이 바로 보이는 것만(paw 맡기기, footprints 맡아 주기). 없어도 돼요.

### 고르기 방식

- 하나만 골라요(`radio`). 고르면 아래 버튼이 그 답을 담아 초록으로 바뀌어요("보호자로 시작하기").
- 여러 개를 고르는 큰 선택지는 만들지 않아요.

## 상태

| 상태 | 바탕 | 테두리 | Tick |
|---|---|---|---|
| 기본 | `bg-layer-default` | 1px `stroke-neutral-weak` | 빈 원(1.5px `stroke-neutral-weak`) |
| 누름 | `bg-neutral-weak`, 0.98배 | 1px `stroke-neutral-weak` | 그대로 |
| 고름 | `bg-layer-default` | 2px `fg-neutral` | 검은 원 `bg-neutral-solid` + 흰 체크 14px |
| 비활성 | `bg-disabled` | 없음 | 없음 |

고른 카드는 초록으로 칠하지 않아요. 테두리가 1px에서 2px로 바뀌어도 안쪽 글자가 움직이지 않게, 바깥 1px 자리를 비워 둬요.

## 치수

| 자리 | 값 | 토큰 |
|---|---|---|
| 모서리 | 16px | `r4` |
| 안쪽 | 20px | `x5` |
| 최소 높이 | 88px | |
| 그림 원 | 48px, 아이콘 24px | `icon` |
| 그림 → 글자 | 16px | `x4` |
| 제목 | `card-title` 17/24 700 | |
| 제목 → 설명 | 4px | `x1` |
| 설명 | `detail` 13/19 `fg-neutral-subtle` | |
| 글자 → Tick | 12px | `x3` |
| 카드 사이 | 12px | `x3` |

## 움직임과 피드백

- 누르는 동안 0.98배와 `bg-neutral-weak`(120ms).
- 고르면 테두리와 Tick이 `duration-select` 180ms로 나타나고, 가벼운 진동(`hapticSelect`)을 줘요.
- 아래 안내 칸이 초록 버튼으로 바뀌어요(180ms).

## 문구

- 제목은 사용자의 말로: "산책을 맡길래요" / "산책을 맡아 줄래요". "보호자", "시터"처럼 우리 용어만 쓰지 않아요.
- 설명은 그걸 고르면 무엇을 하게 되는지 한 줄.

## 해요 / 하지 마요

```do 고른 것은 검은 테두리와 체크
<div class="r-cards">
  <div class="r-card" aria-checked="true"><span class="r-card__text"><b>산책을 맡길래요</b><small>같은 동네 이웃에게 부탁해요</small></span><span class="r-tick" style="background:var(--bg-neutral-solid);color:var(--fg-on-neutral-solid);box-shadow:none">{{icon:check}}</span></div>
  <div class="r-card"><span class="r-card__text"><b>산책을 맡아 줄래요</b><small>이웃 강아지를 산책시켜요</small></span><span class="r-tick"></span></div>
</div>
```

```dont 초록으로 칠하면 아래 버튼과 다투어요
<div class="r-cards">
  <div class="r-card" style="box-shadow:inset 0 0 0 2px var(--bg-brand-solid);background:var(--bg-brand-weak)"><span class="r-card__text"><b style="color:var(--fg-brand)">산책을 맡길래요</b><small>같은 동네 이웃에게 부탁해요</small></span><span class="r-tick" style="background:var(--bg-brand-solid);color:#fff;box-shadow:none">{{icon:check}}</span></div>
  <div class="r-card"><span class="r-card__text"><b>산책을 맡아 줄래요</b><small>이웃 강아지를 산책시켜요</small></span><span class="r-tick"></span></div>
</div>
```

## 비슷한 것과 비교

| | ChoiceCard | OptionRow | Segmented |
|---|---|---|---|
| 선택지 | 2~3개 | 3~6개 | 2~4개 |
| 설명 | 한두 줄 | 한 줄 | 아래 작은 보조 |
| 놓임 | 세로로 쌓기 | 세로로 쌓기 | 가로로 나란히 |
| 예 | 역할 | 산책 길이 | 몸 크기 |

## 접근성

- 묶음은 `role="radiogroup"`에 이름(`aria-label="역할"`), 카드마다 `role="radio"`와 `aria-checked`.
- 제목과 설명이 한 번에 읽혀요. 그림과 Tick은 꾸밈이라 읽히지 않아요.
- 화살표 키로 카드 사이를 옮겨 다녀요.

## 가져다 쓰기

**캔버스(웹)**

```html
<div class="r-cards" role="radiogroup" aria-label="역할">
  <button class="r-card" type="button" role="radio" aria-checked="true">
    <span class="r-card__ico">{{icon:paw}}</span>
    <span class="r-card__text"><b>산책을 맡길래요</b><small>바쁜 날, 같은 동네 이웃에게 강아지 산책을 부탁해요</small></span>
    <span class="r-tick">{{icon:check}}</span>
  </button>
</div>
```

**앱(React Native)**

```tsx
import { ChoiceCard, ChoiceStack } from '@/components/Choice';

<ChoiceStack label="역할">
  <ChoiceCard icon="paw" title="산책을 맡길래요" body="바쁜 날, 같은 동네 이웃에게 강아지 산책을 부탁해요" on={role === 'g'} onPress={() => setRole('g')} />
  <ChoiceCard icon="footprints" title="산책을 맡아 줄래요" body="시간 날 때 이웃 강아지를 산책시키고 돈을 받아요" on={role === 's'} onPress={() => setRole('s')} />
</ChoiceStack>
```

**맞출 것:** 예전 캔버스 가입 화면(`SignupRole`)은 `ac-role`을 써요. 6단계에서 `r-card`로 합쳐요.

## 쓰인 화면

- 역할 고르기(`RRole`, `SignupRole`)

## 바뀐 기록

- 2027-01-02 · 사전에 처음 씀
- 2027-01-01 · 고른 모습을 초록에서 중립으로
