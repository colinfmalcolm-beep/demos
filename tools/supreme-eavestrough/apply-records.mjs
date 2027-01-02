#!/usr/bin/env node
// tools/supreme-eavestrough/apply-records.mjs
// Adds the Supreme Eavestrough & Exteriors card to the root index, the ledger
// row and the references-index block, and keeps the ledger row, reference
// note and facts design lock at the as-built text. Idempotent.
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
    const row = "| Supreme Eavestrough & Exteriors (new build, `looks/supreme-eavestrough/new/`) | Siding contractor (eavestrough, soffit, fascia, siding), Guelph; 32 Ferndale Ave | Bricolage Grotesque 800 | Barlow 400 and 600 | #10181E ink, #F4F1EA paper, #E3DCCF sand, #1F5FA8 sky (deep sky in gps-07), #C7DBF0 sky light on ink, #4B5359 muted | A editorial / photo-led with C service-led detail | Type-led hero on ink: header bar, kicker, headline, lead, sky Call button and rating, then the gps-05 band under it (16:9 desktop, 3:2 phone) | Two own photos on sand as one asymmetric set: gps-02 house at 7 columns beside the gps-07 eave corner 4:5 portrait at 5 columns, equal height (bands on tablet, portrait on phone) | Editorial ruled menu on paper, four rows, display names left, one plain sentence right on the name baseline, right-aligned at 1000px and up | Sky-blue review band between ink cover and ink close; phone as display type at the close | Klindworth Roofing (Awwwards Honorable Mention 4 April 2024); expectations only: Gutters Up, Southcote Construction, Artisan Roofing | Built 2027-01-02. Facts `leads/supreme-eavestrough-facts.md`; reference `docs/references/supreme-eavestrough.md`. Old site supreme-eavestrough.ca returns 404 |";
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
  const fixes = [
    ["Hero pattern 2: wide 2:1 photo band of gps-05 on ink, header bar above, then headline, lead, sky Call button and rating on ink (3:2 photo band on phones)", "Type-led hero on ink: header bar, kicker, headline, lead, sky Call button and rating, then the gps-05 band under it (16:9 desktop, 3:2 phone)"],
    ["Three own photos on sand: gps-02 full-width 2:1 band over gps-01 square tile and gps-07 tall 4:5 portrait in a 5/7 split", "Two own photos on sand as one asymmetric set: gps-02 house at 7 columns beside the gps-07 eave corner 4:5 portrait at 5 columns, equal height (bands on tablet, portrait on phone)"],
    ["Three own photos on sand as two stacked bands: gps-02 (2:1) over the gps-07 eave corner (wide 2.36:1 from 640px up, 4:5 portrait on phones)", "Two own photos on sand as one asymmetric set: gps-02 house at 7 columns beside the gps-07 eave corner 4:5 portrait at 5 columns, equal height (bands on tablet, portrait on phone)"],
    ["display names left, one plain sentence right |", "display names left, one plain sentence right on the name baseline, right-aligned at 1000px and up |"],
  ];
  let changed = false;
  for (const [a, b] of fixes) if (s.includes(a)) { s = s.replace(a, b); changed = true; }
  if (changed) { fs.writeFileSync(file, s); console.log("ledger row updated to as built"); }
}

{
  const file = path.join(ROOT, "docs/references/supreme-eavestrough.md");
  let s = fs.readFileSync(file, "utf8");
  const fixes = [
    ["a wide 2:1 photo band of a white sided house with black soffit, fascia and eavestrough (gps-05) on ink, with the headline and Call button below it on the ink field (wrong for a full-bleed cover: the truck at the photo edge and the bright sky)", "a type-led first screen on ink (kicker, headline, lead, sky-blue Call button, rating) with a wide band of a white sided house with black soffit, fascia and eavestrough (gps-05, 16:9 desktop 3150x1772, 3:2 phone 2950x1967) directly under it (not a full-bleed cover: the truck at the right edge and the bright sky)"],
    ["a closing four-cell fact block (address, hours, service area, owner)", "a closing four-cell fact block (address, hours, service area, owner); a work set of two sunny own photos as one asymmetric pair (gps-02 house at 7 columns beside the gps-07 eave 4:5 portrait at 5 columns, equal height; bands on tablet, stacked on phone), the overcast gps-01 dropped after critic pass 1; the close facts in four columns across the wrap"],
    ["a work set of two sunny bands only (gps-02 and the gps-07 eave corner), the overcast gps-01 dropped after critic pass 1", "a work set of two sunny own photos as one asymmetric pair (gps-02 house at 7 columns beside the gps-07 eave 4:5 portrait at 5 columns, equal height; bands on tablet, stacked on phone), the overcast gps-01 dropped after critic pass 1; the close facts in four columns across the wrap"],
  ];
  let changed = false;
  for (const [a, b] of fixes) if (s.includes(a)) { s = s.replace(a, b); changed = true; }
  if (changed) { fs.writeFileSync(file, s); console.log("reference note updated to as built"); }
}

{
  const file = path.join(ROOT, "leads/supreme-eavestrough-facts.md");
  let s = fs.readFileSync(file, "utf8");
  const a = 'Lead: "Clay does the metal work and the siding himself, and bends the pieces on site to fit."';
  const b = 'Lead: "Clay does the metal work and the siding himself, and bends the pieces by hand to fit."';
  if (s.includes(a)) { s = s.replace(a, b); fs.writeFileSync(file, s); console.log("facts design lock lead corrected"); }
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
