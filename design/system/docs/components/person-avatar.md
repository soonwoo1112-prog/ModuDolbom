# PersonAvatar

사람(보호자, 시터)의 사진 자리예요. 사진이 없으면 이름 첫 글자를 이름에서 고른 색으로 그려요.

> **이 문서를 읽고 나면**
> - 사람 자리를 크기와 색에 맞게 놓을 수 있어요.
> - 사람 자리와 강아지 자리를 구분할 수 있어요.

```preview
<div style="display:flex;gap:12px;align-items:center">
  <span class="md-initial md-initial--sand" role="img" aria-label="김하늘 사진 자리" style="width:56px;height:56px;font-size:20px">김</span>
  <span class="md-initial md-initial--sky" role="img" aria-label="박서연 사진 자리" style="width:48px;height:48px;font-size:17px">박</span>
  <span class="md-initial md-initial--moss" role="img" aria-label="이도윤 사진 자리" style="width:40px;height:40px;font-size:16px">이</span>
  <span class="md-initial md-initial--peach" role="img" aria-label="정민준 사진 자리" style="width:32px;height:32px;font-size:13px">정</span>
</div>
```

## 언제 쓰나, 언제 안 쓰나

| 이럴 때 써요 | 이럴 때는 다른 부품을 써요 |
|---|---|
| 시터, 보호자, 글쓴이 | 강아지 → [DogPhoto](dog-photo.html)(강아지 얼굴 선 그림) |

## 구조

1. 원
2. 사진, 또는 이름 첫 글자

## 속성

| 크기 | 쓰는 곳 | 토큰 |
|---|---|---|
| 56px | 예약 카드, 시터 고르기 | `avatar-card` |
| 48px | 목록 줄 | `avatar-list` |
| 40px | 글 머리 | |
| 32px | 작은 글쓴이 줄 | |
| 96px | 프로필 머리 | |

색은 이름에서 정해요(모래, 하늘, 이끼, 복숭아). 같은 사람은 늘 같은 색이에요.

## 상태

상태가 없어요. 누르면 프로필로 가는 경우, 누름은 감싼 줄이 받아요.

## 치수

| 자리 | 값 |
|---|---|
| 모양 | 원(`full`) |
| 첫 글자 | 원 지름의 약 36%, 700 |
| 색 | `bg-tint-*` / `fg-tint-*` |

## 해요 / 하지 마요

```do 사람은 원 안 첫 글자
<span class="md-initial md-initial--sky" style="width:48px;height:48px">박</span>
```

```dont 사람 자리에 강아지 그림을 쓰지 않아요
<div class="r-noph r-noph--sky" style="width:48px;height:48px;border-radius:9999px">{{icon:dog}}</div>
```

## 가져다 쓰기

**캔버스(웹):** `<span class="md-initial md-initial--sky" role="img" aria-label="박서연 사진 자리">박</span>`. 크기는 `width`, `height`, `font-size`로.

**앱(React Native):** 아직 없어요. 색은 `dogTint`와 같은 방법으로 이름에서 정해요.

## 쓰인 화면

- 시터 고르기(`Matching`), 요청 현황(`Sent`), 채팅(`Chat`), 시터 프로필(`SitterProfile`)

## 바뀐 기록

- 2027-01-02 · 사전에 처음 씀
