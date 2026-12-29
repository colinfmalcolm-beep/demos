# Static per-weight woff2 files (latin subset) from Fontsource on jsDelivr.
import os, urllib.request, hashlib
OUT = os.environ.get("OUT", "looks/artisan-tile/assets/fonts")
os.makedirs(OUT, exist_ok=True)
FONTS = [
 "hanken-grotesk-300-normal", "hanken-grotesk-400-normal", "hanken-grotesk-600-normal", "hanken-grotesk-700-normal",
 "archivo-400-normal", "archivo-500-normal", "archivo-600-normal", "archivo-700-normal", "archivo-800-normal", "archivo-900-normal",
 "ibm-plex-mono-500-normal",
 "unbounded-600-normal", "unbounded-700-normal", "unbounded-800-normal", "work-sans-400-normal", "work-sans-600-normal",
 "archivo-black-400-normal", "libre-franklin-500-normal", "libre-franklin-700-normal",
 "bricolage-grotesque-700-normal", "bricolage-grotesque-800-normal", "figtree-400-normal", "figtree-600-normal",
]
seen = {}
for fn in FONTS:
    family, weight, style = fn.rsplit("-", 2)
    url = f"https://cdn.jsdelivr.net/fontsource/fonts/{family}@latest/latin-{weight}-{style}.woff2"
    data = urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"}), timeout=60).read()
    h = hashlib.sha1(data).hexdigest()[:8]
    if h in seen:
        raise SystemExit(f"DUPLICATE FONT FILE: {fn} == {seen[h]}")
    seen[h] = fn
    open(os.path.join(OUT, fn + ".woff2"), "wb").write(data)
    print("OK", fn, len(data), h)
