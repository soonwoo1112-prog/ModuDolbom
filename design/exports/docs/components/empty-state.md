# EmptyState

아직 아무것도 없을 때 보여 주는 칸이에요. 왜 비었는지와 할 수 있는 일 하나를 말해요.

> **이 문서를 읽고 나면**
> - 빈 화면에 무엇을, 어떤 순서로 넣는지 알 수 있어요.

```preview
<div class="md-result"><span style="display:grid;place-items:center;width:56px;height:56px;border-radius:9999px;background:var(--bg-neutral-weak);color:var(--fg-neutral-muted)">{{icon:calendar}}</span><b style="font:700 17px/24px var(--font-sans);margin-top:8px">아직 확정된 산책이 없어요</b><p>산책을 부탁하면 확정된 날이 캘린더에 표시돼요</p><button class="md-btn md-pressable" type="button">산책 부탁하기</button></div>
```

## 언제 쓰나, 언제 안 쓰나

| 이럴 때 써요 | 이럴 때는 다른 부품을 써요 |
|---|---|
| 목록이나 칸에 아직 내용이 없을 때 | 불러오지 못했을 때 → [Result](result.html)(다시 하기) |
| | 불러오는 중 → [Skeleton](skeleton.html) |

## 구조

1. 아이콘: 56px 원 안 24px
2. 제목: 한 줄
3. 설명: 한 줄
4. 버튼: 할 수 있는 일 하나(medium neutral)

## 속성

| 속성 | 값 |
|---|---|
| 버튼 | 할 수 있는 일이 있을 때만. 없으면 빼요 |
| 처음 쓰는 사람 | 빈 화면 대신 첫걸음(강아지 등록하기)을 먼저 보여 줘요 |

## 상태

상태가 없어요. 버튼만 누름이 있어요.

## 치수

| 자리 | 값 | 토큰 |
|---|---|---|
| 위아래 | 40px | `x10` |
| 아이콘 원 | 56px `bg-neutral-weak`, 아이콘 24px `fg-neutral-muted` | |
| 원 → 제목 | 16px | `x4` |
| 제목 | 17/24 700 | `card-title` |
| 제목 → 설명 | 4px | `x1` |
| 설명 | 14~16px `fg-neutral-muted`, 30자 안 | |
| 설명 → 버튼 | 24px | `x6` |

## 해요 / 하지 마요

```do 왜 비었는지 + 할 일 하나
<div class="md-result" style="padding:24px 0"><b style="font:700 17px/24px var(--font-sans)">아직 쓴 글이 없어요</b><p>산책한 날 사진을 올려 보세요</p><button class="md-btn md-pressable" type="button">글쓰기</button></div>
```

```dont 일러스트와 느낌표로 꾸미지 않아요
<div class="md-result" style="padding:24px 0"><span style="font-size:40px;line-height:1">🐶</span><b style="font:700 17px/24px var(--font-sans)">텅 비었어요!</b></div>
```

## 가져다 쓰기

**캔버스(웹):** `md-result` 안에 아이콘 원, 제목, `p`, `md-btn`.

**앱(React Native):** 아직 없어요.

## 쓰인 화면

- 캘린더(`GuardianCalendar`), 요청 없음(`SentNone`), 차단한 사람 없음(`Blocked`)

## 바뀐 기록

- 2027-01-02 · 사전에 처음 씀
