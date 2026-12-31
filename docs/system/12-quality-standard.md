# Universal quality standard

One standard for every page: existing, rebuilt or new. It sets the quality bar, not a look.
A consistent standard must never become a consistent template.

Read this with `06-layout-composition.md`, `08-critic-rubric.md` and `14-retro-audit-2026-12-31.md`.

## 1. The two kinds of decision

Every choice on a page is either a fixed quality principle or a business-specific choice.
Do not mix them. A fixed principle is never traded for a look. A business-specific choice is never copied from a house style.

### 1.1 Fixed quality principles (the same bar for every page)

| Principle | What good looks like | It fails when |
|---|---|---|
| Hierarchy | The eye goes name and offer, then proof, then action, in that order on a phone and on desktop. Size, weight, position and contrast agree. | Everything is big, or everything is small. The action competes with the headline. |
| Intentional typography | Faces chosen from the shop's evidence (sign, lettering, interior, product, owner's brand), with a clear job for each role. Display type has character. Body text is 16px or more and easy to read. | A default pairing (big serif on cream, heavy caps on black, Inter or DM Sans everywhere) with no link to this shop. |
| Composition | Every screen and every section is composed: an idea, a focal point, deliberate proportion, alignment and edges. Elements interact (share an edge, overlap, sit on one grid). | Centred blocks stacked with equal gaps. Type in one half and a photo in the other with nothing between them. |
| Photography | Real photos of this shop's work, place or people, chosen and cropped for the screen they sit on; subject complete; no clutter; sharp at display size; one grade. Photos vary in proportion and placement. | Upscaled, soft, stock, AI, other shops' work. The same photo in the same box on every page. |
| Whitespace | Space has a job: it separates, frames, or lets a photo or a statement land. | Equal 100px gaps between every section, or empty space replacing missing information. |
| Natural copy | The owner's voice, specific, plain, true. Short sentences. Real facts, real names, real services, real limits. | Generic praise, filler paragraphs, a sentence that describes the block below it, research notes shown to visitors. |
| Consistent identity | One visual language from the first screen to the footer: type roles, colour roles, accent logic, photo grade, edge and motion behaviour. | A new face, colour, treatment or button style appears below the first screen. |
| Clear customer journey | A stranger can answer in 5 seconds: what is this, where, what do I do next? Every section moves them closer to the action. | The page is a poster with no next step, or a list of facts with no order. |
| Excellent mobile | Designed at 375 and 390 first: art-directed crop, readable type, 44px taps, one clear action, no sideways scroll, no covered content. | Desktop shrunk down. Taps too small. A photo in a tall box with empty bands. |
| Whole-page cohesion | Every section has a reason to exist, a composition chosen for its content, and a designed relationship to its neighbours. The last section closes the page. | A strong hero and a weak lower half of lists, cards, bands or information-filling. |
| Accessibility | Real HTML text, one h1, landmarks, visible focus, contrast, keyboard use, alt text, no-JS reading, reduced motion. | Text in images, hidden focus, motion that cannot be stopped, content gated by script. |

### 1.2 Business-specific choices (different on every page)

| Choice | Comes from | Recorded in |
|---|---|---|
| Palette | Shop evidence: sign, front door, awning, vehicle, interior, product, existing brand, the two strongest photos | `ledger.md` and page comment |
| Type | The shop's lettering style and the job the page does; never the last shop's pairing | `ledger.md` and page comment |
| Layout | The customer's job, the photo supply and the chosen direction or archetype | Pre-build design strategy and page composition plan |
| Photo treatment | The photos themselves: crops, proportions, placement, one grade | Photo plan and page comment |
| Section order | What the customer must know first to act | Page composition plan |
| Personality | Evidence from the owner, the place and the trade; not a mood board | Pre-build design strategy |
| Navigation | Page length and number of real destinations; 2 to 5 anchors or none | Page composition plan |
| Content structure | Real facts that exist for this shop; nothing else | Facts ledger and content plan |
| Conversion route | How this trade's customers actually act: call, book, walk in, directions, quote, estimate | Pre-build design strategy |

## 2. The five-second tests

A page passes only when a real person can do both:

1. **Owner test.** The shop owner opens the page and sees their own shop in 5 seconds: its name, its work, its place, its personality. If the page could be any shop in the trade, it fails.
2. **Customer test.** A stranger on a phone can say what the shop sells, where it is, and the next step in 5 seconds, and can act within 5 more.

## 3. The swap test

Ask: could this page, this section, or this block sit in another shop's page unchanged?
If yes, it is not finished. Change its content, composition and evidence until it belongs to this shop.

## 4. The lower-half test

Cover the top of the page. Does the rest still look like the same studio made it for this shop?
The page is judged as a whole. A strong hero with a weak lower half fails (`08-critic-rubric.md`).

## 5. Where the standard is enforced

| Stage | Check | File |
|---|---|---|
| Pre-build design strategy | Business evidence and one-page strategy before the direction | `02-design-directions.md`, `01-workflow.md` Stage 6 |
| Direction and plan | One archetype, one composition per section, reasons for any default pattern | `06-layout-composition.md`, `02-design-directions.md` section 5 |
| Photo plan | Art direction and role for every photo | `04-photography.md` |
| Critic | 100-point rubric, pass 95, no critical failure | `08-critic-rubric.md` |
| QA | Named widths, technical, accessibility, SEO, performance | `09-technical-qa.md` |
| Ledger | Repeat check before locking a direction | `ledger.md` |
