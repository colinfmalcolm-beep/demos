# Rumours Vintage: references

Vintage shop, 5 Quebec St, Guelph, ON N1H 2T1. Phone (519) 837-3004. 4.9 from 28 Google reviews. Tuesday to Saturday 11 a.m. to 6 p.m., Sunday 12 to 4 p.m., closed Mondays. Vintage clothing, accessories, jewelry, cards and gifts. Consignment is part of the shop. Instagram @rumoursguelph. Window line: "What goes around, comes around." Review quoted (Google): Sarah Joy, "Such a colourful, warm inviting atmosphere."

Files: `looks/rumours-vintage/look-1.html` to `look-5.html`, plus `index.html`. Style sheets: `looks/rumours-vintage/styles.md`. Built 30 Dec 2026 as a from-zero rebuild (set 8). The old export under `exports/rumours-vintage/` is not touched. No critic, no export until Colin picks.

No reference research for Rumours existed before this set: `docs/references-index.md` listed the export with no recorded reference and there was no `references/rumours-vintage.md`. All five sources are new gallery references from onepagelove.com, none used on The Patch set, the six shops from last night (AM, J&J, Royal City, White Wall, Tortuga, York), or any earlier set. Facts are taken from the existing export `exports/rumours-vintage/index.html` (listing data), not from a fresh lookup.

## Look 1: Shop Front (photo-led)

- Source: The Black Truffle, https://onepagelove.com/the-black-truffle
- Screenshot: `docs/references/rv-black-truffle-onepagelove.jpg`
- What made it good: a black vertical rail holds the wordmark and menu, the facts sit under it, and the right side is one warm photo with a pale slab overlapping its lower edge carrying an italic welcome.
- Palette: rail #12110F, paper #F5F1E8, sign green #1E7B3F, muted #6C675D.
- Type: Newsreader 500 and Newsreader italic 400 for display, Figtree 400/600 for text. Square corners, no hairlines.
- Photo: rv-front (storefront, crop 20%, hero, 1100 wide max, shown at most 1116 on paper).
- Headline: "What goes around, comes around."

## Look 2: Counter Card (type-led first screen, one photo card)

- Source: Esooko, https://onepagelove.com/esooko
- Screenshot: `docs/references/rv-esooko-onepagelove.jpg`
- What made it good: a teal field, a short bold sentence-case statement set large and centred, two square buttons, then a row of square cards (photo card, deep teal card, white card).
- Palette: teal #0E7C7B, deep teal #0A4F4E, deeper teal #0B3B3A, white #F7F6F2 (call button, ink text), ink #0A2F2E, soft #D8F5F3. The first lilac button read purple on teal and was replaced with white.
- Type: Archivo 800 display, Archivo 400 text. Square corners, 2px outline only.
- Photo: rv-rack (rack, crop 20%, square card 370 wide at 1440, 4:5 on a phone; single 620 file at every size).
- Headline: "Party dresses, denim and the odd surprise."

## Look 3: Pattern Sheet (type-led, no photo)

- Source: Pursuit Yourself, https://onepagelove.com/pursuit-yourself
- Screenshot: `docs/references/rv-pursuit-yourself-onepagelove.jpg`
- What made it good: a dark ground, a 2px dashed box holding a heavy grotesque headline and a caps line, a square red button under the box, and a red band for the big quote.
- Palette: charcoal #232327, chalk #F3F1EB, poppy #E8452C, muted #A7A39A, ink text on poppy #1A1817.
- Type: Syne 700/800 display, Karla 400/700 text. Square corners, one 2px dashed box, no rules. Goods are spaced numbered rows.
- Photo: none. Type only.
- Headline: "A packed little vintage shop on Quebec Street."

## Look 4: Pine and apricot (split hero with the photo)

- Source: Antica Fenice Venezia, https://onepagelove.com/antica-fenice-venezia
- Screenshot: `docs/references/rv-antica-fenice-venezia-onepagelove.jpg`
- What made it good: a small outlined square monogram, spaced caps name, a centred serif headline and a centred paragraph. The shape is kept; the first mist, serif and brass palette read as the banned cream plus serif plus gold look, so it changed to deep pine green with apricot.
- Palette: pine #0F3B32, deep pine #0B2E27, light #F3F0E6, muted #A7C2B8, apricot #F2AE7E, pine text on apricot #0F3B32.
- Type: Prata 400 display, Public Sans 400/600 text. Square corners, 2px outline only.
- Photo: rv-rack (rack, crop 20%, right half of the hero, 605 wide at 1440 on the 620 file, 390 on a phone on the 440 file).
- Headline: "Party dresses, denim and the odd surprise."
- Goods: six items in two columns, each with a one-line description.

## Look 5: Wardrobe Board (type-led first screen with collage, one photo card)

- Source: Finery, https://onepagelove.com/finery
- Screenshot: `docs/references/rv-finery-onepagelove.jpg`
- What made it good: an off-white page, a friendly sans headline and grey paragraph on the left, two square buttons, and on the right a rose panel holding a photo card and colour cards.
- Palette: paper #F7F5F0, ink #1D1D1F, grey #626266, rose #EE9A8B, butter #F2D06B, blue #4E93D6, white #FFFFFF, ink text on blue. The first sky #A9C7E8 read periwinkle beside the butter and was changed to a clear blue.
- Type: Hanken Grotesk 500 display, 400 text, 700 labels. Square corners, 2px outline only.
- Photo: rv-front (storefront, crop 20%, card in the rose panel, 418 wide at 1440 on the 1100 file, 326 wide on a phone on the 480 file via picture source).
- Shape notes: the goods heading sits in the left hero column so no dead band is left under the hero text; the rose panel is max 450 wide with the hours, address and quote cards full width.
- Headline: "Hey Guelph, meet the racks."

## Photos

Only two owner photos exist in the repo (from the listing, inside the existing export): storefront 1260x980 and interior rack 760x1023. Both went through `tools/photo/photo.mjs` once, the same grade for the set, crop 20 percent around a focus point, webp quality 80. Output files in `looks/rumours-vintage/assets/img/`: rv-front-1100/760/480 (focus 50,42) and rv-rack-620/440 (focus 50,45).

- rv-front: hero on Look 1 (1100 at 1100 on desktop, 480 at 390 on a phone); card on Look 5 (1100 at 418 on desktop, 480 at 326 on a phone, 760 for wide panes).
- rv-rack: card on Look 2 (620 single file at 370 on desktop and 350 on a phone); right half of the hero on Look 4 (620 at 605 on desktop, 440 at 390 on a phone).
- Look 3 has no photo. No photo is the hero on two looks.

## Rules the set follows

- Five gallery sources (onepagelove.com), all new; none reused from The Patch set, the six shops from last night, or earlier sets.
- Owner photos only, never upscaled, real pixel size checked against the shown size, crop 20 percent, one grade for the set.
- Body 16px or more, taps 48px or more, square buttons (radius 0), no pills, no hairlines (2px rules only), no bento, no purple, no banned fonts (Inter, Roboto, Arial, DM Sans, Playfair, Fraunces, Cormorant, Instrument), no em dash, no emoji, ASCII only, no analytics, no captions under photos.
- No date or year on any page, no opening year claimed, no number other than the rating 4.9, the 28 reviews, the phone and the hours. No holiday hours.
- Every first screen at 390 and 1440 holds the name, the 4.9 rating and 28 reviews, the hours, and a tel Call button to (519) 837-3004. Checked 30 Dec 2026: no sideways scroll, no text under 16px, no tap under 48px, no console errors, no upscaled image, facts on the first screen on all five looks.
- First-screen check: all five kept, none cut. Fixed after the check: Look 3 phone spacing so the hours fit on the first screen, Look 3 mast and footer row class clash, Look 5 find-us grid class clash, Look 1 rail address line break, Look 2 and Look 5 sub-line measure.
- Second pass after Colin's live review (1440 and 390), 30 Dec 2026: Look 3 phone mast now stacks with the name on one line and the address on one line, and the goods rows use space and numbers with no rules; Look 4 recoloured to pine and apricot, photo fills the right half of the hero, goods got one-line descriptions; Look 5 blue block changed to #4E93D6, the goods heading moved into the left hero column so no band is left, and the desktop photo uses the 1100 file; Look 2 Call button is white not lavender, the photo card is square and the review card is tightened; Look 2 photo now uses the 620 file. Look 1 was not touched. Checked again at 390 and 1440: no sideways scroll, no console errors, no text under 16px, no tap under 48px, no upscaled image, facts on the first screen on all five.

## Needs from Colin

- More daylight photos of the shop: rack close-ups, the jewellery case, the card stand, the sign straight on. With only two photos, Look 2 and Look 4 share the rack photo and Look 1 and Look 5 share the storefront.
- Confirm the hours and phone are still right, and whether consignment details (what is taken, split) should be added. None are invented here.

## Changes, 30 Dec 2026 (review fixes)

- Look 1: display face now Raleway (italic 500, 700); sticky rail removed, one-column layout, facts (rating, hours, address, Call) in the top block once; photo rv-front removed (seat and table in the window, cut at the edge), type led.
- Look 2: photo rv-rack removed (side table, cut jacket), type led, two columns; "Get directions" solid ink button.
- Look 3: hero sheet solid ink block, no dashed outline.
- Look 4: "R" monogram solid apricot block; photo rv-rack removed, one centred column.
- Look 5: "Find us" solid butter button; photo rv-front removed from the board (same fault as look 1).

- Changes 30 Dec 2026 (second pass): Look 2 white card no longer repeats the 4.9 rating (the hero line keeps it, so the rating is on the first screen once). Look 2 and 4 rack photo crop retried at 30 percent from the edge: the side table and cut jacket remain, so both looks stay type led.
