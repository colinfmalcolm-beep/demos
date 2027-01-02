#!/usr/bin/env node
// tools/wheeldon-fencing/build-assets.mjs
// Builds every photo in looks/wheeldon-fencing/new/assets/img from the four
// full-size Google listing photos in looks/wheeldon-fencing/raw/.
// One grade on every photo: starters/photo-grade.mjs, strength 0.8.
// No upscaling: every output is below its source crop.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { grade } from "../../starters/photo-grade.mjs";

const ROOT = path.resolve(import.meta.dirname, "../..");
const RAW = path.join(ROOT, "looks/wheeldon-fencing/raw");
const OUT = path.join(ROOT, "looks/wheeldon-fencing/new/assets/img");
fs.mkdirSync(OUT, { recursive: true });

const EXPECT = {
  "gps-01.jpg": [3000, 4000],
  "gps-02.jpg": [5712, 4284],
  "gps-07.jpg": [4032, 3024],
  "gps-10.jpg": [4000, 3000],
};
const STRENGTH = 0.8;

for (const [file, [w, h]] of Object.entries(EXPECT)) {
  const m = await sharp(path.join(RAW, file)).metadata();
  if (m.width !== w || m.height !== h) throw new Error(`${file}: got ${m.width}x${m.height}, expected ${w}x${h}`);
  console.log("raw", file, m.width + "x" + m.height);
}

const written = [];
async function webp(name, file, crop, width, quality) {
  const t = grade(path.join(RAW, file), { strength: STRENGTH }).extract(crop).resize({ width, withoutEnlargement: true });
  const out = path.join(OUT, name);
  const info = await t.webp({ quality, effort: 6 }).toFile(out);
  if (info.width > crop.width) throw new Error("upscale " + name);
  const kb = Math.round(fs.statSync(out).size / 1024);
  written.push({ name, w: info.width, h: info.height, kb });
  console.log("img", name, info.width + "x" + info.height, kb + " KB");
}
async function avif(name, file, crop, width, quality) {
  const t = grade(path.join(RAW, file), { strength: STRENGTH }).extract(crop).resize({ width, withoutEnlargement: true });
  const out = path.join(OUT, name);
  const info = await t.avif({ quality, effort: 5 }).toFile(out);
  if (info.width > crop.width) throw new Error("upscale " + name);
  const kb = Math.round(fs.statSync(out).size / 1024);
  written.push({ name, w: info.width, h: info.height, kb });
  console.log("img", name, info.width + "x" + info.height, kb + " KB");
}

// Hero: gps-10, horizontal cedar fence with deck, planters and chairs.
// Desktop and phone crop 3000x2800 from left 1000 top 200: no siding wall, no roof, 30 percent area crop.
const heroCrop = { left: 1000, top: 200, width: 3000, height: 2800 };
for (const [w, q] of [[960, 66], [1440, 62], [1600, 60], [2400, 56], [2880, 54]]) {
  await webp(`hero-desk-${w}.webp`, "gps-10.jpg", heroCrop, w, q);
}
// Phone and tablet: same 3000x2800 crop, shown in a 3:2 CSS band on phones and a 2:1 band on tablets.
const heroPhoneCrop = { left: 1000, top: 200, width: 3000, height: 2800 };
for (const [w, q] of [[800, 70], [1600, 64], [2000, 62]]) {
  await webp(`hero-phone-${w}.webp`, "gps-10.jpg", heroPhoneCrop, w, q);
}

// Work 1: gps-02, cedar privacy fence around a lawn. 16:9 crop, 25 percent area crop.
const fenceCrop = { left: 0, top: 1050, width: 5712, height: 3213 };
for (const [w, q] of [[800, 70], [1600, 58], [2560, 50]]) {
  await webp(`work-fence-${w}.webp`, "gps-02.jpg", fenceCrop, w, q);
}
for (const [w, q] of [[800, 52], [1600, 46], [2560, 44]]) {
  await avif(`work-fence-${w}.avif`, "gps-02.jpg", fenceCrop, w, q);
}

// Work 2: gps-07, cedar gate and fence beside a pool fence. 4:3 crop, 21 percent area crop.
const gateCrop = { left: 600, top: 140, width: 3400, height: 2550 };
for (const [w, q] of [[800, 70], [1600, 62]]) {
  await webp(`work-gate-${w}.webp`, "gps-07.jpg", gateCrop, w, q);
}
for (const [w, q] of [[800, 52], [1600, 46]]) {
  await avif(`work-gate-${w}.avif`, "gps-07.jpg", gateCrop, w, q);
}

// Work 3: gps-01, snow double gate in a wood fence. Square crop, 30 percent area crop.
const doubleCrop = { left: 100, top: 780, width: 2800, height: 2800 };
for (const [w, q] of [[800, 72], [1200, 70], [1600, 68]]) {
  await webp(`work-double-${w}.webp`, "gps-01.jpg", doubleCrop, w, q);
}

// OG image 1200x630 from the graded hero. No text on the photo.
const og = await grade(path.join(RAW, "gps-10.jpg"), { strength: STRENGTH })
  .extract({ left: 0, top: 160, width: 4000, height: 2100 })
  .resize(1200, 630)
  .jpeg({ quality: 80, mozjpeg: true })
  .toFile(path.join(OUT, "og-1200.jpg"));
console.log("img og-1200.jpg", og.width + "x" + og.height, Math.round(fs.statSync(path.join(OUT, "og-1200.jpg")).size / 1024) + " KB");

fs.writeFileSync(path.join(RAW, "built.json"), JSON.stringify(written, null, 2));
const total = written.reduce((s, x) => s + x.kb, 0);
console.log("total webp", written.length, "files", total, "KB");
