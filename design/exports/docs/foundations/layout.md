# 레이아웃

> **이 문서를 읽고 나면**
> - 화면 한 장이 어떤 영역으로 나뉘는지 알 수 있어요.
> - 왼쪽 선, 안전 영역, 화면 끝까지 닿는 것의 규칙을 알 수 있어요.

## 원칙

- **왼쪽 선은 하나예요.** 제목, 본문, 목록 글자, 입력창, 버튼이 모두 왼쪽 20px(`gutter`)에서 시작해요. 줄이 맞으면 화면이 정돈돼 보이고, 어긋나면 어딘가 어색해 보여요.
- 화면 끝까지 닿는 것은 **사진 가로 띠**와 **구분 띠**(`bg-layer-basement` 8px)뿐이에요.
- 기준 화면 폭은 390px(iPhone 14, 15)이에요. 작은 화면(375px)과 큰 화면(430px)에서도 좌우 여백은 20px 그대로이고, 내용 폭이 늘거나 줄어요.

## 화면의 세 영역

| 영역 | 높이 | 들어가는 것 |
|---|---|---|
| 위 바(TopNav) | 56px(`top-navigation`) + 위 안전 영역 | 뒤로 가기, 제목, 오른쪽 버튼. 탭 첫 화면은 로고와 동네 이름 |
| 본문 | 나머지 | 화면 제목 묶음, 내용. 스크롤돼요 |
| 아래 칸 | 버튼 칸(BottomCTA) 또는 아래 탭(BottomNav 56px) | 그 화면의 가장 중요한 행동, 또는 탭 다섯 개 |

```preview
<div style="width:280px;margin:0 auto;border-radius:24px;box-shadow:inset 0 0 0 1px var(--stroke-neutral-weak);overflow:hidden;font:500 12px/16px var(--font-sans);color:var(--fg-neutral-muted)">
  <div style="height:20px;background:var(--bg-layer-basement);display:flex;align-items:center;justify-content:center">위 안전 영역</div>
  <div style="height:44px;display:flex;align-items:center;padding:0 16px;box-shadow:inset 0 -1px 0 var(--stroke-neutral-subtle)">위 바 56px</div>
  <div style="height:180px;padding:12px 16px;display:grid;align-content:start;gap:8px;background:repeating-linear-gradient(90deg,var(--bg-informative-weak) 0 16px,transparent 16px calc(100% - 16px),var(--bg-informative-weak) calc(100% - 16px))"><b style="font:700 16px/22px var(--font-sans);color:var(--fg-neutral)">화면 제목</b><span>본문(스크롤)</span><span style="color:var(--fg-informative)">좌우 gutter 20px</span></div>
  <div style="padding:12px 16px 8px"><div class="r-btn r-btn--brand" style="height:40px;font-size:14px">가장 중요한 행동</div></div>
  <div style="height:20px;background:var(--bg-layer-basement);display:flex;align-items:center;justify-content:center">아래 안전 영역</div>
</div>
```

## 안전 영역

- 위 안전 영역(상태 표시줄, 카메라)과 아래 안전 영역(홈 막대)에는 누를 것을 두지 않아요.
- 아래 버튼 칸의 아래 여백은 **안전 영역 + 12px**, 안전 영역이 없는 기기는 20px이에요.
- 지도, 사진처럼 화면을 꽉 채우는 것은 안전 영역 뒤까지 그려도 돼요. 그 위의 버튼만 안전 영역 안에 둬요.

## 가로 띠

사진이나 강아지를 가로로 넘겨 보는 띠는 화면 끝까지 닿아요. 첫 칸은 왼쪽 20px 선에서 시작하고, 끝 칸 뒤에도 20px을 남겨요. 그래서 넘기기 전에도 왼쪽 선이 맞아요.

## 점검할 것

- [ ] 글자와 버튼의 왼쪽 끝이 모두 20px 선에 있어요
- [ ] 누를 것이 안전 영역 안에 있어요
- [ ] 375px 화면에서 버튼 글자가 잘리지 않아요
