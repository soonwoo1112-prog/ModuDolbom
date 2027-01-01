# AGENTS.md: 모두돌봄 design 브랜치

이 브랜치에서 일하는 AI 도구(ChatGPT, Codex, Claude 등)와 사람 협업자를 위한 안내예요. 답과 문서는 한국어로 써요.

## 무엇이 어디에 있나

- `DESIGN.md`: 확정된 디자인 규칙. 작업 전에 먼저 읽어요.
- `PRODUCT.md`, `docs/product/`: 제품 맥락과 결정된 정책(예약, 취소, 노쇼, 알림). 기획 문서는 `main` 브랜치에서 고쳐요.
- `design/system/tokens.json`: 디자인 토큰의 원본(색, 글자, 간격, 모서리, 크기, 움직임). 앱(`app` 브랜치)이 이 파일을 그대로 가져가요.
- `design/system/components.md`: 컴포넌트마다 크기, 상태(기본, 누름, 고름, 비활성, 오류), 간격.
- `design/system/quality-bar.md`: 출시 기준, 한국 앱 비교, 어투 가이드.
- `design/canvas/*.dc.html`: 화면 하나에 파일 하나. `canvas.json`이 위치, 제목, 페이지를 정해요.
- `design/exports/`: 사람이 보는 결과물(다시 만들어지므로 직접 고치지 않아요).
- `design/system/api/`, `manifest.json`, `tokens.css`: 디자인 시스템 아티팩트 페이지가 만든 파일이에요(토큰 v4 기준). 직접 고치지 않고, 화면이 불러 쓰는 토큰 CSS는 `design/tokens.css`예요.
- `app-preview/`: 캔버스 화면을 휴대폰처럼 눌러 보는 미리보기(Vite + Preact).
- `design/system/docs/`: 디자인 사전의 원본(마크다운). 목차는 `nav.json`, 새 장은 `_templates/`에서 복사해요. 쓰는 법은 `docs/guide/writing-pages.md`. 사이트는 `npm run docs`로 `design/exports/docs/`에 만들어지고, AI 도구용 목차는 `https://soonwoo1112-prog.github.io/ModuDolbom/docs/llms.txt`예요.

## 화면 파일(.dc.html) 규칙

- `<x-dc>` 안이 화면이고, 아래 `<script type="text/x-dc" data-dc-script>`의 `class Component extends DCLogic`이 상태와 값을 줘요.
- `{{이름}}`에는 `renderVals()`가 돌려주는 값의 이름만 써요. 계산식은 넣지 않아요.
- 반복은 `<sc-for list="{{목록}}" as="x">`, 조건은 `<sc-if value="{{참거짓}}">`. 둘 다 `hint-placeholder-*` 속성을 붙여요.
- 이벤트는 `onClick="{{함수}}"`처럼 써요. 화면 이동은 `<a href="다른화면.dc.html">`.
- `<head>`의 `<script src="./support.js"></script>` 줄은 그대로 둬요.
- 새 화면을 만들면 `canvas.json`의 `boards`와 `order`에 넣고, 미리보기에 보이려면 `app-preview/src/main.js`의 `APP` 목록에도 넣어요.

## 디자인 규칙 (요약, 자세한 것은 DESIGN.md)

- 새 화면은 디자인 사전(`design/system/docs/`)의 템플릿과 부품을 조합해 만들어요. 사전에 없는 부품이 필요하면 화면보다 사전에 먼저 한 장을 써요.
- 글꼴은 SUIT 하나. 글자 크기는 토큰 단계에 있는 것만(12, 13, 14, 16, 17, 20, 22, 26, 30, 34px).
- 여백은 4, 8, 12, 16, 20, 24, 32, 40, 56px만. 화면 좌우 여백은 20px 하나.
- 초록(`bg-brand-solid`)은 한 화면에서 가장 중요한 버튼 하나에만. 고른 상태는 중립(2px `fg-neutral` 테두리 + 검은 체크).
- 아이콘은 `design/system/icons/`의 Lucide 선 아이콘. 글자 기호(‹ ✓ +)나 이모지는 쓰지 않아요.
- 화면 문구에 느낌표, 이모지, 마침표로 끝나는 버튼을 쓰지 않아요. 해요체로 짧게.
- 왼쪽 띠가 있는 카드, 그라데이션 장식은 쓰지 않아요.
- 사진이 없는 강아지는 강아지 얼굴 선 그림 + 그 강아지 색. 이름 첫 글자는 사람 자리에만.
- 예시 이름과 숫자는 예시로만 쓰고, 실제 사람이나 후기를 지어내지 않아요.

## 확인과 제출

- 고친 내용은 `design/CHANGELOG.md` 맨 위 "아직 버전 없음" 아래에 한 줄로 남겨요(날짜, 누가, 무엇을, 왜). 토큰을 바꾸면 `tokens.json`의 `version`을 올려요.

- 고친 뒤 `cd app-preview && npm install && npm run build`가 되는지 확인해요.
- 여백과 글자 크기 점검: `npm run build` 뒤 `npm run audit`.
- 사전만 다시 만들기: `npm run docs`(`npm run build`에도 들어 있어요).
- 결과물 다시 만들기: `npm run export`(Playwright 필요). `design`에 합쳐지면 GitHub Actions가 알아서 다시 만들고 Pages에 올려요.
- 새 브랜치에서 작업하고 `design`으로 PR을 열어요. `main`과 `app` 브랜치는 건드리지 않아요.
- 비밀번호, 키 같은 비밀 값은 저장소에 넣지 않아요.
