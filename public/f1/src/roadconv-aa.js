// Convention cars, set aa: artwork and trim, from photographs of each car. Four bodies that the garage did not have (Volvo 142, Fairlady
// 2000, Diablo SV, Monza) are drawn here anew from measurements of the castings; no badges, logos or sponsors, plain words in their place.
import {studio,redline,branded,glazed,several,sheets,overWing,uncover} from './roadconv-kit.js?v=2';
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=4';
import {parts26} from './road26f.js?v=4';
import {alike,recoat,sift,tidy} from './road100-fine.js?v=1';
import {pack as oilPack} from './road14e.js?v=2';
import {pack as homePack} from './road07f.js?v=3';
import {pack as towPack} from './road08c.js?v=2';
import {pack as wreckPack} from './road11k.js?v=2';
import {pack as signPack} from './road08d.js?v=3';
import {STRIDE,lin} from './mesh.js?v=5';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t,bump=(v,w)=>Math.exp(-((v/w)**2));
const rect=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]],bare=()=>true;
// What hangs from a hinge is turned about it by the base car's own numbers: written down before the points are thinned out.
const hung=(p,car)=>ctx=>{if(ctx.hero)p.openers()[car](ctx);ctx.frame=[0,0];};
// What nobody sees from afar is left out of the lighter models. from: the finest model it goes from ('hero' keeps it in the garage alone).
const lighter=(keep,f)=>ctx=>{if(!ctx[keep]){sift(ctx,0,f);tidy(ctx,0);}};
// Points read off a photograph "x,y x,y ..": P turns its pixels into metres.
const read=(P,s)=>s.split(' ').map(q=>P(...q.split(',').map(Number)));
// Glazing in a colour, seen through as far as k lets it (over .8: dyed).
const smoke=(col,k)=>(ctx,{GLASS})=>{const {g}=ctx,c=lin(col);for(let i=0;i<g.v.length;i+=STRIDE)if(g.v[i+9]===GLASS[0]){for(let j=0;j<3;j++)g.v[i+6+j]=c[j];g.v[i+11]=k;}};
// Every vertex as [across, height, distance, up, its row], for a recolouring that needs to know which way a surface looks.
const each=(ctx,f)=>{const {g,G}=ctx,v=g.v;for(let k=0;k<v.length;k+=STRIDE)f(Math.abs(v[k]),v[k+1],v[k+2]-G.z0,v[k+4],k,v);};
const dye=(v,k,c,m)=>{for(let j=0;j<3;j++)v[k+6+j]=c[j];if(m)for(let j=0;j<4;j++)v[k+9+j]=m[j];};
// A streamer of three tongues, blown from the end x0 towards x1: our own shape where the castings wear the maker's; a plain word on it.
const streamer=(s,x0,x1,lo,hi,body,edge,w=.010,text,ink,size=.40)=>{
 const X=u=>mix(x0,x1,u),Y=v=>mix(lo,hi,v),path=(m,l,b)=>{m(X(0),Y(.34));
  for(const q of [[.03,.74,.20,.98,.44,.88],[.60,.80,.80,.80,1,.98],[.90,.78,.82,.66,.73,.60],[.80,.60,.88,.56,.96,.46],[.86,.44,.78,.40,.70,.36],[.75,.30,.82,.20,.89,.08],[.70,.08,.56,.14,.42,.08],[.26,.02,.07,.06,0,.34]])b(X(q[0]),Y(q[1]),X(q[2]),Y(q[3]),X(q[4]),Y(q[5]));};
 if(edge)s.trace(path,{line:edge,w:w*2});if(body)s.trace(path,{fill:body});
 if(text)s.cut(text,X(.36),Y(.49),(hi-lo)*size,ink,null,0,{slant:1,squash:.9});
};
const SCRIPT={font:'italic 700',face:'"Brush Script MT","Segoe Script","Comic Sans MS",cursive'};

// ---- Rocket Oil: four parts of one skin, told apart by the shade the base car gives them: shell, belt round its foot, hull, wings ----
const OIL={front:.720,wb:4.197,half:4.0768,y:.6485};
export const parted=({shell,belt,hull,wing,ridge})=>(ctx,kit)=>{
 const p=ctx.paint,own=[[1,shell],[.94,belt],[.86,hull],[.78,wing]].map(([k,c])=>[kit.tint(p,k),c&&lin(c)]),crest=ridge&&lin(ridge);
 each(ctx,(x,y,d,up,k,v)=>{if(v[k+9]!==ctx.PAINT[0]||v[k+10]!==ctx.PAINT[1])return;const c=[v[k+6],v[k+7],v[k+8]];for(const [i,[q,to]] of own.entries())if(alike(c,q)){if(to)dye(v,k,to);if(i===3&&crest&&d<2.9&&up>.42)dye(v,k,crest);return;}});
 // no white wall (the red line comes after)
 recoat(ctx,0,(q,c)=>alike(c,[.78,.77,.72])&&q[1]<.95&&q[2]<1.3,lin('#17181a'),kit.rubber);
};

const lined=(ctx,kit,{hoop})=>{if(ctx.close){const R=ctx.G.rF;hoop(ctx,0,[[R-.052,.0060],[R-.053,.0085],[R-.070,.0085],[R-.071,.0060]],[.60,.018,.022],kit.enamel);}};
// Where the skin of the tail turns up to the sky the drawing from above takes over: its edge there, half the width of the shell.
const brim=[[5.60,.945],[5.80,.915],[6.10,.855],[6.40,.780],[6.65,.695],[6.90,.590],[7.17,.440],[7.30,.400]],along=(a,b)=>s=>[...brim.map(([d,w])=>[d,s*(w+b)]),...[...brim].reverse().map(([d,w])=>[d,s*(w-a)])];

// ---- GMC motor home: red bumpers and a red pan between the wheels in the place of the plating, no line on the tyres ----
const HOME={front:.960,wb:4.400,half:3.62,y:.62};
const redPan=(ctx,kit)=>{
 const {g,hi,close,dz,twin}=ctx,{C,steel,CHROME,range,grid}=kit,RED=lin('#dc2e28'),M=C(.30,.03,.45),K=[.010,.011,.012],satin=C(.42,.1,.35);
 each(ctx,(x,y,d,up,k,v)=>{
  const c=[v[k+6],v[k+7],v[k+8]];if(alike(c,[.86,.20,.03]))return dye(v,k,lin('#17181a'),kit.rubber);
  if(v[k+16]>.9&&v[k+16]<3)return;
  if(alike(c,[.66,.58,.42])&&y>2.70)return dye(v,k,K,satin);
  if(alike(c,steel)&&v[k+9]===CHROME[0]&&v[k+11]===CHROME[2]){if(y<.62&&(d<.35||d>6.5)&&!(y<.36&&x<.70))dye(v,k,RED,M);else if(y<.40&&d>1||y<1.02&&d<.40||x>1.02||y>.40&&y<.46&&x>.9)dye(v,k,K,satin);}
 });
 // the pan
 twin(()=>{const n=close?6:2,D0=1.440,D1=4.230;grid(g,range(n,t=>{const d=mix(D0,D1,t);return [[1.018,.432],[1.018,.150],[1.000,.128],[0,.128]].map(([x,y])=>[x,y,dz(d)]);}),RED,M,true);
  if(hi)for(const [d,q] of [[D0,false],[D1,true]])grid(g,[.128,.432].map(y=>[0,1.018].map(x=>[x,y,dz(d)])),RED,M,q);
  if(close)for(const [a,b] of [[5.02,5.70]])grid(g,[a,b].map(d=>[[.900,.44],[.900,.300],[0,.300]].map(([x,y])=>[x,y,dz(d)])),RED,M,true);
 });
};
// Flames that stream out on both sides of a figure, words under it, a pennant: the sign of the sixteenth convention, redrawn. at(u, v): u from -1 to 1
// from left to right for the reader, v up.
const sixteen=(s,at,k)=>{
 const {trace,cut}=s,G='#b9bec2',p=(l,q=1)=>l.split(' ').map(w=>{const [a,b]=w.split(',').map(Number);return at(a*q,b);}),shape=(l,o)=>{for(const q of [-1,1]){const pts=p(l,q);trace(s.curve(pts,true),o);}};
 shape('.30,.10 .42,.30 .56,.42 .70,.36 .60,.26 .74,.24 .98,.44 .84,.20 .66,.10 .50,.06 .36,-.02',{fill:G});shape('.50,.18 .58,.27 .64,.23 .58,.15',{fill:'#17181b'});
 shape('.34,-.16 .70,-.12 1.02,-.10 .80,-.20 .40,-.24',{fill:'#5b7486'});
 cut('16',...at(-.10,.24),.44*k,'#f6f4ee','#e0862c',.016*k*4,{slant:1,squash:1.0});cut('th',...at(.27,.20),.20*k,'#f6f4ee','#e0862c',.010*k*4,{slant:1});
 cut('Annual',...at(-.56,-.02),.115*k,'#f2f1ec','#15161a',.012,{slant:1});cut("Collectors",...at(.56,.02),.085*k,'#f2f1ec','#15161a',.010,{slant:1});cut('Convention',...at(.60,-.08),.085*k,'#f2f1ec','#15161a',.010,{slant:1});
 trace(s.curve(p('-.40,-.14 -.22,-.10 0,-.16 .20,-.10 .36,-.14 .40,-.26 .22,-.24 0,-.32 -.20,-.26 -.42,-.30 -.30,-.22'),true),{fill:'#c9402a',line:'#efc26a',w:.010});
 cut('IRVINE',...at(0,-.205),.075*k,'#f7ead0',null,0,{slant:1});cut('Irvine, California   October 3-6, 2002',...at(0,-.47),.070*k,'#e6e6e2',null,0,{slant:1,squash:1.12});
};

// ---- the two lorries of 1970: paint on the sheet between the wheels, everything black on the crane white, its boom black ----
const LORRY={front:.960,wb:2.320,half:2.30},SOLID=[.24,.05,.89];
const striped=(p,c)=>p.every(([x,y,d])=>x>.70&&y>.585&&y<.740&&d>1.44&&d<2.80)&&!(Math.abs(c[0]-.78)<.01&&Math.abs(c[1]-.78)<.01)||Math.abs(c[0]-.80)<.002&&Math.abs(c[2]-.76)<.002&&p.every(([x,y])=>x>.84&&y>.95&&y<1.05);
// (these cars clear away the shared body first, so what is not wanted is sifted out of the whole)
const cut08=f=>ctx=>sift(ctx,0,f);
const lorry=o=>(ctx,kit)=>{
 const {C}=kit,M=C(...SOLID),sheet=[.78,.78,.79],plain=[.70,.76,.76],to=Object.entries(o).filter(([k])=>k!=='bed').map(([k,c])=>[k.split(',').map(Number),lin(c)]);
 each(ctx,(x,y,d,up,k,v)=>{const f=v[k+16];if(f>.9&&f<3)return;const c=[v[k+6],v[k+7],v[k+8]];
  for(const [q,t] of to)if(alike(c,q))return dye(v,k,t,M);
  if(o.bed&&y>1.06&&d>2.15&&alike(c,[.022,.023,.026]))return dye(v,k,lin(o.bed),M);
  if(d>1.38&&d<2.86&&y<.80&&y>.33&&x>.60&&(alike(c,sheet)||alike(c,plain)))dye(v,k,ctx.paint,ctx.PAINT);});
};
// A flat label at(u, v, lift): [u0, u1, v0, v1] in one colour; u runs from left to right for whoever stands on that side.
const label=(ctx,kit,at,[u0,u1,v0,v1],c,l=.004)=>{const {g}=ctx,s=at.s;kit.grid(g,[v0,v1].map(v=>[u0,u1].map(u=>at(u,v,l))),lin(c),kit.C(...SOLID),s<0);};
const TILT=.130;
const crane=(ctx,kit)=>{
 const {g,G,hi,close,dz,frame}=ctx,V=g.v,[y0,d0]=[1.255,2.020],c=Math.cos(TILT),s=Math.sin(TILT);
 // the boom stands a little higher on this issue
 for(let i=frame[0];i<frame[1];i++){const o=i*STRIDE,y=V[o+1]-y0,z=V[o+2]-dz(d0),n=V[o+4],m=V[o+5];V[o+1]=y0+y*c+z*s;V[o+2]=dz(d0)+z*c-y*s;V[o+4]=n*c+m*s;V[o+5]=m*c-n*s;}
 if(!hi)return;const {letters}=clubTools(kit);
 for(const S of [-1,1]){const on=(x,D)=>{const f=(u,v,l)=>[S*(x+l),v,dz(D-S*u)];f.s=S;return f;},box=on(.807,2.380),low=on(.886,2.380);
  // (on the side of the box: a square mark in red and black with a line of small print under it)
  for(const [q,t] of [[[-.115,-.004,1.100,1.215],'#b3202a'],[[.004,.115,1.100,1.215],'#15161a']])label(ctx,kit,box,q,t);
  if(close)for(const y of [1.133,1.180])for(const q of [-1,1])label(ctx,kit,box,q<0?[-.095,-.015,y-.012,y+.012]:[.015,.095,y-.012,y+.012],'#f1f0ec',.007);
  if(close){letters(g,(u,v,l)=>low(u,v,l),'PLUGS',.030,.985,.200,.034,[.02,.02,.022],kit.enamel,{lift:.003,pen:.24,gap:1.3});label(ctx,kit,low,[-.120,-.085,.965,1.005],'#15161a');}
 }
};

// The yellow box: a line of print on its foot; two amber lamps on the roof.
const hoarding=(ctx,kit)=>{const {g,close,hi,dz}=ctx;if(!hi)return;const {letters,spin,turned}=clubTools(kit),from=g.n;
 if(close)for(const S of [-1,1])letters(g,(u,v,l)=>[S*(.7905+l),v,dz(3.230-S*u)],'FOR HIRE BY THE DAY OR THE WEEK',0,1.142,1.350,.036,[.05,.04,.02],kit.enamel,{lift:.004,pen:.24,gap:1.3});
 for(const S of [-1,1])for(const d of [2.05,3.55])spin(g,turned([S*.42,2.516,dz(d)],[.001,1,0]),[[.050,-.01],[.050,.020],[.034,.042],[.0005,.048]],close?14:7,[.95,.36,.03],kit.LENS);
 ctx.frame=[ctx.frame[0],g.n];
};

// ---- Ramblin' Wrecker: gold over everything that was plated or black, the jib black, plain lamps on the roof ----
const gilded=(ctx,kit)=>{
 const {steel,CHROME,C}=kit,GOLD=lin('#d69e3a'),DEEP=lin('#b9832c'),K=lin('#17181b'),plate=C(.16,1,0);
 each(ctx,(x,y,d,up,k,v)=>{
  const f=v[k+16],c=[v[k+6],v[k+7],v[k+8]];if(f>.9&&f<3){if(Math.min(...c)>.30&&Math.max(...c)-Math.min(...c)<.12&&v[k+11]>.6)dye(v,k,GOLD);return;}
  if(Math.max(...c)>.95)return dye(v,k,c.map(q=>q*.72));
  if(alike(c,[.82,.150,.012]))return dye(v,k,K,C(.34,.05,.60));
  if(y>1.70&&d>1.6&&d<2.3&&(alike(c,[.94,.34,.02])||alike(c,[.66,.020,.016])))return dye(v,k,[.78,.80,.82],kit.LENS);
  if(alike(c,steel)&&v[k+11]===CHROME[2]&&!(y>1.74&&d>1.9&&d<2.3))return dye(v,k,GOLD,CHROME);
  if(d>2.40&&d<4.62&&y>.72&&y<1.40&&x<.97&&alike(c,[.016,.017,.019]))return dye(v,k,x>.40&&x<.72&&d>2.5&&d<2.95?lin('#33548e'):GOLD,x>.40&&x<.72&&d>2.5&&d<2.95?C(.24,.05,.89):CHROME);
  if(alike(c,[.20,.205,.215])||alike(c,[.42,.43,.45]))return dye(v,k,DEEP,plate);
 });
};
const years=(ctx,kit,{branded})=>{if(ctx.hero)for(const k of [0,1]){const {G,spec}=ctx,rim=(k?spec.tyres.rimR:spec.tyres.rimF)*.0127,r=rim+((k?G.rR:G.rF)-.020-rim)*.52;branded(ctx,k,'1969-2019',r,.036,.42,0);branded(ctx,k,'LOS ANGELES',r,.036,.42,Math.PI);}};

// ---- '64 Impala: ivory frames in the place of gold ones ----
const bossed=(ctx,kit)=>{const I=lin('#ece384'),M=kit.C(.30,.05,.80);each(ctx,(x,y,d,up,k,v)=>{const c=[v[k+6],v[k+7],v[k+8]],f=v[k+16];if(f>.9&&f<3)return;if(alike(c,I)&&y>.78)dye(v,k,I,ctx.PAINT);else if(alike(c,[.66,.40,.05])){if(y>.76&&d>1.3)dye(v,k,I,M);else if(y>.55)dye(v,k,kit.steel,kit.CHROME);}});};
// A crow that sits on a twig, drawn for this car; at(u, v).
const crow=(s,at,c)=>{const p=l=>s.curve(l.split(' ').map(w=>at(...w.split(',').map(Number))),true);
 s.trace(p('-.05,.95 .10,1.0 .24,.92 .28,.80 .46,.74 .27,.70 .24,.50 .10,.22 -.06,.02 -.16,-.30 -.26,-.28 -.22,.04 -.24,.34 -.20,.62 -.14,.84'),{fill:c});
 const w=l=>s.curve(l.split(' ').map(w=>at(...w.split(',').map(Number))));s.trace(w('-.95,-.10 -.50,.02 .10,.0 .60,.20 1.05,.62'),{line:c,w:.013});
 for(const [x,y,a] of [[-.70,-.02,1],[-.45,.05,-1],[.42,.14,1],[.62,.26,-1],[.82,.42,1],[.95,.52,-1]])s.trace(p([[0,0],[.10*a,.12*a],[.06,.26*a],[-.06*a,.12*a]].map(([i,j])=>(x+i)+','+(y+j)).join(' ')),{fill:c});};

// The artist's desk for a car of these figures (the atlas is the usual one, see roadpaint.js).
const desk=(t,{L,H,front,wb,rake=0})=>studio(t,{front,wb,rake,half:Math.max(2.4,L*.56),y:Math.min(1,1.55/H)});

// ---- the workbench: what the bodies below are fitted out with ----
const bench=(ctx,kit)=>{
 const {g,G,hero,hi,close,far,paint,PAINT,bonnet,side,dz,line,patch,twin,blob}=ctx,{C,CHROME,METAL,LENS,LIGHT,steel,seal,grille,rubber,enamel,range,grid,tint}=kit,{dense,blade}=forms26(kit),{tag}=parts26(kit),club=clubTools(kit),{letters,spin,turned}=club,{tip,box,rod,drum}=club.shop(ctx);
 const q={ink:[.012,.013,.015],deep:[.004,.005,.007],satin:C(.40,.08,.35),gloss:C(.16,.05,.89),silver:[.62,.64,.67],bright:[.80,.82,.84],cast:C(.24,.80,.35),shut:tint(paint,Math.max(...paint)<.02?3.2:.16),soft:tint(paint,Math.max(...paint)<.02?1.5:.45),ruby:lin('#c41420'),amber:lin('#f0843a')};
 const seam=(f,pts,w=.0040,c=q.shut)=>hi&&line(f,close?dense(pts,.09):pts,w,c,seal,.004);
 // a slat of the front: a dark ledge from the middle to u1, section [height, out]
 const ledge=(f,u1,sec,c,m,{n=24,fade=.08}={})=>grid(g,range(hero?n:close?n*.55|0:hi?8:2,t=>{const u=u1*t,k=smooth((u1+.02-u)/fade);return sec.map(([y,l],i)=>f(u,typeof y==='function'?y(u):y,i&&i<sec.length-1?l*k+.002:l));}),c,m);
 const skirt=(d0,d1,y0,y1,out,c=paint,m=PAINT)=>twin(()=>grid(g,range(hero?18:close?10:4,t=>{const d=mix(d0,d1,t),k=smooth(t/.05+.15)*smooth((1-t)/.05+.15),h=y1-y0;return [[y1,.002],[y1-h*.12,out*.55*k],[y1-h*.40,out*k],[y0+h*.16,out*k],[y0,out*.6*k],[y0+.004,-.06]].map(([v,l])=>side(d,v,l));}),c,m));
 const handle=(d0,d1,y,{c=paint,m=PAINT,well=true}={})=>{if(!hi)return;if(well)blob(side,[[d0,y-.018,y+.018],[(d0+d1)/2,y-.030,y+.026],[d1,y-.016,y+.018]],q.shut,PAINT,.002,{n:10,across:3,r0:.02,r1:.02});patch(side,[[d0+.010,y-.004,y+.010],[d0+.030,y-.008,y+.016],[d1-.030,y-.008,y+.016],[d1-.010,y-.004,y+.010]],c,m,.014,3,3);};
 const mirror=([x,y,d],w,h,foot,{c=paint,m=PAINT,e=2.8,l=1}={})=>{if(far)return;rod([foot,[x-w*.40,y-h*.45,d+.015]],.018,q.ink,q.satin);
  g.loft([[-.090,.30,.36],[-.058,.80,.80],[-.005,1,1],[.036,1,1],[.043,.92,.90]].map(([v,a,b])=>({z:dz(d+v*l),x,w:w*a,top:y+h*b,bot:y-h*b*.90,e})),{seg:close?18:8,sub:close?2:1,c,m});
  if(hi)grid(g,[-1,1].map(a=>[-1,1].map(b=>[x+a*w*.38,y+b*h*.62,dz(d+.0445*l)])),q.bright,CHROME);};
 // a blade from side to side: [x, front, rear, height, thickness], mirrored; from: the first station that stands on the car
 const wing=(st,{c=paint,m=PAINT,rise=.012,ends=false}={})=>{
  const full=[...st.map(([x,...r])=>[-x,...r]),...st.slice(0,-1).reverse()];if(st.at(-1)[0]!==0)full.splice(st.length-1,1,full[st.length-1],[st.at(-1)[0],...st.at(-1).slice(1)]);
  const sec=(f,b,y,h)=>[[f,y-h*.2],[f+(b-f)*.05,y+h*.35],[mix(f,b,.30),y+h*.55],[mix(f,b,.66),y+h*.50+rise*.55],[b-.010,y+h*.30+rise],[b,y+rise],[b-.008,y-h*.20+rise],[mix(f,b,.60),y-h*.35+rise*.3],[mix(f,b,.20),y-h*.50],[f,y-h*.2]].map(([d,v])=>[d,v]);
  grid(g,full.map(([x,f,b,y,h])=>(far?sec(f,b,y,h).filter((_,i)=>i%3===0):sec(f,b,y,h)).map(([d,v])=>[x,v,dz(d)])),c,m,true);
  if(!ends)for(const k of [0,full.length-1]){const [x,f,b,y,h]=full[k];grid(g,[[mix(f,b,.02),0],[mix(f,b,.35),1],[b-.004,.3]].map(([d,u])=>[-1,1].map(s=>[x,y+rise*unit((d-f)/(b-f))+s*h*.45*u,dz(d)])),c,m,k===0);}
 };
 // words that lie on a blade and are read from behind the car
 const words=(text,d,y,w,h,col=[.80,.80,.78])=>{if(close)letters(g,(x,v,l)=>[x,y+l-v*.10,dz(d-v)],text,0,0,w,h,col,enamel,{lift:.004,pen:.17,gap:1.35});};
 const plate=(y,text,c,t,{w=.290,h=.125,out=.012}={})=>tag(ctx,y,ctx.rear(0,y,out)[2],1,text,lin(c),lin(t),w,h);
 const ring=(f,x,y,r,l,rings)=>{const n=close?(hero?26:16):hi?10:6;for(const [r0,r1,o,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+r*k*Math.cos(t*2*Math.PI),y+r*k*Math.sin(t*2*Math.PI),l+o))),c,m);};
 const wipers=(d,x=.62)=>{if(hi)for(const [a,b] of [[.03,x*.46],[x*.50,x]])rod([[a,bonnet(d,a)[1]+.016,d],[b,bonnet(d,b)[1]+.018,d+.012]],.0060,q.ink,rubber);};
 const tray=(d0,d1,y0,y1,w=.62)=>{if(!far)grid(g,range(close?10:4,t=>{const x=mix(-w,w,t);return [0,.4,.8,1].map(u=>[x,mix(y0,y1,u**1.5)+.02*(x/w)**2,dz(mix(d0,d1,u))]);}),[.026,.027,.030],q.satin,true);};
 return {...q,...club,dense,blade,tag,tip,box,rod,drum,seam,ledge,skirt,handle,mirror,wing,words,plate,ring,wipers,tray,strip:(f,a,b,y,h,l,c,m,n=14)=>grid(g,range(hero?n:close?n*.6|0:hi?3:2,t=>{const u=mix(a,b,t);return (hi?[[-.5,.001],[-.42,l*.8],[0,l],[.42,l*.8],[.5,.001]]:[[-.5,l],[.5,l]]).map(([k,o])=>f(u,(typeof y==='function'?y(u):y)+k*h,o));}),c,m)};
};

// The flank of a road coupe: rolled in towards the sill, arches that swell over the wheels, a fold at the height fold(d), a skirt that turns out.
const panels=({arch=[.018,.020],spread=.21,roll=.026,waist=.012,fold,proud=.007,skirt=0,low=.24})=>(d,y,{w,t,top,axles})=>{
 let o=0;axles.forEach(([a,r],k)=>{const q=Math.hypot((d-a)/1.10,Math.max(0,y-r))-r-.026;o=Math.max(o,arch[k]*smooth((spread-q)/spread)*smooth((top+.012-y)/.12));o+=.005*bump(q-.010,.020)*smooth((y-.16)/.1);});
 const [f,b]=axles,mid=smooth((d-f[0]-.45)/.35)*(1-smooth((d-b[0]+.75)/.35)),c=fold?y-fold(d):9,on=d>f[0]&&d<b[0]?1:0;
 return w+.004*Math.sin(Math.PI*Math.min(1,t*1.1))-roll*t**2.8-waist*mid*bump(t-.62,.30)+o+(fold?(c>0?proud*Math.exp(-c/.05):proud*bump(c,.030)):0)+skirt*on*smooth((low-y)/.05);
};
const FINE=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
const feet=(ctx,x,rows,c,m,e=4)=>ctx.twin(()=>ctx.g.loft(rows.map(([d,w,bot,top])=>({x,z:ctx.dz(d),w,bot,top,e})),{seg:ctx.close?12:6,sub:ctx.close?2:1,c,m}));
// what every shape below sets aside of its donor's
const CLEAR={shoulderAt:undefined,rake:undefined,crown:0,relief:undefined,thin:undefined,dash:undefined,eye:undefined,well:undefined,arches:undefined,cuts:FINE,valley:undefined,lid:undefined,hood:undefined,crease:undefined,ledge:undefined,stations:undefined,columns:undefined,fan:undefined,dish:undefined,mid:undefined,fold:undefined,hem:undefined,floor:undefined,bonnet:undefined,pull:.090,flare:[0,.5,.6],sidewall:[.004,.004],ownDoors:true,crisp:.010,fairing:.12,clearance:.028};
const CAB={drop:undefined,slant:undefined,oval:undefined,lean:0,plan:undefined,heel:undefined,closed:undefined,own:undefined,paint:undefined,chrome:undefined,wrap:undefined,pillars:undefined,pillarless:undefined,frame:undefined,cap:undefined,cover:undefined,flat:undefined,roofHole:undefined,targa:undefined,pull:undefined,frit:.92};


// A blister over a wheel: from the lip of the arch (centre [d, y], radius r) out to the line `edge` on the flank, given as points from the sill
// ahead of it over the top and down behind; out: how far it stands proud.
const blister=(ctx,kit,b,[d0,y0],r,edge,out,{low=.172,foot=low,tuck=.06,swell}={})=>{
 const {g,hero,hi,close,side,paint,PAINT}=ctx,{range,grid}=kit,n=hero?34:close?18:hi?9:5,N=edge.length-1,P=i=>edge[Math.max(0,Math.min(N,i))];
 const at=t=>{const s=Math.min(N-1e-4,t*N),i=Math.floor(s),f=s-i,[p,q,u,z]=[P(i-1),P(i),P(i+1),P(i+2)];return [0,1].map(k=>.5*(2*q[k]+(u[k]-p[k])*f+(2*p[k]-5*q[k]+4*u[k]-z[k])*f*f+(3*q[k]-p[k]-3*u[k]+z[k])*f**3));};
 const A=Math.PI+Math.asin(Math.min(1,(y0-low)/r)),B=-Math.asin(Math.min(1,(y0-foot)/r)),rows=hi?[[0,-tuck],[0,out*.86],[.05,out*.98],[.18,out],[.36,out*.97],[.54,out*.84],[.70,out*.62],[.84,out*.34],[.94,out*.11],[1,.001]]:[[0,-tuck],[0,out],[.45,out*.9],[1,.001]];
 grid(g,range(n,t=>{const a=mix(A,B,t),p=[d0+r*Math.cos(a),y0+r*Math.sin(a)],q=at(t);const k=swell?swell(t):1;return rows.map(([u,l])=>side(mix(p[0],q[0],u),mix(p[1],q[1],u),l>.002?l*k:l));}),paint,PAINT,false);
};

// ---- 142 of 1973: a brick with two doors, a crease of silver from lamp to lamp, upright glass, rounds in a black grille ----
const BRICK={L:4.560,H:1.320,front:.625,wb:2.700};
const belted=d=>d<1.33?mix(.628,.722,smooth(d/1.33)*.35+unit(d/1.33)*.65):mix(.722,.742,unit((d-1.33)/3.2));
const V142S={...CLEAR,length:4.560,front:.625,sill:.226,shoulder:[.055,.050],clearance:.028,
 shoulderAt(d){const e=1-smooth(d/.22),b=1-smooth((4.56-d)/.22);return [.055-.012*e-.010*b,.050-.010*e-.010*b];},
 body:[[0,.700,.660,.735],[.05,.728,.690,.772],[.14,.752,.716,.800],[.35,.784,.750,.816],[.62,.818,.782,.822],[1.00,.856,.812,.824],[1.32,.882,.836,.826],[1.70,.886,.842,.828],[2.30,.886,.844,.830],[2.90,.884,.842,.830],[3.32,.880,.838,.828],[3.70,.868,.830,.824],[4.10,.848,.814,.814],[4.38,.826,.796,.796],[4.51,.808,.778,.776],[4.56,.786,.748,.744]],
 nose:[[.226,.090],[.262,.050],[.330,.030],[.400,.004],[.480,0],[.600,.002],[.650,.012],[.700,.040]],
 tail:[[.246,.110],[.300,.060],[.400,.016],[.500,.002],[.640,0],[.720,.012],[.760,.030],[.786,.056]],
 sweep:[.150,.040],
 roof:[[1.45,.975],[1.53,1.090],[1.61,1.198],[1.68,1.262],[1.76,1.286],[2.00,1.303],[2.35,1.316],[2.70,1.318],[2.98,1.306],[3.14,1.284],[3.24,1.232],[3.36,1.120],[3.50,.985]],pull:.050,
 cabin:{...CAB,a:1.385,b:1.700,c:3.180,d:3.620,base:.715,roof:.575,door:2.455,quarter:3.330,taper:.20,crown:.030,round:.045,blend:.12,margin:[.880,.885],trim:.024,header:.046,lean:-.02,chrome:undefined},
 seat:2.10,trimming:['#17181b','#2a2c30',true],
 bonnet(d,x,{yc,yh,t,f}){const on=smooth((d-.14)/.20)*(1-smooth((d-1.18)/.10));return yc+(yh-yc)*f**2.2+.007*on*(1-smooth((x-.46)/.050));},
 sideWidth(d,y,{w,t,top,axles}){
  let o=0;axles.forEach(([a,r],k)=>{const q=Math.hypot((d-a)/1.12,Math.max(0,y-r))-r-.024;o=Math.max(o,(k?.050:.046)*smooth((.150-q)/.150)*smooth((top-.02-y)/.16));});
  const c=y-belted(d);return w+(c>0?-.020*smooth(c/.055):0)-.016*unit((t-.3)/.7)**2+.003*bump(c,.018)+o;
 },
 hem:(d,open)=>Math.max(open,d>3.9?mix(.226,.250,smooth((d-3.9)/.4)):.226),floor:d=>d>3.7?mix(.200,.262,smooth((d-3.7)/.6)):.200,
};
const brick=(ctx,kit)=>{
 const b=bench(ctx,kit),{g,paint,PAINT,front,rear,side,bonnet,prow,stern,twin,blob,dz,hi,close,hero,far,pane}=ctx,{LENS,LIGHT,CHROME,METAL,steel,grille,range,grid}=kit;
 twin(()=>{
  // A grille from lamp to lamp behind a bright frame, thin bars in it, one round lamp at each end, the amber drawn round the corner.
  blob(front,[[-.02,.500,.640],[.640,.500,.640]],b.deep,grille,.006,{n:16,across:4,r0:0,r1:.006,rim:[.010,steel,CHROME,.012]});
  if(hi)for(let j=0;j<(close?5:2);j++)ctx.line(front,[[0,.524+j*(close?.023:.05)],[.440,.524+j*(close?.023:.05)]],.0042,[.13,.135,.145],b.satin,.013);
  b.ring(front,.545,.570,.076,.012,[[.82,1,0,steel,CHROME],[.0005,.84,.006,[.84,.87,.90],LENS]]);
  if(hi)b.ring(front,.545,.570,.044,.021,[[.0005,1,0,[.96,.97,.98],LENS]]);
  blob(prow,[[.668,.506,.634],[.760,.506,.636],[.846,.512,.632]],b.amber,LENS,.012,{n:10,across:4,r0:.010,r1:.012,rim:[.005,b.ink,kit.seal,.012]});
  // Bumper in the body's colour with a black rubber, a slot in the apron, the lip below it.
  b.ledge(prow,1.10,[[.452,.002],[.446,.024],[.420,.032],[.372,.032],[.348,.020],[.340,.002]],paint,PAINT);
  if(!far)b.strip(prow,0,1.04,.408,.026,.036,b.ink,b.satin,18);
  b.ledge(prow,1.06,[[.336,-.010],[.330,.006],[.290,.010],[.250,.016],[.232,.014],[.232,-.09]],paint,PAINT);
  blob(prow,[[-.02,.268,.312],[.420,.268,.312],[.470,.274,.306]],b.deep,grille,.016,{n:12,across:3,r0:0,r1:.020});
  // One long door, its handle, the gutter over the glass, a round cap on the left flank, mirrors.
  b.seam(side,[[1.290,.860],[1.272,.740],[1.270,.420],[1.290,.262],[2.440,.262],[2.470,.300],[2.480,.560],[2.490,.880]],.0044,b.soft);
  if(hi){blob(side,[[2.290,.772,.800],[2.440,.772,.800]],b.deep,b.satin,.003,{n:7,across:2,r0:.008,r1:.008});blob(side,[[2.284,.782,.804],[2.440,.782,.804]],paint,PAINT,.014,{n:7,across:3,r0:.008,r1:.008});}
  b.mirror([.905,.960,1.640],.140,.050,[.790,.905,1.690],{c:paint,e:4});
  // the broad post between door and quarter, painted
  if(!far)grid(g,range(5,t=>{const y=mix(.935,1.245,t);return [-.045,-.041,.041,.045].map((e,i)=>{const q=pane(mix(2.480,2.455,t)+e,y);return [q[0]+(i%3?.010:.001),q[1],q[2]];});}),paint,PAINT,true);
  if(far)return;
  b.seam(bonnet,[[.060,0],[.066,.520],[.090,.640],[.60,.700],[1.180,.735],[1.225,.720],[1.232,0]],.0040,b.soft);
  // a row of slots ahead of the glass
  if(hi)for(let i=0;i<(close?9:4);i++){const x=.045+i*(close?.066:.15);blob(bonnet,[[1.262,x,x+.040],[1.318,x,x+.040]],b.deep,grille,.002,{n:4,across:2,r0:.006,r1:.006});}
  // the sill's bright edge under the door and the lips of the arches catch the light on the casting
  b.seam(bonnet,[[3.690,0],[3.690,.650],[3.720,.690],[4.490,.660]],.0040,b.soft);
  // Tail: tall lamps at the corners, a black rubber on the bumper, the plate between.
  blob(stern,[[.560,.560,.724],[.745,.560,.722]],b.ruby,LIGHT,.012,{n:8,across:4,r0:.012,r1:.012,rim:[.006,b.ink,kit.seal,.010]});
  if(hi){blob(stern,[[.570,.600,.632],[.735,.600,.632]],[.78,.78,.77],LENS,.018,{n:7,across:2,r0:.006,r1:.006});blob(stern,[[.570,.690,.716],[.735,.690,.714]],b.amber,LENS,.018,{n:7,across:2,r0:.006,r1:.006});}
  b.ledge(stern,.98,[[.360,.002],[.368,.020],[.392,.034],[.440,.034],[.464,.026],[.470,.002]],paint,PAINT);
  if(!far)b.strip(stern,0,.93,.428,.026,.038,b.ink,b.satin,18);
 });
 if(!far){b.tip(-.480,.236,4.540,.028);b.plate(.600,'142 GL','#121316','#e6e3dc',{w:.330,h:.110,out:.010});}
 b.wipers(1.392,.62);b.tray(3.45,4.42,.205,.262,.62);
};

// ---- Fairlady 2000: a small roadster under a black hard top, blisters over wide wheels that sweep down to the sill ----
const LADY={L:3.950,H:1.325,front:.520,wb:2.540};
const SPORT={...CLEAR,length:3.950,front:.520,sill:.172,shoulder:[.085,.060],clearance:.030,rhd:true,
 shoulderAt(d){const e=1-smooth(d/.25),b=1-smooth((3.95-d)/.35);return [.085-.030*e-.030*b,.060-.022*e-.022*b];},
 body:[[0,.706,.690,.640],[.04,.752,.742,.690],[.12,.794,.790,.724],[.30,.838,.832,.750],[.52,.868,.854,.758],[.90,.896,.868,.758],[1.39,.908,.866,.756],[1.90,.906,.864,.756],[2.40,.900,.862,.756],[2.80,.888,.852,.756],[3.10,.868,.838,.752],[3.40,.836,.808,.738],[3.65,.790,.764,.706],[3.82,.742,.716,.664],[3.95,.676,.650,.590]],
 nose:[[.268,.070],[.300,.020],[.400,.002],[.520,0],[.600,.006],[.650,.020],[.706,.052]],
 tail:[[.290,.120],[.340,.045],[.440,.006],[.530,0],[.600,.016],[.676,.070]],
 sweep:[.130,.150],
 roof:[[1.475,.985],[1.54,1.065],[1.61,1.158],[1.67,1.236],[1.73,1.280],[1.84,1.300],[2.10,1.311],[2.46,1.311],[2.64,1.302],[2.735,1.268],[2.83,1.165],[2.93,1.040],[3.00,.955]],pull:.050,
 cabin:{...CAB,a:1.415,b:1.720,c:2.700,d:3.050,base:.640,roof:.500,door:2.395,quarter:2.420,taper:.20,crown:.034,round:.050,blend:.10,margin:[.890,.840],trim:.024,header:.040,lean:-.02,paint:'#0e0f12'},
 seat:2.02,trimming:['#17181b','#2a2c30',true],
 bonnet(d,x,{yc,yh,t,f}){const on=smooth((d-.16)/.22)*(1-smooth((d-1.24)/.12));return yc+(yh-yc)*f+.016*on*(1-smooth((x-mix(.12,.20,unit(d/1.2)))/.050))-.012*on*bump(x-.40,.12);},
 // the flank tucks under between belt and sill
 sideWidth:(d,y,{w,t})=>w-.018*t**2+.006*bump(t-.18,.10),
 hem:(d,open)=>Math.max(open,d<.5?mix(.270,.200,smooth((d-.05)/.3)):d>3.35?mix(.172,.300,smooth((d-3.35)/.35)):.172),floor:d=>d>3.2?mix(.165,.300,smooth((d-3.2)/.5)):.165,
};
const sport=(ctx,kit)=>{
 const b=bench(ctx,kit),{g,paint,PAINT,front,rear,side,bonnet,prow,stern,twin,blob,dz,hi,close,hero,far,pane}=ctx,{LENS,LIGHT,CHROME,METAL,steel,grille,range,grid}=kit;
 twin(()=>{
  blister(ctx,kit,b,[.520,.340],.372,[[.030,.300],[.045,.460],[.110,.620],[.270,.752],[.500,.800],[.720,.752],[.890,.610],[.985,.420],[1.010,.180]],.098,{low:.286,foot:.176,swell:t=>1+.30*(1-smooth(t/.42))});
  blister(ctx,kit,b,[3.060,.345],.378,[[2.255,.180],[2.400,.330],[2.540,.520],[2.700,.690],[2.880,.790],[3.080,.812],[3.300,.760],[3.480,.630],[3.560,.460],[3.570,.270]],.104,{low:.176,foot:.230});
  // A wide low mouth with a bar across it, one round lamp in each wing, a round amber below.
  blob(front,[[-.02,.440,.612],[.360,.440,.612],[.420,.452,.596]],b.deep,grille,.004,{n:14,across:4,r0:0,r1:.030,rim:[.009,b.soft,PAINT,.010]});
  if(hi)for(let j=0;j<(close?5:3);j++)ctx.line(front,[[0,.464+j*(close?.031:.060)],[.395,.464+j*(close?.031:.060)]],.0060,[.42,.44,.47],kit.CHROME,.012);
  if(!far)b.strip(front,0,.400,.526,.016,.020,b.silver,CHROME,10);
  b.ring(front,.545,.612,.082,.012,[[.84,1.10,0,steel,CHROME],[.0005,.88,.008,[.84,.87,.90],LENS]]);
  if(hi){b.ring(front,.545,.612,.048,.024,[[.0005,1,0,[.96,.97,.98],LENS]]);b.ring(front,.545,.455,.030,.008,[[.80,1.12,0,steel,CHROME],[.0005,.84,.004,b.amber,LENS]]);}
  // Chin: a rolled lip; the oil cooler hangs in the middle of it.
  b.ledge(prow,.84,[[.350,.002],[.334,.020],[.300,.030],[.268,.026],[.262,-.05]],paint,PAINT);
  // Door, its line kinked at the sill, a bright handle with the lock below, script on the wing, a mirror far out on the wing.
  b.seam(side,[[1.400,.870],[1.372,.760],[1.368,.420],[1.380,.292],[2.250,.292],[2.276,.420],[2.290,.700],[2.300,.880]],.0044,b.soft);
  if(hi)b.seam(side,[[1.000,.292],[2.300,.292]],.0040,b.soft);
  if(!far)blob(side,[[2.170,.738,.760],[2.330,.736,.766]],b.silver,CHROME,.016,{n:8,across:3,r0:.010,r1:.012});
  if(hi)b.ring(side,2.300,.680,.012,.004,[[.0005,1,0,b.silver,CHROME]]);
  b.mirror([.665,.955,1.090],.100,.045,[.640,.870,1.110],{c:paint,l:.8});
  // The ring on the quarter of the top, the post behind the door glass.
  if(!far)b.ring(pane,2.650,1.050,.104,.006,[[.86,1,0,[.62,.64,.66],kit.enamel],[.0005,.86,.001,[.022,.023,.027],b.gloss]]);
  if(hi)grid(g,range(4,t=>{const y=mix(.930,1.262,t);return [-.016,.016].map(e=>{const q=pane(2.408-.02*t+e,y);return [q[0]+.007,q[1],q[2]];});}),b.ink,b.gloss,true);
  // the bright frame round the screen
  if(far)return;
  b.seam(bonnet,[[.110,0],[.118,.380],[.170,.470],[.60,.545],[1.200,.585],[1.280,.560],[1.290,0]],.0038,b.soft);
  b.seam(bonnet,[[3.120,0],[3.120,.480],[3.170,.540],[3.660,.500],[3.720,.440],[3.735,0]],.0038,b.soft);
  // Tail: a pair of round reds on each side, one over the other, a black slot low down.
  b.ring(rear,.520,.560,.050,.010,[[.84,1.12,0,steel,CHROME],[.0005,.88,.008,b.ruby,LIGHT]]);b.ring(rear,.395,.560,.046,.010,[[.84,1.12,0,steel,CHROME],[.0005,.88,.008,b.ruby.map(v=>v*.9),LIGHT]]);
  blob(rear,[[-.02,.330,.380],[.360,.330,.380],[.440,.336,.374]],b.ink,b.satin,.006,{n:10,across:3,r0:0,r1:.02});
  if(hi)b.seam(stern,[[0,.440],[.95,.444]],.0044,b.soft);
 });
 if(!far){
  // the cooler, its fins and the pipe
  b.box(0,.296,.012,.330,.110,.050,[.34,.35,.37],b.cast);if(close)for(let i=0;i<9;i++)b.box(-.140+i*.035,.296,-.014,.007,.092,.006,[.62,.64,.67],METAL);
  b.tip(-.300,.262,3.900,.032);b.plate(.500,'LA 38','#e8e6de','#17181b',{w:.250,h:.100,out:.012});
 }
 b.wipers(1.425,.52);b.tray(2.86,3.10,.180,.200,.52);
};

// ---- The wedge of 1995: one straight line from the blunt nose to the roof, a sharp edge round the front at the height of the bumper, a belt
// that dips towards the mirror, a half moon behind the post and a channel in the shoulder after it, twin scoops on the roof, a plank of a wing ----
const WEDGE={L:4.470,H:1.150,front:1.050,wb:2.650};
// where the channel in the shoulder ends in its black slot
const slotSV=x=>mix(3.330,3.450,unit((x-.600)/.260));
const SVS={...CLEAR,length:4.470,front:1.050,sill:.145,shoulder:[.080,.055],clearance:.030,crisp:.006,fairing:.09,columns:22,
 shoulderAt(d){const e=smooth(d/.55),f=smooth((d-.30)/.5)*(1-smooth((d-1.30)/.35)),r=smooth((d-2.7)/.6),b=smooth((4.47-d)/.25);return [mix(.030,.062+.060*f+.050*r,e)*mix(.55,1,b),mix(.012,.040+.050*f+.030*r,e)*mix(.45,1,b)];},
 body:[[0,.500,.497,.838],[.05,.520,.517,.880],[.15,.546,.544,.918],[.35,.590,.592,.948],[.62,.646,.660,.962],[.86,.694,.722,.966],[1.05,.730,.750,.966],[1.24,.764,.752,.960],[1.45,.786,.738,.952],[1.70,.804,.752,.950],[2.10,.844,.798,.954],[2.50,.886,.844,.964],[2.90,.918,.882,.984],[3.25,.940,.912,1.000],[3.70,.950,.936,1.004],[4.10,.946,.938,.990],[4.35,.938,.930,.958],[4.47,.928,.918,.912]],
 nose:[[.130,.056],[.162,.012],[.200,.002],[.215,.018],[.330,.024],[.440,.012],[.482,0],[.494,.006]],
 tail:[[.235,.130],[.300,.046],[.380,.012],[.488,0],[.506,.010],[.524,.094],[.665,.090],[.690,.076],[.860,.030],[.888,.012],[.918,.018]],
 sweep:[.250,.090],
 // (the block that carries the number plate, in the middle of the hollow over the bumper)
 relief:(a,y,dir)=>dir<0?0:.066*(1-smooth((a-.170)/.05))*smooth((y-.500)/.024)*(1-smooth((y-.625)/.045)),
 roof:[[1.44,.862],[1.62,.946],[1.80,1.018],[1.98,1.070],[2.16,1.094],[2.38,1.106],[2.64,1.100],[2.90,1.074],[3.14,1.034],[3.34,.992]],pull:.080,
 cabin:{...CAB,a:1.290,b:2.000,c:2.640,d:3.480,base:.812,roof:.540,door:2.465,quarter:3.000,taper:.520,crown:.026,round:.090,blend:.16,margin:[.930,.900],trim:.016,header:.050,pillarless:true,closed:true,plan:z=>.190*smooth((z-2.62)/.62)},
 seat:2.10,trimming:['#1a1b1e','#2c2e33',true],
 bonnet(d,x,{yc,yh,w}){
  const rx=SVS.shoulderAt(d)[0],u=unit((x-.36)/(w-rx-.36)),fore=1-smooth((d-1.20)/.25),k=smooth((d-3.30)/.10)*(1-smooth((d-4.30)/.10)),ch=smooth((d-2.80)/.30)*(1-smooth((d-slotSV(x))/.030))*smooth((x-.842+.190*smooth((d-2.62)/.62))/.040)*(1-smooth((x-.856)/.030));
  // flat between the lids of the lamps, up to the crest of the wing in one fold; behind, the bed for the engine and the channels
  return yc+(yh-yc)*mix(smooth(u),u**2.2,fore)-.020*k*(1-smooth((x-.41)/.03))-.066*ch;},
 sideWidth(d,y,{w,t,top,axles}){
  let o=0;axles.forEach(([a,r],k)=>{const q=Math.hypot((d-a)/1.06,Math.max(0,y-r))-r-.028;o=Math.max(o,(k?.016:.018)*smooth((.120-q)/.120)*smooth((top+.01-y)/.10));});
  // the edge of the bumper runs on to the wheel; a fold rises along the foot of the door, and under it a cove deepens to the mouth of the intake
  const nose=(1-smooth((d-.52)/.12)),c=y-.488,fold=mix(.310,.500,smooth((d-1.40)/1.35)),end=mix(2.955,3.060,unit((y-.24)/.27)),on=smooth((d-1.46)/.12)*(1-smooth((d-end)/.040)),deep=mix(.016,.078,unit((d-1.6)/1.2));
  return w-(c>0?.10*c:0)*nose-(c<0?.016*smooth(-c/.02):0)*nose-.024*t**2.6+o-on*deep*smooth((fold-y)/.026)*mix(1,.25,smooth((.235-y)/.06));
 },
 stations:hero=>Array.from({length:hero?11:5},(_,i)=>2.90+i*(hero?.022:.05)),
 cuts:(d,y1,y0,hero)=>{const F=d<.9?.490:mix(.310,.500,smooth((d-1.40)/1.35)),up=hero?7:4,low=hero?5:3,on=y0<F-.06&&y1>F+.03,f=on?F:mix(y1,y0,.45);return [...Array.from({length:up},(_,i)=>mix(y1,f+.004,i/up)),f+.004,f-.010,f-.026,...Array.from({length:low},(_,i)=>mix(f-.026,y0,(i+1)/low))];},
 hem:(d,open)=>Math.max(open,d<.6?mix(.130,.145,unit(d/.5)):d>4.0?mix(.145,.235,smooth((d-4.0)/.30)):.145),floor:d=>d>3.9?mix(.130,.225,smooth((d-3.9)/.45)):.125,
};
const wedge=(ctx,kit)=>{
 const b=bench(ctx,kit),lay=sheets(ctx,kit),wing=overWing(ctx),{g,paint,PAINT,front,rear,side,bonnet,prow,stern,twin,blob,dz,hi,close,hero,far,screen,pane,line}=ctx,{LENS,LIGHT,CHROME,METAL,steel,grille,range,grid,seal}=kit,K=b.ink,Q=b.satin,G=b.gloss,rim=[.006,K,seal];
 twin(()=>{
  // The face: a wide slot low down that ends in a slant, the square fog lamps in its corners; over it the signals, set flush in the bumper.
  lay(front,[[0,.214],[.560,.214],[.660,.236]],[[0,.300],[.540,.300],[.700,.322]],b.deep,grille,.006,{n:16,across:4,rim:[.006,b.soft,PAINT]});
  if(hi){for(const x of [.440,.545])lay(front,[[x,.236],[x+.090,.238]],[[x,.290],[x+.090,.292]],[.74,.77,.80],LENS,.014,{n:3,across:3});b.strip(front,0,.420,.256,.010,.012,[.045,.047,.052],Q,10);}
  lay(prow,[[.540,.380],[.690,.382]],[[.540,.440],[.690,.442]],[.82,.84,.87],LENS,.007,{n:5,across:3,rim});
  lay(prow,[[.694,.382],[.845,.386]],[[.694,.442],[.850,.446]],b.amber,LENS,.007,{n:5,across:3,rim});
  b.ledge(prow,1.12,[[.158,.002],[.150,.018],[.128,.026],[.112,.020],[.114,-.06]],K,Q);
  // the bumper ends in a line under the lid and over the wheel
  line(prow,b.dense([[0,.482],[.60,.484],[1.02,.486],[1.340,.488]],.08),.0042,b.soft,seal,.004);
  // Lids of the lamps that lie shut, the lid of the boot between them, a black nostril before the pillar.
  b.seam(bonnet,[[.190,.390],[.205,.700],[.490,.735],[.480,.415],[.190,.390]],.0040);
  b.seam(bonnet,[[.110,.335],[.480,.415],[1.200,.560]],.0040);b.seam(bonnet,[[.110,0],[.110,.335]],.0040);
  if(hi)blob(bonnet,[[1.225,.0,.520],[1.262,.0,.560]],b.deep,grille,.003,{n:3,across:8,r0:.004,r1:.004});
  lay(bonnet,[[1.080,.660],[1.200,.650]],[[1.090,.690],[1.200,.760]],b.deep,grille,.005,{n:5,across:3});
  // The door: its rear edge falls from the post and turns forward along the fold.
  b.seam(side,[[2.640,.855],[2.620,.740],[2.600,.590],[2.520,.485],[2.300,.440],[1.700,.330],[1.500,.310]],.0044);
  b.seam(side,[[3.300,.512],[2.620,.512]],.0036);
  // Behind it the arrow of the intake at the end of the cove, a black tablet, the filler.
  grid(g,range(close?9:3,t=>{const p=side(mix(2.900,2.975,t),mix(.222,.505,t),.008),q=side(mix(3.006,3.108,t),mix(.212,.522,t),.008);return range(2,u=>p.map((v,i)=>mix(v,q[i],u)));}),b.deep,grille,true);
  if(close){for(const e of [[[3.004,.212],[3.110,.524]],[[2.975,.508],[3.108,.523]]])line(side,b.dense(e,.05),.0060,K,Q,.012,true);}
  if(hi)blob(side,[[3.150,.404,.434],[3.280,.404,.434]],[.13,.135,.145],G,.007,{n:5,across:2,r0:.008,r1:.008});
  b.ring(side,3.200,.712,.052,.004,[[.80,1.08,0,b.silver,CHROME],[.40,.84,.005,b.ink,G],[.0005,.44,.010,b.silver,CHROME]]);
  if(hi)b.ring(side,.600,.560,.022,.006,[[.0005,1,0,b.amber,LENS]]);
  // the post between door and quarter glass, broad and black
  if(!far)grid(g,range(5,t=>{const y=mix(.860,1.050,t);return [-.046,-.042,.040,.044].map((e,i)=>{const q=pane(mix(2.540,2.440,t)+e,y);return [q[0]+(i%3?.009:.001),q[1],q[2]];});}),K,G,true);
  // mirrors in the body's colour, on a black sail at the foot of the screen pillar
  if(!far)blob(pane,[[1.470,.755,.790],[1.570,.745,.860],[1.650,.745,.895]],K,G,.007,{n:6,across:3,r0:.004,r1:.004});
  b.mirror([.985,.835,1.560],.190,.052,[.810,.785,1.590],{e:2.4});
  if(far)return;
  // The black slot that ends the channel in the shoulder.
  grid(g,range(close?8:3,t=>{const x=mix(.660,.862,t),d=slotSV(x);return [d-.012,d+.034].map((q,i)=>{const p=bonnet(q,x);return [p[0],p[1]+(i?.004:.002),p[2]-(i?.018:0)];});}),b.deep,grille,true);
  line(bonnet,b.dense([[slotSV(.660)+.034,.660],[slotSV(.862)+.034,.862]],.05),.0060,K,Q,.006,true);
  // The engine's lid: a slot across it, blocks of slats behind it.
  b.seam(bonnet,[[3.520,.425],[4.260,.425],[4.270,0]],.0040);
  blob(bonnet,[[3.500,-.02,.390],[3.545,-.02,.390]],b.deep,grille,.004,{n:3,across:7,r0:.006,r1:.006});
  if(hi)for(const [d0,d1] of [[3.600,3.780],[3.840,4.020]])blob(bonnet,[[d0,.070,.350],[d1,.070,.350]],paint,PAINT,.024,{n:5,across:5,r0:.010,r1:.010});
  // Tail: a black band with two round lamps at each end, a deep vent under each pair, and the bumper standing out below as a shelf.
  lay(stern,[[0,.700],[.520,.700],[.890,.706]],[[0,.836],[.520,.846],[.890,.846]],[.012,.013,.015],Q,.006,{n:16,across:4,rim:[.007,b.shut,PAINT]});
  if(hi)for(const y of [.735,.768,.801])b.strip(stern,0,.480,y,.008,.010,[.035,.037,.042],grille,10);
  for(const [x,c,m] of [[.610,b.ruby,LIGHT],[.765,b.amber,LENS]])b.ring(stern,x,.774,.068,.012,[[.86,1.06,0,K,G],[.0005,.90,.008,c,m]]);
  lay(stern,[[.440,.534],[.900,.538]],[[.440,.660],[.900,.660]],b.deep,grille,.014,{n:8,across:9,rim:[.006,b.shut,PAINT]});
  if(hi)for(const y of [.565,.597,.629])b.strip(stern,.450,.890,y,.010,.020,[.045,.047,.053],Q,6);
  b.seam(stern,[[0,.520],[1.02,.524]],.0044);
  // The black floor under the bumper, two pairs of pipes in the middle.
  lay(stern,[[0,.232],[.740,.232],[.950,.250]],[[0,.360],[.620,.360],[.760,.300]],K,Q,.008,{n:14,across:4});
  for(const x of [.150,.262])b.tip(x,.318,4.490,.046);
  if(hi)for(const x of [.42,.60])b.box(x,.260,4.400,.014,.070,.130,K,Q);
 });
 // Scoops on the roof: two tapering ridges with open black mouths, dying away on the engine's lid.
 twin(()=>{const S=[[2.615,.060],[2.640,.066],[2.80,.064],[3.02,.058],[3.24,.048],[3.40,.034],[3.480,.010]],top=(d,x)=>screen(d<2.64?1:2,d<2.64?1:unit((d-2.640)/.84),x/.56)[1];
  if(!far){grid(g,S.map(([d,h],i)=>{const w=mix(.120,.100,i/6),c=.200,y=u=>top(d,u);return [[-1,-.012],[-.97,.35],[-.84,.82],[-.55,1],[0,1.06],[.55,1],[.84,.82],[.97,.35],[1,-.012]].map(([a,k])=>[c+a*w,y(c+a*w)+Math.max(-.012,k*h),dz(d)]);}),paint,PAINT,false);
   grid(g,[0,.5,1].map(v=>[-.90,-.5,0,.5,.90].map(a=>[.200+a*.115,top(2.63,.2+a*.115)+.004+v*(.056-.016*a*a),dz(2.622+.03*(1-v))])),b.deep,grille,false);}});
 b.wipers(1.290,.52);b.tray(3.90,4.35,.140,.240,.60);
 // The plank on two posts, its ends turned down.
 b.wing([[.900,4.075,4.420,1.062,.036],[.870,4.060,4.430,1.088,.040],[.780,4.050,4.435,1.100,.042],[0,4.045,4.440,1.104,.042]],{c:K,m:Q,rise:.026});
 twin(()=>feet(ctx,.430,[[4.080,.040,.940,.965],[4.130,.050,.930,1.050],[4.200,.050,.930,1.092],[4.330,.050,.950,1.098],[4.400,.040,1.030,1.098]],K,G));
 b.words('26TH COLLECTORS NATIONALS',4.215,1.142,1.020,.052);b.words('DALLAS, TX   APRIL 08-12, 2026',4.330,1.150,1.060,.052);
 if(!far)b.plate(.592,'N26 TX','#121316','#d9dce0',{w:.300,h:.090,out:.012});
};
const FIVE={matt:true,unpolished:true,lace:undefined,holes:undefined,count:5,width:.0230,lip:.020,twist:0,caliper:undefined,dish:.050,polished:undefined,hub:false,tone:'#17181c',cap:'#a9acb0',capRadius:.026,taper:[1.05,.86,.92,1.30],wall:undefined};
// A ribbon through points [x, y, breadth].
const ribbon=(s,pts,col)=>{const n=pts.length,P=i=>pts[Math.max(0,Math.min(n-1,i))],at=u=>{const q=Math.min(n-1.0001,u*(n-1)),i=Math.floor(q),f=q-i,[p,a,b,z]=[P(i-1),P(i),P(i+1),P(i+2)];return [0,1,2].map(k=>.5*(2*a[k]+(b[k]-p[k])*f+(2*p[k]-5*a[k]+4*b[k]-z[k])*f*f+(3*a[k]-p[k]-3*b[k]+z[k])*f**3));},L=[],R=[],N=90;
 for(let i=0;i<=N;i++){const [x,y,w]=at(i/N),[a,b]=at(Math.max(0,i/N-.004)),[c,d]=at(Math.min(1,i/N+.004)),l=Math.hypot(c-a,d-b)||1,h=Math.max(.001,w)/2;L.push([x-(d-b)/l*h,y+(c-a)/l*h]);R.push([x+(d-b)/l*h,y-(c-a)/l*h]);}
 s.fill(col,...L,...R.reverse());};

// ---- Monza of the circuits: a fastback in boxes, a slope of a nose, two tall fins that carry a steep blade, pipes under the doors ----
const FASTB={L:4.720,H:1.330,front:.930,wb:2.480};
const IMSA={...CLEAR,length:4.500,front:.930,sill:.245,shoulder:[.075,.055],clearance:.036,rake:undefined,
 shoulderAt(d){const e=1-smooth(d/.30),b=1-smooth((4.50-d)/.25);return [.075-.024*e-.020*b,.055-.018*e-.014*b];},
 // (a steep flat slope from the edge of the lid to the bumper, a chin that drops straight below it)
 body:[[0,.524,.516,.812],[.04,.562,.554,.838],[.10,.618,.609,.856],[.18,.692,.680,.870],[.25,.748,.735,.880],[.32,.782,.764,.886],[.42,.800,.779,.890],[.93,.832,.812,.894],[1.30,.856,.830,.886],[1.55,.876,.838,.880],[2.00,.890,.842,.878],[2.60,.902,.858,.880],[3.00,.912,.884,.888],[3.41,.924,.912,.898],[3.80,.926,.916,.898],[4.20,.912,.898,.886],[4.42,.890,.872,.862],[4.50,.862,.840,.830]],
 nose:[[.140,.040],[.165,.014],[.215,.022],[.240,.044],[.400,.040],[.425,.010],[.480,0],[.516,.004],[.545,.018]],fairing:.055,
 tail:[[.290,.110],[.340,.040],[.470,.006],[.600,0],[.740,.004],[.800,.020],[.862,.056]],
 sweep:[.150,.060],
 roof:[[1.72,1.010],[1.86,1.096],[2.00,1.168],[2.16,1.212],[2.36,1.234],[2.60,1.238],[2.84,1.222],[3.06,1.188],[3.30,1.134],[3.56,1.064],[3.80,.994],[3.98,.945]],pull:.080,
 cabin:{...CAB,a:1.545,b:2.060,c:3.060,d:4.060,base:.735,roof:.560,door:2.830,quarter:3.660,taper:.72,slant:true,crown:.030,round:.060,blend:.16,margin:[.900,.850],trim:.018,header:.060,lean:-.02,frit:.92},
 seat:2.52,trimming:['#17181b','#2a2c30',true],
 bonnet(d,x,{yc,yh,t,f}){const on=smooth((d-.30)/.75)*(1-smooth((d-1.52)/.03));return yc+(yh-yc)*f**1.6+.052*on*(1-smooth((x-mix(.17,.25,unit(d/1.5)))/.045));},
 // the door is hollowed towards the mouth of the scoop behind it
 sideWidth(d,y,{w,t}){const m=smooth((d-2.05)/.62)*(1-smooth((d-2.86)/.03)),c=bump(y-mix(.50,.455,m),mix(.02,.11,m));return w-.016*t**2-.052*m*c+.006*bump(t-.10,.08);},
 hem:(d,open)=>Math.max(open,d<.6?mix(.140,.230,smooth((d-.15)/.35)):d>3.9?mix(.245,.285,smooth((d-3.9)/.4)):.245),floor:d=>d>3.8?mix(.200,.285,smooth((d-3.8)/.5)):.200,
};
const imsa=(ctx,kit)=>{
 const b=bench(ctx,kit),{g,paint,PAINT,front,rear,side,bonnet,prow,stern,twin,blob,dz,hi,close,hero,far,pane,screen}=ctx,{LENS,LIGHT,CHROME,METAL,steel,grille,range,grid}=kit,K=b.ink,Q=b.satin;
 twin(()=>{
  blister(ctx,kit,b,[.930,.330],.372,[[.215,.250],[.225,.430],[.262,.600],[.360,.712],[.560,.776],[.860,.800],[1.120,.784],[1.340,.690],[1.440,.480],[1.450,.250]],.072,{low:.250,foot:.250,swell:t=>.30+.70*smooth(t/.36)});
  blister(ctx,kit,b,[3.410,.348],.392,[[2.880,.250],[2.870,.440],[2.930,.660],[3.100,.830],[3.420,.885],[3.800,.878],[4.150,.820],[4.390,.650],[4.440,.460],[4.440,.292]],.070,{low:.250,foot:.292});
  // The slope of the nose: a dark panel on each side with two rectangular lamps in it, two slots between them; under it the band of the
  // bumper, a wide mouth with a duct at each end, a lip.
  blob(bonnet,[[.066,.400,.792],[.080,.396,.800],[.262,.420,.800],[.276,.426,.792]],K,Q,.0035,{n:hero?14:6,across:close?6:3,r0:.006,r1:.006,rim:[.008,b.soft,PAINT,.007]});
  for(const [u,v] of [[.418,.596],[.612,.782]])blob(bonnet,[[.092,u,v],[.104,u+.001,v],[.236,u+.013,v],[.248,u+.014,v]],[.80,.83,.86],LENS,.010,{n:8,across:4,r0:.006,r1:.006,rim:[.0060,b.silver,CHROME,.013]});
  if(hi)for(const [u,v] of [[.418,.596],[.612,.782]])for(let j=1;j<4;j++){const x=mix(u+.006,v,j/4);b.seam(bonnet,[[.098,x],[.242,x+.006]],.0016,[.52,.55,.58],.013);}
  for(const [d0,d1] of [[.104,.150],[.176,.222]])blob(bonnet,[[d0,-.02,.330],[d1,-.02,.342]],b.deep,grille,.004,{n:5,across:5,r0:.006,r1:.006,rim:[.0055,b.soft,PAINT,.007]});
  blob(front,[[-.02,.250,.392],[.470,.250,.392],[.520,.262,.380]],b.deep,grille,.004,{n:12,across:3,r0:0,r1:.02,rim:[.008,b.soft,PAINT,.009]});
  if(hi)for(let j=0;j<3;j++)b.seam(front,[[0,.286+j*.036],[.500,.286+j*.036]],.0030,[.20,.21,.22],.007);
  blob(front,[[.570,.262,.380],[.760,.268,.374]],b.deep,grille,.004,{n:6,across:3,r0:.010,r1:.016,rim:[.006,b.soft,PAINT,.008]});
  blob(prow,[[-.02,.150,.205],[.800,.150,.205],[.980,.152,.205]],paint,PAINT,.016,{n:16,across:3,r0:0,r1:.010});
  // Shut lines of the door, the two gutters over the roof, a filler ring.
  b.seam(side,[[1.560,.850],[1.548,.700],[1.548,.360],[1.590,.300],[2.780,.300],[2.850,.360],[2.858,.560],[2.850,.860]],.0044,b.soft);
  // The scoop: a dark mouth in the step of the wing behind the door.
  blob(side,[[2.780,.448,.462],[2.830,.392,.520],[2.862,.362,.556]],b.deep,grille,.012,{n:8,across:4,r0:.004,r1:.006});
  // The broad post between the panes.
  if(!far)grid(g,range(5,t=>{const y=mix(.905,1.205,t);return [-.118,-.113,.113,.118].map((e,i)=>{const q=pane(mix(2.945,2.910,t)+e,y);return [q[0]+(i%3?.010:.001),q[1],q[2]];});}),paint,PAINT,true);
  // Pipes: a flat pack along the sill that ends in one turned-out barrel.
  if(!far){b.rod([[.820,.232,1.560],[.870,.222,1.640],[.880,.218,2.500]],.030,steel,CHROME);b.rod([[.800,.176,1.580],[.862,.166,1.660],[.876,.164,2.500]],.030,steel,CHROME);b.box(.840,.196,2.060,.060,.085,.900,steel,CHROME);
   b.drum([.880,.188,2.640],'z',[[.001,-.160],[.066,-.150],[.072,-.120],[.072,.060],[.058,.070],[.055,.040],[.001,.036]],steel,CHROME,hero?24:14);}
  else b.box(.860,.196,2.100,.060,.100,1.080,steel,CHROME);
  // The fins: they grow out of the shoulder and climb to the end of the car.
  const F=[[3.760,.900,.925,.012],[3.900,.900,.962,.020],[4.080,.895,1.028,.024],[4.280,.880,1.130,.026],[4.440,.862,1.232,.026],[4.560,.930,1.292,.026],[4.660,1.060,1.316,.024],[4.735,1.190,1.322,.014]],X=y=>.800+.050*unit((y-.88)/.44);
  grid(g,F.map(([d,a,z,w])=>[[X(a)-w,a],[X(z)-w,z-.012],[X(z)-w*.5,z],[X(z)+w*.5,z],[X(z)+w,z-.012],[X(a)+w,a]].map(([x,y])=>[x,y,dz(d)])),paint,PAINT,false);
  if(!far)grid(g,[[4.440,.862],[4.560,.930],[4.660,1.060],[4.735,1.190]].map(([d,y])=>[-1,1].map(q=>[X(y)+q*.024,y,dz(d)])),paint,PAINT,true);
  if(far)return;
  // Tail: a dark hollow panel, three square reds on each side.
  blob(stern,[[-.02,.500,.720],[.680,.500,.720],[.760,.510,.712]],K,Q,.004,{n:16,across:4,r0:0,r1:.012,rim:[.008,b.soft,PAINT,.009]});
  for(const x of [.330,.470,.610])blob(stern,[[x,.560,.668],[x+.120,.560,.668]],b.ruby,LIGHT,.012,{n:5,across:3,r0:.010,r1:.010,rim:[.005,b.silver,CHROME,.008]});
  b.seam(bonnet,[[.300,.300],[.360,.760],[1.480,.780]],.0036,b.soft);
 });
 // the inside mirror would stand through this low screen
 sift(ctx,0,(p,c)=>c[0]<.0015&&p.every(([x,y,d])=>x<.125&&y>1.10&&d>2.064&&d<2.12));
 // Rear edge of the raised channel in the lid, open towards the screen.
 if(hi)grid(g,range(8,t=>{const x=mix(-.225,.225,t);return [.004,.050].map(u=>[x,bonnet(1.560,x)[1]+u-.002,dz(1.528+.004*(u>.01?0:1))]);}),b.deep,grille,false);
 // The blade between the fins.
 {const n=far?2:hi?12:5,P=[[4.150,.905],[4.250,.985],[4.380,1.092],[4.520,1.200],[4.660,1.300],[4.690,1.306],[4.680,1.288],[4.540,1.176],[4.400,1.066],[4.270,.966],[4.170,.895]];
  grid(g,range(n,t=>P.map(([d,y])=>[mix(-.815,.815,t),y,dz(d)])),paint,PAINT,true);}
 // a streamer on it, blown across the car
 const at=(l=>(u,v)=>[mix(.270,-.250,u),mix(1.070,1.230,v)+l*.8,dz(mix(4.353,4.567,v)-l*.6)]);
 if(hi)for(const [e,l,c] of [[.050,.006,[.90,.87,.80]],[0,.009,lin('#c8262c')]]){const A=at(l);
  const m=e*1.1;for(const T of [[[0,.36,.50],[.05,.16,.74],[.18,.04,.92],[.34,.06,.88],[.48,.14,.84],[.58,.16,.80]],[[.56,.60,.84],[.68,.70,.94],[.80,.86,1.02],[.92,1.04,1.08]],[[.56,.36,.62],[.70,.40,.62],[.84,.48,.62],[1,.60,.62]],[[.56,.14,.38],[.68,.04,.24],[.78,-.02,.10],[.88,-.10,-.06]]])
   grid(g,T.map(([u,a,z],i)=>[A(u+(i?i===T.length-1&&u>.6?e*.6:0:u?-e*.2:-e*.6),a-m),A(u+(i?i===T.length-1&&u>.6?e*.6:0:u?-e*.2:-e*.6),z+m)]),c,kit.enamel,false);}
  if(close)b.letters(g,(x,v,q)=>{const p=at(.009)(.36+x/.52,.50+v/.26);return [p[0],p[1]+q*.8,p[2]-q*.6];},'RACE',0,0,.230,.062,lin('#f3c53a'),kit.enamel,{lift:.004,pen:.20,gap:1.3});
 if(!far){b.plate(.400,'STL 25','#e9ebee','#1c3c8c',{w:.260,h:.095,out:.012});if(hi)for(const q of [-1,1])b.tip(q*.52,.262,4.500,.034);}
 b.wipers(1.560,.56);b.tray(3.92,4.10,.210,.260,.60);
};

export const TRIM={
 'cv-hwnat25':{open:false,shape:IMSA,wheel:{matt:true,unpolished:true,lace:undefined,count:5,width:.0260,lip:.012,twist:0,caliper:undefined,dish:.074,polished:undefined,hub:false,tone:'#15161a',cap:'#c9ccd0',capRadius:.022,taper:[.95,.85,.95,1.30],wall:undefined,bright:undefined,metal:undefined,front:undefined},
  drop:bare,after:several(imsa,redline([0,1],{c:'#d4202a',at:.24,w:.016}),smoke('#08090b',.96)),art(t){
  const s=desk(t,FASTB),{flank,plan,fill,line,disc,cut,trace,frame}=s,W='#eeece6',R='#8c1c26',N='#24408e',star=(x,y,r,a=0)=>fill(N,...Array.from({length:10},(_,i)=>{const q=a+i*Math.PI/5,k=i%2?r*.40:r;return [x+k*Math.cos(q),y+k*Math.sin(q)];}));
  const board=(d0,d1,y0,y1)=>{fill(R,...rect(d0-.016,y0-.016,d1+.016,y1+.016));fill(W,...rect(d0,y0,d1,y1));};
  flank(()=>{
   disc(R,2.030,.540,.204);disc('#1c2d66',2.030,.540,.194);disc(W,2.030,.540,.170);
   cut('25',2.030,.540,.150,N,null,0,{squash:1.0,face:'Impact, "Arial Black", Arial, sans-serif'});
   cut("ST. LOUIS '25",2.010,.786,.054,'#c22632','#f4f0ea',.010,{slant:1,squash:1.12});
  });
  plan(()=>{const q=Math.PI/2;
   for(const k of [-1,1]){const y=k*.480;board(.520,1.440,y-.135,y+.135);for(const d of [.690,.980,1.270])star(d,y,.118,0);}
   board(2.060,3.040,-.180,.180);star(2.250,0,.130,0);star(2.850,0,.130,0);
   for(const [d,w,h] of [[2.475,'25TH ANNUAL',.052],[2.555,'COLLECTORS NATIONALS',.046],[2.630,'ST. LOUIS, MO 2025',.046]])cut(w,d,0,h,'#c22632','#f4f0ea',.006,{turn:q,squash:.86});
   // a small ring with a star on the right of the roof
   for(const [r,c] of [[.082,'#1a1b1e'],[.074,'#d8b43c'],[.056,'#e6c800']])disc(c,2.560,.345,r);line('#1a1b1e',.006,[2.520,.345],[2.600,.345]);
  });
 }},
 'cv-jkc00':{open:false,shape:SVS,wheel:{...FIVE,front:{...FIVE,dish:.036}},
  drop:bare,after:several(wedge,uncover,smoke('#1c2026',.80)),art(t){
  const s=desk(t,WEDGE),{flank}=s,K='#101114',P=l=>l.map(([x,y,w])=>[1.05+(1382-x)/385,(510-y)/385,w/385]);
  flank(()=>{
   ribbon(s,P([[424,196,1],[372,192,7],[350,206,11],[374,230,13],[450,257,15],[560,285,15],[680,299,18],[756,294,28],[770,272,38],[742,240,42],[718,216,34],[744,203,22],[800,199,16],[866,205,15],[912,221,14],[916,236,9],[878,246,1]]),K);
   ribbon(s,P([[1048,259,1],[1004,242,13],[972,238,24],[930,264,34],[880,292,34],[852,305,24],[884,316,16],[960,327,14],[1080,340,14],[1178,342,13],[1211,331,10],[1200,318,6],[1168,307,1]]),K);
  });
 }},
 'cv-hwf33':{open:false,shape:SPORT,wheel:{matt:false,unpolished:true,lace:undefined,count:8,width:.0190,lip:.026,twist:0,caliper:undefined,dish:.036,polished:true,bright:false,hub:false,tone:'#c2c5c9',cap:'#8d8064',capRadius:.038,taper:[1.05,.80,.90,1.45]},
  drop:bare,after:several(sport,smoke('#20242a',.70)),art(t){
  const s=desk(t,LADY),{flank,cut,disc,fill}=s,W='#eef0f2';
  flank(()=>{
   disc(W,1.575,.385,.383);
   cut('55',1.655,.516,.262,'#0c0d10',null,0,{squash:1.12,face:'"Arial Black", Impact, Arial, sans-serif'});
   cut('Roadster',1.110,.752,.058,'#c6ccd8',null,0,SCRIPT);fill('#c6ccd8',...rect(1.060,.650,1.170,.684));cut('2000',1.115,.667,.022,'#17308a',null,0,{});
  });
 }},
 'cv-hwla2025':{open:false,shape:V142S,wheel:{matt:false,unpolished:false,lace:undefined,count:6,width:.0420,lip:.026,twist:0,caliper:undefined,dish:.056,polished:true,bright:true,hub:false,tone:'#dfe3e8',cap:'#4a4c52',capRadius:.034,taper:[.70,.82,1.0,1.20]},
  drop:bare,after:several(brick,smoke('#141418',.93)),art(t){
  const s=desk(t,BRICK),{flank,plan,fill,line,cut,disc,M}=s,W='#eceae6',S='#cfd4dc',Y='#e6dc74',SERIF={face:'"Rockwell","Roboto Slab","DejaVu Serif",Georgia,serif',font:'700'};
  flank(()=>{
   // the crease in silver: from the corner of the lamp to the tail
   const p=[];for(let i=0;i<=40;i++)p.push(.045+i/40*4.47);
   fill(S,...p.map(d=>[d,belted(d)+.017]),...[...p].reverse().map(d=>[d,belted(d)-.019]));line('#8f86b4',.004,...p.map(d=>[d,belted(d)-.021]));
   // the number, the club's plate and the town ahead of it, the parts house and a streamer behind
   cut('39',2.160,.505,.225,W,'#7d7a86',.016,{slant:1,squash:1.10,face:'Impact, "Arial Black", Arial, sans-serif'});
   fill('#f0ede8',[1.470,.560],[1.820,.560],[1.820,.692],[1.470,.692]);fill('#15151a',[1.476,.566],[1.814,.566],[1.814,.612],[1.476,.612]);
   cut('SEDAN',1.645,.653,.062,'#d2352c','#5a1512',.004,{squash:1.32});cut('CLUB RACING',1.645,.588,.034,W,null,0,{squash:1.18});
   cut('LA25',1.660,.462,.078,'#2c86e6',null,0,{slant:1,squash:1.15,face:'Impact, Arial, sans-serif'});
   cut('tuned',2.690,.622,.082,W,null,0,{squash:.98});fill(Y,...rect(2.590,.668,2.870,.680));cut('SEDAN PARTS HOUSE',2.700,.560,.032,Y,null,0,{slant:1,squash:.86});
   streamer(s,t.flipped()?2.470:2.870,t.flipped()?2.870:2.470,.380,.500,'#6e4a2c','#cfa45c',.005,'RACING','#e2c27e',.40);
   cut('142 GL',4.150,.606,.092,W,null,0,{...SERIF,squash:1.06});
  });
  plan(()=>{const q=Math.PI/2;
   cut('142 GL',.800,0,.135,W,null,0,{...SERIF,turn:-q,squash:1.10});cut('tuned',.470,.10,.115,Y,null,0,{turn:-q});cut('SEDAN PARTS HOUSE',.350,0,.050,Y,null,0,{turn:-q,slant:1});
   cut('Charity',3.905,0,.200,'#2f7fd8',W,.022,{turn:q,face:'"Comic Sans MS","Trebuchet MS",Arial,sans-serif'});cut('GREATER LOS ANGELES',4.095,-.05,.048,W,null,0,{turn:q});cut('LA CONVENTION 2025',4.265,0,.082,W,null,0,{turn:q,face:'Impact, "Arial Black", Arial, sans-serif'});
  });
 }},
 // Candy teal under an ivory roof, covered in signwriting: framed panels along the flank with a half sun, dots, a motto and red blooms.
 'cv-jkb99':{shape:{cabin:{paint:'#ece384'},trimming:['#8c1420','#6a0f18',true],sidewall:[0,0]},after:several(bossed,lighter('close',(p,c)=>c[0]<.0015&&p.every(([x,y])=>x<.56&&y<.44))),art(t){
  const s=studio(t,{front:.730,wb:3.023,half:2.98536,y:1}),{flank,plan,rear,fill,line,trace,curve,cut,disc}=s,O='#e39a34',R='#a8232c',DR='#5c1218',K='#0d1416',T='#0c7f86',G='#7f7a3a',Yl='#e2d68a',q=t.flipped;
  const D=x=>x>808?1.560*(981-x)/173:x>683?1.560+1.430*(808-x)/125:2.990+2.200*(683-x)/235,P=(x,y)=>[D(x),(740-y)/100],r=l=>read(P,l),poly=(c,l)=>fill(c,...r(l)),pen=(c,w,l)=>trace((m,k)=>{const p=r(l);m(...p[0]);for(const v of p.slice(1))k(...v);},{line:c,w,join:'miter'}),dot=(c,x,y,k)=>disc(c,...P(x,y),k);
  flank(()=>{
   const sg=q()?-1:1;
   // the long line with a dart at each end of the door
   pen(O,.013,'570,682.5 684,679.5');poly(O,'660,671 684,678.5 681,681 676,680.5');poly(O,'684,671 688,671 685,681 681,680');
   poly(O,'818,668 822,677 846,667 824,681 818,680');pen(O,.012,'822,678.5 946,680.5');
   cut('HECHO CON GANAS Y CORAZON',D(526),.590,.040,O,null,0,{slant:1,squash:1.16});
   // the frame behind the door: a point at its front end, a black hand of bars, dots, a half sun
   const frame=(l,w=.022)=>{const p=r(l);trace((m,k)=>{m(...p[0]);for(const v of p.slice(1))k(...v);k(...p[0]);},{fill:T,line:'#7c2430',w,join:'round'});};
   frame('464,692 470,690 676,687.5 684,692 690,699 684,706 676,711 470,713 464,711');
   poly(K,'468,698 520,697 548,699 548,707 520,708.5 468,708');for(const [x,y,w,h] of [[474,700,14,2.4],[474,704.5,18,2.4],[492,700,12,2],[496,704.5,16,2]])poly(DR,`${x},${y} ${x+w},${y} ${x+w},${y+h} ${x},${y+h}`);
   poly(K,'638,692 676,691 683,698 676,706 638,707');
   for(let i=0;i<5;i++)for(let j=0;j<3;j++){const u=i*8.6+(j%2)*4.3,k=.013+.0045*i;dot(O,509+u,694+j*5.6,k);dot(O,640+(4-i)*8.6*-1+34.4-(j%2)*4.3+0,694+j*5.6,.033-.0045*(4-i));}
   {const [cx,cy]=P(592,711.5),arc=(k,c)=>{trace((m,l)=>{m(cx-k,cy);for(let i=1;i<=30;i++){const a=Math.PI*(1-i/30);l(cx+k*Math.cos(a),cy+Math.min(.233,k*.86*Math.sin(a)));}l(cx-k,cy);},{fill:c});};
    poly(G,'554,691 568,691 560,711 553,711');poly(G,'616,691 632,691 636,711 626,711');poly('#0f8f94','560,711 566,697 571,711');poly('#0f8f94','618,711 624,697 630,711');pen(O,.022,'556,689.5 550,711.5');pen(O,.022,'630,689 638,710.5');
    arc(.400,'#d07a24');arc(.375,'#e79a2c');arc(.322,'#6a5524');arc(.306,'#e79a2c');arc(.256,'#6a5524');arc(.240,'#c8b468');arc(.205,'#d81a1c');}
   // the panel on the door with the motto, blooms in a row under it
   frame('690,692 696,687.5 800,686 808,692 811,699 808,705 800,710 696,711 690,706');cut('VIVIR ES LUCHAR',D(748.5),.415,.128,DR,null,0,{squash:.66,face:'Impact,"Arial Narrow",Arial,sans-serif'});
   for(let i=0;i<8;i++){const [x,y]=P(695+i*15.9,718);for(let j=0;j<5;j++){const a=j*Math.PI*.4+.3;disc('#c8283a',x+.018*Math.cos(a),y+.018*Math.sin(a),.017);}disc('#8a1622',x,y,.010);}
   for(const [x,y,x1,y1,x2,y2] of [[683,716,660,727,685,729],[818,714,834,726,817,729]])pen(O,.024,`${x1},${y1} ${x},${y} ${x2},${y2}`);
   // scrolls: under the belt of the door, along the sill
   const curl=(x,y,k,c)=>trace(curve([[x-k*1.6,y],[x-k*.6,y+k*.5],[x,y],[x+k*.2,y-k*.45],[x-k*.25,y-k*.4],[x-k*.1,y-k*.05]]),{line:c,w:.011});for(let i=0;i<7;i++)curl(D(722+i*13),.672,.075*(i%2?-1:1),'#0a3f45');for(let i=0;i<34;i++)curl(4.95-i*.108,.135+.012*Math.sin(i*2.1),.060*(i%2?-1:1),'#0a3c42');for(const [x,y] of [[628,717],[634,722],[640,717],[645,723],[652,720],[540,716],[533,720],[845,717],[851,713],[848,722]])curl(D(x),(740-y)/100,.07,'#0a3c42');
   // a bolt of lightning, the edge of the opening for the wheel
   poly(Yl,'470,717.5 505,717 501,722 530,722.5 500,724.5 494,726.5 497,723 474,722.5 492,720.5 493,719');for(const x of [456,462,470,478])dot(R,x,730,.012);
   trace(curve(r('543,732.5 552,727 566,721 584,719 604,719 616,721 623,727 625,732.5')),{line:'#8f1d2c',w:.032});
   // ahead of the door: the same frame, bars, stars; tangled letters by the wheel; a red blade along the wing; a square flower behind the bumper
   frame('812,699 818,691 826,687.5 862,688 858,711 826,710 818,706');poly(K,'820,696 826,692 846,692 846,703 826,704');for(const [x,y,k] of [[841,690,.030],[837,703,.026],[849,699,.020]]){const [a,b]=P(x,y);trace((m,l)=>{for(let i=0;i<=10;i++){const e=i*Math.PI/5+Math.PI/2,z=i%2?k*.42:k;(i?l:m)(a+z*Math.cos(e),b+z*Math.sin(e));}},{fill:Yl});}
   cut('MMXXVI',D(860),.450,.120,O,DR,.010,{squash:.50,turn:0});for(let i=0;i<9;i++)poly(i%2?O:'#c03a2c',`${868+i*9},${686.5+i*.1} ${875+i*9},${686.5+i*.1} ${873+i*9},${690+i*.1} ${866+i*9},${690+i*.1}`);
   poly('#5a1016','846,666.5 900,667.5 975,676 978,682 950,679 920,672 890,669.5');poly('#c3262c','862,667.5 910,669 972,680 974,684 944,680 920,674 888,670');line(O,.008,...r('846,666.5 900,667 975,675'));
   poly('#1a1210','940,697 954,697 954,718 944,718');pen(O,.012,'944,700 952,700 952,713 946,713 946,704 950,704 950,709');
   fill('#ece384',[1.42,.812],[3.98,.812],[3.98,1.5],[1.42,1.5]);
   // a crow on the pillar behind the window
   crow(s,(u,v)=>[3.545+sg*(-u)*.155,.945+v*.165],'#23272b');
  });
  // Lids and roof (only their near edges show in the photographs; the middle is a sensible continuation)
  plan(()=>{
   const sun=(d,k,dir,cols)=>cols.forEach((c,i)=>trace((m,l)=>{for(let j=0;j<=40;j++){const a=j*Math.PI/40-Math.PI/2,z=k*(1-i/(cols.length+1.2));(j?l:m)(d+dir*z*Math.cos(a)*1.05,z*1.35*Math.sin(a));}},{fill:c}));
   for(const [d0,d1] of [[.10,1.340],[4.020,5.100]]){trace((m,l)=>{m(d0,-.80);l(d1,-.86);l(d1,.86);l(d0,.80);l(d0,-.80);},{line:'#8f1d2c',w:.022});trace((m,l)=>{m(d0+.05,-.75);l(d1-.05,-.80);l(d1-.05,.80);l(d0+.05,.75);l(d0+.05,-.75);},{line:O,w:.012});}
   sun(1.280,.520,-1,['#d07a24','#0f6f76','#e79a2c','#6a5524','#c8b468','#d81a1c']);sun(4.080,.480,1,['#d07a24','#0f6f76','#e79a2c','#6a5524','#d81a1c']);
   for(const m of [-1,1]){for(let i=0;i<6;i++)for(let j=0;j<3;j++)disc(O,.22+i*.075+(j%2)*.037,m*(.52+j*.075),.026-.003*i);for(let i=0;i<5;i++){disc('#c8283a',4.86+(i%2)*.06,m*(.16+i*.13),.030);disc('#8a1622',4.86+(i%2)*.06,m*(.16+i*.13),.014);}}
   cut('2026',.420,0,.150,Yl,DR,.012,{turn:-Math.PI/2,squash:1.1});
   fill('#ece384',...rect(1.440,-.790,3.930,.790));
   // the roof: a disc with rays, orange bars, green checks and stars on the ivory
   const cx=2.720;for(let i=0;i<20;i++){const a=i*Math.PI/10,b=a+Math.PI/22;fill(i%2?'#a8432c':'#7d8a4a',[cx+.27*Math.cos(a),.27*1.15*Math.sin(a)],[cx+.345*Math.cos((a+b)/2),.345*1.15*Math.sin((a+b)/2)],[cx+.27*Math.cos(b),.27*1.15*Math.sin(b)]);}
   for(const [k,c] of [[.262,'#7a4a3a'],[.235,'#a85a48'],[.180,'#e0a03a'],[.150,'#7a2a26'],[.085,'#e6d98a']])trace((m,l)=>{for(let i=0;i<=36;i++){const a=i*Math.PI/18;(i?l:m)(cx+k*Math.cos(a),k*1.15*Math.sin(a));}},{fill:c});
   for(const m of [-1,1]){for(const d of [2.430,2.860])fill('#e2882a',[d,m*.400],[d+.150,m*.400],[d+.165,m*.540],[d-.015,m*.540]);
    for(let i=0;i<9;i++)for(let j=0;j<4;j++)if((i+j)%2)fill('#6f8a4c',[2.96+i*.030+.06,m*(.36+j*.036)],[2.99+i*.030+.06,m*(.36+j*.036)],[2.99+i*.030+.06,m*(.396+j*.036)],[2.96+i*.030+.06,m*(.396+j*.036)]);
    for(const [d,x,k,c] of [[2.300,.470,.042,'#2f5a44'],[2.340,.34,.034,'#b03a30'],[2.680,.500,.045,'#2f5a44'],[3.180,.545,.040,'#b03a30']])trace((o,l)=>{for(let i=0;i<=10;i++){const e=i*Math.PI/5,z=i%2?k*.42:k;(i?l:o)(d+z*Math.cos(e),m*x+z*Math.sin(e));}},{fill:c});}
  });
 }},
 // Bare brushed metal with black below the fold's end caps, sill and glass; plated lace wheels, no red line.
 'cv-gdf71':{wheel:{count:16,width:.0052,lip:.018,twist:0,dish:.016,lace:1,cap:'#c9ccce',hub:false,polished:true,taper:undefined,wall:undefined},
  after:several((ctx,kit)=>recoat(ctx,0,(p,c)=>alike(c,[.72,.016,.020]),lin('#17181a'),kit.rubber),smoke('#1a1c1e',.72)),art(t){
  const s=studio(t,{front:.920,wb:2.408,half:2.4,y:1}),{flank,rear,fill,line,cut,c}=s,K='#1a1b1d',q=t.flipped;
  flank(()=>{
   fill(K,[-.1,0],[4.4,0],[4.4,.330],[4.1,.330],[3.72,.300],[2.96,.268],[1.30,.268],[.60,.300],[.40,.360],[-.1,.392]);
   // the caps of the bumpers, drawn round the corners
   fill(K,[-.1,.470],[.120,.480],[.290,.548],[.290,.590],[.120,.606],[-.1,.606]);fill(K,[4.4,.470],[4.10,.500],[4.02,.552],[4.02,.592],[4.10,.612],[4.4,.612]);
   // three lines of small print on the wing behind the door
   const x=3.720;cut('19TH ANNUAL',x,.812,.036,'#4a4d50',null,0,{squash:1.15});cut('COLLECTORS NATIONALS',x,.762,.030,'#4a4d50',null,0,{squash:.98});cut('LOMBARD, IL 2019',x,.714,.030,'#4a4d50',null,0,{squash:1.05});
  });
  rear(()=>fill(K,...rect(-1.2,.40,1.2,.560)));
 }},
 // Gold plate from end to end, a red and a blue line under the belt; gold fans in lettered tyres, black glass, a black jib.
 'cv-gdf78':{wheel:{count:14,width:.0125,lip:.030,twist:0,dish:.026,taper:[.95,1.0,1.3,1.7],cap:'#8a6420',tone:'#d8a63c',polished:true,bright:true,hub:false},
  drop:(p,c)=>alike(c.slice(0,3),[.86,.86,.84])&&p.every(([x,y])=>x>.75&&y<.80),after:several(gilded,years,hung(wreckPack,'wrecker'),smoke('#08090b',.95)),art(t){
  const s=studio(t,{front:.780,wb:2.900,half:2.94,y:.7243}),{flank,plan,fill,line,trace,curve,cut,disc,blend}=s,K='#15161a',R='#a02a1e',B='#5b7ba4',W='#d9dcde',q=t.flipped()?-1:1;
  const oval=(x,y,a,b,c,e)=>trace((m,l)=>{for(let i=0;i<=28;i++){const u=i*Math.PI/14;(i?l:m)(x+a*Math.cos(u),y+b*Math.sin(u));}},{fill:c,line:e,w:.008});
  flank(()=>{
   const q=t.flipped()?-1:1;
   fill(R,[-.1,.930],[-.1,.985],[1.2,1.032],[2.44,1.040],[3.1,1.040],[4.8,1.040],[4.8,.975],[3.1,.975],[2.44,.975],[1.2,.970]);
   fill(B,[-.1,.930],[1.2,.970],[2.44,.975],[4.8,.975],[4.8,.950],[2.44,.950],[1.2,.945],[-.1,.905]);
   oval(4.450,.880,.085,.042,'#c9cfd5','#6a4a18');oval(4.440,.545,.090,.045,'#b5402c','#6a2a18');
   cut('24/7/50',3.545-q*.560,.878,.086,K,null,0,{slant:0,squash:.95});cut('Service & Dedication',3.545+q*.260,.868,.080,K,null,0,{...SCRIPT,squash:1.0});
   // the seal on the door: a name bent over the figures, words on either side
   const cx=1.790,word='LOS ANGELES',n=word.length;for(const [i1,e] of [[K,K],[W,null]])for(let i=0;i<n;i++){const u=(i-(n-1)/2)/((n-1)/2);cut(word[i],cx+q*u*.425,.880-.055*u*u,.092,i1,e,.014,{turn:u*.24,squash:1.05});}
   {const g=t.c.createLinearGradient(0,-.16*s.M,0,.16*s.M);[[0,'#ddd34e'],[.45,'#e0a83c'],[.58,'#b8382c'],[1,'#7c2c50']].forEach(e=>g.addColorStop(...e));cut('50',cx,.655,.270,g,K,.014,{squash:.84});}
   for(const [m,a,b,c] of [[-1,'since','FIFTY','collectors'],[1,'the','YEARS','convention']]){const x=cx+q*m*.385;cut(a,x,.765,.040,K,null,0,SCRIPT);line(K,.006,[x-.105,.735],[x+.105,.735]);cut(b,x,.688,.062,K,null,0,{squash:.86,face:'Georgia,"Times New Roman",serif'});line(K,.006,[x-.105,.640],[x+.105,.640]);cut(c,x,.602,.040,K,null,0,SCRIPT);}
  });
  plan(()=>{cut('33RD CONVENTION',2.080,0,.085,'#8a4a22',null,0,{turn:-Math.PI/2});cut('OCT 2-6 2019',2.220,0,.070,'#8a4a22',null,0,{turn:-Math.PI/2});});
 }},
 // Candy green under a yellow box with a white hoarding on both sides: a drawing of a blue show car, a ring of small ones.
 'cv-k3372':{wheel:{count:5,width:.0400,lip:.030,dish:.012,hub:true,taper:[.60,.95,1.45,2.05],cap:'#d9dcdf'},
  after:several(cut08((p,c)=>striped(p,c)&&!p.some(([,y])=>y>.80)),lorry({'.84,.84,.82':'#efc414','.70,.71,.70':'#c89c10'}),hoarding,hung(signPack,'signtruck'),smoke('#1f5a80',.50)),art(t){
  const s=studio(t,{...LORRY,y:.44}),{flank,fill,line,trace,curve,cut,disc}=s,Y='#efc414',B='#7a3222',W='#eceeef',K='#3a3c40',G='#1c6a34',q=t.flipped;
  flank(()=>{
   const m=q()?-1:1,X0=1.690,X1=4.020,Y0=1.205,Y1=2.450,H=Y1-Y0;
   // the panel that hangs over the paint
   fill(Y,...rect(1.66,.80,2.70,1.12));cut('Roadside',2.250,1.010,.080,G,null,0,{slant:1,font:'700',face:'Georgia,"Times New Roman",serif'});for(let j=0;j<4;j++)line(G,.009,[2.250-m*0+(m>0?.300:-.300),1.040-j*.022],[2.250+(m>0?.420:-.420),1.040-j*.022]);cut('ADVERTISING',2.180,.915,.056,'#15161a',null,0,{squash:1.32,face:'Georgia,"Times New Roman",serif'});
   fill(B,...rect(X0-.1,Y0-.1,X1+.1,Y1+.1));fill(W,...rect(X0+.055,Y0+.052,X1-.055,Y1-.052));line('#8d8f92',.007,...rect(X0+.075,Y0+.072,X1-.075,Y1-.072),[X0+.075,Y0+.072]);
   // everything on it is read from left to right on both sides, but the ring stays by the cab: big(u) counts metres from the middle of the drawing
   const at=(u,v)=>[3.160+m*u,v],T=(txt,u,v,h,o={})=>cut(txt,...at(u,v),h,o.c||K,null,0,o),px=l=>l.split(' ').map(w=>{const [a,b]=w.split(',').map(Number);return at((a-645)*.0149,1.255+(616-b)*.01395);});
   // a streamer with the name of the firm
   streamer(s,...(m>0?[at(-.36,0)[0],at(.42,0)[0]]:[at(-.36,0)[0],at(.42,0)[0]]),2.130,2.350,'#b4584c',null,0,'TOYS',W,.44);
   T('New this year: the quickest little cars',0,2.055,.084,{squash:.60});T("you've ever seen. And look at these features!",0,1.945,.084,{squash:.56});
   // the car: a long silver nose, a blue body with a bubble over the seat, black tyres
   const shape=(l,c,e)=>{const p=curve(px(l),true);trace(p,{fill:c,line:e||'#23262c',w:.008});};
   shape('609,598 613,592 622,588 634,586 646,588 660,590 668,592 664,598 650,602 636,605 622,605 612,602','#8fa3a2');shape('643,588 645,583 652,581 660,580 672,582 682,586 685,590 681,596 672,600 655,602 640,604 646,597 660,592','#2f56a0');
   shape('652,582 655,577 660,575 665,577 669,582 660,583','#b9c6cc');shape('630,587 636,584 643,585 645,588 637,589','#30343a');line('#1c2024',.010,...px('655,581 658,575 663,575 670,583'));line('#c2cdd0',.010,...px('616,596 640,591 668,592'));
   for(const [a,b,k] of [[633,604,.098],[674,598,.105]]){const [x,y]=px(a+','+b)[0];disc('#1a1c20',x,y,k);disc('#c9ccce',x,y,k*.50);disc('#50545a',x,y,k*.22);}
   for(const [l,txt,u,v] of [['621,606 615,609','racing nose',612,610.5],['644,605 645,611','plated sills',645,613],['676,604 679,607','red line tyres',684,608.5],['684,594 688,597','fast wheels',690,599],['683,587 688,580','clear bubble',687,578],['633,584 629,582','eight cylinders',627,581]]){line(K,.005,...px(l));cut(txt,...px(u+','+v)[0],.034,K,null,0,{font:'400',squash:.9});}
   // the ring of sixteen little cars by the cab
   const cx=2.115,cy=1.900,C16=['#7a2f2a','#2d3f4a','#3b5a3c','#8a6a2c'];for(let i=0;i<22;i++){const a=i/22*Math.PI*2,x=cx+.235*Math.cos(a),y=cy+.120*Math.sin(a);fill(C16[i%4],[x-.034,y-.012],[x+.034,y-.012],[x+.026,y+.012],[x-.026,y+.012]);}disc('#7d7a62',cx,cy+.02,.036);cut('Collect all sixteen',cx,2.075,.032,K,null,0,{font:'400',squash:.9});cut('Ask for them at your shop',cx,1.728,.032,K,null,0,{font:'400',squash:.8});cut('L.A. 2006',cx,1.560,.070,B,null,0,{slant:1});
   // a small pale streamer at the tail of the hull
   streamer(s,m>0?3.840:4.080,m>0?4.080:3.840,.880,.975,'#a9b8b4',null);
  });
 }},
 // Candy red with a white bed and bulkhead, a black boom; small plates along the hull, a white banner between the wheels.
 'cv-h9274':{after:several(cut08(striped),lorry({bed:'#c4c8ca','.014,.015,.018':'#f1f0ec','.52,.60,.63':'#121316','.364,.42,.441':'#0e0f11','.312,.36,.378':'#0c0d0f','.416,.48,.504':'#0e0f11'}),crane,hung(towPack,'towtruck'),smoke('#33474c',.55)),art(t){
  const s=studio(t,{...LORRY,y:.70}),{flank,fill,trace,curve,cut,disc}=s,W='#f3f2ee',R='#c3242b',P=(x,y)=>{const h=(745-y)/84;return [(890-x)/84,y>690?.37+(h-.30)*1.155:.78+(h-.655)*.76];},r=q=>read(P,q),q=t.flipped()?-1:1;
  const oval=(x,y,a,b,c,e)=>{const [X0,Y0]=P(x,y),k=(m,l,z)=>{for(let i=0;i<=28;i++){const u=i*Math.PI/14;(i?l:m)(X0+a*Math.cos(u),Y0+b*Math.sin(u));}};trace(k,{fill:c,line:e,w:.008});return [X0,Y0];};
  flank(()=>{
   cut('OIL',...oval(559,678,.125,.044,'#e3b32c','#7d1a1c'),.040,'#1a1a1c',null,0,{squash:1.4});cut('RACING',...P(614,674),.050,W,null,0,{squash:1.25,slant:1});cut('GAS',...oval(650,675,.085,.034,W,R),.034,R,null,0,{squash:1.1});
   {const [x,y]=P(757,675);fill('#c9cdd0',...rect(x-.075,y-.036,x+.075,y+.036));s.line('#4a5a78',.007,[x-.060,y+.012],[x+.060,y+.012]);s.line('#4a5a78',.007,[x-.060,y-.012],[x+.060,y-.012]);}
   {const [x,y]=P(858,675);fill(W,...rect(x-.065,y-.040,x+.065,y+.040));cut('B&K',x,y+.012,.026,R,null,0,{squash:1.1});s.line(R,.006,[x-.048,y-.020],[x+.048,y-.020]);}
   // the banner: words over a flame that streams to the front
   fill(W,...r('657,697 755,696 750,710 718,711 713,715.5 662,716 657,705'));
   cut('5TH ANNUAL',...P(676,699.6),.036,'#1d2747',null,0,{squash:1.0,slant:1});cut('CHICAGO',...P(679,707.5),.062,'#a85a26','#5e2c14',.004,{slant:1,squash:1.10});
   streamer(s,P(746,0)[0],P(705,0)[0],P(0,709)[1],P(0,697.5)[1],'#d8383a',null);cut('NATIONALS',...P(731,703.4),.030,W,null,0,{slant:1,squash:.9});
   const [x,y]=P(746,706);disc('#16171b',x,y,.050);cut('05',x,y,.040,W,null,0);
   fill(W,...r('727,712.6 738,712.6 733,717.5'));
  });
 }},
 // Black with a fire that runs from the nose back to the hind wheels, yellow turning orange, thin red lines behind it; red pan and bumpers.
 'cv-85562':{wheel:{count:6,width:.0330,lip:.022,twist:0,dish:.030,taper:[.90,.85,.95,1.35],cap:'#c9ccd0',polished:true,bright:true},after:several(redPan,hung(homePack,'motorhome'),lighter('close',(p,c)=>Math.abs(c[0]-.42)<.01&&Math.abs(c[1]-.115)<.01)),art(t){
  const s=studio(t,HOME),{flank,plan,trace,curve,blend}=s,R='#a63a22',P=(x,y)=>[.960+(868-x)*.01753,(532-y)/58],r=q=>read(P,q),tone=()=>blend(4.6,1,.2,1,'#d8c42a','#d9b22e','#d08a34','#cf7a38'),lit=(q,w=.040)=>{const c=curve(r(q),true);trace(c,{line:R,w});trace(c,{fill:tone()});};
  flank(()=>{
   for(const q of ['567,459 575,454 588,453 600,456 615,459 632,459','556,469 568,468.5 576,464 585,461 595,461 608,465 620,469 628,468 629,464 624,463 612,460','548,477 558,476.5 566,472 576,471 584,468 590,466 600,468 610,474 617,478','598,470 598,473 594,475 586,472 581,469','588,463 602,466 615,472 621,474 622,470 610,467','570,478 600,478 620,478 650,479 672,477 685,482 694,489 696,497','645,478 633,474 632,472 638,473 646,476','675,474 662,472 657,473 659,476 672,476'])trace(curve(r(q)),{line:'#8a3a30',w:.017});
   // the body of the fire with the long tongue over the hind wheels
   lit('624,442 640,451 660,457.5 700,461 725,463 742,467.5 756,466.5 759,462 752,457 735,455.5 705,455.5 690,453 673,447 690,450 712,452 735,450.5 758,452.5 775,458 790,463 806,465 830,462 850,460 866,461 873,464 860,465.5 845,469 832,476 815,482 795,483 783,484 778,489 783,494 797,494 812,490.5 828,484 841,476 829,486 812,494 795,498 778,500.5 755,501 735,499.5 720,494 710,485 703,477 690,472 671,471.5 688,469.5 702,473 712,480 722,484 732,483 734,478 727,472 712,468 690,465.5 660,462 640,454');
   lit('604,447 616,448 625,453 634,460 650,464 675,466 700,469 718,472 726,476 725,480 717,479 706,474 690,469 660,467.5 640,464.5 628,458 618,451');
   lit('647,446 662,453 685,457 715,458 738,459 748,462 742,465 728,463 700,460 672,457 656,452');
   lit('680,474 692,477 699,484 701,493 708,499 729,502 712,502.5 702,499 697,492 695,484 688,478');
   lit('785,489 795,486.5 812,484 828,477 842,471 862,468.5 846,473 830,482 814,489 798,491.5 788,492');
   lit('781,501 800,498.5 815,494 830,487 841,478 836,490 826,499 806,501');
   lit('750,449.5 775,451 800,450 818,447 832,446.5 845,451 860,453.5 845,454 832,456.5 820,460 805,460.5 788,457 804,458.5 817,457.5 819,454 811,452.5 792,454.5 768,453.5');
   lit('838,441 850,447 868,449.5 880,451 891,457 893,461 888,464 881,460 880,465 885,471 895,474.5 908,473 919,466 922,457 918,448 911,442.5 903,444.5 890,444.5 875,444.5 861,442 872,447 886,448.5 896,453 903,453.5 904,449.5 900,446.5 906,447 910,452 902,457 890,454 874,453 856,452 846,448');
   const [x,y]=P(915,463);s.disc('#101114',x,y,.050);
   const [cx,cy]=P(645,418),q=t.flipped()?-1:1;s.fill('#0c0d0f',[4.02,1.52],[5.72,1.52],[5.72,2.33],[4.02,2.33]);sixteen(s,(u,v)=>[cx+q*u*.82,cy+v*.62],.46);
  });
  // the same on the roof, its fire from the brow (not seen in the photographs)
  plan(()=>{const T=q=>q.split(' ').map(w=>w.split(',').map(Number));for(const m of [-1,1])for(const [q,w] of [['.55,0 .60,.45 .80,.80 1.30,.86 2.05,.92 2.90,.80 2.20,.72 1.70,.60 2.30,.52 3.05,.46 2.20,.36 1.60,.26 2.10,.14 2.60,0',.03]]){const c=curve(T(q).map(([d,x])=>[d,x*m]),true);trace(c,{line:R,w});trace(c,{fill:blend(.5,0,3.0,0,'#cf7a38','#d9b22e')});}
   const c0=s.cut;sixteen({...s,cut:(a,x,y,h,i,e,w,o)=>c0(a,x,y,h*1.05,i,e,w,{...o,turn:-Math.PI/2})},(u,v)=>[4.75-v*.78,u*.86],.46);});
 }},
 // Black under red flames with yellow edges; red wings and belt, a band of words along the hull.
 'cv-y0594':{wheel:{holes:undefined,twist:0,count:5,width:.0300,lip:.034,dish:.030,polished:true,bright:true,hub:true,taper:[.8,.8,.9,1.1]},after:several(parted({shell:'#101116',belt:'#101116',hull:'#101116',ridge:'#101116'}),lined,hung(oilPack,'rocketoil')),art(t){
  const s=studio(t,OIL),{flank,fill,line,trace,curve,cut,blend}=s,R='#d3201f',K='#101116',Y='#f7a02a',P=(x,y)=>[(955-x)/63.5,(538-y)/62.5],r=q=>read(P,q);
  flank(()=>{
   trace(curve(r('628,426 643,418 660,413 675,411.5 690,414 703,420 712,423.5 722,428 732,431 742,432 750,430 755,424 753,418 746,415.5 735,415 715,415 700,412.5 690,408 702,411 718,412.5 735,410.5 746,411 756,415 768,421 780,426 788,426 796,423 800,418 796,414 786,413 770,413 760,411 775,411.5 790,410 802,412 812,418 820,425 828,430 836,431 843,429 847,423 843,417 835,414 823,413 835,411 845,415 856,421 866,427 873,428 880,424 881,417 876,411 866,409 850,408 842,406 855,407 872,406.5 885,408 891,412 891,418 886,424 878,429 874,434 872,442 872,448 830,449 793,447 793,441 789,436 780,434 772,433 782,431 790,432 798,436 808,440 818,441 825,437 826,431 822,427 812,425.5 798,426 785,428 770,431 755,435 742,440 730,440 715,439.5 700,437 688,434 675,431.5 657,436 668,430.5 680,431 693,434 705,437 712,436 716,430 714,425 706,422.5 695,424 683,428 672,428.5 660,426.5 650,427 641,431 650,425.5 660,425 670,427 676,427 682,424 683,420 679,417 668,416 655,418 640,423'),true),{fill:R});
   for(const [q,w] of [['668,411.6 680,412 692,415.5 703,420 714,424 722,428',.017],['676,428 685,427 695,423.5 706,422 714,425 716,431 711,436.5 700,437',.016],['746,415 754,418 756,424 751,430 742,432',.014],['750,412 758,416 768,421 780,426 790,426.5',.017],['735,439.5 748,436.5 762,432 776,428.5 788,427',.017],['812,419 820,425 828,430 836,431.5 844,429 848,423 844,417',.017],['878,407 888,409 892,414 890,420 884,426 876,430',.018]])trace(curve(r(q)),{line:Y,w});
   // the belt, a black line under it, a red one that swells into a wedge ahead
   fill(R,...r('870,443 700,443 660,443 620,446 600,451 580,459 560,468 540,480 520,494 505,508 500,512 506,517 520,502 545,485 570,471 590,462 610,457 640,454 660,453.5 870,455 960,456 960,441'));
   fill(R,...r('870,457.4 660,456.5 640,457 612,460.5 590,465 612,461.5 640,458.6 660,458.4 872,460 886,467 896,468 908,461 925,458 960,458 960,454'));
   cut('THUNDERJET',2.560,1.130,.105,R,null,0,{slant:1,squash:2.45});cut('Express',2.010,.985,.120,'#c04a50',null,0,SCRIPT);
   cut('4.11.13',3.290,.605,.070,'#d8d9da',null,0,{squash:1.05});cut('INDY',2.560,.605,.070,'#d8d9da',null,0,{squash:1.15});
   // the front wing is black along its crest
   s.trace(curve(r('786,528 800,514 830,494 860,480 885,470 905,466 925,468 940,477 952,492')),{line:K,w:.085});
  });
  s.plan(()=>{for(const q of [-1,1])fill(R,...along(.105,.1)(q));cut('13TH ANNUAL',5.930,0,.120,R,'#d8d9da',.008,{turn:-Math.PI/2,slant:1});cut('COLLECTORS NATIONALS 2013',6.090,0,.062,'#d8d9da',null,0,{turn:-Math.PI/2});});
 }},
 // Copper over plate above, black below, a pale line where they meet; plated tanks in the roof.
 'cv-l7866':{after:several(parted({belt:'#0b0c10',hull:'#0b0c10',wing:'#0b0c10'}),lined,hung(oilPack,'rocketoil'),lighter('hero',p=>p.every(([x,y])=>x>.797&&x<.807&&y<.90))),art(t){
  const s=studio(t,OIL),{flank,plan,rear,fill,line,trace,curve,cut}=s,K='#0b0c10',W='#d9d6c8';
  const SEAM=[[-.2,1.420],[4.80,1.420],[5.20,1.405],[5.60,1.335],[5.90,1.240],[6.40,.975],[6.80,.680],[7.05,.470],[7.30,.370]];
  flank(()=>{
   trace((m,l,b)=>{curve(SEAM)(m,l,b);l(7.5,0);l(-.3,0);},{fill:K});trace(curve(SEAM),{line:W,w:.030});
   cut('ROCKET OIL',3.200,1.800,.250,'#c43c1c',W,.020,{slant:1,squash:.98});
   for(const [x,q] of [[1.830,1],[4.610,-1]]){const o=u=>x+q*u;trace((m,l,b)=>{m(o(.33),1.77);b(o(.20),1.88,o(-.10),1.93,o(-.33),1.89);b(o(-.14),1.80,o(.10),1.72,o(.33),1.77);},{fill:'#1a1210',line:W,w:.018});}
   // the shield on the hull ahead of the door
   fill(W,[1.93,1.150],[1.99,1.095],[2.25,1.095],[2.31,1.150],[2.31,1.440],[1.93,1.440]);fill('#a8221c',...rect(1.950,1.345,2.290,1.420));cut('15',2.120,1.225,.155,K,null,0);
  });
  rear(()=>fill(K,...rect(-1.2,0,1.2,.40)));
  plan(()=>{for(const q of [-1,1])fill(W,...along(.030,.1)(q));cut('7TH ANNUAL',5.930,0,.120,W,null,0,{turn:-Math.PI/2,slant:1});cut('COLLECTORS NATIONALS 2007',6.090,0,.062,W,null,0,{turn:-Math.PI/2});});
 }},
};
