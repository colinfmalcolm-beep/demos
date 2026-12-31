// Builds the photo and font assets for looks/paradise-barbershop/new/.
// Run by .github/workflows/paradise-new-assets.yml on the runner, because the
// build chat has no git push credentials. It downloads the shop's own photos
// from the Booksy gallery and the two open licence fonts, applies the one page
// grade from starters/photo-grade.mjs at strength 1.0, crops as recorded in the
// page comment, and writes WebP files. Nothing is upscaled, and every export is
// at least twice the largest CSS width it is shown at.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..", "..");
const OUT_IMG = path.join(ROOT, "looks", "paradise-barbershop", "new", "assets", "img");
const OUT_FONT = path.join(ROOT, "looks", "paradise-barbershop", "new", "assets", "fonts");
const TMP = path.join(HERE, ".cache");

// starters/photo-grade.mjs, inlined so this script resolves the same sharp copy.
const GRADE = { contrast: 1.04, lift: 3, warm: [245, 236, 221], warmMix: 0.055, saturation: 1.06 };
function grade(input, { strength = 1 } = {}) {
  const s = Number(strength);
  const a1 = 1 + (GRADE.contrast - 1) * s;
  const b1 = 128 * (1 - a1) + GRADE.lift * s;
  const mix = GRADE.warmMix * s;
  const a2 = 1 - mix;
  const a = [a1 * a2, a1 * a2, a1 * a2];
  const b = [0, 1, 2].map((k) => a2 * b1 + mix * GRADE.warm[k]);
  return sharp(input).autoOrient().linear(a, b).modulate({ saturation: 1 + (GRADE.saturation - 1) * s });
}

const CDN = "https://d2zdpiztbgorvt.cloudfront.net/region1/ca/17895/inspiration/";
const SRC = {
  b02: CDN + "a3c6c0a0bf294c0999c4748197c5cc-paradise-barbershop-inspiration-60597364a7b1483faee333e63a398a-booksy.jpeg",
  b06: CDN + "11016be378974003b7a2f6591bc6dc-paradise-barbershop-inspiration-8ee8a095db3c4962b56ebfe8f2321c-booksy.jpeg",
  b18: CDN + "7fd3efcf60354c429f0eba0ab5e990-paradise-barbershop-inspiration-745fde78f99d493494ed3d0cc5834b-booksy.jpeg",
  b20: CDN + "37bfbb1c559149d19066ec14c95eaf-paradise-barbershop-inspiration-76f49cb6d6934868845c9fb6f34e62-booksy.jpeg",
  b19: CDN + "b81633c9c9984ec0bb36f1d5e91757-paradise-barbershop-inspiration-e52814e0ee5041178a152da8a24563-booksy.jpeg",
  b25: CDN + "d0644007a8c644a9b6ac1a34aa7ad6-paradise-barbershop-inspiration-c610bad2918e403d9a9168d92b9707-booksy.jpeg",
};

// name, source key, source size, crop {left, top, width, height}, export width, quality
// Largest CSS boxes: hero lead 410 (needs 820), hero tiles 198 (396),
// work side part 347 (694), work kid curly 417 (834), shop interior 350 (700).
// Phone boxes: work photos 343 (686), interior 343 (686). 768: side part 313 (626), kid 376 (752).
const JOBS = [
  ["hero-lead", "b06", [2340, 2340], { left: 234, top: 0, width: 1872, height: 2340 }, 936, 78],
  ["hero-tile-fade", "b18", [2340, 2340], { left: 234, top: 0, width: 1872, height: 2340 }, 480, 78],
  ["hero-tile-kid", "b20", [1440, 1440], { left: 144, top: 0, width: 1152, height: 1440 }, 480, 78],
  // Side part: source is an 879 square. Crop 816 wide (full height) and build a 4:5 frame 816x1020
  // with the top edge extended 52px (wall air) and the bottom 72px feathered into a blurred
  // continuation, so the whole cut reads with air above and no hard neck cut.
  ["work-side-part", "b02", [879, 879], { left: 0, top: 0, width: 816, height: 879 }, 700, 78],
  ["work-kid-curly", "b25", [1079, 1079], { left: 108, top: 0, width: 863, height: 1079 }, 850, 78],
  ["interior", "b19", [710, 710], { left: 5, top: 0, width: 700, height: 700 }, 700, 78],
];

const FONTS = [
  ["https://fonts.gstatic.com/s/bigshouldersdisplay/v24/fC1_PZJEZG-e9gHhdI4-NBbfd2ys3SjJCx1czNDu.woff2", "big-shoulders-display-latin.woff2"],
  ["https://raw.githubusercontent.com/colinfmalcolm-beep/demos/main/archive/sunrise-brothers-v1/assets/fonts/public-sans-latin-wght.woff2", "public-sans-latin-wght.woff2"],
  ["https://raw.githubusercontent.com/google/fonts/main/ofl/bigshouldersdisplay/OFL.txt", "OFL-BigShouldersDisplay.txt"],
  ["https://raw.githubusercontent.com/colinfmalcolm-beep/demos/main/archive/sunrise-brothers-v1/assets/fonts/OFL-PublicSans.txt", "OFL-PublicSans.txt"],
];

async function get(url, dest) {
  const res = await fetch(url, { headers: { "user-agent": "Mozilla/5.0 paradise-new-assets" } });
  if (!res.ok) throw new Error("Download failed " + res.status + " " + url);
  fs.writeFileSync(dest, Buffer.from(await res.arrayBuffer()));
}

async function main() {
  fs.rmSync(OUT_IMG, { recursive: true, force: true });
  fs.mkdirSync(OUT_IMG, { recursive: true });
  fs.mkdirSync(OUT_FONT, { recursive: true });
  fs.mkdirSync(TMP, { recursive: true });

  const sources = {};
  for (const [key, url] of Object.entries(SRC)) {
    const file = path.join(TMP, key + ".jpeg");
    if (!fs.existsSync(file)) await get(url, file);
    const meta = await sharp(file).metadata();
    sources[key] = { file, w: meta.width, h: meta.height };
    console.log("source", key, meta.width + "x" + meta.height);
  }

  const report = [];
  for (const [name, key, expect, crop, w, q] of JOBS) {
    const s = sources[key];
    if (s.w !== expect[0] || s.h !== expect[1]) {
      throw new Error(`${key} expected ${expect.join("x")} but got ${s.w}x${s.h}`);
    }
    if (crop.left + crop.width > s.w || crop.top + crop.height > s.h) {
      throw new Error(`${name} crop is larger than the source; refusing to upscale`);
    }
    if (w > crop.width) throw new Error(`${name} export ${w} is wider than crop ${crop.width}`);
    const h = Math.round((w * crop.height) / crop.width);
    const upright = await sharp(s.file).autoOrient().toBuffer();
    const dst = path.join(OUT_IMG, `${name}-${w}.webp`);
    if (name === "work-side-part") {
      const FW = crop.width, FH = Math.round((FW * 5) / 4), TOP = 52, FADE = 72;
      const g = await grade(upright, { strength: 1 }).png().toBuffer();
      const srcBuf = await sharp(g).extract(crop).png().toBuffer();
      const topStrip = await sharp(srcBuf).extract({ left: 0, top: 0, width: FW, height: 8 })
        .resize({ width: FW, height: TOP + 8, fit: "fill" }).blur(6).toBuffer();
      const bg = await sharp(g).resize({ width: FW, height: FH, fit: "cover", position: "centre" })
        .blur(24).modulate({ brightness: 0.94 }).toBuffer();
      const raw = await sharp(srcBuf).ensureAlpha().raw().toBuffer();
      for (let y = 879 - FADE; y < 879; y++) {
        const t = (y - (879 - FADE)) / FADE;
        const a = Math.round(255 * (1 - t * t * (3 - 2 * t)));
        for (let x = 0; x < FW; x++) raw[(y * FW + x) * 4 + 3] = a;
      }
      const fg = await sharp(raw, { raw: { width: FW, height: 879, channels: 4 } }).png().toBuffer();
      const canvas = await sharp({ create: { width: FW, height: FH, channels: 3, background: "#b9b6b2" } })
        .composite([{ input: bg, left: 0, top: 0 }, { input: topStrip, left: 0, top: 0 }, { input: fg, left: 0, top: TOP }])
        .png().toBuffer();
      await sharp(canvas).resize({ width: w, height: Math.round((w * FH) / FW), fit: "fill" })
        .webp({ quality: q, effort: 6 }).toFile(dst);
    } else {
      await grade(upright, { strength: 1 })
        .extract({ left: crop.left, top: crop.top, width: crop.width, height: crop.height })
        .resize({ width: w, height: h, fit: "fill" })
        .webp({ quality: q, effort: 6 })
        .toFile(dst);
    }
    const kb = Math.round(fs.statSync(dst).size / 1024);
    const om = await sharp(dst).metadata();
    report.push({ file: `${name}-${w}.webp`, out: `${om.width}x${om.height}`, kb });
  }

  for (const [url, name] of FONTS) {
    await get(url, path.join(OUT_FONT, name));
  }

  console.table(report);
  const total = report.reduce((a, r) => a + r.kb, 0);
  console.log("images total KB", total, "hero 936 KB", report.find((r) => r.file === "hero-lead-936.webp").kb);
}

main().catch((e) => { console.error(e); process.exit(1); });
