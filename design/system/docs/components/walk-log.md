# WalkLog

산책이 끝나면 남는 기록이에요. 보호자가 맡긴 뒤 안심하는 근거라, 모두돌봄의 핵심 결과물이에요.

> **이 문서를 읽고 나면**
> - 산책 기록의 숫자, 사진, 시간순 소식을 놓을 수 있어요.

```preview
<div style="display:grid;gap:16px">
  <dl class="wk-figs"><div><dt>산책 시간</dt><dd>32<small>분</small></dd></div><div><dt>거리</dt><dd>1.9<small>km</small></dd></div><div><dt>배변</dt><dd>2<small>번</small></dd></div></dl>
  <div class="wk-photos"><img src="img/bori.jpg" alt="" style="width:96px;height:72px;border-radius:8px;object-fit:cover"><img src="img/kong.jpg" alt="" style="width:96px;height:72px;border-radius:8px;object-fit:cover"><img src="img/dubu.jpg" alt="" style="width:96px;height:72px;border-radius:8px;object-fit:cover"></div>
</div>
```

## 언제 쓰나, 언제 안 쓰나

| 이럴 때 써요 | 이럴 때는 다른 부품을 써요 |
|---|---|
| 끝난 산책 한 번의 기록(보호자가 읽음) | 산책 중 → [WalkLive](walk-live.html) |
| | 공개 피드 글 → [SocialPost](social-post.html)(경로 지도 없이) |

## 구조

1. 숫자 셋: 시간, 거리, 배변
2. 경로 지도(보호자에게만)
3. 사진 가로 띠
4. 시간순 소식: 시간, 한 줄, 사진 썸네일
5. 시터의 한마디
6. 후기 남기기(보호자)

## 속성

| 속성 | 값 |
|---|---|
| 공개 범위 | 경로 지도는 보호자에게만. 피드에 올릴 때는 빼요 |
| 후기 | 별을 골라야 보낼 수 있어요. 미리 골라 두지 않아요 |

## 상태

| 상태 | 모습 |
|---|---|
| 쓰는 중(시터) | 사진 더하기 칸, 소식 고치기 |
| 보냄 | 읽기만 |

## 치수

| 자리 | 값 | 토큰 |
|---|---|---|
| 숫자 | 34/42 700, 단위 17px 500 | `figure` |
| 숫자 이름 | 13/19 `fg-neutral-subtle` | `detail` |
| 숫자 사이 | 1px 세로 선, 좌우 20px | |
| 사진 썸네일 | 96×72(4:3), `r2`, 사이 8px | |
| 시간순 점 | 9px 원, 2px 테두리 | |

## 해요 / 하지 마요

```do 숫자는 크게, 이름은 작게
<dl class="wk-figs"><div><dt>산책 시간</dt><dd>32<small>분</small></dd></div><div><dt>거리</dt><dd>1.9<small>km</small></dd></div></dl>
```

```dont 숫자를 아이콘 타일에 넣어 꾸미지 않아요
<div style="display:flex;gap:8px"><div style="padding:12px;border-radius:12px;background:var(--bg-brand-weak);color:var(--fg-brand);display:grid;justify-items:center">{{icon:footprints}}<b>32분</b></div><div style="padding:12px;border-radius:12px;background:var(--bg-informative-weak);color:var(--fg-informative);display:grid;justify-items:center">{{icon:map-pin}}<b>1.9km</b></div></div>
```

## 가져다 쓰기

**캔버스(웹):** 숫자 `wk-figs`(`dt`, `dd`, 단위 `small`), 사진 `wk-photos`, 시간순 `wk-tl`(`wk-tl__node`, `wk-tl__text`, `wk-tl__thumb`).

**앱(React Native):** 아직 없어요.

## 쓰인 화면

- 산책 기록(`GuardianLog`), 산책 기록 쓰기(`WalkLogWrite`)

## 바뀐 기록

- 2027-01-02 · 사전에 처음 씀
