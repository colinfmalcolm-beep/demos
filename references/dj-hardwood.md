# D&J Hardwood

Business slug: `dj-hardwood` (shipped export: `exports/dj-hardwood/`). No README in the export. Facts traced from the export page, the old look screenshots in `looks/dj-hardwood/` and tracker lead cs-049.

## Look 1: The shipped export page (Zilla Slab on stone and rust)

- Business: D&J Hardwood (hardwood, vinyl and stairs, Brampton and the GTA). Owner: Jim Casimiro.
- Reference URL: not recorded in the repo. `docs/references-index.md` notes it as an export with no recorded reference.
- What made it good: full-bleed floor photo with a large slab headline at the foot, one rust Call button, quiet facts row, two-column lists, a dark work band, three reviews, a dark call block.
- Style sheet: stone #f2eee5, ink #1f1a15, rust #9c3f1d, Zilla Slab and Archivo, square corners, 2px rules. No address or hours on the page.

## Set 11 (from-zero rebuild, 30 Dec 2026)

New files in `looks/dj-hardwood/` (look-1 to look-5, index, styles.md, assets). The old look screenshots and the export stay. Facts only from the export page, the old set screenshots and tracker lead cs-049. References are five new onepagelove.com looks, none used on any earlier set:

- Look 1: Beechhouse, https://onepagelove.com/beechhouse. Paper #FAF8F4, oak block #EADFCB, ink #15130E, green #2F5D3A, Hanken Grotesk 800/600/400. Split hero: copy left with the headline running past the column edge, bordered-floor photo at the foot of the oak block right. Headline "Hardwood floors, laid by Jim." Photo: dj-border (border.jpg).
- Look 2: Kirk House, https://onepagelove.com/kirk-house. Walnut #1E1610, chalk #F7F2E9, copper #C98A4B, Raleway 500/600/700 and Manrope (display face changed 30 Dec 2026 from Prata: serif on a warm dark ground). Full-bleed oak floor photo (1440 file at 1440) with the sans headline centred over a walnut gradient; phone puts the text above the photo. Headline "Hardwood, vinyl and stairs for Brampton homes." Photo: dj-hero (hero.jpg).
- Look 3: Interiors in Time, https://onepagelove.com/interiors-in-time. Paper #F4F2ED, ink #191512, red #B0241C, Anton and Source Sans 3. Type-led, no photo: centred two-line caps headline, "SAMPLES" in red. Headline "Samples come to you."
- Look 4: Builders Table, https://onepagelove.com/builders-table. Espresso #1D1915, cream #F2EDE3, warm grey #A89D8C, sage #B7C2A2, Figtree. Caps sans 800 line 1 over Figtree 600 line 2 (line 2 changed 30 Dec 2026 from Libre Caslon Text: serif on a warm dark ground), staircase photo in a 2px frame with a label tab. Headline "Floors and stairs, fitted by Jim." Photo: dj-stairs (stairs.jpg).
- Look 5: Hastings Architecture, https://onepagelove.com/hastings-architecture. Paper #FBFAF8, ink #141414, walnut #6E4A2E, Tenor Sans and Figtree. Type-led, no photo: giant wide-tracked wordmark "D&J HARDWOOD" over the headline. Headline "More than 20 years laying floors."

Photos: three export photos, processed with `tools/photo/photo.mjs`, crop 20 percent, webp q80, grade strength 1 for the whole set, never upscaled, each used once. Looks 3 and 5 are type-led. Previews: `docs/references/dj-*-onepagelove.jpg`.

Not in the repo, so not on the pages: address, hours, email, website, Google listing link, price, warranty. There is no README for `exports/dj-hardwood/`. The pages carry no address, no hours and no Google link; the first-screen check has no hours line for that reason.

Checks (local and live, 1440 and 390, all five): no sideways scroll, no console errors, no text under 16px, no tap under 48px, no upscaled photo, square buttons, no script, no 1px rules, inline SVG favicon. Phone first screen: name, 5.0 from 52 Google reviews, the headline and exactly one Call button. Live URLs: https://colinfmalcolm-beep.github.io/demos/looks/dj-hardwood/look-1.html to look-5.html.

Fix pass after Colin's live review, 30 Dec 2026: Look 4 lost the caption tag on the staircase photo. Look 1 at desktop: the bordered-floor photo now fills the full height of the hero column and the left copy is rebalanced so the Call button sits under the sub line; at 1240px and below the photo sits under the copy at its natural ratio. Look 5: the body line now reads "Jim owns D&J Hardwood. He brings the samples to your home, quotes the job and lays it with his crew." so it does not repeat the headline. Looks 2 and 3 untouched. Address and hours still not sent, still off the pages.
