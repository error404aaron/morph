// Shared helpers for MORPH browser qualification.
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';

export const PORT = 4173;
export const BASE = `http://localhost:${PORT}/`;
export const OUT = new URL('../artifacts/e2e/', import.meta.url).pathname;
mkdirSync(OUT, { recursive: true });

export function startServer() {
  const p = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--strictPort'], { stdio: 'ignore', detached: true });
  return {
    async ready() {
      for (let i = 0; i < 50; i++) {
        try {
          const r = await fetch(BASE);
          if (r.ok) return;
        } catch {}
        await new Promise((r) => setTimeout(r, 200));
      }
      throw new Error('preview server did not start');
    },
    stop() {
      try { process.kill(-p.pid, 'SIGTERM'); } catch {}
    },
  };
}

export class Results {
  constructor(engine) {
    this.engine = engine;
    this.items = [];
    this.meta = {};
  }
  async check(name, fn) {
    const t0 = Date.now();
    try {
      const detail = await fn();
      this.items.push({ name, pass: true, ms: Date.now() - t0, detail: detail ?? null });
      console.log(`PASS ${name}`);
    } catch (err) {
      this.items.push({ name, pass: false, ms: Date.now() - t0, error: String(err?.stack ?? err) });
      console.log(`FAIL ${name}: ${err?.message ?? err}`);
    }
  }
  write() {
    const passed = this.items.filter((i) => i.pass).length;
    const out = { engine: this.engine, date: new Date().toISOString(), passed, total: this.items.length, meta: this.meta, checks: this.items };
    writeFileSync(`${OUT}${this.engine}.json`, JSON.stringify(out, null, 2));
    console.log(`${this.engine}: ${passed}/${this.items.length} passed`);
    return passed === this.items.length;
  }
}

export function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

export const EXPERIMENT_IDS = ['crystal-garden', 'healing-bridge', 'fire-lattice', 'replicator-soup', 'avalanche', 'selection-pressure'];
