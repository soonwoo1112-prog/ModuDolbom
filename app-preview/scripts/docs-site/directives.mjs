// 사전 글 안의 {{...}} 표시를 tokens.json과 파일에서 그린 표와 견본으로 바꿔요.
// 값이 바뀌면 사전도 같이 바뀌게, 글에는 값을 직접 쓰지 않아요.
import fs from 'node:fs';
import path from 'node:path';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// ---------- 색 계산(대비) ----------
function oklchToRgb(str) {
  const m = /oklch\(\s*([\d.]+)%?\s+([\d.]+)\s+([\d.]+)/.exec(str);
  if (!m) return null;
  const L = parseFloat(m[1]) / (str.includes('%') ? 100 : 1), C = parseFloat(m[2]), h = (parseFloat(m[3]) * Math.PI) / 180;
  const a = C * Math.cos(h), b = C * Math.sin(h);
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b, m_ = L - 0.1055613458 * a - 0.0638541728 * b, s_ = L - 0.0894841775 * a - 1.291485548 * b;
  const l = l_ ** 3, mm = m_ ** 3, s = s_ ** 3;
  return [4.0767416621 * l - 3.3077115913 * mm + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * mm - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * mm + 1.707614701 * s].map((v) => Math.min(1, Math.max(0, v)));
}
function hexToRgb(str) {
  const m = /^#([0-9a-f]{6})([0-9a-f]{2})?$/i.exec(str);
  if (!m || m[2]) return null; // 투명한 색은 대비를 재지 않아요
  return [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
}
const lum = (lin) => 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
function linear(str) { return oklchToRgb(str) ?? hexToRgb(str); }
function contrast(a, b) {
  const x = linear(a), y = linear(b);
  if (!x || !y) return null;
  const [hi, lo] = [lum(x), lum(y)].sort((p, q) => q - p);
  return (hi + 0.05) / (lo + 0.05);
}

export function makeDirectives(ROOT, outAssets) {
  const T = JSON.parse(fs.readFileSync(path.join(ROOT, 'design/system/tokens.json'), 'utf8'));
  const themes = T.color.themes.map((t) => t.id);
  const all = Object.fromEntries(T.color.tokens.map((t) => [t.name, t]));
  const val = (t, th) => (typeof t.value === 'string' ? t.value : t.value[th] ?? t.value[themes[0]]);
  const resolve = (v, th) => { const m = /^\{(.+)\}$/.exec(v || ''); return m && all[m[1]] ? resolve(val(all[m[1]], th), th) : v; };

  // 글자 색이 놓이는 바탕(대비 계산용): usage에 적힌 bg 토큰이 있으면 그것, 없으면 화면 바탕
  const groundOf = (t) => {
    const m = /(bg-[a-z-]+)\s*위/.exec(t.usage || '');
    return m && all[m[1]] ? m[1] : 'bg-layer-default';
  };

  function colors(arg) {
    const prefixes = arg.split(',').map((s) => s.trim());
    const list = T.color.tokens.filter((t) => prefixes.some((p) => t.name === p || t.name.startsWith(p + '-') || (p.endsWith('*') && t.name.startsWith(p.slice(0, -1)))));
    const rows = list.map((t) => {
      const chips = themes.map((th) => `<span class="sw" style="background:${esc(resolve(val(t, th), th))}" title="${esc(th)}: ${esc(val(t, th))}"></span>`).join('');
      let cr = '';
      if (t.name.startsWith('fg-') || t.name.startsWith('stroke-')) {
        const g = groundOf(t);
        const rs = themes.map((th) => contrast(resolve(val(t, th), th), resolve(val(all[g], th), th)));
        if (rs.every((r) => r)) {
          const need = t.name.startsWith('stroke-') ? 3 : 4.5;
          const exempt = t.name === 'fg-disabled' || /장식|의미 없는/.test(t.usage || '');
          cr = rs.map((r, i) => `<span class="cr${r < need && !exempt ? ' cr--low' : ''}" title="${esc(themes[i])} · ${esc(g)} 위">${r.toFixed(1)}</span>`).join(' ');
        }
      }
      return `<tr><td class="sw-cell">${chips}</td><td><code>${esc(t.name)}</code></td><td>${esc(t.usage || '')}</td><td class="nowrap">${cr}</td></tr>`;
    }).join('');
    return `<div class="tbl tok"><table><thead><tr><th>${themes.map((th) => esc(T.color.themes.find((x) => x.id === th).name)).join(' · ')}</th><th>토큰</th><th>쓰는 곳</th><th>대비</th></tr></thead><tbody>${rows}</tbody></table></div>`;
  }

  function type(arg) {
    const groups = T.type.groups.filter((g) => !arg || arg.split(',').includes(g.name));
    return groups.map((g) => {
      const rows = g.styles.map((s) => {
        const ls = s.letterSpacing ? `${s.letterSpacing}px` : '0';
        const fam = `var(--font-${s.family || g.family || 'sans'})`;
        const sample = esc(s.sample || '이웃과 나란히 걷는 산책');
        return `<tr><td><div class="ts" style="font-family:${fam};font-size:${s.fontSize};line-height:${s.lineHeight};font-weight:${s.fontWeight};letter-spacing:${ls}">${sample}</div></td><td><code>${esc(s.name)}</code><br><span class="muted">${esc(s.fontSize)} / ${esc(s.lineHeight)} · ${esc(s.fontWeight)} · 자간 ${esc(ls)}</span></td><td>${esc((s.usage || '').replace(/\s*자간 [-\d.]+(px)?\.?/, ''))}</td></tr>`;
      }).join('');
      return `<div class="tbl tok"><table><thead><tr><th>견본</th><th>스타일</th><th>쓰는 곳</th></tr></thead><tbody>${rows}</tbody></table></div>`;
    }).join('');
  }

  const unused = (t) => /새로 쓰지 않음/.test(t.usage || '');
  function spacing() {
    const rows = T.spacing.tokens.map((t) => `<tr${unused(t) ? ' class="off"' : ''}><td class="bar-cell"><span class="bar" style="width:${parseFloat(t.value) * 2}px"></span></td><td><code>${esc(t.name)}</code></td><td class="nowrap">${esc(t.value)}</td><td>${esc(t.usage || '')}</td></tr>`).join('');
    return `<div class="tbl tok"><table><thead><tr><th>크기(2배)</th><th>토큰</th><th>값</th><th>쓰는 곳</th></tr></thead><tbody>${rows}</tbody></table></div>`;
  }
  function radius() {
    const rows = T.radius.tokens.map((t) => `<tr><td><span class="rad" style="border-radius:${esc(t.value)}"></span></td><td><code>${esc(t.name)}</code></td><td class="nowrap">${esc(t.value)}</td><td>${esc(t.usage || '')}</td></tr>`).join('');
    return `<div class="tbl tok"><table><thead><tr><th>모양</th><th>토큰</th><th>값</th><th>쓰는 곳</th></tr></thead><tbody>${rows}</tbody></table></div>`;
  }
  function plain(key) {
    const rows = T[key].tokens.map((t) => `<tr><td><code>${esc(t.name)}</code></td><td class="nowrap">${esc(typeof t.value === 'string' ? t.value : Object.entries(t.value).map(([k, v]) => `${k}: ${v}`).join(' · '))}</td><td>${esc(t.usage || '')}</td></tr>`).join('');
    return `<div class="tbl tok"><table><thead><tr><th>토큰</th><th>값</th><th>쓰는 곳</th></tr></thead><tbody>${rows}</tbody></table></div>`;
  }
  function curve(v) {
    const m = /cubic-bezier\(([^)]+)\)/.exec(v);
    if (!m) return '';
    const [x1, y1, x2, y2] = m[1].split(',').map(Number);
    const P = (x, y) => `${(x * 56 + 4).toFixed(1)} ${(60 - y * 52).toFixed(1)}`;
    return `<svg class="curve" viewBox="0 0 64 64" width="64" height="64" aria-hidden="true"><path d="M${P(0, 0)} L${P(1, 0)} M${P(0, 0)} L${P(0, 1)}" stroke="var(--stroke-neutral-subtle)" fill="none"/><path d="M${P(0, 0)} C${P(x1, y1)} ${P(x2, y2)} ${P(1, 1)}" stroke="currentColor" stroke-width="2" fill="none"/></svg>`;
  }
  function motion() {
    const rows = T.motion.tokens.map((t) => {
      const vis = t.name.startsWith('ease') ? curve(t.value) : t.name.startsWith('duration') ? `<span class="bar" style="width:${parseFloat(t.value) / 3}px"></span>` : '';
      return `<tr><td class="bar-cell">${vis}</td><td><code>${esc(t.name)}</code></td><td class="nowrap">${esc(t.value)}</td><td>${esc(t.usage || '')}</td></tr>`;
    }).join('');
    return `<div class="tbl tok"><table><thead><tr><th></th><th>토큰</th><th>값</th><th>쓰는 곳</th></tr></thead><tbody>${rows}</tbody></table></div>`;
  }
  function shadow() {
    const rows = T.shadow.tokens.map((t) => `<tr><td>${themes.map((th) => `<span class="shd" style="box-shadow:${esc(val(t, th))};background:${esc(resolve(val(all['bg-layer-floating'], th), th))}" title="${esc(th)}"></span>`).join('')}</td><td><code>${esc(t.name)}</code></td><td>${esc(t.usage || '')}</td></tr>`).join('');
    return `<div class="tbl tok"><table><thead><tr><th>라이트 · 다크</th><th>토큰</th><th>쓰는 곳</th></tr></thead><tbody>${rows}</tbody></table></div>`;
  }

  // 아이콘: 폴더의 파일 전부, 쓰는 곳은 icons/README.md 표에서
  function icons(iconFn) {
    const dir = path.join(ROOT, 'design/system/icons');
    const readme = fs.readFileSync(path.join(dir, 'README.md'), 'utf8');
    const use = {};
    for (const line of readme.split('\n')) {
      const m = /^\|\s*([a-z0-9, -]+?)\s*\|\s*(.+?)\s*\|$/.exec(line);
      if (m && !/^-+$/.test(m[1]) && m[1] !== '이름') m[1].split(',').forEach((n) => { use[n.trim()] = m[2]; });
    }
    const names = fs.readdirSync(dir).filter((f) => f.endsWith('.svg')).map((f) => f.slice(0, -4)).sort();
    return `<div class="ico-grid">${names.map((n) => `<div class="ico"><span class="ico-box">${iconFn(n)}</span><code>${esc(n)}</code><small>${esc(use[n] || '')}</small></div>`).join('')}</div>`;
  }

  // 로고: design/brand/logo의 파일을 그대로
  const logoDir = path.join(ROOT, 'design/brand/logo');
  fs.mkdirSync(path.join(outAssets, 'logo'), { recursive: true });
  for (const f of fs.readdirSync(logoDir)) if (/\.(svg|png)$/.test(f)) fs.copyFileSync(path.join(logoDir, f), path.join(outAssets, 'logo', f));
  function logo(arg) {
    const [file, bg = 'light', h = '96'] = arg.split(',').map((s) => s.trim());
    if (!fs.existsSync(path.join(logoDir, file))) return `<p class="muted">로고 파일을 찾지 못했어요: ${esc(file)}</p>`;
    return `<figure class="logo logo--${esc(bg)}"><img src="../assets/logo/${esc(file)}" alt="${esc(file)}" style="height:${esc(h)}px"><figcaption><code>design/brand/logo/${esc(file)}</code></figcaption></figure>`;
  }


  // 캔버스 화면 그림: design/exports/screens/*.jpg (npm run export가 다시 만들어요)
  function screens(arg) {
    const names = arg.split(',').map((x) => x.trim()).filter(Boolean);
    const shots = path.join(ROOT, 'design/exports/screens');
    return `<div class="shots">${names.map((n) => fs.existsSync(path.join(shots, n + '.jpg'))
      ? `<a class="shot" href="../../preview.html#/${esc(n)}"><img src="../../screens/${esc(n)}.jpg" alt="${esc(n)} 화면" loading="lazy" width="390" height="844"><code>${esc(n)}</code></a>`
      : `<span class="shot shot--missing"><code>${esc(n)}</code></span>`).join('')}</div>`;
  }

  function apply(md, iconFn) {
    return md.replace(/^\{\{(colors|type|spacing|radius|size|motion|shadow|icons|logo|screens)(?::([^}]*))?\}\}\s*$/gm, (m, k, a = '') => {
      const html = k === 'screens' ? screens(a) : k === 'colors' ? colors(a) : k === 'type' ? type(a) : k === 'spacing' ? spacing() : k === 'radius' ? radius() : k === 'size' ? plain('size') : k === 'motion' ? motion() : k === 'shadow' ? shadow() : k === 'icons' ? icons(iconFn) : logo(a);
      return `\n<div class="gen">${html}</div>\n`;
    });
  }

  // AI 도구가 읽는 마크다운에는 같은 값을 표로
  const mdRow = (cells) => `| ${cells.map((c) => String(c).replace(/\|/g, '/')).join(' | ')} |`;
  const mdTable = (head, rows) => [mdRow(head), mdRow(head.map(() => '---')), ...rows.map(mdRow)].join('\n');
  function toMd(k, a) {
    if (k === 'colors') {
      const prefixes = a.split(',').map((s) => s.trim());
      const list = T.color.tokens.filter((t) => prefixes.some((p) => t.name === p || t.name.startsWith(p + '-')));
      return mdTable(['토큰', ...themes, '쓰는 곳'], list.map((t) => [`\`${t.name}\``, ...themes.map((th) => val(t, th)), t.usage || '']));
    }
    if (k === 'type') {
      const groups = T.type.groups.filter((g) => !a || a.split(',').includes(g.name));
      return mdTable(['스타일', '크기 / 줄', '굵기', '자간', '쓰는 곳'], groups.flatMap((g) => g.styles.map((s) => [`\`${s.name}\``, `${s.fontSize} / ${s.lineHeight}`, s.fontWeight, s.letterSpacing ? `${s.letterSpacing}px` : 0, (s.usage || '').replace(/\s*자간 [-\d.]+(px)?\.?/, '')])));
    }
    if (['spacing', 'radius', 'size', 'motion', 'shadow'].includes(k)) return mdTable(['토큰', '값', '쓰는 곳'], T[k].tokens.map((t) => [`\`${t.name}\``, typeof t.value === 'string' ? t.value : Object.entries(t.value).map(([x, v]) => `${x}: ${v}`).join(' · '), t.usage || '']));
    if (k === 'icons') return fs.readdirSync(path.join(ROOT, 'design/system/icons')).filter((f) => f.endsWith('.svg')).map((f) => `- \`${f.slice(0, -4)}\``).join('\n');
    if (k === 'screens') return '캔버스 화면: ' + a.split(',').map((x) => '`' + x.trim() + '`').join(', ');
    if (k === 'logo') return `로고 파일: \`design/brand/logo/${a.split(',')[0].trim()}\``;
    return '';
  }
  apply.md = (md) => md.replace(/^\{\{(colors|type|spacing|radius|size|motion|shadow|icons|logo|screens)(?::([^}]*))?\}\}\s*$/gm, (m, k, a = '') => `\n${toMd(k, a)}\n`);
  return apply;
}
