# BottomCTA

화면 아래에 고정된 버튼 칸이에요. 그 화면의 가장 중요한 행동이 놓여요.

> **이 문서를 읽고 나면**
> - 아래 버튼 칸의 여백과 안전 영역을 맞출 수 있어요.
> - 버튼을 하나 둘지, 둘 둘지 정할 수 있어요.

```preview
<div style="margin:-24px -20px;border-radius:0">
  <div style="height:120px;padding:20px;font:400 16px/24px var(--font-sans);color:var(--fg-neutral-subtle)">화면 내용</div>
  <div class="r-cta"><button class="r-btn r-btn--brand" type="button">요청 보내기</button></div>
</div>
```

## 언제 쓰나, 언제 안 쓰나

| 이럴 때 써요 | 이럴 때는 다른 것을 써요 |
|---|---|
| 질문 화면, 입력 화면, 완료 화면처럼 끝에 할 일이 하나 있을 때 | 아래 탭이 있는 루트 탭 화면 → BottomNav(버튼 칸을 두지 않아요) |
| 스크롤해도 늘 보여야 하는 행동 | 목록 중간의 작은 행동 → 줄 안 small 버튼 |
| | 화면 위에 떠 있는 글쓰기 → FloatingButton |

## 구조

1. 칸(Container): 화면 아래에 붙어 있고, 본문은 그 위에서 스크롤돼요
2. 주 버튼: [Button](button.html) large. brand이거나, 고를 것이 남았으면 안내 칸
3. 두 번째 버튼(선택): 주 버튼 아래, neutral이나 ghost
4. 위 경계선(선택): 내용이 버튼 밑으로 지나갈 때만

## 속성

### 하나, 둘

| 모양 | 쓰는 곳 |
|---|---|
| 하나 | 기본. 거의 모든 화면 |
| 둘(위아래로 쌓기) | 주 행동과 또 다른 길이 있을 때. 위가 주 버튼: "홈으로 가기" / "요청 현황 보기" |
| 둘(나란히) | 쓰지 않아요. 나란히는 확인 창 안에서만 |

```preview
<div style="margin:-24px -20px">
  <div class="r-cta" style="padding-bottom:20px"><button class="r-btn r-btn--brand" type="button">홈으로 가기</button><button class="r-btn r-btn--ghost" type="button">요청 현황 보기</button></div>
</div>
```

### 위 경계선

평소에는 선이 없어요. 본문이 길어서 버튼 칸 밑으로 지나갈 때만 1px `stroke-neutral-subtle` 선을 그어요(`r-cta--line`).

## 상태

| 상태 | 모습 |
|---|---|
| 기본 | 주 버튼 brand |
| 고를 것이 남음 | 주 버튼 자리에 안내 칸 |
| 보내는 중 | 주 버튼 로딩, 두 번째 버튼 비활성 |
| 키보드가 열림 | 키보드 바로 위에 붙어요 |

## 치수

| 자리 | 값 | 토큰 |
|---|---|---|
| 위 여백 | 12px | `cta-gap` |
| 좌우 | 20px | `gutter` |
| 아래 여백 | 안전 영역 + 12px, 안전 영역이 없으면 20px | |
| 버튼 사이(세로) | 8px | `x2` |
| 주 버튼 | 56px, `r4` | `button-large` |

## 움직임과 피드백

- 칸은 움직이지 않아요. 버튼 안의 누름과 안내 칸 → 초록 전환(180ms)만 있어요.
- 키보드가 올라올 때는 키보드와 같은 속도로 올라가요(플랫폼 기본).

## 문구

[Button](button.html)의 문구 규칙을 따라요. 칸 안의 두 버튼은 서로 다른 일을 말해야 해요("홈으로 가기" / "요청 현황 보기").

## 해요 / 하지 마요

```do 아래 여백은 안전 영역 + 12px
<div style="margin:-24px -20px">
  <div class="r-cta"><button class="r-btn r-btn--brand" type="button">저장하기</button></div>
</div>
```

```dont 버튼을 화면 끝에 붙이면 홈 막대와 겹쳐요
<div style="margin:-24px -20px">
  <div style="padding:12px 20px 0"><button class="r-btn r-btn--brand" type="button" style="border-radius:16px 16px 0 0">저장하기</button></div>
</div>
```

## 비슷한 것과 비교

| | BottomCTA | FloatingButton |
|---|---|---|
| 자리 | 화면 아래 칸 | 내용 위에 떠 있음 |
| 쓰는 화면 | 질문, 입력, 완료 | 피드처럼 스크롤이 긴 탭 화면 |
| 버튼 | 가로 꽉 | 알약, 스크롤하면 원으로 접힘 |

## 접근성

- 칸 안 버튼은 화면에서 마지막으로 읽혀요(본문 다음).
- 키보드가 열려도 버튼이 가려지지 않아요.

## 가져다 쓰기

**캔버스(웹)**

```html
<div class="r-cta">
  <button class="r-btn r-btn--brand" type="button">요청 보내기</button>
</div>
```

`r-cta--line`을 더하면 위 경계선이 생겨요. 캔버스는 아이폰 안전 영역 34px을 미리 넣어 두었어요.

**앱(React Native)**

```tsx
import { BottomCTA } from '@/components/BottomCTA';

<BottomCTA line={scrolledUnder}>
  <Button label="요청 보내기" />
</BottomCTA>
```

안전 영역은 `BottomCTA`가 알아서 더해요(`insetBottom`).

## 쓰인 화면

- 역할 고르기(`RRole`), 예약 홈 산책 길이(`RHomeLength`), 강아지 등록(`RDogNew`), 로그인 이메일(`RLoginEmail`)

## 바뀐 기록

- 2027-01-02 · 사전에 처음 씀
