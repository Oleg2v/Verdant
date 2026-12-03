/**
 * Copy tokens for content JSON (home.json `_conventions`). Server-side only.
 *
 *   {{fact:KEY}}            client fact -> <Fact k="KEY" /> (preview chip / production error)
 *   {{if:KEY|YES|NO}}       boolean fact: true -> YES, false -> NO, null -> the fact chip
 *   {{claim:KEY|TEXT}}      owner-attested policy (business.json policies.*): true -> TEXT, false -> nothing,
 *                           null -> preview: TEXT marked "awaiting confirmation" (dashed underline); production: error
 *   {{brand.name}} {{brand.short}} {{serviceRegion.short}} {{serviceRegion.long}}
 *   {{run:NAME}}            a value a script fills in; rendered as an empty <span data-run="NAME">
 *   [label](/path/)         internal link
 *   [label](https://…)      external link (sources): rendered with rel="noopener"
 *   "\n\n"                  paragraph break (see paragraphs())
 *
 * Variants ({ default, hvac }) pick 'hvac' when hvacEnabled(). `requires` gates whole objects.
 * Render with src/components/ui/Copy.astro; plainText() gives the JSON-LD form (null while a fact is missing).
 */
import { brand, fact, FACT_LABELS, factValue, hvacEnabled, IS_PREVIEW, MissingFactError, serviceRegion, smsEnabled, type FactKey } from './facts';

export type Variant<T> = T | { default: T; hvac?: T };

export interface Requires {
  facts?: string[] | undefined;
  /** Boolean policy facts that must be true (production). Preview renders, marked unconfirmed. */
  claims?: string[] | undefined;
  feature?: 'hvac' | undefined;
  sms?: boolean | undefined;
  mode?: 'preview' | undefined;
}

const isVariant = <T>(v: Variant<T>): v is { default: T; hvac?: T } =>
  typeof v === 'object' && v !== null && !Array.isArray(v) && 'default' in v;

/** Resolve a { default, hvac } variant (or pass a plain value through). */
export function pick<T>(v: Variant<T>): T {
  if (isVariant(v)) return hvacEnabled() && v.hvac !== undefined ? v.hvac : v.default;
  return v;
}

export function isFactKey(k: string): k is FactKey {
  return k in FACT_LABELS;
}

/**
 * Should an object with this `requires` gate render? Facts: always in preview (chips show), and in
 * production only when every fact exists (never throws). feature hvac / sms / mode preview as named.
 */
export function allowed(o: { requires?: Requires | undefined } | null | undefined): boolean {
  const r = o?.requires;
  if (!r) return true;
  if (r.feature === 'hvac' && !hvacEnabled()) return false;
  if (r.sms && !smsEnabled()) return false;
  if (r.mode === 'preview' && !IS_PREVIEW) return false;
  if (r.claims?.length && !IS_PREVIEW && !r.claims.every((k) => isFactKey(k) && factValue(k) === true)) return false;
  if (r.facts?.length && !IS_PREVIEW) return r.facts.every((k) => isFactKey(k) && factValue(k) !== null);
  return true;
}

/** True when every listed fact is known (for JSON-LD eligibility). */
export function factsKnown(keys: readonly string[] | undefined): boolean {
  return !keys?.length || keys.every((k) => isFactKey(k) && factValue(k) !== null);
}

export type Seg =
  | { t: 'text'; v: string }
  | { t: 'fact'; k: FactKey }
  | { t: 'run'; name: string }
  | { t: 'link'; href: string; label: string; external?: boolean }
  /** Policy claim not yet confirmed (preview only): render the text, marked. */
  | { t: 'claim'; k: FactKey; segs: Seg[] };

const TOKEN = /\{\{(fact|if|run|claim):([^}]+)\}\}|\{\{(brand\.(?:name|short)|serviceRegion\.(?:short|long))\}\}|\[([^\]]+)\]\(((?:\/|https?:\/\/)[^)\s]*)\)/g;

function constant(key: string): string {
  switch (key) {
    case 'brand.name':
      return brand.name;
    case 'brand.short':
      return brand.short;
    case 'serviceRegion.short':
      return serviceRegion.short;
    default:
      return serviceRegion.long;
  }
}

/** Parse one copy string into render segments. */
export function parse(s: string): Seg[] {
  const out: Seg[] = [];
  const text = (v: string) => {
    if (!v) return;
    const last = out[out.length - 1];
    if (last?.t === 'text') last.v += v;
    else out.push({ t: 'text', v });
  };
  let i = 0;
  for (const m of s.matchAll(TOKEN)) {
    text(s.slice(i, m.index));
    i = (m.index ?? 0) + m[0].length;
    const [, kind, body, constKey, linkLabel, href] = m;
    if (constKey) text(constant(constKey));
    else if (linkLabel && href) out.push({ t: 'link', href, label: linkLabel, ...(href.startsWith('/') ? {} : { external: true }) });
    else if (kind === 'run' && body) out.push({ t: 'run', name: body });
    else if (kind === 'fact' && body && isFactKey(body)) out.push({ t: 'fact', k: body });
    else if (kind === 'if' && body) {
      const [key = '', yes = '', no = ''] = body.split('|');
      if (!isFactKey(key)) continue;
      const v = factValue(key);
      if (v === true) out.push(...parse(yes));
      else if (v === false) out.push(...parse(no));
      else out.push({ t: 'fact', k: key });
    } else if (kind === 'claim' && body) {
      const bar = body.indexOf('|');
      const key = body.slice(0, bar);
      const said = body.slice(bar + 1);
      if (!isFactKey(key)) continue;
      const v = factValue(key);
      if (v === true) for (const seg of parse(said)) seg.t === 'text' ? text(seg.v) : out.push(seg);
      else if (v === null) {
        if (!IS_PREVIEW) throw new MissingFactError(key);
        out.push({ t: 'claim', k: key, segs: parse(said) });
      }
    }
  }
  text(s.slice(i));
  return out;
}

/** Split on blank lines (paragraphs). */
export function paragraphs(s: string): string[] {
  return s.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
}

/** Plain text (JSON-LD, aria-label). null while any fact in it is missing: never a placeholder. */
export function plainText(s: string): string | null {
  let out = '';
  for (const seg of parse(s)) {
    if (seg.t === 'text') out += seg.v;
    else if (seg.t === 'link') out += seg.label;
    else if (seg.t === 'run' || seg.t === 'claim') return null;
    else {
      if (factValue(seg.k) === null) return null;
      out += fact(seg.k);
    }
  }
  return out.replace(/\s+/g, ' ').trim();
}

/** Plain text for attributes in preview too: missing facts print as their [LABEL] token (preview only). */
export function attrText(s: string): string {
  const flat = (segs: Seg[]): string =>
    segs
      .map((seg) =>
        seg.t === 'text' ? seg.v : seg.t === 'link' ? seg.label : seg.t === 'run' ? '' : seg.t === 'claim' ? flat(seg.segs) : fact(seg.k),
      )
      .join('');
  return flat(parse(s)).replace(/\s+/g, ' ').trim();
}
