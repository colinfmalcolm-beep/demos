"""Download the self-hosted woff2 fonts for the STEPX EPOXY looks from Google Fonts.

Run from the repo root. Writes looks/stepx/assets/fonts/*.woff2.
One file per family subset the look pages declare: Archivo, Work Sans, Manrope and Bodoni Moda
are variable files covering the whole weight range; the others are single-weight latin subsets.
"""
import os, urllib.request

OUT = "looks/stepx/assets/fonts"
os.makedirs(OUT, exist_ok=True)
UA = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36"}

# output file name: static woff2 URL served by Google Fonts for the latin subset
FONTS = {
    "anton-400-normal.woff2": "https://fonts.gstatic.com/s/anton/v27/1Ptgg87LROyAm3Kz-C8.woff2",
    "archivo-var.woff2": "https://fonts.gstatic.com/s/archivo/v25/k3kPo8UDI-1M0wlSV9XAw6lQkqWY8Q82sLydOxI.woff2",
    "bodoni-moda-var.woff2": "https://fonts.gstatic.com/s/bodonimoda/v25/aFTQ7PxzY382XsXX63LUYJSKSKg.woff2",
    "ibm-plex-mono-400-normal.woff2": "https://fonts.gstatic.com/s/ibmplexmono/v20/-F63fjptAgt5VM-kVkqdyU8n1i8q1w.woff2",
    "ibm-plex-mono-500-normal.woff2": "https://fonts.gstatic.com/s/ibmplexmono/v20/-F6qfjptAgt5VM-kVkqdyU8n3twJwlBFgg.woff2",
    "libre-caslon-display-400-normal.woff2": "https://fonts.gstatic.com/s/librecaslondisplay/v4/TuGOUUFxWphYQ6YI6q9Xp61FQzxDRKmzr1lWfxk.woff2",
    "manrope-var.woff2": "https://fonts.gstatic.com/s/manrope/v20/xn7gYHE41ni1AdIRggexSg.woff2",
    "michroma-400-normal.woff2": "https://fonts.gstatic.com/s/michroma/v19/PN_zRfy9qWD8fEagAPg9pTk.woff2",
    "space-mono-400-normal.woff2": "https://fonts.gstatic.com/s/spacemono/v17/i7dPIFZifjKcF5UAWdDRYEF8RQ.woff2",
    "space-mono-700-normal.woff2": "https://fonts.gstatic.com/s/spacemono/v17/i7dMIFZifjKcF5UAWdDRaPpZUFWaHg.woff2",
    "work-sans-var.woff2": "https://fonts.gstatic.com/s/worksans/v24/QGYsz_wNahGAdqQ43Rh_fKDp.woff2",
}

for fn, url in FONTS.items():
    data = urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60).read()
    if data[:4] != b"wOF2":
        raise SystemExit("not a woff2 file: " + fn)
    open(os.path.join(OUT, fn), "wb").write(data)
    print("OK", fn, len(data))
