/**
 * Thermal plate renderer: raw WebGL2, one fullscreen triangle, one fragment shader.
 * Environment-agnostic: runs inside the OffscreenCanvas worker (gl.worker.ts) or, as a fallback,
 * on the main thread. It is driven by one message type so both paths share the same code.
 */
import { FRAG, VERT } from './shader';

export interface Msg {
  /** canvas to draw on (first message only) */
  c?: OffscreenCanvas | HTMLCanvasElement;
  /** backing-store size in device px */
  s?: [number, number];
  /** target mode: 0 cold, 1 heat (cross-blends over 600 ms) */
  m?: number;
  /** run / pause */
  r?: boolean;
  /** pointer position in plate uv (0..1, y up) */
  p?: [number, number];
}

const BLEND = 0.6; // s, COLD <-> HEAT
const FADE = 1.4; // s, poster -> live field
const FRAME = 30; // ms: draw at ~30 fps, the field is slow

/** `note(1)` after the first drawn frame, `note(0)` if WebGL2 is unavailable or the context is lost. */
export default function plate(note: (ok: 0 | 1) => void): (d: Msg) => void {
  let gl: WebGL2RenderingContext | null | undefined;
  let uR: WebGLUniformLocation | null, uU: WebGLUniformLocation | null, uP: WebGLUniformLocation | null;
  let raf = 0, last = 0, t = 0, m = -1, mt = 0, a = 0, px = 0.5, py = 0.5, ps = 0, pt = 0, live = 0, slow = 0;

  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
  };
  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    const ms = now - last;
    if (ms < FRAME || !gl) return;
    last = now;
    // A weak GPU (or software GL) gets a smaller backing store instead of a slow page.
    if (ms > 70 && ms < 500 && ++slow === 12 && gl.canvas.width > 320) size(gl.canvas.width * 0.75, gl.canvas.height * 0.75);
    const d = Math.min(ms, 100) / 1000;
    t += d;
    a = Math.min(1, a + d / FADE);
    m += Math.max(-d / BLEND, Math.min(d / BLEND, mt - m));
    ps += (pt - ps) * Math.min(1, d * 5);
    pt = Math.max(0, pt - d * 0.7);
    gl.uniform4f(uU, t, m, a * a * (3 - 2 * a), ps);
    gl.uniform2f(uP, px, py);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!live) note((live = 1));
  };
  const size = (w: number, h: number) => {
    if (!gl) return;
    gl.viewport(0, 0, (gl.canvas.width = w | 0), (gl.canvas.height = h | 0));
    gl.uniform2f(uR, w | 0, h | 0);
    slow = 0;
  };
  const init = (c: OffscreenCanvas | HTMLCanvasElement) => {
    gl = c.getContext('webgl2', { antialias: false, depth: false, powerPreference: 'low-power' }) as WebGL2RenderingContext | null;
    if (!gl) return note(0);
    const g = gl;
    const pr = g.createProgram();
    for (const [type, src] of [[g.VERTEX_SHADER, VERT], [g.FRAGMENT_SHADER, FRAG]] as const) {
      const sh = g.createShader(type)!;
      g.shaderSource(sh, src);
      g.compileShader(sh);
      g.attachShader(pr, sh);
    }
    g.linkProgram(pr);
    if (!g.getProgramParameter(pr, g.LINK_STATUS)) {
      gl = null;
      return note(0);
    }
    g.useProgram(pr);
    uR = g.getUniformLocation(pr, 'R');
    uU = g.getUniformLocation(pr, 'U');
    uP = g.getUniformLocation(pr, 'P');
    c.addEventListener('webglcontextlost', () => {
      stop();
      gl = null;
      note(0);
    });
  };

  return (d) => {
    if (d.c) init(d.c);
    if (d.m != null) {
      mt = d.m;
      if (m < 0) m = mt; // first mode: no blend
    }
    if (!gl) return;
    if (d.s) size(d.s[0], d.s[1]);
    if (d.p) {
      [px, py] = d.p;
      pt = 1;
    }
    if (d.r != null) {
      stop();
      if (d.r) {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    }
  };
}
