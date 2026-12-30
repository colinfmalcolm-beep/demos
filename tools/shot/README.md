# tools/shot

First-screen screenshots of any page at the two sizes we check:

- `1440 x 900` (desktop)
- `390 x 664` (phone)

Two engines, same sizes, same output names:

| Engine | Flag | What it shows |
|---|---|---|
| Chromium | `--browser chromium` (default) | Chrome rendering |
| WebKit | `--browser webkit` | Safari rendering |
| Both | `--browser both` | One set of shots per engine |

Use WebKit to check how a page renders in Safari (fonts, gradients, `clamp()`, `backdrop-filter`, `aspect-ratio`, sticky and fixed bars).

## Setup

```sh
npm i playwright
npx playwright install chromium webkit
```

On a fresh Linux box add `--with-deps` to the install line. In GitHub Actions this runs free.

## Usage

```sh
node tools/shot/shot.mjs <url> [<url> ...] [options]
```

| Option | Default | Meaning |
|---|---|---|
| `--out <dir>` | `shots` | Output folder. |
| `--browser <name>` | `chromium` | `chromium`, `webkit` or `both`. |
| `--widths 1440x900,390x664` | both sizes | Any list of `WxH` sizes. |
| `--full` | off | Full-page screenshot instead of the first screen. |
| `--prefix <name>` | empty | Prepended to the file name. |

Files are named `<last-two-path-parts>-<engine>-<W>x<H>.png`, for example:

```
shots/looks-jj-painting-look-1-chromium-1440x900.png
shots/looks-jj-painting-look-1-webkit-1440x900.png
shots/looks-jj-painting-look-1-webkit-390x664.png
```

Each shot prints one JSON line: file, engine, viewport, sideways scroll in px at that size, and console error count.

## Examples

```sh
node tools/shot/shot.mjs https://colinfmalcolm-beep.github.io/demos/looks/jj-painting/look-1.html --browser both
node tools/shot/shot.mjs http://127.0.0.1:8000/exports/dj-hardwood/ --out /tmp/shots --browser webkit
```
