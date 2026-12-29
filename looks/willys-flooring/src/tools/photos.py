"""Download Willy's Flooring listing photos and cut the crops for each look.

Run from the repo root. Pulls the original photos from the Google listing (the business's own
uploads; c numbers follow facts.md), cuts each crop (20 to 30 percent by area), applies one
grade per look and writes looks/willys-flooring/assets/img/l{look}-{name}.jpg. Needs Pillow.

Every photo is used in one look only:
  look 1: c05 kitchen, c08 black oak stair
  look 2: c00 herringbone and fireplace, c09 living room
  look 3: c03 stair and grey plank, c06 marble-look tile hall
  look 4: c04 bay window herringbone room
  look 5: c02 herringbone room, c01 hallway plank
"""
import os, sys, urllib.request
from PIL import Image, ImageEnhance

Image.MAX_IMAGE_PIXELS = None
RAW = "/tmp/willys-raw"
OUT = "looks/willys-flooring/assets/img"
os.makedirs(RAW, exist_ok=True)
os.makedirs(OUT, exist_ok=True)
CHROME_UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36"

# Willy's Flooring's own photos on its Google listing, at original size (=s0).
PHOTOS = {
    "c00.jpg": "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb7l2iGhKY285t1NYDZdxXW6psSvXMIH7s7w3L3ET_rzjuAvei_gEl0EQzyD94iXFngi5YJXD5nNy3flYNp0k6N3tyQ9bS4hz4BpiFDo251fHt-RsCrG0wf2ukbkkRSYg75cyIbP=s0",
    "c01.jpg": "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb7JY7hOxXkajhMkS82QO6yqSGvm63PTRfIPxJRNWhBuYvvJXPx5FMAzXJdU-vxRy9ix7Rz4s8CQ-_BZsO7OcRIswdijAa6s4cWD3TlG47JJDDYaUV-HyfyAolxWwNNJCwH--_sFjNESPew=s0",
    "c02.jpg": "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb4NK5D4uqpFsxISMowG5UnPHPqdo7XMo6zWfTrv6cGK4xzRLDeR1y_fQotInMPfIo8KO7ZpFLPXAXTw1UyjYQ-BRsXCVa_zb-d_JibnpSNRcfnmENGLZjkfZlxrx_oBkJdX1g64VO7lMbw=s0",
    "c03.jpg": "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb6L_uNhmTcw6ywFHsUsZUZO4p__YCuLXC18uT1iqlozlMzx1QxsnlBxfZveHlDRKkEwgNn8A5-M6Qoc5MHeEdS_GfCwMig7bDMCkPBAn5HpKVPE1La3Je0dApIzU4ZfaPgoiSnvyPWFmbhp=s0",
    "c04.jpg": "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb5v7qv8b0oO939oAdB_fUFedN1oJURpOwsJHFAFxJp7RLNsNtg0WlfSrH_dpwT1mXgDDVtTEHOzNCwZ3c5XDbHzUO6J2GTgJc1sv3vjUg4v1wcm5mQAQJo8l2lgXBgakZm0DHXcjGfcIX-T=s0",
    "c05.jpg": "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb730iPhz49o9ijAMXRzTNpJtYakAK7s2lb6ZROc-WUDPrC2vKdTbHyOiF3ilTbdEx_b42vRJJYyFyFOtdnmkOlJaFwFhNDyPxE5OfYjqYnFPsSmeGlhUvtBAfyLJbIZwPZSuj8tQ-isufGP=s0",
    "c06.jpg": "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb7imPSpf-hcWgCmRofUA6Nyu53b0iTz9V8vpwmrtXdUgTwwUa9UCfzyUY-sP3HX6OQhAH1vHOOKqbSV3-aabnS4NdQn4A6Xs5IKhhmSdHJT40Jxwu16Pg1W6P8AjmTFnQRM8BYWsOPZpLg=s0",
    "c08.jpg": "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb5f2FH_LqhRnejr2nTcPxAfrUquSAlLN3Gej7IPnJYlHYjokbqSCby0kp8vhvkKk4naYbrQm2P8FqBvekjIlmXUTN5NsFdDQyXH0mrEwWRTZun_WpQC_6CgUjg9TtwMx1Hupwib4d20gYk8=s0",
    "c09.jpg": "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb6EdKaAqh13Lf-2Lo64MKg1JusfQshNceTExqoKVZypcSji7Welk-qDwUESKAGnPUEhmZoxhm-dEkvyhEmTCyxAzP3RRZbr2qH0q5Lr-ZamqcPH-ASUpZv5H-_uM0X_pQRwRxp9bmqDF8CY=s0",
}

GRADES = {
    # look 1 umber: warm, rich, keeps whites clean against the brown ground
    "g1": dict(con=1.05, lift=2, gain=(1.03, 1.0, 0.96), sat=1.0),
    # look 2 birch: soft warm daylight, gentle contrast
    "g2": dict(con=1.03, lift=4, gain=(1.02, 1.0, 0.965), sat=0.98),
    # look 3 black: deeper contrast, cooler shadows, quiet colour
    "g3": dict(con=1.10, lift=-6, gain=(1.0, 0.995, 0.98), sat=0.9),
    # look 4 white: crisp and true, light touch
    "g4": dict(con=1.06, lift=3, gain=(1.0, 1.0, 1.0), sat=1.0),
    # look 5 powder blue: sunny and warm, a little more colour
    "g5": dict(con=1.06, lift=1, gain=(1.04, 0.995, 0.93), sat=1.08),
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
    # look 1 umber, type-led (Muuto)
    "l1-kitchen": ("c05.jpg", 2510, 3347, 245, 320, (720, 960), "g1", 82),
    "l1-stair": ("c08.jpg", 770, 770, 45, 45, (720, 720), "g1", 84),
    # look 2 birch, photo-led (Dinesen)
    "l2-hero": ("c00.jpg", 1868, 2802, 0, 900, (720, 1080), "g2", 80),
    "l2-living": ("c09.jpg", 2368, 3552, 316, 300, (720, 1080), "g2", 82),
    # look 3 black, dark (Order)
    "l3-stair": ("c03.jpg", 2510, 3347, 200, 300, (720, 960), "g3", 82),
    "l3-hall": ("c06.jpg", 2510, 3347, 420, 560, (720, 960), "g3", 82),
    # look 4 white, light (Ferm Living)
    "l4-room": ("c04.jpg", 2510, 3347, 245, 300, (720, 960), "g4", 82),
    # look 5 powder blue, one strong idea (Bakken & Baeck)
    "l5-room": ("c02.jpg", 2510, 3347, 245, 160, (720, 960), "g5", 82),
    "l5-hall": ("c01.jpg", 720, 960, 0, 320, (480, 640), "g5", 84),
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
    # keep the cut inside 20 to 30 percent of the source area
    keep = (cw * ch) / float(w * h)
    if not (0.70 <= keep <= 0.80):
        sys.exit("crop for %s keeps %.0f%% of the source" % (name, keep * 100))
    crop = grade(im.crop((x, y, x + cw, y + ch)), look).resize(size, Image.LANCZOS)
    out = os.path.join(OUT, name + ".jpg")
    crop.save(out, quality=q, optimize=True, progressive=True)
    print("OK", name, "%dx%d" % size, os.path.getsize(out), "bytes", "keep %.0f%%" % (keep * 100), flush=True)
