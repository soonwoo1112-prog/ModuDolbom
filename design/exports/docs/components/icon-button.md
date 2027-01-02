# IconButton

아이콘 하나로 된 버튼이에요. 뒤로 가기, 닫기, 알림처럼 뜻이 분명한 곳에만 써요.

> **이 문서를 읽고 나면**
> - 아이콘 버튼의 누르는 영역과 읽히는 이름을 맞출 수 있어요.
> - 아이콘만 써도 되는 곳과 글자를 같이 써야 하는 곳을 구분할 수 있어요.

```preview
<div style="display:flex;gap:8px;align-items:center">
  <button class="md-iconbtn md-pressable" type="button" aria-label="뒤로 가기">{{icon:chevron-left}}</button>
  <button class="md-iconbtn md-pressable" type="button" aria-label="알림">{{icon:bell}}<span class="md-nbadge">2</span></button>
  <button class="md-iconbtn md-pressable" type="button" aria-label="닫기">{{icon:x}}</button>
  <button class="md-iconbtn md-pressable" type="button" aria-label="더보기">{{icon:ellipsis-vertical}}</button>
</div>
```

## 언제 쓰나, 언제 안 쓰나

| 이럴 때 써요 | 이럴 때는 다른 부품을 써요 |
|---|---|
| 뒤로 가기, 닫기, 알림, 더보기처럼 누구나 아는 뜻 | 뜻이 바로 안 보이는 행동 → 글자가 있는 [Button](button.html) |
| 위 바, 시트 머리, 사진 위 | 화면의 주 행동 → Button large |

## 구조

1. 누르는 영역: 44px 원(보이지 않음)
2. 아이콘: 24px
3. 알림 수(선택): 오른쪽 위 작은 빨간 원(Notification badge)

## 속성

| 속성 | 값 |
|---|---|
| 아이콘 | `design/system/icons/`에서만 |
| 색 | 기본 `fg-neutral`, 사진 위는 흰색 |
| 알림 수 | 숫자 1~99, 넘으면 "99+". 점만 찍을 때는 숫자 없이 8px 원 |

## 상태

| 상태 | 모습 |
|---|---|
| 기본 | 투명 바탕 |
| 누름 | 44px 원에 `bg-transparent-pressed`, 0.94배 |
| 비활성 | 아이콘 `fg-disabled` |

## 치수

| 자리 | 값 | 토큰 |
|---|---|---|
| 누르는 영역 | 44×44px | `touch-min` |
| 아이콘 | 24px | `icon` |
| 알림 수 | 높이 18px, 최소 폭 18px, `bg-critical-solid`, 글자 12/16 700 | |

## 해요 / 하지 마요

```do 뜻이 분명한 아이콘에 읽히는 이름
<div style="display:flex;gap:8px"><button class="md-iconbtn md-pressable" type="button" aria-label="닫기">{{icon:x}}</button></div>
```

```dont 뜻이 흐린 행동을 아이콘만으로 두지 않아요
<div style="display:flex;gap:8px"><button class="md-iconbtn md-pressable" type="button" aria-label="요청">{{icon:users}}</button><button class="md-iconbtn md-pressable" type="button" aria-label="기록">{{icon:footprints}}</button></div>
```

## 가져다 쓰기

**캔버스(웹)**

```html
<button class="md-iconbtn md-pressable" type="button" aria-label="알림">{{icon:bell}}<span class="md-nbadge">2</span></button>
```

위 바 안에서는 `r-nav__btn`을 써요([TopNav](top-nav.html)).

**앱(React Native):** `TopNav` 안의 뒤로 가기가 이 모양이에요. 따로 쓰는 `IconButton`은 아직 없어요.

## 쓰인 화면

- 모든 화면의 위 바, 예약 홈 알림(`RHome`), 시트 닫기

## 바뀐 기록

- 2027-01-02 · 사전에 처음 씀
