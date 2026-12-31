# Layout and composition guide

Layout is where originality is won or lost. The goal is not "more complex" and not "more minimal". The goal is a composition that comes from this shop's photos, facts and customers and could not be swapped onto another shop without breaking. The whole page is designed, not only the first screen: the lower half must keep the same quality as the top.

Techniques are allowed. Cards, grids, icons, rules, overlapping frames, rounded photo windows and movement are all allowed when each one has a job. Purple gradients, pill buttons, fake metrics, vague copy and captions-as-labels stay banned. The default blocks that make a lower page look generic are listed in section 3; they are not banned either, but they need a written reason.

## 1. The first screen

The first screen is one composition in the page plan, not the whole design. Its idea must continue below the fold. Every section after it is planned with the same care (section 2 and `02-design-directions.md` section 5).

### What it must communicate

By the time the visitor has read the first screen, they can answer:

1. What is this shop and what does it sell? (name, trade or offer)
2. Where is it? (town, or service area)
3. What do I do next? (one primary action)
4. Why trust it? (one proof point, only if real: rating and review count, a real credential, years in business with a source)

If real proof does not exist, do not invent it and do not leave a hole shaped like a badge. If the rating and review count are real and useful, show them once on the first screen, spelled out ("4.9 from 383 Google reviews").

No minimum word count. No forced rating. No forced nav links. No badge row, sticker or scroll cue unless it helps.

### The hero patterns

Pick one pattern that fits the chosen direction. Name it in the design plan. The same pattern cannot be the hero of two consecutive pages or of two shops in the same trade and town.

| Pattern | Best with | How it works | Mobile behaviour | Watch out for |
|---|---|---|---|---|
| 1. Photo cover | A, D, G | One strong photo fills the frame; headline and action sit in the cleanest area; type and photo overlap or share an edge | Art-directed tall crop; copy sits low or below the photo, never on the face or the work | Subject cropped by the frame; scrim too heavy; headline covering the product |
| 2. Wide photo then type on field | A, G | Full-width photo at its own aspect (e.g., 2.2:1), then headline, proof and action on clean ground under it (AM Building look 3) | Photo keeps its aspect or crops to 4:3; type below | Headline too small for the photo; page ends too soon after |
| 3. Split with a shared edge | A, C, D, F | Type panel one side, photo the other (60/40 or 40/60, not always 50/50); the type block touches or overlaps the photo edge | Stacks: type, action, then photo or photo then type; one continuous block, no dead column | A blank column at 1440; two unrelated halves that never meet |
| 4. Framed photo on a field | A, F, G, H | Photo cropped into a frame (rounded, matted, inset, overlapping a colour block) on a flat ground; type sits beside or on the frame edge | Frame goes full width; rounded corners shrink to 12 to 16px | Frame bigger than the photo (empty bands); pill-shaped photo window that looks like a button |
| 5. Type-led on flat colour | E, C | Name or promise in huge type on the shop's colour or paper; one accent word or rule; small real proof; photo appears lower as a band | Headline stacked deliberately; no single-word orphan line | A poster with no facts below; giant type that hides missing content |
| 6. Wordmark with photo window | E, A | The name or a word is set huge and the photo sits inside or across the word (Mr. PRO+ "RE [photo] MODEL" idea) | Word stacks above and below the photo; no huge empty band between | Weak photo inside the window; the trick repeated with no link to the shop |
| 7. Stepped or overlapping shape | F, E | One flat colour shape behind the type or under the photo (step, arc, block, angled slab) holds the headline and meets the photo | Shape simplifies to one block or is removed; contrast holds | Random decoration; glow or gradient; shape that means nothing |
| 8. Grid with visible rules | B, F, H | A drawing-sheet grid (rows, columns, rules) with the name in one cell and photos in others; one cell earns the empty space | Rules reduce to 1 or 2; grid becomes a single column with clear order | Rules everywhere for decoration; 16px labels crammed into small cells |
| 9. Portfolio first screen | B | The first screen includes 2 to 4 work photos in a grid or filmstrip plus name, action and proof; a visible count ("12 jobs") or category links | 1 large photo plus 2 small, or a thumb-friendly strip with visible next | Tiles so small the work cannot be judged; 20 photos loading at once |
| 10. Service-led split | C | Headline, town, action and a compact list of 3 to 5 services in the first screen or immediately under it; photo modest or none | List becomes rows under the action; phone visible early | A long menu before the phone number; no hierarchy between services |

### First-screen rules

- One focal point. If the photo is the hero, the type must not compete with the subject's face, product or work.
- Type and photo must interact: share an edge, overlap by one element, or sit on the same grid axis. Type in one half and a photo in the other half with nothing between them is the checklist default; avoid it unless the two halves share a strong edge or a colour.
- Outer margins: 16 to 24px on a phone, 32 to 64px on desktop (or a centred 1200 to 1280px measure). One edge kept down the page where it makes sense, but asymmetry is allowed when it is planned.
- Nav: 2 to 5 anchors, or none on a short page. Desktop nav sits in the top bar or the hero's top line, not floating over the subject's face. If a sticky header hides a photo, make it static. The brand link goes to top.
- The call button is the most visible action. If there is a secondary action, it is a quiet link (text with underline) or an outlined button only when placed on a busy photo. No two filled buttons side by side.
- Sticky mobile call bar: allowed when the phone is the main conversion and the page is long (> 2.5 screens). It must not cover content (add bottom padding), must not appear on a page where the hero call button is already visible at all times, and must be 48px or more.
- Do not use `100vh` alone: use `100svh` with a minimum height so phone browser chrome does not cut the action. Check at 390x664 as well as 390x844.

## 2. Section composition and rhythm

### Rhythm rules

- Every section is part of one continuous composition. Between any two sections, change at least two of: image placement, text position, section proportion, type size or weight, ground treatment, image size, alignment, whitespace, density.
- Every section has a named composition of its own, chosen for its content from the presentation menu in `07-content-business.md` section 4 and the block library in section 2.2. Two sections cannot share a name.
- No two consecutive sections share the same composition or the same ground. No composition or ground appears more than twice on the page. At least three different compositions are used below the first screen.
- Every section records its relationship to the section above and below, and carries a deliberate transition at each seam (section 4).
- Density follows the information: full-screen moment, half-screen block or compact band. Do not make every section enormous, minimal or the same height.
- No section is a standalone component copied from a template. If a section could sit in another shop's page unchanged, it is not finished.
- A section with only a heading and one sentence is a transition, not a section. Merge it with the next block or give it a job (a statement over a colour band with a real fact).
- Every fact appears once, except the primary action and the shop name and town. No repeated contact block. Rating and review count appear once (checked in `09-technical-qa.md` S5).
- The plan for all of this is the page composition plan in `02-design-directions.md` section 5.

### Block library

| Block | Job | Rules |
|---|---|---|
| Editorial service menu | Explain what is sold, type-led | Service names set as display type or in a tall label column (28 to 35 percent wide); one or two plain sentences each; price only if real. Rows, never cards. Vary between side index, ruled table or stacked names with a narrow description column. |
| Image-led service pairs | Show the service with its proof | Photo one side, service name and sentence the other; alternate sides at most once; or one wide photo band per service. |
| Service cards | Compare 3 to 6 parallel offers | Only with a justification in the plan (dump D2, D7). Only when items are parallel and short and the page has no other card group. No identical icon+heading+2-line filler on every card. |
| Work grid / gallery | Prove the work | See `04-photography.md`. Visible count or next control. Mixed sizes only with a logic (feature + tiles, filmstrip, contact sheet). Not identical portfolio cards. |
| Project feature | Show one job in depth | One large photograph (half to full width), job name set on or beside the photo edge, two or three plain scope lines, one detail photo if real. |
| Statement band | One sourced sentence or fact as a full-width moment | One per page, two at most. A real fact or the owner's words, not a slogan. |
| About / story block | Show the shop behind the work | 2 to 4 sourced facts (years, family, training, town), one real photo, the owner's words if available. No generic quality claims. |
| Before / after | Show transformation | Only with real matching pairs from the same job, same angle. Two labelled images side by side; no slider gimmick needed. Skip if pairs are not real. |
| Process steps | Reduce uncertainty | 3 to 5 real steps ("call, quote, book, job, walkthrough"). Numbered only when order matters; otherwise ruled rows or prose. No icon process rows. |
| Price or menu list | Answer cost questions | Only real prices, ranges or "free estimate". If no prices are available, say what a quote includes and how to get one. Never a fake "from $X". |
| Review block | Build trust | 2 to 4 real reviews, trimmed without changing words. Large editorial quotation: 22 to 28px, byline 16px. One set large on a colour band, others narrow in a margin or stacked with rules. No identical testimonial boxes, no star walls, no giant quote glyphs. |
| Rating / trust strip | Quick proof | Real rating and count, real credentials (licensed, insured, warranty, member), real years. Every item sourced. Appears once. |
| FAQ | Answer real objections | 3 to 6 questions customers really ask, short factual answers. Accordion or plain stacked questions, both keyboard accessible. Never added to make the page longer. |
| Hours schedule | Tell customers when to come | Compact ruled schedule inside the visit/contact block: day ranges, right-aligned times, closed days shown. One place only; one summary line in the footer. |
| Visit band / contact conclusion | Turn interest into a visit or call | Address, hours, service area, phone as text and tap link, directions, booking or email if real. Composed for this page (split with directions, phone as display type, address plus schedule grid). One appearance; the footer summarises, it does not repeat the full block. |
| CTA close | Last action | One heading in the shop's voice, one button, one sentence of what happens next. Placed inside the visit conclusion; no separate repeated CTA strip. |
| Footer | Confirm identity and details | Name, town, address, phone, hours summary, key links, year if wanted. Not the name alone, not the full contact block again. |

## 3. Default information dumps (D1 to D10)

The patterns below are not banned. They are what a builder reaches for when a section has no design idea, and they are what makes the bottom of a page read as a generic AI landing page. A pattern from this list may be used only when the page composition plan (`02-design-directions.md` section 5) records a justification: why this pattern is the best presentation for this content, and what makes it composed for this shop rather than pasted in. No justification, no pattern. The critic fails it (`08-critic-rubric.md` category 9) and the scroll test fails it (`09-technical-qa.md` S1).

| ID | Default dump | What it looks like | Allowed only when |
|---|---|---|---|
| D1 | Stacked bullet-point list as a section's content | A heading followed by 3 to 8 bullets, repeated on more than one section | The content is genuinely a checklist of parallel items and the page has no other list; at most two list-style sections on the page, never consecutive |
| D2 | Repeated card layouts | A grid or row of 3 or more identical cards (same shape, size, internal order), or the same card grid twice | Items really are parallel, equal and short; one card group on the page at most; card interiors differ where the content differs |
| D3 | Numbered 01/02/03 sections | Big numerals used as decoration or to make three thin paragraphs look designed | Order matters (a real process: call, quote, book, job) and the numbers mark real sequence; never as filler |
| D4 | Icon-and-text feature lists | Small line icon, short heading, two-line text, repeated 3 or 6 times | Never as a default; only if the icons are the shop's own real trade marks or signage, and there is no other group of the same shape |
| D5 | Repeated heading, paragraph and button combinations | Three or more sections that each open with a heading, a paragraph and the same button | Never as the page's default rhythm; one such block per page is enough, the rest change shape |
| D6 | Generic "Why Choose Us" section | Quality, professionalism and customer satisfaction claims, usually 3 to 4 items | Only with 2 to 4 sourced, specific facts (years, licence, warranty, family, location), a composition of its own, and a heading that names the fact |
| D7 | Generic "Our Services" grid | Service names in identical cards with 6 to 12 word lines | Never as default; use an editorial service menu, image-led pairs or a ruled table (`07-content-business.md` section 4) |
| D8 | Unnecessary feature list | Small features the customer does not need to decide or act | Only when every item is a real, sourced feature the customer asks about |
| D9 | Repeated contact information | The same phone, address, hours or rating block in two or more sections; repeated CTA strips | Never. Each fact once; the primary action and the shop name and town may repeat; the footer carries a summary |
| D10 | Identical sections with a new background colour | The same layout repeated with only the ground colour changed | Never. That is not a new composition |

If a section can only be presented as a default dump, the section is probably not needed, or it needs a photo, a fact or a new composition. Cut it or redesign it; do not paste the block.

## 4. Transitions and the ending

### Seams between sections

- Every pair of neighbouring sections needs one clear transition device. Choose one per seam: shared edge (type and photo align on the same line across the seam); ground change (light to dark, paper to colour); image bleed or overlap (a photo crosses the seam or overlaps the next block); rule, numeral or label carry-over; type scale jump (large display to small precise text, or the reverse); whitespace shift (compact band then open field).
- Do not use the same device on two seams side by side unless the repeat is the point (for example two dark chapter bands around one light block).
- The transition must be visible without animation. Scroll reveal may add to it, never replace it.
- The first screen's idea continues below: at least one element from the first screen (type treatment, accent rule, image framing or composition device) returns in the middle of the page and in the conclusion.

### The ending

- The last section is the conclusion: the visit/contact section, with the primary action, the hours integrated once, address and area, and one sentence on what happens next. It is composed for this page, not a stock contact block.
- The page ends with the shop's identity (name, town, footer facts). No floating generic CTA strip, no repeated contact block, no "we would love to hear from you" band.
- The footer confirms: name, town, address, phone, hours summary, key links. Not the name alone, not the full contact block again.

## 5. Mobile composition (first-class, not a shrink)

- Design the phone first screen at 390x844 and check at 390x664 and 360x780. The hero crop and the headline size are chosen for 390, not inherited from desktop.
- Reflow rule: keep the order the customer needs (what, where, action, proof). If a desktop split puts the action in a side column, on phone it moves directly under the headline, before long copy.
- The phone page follows the same section composition logic: each section keeps its own composition in the reflow and the seams stay deliberate. The phone page is not a stack of identical blocks.
- Tap targets: 44px minimum, 48px default for call buttons and nav links. Space links at least 8px apart.
- Text: body 16px minimum (17 to 18 preferred). No horizontal scrolling for text, tables or galleries. Long words and phone numbers must wrap or scale, never overflow.
- Images: tall crop for hero; do not show a wide 16:9 room photo in a 390x844 box without art direction. Never place a wide photo inside a tall fixed box (empty bands).
- No hover-dependent information. No hidden menus for key actions. Mobile nav, if needed, is a simple anchor row or a button that opens a plain list; keep the main structure short enough to avoid one.
- Forms (if any): one column, labels above fields, 16px+ input text, 44px+ controls, clear error text, no required fields that are not needed.
- Do not place fixed bars over the last section without padding. Check the footer is fully visible at the bottom.

## 6. Motion toolkit

Movement is allowed. The rejected scroll and 3D trials were complex effects that hurt reading and speed. This toolkit uses movement to steady the page, not to perform.

| Move | Spec | Allowed on |
|---|---|---|
| Hero settle | Photo `scale(1.06)` to `1` over 1200ms, ease `cubic-bezier(0.16, 1, 0.3, 1)`, inside a clipped frame | Hero photo only, once, not on reduced motion |
| Section reveal | Opacity 0 to 1 and 24 to 32px rise over 700 to 900ms, once, when 20 percent of the block is visible | Content blocks, at most 5 staggered siblings with 100 to 140ms between them |
| Hover and focus | 200 to 380ms colour, underline or letter-spacing change; nothing moves position, nothing scales | Links, buttons, gallery controls |
| Gallery | Scroll-snap with visible controls and progress; smooth scroll only for anchor links | Photo galleries |
| Preloader (optional) | Brand curtain that lifts over the hero already rendering; under 1.0s total, 200 to 400ms exit, once per session; skip with reduced motion and JS disabled | Only when the hero photo is heavy enough that the curtain hides its decode |

Banned: parallax, scroll-jacking, 3D scenes, mouse-follow effects, auto-playing carousels, looping/pulsing decorations, animated counters that invent or distort numbers, scroll-triggered pinning, anything that delays the first screen or makes text wait for a script. Always include `prefers-reduced-motion` handling that removes movement, not just shortens it.

## 7. From plan to build

The whole-page plan uses the template in `02-design-directions.md` section 5. For every section the plan names the composition, facts, presentation type, justification, relationship, transition, ground and density. Build only from the plan. A section added later needs a row and must meet the same rules.

Review the plan against this file before coding: every section distinct, the repetition limits met, no unjustified dump, a transition device on every seam, and an ending that closes the page.
