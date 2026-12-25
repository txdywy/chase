// The ambulance that a toy maker drew in 1970, one of the 2011 Red Line Club releases: a wedge of glass over a pointed nose,
// a pearl-white cabin on a candy hull, bright flanks between the wheels, a beacon on the roof. The hatch in its tail lifts as
// the casting's does, over a cot. In the form of road11n.js, from photographs of the casting and the drawings on its card; no
// scans, third-party meshes or badges; a heart stands where the casting has a cross.
import {clubTools} from './roadclub.js?v=5';
import {range,undress,facing,rounded,holed} from './road21forms.js?v=1';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const along=l=>d=>{let i=0;while(i<l.length-2&&l[i+1][0]<d)i++;const [a,b]=[l[i],l[i+1]];return mix(a[1],b[1],unit((d-a[0])/(b[0]-a[0])));};

// Distances run back from the nose. Axles, length; the waist, the edge of the roof; the foot of the paint, of the sill; the radii of
// the wheel openings in the bright sheet and in the paint; the seam of the hatch in the roof, its half width; the pin [height, distance].
const A=.960,Z=A+2.320,L=4.240,WAIST=1.050,EAVE=1.590,HEM=.780,SILL=.370,HUB=.375,R0=.455,R1=.495,SEAM=3.400,HALF=.500,PIN=[1.640,3.400];
// ---- the hull: how far back its nose and its tail stand at a height, how long the round of the nose is, its half width ----
const NOSE=along([[.440,.400],[.480,.370],[.620,.265],[.780,.140],[.900,.062],[.985,.012],[1.020,0],[WAIST,.010]]),TAIL=along([[.440,4.080],[.560,4.170],[.780,L-.012],[.900,L],[1.020,L-.006],[WAIST,L-.020]]);
const TURN=y=>mix(.110,.520,smooth((y-.44)/.52)),WIDE=y=>.868-.060*unit((.90-y)/.50)**1.4-.030*unit((y-.94)/.11)**1.6;
const hullX=(d,y)=>WIDE(y)*(1-.018*smooth((d-3.6)/.6));
const nose=(y,a)=>[WIDE(y)*Math.sin(a)**.62,y,NOSE(y)+.030*Math.sin(a)**2+(TURN(y)-.030)*(1-Math.cos(a)**.80)];
const tail=(y,a)=>[hullX(L,y)*Math.cos(a)**.42,y,TAIL(y)-.090+.090*Math.sin(a)**.62];
// Where the paint ends: a level line that climbs over each wheel.
const foot=d=>Math.max(HEM,...[A,Z].map(a=>Math.abs(d-a)<R1?HUB+Math.sqrt(R1*R1-(d-a)**2):0));
// ---- the cabin: its half width at the waist and the lean of its sides; the edges of its panels at a height ----
const BASE=along([[.10,.640],[.40,.705],[.80,.760],[1.40,.792],[3.60,.792],[4.12,.770]]);
const upX=(d,y)=>BASE(d)-.300*(y-WAIST)-.05*unit((y-1.50)/.10)**2*.4;
const k=(y,a,b)=>mix(a,b,(y-1.070)/(EAVE-1.070)),FORE=y=>k(y,.190,.930),POST=y=>k(y,1.405,1.345),SPLIT=y=>k(y,1.660,1.490),AFT=y=>4.105-.480*Math.max(0,(y-1.070)/(EAVE-1.070))**1.12;
const crown=(d,s)=>{const on=smooth((d-1.52)/.28),w=Math.abs(s);return EAVE+.066*(1-w**5)*mix(.86,1,smooth((d-.9)/.6))+on*(.030*Math.exp(-(((w-.80)/.11)**2))-.012*(1-smooth((w-.50)/.2)));};

export const SHAPES11O={
 ambulance:{
  // (the skin of the shared body is dropped again in features11o: every panel of this one is its own)
  front:A,length:L,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.10,
  shoulder:[.030,.025],sill:.520,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.05,.2,0,1],[.05,.2,0,1]],
  body:[[0,1.020,1.010,.600],[.60,1.060,1.050,.840],[3.60,1.060,1.050,.850],[L,1.040,1.030,.820]],
  nose:[[.36,.01],[.60,0],[1.02,.004]],tail:[[.36,.01],[.60,0],[1.03,.004]],sweep:[.010,.010],
  roof:[[.20,1.10],[.95,1.58],[1.50,1.640],[2.6,1.644],[3.55,1.630],[4.08,1.10]],pull:.05,
  cabin:{a:.140,b:.950,c:3.550,d:4.080,base:.700,roof:.560,door:1.380,quarter:2.05,crown:.01,round:.05,blend:.2,frit:.5,low:.80},
  seat:1.330,trimming:['#3e6068','#567c84'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,.360),floor:()=>.360,
 },
};
export const WHEELS11O={
 // a plated dish with five slots in it
 ambulance:{count:5,width:.0620,lip:.030,twist:0,caliper:'#1c1d20',dish:.026,polished:true,bright:true,hub:true,taper:[1.05,1.10,1.30,2.10],cap:'#8a8d92'},
};

// load: what a lorry on the same hull carries in place of the cabin behind the cab (road08c.js); tones: its colours.
export function features11o(kit,{load=null,tones={},plate='HEART 1'}={}){
 const {C,GLASS,LIGHT,LENS,CHROME,METAL,glass,steel,enamel,grille,tint,grid}=kit;
 const {shop,spin,turned}=clubTools(kit),{tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.50,.03,.12),plain=C(.62,.02,.05),plated=C(.13,.92,.50),pearl=C(.24,.05,.89);
 const deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026],aqua=tones.seat||[.070,.190,.215],teal=tones.floor||[.040,.115,.135],sheet=[.70,.76,.76],scarlet=[.70,.016,.014],bright=[[.78,.78,.79],plated],chrome=[steel,CHROME],white=[[.80,.775,.715],pearl],pink=[[.80,.060,.170],enamel];
 return {
 ambulance(ctx){
  const {g,G,hero,close,hi,paint,PAINT,dz,twin}=ctx,{rod,drum}=shop(ctx),face=facing(g,grid),P=[paint,PAINT],shut=tint(paint,.13);
  undress(g);
  const F=[0,0,-1],O=[1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0],N=[-1,0,0],z=p=>[p[0],p[1],dz(p[2])],pick=(a,b,c,d)=>hero?a:close?b:hi?c:d;
  const K=(n,a,b)=>range(n,t=>mix(a,b,t)),R=pick(6,4,2,1);
  const form=(x,rows,c,m,{e=4,seg=16,near=10}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?near:hi?6:5,sub:1,c,m});
  const cup=(p,ax,rows,c,m,n=pick(26,16,9,6))=>drum(p,ax,rows,c,m,n);
  const fill=(l,s=.07)=>l.flatMap((p,i)=>{if(!i)return [p];const a=l[i-1],n=Math.max(1,Math.ceil(Math.hypot(...p.map((v,j)=>v-a[j]))/(close?s:s*4)));return range(n,t=>p.map((v,j)=>mix(a[j],v,t))).slice(1);});
  const hull=(d,y,l=0)=>z([hullX(d,y)+l,y,d]),up=(d,y,l=0)=>z([upX(d,y)+l,y+l*.3,d]);
  // A point of the hull l off its nose or tail.
  const fore=(y,a,l=0)=>{const p=nose(y,a);return z([p[0]+l*Math.sin(a),y,p[2]-l*Math.cos(a)]);},rear=(y,a,l=0)=>{const p=tail(y,a);return z([p[0]+l*Math.cos(a),y,p[2]+l*Math.sin(a)]);};
  const Q=Math.PI/2,na=pick(14,9,5,3),as=K(na,0,1).map(t=>Q*t**1.35);
  const START=y=>NOSE(y)+TURN(y),STOP=y=>TAIL(y)-.090;

  // ==== the frame, the axles, floor ====
  for(const [r,d] of [[G.rF,A],[G.rR,Z]]){rod([[-.70,r,d],[.70,r,d]],.040,coal,gloss,pick(12,8,5,4));if(hi)form(0,[[d-.16,.30,r-.06,r+.10],[d-.12,.40,r-.10,r+.12],[d+.12,.40,r-.10,r+.12],[d+.16,.30,r-.06,r+.10]],coal,gloss,{e:4});}
  face([[.46,.46],[.62,.40],[3.90,.40],[4.08,.47]].map(([d,y])=>[-1,0,1].map(s=>z([s*.560,y,d]))),ink,satin,D);
  // (its upper side is dark and takes no paint, like the floor of every closed car here)
  if(hi)face(K(pick(16,14,6,1),.50,4.04).map(d=>K(10,-.50,.50).map(x=>z([x,.420,d]))),ink,C(.62,.02,1.02),U);
  twin(()=>{face([A,Z].flatMap(c=>K(pick(16,10,6,3),-Q*.88,Q*.88).map(a=>[c,a])).map(([c,a])=>[.560,.800].map(x=>z([x,Math.min(HUB+.500*Math.cos(a),.90),c+.500*Math.sin(a)]))),ink,satin,D);
   for(const c of [A,Z])face([[.36,.36],[.90,.90]].map(([y])=>K(pick(8,5,3,1),-.50,.50).map(q=>z([.560,y===.36?.40:Math.max(.41,HUB+Math.sqrt(Math.max(0,.25-q*q))),c+q]))),ink,satin,O);
   if(hi)rod([[.300,.330,1.10],[.300,.320,2.20],[.330,.330,3.00],[.360,.360,3.90],[.360,.370,4.17]],.026,...chrome,pick(10,7,5,4));});

  twin(()=>{
   // ==== the hull: paint from the waist to its foot, once round ====
   const rows=pick([0,.12,.28,.46,.64,.82,.93,1],[0,.16,.40,.66,.90,1],[0,.3,.75,1],[0,.5,1]);
   const cols=[...as.map(a=>['n',a]),...[...K(pick(6,4,3,2),.56,A-R1+.226).slice(1),...[A,Z].flatMap((c,i)=>[...K(pick(18,12,7,4),-.278,.278).map(q=>c+q),...(i?[]:K(pick(8,5,3,1),A+.40,Z-.40))]),...K(pick(4,3,2,1),Z+.36,L-.14)].map(d=>['s',d]),...K(pick(7,5,3,2),0,1).map(t=>['t',t*Q])];
   const at=([q,v],t,l=0)=>{const f=q==='s'?foot(v):HEM,y=mix(f,WAIST,t);return q==='n'?fore(y,v,l):q==='s'?hull(Math.max(v,START(y)),y,l):rear(y,v,l);};
   face(rows.map(t=>cols.map(c=>at(c,t))),...P,O);
   // the shelf between the hull and the cabin
   const inner=([q,v])=>q==='n'?z([BASE(.19)*Math.sin(v)**.62,1.076,.100+.090*Math.sin(v)**2]):q==='s'?up(Math.min(v,4.10),1.076):z([upX(4.10,1.076)*Math.cos(v)**.42,1.076,4.105+.004*Math.sin(v)]);
   face([[0],[.35],[1]].map(([t])=>cols.map(c=>{const p=at(c,1),q=inner(c);return [mix(p[0],q[0],t),mix(p[1],q[1],Math.sqrt(t)),mix(p[2],q[2],t)];})),...P,U);
   // the crease under the waist, the edge at the foot rolled in
   if(hi){grid(g,cols.map(c=>[[.985,.000],[.992,.007],[1.004,.007],[1.011,.000]].map(([y,l])=>at(c,(y-(c[0]==='s'?foot(c[1]):HEM))/(WAIST-(c[0]==='s'?foot(c[1]):HEM)),l))),...P,false);
    face([0,-.030].map(l=>cols.map(c=>at(c,0,l))),...P,D);}
   // ==== the bright sheet below it, cut round the wheels: under the nose, between the axles, behind ====
   const edge=(c,y,s)=>c+s*Math.sqrt(Math.max(0,R0*R0-(y-HUB)**2)),low=(y,l=0)=>hullX(2,y)-.012+l;
   const ys=K(pick(6,4,3,1),.450,HEM+.004);
   face(ys.map(y=>[...as.map(a=>fore(y,a,-.010)),...K(3,0,1).slice(1).map(t=>z([low(y),y,mix(START(y),Math.max(START(y)+.004,edge(A,y,-1)),t)]))]),...bright,[.3,0,-1]);
   face(ys.map(y=>[...K(3,0,1).slice(0,-1).map(t=>z([low(y),y,mix(edge(Z,y,1),STOP(y),t)])),...K(pick(7,5,3,2),0,1).map(t=>rear(y,t*Q,-.010))]),...bright,[.5,0,1]);
   {const s=[[HEM+.004,0],[.700,0],[.684,.010],[.470,-.004],[SILL+.012,-.020],[SILL,-.040],[SILL,-.200]];
    face(s.map(([y,l])=>K(pick(8,5,3,2),0,1).map(t=>z([low(y,l),y,mix(edge(A,y,1),edge(Z,y,-1),t)]))),...bright,O);}
   // a lip round each opening
   for(const c of [A,Z])face((close?[[R0-.004,-.030],[R0-.004,.004],[R0+.010,.012],[R1-.006,.012],[R1+.004,.002]]:[[R0,-.03],[R0,.010],[R1+.004,.004]]).map(([r,l])=>K(pick(26,16,9,5),-1,1).map(t=>{
     const lim=(c===A)===(t<0)?1.36:1.50,a=t*lim,y=HUB+r*Math.cos(a);return z([hullX(c+r*Math.sin(a),Math.max(y,.42))+l-(y<HEM?.010:0),y,c+r*Math.sin(a)]);})),...bright,O);
   // ---- the face: a dark slot under the lip with three bright bars and a lamp at each end, a bumper below ----
   const slot=(y0,y1,a0,a1,l,c,m,n=pick(12,8,5,3))=>face([y0,y1].map(y=>K(n,a0,a1).map(a=>fore(y,a,l))),c,m,F),am=.80;
   slot(.800,.945,0,am+.10,.004,...bright);slot(.812,.933,0,am+.07,.007,deep,grille);
   if(hi)for(const y of [.842,.872,.902])grid(g,K(pick(12,8,5,3),0,am-.12).map(a=>[[-.0055,.008],[0,.020],[.0055,.008]].map(([v,l])=>fore(y+v,a,l))),...bright,true);
   {const p=fore(.872,am-.02),o=[p[0],.872,p[2]-dz(0)+.012];cup(o,'z',[[.054,-.020],[.060,-.040],[.054,-.050],[.048,-.046]],...bright,pick(26,16,9,6));cup(o,'z',[[.0005,-.056],[.026,-.054],[.049,-.045]],[.86,.88,.90],LENS,pick(26,16,9,6));}
   const beam=(f,sec,n,flip)=>grid(g,range(n,t=>sec.map(([y,l])=>f(y,t*Q*.985,l))),...chrome,flip);
   beam(fore,hi?[[.560,-.01],[.566,.040],[.590,.056],[.640,.056],[.664,.040],[.672,-.01]]:[[.56,0],[.615,.055],[.67,0]],pick(16,10,6,4),true);
   beam(rear,hi?[[.560,-.01],[.566,.040],[.590,.056],[.650,.056],[.676,.040],[.684,-.01]]:[[.56,0],[.62,.055],[.684,0]],pick(12,8,5,3),false);
   if(hi){const p=fore(.72,.50);cup([p[0],.722,p[2]-dz(0)+.02],'z',[[.0005,-.040],[.016,-.040],[.030,-.034],[.032,-.02]],[.94,.40,.03],LENS,12);}
   // tail lamps in the paint
   const lamp=(a,b,l,c,m)=>face([.850,.965].map(y=>K(4,a,b).map(v=>rear(y,v,l))),c,m,B);
   if(hi)lamp(.38,1.03,.006,...bright);lamp(.42,.99,.010,scarlet,LIGHT);if(close)lamp(.66,.74,.013,...bright);

   // ==== the cabin ====
   // ---- side light: a wedge from the foot of the screen to the post, thick bright edges ----
   const vs=K(pick(7,5,3,2),1.076,EAVE-.030);
   face(vs.map(y=>K(pick(8,5,3,2),0,1).map(t=>up(mix(FORE(y),POST(y),t),y,-.012))),glass,GLASS,O);
   // the painted post, wider at its foot, and the paint over the light
   face(K(pick(8,5,3,2),1.070,EAVE).map(y=>K(3,0,1).map(t=>up(mix(POST(y),SPLIT(y),t),y))),...P,O);
   face([EAVE-.034,EAVE].map(y=>K(pick(6,4,2,1),0,1).map(t=>up(mix(FORE(y),POST(y),t),y))),...P,O);
   if(hi){const l=[...K(8,1.080,EAVE-.034).map(y=>[POST(y),y]),...K(6,POST(EAVE-.034),FORE(EAVE-.034)).map(d=>[d,EAVE-.034])];
    rod(l.map(([d,y])=>[upX(d,y)-.002,y,d]),.0085,...P,pick(7,5,4,4));face(l.map(([d,y])=>[0,-.030].map(o=>up(d,y,o))),...P,[0,0,-1]);
    rod(fill([[1.45,1.090],[.80,1.086],[.20,1.082]]).map(([d,y])=>[upX(d,y)+.002,y,d]),.0085,...P,pick(7,5,4,4));}
   rod(K(6,1.070,EAVE-.01).map(y=>[upX(FORE(y),y)-.010,y,FORE(y)]),.0095,aqua,enamel,pick(7,5,4,4));
   if(!load){
   // ---- the white flank: a plain piece behind the post, a panel with a long light in it ----
   const S0=2.010,LN=1.850,flank=(u,y,l=0)=>up(S0+u*(AFT(y)-S0)/LN,y,l),W=[.045,1.600,1.205,1.495],BOX=[0,LN,1.076,EAVE],q=.070;
   face(K(pick(8,5,3,2),1.076,EAVE).map(y=>K(pick(3,2,1,1),0,1).map(t=>up(mix(SPLIT(y),S0,t),y))),...white,O);
   if(hi){const h=holed(flank,BOX,W,q,R),n=h.length;face([h[0],h[0].map((p,i)=>p.map((v,j)=>mix(v,h[1][i][j],.5))),...h.slice(1)].slice(0,n+1),...white,O);
    const loop=(o,l)=>{const p=rounded([W[0]-o,W[1]+o,W[2]-o,W[3]+o],q+o,R);return fill([...p,p[0]]).map(([u,v])=>flank(u,v,l));};
    if(close)face([[.022,.0005],[.016,.007],[.005,.008],[0,-.002]].map(([o,l])=>loop(o,l)),...white,O);face([loop(0,0),loop(0,-.028)],...white,U);}
   else face([BOX[2],BOX[3]].map(v=>[0,LN].map(u=>flank(u,v))),...white,O);
   face(K(pick(8,6,4,2),W[0]-.01,W[1]+.01).map(u=>K(4,W[2]-.01,W[3]+.01).map(v=>flank(u,v,hi?-.022:.006))),glass,GLASS,O);
   // the apron that steps down over the paint
   {const s=[[1.110,0,0],[1.078,.004,0],[1.066,.012,1],[1.040,.016,1],[.940,.016,1],[.926,.012,1],[.922,0,1]],p=(d,[y,l,h])=>h?hull(d,y,l):up(d,y,l),a=1.690,b=2.660;
    for(const [m,n] of [[0,4],[3,5],[4,7]])face(s.slice(m,n).map(r=>K(pick(5,3,2,1),a,b).map(d=>p(d,r))),...white,m?O:U);for(const d of [a,b])face([s.slice(2),s.slice(2)].map((r,i)=>r.map(q=>p(d,i?q:[q[0],-.002,1]))),...white,d===a?F:B);
    if(hi)for(const [d,y] of [[2.10,.985]])rod([[hullX(d,y)+.020,y,d],[hullX(d,y)+.030,y,d+.02],[hullX(d,y)+.030,y,d+.13],[hullX(d,y)+.020,y,d+.15]],.0085,...chrome,pick(8,6,4,4));}
   // a heart where the casting has a cross
   {const o=[1.832,1.345],r=.105,h=a=>[16*Math.sin(a)**3/17,(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a)+2)/17],n=pick(40,26,14,8);
    face([1,.60,.02].map(s=>range(n,t=>{const [u,v]=h(t*2*Math.PI);return up(o[0]+u*r*s,o[1]+v*r*s,.0032);})),...pink,O);
    if(hi)grid(g,[[-.070,0],[-.030,0],[-.014,.040],[.010,-.042],[.026,0],[.070,0]].map(([u,v])=>[-.006,.006].map(e=>up(o[0]+u,o[1]+.004+v+e,.0050))),...white,false);}
   if(hi){// the lining, shut lines
    for(const [a,b] of [[1.076,W[2]],[W[3],EAVE]])face([a,b].map(y=>K(4,0,1).map(t=>up(mix(POST(y),AFT(y)-.02,t),y,-.030))),teal,plain,N);
    face([W[2],W[3]].map(y=>[0,1].map(t=>up(mix(POST(y),S0+.04,t),y,-.030))),teal,plain,N);
    rod(fill([[SPLIT(1.080),1.080],[SPLIT(EAVE),EAVE]]).map(([d,y])=>[upX(d,y)-.001,y,d]),.0045,shut,satin,4);
    if(close)rod(fill([[1.300,1.045],[1.300,.800]]).map(([d,y])=>[hullX(d,y)-.001,y,d]),.0040,shut,satin,4);
    rod([[hullX(1.32,.96)+.016,.945,1.330],[hullX(1.32,.96)+.018,.945,1.470]],.0090,...chrome,pick(8,6,4,4));}}
   if(load&&hi)rod([[hullX(1.32,.96)+.016,.945,1.330],[hullX(1.32,.96)+.018,.945,1.470]],.0090,...chrome,pick(8,6,4,4));
  });
  // ---- the screen: one sheet from side to side, leaning back all the way to the roof ----
  {const s=(x,t,l=0)=>{const y=mix(1.076,EAVE+.030,t),w=upX(FORE(Math.min(y,EAVE)),Math.min(y,EAVE)),b=x*x;return z([x*w,y-(t>.9?.030*b*b*(t-.9)*10:0)+l*.6,mix(.100,.900,t)+mix(.090,.040,t)*b-l*.8]);};
   face(K(pick(8,6,4,2),0,1).map(t=>K(pick(12,8,5,3),-1,1).map(x=>s(x,t,-.006))),glass,GLASS,F);
   if(hi){rod(K(pick(14,10,6,3),-1,1).map(x=>{const p=s(x,.006);return [p[0],p[1],p[2]-dz(0)];}),.0095,...P,pick(7,5,4,4));}}
  // ---- the roof: paint to the split, white behind it, a blister at each side that ends in a red lamp ----
  const ss=pick([0,.18,.36,.52,.62,.70,.78,.86,.92,.97,1],[0,.25,.52,.68,.80,.92,1],[0,.5,.8,1],[0,.7,1]),across=[...ss.slice(1).reverse().map(s=>-s),...ss];
  const top=(d,s,l=0)=>z([s*(upX(Math.min(d,3.62),EAVE)),crown(d,s)+l,d]);
  face(K(pick(16,14,3,2),0,1).map(t=>across.map(s=>top(mix(.900+.040*s*s,1.490,t),s))),...P,U);
  if(!load)face(K(pick(16,10,6,3),1.490,SEAM).map(d=>across.map(s=>top(d,s))),...white,U);
  const kept=ss.filter(s=>s*upX(3.5,EAVE)>HALF-.02).length>1?[HALF/upX(3.5,EAVE),...ss.filter(s=>s*upX(3.5,EAVE)>HALF+.01)]:[HALF/upX(3.5,EAVE),1];
  if(!load)twin(()=>face(K(pick(4,3,2,1),SEAM,3.625).map(d=>kept.map(s=>top(d,s))),...white,U));
  if(hi){face(K(4,1.00,load?1.48:SEAM-.01).map(d=>[-1,0,1].map(s=>top(d,s*.97,-.034))),teal,plain,D);
   rod(K(pick(14,10,6,3),-1,1).map(s=>{const p=top(.900+.040*s*s,s,-.004);return [p[0],p[1],p[2]-dz(0)];}),.0110,...P,pick(7,5,4,4));}
  if(!load)twin(()=>{const s=.80,d=3.560,x=s*upX(3.5,EAVE);if(hi){cup([x,crown(3.5,s)+.004,d],'z',[[.0005,-.16],[.016,-.10],[.028,-.03],[.030,.020],[.026,.026]],...white,pick(16,10,7,5));cup([x,crown(3.5,s)+.004,d],'z',[[.026,.022],[.022,.040],[.0005,.052]],scarlet,LIGHT,pick(16,10,7,5));}});
  if(!load){const o=[0,crown(1.93,0)-.004,1.930];cup(o,'y',hi?[[.092,0],[.092,.020],[.082,.030],[.072,.030],[.070,.052],[.062,.056]]:[[.090,0],[.070,.05]],...chrome,pick(30,18,10,6));cup(o,'y',[[.058,.050],[.058,.112],[.052,.128],[.036,.138],[.0005,.142]],scarlet,LIGHT,pick(30,18,10,6));
   if(close)for(const h of [.070,.088,.106])cup(o,'y',[[.0575,h-.004],[.0605,h],[.0575,h+.004]],scarlet,LIGHT,26);}

  // ==== inside: two seats, the wheel, a cot with a blanket on it, a cupboard ====
  face([.50,1.50,2.60,4.06].map(d=>[-1,0,1].map(s=>z([s*.556,.700,d]))),teal,plain,U);
  twin(()=>{for(const l of [[[.556,.70],[.556,1.020]],[[.556,1.020],[.790,1.030]]])face(l.map(([x,y])=>[.50,1.50,2.60,4.06].map(d=>z([x*(d<.6?.86:1),y,d]))),teal,plain,l[1][0]>.6?U:N);});
  {const seat=(x,d,y,w)=>{form(x,[[d-.24,w*.86,y,y+.110],[d-.21,w,y-.01,y+.140],[d+.15,w,y-.01,y+.105],[d+.18,w*.9,y,y+.085]],aqua,hide,{e:4.5,seg:18,near:load?18:10});
    form(x,[[d+.12,w*.86,y+.08,y+.50],[d+.145,w,y+.06,y+.56],[d+.225,w,y+.06,y+.57],[d+.255,w*.86,y+.09,y+.52]],aqua,hide,{e:4,seg:18,near:load?18:10});if(hi)form(x,[[d-.12,w*.7,.705,y+.01],[d+.12,w*.7,.705,y+.01]],coal,satin,{e:6});};
   for(const x of [-.360,.360])seat(x,1.330,.790,.420);}
  {const o=[-.360,1.170,.900],ax=[0,.55,.835],at=turned(z(o),ax),v=g.n,r0=.165;
   spin(g,(r,_,a)=>at(r0+.012*Math.cos(r*2*Math.PI),.012*Math.sin(r*2*Math.PI),a),range(pick(6,5,4,4),t=>[t,0]),pick(28,18,9,6),[.055,.085,.092],gloss);
   if(hi)for(let j=0;j<3;j++){const a=j*2*Math.PI/3+Math.PI/2;g.tube([at(.018,-.012,a),at(r0,0,a)],.008,.008,{sides:5,c:steel,m:METAL,up:[0,1,0]});}
   for(let i=v;i<g.n;i++){const j=i*17;g.v[j+13]=o[0];g.v[j+14]=o[1];g.v[j+15]=dz(o[2]);g.v[j+16]=3;}
   rod([[-.360,1.165,.885],[-.360,.900,.500]],.016,...chrome,pick(8,6,4,4));}
  form(0,[[.340,1.10,.780,1.000],[.380,1.24,.760,1.030],[.560,1.36,.760,1.035],[.620,1.32,.800,.990]],teal,plain,{e:6});
  if(!load){
  if(hi){face([[.96,2.36],[1.52,2.36]].map(([y,d])=>[-.60,.60].map(x=>z([x,y,d]))),teal,plain,F);face([.71,1.52].map(y=>[-.60,.60].map(x=>z([x,y,2.372]))),teal,plain,B);}
  // the cot stands on the left, its head to the front
  {const x=-.200;form(x,[[2.460,.500,.860,.930],[2.480,.540,.850,.945],[3.880,.540,.850,.945],[3.900,.500,.860,.930]],sheet,hide,{e:5});
   form(x,[[2.900,.520,.920,.980],[2.940,.556,.880,1.000],[3.860,.556,.880,.992],[3.915,.520,.880,.970]],scarlet,hide,{e:4});form(x,[[2.500,.300,.940,.990],[2.540,.400,.935,1.030],[2.720,.400,.935,1.030],[2.760,.300,.940,.985]],sheet,hide,{e:3});
   if(hi)for(const s of [-1,1]){rod([[x+s*.285,.850,2.44],[x+s*.285,.850,3.93]],.014,...chrome,pick(8,6,4,4));for(const d of [2.62,3.70]){rod([[x+s*.285,.850,d-.12],[x+s*.265,.730,d+.12]],.010,...chrome,6);cup([x+s*.265,.728,d+.13],'x',[[.0005,-.012],[.028,-.010],[.028,.010],[.0005,.012]],coal,gloss,12);}}}
  form(.440,[[2.440,.290,.705,1.140],[2.455,.300,.700,1.150],[3.780,.300,.700,1.150],[3.795,.290,.705,1.140]],aqua,hide,{e:7});
  if(close)for(const d of [2.78,3.12,3.46])rod([[.285,.72,d],[.285,1.13,d]],.0050,teal,satin,4);
  if(close)for(const d of [2.62,2.95,3.29,3.62])rod([[.281,1.05,d-.04],[.272,1.05,d-.03],[.272,1.05,d+.03],[.281,1.05,d+.04]],.0060,...chrome,5);

  // ==== the tail: a white frame that stays, and the hatch ====
  const TW=y=>upX(4.0,y),leaf=(x,y,l=0)=>z([x,y+l*.45,AFT(y)+.012*(1-(x/.75)**2)+l*.9]),ty=K(pick(9,6,4,2),1.076,EAVE);
  twin(()=>{face(ty.map(y=>[0,.5,1].map(t=>leaf(mix(HALF,TW(y),t),y))),...white,B);
   face(K(pick(4,3,2,1),0,1).map(t=>kept.map(s=>{const p=top(3.625,s),q=leaf(s*upX(3.62,EAVE),EAVE);return p.map((v,j)=>mix(v,q[j],t));})),...white,B);
   if(hi)face([[SEAM,1.62],[3.62,1.62],...ty.slice().reverse().map(y=>[AFT(y)-.004,y])].map(([d,y])=>[0,-.030].map(o=>z([HALF+.001,Math.min(y,d<3.63?crown(d,.8)-.02:y)+o*.6,d+o*.6]))),...white,N);});
  const mark=g.n;
  {// roof of the hatch, its round, the panel with a light in it
   const w=HALF-.007,xs=K(pick(16,12,4,2),-1,1).map(s=>s*w),lid=(d,x,l=0)=>top(d,x/upX(3.5,EAVE),l),RD=K(pick(8,7,2,1),SEAM+.007,3.625);
   face(RD.map(d=>xs.map(x=>lid(d,x))),...white,U);
   face(K(pick(4,3,2,1),0,1).map(t=>xs.map(x=>{const p=lid(3.625,x),q=leaf(x,EAVE);return p.map((v,j)=>mix(v,q[j],t));})),...white,[0,.6,1]);
   const box=[-w,w,1.082,EAVE],hole=[-.390,.390,1.335,1.530];
   if(hi){face(holed(leaf,box,hole,.040,R),...white,B);const loop=(o,l)=>{const p=rounded([hole[0]-o,hole[1]+o,hole[2]-o,hole[3]+o],.040+o,R);return fill([...p,p[0]]).map(([u,v])=>leaf(u,v,l));};
    if(close)face([[.020,.0005],[.015,.007],[.005,.008],[0,-.002]].map(([o,l])=>loop(o,l)),...white,B);face([loop(0,0),loop(0,-.024)],...white,U);
    // the inner skin, stiffened
    face(RD.map(d=>xs.map(x=>lid(d,x*.97,-.022))),teal,plain,D);face([1.095,hole[2]-.012].map(y=>K(6,-w*.97,w*.97).map(x=>leaf(x,y,-.024))),teal,plain,F);
    for(const s of [-1,1])face([hole[2]-.012,EAVE].map(y=>[s*.40,s*w*.97].map(x=>leaf(x,y,-.024))),teal,plain,F);
    const im=(x,y,l)=>{const p=leaf(x,y,l);return [p[0],p[1],p[2]-dz(0)];};
    for(const s of [-1,1])rod(fill([[s*.445,1.110],[s*.445,1.560]]).map(([x,y])=>im(x,y,-.028)),.012,teal,plain,6);rod(K(8,-.44,.44).map(x=>im(x,1.110,-.028)),.012,teal,plain,6);
    // the seal round its edge, two arms that carry it
    if(close){const e=[...K(5,SEAM+.02,3.60).map(d=>{const p=lid(d,w*.95,-.020);return [p[0],p[1],d];}),...K(14,EAVE-.01,1.092).map(y=>im(w*.95,y,-.020))];for(const s of [-1,1]){rod(e.map(([x,y,d])=>[s*x,y,d]),.0090,ink,satin,7);rod(e.slice(1,9).map(([x,y,d])=>[s*(x-.055),y-.012,d-.012]),.0105,...chrome,8);}rod(K(12,-w*.95,w*.95).map(x=>im(x,1.090,-.020)),.0090,ink,satin,7);}
    // a handle and a pair of hinges
    rod([im(-.07,1.120,.004),im(-.06,1.120,.024),im(.06,1.120,.024),im(.07,1.120,.004)],.0100,...chrome,pick(8,6,4,4));
    for(const s of [-1,1]){const x=s*.330,p=lid(SEAM+.02,x);rod([[x-.05,p[1]+.004,SEAM],[x+.05,p[1]+.004,SEAM]],.0100,...chrome,pick(8,6,4,4));}}
   else face([box[2],box[3]].map(v=>[box[0],box[1]].map(u=>leaf(u,v))),...white,B);
   face(K(8,hole[0]-.01,hole[1]+.01).map(u=>K(4,hole[2]-.01,hole[3]+.01).map(v=>leaf(u,v,hi?-.018:.006))),glass,GLASS,B);
   {const h=a=>[16*Math.sin(a)**3/17,(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a)+2)/17];face([1,.60,.02].map(s=>range(pick(40,26,14,8),t=>{const [u,v]=h(t*2*Math.PI);return leaf(u*.078*s,1.222+v*.078*s,.0032);})),...pink,B);}}
  ctx.frame=[mark,g.n];
  }else load(ctx,{face,grid,z,K,pick,form,cup,rod,hull,up,hullX,upX,crown,rear,fill,Q,P,shut,O,U,D,F,B,N,bright,chrome,ink,coal,deep,satin,gloss,plain,hide,grille,enamel,LENS,LIGHT,scarlet,A,Z,EAVE,L,HUB,R0});
  if(hero)tag(ctx,.760,dz(L+.004),1,plate,[.90,.90,.88],[.10,.14,.42],.270,.090);
 },
 };
}

export function openers11o(){
 return {
 // The hatch swings up about its hinges in the roof.
 ambulance({g,G,frame:[a,b]}){for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=PIN[0];g.v[o+15]=G.z0+PIN[1];g.v[o+16]=7.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES11O,wheels:WHEELS11O,features:features11o,openers:openers11o};
