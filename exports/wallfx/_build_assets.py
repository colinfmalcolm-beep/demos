"""Rebuild the WALLFX demo binary assets from their sources and check every byte.

Run from the repo root. Downloads the three WALLFX Google listing photos and the
two open-licence fonts, applies the exact crops and grade used in the export,
and checks each output against the SHA-256 of the final local export file.
"""
import hashlib
import os
import re
import subprocess
import sys
import tempfile

from PIL import Image, ImageEnhance, ImageStat

OUT = 'exports/wallfx/assets'
IMG = os.path.join(OUT, 'img')
FONTS = os.path.join(OUT, 'fonts')
os.makedirs(IMG, exist_ok=True)
os.makedirs(FONTS, exist_ok=True)
TMP = tempfile.mkdtemp(prefix='wallfx-')
UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126 Safari/537.36'


def get(url, dest, ua=False):
    cmd = ['curl', '-sSL', '--retry', '3', '-m', '180', '-o', dest, url]
    if ua:
        cmd = cmd[:1] + ['-A', UA] + cmd[1:]
    subprocess.run(cmd, check=True)


def sha(path):
    return hashlib.sha256(open(path, 'rb').read()).hexdigest()


def check(path, expected):
    got = sha(path)
    print(path, got)
    if got != expected:
        sys.exit('HASH MISMATCH for %s: %s != %s' % (path, got, expected))


# 1. Source photos (WALLFX Google Maps listing, as downloaded for the export).
photos = {
    'c6.jpg': ('grass-cs/AL4_8Wj35lDS5GoOYSYNvv1MeixCK2ED_EpeGvoPo9Q6o2oJv3q4M04uFHG9Hol2P6-AosfcK4FBmSAMht_lUKSIPWduSrxfXIhumTLAFUCkJMQrgsRVZsPc4n_rdcfevZX4FIq8VAda51JSFxE', 's0'),
    'c13.jpg': ('gps-cs-s/ALf8eb7dJYG0C7pBS_EmPhYQuLWZSwvEQMT47bIo_rIiDYHhveFX83PQBch2GKs1JiBKTLA3v8cfsXe_G9SUx6bGIiJjoYZ0_qXlgbZSP7ALrtX7K-yqBTBbH-XUUhmgsSfOTLVRn8c_Jg', 's0'),
    'c17.jpg': ('gps-cs-s/ALf8eb63DXOgWRODlVVjDGolLc2oqromstff9k0L-xYjNM4g8PCeR2JtVCInrLbDTItXDIxPn3Bgo0f4FvgqP66v1B9eBgON2X41hY-DvJLqwfFFWjztNtSkLgAt4IltmoJfJu787aJD4TTCmJQ', 'w5712-h4284'),
}
for name, (pid, size) in photos.items():
    get('https://lh3.googleusercontent.com/%s=%s' % (pid, size), os.path.join(TMP, name))
    print('source', name, sha(os.path.join(TMP, name)))


def wb(im, extra=(1.0, 1.0, 1.0)):
    im = im.convert('RGB')
    st = ImageStat.Stat(im)
    mr, mg, mb = st.mean
    g = (mr + mg + mb) / 3
    gains = [(g / mr) * extra[0], (g / mg) * extra[1], (g / mb) * extra[2]]
    r, gg, b = im.split()
    r = r.point(lambda i: min(255, int(i * gains[0])))
    gg = gg.point(lambda i: min(255, int(i * gains[1])))
    b = b.point(lambda i: min(255, int(i * gains[2])))
    return Image.merge('RGB', (r, gg, b))


def grade(im, lift=0.95, contrast=1.05, bright=1.0, warm=(1.012, 0.988)):
    r, g, b = im.split()
    cur = lambda ch: ch.point([int(round(((i / 255.0) ** lift) * 255)) for i in range(256)])
    im = Image.merge('RGB', (cur(r), cur(g), cur(b)))
    im = ImageEnhance.Contrast(im).enhance(contrast)
    if bright != 1.0:
        im = ImageEnhance.Brightness(im).enhance(bright)
    r, g, b = im.split()
    r = r.point(lambda i: min(255, int(i * warm[0])))
    b = b.point(lambda i: int(i * warm[1]))
    return Image.merge('RGB', (r, g, b))


def crop_box(im, x0, y0, x1, y1):
    w, h = im.size
    return im.crop((int(w * x0), int(h * y0), int(w * x1), int(h * y1)))


# 2. Hero and cabinet detail: same crop, white balance and grade as the export.
jobs = [
    ('c6.jpg', 'hero-kitchen.jpg', (0.02, 0.02, 0.98, 0.80), 1.03, 'h1800'),
    ('c17.jpg', 'kitchen-white.jpg', (0.04, 0.28, 0.98, 1.00), 1.05, 'w1300'),
]
for src, dst, (x0, y0, x1, y1), bright, mode in jobs:
    im = Image.open(os.path.join(TMP, src))
    c = crop_box(im, x0, y0, x1, y1)
    c = wb(c)
    c = grade(c, bright=bright)
    if mode == 'h1800' and c.size[1] > 1800:
        c = c.resize((int(c.size[0] * 1800 / c.size[1]), 1800), Image.LANCZOS)
    if mode == 'w1300' and c.size[0] > 1300:
        c = c.resize((1300, int(c.size[1] * 1300 / c.size[0])), Image.LANCZOS)
    c.save(os.path.join(IMG, dst), 'JPEG', quality=82, optimize=True, progressive=True)

# Green kitchen.
im = Image.open(os.path.join(TMP, 'c13.jpg'))
w, h = im.size
c = im.crop((int(w * 0.28), int(h * 0.34), int(w * 0.99), int(h * 1.0))).convert('RGB')
c = wb(c, (1.02, 1.0, 0.98))
c = grade(c, bright=1.22)
c = c.resize((1600, int(c.size[1] * 1600 / c.size[0])), Image.LANCZOS)
c.save(os.path.join(IMG, 'kitchen-green.jpg'), 'JPEG', quality=82, optimize=True, progressive=True)

check(os.path.join(IMG, 'hero-kitchen.jpg'), 'd8c901f2fcca68b63f6f6dbe56fa188920e98caf8f3e220204e7f3dce4dbccd6')
check(os.path.join(IMG, 'kitchen-green.jpg'), 'e479564428bc87bd9f0ce8b6d4622a327c11724eaeeee6aeaef6d376946ce6fd')
check(os.path.join(IMG, 'kitchen-white.jpg'), 'fabab6dd6db0362c4bf4c69ace4750a136b12a8c6436c2222cc37dc648ba497d')

# 3. Fonts: Montserrat 800 and Host Grotesk 600, latin subset, from Google Fonts.
css_url = ('https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800'
           '&family=Host+Grotesk:wght@400;500;600&display=swap')
css = subprocess.run(['curl', '-sSL', '-m', '60', '-A', UA, css_url],
                     check=True, capture_output=True, text=True).stdout
want = {('Montserrat', '800'): 'Montserrat-var.woff2', ('Host Grotesk', '600'): 'HostGrotesk-var.woff2'}
for subset, body in re.findall(r'/\* ([\w-]+) \*/\s*@font-face \{(.*?)\}', css, re.S):
    if subset != 'latin':
        continue
    fam = re.search(r"font-family: '([^']+)'", body).group(1)
    wt = re.search(r'font-weight: (\d+)', body).group(1)
    if (fam, wt) in want:
        url = re.search(r'url\((https[^)]+)\)', body).group(1)
        get(url, os.path.join(FONTS, want[(fam, wt)]))
check(os.path.join(FONTS, 'Montserrat-var.woff2'), '06b16db7a969135d48d38c49183be7fb88d4452e2a3011957c7851941f4e4879')
check(os.path.join(FONTS, 'HostGrotesk-var.woff2'), 'ce9c9db8a488852eb7e4a52f51fd8ce0c93ef61a8d3bfa054b509ec92958dcfe')

# 4. Stylesheet: join the staged parts and drop them.
p1 = os.path.join(OUT, 'styles.part1')
p2 = os.path.join(OUT, 'styles.part2')
if os.path.exists(p1) and os.path.exists(p2):
    css_out = os.path.join(OUT, 'styles.css')
    with open(css_out, 'wb') as fh:
        for p in (p1, p2):
            fh.write(open(p, 'rb').read())
    check(css_out, 'f0f3981f3bf0d2d5066051d1e4aac44eccbd72f5caa82ec86ba79da93f09ec24')
    os.remove(p1)
    os.remove(p2)

print('all assets match the local final export')
