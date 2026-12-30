# tools/ci

The checks that run on every push through `.github/workflows/ci.yml`. One job, one runner, free GitHub minutes.

## What it does

`run.mjs` serves the repo at `/demos/`, then checks every folder under `exports/`:

| Check | Fails the export when |
|---|---|
| Broken links | a local reference in HTML or CSS does not exist with the exact case, or an external link answers 404, 410, 5xx or cannot be reached. Up to 25 external links per export are requested. 401, 403, 405, 429, and 400 from Meta/X hosts count as bot walls and pass. |
| Console errors | a console error, uncaught error or failed request appears at 1440 or 390. |
| Sideways scroll | the page scrolls sideways at 390x664 or 1440x900. |
| Broken images | any `<img>` does not load. |
| Axe accessibility | a serious or critical WCAG 2.0/2.1 A or AA violation at 390. Moderate and minor issues are listed, not failed. |
| Lighthouse | performance below 50 or best practices below 80 (mobile, simulated throttling). |

The report is the job summary: one table row per export, then the reasons for each failing export. A failing export also prints a GitHub error annotation. The job exits 1 when any export fails.

## Runtime

Lighthouse runs one export at a time (its mark log is process-wide), the other checks run three exports at a time. About 3 to 5 minutes for 16 exports on a standard GitHub runner.

## Run locally

```sh
cd tools/ci
npm install
npx playwright install chromium
cd ../..
node tools/ci/run.mjs                       # all exports
node tools/ci/run.mjs --only oz-floors      # one export
```

## Limits

Lighthouse scores move a few points run to run. A score just at a limit can pass one run and fail the next.
