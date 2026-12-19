/**
 * A small WebGL2 runtime for one full-surface fragment shader. No dependencies.
 * It draws only when needed: paused off screen and on a hidden tab, one frame when motion is reduced.
 * `start` returns null when WebGL2 is not there or the shader fails; the caller then keeps its fallback.
 */
export type Uniform = number | [number, number] | [number, number, number];
export interface ShaderHandle {
  /** Set or change uniforms. Draws one frame when the loop is not running. */
  set(values: Record<string, Uniform>): void;
  /** Use an image as the texture `u_image`. Returns false when the browser refuses it (an image from another site without CORS). */
  image(source: TexImageSource): boolean;
  /** Run the animation loop, or stop it and keep the last frame. */
  play(on: boolean): void;
  destroy(): void;
}

const VERTEX = `#version 300 es
in vec2 p; out vec2 v_uv;
void main(){ v_uv = p * 0.5 + 0.5; gl_Position = vec4(p, 0.0, 1.0); }`;
/** More pixels than this per CSS pixel costs battery and shows nothing extra in a soft gradient. */
const MAX_DPR = 1.5;

export function start(canvas: HTMLCanvasElement, fragment: string): ShaderHandle | null {
  const gl = canvas.getContext('webgl2', { antialias: false, alpha: true, powerPreference: 'low-power' });
  if (!gl) return null;
  const compile = (type: number, source: string) => {
    const s = gl.createShader(type);
    if (!s) return null;
    gl.shaderSource(s, source);
    gl.compileShader(s);
    return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
  };
  const vs = compile(gl.VERTEX_SHADER, VERTEX);
  const fs = compile(gl.FRAGMENT_SHADER, fragment);
  const program = gl.createProgram();
  if (!vs || !fs || !program) return null;
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  // One triangle that covers the surface.
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(program, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const values: Record<string, Uniform> = {};
  let texture: WebGLTexture | null = null;
  let frame = 0, playing = false, visible = true, dead = false, time = 0, last = 0;

  const size = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
    const w = Math.max(1, Math.round(canvas.clientWidth * dpr)), h = Math.max(1, Math.round(canvas.clientHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    gl.viewport(0, 0, w, h);
  };
  const draw = () => {
    if (dead) return;
    size();
    gl.uniform1f(gl.getUniformLocation(program, 'u_time'), time);
    gl.uniform2f(gl.getUniformLocation(program, 'u_resolution'), canvas.width, canvas.height);
    for (const [name, v] of Object.entries(values)) {
      const u = gl.getUniformLocation(program, name);
      if (typeof v === 'number') gl.uniform1f(u, v);
      else if (v.length === 2) gl.uniform2f(u, v[0], v[1]);
      else gl.uniform3f(u, v[0], v[1], v[2]);
    }
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const tick = (now: number) => {
    frame = 0;
    if (!playing || !visible || dead) return;
    time += Math.min(now - (last || now), 100) / 1000; // a long pause does not make the animation jump
    last = now;
    draw();
    frame = requestAnimationFrame(tick);
  };
  const run = () => { if (playing && visible && !frame && !dead) { last = 0; frame = requestAnimationFrame(tick); } };
  const onVisibility = () => { visible = !document.hidden && inView; run(); };
  let inView = true;
  const io = typeof IntersectionObserver === 'function' ? new IntersectionObserver(([e]) => { inView = e.isIntersecting; onVisibility(); }) : null;
  io?.observe(canvas);
  const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(() => { if (!frame) draw(); }) : null;
  ro?.observe(canvas);
  document.addEventListener('visibilitychange', onVisibility);

  return {
    set(next) { Object.assign(values, next); if (!frame) draw(); },
    image(source) {
      try {
        texture ??= gl.createTexture();
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.uniform1i(gl.getUniformLocation(program, 'u_image'), 0);
        if (!frame) draw();
        return true;
      } catch { return false; }
    },
    play(on) { playing = on; if (on) run(); else if (frame) { cancelAnimationFrame(frame); frame = 0; } },
    destroy() {
      dead = true;
      if (frame) cancelAnimationFrame(frame);
      io?.disconnect(); ro?.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    },
  };
}

/** Reads CSS colors (tokens included) from an element as 0–1 RGB, so a shader follows brand and theme. */
export function readColors(el: HTMLElement, colors: string[]): [number, number, number][] {
  const probe = document.createElement('span');
  probe.style.display = 'none';
  el.appendChild(probe);
  const out = colors.map((c) => {
    probe.style.color = '';
    probe.style.color = c;
    const m = getComputedStyle(probe).color.match(/[\d.]+/g)?.map(Number) ?? [0, 0, 0];
    // "rgb(r, g, b)" is 0–255; "color(srgb r g b)" is already 0–1.
    const scale = getComputedStyle(probe).color.startsWith('color(') ? 1 : 255;
    return [m[0] / scale, m[1] / scale, m[2] / scale] as [number, number, number];
  });
  probe.remove();
  return out;
}
