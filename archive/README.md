# Archive: v1 copies, taken 2026-12-30

Frozen copies of every finished site in `exports/` as they stood before any redo, plus the picked looks.
Nothing here is listed on the gallery page and nothing links to it. Pages keep their own `noindex` tags, and the root `robots.txt` blocks all crawlers.

- `archive/<slug>-v1/` is a byte-for-byte copy of `exports/<slug>/` (index.html, assets, README, zip where present).
- `archive/<slug>-look-v1.html` is a straight copy of the picked look page from `looks/<slug>/`. Its assets are not copied; they stay in `looks/<slug>/assets/`, so the live picked look is `looks/<slug>/look-N.html`.
- `archive/waterloo-garage-floors-look-v1.png` is the picked look as a screenshot: that set was shipped as images only, with no HTML page.
- `looks/` and `exports/` were not changed.

## One line per business

| Business | v1 folder | v1 date | Built from (as far as the repo records) |
|---|---|---|---|
| Colin Malcolm Web Design | `colin-malcolm-web-design-v1/` | 2026-12-29 | Colin's own site; no design model recorded in the repo |
| Complete Elite Flooring | `complete-elite-v1/` | 2026-12-29 | no design model recorded in the repo (it is the reference named in the Waterloo Garage Floors style notes) |
| D&J Hardwood | `dj-hardwood-v1/` | 2026-12-28 | the earlier D&J Hardwood Look 5 page; its look pages were screenshots only, design source not recorded |
| Guelph Cellphones & Electronics | `guelph-cellphones-v1/` | 2026-12-28 | redo page; style sheet in the repo names the reference URBAK (urbak.ch) |
| Heritage Tile | `heritage-tile-v1/` | 2026-12-29 | five-look set Look 1 "Cut stone" (Colin's pick, `heritage-tile-look-v1.html`); reference MIRAGE porcelain stoneware (mirage.it) |
| JDR Home Finishes | `jdr-home-finishes-v1/` | 2026-12-29 | no design model recorded in the repo |
| KAM Drywall Services | `kam-drywall-v1/` | 2026-12-29 | no design model recorded in the repo |
| Mike's Renovation & General Contracting | `mikes-renovation-v1/` | 2026-12-28 | reference Constructions by Lucas (constructionsbylucas.com.au), Geist Light on ink and paper |
| Mr. PRO+ Contractor | `mr-pro-plus-v1/` | 2026-12-30 | five-look set Look 2 (Colin's pick, `mr-pro-plus-look-v1.html`); MotionSites shape Wild Pil (`wild-pill-hero.md`) |
| OZ Floors | `oz-floors-v1/` | 2026-12-29 | the earlier OZ Floors Look 4 page; its look pages were screenshots only, design source not recorded |
| Renocontracting | `renocontracting-v1/` | 2026-12-28 | built from zero on the model DLF Contracting (dlfcontracting.ca) |
| Rumours Vintage | `rumours-vintage-v1/` | 2026-12-29 | redo page; no design model recorded in the repo |
| Sona's Beauty Services | `sonas-beauty-v1/` | 2026-12-28 | no design model recorded in the repo |
| Sunrise Brothers | `sunrise-brothers-v1/` | 2026-12-29 | reference Marvell Tile & Stone (marvellco.com.au) |
| WALLFX | `wallfx-v1/` | 2026-12-29 | reference Action Interior (actioninterior.com); the page notes say it was built 2026-12-28, first committed 2026-12-29 |
| Waterloo Garage Floors | `waterloo-garage-floors-v1/` | 2026-12-28 | five-look set Look 1 "Forge" (Colin's pick, `waterloo-garage-floors-look-v1.png`, screenshot only); built on the Forge reference (forgegs.com), polished toward Complete Elite Flooring |

Dates are the day each export folder first landed in the repo (git history, shown in UTC), except Mr. PRO+ Contractor, which went live 2026-12-30 when Look 2 was exported.
