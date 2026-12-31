// Builds the photo and font assets for looks/happy-st-nails/new/.
// Run by .github/workflows/happy-st-nails-assets.yml on the runner (and usable
// locally with sharp installed). Downloads the six chosen photos from Happy ST
// Nails' own Google Business Profile listing, crops them with
// tools/photo/photo.mjs (20 to 30 percent of area, one grade strength 0.8,
// webp), and downloads the two OFL fonts. Nothing is upscaled, and every
// export is narrower than its crop's real pixels.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import { photo } from "../photo/photo.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..", "..");
const OUT_IMG = path.join(ROOT, "looks", "happy-st-nails", "new", "assets", "img");
const OUT_FONT = path.join(ROOT, "looks", "happy-st-nails", "new", "assets", "fonts");
const TMP = path.join(HERE, ".cache");

// Sources: Happy ST Nails Google Maps listing uploads, read 2026-12-31.
const G = "https://lh3.googleusercontent.com/gps-cs-s/";
const SRC = {
  h00: G + "ALf8eb63dYBUwR4VZelNlQP8SvwIiPeDGedfalxpYVo3SsxkWRWt8j5x0J1SvyHqxqV82p8_L4UiAvIVsYrAMiiJUfTljBwxmCqIhvexIPGDFbMGnryjBcUYXJ26sQEYvicbBZLdRc3USw=s0",
  h02: G + "ALf8eb4y8D1aqtAFy2xRmYZh2GBJ8kZYJhE0cP6U7BiSCCZAUzdfot-4-FiJ7cwUmWHAUDTs_79YkKbVaMt7ZcEADD_6IVBVjSNMs37DNAfwhLLPZ0WgtglPoKgHAppUID0UBXepk8KE=s0",
  h03: G + "ALf8eb6RnfCB9uEqWea7IPSMs8k18ihvIv3v7oH1zum5YYntdUfif0PXYEEwwI9t63fNw3ylgqdcJqD7ZpFOL1e0BCDIVCMxVQJZiUE8cIE2xS79Rpin26kp7v_QvPdMX45Arm8Ec_Nk=s0",
  h04: G + "ALf8eb6FxbjHqPIQccAeaSeT42Cym0NIay3vqT9OR1L_xSzmmu3Tr1T-2AJ0EXfqB2i1D3ZH9PKRv3FHdlj_ZLe1Wiovm30IrM2UZLXUMjzjBmJaSnl7tBil5yZr80Ss1tQ4MEgGDqn72A_Rmkem=s0",
  h06: G + "ALf8eb5SqM9X9lX6syAnJtbThxCypvO02syLyJfZjx0IInvfeDM43hwAt6pFG35AFFnhyic6fD_zyMWGEL-da78vYCUpUar0Fz8_SVpy6o0jLeb4Cv6S4miqUSNQ_fvXa4uEDk9lebGr=s0",
  h09: G + "ALf8eb6FWH_uOTG29dseObjFX5t_5Ow3TvH8OiwgZUfNkjYfcyKvFkwam-dOoqiB3OSj0F4kTQX0byPdr2aCwCpP17r9mlVnlWGkE2VF3xZinYiu7VkSl0a3G7Ngl878sFecYsmWk4fdGe5sZGU=s0",
};

// name, source key, expected source px, focus [x,y], crop percent, widths, quality
const JOBS = [
  ["hero-pink-orchid", "h02", [2048, 1536], [50, 50], 20, [1400, 760, 520], 80],
  ["work-pink-ombre", "h09", [4032, 3024], [100, 45], 25, [1200, 760, 520], 80],
  ["work-line-art", "h06", [1190, 1711], [50, 45], 25, [860, 560, 420], 82],
  ["work-botanical", "h03", [1115, 1505], [55, 50], 25, [760, 560, 420], 82],
  ["work-marble", "h04", [3024, 4032], [0, 40], 25, [1000, 700, 480], 80],
  ["visit-sign", "h00", [2048, 1536], [50, 50], 20, [1000, 700, 520], 80],
];

const FONTS = [
  ["https://cdn.jsdelivr.net/npm/@fontsource/gloock@5.2.5/files/gloock-latin-400-normal.woff2", "gloock-latin.woff2", "9961e32d2cc313d516ad15b8b436973923c5632d6159cc0a8b4889debc60ad97"],
  ["https://cdn.jsdelivr.net/npm/@fontsource-variable/plus-jakarta-sans@5.2.5/files/plus-jakarta-sans-latin-wght-normal.woff2", "plus-jakarta-sans-latin-wght.woff2", "1262bff0591c36094d058ab102b84ce34eb1e547e8ff00557bf8d55449e58e40"],
  ["https://raw.githubusercontent.com/google/fonts/main/ofl/gloock/OFL.txt", "OFL-Gloock.txt", "321e28d45a430e017d9d1d6a47ef1fd261aad354723b014cf1933a765036c311"],
  ["https://raw.githubusercontent.com/google/fonts/main/ofl/plusjakartasans/OFL.txt", "OFL-PlusJakartaSans.txt", "995c7199cab65954f545996326755daee7b63cc6b42b06c13da1f9502ab08a99"],
];

// Crop boxes that must come out exactly as recorded in leads/happy-st-nails-facts.md.
// work-pink-ombre is anchored to the source right edge (left 540, focus x 100) so the
// outer nail of the right hand stays fully inside the frame.
const EXPECTED_CROP = {
  "work-pink-ombre": [540, 182, 3492, 2619],
};

const EXPECTED_IMAGES = JOBS.flatMap(([name, , , , , widths]) => widths.map((w) => `${name}-${w}.webp`)).sort();

async function get(url, dest) {
  const res = await fetch(url, { headers: { "user-agent": "Mozilla/5.0 happy-st-nails-assets" } });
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
  for (const [name, key, expect, focus, crop, widths, quality] of JOBS) {
    const r = await photo(sources[key], { out: OUT_IMG, name, focus, crop, widths, format: "webp", quality, strength: 0.8 });
    if (r.real.width !== expect[0] || r.real.height !== expect[1]) {
      throw new Error(`${key} expected ${expect.join("x")} but got ${r.real.width}x${r.real.height}`);
    }
    if (r.crop.left < 0 || r.crop.top < 0 || r.crop.left + r.crop.width > r.real.width || r.crop.top + r.crop.height > r.real.height) {
      throw new Error(`${name} crop is larger than the source; refusing to upscale`);
    }
    if (EXPECTED_CROP[name]) {
      const box = [r.crop.left, r.crop.top, r.crop.width, r.crop.height];
      if (box.join(",") !== EXPECTED_CROP[name].join(",")) {
        throw new Error(`${name} crop box changed: expected ${EXPECTED_CROP[name].join(",")} got ${box.join(",")}`);
      }
    }
    for (const o of r.outputs) {
      if (o.width >= r.crop.width) throw new Error(`${name} export ${o.width} is not narrower than crop ${r.crop.width}`);
      rows.push({ file: path.basename(o.file), out: `${o.width}x${o.height}`, kb: Math.round(o.bytes / 1024), crop: `${r.crop.width}x${r.crop.height} at ${r.crop.left},${r.crop.top} (${r.crop.percentOfArea}%)`, grade: r.grade.strength });
    }
  }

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
