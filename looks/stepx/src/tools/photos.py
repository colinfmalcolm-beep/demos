"""Download the STEPX EPOXY listing photos and cut the crops for each look.

Run from the repo root. Pulls the raw photos from the listing photo URLs at original size,
then crops (25 percent by area), applies one grade per look and writes
looks/stepx/assets/img/l{look}-{name}.jpg. Needs ffmpeg on PATH.
"""
import os, subprocess, sys, urllib.request, shutil

FF = shutil.which("ffmpeg") or "ffmpeg"
RAW = "/tmp/stepx-raw"
OUT = "looks/stepx/assets/img"
os.makedirs(RAW, exist_ok=True)
os.makedirs(OUT, exist_ok=True)
UA = {"User-Agent": "Mozilla/5.0"}

# STEPX EPOXY's own photos on its Google listing, at original size (=s0). p numbers follow facts.md.
BASE = "https://lh3.googleusercontent.com/gps-cs-s/"
PHOTOS = {
    "p2.jpg": BASE + "ALf8eb6yOGxERD7fQKzNZG2AY35aiB2e7ZkZJ-YUg5uXiKrmpduJqW9ejalPkwDaf3XQrpZNz83twJcJFyV0WCZxkcrf0NHeydMKYq5VhTKQ_aFsD-FSqoVFCMnVR-xkPnF48H8EcnhQ52QpT-j_=s0",
    "p4.jpg": BASE + "ALf8eb6TAkAF9obxmAzzrRzWQYfy48RmePtec5sInRzGkXsWtPNxp4aXg_txoa_VOwROdkA_g7-25fTrq52zDxwnYqZDk8jnEt4xCTxYoRaEpOkAMvWB_7f_-054XqHuyrjyfwezYzc12BazYNlC=s0",
    "p5.jpg": BASE + "ALf8eb6aJ74uJykkiX0SenImB0WWC7un2CKwEIFbesaeLJI1hDz1iJiDUFgP70mZni6DQRCUbpVN8LV9QzI7V-HNNMpVqxXvUfwdLckDwDAEOxcsTcHn211MizS9oiaKDF7R-B2DpeHNgdriF1wI=s0",
    "p6.jpg": BASE + "ALf8eb6Y0U69IwPmtzjue6ww07vXOQtui8myiB4_J6wrLFxSBeFH3gkG2TS45ixXOKJ2f24C1lJzkZL4nam6EQIwpbDan1ZhH7G4UxawSfeSB4q1oG330YDVKG4g43qN_eQ24y9fvFjG5I10H7VS=s0",
    "p9.jpg": BASE + "ALf8eb4U_U6c1IW-duQe8uoEcvixmm9PgfwbhowtF63t5UKmnn7dI3ZgMid_YJQDq0-WisfBD2pXACgC3BIs0yUaQ8LPV3srjqWrHfYtfY0Uq9r8yznowyDhqpPFfHLE1ziQbI-60eDkBGipCbOF=s0",
}
for fn, url in PHOTOS.items():
    p = os.path.join(RAW, fn)
    if not os.path.exists(p) or os.path.getsize(p) < 100000:
        data = urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=120).read()
        open(p, "wb").write(data)

GRADES = {
    # look 1 ivory: warm lift, light contrast, whites warmed toward the ground
    "g1": "eq=brightness=0.02:contrast=1.04:saturation=0.94:gamma=1.02,colorbalance=rh=0.03:gh=0.02:bh=-0.03:rm=0.02:bm=-0.02:rs=0.02:bs=-0.02",
    # look 2 acid: crisp, lifted shadows, slightly more saturation, cool neutral
    "g2": "eq=brightness=0.01:contrast=1.08:saturation=1.12:gamma=0.98,colorbalance=rh=-0.02:bh=0.02:rm=0.02:bm=-0.02:rs=-0.02:bs=0.02",
    # look 3 coral: deeper contrast, warmer, slight red lift in the mids
    "g3": "eq=brightness=0.0:contrast=1.07:saturation=1.10:gamma=0.99,colorbalance=rh=0.05:rm=0.04:bm=-0.04:rs=0.03:bs=-0.03",
    # look 4 night: darker, higher contrast, slightly desaturated, cool shadows
    "g4": "eq=brightness=-0.03:contrast=1.12:saturation=0.86:gamma=0.97,colorbalance=rh=-0.02:bh=0.04:rm=-0.01:bm=0.02:rs=-0.02:bs=0.03",
    # look 5 espresso: slightly muted, warmer whites toward the espresso ground
    "g5": "eq=brightness=0.01:contrast=1.05:saturation=0.90:gamma=1.0,colorbalance=rh=0.04:gh=0.01:bh=-0.04:rm=0.03:bm=-0.03",
}

# name: (source, crop w, crop h, x, y, out width, grade, jpeg quality)
JOBS = {
    # look 1 ivory (SolidNature)
    "l1-hero":  ("p9.jpg", 5712, 3213, 0, 1000, 1440, "g1", 8),
    "l1-entry": ("p5.jpg", 4284, 4284, 0, 900, 1100, "g1", 12),
    "l1-flake": ("p6.jpg", 960, 720, 160, 0, 960, "g1", 12),
    # look 2 acid (Impero)
    "l2-hero":  ("p9.jpg", 5712, 3213, 0, 1000, 1440, "g2", 8),
    "l2-swirl": ("p2.jpg", 720, 960, 0, 200, 600, "g2", 10),
    "l2-porch": ("p4.jpg", 720, 960, 0, 200, 640, "g2", 12),
    # look 3 coral (Pentagram)
    "l3-entry": ("p5.jpg", 4284, 4284, 0, 800, 1000, "g3", 10),
    "l3-flake": ("p6.jpg", 960, 720, 160, 0, 960, "g3", 12),
    "l3-swirl": ("p2.jpg", 720, 960, 0, 200, 480, "g3", 10),
    "l3-red":   ("p9.jpg", 4284, 4284, 700, 0, 900, "g3", 8),
    # look 4 night (teenage engineering)
    "l4-hero":  ("p9.jpg", 5712, 3213, 0, 1000, 1440, "g4", 8),
    "l4-entry": ("p5.jpg", 4284, 4284, 0, 900, 1100, "g4", 12),
    "l4-swirl": ("p2.jpg", 720, 960, 0, 200, 480, "g4", 10),
    # look 5 espresso (COLLINS)
    "l5-hero":  ("p9.jpg", 5712, 3213, 0, 1000, 1440, "g5", 8),
    "l5-entry": ("p5.jpg", 4284, 4284, 0, 900, 1000, "g5", 10),
    "l5-swirl": ("p2.jpg", 720, 960, 0, 200, 480, "g5", 10),
    "l5-flake": ("p6.jpg", 960, 720, 160, 0, 960, "g5", 12),
}

for name, (src, cw, ch, x, y, ow, grade, q) in JOBS.items():
    vf = f"crop={cw}:{ch}:{x}:{y},{GRADES[grade]},scale={ow}:-2:flags=lanczos"
    out = os.path.join(OUT, name + ".jpg")
    r = subprocess.run([FF, "-v", "error", "-y", "-i", os.path.join(RAW, src), "-vf", vf, "-q:v", str(q), out])
    if r.returncode != 0:
        sys.exit("ffmpeg failed for " + name)
    print("OK", name, os.path.getsize(out))
