# Seona's African Braids: facts, photo record, references, design lock and QA

Single-direction rebuild: `looks/seonas-braids/rebuild/index.html`. Business picked 2026-12-31 (piece 3 of the quality upgrade); rebuilt 2027-01-01. The old `looks/seonas-braids/look-1.html` to `look-5.html`, `assets/`, `facts.md` and `styles.md` were left untouched.

## 1. Facts ledger

Source of record: the Google Maps listing for SEONA'S AFRICAN BRAIDS (place ID `ChIJ8aBzAU-bK4gRomf4R_DCioE`, `https://www.google.com/maps/place/?q=place_id:ChIJ8aBzAU-bK4gRomf4R_DCioE`), read 2027-01-01 signed out in Chromium in the Freebuff cloud browser. The previous facts record `looks/seonas-braids/facts.md` (read 2026-12-30) matches on every item and holds the full review texts. The listing shows no website, no booking link and no email; a phone call is the only route.

| ID | Fact | Value | Source line | Where it appears |
|---|---|---|---|---|
| F1 | Name | SEONA'S AFRICAN BRAIDS (page sets "Seona's African Braids") | Listing title; `looks/seonas-braids/facts.md` 2026-12-30 | title, top bar, footer, JSON-LD |
| F2 | Category and trade | Hairdresser; African hair braiding | Listing category "Hairdresser"; listing photos and reviews for braiding; old facts | title, meta description, hero kicker, statement label, footer, JSON-LD |
| F3 | Address | 17 Laurine Ave, Guelph, ON N1E 4N1 | Listing address block, read 2027-01-01; plus code HQ45+56 Guelph and coordinates 43.5553775, -80.2419117 in old facts | hero lead, work lead, visit ADDRESS, Directions link, footer, JSON-LD |
| F4 | Phone | (519) 760-4835 | Listing phone, read 2027-01-01; matches the brief and old facts | top bar, hero Call button, services call line, visit display phone, footer, JSON-LD `+1-519-760-4835` |
| F5 | Rating | 4.7 from 34 Google reviews | Listing header, read 2027-01-01; same in old facts | hero proof line only, meta description, JSON-LD aggregateRating |
| F6 | Hours | Open 24 hours, every day (Monday to Sunday) | Listing hours table, read 2027-01-01; same in old facts | visit HOURS fact, footer summary, JSON-LD openingHoursSpecification 00:00 to 23:59 every day |
| F7 | Services | Box braids, Boho braids, Knotless braids, Cornrows, Braids with beads, Braids for children | Listing photos p03, p09, p04 (box, boho and knotless braids), p05 (braids with beads), p07 (cornrows); review topics 2027-01-01: braids 18, neat braids 4, pain-free braids 2, gentle stylist 3, safe environment 3, gentle touch 2, neatness 2, pleasant experience 4, friendly staff 3, child 2; old facts work list; Instagram bio `https://www.instagram.com/guelph_braider` lists "Knotless, Box Braids, Twists, Cornrows, Dreadlocks etc." | hero lead, work lead, services heading and six rows, meta description |
| F8 | Reviews quoted | Amadedon Rejoice, Tae Tae, Shanice Smalling, Daberechi Felicia Ike (verbatim, trimmed with "..." only, see notes below) | Listing reviews read 2026-12-30 in full (old facts); names and reviews visible 2027-01-01 | statement band, reviews section |
| F9 | Booking and website | Phone only. No website, booking link or email on the listing ("Add website" prompt in old facts); no Booksy or other booking page found on 2027-01-01 | Listing, read 2027-01-01; old facts | every Call link is `tel:+15197604835`; page links only the Google listing and Google Directions |
| F10 | Area | Guelph, Ontario | Listing address F3 and category F2; no wider area stated | hero kicker, hero lead, work lead, visit note, footer, JSON-LD areaServed Guelph |
| F11 | Prices | NOT FOUND | No prices on the listing, the reviews name no figure ("affordable", "cheapest" are opinions only), no website | not shown; services call line says "Call ... to ask about a style, length or price." |
| F12 | Owner name, years in business, insurance, email, walk-in status | NOT FOUND | Not on the listing, its About tab or the reviews; no website | not shown |
| F13 | Holiday hours | "New Year's Day might affect these hours" and "Hours might differ" for 1 January | Listing notice seen 2027-01-01 only; old facts saw the same for 31 December and 1 January | not shown (date-specific notice) |
| F14 | Photos | Listing shows "74 Photos"; 10 distinct stills are reachable signed out, plus 3 videos (0:37, 0:27, 0:19) and duplicates; 3 stills are used | Listing photo grid, read 2027-01-01; raw copies `work/seonas/raw/p01.jpg` to `p10.jpg` (not committed); see section 2 | hero (p03), work boho (p09), work box (p04), og.jpg (p03) |
| F15 | Google listing and Directions links | Place URL `https://www.google.com/maps/place/?q=place_id:ChIJ8aBzAU-bK4gRomf4R_DCioE`; Directions `https://www.google.com/maps/dir/?api=1&destination=Seona%27s%20African%20Braids%2C%2017%20Laurine%20Ave%2C%20Guelph%2C%20ON%20N1E%204N1` | Built from F1, F3 and the place URL | reviews "See the Google listing" link, visit Directions link, JSON-LD hasMap |
| F16 | Instagram and phone conflict | Profile `https://www.instagram.com/guelph_braider` shows bio "Knotless • Box Braids • Twists • Cornrows, Dreadlocks etc." and a different booking number, "519 770 4835", with DM booking | Instagram bio opened 2027-01-01 | not linked and not used; the listing number F4 (519) 760-4835 is used everywhere on the page. Twists and locs are not shown as services because the listing photos and reviews do not confirm them |
| F17 | About tab | Only "Wheelchair-accessible parking lot" | Listing About tab, read 2027-01-01; same in old facts | not shown |
| F18 | Home visits | One past home visit appears in Shanice Smalling's review ("she kindly came to my home to braid my hair for my delivery"); the listing does not list home visits as a service | Review F8, read 2027-01-01; old facts | shown only inside the verbatim review quote; no home-visit service row or claim |

Review wording notes (all quotes are verbatim; curly apostrophes are straightened; no other word changes; every cut is marked with "..." and nothing else is added):

- **Amadedon Rejoice** (reviews section, lead quote): the full review is "She was very welcoming and nice, she made sure I was comfortable the whole time. I have a very sensitive scalp but her braids were not painful at all. She is also really quick and I left there on time. I've received tons of compliments and will definitely be using her services again. I had an inspo and she gave me exactly what I wanted." The old facts drop the review's first sentence (it misnames the business "Seona's African brains"). The page quote starts at the second sentence and stops after "not painful at all." with "...": "She was very welcoming and nice, she made sure I was comfortable the whole time. I have a very sensitive scalp but her braids were not painful at all. ..."
- **Tae Tae** (reviews section, side quote 1): full review "Very nice lady and I really liked her work, she was fast and did nice neat braids, also took a very short time. Very grateful for her service and would gladly come back. If you're in Guelph looking for a good affordable braider, 10/10 I'd definitely recommend her!" The page stops after "took a very short time." with "...": "Very nice lady and I really liked her work, she was fast and did nice neat braids, also took a very short time. ..."
- **Shanice Smalling** (reviews section, side quote 2): full review "I had such a wonderful experience with her. While I was pregnant and unable to travel, she kindly came to my home to braid my hair for my delivery. She was professional, gentle, and so patient with me throughout the entire process. Her energy was warm, and she made me feel comfortable and cared for. The braids came out beautiful, and I truly appreciated her kindness and flexibility. I would highly recommend her to anyone looking for great service and a caring touch." The page stops after "for my delivery." with "...": "I had such a wonderful experience with her. While I was pregnant and unable to travel, she kindly came to my home to braid my hair for my delivery. ..."
- **Daberechi Felicia Ike** (statement band): full review "She is super Amazing, I have a beautiful experience with her. She delivered exactly the style I wanted. I didn't feel any pain as she braid my hair. Her hands are gold. She even offered me a food to eat and snack and a bottle of water. She is super kind and soft. very humble and also the cheapest hair stylist I have seen with high quality. I will highly recommend her." The page uses one verbatim sentence from the middle, "Her hands are gold.", as a pull quote with no ellipsis; the trim is recorded here.
- **Alecia**: not used. The review ends in seven exclamation marks and emoji, and the page has no exclamation marks.
- The listing's review summary snippets and the owner's reply and post are not quoted. The page has no exclamation marks at all; none of the quoted reviews contain one.

Traceable wording notes:
- "African hair braiding · Guelph, Ontario" is F2, F3 and F10.
- "Neat braids, done in Guelph." rests on the two trade words "braids" (F2, F7) and "neat" (review topic "neat braids" 4, "neatness" 2; Tae Tae's review "nice neat braids") plus F3 and F10. It is a plain description, not a review quote.
- "Box braids, boho braids, knotless braids, cornrows and braids with beads at 17 Laurine Ave in Guelph." is F7 and F3.
- "4.7 from 34 Google reviews" is F5. "Call (519) 760-4835" is F4.
- "Boho curls, long box braids and clean partings, done at 17 Laurine Ave in Guelph." rests on F7, the two work photos (p09 honey-blonde boho curls with a clean parting; p04 long box braids), and F3.
- "Call (519) 760-4835 to ask about a style, length or price." is F4; price is not printed because F11.
- Service descriptions are plain definitions of the style names in F7: "Long box braids parted in squares, with curls at the ends." (p04 photo); "Braids with loose curls left out through the length." (p09 and p03 photos); "Braids started flat at the root, with clean partings." (p03 photo and standard style meaning); "Braids worked close to the scalp in rows." (p07 photo); "Small braids finished with colour beads at the ends." (p05 photo); "Braids for children." (review topic "child" 2). No price, duration, hair-included claim or promise is made.
- "Open 24 hours, every day" and "Monday to Sunday" are F6. No holiday hours are shown (F13).
- "Seona's African Braids is at 17 Laurine Ave in Guelph." is F1 and F3.
- Not on the listing, so not claimed anywhere: prices, deposits, hair included, durations, walk-ins, home visits as a service (F18 shows only the review), twists, locs, children's prices, parking, wheelchair access (F17 recorded but not shown), owner name, years in business, insurance, email, booking link, service beyond Guelph. The Instagram bio is not used as a service source and its differing phone number is not used.

## 2. Photo record and scores

All photos are the shop's own Google Maps listing uploads, downloaded at original size on 2027-01-01 from the listing photo grid (raw URL parameter `=s0`). Raw copies are kept in `work/seonas/raw/p01.jpg` to `p10.jpg` (not committed); sizes in `work/seonas/raw/sizes.json`. The listing says 74 photos; the signed-out viewer exposed 10 distinct stills plus 3 videos and duplicates. Old-facts names are in brackets.

| Photo | Original px, bytes | Shows | Score (resolution, sharpness, light, composition, subject position, negative space, desktop crop, mobile crop, appeal, relevance) | Role |
|---|---|---|---|---|
| p03 [s03, c06] | 4284x5712, 4,914,569 | Black curly boho braids held up by one hand, grey tee, white wall; the parting and hairline eye-line are crisp; head turned to the right | 27/30 (3, 3, 3, 3, 2, 2, 3, 2, 3, 3). Direction fit 4/5: full-viewport photo cover with dark scrim, headline low-left over dark curls, face clear on the right | **Hero**, full-viewport photo cover; `og.jpg` |
| p09 [s02, c17] | 1242x2208, 533,615 | Honey-blonde boho braids with loose curls, side profile, gold hoop earring, blue-grey top, doorway and white wall | 27/30 (2, 3, 3, 3, 3, 3, 2, 2, 3, 3) | Support: work boho (4:5) |
| p04 [s01, c15] | 1242x2208, 622,811 | Long honey-blonde box braids with curls at the ends, seen from behind, grey top, white wall, a dark chair edge bottom-right | 25/30 (2, 2, 3, 2, 3, 2, 3, 2, 3, 3) | Support: work box braids (3:4) |
| p10 [c16] | 1242x2208, 477,824 | Side profile of long light-brown box braids over a pale blue shirt, door behind; close in style to p09, softer, weaker framing, cluttered right edge | 21/30 (2, 2, 3, 2, 2, 2, 2, 2, 2, 2) | Unused (spare; p09 is stronger) |
| p08 [s00, c14] | 1080x1920, 1,151,077 | Smiling client, long black side-swept boho braids, teal top, white wall | 19/30 (2, 1, 2, 2, 2, 2, 1, 2, 2, 3). Soft at 100 percent; 1080px wide would be under 2x at desktop | Rejected (soft) |
| p06 [s05, c08] | 1242x2208, 491,036 | Long black braids with curls, back view, teal top, room with TV, fairy lights and orange curtain | 17/30 (2, 2, 2, 1, 2, 1, 1, 2, 1, 3). Busy room, TV and curtain visible | Rejected (clutter) |
| p07 [c05] | 720x1280, 481,798 | Cornrows into a bun, yellow hoodie, music sticker and "Seona's Braids" text overlay across the top, TV behind | 15/30 (1, 2, 2, 1, 2, 1, 1, 1, 1, 3). Text overlay cannot be cropped off without losing the hair; 720px narrow | Rejected (overlay, low resolution) |
| p05 [s04, c09] | 736x725, 79,914 | Small box braids with colourful beads held against green grass | 15/30 (0, 1, 2, 2, 2, 1, 1, 1, 2, 3). 736px long edge, soft at 100 percent | Rejected (resolution, softness) |
| p01 [c07] | 1242x2208, 313,881 | Long dark braids, bright blue outfit, red curtains, cluttered room, cool blue cast | 16/30 (2, 2, 1, 1, 2, 1, 1, 2, 1, 3). Cool cast and clutter | Rejected (colour, clutter) |
| p02 [c10] | 720x1280, 665,885 | Copper-blonde curls, purple top, mirror selfie, red "Guelph Braider" text overlay over the crown | 14/30 (1, 1, 2, 1, 1, 1, 1, 1, 1, 3). Text sits over the hair; 720px; soft | Rejected (overlay, resolution, softness) |

- Only three photos hold up, so no gallery of 3+ was built: one hero and two composed work features, each photo used once. The work section is a staggered diptych (p09 left at 7 columns, p04 right at 5 columns stepped down 112px), not a row of cards.
- Hero: p03, cropped from the full 4284x5712 source at two art-directed frames, because a full-viewport cover cannot use a 3:4 photo uncropped. Landscape/desktop frame 4284x2678 at left 0, top 800 (16:10; 46.9 percent of the source area kept). Portrait frame 2639x5712 at left 900, top 0 (390:844; 61.6 percent of the source width kept, 38.4 percent removed from the left). The phone frame is a deliberate art-directed hero crop forced by the full-screen requirement; it keeps the lifted curls, the parting, the ear with the gold hoop and the shoulder. The page picks the portrait frame for portrait viewports (`<source media="(orientation: portrait)">`) and the landscape frame otherwise, so the wide frame is never stretched into a tall box.
- Crop rule for the work photos: p09 is cropped 1242x1552 at left 0, top 0 (4:5; 29.7 percent of the area removed), keeping the parting, hoop and the full length of curls. p04 is cropped 1242x1656 at left 0, top 150 (3:4; 25.0 percent of the area removed), keeping the crown to the curled ends.
- og.jpg: p03 cropped 4284x2249 at left 0, top 1000, resized to 1200x630, JPEG quality 82, mozjpeg progressive (120,225 bytes).
- One grade for every page photo and og.jpg: the same formula as `starters/photo-grade.mjs`, strength 0.8 (contrast, shadow lift, 4.4 percent warm blend, 4.8 percent saturation lift), applied by `work/seonas/build-assets.mjs`; no per-photo tweak, no sharpening, no vignette. Format AVIF (quality 62) first, WebP (quality 80) fallback; JPEG for og.jpg.

| Use | Photo and crop | Outputs (px, bytes) | Shown CSS width at 1440 / 1200 / 1024 / 768 / 390 / 375 |
|---|---|---|---|
| Hero, landscape (AVIF first, WebP fallback) | p03, 4284x2678 | AVIF: 2300x1438 (196,328), 1600x1000 (107,945), 1200x750 (64,913); WebP: 1600x1000 (216,922), 1200x750 (130,558) | 1425 / 1185 / 1009 at 1440 / 1200 / 1024 (landscape aspect, 100svh tall). Chosen at DPR 1: 1600w AVIF at 1440; 1200w AVIF at 1200 and 1024. 2300w AVIF is the 2x / wide-screen candidate |
| Hero, portrait | p03, 2639x5712 | AVIF: 1100x2381 (187,000), 780x1688 (102,270); WebP: 780x1688 (208,036) | 753 at 768x1024 (portrait); 375 at 390x844; 360 at 375x667. Chosen at DPR 1: 780w AVIF at 768, 390 and 375. 1100w AVIF is the 2x / larger-portrait candidate |
| Work boho | p09, 1242x1552 | AVIF: 1000x1250 (70,318), 720x900 (42,845), 480x600 (21,938); WebP: 720x900 (86,652), 480x600 (43,362) | 657 / 625 / 523 / 689 / 335 / 320. Chosen at DPR 1: 720w AVIF at 1440, 1200, 1024; 1000w AVIF at 768; 480w AVIF at 390 and 375 |
| Work box braids | p04, 1242x1656 | AVIF: 900x1200 (75,932), 640x853 (52,143), 440x587 (29,420); WebP: 640x853 (103,646), 440x587 (58,502) | 463 / 440 / 366 / 537 / 288 / 275. Chosen at DPR 1: 640w AVIF at 1440, 1200, 768; 440w AVIF at 1024, 390, 375 |
| Open Graph and Twitter image | p03, 4284x2249 at left 0, top 1000 | `og.jpg` 1200x630 (120,225) | social cards only |

- Nothing is upscaled: every output width is at or below its crop width, and every file chosen at DPR 1 is wider than its shown box at 1440, 1200, 1024, 768, 390 and 375 (checked in QA). The hero landscape 1200w file is only 15px wider than the 1185 shown at 1200, and the phone 780w file is 27px wider than the 753 shown at 768; both still cover their box.
- Alt text: hero "Long black boho braids with loose curls, lifted to show clean partings and a gold hoop earring."; p09 "Honey-blonde boho braids with loose curls, seen in side profile with a gold hoop earring."; p04 "Long honey-blonde box braids with curls at the ends, seen from behind."
- File budgets: hero 1600w AVIF 108 KB (target under 250 KB); 2300w AVIF 196 KB (under the 350 KB hard cap); phone 780w AVIF 102 KB; work images 43 KB and 52 KB at 1440; og 120 KB.
- Loaded weight at DPR 1: 301 KB at 1440 (images 199 KB, fonts 92 KB, HTML 10 KB transfer), 259 KB at 1200, 237 KB at 1024, 322 KB at 768, 253 KB at 390 and 375. All well under 1 MB. The rebuild folder holds 26 files (2.1 MB with every responsive variant and the fallback WebP copies).
- Rebuild: every file was generated locally from the raw listing downloads by `work/seonas/build-assets.mjs` (work script, not committed); crop boxes and width limits were asserted in the script.

## 3. References studied (opened 2027-01-01)

Viewport screenshots at 1440 and 390 saved in `docs/references/` as `seona-awahairstudio-1440-2027-01-01.jpg`, `seona-awahairstudio-390-2027-01-01.jpg`, `seona-awahairstudio-full-1440-2027-01-01.jpg`, `seona-braidedbylee-1440-2027-01-01.jpg`, `seona-braidedbylee-390-2027-01-01.jpg`, `seona-etniabraids-1440-2027-01-01.jpg`, `seona-etniabraids-390-2027-01-01.jpg`, `seona-emmabraids-1440-2027-01-01.jpg`, `seona-emmabraids-390-2027-01-01.jpg`, `seona-zaghairbraiding-1440-2027-01-01.jpg`, `seona-zaghairbraiding-390-2027-01-01.jpg`, `seona-braidsyourway-1440-2027-01-01.jpg`, `seona-braidsyourway-390-2027-01-01.jpg`.

#### Reference 1: Awa Hair Studio (winner)

- URL: https://www.awahairstudio.com/
- Opened: 2027-01-01, browser at 1440x900 and 390x844, HTTP 200. African hair braiding studio in the Bronx, NY ("African hair braiding · the Bronx", 206 E 165th St).
- Why it would sell hardest to a Guelph client: it opens with the craft itself, a full-viewport close-up of finished braids that fills the screen like a portrait, with a large warm serif headline set low-left over the darkest part of the photo and the gold action in the first screen. It reads as a specialist studio, not a template or a salon menu. A Guelph client sees the work, the town and a call to book before any scrolling, and the deep plum, cream and gold feel considered rather than default cream-and-serif. It is the only one of the six references whose hero is the braid work at display size with a headline that still reads at a glance.
- What the winner does: full-viewport photo of finished braids with a plum-to-photo gradient scrim; top bar over the photo with a small logo, five anchors and one gold action; a tracked caps kicker in gold; a two-line cream serif headline, the second line italic in a white/cream tone; a short lead; a gold filled action plus an outlined secondary action; a hero fact line (price, hours, address); slider dots; then a deep plum page with a style-filter row and a large work grid, and a dark footer with three link columns, phone and email.
- Layout and section order: full-viewport photo cover hero with top bar and lower-left display headline and actions -> fact line -> plum styles and work grid -> proof -> visit close -> dark footer.
- Typography: Lora 500 (serif, open OFL) for the display headline and italic second line; about 116px headline on desktop and about 48px on the phone; h2 scale about 64px on desktop. Body is Inter (not copied; replaced with open Outfit).
- Photography: one macro photo of finished braids, dark and glossy, detail filling the frame; work photos lower in the page.
- Colour: deep plum #2B0418 ground, wine #4E072C band, dark footer #1F0211, cream #FFFCF2 text, honey gold #D1A23F action, light gold #F6E3A1, deep gold #8F6218 (sampled from the reference screenshots).
- Navigation: one top line over the photo; no sticky bar covering the photo.
- Motion: hero slider / slideshow with dots (not copied).
- Button shape: pill (not copied; square 0px buttons on our page, per the system ban).
- **Taken (exact):** palette deep plum #2B0418, wine #4E072C, footer #1F0211, cream #FFFCF2, honey gold #D1A23F, light gold #F6E3A1, deep gold #8F6218; display face Lora 500 normal and italic (open OFL, not banned, not used by any other new-system page) for h1, h2, the lead quote, service names, the display phone and the wordmark; the type scale (about 116px headline on desktop and 48px phone, h2 about 64px on the reference; here clamp 42 to 108px, 103.7px at 1440, 42px at the phone, h2 62px desktop); hero composition (full-viewport edge-to-edge close-up of finished braids, dark plum gradient, large serif headline low-left, gold accent on the italic line, top bar over the photo with the phone number always visible, hero proof line); section rhythm (photo hero, statement, work lookbook on plum, services, reviews, visit close). Body Inter is replaced by the open face Outfit; pill buttons become square buttons. Our own accent use: gold is the Call button, the h1 italic, the hero kicker, the visit phone underline, one small square mark at the statement label, the square at the reviews heading and focus rings on dark grounds.
- **Not taken:** the slogan and all words, photos, logo, prices, booking system, the chat bubble, slider dots and the slideshow, star icons, outlined pill, Inter, any gradient as a page ground (the only gradient on our page is the dark scrim over the hero photo).
- Where it shows up: S1 hero, the plum and cream grounds, S3 work lookbook on plum, the Lora display scale and italic accents throughout, S6 display phone.

#### Reference 2: Braid-edByLee

- URL: https://braidedbylee.com/
- Opened: 2027-01-01 at 1440 and 390. Braiding studio in Haatso, Accra ("Braids for every head."; "Sit with us in Haatso, Accra, or we come to you around the city. Women, men, and kids.").
- Layout and section order: dark header with a centred circular emblem, serif wordmark and tracked caps subline; nav row with a gold pill RESERVE action; then a dim salon photo hero with a braided model in the centre, a serif headline on the left, lead, a gold pill button and an outlined pill "See the work" over the photo; a WhatsApp pill floats bottom-right.
- Typography: Cormorant-like high-contrast serif display (banned face, not copied); small tracked caps labels; sans body.
- Photography: a dark salon interior with a model, orchid and gold fixtures; a luxury-studio mood, not own work shown close.
- Colour: near-black brown ground, warm gold accent, cream text.
- Button shape: pill fill and pill outline (rejected).
- Principle to adapt on our page: a dark-ground photo hero with a serif display, one filled action and one quiet link reads expensive in this trade; our hero uses that filled Call button plus the quiet "See the work" link.
- What NOT to take: the Lucas/Cormorant-style serif, gold pill buttons, the floating WhatsApp pill, the salon-interior stock-like photo, the "we come to you" claim (not confirmed for Seona's), copy.
- Where it shows up: the filled Call plus quiet link pairing in the hero; the confirmation that a dark photo hero suits braiding.

#### Reference 3: Etnia Braids

- URL: https://etniabraids.com/
- Opened: 2027-01-01 at 1440 and 390. Spanish-language braiding salon in Corona, Queens, NY ("El arte de las trenzas"; salón de belleza, Corona, Queens NY).
- Layout and section order: black hero with the wordmark top-left, four anchors centred, a gold pill "Reservar cita" top-right; the kicker "Salón de belleza · Corona, Queens NY"; a huge two-line serif headline, second line in gold italic; a gold pill action, phone and WhatsApp; a dark portrait of a model with burgundy braids in the right half; a scroll hint bottom-right.
- Typography: high-contrast serif display with italic second line (Playfair-like, banned); sans body.
- Photography: a dark studio portrait with burgundy braids, model styled for the camera; not the shop's own work at detail size.
- Colour: black, cream, gold.
- Button shape: pill (rejected).
- Principle to adapt on our page: a two-line serif headline with the second line in italic on a dark ground sells braiding, especially with a gold italic accent; our h1 "Neat braids," with "done in Guelph." in light-gold italic follows that idea.
- What NOT to take: the gold-and-black luxe palette, pill buttons, the Playfair-style serif and Inter, the studio-model portrait, WhatsApp, Spanish copy (and no Spanish is claimed for a Guelph shop), prices or services not on Seona's listing.
- Where it shows up: the two-line h1 with the italic accent line, the dark hero with light display type.

#### Reference 4: Emma Blessed Hair Braiding

- URL: https://emmabraids.com/
- Opened: 2027-01-01 at 1440 and 390. African hair braiding in Dallas, TX ("Six weeks later, still crisp"; "African hair braiding · Dallas, TX"; "Knotless, boho, locs and twists, braided with a light hand and a clean part on Walnut Street.").
- Layout and section order: pale blush-to-lavender gradient split hero; logo top-left, anchors and a brown BOOK NOW button top-right; left column with kicker, a two-line serif headline, lead, brown square BOOK NOW and outlined WALK-IN LATER buttons, a thin rule and a caps fact line (CHAIR TIME 2-8 HRS, WOMEN, MEN & KIDS, WALNUT ST SUITE 124); right column with two arch-top masked photos; a scrolling ribbon of style names across the page; "Recent work" below.
- Typography: Marcellus-style serif display and Jost-style geometric sans (not copied); tracked caps labels.
- Photography: two own work photos in arch masks on a lavender wall.
- Colour: white, blush-lavender gradient, cream, terracotta brown accent.
- Button shape: square-cornered filled and outlined buttons.
- Principle to adapt on our page: a plain lead and fact line under a serif headline, with one filled call action and one quiet link, is the trade's selling pattern; style names are set plainly rather than as pills or ribbons. Our hero lead, proof line, Call button and quiet link, and the six-row services menu follow it.
- What NOT to take: blush-to-lavender gradient ground, arch-top masks, Marcellus and Jost, style ribbon marquee, the six-weeks claim, chair-time claim, walk-in claim, copy.
- Where it shows up: the hero content order (kicker, headline, lead, proof, action pair) and the plain-text services list; the confirmation that square buttons suit the trade.

#### Reference 5: ZAG Hair Braiding

- URL: https://zaghairbraiding.com/
- Opened: 2027-01-01 at 1440 and 390. Private braiding studio in Lawrenceville, GA ("The art of the braid."; "Knotless braids, cornrows, locs, and twists, done by hand in a private studio in Lawrenceville, GA.").
- Layout and section order: deep green field with a huge darker logo mark behind; left column with kicker "Appointment only · no walk-ins", a giant condensed caps white headline, lead, peach pill "Book an Appointment" and outlined "See Our Work", a thin rule, a star rating line (5.0 from 7 reviews) and today's hours; right column with an arch-window photo of a client's burgundy locs from behind, a round peach "Appointment only" badge and a floating "In the chair" pill.
- Typography: Sofia Sans Extra Condensed-style caps display; sans body.
- Photography: one own work photo in an arch window; white wall, floral wallpaper and a plant around it.
- Colour: deep green, white, peach/coral accent.
- Button shape: pill (rejected).
- Principle to adapt on our page: the proof and practical facts (rating, hours, phone) belong on the first screen next to the work photo; one strong own photo can carry a hero with the copy on the other side. Our hero proof line and top-bar phone follow it.
- What NOT to take: green and peach palette, condensed caps, pills, star row, round badge, arch mask, appointment-only claim (not confirmed for Seona's), hours-on-hero (ours sits in the visit section only), locs or twists as services, copy.
- Where it shows up: hero proof line, hours in the visit section only, one hero photo carrying the first screen.

#### Reference 6: Braids Your Way Inc

- URL: https://braidsyourwayinc.com/
- Opened: 2027-01-01 at 1440 and 390. Braiding salon with Los Angeles and Victorville locations.
- Layout and section order: white header with a pink logo, two phone blocks and a magenta BOOK APPOINTMENT rectangle; dark navigation bar with HOME, SERVICES, ABOUT US, GALLERY, BLOG, CONTACT, search and social icons; a hero photo of a woman with multicoloured braids held by hands on grey, with a centred white caps "WELCOME TO BRAIDS YOUR WAY, INC." and a magenta GET IN TOUCH button; a wavy white divider; "About ..." text; a reCAPTCHA badge.
- Typography: bold caps display and plain sans; dated template look.
- Photography: a glossy stock-style model photo.
- Colour: white, dark grey, magenta/pink.
- Button shape: square rectangle.
- Principle to adapt on our page: only the trade-expectations check: customers expect services, a gallery of work, phone numbers and a booking route at once. Seona's has no booking link, so the page makes the phone the action everywhere.
- What NOT to take: the template look, magenta, wavy divider, stock imagery, centred caps, two-location framing, booking button, reCAPTCHA.
- Where it shows up: content completeness check (services, work photos, phone action).

Checked and not used as a design source: none beyond the six above. No Booksy or other booking page for Seona's was found on 2027-01-01.

## 4. Design lock (written from the 2027-01-01 reference pass before page code)

### Design strategy: Seona's African Braids (seonas-braids)

- Trade and town: hair braiding (box braids, boho braids, knotless braids, cornrows, braids with beads, braids for children); 17 Laurine Ave, Guelph, Ontario.
- What the customer is really buying: neat braids that do not hurt, from a braider who is quick, gentle and kind; a style chosen by phone and a time agreed by phone.
- Customer type: Guelph-area client looking for box braids, boho braids, knotless braids, cornrows or beads, often with a sensitive scalp or a child; searches on a phone, checks the work photos and reviews, then calls.
- Main conversion goal: phone call to (519) 760-4835.
- Existing brand evidence: no logo, no website, no brand colours on the listing. The strongest evidence is the work: black boho curls held up to show clean partings (p03), honey-blonde boho curls in profile (p09) and long honey-blonde box braids from behind (p04). The name is the only identity asset.
- Photo supply: 1 hero candidate (p03, 27/30, direction fit 4/5, the only 4000px-plus photo) plus 2 supports (p09 27/30, p04 25/30); 7 rejected (p08 soft, p06 clutter, p07 overlay and 720px, p05 736px and soft, p01 blue cast and clutter, p02 overlay and 720px, p10 spare); no shopfront, no owner portrait, no process shots.
- Strongest services and the proof for each: box braids (p04, p03), boho braids (p09, p03), knotless braids (p03 clean partings), cornrows (p07 evidence, not shown), braids with beads (p05 evidence, not shown), braids for children (review topic "child" 2). Reviews: 4.7 from 34 Google reviews; topics "braids" 18, "neat braids" 4, "pain-free braids" 2, "gentle stylist" 3, "safe environment" 3, "pleasant experience" 4.
- Local competition leads with: not recorded in this pass (the six references are national and international braiding studios). The pattern the trade's best pages share: a dark or light full-screen real braids photo, a large serif headline with an italic accent, a top-bar phone or booking action, a rating or fact line on the first screen, then work, services, proof and visit.
- Personality (one line, from evidence): a skilled, gentle braider with gold hands; quick, neat, kind, and easy to reach by phone.
- Anti-goal: this page must not look like a luxury gold-and-black braiding salon with pills and watermarks, a blush gradient template with arched photos, a stock-model booking site, or the old type-led poster that buried the work photos and facts.
- Direction hypothesis: A editorial / photo-led, with C service-led supporting.

### Design brief

- Primary direction: A editorial / photo-led, because the strongest asset is a 4284x5712 close-up of finished braids that fills a screen, and the brief calls for a full-screen photo hero wherever the photo holds up.
- Supporting mode: C service-led: the shop sells six practical styles, a phone number, an address and 24-hour daily opening.
- Core hero pattern: 1 Photo cover, full viewport (100svh with a minimum height), edge to edge, headline low-left, top bar with wordmark, anchors and the phone over the photo.
- Service presentation: D editorial menu in 13-presentation-library: six plain rows, Lora style names in a left label column, one Outfit sentence each; no cards, no rules, no prices, no tick marks.
- Reviews presentation: lead quote plus two stacked side quotes (B), with a small gold square at the heading and a link to the Google listing; no boxes, no stars.
- Statement band: one verbatim sentence ("Her hands are gold.") in oversized Lora italic on cream, with the reviewer's name.
- Closing presentation: phone as display type with a gold underline, a short call note left, labelled ADDRESS and HOURS facts right with Directions.
- Ledger repeat check: clear on type and colour. No new-system, pilot or rebuild row uses Lora or Outfit, or the plum/wine/cream/honey-gold palette. Recent rows: Paradise Barbershop (Big Shoulders Display, paper and blue, split portfolio hero), Sona's Beauty (Rozha One, teal and marigold, type-led poster), OZ FLOORS (Darker Grotesque, honey), Wolfs (Bricolage Grotesque, teal), Blueprint (Zilla Slab, blueprint blue), Happy ST Nails (Gloock, pine and yellow), Jcc Plumbing (Bitter, porcelain and copper), A & K Nails (Kalnia, ink and lilac), Jimmy's Lunch (Alfa Slab One, diner red), Tortuga Landscaping (Epilogue, white and sky blue, full-viewport lawn photo cover), Craig Dool (Barlow 800 and Barlow Condensed, navy scrim, full-viewport trench photo cover), Royal City Plumbing (Hanken Grotesk, cream and red, service-led split, no photo in the hero), Renew Renovation (Prata and Open Sans, white and orange, split with a right-edge photo), and the AM Building Solutions rebuild folder on main (Clash Display and Satoshi, kitchen photo, no ledger row yet). Checked by grep on origin/main on 2027-01-01: none of those pages contains Lora, Outfit or any of the palette hexes in section 4. One repeat to record: the Pattern 1 photo cover also appears on Tortuga Landscaping and Craig Dool. It is kept because the rebuild brief directs a full-screen photo hero wherever the photo holds up, p03 is the only 4000px-plus asset and the shop's strongest selling point, and the three covers differ in every surface: Lora 500 with an italic second line, plum and honey gold and a beauty portrait here; Epilogue 300, white and sky blue and a striped lawn there; Barlow 800 and Barlow Condensed, navy and red and an excavation trench on Craig Dool. No other composition, ground or service presentation repeats. The old Seona's five-look set is type-led with Archivo and Public Sans and is superseded without touching its files.

### Type and colour

- Display face: **Lora 500 normal** (`lora-latin-500.woff2`, 37,788 bytes, variable weight 400 to 700, latin) and **Lora 500 italic** (`lora-latin-500-italic.woff2`, 23,376 bytes) for h1, h2, the statement quote, the lead review quote, side quotes, service names, the display phone, the wordmark and the footer wordmark. Open OFL 1.1; licence in `assets/fonts/OFL-Lora.txt`. Taken from the winner Awa Hair Studio. Not used by any other new-system or rebuild page.
- Body face: **Outfit** (`outfit-latin.woff2`, 32,292 bytes, variable 100 to 900) at 400 for body, leads and source lines and 600 for labels, navigation, buttons, byline names and quiet links. Open OFL 1.1; licence in `assets/fonts/OFL-Outfit.txt`. Substituted openly for the winner's Inter (not copied).
- Fallback stacks: `"Lora", Georgia, "Times New Roman", serif` and `"Outfit", "Helvetica Neue", Arial, sans-serif`.
- Scale measured in QA at 390 / 1440: h1 42px / 103.68px (clamp 42 to 108px; 40px under 360px), line-height 0.98, tracking -0.02em; statement quote 40px / 92px italic; h2 shared clamp 36 to 62px: work 62px, services 62px, reviews 62px at 1440, visit 62px (36 to 62px clamp on the 4.6vw scale); lead quote 27px / 40px; side quotes 20px / 21px; hero kicker, labels and service call line 16px; hero lead 18px / 21px; body 18px, 17px at 700px and below; services descriptions 17px / 18px; proof line 17px, 16px on the phone; button 19px weight 600; display phone 36px / 72px; footer 16px.
- Palette (from the winner, exact where sampled): ground plum `#2B0418`; wine band `#4E072C`; footer `#1F0211`; cream `#FFFCF2`; sand `#F3E6CF` (a light tint of the reference cream family for the services ground); honey gold `#D1A23F`; light gold `#F6E3A1`; deep gold `#8F6218` (reference accent, recorded but on our light grounds the darker `#7A5212` is used for small text); muted on dark `#DCC8CF`; muted on light `#5E3F4E`; scrim plum-black `#16020C` (rgba 22,2,12).
- Accent source: Awa Hair Studio honey gold `#D1A23F` and light gold `#F6E3A1`; deep gold `#8F6218` from the same reference, darkened to `#7A5212` where small text needs 4.5:1 on sand. Accent jobs: Call button and its hover, the h1 italic line, the hero kicker, the visit phone underline, one 12px square before the statement label, one 14px square before the reviews heading, focus rings on dark grounds; `#7A5212` for small labels and links on cream and sand.
- Contrast checks (computed): cream on plum 18.05:1; cream on wine 14.71:1; cream on footer 19.0:1; muted `#DCC8CF` on plum 11.65:1 and on wine 9.50:1; muted `#5E3F4E` on cream 8.91:1 and on sand 7.41:1; `#7A5212` on cream 6.8:1 and on sand 5.60:1; gold `#D1A23F` on plum 7.90:1 and on wine 6.44:1; light gold `#F6E3A1` on plum 14.49:1; plum on gold 7.90:1; gold label on footer 8.5:1. Hero text over the photo was measured pixel by pixel on text-hidden screenshots against the actual glyph boxes (see section 5); all small hero text is above 4.5:1 and the h1 (large text) is above 3:1 at every width.
- Why this is not the default cream-and-serif look: the first screen is a full-bleed close-up of the shop's own braids on deep plum with honey gold, not a cream page with a framed photo; the work lookbook, wine reviews band, sand services menu and footer use the reference's plum family, Lora italic and square buttons, with no pills, gradients as grounds, stars or stock photos.

### Page composition plan

- Direction / hero pattern: A editorial / photo-led with C supporting; hero pattern 1 Photo cover.
- First screen 1440: edge-to-edge p03 landscape frame fills 100svh (min-height 640px); top bar over the photo with a 1px cream hairline at 28 percent, wordmark left, four anchors centre and a bold phone link right, all 48px tall; top scrim darkens the bar; lower-left block: kicker "AFRICAN HAIR BRAIDING · GUELPH, ONTARIO" in light gold, H1 "Neat braids," in cream and "done in Guelph." in light-gold italic at 103.7px on two lines, lead at 21px, "4.7 from 34 Google reviews", gold square Call button 56px tall and a quiet underlined "See the work" link; a dark plum three-way gradient scrim from the left, top and bottom.
- First screen 390 and 375: portrait p03 frame fills 100svh (min-height 600px); top bar one row with wordmark 18px left and phone 16px right, nav hidden; lower-left stack: kicker (two lines at 16px), H1 at 42px two lines, lead at 18px, proof line, full-width gold Call button 56px, quiet link; all above the fold at 390x844 and 375x667. A copy-local plum scrim (a feathered gradient behind the hero copy) plus the bottom gradient keeps the kicker and h1 legible over the bright part of the photo on short phones.
- Default patterns avoided: no centred hero, no service cards, no testimonial boxes, no numbered rows, no icon rows, no feature grid, no "why choose us", no repeated colour bands, no bullet lists, no about boilerplate, no repeated heading-paragraph-button blocks.

| # | Section and job | Facts | Composition name and how it is built | Presentation choice and reason | Relationship above | Transition out | Ground | Density |
|---|---|---|---|---|---|---|---|---|
| S1 | Hero: name, what, where, proof, call | F1, F2, F3, F4, F5, F7 | Pattern 1 photo cover: full-viewport p03, plum scrim, top bar, lower-left copy, gold Call button and quiet link | Trust signal A: one plain rating line in the hero | start | Photo to cream; statement in italic takes over | Photo p03 | Full-screen |
| S2 | Statement: the strongest verbatim line | F8 | Oversized Lora italic pull quote in 9 columns right, label "Google review" with a small gold square and the reviewer's name in 3 columns left; stacks quote then label on the phone | About B: one verbatim sentence and its byline, because no owner story or portrait exists | Cream ground change; type-led, no photo | Cream to plum; quote scale replaced by photo lead | Cream #FFFCF2 | Half-screen, airy |
| S3 | Work: two own photos | F1, F3, F7 | Work lookbook: heading row (h2 left 6 columns, lead right 5 columns), then p09 at 4:5 in 7 columns and p04 at 3:4 in 5 columns stepped down 112px; stacks to one column with the second photo right-aligned at 78 percent (86 percent on phones) | Gallery B: staggered diptych, because only two work photos hold up and each is used once | Plum ground change; photo scale replaces the quote | Plum to sand; photo removed, menu type follows | Plum #2B0418 | Half-screen |
| S4 | Services: six styles and the call line | F4, F7, F11 | Editorial menu: h2 left 8 columns, call line right 4 columns with a 44px tel link; six rows with Lora names in a 4-column label column and one Outfit sentence in columns 5 to 11; stacked on phones | Services D: plain editorial menu, no prices invented, phone to ask | Sand ground change; type-only rows after the photo lookbook | Sand to wine; heading and quotes take over | Sand #F3E6CF | Half-screen |
| S5 | Reviews: proof from Google | F5, F8, F15 | Quote sheet: heading row with a small gold square and the Google listing link right; lead quote (Amadedon Rejoice) at 40px in 7 columns; Tae Tae and Shanice Smalling stacked in 5 columns; no boxes, no rules | Reviews B: lead quote plus two side quotes, because one review is specific about a sensitive scalp and two support it | Wine ground change; display quote scale replaces the menu | Wine to cream; heading and phone scale jump | Wine #4E072C | Compact half-screen |
| S6 | Visit close: call, hours, address | F1, F3, F4, F6, F10, F15 | Closing composition: kicker, h2 "Call to ask about a style.", display phone at 72px with a gold underline, one call note in 7 columns left; labelled ADDRESS (with Directions) and HOURS facts in 4 columns right | Contact B: phone as display type, facts beside it | Cream ground change; phone scale jump | Cream to footer plum; hairline 2; footer summarises | Cream #FFFCF2 | Half-screen |
| Footer | Identity and summary | F1, F2, F3, F4, F6 | Four-column identity strip: wordmark and identity, Visit address, Call phone and hours summary, On this page links and Back to top; two-column link grid and single-column stack on phones | Footer confirms identity and facts, not a repeated contact block | Footer plum ground change with a 1px hairline | end | Footer #1F0211 | Compact band |

- Rhythm strip: photo cover / photo; statement / cream; photo diptych / plum; menu / sand; quote sheet / wine; phone display close / cream; identity strip / footer plum.
- Repetition check: consecutive grounds none repeat; nothing repeats a composition; type-led, photo-led and quote-led beats alternate.
- Narrative check: beginning (hero work photo, "Neat braids, done in Guelph.", rating and call); middle (statement, work pair, services menu, reviews); end (call close with address, hours and directions, identity footer).
- Mobile reflow per section: S1 portrait photo cover, top bar single row, copy low-left with feathered copy scrim; S2 quote then label and byline; S3 heading, lead, p09 full width, p04 right-aligned at 86 percent; S4 heading, call line, six stacked rows; S5 heading, Google link, lead quote, two side quotes stacked; S6 heading, phone, note, ADDRESS, Directions, HOURS; footer single column with a two-column link grid.
- Hairlines: exactly two 1px rules on the page: the hairline under the hero top bar (cream at 28 percent) and the hairline above the footer (cream at 18 percent). The visit phone underline (4px gold) and the 12 and 14px gold squares are accent marks, not hairlines. No other borders, rules or dividers; service rows and facts are spaced, not ruled.
- Motion used: only the hero photo settle (scale 1.06 to 1 over 1200ms) and smooth anchor scroll, both inside `@media (prefers-reduced-motion: no-preference)`. No JavaScript, no preloader, no reveals, no sliders or tickers.
- Deliberately left out: gallery of 3+ (only three photos hold up), prices, booking link, email, home visits as a service, twists and locs, question form, FAQ (no sourced questions), "about" story (no owner facts), holiday hours notice (date-specific), star icons and review count badges, Instagram link (phone conflict).
- Page rules: one `h1`; phone visible on the first screen as a 48px call link in the top bar and a 56px Call button; nav anchors hidden under 900px; rating appears once (hero) and "34" is not repeated in the reviews link; reviews verbatim with names; every photo is a real `img` with width, height, srcset/picture, alt, the hero eager with fetchpriority high and the work photos lazy; one HTML file with inline CSS and relative lowercase asset paths; no dashes (em or en), no exclamation marks, no emoji, no banned filler words (Unlock, Seamless, Transform, Cutting-edge, Elevate) in page copy; favicon.svg local.

## 5. Build and QA record

### Build

- One file, `looks/seonas-braids/rebuild/index.html` (inline CSS, no JavaScript), three self-hosted woff2 font files (Lora normal and italic, Outfit), two OFL licence text files, `assets/favicon.svg`, 19 image files (18 responsive page images plus the 1200x630 `og.jpg`, 120,225 bytes). The rebuild folder holds 26 files in all. Six sections plus footer: hero (photo cover), statement (cream), work (plum), services (sand), reviews (wine), visit close (cream), footer (footer plum).
- Static checks: no em or en dashes, no exclamation marks in page copy, no emoji, no banned words outside verbatim reviews, one `h1` and five `h2` plus six `h3` service names, HairSalon JSON-LD parses, canonical, robots noindex, OG and Twitter tags with the 1200x630 `og.jpg`, only two border rules in the whole page, no external resource requests.
- No JavaScript. All motion is CSS inside `@media (prefers-reduced-motion: no-preference)`.

### Local QA (Chromium in the preview browser, 2027-01-01)

Local draft runs at 1440x900, 1200x800, 1024x768, 768x1024, 390x844 and 375x667 on the workspace preview URL (the same files served from the repo root). Screenshots saved in `work/seonas/qa/qa-{width}-top.png`, `qa-{width}-full.png`, `underlay-{width}.png`; metrics in `work/seonas/qa/` (not committed).

| Check | Result |
|---|---|
| Sideways scroll | None at any width. `scrollWidth` equals `clientWidth` at 1440 (1425), 1200 (1185), 1024 (1009), 768 (753), 390 (375), 375 (360); no element extends past the viewport and no `.wrap` scrolls wider than its box. Fixed during the build: a 12-column grid with wide column gaps overflowed at 390 and 375 (636 and 548 wide) until the grids collapsed to one column under 900px |
| Text under 16px | 0 elements at all six widths |
| Tap targets under 44px | 0 at all six widths (nav links have min-width 44px, footer links min-width 44px and min-height 44px, the display phone is 78px tall, the top-bar phone and quiet link 48px) |
| Console, page, network errors | 0 console errors, 0 page errors, 0 failed requests, 0 4xx/5xx responses after load at all six widths during the recorded load window (an earlier `ERR_ABORTED` for the portrait hero came from Playwright's full-page screenshot resizing the viewport, not from page load; a clean CDP request log at 1440 shows only the landscape hero, two work images and three fonts; the `<picture>` sources now use `(orientation: portrait)` instead of an aspect-ratio query so the portrait candidate is not pre-scanned on desktop) |
| Fonts and images | 3 fonts loaded (Lora normal, Lora italic, Outfit); every image decoded at every width |
| Headings and hairlines | One `h1`; exactly 2 bordered elements: the top bar bottom border (1px, cream at 28 percent) and the footer top border (1px, cream at 18 percent) |
| Images wider than their file | None at DPR 1: hero landscape 1600w file against 1425 shown at 1440, 1200w file against 1185 at 1200 and 1009 at 1024; portrait hero 780w file against 753 at 768, 375 at 390 and 360 at 375; boho 720w against 657 / 625 / 523, 1000w against 689, 480w against 335 and 320; box 640w against 463 / 440 / 537, 440w against 366 / 288 / 275 |
| axe-core | 0 violations at all six widths (default rules, including wcag2a, wcag2aa, wcag21aa, wcag22aa, best-practice); incomplete item only `color-contrast` for text over the hero photo, checked by pixel measurement below |
| Reduced motion | With `prefers-reduced-motion: reduce`: hero animation `none`, `scroll-behavior: auto`. Default: `settle` 1200ms and `scroll-behavior: smooth` |
| First screen, phone | Top-bar phone at 8 to 56 of 844 (390) and 8 to 56 of 667 (375). Call button bottom: 762 of 844 at 390; 585 of 667 at 375. Quiet link bottom: 814 of 844 at 390; 637 of 667 at 375. All above the fold |
| First screen, desktop | Top-bar phone and Call button above the fold at 1440 (button 792 to 848 of 900), 1200 (692 to 748 of 800), 1024 (660 to 716 of 768) and 768x1024 (916 to 972 of 1024) |
| Hero text contrast (glyph-accurate: text-hidden screenshot under the painted pixels of each text element, worst pixel) | At 1440: brand 18.44, nav links 8.52 to 16.10, top phone 5.79, kicker 10.01, h1 4.18 (large text, needs 3.0), lead 9.32, proof 17.64, button 7.90, quiet link 17.59. At 1200: top phone 5.24, kicker 7.60, h1 4.68, lead 9.78, proof 17.66. At 1024: top phone 5.08, kicker 6.15, h1 5.19, lead 8.41, proof 17.94. At 768: top phone 6.36, kicker 4.92, h1 7.24, lead 4.93, proof 17.17. At 390: brand 7.04, top phone 6.27, kicker 9.94, h1 13.56, lead 18.59, proof 19.12, button 7.90, quiet link 19.39. At 375: brand 5.87, top phone 5.09, kicker 6.92, h1 11.26, lead 18.18, proof 18.99, button 7.90, quiet link 19.25. The h1 is checked against light gold `#F6E3A1`, the lower-contrast of its two colours |
| Hero scrim fixes | First pixel pass: at 390 the kicker reached 3.22:1 and at 375 the kicker reached 2.33:1 and the h1 2.07:1 (large-text minimum 3.0) because the bottom-anchored copy rises over the bright wall on short phones. Fix: a feathered copy-local plum gradient behind `.hero-copy` under 700px; after the fix all hero text passes at 390 and 375 (numbers above) and the photo's upper half stays clear |
| Button contrast | Plum `#2B0418` 19px weight 600 label on honey gold `#D1A23F` = 7.90:1; hover `#C2932F` passes too |
| Metadata | Title 50 characters, description 146 characters, canonical `https://colinfmalcolm-beep.github.io/demos/looks/seonas-braids/rebuild/`, robots `noindex, nofollow`, OG and Twitter title, description, image `assets/img/og.jpg` 1200x630 (120,225 bytes, real photo p03), image alt, `twitter:card summary_large_image`; JSON-LD `HairSalon` with name, url, telephone `+1-519-760-4835`, PostalAddress 17 Laurine Ave / Guelph / ON / N1E 4N1 / CA, areaServed Guelph, openingHoursSpecification 00:00 to 23:59 all 7 days, aggregateRating 4.7 from 34, hasMap, image og.jpg |
| Transfer | 301 KB at 1440 (images 199 KB, fonts 92 KB), 259 KB at 1200, 237 KB at 1024, 322 KB at 768, 253 KB at 390 and 375; all under 1 MB |

### Changes from the section 4 lock made during QA

- Grid collapse: all 12-column grids with 32 to 56px column gaps switch to `minmax(0,1fr)` single-column under 900px (and the service rows at 700px and below); the gaps alone were wider than a 390px wrap and caused a 636px page.
- The statement side label was shortened from "From a Google review" to "Google review" (it wrapped on two lines at 1200 and 1024 and repeated the source line); the duplicate "Google review" line was removed.
- The visible "(opens in a new tab)" text on the Google listing and Directions links became a visually hidden span, keeping the accessible name and keeping the layout clean.
- The portrait hero source media became `(orientation: portrait)`.
- A feathered copy-local scrim was added behind the hero copy under 700px after the pixel contrast pass (see above).
- The visit phone underline offset was raised to 14px so the gold line sits clear of the parentheses.
- Footer links got min-width 44px and the footer wordmark a 44px height after the first tap-target pass; the "On this page" links become a two-column grid on phones to shorten the footer.
- Favicon: `assets/favicon.svg`, plum square with a honey-gold serif S.

### Self-check against 08-critic-rubric.md (builder check, not an independent critic score)

- Critical-failure list: no fabricated facts (every line traced in section 1); all photos are the shop's own listing uploads, graded once, none upscaled; phone links use `tel:+15197604835` on every Call link; the reviews and Directions links point to the real listing; no body text under 16px; body contrast above 5.6:1; hero contrast measured against the actual glyph boxes; the hero subject (the held braids, parting and gold hoop) is not cut awkwardly at the key breakpoints; no content gated behind JavaScript and motion stops under reduced motion; no gallery (only 3 photos hold up, each used once); keyboard focus visible (3px outline, light gold on dark grounds, deep gold on light); phone and links are native anchors; SEO record matches the ledger. No critical failure found.
- Whole-page rule: sections run photo / cream / plum / sand / wine / cream / footer plum; no composition repeats; the lower half (reviews sheet with verbatim Google quotes, phone display close, identity footer) carries real facts.
- Independent critic pass: not run in this session. The builder's own score is not valid under the rubric; a fresh critic pass is the next step before this page is shown as final.

### Publish record

- PENDING: push to main and live QA to be recorded here.

### Live QA (live URL, Chromium preview browser, 2027-01-01)

- PENDING: live URL QA at 1440x900, 1200x800, 1024x768, 768x1024, 390x844, 375x667 to be recorded here after Pages deploys.
