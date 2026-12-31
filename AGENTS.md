# AGENTS.md

Read this first. It is the short entry for a builder chat. Full rules live in `docs/system/`; this file only points to them. Read time: under one minute.

## 1. What this repo is

- One-page demo sites for local shops in Guelph and area, served on GitHub Pages at `https://colinfmalcolm-beep.github.io/demos/...`.
- Every page is self-contained: local CSS, JS, fonts and images, relative lowercase paths (`./assets/...`), no hotlinks, no analytics.
- One page per shop. `robots.txt` blocks search engines. Current builds live at `looks/<slug>/new/index.html` and ship in `exports/<slug>/index.html`; older `looks/<slug>/look-N.html` trials are legacy. Never overwrite an approved page; changes go to a new version path.

## 2. Hard rules (never break)

- No fake facts: no made-up reviews, prices, ratings, hours, services or claims. Every fact traces to a named source and date.
- Own photos only: no stock, no AI images of the shop's work, no other shop's photos, no upscaling past real pixels.
- No emoji. No em dashes or en dashes in page copy. No exclamation marks in page copy. ASCII HTML.
- Banned words unless a source literally says them or they name something real: best, premier, quality, passion, luxury, state-of-the-art, top-notch, unmatched, ultimate, one-stop, "with care", "we pride ourselves", "your satisfaction is our priority", "look no further", unlock, elevate, seamless, "tailored solutions".
- Banned fonts as default: Inter, Inter Tight, Roboto, Arial, DM Sans, Playfair, Fraunces, Cormorant, Instrument. Exception only when the shop's existing brand uses that face, recorded in `ledger.md` (`05-typography-colour.md`).
- No purple gradients, pill buttons, fake metrics, vague hero copy, or captions used as labels under photos.
- Body text 16px or more. Tap targets 44px or more (48px default for primary buttons).
- Page under 1 MB (hard cap 1.5 MB, first view under 600 KB).
- Never overwrite a live page or export without a direct instruction. Improvements go to a new version path. Audit work is read-only. Never touch `looks/paradise-barbershop/template.html`.
- Never invent or claim a reference you did not open. At least 3 real, opened references per new site.
- Every section is art-directed. The whole page, not only the first screen, must pass.

## 3. Page rules

- Fixed quality principles never change; business-specific choices (palette, type, layout, photo treatment, section order, personality, navigation, content structure, conversion route) are chosen fresh for each shop (`12-quality-standard.md`). A consistent standard must never become a consistent template.
- Default patterns are banned unless the business and the reference call for them, with a one-line reason at the top of the build plan: centred hero with a button, three service cards, three testimonial boxes, 01/02/03, icon rows, feature grids, alternating image-text rows, "Why Choose Us", repeated coloured bands, filler bullets, "about" boilerplate (`06-layout-composition.md` section 3).
- Every section has a reason to exist, a named composition and a designed relationship to its neighbours. No two consecutive sections share a composition or ground; no composition or ground more than twice; at least three compositions below the first screen. Cut sections that add nothing (`06`, `02` section 4).
- Choose a presentation from `13-presentation-library.md` for each content type and write the reason. Do not use the same block for two consecutive content types.
- Copy: the owner's voice, real facts, no research provenance shown to visitors, no generic praise, no filler, no line that describes the block below it, no invented claims (`07-content-business.md` section 6).
- Critic gate: 95+/100, zero critical failures, whole-page rule met. A strong hero with a weak lower half fails (`08-critic-rubric.md`).
- Scroll test S1 to S8 passes at 1440, 1200, 390 and 375 before deploy and on the live URL (`09-technical-qa.md`).
- SEO metadata complete: title, description, canonical, Open Graph, LocalBusiness JSON-LD matching the facts record.

## 4. The goal

The shop owner recognises and trusts his own shop in 5 seconds; a customer can act in 5 more. Colin's taste (big type, one accent, empty space, a visible grid) is not the goal. What sells is the goal.

## 5. Reading order (all under `docs/system/`)

1. `README.md`: rule order, hard rules, file index.
2. `11-start-new-site.md`: the 12-step runbook. Follow it.
3. `01-workflow.md`: the 21 stages and gates.
4. Stage files as you reach them: `02-design-directions.md`, `07-content-business.md`, `13-presentation-library.md`, `03-reference-library.md`, `04-photography.md`, `05-typography-colour.md`, `06-layout-composition.md`, `ledger.md`, `10-prompt-library.md`, `09-technical-qa.md`, `08-critic-rubric.md`, `12-quality-standard.md`.
5. `14-retro-audit-2026-12-31.md` for the 31 Dec inventory, scores and replaced rules. `00-audit.md` is historical only.

Old files in `specs/`, `docs/` and `starters/` carry a pointer at the top; follow the pointer.

## 6. Deploy and checks

- Build in `looks/<slug>/` with local fonts and images, relative lowercase links, and the top page comment (facts, photos, fonts, accent sources).
- Before deploy: independent critic pass at 95+ with the whole-page rule met, scroll test passed at all four widths, technical QA passed, metadata and JSON-LD verified against the facts record.
- Commit, then push to `main` through the connected GitHub app. `git push` has no credentials in this VM and fails.
- Open the live URL with `?v=<random>` at 1440, 1200, 390 and 375 and repeat the scroll test there.
- Never edit a live page or export unless the brief says so.
