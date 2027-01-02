# SearchBar

검색어를 쓰는 칸이에요. 캔버스에는 아직 없고, 동네 이야기와 시터 찾기에 쓸 예정이에요.

> **이 문서를 읽고 나면**
> - 검색 칸의 모양과 지우기, 취소를 알 수 있어요.

```preview
<div style="display:flex;align-items:center;gap:8px;height:44px;padding:0 12px;border-radius:12px;background:var(--bg-neutral-weak);color:var(--fg-neutral-subtle);font:400 16px/24px var(--font-sans)">{{icon:search}}동네 이야기에서 찾기</div>
```

## 언제 쓰나, 언제 안 쓰나

| 이럴 때 써요 | 이럴 때는 다른 부품을 써요 |
|---|---|
| 글이나 사람이 많아 찾아야 할 때 | 몇 개 안 되는 것 걸러 보기 → [Chip](chip.html) |

## 구조

1. 칸: 알약에 가까운 둥근 네모
2. 돋보기 아이콘
3. 글자
4. 지우기(쓰는 중), 취소(오른쪽 바깥, 검색 화면에서)

## 속성

| 속성 | 값 |
|---|---|
| 자리 | 위 바 아래, 또는 검색 화면의 위 바 자리 |
| 최근 검색 | 비어 있을 때 칸 아래 목록으로 |

## 상태

| 상태 | 모습 |
|---|---|
| 기본 | `bg-neutral-weak`, 안내 `fg-placeholder` |
| 쓰는 중 | 글자 `fg-neutral`, 오른쪽 x 지우기 |

## 치수

| 자리 | 값 | 토큰 |
|---|---|---|
| 높이 | 44px | `touch-min` |
| 모서리 | 12px | `r3` |
| 안쪽 | 12px | `x3` |
| 아이콘 | 20px, 글자와 8px | `icon-small` |

## 해요 / 하지 마요

```do 어디에서 찾는지 말해요
<div style="height:44px;display:flex;align-items:center;padding:0 12px;border-radius:12px;background:var(--bg-neutral-weak);color:var(--fg-placeholder)">동네 이야기에서 찾기</div>
```

```dont "검색"만으로는 무엇을 찾는지 모호해요
<div style="height:44px;display:flex;align-items:center;padding:0 12px;border-radius:12px;background:var(--bg-neutral-weak);color:var(--fg-placeholder)">검색어를 입력하세요</div>
```

## 가져다 쓰기

아직 캔버스와 앱 모두 없어요. 돋보기 아이콘은 `search`(2027-01-02 아이콘 폴더에 더함)를 써요.

## 쓰인 화면

- 없음(동네 이야기 `Community`의 위 바 돋보기가 이 칸을 열 예정)

## 바뀐 기록

- 2027-01-02 · 사전에 처음 씀
