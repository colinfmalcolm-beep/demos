# Sunrise Brothers: one-page demo export

This folder is a self-contained, static one-page demo for Sunrise Brothers in Guelph, Ontario. It is a demo for owner review.

Live demo: https://colinfmalcolm-beep.github.io/demos/exports/sunrise-brothers/

The live page is a noindex demo in the public `colinfmalcolm-beep/demos` repo. It is blocked from search engines by the repo's `robots.txt` and the page's `robots` meta tag. The Cloudflare Pages steps below are an alternative if the demo moves to its own host.

## Publish with Cloudflare Pages (drag and drop)

1. Unzip `sunrise-brothers-publish.zip` into a new folder. That folder has `index.html` at its top level, plus `styles.css` and `assets`. It does not include this README or the zip.
2. Sign in at https://dash.cloudflare.com/ and go to **Workers & Pages**, then **Create**, then **Pages**, then **Upload assets** (Direct Upload).
3. Give the project a name, for example `sunrise-brothers-demo`.
4. Drag the unzipped publish folder into the upload box. If the dashboard asks for a zip instead, drag `sunrise-brothers-publish.zip`.
5. Click **Deploy site**. Cloudflare gives you a `*.pages.dev` link that you can share with the owner.

No build command, output directory, framework or environment variable is needed. The page has no JavaScript and makes no external request when it loads. It has no form and needs no server.

To update the page later, edit the files, then rebuild the zip from `index.html`, `styles.css` and `assets`. Keep the zip beside this README for the next upload.

## Files in this export

- `index.html`: the page
- `styles.css`: one local stylesheet
- `assets/favicon.svg`: the half-sun mark
- `assets/images/`: six WebP photos, all from the business's Google listing
  - `hero-bath.webp` (desktop hero)
  - `hero-bath-mobile.webp` (phone hero, tighter crop)
  - `work-shower.webp`
  - `work-room.webp`
  - `work-detail.webp`
  - `process-bath.webp`
- `assets/fonts/`: Bricolage Grotesque and Public Sans, latin variable WOFF2 files, plus their SIL Open Font License texts
- `sunrise-brothers-publish.zip`: the publish bundle (`index.html`, `styles.css`, `assets/`), built for a Cloudflare Pages upload; not needed for GitHub Pages
- `README.md`: this file

## Verified facts used on the page

Checked 28 December 2026 against the Google Maps listing and the Facebook page. Full notes are in `research/business/facts.md`.

- Name: Sunrise Brothers
- Address: 3 Flaherty Dr, Guelph, ON N1H 8K2
- Phone: (226) 979-1314
- Email: sunrisetiles@yahoo.ca
- Hours: Monday to Saturday, 7 am to 5 pm; Sunday closed. Holiday hours can differ.
- Rating: 5.0 from 51 Google reviews
- Work: renovation, additions, ceramic, porcelain, travertine and marble tile; bathroom, kitchen, basement and flooring work, as listed on Google and in its review topics
- Photos: six stills from the owner-uploaded media on the Google listing
- Reviews quoted, all marked "Google review":
  - Katie Meredith: "At the end of every day they walked me through what they'd done, asked questions when necessary, and took exceptional care of both the inside and outside of our home."
  - Jessica Yeh: "From initial planning to final execution, they supported our vision and communicated every step of the way."
  - Loretta: "We are so pleased with our recent main bathroom renovation."

Nothing is claimed about licence, insurance, warranty, free estimates, prices, years in business or project counts, because none of that was verified.

## Design record

- Locked style sheet: `design/sunrise-brothers/style-sheet.md`
- Research notes: `research/design-research.md`
- Reference site: Marvell Tile & Stone, https://marvellco.com.au/ (Awwwards Site of the Day 2026). Screenshot at 1440: `research/references/marvell-tile-stone-1440.png`
- Fonts: Bricolage Grotesque and Public Sans, both SIL Open Font License 1.1. Licence files are in `assets/fonts/`.
- No stock images, no AI images, no analytics, no tracking and no external fonts.

## Before the owner shares this link

- Ask the owner to confirm the phone, email, address, hours and current review count.
- Ask the owner for permission to use the Google listing photos and the three review excerpts on his own site.
- Ask whether he wants the email shown, and whether he wants a quote form or service pages added later.
- Connect a custom domain in Cloudflare Pages if the owner approves the demo.
