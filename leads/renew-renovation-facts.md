# Renew Renovation: facts, photo record, references, design lock and QA

Single-direction rebuild: `looks/renew-renovation/rebuild/index.html`. Business picked from the 31 Dec 2026 retro audit (52/100: one photo, same family look as its set, thin proof). Rebuilt 2027-01-01. Fix pass 2027-01-01: see section 7, which supersedes the palette, fonts, type scale, word count and photo variants in sections 4 to 6 where they differ. The old `look-1.html` to `look-5.html`, `facts.md`, `styles.md` and every shared file in `looks/renew-renovation/assets/` were left untouched.

## 1. Facts ledger

Sources of record: Google Maps listing for Renew renovation, place ID `0x882b8b2a3b082083:0xee1a7c5bdcca1830` (`https://www.google.com/maps/place/?q=place_id:ChIJgyAIOyqLK4gRMBjK3Ft8Gu4`), viewed signed out in a browser on 2027-01-01; and the prior listing record `looks/renew-renovation/facts.md` (checked 2026-12-30). The listing shows a limited signed-out view today: header, full hours, phone, address, 21 photos count, review summary, 3 reviews and "More reviews (27)".

| ID | Fact | Value | Source line | Status |
|---|---|---|---|---|
| F1 | Name | Renew Renovation | Listing title "Renew renovation"; old facts note reviews write "Renew Renovations"; brief writes "Renew Renovation" | verified; casing noted |
| F2 | Category | Construction company | Listing category line "Construction company", 2027-01-01 | verified |
| F3 | Address | 539 Parkview Crescent, Cambridge, ON N3H 4Z9 | Listing address block, 2027-01-01; plus code 9JWG+44 Cambridge, Ontario | verified |
| F4 | Phone | (519) 569-1144 | Listing phone line, 2027-01-01; `tel:+15195691144` | verified |
| F5 | Rating and count | 4.9 from 30 Google reviews | Listing header "4.9 (30)" and "30 reviews", 2027-01-01 | verified |
| F6 | Hours | Monday to Thursday 9 a.m. to 5 p.m.; Friday closed; Saturday 9 a.m. to 5 p.m.; Sunday 9 a.m. to 5 p.m. | Listing hours list, 2027-01-01 (Sat, Sun, Mon, Tue, Wed, Thu 9 to 5; Friday shown closed). Google place data as of 2026-11-05 and three directories (Caribou Candour 2026-12-23, ContractorsRanked 2026-12-16, ProsGrade) list Friday Closed | verified; conflicts with old facts, see below |
| F7 | Coordinates | 43.3953185, -80.3747433 | Listing / Google place data, 2027-01-01 | verified |
| F8 | Service: kitchen renovations | Photos r00, r01, r03, r04 (white kitchens, backsplash tile, sink, tap, counters, cabinets) | Listing photos r00, r01, r03, r04 downloaded 2027-01-01; old facts photo lines | verified |
| F9 | Service: bathroom renovations | Photo r02; listing review topic "bathroom remodeling" (2) live 2027-01-01; Raslan Al hareri review "New 2 pieces washroom" | Listing topics 2027-01-01; old facts review record 2026-12-30 | verified |
| F10 | Service: basement finishing | Listing review topic "basement finishing" (2) live 2027-01-01 | Listing topics 2027-01-01 | verified |
| F11 | Service: decks | "building a 600-square-foot deck" | Win OO review, listing 2027-01-01 | verified |
| F12 | Service: front entry finishing | "finishing my front entry" | Win OO review, listing 2027-01-01 | verified |
| F13 | Service: home renovations | "Whether your project is big or small, he is the right person for the job."; category Construction company | Win OO review, listing 2027-01-01; F2 | verified |
| F14 | Review: Lillian Rodriguez | "I found Renew Renovations through the Nextdoor app, and Amjad was fantastic. He took the time to discuss different solutions until we had a clear plan. He arrived on time, completed the work with great care, and left everything spotless. Amjad is polite, professional, and we will definitely hire Renew Renovations again!" | Listing 2026-12-30 (old facts); Google place snippet 2027-01-01 confirms opening words and date 2026-05-23 | verified; full text not re-shown in today's signed-out limited view. Page trims before "again!" with "...". |
| F15 | Review: Tinker Millar | "Great experience fast, good pricing and quality of work. A pleasure doing business with this company. Highly recommend" | Listing review by Tinker Millar (Local Guide, 30 reviews, 6 months ago), 2027-01-01 | verified; shown in full |
| F16 | Review: Raslan Al hareri | "They are professional and they did amazing work. New 2 pieces washroom and i am happy" | Listing 2026-12-30 (old facts); corroborated by buildrenos.com quote; not re-shown in today's limited view | verified 2026-12-30; not visible 2027-01-01 |
| F17 | Review not used | ellie gon (1 star) "Do not book Wesam"; owner reply says no crew member named Wesam and asks to check the phone number | Listing 2027-01-01 | excluded |
| F18 | Review not used | Win OO (5 stars): "Whether your project is big or small, he is the right person for the job. He always gives 100%. I hired him for two projects—finishing my front entry and building a 600-square-foot deck. ..." (contains an em dash and emoji in owner reply) | Listing 2027-01-01 | services only; not quoted on the page |
| F19 | Website / link | Listing website field shows `facebook.com/renewrenovations1`. Old facts: resolves to "Calgarian Handyman | Calgary AB" with the same phone. On 2027-01-01 the link returns a Facebook login wall to a signed-out fetch; content not re-read | Old facts 2026-12-30; fetch 2027-01-01 | not used; not linked |
| F20 | Service area | Cambridge, Ontario (base only) | Address F3. No service-area statement on the listing or its reviews | open for owner: Guelph, Kitchener, Waterloo and other towns not confirmed. A third-party directory (ContractorsRanked) claims "Serves Cambridge and 8 towns within 40 km: Kitchener, Waterloo, Guelph, Paris, New Hamburg, Brant, Brantford and Ancaster" — computed by that site, not the shop |
| F21 | Holiday hours | Listing 2027-01-01: "New Year's Day might affect these hours" | Listing 2027-01-01 | left off the page (date-specific note, stale after 1 Jan) |
| F22 | Directions link | `https://www.google.com/maps/dir/?api=1&destination=Renew%20renovation%2C%20539%20Parkview%20Crescent%2C%20Cambridge%2C%20ON%20N3H%204Z9` | Built from F1 and F3 | built |

Conflicts and resolved values:

- Hours: `looks/renew-renovation/facts.md` (2026-12-30) says "Every day, 9 a.m. to 5 p.m." and notes "Hours might differ" for 31 Dec and "Closed, hours might differ" for 1 Jan. That read was taken while Google replaced Friday's row with the New Year's Day exception. The live listing on 2027-01-01 lists Sat, Sun, Mon, Tue, Wed, Thu 9 a.m. to 5 p.m. and shows Friday closed; the Google place record (data as of 2026-11-05) lists Friday: Closed; three directories updated Nov-Dec 2026 list Friday: Closed. Chosen: Mon-Thu 9 to 5, Fri closed, Sat-Sun 9 to 5. Owner should confirm.
- Name: listing lower-cases "renovation"; brief and old pages use "Renew Renovation"; reviews write "Renew Renovations". Page uses "Renew Renovation" as the business name and keeps the review's own wording inside quotes.
- Reviews: Lillian Rodriguez and Raslan Al hareri were read on the listing on 2026-12-30 and are not in today's signed-out limited view; rating (4.9) and count (30) are unchanged and the Google place snippet still shows Lillian's review opening. Both are used verbatim with names; the owner can re-check when signed in.

NOT FOUND and open for the owner (left off the page):

- Service area towns beyond Cambridge (Guelph, Kitchener, Waterloo and others).
- Regular Friday hours if the listing is wrong; page follows the listing (closed).
- Email, booking link, prices, estimates (free or paid), licence, insurance, WSIB, warranty, years in business, staff count, languages, payment methods.
- Ownership: Amjad is named in Lillian Rodriguez's review; the page does not call him owner outside the quote.
- Whether all five used photos are the shop's own jobs (they are on the shop's Google listing; old facts record them as the business's own uploads).
- The Facebook link's current content (login wall today; old facts found another company's page).

## 2. Photos

Sweep: the listing shows 21 Photos (live 2027-01-01). On 2026-12-30 the old record captured 12 image files at original size: r00 to r05 plus a duplicate of r00, three 1284x845 photos carrying another company's "R REALTOR" watermark (kitchen, bathroom, deck frame), and a 3024x3024 powder room with a toilet and a door. On 2027-01-01 the six work photos r00 to r05 were downloaded again at original size from the listing URLs in `looks/renew-renovation/src/tools/photos.py` (HTTP 200, JPEG). The signed-out limited view today exposes only a partial photo panel ("Photo - Mar 2026"), so the full 21-photo set cannot be re-listed signed out; the 2026-12-30 sweep plus today's six originals stand.

| File | Real size found | Shows | Score /30 | Role |
|---|---|---|---|---|
| r00 | 4032x3024 | White kitchen with a marble-look island, white cabinets, marble-look backsplash, gold tap over a stainless double sink, stainless dishwasher, range, microwave and fridge | 28 (3,3,3,3,3,1,3,3,3,3) | Hero |
| r02 | 4032x3024 | Bathroom with marble-look tile and gold veins, glass shower, white tub, black fluted vanity, backlit mirror, LED strips | 27 (3,3,2,3,3,1,3,3,3,3) | Work feature |
| r01 | 4032x3024 | White shaker kitchen with herringbone tile backsplash, stainless range and microwave, window over the sink, open shelf | 26 (3,3,3,2,3,1,3,3,2,3) | Work right column |
| r03 | 4032x3024 | Gold tap and stainless sink set into the marble-look island counter, range and microwave behind | 25 (3,3,2,2,3,1,3,3,2,3) | Work row 2 left |
| r04 | 4032x3024 | Herringbone tile backsplash and stainless pull-down tap over a sink, window edge at top | 22 (3,3,2,2,3,1,2,2,2,3) | Work row 2 right |
| r05 | 1600x1200 | White kitchen, hexagon backsplash, grey counters, stainless microwave; a person's arm enters at the right edge | 17, reject | Reject (resolution 2, composition 1: arm in frame, clutter; a 25 percent area crop cannot remove the arm) |

Scoring per `docs/system/04-photography.md` section 2, criteria in order: resolution, sharpness, light, composition, subject position, negative space, desktop crop, mobile crop, appeal, relevance.

Rejected (not used): r05 (person's arm at the right edge; only 1600x1200; clutter); duplicate r00; three "R REALTOR" watermarked photos (another company's mark); 3024x3024 powder room with a toilet and door (not finished work, weak composition); other listing images not loadable at original size on 2026-12-30. No stock, no AI, no other shop's photos.

Hero decision: r00 (28/30) and r02 (27/30) are both 4032px wide and pass the resolution gate, so a desktop full-bleed viewport-height photo is technically possible. It was not used: the 4:3 landscape source cannot fill a 390x844 phone screen without keeping only about 35 percent of the width and cutting the room's edges, a split first screen puts the phone, call action and rating on the first phone screen, and the AM Building Solutions rebuild on main uses a full-bleed kitchen cover, so a split keeps the two pages clearly different. r00 runs full-bleed to the right viewport edge at the largest size its pixels allow (662 CSS px at 1440 with the 760w file at DPR 1, 656 px with the 1600w file at DPR 2), and the whole kitchen stays in frame at every width. r00 direction fit: 5/5.

Crop and export record (tool `tools/photo/photo.mjs`, crop 25 percent of area, aspect kept, focus point kept; grade `starters/photo-grade.mjs`, strength 0.9 on every photo; WebP quality 80; nothing upscaled):

| Output stem | Source | Focus | Crop box (px) | Crop size | Area removed | Widths exported (bytes) | Used at |
|---|---|---|---|---|---|---|---|
| hero-kitchen-*.webp | r00.jpg | 30,50 | x162 y203 | 3492x2619 | 25% | 1600 (146,888), 1000 (49,814), 760 (31,092) | first screen, right edge |
| bath-feature-*.webp | r02.jpg | 44,52 | x238 y211 | 3492x2619 | 25% | 1600 (176,194), 1100 (72,134), 760 (36,306) | Work, large feature |
| kitchen-two-*.webp | r01.jpg | 45,52 | x243 y211 | 3492x2619 | 25% | 1200 (126,362), 800 (66,948), 560 (37,536) | Work, right column |
| sink-detail-*.webp | r03.jpg | 50,46 | x270 y186 | 3492x2619 | 25% | 1000 (49,152), 720 (29,658), 460 (15,286) | Work, row 2 left |
| tile-detail-*.webp | r04.jpg | 65,80 | x351 y324 | 3492x2619 | 25% | 1400 (126,048), 1000 (79,088), 660 (43,598) | Work, row 2 right |
| og.jpg | r00.jpg (graded hero crop) | - | x300 y200 of the 1600x1200 hero crop | 1200x630 | - | 1200x630 JPEG (86,945) | Open Graph and Twitter only |

Every used photo appears once on the page; og.jpg repeats the hero photo as the social card only. Alt text describes each photo. No captions under photos.

## 3. Research: trade and references

Trade check: the job to be done is a homeowner in Cambridge or Guelph with one room (kitchen or bathroom), a basement, a deck or an entry who wants a local crew, a clear scope, a phone number and proof of finished work. Kitchen and bath remodeling is the high-intent search; finished-room photos and recent Google reviews are the proof that moves a call. Contractors who sell on phones lead with trade and town, a large real room photo, the phone number and a call action up front, short service scope lines, and named reviews.

References opened in the cloud browser at 1440 and 390 on 2027-01-01 (screenshots in `/tmp/refs/`):

1. GreatHouse Atlanta, https://greathouseatlanta.com/ (Marietta, Georgia design-build remodeler; Web Excellence Award Season 14). Measured tokens: Prata 400/500 for h1 and h2 (h1 60px/90px white centered over a full-bleed kitchen photo with text-shadow 0 0 27px rgba(0,0,0,.4); h2 42px/50.4px; h3 20px), nav links Prata 18px white, body Open Sans 16px `#666666` on `#FFFFFF`; headings `#333333`, some `#000000`; accent `#E75300` (rgb 231,83,0) for h2/h3 lines, the two orange call bands and filled buttons; bands `#FFFFFF`, `#F7F7F7` (projects), `#F2F2F2` (footer), `#E75300` (two orange bands). "Get Started" button: `#E75300` fill, white label Open Sans 700 18px, radius 0, padding 6px 36px, 2px solid border, 47px tall; "Learn More": Open Sans 20px, padding 10px 36px 8px, 56px tall. Hero photo cover is 990px tall at 1440 with a transparent header over it. Section order: hero, stats band ("Remodels Completed"), intro, orange CTA band, services, projects (`#F7F7F7`), about, CTA, orange testimonials band, light grey footer. Not taken: its Divi template code, checkmark and card modules, stats, forms, logo, photos, copy, blue `#2EA3F2` link colour.
2. ALBO Design Build, Toronto, https://alboreno.com/ - home renovation contractor. Measured tokens: white ground `#FFFFFF`; ink `#0F1A27`; CSS var `--color-primary: #EA5514`; buttons `#E24D0C` and `#FF793F`, white label, radius 0, 63px tall desktop / 49px mobile, padding 0 42px, Clash Display 500 15.75px; muted `#717F90`; band `#F7F7F7`; header navy phone block; fonts Clash Display and Anderson Grotesk. Hero: 694px 694px split grid (1402px wide, 500px tall), h1 49px/49px on the left (line 1 orange, rest navy), kitchen photo 694x500 on the right bleeding to the edge. h2 35px desktop / 24.5px mobile. Section order: header, split hero, awards strip, projects, services cards, company block, reviews, cost, process, before/after, FAQ, contact, blog, footer. Taken: the split-with-a-shared-edge hero layout, the review column arrangement and the square button geometry only (see the AM collision note). Not taken: its palette, Clash Display, Anderson Grotesk, checkmark bullets, two filled buttons, forms, claims, photos, copy, code.
3. Zezula Renovation, Toronto, https://zezula-renovation.com/ - full-bleed hero photo with dark overlay and centered Cormorant Garamond 79.2px serif headline, Inter body; paper `#F7F4EF`, ink `#2A2C31`, navy `#1B2436` buttons radius 2px; section order hero, firm, stats, work, services, process, press, collaborators, CTA. Elegant, slow to answer who, what and how to call. Rejected (and Cormorant is a banned default face).
4. KitchenVisions, https://www.kitchenvisions.com/ - Cormorant Garamond 96px hero on a full-bleed kitchen photo, pill buttons, "Define Design Deliver" process, awards, owner, testimonials. Rejected: pill buttons, showroom tone, banned default face.
5. Sawhill Kitchens, https://sawhillkitchens.com/ - Playfair Display 88px light on a full-bleed photo hero, taupe `#B99A84` button, white ground, services, awards, approach, testimonials, about. Rejected: kitchen-only, pastel tone, banned default face.

Also opened and not shortlisted: NYC Renovation (Awwwards nominee; dark editorial, project-led, no phone), Jeff Seals Remodeling (Awwwards nominee; dark, cinematic, heavy scroll), Kingswell Ottawa, Ashton Renovations, deVOL Kitchens, Roundhouse.

Winner: GreatHouse Atlanta, https://greathouseatlanta.com/.

Why it sells hardest to a Guelph-region homeowner: it is the friendliest, clearest of the five. A warm serif headline, a bright real kitchen, a single bright orange Call button, plain white sections with a grey projects band, two orange call bands and a light footer. The palette and Prata face feel like a home, not a contractor template, and the one strong orange is easy to follow on a phone. It also gives Renew a face nothing else in the region uses: no navy, no heavy grotesk, no dark overlay.

AM Building Solutions collision (found on main 2027-01-01): the AM Building Solutions rebuild landed on `main` during this build (commits a5e0982, c2a124e) and it also used ALBO Design Build as its reference: navy `#0F1A27`, deep orange `#E24D0C` / `#B53D07` / `#FF793F`, Clash Display 600/700 with Satoshi, a full-bleed kitchen cover at 100svh with a left Clash headline stack, a navy phone block, square buttons and a navy service band. The brief says this page must look clearly different from the AM rebuild. Shipping ALBO's palette and Clash Display would have made the two renovation pages siblings. Decision: switch the winner to GreatHouse Atlanta and take its exact palette, fonts, button shape, orange bands and light footer; keep the split first screen (type left on white, kitchen photo right at 54/46) from ALBO so the first screens differ at a glance (split white page vs dark full-bleed cover); keep the section rhythm of hero, services, work, reviews, closing call, footer (GreatHouse puts services before projects too). A first draft of the page built in ALBO's own palette and Clash Display was discarded for this reason.

Exact take from the winner (also in the page comment):

- Palette: `#FFFFFF` ground; `#F7F7F7` light band (services, reviews); `#F2F2F2` footer; `#333333` headings and strong text; `#666666` body text (5.74:1 on white, 5.36:1 on the band, 5.13:1 on the footer); `#E75300` orange for the first h1 line, the closing band and its large white display lines; filled buttons `#C44500` (white label 5.0:1; a 0.5:1 adjustment from `#E75300`, where white is 3.73:1, below 4.5:1 for an 18px bold label) and hover `#A63A00`; small text on the orange band `#111111` (5.07:1; `#333333` on orange was measured at 3.39:1 and rejected); white on orange only for large display lines (h2 30-44px, h3 24px, phone 36-64px: 3.73:1, above 3:1 for large text).
- Fonts: Prata 400 (Cyreal, SIL OFL 1.1) for headings, wordmark, pull quote and closing phone; Open Sans variable 300-800 (SIL OFL 1.1) for body, buttons, kickers, labels, hours and footer. Self-hosted latin woff2 from Google Fonts, not from the reference server; licence texts in `assets/fonts/`.
- Hero composition: the reference is a centered Prata 60px/90px white headline over a full-bleed kitchen photo with the nav on top. Not taken, because AM Building Solutions landed with a full-bleed kitchen cover in the same region and the brief asks for a clearly different look. Kept: the split with a shared edge, 54/46: copy left on white, kitchen photo right at 4:3 bleeding to the viewport edge, two-line h1 (orange line 1, ink line 2), lead, proof line, one square filled Call button plus one quiet text link, orange phone button in the top bar. Stacks below 1120px: type, actions, then the full-width photo.
- Section order: top bar, hero, services, work (projects), reviews (testimonials), closing call and visit on the orange band, light grey footer. Reference's stats band, intro, about, blog and forms are left out: no facts support them, and the listing has no booking or email.
- Button shape: square, radius 0, bold Open Sans label, orange fill, reference padding 6px 36px at 47px tall (Get Started) or 20px/56px (Learn More); ours 56px tall at all widths, padding 0 36px, label Open Sans 700 18px, white on `#C44500`.
- Type scale: reference h1 60px/90px, h2 42px/50.4px, h3 20px Prata, body Open Sans 16px, nav Prata 18px; ours h1 50.4px at 1440 (max 52px), 38px phone; h2 42px desktop, 30px phone; h3 24px; pull quote 24-32px Prata; body 18px desktop, 17px phone (raised from the reference's 16px for class-A readability); buttons 18px; footer and bylines 16px.

Copy and code: none taken from any reference. All text comes from the facts ledger; all photos from the business's listing.

## 4. Design lock (as built)

- Direction: F asymmetric / architectural (split first screen, staggered work grid) with C service-led support (service list band); reference winner GreatHouse Atlanta.
- Job in one line: in the first phone screen, show a Cambridge homeowner what Renew Renovation does, show a real kitchen, the 4.9 rating and one orange Call button.
- Reference picked: GreatHouse Atlanta. Why: warm serif and bright orange on white sells a home renovation to a homeowner better than dark heavy type; it also avoids the ALBO palette and Clash Display already used by the AM Building Solutions rebuild.
- Ground rhythm: white (top bar, hero) > `#F7F7F7` (services) > white (work) > `#F7F7F7` (reviews) > `#E75300` (visit close) > `#F2F2F2` (footer). Adjacent grounds always differ; no two sections share a ground adjacently; the orange band is used once.
- Density recipe: airy first screen, compact service list, photo-led work grid, airy pull-quote reviews, dense orange close, tight footer. Style: warm and plain; orange as the single loud note.
- Signature device: the vertical shared edge between the white type panel and the kitchen photo in the first screen, echoed at the close by the white Prata phone on the orange band. Orange appears only where the visitor can act or read the biggest line.
- Section order: top bar, split hero, services, work, reviews, visit close, footer. Take on the reference: services before projects; its orange call band becomes the visit close; its light grey footer is kept.
- Narrative spine: what and where (hero) > scope (services) > proof in photos (work) > proof in words (reviews) > call and visit (close).
- Deliberately left out: forms, sticky mobile bar, icons, checkmarks, numbers, cards, badges, awards, price claims, before/after, FAQ, blog, social links, testimonial stars, second rating mention, JS.
- Default patterns avoided: none of B1 to B12 is used (no rounded cards, equal card grids, giant number row, centered hero stack, pill buttons, giant single word, glow or gradient blur, emoji rows, dark gradient hero with two buttons, pill badge on photo, repeated numbered columns, identical alternating image/text rows). Default-pattern reasons: none needed.
- Mobile reflow: header (wordmark + orange phone button) > hero copy (kicker, 4-line h1 with "in Cambridge." kept together, lead, proof, Call, See the work) > full-width r00 > services list single column with Call at the end > r02, The work + intro, r01, r03 at 72% right, r04 > reviews stack > orange close stack > footer stack. No copy is hidden at any width; nothing centers.
- Motion: no entrance animation; colour hover/focus transitions 180ms and smooth anchor scroll, both off under `prefers-reduced-motion: reduce`. No JavaScript (one JSON-LD block only).
- Content gate: every line maps to F1 to F22. Hero: F1, F3, F8, F9, F10, F11, F12, F13, F5, F4. Services: F8 to F13, F4. Work: F8 (r00 left out of Work: hero only), F9 (r02), F8 (r01, r03, r04). Reviews: F14, F15, F16. Visit: F1, F3, F4, F6, F7, F20. Footer: F1, F3, F4, F6. Left out and open for owner: service towns beyond Cambridge, email, prices, licence, insurance, warranty, years, staff, holiday hours, social link.

Page composition as built:

| Section | Content | Composition | Presentation | Ground |
|---|---|---|---|---|
| Header | wordmark; anchors Services, Work, Reviews, Visit; orange phone button | one bar, wordmark left, anchors right, phone at the far right; mobile keeps wordmark + phone button, hides anchors | header plus square phone button | white |
| Hero | kicker Cambridge, Ontario; h1 Kitchen and bathroom / renovations in Cambridge. (orange line 1); lead Basements, decks and front entries too.; proof 4.9 from 30 Google reviews; Call button; See the work; photo r00 | 12-col grid: cols 1-6 type panel, cols 7-12 photo bleeding to the right edge at 4:3 (662x497 at 1440); actions row on the bottom edge | split with a shared edge | white |
| Services | kicker Services; h2 What we do; line Call with the room and the work you have in mind.; six services with one scope line each; Call button | desktop cols 1-4 hold heading, line and button on the bottom edge; cols 6-12 hold a 2x3 list of Prata labels and Open Sans scope lines, no rules, numbers or icons; 2-up list at 700px and up, single column below, button last | service list on band | #F7F7F7 |
| Work | h2 The work; intro Four photos of finished work.; r02, r01, r03, r04 | 12 cols: r02 cols 1-7; h2, intro and r01 cols 9-13 (r01 bottom-aligned with r02); row 2 r03 cols 2-5 and r04 cols 7-13; single column below 861px with r03 at 72% right; no captions | staggered photo grid | white |
| Reviews | h2 What customers say on Google; Lillian Rodriguez quote; link Read the reviews on Google; Tinker Millar; Raslan Al hareri | cols 1-7 large Prata pull quote and byline and link; cols 8-13 two smaller Open Sans quotes and bylines; single column below 900px | pull quote plus two quotes, no boxes or stars | #F7F7F7 |
| Visit close (#visit) | kicker Renew Renovation; h2 Call to talk about your renovation.; phone; line Call and tell us which room you want to change.; address; Get directions; Hours h3 and 4 rows; Service area h3 and text | cols 1-7 statement, white phone (64px) and address; cols 8-13 Hours and Service area; single column below 901px | closing call on the orange band | #E75300 |
| Footer | Renew Renovation, Cambridge, Ontario; anchors; phone; address; hours summary | 3 columns at 861px and up (name, anchors, contact); stacked below | light footer | #F2F2F2 |

Copy as built (final; ASCII only; no dashes outside the phone number, no exclamation marks, no emoji, no banned words outside verbatim reviews): title Renew Renovation | Renovations in Cambridge, Ontario; description Renew Renovation does kitchen and bathroom renovations, basement finishing, decks and front entries in Cambridge, Ontario. Call (519) 569-1144. Headings: Kitchen and bathroom renovations in Cambridge. / What we do / The work / What customers say on Google / Call to talk about your renovation. Service lines: Kitchen renovations: Cabinets, counters, backsplash tile, sinks and taps. Bathroom renovations: Vanities, tiling, showers, tubs and lighting. Basement finishing: Unfinished basement space turned into finished rooms. Decks: Deck building, including a 600 square foot deck. Front entry finishing: Finishing the space inside the front door. Home renovations: Home renovations, big or small. Close line: Call and tell us which room you want to change. Service area: Cambridge, Ontario. Call to check your address. Footer: Mon to Thu, Sat and Sun, 9 a.m. to 5 p.m. Closed Friday. Reviews: Lillian Rodriguez (trimmed before "again!" with "..."), Tinker Millar and Raslan Al hareri, all verbatim.

## 5. Build, QA and self-check

Build: `looks/renew-renovation/rebuild/index.html` (27.5 KB), 15 WebP files + og.jpg (86,945 bytes), Prata woff2 19,224 bytes + Open Sans variable woff2 48,320 bytes, favicon.svg, licence texts. No JavaScript. One build, no frameworks.

- Widths tested in the cloud browser on the preview host: 1440x900, 1200x800, 1024x768, 768x1024, 699x900, 600x800, 390x844, 375x667, 320x640. Sideways scroll: 0 at every width (documentElement.scrollWidth equals clientWidth).
- Text under 16px: 0 at every width; smallest text 16px (kickers, bylines, footer). Computed sizes: h1 50.4px at 1440 / 42px at 1200 / 60px stacked at 1024 / 38px at 390 and 375; h2 42px desktop / 30px phone; body 18px / 17px on phone (the stylesheet keeps 18px; no text falls below 16px).
- Tap targets under 44px: 0 at every width; buttons and phone 56-64px tall, nav and quiet links 48px, footer links 44px.
- Single-word last lines: 0 at 1440, 1200, 1120, 1024, 900, 768, 699, 600, 390, 375 and 320, checked for h1, h2, h3, p, blockquote p and hours rows with a word-rectangle pass. h1 at phone is 4 lines with "in Cambridge." tied by a non-breaking space so the last line always has two words; h2 headings and close heading use the same tie where wrapped.
- Photos: rendered CSS width never exceeds the chosen file width at DPR 1 and DPR 2. At 1440 DPR 2 the browser picks hero 1600w (shown 656px), bath 1600w (753px), kitchen 1200w (416px), sink 1000w (416px), tile 1400w (641px). At 390 DPR 2 it picks hero 1000w, bath 1100w, kitchen 800w, sink 720w, tile 1000w. All five images carry descriptive alt text.
- Page weight: 27,173 bytes HTML + 66KB fonts + hero 143KB + bath 172KB + kitchen 123KB + sink 48KB + tile 123KB = 675KB at 1440 DPR 2 (measured resource timing); 383KB at 390 DPR 2 (normal lazy loading). og.jpg is not loaded by the page (86,945 bytes, 1200x630, real JPEG).
- First screen: at 1440x900 header 76px + hero 492px = 568px; Call button bottom at 524px, visible without scrolling. At 390x844 Call button bottom at 431px and the kitchen photo starts at 576px; phone number, rating, Call and See the work are all on the first phone screen.
- Accessibility: axe-core 4.10.2, 0 violations (37 passes) at 1440 and 0 at 390. One h1; landmarks header, nav (two labels), main, footer; skip link; focus-visible outlines 3px (#C44500 on light grounds, 5.0:1; #111111 on the orange band, 5.07:1). Reduced motion: scroll-behavior auto and transition 0s under `prefers-reduced-motion: reduce`; smooth scroll (0.18s colour transitions) otherwise. No-JS: the page has no executable script, so every element renders without JavaScript.
- Contrast of the final computed colours (WCAG): white on button #C44500 5.0:1; white on hover #A63A00 6.51:1; #666666 on white 5.74:1, on #F7F7F7 5.36:1, on #F2F2F2 5.13:1; #333333 on white 12.63:1, on #F7F7F7 11.79:1, on #F2F2F2 11.29:1; #111111 on #E75300 5.07:1; #E75300 on white 3.73:1 (first h1 line only, 38px and up, large text); white on #E75300 3.73:1 (h2, h3, phone only, 24px and up, large text); #C44500 focus ring on white 5.0:1, on #F7F7F7 4.67:1, on #F2F2F2 4.47:1.
- Metadata: title 54 chars; description 147 chars; canonical; robots noindex, nofollow; theme-color #E75300; Open Graph and Twitter with 1200x630 og.jpg and alt; HomeAndConstructionBusiness JSON-LD parses (name, description, url, telephone +1-519-569-1144, image, PostalAddress, GeoCoordinates, areaServed Cambridge, openingHoursSpecification Mon-Thu and Sat-Sun 09:00-17:00, aggregateRating 4.9/30, sameAs Maps place URL); no priceRange, no founder, no email (not sourced).
- Copy checks: ASCII only (0 non-ASCII characters); no en or em dashes, no exclamation marks, no emoji; the only hyphens are the five phone numbers; "quality" appears only inside Tinker Millar's verbatim review and "care" only inside Lillian Rodriguez's verbatim review; no other banned word; no "free estimate", price, warranty or area claim.
- Regression note: local python http.server returns 304 for cached images and Chromium sometimes left those lazy images unpainted in a full-page screenshot taken without scrolling; with a normal scroll pass and `img.decode()` all five images paint at every width (screenshots rn3-1440, rn3-1024, rn3-768, rn3-699, rn3-390, rn3-375). A CSS custom-property clash (`--body` used for both the font stack and the text colour) was found by computed-colour checks and fixed by renaming the colour token to `--text`; body text now computes to rgb(102,102,102).

Self-check against `docs/system/08-critic-rubric.md` (self, not an independent critic; independent critic pass not run): first impression clear (real kitchen, orange Call, plain words); content answers who, what, where, proof, action; hierarchy h1 > h2 > body with the phone the largest line after the h1; composition varies (split, list band, staggered grid, pull quote, orange close); type uses Prata and Open Sans, not banned faces; copy plain and sourced; reviews verbatim; no banned words outside quotes; metadata, JSON-LD, axe 0, reduced motion, no JS, page weight under 1 MB; every photo the shop's own, cropped 25 percent, never upscaled. Known limits: no independent critic score; Lillian Rodriguez and Raslan Al hareri reviews were not visible in today's signed-out listing view; service towns, email, prices, licence, insurance and warranty are unconfirmed and left off; one photo (r04) is a tight detail photo scoring 22/30.

## 6. Publish record

Published 2027-01-01 from `main` through one-shot GitHub Actions workflow `.github/workflows/renew-renovation-rebuild.yml` (added in `4e23376ac2d0e77890f66d82ddf68650fe8628d1`, triggered on push of the workflow file). The job downloaded a tar.gz payload and a manifest from envs.sh, checked both sha256 digests and every file in the manifest, refused to overwrite existing target paths, copied the files, 3-way merged `docs/system/ledger.md` against the current `main` copy, removed the workflow file, committed and pushed to `main`.

- Publish commit: `9998acce37929893c991fd5a9fb8962862394c0d` ("Rebuild Renew Renovation at looks/renew-renovation/rebuild with facts, references and QA"). Parent: `4e23376`. Changed paths: `looks/renew-renovation/rebuild/` (index.html, 15 WebP, og.jpg, 2 woff2, 3 font text files, favicon.svg), `leads/renew-renovation-facts.md`, one added row in `docs/system/ledger.md`, and deleted `.github/workflows/renew-renovation-rebuild.yml`. No other path changed.
- Workflow on `main` after publish: absent. The publish added commits `4e23376` and `9998acc` only.
- Payload: payload.tar.gz 1,290,472 bytes, sha256 `eab5519eebdd4c269566bf3e7c5fbee264b95106d547f946041b60260a20ab05`; manifest.sha256 sha256 `d58a3e39b558bfea73c2656ec5615e6ba499fa5b914c419c3302cf8c4091f13f`.
- Live URL: https://colinfmalcolm-beep.github.io/demos/looks/renew-renovation/rebuild/
- Live check after publish (2027-01-01): HTTP 200, 27,507 bytes; sha256 of the served index.html equals the repo file (`b8761560a5aa3367...`). hero-kitchen-1600.webp, og.jpg, prata-latin-400.woff2, open-sans-latin-var.woff2 and favicon.svg all return 200 with the right content types (image/webp, image/jpeg, font/woff2, font/woff2, image/svg+xml).
- Live browser QA on the GitHub Pages URL: widths 1440, 1024, 768, 699, 390 and 375 all have sideways scroll 0, rendered text under 16px 0, taps under 44px 0, single-word last lines 0. Prata 400 and Open Sans 700 loaded; all five photos painted (hero 1600, bath 1100, kitchen-two 800, sink 720, tile 1000 at 1440 DPR 1). axe-core 4.10.2: 0 violations, 37 passes. Title "Renew Renovation | Renovations in Cambridge, Ontario"; h1 "Kitchen and bathroom renovations in Cambridge."; canonical self URL; robots noindex, nofollow; JSON-LD HomeAndConstructionBusiness. At 390x844: header 72px, Call button spans y 426 to 482, proof "4.9 from 30 Google reviews" is in the first screen. Live screenshots at 1440 and 390 reviewed.
- Ledger note: on `main` at `5587945` (before this publish) the ledger no longer had the Tortuga Landscaping rebuild row or the AM Building Solutions rebuild row; both were present at `c2a124e`. The Royal City Plumbing publish commit `518d390` replaced or dropped them. This publish did not edit or restore any other row; it only added the Renew Renovation row after the Royal City row. Flag this for the system owner.
- Not done: no independent critic pass on the page.

## 7. Fix pass 2027-01-01

Independent critic: 84/100 against the 95 gate, no critical faults. Scope: fix N1 (identity), N2 (type scale) and N3 (echo rows) only. Layout, section order, section rhythm and other copy unchanged.

### N1 identity

- Source material checked: the shop's own listing photos r00 to r04 (white kitchens, marble-look slabs with gold veins, brass/gold taps and cabinet pulls, black fluted vanity, herringbone tile) and the repo assets. No shop logo, sign or van is in the repo, on the Google listing (the cover photo and the "Photo of Renew renovation" button both show r02), or on the public directory pages fetched 2027-01-01 (ProsGrade, Birdeye, allbizcanada, Ontario Home Renovations Directory; their images are directory marks or the same listing photos). The old Facebook link still resolves to another company's page per old facts and was not used. Identity is taken from the work itself; no logo, sign or van was invented.
- Accent: deep antique brass `#7A5A1E` (hue 39.1 degrees), taken from the brass/gold taps, pulls and marble veins in r00 to r03. The bright brass/gold in the photos measures about `#B08A45` and fails 4.5:1 at 3.20:1 against white (2.98:1 on `#F7F7F7`), so it is not used for text or button fills. `#7A5A1E` is a deeper shade of the same hue: white on it 6.35:1, it on white 6.35:1, it on `#F7F7F7` 5.92:1, it on `#F2F2F2` 5.67:1; hover `#5F4515` with white 8.94:1. The visit band is `#7A5A1E`; all text on it is white (small and large; 6.35:1). Focus ring `#7A5A1E` on light grounds (6.35:1) and `#FFFFFF` on the band (6.35:1). One accent only. Neutral grounds and text (`#FFFFFF`, `#F7F7F7`, `#F2F2F2`, `#333333`, `#666666`) stay as before; body text `#666666` is 5.74:1 on white, 5.36:1 on `#F7F7F7`, 5.13:1 on `#F2F2F2`.
- Display face: Fraunces variable 600 (optical size 144 on h1/h2/h3; 600 wordmark, headings and visit phone; 500 pull quote), a soft warm serif that matches the crafted brass, marble and fluted finishes. Prata removed (`prata-latin-400.woff2` and `OFL-prata.txt` deleted; `fraunces-latin-var.woff2` 67,380 bytes and `OFL-Fraunces.txt` added; README updated). Body face stays Open Sans variable; body 18px, hours 17px, labels 16px, never below 16px.
- Theme colour and favicon fill changed to `#7A5A1E`; the R path stays white.

### N2 type scale

- h1 `clamp(38px, 4.17vw, 60px)` (the old 1120px override to 52px is gone): 60px at 1440, 50.04px at 1200, 42.70px at 1024, 38px at 768, 699, 390 and 375.
- Visit phone `clamp(32px, 3.33vw, 48px)`: 47.95px at 1440, 39.96px at 1200, 34.10px at 1024, 32px at 768, 699, 390 and 375. The phone stays prominent and is always smaller than h1.
- h2 base 42px at 1440 / 40.8px at 1200 / 34.82px at 1024 / 30px below; visit h2 44 / 37.2 / 31.74 / 30px; h3 24px. h1 is the largest line at every width.

### N3 echo rows and word count

- Removed: work intro "Four photos of finished work." (5 words); visit line "Call and tell us which room you want to change." (10 words, repeated the services intro line); and the four service descriptions that restated their headings: Basement finishing "Unfinished basement space turned into finished rooms." (7), Decks "Deck building, including a 600 square foot deck." (8), Front entry finishing "Finishing the space inside the front door." (7), Home renovations "Home renovations, big or small." (5). Kitchen and Bathroom scope lines stay.
- Word count: 254 words in the source text (296 before; 42 removed), 250 in rendered `innerText` below 860px where the top nav is hidden by layout. No echo prose line remains; name, phone, nav labels, call buttons and hours summary remain as functional repeats. All six service headings remain; all facts F1 to F22 remain true.

### Photos added for the 2x QA gate

- The DPR 2 sweep found two upscales in the original export: hero-kitchen at 1024 (displayed 1009 CSS px, needs 2018px at 2x; old max 1600) and kitchen-two at 768 and 699 (needs 1378px and 1240px; old max 1200).
- Added `hero-kitchen-2200.webp` (2200x1650, 307,814 bytes) from r00, crop x162 y203 3492x2619, grade 0.9, WebP q80; added `kitchen-two-1600.webp` (1600x1200, 183,886 bytes) from r01, crop x243 y211 3492x2619, grade 0.9, WebP q80. Both are downscales from the same raw listing photos and crops (no upscaling). srcset updated with 2200w and 1600w. The rebuild now has 17 WebP files + og.jpg.

### Local QA 2027-01-01 (preview host)

| Width | scrollWidth = clientWidth | h1 px | phone px | Call bottom / fold | text <16 | taps <44 | axe | upscaled 1x / 2x | weight 1x / 2x (bytes) |
|---|---|---|---|---|---|---|---|---|---|
| 1440 | 1425 = 1425 | 60 | 47.95 | 523.6 / 900 | 0 | 0 | 0 (37 passes) | 0 / 0 | 374,932 / 750,048 |
| 1200 | 1185 = 1185 | 50.04 | 39.96 | 452.6 / 900 | 0 | 0 | 0 | 0 / 0 | 289,226 / 690,696 |
| 1024 | 1009 = 1009 | 42.70 | 34.10 | 371.9 / 768 | 0 | 0 | 0 | 0 / 0 | 405,038 / 832,061 |
| 768 | 753 = 753 | 38 | 32 | 402.5 / 1024 | 0 | 0 | 0 | 0 / 0 | 423,021 / 807,585 |
| 699 | 684 = 684 | 38 | 32 | 402.5 / 900 | 0 | 0 | 0 | 0 / 0 | 368,470 / 807,592 |
| 390 | 375 = 375 | 38 | 32 | 442.0 / 844 | 0 | 0 | 0 (37 passes) | 0 / 0 | 289,148 / 423,029 |
| 375 | 360 = 360 | 38 | 32 | 481.5 / 667 | 0 | 0 | 0 | 0 / 0 | 289,209 / 368,473 |

- Local checks at all widths: 0 console errors, 0 failed requests, Fraunces and Open Sans loaded, 0 upscaled images at DPR 1 and DPR 2 (all five images painted), max weight 832,061 bytes at 1024 DPR 2 and 423,021 bytes at 768 DPR 1; all under 1 MB. axe-core 4.10.2: 0 violations (37 passes) at 1440 and 390; live QA runs axe at all seven widths. First screen at 390x664: Call button bottom 442px, above the fold.

### Live QA 2027-01-01 (GitHub Pages)

| Width | scrollWidth = clientWidth | h1 px | phone px | Call bottom / fold | text <16 | taps <44 | axe | upscaled 1x / 2x | weight 1x / 2x (bytes) | console / failed |
|---|---|---|---|---|---|---|---|---|---|---|
| 1440 | 1425 = 1425 | 60 | 47.95 | 523.6 / 900 | 0 | 0 | 0 (37 passes) | 0 / 0 | 373,943 / 748,846 | 0 / 0 |
| 1200 | 1185 = 1185 | 50.04 | 39.96 | 452.6 / 900 | 0 | 0 | 0 (37 passes) | 0 / 0 | 288,020 / 689,432 | 0 / 0 |
| 1024 | 1009 = 1009 | 42.70 | 34.10 | 371.9 / 768 | 0 | 0 | 0 (37 passes) | 0 / 0 | 403,816 / 830,864 | 0 / 0 |
| 768 | 753 = 753 | 38 | 32 | 402.5 / 1024 | 0 | 0 | 0 (37 passes) | 0 / 0 | 421,844 / 806,370 | 0 / 0 |
| 699 | 684 = 684 | 38 | 32 | 402.5 / 900 | 0 | 0 | 0 (37 passes) | 0 / 0 | 367,294 / 806,370 | 0 / 0 |
| 390 | 375 = 375 | 38 | 32 | 442.0 / 844 | 0 | 0 | 0 (37 passes) | 0 / 0 | 288,020 / 421,844 | 0 / 0 |
| 375 | 360 = 360 | 38 | 32 | 481.5 / 667 | 0 | 0 | 0 (37 passes) | 0 / 0 | 288,020 / 367,294 | 0 / 0 |

- Live checks: axe-core 4.10.2, 0 violations (37 passes) at all seven widths; 0 text under 16px; 0 taps under 44px; 0 sideways scroll; 0 upscaled images at DPR 1 and DPR 2; 0 console errors and failed requests; Call action above the fold at every width; Fraunces and Open Sans loaded; all five photos painted. First screen at 390x664: Call bottom 442px, above the fold, smallest text 16px. Max weight 830,864 bytes at 1024 DPR 2 and 421,844 bytes at 768 DPR 1; page at 1440 DPR 1 is 373,943 bytes, all under 1 MB.
- Live metadata: title "Renew Renovation | Renovations in Cambridge, Ontario"; theme-color #7A5A1E; robots noindex, nofollow; JSON-LD HomeAndConstructionBusiness, name Renew Renovation, tel +1-519-569-1144, aggregateRating 4.9/30. Live screenshots reviewed at 1440, 1200, 1024, 768, 699, 390 and 375 (first screen and full page) plus 390x664 first screen (files `work/rn-fix/live-*`).

### Fix pass publish record

- Publish commit: `ca80348809daa5e2555bbb77e79856f2a0e3d7ab` ("Fix Renew Renovation rebuild: brass accent and Fraunces display from shop work, h1 60px scale, echo rows removed"). Parent: `d9b5fb0a8ce195b7c78a8adf4965bede39286c72` (temporary workflow added). Changed paths: `looks/renew-renovation/rebuild/index.html`, `assets/favicon.svg`, `assets/fonts/fraunces-latin-var.woff2`, `assets/fonts/OFL-Fraunces.txt`, `assets/fonts/README.txt`, `assets/img/hero-kitchen-2200.webp`, `assets/img/kitchen-two-1600.webp`, deleted `assets/fonts/prata-latin-400.woff2` and `assets/fonts/OFL-prata.txt`, `leads/renew-renovation-facts.md`, `docs/system/ledger.md`, deleted `.github/workflows/renew-renovation-fix.yml`. No other path changed.
- Workflow: one-shot `.github/workflows/renew-renovation-fix.yml`, run 53141023102, conclusion success; removed from `main` in the publish commit.
- Payload: payload.tar.gz 1,844,438 bytes, sha256 `6caadddb513e4492ad150498186dd1a935a75e7ab43e1e039acd396d0f5e8279`; manifest.sha256 sha256 `399bdb790efed22c7b5b4e43f5e7a155089287c49506a36300cf3cdd3339f205` (28 files).
- Live URL: https://colinfmalcolm-beep.github.io/demos/looks/renew-renovation/rebuild/
- Live check after publish (2027-01-01): index HTTP 200, 27,993 bytes; served index.html sha256 `2d755851fcfabf86adbfb1f8a6555b2b9e13ed0bc1e60168b270260bba7cd6b7` equals the repo file. New assets 200: fraunces-latin-var.woff2 67,380 bytes, OFL-Fraunces.txt 4,391, README.txt 849, hero-kitchen-2200.webp 307,814, kitchen-two-1600.webp 183,886, favicon.svg 288. Removed prata-latin-400.woff2 and OFL-prata.txt return 404.
- Ledger: legacy Renew look-set row marked superseded; Renew rebuild row added after the Craig Dool rebuild row.
- Not done: no independent critic pass on the fix pass.
- Open for owner (unchanged): service towns beyond Cambridge, Friday hours confirmation (listing says closed), email or booking link, prices or estimates, licence, insurance, WSIB or warranty, years in business, staff count, languages, payment methods, ownership outside the review quote, whether all five used photos are the shop's own jobs, and the Facebook link content. The shop has no confirmed public logo, sign or van; the page identity comes from the work photos.



## 8. Second fix pass 2027-01-01 (critic band 88 to 93, 95 gate)

A second critic pass scored the five live rebuild pages in the 88 to 93 band against the 95 gate with no critical faults. This pass changes only items 2a to 2c for this page. Layout, section order, section rhythm, copy, facts, palette and the Open Sans body face are unchanged.

### What changed

- **2a Archivo display, Fraunces removed.** Deleted `assets/fonts/fraunces-latin-var.woff2` and `assets/fonts/OFL-Fraunces.txt`; updated `assets/fonts/README.txt`. Added Archivo variable (`assets/fonts/archivo-latin-var.woff2`, `OFL-Archivo.txt`) at weights 600 and 700 only: h1, h2, h3, lead quote, side quotes and visit phone at 600; wordmark (header brand and footer name) at 700, uppercase, letter-spacing 0.08em (22px at desktop, 19px below 900, 1.76px and 1.52px tracking). Body stays Open Sans variable 400/700. No banned face loads.
- **2b brass rule detail.** One small solid rule, 56x3px, no gradient: `.hero-rule` directly under the h1 and `.visit-rule` at the top of the visit block. `.hero-rule` is the brass `#7A5A1E`. Deviation: the visit band ground is the brass `#7A5A1E` itself, so a brass rule is invisible there; `.visit-rule` is white (`#FFFFFF`) on the band at the same 56x3px size and position. This is the one place the brief's exact colour could not be kept.
- **2c scale and weight.** h1 60px at 1440 (50.04 at 1200, 42.70 at 1024, 38 at 768 and below); phone 47.95px at 1440, 39.96 at 1200, 34.10 at 1024, 32 below; phone smaller than h1 at every width. DPR 2 weight under 1 MB at every width.
- **Header at 390 and 375.** The wider uppercase Archivo wordmark no longer fits the top row beside the Call button, so the header wraps to two rows (brand row, Call button below) at 390 and 375 (header height 104px). Nothing else changed to work around it; the Call action in the hero stays above the fold (bottom 528.5 at 390x844 and 375x667).

### Local QA after the second fix pass (Chromium in the preview browser, 2027-01-01)

At 1440x900, 1200x800, 1024x768, 768x1024, 699x900, 390x844 and 375x667. Screenshots saved in `work/five/shots/renew-{width}-top.jpg` and `-full.jpg` (not committed); metrics in `work/five/qa-renew-dpr1.json` and `work/five/qa-renew-dpr2.json` (not committed).

| Width | scrollWidth = clientWidth | h1 px | phone px | Call bottom / fold | text <16 | taps <44 | axe | upscaled 1x / 2x | weight 1x / 2x (bytes) |
|---|---|---|---|---|---|---|---|---|---|
| 1440 | 1425 = 1425 | 60 | 47.95 | 550.7 / 900 | 0 | 0 | 0 (0 incomplete) | 0 / 0 | 362,063 / 737,199 |
| 1200 | 1185 = 1185 | 50.04 | 39.96 | 519.6 / 800 | 0 | 0 | 0 | 0 / 0 | 276,373 / 677,785 |
| 1024 | 1009 = 1009 | 42.70 | 34.10 | 431.3 / 768 | 0 | 0 | 0 | 0 / 0 | 392,169 / 819,217 |
| 768 | 753 = 753 | 38 | 32 | 417.5 / 1024 | 0 | 0 | 0 | 0 / 0 | 410,197 / 794,723 |
| 699 | 684 = 684 | 38 | 32 | 417.5 / 900 | 0 | 0 | 0 | 0 / 0 | 355,647 / 794,723 |
| 390 | 375 = 375 | 38 | 32 | 528.5 / 844 | 0 | 0 | 0 | 0 / 0 | 276,373 / 410,197 |
| 375 | 360 = 360 | 38 | 32 | 528.5 / 667 | 0 | 0 | 0 | 0 / 0 | 276,373 / 355,647 |

- Fonts loaded: Archivo variable 600 to 700 and Open Sans variable 400/700 at every width; no Fraunces, Inter, Roboto, Arial, DM Sans, Playfair, Cormorant or Instrument request. Rules computed: `.hero-rule` rgb(122,90,30) 56x3, `.visit-rule` rgb(255,255,255) 56x3. 0 console errors, 0 page errors, 0 failed requests at every width. axe-core: 0 violations and 0 incomplete at all 7 widths (40 passes). Max DPR 2 weight 819,217 bytes at 1024 and 737,199 bytes at 1440; max DPR 1 weight 410,197 bytes at 768; all under 1 MB. Screenshots reviewed at 1440 (top and full), 390 and 375 (top).
- Not done: fresh independent critic score after this pass; Lighthouse, a real phone and 200 percent zoom not run.

### Publish record (second fix pass)

- Publish commit: `ef05b1b35c1df1c9e3dd71809c4bcd7a737df1d6` ("Fix Renew Renovation rebuild: Archivo display replaces Fraunces, brass rules, h1 60px", github-actions[bot]; parent `25a6d15f49b37d6c826f41abeb76dfd14408c315`). 8 files changed: `looks/renew-renovation/rebuild/index.html`, `assets/fonts/README.txt`, added `archivo-latin-var.woff2` and `OFL-Archivo.txt`, deleted `fraunces-latin-var.woff2` and `OFL-Fraunces.txt`, `leads/renew-renovation-facts.md`, `docs/system/ledger.md`. No other path changed.
- Payload: same six-part payload as Tortuga above (`work/five/pub/payload.tar.gz`, sha256 `8ff11daa00305e262c820d2688c764911becec9bac3f05e752858fd121a38d9a`).
- Live URL: https://colinfmalcolm-beep.github.io/demos/looks/renew-renovation/rebuild/. Live check 2027-01-01: live `index.html` HTTP 200, sha256 `78ea73771b73fab8b8d3b44a314eb6a6025a2df871a8034c550031e11c6f8de3`, equals the committed file; all 24 asset files on the commit return 200 with sha256 matching the commit; deleted Fraunces font and licence return 404.
- Live browser QA (Playwright Chromium, fresh context per width, DPR 2, 2027-01-01) at 1440, 1200, 1024, 768, 699, 390, 375: page 200, 0 console errors, 0 failed requests, 0 4xx/5xx, all images loaded; Archivo 600 to 700 and Open Sans loaded; no sideways scroll; Call bottom 550.7/900, 519.6/800, 431.3/768, 417.5/1024, 417.5/900, 528.5/844, 528.5/667; live DPR 2 transfer 719,660 bytes at 1440, 660,246 at 1200, 801,678 at 1024, 777,184 at 768 and 699, 392,658 at 390, 338,108 at 375; all under 1 MB.
- Not done: no fresh independent critic pass after this second fix pass.


## 9. Third fix pass 2027-01-01 (critic 92/100, 95 gate)

The third independent critic pass scored this page 92/100. This pass changes only the three items listed for Renew and changes no business fact. Palette, brass rules (including the white visit-band rule), copy, hero split, work photos and footer stay.

### What changed

- **Display face Spectral.** Removed `archivo-latin-var.woff2`, `OFL-Archivo.txt` and updated `assets/fonts/README.txt`; added `spectral-latin-600.woff2`, `spectral-latin-700.woff2` and `OFL-Spectral.txt`. Spectral 600 for h1, h2, h3, quotes and visit phone; 700 for the uppercase 0.08em wordmark (header brand and footer name). Body stays Open Sans variable. No banned face loads. Spectral is not loaded by any other page under `looks/` or `exports/` (checked before commit).
- **Call actions cut to two.** Removed the header phone button (`.top-tel`) and the services Call button (`.services-cta`) with its CSS. The two remaining Call actions are the hero Call button and the visit band phone; the footer keeps its plain underlined phone link as contact text. To keep the two-row header at 390 and 375 after the header Call button was removed, the four existing section links now show as a second row under the brand at 480px and below (header height 104px at 390 and 375, with 48px tall links and 17px text; desktop stays one row at 76px).
- **Services evened out with grouped items.** The services list now has two described rows, Kitchen renovations and Bathroom renovations, with the same description lines, and one full-width Also group holding the other four services in one line: "Basement finishing, decks, front entry finishing and home renovations." All six services and their facts remain; no price, scope claim or description is invented. No services Call button.

### Local QA after the third fix pass (Chromium, DPR 2, fresh context per width, 2027-01-01)

At 1440x900, 1200x800, 1024x768, 768x1024, 699x900, 390x844 and 375x667. Screenshots saved in `shots/fix2/renew-1440-full.png` and `shots/fix2/renew-390-full.png`.

| Width | scrollWidth = clientWidth | h1 px | phone px | Call bottom / fold | small text / taps <44 | DPR 2 bytes | errors / failed / 4xx |
|---|---|---|---|---|---|---|---|
| 1440 | 1425 = 1425 | 60 | 47.95 | 551 / 900 | 0 / 0 | 750,909 | 0 / 0 / 0 |
| 1200 | 1185 = 1185 | 50.04 | 39.96 | 520 / 800 | 0 / 0 | 691,495 | 0 / 0 / 0 |
| 1024 | 1009 = 1009 | 42.70 | 34.10 | 431 / 768 | 0 / 0 | 832,927 | 0 / 0 / 0 |
| 768 | 753 = 753 | 38 | 32 | 418 / 1024 | 0 / 0 | 808,433 | 0 / 0 / 0 |
| 699 | 684 = 684 | 38 | 32 | 418 / 900 | 0 / 0 | 808,433 | 0 / 0 / 0 |
| 390 | 375 = 375 | 38 | 32 | 497 / 844 | 0 / 0 | 423,907 | 0 / 0 / 0 |
| 375 | 360 = 360 | 38 | 32 | 497 / 667 | 0 / 0 | 369,357 | 0 / 0 / 0 |

- Fonts loaded: Spectral 600/700 and Open Sans variable at every width; no Archivo, Fraunces, Inter, Roboto, Arial, DM Sans, Playfair, Cormorant or Instrument request.
- Computed rules: `.hero-rule` rgb(122,90,30) 56x3 brass; `.visit-rule` rgb(255,255,255) 56x3 white on the brass band, unchanged. h1 60px at 1440 and visit phone always below h1. Header two rows at 390 and 375 (brand row plus section-link row, height 104px, brand bottom 52 and nav top 52) and one row at 699 and above; hero Call above the fold at every width. Images all at or above 1x at every width; 0 upscaled. Worst DPR 2 weight: 832,927 bytes at 1024, under 1 MB. No fresh independent critic score after this pass.

### Publish record (third fix pass)

- Publish commit `41062d534ee89d81d60c088c20c76cde8c522790`, plus follow-up commit `f48d4f944b96bf66315ae9425bea41b327cf05bc` keeping the two-row header at 390 and 375 with the existing section links under the brand. Live QA after the follow-up on 2027-01-01 at 7 widths with cache buster on the live page: 0 console errors, 0 failed requests, 0 4xx, 0 sideways scroll, Spectral 600/700 and Open Sans variable loaded, hero Call above the fold at every width (bottom 551/900, 520/800, 431/768, 418/1024, 418/900, 529/844, 529/667), header two rows at 390 and 375 (104px tall) and one row at 699 and above, all images loaded. Live DPR 2 transfer weight (Chromium, fresh cache per width, includes headers): 731,168 bytes at 1440, 671,754 at 1200, 813,186 at 1024, 788,692 at 768 and 699, 404,166 at 390, 349,616 at 375; worst 813,186 at 1024, under 1 MB. Live screenshots: `shots/fix2/renew-1440-full.png`, `shots/fix2/renew-390-full.png`.

## 10. Fourth fix pass 2027-01-01 (critic 94/100, 95 gate)

The fourth independent critic pass scored this page 94/100 against the 95 gate. This pass fixes only the two layout faults listed for Renew and changes no business fact, copy, colour, type, photo or footer.

### What changed

- **Section links at 768 and 699.** The two-row header used at 390 and 375 now applies at 859px and below, so the four section links show under the brand at 768 and 699 as well; from 860px the header stays one row. Each link keeps min-height 48px and min-width 44px and is visible at every width from 375 to 1440. The header is 104px tall at 768 and 699; the hero Call button stays above the fold at every width.
- **Work heading before the first work photo.** The "The work" heading (`.work-head`) is moved before the bathroom photo figure in the DOM inside `.work-grid`. Below 861px the heading now comes before the first work photo; at 861px and up it keeps its existing place in the right column, top-aligned with the bathroom photo, so the 1440 layout is unchanged.

### Local QA after the fourth fix pass (Chromium, DPR 2, fresh context per width, 2027-01-01)

At 1440x900, 1200x800, 1024x768, 768x1024, 699x900, 390x844 and 375x667.

| Width | scrollWidth = clientWidth | nav links | header rows / height | h2 before first work photo | Call bottom / fold | small text / taps <44 | DPR 2 bytes | errors / failed / 4xx |
|---|---|---|---|---|---|---|---|---|
| 1440 | 1425 = 1425 | 4 visible, 48px tall | 1 row / 76px | side by side, top aligned (unchanged) | 551 / 900 | 0 / 0 | 749,804 | 0 / 0 / 0 |
| 1200 | 1185 = 1185 | 4 visible, 48px tall | 1 row / 76px | side by side, top aligned (unchanged) | 520 / 800 | 0 / 0 | 690,389 | 0 / 0 / 0 |
| 1024 | 1009 = 1009 | 4 visible, 48px tall | 1 row / 76px | side by side, top aligned (unchanged) | 431 / 768 | 0 / 0 | 831,821 | 0 / 0 / 0 |
| 768 | 753 = 753 | 4 visible, 48px tall | 2 rows / 104px | yes (heading 34px above photo) | 450 / 1024 | 0 / 0 | 807,328 | 0 / 0 / 0 |
| 699 | 684 = 684 | 4 visible, 48px tall | 2 rows / 104px | yes (heading 34px above photo) | 450 / 900 | 0 / 0 | 807,328 | 0 / 0 / 0 |
| 390 | 375 = 375 | 4 visible, 48px tall | 2 rows / 104px | yes (heading 34px above photo) | 529 / 844 | 0 / 0 | 422,798 | 0 / 0 / 0 |
| 375 | 360 = 360 | 4 visible, 48px tall | 2 rows / 104px | yes (heading 34px above photo) | 529 / 667 | 0 / 0 | 368,248 | 0 / 0 / 0 |

- Nav links measured at 768 and 699: Services 64x48, Work 44x48, Reviews 64x48, Visit 44x48, all visible, all 48px tall and at least 44px wide; the nav is display flex at every width from 375 to 1440.
- Fonts loaded: Spectral 600/700 and Open Sans variable at every width; no banned face request. Images all loaded at or above 1x. Worst DPR 2 weight: 831,821 bytes at 1024, under 1 MB. No fresh independent critic score after this pass.

### Publish record (fourth fix pass)

- Publish commit `34a2cb47d17f9c8064dcc2c68072cd7a3c618bc2`. Live QA 2027-01-01 at 7 widths with cache buster on the live page: 0 console errors, 0 failed requests, 0 4xx, 0 sideways scroll, Spectral 600/700 and Open Sans variable loaded, hero Call above the fold at every width (bottom 551/900, 520/800, 431/768, 450/1024, 450/900, 529/844, 529/667), nav visible at 768 and 699 with Services 64x48, Work 44x48, Reviews 64x48 and Visit 44x48 (two rows, 104px header), one row at 1024 and up, work heading before the first work photo at 768, 699, 390 and 375, all images loaded. Live DPR 2 transfer weight (Chromium, fresh cache per width, includes headers): 730,964 bytes at 1440, 523,798 at 1200, 745,469 at 1024, 640,991 at 768, 640,999 at 699, 336,231 at 390, 281,583 at 375; worst 745,469 at 1024, under 1 MB.

