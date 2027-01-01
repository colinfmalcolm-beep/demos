# Firecrawl: reading the web as clean text

Colin asked us to try Firecrawl (https://github.com/firecrawl/firecrawl) for research. Tested 1 January 2027 from the cloud workspace: works with no account and no API key. Use it for reading, beside read_url and the browser.

## What it is good at
- Reading a whole reference site or a long page as clean Markdown, so a reference note is written from the real content instead of a guess.
- Reading business listings and directories (Booksy, Fresha, BookBeauty, localcanada, Yelp, Facebook pages that are public) to check address, phone, hours, services and prices.
- Finding a shop's own Instagram or Facebook lines (bio, recent post text) that confirm a detail such as opening hours, a sale rack, an owner name.
- One search that returns page text, not just links.

## Commands (keyless, no signup, capped per IP per day)
Run from the repo root or anywhere with Node 22+:

```
npx -y firecrawl-cli@latest search "Rumours Vintage Guelph 5 Quebec St hours" --limit 5
npx -y firecrawl-cli@latest scrape "https://example.com/page" --only-main-content
npx -y firecrawl-cli@latest map "https://example.com"
npx -y firecrawl-cli@latest crawl "https://example.com" --limit 20 --out ./ref-pages
```

Save the output you rely on into the facts record or the reference note, with the URL and the date. If keyless mode refuses for rate, stop and use read_url instead; do not sign up or pay for anything.

## Rules that still hold
- A fact from a directory page is a lead, not proof. Confirm name, phone, hours and rating on the Google listing today and write the source and date in leads/<slug>-facts.md. If Firecrawl and Google disagree, the Google listing wins and the conflict is written down.
- Firecrawl reads text. It does not give us the right to take a shop's photos. Photos come from the shop's own Google or Facebook listing as before, never scraper image URLs from other sites, never stock.
- Never scrape a page behind a login or a checkout. Respect robots.txt and the site's terms. Never send anything to a business.
- Reference notes still need the real look opened in the browser at 1440 and 390; Firecrawl gives the words, the screenshot gives the design.
