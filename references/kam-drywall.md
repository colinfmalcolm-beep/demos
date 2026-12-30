# KAM Drywall Services: from-zero five-look set (set 13)

Rebuild from zero in `looks/kam-drywall/`, 30 Dec 2026. The export in `exports/kam-drywall/` stays as it is; its facts were read, its look (dark ground, Bodoni Moda, Hanken Grotesk) was not carried over.

## Facts locked before code

Source: `exports/kam-drywall/index.html` only.

- Name: KAM Drywall Services (footer: KAM Drywall Services Inc). Elmira, Ontario.
- Phone: (905) 802-3366, tel:+19058023366. Call text: "Call Kevyn: (905) 802-3366".
- Rating: 5.0 from 23 Google reviews. Google listing: https://www.google.com/maps/place/?q=place_id:ChIJbSjU1UKS_i4Rm6DFHF9zOWE
- Instagram: https://www.instagram.com/k.a.m.drywall/
- Owner: Kevyn (first name only in the export). Kevyn and his crew. Kevyn quotes the job himself. KAM handles the drywall delivery and the final walk-through.
- Area: Elmira, Ontario, just north of Guelph, serving the surrounding area. Residential and commercial drywall contractor. On-site service and online estimates.
- Hours: Mon to Fri 7 am to 5:30 pm. Sat 9 am to 3:30 pm. Sun closed.
- Services: Basements; Garages (one Burlington garage ran about 1,200 square feet of drywall under 12-foot ceilings); Custom ceilings (octagonal trays, coffered grids); Boarding and taping; Repairs and patches (drywall repair, ceiling repair and texture work).
- Reviews (verbatim): Kieran Fitzgerald: "Kevyn and his team did an amazing job from start to finish." (Basement walls and ceilings, board, tape and mud). Daniel H: "Attention to detail was given and we finished under budget." (Basement drywall). Darryl Striukas: "I was amazed at the reasonable quote that he offered us." (Basement drywall, already framed).
- NOT in the repo: no email, no website, no street address, no owner surname, no prices, no warranty, no licence number. Nothing of that is shown or invented. The export's "Demo page, not the official site" label is a system label and stays off every look.
- Not published to exports/; no critic panel run.

## Photos (export assets only, crop 25 percent, grade strength 1, webp q80, never upscaled, each used once)

| Stem | Source | Look | Shows |
|---|---|---|---|
| kam-coffered | band-coffered.jpg (2200x1173) | 1 | Coffered ceiling grid, boarded and taped, with pot light cutouts |
| kam-tray | hero-tray.jpg (1180x947) | 2 | Octagonal tray ceiling in a bay window nook, boarded and taped |

The third export photo (work-basement.jpg) is cropped and left out: at page size it shows an open electrical panel with a loose wire and an unfinished window edge. Looks 3, 4 and 5 are type-led with no photo.

## References (all onepagelove.com, all new to the repo)

1. Belgrade Architecture, https://onepagelove.com/belgrade-architecture
2. Block Living, https://onepagelove.com/block-living
3. Colordrop, https://onepagelove.com/colordrop
4. Fusion Room, https://onepagelove.com/fusion-room
5. Construction Papers, https://onepagelove.com/construction-papers

## The five looks

| Look | Name | Ref | Ground | Display face | Shape |
|---|---|---|---|---|---|
| 1 | Blueprint | Belgrade Architecture | pale blueprint grey-blue #E2E8EC | Unbounded 700 | poster: giant red headline, full-bleed coffered ceiling band at its natural aspect |
| 2 | Quiet Ceiling | Block Living | hi-vis yellow-green #D9E04F | Big Shoulders Display 800 | centred condensed caps headline, ink Call button and band, tray photo centred at the foot of the hero (max 1000 wide) |
| 3 | Green Room | Colordrop | deep teal-green #1E4D45 | Plus Jakarta Sans 800 | two-block page: green block with lead quote beside the headline, white services block, green reviews block |
| 4 | Diagonal | Fusion Room | concrete grey #C9C8C3 | Space Grotesk 700 | tilted navy band carrying the caps headline, right-aligned copy and Call |
| 5 | White Sheet | Construction Papers | white #FFFFFF | Syne 800 | editorial split: caps headline left, body right, services table, one big pull quote |

Headlines: 1 "Hung, taped and mudded smooth." 2 "From bare studs to a wall ready for paint." 3 "Straight seams. Tight corners. Clean ceilings." 4 "Board, tape, mud and sand." 5 "Tell Kevyn what the job is."

Fix pass, 30 Dec 2026, after Colin's live review (Looks 1, 3 and 4 untouched):

- Look 2: ground and display face changed together from sand #E8DFD2 plus Gloock (the banned cream plus serif default) to hi-vis yellow-green #D9E04F plus Big Shoulders Display 800 caps. Layout shape kept: centred poster, ink Call button, octagonal tray photo centred at the foot at max 1000 wide, ink call band, hi-vis footer. Facts unchanged.
- Look 5: at 1440 the right column was bottom-aligned, so the copy floated level with the middle of the headline and left a dead hole above the Call button. Now the hero grid is 1.35fr .65fr, top-aligned, with the copy level with the top of the headline, a tighter headline clamp and less hero padding. Phone stacking unchanged.

Style sheets and locked palettes: `looks/kam-drywall/styles.md`. Source comment at the top of each look file. Checked at 1440 and 390: zero console errors, no sideways scroll, no text under 16px, no tap under 44px, no upscaled photo, phone first screen has the name, 5.0 from 23 Google reviews, the headline, one Call button with the number and the hours line.

## Review changes, 30 Dec 2026

- Look 5: contact heading changed to "Call Kevyn, or send a text.", 30 Dec 2026 (it was the same sentence as the hero headline).
