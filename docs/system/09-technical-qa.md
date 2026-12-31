# Technical QA checklist

This is a pass/fail list. It is separate from the 100-point critic score. A page does not ship while any row fails, except rows marked "record exception" where the reason is written down. Critical technical defects also fail the critic gate (see `08-critic-rubric.md` section 4).

Test the built page before deploy (the scroll test in section 3 is a hard gate) and the live URL after deploy. Use a cache buster on the live URL: `?v=<random>`.

## 1. Tools

```sh
# screenshots at 1440, 768 and 390 (chromium; add --browser webkit for Safari)
node tools/shot/shot.mjs <url> --widths 1440x900,768x1024,390x844 --full --out shots

# CI checks for an export folder (Lighthouse, axe, links, images, console, sideways scroll)
cd tools/ci && npm install && npx playwright install chromium && cd ../..   # once
node tools/ci/run.mjs --only <slug>
```

If Playwright is not installed, use the browser in the preview panel: set the viewport to 1440x900, 768x1024 and 390x844, scroll the full page, take full-page screenshots, and check the console.

## 2. Layout and viewports

| ID | Check | How | Pass criterion |
|---|---|---|---|
| L1 | Sideways scroll | `document.documentElement.scrollWidth <= window.innerWidth` at 1440, 768, 390, 360 | No value over the viewport width. The 1425 vs 1440 scrollbar difference is fine; content overflow is not. |
| L2 | First screen fits | Full-screen screenshot at 1440x900, 768x1024, 390x844, 390x664 | Headline, primary action and proof are visible without scrolling; nothing clipped by browser chrome. |
| L3 | Hero subject complete | Look at first-screen screenshots at all 3 widths | Haircut, face, product or room edge complete, with margin from frame edges. Headline does not cover the subject. |
| L4 | Full-page render | Read the full-page screenshot top to bottom | No empty band, missing image, half-height box, clipped section or section with no content. Section rhythm and composition are checked in S4. |
| L5 | Text overflow | Search the page at 390 and 1440 for clipped headlines, horizontal scroll inside a block, numbers or long words breaking out | Nothing clipped. Phone numbers wrap or scale, never overflow. |
| L6 | Sticky or fixed elements | Scroll to the bottom on a phone | Fixed header or call bar does not cover the footer, the CTA or form controls. |
| L7 | Zoom | Browser zoom 200 percent at 1440 | No content lost, no overlap. |
| L8 | No-JS reading | Disable JavaScript | All content is visible and readable; no section is gated by a script. Preloader absent or lifted. |

## 3. Whole-page scroll test

Run on the finished page at 1440x900 and 390x844, full page, after scrolling so lazy images load, before deploy (hard gate in `01-workflow.md` Stage 18) and again on the live URL. Read the page as a first-time visitor from top to bottom. The section rules and the dump list are in `06-layout-composition.md` sections 2 to 4; the plan is in `02-design-directions.md` section 5.

| ID | Check | How | Pass criterion |
|---|---|---|---|
| S1 | Default information dumps | Compare every section with the dump list D1 to D10 in `06-layout-composition.md` section 3 and with the plan's justifications | Every dump pattern used has a written justification and is composed for its content. Zero unjustified dumps. |
| S2 | Too many lists | Count sections whose main content is a bullet list, numbered list or icon row | At most two list-style sections on the page, never consecutive; neither is the default services or about content unless the plan justifies it. |
| S3 | Repetitive cards | Count groups of 3 or more identical cards (same shape, size and internal order) and any block that appears in two places | At most one justified group of identical cards; no card group in two sections; no block shape in more than two sections. |
| S4 | Distinct compositions | Check each section against its named composition in the plan | Every section has its own named composition; no two consecutive sections share a composition or ground; no composition or ground appears more than twice. |
| S5 | Repeated information | Match every fact on the page to the ledger and count appearances | Each fact appears once. Exceptions: the shop name and town, and the primary action (phone, booking, directions) may repeat. Rating appears once. No full contact block twice. |
| S6 | Identity kept | Compare the first screen with the middle of the page and the footer | Same type roles, colour roles, accent logic and photo grade from top to bottom; no new face, accent or treatment appears below the first screen. |
| S7 | Flow and transitions | Scroll the full page at 390 and at 1440; check every seam against the plan | Every section has a stated relationship to the one above and below; at least one deliberate transition device at each seam (`06-layout-composition.md` section 4). |
| S8 | Ending | Read the last two sections | The last section is the visit/contact conclusion with one primary action and the hours integrated once; the page ends with the shop identity, not a floating generic CTA or a repeated contact block. |
| S9 | Redesign and re-test | If any of S1 to S8 fails at 390 or at 1440 | Return to the page composition plan, redesign the failing sections, rebuild, and repeat S1 to S8 on fresh screenshots at both widths. |

Answer these questions for the record at each width: does the bottom look like a generic AI-generated landing page, are there too many lists, are there repetitive cards, does every section have a distinct composition, is information unnecessarily repeated, does the site keep its visual identity throughout, is there a natural visual flow, does the final contact section feel like a deliberate conclusion.

**Pass:** S1 to S8 pass at both 390 and 1440, and the independent critic scored category 9 at 9/12 or more with no category 9 automatic-fail condition. A failure returns the page to the plan or to corrections; the page does not deploy.

## 4. Links and actions

| ID | Check | How | Pass criterion |
|---|---|---|---|
| A1 | Phone link | Inspect or tap `tel:` links on a phone | Opens the dialler with the exact number, in `tel:+1...` format. |
| A2 | Email link | Tap `mailto:` if present | Correct address; no fake address. |
| A3 | Booking link | Open it on a phone | Real booking page for this shop; loads; no login wall before the shop's page. |
| A4 | Directions link | Tap it | Opens Google Maps directions to the exact address. |
| A5 | Internal anchors | Click every nav link and footer link | Scrolls to the right section; focus does not get lost; works at 390 and 1440. |
| A6 | External links | Open every external URL | Answer 200; open in a new tab only if indicated. |
| A7 | Gallery controls | Keyboard and touch | Every photo of a gallery with 3+ photos is reachable; controls are 44px+; counter updates; arrow keys work on a focused strip. |
| A8 | Forms (if any) | Submit a test message | Real destination, labels, validation, success state; no form that goes nowhere. |
| A9 | No dead or placeholder links | Search source for `href="#"`, "example", "TODO", "lorem" | None left. |

## 5. Text, readability, contrast

| ID | Check | How | Pass criterion |
|---|---|---|---|
| T1 | Body size | Computed font-size at 390 and 1440 | 16px or more everywhere real text appears. |
| T2 | Contrast | Measure worst-case contrast, or axe | Body and small text 4.5:1+; large text and UI 3:1+; display text and small lines over a photo 7:1 / 4.5:1 at the worst pixel. |
| T3 | Measure and line breaks | Read body copy at 1440 and 390 | 45 to 75 characters per line on desktop; no single-word orphan headline lines unless intentional. |
| T4 | Readability over photos | Inspect text areas over the hero photo | Scrim in the photo's dark hue; text readable at the worst pixel; photo not turned grey. |
| T5 | Focus visible | Tab through the page on dark and light grounds | Visible focus ring 2px+ with offset on every link and control. |
| T6 | Heading order | Inspect h1-h3 | One h1; h2/h3 in logical order; no heading used only for size. |
| T7 | Alt text | Inspect every `img` | Descriptive alt for meaningful images; empty alt only for decorative duplicates; no "image of" or keyword stuffing. |
| T8 | Copy rules | Search page text for em dash (U+2014), en dash (U+2013), emoji, "!", "best", "premier", "quality", "passion", "luxury", "with care" | No em or en dashes, no emoji, no exclamation marks, no unsupported claims. |

## 6. Images

| ID | Check | How | Pass criterion |
|---|---|---|---|
| I1 | All images load | Network tab and screenshot after scroll | Zero broken images; every lazy image loaded after a full scroll. |
| I2 | No upscaling | Compare `naturalWidth` with rendered CSS width for each image at 1440 and 390 | `naturalWidth >= CSS width` for every image; hero and features ideally 1.6x or more. No photo displayed above its real pixels. |
| I3 | Sharpness at display size | Look at 100 percent on a 2x phone emulation | No visible softness from stretching; 800px photos are not shown 800px wide on retina. |
| I4 | Hero crop | Compare 1440, 768 and 390 first screens | Art-directed crops; subject complete; no clutter at the edges. |
| I5 | Grade consistency | Compare all photos side by side | One grade strength on the page; no cool photo among warm ones; one treatment only if deliberate. |
| I6 | Dimensions and shift | Inspect `width` and `height` on every `img` and the hero frame | Every image has intrinsic dimensions; CLS under 0.1. |
| I7 | Lazy loading | Inspect loading attributes | Hero eager with `fetchpriority="high"`; below-fold images `loading="lazy" decoding="async"`. |
| I8 | Photo truth | Compare each photo with the ledger and source | Only this shop's real work or place; no stock, no AI, no other location; hero may repeat once as a chip, gallery photos once. |

## 7. Performance budgets

Measured in Chromium after a full scroll on the live URL; numbers move with caching and compression. The 31 Dec audit measured 79 KB to 1,469 KB for the 7 pages, so these budgets are realistic.

| ID | Budget | Pass criterion |
|---|---|---|
| P1 | First view | Under 600 KB transferred (HTML, CSS, fonts, hero image). |
| P2 | Whole page | Under 1.5 MB after a full scroll (target 1.0 MB). |
| P3 | Hero image | Under 250 KB (hard cap 350 KB), WebP/AVIF. |
| P4 | Other images | Under 300 KB each; all images together under 900 KB. |
| P5 | Fonts | Only weights used, self-hosted woff2, all font files under 120 KB where possible. |
| P6 | Requests | Under 25 requests for a one-page site; no third-party scripts, no analytics. |
| P7 | Lighthouse (mobile) | Performance 70 or more (CI floor is 50; below 70 needs a written reason), best practices 90 or more, accessibility 90 or more. |
| P8 | Core Web Vitals (local mobile throttling) | LCP 2.5s or less, CLS 0.1 or less, INP 200ms or less. |
| P9 | Gallery loading | Four or more gallery photos are not all fetched at full desktop size on first paint; they lazy-load and use `srcset`/`sizes`. |

The Paradise template failed P2 and P9 at 1,469 KB because four 1920px gallery files (226 to 336 KB each) loaded with the first view. Do not repeat that.

## 8. Accessibility and controls

| ID | Check | Pass criterion |
|---|---|---|
| C1 | axe | Zero serious or critical violations at 390 and 1440. |
| C2 | Tap targets | Every link and control 44px or more in both directions (48px default for primary buttons); 8px spacing between adjacent targets. |
| C3 | Keyboard | All controls reachable in order; nav, gallery, accordions and buttons work with Enter/Space/Arrows/Escape. |
| C4 | Reduced motion | With `prefers-reduced-motion: reduce`, no entrance animation, no hero scale, no looping cue; page fully visible. |
| C5 | Motion rules | Only moves from the toolkit; nothing moves position on hover; no parallax, 3D, scroll-jacking, autoplay carousel, looping decoration. |
| C6 | Preloader (if used) | Overlay with page rendering underneath; under 1.0s total; once per session; skipped with reduced motion; does not block clicks; without JS it does not show. |
| C7 | Language and title | `lang="en-CA"` (or correct); `<title>` is specific; meta description is 120 to 160 characters and true. |

## 9. Content and hard rules

| ID | Check | Pass criterion |
|---|---|---|
| F1 | Fact check | Match every fact on the page to a ledger ID and source | No unsourced fact, number, name, price, year, review or claim. |
| F2 | Reviews | Compare each review with the source word for word | Verbatim or trimmed with "...", correct attribution, no merged or invented reviews. |
| F3 | Rating | Count appearances | Rating number appears once on the page; review count accurate to the source date. |
| F4 | Hard rules | Search and inspect | No stock or AI imagery; no upscaling; no purple gradient; no pill buttons; no fake metrics; no captions-as-labels; no emoji; no em/en dashes; body 16px+; taps 44px+. |
| F5 | Required sections | Compare with the ledger's content gate | Every confirmed must-have section is present; every N/A has a reason. |
| F6 | Page comment | Read the top-of-file comment | Source of facts, photo files and crops, font files, accent source, grade strength are recorded. |

## 10. Deploy and live check

| ID | Check | Pass criterion |
|---|---|---|
| D1 | Self-contained export | All CSS, JS, fonts, images inside the export folder; relative paths only; exact case matches file names. |
| D2 | No hotlinks | No external font, image or script URLs; no analytics. |
| D3 | CI | GitHub Actions export check is green for the changed export; no red rows. |
| D4 | Live URL | Open with cache buster at 1440, 768, 390; compare with local screenshots; repeat L1, L2, I1, A1 to A5 and the scroll test S1 to S8. |
| D5 | Mobile browser | Test on a real phone if available (Safari iOS or Chrome Android): hero, call button, sticky bar, gallery, footer. |
| D6 | No live overwrite | No live page or export was changed without instruction; the frozen barber template was not touched. |
| D7 | Records | `ledger.md`, `docs/references-index.md` and the facts ledger are updated. |

## 11. Report template

```markdown
# Technical QA: <business> (<slug>)
- URL tested: <live URL with cache buster>
- Date / tester:
- Viewports: 1440x900, 768x1024, 390x844, 360x780
- Tool: Playwright Chromium (version), axe, Lighthouse (if run)

| Group | Rows | Result | Notes / evidence |
|---|---|---|---|
| Layout | L1-L8 | pass / fail | |
| Whole-page scroll test | S1-S9 | pass / fail | 390 and 1440, before deploy and live |
| Actions | A1-A9 | pass / fail | |
| Text | T1-T8 | pass / fail | |
| Images | I1-I8 | pass / fail | |
| Performance | P1-P9 | pass / fail | measured KB, LCP, CLS, Lighthouse score |
| Accessibility | C1-C7 | pass / fail | |
| Content and rules | F1-F6 | pass / fail | |
| Deploy | D1-D7 | pass / fail | |

Failures: <ID, what failed, fix, re-test result>
Exceptions (record exception rows only): <ID, reason, accepted by>
```

A row marked "record exception" passes only when the reason is written in the report. Rows L1, L3, A1, T1, T2, I1, I2, F1, F2, S1 to S8 and D6 have no exception.
