# Renew Renovation: five looks

One page each, `look-1.html` to `look-5.html`. Every look has its own reference, ground colour, type pairing and layout, and its own photos (no photo is shared between looks).
Facts come from `facts.md`. Nothing is invented: no prices, promises, metrics or reviews.

| | Look 1 | Look 2 | Look 3 | Look 4 | Look 5 |
| --- | --- | --- | --- | --- | --- |
| Idea | Type-led | Photo-led | Dark | Light | One strong idea |
| Reference | Studio Dumbar, studiodumbar.com | Vestre, vestre.com | Active Theory, activetheory.net | Herman Miller, hermanmiller.com | Reform, reformcph.com |
| Ground | Pine green #1E5B4D | Chalk #F7F5F0 | Charcoal #121110 | White #FFFFFF | Teal #0F6B69 |
| Ink / muted | #F6F2E7 / (same, light on green) | #1A1A18 / #57554E | #F2EFE8 / #A9A49A | #16181A / #5C5F5B | #F4F0E6 / #D6E6E2 |
| Accent | Sand #F2D6A2 marks; charcoal #11231E band and buttons | Brick #C2412A | Copper #D08B4F | Plum #5B2A57 | Charcoal #13201F band and buttons; mint #8AD6CE on the dark band |
| Display type | Manrope 800, uppercase | Bricolage Grotesque 700 | Anton 400, uppercase | Newsreader 500/600 | Archivo 800 |
| Text type | Karla | Figtree | Barlow | Work Sans | Public Sans |
| Font files | manrope.woff2, karla.woff2 | bricolage-grotesque.woff2, figtree.woff2 | anton.woff2, barlow-400/600/700.woff2 | newsreader.woff2, work-sans.woff2 | archivo.woff2, public-sans.woff2 |
| Headline | KITCHENS. BATHROOMS. DECKS. | Kitchens, bathrooms and decks in Cambridge. | KITCHENS, BATHROOMS AND DECKS. | Kitchens, bathrooms and decks. | Kitchens, bathrooms and decks, start to finish. |
| Photos | r00 white kitchen with marble-look island (hero) | r01 white shaker kitchen with herringbone backsplash (hero) | r02 bathroom with lit mirror and black vanity (hero) | r03 gold tap and sink in a marble-look counter (hero) | r04 herringbone tile backsplash behind the sink (hero), r05 white kitchen with a grey counter |
| Grade | g1 | g2 | g3 | g4 | g5 |

## What each look takes from its reference

**Look 1, type-led, Studio Dumbar.** One full-colour ground with an oversized uppercase display line owning the left of the hero and a tall work photo sharing the row at the right (with the short "On the job" note under it), the small name and phone in the top bar, the facts and the call button under the headline, then a near-black green slab band for the work list, a bone review band, and the hours and phone on the green ground.

**Look 2, photo-led, Vestre.** Bright daylight on a chalk ground: a plain sentence-case headline with the facts in a narrow column beside it, then one big daylight photograph of the finished kitchen (with the herringbone backsplash) run under the headline. Work list in two columns, a warm grey review band, then hours and phone.

**Look 3, dark, Active Theory.** A charcoal ground with a tall condensed uppercase display line and a short lead, a bright photo of the bathroom filling the right column of the hero, copper labels and marks, a two-column work list, a dark panel carrying Raslan Al hareri's review, a panel review band, then hours and phone.

**Look 4, light, Herman Miller.** A clean white ground, a considered Newsreader serif display line with plenty of air, the facts and the call button under the headline, and a tall photograph of the gold tap and sink filling the right column of the hero. Plum is kept for the buttons, rating, phone and small labels. The work list sits in two columns below, then a wash review band, then hours and phone.

**Look 5, one strong idea, Reform.** The top of the page is one plain-spoken statement in big Archivo on teal, with the facts stacked at its right. Under it a wide photograph of the herringbone tile and sink, then a charcoal band with the work list beside a second photo, a review on the teal, and a full-width charcoal sign-off band with the phone and hours.

## Rules held on all five

- Fonts: none of the families Colin bans is set or loaded on any page. Look 1 Manrope + Karla; Look 2 Bricolage Grotesque + Figtree; Look 3 Anton + Barlow; Look 4 Newsreader + Work Sans; Look 5 Archivo + Public Sans. Final font files are listed in the table above.
- Every hero carries a sharp daylight photo of finished work, and the photo fills its column: 470px wide in the 1440 hero (look 1), full-width 1000px photo under the headline (look 2), 517px wide filling the right column (look 3), 483px wide filling the right column (look 4), full-width 1000px photo under the statement (look 5). No photo is reused between looks, and none is a work-in-progress shot or carries another company's watermark.
- Facts only: name, phone, 4.9 from 30 Google reviews, address, hours, the six listed services and the four reviews in `facts.md`.
- Service lines state the work plainly (for example "Cabinets, counters, backsplash tile, sinks and taps.") and never mention reviews, customers or the listing. No research-note copy: the review-topics line used on the Craig Dool set is left out.
- Headlines name the work, never the business name.
- The hero carries the rating, the address, the phone and the call button. Hours appear once, low on the page, as plain hours text.
- No review summary is quoted. One heading per review band. No band carries two review headings.
- First screen at 1440x900 and at 390x664 shows the name, the tap-to-call phone, the 4.9 rating and the call button with the headline.
- No stack of empty ground taller than about 100px.
- Body text 16px or more (smallest is 16px), every link or button at least 48px high.
- No em dashes or other non-ASCII characters in the source; quotes marks in CSS, middot as `&middot;`.
- Square corners on every button, no decorative rules, no numbered nav, no logo-led hero, no bento grid, no cream plus serif, no dark plus neon.
- Each look checked at 1440, 1280 and 390: no sideways scroll, no failed request, no console error, fonts loaded, images never shown wider than their saved pixels, no photo cut at a viewport edge.

## Files and tools

- Pages: `look-1.html` to `look-5.html`, `facts.md`, `styles.md`.
- `src/tools/getfonts.py` fetches the 12 woff2 files into `assets/fonts/`.
- `src/tools/photos.py` fetches the listing photos at original size and writes the 6 crops into `assets/img/`, and removes any crop that is no longer in its list.
- `.github/workflows/renew-renovation-looks.yml` runs both tools on push, commits `assets/`, and checks the pages and every asset return 200 on the live site.
