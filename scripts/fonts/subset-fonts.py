#!/usr/bin/env python3
"""
Subset + axis-clamp the two site fonts and write woff2 files into src/assets/fonts/.

  python3 scripts/fonts/subset-fonts.py <MonaSans[wdth,wght].ttf> <GeistMono[wght].ttf>

Needs: pip install "fonttools[woff]>=4.60" brotli   (run manually when fonts change;
the outputs are committed, so the site build never needs Python).

Sources (SIL OFL 1.1, fetched 2026-12-03):
  Mona Sans   https://github.com/google/fonts/tree/main/ofl/monasans   (wdth 75-125, wght 200-900)
  Geist Mono  https://github.com/google/fonts/tree/main/ofl/geistmono  (wght 100-900)

Licence note: Mona Sans carries the Reserved Font Name "Mona". A modified version (our
subset + axis clamp) must not use that name, so the internal family is renamed to
"Field Sans" (name table + fvar instance names). Geist Mono has no RFN; it keeps its name.
Copyright and licence strings (name IDs 0, 13, 14) are kept verbatim.
"""
import io
import sys
from pathlib import Path

from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools import subset

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "src" / "assets" / "fonts"

# Basic Latin + typographic punctuation + symbols used in copy and spec labels,
# + Spanish accents (Peñasquitos; possible Spanish edition, doc 06 §11).
CHARS = "".join(chr(c) for c in range(0x20, 0x7F))
CHARS += "".join(chr(c) for c in (0x00A0, 0x2009))  # nbsp, thin space
CHARS += (
    "©®™°·×±½§"
    "–—‘’“”•…″"
    "←↑→↓−"
    "áéíóúüñÁÉÍÓÚÜÑ¿¡"
)

# Mona Sans ships kern+mark (GPOS) and case/tnum/liga/... (GSUB). Kerning on a 2-axis
# variable font is the largest table (~29 KB of the file); it stays, display type needs it.
LAYOUT_FEATURES = ["kern", "liga", "ccmp", "locl", "mark", "mkmk", "tnum", "case"]


def reload(font: TTFont) -> TTFont:
    """Round-trip through bytes: the instancer leaves lazily-loaded gvar data that the
    subsetter cannot index (KeyError on Geist Mono)."""
    buf = io.BytesIO()
    font.save(buf)
    buf.seek(0)
    return TTFont(buf)


def subset_font(font: TTFont) -> TTFont:
    font = reload(font)
    opts = subset.Options()
    opts.layout_features = LAYOUT_FEATURES
    opts.name_IDs = ["*"]
    opts.name_languages = ["*"]
    opts.notdef_outline = True
    opts.glyph_names = False
    opts.hinting = False  # variable TT hinting is useless on the web, saves bytes
    opts.desubroutinize = True
    opts.drop_tables += ["DSIG"]
    s = subset.Subsetter(options=opts)
    s.populate(text=CHARS)
    s.subset(font)
    return font


def rename(font: TTFont, old_family: str, new_family: str, old_ps: str, new_ps: str) -> None:
    keep = {0, 13, 14}  # copyright, licence, licence URL: verbatim
    for rec in font["name"].names:
        if rec.nameID in keep:
            continue
        try:
            s = rec.toUnicode()
        except UnicodeDecodeError:
            continue
        n = s.replace(old_family, new_family).replace(old_ps, new_ps)
        if n != s:
            rec.string = n


def build_field_sans(src: Path) -> Path:
    font = TTFont(src)
    font = instancer.instantiateVariableFont(
        font, {"wdth": (87.5, 112.5), "wght": (300, 800)}, updateFontNames=False
    )
    font = subset_font(font)
    rename(font, "Mona Sans", "Field Sans", "MonaSans", "FieldSans")
    # the default instance moved from wght 200 (ExtraLight) to 300 (Light): fix the labels
    name = font["name"]
    for nid, val in {1: "Field Sans", 2: "Regular", 4: "Field Sans Light", 6: "FieldSans-Light",
                     3: "2.000;GTHB;FieldSans-Light", 16: "Field Sans", 17: "Light"}.items():
        name.setName(val, nid, 3, 1, 0x409)
        name.setName(val, nid, 1, 0, 0)
    # belt and braces: anything still saying "Mona" outside copyright/licence must go
    for rec in font["name"].names:
        if rec.nameID in (0, 13, 14):
            continue
        if "Mona" in rec.toUnicode():
            rec.string = rec.toUnicode().replace("Mona", "Field")
    font.flavor = "woff2"
    out = OUT / "field-sans-var.woff2"
    font.save(out)
    return out


def build_geist_mono(src: Path) -> Path:
    font = TTFont(src)
    font = instancer.instantiateVariableFont(font, {"wght": (400, 600)}, updateFontNames=False)
    font = subset_font(font)
    font.flavor = "woff2"
    out = OUT / "geist-mono-var.woff2"
    font.save(out)
    return out


def report(path: Path) -> None:
    f = TTFont(path)
    axes = {a.axisTag: (a.minValue, a.maxValue) for a in f["fvar"].axes} if "fvar" in f else {}
    fam = f["name"].getDebugName(16) or f["name"].getDebugName(1)
    print(f"{path.relative_to(ROOT)}  {path.stat().st_size:,} B  family={fam!r}  axes={axes}  glyphs={len(f.getGlyphOrder())}")


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    OUT.mkdir(parents=True, exist_ok=True)
    report(build_field_sans(Path(sys.argv[1])))
    report(build_geist_mono(Path(sys.argv[2])))
