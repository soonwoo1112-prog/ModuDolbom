# DogTile

예약 홈에서 산책할 강아지를 고르는 칸이에요. 한 마리도, 두 마리도 고를 수 있어요.

> **이 문서를 읽고 나면**
> - 강아지 칸과 "강아지 등록하기" 칸을 두 칸 격자로 놓을 수 있어요.
> - 사진 위의 고른 표시를 바르게 그릴 수 있어요.

```preview
<div class="r-dogs" style="max-width:350px" role="group" aria-label="산책할 강아지">
  <button class="r-dog" type="button" aria-pressed="false" data-toggle><span class="r-dog__ph"><img src="img/bori.jpg" alt=""><span class="r-tick" aria-hidden="true">{{icon:check}}</span></span><span class="r-dog__name">보리</span><span class="r-dog__meta">진돗개 믹스, 21kg</span></button>
  <button class="r-dog" type="button" aria-pressed="false" data-toggle><span class="r-dog__ph"><img src="img/kong.jpg" alt=""><span class="r-tick" aria-hidden="true">{{icon:check}}</span></span><span class="r-dog__name">콩이</span><span class="r-dog__meta">푸들 믹스, 4kg</span></button>
  <button class="r-dog" type="button" aria-pressed="false" data-toggle><span class="r-dog__ph"><span class="r-noph r-noph--peach">{{icon:dog}}</span><span class="r-tick" aria-hidden="true">{{icon:check}}</span></span><span class="r-dog__name">구름</span><span class="r-dog__meta">말티즈, 3kg</span></button>
  <button class="r-dog" type="button"><span class="r-dog__ph"><span class="r-add"><span>{{icon:plus}}</span></span></span><span class="r-dog__name">강아지 등록하기</span><span class="r-dog__meta">이름과 크기면 돼요</span></button>
</div>
```

눌러서 골라 보세요. 여러 마리를 고를 수 있어요.

## 언제 쓰나, 언제 안 쓰나

| 이럴 때 써요 | 이럴 때는 다른 부품을 써요 |
|---|---|
| 예약 홈의 첫 질문 "누구를 산책시킬까요?" | 강아지 목록 보기(더보기) → [ListRow](list-row.html) + DogPhoto |
| 강아지를 골라서 다음으로 넘어갈 때 | 강아지 사진만 보여 주기 → [DogPhoto](dog-photo.html) |

## 구조

1. 칸(Container): 누르는 영역 전체
2. 사진: [DogPhoto](dog-photo.html) 1:1 타일
3. Tick: 사진 오른쪽 위, 사진 위 모양
4. 이름: 사진 아래
5. 보조: 견종과 크기
6. 등록하기 칸(마지막): 같은 크기의 빈 칸

## 속성

### 배치

- 두 칸 격자, 사이 12px.
- 한 마리면 반 칸만 쓰고, 옆에 등록하기 칸이 와요.
- 등록하기 칸은 늘 마지막이에요.

### 고르기

- 여러 마리를 고를 수 있어요(`aria-pressed`). 두 마리를 고르면 아래 버튼이 "보리, 콩이 산책 맡기기"가 돼요.
- 두 마리를 같이 맡기면 한 마리 몫의 절반만 더 낸다는 안내를 아래에 한 줄로 보여 줘요.

## 상태

| 상태 | 사진 | Tick |
|---|---|---|
| 기본 | 그대로 | 반투명 검은 원(`rgba(0,0,0,0.24)`) + 흰 1.5px 테두리 |
| 누름 | 칸 전체 0.97배 | 그대로 |
| 고름 | 사진 바깥 3px 띄워 2px `fg-neutral` 테두리. 사진은 줄지 않아요 | 흰 원 + 검은 체크 |

사진 위에서는 Tick 색이 반대예요(흰 원, 검은 체크). 사진이 밝든 어둡든 보이게 하려고요.

## 치수

| 자리 | 값 | 토큰 |
|---|---|---|
| 칸 사이 | 12px | `x3` |
| 사진 | 1:1, `r4` 16px | |
| 고른 테두리 | 바깥 3px 띄움, 2px | |
| Tick | 24px, 사진 끝에서 12px 안쪽 | `tick` |
| 사진 → 이름 | 12px | `x3` |
| 이름 | `list-title` 16/22 600 | |
| 이름 → 보조 | 2px | |
| 보조 | `detail` 13/19 `fg-neutral-subtle` | |
| 등록하기 칸 | `bg-neutral-weak`, 가운데 48px 원(`bg-layer-default`) 안 plus 24px. 테두리, 점선 없음 | |

## 움직임과 피드백

- 누름 0.97배(120ms), 고름 테두리와 Tick은 180ms, 가벼운 진동(`hapticSelect`).
- 강아지를 고르면 홈 아래 덩어리(직접 산책, 보낸 요청)가 접혀 사라지고 다음 질문이 올라와요.

## 문구

- 이름은 강아지 이름 그대로, 보조 줄은 "견종, 무게" 또는 "견종, 크기".
- 등록하기 칸: "강아지 등록하기" / "이름과 크기면 돼요". 부담이 작다는 걸 먼저 말해요.

## 해요 / 하지 마요

```do 고른 테두리는 사진 바깥에, 사진 크기는 그대로
<div class="r-dogs" style="max-width:300px"><button class="r-dog" type="button" aria-pressed="true"><span class="r-dog__ph"><img src="img/bori.jpg" alt=""><span class="r-tick">{{icon:check}}</span></span><span class="r-dog__name">보리</span></button><button class="r-dog" type="button" aria-pressed="false"><span class="r-dog__ph"><img src="img/kong.jpg" alt=""><span class="r-tick">{{icon:check}}</span></span><span class="r-dog__name">콩이</span></button></div>
```

```dont 사진을 줄이거나 초록으로 덮으면 강아지가 가려져요
<div class="r-dogs" style="max-width:300px"><button class="r-dog" type="button"><span class="r-dog__ph" style="padding:8px;background:var(--bg-brand-weak);border-radius:16px"><img src="img/bori.jpg" alt="" style="opacity:.6"></span><span class="r-dog__name" style="color:var(--fg-brand)">보리</span></button><button class="r-dog" type="button"><span class="r-dog__ph"><img src="img/kong.jpg" alt=""></span><span class="r-dog__name">콩이</span></button></div>
```

## 비슷한 것과 비교

| | DogTile | ChoiceCard |
|---|---|---|
| 고르는 것 | 강아지(여러 마리) | 하나 |
| 주인공 | 사진 | 글 |
| 고른 표시 | 사진 바깥 테두리 + 사진 위 Tick | 카드 테두리 + 오른쪽 Tick |

## 접근성

- 칸마다 켜고 끄는 버튼(`aria-pressed`)이고, "보리, 진돗개 믹스, 21kg"처럼 이름과 보조가 함께 읽혀요.
- 묶음에 이름이 있어요(`role="group"`, `aria-label="산책할 강아지"`).
- 사진과 Tick은 꾸밈이라 읽히지 않아요.

## 가져다 쓰기

**캔버스(웹)**

```html
<div class="r-dogs" role="group" aria-label="산책할 강아지">
  <button class="r-dog" type="button" aria-pressed="true">
    <span class="r-dog__ph"><img src="img/bori.jpg" alt=""><span class="r-tick" aria-hidden="true">{{icon:check}}</span></span>
    <span class="r-dog__name">보리</span>
    <span class="r-dog__meta">진돗개 믹스, 21kg</span>
  </button>
</div>
```

등록하기 칸은 사진 자리에 `<span class="r-add"><span>{{icon:plus}}</span></span>`.

**앱(React Native):** `claude/app-release-pass` 브랜치의 예약 홈(`app/src/app/guardian/index.tsx`) 안에 `DogTile`, `AddDogTile`로 있어요. 다른 화면에서도 쓰게 되면 `components/`로 옮겨요.

**맞출 것:** 예전 캔버스 예약 단계(`MainR`)는 `rb-dog`을 써요. 6단계에서 `r-dog`으로 합쳐요.

## 쓰인 화면

- 예약 홈(`RHome`), 예약 단계(`MainR`)

## 바뀐 기록

- 2027-01-02 · 사전에 처음 씀
- 2027-01-01 · 고른 모습을 초록에서 중립으로
