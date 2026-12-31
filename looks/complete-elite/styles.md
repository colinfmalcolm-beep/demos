# Complete Elite Flooring: five looks (redo set), 31 Dec 2026

Rebuilt from zero in `looks/complete-elite/` (the earlier from-zero set 14 is replaced on disk; its record stays in `references/complete-elite.md`). Every fact and photo comes from the Google listing only, checked 31 Dec 2026.

## Facts (Google listing only)

- Name: Complete Elite Flooring. Trade: flooring contractor. Owner and installer: Jesse.
- Address: 166 Deerpath Dr, Guelph, ON N1K 0E2. Phone: (519) 573-2997, tel:+15195732997.
- Rating: 4.9 from 76 Google reviews (shown once per page).
- Hours: Mon to Fri 8 a.m. to 6 p.m., Sat 10 a.m. to 2 p.m., Sun closed.
- Listing service tags: hardwood floor installation, vinyl installation, laminate flooring installation, vinyl composition tile.
- Services shown (grounded in the listing reviews, tags and photos): hardwood flooring, new plywood subfloor, vinyl plank and laminate, tile (bathroom floors, shower walls, kitchen backsplashes).
- Reviews, word for word from the listing:
  - Dominique Attrell: "Jesse handled all the little quirks and challenges with patience, creativity, and great attention to detail. His pricing was transparent and his dealings were fair." (sentences 2 and 3 of her review)
  - Brynn M: "We couldn't be happier with the work! From start to finish, the entire experience was fantastic. Jesse was trustworthy, personable, incredibly well-organized, and had a great work ethic." (sentences 1 to 3)
  - Richard Amy: "We had Jesse install new hardwood flooring throughout our house and tiling for the bathroom. We couldn't be happier with the results, the quality, craftsmanship and attention to detail were exceptional, and the pricing was very reasonable." (first two paragraphs)
- Not used: prices, warranty, licence, insurance, years in business, crew size, email, start dates.

## Photo verdict (listing checked 31 Dec 2026)

The Google Maps listing shows 127 photos. The signed-out view is limited and opens a finite set; 10 distinct photos were opened at full size and scored. 3 passed, 7 failed.

| Pass | Source px | Shows | Used in |
| --- | --- | --- | --- |
| p05 | 4000x1868 | Grey vinyl plank floor through an open room, white baseboards, daylight | Look 1 (hero band) |
| p00 | 1440x1800 | Oak herringbone floor in an empty room | Look 2 (right split, portrait) |
| p06 | 3024x4032 | Honey oak plank floor and white baseboards | Look 3 (framed on dark) |

Fails: p02 (tall narrow hallway, flat light, plastic on the rail), p07 (shower tile walls, not a floor, cloth in frame), p08 (kitchen backsplash, clutter on the counter, not a floor), p09 (cropped wood-look shower tile, soft), p10 (round rug covers the tile in the middle of the frame), p11 (carpeted stairs, drop cloths and debris fill the foreground), p12 (dark basement with furniture, grey carpet).

Processing: `tools/photo/photo.mjs`, one crop per photo, grade strength 1, webp q82, never upscaled.
- `ce2-plank-*.webp` (1600/1200/760/480): p05, crop 25 percent, focus 52,42.
- `ce2-herring-*.webp` (900/620/400): p00, crop 25 percent, focus 50,42.
- `ce2-oak-*.webp` (1000/720/400): p06, crop 30 percent, focus 50,45.

Photos are used once each and never repeated across looks. Looks 4 and 5 are type led.

## References (all from references/bank2.md, all new to this repo)

| Look | Name | Reference | URL | Shape copied |
| --- | --- | --- | --- | --- |
| 1 | Long Room | Duny Architecture | https://aurelienduny.com/ | full-bleed photo band with the name set large in a serif over the lower edge, light chapters below |
| 2 | Split Oak | Vetta Design & Build | https://vettabuild.ca/ | pale field left with the big headline and one filled Call button, photo right bleeding to the edge, dark trades band |
| 3 | Frame in the Dark | TRH New York | https://trhnyc.com/ | near-black field, framed portrait photo beside a light high-contrast headline, brass as the only colour |
| 4 | Cropped Blue | Co Projects | https://co-projects.xyz/ | flat colour field, giant letterforms cropped by the viewport edges, no photo |
| 5 | Ledger | Haven Constructions | https://havenconstructions.com.au/ | warm white type-led first screen, wordmark at display size, fine corner labels, facts strip, no hero photo |

## Locked per look

| Look | Ground | Ink / soft | Accent | Display face | Body face | First screen shape | Headline |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 Long Room | #F2ECDF | #1B1713 / #5C5447 | ink button, ink call band | DM Serif Display 400 | Hanken Grotesk 400/600 | top bar, wide plank photo band with serif name over it; line, rating, Call button, hours and address under | Complete Elite Flooring; line: Hardwood, vinyl and tile floors, laid by Jesse. |
| 2 Split Oak | #E7EBE3 | #152019 / #4C584F | forest #1E4637 | Syne 700/800 | Manrope 400 to 700 | split: sage copy panel left (kicker, title, line, rating, Call button, hours, address), herringbone portrait right | Herringbone floors, laid by Jesse. |
| 3 Frame in the Dark | #131110 | #F2EBDD / #A89E8E | brass #C6975B | Italiana 400 | Space Grotesk 400 to 600 | dark two-column hero: copy left, framed oak portrait right | Hardwood through the house, tile in the bath. |
| 4 Cropped Blue | #14263D | #F4ECD9 / #B6C0CC | amber #E4A93C | Abril Fatface 400 | Public Sans 400/600 | top bar, kicker, name, FLOORS giant and cropped, line, rating, Call button, hours, address; no photo | Complete Elite Flooring; giant word FLOORS |
| 5 Ledger | #FBFAF5 | #17150F / #5D564A | oxblood #8C2E22 | Barlow Condensed 600/700 | Libre Franklin 400/600 | top bar rule, kicker, giant condensed name, line, lede, rating, Call button, ruled address and hours strip; no photo | Complete Elite Flooring; line: Old floors out. New floors in. |

All five: square buttons, 2px rules only, body 18px, no text under 16px, taps 54px or more, one Call button on the first screen, the phone as a tap link in a plain solid band, rating once, legal name in the footer, 23 or more words on the first screen.

## Fonts (local woff2 only)

DM Serif Display 400, Hanken Grotesk 400/600, Syne 600 to 800, Manrope 400 to 700, Italiana 400, Space Grotesk 400 to 600, Abril Fatface 400, Public Sans 400/600, Barlow Condensed 500/600/700, Libre Franklin 400/600.

Display faces: DM Serif Display, Syne, Italiana, Abril Fatface, Barlow Condensed. No display face repeats in the set, and none of the ten faces is on am-building 3, york-custom 3, royal-city-plumbing 3, white-wall-renovation 2 or jj-painting 1.

## Bans check

- No em or en dash in any text (checked in the files and in the rendered pages).
- No captions under photos, no text hung under a photo as a label, no purple gradients, no fake reviews or metrics, no pill buttons, no vague hero line, no emoji, no numbered 01/02/03 rows, no equal card grids, no 1px rules, no empty band taller than a line, no dead column at 1440.
- All assets local and relative; no Google Fonts, no CDN, no analytics; ASCII source; favicon as inline SVG data URI.

## Checks (local and live, 31 Dec 2026)

At 1440x900 and 390x844 for all five looks: no console errors, no failed requests, no sideways scroll, smallest text 16px, all taps 54px or more, one Call button on the first screen with tel:+15195732997, rating once, first-screen word count 51 to 75, photos at or under their real pixel width, no dash characters.
