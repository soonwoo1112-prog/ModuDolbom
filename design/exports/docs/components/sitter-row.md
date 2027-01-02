# SitterRow

시터 고르기의 한 줄이에요. 사진을 누르면 프로필, 나머지를 누르면 고르기예요. 여러 명을 골라 한 번에 요청해요.

> **이 문서를 읽고 나면**
> - 시터 한 줄에 믿음의 근거, 가격, 고르기를 놓을 수 있어요.

```preview
<div style="margin:-24px -20px">
  <div class="xm-row"><a class="xm-av md-pressable" href="#" aria-label="김하늘 프로필 보기"><span class="md-initial md-initial--sand" style="width:56px;height:56px;font-size:20px">김</span></a><button class="x-pick md-pressable" type="button" aria-pressed="true" data-toggle style="padding-left:88px;grid-template-columns:minmax(0,1fr) 24px"><span style="display:grid;gap:2px"><span style="display:flex;gap:8px;align-items:center"><b style="font:600 16px/22px var(--font-sans)">김하늘</b><span class="md-badge md-badge--brand">같은 아파트</span></span><span style="font:400 14px/20px var(--font-sans);color:var(--fg-neutral-muted)">점심시간에 산책할 수 있어요</span><span class="x-pick__price">33,000원</span><span class="md-tags md-num"><span>4.9 (48)</span><span>120m</span><span>답장 10분</span></span></span><span class="x-pick__tick">{{icon:check}}</span></button></div>
</div>
```

## 언제 쓰나, 언제 안 쓰나

| 이럴 때 써요 | 이럴 때는 다른 부품을 써요 |
|---|---|
| 조건에 맞는 시터 여러 명 중 고르기 | 이미 요청한 시터 목록 → [ListRow](list-row.html) |

## 구조

1. 사진 자리(왼쪽): 따로 누르면 프로필
2. 이름 + 믿음 배지("같은 아파트", "새로 온 시터")
3. 한 줄 소개
4. 이 조건의 가격(한 번 가격)
5. 보조: 별점, 거리, 답장 시간([TagGroup](tag-group.html))
6. 고르기 Tick(오른쪽)

## 속성

| 속성 | 값 |
|---|---|
| 믿음 순서 | 거리와 집이 먼저, 별점은 그다음([원칙 5](../start/principles.html)) |
| 새 시터 | "새로 온 시터" 배지, 후기는 "후기 아직 없음" |
| 가격 | 고른 조건(길이, 마리 수)으로 계산한 값 |

## 상태

| 상태 | 모습 |
|---|---|
| 기본 | 빈 Tick |
| 고름 | 검은 Tick, 줄 바탕 그대로 |
| 누름 | `bg-transparent-pressed` |

## 치수

| 자리 | 값 | 토큰 |
|---|---|---|
| 사진 | 56px 원 | `avatar-card` |
| 안쪽 | 16px 20px | |
| 사진 → 글 | 12px | `x3` |
| 이름 | 16/22 600 | `list-title` |
| 가격 | 17/24 700 | |
| 줄 사이 | 1px 선 | |

## 해요 / 하지 마요

```do 거리와 집을 이름 옆에
<div style="display:flex;gap:8px;align-items:center"><b>김하늘</b><span class="md-badge md-badge--brand">같은 아파트</span><span class="md-tags"><span>120m</span></span></div>
```

```dont 별점만 크게 앞세우지 않아요
<div style="display:flex;gap:8px;align-items:center"><b style="font-size:20px">4.9</b><b>김하늘</b></div>
```

## 가져다 쓰기

**캔버스(웹):** `xm-row` 안에 `xm-av`(프로필 링크)와 `x-pick`(고르기 버튼, `aria-pressed`), `x-pick__price`, `x-pick__tick`.

**앱(React Native):** 아직 없어요.

**맞출 것:** `x-pick__tick`은 Tick과 다른 스타일(2px 테두리)이에요. 6단계에서 `r-tick`으로 합쳐요.

## 쓰인 화면

- 시터 고르기(`Matching`)

## 바뀐 기록

- 2027-01-02 · 사전에 처음 씀
