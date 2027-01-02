// Thumbnail for the demo index: 500x312 from the 1440 first screen of the built page.
import { chromium } from "playwright";
import sharp from "sharp";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const MIME = { ".html": "text/html; charset=utf-8", ".webp": "image/webp", ".avif": "image/avif", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".jpg": "image/jpeg", ".png": "image/png", ".css": "text/css", ".js": "text/javascript" };
const server = http.createServer((req, res) => {
  const u = decodeURIComponent(req.url.split("?")[0]);
  let p = path.join(ROOT, u);
  if (u.endsWith("/")) p = path.join(p, "index.html");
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
await page.goto(`http://127.0.0.1:${port}/looks/cd-roofing/new/`, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(400);
const buf = await page.screenshot({ type: "png" });
await browser.close();
server.close();
if (errors.length) throw new Error("page errors: " + errors.join(" | "));
fs.mkdirSync("thumbs", { recursive: true });
await sharp(buf).resize(500, 312, { fit: "cover" }).jpeg({ quality: 82 }).toFile("thumbs/cd-roofing.jpg");
console.log("thumb written", fs.statSync("thumbs/cd-roofing.jpg").size, "bytes");
