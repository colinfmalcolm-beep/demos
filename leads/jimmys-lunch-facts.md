# Jimmy's Lunch (jimmys-lunch) facts record

Pilot 3 of 3, built 2027-01-01 under the 31 Dec 2026 system.
Page: `looks/jimmys-lunch/pilot/` (preview only; nothing published, nothing in `exports/`). Full-screen hero test variant: `looks/jimmys-lunch/hero-full/` (preview only; section 9).
Listing checked: 2026-12-31. Sources: Google Maps / Google Business Profile listing for Jimmy's Lunch; listing photos; listing reviews; Google search; direct domain checks; repo ledger.

## 1. Business choice and evidence

- Sector: hospitality. Trade: breakfast and lunch counter (small diner / lunch counter), owner-operated, walk-in.
- Chosen: **Jimmy's Lunch**, 297 Victoria St N, Kitchener, ON N2H 5E2.
- Google rating: **4.5 from 383 reviews** (listing, 2026-12-31). Meets 4.5+ and 15+ reviews.
- Not on the skip list: no "jimmy" in `docs/system/`, `leads/`, `looks/` or `exports/` before this build. Ledger has 61 existing rows and no cafe, diner, lunch counter, bakery or restaurant row. Not Kestrel Bakery, The Patch or Rumours Vintage.
- Why this one: the strongest literal lunch counter in the four cities. A three and a half hour weekday window, cash only, a flat-top, a long chrome-stool counter, red tables, a checkerboard floor, Marilyn and Elvis on the walls, a cook who looks up at the camera, 383 reviews and no website.

### Website check (2027-01-01, curl with desktop Chrome UA, DNS lookup)

- Listing website field: **empty**.
- `jimmyslunch.ca`: does not resolve (curl code 000).
- `www.jimmyslunch.ca`: does not resolve (curl code 000).
- `jimmyslunch.com`: does not resolve (curl code 000).
- `https://www.jimmys-lunch.hey-restaurants.com/`: HTTP 200, third-party auto-generated page. Generic template text and unrelated footer links (Silo 5). Not the owner's site.
- `https://www.facebook.com/pages/Jimmys-Lunch/1000850709971241`: real Facebook page, HTTP 200 when checked earlier; a fresh curl on 2027-01-01 returned 400 (bot response). Used only in JSON-LD `sameAs`.
- Result: **no website at all**. Page built from the listing.

### Skipped candidates reviewed

Puffle Cafe (Guelph, 4.8 / 1067, no site), Starberry Cafe (Guelph, 4.7 / 421), Red Eye Cafe and Donuts (Cambridge, 4.7 / 936), plus the Maps searches saved in `work/`. Jimmy's Lunch won on trade fit and photo strength.

## 2. Facts ledger

| ID | Fact | Value | Source |
|---|---|---|---|
| F1 | Name | Jimmy's Lunch | Google listing 2026-12-31; lettering in listing photos |
| F2 | Category | Restaurant (breakfast and lunch counter) | Google listing |
| F3 | Address | 297 Victoria St N, Kitchener, ON N2H 5E2, Canada | Google listing |
| F4 | Phone | +1 519-743-4945, shown as (519) 743-4945 | Google listing |
| F5 | Hours | Mon to Fri 9:30 AM to 1 PM; Sat and Sun closed | Google listing weekly hours 2026-12-31 |
| F6 | Holiday note | New Year's Eve and New Year's Day might affect these hours | Google listing notice 2026-12-31 |
| F7 | Rating | 4.5 from 383 Google reviews | Google listing 2026-12-31 |
| F8 | Payment | Cash only, no debit or credit | Listing attributes and review topics ("cash only"); SubaruBOY review |
| F9 | Foods | Eggs, omelets, ham, home fries, bacon, sausage, toast, beans, coffee, BLT. No menu and no prices are published | Listing topics (home fries, unlimited toast, BLT), listing dish mentions, reviews (ham omelet, home fries, side of bacon, fresh coffee, three coffee top ups) |
| F10 | Website | None (listing field empty; domains do not resolve; third-party template page only) | Domain checks above |
| F11 | Place data | Place ID ChIJCekrE5H0K4gRrx7_l_RroUY; lat 43.4577006, lng -80.4845852 | Google listing |
| F12 | Room | Long counter with round chrome stools, shelves, posters (Marilyn, Elvis, James Dean), chalkboard, Betty Boop figure, red tables, chrome-edged chairs, checkerboard floor, red fridge, flat-top | Listing photos p03, p01, p00, j02, j28, j20, j13 |
| F13 | Awning | Red and white striped awning with a Jimmy's Lunch sign on Victoria Street North | Listing photos j31, j32 (not used on the page) |
| F14 | Walk in | Customers seated at tables and the counter in several listing photos; no booking system found | Listing photos j02, j23, j28; listing |
| F15 | Reviews used | Em Pea; SubaruBOY; Daniel "Spanish" Molina; Cathy Clarridge (5 stars each; verbatim, trimmed with "..." only) | Google listing reviews 2026-12-31 |
| F16 | SameAs | Google Maps listing; Facebook page | Listing; website check |

### Conflicts and things left off the page

- Accessibility: the current listing says wheelchair accessible entrance and seating; a Google snippet from 2026-11-05 said none; LocalWiki says steps and no ramp. Left off the page and JSON-LD.
- Hours: LocalWiki says 8 AM to 2 PM and MapQuest / Restaurantji mention Saturday hours. The live listing on 2026-12-31 says Mon to Fri 9:30 AM to 1 PM, Sat and Sun closed. Listing wins.
- Photo j30 shows an old window sign reading "OPEN 7 DAYS". It contradicts the listed hours, so it is not used.
- Founding year 1949 appears only on LocalWiki. Not used.
- Menu sheets with prices are visible on the table in photo j28. Not transcribed; no price appears on the page.
- No menu or prices are published by the business; the food list uses only foods named in the listing and reviews, with no prices.
- Facebook page returned 400 to a fresh curl on 2027-01-01 (bot response); it was 200 when first checked and is a real profile, kept in `sameAs` only.

## 3. Photo work

All photos are from the business's own Google listing (33 customer and owner-featured photos j00 to j32, plus 4 owner-featured photos p00 to p03; saved in `work/raw/jimmys-lunch/`, 37 total). Full-size files were downloaded and inspected. Score is the 10-criterion score in `04-photography.md` section 2, 0 to 3 each, 30 total.

### Score sheet (kept photos)

| File | Real px | What it shows | Score /30 | Decision |
|---|---|---|---|---|
| j20 | 4032x3024 | Cook in black cap and shirt looks up from the flat-top; eggs, bacon, hash browns, yellow egg wash, red glow, diamond steel back | 29 | **Hero** (score 24+, direction fit 5/5) |
| p00 | 3648x2736 | Dining room with a red fridge, shelves of books, statuettes and model cars, red vinyl booth and chrome-edged tables; no guests | 23 | S4 regulars photo (guest-free room; j28 not used) |
| p03 | 4080x3064 | Long counter, round stools, shelves, chalkboard, Betty Boop | 25 | S2 counter feature, bleeds left |
| p02 | 3000x4000 | Plate: eggs, sausages, home fries, toast, coffee | 26 | S3 tall plate, bleeds right |
| p01 | 2160x3840 | Checkerboard table, red chairs, counter behind | 25 | S2 tall inset |
| j02 | 4032x3024 | Red table: ham and eggs, home fries, toast, orange juice, red chairs | 28 | S3 lower photo, crosses into S4 |
| j13 | 4032x3024 | Painted sign: Come in, We're Open, warm lamp | 28 | S5 sign photo |

Count scored 24 or more among the six other kept photos: 6. S4 uses p00 (23/30), the already-scored guest-free room with the red fridge: the j28 table-of-regulars photo (26) shows identifiable customers, two of them children, and the owner has not approved it. Strongest photo: j20, hero. Its natural role is the first screen, because the cook, the flat-top and the food are in one frame.

### Rejected (selection)

- j28 long table of regulars (26): shows about ten customers, two of them children, faces clear enough to identify on a public page; not used because the owner has not approved it. Menu sheets with prices are visible on its table; not transcribed. Red fridge sampled from p00 for the accent colour.
- j01 owner breakfast plate (23), j24 omelette (23): both good, close to p02; used p02 for its taller frame.
- j31, j32 storefront with red and white striped awning: the fact source for the awning; rejected because a man's face fills the frame and the sign is clipped.
- j30 window sign "OPEN 7 DAYS": contradicts listed hours.
- j23 family portrait (22): busy; j03 (21): cutlery and hands clutter; j05, j06 poster wall (19): cluttered, no subject; j04, j18, j19, j25, j22, j29, j07, j11, j12, j17: below 24 or duplicates.

### Crop and export record

Tool: `tools/photo/photo.mjs` (crop 25 percent of area, aspect kept, focus point kept), grade `starters/photo-grade.mjs` with **strength 1** on every photo. Note: the tool uses `sharp().autoOrient()`, which needs sharp 0.34 or later; sharp 0.34.5 was installed in `work/` to run it (the repo `starters/package.json` pins ^0.33.5, which does not have `autoOrient`). No repo tool was edited.

| Output stem | Source | Focus | Crop box (px) | Crop size | Crop % | Widths exported |
|---|---|---|---|---|---|---|
| hero-stove-*.webp | j20.jpg | 100,50 | x540 y203 | 3492x2619 | 25 | 1450 (162 KB), 820 (67 KB), 560 (37 KB) |
| counter-*.webp | p03.jpg | 50,50 | x274 y205 | 3534x2653 | 25 | 1320 (151 KB), 1100 (117 KB), 620 (46 KB) |
| tables-*.webp | p01.jpg | 50,55 | x145 y283 | 1871x3326 | 25 | 1240 (171 KB), 1000 (135 KB), 760 (100 KB), 620 (78 KB) |
| plate-*.webp | p02.jpg | 50,50 | x201 y268 | 2598x3464 | 25 | 900 (100 KB), 760 (77 KB), 560 (48 KB), 400 (28 KB) |
| red-table-*.webp | j02.jpg | 50,50 | x270 y203 | 3492x2619 | 25 | 960 (43 KB), 760 (33 KB), 560 (23 KB), 400 (16 KB) |
| regulars-*.webp | p00.jpg | 50,50 | x245 y184 | 3159x2369 | 25 | 1240 (146 KB), 1000 (105 KB), 760 (69 KB), 480 (33 KB) |
| open-sign-*.webp | j13.jpg | 50,50 | x270 y203 | 3492x2619 | 25 | 1100 (36 KB), 760 (22 KB), 500 (12 KB) |

- S4 photo source changed from j28 to p00 after the five-critic panel: p00 was already scored 23/30, is cropped to the same 4:3 frame and exported at the same widths, and has no guests. j28 is not used on the page.
- `og.jpg`: 1200x630, 91 KB, from the graded hero crop, top-anchored so the cook's face and the griddle stay whole.
- Every photo is used once and has no caption. Alt text describes each photo.
- Shown size against real pixels is in section 8 (QA).

### Palette (sampled from the shop's own photos, mean colour in brackets)

| Token | Hex | Source |
|---|---|---|
| paper | #F6EEDF | cream wall and ceiling (p00 #AD998E, p03 #8C8276), lifted to paper |
| red | #B0271E | red fridge in p00 (#982822), lifted for screen contrast |
| red deep (hover) | #8E1D16 | same family, darker |
| ink | #221B17 | black shirt in j20 (#272220) |
| ink soft | #4E4239 | warm brown-grey text |
| charcoal | #1D1815 | j20 shirt #272220, darkened for the dark band |
| cream / cream hi | #F4E9D6 / #F8F0E2 | paper family for text on red and charcoal |

Contrast (computed): ink on paper 14.7:1; ink-soft on paper 8.4:1; red on paper 5.8:1; cream on red 5.5:1; cream-hi on red 5.9:1; cite #F1E2C8 on red 5.2:1; button text #FFF7EA on red 6.3:1; cream on charcoal 14.6:1; #D9CBB2 on charcoal 11.0:1. No text sits on a photo.

### Fonts

- Display: **Alfa Slab One 400**, `assets/fonts/alfa-slab-one-400.woff2`, 19,792 bytes, OFL in `OFL-AlfaSlabOne.txt`.
- Body: **Libre Franklin variable 100 to 900**, `assets/fonts/libre-franklin-var.woff2`, 30,272 bytes, OFL in `OFL-LibreFranklin.txt`.
- Both self-hosted, `font-display: swap`; only the display font is preloaded. Neither face is in `ledger.md`.

## 4. Design strategy (written before code)

### Design strategy: Jimmy's Lunch (jimmys-lunch)

- Trade and town: breakfast and lunch counter, Kitchener, Ontario (297 Victoria St N).
- What the customer is really buying: a fast, generous diner breakfast in a room that has not changed, cooked on the flat-top in front of the seats, with coffee topped up.
- Customer type: walk-in. Trades and office workers at lunch, regulars of 25 years, families, people looking for a cheap hot breakfast before 1 PM.
- Main conversion goal: get the door. Directions as the primary action, phone tap as the second, hours and cash only stated where a phone reader checks them.
- Existing brand evidence: no logo or website. Real equity is in the room and the lettering: painted "Come in, We're Open" sign, red and white striped awning, red tables, red fridge, checkerboard, chrome stools, Alfa-slab style poster lettering on the walls.
- Photo supply: 6 photos scored 24 or more, plus p00 (23) for the regulars room (37 on the listing). Kinds: cook at the flat-top (hero), counter, tables, two breakfast plates, red table with a diner, window sign, and the guest-free dining room with the red fridge (p00). The j28 table-of-regulars photo (26) is left off: it shows identifiable customers, two of them children, and the owner has not approved it. Strongest photo j20, natural role the first screen. Gap: no clean shopfront shot without a face in it, so the awning is a sentence, not a photo.
- Strongest services and the proof for each: eggs and omelets (review and photos), home fries, bacon and sausage (photos, review), coffee with top ups (two reviews), toast and beans (photos, listing topics), BLT (listing topic). No prices exist.
- Local competition leads with: brand-splash heroes, generic welcome copy, icon service cards (Korner Kitchen), washed-out food photos, keyword titles and broken mobile width (Mel's Diner). Our opening: one extraordinary real photo of the cook, a guest-check ticket with hours, rating and Directions, the real room, and a working 390 layout.
- Personality (one line, from evidence): loud, warm, old-school, unpretentious; a red vinyl booth of a website.
- Anti-goal: this page must not look like a template diner site (Korner Kitchen) or a broken chain site (Mel's Diner), and not like the cream-serif editorial pages built earlier this week.
- Direction hypothesis: D experience-led primary, A editorial supporting.

### Direction choice

- **Chosen: D experience-led primary, A editorial supporting.** Gates: hero photo j20 scores 29/30 with direction fit 5/5; walk-in experience business (cafe / lunch counter); 6 photos scored 24 or more plus the guest-free room photo p00 (23). D makes the visitor feel the room before arriving. A supports the middle: ticket overlay, big pull quotes, editorial menu.
- Rejected A primary: the page sells the room and the ritual more than the food alone; A would flatten the people section.
- Rejected B portfolio-led: not finished works or jobs; the room and the plate are one place, and a grid would make the photos small.
- Rejected C service-led: the shop publishes no menu, prices, booking or delivery; a service layout would be empty or invented.
- Rejected E typographic: the hero photo is the best asset; type alone would hide the cook and the food.
- Rejected F asymmetric: geometry exists (checkerboard), but the room is curved, crowded and warm, not sharp and architectural.
- Rejected G minimal: the place is loud and full; minimalism would hide the character.
- Rejected H traditional: a heritage angle needs a founding year, and the only one found (1949) is unverified; nostalgia props are banned.

### Ledger repeat check (run 2027-01-01; `ledger.md` not edited because the brief forbids editing `docs/system/`)

- Trade: no hospitality row exists in `ledger.md` (no cafe, diner, lunch counter, bakery or restaurant). No trade conflict.
- Fonts: active rows use Big Shoulders Display, Gloock, Zilla Slab, Rozha One, Darker Grotesque, Bricolage Grotesque for display; Public Sans, Plus Jakarta Sans, Atkinson Hyperlegible, Funnel Sans, Radio Canada, Hanken Grotesk for body. Alfa Slab One and Libre Franklin are not used.
- Palette: active rows use paper #F3EEE4, #F8EAE3, #F7F1E4, teal #0E3B3D and wine #7A2233, honey #CE9550, #F2ECDF and tile teal #3D7885. Jimmy's #F6EEDF cream, #B0271E diner red and #1D1815 charcoal are not used; no active row has a red accent.
- Direction: the six active new builds use B, A, C, E, E, F as primary. D has not been primary; it was supporting only on Paradise and Happy ST Nails. D appears once.
- Hero composition: "photo cover with overlapping paper ticket" has not been used. Active heroes: split type left and photos right, framed photo on a field, service-led split, flat teal poster, flat honey field, asymmetric split.
- Gallery arrangement: active rows use triptych, line-art grid, proof sheet, bridal lead, two photos, six-photo set. Room spread with a bleed photo and a tall inset is new.
- Service / food presentation: active rows use ruled phone menu, ruled service list, docket, brow list, floor rows, bathroom blocks. Ruled editorial food menu with no prices is new.
- References: none of the five reference sites appears in the ledger reference column.
- Result: clear. No conflict. Ledger row proposed at the end of this file for the owner of `ledger.md`.

### Panel moves avoided, and why

| Move the panel named | What this page does instead | Why |
|---|---|---|
| Small square before each kicker | Plain uppercase 16px label, no mark or square | The room already has enough pattern; a repeated square is a template tell |
| Business name in the top bar and again as the h1 | Top strip carries hours (and phone on desktop), never the name; the name appears once as h1 in the ticket, and once as the footer wordmark | A visitor on a phone needs the hours, not the name twice |
| One big review plus two small reviews | Reviews are woven: one quote in the room (margin), one in the food story (under the plate), and in S4 one large quote alone on the charcoal band with a plain reviews link | Each quote proves the section it sits in; no review wall |
| Identical photo boxes at phone width | Every photo has its own phone shape: full-bleed 4:3 hero, full-bleed counter, 58vw tall checkerboard, 78vw right-bleed plate, 86vw red table crossing into the dark band, full-bleed dining-room photo (p00), full-bleed sign | The photos are the design; equal boxes make them wallpaper |
| "Photos from the company's Google listing" line | No provenance line on the page; sources live in this file and the page comment | Visitors do not need research notes |
| Two-column close with hours parked on the right | S5 closes with big "Come in." and the sign photo, then a full-width three-cell hours strip, then two ruled door cells (The door, Good to know) and a full-width action row with Directions and phone | Hours are what a phone reader checks; they get a full-width strip, not a side column |

### Design brief

- Trade / town: breakfast and lunch counter, Kitchener, Ontario.
- Customer's job in one sentence: eat a hot diner breakfast before 1 PM on a weekday and find the door without a website.
- Main conversion goal: Directions; second, tap to call.
- Proof that exists: 4.5 from 383 Google reviews; verbatim reviews (three quoted on the page: Em Pea, SubaruBOY, Daniel "Spanish" Molina); 37 listing photos; cash only; three and a half hour weekday window.
- Photo supply: 6 scored 24 or more, plus p00 (23) for the S4 room; hero j20 (cook at the flat-top).
- Primary direction: D experience-led, because the room and the cook are what customers buy and the photos are strong. Supporting mode: A editorial (ticket, pull quotes, ruled menu).
- Anti-goal: not a template diner site, not a chain page, not a cream-serif editorial page.
- Core hero pattern: photo cover with an overlapping paper guest-check ticket.
- Service presentation: 1 A editorial ruled menu, no prices.
- Gallery arrangement: 2 B one view per beat (counter, then checkerboard inset).
- Reference sites opened 2027-01-01: Bernice Bakery, Delta Cafes, Cafe Binocle, Korner Kitchen, Mel's Diner.
- Ledger repeat check: clear.
- Type and colour: Alfa Slab One 400 + Libre Franklin variable; #F6EEDF paper, #B0271E red, #221B17 ink, #1D1815 charcoal.

## 5. Copy deck (owner's voice; every line sourced)

No line describes the block below it. No dashes, no exclamation marks, no emoji, no banned words. Curly quotes and apostrophes are HTML entities; source file is pure ASCII.

| Where | Line | Fact |
|---|---|---|
| Top strip | Mon to Fri, 9:30 AM to 1 PM | F5 |
| Top strip (desktop) | (519) 743-4945 | F4 |
| Skip link | Skip to content | n/a |
| S1 label | Kitchener, Ontario | F3 |
| S1 h1 | Jimmy's Lunch | F1 |
| S1 lead | A small breakfast and lunch counter on Victoria Street North. The cook works the flat-top in the same room. | F2, F3, F12; "small" from Em Pea review |
| S1 rating | 4.5 from 383 Google reviews | F7 |
| S1 actions | Directions / or call (519) 743-4945 | F3, F4 |
| S2 label, h2 | The room / One room, one long counter. | F12, p03 |
| S2 paragraph 1 | Chrome stools line the counter. Behind it are the shelves, the posters and the flat-top. Marilyn and Elvis watch from the walls. | F12; p03, j20, j05, j06 |
| S2 paragraph 2 | Red tables, chrome-edged chairs and a checkerboard floor fill the rest of the room. | F12; p00, p01, j02 |
| S2 quote | "Its small and cozy, with neat decor. The food is cheap and tasty and they have very sweet staff. Waitress was so attentive and we never had to ask for refills of coffee (we got three top ups). ..." Em Pea, Google review | F15, verbatim trim |
| S3 label, h2 | Breakfast and lunch / Eggs, omelets, home fries. | F2, F9 |
| S3 lead | No menu or prices are published online. | F9 |
| Menu row 1 | Eggs and omelets / Eggs, or an omelet with ham in it. | F9, SubaruBOY review |
| Menu row 2 | Home fries / Home fries, bacon and sausage with eggs. | F9, p02, j02, SubaruBOY |
| Menu row 3 | Toast and beans / Toast with breakfast, and beans on the side. | F9, listing topics, j01 |
| Menu row 4 | Coffee / Fresh coffee, and the cups get topped up. | F9, SubaruBOY, Em Pea |
| Menu row 5 | BLT / A BLT for lunch. | F9, listing topic |
| S3 quote | "I had an egg omelet with ham in it, home fries a side of bacon fresh coffee. ... Bring cash they don't do credit cards or debit cards" SubaruBOY, Google review | F15, verbatim trim |
| S4 label, h2 | The regulars / A room full of regulars. | F14, F15, p00 |
| S4 big quote | "I've been going there for 25 years and it's for sure one of the most popular places to eat breakfast." Daniel "Spanish" Molina, Google review | F15, verbatim trim |
| S4 link | Read the reviews on Google | F7 link |
| S5 h2 | Come in. | j13 sign photo |
| S5 line | Walk in and take a seat. | F14 |
| Hours strip | Mon to Fri 9:30 AM to 1 PM; Saturday Closed; Sunday Closed | F5 |
| Door | 297 Victoria St N / Kitchener, ON N2H 5E2 / Look for the red-and-white striped awning on Victoria Street North. / Cash only. No debit or credit. / Holiday hours can differ. Call ahead. | F3, F13, F8, F6 |
| Close action row (under The door and Good to know) | Directions / (519) 743-4945 | F3, F4 |
| Footer | Jimmy's Lunch / Breakfast and lunch counter, Kitchener, Ontario / 297 Victoria St N, Kitchener, ON N2H 5E2 / (519) 743-4945 / Google listing / Back to top | F1, F2, F3, F4 |

Checks: no em dash or en dash in visible text; no exclamation mark in visible text; no emoji; no banned words ("cheap" appears only inside the verbatim Em Pea quote). No price, no invented year, no accessibility claim, no "best".

## 6. Presentation plan

**Default pattern reasons: none used.** No B1 to B12 pattern is used: no centred hero with a button, no three cards, no three review boxes, no numbered steps, no icon rows, no feature grid, no alternating split run, no why-choose-us, no repeated colour bands, no bullet lists, no about boilerplate, no repeated heading-paragraph-button block.

Presentation choices from `13-presentation-library.md`:

- **11 Trust signals: A, one plain line in the hero.** "4.5 from 383 Google reviews" at 17px in the ticket, once on the page.
- **2 Portfolio and work: B, one job per screen.** Two room views (counter, then checkerboard table) each get their own scale and edge instead of a grid of tiles.
- **3 Reviews: C, review as part of the story** in S2 (room quote in the margin beside the tall table photo) and S3 (food quote under the plate in the right column); **A, one large pull quote on a colour band** in S4 (Daniel "Spanish" Molina at 32px slab on charcoal, with a plain Google reviews line and no second quote). Different shapes in consecutive sections.
- **1 Services menu: A, editorial ruled menu.** A tall display-type label column and one plain sentence per food, no prices because none are published.
- **4 Opening hours: C, hours as a horizontal strip.** Three day cells (Mon to Fri, Saturday, Sunday) on one ruled strip across the full width. Chosen because the hours are short and regular.
- **5 Contact and visit: C, closing composition with the shop mark.** The painted "Come in" sign and a huge "Come in." act as the shop mark above the practical facts; the close ends on a full-width action row with Directions and the phone.
- **8 Location and area: A, address block with a directions line.** Address, postal code and awning landmark in the first door cell; Directions and the phone sit in the full-width action row under the two door cells.

### Page composition plan: Jimmy's Lunch

- Direction / hero pattern: D experience-led primary, A editorial supporting; **photo cover with overlapping paper guest-check ticket**.
- First screen 1440: paper ground; top strip 44px with hours left and phone right; photo j20 bleeds from the right edge (62vw, max 900px) starting at the top strip; paper ticket (max 640px, red top rule, 12px offset shadow) overlaps the photo's left edge and carries label, h1 (75px, two lines), lead, rating line, Directions button and call link. Ticket ends at y 709; first screen 900px tall.
- First screen 390: top strip 44px with hours only at 16px; photo full width 4:3 (390x293) under the strip; ticket pulled up 84px with 14px side margins, red top rule and 8px offset shadow; label, h1 41px two lines, lead, rating, Directions button, call link all end by y 636, inside 390x664.
- Default pattern reasons: none used.

| # | Section and job | Facts | Composition name and how it is built | Presentation choice and reason | Relationship above | Transition out | Ground | Density |
|---|---|---|---|---|---|---|---|---|
| 1 | First screen: show the cook and the room, give hours, rating and the door | F1, F2, F3, F4, F5, F7, F12 | **Photo cover with overlapping paper ticket**: right-bleeding 4:3 photo; left paper ticket with red top rule and offset shadow; top strip above | 11 A rating line; Directions primary | Start | Ticket shadow on paper, right-bleed photo edge; next photo bleeds left | Paper with photo (right bleed) | Full screen |
| 2 | The room: prove the diner interior | F12, F15 | **Room spread**: counter photo bleeds off the left edge (60vw) with label, h2 and two paragraphs in the right margin; below, tall checkerboard photo (300px) with the Em Pea quote in the right margin column | 2 B one view per beat; 3 C review inside the room story | Hero photo bleeds right; room photo bleeds left, same 4:3 crop language | Flat paper to flat red ground | Paper | Half screen + tall beat |
| 3 | Food: what the kitchen serves, no invented prices | F8, F9, F15 | **Red menu band**: label, h2 and lead top left; ruled menu (display label column + one sentence) left; plate photo bleeds off the right edge (3:4) top right; SubaruBOY quote under the plate in the right column of the food grid (max-width 620); red-table photo stays bottom left, pulled down 120px across the band edge | 1 A editorial ruled menu; 3 C review inside the food story | Paper to red flat ground; right-bleed photo becomes right-bleed plate | Lower photo crosses the red to charcoal edge into S4 | Diner red | Full + half + crossing photo |
| 4 | The regulars: people, the 25-year regular, the old-school feeling | F7, F11, F14, F15 | **Dark dining-room spread**: label and h2 bottom-left against the dining-room photo (p00, guest-free, red fridge) bleeding off the right edge; below, the 25-year Daniel Molina quote in slab as the only quote, followed by a plain Google reviews line | 3 A one large pull quote on a colour band | Red-table photo overlaps into the top-left charcoal; label sits low beside the photo | Charcoal to paper with a full-width sign photo | Charcoal | Half screen + quote band |
| 5 | Visit: sign, hours, door, payment, action | F3, F4, F5, F6, F8, F13 | **Window-sign close**: huge "Come in." left on paper, sign photo bleeding right (46vw); full-width three-cell hours strip below; then two ruled cells (The door: address and awning; Good to know: cash only and holiday note) and a full-width action row beneath them with Directions and phone, so the close ends on the action | 4 C horizontal hours strip; 5 C closing composition with the shop mark; 8 A address block with directions line | Charcoal to paper; "Come in." answers the painted sign | Paper to charcoal footer; footer summarises identity | Paper | Half screen + compact bands |
| 6 | Footer: identity and how to check the listing | F1, F2, F3, F4, F7 | **Footer summary grid**: wordmark and one line left, address and phone middle, Google listing and Back to top right | Footer summarises; no presentation repeated | Paper to charcoal | End | Charcoal | Compact band |

- Rhythm strip (composition / ground, in order): photo cover + ticket / paper-photo; room spread / paper; red menu band / red; dark dining-room spread / charcoal; window-sign close / paper; footer summary grid / charcoal.
- Repetition check: consecutive repeats none. Composition used more than twice: none. Ground used more than twice: none (paper twice as a section ground, S2 and S5; charcoal in S4 and the footer; red once).
- Narrative check: beginning: cook, name, lead, rating, Directions; middle: room, then food, then regulars, each with its own photo and its own voice, reviews woven in; end: "Come in.", sign photo, full hours, two door cells, action row with Directions and phone, footer identity.
- Mobile reflow per section: S1 photo, then ticket pulled up 84px; S2 counter full-bleed, copy, 58vw tall table photo, quote; S3 head, 78vw right-bleed plate, stacked ruled menu, quote, 86vw red table crossing into S4; S4 head, full-bleed dining-room photo (p00), big quote and plain reviews link; S5 sign photo full-bleed first, then "Come in.", three-cell hours strip, stacked door cells and a full-width Directions button with the phone below; footer stacked with links in a row.
- Motion used: none. Static page, no script, no transitions, no smooth scroll. Reduced motion is trivially safe.
- Deliberately left out: online menu and prices (none published), booking or ordering (none exists), accessibility claim (sources conflict), founding year (unverified), Facebook link on the page (bot response on fresh check), parking or transit (not sourced), map embed (weight; Directions link instead), any photo that shows identifiable customers (the j28 table-of-regulars photo is not used; the S4 room photo p00 has no guests), a supporting review box in S4, and the "Visit" label in S5.

## 7. References (all opened live on 2027-01-01 in a cloud Chromium browser at 1440x900 and 390x844; screenshots in `looks/jimmys-lunch/pilot/notes/references/`, named `<slug>-1440.jpg` and `<slug>-390.jpg`)

### 1. Bernice Bakery, Montreal. https://bernicebakery.com/

- Opened: 2027-01-01, Chromium via cloud browser, HTTP 200, screenshots `bernice-bakery-1440.jpg`, `bernice-bakery-390.jpg`.
- Industry / fit: bakery, Saint-Henri, Montreal; food and walk-in appetite business.
- Layout and section order: full-bleed overhead pastry photo fills the first screen; white display headline "A BAKING LOVE AFFAIR" lower left; pink circular button; next block on cream (#F8F8F2) opens with a teal uppercase statement; pickup day and time, delivery options, newsletter. 107 images.
- Typography: Apfel Grotezk display (~123px at 1440, 66px at 390); balto sans body 17.6px.
- Photography: overhead food close-ups, full-bleed, rich colour.
- Colour: cream #F8F8F2 ground, dark teal ink #112229, pink accent.
- Navigation: small top nav: Cookies, Cakes, About, Wholesale, Contact, Francais.
- Motion: none observed in static capture; page not instrumented for motion.
- **Principle to adapt:** let one full-bleed appetite photo own the first screen, and put the practical "when can I get it" facts directly under or on it.
- What NOT to take: the giant 107-image page, pink pill button, all-caps slogan headline.
- Where it shows up: hero leads with one large real photo (the cook and the flat-top); hours, rating and Directions sit in the first screen ticket.

### 2. Delta Cafes, Portugal. https://deltacafes.com/en

- Opened: 2027-01-01, HTTP 200, screenshots `delta-cafes-1440.jpg`, `delta-cafes-390.jpg`.
- Industry / fit: coffee roaster and brand; chapters of origin and culture.
- Layout and section order: deep brown hero with large cream display line bottom left over a factory / coffee image; chapters below: Coffee Culture, The first Portuguese coffee, origins by country, awards. 165 images.
- Typography: custom delta-season display (77px at 1440, 42px at 390); sans body 16px.
- Photography: cinematic coffee imagery at large scale.
- Colour: deep brown #2B1B14 field, cream text #E3C1AD, red logo.
- Navigation: wide top links and mega menu.
- Motion: hero appears as video; not tested.
- **Principle to adapt:** one deep brand-colour field can carry a whole chapter and reset the page's temperature for the story it tells.
- What NOT to take: video hero, mega-menu, 165 images.
- Where it shows up: S3 full diner-red band and S4 charcoal band, each with one job; colour sampled from the shop's own red fridge and black shirt.

### 3. Cafe Binocle, Montreal. https://www.cafebinocle.com/

- Opened: 2027-01-01, HTTP 200, screenshots `cafe-binocle-1440.jpg`, `cafe-binocle-390.jpg`.
- Industry / fit: small coffee shop with a strong local identity.
- Layout and section order: flat mustard yellow ground; huge wavy wordmark inside a round stamp; illustrated characters below; shop notice (holiday closure with return date); subscription and menu links. 5 images.
- Typography: Assistant body 16px; wordmark as a graphic; no h1 on the page.
- Photography: almost none; illustration and type do the work.
- Colour: flat yellow #FFE26E, ink rgba(18,18,18,.75), red accent.
- Navigation: minimal: subscription, cart count, menu, language.
- Motion: not tested; static capture.
- **Principle to adapt:** a flat ground colour plus a bold lettered mark gives a small shop an unmistakable face, and an honest plain line about holiday closure beats hiding exceptions.
- What NOT to take: novelty wordmark as the whole page, notice pop-up, missing h1.
- Where it shows up: paper and red flat grounds with the Alfa Slab "Jimmy's Lunch" ticket as the mark; the line "Holiday hours can differ. Call ahead." in S5.

### 4. Korner Kitchen, Waterloo. http://kornerkitchen.ca/

- Opened: 2027-01-01, HTTP 200, screenshots `korner-kitchen-1440.jpg`, `korner-kitchen-390.jpg`. Direct local competitor (4.7 from 3,096 on Google, breakfast and lunch eatery, 183 Weber St N, Waterloo).
- Layout and section order: white header with red logo; nav (Home, Gallery, Facebook, Instagram, Delivery, phone 519-578-8555); dark red band with a diagonal white panel holding a flame logo; white "Welcome" block with generic copy and two icon cards (Breakfast, Lunch); FAQ; footer hours. 10 images.
- Typography: Open Sans 14px; no h1.
- Photography: angled food photos (eggs, toast, burger) in the hero; stock-style.
- Colour: red, white, black.
- Navigation: top nav with the phone number always visible.
- Motion: none observed.
- **Principle to adapt:** local breakfast customers look for the phone, the hours and a view of the room right away; keep phone and directions one tap away.
- What NOT to take: brand-splash hero, "passion for serving traditional home style dishes" template copy, icon service cards, angled photo strips.
- Where it shows up: phone and Directions on the first screen and again in S5; copy avoids welcome boilerplate.

### 5. Mel's Diner, Kitchener. https://www.melsdiner.ca/

- Opened: 2027-01-01, HTTP 200, screenshots `mels-diner-1440.jpg`, `mels-diner-390.jpg`. Direct local competitor (4.3 from 3,010 on Google, 645 Westmount Rd E, Kitchener).
- Layout and section order: white header, red script logo, blue ORDER NOW button, social icons, nav row; hero is a washed-out food photo with no headline; short page. 6 images.
- Typography: Arial 10px computed body; no h1; page title keyword-stuffed "best breakfast restaurant kitchener waterloo".
- Photography: soft, washed-out food photo with a white overlay.
- Colour: white, red script, blue button.
- Navigation: long nav (Order, Locations, Menu, Rewards, Reservations, Catering, Contact, E-Gift, Specials).
- Motion: none observed.
- Mobile: broken; scrollWidth 980 at 390 viewport.
- **Principle to adapt:** in this trade the route to call, order or find the door belongs on the first screen; a diner site loses when that route is buried.
- What NOT to take: broken mobile width, washed-out hero, keyword title, 10px text.
- Where it shows up: every required width from 360 to 1440 has zero sideways scroll (measured `scrollWidth <= innerWidth`), one clear Directions button and tap-to-call, and 16px minimum text.

## 8. Technical QA record (2027-01-01)

- Tool: cloud Chromium 159 via Playwright in the Freebuff browser, against the local page served on port 3003 at the chat preview host, with cache busters. Screenshots in `looks/jimmys-lunch/pilot/notes/qa/`.
- Required widths: 1440x900, 1200x800, 390x844, 375x667, all DPR 1. Extras: 390x664 first screen, 390x844 DPR 2, 768x1024, 360x780, 720x900 (200 percent zoom equivalent at 1440), 390 with JavaScript off.
- Limitation: the preview host re-encodes images in transit, so DOM `naturalWidth` values there are proxy-sized. Real pixel widths below come from the exported files and the `currentSrc` variant that `srcset` selected.

| Group | Rows | Result | Evidence |
|---|---|---|---|
| Layout | L1 to L10 | pass | No sideways scroll: scrollWidth 1425 at 1440 and 1185 at 1200 (scrollbar), 390 at 390, 375 at 375, 360 at 360. First screen: h1, rating, Directions and call link end at y 644 at 1440x900, y 523 at 1200x800, y 586 and 636 at 390x844 and 390x664, y 572 and 622 at 375x667. No clipped or overflowing element at any width. 720 wide (200 percent zoom) and 768 wide pass with no overflow. No-JS 390 screenshot identical; all content visible. Console errors 0, failed requests 0, 404s 0 at every width. 1200 full page inspected. |
| Scroll test | S1 to S9 | pass | S1 no B1 to B12 pattern used; plan states "Default pattern reasons: none used". S2 one ruled menu list-style section only. S3 no cards; no block repeated. S4 five distinct section compositions and four distinct below the first screen; no consecutive composition or ground repeat; no ground more than twice. S5 rating once; hours in the top-strip summary and once in the S5 strip; footer omits hours; no full contact block twice; phone repeats only as the primary action. S6 same faces, colours, accent and grade throughout. S7 seams: hero right bleed to room left bleed; paper to red flat; red table photo crossing red to charcoal; charcoal to paper with the full-width sign photo; paper to charcoal footer. S8 S5 closes with "Come in.", hours strip, door docket, one primary action; footer ends on identity. S9 mobile fixes re-tested at all widths. |
| Actions | A1 to A9 | pass | Every phone link is `tel:+15197434945`. Directions link and reviews link returned HTTP 200. Google listing link 200. Internal anchors `#main` and `#top` exist; clicking Back to top set scrollY to 0. No dead or placeholder links. Real phone dialler not tested. |
| Text | T1 to T8 | pass | All visible text 16px or more at every width (measured; zero nodes under 16px). Contrast minimum 5.2:1 (cite on red); body ink on paper 14.7:1; no text over photos. No em or en dash, no exclamation mark, no emoji, no banned words in copy ("cheap" only inside the verbatim Em Pea quote). One h1, four h2 in order. Every image has descriptive alt. No research provenance on the page. |
| Images | I1 to I9 | pass | All 7 images load at every width; lazy images load after scroll. All chosen files are at or above shown CSS width; hero 1.62x at 1440. DPR 2 phone: chosen files are 2.1x to 2.8x CSS width. Hero crop keeps the whole cook and griddle at all widths. One grade (strength 1). Every img has width, height, srcset and sizes. Hero eager with fetchpriority high; the rest lazy and async. All photos from this listing, each used once. |
| Fonts | FT1 to FT4 | pass | Two self-hosted woff2 files (19.8 KB display, 30.3 KB variable body) and two OFL files. Only used weights. `font-display: swap`; only the display face is preloaded. Both fonts report loaded. 50 KB total. |
| Performance | P1 to P9 | pass (P7, P8 not run) | First view measured transfer: 222 KB at 1440, 97 KB at 390 DPR 1, 128 KB at 390 DPR 2 (budget 600 KB). Whole page after full scroll: 575 KB at 1440, 518 KB at 1200, 265 KB at 390 DPR 1, 528 KB at 390 DPR 2 (target 1.0 MB, cap 1.5 MB). Raw file sum at 1440: HTML 31,029 + fonts 50,064 + images 525,130 = 606,223 bytes (592 KB). Hero 162 KB (under 250). All 7 images at 1440 sum to 513 KB (under 900). 11 requests. Gallery images lazy with srcset. Lighthouse and lab LCP/CLS/INP were not run because no local Chrome or Lighthouse was available in this environment. |
| Accessibility, keyboard, touch | C1 to C8 | pass | axe-core 4.10.2 run at 1440 and 390: 0 violations. Zero tap targets under 44px at any width. Keyboard Tab order: skip link (becomes visible at 12,12), top-strip phone, Directions, call link, reviews link, S5 Directions, S5 phone, footer phone. Focus ring solid 3px red on paper, cream #FFF3D9 on charcoal and red, offset 3px (verified by Tab). No motion, no animation, no smooth scroll. No preloader. One h1, landmarks header/main/footer, `lang="en-CA"`, skip link. |
| Content and rules | F1 to F6 | pass | Every fact and quote maps to F1 to F16 above. Reviews verbatim, trimmed with "...", correct names. Rating appears once. No stock, AI, upscaling, pill, gradient, emoji, dash or exclamation mark. Top-of-file comment records facts, photos, crops, fonts, accent source and grade. |
| SEO and structured data | E1 to E9 | pass | Title 54 characters with name, trade and town. Description 141 characters. One canonical. OG and Twitter tags with `og.jpg` 1200x630, 91 KB, real photo. JSON-LD Restaurant parsed valid with name, address, telephone, url, opening hours Mon to Fri 09:30 to 13:00, geo, cash payment, aggregateRating 4.5 / 383 (shown on the page), sameAs listing and Facebook. `noindex, nofollow`. favicon.svg and favicon.ico present. `lang="en-CA"`. |
| Deploy | D1 to D7 | not applicable / recorded | D1 self-contained, relative lowercase lowercase paths only. D2 no hotlinks, no third party scripts. D3 CI not run: no export was made and `exports/` was not touched. D4 live deploy not done: the brief says publish nothing. D5 real phone not tested. D6 no live page, export or other look touched. D7 `docs/system/ledger.md` and `docs/references-index.md` were NOT edited because the brief forbids editing `docs/system/`; ledger row proposed below. |

### Shown size against real pixels

| Photo | 1440 CSS / chosen file (ratio) | 1200 CSS / chosen file | 390 CSS / chosen file | 390 DPR 2 chosen file |
|---|---|---|---|---|
| hero-stove | 893 / 1450 (1.62x) | 744 / 1450 | 390 / 560 (1.44x) | 820 |
| counter | 864 / 1100 (1.27x) | 720 / 1100 | 390 / 620 (1.59x) | 1100 |
| tables | 619 / 620 (1.00x); 1240 at DPR 2 | 516 / 620 | 226 / 620 (2.74x) | 620 |
| plate | 540 / 760 (1.41x) | 483 / 560 | 304 / 400 (1.32x) | 760 |
| red-table | 619 / 760 (1.23x) | 516 / 560 | 335 / 400 (1.19x) | 760 |
| regulars | 767 / 1000 (1.30x) | 688 / 760 | 390 / 480 (1.23x) | 1000 |
| open-sign | 635 / 760 (1.20x) | 569 / 760 | 390 / 500 (1.28x) | 1100 |

No photo is ever shown wider than its chosen file; no upscaling anywhere. Source crops are 3492 to 3534 px wide (or 1871 px for the tall p01) before resizing down.

### Fixes made after viewing screenshots

1. Mobile: the red-table photo fell back to 43vw (168px) because the mobile rule did not reset width. Set to 86vw; re-tested at 390 and 375.
2. Hours strip on a phone broke "1 PM" onto its own line. Added non-breaking spaces so it breaks cleanly ("9:30 AM" / "to 1 PM").
3. Small labels, top-strip text and day names were 12 to 13px. Raised all to 16px; on phones the top strip drops the phone link (hours stay; call link is in the first screen ticket).
4. Hero `srcset` first picked 900px at 1440 with 1100px file, only 1.23x. Removed the 1100 and 900 candidates, added 820 for DPR 2 phones; hero now serves 1450 at desktop (1.62x) and 820 at DPR 2 phone.
5. Counter photo at 1.04x. Swapped the 900px candidate for 1100px; now 1.27x at 1440.
6. Full-page screenshots missed one lazy image until images were decoded before capture; QA script now calls `decode()` on every image and scrolls the page first.
7. Mobile ticket overlap increased from 64px to 84px so the call link ends at y 636, inside the 390x664 first screen.

### Panel fix passes (2027-01-01)

- Pass 3 (five-critic panel): S2 checkerboard inset fills the column at 900px and wider (`min(43vw,620px)` column, new `tables-1000/760/620.webp`, old `tables-400/640.webp` removed); srcset `sizes` values adjusted so no image is shown wider than its file at 1440, 1200, 1024, 768, 390 and 375.
- Pass 4 (JL3 fixes, five-critic score 96.5/100):
  - JL3-F1: `@media (min-width:861px) and (max-width:990px){ .menu-row{grid-template-columns:1fr;gap:3px;} }` stacks each menu label over its description so no label leaves one word on the last line. At 900, 940 and 980 each label sets on one line in the full menu width: row width 449.0, 469.4 and 489.8 CSS px, all five labels one line, description below label. At 1024, 1200 and 1440 the menu row stays two columns (209.9/278.2, 248.4/329.3, 276.5/366.6 px), all labels one line.
  - JL3-F2: `tables-1240.webp` exported from the same p01.jpg crop (x145 y283 1871x3326, focus 50,55, crop 25, grade strength 1, quality 82): 1240x2204, 175,346 bytes. `tables-620.webp`, `tables-760.webp` and `tables-1000.webp` are unchanged (same SHA-256). `./assets/img/tables-1240.webp 1240w` added to the srcset; `sizes` unchanged. At 1440 DPR 1 the browser picks `tables-620.webp` (shown 619.2 CSS px, file 620 px). At 1440 DPR 2 it picks `tables-1240.webp` (619.2 CSS px at 2x = 1238.4 device px, file 1240 px).
  - QA after pass 4 at 1440, 1200, 1024, 990, 940, 900, 768, 390 and 375: no sideways scroll, 0 text under 16px, 0 tap targets under 44px, 0 console errors, axe 0 at every width. No prose block or section heading leaves one word on its last line. The H1 brand name sets on two lines on purpose at 1440, 390 and 375 ("Jimmy's" / "Lunch") and is left as designed.

### Ledger row (added to `docs/system/ledger.md` on 2027-01-01 in the JL3 fix pass)

| Business name | Industry | Display font | Body font | Palette | Archetype | Hero composition | Gallery arrangement | Service presentation | Visual identity | Reference sites | Notes |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Jimmy's Lunch (new build, `looks/jimmys-lunch/pilot/`) | Breakfast and lunch counter, Kitchener | Alfa Slab One 400 | Libre Franklin variable | #F6EEDF paper, #B0271E diner red, #221B17 ink, #1D1815 charcoal (red fridge, black shirt, cream wall) | D experience-led, A editorial supporting | Photo cover with overlapping paper guest-check ticket: right-bleed cook photo, ticket with hours, rating, Directions | Room spread: left-bleed counter photo, margin copy, tall checkerboard inset with margin quote | Ruled editorial food menu, no prices, red band | Diner red band, Alfa Slab ticket, painted Come in sign close | Bernice Bakery, Delta Cafes, Cafe Binocle, Korner Kitchen, Mel's Diner | Pilot 3 of 3, built 2027-01-01. Facts `leads/jimmys-lunch-facts.md`. No website. QA pass, axe 0. Preview only, no export. |

## 9. Full-screen hero check and variant (2027-01-01)

Question: does any used photo qualify for a full-screen, edge-to-edge photo hero under Colin's rule (real width about 1600px or more, sharp, shows the trade, not dark or empty)? If yes, build the hero on a copy of the page. If no, change nothing.

- Result: yes for Jimmy's Lunch. Photo j20 qualifies and is the strongest photo on the page. New variant built on a copy at `looks/jimmys-lunch/hero-full/`. The pilot at `looks/jimmys-lunch/pilot/` is untouched and stays live. The variant keeps the same palette, fonts, type scale, headline, body wording and every section below the hero; it is preview only, no export, noindex, no third party scripts.

### Photos used on the page and real source pixels

| Photo (variant file stem) | Source | Real source pixels | Shows | Full-screen gate |
|---|---|---|---|---|
| hero-cook-wide, hero-cook-tall (j20) | j20.jpg | 4032x3024 | Cook in black cap and shirt looks up from the flat-top; eggs, bacon, home fries, yellow egg wash, red glow, diamond steel back | **Qualifies**: 4032 px wide, sharp, shows the cook and the trade food; source crop 3492x2619 (wide) and 2420x3024 (tall) |
| counter | p03.jpg | 4080x3064 | Counter, shelves and red fridge | Wide and sharp, but the page hero is already j20; not used for the hero |
| tables | p01.jpg | 2160x3840 | Checkerboard table and room | Portrait source; 2160 px wide |
| plate | p02.jpg | 3000x4000 | Breakfast plate | Portrait source; food close-up |
| red-table | j02.jpg | 4032x3024 | Red table with a diner | Wide; used in S4 |
| regulars | p00.jpg | 3648x2736 | Dining room with the red fridge, no guests | Wide; room shot |
| open-sign | j13.jpg | 4032x3024 | Painted Come in sign | Wide; close |
| og.jpg | derived from j20 | 1200x630 | Graded hero crop, top anchored | Metadata image only |

All photos come from the business Google listing (2026-12-31). One grade, `starters/photo-grade.mjs`, strength 1. No stock, no AI, no upscaling. j20 was already the pilot hero photo; the variant uses j20 once as one `<picture>` with two art-directed crops (the browser loads one source only). No captions.

### Variant changes

- New folder `looks/jimmys-lunch/hero-full/`: `index.html` plus copied body assets (counter, tables, plate, red-table, regulars, open-sign, fonts, favicon, og.jpg). Old `hero-stove-*.webp` files are not in the variant.
- Hero: pattern 1, photo cover, full-screen variant. `.hero` min-height is `calc(100vh - 44px)` with a `100svh` fallback; photo `object-fit: cover`, edge to edge. Copy block is bottom-right on desktop over a charcoal gradient scrim local to the copy (soft fade 54px top and 120px left, alpha .92 to .94) with a light bottom fade; portrait and phone use a 4:5 tall crop and a full-width bottom charcoal gradient (alpha .97 at the bottom, .95 at 44%, .90 at 53%, .62 at 58%, .22 at 62%, 0 at 68%). No flat grey veil, no black box.
- Same type sizes, palette, display font, headline ("Jimmy's Lunch"), label, lead, rating line, Directions button and call link wording. Headline and call button sit over the photo and are readable on a phone.
- New graded hero files (quality 78, strength 1):
  - Wide crop box x540 y203 3492x2619 (25% by area, 4:3): `hero-cook-wide-2300.webp` 2300x1725, 320,306 B; `hero-cook-wide-1600.webp` 1600x1200, 174,836 B; `hero-cook-wide-900.webp` 900x675, 75,382 B.
  - Tall crop box x1350 y0 2420x3024 (4:5): `hero-cook-tall-1000.webp` 1000x1250, 109,722 B; `hero-cook-tall-800.webp` 800x1000, 76,230 B; `hero-cook-tall-560.webp` 560x700, 44,962 B; `hero-cook-tall-400.webp` 400x500, 26,690 B.
- `<picture>`: tall source media `(max-width: 640px), (max-width: 900px) and (orientation: portrait)`, sizes `(max-width: 640px) 660px, (max-width: 900px) and (orientation: portrait) 800px, 100vw`; wide source sizes `100vw`; fallback img `hero-cook-wide-1600.webp` 1600x1200, fetchpriority high, async decoding; alt text unchanged. At DPR 1 the browser picks `hero-cook-wide-1600.webp` at 1440, 1200 and 1024, and `hero-cook-tall-800.webp` at 768, 699, 390 and 375.
- Metadata: canonical, og:url, og:image, twitter:image, JSON-LD url and image point to `https://colinfmalcolm-beep.github.io/demos/looks/jimmys-lunch/hero-full/` and the new hero file; facts, hours, rating, reviews and all other content unchanged.
- Nothing below the hero changed: same sections, copy, ground colours, images, sizes and order.

### Variant QA (cloud Chromium via Playwright, local server on port 3008, 2027-01-01)

| Width | Scroll width / inner width | Text under 16px | Taps under 44px | h1 | Console / failed requests | Phone above fold (button and call link bottom) | Contrast label / h1 / lead / rating / call / button |
|---|---|---|---|---|---|---|---|
| 1440x900 | 1425 / 1440 | 0 | 0 | 1 | 0 / 0 | yes, 874 of 900 | 12.24 / 12.09 / 15.08 / 14.38 / 15.39 / 6.26 |
| 1200x800 | 1185 / 1200 | 0 | 0 | 1 | 0 / 0 | yes, 777 of 800 | 12.28 / 12.24 / 13.03 / 14.22 / 15.39 / 6.26 |
| 1024x768 | 1009 / 1024 | 0 | 0 | 1 | 0 / 0 | yes, 745 of 768 | 12.06 / 11.85 / 12.77 / 13.86 / 15.24 / 6.26 |
| 768x1024 | 753 / 768 | 0 | 0 | 1 | 0 / 0 | yes, 994 of 1024 | 12.97 / 12.98 / 14.38 / 14.50 / 14.42 / 6.26 |
| 699x900 | 684 / 699 | 0 | 0 | 1 | 0 / 0 | yes, 874 of 900 | 12.96 / 12.97 / 13.91 / 14.54 / 14.59 / 6.26 |
| 390x844 | 375 / 390 | 0 | 0 | 1 | 0 / 0 | yes, 821 of 844 | 13.10 / 13.09 / 14.20 / 14.38 / 14.74 / 6.26 |
| 375x667 | 360 / 375 | 0 | 0 | 1 | 0 / 0 | yes, 644 of 667 | 9.87 / 11.67 / 13.61 / 13.91 / 14.54 / 6.26 |

- Contrast method: text set to transparent, viewport screenshot, tight per-line glyph rectangles scanned for the lightest background pixel under each line, WCAG contrast against the computed text color. Button is #FFF7EA on solid #B0271E red (6.26:1), not over the photo. All text on the photo is at least 9.87:1 (above 4.5:1 and above the 7:1 display target).
- Hero fills the first screen: hero top 45px (top strip), hero bottom 901 at 1440x900, 801 at 1200x800, 769 at 1024x768, 1025 at 768x1024, 901 at 699x900, 845 at 390x844, 668 at 375x667, so one pixel past the fold by rounding. Hero photo at 1440 is shown 1425x856.
- axe-core 4.10.2 run at all seven widths: 0 violations, 36 passes, color-contrast incomplete (text over image), covered by the measured contrast above.
- Full page inspected at all seven widths: sections below the hero match the pilot section for section; all 7 images load after scroll; all have alt; no console errors; no failed requests. Top screens and full pages saved in the workspace `shots/` folder (not in the repo).
- Weight (raw file bytes, DPR 1): first view 258,039 B = 252 KB at 1440 (HTML 33,139 + fonts 50,064 + hero 174,836), 159,433 B = 156 KB at 390 (hero 76,230). Whole page 699,551 B = 683 KB at 1440, 405,477 B = 396 KB at 390. Hero wide-1600 174,836 B (under 250 KB target); wide-2300 320,306 B (under 350 KB cap); tall-800 76,230 B. Under 1 MB at every width check; first view under 600 KB.
- Photos at the checked widths: chosen hero file is at or above the shown CSS width at DPR 1: 1600 file shown 1425 CSS px at 1440; 800 file shown 640 CSS px wide at 390x844 and 498 CSS px at 375x667.

### Verdict

The full-screen photo hero is better on Jimmy's Lunch and becomes the winner variant. j20 is strong, sharp and wide, and it shows the trade: the cook in black cap and shirt, eggs, bacon and home fries on the flat-top. Edge to edge at full viewport height it makes the first screen feel like the diner itself and reads as more expensive than the pilot's right-bleed photo with paper ticket. The cook's face stays clear (the scrim sits behind the copy only, not over the face), the food stays visible on desktop and on phones, the copy is legible at every width (lowest 9.87:1), no text is crowded and the rest of the page is unchanged. The pilot stays untouched at `looks/jimmys-lunch/pilot/`; the winner variant is at `looks/jimmys-lunch/hero-full/`, pending owner approval.

### Live URL check and publish record (2027-01-01)

- Pushed to main via the temporary workflow `jimmys-lunch-hero-full.yml` (commit b23a934, removed itself): main commit 60aa3b4 `Add full-screen hero variant for Jimmy's Lunch and record the photo checks`. Remote raw `index.html`, `leads/jimmys-lunch-facts.md` and `docs/system/ledger.md` matched the tested local files by sha256. Pilot, A & K Nails Spa and Jcc Plumbing pages untouched.
- Live URL: `https://colinfmalcolm-beep.github.io/demos/looks/jimmys-lunch/hero-full/` returned HTTP 200 with a cache buster; canonical and title correct; `hero-cook-wide-1600.webp` 200 (174,836 B) and `hero-cook-tall-800.webp` 200 (76,230 B). Pilot 200; A & K Nails Spa pilot 200 (`looks/ak-nails-spa/pilot/`); Jcc Plumbing pilot 200.
- Live page re-checked in cloud Chromium on the live URL at 1440, 1200, 1024, 768, 699, 390 and 375: no sideways scroll (scrollWidth equals clientWidth: 1425, 1185, 1009, 753, 684, 375, 360), 0 text under 16px, 0 taps under 44px, one h1, 0 console errors, 0 failed requests, phone above fold at every width, chosen hero `hero-cook-wide-1600.webp` at 1440, 1200 and 1024 and `hero-cook-tall-800.webp` at 768, 699, 390 and 375. axe-core 4.10.2 zero violations at 1440 and 390 (36 passes). Live top screenshots viewed at 1440 and 390.

