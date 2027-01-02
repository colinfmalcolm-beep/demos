#!/usr/bin/env node
// tools/wheeldon-fencing/fix-r6.mjs
// Owner review fixes (2027-01-02). Four faults only, no copy, palette, type or section order change:
// 1. Work double gate loads 1600 or 2400 only (no 800/1200), so DPR 2 gets at least 2.4x at every width.
// 2. Wide work photo is now gps-07 cedar gate and fence (fence is the subject), with 2880 size.
//    Lower-left tile is gps-10 cedar fence behind a deck; gps-02 (lawn/statue) is off the page.
// 3. Hero is type-led on the ink ground: no photo, 100svh centred on desktop, copy clear of any subject.
// 4. Reviews desktop grid closes the empty cedar band: equal columns 901-1299, 7/5 from 1300,
//    quote measure 24ch with a desktop size, tighter right-column margins below 1300.
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "../..");
const htmlFile = path.join(ROOT, "looks/wheeldon-fencing/new/index.html");
const buildFile = path.join(ROOT, "tools/wheeldon-fencing/build-assets.mjs");
let s = fs.readFileSync(htmlFile, "utf8");
let b = fs.readFileSync(buildFile, "utf8");
function rep(from, to, label) {
  if (!s.includes(from)) {
    if (to === "" || s.includes(to)) { console.log("fix-r6: already " + label); return; }
    throw new Error("fix-r6: missing " + label);
  }
  s = s.replace(from, to);
  console.log("fix-r6: " + label);
}
function brep(from, to, label) {
  if (!b.includes(from)) {
    if (to === "" || b.includes(to)) { console.log("fix-r6: build already " + label); return; }
    throw new Error("fix-r6: build missing " + label);
  }
  b = b.replace(from, to);
  console.log("fix-r6: build " + label);
}

// ---- Meta: OG image is now the gps-07 fence crop ----
rep(
  '<meta property="og:image:alt" content="Horizontal cedar privacy fence behind a low deck with planters and two teal chairs, green lawn in front.">',
  '<meta property="og:image:alt" content="New cedar gate and privacy fence with timber posts under a blue sky, with a black metal pool fence at one side.">',
  "OG alt"
);

// ---- Hero CSS: type-led on ink ----
rep(
  '.hero-media{display:block;position:relative}\n.hero-media img{width:100%;height:100%;object-fit:cover;object-position:50% 55%}\n.hero-copy{position:relative;z-index:2}',
  '.hero-copy{position:relative;z-index:2}',
  "base hero media CSS"
);
rep(
  `/* Mobile cover: ink bar, 3:2 photo band, copy on ink */
.top{position:relative;background:var(--ink);padding-bottom:2px}
.top-in{padding-top:10px;padding-bottom:10px}
.brand{font-size:17px;padding:0 12px}
.top-tel{font-size:16px}
.hero-media{aspect-ratio:3 / 2;background:var(--ink-2)}
.hero-copy{padding:22px var(--pad) 28px}
.hero .kicker{display:inline-block;background:var(--ink);color:var(--cedar-light);padding:6px 10px 5px;letter-spacing:.1em}`,
  `/* Mobile cover: type-led on ink, header, then copy */
.top{position:relative;background:var(--ink);padding-bottom:2px}
.top-in{padding-top:10px;padding-bottom:10px}
.brand{font-size:17px;padding:0 12px}
.top-tel{font-size:16px}
.hero-copy{padding:22px var(--pad) 40px}
.hero .kicker{color:var(--cedar-light)}`,
  "mobile cover CSS"
);
rep(
  `@media (min-width:601px) and (max-width:900px){
  .hero-media{aspect-ratio:2 / 1}
  .hero-copy{padding:16px var(--pad) 20px}
  .hero .kicker{padding:5px 9px 4px}
  h1{font-size:clamp(36px,5.4vw,48px);max-width:16ch;margin-top:6px}`,
  `@media (min-width:601px) and (max-width:900px){
  .hero-copy{padding:16px var(--pad) 34px}
  h1{font-size:clamp(36px,5.4vw,48px);max-width:16ch;margin-top:6px}`,
  "tablet cover CSS"
);
rep(
  `  .top::before{content:"";position:absolute;inset:0 0 auto 0;height:120px;background:linear-gradient(180deg,rgba(18,16,13,.62),rgba(18,16,13,0));z-index:-1;pointer-events:none}\n`,
  ``,
  "top gradient CSS"
);
rep(
  `  .hero{display:flex;align-items:flex-end;min-height:100vh;min-height:100svh}
  .hero-media{position:absolute;inset:0;aspect-ratio:auto}
  .hero-media img{position:absolute;inset:0;object-position:50% 55%}
  .hero::after{content:"";position:absolute;inset:0;z-index:1;background:linear-gradient(180deg,rgba(18,16,13,.55) 0%,rgba(18,16,13,0) 24%,rgba(18,16,13,.22) 42%,rgba(18,16,13,.86) 70%,rgba(18,16,13,.95) 100%);pointer-events:none}
  .hero-copy{width:min(100% - (2 * var(--pad)),1280px);margin:0 auto;padding:150px 0 clamp(44px,5.5vh,64px)}`,
  `  .hero{display:flex;align-items:center;min-height:100vh;min-height:100svh}
  .hero-copy{width:min(100% - (2 * var(--pad)),1280px);margin:0 auto;padding:140px 0 64px}`,
  "desktop hero CSS"
);

// ---- Reviews CSS: close the band ----
rep(
  `  .rev-grid{grid-template-columns:minmax(0,7fr) minmax(0,5fr);column-gap:clamp(40px,5vw,84px);align-items:start}
  .rev-main p{max-width:30ch}`,
  `  .rev-grid{grid-template-columns:minmax(0,6fr) minmax(0,6fr);column-gap:clamp(40px,5vw,84px);align-items:start}
  .rev-main p{max-width:24ch;font-size:clamp(27px,2.25vw,33px)}
  .rev-side blockquote{margin-top:18px}
  .g-link{margin-top:10px}`,
  "reviews desktop CSS"
);
const wideCss = `@media (min-width:1300px){
  .rev-grid{grid-template-columns:minmax(0,7fr) minmax(0,5fr)}
  .rev-side blockquote{margin-top:26px}
  .g-link{margin-top:16px}
}
@media (min-width:960px){`;
if (s.includes('@media (min-width:1300px){\n  .rev-grid{grid-template-columns:minmax(0,7fr) minmax(0,5fr)}')) {
  console.log("fix-r6: already reviews wide CSS");
} else {
  rep(`@media (min-width:960px){`, wideCss, "reviews wide CSS");
}

// ---- Hero HTML: drop the photo ----
rep(
  `  <section class="hero" aria-labelledby="h1">
    <div class="hero-media">
      <picture>
        <source media="(min-width:901px)" srcset="assets/img/hero-desk-960.webp 960w, assets/img/hero-desk-1440.webp 1440w, assets/img/hero-desk-1600.webp 1600w, assets/img/hero-desk-2400.webp 2400w, assets/img/hero-desk-2880.webp 2880w" sizes="1600px" type="image/webp">
        <img src="assets/img/hero-phone-800.webp" srcset="assets/img/hero-phone-800.webp 800w, assets/img/hero-phone-1600.webp 1600w, assets/img/hero-phone-2000.webp 2000w" sizes="100vw" width="3000" height="2800" alt="Horizontal cedar privacy fence behind a low deck with planters and two teal chairs, green lawn in front." fetchpriority="high" decoding="async">
      </picture>
    </div>
    <div class="hero-copy">`,
  `  <section class="hero" aria-labelledby="h1">
    <div class="hero-copy">`,
  "hero photo block"
);

// ---- Work mosaic HTML ----
rep(
  `        <figure class="wp wp-fence">
          <picture>
            <source srcset="assets/img/work-fence-800.avif 800w, assets/img/work-fence-1600.avif 1600w, assets/img/work-fence-2560.avif 2560w" sizes="(min-width:1340px) 1280px, calc(100vw - 9vw)" type="image/avif">
            <img src="assets/img/work-fence-1600.webp" srcset="assets/img/work-fence-800.webp 800w, assets/img/work-fence-1600.webp 1600w, assets/img/work-fence-2560.webp 2560w" sizes="(min-width:1340px) 1280px, calc(100vw - 9vw)" width="1600" height="900" alt="Cedar privacy fence running around a green backyard with a young tree and planting beds." loading="lazy" decoding="async">
          </picture>
        </figure>`,
  `        <figure class="wp wp-fence">
          <picture>
            <source srcset="assets/img/work-fence-800.avif 800w, assets/img/work-fence-1600.avif 1600w, assets/img/work-fence-2560.avif 2560w, assets/img/work-fence-2880.avif 2880w" sizes="(min-width:1340px) 1440px, calc(100vw - 9vw)" type="image/avif">
            <img src="assets/img/work-fence-1600.webp" srcset="assets/img/work-fence-800.webp 800w, assets/img/work-fence-1600.webp 1600w, assets/img/work-fence-2560.webp 2560w, assets/img/work-fence-2880.webp 2880w" sizes="(min-width:1340px) 1440px, calc(100vw - 9vw)" width="1600" height="900" alt="New cedar gate and privacy fence with timber posts and a horizontal cap rail under a blue sky." loading="lazy" decoding="async">
          </picture>
        </figure>`,
  "wide work figure"
);
rep(
  `          <figure class="wp wp-gate">
            <picture>
              <source srcset="assets/img/work-gate-800.avif 800w, assets/img/work-gate-1600.avif 1600w" sizes="(min-width:1340px) 747px, (min-width:701px) 58vw, 100vw" type="image/avif">
              <img src="assets/img/work-gate-1600.webp" srcset="assets/img/work-gate-800.webp 800w, assets/img/work-gate-1600.webp 1600w" sizes="(min-width:1340px) 747px, (min-width:701px) 58vw, 100vw" width="1600" height="1200" alt="New cedar gate and privacy fence beside a black metal pool fence under a blue sky." loading="lazy" decoding="async">
            </picture>
          </figure>`,
  `          <figure class="wp wp-gate">
            <picture>
              <source srcset="assets/img/work-gate-800.avif 800w, assets/img/work-gate-1600.avif 1600w" sizes="(min-width:1340px) 747px, (min-width:701px) 58vw, 100vw" type="image/avif">
              <img src="assets/img/work-gate-1600.webp" srcset="assets/img/work-gate-800.webp 800w, assets/img/work-gate-1600.webp 1600w" sizes="(min-width:1340px) 747px, (min-width:701px) 58vw, 100vw" width="3000" height="2000" alt="Cedar privacy fence with timber posts behind a low deck with planters and two teal chairs." loading="lazy" decoding="async">
            </picture>
          </figure>`,
  "lower-left work figure"
);
rep(
  `          <figure class="wp wp-double">
            <img src="assets/img/work-double-800.webp" srcset="assets/img/work-double-800.webp 800w, assets/img/work-double-1200.webp 1200w, assets/img/work-double-1600.webp 1600w" sizes="(min-width:1340px) 533px, (min-width:701px) 42vw, 100vw" width="1200" height="1200" alt="Wood double gate with diagonal bracing set in a wood privacy fence, snow on the ground and blue sky above." loading="lazy" decoding="async">
          </figure>`,
  `          <figure class="wp wp-double">
            <img src="assets/img/work-double-1600.webp" srcset="assets/img/work-double-1600.webp 1600w, assets/img/work-double-2400.webp 2400w" sizes="(min-width:1340px) 1200px, (min-width:701px) 42vw, 100vw" width="1600" height="1600" alt="Wood double gate with diagonal bracing set in a wood privacy fence, snow on the ground and blue sky above." loading="lazy" decoding="async">
          </figure>`,
  "work double figure"
);

// ---- build-assets.mjs ----
brep(
  `// Hero: gps-10, horizontal cedar fence with deck, planters and chairs.
// Desktop and phone crop 3000x2800 from left 1000 top 200: no siding wall, no roof, 30 percent area crop.
const heroCrop = { left: 1000, top: 200, width: 3000, height: 2800 };
for (const [w, q] of [[960, 66], [1440, 62], [1600, 60], [2400, 56], [2880, 54]]) {
  await webp(\`hero-desk-\${w}.webp\`, "gps-10.jpg", heroCrop, w, q);
}
// Phone and tablet: same 3000x2800 crop, shown in a 3:2 CSS band on phones and a 2:1 band on tablets.
const heroPhoneCrop = { left: 1000, top: 200, width: 3000, height: 2800 };
for (const [w, q] of [[800, 70], [1600, 64], [2000, 62]]) {
  await webp(\`hero-phone-\${w}.webp\`, "gps-10.jpg", heroPhoneCrop, w, q);
}

// Work 1: gps-02, cedar privacy fence around a lawn. 16:9 crop, 25 percent area crop.
const fenceCrop = { left: 0, top: 1050, width: 5712, height: 3213 };
for (const [w, q] of [[800, 70], [1600, 58], [2560, 50]]) {
  await webp(\`work-fence-\${w}.webp\`, "gps-02.jpg", fenceCrop, w, q);
}
for (const [w, q] of [[800, 52], [1600, 46], [2560, 44]]) {
  await avif(\`work-fence-\${w}.avif\`, "gps-02.jpg", fenceCrop, w, q);
}

// Work 2: gps-07, cedar gate and fence beside a pool fence. 4:3 crop, 21 percent area crop.
const gateCrop = { left: 600, top: 140, width: 3400, height: 2550 };
for (const [w, q] of [[800, 70], [1600, 62]]) {
  await webp(\`work-gate-\${w}.webp\`, "gps-07.jpg", gateCrop, w, q);
}
for (const [w, q] of [[800, 52], [1600, 46]]) {
  await avif(\`work-gate-\${w}.avif\`, "gps-07.jpg", gateCrop, w, q);
}

// Work 3: gps-01, snow double gate in a wood fence. Square crop, 30 percent area crop.
const doubleCrop = { left: 100, top: 780, width: 2800, height: 2800 };
for (const [w, q] of [[800, 72], [1200, 70], [1600, 68]]) {
  await webp(\`work-double-\${w}.webp\`, "gps-01.jpg", doubleCrop, w, q);
}

// OG image 1200x630 from the graded hero. No text on the photo.
const og = await grade(path.join(RAW, "gps-10.jpg"), { strength: STRENGTH })
  .extract({ left: 0, top: 160, width: 4000, height: 2100 })`,
  `// Hero is type-led on ink: no hero photo files.

// Work 1: gps-07, cedar gate and privacy fence. 16:9 crop, 30 percent area crop.
const fenceCrop = { left: 400, top: 560, width: 3600, height: 2025 };
for (const [w, q] of [[800, 70], [1600, 60], [2560, 52], [2880, 50]]) {
  await webp(\`work-fence-\${w}.webp\`, "gps-07.jpg", fenceCrop, w, q);
}
for (const [w, q] of [[800, 52], [1600, 46], [2560, 42], [2880, 40]]) {
  await avif(\`work-fence-\${w}.avif\`, "gps-07.jpg", fenceCrop, w, q);
}

// Work 2: gps-10, cedar fence behind a low deck with planters. 3:2 crop, wall and roof out, 50 percent area crop.
const gateCrop = { left: 1000, top: 300, width: 3000, height: 2000 };
for (const [w, q] of [[800, 70], [1600, 62]]) {
  await webp(\`work-gate-\${w}.webp\`, "gps-10.jpg", gateCrop, w, q);
}
for (const [w, q] of [[800, 52], [1600, 46]]) {
  await avif(\`work-gate-\${w}.avif\`, "gps-10.jpg", gateCrop, w, q);
}

// Work 3: gps-01, snow double gate in a wood fence. Square crop, 30 percent area crop. No file below 1600.
const doubleCrop = { left: 100, top: 780, width: 2800, height: 2800 };
for (const [w, q] of [[1600, 68], [2400, 62]]) {
  await webp(\`work-double-\${w}.webp\`, "gps-01.jpg", doubleCrop, w, q);
}

// OG image 1200x630 from the gps-07 fence crop. No text on the photo.
const og = await grade(path.join(RAW, "gps-07.jpg"), { strength: STRENGTH })
  .extract({ left: 400, top: 560, width: 3600, height: 1890 })`,
  "build crops and outputs"
);

fs.writeFileSync(htmlFile, s);
fs.writeFileSync(buildFile, b);
console.log("fix-r6: done");
