"""Build looks for two overnight leads: J&J Painting (Waterloo) and Royal City Plumbing and Gas Works (Guelph).

Run from the repo root: python3 looks/<slug>/src/build.py  (or python3 <this file> for both)
Photos are the owner's Google listing photos (30 Dec 2026), downloaded at original size (=s0).
Every photo is used once in its set. No upscaling: every output is smaller than its crop.
"""
import os, sys, glob, shutil, urllib.request
from PIL import Image, ImageEnhance

Image.MAX_IMAGE_PIXELS = None
UA = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0 Safari/537.36", "Referer": "https://www.google.com/maps/"}

LEADS = {
    "jj-painting": {
        "photos": {
            "p02": "https://lh3.googleusercontent.com/grass-cs/AL4_8Wh3RmYMYRjlyey0jUDygpHQ3d2bQWjk5Q5aqkUtS-TvKtaJMXSQRj7Fdo1uhirYBzjFikNtQz3_1qWv-qTSHjY8_MUvOWqx29vlvFel636w5Kaliqc-UVqcwBSNkZh-tumctF5_",
            "p05": "https://lh3.googleusercontent.com/grass-cs/AL4_8WgrNgsjV6yAsCkDVQoHZG_tT12OpEdTGXTAixzan4h-u6nmBBrtULejnpWTzGoxyBzNl3IJ0K7XsxmXoZbsljbFydncoPxbCsz_XqDJthsKodTTGKmMIugTtw8vap2lv4cfcb33cw",
            "p08": "https://lh3.googleusercontent.com/grass-cs/AL4_8Wi-HxW2W9lk56s9wqtKQjoJCz8e0P_Trvx7-zpA9J3rwVMqP7gyokdq4ZrqDmsYP6BpK0FD2jByNMn7WraRJ7FXC821jpEMV4d98fE-1ra2hzCGtfPV8wXezQGdR4QOiWSxBsRn",
            "p13": "https://lh3.googleusercontent.com/grass-cs/AL4_8Whs5JBdcz3QHHkSAhzB90JKT333PMjy55g-LGvtNFFDqCs39jCaeUuNP5bMr1IMRDwhKwImOdDqIinpMLIRtj3oX5vLeS81zLFo4wo-1dU9BDpGEn5NJACiVYv9_h36L7F1auAKWw",
            "p21": "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb6WhAy2Z3BTm4niU6jUc9-7yiSh8_wgt220lvXDy6ezfWSjDRUYPJJ4ahpPBCg7ErHNJCdu_yx0Y9e7oLwsKkrPbakfV_HAlKDxHyQtXQWp-jdg6gHn5lJWbsOfOjVRlUSLsk_-S6rbGr54",
            "p22": "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb69tzQhJaFPmB1lW0gHckBCRkhPDR7oThp3hYf3N5kWKiiK3kJd6YjrBU5TsN6LM8BYudCCIACbk2P4wflXQLepwabLPaHnrZ6SKBFY2aG7qoPbzER_IRfLQ4XHInqLJ7BEVf8ecA",
        },
        # name: (source, crop w, crop h, out w, out h, anchor x, anchor y, contrast, lift, sat, quality)
        "jobs": {
            "j1-blue": ("p02", 3024, 2268, 760, 570, 0.5, 0.40, 1.03, 3, 1.03, 80),
            "j1-pass": ("p22", 1080, 1080, 540, 540, 0.5, 0.5, 1.03, 3, 1.02, 80),
            "j2-room": ("p08", 4032, 2268, 1600, 900, 0.42, 0.5, 1.03, 3, 1.03, 80),
            "j3-mural": ("p21", 2419, 3024, 720, 900, 0.5, 0.5, 1.03, 3, 1.02, 80),
            "j4-kitchen": ("p05", 3024, 2268, 1400, 1050, 0.5, 0.45, 1.03, 3, 1.02, 80),
        },
    },
    "royal-city-plumbing": {
        "photos": {
            "p00": "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb4AgF7YZP00i-ybgz8lwah_BI7SywZATomf-uhXD7Df2nj4vQRSiUZZHwRsUoP08gpiTJmPRQ_Oq2gI57YcdPCzZIT3XdHNmD89xKtc5f-E6vZDe1IDHmpZIBWg1ZRFXaVZDQTM9w",
            "p01": "https://lh3.googleusercontent.com/grass-cs/AL4_8WhgG-hIghvFyTTLveKEyTBBuvVfg7dzIw7blvfpA9Bl2W4YmK3KjuMUba1k_FNWTgFIkJ64B86Y9rNI8UaSt0N-3b41neozS93qadIUV-BuMyTsc0fZ1cxeYrp3-EjeMG1xNuAWGY6QJH0q",
            "p03": "https://lh3.googleusercontent.com/grass-cs/AL4_8WgqZ-fdy_Tp6Wt0iOMEvzcdE3BgvmgJiTPpsOLLoNMrgVlFTlWB0mku4r0rKa0tO8V4Hu-2qLOB1nEhtDxhv1DzRJN53D5UD7Gy3QglXEQyQS-1cdCX1z_CT3rYps3smHFDHDEYnA",
        },
        "jobs": {
            "r1-work": ("p01", 3024, 2268, 760, 570, 0.5, 0.45, 1.03, 3, 1.02, 80),
            "r1-van": ("p03", 2048, 1536, 720, 540, 0.5, 0.5, 1.03, 3, 1.02, 80),
            "r2-van": ("p00", 2048, 1152, 1400, 788, 0.5, 0.5, 1.03, 3, 1.02, 80),
            "r2-van-m": ("p00", 759, 1210, 759, 1210, 0.96, 1.0, 1.03, 3, 1.02, 80),
        },
    },
}

FONTS = ["archivo-400", "archivo-500", "archivo-700", "ibm-plex-mono-400", "ibm-plex-mono-500", "figtree-400", "figtree-600",
         "bodoni-moda-600", "bodoni-moda-700", "libre-franklin-400", "libre-franklin-600", "bricolage-grotesque-700",
         "bricolage-grotesque-800", "work-sans-400", "work-sans-600", "unbounded-600", "unbounded-700"]
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))  # repo root when run as looks/<slug>/src/build.py


def assets(slug, raw_dir):
    cfg = LEADS[slug]
    out = os.path.join("looks", slug, "assets", "img"); fonts = os.path.join("looks", slug, "assets", "fonts")
    os.makedirs(raw_dir, exist_ok=True); os.makedirs(out, exist_ok=True); os.makedirs(fonts, exist_ok=True)
    for k, u in cfg["photos"].items():
        p = os.path.join(raw_dir, k + ".jpg")
        if os.path.exists(p) and os.path.getsize(p) > 20000:
            continue
        data = None
        for suf in ("=s0", "=s1600"):
            try:
                data = urllib.request.urlopen(urllib.request.Request(u + suf, headers=UA), timeout=90).read()
                if len(data) > 20000:
                    break
            except Exception:
                data = None
        if not data or len(data) < 20000:
            sys.exit("download failed: " + k)
        open(p, "wb").write(data)
    for name, (src, cw, ch, ow, oh, ax, ay, con, lift, sat, q) in cfg["jobs"].items():
        im = Image.open(os.path.join(raw_dir, src + ".jpg")).convert("RGB")
        w, h = im.size
        assert cw <= w and ch <= h, (name, w, h)
        x = int((w - cw) * ax); y = int((h - ch) * ay)
        im = im.crop((x, y, x + cw, y + ch))
        chans = []
        for c in im.split():
            lut = [max(0, min(255, int(round((v - 128) * con + 128 + lift)))) for v in range(256)]
            chans.append(c.point(lut))
        im = Image.merge("RGB", chans)
        if sat != 1.0:
            im = ImageEnhance.Color(im).enhance(sat)
        im = im.resize((ow, oh), Image.LANCZOS)
        im.save(os.path.join(out, name + ".jpg"), quality=q, optimize=True, progressive=True)
        print("IMG", slug, name, "%dx%d" % (ow, oh), os.path.getsize(os.path.join(out, name + ".jpg")))
    index = {}
    for f in glob.glob("looks/*/assets/fonts/*.woff2"):
        index.setdefault(os.path.basename(f), f)
    for f in FONTS:
        src = index.get(f + "-normal.woff2") or index.get(f + ".woff2")
        if not src:
            sys.exit("font missing: " + f)
        open(os.path.join(fonts, f + ".woff2"), "wb").write(open(src, "rb").read())
    print("fonts", slug, len(os.listdir(fonts)))


def clean(h):
    """Remove plain phone repeats and photo captions before the page is written."""
    import re
    h = re.sub(r'<p class="lbl">Phone</p>\s*<a class="(?:big|p) tel" href="tel:[^"]*">[^<]*</a>', '', h)
    def keep(m):
        t = m.group(0); c = re.search(r'class="([^"]*)"', t); c = c.group(1).split() if c else []
        x = re.sub(r'<[^>]+>', '', t).strip()
        return t if ('btn' in c or x.startswith('Call')) else ''
    h = re.sub(r'<a\b[^>]*href="tel:[^"]*"[^>]*>[^<]*</a>', keep, h)
    h = re.sub(r'<p class="[^"]*">Phone</p>\s*', '', h)
    h = re.sub(r'<figcaption[^>]*>.*?</figcaption>', '', h, flags=re.S)
    h = re.sub(r'<p class="cap"><b>.*?</p>', '', h, flags=re.S)
    return h


def pages(slug, looks):
    for i, fn in enumerate([looks.look1, looks.look2, looks.look3, looks.look4, looks.look5], 1):
        h = fn(slug)
        h = clean(h)
        assert all(ord(c) < 128 for c in h), "non-ascii in %s look %d" % (slug, i)
        p = os.path.join("looks", slug, "look-%d.html" % i)
        open(p, "w", encoding="ascii", newline="\n").write(h)
        print("HTML", p, len(h))


if __name__ == "__main__":
    import looks
    os.chdir(ROOT)
    for s in LEADS:
        assets(s, "/tmp/raw-" + s)
    for s in LEADS:
        pages(s, looks)
