# Master workflow, start to finish

One page for one local shop. 21 stages. Each stage says what it produces, what is checked, and what must be true before the next stage starts. Time boxes are targets for one builder with an AI assistant; they are not deadlines.

## Who does what

| Role | Who | Does | Never does |
|---|---|---|---|
| Builder | One chat or one agent | Research, photos, strategy, plan, build, refine, fix | Score its own page for the gate |
| Critic | A fresh agent or a different model with no build history | Opens the rendered page, scores with the rubric and the five lenses, writes faults in the required format | Edit the page, see the builder's notes or scores |
| Owner | Colin | Approves the direction when there is a real fork, shows the page to the shop, records the reaction | Approves a page with unverified facts |
| Shop owner | The business | Supplies photos, confirms facts, gives reactions | Nothing technical |

## Efficiency rules

- Never build more than one full page. If two directions are genuinely close after the strategy, build first screens only for both, pick one, delete the other.
- Plan the whole page before building. Do not add a section that has no row in the page composition plan.
- Never do a stage twice unless its input changed. A photo swap reopens photo score and hero crop only, not research.
- Reuse the shared parts in `starters/` (buttons, focus ring, call bar, photo grade, CI, screenshot tool). Do not inherit a layout from starters or from another shop.
- Write facts once in the ledger, then copy them from the ledger to the page.
- Time box research at 30 minutes. If a fact cannot be found in 10 minutes, mark it NOT FOUND and move on. The page can ship without it.
- Stop polishing when the independent score is 95 or more and the latest pass gained under 1 point. Report what is left instead of circling.
- No stage exists to make the builder feel finished. If a stage produces nothing the next stage uses, cut it for this shop.

## Stage 1. Discovery and selection

**Produce:** a one-line candidate card: shop name, trade, town, listing URL, photo count, why it is a good demo.

**Check:** the shop has at least 3 usable photos at 1200px or wider, or 1 exceptional photo plus strong facts for a type-led direction. The shop is real, local enough for Colin to visit, and has a Google listing with a phone number.

**Gate:** the candidate is worth 4 to 6 hours of work. Drop shops with only tiny or blurry photos and shops with no reachable photo source.

**Time box:** 15 minutes per candidate. **File:** `02-design-directions.md`.

## Stage 2. Business research

**Produce:** `leads/<slug>-facts.md`, the facts ledger (template in `07-content-business.md`). Every row: fact, exact value or quote, source URL, date read, status (verified / not found / conflict).

**Check:** name, trade/category, address, phone, rating and review count, hours, services and at least 3 real reviews if they exist. Services are checked against the shop's own site and booking page, not the listing alone. Photos are counted and their source is written down.

**Gate:** the ledger has no invented row and no "assumed" row. Each confirmed fact has a source and a date. Conflicts are written down, not smoothed over.

**Time box:** 30 minutes. **Prompt:** "Business research" in `10-prompt-library.md`.

## Stage 3. Competitor research

**Produce:** 3 real competitors (same trade, same or nearby region) with URL, what their site leads with, and one thing customers clearly expect from the trade (for example: emergency phone, free estimate, menu, booking, before/after).

**Check:** each competitor URL is opened, not remembered. Record what they do well and one gap the shop can fill with real facts.

**Gate:** the design strategy can name one trade expectation the page must meet and one thing the shop has that competitors do not show.

**Time box:** 20 minutes. **Files:** `03-reference-library.md`.

## Stage 4. Photo collection and art direction

**Produce:** raw photos saved under `looks/<slug>/raw/` with a source note; a photo score sheet for every candidate (template in `04-photography.md`); an art-direction line for each candidate against the planned screen; a shortlist with roles: hero, support, gallery, reject, with reasons.

**Check:** real pixel size of every photo, measured. Sharpness, light, clutter at edges, subject completeness, desktop and phone crop potential. No upscaling. No stock, no AI, no other shop's work. The hero is chosen by the intended composition, not by pixel count alone.

**Gate:** the hero scores at least 24 of 30 on the photo score, 4 of 5 on direction fit, and passes the hero crop test on the subject (full haircut, full face, full product, full room edge) at 1440, 1200, 390 and 375. If no photo passes, the direction changes to type-led (E) or service-led (C) and the photo plan is rewritten. Never force a failed photo into a hero.

**Time box:** 45 minutes. **Prompt:** "Photo and crop art direction" in `10-prompt-library.md`. **Tool:** `tools/photo`.

## Stage 5. Content collection

**Produce:** the section content in the ledger: services with one or two plain sentences each, prices only if real, 2 to 4 real reviews trimmed without changing words, hours, area served, contact and booking links, FAQs if real questions exist.

**Check:** every number, name, year, price, qualification and claim has a source. Reviews are verbatim or trimmed with "..." and attributed as they appear on the source. Hours match the source date.

**Gate:** every section in the plan has its facts available or is marked NOT AVAILABLE and will be left out. No placeholder text survives this stage.

**Time box:** 30 minutes. **File:** `07-content-business.md`.

## Stage 6. Pre-build design strategy

**Produce:** the one-page design strategy (`02-design-directions.md` section 1): trade, customers, existing brand, photos, strongest services, competition, conversion goal, personality, anti-goal. Then the design brief: primary direction (A to H), one supporting mode at most, the customer's job in one sentence, the main conversion goal, the evidence for the direction, the anti-goal and the ledger repeat check.

**Check:** the strategy is written from evidence, not aspiration. Read the last 10 rows in `ledger.md`. If the same direction plus hero composition, pairing, palette family or service presentation was used on a shop in the same trade and region, change the composition or the presentation, or pick the next best direction. If the fit is equal, prefer the new choice.

**Gate:** one direction and one hero approach are chosen and written down with the strategy. No "we will see" and no five parallel looks.

**Time box:** 20 minutes. **Prompt:** "Pre-build design strategy" in `10-prompt-library.md`. **Files:** `02-design-directions.md`, `ledger.md`.

## Stage 7. Reference selection

**Produce:** 3 to 5 real references in the design plan. Each: URL, date opened, industry or fit, layout and section order, typography, photography, colour, navigation, motion, the principles to adapt, and what NOT to take. Save a 1440 and 390 screenshot in `docs/references/<slug>-<name>-<date>.jpg` when a browser is available.

**Check:** every URL opened today and answers. Each reference maps to a different job (for example: one for composition, one for type or photography, one for the trade or customer situation). No reference is copied wholesale. No reference is recorded that was not opened.

**Gate:** at least 3 references opened and recorded from the bank in `03-reference-library.md` or fresh live checks, at least one from the same trade or customer situation, and the plan names the single section that will use each principle.

**Time box:** 25 minutes. **Prompt:** "Reference study" in `10-prompt-library.md`. **File:** `03-reference-library.md`.

## Stage 8. Type and colour

**Produce:** two faces (display and body) or one family, with weights, roles and fallback; the colour roles as hex values with contrast checks; the accent and its use rule; the source evidence for both (sign, photo, interior, product, owner's existing brand); the type scale for this page.

**Check:** all body text 16px or more. Display line length and mobile size tested with the real headline. Body measure 45 to 75 characters. Contrast: 4.5:1 for body and small text, 3:1 for large text and UI, 7:1 for display text over photos. Accent comes from the shop, not a theme. No purple gradient. Fonts are licensed for self-hosting (licence file included). The display face has character; banned fonts are used only with the existing-brand exception. The palette and pairing are not repeats from the last 10 ledger rows in the same trade.

**Gate:** the choices are recorded in `ledger.md` with the reason. The display face is not a reflex choice from the last shops in the same trade.

**Time box:** 20 minutes. **Files:** `05-typography-colour.md`, `ledger.md`.

## Stage 9. Content plan and page composition plan

**Produce:** first the content plan and copy deck (section list with each section's job and facts, confirmed and N/A sections, exact copy). Then the page composition plan with the template in `02-design-directions.md` section 4: the first screen at 390 and 1440, then one row per section with its job, facts (ledger IDs), named composition, presentation choice from `13-presentation-library.md` with the reason, relationship to the section above and below, transition out, ground and density. At the top, the one-line reasons for any default pattern from `06-layout-composition.md` section 3. Add the mobile reflow order and the motion plan.

**Check:** every section after the first screen has a composition of its own, chosen for its content, and a reason to exist. No two consecutive sections share a composition or ground, and no composition or ground appears more than twice. Any default pattern has a one-line reason at the top of the build plan. The page has a beginning, middle and end; the last section is the visit/contact conclusion. The first screen carries what the shop sells, where it is, one primary action, and one proof point if real proof exists. The gallery pattern suits the number of good photos. All key facts are reachable within two phone screens of scroll.

**Gate:** the plan covers every confirmed fact that matters to the customer, every section has a named composition, and the rhythm strip shows no repeated pattern that breaks the rules. Nothing is built that is not in the plan.

**Time box:** 25 minutes. **Prompts:** "Copy deck" and "Page composition plan" in `10-prompt-library.md`. **Files:** `02-design-directions.md`, `06-layout-composition.md`, `13-presentation-library.md`.

## Stage 10. Build

**Produce:** the page file at `looks/<slug>/index.html` (or the agreed path), with local fonts, local images, inline or local CSS, relative paths, width/height on every image, the page comment block (facts source, photos, fonts, colours), SEO metadata and LocalBusiness JSON-LD (see Stage 20 and `09-technical-qa.md` section 10), and a first pass on all sections.

**Check:** the source comment records facts, photo files and crops, font files and the accent source. The page opens from a local server without console errors. Section shapes follow the plan. No section is a default pattern without its one-line reason at the top of the plan.

**Gate:** every section is present at 1440, content is real, no placeholder. The page works with JavaScript disabled for reading (no content gated by scripts).

**Time box:** 2 to 4 hours. **Prompt:** "Master design prompt" and "Page build" in `10-prompt-library.md`.

## Stage 11. Interactions

**Produce:** only the movement the page needs: hero photo settle, one section entrance, hover and focus states, gallery scroll or snap, mobile call bar if it does not cover content. All from the toolkit in `06-layout-composition.md`.

**Check:** reduced motion removes movement. Keyboard focus is visible on every link and control. Nothing moves position on hover. No parallax, 3D, scroll-jacking, auto-carousel, looping decoration. A preloader, if used at all, is an overlay, under 1.0s, shown once per session, and never blocks a click. Reveal styles never hide content when JS is off.

**Gate:** the page is fully usable with every script turned off; motion adds polish, not function.

**Time box:** 30 minutes.

## Stage 12. Desktop refinement

**Produce:** screenshots at 1440x900 and 1200x800, plus 768x1024, full page, after scrolling lazy images. A fixed list from the critic pass, applied.

**Check:** the first screen at 1440 and 1200, hero composition, headline size and line breaks, photo and type interaction, column alignment, measure, spacing, footer. Then the whole page against the composition plan: each section keeps its named composition, seams and transitions read as planned, no unreasoned default block. No horizontal scrollbar. No orphan words. Images sharp at their display size.

**Gate:** the full desktop page has no unfinished section and no duplicated fact block; the 1200 laptop width does not break.

**Time box:** 40 minutes. **Prompt:** "Desktop and mobile refine" in `10-prompt-library.md`. **Tool:** `tools/shot`.

## Stage 13. Mobile refinement

**Produce:** screenshots at 390x844 and 375x667, plus 360x780, full page. The mobile-specific composition: hero crop, type sizes, section order, call bar, tap targets.

**Check:** the hero photo is composed for a tall frame (subject whole, no cut haircut), headline fits without a single word on its own line unless intended, taps 44px or more, body 16px or more, no sideways scroll, no covered buttons, gallery usable by thumb, phone number and address easy to find, nothing under 15px of horizontal padding. The 390 page is not a stack of identical blocks: each section keeps its composition in the reflow. DPR 2 photos sharp.

**Gate:** the phone page could be shown to the owner as is. If the desktop page and phone page feel like two designs, fix the phone layout, not just the widths.

**Time box:** 40 minutes. **Prompt:** "Desktop and mobile refine" in `10-prompt-library.md`.

## Stage 14. Accessibility

**Produce:** a short a11y note in the page comment or report: contrast ratios checked, focus order, alt text, heading order, language, reduced motion, tap sizes.

**Check:** run axe (tools/ci or browser extension). Fix every serious or critical issue. Every image has meaningful alt text or empty alt if decorative and redundant. One h1. Landmarks: header, nav, main, footer. Links say where they go (not "click here"). Phone link `tel:`, email `mailto:`. Booking and directions links open correctly. Focus ring visible on dark and light grounds. Keyboard reaches every control in order with no trap.

**Gate:** zero serious or critical axe issues; contrast, keyboard focus and tap sizes pass with measured values, not by eye.

**Time box:** 20 minutes. **File:** `09-technical-qa.md`.

## Stage 15. Performance and metadata

**Produce:** measured numbers: transfer size, largest files, LCP, CLS, Lighthouse mobile performance if available, and a list of fixes applied. Complete SEO metadata: title, description, canonical, Open Graph, LocalBusiness JSON-LD matching the facts ledger.

**Check:** budgets in `09-technical-qa.md`: first view under 600 KB, whole page under 1.5 MB (target 1.0 MB), hero under 250 KB, each gallery image under 300 KB and lazy-loaded, fonts only the weights used, width/height on every image, no layout shift. Metadata rows E1 to E9 in `09-technical-qa.md` section 10 pass.

**Gate:** at least: no single image over 400 KB, no 4 large gallery images loading on first paint, hero preloaded or `fetchpriority="high"`, CLS under 0.1, Lighthouse performance 70+ on mobile (the CI floor is 50; the builder's floor is 70; below 70 needs a written reason), JSON-LD matches the ledger field by field.

**Time box:** 20 minutes. **Tool:** `tools/ci/run.mjs --only <slug>` when the page is an export; DevTools otherwise.

## Stage 16. Independent criticism

**Produce:** a critic report: 100-point rubric table with each category score and total, the verdict (pass at 95+, zero critical failures, whole-page rule met), the five lenses, then every fault in the required format: location, actual problem, why it matters, exact correction, verify.

**Check:** the critic is not the builder, works from fresh screenshots at 1440, 1200, 390 and 375 plus the live URL, receives the facts ledger, the design strategy, the page composition plan with its default pattern reasons, the presentation choices and the reference principles, and does not see the builder's notes or scores. The critic must scroll the whole page and open the phone view. No automatic cap for a legitimate design choice; no bonus for minimalism or complexity.

**Gate:** a pass needs 95/100 or more, zero critical failures, and the whole-page rule met (categories 1 and 2 each at least 12/20). Anything else goes to Stage 17.

**Time box:** 20 to 30 minutes. **Prompt:** "Independent critic" in `10-prompt-library.md`. **File:** `08-critic-rubric.md`.

## Stage 17. Corrections

**Produce:** the corrected page and a change list: each critic fault, what changed, the file or line, and the re-check result.

**Check:** fix in rubric order (critical failures first, then whole-page composition, visual identity, layout, photography, type, content, conversion, mobile). Do not trade a real business fact for a cleaner layout. Do not "fix" by hiding a missing fact. After fixes, retake all screenshots at all required widths.

**Gate:** every critical and major fault is fixed or explicitly reported as blocked (with the cause: photo quality, missing facts, a direction trade-off). Do not run an unlimited loop: three critic passes maximum, then report.

**Time box:** 45 to 60 minutes. **Prompt:** "Correction" in `10-prompt-library.md`.

## Stage 18. Scroll test (hard gate before deploy)

**Produce:** the completed scroll test rows S1 to S8 from `09-technical-qa.md` section 2, run on the finished page at 1440, 1200, 390 and 375, full page, after scrolling so lazy images load. For each failure: the section, the rule broken, and the redesign.

**Check:** read the whole page top to bottom at each width as a first-time visitor. Compare every section with the page composition plan and the default pattern list in `06-layout-composition.md` section 3. Answer: does the bottom look like a generic AI-generated landing page, are there too many lists, are there repetitive cards, does every section have a distinct composition, is information repeated, does the page keep its identity, is the flow natural, is the contact section a deliberate conclusion.

**Gate:** S1 to S8 pass at all four required widths, and the critic pass is a 95+ pass with the whole-page rule met. Any failure returns the page to the composition plan (Stage 9) or to corrections (Stage 17); rebuild and repeat the test on fresh screenshots at all widths. A redesign that changes a section's composition reopens Stage 16 for a fresh critic pass. Do not deploy while a row fails.

**Time box:** 15 minutes. **Prompt:** "Technical QA and final scroll test" in `10-prompt-library.md`. **File:** `09-technical-qa.md`.

## Stage 19. Deploy

**Produce:** the export folder `exports/<slug>/` (or the instructed `looks/` path) self-contained: `index.html`, local CSS, JS, fonts, images, relative links only. Commit, push to main, wait for Pages.

**Check:** no live page is overwritten without instruction. All asset paths are relative and lowercase. No external font or image hotlinks. `robots.txt` still blocks indexing. CI export checks pass for the changed export. The Stage 18 scroll test is passed. The live URL is opened with `?v=<random>` at 1440, 1200, 768, 390 and 375.

**Gate:** the live URL matches the local build, CI is green for this export, no 404s in the network tab, and the scroll test is passed.

**Time box:** 15 minutes. **File:** `09-technical-qa.md`.

## Stage 20. Final QA

**Produce:** the completed technical QA checklist (every row pass/fail with evidence), the critic report, the updated `ledger.md`, `docs/references-index.md` entry, and a one-line entry in the owner log if the page was shown.

**Check:** run every row of `09-technical-qa.md` on the live URL, including the scroll test S1 to S8 at 1440, 1200, 390 and 375 with a cache buster. Re-read page copy for em dashes, en dashes, emoji, exclamation marks, vague words and banned claims. Re-check each fact against the ledger and the JSON-LD against the facts record.

**Gate:** every technical row passes or has a written exception, the critic score is a pass, and the ledger and references index are updated.

**Time box:** 30 minutes. **Prompt:** "Technical QA and final scroll test" in `10-prompt-library.md`.

## Stage 21. Presentation to the owner

**Produce:** a short presentation: the live link, the one idea on the page, the 3 things the owner should notice (not 10), what is real and sourced, and one clear next step.

**Check:** open the page on a phone, not a laptop. Show the first screen, the work, and how a customer calls or books. Say the price and what you need from the owner (photos, facts, booking link). Never promise anything the page does not say. Record the owner's reaction, which page they pointed at, and the next step the same day.

**Gate:** the owner understands what the page does, what it costs and what happens next. One follow-up only, then stop.

**Time box:** 20 minutes at the shop or on a call.
