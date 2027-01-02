// tools/supreme-eavestrough/build-thumb.mjs
// Screenshots the local page at 1440x900 and writes thumbs/supreme-eavestrough.jpg
// (500x312). Runs in GitHub Actions after the images are built.
import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import sharp from "sharp";
import { chromium } from "playwright";

const ROOT = path.resolve(import.meta.dirname, "../..");
const MIME = { ".html": "text/html; charset=utf-8", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".jpg": "image/jpeg", ".webp": "image/webp", ".png": "image/png", ".avif": "image/avif" };

const server = http.createServer((req, res) => {
  const u = decodeURIComponent(req.url.split("?")[0]);
  const p = path.join(ROOT, u);
  fs.readFile(p, (e, b) => {
    if (e) { res.statusCode = 404; res.end("not found"); return; }
    res.setHeader("content-type", MIME[path.extname(p)] || "application/octet-stream");
    res.end(b);
  });
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const port = server.address().port;
const browser = await chromium.launch({ args: ["--no-sandbox", "--disable-gpu", "--disable-dev-shm-usage"] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, locale: "en-CA" });
const errors = [];
page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
page.on("response", (r) => { if (r.status() >= 400) errors.push(r.status() + " " + r.url()); });
await page.goto(`http://127.0.0.1:${port}/looks/supreme-eavestrough/new/index.html`, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready.then(() => true));
await page.waitForTimeout(600);
const buf = await page.screenshot({ type: "png" });
await browser.close();
server.close();
if (errors.length) throw new Error("page errors: " + errors.join(" | "));
fs.mkdirSync(path.join(ROOT, "thumbs"), { recursive: true });
await sharp(buf).resize(500, 312, { fit: "cover" }).jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(ROOT, "thumbs/supreme-eavestrough.jpg"));
console.log("thumb", fs.statSync(path.join(ROOT, "thumbs/supreme-eavestrough.jpg")).size);
