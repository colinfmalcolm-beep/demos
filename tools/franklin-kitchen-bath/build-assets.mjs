#!/usr/bin/env node
// tools/franklin-kitchen-bath/build-assets.mjs
// Builds the Franklin Kitchen and Bath Decor mock assets from the shop's own
// Google listing photos and the open-licence font files.
// Same crop boxes, same grade (strength 0.8) and same web widths as recorded in
// leads/franklin-kitchen-bath-facts.md. Never upscales: every width is checked
// against the crop width.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { grade } from "../../starters/photo-grade.mjs";

const ROOT = path.resolve(import.meta.dirname, "../..");
const RAW = path.join(ROOT, "looks/franklin-kitchen-bath/raw");
const IMG = path.join(ROOT, "looks/franklin-kitchen-bath/assets/img");
const FONTS = path.join(ROOT, "looks/franklin-kitchen-bath/assets/fonts");
fs.mkdirSync(RAW, { recursive: true });
fs.mkdirSync(IMG, { recursive: true });
fs.mkdirSync(FONTS, { recursive: true });

const UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";
const STRENGTH = 0.8;
const QUALITY = 82;

async function fetchBuffer(url) {
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`fetch ${res.status} ${url}`);
  return Buffer.from(await res.arrayBuffer());
}

const PHOTO_BASE = "https://lh3.googleusercontent.com/gps-cs-s/";
const PHOTOS = [
  {
    id: "ALf8eb56VqvQMnipN8qMbKnpNzea3sfNkkKJxUHfM-VxDAXG26yakUdMEMRG494HXoRKY1jwoqTY1zU_ji5wE_xJnn2xZ0XcsHFT31L2jbm6x1WOD2DCLpWZ54yo_kH5GvufR1sBgxM",
    raw: "google-photo-1-kitchen-island.jpg",
    name: "l1-hero",
    box: { left: 137, top: 107, width: 1774, height: 1330 },
    widths: [1600, 900],
  },
  {
    id: "ALf8eb5O_JcUi-gq0SP9JZeZcXIM5p7h1RwbbyE8MOYsMOwdyRAjP3p1upesV1JphRNtZEYkGQuXez5gJrZ14WjpevwQNqd6OG1Vj8U1zk8RNlIdfzV3E_G_79Qkl9k9u8gCkhY7RCds",
    raw: "google-photo-2-black-marble-kitchen.jpg",
    name: "l2-pair-a",
    box: { left: 142, top: 99, width: 1774, height: 1330 },
    widths: [1600, 900],
  },
  {
    id: "ALf8eb5A5nxx45JPUJysrymk7nUN5xWfdNJ9cqbBiuZZpLGM3hHVq5Wu6_jEAl_1NY099s2QAtbRO5ZGkwNEefrYHDBo8THEhSTPEyKSdvC60gUKU3qziHH64-zke1OWuf-xflILOdBp",
    raw: "google-photo-3-kitchen-waterfall-island.jpg",
    name: "l2-pair-b",
    box: { left: 81, top: 118, width: 1039, height: 1386 },
    widths: [900, 600],
  },
];

const FONT_FILES = [
  ["host-grotesk-700.woff2", "https://fonts.gstatic.com/s/hostgrotesk/v5/co3UmWBnlCJ3U42vbbfdwMjzqHAXOdFzqU5PuQDJ_hGj-w.woff2"],
  ["work-sans-var.woff2", "https://fonts.gstatic.com/s/worksans/v24/QGYsz_wNahGAdqQ43Rh_fKDp.woff2"],
  ["gilda-display-400.woff2", "https://fonts.gstatic.com/s/gildadisplay/v20/t5tmIRoYMoaYG0WEOh7HwMeR3T7Prw.woff2"],
  ["OFL-hostgrotesk.txt", "https://raw.githubusercontent.com/google/fonts/main/ofl/hostgrotesk/OFL.txt"],
  ["OFL-worksans.txt", "https://raw.githubusercontent.com/google/fonts/main/ofl/worksans/OFL.txt"],
  ["OFL-gildadisplay.txt", "https://raw.githubusercontent.com/google/fonts/main/ofl/gildadisplay/OFL.txt"],
];

for (const p of PHOTOS) {
  const buf = await fetchBuffer(`${PHOTO_BASE}${p.id}=s0`);
  const meta = await sharp(buf).metadata();
  fs.writeFileSync(path.join(RAW, p.raw), buf);
  console.log(JSON.stringify({ raw: p.raw, width: meta.width, height: meta.height, bytes: buf.length }));
  const box = p.box;
  if (box.left + box.width > meta.width || box.top + box.height > meta.height) {
    throw new Error(`${p.name}: crop outside real size ${meta.width}x${meta.height}`);
  }
  for (const w of p.widths) {
    if (w >= box.width) throw new Error(`${p.name}: width ${w} would upscale crop ${box.width}`);
    const out = path.join(IMG, `${p.name}-${w}.webp`);
    await grade(buf, { strength: STRENGTH })
      .extract(box)
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: QUALITY })
      .toFile(out);
    const info = await sharp(out).metadata();
    console.log(JSON.stringify({ out: path.relative(ROOT, out), width: info.width, height: info.height, bytes: fs.statSync(out).size, strength: STRENGTH }));
  }
}

for (const [name, url] of FONT_FILES) {
  const buf = await fetchBuffer(url);
  if (buf.length < 100) throw new Error(`font file too small: ${name}`);
  fs.writeFileSync(path.join(FONTS, name), buf);
  console.log(JSON.stringify({ out: `assets/fonts/${name}`, bytes: buf.length }));
}
