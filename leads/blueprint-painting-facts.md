# Blueprint Painting Co.: facts, photo record, design lock and QA

Single-direction page: `looks/blueprint-painting/new/index.html`. Business picked 2026-12-31.

## 1. Facts ledger

Source of record: Google Maps listing for Blueprint Painting Co. Kitchener-Waterloo, read 2026-12-31 at
`https://www.google.com/maps/place/Blueprint+Painting+Co.+Kitchener-Waterloo/@43.4867418,-80.5617913,17z/data=!4m6!3m5!1s0x497648ba955cbcc7:0xb2b52b5282c96ad0!8m2!3d43.4867418!4d-80.5617913!16s%2Fg%2F11p76_x68q`
(place ID `0x497648ba955cbcc7:0xb2b52b5282c96ad0`). The listing was viewed signed out in limited view: 9 of 30 photos and 5 reviews were readable. Reviews, hours, category, the owner post and the photo list were read from the same listing. The listing has a website button; it is dead (F14).

Why this business (pick rules checked 2026-12-31): Waterloo painter with a dead website (the listed site returns a 404, so for a customer it is as good as no website), 5.0 stars from 28 Google reviews (>= 4.5 and >= 15), phone (226) 339-1977 shown on the listing, and 9 own listing uploads readable, of which 6 are sharp and show the trade (interior walls, trim, kitchen masking, refinished cabinets, white siding, teal exterior wood siding and white trim). Not in the skip list (Paradise Barbershop, Sona's Beauty, OZ Floors, Wolfs Flooring, Happy ST Nails, JDR Home Finishes, Renocontracting, Brumar, Heritage Tile, KAM Drywall, WALLFX, Sunrise Brothers, The Patch, Miran, The Flooring Store, STEPX, Complete Elite, J&J Painting, White Wall, Royal City, York Custom, AM Building).

| ID | Fact | Value | Source line | Where it appears |
|---|---|---|---|---|
| F1 | Name | Blueprint Painting Co. | Listing title "Blueprint Painting Co. Kitchener-Waterloo - Google Maps"; the page uses the first part of the name | title, top bar, hero h1, footer |
| F2 | Category and town | Painter; Waterloo, Ontario | Listing category "Painter"; address in Waterloo, ON | title, meta description, hero kicker "Painter, Waterloo", visit, footer |
| F3 | Address | 327 Martindale Crescent, Waterloo, ON N2L 4M8 | Listing address block: "327 Martindale Crescent, Waterloo, ON N2L 4M8" | visit, footer, directions link |
| F4 | Phone | (226) 339-1977 | Listing phone: "(226) 339-1977" (+1 226-339-1977) | top bar, hero button, visit, footer |
| F5 | Rating | 5.0 from 28 Google reviews | Listing header: "5.0" and "28 Google reviews" (read 2026-12-31) | hero proof line only |
| F6 | Hours | Every day 7 a.m. to 5 p.m. | Listing hours table: every day 7 AM to 5 PM (listing note: New Year's Eve and New Year's Day might affect hours) | visit hours row, footer summary; note "Holiday hours can differ. Call ahead." |
| F7 | Services, exterior | Siding, trim, windows, doors, garages, fascia and soffit, decks and railings | Owner post on the listing, 27 Jul 2026: "Exterior services include: siding, trim, windows, doors, garages, fascia & soffit, decks and railings." | hero docket, meta description |
| F8 | Services, interior | Rooms, offices and garages | Listing category "Painter"; review F11 names an interior garage, F12 names a professional looking office; interior photos b06 (room), b09 (hall and trim), b05 (masked kitchen), b07 (kitchen cabinets) | hero docket (head "Interior painting") |
| F9 | Free estimates | "Free Estimates" | Owner post on the listing, 27 Jul 2026: "Free Estimates" | hero docket footer line, visit kicker and heading, meta description |
| F10 | Insured | "Fully Insured" | Owner post on the listing, 27 Jul 2026: "Fully Insured" | hero docket footer line, meta description |
| F11 | Review 1 | ssahler1: "Nick and his team recently painted my interior garage, and they did an awesome job from start to finish. They were punctual, professional, and paid close attention to detail. The final coat looks smooth and even, with no streaks or missed ..." | Listing review by ssahler1, a year ago; the listing cuts the text at "missed ..." and the page shows it up to the same point (no words changed) | reviews, lead quote |
| F12 | Review 2 | Jeremy Core: "Job well done, Nick. Very happy with the turn out. Needed a professional looking office for my home business and you delivered." | Listing review by Jeremy Core, 3 months ago (shown in full) | reviews, side quote |
| F13 | Review 3 | mackenzie wheeldon: "Nick and his partner painted the exterior of my home and did an amazing job ..." | Listing review by mackenzie wheeldon, 3 years ago; trimmed after "job" with "..." (the dropped remainder recommends the business with exclamation marks, so it is not shown) | reviews, side quote |
| F14 | Website and booking | Website listed on Google is dead; no booking link or email found | Listing website button points to `blueprintprecisionpainting.ca/contact-us`, which redirects to `www.blueprintpainting.ca` and returns a 404 "SITE NOT FOUND" (checked 2026-12-31, not linked); no booking or email on the listing | not linked; phone, directions and the Google listing are the only routes |
| F15 | Service area | Kitchener, Waterloo, Cambridge, Guelph and surrounding areas | Owner post on the listing, 27 Jul 2026: "Serving Kitchener, Waterloo, Cambridge, Guelph & surrounding areas." | visit area line |
| F16 | Google listing and directions links | Maps place URL (above); directions `https://www.google.com/maps/dir/?api=1&destination=327%20Martindale%20Crescent%2C%20Waterloo%2C%20ON%20N2L%204M8` | Built from F1, F3 and the listing place URL | reviews link, visit Directions link |
| F17 | Photos | 30 on the listing; 9 readable signed out; 4 used under `assets/img/`, each once; 2 dropped in the 2027-01-01 photo cull | Listing photo viewer, read 2026-12-31; raw copies rechecked 2027-01-01; see section 2 | work grid (4 photos) |
| F18 | Prices and offers | No price list found | Listing has no prices; the owner post offers 15% off exterior painting for a limited time and is not shown on the page | not shown |

Traceable wording notes:
- "Painter, Waterloo" uses the listing category (F2) and the town in the address (F3).
- "Interior and exterior painting in Waterloo." rests on the category (F2), the exterior list (F7) and the interior scope (F8).
- "Call (226) 339-1977" is F4; "5.0 from 28 Google reviews" is F5.
- "Rooms, siding and trim." names the visible subjects of the four used photos (finished kitchen, grey hall, white siding, teal siding with white trim).
- "Photos from the company's Google listing." is F17.
- "Free estimates. Fully insured." is F9 and F10, in the owner's own words.
- "Holiday hours can differ. Call ahead." rests on the listing's New Year's Eve and New Year's Day notice; no specific holiday hours are claimed.
- The name Nick appears only inside the three review quotes (F11, F12, F13); the page makes no separate claim about the owner or crew size.
- Not on the listing, so not claimed anywhere: years in business, prices, the 15% exterior offer, warranty, HST, crew size, email, online booking, social links, paint brands.

## 2. Photo record and scores

All nine readable photos are the company's own Google Maps listing uploads, downloaded at original size (`=s0`) on 2026-12-31 from the `lh3.googleusercontent.com/gps-cs-s/...` URLs read from the listing page. Raw copies are kept in `work/raw/blueprint-painting/b01.jpg` to `b09.jpg` (not committed). The other 21 of the 30 listing photos were not readable in the signed-out limited view. Scored out of 30 on real pixels, sharpness, whole subject, clutter and light. Used after the 2027-01-01 photo cull: four photos, each used once. Dropped in that cull: b05 (masked in-progress kitchen with brown paper and plastic sheeting; it shows the mess of a job, not the finish), b06 (empty mid-job room; the weakest of what remained at 21/30, with a shop vacuum, boxes, paint tray and ladder). Rejected earlier: b01 (kitchen, 945x707, low resolution), b02 (kitchen with an island, floor clutter and a jacket, scope unclear), b08 (brick house from the lawn, no clear paint work shown). Unused readable photos: five.

| Use | Photo | Original px | Score | Crop and focus | Outputs (px, bytes) | Shown CSS width at 1440 / 1024 / 768 / 390 |
|---|---|---|---|---|---|---|
| Work row 1 left (lead) | b07 | 4000x3000 | 25/30 | 3464x2598, left 268 top 233, focus 50,58, 25% of area | 1400x1050 (81,872), 760x570 (30,846), 520x390 (16,816) | 673 / 538.3 / 388.9 / 335 |
| Work row 1 right | b04 | 2048x1536 | 23/30 | 1774x1330, left 151 top 103, focus 55,50, 25% | 1400x1050 (397,502), 1100x825 (250,844), 760x570 (121,384), 520x390 (57,398) | 475 / 378.8 / 272.1 / 184.6 (2-up, wider) |
| Work row 2 left (2-up at phone) | b03 | 4000x3000 | 23/30 | 3464x2598, left 241 top 181, focus 45,45, 25% | 1400x1050 (276,466), 760x570 (88,934), 520x390 (42,636) | 475 / 378.8 / 272.1 / 136.4 (2-up, narrower) |
| Work row 2 right | b09 | 2000x1500 | 24/30 | 1732x1299, left 75 top 96, focus 28,48, 25% | 1400x1050 (143,110), 760x570 (54,288), 520x390 (28,580) | 673 / 538.3 / 388.9 / 335 |

- One grade for every kept photo: `tools/photo/photo.mjs` (which uses `starters/photo-grade.mjs`), strength 0.8, webp, quality 78 for b07, b03 and b09 and quality 76 for b04. No per-photo grade tweak, no sharpening, no vignette. The b04 1400w file was added on 2027-01-01 from the same 1774x1330 crop, focus 55,50, quality 76 and strength 0.8; the other three b04 files reproduce identical bytes.
- Every output is narrower than its crop's real pixels; nothing is upscaled at DPR 1 at any checked width. Wider DPR 2 screens get the next size up from `srcset`: at 1440 DPR 2 the 7-column kitchen and hall fetch 1400w and the 5-column garden room fetches 1100w (shed fetches 1400w); every file is above the needed device pixels.
- `sizes` values match the box spans. At 1440, 1200 and 1024 DPR 1 the browser fetches cabinets 760w and hall 760w for the 7-column boxes and garden room 520w and shed 520w for the 5-column boxes; at 768 and a fresh 390 load it fetches 520w for all four photos (a later 390 load may reuse the cached 760w file for kitchen and hall), and all are above the shown box. Every chosen file's real pixels exceed the shown box: at 1440, 760 against 673 and 520 against 475; at 768, 520 against 388.9 and 272.1; at 390, 520 against 335, and 520 against 184.6 (garden room) and 136.4 (shed) in the 2-up pair (emulated desktop viewport with a 15px scrollbar). At 699px and below the pair sizes are `(max-width: 699px) calc(57.5vw - 31px)` for the garden room and `calc(42.5vw - 23px)` for the shed.
- Crops keep the work: b07 keeps the refinished white cabinets, counters and tile; b03 keeps the whole white-sided garden shed, the dark fascia, the flowering tree and lawn; b09 keeps the grey hall walls, white ceiling, white spindles and dark floor; b04 keeps the teal wood siding, white trim and windows of the garden room.
- Alt text describes what is visible in each frame, nothing more. The order is finished white kitchen (7), teal garden room (5), white-sided shed (5), stairway hall (7). At 699px and below the garden room and shed sit 2-up on one row in unequal columns (garden room 1.15fr, shed 0.85fr; 1.3529 to 1) while the kitchen and hall stay full width (BP3).
- Rebuild: `tools/blueprint-painting/build-assets.mjs` regenerates all 13 webp files, the 1200x630 og.jpg and the 3 woff2 fonts plus 2 OFL licence files from the listing URLs (b03, b04, b07, b09) and pinned Fontsource and google/fonts URLs; checked locally 2027-01-01: all four kept photo sets and og.jpg reproduce identical bytes, the b04 1400w file is generated by the same script, and the crop boxes are asserted in the script. `assets/favicon.svg` is a static local asset. Run on GitHub Actions by `.github/workflows/blueprint-painting-assets.yml`.

## 3. References studied (opened 2026-12-31)

Viewport screenshots at 1440 and 390 saved in `docs/references/` as `bp-albo-1440-2026-12-31.jpg`, `bp-albo-390-2026-12-31.jpg`, `bp-iceni-1440-2026-12-31.jpg`, `bp-iceni-390-2026-12-31.jpg`, `bp-clayworks-1440-2026-12-31.jpg`, `bp-clayworks-390-2026-12-31.jpg`, `bp-fitpainting-1440-2026-12-31.jpg`, `bp-fitpainting-390-2026-12-31.jpg` (local reference copies).

1. ALBO Design Build, https://alboreno.com/ (HTTP 200; 1440 and 390). Cream split first screen with a headline, a checklist and two filled buttons; ruled service rows with a tall label column and a photo grid further down. Taken: ruled service rows, a tall label column and one clear filled action. Not taken: two filled buttons in the first screen, stock 3D house renders, checkmark badge row, orange accent.
2. Iceni Interiors, https://iceniinteriors.com/ (HTTP 200; 1440 and 390). Deep navy band carrying a serif headline with one accent sentence, a gold button and a photo; numbered project chapters with ruled facts. Taken: a dark blue chapter band to change pace, a slab heading that carries the page, ruled rows for facts. Not taken: gold, card-heavy project tiles, multiple filled buttons or stats walls.
3. Clayworks, https://clay-works.com/ (HTTP 200; 1440 and 390). Quiet white editorial page, large finishes photo, plain captions naming material and place, flat swatch bands lower on the page. Taken: plain scope lines for photos and flat colour as a chapter marker. Not taken: the large landscape hero, cookie dialog, long page and tiny caption type.
4. FIT Painting, https://fitpainting.ca/ (HTTP 200; 1440 and 390). Local Kitchener-Waterloo painter competitor: navy header, orange estimate bar, headline naming Kitchener, Waterloo, Cambridge and Guelph, interior and exterior services, paint colours preview, team photo, very long page. Taken: what customers expect from this trade (a clear interior and exterior split, a free-estimate action, the area named, colour chips). Not taken: orange, the stock team photo, badge walls, a 38,000px page depth and two filled buttons.

Checked and not used: the domain listed on this company's own Google listing (dead, see F14) and mchughpainting.ca (now a parked lander).

## 4. Design lock (written before any page code)

Direction: **C service-led, F asymmetric/architectural supporting**. Checked against the new-system rows: Sona's Beauty Services and OZ FLOORS are E type-led, Wolfs Flooring is F asymmetric split, Happy ST Nails is A editorial. C has not led a new-system page, and the "service-led split" hero pattern has not been used. F appears only as the supporting mode here (ruled 12-column grid, square geometry, flat blue panel). Buyer: a Waterloo homeowner on a phone who wants to know what gets painted, see real rooms and siding, check the rating and tap to call.

Type:
- Display: **Zilla Slab 700** (latin woff2, 25,144 bytes, sha256 `c7595c181e13b2aa973fa86b41f97896f5ee9f55b783c9fefc4d69f7b4ff8b11`). Slab serif used for the hero name, section heads, docket service names, lead review quote, proof numeral, phone display and footer wordmark. Not used on any page in the ledger.
- Body: **Atkinson Hyperlegible 400 and 700** (latin woff2, 16,580 and 16,968 bytes, sha256 `47874c3b91047e45116d78c7d66400a058c00911157a41c500534a190753f53e` and `beefa9e2827a001e5fb3d913e23a067c15b04d99dc088f1459bc376764c3cab4`), both weights used. Not used on any page in the ledger.
- Labels: Atkinson Hyperlegible 700 uppercase with .12em tracking (hero kicker, section kickers, SERVICES, HOURS, bylines, docket footer line). No third face, no monospace.
- Both OFL 1.1; licence files `assets/fonts/OFL-ZillaSlab.txt` and `assets/fonts/OFL-AtkinsonHyperlegible.txt` sit beside the woff2 files. Sources: `@fontsource/zilla-slab@6.0.0` and `@fontsource/atkinson-hyperlegible@6.0.1` via jsDelivr; licence texts from google/fonts.

Colour (all from the listing photos and the trade):
- Paper `#F7F1E4` from the sunlit white siding in b03; sand `#EDE4D3` from the painted walls in b06 and b09; ink and footer slate `#1C2833` from the roof edge and shadow lines in b03; blueprint blue `#174E83` from the sky in b03, deepened to pass contrast; muted `#4E5E69`; light body `#DCE7F1` and light muted `#C9DAEA` on blue and slate.
- Contrast: ink on paper 13.32:1, ink on sand 11.88:1; blue on paper 7.60:1, blue on sand 6.78:1; paper on blue 7.60:1; light body on blue 6.82:1; light muted on blue 5.99:1 and on slate 10.49:1; paper on slate 13.32:1; muted on paper 5.96:1 and on sand 5.32:1. Every text and ground pair clears 4.5:1.
- Accent jobs: blueprint blue fills the hero service docket and the reviews band, the primary Call button, the 12px square kicker ticks on light grounds, the phone display type and the Directions link. One accent only; no second hue.

Shape motif: square corners everywhere (buttons, panel, photos); 12px square kicker tick (blue on paper, sand and blue grounds; paper on the blue reviews band); 1px rules above every photo figure in the work grid; 1px rules between docket rows, side review figures and as section dividers; 2px rules on the lead review and the top of the hours row; flat blue panel with square corners. No rounded corners, no shadows, no gradients.

Ground and composition rhythm (no ground or composition more than twice, none consecutive):

| # | Ground | Composition | Copy and content |
|---|---|---|---|
| S1 | Paper | Service-led split: kicker, h1, lead, rating, Call button and See the work left; blueprint-blue ruled service docket right (SERVICES label, two rows, free estimates and fully insured line); stacks copy above docket at 899px and below | "Painter, Waterloo"; "Blueprint Painting Co."; "Interior and exterior painting in Waterloo."; "5.0 from 28 Google reviews"; "Call (226) 339-1977"; "See the work"; docket: "Exterior painting" / "Siding, trim, windows, doors, garages, fascia and soffit, decks and railings."; "Interior painting" / "Rooms, offices and garages."; "Free estimates. Fully insured." |
| S2 | Sand | Proof sheet with rules: heading, then a 12-column photo grid with ruled figure tops, 7/5 then 5/7 spans; at 699px and below the garden room and shed sit 2-up while the kitchen and hall run full width | Kicker "Recent work"; h2 "Rooms, siding and trim."; four photos in order: finished white kitchen (7), teal garden room (5), white-sided shed (5), stairway hall (7) |
| S3 | Blueprint blue | Reviews band: heading, one large Zilla Slab lead quote under a 2px rule left, two shorter Atkinson quotes with rules right; single column at 899px and below | h2 "What customers say."; ssahler1 lead; Jeremy Core and mackenzie wheeldon side quotes; "Read all reviews on Google" |
| S4 | Paper | Free-estimate split: heading, big blue display phone, area line, address and Directions left; HOURS label, ruled hours row and holiday note right; single column at 899px and below | Kicker "Free estimate"; h2 "Call for a free estimate."; (226) 339-1977; "Serving Kitchener, Waterloo, Cambridge, Guelph and surrounding areas."; address; Directions; "Every day" / "7 a.m. to 5 p.m."; "Holiday hours can differ. Call ahead." |
| Footer | Slate | Identity strip: wordmark and one-line identity left, address, phone tel link and hours summary, Back to top right (4 columns at 900px and up, 2 at 700 to 899px, 1 below 700px) | "Blueprint Painting Co."; "Painter in Waterloo, Ontario"; address; (226) 339-1977; "Every day 7 a.m. to 5 p.m."; Back to top |

- Page rules: no photo in the first screen at any width; at 390x664 the kicker, h1, lead, rating, Call button and See the work all sit above the fold and the service docket starts at y 510; phone appears as a 44px tel link in the top bar, a 56px square button in the hero and a 56px display link in the visit section; rating appears once (hero); one review per name; services and hours in plain text; every link is tel, in-page anchor, the Google listing or directions.
- Every photo is a real `img` with `width`/`height` (4:3), `srcset` and `sizes`, all lazy with `decoding="async"` because the work grid starts below the first screen. No JavaScript, no animation, no gradients, no web fonts beyond the two families.
- Single HTML file with inline CSS and relative lowercase asset paths. Hard limit 1 MB; loaded 334.3 KB at 1440 and 1024 and 256.4 KB at 768 and 390 at DPR 1.
- No em dashes, no en dashes, no exclamation marks in visible copy, no emoji, no "best/premium/premier/quality/passion/luxury/with care".

## 5. Build and QA record

Build after the 2027-01-01 photo cull: `looks/blueprint-painting/new/index.html` (20,197 bytes), `assets/img/` 13 webp files (1,590,676 bytes, largest 397,502 bytes), `assets/fonts/` 3 woff2 (58,692 bytes) plus 2 OFL licence files (8,694 bytes). Page folder on disk: 1.60 MB with every srcset variant. No other page touched; Happy ST Nails left alone.

Local QA 2026-12-31 (served from the chat preview host, 1440x900, 1024x768, 768x1024, 390x844, plus 390x664; new page and document per width):
- 0 console errors, 0 failed requests, 0 page errors at all five loads.
- No sideways scroll: scrollWidth equals clientWidth at 1425, 1009, 753 and 375 (15px scrollbar included in the viewport).
- Text size: 0 text nodes under 16px at any width. Body 18px; smallest labels, bylines and notes 16px.
- Tap targets: 0 links or controls under 44px at any width (brand and tel link 44px tall, Call button 56px tall, See the work 44px tall, reviews link 44px tall, phone display 56px tall, Directions 44px tall, footer links 44px tall).
- First screen: at 390x844 the top bar is one row (0 to 65), kicker 95 to 114, h1 128 to 214 (two lines), lead 232 to 288, rating 312 to 340, Call button 366 to 422 full width, See the work 430 to 474, docket 510 to 863, hero ends 911. At 390x664 the same items all sit above 474 and the SERVICES label and Exterior painting row start at 510. 768x1024: h1 56.8px on one line (142 to 198), hero ends 816, docket 418 to 760. 1024x768: h1 57.3px two lines (160 to 273), docket 123 to 491 at x 550 to 973, hero ends 567. 1440x900: h1 80.6px two lines (160 to 318), lead one line (340 to 372), Call button 450 to 506 at x 128 to 358, docket 123 to 504 at x 763 to 1297, hero ends 582.
- Page bands at 1440 / 1024 / 768 / 390: work starts at 582 / 567 / 816 / 911, reviews at 2528 / 2196 / 2100 / 2925, visit at 3177 / 2854 / 2883 / 3943, footer at 3668 / 3327 / 3510 / 4610, page height 3828 / 3488 / 3749 / 4951.
- Image pixels against shown width at DPR 1 (real file pixels, chosen from srcset): no image upscaled at any width.
  - 1440: siding 760w shown 673, hall 520w shown 475, room 520w shown 475, masked 760w shown 673, cabinets 760w shown 673, garden room 520w shown 475.
  - 1024: siding 760w shown 538.3, hall 520w shown 378.8, room 520w shown 378.8, masked 760w shown 538.3, cabinets 760w shown 538.3, garden room 520w shown 378.8.
  - 768: all six fetch 520w; siding, masked and cabinets shown 388.9; hall, room and garden room shown 272.1.
  - 390: all six fetch 520w, shown 335 x 251.3.
- Width sweep 320, 360, 375, 414, 430, 480, 600, 699, 700, 800, 900, 1100, 1199, 1200, 1280, 1366, 1600 and 1920: no width shows sideways scroll, text under 16px or a tap under 44px. Top bar stays one row from 360 up (64px tall, 65 at 390) and wraps cleanly to two rows at 320 with no overflow. At 768 the h1 is one line at 56.8px; at 800 it is one line at 59.2px; at 900 and above the hero splits into two columns and the h1 wraps to two lines.
- Fonts loaded: Zilla Slab 700, Atkinson Hyperlegible 400 and 700, all `loaded` at every width.
- Loaded bytes at DPR 1 (HTML, 3 woff2, six selected webp, measured from the local files): 342,322 bytes (334.3 KB) at 1440 and 1024; 262,514 bytes (256.4 KB) at 768 and 390. Under 1 MB at every width.
- Fix pass 2026-12-31 (before deploy): the first local render showed the hero text flush with the wrap edge at desktop because `.hero-grid` set a `padding` shorthand that cancelled `.wrap` side padding; changed to padding-top and padding-bottom longhands, restoring the 36px desktop and 20px phone side padding. The top bar wrapped to two rows at 390; at 420px and below the brand is 18px and the tel link 16px so it holds one row from 360 up. Lead widened to 46ch so it sits on one line at 1440 and 1024. Footer switches to two columns at 899px and below and one column at 699px and below. A `<link rel="icon" href="data:,">` line in the head (same as the Happy ST Nails page) suppresses the browser's automatic `/favicon.ico` request at the Pages origin root, which returned 404 on the first live load.
- Headings with `text-wrap:balance`: at 390 "Rooms, siding" / "and trim." and "Call for a" / "free estimate."; at 1440 all three section heads sit on one line. No single-word orphan line.
- Strings: 0 em dashes, 0 en dashes, 0 exclamation marks in visible copy (the Google Maps place href uses Maps' own `!` separators), 0 emoji, 0 banned filler words; meta description 152 characters; "5.0" appears once in visible copy.
- Local screenshots viewed at all five widths (`work/next/qa/local-{1440,1024,768,390}-{top,full}.jpg`, `local-390x664-top.jpg`): hero split clean at 1440 and 1024, docket and copy stack cleanly at 768 and 390, work grid alternates 7/5 and stacks single column at 390, reviews band legible, visit split and phone display clean, footer columns hold.

### Live QA 2026-12-31 (GitHub Pages)

Page commit `0a4192c4862ecf8e175fa030237a09e3e240d67c` (HTML SHA-256 `5f426717505483272e49832d22a7a836b87be2519eea5c4514e3e7329d5412bc`, equals the local file); assets, ledger row and references note commit `28dc962eb915af48ce710f6912934d3e26da2426`; build script and workflow commit `a21690ac4a0360419d58352967f71d03be3f2829`; first page commit `8a8897117f532bf1b500e625a77ca9e4b04975f8`. Checked at `https://colinfmalcolm-beep.github.io/demos/looks/blueprint-painting/new/` in fresh browser contexts at DPR 1, viewports 1440x900, 1024x768, 768x1024 and 390x844; top and full-page screenshots viewed at every width (`work/next/qa/live-{1440,1024,768,390}-{top,full}.jpg`), plus a 390x664 first-screen measurement:
- 0 console errors, 0 failed requests, 0 page errors, 0 HTTP 400+ at all four widths; all three fonts loaded (Zilla Slab 700, Atkinson Hyperlegible 400 and 700); all six images decoded.
- Fix before this pass: the first live load at 1440 logged one 404 console error from the browser's automatic `/favicon.ico` request at the origin root (404). Added `<link rel="icon" href="data:,">` in the head (same as the Happy ST Nails page); the error did not return.
- No sideways scroll: scrollWidth equals clientWidth at 1425, 1009, 753 and 375.
- 0 text nodes under 16px and 0 links or controls under 44px at all four widths.
- Image pixels against shown width at DPR 1, no image upscaled: 1440 loads siding-760 (760 real px) shown 673, hall-520 shown 475, room-520 shown 475, masked-760 shown 673, cabinets-760 shown 673, garden-room-520 shown 475; 1024 loads siding-760 shown 538.25, masked-760 shown 538.25, cabinets-760 shown 538.25, and hall-520, room-520 and garden-room-520 shown 378.75; 768 loads 520w for all six (siding, masked and cabinets 388.9 wide; hall, room and garden room 272.1 wide); 390 loads 520w for all six, shown 335 x 251.25. Density-corrected naturalWidth from srcset also meets or exceeds the shown box at every width (680 against 673 and 479 against 475 at 1440; 583 against 538.25 and 419 against 378.75 at 1024; 437 against 388.9 and 314 against 272.1 at 768; 350 against 335 at 390).
- First screen at 390x844: top bar one row (0 to 65), kicker 95 to 114, h1 128 to 214, lead 232 to 288, rating 312 to 340, Call button 366 to 422, See the work 430 to 474, docket 510 to 863 (SERVICES, Exterior painting and Interior painting visible), hero ends 911. The same first-screen elements end at 474 at 390x664. 768x1024: hero ends 816, docket 418 to 760. 1024x768: hero ends 567, docket 123 to 491. 1440x900: hero ends 582, docket 123 to 504, Call button 450 to 506.
- Page bands at 1440 / 1024 / 768 / 390: work 582 / 567 / 816 / 911, reviews 2528 / 2196 / 2100 / 2925, visit 3177 / 2854 / 2883 / 3943, footer 3668 / 3327 / 3510 / 4610; page height 3828 / 3488 / 3749 / 4951.
- Loaded transfer at DPR 1 (navigation plus resources, HTTP-compressed from GitHub Pages): 332,428 bytes (324.6 KB) at 1440 and 1024; 252,620 bytes (246.7 KB) at 768 and 390. Under 1 MB at every width.
- No visual fault found in any live screenshot: no overlap, no clipped heading, no sideways scroll, no broken image, no missing font.

### Pass 2 metadata and rhythm (2027-01-01)

- Title (53 chars): Blueprint Painting Co. | Painter in Waterloo, Ontario
- Description (152 chars): Interior and exterior painting in Waterloo from Blueprint Painting Co. Free estimates, fully insured. Serving Kitchener, Waterloo, Cambridge and Guelph.
- Canonical and og:url: `https://colinfmalcolm-beep.github.io/demos/looks/blueprint-painting/new/`
- Robots: `noindex, nofollow`.
- Open Graph: og:title (same as title), og:description (same as description), og:type `website`, og:url (canonical), og:image `https://colinfmalcolm-beep.github.io/demos/looks/blueprint-painting/new/assets/img/og.jpg` (1200x630 JPEG, 168,403 bytes), og:image:width `1200`, og:image:height `630`, og:image:alt "Teal painted wood siding and white window trim on a garden room beside a stone house."
- Twitter: twitter:card `summary_large_image`, twitter:title (same as title), twitter:description (same as description), twitter:image (og.jpg), twitter:image:alt (same as og:image:alt).
- HousePainter JSON-LD: @type `HousePainter`; name `Blueprint Painting Co.`; address 327 Martindale Crescent, Waterloo, ON N2L 4M8, CA; telephone `+12263391977`; url canonical; image `https://colinfmalcolm-beep.github.io/demos/looks/blueprint-painting/new/assets/img/work-exterior-siding-1400.webp`; openingHoursSpecification every day 07:00 to 17:00; aggregateRating 5.0 from 28 reviews, bestRating 5.
- og.jpg: 1200x630, 168,403 bytes, top-anchored cover crop from the garden room 1400w file (same 25 percent crop and grade as the work photo), quality 82 progressive JPEG; under 300 KB.
- Favicon: `assets/favicon.svg`, blue #174E83 square with a paper #F7F1E4 B, linked with type `image/svg+xml` in place of the `data:,` placeholder.
- Photo rhythm: order finished white kitchen (7), teal garden room (5), white-sided shed (5), stairway hall (7); 7/5 then 5/7 at 1440 and 1200; at 699px and below garden room and shed sit 2-up, kitchen and hall full width; `sizes` updated for the new spans and pair.

Pass 2 local QA 2027-01-01 (preview host, fresh page per width, DPR 1):
- 0 console errors, 0 failed requests, 0 page errors at 360, 375, 390, 768, 1024, 1200 and 1440; all three fonts loaded.
- No sideways scroll: scrollWidth equals clientWidth at 1425, 1185, 1009, 753, 375, 360 and 345 (15px scrollbar in the desktop emulation).
- 0 text nodes under 16px; 0 links or controls under 44px at all seven widths.
- axe 0 violations at 1440 and 390.
- 0 single-word last lines at 360, 375, 390, 768, 1024, 1200 and 1440.
- Work grid: at 1440 and 1200 row 1 is kitchen s7 (673 / 640.9 wide) and garden room s5 (475 / 452.1); row 2 is shed s5 and hall s7. At 1024 and 768 the same 7/5 then 5/7 rows hold. At 390, 375 and 360 the kitchen is full width (335 / 320 / 305), garden room and shed sit 2-up (160.5 / 153 / 145.5 each), and the hall is full width (335 / 320 / 305).
- Images DPR 1: 1440, 1200 and 1024 fetch 760w for kitchen and hall and 520w for garden room and shed; 768 and a fresh 390 load fetch 520w for all four; every chosen file is wider than its shown box, so no upscale. At 1440 DPR 2 the 7-column photos need 1360 device px and have 1400w files; the 5-column garden room needs 950 and has 1100w, the shed has 1400w.
- First photo at page top: top edge at 828 at 1440 (inside the 900 first screen) and 1141 at 390 (below the hero and docket, as before).
- Local work-grid screenshots viewed at 1440, 1200, 390 and 375: order, 7/5 then 5/7 rows and the phone 2-up pair render clean, with no blur or cropped trade.

## 6. Panel fix pass BP1 (2026-12-31)

Independent panel scored the live page 89/100 under the old rubric and sent it for a fix pass on the new 95 standard. Copy facts, photos, type pair and palette are unchanged.

1. BP1-F1: added `p{text-wrap:pretty}` after the body rule and `.rev-side blockquote{text-wrap:pretty}`. At 390 the visit area line reads "Serving Kitchener, Waterloo," / "Cambridge, Guelph and" / "surrounding areas." The two quotes that end in "..." keep their closing two words and ellipsis together (`.nb{white-space:nowrap}` spans), so no line ends on a single word: zero single-token, punctuation-only or single-word last lines at 390, 700, 900 and 1024, and across the 281-width sweep from 320 to 1440. Review text is verbatim and untouched.
2. BP1-F2: `.hours{align-self:end}`. At 1440, 1200, 1024 and 900 the hours note bottom sits level with the Directions link (hours bottom minus Directions bottom 0; the old gap was 204.4px at 1440, 193.8px at 1200, 186.3px at 1024 and 181.0px at 900). At 768 and 390 the hours block keeps its old place below Directions (hours bottom minus Directions bottom 162.78px and 158.78px, unchanged).
3. BP1-F3: deleted the "Free estimate" visit kicker. The visit opens with "Call for a free estimate."
4. BP1-F4: smooth scroll wrapped in `@media (prefers-reduced-motion:no-preference)`: computed scroll-behavior is smooth by default and auto under reduced motion.
5a. h1 changed from the business name to "Painting, inside and out." The name stays in the top bar and the footer.
5b. The 12px square kicker mark is replaced by a ruled label box (1px rule border, 2px blue bottom rule; paper on the blue band). All three kickers use it; `.mark` is removed.
5c. At 699px and below the masked kitchen and finished kitchen photos sit 2-up in one row; the other four photos stay full width. The desktop proof-sheet rhythm is unchanged.
5d. The reviews lead quote runs full width on the blue, the two short reviews form a ruled two-column strip under it (one column at 699px and below), and "Read all reviews on Google" sits on the heading row (under the heading at 390 and 375 where the row cannot fit).
5e. Removed "Photos from the company's Google listing." from the page; provenance stays in the page comment and this record.
5f. Quiet link is "See recent jobs" (was "See the work").

Page base for this pass: commit 33f34034e098 (metadata commit). Local QA after the pass: 0 console errors, 0 failed requests, no sideways scroll from 320 to 1440, 0 text under 16px, 0 tap targets under 44px, both fonts loaded, 0 orphan faults (token or single-word) across the 281-width sweep, hours alignment as above, reduced motion scroll-behavior auto. Live QA is recorded in the handoff report for this pass.

## 7. Panel fix pass BP3 (2027-01-01)

Independent five-critic panel scored the live page 95.0/100 (pass) and listed three minor faults. Only those three were changed; copy, photos, crops, type, palette and every other page are untouched.

1. BP3-F1, phone work grid: at 699px and below `.sheet` is `grid-template-columns:1.15fr .85fr`; the two `.s5` pair figures stay `grid-column:span 1` and the `.s7` kitchen and hall stay `grid-column:1/-1`. The garden room (first pair item) is now 1.3529 times the shed width instead of equal 160.5px twins. Shown widths: at 699 (684px client) 362.25 and 267.75; at 390 (375px client) 184.56 and 136.44; at 375 (360px client) 175.94 and 130.06. `sizes` for the pair: `(max-width: 699px) calc(57.5vw - 31px)` (garden room) and `calc(42.5vw - 23px)` (shed); both fetch the 520w file at DPR 1, wider than the shown box (no upscale). Every figure keeps the 760x570 4:3 crops (rendered image height / width 0.75); no crop changed. At 1440 and 1200 the grid is unchanged: 1440 row 1 kitchen 673 and garden room 475, row 2 shed 475 and hall 673; 1200 640.91 and 452.08, then 452.08 and 640.91; also unchanged at 1024 (538.25 and 378.75) and 768 (388.91 and 272.09).
2. BP3-F2, lead review: `.rev-lead blockquote{max-width:64ch}`. The 2px paper rule on `.rev-lead` stays full width (1168px at 1440, 1113px at 1200, 937px at 1024). Quote width: 64ch is 1142.78px at 1440, 1039.56px at 1200 and 886.94px at 1024. Zilla Slab's zero is wide, so 64ch at 31px is 1142.78px, not about 980px. The quote sets to the same 3 lines at all three widths (79, 84 and 80 characters); 0 single-word last lines in any heading, quote, paragraph or caption at 1440, 1200 and 1024.
3. BP3-F3, footer identity: `.foot{border-top:3px solid var(--blue)}` adds a 3px solid #174E83 rule above the slate footer; nothing else on the footer changed. Footer text contrast stays paper #F7F1E4 on slate 13.32:1 and light muted #C9DAEA on slate 10.49:1, both above 4.5:1. Footer links stay 44px tall (phone 113.6 x 44, Back to top 85 x 44); 0 tap targets under 44px at any checked width.

BP3 local QA 2027-01-01 (preview host, fresh page per width, DPR 1): 0 console errors, 0 failed requests, 0 HTTP 400+ at 1440, 1200, 1024, 768, 699, 390 and 375; all three fonts loaded; all assets 200. No sideways scroll (scrollWidth equals clientWidth at 1425, 1185, 1009, 753, 684, 375 and 360). 0 text nodes under 16px; 0 links or controls under 44px. axe 0 violations at 1440, 1200 and 1024. Work grid rows, widths and 4:3 ratios as above at every width. Local screenshots viewed at 1440 (work, reviews, footer), 699 and 375 (work): the desktop 7/5 then 5/7 rows are unchanged, the phone pair is clearly unequal, the quote sits under the full-width rule and the footer has the blue top rule.
