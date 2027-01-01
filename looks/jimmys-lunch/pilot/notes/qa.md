# Jimmy's Lunch: technical QA (2027-01-01)

Full evidence, numbers and the ledger row proposal: `leads/jimmys-lunch-facts.md` section 8. Screenshots: `notes/qa/`.

- Tool: cloud Chromium 159 with Playwright, against the local page on port 3003 at the chat preview host, with cache busters. axe-core 4.10.2 injected for the accessibility run.
- Widths: 1440x900, 1200x800, 390x844, 375x667 at DPR 1; 390x664 first screen; 390 DPR 2; extras 768x1024, 360x780, 720x900 (200 percent zoom), 390 with JavaScript off.
- Preview proxy note: images are re-encoded in transit there, so real pixel widths were verified from the exported files and the `srcset` variant selected (`currentSrc`).

| Group | Rows | Result | Key evidence |
|---|---|---|---|
| Layout | L1 to L10 | pass | No sideways scroll at 360, 375, 390, 720, 768, 1200, 1440. First screen ends: 1440 y644, 1200 y523, 390x664 y636 (call link), 375x667 y622. No clipped text. 0 console errors, 0 failed requests. No-JS 390 identical (21 images decoded, 0 broken). |
| Scroll test | S1 to S9 | pass | Default patterns: none used. One ruled menu list only. No cards. Five distinct compositions, four below the first screen. Rating once; hours top strip plus once in S5; footer omits hours. Seams stated and present. S5 closes with Come in., hours strip, door docket, one primary action; footer identity. |
| Actions | A1 to A9 | pass | All phone links `tel:+15197434945`. Directions, reviews and listing links HTTP 200. Anchors `#main`, `#top` work; Back to top sets scrollY 0. Real dialler not tested. |
| Text | T1 to T8 | pass | All text 16px or more (0 nodes under 16). Contrast 5.2:1 minimum; body 14.7:1; no text over photos. No dash, no exclamation mark, no emoji, no banned words. One h1, four h2. Descriptive alt on every image. |
| Images | I1 to I9 | pass | 7 images, all load; no upscaling; one grade (strength 1); width/height/srcset/sizes on all; hero eager with fetchpriority high, rest lazy async; each photo once, no captions. |
| Fonts | FT1 to FT4 | pass | 2 self-hosted woff2 (19.8 KB display, 30.3 KB variable body) + OFL files; swap; display preloaded only. |
| Performance | P1 to P9 | pass except P7/P8 not run | First view 222 KB (1440), 97 KB (390), 128 KB (390 DPR 2). Whole page 575 KB (1440), 518 KB (1200), 265 KB (390), 528 KB (390 DPR 2). Hero 162 KB. Images at 1440 total 513 KB. 11 requests. Lighthouse and lab CWV not run: no local Chrome or Lighthouse here. |
| Accessibility / keyboard / touch | C1 to C8 | pass | axe: 0 violations at 1440 and 390. 0 tap targets under 44px. Tab order logical; focus ring 3px red on paper, cream on dark, offset 3px. No motion; no preloader; landmarks and skip link present. |
| Content and rules | F1 to F6 | pass | Every fact and quote maps to F1 to F16. Rating once. ASCII source. Top comment complete. |
| SEO / structured data | E1 to E9 | pass | Title 54 chars; description 141 chars; one canonical; OG/Twitter with real 1200x630 `og.jpg` (91 KB); valid Restaurant JSON-LD matching the facts; noindex, nofollow; svg + ico favicon; `lang="en-CA"`. |
| Deploy | D1 to D7 | n/a / recorded | Self-contained, relative paths, no hotlinks. CI, live deploy and real phone not done: brief says publish nothing. Ledger and references index not edited: brief forbids `docs/system/` edits; row proposed in facts file. |

## Shown vs real pixels

| Photo | 1440 CSS / file (ratio) | 1200 CSS / file | 390 CSS / file | 390 DPR 2 file |
|---|---|---|---|---|
| hero-stove | 893 / 1450 (1.62x) | 744 / 1450 | 390 / 560 (1.44x) | 820 |
| counter | 864 / 1100 (1.27x) | 720 / 1100 | 390 / 620 (1.59x) | 1100 |
| tables | 300 / 400 (1.33x) | 276 / 400 | 226 / 400 (1.77x) | 640 |
| plate | 540 / 760 (1.41x) | 483 / 560 | 304 / 400 (1.32x) | 760 |
| red-table | 619 / 760 (1.23x) | 516 / 560 | 335 / 400 (1.19x) | 760 |
| regulars | 767 / 1000 (1.30x) | 688 / 760 | 390 / 480 (1.23x) | 1000 |
| open-sign | 635 / 760 (1.20x) | 569 / 760 | 390 / 500 (1.28x) | 1100 |

Source crops are 3492 to 3534 px wide (1871 px for p01), cropped 25 percent by area from 2160 to 4080 px originals.

## Fixes after viewing screenshots

1. Red-table photo on mobile was 168px (43vw leak); set to 86vw.
2. Hours "1 PM" orphan on mobile; non-breaking spaces give a clean wrap.
3. Labels, top-strip text and day names under 16px; raised to 16px, top-strip phone hidden on phones (call link is in the ticket).
4. Hero srcset picked 900px at 1440; now serves 1450 (1.62x) on desktop and 820 on DPR 2 phones.
5. Counter photo at 1.04x; now 1100px file at 1440 (1.27x).
6. Full-page capture missed one lazy image; QA script now decodes every image before capture.
7. Mobile ticket overlap raised from 64px to 84px so the call link fits 390x664.
