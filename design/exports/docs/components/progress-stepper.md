# ProgressStepper

여러 단계 중 어디에 있는지, 무엇이 남았는지 보여 주는 부품이에요.

> **이 문서를 읽고 나면**
> - 위 바의 단계 표시와 단계 목록을 구분해 쓸 수 있어요.

```preview
<ol class="x-next" aria-label="가입 단계" style="margin:0">
  <li><b data-done="true">{{icon:check}}</b><span>본인 인증<small style="display:block;color:var(--fg-neutral-subtle);font-size:13px">마쳤어요</small></span></li>
  <li><b data-done="true">{{icon:check}}</b><span>정산 계좌<small style="display:block;color:var(--fg-neutral-subtle);font-size:13px">1원 확인을 마쳤어요</small></span></li>
  <li><b>3</b><span>운영팀 확인<small style="display:block;color:var(--fg-neutral-subtle);font-size:13px">확인하고 있어요</small></span></li>
</ol>
```

## 언제 쓰나, 언제 안 쓰나

| 이럴 때 써요 | 이럴 때는 다른 것을 써요 |
|---|---|
| 며칠에 걸친 단계(시터 가입 심사) → 단계 목록 | 한 흐름 안의 질문 몇 개 → [TopNav](top-nav.html) 오른쪽 "1/2" |
| | 고른 답 모음 → AnswerRow |

## 구조

| 종류 | 모습 |
|---|---|
| 단계 수 | 위 바 오른쪽 "1/2" |
| 단계 목록 | 번호 원 + 이름 + 한 줄 상태, 줄 사이 1px 선 |

## 속성

| 단계 | 번호 원 |
|---|---|
| 마침 | `bg-neutral-solid` + 흰 체크 |
| 지금, 남음 | 흰 원 + 번호 |

## 상태

단계마다 마침, 지금, 남음. 마친 단계는 누를 수 없어요.

## 치수

| 자리 | 값 | 토큰 |
|---|---|---|
| 목록 바탕 | `bg-layer-basement`, `r4`, 안쪽 4px 20px | |
| 한 줄 | 위아래 16px | `x4` |
| 번호 원 | 24px, 글자 13px 700 | `tick` |
| 원 → 글 | 12px | `x3` |
| 단계 수 | 14/20 500 `fg-neutral-subtle` | `label` |

## 해요 / 하지 마요

```do 지금 무엇을 하는지 말해요
<ol class="x-next" style="margin:0"><li><b>3</b><span>운영팀 확인<small style="display:block;color:var(--fg-neutral-subtle)">확인하고 있어요</small></span></li></ol>
```

```dont 숫자만으로는 무엇이 남았는지 몰라요
<div style="font:700 20px/28px var(--font-sans)">3/4 단계</div>
```

## 가져다 쓰기

**캔버스(웹):** 단계 목록 `x-next`(번호 원 `b`, 마침은 `data-done="true"`). 단계 수는 `r-nav__step`.

**앱(React Native):** 단계 수는 `TopNav`의 `right="1/2"`. 단계 목록은 아직 없어요.

## 쓰인 화면

- 시터 가입 심사(`SitterPending`), 역할 고르기(`RRole`)

## 바뀐 기록

- 2027-01-02 · 사전에 처음 씀
