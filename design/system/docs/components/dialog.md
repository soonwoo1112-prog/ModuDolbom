# Dialog

화면 가운데 뜨는 확인 창이에요. 되돌릴 수 없는 일을 하기 전에 한 번 더 물어요.

> **이 문서를 읽고 나면**
> - 확인 창이 필요한 순간과 필요 없는 순간을 알 수 있어요.
> - 제목, 설명, 두 버튼을 바르게 쓸 수 있어요.

```preview
<div style="position:relative;height:360px;margin:-24px -20px;overflow:hidden;background:var(--bg-layer-default)">
  <div style="padding:20px"><h2 class="r-title">요청 현황</h2><button class="r-btn r-btn--ghost r-btn--md" type="button" style="margin-top:16px" data-open="#dlg">요청 모두 취소하기</button></div>
  <div class="md-overlay" id="dlg" data-layer hidden style="justify-content:center;padding:24px">
    <div role="alertdialog" aria-modal="true" aria-labelledby="d-t" aria-describedby="d-b" style="background:var(--bg-layer-floating);border-radius:16px;padding:24px 20px 16px;display:flex;flex-direction:column;gap:8px;box-shadow:var(--shadow-floating)">
      <h2 id="d-t" style="margin:0;font:700 20px/28px var(--font-sans);letter-spacing:-0.3px">요청을 모두 취소할까요</h2>
      <p id="d-b" style="margin:0;font:400 16px/24px var(--font-sans);color:var(--fg-neutral-muted)">박서연, 정민준 시터에게 보낸 요청이 닫혀요. 대화 중인 내용도 더 이어갈 수 없어요.</p>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:16px"><button class="md-btn md-pressable" type="button" data-close>닫기</button><button class="md-btn md-btn--critical md-pressable" type="button" data-close>요청 취소하기</button></div>
    </div>
  </div>
</div>
```

## 언제 쓰나, 언제 안 쓰나

| 이럴 때 써요 | 이럴 때는 다른 것을 써요 |
|---|---|
| 되돌릴 수 없는 일(예약 취소, 요청 모두 취소, 탈퇴, 차단) | 되돌릴 수 있는 일(삭제 후 되돌리기) → Snackbar의 "되돌리기" |
| 돈이 걸린 확정(취소 수수료가 생길 때) | 고르기나 메뉴 → [BottomSheet](bottom-sheet.html) |
| | 단순 안내("저장했어요") → Snackbar |

확인 창이 자주 뜨면 사용자는 읽지 않고 누르게 돼요. **정말 되돌릴 수 없을 때만** 써요.

## 구조

1. 막(Overlay): 뒤 화면을 `bg-overlay`로 덮어요. 눌러도 닫히지 않아요
2. 창(Container): 화면 가운데, 좌우 24px 띄움
3. 제목: 묻는 말
4. 설명: 그러면 무엇이 일어나는지
5. 버튼 둘: 왼쪽 닫기(neutral), 오른쪽 실행(critical 또는 brand)

## 속성

### 실행 버튼의 종류

| 일 | 오른쪽 버튼 |
|---|---|
| 위험한 일(취소, 삭제, 탈퇴, 차단) | critical |
| 돈이 걸린 확정(결제하고 확정하기) | brand |

### 버튼 하나

알리기만 하고 고를 것이 없으면 확인 창을 쓰지 않아요. 꼭 필요하면 "확인했어요" 하나를 가로 꽉 채워 둬요.

## 상태

| 상태 | 모습 |
|---|---|
| 열림 | 막이 흐려지고 창이 나타남 |
| 실행 중 | 실행 버튼 로딩, 닫기 비활성 |
| 닫힘 | 버튼을 누르거나 뒤로 가기(닫기와 같아요) |

## 치수

| 자리 | 값 | 토큰 |
|---|---|---|
| 화면 가장자리와 | 24px | `x6` |
| 모서리 | 16px | `r4` |
| 바탕 | | `bg-layer-floating` |
| 그림자 | | `shadow-floating` |
| 안쪽 | 위 24px, 좌우 20px, 아래 16px | `x6`, `x5`, `x4` |
| 제목 | `section-title` 20/28 700 | |
| 제목 → 설명 | 8px | `x2` |
| 설명 | `body` 16/24 `fg-neutral-muted` | |
| 설명 → 버튼 | 24px | |
| 버튼 | medium 40px 둘, 사이 8px | `button-medium` |

## 움직임과 피드백

- 막은 흐려지며, 창은 제자리에서 나타나요(`duration-enter` 280ms). 크기를 키우며 튀어나오지 않아요.
- 위험한 일을 마치면 결과를 Snackbar로 알려요.

## 문구

- 제목은 묻는 말, 마침표나 물음표 없이: "요청을 모두 취소할까요".
- 설명은 그 결과: "박서연, 정민준 시터에게 보낸 요청이 닫혀요".
- 실행 버튼은 제목의 동사를 그대로: "요청 취소하기". "확인", "예"는 쓰지 않아요.
- 닫기 버튼은 "닫기". "아니요", "취소"는 헷갈려서 쓰지 않아요(취소하는 창에서 "취소"가 두 뜻이 돼요).

## 해요 / 하지 마요

```do 실행 버튼이 무엇을 하는지 말해요
<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><button class="md-btn md-pressable" type="button">닫기</button><button class="md-btn md-btn--critical md-pressable" type="button">예약 취소하기</button></div>
```

```dont "취소"와 "확인"은 무엇을 취소하는지 흐려요
<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><button class="md-btn md-pressable" type="button">취소</button><button class="md-btn md-btn--critical md-pressable" type="button">확인</button></div>
```

## 비슷한 것과 비교

[BottomSheet](bottom-sheet.html#비슷한-것과-비교)의 비교를 보세요.

## 접근성

- 창은 `role="alertdialog"`, `aria-modal="true"`, 제목(`aria-labelledby`)과 설명(`aria-describedby`)이 함께 읽혀요.
- 열리면 포커스가 닫기 버튼에 가요(위험한 버튼에 먼저 가지 않게).
- 창 밖으로 포커스가 나가지 않아요.

## 가져다 쓰기

**캔버스(웹)**

```html
<div class="md-overlay" style="justify-content:center;padding:24px">
  <div role="alertdialog" aria-modal="true" aria-labelledby="d-title" aria-describedby="d-body" style="background:var(--bg-layer-floating);border-radius:var(--r4);padding:24px 20px 16px;display:flex;flex-direction:column;gap:8px;box-shadow:var(--shadow-floating)">
    <h2 id="d-title" class="md-section-title">요청을 모두 취소할까요</h2>
    <p id="d-body">…</p>
    <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:16px">
      <button class="md-btn md-pressable" type="button">닫기</button>
      <button class="md-btn md-btn--critical md-pressable" type="button">요청 취소하기</button>
    </div>
  </div>
</div>
```

**앱(React Native):** 아직 없어요. 만들 때 이 장의 치수와 문구 규칙을 써요.

**맞출 것:** 캔버스는 확인 창 모양을 화면마다 직접 적고 있어요(`Sent`, `Settings`). 6단계에서 부품 클래스 하나로 묶어요.

## 쓰인 화면

- 요청 현황(`Sent`), 설정(`Settings`), 예약 취소(`CancelBooking`)

## 바뀐 기록

- 2027-01-02 · 사전에 처음 씀
