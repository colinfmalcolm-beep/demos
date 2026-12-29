"""Download the STEPX EPOXY listing photos and cut the crops for each look.

Run from the repo root. Pulls the raw photos from the listing photo URLs at original size,
then crops (25 percent by area), applies one grade per look and writes
looks/stepx/assets/img/l{look}-{name}.jpg. Needs Pillow.
"""
import os, sys, traceback, urllib.request, shutil
from PIL import Image, ImageEnhance

RAW = "/tmp/stepx-raw"
OUT = "looks/stepx/assets/img"
LOG = "looks/stepx/src/tools/last-run.log"
os.makedirs(RAW, exist_ok=True)
os.makedirs(OUT, exist_ok=True)
CHROME_UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36"


def log(msg):
    print(msg, flush=True)
    with open(LOG, "a") as f:
        f.write(str(msg) + "\n")


# STEPX EPOXY's own photos on its Google listing, at original size (=s0). p numbers follow facts.md.
BASE = "https://lh3.googleusercontent.com/gps-cs-s/"
PHOTOS = {
    "p2.jpg": BASE + "ALf8eb6yOGxERD7fQKzNZG2AY35aiB2e7ZkZJ-YUg5uXiKrmpduJqW9ejalPkwDaf3XQrpZNz83twJcJFyV0WCZxkcrf0NHeydMKYq5VhTKQ_aFsD-FSqoVFCMnVR-xkPnF48H8EcnhQ52QpT-j_=s0",
    "p4.jpg": BASE + "ALf8eb6TAkAF9obxmAzzrRzWQYfy48RmePtec5sInRzGkXsWtPNxp4aXg_txoa_VOwROdkA_g7-25fTrq52zDxwnYqZDk8jnEt4xCTxYoRaEpOkAMvWB_7f_-054XqHuyrjyfwezYzc12BazYNlC=s0",
    "p5.jpg": BASE + "ALf8eb6aJ74uJykkiX0SenImB0WWC7un2CKwEIFbesaeLJI1hDz1iJiDUFgP70mZni6DQRCUbpVN8LV9QzI7V-HNNMpVqxXvUfwdLckDwDAEOxcsTcHn211MizS9oiaKDF7R-B2DpeHNgdriF1wI=s0",
    "p6.jpg": BASE + "ALf8eb6Y0U69IwPmtzjue6ww07vXOQtui8myiB4_J6wrLFxSBeFH3gkG2TS45ixXOKJ2f24C1lJzkZL4nam6EQIwpbDan1ZhH7G4UxawSfeSB4q1oG330YDVKG4g43qN_eQ24y9fvFjG5I10H7VS=s0",
    "p9.jpg": BASE + "ALf8eb4XYJEPhXfhsMmuVW1H2zNzj1ySTtbePa6Q6gGkjxQuVawxPbHfnHlDldbWJuFKwwCz8isFHtTgnyF70pLTBs5LZElqX3r0RNiuid5l6gIzNIUgpmerrh-_es5scxYomXTjgQgKUEXZlow0=s0",
}

GRADES = {
    # look 1 ivory: warm lift, light contrast, slightly reduced saturation, whites warmed toward the ground
    "g1": dict(con=1.04, lift=5, gain=(1.03, 1.01, 0.965), sat=0.94),
    # look 2 acid: crisp, lifted shadows, more saturation, cool neutral
    "g2": dict(con=1.08, lift=3, gain=(0.985, 1.0, 1.02), sat=1.12),
    # look 3 coral: deeper contrast, warmer, slight red lift in the mids
    "g3": dict(con=1.07, lift=0, gain=(1.05, 0.995, 0.95), sat=1.10),
    # look 4 night: darker, higher contrast, slightly desaturated, cool shadows
    "g4": dict(con=1.12, lift=-8, gain=(0.97, 1.0, 1.04), sat=0.86),
    # look 5 espresso: slightly muted, warmer whites toward the espresso ground
    "g5": dict(con=1.05, lift=2, gain=(1.04, 1.0, 0.96), sat=0.90),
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
    # look 1 ivory (SolidNature)
    "l1-hero":  ("p9.jpg", 5712, 3213, 0, 1000, (1440, 810), "g1", 78),
    "l1-entry": ("p5.jpg", 4284, 4284, 0, 900, (1100, 1100), "g1", 82),
    "l1-flake": ("p6.jpg", 960, 720, 160, 0, (960, 720), "g1", 82),
    # look 2 acid (Impero)
    "l2-hero":  ("p9.jpg", 5712, 3213, 0, 1000, (1440, 810), "g2", 78),
    "l2-swirl": ("p2.jpg", 720, 960, 0, 200, (600, 800), "g2", 82),
    "l2-porch": ("p4.jpg", 720, 960, 0, 200, (640, 854), "g2", 82),
    # look 3 coral (Pentagram)
    "l3-entry": ("p5.jpg", 4284, 4284, 0, 800, (1000, 1000), "g3", 82),
    "l3-flake": ("p6.jpg", 960, 720, 160, 0, (960, 720), "g3", 82),
    "l3-swirl": ("p2.jpg", 720, 960, 0, 200, (480, 640), "g3", 82),
    "l3-red":   ("p9.jpg", 4284, 4284, 700, 0, (900, 900), "g3", 80),
    # look 4 night (teenage engineering)
    "l4-hero":  ("p9.jpg", 5712, 3213, 0, 1000, (1440, 810), "g4", 78),
    "l4-entry": ("p5.jpg", 4284, 4284, 0, 900, (1100, 1100), "g4", 82),
    "l4-swirl": ("p2.jpg", 720, 960, 0, 200, (480, 640), "g4", 82),
    # look 5 espresso (COLLINS)
    "l5-hero":  ("p9.jpg", 5712, 3213, 0, 1000, (1440, 810), "g5", 78),
    "l5-entry": ("p5.jpg", 4284, 4284, 0, 900, (1000, 1000), "g5", 82),
    "l5-swirl": ("p2.jpg", 720, 960, 0, 200, (480, 640), "g5", 82),
    "l5-flake": ("p6.jpg", 960, 720, 160, 0, (960, 720), "g5", 82),
}


def download():
    for fn, url in PHOTOS.items():
        p = os.path.join(RAW, fn)
        if os.path.exists(p) and os.path.getsize(p) > 100000 and open(p, "rb").read(2) == b"\xff\xd8":
            log("cached " + fn)
            continue
        err = None
        for ua in (CHROME_UA, "Mozilla/5.0"):
            try:
                req = urllib.request.Request(url, headers={"User-Agent": ua, "Referer": "https://www.google.com/maps/"})
                data = urllib.request.urlopen(req, timeout=120).read()
                if len(data) < 50000 or data[:2] != b"\xff\xd8":
                    raise RuntimeError("unexpected body %d bytes" % len(data))
                open(p, "wb").write(data)
                log("GET %s %d bytes via %s" % (fn, len(data), ua[:24]))
                err = None
                break
            except Exception as e:
                err = e
                log("fail %s %s -> %r" % (fn, ua[:24], e))
        if err is not None:
            raise SystemExit("download failed for " + fn)


try:
    if os.path.exists(LOG):
        os.remove(LOG)
    log("Pillow " + Image.__version__)
    download()
    for name, (src, cw, ch, x, y, size, look, q) in JOBS.items():
        im = Image.open(os.path.join(RAW, src))
        w, h = im.size
        if cw > w or ch > h or x + cw > w or y + ch > h:
            raise SystemExit("bad crop for %s: source is %dx%d" % (name, w, h))
        crop = grade(im.crop((x, y, x + cw, y + ch)), look).resize(size, Image.LANCZOS)
        out = os.path.join(OUT, name + ".jpg")
        crop.save(out, quality=q, optimize=True, progressive=True)
        log("OK %s %dx%d %d bytes" % (name, size[0], size[1], os.path.getsize(out)))
    log("ALL DONE")
except SystemExit:
    raise
except Exception:
    log(traceback.format_exc())
    sys.exit(1)
