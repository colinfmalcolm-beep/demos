// Builds the photo and font assets for looks/paradise-barbershop/new/.
// Run by .github/workflows/paradise-new-assets.yml on the runner, because the
// build chat has no git push credentials. It downloads the shop's own photos
// from the Booksy gallery and the two open licence fonts, applies the one page
// grade from starters/photo-grade.mjs at strength 1.0, crops as recorded in the
// page comment, and writes WebP files. Nothing is upscaled.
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
  b06: CDN + "11016be378974003b7a2f6591bc6dc-paradise-barbershop-inspiration-8ee8a095db3c4962b56ebfe8f2321c-booksy.jpeg",
  b11: CDN + "e8a67c0d2f25492c8c951b268fe625-paradise-barbershop-inspiration-60bd419e41984f1784da5cd959cf19-booksy.jpeg",
  b13: CDN + "026cd727c7ad4e84954d8b617350d7-paradise-barbershop-inspiration-1dceb1d5154c4fc4b2b84baccee294-booksy.jpeg",
  b16: CDN + "9c6857c60655473cb6a285225328e0-paradise-barbershop-inspiration-570de96f23b641d2b2f7f0c2528db5-booksy.jpeg",
  b18: CDN + "7fd3efcf60354c429f0eba0ab5e990-paradise-barbershop-inspiration-745fde78f99d493494ed3d0cc5834b-booksy.jpeg",
  b20: CDN + "37bfbb1c559149d19066ec14c95eaf-paradise-barbershop-inspiration-76f49cb6d6934868845c9fb6f34e62-booksy.jpeg",
  b24: CDN + "7602c914298f4d149bd8f85c6bb8ec-paradise-barbershop-inspiration-df0a28a0fed541828ef4260cb256e1-booksy.jpeg",
  b26: CDN + "9463d640b6234db084040d9f17bb35-paradise-barbershop-inspiration-4e817fe399b744f596b7e52b695547-booksy.jpeg",
};

// name, source key, source size, crop {left, top, width, height}, exports [width, quality]
const JOBS = [
  ["hero-lead", "b06", [2340, 2340], { left: 234, top: 0, width: 1872, height: 2340 }, [[468, 78], [936, 78]]],
  ["hero-tile-fade", "b18", [2340, 2340], { left: 234, top: 0, width: 1872, height: 2340 }, [[480, 78]]],
  ["hero-tile-kid", "b20", [1440, 1440], { left: 144, top: 0, width: 1152, height: 1440 }, [[480, 78]]],
  ["work-curly", "b26", [2340, 2340], { left: 234, top: 0, width: 1872, height: 2340 }, [[600, 78], [1000, 78]]],
  ["work-fade-beard", "b11", [2340, 2340], { left: 292, top: 0, width: 1755, height: 2340 }, [[520, 78], [820, 78]]],
  ["work-long-curly", "b16", [1866, 1866], { left: 186, top: 0, width: 1493, height: 1866 }, [[520, 78], [820, 78]]],
  ["work-side-part", "b13", [2340, 2340], { left: 234, top: 0, width: 1872, height: 2340 }, [[520, 78], [820, 78]]],
  ["storefront", "b24", [2340, 2340], { left: 234, top: 0, width: 1872, height: 2340 }, [[640, 76], [1000, 72]]],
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
  for (const [name, key, expect, crop, exports] of JOBS) {
    const s = sources[key];
    if (s.w !== expect[0] || s.h !== expect[1]) {
      throw new Error(`${key} expected ${expect.join("x")} but got ${s.w}x${s.h}`);
    }
    if (crop.left + crop.width > s.w || crop.top + crop.height > s.h) {
      throw new Error(`${name} crop is larger than the source; refusing to upscale`);
    }
    const upright = await sharp(s.file).autoOrient().toBuffer();
    for (const [w, q] of exports) {
      const h = Math.round((w * crop.height) / crop.width);
      if (w > crop.width) throw new Error(`${name} export ${w} is wider than crop ${crop.width}`);
      const dst = path.join(OUT_IMG, `${name}-${w}.webp`);
      await grade(upright, { strength: 1 })
        .extract({ left: crop.left, top: crop.top, width: crop.width, height: crop.height })
        .resize({ width: w, height: h, fit: "fill" })
        .webp({ quality: q, effort: 6 })
        .toFile(dst);
      const kb = Math.round(fs.statSync(dst).size / 1024);
      report.push({ file: `${name}-${w}.webp`, out: `${w}x${h}`, kb });
    }
  }

  for (const [url, name] of FONTS) {
    await get(url, path.join(OUT_FONT, name));
  }

  console.table(report);
  const total = report.reduce((a, r) => a + r.kb, 0);
  console.log("images total KB", total, "hero 936 KB", report.find((r) => r.file === "hero-lead-936.webp").kb);
}

main().catch((e) => { console.error(e); process.exit(1); });
