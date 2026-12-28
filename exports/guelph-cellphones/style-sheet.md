# Look 1 style sheet: sticker blocks on sage

Reference: URBAK, https://urbak.ch/ (Geneva phone repair, refurbished phone and buyback shop; Awwwards nominee).
Reference study: `research/looks/refs/urbak-1440.png` (laptop) and `urbak-390.png` (phone).

## What I copy from URBAK
- Deep forest-green bar across the top with the wordmark and nav.
- Tall condensed display type (Anton) set as short uppercase lines, each line inside its own slightly tilted forest-green block with white text. This sticker-block headline is the hero signature.
- Big hero object on the right with a sparkle dot cluster at its corner, and a flat colour block behind it for depth (no shadow).
- Lime accent repeated down the page: Call buttons, a lime fix card, a tilted lime price sticker in the forest band.
- Rounded cards in rows and generous space between sections.

## What I change to obey the hard rules
- Reference buttons are pills; I use 12px rounded rectangles (radius 12px, height 56px).
- Ground is pale sage `#e7efe9`, not the reference warm off-white and not the old Guelph page cream.
- Sparkle dots are one small inline SVG attached to the top-left corner of the hero photo, not a background image or a CSS gradient.
- No product cutout images exist, so the sign photo fills the right hero column, cropped slightly to focus on the sign.
- No countdown timer or prices. The hours and street address sit together in a ticket-style box, and the forest band says to call for a price.

## Palette
- Forest ink: `#0d3b2b` (header, sticker blocks, card borders, band, footer, headings)
- Sage ground: `#e7efe9` (hero and alternating sections, card ground)
- White: `#ffffff` (sections, hours box, text on forest)
- Lime accent: `#a6e35a` (Call buttons, backdrop block, fix card 2, price sticker, brand second line)
- Muted text on light: `#3f5a50`
- Muted text on forest: `#cfe0d6`
- Rule line: `#cbdcd1`

## Type
- Display: Anton 400, uppercase, letter spacing 0, line-height 1.06.
  - Hero sticker blocks: 38px phone, 52px at 640px, 62px at 1024px, 72px at 1280px.
  - Section H2: 32px phone, 44px at 768px, 52px at 1024px.
  - Price sticker: 34px to 54px. Footer title: 34px to 60px.
- Body: Barlow 400/500/600, 16px (17px at 1024px), line-height 1.25.
- Lead paragraph: 18px at 1024px, line-height 1.25.
- H3: Barlow 600 21px, line-height 1.25.
- Small label only: Barlow 600 13px in hours rows, sentence case, normal spacing, class `label`.
- Header brand: Anton 19px phone, 22px at 560px, 24px at 960px; second line "& Electronics" Barlow 600 16px lime.
- Header Call button text 16px at all widths, min-height 52px.
- Rating line 16px (17px at 1024px).

## Spacing rhythm
- Wrap: max 1272px, side padding 20px phone / 36px tablet and up.
- Sections: 48px vertical phone, 72px tablet and up; band 44px to 60px.
- Hero: padding-top 10px phone, 24px tablet and up. Grid areas: phone copy, actions, visual; desktop copy and actions left, visual right across both rows.
- Card padding: 22px phone, 26px tablet and up. Grid gaps: 14px phone, 20 to 24px tablet and up.
- Sticker block padding: 0.1em top, 0.3em sides, 0.08em bottom; gap 10px phone, 16px tablet and up.

## Corner shape
- Cards 18px, photo corners 20 to 22px, hero backdrop 26px, sticker blocks and buttons 12 to 14px. Nothing pill-shaped.

## Photo treatment
- Each photo once, plain rounded rectangle, no frame. One colour grade for all three: `filter: saturate(0.88) contrast(1.06)`.
- Sign: fills the hero right column, max 600px, cropped to 3:2 from the top so the frame ends at the LED banner and the lower window posters leave the frame. Counter: 4:3 phone, and 4:3 at max 1040px desktop centred under the section header, cropped from the left to show the accessory wall, glass counters and right-side tripod without the cut chair or price posters. Chairs: max 600px in Visit. Never wider than the natural file width (1200, 1600, 1100).
- Phone action pair: full-width lime Call button, then Get directions as a centred underlined text link at 52px height. From 560px both are outline/lime buttons in a row.

## Headline line
"Cracked screen? Bring it in." as two tilted forest sticker blocks over the trade line "Phone, tablet and laptop repair in store, plus new and used devices, trade-ins, cases and accessories."
