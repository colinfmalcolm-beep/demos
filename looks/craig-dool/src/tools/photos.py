"""Download the Craig Dool Property Maintenance listing photos and cut the crops for each look.

Run from the repo root. Pulls the original photos from the Google listing (the business's own
uploads; c numbers follow facts.md), cuts each crop, applies one grade per look and writes
looks/craig-dool/assets/img/l{look}-{name}.jpg. It also removes any old jpg in that folder that is
no longer in JOBS. Needs Pillow.

Every photo is used in one look only:
  look 1: c05 trench excavation (hero)
  look 2: c04 new concrete walkway (hero, landscape crop of the finished walkway)
  look 3: c03 deck build and laser level (hero, portrait crop)
  look 4: c02 cedar fence (hero of the work row)
  look 5: c00 finished stone edge (tight crop), c07 basement kitchenette
c01 (basement bar unit mid-fit) and c06 (company truck) are not used.
"""
import os, sys, urllib.request
from PIL import Image, ImageEnhance

Image.MAX_IMAGE_PIXELS = None
RAW = "/tmp/craig-raw"
OUT = "looks/craig-dool/assets/img"
os.makedirs(RAW, exist_ok=True)
os.makedirs(OUT, exist_ok=True)
CHROME_UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36"

# Craig Dool Property Maintenance's own photos on the Google listing, at original size (=s0).
PHOTOS = {
    "c00.jpg": "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb5UnQibqILhfJyGIsKpjyS9NYkmJtx3zXN8xOfBuGrokRPnAgb37LCNOT-qIN8LM_tBc2Wuhuv9bPiYrqJ8rHkyjBCbWCtR9JNvojvUshvQcAVxC2iFwfUC865rZHNF17act4Sf=s0",
    "c01.jpg": "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb7khuwcV_sXHLrQYmtRRFnKs2qf-F2nkJQVEjn3HZW5OAIILffvByOvXcxcW52kyXpyBlQ1W4JLq-29E6CVnrbru3DlH4ddM3c_4b9htYHKRniS5T1_nnI0gU0B3TwfqDvLDBE=s0",
    "c02.jpg": "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb4F4MUxm00QovRkoDloRD4M5q0FUIPjI1RvvW_2qCWenKW7nWh7r2hhlX9xqsDVmzbGfQbbHPr1X-lfANzY2gtWLLIsA92cIZpKW3-PXKDDtCe1YVg7wsexa6ofoHjrngJVKlfF=s0",
    "c03.jpg": "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb5fNlx-YwSyTq4UgvLVgZ3Nn6CI4Gc1qgtayu4m-tcy9B76i2QIhT1bmAZ2T6VbDKvjK4nqYMkpj1sWkz9fy1Y6O7OClVmZz4i9DvOqYjvO8jUOd57awFDQaem4GjVOQU1ksdDS5w=s0",
    "c04.jpg": "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb5OgcQrOSnf40ssLJcPMvSlr4MR6vJLkTyr9TYKsp60Kqz4YbaWNuwJBRZMNQasHiwEOaYSFyt1F7SjXwJ-TnH6Kg8l-oxuBP27lnWDNh_5RwHswjIKYwy5RSv8AnYmBerwUjlrsA=s0",
    "c05.jpg": "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb72lof9Varb_cjh4Ct13w5QGHk_OpZQVY9j_lffj0PZhBfpoQb2-UuptHYDfUbJtiE51FHNbxMhEEcj-FGKxDmXDU9dsvcto3N_sIRn4EfjFMiTMeggy9bFrARwuLfgnVK_KkWE=s0",
    "c06.jpg": "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb5k7XoTZt6Hl0Pg0UtAbrAGpaMQKnKB07V53FpmHoFX4-9Xosgat-seXt_g-w8fUWi7vPiSQ2kLcdAdY8n7ToXxUa0LSW0y7-VTTf9yHmfVX1xQT3-l2UChrG5Yodz66BgWbLc=s0",
    "c07.jpg": "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb4IMNP2dK6yV2dPGKB8u5t_dIfJKs3e9odNjEApWpxgLKGlQD8t90w1LI1gpJCSTGHjQiBdQZY9WMJGOdvTLQPoFQ_6iuniGrFqBN4c7zqudwfOrvobDv-RgbUUsewYqDf2px467Q=s0",
}

GRADES = {
    # look 1 signal orange: warm, firm contrast, quiet colour
    "g1": dict(con=1.08, lift=0, gain=(1.02, 1.0, 0.97), sat=0.95),
    # look 2 pale sky: bright daylight, clean and a little cool
    "g2": dict(con=1.05, lift=4, gain=(0.99, 1.0, 1.02), sat=1.0),
    # look 3 dark blue-black: deeper contrast, cooler shadows, quiet colour
    "g3": dict(con=1.12, lift=-8, gain=(0.98, 1.0, 1.03), sat=0.85),
    # look 4 white: clean and true, light touch
    "g4": dict(con=1.04, lift=3, gain=(1.0, 1.0, 1.0), sat=1.0),
    # look 5 ochre: sunny and warm, a little more colour
    "g5": dict(con=1.07, lift=0, gain=(1.04, 1.0, 0.94), sat=1.05),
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
    # look 1 signal orange, type-led (Studio Dumbar): tall frame beside the headline
    "l1-trench": ("c05.jpg", 2650, 3533, 250, 300, (720, 960), "g1", 82),
    # look 2 pale sky, photo-led (Vestre): one big 4:3 daylight photo of finished concrete under the headline
    "l2-walk": ("c04.jpg", 3120, 2340, 0, 1200, (1000, 750), "g2", 82),
    # look 3 dark blue-black (Active Theory): tall portrait frame filling its column in the hero
    "l3-yard": ("c03.jpg", 2400, 3120, 880, 0, (720, 960), "g3", 82),
    # look 4 white, light (Herman Miller): tall frame, daylight finished fence, no people in frame
    "l4-fence": ("c02.jpg", 2340, 3120, 200, 0, (720, 960), "g4", 82),
    # look 5 ochre, one strong idea (Reform): edge photo cut tight around the finished stones (no broom, no rubble)
    "l5-edge": ("c00.jpg", 740, 465, 700, 320, (740, 465), "g5", 84),
    "l5-kitchenette": ("c07.jpg", 2650, 3533, 250, 320, (720, 960), "g5", 82),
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
    # keep at least a quarter of the source area; the edge photo is a deliberate tight cut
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
