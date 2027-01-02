# 채팅 화면

> **이 문서를 읽고 나면**
> - 예약 바가 있는 채팅 화면을 짤 수 있어요.

보호자와 시터가 예약 하나를 두고 이야기하는 화면이에요.

## 영역

```preview
<div style="width:300px;margin:0 auto;border-radius:28px;box-shadow:inset 0 0 0 1px var(--stroke-neutral-weak);overflow:hidden;font:500 12px/16px var(--font-sans);color:var(--fg-neutral-muted)">
  <div style="display:flex;align-items:center;justify-content:space-between;padding:0 16px; height:20px;background:var(--bg-layer-basement);justify-content:center">위 안전 영역</div>
  <div style="display:flex;align-items:center;justify-content:space-between;padding:0 16px; height:48px"><span>뒤로</span><b style="color:var(--fg-neutral)">상대 이름</b><span>더보기</span></div>
  <div style="padding:12px 16px;background:var(--bg-layer-basement);box-shadow:inset 0 -1px 0 var(--stroke-neutral-subtle)">예약 바(한 줄 + 알약 버튼 셋)</div>
  <div style="padding:16px;display:grid;gap:8px;height:150px;align-content:end"><span style="justify-self:start;padding:8px 12px;border-radius:12px;background:var(--bg-neutral-weak)">상대 말풍선</span><span style="justify-self:end;padding:8px 12px;border-radius:12px;background:var(--bg-brand-weak)">내 말풍선</span><span style="justify-self:center">시스템 안내</span></div>
  <div style="padding:8px 16px;box-shadow:inset 0 1px 0 var(--stroke-neutral-subtle)"><div style="height:36px;border-radius:9999px;background:var(--bg-neutral-weak);display:flex;align-items:center;padding:0 12px">메시지 입력줄</div></div>
  <div style="display:flex;align-items:center;justify-content:space-between;padding:0 16px; height:20px;background:var(--bg-layer-basement);justify-content:center">아래 안전 영역</div>
</div>
```

## 영역마다

| 영역 | 들어가는 것 | 부품 |
|---|---|---|
| 위 바 | 뒤로 가기, 상대 이름, 더보기(전화, 고객센터, 신고) | [TopNav](../components/top-nav.html), [Menu](../components/menu.html) |
| 예약 바 | 예약 한 줄 + 확정 / 수정 / 정보 | [ChatBar](../components/chat-bar.html) |
| 대화 | 상대 말풍선(왼쪽, `bg-neutral-weak`), 내 말풍선(오른쪽, `bg-brand-weak`), 날짜 줄, 시스템 안내(가운데) | |
| 입력줄 | 메시지 칸 + 보내기 | |

## 여백

| 자리 | 값 | 토큰 |
|---|---|---|
| 말풍선 좌우 | 화면에서 16px, 반대쪽은 56px 이상 비움 | |
| 말풍선 안 | 위아래 12px, 좌우 20px. 모서리 16px, 말하는 쪽 아래 모서리만 4px | `x3`, `x5`, `r4` |
| 같은 사람 말풍선 사이 | 4px | `x1` |
| 다른 사람으로 바뀔 때 | 16px | `x4` |

## 지킬 것

- 확정, 수정 요청, 확정 만료 같은 일은 시스템 안내로 대화 안에 남겨요("오후 6:05까지 확정하지 않으면 시터님의 확정이 풀려요").
- 공동현관 비밀번호는 확정된 시터에게, 산책 당일에만 보여요.
- 전화는 안심번호로만(더보기 안).
- 내 말풍선의 옅은 초록(`bg-brand-weak`)은 [초록 쓰는 법](../foundations/color-brand.html)의 목록에 아직 없어요. 중립으로 바꿀지 예외로 둘지 정해야 해요.

## 쓰인 화면


캔버스 화면: `Chat`, `SitterChat`, `ChatInfo`, `ChatEdit`
