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
    "tortuga-landscaping": {
        "photos": {
            "p00": "https://lh3.googleusercontent.com/grass-cs/AL4_8WjwFs39nLnyN1z27UttyafXzTO27NpLsXiLJRiSuczPKYVSx6nDSPXJQTVY86AGlGB-eoFcAY5qymAlbF9ZE3e6hWfpZr7h0dtlfDkPdjxybMgFmMHNqevJZm0fsppjld3_hCB0k4v9NFI",
            "p01": "https://lh3.googleusercontent.com/grass-cs/AL4_8WhMVXgWwQop9c0-I1-r7P0C50GnKXLYkpxi1s6qih2iqe2Ij-To_Dr6HtfX2k8u4DFREVDdKD-UjUJUZUA-Ir9636HfRZix6O5bXbb9Oe9nWCxLzgc5qaOzkQPX9_DANT16WOiScAiW_uHk",
            "p02": "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb5-cN4Fn2mrDd-Hq9wy4CX0YoL06HDRd7uG9paksDnMjpKSa8Sp2zw_DcUGrbJbPaoO975kdwBJpbfXE7TDUyLoFa6KCNIAZVu9ku1pWxOKKM64R_PnY9eeNBJECZb4w2CPbQjxbN5_gLg",
            "p03": "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb7oyrEYANwrnBA8E5ITwLPk7MjzmZ31ZHSOULOYDXNw41bCwM4FauOVijwo5Z9POrzI44fBg2bzNpLHAjKTtnXzttJsshcyYnAaDJJSkcDon5IGTV2eXT01nk-6aigpnepRFHf5_f-0vPUD",
            "p04": "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb4KqNL--qU9H2NvTpF7jC2DB0Eg9KtRxci7gXlbeBhwqKLxxVE7xZrkdWkpbryhcvTLJlMpVhhL-WEZxw_0vs5z4OykFJxZgM4eqBtCo03d0Ug6TBl2liaJLRhMM2VoEYcVPaNz46LXtNE",
            "p06": "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb4iNqwCmYUrmGJXUzFfvOPCSnoKW3n0KHg5NljFCtvJUDMdAYKreJGeb6TFTeaqFtwEVcNy37AhUomYgVsncIMXsleFonWU9vgJpmFb7Ah63KtQjZU3ckcA2wIEzchJh1yV9hsk64z0XNmg",
        },
        # name: (source, crop w, crop h, out w, out h, anchor x, anchor y, contrast, lift, sat, quality)
        "jobs": {
            "t1-mower": ("p01", 3024, 2268, 760, 570, 0.5, 0.42, 1.04, 2, 1.04, 80),
            "t5-logo": ("p06", 8333, 8333, 560, 560, 0.5, 0.5, 1.0, 0, 1.0, 82),
            "t2-lawn": ("p04", 2419, 3024, 720, 900, 0.5, 0.5, 1.04, 2, 1.05, 80),
            "t4-snow": ("p02", 1706, 960, 1600, 900, 0.5, 0.0, 1.05, 3, 1.02, 80),
        },
    },
}

FONTS = ["archivo-400", "archivo-500", "archivo-700", "ibm-plex-mono-400", "ibm-plex-mono-500", "figtree-400", "figtree-600",
         "bodoni-moda-600", "bodoni-moda-700", "libre-franklin-400", "libre-franklin-600", "bricolage-grotesque-700",
         "bricolage-grotesque-800", "work-sans-400", "work-sans-600", "unbounded-600", "unbounded-700", "anton-400"]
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
