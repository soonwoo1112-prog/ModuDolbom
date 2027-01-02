# ChatBar

채팅 위에 붙은 예약 바예요. 이 대화가 어떤 예약인지 한 줄로 보여 주고, 확정, 수정, 정보를 바로 눌러요.

> **이 문서를 읽고 나면**
> - 채팅 위 예약 바의 세 버튼과 확정 규칙을 알 수 있어요.

```preview
<div style="margin:-24px -20px"><div class="cb"><div class="cb__top"><span class="cb__dog"><img src="img/bori.jpg" alt=""></span><span class="cb__text"><b style="font:600 16px/22px var(--font-sans)">보리, 11월 7일 (토) 오후 12:30</b><span style="font:400 13px/19px var(--font-sans);color:var(--fg-neutral-subtle)">30분 산책, 15,000원</span></span></div><div class="cb__acts"><button class="cb__btn cb__btn--brand md-pressable" type="button">{{icon:check}}예약 확정</button><button class="cb__btn md-pressable" type="button">수정</button><button class="cb__btn md-pressable" type="button">정보</button></div></div></div>
```

## 언제 쓰나, 언제 안 쓰나

| 이럴 때 써요 | 이럴 때는 다른 것을 써요 |
|---|---|
| 예약으로 열린 모든 채팅의 맨 위 | 예약 없는 문의 채팅 → 바 없이 |

## 구조

1. 예약 한 줄: 강아지 사진, 언제, 얼마
2. 알약 버튼 셋: 예약 확정(또는 그 상태) / 수정 / 정보

## 속성

| 속성 | 값 |
|---|---|
| 확정 | **보호자와 시터가 둘 다 확정해야** 예약이 끝나고, 그 순간 결제돼요. 확정 시트에서 금액과 결제 수단을 보여 줘요 |
| 상태 | 내가 확정한 뒤에는 첫 버튼이 "확정했어요"(중립)로, 둘 다 확정하면 "예약 확정" 배지로 |
| 보험 | 정보 시트에 "앱에서 예약한 산책만 보험으로 보장돼요" |

## 상태

| 첫 버튼 | 모습 |
|---|---|
| 확정 전 | brand(이 화면의 초록 하나) |
| 내가 확정함 | 중립, 비활성 |
| 둘 다 확정 | 중립, "예약 확정됨" |

## 치수

| 자리 | 값 | 토큰 |
|---|---|---|
| 바 | `bg-layer-basement`, 안쪽 12px 20px, 아래 1px 선 | |
| 강아지 사진 | 40px, `r2` | |
| 알약 버튼 | 36px 셋, 같은 폭, 사이 8px, 누르는 영역 44px | `button-small` |

## 해요 / 하지 마요

```do 초록은 확정 하나
<div class="cb__acts"><button class="cb__btn cb__btn--brand md-pressable" type="button">예약 확정</button><button class="cb__btn md-pressable" type="button">수정</button><button class="cb__btn md-pressable" type="button">정보</button></div>
```

```dont 세 버튼을 다 초록으로 두지 않아요
<div class="cb__acts"><button class="cb__btn cb__btn--brand md-pressable" type="button">예약 확정</button><button class="cb__btn cb__btn--brand md-pressable" type="button">수정</button><button class="cb__btn cb__btn--brand md-pressable" type="button">정보</button></div>
```

## 가져다 쓰기

**캔버스(웹):** `cb` > `cb__top`(`cb__dog`, `cb__text`) + `cb__acts`(`cb__btn`, 확정은 `cb__btn--brand`).

**앱(React Native):** 아직 없어요.

## 쓰인 화면

- 보호자 채팅(`Chat`), 시터 채팅(`SitterChat`)

## 바뀐 기록

- 2027-01-02 · 사전에 처음 씀
