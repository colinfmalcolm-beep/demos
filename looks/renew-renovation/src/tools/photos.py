"""Download the Renew Renovation listing photos and cut the crops for each look.

Run from the repo root. Pulls the original photos from the Google listing (the business's own
uploads; r numbers follow facts.md), cuts each crop, applies one grade per look and writes
looks/renew-renovation/assets/img/l{look}-{name}.jpg. It also removes any old jpg in that folder that is
no longer in JOBS. Needs Pillow.

Every photo is used in one look only:
  look 1: r00 white kitchen with a marble-look island (hero, portrait crop)
  look 2: r01 white shaker kitchen with herringbone backsplash (hero, 4:3 landscape crop)
  look 3: r02 bathroom with a lit mirror, black vanity and tiled shower (hero, portrait crop)
  look 4: r03 gold tap and sink in a marble-look counter (hero, portrait crop)
  look 5: r04 herringbone tile backsplash behind the sink (hero edge photo), r05 white kitchen with a grey counter
The other listing photos (a duplicate of r00, a kitchen with a person's arm in frame, three real estate
photos carrying another company's watermark, and a toilet room) are not used.
"""
import os, sys, urllib.request
from PIL import Image, ImageEnhance

Image.MAX_IMAGE_PIXELS = None
RAW = "/tmp/renew-raw"
OUT = "looks/renew-renovation/assets/img"
os.makedirs(RAW, exist_ok=True)
os.makedirs(OUT, exist_ok=True)
CHROME_UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36"

# Renew Renovation's own photos on the Google listing, at original size (=s0).
PHOTOS = {
    "r00.jpg": "https://lh3.googleusercontent.com/grass-cs/AL4_8WgmqxSAlOg2fYsZCK2et3vRXYznhd5AwkNyOhj9m4VkZ3Hxu8l9UoE24-3U7KOy7JXS0QZxmQXmMzHWFuw1461S9wz70euNOWRqLcG4zhob3848qiFVhzjp8pWW9NKtjg1lwIofcQ=s0",
    "r01.jpg": "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb7yWBuGQ2x9tvhnQQCIjB0hEatOrFzMcjj6j4taGsGhx9F6DnxMxAXjqqB89ZQanN6jjUjOEVbgKsbDh77NEP9st9GMOp_ogGZus4EmVnZ-cyjj6RuX4EbaUmpghZdcYPw5Lt7p=s0",
    "r02.jpg": "https://lh3.googleusercontent.com/grass-cs/AL4_8WggV0oKSu4xuqJ6qqnoYt0JIewvrB_QWwCjL56WlYyp5C_zH7A0Eg4wUFWOFdKKL_0YHdAmB6Qs4lS1rD1C5_BNGJQ-TuBUpZwCXMl4Pd4yS1dQutJ1VQaNXI0QxFVOAj6ZTtnlpn_2q4f-=s0",
    "r03.jpg": "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb4ezwaKzm2BDhvo04RYoCcQ95xDxKmCzTT7sAcUmmeM9Yq2V-Zlx541CSy0gaaA34DN4DF2XYNZCeSGMImx5XULKEIYFIJTcw7Elu59OpNm3Rutmmg3TyqJGVJf82_X46UMY_gQ=s0",
    "r04.jpg": "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb4OtABwc44leRvnDyrHTLVePBlzHu0CppL8J8UBWDz8GjFAVhrWRSLaA0EzXlyt5BjpMe3vYGuY-ZamBKsQb3fts8BInUY9ZolPLngJQX5uivEeS0KVNufW5aPfpTOtYGAeBaIeAA=s0",
    "r05.jpg": "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb6Cf8g9EMy6fbO2VwcE-aRoad7bmZpmf7tkk5WoZ7GyCCOyQS8wbG3gFRkXxt5LWHwdbKpStO2YRd5zp0zPwuhD9h6m-iCdoRx3xxTj6NwcClkr6pe6DSSCoXjirmW0dcIfq51rqw=s0",
}

GRADES = {
    # look 1 pine green: warm, firm contrast, quiet colour
    "g1": dict(con=1.06, lift=0, gain=(1.02, 1.0, 0.96), sat=0.98),
    # look 2 chalk: bright daylight, clean, a touch more colour
    "g2": dict(con=1.05, lift=4, gain=(1.0, 0.99, 1.0), sat=1.02),
    # look 3 charcoal and copper: deeper contrast, warmer light, quiet colour
    "g3": dict(con=1.10, lift=-6, gain=(1.03, 1.0, 0.97), sat=0.92),
    # look 4 white: clean and true, light touch
    "g4": dict(con=1.04, lift=3, gain=(1.0, 1.0, 1.0), sat=1.0),
    # look 5 teal: sunny and warm, a little more colour
    "g5": dict(con=1.06, lift=0, gain=(1.01, 1.0, 0.97), sat=1.06),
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
    # look 1 pine green, type-led: tall frame beside the headline
    "l1-kitchen": ("r00.jpg", 2268, 3024, 500, 0, (720, 960), "g1", 82),
    # look 2 chalk, photo-led: one big 4:3 daylight photo of the finished kitchen under the headline
    "l2-kitchen": ("r01.jpg", 3520, 2640, 256, 192, (1000, 750), "g2", 82),
    # look 3 charcoal, dark: tall portrait frame filling its column in the hero
    "l3-bath": ("r02.jpg", 2268, 3024, 900, 0, (720, 960), "g3", 82),
    # look 4 white, light: tall frame in the hero, gold tap and sink
    "l4-sink": ("r03.jpg", 2268, 3024, 400, 0, (720, 960), "g4", 82),
    # look 5 teal, one strong idea: wide edge photo of the herringbone tile and sink, and the second kitchen in the dark band
    "l5-tile": ("r04.jpg", 3600, 2160, 0, 700, (1000, 600), "g5", 84),
    "l5-kitchen": ("r05.jpg", 1300, 975, 0, 60, (800, 600), "g5", 82),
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
