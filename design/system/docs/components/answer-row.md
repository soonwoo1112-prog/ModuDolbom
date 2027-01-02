# AnswerRow

한 단계씩 묻는 흐름에서, 고른 답이 위에 한 줄씩 쌓이는 묶음이에요. 모두돌봄만의 패턴이에요.

> **이 문서를 읽고 나면**
> - 고른 답을 위에 쌓고, 눌러서 그 질문으로 돌아가게 할 수 있어요.

```preview
<ul class="r-answers" aria-label="고른 답" style="margin:0">
  <li><a class="r-answer" href="#" aria-label="강아지 바꾸기, 지금 보리"><small>강아지</small><b>보리</b><span>바꾸기</span></a></li>
  <li><a class="r-answer" href="#" aria-label="길이 바꾸기, 지금 30분"><small>길이</small><b>30분</b><span>바꾸기</span></a></li>
</ul>
```

## 언제 쓰나, 언제 안 쓰나

| 이럴 때 써요 | 이럴 때는 다른 것을 써요 |
|---|---|
| 한 화면 안에서 질문을 차례로 묻는 흐름(예약) | 질문마다 화면을 넘기는 흐름(가입) → [ProgressStepper](progress-stepper.html)의 "1/2" |
| | 확정된 예약 정보 → 예약 카드 |

## 구조

1. 묶음: `bg-layer-basement` 둥근 칸
2. 한 줄: 질문 이름 → 고른 값 → "바꾸기"

## 속성

| 속성 | 값 |
|---|---|
| 순서 | 먼저 답한 것이 위 |
| 누르기 | 그 줄을 누르면 그 질문으로 돌아가고, 아래 답은 그대로 둬요 |

## 상태

| 상태 | 모습 |
|---|---|
| 기본 | 같은 바탕 안 줄 |
| 누름 | 줄 바탕 `bg-neutral-weak` |
| 새로 쌓임 | 위에서 12px 내려오며 나타나요(`duration-enter` 280ms) |

## 치수

| 자리 | 값 | 토큰 |
|---|---|---|
| 묶음 | `r4`, 위아래 안쪽 4px, 아래 여백 24px | |
| 한 줄 | 높이 48px, 좌우 16px | |
| 질문 이름 | 13/19 `fg-neutral-subtle`, 폭 48px | `detail` |
| 값 | 16/22 600, 한 줄 | `list-title` |
| 바꾸기 | 14/20 600 `fg-neutral-muted` | `button-small` |
| 줄 사이 | 선 없음 | |

## 해요 / 하지 마요

```do 질문 이름 폭을 맞춰 값이 한 줄로 서요
<ul class="r-answers" style="margin:0"><li><a class="r-answer" href="#"><small>강아지</small><b>보리, 콩이</b><span>바꾸기</span></a></li><li><a class="r-answer" href="#"><small>날짜</small><b>11월 9일 (월)</b><span>바꾸기</span></a></li></ul>
```

```dont 답을 카드마다 나누면 무거워져요
<div style="display:grid;gap:8px"><div class="r-row">강아지: 보리, 콩이</div><div class="r-row">날짜: 11월 9일 (월)</div></div>
```

## 가져다 쓰기

**캔버스(웹):** `<ul class="r-answers">` 안에 `<a class="r-answer"><small>이름</small><b>값</b><span>바꾸기</span></a>`.

**앱(React Native):** `claude/app-release-pass`의 예약 홈 안에 있어요(`guardian/index.tsx`).

## 쓰인 화면

- 예약 홈 산책 길이(`RHomeLength`), 예약 단계(`MainR`)

## 바뀐 기록

- 2027-01-02 · 사전에 처음 씀
