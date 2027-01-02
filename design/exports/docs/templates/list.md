# 목록 화면

> **이 문서를 읽고 나면**
> - 같은 모양의 줄이 이어지는 화면을 짤 수 있어요.

채팅 목록, 결제 내역, 알림, 설정처럼 줄이 이어지는 화면이에요.

## 영역

```preview
<div style="width:300px;margin:0 auto;border-radius:28px;box-shadow:inset 0 0 0 1px var(--stroke-neutral-weak);overflow:hidden;font:500 12px/16px var(--font-sans);color:var(--fg-neutral-muted)">
  <div style="display:flex;align-items:center;justify-content:space-between;padding:0 16px; height:20px;background:var(--bg-layer-basement);justify-content:center">위 안전 영역</div>
  <div style="display:flex;align-items:center;justify-content:space-between;padding:0 16px; height:48px;justify-content:center;box-shadow:inset 0 -1px 0 var(--stroke-neutral-subtle)"><b style="color:var(--fg-neutral)">화면 이름</b></div>
  <div style="padding:16px 16px 4px">묶음 제목</div>
  <div style="padding:12px 16px;box-shadow:inset 0 -1px 0 var(--stroke-neutral-subtle)">줄</div>
  <div style="padding:12px 16px;box-shadow:inset 0 -1px 0 var(--stroke-neutral-subtle)">줄</div>
  <div style="padding:12px 16px">줄</div>
  <div style="height:8px;background:var(--bg-layer-basement)"></div>
  <div style="padding:16px 16px 4px">묶음 제목</div>
  <div style="padding:12px 16px">줄</div>
  <div style="height:24px"></div>
  <div style="display:flex;align-items:center;justify-content:space-between;padding:0 16px; height:20px;background:var(--bg-layer-basement);justify-content:center">아래 안전 영역</div>
</div>
```

## 영역마다

| 영역 | 들어가는 것 | 부품 |
|---|---|---|
| 위 바 | 뒤로 가기, 화면 이름 | [TopNav](../components/top-nav.html) |
| 위 요약(선택) | 합계나 요약 한 덩어리(결제 내역의 이번 달 금액) | `figure` 숫자 |
| 걸러 보기(선택) | 칩 한 줄 | [Chip](../components/chip.html) |
| 묶음 | 묶음 제목 + 줄들. 묶음 사이 8px 띠 | [ListHeader](../components/list-header.html), [ListRow](../components/list-row.html), [Divider](../components/divider.html) |

## 여백

| 자리 | 값 | 토큰 |
|---|---|---|
| 줄 좌우 | 20px | `gutter` |
| 줄 위아래 | 16px | `x4` |
| 묶음 제목 | 위 20px, 아래 8px | `x5`, `x2` |
| 묶음 사이 | 8px 띠 | |

## 지킬 것

- 목록에도 불러오기, 빈 화면, 오류 모습을 그려요([상태](../foundations/state.html)).
- 묶는 기준은 사용자가 찾는 순서로(채팅: 예약별, 가까운 날짜부터; 결제: 달별).
- 줄마다 버튼을 두지 않아요. 줄 전체를 누르면 자세히.

## 쓰인 화면


캔버스 화면: `GuardianChatList`, `PayHistory`, `Notifications`, `Settings`
