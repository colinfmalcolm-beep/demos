# Mike's Renovation & General Contracting: locked style sheet (rebuild 2, the DLF look)

Locked on 2026-12-29 before any code of the rebuild was written: the reference study, the palette, the type pairing, the spacing scale, the button shape and the headline. Every value below is a token in `assets/css/style.css`. Section 10 lists the small refinements made during the critic passes; no new colour, font or shape was added after lock.

## 1. Reference (the LOOK we copy)
- URL: https://dlfcontracting.ca/
- Screenshot: `docs/reference-dlf-1440.png` (full page) and `docs/reference-dlf-390.png` (phone).
- What makes it work, as studied on the live site:
  1. **Ground colour:** it is dark first. Near-black `#121315` covers the header, the hero, the photo band, the process band, the closing call band and the footer. Light bands are warm ivory `#f5f2ec`, with one warm stone band `#e7e1d6` for the quote section. Grounds switch as full-width bands with deep, even air. Square corners, no cards, no shadows.
  2. **Type pairing:** Bodoni Moda (a high-contrast Didone serif) for every headline, statement, big number, service title and the phone number, at large size and tight leading. One phrase in each headline is italic and sits in champagne (`#c2a575` / `#dcc59a` on dark; walnut `#7b4f2e` on ivory). Figtree sans is the body and the label face: body 16 to 17px at weight 300, labels 11px uppercase with 0.24 to 0.28em tracking.
  3. **Section order:** sticky dark header; dark hero (label, serif headline with italic accent, lede, outlined button plus underlined text link, image on the right, 3-fact strip); dark photo diptychs; light statement (label in a left column, big serif statement on the right); light portfolio; stone quote band; light services as wide rows (italic numeral, serif title, short copy, small uppercase link); dark closing call band with a big serif line and a big serif phone number; dark footer with columns and a base line.
  4. **How photos sit:** full-bleed inside their columns, square corners, no frames, no shadows; on dark bands the photos float directly on the night ground. The diptych is 7fr / 5fr with the two images bottom-aligned. On phones they stack to one column.
  5. **How the hero reads:** a short dash and an uppercase tracked label ("KITCHENS · BATHROOMS · BASEMENTS · OTTAWA"), then a 2 to 3 line serif headline with one italic phrase, then a short lede, then one limited button and one plain text link, then a strip of three facts with big serif figures.
  6. **Button shapes:** square (no radius), transparent, 1px champagne outline, uppercase 11.5px label with 0.24em tracking and wide padding. A champagne-filled button with dark text appears on the phone. No pills, no shadows, no icons in the buttons.

## 2. What we take and what we change
**Take:** the dark-first night ground, the Didone display with a single italic brass accent, Figtree body with tracked uppercase labels, full-bleed photos on night, the 7/5 bottom-aligned diptych, wide service rows with italic roman numerals and serif titles, square outlined buttons, the big serif closing line and phone number, the deep airy spacing.

**Change (to keep it Mike's and to follow the hard rules):**
- No cream: light bands are a cool bone `#EDECE7`, with one stone band `#E0DED6`. No yellow cast.
- No terracotta and no orange action blocks: the accent is **brass** `#C9A46E` and its light `#E3C58F`, with a dark bronze `#7A5330` for accent text on light grounds.
- No 1px hairlines: every rule and underline is 2px.
- No captions under photos (brief rule); photos are described only in `alt` text.
- No 3D model, no before/after slider, no form, no bottom tab bar. One action: the phone call.
- No copied DLF words. The headline, labels and copy are Mike's own.
- No badge or monogram (the brief asks for a real photo of the owner or nothing; the Google listing has no photo of Mike).

## 3. The one idea
**Night, brass and Bodoni: the DLF look, with Mike's own cedar in it.** A dark opening with a big Didone headline, three full-bleed photos on night, a type-led bone statement, wide service rows, three real Google quotes on stone, and a closing call band that is just the phone number in large serif type.

## 4. Colour
| Token | Name | Hex | Use | Contrast |
|---|---|---|---|---|
| `--night` | Night | `#111312` | Dark ground: header, hero, work band, call band, footer | text on it: 17.4:1 |
| `--night-2` | Night soft | `#191C1A` | Photo backing while loading | |
| `--night-3` | Night line | `#262A27` | Reserve | |
| `--bone` | Bone | `#EDECE7` | Light ground: statement and services | ink 15.5:1, body 9.1:1, muted 5.3:1 |
| `--stone` | Stone | `#E0DED6` | Reviews band | ink 13.6:1, muted 4.6:1 |
| `--white` | Chalk | `#F8F7F3` | Display and strong text on night | 17.4:1 |
| `--body-d` | Chalk soft | `#CFD2C8` | Paragraph text on night | 12.2:1 |
| `--muted-deep` | Chalk muted | `#A2A59B` | Labels and secondary text on night | 7.5:1 |
| `--ink` | Ink | `#131513` | Text on bone and stone | 15.5:1 |
| `--ink-soft` | Ink soft | `#3B3F39` | Paragraph text on bone and stone | 9.1:1 |
| `--muted` | Pencil | `#5F6259` | Labels and secondary text on bone and stone | 5.3 / 4.6:1 |
| `--brass` | Brass | `#C9A46E` | Filled call button, button borders on night, rules under links | night text on it 8.0:1 |
| `--brass-light` | Champagne | `#E3C58F` | Italic accent words on night, big phone number, plus sign | 11.2:1 |
| `--cedar` | Bronze | `#7A5330` | Italic accent words on light bands, roman numerals, marks | 5.7 / 5.0:1 |
| `--rule` | Rule light | `#CFCDC4` | 2px rules on bone and stone | |
| `--rule-d` | Rule dark | `#2A2E2B` | 2px rules on night | |

**Accent rule:** brass and champagne are the only accent. They appear in italic display words, roman numerals, the 26px label dash, button borders, the filled call button, the plus sign and link underlines. No orange blocks, no accent bands, no gradients. Text on brass is night.
**Line rule:** no 1px hairlines. All rules and underlines are 2px. No shadows anywhere. `--radius: 0`.

## 5. Type
- **Display (headlines, statement, service titles, numbers, phone):** **Bodoni Moda** (variable, SIL OFL, weights 400 to 700, normal and italic, self-hosted from Google Fonts, latin subset). A Didone serif: hairline serifs, strong thick-thin contrast, an editorial voice that reads clean at large sizes.
- **Body and labels:** **Figtree** (variable, SIL OFL, weights 300 to 700, self-hosted from Google Fonts, latin subset). A quiet geometric sans that holds 17px body text and small tracked uppercase labels.
- No Inter, Roboto, Arial, DM Sans, Playfair, Fraunces, Cormorant or Instrument anywhere.

| Step | Size | Weight / tracking | Font | Where |
|---|---|---|---|---|
| Display XL (hero) | `clamp(2.85rem, 6.5vw, 5.6rem)` | 400, -0.02em, lh 0.98 | Bodoni Moda | H1 only |
| Statement | `clamp(2.5rem, 5.2vw, 5rem)` | 400, -0.02em, lh 1.02 | Bodoni Moda | "You deal with me, and only me." |
| Display L | `clamp(2.15rem, 4.4vw, 4rem)` | 400, -0.015em, lh 1.02 | Bodoni Moda | Section headlines |
| Display M (call) | `clamp(2.5rem, 5vw, 4.7rem)` | 400, -0.018em, lh 1.02 | Bodoni Moda | Closing call line |
| Row title | `clamp(1.6rem, 2.3vw, 2.1rem)` | 400, -0.01em, lh 1.1 | Bodoni Moda | Service rows |
| Fact figure | `2.125rem` | 400, lh 1 | Bodoni Moda | 25+, 5.0, 26 |
| Big quote | `clamp(1.5rem, 2.3vw, 2.3rem)` | 400, -0.01em, lh 1.3 | Bodoni Moda | Lead review |
| Phone | `clamp(2rem, 4vw, 3.4rem)` | 400, lh 1.05 | Bodoni Moda | Call band |
| Lead / body | 19px / 17px | 300, lh 1.6 / 1.7 | Figtree | Paragraphs (17px floor on every screen) |
| Small | 14.5 to 16.5px | 300 to 400, lh 1.6 | Figtree | Notes, hours, footer |
| Label | 11 to 12px | 500, 0.16 to 0.24em, uppercase | Figtree | Micro-labels, nav, buttons, attributions |

Every italic accent word is set in the italic cut of Bodoni Moda in `--brass-light` (on night) or `--cedar` (on light bands). Body text never goes below 16px; labels never below 11px (the only smaller type is the 9.5px second line of the wordmark).

## 6. Shape and space
- Square corners everywhere (`--radius: 0`). No pills, no cards, no shadows.
- Page gutter: `clamp(20px, 4.4vw, 56px)`. Content width 1300px. Section padding: `clamp(72px, 9vw, 140px)`.
- Header: 64px on phones, 80px on desktop, sticky, night with a 2px bottom rule once scrolled. Logo: brass square plus a two-line uppercase wordmark. Right side: one outlined brass call button "Call (226) 606-8019" at every width (compact 44px version on phones).
- Buttons: min-height 52px (44px in the header), padding 14px 26px, 2px border, 12px / 500 / 0.2em uppercase label, no icon. Filled brass `#C9A46E` with night text = the one primary call action; outlined brass = header call.
- Text links: 44px minimum tap height, label above a 2px underline.
- Grid: 12 columns, 24px gap on desktop; one column on phones. Breakpoints: 760px (copy columns, call-band break) and 960px (hero, statement, services, reviews, call band).
- Motion: one 700ms settle from a 14px upward offset on first view, header rule on scroll, 1.02 image scale on hover, 10px title shift on service row hover. All off under `prefers-reduced-motion`. **Content is never hidden:** opacity stays 1 in every state, the offset is a `transform` only, and the page reads whole with no script and in a straight full-page capture. Images are not lazy-loaded. The hero photo is not animated.
- Photos: three photos from the business's Google listing, each used once, one grade for the whole page (see the table below), shown at or below real pixel width, never upscaled.

## 7. Photo widths (content 1300px on desktop)
| Photo | Real px | Shown desktop | Shown 390 | Where |
|---|---|---|---|---|
| `hero-deck.jpg` | 634×447 | 518 | 350 | Hero right panel |
| `work-pergola.jpg` | 1270×1211 | 744 | 350 | Work diptych, left (7fr) |
| `work-cedar-deck.jpg` | 720×960 | 532 | 350 | Work diptych, right (5fr) |

## 8. Sections (top to bottom)
1. **Header + hero** (night): two-line wordmark with brass square, desktop nav (Work, Services, Reviews, Contact), outlined call button. Label "General contractor · Cambridge, ON" (on phones "General contractor · Cambridge"), H1 "Built by Mike, *start to finish.*", lede "Decks, fences, pergolas and basement finishing. Veteran-owned, with more than 25 years on the tools.", meta rows Hours (Mon–Fri 7 a.m. to 9 p.m. / Sat–Sun 9 a.m. to 4 p.m.) and, on phones only, Rated 5.0 from 7 Google reviews, filled brass call button "Call (226) 606-8019", text link "See the work". Deck photo on the right on desktop, below the copy on phones, visible on the first phone screen.
2. **Facts strip** (night, below hero): 25+ (years of experience) / 5.0 (Google rating from 7 reviews) / 26 (photos of his work on Google), with 2px rules. Stacked list on phones; three columns with vertical 2px rules on desktop.
3. **Recent work** (night): label, headline "Recent work, *in Mike's own photos.*", one-line note, one bottom-aligned 7/5 diptych (slatted cedar pergola + cedar privacy deck). No captions.
4. **Statement** (bone, type-led): label in the left column; "You deal with me, *and only me.*"; two-column copy on desktop; signed line (veteran, Guelph Ave).
5. **What Mike builds** (bone): label, headline "Decks, fences, *and the rooms inside.*", note, five wide rows (i to v, numeral beside the title on phones too) with serif titles and copy, one closing call line.
6. **Google reviews** (stone): label, full-width headline "What owners say *once the job is done.*", one big Bodoni quote (Tonya) and two side quotes (Olga, Anne) with first name and "Google review" under each, link to all 7 reviews.
7. **Call band** (night): label "Get a price", "Call Mike. *Tell him what you want built.*" (forced break on phones), the phone number as a big champagne serif link, hours.
8. **Footer** (night): brand and line, Address with directions, Hours, Facebook and Google links, base line.

## 9. Headline
**Built by Mike, start to finish.**
Sub-line: "Decks, fences, pergolas and basement finishing. Veteran-owned, with more than 25 years on the tools."

## 10. Refinements after lock (made from critic faults during passes 1 to 5)
- Pass 2: brass-light deepened from `#E6CB97` to `#E3C58F`; the filled call button changed from brass-light to brass `#C9A46E` with night text (pass 3); photo set cut from six to three (dropped the winter deck, the door-heavy steps, the basement interior and the pergola-underside detail); statement photo removed, statement made type-led; reviews restructured to a full-width headline; rating row added to the phone hero.
- Pass 3 to 5: hero photo changed to the valley deck and cropped lower; label changed to the Google category + town; service-row links reduced from five to one closing call line; mobile service numerals set beside the titles; call-band mobile break; footer "Shop" renamed "Address"; reviews spacing tightened on phones; "25+" plus set in Figtree 600.
- Pass 6 (client review fix round, re-scored by a fresh panel): removed the opacity rule from the reveal (transform-only 14px offset, so the page reads whole with no script and in a straight full-page capture); removed `loading="lazy"` so all photos show in a straight capture; statement heading changed from "start to finish" (it echoed the hero) to "You deal with me, and only me."; third fact changed from "7 days / Open every week" to "26 / Photos of his work on Google"; removed the square "M / CAMBRIDGE" badge (added pass 5) because the listing has no photo of Mike.

## 11. Banned list (checked before every pass)
No purple gradients, no fake reviews or metrics, no pill buttons, no vague hero text, no scroll-animation overload, no emoji icons, no em dashes, no date stamps, no placeholder or system labels, no numbered nav, no cream + serif + terracotta, no dark + neon, no bento grid, no 1px hairlines. No "Unlock, Seamless, Transform, Cutting-edge, Elevate". No Inter, Roboto, Arial, DM Sans, Playfair, Fraunces, Cormorant, Instrument.
