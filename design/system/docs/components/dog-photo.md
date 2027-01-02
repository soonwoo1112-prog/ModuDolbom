# DogPhoto

강아지 사진, 그리고 사진이 없을 때의 자리예요. 모두돌봄의 주인공인 강아지를 어디서나 같은 모습으로 보여 줘요.

> **이 문서를 읽고 나면**
> - 강아지 사진을 크기와 모양에 맞게 놓을 수 있어요.
> - 사진이 없는 강아지를 강아지 색으로 그릴 수 있어요.

```preview
<div style="display:flex;gap:12px;align-items:flex-end">
  <div style="position:relative;width:120px;height:120px"><img src="img/bori.jpg" alt="보리" style="width:100%;height:100%;object-fit:cover;border-radius:16px;display:block"></div>
  <div style="position:relative;width:120px;height:120px"><div class="r-noph r-noph--moss" role="img" aria-label="콩이 사진 없음">{{icon:dog}}</div><span class="r-cam" aria-hidden="true">{{icon:camera}}</span></div>
  <img src="img/dubu.jpg" alt="두부" style="width:48px;height:48px;object-fit:cover;border-radius:12px">
  <div class="r-noph r-noph--peach" style="width:48px;height:48px;border-radius:12px" role="img" aria-label="구름 사진 없음">{{icon:dog}}</div>
</div>
```

## 언제 쓰나, 언제 안 쓰나

| 이럴 때 써요 | 이럴 때는 다른 부품을 써요 |
|---|---|
| 강아지가 나오는 모든 자리(타일, 목록, 채팅, 캘린더) | 사람(보호자, 시터) → PersonAvatar(이름 첫 글자) |
| | 예약 홈에서 고르기 → [DogTile](dog-tile.html)(이 부품을 안에 써요) |
| | 산책 기록의 큰 사진 → WalkLog(4:3) |

## 구조

1. 칸(Container): 1:1
2. 사진: 칸을 꽉 채워요(`cover`)
3. 사진 없음: 강아지 색 바탕 + 강아지 얼굴 선 그림
4. 카메라 배지(선택): 내 강아지일 때만, 오른쪽 아래

## 속성

### 크기와 모양

| 크기 | 모양 | 쓰는 곳 |
|---|---|---|
| 타일(칸 폭에 맞춤) | `r4` 16px | 예약 홈, 강아지 프로필 |
| 120px | `r4` | 강아지 등록 사진 칸 |
| 48px | `r3` 12px | 목록 줄, 예약 카드 |
| 원 | `full` | 채팅 머리, 피드 머리 줄만 |

### 사진 없음

- 바탕은 그 강아지의 색 `bg-tint-*`, 가운데에 `dog` 아이콘을 칸 폭의 40%(48px 칸은 24px) 크기로, 색 `fg-tint-*`.
- 강아지 색은 **강아지 id로** 정해요. 목록 순서가 바뀌어도 같은 강아지는 늘 같은 색이에요.

| id의 글자 코드 합을 4로 나눈 나머지 | 색 |
|---|---|
| 0 | 모래 `sand` |
| 1 | 이끼 `moss` |
| 2 | 하늘 `sky` |
| 3 | 복숭아 `peach` |

```ts
const TINTS = ['Sand', 'Moss', 'Sky', 'Peach'] as const;
export function dogTint(id: string) {
  let n = 0;
  for (let i = 0; i < id.length; i++) n += id.charCodeAt(i);
  const t = TINTS[n % 4];
  return { bg: `bgTint${t}`, fg: `fgTint${t}` };
}
```

- 이름 첫 글자는 쓰지 않아요. 첫 글자 동그라미는 사람 자리예요.

### 카메라 배지

내 강아지일 때만 오른쪽 아래에 달아요. 누르면 사진 고르기가 열려요. 남의 강아지에는 달지 않아요.

## 상태

| 상태 | 모습 |
|---|---|
| 불러오는 중 | 같은 칸을 `bg-neutral-weak`로 채워 둬요 |
| 사진 있음 | 사진 |
| 사진 없음 | 강아지 색 + 선 그림 |
| 불러오기 실패 | 사진 없음 모습과 같아요 |

## 치수

| 자리 | 값 | 토큰 |
|---|---|---|
| 비율 | 1:1 | |
| 타일 모서리 | 16px | `r4` |
| 48px 썸네일 모서리 | 12px | `r3` |
| 선 그림 | 칸 폭의 40%, 선 1.6px | |
| 카메라 배지 | 32px 원, `bg-layer-default`, 1px `stroke-neutral-subtle`, 아이콘 16px, 끝에서 8px | |

## 움직임과 피드백

- 사진이 들어오면 움직임 없이 바로 바뀌어요.
- 사진 자체는 누를 수 없어요. 누를 수 있는 것은 DogTile이나 목록 줄 전체예요.

## 문구

사진에는 강아지 이름을 읽히는 이름으로 붙여요: "보리". 사진이 없으면 "보리 사진 없음".

## 해요 / 하지 마요

```do 사진 없는 강아지는 선 그림과 강아지 색
<div style="display:flex;gap:12px"><div class="r-noph r-noph--sand" style="width:80px;height:80px">{{icon:dog}}</div><div class="r-noph r-noph--sky" style="width:80px;height:80px">{{icon:dog}}</div></div>
```

```dont 이름 첫 글자는 사람처럼 보여요
<div style="display:flex;gap:12px"><span class="md-initial md-initial--sand" style="width:80px;height:80px;font-size:26px">보</span><span class="md-initial md-initial--sky" style="width:80px;height:80px;font-size:26px">콩</span></div>
```

## 비슷한 것과 비교

| | DogPhoto | PersonAvatar |
|---|---|---|
| 누구 | 강아지 | 보호자, 시터 |
| 모양 | 1:1 둥근 네모(원은 두 곳만) | 원 |
| 사진 없음 | 강아지 얼굴 선 그림 | 이름 첫 글자 |
| 색을 정하는 것 | 강아지 id | 사람 이름 |

## 접근성

- 사진은 강아지 이름으로 읽혀요(`alt="보리"`). 바로 옆에 이름 글자가 있으면 꾸밈으로 둬요(`alt=""`).
- 카메라 배지는 버튼이라면 "보리 사진 바꾸기"로 읽혀요.

## 가져다 쓰기

**캔버스(웹)**

```html
<div class="r-noph r-noph--moss" role="img" aria-label="콩이 사진 없음">{{icon:dog}}</div>
<span class="r-cam" aria-hidden="true">{{icon:camera}}</span>
```

색 클래스: `r-noph--sand`, `r-noph--moss`, `r-noph--sky`, `r-noph--peach`.

**앱(React Native)**

```tsx
import { DogPhoto, dogTint } from '@/components/DogPhoto';

<DogPhoto id={dog.id} source={dog.photo} size={48} />
<DogPhoto id={dog.id} source={null} mine />            // 사진 없음 + 카메라 배지
```

## 쓰인 화면

- 예약 홈(`RHome`), 강아지 등록(`RDogNew`), 사진 없는 강아지(`RDogPlaceholder`), 강아지 프로필(`DogProfile`)

## 바뀐 기록

- 2027-01-02 · 사전에 처음 씀
- 2026-12-30 · 사진 없는 강아지를 이름 첫 글자에서 강아지 얼굴 선 그림으로
