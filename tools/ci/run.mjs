#!/usr/bin/env node
// tools/ci/run.mjs
//
// Checks every folder under exports/ and writes one markdown summary.
//
// For each export:
//   1. Broken links: every local file reference in HTML and CSS must exist,
//      with the exact case. Every external link must not be 404, 410, 5xx or
//      unreachable.
//   2. Console errors: browser console errors and uncaught page errors.
//   3. Sideways scroll at 390 (and 1440): page width must not exceed the viewport.
//   4. Broken images: the page is scrolled top to bottom first, so lazy images
//      start loading. Then every <img> must have finished loading with real
//      pixels (complete and naturalWidth above 0). An image that fails, or that
//      never finishes loading, fails the export.
//   5. Axe accessibility: WCAG 2.0/2.1 A and AA rules. Serious and critical
//      violations fail the export. Moderate and minor are listed.
//   6. Lighthouse: performance and best practices, mobile. Fails below 50
//      performance or below 80 best practices.
//
// A failing check makes that export red. The script exits 1 if any export fails.
//
// Usage:
//   node tools/ci/run.mjs [--only slug1,slug2] [--port 8137]
//
// Needs (free in GitHub Actions): npm install in tools/ci, playwright chromium.

import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import axe from "axe-core";
import lighthouse from "lighthouse";
import { launch as launchChrome } from "chrome-launcher";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const EXPORTS = path.join(ROOT, "exports");

const LIMITS = {
  perf: 50,          // Lighthouse performance score, 0 to 100
  bestPractices: 80, // Lighthouse best practices score, 0 to 100
  axeSerious: 0,     // allowed serious + critical axe violations
  externalLinks: 25, // cap on external links checked per export
  linkTimeoutMs: 9000,
};

const MIME = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8", ".json": "application/json", ".svg": "image/svg+xml", ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".gif": "image/gif", ".ico": "image/x-icon",
  ".woff2": "font/woff2", ".woff": "font/woff", ".ttf": "font/ttf", ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml", ".zip": "application/zip", ".mp4": "video/mp4", ".pdf": "application/pdf", ".md": "text/plain; charset=utf-8",
};

function parseArgs(argv) {
  const o = { only: null, port: 8137 };
  const a = argv.slice(2);
  for (let i = 0; i < a.length; i++) {
    if (a[i] === "--only") o.only = a[++i].split(",").map((s) => s.trim()).filter(Boolean);
    else if (a[i] === "--port") o.port = Number(a[++i]);
  }
  return o;
}

const args = parseArgs(process.argv);

// ---------------------------------------------------------------- static server
// Serves the repo at /demos/ so exports resolve their relative ./assets/ links.
function startServer(port) {
  const server = http.createServer((req, res) => {
    try {
      const u = new URL(req.url, "http://127.0.0.1");
      if (!u.pathname.startsWith("/demos/")) { res.writeHead(404); res.end("not found"); return; }
      let rel = decodeURIComponent(u.pathname.slice("/demos/".length));
      if (rel.endsWith("/")) rel += "index.html";
      const file = path.resolve(ROOT, rel);
      if (!file.startsWith(ROOT + path.sep) && file !== ROOT) { res.writeHead(403); res.end("forbidden"); return; }
      if (!fs.existsSync(file) || !fs.statSync(file).isFile()) { res.writeHead(404); res.end("not found"); return; }
      res.writeHead(200, { "content-type": MIME[path.extname(file).toLowerCase()] || "application/octet-stream", "cache-control": "no-store" });
      fs.createReadStream(file).pipe(res);
    } catch (e) { res.writeHead(500); res.end("error"); }
  });
  return new Promise((resolve) => server.listen(port, "127.0.0.1", () => resolve(server)));
}

// ---------------------------------------------------------------- broken links
function walk(dir, out = []) {
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    const st = fs.statSync(p);
    if (st.isDirectory()) walk(p, out); else out.push(p);
  }
  return out;
}

function refsFromHtml(html) {
  const refs = [];
  const re = /(?:href|src|poster|srcset)\s*=\s*["']([^"']+)["']/gi;
  let m;
  while ((m = re.exec(html))) {
    let v = m[1].trim();
    if (/srcset/i.test(m[0].slice(0, m[0].indexOf("=")))) {
      for (const part of v.split(",")) refs.push(part.trim().split(/\s+/)[0]);
    } else refs.push(v);
  }
  return refs;
}

function refsFromCss(css) {
  const refs = [];
  const re = /url\(\s*["']?([^"')]+)["']?\s*\)/gi;
  let m;
  while ((m = re.exec(css))) refs.push(m[1].trim());
  return refs;
}

function localCheck(slug) {
  const dir = path.join(EXPORTS, slug);
  const files = walk(dir);
  const missing = [];
  const external = new Set();
  const checked = new Set();
  const checkLocal = (raw, fromFile) => {
    let v = raw.trim();
    if (!v || v.startsWith("#") || /^(data|mailto|tel|sms|javascript|blob):/i.test(v)) return;
    if (v.startsWith("//")) { external.add("https:" + v); return; }
    if (/^https?:\/\//i.test(v)) { external.add(v); return; }
    v = v.split("#")[0].split("?")[0];
    if (!v) return;
    try { v = decodeURIComponent(v); } catch (e) { /* keep as written */ }
    const target = v.startsWith("/")
      ? path.join(dir, v.replace(/^\/demos\/exports\/[^/]+\//, "/").replace(/^\/+/, ""))
      : path.resolve(path.dirname(fromFile), v);
    const key = target + "|" + fromFile;
    if (checked.has(key)) return;
    checked.add(key);
    if (!target.startsWith(dir + path.sep) && target !== dir) { missing.push({ ref: raw, in: path.relative(ROOT, fromFile), why: "outside export folder" }); return; }
    if (!fs.existsSync(target)) missing.push({ ref: raw, in: path.relative(ROOT, fromFile), why: "file not found (check case)" });
    else if (fs.statSync(target).isDirectory() && !fs.existsSync(path.join(target, "index.html"))) missing.push({ ref: raw, in: path.relative(ROOT, fromFile), why: "folder has no index.html" });
  };
  for (const f of files) {
    const ext = path.extname(f).toLowerCase();
    if (ext === ".html" || ext === ".htm") { const s = fs.readFileSync(f, "utf8"); for (const r of refsFromHtml(s)) checkLocal(r, f); }
    else if (ext === ".css") { const s = fs.readFileSync(f, "utf8"); for (const r of refsFromCss(s)) checkLocal(r, f); }
  }
  return { missing, external: [...external] };
}

async function probeExternal(url) {
  const ua = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";
  const tryFetch = async (method) => {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), LIMITS.linkTimeoutMs);
    try {
      const r = await fetch(url, { method, redirect: "follow", signal: ctrl.signal, headers: { "user-agent": ua, accept: "text/html,application/xhtml+xml,*/*;q=0.8" } });
      return r.status;
    } catch (e) { return e.name === "AbortError" ? "timeout" : "net:" + (e.cause?.code || e.message || "error"); }
    finally { clearTimeout(t); }
  };
  let status = await tryFetch("HEAD");
  if (status === 405 || status === 403 || status === 501 || status === 400) status = await tryFetch("GET");
  return status;
}

const BOT_WALL_HOSTS = /(^|\.)(facebook\.com|fb\.com|instagram\.com|tiktok\.com|x\.com|twitter\.com|linkedin\.com)$/i;

function externalVerdict(status, url) {
  if (typeof status !== "number") return false;                      // timeout or network failure
  if (status >= 200 && status < 400) return true;
  if ([401, 403, 405, 429].includes(status)) return true;            // bot walls, not broken links
  if (status === 400) {                                               // Meta and X answer plain fetch with 400
    try { if (BOT_WALL_HOSTS.test(new URL(url).hostname)) return true; } catch (e) { /* ignore */ }
  }
  return false;
}

// ---------------------------------------------------------------- browser checks
async function browserAndAxe(browser, slug, baseUrl) {
  const out = { consoleErrors: [], failedRequests: [], sideways: {}, brokenImages: [], axe: [] };
  for (const [w, h] of [[1440, 900], [390, 664]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    page.on("console", (m) => { if (m.type() === "error") out.consoleErrors.push(`${w}px: ${m.text().slice(0, 200)}`); });
    page.on("pageerror", (e) => out.consoleErrors.push(`${w}px: ${String(e).slice(0, 200)}`));
    page.on("response", (r) => { if (r.status() >= 400) out.failedRequests.push(`${r.status()} ${r.url().replace(baseUrl, "")}`); });
    page.on("requestfailed", (r) => out.failedRequests.push(`FAILED ${r.url().replace(baseUrl, "")} (${r.failure()?.errorText || "error"})`));
    await page.goto(baseUrl, { waitUntil: "load", timeout: 45000 });
    await page.waitForLoadState("networkidle", { timeout: 10000 }).catch(() => {});
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(150);
    const r = await page.evaluate(() => {
      return { sw: document.documentElement.scrollWidth, iw: innerWidth };
    });
    out.sideways[w] = r.sw > r.iw + 1 ? r.sw - r.iw : 0;
    // Scroll the whole page so images with loading="lazy" start loading.
    await page.evaluate(async () => {
      const step = Math.max(300, Math.floor(innerHeight * 0.8));
      for (let y = 0; y < document.documentElement.scrollHeight + step; y += step) {
        window.scrollTo(0, y);
        await new Promise((res) => setTimeout(res, 80));
      }
      window.scrollTo(0, 0);
    });
    // Wait until every image has finished loading (loaded, or failed).
    await page.waitForFunction(() => [...document.images].every((i) => i.complete), null, { timeout: 15000 }).catch(() => {});
    await page.waitForTimeout(150);
    const im = await page.evaluate(() => {
      const all = [...document.images];
      const broken = all.filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.getAttribute("src"));
      const pending = all.filter((i) => !i.complete).map((i) => i.getAttribute("src"));
      return { broken, pending };
    });
    for (const s of im.broken) out.brokenImages.push(`${w}px: ${s} (loaded with no pixels)`);
    for (const s of im.pending) out.brokenImages.push(`${w}px: ${s} (did not finish loading)`);
    if (w === 390) {
      await page.addScriptTag({ content: axe.source });
      const res = await page.evaluate(async () => {
        const r = await window.axe.run(document, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] } });
        return r.violations.map((v) => ({ id: v.id, impact: v.impact, help: v.help, nodes: v.nodes.length, sample: v.nodes[0]?.target?.join(" ") || "" }));
      });
      out.axe = res;
    }
    await ctx.close();
  }
  out.consoleErrors = [...new Set(out.consoleErrors)];
  out.failedRequests = [...new Set(out.failedRequests)];
  out.brokenImages = [...new Set(out.brokenImages)];
  return out;
}

// ---------------------------------------------------------------- lighthouse
async function runLighthouseOnce(url) {
  const chromePath = chromium.executablePath();
  const chrome = await launchChrome({
    chromePath,
    chromeFlags: ["--headless=new", "--no-sandbox", "--disable-gpu", "--disable-dev-shm-usage"],
  });
  try {
    const res = await lighthouse(url, {
      port: chrome.port,
      output: "json",
      logLevel: "error",
      onlyCategories: ["performance", "best-practices"],
      formFactor: "mobile",
      screenEmulation: { mobile: true, width: 390, height: 664, deviceScaleFactor: 1, disabled: false },
      throttlingMethod: "simulate",
    });
    const c = res.lhr.categories;
    return {
      perf: Math.round((c.performance?.score ?? 0) * 100),
      bp: Math.round((c["best-practices"]?.score ?? 0) * 100),
    };
  } finally {
    try { await chrome.kill(); } catch (e) { /* ignore */ }
  }
}

// Lighthouse keeps a process-wide mark log, so two runs in one Node process must
// never overlap: run them one at a time through a promise chain. Each run gets
// one retry for a busy runner.
async function runLighthouseWithRetry(url) {
  let lastErr;
  for (let attempt = 0; attempt < 2; attempt++) {
    try { return await runLighthouseOnce(url); }
    catch (e) { lastErr = e; await new Promise((r) => setTimeout(r, 2000)); }
  }
  throw lastErr;
}
let lhChain = Promise.resolve();
function runLighthouse(url) {
  const p = lhChain.then(() => runLighthouseWithRetry(url));
  lhChain = p.then(() => {}, () => {});
  return p;
}

// ---------------------------------------------------------------- per export
async function checkExport(browser, slug, base) {
  const res = { slug, checks: {}, fatal: null };
  try {
    const url = `${base}/exports/${slug}/`;
    const links = localCheck(slug);
    const ext = links.external.slice(0, LIMITS.externalLinks);
    const extBad = [];
    for (const e of ext) {
      const st = await probeExternal(e);
      if (!externalVerdict(st, e)) extBad.push({ url: e, status: st });
    }
    res.checks.links = {
      ok: links.missing.length === 0 && extBad.length === 0,
      missing: links.missing.slice(0, 12), missingCount: links.missing.length,
      externalChecked: ext.length, externalTotal: links.external.length, extBad,
    };
    const b = await browserAndAxe(browser, slug, url);
    res.checks.console = { ok: b.consoleErrors.length === 0 && b.failedRequests.length === 0, errors: b.consoleErrors.slice(0, 8), failedRequests: b.failedRequests.slice(0, 8) };
    res.checks.scroll = { ok: !b.sideways[390] && !b.sideways[1440], at390: b.sideways[390], at1440: b.sideways[1440] };
    res.checks.images = { ok: b.brokenImages.length === 0, broken: b.brokenImages.slice(0, 8) };
    const serious = b.axe.filter((v) => v.impact === "serious" || v.impact === "critical");
    res.checks.axe = { ok: serious.length <= LIMITS.axeSerious, serious: serious.slice(0, 8), all: b.axe.slice(0, 12), total: b.axe.length, nodes: b.axe.reduce((n, v) => n + v.nodes, 0) };
    const lh = await runLighthouse(url);
    res.checks.lighthouse = { ok: lh.perf >= LIMITS.perf && lh.bp >= LIMITS.bestPractices, ...lh };
  } catch (e) {
    res.fatal = String(e.message || e).slice(0, 300);
  }
  res.ok = !res.fatal && Object.values(res.checks).every((c) => c.ok);
  return res;
}

// ---------------------------------------------------------------- summary
function summaryMarkdown(results, meta) {
  const L = [];
  L.push("# Demo exports check");
  L.push("");
  L.push(`Commit \`${meta.sha}\` on \`${meta.ref}\`. ${results.filter((r) => r.ok).length} of ${results.length} exports pass.`);
  L.push("");
  L.push("| Export | Result | Perf | Best practices | Axe serious+critical | Axe total issues | Console errors | Broken links | Sideways scroll 390 | Broken images |");
  L.push("|---|---|---|---|---|---|---|---|---|---|");
  for (const r of results) {
    if (r.fatal) { L.push(`| ${r.slug} | FAIL | - | - | - | - | - | - | - | - |`); continue; }
    const c = r.checks;
    L.push(`| ${r.slug} | ${r.ok ? "PASS" : "FAIL"} | ${c.lighthouse.perf} | ${c.lighthouse.bp} | ${c.axe.serious.length} | ${c.axe.total} (${c.axe.nodes} nodes) | ${c.console.errors.length + c.console.failedRequests.length} | ${c.links.missingCount + c.links.extBad.length} | ${c.scroll.at390}px | ${c.images.broken.length} |`);
  }
  L.push("");
  const bad = results.filter((r) => !r.ok);
  if (bad.length) {
    L.push("## What failed");
    L.push("");
    for (const r of bad) {
      L.push(`### ${r.slug}`);
      if (r.fatal) { L.push(`- Check crashed: ${r.fatal}`); continue; }
      const c = r.checks;
      if (!c.lighthouse.ok) L.push(`- Lighthouse: performance ${c.lighthouse.perf} (need ${LIMITS.perf}+), best practices ${c.lighthouse.bp} (need ${LIMITS.bestPractices}+).`);
      if (!c.axe.ok) for (const v of c.axe.serious) L.push(`- Axe (${v.impact}): ${v.id} - ${v.help} (${v.nodes} node${v.nodes === 1 ? "" : "s"}, e.g. \`${v.sample}\`).`);
      for (const e of c.console.errors) L.push(`- Console: ${e}`);
      for (const e of c.console.failedRequests) L.push(`- Request failed: ${e}`);
      for (const m of c.links.missing) L.push(`- Broken local link: \`${m.ref}\` in \`${m.in}\` (${m.why}).`);
      for (const e of c.links.extBad) L.push(`- Broken external link: ${e.url} (${e.status}).`);
      if (!c.scroll.ok) L.push(`- Sideways scroll: ${c.scroll.at390}px at 390, ${c.scroll.at1440}px at 1440.`);
      for (const i of c.images.broken) L.push(`- Broken image: ${i}`);
    }
    L.push("");
  }
  L.push("## Limits");
  L.push("");
  L.push(`- Lighthouse mobile: performance at least ${LIMITS.perf}, best practices at least ${LIMITS.bestPractices}.`);
  L.push("- Axe: WCAG 2.0/2.1 A and AA rules at 390px. Serious and critical violations fail the export.");
  L.push(`- Links: every local reference must exist with exact case. Up to ${LIMITS.externalLinks} external links per export are requested; 404, 410, 5xx and unreachable fail. 401, 403, 405, 429, and 400 from Meta/X hosts are treated as bot walls and pass.`);
  L.push("- Console: console errors, uncaught errors and failed requests fail.");
  L.push("- Scroll: page must not scroll sideways at 390 or 1440.");
  return L.join("\n") + "\n";
}

// ---------------------------------------------------------------- main
async function main() {
  const slugs = (args.only || fs.readdirSync(EXPORTS).filter((n) => fs.statSync(path.join(EXPORTS, n)).isDirectory())).sort();
  const server = await startServer(args.port);
  const base = `http://127.0.0.1:${args.port}/demos`;
  const browser = await chromium.launch({ args: ["--disable-gpu", "--disable-dev-shm-usage", "--no-sandbox"] });
  const results = new Array(slugs.length);
  let next = 0;
  const worker = async () => {
    while (true) {
      const i = next++;
      if (i >= slugs.length) return;
      results[i] = await checkExport(browser, slugs[i], base);
      const r = results[i];
      console.log(`${r.ok ? "PASS" : "FAIL"} ${r.slug}`, r.fatal ? r.fatal : JSON.stringify(Object.fromEntries(Object.entries(r.checks).map(([k, v]) => [k, v.ok]))));
    }
  };
  await Promise.all([worker(), worker(), worker()]);
  await browser.close();
  server.close();

  const meta = { sha: (process.env.GITHUB_SHA || "local").slice(0, 12), ref: process.env.GITHUB_REF_NAME || "local" };
  const md = summaryMarkdown(results, meta);
  console.log("\n" + md);
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, md);
  for (const r of results) if (!r.ok) console.log(`::error title=export ${r.slug}::The check for exports/${r.slug} failed. See the job summary.`);
  process.exit(results.every((r) => r.ok) ? 0 : 1);
}

main().catch((e) => { console.error(e); process.exit(1); });
