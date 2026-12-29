"""Download the shop's own Google listing photos and cut the crops for each look.

Run from the repo root. Reads nothing local: pulls the raw photos from the listing photo
URLs, then crops (20 to 30 percent by area) and applies one grade per look.
Writes looks/the-flooring-store/assets/img/l{look}-{a|b|c}.jpg.
"""
import os, urllib.request
from PIL import Image, ImageEnhance

RAW = "/tmp/flooring-store-raw"
OUT = "looks/the-flooring-store/assets/img"
os.makedirs(RAW, exist_ok=True)
os.makedirs(OUT, exist_ok=True)
UA = {"User-Agent": "Mozilla/5.0"}

# The Flooring Store's own photos on its Google listing, at original size (=s0).
PHOTOS = {
    "p02.jpg": "ALf8eb48GkXJmBi8AMvONBCYSPnuE6xWVyoG1pjluk-d3v12LzigJTsKZsoU0SrRj6jFVhwCM3D4YKJiwIyYPEiaPmgXIL9qNuZ8YiBJxfTmwqa_fKXMH7ozlrTLkrUcwOCTQ3Y4GULWHg",
    "p03.jpg": "ALf8eb7LGq1_H9SST3GEQE_4xMOsHyqpsFfWF8utnnoT9E-1B7Tar5XbkSIwQhFuj6UN_PzXKvzYXKfAn334Ki142m3l3UYcPfVF35SH_ieP8ap4SLR4L6y99v9MI9xpgbT92sj6ub21Qg",
    "p04.jpg": "ALf8eb5yNC2Ck-5LbOyq64pG_wwJ6S-7F7v51WVhTwqAwczuQRllofvDa2k6KkYwEjKgHwyXenEwUq5u52lL_xEsLu3LLc6yA1LN_hCSYfiuna80bHQsQSEr-QGsbl7hdLHzhg7w0VX-",
    "p05.jpg": "ALf8eb67FPwMOIOdw_Bz3M0C6JfK1p0ZjNWd6s4akWAp6I1UDIF7Yi3OUYMhj8XZmzaC5sb469keJ4uYQfxDrzRkULehdNrDnZ-GZ3JVoO4ufmrMnZ_KHX_46poJ3yFcAlw0zH2N-XA57g",
    "p06.jpg": "ALf8eb6LG2GRaiojD5Nps1sB42NbyKLQRp7e8gfc-0mkYHaFsV3UezBvx2sU0_O4hkGDRza-sixaFaf5dU5xFI4MRiYDhuIlGhPxRTxWvhUu0UZgbOpXxy8HHENUWbIVrXVWHLhIfXzJ",
    "p07.jpg": "ALf8eb6-sGEgWORvOL_vEJgJLZ9Pf8ADSKIKTz_G2Yv0rrEmmQN_4CLre0PeRqKDaquqAhGE4gSES6oC2mlT90oVNCnINBpll4Hd9EY4KZhONU8jkXNEt1kC09F07QDsm-uqM2WL4vdbUg",
    "p08.jpg": "ALf8eb60jCBqvaAmQkMZlHVOUB5dTvN4BYLBjMyajuLtvT-5LqlhaFXleh40hsKrnSIwiQGD0LHqKm0G1K_B7LcGgCADjiLUy4F6vb4e_ylp2X7JMUx9uox8YvVpJ2PLgjNSF6DYbP8Qng",
}
for fn, pid in PHOTOS.items():
    p = os.path.join(RAW, fn)
    if not os.path.exists(p):
        url = f"https://lh3.googleusercontent.com/gps-cs-s/{pid}=s0"
        data = urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=90).read()
        open(p, "wb").write(data)

GRADES = {
    # look 1 graphite: warm lift, gentle contrast, warm whites
    "l1": dict(con=1.07, lift=7, gain=(1.02, 1.0, 0.965), sat=1.04),
    # look 2 umber: slightly deeper, more contrast, warm toward the umber ground
    "l2": dict(con=1.09, lift=2, gain=(1.025, 0.995, 0.945), sat=0.98),
    # look 3 sign green: crisp, lifted shadows, warm toward the cream type
    "l3": dict(con=1.08, lift=6, gain=(1.01, 1.0, 0.955), sat=1.03),
    # look 4 slate: calm, cool-neutral toward the slate ground
    "l4": dict(con=1.06, lift=4, gain=(0.985, 0.998, 1.025), sat=0.9),
    # look 5 cool grey: bright, low saturation, neutral-cool paper white
    "l5": dict(con=1.04, lift=8, gain=(0.995, 1.0, 1.02), sat=0.9),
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


# name: (source, crop box as fractions of width and height, export size, look)
JOBS = {
    "l1-a": ("p04.jpg", (0.0, 0.2501, 1.0, 1.0), (1600, 800), "l1"),
    "l1-b": ("p02.jpg", (0.0997, 0.1997, 1.0, 1.0), (1200, 800), "l1"),
    "l1-c": ("p06.jpg", (0.1885, 0.0, 0.9385, 1.0), (900, 900), "l1"),
    "l2-a": ("p02.jpg", (0.25, 0.0, 1.0, 1.0), (1200, 1200), "l2"),
    "l2-b": ("p08.jpg", (0.0, 0.25, 1.0, 1.0), (900, 900), "l2"),
    "l3-a": ("p06.jpg", (0.125, 0.125, 1.0, 1.0), (1500, 1125), "l3"),
    "l3-b": ("p05.jpg", (0.0, 0.1736, 1.0, 0.9236), (1000, 1000), "l3"),
    "l4-a": ("p04.jpg", (0.0, 0.2501, 1.0, 1.0), (1600, 800), "l4"),
    "l4-b": ("p07.jpg", (0.1323, 0.0, 0.8823, 1.0), (900, 1600), "l4"),
    "l5-a": ("p03.jpg", (0.0, 0.2315, 1.0, 0.9815), (1200, 675), "l5"),
    "l5-b": ("p08.jpg", (0.0, 0.25, 1.0, 1.0), (900, 900), "l5"),
}

for name, (src, fr, size, look) in JOBS.items():
    im = Image.open(os.path.join(RAW, src))
    w, h = im.size
    box = (round(fr[0] * w), round(fr[1] * h), round(fr[2] * w), round(fr[3] * h))
    crop = grade(im.crop(box), look).resize(size, Image.LANCZOS)
    p = os.path.join(OUT, name + ".jpg")
    crop.save(p, quality=82, optimize=True, progressive=True)
    pct = (1 - ((box[2] - box[0]) * (box[3] - box[1])) / (w * h)) * 100
    print(name, im.size, "crop", round(pct), "%", "->", size, os.path.getsize(p) // 1024, "KB")
