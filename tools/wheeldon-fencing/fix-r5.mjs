#!/usr/bin/env node
// tools/wheeldon-fencing/fix-r5.mjs
// Critic round 2 fixes (2027-01-02), applied to the page and to build-assets.mjs:
// Design: hero crop is now 3000x2800 from left 1000 top 200 (30 percent area crop), which
//   removes the siding wall and soffit completely, and the same crop serves phone and
//   desktop so no wall shows at any width. Fence crop moves to top 1050. Services header is
//   a two-column row with heading left and intro right, then the list. Compact 2:1 cover
//   now runs 601 to 900 px so the Call button is on the first screen at 699.
// Copy: nav and kicker say Services; lead review opens with an ellipsis and lowercase "he";
//   wood fences "cut to fit"; gates line plain; call line "He comes by".
// Technical: header wraps at 340 px so 320 has no overflow; skip link to #main.
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "../..");
const htmlFile = path.join(ROOT, "looks/wheeldon-fencing/new/index.html");
const buildFile = path.join(ROOT, "tools/wheeldon-fencing/build-assets.mjs");
let s = fs.readFileSync(htmlFile, "utf8");
let b = fs.readFileSync(buildFile, "utf8");
function must(cond, msg) { if (!cond) throw new Error("fix-r5: " + msg); }
function rep(from, to, label) {
  if (s.includes(to)) { console.log("fix-r5: already " + label); return; }
  must(s.includes(from), "missing " + label);
  s = s.replace(from, to);
  console.log("fix-r5: " + label);
}

// ---- Copy ----
rep('<a href="#what">What I build</a>', '<a href="#what">Services</a>', "nav Services");
rep('<p class="kicker">What I build</p>\n      <h2 id="what-h">What Mark builds.</h2>', '<div class="what-head">\n        <p class="kicker">Services</p>\n        <h2 id="what-h">What Mark builds.</h2>\n      </div>', "services heading block");
rep('<p>Wood privacy fences built around the yard, with gates and corners fitted to the run.</p>', '<p>Wood privacy fences built around the yard, with gates and corners cut to fit.</p>', "wood fence line");
rep('<p>Single gates and double gates, built to fit the gap and swing clear.</p>', '<p>Single and double gates, built to fit the opening and swing without dragging.</p>', "gates line");
rep('\u201cHe had demolished, trucked away', '\u201c\u2026he had demolished, trucked away', "review opens with ellipsis");
rep('Tell Mark how big the yard is and what you want fenced. He comes to the yard, looks it over and gives you a quote.', 'Tell Mark how big the yard is and what you want fenced. He comes by, looks it over and gives you a quote.', "call line comes by");

// Wrap the intro paragraph as the second column of the services header.
if (!s.includes('<div class="what-top">')) {
  must(s.includes('      <div class="what-head">\n        <p class="kicker">Services</p>\n        <h2 id="what-h">What Mark builds.</h2>\n      </div>\n      <p class="what-lead">'), "services header wrapper");
  s = s.replace(
    '      <div class="what-head">\n        <p class="kicker">Services</p>\n        <h2 id="what-h">What Mark builds.</h2>\n      </div>\n      <p class="what-lead">',
    '      <div class="what-top">\n      <div class="what-head">\n        <p class="kicker">Services</p>\n        <h2 id="what-h">What Mark builds.</h2>\n      </div>\n      <p class="what-lead">'
  );
  // close the what-top wrapper after the lead paragraph
  s = s.replace(
    'same person from start to finish.</p>\n      <div class="svc-list">',
    'same person from start to finish.</p>\n      </div>\n      <div class="svc-list">'
  );
  console.log("fix-r5: services header two-column wrapper");
} else {
  console.log("fix-r5: already services header wrapper");
}

// ---- CSS: services header ----
rep(
  '.what-lead{margin-top:16px;font-size:clamp(19px,1.6vw,22px);line-height:1.45;color:var(--muted);max-width:46ch}',
  '.what-top{display:grid;gap:14px}\n.what-lead{font-size:clamp(19px,1.6vw,22px);line-height:1.45;color:var(--muted);max-width:46ch}',
  "what-top CSS"
);
rep(
  '  .svc{grid-template-columns:minmax(0,7fr) minmax(0,5fr);column-gap:clamp(24px,4vw,64px);align-items:end}',
  '  .what-top{grid-template-columns:minmax(0,7fr) minmax(0,5fr);column-gap:clamp(24px,4vw,64px);align-items:end}\n  .what-lead{padding-bottom:6px}\n  .svc{grid-template-columns:minmax(0,7fr) minmax(0,5fr);column-gap:clamp(24px,4vw,64px);align-items:end}',
  "what-top desktop CSS"
);

// ---- CSS: tablet cover now 601-900, slightly tighter ----
const oldTablet = '@media (min-width:701px) and (max-width:900px){\n  .hero-media{aspect-ratio:2 / 1}\n  .hero-copy{padding:20px var(--pad) 26px}\n  h1{font-size:clamp(38px,5.6vw,50px);max-width:16ch;margin-top:6px}\n  .hero-lead{margin-top:8px;max-width:46ch}\n  .hero-act{margin-top:14px}\n}';
const newTablet = '@media (min-width:601px) and (max-width:900px){\n  .hero-media{aspect-ratio:2 / 1}\n  .hero-copy{padding:16px var(--pad) 20px}\n  .hero .kicker{padding:5px 9px 4px}\n  h1{font-size:clamp(36px,5.4vw,48px);max-width:16ch;margin-top:6px}\n  .hero-lead{margin-top:8px;max-width:46ch}\n  .hero-act{margin-top:10px}\n}';
if (s.includes(newTablet)) console.log("fix-r5: already compact tablet block");
else { must(s.includes(oldTablet), "tablet CSS block"); s = s.replace(oldTablet, newTablet); console.log("fix-r5: compact cover 601-900"); }

// ---- CSS: 320 wrap ----
rep(
  '@media (max-width:340px){\n  .top-in{gap:6px;padding-left:10px;padding-right:8px}',
  '@media (max-width:340px){\n  .top-in{flex-wrap:wrap;row-gap:2px;gap:6px;padding-left:10px;padding-right:8px}',
  "320 header wrap"
);

// ---- CSS: skip link and base hero object position ----
rep(
  ':focus-visible{outline:3px solid currentColor;outline-offset:3px}',
  ':focus-visible{outline:3px solid currentColor;outline-offset:3px}\n.skip{position:absolute;top:0;left:0;z-index:20;display:inline-flex;align-items:center;min-height:44px;padding:0 16px;background:var(--paper);color:var(--ink);font:600 16px/1 var(--body);text-decoration:underline;transform:translateY(-120%)}\n.skip:focus{transform:none}',
  "skip link CSS"
);
rep(
  '.hero-media img{width:100%;height:100%;object-fit:cover}',
  '.hero-media img{width:100%;height:100%;object-fit:cover;object-position:50% 55%}',
  "base hero object position"
);
rep('<body id="top">\n\n<header class="top">', '<body id="top">\n\n<a class="skip" href="#main">Skip to content</a>\n\n<header class="top">', "skip link HTML");

// ---- Hero candidates: 2880 replaces 3200 ----
rep(
  'hero-desk-2400.webp 2400w, assets/img/hero-desk-3200.webp 3200w',
  'hero-desk-2400.webp 2400w, assets/img/hero-desk-2880.webp 2880w',
  "hero 2880 candidate"
);
rep(
  'sizes="100vw" width="4000" height="3000"',
  'sizes="100vw" width="3000" height="2800"',
  "hero img dimensions"
);

// ---- build-assets: hero crop, widths, phone crop, fence crop ----
function brep(from, to, label) {
  if (b.includes(to)) { console.log("fix-r5: build already " + label); return; }
  must(b.includes(from), "build missing " + label);
  b = b.replace(from, to);
  console.log("fix-r5: build " + label);
}
brep(
  'const heroCrop = { left: 800, top: 375, width: 3200, height: 2625 };',
  'const heroCrop = { left: 1000, top: 200, width: 3000, height: 2800 };',
  "hero desktop crop"
);
brep(
  'for (const [w, q] of [[960, 66], [1440, 62], [1600, 60], [2400, 56], [3200, 54]]) {',
  'for (const [w, q] of [[960, 66], [1440, 62], [1600, 60], [2400, 56], [2880, 54]]) {',
  "hero desktop widths"
);
brep(
  'const heroPhoneCrop = { left: 650, top: 150, width: 3350, height: 2512 };',
  'const heroPhoneCrop = { left: 1000, top: 200, width: 3000, height: 2800 };',
  "hero phone crop"
);
brep(
  'const fenceCrop = { left: 0, top: 800, width: 5712, height: 3213 };',
  'const fenceCrop = { left: 0, top: 1050, width: 5712, height: 3213 };',
  "fence crop"
);
brep(
  '// Desktop crop 3200x2625 from left 800 top 375: throws off the siding wall and roof, 30 percent area crop.',
  '// Desktop and phone crop 3000x2800 from left 1000 top 200: no siding wall, no roof, 30 percent area crop.',
  "hero comment"
);
brep(
  '// Phone and tablet: 4:3 crop from left 650 top 150, 30 percent area crop, shown in a 3:2 CSS band.',
  '// Phone and tablet: same 3000x2800 crop, shown in a 3:2 CSS band on phones and a 2:1 band on tablets.',
  "phone comment"
);

fs.writeFileSync(htmlFile, s);
fs.writeFileSync(buildFile, b);
console.log("fix-r5: done");
