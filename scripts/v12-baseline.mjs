// node scripts/v12-baseline.mjs <source tree> <out.json>   (one process a scene, side by side)
import { build } from 'esbuild';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
const [tree, out] = process.argv.slice(2);
const js = `/tmp/v12-baseline-${process.pid}.mjs`;
await build({ entryPoints: ['scripts/v12-baseline.ts'], bundle: true, platform: 'node', format: 'esm', outfile: js, alias: { SIM: resolve(tree, 'src/sim') }, logLevel: 'warning' });
const ids = ['dam', 'drops', 'filter', 'thaw', 'still', 'river', 'basin'];
const all = await Promise.all(ids.map(async (id) => JSON.parse((await promisify(execFile)('node', [js, id])).stdout)));
writeFileSync(resolve(out), JSON.stringify(Object.assign({}, ...all), null, 1) + '\n');
for (const a of all) console.log(JSON.stringify(a));
