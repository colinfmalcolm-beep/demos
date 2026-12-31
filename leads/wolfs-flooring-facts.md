# Wolfs Flooring and Renovations: facts, photo record, design lock and QA

Single-direction page: `looks/wolfs-flooring/new/index.html`. Business picked 2026-12-31 from the flooring leads with no final page. Research read 2026-12-29 from the Google Maps listing (place ID `ChIJA_FMPc73K4gRJ2jG7kKjPgQ`), recorded in full in `looks/wolfs-flooring/facts.md`. The five old looks in `looks/wolfs-flooring/` are left alone.

## 1. Facts ledger

Source of record: Google Maps listing for Wolfs Flooring and Renovations, found by searching (519) 572-7517 and read 2026-12-29 (`looks/wolfs-flooring/facts.md`).

| ID | Fact | Value | Where it appears |
|---|---|---|---|
| F1 | Name | Wolfs Flooring and Renovations | top bar, hero lead, visit, footer, title |
| F2 | Category and town | Flooring contractor (listing also shows Bathroom remodeler, Floor refinishing service, Remodeler, Tile contractor); Waterloo | hero kicker, hero lead, visit, footer |
| F3 | Address | 589 Beechwood Dr, Waterloo, ON N2T 2K9 | visit, footer, directions link |
| F4 | Phone | (519) 572-7517 | top bar, hero button, visit button, footer |
| F5 | Rating | 5.0 from 33 Google reviews | hero proof line only |
| F6 | Hours | Open 24 hours, Monday to Saturday; Sunday closed | visit schedule, footer summary |
| F7 | Services | Flooring installation (luxury vinyl, hardwood, tile); basement floor leveling; tile work (shower walls and floors, kitchen backsplash, tile-to-hardwood transition); bathroom renovations; baseboard installation; floor refinishing | hero h1, floor section, tile section, services ledger |
| F8 | Reviews | Sheri-Lynn (4 years ago, install flooring), Erin L (6 years ago, flooring and tile), Jeff McGee (4 years ago, backsplash) | reviews section, trimmed only |
| F9 | Google listing link | `https://www.google.com/maps/place/?q=place_id:ChIJA_FMPc73K4gRJ2jG7kKjPgQ` (returns 200) | reviews link |
| F10 | Directions link | `https://www.google.com/maps/dir/?api=1&destination=589%20Beechwood%20Dr%2C%20Waterloo%2C%20ON%20N2T%202K9` | visit text link |
| F11 | Website | Listing links wolfsflooringandrenovations.com, which returned a Wix ConnectYourDomain 404 on 2026-12-29 | not linked, not quoted |
| F12 | Email, social | Not on the listing | not shown |
| F13 | Prices, free estimate, warranty, licence, insurance, years in business, crew size, service area, walk-ins, brands | Not on the listing; whether the address is a home or a shop and whether it takes walk-ins is not stated | not claimed; page says only "Call to ask for a quote." |
| F14 | Photos | 208 listing photos; 11 own work photos (c00 to c11); six used here | photo sections below |

Traceable wording notes:
- "luxury vinyl" is from Sheri-Lynn ("install luxury vinyl") and the listing review summary ("Ultra Luxury Vinyl wood look"); "hardwood" and "tile" are from Erin L ("a unique tile to hardwood transition"); "basement floor leveling" is a listing review topic (2 reviews).
- "Shower walls and floors" is shown in the business's own photos c00, c02 and c07; "kitchen backsplash" is in Jeff McGee's review and c09; "tile-to-hardwood transitions" is from Erin L's review.
- "Tiled showers with mosaic floors." (services row, fix pass 2026-12-31) rests on the Bathroom remodeler category, the bathroom renovation review topic (4 reviews) and photos c00, c02 and c07 (tiled shower walls, a tiled tub surround and hex mosaic shower floors).
- "Fitted together with the new floor." (services row, fix pass 2026-12-31) rests on the Baseboard installation service tag and Sheri-Lynn's review (new baseboards installed together with the luxury vinyl).
- "For floors that are already down." (services row, fix pass 2026-12-31) rests on the Floor refinishing service category only.
- "Floors for one room or a whole storey." rests on Sheri-Lynn's "throughout my entire 2nd storey", Erin L's "our floors", and photos c04 and c05.
- Owners' names Alex and Vuk appear only inside review quotes, never in page copy.
- The holiday note ("Hours might differ" for New Year's Eve and New Year's Day) is not used; regular hours only.

## 2. Photo record and scores

All photos are the business's own Google listing uploads, downloaded at original size on 2026-12-31 from the URLs in `looks/wolfs-flooring/src/tools/photos.py` into `work/raw/wolfs-flooring/`. Scored out of 30 on real pixels, sharpness, whole subject, clutter and light. Used: six photos, each used once. Rejected: c06 (bathroom vanity, dim and cluttered, 20/30), c03 (tiled room, harsh bare bulb and dark corners, 20/30), c01 (720px video thumbnail with a burnt-in play icon, 17/30), c08 (mid-install floor with tools and clutter, 17/30), c10 logo, c11 duplicate view of c00 walls. c12 to c21 are Google user photos of nearby parks and buildings, not the business's work.

| Use | Photo | Original px | Score | Crop and focus | Outputs (px, bytes) | Shown CSS width at 1440 / 1024 / 768 / 390 |
|---|---|---|---|---|---|---|
| Hero | c02 | 3000x3999 | 26/30 | 2598x3463, focus 50,42, 25% of area | 1400x1866 (232,448), 800x1066 (96,768) | 574 / 418 / 692 / 339 |
| Floor band | c04 | 4000x2252 | 25/30 | 3464x1950, focus 50,58, 25% | 1900x1070 (231,808), 1100x619 (76,070), 700x394 (30,016) | 1240 / 929 / 692 / 339 |
| Floor row | c05 | 3999x3000 | 24/30 | 3463x2598, focus 50,55, 25% | 1400x1050 (61,068), 780x585 (22,898), 700x525 (19,084), 520x390 (11,864) | 570 / 428 / 692 / 339 |
| Tile triptych tall | c00 | 3024x4032 | 25/30 | 2619x3492, focus 45,45, 25% | 1100x1467 (149,614), 700x933 (81,642) | 629 / 470 / 350 / 339 |
| Tile triptych wide | c09 | 4000x2252 | 26/30 | Tighter crop 1906x1072 from left 694, top 1180 (16:9; 77.3% of area removed, recorded exception; replaces 3464x1950 at focus 50,50, 25%) | 1400x787 (126,092), 700x394 (29,366) | 581 / 434 / 323 / 339 |
| Tile triptych square | c07 | 1080x1080 | 24/30 | 935x935, focus 50,50, 25% | 700x700 (17,022), 480x480 (10,024) | 581 / 434 / 323 / 339 |

- One grade for every photo: `tools/photo/photo.mjs` (which uses `starters/photo-grade.mjs`), strength 0.8, webp, quality 78 for c02, c04 and c05 and 80 to 82 for the lighter tile shots. No per-photo grade tweak, no sharpening, no vignette.
- Every output is narrower than the crop's real pixels; no photo is upscaled at DPR 1 at any checked width (c05 round 4 fix pass: 520w and 780w exports added; smallest ratio 520px file for 394px slot at 430, 520px for 354px at 390 and 324px at 360, 700px for 696px at 768). At DPR 2 the srcset serves the next size up.
- Crops keep the work: c02 drops the raw floor edge at the bottom so the mosaic floor and tiled bench carry the frame; c04 keeps the travertine floor field and crops the doorway; c05 keeps the full basement floor; c00 keeps the shower and tub walls, doors taped for grout; c09 is cropped tighter than the 20 to 30 percent default (fix pass 2026-12-31, crop box recorded above and in the page comment) so the frame holds only the herringbone tile field, tap and sink, with no white cabinets cut off, no wall sockets, no lamp and nothing of the room beyond; it uses the same 4000x2252 source at real pixels (outputs 700 and 1400 wide, both below the 1906px crop width, so still no upscale); c07 keeps the drain and mosaic field.
- Alt text describes what is visible in each frame, nothing more.

## 3. References studied (opened 2026-12-31)

Viewport screenshots at 1440 and 390 saved in `work/refs/` and copied to `docs/references/` as `wolfs-vetta-1440-2026-12-31.jpg`, `wolfs-vetta-390-2026-12-31.jpg`, `wolfs-clayworks-1440-2026-12-31.jpg`, `wolfs-clayworks-390-2026-12-31.jpg`, `wolfs-marvell-1440-2026-12-31.jpg`, `wolfs-marvell-390-2026-12-31.jpg` (local reference copies, not pushed with the page; same practice as the OZ FLOORS reference shots).

1. Vetta Design & Build, https://www.vettabuild.ca/ (HTTP 200). An asymmetric split hero with type left and a tall photo that bleeds off the right edge to the viewport, a ruled service ledger with one row per service, square filled primary button plus underline text links, generous ground between sections. Taken: the asymmetric split first screen, the ruled service ledger, square filled buttons with an underline secondary link, the tall photo bleeding to the right edge over a stepped solid block. Not taken: the serif luxury look, the stock-house photo, and their mobile overflow (the page scrolls sideways at 390, 1248px wide), which was checked and avoided.
2. Clayworks, https://clay-works.com/ (HTTP 200). A quiet warm ground, full-bleed material and texture bands that carry whole chapters, plain labels instead of cards, a small wordmark. Taken: flat full-width photo bands with the scope written in the section copy (the floor chapter opens on a wide band before the heading), large uncrowded gallery tiles set at different widths, plain text labels with no badges. Not taken: the cookie modal, product catalogue labels and small caption type.
3. Marvell Tile & Stone, https://www.marvellco.com.au/ (HTTP 200). A trade reference: gridded ground, photos overlapping huge display type, strong rectangular geometry. Taken: hard square edges on photos and buttons, photos set against a solid architectural block (the ink slab under the hero photo), an asymmetric gallery where one tall tile sets the height and a smaller square sits at the foot. Not taken: white type on a light ground, the one-screen-only site and the heavy scroll animation.

## 4. Design lock (written before any page code)

Direction: **F asymmetric / architectural, A editorial supporting**. F has not been used on a new-system page; E was used by Sona's and OZ FLOORS, B by the Paradise rebuild. Buyer: a Waterloo homeowner on a phone or laptop who wants to see the finish quality of real floors, showers and backsplashes, then call. The page must let the work carry the weight and keep every fact plain.

Type:
- Display: **Bricolage Grotesque** variable (wght 200 to 800), 800 for the hero name, 700 for section heads and service rows. Chosen for its architectural grotesque forms and the tight, dense two-line hero. Not used on OZ FLOORS (Darker Grotesque), Sona's (Rozha One) or Paradise (Big Shoulders Display).
- Body: **Hanken Grotesk** variable (wght 100 to 900), 400 to 700. Workhorse humanist sans. Not used on the other three new pages.
- Both latin variable woff2 under OFL 1.1, self-hosted with licence files in `assets/fonts/`. Sources: Fontsource Variable (`@fontsource-variable/bricolage-grotesque`, `@fontsource-variable/hanken-grotesk`) via jsDelivr; sha256 `2db9faa7a86f419bf547991412a4eaff24e12739bf63420735c3c0b5d5cd62eb` and `d13336905b9d4300fcc457ec86a8d1ae52b64ee16fa9e208c6e81e061af51c85`.
- Labels: Hanken Grotesk 700 uppercase with .11em tracking, only for the hero kicker and the Contact kicker. No monospace, no third face.

Colour (one accent, all from the listing photos):
- Paper `#F2ECDF` from the white and cream tile in c02; sand `#E6DCC8` from the travertine floor in c04; ink `#1D1A16` from the black hex mosaic and grout in c02; slate `#1E2427` from the grey tile floor in c05; footer `#14191B`; light ink `#F5F0E6` and light muted `#C9C1B3` on dark.
- Accent `#3D7885` (slate teal) tuned from the cool grey floor tiles in c05 and the shadowed tile in c00. On-accent `#FFF9EF`.
- Contrast: ink on paper 14.72:1; ink on sand 12.74:1; muted `#5D5448` on paper 6.31:1 and on sand 5.46:1; light ink on slate 13.83:1 and on footer 15.61:1; light muted on slate 8.80:1; on-accent on accent 4.75:1. Accent against ground: paper 4.22:1, sand 3.65:1, slate 3.16:1, so the filled button boundary clears 3:1 on every ground it appears on. Focus ring: accent on paper and sand, light ink on slate and footer.
- Accent jobs limited to the primary button (hero and visit), the focus ring, and two small 12px kicker squares (hero and Contact). Everything else is ink, paper, sand, slate or footer. Thin rules on dark sections are light ink at 26% alpha, decorative only.

Ground and composition rhythm (no ground or composition more than twice, none consecutive):

| # | Ground | Composition | Copy and content |
|---|---|---|---|
| S1 | Paper | Asymmetric split hero: type left, tall cropped shower-floor photo bleeding to the right edge over a stepped ink block | Kicker "Flooring and renovations, Waterloo"; h1 "Floors, tile and bathrooms."; lead; proof "5.0 from 33 Google reviews"; Call button; "See the work" anchor |
| S2 | Sand | Wide full-width travertine band, then heading and lead left beside the basement floor band right | h2 "Floors for one room or a whole storey."; one paragraph on luxury vinyl, hardwood, tile and basement floor leveling |
| S3 | Slate | Staggered triptych: tall herringbone shower left; backsplash and square hex-drain detail stacked right | h2 "Showers, walls and backsplashes."; one paragraph on tile work |
| S4 | Paper | Ruled three-row service ledger with small ink square markers | h2 "Bathrooms, baseboards and refinishing."; Bathroom renovations, Baseboard installation, Floor refinishing |
| S5 | Sand | Editorial reviews: heading and Google link, one large quotation left, two short quotations stacked with rules right | h2 "From Google reviews."; Sheri-Lynn first three sentences; Erin L first sentence; Jeff McGee first sentence; each with "Google review" |
| S6 | Slate | Contact split: call copy and actions left; address and ruled hours right | Kicker "Contact"; h2 "Call to ask for a quote."; Call button; Directions link; address; hours |
| Footer | Footer ink | Three-column identity strip | Brand, one-line identity, address, tel link, one-sentence hours summary |

- Page rules: no photo in the first screen on phones other than the hero top; headline, call button and proof sit in the first 844px at 390 and the first 664px if the browser bars are tall; phone appears as a 44px tel link in the top bar and a 56px square button in hero and visit; rating appears once; no footer link duplicates; every link visible and underlined, links either tel, in-page anchors, the Google listing or directions.
- Every photo is a real `img` with `width`/`height`, `srcset` and `sizes`; hero is eager and `fetchpriority="high"`, the other five are lazy with `decoding="async"`. No JavaScript, no animation, no gradients, no web fonts beyond the two.
- Single HTML file with inline CSS, relative lowercase asset paths. Hard limit 1 MB; expected loaded weight about 0.57 MB at 1440 and 0.36 MB at 390 on DPR 1.

## 5. Build and QA record

Build: `looks/wolfs-flooring/new/index.html` (22,155 bytes at build; 22,310 bytes after the round 2 fix pass; 22,271 bytes after the round 3 fix pass; 22,414 bytes after the round 4 fix pass), `assets/img/` 15 webp files (1,195,784 bytes after the round 4 fix pass), `assets/fonts/` 2 woff2 (81,460 bytes) plus 2 OFL licence files. No other page touched.

Local QA 2026-12-31 (served from the chat preview host, 1440x900, 1024x768, 768x1024, 390x844; fresh load per width):
- 0 console errors, 0 failed requests, 0 page errors at all four widths.
- No sideways scroll: scrollWidth equals clientWidth at 1425, 1009, 753 and 375 (15px scrollbar included in the viewport); no element crosses the content edge.
- Text size: 0 text nodes under 16px at any width. Body 18px; smallest labels and bylines 16px.
- Tap targets: 0 links or controls under 44px at any width (nav links 44x44 minimum, brand 183x48, tel 140x44, buttons 212x56, in-page links 101x44 and 140x44, footer tel 44px tall).
- First screen: 390x844 shows brand, tel link, kicker, h1, lead, proof, Call button and "See the work" and the top 355px of the hero photo; 768x1024 shows all hero copy, buttons and the hero photo top; 1024x768 and 1440x900 show the full hero copy, buttons and photo (hero ends at 725 and 963).
- Image pixels against shown width at DPR 1: no image upscaled at any width. Fresh 390 load fetched hero 800w, travertine 700w, basement 700w, herringbone 700w, backsplash 700w, hex 480w. At 1440: hero 800w, travertine 1900w, basement 700w, herringbone 700w, backsplash 700w, hex 700w. At 1024: travertine 1100w. At 768: travertine 700w and basement 700w, herringbone 700w, backsplash 700w, hex 480w.
- Fonts loaded: Bricolage Grotesque (200 to 800) and Hanken Grotesk (100 to 900), both `loaded`.
- Keyboard: Tab order goes brand, five nav links, tel, hero Call, See the work, and on through reviews and visit to footer tel; a 4px focus outline with 4px offset is visible on light (accent) and dark (light ink) grounds.
- Local screenshots viewed at all four widths, first screen and full page: hero photo left edge and ink slab are clean, no photo cut through a face, no overlap of heading and photo at 1024, services ledger stacks at 768 and 390, reviews stack cleanly at 768 and 390, hours rows fit one line at 390.
- Page folder size with every srcset variant on disk: 1.23 MB; a single load fetches one variant per image (weights below). No single asset is over 232 KB (hero 227 KB, under the 250 KB hero target).

### Fix pass 2026-12-31 (round 2)

Four faults from Colin's live review fixed; nothing else on the page changed, every fact kept, same direction, fonts and palette.

1. Tile triptych: removed the 76% width and right-offset rule on the hex-drain photo (c07) and its 64% mobile rule, and set its `sizes` to match c09. c07 now fills the right column at the same width and flush left and right edges as the backsplash above it at every width: 1440 580.8px each, 1024 434.1 each, 768 323.1 each, 390 339 each; vertical gaps 24 / 20.5 / 15.4 / 16px; no dark void, no new photo, the left tall photo keeps its stagger.
2. Services descriptions now add a true detail from this record and do not restart with the row label: "Tiled showers with mosaic floors." (Bathroom renovations); "Fitted together with the new floor." (Baseboard installation); "For floors that are already down." (Floor refinishing). Same three rows, no promises, no prices.
3. Reviews: the right column now stretches to the row height, with the two quotes at the top and bottom and one rule centred between them by equal free space. At 1440 the left column is 710x366.8 and the right 458x366.8; both bylines end on the same line (y 4967.8), no hole below the quotes, quote text unchanged (main quote 30px, 8 lines; side quotes 21.6px, 2 lines each). At 1024 both columns end at y 3745; at 768 and 390 the stacked order and rules are unchanged.
4. Backsplash c09: tighter recrop from the same 4000x2252 source at real pixels, box left 694, top 1180, 1906x1072 (16:9; 77.3% of area removed). The frame holds only the herringbone tile field, the tap and the sink; no cabinets (so none cut off), no wall sockets, no lamp and nothing of the room beyond. Outputs 1400x787 (126,092 bytes) and 700x394 (29,366 bytes), both under the 1906px crop width, so still no upscale; page comment and photo record updated.

Local QA round 2 2026-12-31 (chat preview host, 1440x900, 1024x768, 768x1024, 390x844; reload per width; tile, services and reviews screenshots viewed at 1440 and 390, top and full page at all four):
- 0 console errors, 0 failed requests, 0 page errors at all four widths.
- No sideways scroll: scrollWidth equals clientWidth at 1425, 1009, 753 and 375.
- 0 text nodes under 16px and 0 links or controls under 44px at all four widths.
- No image upscaled at DPR 1: c09 and c07 are served the 700w file at 1440 (581px shown), 1024 (434px), 768 (323px) and 390 (339px).
- 390x844 first screen still shows brand, top-bar tel link, kicker, h1, lead, rating, Call button, See the work and the hero photo top (y 489).
; assets commit `fa83e13a07e373ffe47431ead7a7d0989359ed6a`; served HTML SHA-256 `3a3ba1da469091979b4d53ad6e9f3288bedba423d932dc5b0ecdbe3779442785` equals the local file). Checked at `https://colinfmalcolm-beep.github.io/demos/looks/wolfs-flooring/new/` in fresh browser contexts at DPR 1, viewports 1440x900, 1024x768, 768x1024 and 390x844; top and full-page screenshots viewed for every width (`work/r5-shots/live-{1440,1024,768,390}-{top,full}.png`):
- 0 console errors, 0 failed requests, 0 page errors at all four widths; both fonts loaded; all six images decoded.
- No sideways scroll: scrollWidth equals clientWidth at 1425, 1009, 753 and 375; no element crosses the content edge.
- 0 text nodes under 16px and 0 links or controls under 44px at all four widths (top-bar tel link 140x44, hero Call button 212x56, See the work 101x44, reviews link 44px tall, directions link 44px tall, footer tel 44px tall).
- Image pixels against shown width at DPR 1, no image upscaled: 1440 loads hero-800 shown 574, travertine-1900 shown 1240, basement-700 shown 570, herringbone-700 shown 629, backsplash-700 shown 581, hex-700 shown 441; 1024 loads hero-800 shown 418, travertine-1100 shown 929, basement-700 shown 428, herringbone-700 shown 470, backsplash-700 shown 434, hex-480 shown 330; 768 loads hero-800 shown 692, travertine-700 shown 692, basement-700 shown 692, herringbone-700 shown 350, backsplash-700 shown 323, hex-480 shown 246; 390 loads hero-800 shown 339, travertine-700 shown 339, basement-700 shown 339, herringbone-700 shown 339, backsplash-700 shown 339, hex-480 shown 217.
- Phone first screen at 390x844: brand and tel link in the top bar, kicker, h1, lead, rating proof, Call button (y 403 to 459), See the work link and the hero photo from y 489, all inside 844 and also inside 664. 768x1024 shows all hero copy, buttons and the hero photo top; 1024x768 shows the whole hero (ends 725); 1440x900 shows the whole hero photo and buttons (hero ends 963, photo ends 875, buttons end 717).
- Loaded transfer at DPR 1: 545 KB at 1440, 386 KB at 1024, 341 KB at 768 and 341 KB at 390 (HTML, both woff2 fonts and the six selected webp files). Under 1 MB at every width.
- No visual fault found in any live screenshot: no overlap, no clipped heading, no sideways scroll, no broken image, no missing font.

### Live QA round 2 2026-12-31 (fix pass)

Page commit `160e09c8fe78906caee7747842a9f6ced74d484f` (removed its own workflow; served HTML SHA-256 `c9c1eae25e5fe9d90c9e3952b2d51b8b72fe9b5cc69e447af5c9ed943533fca1` equals the local file). Checked at `https://colinfmalcolm-beep.github.io/demos/looks/wolfs-flooring/new/` in fresh browser contexts at DPR 1, viewports 1440x900, 1024x768, 768x1024 and 390x844; top and full-page screenshots viewed at every width, plus tile, services and reviews sections at 1440 and 390 (`work/r5-shots/live-r2-{1440,1024,768,390}-{top,full}.png` and `live-r2-{1440,390}-{tile,reviews,services}.png`):
- 0 console errors, 0 failed requests, 0 page errors at all four widths; both fonts loaded; all six images decoded.
- No sideways scroll: scrollWidth equals clientWidth at 1425, 1009, 753 and 375.
- 0 text nodes under 16px and 0 links or controls under 44px at all four widths.
- Fix 1 live: c09 and c07 have identical left and right edges at every width (offset 0 on both sides): 1440 580.8px each, 1024 434.1 each, 768 323.1 each, 390 339 each; vertical gaps 24 / 20.5 / 15.4 / 16px; no dark void; c00 left column 629.2 / 470.3 / 350 / 339px wide, stagger kept.
- Fix 2 live: services rows show "Bathroom renovations / Tiled showers with mosaic floors.", "Baseboard installation / Fitted together with the new floor.", "Floor refinishing / For floors that are already down."; none restarts with the row label.
- Fix 3 live: at 1440 the review columns are 710 and 458 wide and both 366.8 tall; the main byline and the last side byline end at the same y (4967.8), the side quotes are 21.6px (2 lines each) with the rule between them and equal air above and below; at 1024 both columns are 279.6 tall and end together at y 3744.6; at 768 and 390 the rule and quote stack is clean with no hole.
- Fix 4 live: c09 is served as the new 700w file (29,366 bytes) at all four widths and shows only the herringbone tile field, tap and sink; no cabinet edge, no wall socket, no lamp, no chair, nothing of the room beyond.
- Image pixels against shown width, no image upscaled at DPR 1: 1440 loads hero-800 shown 574, travertine-1900 shown 1240, basement-700 shown 570, herringbone-700 shown 629, backsplash-700 shown 581, hex-700 shown 581; 1024 loads hero-800 shown 418, travertine-1100 shown 929, basement-700 shown 428, herringbone-700 shown 470, backsplash-700 shown 434, hex-480 shown 434; 768 loads hero-800 shown 692, travertine-1100 shown 692, basement-700 shown 692, herringbone-700 shown 350, backsplash-700 shown 323, hex-480 shown 323; 390 loads hero-800 shown 339, travertine-700 shown 339, basement-700 shown 339, herringbone-700 shown 339, backsplash-700 shown 339, hex-480 shown 339.
- Phone first screen at 390x844: brand, top-bar tel link, kicker, h1 "Floors, tile and bathrooms.", lead, rating "5.0 from 33 Google reviews", Call button, See the work (t 409.3 to 453.3) and the hero photo top from y 489, all inside 844. 768x1024 shows all hero copy, buttons and hero photo top; 1024x768 shows the whole hero; 1440x900 shows the whole hero photo and buttons.
- Loaded transfer at DPR 1: 553 KB at 1440, 394 KB at 1024, 349 KB at 768 and 349 KB at 390 (HTML, both woff2 fonts and the six selected webp files). Under 1 MB at every width.
- No visual fault found in any live screenshot: tile triptych flush with no void, backsplash crop clean, services copy clean, review columns end together, no overlap, no clipped heading, no broken image, no missing font.

### Fix pass 2026-12-31 (round 3)

Two faults from the critic panel fixed; nothing else on the page changed, every fact kept, same direction, fonts and palette.

1. Visit copy: deleted the paragraph "Call to ask for a quote on flooring, tile or a bathroom." from the contact block so it no longer repeats the h2 "Call to ask for a quote.". Kept the Contact kicker, the h2, the Call button, the Directions link, the address and the hours. Copy block 198.2 / 177.7 / 166 / 255.4 / 255.4px tall and section 447.5 / 386.8 / 551.6 / 641 / 641px tall at 1440, 1024, 768, 390 and 360.
2. Hero kicker: added `.hero .kicker{text-wrap:balance}`. At 360 and 390 the kicker breaks as "FLOORING AND" / "RENOVATIONS, WATERLOO" (two lines, 41.6px tall); the same break holds from 350 to 440; at 460 and up it stays on one line (20.8px tall) at 460, 480, 560, 768, 1024 and 1440.

Local QA round 3 2026-12-31 (chat preview host, 1440x900, 1024x768, 768x1024, 390x844, 360x844; fresh load per width; hero and visit screenshots viewed at 360, 390, 768, 1024 and 1440):
- 0 console errors, 0 failed requests, 0 page errors at all five widths.
- No sideways scroll: scrollWidth equals clientWidth at 1425, 1009, 753, 375 and 345.
- 0 text nodes under 16px and 0 links or controls under 44px at all five widths.
- All six images loaded, none upscaled at DPR 1 (same selected widths as round 2).
- 390x844 and 360x844 first screens: brand, tel link, kicker (two lines), h1, lead, rating, Call button, See the work and hero photo top at 390; at 360 the Call button ends at y 453 and the hero photo starts at y 539, all inside 844.

### Live QA round 3 2026-12-31 (fix pass)

Page commit `7772c2e587a62b937684a1028af9d27a68350a94` (removed its own workflow; served HTML SHA-256 `ddcad0f9cf7d279245c2e81c648a107cb5a259265a88e367cca632658b6fbf63` equals the local file). Checked at `https://colinfmalcolm-beep.github.io/demos/looks/wolfs-flooring/new/` in fresh browser contexts at DPR 1, viewports 1440x900, 1024x768, 768x1024, 390x844 and 360x844; top and full-page screenshots viewed at 360, 390 and 1440, plus hero at 360 and 390 and visit at 1440 and 390 (`work/r5-shots/live-r3-*`):
- 0 console errors, 0 failed requests, 0 page errors, 0 HTTP 400+ at all five widths; both fonts loaded; all six images decoded.
- No sideways scroll: scrollWidth equals clientWidth at 1425, 1009, 753, 375 and 345.
- 0 text nodes under 16px and 0 links or controls under 44px at all five widths.
- Fix 1 live: the visit copy block holds only the Contact kicker, h2 "Call to ask for a quote.", Call button and Directions link; address and hours unchanged; no paragraph under the h2; copy block 198.2 / 177.7 / 166 / 255.4 / 255.4px tall and section 447.5 / 386.8 / 551.6 / 641 / 641px tall at 1440, 1024, 768, 390 and 360.
- Fix 2 live: at 360 and 390 the hero kicker breaks as "FLOORING AND" / "RENOVATIONS, WATERLOO" (two lines, 41.6px tall); the two-line break holds at 350, 355, 365, 440 and 450; at 455, 460, 480, 560, 768, 1024 and 1440 it is one line (20.8px tall).
- Image pixels against shown width, no image upscaled at DPR 1: 1440 loads hero-800 shown 574, travertine-1900 shown 1240, basement-700 shown 570, herringbone-700 shown 629, backsplash-700 shown 581, hex-700 shown 581; 1024 loads hero-800 shown 418, travertine-1100 shown 929, basement-700 shown 428, herringbone-700 shown 470, backsplash-700 shown 434, hex-480 shown 434; 768 loads hero-800 shown 692, travertine-700 shown 692, basement-700 shown 692, herringbone-700 shown 350, backsplash-700 shown 323, hex-480 shown 323; 390 loads hero-800 shown 339, travertine-700 shown 339, basement-700 shown 339, herringbone-700 shown 339, backsplash-700 shown 339, hex-480 shown 339; 360 loads hero-800 shown 309, travertine-700 shown 309, basement-700 shown 309, herringbone-700 shown 309, backsplash-700 shown 309, hex-480 shown 309.
- First screen 390x844: brand, top-bar tel link, kicker (two lines), h1 "Floors, tile and bathrooms.", lead, rating "5.0 from 33 Google reviews", Call button (y 403.3 to 459.3), See the work (y 409.3 to 453.3) and the hero photo top at y 489.3, all inside 844. First screen 360x844: brand, tel link, kicker (two lines), h1, lead, rating, Call button (y 397.3 to 453.3), See the work (y 465.3 to 509.3) and the hero photo top at y 539.3, all inside 844.
- Loaded transfer at DPR 1: 566,519 bytes (553 KB) at 1440, 403,783 bytes (394 KB) at 1024, 357,729 bytes (349 KB) at 768, 390 and 360 (HTML, both woff2 fonts and the six selected webp files). Under 1 MB at every width.
- No visual fault found in any live screenshot: kicker breaks cleanly with no orphan word, visit block clean with no gap, no overlap, no clipped heading, no broken image, no missing font.

### Fix pass 2026-12-31 (round 4)

One fault from Colin (his own check, not the panel) fixed: the basement floor photo (c05) was upscaled on phones at DPR 1. At 390 the browser picked a file that naturalWidth reported as 318x238 against 339x254 shown, and at 360 it reported 288x216 against 309x232 shown. The photo spans the full wrap width below 720px (100vw minus the 18px side padding on each side), but the `sizes` hint said `calc(100vw - 72px)`, so the browser under-counted the displayed width and the smallest export was 700w.

1. Exported two more widths from the same c05 source (3999x3000), same crop 3463x2598 at focus 50,55 (25 percent of area) and the same grade (strength 0.8, webp quality 78), with `tools/photo/photo.mjs`: 780x585 (22,898 bytes, sha256 `d150342866da5fc9c3ff8a6e3c7dd51851732937c3c2b07c158cfdaf1e02495c`) and 520x390 (11,864 bytes, sha256 `7b113992aecc4d6394ee3b79ee17dcf1138f5fe163c9adeb5f66dcdbc47c4ab5`). The existing 1400x1050 and 700x525 files regenerate byte for byte from the same command (sha256 `fcec9aec941abf828cc17ef75b76e8c73a78c9ea1c65bedb5500bfc19ebb3c41` and `58a54de45374edc5d00f0be82e7de52947bfe13d953f461072bfba5018923dd7`), so crop and grade are unchanged.
2. Basement srcset is now `520w, 700w, 780w, 1400w`; 700w stays for tablets and up. The `sizes` hint is now `(max-width: 720px) calc(100vw - 36px), (max-width: 899px) calc(100vw - 72px), 46vw`: below 720px it matches the photo width inside the side padding. No copy, layout, palette, fonts or other photo changed; page heights are unchanged.

Local QA round 4 2026-12-31 (chat preview host, 1440x900, 1024x768, 768x1024, 430x844, 390x844, 360x844):
- Basement floor photo, naturalWidth x naturalHeight against shown CSS width x height at DPR 1: 360 (520w file) 324x243 vs 309x231.75; 390 (520w) 354x265 vs 339x254.25; 430 (520w) 394x295 vs 379x284.25; 768 (700w) 696x522 vs 691.55x518.66; 1024 (520w) 471x353 vs 428.2x321.14; 1440 (700w) 662x496 vs 569.77x427.31. Natural width is at or above the shown width at every width.
- No sideways scroll at 360, 390, 430, 768, 1024 and 1440 (scrollWidth equals clientWidth at 345, 375, 415, 753, 1009 and 1425).
- 0 text nodes under 16px, 0 links or controls under 44px, all six images loaded and no image wider than its real file pixels at any of those widths.
- Page height unchanged: 5735 at 1440, 4417 at 1024, 5571 at 768, 5693 at 390, 5697 at 360.

### Live QA round 4 2026-12-31 (fix pass)

Page commit `37f273c22ab3fadefcc23cc5a15007fda2ad011c` (removed its own workflow; served HTML SHA-256 `44401316c9e80d3aae53105ebdc6217061b1188889649e1bc325899172c3544c` equals the local file). Checked at `https://colinfmalcolm-beep.github.io/demos/looks/wolfs-flooring/new/` in fresh browser contexts at DPR 1, viewports 360x844, 390x844, 430x844, 768x1024, 1024x768 and 1440x900; top and full-page screenshots viewed at 360, 390 and 430, plus the floor section at 390 and 430 (`work/r5-shots/live-r4-*`):
- 0 console errors, 0 failed requests, 0 page errors, 0 HTTP 400+ at all six widths; both fonts loaded; all six images decoded.
- Basement floor photo, naturalWidth x naturalHeight against shown CSS width x height at DPR 1: 360 (520w file) 324x243 vs 309x231.75; 390 (520w) 354x265 vs 339x254.25; 430 (520w) 394x295 vs 379x284.25; 768 (700w) 696x522 vs 691.55x518.66; 1024 (520w) 471x353 vs 428.2x321.14; 1440 (700w) 662x496 vs 569.77x427.31. Natural width is at or above the shown width at every width; the 700w file stays in use at 768 and 1440 and the 520w file at 360, 390, 430 and 1024, all at real pixels at or above the shown width.
- No sideways scroll: scrollWidth equals clientWidth at 345, 375, 415, 753, 1009 and 1425.
- 0 text nodes under 16px and 0 links or controls under 44px at all six widths.
- Image pixels against shown width, no image upscaled at DPR 1: 360, 390 and 430 load hero-800 shown 309 / 339 / 379, travertine-700 shown 309 / 339 / 379, basement-520 shown 309 / 339 / 379, herringbone-700 shown 309 / 339 / 379, backsplash-700 shown 309 / 339 / 379, hex-480 shown 309 / 339 / 379; 768 loads hero-800 shown 692, travertine-700 shown 692, basement-700 shown 692, herringbone-700 shown 350, backsplash-700 shown 323, hex-480 shown 323; 1024 loads hero-800 shown 418, travertine-1100 shown 929, basement-520 shown 428, herringbone-700 shown 470, backsplash-700 shown 434, hex-480 shown 434; 1440 loads hero-800 shown 574, travertine-1900 shown 1240, basement-700 shown 570, herringbone-700 shown 629, backsplash-700 shown 581, hex-700 shown 581.
- Loaded transfer at DPR 1: 350,543 bytes (342 KB) at 360, 390 and 430; 357,763 bytes (349 KB) at 768; 396,597 bytes (387 KB) at 1024; 566,553 bytes (553 KB) at 1440 (HTML, both woff2 fonts and the six selected webp files). Under 1 MB at every width.
- No visual fault found in any live screenshot: basement crop clean, no overlap, no clipped heading, no sideways scroll, no broken image, no missing font.
