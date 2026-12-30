"""Download the self-hosted woff2 fonts for the Mr. PRO+ Contractor looks from Google Fonts.

Run from the repo root. Writes looks/mr-pro-plus/assets/fonts/*.woff2.
Each look uses its own pairing:
  look 1: Archivo + Public Sans     (Orvante shape)
  look 2: Figtree alone              (Wild Pill shape)
  look 3: Newsreader + Barlow        (Agent Wave shape)
  look 4: Poppins alone              (Smoothie Slider shape)
  look 5: Kanit + Work Sans          (3D Jack shape)
"""
import os, urllib.request

OUT = "looks/mr-pro-plus/assets/fonts"
os.makedirs(OUT, exist_ok=True)
UA = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36"}

# output file name: latin-subset woff2 URL served by Google Fonts
FONTS = {
    "archivo.woff2": "https://fonts.gstatic.com/s/archivo/v25/k3kPo8UDI-1M0wlSV9XAw6lQkqWY8Q82sLydOxI.woff2",
    "public-sans.woff2": "https://fonts.gstatic.com/s/publicsans/v21/ijwRs572Xtc6ZYQws9YVwnNGfJ4.woff2",
    "figtree.woff2": "https://fonts.gstatic.com/s/figtree/v9/_Xms-HUzqDCFdgfMm4S9DQ.woff2",
    "newsreader.woff2": "https://fonts.gstatic.com/l/font?kit=cY9_fjOCX1hbuyalUrK49dLac06G1ZGsZBtoBCzBDXXD9JVF438weI-iB8605qwDhk2j3QgCI-MLMA&skey=e69ba3232be0ce27&v=v26",
    "barlow-400.woff2": "https://fonts.gstatic.com/s/barlow/v13/7cHpv4kjgoGqM7E_DMs5.woff2",
    "barlow-500.woff2": "https://fonts.gstatic.com/s/barlow/v13/7cHqv4kjgoGqM7E3_-gs51os.woff2",
    "barlow-600.woff2": "https://fonts.gstatic.com/s/barlow/v13/7cHqv4kjgoGqM7E30-8s51os.woff2",
    "poppins-500.woff2": "https://fonts.gstatic.com/s/poppins/v24/pxiByp8kv8JHgFVrLGT9Z1xlFQ.woff2",
    "poppins-600.woff2": "https://fonts.gstatic.com/s/poppins/v24/pxiByp8kv8JHgFVrLEj6Z1xlFQ.woff2",
    "poppins-700.woff2": "https://fonts.gstatic.com/s/poppins/v24/pxiByp8kv8JHgFVrLCz7Z1xlFQ.woff2",
    "kanit-500.woff2": "https://fonts.gstatic.com/s/kanit/v17/nKKU-Go6G5tXcr5mOBWnVaE.woff2",
    "kanit-800.woff2": "https://fonts.gstatic.com/s/kanit/v17/nKKU-Go6G5tXcr4yPRWnVaE.woff2",
    "kanit-900.woff2": "https://fonts.gstatic.com/s/kanit/v17/nKKU-Go6G5tXcr4WPBWnVaE.woff2",
    "work-sans.woff2": "https://fonts.gstatic.com/s/worksans/v24/QGYsz_wNahGAdqQ43Rh_fKDp.woff2",
}

for fn, url in FONTS.items():
    data = urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60).read()
    if data[:4] != b"wOF2":
        raise SystemExit("not a woff2 file: " + fn)
    open(os.path.join(OUT, fn), "wb").write(data)
    print("OK", fn, len(data))
