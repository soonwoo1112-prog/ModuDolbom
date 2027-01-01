# 누름 피드백

> **이 문서를 읽고 나면**
> - 누르는 순간 무엇이 바뀌는지 알 수 있어요.
> - 진동을 언제 주는지 알 수 있어요.

## 원칙

누를 수 있는 것은 **손가락이 닿는 순간** 반응해요. 반응이 있어야 "눌렸다"는 것을 알고, 반응이 같아야 앱이 한 벌로 느껴져요. 반응은 세 가지예요: 색, 크기, 진동.

## 색

누르는 동안 바탕이 한 단계 진해져요. 토큰마다 `-pressed` 짝이 있어요.

| 기본 | 누르는 동안 |
|---|---|
| `bg-brand-solid` | `bg-brand-solid-pressed` |
| `bg-neutral-weak` | `bg-neutral-weak-pressed` |
| `bg-neutral-solid` | `bg-neutral-solid-pressed` |
| 투명(목록 행, 아이콘 버튼, 탭) | `bg-transparent-pressed` |

**불투명도로 누름을 표현하지 않아요.** 흐려지면 "비활성"처럼 보여요.

## 크기

- 버튼, 카드, 선택지는 누르는 동안 `press-scale`(0.97배)로 줄어들어요. 가로 200px이 넘는 큰 것은 0.98배예요. 큰 것이 0.97배면 너무 많이 움직여 보이기 때문이에요.
- 가운데를 기준으로 줄고, **주변 요소는 움직이지 않아요.**
- 목록 한 줄처럼 화면 폭을 다 쓰는 것은 줄지 않고 색만 바뀌어요.
- 시간은 `duration-press`(120ms), 곡선은 `ease-standard`예요.

```preview
<div style="display:grid;gap:12px">
  <button class="r-btn r-btn--brand" type="button">눌러 보세요</button>
  <button class="r-btn r-btn--neutral" type="button">중립 버튼도 눌러 보세요</button>
</div>
```

## 진동

| 순간 | 진동 | 앱에서 |
|---|---|---|
| 고르기(카드, 줄, 칩) | 아주 가볍게 | iOS selection(`hapticSelect`) |
| 끝냈어요(요청 보냄, 예약 확정) | 성공 | iOS success(`hapticSuccess`) |
| 안 됐어요(결제 실패) | 오류 | iOS error |

- 누를 때마다 진동하지 않아요. 고르기, 끝, 오류 세 순간에만 줘요.
- 휴대폰의 진동 설정을 따라요.

## 하지 마요

- 누름을 불투명도나 그림자로 표현하지 않아요.
- 누를 수 없는 것(그냥 글자, 사진)에 누름 반응을 주지 않아요.
- 눌렀을 때 주변이 밀리거나 흔들리게 하지 않아요.
