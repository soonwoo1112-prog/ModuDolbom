# FloatingButton

화면 위에 떠 있는 글쓰기 버튼이에요. 스크롤이 긴 탭 화면에서 늘 닿는 자리에 둬요.

> **이 문서를 읽고 나면**
> - 떠 있는 버튼을 어디에, 몇 개 둘지 알 수 있어요.
> - 스크롤할 때 알약에서 원으로 접히는 규칙을 알 수 있어요.

```preview
<div style="display:flex;gap:16px;align-items:center">
  <button class="md-btn md-btn--brand md-fab md-pressable" type="button">{{icon:plus}}<span class="md-fab__label">글쓰기</span></button>
  <button class="md-btn md-btn--brand md-fab md-pressable" type="button" data-compact="true" aria-label="글쓰기">{{icon:plus}}<span class="md-fab__label">글쓰기</span></button>
</div>
```

## 언제 쓰나, 언제 안 쓰나

| 이럴 때 써요 | 이럴 때는 다른 부품을 써요 |
|---|---|
| 피드, 동네 이야기처럼 내용이 길게 이어지는 탭 화면의 "글쓰기" | 질문, 입력 화면의 주 행동 → [BottomCTA](bottom-cta.html) |
| | 지도 위 작은 버튼 → 유리 알약 |

한 화면에 하나만 둬요.

## 구조

1. 알약(Container): 그림자가 있는 떠 있는 면
2. 아이콘: plus 20px
3. 글자: "글쓰기". 스크롤하면 접혀요

## 속성

| 속성 | 값 |
|---|---|
| 펼침 | 아이콘 + 글자, 알약 |
| 접힘 | 아이콘만, 48px 원. 목록을 아래로 내리면 접히고, 올리면 펼쳐져요 |
| 색 | brand. 그 화면에 다른 초록 버튼이 없을 때만 |

## 상태

| 상태 | 모습 |
|---|---|
| 기본 | `bg-brand-solid`, `shadow-floating` |
| 누름 | `bg-brand-solid-pressed`, 0.97배 |

## 치수

| 자리 | 값 | 토큰 |
|---|---|---|
| 높이 | 48px | |
| 좌우 안쪽 | 20px | `x5` |
| 아이콘 → 글자 | 8px | `x2` |
| 자리 | 오른쪽 20px, 아래 탭 위 16px | `gutter` |
| 그림자 | | `shadow-floating` |

## 해요 / 하지 마요

```do 떠 있는 버튼은 하나
<div style="display:flex;justify-content:flex-end"><button class="md-btn md-btn--brand md-fab md-pressable" type="button">{{icon:plus}}<span class="md-fab__label">글쓰기</span></button></div>
```

```dont 떠 있는 버튼을 여러 개 쌓지 않아요
<div style="display:grid;gap:8px;justify-items:end"><button class="md-btn md-btn--brand md-fab md-pressable" type="button">{{icon:plus}}<span class="md-fab__label">글쓰기</span></button><button class="md-btn md-btn--brand md-fab md-pressable" type="button">{{icon:camera}}<span class="md-fab__label">사진</span></button></div>
```

## 가져다 쓰기

**캔버스(웹)**

```html
<button class="md-btn md-btn--brand md-fab md-pressable" type="button" data-compact="false">{{icon:plus}}<span class="md-fab__label">글쓰기</span></button>
```

접을 때는 `data-compact="true"`, 그때 `aria-label="글쓰기"`를 붙여요.

**앱(React Native):** 아직 없어요.

## 쓰인 화면

- 동네 이야기(`Community`), 소셜 피드(`SocialFeed`)

## 바뀐 기록

- 2027-01-02 · 사전에 처음 씀
