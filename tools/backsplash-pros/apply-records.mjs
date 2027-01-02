// tools/backsplash-pros/apply-records.mjs
// Idempotent record patches for the Backsplash Pros build: root index card,
// design ledger row, references index row and the post-QA page fit fixes.
// Run before assets in CI.
import fs from "node:fs";

// 1. Root demo index: add the Backsplash Pros card after JTG and bump the New builds count.
{
  let h = fs.readFileSync("index.html", "utf8");
  if (!h.includes("looks/backsplash-pros/new/")) {
    const anchor = '<li class="site"><a class="card" href="looks/jtg-drywall/new/">';
    const at = h.indexOf(anchor);
    if (at < 0) throw new Error("JTG card anchor not found in root index.html");
    const end = h.indexOf("</li>", at) + "</li>".length;
    const card = '\n    <li class="site"><a class="card" href="looks/backsplash-pros/new/"><img src="thumbs/backsplash-pros.jpg" width="500" height="312" alt="Backsplash Pros &amp; Renovation home page screenshot" loading="lazy"><span class="name">Backsplash Pros &amp; Renovation <span class="tag">New build</span><span class="meta">Tile and bathroom renovation, Milton</span></span></a></li>';
    h = h.slice(0, end) + card + h.slice(end);
    h = h.replace('<h2 id="new-builds">New builds <span class="count">(12)</span></h2>', '<h2 id="new-builds">New builds <span class="count">(13)</span></h2>');
    fs.writeFileSync("index.html", h);
    console.log("index card added");
  } else {
    console.log("index card already present");
  }
}

// 2. Design ledger row, right after JTG Drywall.
{
  const lines = fs.readFileSync("docs/system/ledger.md", "utf8").split("\n");
  if (!lines.some((x) => x.startsWith("| Backsplash Pros & Renovation"))) {
    const at = lines.findIndex((x) => x.startsWith("| JTG Drywall Taping & Renovations (new build"));
    if (at < 0) throw new Error("JTG row not found in ledger");
    const row = '| Backsplash Pros & Renovation (new build, `looks/backsplash-pros/new/`) | Tile, bathroom, kitchen and basement renovation, Milton; serves Halton, Hamilton and surrounding areas (Milton, Burlington, Hamilton, Waterdown; Facebook lists Oakville, Cambridge, Guelph) | Syne 700/800 | Onest 400/600 | #111A22 ink, #F4F1EA porcelain, #DCE5EA mist, #1B4463 cabinet blue (blue cabinets in listing photo gps-03), #12324B hover, #D6E3EC and #C4D6E2 on dark, #3C4C58 muted | A editorial / photo-led, F asymmetric supporting | Split cover: ink copy panel left (kicker, h1 "Bathrooms, kitchens and all the tile.", lead, porcelain square Call button, quiet See the work, 5.0 from 98 Google reviews) and full-height gps-10 bathroom photo plate right; top bar inside ink, nav from 1400 px; phones copy first then 4:3 photo band | Grout mosaic on porcelain: row 1 three tall tiles 5/4/3 (grass-05 bathroom, grass-01 kitchen, gps-04 hex backsplash), row 2 wide gps-01 kitchen beside a solid cabinet-blue Milton place tile; single column max 640 px below 980 px; six own Google photos, one grade 0.8, no upscaling | Five plain service rows on cabinet blue with no rules or cards (Bathrooms, Kitchens, Basements, Tile and backsplash, Feature walls and fireplaces) | Grout-jointed photo mosaic with a blue place tile, Syne display on porcelain, cabinet blue and mist grounds, own laundry-room photo beside the matching review | KARAK (karak.at/en, Awwwards SOTD 9 Apr 2022); runners-up Pizzato, Jonite, Dirty Hands; refs `docs/references/backsplash-pros.md`; facts `leads/backsplash-pros-facts.md` | Built 2027-01-02 at `looks/backsplash-pros/new/`. Facts from the live Google listing, ContractorsRanked, Instagram and Facebook. Town Milton (brief said Guelph area; Guelph is on the Facebook city list). No street address found. QA, critics and live URL recorded in facts sections 6 and 7. Pending owner approval |';
    lines.splice(at + 1, 0, row);
    fs.writeFileSync("docs/system/ledger.md", lines.join("\n"));
    console.log("ledger row added");
  } else {
    console.log("ledger row already present");
  }
}

// 3. References index row, right after JTG Drywall.
{
  const lines = fs.readFileSync("docs/references-index.md", "utf8").split("\n");
  if (!lines.some((x) => x.startsWith("| Backsplash Pros & Renovation"))) {
    const at = lines.findIndex((x) => x.startsWith("| JTG Drywall Taping & Renovations |"));
    if (at < 0) throw new Error("JTG row not found in references-index");
    lines.splice(at + 1, 0, "| Backsplash Pros & Renovation | `backsplash-pros` | full page at `looks/backsplash-pros/new/` | Model: [KARAK](https://karak.at/en) (Awwwards SOTD 9 Apr 2022); runners-up: Pizzato, Jonite, Dirty Hands | [`references/backsplash-pros.md`](references/backsplash-pros.md) |");
    fs.writeFileSync("docs/references-index.md", lines.join("\n"));
    console.log("references-index row added");
  } else {
    console.log("references-index row already present");
  }
}

// 4. Mobile fit fixes applied after live QA round 1 (tap targets, hero heading fit, giant phone fit).
{
  const p = "looks/backsplash-pros/new/index.html";
  let h = fs.readFileSync(p, "utf8");
  const fixes = [
    ['.brand{font-family:"Syne",sans-serif;font-weight:700;font-size:16px;line-height:1.2;letter-spacing:.005em;text-decoration:none;color:var(--porcelain)}',
     '.brand{display:inline-flex;align-items:center;min-height:44px;font-family:"Syne",sans-serif;font-weight:700;font-size:16px;line-height:1.2;letter-spacing:.005em;text-decoration:none;color:var(--porcelain)}'],
    ['.nav a{display:inline-flex;align-items:center;min-height:44px;font-size:16px;color:var(--mist-soft);text-decoration:none}',
     '.nav a{display:inline-flex;align-items:center;justify-content:center;min-width:44px;min-height:44px;font-size:16px;color:var(--mist-soft);text-decoration:none}'],
    ['.hero-copy{display:flex;flex-direction:column;padding:0 clamp(28px,3.9vw,56px) clamp(28px,4vw,44px)}',
     '.hero-copy{display:flex;flex-direction:column;min-width:0;padding:0 clamp(28px,3.9vw,56px) clamp(28px,4vw,44px)}'],
    ['.hero-media{min-height:100%}', '.hero-media{min-width:0;min-height:100%}'],
    ['.hero h1{font-family:"Syne",sans-serif;font-weight:800;font-size:clamp(42px,5.05vw,76px);line-height:.98;letter-spacing:-.025em;margin-top:18px}',
     '.hero h1{font-family:"Syne",sans-serif;font-weight:800;font-size:clamp(40px,4.65vw,70px);line-height:.98;letter-spacing:-.025em;margin-top:18px}'],
    ['  .hero{grid-template-columns:1fr;min-height:0}', '  .hero{grid-template-columns:minmax(0,1fr);min-height:0}'],
    ['  .hero h1{font-size:clamp(38px,10.6vw,56px);margin-top:14px}', '  .hero h1{font-size:clamp(30px,8.5vw,52px);margin-top:14px}'],
    ['  .phone{font-size:clamp(34px,10.8vw,56px)}', '  .phone{font-size:clamp(24px,7.3vw,56px)}'],
    ['@media (max-width:419px){\n  .hero h1{font-size:clamp(36px,10.4vw,44px)}\n  .phone{font-size:clamp(30px,9.6vw,40px)}\n}',
     '@media (max-width:419px){\n  .phone{font-size:clamp(24px,7.3vw,34px)}\n}'],
  ];
  let changed = 0;
  for (const [a, b] of fixes) {
    if (h.includes(a)) { h = h.replace(a, b); changed++; }
  }
  if (changed) { fs.writeFileSync(p, h); console.log("page fit fixes applied:", changed); }
  else console.log("page fit fixes already applied");
}
