"""Build the thumbnails for the demo-site cards on the gallery page (index.html).

Run from the repo root: python3 tools/gallery-thumbs.py
Needs Pillow and Playwright with Chromium installed.
Opens each live export at 1440x900, takes the top screen, and saves a 720x450 JPEG to thumbs/<name>.jpg.
A local Chromium binary can be used instead of the Playwright download by setting CHROME_PATH.
"""
import io
import os
from PIL import Image
from playwright.sync_api import sync_playwright

BASE = "https://colinfmalcolm-beep.github.io/demos/exports/"
OUT = "thumbs"
SLUGS = [
    "colin-malcolm-web-design",
    "complete-elite",
    "dj-hardwood",
    "guelph-cellphones",
    "heritage-tile",
    "jdr-home-finishes",
    "kam-drywall",
    "mikes-renovation",
    "mr-pro-plus",
    "oz-floors",
    "renocontracting",
    "rumours-vintage",
    "sonas-beauty",
    "sunrise-brothers",
    "wallfx",
    "waterloo-garage-floors",
]


def main():
    os.makedirs(OUT, exist_ok=True)
    exe = os.environ.get("CHROME_PATH") or None
    args = ["--disable-gpu", "--disable-dev-shm-usage"]
    with sync_playwright() as p:
        if exe:
            browser = p.chromium.launch(executable_path=exe, args=args)
        else:
            browser = p.chromium.launch(args=args)
        for slug in SLUGS:
            page = browser.new_page(viewport={"width": 1440, "height": 900})
            page.goto(BASE + slug + "/", wait_until="load", timeout=60000)
            page.evaluate("() => document.fonts.ready")
            page.wait_for_timeout(1200)
            page.evaluate("() => window.scrollTo(0, 0)")
            page.wait_for_timeout(300)
            png = page.screenshot()
            page.close()
            im = Image.open(io.BytesIO(png)).convert("RGB")
            if im.size != (1440, 900):
                raise SystemExit("bad screenshot size for %s: %s" % (slug, im.size))
            im = im.resize((720, 450), Image.LANCZOS)
            path = os.path.join(OUT, slug + ".jpg")
            im.save(path, quality=80, optimize=True, progressive=True)
            print("OK", slug, os.path.getsize(path), flush=True)
        browser.close()


main()
