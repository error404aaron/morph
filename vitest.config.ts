import { defineConfig, type Plugin } from 'vitest/config';
import { build } from 'esbuild';
import { readdirSync } from 'node:fs';
import { basename, join } from 'node:path';

const root = new URL('.', import.meta.url).pathname, sim = join(root, 'src/sim/'), out = join(root, 'node_modules/.cache/morph-sim/', process.env.MORPH_SIM_CACHE ?? 'one') + '/';

/**
 * Tests run the simulation as the app does: bundled, not module by module. The test runner wraps every module in
 * a function, which made a tick 1.7 times as slow (3.9 ms against 2.2). Same source, same names.
 * Two runs at once must not share the bundle: give each its own MORPH_SIM_CACHE, and never link one node_modules into two checkouts.
 */
function bundledSim(): Plugin {
  let ready: Promise<unknown> | null = null;
  return {
    name: 'bundled-sim',
    enforce: 'pre',
    async resolveId(source, importer) {
      if (!importer || !/(^|\/)sim\/[\w-]+(\.ts)?$|^\.\/[\w-]+$/.test(source)) return null;
      const r = await this.resolve(source, importer, { skipSelf: true });
      if (!r || !r.id.startsWith(sim) || !r.id.endsWith('.ts')) return null;
      ready ??= build({ entryPoints: readdirSync(sim).filter((f) => f.endsWith('.ts')).map((f) => join(sim, f)), outdir: out, bundle: true, splitting: true, format: 'esm', target: 'es2022', outExtension: { '.js': '.mjs' }, sourcemap: 'inline', logLevel: 'warning' });
      await ready;
      return { id: join(out, basename(r.id, '.ts') + '.mjs') };
    },
  };
}

export default defineConfig({
  plugins: [bundledSim()],
  test: {
    environment: 'node',
    include: ['tests/**/*.test.ts'],
    testTimeout: 120000,
    pool: 'forks',
  },
});
