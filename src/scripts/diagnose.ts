/**
 * Diagnose stepper (lazy chunk; loaded by the loader in components/sections/Diagnose.astro).
 *
 * The markup is complete without this file: machines and symptoms are <details>. Here we only
 * drive which <details> is open from the <button aria-pressed> tiles and chips, mirror that state
 * onto the diagram (likely parts get [data-on]) and announce it. `details[open]` stays the single
 * source of truth, so find-in-page, #hash links and the native `name` accordion all keep working.
 *
 * Lite machines (details[data-src]) carry only chips and short cards; their full panel (drawing +
 * check / try / stop) is fetched from /diagnose/<machine>.json on idle or when the machine is picked.
 */
type Details = HTMLDetailsElement;

const reduced = (): boolean => matchMedia('(prefers-reduced-motion: reduce)').matches;

export function init(root: HTMLElement, first?: Element | null): void {
  if (root.dataset.ready !== undefined) return;
  root.dataset.ready = '';
  const doc = document as Document & { startViewTransition?: (cb: () => void) => { finished: Promise<void>; skipTransition(): void } };
  const html = document.documentElement;
  const live = root.querySelector<HTMLElement>('[data-dx-live]');
  const $$ = <T extends Element>(sel: string, el: ParentNode = root): T[] => [...el.querySelectorAll<T>(sel)];
  const byId = (id: string | undefined): Details | null => {
    const el = id ? document.getElementById(id) : null;
    return el instanceof HTMLDetailsElement && root.contains(el) ? el : null;
  };
  let said = '';
  let vt: { skipTransition(): void } | undefined;

  /** Light up `parts` on a machine's drawing (none = assembled, nothing dimmed). */
  const paint = (m: Details, parts: string[]): void => {
    const svg = m.querySelector<SVGElement>('svg.diagram');
    if (!svg) return;
    if (parts.length) svg.dataset.highlight = parts.join(' ');
    else delete svg.dataset.highlight;
    svg.classList.toggle('is-exploded', parts.length > 0);
    for (const g of $$<SVGGElement>('[data-part]', svg)) g.toggleAttribute('data-on', parts.includes(g.dataset.part ?? ''));
  };

  const partsOf = (s: Details | null | undefined): string[] => (s?.dataset.parts ?? '').split(' ').filter(Boolean);

  /** Mirror details[open] onto buttons, drawing, accent and the live region. Idempotent. */
  const sync = (announce = true): void => {
    const m = root.querySelector<Details>('.dx-m[open]');
    if (!m) return;
    const s = m.querySelector<Details>('.dx-s[open]');
    for (const b of $$<HTMLButtonElement>('button[data-for]')) {
      const on = b.dataset.for === m.id || b.dataset.for === s?.id;
      b.setAttribute('aria-pressed', String(on));
    }
    const parts = partsOf(s);
    paint(m, parts);
    root.dataset.temp = m.dataset.temp ?? 'neutral';
    const key = s?.id ?? m.id;
    if (key === said) return;
    said = key;
    if (!announce || !live) return;
    const names = parts.map((p) => p.replace(/-/g, ' ')).join(', ');
    live.textContent = s
      ? `${s.dataset.title ?? s.dataset.label ?? ''}. Most likely: ${names}. What we check, what is safe to try and when to stop are below.`
      : `${m.dataset.label ?? ''}: ${$$('.dx-chip', m).length} symptoms. Pick one.`;
    history.replaceState(history.state, '', `#${key}`);
  };

  /** Open one <details>, close its siblings (the `name` attribute does this natively where supported). */
  const open = (d: Details, on = true): void => {
    if (on) for (const sib of $$<Details>(`details[name="${d.name}"]`)) if (sib !== d) sib.open = false;
    d.open = on;
  };

  const change = (kind: 'm' | 's', fn: () => void): void => {
    vt?.skipTransition();
    if (!doc.startViewTransition || reduced()) {
      fn();
      return;
    }
    root.dataset.vt = kind;
    html.classList.add('dx-vt');
    const t = doc.startViewTransition(fn);
    vt = t;
    void t.finished.finally(() => {
      if (vt !== t) return;
      html.classList.remove('dx-vt');
      delete root.dataset.vt;
    });
  };

  /** Swap a lite machine's plate and list for the full fragment (once). Resolves false if it failed. */
  const jobs = new WeakMap<Details, Promise<boolean>>();
  const hydrate = (m: Details): Promise<boolean> => {
    const src = m.dataset.src;
    const running = jobs.get(m);
    if (running || !src) return running ?? Promise.resolve(true);
    const job = fetch(src)
      .then((r) => (r.ok ? (r.json() as Promise<{ html: string }>) : Promise.reject(new Error(String(r.status)))))
      .then(({ html }) => {
        const t = document.createElement('template');
        t.innerHTML = html;
        const hadFocus = m.querySelector('.dx-out')?.contains(document.activeElement);
        for (const sel of ['.dx-plate', '.dx-out']) {
          const fresh = t.content.querySelector(sel);
          if (fresh) m.querySelector(sel)?.replaceWith(fresh);
        }
        delete m.dataset.src;
        delete m.dataset.offline;
        if (hadFocus) m.querySelector<HTMLElement>('.dx-empty a')?.focus();
        return true;
      })
      .catch(() => {
        jobs.delete(m);
        m.dataset.offline = ''; // CSS falls back to the plain list; the next pick retries
        return false;
      });
    jobs.set(m, job);
    return job;
  };

  /** Show a state by element id (a machine or one of its symptoms), fetching the machine first if it is lite. */
  const show = (id: string | undefined, toggle = false): void => {
    const el = id ? document.getElementById(id) : null;
    const m = el?.closest<Details>('.dx-m');
    if (!el || !m || !root.contains(m)) return;
    const isMachine = el === m;
    if (isMachine && m.open) return void hydrate(m);
    const d = byId(id);
    if (!d) return void hydrate(m).then((ok) => ok && byId(id) && show(id));
    change(isMachine ? 'm' : 's', () => {
      if (!isMachine && !m.open) open(m);
      open(d, isMachine || !toggle || !d.open);
      sync();
    });
    void hydrate(m);
  };

  root.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLElement>('button[data-for]');
    if (b && root.contains(b)) show(b.dataset.for, true);
  });

  // Opened by something else (find-in-page, a #hash link, no `name` support): keep everything in step.
  root.addEventListener(
    'toggle',
    (e) => {
      const d = e.target as Details;
      if (d.open && d.name) open(d);
      sync();
    },
    true,
  );

  // Arrow keys walk the tiles / chips of one group; Tab still reaches every button.
  root.addEventListener('keydown', (e) => {
    const b = (e.target as Element).closest<HTMLElement>('button[data-for]');
    const row = b?.closest('.dx-groups, .dx-chiprow');
    if (!b || !row) return;
    const all = $$<HTMLElement>('button[data-for]', row);
    const i = all.indexOf(b);
    const to = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: all.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    all[(to + all.length) % all.length]?.focus();
  });

  // Hover one likely part in the card (mouse only): isolate it on the drawing.
  const isolate = (e: PointerEvent): void => {
    if (e.pointerType !== 'mouse') return; // touch has no "out": a stray tap must not leave one part isolated
    const li = (e.target as Element).closest<HTMLElement>('.dx-parts li');
    const s = li?.closest<Details>('.dx-s');
    const m = s?.closest<Details>('.dx-m');
    if (!li || !s || !m) return;
    paint(m, e.type === 'pointerout' ? partsOf(s) : [li.dataset.part ?? '']);
  };
  root.addEventListener('pointerover', isolate);
  root.addEventListener('pointerout', isolate);

  said = (root.querySelector('.dx-m[open] .dx-s[open]') ?? root.querySelector('.dx-m[open]'))?.id ?? '';
  sync(false);

  // A click that arrived before this chunk did, or a deep link such as /#dx-dryer-not-heating.
  const b = first?.closest<HTMLElement>('button[data-for]');
  if (b) show(b.dataset.for, true);
  else if (location.hash.startsWith(`#${root.id}-`)) {
    show(location.hash.slice(1));
    root.scrollIntoView(); // the target may sit inside a closed <details>, which the browser cannot scroll to
  }
  else if (root.dataset.start) show(root.dataset.start); // inline="none": the start state is fetched too

  // Once the visitor first touches the section, fetch the remaining machines one at a time while the
  // browser is idle (never on Save-Data). Nothing is fetched or parsed during page load.
  const idle = (cb: () => void): void => {
    if ('requestIdleCallback' in window) requestIdleCallback(cb, { timeout: 3000 });
    else setTimeout(cb, 300);
  };
  const pump = (): void => {
    const m = root.querySelector<Details>('.dx-m[data-src]:not([data-offline])');
    if (m) void hydrate(m).then((ok) => ok && idle(pump));
  };
  const warm = (): void => {
    for (const t of ['pointerover', 'touchstart', 'focusin']) root.removeEventListener(t, warm);
    if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData !== true) idle(pump);
  };
  for (const t of ['pointerover', 'touchstart', 'focusin']) root.addEventListener(t, warm, { passive: true });
  if (first) warm();
}
