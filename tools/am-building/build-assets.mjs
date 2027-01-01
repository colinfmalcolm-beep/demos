// tools/am-building/build-assets.mjs
// Rebuilds the AM Building Solutions rebuild page images and fonts from their public sources:
//   photos: the shop's Google Maps listing photos (lh3.googleusercontent.com), full size (=s0)
//   fonts:  self-hosted Fontshare files already in the repo (looks/video-set/assets/fonts):
//           Clash Display 600 and 700, Satoshi 400 and 700
// The five source photos are pinned by sha256, so the output matches the assets checked with the page.
// Run locally with: node tools/am-building/build-assets.mjs
// Needs sharp: npm install --no-save sharp@0.35.6
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import crypto from "node:crypto";
import { photo } from "../photo/photo.mjs";
import { grade, sharp } from "../../starters/photo-grade.mjs";

const ROOT = path.resolve(import.meta.dirname, "..", "..");
const OUT_IMG = path.join(ROOT, "looks/am-building/rebuild/assets/img");
const OUT_FONT = path.join(ROOT, "looks/am-building/rebuild/assets/fonts");
const OUT_ASSETS = path.join(ROOT, "looks/am-building/rebuild/assets");
const TMP = path.join(os.tmpdir(), "am-building-assets");
const CDN = "https://lh3.googleusercontent.com/";

// Google Maps listing photos for AM Building Solutions & Services LTD,
// place ID ChIJZQa94qqbK4gRhGr345ozcsY. Listing swept 2027-01-01; full-size files read from the listing URLs.
const SRC = {
  p10: { url: CDN + "gps-cs-s/ALf8eb5hPugtWp-A5k8J7sNU82ZUDwjP9foznjVZnrHyWJ5zuGHcLDjPHOwzYvc-He9HJ7_LZg8NyKiI1TdQu6mdLgFNU-GOtL5HgRKgFBNcX8WuWPbNSlVViw8-EfPaU2AADJb0uUUKBpbqPuUa=s0", sha256: "1f3e6236bc38a6b5b364d62d37f57ec4ed7ba2e8f75ee1553ad28cdb6e8517e3", real: [5471, 3647] },
  p12: { url: CDN + "gps-cs-s/ALf8eb7J78HbFBDya3oqC0DpCVRJMlQ0llIsG39DDioVz2Mx_mcbiDl1DX_0EYKARuR-7kShn1O0n08HdznQfR3fNht_baHEESQOTId7qmr7scqpy0kFhfOeB_JYqUXT8dN0rRxOF2WHJ9VEn3A=s0", sha256: "5b9b32748f86ef0644602f98d701234aa4a92b361eb6951f7ff000336d1c8a83", real: [5176, 3456] },
  p14: { url: CDN + "gps-cs-s/ALf8eb7_zA3VAXj8hajtGNsf9lVxi6-Qh7oHbE_tliIn4bJPeOXQS7rwZLNZICY_ePPy8q6bb-NzR5XUrwbWP1i9jPA1CgKfw9ytLWIR5N7Kqot25y8U--cdEVSWcxWrN2h0qLSp9l_JOTIJZu3G=s0", sha256: "27863308c1b196fdd766f8728b1025a5878d2570fcbcdde1ef8206953983c15c", real: [7958, 5311] },
  p06: { url: CDN + "grass-cs/AL4_8Wg7kuif87stZD8A5ug0bRgyF1sA62yqs9caJNc7fd8VJRX_JloUuC6DeuWzjbllIR4PPWEcTL1Q5Yi_v62MBXAeK-l_NEt9KT0Vdbrq4OXBEWtDOG5iozTfRZgnJa92BsPKP_rAwQwuSfu7=s0", sha256: "11cffd07fd63c5e284282a8ce6da97ab17dfc3068352e774432ae351e0739f58", real: [4032, 3024] },
  p11: { url: CDN + "gps-cs-s/ALf8eb46Y4OGv0u-Za0hfpb8nCSwDshKCWJZbDqwwzMiDgY4IQUupYlTnQNW5-xjMvRNM3kpz-6iyIPVWPUfsBHnTfnP3T4IDgca0FqsA4EJsShE_eU3ZwcyCHPqRLhitirsWuv-qlNVfMDsXokm=s0", sha256: "7757a292d8b8c46c7628d4576f9a068589b73b376782d9419f225157ef55ae79", real: [3024, 4032] },
};

// Crop 25 percent of the area around the focus point, one grade strength 1 on every photo.
const JOBS = [
  { name: "hero-desk", key: "p10", focus: [50, 45], crop: 25, widths: [2400, 1600, 900], quality: 76 },
  { name: "work-kitchen", key: "p12", focus: [50, 50], crop: 25, widths: [1400, 1000, 700], quality: 80 },
  { name: "work-bath", key: "p14", focus: [45, 55], crop: 25, widths: [1200, 800, 560], quality: 80 },
  // Cabinets: right edge pulled in 8.5 percent from the first crop (28 percent of the area removed) so the blue chair leaves the frame.
  { name: "work-cabinets", key: "p06", focus: [0, 39.74], crop: 28, widths: [1000, 700, 480], quality: 80 },
  { name: "visit-front", key: "p11", focus: [50, 48], crop: 25, widths: [800, 560, 400], quality: 80 },
];

// Phone hero: an art-directed tall slice of the full p10 source for the 390x844 first screen.
const PHONE = { key: "p10", left: 1455, top: 0, width: 1685, height: 3647, widths: [1170, 780, 560], quality: 78 };

const FONT_FILES = [
  "clash-display-600.woff2",
  "clash-display-700.woff2",
  "satoshi-400.woff2",
  "satoshi-700.woff2",
];

const FONT_LICENSE = `Fontshare Free Font License (ITF)
Typefaces: Clash Display (weights 600, 700) and Satoshi (weights 400, 700)
Source: https://www.fontshare.com/fonts/clash-display and https://www.fontshare.com/fonts/satoshi
License: https://www.fontshare.com/licenses/ffl
Free for personal and commercial use. The files in this folder are copied from the
repo's self-hosted set in looks/video-set/assets/fonts/.
`;

const EXPECTED_IMAGES = [
  ...JOBS.flatMap((j) => j.widths.map((w) => `${j.name}-${w}.webp`)),
  ...PHONE.widths.map((w) => `hero-phone-${w}.webp`),
  "og.jpg",
].sort();
const EXPECTED_FONTS = [...FONT_FILES, "LICENSE-fontshare.txt"].sort();

const sha256 = (file) => crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");

async function get(url, dest) {
  const res = await fetch(url, { headers: { "user-agent": "Mozilla/5.0 am-building-assets", referer: "https://www.google.com/maps/" } });
  if (!res.ok) throw new Error("Download failed " + res.status + " " + url);
  fs.writeFileSync(dest, Buffer.from(await res.arrayBuffer()));
}

async function main() {
  fs.rmSync(OUT_IMG, { recursive: true, force: true });
  fs.rmSync(OUT_FONT, { recursive: true, force: true });
  fs.mkdirSync(OUT_IMG, { recursive: true });
  fs.mkdirSync(OUT_FONT, { recursive: true });
  fs.mkdirSync(TMP, { recursive: true });
  fs.mkdirSync(OUT_ASSETS, { recursive: true });

  const sources = {};
  for (const [key, s] of Object.entries(SRC)) {
    const p = path.join(TMP, key + ".jpg");
    await get(s.url, p);
    if (sha256(p) !== s.sha256) throw new Error(`${key} sha256 mismatch: ${sha256(p)}`);
    sources[key] = p;
  }

  const rows = [];
  for (const j of JOBS) {
    const s = SRC[j.key];
    const r = await photo(sources[j.key], {
      out: OUT_IMG, name: j.name, focus: j.focus, crop: j.crop, widths: j.widths,
      format: "webp", quality: j.quality, strength: 1,
    });
    if (r.real.width !== s.real[0] || r.real.height !== s.real[1]) {
      throw new Error(`${j.key} expected ${s.real.join("x")} but got ${r.real.width}x${r.real.height}`);
    }
    for (const o of r.outputs) {
      if (o.width >= r.crop.width) throw new Error(`${j.name} export ${o.width} is not narrower than crop ${r.crop.width}`);
      rows.push({ file: path.basename(o.file), out: `${o.width}x${o.height}`, bytes: o.bytes, crop: `${r.crop.width}x${r.crop.height} at ${r.crop.left},${r.crop.top} (${r.crop.percentOfArea}%)`, grade: r.grade.strength });
    }
  }

  // Phone hero: tall slice of the full p10 source, same grade strength 1, never wider than the slice.
  const upright = await sharp(sources[PHONE.key]).autoOrient().toBuffer();
  const meta = await sharp(upright).metadata();
  if (PHONE.left + PHONE.width > meta.width || PHONE.top + PHONE.height > meta.height) throw new Error("phone crop is outside the source");
  const slice = await sharp(upright).extract({ left: PHONE.left, top: PHONE.top, width: PHONE.width, height: PHONE.height }).png().toBuffer();
  for (const w of PHONE.widths) {
    if (w >= PHONE.width) throw new Error(`phone export ${w} is not narrower than the slice`);
    const out = path.join(OUT_IMG, `hero-phone-${w}.webp`);
    const m = await grade(slice, { strength: 1 }).resize({ width: w }).webp({ quality: PHONE.quality }).toFile(out);
    rows.push({ file: `hero-phone-${w}.webp`, out: `${m.width}x${m.height}`, bytes: fs.statSync(out).size, crop: `${PHONE.width}x${PHONE.height} at ${PHONE.left},${PHONE.top}`, grade: 1 });
  }

  // OG image: 1200x630 metadata crop of the graded hero photo, same 25 percent box.
  const k = Math.sqrt(1 - 25 / 100);
  const cw = Math.round(meta.width * k), ch = Math.round(meta.height * k);
  const left = Math.round(0.5 * meta.width - 0.5 * cw), top = Math.round(0.45 * meta.height - 0.45 * ch);
  const tile = await sharp(upright).extract({ left, top, width: cw, height: ch }).png().toBuffer();
  const graded = grade(tile, { strength: 1 });
  const ogPath = path.join(OUT_IMG, "og.jpg");
  await sharp(await graded.png().toBuffer())
    .resize(1200, 630, { fit: "cover", position: "centre" })
    .jpeg({ quality: 80, mozjpeg: true, progressive: true })
    .toFile(ogPath);
  const ogMeta = await sharp(ogPath).metadata();
  if (ogMeta.width !== 1200 || ogMeta.height !== 630) throw new Error("OG image is " + ogMeta.width + "x" + ogMeta.height);
  rows.push({ file: "og.jpg", out: `${ogMeta.width}x${ogMeta.height}`, bytes: fs.statSync(ogPath).size, crop: "1200x630 from the p10 25% box", grade: 1 });

  // Fonts: copy the repo's self-hosted Fontshare files.
  for (const f of FONT_FILES) {
    const src = path.join(ROOT, "looks/video-set/assets/fonts", f);
    const dst = path.join(OUT_FONT, f);
    fs.copyFileSync(src, dst);
    if (fs.statSync(dst).size < 8000) throw new Error(`${f} is too small; font copy failed`);
  }
  fs.writeFileSync(path.join(OUT_FONT, "LICENSE-fontshare.txt"), FONT_LICENSE, "utf8");
  fs.writeFileSync(path.join(OUT_ASSETS, "favicon.svg"),
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#0F1A27"/><rect x="0" y="52" width="64" height="12" fill="#E24D0C"/><text x="32" y="40" font-family="Arial, Helvetica, sans-serif" font-size="30" font-weight="700" fill="#FFFFFF" text-anchor="middle">AM</text></svg>\n', "utf8");

  const gotImages = fs.readdirSync(OUT_IMG).sort();
  if (JSON.stringify(gotImages) !== JSON.stringify(EXPECTED_IMAGES)) {
    throw new Error("image set mismatch: " + gotImages.join(", "));
  }
  const gotFonts = fs.readdirSync(OUT_FONT).sort();
  if (JSON.stringify(gotFonts) !== JSON.stringify(EXPECTED_FONTS)) {
    throw new Error("font set mismatch: " + gotFonts.join(", "));
  }

  console.table(rows);
  const total = rows.reduce((a, r) => a + fs.statSync(path.join(OUT_IMG, r.file)).size, 0);
  console.log("images", rows.length, "total bytes", total, "fonts", FONT_FILES.length, "ok");
}

main().catch((e) => { console.error(e); process.exit(1); });
