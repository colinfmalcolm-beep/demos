#!/usr/bin/env node
// tools/wheeldon-fencing/apply-records.mjs
// Adds the Wheeldon Fencing card to the root index, the ledger row and the
// references-index block. Idempotent: skips anything already present.
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "../..");

// 1. Root index card and count.
{
  const file = path.join(ROOT, "index.html");
  let s = fs.readFileSync(file, "utf8");
  const card = '    <li class="site"><a class="card" href="looks/wheeldon-fencing/new/"><img src="thumbs/wheeldon-fencing.jpg" width="500" height="312" alt="Wheeldon Fencing home page screenshot" loading="lazy"><span class="name">Wheeldon Fencing <span class="tag">New build</span><span class="meta">Fence contractor, Guelph</span></span></a></li>';
  if (!s.includes('href="looks/wheeldon-fencing/new/"')) {
    const anchor = '    <li class="site"><a class="card" href="looks/backsplash-pros/new/">';
    const at = s.indexOf(anchor);
    if (at < 0) throw new Error("index.html: Backsplash card not found");
    const end = s.indexOf("\n", at);
    s = s.slice(0, end + 1) + card + "\n" + s.slice(end + 1);
    s = s.replace('<h2 id="new-builds">New builds <span class="count">(13)</span></h2>', '<h2 id="new-builds">New builds <span class="count">(14)</span></h2>');
    fs.writeFileSync(file, s);
    console.log("index.html card added, count 14");
  } else {
    console.log("index.html card already present");
  }
}

// 2. Ledger row after Backsplash Pros.
{
  const file = path.join(ROOT, "docs/system/ledger.md");
  let s = fs.readFileSync(file, "utf8");
  if (!s.includes("looks/wheeldon-fencing/new/")) {
    const row = "| Wheeldon Fencing (new build, `looks/wheeldon-fencing/new/`) | Fence contractor (wood privacy fences, custom gates, fence replacement, chain link replacement), Guelph area; no street address listed, serves Guelph and surrounding areas | Albert Sans 800 | Hanken Grotesk 400 and 600 | #F7F4EE paper, #FFFFFF white, #1E1B17 ink, #8F4A20 cedar (fresh cedar in gps-02 and gps-07), #E9C9A9 cedar light on dark, #5A5148 muted | A photo-led, full-bleed cover | Full-bleed gps-10 cedar-fence cover at 100svh: white brand plate top left, small caps nav and phone top right, white h1, lead, cedar Call button and rating low left over an ink wash; phones get ink bar, 3:2 photo band and copy underneath | Three own photos on ink: gps-02 full width 16:9 over gps-07 and gps-01 in a 7/5 split with shared height; no captions | Four open text blocks in two columns on paper; no cards and no rules | White brand plate on a cedar-fence cover; cedar review and call fields | Hays Woodworking Group Inc (Awwwards Honorable Mention 26 June 2025); runners-up Tuinen in stijl, Acacia Landscaping + Design, Tier II | Built 2027-01-02. Facts `leads/wheeldon-fencing-facts.md`; reference `docs/references/wheeldon-fencing.md`. Pending critic pass and owner approval |";
    const lines = s.split("\n");
    let at = -1;
    for (let i = 0; i < lines.length; i++) if (lines[i].startsWith("| Backsplash Pros & Renovation (new build")) at = i;
    if (at < 0) throw new Error("ledger: Backsplash row not found");
    lines.splice(at + 1, 0, row);
    fs.writeFileSync(file, lines.join("\n"));
    console.log("ledger row added");
  } else {
    console.log("ledger row already present");
  }
}

// 3. References index block at the end.
{
  const file = path.join(ROOT, "docs/references-index.md");
  let s = fs.readFileSync(file, "utf8");
  if (!s.includes("wheeldon-fencing")) {
    const block = "\n## New-system build: Wheeldon Fencing (Guelph)\n\nWheeldon Fencing, `looks/wheeldon-fencing/new/index.html` (new build 2027-01-02; no earlier looks exist). Facts `leads/wheeldon-fencing-facts.md`; reference note `docs/references/wheeldon-fencing.md`.\n\n- [Hays Woodworking Group Inc](https://www.hayswoodworking.com/) (winner): custom millwork, GTA. Awwwards Honorable Mention 26 June 2025 (checked on awwwards.com 2027-01-02). Full-bleed finished-woodwork cover at 100vh with a white brand plate top left, small spaced caps nav over the photo and a bold white headline low left; white editorial sections under it with large project photos, plain-text services and generous air. Taken: the cover composition and the white-section rhythm. Not taken: code, copy, logo, photos, millwork subject or motion.\n- [Tuinen in stijl](https://www.tuineninstijl.be/): Awwwards Honorable Mention 5 January 2025. Runner-up. Lost: quiet Belgian garden-designer portfolio, soft for a call-a-fencer trade.\n- [Acacia Landscaping + Design](https://acaciadesign.com.au/): Awwwards Honorable Mention 30 June 2023. Runner-up. Lost: hero renders as a blank animated panel signed out.\n- [Tier II](https://tier-ii.com/): Awwwards Honorable Mention 23 January 2026. Runner-up. Lost: captcha wall and commercial landscape architecture focus.\n- Checked and not used: Ferrumpipe (SOTD 2020, site dead), Cedar Springs Landscapes (already the Tortuga model), The Garden Builders and Final Touch Carpentry (nominees only).\n";
    s = s.replace(/\s*$/, "\n") + block;
    fs.writeFileSync(file, s);
    console.log("references-index block added");
  } else {
    console.log("references-index block already present");
  }
}
