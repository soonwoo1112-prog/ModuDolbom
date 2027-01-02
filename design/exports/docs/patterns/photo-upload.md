# 사진 올리기

> **이 문서를 읽고 나면**
> - 사진을 고르고, 올리고, 실패했을 때의 흐름을 알 수 있어요.

## 푸는 문제

사진은 산책 기록과 소셜의 중심이에요. 올리는 동안 기다리게 하거나, 실패해서 쓰던 글을 잃으면 다시 올리지 않아요.

## 흐름

1. **사진 칸을 누르면** 처음에는 [권한 요청](permission.html), 그다음 휴대폰 사진 고르기.
2. **고르면 바로 칸에 보여요.** 올리기는 뒤에서 하고, 사진 위에 작은 도는 표시.
3. **여러 장:** 가로 띠로 쌓이고, 순서를 끌어서 바꿔요. 한 글에 10장까지.
4. **실패:** 그 사진에만 다시 올리기 표시, 나머지 글은 그대로.

## 쓰는 부품

| 자리 | 부품 |
|---|---|
| 한 장(강아지 대표 사진) | [PhotoSlot](../components/photo-slot.html) |
| 여러 장(산책 글, 산책 기록) | 사진 가로 띠(`wk-photos`) + 더하기 칸 |
| 올리는 중 | [Loader](../components/loader.html)(사진 위 16px) |
| 실패 | [Snackbar](../components/snackbar.html) "사진 1장을 올리지 못했어요" + 다시 올리기 |

## 문구

- 칸: "사진 넣기", 여러 장이면 "사진 2/10".
- 실패: "사진 1장을 올리지 못했어요. 다시 올려 주세요".

## 예외 상황

- **사진이 너무 큼:** 앱이 줄여서 올려요. 사용자에게 줄이라고 하지 않아요.
- **공개 글:** 사진의 위치 정보는 지우고 올려요.
- **사진 없이:** 강아지 대표 사진은 선택이에요. 없으면 강아지 얼굴 그림.

## 해요 / 하지 마요

```do 고르면 바로 칸에
<div class="wk-photos"><img src="img/bori.jpg" alt="" style="width:96px;height:72px;border-radius:8px;object-fit:cover"><img src="img/kong.jpg" alt="" style="width:96px;height:72px;border-radius:8px;object-fit:cover"></div>
```

```dont 다 올릴 때까지 막지 않아요
<div style="display:grid;place-items:center;height:96px;border-radius:12px;background:var(--bg-neutral-weak);color:var(--fg-neutral-subtle)">사진을 올리는 중입니다. 잠시만 기다려 주세요...</div>
```

## 쓰인 화면

- 강아지 등록(`RDogNew`), 직접 쓰기(`Compose`), 산책 기록 쓰기(`WalkLogWrite`), 사진 권한(`PermPhoto`)
