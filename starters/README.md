# Starters

> Rules note, 31 Dec 2026: the current rules live in `docs/system/` (start with `docs/system/README.md`). The shared parts here still work where they fit. Where this file's rules conflict with `docs/system/`, `docs/system/` wins. In particular: body text 16px or more; tap targets 44px or more (48px default for primary buttons); square action buttons (no pills); no purple gradients; facts come from any authoritative source with a URL and date, not the Google listing only; and a phone number may also appear in the visit block and footer.

Shared parts only. Nothing here decides how a page looks.

A demo page still picks its own art direction. The display face, the body face, the palette, the first screen idea and the layout come from the look's own design and its reference. The starters hold the parts that should be the same on every page so we do not re-decide them each time:

| File | What it is |
|---|---|
| `tokens.css` | Colour tokens as CSS custom properties: paper, surface, ink, muted, line, one accent, on-accent, dark section, focus ring, tap size, radius, button colours. Also the square `.st-btn` action button and the `.st-rate` rating line. |
| `type.css` | One fluid type scale, `--st-step--1` (16px floor) to `--st-step-5`, line heights, body, headings, `.st-kicker` label, `.st-lede`, `.st-muted`. |
| `header.html` | Header fragment: brand, one trade line, one Call button. Copy-paste with its own `<style>` block. |
| `call-bar.html` | Phone call bar fragment. Fixed to the bottom edge on phones (760px and narrower), one Call button, no plain number. |
| `footer.html` | Footer fragment: name, trade line, rating, Call button, address, hours. |
| `photo-grade.mjs` | The one photo grade. Sharp script. Applies the same grade to every photo of a page. |
| `demo.html` | Preview page that puts the pieces together with placeholder facts. |
| `package.json` | Declares the one dependency, `sharp`. |

## How to use

1. Copy `tokens.css` and `type.css` into the page, then override the values in the page's own `:root` block: your display face, your body face, your palette. Keep the action buttons square and keep taps 48px or more.
2. Paste the `header.html` fragment at the top of `<body id="top">` and fill the `{{...}}` placeholders from the Google listing facts.
3. Paste the `footer.html` fragment after the main content.
4. Paste the `call-bar.html` fragment before `</body>` and add `class="st-has-callbar"` to `<body>`. The bar covers the footer on phones otherwise; the class adds the bottom padding.
5. Run every photo through `photo-grade.mjs` with the same `--strength` on a page:

```sh
npm i sharp
node starters/photo-grade.mjs photo.jpg photo.webp --quality 82
```

Or use `tools/photo/photo.mjs`, which measures the photo, crops 20 to 30 percent to a focus point, calls the same grade, and writes the web sizes.

## What the starters do not do

- They do not pick fonts. The fallback stack is neutral on purpose.
- They do not add a hero, a layout or a design. Every page keeps its own.
- They do not add analytics, tracking or third-party scripts.
- They do not carry business facts. Facts come from the Google listing for each business.

## Rules the shared parts keep

- Body text 16px or more. The type scale has no step below 16px.
- Taps 48px or more. `.st-btn` has a 48px minimum height and width.
- Square action buttons. Radius 0.
- One phone mention per screen: the Call button. No plain number next to it.
- No captions under photos.
- No purple. One accent per page.
- No em dash and no emoji.
