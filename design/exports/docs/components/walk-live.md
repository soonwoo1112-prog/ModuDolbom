# WalkLive

산책하는 동안의 지도와 소식이에요. 시터는 기록하고, 보호자는 실시간으로 봐요.

> **이 문서를 읽고 나면**
> - 산책 중 화면의 지도, 숫자, 기록 버튼을 놓을 수 있어요.

```preview
<div style="display:grid;gap:12px">
  <div style="position:relative;height:160px;border-radius:16px;background:var(--bg-layer-basement);overflow:hidden"><svg viewBox="0 0 350 160" width="100%" height="160" aria-hidden="true"><path class="lm-route" d="M40 120 C 110 150, 200 150, 300 50"/></svg><span style="position:absolute;left:12px;top:12px;padding:4px 12px;border-radius:9999px;background:var(--bg-layer-floating);font:500 12px/16px var(--font-sans);box-shadow:var(--shadow-floating)">보호자가 지금 위치를 보고 있어요</span></div>
  <dl class="wk-figs wk-figs--sm"><div><dt>산책 시간</dt><dd>18:43</dd></div><div><dt>거리</dt><dd>1.12<small>km</small></dd></div></dl>
  <div class="wk-counters"><button class="wk-counter" type="button">{{icon:paw}}<span>쉬</span><b>1</b></button><button class="wk-counter" type="button">{{icon:paw}}<span>응가</span><b>0</b></button></div>
</div>
```

## 언제 쓰나, 언제 안 쓰나

| 이럴 때 써요 | 이럴 때는 다른 부품을 써요 |
|---|---|
| 산책 중(시터 기록, 보호자 보기) | 끝난 산책 → [WalkLog](walk-log.html) |

## 구조

1. 지도: 경로 선, 배변 핀, 지금 위치
2. 지도 위 안내(유리 알약): "보호자가 지금 위치를 보고 있어요"
3. 숫자: 시간, 거리
4. 기록 버튼(시터): 쉬, 응가, 사진
5. 산책 끝내기([BottomCTA](bottom-cta.html), 초록)

## 속성

| 사람 | 보는 것 |
|---|---|
| 시터 | 기록 버튼, 산책 끝내기 |
| 보호자 | 지도, 숫자, 시간순 소식(읽기만) |

## 상태

| 상태 | 모습 |
|---|---|
| 걷는 중 | 경로가 이어져요 |
| 위치 끊김 | 지도 위 안내: "위치를 찾고 있어요" |

## 치수

| 자리 | 값 | 토큰 |
|---|---|---|
| 경로 선 | 5px `fg-informative` | |
| 핀 | 26px, 쉬 `fg-tint-sky`, 응가 `fg-tint-sand` | |
| 숫자 | 22/30 700(작은 숫자) | |
| 기록 버튼 | 56px, `r3`, 두 칸, 사이 8px | `button-large` |

## 해요 / 하지 마요

```do 지도 위 안내는 떠 있는 작은 알약
<div style="position:relative;height:80px;border-radius:16px;background:var(--bg-layer-basement)"><span style="position:absolute;left:12px;top:12px;padding:4px 12px;border-radius:9999px;background:var(--bg-layer-floating);font:500 12px/16px var(--font-sans);box-shadow:var(--shadow-floating)">보호자가 지금 위치를 보고 있어요</span></div>
```

```dont 지도 위를 큰 카드로 덮지 않아요
<div style="position:relative;height:80px;border-radius:16px;background:var(--bg-layer-basement)"><div style="position:absolute;inset:8px;border-radius:12px;background:var(--bg-layer-floating);padding:12px;box-shadow:var(--shadow-floating)">보호자가 지금 위치를 보고 있어요. 산책 경로는 보호자에게만 보여요.</div></div>
```

## 가져다 쓰기

**캔버스(웹):** 지도 `lm-` 묶음(`lm-route`, `lm-pin`), 숫자 `wk-figs wk-figs--sm`, 기록 버튼 `wk-counters` + `wk-counter`.

**앱(React Native):** 아직 없어요.

## 쓰인 화면

- 시터 산책 중(`Walking`), 보호자 실시간(`GuardianLive`)

## 바뀐 기록

- 2027-01-02 · 사전에 처음 씀
