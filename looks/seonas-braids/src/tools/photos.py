"""Download the Seona's African Braids listing photos and cut the crops for each look.

Run from the repo root. Pulls the original photos from the Google listing (s numbers follow
facts.md), cuts each crop, applies one grade per look and writes
looks/seonas-braids/assets/img/l{look}-{name}.jpg. It also removes any old jpg in that folder that is
no longer in JOBS. Needs Pillow.

Every photo is used in one look only:
  look 1: s00 smiling client, black boho braids (hero, portrait crop)
  look 2: s01 long blonde box braids from behind (hero, 4:3 landscape crop)
  look 3: s02 honey-blonde boho braids with curls, side profile (hero, portrait crop)
  look 4: s03 black curly boho braids held up (hero, portrait crop)
  look 5: s04 beaded box braid ends on grass (hero edge photo), s05 long black braids from behind
The other listing photos (a second copy of three photos, a cornrows photo with a music sticker and text on
it, a copper braids photo with a red text caption on it, and a filtered blue-outfit photo) are not used.
"""
import os, sys, urllib.request
from PIL import Image, ImageEnhance

Image.MAX_IMAGE_PIXELS = None
RAW = "/tmp/seonas-raw"
OUT = "looks/seonas-braids/assets/img"
os.makedirs(RAW, exist_ok=True)
os.makedirs(OUT, exist_ok=True)
CHROME_UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36"

# Seona's African Braids photos on the Google listing, at original size (=s0).
PHOTOS = {
    "s00.jpg": "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb41jQmCukldhrbqrJsfd8BxUSbhSUFygmpyD-YaCsuHI3lkxsHQOnbOGFbddP4-yVs0z3NN0NMvaa7kyc_5LI3HFs_jpHnO3DzCQi9bJbdXk0SkUnJfAXwvnVi1j-6oH1ujRERBqNpnlWw=s0",
    "s01.jpg": "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb7FGL--eguj2DKQygN0y0qO87p4ihOBzc0hVmYQKamKRHj9oZ6AxokpCUzUF5BbDX8bbxVetSzgNTrbcCdzR6aPwgOPeWs8OwWVb9VkdtW5MEyqwwpTPfrVO0l3_lB92ZzItDnKv9eGXw3Q=s0",
    "s02.jpg": "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb7UefHZ6qUUtigoMseqQzFGtWF--zjGXJOGRXyNNNbvNPef51iZMYtVMjbeuXDFdTIDL3JyQI77-G3n7s-e1zKUd-fCvOYDW1bZ_dOe6upERLcLNmExOzkolzk-HeBTGzbLF7lJGRBY4Zf4=s0",
    "s03.jpg": "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb4km0Km6qhxxP1nL8wUiY_n8WY5vo-wyfLQYqlgvxaxp2zVhMCPNc5wh3lvwZIyzjeec56bNj1AbeWuSmDWE6YzOctcR4Snee40hKWvK_8HAwfWKEBglZHSmDzk5GxxHTCL0KBL5l1vINum=s0",
    "s04.jpg": "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb732a8CQ8fS2usap5buqFA7-r-1fDV-aKCeNkQMB-gIrRl21u6NwHCzvbYlM-Zz71YnoCBl5NIGl4ZvANx9kCL7qjp_ULA4qls3BXTD_H3pe_AkNGwMd8URdqi8bnUMdadhFTJC6MXvtfao=s0",
    "s05.jpg": "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb6BxlD4IIpgMomPFjReEy7IzJn6RW61Y0GN-kvm358am57kGt006l01RvlcqKh97y89Tnfuh5AN_tF-5GidqySOHnyjv7s65iLrsvk71BIgVz4VKyHRmlEE2HVpGwf3XMobtI5sUNxlPfE=s0",
}

GRADES = {
    # look 1 royal blue: warm, firm contrast, quiet colour
    "g1": dict(con=1.06, lift=0, gain=(1.02, 1.0, 0.96), sat=1.0),
    # look 2 blush: bright, clean, a touch more colour
    "g2": dict(con=1.04, lift=4, gain=(1.0, 1.0, 1.01), sat=1.02),
    # look 3 espresso and gold: deeper contrast, warmer light, quiet colour
    "g3": dict(con=1.09, lift=-5, gain=(1.04, 1.0, 0.95), sat=0.98),
    # look 4 white and jade: clean and true, light touch
    "g4": dict(con=1.04, lift=3, gain=(1.0, 1.0, 1.0), sat=1.0),
    # look 5 lilac: warm, a little more colour
    "g5": dict(con=1.06, lift=0, gain=(1.02, 1.0, 0.98), sat=1.05),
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
    # look 1 royal blue, type-led: tall frame beside the headline
    "l1-braids": ("s00.jpg", 1080, 1440, 0, 120, (720, 960), "g1", 82),
    # look 2 blush, photo-led: one big 4:3 close crop of finished box braids under the headline
    "l2-braids": ("s01.jpg", 1242, 932, 0, 120, (1000, 750), "g2", 82),
    # look 3 espresso, dark: tall portrait frame filling its column in the hero
    "l3-braids": ("s02.jpg", 1242, 1656, 0, 100, (720, 960), "g3", 82),
    # look 4 white, light: tall frame in the hero, black curls on a white wall
    "l4-braids": ("s03.jpg", 4284, 5712, 0, 0, (720, 960), "g4", 82),
    # look 5 lilac, one strong idea: wide edge photo of the beaded ends, and the long black braids in the dark band
    "l5-beads": ("s04.jpg", 736, 442, 0, 140, (736, 442), "g5", 84),
    "l5-braids": ("s05.jpg", 1060, 1413, 100, 180, (720, 960), "g5", 82),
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
