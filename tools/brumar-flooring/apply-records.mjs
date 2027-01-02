// Apply BRUMAR Construction record rows to docs and the root index card. Idempotent.
// Record text lives in records.txt next to this script.
import fs from "node:fs";
import path from "node:path";
const ROOT = path.resolve(import.meta.dirname, "../..");
const raw = fs.readFileSync(path.join(import.meta.dirname, "records.txt"), "utf8");
function part(name, next) {
  const a = raw.indexOf("###" + name + "\n");
  if (a < 0) throw new Error("missing part " + name);
  const start = a + name.length + 4;
  if (!next) return raw.slice(start).replace(/\n$/, "");
  const b = raw.indexOf("\n###" + next + "\n", start);
  if (b < 0) throw new Error("missing part " + next);
  return raw.slice(start, b);
}
const ROW = part("LEDGER", "REF_OLD");
const REF_OLD = part("REF_OLD", "REF_NEW");
const REF_NEW = part("REF_NEW", "REF_BLOCK").replace(/^\n/, "").replace(/\n$/, "");
const REF_BLOCK = raw.slice(raw.indexOf("###REF_BLOCK\n") + 14, raw.indexOf("###CARD\n")).replace(/\n$/, "");
const CARD = part("CARD");
const SUP = '<li class="site"><a class="card" href="looks/supreme-eavestrough/new/">';

function edit(file, fn) {
  const p = path.join(ROOT, file);
  const s = fs.readFileSync(p, "utf8");
  const t = fn(s);
  if (t !== s) { fs.writeFileSync(p, t); console.log("updated", file); } else console.log("unchanged", file);
}
edit("docs/system/ledger.md", (s) => {
  if (s.includes("| BRUMAR Construction (new build, `looks/brumar-flooring/new/`)")) return s;
  const anchor = "\n\n\n## Checked and excluded";
  if (!s.includes(anchor)) throw new Error("ledger anchor missing");
  return s.replace(anchor, "\n" + ROW + anchor);
});
edit("docs/references-index.md", (s) => {
  if (s.includes("New-system build: BRUMAR Construction (Brantford)")) return s;
  if (!s.includes(REF_OLD)) throw new Error("references index row missing");
  let t = s.replace(REF_OLD, REF_NEW);
  t = t.replace(/\n+$/, "") + "\n" + REF_BLOCK;
  return t;
});
edit("index.html", (s) => {
  if (s.includes('href="looks/brumar-flooring/new/"')) return s;
  if (!s.includes(SUP)) throw new Error("index card anchor missing");
  let t = s.replace('<h2 id="new-builds">New builds <span class="count">(15)</span></h2>', '<h2 id="new-builds">New builds <span class="count">(16)</span></h2>');
  t = t.replace(SUP, SUP + "\n    " + CARD);
  return t;
});
