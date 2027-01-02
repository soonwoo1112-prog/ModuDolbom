# Tabs

한 화면 안에서 내용을 바꾸는 탭이에요. 밑줄 탭과 알약 탭 두 가지예요.

> **이 문서를 읽고 나면**
> - 밑줄 탭과 알약 탭을 언제 쓰는지 알 수 있어요.

```preview
<div style="display:grid;gap:24px">
  <div class="pf-tabs" role="tablist" style="position:static;margin:0 -20px">
    <button type="button" role="tab" aria-selected="true" data-pick="pf">정보</button>
    <button type="button" role="tab" aria-selected="false" data-pick="pf">산책 기록</button>
    <button type="button" role="tab" aria-selected="false" data-pick="pf">가격</button>
  </div>
  <div class="md-seg" role="tablist">
    <button type="button" role="tab" aria-pressed="true" data-pick="feed">산책 피드</button>
    <button type="button" role="tab" aria-pressed="false" data-pick="feed">동네 이야기</button>
  </div>
</div>
```

## 언제 쓰나, 언제 안 쓰나

| 이럴 때 써요 | 이럴 때는 다른 부품을 써요 |
|---|---|
| 한 대상의 여러 면(프로필의 정보, 산책 기록, 가격) → 밑줄 탭 | 앱의 큰 갈래 → [BottomNav](bottom-nav.html) |
| 같은 자리의 두 보기(산책 피드 / 동네 이야기) → 알약 탭 | 목록 걸러 보기 → [Chip](chip.html) |
| | 질문의 답 → [Segmented](segmented.html) |

## 구조

| 종류 | 모습 |
|---|---|
| 밑줄 탭 | 화면 폭을 같게 나눈 글자, 고른 탭 아래 2px 검은 줄 |
| 알약 탭 | 회색 알약 안 칸 2~3개, 고른 칸이 흰 알약으로 떠요 |

## 속성

| 속성 | 값 |
|---|---|
| 탭 수 | 밑줄 2~4, 알약 2~3 |
| 붙음 | 밑줄 탭은 스크롤할 때 위에 붙어요 |
| 아이콘 | 밑줄 탭에 18px 아이콘을 붙일 수 있어요(선택) |

## 상태

| 상태 | 밑줄 탭 | 알약 탭 |
|---|---|---|
| 고름 | `fg-neutral` 700 + 아래 2px `fg-neutral` | 흰 알약, `fg-neutral` 700, `shadow-floating` |
| 나머지 | `fg-neutral-subtle` 500 | `fg-neutral-subtle` 500 |

## 치수

| 자리 | 밑줄 탭 | 알약 탭 |
|---|---|---|
| 높이 | 46px(누르는 영역 44px 이상) | 바탕 42px, 칸 34px |
| 글자 | 16/24 | 14/20 |
| 아래 경계 | 1px `stroke-neutral-subtle` | 없음 |
| 바탕 | `bg-layer-default` | `bg-neutral-weak`, 안쪽 4px |

## 해요 / 하지 마요

```do 고른 탭은 굵게 + 검은 밑줄
<div class="pf-tabs" style="position:static;margin:0 -20px"><button type="button" aria-selected="true">정보</button><button type="button" aria-selected="false">산책 기록</button></div>
```

```dont 고른 탭을 초록 밑줄로 칠하지 않아요
<div class="pf-tabs" style="position:static;margin:0 -20px"><button type="button" style="color:var(--fg-brand);font-weight:700;box-shadow:inset 0 -2px 0 var(--bg-brand-solid)">정보</button><button type="button">산책 기록</button></div>
```

## 가져다 쓰기

**캔버스(웹):** 밑줄 탭 `pf-tabs`(`aria-selected`), 알약 탭 `md-seg`(`aria-pressed`).

**앱(React Native):** 아직 없어요.

**맞출 것:** 알약 탭의 칸 높이 34px은 누르는 영역 44px보다 작아요. 6단계에서 누르는 영역을 넓혀요.

## 쓰인 화면

- 시터 프로필(`SitterProfile`), 강아지 프로필(`DogProfile`), 소셜(`SocialFeed`, `Community`)

## 바뀐 기록

- 2027-01-02 · 사전에 처음 씀
