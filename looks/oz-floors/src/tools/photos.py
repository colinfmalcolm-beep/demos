import os, urllib.request
from PIL import Image, ImageEnhance

RAW = "/tmp/oz-raw"
OUT = "looks/oz-floors/assets/img"
os.makedirs(RAW, exist_ok=True)
os.makedirs(OUT, exist_ok=True)

# OZ FLOORS' own Google Maps photos (Ozcan Flooring profile), fetched at w2400.
PHOTOS = {
 "raw-1.jpg": "ALf8eb65JBxFWq2yoA45bivBnHjYlyPlO7DemNklI3JhVtv0-B9IJWjtTuuBvfMPGJNQvgHoIs5WSqQf_vZmjxufnANtV8W84zDDteLtP1YkpnEVTWJhA3r2mjns0149AYjLU3HMq_8rCA",
 "raw-2.jpg": "ALf8eb50qUnk1pBUwZfilpN82NLJ7Xnt-MDne16YmH1M678rBHrqKRWPRKKomHUnioIXYNgwwQcL8y-cvdknIcUoppktS8lVFwKgmedz8U8X0vuXwV0wJTYQxJjU97Ap-mJUBc61_GCvYDGpQ6w",
 "raw-3.jpg": "ALf8eb5ZnjqGGsik5nolJjkt4rAprNLsvQi7Dwd8wP88CbClHM0_g6qCgkGy4o6SQmBXLm4YYiDSERqCzqCeD3pML_QoKPzi1H1DVOLa2hid5J1bQAYzSpGQOVAqyLb41q4G4ZUe36M",
 "raw-4.jpg": "ALf8eb6vPsreTDYAnOqAyYnrnkEH6PsEkcBb8WBdio5uE2CJ2h8z_hswCDZSLm-rO2Z7JV5vKsfqdBRoeMqIKTT-N-tGSLA5HN0It3_4FyQuNgT3CkIQrAfCkRrsCbCEEpbbgDzlMuVbGKnjldd6",
 "raw-6.jpg": "ALf8eb6mp-yD1n1klDAk_Cc4wRZMXCnAYXtkljOLOaKwADf1DFhLN7jcEjxX8v3E1mzQDH-Kxamvs-9G52VNK_fPrbgE8h-MDU5QLiY6yUZfm8UHHTLMySwFYgSsuXVgFCw8st_TvZXF1Q",
 "raw-8.jpg": "ALf8eb6B7jTFf7uqwFoDnFVOGXsgCRM81q97clPlKZdbI_5BEVofDoEiraznjcKkSQA_vPGsYHGvPSJG_F5FlQBS256eE-QtbyLcNWp6vEHtb22ShqeAR5g4d6O03vHmsNlHTO0mQ4qg",
 "raw-9.jpg": "ALf8eb67j1sL6RtFTdAbnsoYr8jQk_CopETi81JpG792uuzANCdHLEuPl1lJMGYk-JzYVTDUdHxfgoMGDXnnwPPb1ejDEDRSEbPje7wl1APysiCmc-dfKeJQE6vawrXp_t_cncJNpD7m",
}
for fn, pid in PHOTOS.items():
    p = os.path.join(RAW, fn)
    if not os.path.exists(p):
        url = f"https://lh3.googleusercontent.com/gps-cs-s/{pid}=w2400"
        data = urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"}), timeout=60).read()
        open(p, "wb").write(data)

WARM = (245, 236, 221)
def grade(im):
    # One grade for every photo: lift shadows slightly, gentle warmth, gentle contrast.
    im = im.convert("RGB")
    warm = Image.new("RGB", im.size, WARM)
    im = Image.blend(im, warm, 0.055)
    im = ImageEnhance.Color(im).enhance(1.06)
    im = ImageEnhance.Contrast(im).enhance(1.04)
    return im

def make(src, name, box, out_w, q=80):
    im = Image.open(os.path.join(RAW, src)).crop(box)
    if im.width > out_w:
        im = im.resize((out_w, round(im.height * out_w / im.width)), Image.LANCZOS)
    im = grade(im)
    p = os.path.join(OUT, name)
    im.save(p, "JPEG", quality=q, optimize=True, progressive=True)
    print(name, im.size, round(os.path.getsize(p) / 1024), "KB")

# Crop 20 to 30 percent of the dead space from each frame, keep subject clear of the edge.
make("raw-4.jpg", "stair.jpg", (150, 420, 2350, 3050), 1800)
make("raw-2.jpg", "dining.jpg", (120, 420, 2360, 3050), 1800)
make("raw-3.jpg", "room.jpg", (100, 100, 1340, 1340), 1240, 82)
make("raw-1.jpg", "storefront.jpg", (150, 150, 2350, 1650), 1800)
make("raw-8.jpg", "racks.jpg", (150, 380, 2300, 3050), 1400)
make("raw-6.jpg", "showroom.jpg", (180, 180, 2300, 1620), 1600)
make("raw-9.jpg", "racks-close.jpg", (100, 400, 2340, 3000), 1400)
