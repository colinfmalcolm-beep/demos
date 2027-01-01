#!/usr/bin/env node
// tools/craig-dool-rebuild/build-assets.mjs
//
// Rebuilds every web photo for looks/craig-dool/rebuild/ from the business's
// own Google listing uploads (c00 to c07, original size =s0), plus the 1200x630
// og.jpg. One crop rule (25 percent of area; work-stone uses the full frame
// because its source is only 1440 wide), one grade (strength 0.9), never wider
// than the real crop pixels.
//
// Usage: node tools/craig-dool-rebuild/build-assets.mjs
// Needs sharp (installed in starters/).

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { grade, sharp } from "../../starters/photo-grade.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const OUT = path.join(ROOT, "looks", "craig-dool", "rebuild", "assets", "img");
const RAW = "/tmp/craig-raw";

export const PHOTOS = {
  "c00.jpg": "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb5UnQibqILhfJyGIsKpjyS9NYkmJtx3zXN8xOfBuGrokRPnAgb37LCNOT-qIN8LM_tBc2Wuhuv9bPiYrqJ8rHkyjBCbWCtR9JNvojvUshvQcAVxC2iFwfUC865rZHNF17act4Sf=s0",
  "c01.jpg": "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb7khuwcV_sXHLrQYmtRRFnKs2qf-F2nkJQVEjn3HZW5OAIILffvByOvXcxcW52kyXpyBlQ1W4JLq-29E6CVnrbru3DlH4ddM3c_4b9htYHKRniS5T1_nnI0gU0B3TwfqDvLDBE=s0",
  "c02.jpg": "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb4F4MUxm00QovRkoDloRD4M5q0FUIPjI1RvvW_2qCWenKW7nWh7r2hhlX9xqsDVmzbGfQbbHPr1X-lfANzY2gtWLLIsA92cIZpKW3-PXKDDtCe1YVg7wsexa6ofoHjrngJVKlfF=s0",
  "c03.jpg": "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb5fNlx-YwSyTq4UgvLVgZ3Nn6CI4Gc1qgtayu4m-tcy9B76i2QIhT1bmAZ2T6VbDKvjK4nqYMkpj1sWkz9fy1Y6O7OClVmZz4i9DvOqYjvO8jUOd57awFDQaem4GjVOQU1ksdDS5w=s0",
  "c04.jpg": "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb5OgcQrOSnf40ssLJcPMvSlr4MR6vJLkTyr9TYKsp60Kqz4YbaWNuwJBRZMNQasHiwEOaYSFyt1F7SjXwJ-TnH6Kg8l-oxuBP27lnWDNh_5RwHswjIKYwy5RSv8AnYmBerwUjlrsA=s0",
  "c05.jpg": "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb72lof9Varb_cjh4Ct13w5QGHk_OpZQVY9j_lffj0PZhBfpoQb2-UuptHYDfUbJtiE51FHNbxMhEEcj-FGKxDmXDU9dsvcto3N_sIRn4EfjFMiTMeggy9bFrARwuLfgnVK_KkWE=s0",
  "c06.jpg": "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb5k7XoTZt6Hl0Pg0UtAbrAGpaMQKnKB07V53FpmHoFX4-9Xosgat-seXt_g-w8fUWi7vPiSQ2kLcdAdY8n7ToXxUa0LSW0y7V-VTTf9yHmfVX1xQT3-l2UChrG5Yodz66BgWbLc=s0",
  "c07.jpg": "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb4IMNP2dK6yV2dPGKB8u5t_dIfJKs3e9odNjEApWpxgLKGlQD8t90w1LI1gpJCSTGHjQiBdQZY9WMJGOdvTLQPoFQ_6iuniGrFqBN4c7zqudwfOrvobDv-RgbUUsewYqDf2px467Q=s0",
};

// Real pixel sizes read from the listing originals on 2027-01-01.
export const REAL = {
  "c00.jpg": [1440, 810],
  "c01.jpg": [3120, 4160],
  "c02.jpg": [4160, 3120],
  "c03.jpg": [4160, 3120],
  "c04.jpg": [3120, 4160],
  "c05.jpg": [3120, 4160],
  "c06.jpg": [3120, 4160],
  "c07.jpg": [3120, 4160],
};

// Fence crop box (29.3 percent from the right edge; removes two people at the right edge of c02).
export const FENCE_BOX = { left: 0, top: 0, width: 2940, height: 3120 };

// name, source, focus (x,y percent) or box, output variants [width, format, quality]
export const JOBS = [
  {
    name: "hero-trench", src: "c05.jpg", focus: [50, 42],
    variants: [[1800, "avif", 42], [1500, "avif", 42], [900, "avif", 45], [1450, "webp", 50]],
  },
  {
    name: "work-fence", src: "c02.jpg", box: FENCE_BOX,
    variants: [[1400, "webp", 64], [1000, "webp", 65], [620, "webp", 72]],
  },
  {
    name: "work-walkway", src: "c04.jpg", focus: [50, 58],
    variants: [[1400, "webp", 64], [1200, "webp", 65], [800, "webp", 65], [560, "webp", 72]],
  },
  {
    name: "work-deck", src: "c03.jpg", focus: [45, 52],
    variants: [[1400, "webp", 65], [1000, "webp", 65], [620, "webp", 72]],
  },
  {
    name: "work-stone", src: "c00.jpg", full: true,
    variants: [[1440, "webp", 68], [1200, "webp", 68], [1000, "webp", 70], [520, "webp", 76]],
  },
];

const CROP_PERCENT = 25;
const STRENGTH = 0.9;

async function ensureRaw() {
  fs.mkdirSync(RAW, { recursive: true });
  for (const [fn, url] of Object.entries(PHOTOS)) {
    const p = path.join(RAW, fn);
    const ok = fs.existsSync(p) && fs.statSync(p).size > 50000 && fs.readFileSync(p).subarray(0, 2).toString("hex") === "ffd8";
    if (ok) {
      const m = await sharp(p).metadata();
      const [w, h] = REAL[fn];
      if (m.width !== w || m.height !== h) throw new Error(`${fn}: real size ${m.width}x${m.height}, expected ${w}x${h}`);
      continue;
    }
    const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36", Referer: "https://www.google.com/maps/" } });
    if (!res.ok) throw new Error(`${fn}: HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length < 50000 || buf.subarray(0, 2).toString("hex") !== "ffd8") throw new Error(`${fn}: unexpected body`);
    fs.writeFileSync(p, buf);
  }
}

function cropBox(W, H, focus) {
  const k = Math.sqrt(1 - CROP_PERCENT / 100);
  const cw = Math.round(W * k), ch = Math.round(H * k);
  const fx = focus[0] / 100, fy = focus[1] / 100;
  const left = Math.max(0, Math.min(W - cw, Math.round(fx * W - fx * cw)));
  const top = Math.max(0, Math.min(H - ch, Math.round(fy * H - fy * ch)));
  return { left, top, width: cw, height: ch };
}

// Clamp the crop to the brief: keep between 70 and 80 percent of the area.
function checkCrop(name, W, H, box) {
  const keep = (box.width * box.height) / (W * H);
  if (keep > 0.80 || keep < 0.70) throw new Error(`${name}: crop keeps ${(keep * 100).toFixed(1)} percent of the area (need 70 to 80)`);
  if (box.left < 0 || box.top < 0 || box.left + box.width > W || box.top + box.height > H) throw new Error(`${name}: crop box outside the source`);
  return Math.round((1 - keep) * 1000) / 10;
}

async function main() {
  await ensureRaw();
  fs.mkdirSync(OUT, { recursive: true });
  // start clean so stale variants from an earlier pass never ship
  for (const f of fs.readdirSync(OUT)) if (/\.(webp|avif|jpg)$/i.test(f)) fs.rmSync(path.join(OUT, f));

  const report = { strength: STRENGTH, cropPercent: CROP_PERCENT, photos: [], og: null };
  for (const job of JOBS) {
    const srcPath = path.join(RAW, job.src);
    const [W, H] = REAL[job.src];
    const box = job.full ? { left: 0, top: 0, width: W, height: H } : (job.box || cropBox(W, H, job.focus));
    const cropPercent = job.full ? 0 : checkCrop(job.name, W, H, box);
    const tile = await grade(await sharp(srcPath).autoOrient().extract(box).png().toBuffer(), { strength: STRENGTH }).png().toBuffer();
    const outputs = [];
    for (const [width, format, quality] of job.variants) {
      if (width > box.width) throw new Error(`${job.name}: width ${width} is above crop width ${box.width}`);
      const file = path.join(OUT, `${job.name}-${width}.${format}`);
      const pipe = sharp(tile).resize({ width, withoutEnlargement: true });
      if (format === "avif") await pipe.avif({ quality, effort: 6 }).toFile(file);
      else await pipe.webp({ quality, effort: 5 }).toFile(file);
      const m = await sharp(file).metadata();
      outputs.push({ file: path.basename(file), width: m.width, height: m.height, bytes: fs.statSync(file).size });
    }
    report.photos.push({ name: job.name, src: job.src, real: { width: W, height: H }, crop: { ...box, percentOfArea: cropPercent }, outputs });
  }

  // og.jpg: c02 cedar fence, the same 25 percent crop box as work-fence, then a 1200x630 cover frame.
  {
    const [W, H] = REAL["c02.jpg"];
    const box = FENCE_BOX;
    const h = Math.round(box.width / (1200 / 630));
    const y = box.top + Math.round((box.height - h) * 0.45);
    const tile = await grade(await sharp(path.join(RAW, "c02.jpg")).autoOrient().extract({ left: box.left, top: y, width: box.width, height: h }).png().toBuffer(), { strength: STRENGTH }).png().toBuffer();
    const out = path.join(OUT, "og.jpg");
    await sharp(tile).resize(1200, 630).jpeg({ quality: 82, mozjpeg: true, progressive: true }).toFile(out);
    const m = await sharp(out).metadata();
    report.og = { file: "og.jpg", width: m.width, height: m.height, bytes: fs.statSync(out).size, cropBox: { left: box.left, top: y, width: box.width, height: h } };
  }
  console.log(JSON.stringify(report, null, 2));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((e) => { console.error(e.message || e); process.exit(1); });
}
