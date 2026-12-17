# Draws the Aktiv! favicon (A plus a 12-degree slanted yellow "!") from TikTok Sans C800 outlines.
# Usage: python make_icon.py site/assets/fonts/TikTokSans-C800.ttf 30 site/app/icon.svg
import sys
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen
f = TTFont(sys.argv[1]); gs = f.getGlyphSet(); cmap = f.getBestCmap()
def glyph(ch):
    n = cmap[ord(ch)]; p = SVGPathPen(gs); gs[n].draw(p); b = BoundsPen(gs); gs[n].draw(b)
    return p.getCommands(), b.bounds, gs[n].width
A, Ab, Aw = glyph("A"); X, Xb, Xw = glyph("!")
print("A", Ab, Aw, "!", Xb, Xw)
SLANT = 0.21           # tan(12°): the "!" leans forward
GAP = float(sys.argv[2]) if len(sys.argv) > 2 else 40   # font units between A and !
# Lay out in font units: A from its left edge; ! after A's right edge + gap. Slant the ! about its baseline.
ax = -Ab[0]
xx = ax + Ab[2] + GAP - Xb[0]
top = max(Ab[3], Xb[3]); bot = min(Ab[1], Xb[1])
# width of the group, including the slant's overhang at the top of the !
right = xx + Xb[2] + SLANT * Xb[3]
w = right; h = top - bot
S = 64; pad = 0.14 * S     # 64-unit icon, glyphs fill ~72%
scale = min((S - 2*pad) / w, (S - 2*pad) / h)
ox = (S - w*scale) / 2; oy = (S + h*scale) / 2 + bot*scale   # baseline y
svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {S} {S}">
  <rect width="{S}" height="{S}" rx="14" fill="#0A0A09"/>
  <g transform="translate({ox:.2f} {oy:.2f}) scale({scale:.5f} {-scale:.5f})">
    <path fill="#F4F2EA" transform="translate({ax:.1f} 0)" d="{A}"/>
    <path fill="#FFD21F" transform="translate({xx:.1f} 0) matrix(1 0 {SLANT} 1 0 0)" d="{X}"/>
  </g>
</svg>'''
open(sys.argv[3], "w").write(svg)
