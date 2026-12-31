# Happy ST Nails: facts, photo record, design lock and QA

Single-direction page: `looks/happy-st-nails/new/index.html`. Business picked 2026-12-31.

## 1. Facts ledger

Source of record: Google Maps listing for Happy ST Nails, read 2026-12-31 at
`https://www.google.com/maps/place/Happy+ST+Nails/@43.5126426,-80.1972321,17z/data=!4m6!3m5!1s0x882b85afeab6b255:0xaf23201fb50ec23e!8m2!3d43.5126426!4d-80.1972321!16s%2Fg%2F11ldm981tp`
(place ID `0x882b85afeab6b255:0xaf23201fb50ec23e`, Maps place URL with `16s%2Fg%2F11ldm981tp`). Reviews, hours, About tab, amenities and the photo list were read from the same listing. No separate website exists.

Why this business (pick rules checked 2026-12-31): Guelph nail salon with no website (listing shows "Add website"), 4.9 stars from 188 Google reviews (>= 4.5 and >= 15), phone (519) 822-9888 shown on the listing, and 10 own listing uploads of nails and the salon, of which six were sharp enough to use. Not in the skip list (Paradise Barbershop, Sona's Beauty, OZ FLOORS, Wolfs Flooring, JDR Home Finishes, Renocontracting, Brumar, Heritage Tile, KAM Drywall, WALLFX, Sunrise Brothers, The Patch, Miran, The Flooring Store, STEPX, Complete Elite, J&J Painting, White Wall, Royal City, York Custom, AM Building).

| ID | Fact | Value | Source line | Where it appears |
|---|---|---|---|---|
| F1 | Name | Happy ST Nails | Listing title "Happy ST Nails - Google Maps" and shop sign in h00 | top bar, hero h1, visit, footer, title |
| F2 | Category and town | Nail salon; Guelph, Ontario | Listing category "Nail salon"; address in Guelph, ON; hero kicker "Guelph, Ontario" from the listing | title, meta description, hero kicker, visit, footer |
| F3 | Address | 1398 Gordon St, Guelph, ON N1L 1C8 | Listing address block: "Address: 1398 Gordon St, Guelph, ON N1L 1C8" | visit, footer, directions link |
| F4 | Phone | (519) 822-9888 | Listing phone: "Phone: +1 519-822-9888" | top bar, hero button, services note, visit button, footer |
| F5 | Rating | 4.9 from 188 Google reviews | Listing header: "4.9 (188)" / "188 reviews" (read 2026-12-31) | hero proof line only |
| F6 | Hours | Mon to Fri 9:30 a.m. to 7 p.m.; Sat and Sun 9:30 a.m. to 5 p.m. | Listing hours table: Monday to Friday 9:30 AM to 7 PM; Saturday and Sunday 9:30 AM to 5 PM (listing note: New Year's Eve might affect hours) | visit hours table, footer summary; note "Holiday hours can differ. Call ahead." |
| F7 | Services | Manicures; pedicures, including shellac and deluxe options; nail art | Listing category and service topics: manicure, pedicure, shellac pedicure, deluxe pedicure, nail art; nail photos h09, h06, h03, h04 | services menu rows, meta description, work heading "Nail art from the chair." |
| F8 | Review 1 | Selena Nelson: "This was my first time visiting the salon and I had a wonderful experience. Sunny was so kind and did an amazing job on my nails. The design was done so well. ..." | Listing review by Selena Nelson, 2 months ago (trimmed with "..."; no words changed) | reviews, lead quote |
| F9 | Review 2 | Kennedy McDougall: "I've been coming to Tina for a bit over a year now ... She has amazing attention to detail and never lets me leave with anything less than perfect." | Listing review by Kennedy McDougall, 3 weeks ago (trimmed with "..."; page uses curly quotes) | reviews, side quote |
| F10 | Review 3 | Adie Bartlett: "I've been going to this salon for about two years and Sunny always does an incredible job on my nails. ..." | Listing review by Adie Bartlett, 7 months ago; trimmed after "nails." with "..." (the dropped remainder mentions design quality, retention, prices and ends with an exclamation mark, so it is not shown) | reviews, side quote |
| F11 | Staff names | Sunny and Tina | Only in the Google reviews (F8, F9, F10); not on the listing itself | services side note: "Sunny and Tina are the two names that come up in Google reviews." |
| F12 | Accessibility | Wheelchair accessible entrance and parking lot | Listing amenities: "Wheelchair accessible entrance" and "Wheelchair accessible parking lot" | visit copy |
| F13 | Booking route | Phone only; no website or online booking | Listing shows "Add website"; no booking, email or social link on the listing | hero Call button, services price note, visit Call button, footer |
| F14 | Google listing and directions links | Maps place URL (above); directions `https://www.google.com/maps/dir/?api=1&destination=1398%20Gordon%20St%2C%20Guelph%2C%20ON%20N1L%201C8` | Built from F1, F3 and the listing place URL | reviews link, visit Directions link |
| F15 | Photos | 10 listing uploads read; 6 used under `assets/img/`, each once | Listing photo viewer, read 2026-12-31; see section 2 | hero, work tray (4 photos), visit |
| F16 | Prices | Not found | Listing has no price list; reviews mention reasonable prices but no figures | not shown; page says "Call the salon for prices: (519) 822-9888." |

Traceable wording notes:
- "A nail salon on Gordon Street." uses the listing category (nail salon) and the street from F3.
- "With polish or nail art." (row label Manicures on the left supplies the noun) rests on the manicure topic and the nail art service/photos.
- "Including shellac and deluxe options." (row label Pedicures on the left supplies the noun) rests on the listing topics "Shellac pedicure" and "Deluxe pedicure".
- "Nail designs, like the sets in the gallery." rests on the nail art topic and the four used nail-art photos.
- "Holiday hours can differ. Call ahead." rests on the listing's New Year's Eve hours notice; no specific holiday hours are claimed.
- Not on the listing, so not claimed anywhere: prices, email, social links, online booking, years in business, walk-in policy, parking cost, Wi-Fi, brands, staff count, owner names. Staff names come only from reviews and are presented as such.

## 2. Photo record and scores

All ten photos are the salon's own Google Maps listing uploads, downloaded at original size (`=s0`) on 2026-12-31 from the `lh3.googleusercontent.com/gps-cs-s/...` URLs read from the listing page. Raw copies are kept in `work/raw/happy-st-nails/h00.jpg` to `h09.jpg` (not committed). Scored out of 30 on real pixels, sharpness, whole subject, clutter and light. Used: six photos, each used once. Rejected: h01 (press-on display, watermark, not the work on a client), h05 (photo with an Instagram sticker overlay), h07 (TikTok watermark and low resolution), h08 (asphalt and car background, not the trade).

| Use | Photo | Original px | Score | Crop and focus | Outputs (px, bytes) | Shown CSS width at 1440 / 1024 / 768 / 390 |
|---|---|---|---|---|---|---|
| Hero | h02 | 2048x1536 | 26/30 | 1832x1374, left 108 top 81, focus 50,50, 20% of area | 1400x1050 (109,898), 760x570 (43,190), 520x390 (24,108) | 504 / 383.4 / 504 / 303 |
| Work lead | h09 | 4032x3024 | 25/30 | 3492x2619, left 540 top 182 (anchored to the source right edge), focus 100,45, 25% | 1200x900 (65,370), 760x570 (33,992), 520x390 (19,658) | 712.5 / 533.4 / 691.5 / 339 |
| Work line art | h06 | 1190x1711 | 28/30 | 1031x1482, left 80 top 103, focus 50,45, 25% | 860x1236 (30,992), 560x805 (17,774), 420x604 (12,258) | 396 / 296 / 336.8 / 298.3 |
| Work botanical | h03 | 1115x1505 | 21/30 | 966x1303, left 82 top 101, focus 55,50, 25% | 760x1025 (65,724), 560x755 (41,104), 420x567 (27,662) | 396 / 296 / 336.8 / 298.3 |
| Work marble | h04 | 3024x4032 | 28/30 | 2619x3492, left 0 top 216, focus 0,40, 25% | 1000x1333 (71,292), 700x933 (39,768), 480x640 (21,478) | 396 / 296 / 387.3 / 278 |
| Visit sign | h00 | 2048x1536 | 22/30 | 1832x1374, left 108 top 81, focus 50,50, 20% | 1000x750 (53,318), 700x525 (33,052), 520x390 (22,892) | 462 / 352 / 312.4 / 321 |

- One grade for every photo: `tools/photo/photo.mjs` (which uses `starters/photo-grade.mjs`), strength 0.8, webp, quality 80 for h02, h09, h04 and h00 and 82 for h06 and h03. No per-photo grade tweak, no sharpening, no vignette.
- h04 scored 28/30 but was not used as the hero because the thumbnail breaks the left edge of the photo; h02 keeps the whole hand set and the salon's orchid.
- Every output is narrower than its crop's real pixels; nothing is upscaled at DPR 1 at any checked width. Wider DPR 2 screens get the next size up from `srcset` (hero 760 or 1400; gallery 560/760/1200 etc.).
- `sizes` values were tuned and checked at 23 widths from 320 to 1440 (list in section 5). At 1440 DPR 1 the browser fetches hero 520w, ombre 760w, line-art 420w, botanical 420w, marble 480w, visit 520w: every file's real pixels exceed the shown box.
- Crops keep the work: h02 removes outer wall and floor edges and keeps both hands, all nails and the orchid; h09 keeps both hands and the full pink ombre set, with the outer nail of the right hand fully inside the frame: the crop is anchored to the source right edge (left 540, focus 100,45), and the raw h09 does not clip the nail (the rightmost pink nail pixel on the right hand is at x=3810 of 4032, a 221 px margin); h06 keeps the thumb and all four line-art nails; h03 keeps the full hand and the green mosaic table; h04 keeps the hand from the knuckles to the tips (the source clips one finger at the left edge, so the crop hugs the left edge at focus 0,40); h00 keeps both hands, the ring light and the green shop sign lettering.
- Alt text describes what is visible in each frame, nothing more.
- Rebuild: `tools/happy-st-nails/build-assets.mjs` regenerates all 18 webp files and both woff2 fonts from the listing URLs (h00, h02, h03, h04, h06, h09; raw sources match the downloaded originals byte for byte) and the pinned Fontsource URLs; checked locally 2026-12-31: all 18 images and both fonts reproduce identical sha256. The script asserts the `work-pink-ombre` crop box is 3492x2619 at 540,182. Run on GitHub Actions by `.github/workflows/happy-st-nails-assets.yml`.

## 3. References studied (opened 2026-12-31)

Viewport screenshots at 1440 and 390 saved in `docs/references/` as `hs-afterco-1440-2026-12-31.jpg`, `hs-afterco-390-2026-12-31.jpg`, `hs-hagenhall-1440-2026-12-31.jpg`, `hs-hagenhall-390-2026-12-31.jpg`, `hs-nailhouse-1440-2026-12-31.jpg`, `hs-nailhouse-390-2026-12-31.jpg`, `hs-24denails-1440-2026-12-31.jpg`, `hs-24denails-390-2026-12-31.jpg`.

1. After Co., https://www.aftercollaborative.com/ (HTTP 200; 1440 and 390). Cream editorial page: oversized serif wordmark, framed photo plate with a fine caption, quiet type on a calm ground. Taken: warm light field with large serif type, a thin frame around the lead photo, plain captions instead of badges. Not taken: the side index menu, slider controls, tiny caption type and the dark band.
2. Studio Hagen Hall, https://studiohagenhall.com/ (HTTP 200; 1440 and 390). One huge interior image filling the viewport with the wordmark set across it. Taken: confidence in one decisive photo per moment, square geometry, calm typography. Not taken: full-bleed hero, condensed sans wordmark.
3. Nail House, https://www.nailhouseguelph.com/ (HTTP 200; 1440 and 390). Local Guelph nail competitor with prices, durations and online booking. Taken: services and hours as plain readable text. Not taken: template builder blocks, long price tables and hours lists, heavy filler, and its own sideways scroll at 390 (980px wide in a 390px viewport).
4. 24 De Nails, http://24denails.com/ (HTTP 200; 1440 and 390). Local Guelph nail-art competitor with a large gallery. Taken: let nail-art photos carry the work section, with a plain source line. Not taken: stock-model hero, the "Quality beats quantity" headline, floating CALL US and BOOK NOW buttons, and the generic template layout.

## 4. Design lock (written before any page code)

Direction: **A editorial, D experience-led supporting**. Checked against the new-system rows: Sona's Beauty Services and OZ FLOORS are E type-led, Wolfs Flooring is F asymmetric split, Paradise Barbershop is B portfolio split. A editorial has not been the lead direction on a new-system page, and the "framed photo on a field" hero pattern has not been used. Buyer: a Guelph client on a phone who wants to see real nail work, check the rating quickly and tap to call.

Type:
- Display: **Gloock 400** (latin woff2, 26,384 bytes, sha256 `9961e32d2cc313d516ad15b8b436973923c5632d6159cc0a8b4889debc60ad97`). High-contrast serif used for the hero name, section heads, service names, footer wordmark. Not used on any page in the ledger.
- Body: **Plus Jakarta Sans** variable 200 to 800 (latin wght woff2, 27,444 bytes, sha256 `1262bff0591c36094d058ab102b84ce34eb1e547e8ff00557bf8d55449e58e40`), used at 400 to 700. Not used on any page in the ledger.
- Labels: Plus Jakarta Sans 700 uppercase with .12em tracking (hero kicker, section kickers, HOURS). No third face, no monospace.
- Both OFL 1.1; licence files `assets/fonts/OFL-Gloock.txt` and `assets/fonts/OFL-PlusJakartaSans.txt` sit beside the woff2 files. Sources: `@fontsource/gloock@5.2.5` and `@fontsource-variable/plus-jakarta-sans@5.2.5` via jsDelivr.

Colour (one accent, all from the listing photos):
- Shell `#F8EAE3` from the pink nails and warm salon light in h02 and h09; cream `#FCF5EB` from the warm beige backdrop in h06; rose `#F1D8D0` from the pink nails in h09; pine `#143A2D` from the green shop sign in h00; footer `#0E2A21`; muted `#4C6157`; light ink `#FCF5EB` and light muted `#C7D4C9` on dark.
- Accent yellow `#EFD53A` from the yellow lettering on the green shop sign in h00. On-yellow `#123126`.
- Contrast: pine on shell 10.68:1, on cream 11.60:1, on rose 9.25:1; muted on shell 5.66:1, on cream 6.15:1, on rose 4.90:1; cream on pine 11.60:1 and on footer 14.14:1; light muted on pine 8.18:1 and on footer 9.98:1; yellow on pine 8.52:1; on-yellow on yellow 9.54:1. Yellow against shell is 1.25:1 and against cream 1.36:1, so yellow is never text on light grounds and the primary button always carries a 2px pine border and pine text (`#123126` fill label) so the control edge has 10.68:1 against the ground.
- Accent jobs: primary Call button fill (hero and visit), the square kicker tick, the yellow offset block behind the hero frame, and the yellow WORK label plus tick on pine. Everything else is pine, shell, cream, rose, muted or footer.

Shape motif: square corners everywhere (buttons, frames, photos); a matted photo frame (cream `#FFF9F1` mat, 1px pine border, 10px padding) with a yellow offset block in the hero; 12px yellow square with 1.5px pine border on kickers; 3px pine top rule on the lead review; 1px rules for the menu rows, side review dividers and hours rows. No rounded corners, no shadows, no gradients.

Ground and composition rhythm (no ground or composition more than twice, none consecutive):

| # | Ground | Composition | Copy and content |
|---|---|---|---|
| S1 | Shell | Framed photo on a field: kicker, h1, lead, rating, Call button and See the work left; 4:3 framed photo right with yellow offset block; stacks copy-above-photo at 899px and below | "Guelph, Ontario"; "Happy ST Nails"; "A nail salon on Gordon Street."; "4.9 from 188 Google reviews"; "Call (519) 822-9888"; "See the work" |
| S2 | Cream | Split head, then three-row ruled editorial menu (name left, description right) and a phone price note | h2 "Manicures, pedicures and nail art."; side note on Sunny and Tina; Manicures, Pedicures, Nail art; "Call the salon for prices: (519) 822-9888." |
| S3 | Pine | Staggered four-photo tray on a 12-column grid: wide ombre lead left, tall line art right offset down, botanical left and marble right offset down; two-column stagger at 600 to 899; full-width staggered stack at 599 and below | Kicker "The work"; h2 "Nail art from the chair."; source note "Photos from the salon's Google listing." |
| S4 | Rose | Editorial reviews: heading, one large lead quote under a 3px rule left, two shorter quotes with rules right (2 columns at 600 to 899, stacked below) | h2 "In their words."; Selena Nelson lead; Kennedy McDougall and Adie Bartlett side quotes; "Read all reviews on Google" |
| S5 | Shell | Visit: heading across the top, then framed sign photo, address with Call, Directions and accessibility copy, and a ruled hours table (photo+copy then hours at 640 to 1099; one column below 640) | h2 "Find the salon on Gordon Street."; address; Call; Directions; "Wheelchair accessible entrance and parking lot."; hours; "Holiday hours can differ. Call ahead." |
| Footer | Footer pine | Identity strip: wordmark and one-line identity left, address, hours summary, tel link and Back to top right | "Happy ST Nails"; "Nail salon in Guelph, Ontario"; address; hours summary; (519) 822-9888; Back to top |

- Page rules: no photo in the first screen on phones other than the hero top; headline, call button and proof sit inside 664px at 390; phone appears as a 44px tel link in the top bar and a 56px square button in hero and visit; rating appears once (hero); one review per name; services and hours in plain text; every link is tel, in-page anchor, the Google listing or directions.
- Every photo is a real `img` with `width`/`height`, `srcset` and `sizes`; hero is eager and `fetchpriority="high"`, the other five are lazy with `decoding="async"`. No JavaScript, no animation, no gradients, no web fonts beyond the two.
- Single HTML file with inline CSS and relative lowercase asset paths. Hard limit 1 MB; expected loaded weight about 0.2 MB at 1440 and 0.19 MB at 390 at DPR 1.
- No em dashes, no en dashes, no exclamation marks, no emoji, no "best/premium/premier/quality/passion/luxury/with care".

## 5. Build and QA record

Build: `looks/happy-st-nails/new/index.html` (23,524 bytes after the sizes fix pass; 23,543 bytes after the panel fix pass recorded below), `assets/img/` 18 webp files (733,004 bytes after the sizes fix pass; 733,530 bytes after the panel fix pass), `assets/fonts/` 2 woff2 (53,828 bytes) plus 2 OFL licence files. Page folder on disk: 0.80 MB with every srcset variant. No other page touched; Wolfs Flooring left alone.

Local QA 2026-12-31 (served from the chat preview host, 1440x900, 1024x768, 768x1024, 390x844; fresh load per width):
- 0 console errors, 0 failed requests, 0 page errors at all four widths.
- No sideways scroll: scrollWidth equals clientWidth at 1425, 1009, 753 and 375 (15px scrollbar included in the viewport); no element crosses the content edge.
- Text size: 0 text nodes under 16px at any width. Body 18px; smallest labels, bylines, table cells and notes 16px.
- Tap targets: 0 links or controls under 44px at any width (brand 44px tall, tel link 44px tall, nav links 44x44 minimum, Call button 56px tall, See the work and Directions 44px tall, reviews link 44px tall, price note tel 44px tall, footer links 44px tall).
- First screen: 390x844 shows brand, tel link, kicker, h1 (y 116 to 231), lead, proof, Call button (y 334 to 390) and See the work, and the whole hero photo inside 785; at 390x664 the hero photo starts at y 477 and the top nails are visible; 768x1024 shows all hero copy, buttons and the whole hero photo (ends 834, hero ends 915); 1024x768 shows the whole hero (ends 541); 1440x900 shows the whole hero (ends 639; photo 504x378 at x 803 to 1307, y 126 to 504).
- Image pixels against shown width at DPR 1 (naturalWidth from srcset density vs shown CSS px): no image upscaled at any width.
  - 1440: hero 504/504 (520w), ombre 713/712.5 (760w), line art 400/396 (420w), botanical 400/396 (420w), marble 400/396 (480w), visit 485/462 (520w).
  - 1024: hero 430/383.4 (520w), ombre 713/533.4 (760w), line art 400/296 (420w), botanical 400/296 (420w), marble 400/296 (480w), visit 470/352 (520w).
  - 768: hero 520/504 (520w), ombre 724/691.5 (760w), line art 358/336.8 (420w), botanical 358/336.8 (420w), marble 399/387.3 (480w), visit 342/312.4 (520w).
  - 390: hero 340/303 (520w), ombre 360/339 (520w), line art 319/298.3 (420w), botanical 319/298.3 (420w), marble 301/278 (480w), visit 335/321 (520w).
- Width sweep 320, 360, 390, 430, 450, 480, 500, 560, 599, 600, 620, 640, 700, 768, 810, 899, 900, 1024, 1100, 1280, 1319, 1320 and 1440: no width shows sideways scroll or an image with naturalWidth below its shown width. Fix pass 2026-12-31 (before deploy): marble `sizes` at 600 to 899 was `calc(28vw - 8px)` and picked the 480w file for a 387px box at 768 (naturalWidth 207 vs shown 387, effectively upscaled); replaced by `52vw` (picks 480w, natural 399 vs 387). Sizes for ombre, line-art/botanical, marble and visit were also widened slightly (for example ombre 600 to 899 `calc(100vw - 44px)`) so real phones without a classic scrollbar keep naturalWidth at or above the shown width too.
- Fonts loaded: Gloock 400 and Plus Jakarta Sans variable 200 to 800, both `loaded` at every width.
- Loaded transfer at DPR 1 with cache disabled (HTML, both woff2, six webp): 202 KB at 1440, 202 KB at 1024, 201 KB at 768 and 187 KB at 390. Under 1 MB at every width.
- Headings: `text-wrap:balance` on section heads. At 390: services "Manicures, pedicures" / "and nail art."; work "Nail art from" / "the chair."; visit "Find the salon on" / "Gordon Street."; at 1440 services "Manicures, pedicures" / "and nail art.", the other three on one line. No single-word orphan line.
- Strings: 0 em dashes, 0 en dashes, 0 exclamation marks, 0 emoji, 0 banned filler words (best, premier, quality, passion, luxury, with care); meta description 131 characters; rating text "4.9" appears once in visible copy.
- Local screenshots viewed at all four widths, first screen and full page, plus services at 1440 and work at 390 after the heading fix: hero photo and yellow block clean, no overlap of heading and photo, menu stacks at 390, gallery stagger holds at 768 and 390, reviews stack cleanly, hours rows fit one line at 390, footer wraps cleanly.
- Intermediate-width narrowing check done by evaluating the page at the 23 widths above with the same `sizes` markup; no asset fetch failures.

### Live QA 2026-12-31 (GitHub Pages)

Page commit `4ed253b7f3ad11cfc747332c5d184f3f309f5999` (HTML SHA-256 `51c34cf2fc9f3b48ef546939a1ad5976aa9844ce2f380795a20e0fbe5172236f`, equals the local file); assets, ledger row and references note commit `396acd54c3e61950ae0c7415ebec5f0793a63241`; build script and workflow commit `d1cae3c95040b436b5ad5f04fd2cce15eadf2bfc`; facts commit `4f40b51771770bcdb685192f704c2e402de70506`. Checked at `https://colinfmalcolm-beep.github.io/demos/looks/happy-st-nails/new/` in fresh browser contexts at DPR 1, viewports 1440x900, 1024x768, 768x1024 and 390x844; top and full-page screenshots viewed at every width (`work/r5-shots/live/live-{1440,1024,768,390}-{top,full}.jpg`), plus a 390x664 first-screen measurement:
- 0 console errors, 0 failed requests, 0 page errors, 0 HTTP 400+ at all four widths; both fonts loaded (Gloock, Plus Jakarta Sans); all six images decoded.
- No sideways scroll: scrollWidth equals clientWidth at 1425, 1009, 753 and 375.
- 0 text nodes under 16px and 0 links or controls under 44px at all four widths.
- Image pixels against shown width at DPR 1, no image upscaled: 1440 loads hero-520 natural 504x378 vs shown 504x378, ombre-760 713x534 vs 712.5x534.38, line-art-420 400x575 vs 396x569.48, botanical-420 400x540 vs 396x534.59, marble-480 400x533 vs 396x528, visit-520 485x363 vs 462x346.5; 1024 loads hero-520 430x322 vs 383.38x287.53, ombre-760 713x534 vs 533.38x400.03, line-art-420 400x575 vs 296.02x425.69, botanical-420 400x540 vs 296.03x399.64, marble-480 400x533 vs 296.03x394.7, visit-520 470x352 vs 352.02x264; 768 loads hero-520 520x390 vs 504x378, ombre-760 724x543 vs 691.55x518.66, line-art-420 358x514 vs 336.77x484.3, botanical-420 358x483 vs 336.78x454.64, marble-480 399x532 vs 387.27x516.34, visit-520 342x256 vs 312.41x234.3; 390 loads hero-520 340x255 vs 303x227.25, ombre-520 360x270 vs 339x254.25, line-art-420 319x459 vs 298.31x429, botanical-420 319x430 vs 298.31x402.72, marble-480 301x402 vs 277.97x370.63, visit-520 342x256 vs 321x240.75.
- First screen at 390x844: brand and tel link in the top bar (bar ends 66), kicker, h1 (y 116 to 231), lead, rating (288 to 312), Call button (334 to 390), See the work, and the whole hero photo (477 to 704); hero ends 785. The same copy, Call button and rating sit inside 664 at 390x664 (hero photo begins at 477). 768x1024: hero ends 915, photo ends 834. 1024x768: hero ends 541, photo 131 to 418. 1440x900: hero ends 639, photo 126 to 504, Call button 491 to 547.
- Loaded transfer at DPR 1: 205,563 bytes (201 KB) at 1440, 1024 and 768; 191,125 bytes (187 KB) at 390 (HTML, both woff2 fonts and the six selected webp files). Under 1 MB at every width.
- No visual fault found in any live screenshot: no overlap, no clipped heading, no sideways scroll, no broken image, no missing font.

### Panel fixes 2026-12-31 (after the panel score of 91/100)

Four faults were fixed; nothing else changed (facts, palette, type and layout stay):
1. Ombre lead photo re-cropped anchored to the source right edge: h09 focus 100,45, crop 3492x2619 at left 540 top 182 (same 4:3, same 25%). The raw h09 is not clipped (rightmost pink nail pixel at x=3810 of 4032, a 221 px margin), so the photo was kept, not swapped. The three ombre outputs were rebuilt: work-pink-ombre-1200.webp 65,370 bytes sha256 `7972aadf8df02b2bbae6e370079c9e83b217ad52db09ae3feb1cf1811aeb612a`, 760 33,992 bytes `b78374e037d0d2bc15fde80dfe758a3cc56995eb99b133922a2e626893f8a067`, 520 19,658 bytes `aac7a3fd0e9d2f675b80cea6fdb3964ad53463035a9a545e639560eed2a8ec6c`; `tools/happy-st-nails/build-assets.mjs` now pins focus 100,45 and asserts the crop box.
2. `p{text-wrap:pretty}` added to the inline CSS right after the body rule.
3. Services rows 1 and 2 now read "With polish or nail art." and "Including shellac and deluxe options." (the row label on the left supplies the noun).
4. `id="top"` moved from `<main>` to `<body>`; the brand and Back to top links stay `#top` and land at scrollY 0.

Commits: build script `9ed980fa6149f9561af5e1c13cd4184f1e2eb7be`; rebuilt assets `a5813b4135b2c84b5e8598d9fa0db57fe73aefc6` (only the 3 ombre webp files changed; the other 15 images and 4 font files are byte-identical to the first build); page `0baed12f889481de06ed3bf56f408a5481b45247`.

Build after the fixes: `looks/happy-st-nails/new/index.html` 23,543 bytes (sha256 `229135eeaf63d94decadcd4fd4a2379288f737db29671ba747a40e626606f175`), `assets/img/` 18 webp files 733,530 bytes (largest still hero-pink-orchid-1400.webp 109,898 bytes), `assets/fonts/` 2 woff2 53,828 bytes plus 2 OFL licence files; page folder on disk 0.80 MB (796,141 bytes of files).

Local QA after the fixes (preview host, fresh load at 1440, 1200, 768, 390, 375 and a 31-width sweep from 320 to 1920): 0 console errors, 0 failed requests, 0 HTTP 400+; scrollWidth equals clientWidth at 1425, 1185, 753, 375, 360, 305 and at all 31 sweep widths; 0 text under 16px; 0 taps under 44px; 0 paragraphs ending on one whitespace token or punctuation only at all 31 widths; `#top` is BODY at y 0; brand and Back to top land at scrollY 0 with the top bar phone visible; no image upscaled.

### Live QA after the panel fixes 2026-12-31 (GitHub Pages)

Page commit `0baed12f889481de06ed3bf56f408a5481b45247` (HTML SHA-256 `229135eeaf63d94decadcd4fd4a2379288f737db29671ba747a40e626606f175`, 23,543 bytes, equals the local file and the served copy); assets rebuild commit `a5813b4135b2c84b5e8598d9fa0db57fe73aefc6`; build script commit `9ed980fa6149f9561af5e1c13cd4184f1e2eb7be`. Checked at `https://colinfmalcolm-beep.github.io/demos/looks/happy-st-nails/new/` in fresh browser contexts at DPR 1, viewports 1440x900, 1200x900, 390x844 and 375x812; screenshots viewed at every width (top, full page, ombre figure, services, reviews; saved under `work/fix-hs/qa/live-*`):
- HTTP 200, 0 console errors, 0 failed requests, 0 page errors, 0 HTTP 400+ at all four widths; both fonts loaded (Gloock, Plus Jakarta Sans).
- Right outer nail of the ombre photo fully inside the frame at 1440, 1200, 390 and 375: the live ombre figure was captured and viewed at each width, both hands and all ten nails sit inside the frame with clear margin on the right edge.
- No sideways scroll: scrollWidth equals clientWidth at 1425, 1185, 375 and 360.
- 0 text nodes under 16px and 0 links or controls under 44px at all four widths.
- Nothing upscaled at DPR 1 (chosen file real px vs shown CSS px): 1440 loads hero-520 (504 vs 504), ombre-760 (760 vs 712.5), line-art-420 (400 vs 396), botanical-420 (400 vs 396), marble-480 (400 vs 396), visit-520 (485 vs 462); 1200 loads hero-520 (504 vs 463.23), ombre-760 (760 vs 634.58), line-art-420 (400 vs 352.34), botanical-420 (400 vs 352.33), marble-480 (400 vs 352.33), visit-520 (485 vs 408.41); 390 loads hero-520 (340 vs 303), ombre-520 (360 vs 339), line-art-420 (319 vs 298.31), botanical-420 (319 vs 298.31), marble-480 (301 vs 277.97), visit-520 (342 vs 321); 375 loads hero-520 (325 vs 288), ombre-520 (345 vs 324), line-art-420 (306 vs 285.11), botanical-420 (306 vs 285.11), marble-480 (289 vs 265.67), visit-520 (327 vs 306).
- Paragraph last lines: 0 paragraphs end on one whitespace-delimited token or punctuation only at 1440, 1200, 390 and 375, and 0 across a 31-width sweep (320, 340, 360, 375, 390, 414, 430, 480, 520, 560, 599, 600, 639, 640, 700, 768, 779, 780, 820, 899, 900, 1024, 1099, 1100, 1200, 1280, 1320, 1366, 1440, 1600, 1920); computed `text-wrap: pretty` on paragraphs. The Selena lead quote's last line reads "well. ..." (the word plus the closing ellipsis, quote text unchanged) at those widths.
- Services rows on the live page: "Manicures" / "With polish or nail art."; "Pedicures" / "Including shellac and deluxe options."; "Nail art" / "Nail designs, like the sets in the gallery." (live services screenshots viewed at 1440 and 390).
- Anchors: `#top` is the BODY element at document y 0. Back to top clicked with a real pointer from the bottom (from scrollY 3,678 at 1440, 3,327 at 1200, 4,553 at 390, 4,561 at 375) lands at scrollY 0, hash `#top`, top bar phone fully visible (top 15 to 59 at 1440 and 1200; 11 to 55 at 390 and 375). Brand focused and activated with Enter from scrollY 700 lands at scrollY 0, hash `#top`, top bar phone visible with the same rects; a pointer click on the brand at scrollY 0 keeps scrollY 0.
- Loaded transfer at DPR 1 (HTML 6,996 bytes compressed, both woff2 and the six selected webp): 205,614 bytes (201 KB) at 1440 and 1200; 191,280 bytes (187 KB) at 390 and 375. Under 1 MB at every width.
- No visual fault in any live screenshot viewed: services rows read as two-part sentences, reviews stack cleanly, ombre frame holds all nails, no overlap, no sideways scroll, no broken image, no missing font.
