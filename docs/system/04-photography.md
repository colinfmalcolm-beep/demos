# Photography system and art direction

Photos decide whether the page looks real. The rules below apply to every photo of a shop: score first, then art-direct each photo to a screen, then choose roles, then crop for each screen size, then one grade, then web sizes.

No stock photos. No AI images of the shop's work. No upscaling past the real pixels. No photo of another shop's work, a supplier showroom or a builder rendering presented as the shop's own. Never fabricate work. The photography art direction rules are part of the quality standard (`12-quality-standard.md`).

## 0. Art direction: evaluate every photo against the screen it will fill

For every candidate photo, before choosing its role, write one line on each of these. A photo that is good in general but wrong for the planned screen is not the hero.

| Check | Question |
|---|---|
| Resolution | Real pixel width and height. Enough for the largest display size at DPR 2 (1.6x or more of CSS width)? |
| Sharpness | Crisp at 100 percent? Any softness, noise or phone-processing smear? |
| Composition | One clear subject? Deliberate frame? Clean edges? |
| Lighting | Directional, natural, even enough to read the work? Mixed colour? |
| Colour | True to the product and the room? Does it fit the page's one grade? |
| Subject placement | Where is the subject in the frame? Which third, which edge, which direction is it looking or opening? |
| Negative space | Is there a clean area for type or an action, and does it make the composition? |
| Crop | What does the desktop frame keep, and what does the phone frame keep? Is the subject whole in both? |
| Relevance | Does it show the exact service, place or person the page sells? |
| Desktop fit | Does it work in the planned desktop frame (full-bleed, wide band, split, framed, tile)? |
| Mobile fit | Does it work in the planned phone frame (tall 4:5 to 9:16, band, tile)? |

**Choose the hero by the intended composition.** Decide the first-screen composition from the design strategy first (wide photo then type; split with a shared edge; framed photo; full-bleed with type low; type-led with photo lower), then choose the photo that makes that composition work. Do not pick the biggest or prettiest photo and then force a frame around it. That is how the Paradise hero lost the haircut.

**Vary proportions and placement.** The hero, support and gallery photos must not all sit in the same box. Mix a wide band, a tall portrait, a square detail, a small framed chip or a full-bleed image, with a reason for each. Identical photo boxes on every page are a template tell.


## 1. Where photos come from

1. The shop's Google Business Profile listing (count them; open full size, not the thumbnail).
2. The shop's own website, Facebook or Instagram, and its booking page (Booksy, Square, Fresha, Jane, etc.).
3. The owner directly. Ask for daylight phone photos shot near the window, landscape, of the finished work, the front of the shop, and the owner or a person working. Owners can send better photos than any listing.

Record for every photo: file name, source URL or "owner, date", photographer (if known), real pixel size, and what it shows. If the photo shows work this shop did not do, it is not a candidate. If the photo shows a person, use it only if it is already public on the shop's own channels or the owner gives permission.

## 2. Photo score (10 criteria, 0 to 3 each, 30 total)

Score every candidate photo. Be strict: a 2 means "usable with a crop", a 3 means "good with no excuses".

| # | Criterion | 0 | 1 | 2 | 3 |
|---|---|---|---|---|---|
| 1 | Resolution | under 800px long edge | 800 to 1199px | 1200 to 1799px | 1800px or more |
| 2 | Sharpness | blurry or heavy noise | soft at full size | crisp at 1200px view | crisp at 100% and holds zoom |
| 3 | Light | dark, muddy or blown out | flat or mixed colour | even, usable | directional, natural, colour reads true |
| 4 | Composition | accidental, tilted, cluttered | busy edges | clear subject, minor distractions | deliberate frame, one clear subject, clean edges |
| 5 | Subject position | cut by the frame or hidden | off-centre with no space for type | usable position, crop needed | strong position with natural room for type or overlay |
| 6 | Negative space | none, or random dead space | some usable area | clear area for headline or label | space that makes the composition |
| 7 | Desktop crop (16:9 or wider band, or the planned frame) | breaks the subject | needs a heavy crop | works with a planned crop | works as shot |
| 8 | Mobile crop (tall 4:5 to 9:16) | subject lost or cut | awkward | works with object-position or a separate crop | was shot for a tall frame or crops cleanly |
| 9 | Appeal | dull or ugly | plain | pleasant | the shop's best work, a photo a customer would share |
| 10 | Relevance | wrong trade, wrong shop, stock-looking | generic | shows a real service | shows the exact service the page sells |

Status rules:

- **Reject:** any criterion at 0 on resolution, relevance or sharpness; or total under 18.
- **Support or gallery:** total 18 to 23, with resolution at 2 or 3 and sharpness at 2 or 3.
- **Hero candidate:** total 24 or more, resolution 3, sharpness 3, appeal 2 or 3, desktop crop 2 or 3, mobile crop 2 or 3.
- **Hero with direction fit:** the hero candidate must also score at least 4 of 5 on direction fit: does this photo make the chosen direction work (subject scale, light, colour, room for the page's type)?

The best technical photo is not automatically the hero. A 3000px photo of a car park loses to a 1600px photo of a finished haircut with a clean background. A photo with a perfect subject but no room for type can still be the hero if the type sits beside or below it, not on top.

## 3. Hero rules

A hero must satisfy all of these:

1. **Subject complete.** A haircut shows hairline to neck and both sides of the head unless the crop is a deliberate detail of the work. A face keeps the eyes and mouth. A room keeps its defining edge (island, shower, deck). A product is whole, or the crop is clearly about one detail.
2. **One focal point.** No second bright object, TV, exit sign, bin, car park, parked van through a window, towels, bottles, kettle or cables pulling the eye at the edge. If clutter cannot be cropped out, the photo is not the hero.
3. **Shows what the page claims.** A barber hero shows a finished cut. A renovator hero shows a finished room. A plumber without a usable work photo goes type-led, not a stock pipe.
4. **Light and colour are true.** No heavy filter that changes the product colour. Mixed colour (yellow bulb next to daylight) is fixed by choosing another photo, not by heavy grading.
5. **Crop planned for each screen size.** Write the desktop crop and the phone crop in the page comment. Do not trust one `object-position` to work everywhere.
   - Use a `<picture>` with two art-directed crops for the hero when the subject sits differently in a wide and a tall frame.
   - Crop math check: a square source in a 16:10 frame keeps 62 percent of its height; it cannot also keep the bottom of a head that fills the square. Crop the source to the frame aspect first, at the focus point, then export.
   - Phone check: at 390px wide, a 3:4 or 4:5 crop shows the subject at a usable size; a 1:1 source in a 390x600 frame shows only 65 percent of the width.
6. **Type contrast.** Text over a photo needs 7:1 for display text and 4.5:1 for small text at the worst pixel behind it. Use a gradient scrim in the photo's own darkest hue, only where it is needed. The scrim stops when the contrast is met. Never a flat grey veil or a black box.
7. **No upscaling.** The source crop must be at least as wide as the CSS display width, and for sharpness on 2x screens aim for 1.6x the CSS width. A full-bleed 1440px hero wants a source crop 2300px wide or more; 1600px is the hard floor. A phone full-bleed hero (390 CSS px) wants 780px or more. If the source is smaller, show the photo smaller (a framed column or half-width), never stretched.
8. **File weight.** Hero target under 250 KB (hard cap 350 KB), WebP or AVIF, quality 78 to 84, `fetchpriority="high"`, not lazy.
9. **Hero photo may repeat once.** The same hero photo may appear again as a small deliberate detail chip or inset, cropped for that device. It counts as one photo. Gallery photos appear once each.

## 4. Gallery rules

- The gallery exists to prove range or quality. Minimum 3 good photos for a gallery. With 1 or 2 good photos, do not build a gallery; use the photos as single featured images.
- Photo order: strongest first (and the strongest photo must be visible without interaction), then variety (work, place, people, detail), then second-best last.
- **Pattern by count** (see `06-layout-composition.md` and `13-presentation-library.md` section 2 for markup patterns):
  - 2 to 3 photos: two-up or three-up grid, or stacked editorial pairs at different proportions.
  - 4 to 6 photos: 2-column grid with one feature photo, single column or 2-column on phone, or a scroll-snap strip with visible progress and arrow buttons.
  - 7 or more photos: a contact-sheet grid with a visible "show more" button or a filter only if it maps to real services.
- Vary proportions and placement: one feature photo plus smaller tiles, a tall portrait beside a wide band, or a small inset chip. Never a page where every photo is an identical 4:3 tile in a 3-column grid.
- If a strip or carousel is used, the next photo must be partly visible or there must be a visible next control, a counter, and keyboard arrow support. An invisible swipe-only gallery is banned: the Paradise template showed 1 of 4 photos and nothing else.
- No captions used as labels under photos (banned). Alt text describes the photo for screen readers. If a photo needs a location or scope to be understood, write that into the section's copy instead.
- Never show a photo wider than its real pixels. A 640px kitchen photo is a 300px tile at most, not a 539px feature.
- Gallery images are lazy-loaded below the fold, with `width` and `height` set and `sizes`/`srcset` for the real display widths. Do not ship four 300 KB gallery files at 1920px for 1440px slots.

## 5. Cropping and responsive crops

- Straighten horizons first. Crop 20 to 30 percent of the area as the default (this is what `tools/photo` enforces). A hero may use a different crop when the subject needs it (for example a wider crop that keeps the whole haircut); make that crop from the full-resolution source, record the crop box in the page comment, and never upscale the result.
- Focus point: keep the subject's key point at the same relative place in the crop. For a head: eyes or hairline at 35 to 45 percent from the top. For a room: the defining edge stays inside the frame.
- Whole subjects outrank tight drama. A dramatic crop that removes the work is a failed crop.
- Export widths: choose from the real layout, not a fixed list. Typical: hero 2000/1600/900 (or 2300/1600/900), feature 1600/1000/700, gallery 1400/900/600, tile 800/500. Never export a width at or above the source width.
- Phone crops: use `<picture>` art direction for the hero when the subject needs a different crop, not just `object-position`. Always test at 390x844 and 360x780.

## 6. One grade per page

- Use `starters/photo-grade.mjs` (or `tools/photo/photo.mjs`, which calls it) on every photo. One `--strength` per page, from 0.6 to 1.0. Record it in the page comment.
- The grade: small contrast lift (1.04), small shadow lift, 5.5 percent blend toward a warm paper tone, 6 percent saturation lift. It is deliberately gentle.
- Do not grade two photos on one page differently. If one photo is cool and another is warm, either the grade + a light white-balance crop correction brings them together, or the odd photo is cut.
- One deliberate treatment for the whole page is allowed when phone photos have poor colour: all black and white, or a single-colour duotone in the brand colours. It must be the same treatment on every photo, and it must suit the shop. Never mix treatments.
- Allowed edits: crop, straighten, exposure and white balance, small distraction removal by cropping only. Not allowed: cloning out objects, adding anything, AI fill, changing the work or the room, sharpening halos, heavy vignettes, HDR.

## 7. Optimisation checklist

- Format: WebP (preferred) or AVIF; JPEG fallback only when required.
- Quality: 78 to 84. Check the file at 100 percent, not just the number.
- Width and height attributes on every `<img>`, correct aspect ratio, CSS does the rest. No layout shift.
- `srcset` and `sizes` on any image that renders at different widths; hero and feature images included.
- The hero crop is the only image with `fetchpriority="high"`. Everything below the first screen is `loading="lazy" decoding="async"`.
- Budgets: hero under 250 KB, each other image under 300 KB, all images on the page together under 900 KB, whole page under 1.5 MB (target 1.0 MB).
- Check the rendered pixels: `naturalWidth >= rendered CSS width` (and ideally 1.6x) for every image at 1440 and 390. The audit found an 800px photo shown at 800px and a 640px photo shown at 539px.

## 8. Score sheet template

```markdown
### Photo score: <file name>

- Source: <listing / site / owner, date> | Real size: <W x H>
- Shows: <one sentence>
- Role: <hero / support / gallery / texture / reject>
- Scores: resolution _ sharpness _ light _ composition _ subject position _ negative space _ desktop crop _ mobile crop _ appeal _ relevance _ = total _/30
- Direction fit (hero only): _/5
- Planned crops: desktop <box or aspect>, phone <box or aspect>
- Why this role: <one sentence>
```

## 9. Photo plan for a page

Write this before building:

- Intended first-screen composition (pattern name from `06-layout-composition.md` section 2) and why the hero photo makes it work.
- Hero: file, source, real size, crop boxes (desktop and phone), score, direction fit, subject check at 1440, 1200, 390 and 375.
- Support: 1 to 2 files with their job (shopfront, owner at work, detail), proportion and placement.
- Gallery: files in order, count, pattern, proportions, placement, and which are lazy-loaded.
- Rejected: the rest, with the one criterion that failed (so nobody re-adds them later).
- Grade: script, strength, any single treatment.
- If no hero passes: state "type-led, no hero photo" and which 1 or 2 photos are used as accents.
