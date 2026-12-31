// Builds the photo and font assets for looks/sonas-beauty/new/.
// Run by .github/workflows/sonas-new-assets.yml on the runner, because the
// build chat has no git push credentials. It downloads Sona's own photos
// from her Google Business Profile listing (owner profile and place gallery)
// and the two open licence fonts, applies the one page grade from
// starters/photo-grade.mjs at strength 0.9, crops as recorded in the page
// comment, and writes WebP files. Nothing is upscaled, and every export is
// at least twice the largest CSS width it is shown at (hero 384px, work
// tiles 360px, phone 343px).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..", "..");
const OUT_IMG = path.join(ROOT, "looks", "sonas-beauty", "new", "assets", "img");
const OUT_FONT = path.join(ROOT, "looks", "sonas-beauty", "new", "assets", "fonts");
const TMP = path.join(HERE, ".cache");

// starters/photo-grade.mjs, inlined so this script resolves the same sharp copy.
const GRADE = { contrast: 1.04, lift: 3, warm: [245, 236, 221], warmMix: 0.055, saturation: 1.06 };
const GRADE_STRENGTH = 0.9;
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

// Sources: Sona's Beauty Services Google listing, opened 2026-12-31.
// owner6 and owner4 are from the owner profile photo tab (photos 6 and 4 of 10).
// g9 and g6 are photo 11 and photo 8 of the place gallery strip.
const G = "https://lh3.googleusercontent.com/";
const SRC = {
  owner6: G + "gps-cs/AAjk-CNG2Xl-0HXVSFH2vKjRHjTYxgZKcUVrQ6sXqJSCZW1crxFF9PjiCS8Upr3W4tuJBQzXiDFRUaGVQ-Hcn4e2dwMv4Qbi0j1q2Z70X67PiusnBqT-2iT2D0jwXnazmGoanaM-r6dJ=s0",
  owner4: G + "gps-cs/AAjk-COmrK00Ef3o0xXuvhtAhVmGqgAOeLdpFS7rzLy5ZSt9c4eVHlDY7UEslhnTpTaTZwFc-iTCiN0OtNJjhibgvJ_n5TL2eTnkvWD3SYKqVqOgGOe7TSFcDM-wISL_WjPmX--KqUwNDw=s0",
  g9: G + "gps-cs-s/ALf8eb5cXLXj-nsA8xv_61tZTzXIO_jkfhKEgvB7envedTWzLyrqNRxThj-BjkFMrYVTpBFkedbnNUS_5SCO_Wj-2MwwvZ3iNy7Q7R316gfoV89KTfT_0RghlAVZx8FZg3n8r_vUysiW=s0",
  g6: G + "gps-cs-s/ALf8eb6BGa5Esm3m-c8nlV2li1ZAlMkadzmbUgf2337zVw8QK3iKHprMBo6Qa174ZzsE29LIDdS3By8VE9AcCeqL_1mZ8_9OG-0OqjcwiuJFvhFobcFyzweODMGoJ-T2En_lx8I9zj2W=s0",
};

// name, source key, source size, crop {left, top, width, height}, export width, quality
// Largest CSS boxes: hero 384 (needs 768), work tiles 360 (720), phone 343 (686).
const JOBS = [
  ["hero-bride", "owner6", [3024, 4032], { left: 0, top: 110, width: 3024, height: 3780 }, 860, 78],
  // Tighter 4:5 on the low bun, gold pin and teal suit; removes the glass cabinet and most shop clutter.
  ["work-bun", "g9", [3024, 4032], { left: 620, top: 120, width: 2000, height: 2500 }, 760, 78],
  ["work-side", "owner4", [720, 1280], { left: 0, top: 280, width: 720, height: 900 }, 720, 78],
  ["work-facial", "g6", [768, 1024], { left: 0, top: 40, width: 768, height: 960 }, 760, 78],
];

const FONTS = [
  ["https://fonts.gstatic.com/s/rozhaone/v17/AlZy_zVFtYP12Zncg2kRcn35.woff2", "rozha-one-latin.woff2"],
  ["https://fonts.gstatic.com/s/funnelsans/v3/OpNIno8Dg9bX6Bsp3Wq69Tpyfhg.woff2", "funnel-sans-latin-wght.woff2"],
  ["https://raw.githubusercontent.com/google/fonts/main/ofl/rozhaone/OFL.txt", "OFL-RozhaOne.txt"],
  ["https://raw.githubusercontent.com/google/fonts/main/ofl/funnelsans/OFL.txt", "OFL-FunnelSans.txt"],
];

async function get(url, dest) {
  const res = await fetch(url, { headers: { "user-agent": "Mozilla/5.0 sonas-new-assets" } });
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
    const file = path.join(TMP, key + ".jpg");
    if (!fs.existsSync(file) || fs.statSync(file).size < 1000) await get(url, file);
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
    await grade(upright, { strength: GRADE_STRENGTH })
      .extract({ left: crop.left, top: crop.top, width: crop.width, height: crop.height })
      .resize({ width: w, height: h, fit: "fill" })
      .webp({ quality: q, effort: 6 })
      .toFile(dst);
    const kb = Math.round(fs.statSync(dst).size / 1024);
    const om = await sharp(dst).metadata();
    report.push({ file: `${name}-${w}.webp`, out: `${om.width}x${om.height}`, kb });
  }

  for (const [url, name] of FONTS) {
    await get(url, path.join(OUT_FONT, name));
  }

  console.table(report);
  const total = report.reduce((a, r) => a + r.kb, 0);
  console.log("images total KB", total, "hero KB", report.find((r) => r.file === "hero-bride-860.webp").kb);
}

main().catch((e) => { console.error(e); process.exit(1); });
