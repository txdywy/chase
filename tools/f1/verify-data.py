#!/usr/bin/env python3
"""Check pinned circuit sources and produce small inline-outline data for the garage."""
from pathlib import Path
from hashlib import sha256
from math import hypot
import csv,re,json,sys
base=Path(__file__).resolve().parents[2]/'public/f1'
checks={'Monza':5793,'Silverstone':5891,'Shanghai':5451,'Spa':7004}
lines={}
for name,official in checks.items():
    file=base/'data'/f'{name}.csv'
    with file.open() as f: rows=[list(map(float,r)) for r in csv.reader(s for s in f if s.strip() and not s.lstrip().startswith('#'))]
    length=sum(hypot(a[0]-b[0],a[1]-b[1]) for a,b in zip(rows,rows[1:]+rows[:1]))
    assert abs(length/official-1)<.002,name
    print(name,len(rows),round(length,3),sha256(file.read_bytes()).hexdigest())
    pts=[(p[0],-p[1]) for p in rows[::max(1,len(rows)//65)]]
    xs,ys=zip(*pts); xa,ya=min(xs),min(ys)
    ratio=min(28/(max(xs)-xa),19/(max(ys)-ya))
    dx=(32-(max(xs)-xa)*ratio)/2;dy=(23-(max(ys)-ya)*ratio)/2
    lines[name]=" ".join(f'{(x-xa)*ratio+dx:.1f},{(y-ya)*ratio+dy:.1f}' for x,y in pts)
dst=base/'src'/'outlines.js'
out='// Derived from the pinned TUM/OSM CSV layouts; see sources.html.\nexport default '+json.dumps(lines,separators=(',',':'))+';\n'
if '--check' in sys.argv: assert dst.read_text()==out, 'Garage outlines out of date'
else: dst.write_text(out)
