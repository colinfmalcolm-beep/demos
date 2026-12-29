# Mike's Renovation & General Contracting: one-page demo

A one-page demo site to show the owner. **It is not published, nothing was sent to anyone, and no one was contacted.** Export only.

- Live demo files: `index.html` + `assets/`
- Publishable zip: `mikes-renovation-demo.zip` (open `index.html` at the zip root)
- Style sheet: `docs/STYLE.md`
- Reference screenshot: `docs/reference-constructions-by-lucas.png`
- Review screenshots (pass 6): `docs/screenshots/`

To view: open `index.html` in a browser, or serve this folder (`python3 -m http.server`) and open `http://localhost:8000`. It is a static page with no build step and no external requests (fonts are local).

---

## 1. Verification first: the lead notes were wrong on town and trade

The lead notes said "renovation business in the Guelph area". We pulled the Google Business listing for the exact name and phone.

| Field | Verified value | Source |
|---|---|---|
| Business name | **Mike's Renovation & General Contracting** | Google Business Profile (place ID `ChIJDalF9ZeJK4gRhPlQhbGFFBg`, CID `1735158753936865668`) |
| Phone | **(226) 606-8019** (matches the lead note exactly) | Google listing |
| Address | **190 Guelph Ave, Cambridge, ON N3C 1A6** | Google listing; ProScore; Chamber of Commerce; CambridgeToday |
| Town | **Cambridge, Ontario**, not Guelph. "Guelph Ave" is a street in Cambridge (Preston area) | Google listing; Facebook page ("Proudly serving Cambridge, Ontario, and surrounding communities") |
| Google category | **General contractor** | Google listing |
| Real trade | **Decks, fences, railings, cedar pergolas and privacy screens** (the work in every usable photo and in the reviews), plus **basement finishing, kitchens, bathrooms, flooring, tile, trim and custom carpentry** (Facebook posts and reviews) | Google reviews; Google photos; Facebook page; Yelp service list ("Deck construction, deck repair, deck design, deck replacement") |
| Google rating | **5.0 from 7 reviews**, all 7 at five stars | Google listing; ProScore; Ontario Home Renovations Directory |
| Google photos | 26 on the listing; 10 load at full resolution; we used 6 | Google listing photo gallery |
| Hours | **Mon–Fri 7 a.m.–9 p.m.; Sat–Sun 9 a.m.–4 p.m.** | Google listing |
| Website | **None live. Google lists only https://facebook.com/mikesrgc.** `mikesrgc.net` is dead (no response) | Google listing; curl test 2026-12-28 |
| Owner | **Mike Romanowicz** (page itself says only "Mike") | TrustedPros company profile (main contact); LinkedIn profile "Mikes renovation and general contracting" |
| Experience | **"Over 25 years"** / "30+ years" on Facebook; TrustedPros says year established 2000 | Facebook page; TrustedPros |
| Veteran | **"Proudly Canadian Armed Forces Veteran-Owned"** | Facebook page |
| Not offered | **Plumbing.** On Ricky Patel's Google review the owner replied: "I do not do plumbing as I am not licensed to do so." That review is excluded from the page | Google listing owner response |

**Result:** the name and phone match the lead exactly, so we built. The town (Cambridge, not Guelph) and the trade (general contractor, strongest in decks and fences) were corrected to the listing. Nothing on the page claims Guelph.

### Google reviews used (verbatim, from the listing on 2026-12-28)
- **Tonya Haevens** (fence): "Talk about quality work and efficiency! I couldn't be happier with the fence that Mike built at our home. The price I was quoted was what I paid. There weren't any extra charges or hidden fees." Full review also says Mike kept her informed start to finish and she will call him for further work inside and out. The page quotes the first sentences verbatim and drops the rest.
- **Olga Vigil** (double deck): "We are so happy and impressed with the job Mike did in our backyard… His attention to detail really shows!" (trimmed with an ellipsis; the full review also praises his vision, speed and politeness).
- **Steve Matassa**: "Mike does excellent work, efficiently and on time, definitely recommend him."
- **Anne Stolp** (tiling, flooring, building rooms, fences and decks): read but not quoted on the page.
- **Ricky Patel** (plumbing, garage door): **not used**. The owner replied that it was the wrong company and that he is not licensed for plumbing.
- Two more reviews sit behind "See more reviews" on Google and were not opened.

---

## 2. Photos: six of the business's own Google photos, each used once

All six are from the Google Business Profile photo gallery, downloaded at original size (`=s0`), one grade for the whole page (mild contrast +3%, small warmth, shadows lifted 2%), cropped 20 to 30% (details in `docs/STYLE.md`). No stock, no AI, no upscaling: every photo is shown at or below its real pixel width on both 1440 and 390.

| File | Google photo | Original px | Shown px (1440 / 390) | Where |
|---|---|---|---|---|
| `hero-pergola.jpg` | Cedar pergola + slatted privacy screen (Nov 2023) | 2048×1536 | 1440 / 390 | Hero |
| `work-deck-railing.jpg` | Cedar deck, black aluminium railing, valley view | 960×720 | 753 / 350 | Work, top left |
| `work-cedar-deck.jpg` | Cedar privacy deck with black balusters, brick house | 720×960 | 420 / 168 | Work, top right |
| `work-cedar-steps.jpg` | Cedar landing, steps and railing at a back door (Nov 2023) | 5312×2988 | 753 / 350 | Work, bottom left |
| `work-winter-deck.jpg` | Cedar railing, bench, snow | 5312×2988 | 420 / 229 | Work, bottom right |
| `services-pergola.jpg` | Cedar pergola roof frame and beam braces (Dec 2021) | 2048×1536 | 420 / 350 | Services column detail |

Cut at photo selection: a finished-basement photo (empty pale room, read like a listing photo in every critic pass), a small 719 px fence photo, a covered-deck shot with grey sky, and a distant backyard shot. They are still on the Google listing.

---

## 3. Reference and look

- **Reference: https://constructionsbylucas.com.au/** (Constructions by Lucas, a Melbourne carpenter doing decking, fencing, pergolas and renovations). Screenshot: `docs/reference-constructions-by-lucas.png`.
- Why: it opens on one full-bleed photo of real work with a very large, very light geometric sans (Geist 300, tight tracking) over it; the page switches between near-black and light grey full bands with square corners, no cards and no shadows; the only small marks are mono uppercase micro-labels and wide service rows.
- What we copied: the ground switch, the light display type over real photos, the micro-labels, the square blocks, the restraint. What we did not copy: their words, logo or green.
- Our locked look (full detail in `docs/STYLE.md`): Geist Light on ink `#121512` and stone white `#EFEEE9`, one cedar-orange `#E3541B` action colour used only on the call button, the rating stars and 10px marks; square corners; 2px rules, never 1px hairlines; six sections: hero, who you're hiring, recent work, what Mike builds, Google reviews, call band + footer.
- Fonts: Geist and Geist Mono (variable, SIL OFL), self-hosted from the `geist` npm package v1.3.1.

---

## 4. Critic passes (fresh five-critic panel each pass, screenshots only)

Each pass used five new agents who saw only the 1440 and 390 screenshots, the 390×664 first screen and the reference screenshot. They did not see code. Pass score = lowest of the five. Art director holds a veto: the gate needs the art director at 9.5 or more.

| Pass | Art director (veto) | Shop owner | Trend watcher | Photo + copy | Stranger | **Pass score** | Gate 9.5 |
|---|---|---|---|---|---|---|---|
| 1 | 8.3 | 9.1 | 9.0 | 8.2 | 9.2 | **8.2** | no |
| 2 | 9.0 | 9.3 | 9.1 | 8.9 | 9.4 | **8.9** | no |
| 3 | 9.2 | 9.4 | 9.3 | 9.1 | 9.4 | **9.1** | no |
| 4 | 9.3 | 9.4 | 9.5 | 9.4 | 9.5 | **9.3** | no |
| 5 | 9.5 | 9.5 | 9.5 | 9.4 | 9.5 | **9.4** | no |
| 6 | **9.6** | 9.5 | 9.5 | 9.5 | 9.5 | **9.5** | **yes** |

### What changed each pass
- **Pass 1:** first full build. Fixed the desktop H1 missing its space, the featured review collapsing to a 30-character column, the mobile wordmark wrapping to three lines, tap targets under 44px, the landing-photo crop.
- **Pass 2:** rebuilt the hero crop and shade, cut the facts block to three facts and turned the veteran point into a plain signed line, removed the Outside/Inside tags, made the services a side-heading layout, trimmed the featured review to verbatim opening sentences, split the reviews into one big and two side quotes, moved the call band onto its own paper ground, made the top-bar call a quiet link so only one orange block shows on the desktop hero, switched all copy to typographic apostrophes.
- **Pass 3:** re-cut the hero (right-edge clutter gone), bottom-aligned the work diptychs, moved the veteran line into the left column, moved the reviews link into the side column, replaced the orange full stop with a square mark, tightened the mobile rating.
- **Pass 4:** removed the basement photo after five critics flagged it, added the winter-deck photo, shortened the intro headline to "You deal with me, start to finish.", re-cut every work photo (no BBQ cover, no roof strip, no tarp), tightened the mobile facts, gave the services column a note and call line.
- **Pass 5:** added the cedar-pergola detail photo and a solid call button to the services column, moved the reviews link into the side column, top-aligned the desktop work grid, added a right-edge falloff to the desktop hero, rebalanced the footer columns.
- **Pass 6:** re-cut the hero to bring back the pergola roofline, matched the work diptych heights (full-height privacy deck, square winter tile, tighter landing), tightened the services pergola crop, replaced the body-style text link in services with a real button, added air to the mobile top bar and made "See the work" clearer.

### Strongest thing
The hero lockup on both sizes: "Built by Mike" in Geist Light with the square orange mark, one orange call block, the 5.0 from 7 Google reviews, and on a 390×664 screen the name, trade, town, rating and call button all inside the first screen.

### Weakest thing left (blocking)
The photo set, not the design. Every critic in pass 6 said the page could not reach Awwwards Site of the Day level because the hero is a real but unstyled phone snapshot (sunlit window and hosta at the right of the headline) and the set has no single "wow" architectural frame. The fix is better photos from Mike (see below), not more polish.

### Phone first-screen check (390×664)
Name ✓ (top bar + H1), what he does ✓ ("Decks, fences, pergolas and basement finishing in Cambridge, Ontario."), rating ✓ ("5.0 (7 reviews)" in the top bar), phone ✓ and call button ✓ ("Call Mike: (226) 606-8019"), all above the fold. Measured: H1 244–348px, sub-line 370–424px, call button 446–510px.

---

## 5. Facts the owner must confirm before a real site goes live

Copy and facts to check with Mike at the visit. Items marked **bold** change the page.

1. **Town and service area.** The business is in Cambridge. The page says "Cambridge, Ontario and the towns around it". Ask which towns he actually serves (Kitchener, Waterloo, Guelph, Paris, Puslinch, Hespeler/Preston?) and name them.
2. **Years in business.** Facebook says "over 25 years" in one post and "30+ years" in another; TrustedPros says established 2000. The page says "25+" and "more than 25 years". Confirm the number.
3. **Owner name.** The page only says "Mike". Directories and LinkedIn say Mike Romanowicz. Confirm whether to show the surname.
4. **Veteran status.** Page says "Canadian Armed Forces veteran". Source: one Facebook post. Confirm.
5. **The five services and the materials.** Decks (pressure-treated, cedar, composite), fences and gates, pergolas and covered decks, basement finishing ("framing, drywall, flooring, trim and pot lights"), kitchens/bathrooms/trim. Sources: Facebook posts, reviews and the Google photos. Confirm the list, the material claims and "pot lights".
6. **No plumbing, electrical or gas claims.** The page makes none. The owner's own Google reply says he is not licensed for plumbing. Confirm how those trades are handled (licensed subs?) before anything is added.
7. **The working promises in the intro and services note:** "I build it myself", "No crews you've never met", "No surprise on the invoice", "Five things Mike builds most weeks". These come from the reviews and his Facebook voice, not from his own words quoted anywhere. Confirm or soften.
8. **What calling gets you.** The page says "Get a price" and "Call Mike. Tell him what you want built." It does **not** say free estimate, written quote, call or text, or same-day reply, because none of that is verified. If true, one line in the call band will help.
9. **Hours.** Page uses the Google hours: Mon–Fri 7 a.m.–9 p.m., Sat–Sun 9 a.m.–4 p.m. Yelp shows different weekend hours (9:00–9:30 a.m.). Confirm.
10. **The address.** 190 Guelph Ave, Cambridge, ON N3C 1A6 is the Google listing address. Confirm it is the right one to publish, and whether customers come there or it is mailing only.
11. **The six photos.** Confirm each is Mike's own job, done around Cambridge, and that he is happy for them to be used. Then ask him for **daylight, landscape phone photos shot near a window: finished decks, a fence (the listing has no strong fence photo), a finished basement with furniture in it, and the front of the business.** Better photos are the one thing that lifts this page further.
12. **The three quoted reviews.** Tonya Haevens, Olga Vigil (trimmed), Steve Matassa. Confirm he is comfortable showing the names. Ricky Patel's review is excluded because the owner replied it was the wrong company.
13. **Facebook page.** The only live web presence is facebook.com/mikesrgc; mikesrgc.net is dead. Confirm the Facebook page is current and whether he wants a domain and email.
14. **Insurance / WSIB.** Not claimed on the page. Yelp says "fully insured". Confirm before adding.

---

## 6. Code checks done (pass 6)
- No console errors, no failed requests, no sideways scroll at 1440 or 390.
- Every link and button is at least 44×44px at both widths.
- Six images, each shown at or below its real pixel width (see table in section 2).
- Body text 17px; smallest label 12px; contrast: ink on stone white 15.7:1, muted on stone white 5.9:1, chalk on ink 16.3:1, chalk-60 on ink 8.0:1, ink on cedar orange 4.9:1.
- Banned-word, em-dash, banned-font and placeholder scan: clean.
- Fonts: Geist and Geist Mono load from `assets/fonts/` (self-hosted).
- Reduced-motion setting respected; skip link, landmarks, alt text and focus outlines present.
- JSON-LD lists the verified name, phone, address, hours and 5.0/7 rating.

## 7. What is in this folder
```
index.html                         the page
assets/css/style.css               tokens and layout (values locked in docs/STYLE.md)
assets/js/main.js                  one small reveal-on-scroll effect
assets/fonts/                      Geist-Variable.woff2, GeistMono-Variable.woff2
assets/img/                        six graded photos from the Google listing
docs/STYLE.md                      locked style sheet
docs/reference-constructions-by-lucas.png   reference full-page screenshot
docs/screenshots/                  1440-full.png, 390-full.png, 390x664-first.png (pass 6)
README.md                          this file
mikes-renovation-demo.zip          the same site, zipped for publishing
```
