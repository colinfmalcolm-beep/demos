# Website production system

The working system for one-page demo sites for local businesses in Guelph and area.
Written 31 December 2026. It replaces the fixed one-photo template and the five-look set process.

## Rule order

When two rules disagree, the one higher on this list wins:

1. Colin's hard rules (see below).
2. The business facts ledger for the shop (verified facts only).
3. This folder, `docs/system/`.
4. Old files in `specs/`, `docs/` and `starters/`. Each old file that is superseded has a note at the top that names the new file.

## Hard rules that never change

- No fabricated reviews, prices, ratings, hours, services or claims. Every fact traces to a named source and a date.
- No stock photos shown as the shop's work. No AI-generated images of their work. No upscaling a photo past its real pixels.
- No emoji in docs, pages or chat. No em dashes or en dashes in page copy.
- No purple gradients, fake metrics, pill buttons, vague hero copy, captions used as labels under photos.
- Body text 16px or more. Tap targets 44px or more (48px default for primary buttons).
- English, plain and concrete. Docs give instructions a builder can follow, with numbers.
- Never overwrite a live page or export without a direct instruction. Audit work is read-only.
- Every new site gets at least three real, opened references. Never invent a reference.
- Every section is art-directed. The whole page, not only the first screen, must pass the scroll test before deploy (rules in `06-layout-composition.md`, scored in `08-critic-rubric.md`, tested in `09-technical-qa.md`).

## Files: what to read, and when

| Stage | Read this | What it gives you |
|---|---|---|
| Start here, any new shop | `11-start-new-site.md` | The short runbook with the order of work and the file to open at each step |
| Audit findings, why rules changed | `00-audit.md` | What the 7 live pages showed on 31 Dec 2026, what to keep, what was removed or changed, conflicts resolved |
| Whole job, start to finish | `01-workflow.md` | The 21 stages: what each stage produces, checks, and the exit gate, including the scroll test gate before deploy |
| Pick the composition | `02-design-directions.md` | Directions A to H, the selection scorecard, the page composition plan (one distinct composition per section), anti-repetition rules |
| Pick references | `03-reference-library.md` | The reference rules, the categorised library, the verified gallery sources, trade starting points |
| Choose and prepare photos | `04-photography.md` | The 10-criterion photo score, hero/gallery rules, crops, sizes, one grade |
| Choose type and colour | `05-typography-colour.md` | Type roles, scale, responsive sizing, the type shortlist, colour method, pairings to avoid |
| Plan layout and sections | `06-layout-composition.md` | First-screen patterns, section composition and rhythm, the default information dumps D1 to D10, transitions and ending, blocks, mobile, motion |
| Gather business facts | `07-content-business.md` | The facts ledger, the section checklist, how to present each information type, priorities by customer need, source rules |
| Judge the page | `08-critic-rubric.md` | The independent critic, the 100-point rubric (85 pass, category minimums, whole-page composition), failure conditions, the required criticism format |
| Check the build | `09-technical-qa.md` | Separate pass/fail checks: viewports, the whole-page scroll test S1 to S9, links, contrast, images, speed, taps, deploy |
| Ask the model to do a step | `10-prompt-library.md` | 13 standalone prompts, each with its inputs and output shape, including the page composition plan and the final scroll test |
| Record choices across shops | `ledger.md` | The type, direction and colour ledger so two shops in one trade do not get the same page |

Old files in this repo that are now pointers to the files above:

| Old file | Replaced by |
|---|---|
| `specs/good-ai-web-process.md` | `01-workflow.md`, `02-design-directions.md`, `08-critic-rubric.md` |
| `docs/look-brief.md` | `01-workflow.md`, `02-design-directions.md`, `07-content-business.md` |
| `docs/critics-protocol.md` | `08-critic-rubric.md` |
| `docs/design-sources.md` | `03-reference-library.md` |
| `starters/README.md` (rules only) | Rules now in this folder; the shared parts stay valid where they fit |

Still valid and not replaced: `references/bank2.md` and `references/bank2.json` (the live architecture and renovation shelf, re-checked 31 Dec 2026), `docs/references-index.md` and `docs/references/` (82 saved gallery screenshots and notes), `tools/photo`, `tools/shot`, `tools/ci`, `starters/` parts.

## The system in ten lines

1. Find the shop. Pick shops with at least one strong photo source.
2. Build a facts ledger before any design. No invented facts.
3. Score the photos. The best photo at full size is not automatically the hero.
4. Pick ONE direction from A to H with the scorecard. Do not build five full pages.
5. Pick three or more opened references. Write the principle to adapt from each.
6. Pick type and colour from the shop's evidence. Record both in `ledger.md`.
7. Plan the whole page before building: first screen at 390 and 1440, then one distinct composition per section with its seams and transitions. No two consecutive sections share a composition or ground. No default information dump (`06-layout-composition.md` section 3).
8. Build one page, desktop and mobile together, with motion from the small toolkit only.
9. An independent critic scores the rendered page with the 100-point rubric. 85 passes, every category minimum is met, whole-page composition scores 9/12 or more. On the finished page run the scroll test S1 to S8 at 390 and 1440 before deploy.
10. Run the technical checklist, deploy, check the live URL, then show the owner on a phone.

## Source of truth for facts

Facts come from the Google Business Profile listing, the shop's own website, its booking page, or the owner directly. Every fact in the ledger records the source URL and the date read. When sources disagree, the owner's own site and booking page win for services, prices and hours; the listing wins for name, address, phone and reviews. Write the conflict down. Never resolve a conflict by guessing.
