#!/usr/bin/env node
// tools/daves-painting/build-assets.mjs
// Builds the page images for Dave's Painting & Renovations
// (looks/daves-painting/new/) from the committed raw photos.
//
// Sources: looks/daves-painting/raw/ (the shop's Google Business Profile
// photos, 1200 px wide maximum, saved 2027-01-02; see the facts record).
// One grade (strength 0.8, starters/photo-grade.mjs) for every photo.
// Never upscales: every web width is checked against the crop width.
//
// Crop boxes (20 percent area crop of each source; work ext and work tape
// were tightened after critic pass 1 to cut the parked car sliver, most of
// the lawn and the floor clutter):
//   hero-*        photo-06 1200x1600 -> box 63,84 1074x1432 -> 1074 and 537 wide
//   hero-phone-*  photo-06 1200x1600 -> box 63,250 1074x806 -> 1074 and 537 wide
//   work-hall-*   photo-02 1200x1600 -> box 63,84 1074x1432 -> 1074 and 537 wide
//   work-ext-*    photo-08 1200x900  -> box 126,30 1074x740 -> 1074 and 537 wide
//   work-tape-*   photo-03 1200x736  -> box 63,28 1074x560  -> 1074 and 537 wide
//   og-1200.jpg   photo-06 1200x1600 -> box 0,300 1200x630  -> 1200x630 jpg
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
  { raw: "photo-06.jpg", name: "hero", box: { left: 63, top: 84, width: 1074, height: 1432 }, widths: [1074, 537] },
  { raw: "photo-06.jpg", name: "hero-phone", box: { left: 63, top: 250, width: 1074, height: 806 }, widths: [1074, 537] },
  { raw: "photo-02.jpg", name: "work-hall", box: { left: 63, top: 84, width: 1074, height: 1432 }, widths: [1074, 537] },
  { raw: "photo-08.jpg", name: "work-ext", box: { left: 126, top: 30, width: 1074, height: 740 }, widths: [1074, 537] },
  { raw: "photo-03.jpg", name: "work-tape", box: { left: 63, top: 28, width: 1074, height: 560 }, widths: [1074, 537] },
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
