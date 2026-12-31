# AGENTS.md

Read this first. It is the short entry for a new builder chat. The full rules live in `docs/system/`; this file only points to them.

## 1. What this repo is

- One-page demo sites for local shops in Guelph and area.
- Served on GitHub Pages under `/demos/`: `https://colinfmalcolm-beep.github.io/demos/...`.
- Every page is self-contained: local CSS, JS, fonts and images, relative lowercase paths only (`./assets/...`), no hotlinks, no analytics.
- One page per shop. `robots.txt` blocks search engines.

## 2. Hard rules (never break)

- No fake facts: no made-up reviews, prices, ratings, hours, services or claims. Every fact traces to a named source and a date.
- Own photos only: no stock, no AI images of the shop's work, no other shop's photos, no upscaling past real pixels.
- No emoji. No em dashes or en dashes in page copy. No exclamation marks in page copy. ASCII HTML.
- Banned words unless a source literally says them or they name something real: best, premier, quality, passion, luxury, state-of-the-art, top-notch, unmatched, ultimate, one-stop, "with care", "we pride ourselves", "your satisfaction is our priority", "look no further", unlock, elevate, seamless, "tailored solutions".
- Banned fonts: Inter, Inter Tight, Roboto, Arial, DM Sans, Playfair, Fraunces, Cormorant, Instrument. Pick a face for a reason (`05-typography-colour.md`).
- No purple gradients, pill buttons, fake metrics, vague hero copy, or captions used as labels under photos.
- Body text 16px or more. Tap targets 44px or more (48px default for primary buttons).
- Page under 1 MB (hard cap 1.5 MB; first view under 600 KB). One page.
- Never overwrite a live page or export without a direct instruction. Audit work is read-only. Never touch `looks/paradise-barbershop/template.html`.
- Every new site gets at least 3 real, opened references. Never invent a reference.

## 3. Page rules (Colin's 30 December brief)

- The entire page is art-directed, not just the first screen. Every section has a job and a named composition chosen for its content.
- No default information dumps. The D1 to D10 patterns (`06-layout-composition.md` section 3) are not banned, but each needs a written reason in the page composition plan.
- No two consecutive sections share a composition or a ground. No composition or ground appears more than twice. At least three different compositions appear below the first screen.
- Every seam between sections has a deliberate transition (`06-layout-composition.md` section 4).
- The last section closes the page: it is the visit/contact conclusion with the primary action and hours once. The footer confirms identity and details; it does not repeat the full contact block.
- Present each information type in a way that suits it (`07-content-business.md` section 4). Plan the whole page first (`02-design-directions.md` section 5). Build only what is in the plan.
- The scroll test is a hard gate before deploy and again on the live URL (`09-technical-qa.md` section 3). Pass: S1 to S8 pass at 390 and 1440, the critic scores whole-page composition 9/12 or more, and no category 9 auto-fail is present. Any failure goes back to the plan, gets redesigned and is re-tested.

## 4. The goal

The shop owner recognises and trusts his own shop. A customer can act in seconds. Design taste is a tool, not the goal.

## 5. Reading order

Start with `docs/system/README.md` (rule order, hard rules, file index). Next open `docs/system/01-workflow.md` to see the 21 stages and their gates. Then read each stage file in the order below and open it when you reach that stage.

Stage files in first-use order, all under `docs/system/`:

`02-design-directions.md` -> `07-content-business.md` -> `03-reference-library.md` -> `04-photography.md` -> `05-typography-colour.md` -> `06-layout-composition.md` -> `ledger.md` -> `10-prompt-library.md` -> `09-technical-qa.md` -> `08-critic-rubric.md` -> `11-start-new-site.md`

`00-audit.md` only when you need the reason a rule changed. Old files in `specs/`, `docs/` and `starters/` have a pointer at the top; follow the pointer.

Which file belongs to which stage, all under `docs/system/`:

| Stage | File |
|---|---|
| 1 Discovery and selection | `02-design-directions.md` |
| 2 Business research | `07-content-business.md` |
| 3 Competitor research | `03-reference-library.md` |
| 4 Photo collection and assessment | `04-photography.md` |
| 5 Content collection | `07-content-business.md` |
| 6 Design strategy | `02-design-directions.md`, `ledger.md` |
| 7 Reference selection | `03-reference-library.md` |
| 8 Type and colour | `05-typography-colour.md`, `ledger.md` |
| 9 Content plan and page composition plan | `07-content-business.md`, `02-design-directions.md`, `06-layout-composition.md`, `10-prompt-library.md` |
| 10 Build | `06-layout-composition.md`, `10-prompt-library.md` |
| 11 Interactions | `06-layout-composition.md` |
| 12 Desktop refinement | `10-prompt-library.md` |
| 13 Mobile refinement | `06-layout-composition.md`, `10-prompt-library.md` |
| 14 Accessibility | `09-technical-qa.md` |
| 15 Performance | `09-technical-qa.md` |
| 16 Independent criticism | `08-critic-rubric.md`, `10-prompt-library.md` |
| 17 Corrections | `08-critic-rubric.md`, `10-prompt-library.md` |
| 18 Scroll test (hard gate) | `09-technical-qa.md`, `06-layout-composition.md`, `10-prompt-library.md` |
| 19 Deploy | `09-technical-qa.md` |
| 20 Final QA | `09-technical-qa.md`, `10-prompt-library.md`, `ledger.md` |
| 21 Presentation to the owner | `11-start-new-site.md` (Step 12) |

## 6. Deploy

- Build into `looks/<shop>/<name>/` or the path the brief gives. Include local fonts and images, relative lowercase links, and the top page comment with facts, photo, font and accent sources. Stage 19 copies the shipped page to `exports/<slug>/` when the brief asks for it.
- Before deploy: critic pass at 85+ with every category minimum met and whole-page composition 9/12+, scroll test passed, technical QA passed.
- Commit, then push to `main` through the connected GitHub app (the GitHub file-commit tool, `GITHUB_COMMIT_MULTIPLE_FILES`). `git push` has no credentials in this VM and fails.
- Wait for GitHub Pages, then open the live URL with `?v=<random>` at 1440, 768 and 390, and repeat the scroll test there.
- Never edit a live page or export unless the brief says so.
