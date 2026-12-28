# Renocontracting demo site

A one-page demo site for Renocontracting, a general contractor in Guelph, Ontario.
Built to show the owner. Not published.

## Preview it

Double-click `index.html`. It opens in any browser and needs no internet connection.

## Publish it (drag and drop, no code)

Use Netlify Drop (free):

1. Go to https://app.netlify.com/drop
2. Drag `renocontracting-publish.zip` from this folder onto the page.
3. Netlify unzips it and gives you a public link in a few seconds. Rename it under Site settings if you like.
4. To remove it, delete the site from the Netlify dashboard.

Cloudflare Pages works the same way: Dashboard, Workers and Pages, Create, Pages, Upload assets, and drop the zip.

If you prefer a folder upload, unzip `renocontracting-publish.zip` first and drag the unzipped folder.

## What is in the publish zip

```
index.html
styles.css
assets/
  favicon.svg
  fonts/        (3 font files, woff2)
  licenses/     (font licence texts, SIL Open Font License)
  photos/       (5 photos)
```

Everything is local. The page makes no external requests when it loads.

## Before this goes live

- Replace the review quotes with quotes Allan approves.
- Ask Allan for his best bathroom and basement photos.
- Ask Allan to confirm the service-area wording and the "Fixes after a new build" row.
- Point the old domain `renocontracting.ca` at the new host, or use a new one.

## Where the facts come from

- Google Maps listing "Renocontracting" (place ID ChIJddvima6RK4gRSe6hgKB4d-w): rating 4.9 from 28 reviews, 69 photos, General contractor, 199 Westwood Rd, Guelph, ON N1H 7S1, phone (289) 700-4014, hours Mon to Thu 8:30 am to 5 pm, Fri 8:30 am to 6 pm, Sat 9 am to 3 pm, Sun closed.
- Google reviews quoted: Samantha D'Angelo, Gloria Toro, LA Barre Fitness.
- Facebook page "Reno Contracting" (facebook.com/RenoContract): service area Guelph, Kitchener and Waterloo, Cambridge and surrounding areas; email Renocontracting@live.com.
- Job types come from the review text on Google, the Facebook page and the older listings (TrustedPros, Loc8NearMe).
- Photos come from the same Google listing. No stock, no AI images.

## Fonts

- Bricolage Grotesque: SIL Open Font License, text in `assets/licenses/OFL-BricolageGrotesque.txt`
- Archivo: SIL Open Font License, text in `assets/licenses/OFL-Archivo.txt`

## Files in this folder (not in the zip)

- `screenshots/screenshot-1440-full.png`
- `screenshots/screenshot-390-full.png`
- `screenshots/screenshot-390x664-first-screen.png`
- `renocontracting-publish.zip` (the site files only)
