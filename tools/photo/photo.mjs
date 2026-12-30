#!/usr/bin/env node
// tools/photo/photo.mjs
//
// One photo, start to finish:
//   1. reads the real pixel size and prints it
//   2. crops 20 to 30 percent by area, keeping the given focus point in the same
//      place in the crop (focus point in percent of the source width and height)
//   3. applies the page grade from starters/photo-grade.mjs, the same way every time
//   4. writes web sizes (webp or jpg), never wider than the crop's real pixels
//
// Needs sharp: npm i sharp   (same dependency as starters/photo-grade.mjs)
//
// Usage:
//   node tools/photo/photo.mjs <input.jpg> --out <dir> [options]
//
// Options:
//   --out <dir>        output folder (default: out)
//   --name <name>      output file stem (default: input file stem)
//   --focus x,y        focus point, percent of the photo (default: 50,50)
//   --crop 25          crop 20 to 30 percent of the area (default: 25). Values
//                      outside 20 to 30 are refused: that is the shared crop rule.
//   --widths 1600,900  web widths in px (default: 1600,900,600). A width at or
//                      above the crop width is skipped, so nothing is upscaled.
//   --format webp|jpg  output format (default: webp)
//   --quality 82       quality 1 to 100 (default: 82)
//   --strength 1       grade strength for this page (default: 1). Use the same
//                      strength on every photo of the page.
//
// Example:
//   node tools/photo/photo.mjs raw/kitchen.jpg --out web/ --focus 45,35 --crop 25 --widths 1600,900 --format webp
//
// Prints a JSON report: real size, crop box, crop percent, grade, outputs.

import fs from "node:fs";
import path from "node:path";
import { grade, sharp } from "../../starters/photo-grade.mjs";

export async function photo(src, { out = "out", name, focus = [50, 50], crop = 25, widths = [1600, 900, 600], format = "webp", quality = 82, strength = 1 } = {}) {
  if (!(crop >= 20 && crop <= 30)) throw new Error("crop must be 20 to 30 percent of the area, got " + crop);
  const [fx, fy] = focus.map(Number);
  if (!(fx >= 0 && fx <= 100 && fy >= 0 && fy <= 100)) throw new Error("focus must be two numbers from 0 to 100, e.g. --focus 50,40");

  // Apply EXIF orientation first, so the size and the crop use the photo as the eye sees it.
  const upright = await sharp(src).autoOrient().toBuffer();
  const meta = await sharp(upright).metadata();
  const W = meta.width, H = meta.height;
  if (!W || !H) throw new Error("cannot read pixel size of " + src);

  // Crop keeps the source aspect ratio. Removing c percent of the area means
  // each side shrinks by sqrt(1 - c/100).
  const k = Math.sqrt(1 - crop / 100);
  const cw = Math.round(W * k), ch = Math.round(H * k);
  // Put the focus point at the same relative spot in the crop, then clamp to the frame.
  const cx = fx / 100, cy = fy / 100;
  const left = Math.max(0, Math.min(W - cw, Math.round(cx * W - cx * cw)));
  const top = Math.max(0, Math.min(H - ch, Math.round(cy * H - cy * ch)));
  const area = Math.round((1 - (cw * ch) / (W * H)) * 1000) / 10;

  fs.mkdirSync(out, { recursive: true });
  const stem = name || path.basename(src, path.extname(src));
  const ext = format === "jpg" || format === "jpeg" ? "jpg" : "webp";
  const fmt = ext === "jpg" ? "jpg" : "webp";
  const outputs = [];

  for (const w of widths.map(Number).sort((a, b) => b - a)) {
    const outW = Math.min(w, cw - 1);            // the largest web width stays below the crop width: no upscale
    if (outputs.some((o) => o.width === outW)) continue;
    const tile = await sharp(upright).extract({ left, top, width: cw, height: ch }).png().toBuffer();
    let p = grade(tile, { strength });
    p = p.resize({ width: outW });               // height follows the crop aspect
    const file = path.join(out, `${stem}-${outW}.${ext}`);
    if (fmt === "jpg") await p.jpeg({ quality: Number(quality), mozjpeg: true, progressive: true }).toFile(file);
    else await p.webp({ quality: Number(quality) }).toFile(file);
    const m = await sharp(file).metadata();
    outputs.push({ file, width: m.width, height: m.height, bytes: fs.statSync(file).size });
  }

  return {
    input: src,
    real: { width: W, height: H },
    crop: { left, top, width: cw, height: ch, percentOfArea: area },
    focus: { x: fx, y: fy },
    grade: { script: "starters/photo-grade.mjs", strength: Number(strength) },
    format: fmt,
    outputs,
  };
}

async function main(argv) {
  const args = argv.slice(2);
  const pos = [];
  const opt = {};
  for (let i = 0; i < args.length; i++) {
    if (args[i].startsWith("--")) {
      const k = args[i].slice(2);
      opt[k] = args[i + 1] && !args[i + 1].startsWith("--") ? args[++i] : "1";
    } else pos.push(args[i]);
  }
  if (pos.length !== 1) {
    console.error("usage: node tools/photo/photo.mjs <input.jpg> --out <dir> [--name N] [--focus x,y] [--crop 20..30] [--widths 1600,900] [--format webp|jpg] [--quality 82] [--strength 1]");
    process.exit(2);
  }
  const r = await photo(pos[0], {
    out: opt.out || "out",
    name: opt.name,
    focus: opt.focus ? String(opt.focus).split(",") : undefined,
    crop: opt.crop ? Number(opt.crop) : undefined,
    widths: opt.widths ? String(opt.widths).split(",") : undefined,
    format: opt.format || "webp",
    quality: opt.quality ? Number(opt.quality) : undefined,
    strength: opt.strength ? Number(opt.strength) : undefined,
  });
  console.log(JSON.stringify(r, null, 2));
}

if (process.argv[1] && new URL(import.meta.url).pathname === path.resolve(process.argv[1])) {
  main(process.argv).catch((e) => { console.error(e.message || e); process.exit(1); });
}
