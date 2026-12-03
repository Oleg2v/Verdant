#!/usr/bin/env node
// Generates the static icon set + default OG image from the placeholder mark (run: npm run icons).
// Outputs are committed in public/. Re-run when the real logo arrives.
import { mkdirSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';

const PAPER = '#F4F2ED';
const INK = '#121518';
const SIGNAL = '#FF6A2B';
const out = (p) => new URL(`../public/${p}`, import.meta.url);

// The mark on a 32-unit grid (same geometry as src/components/brand/LogoMark.astro).
const mark = (stroke = 1.75) =>
  `<rect x="3" y="6" width="17" height="23" rx="2.5" fill="${INK}"/>` +
  `<rect x="12.5" y="3" width="16.5" height="12" rx="2" fill="none" stroke="${INK}" stroke-width="${stroke}"/>` +
  `<circle cx="24.5" cy="24.5" r="3.5" fill="${SIGNAL}"/>`;

/** Square icon: mark centred on paper. pad = fraction of the canvas kept clear on each side. */
function iconSvg(size, pad) {
  const inner = size * (1 - 2 * pad);
  const s = inner / 32;
  const o = size * pad;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
<rect width="${size}" height="${size}" fill="${PAPER}"/>
<g transform="translate(${o} ${o}) scale(${s})">${mark()}</g></svg>`;
}

const png = (svg) => sharp(Buffer.from(svg)).png({ compressionLevel: 9, palette: true }).toBuffer();

const icons = {
  'apple-touch-icon.png': iconSvg(180, 0.14),
  'icon-192.png': iconSvg(192, 0.12),
  'icon-512.png': iconSvg(512, 0.12),
  'icon-512-maskable.png': iconSvg(512, 0.22),
};
for (const [name, svg] of Object.entries(icons)) writeFileSync(out(name), await png(svg));

// favicon.ico: ICO container holding 16, 32 and 48 px PNGs (transparent background).
const icoSizes = [16, 32, 48];
const pngs = await Promise.all(
  icoSizes.map((sz) =>
    png(`<svg xmlns="http://www.w3.org/2000/svg" width="${sz}" height="${sz}" viewBox="0 0 32 32">${mark(2)}</svg>`),
  ),
);
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(icoSizes.length, 4);
let offset = 6 + 16 * icoSizes.length;
const dir = icoSizes.map((sz, i) => {
  const e = Buffer.alloc(16);
  e.writeUInt8(sz === 256 ? 0 : sz, 0);
  e.writeUInt8(sz === 256 ? 0 : sz, 1);
  e.writeUInt8(0, 2);
  e.writeUInt8(0, 3);
  e.writeUInt16LE(1, 4);
  e.writeUInt16LE(32, 6);
  e.writeUInt32LE(pngs[i].length, 8);
  e.writeUInt32LE(offset, 12);
  offset += pngs[i].length;
  return e;
});
writeFileSync(out('favicon.ico'), Buffer.concat([header, ...dir, ...pngs]));

// Default OG image 1200x630: paper, hairline grid, mark, short brand. System sans (Inter if present).
// Only brand.short ("Repair Experts"): the full trade name depends on the HVAC licence (B&P §7027.1), a static image cannot.
const W = 1200;
const H = 630;
const cols = Array.from({ length: 13 }, (_, i) => 60 + i * 90)
  .map((x) => `<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="#CFCAC0" stroke-width="1"/>`)
  .join('');
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<rect width="${W}" height="${H}" fill="${PAPER}"/>${cols}
<line x1="0" y1="540" x2="${W}" y2="540" stroke="#CFCAC0"/>
<g transform="translate(60 70) scale(3.2)">${mark()}</g>
<text x="60" y="330" font-family="Inter Display, Inter, DejaVu Sans, sans-serif" font-weight="800" font-size="84" letter-spacing="-2" fill="${INK}">Appliance repair</text>
<text x="60" y="420" font-family="Inter Display, Inter, DejaVu Sans, sans-serif" font-weight="800" font-size="84" letter-spacing="-2" fill="${INK}">in San Diego.</text>
<text x="60" y="590" font-family="DejaVu Sans Mono, monospace" font-size="22" letter-spacing="3" fill="#4E555B">REPAIR EXPERTS · SAN DIEGO &amp; COASTAL NORTH COUNTY</text>
</svg>`;
mkdirSync(out('og'), { recursive: true });
writeFileSync(out('og/default.png'), await sharp(Buffer.from(og)).png({ compressionLevel: 9, palette: true }).toBuffer());
console.log('icons + og/default.png written to public/');
