# DatePicker

달력에서 날짜를 고르는 부품이에요. 한 번은 여러 날을, 반복은 시작과 끝을 골라요.

> **이 문서를 읽고 나면**
> - 달력에서 고른 날, 반복 기간, 산책하는 날을 구분해 그릴 수 있어요.

```preview
<div style="display:grid;grid-template-columns:repeat(7,1fr);text-align:center;font:400 13px/19px var(--font-sans);color:var(--fg-neutral-subtle);gap:4px 0">
  <span>일</span><span>월</span><span>화</span><span>수</span><span>목</span><span>금</span><span>토</span>
  <span style="height:44px;display:grid;place-items:center;font:400 16px/24px var(--font-sans);color:var(--fg-critical)">8</span>
  <span style="height:44px;display:grid;place-items:center"><span style="width:36px;height:36px;border-radius:9999px;display:grid;place-items:center;background:var(--bg-neutral-solid);color:var(--fg-on-neutral-solid);font:700 16px/24px var(--font-sans)">9</span></span>
  <span style="height:44px;display:grid;place-items:center;font:400 16px/24px var(--font-sans);color:var(--fg-neutral)">10</span>
  <span style="height:44px;display:grid;place-items:center"><span style="width:36px;height:36px;border-radius:9999px;display:grid;place-items:center;background:var(--bg-neutral-solid);color:var(--fg-on-neutral-solid);font:700 16px/24px var(--font-sans)">11</span></span>
  <span style="height:44px;display:grid;place-items:center;font:400 16px/24px var(--font-sans);color:var(--fg-neutral)">12</span>
  <span style="height:44px;display:grid;place-items:center;font:700 16px/24px var(--font-sans);color:var(--fg-brand)">13</span>
  <span style="height:44px;display:grid;place-items:center;font:400 16px/24px var(--font-sans);color:var(--fg-neutral)">14</span>
</div>
```

## 언제 쓰나, 언제 안 쓰나

| 이럴 때 써요 | 이럴 때는 다른 부품을 써요 |
|---|---|
| 예약 날짜(한 번, 반복), 캘린더 탭 | 가까운 며칠 중 하나 → [Chip](chip.html) |
| | 다른 칸과 나란한 날짜 칸 → [InputButton](input-button.html)에서 시트로 열기 |

## 구조

1. 달 제목: "2026년 11월", 위에 붙어 스크롤
2. 요일 줄
3. 날 칸: 숫자 + 아래 점(산책이 있는 날)

## 속성

| 방식 | 고르는 법 | 모습 |
|---|---|---|
| 한 번 | 여러 날을 눌러 켜고 끄기 | 고른 날마다 검은 원 |
| 반복 | 요일 + 시작일과 끝일 | 끝 두 날 검은 원, 사이는 `bg-neutral-weak` 띠 |

## 상태

| 날 | 모습 |
|---|---|
| 기본 | 16/24 `fg-neutral` |
| 오늘 | 1.5px 테두리 원 |
| 고름 | `bg-neutral-solid` 원, `fg-on-neutral-solid` 굵게 |
| 반복 산책하는 날 | `fg-brand` 굵게 + 아래 점 |
| 일요일, 공휴일 | `fg-critical` |
| 지난 날, 안 되는 날 | `fg-disabled`, 누를 수 없음 |

## 치수

| 자리 | 값 | 토큰 |
|---|---|---|
| 날 칸 | 폭 7등분, 높이 44~50px | `touch-min` |
| 고른 원 | 36px | |
| 점 | 4~5px | |
| 달 제목 | 17/24 700 | `card-title` |

## 해요 / 하지 마요

```do 고른 날은 검은 원
<span style="display:inline-grid;place-items:center;width:36px;height:36px;border-radius:9999px;background:var(--bg-neutral-solid);color:#fff;font-weight:700">9</span>
```

```dont 고른 날을 초록으로 칠하지 않아요
<span style="display:inline-grid;place-items:center;width:36px;height:36px;border-radius:9999px;background:var(--bg-brand-solid);color:#fff;font-weight:700">9</span>
```

## 가져다 쓰기

**캔버스(웹):** 캘린더 탭은 `cl-day`, `cl-num`, `cl-dot`. 예약 단계(`MainR`)는 화면 안에서 날마다 모양을 적어요.

**앱(React Native):** 아직 없어요.

**맞출 것:** 달력이 캘린더 탭(`cl-`)과 예약 단계(`md-cal`) 두 벌이에요. 6단계에서 하나로.

## 쓰인 화면

- 캘린더(`GuardianCalendar`, `SitterSchedule`), 예약 단계(`MainR`)

## 바뀐 기록

- 2027-01-02 · 사전에 처음 씀
- 2027-01-01 · 고른 날을 초록에서 검정으로, 반복 띠를 회색으로
