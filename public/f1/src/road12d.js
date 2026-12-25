// The cab-over tipper of the 2012 Red Line Club releases, a casting of 1970 come back: a cab glazed right round its front,
// ribbed skirts between the wheels, and a long yellow body with a roof of its own over the cab, that tips about its tail.
// Every panel is its own (road21forms.js). From photographs of the casting; no scans, third-party meshes or badges. (The
// casting copies no real lorry: its size and figures are estimates.)
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=3';
import {range,undress,facing} from './road21forms.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const along=l=>v=>{if(v<=l[0][0])return l[0][1];for(let i=1;i<l.length;i++)if(v<=l[i][0])return mix(l[i-1][1],l[i][1],(v-l[i-1][0])/(l[i][0]-l[i-1][0]));return l.at(-1)[1];};

// Distances run back from the nose. Axles; the tail; the back of the cab and of its glass; the pin of the body [height, distance].
const AXLE=1.195,REAR=4.745,END=6.360,CAB=1.660,POST=1.225,BELT=1.225,HEAD=2.110,ROOF=2.245,PIN=[1.225,6.200];
// The cab in plan at each height: its front, half its width, the radius of its corners.
const FRONT=along([[.40,.150],[.86,.120],[.98,.030],[1.06,0],[1.13,.012],[1.185,.060],[BELT,.130],[HEAD,.905],[ROOF,1.02]]);
const WIDE=along([[.40,.985],[1.06,1.030],[BELT,1.020],[HEAD,.915],[ROOF,.90]]),TURN=along([[.40,.24],[BELT,.24],[HEAD,.17]]);
// The tipping body: its foot and its rim, at the front, the side and the back.
const FOOT=1.255,RIM=2.270,LIP=2.385,SIDE=y=>mix(.925,1.000,unit((y-FOOT)/(RIM-FOOT))),HEADB=y=>mix(1.930,1.755,unit((y-FOOT)/(RIM-FOOT))),TAILB=y=>mix(6.390,6.640,unit((y-FOOT)/(RIM-FOOT)));

export const SHAPES12D={
 dumper:{
  // (the skin of the shared body is dropped again in features12d: every panel of this one is its own)
  front:AXLE,length:END,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.22,
  shoulder:[.050,.045],sill:.520,flare:[0,.5,.6],sidewall:[.004,.004],
  arches:[[.05,.2,0,1],[.05,.2,0,1]],
  body:[[0,1.200,1.190,.800],[1.40,1.230,1.220,.900],[2.80,1.230,1.220,.900],[END,1.200,1.190,.900]],
  nose:[[.52,.01],[.80,0],[1.20,.004]],tail:[[.52,.01],[.75,0],[1.20,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[.400,.80],top:[.950,.74,2.020],bow:0,bare:true},a:.400,b:.960,c:1.560,d:1.640,base:.900,roof:.800,door:1.20,quarter:1.52,frit:.8},
  seat:1.36,trimming:['#1b1d20','#25272b'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,.520),floor:()=>.520,
 },
};
export const WHEELS12D={
 // five bright wedges, broad at the lip, over a dark well
 dumper:{count:5,width:.0440,lip:.030,twist:0,caliper:'#1c1d20',dish:.012,polished:true,hub:true,taper:[.45,.80,1.45,2.30],cap:'#d9dcdf'},
};

// (swap: another frame colour, another plate and another load on the same lorry; the load is built with the tools handed to it)
export function features12d(kit,swap={}){
 const {C,GLASS,LIGHT,LENS,METAL,glass,enamel,tint,grid}=kit;
 const {shop,letters,spin,turned}=clubTools(kit),{hoop}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.55,.03,.05),plated=C(.13,.92,.50),mould=C(.30,.03,.55),deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026];
 const clear=[.82,.84,.86],scarlet=[.72,.020,.016],amber=[.95,.30,.02],bright=[[.78,.78,.79],plated],Y=[[.86,.50,.012],mould],R=[swap.frame||[.80,.150,.010],mould],shade=[[.66,.36,.008],mould];
 return {
 dumper(ctx){
  const {g,G,hero,close,hi,far,paint,PAINT,dz,twin}=ctx,{rod,box,drum}=shop(ctx),P=[paint,PAINT],face=facing(g,grid);
  undress(g);
  const F=[0,0,-1],O=[1,0,0],I=[-1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0],z=p=>[p[0],p[1],dz(p[2])],pick=(a,b,c,d)=>hero?a:close?b:hi?c:d,shut=tint(paint,.14);
  const form=(x,rows,c,m,{e=4,seg=16,sub=hero?2:1}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?10:6,sub,c,m});
  const K=(n,a,b)=>range(n,t=>mix(a,b,t));
  const crate=([x0,x1,y0,y1,d0,d1],c,m,r=.014)=>{const cx=(x0+x1)/2,w=x1-x0;if(!hi)return g.box(cx,(y0+y1)/2,dz((d0+d1)/2),w,y1-y0,d1-d0,c,m);form(cx,[[d0,w-r*2,y0+r,y1-r],[d0+r,w,y0,y1],[d1-r,w,y0,y1],[d1,w-r*2,y0+r,y1-r]],c,m,{e:12,seg:16,sub:1});};
  const RW=.500,CY=G.rF-.02,cut=(d,a)=>Math.abs(d-a)<RW?CY+Math.sqrt(RW*RW-(d-a)**2):0,round=(a,n)=>range(n,t=>a-(RW-.0004)*Math.cos(Math.PI*t)),nA=pick(24,14,8,4);
  // a black lip round a wheel opening, and the dark behind it
  const well=(a,x,from=.03,to=.97)=>{const arc=(r,l)=>range(nA,t=>{const s=Math.PI*mix(from,to,t);return z([x(a-r*Math.cos(s))+l,CY+r*Math.sin(s),a-r*Math.cos(s)]);});
   face([arc(RW+.005,.001),arc(RW+.002,.013),arc(RW-.022,.013),arc(RW-.026,-.004)],ink,gloss,O);face([arc(RW-.004,-.002),arc(RW-.004,-.002).map(([x,y,q])=>[.62,y,q])],ink,satin,D);
   if(hi)face([0,1].map(t=>range(nA,k=>{const s=Math.PI*k;return z([.62,CY-.06+(Math.sin(s)*RW+.06)*t,a-Math.cos(s)*RW]);})),ink,satin,O);};

  // ==== the cab: at(y, s): s runs from the middle of the front (0) to the corner (.6), round it (1) and back along the side ====
  const at=(y,s,l=0)=>{const W=WIDE(y),r=TURN(y),f=FRONT(y),x0=W-r,d0=f+.070*(x0/W)**2;if(s<=.6){const x=x0*s/.6;return [x*(1+l*.3),y,f+.070*(x/W)**2-l];}
   if(s<=1){const a=(s-.6)/.4*Math.PI/2;return [x0+(r+l)*Math.sin(a),y,d0+r-(r+l)*Math.cos(a)];}return [W+l,y,d0+r+s-1];};
  const reach=(y,d)=>{const e=at(y,1)[2];return 1+Math.max(0,d-e);},bend=pick(8,5,3,1),S0=[...K(pick(8,5,3,1),0,.6),...K(bend,.6,1).slice(1)];
  twin(()=>{
   // the painted front below the glass, a lip that stands proud; then the side down to the wheel
   const V=hi?[BELT,1.205,1.185,1.160,1.130,1.095,1.060,1.020,.980,.920,.860].filter((_,i)=>close||i%2===0):[BELT,1.06,.86];
   face(V.map(y=>[...S0.map(s=>at(y,s)),...K(pick(4,3,2,1),0,1).slice(1).map(t=>{const e=at(y,1);return [WIDE(y),y,mix(e[2],AXLE-RW-.012,t)];})].map(z)),...P,[1,.4,-1]);
   const side=(d,y,l=0)=>[WIDE(y)+l,y,d],hem=d=>Math.max(.520,cut(d,AXLE));
   {const ds=[AXLE-RW-.012,...round(AXLE,nA)];face(K(pick(6,4,2,1),0,1).map(t=>ds.map(d=>z(side(d,mix(BELT,Math.max(d<AXLE-RW+.002?.86:0,hem(d)),t))))),...P,O);}
   face(K(pick(6,4,2,1),0,1).map(t=>[AXLE+RW,CAB-.02,CAB].map(d=>z(side(d,mix(BELT,.520,t))))),...P,O);
   well(AXLE,d=>WIDE(.80));
   // the broad post behind the glass and the roof over it
   const r=.135,band=(d,k,l=0)=>{const w=WIDE(HEAD);if(k<=.5)return [(w-r)*k/.5,ROOF+l+.012*(1-(k/.5)**2),d];const a=(k-.5)/.5*Math.PI/2;return [w-r+(r+l)*Math.sin(a),HEAD+(ROOF-HEAD+l)*Math.cos(a),d];};
   const ks=K(pick(16,10,6,3),0,1),lead=k=>{const p=band(0,k),w=WIDE(HEAD),t=TURN(HEAD),x0=w-t;return .915+.070*(Math.min(p[0],x0)/w)**2+(p[0]>x0?t-Math.sqrt(Math.max(0,t*t-(p[0]-x0)**2)):0);};
   face([0,.06,.5,1].map(t=>ks.map(k=>{const p=band(mix(lead(k),POST,t),k);return z([p[0],p[1]-(t===0?.030:0),p[2]]);})),...P,U);face([POST,1.45,CAB].map(d=>ks.map(k=>z(band(d,k)))),...P,[.6,1,0]);
   face([HEAD,1.90,1.65,1.42,BELT].map(y=>[POST,1.45,CAB].map(d=>z(side(d,y)))),...P,O);
   // the back wall
   face([...K(6,.520,HEAD).map(y=>[WIDE(y),y]),...ks.slice().reverse().map(k=>band(0,k))].map(([x,y])=>[1,.55,0].map(t=>z([x*t,y,CAB]))),...P,B);
   if(hi){face([1.42,1.90].map(y=>K(8,0,.52).map(x=>z([x,y,CAB+.004]))),glass,GLASS,B);face([1.42,1.90].map(y=>K(8,0,.52).map(x=>z([x,y,CAB-.020]))),glass,GLASS,F);}else face([1.42,1.90].map(y=>[0,.52].map(x=>z([x,y,CAB+.004]))),glass,GLASS,B);
   // ---- the glass, from the middle of the front round to the post, in one bent sheet ----
   const VY=K(pick(8,6,4,2),BELT+.012,HEAD-.012),ring=(y,l=0)=>[...S0.map(s=>at(y,s,l)),...K(pick(5,4,2,1),0,1).slice(1).map(t=>[WIDE(y)+l,y,mix(at(y,1)[2],POST+.004,t)])];
   face(VY.map(y=>ring(y,-.004).map(z)),glass,GLASS,[1,.5,-1]);
   if(!far){// a bright frame at its foot, head and post; a slim pillar in the corner
    for(const [y,o] of [[BELT+.012,.013],[HEAD-.012,-.013]])face([[0,.001],[o*.4,.012],[o*1.6,.012],[o*2,-.004]].map(([v,l])=>ring(y+v,l).map(z)),...bright,[1,.5,-1]);
    face([[.013,.001],[.008,.012],[-.012,.012],[-.018,-.004]].map(([o,l])=>VY.map(y=>z([WIDE(y)+l,y,POST+o]))),...bright,O);
    if(hi)face([-.030,-.022,.022,.030].map((o,i)=>VY.map(y=>z(at(y,.80+o,i===0||i===3?-.002:.012)))),...P,[1,.5,-1]);}
   // ---- door line, handle ----
   if(close){const seam=(pts,w=.0055)=>face([-w,w].map(o=>pts.map(([d,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return z(side(d-(b[1]-a[1])/s*o,y+(b[0]-a[0])/s*o,.003));})),deep,satin,O);
    seam([[1.475,2.08],[1.475,1.7],[1.475,1.225],[1.475,1.0],[1.475,.84],[1.400,.800],[1.33,.92]]);}
   if(hi){form(WIDE(1.13)+.010,[[1.290,.014,1.120,1.140],[1.305,.034,1.112,1.148],[1.420,.034,1.112,1.148],[1.435,.014,1.120,1.140]],...bright,{e:2.4,seg:12});}
   // ---- the plated bumper below: a deep blade with a slot, round lamps in it, a lower edge ----
   {const bar=(y,s,l)=>{const p=at(.86,s,l);return s>1?[p[0],y,p[2]]:[p[0],y,p[2]];},ss=[...S0,1.10,1.22];
    face([[.868,-.03],[.866,.020],[.845,.034],[.660,.040],[.560,.034],[.490,.004],[.480,-.05]].map(([y,l])=>ss.map(s=>z(bar(y,s,l+(y<.7?-.03*(.7-y)/.2:0))))),...bright,[1,0,-1]);
    if(hi){const spot=turned(z([.700,.750,.115]),[.12,0,-1]);spin(g,spot,[[.098,-.02],[.098,.016],[.086,.022],[.080,.008]],pick(28,18,9,6),...bright);spin(g,spot,[[.082,.010],[.048,.028],[.0005,.034]],pick(24,16,8,6),clear,LENS);
     face([.690,.810].map(y=>K(4,.0,.40).map(s=>z(bar(y,s,.046)))),deep,satin,F);if(close)for(const y of [.720,.750,.780])face([-.005,.005].map(o=>K(5,0,.39).map(s=>z(bar(y+o,s,.052)))),...bright,F);
     face([.700,.800].map(y=>K(2,.80,.94).map(s=>z(bar(y,s,.046)))),amber,LENS,[1,0,-1]);}
    else face([.68,.82].map(y=>[.36,.48].map(s=>z(bar(y,s,.044)))),clear,LENS,F);}
  });

  // ==== inside: floor, two seats, a panel, a wheel ====
  twin(()=>{
   face([.30,.75,1.20,CAB-.03].map(d=>[0,.5,.93].map(x=>z([x*Math.min(1,.7+d),.780,d]))),coal,hide,U);face([.780,1.02,BELT].map(y=>[.62,.95,1.3,CAB-.03].map(d=>z([WIDE(y)-.05,y,d]))),coal,hide,I);face([.78,1.22,1.42,1.90,2.17].map(y=>[0,.5,1].map(t=>z([t*(WIDE(y)-.050),y,CAB-.03]))),coal,hide,F);
   face([1.02,1.30,CAB-.03].map(d=>[0,.4,.80].map(x=>z([x,2.170,d]))),coal,hide,D);
   if(!hi)return;
   face([[1.215,.24],[1.245,.36],[1.235,.50],[1.16,.52],[1.00,.44],[.80,.42]].map(([y,d])=>K(4,0,.86).map(x=>z([x,y,d+.10*(x/.86)**2]))),ink,hide,[0,1,1]);if(close)for(const x of [.30,.45,.60])drum([x,1.200,.560],'z',[[.050,-.01],[.050,.008],[.044,.012]],...bright,16);
   form(.420,[[1.050,.46,.90,1.05],[1.080,.54,.88,1.10],[1.460,.54,.88,1.09],[1.490,.48,.90,1.06]],coal,hide,{e:4,seg:16});form(.420,[[1.450,.44,1.02,1.62],[1.475,.52,1.00,1.69],[1.550,.52,1.00,1.70],[1.575,.44,1.02,1.66]],coal,hide,{e:4,seg:16});
   form(.420,[[1.050,.30,.78,.89],[1.460,.30,.78,.89]],ink,satin,{e:5,seg:10});
   if(close)for(const o of [-.12,0,.12])face([[1.103,1.11],[1.096,1.42]].map(([y,d])=>[-.020,.020].map(e=>z([.420+o+e,y+.003,d]))),R[0],hide,U);
  });
  if(hi){const c=[-.420,1.300,.830],v=g.n,o=turned(z(c),[0,.72,.69]);spin(g,(r,h,a)=>o(.205+.014*Math.cos(r*2*Math.PI),.014*Math.sin(r*2*Math.PI),a),range(pick(6,4,4,4),t=>[t,0]),pick(28,14,8,8),ink,gloss);
   for(let k=0;k<3;k++){const a=k*2*Math.PI/3+.5;g.tube([o(.02,-.02,a),o(.20,0,a)],.009,.009,{sides:5,c:bright[0],m:plated,up:[0,1,0]});}for(let i=v;i<g.n;i++){const k=i*17;g.v[k+13]=c[0];g.v[k+14]=c[1];g.v[k+15]=dz(c[2]);g.v[k+16]=3;}g.tube([o(0,-.01,0),z([-.420,1.05,.60])],.020,.020,{sides:7,c:ink,m:gloss,up:[1,0,0]});}

  // ==== between the wheels: painted skirts with four pressed squares, a plated foot; the orange frame above and behind ====
  const X=1.000,LAST=5.190;
  twin(()=>{
   const hem=d=>Math.max(.520,cut(d,REAR)),ds=[CAB+.012,2.2,3.0,3.7,...round(REAR,nA).filter(d=>d<LAST-.002),LAST],top=1.060;
   face([[0,top-.030],[1,0]].map(([t])=>ds.map(d=>z([X,mix(top-.022,hem(d),t),d]))),...P,O);face([[X,top-.022],[X-.008,top-.006],[X-.026,top]].map(([x,y])=>ds.map(d=>z([x,y,d]))),...P,[1,1,0]);face([X-.026,.70].map(x=>[CAB+.012,3,LAST].map(d=>z([x,top,d]))),...P,U);
   if(hi)face([hem(LAST),top].map(y=>[X,.62].map(x=>z([x,y,LAST]))),...P,B);
   well(REAR,()=>X,.03,.90);
   for(let j=0;j<4;j++){const d=2.480+j*.245,w=.086;if(!far){crate([X-.01,X+.030,.600,.980,d-w,d+w],...P);if(close)crate([X+.020,X+.036,.640,.940,d-w+.030,d+w-.030],...P,.006);}}
   if(close)for(const d of [2.170,3.560])face([-.006,.006].map(o=>[.525,1.030].map(y=>z([X+.002,y,d+o]))),deep,satin,O);
   // the plated foot of the base casting, finely ribbed
   face([[.525,.001],[.515,.010],[.440,.004],[.400,-.050]].map(([y,l])=>[CAB+.10,2.6,3.4,REAR-RW-.02].map(d=>z([X-.040+l,y,d]))),...bright,O);
   if(close)for(let j=0;j<pick(26,13,0,0);j++){const d=1.860+j*pick(.090,.180,1,1);crate([X-.040,X-.026,.446,.508,d-.018,d+.018],...bright,.004);}
   // orange: a rail under the body, a block behind the wheels cut to their curve
   face([[.900,1.060],[.912,1.075],[.912,1.205],[.900,1.218],[.40,1.218]].map(([x,y])=>[CAB+.03,3,LAST+.02].map(d=>z([x,y,d]))),...R,[1,.4,0]);
   const lead=y=>mix(LAST+.012,LAST-.005,unit((y-.5)/.6)),XX=1.006,foot=.470;
   const back=[[lead(foot),foot],[lead(1.200),1.200]],q=pick(6,4,2,1),corner=(d,y,r,a0)=>range(q,t=>{const a=a0+t*Math.PI/2;return [d+r*Math.cos(a),y+r*Math.sin(a)];}),O2=[...corner(END-.060,1.160,.060,0).reverse(),...corner(END-.140,foot+.140,.140,-Math.PI/2).reverse()];
   // (its outline from the front top corner back, down the tail, and forward again)
   const L=[[lead(1.22),1.220],[5.6,1.220],[6.0,1.220],...O2,[6.0,foot],[5.6,foot],[lead(foot),foot]],mid=[5.75,.84];
   face([1,.985,.5,0].map((s,i)=>L.concat([L[0]]).map(([d,y])=>z([i===0?XX-.020:XX,mix(mid[1],y,s),mix(mid[0],d,s)]))),...R,O);
   face([XX-.020,.5,0].map(x=>L.map(([d,y])=>z([x,y,d]))),...R,[0,.3,1]);
   if(close)face([-.006,.006].map(o=>[foot+.12,1.10].map(y=>z([XX+.002,y,5.98+o]))),R[0].map(v=>v*.5),mould,O);
   // lamps in the back of the block, a plated bar with a plate between them
   if(!far){crate([.500,.900,.880,1.030,END-.03,END+.018],...bright);for(const [x,c,m] of [[.595,clear,LENS],[.700,amber,LENS],[.812,scarlet,LIGHT]])drum([x,.955,END+.016],'z',[[.050,0],[.028,.016],[.0005,.020]],c,m,pick(20,14,8,6));}else face([.88,1.03].map(y=>[.55,.90].map(x=>z([x,y,END+.015]))),scarlet,LIGHT,B);
   crate([.0,.880,.560,.680,END-.02,END+.060],...bright);
   if(hi){face([.60,1.16].map(y=>[[.10,1],[.62,1]].map(([x])=>z([x*.9,y,END-.002]))),...R,B);rod([[.56,.52,2.0],[.58,.50,3.6]],.055,...bright,pick(14,10,7,5));}
  });
  if(close){box(0,.800,END+.012,.360,.110,.014,[.012,.012,.013],enamel);letters(g,(u,v,l)=>z([u,.800+v,END+.022+l]),swap.plate||'TIP 70',0,0,.290,.064,[.86,.86,.84],enamel,{lift:.002,pen:.20,gap:1.35});}
  // the frame, the axles, the ram that lifts the body
  twin(()=>crate([.36,.46,.560,1.060,.60,6.20],ink,gloss));for(const d of [1.9,3.1,3.9,5.5])crate([-.40,.40,.700,.900,d-.05,d+.05],ink,gloss);
  crate([-.90,.90,.560,.660,.55,1.64],ink,gloss);
  for(const [d,r] of [[AXLE,G.rF],[REAR,G.rR]])rod([[-.80,r,d],[.80,r,d]],.055,kit.grey,METAL,pick(12,8,5,4));if(close)g.lathe([0,G.rR,dz(REAR)],[[.05,-.24],[.18,-.13],[.215,0],[.18,.13],[.05,.24]],{segs:18,c:coal,m:gloss});
  rod([[0,.340,5.290],[0,1.170,5.340]],.085,coal,gloss,pick(18,12,7,5));if(hi)twin(()=>drum([.500,1.225,PIN[1]],'x',[[.060,-.06],[.060,.06],[.0005,.062]],...bright,pick(18,12,7,5)));
  for(const k of [0,1]){const Q=k?G.rR:G.rF;hoop(ctx,k,[[Q-.014,.0010],[Q-.017,.0070],[Q-.042,.0070],[Q-.045,.0010]],[.72,.016,.020],enamel);}

  const mark=g.n;
  if(swap.load){swap.load(ctx,{face,crate,form,rod,drum,z,K,pick,range,letters,bright,plated,mould,gloss,satin,ink,coal,deep,R,PIN,CAB,P});ctx.frame=[ctx.from||mark,g.n];return;}
  // ==== everything from here on tips with the body: ribbed sides and gate, a broad rim, a roof over the cab ====
  const TH=.055,N=14,d0=2.080,pitch=(6.330-d0)/N,ribs=pick(1,1,1,0);
  {// side walls: a rib is a flat raised strip with sloping edges
   const ys=[FOOT+.004,FOOT+.030,1.75,RIM-.035,RIM-.005],lean=(d,y)=>d+(d-4.2)*.030*unit((y-FOOT)/(RIM-FOOT));
   // a rib with crisp edges on a wall at(along, height, out)
   const rib=(at,c,w,n,q)=>{const a=FOOT+.030,b=RIM-.030;for(const s of [-1,1])face([[w+.018,-.001],[w,.036]].map(([o,l])=>[a,1.75,b].map(y=>at(c+s*o,y,l))),...Y,[n[0]+(q?s:0),0,n[2]+(q?0:s)]);face([-1,1].map(s=>[a,1.75,b].map(y=>at(c+s*w,y,.036))),...Y,n);face([[a,-.001],[a,.036]].map(([y,l])=>[-w,w].map(o=>at(c+o,y,l))),...Y,D);};
   twin(()=>{
    face(ys.map(y=>K(pick(4,3,2,1),0,1).map(t=>z([SIDE(y),y,mix(HEADB(y)+.035,TAILB(y)-.035,t)]))),...Y,O);
    if(ribs)for(let j=0;j<N;j++)rib((d,y,l)=>z([SIDE(y)+l,y,lean(d,y)]),d0+pitch*(j+.5),.074,O,false);
    // front and rear walls with rounded edges; ribs on the gate
    for(const [f,s,n] of [[HEADB,-1,F],[TAILB,1,B]]){
     face(ys.map(y=>range(pick(4,3,2,1),t=>{const a=t*Math.PI/2;return z([SIDE(y)-.035+.035*Math.cos(a),y,f(y)-s*.035+s*.035*Math.sin(a)]);})),...Y,[1,0,n[2]]);
     face(ys.map(y=>[0,.5,1].map(t=>z([(SIDE(y)-.035)*t,y,f(y)]))),...Y,n);if(hi&&s>0)for(const c of [.155,.465,.775])rib((x,y,l)=>z([x,y,f(y)+l]),c,.074,n,true);}
    // inside: sides, floor, front and gate, the pressings showing through as shallow hollows
    const iw=y=>SIDE(y)-TH,a=y=>HEADB(y)+TH,b=y=>TAILB(y)-TH,FL=FOOT+.055;
    face([RIM+.09,1.80,FL].map(y=>K(pick(8,5,3,1),0,1).map(t=>z([iw(y),y,mix(a(y),b(y),t)]))),...Y,I);
    if(hi)for(let j=0;j<N;j++){const c=d0+pitch*(j+.5);face([RIM-.02,FL+.03].map(y=>[-.060,.060].map(o=>{const d=c+o;return z([iw(y)-.002,y,d+(d-4.2)*.030*unit((y-FOOT)/(RIM-FOOT))]);})),...shade,I);}
    face(K(pick(6,4,2,1),a(FL),b(FL)).map(d=>[0,.5,1].map(t=>z([iw(FL)*t,FL,d]))),...Y,U);
    face([RIM+.09,FL].map(y=>[0,1].map(t=>z([iw(y)*t,y,a(y)]))),...Y,B);face([RIM+.09,FL].map(y=>[0,1].map(t=>z([iw(y)*t,y,b(y)]))),...Y,F);
    face([FOOT+.004,FOOT-.002].map((y,i)=>[HEADB(FOOT),4,TAILB(FOOT)].map(d=>z([i?0:SIDE(FOOT),FOOT+.004,d]))),...shade,D);
    // the rim: out over the sides and the gate, and forward over the cab as a roof
    const E=.075,x1=SIDE(RIM)+E,d1=TAILB(RIM)+.055,nose=.800,out=(x,y,q=0)=>[x,y,q];
    face([[SIDE(RIM)-.002,RIM-.004],[x1-.010,RIM+.014],[x1,RIM+.030],[x1,LIP-.012],[x1-.012,LIP],[SIDE(RIM)-TH-.004,LIP]].map(([x,y])=>[1.42,1.70,3,5,d1].map(d=>z([x,y,d]))),...Y,[.6,.6,0]);
    face([[TAILB(RIM)-.002,RIM-.004],[d1-.010,RIM+.014],[d1,RIM+.030],[d1,LIP-.012],[d1-.012,LIP],[TAILB(RIM)-TH-.06,LIP]].map(([d,y])=>[0,.5,x1].map(x=>z([x,y,d]))),...Y,[0,.6,.6]);
    // (in plan the roof narrows a little to the front; its corners are cut round)
    const plan=t=>{const s=smooth(t);return mix(x1,.965,s);},fr=[1.42,1.20,1.00,nose+.10,nose+.03,nose].map(d=>{const w=plan((1.42-d)/.5),c=unit((nose+.10-d)/.10);return [d,w-.10*c*c];});
    face(fr.map(([d,w])=>[0,.35,.7,1].map(t=>z([(w-.012)*t,LIP+.020*(1-t*t)*unit((1.75-d)/.3),d]))).concat([]),...Y,U);face([1.80,1.42].map(d=>[0,.35,.7,1].map(t=>z([(x1-.012)*t,LIP+.020*(1-t*t)*unit((1.75-d)/.3),d]))),...Y,U);
    face([[-.012,LIP],[0,LIP-.012],[0,LIP-.075],[-.010,LIP-.082]].map(([o,y])=>[...fr.map(([d,w])=>[w+o,y,d]),[0,y,nose]].map(z)),...Y,[1,0,-.3]);
    face(fr.map(([d,w])=>[0,1].map(t=>z([(w-.010)*t,LIP-.082,d]))).concat([[0,1].map(t=>z([(x1-.010)*t,LIP-.082,1.80]))]),...shade,D);
    if(hi)face([[1.725,LIP+.006],[1.745,LIP-.014],[1.80,LIP-.03]].map(([d,y])=>[0,.94].map(x=>z([x,y,d]))),...shade,[0,1,1]);
    // two runners under the floor
    crate([.50,.60,FOOT-.040,FOOT+.004,2.05,6.30],...R);
   });
   // (the piston of the ram goes down into its cylinder)
   if(hi)rod([[0,.500,5.300],[0,FOOT+.004,5.346]],.055,...bright,pick(16,10,7,5));
  }
  ctx.frame=[mark,g.n];
 },
 };
}

export function openers12d(){
 return {
 // The body tips up about a pin at its tail.
 dumper({g,G,frame:[a,b]}){for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=PIN[0];g.v[o+15]=G.z0+PIN[1];g.v[o+16]=7.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES12D,wheels:WHEELS12D,features:features12d,openers:openers12d};
