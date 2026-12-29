"""Download the Carriera Flooring listing photos and cut the crops for each look.

Run from the repo root. Pulls the raw photos from the listing photo URLs at original size,
then crops (25 to 30 percent by area), applies one grade per look and writes
looks/carriera-flooring/assets/img/l{look}-{name}.jpg. Needs Pillow.
"""
import os, sys, urllib.request
from PIL import Image, ImageEnhance

RAW = "/tmp/carriera-raw"
OUT = "looks/carriera-flooring/assets/img"
os.makedirs(RAW, exist_ok=True)
os.makedirs(OUT, exist_ok=True)
CHROME_UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36"

# Carriera Flooring's own photos on its Google listing, at original size (=s0). c numbers follow facts.md.
BASE = "https://lh3.googleusercontent.com/gps-cs-s/"
PHOTOS = {
    "c00.jpg": BASE + "ALf8eb6tfnsgI1HqN_XfRy2Y5djeLdi3JifgY8gvMds1OlshVHdUTI1YmjyeCRNcRUEeyfsr2926wihqSTLmjtbCWF5OG52sAlKvTP_0p4-Ucuhr8rxLOw6om3DXs-tkED5um8IZpQVf=s0",
    "c02.jpg": BASE + "ALf8eb4Uwm_QBXesXAexQOiUUsnfSwq4acqBJQxHL0fVjHbF8tiQxq3dKEyFv2JgHePhXmKjM0RY15iBVH7tCPCq1rLFpEL4B5GBYvJyr4R6BB61pZLBQMkS_D4-Ev4kUWp8gY5dA2RT=s0",
    "c03.jpg": BASE + "ALf8eb6Y8fnb0latk5u6XajCZuBS0208-47v4cBApRxeCzq_FMSXpl0eQq9rEvgH9qa8gGUl4wWshEmgU8BsOiF72AdmgCrKt2BrgVSTQMg07VpdX8BkLVjYyGDFw-rdxkb-nlZUJpMKKw=s0",
    "c08.jpg": BASE + "ALf8eb44idANUX-o1BNfO9hTeuebucp4rFCt12bQGfvDybSxw9uXQXs2YGY5hqRv2zNfbZp1mkD3lRbGuTxYki5X4gZFPjxHqfbfHv-hqVup323Jia3AKfKt9BS9GvS-uw2mvEzt7w5T0Q=s0",
    "c09.jpg": BASE + "ALf8eb5doYHZI3VgELlq7Wj9b0nq1Z7kFx2lvf3ZVKAzWZDA_NZ8noIvTfBf8_4vRJOh2y4p9l_QsV0-nRoaDYfPqGMU5hbsUxjryERgDRZ8w1jesWTwVHZskOkzkMh8mzhYRy2SCSsD=s0",
}

GRADES = {
    # look 1 window: natural and warm, light opened up, whites nudged warm
    "g1": dict(con=1.03, lift=4, gain=(1.03, 1.0, 0.96), sat=0.98),
    # look 2 silver: crisp, slightly cool and muted
    "g2": dict(con=1.08, lift=0, gain=(0.99, 1.0, 1.02), sat=0.92),
    # look 3 walnut night: deeper contrast, darker, warm amber mids
    "g3": dict(con=1.12, lift=-10, gain=(1.04, 0.99, 0.93), sat=0.88),
    # look 4 sky: cool light, lifted shadows
    "g4": dict(con=1.05, lift=6, gain=(0.97, 1.0, 1.04), sat=1.02),
    # look 5 eucalyptus: soft, low contrast, gentle green in the whites
    "g5": dict(con=1.02, lift=3, gain=(0.99, 1.01, 0.98), sat=0.94),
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
    # look 1 window (Mutina)
    "l1-hero":   ("c02.jpg", 3648, 2052, 0, 340, (1440, 810), "g1", 80),
    "l1-stair":  ("c03.jpg", 2620, 3493, 200, 270, (720, 960), "g1", 82),
    "l1-repair": ("c09.jpg", 2620, 3275, 200, 450, (720, 900), "g1", 82),
    # look 2 silver (Bureau Borsche)
    "l2-stair":  ("c03.jpg", 2620, 3493, 200, 270, (720, 960), "g2", 82),
    "l2-floor":  ("c00.jpg", 2620, 3275, 200, 378, (720, 900), "g2", 82),
    "l2-detail": ("c09.jpg", 2620, 2620, 200, 800, (900, 900), "g2", 82),
    "l2-hall":   ("c08.jpg", 554, 416, 43, 32, (554, 416), "g2", 84),
    # look 3 walnut (Zajno)
    "l3-hero":   ("c02.jpg", 3648, 2052, 0, 340, (1440, 810), "g3", 80),
    "l3-stair":  ("c03.jpg", 2620, 3493, 200, 270, (720, 960), "g3", 82),
    "l3-floor":  ("c00.jpg", 2620, 2620, 200, 900, (900, 900), "g3", 82),
    "l3-close":  ("c09.jpg", 2620, 3275, 200, 450, (720, 900), "g3", 82),
    # look 4 sky (Kvadrat)
    "l4-main":   ("c03.jpg", 2620, 3275, 200, 420, (720, 900), "g4", 82),
    "l4-wide":   ("c02.jpg", 3162, 2372, 243, 182, (1200, 900), "g4", 82),
    "l4-close":  ("c09.jpg", 2620, 2620, 200, 800, (900, 900), "g4", 82),
    # look 5 eucalyptus (Studio Freight)
    "l5-stair":  ("c03.jpg", 2620, 3493, 200, 270, (720, 960), "g5", 82),
    "l5-floor":  ("c00.jpg", 2620, 3493, 200, 270, (720, 960), "g5", 82),
    "l5-close":  ("c09.jpg", 2620, 2620, 200, 800, (900, 900), "g5", 82),
    "l5-room":   ("c02.jpg", 3162, 2372, 243, 182, (1200, 900), "g5", 82),
    "l5-hall":   ("c08.jpg", 554, 416, 43, 32, (554, 416), "g5", 84),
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
