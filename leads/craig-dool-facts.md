# Craig Dool Property Maintenance: facts, photo sweep, references, design lock and QA

Rebuild page: `looks/craig-dool/rebuild/index.html`. The old five looks, `facts.md` and `styles.md` are untouched.
Research date: 2027-01-01. All listing facts were re-read today signed out on Google Maps (place URL
`https://www.google.com/maps/place/Craig+Dool+Property+Maintenance/@43.5466653,-80.2404958,17z/data=!3m1!4b1!4m6!3m5!1s0x882b85574bde89b5:0x682ab6780d5fa4c3!8m2!3d43.5466653!4d-80.2404958!16s%2Fg%2F1tgc0dp1`,
place ID `0x882b85574bde89b5:0x682ab6780d5fa4c3`, CID 7506012355703055555, hex place id `ChIJtYneS1eFK4gRw6RfDXi2Kmg`).
Fix pass 2027-01-01 (section 8, live version): palette and display face from the company truck, split hero, one shared work-row height rule, balanced reviews, snow row cut to the category name. Sections 3, 5 and 7 keep the first-build record with fix-pass notes.

## 1. Facts ledger

| ID | Fact | Value | Source (date) | Status | Where on page |
|---|---|---|---|---|---|
| F1 | Business name | Craig Dool Property Maintenance | Google Maps listing title and header (2027-01-01) | verified | title, top bar, hero eyebrow, footer, JSON-LD |
| F2 | Category | Contractor. Also listed as Demolition contractor, Excavating contractor, Fence contractor, Garbage dump, Retaining wall supplier, Snow removal service | Listing header "Contractor" (2027-01-01); "Also listed as" line in the Google Maps place data returned for the same place ID (2027-01-01; data as of 2026-11-05) | verified | hero eyebrow "Contractor", services, JSON-LD description |
| F3 | Address | 65 Duke St, Guelph, ON N1E 5L1, Canada | Listing address block (2027-01-01) | verified | visit, footer, directions link, JSON-LD |
| F4 | Phone | (519) 362-0609 | Listing phone block (2027-01-01), matches the old record | verified | top bar, hero button, visit display and button, footer, JSON-LD `+15193620609` |
| F5 | Rating and count | 4.8 from 26 Google reviews | Listing header "4.8 (26)" and reviews tab "26 reviews" (2027-01-01) | verified | hero proof line only; JSON-LD aggregateRating |
| F6 | Hours | Monday to Sunday, Open 24 hours | Listing hours block "Open 24 hours", and the place data lists each day as "Open 24 hours" (2027-01-01) | verified | visit hours row, footer summary, JSON-LD |
| F7 | Holiday note | Listing shows "New Year's Day might affect these hours" on 2027-01-01 | Listing hours block (2027-01-01) | verified but date-bound; not shown on the page | none |
| F8 | Coordinates and plus code | 43.5466653, -80.2404958; GQW5+MR Guelph, Ontario | Listing (2027-01-01) | verified | JSON-LD geo; plus code not shown |
| F9 | Homes and commercial properties | "We offer services such as excavation, building maintenance, and property improvements both commercially and residentially." | Business's own Facebook page `https://www.facebook.com/100054294979444` shown in search results (2027-01-01); the page itself returned HTTP 400 to the fetch, so this rests on the indexed page text | verified from indexed own-page text | hero lead, visit service area line, JSON-LD description |
| F10 | Excavation | Excavating contractor category; photo c05 shows a trench, an excavator and three workers | Listing categories (F2); listing photo c05 (2027-01-01); Facebook description (F9) | verified | services row 1, work photo? (c05 is hero only) |
| F11 | Grading and drainage | "Did tons of grading and drainage work" | Liverpool Renovation Google review, listing (2027-01-01) | verified | services rows 1 and 2, reviews |
| F12 | Fences | Fence contractor category; "built us a beautiful fence for a good price"; photo c02 shows a new cedar fence | Listing categories (F2); Liverpool Renovation review; listing photo c02 (2027-01-01) | verified | services row 3, work feature c02 |
| F13 | Concrete walkways and sidewalks, including stamped concrete | "Craig and crew completed a stamped concrete sidewalk for us last year"; "Craig and his team did an amazing job with our concrete walkways"; photo c04 shows a new concrete walkway | Michelle Tyldesley and Cathy F Google reviews; listing photo c04 (2027-01-01) | verified | services row 4, work feature c04 |
| F14 | Decks | Service tag "Services: General construction, Deck construction" on the Liverpool Renovation review; photo c03 shows a deck build | Old `looks/craig-dool/facts.md`, listing read 2026-12-30; today's limited view did not re-show the service tags; photo c03 fetched today (2027-01-01) | carried from the 2026-12-30 listing read; re-confirm with owner | services row 5, work feature c03 |
| F15 | Retaining walls | "along with a stone retaining wall"; Retaining wall supplier category | Tiffany F Google review and listing categories (F2), read 2027-01-01 | verified | services row 6 |
| F16 | Snow removal | Snow removal service category | Listing categories (F2), read 2027-01-01 | category only; scope (residential, commercial, contracts, season) NOT FOUND; page copy cut to the category name in the 2027-01-01 fix pass (C4) | services row 7 "Snow removal." |
| F17 | Demolition | Demolition contractor category | Listing categories (F2), read 2027-01-01 | category only; not shown as a service on the page | facts only |
| F18 | Website | None ("Add website" on the listing) | Listing (2027-01-01) | verified | no website link; JSON-LD has no sameAs website |
| F19 | Service area towns | NOT FOUND on the business's own listing or page | Listing has no service area field (2027-01-01). A third-party directory (ContractorsRanked, updated 2026-12-16) lists Guelph plus Cambridge, Waterloo, Kitchener, Milton and Burlington within 40 km, and says the list is based on the business's location and the usual service radius; that is not the business's own claim | open for owner; not used | visit service area line says only "Guelph, Ontario. Call to ask if your address is covered." |
| F20 | Email | `craigdool@yahoo.com` appears in the indexed Facebook page text; not confirmed on the listing | Search result snippet for the Facebook page (2027-01-01); Facebook page returned HTTP 400 | open for owner; not shown, no mailto | none |
| F21 | Years in business, prices, estimates, licence, insurance, warranty | NOT FOUND | Listing has no such fields (2027-01-01) | open for owner; no claim made | none |
| F22 | Reviews used | 3 verbatim (F23 to F25) | Listing reviews tab (2027-01-01) | verified | reviews band |
| F23 | Review 1 | Liverpool Renovation, 3 years ago: "Craig is awesome to work with. Everyone on the crew works hard and on time. Craig takes pride in his name and it shows in his work. Honest, fair, old school straight shooter. Did tons of grading and drainage work and built us a beautiful fence for a good price." | Listing reviews tab (2027-01-01) | verified verbatim | reviews lead quote |
| F24 | Review 2 | Patrick Ireland, 7 years ago: "Never anything but a positive experience when I meet with Craig or anyone from his crew. Professional, courteous, extremely hard working and honest. We have used and recommended Craig's services dozens of times over the last 10 years. One call and its done." | Listing reviews tab (2027-01-01) | verified verbatim | reviews side quote |
| F25 | Review 3 | Michelle Tyldesley, Local Guide, 7 years ago: "Craig and crew completed a stamped concrete sidewalk for us last year. Craig was professional walking me through the process and asking my opinion on how I wanted it to look and he also provided suggestions which was very helpful. Craig's crew doing the work was great- really knew what they were doing." | Listing reviews tab (2027-01-01) | verified verbatim | reviews side quote |
| F26 | Other reviews read today | Tiffany F (5 years ago): "100% highly recommend.  Craig and team have completed 2 large jobs for us, completely transforming both front and back yard along with a stone retaining wall.  They were great to work with from planning to execution. Friendly, professional and skilled.  All around great experience." Cathy F (6 years ago): "Craig and his team did an amazing job with our concrete walkways! They were professional and so patient with our many questions! We got exactly what we wanted and Craig went above and beyond what he was here to do!! We would definitely recommend Craig Dool Property Maintenance!" | Listing reviews tab (2027-01-01) | verified; not quoted on the page (Cathy F's review carries exclamation marks; the brief asks for three) | facts only |
| F27 | Photos on the listing | 9 photos shown; 8 full-size originals (c00 to c07) fetched today; the ninth is a street view thumbnail | Listing "9 Photos" (2027-01-01); original photo URLs by `=s0` (2027-01-01) | verified | photo record below |
| F28 | Directions link | `https://www.google.com/maps/dir/?api=1&destination=Craig%20Dool%20Property%20Maintenance%2C%2065%20Duke%20St%2C%20Guelph%2C%20ON%20N1E%205L1` | Built from F1 and F3 | verified | visit Directions |
| F29 | Google listing link | Maps place URL above | Listing (2027-01-01) | verified | JSON-LD `hasMap`/`sameAs`; not a visible link |

Notes on wording:
- "Yards graded. Fences built. Concrete poured." rests on F11 (grading), F12 (fence), F13 (concrete walkway/sidewalk).
- "Excavation, grading and drainage, fences, concrete, decks, retaining walls and snow removal, for homes and commercial properties in Guelph." rests on F9 to F16 and F3. The snow row itself reads only "Snow removal." (F16, C4); the homes and commercial phrase stays in the hero lead and JSON-LD on F9.
- "Open 24 hours, every day" is F6. The date-bound New Year's Day note (F7) is left off; today is that day.
- No price, estimate, licence, insurance, warranty, staff count, founding year or service-area town is claimed.
- Old record conflicts: the old `facts.md` listed services as grading and drainage, fence construction, concrete work, deck construction, general construction, property maintenance. Today's listing categories add Excavating contractor, Retaining wall supplier, Snow removal service and Demolition contractor. The rebuild keeps the six verified services plus retaining walls and snow removal (7 rows); "General construction" is folded into the lead and F9; "Demolition" is recorded only. The old record's second listing "Dool Holding Corp" was not re-checked and is not part of this page.

Open for the owner (not on the page): service-area towns, email, years in business, prices or estimate policy, licence and insurance, snow removal scope, deck construction re-confirmation.

## 2. Reviews shown verbatim (F23 to F25)

- Lead quote: Liverpool Renovation, "Google review" (F23).
- Margin quotes: Patrick Ireland and Michelle Tyldesley, "Google review" (F24, F25).
- Review summary snippets on the listing ("Easy to work with, attention to detail...") are not quoted, per the rules.

## 3. Photo sweep and scores

Swept the business's own Google Business listing on 2027-01-01: the listing shows 9 photos; the 8 full-size uploads (c00 to c07) were downloaded at original size (`=s0`) from the listing photo URLs recorded in the old `src/tools/photos.py` and their real pixel sizes were measured from the JPEG headers. The ninth is a street view thumbnail and is not used. The old set's six saved images were crops 720 to 1000px wide; none of them is used here.

| Photo | Real size | Score /30 | Decision | Role on the page |
|---|---|---|---|---|
| c05 trench, excavator and workers | 3120x4160 | 25: res 3, sharpness 2 (soft at 100% on soil, crisp at 1200px), light 3, composition 2 (van, apartment, rubble at edges), subject 2, negative space 1, desktop crop 2, mobile crop 3, appeal 2, relevance 3. Direction fit 4/5 | Keep, hero | Split hero right plate (copy left on black), max 561px CSS at 1440, 440px stacked at 768 and 699, 335px at 390 and 320px at 375 (desktop scrollbar included). It is the only photo that shows the lead service (excavation). Sharpness 2 is below the 04 hero gate's 3 at 100%; it reads crisp at display size (crop 2702x3603, box max 561 CSS px; DPR 1 900 AVIF, DPR 2 1500 AVIF at 1440, 1200 and 1024, 900 at 768 and below; never wider than the file). |
| c02 new cedar fence | 4160x3120 | 23: res 3, sharpness 2, light 2 (overcast, true colour), composition 2 (people in the right edge of the source, removed by the crop), subject 2, negative space 2, desktop crop 2, mobile crop 2, appeal 2, relevance 3 | Keep, work feature | Work row 1 left, 2940x3120 crop (29.3%), no people in frame |
| c04 new concrete walkway | 3120x4160 | 27: res 3, sharpness 3 (crisp at 100%), light 3, composition 2, subject 2, negative space 2, desktop crop 3 (tall 3:4 frame), mobile crop 3, appeal 3, relevance 3. Direction fit as a full-screen wide hero 2/5 (portrait source would lose the walkway length at 1440x900) | Keep, work feature | Work row 1 right, tall 3:4 (2702x3603), 25% crop |
| c03 deck build with laser level | 4160x3120 | 24: res 3, sharpness 2, light 3, composition 2 (wheelbarrow, pipe, boxes), subject 2, negative space 2, desktop crop 3 (4:3), mobile crop 2, appeal 2, relevance 3 | Keep, work feature | Work row 2 left, 4:3, 25% crop |
| c00 stone edge with topsoil | 1440x810 | 23: res 2 (under 1800), sharpness 3, light 3, composition 2, subject 2, negative space 2, desktop crop 3 (16:9), mobile crop 1, appeal 2, relevance 3 | Keep, work feature | Work row 2 right, 16:9 full frame 1440x810 (no crop; source is only 1440 wide), shown at 688 CSS px max at 1440; variants 520, 1000, 1200, 1440 |
| c01 basement bar mid-fit | 3120x4160 | 14: indoor mixed light 1, cluttered counter and unfinished ceiling, subject 1, appeal 1, relevance 2 | Reject (under 18; messy mid-job interior) | none |
| c07 basement kitchenette mid-fit | 3120x4160 | 17: bucket, bags, patchy wall and boxes dominate; composition 1, subject 1, appeal 1, relevance 2 | Reject (under 18; messy mid-job interior) | none |
| c06 company pickup truck | 3120x4160 | Relevance 0 for work: a truck door does not show the work | Identity reference only, not shown as work (fix pass C1): black Ram pickup, lime-green italic door decal "Craig Dool / PROPERTY MAINTENANCE / 519-362-0609" with a leaf; source of the accent hue and the Rubik italic display face | none |

Outputs (one grade: `starters/photo-grade.mjs` via `tools/craig-dool-rebuild/build-assets.mjs`, strength 0.9; crops keep 70 to 80 percent of source area, except work-stone which uses the full frame because c00 is only 1440 wide; no file wider than its crop; nothing upscaled):

| Use | File | Crop box | Outputs (px, bytes) |
|---|---|---|---|
| Hero | hero-trench (c05) | 2702x3603, left 209, top 234, 25% | AVIF 1800x2400 (303,627), 1500x2000 (249,629), 900x1200 (138,613); WebP fallback 1450x1934 (319,588) |
| Work row 1 left | work-fence (c02) | 2940x3120, left 0, top 0, 29.3% | WebP 1400x1486 (256,556), 1000x1061 (149,200), 620x658 (64,998) |
| Work row 1 right | work-walkway (c04) | 2702x3603, left 209, top 323, 25% | WebP 1400x1867 (322,104), 1200x1600 (254,606), 800x1067 (121,822), 560x747 (62,668) |
| Work row 2 left | work-deck (c03) | 3603x2702, left 251, top 217, 25% | WebP 1400x1050 (218,042), 1000x750 (113,606), 620x465 (43,620) |
| Work row 2 right | work-stone (c00) | full frame 1440x810, no crop (source is only 1440 wide) | WebP 1440x810 (186,876), 1200x675 (131,354), 1000x563 (94,672), 520x293 (26,974) |
| OG and Twitter card | og.jpg | c02 2940x1544 at left 0, top 709, 29.3% of source; 1200x630 JPEG q82 | 1200x630 (122,980) |

- c05 is used once (hero only). c02, c04, c03 and c00 are used once each in the work grid. c06 is not shown; it is the identity reference for the 2027-01-01 fix pass.
- Alt text describes what is visible in each frame; no captions are used as labels under photos; the scope lines sit above each photo as headings and sentences.
- Hero files (split hero, fix pass C5): sizes `(min-width: 900px) 46vw, (min-width: 600px) 440px, calc(100vw - 40px)`; box 561px at 1440, 496.5px at 1200, 422.6px at 1024, 440px stacked at 768 and 699, 335px at 390 and 320px at 375. DPR 1 picks 900px AVIF (138.6 KB) at all seven widths. DPR 2 picks 1500px AVIF (249.6 KB) at 1440 (1122 device px), 1200 (993) and 1024 (845), and 900px AVIF at 768 (880), 699 (880), 390 (670) and 375 (640). The 1800px AVIF (303.6 KB) stays in the folder as an unused ceiling variant; WebP fallback 1450px (319,588 bytes). All are below the crop ceiling of 2702px and none is upscaled.
- Work sheet (fix pass C2): `.sheet` max-width 1200px, centred; one shared rule `.sheet img{width:100%;height:var(--work-h);object-fit:cover}` with `--work-h: clamp(214px,27.8vw,400px)` in two columns and `clamp(250px,44vw,330px)` below 700px; `.sheet p{min-height:4.5em}` (three lines at 18px/1.5). DPR 1 picks at 1440: fence-1000 (149,200), walkway-560 (62,668), deck-1000 (113,606), stone-1000 (94,672); at 1200: fence-1000, walkway-560, deck-620, stone-1000; at 1024: fence-620, walkway-560, deck-620, stone-1000; at 768: fence-620, walkway-560, deck-620, stone-520; at 699: fence-1000, walkway-800, deck-1000, stone-1000; at 390 and 375: fence-620, walkway-560, deck-620, stone-520. DPR 2 picks at 1440: fence-1400 (256,556), walkway-1200 (254,606), deck-1400 (218,042), stone-1440 (186,876); at 1200: fence-1400, walkway-1200, deck-1000, stone-1440; at 1024: fence-1400, walkway-800, deck-1000, stone-1200; at 768: fence-1000, walkway-800, deck-620, stone-1000; at 699: fence-1400, walkway-1400, deck-1400, stone-1440; at 390 and 375: fence-1000, walkway-800, deck-1000, stone-1000. The deck `sizes` asks for 700px above 1350px so DPR 2 loads its 1400x1050 variant, which covers the 400px box height. No file is shown wider than its pixels at DPR 1 or DPR 2.

## 4. References opened 2027-01-01

Screenshots at 1440x900 and 390x844 are saved in `docs/references/` as `craig-ref-vertdure-1440.jpg`, `craig-ref-vertdure-390.jpg`, `craig-ref-niceandtidy-1440.jpg`, `craig-ref-niceandtidy-390.jpg`, `craig-ref-lawnguys-1440.jpg` and `craig-ref-lawnguys-390.jpg`. Boston Landscape Co. answered the browser with a human-check page, so its design was read from its live HTML (HTTP 200) and its live stylesheet `main.css` (HTTP 200); no screenshot was kept for it.

#### Reference 1 (winner): Boston Landscape Co.

- URL: https://bostonlandscapeco.com/
- Opened: 2027-01-01, live fetch HTTP 200 (129,579-byte HTML plus `wp-content/aq-client-assets/assets/css/main.css`, HTTP 200, 32,058 bytes), browser check hit a bot wall and is recorded as not seen in browser.
- Industry or fit: landscaping, hardscaping, grounds care and commercial snow management, Stoneham and Billerica MA, serving Greater Boston and the North Shore. Closest match to Craig Dool's categories (excavating, fencing, retaining walls, snow removal) and to a homeowner or landlord buyer.
- What it does: opens with a full-bleed real project photo under a navy scrim with the town line, a two-line bold headline ("Landscaped in summer. Plowed in winter."), a plain lead, a red primary button plus a translucent secondary, and three proof chips; then a three-stat trust strip, a summer/winter section, a residential/commercial split, a services block, recent projects, a snow-season highlight, reviews, a towns-served block, an estimate/contact band and a plain footer. Its whole promise is one local crew for the property all year.
- Palette (from `:root`): navy `#052F52` (--navy-900), blue `#0863A8` (--blue-500), label sky `#DFEEFF` on hero, red `#CC0220` (--red-600, hover `#A60203`), ink `#0E1620`, sand `#FBFAF7`, white `#FFFFFF`, stone `#E7EAED`/`#F4F5F6`.
- Fonts: Barlow 400 to 900 (headings and body) and Barlow Condensed 600 to 800 (uppercase eyebrows), plus Inter 400 to 700 for body text. Taken: Barlow + Barlow Condensed. Dropped: Inter (banned font as a default in this repo), body stays on Barlow. Self-hosted latin woff2 here: Barlow 400, 600, 700, 800 and Barlow Condensed 700, 800 (6 files, 135,640 bytes) with OFL texts.
- Type scale taken: h1 `clamp(2.7rem, 6.4vw, 5.3rem)` Barlow 800, line-height 1.04, letter-spacing -0.02em; section h2 `clamp(2rem, 4.4vw, 3.25rem)` Barlow 800, line-height 1.04; hero lead `clamp(1.08rem, 1.7vw, 1.35rem)` at 52ch; eyebrow Barlow Condensed 700 uppercase .18em (raised to 16px here, the repo floor); wrap max 1440px with gutter `clamp(20px, 4vw, 56px)`; section padding `clamp(72px, 10vw, 128px)`.
- Hero composition taken: full-bleed photo, left-to-right navy gradient scrim (photo darkest hue), eyebrow, two-line 800-weight white headline left, lead, red primary plus quiet underlined link, plain proof line; made full viewport height with `100svh` (Boston uses a fixed hero padding; the brief requires the first screen to fill the viewport height). On phones the type stack sits low over a bottom navy scrim so the call button stays on the first screen.
- Section order taken and adapted: Boston hero → trust stats → seasons → paths → services → recent projects → snow → reviews → area → estimate → footer. Here: hero → services (7 ruled rows, 2 hairlines) → recent work (4-photo asymmetric grid) → reviews (navy band, 1 lead quote plus 2 side quotes) → visit close with phone display, hours, address, directions and service area → footer. The stats strip, seasons, paths and snow highlight are left out because this business has no verified years, town count or snow scope to fill them.
- Button shape taken: square, `border-radius: 2px`, Barlow 700, padding `.95em 1.6em`, red `#CC0220` with white label, hover `#A60203`; no second filled button (secondary is underlined text). No pill buttons, no icon chips.
- What NOT to take: its logo, photos, copy, estimate form, Inter body font, checkmark icon chips, scroll hint, stat counters and town list.
- Where it shows up: hero composition and palette; top bar; services list; work grid; reviews band; visit close; footer.

#### Reference 2: Vertdure

- URL: https://vertdure.com/en/ (French pair https://vertdure.com/fr/)
- Opened: 2027-01-01, browser at 1440 and 390 (screenshots saved), plus live CSS `dist/assets/app-D53RjwiT.css` and `dist/themes/yard.css` (HTTP 200). Awwwards Honorable Mention 28 January 2026 (https://www.awwwards.com/sites/vertdure) and Land-book listing.
- Industry or fit: Quebec lawn care company, residential treatment and packages. Award-winning, but the offer is a seasonal lawn subscription, not contractor work for a homeowner or landlord.
- Layout and section order: hero "Ready for a $0 Summer?" at 96px Neue Montreal 400; services; packages; tips; 24 locations; franchise/"green know-how" close; bento grid and playful motion.
- Typography: Neue Montreal 400/500/700 with Editorial New italic serif accents; type scale t-d1 48 to 96px line-height .9, t-h2 36 to 60px, t-h3 36 to 48px, t-h4 24 to 36px, t-h5 20 to 30px.
- Colour: warm white #F7F5EE, white #FFFFFF, ink #1D1D1B, green #56AF31, yellow #FFE900, sky #92D5F2, deep green #2D5335, tan #847867. Buttons are pill-shaped (radius 990px).
- Principle to adapt: flat colour chapters and an oversized light display line can make a service trade feel current. Not taken: lawn subscription offer, pill buttons, bento grid, playful micro-interactions, paid faces.

#### Reference 3: Nice & Tidy Landscaping

- URL: https://niceandtidylandscaping.co.uk/
- Opened: 2027-01-01, browser at 1440 and 390 (screenshots saved).
- Industry or fit: family-run patio, driveway, decking, fencing, brickwork and garden contractor in Failsworth, Greater Manchester, UK.
- Layout and section order: photo hero with phone and "Get a Free Quote", service list (driveways, patios, landscaping, decking, brickwork, jet washing, tree services), quote band, recent work grid, why choose, reviews, "From first call to a finished garden" process, area line, FAQ, contact.
- Typography and colour: Figtree 800 49.6px white headline; orange `#C2410C` buttons radius 8.8px; deep green ink `#1A3A2B` / `#0A1610`.
- Principle to adapt: name the services in plain words and show the route from first call to finished job; phone and free-quote contact are always in reach. Not taken: Figtree (already used on recent new builds), orange, 8.8px radius buttons, "Why Choose Us"/FAQ padding, stock imagery.

#### Reference 4: Lawn Guys Co.

- URL: https://www.lawnguysco.ca/
- Opened: 2027-01-01, browser at 1440 and 390 (screenshots saved).
- Industry or fit: locally owned lawn care, landscaping and permanent holiday lighting in Kingston, Ontario.
- Layout and section order: very long WordPress page: hero with phone, "Get Pricing" and "Click To Call"; services; lawn care; landscaping; lighting; risk-free offer; service area; reviews; blog; FAQ; contact.
- Typography and colour: Bricolage Grotesque variable (not the computed h1, which fell back to Montserrat 600 at 21px); Roboto pill buttons radius 35px; neon `#ACFF11` button on a dark blue/black field.
- Principle to adapt: phone and pricing action at the top, service area and FAQ present for local search. Not taken: repeated "Best"/"Highest Quality" headings, pill buttons, neon green, 21px h1 and keyword-stuffed sections.

Checked and not used: The Gardner's Inc. (https://thegardnersinc.com/) answered with a 2.6 KB script shell and Google Fonts Jost/Playfair plus Unsplash stock, so it was not studied. TLC Lawn & Snow (https://tlcssm.ca/) was found in search but not opened and is not recorded as a reference.

## 5. Pre-build design strategy (written before page code)

- Trade and town: property maintenance contractor based at 65 Duke St, Guelph, Ontario. Excavation, grading and drainage, fences, concrete, decks, retaining walls, snow removal.
- What the customer is really buying: a yard that drains, holds its edge and looks finished, from one crew they can call.
- Customer type: practical homeowner or landlord with a specific job (drainage, a fence, a walkway, a deck, snow); compares the work and the phone number, not a brand story.
- Main conversion goal: call (519) 362-0609. One action on the first screen and at the close.
- Existing brand evidence: no website; listing has no logo. Identity comes from the name, the listing categories and the work photos (excavator, cedar fence, concrete walkway, deck, stone edge).
- Photo supply: 5 of 8 listing photos kept after scoring (5 show the work; 3 rejected). Strongest: c05 excavation (hero), c04 concrete walkway (sharpest finished work, 27/30).
- Strongest services and proof: grading and drainage (review + hero photo), fences (category + review + photo), concrete (2 reviews + photo), excavation (category + hero photo). Rating 4.8 from 26 Google reviews.
- Local competition leads with: free quote forms, town lists, "best/quality" claims, pills and checkmark badges. Opening here: real work photos, exact categories the listing carries, 24-hour phone, a plain close with hours and directions, and no unverified claims.
- Personality (from evidence): plain, practical, old-school (review: "Honest, fair, old school straight shooter"; photo of the truck and trench).
- Anti-goal: not a white type-led stack like the old set; not a lawn-care subscription bento; not a free-quote template with badges and pills; not navy-and-gold "premium contractor".
- Direction: A editorial/photo-led primary, C service-led supporting. Hero photo cover, then a ruled service list, a composed work grid, a navy review band and a phone-led visit close.
- Ledger repeat check (rows read 2027-01-01): Barlow + Barlow Condensed is not used on any active row; navy #052F52 + red #CC0220 is not used in property maintenance or on the recent rows (Blueprint is blueprint blue on paper; Jimmy's is diner red on paper; Jcc is porcelain and copper); photo-cover hero with a left scrim is not used on the Craig Dool old set or Tortuga; the ruled 2-hairline service list, 4-photo asymmetric work grid and navy review band are new for this trade. Result: clear.

### Type and colour lock

- Display: Barlow 800 (hero, section heads, work photo headings). Body: Barlow 400/600/700 (lead, body, buttons, bylines). Labels and phone display: Barlow Condensed 700 (uppercase labels, brand) and 800 (phone numeral).
- Scale: h1 40.8px to 80px (39.8px at 375); h2 32px to 52px; lead 17.9px to 21.1px; body 18px; label 16px. No text under 16px.
- Ground `#FFFFFF`; sand `#FBFAF7`; stone `#F4F5F6`; navy `#052F52`; ink `#0E1620`; muted `#33475B`; line `rgba(5,47,82,.18)`; accent `#CC0220`; on-accent `#FFFFFF`; sky label `#DFEEFF`; light body `#C9DCEE`.
- Accent source: Boston Landscape Co.'s red primary button and navy field; the red reads as a tool chest / stop sign trade signal, kept only on the primary call buttons.
- Accent jobs: Call buttons only (hero and visit). No other red element.
- Contrast: ink on white 18.4:1, ink on sand 17.9:1, navy on sand 13.6:1, muted on sand 9.1:1, white on navy 13.7:1, sky label on navy 10.9:1, light body on navy 8.7:1, white on red 5.83:1; hero text over the navy scrim measured on the rendered screenshot (section 7).
- Not the default cream-and-serif or black-and-neon look: a navy and red trade palette with Barlow, square 2px buttons, real work photos and no serif.

#### Fix pass lock (2027-01-01, live; C1 and C5; replaces the values above)

- Display: Rubik italic variable 700 to 900 (OFL; `rubik-italic-var.woff2` 36,616 bytes + `OFL-Rubik.txt`), a heavy slanted sans taken from the italic lime door decal on the company truck (c06). Used for h1, h2, h3, brand, labels, figcaptions, buttons, phone, proof strong and the footer name. Body stays Barlow 400/600/700 (16px floor kept). Removed: `barlow-800.woff2`, `barlow-condensed-700.woff2`, `barlow-condensed-800.woff2`, `OFL-BarlowCondensed.txt`.
- Accent source: the truck decal in c06. Sampled decal green `#627D43` (hue 87.9, saturation 0.46, value 0.49): 4.63:1 with white (passes) but 4.23:1 on the paper ground (fails 4.5:1). Leaf highlight `#8CAE54`: 2.53:1 with white (fails). Neither is used for text or buttons.
- Accent in use: deeper shade of the same lime hue, `#496628`: white on it 6.53:1, on white 6.53:1, on paper `#F4F5F1` 5.97:1, on stone `#E6E8E1` 5.29:1; hover `#354D18`: white 9.43:1. Tint `#D6E5B0` on dark grounds only: 14.36:1 on `#0D0F10`, 14.46:1 on `#0C0E0F`. One accent only. Accent jobs: Call buttons, labels on light grounds (`.label.dark`), the visit phone link and Directions link.
- Grounds: `#FFFFFF` white, `#F4F5F1` paper, `#E6E8E1` stone, `#0D0F10` black (hero panel and reviews band), `#0C0E0F` ink (footer); text `#0C0E0F` ink, `#3F4A43` muted, `#EDF0EA` hero lead, `#D9DED6` light body on dark; hairline `rgba(13,15,16,.22)`.
- Contrast of the live pairs: white on accent 6.53:1; accent on paper 5.97:1; white on hover 9.43:1; tint on black 14.36:1; white on black 19.21:1; lead on black 16.7:1; light body on black 14.06:1; muted on paper 8.44:1; muted on white 9.24:1; ink on paper 17.67:1; ink on white 19.35:1; white on ink 19.35:1. axe-core (default rules) reports 0 violations at all seven widths.
- Focus ring: one `:focus-visible` rule reads `--ring`; white on `.top`, `.hero`, `.reviews` and `.foot`, ink `#0C0E0F` default on light grounds (3px, 3px offset).
- Meta theme-color `#0D0F10`; favicon recoloured black `#0D0F10` with `#D6E5B0` rails. Title, description, canonical, robots, OG, Twitter and JSON-LD unchanged.
- Hero (C5): split, not full-bleed. Black panel with copy left, c05 trench photo as a 3:4 plate right (max 561px at 1440, 440px stacked under the copy below 900px). The old full-bleed cover needed 2880 device px at 1440 DPR 2 while the c05 crop is 2702px wide and files stopped at 1800px (soft on Retina), and it showed 1500px at 1.05x its width at DPR 1. The split shows the file at or below its real size at DPR 1 and DPR 2 (max 0.984x). No stock or AI image added.

### Page composition plan

- Direction / hero pattern: A editorial/photo-led, C supporting; hero pattern 1, photo cover (full-bleed photo, full viewport height, left navy scrim on desktop, bottom scrim on phones).
- First screen 1440: top bar (brand left, 4 anchors and phone right) over the photo; left 46% holds eyebrow, h1 "Yards graded. Fences built. Concrete poured.", lead, red Call button, "See the work" link and the proof line "4.8 from 26 Google reviews" plus "Homes and commercial properties"; the excavator, workers and trench fill the right side; hero fills 100svh (900px at 1440x900).
- First screen 390: the same stack sits low over a bottom navy scrim; top bar is one row with the full name (the anchors and top-bar phone are hidden below 1024px, so the Call button carries the number); Call button full width; h1 41px in three lines; rating line above the fold at 390x664. At 699 to 1024 the h1 sets on two lines with whole sentences ("Yards graded. Fences built." / "Concrete poured.").
- Default pattern reasons: none used. No three cards (B2), no three testimonial boxes (B3), no numbered 01/02/03 (B4), no icon rows (B5), no feature grid (B6), no alternating rows (B7), no "Why Choose Us" (B8), no repeated bands (B9), no filler bullets (B10), no about boilerplate (B11), no repeated heading/paragraph/button block (B12). The one list is the services grid; the reviews are one lead quote plus a side column; there are no cards.

| # | Section and job | Facts | Composition name and how it is built | Presentation choice and reason (13) | Relationship to above | Transition out | Ground | Density |
|---|---|---|---|---|---|---|---|---|
| 1 | First screen: what Craig does, where, rating, call | F1, F3, F4, F5, F9, F10, F11, F12, F13 | Photo cover: full-bleed c05 trench photo, navy gradient scrim left (desktop) and bottom (phone), top bar, eyebrow, h1, lead, red Call button, quiet link, proof line | 11 A one plain proof line in the hero | start | Navy scrim ends at the photo bottom; next section switches to sand | Photo with navy scrim | Full-screen |
| 2 | Services: what jobs he takes on | F2, F9, F10 to F16 | Ruled two-column list: header left, 7 rows with Barlow Condensed 800 service names and one sentence each, opened and closed by the only 2 hairlines on the page | 1 A editorial ruled menu, 7 services and no prices; rows scan faster than cards | Photo to sand ground, dark to light | Whitespace shift into white; work photo grid starts | Sand #FBFAF7 | Half-screen |
| 3 | Work: real photos of four jobs | F12, F13, F14, F15 | Asymmetric photo sheet: 12-column grid, fence 7 cols (0.94 ratio) beside walkway 5 cols (3:4), then deck 5 cols (4:3) beside stone edge 7 cols (16:9), each under a plain heading and scope sentence | 2 A feature plus tiles, 4 photos at mixed ratios | Opens with h2 and a quiet line, white ground | White to navy band with small sky kicker | White #FFFFFF | Full-screen |
| 4 | Reviews: proof from Google | F23, F24, F25 | Navy band split: one large lead quote at left (Liverpool Renovation), two shorter quotes stacked in a narrower right column (Patrick Ireland, Michelle Tyldesley), no cards, no rules | 3 A lead pull quote on a colour band plus 3 B side quotes | Small sky kicker, dark ground | Navy to sand ground for the close | Navy #052F52 | Half-screen |
| 5 | Visit close: call, hours, address, directions, service area | F3, F4, F5? (rating not repeated), F6, F8, F9, F19, F28 | Phone-display split: left has eyebrow, h2 "Call Craig.", huge Barlow Condensed phone, red Call button, one line on what to say; right has three compact labelled blocks (Visit, Hours, Service area) with Directions link | 5 B phone as display type plus 4 A ruled schedule inside the visit section plus 8 C service-area sentence | Sand ground, dark type, one red button | Sand to ink footer with name and summary | Sand #FBFAF7 | Half-screen |
| 6 | Footer: identity and how to check | F1, F3, F4, F6 | Four-column identity strip: name and trade/town, address, phone and hours summary, in-page links incl. Back to top | Footer confirms identity, no repeated contact block | Ink ground | End | Ink #0E1620 | Compact band |

- Rhythm strip (composition / ground): photo cover / photo+navy; ruled list / sand; photo sheet / white; review split band / navy; phone-display close / sand; footer / ink.
- Repetition check: consecutive repeats none. Grounds: navy twice (hero scrim and reviews band; hero is photo-led so not the same ground treatment), sand twice, white once, ink once. Compositions all distinct; four below the first screen.
- Narrative check: beginning: who, what, where, rating and call; middle: services, then real work, then three Google reviews; end: phone, hours, address, directions, service area, footer.
- Mobile reflow per section: hero stack low over scrim; services one column (7 rows); work one column in order fence, walkway, deck, stone; reviews lead quote then two side quotes; visit one column with phone and Call first, then Visit, Hours, Service area; footer one column, links 44px.
- Motion used: none. No script, no smooth scroll; reduced motion is trivially safe.
- Deliberately left out: online booking, form, email, map embed, prices, free estimate, years, licence, insurance, warranty, service-area towns, snow scope detail, demolition service, truck photo, basement photos.

## 6. Ledger row proposal

| Business name | Industry | Display font | Body font | Palette (ground / ink / accent) | As-built archetype | Hero composition | Gallery arrangement | Service presentation | Visual identity | Reference sites (opened) | Status / notes |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Craig Dool Property Maintenance (rebuild, `looks/craig-dool/rebuild/`) | Property maintenance, Guelph | Barlow 800 + Barlow Condensed 800 | Barlow 400, 600 and 700 | #FBFAF7 sand, #FFFFFF white, #052F52 navy, #CC0220 red | A editorial/photo-led, C supporting | Photo cover: full-bleed c05 trench photo at 100svh, left navy scrim, type left | Asymmetric sheet: fence 7 (0.94) beside walkway 5 (3:4), deck 5 (4:3) beside stone edge 7 (16:9) | Ruled two-column list of 7 services opened and closed by 2 hairlines | Navy and red trade field, full-bleed excavation hero, Barlow 800 and Condensed phone display | Boston Landscape Co. (winner), Vertdure, Nice & Tidy Landscaping, Lawn Guys Co. | Built 2027-01-01. One page at `looks/craig-dool/rebuild/`; old `look-1` to `look-5`, `facts.md`, `styles.md` untouched. Facts in `leads/craig-dool-facts.md`. Superseded by the final row in `docs/system/ledger.md`, which carries the built values (walkway 3:4, Barlow 400, 600 and 700). This pre-build proposal predates the 2027-01-01 fix pass: the live row carries Rubik italic display, accent `#496628`, the split hero and the work-sheet height rule. |

## 7. Build and QA record

Local QA harness: `tools/craig-dool-rebuild/qa.mjs` (Playwright Chromium, axe-core). Screenshots at 1440x900, 1200x800, 1024x768, 768x1024, 699x900, 390x844 and 375x667, plus a 390x664 phone check, a 390x844 JS-off pass, DPR 2 checks at 1440 and 390, and a reduced-motion context; all saved as JPG plus `report.json` in `looks/craig-dool/rebuild/notes/qa/` (about 4.0 MB; raw PNGs replaced with JPG after the critic pass, and desktop full pages scaled to 1000px wide for the shipped notes).

Checks passed at every required width unless noted:
- No sideways scroll; no element crosses the viewport edge; hero height equals viewport height at all seven widths (900 at 1440, 800 at 1200, 768 at 1024, 1024 at 768, 900 at 699, 844 at 390, 667 at 375).
- No text under 16px; all links 44px or more in both dimensions (footer "Work" raised to 44px wide); zero single-word last lines; h1 sets on clean whole sentences at every width (3 lines at 1440, 1200, 390, 375; 2 whole-sentence lines at 1024, 768, 699).
- Images: every shown file is at least as wide as its rendered CSS box at DPR 1 and DPR 2. 1440 DPR 1 picks hero-trench-1500.avif (1500 for 1440), work-fence-1000 (1000 for 763), work-walkway-560 (560 for 537), work-deck-620 (620 for 537), work-stone-1000 (1000 for 763). 1440 DPR 2 picks hero-trench-1800.avif, fence-1400, walkway-1200, deck-1400, stone-1000. 390 DPR 1 picks hero-trench-900.avif and 620/560/620/520 work files; 390 DPR 2 picks hero-trench-900.avif, fence-1000, walkway-800, deck-1000, stone-700. Nothing upscaled.
- Work sheet rows: image tops match within each row at 1440, 1200, 1024 and 768 (row 2 texts share a three-line floor from 700 to 1199px).
- Axe (wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa, best-practice): 0 violations at all seven widths. No console errors, page errors or failed requests.
- Exactly 2 borders on the page: top and bottom of `ul.svc-list`. Red background appears only on the two Call buttons. No script, no transition, no animation; reduced-motion context reports 0 animations; JS-off pass shows all 2,647 characters of body text and all content.
- Keyboard: 19 focus stops, every one with a 3px solid outline; white ring on dark grounds (top bar brand, anchors and phone; hero Call and See the work; footer links) and navy ring on light grounds (skip link, visit phone, visit Call, Directions). Skip link reaches the hero and main content.
- Contrast: light grounds, ink on white 18.4:1, ink on sand 17.9:1, navy on sand 13.6:1, muted on sand 9.1:1, white on navy 13.7:1, sky label on navy 10.9:1, light body on navy 8.7:1, white on red 5.83:1 (hover 7.95:1), white on ink footer 17:1. Hero, sampled from the rendered background with the text hidden (WCAG luminance, 95th percentile of pixels behind each block): 1440: h1 9.4:1, lead 14.6:1, eyebrow 7.3:1, proof 13.4:1, brand 18.4:1, nav 14.3:1, top phone 13.9:1. 390x664: h1 14.0:1, lead 15.1:1, eyebrow 9.0:1, proof 15.1:1, brand 13.9:1. Earlier hot spots (eyebrow over sky on 390, top-bar phone and nav over sky at 1440) were fixed by stronger top and mobile gradients before the critic pass.
- Metadata: title 51 chars; description 157 chars; canonical; robots noindex, nofollow; OG title, description, type, url, image (og.jpg, 1200x630, 122,980 bytes), width, height, alt; Twitter summary_large_image, title, description, image, alt; local favicon.svg; lang en-CA. JSON-LD parses: LocalBusiness and GeneralContractor, name, description, url, telephone +15193620609, image og.jpg, PostalAddress 65 Duke St Guelph ON N1E 5L1 CA, GeoCoordinates 43.5466653 / -80.2404958, hasMap and sameAs (Google Maps place URL), openingHoursSpecification Monday to Sunday 00:00 to 23:59, aggregateRating 4.8 from 26, bestRating 5.
- Weight at 1440 DPR 1: HTML about 32 KB, six fonts 135,640 bytes, hero 249,629 bytes, four work photos 354,136 bytes (fence-1000 149,200, walkway-560 62,668, deck-620 43,620, stone-1000 98,648). Total about 772 KB (under the 1 MB target); first view about 390 KB (under 600 KB). All fonts 22 to 23 KB each. og.jpg 123 KB. The image folder carries 17 files, 2.60 MB, including every unused variant.

Critic pass 1 (freebuff-auditor, same model as the builder, so provisional), 2027-01-01: verdict fail, 86/100. Critical C1: the navy focus ring was invisible on the top-bar links over the dark hero because `.top` was missing from the white-outline rule. Minors: M1 h1 split "Fences / built." at 699, 768, 1024 and 1200; M2 six of seven service descriptions echoed their own heading; M3 row 2 photo tops 27px out of true at 700 to 1023px. Fixed the same day: added `.top :focus-visible` to the white ring; wrapped "Fences built." and "Concrete poured." in `.nb` spans; rewrote the service rows and the fence and walkway scope lines; added the row 2 text floor from 700 to 1199px; removed the unused 1800px WebP fallback; gave the fence crop one shared constant in the build script; converted QA screenshots to JPG. The critic's record drifts (walkway ratio, type-lock values, F9 and F19 page locations and "hero chip" wording) were corrected in this file.

Critic pass 2 (freebuff-auditor, same model, provisional), 2027-01-01: verdict fail on score only, 93.5/100, no critical failures, no major faults. Pass 1 faults verified fixed: top-bar focus ring white and visible at 1440 and 390; h1 sets whole sentences at every width; no service row echoes its heading; row 2 photo tops match (2998 at 1440, 2694 at 1200, 2509 at 1024, 2724 at 768). Category scores: identity 17/20, layout 19/20, type 14.5/15, photography 14/15, business 14.5/15, copy 9.5/10, mobile 5/5. Remaining minors: m1 retina hero (blocked by the 350KB cap and the source crop), m2 no owner logo or sign exists (blocked by evidence), m3 footer link column about twice the height of the other columns, m4 record sync. Blocked items named by the critic: hero technical ceiling, service-area towns, snow and deck scope, email/prices/licence/insurance/warranty/years, photo supply (5 usable of 8). Pass 3 guidance: no critical or major faults; gap to 95 held by blocked owner facts and photo/brand evidence; finish publish, sync records, fix m3 if cheap.

After pass 2: footer links now wrap in two short rows (4 columns end within about 20px at 1440; 3 short rows at 1024); one focus rule reads `--ring`, set to #FFFFFF on `.top`, `.hero`, `.reviews` and `.foot` and navy on light grounds; the 900px WebP hero fallback was removed (17 image files, 2.60 MB); QA rerun clean at all seven widths (axe 0, zero orphans, zero small taps, zero upscaled, focus rings visible on all 19 stops, JS-off body text 2,647 characters).

Critic pass 3 (freebuff-auditor, same model, provisional), 2027-01-01: 94/100, no critical failures, no major faults, whole-page rule met. Category scores: identity 17/20, layout 19.5/20, type 14.5/15, photography 14/15, business 14.5/15, copy 9.5/10, mobile 5/5. Verified fixed: one focus rule with `--ring` (all 19 stops show a 3px ring, white on dark, navy on light); h1 sets whole sentences at every width; no service row echoes its heading; row tops match at 1440, 1200, 1024 and 768; footer columns end within 36px at 1440 and 35px at 1200; image folder 17 files, 2.60 MB; 1440 DPR 1 transfer 771,771 bytes. Remaining: m1 retina hero 1.04x at 1440 DPR 1 and 1.25x at DPR 2 (blocked by the 350KB cap and the c05 crop), m2 no owner logo or sign exists (blocked by evidence), m3 27px of air under the two-line Stone edge caption at 700 to 1199px (taste only, kept for row alignment), m4 record steps completed after publish. Blocked: hero technical ceiling, owner brand evidence, service-area towns, snow and deck scope, email/prices/licence/insurance/warranty/years, photo supply (5 usable of 8). Pass 3 guidance: stop polishing; finish publish, run live QA, sync records, report blocked items. The stop rule applies: pass 3 improved 0.5 over pass 2 (under 1 point) and the gap to the 95 pass mark is held by blocked owner facts and evidence, not page craft.

Publish boundary (decided after pass 3): the payload ships the page folder including `notes/qa/` (QA screenshots and `report.json`, about 4.0 MB), the facts ledger, the two tools, the six reference screenshots and the ledger row. Live URL: https://colinfmalcolm-beep.github.io/demos/looks/craig-dool/rebuild/. Live QA and the publish commit sha are recorded in the publish record line below.

Publish record: Published 2027-01-01 via one-shot GitHub Actions workflow in commit a38074d723a958b931c4d76f77511e588d4ce2f7 ("Rebuild Craig Dool Property Maintenance at looks/craig-dool/rebuild with facts, references and QA"). The workflow file `.github/workflows/craig-dool-rebuild.yml` was removed by that commit and is not on main. Old `look-1` to `look-5`, `facts.md` and `styles.md` are byte-identical to the base commit. Live at https://colinfmalcolm-beep.github.io/demos/looks/craig-dool/rebuild/. Live QA with the same harness against the live URL passed at 1440, 1200, 1024, 768, 699, 390 and 375 plus 390x664: no sideways scroll; hero height equals viewport height; 0 text under 16px; 0 taps under 44px; 0 single-word last lines; axe 0 violations at all seven widths; no console errors or failed requests; exactly 2 hairlines; red only on the 2 Call buttons; images not upscaled at DPR 1 or DPR 2; all 19 focus stops show a 3px ring; 0 animations under reduced motion; JS off shows all 2,647 characters; metadata, canonical, robots, OG and Twitter complete and JSON-LD parsing; live og.jpg (122,980 bytes), hero-trench-1500.avif (249,629 bytes), Barlow fonts, favicon.svg and notes/qa/report.json all return HTTP 200 with the right content types.

## 8. Fix pass 2027-01-01 (independent critic 86/100, 95 gate)

- An independent critic scored the first publish 86/100 against the 95 gate, with no critical faults, and named five faults C1 to C5. This pass changes only those five items; layout, section order, section rhythm and page copy are unchanged except the C4 snow sentence. No stock or AI images were added.
- Not self-scored: a fresh independent critic pass after this fix was not run.

### C1 identity: accent and display face from the shop's own truck

- Source: c06, the company pickup on its own Google listing. Black Ram pickup, lime-green italic door decal "Craig Dool / PROPERTY MAINTENANCE / 519-362-0609" with a leaf in a white keyline. The white van in c05 belongs to another company and was not used.
- Sampled shop colours, and why they are not used raw: decal green `#627D43` (hue 87.9, saturation 0.46, value 0.49) gives 4.63:1 with white (passes) but 4.23:1 on the paper ground `#F4F5F1` (fails 4.5:1). The bright leaf highlight `#8CAE54` gives 2.53:1 with white (fails). Used a deeper shade of the same lime hue, `#496628`: white on it 6.53:1, on white 6.53:1, on paper 5.97:1, on stone 5.29:1; hover `#354D18` 9.43:1. Tint `#D6E5B0` on dark grounds only (14.36:1 on `#0D0F10`, 14.46:1 on `#0C0E0F`). One accent only.
- Display face: Rubik italic variable 700 to 900 (heavy slanted sans matching the decal lettering), replacing Barlow 800 and Barlow Condensed. Body stays Barlow 400/600/700 at 16px or more. Files: `rubik-italic-var.woff2` (36,616) and `OFL-Rubik.txt` added; `barlow-800.woff2`, `barlow-condensed-700.woff2`, `barlow-condensed-800.woff2` and `OFL-BarlowCondensed.txt` removed. h1, h2, h3, brand, labels, figcaptions, buttons, phone, proof strong and footer name use Rubik italic.
- Palette: black `#0D0F10`, ink `#0C0E0F`, paper `#F4F5F1`, white `#FFFFFF`, stone `#E6E8E1`, muted `#3F4A43`, light body `#D9DED6`, hero lead `#EDF0EA`, hairline `rgba(13,15,16,.22)`. Favicon recoloured `#0D0F10` with `#D6E5B0` rails; theme-color `#0D0F10`. Title, description, canonical, robots, OG, Twitter and JSON-LD unchanged.
- Contrast (WCAG luminance, computed): white on accent 6.53:1; accent on white 6.53:1; accent on paper 5.97:1; accent on stone 5.29:1; white on hover 9.43:1; tint on black 14.36:1; tint on ink 14.46:1; white on black 19.21:1; lead on black 16.7:1; light body on black 14.06:1; light body on ink 14.16:1; muted on paper 8.44:1; muted on white 9.24:1; ink on paper 17.67:1; ink on white 19.35:1; white on ink 19.35:1. Nothing used falls below 4.5:1.

### C2 work rows: one shared height rule

- One rule: `.sheet img{width:100%;height:var(--work-h);object-fit:cover}` with per-figure object-position; `--work-h: clamp(214px, 27.8vw, 400px)` in two columns and `clamp(250px, 44vw, 330px)` below 700px; `.sheet p{min-height:4.5em}` (three-line caption floor at 18px/1.5) on all four captions; the old 700-1199px nth-child rule is removed. `.sheet` max-width 1200px, centred, `column-gap: clamp(18px,2vw,28px)`.
- Measured image heights: 1440 400px; 1200 333.6; 1024 284.7; 768 214; 699 307.6; 390 250; 375 250. All four figure heights are equal in every row at every width (1440 534.3; 1200 464.2; 1024 412.5; 768 341.8; 699 435.4; 390 377.8; 375 377.8); no caption exceeds its three-line floor; row tops match within 0px.
- Photo changes: work-stone re-exported from the full c00 frame 1440x810 (no crop) as 1440/1200/1000/520 webp; old work-stone-700 removed; work-walkway-1400 added; deck variants unchanged, but its `sizes` asks for 700px above 1350px so DPR 2 loads deck-1400 (its 1000x750 file is shorter than 2 x 400px box height). `tools/craig-dool-rebuild/build-assets.mjs` updated (full flag for stone, stone variants, walkway 1400).

### C3 reviews void: columns balanced

- The old 256px empty gap at 1024 is gone. At 1024px and wider the lead quote is set at 34.5px (1024-1252px), 35.5px (1253-1283px) and 35px (1284px and up), line-height 1.32, on a 1.06fr / .94fr grid. Side column bottom minus lead column bottom: 1440 -5.6px, 1200 +12.4px, 1024 -23.3px; a 4px-step scan from 1024 to 1440 found a worst gap of 23.9px, less than one side line (29.45px) and one lead line (44.9 to 47.5px). Below 1024px the band is one column with gap `clamp(22px,2.4vw,28px)` (22px at 390 and 375, 28px at 768); no empty band taller than a line.

### C4 snow row: category only

- Services row 7 copy cut from "Winter clearing for homes and commercial properties." to "Snow removal." (listing category only). No replacement claim added. F16 and F9 updated; the hero lead and JSON-LD keep the F9 homes and commercial phrase unchanged.

### C5 hero: split hero, never upscaled

- Chose a split hero: black panel with copy left, c05 trench photo as a 3:4 plate right (max 561px at 1440, 496.5px at 1200, 422.6px at 1024; stacked under the copy below 900px, max 440px at 768 and 699; 335px at 390 and 320px at 375). Reason: a full-bleed hero needed 2880px at 1440 DPR 2, but the c05 crop is 2702px wide and the files stopped at 1800px, so the photo was soft on Retina and shown at about 1.05x its file width at DPR 1. The shop's other photos are portrait 3120x4160 with 25% crops at most 2702px wide, so no own photo fills a full-screen 1440-wide hero at DPR 2 without upscaling. No stock or AI image added.
- `sizes="(min-width: 900px) 46vw, (min-width: 600px) 440px, calc(100vw - 40px)"` on the preload, AVIF source and WebP fallback img. DPR 1 picks 900 AVIF at all seven widths (max 561/900 = 0.62x); DPR 2 picks 1500 AVIF at 1440, 1200 and 1024 (1122 / 993 / 845 device px) and 900 at 768, 699, 390 and 375 (880 / 880 / 670 / 640). 1800 AVIF stays as an unused ceiling variant; WebP fallback 1450.

### Local QA 2027-01-01 (final fix build, before publish)

| Check | Result |
|---|---|
| Widths 1440x900, 1200x900, 1024x768, 768x1024, 699x900, 390x844, 375x667; first screen and full page; screenshots saved and viewed | pass |
| Sideways scroll | 0 at all 7 widths (scrollWidth = clientWidth) |
| Text under 16px | 0 |
| Tap targets under 44px | 0 |
| Call action above the fold | hero Call button bottom 666.9/900 (1440), 644.8/900 (1200), 565.3/768 (1024), 379.3/1024 (768), 445.4/900 (699), 419.5/844 (390), 419.5/667 (375); 390x664: 419.5/664 |
| Work rows | all four figures equal height at every width: 534.3 (1440), 464.2 (1200), 412.5 (1024), 341.8 (768), 435.4 (699), 377.8 (390), 377.8 (375); image height 400 / 333.6 / 284.7 / 214 / 307.6 / 250 / 250; caption overflow 0 |
| Reviews | 2 columns at 1440, 1200, 1024: column bottoms within 23.3px (1440 -5.6, 1200 +12.4, 1024 -23.3); 1 column at 768, 699, 390, 375 with row gap 22px (28px upper clamp); no empty band taller than a line |
| axe-core (default rules) | 0 violations at all 7 widths |
| Console errors, page errors, failed requests | 0 |
| Images | all loaded; DPR 1 and DPR 2 picks at or below real file pixels at all 7 widths (worst cover scale 0.9877, stone-1440 at 1440 DPR 2); 0 upscaled, 0 shown wider than file |
| DPR 2 worst cover scale by width | 1440 0.9877 (stone-1440); 1200 0.8932 (fence-1400); 1024 0.9359 (walkway-800); 768 0.9204 (deck-620); 699 0.9778 (hero-900); 390 0.8881 (stone-1000); 375 0.8881 (stone-1000) |
| Headings, fonts | 1 h1, 4 h2; fonts loaded: Barlow 400/600/700 + Rubik italic variable 700-900; 0 animations (document.getAnimations = 0), no transition, no script |
| Metadata / JSON-LD | unchanged from first publish: title 51 chars, description 157 chars, canonical, robots noindex nofollow, theme-color #0D0F10, OG/Twitter, LocalBusiness + GeneralContractor JSON-LD, 65 Duke St Guelph ON N1E 5L1, (519) 362-0609, 4.8 / 26, open 24 hours |
| Weight | 1440 DPR 1: 700,044 bytes (683.6 KiB / 0.67 MB): HTML 36,483; fonts 104,372; favicon 430; hero-900 138,613; fence-1000 149,200; walkway-560 62,668; deck-1000 113,606; stone-1000 94,672. 1440 DPR 2: 1,306,994 bytes (1.25 MB), recorded; under 1 MB at DPR 1 |
| Not run | Lighthouse, a real phone, 200 percent zoom |

### Publish record (fix pass)

- Fix publish commit: `a2acfe8ca8cadadfde9c97d9d5a5a4d2ae12ebcb` ("Fix Craig Dool Property Maintenance rebuild: truck-decal lime palette, Rubik display face, split hero, even work rows", github-actions[bot]; parent `e0a513c68edab08162384012ea87dffb7644cead`, the temporary workflow `.github/workflows/craig-dool-fix.yml`, removed in the publish commit; its parent is `7e9772285221077f342e242f5dc406e443354eda`).
- Workflow run on `main` (triggered by the push of the workflow file, 2027-01-01T12:13:12Z; run 53136805375): success. Payload `https://envs.sh/dX43PGwH.gz` sha256 `f7d695df433e46e262819b10fea34c2fe57cb8ab29a8768c46dced03563af3ed`; manifest `https://envs.sh/ul1pvs49.sha256` sha256 `eb2c7f4fa19b032579a7c622cf7645efb68c9bafbb4cb2b8950f2807da7811b7`; all 13 manifest files verified (index.html, favicon.svg, rubik-italic-var.woff2, OFL-Rubik.txt, work-stone-520/1000/1200/1440.webp, work-walkway-1400.webp, build-assets.mjs, facts, ledger, _base ledger).
- Publish commit changes: 17 files, +221/-172 (index.html 209 lines changed; facts +98; ledger 3 lines; favicon.svg; OFL-BarlowCondensed.txt renamed OFL-Rubik.txt; barlow-800.woff2, barlow-condensed-700.woff2, barlow-condensed-800.woff2 removed; rubik-italic-var.woff2 added; work-stone-520/1000 regenerated; work-stone-1200/1440 and work-walkway-1400 added; work-stone-700.webp removed; tools/craig-dool-rebuild/build-assets.mjs 17 lines; temporary workflow removed). Main holds no Craig Dool workflow, no barlow-800 or condensed fonts and no work-stone-700.webp.
- Page sha256 on live equals local: `eaa52ebf1c9051ba0da008b09a74783386a26c43deb8cd5a7fc83a6036b45839` (36,483 bytes). The first fetch after the publish still served the old page (sha `28c74e02...`, 32,366 bytes); the new page appeared about 90 seconds later (GitHub Pages build).
- Live assets: rubik-italic-var.woff2 200 font/woff2 36,616 bytes; OFL-Rubik.txt 200 text/plain 4,384 bytes; favicon.svg 200 image/svg+xml 430 bytes; work-stone-520/1000/1200/1440.webp, work-walkway-1400.webp, work-fence-1400.webp, work-deck-1400.webp and hero-trench-1500.avif 200 with the right content types; barlow-800.woff2 404; work-stone-700.webp 404; `.github/workflows/craig-dool-fix.yml` 404 on main.

### Live QA (fix pass)

- Live QA, 2027-01-01, Chromium via cloud preview on the live URL with cache busters (fresh page per width); screenshots saved in the chat workspace `work/cd-fix/live-<w>-top.jpg` and `live-<w>-full.jpg`, plus `live-390x664-top.jpg`; all viewed.
- Widths 1440x900, 1200x900, 1024x768, 768x1024, 699x900, 390x844, 375x667: page HTTP 200; no sideways scroll (scrollWidth = clientWidth: 1425/1425, 1185/1185, 1009/1009, 753/753, 684/684, 375/375, 360/360); 0 text under 16px; 0 tap targets under 44px; call action above the fold at every width: hero Call button bottom 666.9/900 (1440), 644.8/900 (1200), 565.3/768 (1024), 379.3/1024 (768), 445.4/900 (699), 419.5/844 (390), 419.5/667 (375); 390x664: call bottom 419.5/664, proof bottom 512.3, photo top 536.3; the photo sits below the fold on phones.
- Work rows live: all four figures equal height at every width: 534.3 (1440), 464.2 (1200), 412.5 (1024), 341.8 (768), 435.4 (699), 377.8 (390), 377.8 (375); image heights 400 / 333.6 / 284.7 / 214 / 307.5 / 250 / 250; 0 caption overflow.
- Reviews live: 2 columns at 1440, 1200, 1024 with column bottom gaps -5.6, +12.4, -23.3px (all under the 29.45px side line); 1 column at 768, 699, 390, 375; no empty band taller than a line.
- axe-core (default rules) at all seven widths: 0 violations, 0 incomplete. Console errors 0, page errors 0, failed requests 0, 4xx/5xx 0.
- DPR 1 picks on live: hero 900 AVIF at all seven widths; work picks 1440 fence-1000, walkway-560, deck-1000, stone-1000; 1200 fence-1000, walkway-560, deck-620, stone-1000; 1024 fence-620, walkway-560, deck-620, stone-1000; 768 fence-620, walkway-560, deck-620, stone-520; 699 fence-1000, walkway-800, deck-1000, stone-1000; 390 and 375 fence-620, walkway-560, deck-620, stone-520; 0 upscaled, 0 shown wider than file.
- DPR 2 picks on live (fresh page per width, CDP deviceScaleFactor 2): 1440 hero-1500, fence-1400, walkway-1200, deck-1400, stone-1440 (worst cover scale 0.9877, stone); 1200 hero-1500, fence-1400, walkway-1200, deck-1000, stone-1440 (worst 0.8932, fence); 1024 hero-1500, fence-1400, walkway-800, deck-1000, stone-1200 (worst 0.9359, walkway); 768 hero-900, fence-1000, walkway-800, deck-620, stone-1000 (worst 0.9204, deck); 699 hero-900, fence-1400, walkway-1400, deck-1400, stone-1440 (worst 0.9778, hero); 390 hero-900, fence-1000, walkway-800, deck-1000, stone-1000 (worst 0.8881, stone); 375 hero-900, fence-1000, walkway-800, deck-1000, stone-1000 (worst 0.8881, stone). 0 upscaled, 0 shown wider than file at every width.
- Fonts on live: Barlow 400, 600, 700 and Rubik italic variable 700-900 loaded; no Barlow 800 or Barlow Condensed requests; 1 h1, 4 h2; h1 on 3 lines at 1440, 1200 and 1024; no script, no animation. Theme-color #0D0F10.
- Metadata on live: title 51 chars; description 157 chars; robots noindex, nofollow; canonical; OG/Twitter; JSON-LD parses: LocalBusiness and GeneralContractor, Craig Dool Property Maintenance, +15193620609, 65 Duke St Guelph N1E 5L1 CA, aggregateRating 4.8/26, openingHoursSpecification 7 days 00:00-23:59.
- Contrast on live (computed): white on accent #496628 6.53:1; accent on paper 5.97:1; white on hover #354D18 9.43:1; tint #D6E5B0 on black 14.36:1; muted on paper 8.44:1; light body on black 14.06:1; minimum used text pair 5.97:1; nothing below 4.5:1; axe 0 violations.
- Weight on live: 700,044 bytes at 1440 DPR 1 (document 36,483; fonts 104,372; favicon 430; hero-900 138,613; fence-1000 149,200; walkway-560 62,668; deck-1000 113,606; stone-1000 94,672), 683.6 KiB / 0.67 MB, under 1 MB; 1440 DPR 2 recorded at 1,306,994 bytes (1.25 MB).
- Not run live: Lighthouse, a real phone, 200 percent zoom. Not self-scored: no fresh independent critic pass after this fix.



## 9. Second fix pass 2027-01-01 (critic band 88 to 93, 95 gate)

A second critic pass scored the five live rebuild pages in the 88 to 93 band against the 95 gate with no critical faults. This pass changes only items 4a to 4c for this page. Display face, body face, palette, layout, section order, crops, grade and all other copy are unchanged.

### What changed

- **4a DPR 2 weight under 1 MB with AVIF plus WebP.** Re-encoded the four work photo sets from the raw photos with the same crops and grade 0.9 (WebP q60 to q72, AVIF q48 to q56): added `work-fence-{620,1000,1400}.avif`, `work-walkway-{560,800,1200,1400}.avif`, `work-deck-{620,1000,1400}.avif` and `work-stone-{520,1000,1200,1440}.avif`; rewrote the 13 existing `work-*.webp` files at the same pixel sizes. All four work photos are now in a `<picture>` element with the AVIF source first and the WebP `img` fallback (same srcset and sizes; `.sheet picture{display:block}`). New DPR 2 weight: 959,503 bytes at 1440 and 892,364 bytes at 699 (was 1,306,994 bytes at 1440). All four work photos are at or above 1x at DPR 2 at 1440 (fence-1400 1.02x, walkway-1200 1.24x, deck-1400 1.45x, stone-1440 1.05x) and at 390 (fence-1000 1.49x, walkway-800 1.19x, deck-1000 1.49x, stone-1000 1.49x).
- **4b Snow removal row.** Removed the detail line (`<p>`) under Snow removal in the services list; the row now holds only the heading "Snow removal".
- **4c square corners.** Border-radius 0 on the Call button (`.btn`) and on `.sheet img`; computed 0px at every width.

### Local QA after the second fix pass (Chromium in the preview browser, 2027-01-01)

At 1440x900, 1200x800, 1024x768, 768x1024, 699x900, 390x844 and 375x667. Screenshots saved in `work/five/shots/craig-{width}-top.jpg` and `-full.jpg` (not committed); metrics in `work/five/qa-craig-dpr1.json` and `work/five/qa-craig-dpr2.json` (not committed).

| Width | scrollWidth = clientWidth | Call bottom / fold | text <16 | taps <44 | axe | DPR 1 weight (bytes) | DPR 2 weight (bytes) | DPR 2 picks (hero, fence, walkway, deck, stone) |
|---|---|---|---|---|---|---|---|---|
| 1440 | 1425 = 1425 | 666.9 / 900 | 0 | 0 | 0 violations, 0 incomplete | 576,510 | 959,503 | 1500, 1400, 1200, 1400, 1440 |
| 1200 | 1185 = 1185 | 594.8 / 800 | 0 | 0 | 0, 0 | 530,409 | 897,581 | 1500, 1400, 1200, 1000, 1440 |
| 1024 | 1009 = 1009 | 565.3 / 768 | 0 | 0 | 0, 0 | 476,121 | 794,748 | 1500, 1400, 800, 1000, 1200 |
| 768 | 753 = 753 | 379.3 / 1024 | 0 | 0 | 0, 0 | 432,700 | 568,678 | 900, 1000, 800, 620, 1000 |
| 699 | 684 = 684 | 445.4 / 900 | 0 | 0 | 0, 0 | 614,779 | 892,364 | 900, 1400, 1400, 1400, 1440 |
| 390 | 375 = 375 | 419.5 / 844 | 0 | 0 | 0, 0 | 432,700 | 614,779 | 900, 1000, 800, 1000, 1000 |
| 375 | 360 = 360 | 419.5 / 667 | 0 | 0 | 0, 0 | 432,700 | 614,779 | 900, 1000, 800, 1000, 1000 |

- Fonts loaded: Barlow 400/600/700 and Rubik italic variable 700 to 900 at every width; no banned face request. Computed border-radius 0px on `.btn` and `.sheet img`. Snow removal row innerHTML is `<h3>Snow removal</h3>` with 0 `<p>` elements. 0 console errors, 0 page errors, 0 failed requests at every width. AVIF picked for every work photo and the hero at DPR 1 and DPR 2; 0 upscaled at all 7 widths at DPR 1 and DPR 2; all four work photos load and decode. DPR 2 weight at 1440 is 959,503 bytes and at 699 is 892,364 bytes, both under 1 MB; max DPR 1 weight 614,779 bytes at 699. Screenshots reviewed at 1440 (top and full work sheet) and 390 (top).
- Not done: fresh independent critic score after this pass; Lighthouse, a real phone and 200 percent zoom not run.

### Publish record (second fix pass)

- Publish commit: `577800cf22fdc0b50436f33e71d21e8bce55d351` ("Fix Craig Dool Property Maintenance rebuild: AVIF work photos under 1 MB at DPR 2, snow row name only, square corners", github-actions[bot]; parent `413391e3903fe28878876498e7d06766cdb2b6ba`). 31 files changed: `looks/craig-dool/rebuild/index.html`, 14 new `work-*.avif` files, 14 re-encoded `work-*.webp` files, `leads/craig-dool-facts.md`, `docs/system/ledger.md`. No other path changed.
- Payload: same six-part payload as Tortuga above (`work/five/pub/payload.tar.gz`, sha256 `8ff11daa00305e262c820d2688c764911becec9bac3f05e752858fd121a38d9a`).
- Live URL: https://colinfmalcolm-beep.github.io/demos/looks/craig-dool/rebuild/. Live check 2027-01-01: live `index.html` HTTP 200, sha256 `526bbe05be0dc6180ff329c27046dd9baf0163cdbc3b5e88799b626053750355`, equals the committed file; all 57 asset files on the commit return 200 with sha256 matching the commit (including all 14 AVIF files).
- Live browser QA (Playwright Chromium, fresh context per width, DPR 2, 2027-01-01) at 1440, 1200, 1024, 768, 699, 390, 375: page 200, 0 console errors, 0 failed requests, 0 4xx/5xx, all images loaded; Barlow 400/600/700 and Rubik italic variable 700 to 900 loaded; no sideways scroll; Call bottom 666.9/900, 594.8/800, 565.3/768, 379.3/1024, 445.4/900, 419.5/844, 419.5/667; live DPR 2 transfer 936,431 bytes at 1440, 874,509 at 1200, 771,676 at 1024, 545,606 at 768, 869,292 at 699, 591,707 at 390 and 375; all under 1 MB (1440 and 699 reported).
- Not done: no fresh independent critic pass after this second fix pass.


## 10. Third fix pass 2027-01-01 (critic 94/100, 95 gate)

The third independent critic pass scored this page 94/100. This pass changes only the two items listed for Craig and changes no business fact. Display face Rubik italic, body Barlow, palette, crops, grade, snow row and square corners stay.

### What changed

- **Text off the work photos, into one ruled index strip.** Each `<figure>` in `.sheet` now holds only its `<picture>`; the four work names and their existing description lines are removed from the figures and placed in one `<ol class="work-index">` directly under the photo grid. The strip has a 1px top and bottom hairline in the existing `--hair` colour, four columns at desktop, two at 1024 and below, one below 700. Wording is unchanged: Cedar fence, Concrete walkway, Deck build, Stone edge and their four description lines. No photo carries text on it or under it.
- **Smaller work photo files.** Re-encoded all 14 AVIF and 14 WebP work files from the same raw photos, same crops and grade 0.9, same pixel sizes, with lower quality (AVIF 40 to 48, WebP 52 to 66). Pixel dimensions are unchanged: fence 1400/1000/620, walkway 1400/1200/800/560, deck 1400/1000/620, stone 1440/1200/1000/520. Every work photo stays at or above 1x at 1440 and 390 at DPR 2 (1440 picks: fence-1400 1.02x, walkway-1200 1.24x, deck-1400 1.45x, stone-1440 1.05x; 390 picks: fence-1000 1.49x, walkway-800 1.19x, deck-1000 1.49x, stone-1000 1.49x). DPR 2 page weight falls from 959,503 to 803,991 bytes at 1440, and from 892,364 to 727,662 bytes at 699.

### Local QA after the third fix pass (Chromium, DPR 2, fresh context per width, 2027-01-01)

At 1440x900, 1200x800, 1024x768, 768x1024, 699x900, 390x844 and 375x667. Screenshots saved in `shots/fix2/craig-1440-full.png` and `shots/fix2/craig-390-full.png`.

| Width | scrollWidth = clientWidth | Call bottom / fold | index height | small text / taps <44 | DPR 2 bytes | errors / failed / 4xx |
|---|---|---|---|---|---|---|
| 1440 | 1425 = 1425 | 667 / 900 | 133 | 0 / 0 | 803,991 | 0 / 0 / 0 |
| 1200 | 1185 = 1185 | 595 / 800 | 130 | 0 / 0 | 758,102 | 0 / 0 / 0 |
| 1024 | 1009 = 1009 | 565 / 768 | 153 | 0 / 0 | 674,803 | 0 / 0 / 0 |
| 768 | 753 = 753 | 379 / 1024 | 220 | 0 / 0 | 474,527 | 0 / 0 / 0 |
| 699 | 684 = 684 | 445 / 900 | 390 | 0 / 0 | 727,662 | 0 / 0 / 0 |
| 390 | 375 = 375 | 420 / 844 | 390 | 0 / 0 | 501,794 | 0 / 0 / 0 |
| 375 | 360 = 360 | 420 / 667 | 390 | 0 / 0 | 501,794 | 0 / 0 / 0 |

- Fonts loaded: Barlow 400/600/700 and Rubik italic 700 to 900 at every width; no banned face request. All 10 images at or above 1x at every width (lowest 1.02x at 768 hero and 699 hero; 1440 work photos 1.02x to 1.45x; 390 work photos 1.19x to 1.49x); 0 upscaled. All work photos are AVIF at DPR 2. Worst DPR 2 weight: 803,991 bytes at 1440, under 1 MB; 699 weight 727,662 bytes. No fresh independent critic score after this pass.

### Publish record (third fix pass)

- Publish commit `a03a466adcee2537359a0e380f005a9c2576da86`. Live QA 2027-01-01 at 7 widths with cache buster on the live page: 0 console errors, 0 failed requests, 0 4xx, 0 sideways scroll, Barlow 400/600/700 and Rubik italic 700 to 900 loaded, Call above the fold at every width, all images loaded. Live DPR 2 transfer weight (Chromium, fresh cache per width, includes headers): 777,556 bytes at 1440, 731,667 at 1200, 648,368 at 1024, 448,092 at 768, 701,227 at 699, 475,359 at 390 and 375; worst 777,556 at 1440, under 1 MB. Live screenshots: `shots/fix2/craig-1440-full.png`, `shots/fix2/craig-390-full.png`.

## 11. Fourth critic pass tidy 2027-01-01 (critic 96/100, pass)

The fourth independent critic pass scored this page 96/100, a pass. This tidy changes only the work captions below 700px and changes no business fact, wording, photo, crop, grade, type or colour. At 1440 the ruled index strip stays as it was.

### What changed

- **Work names paired with their photos below 700px.** The `<ol class="work-index">` is removed. Each work name and its unchanged description line is now that figure's `<figcaption>` inside the same `<figure>` as its photo, so below 700px every caption sits directly under its own photo, off the image (10px gap, no rules).
- **Ruled index strip from 700px up.** At 700px and wider the `.sheet` figures are `display: contents`, so each `<picture>` and `<figcaption>` becomes a grid item of the 12-column sheet: photos keep their 7/5 and 5/7 rows, and the captions form the ruled index strip under them, four columns from 1024px (each caption spans 3 columns, 279px wide at 1440) and two columns from 700 to 1023px. Top and bottom 1px `--hair` rules are on the captions, stretched to equal row height so the rules align, and bridged across column gaps with 1px pseudo-element segments; the 1440 strip matches the previous strip (1200px wide, four columns, rules at top 2753 and bottom 2886). The old `.work-index` rules and list are removed.

### Local QA after the fourth critic pass tidy (Chromium, DPR 2, fresh context per width, 2027-01-01)

At 1440x900, 1200x800, 1024x768, 768x1024, 699x900, 390x844 and 375x667.

| Width | scrollWidth = clientWidth | Call bottom / fold | work captions | small text / taps <44 | DPR 2 bytes | errors / failed / 4xx |
|---|---|---|---|---|---|---|
| 1440 | 1425 = 1425 | 667 / 900 | ruled strip, 4 columns, 279px each | 0 / 0 | 803,736 | 0 / 0 / 0 |
| 1200 | 1185 = 1185 | 595 / 800 | ruled strip, 4 columns | 0 / 0 | 757,847 | 0 / 0 / 0 |
| 1024 | 1009 = 1009 | 565 / 768 | ruled strip, 4 columns | 0 / 0 | 674,547 | 0 / 0 / 0 |
| 768 | 753 = 753 | 379 / 1024 | ruled strip, 2 columns (2 rows) | 0 / 0 | 474,270 | 0 / 0 / 0 |
| 699 | 684 = 684 | 445 / 900 | caption under its own photo, 10px gap | 0 / 0 | 727,407 | 0 / 0 / 0 |
| 390 | 375 = 375 | 420 / 844 | caption under its own photo, 10px gap | 0 / 0 | 501,537 | 0 / 0 / 0 |
| 375 | 360 = 360 | 420 / 667 | caption under its own photo, 10px gap | 0 / 0 | 501,537 | 0 / 0 / 0 |

- Captions at 390: photo bottom 2353 then caption top 2363; at 699: photo bottom 2462 then caption top 2472; at 1440 all four caption boxes top 2753 and bottom 2886 (rules aligned). Fonts loaded: Barlow 400/600/700 and Rubik italic 700 to 900 at every width; no banned face request. Images all loaded; work photos unchanged and at or above 1x at 1440 and 390. Worst DPR 2 weight: 803,736 bytes at 1440, under 1 MB; 699 weight 727,407 bytes. No fresh independent critic score after this pass.

### Publish record (fourth critic pass tidy)

- Publish commit `2efae9ac1ab2562fd53f857011e75be6dfa8e819`. Live QA 2027-01-01 at 7 widths with cache buster on the live page: 0 console errors, 0 failed requests, 0 4xx, 0 sideways scroll, Barlow 400/600/700 and Rubik italic 700 to 900 loaded, Call above the fold at every width (bottom 667/900, 595/800, 565/768, 379/1024, 445/900, 420/844, 420/667), captions under their own photo with 10px gap at 699, 390 and 375 (caption top 2472 after photo bottom 2462 at 699; 2363 after 2353 at 390), ruled strip at 1440 with all four captions top 2753 and bottom 2886 and strip width 1200, two-column strip at 768 (captions top 2535 and 2668, bottoms 2642 and 2797), all images loaded. Live DPR 2 transfer weight (Chromium, fresh cache per width, includes headers): 777,440 bytes at 1440, 731,748 at 1200, 648,410 at 1024, 447,981 at 768, 701,307 at 699, 475,300 at 390, 475,308 at 375; worst 777,440 at 1440, under 1 MB.

