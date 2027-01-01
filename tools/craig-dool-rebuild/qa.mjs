// tools/craig-dool-rebuild/qa.mjs
// Local and live QA for looks/craig-dool/rebuild/index.html.
// Usage (from the repo root, with Playwright + axe-core available under PW_ROOT):
//   QA_URL=http://127.0.0.1:3017/looks/craig-dool/rebuild/index.html node tools/craig-dool-rebuild/qa.mjs
// Needs Chromium and its system libraries; see the notes in leads/craig-dool-facts.md section 7.

import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const PW_ROOT = process.env.PW_ROOT || '/tmp/pw';
const require = createRequire(path.join(PW_ROOT, 'package.json'));
const { chromium } = require('playwright');

const HERE = path.dirname(fileURLToPath(import.meta.url));
const PAGE_DIR = path.resolve(HERE, '..', '..', 'looks', 'craig-dool', 'rebuild');
const BASE = process.env.QA_URL || 'http://127.0.0.1:3017/looks/craig-dool/rebuild/index.html';
const OUT = process.env.QA_OUT || path.join(PAGE_DIR, 'notes', 'qa');
const tag = process.env.QA_TAG || '';
const AXE_PATH = process.env.AXE_PATH || path.join(PW_ROOT, 'node_modules', 'axe-core', 'axe.min.js');
fs.mkdirSync(OUT, { recursive: true });
const AXE = fs.readFileSync(AXE_PATH, 'utf8');
const IMG_DIRS = [path.join(PAGE_DIR, 'assets', 'img')];
const FILE_W = {};
for (const d of IMG_DIRS) for (const f of fs.readdirSync(d)) { const m = f.match(/-([0-9]+)\.(?:webp|avif)$/); if (m) FILE_W[f] = parseInt(m[1], 10); else if (f === 'og.jpg') FILE_W[f] = 1200; }
const checkFiles = (imgs) => imgs.map(i => ({ ...i, fileW: FILE_W[i.src] || 0, upscaled: (FILE_W[i.src] || 0) < i.css[0] }));

const VIEWS = [[1440, 900], [1200, 800], [1024, 768], [768, 1024], [699, 900], [390, 844], [375, 667]];

const browser = await chromium.launch({ args: ['--no-sandbox'] });
const report = { url: BASE, views: {} };

for (const [w, h] of VIEWS) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  const consoleErr = [], pageErr = [], failed = [];
  page.on('console', m => { if (m.type() === 'error') consoleErr.push(m.text()); });
  page.on('pageerror', e => pageErr.push(String(e)));
  page.on('requestfailed', r => failed.push(r.url() + ' :: ' + (r.failure()?.errorText || '')));
  page.on('response', r => { if (r.status() >= 400) failed.push(r.url() + ' :: HTTP ' + r.status()); });
  await page.goto(BASE, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(250);

  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.8);
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 80)); }
    window.scrollTo(0, 0);
    await Promise.all(Array.from(document.images).map(i => i.complete ? 1 : new Promise(r => { i.onload = i.onerror = r; })));
    await new Promise(r => setTimeout(r, 200));
  });
  await page.waitForTimeout(200);

  const data = await page.evaluate(() => {
    const out = {};
    const vw = window.innerWidth, vh = window.innerHeight;
    out.viewport = [vw, vh];
    out.doc = { scrollW: document.documentElement.scrollWidth, clientW: document.documentElement.clientWidth, scrollH: document.documentElement.scrollHeight };
    out.sideways = document.documentElement.scrollWidth > window.innerWidth;
    out.overflow = Array.from(document.querySelectorAll('body *')).filter(el => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && (r.right > vw + 0.6 || r.left < -0.6) && getComputedStyle(el).position !== 'absolute' && !el.closest('.skip');
    }).slice(0, 10).map(el => el.tagName + '.' + el.className + ' ' + Math.round(el.getBoundingClientRect().left) + '..' + Math.round(el.getBoundingClientRect().right));
    const hero = document.querySelector('.hero');
    const hr = hero.getBoundingClientRect();
    out.hero = { height: Math.round(hr.height), minHeight: getComputedStyle(hero).minHeight, vh };
    const rect = sel => { const e = document.querySelector(sel); if (!e) return null; const r = e.getBoundingClientRect(); return { t: Math.round(r.top), b: Math.round(r.bottom), l: Math.round(r.left), r: Math.round(r.right), w: Math.round(r.width), h: Math.round(r.height) }; };
    out.firstScreen = {
      topbar: rect('.top'), brand: rect('.brand'), topTel: rect('.top-tel'), nav: rect('.nav'),
      heroBtn: rect('.hero .btn'), heroQuiet: rect('.hero .quiet'), heroH1: rect('.hero h1'), heroLead: rect('.hero .lead'), proof: rect('.proof'), heroLabel: rect('.hero .label'),
    };
    const small = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let n; const seen = new Set();
    while ((n = walker.nextNode())) {
      if (!n.textContent.trim()) continue;
      const el = n.parentElement; if (!el || seen.has(el)) continue; seen.add(el);
      const cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden') continue;
      const fs = parseFloat(cs.fontSize);
      if (fs < 16) small.push(el.tagName + '.' + el.className + ' ' + fs + 'px "' + n.textContent.trim().slice(0, 30) + '"');
    }
    out.smallText = small;
    const taps = [];
    for (const el of document.querySelectorAll('a, button')) {
      const cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden') continue;
      const r = el.getBoundingClientRect(); if (r.width === 0 || r.height === 0) continue;
      if (el.classList.contains('skip') && r.top < 0) continue;
      if (r.width < 44 || r.height < 44) taps.push(el.tagName + '.' + el.className + ' "' + el.textContent.trim().slice(0, 24) + '" ' + Math.round(r.width) + 'x' + Math.round(r.height));
    }
    out.smallTaps = taps;
    const orphans = [];
    for (const el of document.querySelectorAll('h1,h2,h3,p,blockquote,figcaption,li,dt,dd,address')) {
      const cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden') continue;
      const r = el.getBoundingClientRect(); if (r.width === 0) continue;
      const range = document.createRange();
      const words = [];
      const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      let tn;
      while ((tn = tw.nextNode())) {
        const t = tn.textContent; const re = /\S+/g; let m;
        while ((m = re.exec(t))) {
          range.setStart(tn, m.index); range.setEnd(tn, m.index + m[0].length);
          const rr = range.getBoundingClientRect();
          if (rr.width > 0 && rr.height > 0) words.push({ w: m[0], top: rr.top + rr.height / 2 });
        }
      }
      if (words.length < 2) continue;
      const lines = [];
      for (const wd of words) {
        let ln = lines.find(l => Math.abs(l.top - wd.top) < 6);
        if (!ln) { ln = { top: wd.top, words: [] }; lines.push(ln); }
        ln.words.push(wd.w);
      }
      if (lines.length > 1) {
        const last = lines.reduce((a, b) => (b.top > a.top ? b : a));
        if (last.words.length === 1) orphans.push(el.tagName + '.' + el.className + ' "' + last.words[0] + '" (w ' + Math.round(r.width) + ') :: ' + el.textContent.replace(/\s+/g, ' ').trim().slice(0, 70));
      }
    }
    out.orphans = orphans;
    out.images = Array.from(document.images).map(i => {
      const r = i.getBoundingClientRect();
      return { src: (i.currentSrc || i.src).split('/').pop(), nat: [i.naturalWidth, i.naturalHeight], css: [Math.round(r.width), Math.round(r.height)], upscaled: i.naturalWidth < Math.round(r.width) - 0.5, complete: i.complete, visible: r.width > 0 && r.height > 0 };
    });
    const borders = [];
    for (const el of document.querySelectorAll('body *')) {
      const cs = getComputedStyle(el);
      for (const side of ['Top', 'Right', 'Bottom', 'Left']) {
        if (parseFloat(cs['border' + side + 'Width']) > 0 && cs['border' + side + 'Style'] !== 'none') {
          borders.push(el.tagName + '.' + el.className + ' border' + side + ' ' + cs['border' + side + 'Width'] + ' ' + cs['border' + side + 'Color']);
        }
      }
    }
    out.borders = borders;
    out.accents = Array.from(document.querySelectorAll('body *')).filter(el => { const cs = getComputedStyle(el); return el.children.length === 0 && cs.backgroundColor === 'rgb(204, 2, 32)'; }).map(el => el.tagName + '.' + el.className);
    out.redRules = Array.from(document.querySelectorAll('body *')).filter(el => { const cs = getComputedStyle(el); return cs.backgroundColor === 'rgb(204, 2, 32)'; }).map(el => el.tagName + '.' + el.className);
    out.h1 = Array.from(document.querySelectorAll('h1')).map(e => e.textContent.trim());
    out.h2 = Array.from(document.querySelectorAll('h2')).map(e => e.textContent.trim());
    out.h3 = Array.from(document.querySelectorAll('h3')).map(e => e.textContent.trim());
    out.heading = Array.from(document.querySelectorAll('h1,h2,h3')).map(e => e.tagName + ': ' + e.textContent.trim());
    const meta = k => { const e = document.querySelector('meta[name="' + k + '"],meta[property="' + k + '"]'); return e ? e.content : null; };
    out.meta = {
      title: document.title, description: meta('description'), robots: meta('robots'), viewport: meta('viewport'),
      canonical: document.querySelector('link[rel=canonical]')?.href,
      ogTitle: meta('og:title'), ogDesc: meta('og:description'), ogUrl: meta('og:url'), ogImage: meta('og:image'), ogType: meta('og:type'), ogW: meta('og:image:width'), ogH: meta('og:image:height'), ogAlt: meta('og:image:alt'),
      twCard: meta('twitter:card'), twTitle: meta('twitter:title'), twDesc: meta('twitter:description'), twImage: meta('twitter:image'), twAlt: meta('twitter:image:alt'),
      icon: document.querySelector('link[rel=icon]')?.getAttribute('href'),
      lang: document.documentElement.lang,
    };
    const ld = document.querySelector('script[type="application/ld+json"]');
    try { const j = JSON.parse(ld.textContent); out.jsonld = { ok: true, type: j['@type'], name: j.name, tel: j.telephone, rating: j.aggregateRating, addr: j.address, hours: j.openingHoursSpecification?.[0], geo: j.geo }; } catch (e) { out.jsonld = { ok: false, err: String(e) }; }
    out.focusables = Array.from(document.querySelectorAll('a[href]')).map(a => a.getAttribute('href'));
    out.scripts = document.querySelectorAll('script:not([type="application/ld+json"])').length;
    out.rings = Array.from(document.querySelectorAll('body *')).filter(el => { const cs = getComputedStyle(el); return cs.animationName !== 'none' || (parseFloat(cs.transitionDuration) > 0); }).length;
    out.fonts = Array.from(document.fonts).filter(f => f.status === 'loaded').map(f => f.family + ' ' + f.weight);
    out.sheetRows = Array.from(document.querySelectorAll('.sheet figure')).map(f => ({ h3: f.querySelector('h3').textContent, p: Math.round(f.querySelector('p').getBoundingClientRect().height), imgTop: Math.round(f.querySelector('img').getBoundingClientRect().top), imgW: Math.round(f.querySelector('img').getBoundingClientRect().width) }));
    return out;
  });

  await page.addScriptTag({ content: AXE });
  const axeRes = await page.evaluate(async () => {
    const r = await window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] } });
    return { violations: r.violations.map(v => ({ id: v.id, impact: v.impact, n: v.nodes.length, targets: v.nodes.slice(0, 3).map(x => x.target.join(' ')) })), passes: r.passes.length, incomplete: r.incomplete.map(v => v.id) };
  });

  // keyboard focus walk: every focusable control gets a visible 3px ring, white on dark grounds
  const focusInfo = [];
  const nFocus = await page.evaluate(() => document.querySelectorAll('a[href]').length);
  for (let i = 0; i < nFocus + 2; i++) {
    await page.keyboard.press('Tab');
    const f = await page.evaluate(() => { const e = document.activeElement; if (!e || e === document.body) return null; const cs = getComputedStyle(e); const r = e.getBoundingClientRect(); return { el: e.tagName + '.' + e.className + ' ' + e.textContent.trim().slice(0, 26), outlineColor: cs.outlineColor, outlineStyle: cs.outlineStyle, outlineWidth: cs.outlineWidth, w: Math.round(r.width), h: Math.round(r.height) }; });
    if (f) focusInfo.push(f);
  }
  data.focusWalk = focusInfo;
  await page.evaluate(() => { if (document.activeElement) document.activeElement.blur(); window.scrollTo(0, 0); });
  await page.waitForTimeout(100);
  await page.screenshot({ path: path.join(OUT, `top-${w}${tag}.jpg`), type: 'jpeg', quality: 82 });
  await page.screenshot({ path: path.join(OUT, `full-${w}${tag}.jpg`), type: 'jpeg', quality: 82, fullPage: true });

  data.images = checkFiles(data.images);
  data.upscaled = data.images.filter(i => i.upscaled || !i.complete);
  report.views[w] = { ...data, axe: axeRes, consoleErr, pageErr, failed };
  await ctx.close();
}

{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 664 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  await page.goto(BASE, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(250);
  const f = await page.evaluate(() => {
    const r = s => { const e = document.querySelector(s); if (!e) return null; const b = e.getBoundingClientRect(); return { t: Math.round(b.top), b: Math.round(b.bottom), w: Math.round(b.width), h: Math.round(b.height) }; };
    return { vh: window.innerHeight, brand: r('.brand'), h1: r('.hero h1'), btn: r('.hero .btn'), quiet: r('.hero .quiet'), proof: r('.proof'), lead: r('.hero .lead'), eyebrow: r('.hero .label'), hero: r('.hero'), heroImg: r('.hero-media img'), side: document.documentElement.scrollWidth > window.innerWidth };
  });
  await page.screenshot({ path: path.join(OUT, `top-390x664${tag}.jpg`), type: 'jpeg', quality: 82 });
  report.phone664 = f;
  await ctx.close();
}

for (const [w, h, dpr] of [[1440, 900, 2], [390, 844, 2]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: dpr });
  const page = await ctx.newPage();
  await page.goto(BASE, { waitUntil: 'networkidle' });
  await page.evaluate(async () => {
    window.scrollTo(0, document.body.scrollHeight); await new Promise(r => setTimeout(r, 500)); window.scrollTo(0, 0);
    await Promise.all(Array.from(document.images).map(i => i.complete ? 1 : new Promise(r => { i.onload = i.onerror = r; })));
  });
  await page.waitForTimeout(300);
  const dprImgs = await page.evaluate(() => Array.from(document.images).map(i => ({ src: (i.currentSrc || i.src).split('/').pop(), css: [Math.round(i.getBoundingClientRect().width)] })));
  report[`dpr${dpr}-${w}`] = checkFiles(dprImgs);
  await ctx.close();
}

{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto(BASE, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  report.reducedMotionAnimations = await page.evaluate(() => document.getAnimations().length);
  await ctx.close();
}

// JS disabled
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto(BASE, { waitUntil: 'networkidle' });
  await page.screenshot({ path: path.join(OUT, `nojs-390${tag}.jpg`), type: 'jpeg', quality: 82, fullPage: true });
  report.nojs = await page.evaluate(() => ({ bodyText: document.body.innerText.length }));
  await ctx.close();
}

fs.writeFileSync(path.join(OUT, `report${tag}.json`), JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 1));
await browser.close();
