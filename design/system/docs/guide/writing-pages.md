# 한 장 쓰는 법

> **이 문서를 읽고 나면**
> - 사전에 새 장을 더하거나 고칠 수 있어요.
> - 미리보기, 해요 / 하지 마요, 아이콘을 글 안에 넣을 수 있어요.

사전의 원본은 저장소 `design` 브랜치의 마크다운 파일이에요. 사이트는 빌드할 때 이 파일로 만들어져요.

## 파일이 있는 곳

| 파일 | 하는 일 |
|---|---|
| `design/system/docs/nav.json` | 사전의 목차. 장의 순서, 제목, 한 줄 요약, 상태(`ready` 또는 `planned`) |
| `design/system/docs/<부분>/<slug>.md` | 장 한 개의 본문. 예: `components/button.md` |
| `design/system/docs/_templates/` | 새 장을 만들 때 복사하는 템플릿 세 개 |
| `app-preview/scripts/build-docs.mjs` | 마크다운을 사이트로 바꾸는 스크립트 |
| `design/exports/docs/` | 만들어진 사이트. 직접 고치지 않아요 |

## 새 장을 더하는 순서

1. `_templates/`에서 맞는 템플릿을 골라 `design/system/docs/<부분>/<slug>.md`로 복사해요.
   - 부품: `component.md`
   - 바탕 값: `foundation.md`
   - 흐름과 화면 템플릿: `pattern.md`
2. 템플릿의 칸 제목과 순서는 그대로 두고 내용을 채워요.
3. `nav.json`에서 그 장의 `status`를 `"ready"`로 바꿔요. 목차에 없는 장이면 알맞은 자리에 한 줄 더해요.
4. 확인해요.

```bash
cd app-preview && npm run docs
```

5. `design/CHANGELOG.md` 맨 위에 한 줄 남기고, `design`으로 PR을 열어요. 합쳐지면 사이트가 알아서 다시 만들어져요.

## 글 안에 넣는 것

### 이 문서를 읽고 나면

모든 장은 제목 바로 아래 인용 상자로 시작해요.

```text
> **이 문서를 읽고 나면**
> - 무엇을 알 수 있어요.
```

### 미리보기

코드 칸의 언어를 `preview`로 쓰면 그 안의 HTML이 실제 부품으로 그려져요. 캔버스와 같은 스타일 파일(토큰, 부품, 페이지 4 스타일)을 불러요. 미리보기 아래 "코드 보기"로 HTML을 볼 수 있어요.

````text
```preview
<button class="r-btn r-btn--brand" type="button">보리와 산책 맡기기</button>
```
````

```preview
<button class="r-btn r-btn--brand" type="button">보리와 산책 맡기기</button>
```

### 해요 / 하지 마요

언어를 `do` 또는 `dont`로 쓰고, 같은 줄에 한 줄 설명을 써요. 두 칸이 이어지면 나란히 놓여요.

````text
```do 버튼은 결과를 말해요
<button class="r-btn r-btn--brand" type="button">보리와 산책 맡기기</button>
```

```dont "다음"은 무엇이 일어나는지 말하지 않아요
<button class="r-btn r-btn--brand" type="button">다음</button>
```
````

```do 버튼은 결과를 말해요
<button class="r-btn r-btn--brand" type="button">보리와 산책 맡기기</button>
```

```dont "다음"은 무엇이 일어나는지 말하지 않아요
<button class="r-btn r-btn--brand" type="button">다음</button>
```

### 토큰과 파일에서 그리는 표

값은 글에 숫자로 적지 않고, 한 줄짜리 표시로 그려요. 토큰이나 파일을 바꾸면 사전도 따라 바뀌어요. 표시는 줄 하나를 혼자 차지해야 해요.

| 표시 | 그리는 것 |
|---|---|
| `{{colors:fg-neutral,bg-brand}}` | 그 이름으로 시작하는 색 토큰 표(라이트, 다크, 대비) |
| `{{type:Display}}` | 글자 스타일 견본(묶음 이름: Display, Semantic, Scale) |
| `{{spacing}}`, `{{radius}}`, `{{size}}`, `{{motion}}`, `{{shadow}}` | 그 토큰 표 |
| `{{icons}}` | 아이콘 폴더 전체 |
| `{{logo:mark.svg,dark,96}}` | 로고 파일(바탕 light/dark, 높이) |
| `{{screens:RRole,RHome}}` | 캔버스 화면 그림(누르면 미리보기에서 열려요) |

### 눌러 보는 미리보기

미리보기 안의 요소에 속성을 붙이면 실제로 눌러 볼 수 있어요.

| 속성 | 하는 일 |
|---|---|
| `data-pick="묶음"` | 같은 묶음에서 누른 것만 고른 상태로(`aria-checked`나 `aria-pressed`를 바꿔요) |
| `data-val="값"` + `data-when="묶음" data-is="값"` | 그 값을 고르면 `data-is`가 같은 요소만 보여요(안내 칸 → 초록 버튼) |
| `data-toggle` | 누를 때마다 켜고 꺼요 |
| `data-open="#아이디"` | 숨겨 둔 시트나 창(`hidden`)을 열어요 |
| `data-layer` + `data-close` | `data-close`를 누르면 그것을 감싼 `data-layer`가 닫혀요. 막 자체에 `data-close data-self`를 붙이면 막을 눌렀을 때만 닫혀요 |

### 아이콘

`{{icon:이름}}`이라고 쓰면 `design/system/icons/`의 Lucide 아이콘이 그대로 들어가요. 미리보기 안에서도, 글 안에서도 돼요. 손으로 그린 SVG나 글자 기호(‹ ✓ +)는 쓰지 않아요.

```preview
<div style="display:flex;gap:16px;align-items:center">{{icon:dog}} {{icon:footprints}} {{icon:calendar}} {{icon:message}} {{icon:bell}}</div>
```

### 다른 장으로 가는 링크

같은 부분의 장은 `slug.html`, 다른 부분의 장은 `../부분/slug.html`로 이어요. 예: `[버튼](../components/button.html)`.

## 지킬 것

- 값은 숫자와 토큰 이름을 같이 적어요(예: 20px, `gutter`).
- 미리보기에는 캔버스에 실제로 있는 클래스만 써요. 미리보기만을 위한 스타일을 새로 만들지 않아요(자리 잡기용 `display`, `gap` 정도만).
- 예시 이름과 숫자는 예시로만 써요. 실제 사람이나 후기를 지어내지 않아요.
- 화면 문구와 같은 규칙으로 써요. 해요체, 짧게, 느낌표와 이모지 없이.
