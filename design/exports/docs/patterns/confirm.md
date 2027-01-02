# 확인과 되돌리기

> **이 문서를 읽고 나면**
> - 확인 창, 확인 화면, 되돌리기 중 무엇을 쓸지 고를 수 있어요.

## 푸는 문제

실수로 누른 것은 되돌릴 수 있어야 하고, 되돌릴 수 없는 것은 한 번 더 물어야 해요. 하지만 매번 물으면 사람들은 읽지 않고 눌러요. 그래서 **되돌릴 수 있으면 묻지 않고, 되돌릴 수 없을 때만 물어요.**

## 흐름

| 일 | 방법 |
|---|---|
| 되돌릴 수 있음(사진 지우기, 차단 해제) | 바로 하고 [Snackbar](../components/snackbar.html)의 "되돌리기" |
| 되돌릴 수 없음, 돈이 없음(요청 모두 취소, 차단, 글 지우기) | [Dialog](../components/dialog.html)로 한 번 더 |
| 되돌릴 수 없음, 돈이 걸림(예약 취소) | **확인 화면**: 수수료와 돌려받는 금액을 보여 주고 이유를 받아요 |
| 계정이 사라짐(탈퇴) | 확인 화면 + 무엇이 지워지는지 목록 |


캔버스 화면: `CancelBooking`, `CancelMid`, `CancelFree`, `Sent`

## 예약 취소 화면

1. 어떤 예약인지(시터, 날짜, 강아지)
2. 결제한 금액 → 취소 수수료 → **돌려받는 금액**
3. 규칙 한 줄: "무료 취소 기한(산책 2일 전)이 지났어요. 산책 24시간 전까지는 수수료가 30%예요"
4. 취소하는 이유(선택)
5. 주 버튼: "7,500원 돌려받고 취소하기"(critical), 아래 "예약 그대로 두기"

수수료 기준(2026-11-12 결정): 무료 취소 기한은 시터가 정하고, 그 뒤 24시간 전까지 30%, 24시간 안 50%, 시작 뒤 100%.

## 쓰는 부품

[Dialog](../components/dialog.html), [Snackbar](../components/snackbar.html), [Button](../components/button.html)(critical), [Notice](../components/notice.html).

## 문구

- 실행 버튼은 그 일을 그대로: "요청 취소하기", "차단하기". 돈이 걸리면 금액까지: "7,500원 돌려받고 취소하기".
- 닫는 버튼: 창은 "닫기", 화면은 "예약 그대로 두기". "취소"라는 말로 닫지 않아요.
- 수수료는 이유와 함께: "수수료는 시간을 비워 둔 시터에게 가요".

## 예외 상황

- **무료 취소 기간:** 수수료 0원을 보여 주고 바로 취소해도 돼요.
- **시터가 늦게 취소:** 보호자는 전액 환불, 시터 프로필에 기록이 남아요.

## 해요 / 하지 마요

```do 돌려받는 금액이 버튼에
<div style="display:grid;gap:8px"><button class="md-btn md-btn--critical md-btn--large md-pressable" type="button">7,500원 돌려받고 취소하기</button><button class="r-btn r-btn--ghost" type="button">예약 그대로 두기</button></div>
```

```dont 금액 없이 "확인"
<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><button class="md-btn md-pressable" type="button">취소</button><button class="md-btn md-btn--critical md-pressable" type="button">확인</button></div>
```

## 쓰인 화면

- 예약 취소(`CancelBooking`, `CancelMid`, `CancelFree`), 요청 현황(`Sent`), 차단한 사람(`Blocked`)
