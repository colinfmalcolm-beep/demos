# WALLFX: five looks (from zero), set 15

Locked before any page was written. Facts come from `exports/wallfx/` only. Photos come from `exports/wallfx/assets/img/` only.

## Facts (export only)

- Name: WALLFX. Tag: "Cabinet refinishing and interior painting". Owner: Jeff Donkers.
- Phone: (519) 501-2630 (tel:+15195012630). Call text: "Call Jeff: (519) 501-2630".
- Rating: 4.8 from 36 Google reviews. Listing: https://www.google.com/maps/place?q=place_id:ChIJpzXcSL_0K4gRi9x2zthUFT4
- Hours: Mon to Fri 8 am to 7 pm. Sat and Sun closed.
- Area: Kitchener and Waterloo. Kitchener, Ontario. No street address.
- Services: cabinet refinishing (doors and drawer fronts go to the workshop to be sprayed; the boxes stay in your kitchen, masked off behind a tent); doors and hardware (new cabinet doors built and fitted, soft-close hinges and new handles, colour and hardware advice at the quote); interior painting (kitchens and the rooms around them, ceilings, trim and feature walls).
- Process: 01 Call Jeff; 02 In-home quote; 03 Sprayed and masked; 04 Back together. One colour for the main cabinets and a different colour for the island is no problem.
- Lines from the export: "Same cabinets. New kitchen." / "We spray the cabinets you already have. The layout stays. The colour changes." / "From your kitchen, to the workshop, and back." / "What customers say after the doors go back on." / "Call Jeff." / "Call to book a visit. Jeff will look at your cabinets, talk through colours, doors and hardware, and leave you with a price."
- Reviews (verbatim): James Christy: "Jeff was careful to mask everything and build a mask tent around the kitchen. He took away the doors and drawer fronts and painted these in his workshop." Jim Loepp Thiessen: "We had new cabinet doors installed, which Jeff did, and they looked fantastic. It was way cheaper than getting all new cupboards installed." Jessica Lauren: "Jeff recently painted our kitchen cabinets & we love the result."
- NOT in the repo: no email, no prices, no years in business, no warranty, no insurance claim, no free-quote claim, no street address, no Guelph. Nothing of that is shown or invented.
- Not published to exports/; no critic panel run.

## Photos (export assets only, crop 25 percent of area, one grade strength 1, webp q80, never upscaled, each used once)

| Stem | Source | Crop px | Web widths | Used in | Shows |
| --- | --- | --- | --- | --- | --- |
| wf-hero | hero-kitchen.jpg (1655x1800) | 1433x1559, focus 50,42 | 1000, 760, 480 | Look 3 | A Kitchener kitchen with white sprayed cabinets, a grey island and new handles |
| wf-white | kitchen-white.jpg (1300x746) | 1126x646, focus 50,50 | 760, 480 | Look 4 | A white corner cabinet sprayed by WALLFX with new black handles |

Not used: kitchen-green.jpg. The first pass used it as a band on Look 2, but the export frame is a sink close-up with a sponge, a tablet wrapper, two soap bottles and a green bottle at the edge; a crop that keeps the sink keeps the clutter. Dropped on Colin's live review (30 Dec 2026) and the files are removed. Looks 1, 2 and 5 are type-led.

## References (all onepagelove.com, all new to the repo)

1. Screen Studio, https://onepagelove.com/screenstudio
2. Everline Studio, https://onepagelove.com/everline-studio
3. P. Studio, https://onepagelove.com/p-studio
4. Archiechie, https://onepagelove.com/architechie
5. Arc for Windows, https://onepagelove.com/arc-for-windows

## Locked per look

| Look | Name | Ground | Ink / text | Accent | Display face | Body face | Shape | Headline (h1) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Teal Poster | #0E4A50 deep teal | #F4EFE4 | coral #E2542C | Bebas Neue 400, caps | Public Sans 400/600 | centred poster: kick, centred caps headline, sub, coral Call, hours; 2x2 steps, 3 service blocks, 3 reviews, coral call band | Same cabinets. New kitchen. |
| 2 | Wide Blush | #F2CCC3 blush | #1A1310 | forest #1F4038 | Passion One 900, caps | Archivo 400/600 | giant caps headline left, small paragraph block and Call under it, facts strip, services, steps, reviews; no photo | We spray the cabinets you already have. |
| 3 | Cobalt Slab | #1B4A9B cobalt | #F5F1E8 | pale pink #F3B5AE | Familjen Grotesk 700 | Onest 400/600 | headline set on a tilted pink slab, Call, hours; then 4 steps left with the portrait kitchen photo filling the right column | The layout stays. The colour changes. |
| 4 | Mint Typewriter | #DCE8DF pale mint | #14201B | brick #B23A22 | Space Mono 700 | IBM Plex Sans 400/600 | mono editorial: outline-style spaced wordmark, copy left, white cabinet photo filling the right column, ruled steps, ruled services, ink call band | From your kitchen, to the workshop, and back. |
| 5 | Flat Charcoal | #141518 charcoal | #F5F3EE | butter #F2C14E | Titan One 400, caps | Public Sans 400/600 | flat field, chunky centred caps headline, butter Call, hours; 2x2 steps, 3 services, 3 reviews, butter call band | Doors off. Sprayed. Back on. |

## Fix pass, 30 Dec 2026, after Colin's live review (Looks 1, 3 and 5 untouched)

- Look 2: the green kitchen photo is dropped (sink close-up with clutter), and the look is carried on type alone. Hero padding adjusted so the facts strip follows the copy.
- Look 4: in Space Mono the full stop sits in its own full-width cell, so it read as a gap ("back ."). Every full stop in a Space Mono heading on Look 4 (h1, the two h2s with stops, and the call-band heading) is wrapped in a span with `margin-left:-.2em`, so the stop sits tight to the last word at both widths.
- Look 2 facts strip: the first and last cells repeated the 4.8 rating and the Mon to Fri hours already shown in the header and hero, so they now carry different export facts: "In-home quote" (colours, handles and hinge advice at the quote) and "Interior painting too" (kitchens, ceilings, trim and feature walls). The two middle cells stay: new doors, hinges and handles; one colour or two.

## Rules for this set

- Side gutters on every width: all copy and photos sit inside a wrap of min(1160px, 100% - 40px). No full-bleed text.
- No hairlines: every rule is a 4px solid line or a solid colour block. No 1px or 2px borders anywhere. No rounded corners, no pill buttons, square buttons only.
- No cream, ivory, beige or sand ground (the export's sand #E5D6C3 is not used). No serif display. No purple, no dark plus neon, no yellow ground, no bento, no icon rows, no star glyphs, no fake chrome, no logos, no headline sliced by a rule or photo.
- No decorative band above the shop name: the name is the first text in the header row on every look, and no hero photo or colour block sits above the header.
- No dead column at 1440: every two-column block is top-aligned and both columns carry real content to the same depth; any photo beside copy fills the column height (object-fit cover) and never leaves empty space.
- Photos are never upscaled: srcset widths and sizes match the rendered width.
- Body 17px. No text under 16px. Taps 48px or more.
- Display faces new to the repo: Bebas Neue, Passion One, Familjen Grotesk, Space Mono, Titan One. Export faces (Montserrat, Host Grotesk) are not used. Body faces Public Sans, Archivo, Onest, IBM Plex Sans are reused from earlier in-repo sets, not from the export.

## Review fixes, 30 Dec 2026

- Look 3: kitchen photo wf-hero removed (kettle, paper-towel roll, phone, box on the counter); steps now one column (max-width 820px). Contact heading changed to "Book a visit with Jeff." so it is not step 01's "Call Jeff".
- Look 5: contact heading changed to "Book a visit with Jeff." (step 01 keeps "Call Jeff").
- Image files wf-hero-* deleted; no look uses them.

- Change 30 Dec 2026 (second pass): Look 3 kitchen photo crop retried at 30 percent from the counter edge (wf-try): the kettle, paper-towel roll and phone remain in frame, so the look stays type led.

- Change 30 Dec 2026 (one-edge crop pass): no unused export photo left. Look 3 photo is back as a band cut off the bottom of hero-kitchen (full width 1655 x 658, keeps the top 36.5 percent: white spray-painted cabinets, gold handles, stainless hood; the counter clutter is out). Shown as a wrap-width band under the hero (wf-band-{1100,760,480}.webp).
