// Round 4 owner-requested fixes: two full width work photos (soffit photo dropped), balanced reviews with the Google link under the block, siding line as a full sentence. Applied once on main by the cd-roofing-assets workflow.
import fs from "node:fs";
const PATCHES = {
  "looks/cd-roofing/new/index.html": [
    [
      ".wp-roof{grid-column:1 / -1;aspect-ratio:16 / 9}\n.wp-soffit{grid-column:1 / 6;aspect-ratio:4 / 5;align-self:end}\n.wp-house{grid-column:6 / 13;aspect-ratio:16 / 10;align-self:end}",
      ".wp-roof{grid-column:1 / -1;aspect-ratio:16 / 9}\n.wp-house{grid-column:1 / -1;aspect-ratio:16 / 10}",
    ],
    [
      [
    ".rev-grid{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:clamp(36px,6vw,100px)}\n.reviews .kicker{color:var(--muted)}\nblockquote p{font:500 clamp(24px,2.1vw,28px)/1.42 var(--body);letter-spacing:-.004em;margin-top:20px}\nblockquote footer{margin-top:18px;font:600 16px/1.45 var(--body)}\nblockquote cite{font-style:normal;font-weight:500;color:var(--muted)}\n.rev-side{display:grid;align-content:start;gap:clamp(30px,3.4vw,44px);paddi",
    "ng-top:clamp(0px,4.4vw,56px)}\n.rev-side blockquote p{font:400 clamp(19px,1.5vw,21px)/1.55 var(--body);margin-top:0}\n.rev-side blockquote footer{margin-top:12px}\n.g-link{display:inline-flex;align-items:center;min-height:44px;font:600 18px/1.3 var(--body);color:var(--ink);text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:4px}",
   ].join(""),
      [
    ".rev-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:clamp(36px,4.5vw,72px);row-gap:clamp(26px,2.6vw,38px)}\n.rev-grid .kicker{grid-column:1 / -1;color:var(--muted)}\nblockquote p{font:500 clamp(20px,1.5vw,22px)/1.46 var(--body);letter-spacing:-.003em}\nblockquote footer{margin-top:16px;font:600 16px/1.45 var(--body)}\nblockquote cite{font-style:normal;font-weight:500;color:var(--muted)}\n.rev-side p{font:400 19px/1.55 v",
    "ar(--body)}\n.g-link{grid-column:1 / -1;justify-self:start;display:inline-flex;align-items:center;min-height:44px;font:600 18px/1.3 var(--body);color:var(--ink);text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:4px}",
   ].join(""),
    ],
    [
      "  .rev-grid{gap:40px}\n  .rev-side{padding-top:0}\n",
      "  .rev-grid{row-gap:30px}\n",
    ],
    [
      "  .wp-roof,.wp-soffit,.wp-house{grid-column:1 / -1}\n  .wp-roof{aspect-ratio:16 / 9}\n  .wp-soffit{aspect-ratio:4 / 5}\n  .wp-house{aspect-ratio:16 / 10}",
      "  .wp-roof,.wp-house{grid-column:1 / -1}\n  .wp-roof{aspect-ratio:16 / 9}\n  .wp-house{aspect-ratio:16 / 10}",
    ],
    [
      "<li><h3>Siding.</h3><p>House wrap on the walls first.</p></li>",
      "<li><h3>Siding.</h3><p>New siding, with house wrap on the walls first.</p></li>",
    ],
    [
      [
    "        <figure class=\"wp wp-soffit\">\n          <picture>\n            <img src=\"assets/img/work-soffit-640.webp\" srcset=\"assets/img/work-soffit-420.webp 420w, assets/img/work-soffit-640.webp 640w, assets/img/work-soffit-900.webp 900w, assets/img/work-soffit-1200.webp 1200w, assets/img/work-soffit-1400.webp 1400w\" sizes=\"(min-width:1440px) 524px, (min-width:701px) 41vw, 100vw\" width=\"640\" height=\"800\" alt=\"Dark soffit panels under an eave, with th",
    "e white fascia board and red brick wall below.\" loading=\"lazy\" decoding=\"async\">\n          </picture>\n          <figcaption>Soffit</figcaption>\n        </figure>\n",
   ].join(""),
      "",
    ],
    [
      [
    "            <source srcset=\"assets/img/work-house-480.avif 480w, assets/img/work-house-640.avif 640w, assets/img/work-house-900.avif 900w, assets/img/work-house-1400.avif 1400w, assets/img/work-house-1600.avif 1600w\" sizes=\"(min-width:1440px) 737px, (min-width:701px) 57vw, 100vw\" type=\"image/avif\">\n            <img src=\"assets/img/work-house-900-w.webp\" srcset=\"assets/img/work-house-480-w.webp 480w, assets/img/work-house-640-w.webp 640w, assets/i",
    "mg/work-house-900-w.webp 900w, assets/img/work-house-1200-w.webp 1200w, assets/img/work-house-1600-w.webp 1600w\" sizes=\"(min-width:1440px) 737px, (min-width:701px) 57vw, 100vw\" width=\"900\" height=\"563\" ",
   ].join(""),
      [
    "            <source srcset=\"assets/img/work-house-480.avif 480w, assets/img/work-house-640.avif 640w, assets/img/work-house-900.avif 900w, assets/img/work-house-1400.avif 1400w, assets/img/work-house-1600.avif 1600w, assets/img/work-house-2560.avif 2560w\" sizes=\"(min-width:1440px) 1280px, calc(100vw - 9vw)\" type=\"image/avif\">\n            <img src=\"assets/img/work-house-900-w.webp\" srcset=\"assets/img/work-house-480-w.webp 480w, assets/img/work-hou",
    "se-640-w.webp 640w, assets/img/work-house-900-w.webp 900w, assets/img/work-house-1200-w.webp 1200w, assets/img/work-house-1600-w.webp 1600w\" sizes=\"(min-width:1440px) 1280px, calc(100vw - 9vw)\" width=\"900\" height=\"563\" ",
   ].join(""),
    ],
    [
      "      <div class=\"rev-main\">\n        <h2 class=\"kicker\" id=\"rev-h\">Reviews</h2>\n        <blockquote>\n          <p>\"C&amp;D completed two roofs for us",
      "      <h2 class=\"kicker\" id=\"rev-h\">Reviews</h2>\n      <blockquote class=\"rev-main\">\n          <p>\"C&amp;D completed two roofs for us",
    ],
    [
      "          <footer>Mike Schmidt, <cite>Google review, December 2025</cite></footer>\n        </blockquote>\n      </div>\n      <div class=\"rev-side\">\n        <blockquote>\n          <p>\"An eavestrough problem",
      "          <footer>Mike Schmidt, <cite>Google review, December 2025</cite></footer>\n      </blockquote>\n      <blockquote class=\"rev-side\">\n          <p>\"An eavestrough problem",
    ],
    [
      "          <footer>Rebecca M, <cite>Google review, February 2026</cite></footer>\n        </blockquote>\n        <a class=\"g-link\" href=\"https://www.google.com/maps/place/?q=place_id:ChIJVVXJPChzLIgR-osDP6K_ees\" target=\"_blank\" rel=\"noopener\">C&amp;D Roofing on Google</a>\n      </div>\n    </div>",
      "          <footer>Rebecca M, <cite>Google review, February 2026</cite></footer>\n      </blockquote>\n      <a class=\"g-link\" href=\"https://www.google.com/maps/place/?q=place_id:ChIJVVXJPChzLIgR-osDP6K_ees\" target=\"_blank\" rel=\"noopener\">C&amp;D Roofing on Google</a>\n    </div>",
    ],
  ],
  "tools/cd-roofing/build-assets.mjs": [
    [
      [
    "// Work 2 tall: g03 4:5, 29.7 percent crop from the bottom (top 0).\nawait emit(\"g03.jpg\", { left: 0, top: 0, width: 2268, height: 2835 }, \"work-soffit\", [\n  { width: 1400, quality: 64 }, { width: 1200, quality: 76 }, { width: 900, quality: 74 }, { width: 640, quality: 76 }, { width: 420, quality: 76 },\n]);\n// Work 3: g06 16:10, 28 percent crop (left 559). AVIF first, WebP fallback.\nawait emit(\"g06.jpg\", { left: 559, top: 0, width: 2880, height: 1",
    "800 }, \"work-house\", [\n  { width: 1600, quality: 52, fmt: \"avif\" }, { width: 1400, quality: 52, fmt: \"avif\" }, { width: 900, quality: 52, fmt: \"avif\" }, { width: 640, quality: 54, fmt: \"avif\" }, { width: 480, quality: 56, fmt: \"avif\" },\n]);",
   ].join(""),
      [
    "// Work 2 (full width, below the roof band): g06 16:10, 28 percent crop (left 559). AVIF first, WebP fallback.\n// g03 (soffit underside) is held and not shown: too dark, does not read as finished work.\nawait emit(\"g06.jpg\", { left: 559, top: 0, width: 2880, height: 1800 }, \"work-house\", [\n  { width: 2560, quality: 42, fmt: \"avif\" }, { width: 1600, quality: 52, fmt: \"avif\" }, { width: 1400, quality: 52, fmt: \"avif\" }, { width: 900, quality: 52, fm",
    "t: \"avif\" }, { width: 640, quality: 54, fmt: \"avif\" }, { width: 480, quality: 56, fmt: \"avif\" },\n]);",
   ].join(""),
    ],
    [
      "fs.writeFileSync(path.join(RAW, \"image-report.json\"), JSON.stringify(report, null, 2));",
      "// Remove stale outputs no longer used by the page (the held soffit photo).\nfor (const f of fs.readdirSync(OUT)) {\n  if (f.startsWith(\"work-soffit-\")) { fs.rmSync(path.join(OUT, f)); console.log(\"removed stale\", f); }\n}\nfs.writeFileSync(path.join(RAW, \"image-report.json\"), JSON.stringify(report, null, 2));",
    ],
  ],
  "leads/cd-roofing-facts.md": [
    [
      "| g03.jpg | Photo Oct 2025 | 2268x4032 | New dark soffit panels under an eave, white fascia board and red brick wall below. | 26/30 | USED, Recent work tall 4:5: 2268x2835 (top 0; 29.7 percent crop from the bottom, drops the AC unit, BBQ and fence). |",
      "| g03.jpg | Photo Oct 2025 | 2268x4032 | New dark soffit panels under an eave, white fascia board and red brick wall below. | 26/30 | HELD after review round 4: a dark underside shot that does not read as finished work; no better finished eavestrough, soffit or siding photo exists in the 11-photo gallery, so the work section runs two photos. Not shown. |",
    ],
    [
      "| g01.jpg | Photo Nov 2026 | 8160x4590 | Finished brown shingle roof close up, ridge vents top right, autumn trees and neighbouring houses top left. | 25/30 | USED, Recent work wide band 16:9: 7115x4002 (left 1045, top 0; 24 percent crop). AVIF q40 first, WebP fallback. |",
      "| g01.jpg | Photo Nov 2026 | 8160x4590 | Finished brown shingle roof close up, ridge vents top right, autumn trees and neighbouring houses top left. | 25/30 | USED, Recent work full width 16:9, first photo: 7115x4002 (left 1045, top 0; 24 percent crop). AVIF q40 first (up to 2560), WebP fallback. |",
    ],
    [
      "| g06.jpg | Photo Jun 2021 | 3999x1800 | Upper walls and new brown shingle roof of a two-storey house with dormers under a clear blue sky. | 25/30 | USED, Recent work wide 16:10: 2880x1800 (left 559, top 0; 28 percent crop). AVIF q52 first, WebP fallback. |",
      "| g06.jpg | Photo Jun 2021 | 3999x1800 | Upper walls and new brown shingle roof of a two-storey house with dormers under a clear blue sky. | 25/30 | USED, Recent work full width 16:10, second photo: 2880x1800 (left 559, top 0; 28 percent crop). AVIF q42 first (up to 2560), WebP fallback. |",
    ],
    [
      "- Work captions set on ink tabs at the top left of each photo: \"Shingle roof\", \"Soffit\", \"New roof\".\n- Reviews: one main quote (Mike Schmidt, December 2025, 28px max) and one side quote (Rebecca M, February 2026, 21px), both verbatim, bylines 16px.",
      "- Work captions set on ink tabs at the top left of each photo: \"Shingle roof\", \"New roof\". Two full width photos stacked (16:9 shingle roof, 16:10 new roof), no side-by-side grid.\n- Reviews: kicker row across the top, two equal columns: main quote (Mike Schmidt, December 2025, 22px max) and side quote (Rebecca M, February 2026, 19px), both verbatim, bylines 16px; \"C&D Roofing on Google\" in a full width row under both quotes.",
    ],
    [
      "- Photo formats: AVIF first with WebP fallback for the two wide work photos (the shingle close-up and the house), WebP elsewhere.",
      "- Photo formats: AVIF first with WebP fallback for the two work photos (the shingle close-up and the house), WebP elsewhere.",
    ],
    [
      "- Live verification 2027-01-02 (GitHub Pages,",
      [
    "- Review round 4 (owner request, three fixes only; independent design and technical critics on the local page, screenshots 1440, 1200, 1024 and 390): Design 9.4 / 10 (was 9.2), Technical 9.7 / 10 (was 9.6). No critical, major or minor faults. The hero, palette, type, section order, facts and reviews are unchanged.\n  - Fix 1 (weak soffit photo): g03 dropped. All 11 gallery photos were already pulled; none shows finished eavestrough, soffit or sidi",
    "ng work better than g03, so the work section runs two full width photos stacked: shingle roof (g01, 16:9) and new roof (g06, 16:10), ink caption tabs kept.\n  - Fix 2 (black void at desktop): both work photos now span the full 1280 wrap; at 1440 they are 1280x720 and 1280x800 with a 24 px gap (before: 737x189 void). Same clean stack at 1200 and 1024.\n  - Fix 3 (unbalanced reviews): kicker spans the top; two equal columns (608 / 519 / 443 px at 144",
    "0 / 1200 / 1024; main quote 21.6 px at 1440, side 19 px). Quote content ends within 11 px at 1440 and 2 px at 1200 and 1024. \"C&D Roofing on Google\" sits under the whole block at the left content edge, 37 px below at 1440. Siding line: \"New siding, with house wrap on the walls first.\" (F17).\n  - Assets: new work-house-2560.avif (2560x1600, 146 KB) so the house photo is 2x at 1440; work-soffit-*.webp removed; AVIF up to 2560 and WebP fallback to 1",
    "600 (house) and 1400 (roof).\n  - Local QA round 4 at 1440, 1200, 1024, 768, 699, 390, 375, DPR 1 and 2: 0 sideways scroll, 0 console errors, 0 failed requests, 0 responses of 400 or more, 0 text under 16 px, 0 taps under 44 px, body 18 px, phone and Call in the first screen every width. Loaded DPR 1: 407 KB at 1440, 1200 and 1024, 258 KB at 768, 236 KB at 699, 179 KB at 390 and 375. DPR 2: 719, 658, 658, 449, 449, 258, 258 KB.\n  - Coverage round ",
    "4 at DPR 2 (file px / shown CSS px): 1440 hero 1600/648 = 2.47x, roof 2560/1280 = 2.00x, house 2560/1280 = 2.00x, logo 96/48 = 2.00x; 1200 hero 1200/540 = 2.22x, roof 2560/1092 = 2.34x, house 2560/1092 = 2.34x; 1024 hero 1200/460.8 = 2.60x, roof 2560/931.8 = 2.75x, house 2560/931.8 = 2.75x; 768 hero 1600/768 = 2.08x, roof 1400/698.9 = 2.00x, house 1400/698.9 = 2.00x; 699 hero 1600/699 = 2.29x, roof 1400/636.1 = 2.20x, house 1400/636.1 = 2.20x; 39",
    "0 hero 800/390 = 2.05x, roof 900/350 = 2.57x, house 900/350 = 2.57x; 375 hero 800/375 = 2.13x, roof 900/335 = 2.69x, house 900/335 = 2.69x. Logo 2.00x to 2.40x. No upscaling.\n  - LIVE_QA_LINE\n- Live verification 2027-01-02 (GitHub Pages,",
   ].join(""),
    ],
  ],
  "docs/references/cd-roofing.md": [
    [
      "four own Google photos (g02, g03, g01, g06) plus the round logo mark;",
      "three own Google photos in the work section and hero (g02, g01, g06) plus the round logo mark (g03 soffit held after round 4);",
    ],
    [
      "round 3 (final) 9.2 / 9.5 / 9.6. Live QA on the published page at the same seven widths, DPR 1 and DPR 2, repeated every check with no failures (loaded 381 KB at 1440 and 183 KB at 390 at DPR 1). Published through the connected GitHub app; assets, thumbnail and records built by the Actions workflow cd-roofing-assets (commit a8c6ea59).",
      [
    "round 3 9.2 / 9.5 / 9.6; round 4 (three owner-requested fixes: soffit photo dropped so work is two full width photos stacked, reviews in two equal columns with the Google link under the block, siding line a full sentence) design 9.4 / technical 9.7, no faults. Live QA on the published page at the same seven widths, DPR 1 and DPR 2, repeated every check with no failures (loaded 381 KB at 1440 and 183 KB at 390 at DPR 1). Published through the conn",
    "ected GitHub app; assets, thumbnail and records built by the Actions workflow cd-roofing-assets. LIVE_REF_LINE",
   ].join(""),
    ],
  ],
  "docs/system/ledger.md": [
    [
      "Four own Google photos, each used once: 16:9 shingle roof wide band, 4:5 soffit bottom-aligned beside a 16:10 house, captions on flat ink tabs top left; hero 4:5 plate and 16:9 phone band, never upscaled, AVIF first for the two wide work photos",
      "Three own Google photos, each used once: full width 16:9 shingle roof and full width 16:10 new roof stacked (soffit photo held after round 4), captions on flat ink tabs top left; hero 4:5 plate and 16:9 phone band, never upscaled, AVIF first for the two work photos",
    ],
    [
      "Local QA at 1440, 1200, 1024, 768, 699, 390, 375: 0 sideways scroll, 0 console errors or failed requests, 0 taps under 44 px, body 18 px, min text 16 px, phone on the first screen at every width, every image at or above 2.00x at DPR 2, page 397 KB at 1440 DPR 1 (789 KB DPR 2) and 200 KB at 390. Critic rounds: round 1 design 8.4 / copy and facts 7.0 / technical 9.0; round 2 9.0 / 9.3 / 8.8; round 3 final 9.2 / 9.5 / 9.6. No JavaScript beyond JSON-LD, no hairlines, no radius, no motion.",
      [
    "Local QA at 1440, 1200, 1024, 768, 699, 390, 375: 0 sideways scroll, 0 console errors or failed requests, 0 taps under 44 px, body 18 px, min text 16 px, phone on the first screen at every width, every image at or above 2.00x at DPR 2, page 407 KB at 1440 DPR 1 (719 KB DPR 2) and 179 KB at 390. Critic rounds: round 1 design 8.4 / copy and facts 7.0 / technical 9.0; round 2 9.0 / 9.3 / 8.8; round 3 9.2 / 9.5 / 9.6; round 4 design 9.4 / technical 9",
    ".7, no faults. No JavaScript beyond JSON-LD, no hairlines, no radius, no motion.",
   ].join(""),
    ],
  ],
};
for (const [file, list] of Object.entries(PATCHES)) {
  let s = fs.readFileSync(file, "utf8");
  let changed = 0;
  for (const [oldText, newText] of list) {
    if (newText) {
      if (s.includes(newText)) continue;
      if (!s.includes(oldText)) throw new Error("round4: text not found in " + file + ": " + oldText.slice(0, 60));
      s = s.replace(oldText, newText);
      changed++;
    } else {
      if (!s.includes(oldText)) continue;
      s = s.replace(oldText, "");
      changed++;
    }
  }
  if (changed) { fs.writeFileSync(file, s); console.log("round4: patched", file, changed); }
  else console.log("round4: already applied", file);
}
