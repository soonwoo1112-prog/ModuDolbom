# TextField

한 줄 입력창이에요. 이름, 이메일, 주소처럼 짧은 글을 받아요.

> **이 문서를 읽고 나면**
> - 레이블, 입력창, 안내 문장을 맞춰 놓을 수 있어요.
> - 포커스, 오류, 비활성 모습을 알 수 있어요.

```preview
<div class="r-field"><label class="r-label" for="n">강아지 이름</label><input id="n" class="r-input" placeholder="예: 보리"><span class="r-help">나중에 바꿀 수 있어요</span></div>
```

## 언제 쓰나, 언제 안 쓰나

| 이럴 때 써요 | 이럴 때는 다른 부품을 써요 |
|---|---|
| 짧은 글을 직접 쓸 때 | 여러 줄 글 → Textarea |
| | 정해진 것 중 고르기 → Segmented, OptionRow |
| | 누르면 고르기 창이 열리는 칸(날짜, 주소) → InputButton |
| | 검색 → SearchBar |

## 구조

1. 레이블: 입력창 위, 늘 보여요
2. 선택 표시(선택): 레이블 뒤 회색 "선택"
3. 입력창: 글자와 자리표시자
4. 지우기 버튼(입력했을 때): 오른쪽 x
5. 안내 문장(선택): 입력창 아래. 오류일 때는 빨간 문장과 아이콘

## 속성

### 꼭 쓰기 / 선택

꼭 써야 하는 칸은 표시하지 않아요. 쓰지 않아도 되는 칸만 레이블 뒤에 회색 "선택"을 붙여요.

```preview
<div style="display:grid;gap:24px">
  <div class="r-field"><span class="r-label">이름</span><input class="r-input" value="보리"></div>
  <div class="r-field"><span class="r-label">견종<em>선택</em></span><input class="r-input" placeholder="예: 진돗개 믹스"></div>
</div>
```

### 안내 문장

- 도움말: 쓰는 법이나 이유 한 줄(`fg-neutral-subtle`).
- 글자 수: "12/40"처럼 오른쪽에.
- 오류: 무엇이 안 됐고 어떻게 하면 되는지(`fg-critical` + alert 아이콘).

## 상태

눌러서 글을 써 보세요.

```preview
<div style="display:grid;grid-template-columns:1fr 1fr;gap:20px 12px">
  <div class="r-field"><span class="r-label">기본</span><input class="r-input" placeholder="이메일" onfocus="this.classList.add('r-input--focus')" onblur="this.classList.remove('r-input--focus')"></div>
  <div class="r-field"><span class="r-label">포커스</span><input class="r-input r-input--focus" value="bori"></div>
  <div class="r-field"><span class="r-label">오류</span><input class="r-input r-input--error" value="bori@" aria-invalid="true"><span class="r-help r-help--error">{{icon:alert}}이메일 주소를 다시 확인해 주세요</span></div>
  <div class="r-field"><span class="r-label">비활성</span><input class="r-input r-input--off" value="보리" disabled></div>
</div>
```

| 상태 | 바탕 | 테두리 | 글자 |
|---|---|---|---|
| 기본 | `bg-neutral-weak` | 없음 | 자리표시자 `fg-placeholder` |
| 포커스 | `bg-layer-default` | 2px `fg-neutral` | `fg-neutral` |
| 입력됨 | `bg-neutral-weak` | 없음 | `fg-neutral`, 오른쪽에 x 지우기 |
| 오류 | `bg-layer-default` | 2px `stroke-critical-solid` | 아래 안내 `fg-critical` + alert 16px |
| 비활성 | `bg-disabled` | 없음 | `fg-disabled` |

포커스 테두리는 초록이 아니라 검정이에요. 초록은 행동 하나에만 써요.

## 치수

| 자리 | 값 | 토큰 |
|---|---|---|
| 레이블 | `label` 14/20 500 `fg-neutral-muted` | |
| 레이블 → 입력창 | 8px | `x2` |
| 입력창 높이 | 52px | `input-large` |
| 모서리 | 16px | `r4` |
| 좌우 안쪽 | 16px | `x4` |
| 글자 | `body` 16/24 | |
| 입력창 → 안내 | 8px | `x2` |
| 안내 | `detail` 13/19 | |
| 필드 사이 | 24px | `x6` |
| 지우기 | 아이콘 20px, 누르는 영역 44px | |

## 움직임과 피드백

- 포커스 테두리와 바탕은 `duration-press` 120ms로 바뀌어요.
- 오류 문장은 바로 나타나요. 흔들기 같은 움직임은 쓰지 않아요.

## 문구

- 레이블은 명사: "이메일", "강아지 이름".
- 자리표시자는 예시: "예: 보리". 설명이나 레이블을 자리표시자에 넣지 않아요.
- 오류는 탓하지 않고 할 일을 말해요: "이메일 주소를 다시 확인해 주세요".

## 해요 / 하지 마요

```do 레이블은 위에 늘 보여요
<div class="r-field"><span class="r-label">이메일</span><input class="r-input" placeholder="bori@example.com"></div>
```

```dont 자리표시자만 있으면 쓰는 동안 무엇을 쓰던 칸인지 사라져요
<div class="r-field"><input class="r-input" placeholder="이메일을 입력하세요"></div>
```

## 비슷한 것과 비교

| | TextField | InputButton |
|---|---|---|
| 하는 일 | 직접 써요 | 누르면 고르기 창이 열려요 |
| 키보드 | 올라와요 | 올라오지 않아요 |
| 예 | 이름, 이메일 | 날짜, 주소 |

## 접근성

- 레이블은 입력창과 연결돼요(`label for`). 자리표시자로 레이블을 대신하지 않아요.
- 안내와 오류 문장은 `aria-describedby`로 연결돼 함께 읽혀요.
- 오류는 `aria-invalid="true"`.
- 알맞은 키보드를 띄워요: 이메일은 `type="email"`, 숫자는 `inputmode="numeric"`.

## 가져다 쓰기

**캔버스(웹)**

```html
<div class="r-field">
  <label class="r-label" for="dog-name">강아지 이름</label>
  <input id="dog-name" class="r-input" placeholder="예: 보리">
  <span class="r-help">나중에 바꿀 수 있어요</span>
</div>
```

상태: `r-input--focus`, `r-input--error`(+ `r-help--error`), `r-input--off`. 선택 표시: `<span class="r-label">견종<em>선택</em></span>`.

**앱(React Native)**

```tsx
import { TextField } from '@/components/TextField';

<TextField label="강아지 이름" placeholder="예: 보리" value={name} onChangeText={setName} />
<TextField label="견종" optional help="나중에 바꿀 수 있어요" />
<TextField label="이메일" error="이메일 주소를 다시 확인해 주세요" keyboardType="email-address" />
```

## 쓰인 화면

- 로그인 이메일(`RLoginEmail`), 강아지 등록(`RDogNew`), 강아지 수정(`DogEdit`), 시터 프로필 꾸미기(`SitterProfileEdit`)

## 바뀐 기록

- 2027-01-02 · 사전에 처음 씀
- 2026-12-30 · 포커스 테두리를 초록에서 `fg-neutral`로
