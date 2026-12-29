import fs from 'fs';
import path from 'path';
import http from 'http';
import { execSync } from 'child_process';
import { chromium } from 'playwright';
import sharp from 'sharp';

const root = process.cwd();
const site = path.join(root, 'looks/colin-site');
const fontsDir = path.join(site, 'assets/fonts');
const imgDir = path.join(site, 'assets/img-neu');
fs.mkdirSync(fontsDir, { recursive: true });
fs.mkdirSync(imgDir, { recursive: true });

const fonts = [['archivo','400','normal'],['archivo','500','normal'],['archivo','600','normal'],['archivo','700','normal'],['newsreader','400','italic'],['ibm-plex-mono','500','normal']];
for (const [fam, w, st] of fonts) {
  const name = `${fam}-${w}-${st}.woff2`;
  const r = await fetch(`https://cdn.jsdelivr.net/fontsource/fonts/${fam}@latest/latin-${w}-${st}.woff2`);
  if (!r.ok) throw new Error('font ' + name + ' ' + r.status);
  const buf = Buffer.from(await r.arrayBuffer());
  fs.writeFileSync(path.join(fontsDir, name), buf);
  console.log('font', name, buf.length);
}

const demos = {
  tt: 'https://t-and-t-nail-salon-demo-r48rkw.freebuff.site',
  cravable: 'https://cravable-arrangements-demo-rphydu.freebuff.site',
  sonas: 'https://colinfmalcolm-beep.github.io/demos/exports/sonas-beauty/',
  elite: 'https://complete-elite-flooring-demo-3a88bg.freebuff.site',
};
const rawDir = path.join(site, '_build/raw');
fs.mkdirSync(rawDir, { recursive: true });
const browser = await chromium.launch();
async function snap(url, opts, wipe, file, pre) {
  const ctx = await browser.newContext(opts);
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'load', timeout: 60000 });
  await page.waitForTimeout(pre);
  await page.evaluate(async (step) => { for (let y = 0; y < document.body.scrollHeight; y += step) { scrollTo(0, y); await new Promise(r => setTimeout(r, 170)); } scrollTo(0, 0); }, wipe);
  await page.waitForTimeout(1900);
  await page.screenshot({ path: file, fullPage: true });
  await ctx.close();
}
for (const [k, url] of Object.entries(demos)) {
  const df = path.join(rawDir, k + '-1440.png');
  const mf = path.join(rawDir, k + '-390.png');
  await snap(url, { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 }, 600, df, 3500);
  await snap(url, { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }, 500, mf, 3000);
  const de = await sharp(df).extract({ left: 0, top: 0, width: 1440, height: 2600 }).webp({ quality: 60, effort: 5 }).toBuffer();
  fs.writeFileSync(path.join(imgDir, k + '-1440.webp'), de);
  const ph = await sharp(mf).extract({ left: 0, top: 0, width: 780, height: 5600 }).resize({ width: 480 }).webp({ quality: 52, effort: 5 }).toBuffer();
  fs.writeFileSync(path.join(imgDir, k + '-390.webp'), ph);
  console.log('img', k, (de.length / 1024 | 0) + 'K', (ph.length / 1024 | 0) + 'K');
}

const mime = { '.html': 'text/html; charset=utf-8', '.webp': 'image/webp', '.woff2': 'font/woff2', '.png': 'image/png' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p.endsWith('/')) p += 'index.html';
  const f = path.join(root, p.replace(/^\/+/, ''));
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end('nf'); return; }
  res.writeHead(200, { 'content-type': mime[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
await new Promise(r => server.listen(3017, '127.0.0.1', r));

for (const v of ['a', 'b']) {
  const url = `http://127.0.0.1:3017/looks/colin-site/look-${v}/`;
  let ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  let page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'load', timeout: 60000 });
  await page.waitForTimeout(2000);
  await page.screenshot({ path: path.join(site, `look-${v}-1440-first.png`) });
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 420) { scrollTo(0, y); await new Promise(r => setTimeout(r, 90)); } scrollTo(0, 0); });
  await page.waitForTimeout(1400);
  await page.screenshot({ path: path.join(site, `look-${v}-1440-full.png`), fullPage: true });
  await page.evaluate(() => { const e = document.querySelector('.screen'); const r = e.getBoundingClientRect(); scrollTo(0, scrollY + r.top - innerHeight * 0.45); });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: path.join(site, `look-${v}-1440-demo.png`) });
  await ctx.close();
  ctx = await browser.newContext({ viewport: { width: 390, height: 664 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'load', timeout: 60000 });
  await page.waitForTimeout(2000);
  await page.screenshot({ path: path.join(site, `look-${v}-390-first.png`) });
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 420) { scrollTo(0, y); await new Promise(r => setTimeout(r, 90)); } scrollTo(0, 0); });
  await page.waitForTimeout(1400);
  await page.screenshot({ path: path.join(site, `look-${v}-390-full.png`), fullPage: true });
  await page.evaluate(() => { const e = document.querySelector('.screen'); const r = e.getBoundingClientRect(); scrollTo(0, scrollY + r.top - innerHeight * 0.4); });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: path.join(site, `look-${v}-390-demo.png`) });
  await ctx.close();
  console.log('shots', v);
}
await browser.close();
server.close();
fs.rmSync(rawDir, { recursive: true, force: true });
const git = 'git -c user.name="github-actions[bot]" -c user.email="41898282+github-actions[bot]@users.noreply.github.com"';
try {
  execSync(`${git} add looks/colin-site && ${git} commit -m "Build assets and screenshots for Colin site looks a and b" && git pull --rebase origin main && git push origin main`, { cwd: root, stdio: 'inherit' });
} catch (e) { console.error('GITFAIL', e.message.slice(0, 400)); process.exitCode = 1; }
