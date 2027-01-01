// Convention cars, set q: artwork and trim, from photographs of each car. Emblems and banners are drawn for this game, lettering is plain type.
import {STRIDE} from './mesh.js?v=5';
import {clubTools} from './roadclub.js?v=5';
import {range,facing} from './road21forms.js?v=1';
import {recoat,sift,alike} from './road100-fine.js?v=1';
import {TRIM as FOUR} from './roadconv-d.js?v=2';
import {studio,redline,branded,glazed,several} from './roadconv-kit.js?v=2';

const BARE='#c9cfd5';
const mix=(a,b,t)=>a+(b-a)*t,unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t));
const rect=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]],poly=pts=>(m,l)=>{m(...pts[0]);for(const p of pts.slice(1))l(...p);l(...pts[0]);};
const every=(p,f)=>p.every(f),all=(p,x0,x1,y0,y1,d0,d1)=>every(p,([x,y,d])=>x>=x0&&x<=x1&&y>=y0&&y<=y1&&d>=d0&&d<=d1);
const within=([x,y,d],x0,x1,y0,y1,d0,d1)=>x>=x0&&x<=x1&&y>=y0&&y<=y1&&d>=d0&&d<=d1;
const T={turn:-Math.PI/2};
// Points of a star, for the prints that are scattered with them.
const star=(x,y,r,turn=0,k=.42,n=5)=>range(n*2,t=>{const i=Math.round(t*n*2),a=Math.PI/2+turn+i*Math.PI/n,q=i%2?r*k:r;return [x+q*Math.cos(a),y+q*Math.sin(a)];}).slice(0,-1);
// Squares of a chequered field inside whatever has been clipped.
const cheq=(fill,x0,y0,x1,y1,s,a,b)=>{fill(b,...rect(x0,y0,x1,y1));for(let i=0;x0+i*s<x1;i++)for(let j=0;y0+j*s<y1;j++)if((i+j)%2)fill(a,...rect(x0+i*s,y0+j*s,x0+(i+1)*s+.001,y0+(j+1)*s+.001));};
// What hangs from a hinge is turned about it by the base car's own numbers: written down before the points are thinned out.
const hang=(ctx,y,d,flag=7.5)=>{const {g,G,hero,frame}=ctx;if(!frame)return;const [a,b]=frame;if(hero)for(let i=a;i<b;i++){const o=i*STRIDE;g.v[o+13]=0;g.v[o+14]=y;g.v[o+15]=G.z0+d;g.v[o+16]=flag;}ctx.frame=[0,0];};

// A ribbon with a width at every point [x, y, w], smooth and tapering.
const ribbon=(pts,k=8)=>{
 const n=pts.length,P=i=>pts[Math.max(0,Math.min(n-1,i))],at=(i,f)=>[0,1,2].map(j=>{const [p,q,r,z]=[P(i-1),P(i),P(i+1),P(i+2)].map(v=>v[j]);return .5*(2*q+(r-p)*f+(2*p-5*q+4*r-z)*f*f+(3*q-p-3*r+z)*f**3);}),L=[],R=[],line=[];
 for(let i=0;i<n-1;i++)for(let j=0;j<k;j++)line.push(at(i,j/k));line.push(pts[n-1]);
 line.forEach(([x,y,w],i)=>{const a=line[Math.max(0,i-1)],b=line[Math.min(line.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,h=Math.max(.0005,w/2);L.push([x-(b[1]-a[1])/l*h,y+(b[0]-a[0])/l*h]);R.push([x+(b[1]-a[1])/l*h,y-(b[0]-a[0])/l*h]);});
 return [...L,...R.reverse()];
};

// The same with a round head, as the drops between flames have.
const drop=l=>{const [[x,y,w],[a,b]]=l,q=Math.hypot(a-x,b-y)||1,ux=(x-a)/q*w/2,uy=(y-b)/q*w/2;return ribbon([...[[1,.02],[.92,.40],[.70,.72],[.38,.93]].map(([k,h])=>[x+ux*k,y+uy*k,w*h]),...l]);};

// ---- the short sleeper tractor ----
const FIVE={count:5,width:.0400,lip:.020,twist:0,dish:.060,hub:true,polished:true,taper:[1.28,.98,.92,1.10],cap:'#b9bbbd',tone:'#dfe1e2'};
const CV={front:.710,wb:4.190,half:3.109,y:.6};
// o: deck [colour, material name] or 'paint', wing 'chrome' or a colour, mirror, bars (the grille), wings (colour of the mudguards), roof (colour of the
// sleeper's top and of all that the print cannot reach), frame (what is painted of the chassis), plate [text, ground, ink], panel (the bumper's middle)
const convoy=o=>(ctx,kit,tools)=>{
 const {g,G,paint,PAINT,dz,hero,close,hi,far,twin}=ctx,{C,METAL,lin,grid,enamel}=kit,{shop,letters}=clubTools(kit),{rod,box,drum}=shop(ctx),face=facing(g,grid);
 const bright=[[.78,.78,.79],C(.13,.92,.50)],satin=C(.42,.1,.35),gloss=C(.16,.05,.89),ink=[.010,.011,.012],cast=[[.40,.405,.39],C(.40,.62,.25)],F=[0,0,-1],U=[0,1,0],B=[0,0,1],O=[1,0,0];
 const white=c=>alike(c,[.84,.84,.80]),mat={bright,cast,paint:[paint,PAINT],white:[[.86,.86,.83],enamel],black:[ink,gloss]},of=k=>mat[k]||[lin(k),enamel];
 const crate=([x0,x1,y0,y1,d0,d1],[c,m],r=.014)=>{const w=x1-x0;if(!hi)return g.box((x0+x1)/2,(y0+y1)/2,dz((d0+d1)/2),w,y1-y0,d1-d0,c,m);g.loft([[d0,w-r*2,y0+r,y1-r],[d0+r,w,y0,y1],[d1-r,w,y0,y1],[d1,w-r*2,y0+r,y1-r]].map(([d,w,bot,top])=>({x:(x0+x1)/2,z:dz(d),w,bot,top,e:12})),{seg:hero?16:close?12:8,sub:1,c,m});};
 // the bonnet runs almost level on the casting: its front end, and the grille with it, stands taller
 {const [a,b]=ctx.frame,up=d=>.130*(1-smooth((d-.25)/1.70));for(let k=a*STRIDE;k<b*STRIDE;k+=STRIDE){const y=g.v[k+1];if(y>.64)g.v[k+1]=y+(y-.64)/.72*up(g.v[k+2]-G.z0);}}
 hang(ctx,.640,.150);
 // out: the slab over the rear wheels with its coupling, the wing on its feet, the letters on the bumper
 sift(ctx,0,(p,c)=>every(p,([x,y,d])=>d>4.035&&d<5.52&&y>1.04&&y<1.30)||every(p,([x,y,d])=>x<.561&&y>.63&&y<1.07&&d>4.06&&d<5.45)||every(p,([x,y,d])=>y>2.165&&d>3.02&&d<3.96&&(y>2.2005||x<.52&&c[4]>.05))||c[4]<.5&&every(p,([x,y,d])=>x<.17&&y>.40&&y<.50&&d<.10)||alike(c.slice(0,3),[.86,.030,.022]));
 // (the skin of the bonnet was laid inside out, which no print would take)
 for(let k=0;k<g.v.length;k+=STRIDE)if(g.v[k+1]>1.25&&g.v[k+2]-G.z0<1.92&&g.v[k+4]<-.10&&white(g.v.slice(k+6,k+9)))for(let j=3;j<6;j++)g.v[k+j]*=-1;
 // the cab, the bonnet and the cowl are all of one paint now; the tail is of metal
 for(let k=0;k<g.v.length;k+=STRIDE){const c=g.v.slice(k+6,k+9);if(!white(c))continue;const x=Math.abs(g.v[k]),y=g.v[k+1],d=g.v[k+2]-G.z0;
  const line=y>.6&&y<2.0&&x>1.03&&d>3.0&&d<4.0,to=line?[o.line?lin(o.line):paint.map(v=>v*.3),enamel]:d>5.3?of(o.tail||'bright'):[paint,PAINT];
  for(let j=0;j<3;j++)g.v[k+6+j]=to[0][j];for(let j=0;j<4;j++)g.v[k+9+j]=to[1][j];}
 if(o.bars)recoat(ctx,0,([x,y,d],c,m)=>d<.36&&d>.02&&y>.62&&y<1.50&&x<.415&&!(x<.013)&&m[2]>.8&&(x<.40||y<1.3),...of(o.bars));
 if(o.wings)recoat(ctx,0,([x,y,d],c)=>x>.49&&d<1.36&&y<1.03&&alike(c,paint),...of(o.wings));
 if(o.nose)recoat(ctx,0,([x,y,d],c)=>d<.21&&y<1.56&&x<.49&&alike(c,paint),...of(o.nose));
 if(o.roof)recoat(ctx,0,([x,y,d],c)=>y>1.72&&d<2.9&&alike(c,paint),lin(o.roof),PAINT);
 // (the upper part of the sleeper in the colour of the roof: a shell that lies on it)
 if(o.brow){const q=.110,ends=range(hero?6:close?4:2,t=>t*Math.PI/2),at=(d,a)=>({x:0,z:dz(d),w:2*(1.0325-q*(1-Math.sin(a))),bot:o.brow,top:2.2028-q*(1-Math.sin(a)),e:15});g.loft([...ends.map(a=>at(2.9575+q*(1-Math.cos(a)),a)),...[...ends].reverse().map(a=>at(4.0325-q*(1-Math.cos(a)),a))],{seg:hero?60:close?44:hi?28:20,sub:1,c:lin(o.roof),m:PAINT});}
 if(o.frame)recoat(ctx,0,([x,y,d],c,m)=>m[2]>.75&&(within([x,y,d],.86,1.06,.10,.80,5.48,5.60)||within([x,y,d],.5,1.06,.22,.50,1.28,2.66)&&alike(c,[.60,.61,.63])),...of(o.frame));
 // ---- the deck: a plate with a thin lip on a deep body, chequer plate let into it, the coupling a short ramp that rises to the sleeper ----
 const D=of(o.deck||'paint'),lay=(rows,c,m,seg=26)=>g.loft(rows.map(([d,w,bot,top])=>({x:0,z:dz(d),w,bot,top,e:16})),{seg:hero?seg:close?18:10,sub:1,c,m});
 lay([[4.020,1.54,1.105,1.158],[4.034,1.57,1.095,1.168],[5.330,1.70,1.095,1.168],[5.352,1.67,1.105,1.158]],...D);
 lay([[4.030,1.30,.850,1.100],[5.250,1.34,.905,1.100],[5.268,1.31,.920,1.100]],...D,18);
 const plate=of(o.plateau||'cast');
 if(hi)crate([-.46,.46,1.160,1.174,4.62,5.29],plate,.004);
 if(close){const n=hero?15:9,m=hero?17:9;for(let i=0;i<n;i++)for(let j=0;j<m;j++){const d=mix(4.66,5.25,i/(n-1)),x=mix(-.42,.42,(j+.5*(i%2))/(m-.5)),s=(i+j)%2?1:-1;face([[[-.022,0],[0,.009]],[[0,-.009],[.022,0]]].map(r=>r.map(([a,b])=>[x+a,1.176+(a?0:.006),dz(d+b+a*s)])),...plate,U);}}
 {const H=range(hero?26:close?16:6,t=>t),up=(x,d,l)=>[x,1.172+l+.130*smooth((4.62-d)/.42),dz(d)],ring=k=>H.map(t=>{const a=mix(-.86,.86,t)*Math.PI;return up(.300*k*Math.sin(a),4.385-(.245*k)*Math.cos(a),0);}),R=(k,l)=>ring(k).map(([x,y,z])=>[x,y+l,z]),q=of(o.wheel5||'bright');
  face([[1.02,-.06],[1.02,.018],[.97,.030],[.36,.030],[.33,-.03]].map(([k,l])=>R(k,l)),...q,U);}
 // ---- the wing: a tray that lies on the sleeper's roof, its sides turned up like sledge runners ----
 {const W=o.wing?of(o.wing):bright,H=table([[3.040,2.272],[3.10,2.312],[3.30,2.332],[3.55,2.344],[3.78,2.366],[3.850,2.372],[3.880,2.356]]),L=table([[3.040,2.250],[3.10,2.232],[3.40,2.226],[3.70,2.250],[3.850,2.332],[3.880,2.348]]);
  const S=[0,.03,.12,.30,.50,.70,.86,.95,1].map(t=>mix(3.040,3.880,t)),top=d=>mix(2.262,2.252,unit((d-3.2)/.5));
  const plan=hi?[-1,-.5,0,.5,1]:[-1,1];
  crate([-.78,.78,2.196,2.232,3.10,3.74],W,.012);
  for(const s of [-1,1]){const at=(x,y,d)=>[s*x,y,dz(d)];
   grid(g,S.map(d=>[at(.74,2.226,mix(d,mix(3.10,3.74,(d-3.04)/.84),.8)),at(.82,mix(2.226,L(d),.6),d),at(.885,mix(L(d),H(d),.45),d),at(.920,H(d),d)]),...W,s>0);
   grid(g,S.map(d=>[at(.920,H(d),d),at(.940,H(d)-.004,d),at(.910,L(d),d),at(.820,L(d)-.022,d),at(.74,2.204,mix(d,mix(3.10,3.74,(d-3.04)/.84),.8))]),...W,s>0);}
  if(o.tray&&hi){crate([-.70,.70,2.230,2.238,3.15,3.69],of(o.tray),.003);if(close&&o.words)o.words.forEach(([t,x,w,h,c])=>letters(g,(u,v,l)=>[-u,2.2395+l,dz(x-v)].map((q,i)=>i?q:-q),t,0,0,w,h,lin(c),enamel,{pen:.24,lift:.002}));}}
 // ---- a mirror at the front edge of each window; bright frames round the flaps with ribs across the rubber ----
 if(hi)for(const s of [-1,1]){g.loft([[1.915,.050,1.555,1.790],[1.925,.105,1.535,1.805],[1.985,.105,1.535,1.805],[1.995,.060,1.555,1.790]].map(([d,w,bot,top])=>({x:s*.752,z:dz(d),w,bot,top,e:5})),{seg:hero?18:close?12:8,sub:1,c:of(o.mirror||'cast')[0],m:of(o.mirror||'cast')[1]});
  const q=of(o.tail||'bright');for(const x of [.690,1.026])crate([s*x-.012,s*x+.012,.18,.79,5.512,5.560],q,.004);
  if(close)for(const x of [.775,.860,.945])box(s*x,.485,5.552,.020,.50,.014,ink,satin);}
 // ---- the bumper: a plate, or a grey field across the middle ----
 {const at=(x,y,l)=>[x,y,dz(.012-l)];if(o.panel&&hi)face([.262,.500].map(y=>range(2,t=>at(mix(-.36,.36,t),y,.019))),...of(o.panel),F);
  if(o.plate&&close){const [t,a,b]=o.plate;face([.392,.508].map(y=>[-.150,.150].map(x=>at(x,y,.024))),lin(b),enamel,F);face([.400,.500].map(y=>[-.142,.142].map(x=>at(x,y,.026))),lin(a),enamel,F);letters(g,(u,v,l)=>at(-u,.448+v,.028+l),t,0,0,.232,.046,lin(b),enamel,{pen:.22,lift:.002,gap:1.3});}}
};
const table=rows=>d=>{let k=1;while(k<rows.length-1&&d>rows[k][0])k++;const [a,p]=rows[k-1],[b,q]=rows[k];return mix(p,q,smooth((d-a)/(b-a)));};
const noted=(t,o)=>studio(t,o);

// ---- the cab-over tractor ----
// A line round the tyres of all three axles: the pair behind stand either side of the place where one would be.
const lines3=(c,at,w)=>(ctx,kit,{hoop})=>{const {g,G,spec}=ctx,rim=spec.tyres.rimF*.0127,r=rim+(G.rF-.028-rim)*at,ring=k=>hoop(ctx,k,[[r+w,.0040],[r,.0040]],kit.lin(c),kit.seal);ring(0);for(const a of [-.464,.464]){const s=g.n;ring(1);for(let i=s;i<g.n;i++){g.v[i*STRIDE+2]+=a;g.v[i*STRIDE+15]+=a;}}};
const TR={front:.465,wb:3.197,half:2.720,y:.505};
// The base car wears its livery as sheets of its own: they go, and the flanks are bare for the print. rails, mask (the grille's bars), flap, roof: other colours.
const thunder=o=>(ctx,kit,tools)=>{
 const {g,G,paint,PAINT,dz,hero,close,hi}=ctx,{C,lin,grid,enamel}=kit,face=facing(g,grid),satin=C(.42,.1,.35),bright=[[.78,.78,.79],C(.13,.92,.50)];
 {const {frame}=ctx;if(frame&&hero)for(let i=frame[0];i<frame[1];i++){const q=i*STRIDE;g.v[q+13]=0;g.v[q+14]=.600;g.v[q+15]=G.z0+.050;g.v[q+16]=10.5;}ctx.frame=[0,0];}
 const lay=[[.86,.86,.85],[.52,.33,.055],[.010,.011,.012]];
 sift(ctx,0,(p,c)=>{const e=Math.abs(c[4]-enamel[1])<.03&&c[5]>.15&&c[5]<.30||alike(c.slice(0,3),lay[0]);return e&&lay.some(k=>alike(c.slice(0,3),k))&&every(p,([x,y,d])=>d<2.76&&y>.58&&y<2.10&&(x>.835||d<.12||d>2.70))||e&&every(p,([x,y,d])=>x>.85&&d>1.62&&d<2.72&&y>.9&&y<2.0);});
 if(o.rails)recoat(ctx,0,([x,y,d],c,m)=>x>.845&&y>.36&&y<1.95&&d>.70&&d<1.26&&m[2]>.55&&m[2]<.70,...o.rails==='paint'?[paint,PAINT]:[lin(o.rails),enamel]);
 if(o.bars)recoat(ctx,0,([x,y,d],c,m)=>x<.27&&d<.10&&y>.59&&y<1.46&&m[2]<.2,...o.bars==='bright'?bright:[lin(o.bars),satin]);
 if(o.flap)recoat(ctx,0,([x,y,d],c,m)=>within([x,y,d],.50,.83,.20,.68,4.62,4.73)&&m[2]<.2,lin(o.flap),enamel);
 if(o.bumper)recoat(ctx,0,([x,y,d],c,m)=>y<.60&&y>.28&&d<.45&&m[2]>.7&&alike(c,[.40,.41,.43]),...bright);
 // the ends of the flaps: stars, or the emblem of the show
 if(close&&o.stars)for(const s of [-1,1])for(const [x,y,r] of o.stars){const q=star(0,0,r,x*7);for(let i=0;i<q.length;i++)face([[[0,0],q[i]],[[0,0],q[(i+1)%q.length]]].map(l=>l.map(([a,b])=>[s*(x+a),y+b,dz(4.7135)])),[.86,.86,.84],enamel,[0,0,1]);}
 // (the blocks of the rear tyres reach a hair's breadth into the ground)
 for(let k=1;k<g.v.length;k+=STRIDE)if(g.v[k]<0)g.v[k]=0;
};

// ---- the cab-over pick-up with two rows of seats ----
// A plated dish with small holes round a plain hub.
const DEEP={count:8,width:.0460,lip:.024,twist:0,dish:.046,taper:[1.6,1.40,1.25,1.15],polished:true,hub:true,cap:'#a7a49c',tone:'#e4e5e6'};
const PU={front:.810,wb:3.120,half:2.862,y:.660};
// The casting sits lower on smaller wheels and has a taller cab: heights of the base car, and where they lie on the model.
const RISE=[[.18,.120],[.284,.180],[.510,.480],[.826,.790],[.962,.965],[1.165,1.225],[1.360,1.415],[1.795,1.900],[1.905,2.015],[2.2,2.31]];
const rise=y=>{if(y<=RISE[0][0])return y-.060;let i=1;while(i<RISE.length-1&&y>RISE[i][0])i++;const [a,p]=RISE[i-1],[b,q]=RISE[i];return mix(p,q,(y-a)/(b-a));};
// bed: the colour of what it is made of; planks; wings: a colour of their own under the print; wall: the white of the tyres [from, to] as shares of the wall
const pickup=o=>(ctx,kit,tools)=>{
 const {g,G,paint,PAINT,dz,hero,close,hi,spec}=ctx,{C,lin,grid,enamel}=kit,face=facing(g,grid),{hoop}=tools,U=[0,1,0];
 {const f=ctx.frame;ctx.frame=[0,0];if(hero&&f)for(let i=f[0];i<f[1];i++){const q=i*STRIDE;g.v[q+13]=0;g.v[q+14]=.640;g.v[q+15]=G.z0+4.930;g.v[q+16]=7.5;}
  // no mirrors on the casting, and tyres with a broad white wall
  sift(ctx,0,(p,c)=>all(p,.830,1.2,1.30,1.60,1.2,1.32)&&c[4]<.2&&c[5]>.8||alike(c.slice(0,3),[.74,.73,.69]));
  // the bed, its floor, the wings
  const bed=o.bed&&[lin(o.bed),enamel],oak=[.34,.17,.065];
  for(let i=f?f[0]:g.n;i<(f?f[1]:g.n);i++){const k=i*STRIDE,c=g.v.slice(k+6,k+9);
   if(bed&&(alike(c,paint)||alike(c,paint.map(v=>v*.14)))){const d=alike(c,paint)?1:.55;for(let j=0;j<3;j++)g.v[k+6+j]=bed[0][j]*d;for(let j=0;j<4;j++)g.v[k+9+j]=bed[1][j];}
   else if(o.planks&&Math.abs(c[1]/c[0]-oak[1]/oak[0])<.01&&Math.abs(c[2]/c[0]-oak[2]/oak[0])<.01){const q=lin(o.planks),e=c[0]/oak[0];for(let j=0;j<3;j++)g.v[k+6+j]=q[j]*e;}}
  if(o.wings){const q=lin(o.wings);for(let i=0;i<(f?f[0]:g.n);i++){const k=i*STRIDE,x=Math.abs(g.v[k]),y=g.v[k+1],d=g.v[k+2]-G.z0;if(alike(g.v.slice(k+6,k+9),paint)&&(y<1.0&&(x>(d>1&&d<1.5?.885:.70)&&!(d>1.46&&d<3.0)||d<.262)||y<.54&&x>.70))for(let j=0;j<3;j++)g.v[k+6+j]=q[j];}}
 }
 // a cover over the motor and a tub over each wheel, moulded in one with the bed
 if(hi){const v=g.n,q=o.bed?[lin(o.bed),enamel]:[paint,PAINT],F0=.900,Z=3.930;
  g.loft([[3.055,.76,F0-.01,1.085],[3.075,.80,F0-.01,1.110],[3.700,.80,F0-.01,1.110],[3.740,.77,F0-.01,1.090]].map(([d,w,bot,top])=>({x:0,z:dz(d),w,bot,top,e:12})),{seg:hero?24:close?14:8,sub:1,c:q[0],m:q[1]});
  for(const s of [-1,1]){const as=range(hero?14:close?9:5,t=>mix(-1.02,1.02,t)),at=(x,a,r=.5)=>[s*x,.388+r*Math.cos(a)+.03,dz(Z+r*Math.sin(a)*.94)];face([.340,.360,.668].map((x,i)=>as.map(a=>at(x,a,i?.52:.50))),...q,U);face([0,1].map(k=>as.map(a=>k?at(.340,a):[s*.340,F0,dz(Z+.5*Math.sin(a)*.94)])),...q,[-s,0,0]);}
  if(hero)for(let i=v;i<g.n;i++){const k=i*STRIDE;g.v[k+13]=0;g.v[k+14]=.640;g.v[k+15]=G.z0+4.930;g.v[k+16]=7.5;}}
 for(let k=0;k<g.v.length;k+=STRIDE){const e=g.v[k+16];if(e>=1&&e<3)continue;g.v[k+1]=rise(g.v[k+1]);if(e>=3)g.v[k+14]=rise(g.v[k+14]);}
 for(const k of [0,1]){const rim=(k?spec.tyres.rimR:spec.tyres.rimF)*.0127,R=k?G.rR:G.rF,[a,b]=o.wall;hoop(ctx,k,[[mix(rim,R,b),.0010],[mix(rim,R,b)-.003,.0055],[mix(rim,R,a)+.003,.0055],[mix(rim,R,a),.0010]],[.80,.80,.77],enamel);}
};

// ---- the lorry ---- (its body as worked up for the lorry of the tenth Nationals in roadconv-d.js)
const LR={front:1.0,wb:3.860,half:3.881,y:.498},LORRY=FOUR['cv-r8429'];
// no name on the plate between the wheels, no colour in the tyres
const lorry=(ctx,kit,tools,first)=>{LORRY.after(ctx,kit,tools,first);sift(ctx,0,(p,c)=>[[.012,.014,.090],[.62,.055,.012],[.34,.075,.055]].some(k=>alike(c.slice(0,3),k)));};
// ---- the streamlined van ----
const DV={front:.800,wb:2.900,half:2.895,y:.720};
const deco=(ctx,kit,tools)=>{
 const {g,G,paint,PAINT,dz,hero,close,hi,side}=ctx,{C,lin,CHROME,steel,enamel}=kit;
 const red=c=>alike(c,[.62,.014,.018]);
 // the ring of the mouth is bright, the vent ahead of the teardrop is of the body's own paint
 recoat(ctx,0,([x,y,d],c)=>red(c)&&d<.4,steel,CHROME);recoat(ctx,0,([x,y,d],c,m)=>(red(c)||m[2]>.8)&&x>.80&&d>2.6&&d<3.2&&y<.75,paint,PAINT);
 recoat(ctx,0,([x,y,d],c,m)=>y>1.79&&x<.32&&alike(c,paint),lin('#f1efe9'),enamel);
 sift(ctx,0,(p,c)=>alike(c.slice(0,3),[.84,.83,.79]));
 for(const k of [0,1]){const R=k?G.rR:G.rF;tools.hoop(ctx,k,hero?[[R-.030,.0010],[R-.033,.0060],[R-.074,.0060],[R-.077,.0010]]:[[R-.032,.0060],[R-.075,.0060]],[.84,.85,.84],enamel);}
 // (from afar: neither wipers nor what is small on the roof)
 if(!hero)sift(ctx,0,(p,c)=>!alike(c.slice(0,3),paint)&&every(p,([x,y,d])=>x<.34&&(y>1.80&&d>1.9&&!alike(c.slice(0,3),[.004,.005,.007])||d>.60&&d<1.1&&y>1.38&&y<1.56)));
 // a spear along each teardrop
 if(close)for(const s of [-1,1])g.loft([[3.150,.030,.026],[3.180,.040,.034],[3.60,.040,.032],[4.10,.036,.024],[4.50,.028,.014],[4.720,.010,.004]].map(([d,w,h])=>({x:s*(side(d,.5,0)[0]+.098*(1-.30*Math.max(0,(d-3.560)/1.430))-.006),z:dz(d),w,bot:.500-h/2,top:.500+h/2,e:2.4})),{seg:hero?14:6,sub:hero?2:1,c:lin('#b9a66a'),m:PAINT});
};

// ---- the lowered panel van of 1964: as low as the casting, its roof level to an almost upright tail, straight-cut wheel openings ----
const V={A:.650,Z:3.571,L:4.694,low:.060,belt:1.150,waist:.865};
const cutline=table([[0,.385],[.18,.385],[.500,.672],[.880,.672],[1.180,.235],[3.090,.235],[3.270,.625],[3.950,.625],[4.220,.370],[4.694,.385]]);
const HEM=d=>{let s=0;for(let k=-3;k<=3;k++)s+=cutline(d+k*.016);return s/7;};
const van=o=>({
 shape:{ownArchTrim:true,arches:[[.520,.010,0,1],[.620,.010,0,1]],hem:HEM,floor:d=>d<.70?.360:d>4.00?.380:.215,flare:[0,.5,.6],
  sideWidth(d,y,{w}){const k=smooth((d-.12)/.2)*(1-smooth((d-4.50)/.12));return w-.010-k*.012*smooth((.845-y)/.05)-k*.008*bell(y-.99,.09)-.020*smooth((.36-y)/.14);},
  nose:[[.385,.034],[.440,.016],[.500,.020],[.560,.030],[.800,.030],[.860,.012],[.900,0],[.960,.004]],tail:[[.385,.020],[.450,.008],[.700,0],[.950,.002],[1.040,.014],[1.100,.040]],
  roof:[[1.345,1.180],[1.425,1.360],[1.495,1.520],[1.550,1.640],[1.610,1.698],[1.760,1.718],[2.300,1.732],[2.900,1.742],[3.600,1.744],[4.180,1.738],[4.285,1.722],[4.330,1.676],[4.392,1.530],[4.470,1.330],[4.535,1.180]],
  cabin:{a:1.330,b:1.610,c:4.300,d:4.580}},
 open:false,...o.row,
 after:several((ctx,kit,tools)=>{
  const {g,G,paint,PAINT,dz,hero,close,hi,far,side,rail,pane,screen,rear}=ctx,{C,CHROME,steel,range,grid,lin,enamel,seal}=kit,{rod,box}=clubTools(kit).shop(ctx);
  const metal=c=>c[0]>.35&&Math.abs(c[0]-c[2])<.10&&!alike(c.slice(0,3),paint),at=k=>[Math.abs(g.v[k]),g.v[k+1],g.v[k+2]-G.z0];
  // out: the holiday car's red tyres, its mirror, handles, wing lamps and the pipe
  sift(ctx,0,(p,c)=>alike(c.slice(0,3),[.72,.016,.020])||!alike(c.slice(0,3),paint)&&every(p,([x,y,d])=>x>.80&&y>1.02&&y<1.32&&d>1.55&&d<1.86)||every(p,([x,y,d])=>x>.85&&y>.90&&y<1.0&&d>2.18&&d<2.47)&&!alike(c.slice(0,3),paint)||alike(c.slice(0,3),[.98,.36,.02])||every(p,([x,y,d])=>d<.16&&y>.465&&y<.555&&x>.44&&x<.76)&&!alike(c.slice(0,3),paint)||every(p,([x,y,d])=>x>.55&&x<.65&&y<.26&&d>4.2)||metal(c)&&every(p,([x,y,d])=>x>.60&&y>1.14&&y<1.64&&d>1.50&&d<2.34));
  // the frames of the glass are of the body's colour
  recoat(ctx,0,([x,y,d],c)=>metal(c)&&y>1.13&&d>1.0&&d<4.0,paint,PAINT);
  // bumpers: heavier, the front one low under the wings
  for(let k=0;k<g.v.length;k+=STRIDE)if(!g.v[k+16]&&metal(g.v.slice(k+6,k+9))){const [x,y,d]=at(k);if(y<.462&&x<1.10&&(d<.34||d>4.30)){const f=d<.34;g.v[k+1]=(y-.345)*1.12+(f?.292:.360);if(o.bumper){const c=lin(o.bumper);for(let j=0;j<3;j++)g.v[k+6+j]=c[j];C(...o.steel).forEach((v,j)=>g.v[k+9+j]=v);}}}
  if(o.face){recoat(ctx,0,([x,y,d],c)=>metal(c)&&d<.12&&y>.54&&y<.84&&!alike(c,[.80,.83,.86]),lin(o.face),CHROME);recoat(ctx,0,([x,y,d],c)=>alike(c,[.80,.83,.86])&&d<.12,[.86,.85,.80],enamel);}
  if(o.shut)recoat(ctx,0,([x,y,d],c)=>alike(c,paint.map(v=>v*.14))&&d>1.0,lin(o.shut),seal);
  if(!hi)return;
  const n=hero?46:close?26:14,sides=close?6:4,U={sides,c:paint,m:PAINT},tube=(L,a,b,q=U)=>g.tube(L,a,b,q);
  for(const s of [-1,1]){
   const on=(d,y,l)=>{const p=side(d,y,l);return [s*p[0],p[1],p[2]];},up=(d,y,l=0)=>{const p=pane(d,y);return [s*(p[0]+l),p[1],p[2]];};
   // two mouldings: at the foot of the windows from the door back, and lower down from end to end; the gutter
   tube(range(n,t=>on(mix(.030,4.655,t),V.waist,.001)),.011,.017,{...U,up:[0,1,0]});tube(range(n,t=>on(mix(1.365,4.500,t),1.118,.001)),.011,.017,{...U,up:[0,1,0]});
   tube(range(n,t=>{const p=rail(mix(1.590,4.315,t));return [s*(p[0]+.012),p[1]-.012,p[2]];}),.020,.012,{...U,up:[0,1,0]});
   // a rolled edge round the wheel openings
   if(close)tube(range(hero?110:60,t=>{const d=mix(.030,4.660,t);return on(d,HEM(d)+.010,-.002);}),.011,.011);
   // the frame of the door's window, broad ahead of it, and the pillar of its quarter light
   {const E=y=>{let a=0,b=1;for(let k=0;k<14;k++){const m=(a+b)/2;if(screen(0,m,1)[1]<y)a=m;else b=m;}return screen(0,a,1)[2]-G.z0;},lo=1.168,hi1=1.590,f0=y=>mix(1.545,1.680,(y-lo)/(hi1-lo)),f1=y=>mix(2.290,2.262,(y-lo)/(hi1-lo)),q=close?8:4,P=(L,flip)=>grid(g,L,paint,PAINT,flip);
    P(range(q,t=>{const y=mix(1.146,1.668,t),b=f0(Math.min(hi1,Math.max(lo,y)));return [0,.34,.67,1].map(u=>up(mix(E(y)+.012,b,u),y,.005));}),s<0);
    P(range(q,t=>{const d=mix(1.665,2.330,t);return [hi1,1.625,1.675].map(y=>up(d,Math.min(y,rail(d)[1]-.004),.005));}),s>0);
    P(range(q,t=>{const y=mix(1.146,1.668,t);return [f1(Math.min(hi1,Math.max(lo,y))),2.330].map(d=>up(d,y,.005));}),s<0);
    const L=[[f0(lo),lo],[f0(hi1)-.012,hi1-.034],[f0(hi1)+.014,hi1],[f1(hi1)-.026,hi1],[f1(hi1),hi1-.030],[f1(lo),lo],[f0(lo),lo]].flatMap(([d,y],i,A)=>i?[[mix(A[i-1][0],d,.5),mix(A[i-1][1],y,.5)],[d,y]]:[[d,y]]);
    tube(L.map(([d,y])=>up(d,y,.006)),.008,.008);}
   {const q=close?8:4;grid(g,range(q,t=>{const d=mix(1.385,2.330,t);return [1.050,1.100,1.168].map(y=>up(d,y,.009));}),paint,PAINT,s>0);}
   tube([up(1.715,1.165,.004),up(1.722,1.36,.004),up(1.735,1.595,.004)],.009,.011);
  }
  // a lip over the windscreen
  tube(range(hero?20:12,t=>{const p=screen(0,.985,Math.abs(mix(-.90,.90,t)));return [Math.sign(t-.5)*Math.abs(p[0]),p[1]+.006,p[2]-.006];}),.012,.018,{...U,up:[0,1,0]});
  // the tail has two doors, each with a small window
  if(close){const back=y=>{let a=0,b=1;for(let k=0;k<16;k++){const m=(a+b)/2;if(screen(2,m,0)[1]>y)a=m;else b=m;}return screen(2,a,0)[2];},W=[[-.045,0],[-.040,.016],[.040,.016],[.045,0]];
   grid(g,range(5,t=>{const y=mix(1.250,1.575,t);return W.map(([x,l])=>[x,y,back(y)+l]);}),paint,PAINT,true);
   for(const [y0,y1] of [[.520,1.120],[1.200,1.640]])grid(g,range(6,t=>{const y=mix(y0,y1,t),z=y<1.15?rear(0,y,0)[2]:back(y);return [-.004,.004].map(x=>[x,y,z+(y>1.24&&y<1.58?.018:.006)]);}),paint.map(v=>v*.10),seal,true);}
 },...(o.more||[]),settle),
 art:o.art,
});
const bell=(v,w)=>Math.exp(-((v/w)**2));
// All but the wheels comes down on them, and the pillar behind the door leans forward.
const settle=({g,G})=>{for(let k=0;k<g.v.length;k+=STRIDE){const f=Math.abs(g.v[k+16]);if(f>=1&&f<3)continue;const y=g.v[k+1],d=g.v[k+2]-G.z0;
 if(!f&&g.v[k+10]>.44&&Math.abs(g.v[k])<.56&&d>1.60&&d<2.70&&y>.42&&y<1.30)continue; // (the seats stay at the height of the wheel)
 if(y>1.140&&Math.abs(g.v[k])>.55&&d>1.75&&d<2.95)g.v[k+2]+=.150*smooth((d-1.80)/.42)*(1-smooth((d-2.42)/.50))*(1-unit((y-1.150)/.55));
 g.v[k+1]-=V.low;if(f)g.v[k+14]-=V.low;}};

export {van as gmcVan};
export const TRIM={
 // Black, with three bands of red edged in silver along the flank; plate all over behind the sleeper.
 'cv-fcm60':{wheel:FIVE,after:several(convoy({deck:'bright',plateau:'bright',bars:'#0b0b0d',mirror:'black',wing:'bright',panel:'#6f6e6a',line:'#000000'}),redline([0,1],{c:'#7c1a20',at:.50,w:.020})),art(t){
  const {flank,plan,rear,fill,line,trace,disc,cut}=noted(t,CV),R='#d23a36',S='#a9a7a3',K='#0a0a0c',at=(x,y)=>[.71+(1655-x)/338,(945-(1655-x)*.0317-y)/338];
  // a band between two heights of the photograph with an edge of silver, its front end drawn out to a point (e: how far on its foot runs)
  const band=(x0,x1,y0,y1,e,col=R,w=.026)=>{const p=[at(x0,y0),at(x1,y0),[...at(x1+e*.55,y0),...at(x1+e*.8,mix(y0,y1,.4)),...at(x1+e,y1)],at(x0,y1)],f=(c,k)=>{const [a,b]=[at(x0,y0),at(x1,y0)],m=at(x1+e*.55,y0),q=at(x1+e*.8,mix(y0,y1,.4)),z=at(x1+e,y1),l=at(x0,y1);fill(c,[a[0]+k,a[1]+k],[b[0],b[1]+k],[m[0],m[1]+k,q[0]-k*1.3,q[1],z[0]-k*2.2,z[1]-k],[l[0]+k,l[1]-k]);};if(w)f(S,w);f(col,0);void p;};
  flank(()=>{
   band(505,775,192,229,48);
   for(const [a,b] of [[470,900],[900,0]]){const f=a>880,x1=(q)=>f?q:b;
    if(f){band(900,1235,440,476,44);band(900,1322,504,520,2,R,0);band(900,1328,530,586,4,S,0);band(900,1330,594,610,2,R,0);band(900,1380,642,676,22);}
    else{band(a,b,447,478,0);band(a,b,506,524,0,R,0);band(a,b,530,592,0,S,0);band(a,b,598,616,0,R,0);band(a,b,642,680,0);}void x1;}
   // the round sign
   const [x,y]=at(677,340);disc(S,x,y,.243);disc(R,x,y,.222);
   trace((m,l,b)=>{m(x+.222,y+.075);l(x-.222,y+.075);l(x-.222,y-.085);l(x+.222,y-.085);},{fill:K});
   cut('ANNUAL',x,y+.108,.040,K,null,0,{squash:.95});cut('31',x+.030,y-.004,.150,R,S,.010,{slant:1,squash:1.05});cut('ST',x-.150,y-.030,.046,S,null,0,{slant:1});cut('CONVENTION',x,y-.112,.032,S,null,0,{squash:.80});
  });
  plan(()=>{const s=x=>x;for(const k of [1,-1]){fill(S,[1.795,s(k*.134)],[1.795,s(k*.372)],[.50,s(k*.205)],[.40,s(k*.180),.37,s(k*.150),.38,s(k*.110)],[.40,s(k*.075),.45,s(k*.062),.50,s(k*.062)]);fill(R,[1.795,s(k*.164)],[1.795,s(k*.340)],[.50,s(k*.180)],[.43,s(k*.165),.40,s(k*.145),.41,s(k*.115)],[.42,s(k*.095),.46,s(k*.086),.50,s(k*.086)]);}});
  rear(()=>{for(const [y0,y1,c] of [[.705,.835,S],[.725,.815,R],[.905,.955,R],[.970,1.165,S],[1.180,1.230,R],[1.300,1.440,S],[1.322,1.418,R]])fill(c,...rect(-1.1,y0,1.1,y1));
   cut('31ST ANNUAL',0,1.90,.135,R,S,.012,{slant:1});cut('COLLECTORS CONVENTION',0,1.735,.085,S,null,0,{squash:.88});cut('OCT 4-8, 2017',0,1.590,.085,R,null,0,{slant:1});});
 }},
 // Bare metal above, orange-red with a coarse flake below, a wave of maroon between them; a chequered sign on the sleeper.
 'cv-p9104':{wheel:FIVE,after:several(convoy({deck:'paint',plateau:'paint',wheel5:'cast',tail:'cast',wing:'cast',mirror:'cast',brow:1.545,roof:'#6d6f69',nose:'cast',line:'#c4c4c0',frame:'cast'})),art(t){
  const {flank,plan,rear,fill,line,trace,disc,cut,curve,c,X,Y}=noted(t,CV),Z='#6d6f69',M='#6e1230',R='#c23424',W='#f2f1ec',K='#120d10',at=(x,y)=>[.71+(1625-x)/316,(792-y)/316],zz=(x,y)=>at(555*5-535*5+x/2,(505-500)*5+y/2);
  // grains in the metal
  const grain=(x0,y0,x1,y1,n)=>{let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<n;i++)disc(['#8b8d86','#565852','#7d7f78'][i%3],mix(x0,x1,r()),mix(y0,y1,r()),.007+.006*r());};
  flank(()=>{
   fill(Z,...rect(-.5,1.30,2.92,2.6));grain(1.8,1.45,2.76,1.96,260);
   // cab and bonnet: maroon along the waist, over the red
   fill(M,...rect(-.5,1.30,2.92,1.520));fill(R,[-.5,.3],[2.92,.3],[2.92,1.445],[2.3,1.450,1.9,1.425,1.6,1.418],[1.2,1.415,.6,1.40,-.5,1.36]);
   // the sleeper
   fill(Z,...rect(2.93,.3,4.2,2.6));grain(2.95,.9,4.05,2.2,900);
   const top=[zz(1600,575),zz(1330,560),zz(1130,570),zz(1060,650),zz(1040,760),zz(1040,850),zz(1000,905),zz(880,910)],low=[zz(880,980),zz(1120,975),zz(1290,970),zz(1370,900),zz(1440,770),zz(1500,640),zz(1600,610)];
   trace((m,l,b)=>{curve(top)(m,l,b);l(4.4,zz(0,910)[1]);l(4.4,.2);l(2.90,.2);},{fill:M});
   trace((m,l,b)=>{curve(low)((x,y)=>m(x,y),l,b);l(2.90,.2);l(4.4,.2);l(4.4,low[0][1]);},{fill:R});
   {const [x,y]=zz(1245,765),r=.243;c.save();c.beginPath();c.ellipse(X(x),Y(y),r*512/CV.half,r*512/CV.half*CV.y,0,0,Math.PI*2);c.clip();cheq(fill,x-r,y-r,x+r,y+r,r*2/5,K,W);c.restore();
    cut('ROADSIDE',x+.01,y+.075,.128,W,K,.022,{turn:-.12,squash:.90,face:'Georgia, serif'});cut('Garage',x,y-.085,.115,W,K,.018,{slant:1,turn:-.16,face:'Georgia, serif',font:'700'});}
   for(const x of [1055,1430]){const [d]=zz(x,0);line('#c9cfd5',.012,[d,.72],[d,1.96]);}
   // the door: forty years, a banner, a hand's flourish below
   const dd=(x,y)=>at((700-535)*5+x*1.05/2,(505-500)*5+y*1.05/2);
   {const m=dd(580,0)[0],o=(t.flipped()?-1:1);cut('40',m-o*.27,dd(0,650)[1],.155,W,K,.014,{slant:1});cut('Years of',m+o*.14,dd(0,705)[1],.105,K,null,0,{slant:1,turn:-.06,face:'Georgia, serif',font:'700',squash:.95});}
   {const P=[[365,842],[395,812],[860,752],[884,778],[862,868],[832,892],[372,948],[348,925]].map(p=>dd(...p));trace(poly(P),{line:K,w:.034});trace(poly(P),{line:W,w:.022});trace(poly(P),{fill:'#b51424'});cut('DESIGN',...dd(615,850),.110,W,null,0,{slant:1,turn:-.13,squash:.98});}
   cut('Convention',...dd(610,1010),.088,K,null,0,{slant:1,face:'Georgia, serif',font:'700',squash:.92});line(K,.008,dd(640,1040),dd(960,1050));
   for(const x of [710]){const [d]=dd(x,0);line('#c9cfd5',.010,[d,.70],[d,1.36]);}
   // the front of the bonnet's flank glints pink
  });
  plan(()=>{const s=x=>x;fill(Z,...rect(-.3,-1.2,2.80,1.2));});
  rear(()=>{fill(Z,...rect(-1.2,.92,1.2,2.6));fill(M,...rect(-1.2,.80,1.2,1.02));fill(R,...rect(-1.2,.1,1.2,.80));
   const y=1.70;disc('#e8862c',0,y,.44);disc(K,0,y,.41);disc('#1c2f9a',0,y,.34);cut('23RD ANNUAL',0,y+.225,.075,W,null,0,{squash:.9});cut('COLLECTORS',0,y+.065,.120,W,K,.020,{squash:.92});cut('CONVENTION',0,y-.075,.120,W,K,.020,{squash:.92});cut('Los Angeles',0,y-.215,.080,'#f0c24a',null,0,{slant:1,face:'Georgia, serif'});cut('2009',0,y-.372,.050,'#e8862c',null,0);});
 }},
 // Plated blue over white: white wings and cowl, a sign like a wing along the flank over the name of the team.
 'cv-x0567':{wheel:FIVE,after:several(convoy({deck:'paint',wing:'bright',tray:'#f2f3f4',words:[['RACE TEAM',3.41,.86,.15,'#e0561e']],mirror:'cast',wings:'#f1f3f4',nose:'#f1f3f4',line:'#5f86d8',plate:['DEARBORN','#2a55b8','#eef0f2']}),branded('RACING',[0,1],{h:.040,arc:.40})),art(t){
  const {flank,plan,rear,fill,line,trace,disc,cut,curve,fire}=noted(t,CV),W='#f1f3f4',R='#cf1f2b',K='#0b0b10',Y='#f6d22a',O='#e4571f',at=(x,y)=>[(1505-x)/266,(668-y)/266];
  flank(()=>{
   fill(W,[-.5,.3],[-.5,1.420],[1.62,1.452],[1.98,1.462],[2.02,1.30],[1.90,1.05,1.70,.80,1.50,.70],[1.62,.62],[1.95,.585],[1.95,.3]);
   // a sign like a wing, all straight edges, in three steps towards the tail: shadow, white edge, red
   const wing=[[1.600,1.070],[1.740,1.430],[2.900,1.455],[3.800,1.720],[3.715,1.560],[3.030,1.362],[3.640,1.482],[3.555,1.330],[3.000,1.222],[3.480,1.268],[3.395,1.125],[2.900,1.040]],low=wing.map(([x,y])=>[x+.055,y-.065]);
   trace(poly(low),{fill:K,line:K,w:.070});
   trace(curve([[1.60,1.10],[1.58,.95],[1.64,.76],[1.85,.715],[2.30,.735],[2.42,.90],[2.40,1.08]],true),{fill:K});
   trace(poly(wing),{line:W,w:.052,join:'miter'});trace(poly(wing),{fill:R});
   cut('NATIONALS',2.27,1.245,.250,Y,'#1a0d08',.010,{slant:1,squash:.90,turn:.02});
   cut('RACE',1.980,.980,.125,O,null,0,{squash:1.42});cut('TEAM',1.960,.845,.125,O,null,0,{squash:1.42});
   line('#6b90dd',.009,[2.55,.700],[2.72,.700],[2.72,.82]);
  });
  plan(()=>{const s=x=>x;for(const k of [1,-1]){fill(O,[1.795,s(k*.030)],[1.795,s(k*.290)],[.1,s(k*.140)],[.1,s(k*.018)]);fill(W,[1.795,s(k*.055)],[1.795,s(k*.265)],[.1,s(k*.122)],[.1,s(k*.034)]);}});
  rear(()=>{const y=1.68,D=(k,c)=>fill(c,[0,y+.50*k],[.34*k,y+.10],[.41*k,y-.02],[.26*k,y-.20],[0,y-.52*k],[-.26*k,y-.20],[-.41*k,y-.02],[-.34*k,y+.10]);
   for(let i=-4;i<=4;i++)for(const s of [1,-1])fill('#c3222c',[i*.045-.020,y+s*.20],[i*.045+.020,y+s*.20],[i*.045,y+s*(.60-.075*Math.abs(i))]);
   D(1,'#c3222c');D(.93,K);
   for(const s of [-1,1])for(let i=0;i<3;i++)for(let j=0;j<3;j++)fill((i+j)%2?'#f2f2f0':K,...rect(s*(.12+i*.075),y-.02+j*.072,s*(.195+i*.075),y+.052+j*.072));
   disc(K,0,y+.24,.145);cut('12',0,y+.265,.165,'#dfe6f4','#2c48a8',.012,{slant:1});cut('ANNUAL',0,y+.150,.052,'#f2f2f0',null,0);
   fill('#e9eaec',[-.45,y+.09],[.45,y+.09],[.41,y-.20],[-.41,y-.20]);fill('#24439c',[-.43,y+.075],[.43,y+.075],[.395,y-.185],[-.395,y-.185]);
   cut('COLLECTORS',0,y+.005,.105,'#f6f6f4','#c3222c',.014,{slant:1,squash:.94});cut('NATIONALS',0,y-.115,.105,'#f6f6f4','#c3222c',.014,{slant:1,squash:.98});
   fill('#eef0f3',...rect(-.24,y-.34,.24,y-.215));cut('DEARBORN, MICHIGAN',0,y-.250,.038,'#24439c',null,0,{squash:.95});cut('APRIL 18-22, 2012',0,y-.305,.038,'#24439c',null,0,{squash:.95});});
 }},
 // Red below, pearl white above, a line of blue where they meet; a sign writer's scrolls on the sleeper, the name of a haulier on the door.
 'cv-v0509':{wheel:FIVE,after:several(convoy({deck:'paint',plateau:'paint',wheel5:'cast',mirror:'white',wings:'#eceae3',brow:1.462,roof:'#eceae3',nose:'#eceae3',line:'#d6d3cb',plate:['2011 NATS','#c8dcee','#a01424']}),redline([0,1],{c:'#b8302a',at:.48,w:.034})),art(t){
  const {flank,plan,rear,fill,line,trace,disc,cut,curve}=noted(t,CV),W='#eceae3',B='#3f8fd0',R='#b8323c',K='#1a1416',at=(x,y)=>[.71+(1510-x)/291,(835+(1510-x)*.0246-y)/291];
  const scroll=(f,col,w)=>{for(const s of [1,-1]){const L=l=>l.map(([a,b])=>f(s*a,b));
   trace(curve(L([[0,0],[.10,.035],[.22,.020],[.30,-.030],[.335,-.070]])),{line:col,w});trace(curve(L([[.05,.040],[.14,.075],[.20,.055],[.25,.010]])),{line:col,w});trace(curve(L([[.30,-.030],[.36,.010],[.41,-.010],[.395,-.050],[.345,-.045]])),{line:col,w});trace(curve(L([[.335,-.070],[.345,-.16],[.375,-.23],[.355,-.31]])),{line:col,w});trace(curve(L([[.40,-.045],[.46,-.03],[.47,-.075]])),{line:col,w});}trace(curve([f(0,.07),f(0,-.02)]),{line:K,w});};
  flank(()=>{
   fill(W,[-.5,1.425],[.25,1.432],[1.46,1.500],[2.80,1.512],[2.925,1.505],[2.925,1.462],[4.5,1.462],[4.5,2.7],[-.5,2.7]);
   line(B,.034,[-.5,1.425],[.25,1.432],[1.46,1.500],[2.10,1.514],[2.80,1.516]);line(B,.036,[2.925,1.462],[4.5,1.462]);
   scroll((a,b)=>[3.465+a*1.02,1.985+b*.95],R,.012);
   // thin scrolls in the red, low in the corners
   for(const s of [1,-1])trace(curve([[3.465+s*.37,.93],[3.465+s*.40,.86],[3.465+s*.36,.80],[3.465+s*.385,.74]]),{line:'#c8707a',w:.008});
   trace(curve([at(1160,470),at(1190,500),at(1165,560),at(1215,600),at(1170,612)]),{line:'#c8707a',w:.008});
   cut('CINCINNATI',...at(1022,466),.052,'#f2ece4',null,0,{squash:.98});cut('Special',...at(1044,494),.125,B,'#0d1a30',.007,{slant:1,turn:-.05,face:'Georgia, serif'});cut('TRANSPORT',...at(1058,526),.060,'#f2ece4',null,0,{squash:.98});
   cut('CINCINNATI, OH',...at(1035,584),.034,'#f0dede',null,0);cut('APRIL 13-17, 2011',...at(1038,604),.034,'#f0dede',null,0);cut('11TH ANNUAL',...at(1075,626),.030,'#f0dede',null,0);
   cut('11',...at(1560,424),.135,W,null,0,{slant:1,squash:.88});
  });
  plan(()=>{const s=x=>x;fill(W,...rect(-.3,-1.2,2.86,1.2));for(const k of [1,-1])trace(curve([[.42,s(k*.05)],[.60,s(k*.10)],[.80,s(k*.04)],[1.05,s(k*.13)],[1.25,s(k*.05)],[1.50,s(k*.02)]]),{line:R,w:.012});});
  rear(()=>{fill(W,...rect(-1.2,1.445,1.2,2.7));line(B,.036,[-1.2,1.445],[1.2,1.445]);
   const y=1.80;for(const s of [-1,1]){trace(curve([[s*.36,y-.18],[s*.46,y+.02],[s*.40,y+.16],[s*.48,y+.32]]),{line:'#c3222c',w:.040});trace(curve([[s*.30,y+.02],[s*.36,y+.18],[s*.32,y+.30]]),{line:'#2f7dc8',w:.018});}
   cut('11',0,y+.170,.200,'#2f7dc8',K,.018,{slant:1,squash:1.15});cut('ANNUAL',0,y+.055,.055,'#f2ece4','#c3222c',.016,{slant:1});
   fill(K,[-.40,y+.010],[.40,y+.010],[.37,y-.150],[-.37,y-.150]);cut('COLLECTORS',0,y-.070,.095,W,null,0,{squash:.95});fill('#c3222c',[-.36,y-.165],[.36,y-.165],[.32,y-.300],[0,y-.325],[-.32,y-.300]);cut('NATIONALS',0,y-.232,.088,W,null,0,{squash:.95});});
 }},
 // White over red, a line of navy between them; white streamers and silver stars run the length of cab and sleeper under a navy roof.
 'cv-dmj12':{wheel:{count:6,width:.0360,lip:.016,twist:0,dish:.030,taper:[.85,.92,1.05,1.30],polished:true,hub:true,cap:'#8d8f92',tone:'#e2e3e4'},
  after:thunder({bars:'#c4c6c9',flap:'#d3141c',stars:[[.56,.60,.030],[.70,.52,.045],[.60,.40,.038],[.74,.36,.028],[.66,.27,.034]]}),art(t){
  const {flank,plan,rear,fill,line,trace,cut}=studio(t,TR),W='#e9ebe0',R='#e01a18',N='#0d1830',
   sl=(x,y)=>{const q=x-45*(1175-y)/1075;return [2.715-(q-95)/704,.836+(1175-y)/713];},cb=(x,y)=>[1.394-(x-1035)/668,.836+(1185-y)/713];
  const wave=(at,pts)=>{const p=ribbon(pts).map(([x,y])=>at(x,y));trace(poly(p),{line:'#a7a79e',w:.014});trace(poly(p),{fill:W});};
  const spark=(x,y,r,k=0)=>{const p=star(x,y,r,k);trace(poly(p),{line:'#77776f',w:.010});fill('#d9d9d2',...p);for(let i=0;i<5;i++)fill('#8f8f88',[x,y],p[i*2],p[i*2+1]);};
  flank(()=>{
   fill(W,...rect(-.5,.3,3,3));fill(N,...rect(-.5,2.345,3,3));
   fill(R,[2.80,.3],[1.50,.3],sl(880,495),sl(575,495),sl(140,130),[2.80,2.32]);line(N,.034,[2.78,2.36],sl(140,122),sl(578,487),[1.50,sl(880,487)[1]]);
   fill(R,[1.50,.3],cb(1030,495),cb(1195,495),cb(1530,690),cb(1960,697),[-.6,cb(1960,697)[1]],[-.6,.3]);line(N,.034,[1.50,cb(1055,487)[1]],cb(1195,487),cb(1530,682),cb(1960,690),[-.6,cb(1960,690)[1]]);
   for(const q of [[[190,342,2],[240,390,40],[290,480,55],[350,555,72],[430,570,78],[530,562,78],[620,610,75],[690,690,80],[770,725,85],[900,700,85]],[[170,565,2],[210,620,35],[250,720,72],[330,735,80],[430,725,80],[510,760,80],[560,850,85],[640,900,80],[740,895,85],[900,845,90]],[[160,830,2],[190,870,32],[260,905,48],[350,895,50],[420,930,60],[470,1010,70],[540,1075,85],[650,1095,90],[760,1060,95],[900,1005,100]],[[160,1005,2],[220,1040,25],[270,1090,50],[330,1200,60]]])wave(sl,q);
   wave(cb,[[1000,615,85],[1100,608,85],[1170,612,90],[1240,670,85],[1310,760,90],[1400,825,80],[1500,820,75],[1600,775,80],[1720,775,92],[1820,800,110],[1850,900,95],[1835,1010,70],[1860,1110,55],[1888,1200,3]]);
   wave(cb,[[1000,790,90],[1100,795,95],[1180,860,100],[1250,950,110],[1340,985,95],[1430,960,85],[1520,925,62],[1610,935,70],[1700,985,110],[1800,1010,120]]);
   wave(cb,[[1000,965,90],[1090,985,90],[1170,1040,90],[1250,1105,75],[1350,1115,75],[1480,1090,70],[1600,1070,95],[1720,1060,130],[1840,1060,110]]);
   for(const [x,y,r] of [[290,345,28],[205,438,28],[395,465,52],[252,565,35],[508,655,35],[352,705,50],[775,590,55],[662,752,65],[405,855,30],[155,935,28],[680,965,88],[826,885,40],[390,1040,72],[235,1095,38],[560,1110,30]])spark(...sl(x,y),r/704,x*.01);
   for(const [x,y,r] of [[1350,700,52],[1120,700,28],[1585,780,50],[1885,750,28],[1815,880,45],[1335,965,85],[1690,950,80],[1850,1030,50],[1110,1080,50],[1650,1090,30]])spark(...cb(x,y),r/668,x*.01);
   cut('KEEP ON',sl(660,255)[0],sl(0,255)[1],.118,R,N,.022,{turn:.20,squash:.92});cut('COLLECTING!',sl(650,330)[0],sl(0,328)[1],.108,R,N,.022,{turn:.20,squash:.82});
   fill(W,...rect(-.6,1.52,.065,2.33));fill(R,...rect(-.6,.3,.065,1.505));line(N,.034,[.07,cb(1930,690)[1]],[-.6,cb(1930,690)[1]]);
  });
  plan(()=>{fill(W,...rect(-.5,-1.2,.66,1.2));fill(N,...rect(.68,-1.2,2.80,1.2));for(const x of [.15,.30,.45,.60])for(const k of [1,-1])line('#a9abad',.016,[1.02,k*x],[2.66,k*x]);fill(W,...rect(2.80,-1.2,5,1.2));});
  rear(()=>{fill(W,...rect(-1,.83,1,3));fill(N,...rect(-1,2.40,1,3));const y=1.62;
   for(const s of [-1,1])for(let i=0;i<4;i++)fill(i%2?'#ece9e2':'#d3141c',[s*.30,y+.33-i*.085],[s*(.74-i*.07),y+.40-i*.080],[s*(.70-i*.07),y+.33-i*.080],[s*.30,y+.25-i*.085]);
   t.c.save();trace((m,l,b)=>{m(-.56,y);b(-.56,y+.42,.56,y+.42,.56,y);b(.56,y-.42,-.56,y-.42,-.56,y);},{fill:N,line:'#8fa3b8',w:.022});trace((m,l,b)=>{m(-.51,y);b(-.51,y+.37,.51,y+.37,.51,y);b(.51,y-.37,-.51,y-.37,-.51,y);},{line:'#d3141c',w:.020});t.c.restore();
   cut('30',-.03,y+.105,.250,'#e6e6e2','#d3141c',.018,{squash:1.35});cut('ANNUAL',0,y-.065,.075,'#f4f4f0',null,0,{slant:1,squash:1.1});cut('COLLECTORS',0,y-.150,.062,'#d3141c',null,0,{squash:1.05});cut('CONVENTION',0,y-.215,.058,'#d3141c',null,0,{squash:.98});cut('LOS ANGELES 2016',0,y-.272,.036,'#e6e6e2',null,0,{squash:.9});});
 }},
 // Plated blue, rails and all: a frame of white and black lines that leans forward, white slabs at the tail and over the wheel, a haulier's crest.
 'cv-h2933':{wheel:{count:5,width:.0300,lip:.014,twist:0,dish:.014,taper:[.60,.85,1.15,1.55],polished:true,hub:true,cap:'#e6e7e8',tone:'#eceded'},
  after:several(thunder({rails:'paint',bars:'bright',bumper:1}),lines3('#c0202a',.40,.020)),art(t){
  const {flank,plan,rear,fill,line,trace,disc,cut}=studio(t,TR),W='#f1f3f6',K='#0b0a14',sl=(x,y)=>[2.715-(x-100)/530,.836+(835-y)/488],cb=(x,y)=>[1.394-(x-790)/495,.836+(835-y)/488],L=(at,w,...p)=>line(W,w,...p.map(q=>at(...q)));
  flank(()=>{
   // the sleeper
   fill(W,[2.80,sl(0,135)[1]],sl(325,135),sl(108,640),[2.80,sl(0,655)[1]]);fill('#2b2a26',[2.80,sl(0,285)[1]],sl(182,285),sl(118,440),[2.80,sl(0,470)[1]]);
   fill(K,sl(690,165),sl(385,165),sl(175,648),sl(690,648));fill('#1c1690',sl(690,290),sl(392,290),sl(262,588),sl(690,588));
   L(sl,.026,[700,155],[378,155],[165,655]);L(sl,.026,[700,287],[385,287],[250,592],[700,592]);L(sl,.026,[370,657],[700,657]);
   fill(W,...[[95,690],[700,690],[700,728],[178,728],[178,740],[165,740],[165,832],[95,832]].map(p=>sl(...p)));fill(W,...[[180,748],[700,748],[700,780],[262,780],[275,832],[208,832]].map(p=>sl(...p)));fill('#1a1512',...[[280,792],[700,792],[700,834],[285,834]].map(p=>sl(...p)));
   // the cab
   fill(K,...[[700,612],[1190,612],[1240,480],[1385,480],[1306,672],[700,672]].map(p=>cb(...p)));L(cb,.026,[690,605],[1187,605],[1238,470]);L(cb,.026,[690,678],[1306,678],[1385,485],[1378,300]);
   fill(W,...[[690,700],[1130,700],[1130,736],[690,736]].map(p=>cb(...p)));fill(W,...[[690,755],[1120,755],[1120,785],[690,785]].map(p=>cb(...p)));fill('#1a1512',...[[690,795],[1100,795],[1100,832],[690,832]].map(p=>cb(...p)));
   fill(W,...[[1125,712],[1315,712],[1400,900],[1330,920],[1100,900]].map(p=>cb(...p)));
   {const [x,y]=cb(1268,588);fill(W,[x-.085,y-.075],[x+.055,y-.075],[x+.085,y+.075],[x-.055,y+.075]);cut('05',x,y-.004,.105,K,null,0,{slant:1,squash:.82});}
   fill(W,cb(955,482),cb(1045,482),cb(1000,412));cut('UNIT',cb(1000,0)[0],cb(0,380)[1],.040,W,null,0);cut('RED LINE',cb(995,0)[0],cb(0,530)[1],.050,W,null,0,{squash:.72});cut('TRUCKING',cb(995,0)[0],cb(0,565)[1],.050,W,null,0,{squash:.66});
   disc('#d6283a',...sl(505,680),.072);disc('#f4d4d4',...sl(505,680),.034);
   // the crest: a wheel with wings of gold inside a ring of words
   const [x,y]=sl(508,440);disc('#89a4dc',x,y,.232);disc('#1c1690',x,y,.214);disc('#3f63b4',x,y,.140);disc('#0d0d2c',x,y,.122);
   for(const s of [1,-1])for(let i=0;i<3;i++)trace(poly(ribbon([[x+s*.030,y+.035-i*.034,.034],[x+s*.080,y+.070-i*.040,.030],[x+s*(.118-i*.012),y+.105-i*.050,.004]],4)),{fill:'#d4a628'});disc('#d4a628',x,y,.052);disc('#0d0d2c',x,y,.030);
   [...'REDLINETRUCK'].forEach((ch,i,l)=>{const a=(i-(l.length-1)/2)*.27,k=t.flipped()?-1:1;cut(ch,x+k*.177*Math.sin(a),y+.177*Math.cos(a),.050,W,null,0,{turn:a});});
   [...'IRVINE CA'].forEach((ch,i,l)=>{const a=(i-(l.length-1)/2)*.27,k=t.flipped()?-1:1;cut(ch,x+k*.177*Math.sin(a),y-.177*Math.cos(a),.050,'#bcd0f4',null,0,{turn:-a});});
  });
  plan(()=>{
   // the roof: lines along both edges, arrowheads that point down the road
   for(const k of [1,-1]){fill(K,...rect(1.02,k*.445,2.71,k*.60));for(const x of [.455,.590])line(W,.020,[1.02,k*x],[2.71,k*x]);line('#8f9094',.050,[1.62,k*.385],[2.71,k*.385]);line(W,.014,[1.62,k*.335],[2.71,k*.335]);
    fill(K,[.80,0],[1.04,k*.60],[1.24,k*.60],[1.02,0]);line(W,.020,[.80,0],[1.04,k*.60]);line(W,.020,[1.02,0],[1.24,k*.60]);
    fill('#a4a5a8',[1.06,0],[1.24,k*.44],[1.42,k*.44],[1.24,0]);line(K,.018,[1.06,0],[1.24,k*.44],[1.42,k*.44],[1.24,0]);line(W,.018,[1.28,0],[1.45,k*.40]);}
   fill('#171a4a',...rect(1.62,-.31,2.71,.31));
  });
  rear(()=>{const y=1.60;disc('#89a4dc',0,y,.44);disc(K,0,y,.42);disc('#2a3aa0',0,y,.36);cut('19TH',0,y+.17,.170,W,K,.020,{squash:1.05});cut('ANNUAL',0,y+.030,.080,W,null,0);cut('COLLECTORS',0,y-.080,.090,W,null,0,{squash:.80});cut('CONVENTION',0,y-.180,.085,W,null,0,{squash:.74});cut('IRVINE 2005',0,y-.275,.050,'#e0b040',null,0);});
 }},
 // Black, belted in silver between bands of orange with a dark red core; the show's charity car.
 'cv-x0569':{wheel:{count:8,width:.0420,lip:.034,twist:0,dish:.052,taper:[1.5,1.35,1.25,1.2],polished:true,hub:true,cap:'#8a8680',tone:'#e4e5e6'},
  after:several(thunder({bars:'#c4c6c9',bumper:1}),lines3('#7a3c18',.42,.018)),art(t){
  const {flank,plan,rear,fill,line,trace,disc,cut}=studio(t,TR),O='#ee5a1a',D='#7c1208',S='#a9abb0',K='#0b0a0b',V=y=>.836+(1030-y)/563,sx=x=>2.715-(x-75)/580,cx=x=>1.394-(x-850)/574;
  // a band between two heights that runs from the tail forward to x, its nose swept down to a point (e: how long)
  const band=(y0,y1,x,e)=>{const a=V(y0),b=V(y1),m=(a+b)/2,h=(a-b)/2,go=(k,c)=>fill(c,[2.8,m+h*k],[x+e*(1-(1-k)*.5),m+h*k],e?[x+e*.55,m+h*k,x+e*.15,m,x-e*.10*k,m-h*k]:[x,m-h*k],[2.8,m-h*k]);go(1,O);go(.40,K);go(.28,D);};
  flank(()=>{
   band(215,300,cx(1225),.21);band(645,728,cx(1550),.24);band(938,1014,-.6,0);
   for(const y of [738,920,1032])line(S,.018,[2.8,V(y)],[-.6,V(y)]);fill(S,...rect(-.6,V(896),2.8,V(766)));
   {const x=sx(210),y=V(425),h=k=>[[x,y-.190*k],[x+.150*k,y-.010,x+.170*k,y+.150*k,x+.075*k,y+.150*k],[x+.030*k,y+.150*k,x,y+.110*k,x,y+.070*k],[x,y+.110*k,x-.030*k,y+.150*k,x-.075*k,y+.150*k],[x-.170*k,y+.150*k,x-.150*k,y-.010,x,y-.190*k]];fill('#ecdc22',...h(1));fill(K,...h(.52));fill('#d02a3a',...rect(x-.030,y-.262,x+.030,y-.210));}
      for(const [w,y,z,k] of [["CHILDREN'S",455,.058,.80],['CHARITY RUN',510,.066,.78],['HOSPITALS',560,.046,.80]])cut(w,sx(210)-.185,V(y),z,'#a81e28',null,0,{align:'right',squash:k});
   cut('Miles for',sx(398),V(803),.092,O,K,.014,{slant:1,face:'Georgia, serif'});cut('Little Smiles',sx(398),V(864),.092,O,K,.014,{slant:1,face:'Georgia, serif',squash:.92});
  });
  plan(()=>{for(const k of [1,-1]){fill(O,...rect(1.02,k*.40,2.71,k*.58));fill(K,...rect(1.02,k*.45,2.71,k*.53));fill(D,...rect(1.02,k*.465,2.71,k*.515));}});
  rear(()=>{for(const [a,b,c] of [[2.18,2.33,O],[2.235,2.285,D],[1.37,1.515,O],[1.42,1.47,D],[1.07,1.305,S],[.865,.997,O],[.905,.955,D]])fill(c,...rect(-1,a,1,b));
   const y=1.86;for(const s of [-1,1])for(let i=0;i<4;i++)for(let j=0;j<3;j++)fill((i+j)%2?'#f0f0ee':'#26262a',...rect(s*(.24+i*.075),y-.10+j*.075,s*(.315+i*.075),y-.025+j*.075));disc('#c3222c',0,y+.10,.20);disc(K,0,y+.10,.18);cut('12',0,y+.125,.190,'#dfe6f4','#2c48a8',.014,{slant:1});cut('ANNUAL',0,y-.005,.045,'#f0f0ee',null,0);fill('#e9eaec',...rect(-.46,y-.30,.46,y-.045));fill('#24439c',...rect(-.44,y-.285,.44,y-.060));cut('COLLECTORS',0,y-.118,.098,'#f6f6f4','#c3222c',.012,{slant:1,squash:.95});cut('NATIONALS',0,y-.226,.098,'#f6f6f4','#c3222c',.012,{slant:1});});
 }},
 // Slate blue over white: a delivery truck of the fifties, lined out by hand, with a white bed and a red floor.
 'cv-l7873':{wheel:{...DEEP,front:DEEP},
  after:pickup({bed:'#eeeef2',planks:'#a02443',wall:[.14,.82]}),art(t){
  const {flank,plan,rear,fill,line,trace,cut,curve,disc}=studio(t,PU),W='#f0f0ee',R='#cf2432',K='#15161a',at=(x,y)=>[.81+(1300-x)/291,(738-(1300-x)*.012-y)/291+.02],P=l=>l.map(p=>at(...p));
  flank(()=>{
   const edge=[[660,318],[960,318],[1210,322],[1310,334],[1358,358],[1376,388],[1366,424],[1330,430],[1250,430],[1160,448],[1105,478],[1078,520],[1064,565]];
   trace((m,l,b)=>{const p=P(edge),z=at(560,565),q=at(560,318);curve(p)(m,l,b);l(z[0],z[1]);l(q[0],q[1]);},{fill:W});
   trace(curve(P([[742,330],[960,330],[1210,335],[1300,346],[1345,366],[1361,390],[1352,412],[1322,418],[1245,419],[1150,438],[1092,470],[1064,515],[1050,551]])),{line:R,w:.014});
   for(const y of [330,551]){const p=at(742,y),s=y>400?1:-1;line(R,.012,p,[p[0]+.045,p[1]-s*.030],[p[0]+.15,p[1]]);line(R,.012,p,[p[0]+.015,p[1]+s*.045]);}line(R,.012,at(742,551),at(1050,551));
   trace(curve(P([[775,350],[752,372],[752,450],[760,538],[900,541],[1036,541]])),{line:K,w:.005});
   // the haulier's banner, its tails streaming to the rear
   const b=P([[1046,464],[1032,398],[752,384],[788,418],[762,456]]);trace(poly(b),{line:K,w:.018});trace(poly(b),{fill:R});
   cut('SPEEDWAY',...at(920,427),.098,W,null,0,{slant:1,squash:.98});cut('Delivery',...at(885,492),.112,K,null,0,{slant:1,face:'Georgia, serif',font:'700',turn:.04});
   // a white line round each wing
   for(const l of [[[192,602],[205,540],[250,480],[320,450],[395,440],[470,462],[525,520],[548,612]],[[192,602],[240,606],[262,550],[320,496],[395,480],[455,505],[505,570],[524,615],[548,612]],[[1100,632],[1104,560],[1122,505],[1160,484],[1300,483],[1420,484],[1452,500],[1458,560],[1440,630]],[[1100,632],[1160,634],[1190,580],[1240,545],[1310,537],[1375,560],[1420,605],[1440,630]]])trace(curve(P(l)),{line:'#c9ced6',w:.010});
  });
  plan(()=>{const x=1.92,q=.42;
   // a round sign on the roof, a pennant across its top
   disc('#0f1a28',x,0,q);disc(W,x,0,q*.94);disc('#0f1a28',x,0,q*.74);disc(W,x,0,q*.70);
   [...'21ST ANNUAL CONVENTION'].forEach((ch,i,l)=>{const a=Math.PI+(i-(l.length-1)/2)*-.185;cut(ch,x+q*.82*Math.cos(a),q*.82*Math.sin(a),.054,K,null,0,{turn:a-Math.PI/2});});
   // a roadster seen from ahead: an engine between two wheels
   for(const k of [1,-1]){fill(K,...rect(x-.02,k*.14,x+.20,k*.23));fill('#9da2a8',...rect(x+.03,k*.155,x+.14,k*.215));line('#6d7278',.020,[x+.09,0],[x+.09,k*.15]);}fill(K,...rect(x-.13,-.10,x+.12,.10));for(let i=0;i<4;i++)for(const k of [1,-1])disc('#c9cdd2',x-.09+i*.05,k*.055,.018);fill('#8f959b',...rect(x+.12,-.065,x+.17,.065));
   const b=[[.30,-.40],[.46,-.54],[.38,-.30],[.52,-.22],[.42,0],[.46,.22],[.42,.42],[.34,.52],[.28,.40],[.24,.20],[.22,0],[.24,-.20]].map(([a,k])=>[x+a,k]);trace(curve(b,true),{line:W,w:.040});trace(curve(b,true),{fill:R});cut('ORANGE CO.',x+.335,.02,.090,W,null,0,{turn:Math.PI/2,slant:1,squash:.95});
  });
  rear(()=>{fill(W,...rect(-.75,.55,.75,1.30));});
 }},
 // Yellow that breaks up into flames over metallic grey, every tongue lined in pale blue.
 'cv-k3832':{wheel:{...DEEP,front:DEEP},
  after:pickup({wings:'#f2cf06',planks:'#a2683c',wall:[.42,.90]}),art(t){
  const {flank,plan,rear,fill,line,trace,cut,curve,disc,c}=studio(t,PU),Y='#f2cf06',B='#b9c9e4',K='#1c222a',at=(x,y,w)=>[.81+(1335-x)/300,(716+(1335-x)*.026-y)/300+.01,...w===undefined?[]:[w/300]];
  // grey shows wherever the yellow is taken off again; a pale line runs round what has been taken, a dark one outside it
  const open=(list,paths=[],ink,k=1)=>{
   const off=go=>{go({line:K,w:.032});go({line:B,w:.020});c.save();c.globalCompositeOperation='destination-out';go({fill:'#000'});go({line:'#000',w:.002});c.restore();if(ink)go({fill:ink});};
   for(const p of paths)off(f=>trace(curve(p,true),f));for(const l of [...list].reverse()){const q=l.map(([x,y,w],i)=>[x,y,i===l.length-1?.004:w*k]);off(f=>trace(poly(drop(q)),f));}};
  const E=l=>l.map(p=>at(...p)),V=l=>l.map(p=>{const q=at(...p);q[1]=.50+(q[1]-.50)*.80;return q;});
  flank(()=>{
   // the yellow: bonnet, wings, boards and the lower front of the cab
   trace((m,l,b)=>{curve(E([[640,568],[720,560],[780,536],[850,522],[930,508],[905,470],[930,425],[900,398],[850,392],[830,372],[880,350],[950,352],[985,330],[1090,342],[1160,338],[1215,318],[1240,230]]))(m,l,b);l(-.6,1.9);l(-.6,-.1);l(6,-.1);l(6,.45);},{fill:Y});
   open([E([[1410,352,50],[1370,362,44],[1310,368,26],[1235,384,20],[1185,404,22],[1110,418,22],[1040,438,24],[955,470,26],[860,488,28],[770,498,24],[690,508,20]]),
    E([[1385,310,42],[1355,322,34],[1310,344,20],[1235,376,12]]),E([[1285,308,42],[1255,328,32],[1220,352,20],[1160,392,12]]),E([[1178,350,38],[1155,372,28],[1110,402,16],[1060,425,8]]),E([[1090,384,32],[1060,400,26],[1010,425,16],[960,446,8]]),
    E([[1045,372,36],[1005,372,30],[945,378,24],[880,394,24],[800,408,30]]),E([[905,418,44],[860,430,40],[800,450,30],[730,480,16]]),E([[990,432,34],[950,448,26],[900,470,18],[850,482,12]]),E([[1040,468,32],[1000,474,28],[940,482,20],[860,490,12]]),E([[925,497,38],[870,508,34],[800,522,24],[740,536,18],[695,552,8]]),E([[770,530,28],[730,540,18],[690,560,5]]),
    E([[1215,312,24],[1130,322,32],[1040,318,38],[960,322,34],[900,332,34],[830,345,34]])],[],0,.74);
   // on the front wing the other way about: a grey blaze that licks back from the arch
   open([V([[1430,436,18],[1375,438,34],[1320,452,34],[1262,470,20],[1190,468,3]]),V([[1380,470,60],[1310,482,48],[1240,492,24],[1175,488,14],[1122,512,3]]),V([[1330,500,46],[1260,516,40],[1200,535,28],[1150,556,14],[1122,590,3]])],[V([[1330,470],[1390,432],[1440,424],[1470,446],[1478,520],[1470,598],[1448,570],[1425,532],[1385,512],[1330,508],[1290,520],[1280,500]])],'#59666e');
   // along the bed the yellow laps up behind the wing
   {const p=E([[60,462],[130,462],[185,458],[240,446],[300,430],[380,424],[455,424],[505,438],[545,462],[590,488],[640,536]]);trace((m,l,b)=>{curve(p)(m,l,b);l(3.02,.2);l(6,.2);},{fill:Y});for(const [q,w] of [[K,.030],[B,.018]])trace(curve(p),{line:q,w});}
   trace((m,l)=>{m(3.02,2);l(3.02,.2);l(2.94,.2);l(2.94,2);},{fill:'rgba(0,0,0,0)'});
  });
  plan(()=>{
   fill(Y,...rect(-.4,-1.2,1.20,1.2));fill(Y,...rect(1.20,-.80,2.62,.80));
   // over the roof: a row of drops with their tails to the rear
   open([[-.66,1.70,.10],[-.54,1.92,.09],[-.42,1.76,.10],[-.28,2.04,.10],[-.13,2.10,.10],[.02,2.05,.11],[.17,2.10,.10],[.31,2.04,.10],[.44,1.78,.10],[.56,1.94,.09],[.68,1.70,.10]].flatMap(([y,x,w],i)=>{const q=i%2?-1:1;return [[[x,y,w],[x+.10,y,w*.80],[x+.26,y+q*.02,w*.34],[x+.42,y+q*.05,w*.50],[x+.60,y+q*.06,.10],[2.95,y+q*.06,.15]]];}).concat([-.60,-.48,-.35,-.205,-.055,.095,.24,.375,.50,.62].map((y,i)=>{const x=2.30+.05*(i%3);return [[x,y,.075],[x+.09,y,.062],[x+.22,y,.030],[x+.42,y,.12]];})),[[[2.66,-.9],[2.66,.9],[3.2,.9],[3.2,-.9]]]);
   // and the bonnet: slim ones that grow from the foot of the screen
   open([[-.60,.72,.07],[-.44,.55,.08],[-.30,.70,.07],[-.17,.46,.085],[-.05,.64,.07],[.07,.50,.08],[.19,.68,.07],[.31,.52,.085],[.45,.66,.07],[.60,.62,.07]].map(([y,x,w],i)=>[[x,y,w],[x+.07,y,w*.8],[x+.20,y+(i%2?.012:-.012),w*.34],[x+.42,y*.93,.030],[1.14,y*.90,.050]]));
   // the sign on the roof
   {const x=1.62,V={turn:Math.PI/2};for(const k of [1,-1])for(const [a,b] of [[-.10,.17],[.02,.21],[.13,.18]])trace(poly(ribbon([[x+a+.05,k*.20,.10],[x+a,k*.32,.07],[x+a-.09,k*(.33+b*.4),.030],[x+a-.13,k*(.38+b*.4),.004]])),{fill:'#d8421c',line:'#1a1410',w:.012});
    fill('#14161c',...rect(x-.20,-.31,x+.21,.31));fill('#c3222c',[x+.19,-.27],[x+.23,.02],[x+.19,.27],[x+.10,.27],[x+.10,-.27]);cut('20TH',x+.025,0,.155,'#c9ced4','#4a5058',.010,{...V,squash:1.12});cut('ANNUAL',x+.147,0,.055,'#f2f2ee',null,0,{...V,slant:1});cut('COLLECTORS',x-.085,0,.062,'#f2f2ee',null,0,{...V,squash:.92});cut('CONVENTION',x-.155,0,.060,'#f2f2ee',null,0,{...V,squash:.92});}
  });
  rear(()=>{fill(Y,...rect(-1,.1,1,.60));});
 }},
 // Black flake: a cinema sign with a frame of lamps on each side of the box, pinstripes above and below, a red and a blue stroke on the door.
 'cv-v0521':{wheel:{count:6,width:.0640,lip:.030,twist:0,dish:.050,taper:[1.05,1.10,1.25,1.45],polished:true,hub:true,tone:'#e6e4dc',cap:'#a7a294'},after:lorry,bay:LORRY.bay,art(t){
  const {flank,plan,rear,fill,line,trace,cut,curve,disc,blend}=studio(t,LR),R='#c9283c',B='#3a6fc0',Y='#f0dc1e',at=(x,y)=>[2.13+(1225-x)/240.5,(800+(1440-x)*.030-y)/238.6],ab=(x,y)=>[1+(1440-x)/238.6,(800-y)/238.6];
  flank(()=>{
   const [x1,y1]=at(200,205),[x0,y0]=at(1050,425),mx=(x0+x1)/2,my=(y0+y1)/2,P=(l,s,v,col,w)=>trace(curve(l.map(([a,b])=>[mx+s*a,my+v*(.520+b)])),{line:col,w});
   for(const s of [1,-1])for(const v of [1,-1]){
    for(const [a,b,c0] of [[.02,.30,.10],[.02,.24,.18],[.02,.18,.26]])P([[a,b+.02],[a+c0*.55,b*.72],[a+c0*.9,b*.30],[a+c0*1.6,.0]],s,v,R,.018);P([[.10,.0],[.05,.12],[.14,.20],[.22,.16],[.19,.09]],s,v,R,.013);
    for(const [k,h] of [[0,.29],[.05,.235],[.10,.18]])P([[.24+k*.4,h],[.33+k,h*.50],[.50+k,h*.26],[.78+k,.10-k*.4],[1.10+k,.02]],s,v,B,.020);P([[.30,.02],[.36,.16],[.50,.25],[.62,.22],[.52,.15],[.42,.17]],s,v,B,.013);P([[.52,.20],[.74,.13],[1.02,.070]],s,v,B,.030);
    trace(poly([[.62,.235],[.95,.150],[1.18,.115],[1.10,.175],[1.40,.075],[1.72,.010],[1.36,.045],[1.12,.120],[1.16,.075],[.92,.120]].map(([a,b])=>[mx+s*a,my+v*(.520+b)])),{fill:Y});
   }
   for(const s of [1,-1]){const e=mx+s*(x1-x0)/2;for(const v of [1,-1]){trace(curve([[e,my+v*.05],[e+s*.10,my+v*.13],[e+s*.05,my+v*.22],[e+s*.09,my+v*.36]]),{line:R,w:.018});trace(curve([[e,my],[e+s*.14,my+v*.06],[e+s*.09,my+v*.17],[e+s*.02,my+v*.25]]),{line:'#5a4fae',w:.018});trace(curve([[e+s*.17,my],[e+s*.10,my+v*.05],[e,my+v*.10]]),{line:R,w:.012});}}
   fill(blend(x1,0,x0,0,'#6e2468','#a42c58',[1,'#6a2a78']),...rect(x0,y0,x1,y1));line('#c33a3a',.014,[x0,y0],[x1,y0],[x1,y1],[x0,y1],[x0,y0]);
   const ix0=x0+.155,ix1=x1-.120,iy0=y0+.135,iy1=y1-.130;fill('#ece0bc',...rect(ix0,iy0,ix1,iy1));line('#c33a3a',.010,[ix0,iy0],[ix1,iy0],[ix1,iy1],[ix0,iy1],[ix0,iy0]);
   for(let i=0;i<21;i++)for(const y of [y0+.066,y1-.066]){const x=mix(x0+.065,x1-.060,i/20);disc('#d06a1c',x,y,.052);disc('#f6d62a',x,y,.042);}
   for(const x of [x0+.068,x1-.060])for(const y of [y0+.225,y1-.225]){disc('#d06a1c',x,y,.052);disc('#f6d62a',x,y,.042);}
   for(const s of [1,-1]){const e=s>0?ix1:ix0;for(const v of [1,-1]){trace(curve([[e,my+v*.045],[e-s*.20,my+v*.012],[e-s*.40,my+v*.006]]),{line:R,w:.012});trace(curve([[e,my+v*.10],[e-s*.12,my+v*.035],[e-s*.30,my+v*.020]]),{line:R,w:.010});}}
   for(const [w,y,k] of [['CELEBRATING 25 YEARS OF',my+.185,.62],['COLLECTOR CONVENTIONS',my-.190,.655]]){cut(w,mx+.014,y-.014,.235,'#8fb0d8',null,0,{squash:k,font:'700',face:'Impact, Arial Narrow, Arial, sans-serif'});cut(w,mx,y,.235,'#8c1e4c',null,0,{squash:k,font:'700',face:'Impact, Arial Narrow, Arial, sans-serif'});}
   // the door: a long red dagger that turns the corner and runs forward, a blue one over it
   const Q=l=>l.map(p=>ab(...p));
   trace((m,l,b)=>{curve(Q([[1257,150],[1262,240],[1272,310],[1298,372],[1284,410],[1270,440],[1296,478],[1370,482],[1440,490],[1500,506],[1552,540]]))(m,l,b);const z=Q([[1552,540],[1490,518],[1430,504],[1360,497],[1300,500],[1258,512]]);curve(z)((x,y)=>l(x,y),l,b);l(...ab(1252,330));},{fill:R});
   trace((m,l,b)=>{curve(Q([[1306,470],[1360,462],[1396,444],[1450,446],[1500,470],[1552,522]]))(m,l,b);curve(Q([[1552,522],[1490,484],[1440,466],[1392,474],[1306,474]]))((x,y)=>l(x,y),l,b);},{fill:B});
  });
  plan(()=>{
   // gold along the edges of the fairing; the sign of the show on the roof of the box
   for(const k of [1,-1])trace(curve([[.46,k*.10],[.60,k*.62],[1.0,k*.84],[1.9,k*.90]]),{line:'#c9962c',w:.022});
   const V={turn:Math.PI/2},x=3.55;
   for(const [c,k] of [['#38a4d8',.030],['#0c0c10',.0]])trace(poly([[x-.62-k,-.66-k],[x+.42+k,-.66-k],[x+.42+k,.66+k],[x-.62-k,.66+k]]),{fill:c});
   cut('25',x+.05,-.02,.62,'#d9e3ea','#b59a34',.030,{...V,squash:1.05});cut('TH',x+.26,.50,.16,R,'#f4f4f2',.012,{...V,slant:1});cut('ANNUAL',x+.52,0,.14,'#f2f2ee','#0c0c10',.02,{...V,slant:1});cut('COLLECTORS CONVENTION',x-.365,0,.092,R,'#f4f4f2',.012,{...V,squash:.92});cut('LOS ANGELES 2011',x-.515,0,.075,'#f4f4f2',null,0,V);
  });
  rear(()=>{});
 }},
 // Pearl white over gold flake; flames that go from black through rust to nothing, on the flank, on the teardrop and under the roof.
 'cv-p2197':{wheel:DEEP,after:several(deco,glazed('#15171a')),art(t){
  const {flank,plan,rear,fill,line,trace,cut,curve,disc,blend,fire,c}=studio(t,DV),W='#f1efe9',E='#b4532a',K='#17131a',at=(x,y,...w)=>[.8+(1370-x)/278,(690-y)/278*.985,...w.map(v=>v/278)];
  const L=l=>l.map(p=>at(...p)),blaze=(body,licks,x0,x1)=>{const [a]=at(x0,0),[b]=at(x1,0),g=blend(a,0,b,0,K,[.26,'#241419'],[.46,'#662a16'],[1,'#ac5224']),all=[curve(L(body),true),...licks.map(l=>poly(ribbon(L(l.map(([x,y,w],i)=>[x,y,Math.max(2,w*(i?.62:.80))])))))];for(const s of [{line:E,w:.020},{fill:g}])for(const p of all)trace(p,s);};
  flank(()=>{
   // white: the roof, the bonnet and the nose
   trace((m,l,b)=>{m(6,at(0,302)[1]);l(...at(1330,302));curve(L([[1330,302],[1400,306],[1450,325],[1484,366],[1506,430],[1530,520],[1545,600]]))((x,y)=>l(x,y),l,b);l(-.6,-.1);l(-.6,3);l(6,3);},{fill:W});
   line('#8a7a44',.008,[6,at(0,302)[1]],at(1330,302));
   // the panel under the roof
   {const S=[[968,178],[905,258],[868,258],[862,240],[858,215],[866,190],[920,178]];blaze(S,[[[940,186,20],[880,192,18],[820,200,16],[760,190,14],[700,182,14],[620,200,12],[540,205,8],[440,214,2]],[[890,215,30],[820,222,24],[750,215,18],[690,225,14],[620,215,12],[540,222,10],[418,256,2]],[[880,240,26],[820,240,18],[770,228,14],[710,235,10],[660,222,8],[610,206,3]],[[875,205,22],[800,190,14],[750,180,9],[690,195,3]],[[870,250,16],[810,254,10],[750,240,6],[700,250,2]]],980,420);line(E,.030,at(966,180),at(904,258));}
   // the long flank
   blaze([[1452,330],[1400,318],[1330,314],[1290,322],[1262,318],[1210,340],[1172,372],[1140,400],[1092,432],[1110,440],[1190,408],[1270,372],[1360,346],[1440,342]],
    [[[1330,322,18],[1240,336,30],[1160,326,26],[1100,322,22],[1050,330,22],[985,322,24],[900,338,18],[840,324,14],[760,330,12],[700,352,10],[620,338,9],[540,340,7],[440,382,2]],
     [[1180,360,40],[1090,352,34],[1030,372,30],[960,350,26],[900,366,24],[830,344,20],[770,366,16],[700,380,12],[620,372,8],[530,362,3]],
     [[1150,390,44],[1060,398,36],[990,390,30],[930,412,28],[870,392,24],[810,388,18],[750,398,14],[700,392,8],[650,380,3]],
     [[1110,425,34],[1030,440,30],[960,426,26],[900,440,22],[840,428,18],[790,450,14],[740,440,8],[705,420,3]],
     [[1000,432,20],[950,456,18],[880,452,14],[820,468,10],[760,462,3]],[[1060,410,20],[1010,404,16],[960,398,10],[915,380,3]]],1420,440);
   trace(curve(L([[704,440],[722,470],[748,486],[860,488],[1010,484],[1090,455],[1180,420],[1290,372],[1380,346],[1450,342],[1478,372]])),{line:'#a8644e',w:.010});
   // under the front wing's crest
   blaze([[1272,440],[1235,465],[1222,540],[1205,606],[1180,600],[1176,560],[1190,520],[1200,480],[1240,440]],[[[1210,500,34],[1170,520,24],[1130,500,14],[1080,490,3]],[[1200,540,36],[1140,556,26],[1090,544,16],[1040,575,10],[985,606,2]],[[1190,575,30],[1130,588,22],[1070,578,14],[1010,592,10],[905,606,2]],[[1240,460,24],[1190,470,16],[1140,462,10],[1090,470,3]]],1260,900);
   trace(curve(L([[1186,616],[1216,610],[1240,540],[1262,470],[1300,424],[1360,398],[1420,404],[1470,430],[1505,480],[1528,560]])),{line:E,w:.020});
   // the teardrop, above and below its spear
   blaze([[680,530],[690,500],[668,462],[640,440],[618,446],[640,480],[650,520]],[[[650,470,30],[590,462,26],[540,448,20],[490,452,14],[430,452,10],[385,468,2]],[[660,500,34],[600,498,28],[540,484,22],[480,500,16],[420,488,12],[340,524,2]],[[655,520,24],[600,528,18],[540,520,14],[480,528,8],[420,520,3]]],690,330);
   blaze([[684,574],[690,612],[668,632],[628,632],[606,608],[620,582],[650,574]],[[[640,590,24],[580,590,20],[520,584,16],[460,600,12],[400,594,9],[320,604,3]],[[640,618,28],[570,618,22],[500,612,16],[430,624,14],[360,604,12],[290,612,9],[200,614,2]],[[610,630,14],[540,632,10],[470,634,8],[380,622,5],[262,634,2]]],690,200);
   trace(curve(L([[704,560],[698,500],[672,452],[630,424],[585,414]])),{line:E,w:.018});trace(curve(L([[704,570],[700,620],[672,640],[600,642]])),{line:E,w:.018});
  });
  plan(()=>{
   fill(W,[1.02,-.80],[1.02,.80],[4.46,.80],[4.46,-.80]);fill(W,[1.06,-.72],[.62,-.60],[.30,-.44],[-.3,-.36],[-.3,.36],[.30,.44],[.62,.60],[1.06,.72]);
   for(const k of [1,-1])trace(curve([[-.05,k*.37],[.30,k*.45],[.62,k*.61],[1.02,k*.74]]),{line:E,w:.016});
   // flames beside the pod, and the sign of the show on it
   for(const k of [1,-1]){const f=[[[1.72,k*.44],[1.70,k*.60],[1.86,k*.62],[1.98,k*.54],[1.90,k*.42]],[[[1.85,k*.56,.07],[2.20,k*.54,.05],[2.60,k*.60,.04],[3.10,k*.55,.03],[3.70,k*.60,.006]],[[1.88,k*.47,.07],[2.25,k*.45,.05],[2.55,k*.50,.035],[2.95,k*.44,.024],[3.35,k*.48,.006]]]],g=blend(1.7,0,3.7,0,K,[.4,'#3a1a16'],[1,'#a24a20']),all=[curve(f[0],true),...f[1].map(l=>poly(ribbon(l)))];for(const q of [{line:E,w:.022},{fill:g}])for(const p of all)trace(p,q);}
  });
  rear(()=>{
   fill(W,...rect(-1.2,1.345,1.2,2.4));line('#8a7a44',.008,[-1.2,1.345],[1.2,1.345]);
   for(const k of [1,-1]){const f=[[k*.16,.62],[k*.40,.60],[k*.44,.70],[k*.30,.76],[k*.18,.72]],l=[[[k*.36,.66,.10],[k*.46,.84,.07],[k*.42,1.02,.05],[k*.50,1.24,.006]],[[k*.22,.70,.09],[k*.26,.86,.06],[k*.20,1.00,.04],[k*.26,1.16,.006]]],g=blend(0,.62,0,1.2,K,[.4,'#3a1a16'],[1,'#a24a20']);for(const q of [{line:E,w:.020},{fill:g}]){trace(curve(f,true),q);for(const p of l)trace(poly(ribbon(p)),q);}}
   disc('#e8862c',0,1.02,.215);disc(K,0,1.02,.20);disc('#1c2f9a',0,1.02,.165);cut('23RD',0,1.105,.055,W,null,0);cut('COLLECTORS',0,1.035,.052,W,K,.008,{squash:.92});cut('CONVENTION',0,.970,.052,W,K,.008,{squash:.92});cut('LA 2009',0,.905,.040,'#f0c24a',null,0,{slant:1});
  });
 }},
// Copper plate under a deep red clear coat: the flames are what is left bare. Traced from the picture in its own points.
 'cv-r8436':van({row:{wheel:{...FIVE,width:.0420,taper:[1.05,.95,1.12,1.45]}},art(t){
  const T1=studio(t,{front:.650,wb:2.921,half:2.640,y:.62}),{flank,plan,blend,trace,curve,cut,disc}=T1,K='#120c0c',W='#e9e6e2';
  const fold=x=>388+(x-100)*.02+(x>900?25*((x-900)/440)**2:0),at=(x,py)=>{const s=fold(x);return [(1880-x)/387,py>s?.805-(py-s)/372:py>s-120?.805+(s-py)*.285/120:1.09+(s-120-py)/336];};
  const L=l=>l.map(([x,y,w])=>w===undefined?at(x,y):[...at(x,y),w/372]),red=()=>blend(1,.2,1,1.7,'#a00d1c','#8c0a18','#a81426','#c02a3e'),lay=(body,licks,f)=>{if(body)trace(poly(L(body)),{fill:f});for(const l of licks)trace(poly(drop(L(l))),{fill:f});};
  const hole=fn=>{const {c}=t;c.save();c.globalCompositeOperation='destination-out';fn();c.restore();},bare=l=>hole(()=>lay(null,l,'#000')),run=l=>{const f=red();for(const q of l)trace(poly(ribbon(L(q))),{fill:f});},shape=l=>trace(curve(L(l),true),{fill:red()});
  flank(()=>{
   // behind the door, under the gutter
   trace((m,l,b)=>{m(...at(996,122));l(...at(930,282));curve(L([[930,282],[880,262],[830,268],[760,262],[680,262],[600,250],[520,246],[430,236],[340,225],[330,205],[420,200],[460,180],[420,160],[380,150],[400,128],[430,112],[560,108],[700,112],[880,118],[996,122]]))((x,y)=>l(x,y),l,b);},{fill:red()});
   run([[[420,122,20],[350,112,9],[235,112,1]],[[450,166,46],[360,160,20],[240,140,1]],[[430,210,24],[340,220,12],[205,214,1]],[[460,240,16],[380,240,9],[270,226,1]]]);
   bare([[[880,158,24],[810,156,18],[730,135,9],[640,116,4],[540,108,1]],[[785,192,44],[700,184,38],[620,210,24],[550,242,12],[450,254,2]],[[880,229,46],[820,234,30],[760,247,14],[690,258,3]],[[705,219,36],[630,225,26],[560,236,12],[470,230,2]],[[578,142,44],[500,134,30],[420,116,13],[330,106,2]],[[530,196,36],[460,204,26],[380,184,15],[290,170,7],[210,164,1]],[[375,141,40],[310,137,27],[250,124,11],[190,114,1]],[[325,198,34],[270,199,22],[215,196,6]],[[505,233,24],[440,237,15],[370,224,7],[290,212,1]]]);
   // from the front wheel under the door to the load bay
   trace((m,l,b)=>{m(...at(1545,474));l(...at(1500,494));curve(L([[1500,494],[1468,520],[1440,565],[1412,625],[1390,668]]))((x,y)=>l(x,y),l,b);l(...at(1180,662));curve(L([[1180,662],[1120,636],[1030,632],[960,612],[880,606],[800,580],[720,552],[760,520],[700,490],[640,455],[560,428],[660,432],[760,446],[840,464],[900,450],[1000,436],[1100,438],[1200,447],[1300,456],[1440,464],[1545,474]]))((x,y)=>l(x,y),l,b);},{fill:red()});
   run([[[800,470,18],[700,440,12],[600,425,1]],[[860,500,26],[770,488,12],[690,480,1]],[[850,556,26],[770,536,12],[700,528,1]],[[900,600,20],[800,590,14],[700,556,1]]]);
   bare([[[775,474,54],[700,464,38],[640,440,13],[590,424,1]],[[1012,482,58],[935,482,46],[880,466,18],[800,454,2]],[[1152,503,42],[1060,500,36],[985,530,22],[900,555,8],[800,560,1]],[[1366,510,44],[1285,500,36],[1200,488,11],[1130,476,1]],[[1325,570,54],[1215,570,44],[1120,545,18],[1030,530,4]],[[1105,573,34],[1030,575,28],[960,565,13],[880,555,2]],[[882,518,36],[810,520,24],[750,508,9],[690,494,1]],[[898,581,32],[820,575,20],[760,555,7],[710,540,1]],[[1140,630,36],[1060,618,26],[980,610,8],[930,606,1]]]);
   // over the wheel at the back
   trace((m,l,b)=>{m(...at(715,550));curve(L([[715,550],[660,505],[640,470],[600,440],[560,418],[500,408],[420,408],[340,412],[250,410],[150,404],[200,440],[130,424],[104,424],[140,470],[190,520],[240,560],[282,590]]))((x,y)=>l(x,y),l,b);l(...at(300,570));l(...at(350,498));l(...at(640,498));},{fill:red()});
   bare([[[388,444,62],[310,442,42],[250,422,12],[170,406,1]],[[268,480,56],[200,466,36],[140,438,10],[105,424,1]],[[205,545,60],[150,500,26],[110,455,4]]]);
   // date and place between the mouldings
   for(const [e,ink,w,k] of [['#b01a26','#b01a26',.010,.008],[null,K,0,0]])cut('Los Angeles, October 13-17, 2010',3.550+(t.flipped()?1:-1)*k,.945-k,.094,ink,e,w,{slant:1,squash:1.0,face:'Georgia, "Times New Roman", "Liberation Serif", serif'});
  });
  plan(()=>{
   // the bonnet: red from its front edge, bare drops that run out at the windscreen
   const f='#980c1a';trace(poly([[-.30,-.95],[.30,-.95],[.52,-.80],[.52,.80],[.30,.95],[-.30,.95]]),{fill:f});
   for(const k of [1,-1]){for(const l of [[[.45,k*.0,.17],[.62,k*.02,.10],[.80,k*-.01,.05],[1.02,k*.01,.004]],[[.45,k*.22,.16],[.60,k*.25,.10],[.76,k*.21,.055],[.98,k*.235,.004]],[[.45,k*.44,.16],[.62,k*.42,.09],[.80,k*.46,.05],[1.03,k*.44,.004]],[[.45,k*.64,.16],[.58,k*.67,.09],[.74,k*.64,.05],[.95,k*.67,.004]]])trace(poly(ribbon(l)),{fill:f});
    for(const l of [[[.34,k*.11,.105],[.46,k*.10,.082],[.62,k*.13,.05],[.80,k*.10,.03]],[[.24,k*.33,.10],[.38,k*.34,.082],[.54,k*.31,.05],[.72,k*.34,.03]],[[.36,k*.54,.10],[.50,k*.55,.08],[.64,k*.52,.05],[.80,k*.56,.03]],[[.26,k*.73,.085],[.42,k*.75,.07],[.58,k*.73,.05],[.78,k*.76,.03]]])hole(()=>trace(poly(drop(l)),{fill:'#000'}));}
   // the sign on the roof: a board with a wheel in the middle, licks of silver on both sides
   const S='#cfcac8',half=[[2.28,.115],[2.34,.125],[2.37,.075],[2.42,.085],[2.45,.20],[2.52,.285],[2.62,.300],[2.72,.275],[2.90,.300],[3.10,.255],[3.30,.290],[3.46,.330],[3.58,.300],[3.60,.10],[3.72,.095],[3.86,.055],[3.94,.0]];
   for(const k of [1,-1]){for(const l of [[[2.46,k*.33,.10],[2.60,k*.46,.075],[2.86,k*.41,.055],[3.12,k*.47,.050],[3.40,k*.42,.035],[3.66,k*.45,.020],[3.98,k*.39,.003]],[[2.56,k*.30,.06],[2.84,k*.345,.040],[3.16,k*.315,.035],[3.50,k*.37,.026],[3.84,k*.34,.003]]])trace(poly(ribbon(l)),{fill:S});}
   trace(poly([...half,...[...half].reverse().map(([d,x])=>[d,-x])]),{fill:W,line:'#7d6a66',w:.010});
   trace(poly([[2.80,-.245],[2.80,.245],[3.10,.215],[3.42,.245],[3.42,-.245],[3.10,-.215]]),{fill:'#d5d1ce',line:'#4a3f3d',w:.008});
   disc(K,3.110,0,.212);disc(S,3.110,0,.176);disc(K,3.110,0,.150);for(let i=0;i<6;i++){const a=i*Math.PI/3+.26,c=Math.cos(a),q=Math.sin(a);trace(poly([[3.110-q*.020,c*.020],[3.110+c*.148-q*.034,q*.148+c*.034],[3.110+c*.148+q*.034,q*.148-c*.034],[3.110+q*.020,-c*.020]]),{fill:S});}disc(S,3.110,0,.050);disc(K,3.110,0,.018);
   const row=(x,d,h,o)=>{t.c.save();cut(x,d,0,h,K,null,0,{...T,...o});t.c.restore();};
   row('24TH',2.545,.085);row('ANNUAL COLLECTORS',2.645,.046,{squash:.82});row('CONVENTION',2.715,.060,{squash:.92});row('LOS ANGELES',3.510,.056,{squash:.9});row('2010',3.665,.060);
  });
 }}),
// White along every edge of the body, a different dark pattern in every field between, thin gold lines round them.
 'cv-glh74':van({bumper:'#a87a1c',steel:[.22,.90,.40],face:'#a87a1c',shut:'#6f6d66',row:{wheel:{count:5,width:.0560,lip:.024,twist:0,dish:.050,hub:true,polished:false,taper:[1.30,1.05,.95,.90],cap:'#8f9092',tone:'#0d0e10'}},
  more:[(ctx,kit,tools)=>{const {G,spec}=ctx;for(const k of [0,1]){const r=(k?spec.tyres.rimR:spec.tyres.rimF)*.0127;tools.hoop(ctx,k,[[r+.006,.001],[r+.004,.010],[r-.020,.010],[r-.026,-.004]],kit.lin('#b8872a'),kit.CHROME);}},glazed('#0a0c0e'),branded('RACING',[0,1],{h:.040,arc:.62})],
  art(t){
  const T1=studio(t,{front:.650,wb:2.921,half:2.640,y:.62}),{c,flank,plan,blend,trace,curve,cut,disc}=T1,GOLD='#b98a34',INK='#0b0f12',TEAL='#2c6664',PALE='#4d8f88';
  // a field: its outline gets a gold line, and what is drawn in it stays inside
  const field=(pts,ground,fn)=>{const p=poly(pts);trace(p,{line:GOLD,w:.030});c.save();trace(p,{fill:ground});c.clip();fn?.();c.restore();};
  const rnd=(i,k=1)=>{const v=Math.sin(i*127.1+k*311.7)*43758.5453;return v-Math.floor(v);},hem=(a,b,n,o=.055)=>range(n,u=>{const d=mix(a,b,u);return [d,HEM(d)-V.low+o];}).reverse();
  const chamfer=(a,b,d,e,q=.03)=>[[a+q,b],[d-q,b],[d,b+q],[d,e-q],[d-q,e],[a+q,e],[a,e-q],[a,b+q]];
  flank(()=>{
   // under the gutter: scrolls on slate, and a gold pennant with the name of the show
   field([[2.500,1.128],[2.330,1.600],[4.165,1.612],[4.372,1.128]],'#2a3439',()=>{
    for(let i=0;i<64;i++){const x=2.35+rnd(i)*2.05,y=1.12+rnd(i,2)*.50,r=.030+rnd(i,3)*.035,a=rnd(i,4)*6.28;trace(curve(range(7,u=>[x+r*(1-u*.8)*Math.cos(a+u*7),y+r*(1-u*.8)*Math.sin(a+u*7)])),{line:i%3?'#4a5a60':'#3f7f7c',w:.010});}
    trace(curve([[2.62,1.33],[2.80,1.20],[3.20,1.16],[3.70,1.18],[4.10,1.30],[4.16,1.45],[3.95,1.56],[3.40,1.55],[2.90,1.48]],true),{fill:'#2f6f70'});
    const flag=[[2.60,1.215],[2.72,1.345],[2.66,1.470],[3.30,1.500],[4.02,1.545],[3.92,1.420],[4.08,1.290],[3.40,1.250]];trace(poly(flag),{line:INK,w:.040});trace(poly(flag),{fill:blend(2.6,1.2,4.1,1.5,'#c08f3c','#b5833a','#9a6a2c')});
    cut('NATIONALS',3.350,1.378,.150,INK,null,0,{squash:.98,slant:1,turn:(t.flipped()?1:-1)*.030});
   });
   // between the mouldings: the skin of a snake, and fans on the door
   field(chamfer(2.540,.845,4.560,1.020),INK,()=>{
    for(let i=0;i<72;i++)for(let j=0;j<7;j++){const x=2.52+i*.030+(j%2)*.015,y=.850+j*.029,s=Math.sin(x*7.4)*.055+.935,k=Math.abs(y-s)<.030+.018*Math.sin(x*22);if(!k)trace(poly([[x-.012,y],[x,y+.012],[x+.012,y],[x,y-.012]]),{fill:(i+j)%5?TEAL:PALE});}
   });
   field(chamfer(1.400,.845,2.450,1.020),'#14181b',()=>{
    for(let i=0;i<7;i++){const x=1.475+i*.150;for(let k=0;k<20;k++){const a=k*Math.PI/10,q=k%2?.060:.078;trace(poly([[x+.022*Math.cos(a),.932+.016*Math.sin(a)],[x+q*Math.cos(a+.05),.932+1.15*q*Math.sin(a+.05)],[x+q*Math.cos(a+.17),.932+1.15*q*Math.sin(a+.17)]]),{fill:'#5a666b'});}trace(poly([[x-.030,.932],[x,.950],[x+.030,.932],[x,.914]]),{line:'#8b979b',w:.007});}
   });
   // below: a net of teal wire behind the door, gold running down over teal on it
   field([[2.540,.768],[4.590,.768],...hem(2.540,4.590,44)],INK,()=>{
    for(let i=-14;i<48;i++)for(const k of [1,-1]){const x=2.5+i*.050;trace(poly([[x-.0045,k>0?.15:.85],[x+.0045,k>0?.15:.85],[x+.60+.0045,k>0?.85:.15],[x+.60-.0045,k>0?.85:.15]]),{fill:'#2f6260'});}
   });
   field(chamfer(1.400,.225,2.450,.755),blend(1,.75,1,.2,'#8a7440','#4d7464','#2f7472','#255f60'),()=>{
    for(let i=0;i<90;i++){const x=1.40+rnd(i)*1.05,y=.60+rnd(i,2)*.16,r=.010+rnd(i,3)*.030;disc(i%3?'#a87c30':'#3b6f68',x,y,r);}
    for(let i=0;i<19;i++){const x=1.43+i*.054+rnd(i,5)*.02,l=.12+rnd(i,6)*.28;trace(poly(drop([[x,.62-l,.024],[x,.62-l+.05,.012],[x,.66,.014]])),{fill:'#b38a3a'});}
    for(let i=0;i<11;i++){const x=1.42+rnd(i,7)*.40,l=.14+rnd(i,8)*.30;trace(poly(drop([[x,.60-l,.030],[x,.60-l+.07,.016],[x+.02,.60,.030]])),{fill:'#141a1c'});}
   });
   // the wing: patches above the moulding, a tiger's stripes below it
   field([[.110,.832],[1.060,.832],[1.045,.900],[1.095,.950],[1.095,1.120],[.110,1.10]],blend(0,.84,0,1.08,'#101a1d','#1f5455','#2f7574'),()=>{
    for(let i=0;i<46;i++){const x=rnd(i)*1.08,y=.84+rnd(i,2)*.10*(i%3?1:1.7),r=.024+rnd(i,3)*.034;trace(poly(star(x,y,r,rnd(i,4)*6,.72,5)),{fill:i%4?'#0c1215':'#3f8a86'});}
   });
   field([[1.180,.832],[1.290,.832],[1.290,1.040],[1.215,1.10],[1.165,1.10],[1.160,.95],[1.110,.900],[1.112,.832]],'#1c4a4b',()=>{for(let i=0;i<14;i++)disc(i%2?'#0c1215':'#2f7574',1.11+rnd(i)*.2,.84+rnd(i,2)*.26,.03);});
   field([[.125,.768],[1.310,.768],...hem(.125,1.310,30)],INK,()=>{
    for(let i=0;i<15;i++){const x=.02+i*.092,y=.36+rnd(i)*.05;for(const [q,w] of [[0,.034],[.19,.030]])trace(poly(ribbon([[x,y+q,.003],[x+.045,y+q+.06,w],[x+.030,y+q+.13,w*.8],[x+.085,y+q+.21,.003]])),{fill:i%3?'#35807c':'#4f9a92'});}
   });
  });
  plan(()=>{
   // the bonnet: black down the middle with a gold spear, mottled teal beside it
   for(const k of [1,-1]){const L=[[.065,k*.40],[.30,k*.455],[.70,k*.485],[1.040,k*.500],[1.040,k*.95],[.065,k*.95]];field(L,'#255c5c',()=>{for(let i=0;i<120;i++)trace(poly(star(.06+rnd(i)*1,k*(.40+rnd(i,2)*.45),.016+rnd(i,3)*.040,rnd(i,4)*6,.6,5)),{fill:['#12282b','#2f7774','#0d1719','#3b8a86'][i%4]});});}
   field([[.065,-.40],[.30,-.455],[.70,-.485],[1.040,-.500],[1.040,.500],[.70,.485],[.30,.455],[.065,.40]],'#08090b',()=>{trace(poly(ribbon([[.250,0,.004],[.34,0,.040],[.70,0,.062],[1.05,0,.078]])),{line:'#2c6664',w:.024});trace(poly(ribbon([[.250,0,.004],[.34,0,.036],[.70,0,.056],[1.05,0,.070]])),{fill:blend(.3,0,1,0,'#d9ab4c','#b98a34')});});
   field([[1.130,-.66],[1.130,.66],[1.260,.60],[1.290,0],[1.260,-.60]],'#173a3c',()=>{for(let i=0;i<60;i++)disc(i%2?'#0d1719':'#2f7774',1.12+rnd(i)*.18,-.65+rnd(i,2)*1.3,.022);});
   // the roof: slate, two long fields of gold scales, a web of pale lines between them
   field([[1.66,-.640],[1.66,.640],[4.22,.640],[4.22,-.640]],'#3a4046',()=>{
    for(let i=0;i<46;i++){const x=1.75+rnd(i)*2.4,y=-.20+rnd(i,2)*.40,a=rnd(i,3)*6.28,r=.10+rnd(i,4)*.16;for(const q of [0,2.1,4.2])trace((m,l)=>{m(x,y);l(x+r*Math.cos(a+q),Math.max(-.22,Math.min(.22,y+r*Math.sin(a+q))));},{line:i%2?'#8d9aa3':'#667077',w:.010});}
    for(const k of [1,-1]){const b=[[1.80,k*.40],[1.86,k*.245],[4.02,k*.245],[4.10,k*.42],[4.02,k*.585],[1.86,k*.585]];trace(curve([[1.76,k*.42],[1.86,k*.250],[2.2,k*.235],[3.7,k*.235],[4.05,k*.250],[4.14,k*.42],[4.05,k*.590],[3.7,k*.600],[2.2,k*.600],[1.86,k*.590]],true),{line:'#cfcac0',w:.018});c.save();trace(curve([[1.76,k*.42],[1.86,k*.250],[2.2,k*.235],[3.7,k*.235],[4.05,k*.250],[4.14,k*.42],[4.05,k*.590],[3.7,k*.600],[2.2,k*.600],[1.86,k*.590]],true),{fill:'#4a3410'});c.clip();
     for(let i=0;i<66;i++)for(let j=0;j<10;j++){const x=1.76+i*.0365,y=k*(.235+j*.040)+(i%2)*.020*k;trace(poly([[x-.014,y-.015],[x+.010,y-.012],[x+.018,y],[x+.010,y+.012],[x-.014,y+.015]]),{fill:(i+j)%4?'#b98426':'#d6a544'});}c.restore();void b;}
   });
  });
 }}),
};
