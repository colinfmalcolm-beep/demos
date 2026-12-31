import hashlib
from pathlib import Path

facts_path = Path("leads/oz-floors-facts.md")
ledger_path = Path("docs/system/ledger.md")
facts = facts_path.read_text(encoding="utf-8")
ledger = ledger_path.read_text(encoding="utf-8")

reps_facts = [
    (
        "686px wide at 1440; 514px at 1024; 560px at 768 (capped); 339px at 390.",
        "686px wide at 1440; 514px at 1024; 691.55px at 768; 339px at 390; 573.8px at 640; 812.08px at 899.",
    ),
    (
        "| 768 | oz-stair | oz-stair-760.webp (760) | 560 | 669 | No |\n| 768 | oz-racks | oz-racks-760.webp (760) | 691.5 | 802.5 | No |",
        "| 899 | oz-stair | oz-stair-1160.webp (1160) | 812.08 | 970.28 | No |\n| 768 | oz-stair | oz-stair-760.webp (760) | 691.55 | 826.2 | No |\n| 768 | oz-racks | oz-racks-760.webp (760) | 691.55 | 802.55 | No |\n| 640 | oz-stair | oz-stair-760.webp (760) | 573.8 | 685.53 | No |",
    ),
    (
        "No upscaling. Round 1 caps the stair photo at 560px wide between 600 and 899px viewport, so at 768 it shows at 560x669.",
        "No upscaling. Round 1 capped the stair photo at 560px wide between 600 and 899px viewport; round 2 removes that cap. At 768 the stair photo fills its 691.55px column, the same width as the racks photo below. The browser takes oz-stair-760.webp at DPR 1 and oz-stair-1160.webp at DPR 2; naturalWidth is 706 >= 691.55 at 768 in both cases. At 640 naturalWidth 588 >= 573.8; at 899 naturalWidth 827 >= 812.08.",
    ),
]
for a, b in reps_facts:
    assert facts.count(a) == 1, a
    facts = facts.replace(a, b)
facts += Path(".github/oz-r2-facts-add.md").read_text(encoding="utf-8")

a = "shown 339px at 390, 560 and 691.5px at 768, 514.4 and 400.5px at 1024, 686 and 541.8px at 1440"
b = "shown 339px at 390, 691.55px for both at 768, 514.4 and 400.5px at 1024, 686 and 541.8px at 1440"
assert ledger.count(a) == 1, a
ledger = ledger.replace(a, b)

marker = " Facts ledger: leads/oz-floors-facts.md. |\n"
assert ledger.count(marker) == 1, marker
add = Path(".github/oz-r2-ledger-add.txt").read_text(encoding="utf-8").strip()
ledger = ledger.replace(marker, " Facts ledger: leads/oz-floors-facts.md. " + add + " |\n")

assert hashlib.sha256(facts.encode()).hexdigest() == "e709e35bbcdd9ae92a076f37ba12fc3c04c2f2266326716918c83d07f43bfb54"
assert hashlib.sha256(ledger.encode()).hexdigest() == "49dca84af80a935d147a5565a75c7e757b4a2d01e2fe8406b50656f1ea36c75f"
facts_path.write_text(facts, encoding="utf-8")
ledger_path.write_text(ledger, encoding="utf-8")
print("OK")
