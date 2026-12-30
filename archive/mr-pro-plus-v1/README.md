# Mr. PRO+ Contractor: one-page demo

Static one-page demo for Mr. PRO+ Contractor (Kitchener, Ontario). It is Look 2 of the five looks, picked by Colin ("nice and simple. catches your attention. makes you interested") and exported as it stands.

## Files
- `index.html`: the whole page (inline CSS, no scripts, no build step). Byte-for-byte the same file as `looks/mr-pro-plus/look-2.html`.
- `assets/fonts/figtree.woff2`: Figtree variable font (SIL Open Font License).
- `assets/img/l2-kitchen.jpg`: 1200x600 crop of the owner's Google listing photo s01, grade g2.

Open `index.html` directly, or serve this folder with any static server. Every path is relative.

## Verified facts (Google listing, checked 2026-12-30)
| Fact | Value |
|---|---|
| Business name | Mr. PRO+ Contractor (listing name: Mr. PRO+ Contractor | Kitchen - Bathroom - Renovation GTA) |
| Address | 206 Green Valley Dr, Kitchener, ON N2P 1G9 |
| Phone | (226) 789-8147 |
| Rating | 4.8 from 21 Google reviews |
| Hours | Mon-Fri 7 a.m. to 9 p.m.; Sat-Sun 8:30 a.m. to 7:30 p.m. Holiday note from the listing ("Hours might differ on New Year's Eve and New Year's Day") |
| Services | Kitchen remodeling, bathroom remodeling, full renovation, plumbing and drainage, electrical, repairs and leaks (the listing's own service list) |
| Serves | Kitchener, Waterloo, Cambridge and the GTA (owner post on the listing, 20 Nov 2026, and the listing name) |
| Free estimates | Owner post on the listing, 20 Nov 2026 ("Free estimates available") |
| Review used | Hadi, full review, quoted verbatim under "From the reviews" |
| Photo | One: the finished white kitchen with a stainless fridge, stove and dishwasher (listing photo s01) |

Every printed line traces to the listing. The working notes with the verification record are in `looks/mr-pro-plus/facts.md`.

## Shape (kept as picked)
- First screen, and nothing else in it: thin nav (Mr. PRO+ Contractor, Work / Reviews / Visit, "Kitchener, Ontario"); one giant word "RE [photo] MODEL" with the kitchen photo in the photo window standing for the middle (aria-label "Remodel"); rating bottom left; 1px rule; black call button bottom right.
- Below the fold: "The work we take on." with the six services; "From the reviews" band with Hadi's review; "Call for a free estimate." with address, hours, big phone and call button; footer.

## Fixes made on the picked look
1. Rating: the drop cap was removed; "4.8 from 21 Google reviews" is one unbroken line (number and text in one block, no wrap) at 390, 1280 and 1440. Measured 210px wide, one line box at all three widths.
2. Call button: 4px corner radius instead of a 999px pill, 52px tall (50px on phones), still inside the first screen at 1440x900 and 390x664.
3. Giant word at 390: kept the stacked RE / photo / MODEL (the same split as the 1440 RE | MODEL, with the photo as the window). Measured: RE 117px wide centred, window 350x189, MODEL 331px wide, nothing clipped, no loose letters; it reads top to bottom as REMODEL.
4. Photo: re-cut from the same listing photo (s01) at 1200x600, crop 3024x1512 from y 1260, which trims the ceiling lamp and most of the ceiling. Shown at 594x297 (1440) and 350x189 (390), never upscaled; the old 720x360 cut was only 1.2x at 1440 and soft on high-density screens.
5. Claims: the first-screen sentence ("remodels kitchens and bathrooms in Kitchener and the GTA") is gone from the first screen; the service area now reads "Serving Kitchener, Waterloo, Cambridge and the GTA." in the lead under the fold. No claim on the page is outside the listing facts above.

## Checks (live page)
- 1440x900, 1280x900, 390x664: 0 console errors, 0 failed requests, no sideways scroll, Figtree loaded, robots noindex.
- Rating one line at all three widths. Button 4px radius, 52 / 52 / 50 tall, inside the first screen. Word fits the padding box at 1280 (44..1236 of 1280) and 1440 (51..1389 of 1440). Image natural 1200x600.

## Critic panel
Fresh five-critic panel each pass (art director with veto, shop owner on a phone, trend watcher, photo and copy critic, 5-second stranger), judged on screenshots of the live page at 1440 and 390 (plus the 390x664 first screen). Pass score = lowest of the five. Gate 9.5.

| Pass | Art director | Shop owner | Trend | Photo + copy | Stranger | Pass score |
|---|---|---|---|---|---|---|
| 1 | 9.5 | 9.6 | 9.5 | 9.5 | 9.5 | 9.5 |

Gate cleared on pass 1. Gaps each critic named, none blocking:
- Art director: the word's box sits 8px inside the rating and button edges at 1440 (optical inset of the glyphs); the pill window and the squared button speak two corner languages, on purpose (window = the letter's counter, button = type grid).
- Shop owner on a phone: no menu link on the phone nav; the page is one short scroll, so nothing is hidden.
- Trend watcher: the white editorial hero with type-as-image is a familiar device this year; the word-and-photo lockup is what keeps it from being generic.
- Photo and copy: the source is a phone photo, so at a 2x zoom the far wall is slightly soft; at display size it is sharp, and the left wall is a little dim. Every claim checked against the listing.
- Stranger: at 390 the word is read in two strokes, RE then MODEL across the photo; it still resolves to REMODEL within five seconds.
