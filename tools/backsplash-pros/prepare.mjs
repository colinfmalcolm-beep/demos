#!/usr/bin/env node
// tools/backsplash-pros/prepare.mjs
// Downloads the six used Backsplash Pros listing photos (full size, =s0) into
// looks/backsplash-pros/raw/ and the two self-hosted fonts and licences into
// looks/backsplash-pros/new/assets/fonts/. Run by GitHub Actions before the
// image build. Raw photos and fonts are committed by the workflow.
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "../..");
const RAW = path.join(ROOT, "looks/backsplash-pros/raw");
const FONTS = path.join(ROOT, "looks/backsplash-pros/new/assets/fonts");
fs.mkdirSync(RAW, { recursive: true });
fs.mkdirSync(FONTS, { recursive: true });

const PHOTOS = [
  ["gps-01.jpg", "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb4lq9RKvv-Uw2aQJwEJcLqHvd3Y7Siovh64LYDhQkXNsOaBuwTMBrR0sgjsfoqNyD4oUd0_uRt5xyViIzoP0CKHQJfeVHsXSfNY8LvKh3O_KHLZXnvD_NSRLGyYBv5cgXBpgiE3gg=s0"],
  ["gps-04.jpg", "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb6jFK7_szPUq_Yy_9zH2EOeQgJczOq-U3VcCZOL0mD193FDiq1mmK1Q5VXrDDvQLpfAP8r2c2IjmbRKBHhKyPkseoPFjOSj0OaQ5KP7MhxvI-VUk0ThiQf4mITyden3X5gFlKLA2w=s0"],
  ["gps-10.jpg", "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb4WuTxvSJeBtzIDJPVrkqZN_ie_fVC0K2NncjJvNBVz3YiNxJEpbkEhOkHk61n_FZNbzZNx1LmFURA1exHFOXZBZft7MGS_m6NrkhUWKebV-Rtx7Szu7KfWryMS7u8S3QOrXBY9nw=s0"],
  ["grass-01.jpg", "https://lh3.googleusercontent.com/grass-cs/AL4_8WjzCDPbYYI395U5NccRK7Zr2oEbQ0wvHhGNv3TrkCFOWifzEkU_s7snIHZU3vPIDtWFgyd2d0idAOPmgFxyN4hmTOJMqJFsjASwxW_DOEd52dcAuJM8Nca-RWa90yIl2XjDAMcyfOFLgH11=s0"],
  ["grass-05.jpg", "https://lh3.googleusercontent.com/grass-cs/AL4_8WiILVGRfZoo43Zl-awYG7TfI_ELiTUV6unS8vU5k9O4NYWBv0Xm7Ftr0Bma82eh6BK5vQ_YrubFDQw-e3sSlC4NppR0vowQuaqPQlzDthatonc86Gua-JuMO6R_VafjnaJ-Y9O9U1WVNpYC=s0"],
  ["grass-06.jpg", "https://lh3.googleusercontent.com/grass-cs/AL4_8Wh6PYNLdFLpxVQLYMYVXGgM0NyxoHmZBmwyRZhsHmETRL033rkBNulq9WjWuDPQU2lD_8XKPi5ahN0SGWLFAGNraQbyTutOkoBuEcSwnyNYr5IpHulm1ywtmKl6_tqrybtdu3TjGBEiU9Vw=s0"],
];
const FILES = [
  ["https://fonts.gstatic.com/s/syne/v24/8vIH7w4qzmVxm2BL9A.woff2", path.join(FONTS, "syne-latin.woff2"), 20000],
  ["https://fonts.gstatic.com/s/onest/v11/gNMKW3F-SZuj7xmf-HY.woff2", path.join(FONTS, "onest-latin.woff2"), 20000],
  ["https://raw.githubusercontent.com/google/fonts/main/ofl/syne/OFL.txt", path.join(FONTS, "OFL-Syne.txt"), 2000],
  ["https://raw.githubusercontent.com/google/fonts/main/ofl/onest/OFL.txt", path.join(FONTS, "OFL-Onest.txt"), 2000],
];

for (const [name, url] of PHOTOS) {
  const res = await fetch(url, { headers: { "user-agent": "Mozilla/5.0 backsplash-pros-assets" } });
  if (!res.ok) throw new Error("photo fetch failed " + res.status + " " + name);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 50000) throw new Error("photo too small " + name + " " + buf.length);
  fs.writeFileSync(path.join(RAW, name), buf);
  console.log("raw", name, buf.length);
}

for (const [url, out, min] of FILES) {
  const res = await fetch(url, { headers: { "user-agent": "Mozilla/5.0 backsplash-pros-assets" } });
  if (!res.ok) throw new Error("font fetch failed " + res.status + " " + url);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < min) throw new Error("font too small " + out + " " + buf.length);
  fs.writeFileSync(out, buf);
  console.log("file", path.relative(ROOT, out), buf.length);
}

const fav = path.join(ROOT, "looks/backsplash-pros/new/assets/img/favicon.svg");
fs.mkdirSync(path.dirname(fav), { recursive: true });
fs.writeFileSync(fav, '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#1B4463"/><path d="M32 9l19 11v22L32 53 13 42V20z" fill="#F4F1EA"/></svg>\n');
console.log("favicon written");
