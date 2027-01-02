# RequestCard

보호자가 보낸 요청과, 시터가 받은 요청을 보여 주는 카드예요.

> **이 문서를 읽고 나면**
> - 받은 요청에 대화하기와 거절을 어떻게 놓는지 알 수 있어요.

```preview
<div style="margin:-24px -20px"><div class="md-list-header">새 요청 1건</div><div class="md-item md-item--top" style="cursor:default"><img src="img/bori.jpg" alt="" style="width:48px;height:48px;border-radius:12px;object-fit:cover"><span class="md-item__body" style="gap:4px"><span class="md-item__head"><b style="font:600 16px/22px var(--font-sans)">보리</b><span class="md-badge">중형견</span><span class="md-badge md-badge--brand">같은 아파트</span></span><span class="md-item__muted">11월 7일 (토) 오후 12:30부터 30분, 역삼로 123</span><span class="md-tags"><span>3분 전</span><span>보리네 보호자</span></span><span style="display:grid;grid-template-columns:1fr auto;gap:8px;margin-top:8px"><button class="md-btn md-btn--small md-pressable" type="button">{{icon:message}}대화하기</button><button class="md-btn md-btn--small md-btn--ghost md-pressable" type="button">거절</button></span></span></div></div>
```

## 언제 쓰나, 언제 안 쓰나

| 이럴 때 써요 | 이럴 때는 다른 것을 써요 |
|---|---|
| 시터 오늘 탭의 새 요청 | 확정된 예약 → 예약 카드(오늘 예약) |
| 보호자 홈의 보낸 요청(누르면 요청 현황) | 요청을 보낸 시터 목록 → [ListRow](list-row.html) |

## 구조

1. 강아지 사진(48px)
2. 강아지 이름 + 배지(크기, 같은 아파트)
3. 언제, 얼마나, 어디(도로명까지)
4. 보조: 언제 왔나, 누가
5. 행동(받은 요청): 대화하기, 거절

## 속성

| 사람 | 행동 |
|---|---|
| 시터(받음) | "대화하기" small 버튼 + "거절" 조용한 버튼. 초록은 그 화면의 "산책 시작"에 양보해요 |
| 보호자(보냄) | 카드 전체를 누르면 요청 현황, 상태 배지("답장 기다리는 중") |

## 상태

| 상태 | 모습 |
|---|---|
| 새 요청 | 기본 |
| 대화 중 | 배지 "대화 중" |
| 닫힘(다른 시터와 확정) | 글자를 흐리게, 배지 "요청 닫힘" |

## 치수

[ListRow](list-row.html)(위 정렬)를 따라요. 행동 버튼은 small 36px, 사이 8px, 글 아래 8px.

## 해요 / 하지 마요

```do 대화하기가 먼저, 거절은 조용히
<div style="display:grid;grid-template-columns:1fr auto;gap:8px"><button class="md-btn md-btn--small md-pressable" type="button">대화하기</button><button class="md-btn md-btn--small md-btn--ghost md-pressable" type="button">거절</button></div>
```

```dont 거절을 같은 무게로 두지 않아요
<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><button class="md-btn md-btn--small md-btn--brand md-pressable" type="button">수락</button><button class="md-btn md-btn--small md-btn--critical md-pressable" type="button">거절</button></div>
```

## 가져다 쓰기

**캔버스(웹):** `md-item md-item--top` 안에 사진, `md-item__head`(이름과 배지), `md-item__muted`, `md-tags`, small 버튼 둘.

**앱(React Native):** 아직 없어요.

## 쓰인 화면

- 시터 오늘(`SitterToday`), 시터 요청(`SitterRequest`), 보호자 예약 홈의 보낸 요청(`MainR`)

## 바뀐 기록

- 2027-01-02 · 사전에 처음 씀
