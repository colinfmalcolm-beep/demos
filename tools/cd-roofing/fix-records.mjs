// Replace literal unicode escape text with the real characters in the two C&D record docs.
import fs from "node:fs";
for (const p of ["leads/cd-roofing-facts.md", "docs/references/cd-roofing.md"]) {
  if (!fs.existsSync(p)) continue;
  const s = fs.readFileSync(p, "utf8");
  const t = s.replace(/\\u([0-9a-fA-F]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16)));
  if (t !== s) {
    fs.writeFileSync(p, t);
    console.log("unescaped", p);
  } else {
    console.log("clean", p);
  }
}
