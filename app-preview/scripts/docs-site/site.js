// 모두돌봄 디자인 사전: 미리보기 높이, 검색, 목차, 작은 화면의 메뉴
(() => {
  // 미리보기: 보일 때 그리고, 내용 높이에 맞춰요
  const frames = [...document.querySelectorAll('iframe.pv-frame')];
  frames.forEach((f, i) => { f.dataset.id = String(i); });
  const ASSETS = new URL('../assets/', location.href).href;
  const load = (f) => { if (!f.srcdoc) f.srcdoc = f.dataset.srcdoc.replace('ASSETS_BASE', ASSETS); };
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { load(e.target); io.unobserve(e.target); } }), { rootMargin: '400px' });
    frames.forEach((f) => io.observe(f));
  } else frames.forEach(load);
  addEventListener('message', (e) => {
    const d = e.data;
    if (!d || d.pv == null) return;
    const f = frames[Number(d.pv)];
    if (f) f.style.height = `${Math.max(48, Math.ceil(d.h))}px`;
  });

  // 작은 화면의 목차
  const menu = document.querySelector('.menu');
  menu?.addEventListener('click', () => {
    const open = document.body.classList.toggle('nav-open');
    menu.setAttribute('aria-expanded', String(open));
  });
  document.querySelector('.side [aria-current="page"]')?.scrollIntoView({ block: 'center' });

  // 검색
  const input = document.querySelector('.search input');
  const list = document.querySelector('.results');
  const idx = window.DOCS_INDEX || [];
  const base = '../';
  let sel = -1;
  const norm = (s) => String(s).toLowerCase().replace(/\s+/g, '');
  function render(q) {
    const n = norm(q);
    if (!n) { list.hidden = true; return; }
    const hits = idx.map((p) => {
      let score = 0;
      if (norm(p.t).includes(n)) score += 10;
      if (norm(p.s).includes(n)) score += 4;
      if (p.h.some((h) => norm(h).includes(n))) score += 3;
      if (norm(p.x).includes(n)) score += 1;
      if (p.r) score += 0.5;
      return { p, score };
    }).filter((x) => x.score > 0.5).sort((a, b) => b.score - a.score).slice(0, 8);
    sel = -1;
    list.innerHTML = hits.length
      ? hits.map(({ p }, i) => `<li><a href="${base}${p.u}" data-i="${i}"><b>${p.t}${p.r ? '' : ' · 준비 중'}</b><small>${p.sec} · ${p.s}</small></a></li>`).join('')
      : '<li class="none">찾는 장이 없어요</li>';
    list.hidden = false;
  }
  input?.addEventListener('input', () => render(input.value));
  input?.addEventListener('keydown', (e) => {
    const links = [...list.querySelectorAll('a')];
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + links.length) % links.length;
      links.forEach((a, i) => a.setAttribute('aria-selected', String(i === sel)));
    } else if (e.key === 'Enter' && links.length) {
      location.href = links[Math.max(0, sel)].href;
    } else if (e.key === 'Escape') { list.hidden = true; input.blur(); }
  });
  document.addEventListener('click', (e) => { if (!e.target.closest('.search')) list.hidden = true; });
  document.addEventListener('keydown', (e) => { if (e.key === '/' && document.activeElement !== input) { e.preventDefault(); input?.focus(); } });

  // 이 장의 내용: 지금 읽는 곳 표시
  const tocLinks = [...document.querySelectorAll('.toc a')];
  if (tocLinks.length && 'IntersectionObserver' in window) {
    const map = new Map(tocLinks.map((a) => [decodeURIComponent(a.hash.slice(1)), a]));
    const ob = new IntersectionObserver((es) => {
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        tocLinks.forEach((a) => a.removeAttribute('aria-current'));
        map.get(e.target.id)?.setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-80px 0px -70% 0px' });
    document.querySelectorAll('.doc h2[id], .doc h3[id]').forEach((h) => ob.observe(h));
  }
})();
