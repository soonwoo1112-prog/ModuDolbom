# 상세 화면

> **이 문서를 읽고 나면**
> - 강아지나 시터 한 명을 깊이 보여 주는 화면을 짤 수 있어요.

강아지 프로필, 시터 프로필처럼 한 대상의 여러 면을 보여 주는 화면이에요.

## 영역

```preview
<div style="width:300px;margin:0 auto;border-radius:28px;box-shadow:inset 0 0 0 1px var(--stroke-neutral-weak);overflow:hidden;font:500 12px/16px var(--font-sans);color:var(--fg-neutral-muted)">
  <div style="position:relative;height:120px;background:var(--bg-neutral-weak);display:grid;place-items:center">커버 사진<span style="position:absolute;left:12px;top:12px">뒤로</span></div>
  <div style="padding:0 16px 12px;display:grid;gap:6px"><span style="width:64px;height:64px;margin-top:-32px;border-radius:9999px;background:var(--bg-layer-default);box-shadow:inset 0 0 0 2px var(--stroke-neutral-weak)"></span><b style="font:700 18px/24px var(--font-sans);color:var(--fg-neutral)">이름</b><span>한 줄 소개 · 믿음 근거</span></div>
  <div style="display:flex;align-items:center;justify-content:space-between;padding:0 16px; height:40px;box-shadow:inset 0 -1px 0 var(--stroke-neutral-subtle)"><b style="color:var(--fg-neutral)">정보</b><span>산책 기록</span><span>가격</span></div>
  <div style="padding:16px;height:120px">탭 내용</div>
  <div style="padding:8px 16px 8px"><div style="height:44px;border-radius:12px;background:var(--bg-neutral-weak);display:grid;place-items:center">아래 버튼 칸(시터 프로필)</div></div>
  <div style="display:flex;align-items:center;justify-content:space-between;padding:0 16px; height:20px;background:var(--bg-layer-basement);justify-content:center">아래 안전 영역</div>
</div>
```

## 영역마다

| 영역 | 들어가는 것 | 부품 |
|---|---|---|
| 머리 | 커버 사진(선택), 얼굴 사진, 이름, 한 줄 소개, 믿음 근거(같은 아파트, 거리, 인증) | [DogPhoto](../components/dog-photo.html), [PersonAvatar](../components/person-avatar.html), [Badge](../components/badge.html) |
| 숫자(선택) | 별점, 후기 수, 반복 고객 수 | `figure` 작은 숫자 |
| 탭 | 정보 / 산책 기록 / 가격 | [Tabs](../components/tabs.html) 밑줄 |
| 아래 버튼 칸(선택) | 시터 프로필: "이 시터 선택하기" | [BottomCTA](../components/bottom-cta.html) |

## 여백

| 자리 | 값 | 토큰 |
|---|---|---|
| 좌우 | 20px | `gutter` |
| 얼굴 사진 | 커버에 반쯤 걸쳐요 | |
| 머리 → 탭 | 20px | `x5` |
| 탭 안 묶음 사이 | 32px | `stack-section` |

## 지킬 것

- 강아지 프로필은 강아지가 주인공, 시터 프로필은 믿음의 근거가 이름 바로 옆.
- 시터 프로필 맨 위 사진에는 "김하늘 시터가 산책하며 찍은 사진" 같은 라벨(주인공이 헷갈리지 않게).
- 내 프로필이면 아래 버튼 대신 "프로필 꾸미기".

## 쓰인 화면


캔버스 화면: `DogProfile`, `SitterProfile`, `SitterProfileSelf`
