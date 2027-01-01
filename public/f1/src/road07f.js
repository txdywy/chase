// The long six-wheeled motor home of the seventies, a convention car of 2007: a skin rounded on every edge, a deep screen that wraps into the
// cab's side glass, ribs along the roof, two hind axles close together under one opening. Every panel is its own, as in road16g.js; the door in
// the right side swings out over a furnished cabin. From photographs of two issues of the casting and published dimensions; no scans,
// third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=4';
import {range,undress,facing,rounded} from './road21forms.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const along=(rows,v)=>{for(let k=1;k<rows.length;k++)if(v<=rows[k][0]){const [a,p]=rows[k-1],[b,q]=rows[k];return mix(p,q,unit((v-a)/(b-a)));}return rows[rows.length-1][1];};

// Distances run back from the bumper. Axles (the hind pair half a TANDEM either side of REAR), the length of the skin, its foot.
const AXLE=.960,REAR=5.360,TANDEM=.590,END=6.960,FOOT=.430,EAVE=2.340,CREST=2.780;
// The skin by height: where its nose and its tail stand, half its width; then the roof, drawn in from the eave [how far, height].
const NOSE=[[.43,.130],[.60,.070],[.86,.050],[1.10,.066],[1.32,.110],[1.42,.150],[1.60,.262],[1.80,.392],[2.00,.522],[2.20,.652],[2.34,.752]];
const TAIL=[[.43,6.900],[.70,6.950],[1.10,6.960],[1.50,6.948],[1.90,6.916],[2.34,6.850]];
const WIDE=[[.43,1.030],[.60,1.080],[.90,1.120],[1.20,1.136],[1.50,1.130],[1.90,1.104],[2.34,1.052]];
const CAP=[[0,2.340],[.022,2.420],[.064,2.500],[.130,2.572],[.230,2.638],[.370,2.692],[.560,2.734],[.800,2.762],[1.052,CREST]];
// Openings in the side [front, rear, foot, top]: the cab's glass, the long window, the slit in the door, the one behind; the door itself.
const CABIN=[.700,1.460,1.360,2.200],WINDOWS=[[1.660,3.060,1.420,2.160],[3.340,3.860,1.420,2.160],[5.960,6.560,1.420,2.160]],DOOR=[3.180,4.020,.560,2.250];
const screenFoot=1.360,screenTop=2.200;

// One half of the outline at a height, from the middle of the nose round to the middle of the tail: at(s) with s = [stretch, share of it].
// Stretches: 0 the nose, 1 its corner, 2 the flank (by distance), 3 the corner behind, 4 the tail.
const R1=.200,R0=y=>mix(.420,.290,unit((y-1.36)/.90));
// The screen leans back, so the skin of the side starts further back the higher it is; the cab's window leans with it.
const lead=y=>y<=1.36?.600:Math.max(.600,along(NOSE,y)+R0(y)),lean=(d,y)=>d>=CABIN[1]?d:CABIN[1]-(CABIN[1]-d)*(CABIN[1]-lead(y))/(CABIN[1]-.600);
const plan=(y,inset=0)=>{const w=along(WIDE,y)-inset,a=along(NOSE,y)+inset*.95,b=along(TAIL,y)-inset*.55,p=Math.min(R0(y),w*.98),q=Math.min(R1,w*.98);
 return (k,t)=>k===0?[t*(w-p),a]:k===1?[w-p+p*Math.sin(t*Math.PI/2),a+p*(1-Math.cos(t*Math.PI/2))]:k===2?[w,t<=0?a+p:t>=1?b-q:t]:k===3?[w-q+q*Math.cos(t*Math.PI/2),b-q+q*Math.sin(t*Math.PI/2)]:[(1-t)*(w-q),b];};
const flank=(d,y)=>along(WIDE,y);

export const SHAPES07F={
 motorhome:{
  // (the skin of the shared body is dropped again in features07f: every panel of this one is its own)
  front:AXLE,length:END,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.24,
  shoulder:[.050,.045],sill:.300,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.05,.2,0,1],[.05,.2,0,1]],
  body:[[0,1.340,1.330,.980],[1.40,1.440,1.430,1.060],[2.80,1.440,1.430,1.060],[END,1.400,1.390,1.040]],
  nose:[[.60,.01],[1.20,0],[1.55,.004]],tail:[[.52,.01],[.75,0],[.95,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[.300,.70],top:[.500,.70,2.140],bow:0,bare:true},a:.300,b:.500,c:2.540,d:2.640,base:.740,roof:.660,door:1.90,quarter:2.46,frit:.5},
  seat:1.900,trimming:['#d8c8a4','#7a4a20'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,.430),floor:()=>.440,
 },
};
export const WHEELS07F={
 // five plated spokes that flare to the rim
 motorhome:{polished:true,count:8,width:.0400,lip:.026,twist:0,dish:.034,taper:[.80,.95,1.10,1.40],caliper:'#1c1d20',cap:'#c9ccd0'},
};

export function features07f(kit){
 const {C,GLASS,glass,LIGHT,LENS,CHROME,METAL,steel,enamel,tint,grid}=kit;
 const {shop,spin,turned}=clubTools(kit),{hoop}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.50,.03,.12),cloth=C(.70,.02,.10),wood=[[.20,.085,.028],C(.34,.05,.50)],chrome=[steel,CHROME],deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026],cream=[.66,.58,.42],sand=[.52,.36,.17],rust=[.42,.115,.022],ruby=[.74,.030,.022],amber=[.95,.34,.02],clear=[.82,.84,.86];
 return {
 motorhome(ctx){
  const {g,G,hero,close,hi,paint,PAINT,dz,twin}=ctx,{rod,box,drum}=shop(ctx),face=facing(g,grid),P=[paint,PAINT],shut=tint(paint,.14);
  undress(g,TANDEM);
  const F=[0,0,-1],O=[1,0,0],N=[-1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0],z=p=>[p[0],p[1],dz(p[2])],pick=(a,b,c,d)=>hero?a:close?b:hi?c:d,K=(n,a,b)=>range(n,t=>mix(a,b,t));
  const form=(x,rows,c,m,{e=5,seg=14}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?Math.min(seg,10):hi?8:6,sub:1,c,m});
  const A=AXLE,AR=G.rF+.070,Z0=REAR-TANDEM,Z1=REAR+TANDEM;
  // the edge of the openings for the wheels: how high the skin starts at a distance
  const foot=d=>{const f=c=>{const q=AR**2-(d-c)**2;return q>0?G.rF+Math.sqrt(q)*.92:0;};return Math.max(FOOT,f(A),d>Z0&&d<Z1?G.rR+AR*.92:f(d<REAR?Z0:Z1));};

  const corner=pick(10,7,3,2);
  // ==== the skin below the eave, one side at a time; cells that lie in an opening are left out ====
  const holes=s=>[CABIN,...WINDOWS,...(s>0?[DOOR]:[])],inside=(d,y,s)=>holes(s).some(([a,b,c,e])=>d>a&&d<b&&y>c&&y<e);
  const flat=(l,n)=>[...new Set(l.map(v=>+v.toFixed(4)))].sort((a,b)=>a-b).filter((v,i,q)=>!i||v-q[i-1]>n);
  const marks=[...CABIN.slice(0,2),...DOOR.slice(0,2),...WINDOWS.flatMap(w=>w.slice(0,2))];
  const ds=flat([...marks,...(hi?[A,Z0,Z1].flatMap(c=>K(pick(16,10,5,2),c-AR,c+AR)):[A-AR,A,A+AR,Z0-AR,Z1+AR]),...K(pick(14,8,3,1),1.10,6.65)],hi?.012:.03).filter(d=>d>=.60&&d<=6.60);
  for(const m of marks){let k=0;ds.forEach((d,i)=>{if(Math.abs(d-m)<Math.abs(ds[k]-m))k=i;});ds[k]=m;}
  const ys=flat([FOOT,.500,DOOR[2],.70,.90,1.10,1.25,screenFoot,WINDOWS[0][2],...(hi?[1.55,1.75,1.95]:[1.8]),WINDOWS[0][3],screenTop,DOOR[3],EAVE],.001);
  const outer=(s,d,y,l=0)=>z([s*(flank(d,y)+l),y,lean(d,y)]);
  for(const s of [1,-1]){
   for(let j=1;j<ys.length;j++){const y0=ys[j-1],y1=ys[j],ym=(y0+y1)/2;let run=[];
    const end=()=>{if(run.length>1)face([0,1].map(t=>run.map(d=>{const f=foot(d),lo=Math.max(y0,Math.min(f,y1));return outer(s,d,t?Math.max(y1,Math.min(f,EAVE)):Math.max(lo,Math.min(f,EAVE)));})),...P,[s,0,0]);run=[];};
    for(let i=1;i<ds.length;i++){const m=(ds[i-1]+ds[i])/2;if(inside(m,ym,s)||Math.min(foot(ds[i-1]),foot(ds[i]))>=y1&&foot(m)>=y1){end();continue;}if(!run.length)run=[ds[i-1]];run.push(ds[i]);}end();}
   // the wrapped glass: screen, the pillar at the corner, the cab's window
   {const lies=(y,l)=>{const f=plan(y);return [...range(pick(6,4,2,1),t=>f(0,t)),...range(corner,t=>f(1,t)).slice(1),[flank(0,y)-.001,lead(y)+.012]].map(([x,d])=>[x+l*unit(x/.8),Math.min(d,lead(y)+.012)-l*(1-unit((d-.5)/.4))]);};
    face(K(pick(8,5,3,1),screenFoot,screenTop).map(y=>lies(y,-.006).map(([x,d])=>z([s*x,y,d]))),glass,GLASS,F);
    if(hi){for(const y of [screenFoot,screenTop])rod(lies(y,.004).map(([x,d])=>[s*x,y,d]),.016,ink,satin,pick(6,5,3,3));rod(K(pick(6,4,2,1),screenFoot,screenTop).map(y=>{const l=lies(y,.002),[x,d]=l[l.length-1];return [s*x,y,d];}),.026,...P,pick(7,5,4,4));}
    if(s>0&&hi)rod(K(4,screenFoot,screenTop).map(y=>[0,y,along(NOSE,y)-.002]),.011,ink,satin,pick(6,5,3,3));}
   // the other windows: glass a little sunk, a dark seal with round corners
   for(const [i,w] of [CABIN,...WINDOWS].entries()){if(s>0&&i===2)continue;const [a,b,c,e]=w;
    face(K(pick(4,3,2,1),c,e).map(y=>[a,(a+b)/2,b].map(d=>outer(s,d,y,-.010))),glass,GLASS,[s,0,0]);
    if(hi){const L=rounded([a+.004,b-.004,c+.004,e-.004],.055,pick(4,3,2,1));g.tube([...L,L[0]].map(([d,y])=>z([s*(flank(d,y)+.001),y,lean(d,y)])),.0165,.0165,{sides:pick(6,5,3,3),c:ink,m:satin,up:[1,0,0]});
     if(close)for(const q of i?[(a+b)/2]:[])if(b-a>.55)rod(K(3,c,e).map(y=>[s*flank(q,y),y,q]),.010,ink,satin,5);}}
  }
  // the nose and its corners below the glass and over it; the corners behind and the tail; each in one piece from side to side
  const over=q=>[...q.slice(1).reverse().map(([x,d])=>[-x,d]),...q],last=ds[ds.length-1];
  const nose=(lo,top,n)=>face(K(n,lo,top).map(y=>{const f=plan(y);return over([...range(pick(6,4,2,1),t=>f(0,t)),...range(corner,t=>f(1,t)).slice(1),[flank(0,y)-.001,lead(y)+.012]]).map(([x,d])=>z([x,y,Math.min(d,lead(y)+.012)]));}),...P,F);
  nose(FOOT,screenFoot,pick(9,6,4,2));nose(screenTop,EAVE,pick(3,2,1,1));
  face(K(pick(10,6,4,2),FOOT,EAVE).map(y=>{const f=plan(y);return over([...range(pick(4,3,2,1),t=>f(4,1-t)),...range(corner,t=>f(3,1-t)).slice(1),[flank(0,y)-.001,last-.012]]).map(([x,d])=>z([x,y,Math.max(d,last-.012)]));}),...P,B);

  // ==== the roof: drawn in over the eave, ribs along it, a vent and an air box ====
  {const rows=hi?CAP:CAP.filter((_,i)=>i%2===0),n=pick(16,10,4,2);
   const rim=f=>{const a=f(2,0)[1],b=f(2,1)[1],w=f(2,.5)[0];return [...range(pick(6,4,2,1),t=>f(0,t)),...range(pick(10,7,4,2),t=>f(1,t)).slice(1),...K(n,.05,.95).map(t=>[w,mix(a,b,t)]),...range(pick(10,7,4,2),t=>f(3,t)),...range(pick(4,3,2,1),t=>f(4,t)).slice(1)];};
   const shell=rows.map(([q,y])=>{const h=rim(plan(EAVE,q));return [...h,...h.slice(1,-1).reverse().map(([x,d])=>[-x,d]),h[0]].map(([x,d])=>z([x,y,d]));});face(shell,...P,U);
   const top=(x,d)=>{const q=along(WIDE,EAVE)-x;return along(CAP,q);};
   if(close)twin(()=>{for(const x of [.200,.400,.600,.780])rod(K(pick(8,5,3,1),1.55+(x-.2)*.2,6.35).map(d=>[x,top(x,d)+.002,d]),.014,...P,pick(6,5,3,3));});
   if(close)twin(()=>rod(K(pick(10,6,3,1),1.20,6.60).map(d=>[1.056,EAVE+.004,d]),.017,...P,pick(6,5,3,3)));
   form(0,[[3.500,.62,CREST-.03,CREST+.040],[3.530,.70,CREST-.03,CREST+.085],[4.180,.70,CREST-.03,CREST+.085],[4.240,.60,CREST-.03,CREST+.040]],...P,{e:6,seg:18});
   form(0,[[5.300,.34,CREST-.03,CREST+.026],[5.316,.38,CREST-.03,CREST+.040],[5.640,.38,CREST-.03,CREST+.040],[5.656,.34,CREST-.03,CREST+.026]],cream,satin,{e:8,seg:14});}

  // ==== nose and tail ====
  const prow=(x,y,l)=>{const f=plan(y),w=flank(0,y),q=R0(y),e=w-q;const p=x<=e?[x,along(NOSE,y)]:f(1,Math.asin(Math.min(1,(x-e)/q))/(Math.PI/2));return z([x,y,p[1]-l]);},stern=(x,y,l)=>{const w=flank(0,y),e=w-R1,b=along(TAIL,y);return z([x,y,(x<=e?b:b-R1+R1*Math.sqrt(Math.max(0,1-((x-e)/R1)**2)))+l]);};
  const patch=(f,[u0,u1,v0,v1],r,l,c,m,n,rim)=>{const k=pick(4,3,2,1),L=rounded([u0,u1,v0,v1],r,k),mid=[(u0+u1)/2,(v0+v1)/2];face([L,L.map(([u,v])=>[mix(u,mid[0],.5),mix(v,mid[1],.5)]),L.map(()=>mid)].map(q=>[...q,q[0]].map(([u,v])=>f(u,v,l))),c,m,n);
   if(rim&&hi){const path=[...L,L[0]].map(([u,v])=>f(u,v,l));g.tube(path,rim,rim,{sides:pick(6,5,4,4),c:steel,m:CHROME,up:[0,0,1]});}};
  twin(()=>{
   // a grille of bright bars in a frame, two square lamps at each side of it, turn lamps in the corners
   patch(prow,[.012,.560,.760,.990],.02,.006,deep,satin,F,.012);
   if(hi)for(let j=0;j<pick(6,5,3,1);j++){const y=.785+j*(.18/pick(5,4,2,1));g.tube([prow(0,y,.014),prow(.28,y,.014),prow(.550,y,.014)],.007,.005,{sides:4,c:steel,m:CHROME,up:[0,1,0]});}
   for(const x of [.585,.765])patch(prow,[x,x+.155,.800,.950],.018,.012,clear,LENS,F,.012);
   if(hi)for(const x of [.6625,.8425])g.tube([prow(x-.05,.875,.018),prow(x+.05,.875,.018)],.004,.004,{sides:4,c:[.6,.62,.64],m:METAL,up:[0,1,0]});
   patch(prow,[.945,1.020,.790,.960],.012,.008,amber,LENS,F,.009);
   // tail: tall lamps in the corners, a broad window, a hatch, a plate
   patch(stern,[.300,.830,1.460,2.100].map((v,i)=>i===0?.010:v),.07,.004,ink,gloss,B,.014);
   patch(stern,[.800,.930,.760,1.120],.02,.008,ruby,LIGHT,B,.011);if(hi)patch(stern,[.812,.918,.950,1.010],.01,.014,clear,LENS,B);
   if(hi){const L=rounded([.012,.640,.620,1.300],.05,3);g.tube(L.map(([u,v])=>stern(u,v,.002)),.005,.004,{sides:4,c:shut,m:satin,up:[0,0,1]});}
   // bumpers: a plated blade that wraps each corner, a guard
   for(const [f,n,y,w] of [[prow,F,.500,1.10],[stern,B,.520,1.06]]){const sec=hi?[[-.085,.0],[-.080,.045],[-.050,.075],[.045,.075],[.075,.045],[.080,0]]:[[-.08,.0],[0,.08],[.08,0]];face(range(pick(16,10,6,3),t=>sec.map(([v,l])=>{const x=w*t,p=f(Math.min(x,1.075),Math.max(y,.60),0);const q=t>.97?.4:1;return [p[0]+(x>.7?l*unit((x-.7)/.35)*.8:0),y+v,p[2]+(n===F?-1:1)*(l*q+.010)];})),...chrome,n);}
   // a mirror on an arm, a step under the door's sill, a rail of bright metal along the foot
   if(hi){rod([[1.100,1.400,.700],[1.250,1.440,.580],[1.262,1.640,.570]],.011,...chrome,pick(6,5,3,3));form(1.262,[[.520,.120,1.480,1.800],[.532,.150,1.460,1.820],[.560,.150,1.460,1.820],[.572,.120,1.480,1.800]],...chrome,{e:6,seg:12});}
   for(const [a,b] of [[A+AR+.03,Z0-AR-.03],[Z1+AR+.03,6.62]])rod([[flank(0,FOOT)+.002,FOOT+.012,a],[flank(0,FOOT)+.002,FOOT+.012,b]],.024,...chrome,pick(7,5,4,4));
   // the lining of the openings for the wheels
   for(const [a,b,c] of [[A-AR,A+AR,A],[Z0-AR,Z1+AR,REAR]]){const L=K(pick(20,12,6,4),a+.004,b-.004);face([1,.55].map(k=>L.map(d=>z([flank(0,.8)*k-(k<1?.02:.02),Math.max(foot(d),FOOT)+.006,d]))),ink,satin,D);face([0,1].map(k=>L.map(d=>z([.56,k?Math.max(foot(d),FOOT):.30,d]))),ink,satin,O);}
   // a lip round them
   if(hi)for(const [a,b] of [[A-AR,A+AR],[Z0-AR,Z1+AR]])rod(K(pick(26,16,7,5),a+.002,b-.002).map(d=>{const y=Math.max(foot(d),FOOT+.01);return [flank(d,y)+.004,y,d];}),.018,...P,pick(6,5,3,3));
  });
  // underneath: a floor pan, axles, a tank
  face([.35,3.4,6.75].map(d=>[-1,0,1].map(s=>z([s*.98,FOOT+.004,d]))),ink,satin,D);
  for(const [d,r] of [[A,G.rF],[Z0,G.rR],[Z1,G.rR]])rod([[-.90,r,d],[.90,r,d]],.050,coal,gloss,pick(12,8,5,4));
  if(hi){box(0,.360,3.10,1.20,.150,1.30,coal,satin);twin(()=>rod([[.62,.320,4.0],[.62,.300,6.60],[.62,.300,6.92]],.032,...chrome,pick(9,7,5,4)));}

  // ==== inside, seen through the glass and the door ====
  const FL=.620;{const L=[.75,...[[A-AR,A+AR],[Z0-AR,Z1+AR]].flatMap(([a,b])=>[a-.001,a,b,b+.001]),6.78];
   face(L.map((d,i)=>{const w=(i-1&3)===1||(i-1&3)===2?(i>0&&i<9?.54:1.02):1.02;return [-1,0,1].map(s=>z([s*w,FL,d]));}),sand,cloth,U);
   // boxes over the wheels
   if(close)twin(()=>{for(const [a,b] of [[A-AR,A+AR],[Z0-AR,Z1+AR]]){const M=K(pick(14,9,5,3),a,b);face([.54,1.06].map(x=>M.map(d=>z([x,Math.max(foot(d)+.03,FL),d]))),cream,hide,U);face([0,1].map(k=>M.map(d=>z([.54,k?Math.max(foot(d)+.03,FL):FL,d]))),cream,hide,N);}});}
  const wall=(s,a,b,y0,y1,c,m,l=.040)=>{const L=[a,...[A,Z0,Z1].flatMap(c=>K(pick(14,9,4,1),c-AR,c+AR)),b].filter(d=>d>=a&&d<=b).sort((p,q)=>p-q);face([y0,y1].map(y=>L.map(d=>{const h=y<1?Math.max(y,foot(d)+.07):y;return z([s*(flank(d,h)-l),h,d]);})),c,m,[-s,0,0]);};
  if(hi)for(const s of [1,-1]){for(const [a,b] of s>0?[[1.10,DOOR[0]-.03],[DOOR[1]+.03,6.72]]:[[1.10,6.72]]){wall(s,a,b,FL,1.390,cream,hide);wall(s,a,b,2.200,2.330,cream,hide);}wall(s,4.08,5.90,1.39,2.20,...wood);wall(s,1.36,1.63,1.39,2.20,cream,hide);wall(s,6.60,6.74,1.39,2.20,cream,hide);if(s<0)wall(s,3.90,4.08,1.39,2.20,...wood);wall(s,3.09,DOOR[0]-.03,1.39,2.20,cream,hide);}
  if(hi){face([1.10,3.4,6.72].map(d=>[-1,0,1].map(s=>z([s*.99,2.330,d]))),cream,cloth,D);face([FL,1.4,2.33].map(y=>[-1,0,1].map(s=>z([s*1.02,y,6.76]))),...wood,F);}
  // dash, wheel, two armchairs
  form(0,[[.560,1.60,1.10,1.310],[.620,1.86,1.06,1.350],[.960,1.92,1.02,1.330],[1.000,1.84,1.06,1.270]],rust,hide,{e:6,seg:22});
  twin(()=>{form(.520,[[1.420,.50,.86,1.040],[1.450,.56,.84,1.080],[1.900,.56,.84,1.060],[1.940,.52,.86,1.04]],sand,hide,{e:6,seg:16});form(.520,[[1.880,.46,.98,1.780],[1.920,.54,.96,1.820],[2.020,.54,.96,1.820],[2.060,.46,.98,1.780]],sand,hide,{e:6,seg:16});if(hi)for(const q of [-.30,.30])form(.520+q,[[1.480,.05,1.10,1.200],[1.500,.08,1.09,1.215],[1.860,.08,1.09,1.215],[1.880,.05,1.10,1.20]],rust,hide,{e:4,seg:10});drum([.520,.62,1.68],'y',[[.16,0],[.14,.02],[.06,.05],[.05,.24]],...chrome,pick(16,10,6,4));});
  {const o=[-.520,1.460,1.180],ax=[0,.62,.785],to=turned(z(o),ax),v=g.n,r0=.200;
   spin(g,(r,_,a)=>to(r0+.013*Math.cos(r*2*Math.PI),.013*Math.sin(r*2*Math.PI),a),range(pick(6,5,4,3),t=>[t,0]),pick(28,18,10,6),ink,gloss);
   if(hi)for(let j=0;j<3;j++){const a=j*2*Math.PI/3+Math.PI/2;g.tube([to(.012,-.010,a),to(r0,0,a)],.011,.008,{sides:5,c:steel,m:METAL,up:[0,1,0]});}
   for(let i=v;i<g.n;i++){const j=i*17;g.v[j+13]=o[0];g.v[j+14]=o[1];g.v[j+15]=dz(o[2]);g.v[j+16]=3;}
   rod([[o[0],1.440,1.160],[o[0],1.260,.940]],.026,ink,satin,pick(8,6,4,4));}
  if(hi){
   // left side: a settee by the long window, then the galley with a sink, a stove and cupboards over it; a bed across the tail
   if(close)form(-.740,[[2.260,.50,FL,1.020],[2.300,.56,FL,1.060],[3.060,.56,FL,1.060],[3.100,.50,FL,1.02]],rust,hide,{e:7,seg:14});form(-.980,[[2.260,.12,1.02,1.400],[2.300,.16,1.00,1.440],[3.060,.16,1.00,1.440],[3.100,.12,1.02,1.40]],rust,hide,{e:6,seg:12});
   box(-.770,(FL+1.180)/2,4.05,.540,1.180-FL,1.700,...wood);box(-.765,1.195,4.05,.580,.030,1.740,cream,enamel);box(-.920,1.960,4.55,.300,.420,.900,...wood);
   if(close){for(let j=0;j<4;j++){const d=3.42+j*.42;box(-.496,.900,d,.012,.440,.360,[.27,.12,.040],wood[1]);rod([[-.486,1.040,d-.05],[-.486,1.040,d+.05]],.007,...chrome,5);}
    form(-.760,[[3.560,.30,1.190,1.216],[3.580,.36,1.190,1.218],[3.900,.36,1.190,1.218],[3.920,.30,1.190,1.216]],steel,METAL,{e:6,seg:14});box(-.760,1.219,3.74,.260,.004,.230,ink,satin);rod([[-.960,1.21,3.74],[-.960,1.36,3.74],[-.840,1.38,3.74],[-.830,1.33,3.74]],.010,...chrome,7);
    box(-.760,1.216,4.42,.460,.012,.480,ink,gloss);for(const [x,d] of [[-.87,4.30],[-.65,4.30],[-.87,4.54],[-.65,4.54]])drum([x,1.222,d],'y',[[.070,0],[.070,.010],[.056,.012],[.052,.006],[.022,.006],[.020,.012],[.0005,.012]],coal,satin,hero?18:10);
    drum([-.650,1.234,4.54],'y',[[.080,0],[.086,.02],[.086,.12],[.078,.13],[.030,.155],[.012,.16],[.016,.18],[.0005,.185]],amber,enamel,hero?20:12);rod([[-.65,1.35,4.46],[-.65,1.46,4.50],[-.65,1.46,4.58],[-.65,1.35,4.62]],.007,ink,satin,5);
    form(.55,[[2.30,.50,1.20,1.228],[2.32,.56,1.20,1.232],[2.96,.56,1.20,1.232],[2.98,.50,1.20,1.228]],...wood,{e:8,seg:14});drum([.55,FL,2.64],'y',[[.16,0],[.14,.02],[.035,.05],[.035,.58]],...chrome,12);}
   form(0,[[5.900,1.80,.965,1.010],[5.930,1.90,.965,1.040],[6.700,1.90,.965,1.040],[6.740,1.80,.965,1.01]],sand,cloth,{e:9,seg:18});for(const x of [-.45,.45])form(x,[[6.440,.50,1.030,1.110],[6.480,.62,1.030,1.150],[6.660,.62,1.030,1.150],[6.700,.50,1.03,1.110]],cream,cloth,{e:3,seg:14});
   // a step in the doorway
   box(.880,.590,(DOOR[0]+DOOR[1])/2,.280,.060,DOOR[1]-DOOR[0]-.02,...chrome);
   for(const d of [DOOR[0],DOOR[1]])face([0,1].map(k=>K(4,DOOR[2],DOOR[3]).map(y=>z([flank(d,y)-k*.045,y,d]))),shut,satin,d===DOOR[0]?B:F);face([0,1].map(k=>[DOOR[0],DOOR[1]].map(d=>z([flank(d,DOOR[3])-k*.045,DOOR[3],d]))),shut,satin,D);
  }
  // wheels: a thin orange line on the tyre
  if(hi)for(const [k,c] of [[0,0],[1,-TANDEM],[1,TANDEM]]){const R=k?G.rR:G.rF,v=g.n;hoop(ctx,k,[[R-.050,.0010],[R-.052,.0070],[R-.082,.0070],[R-.084,.0010]],[.86,.20,.03],enamel,pick(28,18,10,6));if(c)for(let i=v;i<g.n;i++){g.v[i*17+2]+=c;g.v[i*17+15]+=c;}}

  // ==== the door: its skin round a slit of a window, the seal, a lining with a pocket, a handle ====
  // (glazing black as coal: a dark skin just behind every pane; the door's own is made with the door)
  const darken=from=>{const v=g.v,ix=g.i,map=new Map(),same=i=>v[i*17+9]===GLASS[0]&&v[i*17+11]===GLASS[2];for(let t=0,n=ix.length;t<n;t+=3){const q=[ix[t],ix[t+1],ix[t+2]];if(!q.every(i=>i>=from&&same(i)))continue;g.tri(...q.map(i=>{if(!map.has(i)){const o=i*17,r=v.slice(o,o+17);for(let k=0;k<3;k++){r[k]-=.007*r[k+3];r[6+k]=.006;}LENS.forEach((m,k)=>r[9+k]=m);for(const x of r)v.push(x);map.set(i,g.n++);}return map.get(i);}));}};
  darken(0);
  const mark=g.n;
  {const [a,b,c,e]=DOOR,[p,q,r,t]=WINDOWS[1],m=.006,ds=flat([a+m,...K(pick(5,3,1,1),a+m,p).slice(1),...K(pick(8,5,2,1),p,q),...K(pick(4,2,1,1),q,b-m)],.001),yy=flat([...K(pick(16,9,4,2),c+m,r),...K(pick(10,6,3,1),r,t),...K(pick(3,2,1,1),t,e-m)],.001);
   const leaf=(l,col,mat,n)=>{for(let j=1;j<yy.length;j++){const w=(yy[j-1]+yy[j])/2,cut=w>r&&w<t;for(const L of cut?[ds.filter(d=>d<=p+1e-6),ds.filter(d=>d>=q-1e-6)]:[ds])face([yy[j-1],yy[j]].map(y=>L.map(d=>z([flank(d,y)-l,y,d]))),col,mat,n);}};
   leaf(0,...P,O);if(hi)leaf(.042,cream,hide,N);
   face(K(pick(4,3,2,1),r,t).map(y=>[p,(p+q)/2,q].map(d=>z([flank(d,y)-.012,y,d]))),glass,GLASS,O);
   if(hi){const L=rounded([p+.004,q-.004,r+.004,t-.004],.055,pick(4,3,2,1));rod([...L,L[0]].map(([d,y])=>[flank(d,y)+.001,y,d]),.0165,ink,satin,pick(6,5,3,3));
    const E=rounded([a+m,b-m,c+m,e-m],.035,pick(3,2,1,1));rod([...E,E[0]].map(([d,y])=>[flank(d,y)-.012,y,d]),.013,shut,satin,pick(5,4,4,4));
    face([0,1].map(k=>[...E,E[0]].map(([d,y])=>z([flank(d,y)-k*.042,y,d]))),shut,satin,F);
    form(1.140,[[b-.170,.010,1.215,1.265],[b-.162,.018,1.205,1.275],[b-.068,.018,1.205,1.275],[b-.060,.010,1.215,1.265]],...chrome,{e:4,seg:10});
    for(const y of [.80,1.95])drum([flank(0,y)+.004,y,a+.010],'y',[[.013,-.05],[.013,.05]],...chrome,pick(8,6,4,4));}
   if(close){form(1.060,[[a+.12,.020,.70,.98],[a+.14,.045,.69,.99],[b-.16,.045,.69,.99],[b-.14,.020,.70,.98]],rust,hide,{e:7,seg:12});rod([[1.080,1.18,b-.20],[1.040,1.18,b-.19],[1.040,1.18,b-.08],[1.080,1.18,b-.07]],.010,...chrome,6);}
  }
  darken(mark);
  ctx.frame=[mark,g.n];
 },
 };
}

export function openers07f(){
 return {
 // The door in the right side swings out on its front edge.
 motorhome({g,G,frame:[a,b]}){const x=flank(0,1.2)+.004;for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=x;g.v[o+14]=1;g.v[o+15]=G.z0+DOOR[0]+.004;g.v[o+16]=8.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES07F,wheels:WHEELS07F,features:features07f,openers:openers07f};
