import { chromium } from 'playwright';
import fs from 'fs';

const BASE = process.env.BASE || 'http://127.0.0.1:3004/looks/oz-floors/look-4/';
const OUT = process.env.OUT || 'looks/oz-floors/';
const PREFIX = process.env.PREFIX || 'look-4';
const REPORT = process.env.REPORT || 'looks/oz-floors/_report4.json';

const browser = await chromium.launch();
const report = [];

function audit() {
  const sw = document.documentElement.scrollWidth, iw = window.innerWidth;
  const vis = el => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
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
  const tel = Array.from(document.querySelectorAll('a[href^="tel"]')).filter(vis)
    .map(a => ({ txt: a.textContent.trim(), top: Math.round(a.getBoundingClientRect().top + scrollY), bottom: Math.round(a.getBoundingClientRect().bottom + scrollY) }));
  const ctas = Array.from(document.querySelectorAll('.btn,.top-phone')).filter(a => { const r = a.getBoundingClientRect(); return r.width > 0 && r.bottom + scrollY <= 664; })
    .map(a => a.textContent.trim().slice(0, 30));
  const hg = [];
  document.querySelectorAll('h1,h2,h3,p,address').forEach(el => {
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') return;
    if (!(el.textContent || '').trim()) return;
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return;
    hg.push({ tag: el.tagName.toLowerCase(), txt: (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 34), left: Math.round(r.left), right: Math.round(window.innerWidth - r.right) });
  });
  const sel = 'h1,h2,h3,p,li,address,blockquote,strong,a.btn,.btn,.brand,.eyebrow,.rating,footer span';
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
  const first = { brand: null, hours: null, call: null };
  const brand = document.querySelector('header .brand');
  if (brand) { const r = brand.getBoundingClientRect(); first.brand = { top: Math.round(r.top), bottom: Math.round(r.bottom), left: Math.round(r.left) }; }
  const hrs = Array.from(document.querySelectorAll('p,h3,.hours div')).find(e => /Open Mon/i.test(e.textContent || '') && vis(e));
  if (hrs) { const r = hrs.getBoundingClientRect(); first.hours = { txt: hrs.textContent.trim().slice(0, 50), top: Math.round(r.top), bottom: Math.round(r.bottom), left: Math.round(r.left) }; }
  const callBtn = Array.from(document.querySelectorAll('main .btn[href^="tel"]')).filter(vis)[0];
  if (callBtn) { const r = callBtn.getBoundingClientRect(); first.call = { txt: callBtn.textContent.trim(), top: Math.round(r.top), bottom: Math.round(r.bottom) }; }
  const inFirst = !!(first.brand && first.brand.bottom <= 664 && first.hours && first.hours.bottom <= 664 && first.call && first.call.bottom <= 664);
  const lefts = [...new Set(hg.map(h => h.left))].sort((a, b) => a - b);
  const rights = [...new Set(hg.map(h => h.right))].sort((a, b) => a - b);
  return {
    sw, iw, overflow: sw > iw, small: small.slice(0, 8), minFont: Math.round(minFont * 10) / 10, minSel, faces,
    h1: h1 ? h1.textContent.trim().replace(/\s+/g, ' ') : '', h1Font: h1cs ? h1cs.fontFamily : '', h1Weight: h1cs ? h1cs.fontWeight : '',
    h1Lines: h1 ? Math.round(h1r.height / parseFloat(h1cs.lineHeight)) : null, h1Top: h1r ? Math.round(h1r.top) : null,
    tel, ctas, overlap: overlap.slice(0, 8), totalH: document.body.scrollHeight,
    imgs: Array.from(document.images).map(i => ({ src: (i.getAttribute('src') || '').split('/').pop(), nw: i.naturalWidth, dw: Math.round(i.getBoundingClientRect().width), ok: i.complete && i.naturalWidth > 0 })),
    sideGaps: {
      minLeft: Math.min(...hg.map(h => h.left)), minRight: Math.min(...hg.map(h => h.right)),
      tightLeft: hg.filter(h => h.left < 14).map(h => h.txt), tightRight: hg.filter(h => h.right < 14).map(h => h.txt),
      lefts, rights
    },
    first, inFirst
  };
}

for (const vp of [{ w: 1440, h: 900 }, { w: 390, h: 664 }]) {
  const ctx = await browser.newContext({ viewport: { width: vp.w, height: vp.h }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  const errs = [], failed = [], fontStatus = [];
  page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  page.on('requestfailed', r => failed.push('FAILED ' + r.url()));
  page.on('response', r => {
    const u = r.url();
    if (u.includes('/assets/fonts/')) fontStatus.push({ file: u.split('/').pop().split('?')[0], status: r.status() });
    if (r.status() >= 400) failed.push(r.status() + ' ' + u);
  });
  await page.goto(BASE, { waitUntil: 'load', timeout: 60000 });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1000);
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise(r => setTimeout(r, 80)); } scrollTo(0, 0); });
  await page.waitForTimeout(900);
  await page.evaluate(() => document.fonts.ready);
  const metrics = await page.evaluate(audit);
  await page.screenshot({ path: `${OUT}${PREFIX}-${vp.w}.png`, fullPage: true });
  if (vp.w === 390) await page.screenshot({ path: `${OUT}${PREFIX}-390-first.png`, fullPage: false });
  report.push({ w: vp.w, errs, failed, fontStatus, ...metrics });
  await ctx.close();
}
await browser.close();
fs.writeFileSync(REPORT, JSON.stringify(report, null, 1));
for (const r of report) {
  console.log(`w=${r.w}: h=${r.totalH} overflow=${r.overflow} errs=${r.errs.length} failed=${r.failed.length} minFont=${r.minFont} small=${r.small.length} imgsOk=${r.imgs.every(i => i.ok)} fontReq=${r.fontStatus.map(f => f.status).join(',')} loaded=${r.faces.filter(f => f.status === 'loaded').length}/${r.faces.length} h1Font=${r.h1Font} h1Weight=${r.h1Weight} h1Lines=${r.h1Lines} overlap=${r.overlap.length} sideGaps=${JSON.stringify(r.sideGaps)} inFirst=${r.inFirst} first=${JSON.stringify(r.first)}`);
}
