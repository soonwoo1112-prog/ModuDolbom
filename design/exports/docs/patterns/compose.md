# 소셜 글쓰기

> **이 문서를 읽고 나면**
> - 산책 기록으로 쓰는 글과 직접 쓰는 글의 흐름을 알 수 있어요.

## 푸는 문제

글쓰기가 어려우면 피드가 비어요. 모두돌봄은 **이미 있는 산책 기록으로 글을 거의 다 채워 주고**, 사람은 한두 줄만 더하게 해요.

## 흐름

1. 글쓰기 버튼([FloatingButton](../components/floating-button.html)) → **무엇을 쓸지 고르기:** 최근 산책 기록 / 직접 쓰기 / 동네 이야기.
2. **산책 기록으로:** 사진, 강아지, 시간, 거리가 채워져 있어요. 글 한두 줄만.
3. **직접 쓰기:** 사진(10장까지), 함께 나온 강아지, 글.
4. **올리기:** 위 바 오른쪽 "올리기". 올린 뒤 피드 맨 위에 보여요.


캔버스 화면: `ComposePick`, `ComposeWalk`, `Compose`

## 쓰는 부품

| 자리 | 부품 |
|---|---|
| 고르기 | [ChoiceCard](../components/choice-card.html) 또는 [ListRow](../components/list-row.html) |
| 강아지 | [Chip](../components/chip.html)(여러 마리) |
| 글 | [Textarea](../components/textarea.html) |
| 사진 | [사진 올리기](photo-upload.html) |
| 올리기 | [TopNav](../components/top-nav.html) 오른쪽 글자 버튼 |

## 문구

- 자리표시자는 예시로: "콩이가 처음으로 다른 강아지와 인사했어요".
- 공개 범위를 한 줄로: "산책 경로 지도는 올라가지 않아요".

## 예외 상황

- **쓰다가 나가면:** "쓰던 글을 남겨 둘까요?" 대신 저절로 임시 저장하고, 다음에 이어 써요.
- **잃어버린 강아지:** 동네 이야기의 "잃어버렸어요"는 빨간 띠 알림 카드로, 동네 사람에게 알림이 가요.
- **경로 지도:** 공개 글에는 넣지 않아요(생활 반경 보호).

## 해요 / 하지 마요

```do 산책 기록이 글을 채워요
<div style="display:grid;gap:8px"><div class="r-post__photo" style="aspect-ratio:4/3;border-radius:16px;overflow:hidden"><img src="img/gureum.jpg" alt="" style="width:100%;height:100%;object-fit:cover"></div><span class="md-tags"><span>구름</span><span>30분</span><span>1.9km</span></span></div>
```

```dont 빈 칸부터 시작하게 하지 않아요
<div class="r-field"><span class="r-label">제목</span><input class="r-input" placeholder="제목을 입력하세요"><span class="r-label">내용</span><textarea class="r-input r-input--area" placeholder="내용을 입력하세요"></textarea></div>
```

## 쓰인 화면

- 글쓰기 고르기(`ComposePick`), 산책으로 쓰기(`ComposeWalk`), 직접 쓰기(`Compose`), 잃어버린 강아지(`RLostDog`)
