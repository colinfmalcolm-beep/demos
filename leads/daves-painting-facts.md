# Dave's Painting & Renovations: facts, photo pass, reference, design lock, QA and critics

Record for looks/daves-painting/new/. Facts checked 2027-01-02. Built 2027-01-02. Pass 4 state (two photos).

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
| F9 | Drywall | New drywall, mudding, taping, priming, repairs including patches and water damage | Google listing service list, own photos, Gary Camara review |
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
| F22 | Exterior painting and siding | HELD. Rests on the listing service list and one photo (pg-08) only; the owner has not confirmed it. Not shown since pass 2 | Google listing, own photo |

No working website exists, so the build went ahead. Nothing is invented: no prices, years, owner names, insurance, warranties or towns beyond F11.

## 2. Photo pass

The shop's own Google Business Profile photos, downloaded at 1200 px wide maximum. Four files are saved in looks/daves-painting/raw/: photo-02, photo-03, photo-06 and photo-08. The rejected photos (photo-01, photo-05, photo-07) and the unused photo-04 were reviewed and not kept. No stock, no AI filler, no upscaling. One grade, strength 0.8 (starters/photo-grade.mjs). Scores are out of 10 (pass 1 scored out of 30; re-scaled and re-judged for this record).

Pass 4, on owner instruction: the drywall photo-03 was dropped from the page and its assets were removed (fewer photos beats a weak one). raw/photo-03.jpg stays in the repo as the source record, unused. Recent work now carries the stairwell alone.

| File | Real px | Score | Trade fit | Decision | Shown at | Coverage at DPR 2 |
| --- | --- | --- | --- | --- | --- | --- |
| photo-06 day room | 1200x1600 (verified) | 9 | High: finished interior paint, trim, chandelier | USED, hero. Desktop whole frame 0,0 1200x1600 (hero-1200/600, 3:4). Phone band 0,250 1200x900 (hero-phone-1200/600, 4:3) | 600 px at 1440, 528 at 1200, 504 at 1024, 537 at 768 and 699, 350 at 390, 335 at 375 | 2.00x to 3.58x |
| photo-02 stairwell | 1200x1600 (verified) | 8.5 | High: painted walls, white trim, dark rail | USED, Recent work. Desktop wide crop 0,300 1200x800 (work-hall-wide-1200/600, 3:2). Phone tall crop 63,84 1074x1432 (work-hall-1074/537, 3:4) | 600 px at 1440 and 1200, 519.7 at 1024, 456.8 at 900, 537 at 768 and 699, 350 at 390, 335 at 375 | 2.00x to 3.21x |
| photo-03 drywall | 1200x736 (verified) | 8 | High on its own, but dark, cluttered and 175 px tall on phones | DROPPED in pass 4. Assets removed; raw kept as source record, unused | none | n/a |
| photo-08 exterior | 1200x900 (verified) | 6.5 | Mid: unclear scope, owner unconfirmed | HELD | none | n/a |
| photo-04 basement | not kept | 6 | Mid: air mattress and paint tray in frame | UNUSED | none | n/a |
| photo-01 | not kept | n/a | Stock splash image, not the shop's work | REJECTED | none | n/a |
| photo-05, photo-07 | not kept | n/a | Collages | REJECTED | none | n/a |

No photo reaches 2880 px wide, so the hero is a notched photo block, not full-bleed. Every used image is at most half its crop width (1200 px crop, shown up to 600 CSS px), so every image is 2.00x or better at DPR 2. The hero block is keyed to the viewport height so it fits the first screen: at 1440x900 it is 600x800 and the hero is exactly 900 px tall.

Coverage on the live page at DPR 2 (pass 4 critics, Chromium):

| Width | Hero | Recent work |
| --- | --- | --- |
| 1440 | hero-1200 on 600 = 2.00x | wide-1200 on 600 = 2.00x |
| 1200 | hero-1200 on 528 = 2.27x | wide-1200 on 600 = 2.00x |
| 1024 | hero-1200 on 504 = 2.38x | wide-1200 on 519.7 = 2.31x |
| 900 | hero-1200 on 450 = 2.67x | wide-1200 on 456.8 = 2.63x |
| 899 | hero-phone-1200 on 537 = 2.23x | work-hall-1074 on 537 = 2.00x |
| 768 | hero-phone-1200 on 537 = 2.23x | work-hall-1074 on 537 = 2.00x |
| 699 | hero-phone-1200 on 537 = 2.23x | work-hall-1074 on 537 = 2.00x |
| 390 | hero-phone-1200 on 350 = 3.43x | work-hall-1074 on 350 = 3.07x |
| 375 | hero-phone-1200 on 335 = 3.58x | work-hall-1074 on 335 = 3.21x |

Phone note: below 900 px the hero switches to the 4:3 band and Recent work is one column, heading above the tall 3:4 frame. At 900 px and up Recent work is one 5/7 split: heading bottom-aligned at the left, wide 3:2 frame at the right.

## 3. Reference

UNION (unionconstruction.ca), Awwwards Site of the Day, 18 September 2021, live when checked 2027-01-02. Note in docs/references/daves-painting.md; row in docs/references-index.md. Copied the look only: type-led black first screen, monumental wordmark (about 1340 px wide, about 300 px tall at 1440), small fact columns, giant phone as display type at the close. Runners-up: Aebele Interiors, The Fitouter, Jova Construction. No code, copy, photos or logo taken.

## 4. Design lock

- Direction: E typographic / brand-led, F asymmetric supporting. Hero is a notched 3:4 photo block beside the giant wordmark, not full-bleed.
- Type: Schibsted Grotesk 800 (display), IBM Plex Sans 400 and 600 (body), self-hosted woff2, OFL licences in assets/fonts/.
- Palette: cut-in black #0E1012, pale steel #CBD1DB on black, wall white #F4F0E8, greige #DDD5C8, slate #1B2A35 footer, accent sky #2E6FA8 (Call button, the sky mark at the top of What Dave does, phone underline, Address and Hours labels, links), hover sky #265F92.
- Rhythm: black / wall white / greige / black / wall white / slate. Seams are ground changes only. No hairlines, no cards, no numbers, no motion, no JavaScript.
- Sections: 1 Hero (black): top bar, kicker Painter, Milton, giant Dave's, Painting & Renovations, one line, sky Call button, 5.0 from 66 Google reviews; 3:4 photo block right, up to 600 px wide (the whole 1200x1600 frame, 2.00x at DPR 2), 800 px tall at 1440x900, height keyed to the viewport (calc((100svh - 96px) * .75)) so the block fills the first screen; hero padding 76 px top, 0 bottom, grid bottom padding 20 px; hero is exactly one viewport tall at 1440x900, 1200x800 and 1024x768; bottom aligned with the copy. On phones a 4:3 band spans the gutter. 2 What Dave does (wall white): sky mark, 5/7 split, three plain service rows right, heading block centred. 3 Recent work (greige): wrap capped at 1102 px so the block is centred at 1440; one 5/7 split, heading Recent work. bottom-aligned left, stairwell photo right, wide 3:2 crop up to 600 px (2.00x, 30 px gutter to the wrap edge); one column at 900 and under, heading above, tall 3:4 crop capped at 537 px; one photo carries the band, no captions. 4 Why and review (black): 5/7 split centred vertically on desktop, heading and one sourced statement left, Gary Camara review verbatim in IBM Plex Sans 600 at 21 to 26 px right. 5 Call Dave (wall white): 7/5 split, phone as display type with 6 px sky rule under it, line and service area left; Address, Hours and Facebook right. Footer (slate): sky mark and name left, town and link row right.

## 5. Copy deck

| Slot | Final text |
| --- | --- |
| Title | Dave's Painting & Renovations \| Painter in Milton |
| Meta description | Painting, drywall, taping and popcorn ceiling removal in Milton. Dave's Painting & Renovations, rated 5.0 from 66 Google reviews. Call (905) 599-9399. |
| OG title | Dave's Painting & Renovations \| Painter in Milton |
| OG description | Painting, drywall, taping and popcorn ceiling removal in Milton. Rated 5.0 from 66 Google reviews. Call (905) 599-9399. |
| Twitter description | Same as meta description |
| OG image alt | A day room with greige painted walls, white trim and a dark ring chandelier over a slate tile floor |
| Kicker | Painter, Milton |
| H1 | Dave's / Painting & Renovations |
| Hero lead | Painting, drywall, taping and ceiling repairs. |
| Call button | Call (905) 599-9399 |
| Rating | 5.0 from 66 Google reviews |
| Hero image alt | A finished day room with greige painted walls, a white ceiling, white trim, wide windows and a dark ring chandelier over a slate tile floor. |
| What heading | What Dave does. |
| What lead | Painting, drywall and taping, from a patch to a whole room. |
| Row 1 | Interior painting. Walls, doors, trim and ceilings. |
| Row 2 | Drywall, taping and repair. New drywall, mudding, taping and priming, including patches and water damage. |
| Row 3 | Popcorn ceiling removal. The popcorn comes off. If the drywall under it needs repair, Dave fixes that too. |
| Work heading | Recent work. |
| Work image alt (one alt for both crops) | A stairwell with freshly painted grey walls, white trim and black spindles over a light oak floor. |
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

Visible word count: 229 at 1440, 218 at 375. No em or en dashes, no banned words, no exclamation marks, no non-ASCII characters, no numbers rows, no date stamps. Copy text did not change in pass 4.

## 6. QA (pass 4, live page, Chromium)

| Width | Viewport | Status | Sideways scroll | Console errors | Failed requests | Call button bottom |
| --- | --- | --- | --- | --- | --- | --- |
| 1440 | 1440x900 | 200 | none | 0 | 0 | 862 of 900 |
| 1200 | 1200x800 | 200 | none | 0 | 0 | 764 of 800 |
| 1024 | 1024x768 | 200 | none | 0 | 0 | 693 of 768 |
| 768 | 768x1024 | 200 | none | 0 | 0 | 772 of 1024 |
| 699 | 699x900 | 200 | none | 0 | 0 | 762 of 900 |
| 390 | 390x844 | 200 | none | 0 | 0 | 580 of 844 |
| 375 | 375x667 | 200 | none | 0 | 0 | 565 of 667 |

Critic pass 4 also checked 320, 360, 899, 900, 920, 1000, 1100, 1280, 1366, 1600, 1920 and 2560: no sideways scroll, 0 console errors, 0 failed requests, no non-same-origin requests. Six requests total (HTML, three woff2 fonts, two images). Weight at 1x, 1440: 169.6 KB decoded, 152.0 KB over the wire (HTML 25.7 KB decoded / 8.1 KB gzip, fonts 75.1 KB, hero-600 53.2 KB, work-hall-wide-600 15.5 KB). At DPR 2, 1440: 325.1 KB decoded, 307.4 KB over the wire. Well under 1 MB. Two images load, both at 2.00x or better at DPR 2 (see the coverage table in section 2). Every tap target at least 44 px. Body 18 px, smallest text 16 px. External links open in the same tab. No JavaScript except the JSON-LD block. Skip link to #main; focus outline 3 px sky (light sky on dark grounds). No layout shift from the work photo: aspect-ratio 3/4 is reserved on phones and tablets, 3/2 on desktop.

QA tool note: the local runner qa/dave-qa.mjs undercounts weight and its banned-word check reads a missing field; pass 4 used a fresh local runner that waits for response bodies and measured from the live page, and the copy critic reran the word, dash and banned-word checks on the live HTML (clean).

## 7. Critic passes

Independent critics (freebuff-auditor), each a separate pass over the live page.

| Pass | Design | Copy and facts | Technical | Faults found | Fixed |
| --- | --- | --- | --- | --- | --- |
| 1 | 8.4 | 8.9 | 9.2 | Work block left anchored; why grid top aligned; exterior photo weakest; no accent below hero; stale facts lines | See pass 2 |
| 2 | 9.1 | 9.2 | 9.5 | Work block left anchored; why grid top aligned; exterior photo weakest and unconfirmed; no accent below hero; stale facts; review caption note | Work wrap centred at 1102; why grid centred desktop; exterior photo and row removed, F22 held; sky Address and Hours labels; facts rewritten; caption kept as Gary Camara, Google review, September 2025 |
| 3 | 9.3 | 9.3 | 8.1 | Records only (photo px, raw list, score scale, copy deck gaps, 390 coverage, weight, figure DOM order, card height, thumb script); design notes on the tape photo and the step void | Facts corrected; figure order fixed; card height 313; thumb script checked in |
| 4 | 9.4 | 9.3 | 9.2 | Owner-ordered fixes checked: drywall photo removed with its assets; stairwell alone in Recent work (wide 3:2 at 900 and up, tall 3:4 below 900); hero block 600x800 at 1440x900, hero exactly one viewport tall at 1440, 1200 and 1024. Remaining: 233 px layout shift on phones and 358 px on tablets when the tall work photo loads (width/height attributes describe the 3:2 crop); comment typo; facts still pass 3. Design notes: at 1440 the 346 px of greige above the bottom-aligned Recent work. heading reads as caption air; tablet hero band strip (pre-existing) | Aspect-ratio reserve added (3/2 desktop, 3/4 below 900); comment typo and stale palette clause fixed; facts, QA and ledger rewritten for pass 4. Lift from pass 3 to 4: drywall photo gone, hero larger |

## 8. Open asks and limits

- Owner: wider originals (2880 px or more for a full-bleed hero, 2400 px or more for wide work photos). Facebook and Instagram photos, or originals straight from his phone, would lift coverage further and could add a second strong work photo, which would let Recent work show a pair again.
- Owner: confirm exterior painting and siding, and photo photo-08. If yes, F22 is restored and the row and photo can return.
- Owner: confirm whether years in business, WSIB, insurance, free estimates or a preferred email should be shown. None are on the page now.
- Reviewer names and text for 2026 Google reviews are not publicly fetchable while signed out; F15 and F16 are the recorded ones.
