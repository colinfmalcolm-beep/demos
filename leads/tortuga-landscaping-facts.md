# Tortuga Landscaping: facts, photo record, references, design lock and QA

Single-direction rebuild: `looks/tortuga-landscaping/rebuild/index.html`. Business picked 2026-12-31; rebuilt 2027-01-01. The old `look-1.html` to `look-5.html` and every shared file in `looks/tortuga-landscaping/assets/` were left untouched.

## 1. Facts ledger

Source of record: Google Maps listing for Tortuga Landscaping, read 2027-01-01 at
`https://www.google.com/maps/place/Tortuga+Landscaping/@43.58055,-80.2557329,17z/data=!3m1!4b1!4m6!3m5!1s0x651d815c0f26b561:0xc5b83576605c9a88!8m2!3d43.58055!4d-80.2557329!16s%2Fg%2F11mz2_2q1n`
(place ID `ChIJYbUmD1yBHWURiJpcYHY1uMU`). Viewed signed out in the browser in limited view: 3 reviews, the full hours table, phone, address, category, review topics and 6 photo uploads were visible (5 distinct images). The listed website `tortugalandscaping.ca` is dead (Jobber 404 page); no booking link, email or social profile was found.

Why this shop: the worst page in the 31 Dec retro audit (43/100: 2 sections, 127 words, no services or hours), a Guelph landscaper with a dead website, 5.0 from 23 Google reviews and three sharp own photos of real work (striped lawn, ride-on mower, snow plow). Not in the skip list (Paradise Barbershop, Sona's Beauty, OZ Floors, Wolfs Flooring, Happy ST Nails, JDR Home Finishes, Renocontracting, Brumar, Heritage Tile, KAM Drywall, WALLFX, Sunrise Brothers, The Patch, Miran, The Flooring Store, STEPX, Complete Elite, J&J Painting, White Wall, Royal City, York Custom, AM Building, Blueprint Painting, Jcc Plumbing, A & K Nails Spa).

| ID | Fact | Value | Source line | Where it appears |
|---|---|---|---|---|
| F1 | Name | Tortuga Landscaping | Listing title "Tortuga Landscaping - Google Maps"; the logo (photo D) reads the same | title, top bar, hero, statement, visit, footer |
| F2 | Category and town | Landscaper; Guelph, Ontario | Listing category "Landscaper"; address in Guelph, ON | title, meta description, hero kicker, statement, visit, footer |
| F3 | Address | Woodlawn Rd E, Guelph, ON N1E 0K4 | Listing address block: "Woodlawn Rd E, Guelph, ON N1E 0K4"; plus code HPJV+6P Guelph, Ontario | hero lead, statement, visit, footer, directions link, JSON-LD |
| F4 | Phone | (519) 731-4118 | Listing phone: "(519) 731-4118" (+1 519-731-4118) | top bar, hero button, lawn and snow links, visit display phone, footer |
| F5 | Rating | 5.0 from 23 Google reviews | Listing header: "5.0" and "23 Google reviews" (read 2027-01-01) | hero proof line only, meta description, JSON-LD aggregateRating |
| F6 | Hours | Open 24 hours, every day | Listing hours table: every day "Open 24 hours" (read 2027-01-01) | visit hours fact, footer summary, JSON-LD openingHoursSpecification |
| F7 | Service: lawn mowing | Lawn mowing | Listing category "Landscaper"; photo A (orange ride-on mower on a cut field); photo C (wide lawn in straight mown stripes) | hero h1 and lead, statement, lawn section, meta description |
| F8 | Service: snow removal | Snow removal; plowing | Listing review topics: "snow removal" (7 mentions), "driveway" (4); reviews F9 and F10 name snowfall clearing; photo B (red plow truck clearing snow) | hero h1 and lead, statement, snow section, meta description |
| F9 | Review 1 | Luca Pandolfi: "Service was reliable, don’t need to even contact them to come and clean after snowfall, they always come to clean. Very professional and highly recommend these guys. 10/10 service" | Listing review by Luca Pandolfi (2 reviews, 11 months ago), read 2027-01-01, shown in full | reviews, lead quote |
| F10 | Review 2 | Kyle Jacobs: "I have to leave for work in the mornings for work. I wake up earlier just to shovel so I can leave. It’s always been a struggle for me. Very professional, affordable pricing, just a reliable service. Last 2 months with them have been 10/10 service ..." | Listing review by Kyle Jacobs (1 review, 11 months ago), read 2027-01-01. The listing shows a thumbs-up emoji and an ellipsis after "service."; the page stops before the emoji with "..." so the page has no emoji. Words unchanged | reviews, side quote 1 |
| F11 | Review 3 | Josh A: "Very very reliable and great customer service. Would definitely recommend ." | Listing review by Josh A (4 reviews, 11 months ago), read 2027-01-01, shown in full as on the listing | reviews, side quote 2 |
| F12 | Review topics | snow removal (7), on time (5), driveway (4), driveway cleaning (2), affordable pricing (2) | Listing review topic row, read 2027-01-01 | context only, not shown as quotes; no service is claimed from "driveway cleaning" because the phrase is ambiguous |
| F13 | Website and booking | Website listed on Google is dead; no booking link, email or social profile found | `tortugalandscaping.ca` returns a Jobber 404 error page (checked 2027-01-01); not linked | not linked; phone, directions and the Google listing are the only routes |
| F14 | Service area | Guelph, Ontario | Listing address F3 and category F2; no wider area stated on the listing or its reviews | hero lead, statement, visit AREA fact, JSON-LD areaServed |
| F15 | Google listing and directions links | Maps place URL (above); directions `https://www.google.com/maps/dir/?api=1&destination=Tortuga%20Landscaping%2C%20Woodlawn%20Rd%20E%2C%20Guelph%2C%20ON%20N1E%200K4` | Built from F1, F3 and the listing place URL | reviews link, visit Directions link |
| F16 | Photos | 6 uploads on the listing; 5 distinct images readable (A to E); 3 are work photos (A, B, C), 2 are logo files (D, E); after the 2027-01-01 fix pass 4 images are used under `assets/img/` (A, C, D and the og crop of C) | Listing photo viewer, read 2027-01-01; see section 2 | hero (C), lawn section (A), visit logo plate (D); B not used (dropped in the 2027-01-01 fix pass) |
| F17 | Prices and offers | NOT FOUND | Listing has no prices or offers | not shown |
| F18 | Years in business, owner name, crew size, insurance, WSIB | NOT FOUND | Not on the listing, the dead site or the reviews | not shown |
| F19 | Holiday hours | "New Year's Day might affect these hours" | Listing notice on 2027-01-01 only | not shown (date-specific) |
| F20 | Logo | Green square with white "Tortuga LANDSCAPING" wordmark and turtle/leaf "g"; sampled green #104E0F | Listing photo D (8333x8333); see section 2 | visit logo plate, favicon T in #104E0F, and the page accent #104E0F (fix pass) |
| F21 | Free estimate or other offer | NOT FOUND | Listing has no prices and no offers (same sources as F17); the listed website is a dead Jobber 404 page | not shown; the close promises no estimate or price |

Traceable wording notes:
- "Landscaper in Guelph, Ontario" is F2 and F3.
- "Lawns mown. Snow cleared." and "Mowing in summer. Snow removal in winter." rest on F7 and F8 (mowing photos A/C; the service name "snow removal" in the listing and reviews). "Plowing" is no longer used as a service word on the page after the 2027-01-01 fix pass; see the note below.
- "Lawn mowing and snow removal from Woodlawn Road East in Guelph." is F7, F8 and F3.
- "Tortuga Landscaping is a landscaper on Woodlawn Road East in Guelph, Ontario. The shop cuts lawns and clears snow." is F1, F2, F3, F7 and F8.
- "Lawn mowing in Guelph. Tortuga Landscaping uses a ride-on mower and leaves a striped finish." rests on F7 and the two mowing photos (ride-on mower in A; striped lawn in C).
- "Snow removal in Guelph. Tortuga Landscaping clears snow after a snowfall." and the heading "Cleared" / "after snowfall." rest on F8 and the snowfall wording in reviews F9 ("come and clean after snowfall") and F10 ("always come to clean"). The earlier "Plowing" wording was removed in the 2027-01-01 fix pass: the listing names snow removal, not plowing, as the service, and the only plow photo (B) is unused on the page.
- "Open 24 hours, every day." is F6. No holiday hours are shown.
- "Book by phone." and "Call to book lawn mowing or snow removal in Guelph." rest on F4, F7, F8, F13 and F14: the phone is the only contact route on the listing, so a call is how a customer books mowing or snow removal in Guelph. "Book" makes no price claim.
- Free on-site estimate: NOT FOUND (F21). The listing shows no prices or offers, so the critic's requested free-estimate wording is not used; the close names only what the record backs: booking lawn mowing or snow removal in Guelph by phone. "No obligation" is not stated either.
- "Call (519) 731-4118" is F4; "5.0 from 23 Google reviews" is F5.
- The website is dead (F13), so the page has no website, booking or email link. Phone, Google reviews and Directions are the only links.
- Not on the listing, so not claimed anywhere: prices, free estimates, mulch, sod, aeration, cleanups, design or build, plowing as a separate service, salting, 24/7 emergency response, years in business, owner name, crew size, insurance, WSIB, email, booking, social links, service beyond Guelph. A cached search snippet once listed more services, but the site is dead and the snippet could not be opened, so none of it is used.

## 2. Photo record and scores

All photos are the company's own Google Maps listing uploads, downloaded at original size on 2027-01-01 from the listing photo grid. Raw copies are kept in `work/tortuga/raw2/A.jpg` to `E.jpg` (not committed). The listing says 6 photos; one upload is a duplicate, leaving five distinct images. The signed-out viewer exposed these five; no other distinct photo was visible.

| Photo | Original px, format | Shows | Score | Role |
|---|---|---|---|---|
| A | 4032x3024 PNG | Orange Toro ride-on mower on a cut field in rows, fence, trees and blue sky | 26/30: resolution 3, sharpness 3, light 3, composition 2, subject position 3, negative space 2, desktop crop 3, mobile crop 2, appeal 2, relevance 3 | Support: lawn mowing section |
| B | 1920x1080 JPEG | Red plow truck clearing snow on a residential street at dusk; green "Tortuga Landscaping" watermark bottom-left | 22/30: resolution 3, sharpness 2, light 2, composition 2, subject position 2, negative space 2, desktop crop 2, mobile crop 2, appeal 2, relevance 3 | Unused after the 2027-01-01 fix pass: dropped (T3; soft at shown size) |
| C | 4032x3024 PNG | Wide lawn mown in straight stripes, trees on both sides, house at the end, blue sky and clouds | 28/30: resolution 3, sharpness 3, light 3, composition 3, subject position 3, negative space 2, desktop crop 3, mobile crop 2, appeal 3, relevance 3; direction fit 4/5 (photo cover: natural room bottom-left for the light headline under a dark green scrim, crisp stripes at display size) | **Hero**: full-screen photo hero |
| D | 8333x8333 JPEG | Green square logo, white "Tortuga LANDSCAPING" wordmark with turtle/leaf "g"; green sampled #104E0F | Brand asset, not scored as work | Logo plate in the visit close; favicon colour source |
| E | 8333x8333 JPEG | White square logo with black wordmark | Brand asset, not scored as work | Unused (the green logo D is the stronger identity asset) |

- Rejected and dropped: B (plow truck) after the 2027-01-01 fix pass. At 1440 the served snow-plow-700.webp (700x525) filled a 657px box (1.065x, inside the 10 percent limit), and the source is soft: 1920x1080 JPEG, stats sharpness 1.5 against 9.3 for A and 5.5 for C. The only snow photo is B; a 20 to 30 percent recrop leaves at most about 1080 to 1152px of width, which cannot meet the rule at 1440 or on high-density screens without upscaling, and the other work photos are mowing shots already used (C hero, A lawn) that do not belong in the snow chapter. So B is unused and its three webp outputs were removed from the rebuild folder; the snow chapter is text-only on ink. D and E are logos, not work; E is unused. Only two work photos are used (C hero, A lawn), so no gallery was built.
- Hero: C, cropped from the full-resolution source at two art-directed frames. Desktop/tablet landscape frame 4032x2520 at left 0, top 160 (16:10; 83.3 percent of the source area kept; 16.7 percent removed). Phone portrait frame 1397x3024 at left 300, top 0 (the largest 390:844 window the 4:3 source allows; 34.6 percent of the source area kept). The phone frame is a deliberate art-directed hero crop forced by the full-viewport requirement; it keeps the curved striped lawn, the tree line, the house and the sky with clouds. The hero image is chosen with `<picture>` by aspect ratio (`max-aspect-ratio: 1/1` gets the portrait frame, landscape gets the wide frame), so the wide photo is never stretched into a tall box.
- Crop rule: A is cropped 3825x2550 at left 103, top 280 (3:2; 20.0 percent of area removed), keeping the whole mower, fence, trees and sky. D is cropped 5900x2100 at left 1200, top 3100 to the wordmark plate (trimmed margins of a logo file, not a work photo). B had a 1440x1080 crop at left 480, top 0 (4:3; 25.0 percent of area removed) that removed the corner watermark; it is no longer used on the page.
- One grade for every work photo: same formula as `starters/photo-grade.mjs`, strength 0.8 (contrast, shadow lift, 4.4 percent warm blend, 4.8 percent saturation lift), applied by `work/tortuga/build-assets.mjs`; no per-photo tweak, no sharpening, no vignette. The logo is ungraded (identity asset) and keeps #104E0F.

| Use | Photo and crop | Outputs (px, bytes) | Shown CSS width at 1440 / 1200 / 1024 / 768 / 390 |
|---|---|---|---|
| Hero, landscape (AVIF first, WebP fallback) | C, 4032x2520 | AVIF: 2300x1438 (323,100), 1600x1000 (225,327), 1200x750 (125,609); WebP: 1600x1000 (244,872), 1200x750 (134,932) | Shown 1425 / 1185 / 1009 CSS at 1440 / 1200 / 1024 (landscape aspect, 100svh tall). Chosen at DPR 1: 1600w AVIF at 1440, 1200 and 1024; 1200w AVIF at 1000 to 1099; 2300w AVIF at 1920. Chosen at DPR 2: 2300w AVIF at 1440 (1.61x the shown 1425) |
| Hero, portrait | C, 1397x3024 | AVIF: 1100x2381 (302,719), 780x1688 (175,446); WebP: 780x1688 (217,918), 1100x2381 (334,744) | Shown 753 / 684 / 390 / 375 CSS at 768 / 699 / 390 / 375 (portrait aspect, the `max-aspect-ratio: 1/1` source). Chosen at DPR 1: 780w AVIF at 768, 699, 390 and 375; 1100w AVIF at 800 to 900. Chosen at DPR 2: 780w AVIF at 390 (780 real px = 2x390); 1100w at 800 |
| Lawn mowing section | A, 3825x2550 | 1000x667 (208,916), 700x467 (93,780) | Shown 657 / 625 / 522 / 673 / 335 CSS at 1440 / 1200 / 1024 / 768 / 390 (stacked full content width under 1000px). Chosen at DPR 1: 700w at 1440, 1200, 1024, 768 and 390 (700 real px against 657 shown at 1440); 1000w at 800 to 900 and 1000 to 1272. Chosen at DPR 2: 1000w at 1440 and 390 (1000 real px against 657 CSS at 1440; 700w, 2.0x, at 390) |
| Snow removal section | B, 1440x1080 | Not used after the 2027-01-01 fix pass; the 1400/1000/700 webp outputs were removed from the rebuild folder | Not shown. The snow chapter is text-only on ink (see section 6) |
| Visit close logo plate | D, 5900x2100 | 900x320 (14,402), 560x199 (9,108) | 300 / 300 / 300 / 300 / 224; chosen at DPR 1: 560w; DPR 2: 900w |
| Open Graph and Twitter image | C, 4032x2117 at left 0, top 100 | `og.jpg` 1200x630 (143,586), JPEG quality 82, mozjpeg progressive | social cards only |

- Nothing is upscaled: every output width is at or below its crop width, and every remaining chosen file at DPR 1 is wider than its shown box at 1440, 1200, 1024, 768, 699, 390 and 375 (hero 1600px against 1425 / 1185 / 1009 CSS and phone hero 780px against 753 / 684 / 375 / 360 CSS; mower 700px against 657 / 625 / 522 / 673 / 644 / 335 / 320 CSS; logo 560px against 300 CSS and 224 CSS).
- Alt text: C "A wide lawn mown in straight stripes, with trees on both sides and a blue sky."; A "An orange ride-on mower on a freshly cut field, with a fence, trees and blue sky."; D "Tortuga Landscaping logo: a white wordmark with a turtle and leaf on a green square."
- File budgets: hero 1600w AVIF 225 KB (target under 250 KB); 2300w AVIF 323 KB (under the 350 KB hard cap, loaded only at DPR 2 on wide desktops); phone hero 780w AVIF 175 KB; mower 1000w 209 KB and 700w 94 KB; logo 900w 14 KB and 560w 9 KB; og 140 KB. Loaded image weight at DPR 1 after the fix pass: 321 KB at 1440, 1200 and 1024 (hero 1600w AVIF, mower 700w, logo 560w), 272 KB at 768, 699, 390 and 375 (hero phone 780w AVIF, mower 700w, logo 560w); plus 53 KB of fonts and about 27 KB of HTML, uncompressed. At DPR 2: 1440 loads 534 KB (2300w hero, 1000w mower, 900w logo); 390 loads 389 KB (780w phone, 1000w mower, 900w logo). No snow-plow file is requested at any density.
- Rebuild: every file was generated locally from the raw listing downloads by `work/tortuga/build-assets.mjs` (work script, not committed); crop boxes and width limits were asserted in the script.

## 3. References studied (opened 2027-01-01)

Viewport screenshots at 1440 and 390 saved in `docs/references/` as `tortuga-cedar-1440-2027-01-01.jpg`, `tortuga-cedar-390-2027-01-01.jpg`, `tortuga-gardenbuilders-1440-2027-01-01.jpg`, `tortuga-gardenbuilders-390-2027-01-01.jpg`, `tortuga-vertdure-1440-2027-01-01.jpg`, `tortuga-vertdure-390-2027-01-01.jpg`, `tortuga-3seasons-1440-2027-01-01.jpg`, `tortuga-3seasons-390-2027-01-01.jpg`, `tortuga-gclc-1440-2027-01-01.jpg`, `tortuga-gclc-390-2027-01-01.jpg`, `tortuga-northscape-1440-2027-01-01.jpg`, `tortuga-northscape-390-2027-01-01.jpg`.

#### Reference 1: Cedar Springs Landscapes (winner)

- URL: https://cedarsprings.net/
- Opened: 2027-01-01, browser at 1440x900 and 390x844, HTTP 200. Award: Awwwards Honorable Mention, 20 Nov 2025 (`https://www.awwwards.com/sites/cedar-springs-landscapes`). Ontario landscaping company (Oakville, Burlington, Ancaster and the GTA).
- Industry or fit: landscaper, same province and market as Tortuga; premium design and build, but its page structure carries a year-round property care offer.
- What the winner does: opens with a full-viewport project photo slider and a huge, light, lowercase two-line sentence low on the left ("get away every day"), logo top-left and a direct action top-right on a hairline; then a clean white page with one large intro statement ("live more of what you love"), featured work chapters with plain facts, a process chapter, property care, and a closing call to start the process.
- Layout and section order: full-viewport photo cover hero with top bar and lower-left display headline -> white statement section -> featured work chapters with plain facts -> process -> property care -> contact close.
- Typography: Epilogue 300 for the display headline (88px, line-height 90px on desktop; 40px, line-height 44px on mobile); Akzidenz-Grotesk Next Pro 400 for body and navigation, 16 to 24px.
- Photography: full-bleed real project photos and films, natural light, no stock.
- Colour: white #FFFFFF, near-black #212123, body #333333, light grey #D0D0D0, accent blue #1578F7.
- Navigation: one top line with the logo left, a single direct action and a menu; no sticky bar covering the photo.
- Motion: hero slider and marquee text (not copied).
- Button shape: rectangular with square corners (3 to 4px radius), accent blue #1578F7 fill, bold uppercase label; quiet text links with an arrow.
- **Taken (exact):** palette white #FFFFFF, ink #212123, body #333333, mist #D0D0D0, accent blue #1578F7; display face Epilogue 300 (h1 88px desktop / 40px phone becomes 96px / 46px on our shorter headline, line-height 0.98 to 1.0); one full-viewport edge-to-edge photo cover with the headline low-left and the direct action on the top line; section order hero -> statement -> one chapter per service -> proof -> phone-first close; rectangular square-cornered buttons (0px radius in our build; reference uses 3 to 4px), accent blue fill, bold label, one filled action per screen.
- **Not taken:** the slogan and all words, project photos and films, logo, Akdenz-Grotesk (commercial, not copied) and the Elementor code, the resort-pool positioning, the blue as a large text ground, the slider and marquee.
- Where it shows up: S1 hero, S2 statement, S3/S4 service chapters, S5 proof, S6 close, button shape throughout.
- Exact palette, fonts, hero composition, section order and button shape taken are also recorded in the page comment at the top of `looks/tortuga-landscaping/rebuild/index.html`.

#### Reference 2: The Garden Builders

- URL: https://gardenbuilders.co.uk/
- Opened: 2027-01-01, browser at 1440 and 390, HTTP 200. Award: Awwwards Nominee, 12 May 2025 (`https://www.awwwards.com/sites/the-garden-builders-2`). London garden design and build company.
- Layout and section order: full-bleed garden photo hero with a centred white serif headline, subline and two square buttons; garden category tiles; "Everything in One Place" service statement; awards and gallery; FAQ; free consultation close.
- Typography: Palatino serif headings, Josefin Sans navigation, Gill Sans body.
- Photography: lush garden photography; palm trees and pools, not Ontario.
- Colour: white #FFFFFF, plum #7F5962, olive #88884B, coral #D0563F.
- Navigation: white top bar with phone and a coral booking button.
- Button shape: square, 0px radius, flat fill or white outline.
- Principle to adapt on our page: confirm the square 0px button shape and the full-bleed real-work hero; keep one plain service statement directly under the hero.
- What NOT to take: the centred hero layout (we follow Cedar Springs' low-left), the serif, plum/coral palette, palm and pool photos, design-and-build claims, copy.
- Where it shows up: the 0px square button rule; the S2 statement position under the hero.

#### Reference 3: Vertdure

- URL: https://vertdure.com/en/
- Opened: 2027-01-01, browser at 1440 and 390, HTTP 200. Award: Awwwards Honorable Mention, 28 Jan 2026 (`https://www.awwwards.com/sites/vertdure`). Quebec lawn care company (fertilization, weed and insect control, aeration; 24 branches).
- Layout and section order: full-screen lawn and family photo hero with a giant statement low-left, promo ticker, bento grid of services, packages, tips, branch locator.
- Typography: Neue Montreal.
- Colour: green #56AF31, yellow #FFE900, near-black #1D1D1B, white.
- Button shape: pill (rejected for our square button rule).
- Principle to adapt on our page: a lawn-care specialist can lead with a full-viewport real lawn photo and plain service labels; green is the right colour family for the trade.
- What NOT to take: pill buttons, promo offers and tickers, paid Neue Montreal, bento cards, treatment plans not sold by Tortuga, the dog and lifestyle photography.
- Where it shows up: trade fit check for the green lawn hero; service naming.

#### Reference 4: 3 Seasons Landscaping

- URL: https://3seasons.ca/
- Opened: 2027-01-01, browser at 1440 and 390, HTTP 200. Winnipeg landscape company; site title "Winnipeg's Award-Winning Landscape Company".
- Layout and section order: full-bleed garden photo hero on a dark ground, left-aligned light display headline with one italic accent word; dark sections for "One team. One vision. One result.", services, process, selected work and reviews.
- Typography: Satoshi; dark #0E0E0C and #161614, light #E8E5DF, green accent.
- Button shape: pill (rejected).
- Principle to adapt on our page: a full-bleed landscape photo with a calm left-aligned statement, and one dark-ground chapter to change pace mid-page.
- What NOT to take: pill buttons, dark-luxe tone for a practical mowing and snow crew, italic accent words, copy, photos.
- Where it shows up: S4 dark ink ground and left-aligned statement rhythm.

#### Reference 5: Great Canadian Landscaping Company

- URL: https://gclc.ca/
- Opened: 2027-01-01, browser at 1440 and 390, HTTP 200. North Vancouver landscape company; page shows the 2026 CNLA Caterpillar Award for Residential Landscape Construction.
- Layout and section order: full-bleed dusk home and garden hero with a centred caps headline naming the towns served; round red quote buttons and award badges; service blocks; service area map; reviews; about.
- Typography: Plus Jakarta Sans and Times New Roman.
- Colour: white, red #C81E25, dark #1B1D27.
- Button shape: pill, 160px radius (rejected).
- Principle to adapt on our page: the trade's customer expects services, service area, proof and reviews stated plainly before the close.
- What NOT to take: pill buttons, badge row, centred hero, red, the long corporate page, copy, photos.
- Where it shows up: content completeness check (services, area, proof, visit).

#### Local competitor: Northscape Design & Maintenance

- URL: http://cleancutyardworks.ca/
- Opened: 2027-01-01, browser at 1440 and 390, HTTP 200. Guelph design, build and property maintenance company (expectations only; no facts or photos taken).
- Layout and section order: aerial photo of a striped Guelph lawn with a mower as the hero, left-aligned white headline and forest-green quote button; Design & Build and Property Maintenance panels; "Rooted in Guelph"; reviews; service area; quote form.
- Typography: Inter and Montserrat.
- Colour: forest greens #10251D, #1B4332 and #0B1A14; cream #F6F5EF.
- Button shape: 8px radius (near-square), 16px rounded cards.
- Principle to adapt on our page: what a Guelph homeowner already sees from the local leader (a mown lawn as the first image, Guelph named at once, year-round property care framing, reviews); our opening is a real phone number on the first screen and a single Call action.
- What NOT to take: the forest green and cream palette, rounded cards, Inter, quote form, design-build claims, photos.
- Where it shows up: trade expectations and hero subject choice only.

Checked and not used as references: Reed Hilderbrand (https://reedhilderbrand.com/, US landscape architecture, opened 2027-01-01; no homeowner service or action), SunWorks Landscape Partners (https://sunworkslp.com/, US commercial grounds care, opened 2027-01-01; B2B recruitment page), Green Works Contracting (https://greenworkscontracting.ca/, Ottawa landscaping and snow, opened 2027-01-01; Roboto and rounded 8px green buttons, not used as a design source). Islandscapes and Big Lawn Shark on One Page Love are archived/offline (pages checked 2027-01-01; direct links removed by One Page Love).

## 4. Design lock (written before any page code)

### Design strategy: Tortuga Landscaping (tortuga-landscaping)

- Trade and town: Landscaper; lawn mowing and snow removal; Woodlawn Road East, Guelph, Ontario.
- What the customer is really buying: a mown lawn in season and a cleared snowfall in winter, from a local crew that shows up without being chased.
- Customer type: practical homeowner in Guelph, considers the work and the phone call; seasonal urgency for snow, routine for mowing.
- Main conversion goal: phone call to (519) 731-4118.
- Existing brand evidence: real logo sticker (photo D): deep green #104E0F square, white rounded "Tortuga" wordmark with a turtle and leaf in the "g", spaced "LANDSCAPING"; photos show a green-striped lawn, an orange ride-on mower and a red plow truck with the green logo watermark.
- Photo supply: 1 hero candidate (C, 28/30, direction fit 4/5) plus 2 supports (A 26/30, B 22/30); no work gallery (only 3 work photos); no people, no place/shopfront, no detail shots.
- Strongest services and the proof for each: lawn mowing (striped lawn C, mower A) and snow removal (review topics, two snowfall reviews, plow truck B).
- Local competition leads with: aerial mown-lawn hero, "Rooted in Guelph", design-build and property maintenance, quote form (Northscape). Our opening: only the two services the listing proves, one phone number on the first screen, 5.0 from 23 Google reviews, no quote form, no invented claims.
- Personality (one line, from evidence): plain, local, seasonal work; a small crew proud of straight stripes and a truck that comes when it snows.
- Anti-goal: this page must not look like a luxury garden-design studio, a resort pool brochure, a forest-green-and-cream template with rounded cards, or a poster with no facts.
- Direction hypothesis: A editorial / photo-led with C service-led supporting.

### Design brief

- Primary direction: A editorial / photo-led, because the strongest asset is one sharp 4032px photo of the finished striped lawn and the brief calls for a full-screen photo hero; C supports because the shop sells two practical services, hours, phone and area.
- Supporting mode: C service-led.
- Core hero pattern: 1 Photo cover, full viewport (100svh with a minimum height), edge to edge, headline low-left, top bar with logo and direct call link.
- Service presentation: C image-led service pairs, one wide photo chapter per service (lawn left/text right on light grey; snow text left/photo right on ink), because both services have a real photo.
- Reviews presentation: lead quote plus two stacked side quotes in a margin column (B), because one review is clearly specific about snowfall and two support it.
- Closing presentation: C closing composition with the shop mark plus phone as display type, because identity and the call are the close.
- Ledger repeat check: clear. No new-system page in the last 10 rows uses A editorial led by a full-viewport photo cover, Epilogue display, or a photo + ink + surface palette with sky blue accent; Happy ST Nails used A editorial with a framed orchid photo and no full-bleed hero; no landscaping page exists in the new-system rows. Old Tortuga five-look set (row 71) used Archivo + IBM Plex Mono, type-led, and is superseded without touching its files.

### Type and colour

- Display face: **Epilogue 300** (latin woff2, 13,312 bytes) for h1, h2, lead quote, display phone; **Epilogue 600** (13,388 bytes) for the wordmark and footer wordmark. Taken from the winner Cedar Springs, whose display face is Epilogue 300 at 88px/90px linear. Not used by any new-system row.
- Body face: **Hanken Grotesk 400** (13,512 bytes) for body, leads and side quotes; **Hanken Grotesk 700** (13,884 bytes) for labels, navigation, buttons, byline names and quiet links. The winner's body face Akzidenz-Grotesk Next Pro is commercial and is not copied; Hanken Grotesk is the open grotesque substitute, recorded openly.
- Fallback stacks: `"Epilogue", "Helvetica Neue", Arial, sans-serif` and `"Hanken Grotesk", "Helvetica Neue", Arial, sans-serif`.
- Scale at 390 and 1440 (measured in QA): display h1 46px / 95px (clamp 46 to 96px; 40px under 360px), weight 300, line-height 0.98, tracking -0.025em; statement h2 34px / 66px; service h2 32px / 44px (shared clamp 32 to 44px so both chapters match); reviews h2 32px / 52px; visit h2 34px / 55px; lead quote 24px / 34px; side quotes 19px; lead 18px / 21px; body 18px / 19px; label 16px / 16px uppercase tracking 0.12em; button 19px / 19px weight 700; visit phone 36px / 75px; footer 16 to 17px. All h2 weight 300, line-height 1.05, tracking -0.02em.
- Headline test: "Lawns mown. Snow cleared." fits two lines at 390 and two lines at 1440. "Mowing in summer. Plowing in winter." fits two lines at 1440 and three balanced lines at 390.
- Palette (from the winner, exact where named): ground white `#FFFFFF`; surface `#F2F2F0` (a light tint of the reference grey `#D0D0D0` for alternating grounds); ink `#212123`; body `#333333`; mist `#D0D0D0`; muted `#5E5E62` (ink mixed toward ground); line `#D0D0D0`; accent blue `#1578F7`; on-accent white `#FFFFFF`. Logo green `#104E0F` is sampled from the real logo and appears only inside the logo image and the favicon, never as a page accent.
- Accent source: Cedar Springs accent blue `#1578F7` (buttons, focus ring, tick). Accent jobs: primary Call button, focus ring, and one 12px square tick before the statement kicker only. The hero kicker and the service labels are plain text without a tick. On the first screen the accent is only the Call button and focus ring. (Corrected during build: an earlier draft of this line said the hero and service labels also carried the tick; the page never did.)
- Contrast checks: ink on white 16.07:1; body #333333 on white 12.63:1; muted on white 6.45:1 and on surface 5.76:1; mist on ink 10.42:1; white on ink 16.07:1; white button label (19px, weight 700 = large text) on accent 4.15:1, above the 3:1 large-text and UI threshold, and axe checks it as large text. The accent is never used for small body text or as a ground for small text (blue on white is 4.15:1 with white and 3.87:1 with ink, both under 4.5 for small text). Display text over the hero photo sits on a dark-green scrim measured at the worst pixel in QA.
- Why this is not the default cream-and-serif or black-and-neon look: a clean white editorial page with a light grotesque display, one full-bleed lawn photo, a deep ink snow chapter, and a sky-blue action taken directly from the reference; no cream, no serif, no card grid.

### Page composition plan

- Direction / hero pattern: A editorial / photo-led with C supporting; hero pattern 1 Photo cover.
- First screen 1440: edge-to-edge photo C fills 100svh (min-height 640px; 620px at 699px and below); top bar over the photo with a 1px white hairline, wordmark left, four anchors centre and a bold call link right; lower-left block: kicker "Landscaper in Guelph, Ontario", H1 "Lawns mown. Snow cleared." at 95px on two lines, lead, "5.0 from 23 Google reviews", blue Call button 56px. Dark-green gradient scrim from the bottom, the left side and the top.
- First screen 390: portrait crop of C fills 100svh; top bar one row with wordmark left and "(519) 731-4118" 16px tel link right (nav hidden); lower-left stack: kicker, H1 at 46px on two lines, lead at 18px, proof line, blue Call button 56px, full width at 599px and below and auto width from 600 to 699px, all above the fold at 390x844, 375x667 and 390x664.
- Default pattern reasons: none used. No centred hero (B1), no service cards (B2), no testimonial boxes (B3), no numbered rows (B4), no icon rows (B5), no feature grid (B6), no alternating rows beyond two different service chapters (B7), no "why choose us" (B8), no repeated colour bands (B9), no bullet lists (B10), no about boilerplate (B11), no repeated heading-paragraph-button blocks (B12).

| # | Section and job | Facts | Composition name and how it is built | Presentation choice and reason | Relationship above | Transition out | Ground | Density |
|---|---|---|---|---|---|---|---|---|
| S1 | Hero: name, what, where, proof, call | F1, F2, F3, F4, F5 | Full-viewport photo cover (C), top bar over photo, lower-left white copy block, blue Call button | Trust signal A: one plain rating line in the hero | start | Photo to white ground; headline scale drops; statement follows | Photo C | Full-screen |
| S2 | Statement: who and where, two services | F1, F2, F3, F7, F8 | Oversized two-line light statement left in 8 columns; short paragraph and two underlined service anchors lower right; a square blue tick marks the kicker | About B: fact strip plus one sentence, because no owner story or portrait exists | White ground change from the photo; content under the hero idea | White to light grey ground; statement names the two chapters | White #FFFFFF | Half-screen, airy |
| S3 | Lawn mowing: service and proof | F4, F7 | Editorial photo split: photo A (3:2, 7 columns) left, label, h2, paragraph and call link right in 4 columns; stacks photo then text at 999px and below | Services C: image-led service chapter, because A proves mowing | Grey ground shift and a left photo after the white statement | Grey to ink ground; photo moves to the right; type inverts to light | Surface #F2F2F0 | Half-screen |
| S4 | Snow removal: service and proof | F4, F8 | Inverted dark split: text left in 4 columns on ink, photo B (4:3, 7 columns) right; on phones text first then photo bleeding edge to edge | Services C again, with reversed side, dark ground and 4:3 proportion so it is not a repeated row | Ink ground change and mirrored photo side | Ink to white ground; photo removed; quote type takes over | Ink #212123 | Half-screen |
| S5 | Reviews: proof from Google | F5, F9, F10, F11, F15 | Quote sheet: heading row with Google link right; lead quote (Luca) large in 7 columns; two shorter quotes stacked in 5 columns; no boxes, no rules | Reviews B: lead quote plus side quotes, because one review is specific and two support it | White ground change from ink; display quote scale replaces photo lead | White to light grey ground; heading and phone scale jump | White #FFFFFF | Compact half-screen |
| S6 | Visit close: call, hours, area, address | F1, F2, F3, F4, F5, F6, F14, F15, F20 | Closing composition with the real logo plate, h2, display phone at 76px and one line on the call left in 7 columns; labelled AREA, ADDRESS, HOURS facts with Directions right in 4 columns | Contact C and B: shop mark above the action, phone as display type | Light grey ground change; logo brings the brand colour back | Light grey to ink ground; hairline 2; footer summarises | Surface #F2F2F0 | Half-screen |
| Footer | Identity and summary | F1, F2, F3, F4, F6 | Four-column identity strip: wordmark and identity, address, tel link and hours summary, Back to top | Footer confirms identity and facts, not a repeated contact block | Ink ground change with a 1px hairline | end | Ink #212123 | Compact band |

- Rhythm strip: photo cover / photo; statement / white; photo-left split / surface; text-left, photo-right inverted split / ink; quote sheet / white; logo + phone display close / surface; identity strip / ink.
- Repetition check: consecutive repeats none; grounds used at most twice (white 2, surface 2, ink 2, photo 1); compositions all distinct; no composition used more than once.
- Narrative check: beginning (hero photo and rating, then the plain statement); middle (lawn chapter with mower, snow chapter on ink with plow, reviews from Google); end (visit close with logo, big phone, hours, area, address and directions, then identity footer).
- Mobile reflow per section: S1 portrait photo cover, top bar single row, copy low-left; S2 statement stacks heading then paragraph then links; S3 photo full width then text; S4 text then photo bleeding to the screen edges; S5 heading, Google link, lead quote, then side quotes stacked; S6 logo, heading, phone, call line, then AREA, ADDRESS, HOURS and Directions; footer single column.
- Hairlines: exactly two 1px rules on the page: the hairline under the hero top bar and the hairline above the footer. No other borders, rules or dividers; hours and fact rows are spaced, not ruled.
- Motion used: only the hero photo settle (scale 1.06 to 1 over 1200ms) and smooth anchor scroll, both inside `@media (prefers-reduced-motion: no-preference)`. No JavaScript, no preloader, no reveals, no sliders or tickers.
- Deliberately left out: gallery (only 3 work photos, each used once), prices, quote form, FAQ (no real questions sourced), "about" story (no owner facts), design-build or garden services, more service towns (not sourced), website and booking links (dead or missing), holiday hours notice (date-specific).

- Page rules: one `h1`; phone visible on the first screen as a 48px call link in the top bar and a 56px Call button; nav anchors hidden under 1100px and the two-column splits stack under 1000px (the page is five short sections); rating appears once (hero) and "23" is not repeated in the reviews link; reviews verbatim with names; every photo is a real `img` with width, height, srcset/picture, alt, hero eager with fetchpriority high, others lazy; one HTML file with inline CSS and relative lowercase asset paths; no dashes (em or en), no exclamation marks, no emoji, no banned filler words in page copy; favicon.svg local.

## 5. Build and QA record

### Build

- One file, `looks/tortuga-landscaping/rebuild/index.html` (27 KB, inline CSS, no JavaScript), four self-hosted woff2 fonts, `assets/favicon.svg`, 14 image files (13 responsive page images plus the 1200x630 `og.jpg`, 143,586 bytes). The rebuild folder holds 22 files in all after the 2027-01-01 fix pass removed the three snow-plow webp files (it held 25 at the first publish). Visible page copy about 280 words. Six sections plus footer: hero (photo cover), statement (white), lawn mowing (surface), snow removal (ink), reviews (white), visit close (surface), footer (ink).
- Static checks passed: no em or en dashes, no exclamation marks, no emoji in page copy (the Kyle Jacobs review stops before the thumbs-up emoji with "..."), no banned words outside the verbatim reviews, one `h1` and five `h2`, LocalBusiness JSON-LD parses, canonical, robots noindex, OG and Twitter tags with the 1200x630 `og.jpg`, only two border rules in the whole page.

### Local QA (Chromium in the preview browser, 2027-01-01; first build, post-fix numbers in section 6)

Final run after all fixes at 1440x900, 1200x800, 1024x768, 768x1024, 699x900, 390x844 and 375x667, plus a 390x664 first-screen check and a width sweep from 320 to 1920. Screenshots saved in `work/tortuga/qa/final-{width}-top.jpg` and `final-{width}-full.jpg` (not committed); metrics in `work/tortuga/qa/final-qa.json`.

| Check | Result |
|---|---|
| Sideways scroll | None at any width. `scrollWidth` equals `clientWidth` at 1440 (1425), 1200 (1185), 1024 (1009), 768 (753), 699 (684), 390 (375), 375 (360), and at every sweep width from 320 to 1920 |
| Text under 16px | 0 elements at all widths |
| Tap targets under 44px | 0 at all widths from 320 to 1920 (nav links including "Visit" are 44px wide or more; the display phone link is 56px tall) |
| Single-word last lines | 0 at all widths from 360 to 1920, and 0 at 320 after the below-360px h1 rule. Line breaks fixed in S4 (`Plowing` / `after snowfall.`) and S6 (`Call Tortuga.`) |
| Console, page, network errors | 0 console errors, 0 page errors, 0 failed requests or 4xx/5xx responses at all 7 widths |
| Fonts and images | 4 fonts loaded; every image decoded at every width |
| Headings and hairlines | One `h1`; exactly 2 bordered elements: the top bar bottom border (1px, rgba white .35) and the footer top border (1px, rgba white .20) |
| Images wider than their file | None at DPR 1: 1600w hero file against 1425 / 1185 / 1009 shown; 780w phone file against 753 / 684 / 390 / 375; 700w mower and snow files against 656.7 / 624.6 / 521.9 / 673 / 375 shown; 560w logo against 300 / 224. At DPR 2 emulation: 1440 loads 2300w hero (1.61x), 1000w mower (1.52x), 1400w snow (2.13x), 900w logo (3x); 390 loads 780w phone (2.0x), 700w mower (2.0x), 1000w snow (2.56x), 560w logo (2.5x) |
| axe-core | 0 violations at 1440 and 390 (33 passes; incomplete items only for text over the photo, checked by pixel measurement below) |
| Reduced motion | With `prefers-reduced-motion: reduce`: `scroll-behavior: auto`, hero animation `none`, no transform. Default: smooth scroll and the 1200ms hero settle |
| First screen, phone | Top bar call link and the Call button above the fold at 390x844, 375x667 and 390x664. At 390x664: top bar 0 to 64, h1 362 to 452, lead 468 to 522, proof 534 to 558, Call button 578 to 634 (30px above the fold). At 375x667: button 581 to 637 |
| First screen, desktop | Hero fills the viewport: 900 at 1440, 800 at 1200, 768 at 1024, 1024 at 768. Call button bottom: 844 of 900 at 1440; 744 of 800 at 1200; 712 of 768 at 1024; 968 of 1024 at 768 |
| Hero text contrast | Measured on text-hidden hero screenshots under the actual glyph boxes (minimum, 1440 / 768 / 390): kicker 10.74 / 8.48 / 6.98; h1 5.80 / 10.02 / 7.67; lead 13.38 / 12.29 / 10.40; proof 16.87 / 15.80 / 13.23; wordmark 17.54 / 17.05 / 16.59; top phone 7.73 / 13.99 / 14.41. All small text above 4.5:1, large display text above 3:1. The scrim was strengthened after the first pass (kicker minimum 2.22 became 10.74 at 1440) |
| Button contrast | White bold 19px label on `#1578F7` = 4.15:1, above the 3:1 large-text threshold (19px bold counts as large text); axe passes it. Button hover `#0F66D8` is darker |
| Metadata | Title 55 characters, description 153 characters, canonical live URL, robots noindex nofollow, OG and Twitter title, description, image 1200x630, image alt, twitter:card summary_large_image; JSON-LD LocalBusiness with telephone, address, areaServed Guelph, opening hours 00:00 to 23:59 every day, aggregateRating 5.0 from 23, hasMap |
| 320px sweep | h1 40px, "Lawns mown." / "Snow cleared." two lines, no orphan, button ends 670 of 700 |

### Changes from the section 4 lock made during QA

- Split breakpoint moved from 900px to 1000px: at 900 to 999px the 12-column splits squeezed the copy column to about 240 to 275px, so all splits stack below 1000px and the footer switches to two columns there too. Nav stays hidden below 1100px as locked.
- Lawn and snow section headings share `clamp(32px, 3.1vw, 44px)` so both service chapters match; at 1440 both are 44px.
- Snow heading set as `Plowing` / `after snowfall.` with an explicit break so no width produces a one-word last line. Visit heading shortened from "Call Tortuga Landscaping." to "Call Tortuga." for the same reason.
- Display phone link made 56px tall (it measured 41.5px at 1024 to 768 on the first run).
- Call button is full width only at 599px and below; at 600 to 699px it is the normal 231px wide button.
- Hero scrim strengthened (bottom, left and top gradients) after the first contrast measurement.
- Under 360px the h1 is 40px so the 320px screen keeps two clean lines.
- Service image `sizes` hints updated for the 999px stack so no image is picked smaller than its shown box at 900 to 999px.

### Self-check against 08-critic-rubric.md (builder check, not an independent critic score)

- Critical-failure list: no fabricated facts (every line traced in section 1); all photos are the shop's own listing uploads, graded once, none upscaled; phone links `tel:+15197314118` check out on every Call link, directions and Google reviews links point to the real listing; no body text under 16px, body contrast above 12:1, hero contrast measured; hero subject (striped lawn, trees, house) is not cut at the key breakpoints; no content gated behind JavaScript and motion stops under reduced motion; no gallery (only 3 work photos, each used once); keyboard focus visible (3px outline, white on dark grounds), phone and links are native anchors; SEO record matches the ledger. No critical failure found.
- Whole-page rule: sections run photo / white / surface / ink / white / surface / ink; no composition repeats; no default pattern is used without a reason (the plan names the reason for each section); the lower half (reviews sheet with verbatim Google quotes, logo and phone close, identity footer) carries real facts, not a repeated contact block.
- Independent critic pass: not run in this session. The builder's own score is not valid under the rubric; a fresh critic pass is the next step before this page is shown as final.

### Publish record

- Pushed with a one-shot GitHub Actions workflow: `.github/workflows/tortuga-landscaping-rebuild.yml` was committed to main (`fdc5935`); the run downloaded the payload (4 parts from envs.sh, each sha256 checked, concatenated and checked against the archive hash), verified the 42-file manifest (40 payload files plus 2 base copies for the merges), extracted it, 3-way merged `docs/system/ledger.md` and `docs/references-index.md` against main, copied the page, facts and 12 reference screenshots, removed the workflow file from main, committed and pushed.
- Publish commit: `e0cd99abb897b9701b1e1f58abde565313b5084b` (parent `20c82a7`). The commit adds the rebuild folder (25 files), the facts record, the 12 reference screenshots, the ledger row and the references-index block, and deletes the workflow file: 41 files changed. No other path changed; `look-1.html` to `look-5.html` and the shared assets are untouched. `git ls-tree` confirms no Tortuga workflow remains on main.
- Live URL: `https://colinfmalcolm-beep.github.io/demos/looks/tortuga-landscaping/rebuild/` (HTTP 200 with a cache buster once Pages finished deploying, about 40 seconds after the push; `look-1.html` still returns 200).
- Live QA (same day, live URL with a cache buster, Chromium preview browser): 1440x900, 1200x800, 1024x768, 768x1024, 699x900, 390x844 and 375x667, plus the 390x664 first screen. No sideways scroll (scrollWidth = clientWidth at every width), 0 text under 16px, 0 taps under 44px, 0 single-word last lines, 0 images shown wider than their file, 4 fonts loaded, all images decoded, 0 console or page errors, 0 failed requests or 4xx/5xx responses. Exactly 2 bordered elements. One h1, five h2. axe-core 0 violations at 1440 and 390 (33 passes). Live metadata: canonical live URL, robots noindex nofollow, OG and Twitter image the live `assets/img/og.jpg`, twitter:card summary_large_image, LocalBusiness JSON-LD parses. First screen Call button bottom: 844 of 900 at 1440, 744 of 800 at 1200, 712 of 768 at 1024, 968 of 1024 at 768, 814 of 844 at 390, 634 of 664 at 390x664, 637 of 667 at 375. Live screenshots saved in `work/tortuga/qa/live-{width}-top.jpg` and `live-{width}-full.jpg` (not committed); metrics in `work/tortuga/qa/live-qa.json`. Viewed at all seven widths.
- Live files loaded (DPR 1): 1440 hero `hero-lawn-1600.avif` (1425 shown); 390 hero `hero-lawn-phone-780.avif` (375 shown); mower `lawn-mower-700.webp`, snow `snow-plow-700.webp`, logo `logo-560.webp` at every listed width. At 1024 and 1200 the browser also fetched `hero-lawn-1200.avif` during load before settling on the 1600w file; a harmless duplicate request, no layout effect.
- Independent critic pass: run after the first publish; scored 90/100 against the 95 gate. The fix pass is recorded in section 6.

## 6. Fix pass 2027-01-01 (independent critic 90/100, 95 gate)

An independent critic scored the published rebuild 90/100 against the 95 gate. The fix pass changed only the listed items and kept the Cedar Springs transplant: same layout, same section order, same Epilogue 300 and Hanken Grotesk pairing, same hero.

### What changed

- **T1 colour.** The one accent is now the shop's own brand green `#104E0F`, sampled from the logo (photo D); the reference blue `#1578F7` is removed from the CSS and from every element. Jobs: the Call button fill (white 19px bold label on `#104E0F`, 9.91:1; hover is the 20 percent white tint `#2E7D2C`, white label 5.14:1), the display phone link in the close (green on surface `#F2F2F0`, 8.84:1), the two quiet call links (green on surface 8.84:1 in the lawn chapter; the 50 percent white tint `#88A787` on ink `#212123`, 6.07:1, in the snow chapter), the focus ring on light grounds (green; focus ring stays white on the hero, snow and footer dark grounds because green fails there), and one recurring mark: a 12px square tick before the kicker of the statement, lawn and snow sections (green on white 9.91:1 and on surface 8.84:1; the `#88A787` tint on ink 6.07:1). No second accent was added; both tints are mixes of `#104E0F` with white. The top bar phone link and the footer phone link stay white: they sit on the dark hero photo and the ink footer, where green cannot reach 4.5:1 (the 50 percent tint measures under 3:1 on the hero scrim).
- **T2 close.** The facts record does not support a free on-site estimate: F17 and F21 show no prices and no offers on the listing, and the listed website is a dead 404. The close is rewritten to the strongest true version: heading "Book by phone." and line "Call to book lawn mowing or snow removal in Guelph." It names the one thing the call books (lawn mowing or snow removal in Guelph, booked by phone, the only contact route on the listing: F4, F7, F8, F13, F14). It makes no price, free-estimate or "no obligation" claim. One short headline, one short line, no dashes, no banned words.
- **T3 plow photo.** Real pixel check at 1440: the served `snow-plow-700.webp` (700x525) filled the 657px box, 1.065x, inside the 10 percent limit, and the source is soft (B: 1920x1080 JPEG, stats sharpness 1.5, against 9.3 for A and 5.5 for C; already cropped 25 percent in area to remove the corner watermark). A further 20 to 30 percent recrop leaves at most about 1080 to 1152px of width, which cannot reach the rule at 1440 or on high-density screens without upscaling; the listing has no other snow photo, and the other work shots are mowing photos already used (C hero, A lawn) that would misstate the snow chapter. Neither option worked, so B was dropped: the three webp outputs were removed from the rebuild folder, the snow chapter is text-only on ink (copy spans 7 columns, 472px tall at 1440), and the layout breathes.
- **Copy audit.** Only lawn mowing and snow removal are evidenced. All "Plowing" wording was cut and reworded: statement h2 now reads "Mowing in summer. Snow removal in winter."; snow h2 reads "Cleared" / "after snowfall."; snow paragraph reads "Snow removal in Guelph. Tortuga Landscaping clears snow after a snowfall." All three rest on F8 and the snowfall reviews F9 and F10. "Landscaper" stays as the listing category (F2); "ride-on mower" and "striped finish" stay, backed by photos A and C. No other work type appears on the page. New close wording is traced in section 1 (F21 added).
- Kept: Cedar Springs layout, section order hero, statement, one chapter per service, proof, phone-first close; Epilogue 300 and Hanken Grotesk 400/700; same hero photo C with its two crops, same scrim, same 1200ms settle and reduced-motion rule; one page, no JavaScript, two hairlines, square buttons, noindex, canonical, OG/Twitter, LocalBusiness JSON-LD.

### Local QA after the fix pass (Chromium in the preview browser, 2027-01-01)

At 1440x900, 1200x800, 1024x768, 768x1024, 699x900, 390x844 and 375x667, plus 390x664 and a 54-width sweep from 320 to 1920. Screenshots saved in `work/tortuga/qa/fix-local-{width}-top.jpg` and `fix-local-{width}-full.jpg` (not committed); metrics in `work/tortuga/qa/fix-local-qa.json` and `fix-local-extra.json` (not committed).

| Check | Result |
|---|---|
| Sideways scroll | None: `scrollWidth` equals `clientWidth` at 1440 (1425), 1200 (1185), 1024 (1009), 768 (753), 699 (684), 390 (375), 375 (360), 390x664 (375), and at all 54 sweep widths from 320 to 1920 |
| Text under 16px | 0 elements at all widths and in the sweep |
| Tap targets under 44px | 0 at all widths and in the sweep |
| Single-word last lines | 0 at all widths and in the sweep. The snow heading uses an explicit break ("Cleared" / "after snowfall.") after the first test run caught "snowfall." alone at 390 and 375 |
| Console, page, network errors | 0 console errors, 0 page errors, 0 failed requests or 4xx/5xx responses at all 7 widths. Loaded at 1440 DPR 1: page, 4 fonts, `hero-lawn-1600.avif`, `lawn-mower-700.webp`, `logo-560.webp`, all 200 |
| Fonts and images | 4 fonts loaded; every image complete at every width; no snow-plow file requested |
| Headings and hairlines | One `h1`; five `h2`; exactly 2 bordered elements (hero top bar bottom border, footer top border) |
| Images wider than their file | None at DPR 1. File px against shown CSS px: 1440 hero 1600/1425 (1.12x), mower 700/657 (1.07x), logo 560/300 (1.87x); 1200 hero 1600/1185 (1.35x), mower 700/625 (1.12x); 1024 hero 1600/1009 (1.59x), mower 700/522 (1.34x); 768 hero phone 780/753 (1.04x), mower 700/673 (1.04x); 699 hero phone 780/684 (1.14x), mower 700/644 (1.09x), logo 560/224 (2.5x); 390 hero phone 780/375 (2.08x), mower 700/335 (2.09x); 375 hero phone 780/360 (2.17x), mower 700/320 (2.19x). At DPR 2 the browser loads hero-lawn-2300.avif, lawn-mower-1000.webp and logo-900.webp at 1440 (546 KB) and hero-lawn-phone-780.avif, lawn-mower-1000.webp and logo-900.webp at 390 (399 KB) |
| axe-core | 0 violations at 1440 and 390 (WCAG 2.0/2.1 A and AA tags, 18 passes). Incomplete: color-contrast for text in the hero only (photo ground), checked by computed colour and earlier pixel measurement |
| Accent contrast | White button label on `#104E0F` 9.91:1 (hover `#2E7D2C` 5.14:1); display phone `#104E0F` on `#F2F2F0` 8.84:1; lawn call link 8.84:1; snow call link `#88A787` on `#212123` 6.07:1; kicker ticks: statement 9.91:1, lawn 8.84:1, snow 6.07:1. Every green pairing is above 4.5:1; no second accent |
| Reduced motion | With `prefers-reduced-motion: reduce`: `scroll-behavior: auto`, hero animation `none`, no transform |
| First screen, phone | Top bar call link and the Call button above the fold at 390x844, 375x667 and 390x664. At 390x664: top bar 0 to 64, h1 362 to 452, lead 468 to 522, proof 534 to 558, Call button 578 to 634 (30px above the fold). At 375x667: button 581 to 637 |
| First screen, desktop | Hero fills the viewport: 900 at 1440, 800 at 1200, 768 at 1024, 1024 at 768, 900 at 699. Call button bottom: 844 of 900 at 1440; 744 of 800 at 1200; 712 of 768 at 1024; 968 of 1024 at 768; 870 of 900 at 699 |
| Static checks | Title, description, canonical live URL, robots noindex nofollow, theme-color `#104E0F`, OG and Twitter tags with the 1200x630 `og.jpg`, LocalBusiness JSON-LD parses; 0 dashes, 0 exclamation marks outside reviews, 0 emoji, 0 banned words; 280 words; no `snow-plow` reference; no `#1578F7` in page CSS |
| Page heights | 3906 at 1440, 3774 at 1200, 3766 at 1024, 4353 at 768, 4181 at 699, 4404 at 390, 4277 at 375 |

### Publish record (fix pass)

- Pushed with a one-shot GitHub Actions workflow: `.github/workflows/tortuga-landscaping-fix.yml` was committed to main (`a4bae410ebe40ab49d457c2906bf75cb82fc498e`, parent `e2ba059`); the run (id 53129347735) downloaded the payload and manifest from envs.sh, checked both sha256 hashes and the six-file manifest, copied `index.html` and the facts record, deleted the three snow-plow webp files, 3-way merged `docs/system/ledger.md` and `docs/references-index.md` against main, removed the workflow from main, committed and pushed.
- Fix publish commit: `8156553d9b47d9af6396fcf743a8ec91c63baf1b` (parent `a4bae410ebe40ab49d457c2906bf75cb82fc498e`), authored by github-actions[bot]: 8 files changed, 88 insertions, 91 deletions. It updates `looks/tortuga-landscaping/rebuild/index.html`, deletes the three snow-plow webp files, updates the facts record, the Tortuga ledger row and the Tortuga references-index block, and deletes the temporary workflow. No other path changed; `look-1.html` to `look-5.html` and the shared assets are untouched; `git ls-tree` confirms no Tortuga workflow and no snow-plow file remains on main. The rebuild folder now holds 22 files.
- Live URL: `https://colinfmalcolm-beep.github.io/demos/looks/tortuga-landscaping/rebuild/` (HTTP 200 with a cache buster once Pages deployed; live `index.html` sha256 `4b3ed4f9eaf595e94d042b4aed32ac5a95b2b333635ac4f1675e81d36c817e24` equals the local file; `assets/img/snow-plow-700.webp` returns 404; `look-1.html` and `look-5.html` still return 200).

### Live QA (fix pass)

- Checked on the live URL with cache busters in the Chromium preview browser, 2027-01-01, at 1440x900, 1200x800, 1024x768, 768x1024, 699x900, 390x844 and 375x667, plus 390x664 and a 54-width sweep from 320 to 1920. Screenshots viewed at all seven widths and 390x664, first screen and full page, saved in `work/tortuga/qa/fix-live-{width}-top.jpg` and `fix-live-{width}-full.jpg` (not committed); metrics in `work/tortuga/qa/fix-live-qa.json` and `fix-live-extra.json` (not committed).
- Sideways scroll: none (`scrollWidth` = `clientWidth` at 1440 1425, 1200 1185, 1024 1009, 768 753, 699 684, 390 375, 375 360, 390x664 375; sweep 0 failures). Text under 16px: 0. Taps under 44px: 0. Single-word last lines: 0 at all widths and in the sweep.
- Console errors: 0; page errors: 0; failed requests or 4xx/5xx: 0. Loaded assets at 1440 DPR 1: page, 4 fonts, `hero-lawn-1600.avif`, `lawn-mower-700.webp`, `logo-560.webp`, all HTTP 200; no snow-plow file requested. Four fonts loaded; all three images complete at every width. Exactly 2 bordered elements; one `h1`, five `h2`; only one script tag (`application/ld+json`), so no JavaScript.
- axe-core: 0 violations at 1440 and 390 (18 passes; incomplete only color-contrast for text over the hero photo). Accent contrast measured live: button label white on `#104E0F` 9.91:1; display phone 8.84:1; lawn call link 8.84:1; snow call link and tick `#88A787` on `#212123` 6.07:1; statement tick 9.91:1; lawn tick 8.84:1. All above 4.5:1.
- Images at DPR 1, file px against shown CSS px: 1440 hero 1600/1425, mower 700/657, logo 560/300; 1200 hero 1600/1185, mower 700/625; 1024 hero 1600/1009, mower 700/522; 768 hero phone 780/753, mower 700/673; 699 hero phone 780/684, mower 700/644, logo 560/224; 390 hero phone 780/375, mower 700/335; 375 hero phone 780/360, mower 700/320. No image is shown wider than its file. At DPR 2 the browser loads hero-lawn-2300.avif, lawn-mower-1000.webp and logo-900.webp at 1440, and hero-lawn-phone-780.avif, lawn-mower-1000.webp and logo-900.webp at 390.
- First screen phone: 390x664 top bar 0 to 64, h1 362 to 452, lead 468 to 522, proof 534 to 558, Call button 578 to 634 (30px above the fold); 375x667 Call button 581 to 637; 390x844 Call button 758 to 814. Desktop Call button bottom: 844 of 900 at 1440; 744 of 800 at 1200; 712 of 768 at 1024; 968 of 1024 at 768; 870 of 900 at 699. Page heights: 3906 at 1440, 3774 at 1200, 3766 at 1024, 4353 at 768, 4181 at 699, 4404 at 390, 4277 at 375.
- Reduced motion (`prefers-reduced-motion: reduce`): `scroll-behavior: auto`, hero animation `none`, transform `none`.
- Live metadata and copy: canonical live URL; robots noindex nofollow; theme-color `#104E0F`; OG and Twitter title, description, image the live 1200x630 `assets/img/og.jpg`, summary_large_image; LocalBusiness JSON-LD parses; 0 dashes, 0 exclamation marks outside reviews, 0 emoji, 0 banned words; 280 words. Close reads "Book by phone." and "Call to book lawn mowing or snow removal in Guelph."; statement reads "Mowing in summer. Snow removal in winter."; snow heading reads "Cleared" / "after snowfall."
- Independent critic pass: the 90/100 score that started this fix pass is recorded at the top of this section; a fresh critic score after the fix was not run in this session.


## 7. Second fix pass 2027-01-01 (critic band 88 to 93, 95 gate)

A second critic pass scored the five live rebuild pages in the 88 to 93 band against the 95 gate with no critical faults. This pass changes only items 1a to 1d for this page. Layout, section order, section rhythm, copy, facts, palette and the Hanken Grotesk body face are unchanged.

### What changed

- **1a logo plate in the top bar.** The top bar now shows the shop's own logo plate `assets/img/logo-560.webp` at its real size (560 CSS px on desktop, downscaling on narrow screens), with "Tortuga Landscaping" as alt text, in place of the text wordmark. Added `assets/img/logo-1200.webp` (1200x427, 18,584 bytes) to the header srcset so DPR 2 does not upscale the plate. The text wordmark remains only in the footer. The visit block keeps its existing logo plate. The top bar sits over the photo on its own dark gradient; the nav is hidden at 1249px and below so the plate and phone fit.
- **1b display face Sora.** Epilogue is removed (`epilogue-latin-300.woff2`, `epilogue-latin-600.woff2` and `OFL-Epilogue.txt` deleted). Sora variable (`sora-latin-var.woff2`, `OFL-Sora.txt`) is the display face at weights 600 and 700 only, no thin weight: h1, h2 and the visit phone at 700; the reviews lead quote and footer wordmark at 600. No banned face loads. Body stays Hanken Grotesk 400/700.
- **1c hero broken from the reference.** The full-height lawn photo stays, but the photo now sits above and a solid deep green band `#104E0F` in the lower part of the hero carries the white h1 and the phone. h1 white on green 9.91:1. The Call button is white with a `#104E0F` label (9.91:1; hover `#E9EDE6`) and stays above the fold at every width. Header and green band together fill the viewport (`100svh`).
- **1d DPR 2 source files.** Added `assets/img/hero-lawn-3000.avif` (414,301 bytes, AVIF q42 effort 5) and `assets/img/lawn-mower-1400.webp` (393,020 bytes, WebP q42) from the same crops and grade, and added both to the srcsets. At 1440 and 1200 DPR 2 the browser loads `hero-lawn-3000.avif` (1.05x / 1.27x) and `lawn-mower-1400.webp` (1.07x / 1.12x); nothing upscales at 1440 or 1200 at DPR 1 or DPR 2.

### Local QA after the second fix pass (Chromium in the preview browser, 2027-01-01)

At 1440x900, 1200x800, 1024x768, 768x1024, 699x900, 390x844 and 375x667. Screenshots saved in `work/five/shots/tortuga-{width}-top.jpg` and `-full.jpg` (not committed); metrics in `work/five/qa-tortuga-dpr1.json` and `work/five/qa-tortuga-dpr2.json` (not committed).

| Check | Result |
|---|---|
| Sideways scroll | None: scrollWidth = clientWidth at all 7 widths (1425, 1185, 1009, 753, 684, 375, 360) |
| Text under 16px / tap targets under 44px | 0 / 0 at all 7 widths |
| Call above the fold | Call button bottom 856/900 (1440), 756/800 (1200), 724/768 (1024), 980/1024 (768), 872/900 (699), 816/844 (390), 639/667 (375) |
| Fonts | Sora variable 600 to 700 and Hanken Grotesk 400/700 loaded at every width; no Epilogue, Inter, Roboto, Arial, DM Sans, Playfair, Fraunces, Cormorant or Instrument request |
| Top bar and band contrast | Worst pixel under the top bar glyphs: nav links 8.62:1 to 14.28:1 and phone 8.72:1 at 1440; phone 12.16:1 at 1024, 8.78:1 at 390, 7.78:1 at 375; h1 white on `#104E0F` 9.91:1 |
| axe-core | 0 violations at all 7 widths; incomplete: color-contrast only for text over the hero photo (5 nodes at 1440, 1 node elsewhere), covered by the worst-pixel pass above |
| Console, page, failed requests | 0 at all 7 widths |
| Images | No upscale at 1440, 1200, 1024, 390, 375 at DPR 1 or DPR 2. Header logo uses logo-560 at DPR 1 (560/560 = 1.00x) and logo-1200 at DPR 2 (1200/1120 = 1.07x). Limitation left open: `hero-lawn-phone-1100.avif` is 0.73x at 768 DPR 2 (needs 1506px, has 1100px) and 0.80x at 699 DPR 2 (needs 1368px); the portrait crop is 1397px wide, so 1100 is the largest variant from that crop |
| Page weight (fresh local transfer, bytes) | DPR 1: 409,306 at 1440; 309,588 at 1200 and 1024; 359,425 at 768, 699, 390 and 375. DPR 2: 921,498 at 1440 and 1200; 830,297 at 1024; 809,916 at 768; 804,622 at 699; 378,109 at 390 and 375. All under 1 MB |
| Not done | No fresh independent critic score after this pass; Lighthouse, a real phone and 200 percent zoom not run |

### Publish record (second fix pass)

- Publish commit: `25a6d15f49b37d6c826f41abeb76dfd14408c315` ("Fix Tortuga Landscaping rebuild: Sora 700 display, logo plate in top bar, green hero band, 2x hero images", github-actions[bot]; parent `6f10e33ad37f5b2445ac04e363745f5990a07185`, the temporary workflow `.github/workflows/five-fix-publish.yml`, removed in this commit). 12 files changed: `looks/tortuga-landscaping/rebuild/index.html`, added `hero-lawn-3000.avif`, `lawn-mower-1400.webp`, `logo-1200.webp`, `sora-latin-var.woff2`, `OFL-Sora.txt`; deleted `epilogue-latin-300.woff2`, `epilogue-latin-600.woff2`, `OFL-Epilogue.txt`; `leads/tortuga-landscaping-facts.md`; `docs/system/ledger.md`; deleted the workflow. No other path changed.
- Payload: `work/five/pub/payload.tar.gz`, 4,404,621 bytes, sha256 `8ff11daa00305e262c820d2688c764911becec9bac3f05e752858fd121a38d9a`; uploaded in 6 parts (750,000 x 5 + 654,621 bytes, envs.sh); manifest sha256 `0a746f1321b25d3d9827941a93268fe047aa2d0bc4806809ae2cdd39fe21f293`.
- Live URL: https://colinfmalcolm-beep.github.io/demos/looks/tortuga-landscaping/rebuild/. Live check 2027-01-01: live `index.html` HTTP 200, sha256 `2716b39edb064abf749374de358778a343d753d4c6448e0bffe3b75d5bca01d4`, equals the committed file; all 23 asset files on the commit return 200 with sha256 matching the commit (including the new Sora, logo-1200, hero-lawn-3000 and lawn-mower-1400 files); deleted Epilogue files return 404.
- Live browser QA (Playwright Chromium, fresh context per width, DPR 2, 2027-01-01) at 1440, 1200, 1024, 768, 699, 390, 375: page 200, 0 console errors, 0 failed requests, 0 4xx/5xx, all images loaded; Sora 600 to 700 and Hanken Grotesk 400/700 loaded; no sideways scroll; Call bottom 856/900, 756/800, 724/768, 980/1024, 872/900, 816/844, 639/667; live DPR 2 transfer 904,266 bytes at 1440 and 1200, 813,065 at 1024, 792,684 at 768, 787,390 at 699, 360,877 at 390 and 375; all under 1 MB.
- Not done: no fresh independent critic pass after this second fix pass.


## 8. Third fix pass 2027-01-01 (critic 90/100, 95 gate)

The third independent critic pass scored this page 90/100. This pass changes only the three items listed for Tortuga and changes no business fact. Layout, copy wording, palette, logo plate and Hanken Grotesk body stay.

### What changed

- **Display face Rokkitt.** Removed `sora-latin-var.woff2` and `OFL-Sora.txt`; added `rokkitt-latin-var.woff2` and `OFL-Rokkitt.txt`. Rokkitt variable at weights 600 and 700 only: h1, h2, lawn snow heading and visit phone at 700; review lead quote and footer wordmark at 600. No banned face loads. Rokkitt is not loaded by any other page under `looks/` or `exports/` (checked before commit).
- **Hero photo height.** `.hero-media` is 58 percent of the first screen at every tested width (522 of 900 at 1440, 464 of 800 at 1200, 445 of 768 at 1024, 594 of 1024 at 768, 522 of 900 at 699, 490 of 844 at 390, 387 of 667 at 375), with the solid `#104E0F` band below it carrying the h1, lead, proof, phone and Call button. The band text scale and margins were tightened to fit the remaining 42 percent: h1 clamp(40px,5.2vw,76px), band padding 20/22 and tighter lead, proof and Call gaps. The Call button stays above the fold at every width. No new photo and no wider crop. The known portrait-crop upscale at 768 DPR 2 (0.73x) and 699 DPR 2 (0.80x) stays, per the settled ruling; every other image at every width is at or above 1x.
- **Snow band cut and folded into lawn.** The separate 472px dark snow band is removed. Snow removal now sits inside the lawn section as a compact row (`#snow`): kicker with green tick, heading "Cleared after snowfall.", the same body line "Snow removal in Guelph. Tortuga Landscaping clears snow after a snowfall." and the same "Call about snow removal" link. No empty band is left. The statement link and top nav link to `#snow` still work and land on the folded row.

### Local QA after the third fix pass (Chromium, DPR 2, fresh context per width, 2027-01-01)

At 1440x900, 1200x800, 1024x768, 768x1024, 699x900, 390x844 and 375x667. Screenshots saved in `shots/fix2/tortuga-1440-full.png` and `shots/fix2/tortuga-390-full.png`.

| Width | scrollWidth = clientWidth | hero photo % | Call bottom / fold | small text / taps <44 | DPR 2 bytes | errors / failed / 4xx |
|---|---|---|---|---|---|---|
| 1440 | 1425 = 1425 | 58% (522) | 868 / 900 | 0 / 0 | 928,294 | 0 / 0 / 0 |
| 1200 | 1185 = 1185 | 58% (464) | 775 / 800 | 0 / 0 | 928,294 | 0 / 0 / 0 |
| 1024 | 1009 = 1009 | 58% (445) | 741 / 768 | 0 / 0 | 837,093 | 0 / 0 / 0 |
| 768 | 753 = 753 | 58% (594) | 931 / 1024 | 0 / 0 | 816,712 | 0 / 0 / 0 |
| 699 | 684 = 684 | 58% (522) | 844 / 900 | 0 / 0 | 811,418 | 0 / 0 / 0 |
| 390 | 375 = 375 | 58% (490) | 813 / 844 | 0 / 0 | 384,905 | 0 / 0 / 0 |
| 375 | 360 = 360 | 58% (387) | 662 / 667 | 0 / 0 | 384,905 | 0 / 0 / 0 |

- Fonts loaded: Rokkitt 600 to 700 and Hanken Grotesk 400/700 at every width; no Sora, Epilogue, Inter, Roboto, Arial, DM Sans, Playfair, Fraunces, Cormorant or Instrument request.
- Images: hero-lawn-3000 at 1440 DPR 2 (1.05x) and 1200 (1.27x), hero-lawn-2300 at 1024 (1.14x), lawn-mower-1400 at 1440 (1.07x), logo-1200 at 1440 (1.07x), all at or above 1x; only the ruled tablet portrait crop is below 1x (0.73x at 768, 0.80x at 699).
- Worst DPR 2 weight: 928,294 bytes at 1440 and 1200, under 1 MB. No fresh independent critic score after this pass.

### Publish record (third fix pass)

- Publish commit `fee940c1d7128cb7811971f28ffa9401f72ab020`. Live QA 2027-01-01 at 7 widths with cache buster on the live page: 0 console errors, 0 failed requests, 0 4xx, 0 sideways scroll, Rokkitt 600/700 and Hanken Grotesk 400/700 loaded, Call above the fold at every width, all images loaded. Live DPR 2 transfer weight (Chromium, fresh cache per width, includes headers): 908,474 bytes at 1440 and 1200, 817,273 at 1024, 796,892 at 768, 791,598 at 699, 365,085 at 390 and 375; worst 908,474 at 1440 and 1200, under 1 MB. Live screenshots: `shots/fix2/tortuga-1440-full.png`, `shots/fix2/tortuga-390-full.png`.

## 9. Fourth fix pass 2027-01-01 (critic 94/100, 95 gate)

The fourth independent critic pass scored this page 94/100 against the 95 gate. This pass changes only the two items listed for Tortuga and changes no business fact or copy wording. Palette, Rokkitt display, Hanken Grotesk body (the settled display-only no-shared-face rule allows body faces to repeat; Hanken Grotesk body is also used on Royal City), hero 58 percent split, tablet portrait-crop upscale and footer stay.

### What changed

- **Snow removal as its own service block.** The compact snow row is replaced by a solid brand-green `#104E0F` block under the lawn chapter inside the same `.lawn` section (`#snow`): kicker with white tick, Rokkitt heading "Cleared after snowfall." at the lawn heading scale, the same body line "Snow removal in Guelph. Tortuga Landscaping clears snow after a snowfall." and the same white "Call about snow removal" link in a two-column layout (heading left, copy and link right). Text is white on green (9.91:1). No photo is added (none is in the facts record and no stock or AI snow is used), no snow claim or scope is invented, and the block is 240px tall at 1440 (229 at 1200, 244 at 1024, 278 at 768 and 699, 342 at 390 and 375). The old `.lawn-snow` rules are removed.
- **Clean phone header.** At 699px and below the logo plate runs edge to edge across the top bar with no photo strip beside it (image 375px wide at 390 and 684px at 699, both at the full content width); the header padding is removed there and the phone link sits on its own row under the plate at the page gutter with a 48px tap height (335x48 at 390, 320x48 at 375). Top bar height is 186px at 390, 181px at 375 and 296px at 699. The hero photo stays at 58 percent of the first screen, the hero copy and Call button are unchanged, and the Call button stays above the fold at every width (bottom 813 of 844 at 390, 662 of 667 at 375). Above 699px the header is unchanged. No new photo, no wider crop.

### Local QA after the fourth fix pass (Chromium, DPR 2, fresh context per width, 2027-01-01)

At 1440x900, 1200x800, 1024x768, 768x1024, 699x900, 390x844 and 375x667.

| Width | scrollWidth = clientWidth | header phone bottom / fold | Call bottom / fold | snow block height | small text / taps <44 | DPR 2 bytes | errors / failed / 4xx |
|---|---|---|---|---|---|---|---|
| 1440 | 1425 = 1425 | 130 / 900 | 868 / 900 | 240 | 0 / 0 | 927,817 | 0 / 0 / 0 |
| 1200 | 1185 = 1185 | 130 / 800 | 775 / 800 | 229 | 0 / 0 | 927,817 | 0 / 0 / 0 |
| 1024 | 1009 = 1009 | 130 / 768 | 741 / 768 | 244 | 0 / 0 | 836,616 | 0 / 0 / 0 |
| 768 | 753 = 753 | 261 / 1024 | 931 / 1024 | 278 | 0 / 0 | 816,235 | 0 / 0 / 0 |
| 699 | 684 = 684 | 293 / 900 | 844 / 900 | 278 | 0 / 0 | 810,940 | 0 / 0 / 0 |
| 390 | 375 = 375 | 183 / 844 | 813 / 844 | 342 | 0 / 0 | 384,426 | 0 / 0 / 0 |
| 375 | 360 = 360 | 178 / 667 | 662 / 667 | 342 | 0 / 0 | 384,426 | 0 / 0 / 0 |

- Fonts loaded: Rokkitt 600/700 and Hanken Grotesk 400/700 at every width; no banned face request. Images all loaded; hero photo still 58 percent of the first screen at every width; the known tablet portrait-crop upscale at 768 and 699 DPR 2 is unchanged per the settled ruling. Worst DPR 2 weight: 927,817 bytes at 1440 and 1200, under 1 MB. No fresh independent critic score after this pass.

### Publish record (fourth fix pass)

- Publish commit `972bbe044807d10e2764e02d9c07de77f75296aa`. Live QA 2027-01-01 at 7 widths with cache buster on the live page: 0 console errors, 0 failed requests, 0 4xx, 0 sideways scroll, Rokkitt 600/700 and Hanken Grotesk 400/700 loaded, Call above the fold at every width (bottom 868/900, 775/800, 741/768, 931/1024, 844/900, 813/844, 662/667), header phone above the fold at every width (bottom 130/900, 130/800, 130/768, 261/1024, 293/900, 183/844, 178/667), snow block solid rgb(16,78,15) at 342px tall at 390 and 375 and 240px at 1440, logo plate at full content width at 390 (375px), 375 (360px) and 699 (684px) with no photo strip beside it, all images loaded. Live DPR 2 transfer weight (Chromium, fresh cache per width, includes headers): 908,691 bytes at 1440, 908,664 at 1200, 817,456 at 1024, 797,056 at 768, 791,753 at 699, 364,992 at 390, 365,037 at 375; worst 908,691 at 1440, under 1 MB.


## 10. Small fix pass 2027-01-01 (fifth critic pass T5 and T6 at 699)

The fifth independent critic pass scored the page 94/100 and found two new faults at 699px wide. This pass fixes only those two items and changes no copy, fact, photo, font or colour.

### What changed

- **T5 header logo file selection.** The header logo `srcset` now lists `logo-560.webp 560w, logo-900.webp 900w, logo-1200.webp 1200w`, and `sizes` now describes the displayed logo width at every width: `(min-width: 600px) and (max-width: 699px) 394px, (max-width: 699px) 100vw, 560px`. No new image file was added and no file is upscaled. Measured picks: DPR 1 selects `logo-560.webp` (560px) at every width (560/560 = 1.00x at 1440, 1200, 1024 and 768; 560/394 = 1.42x at 699; 560/375 = 1.49x at 390; 560/360 = 1.56x at 375). DPR 2 selects `logo-1200.webp` at 1440, 1200, 1024 and 768 (1200/560 = 2.14x) and `logo-900.webp` at 699 (900/394 = 2.28x), 390 (900/375 = 2.40x) and 375 (900/360 = 2.50x). Every selected file is at or above the displayed logo width at DPR 1 and DPR 2.
- **T6 shorter plate and header at 699px.** At 600 to 699px only, the top bar logo band is a full-width `#104F0E` band matching the logo ground (sampled from the logo files) and the logo image is 140px tall (about 394px wide) centred in it. At 699px the header height falls from 296px to 193px (band 140px plus the unchanged 48px phone row and 5px of margins and rule), and the phone link stays a 48px tap at 644x48. Heights at 390 (186px), 375 (181px), 768 (268px) and 1024 and up (212px) are unchanged. The hero 58 percent split and Call button are unchanged; the Call button stays above the fold at every width (bottom 844 of 900 at 699, 813 of 844 at 390, 662 of 667 at 375).

### Local QA after the small fix pass (Chromium, DPR 1 and DPR 2, fresh context per width, 2027-01-01)

At 1440x900, 1200x800, 1024x768, 768x1024, 699x900, 390x844 and 375x667.

| Width | header height | logo displayed width | DPR 1 file (ratio) | DPR 2 file (ratio) | sideways | Call bottom / fold | DPR 2 bytes | errors / failed / 4xx |
|---|---|---|---|---|---|---|---|---|
| 1440 | 212 | 560 | logo-560 (1.00x) | logo-1200 (2.14x) | no | 868 / 900 | 928,704 | 0 / 0 / 0 |
| 1200 | 212 | 560 | logo-560 (1.00x) | logo-1200 (2.14x) | no | 775 / 800 | 928,704 | 0 / 0 / 0 |
| 1024 | 212 | 560 | logo-560 (1.00x) | logo-1200 (2.14x) | no | 741 / 768 | 837,503 | 0 / 0 / 0 |
| 768 | 268 | 560 | logo-560 (1.00x) | logo-1200 (2.14x) | no | 931 / 1024 | 817,122 | 0 / 0 / 0 |
| 699 | 193 | 394 | logo-560 (1.42x) | logo-900 (2.28x) | no | 844 / 900 | 807,645 | 0 / 0 / 0 |
| 390 | 186 | 375 | logo-560 (1.49x) | logo-900 (2.40x) | no | 813 / 844 | 381,131 | 0 / 0 / 0 |
| 375 | 181 | 360 | logo-560 (1.56x) | logo-900 (2.50x) | no | 662 / 667 | 381,131 | 0 / 0 / 0 |

- Fonts loaded: Rokkitt 600/700 and Hanken Grotesk 400/700 at every width; all images loaded; 0 sideways scroll; 0 console errors, 0 failed requests, 0 4xx. Worst local DPR 2 weight: 928,704 bytes at 1440 and 1200, under 1 MB.

### Publish record (small fix pass)

- Publish commit `7e183027dd02a023403794c721432aa68e506ee3`. Live QA 2027-01-01 at 7 widths with cache buster on the live page: 0 console errors, 0 failed requests, 0 4xx, 0 sideways scroll, Rokkitt 600/700 and Hanken Grotesk 400/700 loaded, all images loaded, Call above the fold at every width (bottom 868/900, 775/800, 741/768, 931/1024, 844/900, 813/844, 662/667). Header heights: 212 at 1440, 1200 and 1024; 268 at 768; 193 at 699; 186 at 390; 181 at 375. Logo displayed width and selected file: 560px with logo-560 (1.00x) at DPR 1 or logo-1200 (2.14x) at DPR 2 at 1440, 1200, 1024 and 768; 394px inside the 684px band at 699 with logo-560 (1.42x) at DPR 1 or logo-900 (2.29x) at DPR 2; 375px at 390 with logo-560 (1.49x) or logo-900 (2.40x); 360px at 375 with logo-560 (1.56x) or logo-900 (2.50x). Live DPR 2 transfer weight (Chromium, fresh cache per width, includes headers): 908,873 bytes at 1440, 908,824 at 1200, 817,713 at 1024, 797,342 at 768, 787,886 at 699, 361,118 at 390, 361,143 at 375; worst 908,873 at 1440, under 1 MB.

