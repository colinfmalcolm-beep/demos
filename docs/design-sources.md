# Design sources

> Superseded 31 Dec 2026 by `docs/system/03-reference-library.md` (categorised references, verified gallery sources, 3-reference minimum) and `docs/system/02-design-directions.md`. Read `docs/system/README.md` first. This file is kept as history; the gallery URLs and the live sites already in `docs/references-index.md` remain valid.

Where a look's design may come from, and the rules that go with it. This is the list the repo and this chat already use. Every look names its source in the HTML comment at the top of the page, in the set's `styles.md`, and in `docs/references-index.md`.

## Galleries

A look can copy the shape and feel of a site from these galleries. Open the live site, take a 1440px screenshot, and write down the URL and one line on what makes it good.

- https://onepagelove.com
- https://godly.website
- https://www.awwwards.com/websites
- https://refero.design

Studios and brands already used as gallery-level references in the repo (open the live site):

- SolidNature, https://solidnature.com/ (set: STEPX Epoxy, look 1)
- Impero, https://www.weareimpero.com/ (STEPX Epoxy, look 2)
- Pentagram, https://www.pentagram.com/ (STEPX Epoxy, look 3)
- teenage engineering, https://teenage.engineering/ (STEPX Epoxy, look 4)
- COLLINS, https://www.wearecollins.com/ (STEPX Epoxy, look 5)

## Trade sources

- The Google Business Profile listing: photos, services, reviews, hours and rating. Every fact and every photo on a page comes from here, and only here.
- The top three companies in the same trade (same service, same region). Look at their sites for what the trade sells, what words it uses and what a customer expects to see. Do not copy their copy or their photos.
- Trade cues: colours and words the trade owns, such as site-marker yellow on an epoxy floor, a safety stripe, a tile grid or a lumber grade stamp. Use them as material, not as decoration.

## Open templates

- MotionSites web builder examples in `skills/motionsites/` (MIT for the builder; the `examples` and `media` folders carry their own terms, read `skills/motionsites/LICENSE`). Each example is one shape: AXON, Bookshop / Folio, Moss Island, Lumen Roof, Vasari VHS, Freight scroll, Honey Bee, Laptop portfolio, Facet glass, Vell lookbook, Wild pill, 3D Jack portfolio, Agent Wave, Orvante, Reelmark v2, Smoothie slider. See `skills/motionsites/motionsites-web-builder/examples/INDEX.md`.
- Before a look is built from a MotionSites example, read `skills/motionsites/motionsites-web-builder/references/craft.md` and `review.md`.
- Any other open template (free HTML or Tailwind templates): use it only if the licence allows commercial use without attribution. Read the licence first and write the licence in the look comment. None are vendored in this repo today.

## Rules

- Every look names its source: a MotionSites example name, or a gallery reference with its URL.
- At least two of the five looks in every set come from a gallery reference in this list. The other looks can be MotionSites designs or more gallery looks.
- No shape already used on an earlier set in the same city. Check `docs/references-index.md` and the earlier sets' `styles.md` before picking.
- Save each gallery reference: the URL, a screenshot in `docs/references/` and one line on what makes it good, in `docs/references-index.md`. One block per business in `references/`.
- Gallery reference sites are for looking, not copying: copy the shape and the way the page is built, never the reference's photos, logo, copy or fonts that are not free to self-host.
- Owner photos only, each used once per page, never upscaled, no captions under photos.
- Hard page rules: 16px body text or more, taps 48px or more, square action buttons, one phone mention per screen (the Call button), no purple, no banned fonts (Inter, Roboto, Arial, DM Sans, Playfair, Fraunces, Cormorant, Instrument), no em dash, no emoji, ASCII HTML, no analytics code.
- Critic the set blind against the reference, using `docs/critics-protocol.md`.
