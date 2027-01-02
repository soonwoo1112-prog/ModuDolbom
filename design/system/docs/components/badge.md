# Badge

대상의 속성이나 상태를 보여 주는 작은 글자 칸이에요. 누를 수 없어요.

> **이 문서를 읽고 나면**
> - 배지 색을 뜻에 맞게 고를 수 있어요.
> - 배지와 칩을 구분할 수 있어요.

```preview
<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
  <span class="md-badge md-badge--brand">같은 아파트</span>
  <span class="md-badge">새로 온 시터</span>
  <span class="md-badge md-badge--info">답장 기다리는 중</span>
  <span class="md-badge md-badge--brand">확정</span>
  <span class="md-badge md-badge--critical">취소됨</span>
  <span class="md-badge md-badge--outline">반복</span>
</div>
```

## 언제 쓰나, 언제 안 쓰나

| 이럴 때 써요 | 이럴 때는 다른 부품을 써요 |
|---|---|
| 이름 옆 믿음의 근거("같은 아파트") | 누르는 조건 → [Chip](chip.html) |
| 예약과 요청의 상태("확정", "답장 대기") | 여러 보조 정보 → [TagGroup](tag-group.html) |
| | 읽지 않은 수 → IconButton의 알림 수 |

## 구조

1. 칸: 작은 둥근 네모
2. 글자: 한두 단어

## 속성

| 종류 | 색 | 쓰는 곳 |
|---|---|---|
| brand | `bg-brand-weak` / `fg-brand` | "같은 아파트", "확정". 초록을 쓰는 몇 안 되는 예외 |
| neutral | `bg-neutral-weak` / `fg-neutral-muted` | "새로 온 시터", 일반 속성 |
| info | `bg-informative-weak` / `fg-informative` | 기다리는 상태 |
| critical | `bg-critical-weak` / `fg-critical` | 취소, 문제 |
| outline | 테두리 `stroke-neutral-weak` | 약한 표시("반복") |

## 상태

상태가 없어요. 누를 수 없고, 누름 반응도 없어요.

## 치수

| 자리 | 값 | 토큰 |
|---|---|---|
| 높이 | 20~24px | |
| 좌우 안쪽 | 6~8px | |
| 모서리 | 4~6px | `r1`, `r1_5` |
| 글자 | 12/16 500 | `tag` |
| 이름과 사이 | 8px | `x2` |

## 해요 / 하지 마요

```do 상태는 단어로, 색은 뜻에 맞게
<div style="display:flex;gap:8px"><span class="md-badge md-badge--brand">확정</span><span class="md-badge md-badge--critical">취소됨</span></div>
```

```dont 한 줄에 배지를 여러 개 늘어놓지 않아요
<div style="display:flex;gap:4px;flex-wrap:wrap"><span class="md-badge md-badge--brand">같은 아파트</span><span class="md-badge">새로 온 시터</span><span class="md-badge md-badge--info">인증</span><span class="md-badge md-badge--outline">반복</span><span class="md-badge">추천</span></div>
```

한 줄에 두 개까지예요.

## 가져다 쓰기

**캔버스(웹):** `md-badge` + `--brand`, `--info`, `--critical`, `--outline`.

**앱(React Native):** 아직 없어요.

## 쓰인 화면

- 시터 고르기(`Matching`), 요청 현황(`Sent`), 시터 오늘(`SitterToday`)

## 바뀐 기록

- 2027-01-02 · 사전에 처음 씀
