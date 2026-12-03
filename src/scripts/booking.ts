/**
 * Booking funnel enhancer (doc 06 §8.3), ≤ 8 KB gz. Never loaded on page load, except on /book/:
 *  - the sheet: src/components/booking/BookingSheet.astro imports it on first intent (hover, focus
 *    or tap on any [data-book] trigger, or a `book:open` event), fetches the form from /book/ and
 *    calls mount();
 *  - /book/ (or any page with an inline form): enhance() runs on load.
 *
 * Adds to the plain form (src/components/forms/BookingForm.astro): 3 steps with Back/Next, inline
 * errors (aria-invalid + aria-describedby), the brand combobox (ARIA 1.2), symptom chips per machine,
 * the ZIP service-area hint, photo resize (≤ 1600 px JPEG, EXIF dropped), sessionStorage
 * persistence, prefill, and submit: preview builds stop at an honest "nothing was sent" state;
 * production POSTs FormData to /api/lead (Accept: application/json) and keeps values on failure.
 */
import { openNow } from './open-now';

export interface Detail {
  machine?: string;
  brand?: string;
  symptom?: string;
  source?: string;
}
export interface Booking {
  prefill(d: Detail): void;
  show(focus: boolean): void;
}

type Field = HTMLInputElement & HTMLTextAreaElement;
type Saved = { v?: Record<string, string[]>; s?: number };

const KEY = 'bk:v1';
const SKIP = new Set(['company_website', 'sms_consent', 'sms_consent_text_v', 'page']);
const norm = (s = '') =>
  s
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
const load = (): Saved => {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) || '{}') as Saved;
  } catch {
    return {};
  }
};
const store = (o: Saved | null) => {
  try {
    if (o) sessionStorage.setItem(KEY, JSON.stringify(o));
    else sessionStorage.removeItem(KEY);
  } catch {
    /* storage disabled: the form still works, it just forgets on reload */
  }
};

const RULES: Record<string, (v: string) => string> = {
  machine: (v) => (v ? '' : 'Choose the machine that needs the repair.'),
  zip: (v) => (/^\d{5}$/.test(v) ? '' : 'Enter the 5-digit ZIP code where the machine is.'),
  name: (v) => (v.trim() ? '' : 'Enter your name.'),
  phone: (v) =>
    /^[2-9]\d\d[2-9]\d{6}$/.test(v.replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '')) ? '' : 'Enter a 10-digit US mobile number.',
  email: (v) => (!v.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Check the email address, or leave it blank.'),
};

/** The controller lives on the element, so a second copy of this module (the sheet bundle) reuses it. */
type BkForm = HTMLFormElement & { bk?: Booking };

export function enhance(form: BkForm, sheet?: HTMLDialogElement): Booking {
  if (form.bk) return form.bk;

  const q = <T extends Element = HTMLElement>(s: string) => form.querySelector<T>(s)!;
  const qa = <T extends Element = HTMLElement>(s: string) => [...form.querySelectorAll<T>(s)];
  const field = (n: string) => form.elements.namedItem(n) as Field;
  const machine = () => (form.elements.namedItem('machine') as RadioNodeList).value;
  const steps = qa('[data-step]');
  const last = steps.length;
  const zips = JSON.parse(form.dataset.zips || '{}') as Record<string, string>;
  const scroller = sheet?.querySelector<HTMLElement>('[data-bk-body]');
  const counter = sheet?.querySelector<HTMLElement>('[data-bk-count]');
  const [back, next, send] = ['back', 'next', 'send'].map((k) => q<HTMLButtonElement>(`[data-bk-${k}]`)) as [
    HTMLButtonElement,
    HTMLButtonElement,
    HTMLButtonElement,
  ];
  const alertBox = q('[data-bk-alert]');
  const done = q('[data-bk-done]');
  let step = 1;
  let photo: Blob | null = null;
  let sending = false;

  form.noValidate = true;
  form.dataset.enhanced = '';

  // ------------------------------------------------------------ persistence
  const save = () => {
    const v: Record<string, string[]> = {};
    for (const [k, x] of new FormData(form)) if (typeof x === 'string' && !SKIP.has(k)) (v[k] ??= []).push(x);
    store({ v, s: step });
  };

  // ------------------------------------------------------------ validation
  const check = (el: Field, show = true): boolean => {
    const key = el.dataset.v ?? '';
    const msg = RULES[key]?.(key === 'machine' ? machine() : el.value) ?? '';
    if (show || !msg) {
      q(`#${key === 'machine' ? 'bk-machine' : el.id}-err`).textContent = msg;
      for (const x of key === 'machine' ? qa('[data-v=machine]') : [el])
        msg ? x.setAttribute('aria-invalid', 'true') : x.removeAttribute('aria-invalid');
    }
    return !msg;
  };
  /** Validate a step; with `show`, print errors and focus the first invalid field. */
  const valid = (n: number, show = true): boolean => {
    let first: Field | undefined;
    const seen = new Set<string>();
    for (const el of qa<Field>(`[data-step="${n}"] [data-v]`)) {
      if (seen.has(el.dataset.v!)) continue;
      seen.add(el.dataset.v!);
      if (!check(el, show)) first ??= el;
    }
    if (first && show) first.focus();
    return !first;
  };

  // ------------------------------------------------------------ steps
  const go = (n: number, focus = true) => {
    step = n;
    steps.forEach((s, i) => s.toggleAttribute('data-active', i + 1 === n));
    for (const li of qa('[data-rail]')) {
      const k = Number(li.dataset.rail);
      li.toggleAttribute('data-done', k < n);
      if (k === n) li.firstElementChild!.setAttribute('aria-current', 'step');
      else li.firstElementChild!.removeAttribute('aria-current');
    }
    back.hidden = n === 1;
    next.hidden = n === last;
    send.hidden = n !== last;
    if (counter) counter.textContent = `Step 0${n} / 0${last}`;
    if (focus) {
      q(`#bk-s${n}-t`).focus({ preventScroll: true });
      if (scroller) scroller.scrollTop = 0;
      else if (form.getBoundingClientRect().top < 0) form.scrollIntoView();
    }
    save();
  };
  /** Move to step n only if every earlier step is valid; otherwise land on the first broken one. */
  const to = (n: number): boolean => {
    for (let k = 1; k < n; k++)
      if (!valid(k, false)) {
        if (k !== step) go(k, false);
        valid(k);
        return false;
      }
    go(n);
    return true;
  };

  // ------------------------------------------------------------ machine, chips, ZIP
  const onMachine = (clear: boolean) => {
    const m = machine();
    form.dataset.temp = q(`#bk-m-${m || 'x'}`)?.closest<HTMLElement>('[data-temp]')?.dataset.temp ?? 'neutral';
    for (const g of qa('[data-machine]')) g.hidden = g.dataset.machine !== m;
    q('.bk-syms__empty').hidden = !!m;
    if (clear)
      for (const c of qa<HTMLInputElement>('.bk-sym input:checked'))
        if (c.closest<HTMLElement>('[data-machine]')!.dataset.machine !== m) c.checked = false;
  };
  const zipHint = () => {
    const z = field('zip').value;
    const ok = /^\d{5}$/.test(z);
    const area = zips[z];
    q('[data-zip=in]').hidden = !(ok && area);
    q('[data-zip=out]').hidden = !ok || !!area;
    q('[data-zip-area]').textContent = `${z} · ${area ?? ''}`;
    q('[data-zip-code]').textContent = z;
  };

  // ------------------------------------------------------------ brand combobox (ARIA 1.2)
  const brand = field('brand');
  const lb = q<HTMLUListElement>('#bk-brand-lb');
  const names = [...(form.querySelector('datalist')?.options ?? [])].map((o) => o.value);
  let items: string[] = [];
  let act = -1;
  let esc = false;
  brand.removeAttribute('list');
  for (const [k, v] of Object.entries({
    role: 'combobox',
    'aria-autocomplete': 'list',
    'aria-expanded': 'false',
    'aria-controls': lb.id,
  }))
    brand.setAttribute(k, v);
  const list = (open: boolean) => {
    lb.hidden = !open;
    brand.setAttribute('aria-expanded', String(open));
    if (!open) {
      act = -1;
      brand.removeAttribute('aria-activedescendant');
    }
  };
  const draw = () => {
    const t = brand.value.trim().toLowerCase();
    items = names.filter((n, i) => !t || n.toLowerCase().includes(t) || i === names.length - 1);
    lb.replaceChildren(
      ...items.map((n, i) => {
        const li = document.createElement('li');
        li.id = `bk-brand-o${i}`;
        li.setAttribute('role', 'option');
        li.setAttribute('aria-selected', String(i === act));
        li.textContent = n;
        return li;
      }),
    );
    list(items.length > 0 && !(items.length === 2 && items[0] === brand.value));
  };
  const pick = (v: string) => {
    brand.value = v;
    list(false);
    save();
  };
  brand.addEventListener('input', () => {
    act = -1;
    draw();
  });
  brand.addEventListener('focus', draw);
  brand.addEventListener('blur', () => list(false));
  brand.addEventListener('keydown', (e) => {
    const k = e.key;
    if (k === 'ArrowDown' || k === 'ArrowUp') {
      e.preventDefault();
      if (lb.hidden) draw();
      act = (act + (k === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
      [...lb.children].forEach((li, i) => li.setAttribute('aria-selected', String(i === act)));
      brand.setAttribute('aria-activedescendant', `bk-brand-o${act}`);
      lb.children[act]?.scrollIntoView({ block: 'nearest' });
    } else if (k === 'Enter' && act >= 0 && !lb.hidden) {
      e.preventDefault();
      pick(items[act]!);
    } else if (k === 'Escape' && !lb.hidden) {
      e.preventDefault();
      list(false);
      esc = true;
      setTimeout(() => (esc = false));
    }
  });
  lb.addEventListener('pointerdown', (e) => e.preventDefault());
  lb.addEventListener('click', (e) => {
    const li = (e.target as Element).closest('li');
    if (li) pick(li.textContent!);
  });
  // The sheet must not close when Esc only meant "close the brand list".
  sheet?.addEventListener('cancel', (e) => esc && e.preventDefault());

  // ------------------------------------------------------------ photo (resize on the client)
  const file = field('photos');
  const picked = q('[data-bk-pick]');
  const thumb = q<HTMLImageElement>('[data-bk-thumb]');
  const unpick = () => {
    file.value = '';
    photo = null;
    picked.hidden = true;
  };
  file.addEventListener('change', async () => {
    const f = file.files?.[0];
    photo = null;
    picked.hidden = !f;
    thumb.hidden = true;
    if (!f) return;
    q('[data-bk-fname]').textContent = f.name;
    try {
      const bmp = await createImageBitmap(f);
      const draw = (max: number) => {
        const k = Math.min(1, max / Math.max(bmp.width, bmp.height));
        const c = document.createElement('canvas');
        c.width = Math.round(bmp.width * k);
        c.height = Math.round(bmp.height * k);
        c.getContext('2d')!.drawImage(bmp, 0, 0, c.width, c.height);
        return c;
      };
      thumb.src = draw(112).toDataURL('image/jpeg', 0.7);
      thumb.hidden = false;
      photo = await new Promise<Blob | null>((r) => draw(1600).toBlob(r, 'image/jpeg', 0.8));
    } catch {
      /* not decodable here (e.g. HEIC outside Safari): the original file is sent as is */
    }
  });
  q('[data-bk-unpick]').addEventListener('click', () => {
    unpick();
    file.focus();
  });

  // ------------------------------------------------------------ done / reset
  const finish = () => {
    const sum = q('[data-bk-sum]');
    sum.replaceChildren();
    const row = (k: string, v?: string) => {
      if (!v) return;
      const dt = document.createElement('dt');
      const dd = document.createElement('dd');
      dt.textContent = k;
      dd.textContent = v;
      sum.append(dt, dd);
    };
    const text = (sel: string) => q(sel)?.closest('label')?.textContent?.trim();
    const zip = field('zip').value;
    row('Machine', text(`#bk-m-${machine()}`));
    row('Brand', brand.value.trim());
    row('Symptoms', qa<HTMLInputElement>('.bk-sym input:checked').map((c) => c.value).join(', '));
    row('Notes', field('details').value.trim().slice(0, 140));
    row('ZIP', zips[zip] ? `${zip} · ${zips[zip]}` : zip);
    row('Time', text('[name=preferred_window]:checked'));
    row('Photo', picked.hidden ? '' : q('[data-bk-fname]').textContent!);
    row('Name', field('name').value.trim());
    row('Mobile', field('phone').value.trim());
    row('Email', field('email').value.trim());
    form.dataset.done = '';
    done.hidden = false;
    if (counter) counter.textContent = '';
    q('[data-bk-close]').hidden = !sheet;
    q('[data-bk-done-title]').focus({ preventScroll: true });
    if (scroller) scroller.scrollTop = 0;
    else form.scrollIntoView();
    store(null);
  };
  const again = () => {
    form.reset();
    unpick();
    delete form.dataset.done;
    done.hidden = alertBox.hidden = true;
    for (const el of qa('[aria-invalid]')) el.removeAttribute('aria-invalid');
    for (const el of qa('.bk-err')) el.textContent = '';
    onMachine(false);
    zipHint();
  };

  // ------------------------------------------------------------ events
  form.addEventListener('input', (e) => {
    const el = e.target as Field;
    if (el.name === 'zip') {
      el.value = el.value.replace(/\D/g, '').slice(0, 5);
      zipHint();
    }
    if (el.name === 'machine') onMachine(true);
    if (el.getAttribute('aria-invalid')) check(el);
    if (el.type !== 'file') save();
  });
  form.addEventListener('focusout', (e) => {
    const el = e.target as Field;
    if (el.dataset.v && el.type !== 'radio' && el.value) check(el);
  });
  form.addEventListener('click', (e) => {
    const t = e.target as Element;
    const rail = t.closest<HTMLElement>('[data-rail]');
    if (t.closest('[data-bk-back]')) go(step - 1);
    else if (t.closest('[data-bk-next]')) to(step + 1);
    else if (t.closest('[data-bk-again]')) {
      again();
      go(1);
    } else if (rail && t.closest('a')) {
      e.preventDefault();
      const n = Number(rail.dataset.rail);
      if (n < step) go(n);
      else if (n > step) to(n);
    }
  });
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (sending) return;
    if (step < last) return void to(step + 1); // Enter in an early step means "Next"
    for (let k = 1; k <= last; k++)
      if (!valid(k, false)) {
        if (k !== step) go(k, false);
        return void valid(k);
      }
    q<HTMLInputElement>('[data-bk-page]').value = location.pathname;
    if (form.hasAttribute('data-preview')) return finish(); // preview: honest, nothing leaves the browser
    sending = true;
    alertBox.hidden = true;
    send.setAttribute('aria-disabled', 'true');
    try {
      const fd = new FormData(form);
      if (photo) fd.set('photos', photo, 'model-tag.jpg');
      const r = await fetch(form.action, { method: 'POST', body: fd, headers: { accept: 'application/json' } });
      if (!r.ok) throw new Error(String(r.status));
      finish();
    } catch {
      alertBox.hidden = false;
    } finally {
      sending = false;
      send.removeAttribute('aria-disabled');
    }
  });

  // ------------------------------------------------------------ start (restore the session)
  const saved = load();
  for (const el of form.elements as unknown as Iterable<Field>) {
    const v = saved.v?.[el.name];
    if (!v || el.type === 'file' || el.type === 'hidden' || SKIP.has(el.name)) continue;
    if (el.type === 'radio' || el.type === 'checkbox') el.checked = v.includes(el.value);
    else el.value = v[0] ?? '';
  }
  step = Math.min(Math.max(1, saved.s ?? 1), last);
  for (let k = 1; k < step; k++) if (!valid(k, false)) step = k;
  onMachine(false);
  zipHint();
  openNow();

  const ctl: Booking = {
    prefill(d) {
      if ('done' in form.dataset) again();
      const m = d.machine && q<HTMLInputElement>(`[name=machine][value="${CSS.escape(d.machine.replace(/-repair$/, ''))}"]`);
      if (m) {
        m.checked = true;
        step = 1;
      }
      onMachine(true);
      if (d.brand) brand.value = names.find((n) => norm(n) === norm(d.brand)) ?? d.brand;
      const s = norm(d.symptom);
      if (s) {
        const hit = qa<HTMLInputElement>(`.bk-sym[data-machine="${machine()}"] input`).find(
          (c) => norm(c.value) === s || c.dataset.id === d.symptom || norm(c.dataset.id).endsWith(s),
        );
        if (hit) hit.checked = true;
        else if (!field('details').value) field('details').value = d.symptom!;
      }
      if (d.source) q<HTMLInputElement>('[data-bk-source]').value = d.source;
      save();
    },
    show: (focus) => go(step, focus),
  };
  form.bk = ctl;
  return ctl;
}

/** Sheet: move the form fetched from /book/ into the dialog (once), then enhance it. */
export function mount(sheet: HTMLDialogElement, html: string): Booking {
  const body = sheet.querySelector<HTMLElement>('[data-bk-body]')!;
  let form = body.querySelector<HTMLFormElement>('form[data-bk-form]');
  if (!form) {
    const f = new DOMParser().parseFromString(html, 'text/html').querySelector('form[data-bk-form]');
    if (!f) throw new Error('booking form missing');
    form = document.adoptNode(f) as HTMLFormElement;
    body.replaceChildren(form);
  }
  return enhance(form, sheet);
}

// BookingSheet's loader imports this file as a standalone bundle (?worker&url: a plain import() would
// ship Vite's preload helper on every page) and reads the API here. On /book/ the page script has
// already set it, so the loader reuses that copy instead of downloading the bundle.
declare global {
  interface Window {
    bkBooking?: { enhance: typeof enhance; mount: typeof mount };
  }
}
window.bkBooking ??= { enhance, mount };
