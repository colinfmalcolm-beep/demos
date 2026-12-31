
### Round 2 fixes (critic panel, 2026-12-31)

Critic panel scored the live page 92/100 and listed four minor faults. Page commit 6ff252dc27521c79ffb3df4320413f64f2ba9bc4; final page 22,739 bytes, sha256 11102e5ea7ca68f518cb7c2e37cc27712e14cfef5b5c261b2646a44716dd51ba. Nothing else changed: palette, type pair, hero fact order, photos, crops, reviews and footer layout stay as built.

Four fixes in looks/oz-floors/new/index.html:
1. Deleted the 600 to 899px max-width 560px rule on .work-photo. At 768x1024 the stair photo is 691.55px wide (826.2px tall) and fills its column; its right edge 722.27 is flush with .work-text right edge 722.27 (the rack photo below is also 691.55px wide), so no dead strip. At 640 it is 573.8px wide, right edge 599.39 flush with text; at 899 it is 812.08px wide, right edge 848.03 flush with text. naturalWidth 706 >= 691.55 at 768 DPR 1 and DPR 2 (browser selects oz-stair-760.webp at DPR 1 and oz-stair-1160.webp at DPR 2), naturalWidth 588 >= 573.8 at 640, naturalWidth 827 >= 812.08 at 899. No upscaling.
2. Underline offsets: .hero-phone text-underline-offset .26em (8.32px at 32px, 13px at 50px), .visit-phone .24em (10.08px at 42px, 18.24px at 76px), .foot-facts a 7px. Live computed styles matched. Zoom crops at 1440 and 390 show a clear gap between the parenthesis bottoms and the rule in hero, Visit and footer.
3. .rev-side blockquote p gets text-wrap:balance. At 1440 the James Goldstein quote sets on three lines: "“Their professionalism," / "attention to detail, and quality" / "of work really stood out.”" so the last line holds "stood out.”" with the closing quote. Checked 1024, 768 and 390: no new orphan; James ends "of work really stood out.”" at 1024 and 390 and "and quality of work really stood out.”" at 768; Melissa reads 2 lines at 1440 and 390, 3 lines at 1024, 1 line at 768.
4. .hero-hours span now has white-space:nowrap. At min-width 600px .hero-facts columns are minmax(0,1.2fr) minmax(min-content,.8fr); at min-width 960px they are minmax(0,4.7fr) minmax(0,4.1fr) minmax(min-content,3.2fr). At 600, 620, 631, 960 and 989 every hero-hours span is one line (height 25.19px), the hours column right edge equals the wrap right edge, and no hero child overlaps or overflows. Full sweep of 1601 widths from 320 to 1920: 0 sideways scroll, 0 split hour spans, 0 overlaps or overflows.

Live re-check after Pages deployed commit 6ff252d, cache buster on every URL, fresh browser contexts at DPR 1:

| Check | 1440x900 | 1024x768 | 768x1024 | 390x664 |
|---|---|---|---|---|
| Console errors / page errors | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Failed requests / HTTP 400+ | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Sideways scroll | none (1425 vs 1425) | none (1009 vs 1009) | none (753 vs 753) | none (375 vs 375) |
| Page height | 4771 | 3786 | 4843 | 4627 |
| Fonts | both loaded | both loaded | both loaded | both loaded |
| Images loaded / upscaled | 2 / 0 | 2 / 0 | 2 / 0 | 2 / 0 |
| Text under 16px / taps under 44px | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Loaded transfer (bytes) | 298,503 | 216,095 | 298,503 | 151,491 |

Loaded transfer at 390 is 151,491 bytes and at 1440 is 298,503 bytes. Files loaded: page 22,739 bytes, two woff2 fonts, stair (760w at 1440, 1024 and 768; 480w at 390) and racks (760w at 1440 and 768; 480w at 1024 and 390). Live first and full screenshots viewed at all four widths: work/shots/r2-live-{1440,1024,768,390}-{first,full}.jpg. Process note: the connected GitHub app hit a tool-argument size limit on the full page, so a temporary runner commit 2722508 rebuilt the page from round 1 commit 301241e, applied the four exact CSS edits, verified sha256 and removed the runner files in page commit 6ff252d; the final .github tree has no temporary files.
