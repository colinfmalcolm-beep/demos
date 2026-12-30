# Craig Dool Property Maintenance: five looks

One page each, `look-1.html` to `look-5.html`. Every look has its own reference, ground colour, type pairing and layout, and its own photos (no photo is shared between looks).
Facts come from `facts.md`. Nothing is invented: no prices, promises, metrics or reviews.

| | Look 1 | Look 2 | Look 3 | Look 4 | Look 5 |
| --- | --- | --- | --- | --- | --- |
| Idea | Type-led | Photo-led | Dark | Light | One strong idea |
| Reference | Studio Dumbar, studiodumbar.com | Vestre, vestre.com | Active Theory, activetheory.net | Herman Miller, hermanmiller.com | Reform, reformcph.com |
| Ground | Signal orange #E8501E | Pale sky #EFF3F6 | Blue-black #080D14 | White #FFFFFF | Ochre #E8B33C |
| Ink / muted | #FFF6EC / (same, light on orange) | #101C28 / #3E5265 | #EDF3FA / #93A4B8 | #15181A / #5A5F5C | #1C1A15 / #4A4030 |
| Accent | Charcoal #17181A (band and buttons) | Cobalt #1B4FC0 | Ice blue #5AB0FF | Deep teal #0F5C5C | Charcoal #1B1915 (ochre on the dark band) |
| Display type | Archivo 800, uppercase | Bricolage Grotesque 700 | Anton 400, uppercase | Newsreader 600 | Manrope 800 |
| Text type | Public Sans | Figtree | Barlow | Work Sans | Karla |
| Font files | archivo.woff2, public-sans.woff2 | bricolage-grotesque.woff2, figtree.woff2 | anton.woff2, barlow-400/600/700.woff2 | newsreader.woff2, work-sans.woff2 | manrope.woff2, karla.woff2 |
| Headline | GRADING, FENCES AND CONCRETE. | Grading, fences, concrete and decks. | GRADING, FENCES AND CONCRETE. | Grading, fences, concrete and decks. | Craig Dool Property Maintenance does grading, fences and concrete in Guelph. |
| Photos | c05 trench excavation | c02 cedar fence, c03 backyard grading and forms | c06 company truck, c04 concrete walkway | c01 basement bar unit mid-fit | c00 stone edge along a fence, c07 basement kitchenette |
| Grade | g1 | g2 | g3 | g4 | g5 |

## What each look takes from its reference

**Look 1, type-led, Studio Dumbar.** One full-colour ground with an oversized uppercase display line owning the top of the page, the small name and phone in the top bar, the facts and the call button straight under the headline, then a black slab band for the work list, a work photo beside a short note, a bone review band, and the hours and phone on the orange ground.

**Look 2, photo-led, Vestre.** Bright daylight on a pale sky ground: a plain sentence-case headline with the facts in a narrow column beside it, then two big landscape photographs run edge to edge as a pair, the same height, with no gap. Work list in two columns, a cool blue-grey review band, then hours and phone.

**Look 3, dark, Active Theory.** A blue-black ground with a tall condensed uppercase display line, a bright photo of the company truck held at the right of the hero, ice-blue labels and marks, a two-column work list, a photo beside a dark panel carrying Michelle Tyldesley's review, a panel review band, then hours and phone.

**Look 4, light, Herman Miller.** A clean white ground, a considered Newsreader serif display line, deep teal kept for the buttons, rating, phone and small labels. The work list sits in the left column beside one tall photograph on the right, then a wash review band, then hours and phone.

**Look 5, one strong idea, Reform.** The whole first screen is one plain-spoken statement in big Manrope on ochre, with the facts stacked at its right. Under it one wide photograph of a stone edge, then a charcoal band with the work list beside a second photo, a review on the ochre, and a full-width charcoal sign-off band with the phone and hours.

## Rules held on all five

- Fonts: none of the families Colin bans is set or loaded on any page. Look 1 Archivo + Public Sans; Look 2 Bricolage Grotesque + Figtree; Look 3 Anton + Barlow; Look 4 Newsreader + Work Sans; Look 5 Manrope + Karla. Final font files are listed in the table above.
- Facts only: name, phone, 4.8 from 26 Google reviews, address, hours, the six listed services and the three reviews in `facts.md`.
- The address is shown in full because the listing has one: 65 Duke St, Guelph, ON N1E 5L1.
- No review summary is quoted. The plain line "Review topics on the listing: large jobs, professional team, straight shooter, pricing." has no quote marks and sits under a real review with the reviewer's name.
- One heading per review band. No band carries two review headings.
- First screen at 1440x900 and at 390x664 shows the name, the tap-to-call phone, the 4.8 rating and the call button with the headline.
- No stack of empty ground taller than about 100px.
- Body text 16px or more (smallest is 16px), every link or button at least 48px high.
- No em dashes or other non-ASCII characters in the source; quotes marks in CSS, middot as `&middot;`.
- Square corners on every button, no decorative rules, no numbered nav, no logo-led hero, no bento grid, no cream plus serif, no dark plus neon.
- Each look checked at 1440, 1280 and 390: no sideways scroll, no failed request, no console error, fonts loaded, images never shown wider than their saved pixels, no photo cut at a viewport edge.

## Files and tools

- Pages: `look-1.html` to `look-5.html`, `facts.md`, `styles.md`.
- `src/tools/getfonts.py` fetches the 12 woff2 files into `assets/fonts/`.
- `src/tools/photos.py` fetches the listing photos at original size and writes the 8 crops into `assets/img/`.
- `.github/workflows/craig-dool-looks.yml` runs both tools on push, commits `assets/`, and checks the pages and every asset return 200 on the live site.
