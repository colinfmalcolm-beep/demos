import pathlib, sys

ROOT = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "/tmp/site/looks/oz-floors")
HERO = {
    1: '<section class="wrap hero"',
    2: '<div class="wrap hero-body">',
    3: '<section class="hero"',
    4: '<section class="wrap hero"',
    5: '<section class="hero"',
}
COLOR = {1: "#54463A", 2: "#E6D8C2", 3: "#EFE2D6", 4: "#4A5A52", 5: "#C9D6CC"}

for n in range(1, 6):
    p = ROOT / f"look-{n}" / "index.html"
    s = p.read_text()
    if "hours-line" in s:
        continue
    i = s.index(HERO[n])
    j = s.index('<div class="actions">', i)
    line = f'<p class="hours-line" style="color:{COLOR[n]}">Open Mon to Fri 9 to 6, Sat 10 to 5.</p>\n'
    s = s[:j] + line + s[j:]
    s = s.replace("</style>", "\n.hours-line{margin-top:14px;font-size:16px;line-height:1.5}\n</style>", 1)
    p.write_text(s)
print("patched3", ROOT)
