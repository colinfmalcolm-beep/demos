#!/usr/bin/env node
// starters/photo-grade.mjs
//
// ONE photo grade. The same grade goes on every photo of a page.
//
// The grade has four fixed parts, in this order:
//   1. contrast 1.04 and a small shadow lift (+3), so phone photos open up
//   2. a 5.5 percent blend toward a warm paper tone (245, 236, 221)
//   3. saturation 1.06, so the warm blend does not grey the photo out
//   4. nothing else: no sharpening halo, no vignette, no per-photo tweak
//
// A page may pick one strength for all of its photos (--strength, default 1).
// It may not grade one photo differently from another on the same page.
//
// Needs sharp: npm i sharp   (sharp installs free in GitHub Actions)
//
// Use as a CLI:
//   node starters/photo-grade.mjs in.jpg out.webp [--quality 82] [--format webp|jpg] [--strength 1] [--width 1600]
//
// Or import in another tool (tools/photo/photo.mjs does this):
//   import { grade, GRADE } from "../starters/photo-grade.mjs";

import sharpDefault from "sharp";
import { pathToFileURL } from "node:url";

export const sharp = sharpDefault; // re-exported so tools/photo/photo.mjs shares one dependency

export const GRADE = {
  contrast: 1.04,
  lift: 3,
  warm: [245, 236, 221],
  warmMix: 0.055,
  saturation: 1.06,
};

// Returns a sharp pipeline with the grade applied. Call .toBuffer() or .toFile() on it.
export function grade(input, { strength = 1 } = {}) {
  const s = Number(strength);
  if (!(s > 0)) throw new Error("strength must be above 0");
  const a1 = 1 + (GRADE.contrast - 1) * s;           // contrast
  const b1 = 128 * (1 - a1) + GRADE.lift * s;        // small lift
  const mix = GRADE.warmMix * s;                     // blend toward paper
  const a2 = 1 - mix;
  const a = [a1 * a2, a1 * a2, a1 * a2];
  const b = [a2 * b1 + mix * GRADE.warm[0], a2 * b1 + mix * GRADE.warm[1], a2 * b1 + mix * GRADE.warm[2]];
  return sharp(input)
    .autoOrient()                                    // respect EXIF orientation
    .linear(a, b)
    .modulate({ saturation: 1 + (GRADE.saturation - 1) * s });
}

async function main(argv) {
  const args = argv.slice(2);
  const pos = [];
  const opt = {};
  const takesValue = new Set(["quality", "format", "strength", "width"]);
  for (let i = 0; i < args.length; i++) {
    if (!args[i].startsWith("--")) { pos.push(args[i]); continue; }
    const k = args[i].slice(2);
    opt[k] = takesValue.has(k) && args[i + 1] ? args[++i] : "1";
  }
  if (pos.length !== 2) {
    console.error("usage: node starters/photo-grade.mjs in.jpg out.webp [--quality 82] [--format webp|jpg] [--strength 1] [--width N]");
    process.exit(2);
  }
  const [src, dst] = pos;
  const format = opt.format || (dst.toLowerCase().endsWith(".jpg") || dst.toLowerCase().endsWith(".jpeg") ? "jpg" : "webp");
  let p = grade(src, { strength: opt.strength || 1 });
  if (opt.width) {
    const meta = await sharp(src).metadata();
    const w = Math.min(Number(opt.width), meta.width - 1); // never upscale
    p = p.resize({ width: w, withoutEnlargement: true });
  }
  const q = Number(opt.quality || 82);
  if (format === "jpg") await p.jpeg({ quality: q, mozjpeg: true, progressive: true }).toFile(dst);
  else await p.webp({ quality: q }).toFile(dst);
  const m = await sharp(dst).metadata();
  console.log(JSON.stringify({ out: dst, width: m.width, height: m.height, format: m.format, strength: Number(opt.strength || 1), grade: GRADE }));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main(process.argv).catch((e) => { console.error(e.message || e); process.exit(1); });
}
