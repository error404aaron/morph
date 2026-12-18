// Runs scripts/v7rep-cpu-entry.ts (bundled to cpu.js with esbuild, served at :4388) in WebKitGTK MiniBrowser via WebKitWebDriver on :4444 under Xvfb.
const WD = 'http://127.0.0.1:4444';
const wd = async (m, p, b) => { const r = await fetch(WD + p, { method: m, headers: { 'content-type': 'application/json' }, body: b ? JSON.stringify(b) : undefined }); return (await r.json()).value; };
const s = await wd('POST', '/session', { capabilities: { alwaysMatch: { browserName: 'MiniBrowser', 'webkitgtk:browserOptions': { binary: '/usr/lib/x86_64-linux-gnu/webkit2gtk-4.1/MiniBrowser', args: ['--automation'] } } } });
const S = `/session/${s.sessionId}`;
console.log(s.capabilities.browserName, s.capabilities.browserVersion);
await wd('POST', S + '/url', { url: 'http://127.0.0.1:4388/index.html' });
let v = null;
for (let i = 0; i < 300 && !v; i++) { await new Promise((r) => setTimeout(r, 1000)); v = await wd('POST', S + '/execute/sync', { script: 'return window.__cpu ? JSON.stringify({r: window.__cpu, res: (()=>{let a=performance.now(),b;do{b=performance.now()}while(b===a);return b-a})()}) : null', args: [] }); }
console.log(v);
await wd('DELETE', S);
