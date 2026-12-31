import { mkdir, writeFile } from 'node:fs/promises';

const UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36';
const outDir = new URL('../../looks/oz-floors/new/assets/fonts/', import.meta.url);
await mkdir(outDir, { recursive: true });

async function font(family, weights, out) {
  const url = `https://fonts.googleapis.com/css2?family=${family.replace(/ /g, '+')}:wght@${weights}&display=swap`;
  const css = await (await fetch(url, { headers: { 'User-Agent': UA } })).text();
  const blocks = css.split('@font-face').slice(1);
  const latin = blocks.find((b) => /unicode-range:\s*U\+0000-00FF/.test(b));
  if (!latin) throw new Error('No latin block for ' + family);
  const u = (latin.match(/url\((https:[^)]+)\)/) || [])[1];
  if (!u) throw new Error('No woff2 URL for ' + family);
  const buf = Buffer.from(await (await fetch(u, { headers: { 'User-Agent': UA } })).arrayBuffer());
  if (buf.length < 5000) throw new Error('Font file too small for ' + family);
  await writeFile(new URL(out, outDir), buf);
  console.log(out, buf.length, 'bytes from', u);
}

async function licence(path, out) {
  const r = await fetch(`https://raw.githubusercontent.com/google/fonts/main/${path}`, { headers: { 'User-Agent': UA } });
  if (!r.ok) throw new Error('Licence fetch failed for ' + path + ': ' + r.status);
  const t = await r.text();
  if (!/SIL Open Font License/.test(t)) throw new Error('Not OFL text: ' + path);
  await writeFile(new URL(out, outDir), t);
  console.log(out, Buffer.byteLength(t), 'bytes');
}

await font('Darker Grotesque', '300..900', 'darker-grotesque-latin-wght.woff2');
await font('Radio Canada', '300..700', 'radio-canada-latin-wght.woff2');
await licence('ofl/darkergrotesque/OFL.txt', 'OFL-DarkerGrotesque.txt');
await licence('ofl/radiocanada/OFL.txt', 'OFL-RadioCanada.txt');
