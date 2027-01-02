#!/usr/bin/env node
// tools/supreme-eavestrough/prepare.mjs
// Downloads the four used Supreme Eavestrough & Exteriors listing photos (full
// size, =s0) into looks/supreme-eavestrough/raw/, the three self-hosted Latin
// font files and their licences into looks/supreme-eavestrough/new/assets/fonts/.
// Run by GitHub Actions before the image build.
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "../..");
const RAW = path.join(ROOT, "looks/supreme-eavestrough/raw");
const FONTS = path.join(ROOT, "looks/supreme-eavestrough/new/assets/fonts");
const IMG = path.join(ROOT, "looks/supreme-eavestrough/new/assets/img");
fs.mkdirSync(RAW, { recursive: true });
fs.mkdirSync(FONTS, { recursive: true });
fs.mkdirSync(IMG, { recursive: true });

const PHOTOS = [
  ["gps-01.jpg", "https://lh3.googleusercontent.com/grass-cs/AL4_8Wg0G8GNDuLeYT71r9MNHtBOZTt7cXYbavfj_eD8dPJbvmazBT8VpPoeZ_p41Ci3R17uwgA9CbE6LDB5aVteW_SM416Xx9IkGPD7xHsjV-IRgndIPL1QcXHJD5JT1vvvh_rHVAJ9nQ"],
  ["gps-02.jpg", "https://lh3.googleusercontent.com/grass-cs/AL4_8Wj3o-Etf7MCRV3z3gkKoFyPF1yDThHXLPYFjVwtORDURekBskbs-CBGcEH4F3kf6orhe-Dl_zdxqRE8H7G9RwsnepnDG4kRrQ1d5zX2xTs58XHXFABx_9CqJXq3uhVeVZtXfDZ_"],
  ["gps-05.jpg", "https://lh3.googleusercontent.com/grass-cs/AL4_8WhbLK11_PgGtnb_Ge0ir_YQAuuruW_17udf2WhUCDRpFWRtld_aLQjO9AZYoaasd4f1oZsyzjzjgHdSyJcYi3L6GlYs1vkGcXbKLyEvizOsnxLaDhRKxH0D3gfBfIMbhNFipLRt0i7gdsby"],
  ["gps-07.jpg", "https://lh3.googleusercontent.com/grass-cs/AL4_8WhahRVwZVtVh4ovSZXfmjaWJSzsMFPmN23UwTSLhw4dKyUqlSCYsaV7o7xMDqKXttpAW7pgwQ-jntqqNejy_yW8fNoE2niOfKPktjgAHCMxC-XWVUsew1NlF2OTeP9DzqRYjdgJ"],
];

const FILES = [
  ["https://fonts.gstatic.com/s/bricolagegrotesque/v10/3y9H6as8bTXq_nANBjzKo3IeZx8z6up5BeSl9D4dj_x9PpZBMnuECoAsyJBOm_OJ2iCwA1Xp.woff2", path.join(FONTS, "bricolage-grotesque-800-latin.woff2"), 10000],
  ["https://fonts.gstatic.com/s/barlow/v13/7cHpv4kjgoGqM7E_DMs5.woff2", path.join(FONTS, "barlow-400-latin.woff2"), 8000],
  ["https://fonts.gstatic.com/s/barlow/v13/7cHqv4kjgoGqM7E30-8s51os.woff2", path.join(FONTS, "barlow-600-latin.woff2"), 8000],
  ["https://raw.githubusercontent.com/google/fonts/main/ofl/bricolagegrotesque/OFL.txt", path.join(FONTS, "OFL-BricolageGrotesque.txt"), 2000],
  ["https://raw.githubusercontent.com/google/fonts/main/ofl/barlow/OFL.txt", path.join(FONTS, "OFL-Barlow.txt"), 2000],
];

for (const [name, base] of PHOTOS) {
  const out = path.join(RAW, name);
  if (fs.existsSync(out) && fs.statSync(out).size > 500000) { console.log("raw present", name); continue; }
  const res = await fetch(base + "=s0", { headers: { "user-agent": "Mozilla/5.0 supreme-eavestrough-assets" } });
  if (!res.ok) throw new Error("photo fetch failed " + res.status + " " + name);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 100000) throw new Error("photo too small " + name + " " + buf.length);
  fs.writeFileSync(out, buf);
  console.log("raw", name, buf.length);
}

for (const [url, out, min] of FILES) {
  const res = await fetch(url, { headers: { "user-agent": "Mozilla/5.0 supreme-eavestrough-assets" } });
  if (!res.ok) throw new Error("file fetch failed " + res.status + " " + url);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < min) throw new Error("file too small " + out + " " + buf.length);
  fs.writeFileSync(out, buf);
  console.log("file", path.relative(ROOT, out), buf.length);
}
