// Two more lorries of 2008 on the hull of road11o.js, each with a tall box behind the cab: a shop on wheels whose sides lift, and a
// hoarding with lamps in it. From photographs of the club's castings and the drawings on their cards; no scans, third-party meshes
// or badges, and the words on them are made up.
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=3';
import {features11o} from './road11o.js?v=2';
import {WHEELS08C,yard08,lorry} from './road08c.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),mix=(a,b,t)=>a+(b-a)*t;
// A box: its floor, its top, the half width at each, how far back its front and its tail stand at a height, and the opening in its
// side [fractions of its length, heights].
const FLOOR=1.076;
const SHOP={top:2.030,wide:[.798,.690],fore:y=>1.500+.130*unit((y-1.760)/.27)**1.2,aft:y=>mix(4.135,4.010,(y-FLOOR)/.954),hole:[.075,.925,1.200,1.930]};
const SIGN={top:2.330,wide:[.798,.700],fore:()=>1.500,aft:y=>mix(4.135,4.060,(y-FLOOR)/1.254),hole:[.045,.955,1.215,2.262]};
const wide=(b,y)=>mix(b.wide[0],b.wide[1],(y-FLOOR)/(b.top-FLOOR)),flank=(b,t,y,l=0)=>[wide(b,y)+l,y,mix(b.fore(y)+.05,b.aft(y)-.05,t)];
const TIP=[1.085,4.130];

const dark=['#17181a','#101113'];
export const SHAPES08D={vendtruck:lorry(.365,dark),signtruck:lorry(.570,dark)};
export const WHEELS08D={vendtruck:WHEELS08C.towtruck,signtruck:WHEELS08C.towtruck};

export function features08d(kit){
 const {C,enamel}=kit,{letters}=clubTools(kit),{hoop}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),red=[[.66,.020,.022],C(.24,.05,.89)],white=[[.84,.84,.82],C(.24,.05,.89)],ink=[.014,.015,.018],TAU=Math.PI*2;
 // The shell of a box: rings of a rounded rectangle from its foot to its top, a crowned roof, the opening left out, its edge turned in.
 const shell=({hi,twin},{face,z,K,pick,U,O,N,B,F},b,paint,lining,open)=>{
  const r=.050,arc=K(pick(6,4,2,1),0,1),[t0,t1,y0,y1]=b.hole;
  const cols=[...K(pick(6,4,2,1),0,.98).map(s=>['f',s]),...arc.map(a=>['a',a]),...[...K(pick(3,2,1,1),0,t0),...K(pick(16,10,4,2),t0,t1).slice(1),...K(pick(3,2,1,1),t1,1).slice(1)].map(t=>['s',t]),...arc.map(a=>['c',a]),...K(pick(6,4,2,1),.98,0).map(s=>['b',s])];
  // (l: how far the ring is drawn in, for the round of the roof)
  const at=([q,v],y,l=0)=>{const w=wide(b,y)-l,f=b.fore(y)+l,a=b.aft(y)-l,i=w-r,h=v*Math.PI/2;return q==='f'?[i*v,y,f]:q==='a'?[i+r*Math.sin(h),y,f+r-r*Math.cos(h)]:q==='s'?[w,y,mix(b.fore(y)+.05,b.aft(y)-.05,v)]:q==='c'?[i+r*Math.cos(h),y,a-r+r*Math.sin(h)]:[i*v,y,a];};
  const inside=c=>c[0]==='s'&&c[1]>t0-1e-6&&c[1]<t1+1e-6,first=cols.findIndex(inside),last=cols.length-1-[...cols].reverse().findIndex(inside);
  const wall=(ys,cs)=>face(ys.map(y=>cs.map(c=>z(at(c,y)))),...paint,cs[0][0]==='b'||cs.at(-1)[0]==='b'&&cs[0][0]!=='f'?B:cs[0][0]==='f'?F:O);
  const parts=[[cols.filter(c=>c[0]==='f'),F],[cols.filter(c=>c[0]==='a'),[.7,0,-.7]],[cols.filter(c=>c[0]==='c'),[.7,0,.7]],[cols.filter(c=>c[0]==='b'),B]],foot=K(pick(3,2,1,1),FLOOR,y0),mid=K(pick(6,4,2,1),y0,y1),head=K(pick(3,2,1,1),y1,b.top-r),all=[...foot,...mid.slice(1),...head.slice(1)],side=cols.filter(c=>c[0]==='s');
  twin(()=>{
   for(const [cs,n] of parts)face(all.map(y=>cs.map(c=>z(at(c,y)))),...paint,n);
   for(const [ys,cs] of open?[[foot,side],[head,side],[mid,cols.slice(cols.findIndex(c=>c[0]==='s'),first+1)],[mid,cols.slice(last).filter(c=>c[0]==='s')]]:[[all,side]])face(ys.map(y=>cs.map(c=>z(at(c,y)))),...paint,O);
   // the round of the roof, the roof itself
   face(K(pick(6,4,2,1),0,1).map(t=>cols.map(c=>z(at(c,b.top-r+r*Math.sin(t*Math.PI/2),r*(1-Math.cos(t*Math.PI/2)))))),...paint,U);
   face([1,.72,.40,.02].map(s=>cols.map(c=>{const p=at(c,b.top,r);return z([p[0]*s,p[1]+.022*(1-s*s),p[2]]);})),...paint,U);
   if(open&&hi){const edge=[...K(8,t0,t1).map(t=>[t,y0]),...K(4,y0,y1).slice(1).map(y=>[t1,y]),...K(8,t1,t0).slice(1).map(t=>[t,y1]),...K(4,y1,y0).slice(1).map(y=>[t0,y])];
    for(const [a,c,n] of [[0,9,U],[8,13,[0,0,-1]],[12,21,[0,-1,0]],[20,25,[0,0,1]]])face([0,-.060].map(l=>edge.slice(a,c).map(([t,y])=>z(flank(b,t,y,l)))),...lining,n);}
  });};
 // A disc and a ring on a flank: centre [distance from the middle, height], radii, lift.
 const ring=(face,on,[u,v],r0,r1,l,c,m,n,O)=>face([r0,r1].map(r=>Array.from({length:n+1},(_,i)=>on(u+r*Math.sin(i/n*TAU),v+r*Math.cos(i/n*TAU),l))),c,m,O);
 // stripes on the bright sheet between the wheels: [height, half width, colour]
 const band=({hi,twin},{K,pick,hull,O},ribbon,L)=>{if(hi)twin(()=>{for(const [y,w,c] of L)ribbon((u,v,l)=>hull(u,v,l-.012),K(pick(8,5,3,1),1.470,2.770).map(d=>[d,y,w]),c,enamel,O,.0135);});};
 // ---- the shop ----
 const shop=(ctx,k)=>{
  const {g,close,hi,twin}=ctx,{face,z,K,pick,form,cup,rod,hull,U,D,O,N,B,F,chrome}=k,{crate,apron,ribbon,deck}=yard08(kit,ctx,k),b=SHOP,[t0,t1,y0,y1]=b.hole,pale=[[.62,.63,.62],C(.40,.05,.89)];
  deck(1.082,ink,satin);shell(ctx,k,b,red,[red[0].map(v=>v*.6),red[1]],true);twin(()=>apron(1.690,2.640,...red));
  // the ridge on the roof, stepped, a cap on it
  form(0,[[2.720,.30,2.02,2.060],[2.760,.36,2.02,2.092],[2.900,.38,2.02,2.100],[2.930,.38,2.02,2.140],[3.180,.38,2.02,2.140],[3.210,.38,2.02,2.100],[3.350,.36,2.02,2.092],[3.390,.30,2.02,2.060]],...red,{e:6,seg:22});
  if(hi)twin(()=>crate([.02,.150,2.13,2.160,2.960,3.150],...red,.008));
  // the shop itself: a wall down its middle, three shelves on each side, what is on them
  const din=1.640,dout=3.960,wall=.250;
  twin(()=>{face([1.10,1.96].map(y=>K(4,din,dout).map(d=>z([wall,y,d]))),...pale,O);for(const [d,n] of [[din,B],[dout,F]])face([1.10,1.96].map(y=>[wall,.690].map(x=>z([x,y,d]))),...pale,n);
   face([wall,.690].map(x=>[din,dout].map(d=>z([x,1.955,d]))),...pale,D);
   for(const y of [1.195,1.430,1.665])crate([wall,.655,y-.020,y,din,dout],...(y<1.2?chrome:pale),.004);
   if(hi)for(const y of [1.430,1.665])rod([[.655,y+.030,din],[.655,y+.030,dout]],.0070,...chrome,pick(6,5,4,4));
   // tins, bottles and boxes in rows
   const tones=[[.74,.05,.03],[.86,.60,.04],[.06,.30,.60],[.10,.46,.16],[.86,.86,.82],[.80,.28,.03]],n=pick(16,11,6,0);
   if(hi)for(let s=0;s<3;s++)for(let j=0;j<n;j++){const d=mix(din+.080,dout-.080,(j+.5)/n),y=[1.195,1.430,1.665][s],w=(dout-din)/n,c=tones[(Math.floor(j*6/n)+s*2)%6];
    if(s===1)crate([.44,.600,y,y+.150+.018*(j%2),d-w*.40,d+w*.40],c,enamel,.006);
    else {const r=Math.min(.052,w*.42);cup([.560,y,d],'y',s?[[r,0],[r,.120],[r*.42,.165],[r*.42,.200],[.0005,.202]]:[[r*.9,0],[r,.012],[r,.145],[r*.86,.158],[.0005,.156]],c,gloss,pick(14,10,6,4));if(close&&!s)cup([.560,y,d],'y',[[r+.001,.050],[r+.002,.052],[r+.002,.098],[r+.001,.100]],tones[4],enamel,14);}}
   // a lamp under the roof
   if(hi)rod([[.600,1.925,din+.10],[.600,1.925,dout-.10]],.018,[.96,.92,.78],k.LENS,8);});
  band(ctx,k,ribbon,[[.700,.024,[.80,.80,.78]],[.655,.013,[.04,.09,.36]],[.612,.018,[.80,.80,.78]]]);
  if(close)for(const s of [-1,1])letters(g,(u,v,l)=>{const p=hull(2.165-s*u,1.000+v,.0165+l);return [s*p[0],p[1],p[2]];},'OPEN LATE',0,0,.520,.062,[.90,.88,.82],enamel,{lift:.003,pen:.24,gap:1.35});
  const from=g.n;
  // ==== the leaf in each side: a tray with a raised rim, its board black with a torn edge ====
  const at=(t,y,l=0)=>z(flank(b,t,y,l)),e=.004,a0=t0+e,a1=t1-e,v0=y0+.006,v1=y1-.006,ts=K(pick(14,9,4,1),a0,a1),MID=(b.fore(1.56)+b.aft(1.56))/2,LEN=b.aft(1.56)-b.fore(1.56)-.10,on=(u,v,l=0)=>at(.5+u/LEN,v,l);
  twin(()=>{const R=[[0,-.030],[0,.010],[.010,.016],[.034,.016],[.044,.004],[.050,.002]],lp=(o,l)=>{const q=o/LEN;return [...ts.map(t=>[mix(a0+q,a1-q,(t-a0)/(a1-a0)),v0+o]),...K(4,v0+o,v1-o).slice(1).map(y=>[a1-q,y]),...[...ts].reverse().slice(1).map(t=>[mix(a0+q,a1-q,(t-a0)/(a1-a0)),v1-o]),...K(4,v1-o,v0+o).slice(1).map(y=>[a0+q,y])].map(([t,y])=>at(t,y,l));};
   if(hi)face(R.map(([o,l])=>lp(o,l)),...red,O);
   const q=hi?.049/LEN:0,w=hi?.049:0,vs=K(pick(5,3,2,1),v0+w,v1-w);face(vs.map(y=>K(pick(14,9,4,1),a0+q,a1-q).map(t=>at(t,y,.002))),...red,O);
   if(hi){face([v0,v1].map(y=>ts.map(t=>at(t,y,-.030))),...pale,N);for(const y of [1.36,1.56,1.76])rod(K(8,a0+.03,a1-.03).map(t=>flank(b,t,y,-.034)),.012,...pale,6);for(const t of [.30,.70])rod([[...flank(b,t,1.905,.004)],[...flank(b,t,1.922,.010)]],.014,...chrome,8);}
   // the board: its ends and edges are ragged
   if(hi){const n=pick(44,30,14,2),jag=i=>.010*Math.sin(i*2.3)+.008*Math.sin(i*5.1+1),X=i=>mix(-.955,.955,i/n),tuck=i=>.026*Math.exp(-(((Math.abs(X(i))-.72)/.10)**2));
    face([0,.5,1].map(t=>Array.from({length:n+1},(_,i)=>on(X(i)+(i%n?0:.02*Math.sin(t*9)),mix(1.312+jag(i)+tuck(i),1.838+jag(i+7)-tuck(i),t),.006))),ink,gloss,O);
    // a line under the words
    ribbon((u,v,l)=>on(u,v,l),K(12,-.90,.90).map(u=>[u,1.350+.004*Math.sin(u*30),.0035]),[.80,.28,.03],enamel,O,.009);}
   if(hi)rod([flank(b,.46,1.232,.004),flank(b,.465,1.232,.030),flank(b,.535,1.232,.030),flank(b,.54,1.232,.004)],.0085,...chrome,pick(8,6,4,4));});
  if(hi)for(const s of [-1,1]){
   // (u runs from left to right for whoever stands on that side)
   const p=(u,v,l=0)=>{const q=on(-s*u,v,l);return [s*q[0],q[1],q[2]];},n=[s,0,0],blob=(L,c,l)=>face([0,1].map(q=>L.map(([u,lo,hi2])=>p(u,q?hi2:lo,l))),c,gloss,n);
   if(close){letters(g,(u,v,l)=>p(u,v,l),'SNAX',.285,1.625,1.020,.200,[.90,.90,.87],enamel,{lift:.009,pen:.27,gap:1.25});letters(g,(u,v,l)=>p(u,v,l),'HOT PIES AND COLD POP',.285,1.440,1.020,.066,[.84,.30,.05],enamel,{lift:.009,pen:.22,gap:1.35});}
   // the picture at the left: a pale moon, an orange van in front of it
   const m=pick(28,20,12,4);face([0,1].map(q=>Array.from({length:m+1},(_,i)=>{const a=mix(-2.5,1.1,i/m),w=.052*Math.sin(Math.PI*i/m),r=.205+(q?w:-w*.2);return p(-.610+r*Math.sin(a)*1.05,1.590+r*Math.cos(a),.009);})),[.78,.80,.78],enamel,n);
   blob([[-.840,1.475,1.530],[-.820,1.468,1.545],[-.740,1.468,1.555],[-.700,1.468,1.640],[-.480,1.468,1.650],[-.440,1.468,1.640],[-.425,1.475,1.560],[-.420,1.480,1.540]],[.84,.27,.04],.011);
   blob([[-.722,1.560,1.566],[-.690,1.560,1.622],[-.620,1.560,1.626]],ink,.013);blob([[-.600,1.560,1.628],[-.470,1.560,1.628]],ink,.013);blob([[-.830,1.515,1.526],[-.424,1.515,1.526]],[.90,.88,.82],.013);
   for(const u of [-.755,-.505]){ring(face,p,[u,1.468],.0005,.040,.014,ink,gloss,pick(18,12,8,4),n);ring(face,p,[u,1.468],.0005,.020,.016,[.70,.71,.72],enamel,pick(14,10,6,4),n);}}
  ctx.frame=[from,g.n];
 };
 // ---- the hoarding ----
 const board=(ctx,k)=>{
  const {g,close,hi,twin}=ctx,{face,z,K,pick,form,cup,rod,hull,P,U,D,O,N,B,F,chrome,coal,LENS}=k,{crate,apron,ribbon,deck}=yard08(kit,ctx,k),b=SIGN,[t0,t1,y0,y1]=b.hole;
  deck(1.082,ink,satin);twin(()=>apron(1.690,2.640,...white));
  // the blister on the cab's roof, in its paint
  form(0,[[1.130,.70,1.60,1.640],[1.200,.96,1.60,1.690],[1.330,1.08,1.60,1.725],[1.440,1.08,1.60,1.725],[1.480,1.00,1.60,1.700]],...P,{e:4,seg:26});
  // what lights it: a frame along the middle with tubes on both sides, two round cells and a box of switches at its foot
  twin(()=>{crate([.020,.075,1.09,1.990,1.680,1.740],...chrome,.006);crate([.020,.075,1.09,1.990,3.660,3.720],...chrome,.006);face([1.150,1.960].map(y=>K(6,1.740,3.660).map(d=>z([.040,y,d]))),[.76,.77,.76],satin,O);
   for(let j=0;j<pick(6,6,3,1);j++){const y=1.240+j*pick(.130,.130,.26,.3);rod([[.105,y,1.790],[.105,y,3.610]],.026,[.98,.95,.84],LENS,pick(14,10,6,4));if(hi)for(const d of [1.775,3.625])cup([.105,y,d],'z',[[.0005,-.030],[.036,-.028],[.036,.028],[.0005,.030]],...chrome,pick(14,9,6,4));}
   for(const d of [2.080,2.560]){cup([.420,1.084,d],'y',[[.190,0],[.200,.012],[.200,.120],[.186,.134],[.120,.136],[.116,.150],[.0005,.152]],...chrome,pick(34,22,12,6));if(hi)cup([.420,1.084,d],'y',[[.202,.036],[.204,.038],[.204,.096],[.202,.098]],[.10,.30,.14],gloss,pick(34,22,12,6));}
   crate([.250,.620,1.08,1.300,3.050,3.480],...red);if(hi){for(const d of [3.12,3.22,3.32,3.42])cup([.440,1.300,d],'y',[[.022,0],[.022,.012],[.010,.016],[.010,.046],[.0005,.050]],...chrome,pick(12,8,5,4));
    rod([[.420,1.236,2.080],[.440,1.300,2.300],[.420,1.236,2.560],[.440,1.280,2.820],[.440,1.220,3.050]],.012,[.60,.03,.02],gloss,pick(8,6,4,4));rod([[.300,1.180,3.050],[.200,1.150,2.90],[.110,1.150,2.80]],.012,ink,gloss,pick(8,6,4,4));}
   crate([.700,.770,1.07,1.130,1.560,4.060],coal,satin,.006);});
  band(ctx,k,ribbon,[[.716,.022,[.025,.045,.16]],[.668,.018,[.84,.84,.82]],[.618,.022,[.62,.020,.020]]]);
  if(close)for(const s of [-1,1])letters(g,(u,v,l)=>{const p=hull(2.165-s*u,1.000+v,.0165+l);return [s*p[0],p[1],p[2]];},'ROLLING SIGN',0,0,.620,.056,ink,enamel,{lift:.003,pen:.24,gap:1.35});
  const from=g.n;
  // ==== the box tips up at its tail ====
  shell(ctx,k,b,white,white,false);
  const LEN=b.aft(1.74)-b.fore(1.74)-.10,at=(t,y,l=0)=>z(flank(b,t,y,l)),on=(u,v,l=0)=>at(.5+u/LEN,v,l),H=[-LEN*(.5-t0),LEN*(t1-.5)];
  // (its lining)
  if(hi)twin(()=>{face([FLOOR+.004,b.top-.05].map(y=>K(8,.004,.996).map(t=>at(t,y,-.030))),[.70,.71,.70],satin,N);face([.0,1].map(x=>[1.545,4.040].map(d=>z([x*.660,b.top-.050,d]))),[.70,.71,.70],satin,D);
   face([FLOOR+.004,b.top-.05].map(y=>[0,1].map(x=>z([x*(wide(b,y)-.03),y,1.532]))),[.70,.71,.70],satin,B);face([FLOOR+.004,b.top-.05].map(y=>[0,1].map(x=>z([x*(wide(b,y)-.03),y,b.aft(y)-.032]))),[.70,.71,.70],satin,F);
   face([0,-.030].map(l=>K(8,.004,.996).map(t=>at(t,FLOOR+.001,l))),...white,D);});
  twin(()=>{const xs=K(pick(14,9,4,1),...H),field=(v0,v1,c,l)=>face(K(pick(4,3,1,1),v0,v1).map(v=>xs.map(u=>on(u,v,l))),c,gloss,O);
   field(y0,y1,ink,.004);if(hi)field(1.415,2.072,[.60,.022,.020],.0065);
   // a rim round the picture
   if(hi){const e=[[H[0],y0],[H[1],y0],[H[1],y1],[H[0],y1],[H[0],y0]];for(let j=0;j<4;j++)rod([0,.5,1].map(t=>{const [u,v]=[0,1].map(q=>mix(e[j][q],e[j+1][q],t));return flank(b,.5+u/LEN,v,.003);}),.0110,...white,pick(8,6,4,4));}
   // two rows of checks on either side of the middle
   if(hi){const n=pick(22,16,8,2);for(const [a,c] of [[H[0]+.01,-.400],[.400,H[1]-.01]])for(const q of [0,1]){face([1.742+q*.028,1.770+q*.028].map(v=>[a,c].map(u=>on(u,v,.009))),[.86,.86,.83],enamel,O);if(close)for(let j=q;j<n;j+=2){const w=(c-a)/n;face([1.742+q*.028,1.770+q*.028].map(v=>[a+j*w,a+(j+1)*w].map(u=>on(u,v,.0105))),ink,enamel,O);}}}
   // the roundel
   if(hi){const m=pick(56,36,18,6);ring(face,on,[0,1.745],.0005,.395,.0110,ink,gloss,m,O);ring(face,on,[0,1.745],.372,.386,.0130,[.88,.88,.85],enamel,m,O);ring(face,on,[0,1.745],.262,.270,.0130,[.88,.88,.85],enamel,m,O);
    // a ribbon across it, swallow-tailed
    ribbon(on,K(16,-.470,.470).map(u=>[u,1.690+.030*Math.cos(u*3.2),.086]),[.88,.88,.85],enamel,O,.0145);ribbon(on,K(16,-.456,.456).map(u=>[u,1.690+.030*Math.cos(u*3.2),.074]),[.62,.022,.020],enamel,O,.0160);}});
  if(close)for(const s of [-1,1]){const p=(u,v,l=0)=>{const q=on(-s*u,v,l);return [s*q[0],q[1],q[2]];},pale=[.90,.90,.87],say=(t,u,v,w,h,l=.009,pen=.24,c=pale,dv=()=>0)=>letters(g,(a,y,q)=>p(a,y+dv(a),q),t,u,v,w,h,c,enamel,{lift:l,pen,gap:1.3});
   say('FORTY YEARS AND STILL ROLLING',0,2.165,1.900,.078);say('1968',-.900,1.312,.300,.088);say('2008',.900,1.312,.300,.088);
   say('40',0,1.905,.300,.190,.0140,.27);say('BIG SIGNS',0,1.690,.760,.092,.0175,.25,pale,a=>.030*Math.cos(a*3.2));say('EST',0,1.535,.200,.056,.0140);
   ribbon((u,v,l)=>p(u,v,l),K(6,-.140,.140).map(u=>[u,1.440+u*u*.5,.012]),[.86,.60,.04],enamel,[s,0,0],.0140);}
  // the tail of the box: a plain door with a bar and a lamp at each side
  if(hi){const tail=(x,y,l)=>[x,y,b.aft(y)+l];rod([[-.560,1.180],[.560,1.180],[.560,2.200],[-.560,2.200],[-.560,1.180]].flatMap(([x,y],i,L)=>i<4?[0,.5].map(t=>tail(mix(x,L[i+1][0],t),mix(y,L[i+1][1],t),.002)):[tail(x,y,.002)]),.0060,[.40,.40,.39],satin,pick(6,5,4,4));
   rod([tail(.300,1.300,.004),tail(.300,1.310,.030),tail(.300,2.060,.030),tail(.300,2.070,.004)],.012,...chrome,pick(8,6,4,4));}
  ctx.frame=[from,g.n];
 };
 const cab=(load,plate)=>ctx=>{features11o(kit,{load,plate,tones:{seat:[.030,.031,.034],floor:[.018,.019,.021]}}).ambulance(ctx);const {G,hi,frame}=ctx;
  // (a red line round each tyre; what moves stays the part named before it)
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.040,.0010],[R-.042,.0060],[R-.062,.0060],[R-.064,.0010]],[.72,.016,.020],enamel);}ctx.frame=frame;};
 return {vendtruck:cab(shop,'SNAX 70'),signtruck:cab(board,'SIGN 70')};
}

export function openers08d(){
 return {
 // Each side of the shop swings out and up about its upper edge.
 vendtruck({g,G,frame:[a,b]}){const [x,y]=flank(SHOP,.5,SHOP.hole[3]);for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=Math.sign(g.v[o])*x;g.v[o+14]=y;g.v[o+15]=G.z0+2.80;g.v[o+16]=9.5;}},
 // The box tips up at its tail.
 signtruck({g,G,frame:[a,b]}){for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=TIP[0];g.v[o+15]=G.z0+TIP[1];g.v[o+16]=7.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES08D,wheels:WHEELS08D,features:features08d,openers:openers08d};
