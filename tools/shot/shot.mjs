#!/usr/bin/env node
// tools/shot/shot.mjs
//
// First-screen screenshots at the two sizes we check every page at:
//   1440 x 900  (desktop)
//   390 x 664   (phone)
//
// Two engines:
//   chromium (default)  Chrome rendering
//   webkit              Safari rendering (Playwright's WebKit build)
//
// Setup:
//   npm i playwright
//   npx playwright install chromium webkit        (add --with-deps on a fresh Linux box)
//
// Usage:
//   node tools/shot/shot.mjs <url> [<url> ...] [--out shots] [--browser chromium|webkit|both]
//                             [--widths 1440x900,390x664] [--full] [--prefix name]
//
// Files are written as <out>/<last-two-path-parts>-<engine>-<w>x<h>.png
// e.g. shots/looks-oz-floors-look-1-webkit-390x664.png
//
// Examples:
//   node tools/shot/shot.mjs https://colinfmalcolm-beep.github.io/demos/looks/jj-painting/look-1.html --browser both
//   node tools/shot/shot.mjs http://127.0.0.1:8000/exports/dj-hardwood/ --out /tmp/shots --browser webkit

import fs from "node:fs";
import path from "node:path";

const SIZES = [[1440, 900], [390, 664]];

function parseArgs(argv) {
  const o = { urls: [], out: "shots", browser: "chromium", sizes: SIZES, full: false, prefix: "" };
  const a = argv.slice(2);
  for (let i = 0; i < a.length; i++) {
    if (!a[i].startsWith("--")) { o.urls.push(a[i]); continue; }
    const k = a[i].slice(2);
    if (k === "full") o.full = true;
    else if (k === "out") o.out = a[++i];
    else if (k === "browser") o.browser = a[++i];
    else if (k === "prefix") o.prefix = a[++i];
    else if (k === "widths") o.sizes = a[++i].split(",").map((s) => s.toLowerCase().split("x").map(Number));
    else { console.error("unknown option --" + k); process.exit(2); }
  }
  if (!o.urls.length) {
    console.error("usage: node tools/shot/shot.mjs <url> [<url> ...] [--out dir] [--browser chromium|webkit|both] [--widths 1440x900,390x664] [--full] [--prefix name]");
    process.exit(2);
  }
  return o;
}

function tag(url) {
  const u = new URL(url);
  const parts = u.pathname.split("/").filter(Boolean).map((p) => p.replace(/\.html?$/i, ""));
  return parts.slice(-2).join("-").replace(/[^a-z0-9-]+/gi, "-").toLowerCase() || u.hostname;
}

async function main() {
  const o = parseArgs(process.argv);
  const { chromium, webkit } = await import("playwright");
  const engines = o.browser === "both" ? ["chromium", "webkit"] : [o.browser];
  for (const e of engines) if (!["chromium", "webkit"].includes(e)) { console.error("browser must be chromium, webkit or both"); process.exit(2); }
  fs.mkdirSync(o.out, { recursive: true });

  for (const engine of engines) {
    const launcher = engine === "webkit" ? webkit : chromium;
    const browser = await launcher.launch({ args: engine === "chromium" ? ["--disable-gpu", "--disable-dev-shm-usage"] : [] });
    for (const url of o.urls) {
      for (const [w, h] of o.sizes) {
        const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
        const page = await ctx.newPage();
        const errs = [];
        page.on("pageerror", (err) => errs.push(String(err)));
        page.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
        await page.goto(url, { waitUntil: "load", timeout: 60000 });
        await page.waitForLoadState("networkidle", { timeout: 8000 }).catch(() => {});
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(200);
        await page.evaluate(() => window.scrollTo(0, 0));
        const file = path.join(o.out, `${o.prefix ? o.prefix + "-" : ""}${tag(url)}-${engine}-${w}x${h}.png`);
        await page.screenshot({ path: file, fullPage: o.full });
        const size = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: innerWidth }));
        console.log(JSON.stringify({ file, engine, url, viewport: `${w}x${h}`, sidewaysScroll: size.sw > size.iw + 1 ? size.sw - size.iw : 0, consoleErrors: errs.length }));
        await ctx.close();
      }
    }
    await browser.close();
  }
}

main().catch((e) => { console.error(e.message || e); process.exit(1); });
