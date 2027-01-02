# Notice

화면 안의 안내 상자예요. 보험, 주의, 오류처럼 꼭 읽어야 할 한두 줄을 담아요.

> **이 문서를 읽고 나면**
> - 안내 상자의 종류와 색을 뜻에 맞게 고를 수 있어요.

```preview
<div style="display:grid;gap:8px">
  <div class="md-callout">{{icon:alert}}<span>앱에서 예약한 산책만 보험으로 보장돼요</span></div>
  <div class="md-callout md-callout--warning">{{icon:alert}}<span>산책 2시간 전부터는 취소 수수료가 있어요</span></div>
  <div class="md-callout md-callout--critical">{{icon:alert}}<span>결제하지 못했어요. 카드를 확인해 주세요</span></div>
</div>
```

## 언제 쓰나, 언제 안 쓰나

| 이럴 때 써요 | 이럴 때는 다른 부품을 써요 |
|---|---|
| 그 화면에서 꼭 읽어야 할 한두 줄 | 잠깐 알리기 → Snackbar |
| 규칙과 제한의 이유 | 입력 칸의 오류 → [TextField](text-field.html) 아래 문장 |
| | 되돌릴 수 없는 일 확인 → [Dialog](dialog.html) |

## 구조

1. 상자: 둥근 네모
2. 아이콘: 왼쪽
3. 글: 한두 줄, 굵은 말 하나까지

## 속성

| 종류 | 바탕 / 아이콘 |
|---|---|
| 안내 | `bg-informative-weak` / `fg-informative` |
| 주의 | `bg-warning-weak` / `fg-warning` |
| 오류 | `bg-critical-weak` / `fg-critical` |
| 일반 | `bg-layer-basement` / `fg-neutral-muted` |

## 상태

상태가 없어요. 닫기 버튼은 두지 않아요(읽어야 하는 것이라서).

## 치수

| 자리 | 값 | 토큰 |
|---|---|---|
| 안쪽 | 12px 16px | `x3`, `x4` |
| 모서리 | 12px | `r3` |
| 아이콘 | 18px, 글과 8px | |
| 글자 | 14/20 | |

## 해요 / 하지 마요

```do 색과 아이콘, 글이 같은 뜻
<div class="md-callout md-callout--warning">{{icon:alert}}<span>산책 2시간 전부터는 취소 수수료가 있어요</span></div>
```

```dont 왼쪽 색 띠 카드는 쓰지 않아요
<div style="padding:12px 16px;border-left:4px solid var(--fg-warning);background:var(--bg-warning-weak);border-radius:4px;font:400 14px/20px var(--font-sans)">산책 2시간 전부터는 취소 수수료가 있어요</div>
```

## 가져다 쓰기

**캔버스(웹):** `md-callout` + `--warning`, `--critical`.

**앱(React Native):** 아직 없어요.

**맞출 것:** `components.md`의 Notice(안쪽 20px, `r4`, 제목과 본문)와 캔버스 `md-callout`(12px 16px, `r3`, 한 줄) 모양이 달라요. 한 줄 안내는 `md-callout`, 제목이 있는 큰 안내는 `components.md` 모양으로 나눠 쓰고, 6단계에서 이름을 나눠요.

## 쓰인 화면

- 채팅 예약 정보(`Chat`), 예약 취소(`CancelBooking`), 결제 수단(`PayMethods`)

## 바뀐 기록

- 2027-01-02 · 사전에 처음 씀
