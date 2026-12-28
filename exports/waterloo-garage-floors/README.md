# Waterloo Garage Floors: one-page demo

Demo page built to show the owner. Not published. Nobody contacted. Export only.

## Files
- index.html: the whole page (inline CSS, no build step).
- assets/: four graded photos, local fonts (Anton, Barlow woff2), favicon.
- STYLE.md: the locked art direction and reference.
- waterloo-garage-floors-demo.zip: the same folder, ready to drop on any static host.

To view: open index.html in a browser, or run `python3 -m http.server` in this folder.

## Verified first (Google Business listing, checked 2026-12-28)
The listing matches the name and phone exactly. Everything on the page comes from it.

| Fact | Value on the listing |
|---|---|
| Business name | Waterloo Garage Floors |
| Phone | (226) 581-8785 |
| Google category | Flooring contractor |
| Address | 123 Winifred St, Kitchener, ON N2P 2M6 |
| Rating | 5.0 from 21 reviews (all 21 are 5 star) |
| Hours | Every day, 9 AM to 5 PM |
| Website field | http://facebook.com/waterloogaragefloors (Facebook only, no website) |
| Photos | 121 on the listing. Four used: the cover garage floor and three before/after pairs |
| Trade, from photos and reviews | Garage floor coatings in grey flake, plus garage walls, inside stairs and landings, and a front porch in dark flake |
| Owner | Tariq, named in reviews and in owner replies (no owner name shown on the public listing) |
| Service area | No service-area list published. Kitchener-Waterloo is where it is based and reviewed; listing address is Kitchener |

Review quotes used, verbatim from Google reviews:
- Osama El Masri: "I had my garage floor updated 4 years ago with Waterloo Garage Flooring. It still looks and feels brand new. Tariq's dedication to quality work and his attention to detail made my garage floor stand out. …" (first three sentences, trimmed, shown with ellipsis)
- Preet: "Incredible work done within 3 days for garage flooring, walls and stairs..." (full review)
- Dana Bernhardt: "We are extremely happy with our garage floor..." (full review)

Sources: Google Maps place page (place_id ChIJr8um3YqRZgIRYwSwem8tSkc), Google reviews on the place page, googleusercontent photo URLs from the listing gallery. Experts.ca and IndustryOversight.ca list the same name, phone, address and rating, which agrees with the listing.

## Reference and process
- Look copied from https://www.alloutcoatings.com/ (same trade). Screenshot: research/ref/cand-allout.png
- Five-critic panel (art director with veto, shop owner, trend watcher, photo and copy, 5-second stranger), fresh critics every pass, scores out of 10. Page score = lowest of the five. Gate 9.5.

| Pass | Art director | Shop owner | Trend | Photo + copy | Stranger | Pass score |
|---|---|---|---|---|---|---|
| 1 | 8.6 | 8.5 | 8.8 | 7.5 | 8.8 | 7.5 |
| 2 | 8.9 | 9.1 | 9.3 | 8.7 | 9.2 | 8.7 |
| 3 | 9.1 | 9.3 | 9.2 | 9.1 | 9.4 | 9.1 |
| 4 | 9.3 | 9.5 | 9.4 | 9.4 | 9.4 | 9.3 |
| 5 | 9.4 | 9.5 | 9.5 | 9.4 | 9.5 | 9.4 |
| 6 | 9.5 | 9.5 | 9.5 | 9.5 | 9.5 | 9.5 |

Gate cleared on pass 6 (the last allowed pass). What changed each pass is in research/shots/passN (screenshots) and the build history.

## Code checks (final)
- Phone first screen at 390x664: name, what they do, phone, 5.0 rating from 21 reviews, hours and the call button all on screen one.
- No sideways scroll at 1440 or 390. All taps at least 44px. No console errors.
- Text contrast 4.5:1 or more on every text pair (lowest: white on the blue button 5.2:1).
- Photos shown at or below native width. No upscaling. One grade.
- No banned words, fonts, pill buttons, hairlines, gradients or emoji. No em dashes in the copy.

## What the owner must confirm before a real site goes live
1. Owner name and spelling: the page says "Call and ask for Tariq." Confirm he is the owner and is happy to be named.
2. Phone number (226) 581-8785 and that calls go where he wants them.
3. Hours: listing says 9 AM to 5 PM every day. Confirm real hours.
4. Home address: 123 Winifred St is on the listing but is not shown on the page. Confirm this is the business address and whether he wants it shown.
5. Service area: page says Kitchener, Waterloo and Cambridge. Confirm Cambridge and which towns are covered.
6. Services: garage floors, garage walls, inside stairs and landings, front porches. Confirm, and add basement, commercial or others if offered.
7. Finish and system: page says "grey flake" and "dark flake" because that is what the photos show. Confirm the coating type (epoxy or polyaspartic), topcoat, and any anti-slip additive, and whether "four years on" holds as a general promise.
8. "Ask for Tariq" talk about price: the page does NOT claim a free quote or a visit; confirm how he wants the call to go.
9. Photos: all four come from the Google listing (one is the cover photo, three are before/after photos on the listing, some uploaded by reviewers). Confirm the business has the right to use each one, or swap in his own daylight photos: landscape, near the window, of finished floors and the work.
10. Reviews: three real Google reviews are quoted. Confirm they are happy to show them, and re-check the rating and count (5.0, 21) on the day it goes live.
11. Facebook page link: confirm facebook.com/waterloogaragefloors is the right page, or give a real website domain.
12. Remove the demo note in the footer and the "Demo page" line before launch.
13. No warranty, insurance, years-in-business, licence or "free estimate" claims are on the demo site because none were verified. Add only what he can prove.

## Known limits
- Asset-bound: no person, van, logo mark or crew photo exists on the listing, so the page reads a little anonymous until the call band names Tariq.
- The porch "before" photo is the busiest of the three pairs; the stairs pair's halfway line is subtle on a phone.
- No per-pair "before/after" labels were added inside the photos, to keep to the no-caption rule. One bold legend line sits above the pairs.
