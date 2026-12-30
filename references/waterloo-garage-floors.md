# Waterloo Garage Floors

Business slug: `waterloo-garage-floors` (shipped export: `exports/waterloo-garage-floors/`; look set: `looks/waterloo-garage-floors/`). Backfilled 30 Dec 2026 from `exports/waterloo-garage-floors/STYLE.md` and `README.md`. The old look screenshots carried no reference comment; the new five-look set (30 Dec 2026, set 9) names five references below.

## Look 1: The shipped page (Forge reference, polished toward Complete Elite Flooring)

- Business: Waterloo Garage Floors (garage floor coatings, Kitchener, Ontario)
- Reference URL: https://www.forgegs.com/ (Forge). Owner's favourite reference: Complete Elite Flooring (Google listing, no site URL recorded).
- What made it good: one big real daylight photo, huge calm sentence-case type, a cream ground and one warm orange action. It looks like the work is real and the owner is easy to call.
- Style sheet: cream ground `#F2EFE9`, alt panel `#FAF8F4`, ink `#151515`, muted `#57534C`, burnt orange accent `#B4460D` (deep `#963909`, light `#FFB183`). Gabarito variable for display, Figtree variable for body. Rounded photo hero panel, quiet facts row, 2x2 numbered service list, before and after pair, reviews with stars and Google link, ink call band with the phone and an orange Call button, ink footer. Phone (226) 581-8785 in every call link. Owner photos only, one grade, used once.


## Set 9 (from-zero rebuild, 30 Dec 2026): five looks

Files: `looks/waterloo-garage-floors/look-1.html` to `look-5.html`, plus `index.html`. Style sheets: `looks/waterloo-garage-floors/styles.md`. Built 30 Dec 2026 as a from-zero rebuild (set 9). The export under `exports/waterloo-garage-floors/` is not touched. No critic, no export until Colin picks.

Facts, from the export index, README and STYLE only: Waterloo Garage Floors, 123 Winifred St, Kitchener, ON N2P 2M6, (226) 581-8785, 5.0 from 21 Google reviews, open 9 to 5 every day (holiday hours may differ), Tariq the owner. Services: garage floors, garage walls, inside stairs and landings, front porches, in flake. Links: Google listing and Facebook page. No price, no warranty and no extra service appear, because none is written in the export.

Photos, from the owner's four Google photos in the export: wgf-garage (hero-garage, crop 20%, focus 50,55) on Look 2; wgf-stairs (stairs-before-after, crop 20%, focus 50,50) on Look 4; wgf-pair (garage-before-after, crop 22%, focus 50,50) on Look 5. The porch pair is not used. All three went through `tools/photo/photo.mjs` once with the same grade, webp quality 80, never upscaled.

### Look 1: Work order (type-led, no photo)

- Source: No Limit, https://onepagelove.com/no-limit
- Screenshot: `docs/references/wgf-no-limit-onepagelove.jpg`
- What made it good: a typed document in monospace caps, line numbers down the left margin, and one black bar as the announcement.
- Palette: paper #F5F4EF, ink #121212, muted #6B6A65, number grey #9B9A94, bar #121212 with paper text.
- Type: Space Mono 700 display, IBM Plex Mono 400/600 text. Square corners, no rules.
- Headline: "Garage floors that still look new."

### Look 2: Flake band (photo-led, garage photo)

- Source: Northlandscapes, https://onepagelove.com/northlandscapes
- Screenshot: `docs/references/wgf-northlandscapes-onepagelove.jpg`
- What made it good: one big full-bleed photo, a spaced-caps wordmark at the top, and one outlined box button lower down over the photo.
- Palette: ground #111315, band #0B0C0E, text #F4F3EF, muted #A9A69E, signal yellow #FFD400.
- Type: Barlow Condensed 600 caps display, Barlow 400/600 text. Square corners, 2px outline only.
- Photo: wgf-garage (1280 file at 1280 wide on desktop, 480 at 390 on a phone).
- Headline: "One flake finish, four places in the house."

### Look 3: Flake card (type-led, speckle ground, no photo)

- Source: Concrete Calculator, https://onepagelove.com/concrete-calculator
- Screenshot: `docs/references/wgf-concrete-calculator-onepagelove.jpg`
- What made it good: a speckled terrazzo ground with one white card on top, a tab row, labelled rows and a bright orange action.
- Palette: speckle ground #E9E7E2 with flecks #1B1B1B, #C63F12, #F4B942, #2E8B8B (drawn in CSS), card #FFFFFF, ink #1B1B1B, muted #565450, orange #C63F12, yellow #F4B942, teal #2E8B8B.
- Fix pass after Colin's live review, 30 Dec 2026: the four tab-like boxes above the card did nothing, so they are now one plain text label line with no button styling. The speckle ran through the headline and the body text, so a cleared field of plain ground colour (#E9E7E2) now sits behind the mast and the hero type; the speckle is kept around the cards below. Checked at 1440 and 390.
- Look 1, 2, 4 and 5 were not touched in this pass.
- Type: Rubik 600 display and labels, Rubik 400 text. Square corners, 2px outlines only.
- Photo: none. Type only.
- Headline: "Floors, walls, stairs and porches, coated in flake."

### Look 4: Studio frame (photo-led, stairs before and after pair)

- Source: The Workshop 2023, https://onepagelove.com/the-workshop-2023
- Screenshot: `docs/references/wgf-the-workshop-onepagelove.jpg`
- What made it good: a pale quiet page, small wordmark and short paragraph top-left, one big centred photo in a lot of air.
- Palette: ground #EFEFEC, paper #FFFFFF, ink #161616, muted #6B6B67, deep green #1E5A46.
- Type: Schibsted Grotesk 500 display, 400 text, 700 wordmark. Square corners, no rules.
- Photo: wgf-stairs (760 file at 760 wide on desktop, 480 at 390 on a phone). Before tag top-left, After tag at 45%.
- Headline: "Before, then after."

### Look 5: High-vis (type-led first screen, garage before and after band)

- Source: XFit Workshop, https://onepagelove.com/xfit-workshop
- Screenshot: `docs/references/wgf-xfit-workshop-onepagelove.jpg`
- What made it good: a dark ground, a huge white condensed headline with a white highlight strip behind the key words, a red block button and an outlined ghost button beside it.
- Palette: ground #101216, panel #191B20, white #F7F7F4, muted #A8A9AE, red #CC2F12, ink on the white strip #101216.
- Type: Oswald 700 caps display, Archivo 400/600 text. Square corners, 2px outline only.
- Photo: wgf-pair (1100 file at 1100 wide on desktop, 480 at 390 on a phone). Before tag top-left, After tag at 50%.
- Headline: "Still going strong four years on."

### Checks (done 30 Dec 2026, 390 and 1440)

- All five: no sideways scroll, no console errors, no text under 16px, no tap under 48px, no upscaled image, facts on the first screen (name, 5.0 from 21 Google reviews, 9 to 5, tel Call button).
- Images: Look 2 1280 of 1280 at 1440 and 480 at 390; Look 4 760 of 760 at 1440 and 480 at 390; Look 5 1100 of 1100 at 1440 and 480 at 390.
- First-screen check (art director and shop owner at 390 and 1440): all five kept. Fixed after the check: Look 2 shade overlay was missing and the text sat on the bright floor, so the text moved to the darkened foot of the photo and the base line was removed; Look 1 brand link raised to a 48px tap and the gap under the headline tightened; Look 3 and Look 5 phone mast stacked so the name and town each sit on one line, Look 3 brand link raised to 48px, Look 3 flecks softened and spaced out; Look 1 headline spacing.
- Static: ASCII only, no banned font, no em dash, no emoji, no date on any page, radius 0, no hairlines, no price or warranty invented.

### Needs from Colin

- Only four owner photos exist (one daylight floor photo and three before/after pairs); the porch pair is not used. More daylight photos (walls, porch finish, stairs close-up, Tariq on site) would let each look have its own hero.
- Confirm the phone, hours and address are still right. No price or warranty is written in the export, so none is shown; send the wording if it should appear.

## Review fixes, 30 Dec 2026

- Look 2: garage photo removed (towel, hose, bicycles, bins, boxes); type-led centred hero; Call button solid yellow.
- Look 4: headline now "Garage floors, done in flake." (was "Before, then after.").
- Look 5: headline now "Garage floors that still look new." (was "Still going strong four years on."); "See the work" button solid.

- Change 30 Dec 2026 (second pass): Look 2 garage photo crop retried at 30 percent from the top edge (wgf-try): the hose, tools, shelving and towel remain in frame, so the look stays type led.

- Change 30 Dec 2026 (one-edge crop pass): no clean unused export photo (porch-before-after has a cup, a can and a bucket). Look 2 photo is back from hero-garage.jpg, cut as a band off the top (top 575px removed: bikes, tools, shelving, hose and towel out; 1440 x 384 kept: the finished grey flake floor only). Shown as a wrap-width band under the hero (wgf-floor-{1100,760,480}.webp).

- Change 30 Dec 2026 (review): Look 2 floor band dropped; the thin grey strip read as a sample chip, not a floor. Look 2 is the type-led centred hero again with no photo; the wgf-floor-* files are deleted.
