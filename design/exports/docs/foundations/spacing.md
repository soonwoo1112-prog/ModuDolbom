# 간격

> **이 문서를 읽고 나면**
> - 여백에 쓰는 값과 그 이름을 알 수 있어요.
> - 화면의 자리마다 몇 px을 쓰는지 알 수 있어요.

## 원칙

- **4px 격자예요.** 새 화면에서는 4, 8, 12, 16, 20, 24, 32, 40, 56만 써요.
- 반 단계(2, 6, 10, 14px)는 예전 화면과의 호환을 위해 남아 있고, 새로 쓰지 않아요. 아래 표에서 흐린 줄이에요.
- 값보다 **자리 이름**을 먼저 써요. 좌우 여백은 `gutter`, 제목과 설명 사이는 `stack-title`처럼요. 자리 이름이 있으면 그 이름을 써요.


| 토큰 | 값 | 쓰는 곳 |
| --- | --- | --- |
| `x0_5` | 2px | (새로 쓰지 않음) 목록 제목과 보조 정보 사이. |
| `x1` | 4px | 아이콘과 글자 사이. |
| `x1_5` | 6px | (새로 쓰지 않음) 칩 레이블 좌우. |
| `x2` | 8px | 칩 사이, 버튼 사이. |
| `x2_5` | 10px | (새로 쓰지 않음) 중간 버튼 위아래 안쪽. |
| `x3` | 12px | 목록 행 위아래 안쪽, 컴포넌트 사이 기본 간격. |
| `x3_5` | 14px | (새로 쓰지 않음) 작은 버튼 좌우 안쪽. |
| `x4` | 16px | 카드와 입력창 안쪽, 목록 행 위아래. 화면 좌우 여백은 gutter(20px)예요. |
| `x5` | 20px | 상단 바와 화면 제목 사이, 큰 버튼 좌우 안쪽. |
| `x6` | 24px | 섹션 사이. |
| `x8` | 32px | 큰 묶음 사이. |
| `x10` | 40px | 빈 상태 위아래. |
| `x14` | 56px | 화면 맨 아래 여백(screen bottom). |
| `gutter` | 20px | 화면 좌우 여백. 제목, 본문, 목록 글자, 버튼이 모두 이 선에서 시작해요. 사진 가로 띠만 화면 끝까지 닿아요. |
| `stack-title` | 8px | 화면 제목과 그 아래 설명 사이. |
| `stack-section` | 32px | 제목 묶음과 첫 내용 사이, 내용 묶음 사이. |
| `cta-gap` | 12px | 하단 버튼 위 여백과 버튼 사이. |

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
