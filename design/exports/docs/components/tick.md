# Tick

고른 것을 보여 주는 작은 원이에요. 카드, 줄, 강아지 사진의 오른쪽에 붙어요.

> **이 문서를 읽고 나면**
> - Tick의 켜짐, 꺼짐, 사진 위 모습을 알 수 있어요.
> - Tick을 혼자 누르는 부품으로 쓰지 않는 이유를 알 수 있어요.

```preview
<div style="display:flex;gap:16px;align-items:center">
  <span class="r-tick"></span>
  <span class="r-tick r-tick--on">{{icon:check}}</span>
  <span style="position:relative;display:block;width:64px;height:64px;border-radius:12px;background:url(img/bori.jpg) center/cover"><span class="r-tick" style="position:absolute;top:8px;right:8px;background:rgba(0,0,0,.24);box-shadow:inset 0 0 0 1.5px #fff"></span></span>
  <span style="position:relative;display:block;width:64px;height:64px;border-radius:12px;background:url(img/kong.jpg) center/cover"><span class="r-tick" style="position:absolute;top:8px;right:8px;background:#fff;color:#111;box-shadow:none">{{icon:check}}</span></span>
</div>
```

## 언제 쓰나, 언제 안 쓰나

| 이럴 때 써요 | 이럴 때는 다른 부품을 써요 |
|---|---|
| [ChoiceCard](choice-card.html), [OptionRow](option-row.html), [DogTile](dog-tile.html) 안의 고른 표시 | 혼자 있는 동의 칸 → [Checkbox](checkbox.html) |

Tick은 혼자 누르지 않아요. 늘 그것을 감싼 카드나 줄 전체를 눌러요.

## 구조

1. 원: 24px
2. 체크: 14px, 선 3px(켜짐에만)

## 속성

| 자리 | 꺼짐 | 켜짐 |
|---|---|---|
| 흰 바탕 위 | 1.5px `stroke-neutral-weak` 빈 원 | `bg-neutral-solid` + 흰 체크 |
| 사진 위 | `rgba(0,0,0,0.24)` + 흰 1.5px 테두리 | 흰 원 + 검은 체크 |

## 상태

켜짐, 꺼짐 두 가지예요. 누름은 감싼 카드나 줄이 받아요.

## 치수

| 자리 | 값 | 토큰 |
|---|---|---|
| 원 | 24px | `tick` |
| 체크 | 14px, 선 3px | |
| 카드 안 자리 | 오른쪽 끝, 글자와 12px | `x3` |
| 사진 위 자리 | 오른쪽 위 12px 안쪽 | `x3` |

켜질 때 원은 크기가 변하지 않고, 색과 체크가 `duration-select` 180ms로 나타나요.

## 해요 / 하지 마요

```do 검은 원에 흰 체크
<div style="display:flex;gap:12px"><span class="r-tick r-tick--on">{{icon:check}}</span></div>
```

```dont 초록 체크는 Checkbox에만
<div style="display:flex;gap:12px"><span class="r-tick" style="background:var(--bg-brand-solid);color:#fff;box-shadow:none">{{icon:check}}</span></div>
```

## 가져다 쓰기

**캔버스(웹):** `<span class="r-tick">{{icon:check}}</span>`. 감싼 요소에 `aria-checked="true"`나 `aria-pressed="true"`가 붙으면 저절로 켜져요. 따로 켤 때는 `r-tick--on`.

**앱(React Native)**

```tsx
import { Tick } from '@/components/Tick';

<Tick on={picked} />
<Tick on={picked} onPhoto />
```

## 쓰인 화면

- 역할 고르기(`RRole`), 산책 길이(`RHomeLength`), 예약 홈(`RHome`)

## 바뀐 기록

- 2027-01-02 · 사전에 처음 씀
