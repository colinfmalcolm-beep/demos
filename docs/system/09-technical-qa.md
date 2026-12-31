# Technical QA checklist

This is a pass/fail list. It is separate from the 100-point critic score. A page does not ship while any row fails, except rows marked "record exception" where the reason is written down. A critical technical, accessibility or business-accuracy failure also fails the critic gate (`08-critic-rubric.md` section 5).

Test the built page before deploy and the live URL after deploy. Use a cache buster on the live URL: `?v=<random>`.

## 0. Required widths and tools

**Named required widths:** 1440, 1200, 390, 375. Check 768 and 360 as extra. A page must pass at all four named widths; 1200 is a laptop/small-desktop width where split layouts break, and 375 is the smallest common phone.

```sh
# screenshots at all required widths (chromium; add --browser webkit for Safari)
node tools/shot/shot.mjs <url> --widths 1440x900,1200x800,768x1024,390x844,375x667 --full --out shots

# CI checks for an export folder (Lighthouse, axe, links, images, console, sideways scroll)
cd tools/ci && npm install && npx playwright install chromium && cd ../..   # once
node tools/ci/run.mjs --only <slug>
```

If Playwright is not installed, use the browser in the preview panel: set each required width, scroll the full page, take full-page screenshots, and check the console. For DPR 2, use device emulation at 390 with device scale factor 2.

## 1. Layout and viewports

| ID | Check | How | Pass criterion |
|---|---|---|---|
| L1 | Sideways scroll | `document.documentElement.scrollWidth <= window.innerWidth` at 1440, 1200, 768, 390, 375, 360 | No value over the viewport width. The 1425 vs 1440 scrollbar difference is fine; content overflow is not. |
| L2 | First screen fits | Full-screen screenshot at 1440x900, 1200x800, 390x844, 375x667 | Headline, primary action and proof are visible without scrolling; nothing clipped by browser chrome. |
| L3 | Hero subject complete | Look at first-screen screenshots at every required width | Haircut, face, product or room edge complete, with margin from frame edges. Headline does not cover the subject. |
| L4 | Full-page render | Read the full-page screenshots top to bottom at 1440, 1200, 390, 375 | No empty band, missing image, half-height box, clipped section or section with no content. Section rhythm and composition are checked in S1 to S9. |
| L5 | Text overflow | Search the page at 1200, 390 and 375 for clipped headlines, horizontal scroll inside a block, numbers or long words breaking out | Nothing clipped. Phone numbers wrap or scale, never overflow. |
| L6 | Sticky or fixed elements | Scroll to the bottom on a phone | Fixed header or call bar does not cover the footer, the CTA or form controls. |
| L7 | Zoom | Browser zoom 200 percent at 1440 and 1200 | No content lost, no overlap. |
| L8 | No-JS reading | Disable JavaScript and reload at 390 and 1440 | All content is visible and readable; no section is hidden, delayed or gated by a script. Reveal animations must be scoped under a `.js` class added by script, or `@media (scripting: enabled)`. Preloader absent or lifted. |
| L9 | Console and network | Open DevTools on the live URL, full scroll | Zero console errors; zero failed requests; zero 404s. |
| L10 | 1200 laptop check | Inspect 1200x800 full page | Splits do not leave a blank column; the grid still holds; no oversized headline clips. |

## 2. Whole-page scroll test

Run on the finished page at 1440x900 and 390x844 (and spot-check 1200 and 375), full page, after scrolling so lazy images load, before deploy (hard gate in `01-workflow.md` Stage 18) and again on the live URL. Read the page as a first-time visitor from top to bottom. Section rules and the default pattern list are in `06-layout-composition.md` sections 3 to 5; the plan is in `02-design-directions.md` section 4.

| ID | Check | How | Pass criterion |
|---|---|---|---|
| S1 | Default patterns | Compare every section with the list B1 to B12 in `06-layout-composition.md` section 3 and with the reasons at the top of the build plan | Every default pattern used has a one-line reason at the top of the build plan and is composed for this shop's content. Zero unreasoned patterns. |
| S2 | Too many lists | Count sections whose main content is a bullet list, numbered list or icon row | At most two list-style sections on the page, never consecutive; neither is the default services or about content unless the plan gives a reason. |
| S3 | Repetitive cards | Count groups of 3 or more identical cards (same shape, size, internal order) and any block that appears in two places | At most one justified group of identical cards; no card group in two sections; no block shape in more than two sections. |
| S4 | Distinct compositions | Check each section against its named composition in the plan | Every section has its own named composition and a reason to exist; no two consecutive sections share a composition or ground; no composition or ground appears more than twice; at least three different compositions below the first screen. |
| S5 | Repeated information | Match every fact on the page to the ledger and count appearances | Each fact appears once. Exceptions: shop name and town, and the primary action (phone, booking, directions) may repeat. Rating appears once. No full contact block twice. Footer summarises, it does not repeat the block. |
| S6 | Identity kept | Compare the first screen with the middle of the page and the footer | Same type roles, colour roles, accent logic and photo grade from top to bottom; no new face, accent or treatment appears below the first screen. |
| S7 | Flow and transitions | Scroll the full page at 390 and 1440; check every seam against the plan | Every section has a stated relationship to the one above and below; at least one deliberate transition device at each seam (`06-layout-composition.md` section 5). |
| S8 | Ending | Read the last two sections and the footer | The last section is the visit/contact conclusion with one primary action and the hours integrated once; the page ends with the shop identity, not a floating generic CTA or a repeated contact block. |
| S9 | Redesign and re-test | If any of S1 to S8 fails at 390, 1440, 1200 or 375 | Return to the page composition plan, redesign the failing sections, rebuild, and repeat S1 to S8 on fresh screenshots at all required widths. |

Answer for the record at each width: does the bottom look like a generic AI landing page, are there too many lists, are there repetitive cards, does every section have a distinct composition, is information repeated, is the identity kept, is the flow natural, does the last section close the page.

**Pass:** S1 to S8 pass at 1440, 1200, 390 and 375, and the critic scored the page 95+ with the whole-page rule met. A failure returns the page to the plan or to corrections; the page does not deploy.

## 3. Links and actions

| ID | Check | How | Pass criterion |
|---|---|---|---|
| A1 | Phone link | Inspect or tap `tel:` links on a phone | Opens the dialler with the exact number, in `tel:+1...` format. |
| A2 | Email link | Tap `mailto:` if present | Correct address; no fake address. |
| A3 | Booking link | Open it on a phone | Real booking page for this shop; loads; no login wall before the shop's page. |
| A4 | Directions link | Tap it | Opens Google Maps directions to the exact address. |
| A5 | Internal anchors | Click every nav link and footer link | Scrolls to the right section; focus does not get lost; works at 390 and 1440. |
| A6 | External links | Open every external URL | Answer 200; open in a new tab only if indicated. |
| A7 | Gallery controls | Keyboard and touch | Every photo of a gallery with 3+ photos is reachable; controls are 44px+; counter updates; arrow keys work on a focused strip. |
| A8 | Forms (if any) | Submit a test message | Real destination, labels, validation, success state; no form that goes nowhere. If a demo has no backend, the form must not pretend to send: use a real `mailto:` or a clear phone action instead. |
| A9 | No dead or placeholder links | Search source for `href="#"`, "example", "TODO", "lorem" | None left. |

## 4. Text, readability, contrast

| ID | Check | How | Pass criterion |
|---|---|---|---|
| T1 | Body size | Computed font-size at 390, 375, 1200 and 1440 | 16px or more everywhere real text appears. |
| T2 | Contrast | Measure worst-case contrast, or axe | Body and small text 4.5:1+; large text and UI 3:1+; display text over a photo 7:1 and small lines over a photo 4.5:1 at the worst pixel. |
| T3 | Measure and line breaks | Read body copy at 1440 and 390 | 45 to 75 characters per line on desktop; no single-word orphan headline lines unless intentional. |
| T4 | Readability over photos | Inspect text areas over the hero photo | Scrim in the photo's dark hue; text readable at the worst pixel; photo not turned grey. |
| T5 | Copy rules | Search page text for em dash (U+2014), en dash (U+2013), emoji, "!", "best", "premier", "quality", "passion", "luxury", "state-of-the-art", "top-notch", "unmatched", "ultimate", "one-stop", "with care", "we pride ourselves", "unlock", "elevate", "seamless" | No em or en dashes, no emoji, no exclamation marks, no unsupported claims. Quoted reviews are the only place a banned word may appear, and only because the source says it. |
| T6 | Heading order | Inspect h1-h3 | One h1; h2/h3 in logical order; no heading used only for size. |
| T7 | Alt text | Inspect every `img` | Descriptive alt for meaningful images; empty alt only for decorative duplicates; no "image of" or keyword stuffing. |
| T8 | Copy quality | Read the whole page aloud | No filler, no generic praise, no sentence that describes the block below, no research provenance shown to visitors. |

## 5. Images

| ID | Check | How | Pass criterion |
|---|---|---|---|
| I1 | All images load | Network tab and screenshot after scroll | Zero broken images; every lazy image loaded after a full scroll. |
| I2 | No upscaling | Compare `naturalWidth` with rendered CSS width for each image at 1440 and 390 | `naturalWidth >= CSS width` for every image; hero and features ideally 1.6x or more. No photo displayed above its real pixels. |
| I3 | DPR 2 sharpness | Emulate a 390 phone at device scale factor 2; inspect at 100 percent | Hero, feature and gallery photos are sharp; no visible softness from stretching; 800px photos are not shown 800px wide on a retina phone. |
| I4 | Hero crop | Compare 1440, 1200, 768, 390 and 375 first screens | Art-directed crops; subject complete; no clutter at the edges. |
| I5 | Grade consistency | Compare all photos side by side | One grade strength on the page; no cool photo among warm ones; one treatment only if deliberate. |
| I6 | Dimensions and shift | Inspect `width` and `height` on every `img` and the hero frame | Every image has intrinsic dimensions; CLS under 0.1. |
| I7 | Lazy loading | Inspect loading attributes | Hero eager with `fetchpriority="high"`; below-fold images `loading="lazy" decoding="async"`. |
| I8 | Photo truth | Compare each photo with the ledger and source | Only this shop's real work or place; no stock, no AI, no other location; hero may repeat once as a chip, gallery photos once. |
| I9 | Source and sizes | Inspect `srcset` and `sizes` | Images that render at different widths have `srcset`/`sizes`; no 2000px file shipped for a 400px slot. |

## 6. Font loading

| ID | Check | How | Pass criterion |
|---|---|---|---|
| FT1 | Local and licensed | Network tab and folder | Fonts are self-hosted woff2 inside the folder; no external font request; licence file included. |
| FT2 | Weights used | Inspect `@font-face` and CSS | Only the weights the page uses are loaded; no unused 300/900 files. |
| FT3 | Swap and preload | Inspect CSS and network | `font-display: swap`; only the display weight in the first screen is preloaded; text stays readable if a font fails. |
| FT4 | Font weight and shift | Measure transfer and CLS | All font files under 120 KB where possible; CLS under 0.1; fallback does not cause a large reflow. |

## 7. Performance budgets

Measured in Chromium after a full scroll on the live URL; numbers move with caching and compression. The 31 Dec morning audit measured 79 KB to 1,469 KB for 7 pages, so these budgets are realistic.

| ID | Budget | Pass criterion |
|---|---|---|
| P1 | First view | Under 600 KB transferred (HTML, CSS, fonts, hero image). |
| P2 | Whole page | Under 1.5 MB after a full scroll (target 1.0 MB; the hard rule in `AGENTS.md` is under 1 MB with a 1.5 MB hard cap). |
| P3 | Hero image | Under 250 KB (hard cap 350 KB), WebP or AVIF. |
| P4 | Other images | Under 300 KB each; all images together under 900 KB. |
| P5 | Fonts | Only weights used, self-hosted woff2, all font files under 120 KB where possible. |
| P6 | Requests | Under 25 requests for a one-page site; no third-party scripts, no analytics. |
| P7 | Lighthouse (mobile) | Performance 70 or more (CI floor is 50; below 70 needs a written reason), best practices 90 or more, accessibility 90 or more. |
| P8 | Core Web Vitals (local mobile throttling) | LCP 2.5s or less, CLS 0.1 or less, INP 200ms or less. |
| P9 | Gallery loading | Four or more gallery photos are not all fetched at full desktop size on first paint; they lazy-load and use `srcset`/`sizes`. |

## 8. Accessibility, keyboard and touch

| ID | Check | Pass criterion |
|---|---|---|
| C1 | axe | Zero serious or critical violations at 390 and 1440. |
| C2 | Touch targets | Every link and control 44px or more in both directions (48px default for primary buttons); 8px spacing between adjacent targets. |
| C3 | Keyboard navigation | Every control reachable in order with Tab; nav, gallery, accordions, forms and buttons work with Enter/Space/Arrows/Escape; no keyboard trap; focus returns sensibly after a menu or dialog closes. |
| C4 | Focus visible | Tab through on dark and light grounds; a visible focus ring 2px+ with offset on every link, button, form field and gallery control. |
| C5 | Reduced motion | With `prefers-reduced-motion: reduce`, no entrance animation, no hero scale, no looping cue, no smooth scroll; page fully visible. |
| C6 | Motion rules | Only moves from the toolkit; nothing moves position on hover; no parallax, 3D, scroll-jacking, autoplay carousel, looping decoration. |
| C7 | Preloader (if used) | Overlay with page rendering underneath; under 1.0s total; once per session; skipped with reduced motion; does not block clicks; without JS it does not show. |
| C8 | Structure and language | One h1; landmarks header/nav/main/footer; `lang="en-CA"` or correct; skip link or sensible landmark order; form labels above fields. |

## 9. Content and hard rules

| ID | Check | Pass criterion |
|---|---|---|
| F1 | Fact check | Match every fact on the page to a ledger ID and source | No unsourced fact, number, name, price, year, review or claim. |
| F2 | Reviews | Compare each review with the source word for word | Verbatim or trimmed with "...", correct attribution, no merged, summarised or invented reviews. |
| F3 | Rating | Count appearances | Rating number appears once on the page; review count accurate to the source date. |
| F4 | Hard rules | Search and inspect | No stock or AI imagery; no upscaling; no purple gradient; no pill buttons; no fake metrics; no captions-as-labels; no emoji; no em/en dashes; no exclamation marks; body 16px+; taps 44px+. |
| F5 | Required sections | Compare with the ledger's content gate | Every confirmed must-have section is present; every N/A has a reason. |
| F6 | Page comment | Read the top-of-file comment | Source of facts, photo files and crops, font files, accent source, grade strength are recorded. |

## 10. SEO metadata and structured data

The page is a demo and stays `noindex` until the owner publishes it, but the metadata must be complete and true so the page is ready to publish.

| ID | Check | Pass criterion |
|---|---|---|
| E1 | Title | Specific, 30 to 60 characters, includes business name, trade and town; matches the facts record. |
| E2 | Meta description | 120 to 160 characters, true, in plain words; no invented claims or prices. |
| E3 | Canonical | One `<link rel="canonical">` with the absolute page URL (the live publish URL); no duplicate canonical. |
| E4 | Open Graph | `og:title`, `og:description`, `og:type`, `og:url`, `og:image` (1200x630 real photo from the shop; no stock) and `og:image:alt`; values match the page and ledger. |
| E5 | LocalBusiness JSON-LD | One valid `application/ld+json` block using `LocalBusiness` or the most specific subtype (for example `Plumber`, `HairSalon`, `HomeAndConstructionBusiness`). Values match the facts record exactly: `name`, `address` (street, locality, region, postal code, country), `telephone`, `url`, `openingHoursSpecification` (only real hours), `areaServed` (only if sourced), `sameAs` (only real profiles), `aggregateRating` only when the rating and count are real and shown on the page, `priceRange` only if sourced. No invented values. |
| E6 | Robots | Demo pages carry `noindex, nofollow` where the brief says so; root `robots.txt` still blocks indexing; publishing instructions exist in the README when the export is ready. |
| E7 | Favicon and icons | Local favicon present; no 404 for `/favicon.ico`. |
| E8 | Language and headings | `lang` matches the page language; one h1 that states the offer; heading order logical (same as T6/C8). |
| E9 | Social image truth | `og:image` is a real photo of this shop's work or place, sharp at 1200x630, under 300 KB. |

## 11. Deploy and live check

| ID | Check | Pass criterion |
|---|---|---|
| D1 | Self-contained export | All CSS, JS, fonts, images inside the export folder; relative paths only; exact case matches file names. |
| D2 | No hotlinks | No external font, image or script URLs; no analytics. |
| D3 | CI | GitHub Actions export check is green for the changed export; no red rows. |
| D4 | Live URL | Open with cache buster at 1440, 1200, 768, 390, 375; compare with local screenshots; repeat L1, L2, I1, A1 to A5 and the scroll test S1 to S8. |
| D5 | Mobile browser | Test on a real phone if available (Safari iOS or Chrome Android): hero, call button, sticky bar, gallery, footer. |
| D6 | No live overwrite | No live page or export was changed without instruction; the frozen barber template was not touched; improvements to an approved page go to a new version path. |
| D7 | Records | `ledger.md`, `docs/references-index.md` and the facts ledger are updated. |

## 12. Report template

```markdown
# Technical QA: <business> (<slug>)
- URL tested: <live URL with cache buster>
- Date / tester:
- Required widths: 1440x900, 1200x800, 390x844, 375x667 (extra: 768x1024, 360x780)
- DPR 2 check: 390 at deviceScaleFactor 2
- Tool: Playwright Chromium (version), axe, Lighthouse (if run)

| Group | Rows | Result | Notes / evidence |
|---|---|---|---|
| Layout | L1-L10 | pass / fail | |
| Whole-page scroll test | S1-S9 | pass / fail | 1440, 1200, 390, 375 before deploy and live |
| Actions | A1-A9 | pass / fail | |
| Text | T1-T8 | pass / fail | |
| Images | I1-I9 | pass / fail | |
| Fonts | FT1-FT4 | pass / fail | |
| Performance | P1-P9 | pass / fail | measured KB, LCP, CLS, Lighthouse score |
| Accessibility, keyboard, touch | C1-C8 | pass / fail | |
| Content and rules | F1-F6 | pass / fail | |
| SEO and structured data | E1-E9 | pass / fail | title, description, canonical, OG, JSON-LD match ledger |
| Deploy | D1-D7 | pass / fail | |

Failures: <ID, what failed, fix, re-test result>
Exceptions (record exception rows only): <ID, reason, accepted by>
```

A row marked "record exception" passes only when the reason is written in the report. Rows L1, L3, L8, A1, T1, T2, I1, I2, I3, FT1, F1, F2, S1 to S8, C3, C4, E1 to E5 and D6 have no exception.
