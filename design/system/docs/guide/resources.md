# 자료

> **이 문서를 읽고 나면**
> - 토큰, 아이콘, 로고, 기록 파일이 어디 있는지 알 수 있어요.
> - 사이트와 AI 도구가 읽는 주소를 알 수 있어요.

## 토큰

| 파일 | 누가 쓰나 |
|---|---|
| `design/system/tokens.json` | 원본. 색, 글자, 간격, 모서리, 크기, 움직임. 바꾸면 `version`을 올려요 |
| `design/tokens.css` | 캔버스와 미리보기가 불러 쓰는 CSS 변수 |
| `app/src/theme/tokens.ts` (`app` 브랜치) | 앱이 쓰는 값. `npm run gen:tokens`로 `tokens.json`에서 만들어요 |
| 디자인 시스템 아티팩트 | 토큰을 보고 고치는 페이지. 저장소와 같은 값으로 맞춰 둬요 |

## 아이콘

`design/system/icons/`에 Lucide(ISC 라이선스) 선 아이콘을 모아 뒀어요. 사전 글과 미리보기에서는 `{{icon:이름}}`으로 불러요.

```preview
<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:20px 12px;text-align:center;font:400 13px/19px var(--font-sans);color:var(--fg-neutral-muted)">
<span>{{icon:alert}}<br>alert</span><span>{{icon:bell}}<br>bell</span><span>{{icon:calendar}}<br>calendar</span><span>{{icon:camera}}<br>camera</span><span>{{icon:check}}<br>check</span>
<span>{{icon:chevron-down}}<br>chevron-down</span><span>{{icon:chevron-left}}<br>chevron-left</span><span>{{icon:chevron-right}}<br>chevron-right</span><span>{{icon:dog}}<br>dog</span><span>{{icon:footprints}}<br>footprints</span>
<span>{{icon:heart}}<br>heart</span><span>{{icon:mail}}<br>mail</span><span>{{icon:map-pin}}<br>map-pin</span><span>{{icon:menu}}<br>menu</span><span>{{icon:message}}<br>message</span>
<span>{{icon:paw}}<br>paw</span><span>{{icon:plus}}<br>plus</span><span>{{icon:users}}<br>users</span><span>{{icon:x}}<br>x</span>
</div>
```

## 로고와 사진

| 파일 | 담긴 것 |
|---|---|
| `design/brand/logo/` | 마크, 락업, 워드마크, 앱 아이콘과 쓰는 규칙 |
| `assets/photos/` | 시안에 쓰는 강아지 사진 네 장(보리, 콩이, 두부, 구름) |

## 기록과 기준

| 파일 | 담긴 것 |
|---|---|
| `design/CHANGELOG.md` | 바꾼 것을 날짜순으로 |
| `design/versions.txt` | 버전마다의 커밋 |
| `DESIGN.md` | 확정된 규칙 요약 |
| `design/system/quality-bar.md` | 출시 기준, 한국 앱 비교, 실측 |
| `design/system/components.md` | 앱으로 옮기는 부품 규격(사전의 부품 장으로 옮겨 가는 중) |
| `design/system/dictionary-plan.md` | 이 사전의 계획 |

## 사이트와 AI 주소

| 주소 | 무엇 |
|---|---|
| `https://soonwoo1112-prog.github.io/ModuDolbom/` | 디자인 사이트 첫 화면 |
| `https://soonwoo1112-prog.github.io/ModuDolbom/docs/` | 이 사전 |
| `https://soonwoo1112-prog.github.io/ModuDolbom/docs/llms.txt` | AI 도구용 목차. 장마다 마크다운 주소가 있어요 |
| `https://soonwoo1112-prog.github.io/ModuDolbom/docs/llms-full.txt` | 채워진 장 전체를 한 파일로 |
