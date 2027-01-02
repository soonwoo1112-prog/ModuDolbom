# Checkbox

여러 개를 고르거나, 동의하는 칸이에요. 고르기 부품 중 유일하게 켜짐이 초록이에요.

> **이 문서를 읽고 나면**
> - 체크박스를 동의와 여러 개 고르기에 쓸 수 있어요.
> - 체크박스와 Switch, Tick을 구분할 수 있어요.

```preview
<div style="display:grid;gap:4px">
  <label style="display:flex;gap:12px;align-items:center;min-height:44px;font:400 16px/24px var(--font-sans)"><input class="md-check" type="checkbox" checked>모두 동의해요</label>
  <label style="display:flex;gap:12px;align-items:center;min-height:44px;font:400 16px/24px var(--font-sans);color:var(--fg-neutral-muted)"><input class="md-check" type="checkbox" checked>서비스 이용약관(필수)</label>
  <label style="display:flex;gap:12px;align-items:center;min-height:44px;font:400 16px/24px var(--font-sans);color:var(--fg-neutral-muted)"><input class="md-check" type="checkbox">마케팅 정보 받기(선택)</label>
</div>
```

## 언제 쓰나, 언제 안 쓰나

| 이럴 때 써요 | 이럴 때는 다른 부품을 써요 |
|---|---|
| 약관 동의 | 바로 켜지는 설정 → [Switch](switch.html) |
| 목록에서 여러 개 고르기(지울 사진) | 하나만 고르기 → [Radio](radio.html), [OptionRow](option-row.html) |
| | 카드와 줄의 고른 표시 → [Tick](tick.html) |

## 구조

1. 칸: 둥근 네모
2. 체크 표시(켜짐)
3. 글자: 칸 오른쪽. 글자를 눌러도 켜지고 꺼져요

## 속성

| 속성 | 값 |
|---|---|
| "모두" 칸 | 아래 칸을 한 번에 켜고 꺼요. 일부만 켜졌으면 꺼진 모습 |
| 필수, 선택 | 글자 뒤에 괄호로 적어요: "(필수)", "(선택)". 약관에서만 괄호를 써요 |

## 상태

| 상태 | 모습 |
|---|---|
| 꺼짐 | 1.5px `stroke-neutral-solid` 테두리, `bg-layer-default` |
| 켜짐 | `bg-brand-solid`, 흰 체크 |
| 비활성 | `bg-disabled`, 테두리 없음 |

## 치수

| 자리 | 값 | 토큰 |
|---|---|---|
| 칸 | 22px, 모서리 6px | |
| 칸 → 글자 | 12px | `x3` |
| 줄 높이 | 44px 이상 | `touch-min` |

## 해요 / 하지 마요

```do 글자 전체가 누르는 영역
<label style="display:flex;gap:12px;align-items:center;min-height:44px;font:400 16px/24px var(--font-sans)"><input class="md-check" type="checkbox" checked>모두 동의해요</label>
```

```dont 바로 켜지는 설정은 체크박스가 아니라 Switch
<label style="display:flex;gap:12px;align-items:center;min-height:44px;font:400 16px/24px var(--font-sans)"><input class="md-check" type="checkbox" checked>새 요청 알림 받기</label>
```

## 가져다 쓰기

**캔버스(웹)**

```html
<label><input class="md-check" type="checkbox"> 모두 동의해요</label>
```

**앱(React Native):** 아직 없어요.

## 쓰인 화면

- 가입 약관, 위치 동의(`LocationConsent`)

## 바뀐 기록

- 2027-01-02 · 사전에 처음 씀
