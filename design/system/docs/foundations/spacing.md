# 간격

> **이 문서를 읽고 나면**
> - 여백에 쓰는 값과 그 이름을 알 수 있어요.
> - 화면의 자리마다 몇 px을 쓰는지 알 수 있어요.

## 원칙

- **4px 격자예요.** 새 화면에서는 4, 8, 12, 16, 20, 24, 32, 40, 56만 써요.
- 반 단계(2, 6, 10, 14px)는 예전 화면과의 호환을 위해 남아 있고, 새로 쓰지 않아요. 아래 표에서 흐린 줄이에요.
- 값보다 **자리 이름**을 먼저 써요. 좌우 여백은 `gutter`, 제목과 설명 사이는 `stack-title`처럼요. 자리 이름이 있으면 그 이름을 써요.

{{spacing}}

## 자리마다 쓰는 값

| 자리 | 값 | 토큰 |
|---|---|---|
| 화면 좌우 | 20px | `gutter` |
| 위 바 → 화면 제목 | 12px | `x3` |
| 화면 제목 → 설명 | 8px | `stack-title` |
| 설명 → 첫 내용 | 32px | `stack-section` |
| 내용 묶음 사이 | 32px | `stack-section` |
| 카드 안쪽 | 20px | `x5` |
| 목록 행 위아래 | 16px | `x4` |
| 선택지 사이(카드, 줄) | 8px | `x2` |
| 아이콘과 글자 사이 | 4~8px | `x1`, `x2` |
| 아래 버튼 칸 위 | 12px | `cta-gap` |
| 아래 버튼 두 개 사이 | 12px | `cta-gap` |
| 아래 버튼 칸 아래 | 안전 영역 + 12px(없으면 20px) | |
| 빈 화면 위아래 | 40px | `x10` |

```preview
<div style="position:relative">
  <h2 class="r-title">어떻게 함께할까요?</h2>
  <p class="r-sub">나중에 더보기에서 다른 역할도 시작할 수 있어요</p>
  <div style="height:32px;margin:0 -20px;background:repeating-linear-gradient(0deg,transparent 0 3px,var(--bg-informative-weak) 3px 4px);display:flex;align-items:center;padding-left:20px;font:500 12px/16px var(--font-sans);color:var(--fg-informative)">stack-section 32px</div>
  <div class="r-cards" style="display:grid;gap:8px">
    <div class="r-card"><span class="r-card__text"><b>산책을 맡길래요</b><small>바쁜 날, 같은 동네 이웃에게 강아지 산책을 부탁해요</small></span><span class="r-tick"></span></div>
    <div class="r-card"><span class="r-card__text"><b>산책을 맡아 줄래요</b><small>시간 날 때 이웃 강아지를 산책시키고 돈을 받아요</small></span><span class="r-tick"></span></div>
  </div>
</div>
```

## 하지 마요

- 표에 없는 값(5, 7, 15, 18px)을 쓰지 않아요.
- 좌우 여백을 화면마다 다르게 하지 않아요(16과 20을 섞지 않기).
- 위아래 여백을 눈대중으로 맞추지 않아요. `npm run audit`가 격자 밖 값을 찾아 줘요.
