#!/usr/bin/env node
// tools/wheeldon-fencing/finalize-r6.mjs
// Updates the records after the owner review build (fix-r6.mjs):
// type-led hero, gps-07 wide work, gps-10 tile, gps-01 1600/2400 double,
// closed reviews band, and live QA with decoded and shown width for every photo.
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "../..");
const factsFile = path.join(ROOT, "leads/wheeldon-fencing-facts.md");
const ledgerFile = path.join(ROOT, "docs/system/ledger.md");
const refIndexFile = path.join(ROOT, "docs/references-index.md");
const refNoteFile = path.join(ROOT, "docs/references/wheeldon-fencing.md");
function must(c, m) { if (!c) throw new Error("finalize-r6: " + m); }

// ---------- facts ----------
let f = fs.readFileSync(factsFile, "utf8");
function row(prefix, newRow, label) {
  const lines = f.split("\n");
  const i = lines.findIndex((l) => l.startsWith(prefix));
  must(i >= 0, "row " + label);
  lines[i] = newRow;
  f = lines.join("\n");
}
row("| gps-10.jpg |", "| gps-10.jpg | 4000x3000 | Horizontal cedar privacy fence behind a low composite deck with planters and two teal Adirondack chairs, green lawn in front. Finished, no people, no clutter. | 27/30 | USED, work lower-left tile. 3:2 crop 3000x2000 (left 1000, top 300; 50 percent area crop, wall and roof out), outputs 800 and 1600 wide. AVIF first, WebP fallback. Was the hero photo before the owner review of 2027-01-02; no longer used as a cover. |", "gps-10");
row("| gps-02.jpg |", "| gps-02.jpg | 5712x4284 | Tall cedar privacy fence running around a big green backyard with a young tree and shrubs; bright daylight. | 26/30 | HELD: the lawn, a garden statue and a chair dominate and the fence sits along the far edge. Removed from the page at the owner review of 2027-01-02; not used. |", "gps-02");
row("| gps-07.jpg |", "| gps-07.jpg | 4032x3024 | New cedar gate and privacy fence beside black metal pool fencing, blue sky, paved drive in front. | 25/30 | USED, work full-width top photo and OG image. 16:9 crop 3600x2025 (left 400, top 560; 60 percent area crop), outputs 800, 1600, 2560 and 2880 wide. AVIF first, WebP fallback. OG image is a 3600x1890 crop from the same photo, 1200x630. |", "gps-07");
row("| gps-01.jpg |", "| gps-01.jpg | 3000x4000 | Wood double gate with diagonal bracing in a wood privacy fence, snow on the ground, blue sky. Jason Boutilier photo, Dec 2025. | 24/30 | USED, work narrow tile. Square crop 2800x2800 (left 100, top 780; 30 percent area crop), outputs 1600 and 2400 wide only; the 800 and 1200 files were removed so DPR 2 always gets at least 2.58x. |", "gps-01");

if (!f.includes("type-led cover on ink")) {
  const a = "- Direction: A photo-led, full-bleed cover adapted from Hays Woodworking. A full-screen cedar-fence photo carries the first screen; a white brand plate sits top left, the phone sits top right, and the headline, promise and Call button sit bottom left in white on a dark ink wash. Every section after the cover is a full-width editorial block, not a row of cards.";
  must(f.includes(a), "design lock direction");
  f = f.replace(a, "- Direction: A type-led cover on ink adapted from Hays Woodworking's cover scale. No owned photo was a strong, wide fence panel that also kept copy clear of its subject (gps-07 is 4:3 with a pool fence and black gate; gps-01 is portrait; gps-10 is a patio scene), so the first screen is set in type on ink: white brand plate top left, phone top right, and a very large white headline, lead, cedar Call button and rating on ink. On desktop the cover fills 100svh with the copy centred; on tablets and phones it takes its natural height with no photo band. Every section after the cover is a full-width editorial block, not a row of cards.");
}
f = f.replace('Kicker: "Fence contractor, Guelph" (ink plate over the photo on desktop; phones carry it on the ink panel). Guelph, Ontario appears in the title, footer and JSON-LD.', 'Kicker: "Fence contractor, Guelph" in cedar-light on ink at every width; no plate, because the cover is type-led. Guelph, Ontario appears in the title, footer and JSON-LD.');
f = f.replace("- Sections and grounds: 1 full-bleed cover on ink / 2", "- Sections and grounds: 1 type-led cover on ink (100svh centred on desktop; natural height on tablet and phone) / 2");
if (!f.includes("gps-07 full width 16:9 on top; gps-10 and gps-01")) {
  const a = "- Work: three own photos, each shown once. gps-02 full width 16:9 on top; gps-07 and gps-01 side by side beneath in a 7/5 split with a shared height (stacked full width at 700 px and below). No captions over or under the photos.";
  must(f.includes(a), "design lock work");
  f = f.replace(a, "- Work: three own photos, each shown once. gps-07 (new cedar gate and privacy fence, fence is the subject) full width 16:9 on top; gps-10 (cedar fence behind a low deck) and gps-01 (snow double gate) side by side beneath in a 7/5 split with a shared height (stacked full width at 700 px and below). gps-02 was dropped. No captions over or under the photos.");
}
if (!f.includes("24ch desktop measure")) {
  const a = "- Reviews: display \"Reviews.\" h2 in Albert Sans 800 on cedar, one large pull quote from Kerry and Mike with the town, a shorter quote from Shelly Lawler beside the 5.0 rating, and a plain link to the Google listing. No boxes, no stars as images, no invented dates.";
  must(f.includes(a), "design lock reviews");
  f = f.replace(a, "- Reviews: display \"Reviews.\" h2 in Albert Sans 800 on cedar, one large pull quote from Kerry and Mike with the town at a 24ch desktop measure (clamp 27 to 33px), a shorter quote from Shelly Lawler beside the 5.0 rating, and a plain link to the Google listing. Desktop grid is equal columns from 901 to 1299px and 7fr/5fr from 1300px, which closes the empty cedar band under the left review. No boxes, no stars as images, no invented dates.");
}

const qaStart = f.indexOf("## 5. Live QA");
const qaEnd = f.indexOf("## 6. Independent critics");
must(qaStart > 0 && qaEnd > qaStart, "section 5 markers");
const qa = `## 5. Live QA (2027-01-02, owner review build)

Live URL: https://colinfmalcolm-beep.github.io/demos/looks/wheeldon-fencing/new/

Checked at 1440, 1200, 1024, 768, 699, 390 and 375 at DPR 1 and 2 in fresh Chromium contexts, plus the 320 px header. Every loaded photo was decoded with createImageBitmap from the file the page actually loaded. Shown size is the rendered CSS box; density = min(decoded width / shown width, decoded height / shown height), which accounts for object-fit cover cropping.

Density: decoded file size against shown size for every photo at every width.

| Width | DPR | Photo | File loaded | Decoded px | Shown px | Density |
|---|---|---|---|---|---|---|
| 1440 | 1 | Wide work | work-fence-1600.avif | 1600x900 | 1280x720 | 1.25 |
| 1440 | 1 | Lower-left tile | work-gate-800.avif | 800x533 | 735x518.4 | 1.03 |
| 1440 | 1 | Double gate | work-double-1600.webp | 1600x1600 | 525x518.4 | 3.05 |
| 1440 | 2 | Wide work | work-fence-2880.avif | 2880x1620 | 1280x720 | 2.25 |
| 1440 | 2 | Lower-left tile | work-gate-1600.avif | 1600x1067 | 735x518.4 | 2.06 |
| 1440 | 2 | Double gate | work-double-2400.webp | 2400x2400 | 525x518.4 | 4.57 |
| 1200 | 1 | Wide work | work-fence-1600.avif | 1600x900 | 1077x605.8 | 1.49 |
| 1200 | 1 | Lower-left tile | work-gate-800.avif | 800x533 | 617.8x432 | 1.23 |
| 1200 | 1 | Double gate | work-double-1600.webp | 1600x1600 | 441.3x432 | 3.63 |
| 1200 | 2 | Wide work | work-fence-2560.avif | 2560x1440 | 1077x605.8 | 2.38 |
| 1200 | 2 | Lower-left tile | work-gate-1600.avif | 1600x1067 | 617.8x432 | 2.47 |
| 1200 | 2 | Double gate | work-double-1600.webp | 1600x1600 | 441.3x432 | 3.63 |
| 1024 | 1 | Wide work | work-fence-1600.avif | 1600x900 | 916.8x515.7 | 1.75 |
| 1024 | 1 | Lower-left tile | work-gate-800.avif | 800x533 | 525.8x368.6 | 1.45 |
| 1024 | 1 | Double gate | work-double-1600.webp | 1600x1600 | 375.6x368.6 | 4.26 |
| 1024 | 2 | Wide work | work-fence-2560.avif | 2560x1440 | 916.8x515.7 | 2.79 |
| 1024 | 2 | Lower-left tile | work-gate-1600.avif | 1600x1067 | 525.8x368.6 | 2.89 |
| 1024 | 2 | Double gate | work-double-1600.webp | 1600x1600 | 375.6x368.6 | 4.26 |
| 768 | 1 | Wide work | work-fence-800.avif | 800x450 | 683.9x384.7 | 1.17 |
| 768 | 1 | Lower-left tile | work-gate-800.avif | 800x533 | 391.9x320 | 1.67 |
| 768 | 1 | Double gate | work-double-1600.webp | 1600x1600 | 279.9x320 | 5.00 |
| 768 | 2 | Wide work | work-fence-1600.avif | 1600x900 | 683.9x384.7 | 2.34 |
| 768 | 2 | Lower-left tile | work-gate-1600.avif | 1600x1067 | 391.9x320 | 3.33 |
| 768 | 2 | Double gate | work-double-1600.webp | 1600x1600 | 279.9x320 | 5.00 |
| 699 | 1 | Wide work | work-fence-800.avif | 800x450 | 621.1x349.3 | 1.29 |
| 699 | 1 | Lower-left tile | work-gate-800.avif | 800x533 | 621.1x465.8 | 1.14 |
| 699 | 1 | Double gate | work-double-1600.webp | 1600x1600 | 621.1x621.1 | 2.58 |
| 699 | 2 | Wide work | work-fence-1600.avif | 1600x900 | 621.1x349.3 | 2.58 |
| 699 | 2 | Lower-left tile | work-gate-1600.avif | 1600x1067 | 621.1x465.8 | 2.29 |
| 699 | 2 | Double gate | work-double-1600.webp | 1600x1600 | 621.1x621.1 | 2.58 |
| 390 | 1 | Wide work | work-fence-800.avif | 800x450 | 335x188.4 | 2.39 |
| 390 | 1 | Lower-left tile | work-gate-800.avif | 800x533 | 335x251.3 | 2.12 |
| 390 | 1 | Double gate | work-double-1600.webp | 1600x1600 | 335x335 | 4.78 |
| 390 | 2 | Wide work | work-fence-800.avif | 800x450 | 335x188.4 | 2.39 |
| 390 | 2 | Lower-left tile | work-gate-800.avif | 800x533 | 335x251.3 | 2.12 |
| 390 | 2 | Double gate | work-double-1600.webp | 1600x1600 | 335x335 | 4.78 |
| 375 | 1 | Wide work | work-fence-800.avif | 800x450 | 320x180 | 2.50 |
| 375 | 1 | Lower-left tile | work-gate-800.avif | 800x533 | 320x240 | 2.22 |
| 375 | 1 | Double gate | work-double-1600.webp | 1600x1600 | 320x320 | 5.00 |
| 375 | 2 | Wide work | work-fence-800.avif | 800x450 | 320x180 | 2.50 |
| 375 | 2 | Lower-left tile | work-gate-800.avif | 800x533 | 320x240 | 2.22 |
| 375 | 2 | Double gate | work-double-1600.webp | 1600x1600 | 320x320 | 5.00 |

Page and layout checks:

| Width | DPR | Weight | Sideways scroll | Errors / failed | Body / min text | Taps under 44 | Phone / Call first screen | Hero height |
|---|---|---|---|---|---|---|---|---|
| 1440 | 1 | 409 KB | none | 0 / 0 | 18 / 16 px | 0 | yes / yes | 900 |
| 1440 | 2 | 715 KB | none | 0 / 0 | 18 / 16 px | 0 | yes / yes | 900 |
| 1200 | 1 | 409 KB | none | 0 / 0 | 18 / 16 px | 0 | yes / yes | 800 |
| 1200 | 2 | 545 KB | none | 0 / 0 | 18 / 16 px | 0 | yes / yes | 800 |
| 1024 | 1 | 409 KB | none | 0 / 0 | 18 / 16 px | 0 | yes / yes | 768 |
| 1024 | 2 | 545 KB | none | 0 / 0 | 18 / 16 px | 0 | yes / yes | 768 |
| 768 | 1 | 333 KB | none | 0 / 0 | 18 / 16 px | 0 | yes / yes | 281 |
| 768 | 2 | 453 KB | none | 0 / 0 | 18 / 16 px | 0 | yes / yes | 281 |
| 699 | 1 | 333 KB | none | 0 / 0 | 18 / 16 px | 0 | yes / yes | 274 |
| 699 | 2 | 453 KB | none | 0 / 0 | 18 / 16 px | 0 | yes / yes | 274 |
| 390 | 1 | 333 KB | none | 0 / 0 | 18 / 16 px | 0 | yes / yes | 351 |
| 390 | 2 | 333 KB | none | 0 / 0 | 18 / 16 px | 0 | yes / yes | 351 |
| 375 | 1 | 333 KB | none | 0 / 0 | 18 / 16 px | 0 | yes / yes | 348 |
| 375 | 2 | 333 KB | none | 0 / 0 | 18 / 16 px | 0 | yes / yes | 348 |

- DPR 2: lowest density is 2.06 (lower-left tile at 1440); wide work is 2.25 or better, double gate 2.58 or better. Every photo reaches 2x at every width at DPR 2. Double gate now loads work-double-2400.webp at 1440 and work-double-1600.webp at 1200 and below; the 800 and 1200 files were deleted.
- Weight at 1x is 409 KB at 1440, 1200 and 1024 (HTML 7 KB, fonts 44 KB, work-fence-1600 AVIF 122 KB, lower-left tile 800 AVIF 32 KB, work-double-1600 205 KB, favicon 1 KB) and 333 KB at 768, 699, 390 and 375. Under 1 MB at every width at 1x. DPR 2 weights are for reference: 715 KB at 1440, 545 KB at 1200 and 1024, 453 KB at 768 and 699, 333 KB on phones.
- No sideways scroll: scrollWidth equals clientWidth at every width and DPR (1425, 1185, 1009, 753, 684, 375, 360; the difference from innerWidth is the 15 px scrollbar). At 320x640 the header wraps: scrollWidth 305 = clientWidth 305, Call button visible.
- First screen: hero is type-led on ink, 900, 800 and 768 px on desktop and natural height 281, 274, 351 and 348 px at 768, 699, 390 and 375. Phone is visible top right and the Call button is fully in view at every width (Call at 287 to 343 of 844 at 390; 285 to 341 of 667 at 375). Kicker, headline, lead and rating are on the first screen at 390 and 375.
- Reviews band: at 1440 the left review is 367 px tall and the right column 344 px (left taller by 23 px; no band under the left review, 23 px under the right). At 1200 both columns are 317 px (gap 0). At 1024 left 317 px, right 336 px (19 px under the left). Below 901 the grid is single column. Desktop quote is 24ch at 27 to 33 px, 7 lines.
- Square button: .btn border-radius 0, 56 px tall. Smallest tap target is 44 px. Smallest rendered text is 16 px; body is 18 px. Focus outline 3 px; first Tab stop is the skip link "Skip to content" (142x44 px). id="top" is on body.
- Google review link hover is paper #F7F4EE on cedar #8F4A20 = 6.04:1. Smallest text contrast on paper and ink is 6.04:1 or better; cedar-light is used on ink only (10.94:1).
- No JS beyond JSON-LD; with JavaScript disabled the h1, all three work photos and all four tel links render. External Google link has rel="noopener".

`;
f = f.slice(0, qaStart) + qa + f.slice(qaEnd);

// Section 6: add the owner review note.
if (!f.includes("Owner review round (2027-01-02)")) {
  const anchor = "## 7. Final record";
  must(f.includes(anchor), "section 7 anchor");
  f = f.replace(anchor, "Owner review round (2027-01-02, after critic round 3): fix-r6.mjs made four limited changes at the owner's request, with no change to copy, palette, type faces or section order: (1) double gate now uses 1600 and 2400 files only, so it clears 2x at DPR 2 at every width; (2) wide work photo replaced with gps-07 cedar gate and fence and given a 2880 size, lower-left tile now gps-10, gps-02 dropped; (3) hero changed from the gps-10 patio cover to a type-led cover on ink (100svh centred on desktop, natural height on smaller screens); (4) reviews desktop grid changed to equal columns 901 to 1299 px and 7fr/5fr from 1300 px, 24ch quote measure, closing the empty cedar band. The three critic scores above belong to the pre-owner-review photo-led build; the owner review build was checked live at seven widths at DPR 1 and 2 (section 5) but was not sent to a fresh independent critic panel.\n\n" + anchor);
}

const finalStart = f.indexOf("## 7. Final record");
must(finalStart > 0, "section 7");
const final = `## 7. Final record

- Live URL: https://colinfmalcolm-beep.github.io/demos/looks/wheeldon-fencing/new/
- Builder honest score after the owner review: 94/100. Previous independent critics scored design 95, copy 96, technical 95 on the photo-led build. This revision was not re-criticised; in my view the type-led cover is stronger than the old patio cover, all three work photos show fence work, every photo is at least 2.06x at DPR 2, and the reviews band is closed. Held below 95 by the three-photo set (one is a snow gate), the wide ink air beside the headline on large screens, and the lack of a fresh independent critic pass.
- Photos on the page now: gps-07 (wide work top, cedar gate and fence; also OG image), gps-10 (work lower-left tile, cedar fence behind a low deck), gps-01 (work double gate, snow). Dropped from the page: gps-02 (lawn, garden statue and chair; fence along the far edge); the old hero role of gps-10 is gone. Held or rejected: gps-03 (clutter on table and rail), gps-04 (wheelbarrow and hose), gps-08 (tools, mud, tarp and too small for a wide slot), gps-05 (patio under construction), gps-06 (covered grill blocks view), gps-09 (hot tub dominates). No stock, no AI images. Only the business's own Google Business Profile photos; one grade at strength 0.8; crops at 50 to 60 percent of the gps-07/gps-10 frames and 30 percent for gps-01; no upscaling. Note: gps-01 is credited on Google to Jason Boutilier (Dec 2025), which the page does not print.
- Owner review changes (fix-r6.mjs): type-led hero on ink with no photo; gps-07 wide crop 3600x2025 (left 400, top 560) with 800, 1600, 2560 and 2880 outputs and sizes (min-width:1340px) 1440px; lower-left tile gps-10 3:2 crop 3000x2000 (left 1000, top 300) with 800 and 1600 outputs; double gate 1600 and 2400 only with sizes (min-width:1340px) 1200px, (min-width:701px) 42vw, 100vw; hero-desk-*, hero-phone-*, work-double-800 and work-double-1200 deleted; OG image rebuilt from gps-07; reviews desktop grid and measure updated. Copy, palette, type faces and section order unchanged.
- Deliverables: page looks/wheeldon-fencing/new/; thumbnail thumbs/wheeldon-fencing.jpg (500x312, from the new 1440 first screen); index card in the New builds group (count 14, meta "Fence contractor, Guelph"); ledger row updated; reference note docs/references/wheeldon-fencing.md; references index entry; asset build and thumbnail workflow .github/workflows/wheeldon-fencing-assets.yml; records workflow .github/workflows/wheeldon-fencing-finalize.yml.
- Owner questions to answer before this goes live as the real site: section "Open questions for the owner" items 1 to 8 (address or service towns; materials and services offered now; is chain link still offered and what replaces it; free quotes and commercial work; business social links; years in business, licence, insurance and WSIB; business email; more and better photos, especially wide daylight shots of finished gates, chain link and any commercial jobs). Also ask Mark to confirm the review count is still 45 and whether he wants the Jason Boutilier photo credit shown if gps-01 stays.
- Other businesses' folders untouched. Backsplash Pros accepted at about 94 and work stopped there.
`;
f = f.slice(0, finalStart) + final;
fs.writeFileSync(factsFile, f);

// ---------- ledger ----------
let l = fs.readFileSync(ledgerFile, "utf8");
const lines = l.split("\n");
const li = lines.findIndex((x) => x.startsWith("| Wheeldon Fencing (new build"));
must(li >= 0, "ledger row");
lines[li] = "| Wheeldon Fencing (new build, `looks/wheeldon-fencing/new/`) | Fence contractor (wood privacy fences, custom gates, fence replacement, chain link replacement), Guelph area; no street address listed, serves Guelph and surrounding areas | Albert Sans 800 | Hanken Grotesk 400 and 600 | #F7F4EE paper, #FFFFFF white, #1E1B17 ink, #8F4A20 cedar (fresh cedar in gps-07), #E9C9A9 cedar light on dark, #5A5148 muted | E typographic / brand-led, C service-led supporting | Type-led cover on ink at 100svh: white brand plate top left, small caps nav and phone top right, cedar-light kicker, very large white h1, lead, cedar Call button and rating centred left; natural height with no photo band on tablet and phone | Three own photos on ink: gps-07 cedar gate and fence full width 16:9 over gps-10 fence-behind-deck tile and gps-01 snow double gate in a 7/5 split with shared height; no captions; gps-02 dropped | Full-width editorial list on paper: display-size service names left, one-line descriptions right; no cards, icons or rules | White brand plate on ink; cedar review and call fields; 24ch desktop quote and closed cedar band | Hays Woodworking Group Inc (Awwwards Honorable Mention 26 June 2025); runners-up Tuinen in stijl, Acacia Landscaping + Design, Tier II | Built 2027-01-02. Owner review build same day: type-led hero, gps-07 wide work, gps-10 tile, gps-01 1600/2400 only, reviews band closed. Facts `leads/wheeldon-fencing-facts.md`; reference `docs/references/wheeldon-fencing.md`; QA and record in facts sections 5 to 7. Critics design 95, copy 96, technical 95 on the pre-owner-review photo-led build (gate 95); owner review build not re-criticised, builder score 94. Pending owner approval |";
fs.writeFileSync(ledgerFile, lines.join("\n"));

// ---------- references index ----------
let ri = fs.readFileSync(refIndexFile, "utf8");
const oldAs = ri.split("\n").find((x) => x.startsWith("- As built: full-bleed cover from gps-10"));
if (oldAs) {
  ri = ri.replace(oldAs, "- As built: type-led cover on ink (100svh centred on desktop, natural height on tablet and phone), ink list section on paper, three own work photos on ink (gps-07 wide cedar gate and fence, gps-10 fence-behind-deck tile, gps-01 snow double gate), cedar reviews field with display \"Reviews.\" h2 and closed desktop band, paper call section with giant phone. Owner review build 2027-01-02: gps-02 dropped, gps-10 moved to work, hero photo removed, double gate 1600/2400 only, every photo at least 2.06x at DPR 2. Critics design 95, copy 96, technical 95 on the pre-owner-review build (gate 95); owner review build not re-criticised, builder score 94; live QA at seven widths DPR 1 and 2; record in facts sections 5 to 7.");
  fs.writeFileSync(refIndexFile, ri);
} else if (!ri.includes("Owner review build 2027-01-02")) {
  throw new Error("finalize-r6: references index line missing");
}

// ---------- reference note ----------
let rn = fs.readFileSync(refNoteFile, "utf8");
rn = rn.replace("What is Wheeldon's own: the horizontal cedar fence and backyard cover (gps-10); Albert Sans 800 as the wide display face,", "What is Wheeldon's own: a type-led cover on ink; the horizontal cedar fence photos on ink; Albert Sans 800 as the wide display face,");
rn = rn.replace("owner-voice copy (\"Fences and gates, built in Guelph.\" / \"What Mark builds.\" / \"Call Mark.\"); photos gps-10, gps-02, gps-07 and gps-01;", "owner-voice copy (\"Fences and gates, built in Guelph.\" / \"What Mark builds.\" / \"Call Mark.\"); photos gps-07, gps-10 and gps-01;");
const oldFinal = rn.split("\n").find((x) => x.startsWith("- Final build: hero crop 3000x2800 from gps-10"));
if (oldFinal) {
  rn = rn.replace(oldFinal, "- Final build (owner review 2027-01-02): type-led hero on ink, no hero photo files; wide work gps-07 crop 3600x2025 (left 400, top 560) outputs 800 to 2880 AVIF and WebP; lower-left tile gps-10 crop 3000x2000 (left 1000, top 300) outputs 800 and 1600; double gate gps-01 output 1600 and 2400 only; OG image from gps-07; reviews desktop grid equal columns 901 to 1299 px and 7fr/5fr from 1300 px with a 24ch quote measure. Copy, palette, type faces and section order unchanged. Critics on the pre-owner-review build: design 95, copy 96, technical 95 (gate 95); owner review build not re-criticised, builder score 94.");
  fs.writeFileSync(refNoteFile, rn);
} else if (!rn.includes("Final build (owner review 2027-01-02)")) {
  throw new Error("finalize-r6: reference note final line missing");
}
console.log("finalize-r6: facts, ledger, references updated");
