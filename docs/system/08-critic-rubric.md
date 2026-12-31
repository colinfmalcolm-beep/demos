# Independent critic and the 100-point rubric

The builder never scores its own page. One independent critic judges the rendered page from the first screen to the footer at every required width. Technical pass/fail checks live in `09-technical-qa.md`; a critical technical, accessibility or business-accuracy failure fails the page whatever the score.

Standards behind the rubric: `12-quality-standard.md` (fixed principles and business-specific choices) and `06-layout-composition.md` (whole-page art direction and the default pattern list).

## 1. Who the critic is and what they get

- A fresh agent or a different model with no part in building the page. If the critic shares the builder's model, the report says so and the result is provisional.
- The critic gets:
  - The live URL (or local preview) and full-page screenshots at 1440, 1200, 390 and 375, taken after scrolling so lazy images load, plus first-screen crops at 1440 and 390.
  - The facts ledger (to judge truth and completeness).
  - The pre-build design strategy, the page composition plan with its one-line reasons for any default pattern, the chosen references with the principles taken, and the presentation choices from `13-presentation-library.md`.
- The critic does NOT get: the builder's notes, the builder's own scores, the previous critic's scores (unless asked for a pass comparison), or code diffs. The critic may view source only to confirm a fact link, contrast value, alt text or sizing, and says so.
- The critic opens the page, scrolls top to bottom at every width, views the phone page, and tests the primary actions (phone, booking, directions, gallery controls, keyboard).
- The builder never tells the critic that a section "must" stay. The plan states the reason; the critic decides if it holds.

## 2. The five critic lenses

Every critic report uses all five lenses. They are ways of seeing, not five separate scores.

| Lens | Question it answers | Looks at |
|---|---|---|
| 1. Art director | Does this look like an exceptionally talented studio made it for this shop? | Whole-page composition, identity, type, colour, rhythm, seams, the ending; the lower half as closely as the hero. |
| 2. Photography editor | Do the photos sell the work with art direction? | Choice, crop, proportion, placement, sharpness at display size, subject completeness, grade, variety, mobile crop. |
| 3. Shop owner | Would I recognise and trust my own shop in 5 seconds? | Name, trade, place, personality, real work, real facts, tone, absence of anything that embarrasses the owner. |
| 4. Customer on a phone | Can I act in 5 more seconds? | First screen at 375 and 390: what is sold, where, next step, proof; tap sizes, scrolling, sticky bars, gallery, hours, directions. |
| 5. Copy editor and fact checker | Is every line true, specific and the owner's voice? | Facts against the ledger, verbatim reviews, banned words, no dashes or exclamation marks, no filler, no block descriptions, no research provenance. |

## 3. Rules for scoring

1. Score only the rendered page. No credit for intent, effort or "it will be fixed".
2. No automatic cap for a legitimate design choice (dark ground, big type, rounded photo frame, cards, no photo, long page, short page). Judge the result against this shop and its customer, not against a favourite style.
3. Minimalism is not quality and complexity is not quality. Empty space, extra sections, animation and decoration earn points only when they help the shop.
4. Every score has a written reason. A score without a reason is void.
5. Any critical failure fails the page whatever the total. List critical failures first.
6. Do not average away a missing business fact with a beautiful hero, or a generic lower half with a strong first screen.
7. Strengths are listed too: the strongest thing and one thing to keep.
8. The page is judged as a whole. The first screen cannot carry the score: categories 1 and 2 earn most of their points below the first screen.

## 4. The rubric (100 points)

| # | Category | Points | What earns the points |
|---|---|---|---|
| 1 | Visual identity and originality | 20 | 8: a distinct identity built from this shop's evidence (name, sign, colours, photos, place, owner), not a house style or the last shop with new colours. 6: an original composition or idea that could not be swapped onto another shop unchanged. 6: cohesion and identity carried from hero to footer on every section, including the lower half. |
| 2 | Layout and composition | 20 | 6: first-screen composition; type and photo interact; one focal point; clear hierarchy. 6: the lower half: every section has a composition chosen for its content and a reason to exist; no default pattern without a one-line reason at the top of the build plan; no two consecutive sections share a composition or ground; no composition or ground more than twice. 4: seams and transitions between sections are deliberate; the page flows as one composition. 4: the ending closes the page; density follows the content; nothing accidental, nothing empty to fill space. |
| 3 | Typography and hierarchy | 15 | 5: faces fit the business and have character; not a reflex pairing; banned faces only with the existing-brand exception. 5: hierarchy, scale, weight, tracking, leading, line breaks at 1440 and 390. 3: legibility, measure, body 16px or more, contrast. 2: consistency and restraint; only the weights and sizes the page uses. |
| 4 | Photography and art direction | 15 | 5: hero chosen by the intended composition; subject complete at every width; crop and clutter handled. 4: technical quality at display size: real pixels, sharpness, light, colour, no upscaling. 3: variety and placement: proportions and positions vary; gallery is reachable and composed; no identical boxes. 3: consistency and truth: one grade, real work of this shop, nothing stock, AI or borrowed. |
| 5 | Business suitability and conversion | 15 | 5: looks and feels like this trade and this shop; the owner would recognise it. 4: meets what this trade's customer expects to find (services, area, hours, booking, estimate, directions as relevant). 3: primary action obvious on the first screen and at the close; labels say what happens. 3: the customer journey is complete: what, where, proof, next step, what happens after the call or visit; no competing primary actions. |
| 6 | Copywriting and content | 10 | 3: specific, concrete, in the owner's voice; no filler, no generic praise, no sentence that describes the block below it. 3: complete and correct facts (services, hours, area, location, contact, real proof). 2: reviews are verbatim, attributed and well placed. 2: no research provenance shown, no banned words, no em or en dashes, no exclamation marks, no emoji, no invented claims. |
| 7 | Mobile experience | 5 | 2: mobile first screen is composed for the phone: crop, type, action, proof. 2: readability, tap sizes 44px or more, no sideways scroll, nothing clipped or covered. 1: mobile flow is art-directed: sections keep their composition in reflow; sticky bars do not cover content. |
| **Total** | | **100** | **Pass: 95 or more** |

Scoring bands: full (90 to 100 percent) holds up beside a studio reference; mostly (75 to 89 percent) is good with small gaps; partly (50 to 74 percent) has a real problem a customer would notice; missing (under 50 percent) means the job is not done.

### Whole-page rule

The page is judged as a whole. If the lower half is weak (any default pattern without a reason, repeated composition or ground, information-filling, a list of cards or bands, an ending that repeats a contact block), categories 1 and 2 each score 11 or less and the page fails, whatever the first screen earns. A strong hero with a weak lower half fails.

### Default pattern rule

The default patterns in `06-layout-composition.md` section 3 are banned unless the business and the reference call for them and the build plan states a one-line reason at the top. A default pattern with no reason, or one that is not composed for this shop's content, is a fault in category 2 and in category 1 (it reads as template).

## 5. Critical failures (automatic fail)

Any one of these fails the page whatever the score:

1. A fabricated or unsourced fact, review, price, rating, year, qualification or claim (business accuracy).
2. A photo that is not the shop's own work shown as its work, an AI or stock image, an upscaled photo, or a photo that misrepresents the service.
3. The primary action (call, book, directions, quote) is missing or broken on a phone, or a link points to a dead or wrong destination.
4. Body text under 16px, contrast below 4.5:1 for body text, sideways scroll at 1440, 1200, 390 or 375, or content hidden behind a fixed element.
5. A hero subject cut at a key breakpoint (haircut not shown whole, face cut, product cropped where the product is the point).
6. Content or reading gated behind JavaScript, a preloader longer than 1.2s, or motion that cannot be stopped with reduced motion.
7. A gallery of 3 or more photos where only the first photo is reachable, or controls smaller than 44px.
8. A keyboard trap, focus not visible on a control, or a primary action unreachable by keyboard.
9. The SEO record is missing or contradicts the facts ledger (`09-technical-qa.md` section 12).
10. A weak lower half under the whole-page rule above.

## 6. Required fault format

Every fault states four things in this order. No vague notes.

```markdown
[ID] <severity: critical / major / minor> | <category> | <lens>
Location: <URL or page> at <width>, <section name>, <element or selector if known>
Actual problem: <what is wrong on the rendered page, in one sentence>
Why it matters: <which rubric item is lost and what the customer or owner loses>
Exact correction: <the change: copy, CSS values, element order, file swap, crop box>
Verify: <open what, at which width, and what you should see>
```

Severity guide:
- **Critical:** the fail list in section 5.
- **Major:** costs 2 or more rubric points, or a customer cannot find information or trust the page. Fix before showing Colin.
- **Minor:** worth fixing when cheap; does not block a pass.

Worked example (from the Paradise audit, not a score):

```markdown
[C1] critical | Photography and art direction, Mobile | Photography editor
Location: looks/paradise-barbershop/template.html at 1440x900 and 390x844, first screen, .hero-img
Actual problem: The hero photo is a square close-up shown in a tall frame, so the haircut is cut off on both sides at 390 and the bottom of the fade and beard is cut at 1440.
Why it matters: Photography and mobile points are lost; a barber page whose hero does not show a finished cut fails the one thing the customer came to see.
Exact correction: Use a source photo that shows the full cut (hairline to neck, both sides). Crop a 16:10 desktop frame from it with the whole head inside and the face in the upper third; crop a separate 4:5 phone frame at 780px wide or more. Move the headline so it does not cover the cut.
Verify: At 390x844 and 1440x900 the full haircut (top, sides, neckline, beard if present) is visible with at least 5% margin from the frame edges, and the headline does not overlap the head.
```

## 7. Pass, fail and passes

- **Pass:** total 95 or more, zero critical failures, and the whole-page rule met (categories 1 and 2 each at least 12/20). The scroll test (`09-technical-qa.md` section 3) and technical QA are separate hard gates.
- **Fail:** total under 95, any critical failure, or the whole-page rule broken. There are no per-category minimums to trade against; the total and the whole-page rule do the work.
- **Passes:** pass 1 after the full build and desktop/mobile refinement. Fix every critical and major fault. Re-shoot and run pass 2 with a fresh critic. Continue while the page is under 95 or a major fault remains, up to 3 passes. At pass 3, if still failing, stop and report to Colin what is blocking (photo quality, missing facts, a direction trade-off) instead of polishing in circles.
- **Stop rule:** when a pass scores 95 or more and improved fewer than 1 point over the previous pass, stop and ship.
- The builder may disagree with a critic only with evidence (for example a fact the critic misread). The critic's verdict stands on taste; the builder fixes or reports the gap as blocked. Never edit the page to hide a gap from the next critic.
- A critic report is invalid if the critic did not open the page at all required widths and did not view the full-page screenshots.

## 8. Report template

```markdown
# Critic report: <business>, pass <n>
- Critic: <agent or model>, independence: <different model / same model>
- Viewed: live URL <url>, 1440, 1200, 390, 375, full page, first screens
- Inputs seen: facts ledger, design strategy, page composition plan, references, presentation choices
- Date:

## Verdict: <pass / fail>
- Total: <n>/100
- Critical failures: <none / list>

| Category | Score | Max | Reason |
|---|---|---|---|
| 1. Visual identity and originality | | 20 | |
| 2. Layout and composition | | 20 | |
| 3. Typography and hierarchy | | 15 | |
| 4. Photography and art direction | | 15 | |
| 5. Business suitability and conversion | | 15 | |
| 6. Copywriting and content | | 10 | |
| 7. Mobile experience | | 5 | |

## Five lenses
- Art director:
- Photography editor:
- Shop owner:
- Customer on a phone:
- Copy editor and fact checker:

## Whole-page notes (default patterns and their reasons, repeated blocks, seams, ending)
## Strongest thing (keep this)
## Faults (in severity order, required format)
## Blocked items (cannot be fixed without new facts or photos)
```
