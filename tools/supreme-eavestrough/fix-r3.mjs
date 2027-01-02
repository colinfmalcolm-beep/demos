#!/usr/bin/env node
// tools/supreme-eavestrough/fix-r3.mjs
// Round 3: the work pair strip starts at 640px (was 701px). At 699px DPR2 the
// stacked square tile was 636px wide and the 1100px file gave only 1.73x.
// With the strip at 640px the tiles are 260px and 363px wide, both over 2x.
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "../..");
const file = path.join(ROOT, "looks/supreme-eavestrough/new/index.html");
let s = fs.readFileSync(file, "utf8");
const before = s;

s = s.split("(min-width:1340px) 520px, (min-width:701px) 40vw, calc(100vw - 40px)").join("(min-width:1340px) 520px, (min-width:640px) 40vw, calc(100vw - 40px)");
s = s.split("(min-width:1340px) 740px, (min-width:701px) 58vw, calc(100vw - 40px)").join("(min-width:1340px) 740px, (min-width:640px) 58vw, calc(100vw - 40px)");

const pairBlock =
  "  .work-pair{grid-template-columns:minmax(0,5fr) minmax(0,7fr);aspect-ratio:2.36 / 1;align-items:stretch}\n" +
  "  .wp-square,.wp-tall{height:100%}\n" +
  "  .wp-square img,.wp-tall img{width:100%;height:100%;object-fit:cover}\n" +
  "  .wp-square img{object-position:50% 55%}\n" +
  "  .wp-tall img{object-position:50% 50%}\n";
if (s.includes(pairBlock)) {
  s = s.replace(pairBlock, "");
  s = s.replace("@media (min-width:701px){\n", "@media (min-width:640px){\n" + pairBlock + "}\n@media (min-width:701px){\n");
}

if (s === before) { console.log("fix-r3: already applied"); } else { fs.writeFileSync(file, s); console.log("fix-r3 applied"); }
