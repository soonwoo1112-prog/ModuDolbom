# Divider

내용을 나누는 선과 띠예요. 같은 묶음 안은 선, 다른 묶음 사이는 띠로 나눠요.

> **이 문서를 읽고 나면**
> - 선과 띠를 언제 쓰는지 알 수 있어요.

```preview
<div style="margin:-24px -20px">
  <div style="padding:16px 20px;box-shadow:inset 0 -1px 0 var(--stroke-neutral-subtle)">보리</div>
  <div style="padding:16px 20px">콩이</div>
  <div class="r-band"></div>
  <div style="padding:16px 20px">결제 수단</div>
</div>
```

## 언제 쓰나, 언제 안 쓰나

| 이럴 때 써요 | 이럴 때는 다른 것을 써요 |
|---|---|
| 같은 묶음의 줄과 줄 → 1px 선 | 묶음 제목이 있으면 띠 없이 제목으로 나눠도 돼요 |
| 다른 묶음 사이 → 8px 띠 | 카드 사이 → 간격(8~12px)만 |

## 구조

| 종류 | 모습 |
|---|---|
| 선 | 1px `stroke-neutral-subtle`. 목록 줄 아래 |
| 띠 | 8px `bg-layer-basement`, 화면 끝까지 |

## 속성

- 선은 줄 안에서 좌우 20px 안쪽부터 그어도 되고(들여쓴 선), 화면 끝까지 그어도 돼요. 한 목록 안에서는 한 가지로.

## 상태

상태가 없어요.

## 치수

| 자리 | 값 | 토큰 |
|---|---|---|
| 선 | 1px | `stroke-neutral-subtle` |
| 띠 | 8px | `bg-layer-basement` |

## 해요 / 하지 마요

```do 띠는 화면 끝까지
<div style="margin:-24px -20px"><div style="padding:16px 20px">알림</div><div class="r-band"></div><div style="padding:16px 20px">계정</div></div>
```

```dont 선과 띠를 겹쳐 쓰지 않아요
<div style="margin:-24px -20px"><div style="padding:16px 20px;box-shadow:inset 0 -1px 0 var(--stroke-neutral-weak)">알림</div><div class="r-band" style="box-shadow:inset 0 -1px 0 var(--stroke-neutral-weak),inset 0 1px 0 var(--stroke-neutral-weak)"></div><div style="padding:16px 20px">계정</div></div>
```

## 가져다 쓰기

**캔버스(웹):** 띠는 `r-band`(페이지 4) 또는 `md-band`. 선은 줄에 `box-shadow: inset 0 -1px 0 var(--stroke-neutral-subtle)`.

**맞출 것:** 예전 캔버스의 `md-band`가 10px로 바뀌어 있어요(`modudolbom.css`). 6단계에서 8px로 맞춰요.

## 쓰인 화면

- 더보기(`GuardianMore`), 설정(`Settings`), 소셜 피드(`SocialFeed`)

## 바뀐 기록

- 2027-01-02 · 사전에 처음 씀
