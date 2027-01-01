// Claude 밖에서도 디자인을 볼 수 있게 내보내요(design/exports/).
//   - preview.html: 앱 미리보기 한 파일(브라우저로 열기)
//   - screens/*.jpg: 캔버스의 모든 화면 그림
//   - flow.html: 캔버스 페이지처럼 화면을 배치하고 화살표로 이은 흐름 지도
//   - screens.md: GitHub에서 바로 보이는 화면 목록(그림 포함)
//   - design-system.html: 토큰(색, 글자, 간격, 모서리, 크기, 움직임)과 컴포넌트 미리보기
// 쓰는 법: cd app-preview && npm run build && node scripts/export-gallery.cjs
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.join(__dirname, '../..');
const CANVAS = path.join(ROOT, 'design/canvas');
const SYSTEM = path.join(ROOT, 'design/system');
const OUT = path.join(ROOT, 'design/exports');
const DIST = path.join(__dirname, '../dist/artifact.html');
const canvas = JSON.parse(fs.readFileSync(path.join(CANVAS, 'canvas.json'), 'utf8'));
const pageName = Object.fromEntries((canvas.pages || []).map((p) => [p.id, p.name]));
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

async function main() {
  fs.mkdirSync(path.join(OUT, 'screens'), { recursive: true });
  fs.copyFileSync(DIST, path.join(OUT, 'preview.html'));

  const boards = Object.entries(canvas.boards)
    .map(([file, b]) => ({ file, name: file.replace('.dc.html', ''), ...b, page: b.page || 'p1' }))
    .filter((b) => !b.name.startsWith('Flow-'));

  const browser = await chromium.launch();
  const phone = await (await browser.newContext({ viewport: { width: 390, height: 888 }, reducedMotion: 'reduce' })).newPage();
  await phone.goto('file://' + DIST);
  await phone.waitForTimeout(600);
  for (const b of boards) {
    const out = path.join(OUT, 'screens', b.name + '.jpg');
    if (b.w === 390 && b.h === 844) {
      await phone.evaluate((n) => { location.hash = '/' + n; }, b.name);
      await phone.waitForTimeout(800);
      await phone.screenshot({ path: out, type: 'jpeg', quality: 82, clip: { x: 0, y: 44, width: 390, height: 844 } });
    } else {
      // 화면이 아닌 큰 보드(상태표, 로고 등)는 보드 HTML만 따로 그려요
      const src = fs.readFileSync(path.join(CANVAS, b.file), 'utf8');
      const m = /<\/helmet>\s*([\s\S]*)<\/x-dc>/.exec(src);
      if (!m || /\{\{/.test(m[1])) continue;
      const css = ['modudolbom.css', 'r.css', 'v2.css'].filter((f) => fs.existsSync(path.join(CANVAS, f)))
        .map((f) => `<link rel="stylesheet" href="file://${path.join(CANVAS, f)}">`).join('');
      const tmp = path.join(OUT, '.tmp.html');
      fs.writeFileSync(tmp, `<!doctype html><html lang="ko"><head><meta charset="utf-8"><base href="file://${CANVAS}/">${css}<style>body{margin:0}</style></head><body>${m[1]}</body></html>`);
      const p = await (await browser.newContext({ viewport: { width: b.w, height: b.h }, reducedMotion: 'reduce' })).newPage();
      await p.goto('file://' + tmp);
      await p.waitForTimeout(500);
      await p.screenshot({ path: out, type: 'jpeg', quality: 82, clip: { x: 0, y: 0, width: b.w, height: b.h } });
      fs.unlinkSync(tmp);
    }
    b.img = 'screens/' + b.name + '.jpg';
  }

  // 흐름 지도: 페이지마다 캔버스 위치 그대로, 화살표는 Flow-*.dc.html에서
  const pages = (canvas.pages || [{ id: 'p1', name: '페이지 1' }]).filter((p) => boards.some((b) => b.page === p.id && b.img));
  let sections = '';
  for (const pg of pages) {
    const list = boards.filter((b) => b.page === pg.id && b.img);
    const lines = Object.entries(canvas.boards).filter(([f, b]) => f.startsWith('Flow-') && (b.page || 'p1') === pg.id);
    const notes = Object.values(canvas.notes || {}).filter((n) => (n.page || 'p1') === pg.id && n.kind === 'title1');
    const all = [...list, ...lines.map(([, b]) => b), ...notes.map((n) => ({ x: n.x, y: n.y, w: n.maxW || 1000, h: 90 }))];
    const minX = Math.min(...all.map((b) => b.x)), minY = Math.min(...all.map((b) => b.y));
    const maxX = Math.max(...all.map((b) => b.x + b.w)), maxY = Math.max(...all.map((b) => b.y + b.h));
    let inner = '';
    for (const [f, b] of lines) {
      const m = /<\/helmet>\s*([\s\S]*)<\/x-dc>/.exec(fs.readFileSync(path.join(CANVAS, f), 'utf8'));
      if (m) inner += `<div style="position:absolute;left:${b.x - minX}px;top:${b.y - minY}px">${m[1]}</div>`;
    }
    for (const n of notes) inner += `<div class="note" style="left:${n.x - minX}px;top:${n.y - minY}px;max-width:${n.maxW || 1800}px">${esc(n.text)}</div>`;
    for (const b of list) inner += `<a class="board" href="${b.img}" style="left:${b.x - minX}px;top:${b.y - minY}px;width:${b.w}px"><span>${esc(b.title || b.name)}</span><img src="${b.img}" width="${b.w}" height="${b.h}" alt="${esc(b.title || b.name)}" loading="lazy"></a>`;
    sections += `<section><h2>${esc(pg.name)}</h2><div class="map" data-w="${maxX - minX}" data-h="${maxY - minY + 60}"><div class="plane" style="width:${maxX - minX}px;height:${maxY - minY + 60}px">${inner}</div></div></section>`;
  }
  fs.writeFileSync(path.join(OUT, 'flow.html'), `<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>모두돌봄 흐름</title>
<style>body{margin:0;background:#f2f3f2;font-family:-apple-system,"Apple SD Gothic Neo",sans-serif;color:#1d211f}header{position:sticky;top:0;z-index:2;display:flex;gap:12px;align-items:center;padding:12px 20px;background:#fff;box-shadow:0 1px 0 #e3e5e3}header b{flex:1}button{height:36px;padding:0 14px;border:0;border-radius:18px;background:#eceeec;font:inherit;cursor:pointer}
section{padding:24px 20px}h2{margin:0 0 12px;font-size:20px}.map{position:relative;overflow:hidden}.plane{position:relative;transform-origin:0 0}.board{position:absolute;display:block;color:inherit;text-decoration:none}.board span{position:absolute;bottom:100%;left:0;margin-bottom:8px;font-size:20px;font-weight:600;white-space:nowrap}.board img{display:block;border-radius:12px;box-shadow:0 2px 12px rgba(0,0,0,.08);background:#fff}.note{position:absolute;font-size:72px;font-weight:800;line-height:1.1}</style></head>
<body><header><b>모두돌봄 흐름 (캔버스에서 내보냄)</b><button type="button" onclick="z(-1)">작게</button><button type="button" onclick="z(1)">크게</button></header>${sections}
<script>let s=0.2;function apply(){document.querySelectorAll('.map').forEach(m=>{const p=m.firstElementChild;p.style.transform='scale('+s+')';m.style.width=(m.dataset.w*s)+'px';m.style.height=(m.dataset.h*s)+'px';});}function z(d){s=Math.min(1,Math.max(0.08,s*(d>0?1.4:1/1.4)));apply();}apply();</script></body></html>`);

  // GitHub에서 바로 보이는 목록
  let md = `# 화면 목록\n\n캔버스(${canvas.title})에서 내보낸 그림이에요. 화면을 고치려면 \`design/canvas/<이름>.dc.html\`을 고쳐요. 흐름 지도는 [flow.html](flow.html), 눌러 보는 미리보기는 [preview.html](preview.html)이에요(내려받아 브라우저로 열어요).\n`;
  for (const pg of pages) {
    md += `\n## ${pg.name}\n\n| 화면 | 파일 |\n|---|---|\n`;
    for (const b of boards.filter((x) => x.page === pg.id && x.img).sort((a, c) => a.y - c.y || a.x - c.x)) {
      md += `| <img src="${b.img}" width="${b.w === 390 ? 180 : 360}" alt=""><br>${(b.title || b.name).replace(/\|/g, '/')} | \`design/canvas/${b.file}\` |\n`;
    }
  }
  fs.writeFileSync(path.join(OUT, 'screens.md'), md);

  // 디자인 시스템 한 장
  const t = JSON.parse(fs.readFileSync(path.join(SYSTEM, 'tokens.json'), 'utf8'));
  const swatch = (c) => `<div class="sw"><i style="background:${c.value.light}"></i><i style="background:${c.value.dark}"></i><b>${esc(c.name)}</b><small>${esc(c.usage || '')}</small></div>`;
  const types = t.type.groups.map((g) => `<h3>${esc(g.name)}</h3>` + g.styles.map((s) => `<div class="ty"><span style="font-size:${s.fontSize};line-height:${s.lineHeight};font-weight:${s.fontWeight};letter-spacing:${s.letterSpacing || 0}px">${esc(s.sample || '이웃과 나란히 걷는 산책')}</span><small>${esc(s.name)} · ${s.fontSize}/${s.lineHeight} · ${s.fontWeight}${s.letterSpacing ? ' · ' + s.letterSpacing + 'px' : ''}</small></div>`).join('')).join('');
  const table = (g) => `<table>${g.tokens.map((x) => `<tr><td><b>${esc(x.name)}</b></td><td>${esc(typeof x.value === 'object' ? JSON.stringify(x.value) : x.value)}</td><td>${esc(x.usage || '')}</td></tr>`).join('')}</table>`;
  const comps = fs.readdirSync(path.join(SYSTEM, 'components')).filter((d) => fs.existsSync(path.join(SYSTEM, 'components', d, 'preview.html')))
    .map((d) => {
      const html = fs.readFileSync(path.join(SYSTEM, 'components', d, 'preview.html'), 'utf8');
      const body = (/<body>([\s\S]*)<\/body>/.exec(html) || [])[1] || '';
      return `<h3>${esc(d)}</h3><div class="card">${body}</div>`;
    }).join('');
  const font = fs.readFileSync(path.join(SYSTEM, 'fonts/SUIT-Variable.woff2')).toString('base64');
  const bundle = fs.readFileSync(path.join(SYSTEM, 'components/bundle.css'), 'utf8').replace(/url\([^)]*SUIT-Variable\.woff2[^)]*\)/g, `url(data:font/woff2;base64,${font})`);
  const tokcss = fs.readFileSync(path.join(ROOT, 'design/tokens.css'), 'utf8');
  fs.writeFileSync(path.join(OUT, 'design-system.html'), `<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>모두돌봄 디자인 시스템</title>
<style>@font-face{font-family:"SUIT";src:url(data:font/woff2;base64,${font}) format("woff2");font-weight:100 900}${tokcss}\n${bundle}
body{margin:0;background:#fff;color:#1d211f;font-family:"SUIT",sans-serif}main{max-width:1080px;margin:0 auto;padding:48px 20px 96px}h1{font-size:30px;line-height:40px;margin:0 0 8px}h2{margin:56px 0 16px;font-size:22px}h3{margin:28px 0 12px;font-size:16px;color:#4d5450}
.sws{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:16px}.sw{display:grid;grid-template-columns:28px 28px 1fr;gap:4px 10px;align-items:center}.sw i{width:28px;height:28px;border-radius:8px;box-shadow:inset 0 0 0 1px rgba(0,0,0,.08)}.sw b{font-size:13px}.sw small{grid-column:1/-1;color:#666b68;font-size:12px;line-height:16px}
.ty{display:flex;flex-direction:column;gap:4px;padding:12px 0;border-bottom:1px solid #eceeec}.ty small{color:#666b68;font-size:12px}table{border-collapse:collapse;width:100%;font-size:14px}td{padding:8px 12px 8px 0;border-bottom:1px solid #eceeec;vertical-align:top}.card{padding:24px;border-radius:16px;box-shadow:inset 0 0 0 1px #e3e5e3;overflow:auto}</style></head>
<body><main><h1>모두돌봄 디자인 시스템</h1><p>design/system/tokens.json v${t.version}에서 만들었어요. 색 견본은 왼쪽이 라이트, 오른쪽이 다크예요. 규칙은 DESIGN.md, 컴포넌트 크기와 상태는 design/system/components.md에 있어요.</p>
<h2>색</h2><div class="sws">${t.color.tokens.map(swatch).join('')}</div>
<h2>글자 (SUIT)</h2>${types}
<h2>간격</h2>${table(t.spacing)}<h2>모서리</h2>${table(t.radius)}<h2>크기</h2>${table(t.size)}${t.motion ? '<h2>움직임</h2>' + table(t.motion) : ''}
<h2>컴포넌트 미리보기</h2>${comps}</main></body></html>`);

  // 첫 화면(GitHub Pages 주소로 열면 보이는 곳)
  fs.writeFileSync(path.join(OUT, 'index.html'), `<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>모두돌봄 디자인</title>
<style>body{margin:0;background:#fff;color:#1d211f;font-family:-apple-system,"Apple SD Gothic Neo",sans-serif}main{max-width:560px;margin:0 auto;padding:56px 20px}h1{margin:0 0 8px;font-size:30px;line-height:40px}p{margin:0 0 32px;color:#666b68;line-height:24px}a{display:block;padding:20px;margin-bottom:12px;border-radius:16px;box-shadow:inset 0 0 0 1px #e3e5e3;color:inherit;text-decoration:none}a b{display:block;font-size:17px;line-height:24px}a span{display:block;margin-top:4px;color:#666b68;font-size:14px;line-height:20px}small{color:#8a8f8c}</style></head>
<body><main><h1>모두돌봄 디자인</h1><p>저장소 design 브랜치에서 자동으로 만든 화면이에요. 고치는 법은 저장소의 AGENTS.md와 design/exports/README.md에 있어요.</p>
<a href="docs/start/index.html"><b>디자인 사전</b><span>새 화면을 만들 때 펴 보는 사전. 원칙, 바탕 값, 부품, 패턴, 화면 템플릿</span></a>
<a href="preview.html"><b>앱 미리보기</b><span>휴대폰처럼 눌러 보는 화면. 왼쪽 위 목록에서 화면을 골라요</span></a>
<a href="flow.html"><b>화면 흐름</b><span>캔버스 페이지처럼 배치하고 화살표로 이은 흐름 지도</span></a>
<a href="design-system.html"><b>디자인 시스템</b><span>색, 글자, 간격, 모서리, 크기, 움직임과 컴포넌트</span></a></main></body></html>`);

  await browser.close();
  console.log(`exports: ${boards.filter((b) => b.img).length} screens, ${pages.length} flow pages`);
}
main();
