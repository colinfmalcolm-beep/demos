// Build the web image set for Bawadi KHM Construction.
// One grade for every photo (starters/photo-grade.mjs), strength 0.8.
// Never upscales: every output width is <= its crop width.
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import { grade } from "../../starters/photo-grade.mjs";

const RAW = "raw";
const OUT = "new/assets/img";
const STRENGTH = 0.8;
fs.mkdirSync(OUT, { recursive: true });

const report = [];

async function cropGrade(src, crop, widths, name, quality = 80, qOverrides = {}) {
  const meta = await sharp(path.join(RAW, src)).metadata();
  const c = {
    left: crop.left ?? 0,
    top: crop.top ?? 0,
    width: crop.width ?? meta.width - (crop.left ?? 0),
    height: crop.height ?? meta.height - (crop.top ?? 0),
  };
  if (c.left < 0 || c.top < 0 || c.left + c.width > meta.width || c.top + c.height > meta.height) {
    throw new Error(`crop out of bounds for ${src}`);
  }
  for (const w of widths) {
    if (w > c.width) throw new Error(`width ${w} > crop ${c.width} for ${name} (upscale refused)`);
    const out = path.join(OUT, `${name}-${w}.webp`);
    const cropped = await sharp(path.join(RAW, src)).extract(c).toBuffer();
    await grade(cropped, { strength: STRENGTH })
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: qOverrides[w] || quality })
      .toFile(out);
    const om = await sharp(out).metadata();
    report.push({ file: out, src, crop: c, width: om.width, height: om.height, kb: Math.round(fs.statSync(out).size / 1024) });
  }
}

// Hero, desktop: landscape 3024x2000 band from the portrait porch photo, keeps balcony, porch, interlock, lawn.
await cropGrade("photo-10.jpg", { left: 0, top: 600, width: 3024, height: 2000 }, [2880, 1440, 960, 720], "hero-desk", 68, { 2880: 52 });

// Hero, phone: full 3:4 portrait frame, porch + interlock whole.
await cropGrade("photo-10.jpg", { left: 0, top: 0, width: 3024, height: 4032 }, [1600, 1200, 800], "hero-phone", 70);

// Work: interlock patio (30% area crop, source 3024x4032)
// cropPercent 30 -> linear 0.8367 -> 2530x3373, top 650 removes the clutter strip
{
  const fw = 3024, fh = 4032;
  const cw = Math.round(fw * Math.sqrt(0.70));
  const ch = Math.round(fh * Math.sqrt(0.70));
  const left = Math.round((fw - cw) * 0.5);
  const top = 650;
  await cropGrade("photo-08.jpg", { left, top, width: cw, height: ch }, [1500, 1240, 900, 640], "work-patio", 64);
}

// Work: cedar fence (25% area crop, focus right on fence panels)
{
  const fw = 3024, fh = 4032;
  const cw = Math.round(fw * Math.sqrt(0.75));
  const ch = Math.round(fh * Math.sqrt(0.75));
  const left = fw - cw;
  const top = Math.round((fh - ch) * 0.5);
  await cropGrade("photo-03.jpg", { left, top, width: cw, height: ch }, [1500, 1200, 800, 560], "work-fence", 72);
}

// Work: curved staircase. Remove the black bars (source 1320x2868), then 25% area crop.
{
  const cw0 = 1320, ch0 = 2400, top0 = 240; // content box after bars
  const cw = Math.round(cw0 * Math.sqrt(0.75));
  const ch = Math.round(ch0 * Math.sqrt(0.75));
  const left = Math.round((cw0 - cw) * 0.5);
  const top = top0 + Math.round((ch0 - ch) * 0.35);
  await cropGrade("photo-01.jpg", { left, top, width: cw, height: ch }, [1100, 1000, 660, 480], "work-stairs", 82);
}

// OG / social image 1200x630 from the hero band, graded, no upscale.
{
  const band = { left: 0, top: 760, width: 3024, height: 2000 };
  const out = path.join(OUT, "og-1200.jpg");
  const bandBuf = await sharp(path.join(RAW, "photo-10.jpg")).extract(band).toBuffer();
  await grade(bandBuf, { strength: STRENGTH })
    .resize({ width: 1200, height: 630, fit: "cover", position: "attention" })
    .jpeg({ quality: 80, mozjpeg: true })
    .toFile(out);
  report.push({ file: out, width: 1200, height: 630, kb: Math.round(fs.statSync(out).size / 1024) });
}

fs.writeFileSync("raw/image-report.json", JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 1));
