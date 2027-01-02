# 완료와 결과 화면

> **이 문서를 읽고 나면**
> - 큰 일을 마친 뒤의 화면을 짤 수 있어요.

요청을 보냈어요, 가입 심사 중이에요, 예약을 취소했어요처럼 흐름 하나가 끝난 화면이에요.

## 영역

```preview
<div style="width:300px;margin:0 auto;border-radius:28px;box-shadow:inset 0 0 0 1px var(--stroke-neutral-weak);overflow:hidden;font:500 12px/16px var(--font-sans);color:var(--fg-neutral-muted)">
  <div style="display:flex;align-items:center;justify-content:space-between;padding:0 16px; height:20px;background:var(--bg-layer-basement);justify-content:center">위 안전 영역</div>
  <div style="height:48px"></div>
  <div style="padding:8px 16px;display:grid;gap:6px"><span style="width:40px;height:40px;border-radius:9999px;background:var(--bg-neutral-weak)"></span><b style="font:700 20px/28px var(--font-sans);color:var(--fg-neutral)">일어난 일</b><span>다음에 무슨 일이 있는지</span></div>
  <div style="padding:20px 16px"><div style="border-radius:12px;background:var(--bg-layer-basement);padding:12px;display:grid;gap:8px"><span>1 다음 일</span><span>2 그다음 일</span></div></div>
  <div style="height:24px"></div>
  <div style="padding:8px 16px;display:grid;gap:6px"><div style="height:44px;border-radius:12px;background:var(--bg-brand-solid);color:#fff;display:grid;place-items:center">주 버튼</div><div style="height:28px;display:grid;place-items:center">두 번째 길</div></div>
  <div style="display:flex;align-items:center;justify-content:space-between;padding:0 16px; height:20px;background:var(--bg-layer-basement);justify-content:center">아래 안전 영역</div>
</div>
```

## 영역마다

| 영역 | 들어가는 것 | 부품 |
|---|---|---|
| 위 바 | 비워요(뒤로 가기 없음. 흐름이 끝났으니 되돌아가지 않아요) | |
| 결과 | 표시(웃는 길을 따라 그려지는 체크, 기다림은 시계) + 제목 + 설명 | [Result](../components/result.html) |
| 다음 일 | 번호 붙은 두세 줄 | [ProgressStepper](../components/progress-stepper.html) 목록 |
| 아래 버튼 칸 | 주 버튼(다음에 할 일) + 두 번째 길 | [BottomCTA](../components/bottom-cta.html) |

## 여백

[질문 화면](question.html)의 제목 묶음 여백과 같아요(위 바 아래 12px, 제목과 설명 8px, 묶음 뒤 32px).

## 지킬 것

- 제목은 일어난 일: "2명에게 요청을 보냈어요".
- 주 버튼은 사용자가 다음에 할 일. 답장이 오래 걸리면 "홈으로 가기", 바로 할 일이 있으면 그 일("산책 받을 시간 정하기").
- 기다려야 하면 기다려도 된다고 말해요: "앱을 닫고 기다려도 괜찮아요".

## 쓰인 화면


캔버스 화면: `RequestDone`, `SitterPending`, `SitterApproved`
