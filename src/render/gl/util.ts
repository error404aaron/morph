/** Minimal WebGL 2 helpers: programs, textures, framebuffers. */
export type GL = WebGL2RenderingContext;

export function compile(gl: GL, type: number, src: string, name: string): WebGLShader {
  const s = gl.createShader(type);
  if (!s) throw new Error('createShader failed');
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) {
    const log = gl.getShaderInfoLog(s);
    gl.deleteShader(s);
    throw new Error(`${name} shader: ${log}`);
  }
  return s;
}

export interface Program {
  prog: WebGLProgram;
  u: Record<string, WebGLUniformLocation | null>;
}

export function program(gl: GL, vs: string, fs: string, name: string, attribs: string[] = []): Program {
  const p = gl.createProgram();
  if (!p) throw new Error('createProgram failed');
  const v = compile(gl, gl.VERTEX_SHADER, vs, name + '.vs');
  const f = compile(gl, gl.FRAGMENT_SHADER, fs, name + '.fs');
  gl.attachShader(p, v);
  gl.attachShader(p, f);
  attribs.forEach((a, i) => gl.bindAttribLocation(p, i, a));
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) {
    throw new Error(`${name} link: ${gl.getProgramInfoLog(p)}`);
  }
  gl.deleteShader(v);
  gl.deleteShader(f);
  const u: Record<string, WebGLUniformLocation | null> = {};
  const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) as number;
  for (let i = 0; i < n; i++) {
    const info = gl.getActiveUniform(p, i);
    if (info) u[info.name.replace(/\[0\]$/, '')] = gl.getUniformLocation(p, info.name);
  }
  return { prog: p, u };
}

/** v10.9: a set of programs built in two passes: first every compile and link is started, and only then is any result asked
 *  for. Asking makes the browser wait for that one program, so asking late lets a driver with several compiler threads use
 *  them. `ready` (KHR_parallel_shader_compile) says whether finish() would wait. */
export interface PendingPrograms<K extends string> { ready: () => boolean; finish: () => Record<K, Program>; drop: () => void }
export function startPrograms<K extends string>(gl: GL, src: Record<K, [vs: string, fs: string, name: string]>): PendingPrograms<K> {
  const ext = gl.getExtension('KHR_parallel_shader_compile') as { COMPLETION_STATUS_KHR: number } | null;
  const all = (Object.entries(src) as [K, [string, string, string]][]).map(([k, [vs, fs, name]]) => {
    const p = gl.createProgram()!, mk = (type: number, text: string) => { const sh = gl.createShader(type)!; gl.shaderSource(sh, text); gl.compileShader(sh); gl.attachShader(p, sh); return sh; };
    const v = mk(gl.VERTEX_SHADER, vs), f = mk(gl.FRAGMENT_SHADER, fs);
    gl.linkProgram(p);
    return { k, p, v, f, name };
  });
  return {
    ready: () => !ext || all.every((a) => gl.getProgramParameter(a.p, ext.COMPLETION_STATUS_KHR) === true || gl.isContextLost()),
    drop: () => { for (const a of all) { gl.deleteShader(a.v); gl.deleteShader(a.f); gl.deleteProgram(a.p); } },
    finish: () => {
      const out = {} as Record<K, Program>;
      for (const a of all) {
        if (!gl.getProgramParameter(a.p, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error(`${a.name}: ${gl.getShaderInfoLog(a.v) || gl.getShaderInfoLog(a.f) || gl.getProgramInfoLog(a.p)}`);
        gl.deleteShader(a.v); gl.deleteShader(a.f);
        const u: Program['u'] = {}, n = gl.getProgramParameter(a.p, gl.ACTIVE_UNIFORMS) as number;
        for (let i = 0; i < n; i++) { const info = gl.getActiveUniform(a.p, i); if (info) u[info.name.replace(/\[0\]$/, '')] = gl.getUniformLocation(a.p, info.name); }
        out[a.k] = { prog: a.p, u };
      }
      return out;
    },
  };
}

export function texture(gl: GL, w: number, h: number, linear: boolean, data: ArrayBufferView | null = null, internal: number = gl.RGBA8, format: number = gl.RGBA): WebGLTexture {
  const t = gl.createTexture();
  if (!t) throw new Error('createTexture failed');
  gl.bindTexture(gl.TEXTURE_2D, t);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, linear ? gl.LINEAR : gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, linear ? gl.LINEAR : gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texImage2D(gl.TEXTURE_2D, 0, internal, w, h, 0, format, gl.UNSIGNED_BYTE, data);
  return t;
}

export interface Target {
  fb: WebGLFramebuffer;
  tex: WebGLTexture[];
  w: number;
  h: number;
}

/** Framebuffer with `count` RGBA8 colour attachments (MRT when count > 1). */
export function target(gl: GL, w: number, h: number, linear: boolean, count = 1): Target {
  const fb = gl.createFramebuffer();
  if (!fb) throw new Error('createFramebuffer failed');
  gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
  const tex: WebGLTexture[] = [];
  const bufs: number[] = [];
  for (let i = 0; i < count; i++) {
    const t = texture(gl, w, h, linear);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + i, gl.TEXTURE_2D, t, 0);
    tex.push(t);
    bufs.push(gl.COLOR_ATTACHMENT0 + i);
  }
  gl.drawBuffers(bufs);
  const st = gl.checkFramebufferStatus(gl.FRAMEBUFFER);
  if (st !== gl.FRAMEBUFFER_COMPLETE && !gl.isContextLost()) throw new Error('framebuffer incomplete: 0x' + st.toString(16));
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  return { fb, tex, w, h };
}

export function freeTarget(gl: GL, t: Target | null): void {
  if (!t) return;
  gl.deleteFramebuffer(t.fb);
  t.tex.forEach((x) => gl.deleteTexture(x));
}
