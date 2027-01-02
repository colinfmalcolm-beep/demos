// Fill the live QA lines of the round 4 record after the live check.
import fs from "node:fs";
const items = [
  ["leads/cd-roofing-facts.md", "LIVE_QA_LINE", "Live QA round 4 at 1440, 1200, 1024, 768, 699, 390, 375 at DPR 2 on the published page (2027-01-02, commit 8589b4e3): all pass, 0 sideways scroll, 0 console errors, 0 failed requests, 0 responses of 400 or more, 0 text under 16 px, 0 taps under 44 px, body 18 px, phone and Call in the first screen every width. Loaded DPR 2: 703 KB at 1440, 642 KB at 1200 and 1024, 434 KB at 768 and 699, 243 KB at 390 and 375. Coverage matched the local table above exactly (roof 2560/1280 = 2.00x and house 2560/1280 = 2.00x at 1440). The old work-soffit files return 404 and nothing references them; work-house-2560.avif returns 200."],
  ["docs/references/cd-roofing.md", "LIVE_REF_LINE", "Round 4 published 2027-01-02 in commit 8589b4e3; live QA at the seven widths at DPR 2 passed every check (703 KB at 1440, 243 KB at 390)."],
];
for (const [f, o, n] of items) {
  let s = fs.readFileSync(f, "utf8");
  if (!s.includes(o)) { console.log("live: already filled", f); continue; }
  s = s.replace(o, n);
  fs.writeFileSync(f, s);
  console.log("live: filled", f);
}
// The one-time patch script is retired once the live lines are in.
if (fs.existsSync("tools/cd-roofing/round4-apply.mjs")) fs.rmSync("tools/cd-roofing/round4-apply.mjs");
