# Textarea

여러 줄 입력창이에요. 소개, 산책 메모, 후기처럼 긴 글을 받아요.

> **이 문서를 읽고 나면**
> - 여러 줄 입력창에 글자 수와 안내를 붙일 수 있어요.
> - 한 줄 입력창과 어떻게 다른지 알 수 있어요.

```preview
<div class="r-field"><span class="r-label">맡길 때 알아 두면 좋은 것<em>선택</em></span><textarea class="r-input r-input--area" placeholder="예: 다른 강아지를 보면 조금 짖어요"></textarea><span class="r-help" style="justify-content:space-between"><span>시터가 산책 전에 읽어요</span><span>0/500</span></span></div>
```

## 언제 쓰나, 언제 안 쓰나

| 이럴 때 써요 | 이럴 때는 다른 부품을 써요 |
|---|---|
| 두 줄 넘게 쓸 글(소개, 메모, 후기) | 한 줄 글 → [TextField](text-field.html) |
| | 채팅 → 채팅 입력줄 |

## 구조

1. 레이블, 선택 표시
2. 입력창: 최소 120px, 글이 길면 늘어나다가 안에서 스크롤
3. 아래 줄: 왼쪽 안내, 오른쪽 글자 수

## 속성

| 속성 | 값 |
|---|---|
| 글자 수 | 한도가 있으면 "0/500"을 늘 보여 줘요 |
| 최대 높이 | 240px까지 늘어나고, 그 뒤 안에서 스크롤 |

## 상태

[TextField](text-field.html)와 같아요: 기본 `bg-neutral-weak`, 포커스 2px `fg-neutral`, 오류 2px `stroke-critical-solid`, 비활성 `bg-disabled`. 한도를 넘으면 글자 수가 `fg-critical`로 바뀌어요.

## 치수

| 자리 | 값 | 토큰 |
|---|---|---|
| 최소 높이 | 120px | |
| 안쪽 | 16px | `x4` |
| 모서리 | 16px | `r4` |
| 글자 | 16/24 | `body` |
| 아래 줄 | 13/19 `fg-neutral-subtle`, 입력창과 8px | `detail` |

## 해요 / 하지 마요

```do 무엇을 쓰면 되는지 예시로
<div class="r-field"><span class="r-label">소개</span><textarea class="r-input r-input--area" placeholder="예: 점심시간마다 역삼공원을 천천히 걷는 이웃 시터예요"></textarea></div>
```

```dont 설명을 자리표시자에 길게 넣지 않아요
<div class="r-field"><textarea class="r-input r-input--area" placeholder="자기소개를 입력해 주세요. 경력, 좋아하는 견종, 산책 스타일 등을 자유롭게 작성하시면 보호자에게 도움이 됩니다."></textarea></div>
```

## 가져다 쓰기

**캔버스(웹):** `<textarea class="r-input r-input--area">`를 `r-field` 안에.

**앱(React Native):** `TextField`에 `multiline`을 주면 이 모양이에요.

## 쓰인 화면

- 강아지 등록(`RDogNew`), 시터 프로필 꾸미기(`SitterProfileEdit`), 산책 기록 쓰기(`WalkLogWrite`)

## 바뀐 기록

- 2027-01-02 · 사전에 처음 씀
