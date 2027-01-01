// tools/ak-nails-spa/build-assets.mjs
// Rebuilds the A & K Nails Spa pilot images and fonts from their public sources:
//   photos: the shop's Google Maps listing place photos (lh3.googleusercontent.com)
//   fonts:  Google Fonts CSS API files (Kalnia 500, Onest 400 and 700) and OFL licences
// The six source photos and three font files are pinned by sha256, so the output
// matches the assets that were checked with the page.
// Run locally with: node tools/ak-nails-spa/build-assets.mjs
// Needs sharp: npm install --no-save sharp@0.35.6
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import crypto from "node:crypto";
import { photo } from "../photo/photo.mjs";
import { grade, sharp } from "../../starters/photo-grade.mjs";

const ROOT = path.resolve(import.meta.dirname, "..", "..");
const OUT_IMG = path.join(ROOT, "looks/ak-nails-spa/pilot/assets/img");
const OUT_FONT = path.join(ROOT, "looks/ak-nails-spa/pilot/assets/fonts");
const TMP = path.join(os.tmpdir(), "ak-nails-assets");
const CDN = "https://lh3.googleusercontent.com/gps-cs-s/";

// Google Maps listing photos for place ID ChIJ0x3xrGD1K4gRFlu9JwgEnSo, read 2026-12-31.
const SRC = {
  ak01: { url: CDN + "ALf8eb6q6avccljQjhMnrnC7cvjor1M-jOuriKRWPCJT2DwDKz7lRDCdfLRN5vQXS3SSkKC72gpbLmcWHjizfewvLZv5LB2KFYj34dZh4diUsOWxeDEA_oREIykkZIeIO-7EaoDjI3mr=s0", sha256: "f290985d63f3342f822a0e843b08fe22d1b4b44249f1aef343c0052c73d62643", real: [1440, 811] },
  ak04: { url: CDN + "ALf8eb7dAnUrb1iR_n74II5MYqDAjMwlw_YwI36WDXhDdVzR3C-Tc3O65P3Xt4Zt6VqEFLVP5ugaN5Ze5DtWZr0kH_BD_3Eieo83OWeoBhO4MBM-v_o39XuBSQBuxkntta9v7TDNgXtY=s0", sha256: "a1565739f336bd5db7f9bc8df6c17722eb57f8c9bd6a46154e6f0d14ac0bc3ea", real: [3024, 4032] },
  ak06: { url: CDN + "ALf8eb7nPwLT9E2hjDZKA_wN0fB6AhV4m8UtBjWcuFvPKXCHAR5tOOwCs5KOtvkOsGidbkYKyOBFdltzqF6d4O4il4xd05hQGwts7m1bh6AJawINobYKPUjsYzwjNWfNjq1QlDtLfVik=s0", sha256: "16e26790aeeb5ba2904b1936ff96bd42d48f1f948ad298bd7032d35d1567fd1e", real: [720, 1280] },
  ak07: { url: CDN + "ALf8eb4SDwU4Q1O4aXSbRrGedHx9s2QQxNxFZx7hxdBetd4uWsExl2cnXKZzQFzc3R7o-NBJhu92kIXxOWxU7ihQBOku5Qno0sjYv_K1pExeObeC0aTL-xnyd6RI5-Mo71KgOFYKYxhMig=s0", sha256: "673a4bbd8346775b5d04248c471f9de897abd43a9f0441a9dacf171c0504a05d", real: [1440, 1440] },
  ak08: { url: CDN + "ALf8eb7Xz2X3h9BOei3GotRsTXBqznda2NnetBSskqAnGk3dT9fZlgxkcQ9_iUM5vBEjZ0CKw8qo6DaVMx48Dpwqg-RPqpYzyHcMJUAaIfdQTvQyZyaPi37IkWFnxnRmxW6wJJjFExo0yg=s0", sha256: "d2927c3fbaa9058e2b7efee9fd7f4fb8d13e7856b50e3a150f226354af200d2a", real: [720, 1280] },
  ak10: { url: CDN + "ALf8eb7kGtNFep3KtqZiP3yvJb03WwYRmXDhFxgjeeayL2ZcKOoKJE33068CTL4ntcj53rjjUIjaGIAvyszpz1rtmDAAA5KSdqEt5eHYdTAqyzmZ50bmY1CLbjfUOTeGx-9L5ao1EqG9=s0", sha256: "5b324ba26f2fc5574a053b4b73faaf6a9ba16b3317a76df8a49b0cee4a784f29", real: [1440, 1440] },
};

// Same crop, focus, widths, quality and grade as the checked build: crop 25 percent by area,
// one grade strength 1 on every photo and the OG crop.
const JOBS = [
  { name: "ak04", key: "ak04", focus: [50, 55], crop: 25, widths: [1080, 720, 480], quality: 80 },
  { name: "ak01", key: "ak01", focus: [50, 50], crop: 25, widths: [1080, 720, 480], quality: 80 },
  { name: "ak10", key: "ak10", focus: [50, 50], crop: 25, widths: [900, 600, 400], quality: 80 },
  { name: "ak07", key: "ak07", focus: [50, 55], crop: 25, widths: [900, 600, 400], quality: 80 },
  { name: "ak08", key: "ak08", focus: [50, 58], crop: 25, widths: [600, 420], quality: 80 },
  { name: "ak06", key: "ak06", focus: [50, 55], crop: 25, widths: [600, 420], quality: 80 },
];

const FONTS = [
  { url: "https://fonts.gstatic.com/s/kalnia/v6/11hqGpPCwUbbYwZZP0RBuDY62BQZhjvOytM_sLzi-TFWAW9QllxWEtY.woff2", name: "kalnia-latin-500-normal.woff2", sha256: "37b8572aa8fa439b4a94d61fce4b528c21dde00f7fa2bea15e2c66cad74edf32" },
  { url: "https://fonts.gstatic.com/s/onest/v11/gNMZW3F-SZuj7zOT0IfSjTS16cPh9R-ptRtN.woff2", name: "onest-latin-400-normal.woff2", sha256: "93dfb945d217bb541c46e5cdef85bb86095009522fcede783215827e7ca14439" },
  { url: "https://fonts.gstatic.com/s/onest/v11/gNMZW3F-SZuj7zOT0IfSjTS16cPhEhiptRtN.woff2", name: "onest-latin-700-normal.woff2", sha256: "d48e1aee8027a82b7b156b734ff2efa1e8839e4365a305f0323f5e0b41a230fb" },
  { url: "https://raw.githubusercontent.com/google/fonts/main/ofl/kalnia/OFL.txt", name: "LICENSE-kalnia", ofl: true },
  { url: "https://raw.githubusercontent.com/google/fonts/main/ofl/onest/OFL.txt", name: "LICENSE-onest", ofl: true },
];

const EXPECTED_IMAGES = [...JOBS.flatMap((j) => j.widths.map((w) => `${j.name}-${w}.webp`)), "ak04-og.jpg"].sort();
const EXPECTED_FONTS = FONTS.map((f) => f.name).sort();

const sha256 = (file) => crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");

async function get(url, dest) {
  const res = await fetch(url, { headers: { "user-agent": "Mozilla/5.0 ak-nails-spa-assets" } });
  if (!res.ok) throw new Error("Download failed " + res.status + " " + url);
  fs.writeFileSync(dest, Buffer.from(await res.arrayBuffer()));
}

async function main() {
  fs.rmSync(OUT_IMG, { recursive: true, force: true });
  fs.rmSync(OUT_FONT, { recursive: true, force: true });
  fs.mkdirSync(OUT_IMG, { recursive: true });
  fs.mkdirSync(OUT_FONT, { recursive: true });
  fs.mkdirSync(TMP, { recursive: true });

  const sources = {};
  for (const [key, s] of Object.entries(SRC)) {
    const file = path.join(TMP, key + ".jpg");
    await get(s.url, file);
    const got = sha256(file);
    if (got !== s.sha256) throw new Error(`${key} source sha256 mismatch: ${got}`);
    sources[key] = file;
  }

  const rows = [];
  for (const j of JOBS) {
    const s = SRC[j.key];
    const r = await photo(sources[j.key], {
      out: OUT_IMG, name: j.name, focus: j.focus, crop: j.crop, widths: j.widths, format: "webp", quality: j.quality, strength: 1,
    });
    if (r.real.width !== s.real[0] || r.real.height !== s.real[1]) {
      throw new Error(`${j.key} expected ${s.real.join("x")} but got ${r.real.width}x${r.real.height}`);
    }
    if (r.crop.left < 0 || r.crop.top < 0 || r.crop.left + r.crop.width > r.real.width || r.crop.top + r.crop.height > r.real.height) {
      throw new Error(`${j.name} crop is larger than the source; refusing to upscale`);
    }
    for (const o of r.outputs) {
      if (o.width >= r.crop.width) throw new Error(`${j.name} export ${o.width} is not narrower than crop ${r.crop.width}`);
      rows.push({ file: path.basename(o.file), out: `${o.width}x${o.height}`, bytes: o.bytes, crop: `${r.crop.width}x${r.crop.height} at ${r.crop.left},${r.crop.top} (${r.crop.percentOfArea}%)`, grade: r.grade.strength });
    }
  }

  // OG image: 1200x630 metadata crop of the graded hero photo (same grade, same 25% crop box).
  const upright = await sharp(sources.ak04).autoOrient().toBuffer();
  const { width: W, height: H } = await sharp(upright).metadata();
  const k = Math.sqrt(1 - 25 / 100);
  const cw = Math.round(W * k), ch = Math.round(H * k);
  const left = Math.round(0.5 * W - 0.5 * cw), top = Math.round(0.55 * H - 0.55 * ch);
  const tile = await sharp(upright).extract({ left, top, width: cw, height: ch }).png().toBuffer();
  const graded = grade(tile, { strength: 1 });
  const ogPath = path.join(OUT_IMG, "ak04-og.jpg");
  await sharp(await graded.png().toBuffer())
    .resize(1200, 630, { fit: "cover", position: "centre" })
    .jpeg({ quality: 80, mozjpeg: true, progressive: true })
    .toFile(ogPath);
  const ogMeta = await sharp(ogPath).metadata();
  if (ogMeta.width !== 1200 || ogMeta.height !== 630) throw new Error("OG image is " + ogMeta.width + "x" + ogMeta.height);
  rows.push({ file: "ak04-og.jpg", out: `${ogMeta.width}x${ogMeta.height}`, bytes: fs.statSync(ogPath).size, crop: "1200x630 from the ak04 25% box", grade: 1 });

  for (const f of FONTS) {
    const dest = path.join(OUT_FONT, f.name);
    await get(f.url, dest);
    if (f.sha256 && sha256(dest) !== f.sha256) throw new Error(`${f.name} sha256 mismatch: ${sha256(dest)}`);
    if (f.ofl && !fs.readFileSync(dest, "utf8").includes("SIL Open Font License")) throw new Error(`${f.name} is not the OFL text`);
  }

  const gotImages = fs.readdirSync(OUT_IMG).sort();
  if (JSON.stringify(gotImages) !== JSON.stringify(EXPECTED_IMAGES)) {
    throw new Error("image set mismatch: " + gotImages.join(", "));
  }
  const gotFonts = fs.readdirSync(OUT_FONT).sort();
  if (JSON.stringify(gotFonts) !== JSON.stringify(EXPECTED_FONTS)) {
    throw new Error("font set mismatch: " + gotFonts.join(", "));
  }

  console.table(rows);
  const total = rows.reduce((a, r) => a + fs.statSync(path.join(OUT_IMG, r.file)).size, 0);
  console.log("images", rows.length, "total bytes", total, "fonts", FONTS.length, "ok");
}

main().catch((e) => { console.error(e); process.exit(1); });
