"""Download the self-hosted woff2 fonts for the Carriera Flooring looks from Google Fonts.

Run from the repo root. Writes looks/carriera-flooring/assets/fonts/*.woff2.
Each look uses its own display and text pairing: Newsreader + Public Sans, Bricolage Grotesque + Chivo,
Tenor Sans + Jost, Schibsted Grotesk + Figtree, Prata + Space Grotesk + JetBrains Mono.
"""
import os, urllib.request

OUT = "looks/carriera-flooring/assets/fonts"
os.makedirs(OUT, exist_ok=True)
UA = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36"}

# output file name: latin-subset woff2 URL served by Google Fonts
FONTS = {
    "newsreader-var.woff2": "https://fonts.gstatic.com/s/newsreader/v26/cY9AfjOCX1hbuyalUrK4397yjA.woff2",
    "public-sans-var.woff2": "https://fonts.gstatic.com/s/publicsans/v21/ijwRs572Xtc6ZYQws9YVwnNGfJ4.woff2",
    "bricolage-grotesque-var.woff2": "https://fonts.gstatic.com/s/bricolagegrotesque/v10/3y9H6as8bTXq_nANBjzKo3IeZx8z6up5BeSl9D4dj_x9PpZBMnuECoAsyJBOm_OJ2iCwA1Xp.woff2",
    "chivo-var.woff2": "https://fonts.gstatic.com/s/chivo/v21/va9I4kzIxd1KFrBoQeM.woff2",
    "tenor-sans-400-normal.woff2": "https://fonts.gstatic.com/s/tenorsans/v21/bx6ANxqUneKx06UkIXISn3V4Cg.woff2",
    "jost-var.woff2": "https://fonts.gstatic.com/s/jost/v20/92zatBhPNqw73oTd4g.woff2",
    "schibsted-grotesk-var.woff2": "https://fonts.gstatic.com/s/schibstedgrotesk/v7/Jqz55SSPQuCQF3t8uOwiUL-taUTtap9Gayo.woff2",
    "figtree-var.woff2": "https://fonts.gstatic.com/l/font?kit=_XmG-HUzqDCFdgfMsYiV_F7wfS-Bs_d_QDxV4LHMfNf0Ye72XT46KIt9&skey=3eaac920d8b62e62&v=v9",
    "prata-400-normal.woff2": "https://fonts.gstatic.com/s/prata/v22/6xKhdSpbNNCT-sWPCm4.woff2",
    "space-grotesk-var.woff2": "https://fonts.gstatic.com/s/spacegrotesk/v22/V8mDoQDjQSkFtoMM3T6r8E7mPbF4Cw.woff2",
    "jetbrains-mono-var.woff2": "https://fonts.gstatic.com/s/jetbrainsmono/v24/tDbY2o-flEEny0FZhsfKu5WU4zr3E_BX0PnT8RD8yKxTOlOV.woff2",
}

for fn, url in FONTS.items():
    data = urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60).read()
    if data[:4] != b"wOF2":
        raise SystemExit("not a woff2 file: " + fn)
    open(os.path.join(OUT, fn), "wb").write(data)
    print("OK", fn, len(data))
