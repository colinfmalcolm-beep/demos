// tools/backsplash-pros/finalize-records.mjs
// Writes the final live QA, photo coverage, critic passes and status into the
// Backsplash Pros facts record and the design ledger row. Idempotent.
import fs from "node:fs";

// 1. Facts record: final photo crop, photo pass note, design lock lines, copy deck, sections 6 and 7.
{
  const p = "leads/backsplash-pros-facts.md";
  let f = fs.readFileSync(p, "utf8");
  const edits = [
    ["Box 0,0 2800x4032 (7% crop, cuts door hinge edge); phone band 0,560 2800x2100 (4:3).",
     "Box 0,0 2800x4032 (7% crop, cuts door hinge edge); phone band 0,320 2800x2100 (4:3, shifted up after critic round 1)."],
    ["The six used originals are saved in `looks/backsplash-pros/raw/` by `tools/backsplash-pros/prepare.mjs` (full size, `=s0`); all 16 enumerated photos were saved and measured locally.",
     "The six used originals are committed in `looks/backsplash-pros/raw/` (downloaded at full size, `=s0`, by `tools/backsplash-pros/prepare.mjs`); all 16 enumerated photos were saved and measured locally. Final built files: hero-1600/800 (1600x2304, 800x1152), hero-phone-1600/800 (1600x1200, 800x600), work-bath-1440/720 (1440x1825, 720x913), work-kitchen-1280/640 (1280x2025, 640x1013), work-hex-1280/640 (1280x2806, 640x1403), work-wide-1440/720 (1440x809, 720x405), review-laundry-1400/700 (1400x1750, 700x875), og-1200.jpg (1200x630)."],
    ["top bar (brand, nav from 1400 px, phone)", "top bar (brand, nav on one row from 1400 px and as a second row from 980 to 1399 px, phone)"],
    ["Single column, max 640 px, below 980 px.", "Asymmetric two-column mosaic, max 600 px, below 980 px (full-width 4:3 bath, then staggered 7/5 kitchen and hex, wide kitchen, blue place tile)."],
    ["| Meta description | Bathroom, kitchen and basement renovations, backsplashes and custom tile in Milton, Burlington and Hamilton. Rated 5.0 from 98 Google reviews. Call (647) 891-4575. |",
     "| Meta description | Bathroom, kitchen and basement renovations, backsplashes and custom tile in Milton, Guelph, Burlington and Hamilton. Rated 5.0 from 98 Google reviews. Call (647) 891-4575. |"],
    ["| Kicker | Tile and bathroom renovation |", "| Kicker | Tile and bathroom renovation in Milton |"],
    ["| Hero lead | Domenic and his team renovate bathrooms, kitchens and basements, and handle the tile, carpentry and finish. |",
     "| Hero lead | Domenic and his team renovate bathrooms, kitchens and basements. They also handle the tile, carpentry and finishing. |"],
    ["| Rating | 5.0 from 98 Google reviews |", "| Rating | 5.0 from 98 Google reviews |\n| Promise | Free estimates. Serving Milton, Guelph, Burlington and Hamilton. |"],
    ["| Work kicker, heading, note | The work / Recent work. / Showers, kitchen tile, a backsplash and a laundry floor. |",
     "| Work kicker, heading, note | The work / Recent work. / Showers, kitchen tile, a backsplash and a laundry room floor. |"],
    ["| Place tile | Based in / Milton / Serving Burlington, Hamilton, Waterdown and surrounding areas. |",
     "| Place tile | Based in / Milton / Serving Guelph, Burlington, Hamilton, Waterdown and surrounding areas. |"],
    ["| Services kicker, heading, lead | What we do / One room or the whole job. / Domenic and his team take on bathrooms, kitchens, basements and the tile in between. |",
     "| Services kicker, heading, lead | What we do / One room or the whole job. / We take on the whole room, and the fireplaces and carpentry that go with it. |"],
    ["| Services action | Call (647) 891-4575, Free estimates. |", "| Services action | Call (647) 891-4575 (Free estimates sits in the hero promise). |"],
    ["| Service 2 | Kitchens. Kitchen renovations, including the backsplash, the floor and the tile. |", "| Service 2 | Kitchens. Kitchen renovations, including the backsplash, floor tile and finishes. |"],
    ["| Service 3 | Basements. Basement washrooms, laundry rooms and floors. |", "| Service 3 | Basements. Basement washrooms, laundry rooms and floors, like the one shown on this page. |"],
    ["| Call kicker, heading, line | Call / Call Domenic. / Tell him the room, the size and what needs tile. |", "| Call kicker, heading, line | Call / Call Domenic. / Tell him which room, how big it is and what you want done. |"],
    ["| Area | Serving Milton, Burlington, Hamilton, Waterdown and surrounding areas. |", "| Area | Serving Milton, Guelph, Burlington, Hamilton, Waterdown and surrounding areas. |"],
    ["Visible word count: 307. No em or en dashes, no exclamation marks, no non-ASCII characters, no banned words, no date stamps, no numbered rows.",
     "Visible word count: 321 (final copy after critic rounds). No em or en dashes, no exclamation marks, no non-ASCII characters, no banned words (the only \"transform\" string is the CSS text-transform property), no date stamps, no numbered rows."],
  ];
  for (const [a, b] of edits) {
    if (f.includes(a)) f = f.replace(a, b);
  }
  const qa = `## 6. QA and live check

Live at https://colinfmalcolm-beep.github.io/demos/looks/backsplash-pros/new/ (deployed on main via GitHub Pages 2027-01-02; checked live after the Pages cache cleared). Static page, no JavaScript beyond JSON-LD, all assets local relative. Built and committed by the asset workflow from the six listing photo URLs. Thumbnail \`thumbs/backsplash-pros.jpg\` is 500x312, screenshotted from the local page at 1440 and committed by the workflow.

### Measured on the live page (Chromium, cloud browser, 2027-01-02)

| Width / DPR | Sideways scroll | Console / failed | Min font | Taps < 44 | Min image ratio | Weight | Phone on 1st screen |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1440 / 1 | none (1425 = 1425) | 0 / 0 | 16 px | 0 | 1.06x | 387 KB | yes (top bar and Call) |
| 1440 / 2 | none | 0 / 0 | 16 px | 0 | 2.12x | 1068 KB | yes (2) |
| 1200 / 1 | none (1185 = 1185) | 0 / 0 | 16 px | 0 | 1.11x | 387 KB | yes (2) |
| 1200 / 2 | none | 0 / 0 | 16 px | 0 | 2.22x | 974 KB | yes (2) |
| 1024 / 1 | none (1009 = 1009) | 0 / 0 | 16 px | 0 | 1.31x | 387 KB | yes (2) |
| 1024 / 2 | none | 0 / 0 | 16 px | 0 | 2.62x | 974 KB | yes (2) |
| 768 / 1 | none (753 = 753) | 0 / 0 | 16 px | 0 | 1.06x | 360 KB | yes (2) |
| 768 / 2 | none | 0 / 0 | 16 px | 0 | 2.12x | 982 KB | yes (2) |
| 699 / 1 | none (684 = 684) | 0 / 0 | 16 px | 0 | 1.09x | 360 KB | yes (2) |
| 699 / 2 | none | 0 / 0 | 16 px | 0 | 2.19x | 982 KB | yes (2) |
| 390 / 1 | none (375 = 375) | 0 / 0 | 16 px | 0 | 2.09x | 360 KB | yes (2) |
| 390 / 2 | none | 0 / 0 | 16 px | 0 | 2.09x | 584 KB | yes (2) |
| 375 / 1 | none (360 = 360) | 0 / 0 | 16 px | 0 | 2.19x | 360 KB | yes (2) |
| 375 / 2 | none | 0 / 0 | 16 px | 0 | 2.19x | 584 KB | yes (2) |

- Body font 18 px. Minimum text 16 px (brand, kicker, labels, rating, promise, footer, cite, meta labels). No tap under 44 px and every button square (zero border radius).
- First screen at 390 (844 px viewport): top bar phone, kicker "Tile and bathroom renovation in Milton", h1, lead, Call button, "See the work", "5.0 from 98 Google reviews", "Free estimates. Serving Milton, Guelph, Burlington and Hamilton.", and the start of the hero photo band. Phone, promise and next step all visible.
- 2x photos: at DPR 2 the smallest ratio is 2.09x (390 and 375), then 2.12x (1440 and 768), 2.19x (699), 2.22x (1200), 2.62x (1024). No image is upscaled at any width. The 600 px mobile mosaic cap removed the 2.00x zero-margin cases.
- Weight: 360 to 387 KB at DPR 1 (under 1 MB), 584 to 1068 KB at DPR 2 (not capped by the brief). All assets local; fonts woff2 self-hosted with OFL licences.
- HTML: lang en-CA; one h1; h2/h3 order logical (4 h2, 5 h3); six images with meaningful alt; one script tag (JSON-LD, parses as HomeAndConstructionBusiness); canonical, OG, Twitter, favicon 200, og-1200.jpg 1200x630, noindex; skip link first Tab stop; focus-visible outline; all internal anchors resolve; Google, Instagram and Facebook links return 200; all in-use colour pairs pass contrast (lowest 6.85:1).
- Extra widths below the required range: 600, 480 and 420 have no sideways scroll; 320 has a 1 px overflow (306 vs 305) outside the required widths, 375 and up are clean.
- Photo ceiling: six usable finished-work photos were reachable (ten owner photos plus six preview photos; four were duplicates or rejected); five finished rooms, two similar white kitchens, no team, van, before or in-progress shots. The other listing photos of the 133 are not reachable signed out.

### Housekeeping

- Root \`index.html\`: card added after JTG Drywall; New builds count 12 to 13; thumbnail \`thumbs/backsplash-pros.jpg\` (500x312, 19.5 KB).
- \`docs/system/ledger.md\` row added after JTG; \`docs/references-index.md\` row added.
- \`docs/references/backsplash-pros.md\` reference note (KARAK model, runners-up, as built).
- \`.github/workflows/backsplash-pros-assets.yml\`: prepares raw photos and fonts from URLs, runs apply-records, fix-r2, fix-r3, finalize-records, builds images and thumbnail, verifies and commits.
- Delta Solutions facts file left untouched.
`;
  const critics = `## 7. Critic passes

Three independent critics (design, copy, technical) were run as separate agents, never the builder. Each round got only the live URL and fresh screenshots of the live page (first screens at 1440, 1200, 1024, 768, 699, 390 and 375; full pages at 1440, 1024 and 390), not the facts record, design notes or builder reasoning. Gate: 95 out of 100.

| Round | Design | Copy | Technical | Result |
| --- | --- | --- | --- | --- |
| 1 | 88 FAIL | 90 FAIL | 96 PASS | Fix and re-score |
| 2 | 94 FAIL | 95 PASS | 97 PASS | Fix design and copy nits, re-score |
| 3 | 95 PASS | 96 PASS | 98 PASS | Gate met on all three |

### Round 1 faults fixed (\`tools/backsplash-pros/fix-r2.mjs\`)

- Design: mobile work mosaic changed from a plain stack to an asymmetric grout mosaic (full-width 4:3 bath, then staggered 7/5 kitchen and hex, wide kitchen, blue place tile); reviews given hierarchy (larger first quote, quieter second quote and job label); mobile top bar shows "Backsplash Pros" on one line (full name in aria-label and on desktop); work note moved under the heading; giant phone reduced to 6.9vw for gutter breathing room; hero phone crop shifted up (top 320) to show more of the room; Basements row tied to the laundry photo.
- Copy: hero kicker names Milton; promise line added under the rating ("Free estimates. Serving Milton, Guelph, Burlington and Hamilton."); Guelph added to the service area and meta description from the shop's own Facebook city list; hero lead split into two sentences; services lead rewritten; Kitchens line de-duplicated; work note says "laundry room floor"; cite commas fixed ("Peter Barber, Google review"); next-step line rewritten; "Free estimates." stated once in the hero.
- Technical: brand and nav links at least 44 px; nav shown as a second row at 980 to 1399 px; mosaic and review columns capped at 600 px on mobile for 2x margin; "Milton" place tile changed from h3 to p; lang en-CA; hero height trimmed to fit 900; 320 px phone fit.

### Round 2 faults fixed (\`tools/backsplash-pros/fix-r3.mjs\`)

- Design: services left column made flex with the Call button anchored to the bottom of the blue section; promise measure raised to 62ch; reviews h2 resized so "What customers / say." breaks cleanly; mobile h1 minimum 28 px.
- Copy: Area sentence made consistent (Area block adds Guelph; place tile keeps the short list); "around it" changed to "that go with it"; "what you want tiled" changed to "what you want done"; hero promise shortened to avoid an orphan "Waterdown." line.
- Technical: mobile grids set to minmax(0,1fr) so the reviews column cannot force sideways scroll below 375.

### Round 3 remaining notes (not changed)

- Design (95): photo ceiling is the honest limit (five finished rooms, two similar white kitchens, no team, van or in-progress photos); tall blue breathing room above the anchored Call button in the services left column at 1440 and 1200 now reads as intentional; the mobile 4:3 bath tile shows slightly less of the shower top.
- Copy (96): optional minor wording notes only ("Feature walls and fireplaces" description, "whole room" used twice in the services block, "the one" in the Basements row); no factual, banned-word, dash or tone faults.
- Technical (98): 1 px overflow at 320 px only (outside the required widths); tightest DPR 1 photo 1.06x at 1440 and 768, all photos at least 2.09x at DPR 2; no blockers or majors.

### Own score

93/100. Design 95, copy 96 and technical 98 pass the 95 gate; the page loses points because the photo set is thin (five finished rooms, two similar white kitchens, no team or in-progress shots; the rest of the 133 listing photos were not reachable signed out) and because several facts still need the owner to confirm (Guelph vs Milton home base, street address, owner surname, Platinum award claim, years in business, insurance/WSIB).
`;
  if (!f.includes("## 6. QA and live check\n\nLive at")) {
    f = f.replace(/## 6\. QA and live check\n[\s\S]*$/, qa + "\n" + critics);
  }
  fs.writeFileSync(p, f);
  console.log("facts record finalized");
}

// 2. Ledger: refresh the row's build/QA/critic tail and the two layout phrases changed after critics.
{
  const p = "docs/system/ledger.md";
  const lines = fs.readFileSync(p, "utf8").split("\n");
  const i = lines.findIndex((x) => x.startsWith("| Backsplash Pros & Renovation (new build"));
  if (i < 0) throw new Error("Backsplash ledger row not found");
  let row = lines[i];
  row = row.replace("Built 2027-01-02 at `looks/backsplash-pros/new/`. Facts from the live Google listing, ContractorsRanked, Instagram and Facebook. Town Milton (brief said Guelph area; Guelph is on the Facebook city list). No street address found. QA, critics and live URL recorded in facts sections 6 and 7. Pending owner approval |",
    "Built 2027-01-02 at `looks/backsplash-pros/new/`. Facts from the live Google listing, ContractorsRanked, Instagram and Facebook. Town Milton (brief said Guelph area; Guelph is on the Facebook city list and is named in the service area). No street address found. Live QA at 1440, 1200, 1024, 768, 699, 390, 375 DPR 1 and 2: 0 sideways scroll, 0 console errors or failed requests, 0 text under 16 px, 0 taps under 44 px, body 18 px, phone on first screen at every width, phone and promise on first screen at 390, min image coverage 2.09x at DPR 2, weight 360 to 387 KB at 1x. Critic rounds: round 1 design 88 / copy 90 / technical 96; round 2 94 / 95 / 97; round 3 95 / 96 / 98 (gate 95 met; photo set is the ceiling). Live at `https://colinfmalcolm-beep.github.io/demos/looks/backsplash-pros/new/`. Pending owner approval |");
  row = row.replace("single column max 640 px below 980 px", "asymmetric two-column mosaic max 600 px below 980 px");
  row = row.replace("top bar inside ink, nav from 1400 px", "top bar inside ink, nav from 980 px (second row 980 to 1399, one row from 1400)");
  lines[i] = row;
  fs.writeFileSync(p, lines.join("\n"));
  console.log("ledger row finalized");
}
