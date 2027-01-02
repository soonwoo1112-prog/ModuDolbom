# 질문 화면

> **이 문서를 읽고 나면**
> - 한 화면에 한 질문을 묻는 화면을 짤 수 있어요.

역할 고르기, 강아지 등록, 산책 길이처럼 사용자에게 하나를 묻는 화면이에요.

## 영역

```preview
<div style="width:300px;margin:0 auto;border-radius:28px;box-shadow:inset 0 0 0 1px var(--stroke-neutral-weak);overflow:hidden;font:500 12px/16px var(--font-sans);color:var(--fg-neutral-muted)">
  <div style="display:flex;align-items:center;justify-content:space-between;padding:0 16px; height:20px;background:var(--bg-layer-basement);justify-content:center">위 안전 영역</div>
  <div style="display:flex;align-items:center;justify-content:space-between;padding:0 16px; height:48px"><span>뒤로</span><span>1/2</span></div>
  <div style="padding:8px 16px;display:grid;gap:6px"><b style="font:700 20px/28px var(--font-sans);color:var(--fg-neutral)">화면 제목(질문)</b><span>설명 한 줄</span></div>
  <div style="padding:20px 16px;display:grid;gap:8px"><div style="height:56px;border-radius:12px;box-shadow:inset 0 0 0 1px var(--stroke-neutral-weak);display:grid;place-items:center">선택지</div><div style="height:56px;border-radius:12px;box-shadow:inset 0 0 0 1px var(--stroke-neutral-weak);display:grid;place-items:center">선택지</div><div style="height:40px"></div></div>
  <div style="padding:8px 16px 8px"><div style="height:44px;border-radius:12px;background:var(--bg-neutral-weak);display:grid;place-items:center">아래 버튼 칸</div></div>
  <div style="display:flex;align-items:center;justify-content:space-between;padding:0 16px; height:20px;background:var(--bg-layer-basement);justify-content:center">아래 안전 영역</div>
</div>
```

## 영역마다

| 영역 | 들어가는 것 | 부품 |
|---|---|---|
| 위 바 | 뒤로 가기, 오른쪽 단계("1/2"). 제목은 두지 않아요 | [TopNav](../components/top-nav.html) |
| 제목 묶음 | 질문 `screen-title` + 설명 | |
| 답 | 선택지나 입력칸 | [ChoiceCard](../components/choice-card.html), [OptionRow](../components/option-row.html), [Segmented](../components/segmented.html), [TextField](../components/text-field.html) |
| 아래 버튼 칸 | 고르기 전엔 안내 칸, 고른 뒤엔 답을 담은 초록 버튼 | [BottomCTA](../components/bottom-cta.html) |

## 여백

| 자리 | 값 | 토큰 |
|---|---|---|
| 위 바 → 제목 | 12px | `x3` |
| 제목 → 설명 | 8px | `stack-title` |
| 설명 → 답 | 32px | `stack-section` |
| 선택지 사이 | 카드 12px, 줄 8px | `x3`, `x2` |
| 입력칸 사이 | 24px | `x6` |

## 지킬 것

- 질문은 하나. 두 가지를 묻고 싶으면 [한 단계씩 묻기](../patterns/ask-step.html).
- 고르면 바로 넘어가는 질문(길이)은 아래 버튼 칸을 두지 않아요.
- 제목은 두 줄까지, 마침표 없이.

## 쓰인 화면


캔버스 화면: `RRole`, `RDogNew`, `RHomeLength`, `RLoginEmail`
