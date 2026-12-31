# Start a new shop site: step by step

The short runbook. Follow it top to bottom. Read the detail file when the step says so. Do not skip the facts ledger or the photo score; those two prevent almost every failure found in the 31 Dec audit.

## Before you type

Answer these 4 questions in one line each:

1. Shop name, trade, town:
2. Does it have at least 3 good photos, or 1 excellent photo plus real facts? (If neither, pick a type-led or service-led direction and keep photos small or skip the shop.)
3. What is the customer's main action? (call, book, directions, quote)
4. What will Colin show the owner on his phone?

If question 2 has no answer, stop and pick a different shop. Weak photos sank the flooring, drywall and plaster cases.

## Step 1. Facts first (30 minutes)

1. Open the Google listing, the shop's own site and its booking page. Copy real values into `leads/<slug>-facts.md` using the template in `07-content-business.md`.
2. Get: name, trade, address, phone, rating and count, hours, services (with plain descriptions), prices only if real, 3+ real reviews, booking link, email if real, area served, years or credentials only if sourced.
3. Mark NOT FOUND. Never fill a gap with a guess.
4. Done when: every fact has a source and date, and conflicts are written down.

**Prompt:** "Business research" in `10-prompt-library.md`.

## Step 2. Photos next (45 minutes)

1. Collect every usable photo at full size. Record source and real pixel size.
2. Score each photo with the 10-criterion score in `04-photography.md`.
3. Pick the hero only if it scores 24+/30 and 4+/5 direction fit and the subject is complete at 1440 and 390. Otherwise choose a type-led or service-led direction.
4. Crop the hero for desktop and phone from the full source. Run the rest through the grade.
5. Done when: hero, support, gallery and rejected lists are written, with reasons.

**Prompt:** "Photo evaluation" in `10-prompt-library.md`. **Tool:** `tools/photo/photo.mjs`.

## Step 3. Pick the direction (15 minutes)

1. Fill the 8-input scorecard in `02-design-directions.md`.
2. Read the last 10 rows of `ledger.md`.
3. Pick ONE primary direction A to H and at most one supporting mode. Write the design brief block.
4. Check repetition: same direction twice in the last 5 pages, or same hero pattern in the same trade and town, means change the pattern or pick the next best direction.
5. Done when: one direction and one core hero pattern are written with evidence and an anti-goal.

**Prompt:** "Design direction" in `10-prompt-library.md`.

## Step 4. Open at least 3 real references (25 minutes)

1. Use `03-reference-library.md`: Shelf 1 (bank2 live sites), Shelf 2 (saved gallery references), gallery tag pages for the trade, and 1 to 2 real local competitors.
2. Open every URL today at 1440 and 390. Write what is good, the principle to adapt, and what not to take. Save screenshots in `docs/references/`.
3. Done when: 3+ references are written in the design plan, each mapped to a section of this page.

**Prompt:** "Reference analysis" in `10-prompt-library.md`.

## Step 5. Content plan, page composition plan, type and colour (45 minutes)

1. Write the content plan and copy deck with `07-content-business.md`: every section's job, the facts it uses (ledger IDs), the exact copy, and the confirmed and N/A sections.
2. Pick faces and colours from the shop's evidence with `05-typography-colour.md`. Check the last ledger rows for the same pairing in this trade.
3. Art-direct the whole page from top to bottom with the template in `02-design-directions.md` section 5 and the rules in `06-layout-composition.md`: one row per section with its job, facts, named composition, presentation type (`07-content-business.md` section 4), relationship and transition, ground and density. No two consecutive sections share a composition or ground; no composition or ground more than twice; any pattern from the dump list in `06` section 3 gets a written justification.
4. Wireframe the first screen at 390 and 1440. Check the rhythm strip, the narrative (beginning, middle, end) and the content gate in `07-content-business.md`. Density follows the information; the last section is the visit/contact conclusion.
5. Done when: the content plan, page composition plan, design brief and type/colour block are complete and pass the plan review at the end of `02-design-directions.md` section 5.

**Prompts:** "Content plan and copy deck" and "Page composition plan" in `10-prompt-library.md`.

## Step 6. Build (2 to 4 hours)

1. Create `looks/<slug>/index.html` with local `assets/fonts/` and `assets/img/`.
2. Copy shared parts from `starters/` only where they fit (square button, focus ring, call bar, photo grade). Do not inherit a layout from starters or from another shop.
3. Write the top comment: facts source and IDs, photo files and crops, font files, accent source, grade strength.
4. Build every section from the plan. Real content only. Width and height on every image. Relative paths only.
5. Done when: the page is complete at 1440 with all sections, no placeholders, and reading works without JS.

**Prompt:** "Build" in `10-prompt-library.md`.

## Step 7. Refine desktop, then mobile (80 minutes)

1. Screenshot full page at 1440, 768 and 390 after scrolling.
2. Desktop: fix first screen, line breaks, type/photo interaction, rhythm, alignment, spacing, footer.
3. Mobile: plan the 390 first screen separately (crop, type size, stack order, action). Fix tap sizes, body size, overflow, sticky bar.
4. Done when: no unfinished section; no sideways scroll; hero subject complete at every width; every photo is at or below its real pixels.

**Prompts:** "Desktop refine" and "Mobile refine" in `10-prompt-library.md`. **Tool:** `tools/shot/shot.mjs`.

## Step 8. Technical pass (30 minutes)

1. Run the checklist in `09-technical-qa.md` on the local page: layout, links, text, contrast, images, performance, accessibility, hard rules.
2. Run axe if available. Fix every serious or critical issue.
3. Done when: every technical row passes or has a recorded reason.

## Step 9. Independent critic (25 minutes)

1. Hand the page to a fresh critic (another agent or model, no build history) with the screenshots at 3 widths, live URL, facts ledger, design plan and references. Do not give your own notes or scores.
2. The critic uses `08-critic-rubric.md` and returns the 100-point table plus issues in the required format.
3. If under 85 or any category under its minimum or any critical defect: fix every critical and major issue, re-shoot, run a fresh pass (up to 3 passes).
4. Done when: total 85+, every category at or above its minimum (whole-page composition 9/12 or more), zero critical defects, or a written blocker report to Colin.

**Prompt:** "Independent critic" in `10-prompt-library.md`.

## Step 10. Scroll test (15 minutes)

1. On the finished page (not yet deployed), take full-page screenshots at 1440 and 390 after scrolling so lazy images load.
2. Run rows S1 to S8 in `09-technical-qa.md` section 3 at both widths: default dumps, lists, cards, distinct compositions, repeated information, identity, flow, ending.
3. If any row fails, return to the page composition plan, redesign the failing sections, rebuild, re-run the critic if a composition changed, and repeat the test.
4. Done when: S1 to S8 pass at both 390 and 1440 and the critic scored whole-page composition at 9/12 or more. Do not deploy before this.

**Prompt:** "Final scroll test" in `10-prompt-library.md`.

## Step 11. Deploy and check live (15 minutes)

1. Copy the page and assets to `exports/<slug>/` (or the instructed path) with relative links. Never overwrite a live page without instruction.
2. Commit and push to main. Wait for Pages and CI.
3. Open the live URL with `?v=<random>` at 1440, 768 and 390. Re-check hero crop, images, phone link, booking link, gallery, and repeat the scroll test S1 to S8.
4. Done when: CI is green for the export, live matches local, no broken links or images, and the scroll test passes on the live URL.

**Prompts:** "Final technical audit" and "Final scroll test" in `10-prompt-library.md`.

## Step 12. Show the owner (20 minutes)

1. Open the live page on a phone.
2. Say the one idea, then show 3 things: the work, the way to call or book, the hours and location.
3. Ask for the missing facts (photos, prices, booking link) and say the price: $500 for the first site, $30 a month care.
4. Record the reaction and next step the same day. One follow-up, then stop.

## Special cases

**Weak photos (0 or 1 passing):** choose E (typographic) or C (service-led). Use one photo small (a framed window or band), never full-bleed. Never upscale. When the owner sends better photos, rescore and only then consider A/D.

**Thin facts (few services, no reviews, no hours):** build a short, honest page: first screen, what the shop does (from the listing categories and owner), one real proof point if it exists, visit/contact with the facts you have. Do not pad with slogans. Tell Colin what the owner needs to supply before the demo is shown.

**Existing brand (logo, sign, colours):** sample the palette from it and use its lettering style as the type clue. Do not redesign the logo. Put the real logo or sign photo in the page when it is sharp.

**No real rating or only a few reviews:** leave the rating off the first screen. Use one real review, or a real credential, or a plain statement. Never round up, never invent social proof.

**The shop already has a site:** do not copy its layout. Use its services, hours and booking link as facts, and note what its current site lacks (mobile layout, clear call action, real photos).

## Folder map for one shop

```
leads/<slug>-facts.md              facts ledger
looks/<slug>/index.html            the page (and the working build)
looks/<slug>/raw/                  original photos (not shipped)
looks/<slug>/assets/img/           processed web images
looks/<slug>/assets/fonts/         self-hosted woff2 + licence files
docs/references/<...>.jpg          reference screenshots
docs/system/ledger.md              design row updated
exports/<slug>/                    shipped copy when approved
```

## Definition of done

- [ ] Facts ledger complete, sourced, dated, no invented rows.
- [ ] Photo scores recorded; hero passes 24+/30 and 4+/5 fit; subject complete at 1440, 768, 390.
- [ ] One direction, one hero pattern, recorded in `ledger.md` with repetition check.
- [ ] At least 3 opened references with principles adapted.
- [ ] Type and colour recorded with evidence and contrast checks.
- [ ] Services, hours, area, location, contact/booking, real proof, CTA and footer present where facts exist.
- [ ] Page composition plan complete: every section has its own named composition, no two consecutive sections share a composition or ground, no composition or ground more than twice, no unjustified default dump; every section has a job.
- [ ] Scroll test S1 to S8 pass at 390 and 1440, before deploy and on the live URL.
- [ ] Technical QA: every row passes (or recorded exception).
- [ ] Independent critic: 85+ total, category minimums met (whole-page composition 9/12 or more), zero critical defects.
- [ ] Live URL checked with cache buster at 1440, 768, 390; CI green.
- [ ] Ledger, references index, owner log updated.
