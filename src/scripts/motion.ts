/**
 * Client-side gates for motion and heavy effects (doc 06 §7.1, doc 07 §4.2/§5, doc 10 §4.6).
 * Import from a component <script>:  import { onInteractionOrIdle, heavyEffectsAllowed } from '../../scripts/motion';
 *
 * Rules (performance law):
 * - WebGL / heavy JS starts only after the first interaction or ~5 s idle, never under
 *   prefers-reduced-motion or Save-Data, and never while the page is being prerendered.
 * - Everything decorative must already look finished without JS (CSS fallback state).
 */

export const prefersReducedMotion = (): boolean => matchMedia('(prefers-reduced-motion: reduce)').matches;

export const saveData = (): boolean =>
  (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;

/** WebGL plates, canvas loops, large lazy modules. */
export const heavyEffectsAllowed = (): boolean => !prefersReducedMotion() && !saveData();

/** Run `cb` once the page is actually shown (not during a speculation-rules prerender). */
export function afterActivation(cb: () => void): void {
  if ((document as Document & { prerendering?: boolean }).prerendering) {
    document.addEventListener('prerenderingchange', () => cb(), { once: true });
  } else {
    cb();
  }
}

/**
 * Run `cb` on the first user interaction or after `idleMs` (default 5 s) of idle time,
 * whichever comes first; never during prerender. Returns a cancel function.
 */
export function onInteractionOrIdle(cb: () => void, idleMs = 5000): () => void {
  let done = false;
  let timer = 0;
  const events = ['pointerdown', 'keydown', 'touchstart', 'scroll', 'wheel'] as const;
  const fire = () => {
    if (done) return;
    done = true;
    cancel();
    cb();
  };
  const cancel = () => {
    window.clearTimeout(timer);
    for (const e of events) window.removeEventListener(e, fire);
  };
  afterActivation(() => {
    if (done) return;
    for (const e of events) window.addEventListener(e, fire, { once: true, passive: true });
    timer = window.setTimeout(() => {
      if ('requestIdleCallback' in window) window.requestIdleCallback(fire, { timeout: 2000 });
      else fire();
    }, idleMs);
  });
  return () => {
    done = true;
    cancel();
  };
}
