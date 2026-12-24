"""Rebuilds brand/*.svg. Needs: pip install fonttools brotli. Run from the repository root."""
import sys
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont as I
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
R='src/static/fonts/'
nr=I(TTFont(R+'newsreader-latin-wght-normal.woff2'),{'wght':600})
hg=I(TTFont(R+'hanken-grotesk-latin-wght-normal.woff2'),{'wght':500})
def t(f,s,x,y,size,tr=0):
    k=size/f['head'].unitsPerEm; gs=f.getGlyphSet(); c=f.getBestCmap(); out=''
    for ch in s:
        g=c[ord(ch)]; p=SVGPathPen(gs,ntos=lambda v:f'{v:.2f}'.rstrip('0').rstrip('.')); gs[g].draw(TransformPen(p,(k,0,0,-k,x,y))); out+=p.getCommands(); x+=gs[g].width*k+tr
    return out,x-tr
STEM='M14 8H56a28 28 0 0 1 0 56H34V92H14ZM34 26V46H55a10 10 0 0 0 0-20Z'
LEG='M40 69H70L79.2 75.5 87 92 69.5 89.5Z'
def mark(a,b): return f'<path fill="{a}" fill-rule="evenodd" d="{STEM}"/><path fill="{b}" d="{LEG}"/>'
def w(n,vb,body): open('brand/'+n+'.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" role="img" aria-label="Rida Content Marketing">{body}</svg>\n')
P,B,W,K='#35132f','#2540d8','#ffffff','#f6c7cf'
r,x1=t(nr,'Rida',112,63,74,-.5); c,x2=t(hg,'Content Marketing',114,90,20.5,.1)
W1=round(max(x1,x2)+6)
for n,a,b in(('logo',P,B),('logo-reversed',W,K),('logo-mono',P,P)):
    w(n,f'0 0 {W1} 100',mark(a,b)+f'<path fill="{a}" d="{r}{c}"/>')
r,x1=t(nr,'Rida',0,0,74,-.5); c,x2=t(hg,'Content Marketing',0,0,20.5,.1)
r,_=t(nr,'Rida',120-x1/2,178,74,-.5); c,_=t(hg,'Content Marketing',120-x2/2,208,20.5,.1)
w('logo-stacked','0 0 240 222',f'<g transform="translate(70 8)">{mark(P,B)}</g><path fill="{P}" d="{r}{c}"/>')
w('mark','0 0 100 100',mark(P,B)); w('mark-reversed','0 0 100 100',mark(W,K))
w('app-icon','0 0 100 100',f'<rect width="100" height="100" rx="20" fill="{P}"/><g transform="translate(21 20) scale(.6)">{mark(W,K)}</g>')
