// resolves extensionless relative imports to .ts and JSON without attributes; strips types with Node itself
import { registerHooks } from 'node:module';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
registerHooks({
  resolve(s, c, n) {
    if (s.startsWith('SIM/')) s = new URL('../morph/src/sim/' + s.slice(4), import.meta.url).href;
    if (/^(\.|file:)/.test(s) && !/\.(m?[jt]s|json)$/.test(s)) { const u = new URL(s, c.parentURL); if (existsSync(fileURLToPath(u) + '.ts')) return n(u.href + '.ts', c); }
    return n(s, c);
  },
  load(u, c, n) { if (u.endsWith('.json')) return { format: 'module', source: 'export default ' + readFileSync(fileURLToPath(u), 'utf8'), shortCircuit: true }; return n(u, c); },
});
