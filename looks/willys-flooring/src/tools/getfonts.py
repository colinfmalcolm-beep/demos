"""Download the self-hosted woff2 fonts for the Willy's Flooring looks from Google Fonts.

Run from the repo root. Writes looks/willys-flooring/assets/fonts/*.woff2.
Each look uses its own display and text pairing:
  look 1: Urbanist + Lexend
  look 2: Cormorant Garamond + Mulish
  look 3: Azeret Mono + DM Mono
  look 4: Fraunces + Plus Jakarta Sans
  look 5: Instrument Sans + Familjen Grotesk
"""
import os, urllib.request

OUT = "looks/willys-flooring/assets/fonts"
os.makedirs(OUT, exist_ok=True)
UA = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36"}

# output file name: latin-subset woff2 URL served by Google Fonts
FONTS = {
    "urbanist.woff2": "https://fonts.gstatic.com/l/font?kit=L0xQDF02iFML4hGCyOCpRdycFsGxSrqDyx59HbFbk1gGLYm0SOVoa4ACCA&skey=1cdbdfe57ba870bf&v=v18",
    "lexend.woff2": "https://fonts.gstatic.com/s/lexend/v26/wlpwgwvFAVdoq2_v-6QU.woff2",
    "cormorant-garamond.woff2": "https://fonts.gstatic.com/s/cormorantgaramond/v21/co3bmX5slCNuHLi8bLeY9MK7whWMhyjYqXtK.woff2",
    "mulish.woff2": "https://fonts.gstatic.com/s/mulish/v18/1Ptvg83HX_SGhgqk3wot.woff2",
    "azeret-mono.woff2": "https://fonts.gstatic.com/s/azeretmono/v21/3XFuErsiyJsY9O_Gepph-HHhZfk.woff2",
    "dm-mono-400.woff2": "https://fonts.gstatic.com/s/dmmono/v16/aFTU7PB1QTsUX8KYthqQBA.woff2",
    "dm-mono-500.woff2": "https://fonts.gstatic.com/s/dmmono/v16/aFTR7PB1QTsUX8KYvumzEYOtbQ.woff2",
    "fraunces.woff2": "https://fonts.gstatic.com/s/fraunces/v40/6NU78FyLNQOQZAnv9bYEvDiIdE9Ea92uemAk_WBq8U_9v0c2Wa0KxC9TeA.woff2",
    "plus-jakarta-sans.woff2": "https://fonts.gstatic.com/l/font?kit=LDIWaomQNQcsA88c7O9yZ4KMCoOg4IA6-91aHEjcWuA_qU6vQTckyDQbQcCl6HUHv2HRNg&skey=ca4b9e62a7d41df5&v=v12",
    "instrument-sans.woff2": "https://fonts.gstatic.com/s/instrumentsans/v4/pxiTypc9vsFDm051Uf6KVwgkfoSxQ0GsQv8ToedPibnr0SZe1Q.woff2",
    "familjen-grotesk.woff2": "https://fonts.gstatic.com/s/familjengrotesk/v11/Qw3GZR9ZHiDnImG6-NEMQ41wby8WbHoEjw.woff2",
}

for fn, url in FONTS.items():
    data = urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60).read()
    if data[:4] != b"wOF2":
        raise SystemExit("not a woff2 file: " + fn)
    open(os.path.join(OUT, fn), "wb").write(data)
    print("OK", fn, len(data))
