"""Download the self-hosted woff2 fonts for The Flooring Store looks from Google Fonts.

Run from the repo root. Writes looks/the-flooring-store/assets/fonts/*.woff2.
Each family is the full variable woff2 (latin subset) pulled from the CSS Google Fonts serves
for the whole weight range, so the font-weight ranges in the look pages match the file.
"""
import os, re, urllib.request

OUT = "looks/the-flooring-store/assets/fonts"
os.makedirs(OUT, exist_ok=True)
UA = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36"}

# output file name: (family spec for the Google Fonts css2 API, wanted style)
FONTS = {
    "sora-600.woff2": ("Sora:wght@100..800", "normal"),
    "plus-jakarta-sans-400.woff2": ("Plus+Jakarta+Sans:wght@200..800", "normal"),
    "kalnia-500.woff2": ("Kalnia:wght@100..700", "normal"),
    "figtree-400.woff2": ("Figtree:wght@300..900", "normal"),
    "unbounded-700.woff2": ("Unbounded:wght@200..900", "normal"),
    "albert-sans-500.woff2": ("Albert+Sans:wght@100..900", "normal"),
    "prata-400.woff2": ("Prata", "normal"),
    "red-hat-text-400-italic.woff2": ("Red+Hat+Text:ital,wght@0,300..700;1,300..700", "italic"),
    "red-hat-text-400.woff2": ("Red+Hat+Text:ital,wght@0,300..700;1,300..700", "normal"),
    "familjen-grotesk-700.woff2": ("Familjen+Grotesk:wght@400..700", "normal"),
    "golos-text-400.woff2": ("Golos+Text:wght@400..900", "normal"),
}


def fetch(url):
    return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=40).read()


for fn, (spec, want_style) in FONTS.items():
    css = fetch("https://fonts.googleapis.com/css2?family=" + spec + "&display=swap").decode("utf-8")
    blocks = re.findall(r"/\* ([\w-]+) \*/\s*@font-face\s*\{(.*?)\}", css, re.S)
    pick = None
    for subset, body in blocks:
        if subset != "latin":
            continue
        style = re.search(r"font-style:\s*(\w+)", body).group(1)
        if style == want_style:
            pick = body
            break
    if not pick:
        raise SystemExit("no latin " + want_style + " face for " + fn)
    src = re.search(r"url\((https://[^)]+)\)", pick).group(1)
    data = fetch(src)
    if data[:4] != b"wOF2":
        raise SystemExit("not a woff2 file: " + fn)
    open(os.path.join(OUT, fn), "wb").write(data)
    print("OK", fn, len(data))
