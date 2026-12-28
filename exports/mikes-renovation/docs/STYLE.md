# Mike's Renovation & General Contracting: locked style sheet

Locked before any code was written. Every value below is a token in `assets/css/style.css`. No new values later.

## Reference (the LOOK we copy)
- URL: https://constructionsbylucas.com.au/
- Screenshot: `docs/reference-constructions-by-lucas.png` (full page, 1440 wide)
- Why this one, in three sentences:
  1. It opens on one full-bleed photo of real finished work, with a very large, very light geometric sans (Geist 300, tight tracking, two lines, white) laid straight over the picture and nothing else competing for the eye.
  2. Its whole page is only two grounds, near-black `#141414` and light grey `#F2F2F2`, switched as full bands with deep, even padding, square corners, no shadows and no cards.
  3. The only small marks are uppercase mono-style micro-labels with wide tracking, and every service is one wide row with a plain sentence and a thin rule, so the photos and the display type carry the page.
- What we copy: the ground switch, the light display type over a real photo, the micro-labels, the wide service rows, the restraint. What we do not copy: their words, their logo, their green.

## The one idea
**One long walk through Mike's own jobs.** Giant Geist Light type laid over Mike's real photos of cedar pergolas, decks and fences, switching between ink and stone-white bands, with a single cedar-orange block reserved for the phone call.

## Colour (taken from the photos and the railing)
| Token | Name | Hex | Use |
|---|---|---|---|
| `--paper` | Stone white | `#EFEEE9` | Light band ground (brick and stone in the perimeter photos, cooled off cream) |
| `--ink` | Railing black | `#121512` | Dark band ground and footer (black aluminium railing in photo 3) |
| `--ink-2` | Railing soft | `#1C201B` | Raised surface inside dark bands (service row hover, quote block) |
| `--text` | Ink text | `#141613` | Text on paper |
| `--muted` | Pencil | `#585C54` | Secondary text on paper |
| `--on-deep` | Chalk | `#F3F1EB` | Text on ink |
| `--muted-deep` | Chalk 60 | `#A9ACA3` | Secondary text on ink |
| `--accent` | Cedar orange | `#E3541B` | Action only: call button, the rating star, the one hover mark |

**Accent rule:** cedar orange appears only on the phone action, the star row and a 4px hover bar. Once per screen. Never as a background band, never as display text. Text on orange is `--ink`.
**Line rule:** no 1px hairlines. Separation comes from 2px rules (`--rule` `#CFCDC4` on paper, `#2A2F28` on ink) or from a change of ground. No shadows anywhere.

## Type
- Display and body: **Geist** (variable, SIL OFL, self-hosted from the `geist` npm package v1.3.1). A geometric grotesque with a single-storey `a` and open counters; at Light 300 with tight tracking it gives the reference's calm, architectural display voice without touching Inter, Roboto, Arial, DM Sans or any serif.
- Labels: **Geist Mono** (variable, same package). Uppercase, 0.14em tracking, 12 to 13px. The only small type on the page.

| Step | Size | Weight / tracking | Where |
|---|---|---|---|
| Display XL | `clamp(3.6rem, 9.6vw, 9.25rem)` | 300, -0.045em, lh 0.9 | Hero headline only |
| Display L | `clamp(2.35rem, 5.6vw, 5.25rem)` | 300, -0.035em, lh 0.98 | Three section headlines |
| Head S | `clamp(1.45rem, 2.3vw, 2.125rem)` | 450, -0.02em | Service row titles |
| Body L | `clamp(1.125rem, 1.4vw, 1.375rem)` | 400, lh 1.5 | Lead paragraphs and the big review |
| Body / Label | 17px / 0.78rem | 400, lh 1.6 / mono 500 | Paragraphs, micro-labels, footer |

Body text is 17px on mobile and desktop. Nothing smaller than 12px except legal-line footer space is avoided.

## Shape and space
- Square corners everywhere: `--radius: 0`. Buttons are solid blocks, 56px tall (48px in the top bar on desktop), label left, arrow right.
- Photos are square-cornered, full-bleed within their grid cells, never inside cards.
- Page gutter: `clamp(20px, 4.6vw, 72px)`. Max content width 1360px. Section padding: `clamp(88px, 11vw, 176px)` top and bottom.
- Grid: 12 columns, 24px gap on desktop; single column on phones.
- Motion: one gentle 700ms rise-and-fade on first view, a 1.03 image scale on hover, a 250ms row flip on the service list. All off under `prefers-reduced-motion`.
- Photos: six photos from the business's Google listing, each used once, one grade for the whole page (mild contrast, small warmth, shadows lifted 2%), cropped 20 to 30% (details and pixel sizes in README section 2).

## Sections (top to bottom) and weight (final, after pass 6)
1. **Top bar + hero** (ink over photo): name, giant "Built by Mike" with a square cedar-orange mark, what he does and where, 5.0 from 7 Google reviews, one orange call block. On phones the top bar carries the name and rating, and the hero carries the orange call button. Weight: heaviest; full desktop viewport, fits in 664px on a 390 phone.
2. **You deal with me, start to finish.** (paper): the owner's voice in one lead paragraph, a plain signed line (veteran, based on Guelph Ave), and three facts with 2px rules (25+, 5.0, 7 days). Weight: medium, type-led.
3. **Recent work** (ink): four real outdoor photos in two 7+4 diptychs on desktop (top-aligned), right-aligned small tiles on phones; no captions. Weight: heaviest visual after the hero.
4. **What Mike builds** (paper): side-heading column (label, headline, note, "Something else on your list?" with a solid ink call button, and one cedar-pergola detail photo) beside five wide service rows that flip to ink on hover. Weight: medium.
5. **Google reviews** (ink): one big verbatim review on the left; two shorter verbatim reviews and the "Read all 7 reviews on Google" link on the right. Weight: medium.
6. **Call band** (paper): "Get a price" / "Call Mike. Tell him what you want built." with the phone number as a big orange block, plus hours. Then the **footer** (ink): shop address, area, Facebook and Google links. Weight: firm close, one action.

## Headline (owner's voice, concrete)
**Built by Mike.**
Sub-line: "Decks, fences, pergolas and basement finishing in Cambridge, Ontario."

## Banned list (checked before every pass)
No purple gradients, no fake reviews or metrics, no pill buttons, no vague hero text, no scroll-animation overload, no emoji icons, no em dashes, no date stamps, no placeholder or system labels, no numbered nav, no cream + serif + terracotta, no dark + neon, no bento grid, no 1px hairlines. No "Unlock, Seamless, Transform, Cutting-edge, Elevate". No Inter, Roboto, Arial, DM Sans, Playfair, Fraunces, Cormorant, Instrument.
