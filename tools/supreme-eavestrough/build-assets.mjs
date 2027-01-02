#!/usr/bin/env node
// tools/supreme-eavestrough/build-assets.mjs
// Builds every photo in looks/supreme-eavestrough/new/assets/img from the
// Google listing photos in looks/supreme-eavestrough/raw/ and prunes anything
// the page no longer uses.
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
  "gps-02.jpg": [4032, 3024],
  "gps-05.jpg": [4080, 3072],
  "gps-07.jpg": [3072, 4080],
};

const JOBS = [
  // Hero: gps-05, white vertical siding with black soffit, fascia and eavestrough.
  // Desktop band 16:9 (crop 3150x1772, top 250) keeps the ridge and cuts the branch to the top edge.
  { name: "hero-desk", src: "gps-05.jpg", crop: { left: 0, top: 250, width: 3150, height: 1772 }, widths: [800, 1600, 2880] },
  // Phone band 3:2 (crop 2950x1967, left 200) trims the car corner at the left.
  { name: "hero-phone", src: "gps-05.jpg", crop: { left: 200, top: 300, width: 2950, height: 1967 }, widths: [800, 1600, 2880] },
  // Work band: gps-02 brick bungalow corner, 2:1 (crop 3080x1540, left 420) drops the neighbour's eave.
  { name: "work-band", src: "gps-02.jpg", crop: { left: 420, top: 250, width: 3080, height: 1540 }, widths: [800, 1600, 2400, 2800] },
  // Work eave: gps-07 soffit, fascia and eavestrough corner against blue sky.
  // Desktop wide band 2.36:1 (crop 3072x1300, top 1000); phone 4:5 portrait (crop 3072x3840, top 120).
  { name: "work-eave-desk", src: "gps-07.jpg", crop: { left: 0, top: 1000, width: 3072, height: 1300 }, widths: [800, 1600, 2400, 2800] },
  { name: "work-eave-phone", src: "gps-07.jpg", crop: { left: 0, top: 120, width: 3072, height: 3840 }, widths: [800, 1600] },
];

const built = [];
const keep = new Set(["favicon.svg"]);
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
      const name = `${job.name}-${w}.${fmt}`;
      const file = path.join(OUT, name);
      let p = grade(path.join(RAW, job.src), { strength: 0.8 }).extract(c).resize({ width: w });
      p = fmt === "avif" ? p.avif({ quality: 55, effort: 5 }) : p.webp({ quality: 80 });
      await p.toFile(file);
      built.push({ name, w, h, kb: Math.round(fs.statSync(file).size / 1024) });
      keep.add(name);
    }
  }
}

{
  const og = path.join(OUT, "og-1200.jpg");
  await grade(path.join(RAW, "gps-05.jpg"), { strength: 0.8 }).extract({ left: 0, top: 250, width: 3150, height: 1654 }).resize({ width: 1200, height: 630 }).jpeg({ quality: 80, mozjpeg: true }).toFile(og);
  built.push({ name: "og-1200.jpg", w: 1200, h: 630, kb: Math.round(fs.statSync(og).size / 1024) });
  keep.add("og-1200.jpg");
}

fs.writeFileSync(
  path.join(OUT, "favicon.svg"),
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#10181E"/><path d="M10 22h44v14a8 8 0 0 1-8 8H18a8 8 0 0 1-8-8z" fill="none" stroke="#C7DBF0" stroke-width="4"/><path d="M28 44v10h8V44" fill="none" stroke="#1F5FA8" stroke-width="4"/></svg>\n'
);

for (const f of fs.readdirSync(OUT)) {
  if (!keep.has(f)) { fs.rmSync(path.join(OUT, f), { recursive: true, force: true }); console.log("pruned", f); }
}

fs.writeFileSync(path.join(RAW, "built.json"), JSON.stringify(built, null, 2));
for (const b of built) console.log(b.name, b.w + "x" + b.h, b.kb + "KB");
