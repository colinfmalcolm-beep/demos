#!/usr/bin/env node
// tools/supreme-eavestrough/apply-records.mjs
// Adds the Supreme Eavestrough & Exteriors card to the root index, the ledger
// row and the references-index block. Idempotent: skips anything already present.
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "../..");

{
  const file = path.join(ROOT, "index.html");
  let s = fs.readFileSync(file, "utf8");
  const card = '    <li class="site"><a class="card" href="looks/supreme-eavestrough/new/"><img src="thumbs/supreme-eavestrough.jpg" width="500" height="312" alt="Supreme Eavestrough and Exteriors home page screenshot" loading="lazy"><span class="name">Supreme Eavestrough &amp; Exteriors <span class="tag">New build</span><span class="meta">Siding contractor, Guelph</span></span></a></li>';
  if (!s.includes('href="looks/supreme-eavestrough/new/"')) {
    const anchor = '    <li class="site"><a class="card" href="looks/wheeldon-fencing/new/">';
    const at = s.indexOf(anchor);
    if (at < 0) throw new Error("index.html: Wheeldon card not found");
    const end = s.indexOf("\n", at);
    s = s.slice(0, end + 1) + card + "\n" + s.slice(end + 1);
    s = s.replace('<h2 id="new-builds">New builds <span class="count">(14)</span></h2>', '<h2 id="new-builds">New builds <span class="count">(15)</span></h2>');
    fs.writeFileSync(file, s);
    console.log("index.html card added, count 15");
  } else {
    console.log("index.html card already present");
  }
}

{
  const file = path.join(ROOT, "docs/system/ledger.md");
  let s = fs.readFileSync(file, "utf8");
  if (!s.includes("looks/supreme-eavestrough/new/")) {
    const row = "| Supreme Eavestrough & Exteriors (new build, `looks/supreme-eavestrough/new/`) | Siding contractor (eavestrough, soffit, fascia, siding), Guelph; 32 Ferndale Ave | Bricolage Grotesque 800 | Barlow 400 and 600 | #10181E ink, #F4F1EA paper, #E3DCCF sand, #1F5FA8 sky (deep sky in gps-07), #C7DBF0 sky light on ink, #4B5359 muted | A editorial / photo-led with C service-led detail | Hero pattern 2: wide 2:1 photo band of gps-05 on ink, header bar above, then headline, lead, sky Call button and rating on ink (3:2 photo band on phones) | Three own photos on sand: gps-02 full-width 2:1 band over gps-01 square tile and gps-07 tall 4:5 portrait in a 5/7 split | Editorial ruled menu on paper, four rows, display names left, one plain sentence right | Sky-blue review band between ink cover and ink close; phone as display type at the close | Klindworth Roofing (Awwwards Honorable Mention 4 April 2024); expectations only: Gutters Up, Southcote Construction, Artisan Roofing | Built 2027-01-02. Facts `leads/supreme-eavestrough-facts.md`; reference `docs/references/supreme-eavestrough.md`. Old site supreme-eavestrough.ca returns 404 |";
    const lines = s.split("\n");
    let at = -1;
    for (let i = 0; i < lines.length; i++) if (lines[i].startsWith("| Wheeldon Fencing (new build")) at = i;
    if (at < 0) throw new Error("ledger: Wheeldon row not found");
    lines.splice(at + 1, 0, row);
    fs.writeFileSync(file, lines.join("\n"));
    console.log("ledger row added");
  } else {
    console.log("ledger row already present");
  }
}

{
  const file = path.join(ROOT, "docs/references-index.md");
  let s = fs.readFileSync(file, "utf8");
  if (!s.includes("supreme-eavestrough")) {
    const block = "\n## New-system build: Supreme Eavestrough & Exteriors (Guelph)\n\nSupreme Eavestrough & Exteriors, `looks/supreme-eavestrough/new/index.html` (new build 2027-01-02; no earlier looks exist). Facts `leads/supreme-eavestrough-facts.md`; reference note `docs/references/supreme-eavestrough.md`.\n\n- [Klindworth Roofing](https://klindworthroofing.com/) (model): roofing, The Woodlands TX. Awwwards Honorable Mention 4 April 2024 (checked 2027-01-02). Big display headline over a tall photo, one giant display word above the work photos, alternating dark and light grounds with air, phone as display type at the close. Taken: the display scale, the alternating grounds and the giant phone close. Not taken: code, copy, serif face, cream and rust palette, photos or motion.\n- [Gutters Up](https://www.guttersup.ca/) (trade expectations): Ontario eavestrough, soffit, fascia and siding. Taken: name the four trades plainly, the service area, a phone and a quote path. Not taken: their insured/WSIB/warranty claims, the \"#1\" line, the marketing copy.\n- [Southcote Construction](https://southcoteconstruction.com/) (trade expectations): Ancaster siding and exterior contractor. Taken: siding, soffit, fascia and eavestrough shown as one set; recent work photos. Not taken: their Inter/pill-button template look, stock copy, form-led hero.\n- [Artisan Roofing](https://artisanroofing.ca/) (Awwwards Nominee 12 March 2026; rejected as a look model): the live homepage is a stock-photo marketing template with a yellow bar and a lead form.\n";
    s = s.replace(/\s*$/, "\n") + block;
    fs.writeFileSync(file, s);
    console.log("references-index block added");
  } else {
    console.log("references-index block already present");
  }
}
