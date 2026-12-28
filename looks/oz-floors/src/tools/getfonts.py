import os, urllib.request, hashlib
OUT = "looks/oz-floors/assets/fonts"
os.makedirs(OUT, exist_ok=True)

# Static per-weight woff2 files (latin subset) from Fontsource on jsDelivr.
# Each file is one real weight, not a renamed copy.
FONTS = [
 "newsreader-400-normal.woff2", "newsreader-500-normal.woff2", "newsreader-400-italic.woff2",
 "karla-400-normal.woff2", "karla-700-normal.woff2",
 "bricolage-grotesque-600-normal.woff2", "bricolage-grotesque-800-normal.woff2",
 "ibm-plex-sans-400-normal.woff2", "ibm-plex-sans-600-normal.woff2",
 "hanken-grotesk-300-normal.woff2", "hanken-grotesk-500-normal.woff2", "hanken-grotesk-700-normal.woff2",
 "figtree-400-normal.woff2", "figtree-600-normal.woff2",
 "schibsted-grotesk-500-normal.woff2", "schibsted-grotesk-700-normal.woff2",
 "public-sans-400-normal.woff2", "public-sans-600-normal.woff2",
 "big-shoulders-display-700-normal.woff2", "big-shoulders-display-800-normal.woff2",
 "work-sans-400-normal.woff2", "work-sans-600-normal.woff2",
]
seen = {}
for fn in FONTS:
    family, weight, style = fn.replace(".woff2", "").rsplit("-", 2)
    url = f"https://cdn.jsdelivr.net/fontsource/fonts/{family}@latest/latin-{weight}-{style}.woff2"
    data = urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"}), timeout=40).read()
    h = hashlib.sha1(data).hexdigest()[:8]
    if h in seen:
        raise SystemExit(f"DUPLICATE FONT FILE: {fn} == {seen[h]}")
    seen[h] = fn
    open(os.path.join(OUT, fn), "wb").write(data)
    print("OK", fn, len(data), h)
