# Critics protocol

> Superseded 31 Dec 2026 by `docs/system/08-critic-rubric.md` (independent critic, 100-point rubric, 85 pass mark, required criticism format) and `docs/system/09-technical-qa.md` (technical checks). Read `docs/system/README.md` first. This file is kept as history.

How a set of looks is judged before Colin sees it. The critics are not the builder. They score only what they can see, and they say what they think before they say how much.

## 1. Different model

Critics run on a different model from the one that built the pages, where that is available. If the builder ran on model A, the critics run on model B. Same-model critics are a fallback only: write in the report that the critics shared the builder's model.

The critics do not see the brief, the grading notes, the builder's reasoning or the plan. They see the screenshots and the reference only.

## 2. Blind side-by-side against the reference

Each look that names a gallery reference is judged next to that reference, not on its own.

- Show the critic two first screens at 1440x900: the look and the reference. Do the same at 390x664.
- The images carry no names, no file paths and no labels in the image itself. Name them only by a neutral order, for example "A" and "B".
- The critic is told one of them is a reference site and one is a new page for a local business, and is not told which is which.
- The critic answers: which one would a studio ship; which one would the shop owner show to a friend; what the difference is; and which one is which, if they can tell.
- A look that loses to its reference on both questions is cut or rebuilt.

## 3. Order swapped between critics

Two critics see the same pair. For critic 1 the look is A and the reference is B. For critic 2 the look is B and the reference is A. If the verdict follows the letter instead of the image, the pair is judged again with a third critic and the swap disagreement is written in the report.

The same swap applies to sets without a gallery reference: critic 1 sees looks 1 to 5 in order, critic 2 sees them in reverse order.

## 4. Verdict first, score second

Every critic writes in this order:

1. Verdict: ship, fix, or cut. One sentence of why.
2. The single biggest gap.
3. Score out of 10, only after 1 and 2.

A score without a verdict above it is not a verdict. A score that disagrees with its own verdict means the verdict stands and the score is dropped.

## 5. What the critic looks at

Art director: first screen at 1440 and 390, type, spacing, alignment, contrast, whether the page has one idea, and whether it looks like a studio shipped it.

Shop owner: would I be proud to send this to a customer; is my phone and my rating easy to find; do my photos show my work; does it look like my trade.

Technical check (not a critic): sideways scroll at 390, broken images, console errors, 16px floor, 48px taps, ASCII, no banned fonts, no em dash, no analytics. The CI in `.github/workflows/ci.yml` runs the page checks on push; the starters preview in `starters/demo.html` shows the shared parts these rules apply to.

## 6. Report

The report for a set is one block per look:

- Look, source (MotionSites design or gallery URL)
- Critic 1 (model, order shown): verdict, gap, score
- Critic 2 (model, order shown): verdict, gap, score
- Swap check: does the verdict follow the image, yes or no
- Action: shipped as is, fixed, or cut
