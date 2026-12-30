# WALLFX: from-zero five-look set (set 15)

Rebuild from zero in `looks/wallfx/`, 30 Dec 2026. The export in `exports/wallfx/` stays as it is; its facts were read, its look (sand #E5D6C3, forest and pine grounds, Montserrat and Host Grotesk, signal red) was not carried over.

## Facts locked before code

Source: `exports/wallfx/index.html` only.

- Name: WALLFX. Tag: "Cabinet refinishing and interior painting". Owner: Jeff Donkers.
- Phone: (519) 501-2630, tel:+15195012630. Call text: "Call Jeff: (519) 501-2630".
- Rating: 4.8 from 36 Google reviews. Listing: https://www.google.com/maps/place?q=place_id:ChIJpzXcSL_0K4gRi9x2zthUFT4
- Hours: Mon to Fri 8 am to 7 pm. Sat and Sun closed.
- Area: Kitchener and Waterloo. Kitchener, Ontario. No street address.
- Services: cabinet refinishing (doors and drawer fronts go to the workshop to be sprayed; the boxes stay in your kitchen, masked off behind a tent); doors and hardware (new cabinet doors built and fitted, soft-close hinges and new handles, colour and hardware advice at the quote); interior painting (kitchens and the rooms around them, ceilings, trim and feature walls).
- Process: 01 Call Jeff; 02 In-home quote; 03 Sprayed and masked; 04 Back together. One colour for the main cabinets and a different colour for the island is no problem.
- Lines from the export: "Same cabinets. New kitchen." "We spray the cabinets you already have." "The layout stays. The colour changes." "From your kitchen, to the workshop, and back." "What customers say after the doors go back on." "Call Jeff." "Call to book a visit. Jeff will look at your cabinets, talk through colours, doors and hardware, and leave you with a price."
- Reviews (verbatim): James Christy, Jim Loepp Thiessen, Jessica Lauren (full quotes on every look).
- NOT in the repo: no email, no prices, no years in business, no warranty, no insurance claim, no free-quote claim, no street address, no Guelph. Nothing of that is shown or invented.
- Not published to exports/; no critic panel run.

## Photos (export assets only, crop 25 percent of area, grade strength 1, webp q80, never upscaled, each used once)

| Stem | Source | Crop px | Web widths | Look | Shows |
|---|---|---|---|---|---|
| wf-hero | hero-kitchen.jpg (1655x1800) | 1433x1559, focus 50,42 | 1000, 760, 480 | 3 | A Kitchener kitchen with white sprayed cabinets, a grey island and new handles |
| wf-white | kitchen-white.jpg (1300x746) | 1126x646, focus 50,50 | 760, 480 | 4 | A white corner cabinet sprayed by WALLFX with new black handles |

Not used: kitchen-green.jpg. It was on Look 2 in the first pass; the export frame is a sink close-up with a sponge, a tablet wrapper, two soap bottles and a green bottle at the edge, and a crop that keeps the sink keeps the clutter. Dropped on Colin's live review (30 Dec 2026); looks 1, 2 and 5 are type-led.

## References (all onepagelove.com, all new to the repo)

1. Screen Studio, https://onepagelove.com/screenstudio
2. Everline Studio, https://onepagelove.com/everline-studio
3. P. Studio, https://onepagelove.com/p-studio
4. Archiechie, https://onepagelove.com/architechie
5. Arc for Windows, https://onepagelove.com/arc-for-windows

Screenshots: `docs/references/wf-screenstudio-onepagelove.jpg`, `wf-everline-studio-onepagelove.jpg`, `wf-p-studio-onepagelove.jpg`, `wf-architechie-onepagelove.jpg`, `wf-arc-for-windows-onepagelove.jpg`.

## The five looks

| Look | Name | Ref | Ground | Display face | Shape |
|---|---|---|---|---|---|
| 1 | Teal Poster | Screen Studio | deep teal #0E4A50 | Bebas Neue 400 caps | centred poster, coral Call, 2x2 steps, three service blocks, no photo |
| 2 | Wide Blush | Everline Studio | blush #F2CCC3 | Passion One 900 caps | giant caps headline left, small copy block and forest Call under it, facts strip (in-home quote; new doors, hinges and handles; one colour or two; interior painting too), services, steps, reviews; no photo |
| 3 | Cobalt Slab | P. Studio | cobalt #1B4A9B | Familjen Grotesk 700 | headline on a tilted pink slab left, copy and Call right, four steps beside the portrait kitchen photo |
| 4 | Mint Typewriter | Archiechie | pale mint #DCE8DF | Space Mono 700 | mono editorial, copy left, white corner cabinet photo filling the right column, ruled steps |
| 5 | Flat Charcoal | Arc for Windows | charcoal #141518 | Titan One 400 caps | flat field, chunky centred caps headline, butter Call, no photo |

Headlines: 1 "Same cabinets. New kitchen." 2 "We spray the cabinets you already have." 3 "The layout stays. The colour changes." 4 "From your kitchen, to the workshop, and back." 5 "Doors off. Sprayed. Back on."

Style sheets and locked palettes: `looks/wallfx/styles.md`. Checked live at 1440 and 390: zero console errors, no sideways scroll, no text under 16px, no tap under 48px, no upscaled photo, phone first screen has the name, 4.8 from 36 Google reviews, the headline, one Call button with the number and the hours line.

## Review fixes, 30 Dec 2026

- Look 3: kitchen photo removed (kettle, paper-towel roll, phone, box on the counter); type-led steps in one column. Contact heading now "Book a visit with Jeff."
- Look 5: contact heading now "Book a visit with Jeff." (step 01 keeps "Call Jeff").

- Change 30 Dec 2026 (second pass): Look 3 kitchen photo crop retried at 30 percent from the counter edge (wf-try): the kettle, paper-towel roll and phone remain in frame, so the look stays type led.

- Change 30 Dec 2026 (one-edge crop pass): no unused export photo left. Look 3 photo is back as a band cut off the bottom of hero-kitchen (full width 1655 x 658, keeps the top 36.5 percent: white spray-painted cabinets, gold handles, stainless hood; the counter clutter is out). Shown as a wrap-width band under the hero (wf-band-{1100,760,480}.webp).
