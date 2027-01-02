// Build the JTG Drywall fonts, OG image and thumbnail on GitHub Actions.
// No business photos are used: all four own Instagram photos failed the photo test.
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import { chromium } from "playwright";

const ROOT = process.cwd();
const FONTS = "looks/jtg-drywall/new/assets/fonts";
const IMG = "looks/jtg-drywall/new/assets/img";
const MIME = { ".html": "text/html; charset=utf-8", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".jpg": "image/jpeg", ".png": "image/png", ".css": "text/css" };

fs.mkdirSync(FONTS, { recursive: true });
fs.mkdirSync(IMG, { recursive: true });
fs.mkdirSync("thumbs", { recursive: true });

const FONT_FILES = [
  ["https://fonts.gstatic.com/s/staatliches/v15/HI_OiY8KO6hCsQSoAPmtMYebvpA.woff2", `${FONTS}/staatliches-latin.woff2`],
  ["https://fonts.gstatic.com/s/publicsans/v21/ijwRs572Xtc6ZYQws9YVwnNGfJ4.woff2", `${FONTS}/public-sans-latin.woff2`],
  ["https://raw.githubusercontent.com/google/fonts/main/ofl/staatliches/OFL.txt", `${FONTS}/OFL-Staatliches.txt`],
  ["https://raw.githubusercontent.com/google/fonts/main/ofl/publicsans/OFL.txt", `${FONTS}/OFL-PublicSans.txt`],
];
for (const [url, out] of FONT_FILES) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`font fetch failed ${res.status} ${url}`);
  fs.writeFileSync(out, Buffer.from(await res.arrayBuffer()));
  console.log("font", out, fs.statSync(out).size);
}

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

// OG image 1200x630, type only.
{
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.goto(`http://127.0.0.1:${port}/tools/jtg-drywall/og.html`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready.then(() => true));
  await page.waitForTimeout(400);
  await page.screenshot({ path: `${IMG}/og-1200.jpg`, type: "jpeg", quality: 86, clip: { x: 0, y: 0, width: 1200, height: 630 } });
  await page.close();
  const m = await sharp(`${IMG}/og-1200.jpg`).metadata();
  if (m.width !== 1200 || m.height !== 630) throw new Error(`og size ${m.width}x${m.height}`);
  console.log("og", m.width + "x" + m.height, fs.statSync(`${IMG}/og-1200.jpg`).size);
}

// Thumbnail 500x312 from the 1440 first screen.
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, locale: "en-CA" });
  const errors = [];
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  page.on("response", (r) => { if (r.status() >= 400) errors.push(r.status() + " " + r.url()); });
  await page.goto(`http://127.0.0.1:${port}/looks/jtg-drywall/new/index.html`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready.then(() => true));
  await page.waitForTimeout(400);
  const buf = await page.screenshot({ type: "png" });
  await page.close();
  if (errors.length) throw new Error("page errors: " + errors.join(" | "));
  await sharp(buf).resize(500, 312, { fit: "cover" }).jpeg({ quality: 82 }).toFile("thumbs/jtg-drywall.jpg");
  console.log("thumb", fs.statSync("thumbs/jtg-drywall.jpg").size);
}

await browser.close();
server.close();
