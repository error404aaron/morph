import { defineConfig, type Plugin } from 'vitest/config';
import { build } from 'esbuild';
import { readdirSync } from 'node:fs';
import { basename, join } from 'node:path';

const root = new URL('.', import.meta.url).pathname, sim = join(root, 'src/sim/'), out = join(root, 'dist-test/sim/');

/**
 * Tests run the simulation as the app does: bundled, not module by module. The test runner reaches every constant of another
 * module through a getter, which made a tick more than twice as slow (4.0 ms against 1.8). Same source, same names.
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
      return { id: join(out, basename(r.id, '.ts') + '.mjs'), external: true };
    },
  };
}

export default defineConfig({
  plugins: [bundledSim()],
  test: {
    environment: 'node',
    include: ['tests/**/*.test.ts'],
    testTimeout: 60000,
    hookTimeout: 60000,
    server: { deps: { external: [/dist-test\//] } },
  },
});
