# 시그니처 그림

> **이 문서를 읽고 나면**
> - 모두돌봄만의 그림 두 가지(웃는 길, 강아지 얼굴 선 그림)를 어디에 쓰는지 알 수 있어요.
> - 장식을 더하고 싶을 때 무엇을 하지 않는지 알 수 있어요.

## 웃는 길

로고 아래 웃는 곡선이 **산책 길**이에요. 이 곡선은 모두돌봄에만 있는 표시라, 정해진 곳에서만 같은 모양으로 써요.

| 쓰는 곳 | 모습 |
|---|---|
| 로고 | 마크 아래 곡선 |
| 예약 홈 카드 | 산책 경로 미리보기를 같은 곡선으로 한 번 그려요 |
| 완료 화면 | 요청을 보낸 뒤 체크가 그려지는 화면 |

- 다른 곳에 장식으로 퍼뜨리지 않아요. 배경 무늬, 구분선, 버튼 장식으로 쓰지 않아요.
- 그려지는 움직임은 한 번만, 튀지 않게 `ease-out-expo`로 멈춰요. 움직임 줄이기 설정에서는 다 그려진 모습으로 바로 보여요.

## 강아지 얼굴 선 그림

사진이 없는 강아지는 **Lucide의 강아지 얼굴 선 아이콘**을 그 강아지 색 위에 그려요. 이름 첫 글자 동그라미는 "사람"으로 읽혀서 강아지에게 쓰지 않아요.

```preview
<div style="display:flex;gap:12px">
  <div class="r-noph r-noph--sand" style="width:80px;height:80px">{{icon:dog}}</div>
  <div class="r-noph r-noph--moss" style="width:80px;height:80px">{{icon:dog}}</div>
  <div class="r-noph r-noph--sky" style="width:80px;height:80px">{{icon:dog}}</div>
  <div class="r-noph r-noph--peach" style="width:80px;height:80px">{{icon:dog}}</div>
</div>
```

- 색은 모래, 이끼, 하늘, 복숭아 네 가지예요(`bg-tint-*`, `fg-tint-*`).
- 색은 강아지 id로 정해서, 목록 순서가 바뀌어도 같은 강아지는 늘 같은 색이에요.
- 자세한 크기와 규칙은 [DogPhoto](../components/dog-photo.html)에서 다뤄요.

## 장식은 이 둘뿐이에요

다음은 쓰지 않아요. 화면이 "AI가 만든 것처럼" 보이는 흔한 원인이에요.

- 그라데이션 장식, 빛나는 테두리
- 왼쪽에 색 띠가 있는 카드
- 이모지, 캐릭터 그림, 일러스트 스티커
- 아이콘을 색 네모 안에 넣은 타일
