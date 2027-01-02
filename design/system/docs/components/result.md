# Result

일이 끝났거나, 안 됐을 때 보여 주는 칸과 화면이에요.

> **이 문서를 읽고 나면**
> - 완료 화면과 오류 칸을 같은 틀로 만들 수 있어요.

```preview
<div style="display:grid;gap:24px">
  <div class="md-result" style="padding:24px 0"><span style="display:grid;place-items:center;width:56px;height:56px;border-radius:9999px;background:var(--bg-neutral-weak);color:var(--fg-neutral-muted)">{{icon:alert}}</span><b style="font:700 17px/24px var(--font-sans);margin-top:8px">시터 목록을 불러오지 못했어요</b><p>인터넷 연결을 확인하고 다시 시도해 주세요</p><button class="md-btn md-pressable" type="button">다시 시도</button></div>
</div>
```

## 언제 쓰나, 언제 안 쓰나

| 이럴 때 써요 | 이럴 때는 다른 부품을 써요 |
|---|---|
| 불러오지 못함, 보내지 못함 → 오류 칸 | 아직 없음 → [EmptyState](empty-state.html) |
| 큰 일을 마침(요청 보냄, 가입 심사 중) → 완료 화면 | 작은 일을 마침 → [Snackbar](snackbar.html) |

## 구조

| 종류 | 구성 |
|---|---|
| 오류 칸 | 아이콘 원 → 제목(무엇이 안 됐나) → 설명(어떻게 하면 되나) → "다시 시도" |
| 완료 화면 | 큰 제목(`screen-title`) → 설명 → 다음 일(목록이나 카드) → 아래 [BottomCTA](bottom-cta.html) |

## 속성

| 속성 | 값 |
|---|---|
| 완료 화면의 주 버튼 | 다음에 할 일: 답장이 오래 걸리면 "홈으로 가기" |
| 완료 표시 | 웃는 길을 따라 체크가 한 번 그려져요 |

## 상태

"다시 시도"를 누르면 그 자리가 [Skeleton](skeleton.html)으로 바뀌어요.

## 치수

[EmptyState](empty-state.html)와 같아요. 완료 화면은 질문 화면의 제목 묶음 치수(위 바 아래 12px, 제목과 설명 8px, 묶음 뒤 32px)를 따라요.

## 해요 / 하지 마요

```do 무엇이 안 됐는지와 할 일
<div class="md-result" style="padding:24px 0"><b style="font:700 17px/24px var(--font-sans)">사진을 올리지 못했어요</b><p>사진 크기를 줄여서 다시 올려 주세요</p><button class="md-btn md-pressable" type="button">다시 올리기</button></div>
```

```dont 서버 문구를 그대로 보여 주지 않아요
<div class="md-result" style="padding:24px 0"><b style="font:700 17px/24px var(--font-sans)">Error 500</b><p>Internal Server Error</p></div>
```

## 가져다 쓰기

**캔버스(웹):** 오류 칸은 `md-result`. 완료 화면은 `RequestDone`, `SitterPending` 보드를 보세요.

**앱(React Native):** 아직 없어요.

## 쓰인 화면

- 요청을 보냈어요(`RequestDone`), 가입 심사 중(`SitterPending`), 목록 오류(`ListStates` 미리보기)

## 바뀐 기록

- 2027-01-02 · 사전에 처음 씀
