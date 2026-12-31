# Independent critic and the 100-point rubric

The builder never scores its own page. One independent critic judges the rendered page and screenshots with the rubric below. The critic judges the whole page from the first screen to the footer at all three widths, not the first screen alone. Technical pass/fail checks live in `09-technical-qa.md` and are not part of the score, except where a critical defect is defined here.

## 1. Who the critic is and what they get

- A fresh agent or a different model with no part in building the page. If the critic shares the builder's model, say so in the report and treat the result as provisional.
- The critic gets:
  - The live URL (or local preview) and full-page screenshots at 1440, 768 and 390, taken after scrolling so lazy images load, plus first-screen crops at 1440 and 390.
  - The facts ledger (to judge truth and completeness).
  - The design plan: chosen direction, references with the principles, target customer, main conversion goal, and the page composition plan (`02-design-directions.md` section 5) with its composition names and dump justifications.
- The critic does NOT get: the builder's notes, the builder's own scores, the previous critic's scores (unless asked for a pass comparison), or code diffs. The critic may view source only to confirm a fact link, contrast value or alt text, and must say if they did.
- The critic opens the live page, scrolls it top to bottom at each width, views the phone page, and tests the primary actions (phone link, booking link, directions, gallery controls). The critic compares every section with the page composition plan and with the default dump list in `06-layout-composition.md` section 3.
- The builder never tells the critic that a section "must" stay as it is. The plan states the justification; the critic decides whether it holds.

## 2. Rules for scoring

1. Score only what is on the rendered page. No credit for intent, effort or "it will be fixed".
2. No automatic cap for a legitimate design choice (dark ground, big type, rounded photo frame, cards, no photo, long page, short page, serif on a wall). Judge the result against the shop and the customer, not against a favourite style. A card group, list or numbered sequence that the composition plan justifies and that is composed for its content is legitimate and is not capped. The same pattern without a justification is a default dump (category 9).
3. Minimalism is not quality and complexity is not quality. Empty space, extra sections, animation and decoration earn points only when they help the shop.
4. Every category score has a reason in the report. A score without a reason is void.
5. A critical defect fails the page regardless of total. List critical defects first.
6. Do not average away a missing business fact with a beautiful hero, or a generic lower half with a strong first screen. Category minimums below stop that, including category 9.
7. Strengths are listed too (strongest thing, and one thing to keep). Criticism must be specific enough to fix.

## 3. The rubric (100 points)

| Category | Points | What earns the points | Minimum to pass |
|---|---|---|---|
| 1. Visual identity and originality | 14 | 5: a distinct identity built from this shop's own evidence (name, sign, colours, photos, place). 5: an original composition or idea, not a template with new colours. 4: cohesion, one visual language from the hero to the footer. | 10 |
| 2. Layout and composition | 13 | 5: first-screen composition, type and photo interact, one focal point, clear hierarchy. 4: alignment, spacing, margins, columns and use of space; nothing accidental or empty for its own sake. 4: each block is composed for its content: proportions, image and text placement, no leftover half-empty box. | 9 |
| 3. Typography | 10 | 3: faces fit the business and do not read as a reflex pairing. 3: hierarchy, scale, weight, tracking and leading. 2: legibility, measure, line breaks, responsive sizes at 390 and 1440. 2: consistency and restraint (weights and sizes actually needed). | 7 |
| 4. Photography | 12 | 4: hero choice, crop and subject completeness at 1440, 768 and 390. 3: technical quality at display size (real pixels, sharpness, light, clutter). 2: consistency (grade, treatment, relevance, shows this shop's real work). 3: supporting photos, proportions and gallery use, nothing wasted, nothing hidden. | 8 |
| 5. Business fit | 9 | 4: looks and feels like this trade and this shop; the owner would recognise their business. 3: meets what customers of this trade expect to find. 2: brand personality from evidence is reflected in type, colour and tone. | 6 |
| 6. Conversion and usability | 9 | 3: primary action obvious on the first screen and repeated at the close. 3: phone, booking and directions work, are easy to find, and use specific labels. 2: navigation, scrolling, gallery and other controls are usable and discoverable. 1: no friction, no competing actions, no distracting decoration. | 6 |
| 7. Content and trust | 11 | 3: services are clear with plain descriptions. 3: hours, area, location and contact are complete and correct. 3: real proof (reviews, rating, credentials) is used well, not repeated or overblown. 2: copy is specific, concrete and in the owner's voice, with no filler. | 8 |
| 8. Mobile | 10 | 4: mobile hero is composed for the phone (crop, type size, complete subject, action in the first screen). 3: readability, tap sizes, no sideways scroll, nothing clipped. 3: mobile flow (actions reachable, sections in a useful order, sticky bars do not cover content). | 7 |
| 9. Whole-page composition and lower-page quality | 12 | 4: every section has a named composition of its own, chosen for its content; no two consecutive sections share a composition or ground; no composition or ground appears more than twice. 3: no default dump (`06-layout-composition.md` section 3) without a written justification; the justified patterns on the page are composed for their content; at most one card group; at most two list-style sections, never consecutive; no block shape in more than two sections. 2: transitions and flow: seams are deliberate, the page reads as one composition from top to bottom. 2: the ending: the visit/contact section is a deliberate conclusion with one clear primary action, hours integrated once, no repeated contact block; density suits the business. 1: identity carried through: same type roles, colour roles, accent logic and photo grade from the first screen to the footer. | 9 |
| **Total** | **100** | | **85** |

Scoring bands per category: full (90 to 100 percent of points) means the page would hold up beside a studio reference. Mostly (75 to 89 percent) is good with small gaps. Partly (50 to 74 percent) has a real problem that a customer would notice. Missing (under 50 percent) means the job is not done.

### Category 9 automatic-fail conditions

Category 9 scores 0 and the page fails, whatever the total, if any of these is true at 1440 or at 390:

(a) Any two consecutive sections share the same composition or the same ground.
(b) A composition or ground appears more than twice on the page.
(c) A section's main content is a pattern from the default dump list (`06-layout-composition.md` section 3) and the page composition plan has no written justification for it.
(d) The final contact section repeats an earlier contact block in full instead of closing the page.

Below 9/12 the category fails without a critical defect; the page must be redesigned and re-scored. The scroll test (`09-technical-qa.md` section 3) checks the same rules on the finished page at 390 and 1440. The rules behind category 9 are in `06-layout-composition.md` sections 2 to 4.

## 4. Critical defects (automatic fail)

Any one of these fails the page whatever the score:

1. A fabricated or unsourced fact, review, price, rating, year, qualification or claim.
2. A photo that is not the shop's own work shown as its work, an AI or stock image, an upscaled photo, or a photo that misrepresents the service.
3. The primary action (call, book, directions) is missing or broken on a phone, or a link points to a dead or wrong destination.
4. Body text under 16px, contrast below 4.5:1 for body text, sideways scroll at 1440, 768 or 390, or content hidden behind a fixed element.
5. A hero subject cut at a key breakpoint (haircut not shown in full, face cut, product cropped by the frame where the product is the point).
6. Content or reading gated behind JavaScript, a preloader longer than 1.2s, or motion that cannot be disabled with reduced motion.
7. A gallery of 3 or more photos where only the first photo is reachable (no visible control or progress).
8. A whole-page composition failure: any condition (a) to (d) listed under category 9.

## 5. Required criticism format

Every issue gets one block. No vague notes.

```markdown
[ID] <severity: critical / major / minor> | <category>
Problem: <what is wrong, in one sentence>
Where: <URL> at <viewport>, <section name>, <element or selector if known>
Why it lowers quality: <which rubric item and what the customer loses>
Exact fix: <the change: copy, CSS values, element order, file swap>
How to verify: <open what, at which width, and what you should see>
```

Severity guide:

- **Critical:** the fail list in section 4.
- **Major:** costs 2 or more rubric points, or a customer cannot find information or trust the page. Must be fixed before showing Colin.
- **Minor:** worth fixing when cheap; does not block a pass.

Worked example (from the Paradise audit, not a score):

```markdown
[C1] critical | Photography, Mobile, Layout
Problem: The hero photo is a square close-up shown in a tall frame, so the haircut is cut off on both sides at 390 and the bottom of the fade and beard is cut at 1440.
Where: /looks/paradise-barbershop/template.html at 1440x900 and 390x844, first screen, .hero-img
Why it lowers quality: Photography 5 and Mobile 4 are lost; a barber page whose hero does not show a finished cut fails the one thing the customer came to see.
Exact fix: Use a source photo that shows the full cut (hairline to neck, both sides). Crop a 16:10 desktop frame from it with the whole head inside the frame and the face in the upper third; crop a separate 4:5 phone frame at 780px wide or more. Move the headline so it does not cover the cut.
How to verify: At 390x844 and 1440x900 the full haircut (top, sides, neckline, beard if present) is visible with at least 5% margin from the frame edges, and the headline does not overlap the head.
```

## 6. Pass, fail and passes

- Pass: total 85 or more, every category at or above its minimum, zero critical defects, and the scroll test passed at 390 and 1440 (`09-technical-qa.md` section 3, S1 to S8).
- If total is 85+ but a category is under its minimum: fail, fix that category.
- Pass 1 runs after the full build and desktop/mobile refinement. Fix every critical and major issue. Re-shoot and run pass 2 with a fresh critic. Continue while the page is under 85 or a major issue remains, up to 3 passes. At pass 3, if still failing, stop and report to Colin what is blocking (photo quality, missing facts, a direction trade-off) instead of polishing in circles.
- Stop rule: when a pass scores 85+ and improved fewer than 2 points over the previous pass, stop and ship.
- The builder may disagree with a critic only with evidence (for example a fact the critic misread). The critic's verdict stands on taste; the builder fixes or reports the gap as blocked. Never edit the page to hide a gap from the next critic.
- A critic report is invalid if the critic did not open the page at all 3 widths and did not view the full-page screenshots.

## 7. Report template

```markdown
# Critic report: <business>, pass <n>
- Critic: <agent or model>, independence: <different model / same model>
- Viewed: live URL <url>, 1440, 768, 390, full page, first screens
- Date:

## Verdict: <pass / fail>
- Total: <n>/100
- Critical defects: <none / list>

| Category | Score | Max | Min to pass | Reason |
|---|---|---|---|---|
| 1. Visual identity and originality | | 14 | 10 | |
| 2. Layout and composition | | 13 | 9 | |
| 3. Typography | | 10 | 7 | |
| 4. Photography | | 12 | 8 | |
| 5. Business fit | | 9 | 6 | |
| 6. Conversion and usability | | 9 | 6 | |
| 7. Content and trust | | 11 | 8 | |
| 8. Mobile | | 10 | 7 | |
| 9. Whole-page composition and lower-page quality | | 12 | 9 | |

## Whole-page notes (dump list check, repeated blocks, seams, ending)
## Strongest thing (keep this)
## Issues (in severity order, required format)
## Blocked items (cannot be fixed without new facts or photos)
```
