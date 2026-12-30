# Mr. PRO+ Contractor | the five looks

Five different page shapes, each copied from one named MotionSites example: five different grounds, five different type pairs, five different hero builds.
Look 1 is grey paper with black below; Look 2 white; Look 3 black with a photo flood; Look 4 burnt amber and steel blue floods on warm off-white; Look 5 pale blue-grey with one black ticker strip and one black services band.
No two looks share a photo. No banned font (no Fraunces, Cormorant, Instrument, Inter, Inter Tight, Roboto, Arial, DM Sans, Playfair).
All fonts are self-hosted woff2 in assets/fonts, built by src/tools/getfonts.py. Photos and grades are built by src/tools/photos.py. Facts and review trims: see facts.md.

## Look 1 | look-1.html | Grey paper and black | Orvante Agency shape
- Example copied: `skills/motionsites/.../examples/orvante-agency.md` (Orvante Agency).
- Taken: paper hero with tall B&W photo right, huge uppercase display title top left, small about block and dark pill button under it, stats frame cards bottom left; pill nav top left and dark call pill top right; black tracked-label bar; black statement section with label, heading and one big centred quote; black bordered trust panel with fact cards; black visit block; footer.
- Ground #D8D7D3 paper. Ink #111111. Soft #2B2B27. Frame #C7C6C2. Lower #000000, text #F4F4F4. No accent colour: the photo is the colour.
- Type: Archivo 700 (display, labels), Public Sans 400/600/700 (text).
- Layout: top bar | paper hero: left column label, h1, about, button + "See the work" anchor, stats frame cards (4.8 from 21 Google reviews, address, white "Free estimates" bar, "Serving" tile); right column tall B&W photo l1-kitchen 720x960 | black bar: "The work we take on" / "Scroll" / "Kitchener, Ontario" | black statement: label "From the reviews", h2 "A new kitchen and laundry, in two weeks.", Hojjat Noori quote (middle of the review), attribution, sub-line | black bordered trust panel: h2 "The work we take on.", lead, fact cards (4.8, Free estimates, six services) | black visit: h2 "Call, and book the work.", address, hours, big phone, button, side note | black footer.
- Headline: "Kitchens, bathrooms, renovations."
- Photo: s00, l1-kitchen.jpg, grade g1 (black and white).

## Look 2 | look-2.html | White, Figtree only | Wild Pil shape
- Example copied: `.../examples/wild-pill-hero.md` (Wild Pil).
- Taken: one-screen white hero; thin nav (brand, Work/Reviews/Visit, "Kitchener, Ontario"); one giant word with a photo window standing in for its middle letters; bottom row of the rating ("4.8 from 21 Google reviews", one line), a 1px rule and a squared black call button (4px radius); below: work list, pale review band, visit, footer.
- Picked: Colin picked Look 2; it is the export at exports/mr-pro-plus/.
- Ground #FFFFFF. Ink #1D1D1D. Secondary #3A3A3A. Rule #A9A9A6. Band #F2F2F0. Button #1B1B1B. No accent colour.
- Type: Figtree alone (800 giant word and headings, 500/600/700 the rest).
- Layout: top bar | white hero: word "RE [photo] MODEL" (aria-label "Remodel"; window 2:1 with l2-kitchen 1200x600, static), bottom row: rating "4.8 from 21 Google reviews" (one line), 1px rule, squared black "Call (226) 789-8147" | white work section: h2 "The work we take on.", lead with "Serving Kitchener, Waterloo, Cambridge and the GTA.", six items | band #F2F2F0: label "From the reviews", h2 "Professional, on time and detail-oriented.", Hadi quote (from "The team was professional"), attribution | white visit: h2 "Call for a free estimate.", address, hours, phone, button | footer.
- Headline: "RE[photo]MODEL", reads Remodel. Mobile stacks the word as RE / photo / MODEL.
- Photo: s01, l2-kitchen.jpg 1200x600 (crop at y 1260), grade g2.

## Look 3 | look-3.html | Black with full-bleed photo | Agent Wave shape
- Example copied: `.../examples/agent-wave.md` (Agent Wave).
- Taken: one dark viewport filled by a full-bleed photo with a gradient scrim; three-part header (brand with diamond mark, pill nav, white pill button); bottom-centred copy with a badge, a two-line headline mixing sans and grey serif, short lede, solid + ghost buttons; three stats along the foot of the photo; below on black: work list, lighter band for the review, visit, footer.
- Ground #000000. Panel #0F0F0F. Ink #FFFFFF. Muted #A9A9A9. Lede #C9C9C9. Serif word #9A9A9A. Edge rgba(255,255,255,.14). No accent colour; the photo is the colour.
- Type: Barlow 500/600 display and text, Newsreader italic/regular for the one serif word and the work heading.
- Layout: hero (100svh): header row | badge "Kitchen and bathroom renovation" | h1 "Kitchens and bathrooms, start to finish." with "bathrooms" in grey serif | lede (470px) | solid "Call (226) 789-8147" + ghost "See the work" | stats strip: "4.8 from 21 Google reviews", "Kitchen, bathroom and full renovation", "Free estimates" | black work section: serif h2 "The work we take on.", six items | band #0F0F0F: label "From the reviews", h2 "A comprehensive renovation, done properly.", Hedayat Ademi quote (full), attribution | black visit: h2 "Call, and book the work.", address, hours, big phone, button, side note | black footer.
- Headline: "Kitchens and bathrooms, start to finish."
- Photo: s02, l3-bath.jpg (1440x1440, full bleed, min-height 100svh), grade g3.

## Look 4 | look-4.html | Amber and steel floods, warm paper below | Smoothie Slider shape
- Example copied: `.../examples/smoothie-slider.md` (Blendy Smoothie Slider).
- Taken: full-viewport two-slide slider; each slide is a colour flood with a giant word behind one centred tall photo on a soft shadow; white overlay UI (brand top left, tabs Kitchen / Bathroom at the top, phone top right, tracked call button bottom centre, arrow buttons bottom corners); clip-path wipe between slides; warm off-white ground below for work list, review band, visit, footer.
- Slides: amber #B26A1C "Kitchen"; steel #33617F "Bathroom". Lower ground #FBF8F2. Ink #1D1B18. Muted #5C564C. Band #F3ECDF. Accent #A2650C on small labels and the big phone only. Button #1D1B18, text #FFFFFF.
- Type: Poppins alone (700 giant words and headings, 500/600 the UI and text).
- Layout: slider (100svh, min 600px desktop / 560px mobile): top bar, stage with slide k (l4-shower 640x960) and slide b (l4-bath 640x960), bottom arrows, bottom-centre "4.8 from 21 Google reviews" + "CALL (226) 789-8147" | work section: h2 "The work we take on.", six items | band #F3ECDF: label "From the reviews", h2 "Saved the day on a basement leak.", Sara Bryan quote (from "Chiya was extremely responsive"), attribution | visit: h2 "Call for a free estimate.", address, hours, big phone in accent, button | band #F3ECDF footer.
- Headline: the two giant slider words, "Kitchen" (h1) and "Bathroom".
- Photos: s03, l4-shower.jpg; s04, l4-bath.jpg. Grade g4. Script: 40 lines of vanilla JS for the tabs/arrows/wipe, with a reduced-motion bypass.

## Look 5 | look-5.html | Pale blue-grey with black strips | 3D Jack Portfolio shape
- Example copied: `.../examples/3d-jack-portfolio-hero.md` (3D Jack Portfolio).
- Taken: full-screen hero with one thin uppercase nav row, one massive condensed uppercase headline running edge to edge, one portrait photo standing centred in front of the headline; bottom bar with a short uppercase paragraph and rating left and a solid dark pill button right; then a full-width marquee strip, About, Services, and the closing review and visit blocks.
- Ground #DCE3EA. Ink #0E141A. Muted #4A5765. Dark bands #0E141A, text #DCE3EA, dim #A9B4BE. Headline in a steel gradient #27313C to #68788A cut to the letters.
- Type: Kanit 900/800 (headline, headings, ticker, service names, phone), Work Sans 400/500/600/700 (text, labels, buttons).
- Layout: hero (100svh): nav "Mr. PRO+ Contractor" / Work Reviews Visit / (226) 789-8147 | h1 "Kitchen & Bath" (two lines under 900px) | l5-kitchen 720x960 standing in front of the heading's lower edge | bottom bar: "4.8 from 21 Google reviews" + "Kitchen and bathroom renovation in Kitchener and the GTA." left, dark pill "Call (226) 789-8147" right | ticker #0E141A: scrolling Kanit words "Kitchens / Bathrooms / Renovations / Free estimates" | about: h2 "Kitchen and bathroom renovation, top to bottom.", lead, three fact columns | black services band: h2 "What we do", six big-name rows | review: h2 "Fast, professional and easy to work with.", Hojjat Noori quote (last three sentences), attribution | visit: h2 "Call, and book the work.", address, hours, big phone, button, side note | black footer.
- Headline: "Kitchen & Bath".
- Photo: s05, l5-kitchen.jpg, grade g5. No script; the ticker is a CSS animation, off under reduced motion.
