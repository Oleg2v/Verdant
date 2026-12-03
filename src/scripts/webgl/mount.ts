/**
 * Thermal plate mount (doc 06 §7, doc 07 §5.3, doc 10 §4.6). Imported by ThermalPlate.astro.
 *
 * On load it only keeps the plate's data-mode in sync (the CSS poster cross-fades with it):
 *   - window 'thermal:mode' CustomEvent, detail { mode: 'cold' | 'heat' }
 *   - the [data-mode] attribute of the wrapped hero diagram (or of the `data-for` selector)
 * WebGL starts only after the first interaction or ~5 s idle, never under reduced motion or
 * Save-Data, never during prerender. It renders in an OffscreenCanvas worker when it can, and
 * pauses when off-screen, when the tab is hidden, or when the visitor presses "Pause motion"
 * (WCAG 2.2.2; remembered in localStorage). Any failure leaves the CSS poster in place.
 */
import { heavyEffectsAllowed, onInteractionOrIdle } from '../motion';
// One built file serves both paths: it is the worker script, and (fallback) a module for the main thread.
import glUrl from './gl.worker?worker&url';
import type plate from './plate';
import type { Msg } from './plate';

export type ThermalMode = 'cold' | 'heat';
declare global {
  interface WindowEventMap {
    /** Hero COLD | HEAT toggle -> thermal plate. */
    'thermal:mode': CustomEvent<{ mode: ThermalMode }>;
  }
}

const KEY = 'thermal-motion';
const MAX_DPR = 1.5;
const store = (v?: string): string | null => {
  try {
    if (v) localStorage.setItem(KEY, v);
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
};

function mount(el: HTMLElement): void {
  const canvas = el.querySelector('canvas');
  const btn = el.querySelector('button');
  if (!canvas || !btn) return;
  let send: ((d: Msg) => void) | undefined;
  let booted = false, seen = false, running = false, paused = store() === 'off', rect: DOMRect | null = null;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');

  // ---- mode sync (cheap, runs at load)
  const setMode = (mode: string | undefined) => {
    if (mode !== 'cold' && mode !== 'heat') return;
    el.dataset.mode = mode;
    send?.({ m: mode === 'heat' ? 1 : 0 });
  };
  const src = el.dataset.for ? document.querySelector<HTMLElement>(el.dataset.for) : el.querySelector<HTMLElement>('[data-mode]');
  if (src) {
    new MutationObserver(() => setMode(src.dataset.mode)).observe(src, { attributes: true, attributeFilter: ['data-mode'] });
    setMode(src.dataset.mode);
  }
  window.addEventListener('thermal:mode', (e) => setMode(e.detail?.mode));

  // ---- deferred WebGL
  const update = () => {
    const on = seen && !document.hidden && !paused && !reduce.matches;
    if (on === running) return;
    running = on;
    send?.({ r: on });
  };
  const fail = () => {
    send = undefined;
    canvas.remove();
    btn.hidden = true;
  };
  const move = (e: PointerEvent) => {
    if (!running) return;
    rect ??= canvas.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = 1 - (e.clientY - rect.top) / rect.height;
    if (x > -0.2 && x < 1.2 && y > -0.2 && y < 1.2) send?.({ p: [x, y] });
  };
  const boot = async () => {
    if (booted) return;
    booted = true;
    const dpr = Math.min(devicePixelRatio || 1, MAX_DPR);
    const px = (): [number, number] => [Math.round(canvas.clientWidth * dpr), Math.round(canvas.clientHeight * dpr)];
    const note = (ok: 0 | 1) => (ok ? el.setAttribute('data-live', '') : fail());
    try {
      const first: Msg = { s: px(), m: el.dataset.mode === 'heat' ? 1 : 0 };
      if ('transferControlToOffscreen' in canvas && 'Worker' in window) {
        const off = canvas.transferControlToOffscreen();
        const worker = new Worker(glUrl, { type: 'module' });
        worker.onmessage = (e: MessageEvent<0 | 1>) => note(e.data);
        worker.onerror = fail;
        worker.postMessage({ ...first, c: off }, [off]);
        send = (d) => worker.postMessage(d);
      } else {
        // No OffscreenCanvas (Safari < 16.4): same renderer on the main thread. A plain dynamic
        // import() of './plate' would pull in Vite's preload helper (~0.6 KB gz) for nothing.
        await import(/* @vite-ignore */ glUrl);
        const run = (window as unknown as { thermalPlate: typeof plate }).thermalPlate(note);
        send = run;
        run({ ...first, c: canvas });
      }
    } catch {
      return fail();
    }
    let ready = false;
    new ResizeObserver(() => {
      rect = null;
      if (ready) send?.({ s: px() });
      ready = true;
    }).observe(canvas);
    new IntersectionObserver(([e]) => {
      seen = !!e?.isIntersecting;
      rect = null;
      update();
    }).observe(canvas);
    document.addEventListener('visibilitychange', update);
    reduce.addEventListener('change', update);
    if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
      window.addEventListener('pointermove', move, { passive: true });
      window.addEventListener('scroll', () => (rect = null), { passive: true });
    }
  };

  if (!heavyEffectsAllowed()) return;
  // Boot only when armed (first interaction or ~5 s idle) AND the plate is on or near the screen, and
  // never inside the input task that armed it (the setup cost must not land in that interaction).
  let armed = false;
  let near = false;
  const tryBoot = () => {
    if (armed && near && !paused && !booted) setTimeout(() => void boot(), 0);
  };
  new IntersectionObserver(
    ([e]) => {
      near = !!e?.isIntersecting;
      tryBoot();
    },
    { rootMargin: '200px 0px' },
  ).observe(el);
  onInteractionOrIdle(() => {
    armed = true;
    btn.hidden = false;
    btn.setAttribute('aria-pressed', String(paused));
    btn.addEventListener('click', () => {
      paused = !paused;
      btn.setAttribute('aria-pressed', String(paused));
      btn.title = paused ? 'Play background' : 'Pause background';
      store(paused ? 'off' : 'on');
      if (paused || booted) update();
      else tryBoot();
    });
    tryBoot();
  });
}

document.querySelectorAll<HTMLElement>('[data-thermal-plate]').forEach(mount);
