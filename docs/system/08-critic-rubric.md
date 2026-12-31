# Independent critic and the 100-point rubric

The builder never scores its own page. One independent critic judges the rendered page and screenshots with the rubric below. Technical pass/fail checks live in `09-technical-qa.md` and are not part of the score, except where a critical defect is defined here.

## 1. Who the critic is and what they get

- A fresh agent or a different model with no part in building the page. If the critic shares the builder's model, say so in the report and treat the result as provisional.
- The critic gets:
  - The live URL (or local preview) and full-page screenshots at 1440, 768 and 390, taken after scrolling so lazy images load, plus first-screen crops at 1440 and 390.
  - The facts ledger (to judge truth and completeness).
  - The design plan: chosen direction, references with the principles, target customer and main conversion goal.
- The critic does NOT get: the builder's notes, the builder's own scores, the previous critic's scores (unless asked for a pass comparison), or code diffs. The critic may view source only to confirm a fact link, contrast value or alt text, and must say if they did.
- The critic opens the live page, scrolls it top to bottom at each width, views the phone page, and tests the primary actions (phone link, booking link, directions, gallery controls).

## 2. Rules for scoring

1. Score only what is on the rendered page. No credit for intent, effort or "it will be fixed".
2. No automatic cap for a legitimate design choice (dark ground, big type, rounded photo frame, cards, no photo, long page, short page, serif on a wall). Judge the result against the shop and the customer, not against a favourite style.
3. Minimalism is not quality and complexity is not quality. Empty space, extra sections, animation and decoration earn points only when they help the shop.
4. Every category score has a reason in the report. A score without a reason is void.
5. A critical defect fails the page regardless of total. List critical defects first.
6. Do not average away a missing business fact with a beautiful hero. Category minimums below stop that.
7. Strengths are listed too (strongest thing, and one thing to keep). Criticism must be specific enough to fix.

## 3. The rubric (100 points)

| Category | Points | What earns the points | Minimum to pass |
|---|---|---|---|
| 1. Visual identity and originality | 15 | 5: a distinct identity built from this shop's own evidence (name, sign, colours, photos, place). 5: an original composition or idea, not a template with new colours. 5: cohesion, one visual language from the hero to the footer. | 11 |
| 2. Layout and composition | 15 | 5: first-screen composition, type and photo interact, one focal point, clear hierarchy. 5: section rhythm, no three sections in a row with the same shape, transitions that lead the eye. 5: alignment, spacing, margins, use of space, nothing accidental or empty for its own sake. | 11 |
| 3. Typography | 12 | 3: faces fit the business and do not read as a reflex pairing. 4: hierarchy, scale, weight, tracking and leading. 3: legibility, measure, line breaks, responsive sizes at 390 and 1440. 2: consistency and restraint (weights and sizes actually needed). | 8 |
| 4. Photography | 15 | 5: hero choice, crop and subject completeness at 1440, 768 and 390. 4: technical quality at display size (real pixels, sharpness, light, clutter). 3: consistency (grade, treatment, relevance, shows this shop's real work). 3: supporting photos and gallery use, nothing wasted, nothing hidden. | 11 |
| 5. Business fit | 10 | 4: looks and feels like this trade and this shop; the owner would recognise their business. 3: meets what customers of this trade expect to find. 3: brand personality from evidence is reflected in type, colour and tone. | 7 |
| 6. Conversion and usability | 10 | 3: primary action obvious on the first screen and repeated at the close. 3: phone, booking and directions work, are easy to find, and use specific labels. 2: navigation, scrolling, gallery and other controls are usable and discoverable. 2: no friction, no competing actions, no distracting decoration. | 7 |
| 7. Content and trust | 12 | 3: services are clear with plain descriptions. 3: hours, area, location and contact are complete and correct. 3: real proof (reviews, rating, credentials) is used well, not repeated or overblown. 3: copy is specific, concrete and in the owner's voice, with no filler. | 9 |
| 8. Mobile | 11 | 4: mobile hero is composed for the phone (crop, type size, complete subject, action in the first screen). 3: readability, tap sizes, no sideways scroll, nothing clipped. 4: mobile flow (actions reachable, sections in a useful order, sticky bars do not cover content). | 8 |
| **Total** | **100** | | **85** |

Scoring bands per category: full (90 to 100 percent of points) means the page would hold up beside a studio reference. Mostly (75 to 89 percent) is good with small gaps. Partly (50 to 74 percent) has a real problem that a customer would notice. Missing (under 50 percent) means the job is not done.

## 4. Critical defects (automatic fail)

Any one of these fails the page whatever the score:

1. A fabricated or unsourced fact, review, price, rating, year, qualification or claim.
2. A photo that is not the shop's own work shown as its work, an AI or stock image, an upscaled photo, or a photo that misrepresents the service.
3. The primary action (call, book, directions) is missing or broken on a phone, or a link points to a dead or wrong destination.
4. Body text under 16px, contrast below 4.5:1 for body text, sideways scroll at 1440, 768 or 390, or content hidden behind a fixed element.
5. A hero subject cut at a key breakpoint (haircut not shown in full, face cut, product cropped by the frame where the product is the point).
6. Content or reading gated behind JavaScript, a preloader longer than 1.2s, or motion that cannot be disabled with reduced motion.
7. A gallery of 3 or more photos where only the first photo is reachable (no visible control or progress).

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

- Pass: total 85 or more, every category at or above its minimum, zero critical defects.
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
| Visual identity and originality | | 15 | 11 | |
| Layout and composition | | 15 | 11 | |
| Typography | | 12 | 8 | |
| Photography | | 15 | 11 | |
| Business fit | | 10 | 7 | |
| Conversion and usability | | 10 | 7 | |
| Content and trust | | 12 | 9 | |
| Mobile | | 11 | 8 | |

## Strongest thing (keep this)
## Issues (in severity order, required format)
## Blocked items (cannot be fixed without new facts or photos)
```
