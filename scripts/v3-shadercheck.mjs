// Compile and link every v3 shader program in headless Chromium (WebGL 2) and print all errors at once.
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { buildSync } from 'esbuild';
const r = buildSync({ entryPoints: ['src/render/v3/shaders.ts'], bundle: true, format: 'iife', globalName: 'S', write: false });
const code = r.outputFiles[0].text;
const browser = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const page = await browser.newPage();
await page.setContent('<canvas></canvas>');
await page.addScriptTag({ content: code });
const res = await page.evaluate(() => {
  const gl = document.querySelector('canvas').getContext('webgl2');
  const S = window.S;
  const pairs = [['background', 'FULLSCREEN_VS', 'BACKGROUND_FS'], ['body', 'BODY_VS', 'BODY_FS'], ['particle', 'PARTICLE_VS', 'PARTICLE_FS'], ['trail', 'PARTICLE_VS', 'TRAIL_FS'], ['solid', 'FULLSCREEN_VS', 'SOLID_FS'], ['down', 'FULLSCREEN_VS', 'DOWN_FS'], ['blur', 'FULLSCREEN_VS', 'BLUR_FS'], ['composite', 'FULLSCREEN_VS', 'COMPOSITE_FS']];
  const out = [];
  for (const [n, v, f] of pairs) {
    const p = gl.createProgram();
    for (const [t, src, k] of [[gl.VERTEX_SHADER, S[v], v], [gl.FRAGMENT_SHADER, S[f], f]]) {
      const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) out.push(`${n} ${k}: ${gl.getShaderInfoLog(s)}`);
      gl.attachShader(p, s);
    }
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) out.push(`${n} link: ${gl.getProgramInfoLog(p)}`);
  }
  return out;
});
console.log(res.length ? res.join('\n') : 'all v3 shaders compile and link');
await browser.close();
process.exit(res.length ? 1 : 0);
