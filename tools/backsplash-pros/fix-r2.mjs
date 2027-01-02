// tools/backsplash-pros/fix-r2.mjs
// Critic round 1 fixes for the Backsplash Pros page: town and promise on the first
// screen, Guelph in the service area, copy polish, mobile mosaic rhythm, review
// hierarchy, nav at 980 to 1399, 320 px fit and 2x margin. Idempotent.
import fs from "node:fs";
const p = "looks/backsplash-pros/new/index.html";
let h = fs.readFileSync(p, "utf8");
const fixes = [
  ["          <p class=\"free\">Free estimates.</p>\n", ""],
  ["<p class=\"kicker\">Tile and bathroom renovation</p>", "<p class=\"kicker\">Tile and bathroom renovation in Milton</p>"],
  ["<p class=\"rating\"><strong>5.0</strong> from 98 Google reviews</p>\n      </div>", "<p class=\"rating\"><strong>5.0</strong> from 98 Google reviews</p>\n        <p class=\"promise\"><strong>Free estimates.</strong> Serving Milton, Guelph, Burlington, Hamilton and Waterdown.</p>\n      </div>"],
  [".rating strong{font-family:\"Syne\",sans-serif;font-weight:700;font-size:18px;color:#fff}\n", ".rating strong{font-family:\"Syne\",sans-serif;font-weight:700;font-size:18px;color:#fff}\n.promise{margin-top:10px;max-width:46ch;font-size:16px;line-height:1.45;color:var(--mist-text)}\n.promise strong{font-weight:600;color:var(--porcelain)}\n"],
  ["Bathroom, kitchen and basement renovations, backsplashes and custom tile in Milton, Burlington and Hamilton. Rated 5.0 from 98 Google reviews. Call (647) 891-4575.", "Bathroom, kitchen and basement renovations, backsplashes and custom tile in Milton, Guelph, Burlington and Hamilton. Rated 5.0 from 98 Google reviews. Call (647) 891-4575."],
  ["<p>Serving Burlington, Hamilton, Waterdown and surrounding areas.</p>\n          </div>", "<p>Serving Guelph, Burlington, Hamilton, Waterdown and surrounding areas.</p>\n          </div>"],
  ["Domenic and his team renovate bathrooms, kitchens and basements, and handle the tile, carpentry and finish.", "Domenic and his team renovate bathrooms, kitchens and basements. They also handle the tile, carpentry and finishing."],
  ["Domenic and his team take on bathrooms, kitchens, basements and the tile in between.", "We take on the whole room, plus the fireplaces and carpentry around it."],
  [".free{font-size:16px;line-height:1.4;color:var(--mist-soft)}\n", ""],
  ["<p>Kitchen renovations, including the backsplash, the floor and the tile.</p>", "<p>Kitchen renovations, including the backsplash, floor tile and finishes.</p>"],
  ["<p>Basement washrooms, laundry rooms and floors.</p>", "<p>Basement washrooms, laundry rooms and floors, like the one shown on this page.</p>"],
  ["<p class=\"note\">Showers, kitchen tile, a backsplash and a laundry floor.</p>", "<p class=\"note\">Showers, kitchen tile, a backsplash and a laundry room floor.</p>"],
  ["<cite>Peter Barber <span>, Google review</span></cite>", "<cite>Peter Barber, <span>Google review</span></cite>"],
  ["<cite>Sofia King <span>, Google review</span></cite>", "<cite>Sofia King, <span>Google review</span></cite>"],
  ["Tell him the room, the size and what needs tile.", "Tell him which room, how big it is and what you want tiled."],
  ["<html lang=\"en\">", "<html lang=\"en-CA\">"],
  ["<h3>Milton</h3>", "<p class=\"place\">Milton</p>"],
  [".local h3{font-family:\"Syne\",sans-serif;font-weight:800;font-size:clamp(34px,3.6vw,50px);line-height:1;letter-spacing:-.02em;color:#fff}", ".local .place{font-family:\"Syne\",sans-serif;font-weight:800;font-size:clamp(34px,3.6vw,50px);line-height:1;letter-spacing:-.02em;color:#fff}"],
  ["<a class=\"brand\" href=\"#main\">Backsplash Pros &amp; Renovation</a>", "<a class=\"brand\" href=\"#main\" aria-label=\"Backsplash Pros &amp; Renovation\"><span class=\"brand-short\">Backsplash Pros</span><span class=\"brand-long\"> &amp; Renovation</span></a>"],
  [".head{display:grid;grid-template-columns:1fr auto;align-items:end;gap:14px 32px;margin-bottom:clamp(22px,2.6vw,36px)}", ".head{display:grid;grid-template-columns:1fr;align-items:start;gap:10px;margin-bottom:clamp(22px,2.6vw,36px)}"],
  [".head .note{max-width:30ch;padding-bottom:6px;font-size:17px;line-height:1.45;color:var(--muted)}", ".head .note{max-width:48ch;padding-bottom:0;font-size:17px;line-height:1.45;color:var(--muted)}"],
  ["sizes=\"(max-width: 979px) min(640px, calc(100vw - 40px)), 41vw\"", "sizes=\"(max-width: 979px) min(600px, calc(100vw - 40px)), 41vw\""],
  ["sizes=\"(max-width: 979px) min(640px, calc(100vw - 40px)), 32vw\"", "sizes=\"(max-width: 979px) min(600px, calc(100vw - 40px)), 32vw\""],
  ["sizes=\"(max-width: 979px) min(640px, calc(100vw - 40px)), 24vw\"", "sizes=\"(max-width: 979px) min(600px, calc(100vw - 40px)), 24vw\""],
  ["sizes=\"(max-width: 979px) min(640px, calc(100vw - 40px)), 48vw\"", "sizes=\"(max-width: 979px) min(600px, calc(100vw - 40px)), 48vw\""],
  ["  .mosaic{max-width:640px;margin:0 auto}\n  .mosaic-row1{grid-template-columns:1fr;height:auto;gap:14px}\n  .mosaic-row1 .tile{aspect-ratio:4/5}\n  .mosaic-row2{grid-template-columns:1fr;gap:14px}\n", "  .mosaic{max-width:600px;margin:0 auto}\n  .mosaic-row1{grid-template-columns:7fr 5fr;height:auto;gap:14px;align-items:start}\n  .mosaic-row1 .tile{aspect-ratio:auto}\n  .mosaic-row1 .tile:nth-child(1){grid-column:1/-1;aspect-ratio:4/3}\n  .mosaic-row1 .tile:nth-child(1) img{object-position:50% 45%}\n  .mosaic-row1 .tile:nth-child(2){aspect-ratio:3/4}\n  .mosaic-row1 .tile:nth-child(3){aspect-ratio:9/16;margin-top:26px}\n  .mosaic-row2{grid-template-columns:1fr;gap:14px}\n"],
  ["  .phone{font-size:clamp(24px,7.3vw,56px)}", "  .phone{font-size:clamp(20px,6.9vw,56px)}"],
  ["  .phone{font-size:clamp(24px,7.3vw,34px)}", "  .phone{font-size:clamp(20px,6.9vw,34px)}"],
  [".hero-body{flex:1;display:flex;flex-direction:column;justify-content:center;padding:clamp(26px,5vh,60px) 0 8px}", ".hero-body{flex:1;display:flex;flex-direction:column;justify-content:center;padding:clamp(20px,4vh,44px) 0 8px}"],
  [".rating{margin-top:24px;font-size:16px;color:var(--mist-soft)}", ".rating{margin-top:20px;font-size:16px;color:var(--mist-soft)}"],
  ["    Hero gps-10 3024x4032 (box 0,0 2800x4032; phone band 0,560 2800x2100).", "    Hero gps-10 3024x4032 (box 0,0 2800x4032; phone band 0,320 2800x2100)."],
  [".quote cite span{font-weight:400}\n", ".quote cite span{font-weight:400}\n.quote:first-of-type blockquote{font-size:clamp(22px,2vw,29px);line-height:1.32}\n.quote + .quote{margin-top:24px}\n.quote + .quote blockquote{font-size:clamp(18px,1.45vw,21px);line-height:1.42}\n.quote + .quote .job{font-weight:400;color:var(--muted)}\n"],
  ["  .brand{flex:0 1 auto;max-width:55vw;font-size:16px}\n", "  .brand{flex:0 1 auto;max-width:55vw;font-size:16px}\n  .brand-long{display:none}\n"],
  ["@media (max-width:979px){\n  .hero{grid-template-columns:minmax(0,1fr);min-height:0}", "@media (min-width:980px) and (max-width:1399px){\n  .bar{flex-wrap:wrap;padding-bottom:8px;row-gap:0}\n  .nav{display:flex;order:3;flex-basis:100%;margin-left:0;gap:24px}\n  .nav+.barphone{margin-left:auto}\n}\n@media (max-width:979px){\n  .hero{grid-template-columns:minmax(0,1fr);min-height:0}"],
];
let changed = 0;
for (const [a, b] of fixes) {
  if (b === "") {
    if (h.includes(a)) { h = h.replace(a, ""); changed++; }
  } else if (!h.includes(b) && h.includes(a)) {
    h = h.replace(a, b); changed++;
  }
}
if (changed) { fs.writeFileSync(p, h); console.log("critic round 1 fixes applied:", changed); }
else console.log("critic round 1 fixes already applied");
