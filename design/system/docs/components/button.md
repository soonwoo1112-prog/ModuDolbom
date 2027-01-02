# Button

화면의 행동을 실행하는 버튼이에요. 한 화면에 초록 버튼은 하나예요.

> **이 문서를 읽고 나면**
> - 크기와 종류를 골라 버튼을 놓을 수 있어요.
> - 초록 버튼, 안내 칸, 비활성을 언제 쓰는지 알 수 있어요.

```preview
<div style="display:grid;gap:12px">
  <button class="r-btn r-btn--brand" type="button">보리와 산책 맡기기</button>
  <button class="r-btn r-btn--neutral" type="button">직접 산책 나가기</button>
</div>
```

## 언제 쓰나, 언제 안 쓰나

| 이럴 때 써요 | 이럴 때는 다른 부품을 써요 |
|---|---|
| 그 화면의 행동을 실행할 때(보내기, 저장하기, 시작하기) | 조건을 켜고 끄기 → [Chip](chip.html) |
| 다른 화면으로 가는 큰 행동(홈으로 가기) | 목록의 한 줄로 이동 → [ListRow](list-row.html) |
| 확인 창의 두 선택(닫기 / 취소하기) | 여러 개 중 하나 고르기 → [ChoiceCard](choice-card.html), [OptionRow](option-row.html) |
| | 아이콘 하나로 된 버튼 → IconButton |
| | 글자만 있는 조용한 링크 → TextButton |

## 구조

1. 바탕(Container)
2. 글자(Label)
3. 앞 아이콘(선택). 글자 앞에만, 20px
4. 도는 표시(불러오는 중에만, 글자 자리에)

## 속성

### 크기

| 크기 | 쓰는 곳 |
|---|---|
| large | 화면 아래 버튼 칸(BottomCTA), 완료 화면. 가로를 꽉 채워요 |
| medium | 본문 안, 빈 화면, 확인 창 |
| small | 목록 줄 안, 채팅 위 예약 바의 알약 버튼 |

```preview
<div style="display:grid;gap:12px;justify-items:start">
  <button class="r-btn r-btn--brand" type="button">Large 56</button>
  <button class="r-btn r-btn--neutral r-btn--md" type="button">Medium 40</button>
  <button class="md-btn md-btn--small md-pressable" type="button">Small 36</button>
</div>
```

### 종류

| 종류 | 쓰는 곳 | 한 화면에 |
|---|---|---|
| brand | 그 화면의 가장 중요한 행동 | 하나 |
| neutral | 나머지 행동, 두 번째 버튼 | 여러 개 |
| outline | 약한 보조 행동, 사진 위처럼 바탕이 복잡한 곳 | 여러 개 |
| ghost | 가장 조용한 행동(건너뛰기, 모두 취소하기) | 여러 개 |
| critical | 되돌릴 수 없는 위험한 행동(예약 취소 확정). 확인 창 안에서만 | 하나 |

```preview
<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
  <button class="r-btn r-btn--brand r-btn--md" type="button" style="width:100%">brand</button>
  <button class="r-btn r-btn--neutral r-btn--md" type="button" style="width:100%">neutral</button>
  <button class="md-btn md-btn--outline md-pressable" type="button">outline</button>
  <button class="r-btn r-btn--ghost r-btn--md" type="button" style="width:100%">ghost</button>
  <button class="md-btn md-btn--critical md-pressable" type="button">critical</button>
</div>
```

### 레이아웃

- 글자만: 기본.
- 아이콘 + 글자: 행동을 더 빨리 알아보게 할 때만(산책 시작, 사진 올리기). 아이콘은 글자 앞.
- 아이콘만 있는 버튼은 IconButton을 써요.

### 폭

- large는 좌우 20px(`gutter`) 안을 꽉 채워요.
- 둘을 나란히 둘 때만 8px 사이로 반씩 나눠요(확인 창).
- medium과 small은 글자 폭에 맞춰요.

## 상태

| 상태 | brand | neutral | ghost |
|---|---|---|---|
| 기본 | `bg-brand-solid` / `fg-on-brand-solid` | `bg-neutral-weak` / `fg-neutral` | 투명 / `fg-neutral-muted` |
| 누름 | `bg-brand-solid-pressed`, 0.98배 | `bg-neutral-weak-pressed`, 0.98배 | `bg-transparent-pressed` |
| 비활성 | `bg-disabled` / `fg-disabled` | `bg-disabled` / `fg-disabled` | `fg-disabled` |
| 로딩 | 글자 자리에 같은 색 20px 원이 돌고, 폭은 그대로 | 같음 | 같음 |

large는 가로가 200px이 넘어서 누를 때 0.98배예요. medium과 small은 0.97배예요.

### 안내 칸(비활성 대신)

고를 것이 남은 화면에서는 회색 비활성 버튼 대신 **안내 칸**을 둬요. 같은 크기의 `bg-neutral-weak` 칸에 `fg-neutral-subtle` 글자로 할 일을 말해요. 누를 수 없고, 고르는 순간 180ms 동안 초록 버튼으로 바뀌어요.

```preview
<div style="display:grid;gap:12px">
  <div style="display:flex;gap:8px">
    <button class="r-chip" type="button" aria-pressed="false" data-pick="dog" data-val="bori">보리</button>
    <button class="r-chip" type="button" aria-pressed="false" data-pick="dog" data-val="kong">콩이</button>
  </div>
  <div class="r-btn r-btn--guide" role="text" data-when="dog" data-is="">산책할 강아지를 골라 주세요</div>
  <button class="r-btn r-btn--brand" type="button" data-when="dog" data-is="bori" hidden>보리와 산책 맡기기</button>
  <button class="r-btn r-btn--brand" type="button" data-when="dog" data-is="kong" hidden>콩이와 산책 맡기기</button>
</div>
```

## 치수

| 자리 | large | medium | small |
|---|---|---|---|
| 높이 | 56px `button-large` | 40px `button-medium` | 36px `button-small` |
| 모서리 | 16px `r4` | 12px `r3` | `full` |
| 좌우 안쪽 | 20px `x5` | 16px `x4` | 12px `x3` |
| 글자 | `button-large` 17/24 600 | `button-medium` 16/22 600 | `button-small` 14/20 600 |
| 아이콘 | 20px, 글자와 8px | 20px, 글자와 8px | 16px, 글자와 4px |
| 누르는 영역 | 56px | 44px | 44px(위아래로 넓혀요) |

## 움직임과 피드백

- 누르는 동안 색 한 단계 + 크기 0.98배(medium, small은 0.97배), `duration-press` 120ms, `ease-standard`.
- 안내 칸이 초록 버튼으로 바뀔 때 `duration-select` 180ms 동안 색이 바뀌어요.
- 요청 보내기, 예약 확정처럼 끝내는 버튼은 성공 진동(`hapticSuccess`)을 줘요.

## 문구

- 다음에 일어나는 일을 동사로: "시터 찾기", "저장하기", "홈으로 가기".
- 고른 답을 담아요: "보리와 산책 맡기기", "11월 9일 (월)에 걷기". 조사(와/과)는 받침에 맞춰요.
- "확인", "다음"처럼 무엇이 일어나는지 모르는 말은 쓰지 않아요. 마침표를 찍지 않아요.

## 해요 / 하지 마요

```do 초록은 가장 중요한 행동 하나, 나머지는 중립
<div style="display:grid;gap:8px">
  <button class="r-btn r-btn--brand" type="button">요청 보내기</button>
  <button class="r-btn r-btn--neutral" type="button">조건 바꾸기</button>
</div>
```

```dont 초록 버튼 두 개는 무엇이 먼저인지 흐려요
<div style="display:grid;gap:8px">
  <button class="r-btn r-btn--brand" type="button">요청 보내기</button>
  <button class="r-btn r-btn--brand" type="button">조건 바꾸기</button>
</div>
```

```do 할 일을 말하는 안내 칸
<div class="r-btn r-btn--guide" role="text">산책할 강아지를 골라 주세요</div>
```

```dont 이유를 말하지 않는 회색 버튼
<button class="r-btn r-btn--off" type="button" disabled>다음</button>
```

## 비슷한 것과 비교

| | Button | Chip |
|---|---|---|
| 하는 일 | 행동을 실행해요 | 조건을 켜고 꺼요 |
| 눌렀을 때 | 다른 일이 일어나요(보내기, 이동) | 그 자리에서 고른 모습으로 바뀌어요 |
| 모양 | 큰 것은 `r4`, 작은 것은 알약 | 늘 알약 |

## 접근성

- 역할은 버튼(`button`). 다른 화면으로 가면 링크(`a`)예요.
- 비활성은 `disabled`, 로딩은 `aria-busy="true"`로 읽혀요.
- 안내 칸은 버튼이 아니라 글(`role="text"`)로 읽혀요.
- 누르는 영역은 44px 이상이에요.

## 가져다 쓰기

**캔버스(웹)**

| 클래스 | 뜻 |
|---|---|
| `r-btn r-btn--brand` | large brand |
| `r-btn r-btn--neutral` | large neutral |
| `r-btn r-btn--ghost` | ghost |
| `r-btn r-btn--guide` | 안내 칸 |
| `r-btn--md` | medium으로 |
| `md-btn md-btn--outline`, `md-btn--critical`, `md-btn--small` | 예전 화면의 outline, critical, small |

```html
<button class="r-btn r-btn--brand" type="button">보리와 산책 맡기기</button>
```

**앱(React Native, `claude/app-release-pass` 브랜치)**

```tsx
import { Button, GuideButton } from '@/components/Button';

<Button label="보리와 산책 맡기기" />                      // brand, large
<Button label="직접 산책 나가기" variant="neutral" />
<Button label="저장하기" size="medium" loading={saving} />
<GuideButton label="산책할 강아지를 골라 주세요" />
```

앱의 `variant`는 지금 `brand`, `neutral`, `ghost` 세 가지예요. outline과 critical은 필요할 때 더해요.

**맞출 것:** 캔버스 버튼이 `r-btn`(페이지 4)과 `md-btn`(예전 화면) 두 벌이에요. 6단계에서 하나로 합쳐요.

## 쓰인 화면

- 역할 고르기(`RRole`), 예약 홈(`RHome`), 강아지 등록(`RDogNew`), 로그인(`RLogin`)
- 요청 현황(`Sent`)의 확인 창, 시터 고르기(`Matching`)

## 바뀐 기록

- 2027-01-02 · 사전에 처음 씀
- 2026-12-30 · large 56px, `r4`, 글자 600(토큰 v4)
