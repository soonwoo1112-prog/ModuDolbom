# 한 단계씩 묻기

> **이 문서를 읽고 나면**
> - 한 화면에서 질문을 차례로 묻고 답을 위에 쌓는 흐름을 만들 수 있어요.
> - 언제 화면을 넘기고, 언제 한 화면에서 이어 묻는지 정할 수 있어요.

## 푸는 문제

예약에는 고를 것이 많아요(강아지, 길이, 날짜, 시간, 주소). 한 화면에 다 놓으면 무엇부터 해야 할지 모르고, 화면마다 넘기면 앞에서 무엇을 골랐는지 잊어요. 모두돌봄은 **한 번에 질문 하나를 묻고, 고른 답은 위에 한 줄씩 쌓아요.**

## 흐름

1. 큰 제목으로 첫 질문: "누구를 산책시킬까요?"
2. 고르면 그 답이 위 [AnswerRow](../components/answer-row.html)에 한 줄로 쌓이고, 다음 질문이 아래에서 올라와요.
3. 쌓인 줄을 누르면 그 질문으로 돌아가요. 뒤의 답은 지우지 않고, 바뀐 답과 맞지 않는 것만 다시 물어요.
4. 마지막 질문 뒤에 아래 버튼이 모든 답을 담아요: "이 조건에 맞는 시터 찾기".


캔버스 화면: `RHome`, `RHomeLength`, `MainR`

## 쓰는 부품

| 자리 | 부품 |
|---|---|
| 질문 | 본문 `screen-title` + 설명 한 줄 |
| 답 고르기 | [DogTile](../components/dog-tile.html), [OptionRow](../components/option-row.html), [DatePicker](../components/date-picker.html), [TimeWheel](../components/time-wheel.html) |
| 쌓인 답 | [AnswerRow](../components/answer-row.html) |
| 다음으로 | 고르면 바로(OptionRow) 또는 [BottomCTA](../components/bottom-cta.html)의 버튼(여러 개를 고르는 질문) |

## 화면을 넘길까, 이어 물을까

| 이어 물어요(한 화면) | 화면을 넘겨요 |
|---|---|
| 답이 짧고, 앞 답을 보며 고르면 좋을 때(예약) | 한 번 정하면 다시 안 볼 때(가입 역할, 이름) |
| 답끼리 영향을 줄 때(길이 → 가격) | 질문마다 설명이 길 때(위치 동의) |

화면을 넘기는 흐름은 위 바 오른쪽에 "1/2"를 둬요([ProgressStepper](../components/progress-stepper.html)).

## 문구

- 질문은 사용자에게 묻는 말: "몇 시에 나갈까요?", "어디서 만날까요?"
- 설명은 고르는 법이나 이유 한 줄: "위아래로 넘겨 15분 단위로 골라요".
- 쌓인 줄의 이름은 한 단어: 강아지, 길이, 날짜, 시간, 장소.

## 예외 상황

- **고르기 전에 나가면:** 고른 답을 기억했다가, 다시 오면 이어서 물어요.
- **앞 답을 바꿔서 뒤 답이 안 맞으면:** 안 맞는 답만 지우고 그 질문을 다시 물어요(예: 반복으로 바꾸면 고른 날짜를 요일로).
- **조건에 맞는 시터가 없으면:** 마지막 단계에서 조건을 바꾸자고 말해요([오류와 다시 하기](error.html)).

## 해요 / 하지 마요

```do 답은 위에 쌓고 지금 질문 하나만
<div><ul class="r-answers" style="margin:0 0 24px"><li><a class="r-answer" href="#"><small>강아지</small><b>보리</b><span>바꾸기</span></a></li></ul><h2 class="r-title">얼마나 걸을까요?</h2></div>
```

```dont 모든 질문을 한 화면에 늘어놓지 않아요
<div style="display:grid;gap:12px"><div class="r-field"><span class="r-label">강아지</span><input class="r-input"></div><div class="r-field"><span class="r-label">길이</span><input class="r-input"></div><div class="r-field"><span class="r-label">날짜</span><input class="r-input"></div><div class="r-field"><span class="r-label">시간</span><input class="r-input"></div></div>
```

## 쓰인 화면

- 예약 홈(`RHome`), 산책 길이(`RHomeLength`), 예약 단계(`MainR`)
