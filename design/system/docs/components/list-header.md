# ListHeader

목록 묶음 위의 작은 제목이에요. "내 강아지", "요청한 시터 2명"처럼 묶음의 이름을 말해요.

> **이 문서를 읽고 나면**
> - 묶음 제목의 크기와 여백을 맞출 수 있어요.

```preview
<div style="margin:-24px -20px"><div class="md-list-header">요청한 시터 2명</div><a class="md-item md-pressable" href="#"><span class="md-initial md-initial--sand" style="width:48px;height:48px">박</span><span class="md-item__body"><span class="md-list-title" style="font-weight:600">박서연</span><span class="md-item__muted">세 날 모두 괜찮다고 답했어요</span></span>{{icon:chevron-right}}</a></div>
```

## 언제 쓰나, 언제 안 쓰나

| 이럴 때 써요 | 이럴 때는 다른 것을 써요 |
|---|---|
| 목록 묶음마다의 이름 | 화면의 제목 → 본문 `screen-title` 또는 [TopNav](top-nav.html) |
| | 큰 묶음(설정의 "알림", "계정") → `section-title` 20/28 |

## 구조

1. 제목: 한 줄
2. 오른쪽 글자 버튼(선택): "모두 보기"

## 속성

| 속성 | 값 |
|---|---|
| 개수 | 필요하면 제목 안에: "요청한 시터 2명" |
| 오른쪽 | 더 볼 것이 있을 때만 "모두 보기" 글자 버튼 |

## 상태

상태가 없어요(누를 수 없음). 오른쪽 글자 버튼만 누름이 있어요.

## 치수

| 자리 | 값 | 토큰 |
|---|---|---|
| 글자 | 14/20 700 `fg-neutral-muted` | |
| 안쪽 | 위 20px, 좌우 20px, 아래 8px | `x5`, `gutter`, `x2` |

## 해요 / 하지 마요

```do 묶음 이름은 작고 흐리게
<div style="margin:-24px -20px"><div class="md-list-header">끝난 산책</div></div>
```

```dont 묶음 제목이 화면 제목만큼 크면 위계가 흐려져요
<div><h2 class="r-title">끝난 산책</h2></div>
```

## 가져다 쓰기

**캔버스(웹):** `<div class="md-list-header">요청한 시터 2명</div>`.

**앱(React Native):** 아직 없어요.

## 쓰인 화면

- 요청 현황(`Sent`), 시터 채팅 목록(`SitterChatList`), 시터 오늘(`SitterToday`)

## 바뀐 기록

- 2027-01-02 · 사전에 처음 씀
