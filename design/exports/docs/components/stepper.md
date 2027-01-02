# Stepper

숫자를 하나씩 올리고 내리는 부품이에요. 가격, 하루 최대 산책 수처럼 작은 범위의 숫자에 써요.

> **이 문서를 읽고 나면**
> - 숫자 올리고 내리기를 설정 줄에 놓을 수 있어요.

```preview
<div style="margin:-24px -20px"><div class="md-item" style="grid-template-columns:minmax(0,1fr) auto"><span class="md-item__body"><span class="md-list-title" style="font-weight:600">하루 최대 산책</span><span class="md-item__muted">이만큼까지만 요청을 받아요</span></span><span class="st-stepper"><button type="button" aria-label="하나 줄이기">{{icon:minus}}</button><b>3</b><button type="button" aria-label="하나 늘리기">{{icon:plus}}</button></span></div></div>
```

## 언제 쓰나, 언제 안 쓰나

| 이럴 때 써요 | 이럴 때는 다른 부품을 써요 |
|---|---|
| 작은 범위(1~8)나 정해진 단위(1,000원씩) | 큰 숫자, 아무 값 → [TextField](text-field.html)(숫자 키보드) |

## 구조

1. 줄이기 버튼: 원
2. 값: 가운데, 고정폭 숫자
3. 늘리기 버튼: 원

## 속성

| 속성 | 값 |
|---|---|
| 단위 | 1, 또는 1,000원처럼 정해진 만큼 |
| 한계 | 가장 작은 값, 가장 큰 값에서 해당 버튼이 비활성 |

## 상태

| 상태 | 버튼 |
|---|---|
| 기본 | `bg-neutral-weak` |
| 누름 | `bg-neutral-weak-pressed`, 0.97배 |
| 한계 | `bg-disabled`, 아이콘 `fg-disabled` |

## 치수

| 자리 | 값 | 토큰 |
|---|---|---|
| 버튼 | 36px 원(누르는 영역 44px), 아이콘 16px | `button-small` |
| 값 | 17/24 700, 최소 폭 40px | |
| 사이 | 4px | `x1` |

## 해요 / 하지 마요

```do 한계에서는 버튼을 비활성으로
<span class="st-stepper"><button type="button" disabled aria-label="하나 줄이기" style="background:var(--bg-disabled);color:var(--fg-disabled)">{{icon:minus}}</button><b>1</b><button type="button" aria-label="하나 늘리기">{{icon:plus}}</button></span>
```

```dont 큰 숫자를 하나씩 올리게 하지 않아요
<span class="st-stepper"><button type="button">{{icon:minus}}</button><b>15,000</b><button type="button">{{icon:plus}}</button></span>
```

## 가져다 쓰기

**캔버스(웹):** `st-stepper`(안에 버튼 둘과 `b`).

**앱(React Native):** 아직 없어요.

줄이기 버튼은 `minus` 아이콘이에요(캔버스는 같은 모양을 화면 안에 직접 그려 두었어요).

## 쓰인 화면

- 시터 서비스 설정(`SitterService`)

## 바뀐 기록

- 2027-01-02 · 사전에 처음 씀
