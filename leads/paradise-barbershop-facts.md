# Facts and design record: Paradise Barbershop (paradise-barbershop)

- Trade / category: Barber shop
- Town / service area: Guelph, Ontario (105 Silvercreek Pkwy N, Unit 102)
- Research date: 2026-12-31
- Researcher: Freebuff (builder), for the new system page at looks/paradise-barbershop/new/
- Page built: looks/paradise-barbershop/new/index.html

## 1. Facts ledger

Sources opened on 2026-12-31:
- Google Maps listing: https://www.google.com/maps/place/Paradise+Barbershop/data=!4m7!3m6!1s0x882b917f7e5cca91:0x8bc99c4ed77bb1b4!8m2!3d43.5389769!4d-80.2776533!16s%2Fg%2F11svj822xz
- Booksy page: https://booksy.com/en-ca/17895_paradise-barbershop_barbershop_974036_guelph
- Shop website listed on Google/Booksy: http://paradisebarbershop.ca/ (returns HTTP 410)

| ID | Fact | Value | Source (date) | Status |
|---|---|---|---|---|
| F1 | Business name | Paradise Barbershop | Google Maps, Booksy, 2026-12-31 | verified |
| F2 | Category | Barber shop | Google Maps, 2026-12-31 | verified |
| F3 | Address | 105 Silvercreek Pkwy N, Unit 102, Guelph, ON N1H 8M1 | Google Maps, Booksy, 2026-12-31 | verified |
| F4 | Phone | (647) 707-7571 | Google Maps, Yelp, 2026-12-31 | verified |
| F5 | Rating and count | 4.9 from 377 Google reviews | Google Maps listing result, 2026-12-31 | verified (see conflicts) |
| F6 | Hours | Monday to Saturday 9:00 a.m. to 9:00 p.m.; Sunday 11:00 a.m. to 7:00 p.m. | Booksy, Google, 2026-12-31 | verified (see conflicts) |
| F7 | Services and prices | Regular $30, 30 min; Skin Fade $35, 30 min; Skin Fade Beard Trim $40, 45 min; Kids Skin Fade Under 13 $25, 30 min; Senior Age 65+ $25, 25 min; Curly Hair Single Twist $40, 1 h 15 min; Beard Shave $20, 25 min; Straight Razor Shave $40, 30 min; Hot Shave Head And Beard With Razor-sharp $45, 45 min | Booksy services list, 2026-12-31 | verified |
| F8 | Booking link | https://booksy.com/en-ca/17895_paradise-barbershop_barbershop_974036_guelph | Google Maps and Booksy, 2026-12-31 | verified |
| F9 | Website | http://paradisebarbershop.ca/ returns HTTP 410 | direct request, 2026-12-31 | NOT USABLE, left off the page |
| F10 | Review Kristin Markoff | "We have tried a few different barbershops in Guelph for my 6 year old son. Went last minute to Paradise to get my son a fade for his school pictures the next day. Ermias did an amazing job, took time, was patient and treated my son like a grown man not a kid." | Google review, 2026-12-31 | verified, shown whole |
| F11 | Review Vanessa Abrahams | "Ermias cuts my son's hair regularly and I am very pleased with his work! My son leaves looking like a superstar every time! ... Totally recommend!" | Google Maps review, 2026-12-31 | verified, not shown (same story as F10) |
| F12 | Review Dhruv Patel | Not re-verified | Google Maps search, 2026-12-31 | NOT RE-VERIFIED, left off the page |
| F13 | Barbers | Ermias Okbalidet, Hermon, Zoltan; one Booksy excerpt shows "High" as a third name | Booksy, 2026-12-31 | verified, not shown on page |
| F14 | Amenities | Parking space; credit cards; accessible; child-friendly; Wi-Fi | Booksy, 2026-12-31 | verified, not shown on page |
| F15 | Booksy gallery count | 26 work photos | Booksy gallery, 2026-12-31 | verified, count not shown on page |
| F16 | Booksy rating | 4.8 from 26 to 45 reviews across snapshots | Booksy, 2026-12-31 | verified, not shown |
| F17 | Open 7 days | Derived from F6 | Booksy, Google, 2026-12-31 | verified |

Conflicts:
- Phone: Booksy note gives 5198235332; Google and Yelp give (647) 707-7571. Chosen: (647) 707-7571.
- Hours: the brief gave different hours; Google and Booksy agree on 9 a.m. to 9 p.m. Mon to Sat and 11 a.m. to 7 p.m. Sun on 2026-12-31. Chosen: that value.
- Rating count: the brief gave 383; a cached Google record shows 380; the listing read on 2026-12-31 shows 377. Chosen: 377.
- Website: HTTP 410, left off the page.

## 2. Design brief

- Direction: B portfolio-led with D supporting. Portfolio first screen, ink menu board, paper staggered gallery, blue review band, pale blue visit block, ink footer.
- Type and colour: Big Shoulders Display + Public Sans; paper #F3EEE4, ink #12161C, accent #2E668C (sampled from the shop sign in b24), pale #DFE9EE, light blue on ink #8FBBD8.
- Accent jobs: Book on Booksy button, Reviews button outline, quiet link underline, review band ground, focus ring.

## 3. Photos, crops and exports

- Hero lead b06: 2340x2340, crop 1872x2340 at left 234, top 0; export 936x1170 (124 KB).
- Hero tile fade b18: 2340x2340, crop 1872x2340 at left 234, top 0; export 480x600 (32 KB).
- Hero tile kid b20: 1440x1440, crop 1152x1440 at left 144, top 0; export 480x600 (28 KB).
- Work side part b02 (lead): source is an 879x879 square. Source crop 816x879 at left 0, top 0, placed in a built 4:5 frame 816x1020: top 52px extends the wall upward (air above hair), bottom 72px is feathered into a blurred continuation of the photo. Export 700x875 (54 KB), no upscaling.
- Work kid curly b25 (second): 1079x1079, crop 863x1079 at left 108, top 0; export 850x1063 (45 KB).
- Visit interior b19: 710x710 Booksy file, crop 700x700 at left 5, top 0; export 700x700 (34 KB), shown square at max 350px CSS wide.
- Dropped from the gallery: b15 (curly top in front of a price poster, mirror and bottles). Its file work-curly-top-1180.webp is removed from the build and returns 404.
- Images total on disk: 317 KB (6 WebP files). With two fonts (62 KB) and the HTML (23.4 KB) the page is about 403 KB.

Resolution check (live, 2026-12-31, naturalWidth against box width times 2):
- 1440: hero lead 936 in 410 (820); tiles 480 in 198 (396); side part 700 in 347 (694); kid curly 850 in 416 (832); interior 700 in 350 (700). All pass.
- 768: hero lead 936 in 411 (822); tiles 480 in 199 (398); side part 700 in 313 (626); kid curly 850 in 376 (752); interior 700 in 300 (600). All pass.
- 390: hero lead 936 in 343 (686); tiles 480 in 166 (332); side part 700 in 343 (686); kid curly 850 in 343 (686); interior 700 in 343 (686). All pass.
- 1200 and 375 checked in round 4 and also pass.

## 4. Round 4 design refinement (2026-12-31)

- Removed the six copy sentences the owner flagged (menu note, gallery source line, 26 photos line, review heading pun, barber list from Booksy, amenities list).
- Headings: "Cuts, fades and shaves.", "Recent cuts.", "What clients say.", "Find us in Guelph." Byline: "Kristin Markoff".
- Visit uses the Booksy shop interior b19 instead of the storefront b24.
- Footer simplified to name, town, Book on Booksy, Back to top.
- Work section bottom padding restored: 128px above reviews at 1440, 72px at 768, 56px at 390.
- Phone menu: name 23px at 390 and 22.1px at 375; right column starts 18px after the name; all 9 rows one line.

## 5. Round 5 small additions (2026-12-31)

- Hero actions gained an outlined button "Read reviews" linking to #reviews.
- A CSS-only preloader overlay shows the wordmark Paradise (white) and Barbershop (#8FBBD8) with a filling 2px bar on the ink ground. It has aria-hidden, pointer-events none, runs on page load only, and is hidden without animation under prefers-reduced-motion.

## 6. Round 5 continued (photos, button, preloader speed; 2026-12-31)

- Work gallery now has two photos: side part b02 as lead, kid curly top b25 second. b15 dropped.
- Side part reframed to 4:5 (see section 3). The 879 square has no spare pixels above the hair or below the shoulder, so the top wall was extended 52px and the bottom 72px blends into a soft blurred continuation. The chin is fully inside the frame. The soft bottom blend is visible at large sizes; flagged to the owner as the one compromise.
- Desktop staggered layout for two: grid 35fr / 42fr with a 24px gap, capped at 786px and centred. Boxes: 347px and 416px at 1440 (tops step down left to right, shared bottom line); 313px and 376px at 768. At 680 and below the two photos stack full width in series.
- Read reviews button: blue accent outline (#2E668C), square corners, 54px tall desktop and 52px phone. At 680 and below it is 343px wide, the full width of the action row, on its own line under Book on Booksy and Call. Book on Booksy and Call did not move.
- Preloader timings: rise 0.32s, bar fill 0.48s, fade out 0.32s starting at 0.5s, so the curtain is gone at 0.82s. pointer-events: none always, visibility hidden at the end.
- Checks: local page at 1440, 768, 390 had no console errors, no failed requests, no sideways scroll, no tap target under 44px, no text under 16px; Read reviews click lands on #reviews; preloader visible at 0.18s and hidden at 1.0s.
