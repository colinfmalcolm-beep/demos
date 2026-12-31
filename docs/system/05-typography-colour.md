# Type and colour system

Type and colour are chosen from the shop's evidence (sign, lettering, interior, vehicle, product, photos, owner's existing brand) and from the job the page has to do. They are not chosen because a pairing reads "luxurious", because a face or palette was used on the last page, or because it has not been used yet.

Two failures this file must stop: type without character (a safe geometric sans or serif with nothing to say about this shop), and the same palette and type pairing repeating across businesses. The ledger check is in `ledger.md`; the fixed and business-specific split is in `12-quality-standard.md`.

## 0. Type must have character

- Pick a display face with a visible point of view that comes from the shop's world: sign painter, condensed trade, slab, editorial serif, wide grotesque, hand lettering. If the display face could be swapped for the default sans and nothing is lost, it is not a choice.
- The body face is the quiet partner. It must stay readable at 16 to 19px for older customers.
- "Banned fonts" rule: Inter, Inter Tight, Roboto, Arial, DM Sans, Playfair, Fraunces, Cormorant and Instrument are banned as a default choice. They are allowed only when the shop's existing brand uses that face (logo, sign, published brand) and the ledger records the reason. Do not use them because the last shop used them or because a template ships them.
- Do not reuse the same display and body pairing on two shops in the same trade and region. Check `ledger.md` before locking.

## 1. Type roles and scale

Every page uses the same roles. The numbers are starting ranges; the page picks one value per role for 390 and one for 1440, and ties them with `clamp()`.

| Role | Phone (390) | Desktop (1440) | Weight | Tracking | Line height | Notes |
|---|---|---|---|---|---|---|
| Display (h1) | 40 to 64px | 64 to 180px | 400 to 900, one weight | -0.02em to 0.01em | 0.9 to 1.05 | Size follows headline length: 1 to 2 words can go to 160px, a 6-word line stays 56 to 88px. Never crop or clip the headline. |
| Section heading (h2) | 28 to 40px | 36 to 64px | one or two weights | -0.015em to 0.01em | 1.02 to 1.15 | One idea per heading. If it needs two lines, balance them. |
| Lead sentence | 18 to 21px | 20 to 25px | 400 to 500 | 0 | 1.4 to 1.5 | 25 to 40 words maximum, 30 to 45 characters per line on phone. |
| Body | 16 to 17px | 17 to 19px | 400 | 0 | 1.55 to 1.7 | Never below 16px at any width. Measure 45 to 75 characters, target 60 to 70. |
| Label / kicker | 16px | 16px | 500 to 700 | 0.06em to 0.14em, uppercase optional | 1.3 to 1.4 | Floor is 16px. No 11px eyebrows. Use sparingly: 1 label per section at most, only when it helps scanning. |
| Nav / link | 16 to 17px | 16 to 18px | 400 to 600 | 0 to 0.04em | 1.2 | 44px minimum tap height (48px preferred). |
| Button | 16 to 18px | 16 to 18px | 600 to 700 | 0 to 0.02em | 1.1 | 44px minimum height, 48 to 56px preferred. Padding 16 to 18px vertical, 22 to 28px horizontal. |
| Small print / footer | 16px | 16px | 400 to 500 | 0 | 1.45 to 1.55 | 16px floor applies to real information. |

Rules:

- One display face and one body face. A third face is allowed only with one named job (for example the shop's monogram or numerals), and is recorded in the ledger. Two weights per family is normal; pick only the weights the page uses.
- Big display type can be regular, light or heavy, but the choice must match the shop: heavy reads loud and practical, light reads editorial and quiet. Do not make every page the same weight.
- Tight leading on the display line, open leading on body text. That contrast carries the hierarchy.
- No all-caps body text. All-caps is for labels, navigation or short display lines up to 4 words, and gets extra tracking if condensed.
- No fake bold, fake italic, or synthetic small caps. Use the real font files.
- Headline copy is written before the size is chosen. Test the real headline at 390 and 1440. No single word alone on the last line unless the word is the point. `text-wrap: balance` for short headlines, `text-wrap: pretty` for longer ones.
- No text as images. The wordmark may be HTML text with a custom face; logos already supplied as an image stay images with alt text.

## 2. Choosing a face: 7 questions

Answer these in the ledger entry:

1. What does the shop's sign, vehicle, menu or interior lettering look like? (Serif, sans, condensed, slab, painted, hand-lettered.)
2. Is the shop loud or quiet, traditional or modern, rough or precise, cheap or premium? Use evidence, not aspiration.
3. What does the trade need the type to do? (Be read at 6am on a phone in a truck; look like a magazine; fit 6 menu prices; carry a 20-letter surname.)
4. What shape does the headline have? (One long word, three short lines, a question, numerals.)
5. Which face handles that shape at 390px without breaking?
6. Does the body face stay readable at 16 to 18px for older customers?
7. Is this pairing already on a shop in the same trade and region (check `ledger.md`)?

Pairings to avoid unless the evidence demands them: big serif display on cream with a single muted accent and small-caps labels (the most common AI look in this repo); heavy condensed caps on black with neon orange; the same geometric sans for every shop; mono labels on every section; a default white page with one bright accent and no other idea (the current look-set default). These are not banned. They need a reason from the shop itself.

## 3. Type shortlist

All faces below are open-licence Google Fonts families that can be self-hosted as woff2. Several are already in the repo's font folders. Check the licence file included with the download before shipping. This is a shelf, not a menu to rotate through.

| Group | Faces | Character | Good for | Caution |
|---|---|---|---|---|
| Sturdy grotesques | Archivo, Public Sans, Figtree, Hanken Grotesk, Schibsted Grotesk, Familjen Grotesk, Manrope, Onest, Instrument Sans, Libre Franklin | Neutral to friendly, wide weight range | Body faces, service-led and modern minimalist pages | Figtree and Archivo are heavily used in this repo; only reuse when the fit is clear |
| Humanist and workhorse sans | Work Sans, Karla, Barlow, Jost, Raleway | Warm, plain, highly readable | Body copy, trades, cafes, salons | Over-used as safe defaults; give the display face the character |
| Condensed and trade display | Sofia Sans Extra Condensed, Saira Condensed, Big Shoulders Display, Anton, Fjalla One, Changa One, Barlow Condensed | Loud, vertical, poster-like, sign-painter | Barbers, gyms, plumbers, food, short 1 to 2 word headlines | Can feel aggressive for quiet or premium shops; keep line lengths in check |
| Editorial serifs | Fraunces, Bodoni Moda, Libre Caslon Display, Newsreader, Young Serif, Lora, Prata, Tenor Sans, DM Serif Display, Libre Baskerville, Gloock, Kalnia | Magazine, crafted, traditional or fashion | Renovators, interiors, cafes, heritage shops, editorial direction | Fraunces and Bodoni are already common here; test mobile weight and avoid on trades that need toughness |
| Display with character | Syne, Unbounded, Michroma, Space Grotesk, Sora, Kanit, Kalnia, Gloock | Graphic, modern, distinct | Type-led pages, gyms, tattoo, tech-forward shops | Check legibility at small sizes; display only |
| Mono | IBM Plex Mono, Space Mono, DM Mono | Technical, labels, numbers | One label face with a job (hours, numerals, trade data) | Do not use mono for body or for every label |
| Sign and craft faces | Use the shop's real lettering as an image or a traced mark when it exists | Unique to the shop | Traditional, barber, cafe, heritage | Do not fake a vintage sign with a random novelty font |

Font loading rules: self-host woff2 only, only the weights used, subset to Latin when possible, `font-display: swap`, preload only the display weight that appears in the first screen, keep all font files together under 120 KB where possible, and ship the licence file.

## 4. Colour system

Every page defines 5 to 7 roles. Not all are always used. The palette must come from this shop and must not repeat the last shop's palette with a new hex.

The palette check before locking:

1. The ground, ink and accent each trace to a named source in the shop's evidence.
2. Compare with the last 10 rows of `ledger.md`: same palette family, same ground and accent pair, or same one-accent-on-white pattern on a shop in the same trade? Change it or write the reason.
3. The accent appears on the primary action and at most two small marks; on the first screen it does not appear three or more times.
4. If the photos are almost colourless, take a material palette from the shop's world (warm near-black, paper, oxblood, forest, brass, clay, slate, mint, rust, ochre, teal) and choose one accent. Do not default to black plus cream plus gold unless the shop itself is brass, oak and dark wood.

| Role | Job | Example source |
|---|---|---|
| Ground | Page background | Shop wall, paper, sign background, a calm tint from the photos |
| Surface | Raised blocks, cards, alternate band | Ground shifted 3 to 6 percent lighter or darker |
| Ink | Body and headings | Near-black tinted toward the ground hue (or near-white on dark) |
| Muted | Secondary text only, 70 to 80 percent of ink strength | Ink mixed toward ground; must still pass 4.5:1 for real information |
| Line | Rules and dividers | Ink at 12 to 20 percent |
| Accent | Primary button, link underline, focus ring, one small mark | Sign, vehicle, product, interior, or a colour sampled from the photos |
| On-accent | Text on the accent | White or ink, whichever passes 4.5:1 |
| Dark band | Optional contrasting section | A deep tone from the same family as the accent or ground |

How to choose:

1. Sample colours from the shop's evidence: the sign, front door, awning, vehicle, uniform, product packaging, or the two strongest photos. If sampling a photo, pick the colour that belongs to the shop (the chair, the tile, the paint, the coffee bag), not a random pixel.
2. Pick ONE accent with a real link to the shop. Use it on the primary action and at most two small marks per page. If the accent appears three or more times on the first screen, it stops being an accent.
3. If the photos are almost colourless, take a material palette (warm near-black, paper, oxblood, forest, brass, clay, slate, mint, rust) and choose one accent. Do not default to black plus cream plus gold unless the shop itself is brass, oak and dark wood.
4. Tint neutrals: near-black toward the ground hue, near-white toward warm or cool. Pure white is allowed on a clean white page when it is a deliberate choice (AM Building and Mr. PRO+ both use it); record why.
5. Do not put a purple gradient anywhere. No glow, no glass blur, no gradient text. A single flat gradient scrim over a photo for contrast is allowed.
6. Accent must not shout louder than the photos. Check the page as a strip at 390: ground, ink, accent, photo. If the accent wins, lower its saturation or area.
7. Contrast: 4.5:1 for body text and small information, 3:1 for large text (24px+ or 19px bold+) and UI boundaries, 7:1 for display text over a photo and 4.5:1 for small text over a photo. Check the worst pixel behind overlaid text, not the average.
8. Secondary text is part of the ink family, not a new random grey.

## 5. Type and colour output

Write this block in the design plan and copy the summary into `ledger.md`:

```markdown
### Type and colour: <business>

- Display face: <family, weights> because <evidence and job>
- Body face: <family, weights> because <readability and shape>
- Third face (optional): <family> for <one job>
- Fallback stacks: <display / body>
- Scale at 390 and 1440: display <px>, h2 <px>, lead <px>, body <px>, label <px>
- Headline test: <real headline> fits <n> lines at 390 and <n> lines at 1440
- Ground <#hex> | surface <#hex> | ink <#hex> | muted <#hex> | line <#hex> | accent <#hex> | on-accent <#hex>
- Accent source: <sign / photo / vehicle / product / existing brand>
- Accent jobs: <primary button>, <focus ring>, <one mark>
- Contrast checks: body <ratio>, muted <ratio>, button label <ratio>, hero display over photo <ratio>
- Why this is not the default cream-and-serif or black-and-neon look: <one sentence>
```
