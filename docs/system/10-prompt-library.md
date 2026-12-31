# Prompt library

Eleven prompts, one per job. Each prompt works alone: paste the prompt text and fill the `<...>` inputs. Every prompt repeats the hard rules that matter for its job, so you do not have to attach the whole system. Where a file is named, paste the relevant part or give the agent the path.

Hard rules for every prompt: no fabricated facts, reviews, prices, ratings, hours, services or claims; no stock photos or AI images as the shop's work; no upscaling; no emoji; no em dashes or en dashes in page copy; no purple gradients, fake metrics, pill buttons, vague hero copy or captions used as labels; body text 16px or more; tap targets 44px or more; plain English with numbers; never score your own build.

## 1. Business research

**Use when:** starting a shop, before any design.
**Inputs:** shop name, town, Google listing URL or text, own website URL, booking page URL (if any).

```text
You are researching one local business for a one-page website. Do not design anything yet.

Business: <name>, <town / region>.
Sources to open: Google Business Profile listing <URL or pasted text>; own website <URL>; booking page <URL>; other <URL>.

Open the sources. Then produce a facts ledger in this exact table:

| ID | Fact | Value or exact quote | Source (URL or owner, date) | Status |

Required rows where the fact exists: business name (as written), legal name if different, trade/category, address with unit and postal code, phone, rating and review count, hours by day range, services (use the shop's own names and add a one-line plain description for each), prices only if published, 3 to 5 real reviews (verbatim, trimmed with ... if long, with reviewer name), booking link or booking method, email, website, area served, years in business or credentials only if stated, social links, special notes (holiday hours, parking, accessibility) only if stated.

Rules:
- Every value must trace to the source you opened. If a fact is not on the sources, write NOT FOUND. Never guess, round up or write a plausible value.
- If two sources disagree, write a Conflicts section: listing says X, own site says Y. For services, prices and hours prefer the owner's own site and booking page; for name, address, phone and reviews prefer the listing. Do not pick silently.
- Reviews are word for word. Do not merge, paraphrase or smooth reviews.
- No years, certifications, warranties or "serving the area for X years" unless a source states them.

Then list: (1) the 3 facts a customer in this trade needs first, (2) every fact marked NOT FOUND that would block a useful page, (3) the one real proof point the shop has.
```

## 2. Photo evaluation

**Use when:** you have candidate photos for a shop, before choosing a hero.
**Inputs:** list of photos with real pixel size and source; the chosen or candidate direction (A to H) with one line on what the page will look like.

```text
You are evaluating photos for a one-page website for <business>, a <trade> in <town>. Direction under consideration: <A to H and one line>. Display needs: full-bleed desktop 1440px wide and phone 390px wide, or the frame described below: <frames>.

Photos to score (file name, real pixel size, source, what it shows):
<list>

Score every photo on 10 criteria, 0 to 3 each (30 total):
1 Resolution: 0 under 800px long edge, 1 800-1199, 2 1200-1799, 3 1800+.
2 Sharpness: 0 blurry/noisy, 1 soft, 2 crisp at 1200px view, 3 crisp at 100%.
3 Light: 0 dark/muddy/blown, 1 flat or mixed colour, 2 even usable, 3 directional natural true colour.
4 Composition: 0 accidental/cluttered, 1 busy edges, 2 clear subject minor distractions, 3 deliberate clean frame.
5 Subject position: 0 cut or hidden, 1 off-centre no space, 2 usable with crop, 3 strong with room for type.
6 Negative space: 0 none, 1 some, 2 clear area, 3 space that makes the composition.
7 Desktop crop: 0 breaks subject, 1 heavy crop needed, 2 works with planned crop, 3 works as shot.
8 Mobile crop: 0 subject lost, 1 awkward, 2 works with crop, 3 shot for tall or crops cleanly.
9 Appeal: 0 dull/ugly, 1 plain, 2 pleasant, 3 best work, shareable.
10 Relevance: 0 wrong trade/shop/stock, 1 generic, 2 real service, 3 exact service the page sells.

Rules:
- Be strict. 2 means usable with a crop; 3 means good with no excuses.
- Reject any photo scoring 0 on resolution, relevance or sharpness, or under 18 total.
- Hero candidate needs 24+ total, 3 on resolution, 3 on sharpness, 2+ on appeal, 2+ on desktop and mobile crop, and 4+ of 5 on direction fit (does this photo make the direction work: subject scale, light, colour, room for type).
- A hero must show the subject complete: a haircut from hairline to neck and both sides, a face with eyes and mouth, a room with its defining edge, a product whole. Name any crop that would cut it.
- Never choose a photo because it has the most pixels alone. The best technical photo is not automatically the hero.
- No upscaling. Note the largest sharp display width = the real pixel width (target 1.6x the CSS width).

Output:
1. A table: file | 10 scores | total /30 | direction fit /5 | role (hero / support / gallery / reject) | reason.
2. Hero recommendation with desktop crop box and phone crop box, and the subject check at both.
3. Photos to reject with the criterion that failed.
4. If no hero passes, say so and name the type-led or service-led fallback.
```

## 3. Design direction

**Use when:** photos are scored and facts are known; choosing the page composition.
**Inputs:** design brief facts (trade, town, customer, conversion goal, proof, photo supply), the ledger's last 10 rows, the scorecard rules from `02-design-directions.md`.

```text
You are choosing the composition for a one-page site for <business>, a <trade> in <town>.

Inputs:
- Customer's job in one sentence: <...>
- Main conversion goal: <call / book / directions / quote>
- Photo supply: <count scoring 24+, kinds of photos, best photo role>
- Real content available: <services detail, prices, reviews, hours, area, booking: rich / medium / thin>
- Brand evidence: <sign, interior, vehicle, logo, owner's words>
- Trade expectations: <what customers expect>
- Last 10 ledger rows (business, trade, direction, hero pattern, fonts): <paste>
- Anti-goal: <what this page must not look like>

Task:
1. Score 8 inputs 0 to 2: strong photos, photo variety, real content, conversion urgency, customer mindset, brand personality, trade convention, need to stand apart.
2. Apply the hard gates: hero photo gate (no 24+/30 photo means no big photo hero), content gate, conversion gate, photo variety gate.
3. Choose ONE primary direction from A editorial/photo-led, B portfolio-led, C service-led, D experience-led, E typographic/brand-led, F asymmetric/architectural, G modern minimalist, H traditional/established. Add at most one supporting mode.
4. Choose one core hero pattern from the 10 patterns in 06-layout-composition.md. Check it against the ledger: not used on the last page, not used on the same trade in the same town.
5. State the evidence for the choice in 3 sentences. Name the anti-goal. Name the section order (4 to 7 sections) with each section's job and layout shape, and confirm no three consecutive sections share a shape.
6. State what is deliberately left out and why.

Rules: fit first, variety second. Never choose a direction only because it has not been used. Never choose five looks. Do not propose colour or fonts here beyond a one-line clue from the evidence.

Output: the Design brief block from 02-design-directions.md, plus a short "why not the other two strongest directions" note.
```

## 4. Reference analysis

**Use when:** the direction is chosen; finding and analysing references.
**Inputs:** business, trade, town, chosen direction, hero pattern, at least 3 candidate URLs opened today, and the category index from `03-reference-library.md`.

```text
You are selecting references for a one-page site for <business>, a <trade> in <town>. Direction: <A to H>. Hero pattern: <pattern>. Customer's job: <...>.

Candidate references (open each URL yourself at 1440x900 and 390x844 before writing anything):
<URLs, or use the trade row in docs/system/03-reference-library.md and the gallery tag pages>

For each reference that opens and matches:
- Name, URL, date opened, status (or "could not open").
- Categories: industry, layout, typography, photography, navigation, interaction, aesthetic.
- What is good: 2 concrete sentences about what the page actually does (type size and placement, photo position and crop, spacing, navigation, colour use).
- Principle to adapt on our page: one sentence specific enough to verify in the build (for example "headline overlaps the photo by one line height" or "facts bar at the foot of the hero holds rating, hours and call").
- What NOT to take: logo, photos, copy, paid fonts, colour scheme.
- Where it shows up: the exact section of our page.

Rules:
- Never invent a reference or describe a site you did not open. If a URL fails or blocks, say so and drop it.
- Choose 3 to 5 references that do different jobs: composition, type or photography, trade/customer situation or aesthetic. Include at least one from the same trade or customer situation.
- Do not pick three references that share one look. Do not pick a reference just because it won an award.
- Save a one-line note for docs/references-index.md.

Output: the Reference note block (03-reference-library.md section 8) for each reference, then one paragraph naming the single most important principle to carry into the build.
```

## 5. Design plan

**Use when:** facts, photos, direction, references and type/colour are chosen; before coding.
**Inputs:** facts ledger, photo score summary, design brief, reference notes, type/colour block.

```text
You are writing the build plan for a one-page site for <business>, a <trade> in <town>. Do not write HTML yet.

Inputs: <paste facts ledger, photo plan, design brief, reference notes, type and colour block>.

Produce:
1. Section plan (4 to 8 sections). For each: number, name, job in one sentence, layout shape (from the block library), ground colour, photos used (file and crop), facts used (ledger IDs), approximate height in phone screens, and the primary/quiet actions.
2. Rhythm strip: one line listing each section's shape and ground in order, with a check that no three consecutive sections share a shape or ground.
3. First screen at 1440x900: exact grid, photo position, headline (real text, final wording), supporting line, proof point (real or none), action labels, nav.
4. First screen at 390x844: exact crop, stack order, headline size range, action position, what is visible before scrolling.
5. Mobile reflow notes for each section.
6. Content gate: confirmed sections, N/A sections with reasons, and any missing facts that would break the plan. If a missing fact breaks a section, say what you will do instead (drop the section, change direction, or ask the owner).
7. Motion plan: only moves from the toolkit (hero settle, one section reveal, hover/focus, gallery snap, optional preloader), or none.
8. Copy deck: every headline, service line, button label, review excerpt (from the ledger, verbatim), hours, address, phone, area line, footer. No lorem, no placeholders, no vague claims.

Rules: plain concrete English; no em dashes or en dashes; no exclamation marks; no emoji; every fact cites its ledger ID; body 16px+, taps 44px+; one primary action per screen. Do not add a section that has no fact behind it.

Output: the Layout plan block from 06-layout-composition.md followed by the copy deck.
```

## 6. Build

**Use when:** the plan and copy deck are approved; building the page.
**Inputs:** design plan, copy deck, asset paths (fonts, processed images), shared parts the page will use.

```text
Build the one-page site for <business> at <path> from the plan below. Follow the plan; if something in the plan cannot work, stop and say why instead of silently changing the composition.

Plan: <paste section plan, first screens, copy deck, motion plan>.
Assets: fonts <paths>; images <paths with real pixel sizes and crops>; shared parts to reuse <starters pieces or none>.

Requirements:
- One self-contained folder: index.html plus local assets, relative links only, exact case in file names. No external fonts, images or scripts. No analytics.
- HTML text for all copy (no text baked into images). One h1. Landmarks: header/nav/main/footer. lang="en-CA" or the correct locale. Specific title and meta description (120 to 160 characters, true to the ledger).
- Every image: width and height attributes, correct srcset/sizes, meaningful alt text; hero fetchpriority="high" and eager; below-fold loading="lazy" decoding="async". Never render an image wider than its real pixels.
- Type: the chosen faces via local @font-face with font-display swap; body 16px minimum; the scale from the plan; responsive with clamp and tested at 390 and 1440.
- Colour: the role tokens from the plan; one accent; contrast 4.5:1 body, 3:1 large/UI, 7:1 display over photos.
- Buttons: square corners (no pill), 44px minimum tap (48px preferred), one filled primary action per screen, quiet links as underlined text.
- Motion: only from the toolkit, with prefers-reduced-motion removing every movement. Nothing gated by JavaScript; the page reads fully with JS off.
- The top-of-file comment: facts source and ledger IDs, photo files with crop boxes and grade strength, font files, accent source.
- Do not copy any other page's layout, code section order or design tokens; use the shared parts only for buttons, focus ring, call bar and photo grade.

After building, report: file path, the section list as built, any deviation from the plan and why, and a list of every fact ID placed on the page.
```

## 7. Desktop refine

**Use when:** the first full build is done.
**Inputs:** the page or URL, full-page screenshots at 1440x900 and 768x1024, the design plan and reference notes.

```text
You are refining the desktop rendering of <business> at 1440x900 and 768x1024. Look at the full-page screenshots (taken after scrolling so lazy images load) and the first-screen crops. Open the page and scroll it. Do not trust the code; judge the pixels.

Screenshots: <paths or attach>. Plan: <direction, hero pattern, references with principles>.

Find and fix, in this order:
1. First screen: headline size and line breaks with the real text; type and photo interaction (share an edge or overlap; no two disconnected halves); subject not covered; proof point present if real; action clear.
2. Full page rhythm: any three sections in a row with the same shape or ground; any empty band, stretched frame or box with a blank area; any section with no job.
3. Type: hierarchy, display line breaks, orphan words, measure (45 to 75 characters), labels at 16px+, consistent sizes.
4. Spacing and alignment: one consistent outer margin, grid alignment, section spacing 64 to 120px desktop, column widths, footer completeness.
5. Images: sharpness at display size, crops, grade consistency, no image wider than its real pixels.
6. Colour and contrast: accent count, muted text contrast, text over photos.
7. Small polish: focus states, hover states, footer, title and meta.

For each change report: problem, where (section and selector), exact change, and what it fixes. After editing, take fresh screenshots at 1440 and 768 and list what visibly changed. Do not change facts, add sections without facts, or add new effects.
```

## 8. Mobile refine

**Use when:** desktop is stable; designing the phone page.
**Inputs:** page or URL, full-page screenshots at 390x844 and 360x780 plus first-screen crops, the plan's mobile reflow notes.

```text
You are refining the phone rendering of <business> at 390x844 and 360x780. The phone page is a first-class design, not a shrink of desktop.

Screenshots: <paths or attach>. Plan: <first screen at 390, mobile reflow notes>.

Check and fix, in this order:
1. First screen: is the hero composed for a tall frame (subject complete, no cut haircut/face/product, clutter cropped out)? Is the headline size right with the real text (no single-word orphan unless intended)? Are the action and one proof point visible before scrolling? Is the order what the customer needs first?
2. Tap targets: every link/button 44px minimum (48px preferred), 8px apart.
3. Text: body 16px minimum; no clipped words, no horizontal overflow; long numbers and emails wrap or scale; labels 16px.
4. Flow: actions reachable; no fixed bar covering footer or buttons; gallery reachable by thumb with visible progress or next control; sticky call bar only if it helps and does not cover content.
5. Images: tall crops, width/height set, no empty bands, sharp at 390.
6. Navigation: simple, 44px taps, nothing essential hidden behind hover.

Report each change as: problem, where, exact change, verify (what to look at on the next 390 screenshot). After editing, take fresh screenshots at 390 and 360 and confirm: no sideways scroll, subject complete in the hero, all key facts reachable within two screens.
```

## 9. Independent critic

**Use when:** after desktop and mobile refinement; the gate before Colin sees the page.
**Inputs:** live URL, screenshots at 1440, 768, 390 (full page and first screens), facts ledger, design plan (direction, references, customer, conversion goal). No builder notes or scores.

```text
You are an independent critic for a one-page site for <business>, a <trade> in <town>. You did not build it. You see only the rendered page, its screenshots, the facts ledger and the design plan. Do not read the builder's notes.

Open the live URL <URL> and scroll it top to bottom at 1440x900, 768x1024 and 390x844. View the screenshots: <paths>. Test the primary actions (phone, booking, directions, gallery controls).

Score with the 100-point rubric, no automatic cap for a legitimate design choice, no bonus for minimalism or complexity:
1 Visual identity and originality (15; min 11): identity from this shop's evidence, original composition, cohesion.
2 Layout and composition (15; min 11): first screen, type/photo interaction, section rhythm, alignment, space.
3 Typography (12; min 8): face fit, hierarchy, legibility, measure, line breaks, responsive sizes.
4 Photography (15; min 11): hero choice and crops at 3 widths, technical quality at display size, consistency, gallery use.
5 Business fit (10; min 7): looks like this trade and shop, owner would recognise it, customer expectations, personality.
6 Conversion and usability (10; min 7): primary action, phone/booking/directions, navigation and controls, no friction.
7 Content and trust (12; min 9): services clear, hours/area/location/contact complete, real proof used well, copy specific.
8 Mobile (11; min 8): mobile hero, readability and taps, mobile flow.

Critical defects (automatic fail): fabricated or unsourced fact; stock/AI/upscaled/misrepresented photo; broken or missing primary action on phone; body under 16px, body contrast under 4.5:1, sideways scroll, content hidden behind a fixed element; hero subject cut at a key width; content gated behind JavaScript or a preloader over 1.2s or motion that ignores reduced motion; a gallery of 3+ photos where only the first is reachable.

Pass = 85+ total, every category at or above its minimum, zero critical defects.

Every issue must use this format:
[ID] severity (critical/major/minor) | category
Problem: one sentence.
Where: URL, viewport, section, element/selector.
Why it lowers quality: rubric item and what the customer loses.
Exact fix: the change (copy, CSS values, element order, file swap).
How to verify: what to open, at which width, and what you should see.

Also state the strongest thing to keep, and any blocked items that need new facts or photos. Verdict and category reasons first; numeric scores must have a reason. If you did not open a viewport, say so and mark the report invalid.
```

## 10. Correction

**Use when:** a critic report is in hand.
**Inputs:** critic report, the page, the facts ledger, the design plan.

```text
You are applying the critic report for <business>. Here is the report: <paste>. Here are the page files: <paths>. Facts ledger: <paste>. Plan: <paste>.

Do this:
1. Sort issues: critical first, then major, then minor. Critical and major must all be fixed or reported as blocked.
2. For each issue, fix it in the page, then write: issue ID, what changed (file/section/property/copy), and how you verified it (screenshot at which width, measurement, or check).
3. Fix by rubric order: critical defects, visual identity, layout, photography, typography, content and trust, conversion, mobile. If a fix would remove a real business fact or add an unsupported claim, do not do it; mark the issue blocked and explain.
4. Do not hide a gap from the next critic. Do not change facts to make copy cleaner. Do not add effects or sections that are not in the plan.
5. After all fixes, retake full-page screenshots at 1440, 768 and 390, re-run the technical checks in docs/system/09-technical-qa.md for touched rows, and summarise what improved.
6. If an issue is blocked (photo quality, missing fact from the owner, direction trade-off), write one line for Colin: what is blocked, why, and what is needed.

Output: the change list, the blocked list, and the list of fresh screenshots.
```

## 11. Final technical audit

**Use when:** before deploy and again on the live URL.
**Inputs:** live URL (or local path), facts ledger, screenshots at 1440, 768, 390, page source.

```text
Run the technical QA checklist from docs/system/09-technical-qa.md on <URL> at 1440x900, 768x1024, 390x844 and 360x780. This is pass/fail and separate from the design score.

Check every group and report each row result with evidence:
- Layout: sideways scroll, first screen fits, hero subject complete, section rhythm, text overflow, fixed elements not covering content, zoom, no-JS reading.
- Actions: phone (tel:+), email (mailto:), booking, directions, internal anchors, external links, gallery controls (all photos reachable, 44px, keyboard), forms, no href="#".
- Text: computed body 16px+, contrast ratios (4.5:1 body, 3:1 large/UI, 7:1 display over photo), measure and line breaks, text over photos, focus visible, heading order, alt text, no em/en dashes, no emoji, no exclamation marks, no unsupported claims.
- Images: all load, naturalWidth >= rendered CSS width at 1440 and 390, sharpness, crops, one grade, width/height attributes, lazy loading, photos match the facts ledger and are the shop's own work.
- Performance: measured KB first view (<600), whole page (<1500, target 1000), hero (<250, cap 350), other images (<300 each, all <900), fonts, requests, Lighthouse mobile (70+), LCP <=2.5s, CLS <=0.1, INP <=200ms, gallery not all loaded at full size on first paint.
- Accessibility: axe serious/critical = 0, taps 44px+ (48 preferred), keyboard, reduced motion removes movement, motion only from the toolkit, preloader rules, lang/title/meta description.
- Content and hard rules: every fact traces to a ledger ID; reviews verbatim; rating once; no stock/AI/upscale; no purple gradient, pill buttons, fake metrics, captions-as-labels; required sections present; top-of-file comment complete.
- Deploy: self-contained folder, relative links, no hotlinks, CI green, live URL matches local (cache buster), real-phone test, no live overwrite, records updated.

For every failure: ID, what failed, measured value or evidence, exact fix, and the re-test command or step. Do not report a row as pass unless you checked it. End with: PASS, or FAIL with the blocking IDs.
```
