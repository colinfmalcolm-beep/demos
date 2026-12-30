# Willy's Flooring: five looks

One page each, `look-1.html` to `look-5.html`. Every look has its own reference, ground colour, type pairing and layout, and its own photos (no photo is shared between looks).
Facts come from `facts.md`. Nothing is invented: no prices, promises, metrics or reviews.

| | Look 1 | Look 2 | Look 3 | Look 4 | Look 5 |
| --- | --- | --- | --- | --- | --- |
| Idea | Type-led | Photo-led | Dark | Light | One strong idea |
| Reference | Muuto, muuto.com | Dinesen, dinesen.com | Order, order.design | Ferm Living, fermliving.com | Bakken & Baeck, bakkenbaeck.com |
| Ground | Umber #46382F | Pale mist #E7ECE8 | Black #121212 | White #FFFFFF | Powder blue #C5D8EE |
| Ink / muted | #F4EDE2 / #CDBBA9 | #1C1E19 / #4F554D | #F0EDE4 / #A29C8F | #1A1714 / #60584F | #10233F / #31456A |
| Accent | Powder blue #B9D3F1 | Forest green #2C5844 | Gold #D9A441 | Claret #7A2A3A | Navy #10233F (powder on the dark band) |
| Display type | Urbanist 800, lowercase | Young Serif 400 | Source Sans 3 700 | Lora 600 | Geist 700 |
| Text type | Lexend | Mulish | Source Sans 3 400, DM Mono 400 for small labels only | Plus Jakarta Sans | Familjen Grotesk |
| Headline | floors, stairs and tile. | New floors and stairs, fitted to the house. | Your floor, from the subfloor up. | A new floor and a stair to match. | Willy's Flooring is a flooring contractor in Kitchener. We lay laminate and vinyl, rebuild stairs and repair subfloors. |
| Photos | c05 kitchen, c08 black oak stair | c00 herringbone and fireplace, c09 living and dining room | c03 stair and plank floor, c06 marble-look tile hall | c04 bay window herringbone room | c02 herringbone room, c01 hallway oak plank |
| Grade | g1 | g2 | g3 | g4 | g5 |
| Font files | urbanist.woff2, lexend.woff2 | young-serif.woff2, mulish.woff2 | source-sans-3.woff2, dm-mono-400.woff2 | lora.woff2, plus-jakarta-sans.woff2 | geist.woff2, familjen-grotesk.woff2 |

## What each look takes from its reference

**Look 1, type-led, Muuto.** One giant lowercase word in a second colour owns the top of a deep ground; small name and phone in the top bar; one tall finished-room photo fills the right column of the hero, sharing the row with the headline and the facts, and the call button sits close under the hours. Lower down: the work list with square powder bullets, the stair story with Luba Vasiluk's review, a darker review band, then hours and phone.

**Look 2, photo-led, Dinesen.** Pale mist ground, one sturdy low-contrast serif line (Young Serif) with the facts in a narrow column beside it, then two tall photographs run edge to edge as a pair, the same height, with no gap. Service titles in the same serif at 22px, then a single review band carrying R C's review in full, then hours and phone.

**Look 3, dark, Order.** Near-black ground, every small label in brackets in DM Mono, a bright framed photo at the top right, headings, body and the two-column service list in Source Sans 3 at 17px or more, a photo beside a dark text panel for the one job story, a panel band with Anupam Sharma's review, and gold kept for labels, rating, phone and buttons.

**Look 4, light, Ferm Living.** White ground, soft Lora serif display line, one room photograph held large beside a short customer quote, with the call button anchored at the photo's bottom edge. Services in two columns, a wash band with Anupam Sharma's review on the painting and bathroom work, then hours and phone.

**Look 5, one strong idea, Bakken & Baeck.** The whole first screen is one plain-spoken statement in big Geist sans on powder blue, with the facts stacked at its right. Under it a single shelf band on the grid: photo, navy panel listing the work, photo, with an 18px gutter so the panel never touches or covers a photo. Then the review in full, and a full-width navy sign-off band with the phone and hours.

## Rules held on all five

- Fonts: none of the families Colin bans is set or loaded on any page. Look 1 Urbanist + Lexend; Look 2 Young Serif + Mulish; Look 3 Source Sans 3 + DM Mono 400 (small labels only); Look 4 Lora + Plus Jakarta Sans; Look 5 Geist + Familjen Grotesk. Final font files are listed in the table above.

- Facts only: name, phone, 4.7 from 55 Google reviews, hours, service area, the eight services and the quotes listed in `facts.md`.
- No street address is shown, because the listing has none. The pages say Westmount, Kitchener and the surrounding area.
- No review summary is quoted. The plain line "Reviewers also mention carpet removal, vinyl laminate installation, stair replacement and sub floor repair." has no quote marks and sits under a real review with the reviewer's name.
- One heading per review band. No band carries two review headings.
- First screen at 1440x900 and at 390x664 shows the name, the tap-to-call phone, the 4.7 rating and the call button with the headline. No look opens with a full-screen photo.
- No stack of empty ground taller than about 100px: section spacing is 46 to 92px and facts columns stretch to the height of the photo beside them.
- Body text 16px or more (smallest is 16px), every link or button at least 48px high.
- No em dashes or other non-ASCII characters in the source; quotes marks in CSS, middot as `&middot;`.
- Square corners on every button, no decorative rules, no numbered nav, no logo-led hero, no bento grid.
- Each look checked at 1440, 1280 and 390: no sideways scroll, no failed request, no console error, fonts loaded, images never shown wider than their saved pixels.

## Files and tools

- Pages: `look-1.html` to `look-5.html`, `facts.md`, `styles.md`.
- `src/tools/getfonts.py` fetches the 10 woff2 files into `assets/fonts/`.
- `src/tools/photos.py` fetches the 9 listing photos at original size and writes the 9 crops into `assets/img/`.
- `.github/workflows/willys-looks.yml` runs both tools on push, commits `assets/`, and checks the pages and every asset return 200 on the live site.
