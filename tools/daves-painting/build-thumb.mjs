#!/usr/bin/env node
// Rebuilds thumbs/daves-painting.jpg: first screen of the page at 1440x900,
// scaled to 500 px wide, JPEG quality 72. Same look as the committed thumb.
//
// Setup:
//   npm install --no-save --no-package-lock sharp@0.35.6 playwright@1.66.1
//   npx playwright install chromium
//   python3 -m http.server 8123 -d . &
//   node tools/daves-painting/build-thumb.mjs
// THUMB_URL overrides the page URL.
import { chromium } from "playwright";
import sharp from "sharp";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "../..");
const URL = process.env.THUMB_URL || "http://127.0.0.1:8123/looks/daves-painting/new/";
const OUT = path.join(ROOT, "thumbs/daves-painting.jpg");

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
await page.goto(URL, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(400);
const png = await page.screenshot({ type: "png" });
await browser.close();

await sharp(png).resize({ width: 500 }).jpeg({ quality: 72, mozjpeg: true }).toFile(OUT);
const meta = await sharp(OUT).metadata();
console.log(JSON.stringify({ out: "thumbs/daves-painting.jpg", width: meta.width, height: meta.height, bytes: (await import("node:fs")).statSync(OUT).size }));
