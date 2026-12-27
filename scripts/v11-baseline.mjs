// node scripts/v11-baseline.mjs <source tree> <out.json>
import { build } from 'esbuild';
import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';
const [tree, out] = process.argv.slice(2);
const js = `/tmp/v11-baseline-${process.pid}.mjs`;
await build({ entryPoints: ['scripts/v11-baseline.ts'], bundle: true, platform: 'node', format: 'esm', outfile: js, alias: { SIM: resolve(tree, 'src/sim') }, logLevel: 'warning' });
execFileSync('node', [js, resolve(out)], { stdio: 'inherit' });
