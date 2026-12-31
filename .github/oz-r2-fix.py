import hashlib
import subprocess
import sys
from pathlib import Path

BASE = "301241e957cc5c84c3d83ec67303e28754fedb2d"
TARGET = "11102e5ea7ca68f518cb7c2e37cc27712e14cfef5b5c261b2646a44716dd51ba"

if len(sys.argv) > 1:
    old = Path(sys.argv[1]).read_bytes()
else:
    old = subprocess.check_output(["git", "show", f"{BASE}:looks/oz-floors/new/index.html"])
s = old.decode("utf-8")

reps = [
    (
        "text-decoration-thickness:3px;text-underline-offset:.12em;white-space:nowrap;margin:2px 0 14px}",
        "text-decoration-thickness:3px;text-underline-offset:.26em;white-space:nowrap;margin:2px 0 14px}",
    ),
    (
        ".hero-hours{display:flex;flex-direction:column;font-size:18px;line-height:1.4;font-weight:500;margin:0}\n",
        ".hero-hours{display:flex;flex-direction:column;font-size:18px;line-height:1.4;font-weight:500;margin:0}\n.hero-hours span{white-space:nowrap}\n",
    ),
    (
        "grid-template-columns:minmax(0,1.2fr) minmax(0,.8fr);column-gap:24px",
        "grid-template-columns:minmax(0,1.2fr) minmax(min-content,.8fr);column-gap:24px",
    ),
    (
        "grid-template-columns:minmax(0,4.7fr) minmax(0,4.1fr) minmax(0,3.2fr);column-gap:clamp(24px,3vw,44px)",
        "grid-template-columns:minmax(0,4.7fr) minmax(0,4.1fr) minmax(min-content,3.2fr);column-gap:clamp(24px,3vw,44px)",
    ),
    (
        "@media (min-width:600px) and (max-width:899px){\n  .work-photo{max-width:560px}\n}\n",
        "",
    ),
    (
        ".rev-side blockquote p{font-size:clamp(20px,1.7vw,23px);line-height:1.45;font-weight:500;margin:0}",
        ".rev-side blockquote p{font-size:clamp(20px,1.7vw,23px);line-height:1.45;font-weight:500;margin:0;text-wrap:balance}",
    ),
    (
        "text-decoration-thickness:4px;text-underline-offset:.1em;white-space:nowrap",
        "text-decoration-thickness:4px;text-underline-offset:.24em;white-space:nowrap",
    ),
    (
        "text-decoration-thickness:3px;text-underline-offset:4px}\n.foot-facts p",
        "text-decoration-thickness:3px;text-underline-offset:7px}\n.foot-facts p",
    ),
]
for a, b in reps:
    assert s.count(a) == 1, a
    s = s.replace(a, b)

digest = hashlib.sha256(s.encode("utf-8")).hexdigest()
assert digest == TARGET, digest

out = Path(sys.argv[2]) if len(sys.argv) > 2 else Path("looks/oz-floors/new/index.html")
out.write_text(s, encoding="utf-8")
print(TARGET)
