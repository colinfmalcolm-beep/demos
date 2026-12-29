// Live check for the five Artisan Tile looks at 1440, 1280 and 390 with scrollbars on.
// Writes looks/artisan-tile/_live.json and screenshots live-look-N-{w}.png / live-look-N-390-first.png.
import { chromium } from 'playwright';
import fs from 'fs';

const BASE = process.env.BASE || 'https://colinfmalcolm-beep.github.io/demos/looks/artisan-tile/';
const OUT = process.env.OUT || 'looks/artisan-tile/';
const LOOKS = [1, 2, 3, 4, 5];
const VPS = [{ w: 1440, h: 900 }, { w: 1280, h: 800 }, { w: 390, h: 664 }];

const browser = await chromium.launch({ ignoreDefaultArgs: ['--hide-scrollbars'], args: ['--no-sandbox', '--disable-dev-shm-usage'] });

function audit() {
  const de = document.documentElement, sw = de.scrollWidth, cw = de.clientWidth;
  const vis = el => { const r = el.getBoundingClientRect(), cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none'; };
  const small = [];
  document.querySelectorAll('a,button').forEach(el => { if (!vis(el)) return; const r = el.getBoundingClientRect(); if (Math.min(r.width, r.height) < 44) small.push((el.textContent || '').trim().slice(0, 26) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height)); });
  let minFont = 99;
  document.querySelectorAll('p,li,span,a,h1,h2,h3,strong,blockquote,dt,dd,figcaption,cite,b').forEach(el => {
    if (el.children.length === 0 && (el.textContent || '').trim().length > 1 && vis(el)) { const fs = parseFloat(getComputedStyle(el).fontSize); if (fs < minFont) minFont = fs; }
  });
  const imgs = Array.from(document.images).map(i => ({ src: (i.getAttribute('src') || '').split('/').pop(), nw: i.naturalWidth, dw: Math.round(i.getBoundingClientRect().width), ok: i.complete && i.naturalWidth > 0 }));
  const faces = Array.from(document.fonts).map(f => ({ family: f.family.replace(/["']/g, ''), weight: f.weight, status: f.status }));
  const txts = Array.from(document.querySelectorAll('a,span,p,div,li,strong,b,dd,dt'))
    .filter(e => { const t = (e.textContent || '').trim(); return vis(e) && t.length > 1 && t.length < 48 && e.querySelectorAll('a,img,svg').length === 0; })
    .map(e => ({ t: (e.textContent || '').trim().replace(/ +/g, ' '), r: e.getBoundingClientRect() })).sort((a, b) => a.r.top - b.r.top);
  const rating = txts.find(o => o.t === '5.0 from 43 Google reviews');
  const hours = txts.find(o => o.t.toLowerCase() === 'open 24 hours, every day');
  const nameEl = txts.find(o => /artisan ?tile/i.test(o.t));
  const tel = Array.from(document.querySelectorAll('a[href^="tel"]')).filter(vis).map(a => ({ txt: a.textContent.trim(), href: a.getAttribute('href'), top: Math.round(a.getBoundingClientRect().top), bottom: Math.round(a.getBoundingClientRect().bottom), h: Math.round(a.getBoundingClientRect().height) }))[0] || null;
  const first = {
    name: nameEl ? { t: nameEl.t, bottom: Math.round(nameEl.r.bottom) } : null,
    tel, rating: rating ? { t: rating.t, bottom: Math.round(rating.r.bottom) } : null, hours: hours ? { t: hours.t, bottom: Math.round(hours.r.bottom) } : null,
  };
  const captions = Array.from(document.querySelectorAll('figcaption')).filter(f => f.closest('figure') && f.closest('figure').querySelector('img')).map(f => (f.textContent || '').trim()).filter(Boolean);
  return { sw, cw, overflow: sw > cw, small, minFont, imgs, faces, first, captions, totalH: document.body.scrollHeight };
}

const report = {};
for (const n of LOOKS) {
  report[n] = [];
  for (const vp of VPS) {
    const ctx = await browser.newContext({ viewport: { width: vp.w, height: vp.h }, deviceScaleFactor: 1, locale: 'en-CA' });
    const page = await ctx.newPage();
    const errs = [], failed = [];
    page.on('console', m => { if (m.type() === 'error') errs.push(m.text().slice(0, 200)); });
    page.on('pageerror', e => errs.push('PAGEERROR ' + String(e).slice(0, 160)));
    page.on('requestfailed', r => failed.push('FAILED ' + r.url().split('/').slice(-2).join('/')));
    page.on('response', r => { if (r.status() >= 400) failed.push(r.status() + ' ' + r.url().split('/').slice(-2).join('/')); });
    let status = 0;
    try {
      const resp = await page.goto(`${BASE}look-${n}.html?v=${Date.now()}`, { waitUntil: 'load', timeout: 60000 });
      status = resp ? resp.status() : 0;
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(500);
      await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise(r => setTimeout(r, 90)); } scrollTo(0, 0); });
      await page.waitForTimeout(700);
      await page.evaluate(() => document.fonts.ready);
    } catch (e) { errs.push('NAV ' + String(e).slice(0, 140)); }
    const a = await page.evaluate(audit).catch(e => ({ error: String(e).slice(0, 160) }));
    try {
      await page.screenshot({ path: `${OUT}live-look-${n}-${vp.w}.png`, fullPage: true });
      if (vp.w === 390) await page.screenshot({ path: `${OUT}live-look-${n}-390-first.png`, fullPage: false });
    } catch (e) {}
    report[n].push({ vp: vp.w, status, errs, failed, ...a });
    await ctx.close();
  }
}
await browser.close();
fs.writeFileSync(OUT + '_live.json', JSON.stringify(report, null, 1));
let bad = 0;
for (const n of LOOKS) for (const r of report[n]) {
  const imgsBad = (r.imgs || []).filter(i => !i.ok || i.dw > i.nw);
  const facesBad = (r.faces || []).filter(f => f.status !== 'loaded');
  const fs390 = r.vp === 390 ? (r.first && r.first.name && r.first.tel && r.first.rating && r.first.hours && [r.first.name.bottom, r.first.tel.bottom, r.first.rating.bottom, r.first.hours.bottom].every(v => v <= 664)) : true;
  const ok = r.status === 200 && !r.overflow && r.errs.length === 0 && r.failed.length === 0 && r.small.length === 0 && r.minFont >= 16 && imgsBad.length === 0 && facesBad.length === 0 && fs390 && (r.captions || []).length === 0;
  if (!ok) bad++;
  console.log(`L${n} ${r.vp}: ${ok ? 'PASS' : 'FAIL'} status=${r.status} sw=${r.sw} cw=${r.cw} errs=${r.errs.length} failed=${r.failed.length} smallTaps=${r.small.length} minFont=${r.minFont} imgsBad=${imgsBad.length} facesNotLoaded=${facesBad.length} firstScreen390=${fs390} captions=${(r.captions || []).length}`);
  if (!ok) console.log('   ' + JSON.stringify({ errs: r.errs.slice(0, 3), failed: r.failed.slice(0, 4), small: r.small.slice(0, 4), imgsBad, facesBad: facesBad.slice(0, 3), first: r.first }));
}
console.log('live check:', bad === 0 ? 'ALL PASS' : bad + ' failing checks');
process.exit(0);
