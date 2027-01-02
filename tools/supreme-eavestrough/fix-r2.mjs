#!/usr/bin/env node
// tools/supreme-eavestrough/fix-r2.mjs
// Round 2 fixes: work pair becomes an equal-height strip (no empty sand under
// the square tile), gps-01 recropped to drop the cut window, wider review measure.
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "../..");
const file = path.join(ROOT, "looks/supreme-eavestrough/new/index.html");
let s = fs.readFileSync(file, "utf8");
const before = s;

s = s.replace("gps-01 (work-square 1:1 crop 1220x1220 left 580 top 60)", "gps-01 (work-square 1:1 crop 1100x1100 left 700 top 100)");
s = s.replace("work-square-800.avif 800w, assets/img/work-square-1200.avif 1200w", "work-square-800.avif 800w, assets/img/work-square-1100.avif 1100w");
s = s.replace("work-square-800.webp 800w, assets/img/work-square-1200.webp 1200w", "work-square-800.webp 800w, assets/img/work-square-1100.webp 1100w");
if (!s.includes("aspect-ratio:2.36 / 1")) {
  s = s.replace(
    "  .work-pair{grid-template-columns:minmax(0,5fr) minmax(0,7fr)}\n",
    "  .work-pair{grid-template-columns:minmax(0,5fr) minmax(0,7fr);aspect-ratio:2.36 / 1;align-items:stretch}\n  .wp-square,.wp-tall{height:100%}\n  .wp-square img,.wp-tall img{width:100%;height:100%;object-fit:cover}\n  .wp-square img{object-position:50% 55%}\n  .wp-tall img{object-position:50% 50%}\n"
  );
}
s = s.replace(".rev-main blockquote p{max-width:24ch}", ".rev-main blockquote p{max-width:26ch}");

if (s === before) { console.log("fix-r2: already applied"); } else { fs.writeFileSync(file, s); console.log("fix-r2 applied"); }
