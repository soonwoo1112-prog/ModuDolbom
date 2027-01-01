# 색: 초록 쓰는 법

> **이 문서를 읽고 나면**
> - 숲 초록을 어디에 쓰고 어디에 쓰지 않는지 알 수 있어요.
> - 한 화면에서 초록이 바르게 쓰였는지 점검할 수 있어요.

## 원칙

**초록은 한 화면에서 가장 중요한 행동 하나에만 써요.** 초록이 드물수록 그 버튼이 또렷해지고, 화면이 차분해 보여요. 나머지 버튼, 칩, 탭, 고른 상태는 모두 중립(검정과 회색)이에요.

{{colors:bg-brand,fg-brand,fg-on-brand-solid,stroke-brand-solid}}

## 초록이 가는 곳

| 자리 | 토큰 | 예 |
|---|---|---|
| 그 화면의 가장 중요한 버튼 하나 | `bg-brand-solid` | 시터 찾기, 요청 보내기, 예약 확정, 산책 시작 |
| 체크된 체크박스 | `bg-brand-solid` | 약관 동의 |
| "같은 아파트" 배지 | `bg-brand-weak` + `fg-brand` | 시터 이름 옆 |
| 반복 산책하는 날 | `fg-brand` 숫자와 점 | 달력 |
| 확정, 산책 완료 | `fg-positive` + 단어 | "확정" 배지 |

## 초록이 가지 않는 곳

| 자리 | 대신 쓰는 것 |
|---|---|
| 고른 카드, 고른 줄 | 2px `fg-neutral` 테두리와 검은 체크 |
| 고른 칩, 고른 날짜 | `bg-neutral-solid` 채움 |
| 지금 탭 | `fg-neutral` 굵게 |
| 두 번째, 세 번째 버튼 | 중립 버튼(`bg-neutral-weak`) |
| 링크처럼 보이는 글 | 밑줄이 있는 `fg-neutral` |
| 장식, 배경 | 쓰지 않아요 |

```do 초록은 아래 버튼 하나, 고른 것은 검은 테두리
<div style="display:grid;gap:8px">
  <div class="r-rows">
    <div class="r-row" aria-checked="true" style="justify-content:space-between"><b style="font:600 16px/22px var(--font-sans)">30분</b><span class="r-tick" style="background:var(--bg-neutral-solid);color:var(--fg-on-neutral-solid);box-shadow:none">{{icon:check}}</span></div>
    <div class="r-row" style="justify-content:space-between"><b style="font:600 16px/22px var(--font-sans)">60분</b><span class="r-tick"></span></div>
  </div>
  <button class="r-btn r-btn--brand" type="button">30분 산책 맡기기</button>
</div>
```

```dont 고른 것까지 초록이면 어느 것이 버튼인지 흐려져요
<div style="display:grid;gap:8px">
  <div class="r-rows">
    <div class="r-row" style="justify-content:space-between;box-shadow:inset 0 0 0 2px var(--bg-brand-solid);background:var(--bg-brand-weak)"><b style="font:600 16px/22px var(--font-sans);color:var(--fg-brand)">30분</b><span class="r-tick" style="background:var(--bg-brand-solid);color:#fff;box-shadow:none">{{icon:check}}</span></div>
    <div class="r-row" style="justify-content:space-between"><b style="font:600 16px/22px var(--font-sans)">60분</b><span class="r-tick"></span></div>
  </div>
  <button class="r-btn r-btn--brand" type="button">30분 산책 맡기기</button>
</div>
```

## 한 화면 점검

- [ ] 초록 채움이 한 곳뿐이에요(체크박스 제외)
- [ ] 고른 것은 검은 테두리나 검은 채움이에요
- [ ] 확정과 완료는 초록 글자 옆에 단어가 있어요
