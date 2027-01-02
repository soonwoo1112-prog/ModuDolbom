# TextButton

글자만 있는 가장 조용한 버튼이에요. 중요하지 않은 보조 행동에 써요.

> **이 문서를 읽고 나면**
> - 글자 버튼을 어디에 두는지 알 수 있어요.
> - 글자 버튼과 ghost 버튼, 링크를 구분할 수 있어요.

```preview
<div style="display:grid;gap:12px;justify-items:center">
  <button class="r-btn r-btn--brand" type="button">대화하기</button>
  <button class="r-photo-btn" type="button" style="margin:0">거절하기</button>
</div>
```

## 언제 쓰나, 언제 안 쓰나

| 이럴 때 써요 | 이럴 때는 다른 부품을 써요 |
|---|---|
| 주 버튼 아래 조용한 두 번째 길(거절하기, 건너뛰기) | 같은 무게의 두 번째 행동 → neutral [Button](button.html) |
| 사진 넣기, 바꾸기처럼 작은 행동 | 다른 화면으로 가는 줄 → [ListRow](list-row.html) |

## 구조

1. 글자: `button-small` 14/20 600
2. 누르는 영역: 글자 둘레 12px 안쪽(44px 이상)

## 속성

| 속성 | 값 |
|---|---|
| 색 | 기본 `fg-neutral-muted`. 위험한 행동이면 `fg-critical` |
| 밑줄 | 본문 안 링크만 밑줄. 버튼 자리의 글자 버튼은 밑줄 없음 |

## 상태

| 상태 | 모습 |
|---|---|
| 기본 | 글자만 |
| 누름 | 둘레에 `bg-transparent-pressed` |
| 비활성 | `fg-disabled` |

## 치수

| 자리 | 값 | 토큰 |
|---|---|---|
| 글자 | 14/20 600 | `button-small` |
| 안쪽 | 12px | `x3` |
| 주 버튼과 사이 | 8px | `x2` |

## 해요 / 하지 마요

```do 주 행동 아래 조용히
<div style="display:grid;gap:8px;justify-items:center"><button class="r-btn r-btn--brand" type="button">사진 넣기</button><button class="r-photo-btn" type="button" style="margin:0">나중에 할게요</button></div>
```

```dont 주 행동을 글자 버튼으로 숨기지 않아요
<div style="display:grid;gap:8px;justify-items:center"><button class="r-btn r-btn--neutral" type="button">나중에 할게요</button><button class="r-photo-btn" type="button" style="margin:0">사진 넣기</button></div>
```

## 가져다 쓰기

**캔버스(웹):** `r-photo-btn`(강아지 등록의 "사진 넣기") 또는 `r-btn r-btn--ghost r-btn--md`.

**앱(React Native):** `Button`의 `variant="ghost"`, `size="medium"`.

## 쓰인 화면

- 강아지 등록(`RDogNew`), 시터 요청(`SitterRequest`), 요청 현황(`Sent`)

## 바뀐 기록

- 2027-01-02 · 사전에 처음 씀
