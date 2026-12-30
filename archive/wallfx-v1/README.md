# WALLFX demo site

A one-page demo site for WALLFX, kitchen cabinet refinishing and interior painting in Kitchener, Ontario. It is made to show the owner. It is not a finished site.

Demo link for the owner: https://colinfmalcolm-beep.github.io/demos/exports/wallfx/
The page carries `noindex, nofollow`, and the root `robots.txt` of the demos site disallows all crawlers. All asset paths are relative, so the page also works from any subfolder or from the Cloudflare Pages upload below.

Built 2026-12-28. Every fact on the page was checked on that day against the WALLFX Google Maps listing, the Google reviews, the Facebook page (kwpainter), Nextdoor, YellowPages and LinkedIn.

## What is in this folder

- `index.html`: the page
- `assets/styles.css`: all styles
- `assets/fonts/`: Montserrat and Host Grotesk (woff2, stored in this folder, so the page makes no font request to Google)
- `assets/img/`: three photos, cropped and graded from the WALLFX Google listing photos
- `screenshots/1440-full.png`: full page at 1440 wide
- `screenshots/390-full.png`: full page at 390 wide
- `screenshots/390x664-first.png`: phone first screen
- `wallfx-site.zip`: the same site, zipped for upload (index.html plus assets only)

The page works offline. Open `index.html` in any browser to see it.

## Publish with Cloudflare Pages (drag and drop)

1. Go to the Cloudflare dashboard at dash.cloudflare.com and sign in.
2. In the left menu, open **Workers & Pages**.
3. Click **Create** (or **Create application**), then open the **Pages** tab.
4. Click **Upload assets** (in some versions: **Direct Upload**, then **Create project**).
5. Give the project a name, for example `wallfx-demo`, and click **Create project**.
6. Drag the unzipped folder contents into the upload box: `index.html` and the `assets` folder. You can also drag `wallfx-site.zip` itself, or click **select from computer** and pick the zip.
7. Click **Deploy site**. Cloudflare gives you a link like `wallfx-demo.pages.dev`. Open it and check it on a phone.
8. To update later, open the project, go to **Deployments**, click **Create new deployment**, and upload the new files.

Notes:
- Upload only `index.html`, `assets` or `wallfx-site.zip`. Do not upload the `screenshots` folder or this README as page content.
- To use `wallfx.ca` later, the domain must point to the Pages project. That changes DNS. Do not do that for a demo. Keep the demo on the `pages.dev` link until the owner says yes.

## Facts on the page and where they come from (checked 2026-12-28)

| Fact on page | Source |
| --- | --- |
| Name WALLFX, "Cabinet refinishing & interior painting" | Google Maps listing "WALLFX Cabinet Refinishing"; Facebook "Wallfx Cabinet Refinishing & Interior Painting" |
| Owner Jeff Donkers | Google reviews, Nextdoor, LinkedIn |
| Phone (519) 501-2630 | Google Maps, Nextdoor, YellowPages |
| 4.8 from 36 Google reviews | Google Maps listing, read live on 2026-12-28 |
| Mon to Fri, 8 am to 7 pm; closed weekends | Google Maps listing (Birdeye profile agrees) |
| Kitchener and Waterloo | Nextdoor "Kitchener-Waterloo area"; YellowPages; reviews |
| Doors and drawer fronts sprayed in the workshop; boxes masked with a tent | Google review by James Christy |
| New cabinet doors built and fitted | Google review by Jim Loepp Thiessen |
| Soft-close hinges, handles, colour advice at the quote | Google review by James Christy |
| One colour for the cabinets and another for the island | Google review by James Christy |
| Interior painting, feature walls | Facebook and Nextdoor descriptions; YellowPages services list |
| Three review quotes | Google reviews by James Christy, Jim Loepp Thiessen, Jessica Lauren |
| Three photos | WALLFX Google Maps listing photos |

Not on the page on purpose: the street address (208 East Ave looks like a home, not a shop), Guelph (not confirmed as a service area), prices, years in business, warranty, insurance, free quotes.

## Facts the owner must confirm before a real site goes live

1. The trade and name: the listing says cabinet refinishing and interior painting, not wall finishing.
2. Service area: does Jeff work in Guelph, Cambridge and further out?
3. Review count and hours (YellowPages lists 8 pm close).
4. Whether there is a public shop address. The page shows only "Kitchener, Ontario".
5. Current service list: interior painting, feature walls, murals, staining, faux finishes.
6. Whether quotes are free, and where the workshop is.
7. Permission to use the three Google photos, the reviewer names, and the Google reviews link.
8. Better photos: daylight, landscape, cleared counters, one matching before/after pair, Jeff in the workshop.
9. Does Jeff want the site at wallfx.ca (it is a CanSpace parking page today)?

## Design notes

- Reference for the look: Action Interior, https://actioninterior.com (cabinet refinishing studio, North Vancouver). Style sheet: `specs/wallfx-style-sheet.md`.
- Fonts: Montserrat (display) and Host Grotesk (body), both open licence (SIL OFL), stored locally.
- Colours: Sand #E5D6C3, Forest #384744, Pine #1B2624, Bone #F6F0E6, Sage #4B5851, Signal #C8401A (Call button and rating stars only).
- Three photos, each used once, one grade, shown below their real pixel width: hero 1655x1800, green kitchen 1600x1115, cabinet detail 1300x746.
