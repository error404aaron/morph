import { defineConfig, type Plugin } from 'vite';
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

const pkg = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8')) as { version: string };

/** Emits sw.js with a precache list of every built file and a content-derived cache version. */
function serviceWorker(): Plugin {
  return {
    name: 'morph-sw',
    apply: 'build',
    generateBundle(_opts, bundle) {
      const files = Object.keys(bundle).filter((f) => !f.endsWith('.map') && !Object.values(V1_ASSETS).includes(f));
      const hash = createHash('sha256');
      for (const f of files.sort()) {
        const item = bundle[f];
        hash.update(f);
        hash.update(item.type === 'chunk' ? item.code : typeof item.source === 'string' ? item.source : Buffer.from(item.source));
      }
      const pub = new URL('./public', import.meta.url).pathname;
      const publicFiles = walk(pub).map((p) => relative(pub, p));
      for (const f of publicFiles.sort()) hash.update(f + readFileSync(join(pub, f)).length);
      const version = hash.digest('hex').slice(0, 12);
      const precache = ['./', './index.html', ...files.map((f) => `./${f}`), ...publicFiles.map((f) => `./${f}`)];
      const src = readFileSync(new URL('./src/sw-template.js', import.meta.url), 'utf8')
        .replace('__VERSION__', version)
        .replace('__PRECACHE__', JSON.stringify(precache));
      // The same app can be published at /morph/ (the main address) as well as /morph/v7/ (the preview).
      // Each address needs its own cache family, or the two workers would delete each other's offline copy.
      const prefix = process.env.MORPH_CACHE_PREFIX ?? 'morph-matter4-candidate-';
      const out = prefix ? src.replace("const PREFIX = 'morph-v9-';", `const PREFIX = '${prefix}';`) : src;
      if (prefix && !src.includes("const PREFIX = 'morph-v9-';")) throw new Error('MORPH_CACHE_PREFIX: prefix line not found in sw-template.js');
      this.emitFile({ type: 'asset', fileName: 'sw.js', source: out });
    },
  };
}

/**
 * v1 (live at /morph/, frozen) has a service worker that answers every page under /morph/ with v1's cached
 * page. On such a device /morph/v3/ therefore loads v1's page, whose assets resolve to the two file names
 * below under /morph/v3/. Emitting a small bridge under those names turns the blank page into a one-time
 * install of v3's own scoped worker. They are not precached and never load on a device without v1.
 */
const V1_ASSETS = { js: 'assets/index-nmjz8q50.js', css: 'assets/index-XIUyGrt5.css' };
function v1Bridge(): Plugin {
  return {
    name: 'morph-v1-bridge',
    apply: 'build',
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: V1_ASSETS.js, source: readFileSync(new URL('./src/bridge/v1-bridge.js', import.meta.url), 'utf8') });
      this.emitFile({ type: 'asset', fileName: V1_ASSETS.css, source: 'html,body{margin:0;background:#05070d}\n' });
    },
  };
}

export default defineConfig({
  base: './',
  define: { __APP_VERSION__: JSON.stringify(pkg.version + (process.env.MORPH_DEBUG === '1' ? '+debug' : '')), __MORPH_DEBUG__: JSON.stringify(process.env.MORPH_DEBUG === '1') },
  build: { target: 'es2020', sourcemap: false, assetsInlineLimit: 0 },
  plugins: [v1Bridge(), serviceWorker()],
});
