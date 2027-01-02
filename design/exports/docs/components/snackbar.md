# Snackbar

화면 아래에 잠깐 나타나는 결과 안내예요. 되돌릴 수 있는 일은 여기서 "되돌리기"를 줘요.

> **이 문서를 읽고 나면**
> - 잠깐 알리기와 되돌리기를 Snackbar로 할 수 있어요.

```preview
<div style="display:grid;gap:8px">
  <div class="md-snackbar" role="status"><span>차단을 해제했어요</span><button type="button">되돌리기</button></div>
  <div class="md-snackbar" role="status"><span>저장했어요</span></div>
</div>
```

## 언제 쓰나, 언제 안 쓰나

| 이럴 때 써요 | 이럴 때는 다른 부품을 써요 |
|---|---|
| 방금 한 일의 결과(저장했어요, 보냈어요) | 꼭 읽어야 하는 안내 → [Notice](notice.html) |
| 되돌릴 수 있는 일(삭제, 해제) | 되돌릴 수 없는 일 → [Dialog](dialog.html)로 먼저 물어요 |
| | 큰 결과 화면(요청 보냄) → [Result](result.html) |

## 구조

1. 칸: 검은 둥근 네모
2. 글: 한 줄
3. 행동(선택): "되돌리기" 하나

## 속성

| 속성 | 값 |
|---|---|
| 시간 | 4초 뒤 사라져요. 행동이 있으면 6초 |
| 자리 | 화면 아래, 버튼 칸이나 탭 바 위 12px |
| 개수 | 한 번에 하나. 새 것이 오면 바꿔요 |

## 상태

나타남과 사라짐뿐이에요. 행동 글자는 누름에 `bg-transparent-pressed`.

## 치수

| 자리 | 값 | 토큰 |
|---|---|---|
| 최소 높이 | 44px | `touch-min` |
| 안쪽 | 12px, 왼쪽 16px | `x3`, `x4` |
| 모서리 | 8px | `r2` |
| 바탕 | `bg-neutral-solid` / `fg-on-neutral-solid` | |
| 좌우 | 화면에서 20px | `gutter` |
| 행동 글자 | 14/20 700, 밑줄 | |

## 해요 / 하지 마요

```do 한 일을 짧게, 되돌리기는 하나
<div class="md-snackbar"><span>사진을 지웠어요</span><button type="button">되돌리기</button></div>
```

```dont 긴 안내나 오류 해결법을 넣지 않아요
<div class="md-snackbar"><span>네트워크 오류가 발생했습니다. 잠시 후 다시 시도하시거나 고객센터에 문의해 주세요.</span><button type="button">확인</button></div>
```

## 가져다 쓰기

**캔버스(웹):** `<div class="md-snackbar" role="status"><span>…</span><button type="button">되돌리기</button></div>`. 들어올 때 280ms(`ease-out-expo`)로 올라와요.

**앱(React Native):** 아직 없어요.

## 쓰인 화면

- 차단한 사람(`Blocked`), 산책 기록 쓰기(`WalkLogWrite`)

## 바뀐 기록

- 2027-01-02 · 사전에 처음 씀
