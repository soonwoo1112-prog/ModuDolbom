# 면과 깊이

> **이 문서를 읽고 나면**
> - 화면의 면을 어떻게 나누는지 알 수 있어요.
> - 그림자와 유리를 어디에만 쓰는지 알 수 있어요.

## 원칙

- **면은 평평해요.** 질감, 색 그라데이션, 장식 그림자를 쓰지 않아요.
- 층은 세 가지예요: 화면 바탕(`bg-layer-default`), 떠 있는 면(`bg-layer-floating`), 가장 아래 면(`bg-layer-basement`).
- 구분은 **선 1px** 또는 **띠 8px**로 해요. 카드 안에 카드를 넣지 않아요.


| 토큰 | light | dark | 쓰는 곳 |
| --- | --- | --- | --- |
| `bg-layer-default` | oklch(100% 0 150) | oklch(16% 0.006 150) | 화면 바탕. 목록과 본문이 놓이는 기본 면. |
| `bg-layer-floating` | oklch(100% 0 150) | oklch(21% 0.008 150) | 떠 있는 면: 바텀시트, 스낵바 아래 시트, 메뉴. |
| `bg-layer-basement` | oklch(96.5% 0.004 150) | oklch(12% 0.005 150) | 가장 아래 면: 목록 묶음 사이 8px 띠, 지도 바탕, 예약 카드와 채팅 위 예약 바, 시간 휠과 달력 바탕. |

## 선과 띠

| 나눌 것 | 쓰는 것 |
|---|---|
| 같은 묶음 안 줄과 줄 | 1px `stroke-neutral-subtle` 선 |
| 서로 다른 묶음 | 8px `bg-layer-basement` 띠(화면 끝까지) |
| 카드 둘레 | 1px `stroke-neutral-weak` 테두리, 그림자 없음 |

```preview
<div style="margin:-24px -20px">
  <div style="padding:16px 20px;font:600 16px/22px var(--font-sans);box-shadow:inset 0 -1px 0 var(--stroke-neutral-subtle)">보리</div>
  <div style="padding:16px 20px;font:600 16px/22px var(--font-sans)">콩이</div>
  <div class="r-band"></div>
  <div style="padding:16px 20px;font:600 16px/22px var(--font-sans)">결제 수단</div>
</div>
```

## 그림자


| 토큰 | 값 | 쓰는 곳 |
| --- | --- | --- |
| `shadow-floating` | light: 0 2px 10px rgba(0, 0, 0, 0.08) · dark: 0 2px 10px rgba(0, 0, 0, 0.5) | 떠 있는 요소(메뉴, 플로팅 버튼)에만. 목록과 카드에는 그림자를 쓰지 않습니다. |

그림자는 **떠 있는 것**에만 써요: 메뉴, 확인 창, 글쓰기 버튼. 목록과 카드에는 쓰지 않아요.

## 유리

- 유리(뒤가 흐릿하게 비치는 반투명 면)는 **떠 있는 컨트롤에만** 써요: 지도와 사진 위 버튼, 사진 위 설명 라벨.
- 카드, 시트, 목록에는 쓰지 않아요.
- 유리 위 글자도 대비 4.5 이상이 되게, 뒤가 밝든 어둡든 확인해요.

## 겹침 막

바텀시트와 확인 창 뒤는 `bg-overlay`로 어둡게 덮어요. 막을 누르면 시트가 닫혀요(확인 창은 닫히지 않아요).
