# ListRow

목록의 한 줄이에요. 같은 모양의 정보가 이어질 때 써요.

> **이 문서를 읽고 나면**
> - 왼쪽, 가운데, 오른쪽 세 영역에 무엇을 넣는지 알 수 있어요.
> - 목록 줄과 카드, 선택 줄을 구분해 쓸 수 있어요.

```preview
<div style="margin:-24px -20px">
  <a class="md-item md-pressable" href="#" style="box-shadow:inset 0 -1px 0 var(--stroke-neutral-subtle)"><img class="md-photo" src="img/bori.jpg" alt="" style="width:48px;height:48px;border-radius:12px;object-fit:cover"><span class="md-item__body"><span class="md-list-title" style="font-weight:600">보리</span><span class="md-item__muted">진돗개 믹스, 3살, 21kg</span></span>{{icon:chevron-right}}</a>
  <a class="md-item md-pressable" href="#"><img class="md-photo" src="img/kong.jpg" alt="" style="width:48px;height:48px;border-radius:12px;object-fit:cover"><span class="md-item__body"><span class="md-list-title" style="font-weight:600">콩이</span><span class="md-item__muted">푸들 믹스, 1살, 4kg</span></span>{{icon:chevron-right}}</a>
</div>
```

## 언제 쓰나, 언제 안 쓰나

| 이럴 때 써요 | 이럴 때는 다른 부품을 써요 |
|---|---|
| 같은 모양이 이어지는 정보(강아지, 채팅, 결제, 설정) | 여러 개 중 하나를 고르기 → [OptionRow](option-row.html), [ChoiceCard](choice-card.html) |
| 누르면 다른 화면으로 가는 항목 | 혼자 서는 큰 정보 덩어리 → 카드(Notice, RequestCard) |
| 설정을 바로 켜고 끄기(오른쪽 Switch) | |

## 구조

1. 줄(Container): 화면 폭을 다 써요. 묶음 안에서는 1px 선으로 나눠요
2. 왼쪽(선택): 사진, 사람 자리, 아이콘
3. 가운데: 제목 한 줄 + 보조 한두 줄
4. 오른쪽(선택): 화살표, 값, 배지, Switch, small 버튼

## 속성

### 왼쪽

| 것 | 크기 | 예 |
|---|---|---|
| 강아지 사진 | 48px, `r3` | 내 강아지 |
| 사람 자리 | 48px 원 | 채팅 목록 |
| 아이콘 | 24px | 설정 |
| 없음 | | 결제 내역 |

### 가운데

- 제목: `list-title` 16/22 600, 한 줄.
- 보조: `detail` 13/19 `fg-neutral-muted`, 한두 줄. 여러 정보는 점(TagGroup)으로 이어요.
- 제목과 보조 사이 2px.

### 오른쪽

| 것 | 뜻 |
|---|---|
| chevron-right 20px | 누르면 다른 화면으로 |
| 값("카드 1개", "2명") + 화살표 | 지금 값을 보여 주고 바꾸러 가기 |
| 금액, 시간 | 정보만(누르지 않음이면 화살표 없음) |
| Switch | 바로 켜고 끄기 |
| small 버튼 | 줄 안의 행동 하나(대화하기) |

## 상태

| 상태 | 모습 |
|---|---|
| 기본 | `bg-layer-default` |
| 누름 | `bg-transparent-pressed`. 줄은 화면 폭을 다 써서 크기는 줄지 않아요 |
| 비활성(끝난 예약, 닫힌 요청) | 글자를 `fg-neutral-subtle`로 흐리게, 누르면 기록만 |

## 치수

| 자리 | 값 | 토큰 |
|---|---|---|
| 좌우 안쪽 | 20px | `gutter` |
| 위아래 안쪽 | 16px | `x4` |
| 최소 높이 | 64px(사진이 있을 때 80px) | |
| 왼쪽 → 가운데 | 12px | `x3` |
| 가운데 → 오른쪽 | 12px | `x3` |
| 줄 사이 | 1px `stroke-neutral-subtle` 선 | |
| 묶음 사이 | 8px `bg-layer-basement` 띠 | |

## 움직임과 피드백

- 누르는 동안 바탕만 바뀌어요(`duration-press` 120ms).
- 새 줄이 생길 때는 `duration-enter` 280ms로 나타나요.

## 문구

- 제목은 가장 먼저 알아볼 것: 강아지 이름, 사람 이름, 메뉴 이름.
- 보조 줄은 판단에 필요한 것만, 점으로 이어서: "진돗개 믹스 · 3살 · 21kg".
- 숫자와 시간은 [글쓰기](../foundations/writing.html)를 따라요.

## 해요 / 하지 마요

```do 줄은 선으로 나누고, 묶음은 띠로 나눠요
<div style="margin:-24px -20px">
  <a class="md-item md-pressable" href="#" style="box-shadow:inset 0 -1px 0 var(--stroke-neutral-subtle)"><span class="md-item__body"><span class="md-list-title" style="font-weight:600">알림 설정</span></span>{{icon:chevron-right}}</a>
  <a class="md-item md-pressable" href="#"><span class="md-item__body"><span class="md-list-title" style="font-weight:600">차단한 사람</span></span><span style="display:flex;align-items:center;gap:4px;color:var(--fg-neutral-subtle)">2명{{icon:chevron-right}}</span></a>
  <div class="r-band"></div>
  <a class="md-item md-pressable" href="#"><span class="md-item__body"><span class="md-list-title" style="font-weight:600">로그아웃</span></span></a>
</div>
```

```dont 줄마다 카드 상자에 넣으면 목록이 무거워져요
<div style="display:grid;gap:8px">
  <div class="r-row"><b style="font:600 16px/22px var(--font-sans);flex:1">알림 설정</b>{{icon:chevron-right}}</div>
  <div class="r-row"><b style="font:600 16px/22px var(--font-sans);flex:1">차단한 사람</b>{{icon:chevron-right}}</div>
  <div class="r-row"><b style="font:600 16px/22px var(--font-sans);flex:1">로그아웃</b></div>
</div>
```

## 비슷한 것과 비교

| | ListRow | OptionRow |
|---|---|---|
| 하는 일 | 정보를 보여 주고, 누르면 이동 | 여러 개 중 하나를 고름 |
| 모양 | 화면 폭, 선으로 나눔 | 좌우 20px 안 둥근 칸, 8px 사이 |
| 오른쪽 | 화살표, 값 | Tick |

## 접근성

- 누르면 이동하는 줄은 링크(`a`), 제목과 보조가 한 번에 읽혀요.
- Switch가 있는 줄은 줄 전체가 스위치로 읽혀요(`role="switch"`).
- 화살표는 꾸밈이라 읽히지 않아요(`aria-hidden`).

## 가져다 쓰기

**캔버스(웹)**

```html
<a class="md-item md-pressable" href="DogProfile.dc.html">
  <img class="md-photo" src="img/bori.jpg" alt="">
  <span class="md-item__body">
    <span class="md-list-title">보리</span>
    <span class="md-item__muted">진돗개 믹스, 3살, 21kg</span>
  </span>
  {{icon:chevron-right}}
</a>
```

**앱(React Native):** 아직 없어요. 3단계 뒤 앱에 `ListRow`를 만들 때 이 장의 치수를 그대로 써요.

**맞출 것:** 캔버스 `md-item`은 위아래 안쪽이 12px이에요(이 장은 16px). 목록 한 줄이 `md-item`, `st-row`, `nt-item` 등 여러 벌이라 6단계에서 합치며 맞춰요.

## 쓰인 화면

- 더보기(`GuardianMore`), 설정(`Settings`), 결제 내역(`PayHistory`), 채팅 목록(`GuardianChatList`), 알림(`Notifications`)

## 바뀐 기록

- 2027-01-02 · 사전에 처음 씀. 위아래 안쪽 16px을 기준으로 정함(출시 기준)
