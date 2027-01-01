# 사진

> **이 문서를 읽고 나면**
> - 강아지 사진을 어떤 비율과 모서리로 넣는지 알 수 있어요.
> - 사진이 없을 때 강아지와 사람을 어떻게 그리는지 알 수 있어요.

## 어떤 사진을 쓰나

- **실제 강아지와 산책 사진만** 써요. 그림, 캐릭터, 스톡 사진을 넣지 않아요.
- 시안에는 창업자가 시터로 일하며 찍은 사진 네 장(보리, 콩이, 두부, 구름)을 써요. `assets/photos/`에 있어요.
- 주인공이 헷갈릴 수 있는 사진(시터 프로필 맨 위 사진처럼)에는 "김하늘 시터가 산책하며 찍은 사진" 같은 라벨을 붙여요.
- 공개 게시물에는 산책 경로 지도를 올리지 않아요. 생활 반경이 드러나기 때문이에요.

## 비율은 세 가지

| 비율 | 쓰는 곳 | 모서리 |
|---|---|---|
| 1:1 | 강아지 타일, 목록 썸네일 | `r4`(큰 타일), `r2`(작은 썸네일) |
| 4:3 | 산책 기록, 산책 글 | `r4` |
| 원 | 사람 프로필 | `full` |

```preview
<div style="display:flex;gap:12px;align-items:flex-end">
  <img src="img/bori.jpg" alt="" style="width:112px;height:112px;object-fit:cover;border-radius:16px">
  <img src="img/kong.jpg" alt="" style="width:160px;height:120px;object-fit:cover;border-radius:16px">
  <img src="img/dubu.jpg" alt="" style="width:56px;height:56px;object-fit:cover;border-radius:9999px">
</div>
```

- 사진은 칸을 꽉 채워요(`object-fit: cover`). 사진이 늘어나거나 찌그러지지 않아요.
- 사진이 들어오기 전에는 같은 칸을 옅은 바탕(`bg-neutral-weak`)으로 채워 둬요.

## 사진 위 글자

사진 위에 글자를 올릴 때만 아래쪽에 어두운 띠를 깔아요. 그 밖에는 사진 위에 글자를 올리지 않고, 사진 아래에 써요.

## 사진이 없을 때

| 누구 | 모습 |
|---|---|
| 강아지 | 강아지 얼굴 선 그림 + 그 강아지 색([시그니처 그림](signature.html)) |
| 사람(보호자, 시터) | 이름 첫 글자 + 이름에서 고른 색 |

```preview
<div style="display:flex;gap:16px;align-items:center">
  <div class="r-noph r-noph--sand" style="width:64px;height:64px">{{icon:dog}}</div>
  <span class="md-initial md-initial--sky" role="img" aria-label="김하늘 사진 자리" style="width:48px;height:48px">김</span>
</div>
```

- 내 강아지에는 오른쪽 아래에 작은 카메라 표시를 달아, 사진을 넣고 싶게 해요.
