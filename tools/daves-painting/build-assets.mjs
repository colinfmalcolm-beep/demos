#!/usr/bin/env node
// tools/daves-painting/build-assets.mjs
// Builds the page images for Dave's Painting & Renovations
// (looks/daves-painting/new/) from the committed raw photos.
//
// Sources: looks/daves-painting/raw/ (the shop's Google Business Profile
// photos, 1200 px wide maximum, saved 2027-01-02; see the facts record).
// One grade (strength 0.8, starters/photo-grade.mjs) for every photo.
// Never upscales: every web width is checked against the crop width, and
// every shown width on the page is at most half the crop width (2x at DPR 2).
//
// Pass 4: the drywall photo (photo-03) and its thin tall crop are gone; the
// stairwell carries Recent work alone, wide on desktop and tall on phones.
// The hero uses the full day-room frame (1200x1600) so the desktop block can
// grow to 600 CSS px at 2.00x.
//
// Crop boxes:
//   hero-*            photo-06 1200x1600 -> whole frame 0,0 1200x1600 -> 1200 and 600 wide (3:4)
//   hero-phone-*      photo-06 1200x1600 -> box 0,250 1200x900 (4:3 band)   -> 1200 and 600 wide
//   work-hall-*       photo-02 1200x1600 -> box 63,84 1074x1432 (3:4 tall, phones) -> 1074 and 537 wide
//   work-hall-wide-*  photo-02 1200x1600 -> box 0,300 1200x800 (3:2 wide, desktop) -> 1200 and 600 wide
//   og-1200.jpg       photo-06 1200x1600 -> box 0,300 1200x630 -> 1200x630 jpg
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { grade } from "../../starters/photo-grade.mjs";

const ROOT = path.resolve(import.meta.dirname, "../..");
const RAW = path.join(ROOT, "looks/daves-painting/raw");
const OUT = path.join(ROOT, "looks/daves-painting/new");
const IMG = path.join(OUT, "assets/img");
const FONTS = path.join(OUT, "assets/fonts");
fs.mkdirSync(IMG, { recursive: true });

const STRENGTH = 0.8;
const QUALITY = 80;

const PHOTOS = [
  { raw: "photo-06.jpg", name: "hero", box: { left: 0, top: 0, width: 1200, height: 1600 }, widths: [1200, 600] },
  { raw: "photo-06.jpg", name: "hero-phone", box: { left: 0, top: 250, width: 1200, height: 900 }, widths: [1200, 600] },
  { raw: "photo-02.jpg", name: "work-hall", box: { left: 63, top: 84, width: 1074, height: 1432 }, widths: [1074, 537] },
  { raw: "photo-02.jpg", name: "work-hall-wide", box: { left: 0, top: 300, width: 1200, height: 800 }, widths: [1200, 600] },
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

// Social card 1200x630 straight from photo-06 (no resize, no upscale).
{
  const out = path.join(IMG, "og-1200.jpg");
  await grade(path.join(RAW, "photo-06.jpg"), { strength: STRENGTH })
    .extract({ left: 0, top: 300, width: 1200, height: 630 })
    .jpeg({ quality: 80, mozjpeg: true, progressive: true })
    .toFile(out);
  const info = await sharp(out).metadata();
  console.log(JSON.stringify({ out: path.relative(ROOT, out), width: info.width, height: info.height, bytes: fs.statSync(out).size, strength: STRENGTH }));
}

for (const f of [
  "schibsted-grotesk-latin-800-normal.woff2",
  "ibm-plex-sans-latin-400-normal.woff2",
  "ibm-plex-sans-latin-600-normal.woff2",
  "OFL-SchibstedGrotesk.txt",
  "OFL-IBMPlexSans.txt",
]) {
  const p = path.join(FONTS, f);
  if (!fs.existsSync(p)) throw new Error(`missing font file ${f}`);
  console.log(JSON.stringify({ font: `looks/daves-painting/new/assets/fonts/${f}`, bytes: fs.statSync(p).size }));
}
