# Website production system

The working system for one-page demo sites for local businesses in Guelph and area. Updated 31 December 2026.

## What changed, and which old rules are replaced

This upgrade answers Colin's verdict: the pages are clean but too alike, some feel AI-made, the hero gets most of the attention and the lower half fills space. The full replacement table is in `14-retro-audit-2026-12-31.md` section 5. The short list:

| Old rule | New rule |
|---|---|
| Pass 85/100, 9 categories with minimums, category 9 Technical in the score | Pass 95/100, 7 categories (visual identity 20, layout 20, type 15, photography 15, business fit and conversion 15, copy 10, mobile 5), no category minimums, zero critical failures, whole-page rule: a weak lower half fails the page whatever the hero earns (`08-critic-rubric.md`) |
| Default information dumps D1-D10 "not banned, each needs a justification in the plan" | Default patterns B1-B12 banned unless the business and the reference call for them, with a one-line reason at the top of the build plan (`06-layout-composition.md` section 3). Positive techniques named (`06` section 1) |
| Direction from a scorecard or archetype menu | Pre-build design strategy from the business's trade, customers, brand, photos, strongest services, competition, conversion goal and personality, then direction (`02-design-directions.md` section 1) |
| Banned fonts dropped in the audit but kept in AGENTS | Banned as default (Inter, Inter Tight, Roboto, Arial, DM Sans, Playfair, Fraunces, Cormorant, Instrument); allowed only when the shop's existing brand uses that face, recorded in the ledger (`05-typography-colour.md`) |
| 3+ references, narrow screenshot note | New reference method from Awwwards, Godly, SiteInspire, Land-book, Behance and studios; 10 fields per note including motion; 30+ opened references across beauty, home services, trades, food and hospitality, local service; sorted by industry and design characteristic (`03-reference-library.md`) |
| Photo score only | Photo score plus art direction against the intended screen; hero chosen by composition (24+/30, 4+/5 fit, subject whole at 1440, 1200, 390, 375); varied proportions and placement (`04-photography.md`) |
| Copy rules: banned words, no dashes | Owner's voice; no research provenance shown to visitors; no generic praise, filler, block-describing lines or invented claims; no em dashes or en dashes, no exclamation marks, no emoji (`07-content-business.md` section 6) |
| 12-column ledger, no repeat check | Extended ledger: business name, industry, display and body font, palette, archetype, hero composition, gallery arrangement, service presentation, visual identity, reference sites, plus the do-not-repeat check (`ledger.md`) |
| QA widths 1440, 768, 390 | Named required widths 1440, 1200, 390, 375; added keyboard, focus visible, contrast, 44px taps, links and anchors, real pixels, font loading, no sideways scroll, DPR 2, no-JS, reduced motion, performance, SEO metadata and LocalBusiness JSON-LD matching the facts record (`09-technical-qa.md`) |
| 13 prompts tied to the 85 rubric | 12 ready prompts, including pre-build strategy, photo and crop, copy deck, page composition plan, master design, page build, critic with the new rubric, technical QA and scroll test (`10-prompt-library.md`) |
| Five-look sets | One page per shop. Current builds live at `looks/<slug>/new/index.html`; shipped pages at `exports/<slug>/index.html`; older `looks/<slug>/look-N.html` trials are legacy and are not a model. Approved pages are never overwritten; changes go to a new version path (`11-start-new-site.md`) |

New files: `12-quality-standard.md` (fixed principles versus business-specific choices), `13-presentation-library.md` (2 to 5 ways to present each content type), `14-retro-audit-2026-12-31.md` (inventory, scores, ranked plan, replaced rules). Rewritten: `00` banner only, `01`, `02`, `03`, `06`, `08`, `09`, `10`, `11`, `ledger`, this README. Edited: `04`, `05`, `07`, `AGENTS.md`. `00-audit.md` is now historical and is not a rule source.

## Rule order

1. Colin's hard rules (below).
2. The shop's verified facts ledger.
3. This folder, `docs/system/`.
4. Old files in `specs/`, `docs/` and `starters/`. Superseded files carry a note at the top naming the new file.

## Hard rules that never change

- No fabricated reviews, prices, ratings, hours, services or claims. Every fact traces to a named source and date.
- No stock photos shown as the shop's work. No AI images of their work. No upscaling a photo past its real pixels.
- No emoji. No em dashes or en dashes in page copy. No exclamation marks in page copy. ASCII HTML.
- Banned words unless a source says them verbatim or they name something real: best, premier, quality, passion, luxury, state-of-the-art, top-notch, unmatched, ultimate, one-stop, "with care", "we pride ourselves", "your satisfaction is our priority", "look no further", unlock, elevate, seamless, "tailored solutions".
- Banned fonts as default: Inter, Inter Tight, Roboto, Arial, DM Sans, Playfair, Fraunces, Cormorant, Instrument. Exception only when the shop's existing brand uses that face, recorded in the ledger (`05-typography-colour.md`).
- No purple gradients, fake metrics, pill buttons, vague hero copy, or captions used as labels under photos.
- Body text 16px or more. Tap targets 44px or more (48px default for primary buttons).
- Own photos only. Page under 1 MB (hard cap 1.5 MB, first view under 600 KB).
- Never overwrite a live page or export without a direct instruction. Audit work is read-only.
- Every new site gets at least 3 real, opened references. Never record or claim a reference you did not open.
- Every section is art-directed. The whole page, not only the first screen, must pass the critic and the scroll test.

## Files: what to read, and when

| Stage | Read this | What it gives you |
|---|---|---|
| Start here, any new shop | `11-start-new-site.md` | The runbook: 12 steps, prompts and tools for each |
| Why rules changed (31 Dec 2026) | `14-retro-audit-2026-12-31.md` | Inventory of all 41 active pages (37 businesses, including the six 31 Dec new-system builds), scores against the new rubric, ranked improvement plan, full replaced-rules table |
| Fixed versus business-specific | `12-quality-standard.md` | The quality standard: fixed principles, business-specific choices, 5-second tests, swap test, lower-half test |
| Whole job, start to finish | `01-workflow.md` | 21 stages, deliverables, exit gates, how the 95-point gate works |
| Pre-build design strategy | `02-design-directions.md` | Strategy block, directions A to H, anti-repetition, page composition plan template |
| References | `03-reference-library.md` | Method, gallery status, 60+ opened references on five industry shelves plus studios, characteristic index, trade starting points |
| Photos | `04-photography.md` | Score, art direction, hero by intended composition, crops, sizes, one grade |
| Type and colour | `05-typography-colour.md` | Type with character, banned-font exception, scale, colour method, pairing and palette repeat checks |
| Layout and sections | `06-layout-composition.md` | Positive techniques, hero patterns 1-11, banned default patterns B1-B12, block library, composition and rhythm, transitions, motion |
| Facts and copy | `07-content-business.md` | Facts ledger, section checklist, copy standards, customer priorities, source rules |
| Presenting information | `13-presentation-library.md` | 12 content types, 3 to 5 options each, choose and record rules |
| Judge the page | `08-critic-rubric.md` | Five lenses, the 100-point rubric (95 pass), 10 critical failures, whole-page rule, fault format |
| Check the build | `09-technical-qa.md` | Required widths 1440, 1200, 390, 375; L, S, A, T, I, FT, P, C, F, E, D checks; scroll test S1 to S8; report template |
| Prompts | `10-prompt-library.md` | Ready prompts for each step |
| Record choices across shops | `ledger.md` | Extended design ledger and do-not-repeat check |
| Historical record | `00-audit.md` | The 30 Dec audit; superseded rules, kept for the record only |

Old files in this repo that are now pointers:

| Old file | Replaced by |
|---|---|
| `specs/good-ai-web-process.md` | `01-workflow.md`, `02-design-directions.md`, `08-critic-rubric.md` |
| `docs/look-brief.md` | `01-workflow.md`, `02-design-directions.md`, `07-content-business.md` |
| `docs/critics-protocol.md` | `08-critic-rubric.md` |
| `docs/design-sources.md` | `03-reference-library.md` |
| `starters/README.md` (rules only) | Rules now in this folder; shared parts stay valid where they fit |

Still valid and not replaced: `references/bank2.md` and `references/bank2.json` (architecture shelf), `docs/references-index.md` and `docs/references/` (earlier notes and screenshots), `tools/photo`, `tools/shot`, `tools/ci`, `starters/` parts.

## The system in ten lines

1. Find the shop with real photos or real facts. No supply, no demo.
2. Build the facts ledger first. No invented facts.
3. Score and art-direct the photos against the intended screen. The hero is chosen by composition, not pixel count.
4. Write the pre-build design strategy from this business's evidence, then pick ONE direction. Check the ledger for repeats.
5. Open 3 to 5 real references, write the principles to adapt, map each to a section.
6. Pick type and colour from the shop's evidence; check repeats; record the block.
7. Write the copy deck in the owner's voice and plan the whole page: every section has a reason, its own composition and a chosen presentation from the library. Default patterns need a one-line reason at the top.
8. Build one page, desktop and mobile together, with local assets, SEO metadata and JSON-LD that matches the ledger.
9. Independent critic scores the rendered page with the 100-point rubric: 95+, zero critical failures, whole-page rule met. Then the scroll test S1 to S8 at 1440, 1200, 390 and 375 before deploy.
10. Technical QA, deploy through the GitHub app, check the live URL, show the owner on a phone.

## Source of truth for facts

Facts come from the Google Business Profile listing, the shop's own website, its booking page, or the owner directly. Every fact records its source URL and date. When sources disagree, the owner's own site and booking page win for services, prices and hours; the listing wins for name, address, phone and reviews. Write the conflict down. Never resolve a conflict by guessing.
