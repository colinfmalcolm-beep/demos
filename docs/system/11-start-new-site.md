# Start a new shop site: step by step

The short runbook. Follow it top to bottom. Read the detail file when the step says so. Do not skip the facts ledger, the pre-build design strategy or the photo art direction; those three prevent almost every failure found in the audits.

## Before you type

Answer these 4 questions in one line each:

1. Shop name, trade, town:
2. Does it have at least 3 good photos, or 1 excellent photo plus real facts? If neither, pick a type-led or service-led direction and keep photos small or skip the shop.
3. What is the customer's main action? (call, book, directions, quote)
4. What will Colin show the owner on his phone?

If question 2 has no answer, stop and pick a different shop. Weak photos sank the flooring, drywall and plaster cases.

## Step 1. Facts first (30 minutes)

1. Open the Google listing, the shop's own site and its booking page. Copy real values into `leads/<slug>-facts.md` using the template in `07-content-business.md`.
2. Get: name, trade, address, phone, rating and count, hours, services (with plain descriptions), prices only if real, 3+ real reviews, booking link, email if real, area served, years or credentials only if sourced.
3. Mark NOT FOUND. Never fill a gap with a guess.
4. Done when: every fact has a source and date, and conflicts are written down.

**Prompt:** "Business research" in `10-prompt-library.md`.

## Step 2. Photos and art direction (45 minutes)

1. Collect every usable photo at full size. Record source and real pixel size.
2. Score each photo with the 10-criterion score and the art-direction line in `04-photography.md`.
3. Decide the intended first-screen composition, then pick the hero that makes it work: 24+/30, 4+/5 direction fit, subject complete at 1440, 1200, 390 and 375. Otherwise choose a type-led or service-led direction.
4. Crop the hero for desktop and phone from the full source. Run the rest through one grade. Vary proportions and placement.
5. Done when: hero, support, gallery and rejected lists are written, with reasons and crop boxes.

**Prompt:** "Photo and crop art direction" in `10-prompt-library.md`. **Tool:** `tools/photo/photo.mjs`.

## Step 3. Pre-build design strategy (20 minutes)

1. Write the one-page design strategy from the business's evidence in `02-design-directions.md` section 1: trade, customers, existing brand, photos, strongest services, competition, conversion goal, personality, anti-goal.
2. Read the last 10 rows of `ledger.md`.
3. Pick ONE primary direction A to H and at most one supporting mode. Write the design brief.
4. Check repeats: same direction plus hero composition, pairing, palette family or service presentation in the same trade and region means change the composition or presentation, or pick the next best direction.
5. Done when: the strategy, one direction, one hero approach and the anti-goal are written with evidence.

**Prompt:** "Pre-build design strategy" in `10-prompt-library.md`.

## Step 4. Open at least 3 real references (25 minutes)

1. Use `03-reference-library.md`: the industry shelves, the design-characteristic index, the trade starting points, fresh live sites, and 1 to 2 real local competitors.
2. Open every URL today at 1440 and 390 (or live-fetch and say so). Write the full note: URL, date, fit, layout and section order, type, photography, colour, navigation, motion, principle to adapt, what not to take, where it shows up. Save screenshots in `docs/references/` when a browser is available.
3. Done when: 3+ references are written in the design plan, each mapped to a section of this page, and no reference is recorded that was not opened.

**Prompt:** "Reference study" in `10-prompt-library.md`.

## Step 5. Copy deck, type, colour and page composition plan (45 minutes)

1. Write the content plan and copy deck with `07-content-business.md`: the owner's voice, every section's job, the facts it uses (ledger IDs), the exact copy, confirmed and N/A sections.
2. Pick faces and colours from the shop's evidence with `05-typography-colour.md`. Display face with character; banned fonts only with the existing-brand exception. Check the last 10 ledger rows for repeats.
3. Choose a presentation from `13-presentation-library.md` for each content type, with the reason in one line.
4. Art-direct the whole page with the template in `02-design-directions.md` section 4 and the rules in `06-layout-composition.md`: one row per section with its job, facts, named composition, presentation choice, relationship and transition, ground and density. Put the one-line reasons for any default pattern from `06` section 3 at the top of the build plan. No two consecutive sections share a composition or ground; no composition or ground more than twice; at least three compositions below the first screen.
5. Check the rhythm strip, the narrative (beginning, middle, end), the content gate and the whole-page rule. Density follows the information; the last section is the visit/contact conclusion.
6. Done when: the copy deck, page composition plan, design brief and type/colour block are complete and pass the plan review.

**Prompts:** "Copy deck" and "Page composition plan" in `10-prompt-library.md`.

## Step 6. Build (2 to 4 hours)

1. Create `looks/<slug>/new/index.html` with local `assets/fonts/` and `assets/img/` (older five-look trials sit at `looks/<slug>/look-N.html` and are legacy).
2. Copy shared parts from `starters/` only where they fit (square button, focus ring, call bar, photo grade). Do not inherit a layout from starters or from another shop.
3. Write the top comment: facts source and IDs, photo files and crops, font files, accent source, grade strength.
4. Build every section from the plan. Real content only. Width and height on every image. Relative paths only.
5. Add SEO metadata: title, description, canonical, Open Graph, LocalBusiness JSON-LD that matches the facts record.
6. Done when: the page is complete at 1440, no placeholders, and reading works without JS.

**Prompts:** "Master design prompt" and "Page build" in `10-prompt-library.md`.

## Step 7. Refine desktop, then mobile (80 minutes)

1. Screenshot full page at 1440, 1200, 768, 390 and 375 after scrolling.
2. Desktop: fix first screen, line breaks, type/photo interaction, rhythm, alignment, spacing, footer; check the 1200 laptop width.
3. Mobile: plan the 390 first screen separately (crop, type size, stack order, action) and check 375. Fix tap sizes, body size, overflow, sticky bar. Check DPR 2 sharpness.
4. Done when: no unfinished section; no sideways scroll; hero subject complete at every width; every photo is at or below its real pixels.

**Prompts:** "Desktop and mobile refine" in `10-prompt-library.md`. **Tool:** `tools/shot/shot.mjs`.

## Step 8. Technical pass (30 minutes)

1. Run the checklist in `09-technical-qa.md` on the local page: layout, scroll test, links, text, images, fonts, performance, accessibility, content, SEO metadata and JSON-LD match, hard rules.
2. Run axe if available. Fix every serious or critical issue.
3. Done when: every technical row passes or has a recorded reason.

**Prompt:** "Technical QA and final scroll test" in `10-prompt-library.md`.

## Step 9. Independent critic (25 minutes)

1. Hand the page to a fresh critic (another agent or model, no build history) with the screenshots at 1440, 1200, 390 and 375, live URL, facts ledger, design strategy, page composition plan with default pattern reasons, presentation choices and reference principles. Do not give your own notes or scores.
2. The critic uses `08-critic-rubric.md` and the five lenses, and returns the 100-point table plus faults in the required format.
3. If under 95, any critical failure, or the whole-page rule broken: fix every critical and major fault, re-shoot, run a fresh pass (up to 3 passes).
4. Done when: total 95+, zero critical failures, whole-page rule met (categories 1 and 2 each at least 12/20), or a written blocker report to Colin.

**Prompt:** "Independent critic" in `10-prompt-library.md`.

## Step 10. Scroll test (15 minutes)

1. On the finished page (not yet deployed), take full-page screenshots at 1440, 1200, 390 and 375 after scrolling so lazy images load.
2. Run rows S1 to S8 in `09-technical-qa.md` section 2 at all four widths: default patterns B1 to B12, lists, cards, distinct compositions, repeated information, identity, flow, ending.
3. If any row fails, return to the page composition plan, redesign the failing sections, rebuild, re-run the critic if a composition changed, and repeat the test.
4. Done when: S1 to S8 pass at all four widths and the critic pass is a 95+ pass with the whole-page rule met. Do not deploy before this.

**Prompt:** "Technical QA and final scroll test" in `10-prompt-library.md`.

## Step 11. Deploy and check live (15 minutes)

1. Copy the page and assets to `exports/<slug>/` (or the instructed path) with relative links. Never overwrite a live page, a `new/` build or an export without instruction. Improvements to an approved page go to a new version path (for example `looks/<slug>/v2/`) and the ledger notes it. The six 31 Dec builds at `looks/<slug>/new/` are live but not yet approved or picked.
2. Commit and push to main through the connected GitHub app. Wait for Pages and CI.
3. Open the live URL with `?v=<random>` at 1440, 1200, 768, 390 and 375. Re-check hero crop, images, phone link, booking link, gallery, metadata, and repeat the scroll test S1 to S8.
4. Done when: CI is green for the export, live matches local, no broken links or images, and the scroll test passes on the live URL.

**Prompts:** "Technical QA and final scroll test" in `10-prompt-library.md`.

## Step 12. Show the owner (20 minutes)

1. Open the live page on a phone.
2. Say the one idea, then show 3 things: the work, the way to call or book, the hours and location.
3. Ask for the missing facts (photos, prices, booking link) and say the price: $500 for the first site, $30 a month care.
4. Record the reaction and next step the same day. One follow-up, then stop.

## Special cases

**Weak photos (0 or 1 passing):** choose E (typographic) or C (service-led). Use one photo small (a framed window or band), never full-bleed. Never upscale. When the owner sends better photos, rescore and only then consider A/D.

**Thin facts (few services, no reviews, no hours):** build a short, honest page: first screen, what the shop does (from the listing categories and owner), one real proof point if it exists, visit/contact with the facts you have. Do not pad with slogans or an FAQ. Tell Colin what the owner needs to supply before the demo is shown.

**Existing brand (logo, sign, colours):** sample the palette from it and use its lettering style as the type clue. Do not redesign the logo. Put the real logo or sign photo in the page when it is sharp.

**No real rating or only a few reviews:** leave the rating off the first screen and out of the JSON-LD `aggregateRating`. Use one real review, or a real credential, or a plain statement. Never round up, never invent social proof.

**The shop already has a site:** do not copy its layout. Use its services, hours and booking link as facts, and note what its current site lacks (mobile layout, clear call action, real photos).

## Folder map for one shop

```
leads/<slug>-facts.md              facts ledger
looks/<slug>/new/index.html        the page (current build path)
looks/<slug>/new/assets/img/       processed web images
looks/<slug>/new/assets/fonts/     self-hosted woff2 + licence files
looks/<slug>/raw/                  original photos (not shipped)
docs/references/<...>.jpg          reference screenshots
docs/system/ledger.md              design row updated
exports/<slug>/                    shipped copy when approved
```

## Definition of done

- [ ] Facts ledger complete, sourced, dated, no invented rows.
- [ ] Photo scores and art direction recorded; hero chosen by the intended composition; 24+/30 and 4+/5 fit; subject complete at 1440, 1200, 390, 375; proportions and placement varied.
- [ ] Pre-build design strategy written; one direction, one hero approach, recorded in `ledger.md` with the repeat check.
- [ ] At least 3 opened references with full notes and principles adapted.
- [ ] Type and colour recorded with evidence, character, contrast checks and no repeats from the ledger.
- [ ] Presentation chosen for each content type from `13-presentation-library.md`, with the reason.
- [ ] Services, hours, area, location, contact/booking, real proof, CTA and footer present where facts exist.
- [ ] Page composition plan complete: every section has a reason to exist and its own named composition; no two consecutive sections share a composition or ground; no composition or ground more than twice; default pattern reasons at the top; whole page closes.
- [ ] SEO metadata complete: title, description, canonical, Open Graph, LocalBusiness JSON-LD matching the facts record.
- [ ] Scroll test S1 to S8 pass at 1440, 1200, 390 and 375, before deploy and on the live URL.
- [ ] Technical QA: every row passes (or recorded exception), including named widths, DPR 2, no-JS, keyboard, focus, reduced motion, font loading.
- [ ] Independent critic: 95+ total, zero critical failures, whole-page rule met.
- [ ] Live URL checked with cache buster at 1440, 1200, 768, 390 and 375; CI green.
- [ ] Ledger, references index, owner log updated.
