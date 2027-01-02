# TopNav

화면 맨 위의 바예요. 어디에 있는지, 어떻게 돌아가는지 알려 줘요.

> **이 문서를 읽고 나면**
> - 탭 첫 화면과 그 아래 화면의 위 바를 구분해 놓을 수 있어요.
> - 뒤로 가기, 제목, 오른쪽 버튼을 어디에 두는지 알 수 있어요.

```preview
<div style="margin:-24px -20px">
  <header class="r-nav"><button class="r-nav__btn" type="button" aria-label="뒤로 가기">{{icon:chevron-left}}</button><h1 class="r-nav__title">요청 현황</h1><span class="r-nav__step"></span></header>
</div>
```

## 언제 쓰나, 언제 안 쓰나

| 이럴 때 써요 | 이럴 때는 다른 것을 써요 |
|---|---|
| 모든 화면의 맨 위 | 화면 안의 묶음 제목 → ListHeader |
| | 한 화면 안에서 내용 바꾸기 → Tabs |

## 구조

1. 바(Container), 56px
2. 왼쪽: 뒤로 가기 버튼(아래 화면) 또는 로고와 동네 이름(탭 첫 화면)
3. 가운데: 제목(선택)
4. 오른쪽: 단계 표시("1/2"), 아이콘 버튼(알림, 더보기), 또는 비움

## 속성

### 종류

| 종류 | 쓰는 곳 | 왼쪽 | 가운데 | 오른쪽 |
|---|---|---|---|---|
| 탭 첫 화면(home) | 예약, 오늘 | 로고 마크 + 동네 이름(눌러서 바꾸기) | 없음 | 알림 |
| 아래 화면 | 상세, 목록, 설정 | 뒤로 가기 | 화면 이름 | 아이콘 버튼 하나까지 |
| 질문 화면 | 역할 고르기, 강아지 등록 | 뒤로 가기 | 없음(제목은 본문에) | 단계 "1/2" |

```preview
<div style="margin:-24px -20px;display:grid;gap:12px">
  <header class="r-nav r-nav--home"><button class="r-place" type="button"><img src="img/logo/mark.svg" alt="">역삼동{{icon:chevron-down}}</button><button class="r-nav__btn" type="button" aria-label="알림">{{icon:bell}}</button></header>
  <header class="r-nav" style="box-shadow:inset 0 -1px 0 var(--stroke-neutral-subtle)"><button class="r-nav__btn" type="button" aria-label="뒤로 가기">{{icon:chevron-left}}</button><h1 class="r-nav__title">시터 프로필</h1><button class="r-nav__btn" type="button" aria-label="더보기">{{icon:ellipsis-vertical}}</button></header>
  <header class="r-nav"><button class="r-nav__btn" type="button" aria-label="뒤로 가기">{{icon:chevron-left}}</button><h1 class="r-nav__title"></h1><span class="r-nav__step">1/2</span></header>
</div>
```

### 아래 경계선

처음에는 선이 없어요. 본문을 스크롤해서 내용이 바 밑으로 들어가면 1px `stroke-neutral-subtle` 선이 생겨요.

## 상태

| 상태 | 모습 |
|---|---|
| 기본 | 선 없음 |
| 스크롤됨 | 아래 1px 선 |
| 버튼 누름 | 44px 원에 `bg-transparent-pressed` |

## 치수

| 자리 | 값 | 토큰 |
|---|---|---|
| 높이 | 56px(+ 위 안전 영역) | `top-navigation` |
| 좌우 안쪽 | 4px. 44px 버튼 안의 24px 아이콘이 화면 끝에서 14px에 와서, 20px 글자 선과 눈으로 맞아요 | `x1` |
| 탭 첫 화면 왼쪽 | 20px | `gutter` |
| 버튼 | 44×44 누르는 영역, 아이콘 24px | `touch-min`, `icon` |
| 제목 | `card-title` 17/24 700, 가운데 | |
| 동네 이름 | 17/24 700, 마크 22px 높이, 사이 6px | |
| 단계 | `label` 14/20 500 `fg-neutral-subtle`, 오른쪽 끝 20px | |
| 바 → 화면 제목 | 12px | `x3` |

## 움직임과 피드백

- 아래 경계선은 스크롤하자마자 바로 나타나요(움직임 없음).
- 화면 전환은 플랫폼 기본을 따라요. 뒤로 가기는 실제로 온 화면으로 돌아가요.

## 문구

- 제목은 명사로 짧게: "요청 현황", "시터 프로필", "결제 내역".
- 질문 화면은 위 바에 제목을 쓰지 않고, 본문의 큰 제목으로 물어요.

## 해요 / 하지 마요

```do 질문 화면은 위 바를 비우고 본문에서 물어요
<div style="margin:-24px -20px">
  <header class="r-nav"><button class="r-nav__btn" type="button" aria-label="뒤로 가기">{{icon:chevron-left}}</button><h1 class="r-nav__title"></h1><span class="r-nav__step">1/2</span></header>
  <div style="padding:12px 20px 20px"><h2 class="r-title">어떻게 함께할까요?</h2></div>
</div>
```

```dont 위 바와 본문에 같은 제목을 두 번 쓰지 않아요
<div style="margin:-24px -20px">
  <header class="r-nav"><button class="r-nav__btn" type="button" aria-label="뒤로 가기">{{icon:chevron-left}}</button><h1 class="r-nav__title">역할 고르기</h1><span class="r-nav__step">1/2</span></header>
  <div style="padding:12px 20px 20px"><h2 class="r-title">역할 고르기</h2></div>
</div>
```

## 비슷한 것과 비교

| | TopNav | Tabs |
|---|---|---|
| 자리 | 화면 맨 위 | 본문 위쪽 |
| 하는 일 | 어디에 있는지, 어떻게 돌아가는지 | 같은 화면 안에서 내용을 바꿔요 |

## 접근성

- 뒤로 가기는 `aria-label="뒤로 가기"`, 아이콘 버튼마다 이름이 있어요.
- 제목은 화면의 첫 제목(`h1`)으로 읽혀요. 질문 화면은 본문 큰 제목이 `h1`이에요.

## 가져다 쓰기

**캔버스(웹)**

```html
<header class="r-nav">
  <button class="r-nav__btn" type="button" aria-label="뒤로 가기">{{icon:chevron-left}}</button>
  <h1 class="r-nav__title">요청 현황</h1>
  <span class="r-nav__step"></span>
</header>
```

탭 첫 화면은 `r-nav r-nav--home`과 `r-place`(로고 + 동네 이름)를 써요.

**앱(React Native)**

```tsx
import { TopNav } from '@/components/TopNav';

<TopNav title="요청 현황" onBack={router.back} />
<TopNav right="1/2" onBack={router.back} />            // 질문 화면
```

**맞출 것:** 예전 화면은 `md-topnav`를 써요. 6단계에서 `r-nav`로 합쳐요.

## 쓰인 화면

- 탭 첫 화면: 예약 홈(`RHome`), 시터 오늘(`SitterToday`)
- 질문 화면: 역할 고르기(`RRole`), 강아지 등록(`RDogNew`)
- 아래 화면: 요청 현황(`Sent`), 시터 프로필(`SitterProfile`), 설정(`Settings`)

## 바뀐 기록

- 2027-01-02 · 사전에 처음 씀
