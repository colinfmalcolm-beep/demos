"""Build the five AM Building Solutions looks: download listing photos, crop, copy fonts, write HTML.

Run from the repo root: python3 looks/am-building/src/build.py
Photos are the owner's Google listing photos (Google Maps, 30 Dec 2026), downloaded at original size (=s0).
Each photo is used once across the five looks. No upscaling: every output is smaller than its crop.
"""
import os, sys, urllib.request
from PIL import Image, ImageEnhance

Image.MAX_IMAGE_PIXELS = None
RAW = "/tmp/am-building-raw"
SRC = "looks/am-building"
OUT = SRC + "/assets/img"
FONTS = SRC + "/assets/fonts"
UA = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0 Safari/537.36", "Referer": "https://www.google.com/maps/"}

PHOTOS = {
    "p03": "https://lh3.googleusercontent.com/grass-cs/AL4_8Wh-L5MrvC-zMKJGdcllvVsYBQeY9Q3FefyxHst9BRlNU8EA81GcE7qPSluctXrwFm-S1v7ITqzUt5Zac7ccRGqv3QJVLZ0xq1OB5nrfLmJpVinRFNFfD54WVC8zOP3W2zvVEAGO3s-B06s",
    "p05": "https://lh3.googleusercontent.com/grass-cs/AL4_8WjKVhzS3B9EZvhB_FdB929TVXdLtUJ7Cb1rXTFkqqJ6GZ0TJVXzrRtBfOS28E64jJr43odiQYi4GqjpUXiU1MMMydxaK_db55YW6zcOWLOXsFzhElh3iOvE_VpVwO3HWr4-zE_LjquibTg5",
    "p06": "https://lh3.googleusercontent.com/grass-cs/AL4_8Wg7kuif87stZD8A5ug0bRgyF1sA62yqs9caJNc7fd8VJRX_JloUuC6DeuWzjbllIR4PPWEcTL1Q5Yi_v62MBXAeK-l_NEt9KT0Vdbrq4OXBEWtDOG5iozTfRZgnJa92BsPKP_rAwQwuSfu7",
    "p08": "https://lh3.googleusercontent.com/grass-cs/AL4_8Wg_tK0gHHV53m7x-8-kmw23plGic-9Q4F9mNSobqxH-xxWmwSyebo_p46VqlFaI3fAzpDt6uBYxS8dpLDusGfycR9G5OwEgnEQ-yTHfw1cfKk2SYbxf3LoR8Dm748MXJhsoRsyzcWgoO7Ti",
    "p10": "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb5hPugtWp-A5k8J7sNU82ZUDwjP9foznjVZnrHyWJ5zuGHcLDjPHOwzYvc-He9HJ7_LZg8NyKiI1TdQu6mdLgFNU-GOtL5HgRKgFBNcX8WuWPbNSlVViw8-EfPaU2AADJb0uUUKBpbqPuUa",
    "p11": "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb46Y4OGv0u-Za0hfpb8nCSwDshKCWJZbDqwwzMiDgY4IQUupYlTnQNW5-xjMvRNM3kpz-6iyIPVWPUfsBHnTfnP3T4IDgca0FqsA4EJsShE_eU3ZwcyCHPqRLhitirsWuv-qlNVfMDsXokm",
    "p12": "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb7J78HbFBDya3oqC0DpCVRJMlQ0llIsG39DDioVz2Mx_mcbiDl1DX_0EYKARuR-7kShn1O0n08HdznQfR3fNht_baHEESQOTId7qmr7scqpy0kFhfOeB_JYqUXT8dN0rRxOF2WHJ9VEn3A",
    "p14": "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb7_zA3VAXj8hajtGNsf9lVxi6-Qh7oHbE_tliIn4bJPeOXQS7rwZLNZICY_ePPy8q6bb-NzR5XUrwbWP1i9jPA1CgKfw9ytLWIR5N7Kqot25y8U--cdEVSWcxWrN2h0qLSp9l_JOTIJZu3G",
    "p17": "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb7u0r-hO5DW_mswI0pH6FB90rYS-SUNQ2SBOQ7W_x8OXw68A6ILVOufwdcDW18Kt1AEo6tyV-5Ezdkv_DitNwFFPjpYgUBK_cRYEkHpdqNXc9MEwk-J6r-Oia4BOqVq-H-o-wzMLhEPVElR",
}

# name: (source, crop w, crop h, out w, out h, anchor x, anchor y, contrast, lift, sat, quality)
JOBS = {
    "l1-kitchen": ("p12", 5176, 3235, 1400, 875, 0.5, 0.45, 1.03, 3, 1.03, 80),
    "l1-vanity": ("p03", 1080, 1080, 540, 540, 0.5, 0.5, 1.03, 3, 1.03, 80),
    "l2-hero": ("p10", 5471, 3419, 1800, 1125, 0.5, 0.5, 1.04, 2, 1.04, 80),
    "l3-a": ("p08", 2918, 3647, 760, 950, 0.5, 0.5, 1.04, 2, 1.02, 80),
    "l3-b": ("p14", 4249, 5311, 760, 950, 0.5, 0.5, 1.03, 3, 1.02, 80),
    "l4-a": ("p06", 2268, 3024, 480, 640, 0.5, 0.5, 1.02, 4, 1.0, 80),
    "l4-b": ("p17", 682, 682, 400, 400, 0.5, 0.5, 1.03, 3, 1.0, 80),
    "l4-c": ("p05", 3000, 4000, 480, 640, 0.5, 0.5, 1.03, 4, 1.0, 80),
    "l5-front": ("p11", 3024, 1890, 1600, 1000, 0.5, 0.45, 1.04, 2, 1.03, 80),
}

FONT_FILES = [
    "looks/artisan-tile/assets/fonts/hanken-grotesk-300-normal.woff2",
    "looks/artisan-tile/assets/fonts/hanken-grotesk-400-normal.woff2",
    "looks/artisan-tile/assets/fonts/hanken-grotesk-600-normal.woff2",
    "looks/artisan-tile/assets/fonts/hanken-grotesk-700-normal.woff2",
    "looks/artisan-tile/assets/fonts/ibm-plex-mono-500-normal.woff2",
    "looks/artisan-tile/assets/fonts/bricolage-grotesque-700-normal.woff2",
    "looks/artisan-tile/assets/fonts/bricolage-grotesque-800-normal.woff2",
    "looks/artisan-tile/assets/fonts/work-sans-400-normal.woff2",
    "looks/artisan-tile/assets/fonts/work-sans-600-normal.woff2",
    "looks/brumar-flooring/assets/fonts/archivo-black-400-normal.woff2",
    "looks/brumar-flooring/assets/fonts/karla-400-normal.woff2",
    "looks/brumar-flooring/assets/fonts/karla-700-normal.woff2",
    "looks/brumar-flooring/assets/fonts/big-shoulders-display-700-normal.woff2",
    "looks/brumar-flooring/assets/fonts/big-shoulders-display-800-normal.woff2",
    "looks/brumar-flooring/assets/fonts/anton-400-normal.woff2",
]


def assets():
    os.makedirs(RAW, exist_ok=True); os.makedirs(OUT, exist_ok=True); os.makedirs(FONTS, exist_ok=True)
    for k, u in PHOTOS.items():
        p = os.path.join(RAW, k + ".jpg")
        if os.path.exists(p) and os.path.getsize(p) > 20000:
            continue
        data = None
        for suf in ("=s0", "=s1600"):
            try:
                data = urllib.request.urlopen(urllib.request.Request(u + suf, headers=UA), timeout=90).read()
                if len(data) > 20000:
                    break
            except Exception as e:
                data = None
        if not data or len(data) < 20000:
            sys.exit("download failed: " + k)
        open(p, "wb").write(data)
    for name, (src, cw, ch, ow, oh, ax, ay, con, lift, sat, q) in JOBS.items():
        im = Image.open(os.path.join(RAW, src + ".jpg")).convert("RGB")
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
        im.save(os.path.join(OUT, name + ".jpg"), quality=q, optimize=True, progressive=True)
        print("IMG", name, "%dx%d" % (ow, oh), os.path.getsize(os.path.join(OUT, name + ".jpg")))
    for f in FONT_FILES:
        dst = os.path.join(FONTS, os.path.basename(f).replace("-normal", ""))
        open(dst, "wb").write(open(f, "rb").read())
    print("fonts", len(os.listdir(FONTS)))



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


def pages():
    import looks
    for i, fn in enumerate([looks.look1, looks.look2, looks.look3, looks.look4, looks.look5], 1):
        h = fn()
        h = clean(h)
        assert all(ord(c) < 128 for c in h), "non-ascii in look %d" % i
        p = os.path.join(SRC, "look-%d.html" % i)
        open(p, "w", encoding="ascii", newline="\n").write(h)
        print("HTML", p, len(h))


if __name__ == "__main__":
    assets()
    pages()
