# 예약 흐름

> **이 문서를 읽고 나면**
> - 보호자가 강아지를 고르고 산책을 확정하기까지의 화면 순서를 알 수 있어요.
> - 단계마다 어떤 부품과 패턴을 쓰는지 알 수 있어요.

## 푸는 문제

보호자는 믿을 수 있는 이웃에게, 한 번에, 덜 수고롭게 맡기고 싶어요. 그래서 조건은 한 번만 묻고, 여러 시터에게 한 번에 요청하고, 한 명과 확정되면 나머지는 저절로 닫혀요.

## 흐름

1. **강아지 고르기** → **길이**(30, 60, 90분) → **날짜**(한 번 / 반복) → **시간**(15분 단위) → **만나는 곳과 픽업 안내**. [한 단계씩 묻기](ask-step.html)로 한 화면에서.
2. **시터 고르기:** 위에 고른 조건, 아래 시터 줄. 여러 명을 골라요.
3. **요청 보냄:** 완료 화면. 주 버튼은 "홈으로 가기"(답장이 오래 걸려서).
4. **요청 현황:** 시터마다 상태(답장 기다리는 중, 대화 중, 거절, 답장 없음). 줄을 누르면 대화.
5. **대화와 확정:** 채팅 위 예약 바. **보호자와 시터가 둘 다 확정하면** 예약이 끝나고 그 순간 결제돼요. 한쪽만 확정하고 3시간이 지나면 그 확정은 풀려요.
6. **산책 당일:** 실시간 위치와 산책 소식 → **산책 기록과 후기**.


캔버스 화면: `RHome`, `Matching`, `RequestDone`, `Sent`, `Chat`, `GuardianLive`, `GuardianLog`

## 쓰는 부품

| 단계 | 부품 |
|---|---|
| 조건 고르기 | [DogTile](../components/dog-tile.html), [OptionRow](../components/option-row.html), [DatePicker](../components/date-picker.html), [TimeWheel](../components/time-wheel.html), [AnswerRow](../components/answer-row.html) |
| 시터 고르기 | [SitterRow](../components/sitter-row.html), [BottomCTA](../components/bottom-cta.html) |
| 요청 보냄 | [Result](../components/result.html)(완료 화면) |
| 요청 현황 | [ListRow](../components/list-row.html), [Badge](../components/badge.html), [Dialog](../components/dialog.html)(모두 취소) |
| 대화와 확정 | [ChatBar](../components/chat-bar.html), [BottomSheet](../components/bottom-sheet.html)(확정 시트: 금액, 결제 수단) |
| 산책 중과 뒤 | [WalkLive](../components/walk-live.html), [WalkLog](../components/walk-log.html) |

## 문구

| 순간 | 문구 |
|---|---|
| 시터 찾기 버튼 | 이 조건에 맞는 시터 찾기 |
| 요청 버튼 | 2명에게 요청 보내기 |
| 요청 보냄 | 2명에게 요청을 보냈어요 / 답장이 오면 바로 알림으로 알려 드려요 |
| 한쪽만 확정 | 이○○ 시터님이 산책을 확정했어요. 확정을 누르면 예약이 완료되고 결제돼요 |
| 확정 만료 안내 | 오후 6:05까지 확정하지 않으면 시터님의 확정이 풀려요 |

## 예외 상황

- **아무도 수락하지 않음:** "아직 함께할 시터를 찾지 못했어요" + "다른 시터에게 요청하기", "날짜와 시간 바꾸기".
- **한쪽 확정이 풀림:** 둘 다에게 알리고, 대화에서 다시 확정할 수 있어요.
- **반복 예약:** 1주일 단위로 결제해요(그 주 산책 횟수 × 한 번 가격).
- **취소:** [확인과 되돌리기](confirm.html)의 예약 취소 화면.

## 해요 / 하지 마요

```do 요청을 보낸 뒤에는 기다려도 된다고 말해요
<div><h2 class="r-title">2명에게 요청을 보냈어요</h2><p class="r-sub">답장이 오면 바로 알림으로 알려 드려요. 앱을 닫고 기다려도 괜찮아요</p></div>
```

```dont 한 명씩 차례로 요청하게 하지 않아요
<div><h2 class="r-title">김하늘 시터에게 요청했어요</h2><p class="r-sub">거절하면 다음 시터를 골라 주세요</p></div>
```

## 쓰인 화면

- 예약 홈(`RHome`), 예약 단계(`MainR`), 시터 고르기(`Matching`), 요청을 보냈어요(`RequestDone`), 요청 현황(`Sent`, `SentNone`), 채팅(`Chat`), 실시간(`GuardianLive`), 산책 기록(`GuardianLog`)
- 정책 원본: `docs/product/booking-flow.md`(main 브랜치)
