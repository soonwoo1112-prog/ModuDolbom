# TimeWheel

휠을 굴려 시간을 고르는 부품이에요. 오전·오후, 시, 분(15분 단위) 세 칸이에요.

> **이 문서를 읽고 나면**
> - 시간 휠의 고른 칸과 나머지 칸 모습을 알 수 있어요.

```preview
<div style="position:relative;display:grid;grid-template-columns:repeat(3,1fr);height:220px;padding:0 8px;border-radius:16px;background:var(--bg-layer-basement);text-align:center;overflow:hidden">
  <div style="position:absolute;left:8px;right:8px;top:88px;height:44px;border-radius:12px;background:var(--bg-layer-default);box-shadow:0 0 0 1px var(--stroke-neutral-subtle)"></div>
  <div style="position:relative;display:grid;align-content:center;font:500 17px/44px var(--font-sans);color:var(--fg-neutral-subtle)"><span>&nbsp;</span><span>오전</span><b style="font:700 22px/44px var(--font-sans);color:var(--fg-neutral)">오후</b><span>&nbsp;</span><span>&nbsp;</span></div>
  <div style="position:relative;display:grid;align-content:center;font:500 17px/44px var(--font-sans);color:var(--fg-neutral-subtle);font-variant-numeric:tabular-nums"><span>10</span><span>11</span><b style="font:700 22px/44px var(--font-sans);color:var(--fg-neutral)">12</b><span>1</span><span>2</span></div>
  <div style="position:relative;display:grid;align-content:center;font:500 17px/44px var(--font-sans);color:var(--fg-neutral-subtle);font-variant-numeric:tabular-nums"><span>00</span><span>15</span><b style="font:700 22px/44px var(--font-sans);color:var(--fg-neutral)">30</b><span>45</span><span>&nbsp;</span></div>
</div>
```

## 언제 쓰나, 언제 안 쓰나

| 이럴 때 써요 | 이럴 때는 다른 부품을 써요 |
|---|---|
| 산책 시작 시간 | 정해진 몇 개 시간대 → [OptionRow](option-row.html) |

## 구조

1. 바탕: `bg-layer-basement` 둥근 칸
2. 고른 띠: 가운데 흰 칸
3. 휠 셋: 오전·오후 / 시 / 분
4. 위아래 흐림: 끝 칸이 흐려져요

## 속성

| 속성 | 값 |
|---|---|
| 분 단위 | 15분(00, 15, 30, 45). 2026-11-12 결정 |
| 날짜마다 다른 시간 | 휠 아래에 날짜 줄이 생겨, 누른 날짜의 시간만 바꿔요 |

## 상태

| 칸 | 모습 |
|---|---|
| 가운데(고름) | 22/44 700 `fg-neutral` |
| 나머지 | 17/44 500 `fg-neutral-subtle` |

## 치수

| 자리 | 값 | 토큰 |
|---|---|---|
| 한 칸 높이 | 44px | `wheel-item` |
| 전체 | 다섯 칸, 220px | |
| 모서리 | 바탕 16px, 띠 12px | `r4`, `r3` |
| 고른 값 | 22/44 700 | `wheel` |

## 해요 / 하지 마요

```do 고른 칸만 크고 진하게
<div style="display:grid;text-align:center;font:500 17px/44px var(--font-sans);color:var(--fg-neutral-subtle)"><span>11</span><b style="font:700 22px/44px var(--font-sans);color:var(--fg-neutral)">12</b><span>1</span></div>
```

```dont 고른 칸을 초록으로 칠하지 않아요
<div style="display:grid;text-align:center;font:500 17px/44px var(--font-sans);color:var(--fg-neutral-subtle)"><span>11</span><b style="font:700 22px/44px var(--font-sans);color:#fff;background:var(--bg-brand-solid);border-radius:12px">12</b><span>1</span></div>
```

## 가져다 쓰기

**캔버스(웹):** `rb-wheels`(바탕), `rb-wheels__band`(고른 띠), `rb-wheel`(휠 하나, 스크롤 맞춤).

**앱(React Native):** 아직 없어요. 플랫폼 시간 선택기를 쓸지 이 모양을 만들지는 앱에서 정해요.

## 쓰인 화면

- 예약 단계(`MainR`)

## 바뀐 기록

- 2027-01-02 · 사전에 처음 씀(분은 15분 단위, 예약 흐름 결정을 따름)
