# Layout and composition guide

Layout is where originality is won or lost. The goal is not "more complex" and not "more minimal". The goal is a composition that comes from this shop's photos, facts and customers and could not be swapped onto another shop without breaking.

Techniques are allowed. Cards, grids, icons, rules, overlapping frames, rounded photo windows and movement are all allowed when each one has a job. Purple gradients, pill buttons, fake metrics, vague copy and captions-as-labels stay banned.

## 1. The first screen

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

## 2. Section blocks and rhythm

### Rhythm rules

- No three consecutive sections may share the same layout shape (text-left/list/quote/grid) or the same ground colour.
- A long page needs at least 3 different section shapes and at least 2 ground tones (for example white, paper, a dark or colour band), not counting photos.
- Section order should follow the customer's questions, not a template: what do you do, can I see it, what does it cost or include, why trust you, where and when, how do I start.
- Spacing: section gap 64 to 120px on desktop and 44 to 72px on a phone, inside a section 20 to 48px. Use the larger end when the previous section ended with a big photo, the smaller end inside dense lists. Spacing must make groups obvious; it is not there to make the page look expensive.
- A section with only a heading and one sentence is a transition, not a section. Either merge it with the next block or give it a job (a statement over a colour band with a real fact).
- Every fact appears once, unless it is a primary action repeated at the end (phone or call button). Do not repeat the rating in three places.

### Block library

| Block | Job | Rules |
|---|---|---|
| Service rows | Explain what is sold | Each row: service name, one or two plain sentences, price if real. Rows or a 2-column list on desktop, stacked on phone. Name column can be 28 to 35 percent wide. |
| Service cards | Compare 3 to 6 offers | Only when items are parallel and short. No identical icon+heading+2-line filler on every card. If it reads like a SaaS feature grid, cut it. |
| Work grid / gallery | Prove the work | See `04-photography.md`. Visible count or next control. Mixed sizes only when the grid has a logic (feature + tiles, filmstrip, masonry only if the photos suit it). |
| Before / after | Show transformation | Only with real matching pairs from the same job, same angle. Two labelled images side by side, no slider gimmick needed. Skip if pairs are not real. |
| Process steps | Reduce uncertainty | 3 to 5 real steps ("call, quote, book, job, walkthrough"). Numbered, short, no invented guarantees. |
| Price or menu list | Answer cost questions | Only real prices, ranges or "free estimate". If no prices are available, say what a quote includes and how to get one. Never fake a "from $X". |
| Review block | Build trust | 2 to 4 real reviews, trimmed without changing words. Quote text 20 to 28px, byline 16px. Long reviews are trimmed to the strongest 1 to 3 sentences with "...". No cards, stars or giant quote glyphs needed; space or one rule divides them. |
| Rating / trust strip | Quick proof | Real rating and count, real credentials (licensed, insured, warranty, member), real years. Every item sourced. |
| FAQ | Answer objections | 3 to 6 real questions with short factual answers. Accordion or plain stacked questions; both are fine if keyboard accessible. |
| Visit band | Turn interest into a visit or call | Address, hours, service area, phone as text and tap link, directions link, booking or email if real. The phone is the largest element when phone is the main conversion. |
| CTA close | Last action | One heading in the shop's voice, one button, one sentence of what happens next. No new facts. |
| Footer | Confirm identity and details | Name, town, address, phone, hours summary, key links, year if wanted. Not just the name alone. |

## 3. Mobile composition (first-class, not a shrink)

- Design the phone first screen at 390x844 and check at 390x664 and 360x780. The hero crop and the headline size are chosen for 390, not inherited from desktop.
- Reflow rule: keep the order the customer needs (what, where, action, proof). If a desktop split puts the action in a side column, on phone it moves directly under the headline, before long copy.
- Tap targets: 44px minimum, 48px default for call buttons and nav links. Space links at least 8px apart.
- Text: body 16px minimum (17 to 18 preferred). No horizontal scrolling for text, tables or galleries. Long words and phone numbers must wrap or scale, never overflow.
- Images: tall crop for hero; do not show a wide 16:9 room photo in a 390x844 box without art direction. Never place a wide photo inside a tall fixed box (empty bands).
- No hover-dependent information. No hidden menus for key actions. Mobile nav, if needed, is a simple anchor row or a button that opens a plain list; keep the main structure short enough to avoid one.
- Forms (if any): one column, labels above fields, 16px+ input text, 44px+ controls, clear error text, no required fields that are not needed.
- Do not place fixed bars over the last section without padding. Check the footer is fully visible at the bottom.

## 4. Motion toolkit

Movement is allowed. The rejected scroll and 3D trials were complex effects that hurt reading and speed. This toolkit uses movement to steady the page, not to perform.

| Move | Spec | Allowed on |
|---|---|---|
| Hero settle | Photo `scale(1.06)` to `1` over 1200ms, ease `cubic-bezier(0.16, 1, 0.3, 1)`, inside a clipped frame | Hero photo only, once, not on reduced motion |
| Section reveal | Opacity 0 to 1 and 24 to 32px rise over 700 to 900ms, once, when 20 percent of the block is visible | Content blocks, at most 5 staggered siblings with 100 to 140ms between them |
| Hover and focus | 200 to 380ms colour, underline or letter-spacing change; nothing moves position, nothing scales | Links, buttons, gallery controls |
| Gallery | Scroll-snap with visible controls and progress; smooth scroll only for anchor links | Photo galleries |
| Preloader (optional) | Brand curtain that lifts over the hero already rendering; under 1.0s total, 200 to 400ms exit, once per session; skip with reduced motion and JS disabled | Only when the hero photo is heavy enough that the curtain hides its decode |

Banned: parallax, scroll-jacking, 3D scenes, mouse-follow effects, auto-playing carousels, looping/pulsing decorations, animated counters that invent or distort numbers, scroll-triggered pinning, anything that delays the first screen or makes text wait for a script. Always include `prefers-reduced-motion` handling that removes movement, not just shortens it.

## 5. Layout plan template

```markdown
### Layout plan: <business>

- Direction / hero pattern:
- First screen 1440: <grid, photo position, type position, action, proof>
- First screen 390: <crop, stack order, type size, action position>
- Section rhythm (list each section: job, layout, ground colour, photo count, height in screens):
  1.
  2.
  3.
  4.
- Colour/ground sequence: <e.g. white, paper, photo strip, dark band, white>
- Things deliberately left out: <...>
- Desktop-only elements: <none or list; must not hide information>
- Mobile-specific choices: <crop, sticky bar, reflow>
- Motion used: <from the toolkit only>
```
