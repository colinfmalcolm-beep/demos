# Paradise Barbershop, Guelph: facts ledger

New page: `looks/paradise-barbershop/new/index.html`. Template (old page, not edited): `looks/paradise-barbershop/template.html`.

Every fact on the new page comes from the list below. Evidence and conflicts are recorded so the owner can check them. The page shows only what is proven here.

## 1. Who the shop is

- **F1. Name.** Paradise Barbershop. Sources: Booksy listing, Google listing, the shop sign in photo b24.
- **F2. Category.** Barber shop. Sources: Booksy, Google.
- **F3. Address.** 105 Silvercreek Pkwy N, Unit 102, Guelph, ON N1H 8M1. Sources: Booksy, Google listing.
- **F4. Phone.** (647) 707-7571. Sources: Booksy, Google listing, shop sign in photo b24.
- **F5. Rating.** 4.9 from 377 Google reviews. Source: Google listing, read 2026-12-31.
  - Conflict: the brief said 383 reviews. The live Google listing shows 377. The page uses 377, the number a reader sees today.
- **F6. Hours.** Monday to Saturday 9 a.m. to 9 p.m., Sunday 11 a.m. to 7 p.m. Source: Google listing, checked against Booksy.
  - Conflict: the brief said different hours (closed Sunday). Google and Booksy agree on open 7 days. The page uses 7 days and flags this for owner confirmation.
- **F7. Services and prices.** Nine services, prices and times as listed on Booksy, read 2026-12-31:
  - Haircuts: Regular $30, 30 min. Skin Fade $35, 30 min. Kids Skin Fade Under 13 $25, 30 min. Senior Age 65+ $25, 25 min. Curly Hair Single Twist $40, 1 h 15 min.
  - Beard and shave: Skin Fade Beard Trim $40, 45 min. Beard Shave $20, 25 min. Straight Razor Shave $40, 30 min. Hot Shave Head And Beard With Razor-sharp $45, 45 min.
  - Name shortening: Booksy names the last service Hot Shave Head And Beard With Razor-sharp. The page shows Hot Shave Head And Beard so the name stays on one line at phone width. The price and time are unchanged. Logged for owner confirmation.
- **F8. Booking.** Booksy: https://booksy.com/en-ca/17895_paradise-barbershop_barbershop_974036_guelph
- **F9. Other website.** Not shown. A website field on the listing returns HTTP 410 (gone), so no link to it is on the page.

## 2. Reviews

- **F10. Kristin Markoff, Google review.** Shown whole on the page. Full text: "We have tried a few different barbershops in Guelph for my 6 year old son. Went last minute to Paradise to get my son a fade for his school pictures the next day. Ermias did an amazing job, took time, was patient and treated my son like a grown man not a kid." Source: Google reviews, read 2026-12-31.
- **F11. Vanessa Abrahams, Google review.** Verified on Google, not shown on the page. Same story as F10 (Ermias cutting her son's hair), so one review is used and F11 stays in reserve. Source: Google reviews, read 2026-12-31.
- **F12. Dhruv, Google review.** Not shown and not re-verified. It was in the brief only; no source page was checked this round.
- **F13. Barbers.** Booksy lists Ermias Okbalidet, Hermon and Zoltan as barbers. Source: Booksy listing.
- **F14. Amenities.** Parking space, credit cards accepted, child-friendly, Wi-Fi, accessible for people with disabilities. Source: Booksy listing.
- **F15. Photos.** The Booksy gallery holds 26 work photos (Booksy count, read 2026-12-31). Source: Booksy gallery.
- **F16. Booksy reviews.** Booksy also lists reviews and a rating for the shop. Source: Booksy listing.
- **F17. Open 7 days.** Monday to Sunday, per F6. Source: Google listing, Booksy.

## 3. What the old page said

The old template had a headline about "best barbershop in Guelph", a long "why choose us" list and a row of six services with prices. It did not name the shop's street, had no review names and no phone link at the top. The new page drops unproven superlatives. All nine services and prices stay, with the Booksy link for times.

## 4. Photo selection, crops and exports (pass 2, 2026-12-31)

Source photos are the shop's own Booksy gallery images, in `work/booksy/b01..b26.jpeg` with their CDN URLs in `work/urls.txt`.

One grade for all photos: `starters/photo-grade.mjs` (contrast 1.04, lift 3, warm mix 0.055, saturation 1.06), strength 1.0, WebP quality 78 (storefront 76).

Pipeline: `tools/paradise-new/build-assets.mjs`, run by `.github/workflows/paradise-new-assets.yml` on push of the script. The script clears `assets/img` and rebuilds all seven files so no stale exports remain.

- Hero lead b06: 2340x2340, crop 4:5 at left 234, top 0; export `hero-lead-936.webp` 936x1170. Largest box 410x512 at 1440, 343x429 at 390. Passes 2x.
- Hero tile fade b18: 2340x2340, crop 4:5; export `hero-tile-fade-480.webp` 480x600. Box 198x248 at 1440, 166x207 at 390. Passes 2x.
- Hero tile kid b20: 1440x1440, crop 4:5; export `hero-tile-kid-480.webp` 480x600. Box 198x248 at 1440, 166x207 at 390. Passes 2x.
- Work curly top b15: 1536x1536, crop 4:5 at left 154, top 0; export `work-curly-top-1180.webp` 1180x1476. Box 570x712 at 1440, 343x429 at 390, 300x375 at 768. Passes 2x.
- Work kid curly b25: 1079x1079, crop 4:5 at left 108, top 0; export `work-kid-curly-850.webp` 850x1063. Box 412x515 at 1440, 343x429 at 390, 217x271 at 768. Passes 2x.
- Work side part b02: 879x879, crop 4:5 at left 0, top 0; export `work-side-part-700.webp` 700x875. Box 301x377 at 1440, 343x429 at 390, 159x199 at 768. Passes 2x.
- Storefront b24: tight crop 1090x1362 at left 480, top 344 (Paradise front and sign only, no Kahuna sign, no second window, no parking line); export `storefront-1080.webp` 1080x1350. Box 531x664 at 1440, 343x429 at 390. Passes 2x.
- No srcset or sizes: one file per photo so `naturalWidth` is the true pixel width. No photo is upscaled; every export is at or above twice its largest CSS box.
- Work gallery selection: the three clean-wall whole cuts are b15 (curly top hard part, gallery lead), b25 (kid curly top fade on a white wall) and b02 (classic side part on a plain wall). Rejected b26, b11, b13 and b16 because a mirror shows people or room clutter, and any photo with a half head out of frame.
- Images total on disk: 640 KB (seven WebP files). With two fonts (62 KB) and the HTML (23.5 KB) the whole page is about 725 KB, under 1 MB.
- Kept from pass 1: no JavaScript, inline CSS, local relative assets, one page.

## 5. Resolution check

`naturalWidth` against CSS box width times 2, measured in the browser on the live page (2026-12-31):

- 1440: hero lead 936 in 410 (needs 820); tiles 480 in 198 (needs 396); work curly top 1180 in 570 (1140); work kid curly 850 in 412 (824); work side part 700 in 301 (602); storefront 1080 in 531 (1062). All pass.
- 768: hero lead 936 in 411 (needs 822); tiles 480 in 199 (needs 398); work 1180 in 300 (600), 850 in 217 (434), 700 in 159 (318); storefront 1080 in 269 (538). All pass.
- 390: hero lead 936 in 343 (needs 686); tiles 480 in 166 (needs 332); work 1180, 850, 700 in 343 (686); storefront 1080 in 343 (686). All pass.
- Height also passes 2x at every box (4:5 photos, so height need is width need times 1.25).

## 6. Layout, composition and the selling test

- First screen: paper ground, portfolio split. Type left (kicker, two-line name, one plain line of what the shop does, Book on Booksy button, Call link, 4.9 from 377 Google reviews, open 7 days). Right: lead cut 2:5-column with two cut tiles stacked beside it, same frame height. Phone: type block first, then lead photo full width, then two tiles in a row.
- First screen passes at 1440, 768 and 390: name, offer, address hint, phone and both actions sit above the fold. Measured hero bottom 712 at 390 (844 viewport) and 760 at 768 (1024 viewport).
- Menu: dark price board. Left: label, heading, note, Booksy link. Right: nine services in two groups. Phone (390): each service on one line, name left, time over price in a fixed right column. Name 25px, time 16px in #CDD6DD, price 26px. Longest name Curly Hair Single Twist fits 260px in a 280px column. No name wraps, no time or price collision.
- Work: desktop triptych on a shared bottom line, widths 1.55fr / 1.12fr / 0.82fr (570 / 412 / 301 at 1440), tops step down left to right. Count and Booksy link sit top right in column 3, above the smallest photo, not beside a photo. At 1000 and below the note row sits above the triptych. At 680 and below the note sits above three full-width 4:5 photos in series, no collage. No captions under photos.
- Reviews: one review whole (F10, Kristin Markoff) on a blue band, quote 34px desktop, 22px phone. F11 (same story) not shown; logged in section 2.
- Visit: storefront crop tight on the Paradise front and sign; address, 76px phone, Book on Booksy, Get directions, hours table, practical notes, barber names.
- Footer: name, town, full address, phone, hours summary, Back to top, Booksy. Allowed summary per `06-layout-composition.md`.
- Tap targets all 44px or more at 1440 and 390. No body text under 16px. No sideways scroll. No console errors, no failed requests.
- Composition table (1440):

| Section | Ground | Columns | Photo shape | Type anchor | Accent job |
|---|---|---|---|---|---|
| First screen | paper | 1.02 / 0.98 split, photos 2.06 / 1 | two tiles stacked beside lead | left, top | button |
| Menu | near-black | 0.82 / 1.18 | none | left heading, right list | link underline |
| Work | paper | triptych 1.55 / 1.12 / 0.82 | three 4:5, shared bottom line, stepped tops | left heading, note top right | link underline |
| Reviews | blue | full width, quote max 920 | none | left | band ground |
| Visit | pale blue | 0.84 / 1.16 | 4:5 storefront left | left | button |
| Footer | near-black | 1.05 / 1.2 / 1 | none | left | link underline |

- Selling test, one line per section (which choice is for the owner or the customer, and why):

| Section | Owner or customer | Choice and why |
|---|---|---|
| First screen | Customer | Name, what the shop does, the phone number and Book on Booksy sit in the first view, so a customer can call or book without scrolling. |
| Menu | Customer | Nine services with the same prices and times as Booksy on one line each, so a customer can check a price and book without opening another page. |
| Work | Customer | Three clean whole cuts on a plain wall, no mirrors or clutter, so a customer sees the finish the barbers actually deliver and can picture their own cut. |
| Reviews | Owner and customer | One real named Google review told whole with the barber's name, which the owner recognises as his shop and a customer reads as proof of how the chair feels. |
| Visit | Customer | Tight photo of the Paradise front and sign, the full address, a large tap-to-call number, hours and directions, so a customer can find the door and call. |
| Footer | Owner and customer | Shop name and town for the owner's identity, full address, phone, hours and Booksy link for the customer who scrolls to the end. |

- Left out on purpose: unproven superlatives; a website link (410); Dhruv review (unverified); 23 of 26 gallery photos (best 3 shown, all 26 linked); Vanessa review (same story as F10); any menu item price not on Booksy.
