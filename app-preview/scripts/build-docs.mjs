// 디자인 사전: design/system/docs/*.md → design/exports/docs/ (GitHub Pages)
// 쓰는 법: design/system/docs/guide/writing-pages.md
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { marked } from 'marked';
import { makeDirectives } from './docs-site/directives.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const SRC = path.join(ROOT, 'design/system/docs');
const OUT = path.join(ROOT, 'design/exports/docs');
const ICONS = path.join(ROOT, 'design/system/icons');
const SITE_URL = 'https://soonwoo1112-prog.github.io/ModuDolbom/docs/';

const nav = JSON.parse(fs.readFileSync(path.join(SRC, 'nav.json'), 'utf8'));
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// ---------- 목차를 한 줄로 ----------
const pages = [];
for (const s of nav.sections) {
  const groups = s.groups ? s.groups : [{ title: null, pages: s.pages }];
  for (const g of groups) for (const p of g.pages) pages.push({ ...p, section: s.id, sectionTitle: s.title, group: g.title, url: `${s.id}/${p.slug}.html` });
}

// ---------- 아이콘 ----------
const iconCache = {};
function icon(name) {
  if (!(name in iconCache)) {
    const f = path.join(ICONS, `${name}.svg`);
    iconCache[name] = fs.existsSync(f)
      ? fs.readFileSync(f, 'utf8').trim().replace(/<svg\b[^>]*>/, (m) => `<svg class="i" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">`).replace(/stroke="#000000"/g, 'stroke="currentColor"')
      : null;
  }
  return iconCache[name];
}
const withIcons = (s) => s.replace(/\{\{icon:([a-z0-9-]+)\}\}/g, (m, n) => icon(n) ?? m);

// ---------- 미리보기 ----------
const PREVIEW_CSS = ['tokens.css', 'bundle.css', 'modudolbom.css', 'r.css'];
function frame(html, kind, caption) {
  const body = withIcons(html.trim());
  const doc = `<!doctype html><html lang="ko" data-theme="light"><head><meta charset="utf-8"><base href="ASSETS_BASE">${PREVIEW_CSS.map((c) => `<link rel="stylesheet" href="${c}">`).join('')}<style>[hidden]{display:none!important}html,body{margin:0;background:var(--bg-layer-default)}.r.pv{width:auto;height:auto;overflow:visible;padding:24px 20px}</style></head><body><div class="r pv">${body}</div><script>const s=()=>parent.postMessage({pv:frameElement&&frameElement.dataset.id,h:document.body.getBoundingClientRect().height},'*');new ResizeObserver(s).observe(document.body);addEventListener('load',s);document.addEventListener('click',e=>{const a=e.target.closest('a');if(a)e.preventDefault();const p=e.target.closest('[data-pick]');if(p){const g=p.dataset.pick;document.querySelectorAll('[data-pick="'+g+'"]').forEach(x=>x.setAttribute(x.hasAttribute('aria-pressed')?'aria-pressed':'aria-checked',String(x===p)));document.querySelectorAll('[data-when="'+g+'"]').forEach(x=>{x.hidden=x.dataset.is!==p.dataset.val})}const t=e.target.closest('[data-toggle]');if(t){const k=t.hasAttribute('aria-pressed')?'aria-pressed':'aria-checked';t.setAttribute(k,String(t.getAttribute(k)!=='true'))}const o=e.target.closest('[data-open]');if(o){const d=document.querySelector(o.dataset.open);if(d)d.hidden=false}const c=e.target.closest('[data-close]');if(c&&(c===e.target||!c.hasAttribute('data-self'))){const d=c.closest('[data-layer]');if(d)d.hidden=true}s()});</script></body></html>`;
  const label = kind === 'do' ? `<div class="dd-label dd-label--do">${icon('check')}해요</div>` : kind === 'dont' ? `<div class="dd-label dd-label--dont">${icon('x')}하지 마요</div>` : '';
  const cap = caption ? `<p class="dd-cap">${esc(caption)}</p>` : '';
  return `<figure class="pv-box pv-box--${kind}">${label}<iframe class="pv-frame" title="${esc(caption || '미리보기')}" loading="lazy" data-srcdoc="${esc(doc)}"></iframe>${cap}<details class="pv-code"><summary>코드 보기</summary><pre><code>${esc(html.trim())}</code></pre></details></figure>`;
}

// ---------- 마크다운 ----------
let toc = [];
const slugify = (t) => t.replace(/<[^>]+>/g, '').trim().toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');
marked.use({
  gfm: true,
  renderer: {
    code({ text, lang }) {
      const [kind, ...rest] = (lang || '').trim().split(/\s+/);
      if (kind === 'preview' || kind === 'do' || kind === 'dont') return frame(text, kind, rest.join(' '));
      const iconNote = /\{\{icon:[a-z0-9-]+\}\}/.test(text) ? '<p class="code-note"><code>{{icon:이름}}</code> 자리에는 <code>design/system/icons/이름.svg</code>의 내용을 넣어요(앱은 <code>&lt;Icon name="이름" /&gt;</code>).</p>' : '';
      return `<pre class="code"><code>${esc(text)}</code></pre>${iconNote}`;
    },
    heading({ tokens, depth }) {
      const inner = this.parser.parseInline(tokens);
      if (depth === 1) return `<h1>${inner}</h1>`;
      const id = slugify(inner) || `h-${toc.length}`;
      if (depth <= 3) toc.push({ depth, id, text: inner.replace(/<[^>]+>/g, '') });
      return `<h${depth} id="${id}"><a class="anchor" href="#${id}" aria-label="이 제목으로 가는 링크">#</a>${inner}</h${depth}>`;
    },
    blockquote({ tokens }) {
      const inner = this.parser.parse(tokens);
      const goal = /이 문서를 읽고 나면/.test(inner);
      return `<blockquote${goal ? ' class="goal"' : ''}>${inner}</blockquote>`;
    },
    table(token) {
      const head = token.header.map((c) => `<th>${this.parser.parseInline(c.tokens)}</th>`).join('');
      const rows = token.rows.map((r) => `<tr>${r.map((c) => `<td>${this.parser.parseInline(c.tokens)}</td>`).join('')}</tr>`).join('');
      return `<div class="tbl"><table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>`;
    },
  },
});

// 해요 / 하지 마요가 이어지면 나란히
const pairDoDont = (html) => html.replace(/(<figure class="pv-box pv-box--do">[\s\S]*?<\/figure>)\s*(<figure class="pv-box pv-box--dont">[\s\S]*?<\/figure>)/g, '<div class="dd-pair">$1$2</div>');

// ---------- 본문 ----------
function readPage(p) {
  const f = path.join(SRC, p.section, `${p.slug}.md`);
  if (p.status !== 'ready' || !fs.existsSync(f)) return null;
  return fs.readFileSync(f, 'utf8');
}
function plannedBody(p) {
  const stage = p.stage ? `${p.stage}단계` : '다음 단계';
  const tier = p.tier === 'core' ? '핵심 부품이라 템플릿의 14칸을 모두 채우고, 눌러 보는 미리보기를 달아요.' : p.tier === 'basic' ? '템플릿의 기본 칸(요약, 쓰임, 구조, 속성, 상태, 치수, 해요 / 하지 마요, 가져다 쓰기, 쓰인 화면)을 채워요.' : '';
  const plan = p.plan ? `<h2 id="담을-내용">담을 내용</h2><ul>${p.plan.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : '';
  const tpl = p.section === 'components' ? 'component' : p.section === 'foundations' || p.section === 'brand' ? 'foundation' : 'pattern';
  toc = plan ? [{ depth: 2, id: '담을-내용', text: '담을 내용' }] : [];
  return `<h1>${esc(p.title)}</h1><p class="lede">${esc(p.summary)}</p><div class="soon"><b>준비 중이에요</b><span>이 장은 ${stage}에서 채워요. ${tier}</span></div>${plan}<p class="muted">쓰는 법: <a href="../guide/writing-pages.html">한 장 쓰는 법</a> · 템플릿: <code>design/system/docs/_templates/${tpl}.md</code></p>`;
}

// ---------- 틀 ----------
function sidebar(cur) {
  let h = '';
  for (const s of nav.sections) {
    h += `<div class="nv-sec"><p class="nv-title">${esc(s.title)}</p>`;
    const groups = s.groups ? s.groups : [{ title: null, pages: s.pages }];
    for (const g of groups) {
      if (g.title) h += `<p class="nv-group">${esc(g.title)}</p>`;
      h += '<ul>';
      for (const p of g.pages) {
        const url = `${s.id}/${p.slug}.html`;
        const on = cur && cur.url === url;
        h += `<li><a href="../${url}"${on ? ' aria-current="page"' : ''}${p.status !== 'ready' ? ' data-soon' : ''}>${esc(p.title)}${p.status !== 'ready' ? '<small>준비 중</small>' : ''}</a></li>`;
      }
      h += '</ul>';
    }
    h += '</div>';
  }
  return h;
}
function layout(p, body, tocList) {
  const i = pages.indexOf(p);
  const prev = pages[i - 1], next = pages[i + 1];
  const pn = `<nav class="pn" aria-label="이전, 다음 장">${prev ? `<a class="pn-prev" href="../${prev.url}">${icon('chevron-left')}<span><small>이전</small>${esc(prev.title)}</span></a>` : '<span></span>'}${next ? `<a class="pn-next" href="../${next.url}"><span><small>다음</small>${esc(next.title)}</span>${icon('chevron-right')}</a>` : '<span></span>'}</nav>`;
  const tocH = tocList.length > 1 ? `<aside class="toc" aria-label="이 장의 내용"><p>이 장의 내용</p><ul>${tocList.map((t) => `<li class="d${t.depth}"><a href="#${t.id}">${esc(t.text)}</a></li>`).join('')}</ul></aside>` : '<aside class="toc"></aside>';
  const crumb = `${esc(p.sectionTitle)}${p.group ? ` · ${esc(p.group)}` : ''}`;
  const md = p.status === 'ready' ? ` · <a href="${p.slug}.md">마크다운</a>` : '';
  return `<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(p.title)} · 모두돌봄 디자인 사전</title><meta name="description" content="${esc(p.summary)}"><link rel="stylesheet" href="../assets/tokens.css"><link rel="stylesheet" href="../assets/site.css"><link rel="alternate" type="text/markdown" href="${p.slug}.md"></head>
<body><a class="skip" href="#main">본문으로 가기</a>
<header class="top"><button class="menu" type="button" aria-label="목차 열기" aria-expanded="false">${icon('menu')}</button><a class="brand" href="../start/index.html"><img src="../assets/mark.svg" alt="" width="28" height="28"><span>모두돌봄 디자인 사전</span></a><div class="search"><input type="search" placeholder="사전에서 찾기" aria-label="사전에서 찾기" autocomplete="off"><ul class="results" hidden></ul></div><a class="top-link" href="../../index.html">디자인 사이트</a></header>
<div class="wrap"><nav class="side" aria-label="사전 목차">${sidebar(p)}</nav>
<main id="main" class="doc"><p class="crumb">${crumb}</p>${p.note ? body.replace('</h1>', `</h1><p class="note-bar">${icon('alert')}<span>${esc(p.note)}</span></p>`) : body}<p class="meta">원본: <code>design/system/docs/${p.section}/${p.slug}.md</code>${md}</p>${pn}</main>${tocH}</div>
<script src="../assets/search-index.js"></script><script src="../assets/site.js"></script></body></html>`;
}

// ---------- 만들기 ----------
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, 'assets/fonts'), { recursive: true });
const copy = (from, to) => fs.copyFileSync(path.join(ROOT, from), path.join(OUT, to));
copy('design/tokens.css', 'assets/tokens.css');
copy('design/canvas/ds/modudolbom/components/bundle.css', 'assets/bundle.css');
copy('design/canvas/modudolbom.css', 'assets/modudolbom.css');
copy('design/canvas/r.css', 'assets/r.css');
copy('design/system/fonts/SUIT-Variable.woff2', 'assets/fonts/SUIT-Variable.woff2');
copy('design/canvas/img/logo/mark.svg', 'assets/mark.svg');
fs.cpSync(path.join(ROOT, 'design/canvas/img'), path.join(OUT, 'assets/img'), { recursive: true });
copy('app-preview/scripts/docs-site/site.css', 'assets/site.css');
copy('app-preview/scripts/docs-site/site.js', 'assets/site.js');

const directives = makeDirectives(ROOT, path.join(OUT, 'assets'));
const index = [];
const full = [];
let ready = 0;
for (const p of pages) {
  toc = [];
  const md = readPage(p);
  let body;
  if (md) {
    ready++;
    body = pairDoDont(marked.parse(withIconsOutsideCode(directives(md, icon))));
    const dir = path.join(OUT, p.section);
    fs.mkdirSync(dir, { recursive: true });
    const mdOut = directives.md(md);
    fs.writeFileSync(path.join(dir, `${p.slug}.md`), mdOut);
    full.push(`\n\n---\n\n<!-- ${SITE_URL}${p.url} -->\n\n${mdOut.trim()}`);
  } else body = plannedBody(p);
  const text = (md || p.summary).replace(/```[\s\S]*?```/g, ' ').replace(/[#>*|`\-\[\]()]/g, ' ').replace(/\s+/g, ' ').slice(0, 600);
  index.push({ t: p.title, s: p.summary, u: p.url, sec: p.sectionTitle + (p.group ? ` · ${p.group}` : ''), h: toc.map((x) => x.text), x: text, r: p.status === 'ready' });
  const html = layout(p, body, toc);
  fs.mkdirSync(path.join(OUT, p.section), { recursive: true });
  fs.writeFileSync(path.join(OUT, p.url), html);
}
// 글 안의 아이콘(미리보기 밖)은 인라인 코드 안에서는 바꾸지 않아요
function withIconsOutsideCode(md) {
  return md.split(/(```[\s\S]*?```|`[^`\n]*`)/g).map((part, i) => {
    if (i % 2 === 1) return part.startsWith('```') && /^```(preview|do|dont)\b/.test(part) ? part : part;
    return withIcons(part);
  }).join('');
}
fs.writeFileSync(path.join(OUT, 'assets/search-index.js'), `window.DOCS_INDEX=${JSON.stringify(index)};`);
fs.writeFileSync(path.join(OUT, 'index.html'), `<!doctype html><meta charset="utf-8"><title>모두돌봄 디자인 사전</title><meta http-equiv="refresh" content="0; url=start/index.html"><a href="start/index.html">모두돌봄 디자인 사전</a>`);

// ---------- AI 도구용 ----------
let llms = `# 모두돌봄 디자인 사전\n\n> 모두돌봄(동네 이웃끼리 반려견 산책을 맡기고 맡는 앱)의 디자인 결정을 모은 사전이에요. 새 화면을 만들 때 이 사전의 부품, 값, 문구, 움직임을 조합해요. 장마다 마크다운 주소가 있어요. 준비 중인 장은 제목과 요약만 있어요.\n\n- 전체 글(채워진 장): ${SITE_URL}llms-full.txt\n- 원본 저장소: https://github.com/soonwoo1112-prog/ModuDolbom (design 브랜치, design/system/docs)\n- 토큰 원본: https://github.com/soonwoo1112-prog/ModuDolbom/blob/design/design/system/tokens.json\n`;
for (const s of nav.sections) {
  llms += `\n## ${s.title}\n\n`;
  const groups = s.groups ? s.groups : [{ title: null, pages: s.pages }];
  for (const g of groups) {
    if (g.title) llms += `\n### ${g.title}\n\n`;
    for (const p of g.pages) llms += p.status === 'ready' ? `- [${p.title}](${SITE_URL}${s.id}/${p.slug}.md): ${p.summary}\n` : `- ${p.title} (준비 중, ${p.stage ?? '?'}단계): ${p.summary}\n`;
  }
}
fs.writeFileSync(path.join(OUT, 'llms.txt'), llms);
fs.writeFileSync(path.join(OUT, 'llms-full.txt'), `# 모두돌봄 디자인 사전 (채워진 장 전체)\n\n목차: ${SITE_URL}llms.txt${full.join('')}\n`);
console.log(`docs: ${pages.length}장 (채움 ${ready}, 준비 중 ${pages.length - ready}) → design/exports/docs`);
