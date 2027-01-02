# Radio

여러 개 중 하나만 고르는 작은 칸이에요. 모두돌봄에서는 대부분 OptionRow나 ChoiceCard가 이 일을 해요.

> **이 문서를 읽고 나면**
> - 라디오 대신 어떤 부품을 먼저 쓰는지 알 수 있어요.
> - 꼭 라디오를 써야 할 때의 모양을 알 수 있어요.

```preview
<div class="r-rows" role="radiogroup" aria-label="주소">
  <button class="r-row" type="button" role="radio" aria-checked="true" data-pick="addr" style="justify-content:space-between"><span style="display:flex;flex-direction:column;gap:2px;text-align:left"><b style="font:600 16px/22px var(--font-sans)">집</b><small style="font:400 13px/19px var(--font-sans);color:var(--fg-neutral-subtle)">역삼로 123, 101동</small></span><span class="r-tick">{{icon:check}}</span></button>
  <button class="r-row" type="button" role="radio" aria-checked="false" data-pick="addr" style="justify-content:space-between"><span style="display:flex;flex-direction:column;gap:2px;text-align:left"><b style="font:600 16px/22px var(--font-sans)">부모님 댁</b><small style="font:400 13px/19px var(--font-sans);color:var(--fg-neutral-subtle)">논현로 45</small></span><span class="r-tick">{{icon:check}}</span></button>
</div>
```

## 언제 쓰나, 언제 안 쓰나

| 이럴 때 써요 | 이럴 때는 다른 부품을 써요 |
|---|---|
| 줄마다 설명이 있는 하나 고르기(주소, 결제 수단) → 오른쪽 [Tick](tick.html)이 있는 줄 | 짧은 값 → [OptionRow](option-row.html) |
| | 설명이 긴 큰 선택지 → [ChoiceCard](choice-card.html) |
| | 여러 개 고르기 → [Checkbox](checkbox.html) |

**모두돌봄은 동그란 라디오 단추를 따로 쓰지 않아요.** 하나 고르기는 늘 줄이나 카드 전체를 누르고, 오른쪽 Tick으로 고른 것을 보여 줘요. 누르는 영역이 넓고, 고른 것이 테두리로도 보여요.

## 구조

1. 줄(Container): 누르는 영역 전체
2. 글자: 이름 + 보조
3. Tick: 오른쪽

## 속성

| 속성 | 값 |
|---|---|
| 기본 선택 | 처음부터 하나를 골라 두는 것은, 지난번에 고른 것이 있을 때만 |

## 상태

[OptionRow](option-row.html)와 같아요: 기본 1px `stroke-neutral-weak`, 고름 2px `fg-neutral` + 검은 Tick.

## 치수

| 자리 | 값 | 토큰 |
|---|---|---|
| 줄 | 최소 64px, 안쪽 16px 20px, `r4` | |
| 줄 사이 | 8px | `x2` |
| Tick | 24px | `tick` |

## 해요 / 하지 마요

```do 줄 전체를 누르고 Tick으로 보여요
<div class="r-rows"><div class="r-row" aria-checked="true" style="justify-content:space-between"><b>집</b><span class="r-tick">{{icon:check}}</span></div></div>
```

```dont 작은 동그라미만 누르게 하지 않아요
<div style="display:flex;align-items:center;gap:8px;font:400 16px/24px var(--font-sans)"><span style="width:16px;height:16px;border-radius:9999px;box-shadow:inset 0 0 0 5px var(--fg-neutral)"></span>집</div>
```

## 가져다 쓰기

**캔버스(웹):** `r-rows`(`role="radiogroup"`) 안에 `r-row`(`role="radio"`, `aria-checked`) + `r-tick`.

**앱(React Native):** `OptionRow`와 `ChoiceStack`을 써요.

## 쓰인 화면

- 만나는 곳(`MainR`), 결제 수단(`PayMethods`)

## 바뀐 기록

- 2027-01-02 · 사전에 처음 씀
