# Rumours Vintage: five locked looks (from-zero rebuild, 30 Dec 2026)

Written before the pages. Set: `looks/rumours-vintage/` (look-1.html to look-5.html). The old export under `exports/rumours-vintage/` is not touched. No critic, no export until Colin picks.

## Facts (Google listing, as recorded in the existing export `exports/rumours-vintage/index.html` and archive)

- Name: Rumours Vintage. A packed little vintage shop on Quebec Street.
- Address: 5 Quebec St, Guelph, ON N1H 2T1.
- Phone: (519) 837-3004.
- Rating: 4.9 from 28 Google reviews.
- Hours: Tuesday to Saturday 11 a.m. to 6 p.m. Sunday 12 to 4 p.m. Closed Mondays.
- Goods: vintage clothing, accessories, jewelry, cards, gifts. Consignment is part of the shop.
- Review quoted (Google): Sarah Joy, "Such a colourful, warm inviting atmosphere."
- Shop window line (on the storefront photo): "What goes around, comes around."
- Instagram: https://www.instagram.com/rumoursguelph/

No date is written on any page. No opening year is claimed. No number is used except the rating 4.9, the 28 reviews, the phone and the hours.

## Reference research already recorded

There is no Rumours Vintage block in `docs/references-index.md` (it is listed only as an export with no recorded reference) and `references/rumours-vintage.md` does not exist. So the set uses five new gallery references, none used on The Patch set, the six shops from last night, or any earlier set.

## Sources (five, all onepagelove.com, all new)

| Look | Source | Gallery page | Screenshot | What makes it good |
|---|---|---|---|---|
| 1 | The Black Truffle | https://onepagelove.com/the-black-truffle | `docs/references/rv-black-truffle-onepagelove.jpg` | A black vertical rail holds the wordmark and the menu, and the right side is one warm photo with a big italic serif welcome laid over it. It feels like walking in the door. |
| 2 | Esooko | https://onepagelove.com/esooko | `docs/references/rv-esooko-onepagelove.jpg` | A teal ground, a short bold sentence-case statement in the middle, two square buttons, then a row of tall cards (a photo card and colour cards). Bright, friendly, easy to read. |
| 3 | Pursuit Yourself | https://onepagelove.com/pursuit-yourself | `docs/references/rv-pursuit-yourself-onepagelove.jpg` | A dark ground with a dashed-outline box holding a heavy grotesque headline and a small caps line, and one square button below the box. It reads like a pattern envelope. |
| 4 | Antica Fenice Venezia | https://onepagelove.com/antica-fenice-venezia | `docs/references/rv-antica-fenice-onepagelove.jpg` | A pale grey page: a small outlined square monogram, spaced caps, a centred paragraph, and the photo comes lower. Quiet, calm, certain. |
| 5 | Finery | https://onepagelove.com/finery | `docs/references/rv-finery-onepagelove.jpg` | An off-white page: a friendly headline and grey paragraph on the left, two square buttons (one filled, one outlined), and on the right a warm colour panel with a collage of photo cards and colour cards. |

Not used: Meshugge (purple gradient blobs), 70 Years of Wrangler (purple gradient), Citytime (grid of logos), go-by-sylvansport (not a shop).

## Shared rules

- Photos: the shop's own two photos only, from the listing (existing export files): storefront 1260x980, interior rack 760x1023. Both go through `tools/photo/photo.mjs`: real pixel size read, crop 20 percent of the area around a focus point, one grade for the whole set, webp at or below the crop width. Never upscaled. Shown at or below the real pixel width.
- The storefront photo is the hero on Look 1 only. The rack photo is the big photo on Look 4 and a card on Look 2. Look 3 is type only. Look 5 uses the storefront photo as a card. No photo is the hero on two looks.
- Body 16px or more. Taps 48px or more. Square action buttons, radius 0. No pills. No hairlines (2px rules only, or none). No purple. No bento. No banned font (Inter, Roboto, Arial, DM Sans, Playfair, Fraunces, Cormorant, Instrument). No em dash. No emoji. ASCII only. No analytics. No captions under photos; alt text describes.
- Every first screen at 390 and 1440: name, rating, hours, and one tel Call button in view.

## Look 1: Shop front (photo-led)

- Source: The Black Truffle (onepagelove.com/the-black-truffle).
- Shape: a black left rail (wordmark, address, three anchor links, rating, hours, Call) and a paper main column where the storefront photo runs big (max 1100 wide) with a paper slab overlapping its lower edge, carrying an italic serif welcome. On a phone the black block sits on top and the photo follows.
- Palette: rail #12110F, paper #F5F1E8, sign green #1E7B3F (the lettering on the shop's own window), muted #6C675D.
- Type: Newsreader 500 and Newsreader italic 400 for display; Figtree 400/600 for text.
- Photo: rv-front (storefront, crop 20%, hero, 1100 wide max).
- Headline: "What goes around, comes around." (the line on the shop window).
- Sections after: what is in the shop (6 goods), consignment band (black), review, find us (hours and address), footer.

## Look 2: Counter card (type-led first screen, one photo card)

- Source: Esooko (onepagelove.com/esooko).
- Shape: teal ground, centred bold sentence-case statement, grey-white sub line, two square buttons (lilac filled Call, 2px outline directions link), rating and hours, then a row of three tall cards: rack photo card, deep-teal consignment card, white review card. White band below for the goods list, deep teal band for find us.
- Palette: teal #0E7C7B, deep teal #0A4F4E, white #F7F6F2, ink #0A2F2E, lilac #CFC8FF (call button; ink text on lilac).
- Type: Archivo 800 for display; Archivo 400 for text.
- Photo: rv-rack (rack, crop 20%, card, shown max 420 wide).
- Headline: "Party dresses, denim and the odd surprise."
- Sections after: cards row (ends the first screen on a phone), goods on white, review band, find us, footer.

## Look 3: Pattern sheet (type-led, no photo)

- Source: Pursuit Yourself (onepagelove.com/pursuit-yourself).
- Shape: charcoal ground, a 2px dashed chalk box holding a small caps line, a wide heavy grotesque headline and a short line; square poppy Call button below the box with rating and hours beside it. Goods as 2px ruled rows; review on a poppy band; find us on charcoal.
- Palette: charcoal #232327, chalk #F3F1EB, poppy #E8452C (call button, numbers, band), muted #A7A39A, ink text on poppy #1A1817.
- Type: Syne 700/800 for display; Karla 400/700 for text.
- Photo: none. Type only.
- Headline: "A packed little vintage shop on Quebec Street."
- Sections after: what we carry (6 ruled rows), review band (poppy), find us, footer.

## Look 4: Monogram (type-led first screen, one photo band)

- Source: Antica Fenice Venezia (onepagelove.com/antica-fenice-venezia).
- Shape: mist ground, centred 2px brass-outlined square monogram with an R, spaced caps "RUMOURS VINTAGE" and "GUELPH, ONTARIO", centred serif headline, centred paragraph, centred rating, hours and a brass Call button. The rack photo comes next as a centred portrait band (max 560 wide). Centred goods list, consignment line, visit and footer.
- Palette: mist #ECEBE7, ink #2A2A26, muted #6F6C65, brass #8A6416 (call button, monogram, rating figure; darkened from #9A7420 so white text passes 4.5:1), white on brass #FFFFFF.
- Type: Prata 400 for display; Public Sans 400/600 for text.
- Photo: rv-rack (rack, crop 20%, centred band, shown max 560 wide).
- Headline: "Party dresses, denim and the odd surprise."
- Sections after: rack photo band, in the shop (6 goods), consignment, review, find us, footer.

## Look 5: Wardrobe board (type-led first screen with collage, one photo card)

- Source: Finery (onepagelove.com/finery).
- Shape: paper ground, mast, left headline "Hey Guelph, meet the racks." with a grey paragraph, rating and hours, an ink filled Call button and a 2px outlined "Find us" button. Right: a rose colour panel holding a photo card (storefront) and colour cards (butter hours card, sky address card, white review card). Below: goods cards on white, a butter consignment band, visit, ink footer.
- Palette: paper #F7F5F0, ink #1D1D1F, grey #626266, rose #EE9A8B (collage ground), butter #F2D06B, sky #A9C7E8, white #FFFFFF.
- Type: Hanken Grotesk 500 for display; Hanken Grotesk 400 for text, with 700 for small labels.
- Photo: rv-front (storefront, crop 20%, card, shown max 420 wide).
- Headline: "Hey Guelph, meet the racks."
- Sections after: goods cards, consignment band (butter), visit, footer.

## Open items

- Only two shop photos exist in the repo. More daylight photos from Colin (racks, jewellery case, cards, the sign straight on) would let a later pass give each look its own hero.
- The listing hours are as recorded in the existing export. No holiday hours are shown.
- First-screen check: done on 30 Dec 2026 at 390 and 1440, all five kept (see report).
