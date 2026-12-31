# Look brief

> Superseded 31 Dec 2026 by `docs/system/01-workflow.md`, `docs/system/02-design-directions.md` and `docs/system/07-content-business.md`. New pages use one design brief and one direction, not a five-look set. Read `docs/system/README.md` first. This file is kept as history.

Every look brief from now on follows this shape. A set is five looks for one business. Write each brief before the page is built, and keep it in step with the page.

## Rules for every brief

1. The brief names the look's source: either a MotionSites design (name and file under `skills/motionsites/motionsites-web-builder/examples/`) or a gallery reference (name and URL from `docs/design-sources.md`).
2. A look may come from the gallery sources in `docs/design-sources.md` as well as from MotionSites designs. Each look names its source; no look is unnamed.
3. Aim for at least two gallery looks in every set.
4. Every brief tells the builder to read `skills/motionsites/motionsites-web-builder/references/craft.md` and `skills/motionsites/motionsites-web-builder/references/review.md` before building, whichever source the look uses.
5. No shape already used on an earlier set in the same city. Check `docs/references-index.md` and the earlier `styles.md` files first.
6. Facts come from the Google listing only. Owner photos only, each used once per page, never upscaled, no captions.
7. Shared parts come from `starters/`: colour tokens, type scale, header, phone call bar, footer, one photo grade per page. The page still picks its own art direction. Photos go through `tools/photo/photo.mjs`.
8. Hard rules: 16px body text or more, taps 48px or more, square action buttons, one phone mention per screen (the Call button), no purple, no banned fonts (Inter, Roboto, Arial, DM Sans, Playfair, Fraunces, Cormorant, Instrument), no em dash, no emoji, ASCII HTML, no analytics.
9. First screens at 390 and 1440 are checked before the full build (art director and shop owner). A look that fails either is cut and replaced.
10. Critics judge the set with `docs/critics-protocol.md`: different model from the builder where available, blind side-by-side against the reference, order swapped between critics, verdict first, score second.

## Template

Copy this block once per look.

```markdown
### Look N: <working name>

- Business: <name>, <trade>, <city>
- Look number: N of 5
- Source: MotionSites `<example name>` (`skills/motionsites/motionsites-web-builder/examples/<file>.md`)
  OR
- Source: gallery reference, <name>, <URL> (listed in `docs/design-sources.md`)
- Read before building: `skills/motionsites/motionsites-web-builder/references/craft.md` and `references/review.md`
- Reference screenshot: `docs/references/<file>.jpg` (gallery looks only)
- What makes the reference good: <one line>
- What this look takes from the source: <the shape, the type idea, the colour idea>
- Art direction (page's own): ground, ink, accent, display face, body face
- Facts used (from the listing): phone, address, rating and count, hours, services, reviews
- Photos used (listing photo ids): <id: role>; one grade, strength <n>
- First screen at 390: <headline, proof, call button, one photo idea>
- First screen at 1440: <same, wider>
- Sections after the first screen: <list>
- Not in this look: <shapes or sections kept out on purpose>
```

## Set header

Put this above the five briefs:

```markdown
## Set: <business> (<slug>)

- Facts: `leads/<file>.md` (Google listing only)
- Gallery looks in this set: <names>, count at least 2 of 5
- MotionSites looks in this set: <names>
- Shapes already used in this city (do not reuse): <list>
- First-screen check: <date>, result per look
- Critics: <models and verdicts, or the date they run>
```
