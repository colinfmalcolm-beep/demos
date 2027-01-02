// Idempotent record patches for the JTG Drywall build, run on GitHub Actions before assets are built.
import fs from "node:fs";

// 1. Root demo index: add the JTG card and bump the New builds count.
{
  let h = fs.readFileSync("index.html", "utf8");
  if (!h.includes('looks/jtg-drywall/new/')) {
    const anchor = '<li class="site"><a class="card" href="looks/cd-roofing/new/">';
    const at = h.indexOf(anchor);
    if (at < 0) throw new Error("C&D card anchor not found in root index.html");
    const end = h.indexOf("</li>", at) + "</li>".length;
    const card = '\n    <li class="site"><a class="card" href="looks/jtg-drywall/new/"><img src="thumbs/jtg-drywall.jpg" width="500" height="312" alt="JTG Drywall Taping &amp; Renovations home page screenshot" loading="lazy"><span class="name">JTG Drywall Taping &amp; Renovations <span class="tag">New build</span><span class="meta">Drywall and taping, Cambridge</span></span></a></li>';
    h = h.slice(0, end) + card + h.slice(end);
    h = h.replace('<h2 id="new-builds">New builds <span class="count">(11)</span></h2>', '<h2 id="new-builds">New builds <span class="count">(12)</span></h2>');
    fs.writeFileSync("index.html", h);
    console.log("index card added");
  } else {
    console.log("index card already present");
  }
}

// 2. Design ledger row, right after C&D Roofing.
{
  const lines = fs.readFileSync("docs/system/ledger.md", "utf8").split("\n");
  if (!lines.some((x) => x.startsWith("| JTG Drywall"))) {
    const at = lines.findIndex((x) => x.startsWith("| C&D Roofing (new build"));
    if (at < 0) throw new Error("C&D row not found in ledger");
    const row = "| JTG Drywall Taping & Renovations (new build, `looks/jtg-drywall/new/`) | Drywall, steel framing, insulation and renovations, Cambridge; serves Southern Ontario | Staatliches 400 | Public Sans 100 to 900 (400 and 600 used) | #15171A ink, #22262C plate, #F4F2EC wall white, #DAD5C7 mud, #1F49C9 board blue, #173A9E hover, #55575A muted | E typographic, G framed wordmark supporting | Type-led cover: ink field, kicker, h1 \"Walls and ceilings, taped and finished.\", lead, blue square Call button and 4.6 from 20 Google reviews left; framed giant JTG plate right with 16 px corner labels and 6 px corner brackets; top bar inside ink, nav from 1340 px | No gallery. All four own Instagram photos are in-progress, cluttered shots and were rejected; no photos shown, no stock, no AI images | Six-row two-column index on wall white (steel framing, insulation, drywall, new builds, custom builds, renovations), no cards, no numbers; four staggered process notes on mud; closing giant phone on board blue | Framed giant cropped JTG on ink, board blue action and closing field, wall-white type field | Garonzi Tailored Interiors (Awwwards SOTD 29 Jun 2023); runners-up Studio Dado, Marvell Tile & Stone, LPAS, Dirty Hands; refs `docs/references/jtg-drywall.md`; facts `leads/jtg-drywall-facts.md` | Built 2027-01-02 at `looks/jtg-drywall/new/`. Facts from ContractorsRanked (Google listing data, 2026-12-29), Instagram bio and the brief; live Google listing could not be opened, review quotes not obtained. Town Cambridge (brief said Guelph; HomeStars says Kitchener), no street address published. No photos. Local QA at 1440, 1200, 1024, 768, 699, 390, 375 DPR 1 and 2: 0 sideways scroll, 0 console errors or failed requests, 0 text under 16 px, 0 taps under 44 px, body 18 px, phone and Call on first screen every width, weight 48 to 49 KB (1x). Critic round 1 (independent): design 8.0, copy and facts 9.0, technical 8.5; all faults above minor fixed and re-QA passed. Canonical, OG, noindex, HomeAndConstructionBusiness JSON-LD. No JavaScript, no hairlines, no motion. Live at `https://colinfmalcolm-beep.github.io/demos/looks/jtg-drywall/new/`. Pending owner approval |";
    lines.splice(at + 1, 0, row);
    fs.writeFileSync("docs/system/ledger.md", lines.join("\n"));
    console.log("ledger row added");
  } else {
    console.log("ledger row already present");
  }
}

// 3. References index row, right after C&D Roofing.
{
  const lines = fs.readFileSync("docs/references-index.md", "utf8").split("\n");
  if (!lines.some((x) => x.startsWith("| JTG Drywall"))) {
    const at = lines.findIndex((x) => x.startsWith("| C&D Roofing |"));
    if (at < 0) throw new Error("C&D row not found in references-index");
    lines.splice(at + 1, 0, "| JTG Drywall Taping & Renovations | `jtg-drywall` | full page at `looks/jtg-drywall/new/` | Model: [Garonzi Tailored Interiors](https://www.garonzi1925.com) (Awwwards SOTD 29 Jun 2023); runners-up: Studio Dado, Marvell Tile & Stone, LPAS, Dirty Hands | [`references/jtg-drywall.md`](references/jtg-drywall.md) |");
    fs.writeFileSync("docs/references-index.md", lines.join("\n"));
    console.log("references-index row added");
  } else {
    console.log("references-index row already present");
  }
}

// 4. Design fix pass 2027-01-02: bring the ledger row in line with the fixed page.
{
  let l = fs.readFileSync("docs/system/ledger.md", "utf8");
  if (!l.includes("Design fix pass 2027-01-02")) {
    l = l.replace("framed giant JTG plate right with 16 px corner labels and 6 px corner brackets; top bar inside ink, nav from 1340 px", "framed plate right holding the phone number set giant between 6 px corner brackets, 16 px corner tags from 761 px; top bar inside ink, nav from 1340 px");
    l = l.replace("Six-row two-column index on wall white (steel framing, insulation, drywall, new builds, custom builds, renovations), no cards, no numbers; four staggered process notes on mud; closing giant phone on board blue", "Five-row index on wall white under the heading (steel framing, insulation, drywall, new builds, renovations); four-across process row on mud (2x2 at 900 px, one column at 600 px); closing giant phone on board blue");
    l = l.replace("Framed giant cropped JTG on ink, board blue action and closing field, wall-white type field", "Framed giant phone number on ink (tags hidden under 761 px), board blue action and closing field, wall-white type field");
    l = l.replace("Pending owner approval |", "Design fix pass 2027-01-02: empty left column removed (heading above five full-width service rows), process steps even 4-across / 2x2 / one column, New builds and Custom builds merged, Renovations line made specific, Cambridge, Ontario printed twice, call column in plain prose, call line describes the call, hero plate holds the giant phone number. Fresh design critic after the pass: 9.0 / 10; tag overlap at 375, plate number scale at 699 to 1000, kicker balance, lead widow and footer wrap fixed. Pending owner approval |");
    fs.writeFileSync("docs/system/ledger.md", l);
    console.log("ledger fix pass applied");
  } else {
    console.log("ledger fix pass already applied");
  }
}
