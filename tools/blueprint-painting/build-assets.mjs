// Builds the photo and font assets for looks/blueprint-painting/new/.
// Run by .github/workflows/blueprint-painting-assets.yml on the runner (and
// usable locally with sharp installed). Downloads the four chosen photos from
// Blueprint Painting Co.'s own Google Maps listing, crops them with
// tools/photo/photo.mjs (25 percent of area, one grade strength 0.8, webp),
// builds the 1200x630 og.jpg social card from the garden room 1400w file, and
// downloads the OFL fonts. Nothing is upscaled, and every export is narrower
// than its crop's real pixels.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import { photo } from "../photo/photo.mjs";
import { sharp } from "../../starters/photo-grade.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..", "..");
const OUT_IMG = path.join(ROOT, "looks", "blueprint-painting", "new", "assets", "img");
const OUT_FONT = path.join(ROOT, "looks", "blueprint-painting", "new", "assets", "fonts");
const TMP = path.join(HERE, ".cache");

// Sources: Blueprint Painting Co. Kitchener-Waterloo Google Maps listing uploads, read 2026-12-31.
const G = "https://lh3.googleusercontent.com/gps-cs-s/";
const SRC = {
  b03: G + "ALf8eb6xTDW0ZTsES01ZS8-PQ47y6f2W18Yw9C3nmk9l5NOhHdyBaV-RMf5dIa9SDuqZizFYlys1baY0Y5lLn15f7zH7zay7TIOPC3PA4JsNwow7FOdsGLWEPVvYY3dexhyKC4jX_-o=s0",
  b04: G + "ALf8eb6iOu0ytaRfwkxfqVUprx7vdgLwL5siQ2-PEXmLo556Q23yne6VZCjLvUHzcfgioy-Fw29sfmK4NogkWVX51JYJl-PW57L5gGojsAUS4Oz0AlcA9fPNlQokeB18QuEqoL5oSu_JBJbDo2Y=s0",
  b07: G + "ALf8eb67kXWJLAuO-UyAT3VyH0c31dyoWhhMPFbarFkuv-Mvz267YpxDjgq4qf7ER8kV4lb9n95y6f3U4PIH2b6ew88OsRn-ZqlKxZ2fip_OygYEBfR-3FJmJyUQ4jtzxzYA55UT52uf=s0",
  b09: G + "ALf8eb5Cs2sO9r9riWO9hBBnWKKM5NMMlH-WD7k0WHY6QWGlUTWqNi7eFiIl2YZ5OvP_LTfEODFHwPjbQrzXxs-uTauenTc8muY9XlgfLjtichnk027-FHSqEpcnVhnxwzKYnjwFJc7u0w=s0",
};

// name, source key, expected source px, expected crop [left, top, width, height], focus [x,y], crop percent, widths, quality
const JOBS = [
  ["work-kitchen-cabinets", "b07", [4000, 3000], [268, 233, 3464, 2598], [50, 58], 25, [1400, 760, 520], 78],
  ["work-exterior-siding", "b03", [4000, 3000], [241, 181, 3464, 2598], [45, 45], 25, [1400, 760, 520], 78],
  ["work-interior-hall", "b09", [2000, 1500], [75, 96, 1732, 1299], [28, 48], 25, [1400, 760, 520], 78],
  ["work-exterior-garden-room", "b04", [2048, 1536], [151, 103, 1774, 1330], [55, 50], 25, [1400, 1100, 760, 520], 76],
];

const FONTS = [
  ["https://cdn.jsdelivr.net/npm/@fontsource/zilla-slab@6.0.0/files/zilla-slab-latin-700-normal.woff2", "zilla-slab-latin-700.woff2", "c7595c181e13b2aa973fa86b41f97896f5ee9f55b783c9fefc4d69f7b4ff8b11"],
  ["https://cdn.jsdelivr.net/npm/@fontsource/atkinson-hyperlegible@6.0.1/files/atkinson-hyperlegible-latin-400-normal.woff2", "atkinson-hyperlegible-latin-400.woff2", "47874c3b91047e45116d78c7d66400a058c00911157a41c500534a190753f53e"],
  ["https://cdn.jsdelivr.net/npm/@fontsource/atkinson-hyperlegible@6.0.1/files/atkinson-hyperlegible-latin-700-normal.woff2", "atkinson-hyperlegible-latin-700.woff2", "beefa9e2827a001e5fb3d913e23a067c15b04d99dc088f1459bc376764c3cab4"],
  ["https://raw.githubusercontent.com/google/fonts/main/ofl/zillaslab/OFL.txt", "OFL-ZillaSlab.txt", "240b385d3ec8c8d5c1d4af2bbba6ac72bac0309a80c1a8ff112c168643cc6811"],
  ["https://raw.githubusercontent.com/google/fonts/main/ofl/atkinsonhyperlegible/OFL.txt", "OFL-AtkinsonHyperlegible.txt", "f32d22b3908fcad2c86a74000614ec22e6a7f66ea7e867e616026a27aebdc143"],
];

const EXPECTED_IMAGES = [...JOBS.flatMap(([name, , , , , , widths]) => widths.map((w) => `${name}-${w}.webp`)), "og.jpg"].sort();

async function get(url, dest) {
  const res = await fetch(url, { headers: { "user-agent": "Mozilla/5.0 blueprint-painting-assets" } });
  if (!res.ok) throw new Error("Download failed " + res.status + " " + url);
  fs.writeFileSync(dest, Buffer.from(await res.arrayBuffer()));
}

const sha256 = (file) => crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");

async function main() {
  fs.rmSync(OUT_IMG, { recursive: true, force: true });
  fs.mkdirSync(OUT_IMG, { recursive: true });
  fs.mkdirSync(OUT_FONT, { recursive: true });
  fs.mkdirSync(TMP, { recursive: true });

  const sources = {};
  for (const key of Object.keys(SRC)) {
    const file = path.join(TMP, key + ".jpg");
    if (!fs.existsSync(file) || fs.statSync(file).size < 1000) await get(SRC[key], file);
    sources[key] = file;
  }

  const rows = [];
  for (const [name, key, expect, box, focus, crop, widths, quality] of JOBS) {
    const r = await photo(sources[key], { out: OUT_IMG, name, focus, crop, widths, format: "webp", quality, strength: 0.8 });
    if (r.real.width !== expect[0] || r.real.height !== expect[1]) {
      throw new Error(`${key} expected ${expect.join("x")} but got ${r.real.width}x${r.real.height}`);
    }
    const got = [r.crop.left, r.crop.top, r.crop.width, r.crop.height];
    if (got.join(",") !== box.join(",")) {
      throw new Error(`${name} crop box changed: expected ${box.join(",")} got ${got.join(",")}`);
    }
    if (r.crop.left < 0 || r.crop.top < 0 || r.crop.left + r.crop.width > r.real.width || r.crop.top + r.crop.height > r.real.height) {
      throw new Error(`${name} crop is larger than the source; refusing to upscale`);
    }
    for (const o of r.outputs) {
      if (o.width >= r.crop.width) throw new Error(`${name} export ${o.width} is not narrower than crop ${r.crop.width}`);
      rows.push({ file: path.basename(o.file), out: `${o.width}x${o.height}`, bytes: o.bytes, crop: `${r.crop.width}x${r.crop.height} at ${r.crop.left},${r.crop.top} (${r.crop.percentOfArea}%)`, grade: r.grade.strength });
    }
  }

  const ogSrc = path.join(OUT_IMG, "work-exterior-garden-room-1400.webp");
  const ogFile = path.join(OUT_IMG, "og.jpg");
  await sharp(ogSrc)
    .resize({ width: 1200, height: 630, fit: "cover", position: "top" })
    .jpeg({ quality: 82, mozjpeg: true, progressive: true })
    .toFile(ogFile);
  const ogMeta = await sharp(ogFile).metadata();
  const ogBytes = fs.statSync(ogFile).size;
  if (ogMeta.width !== 1200 || ogMeta.height !== 630 || ogMeta.format !== "jpeg") {
    throw new Error(`og.jpg wrong size or format: ${ogMeta.width}x${ogMeta.height} ${ogMeta.format}`);
  }
  if (ogBytes >= 300 * 1024) throw new Error(`og.jpg is ${ogBytes} bytes, over 300 KB`);
  rows.push({ file: "og.jpg", out: "1200x630", bytes: ogBytes, crop: "top-anchored cover from work-exterior-garden-room-1400.webp", grade: 0.8 });

  for (const [url, name, want] of FONTS) {
    const dest = path.join(OUT_FONT, name);
    await get(url, dest);
    const got = sha256(dest);
    if (got !== want) throw new Error(`${name} sha256 mismatch: ${got}`);
  }

  const gotFiles = fs.readdirSync(OUT_IMG).sort();
  if (JSON.stringify(gotFiles) !== JSON.stringify(EXPECTED_IMAGES)) {
    throw new Error("image set mismatch: " + gotFiles.join(", "));
  }

  console.table(rows);
  const total = rows.reduce((a, r) => a + fs.statSync(path.join(OUT_IMG, r.file)).size, 0);
  console.log("images", rows.length, "total bytes", total, "fonts ok");
}

main().catch((e) => { console.error(e); process.exit(1); });
