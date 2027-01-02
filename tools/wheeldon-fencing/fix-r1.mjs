#!/usr/bin/env node
// tools/wheeldon-fencing/fix-r1.mjs
// QA fix pass 1 (2027-01-02): honest 2x coverage.
// 1. Desktop hero uses sizes 1600px so DPR 2 selects hero-desk-3200 at every desktop width.
//    The 16:9 file is cover-cropped in the viewport, so at 1200 and 1024 the visible
//    density is 2.25x and 2.34x only with the 3200 file.
// 2. At 700 px and below the square double-gate photo is capped at 580 px so the 1200w file
//    stays above 2x at DPR 2.
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "../..");
const file = path.join(ROOT, "looks/wheeldon-fencing/new/index.html");
let s = fs.readFileSync(file, "utf8");

const a = 'sizes="100vw" type="image/webp">';
if (s.includes(a)) {
  s = s.replace(a, 'sizes="1600px" type="image/webp">');
  console.log("fix-r1: hero desktop sizes 1600px");
} else if (s.includes('sizes="1600px" type="image/webp">')) {
  console.log("fix-r1: hero desktop sizes already set");
} else {
  throw new Error("fix-r1: hero source tag not found");
}

const marker = "@media (min-width:701px){";
if (!s.includes(".wp-double{width:min(100%,580px)")) {
  if (!s.includes(marker)) throw new Error("fix-r1: 701 media marker not found");
  s = s.replace(marker, "@media (max-width:700px){\n  .wp-double{width:min(100%,580px);margin-inline:auto}\n}\n" + marker);
  console.log("fix-r1: double gate cap added");
} else {
  console.log("fix-r1: double gate cap already present");
}

fs.writeFileSync(file, s);
