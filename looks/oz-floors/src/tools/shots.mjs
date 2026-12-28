// staged capture: pages served from /tmp/site beside assets
import { chromium } from 'playwright';
import fs from 'fs';

const base = 'http://127.0.0.1:3004/looks/oz-floors';
const browser = await chromium.launch();
const report = [];

function pageAudit() {
  const sw = document.documentElement.scrollWidth, iw = window.innerWidth;
  const small = [];
  document.querySelectorAll('a,button').forEach(el => {
    const cs = getComputedStyle(el), r = el.getBoundingClientRect();
    if (cs.display === 'none' || r.width === 0) return;
    if (Math.min(r.width, r.height) < 44) small.push((el.textContent || '').trim().slice(0, 26) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height));
  });
  let minFont = 99, minSel = '';
  document.querySelectorAll('p,li,span,a,h1,h2,h3,strong,address,blockquote,footer,div').forEach(el => {
    if (el.children.length === 0 && (el.textContent || '').trim().length > 1) {
      const cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden') return;
      const fs = parseFloat(cs.fontSize);
      if (fs < minFont) { minFont = fs; minSel = (el.textContent || '').trim().slice(0, 32); }
    }
  });
  const faces = Array.from(document.fonts).map(f => ({ family: f.family.replace(/["']/g, ''), weight: f.weight, style: f.style, status: f.status }));
  const h1 = document.querySelector('h1'), h1cs = h1 ? getComputedStyle(h1) : null, h1r = h1 ? h1.getBoundingClientRect() : null;
  const tel = Array.from(document.querySelectorAll('a[href^="tel"]')).filter(a => a.getBoundingClientRect().width > 0)
    .map(a => ({ txt: a.textContent.trim(), top: Math.round(a.getBoundingClientRect().top + scrollY), bottom: Math.round(a.getBoundingClientRect().bottom + scrollY) }));
  const ctas = Array.from(document.querySelectorAll('.btn,.top-phone')).filter(a => { const r = a.getBoundingClientRect(); return r.width > 0 && r.bottom + scrollY <= 664; })
    .map(a => a.textContent.trim().slice(0, 30));
  const sel = 'h1,h2,h3,p,li,address,blockquote,strong,a.btn,.btn,.brand,.eyebrow,.score,.rating-line,.rating,footer span';
  const boxes = [];
  document.querySelectorAll(sel).forEach(el => {
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') return;
    const t = (el.textContent || '').trim(); if (!t) return;
    const r = el.getBoundingClientRect(); if (r.width < 2 || r.height < 2) return;
    boxes.push({ el, r, t: t.slice(0, 24) });
  });
  const overlap = [];
  for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
    const a = boxes[i], b = boxes[j];
    if (a.el.contains(b.el) || b.el.contains(a.el) || a.el.closest('.btn') === b.el.closest('.btn')) continue;
    if (Math.abs(a.r.top - b.r.top) < 8) continue;
    const x = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left);
    const y = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top);
    if (x > 4 && y > 4) overlap.push(`${a.t} <> ${b.t} (${Math.round(x)}x${Math.round(y)})`);
  }
  return {
    sw, iw, overflow: sw > iw, small: small.slice(0, 8), minFont: Math.round(minFont * 10) / 10, minSel, faces,
    h1: h1 ? h1.textContent.trim().replace(/\s+/g, ' ') : '', h1Font: h1cs ? h1cs.fontFamily : '', h1Weight: h1cs ? h1cs.fontWeight : '',
    h1Lines: h1 ? Math.round(h1r.height / parseFloat(h1cs.lineHeight)) : null, h1Top: h1r ? Math.round(h1r.top) : null,
    tel, ctas, overlap: overlap.slice(0, 8), totalH: document.body.scrollHeight,
    imgs: Array.from(document.images).map(i => ({ src: (i.getAttribute('src') || '').split('/').pop(), nw: i.naturalWidth, dw: Math.round(i.getBoundingClientRect().width), ok: i.complete && i.naturalWidth > 0 }))
  };
}

for (const n of [1, 2, 3, 4, 5]) {
  for (const vp of [{ w: 1440, h: 900 }, { w: 390, h: 664 }]) {
    const ctx = await browser.newContext({ viewport: { width: vp.w, height: vp.h }, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    const errs = [], failed = [], fontStatus = [];
    page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    page.on('requestfailed', r => failed.push('FAILED ' + r.url()));
    page.on('response', r => {
      const u = r.url();
      if (u.includes('/assets/fonts/')) fontStatus.push({ file: u.split('/').pop(), status: r.status() });
      if (r.status() >= 400) failed.push(r.status() + ' ' + u);
    });
    await page.goto(`${base}/look-${n}/`, { waitUntil: 'load', timeout: 60000 });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(1000);
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise(r => setTimeout(r, 80)); } scrollTo(0, 0); });
    await page.waitForTimeout(900);
    await page.evaluate(() => document.fonts.ready);
    const metrics = await page.evaluate(pageAudit);
    await page.screenshot({ path: `looks/oz-floors/look-${n}-${vp.w}.png`, fullPage: true });
    if (vp.w === 390) await page.screenshot({ path: `looks/oz-floors/look-${n}-390-first.png`, fullPage: false });
    report.push({ look: n, w: vp.w, errs, failed, fontStatus, ...metrics });
    await ctx.close();
  }
}
await browser.close();
fs.writeFileSync('looks/oz-floors/_report.json', JSON.stringify(report, null, 1));
for (const r of report) {
  console.log(`look-${r.look} ${r.w}: h=${r.totalH} overflow=${r.overflow} errs=${r.errs.length} failed=${r.failed.length} minFont=${r.minFont} small=${r.small.length} imgsOk=${r.imgs.every(i => i.ok)} fontReq=${r.fontStatus.map(f => f.status).join(',')} loaded=${r.faces.filter(f => f.status === 'loaded').length}/${r.faces.length} h1Font=${r.h1Font} h1Lines=${r.h1Lines} overlap=${r.overlap.length}`);
}
