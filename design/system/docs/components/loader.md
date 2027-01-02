# Loader

버튼 안에서 도는 작은 원이에요. 누른 뒤 처리하는 동안 보여요.

> **이 문서를 읽고 나면**
> - 도는 표시를 어디에만 쓰는지 알 수 있어요.

```preview
<div style="display:grid;gap:12px"><button class="r-btn r-btn--brand" type="button" aria-busy="true"><span class="md-spinner" style="width:20px;height:20px"></span><span style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">보내는 중</span></button></div>
```

## 언제 쓰나, 언제 안 쓰나

| 이럴 때 써요 | 이럴 때는 다른 부품을 써요 |
|---|---|
| 버튼을 누른 뒤 처리 중(보내기, 결제) | 화면이나 목록 불러오기 → [Skeleton](skeleton.html) |
| 사진 올리는 중(사진 위 작게) | |

**화면 가운데 큰 도는 원은 쓰지 않아요.**

## 구조

원 테두리 한쪽이 비어 있고, 그 원이 돌아요.

## 속성

| 자리 | 크기 | 색 |
|---|---|---|
| 큰 버튼 안 | 20px | 버튼 글자색 |
| 작은 버튼, 사진 위 | 16px | 글자색, 사진 위는 흰색 |

## 상태

처리하는 동안만. 버튼 폭은 그대로 두고 글자 자리에 나와요. 끝나면 결과(다음 화면, Snackbar)로 바뀌어요.

## 치수

| 자리 | 값 |
|---|---|
| 선 | 2px |
| 한 바퀴 | 0.8초 |

움직임 줄이기에서는 돌지 않고, 버튼 글자가 "보내는 중"으로 바뀌어요.

## 해요 / 하지 마요

```do 버튼 안, 폭은 그대로
<button class="r-btn r-btn--brand" type="button" aria-busy="true"><span class="md-spinner" style="width:20px;height:20px"></span></button>
```

```dont 화면 가운데를 막지 않아요
<div style="display:grid;place-items:center;height:120px;background:rgba(0,0,0,.4);border-radius:16px"><span class="md-spinner" style="width:32px;height:32px;color:#fff"></span></div>
```

## 가져다 쓰기

**캔버스(웹):** `<span class="md-spinner"></span>`, 감싼 버튼에 `aria-busy="true"`.

**앱(React Native):** `Button`의 `loading`.

## 쓰인 화면

- 로그인 이메일 보내기(`RLoginEmail`), 요청 보내기

## 바뀐 기록

- 2027-01-02 · 사전에 처음 씀
