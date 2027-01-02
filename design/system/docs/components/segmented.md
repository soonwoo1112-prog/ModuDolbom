# Segmented

2~4개 중 하나를 나란히 놓고 고르는 큰 칸이에요. 강아지 몸 크기처럼 짧은 답에 써요.

> **이 문서를 읽고 나면**
> - 나란한 선택 칸을 질문 화면에 놓을 수 있어요.
> - Segmented와 알약 탭을 구분할 수 있어요.

```preview
<div class="r-seg-wrap"><span class="r-label">크기</span><div class="r-seg" role="radiogroup" aria-label="크기">
  <button type="button" role="radio" aria-checked="false" data-pick="size"><b>소형</b><small>10kg 아래</small></button>
  <button type="button" role="radio" aria-checked="true" data-pick="size"><b>중형</b><small>10~25kg</small></button>
  <button type="button" role="radio" aria-checked="false" data-pick="size"><b>대형</b><small>25kg 넘게</small></button>
</div></div>
```

## 언제 쓰나, 언제 안 쓰나

| 이럴 때 써요 | 이럴 때는 다른 부품을 써요 |
|---|---|
| 짧은 답 2~4개(몸 크기, 성별) | 설명이 필요한 것 → [ChoiceCard](choice-card.html) |
| 입력 화면 안의 한 칸 | 5개 넘게 → [OptionRow](option-row.html) |
| | 같은 화면의 보기 바꾸기(피드 / 동네 이야기) → [Tabs](tabs.html)의 알약 탭 |

## 구조

1. 묶음: 같은 폭의 칸 2~4개
2. 칸: 값 + 아래 보조(선택)

## 속성

| 속성 | 값 |
|---|---|
| 칸 수 | 2~4 |
| 보조 글자 | 값만으로 헷갈릴 때만(소형 "10kg 아래") |

## 상태

| 상태 | 모습 |
|---|---|
| 기본 | 1px `stroke-neutral-weak` |
| 누름 | `bg-neutral-weak`, 0.97배 |
| 고름 | 2px `fg-neutral`, 글자는 그대로 `fg-neutral`(초록 아님) |

## 치수

| 자리 | 값 | 토큰 |
|---|---|---|
| 칸 높이 | 64px | |
| 모서리 | 16px | `r4` |
| 칸 사이 | 8px | `x2` |
| 값 | 16/22 600 | `list-title` |
| 보조 | 12/16 `fg-neutral-subtle`, 값과 2px | `tag` |
| 레이블 → 묶음 | 8px | `x2` |

## 해요 / 하지 마요

```do 칸 폭을 같게
<div class="r-seg"><button type="button" aria-checked="true"><b>수컷</b></button><button type="button" aria-checked="false"><b>암컷</b></button><button type="button" aria-checked="false"><b>모름</b></button></div>
```

```dont 긴 문장을 칸에 넣지 않아요
<div class="r-seg"><button type="button"><b>사람을 좋아해요</b></button><button type="button"><b>낯을 가려요</b></button><button type="button"><b>다른 강아지와 잘 지내요</b></button></div>
```

## 가져다 쓰기

**캔버스(웹)**

```html
<div class="r-seg-wrap"><span class="r-label">크기</span>
  <div class="r-seg" role="radiogroup" aria-label="크기">
    <button type="button" role="radio" aria-checked="true"><b>중형</b><small>10~25kg</small></button>
  </div>
</div>
```

**앱(React Native)**

```tsx
import { Segmented } from '@/components/Choice';

<Segmented label="크기" value={size} onChange={setSize} items={[{ id: 's', label: '소형', note: '10kg 아래' }, { id: 'm', label: '중형', note: '10~25kg' }]} />
```

## 쓰인 화면

- 강아지 등록(`RDogNew`), 강아지 수정(`DogEdit`)

## 바뀐 기록

- 2027-01-02 · 사전에 처음 씀
