// Build the BRUMAR Construction page images, OG image, favicon and fonts on GitHub Actions.
// Sources: the business's own Google Business Profile listing photos at full resolution (=s0-rj);
// fonts copied from the faces already in this repo (Bodoni Moda, Libre Franklin, SIL OFL);
// one grade on every photo on the page, saturate(.9) contrast(1.03) brightness(1.05), applied in CSS
// on the page and baked in here for og-1200.jpg only. Never upscales: every output width is <= its crop width.
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const ROOT = path.resolve(import.meta.dirname, "../..");
const RAW = path.join(ROOT, "looks/brumar-flooring/raw");
const OUT = path.join(ROOT, "looks/brumar-flooring/new/assets/img");
const FONTS = path.join(ROOT, "looks/brumar-flooring/new/assets/fonts");
const OLD_FONTS = path.join(ROOT, "looks/brumar-flooring/assets/fonts");
const UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
const LH = "https://lh3.googleusercontent.com/gps-cs-s/";

const PHOTOS = {
  "g01.jpg": ["ALf8eb4xfVsqFeN3u4vjNk2UI5NJGxYnUfV0T6RGPg8UhfEtVKfD7v-SEImkMEAjV8WYh9OV3LCJTFYaZvEBFD5l--Nk1Tn37O5aS9CPp9g7ToNFbCL_t4GZY9xZv2CPMia_5yhvCTrhYTYH0slP", [1706, 2560]],
  "g03.jpg": ["ALf8eb6qR0b_MR0l8fZfYIO2l09Gl1XvDO_wiszlPXwyDhOZZyLM8USd0dRNqJNiJBMLEs33mwo5_Y9bWae773pQ-Y_iykW_o4z8Fdu34V5NgafffkLwZeGH2ihPBo8HxGCqTa1GtWxg8tXjMEQ", [3000, 4000]],
  "g04.jpg": ["ALf8eb7mmv30z5gYunjGpnjKpt1BGI5UKfeXgmv2PdHxCgIXG8s92U2j0wbWIHj2uxqdQl9aSB78PKclC2DGMPA4I38551UPOcJTD94ML-RlWgDUOsceuecpKSNqDHMa3UhwGVO8UOmDA4Z1i5hK", [4000, 2252]],
  "g06.jpg": ["ALf8eb6P-cFbyRdAzygd5deoYo1e5kuODZTJ-MYRKbUbDTx7q4zOSaQ70CH9IRSD_mUc_EZQVgHGW7dfKmBY1axAE0X5QZRLsw_EtGUyWxq_TXGpQIEZjbsWzU_Bow_375dDvynvkX_zETXJxW4Q", [2252, 4000]],
  "g08.jpg": ["ALf8eb5eIY2tf-vo5TQ2_fep0PHrTQ5ZURNh94zXxkhcD4oB3OdFzuvAcYF7rnDZr8aYucahLVkxP_TksF3svbLkGxh4V3sTjynEIJl-2FBVbb_rmZNR-MSFqYb6fHTgPSz_RAfCP6Zx7g", [900, 1999]],
};

fs.mkdirSync(RAW, { recursive: true });
fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(FONTS, { recursive: true });

// 1. Listing photos at full size.
for (const [name, [id, expect]] of Object.entries(PHOTOS)) {
  const out = path.join(RAW, name);
  let ok = false;
  if (fs.existsSync(out)) {
    const m = await sharp(out).metadata();
    ok = m.width === expect[0] && m.height === expect[1];
  }
  if (!ok) {
    execFileSync("curl", ["-sL", "--fail", "--retry", "3", "--retry-delay", "2", "-A", UA, "-e", "https://www.google.com/maps/", LH + id + "=s0-rj", "-o", out], { timeout: 120000, stdio: "inherit" });
  }
  const m = await sharp(out).metadata();
  if (m.width !== expect[0] || m.height !== expect[1]) throw new Error(`${name}: got ${m.width}x${m.height}, expected ${expect.join("x")}`);
  console.log("photo", name, m.width + "x" + m.height);
}

// 2. Fonts: copy the faces already used by Look 4; fetch both SIL OFL licence texts.
const FONT_FILES = ["bodoni-moda-500-normal.woff2", "bodoni-moda-700-normal.woff2", "libre-franklin-400-normal.woff2", "libre-franklin-600-normal.woff2", "libre-franklin-700-normal.woff2"];
for (const f of FONT_FILES) {
  const src = path.join(OLD_FONTS, f);
  if (!fs.existsSync(src)) throw new Error("font source missing: " + src);
  fs.copyFileSync(src, path.join(FONTS, f));
  console.log("font", f, fs.statSync(path.join(FONTS, f)).size);
}
const LICENCES = [
  ["https://raw.githubusercontent.com/google/fonts/main/ofl/bodonimoda/OFL.txt", "OFL-BodoniModa.txt"],
  ["https://raw.githubusercontent.com/google/fonts/main/ofl/librefranklin/OFL.txt", "OFL-LibreFranklin.txt"],
];
for (const [url, name] of LICENCES) {
  const out = path.join(FONTS, name);
  if (!fs.existsSync(out) || fs.statSync(out).size < 2000) {
    execFileSync("curl", ["-sL", "--fail", "--retry", "3", "-A", "Mozilla/5.0 brumar-assets", url, "-o", out], { timeout: 60000, stdio: "inherit" });
  }
  if (fs.statSync(out).size < 2000) throw new Error("licence too small: " + name);
  console.log("licence", name, fs.statSync(out).size);
}

// 3. Image outputs. Crops from the listing originals; widths never exceed the crop width.
const report = [];
async function emit(src, crop, name, jobs) {
  const meta = await sharp(path.join(RAW, src)).metadata();
  const c = crop || { left: 0, top: 0, width: meta.width, height: meta.height };
  if (c.left < 0 || c.top < 0 || c.left + c.width > meta.width || c.top + c.height > meta.height) throw new Error("crop out of bounds: " + src);
  let img = sharp(path.join(RAW, src)).extract(c);
  for (const job of jobs) {
    if (job.width > c.width) throw new Error(`width ${job.width} > crop ${c.width} for ${name} (upscale refused)`);
    const out = path.join(OUT, `${name}-${job.width}.${job.fmt || "webp"}`);
    await img.clone().resize({ width: job.width, withoutEnlargement: true }).webp({ quality: job.quality || 78, effort: 5 }).toFile(out);
    report.push({ file: path.relative(ROOT, out), crop: `${c.width}x${c.height}`, width: job.width, kb: Math.round(fs.statSync(out).size / 1024) });
  }
}

// g01 patterned floor bath (1706x2560): hero tall right, full frame; 1500 for DPR 2 desktops.
await emit("g01.jpg", null, "hero", [{ width: 640, quality: 80 }, { width: 720, quality: 78 }, { width: 800, quality: 76 }, { width: 1000, quality: 74 }, { width: 1500, quality: 72 }]);
// g03 marble shower (3000x4000): top 240px cropped, 3000x3760; diptych left, wide column.
await emit("g03.jpg", { left: 0, top: 240, width: 3000, height: 3760 }, "shower", [{ width: 480, quality: 80 }, { width: 760, quality: 76 }, { width: 960, quality: 74 }, { width: 1400, quality: 72 }, { width: 1700, quality: 70 }]);
// g08 white hex bath (900x1999): full frame, 900px is the limit; diptych right, CSS capped near 450px so 900 covers DPR 2.
await emit("g08.jpg", null, "whitehex", [{ width: 600, quality: 80 }, { width: 760, quality: 78 }, { width: 900, quality: 76 }]);
// g04 marble floor bath (4000x2252): bottom 462px cropped to remove the phone stamp, 4000x1790; floors spread left, wide.
await emit("g04.jpg", { left: 0, top: 0, width: 4000, height: 1790 }, "bath", [{ width: 700, quality: 80 }, { width: 1050, quality: 76 }, { width: 2000, quality: 72 }]);
// g06 hex floor shower (2252x4000): right and bottom cropped to remove the phone stamp, 2120x3300; floors spread right, tall; 1500 for DPR 2 tablet widths.
await emit("g06.jpg", { left: 0, top: 0, width: 2120, height: 3300 }, "hexshower", [{ width: 600, quality: 80 }, { width: 1064, quality: 76 }, { width: 1500, quality: 72 }]);

// 4. OG image 1200x630 from g04 (graded): crop 3410x1790 centred on the marble-look floor bathroom, resize 1200x630.
const ogCrop = { left: 295, top: 0, width: 3410, height: 1790 };
const og = await sharp(path.join(RAW, "g04.jpg")).extract(ogCrop).resize(1200, 630, { fit: "cover" }).modulate({ saturation: 0.9, brightness: 1.05 }).linear(1.03, -3.84).jpeg({ quality: 80, mozjpeg: true }).toFile(path.join(OUT, "og-1200.jpg"));
console.log("og-1200.jpg", fs.statSync(path.join(OUT, "og-1200.jpg")).size);

// 5. Favicon: celadon square with an ink tile mark and the accent rule.
fs.writeFileSync(path.join(OUT, "favicon.svg"), '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#DAE2D8"/><rect x="8" y="8" width="48" height="48" fill="none" stroke="#13221B" stroke-width="6"/><rect x="8" y="37" width="48" height="6" fill="#A83C2B"/></svg>\n');

// 6. Report and stale file check.
const expected = new Set(["favicon.svg", "og-1200.jpg"]);
for (const r of report) expected.add(path.basename(r.file));
for (const f of fs.readdirSync(OUT)) {
  if (!expected.has(f)) { fs.unlinkSync(path.join(OUT, f)); console.log("removed stale", f); }
}
for (const r of report) console.log("built", r.file, r.width + "w", r.kb + "KB", "from crop", r.crop);
console.log("total image KB", Math.round(report.reduce((a, r) => a + r.kb, 0) + fs.statSync(path.join(OUT, "og-1200.jpg")).size / 1024));
