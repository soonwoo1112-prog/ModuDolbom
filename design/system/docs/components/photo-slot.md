# PhotoSlot

강아지 등록에서 사진을 넣는 칸이에요. 사진은 선택이에요.

> **이 문서를 읽고 나면**
> - 사진 칸의 비어 있음, 사진 있음 모습을 알 수 있어요.

```preview
<div style="display:flex;gap:32px;justify-content:center">
  <div style="display:grid;justify-items:center"><div class="r-photo" style="margin:0"><div class="r-noph r-noph--sand">{{icon:dog}}</div><span class="r-cam">{{icon:camera}}</span></div><button class="r-photo-btn" type="button" style="margin:0">사진 넣기</button></div>
  <div style="display:grid;justify-items:center"><div class="r-photo" style="margin:0"><img src="img/bori.jpg" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:16px"><span class="r-cam">{{icon:camera}}</span></div><button class="r-photo-btn" type="button" style="margin:0">사진 바꾸기</button></div>
</div>
```

## 언제 쓰나, 언제 안 쓰나

| 이럴 때 써요 | 이럴 때는 다른 부품을 써요 |
|---|---|
| 강아지 한 마리의 대표 사진 하나 | 산책 사진 여러 장 → 사진 가로 띠(WalkLog) |
| | 보여 주기만 → [DogPhoto](dog-photo.html) |

## 구조

1. 칸: 120px, 가운데
2. 사진 또는 사진 없음 모습
3. 카메라 배지: 오른쪽 아래
4. 아래 글자 버튼: "사진 넣기" 또는 "사진 바꾸기"

## 속성

| 속성 | 값 |
|---|---|
| 비어 있음 색 | 등록 중에는 모래색. 저장한 뒤 id로 강아지 색이 정해져요 |

## 상태

| 상태 | 모습 |
|---|---|
| 비어 있음 | 강아지 얼굴 선 그림 + 카메라 배지 |
| 사진 있음 | 사진 + 카메라 배지(바꾸기) |
| 올리는 중 | 사진 위 작은 도는 표시 |
| 실패 | 비어 있음으로 돌아가고 Snackbar로 알림 |

## 치수

| 자리 | 값 | 토큰 |
|---|---|---|
| 칸 | 120×120px | |
| 모서리 | 16px | `r4` |
| 카메라 배지 | 32px, 끝에서 8px | |
| 아래 버튼 | 14/20 600 `fg-neutral-muted`, 칸과 8px | `button-small` |

## 해요 / 하지 마요

```do 사진이 없어도 강아지로 보여요
<div class="r-photo" style="margin:0 auto"><div class="r-noph r-noph--sand">{{icon:dog}}</div><span class="r-cam">{{icon:camera}}</span></div>
```

```dont 빈 점선 상자는 빠진 것처럼 보여요
<div style="width:120px;height:120px;margin:0 auto;border-radius:16px;border:2px dashed var(--stroke-neutral-weak);display:grid;place-items:center;color:var(--fg-neutral-subtle)">{{icon:plus}}</div>
```

## 가져다 쓰기

**캔버스(웹):** `r-photo` 안에 `r-noph r-noph--sand` 또는 사진, `r-cam`. 아래 `r-photo-btn`.

**앱(React Native):** `DogPhoto`에 `id="new"`, `size={120}`, `mine`을 줘요.

## 쓰인 화면

- 강아지 등록(`RDogNew`)

## 바뀐 기록

- 2027-01-02 · 사전에 처음 씀
