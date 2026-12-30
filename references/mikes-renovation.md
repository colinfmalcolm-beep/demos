# Mike's Renovation

Business slug: `mikes-renovation` (shipped export: `exports/mikes-renovation/`). Backfilled 30 Dec 2026 from `exports/mikes-renovation/README.md` and `exports/mikes-renovation/docs/STYLE.md`.

## Look 1: The shipped page (Geist Light on ink and stone)

- Business: Mike's Renovation (renovations, carpentry, decks, fences, pergolas)
- Reference URL: https://constructionsbylucas.com.au/ (Constructions by Lucas, a Melbourne carpenter doing decking, fencing, pergolas and renovations)
- What made it good: it opens on one full-bleed photo of real work with a very large, very light geometric sans over it; the page switches between near-black and light grey full bands with square corners, no cards and no shadows; the only small marks are uppercase mono micro-labels and wide service rows, so the photos and the display type carry the page.
- Style sheet: ink `#121512` and stone white `#EFEEE9` grounds as full bands; one cedar-orange `#E3541B` action colour, used only on the call button, the rating stars and 4px marks; Geist Light 300 for display (tight tracking) and Geist for body, Geist Mono for micro-labels; square corners; 2px rules, never 1px hairlines; no shadows.

## Set 10 (from-zero rebuild, 30 Dec 2026)

New files in `looks/mikes-renovation/` (look-1 to look-5, index, styles.md, assets). The export in `exports/mikes-renovation/` is not edited. Facts only from the export page, README, STYLE and the block above. References are five new onepagelove.com looks, none used on any earlier set:

- Look 1: Crafters, https://onepagelove.com/crafters. Split cover (photo left, paper panel right), Red Hat Display 700 and Jost (display face changed 30 Dec 2026 from Bodoni Moda 700: serif on a warm ground), paper #EFEDE6, ink #131313, pine #17402F. Headline "Built by Mike." Photo: mr-privacy (work-cedar-deck.jpg).
- Look 2: Craftsman Ave, https://onepagelove.com/craftsman-ave. Yellow #F2CE00 page, Courier Prime and Work Sans, boxed wordmark, centred headline, photo band with a paper caption strip. Headline "More than 25 years on the tools." Photo: mr-winter (work-winter-deck.jpg).
- Look 3: Focal Point Homes, https://onepagelove.com/focal-point-homes. Ink #101413 page, chalk #F5F4EF, muted olive #56633A accent (lit olive #A3B06E for small labels on ink), Public Sans. Centred pergola photo with the chalk caps headline and blue Call on a dark foot at desktop, text above the photo on a phone. Headline "Decks, fences, and the rooms inside." Photo: mr-pergola (hero-pergola.jpg).
- Look 4: Right of Way Contracting, https://onepagelove.com/right-of-way-contracting-corp. Navy #16283A, amber #E3A72F, white #F4F4F2, Alfa Slab One and Karla. Framed valley photo with a solid amber offset block. Headline "You deal with Mike." Photo: mr-valley (work-deck-railing.jpg).
- Look 5: Your Cabinet (Neenah Paper), https://onepagelove.com/your-cabinet. Orange #E8541C, ink #16110E, paper #FFFDF6, Changa One and Manrope (display face changed 30 Dec 2026 from Bevan: slab serif on a warm ground). Paper note card with the cedar landing photo and a solid ink offset block. Headline "Call Mike." Photo: mr-steps (work-cedar-steps.jpg).

Photos: five of the six export photos, processed with `tools/photo/photo.mjs`, crop 20 percent, webp q80, grade strength 1 for the whole set, never upscaled, each used once. `services-pergola.jpg` is not used. Previews: `docs/references/mr-*-onepagelove.jpg`.

Checks (local and live, 1440 and 390, all five): no sideways scroll, no console errors, no text under 16px, no tap under 48px, no upscaled photo, square buttons, no script, no 1px rules. Phone first screen: name, 5.0 from 7 Google reviews, hours (Mon to Fri 7 a.m. to 9 p.m.) and the tel Call button. Live URLs: https://colinfmalcolm-beep.github.io/demos/looks/mikes-renovation/look-1.html to look-5.html.

Needs from Colin: nothing new. The open questions for Mike are in the export README section 5 (hours, years, photos for a fence and a finished basement, price and warranty wording). No price or warranty is shown because the export states none.

Fix pass after Colin's live review, 30 Dec 2026: Look 5 hides its header Call button on a phone so one Call button sits on the first screen. Look 3 dropped the blue accent (dark plus neon is on the banned list) for muted olive, and the small square before the veteran line is gone; the line is plain text. All five pages and the index carry an inline SVG favicon so no page logs a 404. Looks 1, 2 and 4 are otherwise untouched.
