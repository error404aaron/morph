/*
 * MORPH v5 bridge. This file is only ever loaded on a device that already ran MORPH v1: v1's service
 * worker answers every page under /morph/ with v1's own cached page, whose script tag points here
 * (v1's script file name, resolved under /morph/v5/). Instead of a blank page, this installs v5's own
 * worker for /morph/v5/ only and reloads; from then on v5's worker answers /morph/v5/ and v1's keeps
 * answering /morph/. Nothing at /morph/ is changed. If it cannot finish, it says so and offers a retry.
 */
const KEY = 'morph.v5.bridge';
const app = document.getElementById('app') || document.body;
document.documentElement.style.background = '#05070d';
const box = document.createElement('div');
box.style.cssText = 'position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;color:#cfd6f5;font:16px -apple-system,system-ui,sans-serif;text-align:center;padding:24px';
box.innerHTML = '<div style="font-size:22px;font-weight:600;letter-spacing:.08em">MORPH v5</div><div id="b-msg">Starting the v5 engine…</div>';
app.appendChild(box);
const msg = (t, retry) => {
  box.querySelector('#b-msg').textContent = t;
  if (retry && !box.querySelector('button')) {
    const b = document.createElement('button');
    b.textContent = 'Try again';
    b.style.cssText = 'font:inherit;padding:10px 20px;border-radius:12px;border:1px solid #5b4bd6;background:#2a2060;color:#fff';
    b.onclick = () => { sessionStorage.removeItem(KEY); location.reload(); };
    box.appendChild(b);
  }
};
(async () => {
  const tries = Number(sessionStorage.getItem(KEY) || 0);
  if (!('serviceWorker' in navigator)) return msg('This browser cannot install MORPH v5 here. Open this page in a Private tab.', false);
  if (tries >= 2) return msg('MORPH v5 did not start here. Check the connection, then try again.', true);
  sessionStorage.setItem(KEY, String(tries + 1));
  try {
    const reg = await navigator.serviceWorker.register('./sw.js', { scope: './' });
    const sw = reg.installing || reg.waiting || reg.active;
    if (sw && sw.state !== 'activated') {
      await new Promise((resolve, reject) => {
        const t = setTimeout(() => reject(new Error('timeout')), 20000);
        sw.addEventListener('statechange', () => {
          if (sw.state === 'activated') { clearTimeout(t); resolve(); }
          if (sw.state === 'redundant') { clearTimeout(t); reject(new Error('redundant')); }
        });
      });
    }
    location.reload();
  } catch (err) {
    console.warn('MORPH v5 bridge', err);
    msg('MORPH v5 could not be installed just now. Check the connection, then try again.', true);
  }
})();
