# tools/photo

One script for one photo. It measures the photo, crops it, grades it and writes web sizes.

```
tools/photo/photo.mjs
```

It needs `sharp`, the same dependency as `starters/photo-grade.mjs`:

```sh
npm i sharp
```

## What it does, in order

1. Reads the real pixel size of the input and prints it.
2. Crops 20 to 30 percent of the area around a focus point. The focus point is in percent of the photo: `--focus 45,35` keeps the point 45 percent from the left and 35 percent from the top in the same place in the crop. The crop keeps the source aspect ratio. A value outside 20 to 30 is refused.
3. Applies the page grade from `starters/photo-grade.mjs`, the same grade every time. One `--strength` per page, used on every photo of that page.
4. Writes each web width as webp (or jpg). A width at or wider than the crop is skipped, so nothing is upscaled.
5. Prints a JSON report: real size, crop box, crop percent, grade, and every output file with its width, height and bytes.

## Usage

```sh
node tools/photo/photo.mjs <input.jpg> --out <dir> [options]
```

| Option | Default | Meaning |
|---|---|---|
| `--out <dir>` | `out` | Output folder. |
| `--name <name>` | input file stem | Output file stem. Files are written as `<name>-<width>.<ext>`. |
| `--focus x,y` | `50,50` | Focus point in percent of the photo. |
| `--crop N` | `25` | Crop percent of the area. Only 20 to 30 is accepted. |
| `--widths a,b,c` | `1600,900,600` | Web widths in px. |
| `--format webp\|jpg` | `webp` | Output format. |
| `--quality N` | `82` | Quality, 1 to 100. |
| `--strength N` | `1` | Grade strength. Same for every photo of the page. |

Example:

```sh
node tools/photo/photo.mjs raw/kitchen.jpg --out web/ --name l1-hero --focus 45,35 --crop 25 --widths 1600,900,600 --format webp
```

Output:

```
l1-hero-1600.webp
l1-hero-900.webp
l1-hero-600.webp
```

## Use from another script

```js
import { photo } from "./tools/photo/photo.mjs";

const report = await photo("raw/kitchen.jpg", {
  out: "web",
  name: "l1-hero",
  focus: [45, 35],
  crop: 25,
  widths: [1600, 900, 600],
  format: "webp",
});
```

## Rules the script keeps

- Only the photo you pass in. No stock, no AI.
- Crop 20 to 30 percent by area, never more.
- One grade for every photo of a page.
- Never shown wider than its real pixels; no upscale.
- No captions are written with the photo. A room name stays out of the page.
