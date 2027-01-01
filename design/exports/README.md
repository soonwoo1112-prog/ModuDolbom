# 내보낸 디자인 (Claude 밖에서 보기)

모두돌봄 디자인은 Claude 아티팩트 세 개에서 만들어져요. 이 폴더는 그 셋을 **Claude 계정 없이** 보고, 저장소에서 고칠 수 있게 내보낸 것이에요.

| Claude 아티팩트 | 이 폴더에서 보기 | 고치는 원본 파일 |
|---|---|---|
| 모두돌봄 예약 흐름 (캔버스, 페이지 1~4) | [screens.md](screens.md): GitHub에서 바로 보이는 화면 목록<br>`flow.html`: 캔버스처럼 배치하고 화살표로 이은 흐름 지도 | `design/canvas/<화면>.dc.html` 한 화면에 한 파일<br>`design/canvas/canvas.json` 화면 위치, 제목, 페이지 |
| 모두돌봄 미리보기 (휴대폰처럼 눌러 보기) | `preview.html` | 캔버스 파일 그대로 써요. 목록은 `app-preview/src/main.js`의 `APP` |
| 디자인 사전 (새 화면을 만들 때 펴 보는 사전) | `docs/`: Pages 주소 뒤에 `docs/`를 붙여 열어요. AI 도구에는 `docs/llms.txt` | `design/system/docs/` 장마다 마크다운 한 파일, 목차는 `nav.json` |
| 모두돌봄 디자인 시스템 | `design-system.html`: 색, 글자, 간격, 모서리, 크기, 움직임, 컴포넌트 | `design/system/tokens.json` 토큰의 원본<br>`design/system/components.md` 컴포넌트 크기·상태<br>`design/system/quality-bar.md` 출시 기준<br>`DESIGN.md` 규칙 |

## 보는 법

- **사이트 주소:** https://soonwoo1112-prog.github.io/ModuDolbom/ (Settings → Pages에 나오는 주소가 정확한 주소예요)

- **GitHub에서:** `screens.md`를 열면 화면 그림이 바로 보여요.
- **GitHub Pages(추천):** `design` 브랜치에 올라올 때마다 `.github/workflows/design-pages.yml`이 이 폴더를 다시 만들어 Pages 주소에 올려요. 첫 화면에서 미리보기, 흐름 지도, 디자인 시스템을 골라 열어요. 바뀐 결과물은 봇이 `design` 브랜치에도 커밋해요("Refresh design exports").
- **HTML 파일:** GitHub 화면에서는 HTML이 그려지지 않아요. Pages 주소를 쓰거나, 파일을 내려받아(Raw → 저장) 브라우저로 열어요.
- **ChatGPT:** GitHub 연결 후 이 저장소의 `design` 브랜치를 고르고, `AGENTS.md`를 먼저 읽게 해요. 그림은 `design/exports/screens/*.jpg`를 첨부하거나 `screens.md`를 읽게 하면 돼요.

## 고치는 법

1. 원본 파일을 고쳐요(위 표의 오른쪽 칸). 이 폴더의 파일은 다시 만들어지는 결과물이라 직접 고치지 않아요.
2. 결과물은 `design`에 합쳐지면 GitHub Actions가 다시 만들어요. 직접 확인하려면(Node 22):
   ```bash
   cd app-preview
   npm install
   npx playwright install chromium
   npm run build
   npm run export
   ```
3. 브랜치를 새로 만들어 올리고 `design`으로 PR을 열어요.
4. Claude 쪽 아티팩트(캔버스, 미리보기, 디자인 시스템)는 저장소가 원본이에요. PR이 합쳐지면 Claude가 저장소 내용을 아티팩트에 다시 올려요. 아티팩트에서 직접 고친 내용은 Claude가 먼저 저장소로 내려받아 PR과 겹치지 않게 맞춰요.

## 지금 상태 (2026-12-30)

- 캔버스 페이지 4 "출시 다듬기"가 가장 최근 방향이에요(토큰 v4, SUIT). 페이지 1은 비어 있고, 지금 쓰는 화면은 페이지 3에 흐름 순서대로 있어요.
- 디자인 시스템 아티팩트의 브랜드북 페이지는 아직 토큰 v3 기준이에요. 저장소의 `tokens.json`(v4)이 최신이에요.
