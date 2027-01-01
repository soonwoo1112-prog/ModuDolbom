# 움직임

> **이 문서를 읽고 나면**
> - 움직임에 쓰는 시간과 곡선을 알 수 있어요.
> - 들어오기, 고르기, 누르기가 실제로 어떻게 움직이는지 볼 수 있어요.

## 원칙

- **상태가 바뀔 때만 움직여요.** 가만히 있는 화면을 꾸미려고 움직이지 않아요.
- **짧고 튀지 않게.** 크기를 넘었다가 돌아오는 튕김(스프링)은 쓰지 않아요. 모두 제자리에 부드럽게 멈춰요.
- 화면 전환은 iOS와 Android의 기본 움직임을 따라요.
- **움직임 줄이기** 설정이 켜져 있으면 크기 변화와 이동을 끄고, 색 변화만 남겨요.


| 토큰 | 값 | 쓰는 곳 |
| --- | --- | --- |
| `duration-press` | 120ms | 누르는 동안 줄어들기와 색 바뀜. |
| `duration-select` | 180ms | 고름 표시(테두리, 체크)가 나타나기. |
| `duration-enter` | 280ms | 다음 질문, 시트, 토스트가 들어오기. |
| `duration-screen` | 350ms | 화면 전환(플랫폼 기본을 따라요). |
| `ease-standard` | cubic-bezier(0.2, 0, 0, 1) | 대부분의 변화. |
| `ease-out-expo` | cubic-bezier(0.16, 1, 0.3, 1) | 들어오는 요소. 크기를 넘어서 튀지 않아요. |
| `press-scale` | 0.97 | 누르는 동안 버튼·카드 크기(가로 200px 넘는 것은 0.98). |
| `enter-distance` | 12px | 들어오는 요소가 아래에서 올라오는 거리. |

## 견본

미리보기 안 버튼을 눌러 보세요.

```preview
<style>
.mv-row{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.mv-box{height:96px;border-radius:16px;box-shadow:inset 0 0 0 1px var(--stroke-neutral-weak);display:grid;place-items:center;overflow:hidden}
.mv-enter{width:64px;height:32px;border-radius:8px;background:var(--bg-neutral-solid)}
.mv-go .mv-enter{animation:mv-in var(--duration-enter,280ms) var(--ease-out-expo,cubic-bezier(.16,1,.3,1)) both}
@keyframes mv-in{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
.mv-tick{width:24px;height:24px;border-radius:9999px;box-shadow:inset 0 0 0 1.5px var(--stroke-neutral-weak);display:grid;place-items:center;color:transparent;transition:background-color 180ms,box-shadow 180ms,color 180ms}
.mv-go .mv-tick{background:var(--bg-neutral-solid);box-shadow:none;color:#fff}
.mv-tick svg{width:14px;height:14px}
.mv-press{width:96px;height:40px;border-radius:12px;background:var(--bg-neutral-weak);transition:transform 120ms cubic-bezier(.2,0,0,1),background-color 120ms}
.mv-box:active .mv-press{transform:scale(.97);background:var(--bg-neutral-weak-pressed)}
.mv-cap{font:500 13px/19px var(--font-sans);color:var(--fg-neutral-muted);text-align:center;margin-top:8px}
@media (prefers-reduced-motion:reduce){.mv-go .mv-enter{animation:none}.mv-box:active .mv-press{transform:none}}
</style>
<div class="mv-row">
  <div><div class="mv-box" id="a"><div class="mv-enter"></div></div><p class="mv-cap">들어오기 280ms</p></div>
  <div><div class="mv-box" id="b"><div class="mv-tick">{{icon:check}}</div></div><p class="mv-cap">고르기 180ms</p></div>
  <div><div class="mv-box"><div class="mv-press"></div></div><p class="mv-cap">누르고 있기 120ms</p></div>
</div>
<button class="r-btn r-btn--neutral r-btn--md" type="button" style="margin-top:16px" onclick="['a','b'].forEach(i=>{const e=document.getElementById(i);e.classList.remove('mv-go');void e.offsetWidth;e.classList.add('mv-go')})">다시 보기</button>
```

## 언제 무엇을

| 바뀌는 것 | 움직임 | 시간과 곡선 |
|---|---|---|
| 누르는 동안 | 색 한 단계 + 크기 0.97배(가로 200px 넘으면 0.98) | `duration-press`, `ease-standard` |
| 고름 표시(테두리, 체크) | 나타나기 | `duration-select` |
| 고르면 바로 넘어가는 화면 | 고른 표시를 180ms 보여 준 뒤 넘어가기 | `duration-select` 후 다음 |
| 다음 질문, 시트, 스낵바 | 아래에서 12px 올라오며 나타나기 | `duration-enter`, `ease-out-expo`, `enter-distance` |
| 답한 줄 | 위로 쌓이기 | `duration-enter` |
| 화면 전환 | 플랫폼 기본 | `duration-screen` |

## 모두돌봄에서 움직이는 곳

- 새 질문이 아래에서 올라오고, 답한 줄이 위로 쌓여요.
- 강아지를 고르면 홈 아래 덩어리가 접혀 사라져요.
- 요청을 보내면 체크가 그려지는 완료 화면이 떠요.
- 홈의 예약 카드에 웃는 길 경로가 한 번 그려져요.
- 피드를 내리면 글쓰기 버튼이 알약에서 원으로 접혀요.

움직임 줄이기 설정에서는 줄어들기, 반짝임(스켈레톤), 경로 그리기, 접힘이 모두 멈추고 끝난 모습으로 보여요.
