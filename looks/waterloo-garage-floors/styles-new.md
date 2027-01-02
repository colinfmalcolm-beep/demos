# Waterloo Garage Floors, new build plan (2027-01-01)

Build path: `looks/waterloo-garage-floors/new/`. Facts: `leads/waterloo-garage-floors-facts.md`. References: `docs/references/waterloo-garage-floors-new.md`. Look copied from: Garage Bros BC (https://garagebrosbc.com/).

## Do-not-repeat check (run before locking the direction)

1. Last 10 rows: display + body pairing in the same trade and region? No. Antonio 700 is not used on any other live page in the repo; Manrope body repeats across trades, which is allowed. The old Waterloo Garage Floors row used Gabarito and Figtree.
2. Last 10 rows: palette family in the same trade? No. Paper, ink and steel blue from the shop's own flake floor; the old row was dark, white and red. STEPX Epoxy and the floor shops use white or dark grounds with serif or grotesque faces, none with steel blue.
3. Last 5 rows: archetype plus hero composition twice? No. A editorial with photo cover (pattern 1) is not in the last five rows (Royal City, Tortuga, AM Building, Craig Dool, Renew are type-led, full-bleed with a solid band, split, split and split-with-edge).
4. Last 10 rows: service presentation already used on a shop in this trade? No. Ruled service rows are used on plumbing, barber, beauty and landscaping rows, not on a garage-floor row; the old WGF export used facts and "what we do" cards.
5. Does the visual identity line describe another shop? No: condensed caps from this shop's own round badge, the steel blue of its flake floor, and the badge close with the phone as a second headline are specific to Waterloo Garage Floors.

## Design strategy

- Trade and town: garage floor coatings (flake epoxy) in Kitchener, Ontario. Floors, garage walls, inside stairs, landings and front porches.
- What the customer is really buying: a clean, finished garage floor that still looks new years later (Osama's review) and walls, stairs and porch that match it.
- Customer type: considered home project, decided on trust and real before/after photos; many will call from a phone.
- Main conversion goal: call (226) 581-8785 and ask for Tariq.
- Existing brand evidence: round black badge on the Facebook page, white condensed caps "WATERLOO GARAGE FLOORS", a three-layer floor diagram (slab, flake, clear coat). No own website; Google's website field points to Facebook.
- Photo supply: 2 photos score 24+ (g02 hero 29/30, g04 pair 28/30), plus g09 28/30, g10 26/30, g03 26/30. Strongest photo: g02, the empty garage with the whole clean grey flake floor. Gap: no photo of Tariq, no clean porch single, no wall close-up.
- Strongest services and proof: garage floors (before/after g04, reviews); garage walls (g04 base, Preet's review "garage flooring, walls and stairs"); inside stairs and landings (g03, g10); front porches (g09).
- Local competition leads with: free quote, diamond-ground prep, warranties, flake colour charts. Our opening: real 5.0 from 21 Google reviews, Tariq named in reviews, real before/after jobs, no invented claims.
- Personality: plain, tidy, direct. A practical trade that lets the floor do the talking.
- Anti-goal: not the old cream and burnt-orange export, not dark neon, not a cream-serif studio page, not the old look set's Garamond-style poster.
- Direction: A editorial / photo-led with C service-led supporting. Hero pattern 1, photo cover (full-bleed photo, type bottom-left, fact row on the bottom edge, copied from Garage Bros BC), made possible because g02 is 2048px wide and sharp.

## Photo plan

Hero gate: g02 is 2048x1153, sharp, whole clean floor; passes 24+/30 and 4+/5 fit. Full-screen photo hero is therefore used (source 2048 >= 1600). Desktop 900px and wider: the photo fills the hero under a left-to-right ink scrim (solid enough that every hero text line stays at 8.5:1 or better). Below 900px: the photo fills the hero from a wide central crop (left 361, top 0, 1326x1153, no upscale) and a solid ink panel with the h1, lead, Call button, rating and hours sits over its lower edge, so the floor stays bright and clean above.

| File (source) | Real size | Score | Role | Crop / use |
|---|---|---|---|---|
| g02 (`hero-floor-*`, `hero-floor-phone-1326`) | 2048x1153 | 29/30, fit 5/5 | Hero | Desktop full frame 2048/1600/1024; phone band crop left 361, top 0, 1326x1153 |
| g03 (`stairs-landing-*`) | 4624x2604 | 26/30 | Feature | Crop left 0, top 0, 4200x2604 (drops hanging shirt at right); widths 2048 (retina), 1600, 1000 |
| g04 (`pair-garage-*`) | 1434x1614 | 28/30 | Work pair (feature) | 20 percent area crop at centre: 1283x1444; widths 1283 (retina, full crop width), 1100, 700 |
| g10 (`pair-stairs-*`) | 1730x1536 | 26/30 | Work pair | 20 percent area crop at centre: 1548x1374 (left before, right after); widths 1000, 640 |
| g09 (`pair-porch-*`) | 1474x1388 | 28/30 | Work pair | 20 percent area crop at centre: 1319x1242; widths 1000, 640 |
| g02 (`og-1200.jpg`) | 2048x1075 crop | 29/30 | Open Graph and structured data image | Full-width crop 0,0 2048x1075, resized 1200x630, grade 0.8, 120 KB |
| Facebook badge (`logo-mark-280.webp`) | 720x712 | brand mark | Closing shop mark | 712x712 crop, 280 square, not graded |

Rejected: g01 (clutter above the floor), g05 (pipes and tub at edges), g06 (cup and can on the before floor), g07 (car in driveway, shoes and boxes on the floor), g08 (bare concrete only, no after).

Grade: `starters/photo-grade.mjs` via `tools/waterloo-garage-floors/build-assets.mjs`, strength 0.8 on every photo (g02, g03, g04, g10, g09, og image). Logo not graded.

## Type and colour

- Display face: Antonio 700 (condensed bold sans). Matches the white condensed caps in the shop's own round badge. Checked all 128 font families used in `looks/` and `exports/`: Antonio is not used anywhere else.
- Body face: Manrope variable 400/600/800 (calm, wide, readable at 17-18px; used as Garage Bros body face; body faces may repeat, settled ruling 2027-01-01).
- Fallback stacks: display `"Antonio", Impact, sans-serif`; body `"Manrope", system-ui, sans-serif`.
- Scale as built at 390 and 1440: h1 40px (clamp 38 to 56 below 900, 56 to 96 above) -> 92px at 1425 CSS px; h2 40 -> 70px (coat 40 -> 66, stairs slab 34 to 52, closing 40 -> 72); lead 17 -> 21px; body 17 -> 18px; menu names 24 -> 30px; review lead quote 24 -> 34px; facts and labels 16px; buttons 17px (52px tall below 900, 56px above); closing phone display 44 -> 88px.
- Ground #F2EEE6 (warm paper, the garage wall beige lightened) | surface #E4EAEF (cool floor tint) | ink #0F1418 (logo black, tinted cool) | muted #4A555E | line rgba(15,20,24,0.16) | accent #1B5C8C (deep shade of the blue-grey flake floor sampled from the shop's hero photo, #B9C7DA) | on-accent #FFFFFF | dark band #0F1418 | steel band #16394F (deep tone of the accent).
- Accent source: the shop's own flake floor photo g02 (floor midtone #B9C7DA, deepened to #1B5C8C for contrast).
- Accent jobs: Call buttons, focus ring, one small mark (the rule under the fact row marker / link underline). On the first screen the accent appears on the Call button and the focus ring only.
- Contrast: ink on paper 16.01; muted on paper 6.59; white on accent 7.10; accent on paper 6.14; paper on ink 16.01; paper on steel 10.48; light blue #BFD8EA on steel 8.21; ink on mist 15.27; muted on mist 6.29.
- Why not cream and serif or black and neon: condensed trade caps from the shop's own badge, a real workshop photo and a steel blue taken from the floor itself.

## Page composition plan

Default pattern reasons: none used.

| # | Section and job | Facts | Composition | Presentation (13) | Seam in | Seam out | Ground | Density |
|---|---|---|---|---|---|---|---|---|
| 1 | First screen: what, where, proof, call | F1, F3, F4, F5, F6, F10 | Photo cover: full-bleed g02; desktop left gradient scrim with h1 3 lines, lead, Call button and ruled fact row bottom-left; below 900px a bright photo band above a solid ink panel carrying h1, lead, Call, rating and hours; ink header wordmark, desktop nav and phone, no phone link on mobile; hero settles from scale 1.04 to 1 | Trust A: rating as one plain line in the hero | start | Dark scrim or ink panel meets paper on a straight edge; fact rules carry into the next section's rules | Photo over ink scrim (desktop) / photo band over ink panel (phone) | Full screen |
| 2 | What we coat: four services | F10 | Ruled service menu: paper ground; tall left heading column (h2 + one line); right column four ruled rows with 30 percent label column, 2px top rule and one plain sentence each | Services A: editorial ruled menu, four services, customers compare scope | Paper after the photo; rules echo the hero fact row | Bottom rule, ground change to ink for the work band | Paper | Half screen |
| 3 | Before and after: real work proof | F16 | Work spread on ink: heading top-left (h2 left, lead right); large garage pair left (g04, 1.7fr); right column 1fr with two stacked pairs (g10, g09) that balance the left pair height at 1440; before/after tags placed on each pair seam | Portfolio D: before and after pairs from real jobs | Ink band closes the paper edge; photos sit directly on ink with no boxes | Ink ends at mist ground with a shared full-width edge | Ink | Full screen |
| 4 | Stairs and landings feature | F10, F16 | Wide band with overlapping slab: mist ground; g03 photo (16:10) bleeds to the right viewport edge; an ink type slab overlaps its left edge holding h2 and one short paragraph | Portfolio B: one job close up (one photo, name on the edge) | White mist after ink; the photo bleeds right past the margin | Slab's ink carries into the steel review band below | Mist | Half to full screen |
| 5 | Reviews | F5, F11, F12, F13 | Big pull quote on a colour band: steel band; h2 top-left with quiet link to Google; lead quote (Preet) large at left; right column two quotes stacked with 2px rules and bylines (Dana one sentence, Osama trimmed with ...) | Reviews A: one large pull quote on a colour band with two supporting quotes | Steel band after the mist; ink slab edge leads in | Steel band ends at paper ground with a rule | Steel | Half screen |
| 6 | Call and visit: the conclusion | F3, F4, F6, F7, F8, F9, F14 | Closing call sheet: paper ground; shop badge and h2 "Call and ask for Tariq." left with the phone as giant display link and Call button; right column ruled visit grid (address + directions, hours row, email, Facebook, Google listing) | Contact C: closing composition with the shop mark, with B phone as display type for the number | Paper after the steel band; the giant phone repeats the hero's display rhythm | Footer on ink closes the page | Paper | Half to full screen |

- Rhythm strip: photo/ink scrim -> paper -> ink -> mist -> steel -> paper -> ink footer.
- Repetition check: consecutive repeats: none. Ground more than twice: paper 2, ink 2 (work band and footer), others once. At least three compositions below the first screen: ruled menu, work spread, overlapping slab band, pull quote band, closing call sheet (five).
- Narrative: beginning (hero + proof line, ruled services); middle (before/after spread, stairs feature, reviews); end (call sheet with badge, hours, address, directions, email, links + footer).
- Mobile reflow: 1 wordmark bar, then the photo band above a solid ink panel: h1, lead, Call, rating, hours (town sits in the lead); 2 heading then four ruled rows; 3 heading then garage pair, stairs pair, porch pair full width (stairs and porch side by side at 640 to 899px); 4 full-bleed photo band with the ink slab overlapping its lower edge; 5 heading, Google link, lead quote, two ruled quotes; 6 badge, heading, giant phone, Call, visit facts with label above value; footer stack.
- Motion used: hero settle (scale 1.04 to 1, 1200ms, clipped frame) and one reveal on the work pairs (opacity and 24px rise, once), both removed by `prefers-reduced-motion`; content visible without JavaScript.
- Deliberately left out: prices, FAQ, about story, process, warranty, service area, Instagram, captions under photos, a sticky call bar (hero Call stays visible on the first phone screen, and the page is short).

## Copy deck

- Header: WATERLOO GARAGE FLOORS. Desktop links: What we coat / Before and after / Reviews / (226) 581-8785.
- Hero h1: GARAGE FLOORS. / WALLS. STAIRS. / ALL IN FLAKE.
- Hero lead: Flake epoxy floors and garage walls, plus inside stairs, landings and front porches. Kitchener, Ontario.
- Hero actions: Call (226) 581-8785. Facts: 5.0 from 21 Google reviews / Open 9 to 5, every day / Kitchener, Ontario.
- What we coat: h2 "What we coat." Line: "Garage floors are the main job. Flake epoxy also goes on garage walls, inside stairs, landings and front porches."
  - Garage floors: "Flake epoxy over the whole concrete floor, from the door to the back wall."
  - Garage walls: "Garage walls get a flake finish too, so the floor and the walls match."
  - Inside stairs and landings: "Inside steps, risers and landings, done like the floor."
  - Front porches: "Front steps and porch floors, finished the same way."
- Before and after: h2 "Before, then after." Line: "Each photo is one job. Before and after, as it was and as it is." Tags: Before / After.
- Stairs and landings: h2 "Inside stairs and landings, all in flake." Para: "Steps, risers, spindles and the wall edge, all in the same flake."
- Reviews: h2 "In their words." Preet: "Incredible work done within 3 days for garage flooring, walls and stairs. Would highly recommend Waterloo Garage Floors to those who are looking to properly seal and maintain that section of the home." Dana Bernhardt: "We are extremely happy with our garage floor." (complete first sentence; the rest of her review is in the facts record). Osama El Masri: "I had my garage floor updated 4 years ago with Waterloo Garage Flooring. It still looks and feels brand new. ... Tariq's dedication to quality work and his attention to detail made my garage floor stand out." Link: "Read the reviews on Google".
- Call and visit: h2 "Call and ask for Tariq." Line: "Tell him what you need coated: the garage floor, the walls, the stairs, the porch or all of it." Phone display: (226) 581-8785. Button: Call (226) 581-8785. Address: 123 Winifred St, Kitchener, ON N2P 2M6. Directions link: Get directions. Hours row: Monday to Sunday / 9 am to 5 pm. Email: hello@waterloogaragefloors.com. Links: Facebook page, Google listing.
- Footer: WATERLOO GARAGE FLOORS. Kitchener, Ontario. 123 Winifred St, Kitchener, ON N2P 2M6. (226) 581-8785. Open 9 to 5, every day. Links: Google listing, Facebook page.
- As-built notes: hero facts show rating and hours on phones and at 900 to 1100px (town sits in the lead); all three facts show at 1101px and wider. Alt text describes what the shipped photos show: pine stairs with railing, spindles and a cushion; tiled porch with a garden hose; bare garage slab. Social image: og-1200.jpg, full-width g02 crop 0,0 2048x1075, 120 KB.

## Build notes

- Fonts: `antonio-700-latin.woff2` (11 KB), `manrope-var-latin.woff2` (24 KB), licences OFL-Antonio.txt, OFL-Manrope.txt. `font-display: swap`; preload Antonio 700 only.
- Images: AVIF with WebP fallback, width and height on every img, srcset and sizes, hero `fetchpriority="high"` eager, the rest `loading="lazy" decoding="async"`.
- SEO: title "Waterloo Garage Floors | Flake Epoxy Floors in Kitchener" (56 chars), meta description 145 chars, canonical, Open Graph with 1200x630 og-1200.jpg (120 KB), HomeAndConstructionBusiness JSON-LD matching the facts record (no priceRange, no areaServed, aggregateRating 5.0 / 21 shown on the page, sameAs Facebook + Google listing).
- robots: noindex, nofollow (demo page; root robots.txt still blocks).
- Retina pass (2027-01-02): stairs-landing-2048 (from the 4200 wide crop) and pair-garage-1283 (full crop width) added with srcset entries; no upscale, no design change. Live 2027-01-02 at `looks/waterloo-garage-floors/new/` (publish commits 66bbc9ebb3, 79f869d6c277); live QA numbers are in the facts file.
