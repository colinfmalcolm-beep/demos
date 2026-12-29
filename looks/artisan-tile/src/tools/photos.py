# ArtisanTile look photos: fetch the business's own Google listing originals,
# crop 20 to 30 percent, apply ONE grade per look, never upscale.
import os, sys, urllib.request, hashlib
from PIL import Image, ImageEnhance

RAW = "/tmp/artisan-raw"
OUT = os.environ.get("OUT", "looks/artisan-tile/assets/img")
os.makedirs(RAW, exist_ok=True)
os.makedirs(OUT, exist_ok=True)

# Originals from the ArtisanTile Google listing (place_id ChIJGbF5olhnLIgRH6hO4GmPHr4), fetched at w2400.
ORIG = {
 "g01": "gps-cs-s/ALf8eb4z1Vs15mw9UquGjdGjSHe0dvIR9r7fytppchZ7L7ATkcFwnNC0alT3vf-cb_U38a2AUp5pr-qE6-VaSpc0cedt71rRIirRFLXlkMvxG6t-dNxTD_cVrcXbl0EjiqsniEdHGcE",
 "g02": "gps-cs-s/ALf8eb55buSIHYO3xcsCWtdzRKUdEPgfNf77Bgxhql6temPjWLZlFlXAS6HWe6GFFl1Gx5tiyH3qaPaem_Gt1GEI9snRSgRocqPi0m20bQpi6eoi2-Bu3bki3erHUgrPyQw5v840ib9Fb11sokJ9",
 "g03": "gps-cs-s/ALf8eb41s6V_c98tV8wjigA5rX4fWjMNRJ8QQwTzFUFB2IaqoCmiapDtzwryGHCCmt7gqpB-PYwrRYm1FCKJfuLv7zuvi8x-JyJPIwloIr9ww-Tgmqf0V0xqlnWtpb9KPjfCkYA47QD4F66hpyOn",
 "g04": "gps-cs-s/ALf8eb6q0PalS4xO6p84zeFaNtzcqFfwD6akyi0UKsAZdsE9EDgxiUrjcrvi_seTfyqV5jGScDZIezv1YoZVtT1Fb1Ma8c_Kbqptm6w9NEB4rhbm-4kj6fj3NXLhnX4gZzG3LU5qcaKlSojz1sGb",
 "g05": "gps-cs-s/ALf8eb6v46Hmny_FDQ9ZKDbZ-gmbvj1xbMkncwJIPFrX3HkvX_BKWmci2VMmgk0Slj-5bMh-LtUAS4cY3LvxIG-7Qdf65c8qCgLuxby9VHy8S5kwvLM30e_aStCyULbW-fuR7RdLBgI884oqMKQ",
 "g06": "gps-cs-s/ALf8eb7H8buccdQbQYTkUpEqhYVHSx_WJq5sykkigbxGvswWsED4FvFUHOZ3mEX6nIOZIfEjylistoom2_eTQX4x2-4w5IKdzH75d7-QH_2JZJzDpq6hmiIiWs97k9Na4fJ5_rKAsdhsC_VJJH0",
 "g07": "gps-cs-s/ALf8eb48aeTeEFel6bBZM8B4C0GGVZNwC95z8h2lHLMrw2BxIxbyByySaXMsO-XLSc1WUB8tvS-Tzx6Rp5ZEOUr36LA1ol7DbvyRW9kBZBzBvTLril5duArf8JeyEA5TWTwEmElAIto_sDAPe_i9",
 "g08": "gps-cs-s/ALf8eb7DZagX0XpDc7tp_BVNTvcxGZDwRgOWtBL6tM-j6zztgILgWkigEo2QYDhDhcWmGU9csVBLPvn_IWGdfQnzgHdQH-OE7m1AL0DD4oh04vOjeSy-6kkmZC9c_CrhCP2xeiWBREKioiNO_21D",
 "g09": "gps-cs-s/ALf8eb45n13CJIvUKNAxPPucwdnR8-HKQzo5TgnhiS1l9nAS9gxu2IpJpG1hJ-qBkBzU09K9mwPTiOMbXrv4Jg8newwT_2zuZTfl98bS63q_DgoajYNb8W6dq5OW4cJt_XghH6abot_T1gsKU0Q",
}
for k, pid in ORIG.items():
    p = os.path.join(RAW, k + ".jpg")
    if not os.path.exists(p):
        url = f"https://lh3.googleusercontent.com/{pid}=w2400"
        data = urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"}), timeout=90).read()
        open(p, "wb").write(data)
        print("fetched", k, len(data))

def box(src, box):
    im = Image.open(os.path.join(RAW, src + ".jpg")).convert("RGB")
    x0, y0, x1, y1 = box
    return im.crop((int(im.width * x0), int(im.height * y0), int(im.width * x1), int(im.height * y1)))

# ---- one grade per look ----
def grade1(im):  # limestone: warm the whites toward #E8E5DF, lift shadows a touch
    im = Image.blend(im, Image.new("RGB", im.size, (232, 229, 223)), 0.055)
    im = ImageEnhance.Brightness(im).enhance(1.02)
    im = ImageEnhance.Color(im).enhance(1.03)
    return ImageEnhance.Contrast(im).enhance(1.03)
def grade2(im):  # navy: cool shade toward #1B2C50, gentle contrast
    im = Image.blend(im, Image.new("RGB", im.size, (27, 44, 80)), 0.04)
    im = ImageEnhance.Brightness(im).enhance(1.03)
    im = ImageEnhance.Color(im).enhance(0.98)
    return ImageEnhance.Contrast(im).enhance(1.06)
def grade3(im):  # steel monochrome: pull colour back toward #CBD1DB
    im = Image.blend(im, Image.new("RGB", im.size, (203, 209, 219)), 0.05)
    im = ImageEnhance.Color(im).enhance(0.84)
    im = ImageEnhance.Brightness(im).enhance(1.01)
    return ImageEnhance.Contrast(im).enhance(1.06)
def grade4(im):  # orange: warm the mids toward #F18010, stronger contrast
    im = Image.blend(im, Image.new("RGB", im.size, (241, 128, 16)), 0.05)
    im = ImageEnhance.Color(im).enhance(1.08)
    return ImageEnhance.Contrast(im).enhance(1.08)
def grade5(im):  # sun: warm whites toward #FFF6DC, bright and clean
    im = Image.blend(im, Image.new("RGB", im.size, (255, 246, 220)), 0.06)
    im = ImageEnhance.Brightness(im).enhance(1.03)
    im = ImageEnhance.Color(im).enhance(1.06)
    return ImageEnhance.Contrast(im).enhance(1.02)

# crop boxes cut 21 to 25 percent of each frame; output width never exceeds the crop width.
PHOTOS = [
 # name, source, crop box (fractions), out width, grade, quality
 ("l1-hero",     "g04", (0.05, 0.05, 0.95, 0.93), 1500, grade1, 82),
 ("l1-setting",  "g01", (0.04, 0.14, 0.96, 0.96), 1000, grade1, 82),
 ("l1-shower",   "g03", (0.05, 0.08, 0.95, 0.93), 1300, grade1, 82),
 ("l1-splash",   "g09", (0.04, 0.06, 0.96, 0.92), 1400, grade1, 82),
 ("l1-green",    "g06", (0.05, 0.05, 0.95, 0.93), 1100, grade1, 82),
 ("l2-hero",     "g02", (0.05, 0.03, 0.95, 0.90), 1400, grade2, 82),
 ("l2-stone",    "g08", (0.05, 0.06, 0.95, 0.93), 1200, grade2, 82),
 ("l2-splash",   "g09", (0.04, 0.06, 0.96, 0.92), 1300, grade2, 82),
 ("l2-craft",    "g07", (0.04, 0.08, 0.96, 0.94), 1000, grade2, 82),
 ("l3-hero",     "g04", (0.05, 0.05, 0.95, 0.93), 1600, grade3, 82),
 ("l3-marble",   "g05", (0.06, 0.05, 0.94, 0.93), 1200, grade3, 82),
 ("l3-craft",    "g07", (0.04, 0.08, 0.96, 0.94), 1000, grade3, 82),
 ("l3-green",    "g06", (0.05, 0.05, 0.95, 0.93), 1100, grade3, 82),
 ("l3-dark",     "g02", (0.05, 0.03, 0.95, 0.90), 1300, grade3, 82),
 ("l4-band",     "g09", (0.04, 0.06, 0.96, 0.92), 1600, grade4, 82),
 ("l4-dark",     "g02", (0.05, 0.03, 0.95, 0.90), 1300, grade4, 82),
 ("l4-cream",    "g03", (0.05, 0.08, 0.95, 0.93), 1200, grade4, 82),
 ("l4-craft",    "g01", (0.04, 0.14, 0.96, 0.96), 1000, grade4, 82),
 ("l5-hero",     "g03", (0.05, 0.08, 0.95, 0.93), 1400, grade5, 82),
 ("l5-marble",   "g05", (0.06, 0.05, 0.94, 0.93), 1100, grade5, 82),
 ("l5-stone",    "g08", (0.05, 0.06, 0.95, 0.93), 1100, grade5, 82),
 ("l5-splash",   "g09", (0.04, 0.06, 0.96, 0.92), 1300, grade5, 82),
]
for name, src, bx, out_w, grade, q in PHOTOS:
    im = box(src, bx)
    if im.width > out_w:
        im = im.resize((out_w, round(im.height * out_w / im.width)), Image.LANCZOS)
    im = grade(im)
    p = os.path.join(OUT, name + ".jpg")
    im.save(p, "JPEG", quality=q, optimize=True, progressive=True)
    h = hashlib.sha256(open(p, "rb").read()).hexdigest()[:16]
    print(f"{name}.jpg {im.size[0]}x{im.size[1]} {os.path.getsize(p)//1024}KB {h}")
