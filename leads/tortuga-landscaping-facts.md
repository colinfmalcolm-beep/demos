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
| F16 | Photos | 6 uploads on the listing; 5 distinct images readable (A to E); 3 are work photos (A, B, C), 2 are logo files (D, E); 4 images used under `assets/img/` | Listing photo viewer, read 2027-01-01; see section 2 | hero (C), lawn section (A), snow section (B), visit logo plate (D) |
| F17 | Prices and offers | NOT FOUND | Listing has no prices or offers | not shown |
| F18 | Years in business, owner name, crew size, insurance, WSIB | NOT FOUND | Not on the listing, the dead site or the reviews | not shown |
| F19 | Holiday hours | "New Year's Day might affect these hours" | Listing notice on 2027-01-01 only | not shown (date-specific) |
| F20 | Logo | Green square with white "Tortuga LANDSCAPING" wordmark and turtle/leaf "g"; sampled green #104E0F | Listing photo D (8333x8333); see section 2 | visit logo plate, favicon T in #104E0F |

Traceable wording notes:
- "Landscaper in Guelph, Ontario" is F2 and F3.
- "Lawns mown. Snow cleared." and "Mowing in summer. Plowing in winter." rest on F7 and F8 (mowing photo A/C; plowing photo B and the name "snow removal" in reviews/topics).
- "Lawn mowing and snow removal from Woodlawn Road East in Guelph." is F7, F8 and F3.
- "Tortuga Landscaping is a landscaper on Woodlawn Road East in Guelph, Ontario. The shop cuts lawns and clears snow." is F1, F2, F3, F7 and F8.
- "Lawn mowing in Guelph. Tortuga Landscaping uses a ride-on mower and leaves a striped finish." rests on F7 and the two mowing photos (ride-on mower in A; striped lawn in C).
- "Snow removal in Guelph. Plowing and clearing after a snowfall." rests on F8, the plow photo B and the snowfall wording in reviews F9 and F10.
- "Open 24 hours, every day." is F6. No holiday hours are shown.
- "Call (519) 731-4118" is F4; "5.0 from 23 Google reviews" is F5.
- The website is dead (F13), so the page has no website, booking or email link. Phone, Google reviews and Directions are the only links.
- Not on the listing, so not claimed anywhere: prices, free estimates, mulch, sod, aeration, cleanups, design or build, salting, 24/7 emergency response, years in business, owner name, crew size, insurance, WSIB, email, booking, social links, service beyond Guelph. A cached search snippet once listed more services, but the site is dead and the snippet could not be opened, so none of it is used.

## 2. Photo record and scores

All photos are the company's own Google Maps listing uploads, downloaded at original size on 2027-01-01 from the listing photo grid. Raw copies are kept in `work/tortuga/raw2/A.jpg` to `E.jpg` (not committed). The listing says 6 photos; one upload is a duplicate, leaving five distinct images. The signed-out viewer exposed these five; no other distinct photo was visible.

| Photo | Original px, format | Shows | Score | Role |
|---|---|---|---|---|
| A | 4032x3024 PNG | Orange Toro ride-on mower on a cut field in rows, fence, trees and blue sky | 26/30: resolution 3, sharpness 3, light 3, composition 2, subject position 3, negative space 2, desktop crop 3, mobile crop 2, appeal 2, relevance 3 | Support: lawn mowing section |
| B | 1920x1080 JPEG | Red plow truck clearing snow on a residential street at dusk; green "Tortuga Landscaping" watermark bottom-left | 22/30: resolution 3, sharpness 2, light 2, composition 2, subject position 2, negative space 2, desktop crop 2, mobile crop 2, appeal 2, relevance 3 | Support: snow removal section |
| C | 4032x3024 PNG | Wide lawn mown in straight stripes, trees on both sides, house at the end, blue sky and clouds | 28/30: resolution 3, sharpness 3, light 3, composition 3, subject position 3, negative space 2, desktop crop 3, mobile crop 2, appeal 3, relevance 3; direction fit 4/5 (photo cover: natural room bottom-left for the light headline under a dark green scrim, crisp stripes at display size) | **Hero**: full-screen photo hero |
| D | 8333x8333 JPEG | Green square logo, white "Tortuga LANDSCAPING" wordmark with turtle/leaf "g"; green sampled #104E0F | Brand asset, not scored as work | Logo plate in the visit close; favicon colour source |
| E | 8333x8333 JPEG | White square logo with black wordmark | Brand asset, not scored as work | Unused (the green logo D is the stronger identity asset) |

- Rejected: none as a work photo. D and E are logos, not work; E is unused. Only three work photos exist, so no gallery of 3+ was built: each work photo is a single composed feature (C hero, A lawn, B snow).
- Hero: C, cropped from the full-resolution source at two art-directed frames. Desktop/tablet landscape frame 4032x2520 at left 0, top 160 (16:10; 83.3 percent of the source area kept; 16.7 percent removed). Phone portrait frame 1397x3024 at left 300, top 0 (the largest 390:844 window the 4:3 source allows; 34.6 percent of the source area kept). The phone frame is a deliberate art-directed hero crop forced by the full-viewport requirement; it keeps the curved striped lawn, the tree line, the house and the sky with clouds. The hero image is chosen with `<picture>` by aspect ratio (`max-aspect-ratio: 1/1` gets the portrait frame, landscape gets the wide frame), so the wide photo is never stretched into a tall box.
- Crop rule: A is cropped 3825x2550 at left 103, top 280 (3:2; 20.0 percent of area removed), keeping the whole mower, fence, trees and sky. B is cropped 1440x1080 at left 480, top 0 (4:3; 25.0 percent of area removed), which keeps the whole plow truck and removes the corner watermark. D is cropped 5900x2100 at left 1200, top 3100 to the wordmark plate (trimmed margins of a logo file, not a work photo).
- One grade for every work photo: same formula as `starters/photo-grade.mjs`, strength 0.8 (contrast, shadow lift, 4.4 percent warm blend, 4.8 percent saturation lift), applied by `work/tortuga/build-assets.mjs`; no per-photo tweak, no sharpening, no vignette. The logo is ungraded (identity asset) and keeps #104E0F.

| Use | Photo and crop | Outputs (px, bytes) | Shown CSS width at 1440 / 1200 / 1024 / 768 / 390 |
|---|---|---|---|
| Hero, landscape (AVIF first, WebP fallback) | C, 4032x2520 | AVIF: 2300x1438 (323,100), 1600x1000 (225,327), 1200x750 (125,609); WebP: 1600x1000 (244,872), 1200x750 (134,932) | Shown 1425 / 1185 / 1009 CSS at 1440 / 1200 / 1024 (landscape aspect, 100svh tall). Chosen at DPR 1: 1600w AVIF at 1440, 1200 and 1024; 1200w AVIF at 1000 to 1099; 2300w AVIF at 1920. Chosen at DPR 2: 2300w AVIF at 1440 (1.61x the shown 1425) |
| Hero, portrait | C, 1397x3024 | AVIF: 1100x2381 (302,719), 780x1688 (175,446); WebP: 780x1688 (217,918), 1100x2381 (334,744) | Shown 753 / 684 / 390 / 375 CSS at 768 / 699 / 390 / 375 (portrait aspect, the `max-aspect-ratio: 1/1` source). Chosen at DPR 1: 780w AVIF at 768, 699, 390 and 375; 1100w AVIF at 800 to 900. Chosen at DPR 2: 780w AVIF at 390 (780 real px = 2x390); 1100w at 800 |
| Lawn mowing section | A, 3825x2550 | 1000x667 (208,916), 700x467 (93,780) | Shown 657 / 625 / 522 / 673 / 335 CSS at 1440 / 1200 / 1024 / 768 / 390 (stacked full content width under 1000px). Chosen at DPR 1: 700w at 1440, 1200, 1024, 768 and 390 (700 real px against 657 shown at 1440); 1000w at 800 to 900 and 1000 to 1272. Chosen at DPR 2: 1000w at 1440 and 390 (1000 real px against 657 CSS at 1440; 700w, 2.0x, at 390) |
| Snow removal section | B, 1440x1080 | 1400x1050 (92,718), 1000x750 (56,872), 700x525 (33,090) | Shown 657 / 625 / 522 / 673 / 375 CSS at 1440 / 1200 / 1024 / 768 / 390 (bleeds to the screen edge at 699px and below). Chosen at DPR 1: 700w at 1440, 1200, 1024, 768, 390, 1000 to 1099 (shown 517 to 600) and 1280 and up; 1000w at 800 to 999. Chosen at DPR 2: 1400w at 1440; 1000w at 390 |
| Visit close logo plate | D, 5900x2100 | 900x320 (14,402), 560x199 (9,108) | 300 / 300 / 300 / 300 / 224; chosen at DPR 1: 560w; DPR 2: 900w |
| Open Graph and Twitter image | C, 4032x2117 at left 0, top 100 | `og.jpg` 1200x630 (143,586), JPEG quality 82, mozjpeg progressive | social cards only |

- Nothing is upscaled: every output width is at or below its crop width, and every chosen file at DPR 1 is wider than its shown box at 1440, 1200, 1024, 768, 390 and 375.
- Alt text: C "A wide lawn mown in straight stripes, with trees on both sides and a blue sky."; A "An orange ride-on mower on a freshly cut field, with a fence, trees and blue sky."; B "A red plow truck clearing snow on a residential street at dusk."; D "Tortuga Landscaping logo: a white wordmark with a turtle and leaf on a green square."
- File budgets: hero 1600w AVIF 225 KB (target under 250 KB); 2300w AVIF 323 KB (under the 350 KB hard cap, loaded only at DPR 2 on wide desktops); phone hero 780w AVIF 175 KB; other images 209 KB, 93 KB, 33 KB, 14 KB, 9 KB; og 144 KB. Loaded image weight at DPR 1: 353 KB at 1440, 1200 and 1024 (same four files), 304 KB at 768, 699, 390 and 375 (same four files); plus 53 KB of fonts and about 26 KB of HTML, uncompressed. At DPR 2: 1440 loads 639 KB of images (2300w hero, 1000w mower, 1400w snow, 900w logo); 390 loads 335 KB (780w phone, 700w mower, 1000w snow, 560w logo).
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

- One file, `looks/tortuga-landscaping/rebuild/index.html` (26 KB, inline CSS, no JavaScript), four self-hosted woff2 fonts, `assets/favicon.svg`, 17 image files (16 responsive page images plus the 1200x630 `og.jpg`, 143,586 bytes). The rebuild folder holds 25 files in all. Visible page copy about 282 words. Six sections plus footer: hero (photo cover), statement (white), lawn mowing (surface), snow removal (ink), reviews (white), visit close (surface), footer (ink).
- Static checks passed: no em or en dashes, no exclamation marks, no emoji in page copy (the Kyle Jacobs review stops before the thumbs-up emoji with "..."), no banned words outside the verbatim reviews, one `h1` and five `h2`, LocalBusiness JSON-LD parses, canonical, robots noindex, OG and Twitter tags with the 1200x630 `og.jpg`, only two border rules in the whole page.

### Local QA (Chromium in the preview browser, 2027-01-01)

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
- Independent critic pass: still open (see the self-check note above).
