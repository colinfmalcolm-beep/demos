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

// Hero is type-led on ink: no hero photo files.

// Work 1: gps-07, cedar gate and privacy fence. 16:9 crop, 30 percent area crop.
const fenceCrop = { left: 400, top: 560, width: 3600, height: 2025 };
for (const [w, q] of [[800, 70], [1600, 60], [2560, 52], [2880, 50]]) {
  await webp(`work-fence-${w}.webp`, "gps-07.jpg", fenceCrop, w, q);
}
for (const [w, q] of [[800, 52], [1600, 46], [2560, 42], [2880, 40]]) {
  await avif(`work-fence-${w}.avif`, "gps-07.jpg", fenceCrop, w, q);
}

// Work 2: gps-10, cedar fence behind a low deck with planters. 3:2 crop, wall and roof out, 50 percent area crop.
const gateCrop = { left: 1000, top: 300, width: 3000, height: 2000 };
for (const [w, q] of [[800, 70], [1600, 62]]) {
  await webp(`work-gate-${w}.webp`, "gps-10.jpg", gateCrop, w, q);
}
for (const [w, q] of [[800, 52], [1600, 46]]) {
  await avif(`work-gate-${w}.avif`, "gps-10.jpg", gateCrop, w, q);
}

// Work 3: gps-01, snow double gate in a wood fence. Square crop, 30 percent area crop. No file below 1600.
const doubleCrop = { left: 100, top: 780, width: 2800, height: 2800 };
for (const [w, q] of [[1600, 68], [2400, 62]]) {
  await webp(`work-double-${w}.webp`, "gps-01.jpg", doubleCrop, w, q);
}

// OG image 1200x630 from the gps-07 fence crop. No text on the photo.
const og = await grade(path.join(RAW, "gps-07.jpg"), { strength: STRENGTH })
  .extract({ left: 400, top: 560, width: 3600, height: 1890 })
  .resize(1200, 630)
  .jpeg({ quality: 80, mozjpeg: true })
  .toFile(path.join(OUT, "og-1200.jpg"));
console.log("img og-1200.jpg", og.width + "x" + og.height, Math.round(fs.statSync(path.join(OUT, "og-1200.jpg")).size / 1024) + " KB");

fs.writeFileSync(path.join(RAW, "built.json"), JSON.stringify(written, null, 2));
const total = written.reduce((s, x) => s + x.kb, 0);
console.log("total webp", written.length, "files", total, "KB");
