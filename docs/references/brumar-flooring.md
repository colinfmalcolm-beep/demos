# Reference notes: BRUMAR Construction (brumar-flooring, new build)

Opened and checked 2027-01-02. One model, three runners-up. Full facts and design lock: `leads/brumar-flooring-facts.md`.

## Model: Build in Amsterdam (buildinamsterdam.com)

- Award: four-time Awwwards E-Commerce Site of the Year winner (own About page states "4 Awwwards E-Commerce Site of the Year winner"; Awwwards profile https://www.awwwards.com/buildinamsterdam lists 4 SOTY; Awwwards interview and trade press name the wins: Protest Sportswear 2016, Mendo 2017, Frans Hals Museum 2018, Mammut Expedition Baikal 2020). Checked 2027-01-02. The site is live (https://www.buildinamsterdam.com/, HTTP 200, 2027-01-02).
- What it is: a Dutch branding and e-commerce studio. The lesson is not the trade but the presentation of craft work: a near-white studio field, large display serif, tall photos hung like prints on a visible grid, generous air, and a magazine rhythm rather than cards.
- One idea: a quiet pale field where large display type and tall photographs share a 12-column spread, with the photo set like a print on the page and the copy column acting as the magazine margin.
- Type observed: large editorial serif display with italic words; small sans body; wide spaces.
- Principle taken: the magazine spread first screen (type column left, tall photo right), the photo diptych below it, the pale calm ground, the ink rules as editorial structure, the display serif with italic emphasis and a restrained accent.
- Not taken: code, copy, photos, logo, motion, product cards, e-commerce layout, their case-study modules.
- Where it shows on our page: the hero spread (type column left, tall g01 photo right, both columns ending together); the diptych (g03 and g08, shared top edge); the ruled editorial service spread; the second spread (wide g04 under "Floors and showers, line by line." with the tall g06 beside it); the display headline with an italic word ("Floors, showers, bathrooms.", "Tile work, room by room.", "What clients wrote").

## Runners-up (checked on Awwwards 2027-01-02)

- Haddon, https://haddon.co.uk/, Awwwards Honorable Mention 9 July 2025 (https://www.awwwards.com/sites/haddon). Lost: a bathroom and interiors brand product catalogue; restrained type and editorial layouts, but no local installer's own finished work or call action.
- Jonite, https://jonite.com/, Awwwards Site of the Day 11 October 2025 (https://www.awwwards.com/sites/jonite). Lost: an engineered stone manufacturer's product site, not a local trade.
- Palet, Bespoke ceramic tiles, https://www.awwwards.com/sites/palet-bespoke-ceramic-tiles, Awwwards Honorable Mention 4 April 2024. Lost: a playful tile brand shop (e-commerce) for a local installer.
- Also checked: Marvell Tile & Stone, https://marvellco.com.au/, Awwwards Site of the Day 7 May 2026. Strong tile studio site but already the model for Franklin Kitchen and Bath Decor in the ledger, so not reused.

## As built (2027-01-02)

- Page: `looks/brumar-flooring/new/index.html`. Live: https://colinfmalcolm-beep.github.io/demos/looks/brumar-flooring/new/. Built from Colin's pick, Look 4 (`looks/brumar-flooring/look-4.html`), with the design kept: celadon ground, Bodoni Moda with Libre Franklin, accent #A83C2B, magazine spread layout.
- What was added to make it the full page: SEO metadata and JSON-LD, favicon, self-hosted fonts with licences, responsive WebP images with srcset and sizes (hero 640/720/800/1000/1500, shower 480/760/960/1400/1700, whitehex 600/760/900, bath 700/1050/2000, hexshower 600/1064/1500), og-1200.jpg, the two remaining own photos (g04, g06) in a second spread, a Google reviews link, a Get directions link, a Facebook link, and the footer phone as a link. Look 4 copy that had no source ("4x8 tile shower walls", kitchen floors or wall tile) was corrected.
- Assets, raw originals and thumbnail built by `tools/brumar-flooring/build-assets.mjs` and `build-thumb.mjs`; ledger row, references index row and root index card applied by `tools/brumar-flooring/apply-records.mjs` (both on GitHub Actions, `.github/workflows/brumar-flooring-assets.yml`).
- Critic panel (five independent critics, same model, provisional): pass 1 average 84.8/100 with one critical fault (the "Marble floors" heading overclaimed the tile); pass 2 average 88.6/100 with none. Fixes included the floors spread recomposed (h2 over the wide bath photo, 8fr/4fr, bottom aligned), small-phone hero spacing, closing phone in Libre Franklin, eyebrow and byline line breaks, diptych from 640px, retina sizes for phones, and copy/label corrections.
- Colin's fix pass (same day, five faults only): label "The tile he works with"; hero copy and photo end together (7-column copy, stretched, with the "Where he works" note); diptych photos share one top edge; photo CSS widths capped and larger files added so every photo is at 1.0x or more of device pixels at DPR 2 at all seven widths (whitehex shown at 447 CSS px max); headline "Floors, showers, / bathrooms." (two lines at every width). Page weight at DPR 1: 380 KB at 1440, 332 KB at 390.
- QA and live checks: `leads/brumar-flooring-facts.md` sections 4, 6, 8 and 9. Root index link check: 160 of 160 relative links return 200.
