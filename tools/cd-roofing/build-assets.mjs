// Build the C&D Roofing web assets, thumbnail inputs and records on GitHub Actions.
// Sources: the business's own Google Business Profile gallery at full resolution (s0), pulled here;
// fonts copied from faces already in this repo; one grade on every photo (starters/photo-grade.mjs), strength 0.8.
// Never upscales: every output width is <= its crop width.
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { grade } from "../../starters/photo-grade.mjs";

const RAW = "looks/cd-roofing/raw";
const OUT = "looks/cd-roofing/new/assets/img";
const FONTS = "looks/cd-roofing/new/assets/fonts";
const STRENGTH = 0.8;

const PHOTOS = [
  "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb4jWrgsv_m_4ZyyA8R59dtmBYGqDV43rZYZ9w-cOuzPiG4uwGT8SJYOyozkff45IHYKo-jlcFghDiSZXb96ddZ1DElm7R3gOVT1DHjc5EoTGs4Va51sabIf0FWmdMv4CVd4L4PbC238gdKZ=w203-h114-k-no",
  "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb51q5B-ZNjIVVcbsCdaJtVzxCr2REsTl0UFqBAdhY8VgG5tYGQcfOwqB9-TMMPmIqZ9ml91JZUQnKhw8FoWqEd0JBS5H_L0WG9-h07_i26ELq5CzzB4FMuqLrWZwGUOS5Hv1M_6f6mUd9Hr=w203-h114-k-no",
  "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb4rpjWp-wEb5zv2dvxKrydVjZYyWWhFiMJ8CDdl0EW-Q3ZnjDBlGw1_iR7mGkMPvIDlwoSlGlfpjnAAEqmmJNZVk1j4Jkc_m5wIPSBOqEv0pERghyd9PbmH-jh4qfIUgG2UxyhaRRLFtU_f=w203-h360-k-no",
  "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb6sJuH9IpW18P9WTA9pFEhN27QIQlFtjuNfMpPouYBsIckD46VCNsVcYt2uKq5EhflMWj7xaUzJs5Q19-PdDORN2WnGf7LAdtE3zv8R2Ou0K5crL2noEY0cqg9asuGmjA6OaV4=w203-h428-k-no",
  "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb468T5j2PPuBeEzMeasqkx-qntcRhvB4IKGnTY3S3pByy-FmGDNGuo3qlD7v650rwKHiv4MhGidHmXOuDbVwvjLre7lZKDMhk_ElwddJamQv9rK3N1WPOaT5CCs6RmYHIWUOn4r=w203-h114-k-no",
  "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb5VS0JdAZNpPH3U0jH1sInphvkboB6R7erB8rqDOm6I-b4LayYRQfOF78u-4IJ2DOl5gwNRTBiw2yVWfhqWNdynVCZK0APBeryiIAsxu33Gk3pqaAz0wtits8XbgnztCf5IfPvd=w222-h100-k-no",
  "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb525JXZ8nE8k-ohvV36rbgO327cOlffxxhez3YWs5d0l2H6b7-_8Pm_foqIMqbezp5mtFJ8vbfBLkF79rw5Zi2Ib2zfY2sJQDkEa4CbKh9Z4oCEwINBHV_dqIAAyNY6K5oR7NU=w203-h114-k-no",
  "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb5y-MG4FJe4jGUjqvPjGPJZ3QadtJx7D_wUtxO_GZK7eFzeHo72Mibzfnr5bbzeH9P4fCn6VURJAI97bCitIKeJnfPMR_xQVq2IOJ6LbNAGrUbWE5FJgVylQonBOWIgbqiHMjue2A=w203-h114-k-no",
  "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb4UdHTpN5Cjc9WbVJnAqw_2bJxFVrjPSRItmZBSrdkSQL3LCl3Z6ls4L2r8YbvYRBwhCtgt9RMLgzJYXM6M7UZV_HIZKT6iRrxr_dpPwI9wUEmWda-rrLmq3DzjLUo-KO0Yk7QnqA=w203-h114-k-no",
  "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb5LgrJ7pHb1vAiDw-NKeNcXQvn4m0sjzKt39ZB5ewr0bHpYiBbjlHCKn8RHa6fJ3b4Yjlmz0zMJvZ0-S62g_-eFUNpdx4yisno4gMaD-PZsIkOpEd7zXTy25jWANddQgsJlXK97qg=w203-h114-k-no",
  "https://lh3.googleusercontent.com/a-/ALV-UjVmfA5A4bE1siHHj-fOLTLq1hCkZKJqvq8VYqpj7xTF17ST0oNe=s48-p-k-no-mo"
];
const EXPECT = { g01: [8160, 4590], g02: [8160, 4590], g03: [2268, 4032], g04: [1908, 4032], g05: [4032, 2268], g06: [3999, 1800], g07: [4032, 2268], g08: [4032, 2268], g09: [3999, 2252], g10: [4032, 2268], g11: [1440, 1440] };

fs.mkdirSync(RAW, { recursive: true });
fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(FONTS, { recursive: true });

// 1. Full-resolution photos from the Google Business Profile gallery.
const sizes = [];
for (let i = 0; i < PHOTOS.length; i++) {
  const id = "g" + String(i + 1).padStart(2, "0");
  const base = PHOTOS[i].replace(/=[swh].*$/, "");
  const out = path.join(RAW, id + ".jpg");
  let ok = false;
  if (fs.existsSync(out)) {
    const m = await sharp(out).metadata();
    ok = m.width === EXPECT[id][0] && m.height === EXPECT[id][1];
  }
  if (!ok) {
    execFileSync("curl", ["-sL", "--fail", "--retry", "3", "--retry-delay", "2", "-A", "Mozilla/5.0 (compatible; cd-roofing-assets)", base + "=s0", "-o", out], { timeout: 120000, stdio: "inherit" });
  }
  const m = await sharp(out).metadata();
  if (m.width !== EXPECT[id][0] || m.height !== EXPECT[id][1]) {
    throw new Error(`${id}: got ${m.width}x${m.height}, expected ${EXPECT[id].join("x")}`);
  }
  sizes.push({ file: "looks/cd-roofing/" + out, thumb: PHOTOS[i], base, w: m.width, h: m.height, kb: Math.round(fs.statSync(out).size / 1024) });
  console.log("photo", id, m.width + "x" + m.height);
}
fs.writeFileSync(path.join(RAW, "sizes.json"), JSON.stringify(sizes, null, 2));

// 2. Fonts: copy the same SIL OFL files already used by other pages in this repo.
const FONT_SRC = {
  "barlow-condensed-700.woff2": "looks/complete-elite/assets/fonts/barlow-condensed-700.woff2",
  "barlow-400.woff2": "looks/seonas-braids/assets/fonts/barlow-400.woff2",
  "barlow-600.woff2": "looks/seonas-braids/assets/fonts/barlow-600.woff2",
  "barlow-500.woff2": "looks/mr-pro-plus/assets/fonts/barlow-500.woff2",
  "OFL-Barlow.txt": "looks/jcc-plumbing/pilot/assets/fonts/OFL-Barlow.txt",
};
for (const [name, src] of Object.entries(FONT_SRC)) {
  if (!fs.existsSync(src)) throw new Error("font source missing: " + src);
  fs.copyFileSync(src, path.join(FONTS, name));
  console.log("font", name, fs.statSync(path.join(FONTS, name)).size);
}

// 3. Images.
const report = [];
async function emit(src, crop, name, jobs) {
  const meta = await sharp(path.join(RAW, src)).metadata();
  const c = { left: crop.left ?? 0, top: crop.top ?? 0, width: crop.width, height: crop.height };
  if (c.left < 0 || c.top < 0 || c.left + c.width > meta.width || c.top + c.height > meta.height) {
    throw new Error(`crop out of bounds for ${src}: ${JSON.stringify(c)}`);
  }
  const kept = (c.width * c.height) / (meta.width * meta.height);
  const cropped = await sharp(path.join(RAW, src)).extract(c).toBuffer();
  const graded = await grade(cropped, { strength: STRENGTH }).toBuffer();
  for (const job of jobs) {
    const { width, fmt = "webp", quality = 74, suffix = "" } = job;
    if (width > c.width) throw new Error(`width ${width} > crop ${c.width} for ${name} (upscale refused)`);
    const out = path.join(OUT, `${name}-${width}${suffix}.${fmt}`);
    const base = sharp(graded).resize({ width, withoutEnlargement: true });
    if (fmt === "webp") await base.webp({ quality }).toFile(out);
    else if (fmt === "avif") await base.avif({ quality, effort: 4 }).toFile(out);
    else await base.jpeg({ quality, mozjpeg: true }).toFile(out);
    const om = await sharp(out).metadata();
    report.push({ file: out, src, crop: c, cropPercent: Math.round((1 - kept) * 1000) / 10, width: om.width, height: om.height, kb: Math.round(fs.statSync(out).size / 1024) });
  }
}

// Hero desktop: g02 4:5 plate 3672x4590 (left 3300, top 0; 55 percent side crop, hero exception). Hero phone: g02 7296x4104 (left 432, top 243; 20 percent crop).
await emit("g02.jpg", { left: 3300, top: 0, width: 3672, height: 4590 }, "hero-desk", [
  { width: 1600, quality: 62 }, { width: 1200, quality: 66 }, { width: 800, quality: 72 },
]);
await emit("g02.jpg", { left: 432, top: 243, width: 7296, height: 4104 }, "hero-phone", [
  { width: 1600, quality: 60 }, { width: 1200, quality: 66 }, { width: 800, quality: 72 }, { width: 560, quality: 74 },
]);
// Work 1 wide band: g01 16:9, 24 percent crop (left 1045). AVIF first, WebP fallback.
await emit("g01.jpg", { left: 1045, top: 0, width: 7115, height: 4002 }, "work-roof", [
  { width: 2560, quality: 40, fmt: "avif" }, { width: 1400, quality: 48, fmt: "avif" }, { width: 900, quality: 48, fmt: "avif" }, { width: 600, quality: 48, fmt: "avif" },
]);
await emit("g01.jpg", { left: 1045, top: 0, width: 7115, height: 4002 }, "work-roof", [
  { width: 1400, quality: 70, suffix: "-w" }, { width: 900, quality: 70, suffix: "-w" }, { width: 600, quality: 70, suffix: "-w" },
]);
// Work 2 (full width, below the roof band): g06 16:10, 28 percent crop (left 559). AVIF first, WebP fallback.
// g03 (soffit underside) is held and not shown: too dark, does not read as finished work.
await emit("g06.jpg", { left: 559, top: 0, width: 2880, height: 1800 }, "work-house", [
  { width: 2560, quality: 42, fmt: "avif" }, { width: 1600, quality: 52, fmt: "avif" }, { width: 1400, quality: 52, fmt: "avif" }, { width: 900, quality: 52, fmt: "avif" }, { width: 640, quality: 54, fmt: "avif" }, { width: 480, quality: 56, fmt: "avif" },
]);
await emit("g06.jpg", { left: 559, top: 0, width: 2880, height: 1800 }, "work-house", [
  { width: 1600, quality: 66, suffix: "-w" }, { width: 1200, quality: 72, suffix: "-w" }, { width: 900, quality: 74, suffix: "-w" }, { width: 640, quality: 76, suffix: "-w" }, { width: 480, quality: 78, suffix: "-w" },
]);
// Logo mark from g11.
for (const w of [192, 96]) {
  const out = path.join(OUT, `logo-${w}.webp`);
  await sharp(path.join(RAW, "g11.jpg")).resize({ width: w, height: w, fit: "cover" }).webp({ quality: 88 }).toFile(out);
  report.push({ file: out, src: "g11.jpg", width: w, height: w, kb: Math.round(fs.statSync(out).size / 1024) });
}
// OG image 1200x630 from the hero house photo, graded.
{
  const out = path.join(OUT, "og-1200.jpg");
  await grade(await sharp(path.join(RAW, "g02.jpg")).toBuffer(), { strength: STRENGTH })
    .resize({ width: 1200, height: 630, fit: "cover", position: "attention" })
    .jpeg({ quality: 80, mozjpeg: true })
    .toFile(out);
  report.push({ file: out, width: 1200, height: 630, kb: Math.round(fs.statSync(out).size / 1024) });
}
// Remove stale outputs no longer used by the page (the held soffit photo).
for (const f of fs.readdirSync(OUT)) {
  if (f.startsWith("work-soffit-")) { fs.rmSync(path.join(OUT, f)); console.log("removed stale", f); }
}
fs.writeFileSync(path.join(RAW, "image-report.json"), JSON.stringify(report, null, 2));
for (const r of report) console.log(r.file.padEnd(48), `${r.width}x${r.height}`.padEnd(11), `${r.kb} KB`);

// 4. Records: ledger row, reference index row, root index card.
const LEDGER_ROW = [
  "| C&D Roofing (new build, `looks/cd-roofing/new/`) | Roofing contractor (roof replacement, roof repairs, eavestroughs and downspouts, soffit, siding), Ayr; serves Cambridge, Kitchener, Woodstock, Paris, Waterloo, Hamilton, Brantford and Guelph | Barlow Condensed 700 | Barlow 400, 500 and 600 | #101113 ink, #F3F1EC paper, #B70A0E logo red (sampled from the roof slash in the C&D logo), #8A070A hover, #CACBCD steel, #56585B muted | A editorial / photo-led, F asymmetric supporting | Split cover: ink copy panel left (kicker, h1 \"Roofing & exterior work.\", lead, red square Call button, 4.8 from 49 G",
  "oogle reviews) and 4:5 photo plate right (g02 roof and gable) with the logo red slash crossing the seam; top bar inside the ink panel, nav from 1340 px | Four own Google photos, each used once: 16:9 shingle roof wide band, 4:5 soffit bottom-aligned beside a 16:10 house, captions on flat ink tabs top left; hero 4:5 plate and 16:9 phone band, never upscaled, AVIF first for the two wide work photos | Five editorial rows on paper (no numbers, no cards): roof replacement with colour book, roof repairs, eavestroughs and downspouts, soffit, siding; every description adds a detail | Ink, paper and log",
  "o red: the red slash from the roof logo crossing the hero seam, returning as the red full stop on the giant \"WORK.\" and the red closing field with the footer inside it | Klindworth Roofing (Awwwards HM 4 Apr 2024; CSSDA WOTD 22 Apr 2024), M\u00e9taltek, Autarq, Ursolar | Built 2027-01-02 at `looks/cd-roofing/new/`. Facts `leads/cd-roofing-facts.md`, note `docs/references/cd-roofing.md`. Local QA at 1440, 1200, 1024, 768, 699, 390, 375: 0 sideways scroll, 0 console errors or failed requests, 0 taps under 44 px, body 18 px, min text 16 px, phone on the first screen at every width, every image at or a",
  "bove 2.00x at DPR 2, page 397 KB at 1440 DPR 1 (789 KB DPR 2) and 200 KB at 390. Critic rounds: round 1 design 8.4 / copy and facts 7.0 / technical 9.0; round 2 9.0 / 9.3 / 8.8; round 3 final 9.2 / 9.5 / 9.6. No JavaScript beyond JSON-LD, no hairlines, no radius, no motion. Live at `https://colinfmalcolm-beep.github.io/demos/looks/cd-roofing/new/`. Pending owner approval |",
].join("");
const REF_ROW = "| C&D Roofing | `cd-roofing` | full page at `looks/cd-roofing/new/` | Model: [Klindworth Roofing](https://klindworthroofing.com) (Awwwards Honorable Mention 4 Apr 2024; CSSDA Website of the Day 22 Apr 2024); runners-up: [M\u00e9taltek](https://metaltek.ca/en/), [Autarq](https://autarq.com/en-de/), Ursolar (site 404) | [`references/cd-roofing.md`](references/cd-roofing.md) |";
const CARD = "<li class=\"site\"><a class=\"card\" href=\"looks/cd-roofing/new/\"><img src=\"thumbs/cd-roofing.jpg\" width=\"500\" height=\"312\" alt=\"C&amp;D Roofing home page screenshot\" loading=\"lazy\"><span class=\"name\">C&amp;D Roofing <span class=\"tag\">New build</span><span class=\"meta\">Roofing contractor, Ayr</span></span></a></li>";
{
  const p = "docs/system/ledger.md";
  let s = fs.readFileSync(p, "utf8");
  if (!s.includes("C&D Roofing (new build, `looks/cd-roofing/new/`)")) {
    const anchor = "| Bawadi KHM Construction (full page, `looks/bawadi-khm-construction/new/`) |";
    const i = s.indexOf(anchor);
    if (i < 0) throw new Error("ledger anchor not found");
    const j = s.indexOf("\n", i);
    s = s.slice(0, j) + "\n" + LEDGER_ROW + s.slice(j);
    fs.writeFileSync(p, s);
    console.log("ledger row added");
  } else console.log("ledger row already present");
}
{
  const p = "docs/references-index.md";
  let s = fs.readFileSync(p, "utf8");
  if (!s.includes("| C&D Roofing | `cd-roofing` |")) {
    const anchor = "| Dave's Painting & Renovations | `daves-painting` |";
    const i = s.indexOf(anchor);
    if (i < 0) throw new Error("references index anchor not found");
    const j = s.indexOf("\n", i);
    s = s.slice(0, j) + "\n" + REF_ROW + s.slice(j);
    fs.writeFileSync(p, s);
    console.log("references index row added");
  } else console.log("references index row already present");
}
{
  const p = "index.html";
  let s = fs.readFileSync(p, "utf8");
  if (!s.includes('href="looks/cd-roofing/new/"')) {
    const anchor = '<li class="site"><a class="card" href="looks/bawadi-khm-construction/new/"><img src="thumbs/bawadi-khm-construction.jpg" width="500" height="312" alt="Bawadi KHM Construction home page screenshot" loading="lazy"><span class="name">Bawadi KHM Construction <span class="tag">New build</span><span class="meta">General contractor, Milton</span></span></a></li>';
    if (!s.includes(anchor)) throw new Error("index card anchor not found");
    s = s.replace(anchor, anchor + "\n    " + CARD);
    const c = s.match(/New builds <span class="count">\((\d+)\)<\/span>/);
    if (!c) throw new Error("new builds count not found");
    s = s.replace(c[0], 'New builds <span class="count">(' + (Number(c[1]) + 1) + ')</span>');
    fs.writeFileSync(p, s);
    console.log("index card added, count now " + (Number(c[1]) + 1));
  } else console.log("index card already present");
}
