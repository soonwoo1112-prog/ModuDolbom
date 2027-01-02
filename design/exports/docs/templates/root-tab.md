# 루트 탭 화면

> **이 문서를 읽고 나면**
> - 아래 탭 다섯 개의 첫 화면을 같은 뼈대로 짤 수 있어요.

예약, 오늘, 채팅, 소셜, 캘린더, 더보기처럼 아래 탭을 누르면 처음 보이는 화면이에요.

## 영역

```preview
<div style="width:300px;margin:0 auto;border-radius:28px;box-shadow:inset 0 0 0 1px var(--stroke-neutral-weak);overflow:hidden;font:500 12px/16px var(--font-sans);color:var(--fg-neutral-muted)">
  <div style="display:flex;align-items:center;justify-content:space-between;padding:0 16px; height:20px;background:var(--bg-layer-basement);justify-content:center">위 안전 영역</div>
  <div style="display:flex;align-items:center;justify-content:space-between;padding:0 16px; height:48px"><b style="color:var(--fg-neutral)">로고 + 동네 이름</b><span>알림</span></div>
  <div style="padding:8px 16px 16px;display:grid;gap:8px"><b style="font:700 18px/24px var(--font-sans);color:var(--fg-neutral)">화면 제목(예약만)</b><div style="height:64px;border-radius:12px;background:var(--bg-neutral-weak);display:grid;place-items:center">첫 할 일</div><div style="height:8px;margin:0 -16px;background:var(--bg-layer-basement)"></div><div style="height:72px;border-radius:12px;background:var(--bg-neutral-weak);display:grid;place-items:center">내 소식, 동네 소식</div></div>
  <div style="display:flex;align-items:center;justify-content:space-between;padding:0 16px; height:48px;box-shadow:inset 0 1px 0 var(--stroke-neutral-subtle)"><span>예약</span><span>채팅</span><span>소셜</span><span>캘린더</span><span>더보기</span></div>
  <div style="display:flex;align-items:center;justify-content:space-between;padding:0 16px; height:20px;background:var(--bg-layer-basement);justify-content:center">아래 안전 영역</div>
</div>
```

## 영역마다

| 영역 | 들어가는 것 | 부품 |
|---|---|---|
| 위 바 | 예약, 오늘은 로고 + 동네 이름과 알림. 나머지 탭은 탭 이름(왼쪽, 20/28 700) | [TopNav](../components/top-nav.html) home |
| 첫 할 일 | 그 탭에서 가장 먼저 할 일(예약: "누구를 산책시킬까요?" + 강아지 칸) | [DogTile](../components/dog-tile.html), [RequestCard](../components/request-card.html) |
| 소식 | 내 예약과 요청, 동네 소식. 묶음 사이 8px 띠 | [ListRow](../components/list-row.html), [SocialPost](../components/social-post.html) |
| 아래 탭 | 다섯 개, 지금 탭은 검정 굵게 | [BottomNav](../components/bottom-nav.html) |

## 여백

| 자리 | 값 | 토큰 |
|---|---|---|
| 좌우 | 20px | `gutter` |
| 위 바 → 첫 내용 | 12px | `x3` |
| 묶음 사이 | 8px 띠 또는 32px | `stack-section` |
| 마지막 내용 → 아래 탭 | 24px | `x6` |

## 지킬 것

- 루트 탭 화면에는 [BottomCTA](../components/bottom-cta.html)를 두지 않아요. 큰 행동은 첫 할 일 안에.
- 초록 버튼은 첫 할 일 하나(오늘 탭: "산책 시작").
- 글쓰기처럼 늘 닿아야 하는 것만 [FloatingButton](../components/floating-button.html).

## 쓰인 화면


캔버스 화면: `RHome`, `SitterToday`, `RSocial`, `GuardianCalendar`, `GuardianMore`
