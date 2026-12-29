# Mike's Renovation & General Contracting: one-page demo (rebuild 2, the DLF look)

Rebuilt from zero on 2026-12-29 at Colin's request: **"redo it on the DLF look, cleaner."** New reference study, new locked style sheet, new copy, new photo edit, new build, five fresh critic passes until the gate was met. After Colin reviewed the live page, four fixes were made (see pass 6) and a fresh five-critic panel re-scored the page.

- Live: https://colinfmalcolm-beep.github.io/demos/exports/mikes-renovation/
- Page: `index.html` + `assets/` (no build step, no external requests, fonts self-hosted)
- Publishable zip (not in the repo copy): `mikes-renovation-demo.zip` (open `index.html` at the zip root)
- Style sheet: `docs/STYLE.md`
- Reference screenshots (DLF Contracting): `docs/reference-dlf-1440.png`, `docs/reference-dlf-390.png`
- Review screenshots (pass 6): `docs/screenshots/` (`1440-full.png`, `390-full.png`, `390x664-first.png`, `1440-noscroll.png`, `390-noscroll.png`)

To view locally: open `index.html`, or serve this folder (`python3 -m http.server`) and open it in a browser.

---

## 1. Verification first (facts re-checked on the live pages, 2026-12-29)

Pulled the live Google Maps listing (CID `1735158753936865668`, place `ChIJ9alF9ZeJK4gRhPlQhbGFFBg`) in a real browser on 2026-12-29, opened its hours panel, and read the business's own Facebook page `facebook.com/mikesrgc` the same day.

| Field | Verified value | Source |
|---|---|---|
| Business name | **Mike's Renovation & General Contracting** | Google Maps listing title; Facebook page title |
| Phone | **(226) 606-8019** (+1 226-606-8019) | Google listing phone field; Facebook page; 24/7 on the page |
| Address | **190 Guelph Ave, Cambridge, ON N3C 1A6, Canada** | Google listing address field |
| Town | **Cambridge, Ontario** (Guelph Ave is a street in Cambridge) | Google address; Facebook page location "Cambridge, ON, Canada" |
| Google category | **General contractor** | Google listing category chip; Facebook: Contractor · Carpenter · Home Improvement |
| Rating and count | **5.0 from 7 reviews**, all 7 at five stars, 4 at zero | Google listing "5.0 (7)" and "5 star, 7 reviews" bar; 4 more behind "More reviews (4)" |
| Photos on listing | **26** | Google listing "26 Photos" |
| Hours | **Mon–Fri 7 AM–9 PM; Sat–Sun 9 AM–4 PM** | Google listing hours panel opened 2026-12-29 (holiday note "Hours might differ" on Dec 31 and Jan 1; page states the regular hours) |
| Website | **facebook.com only** | Google listing website field; Facebook page |
| Facebook intro (own words) | "From roof to basement, front yard to backyard — we've got your home covered! Veteran-owned with 25+ years of experience, delivering quality craftsmanship you can trust." | Facebook page intro on 2026-12-29 |
| Facebook contact | +1 226-606-8019, mikesrgc@yahoo.ca, 189 followers | Facebook page on 2026-12-29 |
| Owner | **Mike** on the page; Mike Romanowicz in directories (TrustedPros, LinkedIn) | TrustedPros / LinkedIn; page says only "Mike" |
| Veteran | **Veteran-owned**; "Canadian Armed Forces veteran" | Facebook intro ("Veteran-owned"); earlier Facebook post ("Proudly Canadian Armed Forces Veteran-Owned") |
| Experience | **25+ years** | Facebook intro ("25+ years of experience"); TrustedPros lists 2000 |
| Not offered | **Plumbing.** On Ricky Patel's Google review the owner replied: "I do not do plumbing as I am not licensed to do so." That review is excluded | Google listing owner response |

### Google reviews used (verbatim from the listing, 2026-12-29)
Each quote is a verbatim contiguous excerpt. The attribution under each is the reviewer's first name and "Google review", as the brief asks.
- **Tonya** (Tonya Haevens, fence, 3 years ago): "I couldn't be happier with the fence that Mike built at our home. The price I was quoted was what I paid." (Her full review opens "Talk about quality work and efficiency!" and adds there were no extra charges or hidden fees, and that Mike kept her informed start to finish.)
- **Olga** (Olga Vigil, backyard deck, 6 years ago): "We came to him with a general idea of what we wanted and his vision and execution was more than we imagined."
- **Anne** (Anne Stolp, tiling, flooring, building rooms, fences and decks, 7 years ago): "You can be confident that the job will be done well."
- Read but not quoted on the page: Steve Matassa ("Mike does excellent work, efficiently and on time, definitely recommend him."), shown in the Google review summary. **Ricky Patel excluded** (owner replied it was the wrong company and that he is not licensed for plumbing). The other 4 reviews sit behind "More reviews (4)" and were not opened.

---

## 2. Photos: three of the business's own Google photos, each used once

All three come from the Google Business Profile photo gallery, re-downloaded at original size (`=s0`) from the live listing on 2026-12-29, cropped and given **one grade for the whole page** (contrast +10%, saturation +5%, warm tint R ×1.03 / B ×0.965, shadows lifted 5/255). No stock, no AI, no upscaling: every photo is shown at or below its real pixel width at 1440 and at 390. No captions; `alt` text only.

| File | Google photo | Original px | Crop (fraction kept) | File px | Shown 1440 / 390 | Where |
|---|---|---|---|---|---|---|
| `hero-deck.jpg` | Raised cedar deck, black aluminium railing, valley view (g07) | 960×720 | x 34–100%, y 38–100% (41%) | 634×447 | 518 / 350 | Hero right panel |
| `work-pergola.jpg` | Cedar pergola with slatted privacy screens and privacy wall (g02) | 2048×1536 | x 9–75%, y 0–84% (56%) | 1270×1211 | 744 / 350 | Work diptych, left |
| `work-cedar-deck.jpg` | Cedar privacy deck with black balusters behind a brick house (g03) | 720×960 | none (full frame) | 720×960 | 532 / 350 | Work diptych, right |

**Rejected from the photo edit (all still on the Google listing):** the winter railing (flat grey light, matches the page's warm cedar poorly), the cedar landing and steps (half the frame is a white door and stone wall), the pergola roof-frame detail (chimney, white wall band, repeats the pergola subject), the finished basement (empty pale room, reads like a listing photo), a 719px fence photo (too small to show large), a distant lake backyard shot and a covered-deck shot with grey sky. The brief says: if the photos are weak, go type-led and use fewer. The page now uses three strong frames and lets the type carry the rest.

---

## 3. Reference and look

- **Reference: https://dlfcontracting.ca/** (DLF Contracting, Ottawa). Screenshots: `docs/reference-dlf-1440.png` and `docs/reference-dlf-390.png`.
- **What makes it work:** dark first (night `#121315` for header, hero, photo band, process, closing call band, footer), ivory and stone light bands, deep even air, square corners, no cards or shadows; Bodoni Moda Didone display with one italic champagne phrase, Figtree sans body and 11px tracked uppercase labels; hero = label, serif headline with italic accent, lede, outlined button + underlined text link, image at right, three-fact strip; full-bleed 7fr/5fr bottom-aligned diptychs on night; wide service rows with italic numeral, serif title, copy, small uppercase link; square outlined buttons; big serif closing line and big serif phone number.
- **What we took:** the night-first ground, the Didone display with one italic brass accent, Figtree body and tracked uppercase labels, full-bleed photos on night, the matched 7/5 diptych, wide roman-numeral service rows, square 2px buttons, the big serif call band, the deep airy spacing.
- **What we changed (kept Mike's, obeyed the hard rules):** no cream (cool bone `#EDECE7`, one stone band `#E0DED6`); no terracotta and no orange blocks (brass `#C9A46E` / champagne `#E3C58F` / bronze `#7A5330`); 2px rules only, no 1px hairlines; no photo captions; no 3D model, no before/after slider, no form; no DLF words; no stock or AI images.
- **Locked look:** `docs/STYLE.md`. **Fonts:** Bodoni Moda (normal + italic, variable) and Figtree (variable), SIL OFL, self-hosted in `assets/fonts/` (latin subset, from Google Fonts). No Inter, Roboto, Arial, DM Sans, Playfair, Fraunces, Cormorant or Instrument.

---

## 4. Critic passes (fresh five-critic panel each pass, screenshots only)

Each pass used five new agents who saw only that pass's 1440 and 390 screenshots, the 390×664 first screen, and the DLF reference screenshots. They did not see code and did not edit files. Pass score = lowest of the five. Art director holds a veto: the gate needs the lowest score at 9.5 or more and the art director at 9.5 or more. The gate was met on pass 5. Colin then reviewed the live page and named four fixes; they were made (nothing else changed) and a fresh panel re-scored the page as pass 6, which met the gate again.

| Pass | Art director (veto) | Homeowner on a phone | Trend watcher | Photo + copy | Five-second stranger | **Pass score** | Gate 9.5 |
|---|---|---|---|---|---|---|---|
| 1 | 9.0 | 9.2 | 9.2 | 9.0 | 9.4 | **9.0** | no |
| 2 | 9.3 | 9.4 | 9.3 | 9.3 | 9.5 | **9.3** | no |
| 3 | 9.4 | 9.6 | 9.4 | 9.5 | 9.5 | **9.4** | no |
| 4 | 9.5 | 9.5 | 9.4 | 9.5 | 9.5 | **9.4** | no (Trend) |
| 5 | **9.6** | **9.6** | **9.5** | **9.5** | **9.6** | **9.5** | **yes** |
| 6 (client fix round) | **9.5** | **9.6** | **9.5** | **9.5** | **9.6** | **9.5** | **yes** |

### What changed each pass
- **Pass 1:** first full build of the DLF look. Panel named: 173px void above the left diptych photo, weak hero photo, dangling separator in the phone label, rating missing from the first phone screen, header phone too quiet, five repeated "Ask Mike" links, reviews band too heavy, winter-deck and cedar-steps photos weak.
- **Pass 2:** swapped the hero to the valley deck; re-cropped the pergola to a 1.05 ratio so the diptych is exactly matched; dropped the winter deck, cedar steps and basement; dropped the pergola-underside statement photo and made the statement type-led; rebuilt the reviews band (full-width headline, no repeating score); added the rating row to the hero; label without a dangling dot; header phone underlined; one service call line; "7 days" fact.
- **Pass 3:** removed the last weak photo (statement detail); rebuilt the statement as label + statement + copy; restructured reviews to a full-width headline with the lead quote and two side quotes; trimmed the label to four items; deeper brass fill for the call button; hero photo visible on the first phone screen (no reveal on it, tighter hero spacing, 12px "See the work" beside the button); bigger "25+"; removed the unsupported "most weeks" claim.
- **Pass 4:** two-column statement copy to fill the band; label changed to "General contractor · Cambridge, ON"; lower hero crop (deck boards first); compact outlined call button in the phone header; bigger "25+" plus; service numerals beside titles on phones; tighter reviews; no desktop rating repeat; "Veteran-owned" kept whole.
- **Pass 5:** hero cropped again so the fold strip leads with railing and cedar decking; wider pergola crop; Figtree "25+" plus; 12px "See the work"; mobile call band breaks "Call Mike. / Tell him what you want built."; service numeral column widened; footer "Shop" became "Address"; added a square "M / CAMBRIDGE" badge and two-column statement copy; reviews spacing tightened on phones.
- **Pass 6 (client fix round, nothing else changed):** sections are no longer opacity-hidden (the reveal is a 14px upward transform only; the page reads whole with no script and in a straight full-page screenshot); removed `loading="lazy"` so every photo shows in a straight capture; the statement heading changed from "start to finish" (it echoed the hero) to "You deal with me, and only me."; the third fact changed from filler "7 days / Open every week" to "26 / Photos of his work on Google"; the "M / CAMBRIDGE" badge was cut (the Google listing has no photo of Mike). The no-scroll captures `docs/screenshots/1440-noscroll.png` and `390-noscroll.png` prove the blank bands are gone.

### Strongest thing (all passes)
The night opening run: hero lockup ("Built by Mike, start to finish." with the brass square, hours, rating and one brass call button, deck photo), the facts strip (25+ / 5.0 / 26 photos on Google) and the equal-height pergola + privacy-deck diptych flowing straight out of it. On a 390×664 phone the first screen carries the full name, phone, hours, rating, call button and the top of the deck photo.

### Weakest thing left
The look is openly a cleaner child of DLF rather than a brand Mike owns outright, and the photo set (three frames) is limited by what is on the Google listing. Pass 6 polish notes, not changed because the client asked for nothing else: the statement's right copy column ends a little higher than the left at 1440; service title v wraps to two lines on phones; the phone header button and hero button share the same label; the work-band label "Recent work" repeats the start of its headline. Fixes for a real site: more daylight landscape photos from Mike (a fence, a finished basement with furniture, the finished pergola from outside), a real logo or portrait if he has one, and shorter service title v ("Kitchens and bathrooms").

### Phone first-screen check (390×664, pass 6 measurements)
- Header with full wordmark and outlined call button: 0–66px. Label "General contractor · Cambridge": 105–121. H1: 123–212. Lede: 228–312. Hours + Rated rows: 328–410. Call button: 421–473. "See the work": 436–488. Hero deck photo: starts 501 (163px visible above the fold). Tap targets under 44px: none.

---

## 5. Facts the owner must confirm before a real site goes live

Copy and facts to check with Mike. Items in **bold** change the page.
1. **Town and service area.** The page says "Cambridge, Ontario". Ask which towns he serves (Kitchener, Waterloo, Guelph, Paris, Puslinch, Hespeler/Preston?) and name them if wanted.
2. **Years in business.** Facebook says "25+ years" in the intro and "30+ years" in another post; TrustedPros says established 2000. The page says "25+" and "more than 25 years". Confirm.
3. **Owner name.** The page shows "Mike" only; directories say Mike Romanowicz. Confirm whether to show the surname.
4. **Veteran status and wording.** The page says "Veteran-owned" and "Canadian Armed Forces veteran". Source: Facebook intro and one earlier post. Confirm.
5. **The five services and the materials.** Decks (pressure-treated, cedar, composite), fences and gates, pergolas and covered decks, basement finishing ("framing, drywall, flooring, trim and pot lights"), kitchens/bathrooms/trim. Sources: Facebook posts, reviews, Google photos, Yelp service list. Confirm the list, the material claims and "pot lights".
6. **No plumbing, electrical or gas claims.** The page makes none. The owner's own Google reply says he is not licensed for plumbing. Confirm how those trades are handled before adding anything.
7. **Working promises in the statement and services note:** "I build it myself", "No crews you've never met", "No surprise on the invoice", "Five things Mike builds". These come from the reviews and his Facebook voice, not from his own quoted words. Confirm or soften.
8. **What calling gets you.** The page says "Get a price" and "Call Mike. Tell him what you want built." It does **not** say free estimate, written quote, call or text, or same-day reply, because none of that is verified. If true, one line in the call band will help.
9. **Hours.** The page uses the Google hours: Mon–Fri 7 a.m.–9 p.m., Sat–Sun 9 a.m.–4 p.m. (Google notes holiday hours may differ). Yelp showed different weekend hours earlier. Confirm.
10. **The address.** 190 Guelph Ave, Cambridge, ON N3C 1A6 is the Google listing address; the footer labels it "Address" (not "Shop"). Confirm it is the right one to publish and whether customers visit.
11. **The three photos.** Confirm each is Mike's own job done around Cambridge and that he is happy for them to be used. Then ask for **daylight landscape photos**: a finished fence, a finished basement with furniture, the pergola from outside. Better photos are the one thing that lifts this page further.
12. **The three quoted reviews.** Tonya, Olga and Anne (first names only). Confirm he is comfortable showing the first names. Ricky Patel's review is excluded because the owner replied it was the wrong company.
13. **Facebook page.** The only live web presence is facebook.com/mikesrgc. Confirm it is current and whether he wants a domain and email.
14. **Insurance / WSIB.** Not claimed on the page. Yelp says "fully insured". Confirm before adding.

---

## 6. Code checks (pass 6)
- No console errors, no failed requests, no sideways scroll at 1440 or 390 (scroll width equals client width on both).
- Every link and button is at least 44×44px at both widths (0 small taps at 1440 and 390).
- Three images, each shown at or below its real pixel width (table in section 2); all complete.
- Body text 17px (18px lede on desktop); labels 11px or more (the only smaller type is the wordmark's 9.5px second line).
- Contrast: white on night 17.4:1, body on night 12.2:1, muted on night 7.5:1, brass-light on night 11.2:1, ink on bone 15.5:1, ink-soft on bone 9.1:1, muted on bone 5.3:1, muted on stone 4.6:1, cedar on bone 5.7:1, night on brass button 8.0:1.
- Banned-word, em-dash, banned-font and placeholder scan: clean. No 1px rules, no shadows, radius 0 everywhere.
- Fonts: Bodoni Moda (normal and italic) and Figtree load from `assets/fonts/` (self-hosted); no external requests except the Facebook and Google links.
- Content is visible with no script and in a straight full-page capture: no element is opacity-hidden in any state; the reveal is a 14px transform only; images are not lazy-loaded. Verified by the no-scroll captures (`docs/screenshots/1440-noscroll.png`, `390-noscroll.png`) and a DOM check (0 elements under opacity 1).
- Reduced-motion setting respected (offset settle, hover transforms and smooth scroll off); skip link, landmarks, alt text and focus outlines present; hero photo is not animated.
- JSON-LD lists the verified name, phone, address, hours and 5.0 / 7 rating.

## 7. What is in this folder
```
index.html                         the page
assets/css/style.css               tokens and layout (values in docs/STYLE.md)
assets/js/main.js                  header rule on scroll + one reveal on first view
assets/fonts/                      BodoniModa-Variable.woff2, BodoniModa-Italic-Variable.woff2, Figtree-Variable.woff2
assets/img/                        hero-deck.jpg, work-pergola.jpg, work-cedar-deck.jpg
docs/STYLE.md                      locked style sheet (with the pass refinements)
docs/reference-dlf-1440.png        DLF Contracting reference, full page
docs/reference-dlf-390.png         DLF Contracting reference, phone
docs/screenshots/                  1440-full.png, 390-full.png, 390x664-first.png, 1440-noscroll.png, 390-noscroll.png (pass 6)
README.md                          this file
```
Build tooling (not exported): `work/v2-grade.py` (photo grade and crops), `work/v2pass.mjs` and `work/v2checks.mjs` (screenshots and checks, including no-scroll captures), `work/orig/` (original Google photos), `work/v2passes/pass1..6/` (all pass screenshots).
