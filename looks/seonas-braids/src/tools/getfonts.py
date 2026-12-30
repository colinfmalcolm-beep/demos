"""Download the self-hosted woff2 fonts for the Seona's African Braids looks from Google Fonts.

Run from the repo root. Writes looks/seonas-braids/assets/fonts/*.woff2.
Each look uses its own display and text pairing:
  look 1: Archivo + Public Sans
  look 2: Bricolage Grotesque + Figtree
  look 3: Anton + Barlow
  look 4: Newsreader + Work Sans
  look 5: Manrope + Karla
"""
import os, urllib.request

OUT = "looks/seonas-braids/assets/fonts"
os.makedirs(OUT, exist_ok=True)
UA = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36"}

# output file name: latin-subset woff2 URL served by Google Fonts
FONTS = {
    "archivo.woff2": "https://fonts.gstatic.com/s/archivo/v25/k3kPo8UDI-1M0wlSV9XAw6lQkqWY8Q82sLydOxI.woff2",
    "public-sans.woff2": "https://fonts.gstatic.com/s/publicsans/v21/ijwRs572Xtc6ZYQws9YVwnNGfJ4.woff2",
    "bricolage-grotesque.woff2": "https://fonts.gstatic.com/s/bricolagegrotesque/v10/3y9H6as8bTXq_nANBjzKo3IeZx8z6up5BeSl5jBNz_19PpbpMXuECpwUxJBOm_OJWiawA1Xp.woff2",
    "figtree.woff2": "https://fonts.gstatic.com/s/figtree/v9/_Xms-HUzqDCFdgfMm4S9DQ.woff2",
    "anton.woff2": "https://fonts.gstatic.com/s/anton/v27/1Ptgg87LROyAm3Kz-C8.woff2",
    "barlow-400.woff2": "https://fonts.gstatic.com/s/barlow/v13/7cHpv4kjgoGqM7E_DMs5.woff2",
    "barlow-600.woff2": "https://fonts.gstatic.com/s/barlow/v13/7cHqv4kjgoGqM7E30-8s51os.woff2",
    "barlow-700.woff2": "https://fonts.gstatic.com/s/barlow/v13/7cHqv4kjgoGqM7E3t-4s51os.woff2",
    "newsreader.woff2": "https://fonts.gstatic.com/l/font?kit=cY9_fjOCX1hbuyalUrK49dLac06G1ZGsZBtoBCzBDXXD9JVF438weI-iB8605qwDhk2j3QgCI-MLMA&skey=e69ba3232be0ce27&v=v26",
    "work-sans.woff2": "https://fonts.gstatic.com/s/worksans/v24/QGYsz_wNahGAdqQ43Rh_fKDp.woff2",
    "manrope.woff2": "https://fonts.gstatic.com/s/manrope/v23/xn7gYHE41ni1AdIRggexSg.woff2",
    "karla.woff2": "https://fonts.gstatic.com/s/karla/v33/qkB9XvYC6trAT55ZBi1ueQVIjQTD-JrIH2G7nytkHRyQ8p4wUje6bg.woff2",
}

for fn, url in FONTS.items():
    data = urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60).read()
    if data[:4] != b"wOF2":
        raise SystemExit("not a woff2 file: " + fn)
    open(os.path.join(OUT, fn), "wb").write(data)
    print("OK", fn, len(data))
