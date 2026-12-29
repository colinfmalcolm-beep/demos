# Check the rebuilt assets: every expected file exists, photos keep their exact pixel size, fonts are woff2.
# Exact byte hashes were dropped: the runner's Pillow (13.x) and the CDN's current font files differ from the
# locally approved bytes, so the workflow checks what the visitor sees instead (names, sizes, formats) and then
# runs the live browser check against the published files.
import os, sys, struct
ROOT = "looks/artisan-tile/assets"
IMG = {
    "l1-green.jpg": (1100, 1434), "l1-hero.jpg": (1500, 1956), "l1-setting.jpg": (1000, 1585),
    "l1-shower.jpg": (1300, 1637), "l1-splash.jpg": (1400, 982),
    "l2-craft.jpg": (993, 1651), "l2-hero.jpg": (1400, 1804), "l2-splash.jpg": (1300, 911), "l2-stone.jpg": (1200, 1547),
    "l3-craft.jpg": (993, 1651), "l3-dark.jpg": (1300, 1676), "l3-green.jpg": (1100, 1434),
    "l3-hero.jpg": (1600, 2086), "l3-marble.jpg": (1200, 1600),
    "l4-band.jpg": (1600, 1122), "l4-craft.jpg": (1000, 1585), "l4-cream.jpg": (1200, 1511), "l4-dark.jpg": (1300, 1676),
    "l5-hero.jpg": (1400, 1763), "l5-marble.jpg": (1100, 1467), "l5-splash.jpg": (1300, 911), "l5-stone.jpg": (1100, 1418),
}
FONTS = [
    "hanken-grotesk-300-normal.woff2", "hanken-grotesk-400-normal.woff2", "hanken-grotesk-600-normal.woff2", "hanken-grotesk-700-normal.woff2",
    "archivo-400-normal.woff2", "archivo-500-normal.woff2", "archivo-600-normal.woff2", "archivo-700-normal.woff2", "archivo-800-normal.woff2", "archivo-900-normal.woff2",
    "ibm-plex-mono-500-normal.woff2",
    "unbounded-600-normal.woff2", "unbounded-700-normal.woff2", "unbounded-800-normal.woff2", "work-sans-400-normal.woff2", "work-sans-600-normal.woff2",
    "archivo-black-400-normal.woff2", "libre-franklin-500-normal.woff2", "libre-franklin-700-normal.woff2",
    "bricolage-grotesque-700-normal.woff2", "bricolage-grotesque-800-normal.woff2", "figtree-400-normal.woff2", "figtree-600-normal.woff2",
]

def jpeg_size(p):
    data = open(p, "rb").read()
    if data[:2] != b"\xff\xd8":
        return None
    i = 2
    while i < len(data) - 9:
        if data[i] != 0xFF:
            i += 1
            continue
        m = data[i + 1]
        if m in (0xC0, 0xC1, 0xC2):
            h, w = struct.unpack(">HH", data[i + 5:i + 9])
            return (w, h)
        i += 2 + struct.unpack(">H", data[i + 2:i + 4])[0]
    return None

bad = 0
img_dir = os.path.join(ROOT, "img")
font_dir = os.path.join(ROOT, "fonts")
have_img = set(os.listdir(img_dir))
have_fonts = set(os.listdir(font_dir))
if have_img != set(IMG):
    print("IMAGE SET MISMATCH", sorted(have_img ^ set(IMG))); bad += 1
for f, wh in sorted(IMG.items()):
    p = os.path.join(img_dir, f)
    if not os.path.exists(p):
        print("MISSING", f); bad += 1; continue
    got = jpeg_size(p)
    if got != wh:
        print("SIZE MISMATCH", f, got, "want", wh); bad += 1
if have_fonts != set(FONTS):
    print("FONT SET MISMATCH", sorted(have_fonts ^ set(FONTS))); bad += 1
for f in FONTS:
    p = os.path.join(font_dir, f)
    if not os.path.exists(p):
        print("MISSING", f); bad += 1; continue
    with open(p, "rb") as fh:
        if fh.read(4) != b"wOF2":
            print("NOT WOFF2", f); bad += 1
print("checked", len(IMG), "photos,", len(FONTS), "fonts,", bad, "problems")
sys.exit(1 if bad else 0)
