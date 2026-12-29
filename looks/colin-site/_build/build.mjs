// Builds assets (fonts, demo shots) and screenshots for looks/colin-site.
// Run from the repo root: node looks/colin-site/_build/build.mjs
import { chromium } from 'playwright';
import sharp from 'sharp';
import http from 'http';
import fs from 'fs';
import path from 'path';

const ROOT = process.cwd();
const SITE = 'looks/colin-site';
const FONTS = [
  'big-shoulders-display-800-normal', 'public-sans-400-normal', 'public-sans-600-normal', 'public-sans-700-normal',
  'anton-400-normal', 'archivo-400-normal', 'archivo-600-normal',
  'schibsted-grotesk-400-normal', 'schibsted-grotesk-500-normal', 'schibsted-grotesk-700-normal', 'schibsted-grotesk-800-normal',
  'bricolage-grotesque-600-normal', 'bricolage-grotesque-800-normal',
  'work-sans-400-normal', 'work-sans-600-normal', 'work-sans-700-normal',
  'familjen-grotesk-400-normal', 'familjen-grotesk-600-normal', 'familjen-grotesk-700-normal',
  'hanken-grotesk-400-normal', 'hanken-grotesk-600-normal',
];
const DEMOS = [
  ['waterloo-garage-floors', 'waterloo', 'https://colinfmalcolm-beep.github.io/demos/exports/waterloo-garage-floors/'],
  ['guelph-cellphones', 'cellphones', 'https://colinfmalcolm-beep.github.io/demos/exports/guelph-cellphones/'],
  ['dj-hardwood', 'hardwood', 'https://colinfmalcolm-beep.github.io/demos/exports/dj-hardwood/'],
  ['complete-elite-flooring', 'elite', 'https://complete-elite-flooring-demo-3a88bg.freebuff.site'],
];

fs.mkdirSync(`${SITE}/assets/fonts`, { recursive: true });
fs.mkdirSync(`${SITE}/assets/img`, { recursive: true });

// 1. local fonts from Fontsource (one real file per weight, latin subset)
for (const fn of FONTS) {
  const m = fn.match(/^(.*)-([0-9]+)-normal$/);
  const url = `https://cdn.jsdelivr.net/fontsource/fonts/${m[1]}@latest/latin-${m[2]}-normal.woff2`;
  const res = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0' } });
  if (!res.ok) throw new Error('font fetch ' + url + ' ' + res.status);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 4000) throw new Error('font too small ' + fn);
  fs.writeFileSync(`${SITE}/assets/fonts/${fn}.woff2`, buf);
  console.log('font', fn, buf.length);
}

const browser = await chromium.launch();

// 2. real demo screenshots from the live demo sites, resized and compressed
for (const [src, name, url] of DEMOS) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'load', timeout: 90000 });
  await page.waitForTimeout(3000);
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); } scrollTo(0, 0); });
  await page.waitForTimeout(1500);
  const raw = await page.screenshot({ type: 'png' });
  await ctx.close();
  await sharp(raw).resize(1200, 750, { fit: 'cover' }).webp({ quality: 74 }).toFile(`${SITE}/assets/img/${name}.webp`);
  console.log('img', name, fs.statSync(`${SITE}/assets/img/${name}.webp`).size);
}

// 3. serve the repo and capture the five looks
const TYPES = { '.html': 'text/html; charset=utf-8', '.webp': 'image/webp', '.woff2': 'font/woff2', '.png': 'image/png' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p.endsWith('/')) p += 'index.html';
  fs.readFile(path.join(ROOT, p), (e, d) => {
    if (e) { res.writeHead(404); return res.end('404'); }
    res.writeHead(200, { 'content-type': TYPES[path.extname(p)] || 'application/octet-stream' });
    res.end(d);
  });
});
await new Promise(r => server.listen(3017, '127.0.0.1', r));

const report = [];
for (const n of [1, 2, 3, 4, 5]) {
  for (const vp of [{ w: 1440, h: 900 }, { w: 390, h: 664 }]) {
    const ctx = await browser.newContext({ viewport: { width: vp.w, height: vp.h }, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    const errs = [];
    page.on('requestfailed', r => errs.push('FAILED ' + r.url()));
    page.on('response', r => { if (r.status() >= 400) errs.push(r.status() + ' ' + r.url()); });
    await page.goto(`http://127.0.0.1:3017/${SITE}/look-${n}/`, { waitUntil: 'load', timeout: 90000 });
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(() => document.querySelectorAll('img').forEach(i => i.loading = 'eager'));
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise(r => setTimeout(r, 90)); } scrollTo(0, 0); });
    await page.waitForTimeout(1500);
    await page.evaluate(async () => { await document.fonts.ready; await Promise.all(Array.from(document.images).map(i => i.complete ? 0 : new Promise(r => { i.onload = r; i.onerror = r; }))); });
    const m = await page.evaluate(() => {
      const header = document.querySelector('header');
      const h1 = document.querySelector('h1');
      const calls = Array.from(document.querySelectorAll('a[href^="tel"]'));
      const hero = calls.find(a => a.getBoundingClientRect().top + scrollY > header.getBoundingClientRect().bottom + scrollY - 4);
      const hr = header.getBoundingClientRect(), r1 = h1.getBoundingClientRect(), r2 = hero.getBoundingClientRect();
      return {
        overflow: document.documentElement.scrollWidth > innerWidth,
        fontOk: Array.from(document.fonts).filter(f => f.status === 'loaded').map(f => f.family.replace(/["']/g, '')),
        imgsOk: Array.from(document.images).every(i => i.complete && i.naturalWidth > 0),
        headBottom: Math.round(hr.bottom), h1Top: Math.round(r1.top), h1Bottom: Math.round(r1.bottom),
        callBottom: Math.round(r2.bottom), callW: Math.round(r2.width), callH: Math.round(r2.height),
        tel: Array.from(new Set(calls.map(a => a.getAttribute('href')))),
        totalH: document.body.scrollHeight,
      };
    });
    await page.screenshot({ path: `${SITE}/look-${n}-${vp.w}.png`, fullPage: true });
    if (vp.w === 390) await page.screenshot({ path: `${SITE}/look-${n}-390-first.png`, fullPage: false });
    report.push({ look: n, w: vp.w, errs, ...m });
    console.log('shot', n, vp.w, JSON.stringify(m));
    await ctx.close();
  }
}
server.close();
await browser.close();
fs.writeFileSync(`${SITE}/_report.json`, JSON.stringify(report, null, 1));
