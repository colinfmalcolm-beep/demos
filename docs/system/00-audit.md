# Audit of the current system and the 7 live pages (historical)

> **Historical record, 30 December 2026. Do not follow this file as rules.** The 85-point rubric, the 9 categories (including category 9 Technical), the 9/12 whole-page score and the D1 to D10 default-dump rules described here were replaced on 31 December 2026. Current rules: `08-critic-rubric.md` (95-point rubric), `06-layout-composition.md` (B1 to B12 default patterns), `12-quality-standard.md`, `13-presentation-library.md`. Full replacement table: `14-retro-audit-2026-12-31.md` section 5. Kept only as the record of what was found on 30 Dec.

Date: 30 December 2026. Read-only. No demo page was edited.

## 1. What was checked

Pages checked live on GitHub Pages with a random cache buster, full page, at 1440x900, 768x1024 and 390x844, scrolled in steps so lazy images loaded:

1. `looks/paradise-barbershop/template.html` (current trade template)
2. `looks/jj-painting/look-1.html`
3. `looks/white-wall-renovation/look-2.html`
4. `looks/royal-city-plumbing/look-3.html`
5. `looks/york-custom/look-3.html`
6. `looks/am-building/look-3.html`
7. `looks/mr-pro-plus/look-2.html`

Also read: all five attached spec files, `specs/good-ai-web-process.md`, `docs/look-brief.md`, `docs/critics-protocol.md`, `docs/design-sources.md`, `docs/references-index.md`, `references/bank2.md`, `references/bank2.json`.

Also checked over the network on 31 December 2026:

- All 29 `bank2.json` URLs: 27 answer HTTP 200 with matching titles. `https://lkbny.com/` now redirects to `https://licariconstruction.com/`. Two sites put a Cloudflare check in front of automated requests and answer 403: `interiorsbydesignuk.com` and `wam.studio`. They are not recorded as dead.
- Gallery entry points: Awwwards main and category pages (barber, gym, coffee, beauty) answer 200. One Page Love main and tag pages (barber, cafe, gym, hair, tattoo, landscaping, electrician) answer 200. Refero answers 200. Godly redirects to `https://recent.design/` and answers 200. SiteInspire, Land-book and Behance answer bot checks (429, 403, 403) to automated requests.
- All 7 pages: no sideways scroll, no broken images, no console errors at any of the 3 widths.

Not verified: how any shop owner reacted to these 7 pages (no owner log entry was found in the repo), live Google listing facts (not re-read), and rendering in Safari or Firefox (Chromium only).

## 2. Measurements

Transfer size is the Chromium transfer total after a full scroll (HTML, CSS, fonts, images); it shifts with caching and compression. Section heights are from the live DOM.

| Page | Page height 1440 / 390 | Transfer | Photos on page | Hero type 1440 | Main issue |
|---|---|---|---|---|---|
| Paradise Barbershop template | 3390 / 3300 | 1469 KB | 5 (1 hero + 4 gallery) | 158px condensed | Hero crop cuts the haircut; below the hero goes flat |
| J&J Painting look 1 | 3246 / 3688 | 96 KB | 3 | 128px serif | Supporting photos are weak and mismatched; thin facts |
| White Wall look 2 | 3054 / 2540 | 317 KB | 1 | 232px serif | Reviews are long paragraphs set at 32px; one photo only |
| Royal City Plumbing look 3 | 1111 / 949 | 79 KB | 0 | 132px condensed | The page is a poster: no services, hours, or area detail |
| York Custom look 3 | 3369 / 2376 | 94 KB | 1 | 120px serif | Photo is 800px shown at 800px and is a bathroom only; headline covers kitchens and basements |
| AM Building look 3 | 1607 / 1354 | 162 KB | 2 | 80px heavy sans | Nothing about services or hours; page ends almost at once |
| Mr. PRO+ look 2 | 2791 / 3430 | 104 KB | 1 | 164px heavy sans | Ordinary kitchen photo fills the hero window; rating and phone repeated |

## 3. What the strongest pages do well

These decisions are kept:

- **AM Building, hero.** One decisive, sharp, daylight photo of the finished kitchen, full width, no scrim, then the headline and call button on clean white under it. It proves the work in one glance. This is the best first screen in the set.
- **York Custom, identity.** A giant Bodoni headline, one real renovation photo in a rounded frame, dark field against warm light panels, and one accent (gold) doing one small job. It looks like one designer made the whole page.
- **White Wall, type as identity.** A 232px wordmark, a striped monogram made in CSS, a deep green used for one band, and a short trades list in two columns. No photo is needed to hold the first screen.
- **Royal City, headline.** "Plumbing in Guelph." says the trade and the city with two colours. Clear, specific, no vague promise. The type choice (Saira Condensed) fits a trade.
- **Mr. PRO+, hero idea.** "RE [photo] MODEL" is a real idea, not a template. A shop owner remembers it.
- **J&J, hero.** A mural photo with a worker in frame is the right kind of subject: the work and a person doing it.
- **Lower pages that hold up:** York (dark, light, dark alternation, big quote, clear call column with address and hours) and AM (paper visit band with the shopfront beside the address).
- **Facts discipline.** Every one of these pages is honest about the facts it has. The weakness is what it leaves out, not what it invents.

## 4. What is wrong

### 4.1 The barber hero crop

- Source: a close head shot on black, cropped 25 percent, focus 50,0, saved as a square 2000x2000.
- Desktop: a square image in a 1399x874 frame with `object-position: 50% 0%` shows the top 62 percent of the square. The bottom 38 percent, the fade and beard, is cut off. The 158px headline then covers the chin and beard area.
- Phone: the square in a 361x788 frame shows only 46 percent of the image width, with `object-position: 64% 0%`. Both sides of the head are cut.
- The same photo looks soft because the face fills half the frame from a listing photo.
- Verdict: the failure is photo choice plus crop math, not the one-photo idea. A barber hero must show the haircut from hairline to neck, and the frame must be chosen from the subject, not the other way round.

### 4.2 Every page is the same skeleton

Five of seven first screens are one photo with type on it (four with text laid over the photo, one with the photo in a strip). Two are type-led. Every page then runs the same order: heading, short list, one or two long reviews, phone or visit band, footer. Colours and fonts change; the composition does not. A plumber, a painter, a renovator and a barber should not get the same page shape.

### 4.3 Minimalism costs business information

What the 7 pages leave out (from the live DOM):

- **Services in plain words:** missing on Royal City, AM, White Wall (only 6 to 10 word lines), York (no descriptions for fireplaces and built-ins).
- **Hours in hero or visit block:** missing on Royal City, AM; one small line on White Wall and J&J.
- **Area served:** missing on all 7 except a city name; no page says which towns or neighbourhoods are covered.
- **Booking:** the Paradise comment says the shop has a Booksy page, but the page has no booking link.
- **Prices or estimate process:** no page explains what a quote includes or what happens after the call.
- **FAQs:** none on any page.
- **Email:** not offered on any page that has a phone only (correct if no real email exists).
- **Footer:** Paradise has no footer; Royal City and J&J footer is one name line; footers do not repeat address, phone or hours.
- **Photo proof:** York has one photo for four services; White Wall has one photo for five trades; Royal City and AM have none or two.

A stranger on a phone can learn the name, the phone and one claim within 5 seconds. They cannot learn what is included, when the shop is open, whether it serves their town, or what happens next.

### 4.4 What reads generic or AI-made

- Cream ground, serif display, small caps labels, one hairline, one muted accent: J&J, White Wall, York (which uses dark/light instead of cream but the same family).
- A long review set in the display face at 30 to 60px with the reviewer's name in mono caps: three of seven pages. The device is now a tell.
- Lower-case or sentence-case statements that sound profound but say nothing: "One crew, one plan." and "painted with care."
- Repeated small mono uppercase labels with 0.14em tracking on nearly every block.
- The same section recipe (heading, paragraph, two-column list, quote) with the same 100px gap.
- The card/box reflex is gone, but it was replaced by an equally fixed reflex: big type, lots of air, one quote, nothing else.
- Words that fail the specificity test: "professional, on time and detail-oriented" as a review section heading (taken from the review itself, so it repeats the quote), "Walls, cabinets and trim, painted with care."

### 4.5 Where the process kills originality

- One fixed format is applied to every trade: the template plus five look variants that are all judged against the same shape family.
- The five-look set spreads the builder across five pages. Only one look is ever fully finished; the rest are throwaway.
- Picking "a reference look" first, then pouring the shop into it, reverses the right order. The shop's photos, facts and customers should pick the layout. The reference should sharpen that choice, not replace it.
- The 16 MotionSites shapes were used up by set 5, so later sets were forced into gallery shapes by availability, not fit. "No shape used in the same city" is a real need, but it was enforced on named shapes instead of on compositions.
- The 9.5 gate is measured on screenshots against an art-director ideal, not against the customer's job. It rewards taste signals (big type, empty space, one photo) and cannot see missing services, hours or a cropped haircut.
- The builder chooses the reference, the direction and the critic's input, then the builder fixes the gaps the critic named. There is no step where anyone other than the builder states what a real customer needs to find on the page.

### 4.6 Rules that are needlessly restrictive

| Old rule | Where it lives | Why it gets in the way |
|---|---|---|
| One photo format for every trade | attached specs, `template.html` | Four trades with different customer jobs get one composition |
| Five looks per business | `docs/look-brief.md` | Four pages of effort are discarded; none gets deep polish |
| No scroll or 3D motion at all | rejected trials, carried into later briefs | Bans movement because bad parallax was rejected, not because movement is wrong |
| Banned font list (Inter, Roboto, Arial, DM Sans, Playfair, Fraunces, Cormorant, Instrument) | `docs/look-brief.md` | Did not stop the AI look: Fraunces is on White Wall look 2, which was one of the better pages. A ban list is no substitute for a reason to choose a face |
| Never more than 2 typefaces | `refs/expensive-spec.md` | A third face with one clear job (a mark, numerals, a hand-painted sign) is legitimate |
| Three colours only, no pure black or white | `refs/expensive-spec.md` | AM Building and Mr. PRO+ both use pure white and read clean; the rule was already ignored |
| Hero must show name, city, rating, call button and 23+ words | `refs/hero-shapes.md` | Forces the same five-item cluster into every first screen and penalises a shop with few real reviews |
| No cards, no badges, no icons, no bento, no rules | project notes in `docs/references-index.md` | Techniques are not the problem; purposeless use is |
| One phone mention per screen | `docs/look-brief.md` | Real pages need a phone in the visit block and footer; the rule is really about one competing primary action |
| Gallery is one photo per view, swipe only, no arrows, dots or thumbnails | `refs/expensive-spec.md` | Hides 3 of 4 photos; a thumb or a visible next control costs nothing and gets the work seen |
| Every page gets a preloader | `refs/preloader-spec.md` | An 0.8s curtain on every shop page is ceremony; it is only useful when the hero is heavy and it covers the settle |
| Fixed 20 to 30 percent crop | `tools/photo/photo.mjs` | A good guard for batch work, but a hero sometimes needs a wider frame to keep the subject whole |
| Facts from the Google listing only | `docs/design-sources.md` | The listing often lacks services, booking and prices that the shop's own site has |

## 5. Why the gate passed pages Colin called bad

1. **It measured resemblance, not usefulness.** The critic compared the page to its reference and scored taste. Missing services, hours and booking links cost nothing on that scorecard.
2. **The critic never saw the facts ledger.** It could not know the shop has a Booksy page, 98 photos or 7-day hours, so it could not flag their absence.
3. **The rubric was one number.** There was no separate mobile, content, photography or conversion score, so a strong hero could carry a weak lower page.
4. **The first screen was the whole test.** The lower 70 percent of the page (where the flatness Colin named lives) was barely scored.
5. **Photo resolution was never a score item.** An 800px photo shown at 800px, a 640px kitchen at 539px, and a soft hero crop all passed.
6. **The builder supplied the critic's materials and then graded the fixes.** The direction, reference and "biggest gaps" all came from the same side.
7. **Five looks diluted the work.** The set was scored as a set; the one look Colin later picked had the least time spent on it.

## 6. Rules removed or changed, and why

All of these are now stated in the new files. This table is the record of the conflict resolution.

| Old rule | New rule | Why |
|---|---|---|
| One fixed one-photo skeleton | 8 directions A to H, chosen by scorecard (`02-design-directions.md`) | Different businesses have different customer jobs and photo supplies |
| Five looks per business, 9.5 gate from a panel | One direction, optional second first-screen comp only; 100-point rubric, 85 pass (`08-critic-rubric.md`) | One finished page beats five half-finished ones; the score now covers content and mobile |
| Hero must hold name, city, rating, call button, 23+ words | First screen holds what the shop sells, where it is, one primary action, and one proof point when real proof exists | No real proof, no fake proof; no word count target |
| No scroll or 3D motion | Small motion toolkit allowed: hero settle, one section reveal, hover, gallery snap (`06-layout-composition.md`) | The rejected trials were bad motion, not motion |
| Banned font list | Reason rule, shortlist and project ledger (`05-typography-colour.md`, `ledger.md`) | Bans were ignored and did not prevent the AI look |
| Max 2 typefaces | 1 or 2 families; a third only with one named job | Legitimate identity devices were banned for no gain |
| 3 colours only, no pure white or black | 4 to 7 role tokens; pure white allowed with a reason; tinted black preferred | The old rule was already broken by good pages |
| No cards, icons, badges, rules, bento | Purpose test for every technique; purple gradients, fake metrics, pill buttons, vague copy stay banned | Banning techniques produced a different fixed look |
| One phone mention per screen | One primary action per screen; phone may also appear in visit block and footer | Distinguishes focus from duplication |
| Swipe-only gallery with no controls | Gallery pattern by photo count; visible controls and progress; thumbnails allowed | A gallery nobody can see has no job |
| Preloader on every page | Preloader optional, only to cover hero decode, max 1.0s, once per session | Removes ceremony; keeps the trick where it pays |
| Facts from Google listing only | Any authoritative source, logged with URL and date (`07-content-business.md`) | The listing is often incomplete; the owner's site and booking page are better for services |
| Each photo used once per page | Gallery photos once; the hero photo may repeat once as a deliberate detail chip | A designed crop of the same photo is a legit device, not a second photo |
| Crop 20 to 30 percent always | 20 to 30 percent is the batch default; a hero crop follows the subject and the frame, recorded in the page comment | The barber crop failed because the frame overruled the subject |
| Taps 48px (old docs) vs 44px (Colin) | 44px floor, 48px default for primary buttons | Resolves the conflict at the safer default |
| "Copy the look" of a reference | Adapt named principles from 3 or more references | Copying a look overwrites the shop's identity; adapting a principle keeps it |
| 5 fresh critics, art director veto, 9.5 | One independent critic per pass, 100-point rubric, 2 passes minimum when gaps remain | Simpler, cheaper, and tied to the customer |

## 7. What the new system must prove on the next page

1. The hero photo shows the subject whole at 1440, 768 and 390.
2. The page says what the shop sells, where it works, when it is open and what to do next, and every fact traces to a source.
3. Every section has its own named composition; no two consecutive sections share a composition or ground; no composition or ground appears more than twice; no unjustified default information dump.
4. Every photo is shown at or below its real pixels, and none is soft on a 2x phone.
5. The page looks like this shop, not like the last shop with new colours.
6. A technical pass and an independent score of 85+ (with every category at or above its minimum) are both recorded before Colin sees it.
7. The bottom half passes the scroll test S1 to S8 at 390 and 1440 (`09-technical-qa.md` section 3) and does not read as a generic landing page.

## 8. Added 31 December 2026: whole-page art direction

Colin's requirement: a page must not be impressive only above the fold. Every section below the first screen is art-directed as part of one composition. The rules live in `06-layout-composition.md` sections 2 to 4; the plan is in `02-design-directions.md` section 5; the check is the scroll test in `09-technical-qa.md` section 3; the score row is category 9 in `08-critic-rubric.md`.

Rules added:

- The page composition plan (template in `02-design-directions.md` section 5) is written before type, colour and code. Every section, including the first screen, has a named composition chosen for its content, with its facts, presentation type, justification for any default pattern, relationship to the sections above and below, transition out, ground and density.
- Default information dumps D1 to D10 (`06-layout-composition.md` section 3) are not banned, but are never a default. Each one needs a written justification in the plan. The list: stacked bullet lists as a section's content; repeated three-column card layouts; decorative 01/02/03 numbering; icon-and-text feature rows; repeated heading-paragraph-button blocks; generic "Why Choose Us"; generic "Our Services" card grids; unnecessary feature lists; repeated contact information; identical sections with a different ground colour.
- Every section is art-directed: vary image placement, text position, proportions, typography, ground, image size, alignment, whitespace and density. Seams between sections carry a deliberate transition device. The last section is the visit/contact conclusion.
- The scroll test (S1 to S8 in `09-technical-qa.md` section 3) runs on the finished page at 390 and 1440 as a hard gate before deploy. It passes only when all rows pass at both widths and the critic scored category 9 at 9/12 or more.
- The rubric has a ninth category, Whole-page composition and lower-page quality, 12 points, minimum 9. The other eight maxima and minima were rebalanced to keep 100 points: visual identity 14 (min 10), layout 13 (min 9), typography 10 (min 7), photography 12 (min 8), business fit 9 (min 6), conversion 9 (min 6), content and trust 11 (min 8), mobile 10 (min 7). Pass stays 85.
- The workflow has 21 stages: Stage 9 is the page composition plan and Stage 18 is the scroll test, a hard gate before deploy. The prompt library has 13 prompts, adding "Page composition plan" and "Final scroll test".
- `07-content-business.md` now has a presentation menu for each information type (services, projects, reviews, hours, contact, about, FAQ, process, prices, trust). The old layout plan template in `06` moved to `02` section 5, one plan for the whole page.

Rules dropped or changed:

| Old rule | New rule | Why |
|---|---|---|
| No three consecutive sections may share the same layout shape or ground (`06`, `08`, `09` L4, `01` Stage 9, `11`, `10`) | Every section has a named composition of its own; no two consecutive sections share a composition or ground; no composition or ground appears more than twice | Three-in-a-row let five of six sections still read as the same kind of block, which is the flat lower page the audit found |
| Cards, icons, numbered steps, rules allowed by purpose test (`00-audit` section 6) | Still allowed, but a pattern from D1 to D10 needs a written justification in the page composition plan; no repeated card group, at most two list-style sections, no repeat of a block shape in more than two sections | Purpose was not written down, so the default blocks came back |
| One layout plan template in `06-layout-composition.md` section 5 | One page composition plan in `02-design-directions.md` section 5; `06` holds the section rules and block library | The plan must cover the whole page, not a list of section shapes beside a separate first-screen wireframe |
| FAQ accordion allowed | Allowed only when customers really ask those questions; never to make the page longer | A thin page should be shorter or get real facts, not an FAQ |
| "No automatic cap for a legitimate design choice" (`08` rule 2) | Kept. A justified, art-directed card group, list or numbered sequence is legitimate and is not capped; the same pattern without a justification is a default dump | Keeps the rule against banning techniques, adds the requirement to justify them |
