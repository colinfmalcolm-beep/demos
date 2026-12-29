"""Rebuild the KAM Drywall binary assets (3 photos, 2 fonts, 2 licence files) from their public
originals and verify each file against the hash of the final local export.

Photos: KAM's own Google-listing photos, full size. The same crop, resize, retouch and grade as
the export build are applied here. Fonts: Google Fonts latin woff2. Licences: google/fonts (OFL).
"""
from PIL import Image, ImageEnhance, ImageOps
import hashlib
import os
import sys
import urllib.request

ROOT = 'exports/kam-drywall'
IMG = os.path.join(ROOT, 'assets/img')
FONTS = os.path.join(ROOT, 'assets/fonts')
TMP = '/tmp/kam_src'
os.makedirs(IMG, exist_ok=True)
os.makedirs(FONTS, exist_ok=True)
os.makedirs(TMP, exist_ok=True)

UA = {'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36'}


def fetch(url, path):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=180) as r, open(path, 'wb') as f:
        f.write(r.read())
    return path


def sha(path):
    return hashlib.sha256(open(path, 'rb').read()).hexdigest()


G0 = 'https://lh3.googleusercontent.com/gps-cs-s/'

PHOTOS = {
    'hero-tray': (
        'gm_08', G0 + 'ALf8eb50f3vSpHWmGHBGZAES7NG4SENPSCehh2quObAnYNcX2iGvkp40mnGBum9mxaOql-fXZhU8go-IsCq6cf2d8l4ZZf1Ccpc9JM0iuzw04VU3158tAJy78EzH2YIoXJu1H_PTBlHS=s0',
        'f1454fbf2652328eb9ccca544ad764d125249c8684e42b1dc41d69b7a35547c6',
        (0.285, 0.20, 0.93, 0.89), (1180, 947),
        '8b09c98530797a9d37420399b31471c5afcc706caaf945079405cea684d65ec8'),
    'band-coffered': (
        'gm_04', G0 + 'ALf8eb7beHJj-1YAyjePEDPU27vs2GrMOrj7lidITwFxC5MvkR16_FG71zzCTF0kUIOyMxFyhBjhlo3IhiE2d1f2anIgS6XW6Vy6514Bezgk67l_QPkE9MC48fn1y5JKm7LKzO2KKP-z=s0',
        'c62d074f8c0e9c2b87e6659481bbc3c0b216130a91c0a63c6a963c5129fa09c6',
        (0.035, 0.00, 0.90, 0.615), (2200, 1173),
        '7243b8c756d27ae673894eed6504cbeaf778a095985afcdc2f4169c27d7e7a05'),
    'work-basement': (
        'gm_10', G0 + 'ALf8eb4sIkIpVuGtVGnwgmffxMOxjIabxRtuwNLcaMwrIdPWSsHWB_1PnIKRNszS_n8wV9CGJnC22iKQzDeqkFj9SOnxK6TGRX_0jkJJG2gagJcApl4eXaHDZV8AGzhnDq-hfGZRGJuf=s0',
        'd13c2ae89fb76aa6ca29cc6e1316615f28f452e8c00284b7761dff0fed4553cb',
        (0.355, 0.03, 1.00, 0.60), (1500, 1024),
        '77527a73a92395572b0e865f989eea4b69ce94338acc635c344fa617bcbc0586'),
}

PLAIN = {
    'assets/fonts/BodoniModa-latin-var.woff2': (
        'https://fonts.gstatic.com/s/bodonimoda/v28/aFTQ7PxzY382XsXX63LUYJSKSKg.woff2',
        'c032219ef636f7b4932f7d1dc91bdab602c970f090770b546bea4effaab3463c'),
    'assets/fonts/HankenGrotesk-latin-var.woff2': (
        'https://fonts.gstatic.com/s/hankengrotesk/v12/ieVn2YZDLWuGJpnzaiwFXS9tYtpd59A.woff2',
        'e9201eddf1d41d0b62253295d869ce3cf65768f7102b797f02c7f8c876b4a9d5'),
    'assets/fonts/BodoniModa-OFL.txt': (
        'https://raw.githubusercontent.com/google/fonts/main/ofl/bodonimoda/OFL.txt',
        '931dfe2e0cd3c9443295f5c1d754b8a8403bf060df50c1d5900267ade83d0046'),
    'assets/fonts/HankenGrotesk-OFL.txt': (
        'https://raw.githubusercontent.com/google/fonts/main/ofl/hankengrotesk/OFL.txt',
        'e02ccb89a86839b22feff7872ff5cc355cc0f58318d29eee20e2cf83a612f16d'),
}


def lut():
    # lift the deepest shadows a touch, deepen mid-tones, roll off blown highlights
    table = []
    for i in range(256):
        x = i / 255.0
        x = x + 0.022 * (1 - x) ** 4
        x = 0.5 + (x - 0.5) * 1.14
        if x > 0.80:
            x = 0.80 + (x - 0.80) * 0.62
        x = min(max(x, 0), 1)
        table.append(int(round(x * 255)))
    return table * 3


def grade(im):
    im = im.convert('RGB')
    r, g, b = im.split()
    r = r.point(lambda v: min(255, int(v * 1.03)))
    g = g.point(lambda v: min(255, int(v * 1.000)))
    b = b.point(lambda v: int(v * 0.92))
    im = Image.merge('RGB', (r, g, b))
    im = ImageEnhance.Color(im).enhance(0.90)
    im = im.point(lut())
    return im


def main():
    results = []
    for name, (src_name, url, src_sha, (l, t, r, b), size, out_sha) in PHOTOS.items():
        src_path = fetch(url, os.path.join(TMP, src_name + '.jpg'))
        got_src = sha(src_path)
        ok_src = got_src == src_sha
        results.append(('source ' + src_name + '.jpg', got_src, src_sha, ok_src))
        if not ok_src:
            continue
        im = ImageOps.exif_transpose(Image.open(src_path)).convert('RGB')
        W, H = im.size
        box = (int(l * W), int(t * H), int(r * W), int(b * H))
        im = im.crop(box)
        assert im.size[0] >= size[0], f'{name}: source crop {im.size} narrower than output {size}'
        im = im.resize(size, Image.LANCZOS)
        if name == 'hero-tray':
            # retouch: clone the sill across a paper cup on the lower-left window ledge
            bx0, by0, bx1, by1 = 250, 709, 296, 765 + 30
            im.paste(im.crop((bx0 - 44, by0, bx1 - 44, by1)), (bx0, by0))
        im = grade(im)
        out = os.path.join(IMG, name + '.jpg')
        im.save(out, 'JPEG', quality=84, optimize=True, progressive=True)
        got = sha(out)
        results.append((out, got, out_sha, got == out_sha))

    for rel, (url, want) in PLAIN.items():
        out = os.path.join(ROOT, rel)
        fetch(url, out)
        got = sha(out)
        results.append((out, got, want, got == want))

    bad = 0
    for label, got, want, ok in results:
        print(('OK   ' if ok else 'DIFF ') + label + '  ' + got[:16] + (' == ' if ok else ' != ') + want[:16])
        if not ok:
            bad += 1
    if bad:
        print(f'{bad} file(s) did not match the final export')
        sys.exit(1)
    print('All assets rebuilt and hashed equal to the final export.')


if __name__ == '__main__':
    main()
