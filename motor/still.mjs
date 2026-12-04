// Prévia rápida: node still.mjs <pasta> <id> <seg,seg,...> <saida-dir>
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import fs from 'fs'; import path from 'path'; import {fileURLToPath} from 'url';
const here = path.dirname(fileURLToPath(import.meta.url));
const [week, id, times, out] = process.argv.slice(2);
const v = JSON.parse(fs.readFileSync(path.join(path.resolve(week), 'videos.json'), 'utf8')).find((x) => x.id === id);
const browserExecutable = process.env.CHROME_PATH || null;
const serveUrl = await bundle({entryPoint: path.join(here, 'src/index.jsx'), publicDir: path.join(here, 'public')});
const inputProps = {scenes: v.scenes, series: v.series, music: v.music, handle: v.handle, estilo: v.estilo, nicho: v.nicho_selo, bg: v.bg, aviso: v.aviso};
const composition = await selectComposition({serveUrl, id: 'Tiktok', inputProps, browserExecutable});
fs.mkdirSync(out, {recursive: true});
for (const t of times.split(',')) {
  const frame = Math.min(composition.durationInFrames - 1, Math.round(parseFloat(t) * 30));
  await renderStill({composition, serveUrl, output: path.join(out, `${id}_${t}.png`), frame, inputProps, browserExecutable, scale: 0.5});
}
console.log('ok');
