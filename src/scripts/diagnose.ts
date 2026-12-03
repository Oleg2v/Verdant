/**
 * Diagnose stepper (lazy chunk; loaded by the loader in components/sections/Diagnose.astro).
 *
 * The markup is complete without this file: machines and symptoms are <details>. Here we only
 * drive which <details> is open from the <button aria-pressed> tiles and chips, mirror that state
 * onto the diagram (likely parts get [data-on]) and announce it. `details[open]` stays the single
 * source of truth, so find-in-page, #hash links and the native `name` accordion all keep working.
 *
 * Lite machines (details[data-src]) carry only chips and a short list; their full panel (drawing +
 * check / try / stop) is fetched from /diagnose/<machine>.json when the machine is picked (hovering or
 * focusing a tile only warms the HTTP cache; nothing is inserted until a pick).
 * Transitions are scoped to the section (Element.startViewTransition) and skipped on low-end or touch
 * devices, so a pick never pays for a whole-document snapshot (INP).
 */
type Details = HTMLDetailsElement;

const reduced = (): boolean => matchMedia('(prefers-reduced-motion: reduce)').matches;

export function init(root: HTMLElement, first?: Element | null): void {
  if (root.dataset.ready !== undefined) return;
  root.dataset.ready = '';
  type VT = { finished: Promise<void>; skipTransition(): void };
  const scoped = root as HTMLElement & { startViewTransition?: (cb: () => void) => VT };
  const cheap =
    (navigator.hardwareConcurrency ?? 8) <= 4 ||
    matchMedia('(pointer: coarse)').matches ||
    typeof scoped.startViewTransition !== 'function';
  const live = root.querySelector<HTMLElement>('[data-dx-live]');
  const $$ = <T extends Element>(sel: string, el: ParentNode = root): T[] => [...el.querySelectorAll<T>(sel)];
  const byId = (id: string | undefined): Details | null => {
    const el = id ? document.getElementById(id) : null;
    return el instanceof HTMLDetailsElement && root.contains(el) ? el : null;
  };
  let said = '';
  let vt: { skipTransition(): void } | undefined;

  const NS = 'http://www.w3.org/2000/svg';
  /** Light up `parts` on a machine's drawing (none = assembled, nothing dimmed); letter them A, B, C… like the cause list. */
  const paint = (m: Details, parts: string[]): void => {
    const svg = m.querySelector<SVGElement>('svg.diagram');
    if (!svg) return;
    if (parts.length) svg.dataset.highlight = parts.join(' ');
    else delete svg.dataset.highlight;
    svg.classList.toggle('is-exploded', parts.length > 0);
    for (const old of $$('.d-k', svg)) old.parentNode?.removeChild(old);
    for (const g of $$<SVGGElement>('[data-part]', svg)) {
      const i = parts.indexOf(g.dataset.part ?? '');
      g.toggleAttribute('data-on', i >= 0);
      const dot = g.querySelector<SVGCircleElement>('.d-d');
      if (i < 0 || !dot || parts.length < 2) continue;
      // The badge sits in the part's shape group, so it travels with the part when it explodes.
      const k = document.createElementNS(NS, 'g');
      k.setAttribute('class', 'd-k');
      k.setAttribute('aria-hidden', 'true');
      k.setAttribute('transform', `translate(${dot.getAttribute('cx')} ${dot.getAttribute('cy')})`);
      const c = document.createElementNS(NS, 'circle');
      c.setAttribute('r', '8.5');
      const t = document.createElementNS(NS, 'text');
      t.setAttribute('text-anchor', 'middle');
      t.setAttribute('dy', '0.35em');
      t.textContent = String.fromCharCode(65 + i);
      k.append(c, t);
      dot.parentNode?.appendChild(k);
    }
  };

  const partsOf = (s: Details | null | undefined): string[] => (s?.dataset.parts ?? '').split(' ').filter(Boolean);

  /**
   * Mirror details[open] onto buttons, drawing, accent and the live region. Idempotent.
   * Only a pick by the visitor (`user`) writes the #hash.
   */
  const sync = (announce = true, user = false): void => {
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
    if (user) history.replaceState(history.state, '', `#${key}`);
  };

  /** Open one <details>, close its siblings (the `name` attribute does this natively where supported). */
  const open = (d: Details, on = true): void => {
    if (on) for (const sib of $$<Details>(`details[name="${d.name}"]`)) if (sib !== d) sib.open = false;
    d.open = on;
  };

  const change = (kind: 'm' | 's', fn: () => void): void => {
    vt?.skipTransition();
    if (cheap || reduced()) {
      fn();
      return;
    }
    root.dataset.vt = kind;
    root.classList.add('dx-vt');
    const t = scoped.startViewTransition!(fn);
    vt = t;
    void t.finished.finally(() => {
      if (vt !== t) return;
      root.classList.remove('dx-vt');
      delete root.dataset.vt;
    });
  };

  /** Swap a lite machine's chips, plate and list for the full fragment (once). Resolves false if it failed. */
  const jobs = new WeakMap<Details, Promise<boolean>>();
  const hydrate = (m: Details): Promise<boolean> => {
    const src = m.dataset.src;
    const running = jobs.get(m);
    if (running || !src) return running ?? Promise.resolve(true);
    const yieldNow = (): Promise<void> =>
      (globalThis as { scheduler?: { yield?: () => Promise<void> } }).scheduler?.yield?.() ?? new Promise((r) => setTimeout(r, 0));
    const job = fetch(src)
      .then((r) => (r.ok ? (r.json() as Promise<{ html: string }>) : Promise.reject(new Error(String(r.status)))))
      .then(async ({ html }) => {
        const t = document.createElement('template');
        t.innerHTML = html;
        const hadFocus = m.querySelector('.dx-out')?.contains(document.activeElement);
        // One insertion per task, so no single frame carries the whole panel.
        for (const sel of ['.dx-chips', '.dx-plate', '.dx-out']) {
          const fresh = t.content.querySelector(sel);
          if (fresh) m.querySelector(sel)?.replaceWith(fresh);
          await yieldNow();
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
  const show = (id: string | undefined, toggle = false, user = false): void => {
    const el = id ? document.getElementById(id) : null;
    const m = el?.closest<Details>('.dx-m');
    if (!el || !m || !root.contains(m)) return;
    const isMachine = el === m;
    if (isMachine && m.open) return void hydrate(m);
    const d = byId(id);
    if (!d) return void hydrate(m).then((ok) => ok && byId(id) && show(id, false, user));
    change(isMachine ? 'm' : 's', () => {
      if (!isMachine && !m.open) open(m);
      open(d, isMachine || !toggle || !d.open);
      sync(true, user);
    });
    void hydrate(m);
  };

  root.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLElement>('button[data-for]');
    if (b && root.contains(b)) show(b.dataset.for, true, true);
  });

  // Hover / focus on a machine tile: warm that machine's fragment in the HTTP cache (immutable, versioned).
  const warmed = new Set<string>();
  const warm = (e: Event): void => {
    const b = (e.target as Element).closest<HTMLElement>('.dx-tile[data-for]');
    const src = b && document.getElementById(b.dataset.for ?? '')?.dataset.src;
    if (!src || warmed.has(src) || (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return;
    warmed.add(src);
    void fetch(src, { priority: 'low' } as RequestInit).catch(() => warmed.delete(src));
  };
  root.addEventListener('pointerover', warm, { passive: true });
  root.addEventListener('focusin', warm);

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
  if (b) show(b.dataset.for, true, true);
  else if (location.hash.startsWith(`#${root.id}-`)) {
    show(location.hash.slice(1));
    root.scrollIntoView(); // the target may sit inside a closed <details>, which the browser cannot scroll to
  } else if (root.dataset.start) {
    // inline="none": apply the start state silently (no transition, no announcement, no #hash).
    // A visitor who picked HEAT in the hero starts on the range.
    const heat = document.documentElement.dataset.temp === 'heat' ? root.querySelector<Details>(`#${root.id}-range`) : null;
    const id = heat ? (heat.querySelector<HTMLElement>('.dx-list li[id], .dx-s')?.id ?? heat.id) : root.dataset.start;
    const m = document.getElementById(id)?.closest<Details>('.dx-m');
    if (m)
      void hydrate(m).then((ok) => {
        const d = byId(id);
        if (!ok || !d) return;
        open(m);
        if (d !== m) open(d);
        said = d.id;
        sync(false);
      });
  }
}
