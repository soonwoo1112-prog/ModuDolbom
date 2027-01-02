# SocialPost

소셜 피드의 글 한 장이에요. 산책 글은 사진이 앞, 동네 이야기는 글이 앞이에요.

> **이 문서를 읽고 나면**
> - 산책 글의 머리, 사진, 사실 한 줄, 반응을 놓을 수 있어요.

```preview
<div class="r-post" style="padding:0">
  <div class="r-post__head"><img src="img/gureum.jpg" alt=""><span class="r-post__who"><b>구름</b><small>정민준 시터와 · 5시간 전</small></span><button class="r-follow" type="button" aria-pressed="false" data-toggle>팔로우</button></div>
  <div class="r-post__photo"><img src="img/gureum.jpg" alt="구름이 공원을 걷는 사진"></div>
  <p class="r-post__text">꽃이 핀 골목으로 돌아왔어요. 바람이 불 때마다 귀가 날려서 자꾸 멈춰 섰어요</p>
  <div class="r-post__acts"><button class="r-act" type="button" aria-pressed="false" data-toggle>{{icon:heart}}21</button><button class="r-act" type="button">{{icon:message}}4</button></div>
</div>
```

## 언제 쓰나, 언제 안 쓰나

| 이럴 때 써요 | 이럴 때는 다른 부품을 써요 |
|---|---|
| 산책 피드, 강아지 프로필의 산책 기록 탭 | 동네 이야기 목록(글이 앞) → [ListRow](list-row.html) 모양의 글 줄 |
| | 잃어버린 강아지 알림 → 빨간 띠가 있는 알림 카드(`r-lost`) |

## 구조

1. 머리: 강아지 사진(원), 강아지 이름, "누구와 · 언제", 팔로우
2. 사진: 4:3
3. 글
4. 반응: 꼬리 흔들기(좋아요), 댓글

## 속성

| 속성 | 값 |
|---|---|
| 주인공 | 강아지. 머리의 이름은 강아지, 사람은 작은 줄 |
| 팔로우 | 사람이 아니라 강아지를 팔로우해요 |
| 정렬 | 좋아요 많은 순이 기본, 최신순이 다른 하나 |
| 경로 | 공개 글에는 경로 지도를 넣지 않아요 |

## 상태

| 상태 | 모습 |
|---|---|
| 반응 누름 | 아이콘과 숫자 `fg-neutral`(초록 아님) |
| 팔로우함 | 테두리만, `fg-neutral-muted` |

## 치수

| 자리 | 값 | 토큰 |
|---|---|---|
| 좌우 | 20px | `gutter` |
| 머리 | 높이 56px, 사진 40px 원, 사진과 12px | |
| 사진 | 4:3, `r4` | |
| 글 | 16/24, 사진 아래 12px | `body` |
| 반응 줄 | 높이 52px, 버튼 44px, 아이콘 22px | |
| 글 사이 | 8px 띠 | |

## 해요 / 하지 마요

```do 강아지가 주인공
<div class="r-post__head"><img src="img/gureum.jpg" alt=""><span class="r-post__who"><b>구름</b><small>정민준 시터와</small></span></div>
```

```dont 사람을 앞세우지 않아요
<div class="r-post__head"><span class="md-initial md-initial--peach" style="width:40px;height:40px">정</span><span class="r-post__who"><b>정민준 시터</b><small>구름 산책</small></span></div>
```

## 가져다 쓰기

**캔버스(웹):** `r-post` > `r-post__head`(`r-post__who`, `r-follow`), `r-post__photo`, `r-post__text`, `r-post__acts`(`r-act`).

**앱(React Native):** 아직 없어요.

**맞출 것:** 예전 소셜 피드(`SocialFeed`)는 `fd-post`를 써요. 6단계에서 `r-post`로 합쳐요.

## 쓰인 화면

- 소셜(`RSocial`), 강아지 소셜(`RSocialDog`), 소셜 피드(`SocialFeed`)

## 바뀐 기록

- 2027-01-02 · 사전에 처음 씀
