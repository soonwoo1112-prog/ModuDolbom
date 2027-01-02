# InputButton

입력창처럼 생긴 버튼이에요. 누르면 날짜, 시간, 주소를 고르는 창이 열려요.

> **이 문서를 읽고 나면**
> - 직접 쓰지 않고 골라서 채우는 칸을 놓을 수 있어요.
> - 고른 값을 칸에 어떻게 보여 주는지 알 수 있어요.

```preview
<div style="display:grid;gap:12px">
  <button class="md-inputbtn" type="button">{{icon:calendar}}<span class="md-inputbtn__text"><span style="font:400 16px/24px var(--font-sans);color:var(--fg-placeholder)">날짜를 골라 주세요</span></span>{{icon:chevron-down}}</button>
  <button class="md-inputbtn" type="button">{{icon:map-pin}}<span class="md-inputbtn__text"><span style="font:600 16px/22px var(--font-sans)">집</span><small style="font:400 13px/19px var(--font-sans);color:var(--fg-neutral-subtle)">역삼로 123, 101동</small></span>{{icon:chevron-right}}</button>
</div>
```

## 언제 쓰나, 언제 안 쓰나

| 이럴 때 써요 | 이럴 때는 다른 부품을 써요 |
|---|---|
| 정해진 것에서 고르는 값(날짜, 시간, 주소, 결제 수단) | 직접 쓰는 글 → [TextField](text-field.html) |
| 입력 화면 안에서 다른 칸과 나란히 | 질문 화면 하나에 답 하나 → [OptionRow](option-row.html), 달력 그대로 |

## 구조

1. 칸: 입력창 모양
2. 앞 아이콘: 무엇을 고르는 칸인지
3. 값: 고르기 전에는 안내, 고른 뒤에는 값 + 보조
4. 끝 아이콘: 펼치기(chevron-down)나 이동(chevron-right)

## 속성

| 끝 아이콘 | 열리는 것 |
|---|---|
| chevron-down | 같은 화면의 [BottomSheet](bottom-sheet.html) |
| chevron-right | 새 화면(주소 찾기) |

## 상태

| 상태 | 모습 |
|---|---|
| 비어 있음 | 안내 `fg-placeholder` |
| 고름 | 값 `fg-neutral` + 보조 |
| 누름 | `bg-transparent-pressed` |
| 오류 | 2px `stroke-critical-solid` + 아래 빨간 문장 |

## 치수

| 자리 | 값 | 토큰 |
|---|---|---|
| 최소 높이 | 52px | `input-large` |
| 안쪽 | 12px 20px | |
| 모서리 | 12px | `r3` |
| 테두리 | 1px `stroke-neutral-solid` | |
| 아이콘 | 18px `fg-neutral-subtle`, 글자와 12px | |

## 해요 / 하지 마요

```do 고른 뒤에는 값과 보조를 보여요
<button class="md-inputbtn" type="button">{{icon:calendar}}<span class="md-inputbtn__text"><span style="font:600 16px/22px var(--font-sans)">11월 9일 (월)</span><small style="color:var(--fg-neutral-subtle)">한 번, 오후 12:30</small></span>{{icon:chevron-down}}</button>
```

```dont 고를 값을 직접 쓰게 하지 않아요
<div class="r-field"><span class="r-label">날짜</span><input class="r-input" placeholder="예: 2026-11-09"></div>
```

## 가져다 쓰기

**캔버스(웹):** `md-inputbtn` + `md-inputbtn__text`.

**앱(React Native):** 아직 없어요.

**맞출 것:** 입력창(`r-input`)은 모서리 16px(`r4`), 바탕 `bg-neutral-weak`인데 이 칸은 12px, 테두리예요. 6단계에서 입력창과 같은 모양으로 맞출지 정해요.

## 쓰인 화면

- 예약 단계(`MainR`), 시터 서비스 설정(`SitterService`)

## 바뀐 기록

- 2027-01-02 · 사전에 처음 씀
