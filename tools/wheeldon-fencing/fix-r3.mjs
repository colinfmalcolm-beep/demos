#!/usr/bin/env node
// tools/wheeldon-fencing/fix-r3.mjs
// Self-review pass 3 (2027-01-02): replace the 700px cap on the square double-gate photo
// with a real 1600w output so all three work photos keep the same full-width rhythm at 699
// while staying above 2x at DPR 2. Also adds the 1600w entry to build-assets.mjs.
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "../..");
const htmlFile = path.join(ROOT, "looks/wheeldon-fencing/new/index.html");
const buildFile = path.join(ROOT, "tools/wheeldon-fencing/build-assets.mjs");
let s = fs.readFileSync(htmlFile, "utf8");
let b = fs.readFileSync(buildFile, "utf8");

// 1. Remove the temporary max-width:700 cap.
const cap = "@media (max-width:700px){\n  .wp-double{width:min(100%,580px);margin-inline:auto}\n}\n";
if (s.includes(cap)) {
  s = s.replace(cap, "");
  console.log("fix-r3: double gate cap removed");
} else if (s.includes(".wp-double{width:min(100%,580px)")) {
  throw new Error("fix-r3: cap present in an unexpected form");
} else {
  console.log("fix-r3: cap already removed");
}

// 2. Add the 1600w srcset entry.
const oldSet = 'srcset="assets/img/work-double-800.webp 800w, assets/img/work-double-1200.webp 1200w"';
const newSet = 'srcset="assets/img/work-double-800.webp 800w, assets/img/work-double-1200.webp 1200w, assets/img/work-double-1600.webp 1600w"';
if (s.includes(oldSet)) {
  s = s.replace(oldSet, newSet);
  console.log("fix-r3: 1600w srcset entry added");
} else if (s.includes(newSet)) {
  console.log("fix-r3: 1600w srcset entry already present");
} else {
  throw new Error("fix-r3: work-double srcset not found");
}

// 3. Make build-assets emit work-double-1600.webp.
const oldLoop = "for (const [w, q] of [[800, 72], [1200, 70]]) {";
const newLoop = "for (const [w, q] of [[800, 72], [1200, 70], [1600, 68]]) {";
if (b.includes(oldLoop)) {
  b = b.replace(oldLoop, newLoop);
  fs.writeFileSync(buildFile, b);
  console.log("fix-r3: build-assets double loop adds 1600w");
} else if (b.includes(newLoop)) {
  console.log("fix-r3: build-assets double loop already has 1600w");
} else {
  throw new Error("fix-r3: double loop not found in build-assets.mjs");
}

fs.writeFileSync(htmlFile, s);
console.log("fix-r3: done");
