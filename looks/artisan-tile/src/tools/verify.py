# Re-check the local hashes: the workflow must rebuild every binary to the same bytes we approved locally.
import hashlib, os, sys
EXPECTED = {
    "l1-green.jpg": "314a29578ca9bdf5",
    "l1-hero.jpg": "e8889c82d3d89c61",
    "l1-setting.jpg": "61853dde0837381d",
    "l1-shower.jpg": "8a9bbe8210049229",
    "l1-splash.jpg": "a36f7ffdd12785f6",
    "l2-craft.jpg": "73eb0d77e8749adb",
    "l2-hero.jpg": "893f6f7880265106",
    "l2-splash.jpg": "6e91172c62149ae2",
    "l2-stone.jpg": "11c5b420bed2623d",
    "l3-craft.jpg": "c27c9dd9476aa807",
    "l3-dark.jpg": "d7333981e2a39b78",
    "l3-green.jpg": "67450546eae7d705",
    "l3-hero.jpg": "3bae35dc569fc935",
    "l3-marble.jpg": "3b25b0318c75bec4",
    "l4-band.jpg": "622ea54d32a71f5a",
    "l4-craft.jpg": "670df4fdefb62632",
    "l4-cream.jpg": "5cf050b145e8c9e6",
    "l4-dark.jpg": "8478ae03f7d528fd",
    "l5-hero.jpg": "df3a30fc4bab1a5b",
    "l5-marble.jpg": "9db97b2a20d0d707",
    "l5-splash.jpg": "c8a22eea2d82ae8b",
    "l5-stone.jpg": "1c8d83be190b3712",
    "archivo-400-normal.woff2": "5a37e0870c243862",
    "archivo-500-normal.woff2": "4889af55d127be9e",
    "archivo-600-normal.woff2": "10ea63596f94de1b",
    "archivo-700-normal.woff2": "459d925d9f24a1b4",
    "archivo-800-normal.woff2": "bd778893122c014d",
    "archivo-900-normal.woff2": "89488754901ca346",
    "archivo-black-400-normal.woff2": "01b6aba2cf7d634a",
    "bricolage-grotesque-700-normal.woff2": "6c7c2d83445fefc2",
    "bricolage-grotesque-800-normal.woff2": "fe6daef62825eb54",
    "figtree-400-normal.woff2": "29b016c45e93baf9",
    "figtree-600-normal.woff2": "9a129c7db1e2fea5",
    "hanken-grotesk-300-normal.woff2": "b281946ce913f284",
    "hanken-grotesk-400-normal.woff2": "1f1e6ae12bbadf88",
    "hanken-grotesk-600-normal.woff2": "7e4a0f2e28aea57c",
    "hanken-grotesk-700-normal.woff2": "bb43e941c610bf72",
    "ibm-plex-mono-500-normal.woff2": "4ae77c15808b998b",
    "libre-franklin-500-normal.woff2": "18289937d0fe105b",
    "libre-franklin-700-normal.woff2": "dfd7e09aa91dfe0a",
    "unbounded-600-normal.woff2": "11434ce285565bce",
    "unbounded-700-normal.woff2": "fcbe628fe213e397",
    "unbounded-800-normal.woff2": "173a583e70663a86",
    "work-sans-400-normal.woff2": "6b937e7d20f291f3",
    "work-sans-600-normal.woff2": "bcf784f22ca06182",
}
ROOT = "looks/artisan-tile/assets"
bad = 0
for folder in ("img", "fonts"):
    d = os.path.join(ROOT, folder)
    have = sorted(os.listdir(d))
    for f in have:
        h = hashlib.sha256(open(os.path.join(d, f), "rb").read()).hexdigest()[:16]
        want = EXPECTED.get(f)
        if want != h:
            print("HASH MISMATCH", f, h, "want", want); bad += 1
    for f in EXPECTED:
        if f not in have and (f.endswith(".jpg") == (folder == "img")):
            print("MISSING", folder, f); bad += 1
print("checked", len(EXPECTED), "files,", bad, "problems")
sys.exit(1 if bad else 0)
