# Fonts (SIL Open Font License 1.1)

| File | Family (CSS) | Source | Modification |
|---|---|---|---|
| `field-sans-var.woff2` | **Field Sans** (`--font-sans`) | Mona Sans 2.000, `MonaSans[wdth,wght].ttf` from github.com/google/fonts `ofl/monasans` (upstream github.com/github/mona-sans) | Axis clamp `wdth` 87.5–112.5, `wght` 300–800; latin subset (Basic Latin + typographic punctuation + Spanish accents); hinting dropped; woff2. **Renamed** to "Field Sans" because Mona Sans carries the Reserved Font Name "Mona" (OFL §3: a Modified Version may not use the RFN). |
| `geist-mono-var.woff2` | **Geist Mono** (`--font-mono`) | Geist Mono, `GeistMono[wght].ttf` from github.com/google/fonts `ofl/geistmono` (upstream github.com/vercel/geist-font) | Axis clamp `wght` 400–600; same latin subset; woff2. No RFN, name kept. |

Licences: `OFL-MonaSans.txt`, `OFL-GeistMono.txt` (copied verbatim; copyright name records inside the font files are untouched).

Regenerate (only when the charset or axes change; outputs are committed):

```bash
pip install "fonttools[woff]" brotli
python3 scripts/fonts/subset-fonts.py path/to/MonaSans[wdth,wght].ttf path/to/GeistMono[wght].ttf
```
