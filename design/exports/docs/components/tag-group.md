# TagGroup

점으로 이어진 보조 정보 한 줄이에요. "역삼동 · 1시간 전 · 댓글 4"처럼 여러 정보를 가볍게 이어요.

> **이 문서를 읽고 나면**
> - 보조 정보를 점으로 이어 한 줄에 쓸 수 있어요.

```preview
<div style="display:grid;gap:8px"><span class="md-tags md-num"><span>역삼동</span><span>1시간 전</span><span>댓글 4</span></span><span class="md-tags md-num"><span>4.9 (48)</span><span>120m</span><span>답장 10분</span></span></div>
```

## 언제 쓰나, 언제 안 쓰나

| 이럴 때 써요 | 이럴 때는 다른 부품을 써요 |
|---|---|
| 목록 줄, 글 아래의 보조 정보 여러 개 | 눈에 띄어야 할 상태 → [Badge](badge.html) |

## 구조

1. 정보 조각 여러 개
2. 사이의 점: 2px 원(글자 가운데점 `·`을 치지 않고 그려요)

## 속성

| 속성 | 값 |
|---|---|
| 강조 조각 | 하나만 `fg-neutral-muted` 굵게(예: 가격) |
| 넘칠 때 | 한 줄로 두고, 첫 조각만 말줄임 |

## 상태

상태가 없어요.

## 치수

| 자리 | 값 | 토큰 |
|---|---|---|
| 글자 | 13/19 `fg-neutral-subtle` | `detail` |
| 조각 사이 | 8px + 점 | `x2` |
| 점 | 2px 원 | |

## 해요 / 하지 마요

```do 점은 그려서 간격을 맞춰요
<span class="md-tags"><span>역삼동</span><span>1시간 전</span></span>
```

```dont 글자 가운데점은 글꼴마다 위치가 달라요
<span style="font:400 13px/19px var(--font-sans);color:var(--fg-neutral-subtle)">역삼동 · 1시간 전</span>
```

## 가져다 쓰기

**캔버스(웹):** `<span class="md-tags md-num"><span>…</span><span>…</span></span>`.

**앱(React Native):** 아직 없어요.

## 쓰인 화면

- 동네 이야기(`Community`), 시터 고르기(`Matching`), 소셜 피드(`SocialFeed`)

## 바뀐 기록

- 2027-01-02 · 사전에 처음 씀
