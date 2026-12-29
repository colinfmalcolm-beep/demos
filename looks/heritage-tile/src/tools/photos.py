# Heritage Tile look photos: fetch the business's own Google listing originals,
# crop 20 to 30 percent, apply ONE grade per look, never upscale.
import os, glob, urllib.request
from PIL import Image, ImageEnhance

RAW = "/tmp/ht-raw"
OUT = "looks/heritage-tile/assets/img"
os.makedirs(RAW, exist_ok=True)
os.makedirs(OUT, exist_ok=True)

# Originals from the Heritage Tile Google listing (place_id ChIJVwKaXjWbLIgRpp7H3BH9xms), fetched at full size.
# p1: blue glazed tile shower with a white bench and a niche (3024x4032).
# p4: a tiler laying a blue waterproofing membrane on front steps (720x1280).
# The other listing photos show open plumbing cut-outs or hanging wires, so they are not used. See facts.md.
ORIG = {
 "p1": "https://lh3.googleusercontent.com/grass-cs/AL4_8WgC7ypr4fz3FSQT55cD1NB9I2YUiq8tnsQiHxba-BkEQziK5W7OA7EYUa0RBvIpHBioUyl2pLr-B1b3fzWlZoglUy_Tgt3e9GwtIt631q-jF0rP3q7Ga-MtQQu3TsnuexT1g0gq7gPbfK1n=s0",
 "p4": "https://lh3.googleusercontent.com/grass-cs/AL4_8Wj4RUwdPdmMNv0riH708dq9jBkC5ZC7HkDe96RTESiC0lOAaBYkAl7AchO88WcvNJFCt_rUqQZUPWvXtoEHs4iPowu0Tpok8_7aqriDSC4jB018H4RBKaAbKgfaws4JJywV8pQ=s0",
}
for fn, url in ORIG.items():
    p = os.path.join(RAW, fn + ".jpg")
    if not os.path.exists(p):
        data = urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"}), timeout=90).read()
        open(p, "wb").write(data)
        print("fetched", fn, len(data))

# ONE grade per look, the same function on every photo of that page.
def g1(im):  # pale stone: quiet, warm toward the #E9E8E2 ground, low exposure, gentle contrast
    im = im.convert("RGB")
    im = Image.blend(im, Image.new("RGB", im.size, (233, 232, 226)), 0.06)
    im = ImageEnhance.Color(im).enhance(0.92)
    im = ImageEnhance.Brightness(im).enhance(0.95)
    return ImageEnhance.Contrast(im).enhance(1.07)
def g2(im):  # orange: vivid, warm toward paper #FFF6EA, strong contrast
    im = im.convert("RGB")
    im = Image.blend(im, Image.new("RGB", im.size, (255, 240, 220)), 0.045)
    im = ImageEnhance.Color(im).enhance(1.12)
    return ImageEnhance.Contrast(im).enhance(1.09)
def g3(im):  # black and red: rich, slightly cool, deeper shadows
    im = im.convert("RGB")
    im = Image.blend(im, Image.new("RGB", im.size, (226, 229, 234)), 0.035)
    im = ImageEnhance.Brightness(im).enhance(0.97)
    im = ImageEnhance.Color(im).enhance(1.06)
    return ImageEnhance.Contrast(im).enhance(1.11)
def g4(im):  # white measure: clean neutral, bright, crisp
    im = im.convert("RGB")
    im = Image.blend(im, Image.new("RGB", im.size, (255, 255, 255)), 0.035)
    im = ImageEnhance.Brightness(im).enhance(1.03)
    return ImageEnhance.Contrast(im).enhance(1.06)
def g5(im):  # blue and brass: deeper, lower exposure, warm toward #104F89, so glare and clutter sit down
    im = im.convert("RGB")
    im = Image.blend(im, Image.new("RGB", im.size, (16, 79, 137)), 0.08)
    im = ImageEnhance.Color(im).enhance(1.02)
    im = ImageEnhance.Contrast(im).enhance(1.10)
    return ImageEnhance.Brightness(im).enhance(0.89)

def make(src, name, box, out_w, grade, q=82):
    im = Image.open(os.path.join(RAW, src + ".jpg"))
    W, H = im.size
    x0, y0, x1, y1 = box
    c = im.crop((round(W * x0), round(H * y0), round(W * x1), round(H * y1)))
    kept = c.width * c.height / (W * H)
    if kept < 0.70 or kept > 0.80:
        raise SystemExit(f"{name}: crop keeps {kept:.2%} of the frame, must be 70 to 80 percent")
    if c.width < out_w:
        raise SystemExit(f"{name}: out_w {out_w} larger than crop width {c.width} (would upscale)")
    if c.width != out_w:
        c = c.resize((out_w, round(c.height * out_w / c.width)), Image.LANCZOS)
    c = grade(c)
    p = os.path.join(OUT, name)
    c.save(p, "JPEG", quality=q, optimize=True, progressive=True)
    print(f"{name}: src {src} crop {c.width}x{c.height} kept {kept:.0%} {os.path.getsize(p)//1024} KB")

# Every output width is <= the cropped source width, so nothing is upscaled.
PHOTOS = [
 # Look 1 (pale stone): wide square-ish material block of the blue shower, tiler tighter on the work
 ("l1-a.jpg", "p1", (0.0, 0.10, 1.0, 0.88), 1450, g1),
 ("l1-b.jpg", "p4", (0.0, 0.25, 0.94, 1.0), 640, g1),
 # Look 2 (orange): wide blue shower band, small tiler
 ("l2-a.jpg", "p1", (0.02, 0.10, 0.98, 0.86), 1500, g2),
 ("l2-b.jpg", "p4", (0.05, 0.06, 0.95, 0.93), 640, g2),
 # Look 3 (black and red): tall blue shower, small tiler
 ("l3-a.jpg", "p1", (0.06, 0.06, 0.94, 0.94), 1400, g3),
 ("l3-b.jpg", "p4", (0.06, 0.06, 0.94, 0.94), 610, g3),
 # Look 4 (white measure): tall blue shower shown small, tiler
 ("l4-a.jpg", "p1", (0.05, 0.06, 0.95, 0.94), 1400, g4),
 ("l4-b.jpg", "p4", (0.05, 0.05, 0.95, 0.93), 630, g4),
 # Look 5 (blue and brass): tall blue shower, tiler tighter on the work
 ("l5-a.jpg", "p1", (0.05, 0.05, 0.95, 0.93), 1480, g5),
 ("l5-b.jpg", "p4", (0.0, 0.25, 0.94, 1.0), 640, g5),
]
keep = {name for name, *_ in PHOTOS}
for old in glob.glob(os.path.join(OUT, "*.jpg")):
    if os.path.basename(old) not in keep:
        os.remove(old)
        print("removed stale", os.path.basename(old))
for name, src, box, out_w, grade in PHOTOS:
    make(src, name, box, out_w, grade)
