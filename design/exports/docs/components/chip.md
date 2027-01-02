# Chip

조건을 고르거나 걸러 보는 작은 알약이에요. 누르면 그 자리에서 켜지고 꺼져요.

> **이 문서를 읽고 나면**
> - 칩을 하나 고르기와 여러 개 고르기로 나눠 쓸 수 있어요.
> - 칩과 버튼을 구분할 수 있어요.

```preview
<div style="display:flex;gap:8px;flex-wrap:wrap">
  <button class="r-chip" type="button" aria-pressed="true" data-pick="cat">전체</button>
  <button class="r-chip" type="button" aria-pressed="false" data-pick="cat">추천</button>
  <button class="r-chip" type="button" aria-pressed="false" data-pick="cat">나눔</button>
  <button class="r-chip" type="button" aria-pressed="false" data-pick="cat">질문</button>
  <button class="r-chip" type="button" aria-pressed="false" data-pick="cat">잃어버렸어요</button>
</div>
```

눌러서 골라 보세요.

## 언제 쓰나, 언제 안 쓰나

| 이럴 때 써요 | 이럴 때는 다른 부품을 써요 |
|---|---|
| 목록을 걸러 보기(전체, 추천, 나눔) | 행동을 실행하기 → [Button](button.html) |
| 정렬 바꾸기(좋아요 많은 순, 최신순) | 큰 선택지 하나 고르기 → [ChoiceCard](choice-card.html) |
| 여러 조건을 켜고 끄기(강아지 이름, 요일) | 설정 켜고 끄기 → Switch |

## 구조

1. 알약(Container)
2. 글자
3. 앞 아이콘(선택, 16px)

## 속성

### 하나 고르기 / 여러 개 고르기

| 방식 | 쓰는 곳 | 고른 모습 |
|---|---|---|
| 하나 고르기 | 걸러 보기, 정렬 | 늘 하나가 켜져 있어요("전체"가 기본) |
| 여러 개 고르기 | 강아지 고르기, 요일 | 0개 이상 |

```preview
<div style="display:flex;gap:8px">
  <button class="r-chip" type="button" aria-pressed="true" data-toggle>월</button>
  <button class="r-chip" type="button" aria-pressed="false" data-toggle>화</button>
  <button class="r-chip" type="button" aria-pressed="true" data-toggle>수</button>
  <button class="r-chip" type="button" aria-pressed="false" data-toggle>목</button>
  <button class="r-chip" type="button" aria-pressed="false" data-toggle>금</button>
</div>
```

### 줄

- 칩은 한 줄에 놓고, 넘치면 가로로 넘겨요. 첫 칩은 왼쪽 20px 선에서 시작해요.
- 두 줄로 감싸지 않아요(요일처럼 개수가 정해진 것만 한 줄에 맞춰요).

## 상태

| 상태 | 바탕 | 글자 |
|---|---|---|
| 기본 | `bg-neutral-weak` | `fg-neutral` |
| 누름 | `bg-neutral-weak-pressed`, 0.97배 | 그대로 |
| 고름 | `bg-neutral-solid` | `fg-on-neutral-solid` |
| 비활성 | `bg-disabled` | `fg-disabled` |

고른 칩은 검게 채워요. 초록으로 칠하지 않아요.

## 치수

| 자리 | 값 | 토큰 |
|---|---|---|
| 높이 | 36px(누르는 영역은 위아래로 넓혀 44px) | `chip-medium` |
| 좌우 안쪽 | 16px | `x4` |
| 모서리 | 알약 | `full` |
| 글자 | 14/20 600 | `button-small` |
| 칩 사이 | 8px | `x2` |
| 아이콘 | 16px, 글자와 4px | |

## 움직임과 피드백

- 누름 0.97배(120ms), 고르면 색이 `duration-select` 180ms로 바뀌고 가벼운 진동(`hapticSelect`).
- 걸러 보기 칩을 바꾸면 아래 목록은 움직임 없이 바로 바뀌어요.

## 문구

- 명사 한두 단어: "추천", "좋아요 많은 순". 동사나 문장을 쓰지 않아요.
- 개수는 필요할 때만 붙여요: "사진 12".

## 해요 / 하지 마요

```do 고른 칩은 검게
<div style="display:flex;gap:8px"><button class="r-chip" type="button" aria-pressed="true">좋아요 많은 순</button><button class="r-chip" type="button" aria-pressed="false">최신순</button></div>
```

```dont 행동은 칩이 아니라 버튼이에요
<div style="display:flex;gap:8px"><button class="r-chip" type="button" aria-pressed="false">글쓰기</button><button class="r-chip" type="button" aria-pressed="false">삭제하기</button></div>
```

## 비슷한 것과 비교

[Button](button.html#비슷한-것과-비교)의 Button과 Chip 비교를 보세요.

| | Chip | Segmented |
|---|---|---|
| 크기 | 36px 작은 알약 | 64px 큰 칸 |
| 쓰는 곳 | 목록 위 걸러 보기 | 질문 화면의 답 |

## 접근성

- 켜고 끄는 칩은 `aria-pressed`로 켜짐, 꺼짐이 읽혀요.
- 하나 고르기 칩 묶음에는 이름을 붙여요(`role="group"`, `aria-label="글 종류"`).
- 36px 높이라 누르는 영역을 위아래로 넓혀 44px을 맞춰요.

## 가져다 쓰기

**캔버스(웹)**

```html
<div class="r-chips" role="group" aria-label="글 종류">
  <button class="r-chip" type="button" aria-pressed="true">전체</button>
  <button class="r-chip" type="button" aria-pressed="false">추천</button>
</div>
```

`r-chips`는 좌우 20px 안쪽이 들어 있어요.

**앱(React Native):** 아직 없어요. 만들 때 이 장의 치수를 그대로 써요.

**맞출 것:** 예전 캔버스 `md-chip`은 좌우 8px, 글자 500이에요(이 장은 16px, 600). 6단계에서 `r-chip`으로 합쳐요.

## 쓰인 화면

- 동네 이야기(`Community`), 소셜 피드(`SocialFeed`, `RSocial`), 반복 요일(`MainR`)

## 바뀐 기록

- 2027-01-02 · 사전에 처음 씀. 좌우 16px, 글자 600을 기준으로 정함(페이지 4)
