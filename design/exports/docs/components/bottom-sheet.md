# BottomSheet

화면 아래에서 올라오는 시트예요. 지금 화면을 떠나지 않고 고르거나 더 보여 줄 때 써요.

> **이 문서를 읽고 나면**
> - 시트를 언제 쓰고, 어떻게 닫히는지 알 수 있어요.
> - 시트와 확인 창을 구분할 수 있어요.

```preview
<div style="position:relative;height:420px;margin:-24px -20px;overflow:hidden;background:var(--bg-layer-default)">
  <div style="padding:20px"><h2 class="r-title">예약 정보</h2><p class="r-sub">아래 버튼으로 시트를 열어요</p><button class="r-btn r-btn--neutral r-btn--md" type="button" style="margin-top:24px" data-open="#sheet">결제 수단 바꾸기</button></div>
  <div class="md-overlay" id="sheet" data-layer data-close data-self hidden>
    <div class="md-sheet" role="dialog" aria-modal="true" aria-labelledby="sh-t">
      <span class="md-sheet__handle" aria-hidden="true"></span>
      <div class="md-sheet__head"><span></span><h2 id="sh-t">결제 수단</h2><button class="r-nav__btn" type="button" aria-label="닫기" data-close>{{icon:x}}</button></div>
      <div class="r-rows" role="radiogroup" aria-label="결제 수단">
        <button class="r-row" type="button" role="radio" aria-checked="true" data-pick="pay" style="justify-content:space-between"><b style="font:600 16px/22px var(--font-sans)">신한카드 1234</b><span class="r-tick">{{icon:check}}</span></button>
        <button class="r-row" type="button" role="radio" aria-checked="false" data-pick="pay" style="justify-content:space-between"><b style="font:600 16px/22px var(--font-sans)">카카오페이</b><span class="r-tick">{{icon:check}}</span></button>
      </div>
      <button class="r-btn r-btn--brand" type="button" data-close>이 카드로 결제하기</button>
    </div>
  </div>
</div>
```

## 언제 쓰나, 언제 안 쓰나

| 이럴 때 써요 | 이럴 때는 다른 부품을 써요 |
|---|---|
| 지금 화면의 맥락을 지키며 고르기(결제 수단, 시간, 강아지) | 되돌릴 수 없는 일 확인 → [Dialog](dialog.html) |
| 더보기 메뉴(신고, 차단, 공유) | 잠깐 알리기 → Snackbar |
| 짧은 정보 더 보기(예약 정보) | 긴 내용, 여러 단계 → 새 화면 |

## 구조

1. 막(Overlay): 뒤 화면을 `bg-overlay`로 덮어요
2. 시트(Container): 위쪽 모서리만 둥글어요
3. 손잡이: 위 가운데 작은 막대(끌어서 닫을 수 있다는 표시)
4. 머리(선택): 제목 가운데, 오른쪽 닫기
5. 내용
6. 버튼(선택): 시트 아래, [Button](button.html) large

## 속성

### 높이

- 내용만큼 올라와요. 최대 화면의 90%이고, 넘치면 시트 안에서 스크롤돼요.
- 키보드가 필요한 시트는 키보드 위로 올라가요.

### 종류

| 종류 | 내용 | 버튼 |
|---|---|---|
| 고르기 | OptionRow, ListRow | 고르면 바로 닫히거나, 아래 버튼으로 확정 |
| 메뉴 | 행동 목록(신고하기, 차단하기). 위험한 것은 `fg-critical` | 없음 |
| 정보 | 예약 정보, 보험 안내 | 없거나 "닫기" 하나 |

## 상태

| 상태 | 모습 |
|---|---|
| 열림 | 아래에서 올라옴, 막이 흐려짐 |
| 닫힘 | 아래로 내려감. 막을 누르거나, 아래로 끌거나, 닫기를 누르거나, 뒤로 가기 |

## 치수

| 자리 | 값 | 토큰 |
|---|---|---|
| 위쪽 모서리 | 24px | `r6` |
| 바탕 | | `bg-layer-floating` |
| 안쪽 | 위 8px, 좌우 20px, 아래 안전 영역 + 12px | `x2`, `gutter` |
| 손잡이 | 36×4px, `stroke-neutral-weak`, 알약 | |
| 머리 | 44px 칸 셋(가운데 제목 `card-title` 17/24 700) | |
| 묶음 사이 | 16px | `x4` |
| 최대 높이 | 화면의 90% | |

## 움직임과 피드백

- 막은 흐려지며 나타나고, 시트는 아래에서 올라와요. 시트는 `ease-out-expo`로 튀지 않게 멈춰요(캔버스 380ms, 앱은 플랫폼 기본 시트).
- 닫힐 때는 반대로, 조금 더 빠르게.
- 움직임 줄이기에서는 바로 나타나고 사라져요.

## 문구

- 제목은 무엇을 고르는지: "결제 수단", "시간 바꾸기".
- 버튼은 결과를 말해요: "이 카드로 결제하기".

## 해요 / 하지 마요

```do 시트는 지금 화면의 일을 이어서 해요
<div class="md-sheet" style="border-radius:24px;box-shadow:inset 0 0 0 1px var(--stroke-neutral-subtle)"><span class="md-sheet__handle"></span><div class="md-sheet__head"><span></span><h2>시간 바꾸기</h2><span></span></div><div class="r-rows"><div class="r-row" aria-checked="true" style="justify-content:space-between"><b>오후 12:30</b><span class="r-tick" style="background:var(--bg-neutral-solid);color:#fff;box-shadow:none">{{icon:check}}</span></div><div class="r-row" style="justify-content:space-between"><b>오후 1:00</b><span class="r-tick"></span></div></div></div>
```

```dont 되돌릴 수 없는 확인을 시트에 두면 가볍게 닫혀 버려요
<div class="md-sheet" style="border-radius:24px;box-shadow:inset 0 0 0 1px var(--stroke-neutral-subtle)"><span class="md-sheet__handle"></span><div class="md-sheet__head"><span></span><h2>예약을 취소할까요</h2><span></span></div><button class="md-btn md-btn--critical md-pressable" type="button">예약 취소하기</button></div>
```

## 비슷한 것과 비교

| | BottomSheet | Dialog |
|---|---|---|
| 자리 | 화면 아래 | 화면 가운데 |
| 닫기 | 막 누르기, 아래로 끌기로도 닫혀요 | 버튼으로만 닫혀요 |
| 쓰는 곳 | 고르기, 메뉴, 정보 | 되돌릴 수 없는 일 확인 |

## 접근성

- 시트는 `role="dialog"`, `aria-modal="true"`, 제목과 연결(`aria-labelledby`).
- 열리면 포커스가 시트 안으로 들어가고, 닫히면 연 버튼으로 돌아가요.
- 닫기 버튼에 이름("닫기")이 있어요. 손잡이는 꾸밈이라 읽히지 않아요.

## 가져다 쓰기

**캔버스(웹)**

```html
<div class="md-overlay">
  <div class="md-sheet" role="dialog" aria-modal="true" aria-labelledby="sheet-title">
    <span class="md-sheet__handle" aria-hidden="true"></span>
    <div class="md-sheet__head"><span></span><h2 id="sheet-title">결제 수단</h2><button class="r-nav__btn" type="button" aria-label="닫기">{{icon:x}}</button></div>
    <!-- 내용 -->
  </div>
</div>
```

**앱(React Native):** 아직 없어요. 만들 때 플랫폼 시트(iOS 시트, Android 바텀시트)의 움직임을 따르고, 모양은 이 장의 치수를 써요.

## 쓰인 화면

- 채팅 예약 정보(`Chat`), 결제 수단(`PayMethods`), 캘린더(`GuardianCalendar`), 산책 중(`Walking`)

## 바뀐 기록

- 2027-01-02 · 사전에 처음 씀
