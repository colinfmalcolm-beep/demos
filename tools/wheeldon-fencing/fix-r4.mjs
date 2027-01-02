#!/usr/bin/env node
// tools/wheeldon-fencing/fix-r4.mjs
// Critic round 1 fixes (2027-01-02), applied to the page and to build-assets.mjs:
// Design: hero recropped away from the siding wall and roof onto the fence, chairs and deck
//   (desktop tall crop, 30 percent area crop; phone crop 30 percent); work fence crop
//   moved 350 px down; gate crop moved right onto the cedar gate; services become a full-width
//   editorial list with display-size names; reviews get a display "Reviews." h2 and a wider,
//   trimmed quote with typographic marks; h1 larger and tighter; tablet cover 2:1 so the Call
//   button is on the first screen at 768; nav shows from 960; mobile footer drops Back to top.
// Copy: hero lead "done by", services intro no longer says all work is done by Mark, wood fence
//   line rewritten, chain link honest as replacement, first review trimmed, "The work",
//   quote line "comes to the yard".
// Technical: Google link hover stays paper (6.04:1); id="top" moves to body; header fits 320;
//   hero-desk-1600 candidate keeps desktop 1x light; Arial removed from fallback stacks;
//   internal build comment stripped to one line.
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "../..");
const htmlFile = path.join(ROOT, "looks/wheeldon-fencing/new/index.html");
const buildFile = path.join(ROOT, "tools/wheeldon-fencing/build-assets.mjs");
let s = fs.readFileSync(htmlFile, "utf8");
let b = fs.readFileSync(buildFile, "utf8");
function must(cond, msg) { if (!cond) throw new Error("fix-r4: " + msg); }
function rep(from, to, label) {
  if (s.includes(to)) { console.log("fix-r4: already " + label); return; }
  must(s.includes(from), "missing " + label);
  s = s.replace(from, to);
  console.log("fix-r4: " + label);
}

// ---- HTML head: strip internal build comment ----
s = s.replace(/^<!doctype html>\n<!--[\s\S]*?-->\n<html/, '<!doctype html>\n<!-- Wheeldon Fencing, Guelph, Ontario. One-page demo. -->\n<html');

// ---- Fonts: no Arial anywhere ----
s = s.replaceAll('"Trebuchet MS",Arial,sans-serif', '"Trebuchet MS",system-ui,sans-serif');

// ---- Body id top, main id main ----
s = s.replace(/<body>\n\n<header class="top">/, '<body id="top">\n\n<header class="top">');
s = s.replace('<main id="top">', '<main id="main">');

// ---- Hero image candidates ----
rep(
  'srcset="assets/img/hero-desk-960.webp 960w, assets/img/hero-desk-1440.webp 1440w, assets/img/hero-desk-2400.webp 2400w, assets/img/hero-desk-3200.webp 3200w"',
  'srcset="assets/img/hero-desk-960.webp 960w, assets/img/hero-desk-1440.webp 1440w, assets/img/hero-desk-1600.webp 1600w, assets/img/hero-desk-2400.webp 2400w, assets/img/hero-desk-3200.webp 3200w"',
  "hero desktop 1600w candidate"
);

// ---- Hero copy ----
rep(
  '<p class="hero-lead">Wood privacy fences, custom gates and fence replacement, built by Mark Wheeldon.</p>',
  '<p class="hero-lead">Wood privacy fences, custom gates and fence replacement, done by Mark Wheeldon.</p>',
  "hero lead done by"
);

// ---- Services section: editorial list ----
const whatRe = /  <section class="what" id="what" aria-labelledby="what-h">[\s\S]*?<\/section>/;
const whatNew = `  <section class="what" id="what" aria-labelledby="what-h">
    <div class="wrap">
      <p class="kicker">What I build</p>
      <h2 id="what-h">What Mark builds.</h2>
      <p class="what-lead">Mark gives the quote and does the work, so you deal with the same person from start to finish.</p>
      <div class="svc-list">
        <div class="svc"><h3>Wood fences.</h3><p>Wood privacy fences built around the yard, with gates and corners fitted to the run.</p></div>
        <div class="svc"><h3>Gates.</h3><p>Single gates and double gates, built to fit the gap and swing clear.</p></div>
        <div class="svc"><h3>Fence replacement.</h3><p>The old fence comes down and gets hauled away, then a new one goes up in its place.</p></div>
        <div class="svc"><h3>Chain link replacement.</h3><p>Old chain link fencing removed and replaced.</p></div>
      </div>
    </div>
  </section>`;
if (s.includes('<div class="svc-list">')) console.log("fix-r4: services already editorial");
else { must(whatRe.test(s), "services section"); s = s.replace(whatRe, whatNew); console.log("fix-r4: services editorial list"); }

// ---- Work kicker ----
rep('<p class="kicker">Recent work</p>', '<p class="kicker">The work</p>', "work kicker");

// ---- Reviews section ----
const revRe = /  <section class="reviews" id="reviews" aria-labelledby="rev-h">[\s\S]*?<\/section>/;
const gurl = "https://www.google.com/maps/place/Wheeldon+Fencing/@43.5340874,-80.2402051,12z/data=!4m6!3m5!1s0x6a501da05fbaebd5:0xe4de6c126413f9bd!8m2!3d43.5340874!4d-80.240205!16s%2Fg%2F11thggy557";
const revNew = `  <section class="reviews" id="reviews" aria-labelledby="rev-h">
    <div class="wrap">
      <h2 class="rev-h" id="rev-h">Reviews.</h2>
      <div class="rev-grid">
        <div class="rev-main">
          <blockquote cite="${gurl}">
            <p>\u201cHe had demolished, trucked away and rebuilt a beautiful, private and sturdy fence for us on three sides of our rear yard within 2 weeks time\u2026 he crafted an amazing custom gate.\u201d</p>
            <footer>Kerry and Mike, Guelph<cite>Google review</cite></footer>
          </blockquote>
        </div>
        <div class="rev-side">
          <p class="score">5.0</p>
          <p class="score-line">from 45 Google reviews</p>
          <blockquote>
            <p>\u201cMark was professional, reliable, hardworking, and paid great attention to detail. I would absolutely recommend him to anyone looking to have a fence built.\u201d</p>
            <footer>Shelly Lawler<cite>Google review</cite></footer>
          </blockquote>
          <a class="g-link" href="${gurl}" target="_blank" rel="noopener">Wheeldon Fencing on Google</a>
        </div>
      </div>
    </div>
  </section>`;
if (s.includes('<h2 class="rev-h" id="rev-h">Reviews.</h2>')) console.log("fix-r4: reviews already rebuilt");
else { must(revRe.test(s), "reviews section"); s = s.replace(revRe, revNew); console.log("fix-r4: reviews rebuilt"); }

// ---- Call line ----
rep(
  'Tell Mark how big the yard is and what you want fenced. He comes out to look and gives you a quote.',
  'Tell Mark how big the yard is and what you want fenced. He comes to the yard, looks it over and gives you a quote.',
  "call line"
);

// ---- CSS ----
rep(
  '.what-grid{display:grid;gap:36px}\n.what .kicker{color:var(--cedar)}\n.what h2{font-size:clamp(40px,5.2vw,74px);line-height:.94;margin-top:12px;max-width:12ch}\n.what-lead{margin-top:16px;font-size:clamp(19px,1.6vw,22px);line-height:1.45;color:var(--muted);max-width:34ch}\n.svc-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:30px}\n.svc h3{font-size:clamp(27px,2.7vw,38px);line-height:1;letter-spacing:-.01em}\n.svc p{margin-top:8px;font-size:18px;line-height:1.5;color:var(--muted);max-width:40ch}',
  '.what .kicker{color:var(--cedar)}\n.what h2{font-size:clamp(40px,5.4vw,80px);line-height:.94;letter-spacing:-.03em;margin-top:12px;max-width:12ch}\n.what-lead{margin-top:16px;font-size:clamp(19px,1.6vw,22px);line-height:1.45;color:var(--muted);max-width:46ch}\n.svc-list{margin-top:clamp(30px,4vw,56px);display:grid}\n.svc{display:grid;gap:8px;padding:clamp(20px,2.4vw,32px) 0}\n.svc h3{font-size:clamp(34px,4.5vw,64px);line-height:.96;letter-spacing:-.025em}\n.svc p{font-size:18px;line-height:1.5;color:var(--muted);max-width:42ch}',
  "services CSS"
);
rep(
  '  .what-grid{grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:clamp(36px,5vw,88px);align-items:start}\n',
  '  .svc{grid-template-columns:minmax(0,7fr) minmax(0,5fr);column-gap:clamp(24px,4vw,64px);align-items:end}\n  .svc p{padding-bottom:6px}\n',
  "services desktop CSS"
);
rep(
  '.reviews{background:var(--cedar);color:var(--white);padding:clamp(68px,8vw,112px) 0}\n.rev-grid{display:grid;gap:34px}\n.rev-kicker{color:var(--paper)}\n.rev-main p{font:600 clamp(23px,2.2vw,31px)/1.36 var(--body);letter-spacing:-.006em;max-width:27ch}',
  '.reviews{background:var(--cedar);color:var(--white);padding:clamp(68px,8vw,112px) 0}\n.rev-h{font-size:clamp(42px,5.6vw,80px);line-height:.94;letter-spacing:-.03em;color:var(--paper)}\n.rev-grid{display:grid;gap:34px;margin-top:clamp(24px,3vw,40px)}\n.rev-main p{font:600 clamp(22px,2.15vw,32px)/1.32 var(--body);letter-spacing:-.006em;max-width:29ch}',
  "reviews CSS"
);
rep('.g-link:hover{color:var(--ink)}', '.g-link:hover{color:var(--paper);text-decoration-thickness:3px}', "google link hover");
rep('  .rev-main p{max-width:26ch}', '  .rev-main p{max-width:30ch}', "desktop quote measure");
rep(
  '  h1{font-size:clamp(54px,6.6vw,100px);line-height:.93;margin-top:14px;max-width:12ch}',
  '  h1{font-size:clamp(58px,8vw,118px);line-height:.9;letter-spacing:-.035em;margin-top:14px;max-width:12ch}',
  "desktop h1"
);
rep(
  '  .hero-media img{position:absolute;inset:0;object-position:50% 48%}',
  '  .hero-media img{position:absolute;inset:0;object-position:50% 55%}',
  "desktop hero object position"
);
rep(
  '@media (min-width:901px){\n',
  '@media (min-width:701px) and (max-width:900px){\n  .hero-media{aspect-ratio:2 / 1}\n  .hero-copy{padding:20px var(--pad) 26px}\n  h1{font-size:clamp(38px,5.6vw,50px);max-width:16ch;margin-top:6px}\n  .hero-lead{margin-top:8px;max-width:46ch}\n  .hero-act{margin-top:14px}\n}\n@media (min-width:901px){\n',
  "tablet cover CSS"
);
rep('@media (min-width:1000px){\n  .nav{display:flex}', '@media (min-width:960px){\n  .nav{display:flex}', "nav breakpoint");
rep(
  '@media (max-width:420px){\n  .brand{font-size:16px;padding:0 10px}\n  .top-tel{font-size:16px}\n  .top-in{gap:6px 12px}',
  '@media (max-width:420px){\n  .brand{font-size:16px;padding:0 10px}\n  .top-tel{font-size:16px}\n  .top-in{gap:6px 12px}\n  .totop{display:none}',
  "mobile footer"
);
rep(
  '@media (prefers-reduced-motion:reduce){',
  '@media (max-width:340px){\n  .top-in{gap:6px;padding-left:10px;padding-right:8px}\n  .brand{letter-spacing:0;padding:0 8px}\n  .top-tel{padding:0}\n}\n@media (prefers-reduced-motion:reduce){',
  "320 header"
);

// Work heading tracking.
s = s.replace('.work h2{font-size:clamp(42px,5.6vw,80px);line-height:.94;margin-top:10px}', '.work h2{font-size:clamp(42px,5.6vw,80px);line-height:.94;letter-spacing:-.03em;margin-top:10px}');

// ---- build-assets.mjs: crops and extra hero candidate ----
function brep(from, to, label) {
  if (b.includes(to)) { console.log("fix-r4: build already " + label); return; }
  must(b.includes(from), "build missing " + label);
  b = b.replace(from, to);
  console.log("fix-r4: build " + label);
}
brep(
  'const heroCrop = { left: 0, top: 100, width: 4000, height: 2250 };',
  'const heroCrop = { left: 800, top: 375, width: 3200, height: 2625 };',
  "hero desktop crop"
);
brep(
  'for (const [w, q] of [[960, 70], [1440, 70], [2400, 68], [3200, 66]]) {',
  'for (const [w, q] of [[960, 66], [1440, 62], [1600, 60], [2400, 56], [3200, 54]]) {',
  "hero desktop widths"
);
brep(
  'const heroPhoneCrop = { left: 0, top: 0, width: 4000, height: 3000 };',
  'const heroPhoneCrop = { left: 650, top: 150, width: 3350, height: 2512 };',
  "hero phone crop"
);
brep(
  'const fenceCrop = { left: 0, top: 450, width: 5712, height: 3213 };',
  'const fenceCrop = { left: 0, top: 800, width: 5712, height: 3213 };',
  "fence crop"
);
brep(
  'const gateCrop = { left: 150, top: 150, width: 3600, height: 2700 };',
  'const gateCrop = { left: 600, top: 140, width: 3400, height: 2550 };',
  "gate crop"
);
brep(
  '// Desktop 16:9 crop, 25 percent area crop, 4000x2250 from top 100.',
  '// Desktop crop 3200x2625 from left 800 top 375: throws off the siding wall and roof, 30 percent area crop.',
  "hero comment"
);
brep(
  '// Phone and tablet: full 4:3 frame, no crop, shown in a 3:2 CSS band.',
  '// Phone and tablet: 4:3 crop from left 650 top 150, 30 percent area crop, shown in a 3:2 CSS band.',
  "phone comment"
);

fs.writeFileSync(htmlFile, s);
fs.writeFileSync(buildFile, b);
console.log("fix-r4: done");
