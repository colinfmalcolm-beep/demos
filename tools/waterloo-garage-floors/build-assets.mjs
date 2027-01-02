// Build web photo assets for the Waterloo Garage Floors new build.
// Sources: the shop's Google listing photos (originals) and Facebook profile badge,
// saved under looks/waterloo-garage-floors/raw/. One grade (strength 0.8) via starters/photo-grade.mjs.
// Never upscales: every output width is at or below its crop width.

import fs from "node:fs";
import path from "node:path";
import { grade, sharp } from "../../starters/photo-grade.mjs";

const RAW = "looks/waterloo-garage-floors/raw";
const OUT = "looks/waterloo-garage-floors/new/assets/img";
const STRENGTH = 0.8;
fs.mkdirSync(OUT, { recursive: true });

async function exportCrop({ src, crop, widths, stem, avifQ = 46, webpQ = 66, fmt = "both" }) {
  const meta = await sharp(src).metadata();
  const c = crop || { left: 0, top: 0, width: meta.width, height: meta.height };
  const out = [];
  for (const w of widths) {
    if (w > c.width) throw new Error(`${stem}: width ${w} would upscale crop ${c.width}`);
    const tile = await sharp(src).autoOrient().extract(c).png().toBuffer();
    let p = grade(tile, { strength: STRENGTH });
    p = p.resize({ width: w });
    if (fmt === "jpg") {
      const file = path.join(OUT, `${stem}-${w}.jpg`);
      await p.jpeg({ quality: avifQ, mozjpeg: true, progressive: true }).toFile(file);
      const m = await sharp(file).metadata();
      out.push({ file, width: m.width, height: m.height, bytes: fs.statSync(file).size });
      continue;
    }
    if (fmt === "avif" || fmt === "both") {
      const file = path.join(OUT, `${stem}-${w}.avif`);
      await p.clone().avif({ quality: avifQ, effort: 5 }).toFile(file);
      const m = await sharp(file).metadata();
      out.push({ file, width: m.width, height: m.height, bytes: fs.statSync(file).size });
    }
    if (fmt === "webp" || fmt === "both") {
      const file = path.join(OUT, `${stem}-${w}.webp`);
      await p.clone().webp({ quality: webpQ }).toFile(file);
      const m = await sharp(file).metadata();
      out.push({ file, width: m.width, height: m.height, bytes: fs.statSync(file).size });
    }
  }
  return out;
}

const report = [];
const log = (name, crop, res) => { report.push({ name, crop, res }); };

// 1. Hero, desktop and wide: g02 2048x1153, full frame (whole clean garage floor)
log("hero (desktop)", null, await exportCrop({ src: `${RAW}/g02_s0.bin`, widths: [2048, 1600, 1024], stem: "hero-floor" }));
// 2. Hero, phone/tablet: wide central crop 1326x1153 (back door, walls and whole floor; shown as a band above the ink panel, no upscale)
log("hero (phone)", { left: 361, top: 0, width: 1326, height: 1153 }, await exportCrop({ src: `${RAW}/g02_s0.bin`, crop: { left: 361, top: 0, width: 1326, height: 1153 }, widths: [1326], stem: "hero-floor-phone" }));
// 3. Stairs and landings, wide band: g03 4624x2604, right edge cropped off to drop the hanging shirt
log("stairs-wide", { left: 0, top: 0, width: 4200, height: 2604 }, await exportCrop({ src: `${RAW}/g03_s0.bin`, crop: { left: 0, top: 0, width: 4200, height: 2604 }, widths: [2048, 1600, 1000], stem: "stairs-landing" }));
// 4. Before/after pairs, 20 percent area crop at centre
log("pair-garage", { left: 75, top: 85, width: 1283, height: 1444 }, await exportCrop({ src: `${RAW}/g04_s0.bin`, crop: { left: 75, top: 85, width: 1283, height: 1444 }, widths: [1283, 1100, 700], stem: "pair-garage" }));
log("pair-stairs", { left: 91, top: 81, width: 1548, height: 1374 }, await exportCrop({ src: `${RAW}/g10_s0.bin`, crop: { left: 91, top: 81, width: 1548, height: 1374 }, widths: [1000, 640], stem: "pair-stairs" }));
log("pair-porch", { left: 77, top: 73, width: 1319, height: 1242 }, await exportCrop({ src: `${RAW}/g09_s0.bin`, crop: { left: 77, top: 73, width: 1319, height: 1242 }, widths: [1000, 640], stem: "pair-porch" }));
// 5. Open Graph image 1200x630 from the hero photo, full width so the door, walls and floor stay in frame (real photo, graded the same)
log("og", { left: 0, top: 0, width: 2048, height: 1075 }, await exportCrop({ src: `${RAW}/g02_s0.bin`, crop: { left: 0, top: 0, width: 2048, height: 1075 }, widths: [1200], stem: "og", avifQ: 78, fmt: "jpg" }));

// 6. Shop badge from its Facebook profile image, 712x712 crop, 280 square, no grade (brand mark)
{
  const file = path.join(OUT, "logo-mark-280.webp");
  await sharp(`${RAW}/fb_profile.jpg`).extract({ left: 4, top: 0, width: 712, height: 712 }).resize(280, 280).webp({ quality: 90 }).toFile(file);
  const m = await sharp(file).metadata();
  report.push({ name: "logo", res: [{ file, width: m.width, height: m.height, bytes: fs.statSync(file).size }] });
}

for (const r of report) {
  console.log(r.name, JSON.stringify(r.crop || ""), r.res.map((o) => `${path.basename(o.file)} ${o.width}x${o.height} ${(o.bytes / 1024).toFixed(0)}KB`).join(" | "));
}
