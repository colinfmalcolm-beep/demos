"""Download the Wolfs Flooring and Renovations listing photos and cut the crops for each look.

Run from the repo root. Pulls the raw photos from the listing photo URLs at original size,
then crops (20 to 30 percent by area), applies one grade per look and writes
looks/wolfs-flooring/assets/img/l{look}-{name}.jpg. Needs Pillow.
"""
import os, sys, urllib.request
from PIL import Image, ImageEnhance

RAW = "/tmp/wolfs-raw"
OUT = "looks/wolfs-flooring/assets/img"
os.makedirs(RAW, exist_ok=True)
os.makedirs(OUT, exist_ok=True)
CHROME_UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36"

# Wolfs Flooring and Renovations' own photos on its Google listing, at original size (=s0). c numbers follow facts.md.
BASE = "https://lh3.googleusercontent.com/gps-cs-s/"
PHOTOS = {
    "c00.jpg": BASE + "ALf8eb5O1UvV5cYJTtDKvTyBc6jC9EoQl55q2UzIAnirbp8XEKCf_4CcSLMwiIK61LAnTvQ4aBTvTw94RtyNyuvaRa63BiHzNOybPjPEzHdmJ-J8PrDrFT4YZQmOoSc9QcD6XYLppWm_=s0",
    "c02.jpg": BASE + "ALf8eb5f06fgEcR4KmlzluTOQZk2VZmPceRxk-ciP_iKSTY1UYfPj4JkFfZbXGzSJKJYjbct3q-wPY3J0RXqAbxacWkP_wrBRJ0g-soJSkQpGuXoDeZFQqm6co0R5N4lgDjpuOTzxzuT=s0",
    "c03.jpg": BASE + "ALf8eb4KP_o0yRQviK2vaNcf5T-dmM_5reLouh1ktLe8mQRzvIdyEgERiC-j_JIbv93Y1AGwQjR3KE1eCsNKdmmH1GULDYlZWmaw5oBemm2T0-VwuOmPAJIhIWTfJlXOUa_asJsYHzEuXCOU7GtV=s0",
    "c04.jpg": BASE + "ALf8eb6ZCfefbWNbooEDhrur_6qRb8midg1PaEVzgwcckeqn0OX_uphX7dQi0CWiK3TgvnfaBRKkA1hGDdRhgvbR2m0NPTlcqJKgoJSKG7ebRbtuQDUMoPgO5w_WrhWky0IdOkda__QkqbFmP_Ts=s0",
    "c05.jpg": BASE + "ALf8eb7GiJ0ZyQ4U_2C-BimI3MUyR_livAOyUGrJeTNLB5Z4q5-TdcKw2Mjf4WbO84hND531M7yAJ1Lf_NqPJHziSZ_8wbOCduKHUz3WbVNldz5lyCziNGMQRQU3GdLXEeB61y2uXV4=s0",
    "c06.jpg": BASE + "ALf8eb5QQRU65ulKTbzS4Z_Ia7hYgAeXXIu53bBzKcBswizI7uXAFPexzMPeOpoG4Pb0IosdvjS1Pef6-kMAn4z7L9XekGl0r1eCOSjsLKgqeUmmL9slYMIzBO01Bi9FEPRzrPpECHF0_g=s0",
    "c07.jpg": BASE + "ALf8eb7FSpXGrq89zaav8qbRPVmgHzfF5Owv9yvguHK5l7qx_jf-X7K6TVMwIaXbTHneeulJQh2C6oMhGP-el4TPH15fc-Gl5Q72Ap1JrVob0tK2aryVG48lIikLNb7BZOpgNQAZH_dPrQ=s0",
    "c09.jpg": BASE + "ALf8eb79GeAma8ppO2stUx4R8Wd663E5Sk5Uo-5f0p9nPOrAp5TOwjBGqQGH3-lr0UuLwiYduE_n8c7rekty8Lt5azxq0REP2zt_RhcJjrp-jKKfDhijAehjJyApAPd-ffOiMlwQcfpnM-twzxI=s0",
}

GRADES = {
    # look 1 bone: neutral and warm, whites kept clean for the bone ground
    "g1": dict(con=1.04, lift=4, gain=(1.02, 1.0, 0.97), sat=0.96),
    # look 2 white: crisp, lifted, slightly cool, true neutrals
    "g2": dict(con=1.07, lift=3, gain=(0.99, 1.0, 1.02), sat=1.0),
    # look 3 slate night: deeper contrast, darker, cool shadows
    "g3": dict(con=1.11, lift=-9, gain=(0.97, 1.0, 1.04), sat=0.92),
    # look 4 stone: warm light, soft contrast, sand in the whites
    "g4": dict(con=1.03, lift=5, gain=(1.04, 1.0, 0.94), sat=1.02),
    # look 5 ochre: rich and warm, a little more contrast and colour
    "g5": dict(con=1.06, lift=0, gain=(1.04, 0.995, 0.94), sat=1.08),
}


def grade(im, look):
    g = GRADES[look]
    chans = []
    for i, c in enumerate(im.convert("RGB").split()):
        lut = [max(0, min(255, int(round(((x - 128) * g["con"] + 128 + g["lift"]) * g["gain"][i])))) for x in range(256)]
        chans.append(c.point(lut))
    out = Image.merge("RGB", chans)
    if g["sat"] != 1.0:
        out = ImageEnhance.Color(out).enhance(g["sat"])
    return out


# name: (source, crop w, crop h, x, y, out size (w, h), grade, jpeg quality)
JOBS = {
    # look 1 bone, type-led (Build in Amsterdam): photo collage left, white panel right
    "l1-a": ("c02.jpg", 2580, 3440, 180, 0, (720, 960), "g1", 82),
    "l1-b": ("c03.jpg", 2620, 3493, 200, 270, (720, 960), "g1", 82),
    "l1-c": ("c06.jpg", 2600, 3467, 200, 260, (720, 960), "g1", 82),
    # look 2 white, photo-led (TEKLA)
    "l2-hero": ("c05.jpg", 3866, 2174, 66, 330, (1440, 810), "g2", 80),
    "l2-a": ("c03.jpg", 2620, 3493, 200, 270, (720, 960), "g2", 82),
    "l2-b": ("c02.jpg", 2580, 3440, 180, 0, (720, 960), "g2", 82),
    # look 3 slate night, dark (basement.studio)
    "l3-hero": ("c09.jpg", 3465, 1950, 0, 150, (1440, 810), "g3", 80),
    "l3-a": ("c00.jpg", 2528, 3371, 248, 330, (720, 960), "g3", 82),
    "l3-b": ("c07.jpg", 936, 936, 144, 36, (900, 900), "g3", 82),
    # look 4 stone, light (FREITAG)
    "l4-hero": ("c04.jpg", 3100, 2067, 0, 0, (1200, 800), "g4", 82),
    "l4-a": ("c00.jpg", 2528, 3371, 248, 330, (720, 960), "g4", 82),
    "l4-b": ("c07.jpg", 936, 936, 144, 36, (900, 900), "g4", 82),
    # look 5 ochre, paper strip (DixonBaxi)
    "l5-a": ("c02.jpg", 2580, 3440, 180, 0, (720, 960), "g5", 82),
    "l5-b": ("c07.jpg", 936, 936, 144, 36, (900, 900), "g5", 82),
    "l5-c": ("c05.jpg", 3464, 2598, 270, 180, (1200, 900), "g5", 82),
    "l5-d": ("c03.jpg", 2620, 3493, 200, 270, (720, 960), "g5", 82),
    "l5-e": ("c09.jpg", 3067, 2045, 0, 100, (1000, 667), "g5", 82),
    "l5-f": ("c06.jpg", 2600, 3467, 200, 260, (720, 960), "g5", 82),
}


def download():
    for fn, url in PHOTOS.items():
        p = os.path.join(RAW, fn)
        if os.path.exists(p) and os.path.getsize(p) > 50000 and open(p, "rb").read(2) == b"\xff\xd8":
            print("cached", fn, flush=True)
            continue
        err = None
        for ua in (CHROME_UA, "Mozilla/5.0"):
            try:
                req = urllib.request.Request(url, headers={"User-Agent": ua, "Referer": "https://www.google.com/maps/"})
                data = urllib.request.urlopen(req, timeout=120).read()
                if len(data) < 50000 or data[:2] != b"\xff\xd8":
                    raise RuntimeError("unexpected body %d bytes" % len(data))
                open(p, "wb").write(data)
                print("GET", fn, len(data), "bytes", flush=True)
                err = None
                break
            except Exception as e:
                err = e
                print("fail", fn, repr(e), flush=True)
        if err is not None:
            raise SystemExit("download failed for " + fn)


download()
for name, (src, cw, ch, x, y, size, look, q) in JOBS.items():
    im = Image.open(os.path.join(RAW, src))
    w, h = im.size
    if cw > w or ch > h or x + cw > w or y + ch > h:
        sys.exit("bad crop for %s: source is %dx%d" % (name, w, h))
    crop = grade(im.crop((x, y, x + cw, y + ch)), look).resize(size, Image.LANCZOS)
    out = os.path.join(OUT, name + ".jpg")
    crop.save(out, quality=q, optimize=True, progressive=True)
    print("OK", name, "%dx%d" % size, os.path.getsize(out), "bytes", flush=True)
