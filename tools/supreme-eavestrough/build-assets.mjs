#!/usr/bin/env node
// tools/supreme-eavestrough/build-assets.mjs
// Builds every photo in looks/supreme-eavestrough/new/assets/img from the four
// full-size Google listing photos in looks/supreme-eavestrough/raw/.
// One grade on every photo: starters/photo-grade.mjs, strength 0.8.
// No upscaling: every output is below its source crop.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { grade } from "../../starters/photo-grade.mjs";

const ROOT = path.resolve(import.meta.dirname, "../..");
const RAW = path.join(ROOT, "looks/supreme-eavestrough/raw");
const OUT = path.join(ROOT, "looks/supreme-eavestrough/new/assets/img");
fs.mkdirSync(OUT, { recursive: true });

const EXPECT = {
  "gps-01.jpg": [1800, 1350],
  "gps-02.jpg": [4032, 3024],
  "gps-05.jpg": [4080, 3072],
  "gps-07.jpg": [3072, 4080],
};

const JOBS = [
  { name: "hero-desk", src: "gps-05.jpg", crop: { left: 0, top: 60, width: 3150, height: 1575 }, widths: [800, 1600, 2880] },
  { name: "hero-phone", src: "gps-05.jpg", crop: { left: 0, top: 300, width: 3150, height: 2100 }, widths: [800, 1600, 2880] },
  { name: "work-band", src: "gps-02.jpg", crop: { left: 100, top: 250, width: 3400, height: 1700 }, widths: [800, 1600, 2400, 2800] },
  { name: "work-square", src: "gps-01.jpg", crop: { left: 700, top: 100, width: 1100, height: 1100 }, widths: [800, 1100] },
  { name: "work-tall", src: "gps-07.jpg", crop: { left: 0, top: 120, width: 3072, height: 3840 }, widths: [800, 1600] },
];

const built = [];
for (const job of JOBS) {
  const real = EXPECT[job.src];
  if (!real) throw new Error("no expected size for " + job.src);
  const meta = await sharp(path.join(RAW, job.src)).metadata();
  if (meta.width !== real[0] || meta.height !== real[1]) throw new Error("size mismatch " + job.src + " " + meta.width + "x" + meta.height);
  const c = job.crop;
  if (c.left < 0 || c.top < 0 || c.left + c.width > real[0] || c.top + c.height > real[1]) throw new Error("crop outside source " + job.src);
  for (const w of job.widths) {
    if (w > c.width) throw new Error("would upscale " + job.name + " " + w + " > " + c.width);
    const h = Math.round((w * c.height) / c.width);
    for (const fmt of ["avif", "webp"]) {
      const file = path.join(OUT, `${job.name}-${w}.${fmt}`);
      let p = grade(path.join(RAW, job.src), { strength: 0.8 }).extract(c).resize({ width: w });
      p = fmt === "avif" ? p.avif({ quality: 55, effort: 5 }) : p.webp({ quality: 80 });
      await p.toFile(file);
      built.push({ name: path.basename(file), w, h, kb: Math.round(fs.statSync(file).size / 1024) });
    }
  }
}

{
  const og = path.join(OUT, "og-1200.jpg");
  await grade(path.join(RAW, "gps-05.jpg"), { strength: 0.8 }).extract({ left: 0, top: 60, width: 3000, height: 1575 }).resize({ width: 1200, height: 630 }).jpeg({ quality: 80, mozjpeg: true }).toFile(og);
  built.push({ name: "og-1200.jpg", w: 1200, h: 630, kb: Math.round(fs.statSync(og).size / 1024) });
}

fs.writeFileSync(
  path.join(OUT, "favicon.svg"),
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#10181E"/><path d="M10 22h44v14a8 8 0 0 1-8 8H18a8 8 0 0 1-8-8z" fill="none" stroke="#C7DBF0" stroke-width="4"/><path d="M28 44v10h8V44" fill="none" stroke="#1F5FA8" stroke-width="4"/></svg>\n'
);

fs.writeFileSync(path.join(ROOT, "looks/supreme-eavestrough/raw/built.json"), JSON.stringify(built, null, 2));
for (const b of built) console.log(b.name, b.w + "x" + b.h, b.kb + "KB");
