// 캔버스 화면의 글자 크기, 4px 격자 밖 여백, 왼쪽 기준선을 재요. 먼저 npm run build. 쓰는 법: node scripts/audit-spacing.cjs
const { chromium } = require('playwright'); const fs=require('fs'); const path=require('path');
const screens=[...fs.readFileSync(path.join(__dirname,'../src/main.js'),'utf8').matchAll(/\['([A-Za-z0-9]+)', '([^']*)'\]/g)].map(m=>[m[1],m[2]]);
(async () => {
  const b = await chromium.launch(); const p = await (await b.newContext({ viewport:{width:390,height:844} })).newPage();
  await p.goto('file://'+path.join(__dirname,'../dist/artifact.html')); await p.waitForTimeout(500);
  const out=[];
  for (const [n,label] of screens) {
    await p.evaluate(n=>{location.hash='/'+n},n); await p.waitForTimeout(350);
    const r = await p.evaluate(() => {
      const root=document.querySelector('.pv-board'); if(!root) return null;
      const R=root.getBoundingClientRect(); const els=[...root.querySelectorAll('*')];
      const off=[]; const lefts={}; const sizes={}; const weights={}; const lh=[];
      const PROPS=['paddingTop','paddingBottom','paddingLeft','paddingRight','marginTop','marginBottom','rowGap','columnGap'];
      for (const e of els) {
        const cs=getComputedStyle(e); const bx=e.getBoundingClientRect(); if(bx.width===0||bx.height===0||cs.visibility==='hidden') continue;
        if (bx.top-R.top>844) continue;
        for (const pr of PROPS){ const v=parseFloat(cs[pr]); if(v>0 && v%4!==0 && v!==2 && v!==1) off.push((e.className&&e.className.baseVal===undefined?String(e.className).split(' ')[0]:e.tagName.toLowerCase())+'.'+pr+'='+v); }
        const hasText=[...e.childNodes].some(c=>c.nodeType===3&&c.textContent.trim());
        if (hasText){ const fs=cs.fontSize; sizes[fs]=(sizes[fs]||0)+1; weights[cs.fontWeight]=(weights[cs.fontWeight]||0)+1; const l=Math.round(bx.left-R.left); if(l<60) lefts[l]=(lefts[l]||0)+1;
          const ratio=parseFloat(cs.lineHeight)/parseFloat(cs.fontSize); if(!isNaN(ratio)) lh.push(ratio); }
      }
      return { off:[...new Set(off)], lefts, sizes, weights, lhMin:Math.min(...lh), lhMax:Math.max(...lh) };
    });
    if (r) out.push({ n, label, ...r });
  }
  fs.writeFileSync(path.join(__dirname,'../dist/audit.json'), JSON.stringify(out,null,1)); await b.close();
  const allOff={}; const allSizes={}; let nLefts=0;
  for (const s of out){ for(const o of s.off){ const k=o.replace(/=.*/,'').replace(/^[^.]*\./,'')+'='+o.split('=')[1]; allOff[o]=(allOff[o]||0)+1;} for(const [k,v] of Object.entries(s.sizes)) allSizes[k]=(allSizes[k]||0)+v; }
  console.log('screens', out.length);
  console.log('font sizes used:', Object.entries(allSizes).sort((a,b)=>b[1]-a[1]).map(([k,v])=>k+'×'+v).join(' '));
  console.log('top off-grid spacing:', Object.entries(allOff).sort((a,b)=>b[1]-a[1]).slice(0,40).map(([k,v])=>k+' ('+v+')').join('\n'));
  console.log('left edges per screen (text starting <60px):'); for (const s of out){ const ks=Object.keys(s.lefts).map(Number).sort((a,b)=>a-b); if(ks.length>2) console.log(' ',s.n, ks.join(',')); }
})();
