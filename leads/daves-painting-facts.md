# Dave's Painting & Renovations: facts, photo record, reference and QA

Single-direction page: `looks/daves-painting/new/index.html`. Business checked 2027-01-02. Target from Colin's brief and listed in `leads/monday-2026-12-28-call-sheet.md`.

## 1. Facts ledger

Source of record: Google Maps listing for Dave's Painting & Renovations, read 2027-01-02 at
`https://www.google.com/maps/place?q=place_id:ChIJmSa-B-9lK4gRcNNXsEdehWg` (place ID `ChIJmSa-B-9lK4gRcNNXsEdehWg`, cid `7531529613841257328`, coordinates 43.4854633, -79.87132). The listing was viewed signed out in limited view. The shop's own Facebook page `https://www.facebook.com/DavesPaintingAndRenovations/` is the website button on the listing (read 2027-01-02 via the public page and search index; direct fetch returns a login wall). No working website exists: the listing website is the Facebook page, so the build goes ahead.

| ID | Fact | Value | Source line | Where it appears |
|---|---|---|---|---|
| F1 | Name | Dave's Painting & Renovations | Listing title "Dave's Painting & Renovations"; Facebook page name | title, top bar, hero h1, footer |
| F2 | Category and town | Painter; also listed as Contractor and Plasterer; Milton, Ontario | Listing data: "Category: Painting; Also listed as: Contractor, Plasterer"; address in Milton, ON | title, meta description, hero label, footer |
| F3 | Address | 875 Willingdon Crescent, Milton, ON L9T 0Z5 | Listing address line, read 2027-01-02 | visit, directions, JSON-LD |
| F4 | Phone | (905) 599-9399 | Listing (Google snippet), Facebook page "+1 905-599-9399", ThreeBestRated and TrustedPros; matches Colin's brief | top bar, hero button, visit display, footer, JSON-LD |
| F5 | Rating | 5.0 from 66 Google reviews | Google listing header, read 2027-01-02 ("Rating: 5 out of 5 from 66 reviews, data as of 2026-11-05"); matches Colin's brief | hero proof line only, JSON-LD |
| F6 | Hours | Monday to Friday 7 a.m. to 6 p.m.; Saturday and Sunday closed | Google listing hours table (all five weekdays 7 am to 6 pm, Sat and Sun Closed); Facebook intro lists the same phone; directories show the same | visit hours schedule, JSON-LD |
| F7 | Services | Painting, drywall and taping; exterior painting and siding (F22) | Facebook page intro: "Painting, drywall and taping services in the GTA including Oakville, Milton, Burlington, Hamilton, G..." (truncated after G in the public preview); exterior from the Google listing service list and photo pg-08 | hero lead, services, meta description |
| F8 | Service detail, painting | Walls, doors and trim | Google review Gary Camara (Sep 2025): "painting my walls, doors and trim"; review 2026-08-02: "kids are loving their new rooms" | services row 1 |
| F9 | Service detail, drywall | Installation, mudding, taping, priming, repairs including flood and water damage | Google reviews: Gary Camara "installing drywall, mudding, fixing some drywall"; Kim C (Sep 2023) "mudding, taping, and priming the drywall"; dave schultz (Jan 2024) "repair some trim and drywall flood damage"; review 2026-06-10 "repair a wall that had water damage ... damage under the ceiling drywall was found and Dave repaired that as well" | services row 2, why copy |
| F10 | Service detail, ceilings | Popcorn ceiling removal, with drywall repair if damage is found underneath | Google reviews: 2026-06-10 "remove popcorn ceiling"; dave schultz "remove our popcorn ceiling" | services row 3, why copy |
| F11 | Service area | Milton, Oakville, Burlington and Hamilton | Facebook page intro (F7 source) names "Oakville, Milton, Burlington, Hamilton, G..." (the last town is cut off and is not claimed). The business address is in Milton | visit area line |
| F12 | Email | davespainting@contractor.net | Facebook page contact line, read 2027-01-02 | not shown (phone is the single action) |
| F13 | Facebook | https://www.facebook.com/DavesPaintingAndRenovations/ | Listing website field and Facebook page | footer link, JSON-LD sameAs |
| F14 | Instagram | https://www.instagram.com/davespainting.reno/ | Facebook page link, read 2027-01-02 | footer link, JSON-LD sameAs |
| F15 | Review 1 (lead) | Gary Camara, Google review, Sep 2025: "We have called Dave's painting and renovation twice for two different projects. Dave did a great job installing drywall, mudding, fixing some drywall and painting my walls, doors and trim. Dave came when he said he would come. He worked cleanly and efficiently. I would highly recommend Dave's painting and renovation." | Google review quoted in full on ProsGrade's Google reviews list (read 2027-01-02; the signed-out Google listing hides review text and names); apostrophes set as ASCII | why/reviews band |
| F16 | Review 2 | dave schultz, Google review, Jan 2024: "We've used Dave's services a few times over the years. His latest round of work for us was to repair some trim and drywall flood damage that involved patching / repairing / drywalling & painting. We also had him remove our popcorn ceiling and are very happy with the result. ..." | Google review quoted on ProsGrade and ThreeBestRated; text cut with "..." after "result." (the dropped remainder adds nothing) | recorded only; not on the page (word budget) |
| F17 | Review 3 (context only) | Kim C, Google review, Sep 2023: "Thank you Dave for the incredible job you did on mudding, taping, and priming the drywall my husband and I installed. He was quick to respond to my initial request, provided a very detailed quote, and was able to start in a timely manner. He is professional, clean, and his work is top notch. We are so happy with the results. I'd 100% recommend him to anyone..." | Google review quoted on ProsGrade; not shown (contains a banned phrase verbatim, and F15 carries the page) | not shown |
| F18 | Reviews 4 and 5 (context only) | Google listing reviews dated 2026-08-02 ("Dave is really friendly and is an Incredible Painter, Taping (wall repair) & Drywaller. ... Thanks Dave & Dom!") and 2026-06-10 ("After seeing the great work Dave did in our neighbor's home we hired him to remove popcorn ceiling and repair a wall that had water damage. ...") | Google Maps place data as indexed 2027-01-02; reviewer names were not shown in the readable view, so these are not quoted on the page | not shown |
| F19 | Owner and crew | "Dave" is named in the business name and in the reviews; reviews also name "Dom" and "his worker" (2026-08-02). Full legal name, years in business, WSIB, insurance, free estimates and prices: NOT FOUND on the shop's own sources (only directory pages claim them) | Listing, Facebook, reviews | "Dave" used in copy; nothing else claimed |
| F20 | Photos | 8 images in the shop's public gallery copies; 4 used, 1 held, 3 rejected; see section 2 | See section 2 | page photos |
| F21 | Directions | `https://www.google.com/maps/dir/?api=1&destination=875%20Willingdon%20Crescent%2C%20Milton%2C%20ON%20L9T%200Z5` | Built from F1 and F3 | visit Directions link |
| F22 | Exterior | Exterior painting and siding | Google listing service list as shown on ProsGrade ("Exterior siding work"); the shop's own gallery photo pg-08 shows a finished exterior with white siding, doors and trim | services row 4, work photo 3 |

Traceable wording notes:
- "Painter, Milton" uses the listing category (F2) and the town in the address (F3).
- "Walls, ceilings, trim and drywall" names the services in F7, F8, F9 and F10.
- Service rows use only F8, F9, F10 and F22 wording.
- "Milton, Oakville, Burlington and Hamilton." is F11; no other town is named because the Facebook intro is cut off after "G".
- Phone, hours, address, rating are F4, F6, F3, F5.
- Not on the shop's own sources, so not claimed anywhere: years in business, 12 or 17 years, WSIB, insurance, free estimates, prices, warranties, crew size, paint brands, HST, booking or online forms. Exterior painting and siding are claimed only at the level the listing service list and the shop's own exterior photo support (F22), with no method or material claim.

## 2. Photo record and scores

Source of photos: the shop's Google Business Profile photos, as republished in its business gallery on ProsGrade (`https://blob.prosgrade.com/uploads/business-gallery/business-28657/photo-01.jpg` to `photo-08.jpg`), downloaded 2027-01-02. Every file carries EXIF "software=Google", which confirms the Google listing origin, and ProsGrade exposes them at a maximum of 1200 px wide. The live Google Maps listing in signed-out limited view showed only one photo ("Photo - Mar 2023") and no full-size URLs. The Facebook photos sit behind a login wall and Firecrawl refuses Facebook. Raw copies are saved in `looks/daves-painting/raw/` (not shipped). No photo is sharp at 1800 px because none exists: the maximum source width is 1200 px. Therefore no photo is a full-bleed hero, and every photo is shown at no more than 537 CSS px wide (1074 px crop = 2.00x at DPR 2).

| File | Raw px | Shows | Score /30 | Decision |
|---|---|---|---|---|
| pg-06 (day room) | 1200x1600 | Finished day room: greige painted walls, white ceiling in contrast, white trim, wide windows, dark ring chandelier, slate tile floor | 27 (res 2, sharp 3, light 3, comp 3, position 3, neg 2, desktop 2, mobile 3, appeal 3, relevance 3) | HERO. Cropped to 1074x1432 (20 percent area) for desktop and 1074x806 (upper-middle, 4:3) for phone |
| pg-02 (stairwell) | 1200x1600 | Finished stairwell hall: grey walls, white ceiling and trim, white spindles with dark handrail, light oak floor | 27 (2, 3, 3, 3, 3, 2, 2, 3, 3, 3) | Work, tall |
| pg-04 (basement) | 1200x900 | Finished basement room: greige walls, white ceiling and trim, recessed lights, grey plank floor; an air mattress, a red chair and a paint tray sit in the middle of the room | 25 (2, 3, 2, 2, 3, 2, 3, 3, 2, 3) | HELD. Not used: the air mattress and paint tray read as clutter in a work photo; the clean exterior photo (pg-08) takes the third work slot |
| pg-03 (drywall) | 1200x736 | Drywall and taping in progress: new boards, taped seams, work light on a stand, buckets at the floor edge | 23 (2, 3, 2, 2, 2, 2, 3, 2, 2, 3) | Work, wide |
| pg-08 (exterior) | 1200x900 | White-sided house exterior, white doors and grey foundation, stone walkway, summer lawn, blue sky | 26 (2, 3, 3, 3, 3, 2, 3, 3, 3, 2) | Work, wide 4:3. Backed by F22 (listing service list and the shop's own gallery) |
| pg-01 | 1200x675 | Stock paint splash graphic with a photo inside | reject | Not the shop's work (stock graphic); relevance 0 |
| pg-05 | 625x625 | Pic Collage before/after with text overlay and "PIC•COLLAGE" watermark | reject | Low resolution, third-party watermark, text overlay; resolution and sharpness 0 |
| pg-07 | 1200x1200 | Before/after collage in rounded white frames with a plywood floor and tools in the after shot | reject | Collage, rounded frames, clutter; composition 1, relevance 2, total under 18 |

Used: 4 of 8 (hero pg-06, work hall pg-02, work drywall pg-03, work exterior pg-08), each once, no captions, one grade. Held: 1 (pg-04). Rejected: 3 (pg-01, pg-05, pg-07).

- Grade: one grade for every kept photo, `starters/photo-grade.mjs`, strength 0.8, WebP quality 80.
- Crops (20 percent area each, focus recorded in the build script):
  - hero desktop: pg-06 box 63,84 1074x1432 (centre); hero phone: pg-06 box 63,250 1074x806 (upper-middle so windows, walls and chandelier stay in frame).
  - work hall: pg-02 box 63,84 1074x1432; work drywall: pg-03 box 63,28 1074x560 (537x280); work exterior: pg-08 box 126,30 1074x740 (537x370; pass 1 tighter crop cuts the parked car sliver and most of the lawn). All capped at 537 CSS px so each is at least 2.00x at DPR 2.
  - og: photo-06 box 0,300 1200x630, no resize, 1200x630 JPEG, quality 80.
- Coverage at DPR 2, measured in the browser (1074-wide crop files): hero 1440: 537 CSS, 2.00x; 1200: 489, 2.20x (height-capped for an 800 px window); 1024: 450.5, 2.38x; 900: 396, 2.71x; 768, 699: 537, 2.00x; 390: 350 (phone crop), 3.07x; 375: 335, 3.21x. Work photos: 1440 537, 2.00x; 1200 534, 2.01x; 1024 455.7, 2.36x; 900 400.5, 2.68x; 768, 699: 537, 2.00x; 390 350, 3.07x; 375 335, 3.21x.

## 3. Reference (one model, opened 2027-01-02)

Model: **UNION©**, https://unionconstruction.ca/, Awwwards Site of the Day, 18 September 2021 (`https://www.awwwards.com/sites/union-c`), award checked on the Awwwards page 2027-01-02. Live at 1440 and 390 (HTTP 200). A Quebec renovation and tile contractor: a trade people call. Note: it was cited once as a research note for Artisan Tile; it has not been a model for any built page in `ledger.md`.
One idea: a full black field with pale blue-grey type, where the name is set at a monumental scale and the facts sit in small, widely spaced columns around it; every section starts with a two-digit chapter label in the left margin and a large sentence in the middle.
Notes from the opened site (1440 full page and 390):
- Palette: pure black `#000000` field, pale steel blue-grey `#CBD1DB` text. One more tone: a monochrome photo tile. No accent colour.
- Type: one neo-grotesk (Neue Haas Grotesk Display) in two sizes only: body and labels 13 to 14 px, lead statements 32 px, the wordmark about 360 px wide across the screen. Small caps-free, normal case, light weight.
- Layout and rhythm: a 7-column grid on black. First screen: tiny logo top-left, nav links at 14 px in a wide row, phone, email, address and licence number in a narrow right column; a huge wordmark spans the bottom edge. Chapter 01: "01" and "À propos" labels left, a 32 px lead paragraph mid-left, a rounded photo tile right, two small 14 px columns below. Chapter 02 services: number, heading, three service entries each with a 32 px name and a small paragraph. Chapter 03 work: photo tiles. Chapter 04 contact: owner name, trades, then a giant display phone number split over lines with "Estimation gratuite" and the address.
- Design idea copied: the monumental wordmark as the hero (type-led, no full-bleed photo), the wide-spaced grid of small factual columns, the numbered chapter labels, the giant display phone at the close.
- Not copied: its code, French copy, photos, logo, licensed Neue Haas Grotesk, rounded photo tiles, its scroll-jacking.

Runners-up (all checked on Awwwards 2027-01-02, all live at 1440 and 390):
- Æbele Interiors, https://aebeleinteriors.com/, Awwwards SOTD 19 Oct 2020. Live. Lost: luxury interiors studio in Belgium, not a trade people call; its look is calm luxury, wrong tone for a working painter.
- The Fitouter, https://thefitouter.com/, Awwwards Honorable Mention 6 Dec 2025. Live. Lost: German interior design and fit-out studio for hotels and offices; content and customer are not Dave's.
- Jova Construction, http://jovaconstruction.com/, Awwwards SOTD 4 Nov 2014. Lost: 2014 site, older interaction model and a construction company, not a painter; the 2021 UNION© site is the closer, sharper model.
Also looked and rejected: Awwwards nominees Master Choice Painters (Nov 2025), Clean Lines Painting (Dec 2026), BAM Rénovation (Jan 2024) and AllHaus (Sep 2026) are nominees only, not winners, so they fail the bar.
Local competitor checked for customer expectations only: no Dave's website exists; the Facebook page is the only current web presence.

## 4. Design lock (written before page code)

Direction: **E typographic / brand-led**, **F asymmetric / architectural** supporting. Why E: the shop has no sign, logo or vehicle image, the name is a person's name ("Dave's"), the strongest brand asset is the name itself and the work is plain, strong interior surfaces; the UNION© model is a type-led hero and shows the way. Why F: the room photos are full of strong straight edges (stair spindles, ceiling lines, door frames, tiled floor), so a hard asymmetric grid suits the work. Painting trade check: J&J Painting is A editorial (cream, serif), Blueprint Painting is C service-led (paper with blue docket); E type-led on black + F has not led a painting page.

Type:
- Display: **Schibsted Grotesk 800** (latin woff2, OFL). Not used on any page in the ledger. Carries the giant "Dave's" wordmark, section headings, service names, the phone display and the footer name.
- Body: **IBM Plex Sans 400 and 600** (latin woff2, OFL). Not used on any page in the ledger (only IBM Plex Mono appears, as labels on other shops). Body, leads, buttons and labels.
- Scale as built: hero wordmark clamp(72px, 11.6vw, 180px) (mobile clamp 64px, 19.5vw, 148px); h2 clamp(34px, 3.7vw, 58px); why h2 clamp(30px, 3.2vw, 50px); service h3 clamp(25px, 2.4vw, 38px); lead 18 to 21px; body 18px; labels 16px uppercase; phone display clamp(36px, 4.5vw, 66px). No type under 16px.

Colour (from UNION© and the shop's photos):
- Cut-in Black `#0E1012` field (UNION©'s black field, matched to the stair spindles and chandelier in pg-02 and pg-06).
- Pale Steel `#CBD1DB` on black (UNION©'s text colour; 12.8:1 on #0E1012).
- Wall White `#F4F0E8` from the trim and ceilings in pg-02, pg-04 and pg-06.
- Greige `#DDD5C8` from the painted walls in pg-06 and pg-04.
- Slate `#1B2A35` footer ground, deepened from the sky and roof shadow in pg-08.
- Sky `#2E6FA8` accent, from the sky in pg-08 and the tape blue of the trade, deepened to pass contrast (white on sky 5.3:1; sky on wall white 5.0:1; sky on black 3.6:1, so on black the accent is used as a fill behind white text only).
- Muted on light: `#57534B` (6.8:1 on wall white, 5.3:1 on greige). Muted on black: `#A8B1BD` (8.4:1 on #0E1012).
- Accent jobs: hero Call button, section 2 mark, phone underline at the close, focus ring. One accent appearance on the first screen (the Call button).

Ground and composition rhythm (no ground or composition more than twice, none consecutive):

| # | Ground | Composition | Copy and content |
|---|---|---|---|
| 1 | Cut-in Black | E/F hero: tiny top bar; left column label, giant "Dave's" wordmark with "Painting & Renovations" under it, one line, Call button, rating; 3:4 notched photo block right (537 CSS max, 2.00x at DPR 2) | "Painter, Milton"; h1 "Dave's Painting & Renovations"; "Painting, drywall, taping and ceiling repairs."; "Call (905) 599-9399"; "5.0 from 66 Google reviews" |
| 2 | Wall White | Service rows: 5/7 split, sky mark above the heading, four plain rows with display names and one line each, no rules, no numbers, no cards | "What Dave does."; "Painting, drywall and taping, from a patch to a whole room." (F7); rows: Interior painting / Drywall, taping and repair / Popcorn ceiling removal / Exterior painting and siding |
| 3 | Greige | Photo grid capped at 1102px: two columns of 537 max; left column drywall wide (537x280) over exterior wide (537x370); right column stairwell tall (537x716), bottom aligned; one column at 900 and under, order hall, exterior, tape | "Recent work." and three photos: stairwell, exterior, drywall in progress |
| 4 | Cut-in Black | Reviews A + one sourced line: heading and a short statement left, verbatim quote right in IBM Plex Sans 600 at 21 to 26px, attribution under it | "Dave does the drywall and the paint."; "Repeat customers call him back for drywall, taping, popcorn ceilings and paint."; Gary Camara Google review, September 2025 |
| 5 | Wall White | Contact B phone as display with a 6px sky border under it; left phone, line and area; right address, directions, hours schedule | "Call Dave."; (905) 599-9399; "Tell Dave the size of the room and what needs paint or repair."; "Milton, Oakville, Burlington and Hamilton."; address, Directions, hours |
| Footer | Slate | Identity strip: name left, phone and links right, one line | "Dave's Painting & Renovations"; "Painter in Milton, Ontario"; phone; Facebook; Instagram; Back to top |

- Default pattern reasons: none used. No cards, no 01/02/03 rows (the section labels are plain words, not numbers), no checkmark bullets, no "Why Choose Us" (the review band heading is a customer's own sentence), no icon rows, no alternating rows.
- Seams: every seam is a ground change (black to wall white to greige to black to wall white to slate). No hairlines; one sky 56x4 mark in section 2, one in the footer.
- Motion: page has no animation; no JavaScript.
- Deliberately left out: the second quote (dave schultz, Jan 2024) to stay inside the 200 to 260 word budget and keep one strong proof; that quote is recorded in F16. Also left out: the second town after "G" in the Facebook intro, years in business, WSIB, insurance, free estimates, prices, owner legal name, email.

## 5. Copy deck (visible words)

Hero: top bar "Dave's Painting & Renovations", "What Dave does", "Work", "Call", "(905) 599-9399"; "Painter, Milton" / "Dave's Painting & Renovations" / "Painting, drywall, taping and ceiling repairs." / "Call (905) 599-9399" / "5.0 from 66 Google reviews".
What: "What Dave does." / "Painting, drywall and taping, from a patch to a whole room." / "Interior painting" "Walls, doors, trim and ceilings." / "Drywall, taping and repair" "New drywall, mudding, taping and priming, including patches and water damage." / "Popcorn ceiling removal" "The popcorn comes off. If the drywall under it needs repair, Dave fixes that too." / "Exterior painting and siding" "House exteriors, doors and trim."
Work: "Recent work." and three alt texts (no visible captions).
Why: "Dave does the drywall and the paint." / "Repeat customers call him back for drywall, taping, popcorn ceilings and paint." / Gary Camara, Google review, September 2025, quote verbatim.
Visible words, counted in the browser as body innerText: 238 at 1440, 227 at 375 (inside the 200 to 260 window).
Visit: "Call Dave." / "(905) 599-9399" / "Tell Dave the size of the room and what needs paint or repair." / "Milton, Oakville, Burlington and Hamilton." / "Address" / "Hours" / "Monday to Friday" "7 AM to 6 PM" / "Saturday and Sunday" "Closed" / "Get directions" / "Message on Facebook".
Footer: "Dave's Painting & Renovations" / "Painter in Milton, Ontario" / phone / "Facebook" / "Instagram" / "Back to top".
Skip link (visible on focus only): "Skip to content".
## 6. QA record (local, 2027-01-02)

- Layout at 1440, 1200, 1024, 768, 699, 390, 375: no sideways scroll (scrollWidth equals innerWidth at each, sampled during load), zero console errors, zero failed requests, zero external requests, fonts loaded (Schibsted Grotesk 800, IBM Plex Sans 400 and 600), all four images loaded (the OG card returns 200 separately).
- First screen: Call button bottom 806/900 at 1440, 744/800 at 1200, 654/768 at 1024, 798/1024 at 768, 788/900 at 699, 580/844 at 390, 565/667 at 375. Phone also sits in the top bar at 900 and up; on phones the Call button is the phone.
- Type: no text under 16px at any width; body 18px. Taps: all links and buttons 44px or more high and 44px or more wide at every width.
- Coverage at DPR 2: lowest 2.00x (hero and all three work photos at 1440); phone hero 3.07x at 390; see section 2.
- Thumbnail: `thumbs/daves-painting.jpg`, 500x312, first screen at 1440x900, quality 82.
- Copy scan on live visible text: 238 words at 1440 and 227 at 375; ASCII only; 0 en or em dashes; 0 exclamation marks; 0 emoji; 0 banned words; "5.0" once; no date stamps.


## 7. Critic passes (2027-01-02)

### Pass 1 (live build b9a0bb4)

- Design critic: 8.4 out of 10 (84/100). Copy and facts critic: 8.9 out of 10 (89/100). Technical critic: 9.2 out of 10 (92/100). All three below the 95 gate; no critical failure.
- Fixed after pass 1: (1) What section heading block centred against the four service rows (align-items:center, section padding 64 to 108px). (2) Exterior photo re-cropped to box 126,30 1074x740 (car sliver and most of lawn gone); drywall photo re-cropped to box 63,28 1074x560 to cut floor clutter; work grid capped at 1102px so the gutter stays 24 to 28px at 1440. (3) Why section: heading now the shop's own statement "Dave does the drywall and the paint."; quote set in IBM Plex Sans 600 at 21 to 26px; no repeated sentence. (4) Phone underline replaced with a 6px sky border (unbroken). (5) Call hover #265F92 (6.7:1). (6) h1 spans separated for screen readers. (7) Mobile: photo block aligns to the copy gutter at every width; work order hall, exterior, tape (finished rooms first). (8) Copy: hero lead "Painting, drywall, taping and ceiling repairs."; What lead "from a patch to a whole room"; exterior row scope "House exteriors, doors and trim." (9) Skip link, touch-action, active states, headings text-wrap:balance, external links open in the same tab. (10) Dead CSS removed (unused token, border reset, reduced-motion no-op).
