# Business content and the facts ledger

A shop page must be complete for that shop's customers and true in every line. This file defines what to collect, where it can come from, what is required, and how to record it.

## 1. Source rules

1. Every fact traces to a source and a date read. No source, no fact.
2. Accepted sources, strongest first:
   - Owner directly (message, call, written note), with the date.
   - The shop's own website and its booking page (Booksy, Square, Fresha, Jane, OpenTable, etc.).
   - The Google Business Profile listing (name, category, address, phone, rating, review count, reviews, hours).
   - The shop's own public social posts (for services or photos; confirm with the owner when it affects money or claims).
   - A trade licence or certification register (only to verify a credential the shop claims).
3. Reviews: quote verbatim. You may trim with "..." and you may fix a line break, nothing else. Keep the reviewer's name as shown. Never write a review, never merge two reviews, never change a word to sound better.
4. Competitor sites are for customer expectations only (what a customer looks for in this trade). Never copy facts or photos from a competitor.
5. Conflicts: for services, prices and hours, the owner's own site and booking page win over the listing; for name, address, phone and reviews, the listing wins. Write the conflict and the chosen value in the ledger. Do not guess. If two sources give different hours, show the more conservative one or add "Call to confirm" only if the source itself says hours can vary.
6. If a fact cannot be found, write NOT FOUND. The page leaves it out. The design changes to fit the facts, not the other way round.
7. A year or number with no source is not allowed ("over 20 years", "hundreds of happy customers", "best in Guelph", "certified" are all banned unless a source proves it).
8. Special hours (holidays, events) appear only if the source states them, with the source date. Do not leave stale holiday notes on the page after the date.

## 2. Facts ledger

Save at `leads/<slug>-facts.md`. It is the only place facts live before they go on the page. The page comment cites it.

```markdown
# Facts: <business> (<slug>)
- Trade / category:
- Town / service area:
- Research date:
- Researcher:

| ID | Fact | Value or exact quote | Source (URL or owner, date) | Status |
|---|---|---|---|---|
| F1 | Business name | ... | listing, 2026-12-31 | verified |
| F2 | Address | ... | listing, 2026-12-31 | verified |
| F3 | Phone | ... | listing, 2026-12-31 | verified |
| F4 | Rating and count | ... | listing, 2026-12-31 | verified |
| F5 | Hours | ... | listing, 2026-12-31 | verified |
| F6 | Services | ... | own site, 2026-12-31 | verified |
| F7 | Price | ... | booking page, 2026-12-31 | verified / NOT FOUND |
| F8 | Review 1 | exact text (trimmed with ...) | listing, 2026-12-31 | verified |
| F9 | Booking link | ... | listing or owner, 2026-12-31 | verified / none |
| F10 | Area served | ... | own site, 2026-12-31 | verified / NOT FOUND |

Conflicts:
- <fact>: listing says X, own site says Y. Chosen: Y because <rule>. Date: ...
Not found (leave off the page): ...
```

Every fact placed on the page gets an ID in the HTML comment (for example: "F2 address, F4 rating, F6 services, F8 review"). This makes the final truth check quick.

## 3. Section checklist

Status for each shop: **R** = required when the fact exists, **O** = optional, **N/A** = leave out because no real fact exists. A required item with NOT FOUND is a blocker for that section: change the design or get the fact from the owner.

| Section | What it must cover | Rules |
|---|---|---|
| Identity | Business name, trade or category, town | Name as the shop writes it. Legal name only in the footer if different and confirmed. No taglines that claim what is not proven. |
| Hero promise | One concrete line: what is sold and where | Plain words. No "quality", "premier", "luxury", "passion", "best", "with care", "one crew one plan" unless it names something checkable. |
| Services | Every main service with a 1 to 2 sentence plain description | Use the shop's own service names where they exist. No invented services from a category guess. If only categories are known, say so plainly or leave out detail. |
| Prices / menu / memberships | Real prices, ranges, "free estimate", or menu items | Only real numbers or real wording ("free estimate"). If prices are not published, explain what a quote includes and how to get one. Never invent a "from" price. |
| Gallery | 3+ real photos of the shop's work or place | See `04-photography.md`. Visible controls/progress. Each photo once (hero may repeat once as a chip). |
| Reviews | 2 to 4 real Google or site reviews, trimmed to the strongest 1 to 3 sentences | Quote text 20 to 28px, byline 16px. Rating number once on the page. No stars or quote glyphs needed. No invented reviews, no summaries presented as quotes. |
| Trust signals | Rating and count, years in business, licences, insurance, warranty, memberships, brands carried | Only verified. No badges for things that do not exist. |
| Area served | Towns, neighbourhoods, radius, or "serving X and area" | Only as the shop states it. Useful for trades that travel. |
| Hours | Regular hours grouped by day range, closed days shown | Correct source and date. "Call to confirm" only when the source says hours may vary. |
| Location | Street address, unit, town, postal code, directions link | Link opens Google Maps directions to the exact address. |
| Contact | Phone (tel: link), email (mailto:) if real, booking link if real | No fake email. No contact form that goes nowhere. Phone as text where useful, tappable everywhere. |
| Booking | Real booking URL (Booksy, Square, Fresha, Jane, etc.) or booking instructions | If the shop takes bookings by phone only, say that and make the phone prominent. |
| Process | 3 to 5 real steps from first contact to finished job | Only steps the shop actually does. Useful for considered purchases. |
| FAQ | 3 to 6 real questions customers ask, factual answers | Do not invent questions to fill space. Answers may only use ledger facts. |
| Accessibility / practical notes | Parking, transit, stairs, wheelchair access, payment methods, languages | Only if the shop confirms. |
| Call to action | One primary action per screen, repeated at the end | Labels say what happens: "Call (519) 555-0123", "Book a cut", "Get directions", "Ask for a quote". No "Learn more" if the destination is not clear. |
| Footer | Name, town, address, phone, hours summary, key links | Not the name alone. |

## 4. How to present each information type

Presentation is part of the content decision, not a styling afterthought. The full presentation library is `13-presentation-library.md`: 2 to 5 composed options for services, portfolio, reviews, hours, contact, about, FAQ, location, process, prices and trust, each with when to choose it.

For each content type, pick one option from the library, write the reason in one line in the page composition plan (`02-design-directions.md` section 5), and rotate the choice between shops in the same trade (check `ledger.md`).

| Content type | Options in the library | Never the default (`06` section 3) |
|---|---|---|
| Services menu | Editorial ruled menu; indexed list with one lead photo; image-led pairs or bands; ruled rows on a colour band | Three service cards (B2), icon rows (B5), "Our Services" grid |
| Portfolio and work | Feature plus tiles; one job per screen; filmstrip; before and after pairs; contact sheet with filter | Identical portfolio cards, alternating image-text rows (B7) |
| Reviews | One large pull quote on a colour band; quotes in a narrow margin column; review inside the story; rating line plus one quote | Three testimonial boxes (B3), star walls |
| Opening hours | Ruled schedule inside the visit section; opening-status line plus schedule; horizontal day strip | A separate hours section; the same schedule twice |
| Contact and visit | Split with map or directions; presentation with the phone as display type; closing composition with the shop mark; address and schedule grid | Repeated contact block, floating CTA strip (B12) |
| About | Owner story column with a real photo; fact strip plus one sentence; owner note inside the work | "About" boilerplate (B11), "Why Choose Us" (B8) |
| FAQ | Plain stacked questions with rules; accessible accordion; questions inside the visit block | An FAQ added to lengthen or fill a thin page |
| Location and area | Address block with directions; static map panel or diagram; service-area sentence or ruled row | A live map that adds weight or fails without JS |
| Process | Ruled numbered rows; plain prose statement; step band with one real photo | Decorative 01/02/03 (B4), icon process rows (B5) |
| Prices and menu | Ruled price table or real menu list; what a quote includes; one real offer line | Price cards, fake "from" numbers |
| Trust signals | One plain line in the hero; ruled fact row; proof beside the doubt | Badge rows, repeated ratings, fake metrics |

A pattern from the default list is allowed only when the business's content and the chosen reference call for it and the build plan states a one-line reason at the top. It is never the default.

## 5. Priority by customer need

Classify the shop before deciding order and emphasis.

| Customer type | Trades (examples) | Must be in the first two phone screens | Next priority | Lower priority |
|---|---|---|---|---|
| Urgent problem | Plumber, electrician, locksmith, garage door, water damage, HVAC failure | Phone button, service list, area served, hours or response time, rating | What happens when you call, real reviews, FAQ (emergency fee, timing) | Long gallery, history |
| Considered project | Renovator, painter, roofer, landscaper, flooring, kitchen and bath | Photos of finished work, services, real reviews, area, call or quote action | Process, what a quote includes, FAQs, credentials | Menu, walk-in hours emphasis |
| Walk-in or experience | Barber, salon, nails, cafe, bakery, gym, tattoo | Photos of the place and work, hours, location, booking or call, menu or price list if real | Services list, reviews, practical notes (parking, walk-ins) | Long history, long process |
| Specialist or custom | Tattoo artist, tailor, custom furniture, bespoke builder | Portfolio by style or service, how to book or commission, starting price if real, area | Process, aftercare or care, reviews | Generic service cards |

## 6. Writing the copy

- **The owner's voice.** Write the way the owner talks on the phone, not the way a brochure or an AI assistant writes. Use the owner's own words on any point where you have them (with permission). If the owner is plain and direct, be plain and direct. If the owner is warm, be warm. Do not add a voice the shop does not have.
- **Real facts only.** Every number, name, year, price, qualification and claim traces to a ledger row. No invented reviews, prices, qualifications or claims. No research provenance shown to visitors: no "verified from Google on 31 Dec", no "source:", no ledger IDs on the page. Those live in the facts file and the HTML comment only.
- **Specific, not generic.** Name the street, the town, the trade, the service, the number, the outcome. If a sentence could be said by any shop in the trade, rewrite it or cut it.
- **No generic praise.** No "we are committed to", "customer satisfaction is our top priority", "we take pride in our work", "quality craftsmanship", "attention to detail" unless the sentence names the concrete thing done.
- **No filler paragraphs.** Every paragraph carries a fact, a reason or an action. A section with nothing to say is cut, not padded.
- **No sentences that describe the block below them.** No "Here is what we do", "Below you will find", "Read on to see", "In this section", "Let us walk you through". The content starts; the reader does not need a signpost.
- **Banned words and phrases** unless a source literally says them or they name something real: best, premier, quality, passion, luxury, state-of-the-art, top-notch, unmatched, ultimate, one-stop, "with care", "we pride ourselves", "your satisfaction is our priority", "look no further", "unlock", "elevate", "seamless", "tailored solutions".
- **No exclamation marks in page copy. No em dashes or en dashes. No emoji.** Use a period, a comma, a colon or a plain hyphen.
- Headings are specific too: "What we do" is acceptable when the list is specific; "Crafted with passion" is not.
- Buttons: verb plus what happens. Quiet secondary links are text with an underline, not a second filled block.
- Reviews: verbatim, or trimmed with "..." only. Never merged, smoothed, summarised as a quote or invented. Reviewer name as shown on the source.
- Alt text describes the image factually for someone who cannot see it: "A curly top with a high skin fade, seen from the side", not "gallery image 1" and not "best barber in Guelph".
- Numbers: write them the way the source does. Phone as shown. Hours with a.m. / p.m. or the 24-hour form the customers use.

## 7. Content gate before design is locked

Answer these in the ledger:

1. List the confirmed sections for this shop with their section numbers from section 3.
2. List every section marked N/A with the reason (NOT FOUND, not applicable to trade, owner asked to leave out).
3. Does the direction still work with the confirmed content? If a direction needs facts that do not exist (for example a menu, prices, 6 gallery photos), change the direction now, not after building.
4. Is there at least one real proof point (rating/count, review, credential, or years)? If not, the page uses a plain, confident statement and no proof block; tell Colin before building so the owner can supply one.
