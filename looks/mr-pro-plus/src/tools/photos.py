"""Download the Mr. PRO+ Contractor listing photos and cut the crops for each look.

Run from the repo root. Pulls the original photos from the Google listing (s numbers follow
facts.md), cuts one crop per photo, applies one grade per look and writes
looks/mr-pro-plus/assets/img/*.jpg. It also removes any old jpg in that folder that is no
longer in JOBS. Needs Pillow.

Every photo is used in one look only:
  look 1: s00 finished white kitchen with an island, seen straight on (hero, portrait crop, black and white)
  look 2: s01 finished white kitchen with stainless appliances (hero, 2:1 landscape crop inside the pill window)
  look 3: s02 finished bathroom with a glass shower and a vanity (full-bleed hero photo, square crop)
  look 4: s03 finished glass shower and toilet, and s04 finished bathroom seen through the door (the two slider photos)
  look 5: s05 finished white kitchen with a stainless fridge and stove (portrait, in front of the giant headline)
The other listing photos (a living room with tools on the floor, a bathroom with a phone watermark, an
unfinished room, a cabinet photo with a phone number printed on it, and exterior concrete steps) are not used.
"""
import os, sys, urllib.request
from PIL import Image, ImageEnhance

Image.MAX_IMAGE_PIXELS = None
RAW = "/tmp/mrpro-raw"
OUT = "looks/mr-pro-plus/assets/img"
os.makedirs(RAW, exist_ok=True)
os.makedirs(OUT, exist_ok=True)
CHROME_UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36"

# Mr. PRO+ Contractor photos on the Google listing, at original size (=s0).
PHOTOS = {
    "s00.jpg": "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb56YZ5pickiaNmIziHPu4T5XAggrxYuW2XdIUa363PlwfRoP9nImUy-wTnv6gzarNMmbCM-IayAcEojPmTTMfDnHdxY8qJ2RlB27fElxyvMOWzx4kMQB8h4Eh2MzSNQ2CIc8RORzbGOoT35=s0",
    "s01.jpg": "https://lh3.googleusercontent.com/grass-cs/AL4_8WiZS9zd0bB1EZ7wdHLHntkfB_rvd58oiNtXwaRX0FLQUpVLujMtP60YAUZVEKT56CtBbfVEAJJHvHoMKp4xPx6Jjey0XaBJugniGTPqYTk7NBWi0Mex_d3RoEsbqH7LcGwwv8Gwpa1WAKCj=s0",
    "s02.jpg": "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb5hCyP3OUlfjesHlpmBXCxAJPvgnKxv5mkDWr7TBRHiDDKZaVN2lAbjPe8FNOQiWcKZgg-b5lBfY80hBIm3atgYFwuS5JN3-FWfNS_mDzs8IxHzSVQYtpaDJQlJJ9UIpwbbLnRaq5PUgeE=s0",
    "s03.jpg": "https://lh3.googleusercontent.com/geougc-cs/AFwdto_xteefM8m6-yLZ-4_Wg9hiU-K7tikAOuPOqmOpLKwuRlTzFBEFsnoow_B_JGRNZJBM4_ujuHRTIwGHWzVFpbuLQGER2aI2a7yfxHhYvP-F69ZNh9CJYMChE9c7xTqY7Vrw-pwB6ZmrWLV3j_PAiQGdijinHsQL_F5AJe60wzoOf6d4EWAYhp5hfF0UiMFRhOViWm_zNfgV=s0",
    "s04.jpg": "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb4eNttersM2Psk731cOxq6OUhAzh8q4cM_5TU5H8RAZRslgisbcjsBDNPyRY5PZyT9hCOtPVuecR4ULsW0av26bR6pLYcuxBjYdAS9Z9hqTV6wOrZs6juQBHHofzXCFtrR4tblgFR1r4QMU=s0",
    "s05.jpg": "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb5IlWA1c-HYo9MQ-3lDYO2V7LrncneUT8-_91fKTD5JaPCbBRSyCru75ecMRoXONyeEhELGyvaYL2Ws9PPMvcseozhtxJRvX9xGMZsLFKLqpjrBc6PjhCmQqMYgJbxkOusFVhOodN1XnIvM=s0",
}

GRADES = {
    # look 1: clean black and white on grey paper
    "g1": dict(con=1.06, lift=4, gain=(1.0, 1.0, 1.0), sat=0.0),
    # look 2: bright and true
    "g2": dict(con=1.03, lift=4, gain=(1.0, 1.0, 1.0), sat=1.05),
    # look 3: cool and quiet under the dark scrim
    "g3": dict(con=1.05, lift=-2, gain=(0.98, 1.0, 1.03), sat=0.88),
    # look 4: rich colour for the coloured slider
    "g4": dict(con=1.05, lift=2, gain=(1.0, 1.0, 1.0), sat=1.08),
    # look 5: warm
    "g5": dict(con=1.05, lift=0, gain=(1.02, 1.0, 0.97), sat=1.0),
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
    # look 1, Orvante shape: tall photo standing on the grey paper
    "l1-kitchen": ("s00.jpg", 3024, 4032, 0, 0, (720, 960), "g1", 82),
    # look 2, Wild Pill shape: wide 2:1 window inside the giant headline, cut large for sharp screens
    "l2-kitchen": ("s01.jpg", 3024, 1512, 0, 1260, (1200, 600), "g2", 80),
    # look 3, Agent Wave shape: full-bleed hero behind the bottom copy
    "l3-bath": ("s02.jpg", 3024, 3024, 0, 300, (1440, 1440), "g3", 78),
    # look 4, Smoothie Slider shape: the two slider photos, centred and tall
    "l4-shower": ("s03.jpg", 2688, 4032, 168, 0, (640, 960), "g4", 82),
    "l4-bath": ("s04.jpg", 2160, 3240, 0, 330, (640, 960), "g4", 82),
    # look 5, 3D Jack shape: the one photo in front of the giant headline
    "l5-kitchen": ("s05.jpg", 4284, 5712, 0, 0, (720, 960), "g5", 82),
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
    # keep at least a quarter of the source area
    keep = (cw * ch) / float(w * h)
    if keep < 0.25:
        sys.exit("crop for %s keeps only %.0f%% of the source" % (name, keep * 100))
    crop = grade(im.crop((x, y, x + cw, y + ch)), look).resize(size, Image.LANCZOS)
    out = os.path.join(OUT, name + ".jpg")
    crop.save(out, quality=q, optimize=True, progressive=True)
    print("OK", name, "%dx%d" % size, os.path.getsize(out), "bytes", "keep %.0f%%" % (keep * 100), flush=True)

# remove jpgs left over from an earlier photo list
for fn in sorted(os.listdir(OUT)):
    if fn.endswith(".jpg") and fn[:-4] not in JOBS:
        os.remove(os.path.join(OUT, fn))
        print("REMOVED", fn, flush=True)
