# AM Building Solutions, rebuild facts

Record for the rebuild at `looks/am-building/rebuild/`, built and published 2027-01-01, with a fix pass the same day (section 8). Every fact used on the page is listed with its source. Items the owner still has to confirm are in section 2.

## 1. Confirmed facts

| Ref | Fact used | Value | Source and date |
|---|---|---|---|
| F1 | Legal name, trade name | AM Building Solutions & Services LTD, trading as AM Building Solutions | Google Maps listing (place ID `ChIJZQa94qqbK4gRhGr345ozcsY`), read 2027-01-01; own site footer (ambuildingservicesandsolutions.com) |
| F2 | Address shown | 20 Taggart St Unit 5, Guelph, ON N1L 1M5 | Google Maps listing, place ID above. Photo p11 shows the shopfront and number 20. Own site lists 16 Glenholm Drive: open, see section 2 |
| F3 | Phone | +1 226-979-7721, shown as (226) 979-7721 | Google Maps listing; own site; directories agree |
| F4 | Hours | Monday to Friday 9 a.m. to 5 p.m.; Saturday and Sunday closed | Google Maps listing; own site; directories agree |
| F5 | Rating | 4.9 from 30 Google reviews | Google Maps listing snapshot (data as of 2026-11-05). The old five-look set recorded 31 on 2026-12-30: open, see section 2 |
| F6 | Services | Kitchens, bathrooms, basements, whole-home renovation, custom cabinets and lockers, quartz countertops | Google listing categories (General contractor, Countertop store, Kitchen supply store); listing photos p06, p10, p12, p14; reviews F11 to F13 (cabinets, quartz countertop, kitchen, three bathrooms, flooring, fireplace); prior look |
| F7 | Service area | Guelph, Ontario. "Call to ask about your address." | Listing city and address. Wider area not confirmed: open, see section 2 |
| F8 | Email | ALI-MANSOUR86@HOTMAIL.COM | Own site ambuildingservicesandsolutions.com, read 2027-01-01 |
| F9 | Website | https://www.ambuildingservicesandsolutions.com/ | Google Maps listing; own site |
| F10 | Coordinates | 43.5616172, -80.2056818 | Google Maps listing, used in JSON-LD |
| F11 | Review 1 | Scott Hogewoning, Google review, 29 December 2025 | Google Maps listing review snippet, trimmed with three dots |
| F12 | Review 2 | Dave Lohnes, Google review, 9 December 2022 | Google Maps listing review snippet; also on own site. Trimmed with three dots |
| F13 | Review 3 | Sarah Johnston - Alloa PS (1457), Google review, 21 May 2022 | Google review mirrored on chamberofcommerce.com; name spelled as posted. Trimmed with three dots |

Copy rules applied: body text 16px or more, the word "quality" is not used, no dashes, no emoji, no numbered rows, no invented claims. "reccommend" in F13 is the customer's own spelling and is left verbatim.

### Reviews, verbatim as shown on the page

1. Scott Hogewoning, Google review, December 2025 (posted 29 December 2025):
   "AM recently completed our full home renovation, and the results exceeded our expectations. The project included a complete kitchen remodel, three fully renovated bathrooms, new flooring throughout the entire home, a new fireplace with beautiful tile work..."
2. Dave Lohnes, Google review, December 2022 (posted 9 December 2022):
   "Ali and his team were amazing to work with. Their attention to detail, creative design ideas and professionalism was incredible. Ali and his team completed a major kitchen/main floor renovation and ensured everything stayed on track and on budget..."
3. Sarah Johnston - Alloa PS (1457), Google review, May 2022 (posted 21 May 2022):
   "Ali and his team assembled and installed cabinets and installed quartz countertop for our kitchen remodel. AM Building Solutions were great to work with and very professional and knowledgeable. Ali paid attention to detail and ensured that everything about the project was on time and on budget. We highly reccommend AM Building Solutions for your remodelling needs..."

Other reviews on the listing (for example Jen Lush) were read and left out. Three are enough for the page.

## 2. Open items for the owner

1. **Address conflict.** Google Maps and the shopfront photo show 20 Taggart St Unit 5, Guelph, ON N1L 1M5. The company's own site lists 16 Glenholm Drive. The page uses the Taggart Street address. Ask the owner which address is the public one; if 16 Glenholm Drive is correct, update the address, the directions link, the JSON-LD and the visit section.
2. **Review count.** Google Maps snapshot shows 4.9 from 30 reviews (data as of 2026-11-05). The old look set recorded 31 on 2026-12-30. The page uses 30. Confirm the current count and update the hero proof line and JSON-LD `reviewCount` together.
3. **Service area.** Only Guelph is confirmed. The page says "Guelph, Ontario. Call to ask about your address." Confirm whether Kitchener, Waterloo, Cambridge or other towns are served, then widen the visit line and JSON-LD `areaServed`.
4. **Holiday hours.** Only regular hours are confirmed (Mon to Fri 9 to 5). The page gives no holiday hours and no after-hours line.
5. **Email.** The email comes from the own site and is a personal Hotmail address. Confirm the owner wants it shown as a mailto link and in JSON-LD.
6. **Permits, warranty, founding year, project prices.** None are confirmed, so none appear on the page.
7. **Photo consent.** The five photos are public Google Maps listing photos of the shop's own work and premises. Confirm the owner is happy for them to appear on this page.

## 3. Reference research

Five award-winning or high-standard renovation and builder sites were opened in Chromium at 1440x900 and 390x844 on 2027-01-01. Screenshots and extracted styles were saved in the QA folder (`qa/refs/` in the chat workspace, not part of the repo). No reference code, wording or photos were copied.

| Site | URL | Why considered | Taken | Not taken |
|---|---|---|---|---|
| **ALBO Renovations (winner)** | https://alboreno.com/ | Toronto design-build renovator, same trade and region; clear split first screen, concrete facts, call number in the top bar, work, services, reviews | Palette, fonts, two-tone headline stack, square flat buttons, phone block, section order | Split 60/40 hero layout, awards strip, costs, process, before/after, FAQ, quote form |
| Vetta Design & Build | https://vettabuild.ca/ | Toronto and GTA builder; framed exterior photo with a shared edge, plain process language | Framed photo with a shared edge, plain process wording | Cream ground, Cormorant Garamond serif, luxury wording, stock video |
| AllHaus | https://moderncraftaz.com/home-az/ | Awwwards Nominee, September 2026; full-bleed dark home photo | Full-bleed photo confidence | Luxury tone, missing phone and hours, thin Helvetica uppercase |
| NYC Renovation | https://nycrenovation.com/ | Awwwards Nominee, May 2025; full-bleed kitchen hero with dark scrim and white square button | Kitchen hero with a dark scrim and a white square action | SEO template length, star badges, claim wording |
| Owings Brothers Contracting | https://owingsbrothers.com/ | Awwwards Nominee, 2018; proof beside the work | Proof beside the work | Dated header, yellow accent, wording |

### Winner: ALBO Renovations, https://alboreno.com/

Why it won: it is the closest match to AM Building Solutions in trade and region (design-build renovation in southern Ontario), it puts the phone number, a plain statement of what it does and real project photography ahead of everything else, and its type and colour feel current without luxury filler. The other four either lean on a look that would copy badly (cream serif, dark luxury, SEO template) or have weaker first-screen facts.

What ALBO does on its home page: a white top bar with navigation and a navy phone block at right; a 60/40 split first screen with a two-line display headline in the left panel (first line orange, second line navy), four checkmarked facts, one short paragraph, two square buttons side by side, and a finished kitchen photo in the right panel; then an awards strip, a project grid, service rows, an about block, a review list, a costs block, a process block, before and after, FAQ and a quote form.

Taken into the rebuild:

- **Palette:** white `#FFFFFF` ground, navy `#0F1A27` ink, deep orange `#E24D0C` from ALBO's filled button (darkened to `#B53D07` here for AA contrast for small text and the filled button), light orange `#FF793F` for the headline accent and the light button on the navy scrim, pale steel `#EEF1F5` for the reviews band. Values read from ALBO's computed styles.
- **Fonts:** Clash Display 600 and 700 for display and buttons (ALBO sets Clash Display at 49px on its h1); a grotesk for body (Anderson Grotesk on ALBO, Satoshi 400 and 700 here). Both families are self-hosted woff2 in `assets/fonts/`, copied from the repo's Fontshare set in `looks/video-set/assets/fonts/`; licence note in `assets/fonts/LICENSE-fontshare.txt`.
- **Hero composition:** ALBO's left-aligned two-tone headline stack with facts and paired square actions, adapted to the brief's full-screen rule as a full-bleed kitchen photo cover with the type stack over a navy scrim. The white top bar with the navy phone block at right follows ALBO.
- **Section order:** ALBO runs hero, proof, work, services, about/story, reviews, process, visit close. Used here: hero, work, services (navy band), reviews (pale steel), visit close, footer.
- **Button shape:** square, 0px radius, flat fill, generous side padding; a second outlined square button beside the filled call button.
- **Type scale:** h1 set at 44px to 84px, buttons 18px, body 17px (raised from ALBO's 15.75px button face to meet the 16px rule).

## 4. Photo sweep and score sheet

Every photo on the public Google Maps listing was swept on 2027-01-01. Full-size originals were read from the listing URLs (`=s0`). Old look crops (max 1800px wide) were rejected and replaced by the full listing originals.

| Listing photo | Real pixels | Content | Verdict |
|---|---|---|---|
| p10 | 5471x3647 | Black kitchen with marble waterfall island, tall black cabinets, three pendants, arched window | **Kept. Hero (desktop, phone slice and OG).** Largest and strongest photo, over 2000px wide, so the full-screen hero is allowed |
| p12 | 5176x3456 | White kitchen with marble-look backsplash, gas range, gold pulls | **Kept. Work, kitchens** |
| p14 | 7958x5311 | Bathroom with freestanding tub, tiled shower, glass enclosure, shutters | **Kept. Work, bathrooms** |
| p06 | 4032x3024 | Wall of light wood lockers with upper cupboards and drawers | **Kept. Work, cabinets and lockers** |
| p11 | 3024x4032 | Shopfront on Taggart Street, number 20, black awning | **Kept. Visit photo** |
| p08 | same as p10 | Duplicate of p10 | Rejected, duplicate |
| p05 | 3000x4000 | Dining room, plain, dark corners | Rejected, weaker subject |
| p03 | 1080x1154 | Powder room, video mute icon visible, capped at 1080px | Rejected, overlay icon and low resolution |
| p17 | 682x714 | Fireplace | Rejected, below 800px |

Output files (webp except the JPG open graph image). No output is wider than its crop, nothing is upscaled, each crop removes 25 percent of the source area, except the cabinets recrop at 28 percent (limit 20 to 30 percent), and one grade (strength 1) is used on every photo. Source URLs and sha256 hashes are pinned in `tools/am-building/build-assets.mjs`.

| Use on page | Source | Real pixels | Crop and focus | Output sizes | Bytes |
|---|---|---|---|---|---|
| Hero desktop (full-bleed right/bottom of the cover, 100svh) | p10 | 5471x3647 | 4738x3158 at 367,220 (25% area), focus 50,45 | 2400x1600, 1600x1066, 900x600 | 115 KB, 59 KB, 25 KB |
| Hero phone (picture under 900px) | p10 | 5471x3647 | tall slice 1685x3647 at 1455,0, focus left | 1170x2532, 780x1688, 560x1212 | 93 KB, 46 KB, 26 KB |
| Work, kitchens | p12 | 5176x3456 | 4483x2993 at 347,232 (25% area), focus 50,50 | 1400x935, 1000x668, 700x467 | 50 KB, 32 KB, 20 KB |
| Work, bathrooms | p14 | 7958x5311 | 6892x4599 at 480,392 (25% area), focus 45,55 | 1200x801, 800x534, 560x374 | 38 KB, 20 KB, 12 KB |
| Work, cabinets and lockers | p06 | 4032x3024 | 3421x2566 at 0,182 (28% area removed), focus 0,39.74. Right edge pulled in 341px (8.5 percent of the source width) from the first crop so the blue chair leaves the frame; locker wall and drawer stack stay in view | 1000x750, 700x525, 480x360 | 64 KB, 31 KB, 15 KB |
| Visit, shopfront | p11 | 3024x4032 | 2619x3492 at 203,259 (25% area), focus 50,48 | 800x1067, 560x747, 400x533 | 137 KB, 66 KB, 34 KB |
| Open Graph and Twitter image | p10 | 5471x3647 | 1200x630 from the graded p10 25% box | og.jpg 1200x630 | 57 KB |

Images total 19 files, about 0.94 MB. Each is shown at or below its file width; `sizes` picks a file at or above the CSS slot. The shopfront photo is in a 420px column on desktop and about 88vw on phones, so its 800px file covers 2x on phones and 1.9x on desktop.

## 5. Page structure

- One page at `looks/am-building/rebuild/index.html`, no JavaScript, so reduced motion needs no special handling (checked with `prefers-reduced-motion: reduce`).
- Top bar: brand at left, anchor nav (Work, Services, Reviews, Visit) in the middle, navy phone block at right. On phones the nav hides and brand plus phone block stay.
- Hero (100svh photo cover): h1 "Kitchens and bathrooms. Whole homes too.", lead, address and hours only (20 Taggart St Unit 5, Guelph; Mon to Fri, 9 a.m. to 5 p.m.) with no list markers, Call and See the work buttons, proof line "4.9 from 30 Google reviews". On phones up to 760px the h1 sets in three lines: "Kitchens and" / "bathrooms." / "Whole homes too." (34.5px at 375, 35.88px at 390).
- Work: kitchens and bathrooms side by side, then cabinets and lockers as a wide row.
- Services: navy band, ruled six-row list, call button and one line.
- Reviews: pale steel band with a header row like Work (eyebrow, heading left, intro at right: "Three customers wrote about a full home, a kitchen and kitchen cabinets."), then the lead quote in 7 columns on the left and the two shorter quotes stacked in 5 columns on the right, each with its byline. Quote type 22px (side) to 34px (lead). At 390 the order is heading, intro, quotes.
- Visit: address, directions link, hours, where we work, online, call and email actions, shopfront photo.
- Footer: navy, brand, anchor links, legal name and address, phone and hours.
- Two hairlines only: top of the services list and top of the footer.
- Metadata: title 49 characters, description 143 characters, robots noindex nofollow, canonical, Open Graph and Twitter card with 1200x630 og.jpg, `HomeAndConstructionBusiness` JSON-LD (parses; name, phone, email, address, geo, hours, areaServed, aggregateRating, image, sameAs).

## 6. QA record

Run on 2027-01-01 in Playwright Chromium against a local server; script and screenshots in the chat QA folder (`qa/check.mjs`, `qa/report.json`, `qa/shots/p-*-top.png`, `p-*-full.png`). Each width was checked for sideways scroll, text under 16px, taps under 44px, images shown wider than their file, one h1, single-word last lines, console errors and failed requests.

| Width | Sideways | Text under 16px | Taps under 44px | Image too wide | h1 | Single-word last lines | Errors | axe violations |
|---|---|---|---|---|---|---|---|---|
| 1440x900 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 |
| 1200x800 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | not run |
| 1024x768 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | not run |
| 768x1024 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | not run |
| 699x900 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | not run |
| 390x844 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 |
| 375x667 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | not run |
| 360x780 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | not run |

First-screen fit (headline, call action, proof line and header phone all within the viewport height): passed at 1440x900, 1200x800, 1024x768, 768x1024, 699x900, 390x844, 375x667 and 360x780. At 375x667 the two hero buttons stack and the proof line sits at 639px of 667px.

No JavaScript and `prefers-reduced-motion: reduce`: page loads with 0 animations and full content. Screenshots at every width were viewed: no sideways scroll, no overlap, no clipped text. Fixes made during QA: brand mark spacing between "AM" and "Building Solutions"; brand `aria-label` removed (axe label-content-name-mismatch); phone hero tightened so the proof line and call button fit the 375x667 first screen.

Fix pass 2027-01-01: local and live checks were repeated at the seven widths; results and numbers are in section 8.

## 7. Build and ship

- Asset builder: `tools/am-building/build-assets.mjs` (downloads the five pinned listing photos, checks sha256, crops, grades, writes webp sets, og.jpg, favicon.svg, copies fonts, writes the licence note). One-shot workflow `.github/workflows/am-building-rebuild.yml` ran it on GitHub Actions, committed the generated assets to `main`, then removed its own workflow file from `main`.
- Live URL: https://colinfmalcolm-beep.github.io/demos/looks/am-building/rebuild/
- Fix pass 2027-01-01: commit 37b8b993e1a4e3a64cdc2c6290c2e5380ae7542e on `main`, from workflow commit 10b313859bd6d75accd5e4cb473aa601640158d9 (run 53120676283, success). The workflow rebuilt the assets from the pinned sources, committed, and removed itself from `main`.
- Legacy five-look set (`looks/am-building/look-1.html` to `look-5.html`) and its assets were not touched.
- Ledger: later publishes had dropped the Tortuga Landscaping (rebuild) and AM Building Solutions (rebuild) active rows. Both were restored in the Active pages table of `docs/system/ledger.md` on 2027-01-01 with no other rows changed. The planned AM Building (rebuild) row still reads Planned on `main`.

## 8. Fix pass (2027-01-01)

An independent critic scored the first publish 84/100 against the 95 gate and found one critical factual fault. Six items were fixed without changing the palette, fonts, section order, hero photo or any photo other than the cabinets recrop.

| Ref | Fault | Change made |
|---|---|---|
| A1 | Reviews intro said the third review was about a basement; no review mentions a basement | Intro now reads "Three customers wrote about a full home, a kitchen and kitchen cabinets." The three reviews are unchanged (checked against commit c2a124e) |
| A2 | Reviews band left a wide empty column under the heading at 1440 and 1024 | Header row like Work (eyebrow, heading left, intro right), then the lead quote in 7 columns on the left and the two shorter quotes stacked in 5 columns on the right, each with its byline. Quote type 22px (side) to 34px (lead). At 1440 the band is 751px tall and the steel under the lead quote is 172px; at 1024 the lead gap is 371px and the band is 837px. At 390 the order is heading, intro, quotes |
| A3 | Phone h1 put "Whole" alone on a line | Phrases are kept together with nowrap spans. At 375 the h1 is 34.5px and at 390 35.88px; both set as "Kitchens and" / "bathrooms." / "Whole homes too." |
| A4 | Blue stacking chair at the right edge of the cabinets photo | p06 recropped to 3421x2566 at 0,182 (28 percent of area removed, focus 0,39.74): right edge pulled in 341px (8.5 percent of the source width) from the first crop. The chair leaves the frame; the locker wall and drawer stack stay in view. Files work-cabinets-480, 700 and 1000 (480x360, 700x525, 1000x750); no upscale; same grade |
| A5 | "desks", "vanities" and "quartz counters" were not in the record | Bathrooms service: "Tub and shower replacements, tile and full bathroom rebuilds." Cabinets service: "Locker walls and built-in cabinets fitted to the space." Kitchen caption: "White cabinets, a full-height marble-look backsplash and a gas range." Quartz service: "Quartz countertop installation for kitchen remodels." No new facts added to the record |
| A6 | Hero facts repeated the headline and lead and copied the reference's square markers | Hero facts cut to the shop address and hours only ("20 Taggart St Unit 5, Guelph"; "Mon to Fri, 9 a.m. to 5 p.m."). List markers removed |

Design point, accent colour: the shopfront awning and sign (p11) were sampled for a possible accent. Awning tan #C2A080 reads 2.43 on white and 7.21 on navy; awning dark #6E5E52 reads 6.2 on white and 2.83 on navy; sign cream #FDF0DF reads 1.12 on white; sign lettering #313B42 reads 11.45 on white and 1.53 on navy. None reaches 4.5:1 on both white and navy, so the ALBO orange stays.

QA after the fix pass, local (`qa/check.mjs`, `qa/report.json`) and live (`qa/live.mjs`, `qa/live-report.json`, `qa/shots/live-*-top.png` and `live-*-full.png`), with live file hashes matching `main`: at 1440x900, 1200x800, 1024x768, 768x1024, 699x900, 390x844 and 375x667, sideways scroll 0, text under 16px 0, taps under 44px 0, images shown wider than their file 0, h1 1, single-word last lines 0, console errors 0, failed requests 0. Live axe-core violations 0 at all seven widths. Call button, See the work button and proof line are above the fold at every width. The word "basement" is absent from the reviews section at every width. Live screenshots at every width were viewed.

Publish: fix pass commit 37b8b993e1a4e3a64cdc2c6290c2e5380ae7542e on `main`; workflow commit 10b313859bd6d75accd5e4cb473aa601640158d9, run 53120676283, success; the workflow removed itself from `main`. `docs/system/ledger.md` on `main` had lost the Tortuga Landscaping (rebuild) and AM Building Solutions (rebuild) active rows after later publishes; both were restored in the Active pages table with no other rows changed.
