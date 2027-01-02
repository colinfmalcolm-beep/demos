// tools/backsplash-pros/fix-r3.mjs
// Critic round 2 fixes for the Backsplash Pros page: services column balance,
// promise measure, reviews heading wrap, consistent service area, copy polish,
// and the sub-375 overflow guard. Idempotent.
import fs from "node:fs";
const p = "looks/backsplash-pros/new/index.html";
let h = fs.readFileSync(p, "utf8");
const fixes = [
  [".services h2{font-family:\"Syne\",sans-serif;font-weight:800;font-size:clamp(38px,4.1vw,56px);line-height:1.02;letter-spacing:-.02em;margin-top:10px;max-width:11ch}", ".split > div:first-child{display:flex;flex-direction:column}\n.services h2{font-family:\"Syne\",sans-serif;font-weight:800;font-size:clamp(38px,4.1vw,56px);line-height:1.02;letter-spacing:-.02em;margin-top:10px;max-width:11ch}"],
  [".services .actions{margin-top:28px;gap:12px 20px}", ".services .split .actions{margin-top:auto;padding-top:26px;gap:12px 20px}"],
  [".promise{margin-top:10px;max-width:46ch;", ".promise{margin-top:10px;max-width:62ch;"],
  [".reviews h2{font-family:\"Syne\",sans-serif;font-weight:800;font-size:clamp(38px,4.1vw,56px);line-height:1.02;letter-spacing:-.02em;margin-top:10px}", ".reviews h2{font-family:\"Syne\",sans-serif;font-weight:800;font-size:clamp(34px,3.7vw,50px);line-height:1.02;letter-spacing:-.02em;margin-top:10px}"],
  ["  .split,.reviews-grid,.call-grid{grid-template-columns:1fr;gap:34px}", "  .split,.reviews-grid,.call-grid{grid-template-columns:minmax(0,1fr);gap:34px}"],
  ["  .hero h1{font-size:clamp(30px,8.5vw,52px);margin-top:14px}", "  .hero h1{font-size:clamp(28px,8.5vw,52px);margin-top:14px}"],
  [".review-photo{max-width:560px}", ".review-photo{max-width:560px;min-width:0}"],
  ["<p class=\"promise\"><strong>Free estimates.</strong> Serving Milton, Guelph, Burlington, Hamilton and Waterdown.</p>", "<p class=\"promise\"><strong>Free estimates.</strong> Serving Milton, Guelph, Burlington and Hamilton.</p>"],
  ["We take on the whole room, plus the fireplaces and carpentry around it.", "We take on the whole room, and the fireplaces and carpentry that go with it."],
  ["Tell him which room, how big it is and what you want tiled.", "Tell him which room, how big it is and what you want done."],
  ["<p>Serving Milton, Burlington, Hamilton, Waterdown and surrounding areas.</p>", "<p>Serving Milton, Guelph, Burlington, Hamilton, Waterdown and surrounding areas.</p>"],
];
// apply-records re-inserts the earlier 46ch promise rule on every run; keep only the 62ch rule.
const stale = ".promise{margin-top:10px;max-width:46ch;font-size:16px;line-height:1.45;color:var(--mist-text)}\n.promise strong{font-weight:600;color:var(--porcelain)}\n";
let changed = 0;
if (h.includes(stale)) { h = h.replace(stale, ""); changed++; }
for (const [a, b] of fixes) {
  if (!h.includes(b) && h.includes(a)) { h = h.replace(a, b); changed++; }
}
if (changed) { fs.writeFileSync(p, h); console.log("critic round 2 fixes applied:", changed); }
else console.log("critic round 2 fixes already applied");
