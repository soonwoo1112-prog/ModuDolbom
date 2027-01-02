# 알림과 배지

> **이 문서를 읽고 나면**
> - 어떤 일을 알리고, 누르면 어디로 가는지 알 수 있어요.
> - 앱 안의 빨간 수와 점을 어디에 다는지 알 수 있어요.

## 푸는 문제

알림이 많으면 끄고, 적으면 놓쳐요. 모두돌봄은 **할 일이 생겼거나 돈이 오갈 때** 알리고, 누르면 그 일을 할 화면으로 바로 가요.

## 흐름

| 묶음 | 예 | 누르면 |
|---|---|---|
| 대화와 확정 | 이○○ 시터님이 대화를 시작했어요 | 그 대화 |
| 산책 | 보리 산책이 시작됐어요. 지금 어디쯤인지 볼까요? | 실시간 위치 |
| 돈 | 보리 산책 결제가 완료됐어요 (15,000원) | 결제 내역 |
| 소셜 | 박○○님 외 5명이 내 글을 좋아해요(묶어서) | 그 글 |

- 푸시로 보낸 알림은 앱 안 알림 화면에도 쌓여요.
- 당일 아침 알림은 8시, 산책이 9시 전이면 전날 저녁.
- 광고 알림은 따로 동의, 밤 9시부터 아침 8시까지는 또 따로 동의가 있어야 보내요.


캔버스 화면: `Notifications`, `SettingsNotify`

## 앱 안 표시

| 표시 | 자리 | 뜻 |
|---|---|---|
| 빨간 수 | 아래 탭 채팅, 위 바 알림 | 읽지 않은 수 |
| 빨간 점 | 더보기 | 확인할 것이 있음(수 없이) |
| 줄 안 굵은 글자 | 채팅 목록 | 읽지 않은 대화 |

## 쓰는 부품

[IconButton](../components/icon-button.html)의 알림 수, [BottomNav](../components/bottom-nav.html), [ListRow](../components/list-row.html)(알림 화면), [Switch](../components/switch.html)(알림 설정).

## 문구

- 누가 무엇을 했는지 + 할 일: "이○○ 시터님이 산책을 확정했어요. 확정을 누르면 예약이 완료돼요".
- 강아지 이름을 넣어요: "보리 산책".
- 느낌표, 이모지 없이.

## 예외 상황

- **예약·산책 알림을 끄려 할 때:** 서비스에 꼭 필요해서 한 번 더 안내해요.
- **시터의 늦은 취소:** 푸시와 문자로, 책임을 상기시키는 문구.

## 해요 / 하지 마요

```do 누가, 무엇을, 할 일
<div style="margin:-24px -20px"><a class="md-item md-pressable" href="#">{{icon:message}}<span class="md-item__body"><span class="md-list-title" style="font-weight:600">이도윤 시터님이 산책을 확정했어요</span><span class="md-item__muted">확정을 누르면 예약이 완료되고 결제돼요 · 3분 전</span></span></a></div>
```

```dont 무엇을 해야 할지 모르는 알림
<div style="margin:-24px -20px"><a class="md-item md-pressable" href="#">{{icon:bell}}<span class="md-item__body"><span class="md-list-title" style="font-weight:600">새 알림이 있습니다!</span></span></a></div>
```

## 쓰인 화면

- 알림(`Notifications`), 알림 설정(`SettingsNotify`)
- 정책 원본: `docs/product/notifications.md`(main 브랜치)
