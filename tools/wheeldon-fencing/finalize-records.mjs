#!/usr/bin/env node
// tools/wheeldon-fencing/finalize-records.mjs
// Writes the final Wheeldon Fencing records after live QA and the three critic rounds:
// facts sections 2 and 4 updates plus sections 5 to 7, the ledger status row,
// the references index entry and the reference note. No page or asset changes.
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const factsFile = path.join(ROOT, "leads/wheeldon-fencing-facts.md");
const ledgerFile = path.join(ROOT, "docs/system/ledger.md");
const refIndexFile = path.join(ROOT, "docs/references-index.md");
const refNoteFile = path.join(ROOT, "docs/references/wheeldon-fencing.md");

function must(cond, msg) { if (!cond) throw new Error("finalize-records: " + msg); }

// ---------- facts record ----------
let f = fs.readFileSync(factsFile, "utf8");

function replaceRow(prefix, newRow, label) {
  const lines = f.split("\n");
  const i = lines.findIndex((l) => l.startsWith(prefix));
  must(i >= 0, "photo row " + label);
  lines[i] = newRow;
  f = lines.join("\n");
}
replaceRow("| gps-10.jpg |", "| gps-10.jpg | 4000x3000 | Horizontal cedar privacy fence behind a low composite deck with planters and two teal Adirondack chairs, green lawn in front. Finished, no people, no clutter. | 27/30 | USED, hero. Desktop and phone crop 3000x2800 (left 1000, top 200; 30 percent area crop): desk outputs 960, 1440, 1600, 2400 and 2880 wide; phone outputs 800, 1600 and 2000 wide. Phones show it in a 3:2 band, tablets 601 to 900 px in a 2:1 band; desktop is a full-height cover with object-position 50% 55%. |", "gps-10");
replaceRow("| gps-02.jpg |", "| gps-02.jpg | 5712x4284 | Tall cedar privacy fence running around a big green backyard with a young tree and shrubs; bright daylight. | 26/30 | USED, work full width. 16:9 crop 5712x3213 (left 0, top 1050; 25 percent area crop), outputs 800, 1600 and 2560 wide. AVIF first, WebP fallback. |", "gps-02");
replaceRow("| gps-07.jpg |", "| gps-07.jpg | 4032x3024 | New cedar gate and privacy fence beside black metal pool fencing, blue sky, paved drive in front. | 25/30 | USED, work right-hand tall tile. 4:3 crop 3400x2550 (left 600, top 140; 29 percent area crop), outputs 800 and 1600 wide. AVIF first, WebP fallback. |", "gps-07");
replaceRow("| gps-01.jpg |", "| gps-01.jpg | 3000x4000 | Wood double gate with diagonal bracing in a wood privacy fence, snow on the ground, blue sky. Jason Boutilier photo, Dec 2025. | 24/30 | USED, work narrow tile. Square crop 2800x2800 (left 100, top 780; 30 percent area crop), outputs 800, 1200 and 1600 wide. |", "gps-01");

if (!f.includes("Kicker: \"Fence contractor, Guelph\"")) {
  const a = '- Headline: "Fences and gates, built in Guelph." Lead: "Wood privacy fences, custom gates and fence replacement, built by Mark Wheeldon." Kicker: "Fence contractor, Guelph, Ontario".';
  must(f.includes(a), "design lock headline line");
  f = f.replace(a, '- Headline: "Fences and gates, built in Guelph." Lead: "Wood privacy fences, custom gates and fence replacement, done by Mark Wheeldon." Kicker: "Fence contractor, Guelph" (ink plate over the photo on desktop; phones carry it on the ink panel). Guelph, Ontario appears in the title, footer and JSON-LD.');
}
if (!f.includes('"Built in backyards." under the kicker "The work"')) {
  const a = '- Sections and grounds: 1 hero photo cover on ink / 2 "What Mark builds" on paper / 3 "Recent work" on ink / 4 "What neighbours say" on cedar / 5 "Call Mark." on paper, footer on ink. Each ground appears at most twice; no ground repeats in a row. (As built, the reviews section heading is "Reviews".)';
  must(f.includes(a), "design lock sections line");
  f = f.replace(a, '- Sections and grounds: 1 full-bleed cover on ink / 2 "What Mark builds." under the kicker "Services" on paper / 3 "Built in backyards." under the kicker "The work" on ink / 4 display "Reviews." h2 on cedar / 5 "Call Mark." under the kicker "Next step" on paper, footer on ink. Desktop h1 is Albert Sans 800 at clamp(58px, 8vw, 118px). Each ground appears at most twice; no ground repeats in a row.');
}
if (!f.includes("full-width editorial list on paper")) {
  const a = '- Service presentation: four open text blocks in two columns, no cards, no icons and no rules: Wood fences; Gates; Fence replacement; Chain link.';
  must(f.includes(a), "design lock services line");
  f = f.replace(a, '- Service presentation: full-width editorial list on paper with display-size service names on the left and one-line descriptions on the right at desktop, stacked on phones; no cards, no icons and no rules: Wood fences; Gates; Fence replacement; Chain link replacement.');
}
if (!f.includes("stacked full width at 700 px and below")) {
  const a = '- Work: three own photos, each shown once. gps-02 full width 16:9 on top; gps-07 and gps-01 side by side beneath in a 7/5 split with a shared height. No captions over or under the photos.';
  must(f.includes(a), "design lock work line");
  f = f.replace(a, '- Work: three own photos, each shown once. gps-02 full width 16:9 on top; gps-07 and gps-01 side by side beneath in a 7/5 split with a shared height (stacked full width at 700 px and below). No captions over or under the photos.');
}
if (!f.includes('- Reviews: display "Reviews." h2')) {
  const a = '- Reviews: one large pull quote from Kerry and Mike with the town, a shorter quote from Shelly Lawler beside the 5.0 rating, and a plain link to the Google listing. No boxes, no stars as images, no invented dates.';
  must(f.includes(a), "design lock reviews line");
  f = f.replace(a, '- Reviews: display "Reviews." h2 in Albert Sans 800 on cedar, one large pull quote from Kerry and Mike with the town, a shorter quote from Shelly Lawler beside the 5.0 rating, and a plain link to the Google listing. No boxes, no stars as images, no invented dates.');
}

if (!f.includes("## 5. Live QA")) {
  f += `
## 5. Live QA (2027-01-02, final live page)

Live URL: https://colinfmalcolm-beep.github.io/demos/looks/wheeldon-fencing/new/

Checked at 1440, 1200, 1024, 768, 699, 390 and 375 at DPR 1 and 2 in fresh Chromium contexts, plus the 320 px header. Every loaded photo was fetched and decoded with createImageBitmap; density is decoded file size against the displayed box including object-fit cover cropping. Weight is Resource Timing transfer size plus HTML, measured before any test fetch.

| Width | Height | DPR | Hero density | Fence | Gate | Double | Weight | Sideways scroll | Errors / failed | Body / min text | Taps under 44 | Phone first screen | Call button first screen |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1440 | 900 | 1 | 1.12 | 1.25 | 1.09 | 1.52 | 676 KB | none | 0 / 0 | 18 / 16 px | 0 | yes | yes |
| 1440 | 900 | 2 | 2.02 | 2.00 | 2.18 | 2.29 | 1417 KB | none | 0 / 0 | 18 / 16 px | 0 | yes | yes |
| 1200 | 800 | 1 | 1.35 | 1.49 | 1.30 | 1.81 | 676 KB | none | 0 / 0 | 18 / 16 px | 0 | yes | yes |
| 1200 | 800 | 2 | 2.43 | 2.38 | 2.59 | 2.72 | 1417 KB | none | 0 / 0 | 18 / 16 px | 0 | yes | yes |
| 1024 | 768 | 1 | 1.59 | 1.75 | 1.52 | 2.13 | 676 KB | none | 0 / 0 | 18 / 16 px | 0 | yes | yes |
| 1024 | 768 | 2 | 2.85 | 2.79 | 3.04 | 3.19 | 1417 KB | none | 0 / 0 | 18 / 16 px | 0 | yes | yes |
| 768 | 800 | 1 | 1.06 | 1.17 | 1.88 | 2.50 | 328 KB | none | 0 / 0 | 18 / 16 px | 0 | yes | yes |
| 768 | 800 | 2 | 2.12 | 2.34 | 3.75 | 2.50 | 779 KB | none | 0 / 0 | 18 / 16 px | 0 | yes | yes |
| 699 | 667 | 1 | 1.17 | 1.29 | 1.29 | 1.29 | 328 KB | none | 0 / 0 | 18 / 16 px | 0 | yes | yes |
| 699 | 667 | 2 | 2.34 | 2.58 | 2.58 | 2.58 | 921 KB | none | 0 / 0 | 18 / 16 px | 0 | yes | yes |
| 390 | 844 | 1 | 2.13 | 2.39 | 2.39 | 2.39 | 328 KB | none | 0 / 0 | 18 / 16 px | 0 | yes | yes |
| 390 | 844 | 2 | 2.13 | 2.39 | 2.39 | 2.39 | 328 KB | none | 0 / 0 | 18 / 16 px | 0 | yes | yes |
| 375 | 667 | 1 | 2.22 | 2.50 | 2.50 | 2.50 | 328 KB | none | 0 / 0 | 18 / 16 px | 0 | yes | yes |
| 375 | 667 | 2 | 2.22 | 2.50 | 2.50 | 2.50 | 328 KB | none | 0 / 0 | 18 / 16 px | 0 | yes | yes |

- 1 MB cap: page weight at 1x is 676 KB at 1440, 1200 and 1024 (HTML 7 KB, fonts 44 KB, hero-desk-1600 302 KB, work-fence-1600 AVIF 206 KB, work-gate-800 AVIF 53 KB, work-double-800 64 KB, favicon 1 KB) and 328 KB at 768, 699, 390 and 375. Under 1 MB at every width. DPR 2 weights are recorded for reference only: 1417 KB desktop, 779 KB at 768, 921 KB at 699, 328 KB on phones.
- No sideways scroll: scrollWidth equals clientWidth at every width and DPR (1425, 1185, 1009, 753, 684, 375, 360; the difference from innerWidth is the 15 px scrollbar). At 320 x 640 the header wraps: scrollWidth 305 = clientWidth 305.
- Phone is visible on the first screen at every width (header tel at the top; Call button fully in view at 1440, 1200, 1024, 768, 699, 390 and 375). Kicker, promise, Call button and rating are all on the first screen at 390 (Call 548 to 604 of 844) and 375 (Call 536 to 592 of 667).
- Square button: .btn border-radius 0, 56 px tall. Smallest tap target is 44 px. Smallest rendered text is 16 px; body is 18 px. Focus outline 3 px; first Tab stop is the skip link "Skip to content" (142 x 44 px, href #main, visible at the top of the viewport when focused). id="top" is on body, so the brand and Back to top return to scrollY 0 on phones.
- Google review link hover is paper #F7F4EE on cedar #8F4A20 = 6.04:1, underline thickens to 3 px. Smallest text contrast on paper and ink is 6.04:1 or better; cedar-light is used on ink only (10.94:1).
- No JS beyond JSON-LD; with JavaScript disabled the h1, all four images and all four tel links render. External Google link has rel="noopener".

## 6. Independent critics (gate 95)

Each critic was given only the live URL and screenshots (the design critic also saw the reference screenshot at 1440), not the builder's reasoning. Scores are out of 100.

| Round | Design | Copy | Technical | State reviewed |
|---|---|---|---|---|
| 1 | 90 | 92 | 93 | first live build with QA fix pass 1 and self-review pass 2 |
| 2 | 94 | 94 | 95 | after critic round 1 fixes (recrops, editorial services list, display Reviews. h2, trimmed quote, tablet 2:1, nav from 960, hover and anchor fixes) |
| 3 (final) | 95 | 96 | 95 | after critic round 2 fixes, current live page |

Gate 95 met in round 3 on all three lenses.

Round 1 fixes (fix-r4.mjs): hero recropped away from the siding wall and roof (30 percent area crop); work fence crop moved down and gate crop moved right onto the cedar gate; services rebuilt as a display-size editorial list; reviews gained a display "Reviews." h2, wider measure, trimmed lead excerpt and typographic quotes and ellipsis; desktop h1 raised to clamp(58px, 8vw, 118px) with tighter leading and tracking; tablet cover 2:1 from 701 to 900; nav shown from 960; mobile footer drops Back to top; hero lead "built by" changed to "done by"; services intro no longer claims all work is done by Mark; wood fence line rewritten; Chain link named as replacement; work kicker "Recent work" changed to "The work"; call line rewritten; Google link hover changed to paper (6.04:1); id="top" moved to body and main given id="main"; header reduced at 320; hero-desk-1600 candidate added for desktop 1x; Arial removed from fallback stacks; internal build comment stripped to one line.

Round 2 fixes (fix-r5.mjs): hero crop moved to 3000x2800 (left 1000, top 200; 30 percent area crop) so no siding wall or soffit shows at any width, shared by desktop and phone; hero widths now top out at 2880 (old 3200 removed); work fence crop moved to top 1050; services header made a two-column row; compact 2:1 cover extended to 601 to 900 px so the Call button and rating are on the first screen at 699; nav and services kicker changed to "Services"; lead review opened with an ellipsis and lowercase "he"; wood fence line "cut to fit"; gates line rewritten; call line "He comes by"; header wraps below 341 px; skip link added.

Non-blocking notes kept for the owner: the fence photo is exactly 2.00x at 1440 DPR 2 and the hero is 2.02x, so any later change to the 1440 content measure or crop needs a matching asset bump; the 320 px header wraps the phone to a second line; Chain link replacement wording is intentionally circular until Mark says whether new chain link or wood goes back in; "swing without dragging" is a small build promise that can be cut to "built to fit the opening" if Mark prefers. Real iOS Safari and Firefox were not tested; all measurements are headless Chromium.

## 7. Final record

- Live URL: https://colinfmalcolm-beep.github.io/demos/looks/wheeldon-fencing/new/
- Builder score: 95/100. The page meets the 95 gate on all three lenses, with a clean fence-led cover, a distinct editorial services list, a clear 390 and 375 first screen, and 2x or better photos at all widths and DPRs. The ceiling is the photo set: only 10 of 29 listing photos were visible signed out and 4 were usable, so the cover and work are carried by four photos: one is a snow gate, one has a statue and bare trees, and one has a garden ornament and chair. Albert Sans is a capable but common display face.
- Photos allowed and used: only the business's own Google Business Profile photos. 10 of 29 visible signed out, pulled at =s0, decoded sizes recorded in section 2. Used: gps-10 (hero), gps-02 (work full width), gps-07 (work gate), gps-01 (work double gate). Held or rejected: gps-03 (clutter on table and rail), gps-04 (wheelbarrow and hose), gps-08 (tools, mud, tarp and too small for a wide slot), gps-05 (patio under construction), gps-06 (covered grill blocks view), gps-09 (hot tub dominates). No stock, no AI images. One grade across all four, crops at 25 to 30 percent area, no upscaling; AVIF with WebP fallback for gps-02 and gps-07, WebP only elsewhere. Note: gps-01 is credited on Google to Jason Boutilier (Dec 2025), which the page does not print.
- Deliverables: page looks/wheeldon-fencing/new/; thumbnail thumbs/wheeldon-fencing.jpg (500x312, from the final 1440 first screen); index card in the New builds group (count 14); ledger row; reference note docs/references/wheeldon-fencing.md; references index entry; asset build and thumbnail workflow .github/workflows/wheeldon-fencing-assets.yml; records workflow .github/workflows/wheeldon-fencing-finalize.yml.
- Owner questions to answer before this goes live as the real site: section "Open questions for the owner" items 1 to 8 (address or service towns; materials and services offered now; is chain link still offered and what replaces it; free quotes and commercial work; business social links; years in business, licence, insurance and WSIB; business email; more and better photos, especially wide daylight shots of finished gates, chain link and any commercial jobs). Also ask Mark to confirm the review count is still 45 and whether he wants the Jason Boutilier photo credit shown if gps-01 stays.
- Other businesses' folders untouched. Backsplash Pros accepted at about 94 and work stopped there.
`;
}

fs.writeFileSync(factsFile, f);
console.log("finalize: facts record updated");

// ---------- ledger row ----------
let l = fs.readFileSync(ledgerFile, "utf8");
if (!l.includes("Critics design 95, copy 96, technical 95")) {
  must(l.includes("Pending critic pass and owner approval"), "ledger status phrase");
  l = l.replace(
    "| Four open text blocks in two columns on paper; no cards and no rules |",
    "| Full-width editorial list on paper: display-size service names left, one-line descriptions right; no cards, icons or rules |"
  );
  l = l.replace(
    "Built 2027-01-02. Facts `leads/wheeldon-fencing-facts.md`; reference `docs/references/wheeldon-fencing.md`. Pending critic pass and owner approval",
    "Built 2027-01-02. Facts `leads/wheeldon-fencing-facts.md`; reference `docs/references/wheeldon-fencing.md`; QA and critic record in facts sections 5 to 7. Critics design 95, copy 96, technical 95 (gate 95). Pending owner approval"
  );
  fs.writeFileSync(ledgerFile, l);
  console.log("finalize: ledger row updated");
} else {
  console.log("finalize: ledger already final");
}

// ---------- references index ----------
let ri = fs.readFileSync(refIndexFile, "utf8");
if (!ri.includes("Final build: 95 gate met")) {
  const anchor = "- Checked and not used: Ferrumpipe (SOTD 2020, site dead), Cedar Springs Landscapes (already the Tortuga model), The Garden Builders and Final Touch Carpentry (nominees only).";
  must(ri.includes(anchor), "references index anchor");
  ri = ri.replace(
    anchor,
    anchor + "\n- As built: full-bleed cover from gps-10 (3000x2800 crop), ink list section on paper, three own work photos on ink, cedar reviews field with display \"Reviews.\" h2, paper call section with giant phone. Final build: 95 gate met (design 95, copy 96, technical 95); live QA passed at seven widths at DPR 1 and 2; record in facts sections 5 to 7."
  );
  fs.writeFileSync(refIndexFile, ri);
  console.log("finalize: references index updated");
} else {
  console.log("finalize: references index already final");
}

// ---------- reference note ----------
let rn = fs.readFileSync(refNoteFile, "utf8");
if (!rn.includes("Final build:")) {
  const anchor = "- Not taken: Hays' code, copy, logo, photos, interior kitchen, luxury wording, founder quote, rounded image shapes or motion.";
  must(rn.includes(anchor), "reference note anchor");
  rn = rn.replace(
    anchor,
    "- Final build: hero crop 3000x2800 from gps-10 (left 1000, top 200), desktop outputs to 2880w and phone outputs 800, 1600 and 2000; work fence crop top 1050, gate crop left 600 top 140, double gate crop unchanged; services shown as a display-size editorial list on paper; reviews open with a display \"Reviews.\" h2; compact 2:1 cover from 601 to 900 px; nav from 960 px; skip link to #main; 320 px header wraps. Critics: design 95, copy 96, technical 95 (gate 95).\n" + anchor
  );
  fs.writeFileSync(refNoteFile, rn);
  console.log("finalize: reference note updated");
} else {
  console.log("finalize: reference note already final");
}
console.log("finalize: done");
