import pathlib, sys

ROOT = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "/tmp/site/looks/oz-floors")
EXTRA = """
.brand,.top-in .btn,.top .btn{white-space:nowrap;flex:0 0 auto}
.nav a{justify-content:center;min-width:44px}
@media (max-width:420px){.top-in{gap:8px}.brand{letter-spacing:.1em}.top-in .btn{padding:0 10px;letter-spacing:.03em}}
"""
for n in range(1, 6):
    p = ROOT / f"look-{n}" / "index.html"
    s = p.read_text()
    if "min-width:44px" not in s:
        s = s.replace("</style>", EXTRA + "</style>", 1)
        p.write_text(s)
print("patched2", ROOT)
