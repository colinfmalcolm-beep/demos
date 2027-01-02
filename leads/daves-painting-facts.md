# Dave's Painting & Renovations: facts, photo pass, reference, design lock, QA and critics

Record for looks/daves-painting/new/. Facts checked 2027-01-02. Built 2027-01-02.

## 1. Business facts

| # | Fact | Value | Source |
| --- | --- | --- | --- |
| F1 | Name | Dave's Painting & Renovations | Google listing, Facebook page |
| F2 | Category, town | Painting (also listed as Contractor and Plasterer); Milton, Ontario | Google listing |
| F3 | Address | 875 Willingdon Crescent, Milton, ON L9T 0Z5 | Google listing, Facebook page |
| F4 | Phone | (905) 599-9399 | Google listing, Facebook page, call sheet |
| F5 | Rating | 5.0 from 66 Google reviews (shown 2027-01-02) | Google listing |
| F6 | Hours | Monday to Friday 7 AM to 6 PM; Saturday and Sunday closed | Google listing |
| F7 | Services core | Painting, drywall, taping | Facebook intro |
| F8 | Interior painting | Walls, doors, trim and ceilings | Google listing service list, own photos |
| F9 | Drywall | New drywall, mudding, taping, priming, repairs including patches and water or flood damage | Google listing service list, own photos, Gary Camara review |
| F10 | Popcorn ceilings | Popcorn ceiling removal, drywall repair under it | Google listing service list |
| F11 | Service area | Milton, Oakville, Burlington and Hamilton only | Facebook intro (the town after "G" is cut off; not claimed) |
| F12 | Website | None. The listing website field is the Facebook page | Google listing |
| F13 | Facebook | facebook.com/DavesPaintingAndRenovations/ | Google listing, search |
| F14 | Instagram | instagram.com/davespainting.reno/ | Search result |
| F15 | Review shown | Gary Camara, September 2025, verbatim: "We have called Dave's painting and renovation twice for two different projects. Dave did a great job installing drywall, mudding, fixing some drywall and painting my walls, doors and trim. Dave came when he said he would come. He worked cleanly and efficiently. I would highly recommend Dave's painting and renovation." | ProsGrade Google reviews list for this business (the signed-out Google listing hides review text and names) |
| F16 | Other review | Dave Schultz, January 2024, recorded, not shown | ProsGrade Google reviews list |
| F17 | Years in business | NOT FOUND. Not claimed | |
| F18 | WSIB, insurance | NOT FOUND. Not claimed | |
| F19 | Free estimates, prices, warranties | NOT FOUND. Not claimed | |
| F20 | Email | davespainting@contractor.net exists on the Facebook page. Not shown on the page | Facebook page |
| F21 | Owner legal name | NOT FOUND. Page says only Dave. Not claimed | |
| F22 | Exterior painting and siding | HELD. Rests on the listing service list and one photo (pg-08) only; the owner has not confirmed it. Not shown after pass 2 | Google listing, own photo |

No working website exists, so the build went ahead. Nothing is invented: no prices, years, owner names, insurance, warranties or towns beyond F11.

## 2. Photo pass

The shop's own Google Business Profile photos, saved raw in looks/daves-painting/raw/ (photo-01 to photo-08, 1200 px wide maximum). No stock, no AI filler, no upscaling. One grade, strength 0.8 (starters/photo-grade.mjs).

| File | Real px | Score | Trade fit | Decision | Shown at | Coverage at DPR 2 |
| --- | --- | --- | --- | --- | --- | --- |
| photo-06 day room | 1200x1600 | 9 | High: finished interior paint, trim, chandelier | USED, hero (desktop 3:4 box 63,84 1074x1432; phone band 63,250 1074x806) | 537 px desktop, 358 px phone | 2.00x desktop, 3.00x phone |
| photo-02 stairwell | 1200x1600 | 8.5 | High: painted walls, white trim, dark rail | USED, work hall (box 63,84 1074x1432) | 537 px | 2.00x |
| photo-03 drywall | 1200x736 | 8 | High: new drywall and taped seams | USED, work tape (box 63,28 1074x560) | 537 px | 2.00x |
| photo-08 exterior | 1200x1600 | 6.5 | Mid: unclear scope, owner unconfirmed | HELD after pass 2 | none | n/a |
| photo-04 basement | 1200x1600 | 6 | Mid: air mattress and paint tray in frame | UNUSED | none | n/a |
| photo-01 | 1200x1200 | n/a | Stock splash image, not the shop's work | REJECTED | none | n/a |
| photo-05, photo-07 | 1200 px wide | n/a | Collages | REJECTED | none | n/a |

No photo reaches 2880 px wide, so the hero is a notched photo block, not full-bleed. Every used image is capped at 537 CSS px (1074 px crop) and sits at 2.00x or better at DPR 2.

Coverage measured on the final page (qa/dave-qa.mjs, DPR 2 pass):

| Width | hero | work hall | work tape |
| --- | --- | --- | --- |
| 1440 | 2.00x | 2.00x | 2.00x |
| 1200 | 2.20x | 2.01x | 2.01x |
| 1024 | 2.38x | 2.36x | 2.36x |
| 900 | 2.71x | 2.68x | 2.68x |
| phone 390 | 3.00x | 2.87x | 2.87x |

Phone note: below 900 px the hero switches to the 4:3 hero-phone crop; work hall and work tape stack in one column, hall then tape, both 358 px wide at 390.

## 3. Reference

UNION (unionconstruction.ca), Awwwards Site of the Day, 18 September 2021, live when checked 2027-01-02. Note in docs/references/daves-painting.md; row in docs/references-index.md. Copied the look only: type-led black first screen, monumental wordmark (about 1340 px wide, about 300 px tall at 1440), small fact columns, giant phone as display type at the close. Runners-up: Aebele Interiors, The Fitouter, Jova Construction. No code, copy, photos or logo taken.

## 4. Design lock

- Direction: E typographic / brand-led, F asymmetric supporting. Hero is a notched 3:4 photo block beside the giant wordmark, not full-bleed.
- Type: Schibsted Grotesk 800 (display), IBM Plex Sans 400 and 600 (body), self-hosted woff2, OFL licences in assets/fonts/.
- Palette: cut-in black #0E1012, pale steel #CBD1DB on black, wall white #F4F0E8, greige #DDD5C8, slate #1B2A35 footer, accent sky #2E6FA8 (Call button, hero rule in sky, phone underline, Address and Hours labels, links), hover sky #265F92.
- Rhythm: black / wall white / greige / black / wall white / slate. Seams are ground changes only. No hairlines, no cards, no numbers, no motion, no JavaScript.
- Sections: 1 Hero (black): top bar, kicker Painter, Milton, giant Dave's, Painting & Renovations, one line, sky Call button, 5.0 from 66 Google reviews, 3:4 photo block right bottom aligned. 2 What Dave does (wall white): sky mark, 5/7 split, three plain service rows right, heading block centred. 3 Recent work (greige): wrap capped at 1102 px so the block is centred at 1440; stepped pair, stairwell tall left, drywall wide right bottom aligned; one column at 900 and under. 4 Why and review (black): 5/7 split centred vertically on desktop, heading and one sourced statement left, Gary Camara review verbatim in IBM Plex Sans 600 at 21 to 26 px right. 5 Call Dave (wall white): 7/5 split, phone as display type with 6 px sky rule under it, line and service area left; Address, Hours and Facebook right. Footer (slate): sky mark and name left, town and link row right.

## 5. Copy deck

| Slot | Final text |
| --- | --- |
| Kicker | Painter, Milton |
| H1 | Dave's / Painting & Renovations |
| Hero lead | Painting, drywall, taping and ceiling repairs. |
| Call button | Call (905) 599-9399 |
| Rating | 5.0 from 66 Google reviews |
| What heading | What Dave does. |
| What lead | Painting, drywall and taping, from a patch to a whole room. |
| Row 1 | Interior painting. Walls, doors, trim and ceilings. |
| Row 2 | Drywall, taping and repair. New drywall, mudding, taping and priming, including patches and water damage. |
| Row 3 | Popcorn ceiling removal. The popcorn comes off. If the drywall under it needs repair, Dave fixes that too. |
| Work heading | Recent work. |
| Why heading | Dave does the drywall and the paint. |
| Why note | Repeat customers call him back for drywall, taping, popcorn ceilings and paint. |
| Review | F15 verbatim |
| Attribution | Gary Camara, Google review, September 2025 |
| Call heading | Call Dave. |
| Line | Tell Dave the size of the room and what needs paint or repair. |
| Area | Milton, Oakville, Burlington and Hamilton. |
| Address | 875 Willingdon Crescent, Milton, ON L9T 0Z5. Get directions. |
| Hours | Monday to Friday 7 AM to 6 PM. Saturday and Sunday Closed. |
| Secondary link | Message on Facebook |
| Footer | Dave's Painting & Renovations. Painter in Milton, Ontario. (905) 599-9399, Facebook, Instagram, Back to top. |

Visible word count: 229 at 1440, 218 at 375. No em or en dashes, no banned words, no exclamation marks, no non-ASCII characters, no numbers rows, no date stamps.

## 6. QA (final page, local run 2027-01-02)

| Width | Status | Sideways scroll | Console errors | Failed requests | Phone start on first screen |
| --- | --- | --- | --- | --- | --- |
| 1440 | 200 | none | 0 | 0 | Call button bottom 806 of 900 |
| 1200 | 200 | none | 0 | 0 | 744 of 800 |
| 1024 | 200 | none | 0 | 0 | 654 of 768 |
| 768 | 200 | none | 0 | 0 | 772 of 1024 |
| 699 | 200 | none | 0 | 0 | 762 of 900 |
| 390 | 200 | none | 0 | 0 | 580 of 844 |
| 375 | 200 | none | 0 | 0 | 565 of 667 |

Every tap target at least 44 px. Body 18 px. Weight at 1x, 1440: 89 KB total (HTML, CSS, three images, three woff2 fonts), well under 1 MB. Three images load, all at 2.00x or better at DPR 2. External links open in the same tab. No JavaScript except the JSON-LD block. Skip link to #main.

## 7. Critic passes

Independent critics (freebuff-auditor), each a separate pass over the live page.

| Pass | Design | Copy and facts | Technical | Faults found | Fixed |
| --- | --- | --- | --- | --- | --- |
| 1 | 8.4 | 8.9 | 9.2 | Work block left anchored; why grid top aligned; exterior photo weakest; no accent below hero; stale facts lines | See pass 2 |
| 2 | 9.1 | 9.2 | 9.5 | C1 work block left anchored; C2 why grid top aligned; C3 exterior photo weakest and unconfirmed; C4 no accent below hero; C5 facts stale; CR-C review caption note | Work wrap centred at 1102; why grid centred desktop; exterior photo and row removed, F22 held; sky Address and Hours labels; facts rewritten; caption kept as Gary Camara, Google review, September 2025 |
| 3 | PENDING | PENDING | PENDING | PENDING | PENDING |

## 8. Open asks and limits

- Owner: wider originals (2880 px or more for a full-bleed hero, 2400 px or more for wide work photos). Facebook and Instagram photos, or originals straight from his phone, would lift coverage further.
- Owner: confirm exterior painting and siding, and the photo pg-08. If yes, F22 is restored and the row and photo can return with a wider frame.
- Owner: confirm whether years in business, WSIB, insurance, free estimates or a preferred email should be shown. None are on the page now.
- Reviewer names and text for 2026 Google reviews are not publicly fetchable while signed out; F15 and F16 are the recorded ones.
