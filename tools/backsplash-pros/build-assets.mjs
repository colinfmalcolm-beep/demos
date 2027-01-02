#!/usr/bin/env node
// tools/backsplash-pros/build-assets.mjs
// Builds the page images for Backsplash Pros & Renovation
// (looks/backsplash-pros/new/) from the committed raw listing photos.
//
// Sources: looks/backsplash-pros/raw/ (Backsplash Pros & Renovation Google
// Business Profile photos, saved 2027-01-02; see leads/backsplash-pros-facts.md).
// One grade (strength 0.8, starters/photo-grade.mjs) for every photo.
// Never upscales: every web width is checked against the crop width, and every
// shown width on the page is at most half the crop width (2x at DPR 2).
//
// Crop boxes:
//   hero-*             gps-10 3024x4032 -> box 0,0 2800x4032 (door edge cut, 7% area crop) -> 1600 and 800 wide
//   hero-phone-*       gps-10 3024x4032 -> box 0,560 2800x2100 (4:3 band, door edge cut) -> 1600 and 800 wide
//   work-bath-*        grass-05 3024x4032 -> box 130,420 2700x3422 (4:5, 24% area crop) -> 1440 and 720 wide
//   work-kitchen-*     grass-01 1536x2048 -> box 128,10 1280x2025 (0.63:1, 18% area crop) -> 1280 and 640 wide
//   work-hex-*         gps-04 3024x4032 -> box 595,0 1834x4021 (0.46:1, 40% area crop) -> 1280 and 640 wide
//   work-wide-*        gps-01 1440x809 -> whole frame 0,0 1440x809 -> 1440 and 720 wide
//   review-laundry-*   grass-06 4284x5712 -> box 142,356 4000x5000 (4:5, 18% area crop) -> 1400 and 700 wide
//   og-1200.jpg        gps-10 3024x4032 -> box 0,900 3024x1588 -> 1200x630 jpg
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { grade } from "../../starters/photo-grade.mjs";

const ROOT = path.resolve(import.meta.dirname, "../..");
const RAW = path.join(ROOT, "looks/backsplash-pros/raw");
const OUT = path.join(ROOT, "looks/backsplash-pros/new");
const IMG = path.join(OUT, "assets/img");
const FONTS = path.join(OUT, "assets/fonts");
fs.mkdirSync(IMG, { recursive: true });

const STRENGTH = 0.8;
const QUALITY = 82;

const PHOTOS = [
  { raw: "gps-10.jpg", name: "hero", box: { left: 0, top: 0, width: 2800, height: 4032 }, widths: [1600, 800] },
  { raw: "gps-10.jpg", name: "hero-phone", box: { left: 0, top: 560, width: 2800, height: 2100 }, widths: [1600, 800] },
  { raw: "grass-05.jpg", name: "work-bath", box: { left: 130, top: 420, width: 2700, height: 3422 }, widths: [1440, 720] },
  { raw: "grass-01.jpg", name: "work-kitchen", box: { left: 128, top: 10, width: 1280, height: 2025 }, widths: [1280, 640] },
  { raw: "gps-04.jpg", name: "work-hex", box: { left: 595, top: 0, width: 1834, height: 4021 }, widths: [1280, 640] },
  { raw: "gps-01.jpg", name: "work-wide", box: { left: 0, top: 0, width: 1440, height: 809 }, widths: [1440, 720] },
  { raw: "grass-06.jpg", name: "review-laundry", box: { left: 142, top: 356, width: 4000, height: 5000 }, widths: [1400, 700] },
];

for (const p of PHOTOS) {
  const src = path.join(RAW, p.raw);
  if (!fs.existsSync(src)) throw new Error(`missing raw photo ${p.raw}`);
  const meta = await sharp(src).metadata();
  const box = p.box;
  if (box.left + box.width > meta.width || box.top + box.height > meta.height) {
    throw new Error(`${p.name}: crop outside real size ${meta.width}x${meta.height}`);
  }
  for (const w of p.widths) {
    if (w > box.width) throw new Error(`${p.name}: width ${w} would upscale crop ${box.width}`);
    const out = path.join(IMG, `${p.name}-${w}.webp`);
    await grade(src, { strength: STRENGTH })
      .extract(box)
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: QUALITY })
      .toFile(out);
    const info = await sharp(out).metadata();
    console.log(JSON.stringify({ out: path.relative(ROOT, out), width: info.width, height: info.height, bytes: fs.statSync(out).size, strength: STRENGTH }));
  }
}

// Social card 1200x630 from gps-10 (resized down, never upscaled).
{
  const out = path.join(IMG, "og-1200.jpg");
  await grade(path.join(RAW, "gps-10.jpg"), { strength: STRENGTH })
    .extract({ left: 0, top: 900, width: 3024, height: 1588 })
    .resize({ width: 1200 })
    .jpeg({ quality: 80, mozjpeg: true, progressive: true })
    .toFile(out);
  const info = await sharp(out).metadata();
  console.log(JSON.stringify({ out: path.relative(ROOT, out), width: info.width, height: info.height, bytes: fs.statSync(out).size, strength: STRENGTH }));
}

for (const f of ["syne-latin.woff2", "onest-latin.woff2", "OFL-Syne.txt", "OFL-Onest.txt"]) {
  const p = path.join(FONTS, f);
  if (!fs.existsSync(p)) throw new Error(`missing font file ${f}`);
  console.log(JSON.stringify({ font: `looks/backsplash-pros/new/assets/fonts/${f}`, bytes: fs.statSync(p).size }));
}
