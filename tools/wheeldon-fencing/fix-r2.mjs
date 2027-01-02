#!/usr/bin/env node
// tools/wheeldon-fencing/fix-r2.mjs
// Self-review pass (2027-01-02) before the independent critics:
// 1. Hero kicker sits in a solid ink plate so it reads over the busy fence boards.
//    Kicker text is shortened to "Fence contractor, Guelph" so it stays on one line on phones;
//    Guelph, Ontario still appears in the title, footer and JSON-LD.
// 2. On the cedar review field, 16px cite lines and the section kicker use paper (#F7F4EE)
//    instead of cedar-light (4.23:1 becomes 6.04:1).
// 3. The main pull quote is a little wider and slightly smaller on desktop (26ch, 31px max)
//    so it sets in fewer lines and the right column is not left beside a tall block.
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "../..");
const file = path.join(ROOT, "looks/wheeldon-fencing/new/index.html");
let s = fs.readFileSync(file, "utf8");

// 1. Kicker text.
const kick = '<p class="kicker">Fence contractor, Guelph, Ontario</p>';
if (s.includes(kick)) {
  s = s.replace(kick, '<p class="kicker">Fence contractor, Guelph</p>');
  console.log("fix-r2: kicker shortened");
} else if (s.includes('<p class="kicker">Fence contractor, Guelph</p>')) {
  console.log("fix-r2: kicker already short");
} else {
  throw new Error("fix-r2: hero kicker not found");
}

// 2. Hero kicker plate and gradient.
if (!s.includes(".hero .kicker{display:inline-block")) {
  s = s.replace(
    ".hero .kicker{color:var(--cedar-light)}",
    ".hero .kicker{display:inline-block;background:var(--ink);color:var(--cedar-light);padding:6px 10px 5px;letter-spacing:.1em}"
  );
  s = s.replace(
    "background:linear-gradient(180deg,rgba(18,16,13,.5) 0%,rgba(18,16,13,0) 24%,rgba(18,16,13,0) 44%,rgba(18,16,13,.82) 80%,rgba(18,16,13,.94) 100%)",
    "background:linear-gradient(180deg,rgba(18,16,13,.55) 0%,rgba(18,16,13,0) 24%,rgba(18,16,13,.22) 42%,rgba(18,16,13,.86) 70%,rgba(18,16,13,.95) 100%)"
  );
  console.log("fix-r2: kicker plate and hero gradient set");
} else {
  console.log("fix-r2: kicker plate already present");
}

// 3. Review field contrast.
if (!s.includes(".rev-kicker{color:var(--paper)}")) {
  s = s.replace(".rev-kicker{color:var(--cedar-light)}", ".rev-kicker{color:var(--paper)}");
  s = s.replace(".rev-main cite{display:block;font-style:normal;font-weight:400;font-size:16px;color:var(--cedar-light);margin-top:2px}", ".rev-main cite{display:block;font-style:normal;font-weight:400;font-size:16px;color:var(--paper);margin-top:2px}");
  s = s.replace(".rev-side blockquote cite{display:block;font-style:normal;font-weight:400;font-size:16px;color:var(--cedar-light);margin-top:2px}", ".rev-side blockquote cite{display:block;font-style:normal;font-weight:400;font-size:16px;color:var(--paper);margin-top:2px}");
  console.log("fix-r2: cedar review cites use paper");
} else {
  console.log("fix-r2: cedar review cites already fixed");
}

// 4. Main quote measure and size.
s = s.replace(".rev-main p{font:600 clamp(23px,2.25vw,33px)/1.34 var(--body);letter-spacing:-.006em;max-width:24ch}", ".rev-main p{font:600 clamp(23px,2.2vw,31px)/1.36 var(--body);letter-spacing:-.006em;max-width:27ch}");
s = s.replace(".rev-main p{max-width:22ch}", ".rev-main p{max-width:26ch}");

fs.writeFileSync(file, s);
console.log("fix-r2: done");
