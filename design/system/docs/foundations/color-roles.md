# 색: 역할

> **이 문서를 읽고 나면**
> - 색 토큰 이름이 어떻게 지어졌는지 알 수 있어요.
> - 바탕, 글자, 테두리 자리마다 어떤 토큰을 쓰는지 알 수 있어요.

## 원칙

화면에는 색 값(`#00733A`, `oklch(...)`)을 직접 쓰지 않고 **역할 이름**을 써요. 역할로 쓰면 다크 테마에서 알맞은 색으로 저절로 바뀌고, 나중에 브랜드 색을 바꿔도 화면을 하나하나 고치지 않아도 돼요.

이름은 세 조각이에요: **자리 - 역할 - 세기**

| 조각 | 값 | 뜻 |
|---|---|---|
| 자리 | `bg` | 바탕(면, 버튼 채움) |
| | `fg` | 글자와 아이콘 |
| | `stroke` | 테두리와 선 |
| 역할 | `layer` | 화면의 층(바탕, 떠 있는 면, 가장 아래 면) |
| | `neutral` | 검정과 회색. 대부분의 것 |
| | `brand` | 숲 초록. [초록 쓰는 법](color-brand.html)을 따라요 |
| | `critical`, `warning`, `informative`, `positive` | 오류, 주의, 안내, 확정 |
| | `tint-*` | 강아지 색과 사람 자리 색(모래, 이끼, 하늘, 복숭아) |
| 세기 | `solid` / `weak` | 꽉 찬 색 / 옅은 색 |
| | `-pressed` | 누르는 동안 |
| | `muted`, `subtle` | 글자의 두 번째, 세 번째 단계 |

짝을 지켜요. `bg-brand-solid` 위 글자는 `fg-on-brand-solid`, `bg-critical-weak` 위 글자는 `fg-critical`처럼 표의 "쓰는 곳"에 적힌 짝으로 써요.

## 바탕

{{colors:bg-layer,bg-neutral,bg-disabled,bg-overlay,bg-transparent}}

## 글자와 아이콘

글자의 세 단계는 **제목과 본문(`fg-neutral`) → 설명(`fg-neutral-muted`) → 캡션과 시간(`fg-neutral-subtle`)** 이에요. 한 화면에서 이 셋이면 충분해요.

{{colors:fg-neutral,fg-placeholder,fg-disabled,fg-on-neutral-solid}}

대비는 그 글자가 놓이는 바탕 위에서 잰 값이에요(라이트, 다크). 빨간 숫자는 기준(글자 4.5, 테두리 3)보다 낮다는 뜻이에요. 비활성 글자와 꾸미는 선(목록 구분선, 장식 테두리)은 기준에서 빠져요.

## 테두리와 선

{{colors:stroke}}

## 상태 색

오류, 주의, 안내, 확정은 **단어와 함께** 써요. 색만 보고 뜻을 알아야 하는 화면은 만들지 않아요.

{{colors:bg-critical,bg-warning,bg-informative,fg-critical,fg-warning,fg-informative,fg-positive,fg-on-critical-solid}}

## 강아지 색과 사람 자리 색

{{colors:bg-tint,fg-tint,fg-rating}}

## 하지 마요

- 색 값을 화면에 직접 쓰지 않아요.
- 역할이 맞지 않는 토큰을 "색이 비슷해서" 빌려 쓰지 않아요. 예: 확정 배지에 `fg-brand`를 쓰지 않고 `fg-positive`를 써요.
- 회색 단계를 새로 만들지 않아요. `muted`와 `subtle` 사이가 필요해 보이면 위계를 다시 봐요.
