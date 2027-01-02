#!/usr/bin/env node
// tools/wheeldon-fencing/prepare.mjs
// Downloads the four used Wheeldon Fencing listing photos (full size, =s0) into
// looks/wheeldon-fencing/raw/, the two self-hosted Latin font files and their
// licences into looks/wheeldon-fencing/new/assets/fonts/, and writes the favicon.
// Run by GitHub Actions before the image build.
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "../..");
const RAW = path.join(ROOT, "looks/wheeldon-fencing/raw");
const FONTS = path.join(ROOT, "looks/wheeldon-fencing/new/assets/fonts");
const IMG = path.join(ROOT, "looks/wheeldon-fencing/new/assets/img");
fs.mkdirSync(RAW, { recursive: true });
fs.mkdirSync(FONTS, { recursive: true });
fs.mkdirSync(IMG, { recursive: true });

const PHOTOS = [
  ["gps-10.jpg", "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb7QxBVp5L5bPiP5bSekD9ekdetDstEy5LeGV5T2ofwlAW7yysQxuQuJz6bDUx0tCTJBJFIB_tdQbXfnxZ2tOzV477W-tsfZB-He9lBb0MOLA3crq1edHNs02x7GmBEpvij3G1Pfxu91VNWL"],
  ["gps-02.jpg", "https://lh3.googleusercontent.com/grass-cs/AL4_8WgtjzDeNWTKNWQH_cMFH0MYaHi3JYMHi8kBh0Kk8RUoDPl82_QEH93xpU55Ej8on994F7e12nhqRhZV8ev8cFRWu8buVJlHHv7cm8r-y0-Wk2RhbyU_yVNaN6MwB94esn5XJgIcJlugZVA"],
  ["gps-07.jpg", "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb4ARmMjd4xfwGbnP_K18CWR75tEif3KZeP-xyGaNg3yW5F6cqtjoZjLiPLR1D7LRlNo-xcHFCsiiQrGryhFqyso75IEiMhNiNu-i6IM1btAXjQDSGH-SxJpwblkl3cm5PDLpBGp22ZCXb8"],
  ["gps-01.jpg", "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb5BOkXjCxXnDVFG2zmHKcoTJZaWDBLYxYawENM1IYp0nAGr7gRTqR-di8e5VXAqsbEP1q3Dxv7w3UdrSONHH24gLc5U2dJYl-dUI6xW-DFcvR2gm2ytjQnBGESBHippEQoymKFxSdDdEXIj"],
];

const FILES = [
  ["https://fonts.gstatic.com/s/albertsans/v4/i7dZIFdwYjGaAMFtZd_QA3xXSKZqhr-TenSHK5TPq4f3.woff2", path.join(FONTS, "albert-sans-800-latin.woff2"), 8000],
  ["https://fonts.gstatic.com/s/hankengrotesk/v12/ieVn2YZDLWuGJpnzaiwFXS9tYtpd59A.woff2", path.join(FONTS, "hanken-grotesk-latin.woff2"), 8000],
  ["https://raw.githubusercontent.com/google/fonts/main/ofl/albertsans/OFL.txt", path.join(FONTS, "OFL-AlbertSans.txt"), 2000],
  ["https://raw.githubusercontent.com/google/fonts/main/ofl/hankengrotesk/OFL.txt", path.join(FONTS, "OFL-HankenGrotesk.txt"), 2000],
];

for (const [name, base] of PHOTOS) {
  const out = path.join(RAW, name);
  const res = await fetch(base + "=s0", { headers: { "user-agent": "Mozilla/5.0 wheeldon-fencing-assets" } });
  if (!res.ok) throw new Error("photo fetch failed " + res.status + " " + name);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 50000) throw new Error("photo too small " + name + " " + buf.length);
  fs.writeFileSync(out, buf);
  console.log("raw", name, buf.length);
}

for (const [url, out, min] of FILES) {
  const res = await fetch(url, { headers: { "user-agent": "Mozilla/5.0 wheeldon-fencing-assets" } });
  if (!res.ok) throw new Error("file fetch failed " + res.status + " " + url);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < min) throw new Error("file too small " + out + " " + buf.length);
  fs.writeFileSync(out, buf);
  console.log("file", path.relative(ROOT, out), buf.length);
}

fs.writeFileSync(
  path.join(IMG, "favicon.svg"),
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#8F4A20"/><path d="M16 20h8v26h-8zM28 15h8v36h-8zM40 20h8v26h-8z" fill="#F7F4EE"/><path d="M12 26h40v4H12zM12 38h40v4H12z" fill="#F7F4EE"/></svg>\n'
);
console.log("favicon written");
