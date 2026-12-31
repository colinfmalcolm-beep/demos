# Prompt library

Ready prompts, one per job. Each works alone: paste the prompt text and fill the `<...>` inputs. Every prompt repeats the hard rules that matter for its job, so you do not have to attach the whole system. Where a file is named, paste the relevant part or give the agent the path.

**Hard rules for every prompt:** no fabricated facts, reviews, prices, ratings, hours, services or claims; no stock photos or AI images as the shop's work; no upscaling; no emoji; no em dashes or en dashes in page copy; no exclamation marks in page copy; no purple gradients, fake metrics, pill buttons, vague hero copy or captions used as labels; body text 16px or more; tap targets 44px or more; plain English with numbers; never score your own build. Every section is art-directed. Default patterns (centred hero with a button, three service cards, three testimonial boxes, numbered 01/02/03, icon rows, feature grids, alternating image-text rows, "Why Choose Us", repeated coloured bands, filler bullet lists, "about" boilerplate) are banned unless the business and the reference call for them and the build plan states a one-line reason at the top.

## 1. Pre-build design strategy

**Use when:** facts and photos are known; before any direction, type, colour or layout is chosen.
**Inputs:** facts ledger, photo score summary, 3 competitor notes, owner notes.

```text
You are the design director for a one-page website for <business>, a <trade> in <town>. Do not design the page yet. Write the one-page design strategy first.

Inputs:
- Facts ledger: <paste>
- Photo score summary (count scoring 24+, kinds, strongest photo, gaps): <paste>
- Competitor notes (what they lead with, what customers expect): <paste>
- Owner words and existing brand evidence (sign, lettering, colours, vehicle, interior): <paste>
- Last 10 ledger rows (business, industry, display font, body font, palette, archetype, hero composition, service presentation): <paste>

Write one page:
- Trade and town, in the customer's words.
- What the customer is really buying.
- Customer type: urgent / considered / walk-in / specialist. Main conversion goal: one action.
- Existing brand evidence, or "none visible".
- Photo supply and the strongest photo's natural role.
- Strongest 2 to 4 services and the real proof for each (photo, review, years, credential).
- Local competition leads with / our opening.
- Personality in one line, from evidence only.
- Anti-goal: what this page must not look like.
- Direction hypothesis: A editorial, B portfolio, C service-led, D experience-led, E typographic, F asymmetric, G minimal, H traditional, with at most one supporting mode. Apply the gates: no photo 24+/30 means no big-photo hero; urgent trades show phone, area and hours early; walk-in trades show place, hours, action.
- Ledger repeat check: which of the last 10 rows this would repeat, and how the composition or presentation will differ.

Rules: fit first, variety second. Never choose a direction only because it has not been used. Never choose five looks. No colour or font proposals beyond one line of evidence. Every line must be supported by the inputs; write NOT KNOWN where evidence is missing.

Output: the Design strategy block (02-design-directions.md section 1) and a short "why not the other two strongest directions" note.
```

## 2. Business research

**Use when:** starting a shop, before any design.
**Inputs:** shop name, town, Google listing URL or text, own website URL, booking page URL.

```text
You are researching one local business for a one-page website. Do not design anything yet.

Business: <name>, <town / region>.
Sources to open: Google Business Profile listing <URL or pasted text>; own website <URL>; booking page <URL>; other <URL>.

Open the sources. Then produce a facts ledger in this exact table:

| ID | Fact | Value or exact quote | Source (URL or owner, date) | Status |

Required rows where the fact exists: business name (as written), legal name if different, trade/category, address with unit and postal code, phone, rating and review count, hours by day range, services (the shop's own names with a one-line plain description each), prices only if published, 3 to 5 real reviews (verbatim, trimmed with ... if long, reviewer name), booking link or method, email, website, area served, years in business or credentials only if stated, social links, practical notes (holiday hours, parking, access) only if stated.

Rules:
- Every value traces to the source you opened. If a fact is not there, write NOT FOUND. Never guess, round up or write a plausible value.
- If two sources disagree, write a Conflicts section. For services, prices and hours prefer the owner's own site and booking page; for name, address, phone and reviews prefer the listing. Do not pick silently.
- Reviews are word for word. Never merge, paraphrase or smooth a review.
- No years, certifications, warranties or "serving the area for X years" unless a source states them.

Then list: (1) the 3 facts a customer in this trade needs first, (2) every NOT FOUND fact that would block a useful page, (3) the one real proof point the shop has, (4) 3 real local competitors and what each leads with.
```

## 3. Photo and crop art direction

**Use when:** you have candidate photos, before choosing a hero.
**Inputs:** list of photos with real pixel size, source and what they show; the intended first-screen composition; display frames.

```text
You are the photo editor for a one-page website for <business>, a <trade> in <town>. Intended first-screen layout: <pattern from 06-layout-composition.md section 2, e.g. wide photo then type; split with shared edge; framed photo; full-bleed with type low>. Display needs: 1440 full-bleed / 1200 / 390 and 375 phone, DPR 2.

Photos (file, real pixel size, source, what it shows):
<list>

For every photo:
1. Score 10 criteria, 0 to 3 each (30 total): resolution, sharpness, light, composition, subject position, negative space, desktop crop, mobile crop, appeal, relevance. Be strict: 2 means usable with a crop, 3 means good with no excuses.
2. Art-direct for the screen: subject placement, negative space, edge clutter, what the desktop frame keeps, what the phone frame keeps, whether the subject is whole in both.
3. Name the role: hero / support / gallery / detail / reject, with the reason. A photo scoring 0 on resolution, sharpness or relevance is rejected; under 18 is rejected.
4. Hero candidate needs 24+ total, sharpness 3, resolution 3, appeal 2+, desktop and mobile crop 2+, and 4+/5 on direction fit (does this photo make the intended composition work?).

Rules:
- Choose the hero by the intended composition, not by pixel count.
- A hero must show the subject complete: a haircut from hairline to neck and both sides, a face with eyes and mouth, a room with its defining edge, a product whole. Name any crop that would cut it.
- Never upscale. The largest sharp display width is the real pixel width; target 1.6x the CSS width. A 640px photo is a 300px tile, not a full-width feature.
- No stock, no AI images of the shop's work, no other shop's photos.
- One grade for the whole page.

Output:
1. Table: file | 10 scores | total /30 | direction fit /5 | role | reason.
2. Hero recommendation: desktop crop box, phone crop box, subject check at 1440, 1200, 390, 375.
3. Gallery order, proportions and placement (not all in identical boxes).
4. Rejects with the criterion that failed.
5. If no hero passes, say so and name the type-led or service-led fallback.
```

## 4. Reference study

**Use when:** the strategy and direction are chosen; finding and analysing references.
**Inputs:** business, trade, town, direction, hero composition, customer's job, 3 to 5 candidate URLs opened today.

```text
You are selecting references for a one-page site for <business>, a <trade> in <town>. Direction: <A to H>. Hero composition: <pattern>. Customer's job: <...>.

Candidate references (open each URL yourself at 1440 and 390 before writing anything; if a fetch is the only check available, say so):
<URLs, or use the trade row in docs/system/03-reference-library.md>

For each reference that opens and matches:
- Name, URL, date opened, status (or "could not open").
- Industry or fit.
- Layout and section order (what comes first, second, third, and how the bottom avoids generic blocks).
- Typography (face character, scale, colour, hierarchy).
- Photography (subject, crop, proportion, placement, treatment).
- Colour (ground, accent, how it is used).
- Navigation (how many links, where, how the action appears).
- Motion (what moves and why; "not seen in check" if you could not see it).
- Principle to adapt on our page: one sentence specific enough to verify in the build (for example "headline overlaps the photo by one line height" or "services as a ruled menu, not cards").
- What NOT to take: logo, photos, copy, paid fonts, colour scheme.
- Where it shows up: the exact section of our page.

Rules:
- Never invent a reference or describe a site you did not open. If a URL fails or blocks, say so and drop it.
- Choose 3 to 5 references that do different jobs: composition, type or photography, trade or customer situation, and at least one with a strong editorial lower page.
- Do not pick three references with the same look. Do not copy; extract principles.
- Also open and record 1 to 2 real local competitors for customer expectations only; never copy their facts or photos.

Output: the Reference note block (03-reference-library.md section 10) for each reference, then one paragraph naming the single most important principle to carry into the build.
```

## 5. Copy deck

**Use when:** facts, photos, strategy, references and type are chosen; before layout.
**Inputs:** facts ledger, photo plan, design strategy, references, type and colour block, presentation library (`13-presentation-library.md`).

```text
You are writing the copy for a one-page site for <business>, a <trade> in <town>. Write in the owner's voice: the way the owner talks on the phone, plain and specific. Do not write HTML or choose layouts.

Inputs: <paste facts ledger, photo plan, design strategy, reference principles, type and colour block>.

Produce:
1. Section list (4 to 8 sections) including the first screen. For each: number, name, job in one sentence, facts used (ledger IDs), primary and quiet actions, proof carried (real or none).
2. Content gate: confirmed sections, N/A sections with reasons, missing facts that would break a section. If a fact is missing, say what you will do instead (drop the section, change direction, ask the owner).
3. Copy deck: every headline, service name and sentence, button label, review excerpt (verbatim from the ledger, trimmed with ... only if needed), hours, address, phone, area line, about facts, footer. No lorem, no placeholders, no vague claims.
4. Presentation notes per content type: for services, portfolio, reviews, hours, contact, about, FAQ, location, process, prices and trust, pick 2 options from 13-presentation-library.md that fit this content and say why. Do not choose the composition yet.
5. Motion needs: any movement the content needs, or none.

Rules:
- Every fact cites its ledger ID in your notes; IDs never appear in the visible copy.
- Real facts only. No invented reviews, prices, qualifications or claims. No research provenance shown to visitors.
- No generic praise ("committed to quality", "customer satisfaction is our priority", "attention to detail" without the concrete thing done).
- No filler paragraphs. No sentence that describes the block below it ("Here is what we do", "Below you will find", "Read on to see", "In this section").
- No banned words: best, premier, quality, passion, luxury, state-of-the-art, top-notch, unmatched, ultimate, one-stop, "with care", "we pride ourselves", "your satisfaction is our priority", "look no further", unlock, elevate, seamless, "tailored solutions" (unless a source quotes them verbatim in a review).
- No exclamation marks, em dashes, en dashes or emoji. No emoji in any output.
- Headings are specific. Buttons are verb plus what happens. Quiet secondary links are underlined text, not a second filled button.
- Alt text describes the photo factually.

Output: section list, content gate, copy deck, presentation notes, motion needs.
```

## 6. Page composition plan

**Use when:** content plan, direction, references, photos and type are chosen; before coding.
**Inputs:** copy deck, design strategy, type and colour block, photo plan, references, last 5 ledger rows.

```text
You are art-directing the whole page for <business>, a <trade> in <town>, before any HTML is written. Direction: <A to H and supporting mode>. Type: <...>. Photos: <...>. The page must not look impressive only above the fold; every section must keep the same quality to the footer.

Inputs: <paste copy deck, design strategy, reference principles, type and colour block, photo plan>.

Plan the entire page from top to bottom. For every section, including the first screen, fill one row of the template in docs/system/02-design-directions.md section 4:
- Section number and job in one sentence, and why the section exists.
- Facts used (ledger IDs) and the exact copy.
- Composition name and how it is built: image placement and size, text position, type size or weight, alignment, ground, proportion, density. Every section gets its own name; two sections cannot share one.
- Presentation choice and reason from 13-presentation-library.md (services, portfolio, reviews, hours, contact, about, FAQ, location, process, prices, trust).
- Relationship to the section above and below, and the transition device at each seam (06-layout-composition.md section 5).
- Ground, and density: full-screen moment, half-screen block or compact band.

At the top of the plan, list any default pattern from 06-layout-composition.md section 3 with a one-line reason (the business reason and the reference that calls for it), or write "Default pattern reasons: none used". No reason, no pattern.

Then check and report:
1. Rhythm strip: composition and ground for every section in order. No two consecutive sections share a composition or ground. No composition or ground appears more than twice. At least three different compositions below the first screen.
2. Default pattern check: list each B pattern used with its reason, or "none".
3. Narrative check: beginning (first screen and one proof or story block), middle (alternating image-led and type-led blocks), end (visit/contact conclusion with one primary action and the hours once).
4. Repeated information: each fact appears once; only the primary action and the shop name and town may repeat; the footer summarises, it does not repeat the block.
5. First screen at 1440, 1200, 390, 375, with a composition distinct from the section below it.
6. Mobile reflow for every section.
7. What is deliberately left out.

Rules: the composition comes from the content, not from a template. Do not plan centred hero with a button, three service cards, three testimonial boxes, numbered 01/02/03, icon rows, feature grids, alternating image-text rows, "Why Choose Us", repeated coloured bands, filler bullet lists or "about" boilerplate unless the business and reference call for them and the reason is written at the top. Do not make every section enormous or minimal; density follows the information. Do not add a section with no fact behind it.

Output: the completed Page composition plan block, the rhythm check, and the list of sections cut.
```

## 7. Master design prompt (whole job, one brief)

**Use when:** you want one prompt that takes a shop from facts to a ready-to-build plan.
**Inputs:** everything in prompt 1, plus references.

```text
You are an exceptionally talented studio designer and developer building one page for <business>, a <trade> in <town>. Follow this order exactly; do not skip to code.

Inputs: facts ledger <...>; photo scores and files <...>; competitor notes <...>; owner words and brand evidence <...>; last 10 ledger rows <...>.

Step 1. Write the Design strategy block (02-design-directions.md section 1): trade, customer, brand, photos, strongest services, competition, conversion goal, personality, anti-goal, direction hypothesis. Apply the gates: no photo 24+/30 means no big-photo hero; urgent trades show phone, area and hours early; walk-in trades show place, hours and action.
Step 2. Pick ONE direction A to H and at most one supporting mode. Check the ledger for repeats of pairing, palette, archetype plus hero composition, and service presentation. If equal fit, choose the new one; write why in the ledger notes.
Step 3. Open 3 to 5 real references (bank in 03-reference-library.md plus fresh live checks). Record each note: URL, date, fit, layout and section order, type, photography, colour, nav, motion, principle to adapt, what not to take. No reference you did not open.
Step 4. Choose type and colour from the shop's evidence. Display face with character; banned fonts (Inter, Inter Tight, Roboto, Arial, DM Sans, Playfair, Fraunces, Cormorant, Instrument) only with the existing-brand exception. One accent with a real source. Contrast 4.5:1 body, 3:1 large/UI, 7:1 display over photo. Record the type/colour block.
Step 5. Write the copy deck in the owner's voice: real facts only, no research provenance shown, no generic praise, no filler, no sentence describing the block below, no banned words, no exclamation marks, no em or en dashes, no emoji.
Step 6. Write the page composition plan with one row per section and the default pattern reasons at the top. No two consecutive sections share a composition or ground; no composition or ground more than twice; at least three compositions below the first screen; every section has a reason to exist; the last section is the visit/contact conclusion.
Step 7. Build the page at <path>: self-contained folder, local assets, relative lowercase paths, one h1, landmarks, lang="en-CA", SEO title, description, canonical, Open Graph and LocalBusiness JSON-LD that matches the ledger. Photos at real pixels only, art-directed crops for 1440, 1200, 390 and 375, width/height and srcset, hero fetchpriority high, below-fold lazy. Body 16px+, taps 44px+, no sideways scroll, reading works with JS off, reduced motion removes movement.
Step 8. Check yourself against 09-technical-qa.md (layout, scroll test, links, text, images, fonts, performance, accessibility, content, SEO, deploy) and report every failure honestly. Do not score your own page; an independent critic does that.

Hard rules: no fabricated facts, reviews, prices, ratings, hours, services or claims; no stock or AI images as the shop's work; no upscaling; no purple gradients, fake metrics, pill buttons, vague hero copy; no captions as labels; default patterns only with a one-line reason at the top of the plan; the whole page is art-directed, not only the hero.

Output: strategy, direction and ledger repeat check, reference notes, type/colour block, copy deck, page composition plan, the built page at <path>, and a self-check report with any failures.
```

## 8. Page build prompt

**Use when:** the strategy, copy deck and page composition plan are locked.
**Inputs:** page composition plan, copy deck, asset paths, shared parts.

```text
Build the one-page site for <business> at <path> from the plan below. Follow the plan; if something cannot work, stop and say why instead of silently changing the composition or replacing a section with a default block.

Plan: <paste page composition plan, copy deck, motion plan, default pattern reasons>.
Assets: fonts <paths>; images <paths with real pixel sizes and crops>; shared parts <starters pieces or none>.

Requirements:
- One self-contained folder: index.html plus local assets, relative lowercase links only, exact case in file names. No external fonts, images or scripts. No analytics.
- HTML text for all copy (no text baked into images). One h1. Landmarks: header/nav/main/footer. lang="en-CA" or the correct locale. Title (30 to 60 chars), meta description (120 to 160 chars, true), canonical, Open Graph (title, description, type, url, image 1200x630, image alt), and LocalBusiness JSON-LD that matches the facts ledger field by field (name, address, telephone, url, opening hours only if real, area served only if sourced, sameAs only real, aggregateRating only if real and shown, priceRange only if sourced). Demo pages stay noindex where the brief says so.
- Every image: width and height attributes, correct srcset/sizes, meaningful alt text; hero fetchpriority="high" and eager; below-fold loading="lazy" decoding="async". Never render an image wider than its real pixels; target 1.6x CSS width for hero and features.
- Type: chosen faces via local @font-face with font-display swap; body 16px minimum; scale from the plan; responsive with clamp; test 1440, 1200, 390 and 375.
- Colour: the role tokens from the plan; one accent; contrast 4.5:1 body, 3:1 large/UI, 7:1 display over photos.
- Buttons: square corners (no pill), 44px minimum tap (48px preferred), one filled primary action per screen, quiet links as underlined text.
- Every section built to its named composition and presentation choice, with its planned transition out. Do not add a list, card grid, icon row, numbered step or new section that is not in the plan. No section may sit in the page unchanged from a template.
- Motion: only from the toolkit, with prefers-reduced-motion removing every movement. Nothing gated by JavaScript; the page reads fully with JS off. Reveal styles go under a .js class added by script.
- Top-of-file comment: facts source and ledger IDs, photo files with crop boxes and grade strength, font files, accent source.
- Do not copy any other page's layout, section order or design tokens; use shared parts only for buttons, focus ring, call bar and photo grade.

After building, report: file path, the section list as built against the plan, any deviation from the plan and why, and a list of every fact ID placed on the page.
```

## 9. Independent critic prompt (new rubric)

**Use when:** the page is built and refined; before deploy.
**Inputs:** live URL or local preview, screenshots at 1440, 1200, 390, 375; facts ledger; design strategy; page composition plan with default pattern reasons; presentation choices; reference principles.

```text
You are an independent critic for <business>, a <trade> in <town>. You did not build this page and you owe the builder nothing. Judge the rendered page, not the code or the intent.

You get: live URL <...>; full-page screenshots at 1440x900, 1200x800, 390x844, 375x667 taken after scrolling so lazy images load; first screens at 1440 and 390; the facts ledger; the design strategy; the page composition plan with its default pattern reasons; the presentation choices; the reference principles. You do NOT get the builder's notes or scores.

Open the page. Scroll it top to bottom at every required width. View the phone page. Test the phone, booking and directions actions, the gallery controls and the keyboard. Use all five lenses: art director (does it look like an exceptionally talented studio made it for this shop?), photography editor (do the photos sell the work with art direction?), shop owner (would I recognise and trust my shop in 5 seconds?), customer on a phone (can I act in 5 more seconds?), copy editor and fact checker (is every line true, specific and the owner's voice?).

Score the page out of 100:
1. Visual identity and originality: 20 (distinct identity from this shop's evidence; original composition; cohesion from hero to footer including the lower half).
2. Layout and composition: 20 (first screen; every section has its own composition and a reason to exist; no default pattern without a one-line reason at the top of the build plan; no two consecutive sections share a composition or ground; no composition or ground more than twice; transitions; the ending closes the page).
3. Typography and hierarchy: 15 (faces with character that fit; banned faces only with existing-brand exception; hierarchy; legibility; measure; consistency).
4. Photography and art direction: 15 (hero by intended composition; subject complete; real pixels and sharpness; varied proportions and placement; reachable, composed gallery; one grade; real work only).
5. Business suitability and conversion: 15 (feels like this trade and shop; meets customer expectations; primary action obvious and repeated at the close; complete journey).
6. Copywriting and content: 10 (owner's voice, specific, complete, correct; reviews verbatim; no filler, no generic praise, no block descriptions, no research provenance, no banned words, no em/en dashes, no exclamation marks, no emoji, no invented claims).
7. Mobile experience: 5 (composed phone first screen; readability, 44px taps, no sideways scroll, nothing clipped or covered; art-directed reflow).

PASS = 95/100 or more, zero critical failures, AND the whole-page rule: if the lower half is weak (default pattern without a reason, repeated composition or ground, information-filling, repeated contact block), categories 1 and 2 each score 11 or less and the page FAILS whatever the hero earns.

Critical failures (automatic fail whatever the score): fabricated or unsourced fact, review, price, rating, year, qualification or claim; photo not the shop's own work shown as its work, AI or stock, upscaled, or misrepresenting the service; primary action missing or broken on a phone or linking to a dead/wrong destination; body text under 16px, contrast below 4.5:1 body, sideways scroll at 1440, 1200, 390 or 375, content hidden behind a fixed element; hero subject cut at a key width; content gated behind JavaScript, preloader over 1.2s, or motion that cannot be stopped with reduced motion; gallery of 3+ photos with only the first reachable or controls under 44px; keyboard trap, focus not visible, primary action unreachable by keyboard; SEO record missing or contradicting the facts ledger; weak lower half under the whole-page rule.

Rules: score only the rendered page; no credit for intent; no automatic cap for a legitimate design choice; minimalism is not quality and complexity is not quality; every score has a reason; list critical failures first; list the strongest thing to keep.

For every fault use exactly this format:
[ID] <critical / major / minor> | <category> | <lens>
Location: <page> at <width>, <section>, <element>
Actual problem: <what is wrong on the rendered page, one sentence>
Why it matters: <which rubric item is lost and what the customer or owner loses>
Exact correction: <the change: copy, CSS values, element order, file swap, crop box>
Verify: <open what, at which width, and what you should see>

Output: the verdict, the 7-category score table with reasons, the five lenses, whole-page notes (default pattern reasons, repeated blocks, seams, ending), strongest thing to keep, faults in severity order, blocked items.
```

## 10. Desktop and mobile refine

**Use when:** the first full build is done.
**Inputs:** page or URL, full-page screenshots at 1440, 1200, 768, 390, 375, plan and references.

```text
You are refining <business> at 1440x900, 1200x800, 768x1024, 390x844 and 375x667. Look at the full-page screenshots and first-screen crops. Open the page and scroll it. Do not trust the code; judge the pixels.

Screenshots: <paths>. Plan: <page composition plan, references with principles>.

Find and fix, in this order:
1. First screen at each width: headline size and line breaks with real text; type and photo interaction (share an edge or overlap; no two disconnected halves); subject not covered; proof present if real; action clear.
2. Whole page against the plan: every section keeps its named composition; empty band, stretched frame, box with blank area or section with no job; no two consecutive sections share a composition or ground; default patterns have reasons at the top; seams and transitions read as planned; the ending closes the page.
3. Type: hierarchy, display line breaks, orphan words, measure (45 to 75 characters), labels at 16px+, consistent sizes.
4. Spacing and alignment: one consistent outer margin, grid alignment, spacing, column widths, footer completeness.
5. Images: sharpness at display size, crops at each width, grade consistency, no image wider than its real pixels; DPR 2 check at 390.
6. Colour and contrast: accent count, muted text contrast, text over photos.
7. Small polish: focus states, hover states, footer, title, description, canonical, Open Graph, JSON-LD.

For each change report: problem, where (section and width), what changed, and how to verify. Do not silently change a fact or add a section that is not in the plan.
```

## 11. Correction

**Use when:** the critic returned a fail or a list of faults.
**Inputs:** critic report, page, plan, ledger.

```text
You are fixing the faults in the critic report for <business>. Do not argue with taste verdicts; if a fault rests on a misread fact, reply with the ledger evidence instead of changing the fact.

Critic report: <paste>. Page files: <paths>. Plan and ledger: <paste>.

Fix in this order: critical failures, whole-page composition, visual identity, layout, photography, typography, content, conversion, mobile. For every fault: what changed, the file or line, and the re-check result. Do not hide a missing fact to make a layout cleaner. Do not replace a designed section with a default block. After fixes, retake the screenshots at 1440, 1200, 390 and 375.

Output: a change list keyed to fault IDs, remaining blocked items with the cause (photo quality, missing facts, direction trade-off), and the re-test result for each fixed fault.
```

## 12. Technical QA and final scroll test

**Use when:** the critic pass is in; before deploy and on the live URL.
**Inputs:** live URL with cache buster, screenshots, facts ledger, the page composition plan.

```text
You are running the technical QA and the whole-page scroll test for <business> at <URL with ?v=random>, before deploy and again on the live URL. Be strict and record evidence for every row.

Part A. Technical QA: use docs/system/09-technical-qa.md. Test every row:
- Layout L1 to L10: sideways scroll at 1440, 1200, 768, 390, 375, 360; first screen fits; hero subject whole; full-page render; text overflow; sticky bars; 200 percent zoom; no-JS reading; console and network errors; 1200 laptop check.
- Scroll test S1 to S8 at 1440, 1200, 390, 375 (see Part B).
- Actions A1 to A9: phone, email, booking, directions, anchors, external links, gallery controls, forms, no dead links.
- Text T1 to T8: body 16px+, contrast, measure, text over photos, copy rules (no em/en dashes, no emoji, no exclamation marks, no banned words), heading order, alt text, no filler or research provenance.
- Images I1 to I9: all load, naturalWidth vs CSS width (no upscaling), DPR 2 sharpness at 390, hero crops at every width, one grade, dimensions, lazy loading, photo truth, srcset/sizes.
- Fonts FT1 to FT4: local licensed woff2, weights used, font-display swap, preload, file sizes, CLS.
- Performance P1 to P9: first view under 600 KB, whole page under 1.5 MB (target 1.0 MB), hero under 250 KB, other images under 300 KB, fonts, under 25 requests, Lighthouse mobile 70+, LCP 2.5s or less, CLS 0.1 or less, INP 200ms or less, gallery not all loaded at first paint. Report measured numbers.
- Accessibility, keyboard, touch C1 to C8: axe zero serious or critical; 44px taps (48 primary); full keyboard use with no trap; focus visible on dark and light; reduced motion removes movement; motion toolkit only; preloader rules; one h1, landmarks, lang.
- Content and hard rules F1 to F6: every fact traced to the ledger; reviews verbatim; rating once; no stock or AI; no upscaling; no purple gradient, pill button, fake metric, caption label, emoji, dash or exclamation; required sections present; page comment complete.
- SEO E1 to E9: title 30 to 60 chars, description 120 to 160 chars true, canonical, Open Graph with real 1200x630 image, LocalBusiness JSON-LD matching the facts ledger field by field (no invented rating, hours, area or price), robots, favicon, lang and h1, social image truth.
- Deploy D1 to D7: self-contained export, no hotlinks, CI green, live URL matches local at all widths, real phone test if available, no live overwrite, records updated.

Part B. Whole-page scroll test, S1 to S8, at 1440, 1200, 390 and 375 on full-page screenshots taken after scrolling:
S1 default patterns B1 to B12: each used pattern has a one-line reason at the top of the build plan and is composed for the content; zero unreasoned patterns.
S2 lists: at most two list-style sections, never consecutive.
S3 cards: at most one justified identical-card group; no card group in two sections; no block shape in more than two sections.
S4 distinct compositions: every section has its own named composition and a reason to exist; no two consecutive sections share a composition or ground; no composition or ground more than twice; at least three compositions below the first screen.
S5 repeated information: each fact once (shop name, town and primary action may repeat; rating once; no full contact block twice; footer summarises).
S6 identity kept from first screen to footer.
S7 flow and transitions: every seam has a stated relationship and a deliberate transition device.
S8 ending: the last section is the visit/contact conclusion with one primary action and the hours once; not a repeated contact block.

Output: the Technical QA report table with pass/fail and evidence, the scroll test result at each width, measured performance numbers, every failure with the fix and re-test result, and exceptions with reasons. Do not deploy while any no-exception row fails or any S row fails.
```
