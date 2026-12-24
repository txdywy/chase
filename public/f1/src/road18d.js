// The bubble-topped show rod of the early sixties as the first castings of 1968 drew it, one of the 2018 Red Line
// Club releases: a shark's nose, an engine out in the open, one glass dome ahead of a hoop and a smaller one behind.
// Every panel is its own (road21forms.js). From photographs of the casting; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=3';
import {range,undress,bent,facing} from './road21forms.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const table=rows=>d=>{let k=1;while(k<rows.length-1&&d>rows[k][0])k++;const [a,p]=rows[k-1],[b,q]=rows[k];return mix(p,q,unit((d-a)/(b-a)));};

const AXLE=1.115,BASE=2.650,TAIL=4.700;
// The lower edge of the body behind the nose [distance from the nose, height]: an arch, the step of the sill at
// either end of a recess, the second arch, the undercut tail.
const HEM=[[.800,.306],...bent([[.815,.325],[.915,.715],[1.000,.742],[1.390,.742],[1.465,.690],[1.550,.262]],.07,3),[1.560,.245],[1.740,.245],...bent([[1.750,.250],[1.880,.490],[2.980,.505],[3.090,.262]],.06,2),[3.110,.250],[3.290,.250],...bent([[3.300,.262],[3.372,.735],[3.470,.812],[3.985,.808],[4.060,.730],[4.120,.420]],.10,3),[4.130,.405],[4.210,.415]],hem=table(HEM);
// The top edge of the flank: its height and how far out it stands; the deck along the middle.
const crest=table([[.29,.555],[.42,.610],[.62,.690],[.80,.762],[.95,.812],[1.10,.830],[1.40,.830],[1.75,.842],[2.12,.866],[2.60,.900],[3.16,.942],[3.37,.950],[3.52,.940],[3.68,.968],[3.85,.988],[4.00,.985],[4.21,.950]]);
const reach=table([[.29,.560],[.42,.622],[.62,.700],[.80,.765],[.95,.792],[1.10,.812],[1.40,.846],[1.75,.880],[2.30,.918],[2.90,.968],[3.20,.992],[3.40,.995],[3.55,.985],[3.75,1.000],[4.00,.998],[4.21,.985]]);
const deck=table([[1.05,.735],[1.40,.770],[1.72,.842],[2.12,.888],[2.60,.918],[3.16,.952],[3.36,.962],[3.90,.996],[4.21,.985]]);
const side=(d,h)=>{const c=crest(d),k=unit((c-h)/Math.max(.05,c-.50)),low=unit((.50-h)/.26);return reach(d)-.085*k**1.25-.020*low+.045*smooth(low*1.4)*Math.max(bell(d,1.65,.16),bell(d,3.20,.15));};
const bell=(d,m,r)=>smooth(1-Math.abs(d-m)/r+.35);
// The edge of the nose from above [half width, distance] and the height of its upper lip.
const PROW=[[0,0],[.15,.010],[.30,.055],[.42,.125],[.52,.225],[.60,.360],[.67,.520],[.73,.680],[.765,.800]];
const lipAt=(x,d)=>d<.29?mix(.500,.555,(x/.560)**2):crest(d);
// The tail from above, a blunt V [half width, distance, lower and upper edge].
const STERN=[[0,TAIL,.730,.905],[.27,4.668,.715,.908],[.53,4.590,.670,.915],[.78,4.430,.560,.930],[.940,4.262,.440,.944],[.985,4.210,.415,.946]];
// Domes: from the hoop (0) to the tip (1).
const FORE={e:3.170,f:2.050,w:.735,h:.448,p:2.7},AFT={e:3.345,f:3.950,w:.700,h:.415,p:1.75};
const wide=(D,t)=>D.w*Math.sqrt(Math.max(0,1-t**2.25)),HINGE=[0,.905,2.050];

export const SHAPES18D={
 silhouette:{
  // (the skin of the shared body is dropped again in features18d: every panel of this one is its own)
  front:AXLE,length:TAIL,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.10,
  shoulder:[.050,.045],sill:.330,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.10,.2,0,1],[.10,.2,0,1]],
  body:[[0,.560,.540,.560],[.90,.800,.790,.780],[1.80,.850,.836,.880],[3.20,.955,.942,.990],[3.90,.990,.980,.995],[TAIL,.900,.886,.800]],
  nose:[[.36,.01],[.46,0],[.53,.004]],tail:[[.40,.30],[.60,.10],[.84,.004]],sweep:[.120,.010],
  cabin:{open:{foot:[2.080,.50],top:[2.700,.50,1.250],bow:0,bare:true},a:2.080,b:2.700,c:3.17,d:3.60,base:.700,roof:.560,door:3.05,quarter:3.05,frit:.5},
  seat:2.88,trimming:['#e4e2d6','#c9c7bc'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,.300),floor:()=>.240,
 },
};
export const WHEELS18D={
 // the first redline wheel: five wedges in a bright face
 silhouette:{count:5,width:.0400,lip:.030,twist:0,caliper:'#1c1d20',dish:.012,polished:true,hub:true,taper:[.60,.95,1.45,2.05],cap:'#d9dcdf'},
};

export function features18d(kit){
 const {C,GLASS,LIGHT,LENS,CHROME,METAL,steel,rubber,enamel,grille,seal,tint,grid}=kit;
 const {shop,spin,turned}=clubTools(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.55,.03,.05),deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.020,.021,.023],line=[.50,.022,.012],RED=C(.24,.02,.70),chrome=[steel,CHROME],silver=[[.56,.57,.58],C(.34,.72,.30)],pale=[.62,.62,.57],sky=[.150,.260,.290];
 return {
 silhouette(ctx){
  const {g,G,hero,close,hi,far,paint,PAINT,dz,twin}=ctx,{rod,box,drum}=shop(ctx),P=[paint,PAINT],face=facing(g,grid);
  undress(g);
  const z=p=>[p[0],p[1],dz(p[2])],F=[0,0,-1],O=[1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0];
  const form=(x,rows,c,m,{e=4,seg=16}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?10:5,sub:hero?2:1,c,m});
  const cut=(a,b,q)=>range(Math.max(1,Math.round((b-a)/q*(hero?1.5:close?1:hi?.55:.12))),t=>mix(a,b,t));
  const wall=(d,h,l=0)=>z([side(d,h)+l,h,d]),lay=(d,x)=>{const c=crest(d),r=reach(d);return mix(mix(deck(d),c,smooth((x-.36)/(r-.44)))-.018*smooth(1-Math.abs(x-.50)/.16),mix(deck(d),c-.002,unit((x-.30)/(r-.30))**2.2),smooth((d-1.45)/.50));};
  // the top edge rolls over into the flank
  const roll=(d,x0,n)=>{const r=reach(d),c=crest(d);return [...range(n,t=>mix(x0,r-.045,t)).map(x=>[x,lay(d,x),d]),[r-.020,c-.004,d],[r-.006,c-.014,d],[r-.001,c-.030,d]].map(z);};
  const N=close?(hero?6:4):hi?3:1;
  const open=table([[1.04,.300],[1.12,.352],[1.58,.352],[1.72,.300]]);
  twin(()=>{
   // ---- nose: a flat middle plane that narrows to the engine, a hollow either side, a ridge out to the wheel ----
   const path=close?PROW.flatMap((p,i)=>i?[[mix(PROW[i-1][0],p[0],.5)+(i>3&&i<7?.006:0),mix(PROW[i-1][1],p[1],.5)-(i>3&&i<7?.006:0)],p]:[p]):hi?PROW:PROW.filter((_,i)=>[0,2,4,6,8].includes(i));
   const edge=x=>table(PROW.map(p=>[p[0],p[1]]))(x),COL=[[0,0],[.16,.19],[.310,.372],[.325,.392],[.385,.480],[.470,.640],[.545,.735]],S=hi?range(close?(hero?12:8):4,t=>t):[0,1];
   const top=(s,j)=>{const [a,b]=COL[j],x=mix(a,b,s),d=mix(edge(a),1.04,s),flat=lipAt(a,edge(a))+(.885-lipAt(a,edge(a)))*s+.012*(1-(a/.545)**2)*Math.sin(s*Math.PI);
    if(j<3)return z([x,flat,d]);const c=crest(Math.max(.29,d)),dip=(j===3?.35:j===4?1:.55)*.150*smooth(s*1.25);const h=t=>j<5?t:mix(t,c,j===5?.45:.96),q=.885-(j===3?.35:j===4?1:.55)*.150;return z([x,h(flat-dip)+(lay(1.04,b)-(j<5?q:mix(q,crest(1.04),j===5?.45:.96)))*smooth(s),d]);};
   for(const js of [[0,1,2],[2,3,4,5,6]])face(S.map(s=>js.map(j=>top(s,j))),...P,U);
   const out=[...(hi?range(close?7:4,t=>mix(.262,.800,t)):[.262,.80]),...(hi?[.88,.96]:[]),1.04];
   face(out.map(d=>{const s=unit((d-edge(.545))/(1.04-edge(.545))),[x,h]=top(s,6),r=reach(Math.max(.29,d)),e=table(PROW.slice(4).map(p=>[p[1],p[0]]))(d),q=d<.80?e:r,c=d<.29?lipAt(q,d):crest(d);return [z([x,h,mix(edge(.545),1.04,s)]),z([mix(x,q,.6),mix(h,c,.8)+.004,d]),z([q-.010,c-.004,d]),z([q-.001,c-(d<.29?.006:.022),d])];}),...P,U);
   // the lip: a thin shadow line, then a rolled edge of the body's colour down to the chin
   const ways=path.map((p,i)=>{const a=path[Math.max(0,i-1)],b=path[Math.min(path.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return i?[(b[1]-a[1])/l,-(b[0]-a[0])/l]:[0,-1];});
   const at=(i,l,f,h0=.300)=>{const [x,d]=path[i],[u,v]=ways[i],h=lipAt(x,d);return z([Math.max(0,x+u*l),mix(h,h0,f),d+v*l]);};
   const LIP=far?[[0,0],[.030,.45],[-.05,1]]:hi?[[0,0],[.006,.05],[-.004,.10],[-.004,.13],[.020,.20],[.034,.36],[.034,.55],[.016,.80],[-.020,.95],[-.090,1]]:[[0,0],[.024,.25],[.030,.60],[-.05,1]];
   const fade=i=>1-smooth((path[i][1]-.50)/.28);
   face(LIP.map(([l,f])=>path.map((_,i)=>at(i,l*(l>0?fade(i):1)-(l<-.03&&i===path.length-1?.02:0),f))),...P,[.2,-.05,-1]);
   if(close)face([[-.001,.095],[-.001,.135]].map(([l,f])=>path.slice(0,-3).map((_,i)=>at(i,l,f))),deep,satin,F);
   // the lamps are only bulges in the lip's lower edge
   if(hi){const [x,d,r]=[.470,.170,.118];face(range(close?7:4,t=>{const a=t*Math.PI*.56;return range(close?14:8,q=>{const b=q*2*Math.PI;return z([x+r*1.12*Math.sin(a)*Math.cos(b)+.15*r*Math.cos(a),.357+r*.74*Math.sin(a)*Math.sin(b),d+.022+r*.40-r*Math.cos(a)*.90+.75*r*Math.sin(a)*Math.cos(b)]);});}),...P,F);}
   face([.09,.45,.80].map(d=>[0,.35,.70].map(x=>z([x,.299-.02*(d>.4),Math.max(d,edge(x)+.105)]))),ink,satin,D);
   face([.300,.54].map(h=>[.30,.74].map(x=>z([x,h,.805]))),ink,satin,B);
   // ---- flank ----
   const Ds=[...new Set([...(far?[.80,.915,1.39,1.55,1.74,1.88,2.98,3.09,3.30,3.40,4.05,4.13,4.21]:HEM.map(p=>p[0]).filter((_,i)=>close||!(i%2)||i<1)),...(far?[]:cut(1.95,2.95,.26)),4.21])].sort((a,b)=>a-b).filter((d,i,a)=>!i||d-a[i-1]>.004);
   face(Ds.map(d=>{const a=hem(d),b=crest(d)-.030;return (hi?[0,.10,.30,.55,.80,1]:[0,.5,1]).map(t=>mix(a,b,t)).map(h=>wall(d,h));}),...P,O);
   // a rolled edge round the openings and along the sill
   if(hi)face(Ds.map(d=>{const h=hem(d);return [[0,0],[.007,-.004],[.004,-.013],[-.030,-.012]].map(([l,o])=>z([side(d,h)+l,h+o,d]));}),...P,[.6,-.8,0]);
   // ---- deck: past the engine, round the domes, over the back wheels ----
   face([1.04,...cut(1.12,1.58,.16),1.72].map(d=>roll(d,open(d),N)),...P,U);
   const T=close?(hero?[0,.10,.22,.35,.48,.60,.71,.80,.87,.93,.97,.992,1]:[0,.2,.4,.6,.76,.87,.95,.988,1]):hi?[0,.3,.6,.83,.95,1]:[0,.7,1];
   face([[3.36,.60],...T.map(t=>[mix(FORE.e,FORE.f,t),wide(FORE,t)]),[1.94,0],[1.83,0],[1.72,0]].map(([d,x])=>roll(d,x,N)),...P,U);
   face([...T.map(t=>[mix(AFT.e,AFT.f,t),wide(AFT,t)]),[4.08,0]].map(([d,x])=>roll(d,x,N)),...P,U);
   // the rim the glass stands on
   if(hi)face(T.map(t=>{const d=mix(AFT.e,AFT.f,t),w=wide(AFT,t);return [[.004,.002],[-.006,.014],[-.020,.010]].map(([o,l])=>z([Math.max(0,w+o),lay(d,Math.max(0,w))+l,d]));}),coal,seal,U);
   // ---- the hoop between the domes, wide at its feet ----
   const M=close?(hero?20:12):hi?7:4,ring=(q,o)=>{const a=q*Math.PI/2,x=.735*Math.cos(a),y=.948+.440*Math.sin(a)**.92;if(o<=0)return [x+o,y+o*Math.sin(a)];
    const OUT=[[0,1.440],[.17,1.437],[.33,1.405],[.50,1.322],[.66,1.205],[.79,1.090],[.90,1.004],[.984,.946]],k=(1-q)*(OUT.length-1),i=Math.min(OUT.length-2,Math.floor(k));return mix2(OUT[i],OUT[i+1],k-i);},mix2=(a,b,t)=>a.map((v,k)=>mix(v,b[k],t));
   const A0=q=>mix(3.150,3.205,smooth(q*1.6)),A1=q=>mix(3.440,3.330,smooth(q*1.8));
   face(range(M,q=>{const i=ring(q,0),o=ring(q,1),a=A0(q),b=A1(q),n=mix2(i,o,.80);return [[...i,a+.012],[...mix2(i,o,.12),a],[...n,a],[...mix2(i,o,.96),a+.012],[...o,a+.034],[...o,b-.034],[...mix2(i,o,.96),b-.012],[...n,b],[...mix2(i,o,.12),b],[...i,b-.012]].map(z);}),...P,[.4,1,0]);
   face(range(M,q=>[A0(q)+.012,A1(q)-.012].map(d=>z([...ring(q,0),d]))),...P,[-.4,-1,0]);
   // ---- tail: the deck runs out in a blunt V with a red line along it; dark underneath ----
   const tail=(u,k)=>{const x=u*(reach(4.08)-.045),e=table(STERN.map(q=>[q[0]/.985,k===3?q[3]:q[k]]))(u);return k===0?x:e;},rear=close?[0,.14,.274,.40,.538,.67,.79,.88,.954,1]:hi?[0,.274,.538,.79,.954,1]:[0,.538,.954,1];
   const rim=(u,t)=>{const x0=u*(reach(4.08)-.045),x1=u*.965,e=table(STERN.map(q=>[q[0]/.985,q[1]]))(u)-.030,h1=table(STERN.map(q=>[q[0]/.985,q[3]]))(u);return [mix(x0,x1,t),mix(lay(4.08,x0),h1,t)+.012*Math.sin(t*Math.PI)*(1-u),mix(4.08,e,t)];};
   face((hi?[0,.3,.6,.85,1]:[0,1]).map(t=>rear.map(u=>z(rim(u,t)))),...P,U);
   face((hi?[0,1]:[0,1]).map(k=>range(hi?3:1,t=>{const d=mix(4.08,4.180,t);return k?[[reach(d)-.002,crest(d)-.030,d+.030*t]]:[[...rim(1,t)]];}).map(q=>z(q[0]))),...P,[.6,.8,0]);
   face((hi?[[-.030,0],[-.008,-.008],[0,-.030],[.004,-.10],[0,-.5],[-.012,-1],[-.040,-1.03]]:[[-.030,0],[0,-.05],[0,-1]]).map(([o,f])=>rear.map(u=>{const at=k=>table(STERN.map(q=>[q[0]/.985,q[k]]))(u),t0=at(3),b0=at(2);return z([u*.985+o*u*.7,t0+(t0-b0)*f,at(1)+o]);})),...P,B);
   if(hi)face([.80,.86,.92].map(t=>rear.filter(u=>u<.56).map(u=>{const q=rim(u,t);return z([q[0],q[1]+.0030,q[2]]);})),[.50,.012,.012],LIGHT,U);
   face([0,1].map(t=>rear.map(u=>{const at=k=>table(STERN.map(q=>[q[0]/.985,q[k]]))(u);return z(t?[u*.95,at(2)-.012,at(1)-.045]:[u*.86,.360,4.12]);})),ink,satin,[0,-1,.5]);
   // ---- chassis: black below the recess, a silver box in it, the wells ----
   face([1.50,3.34].map(d=>[.185,.53].map(h=>z([d<2?.720:.800,h,d]))),ink,satin,O);face([1.50,3.34].map(d=>[0,d<2?.720:.800].map(x=>z([x,.185,d]))),ink,satin,D);
   face([1.50,3.34].map(d=>[.72,.90].map(x=>z([x,.525,d]))),ink,satin,D);
   {const q=close?bent([[1.905,.300],[1.915,.455],[2.955,.468],[3.010,.440],[2.965,.312],[1.905,.300]],.05,3):[[1.905,.300],[1.915,.455],[2.985,.468],[2.965,.312],[1.905,.300]],m=[2.44,.384];
    if(far)face([[1.91,.30],[1.91,.46]].map(([,h])=>[1.91,2.97].map(d=>z([.790+.045*(d-1.91),h,d]))),...silver,O);
    else face([[1,-.050],[1,.030],[.975,.044],[.55,.046],[.01,.046]].map(([k,l])=>q.map(([d,h])=>{const D0=m[0]+(d-m[0])*(k<1?1-(1-k)*(k>.9?.35:1):1);return z([.712+.056*(D0-1.90)+l,m[1]+(h-m[1])*k,D0]);})),...silver,O);}
   for(const [a,b] of [[.800,1.560],[3.290,4.131]]){const list=HEM.filter(p=>p[0]>=a&&p[0]<=b).filter((_,i,l)=>close||!(i%3)||i===l.length-1);
    face(list.map(([d,h])=>[side(d,h)-.028,.80,.54].map((x,i)=>z([x,Math.min(h-.010,i>1&&d<2?.640:1,i&&d<2?.690:1),d]))),coal,satin,D);face(list.map(([d,h])=>[.20,Math.min(h-.010,d<2?.640:1)].map(y=>z([.542,y,d]))),deep,hide,O);face([.20,.36].map(y=>[.54,.84].map(x=>z([x,y,b-.012]))),deep,hide,F);face([.20,.34].map(y=>[.54,.80].map(x=>z([x,y,a+.012]))),deep,hide,B);}
   if(hi)for(const [s,r] of [[AXLE,G.rF],[AXLE+BASE,G.rR]])drum([.62,r,s],'x',[[.050,-.60],[.050,-.02],[.100,.02],[.100,.08]],ink,gloss,close?14:6);
   // ---- seams ----
   if(close)for(const d of [2.300,3.110])face([-.004,.004].map(o=>[.52,.62,.74,crest(d)-.032].map(h=>wall(d+o,h,.0016))),tint(paint,.16),seal,O);
   // ---- cockpit ----
   if(hi){
    const w=d=>wide(FORE,unit((FORE.e-d)/(FORE.e-FORE.f)));
    face([2.10,2.45,2.80,3.17,3.36].map(d=>[.36,.66,lay(d,.6)].map(h=>z([Math.max(.12,Math.min(.60,w(Math.min(d,3.1))-.02)),h,d]))),deep,hide,[-1,0,0]);
    face([2.10,3.36].map(d=>[0,.60].map(x=>z([x,.360,d]))),deep,hide,U);
    face([[.62,2.36],[.86,2.30],[.930,2.32],[.945,2.24],[.900,2.06]].map(([h,d])=>[0,.24,w(d)-.03].map(x=>z([Math.max(0,x),h,d]))),coal,satin,[0,.6,1]);
    form(.300,[[2.520,.36,.400,.500],[2.550,.43,.390,.560],[2.900,.43,.390,.540],[2.980,.40,.400,.530]],pale,hide,{e:3.4,seg:18});
    form(.300,[[2.900,.36,.460,.900],[2.930,.43,.440,1.010],[3.040,.43,.440,1.050],[3.110,.38,.460,1.020]],pale,hide,{e:3.6,seg:18});
    if(close)for(let j=-3;j<4;j++)rod([[.300+j*.052,.580,2.60],[.300+j*.052,.562,2.86],[.300+j*.050,.720,2.916],[.300+j*.046,.990,2.945]],.0060,tint(pale,.62),hide,5);
    face([3.16,3.60,4.02].map(d=>[0,.30,.56].map(x=>z([x*(d>3.7?.35:1),mix(.930,.970,(d-3.16)/.86),d]))),coal,hide,U);
    form(0,[[2.340,.13,.36,.840],[2.500,.14,.36,.660],[3.000,.14,.36,.640],[3.060,.12,.36,.630]],coal,satin,{e:6,seg:12});
   }
   // ---- the hole for the engine ----
   face([1.04,1.12,1.35,1.58,1.72].map(d=>[lay(d,open(d)),.62,.44].map(h=>z([open(d),h,d]))),...P,[-1,0,0]);
   face([1.04,1.72].map(d=>[0,.36].map(x=>z([x,.445,d]))),deep,satin,U);
   face([.44,.842].map(h=>[0,.30].map(x=>z([x,h,1.722]))),coal,satin,F);face([.44,.60,.820].map(h=>[0,.205,.30].map(x=>z([x,x>.25?Math.min(h,.70):h,1.038]))),ink,satin,B);
   // ---- the engine, plated all over ----
   if(hi){
    form(.262,[[1.060,.14,.655,.785],[1.080,.18,.640,.815],[1.640,.18,.640,.815],[1.660,.14,.655,.785]],...chrome,{e:3.2,seg:16});
    for(let j=0;j<(close?8:4);j++){const d=1.120+j*(close?.068:.150);form(.268,[[d-.014,.17,.66,.822],[d-.010,.19,.65,.834],[d+.010,.19,.65,.834],[d+.014,.17,.66,.822]],...chrome,{e:3.2,seg:close?12:6});}
    // four pairs of square trumpets, fluted, a taller pair at the front
    for(let j=0;j<4;j++){const d=1.160+j*.140,H=[1.200,1.075,1.062,1.050][j];
     form(.066,[[d-.052,.080,.84,H-.020],[d-.046,.092,.84,H],[d+.046,.092,.84,H],[d+.052,.080,.84,H-.020]],...chrome,{e:8,seg:12});
     if(close)for(const y of [.905,.965,1.025])form(.066,[[d-.060,.106,y,y+.024],[d+.060,.106,y,y+.024]],...chrome,{e:8,seg:10});
     if(close)face([d-.034,d+.034].map(q=>[.036,.098].map(x=>z([x,H+.0015,q]))),deep,satin,U);
     if(close)rod(bent([[.060,.900,d],[.150,.930,d],[.225,.800,d+.010]],.05),.0095,...chrome,6);
     if(hero)rod(bent([[.330,.700,d],[.420,.690,d+.02],[.450,.600,d+.05],[.440,.470,d+.12]],.07),.024,...chrome,9);}
   }else face([[.34,.66],[.30,.82],[.10,.84],[.09,1.14],[0,1.15]].map(([x,h])=>[1.09,1.64].map(d=>z([x,h,d]))),...chrome,[.4,1,0]);
  });
  if(hi){
   form(0,[[1.070,.34,.450,.740],[1.090,.38,.440,.800],[1.640,.38,.440,.800],[1.660,.34,.450,.740]],...chrome,{e:4,seg:16});
   form(0,[[1.090,.22,.760,.862],[1.110,.26,.750,.880],[1.640,.26,.750,.880],[1.655,.22,.760,.862]],...chrome,{e:5,seg:14});
   // the drive's cover, a peaked plate ahead of the trumpets
   form(0,[[1.050,.19,.700,.985],[1.062,.21,.690,1.000],[1.090,.21,.690,1.000],[1.100,.19,.700,.985]],...chrome,{e:2.6,seg:18});
   if(close)for(const [y,r] of [[.760,.060],[.905,.044]])drum([0,y,1.052],'z',[[.0005,-.022],[r*.6,-.022],[r,-.014],[r,.004]],...chrome,20);
   tag(ctx,.808,G.z0+4.706,1,'BUBBLE 5',[.012,.012,.013],[.86,.86,.84],.230,.076);
  }
  // the hoop's foot plate, redlines
  for(const k of [0,1]){const r=k?G.rR:G.rF;hoop(ctx,k,[[r*.775,.0015],[r*.775,.0060],[r*.815,.0055],[r*.815,.0005]],line,RED,close?(hero?48:28):14);}
  // ---- steering wheel ----
  if(hi){
   const v=g.n,wx=-.300,wy=.955,wd=2.480,at=turned([wx,wy,dz(wd)],[0,.40,1]),n=hero?36:close?18:9;
   g.tube(range(n,t=>at(.150,0,t*2*Math.PI)),.0120,.0120,{sides:close?6:4,c:pale,m:gloss,up:[0,0,1]});
   for(const a of [Math.PI*.06,Math.PI*.94,-Math.PI/2])grid(g,[.02,.145].map(r=>[-.013,.013].map(w=>at(Math.hypot(r,w),.002,a+Math.atan2(w,r)))),steel,METAL);
   spin(g,at,[[.040,-.010],[.038,.012],[.0005,.018]],close?14:6,...chrome);
   for(let i=v;i<g.n;i++){const o=i*17;g.v[o+13]=wx;g.v[o+14]=wy;g.v[o+15]=dz(wd);g.v[o+16]=3;}
   if(close)rod([[wx,wy-.01,wd-.02],[wx,.86,2.28]],.018,ink,satin,8);
   if(close)for(const [x,r] of [[-.40,.030],[-.30,.040],[-.20,.030],[.16,.030],[.28,.030]]){const q=turned(z([x,.895,2.312]),[0,.10,1]);spin(g,q,[[r*1.14,-.006],[r*1.12,.006],[r,.008]],14,...chrome);spin(g,q,[[r,.004],[.0005,.005]],12,[.55,.60,.62],enamel);}
  }
  // ==== the glass: the small dome is fixed, the large one a part of its own ====
  const arcs=close?(hero?40:18):hi?10:6,Q=close?(hero?[0,.06,.14,.24,.35,.47,.59,.70,.80,.88,.94,.98,.999]:[0,.12,.28,.45,.62,.78,.90,.97,.999]):hi?[0,.3,.6,.85,.999]:[0,.6,.999];
  const dome=(D,t,a)=>{const w=wide(D,t),d=mix(D.e,D.f,t),x=w*Math.cos(a);return z([x,lay(d,Math.min(w,.6))+.010+D.h*(1-t**D.p)*Math.sin(a)**.92,d]);};
  face(Q.map(t=>range(arcs,q=>dome(AFT,t,q*Math.PI))),sky,GLASS,[0,1,.6]);
  const from=g.n;
  face(Q.map(t=>range(arcs,q=>dome(FORE,t,q*Math.PI))),sky,GLASS,[0,1,-.6]);
  if(hi){
   // its painted frame with a bright bead: along the deck on both sides, and over the arch at the back
   const R=(hero?range(24,t=>1-(1-t)**1.8):close?range(12,t=>1-(1-t)**1.8):range(6,t=>1-(1-t)**1.8)),foot=(t,s)=>{const w=wide(FORE,t),d=mix(FORE.e,FORE.f,t);return z([s*w,lay(d,Math.min(w,.6))+.010,d]);};
   g.tube([...R.map(t=>foot(t,1)),...R.slice(0,-1).reverse().map(t=>foot(t,-1))],.0085,.0085,{sides:close?6:4,c:steel,m:CHROME,up:[0,1,0]});
   if(hero)for(const rail of [[...R.map(t=>foot(t,1)),...R.slice(0,-1).reverse().map(t=>foot(t,-1))].map(([x,y,q])=>[x*1.012,y-.004,q])])g.tube(rail,.0150,.0110,{sides:8,c:paint,m:PAINT,up:[0,1,0]});
   g.tube(range(arcs,q=>dome(FORE,.006,q*Math.PI)),.0085,.0085,{sides:close?6:4,c:steel,m:CHROME,up:[0,0,1]});
   if(close)for(const s of [-1,1])form(s*.150,[[2.035,.05,.885,.905],[2.045,.06,.885,.915],[2.110,.06,.885,.915],[2.120,.05,.885,.905]],...chrome,{e:4,seg:10});
  }
  // (strips that meet lie on one surface, so their normals are taken from it rather than from each strip)
  for(let i=0;i<g.n;i++){const o=i*17,x=Math.abs(g.v[o]),d=g.v[o+2]-G.z0;if(g.v[o+9]!==PAINT[0]||d<1.05||x>reach(d)-.040||g.v[o+4]<.25||Math.abs(g.v[o+1]-lay(d,x))>.0016)continue;
   const e=.012,n=[-(lay(d,x+e)-lay(d,Math.max(0,x-e)))/(x+e-Math.max(0,x-e))*Math.sign(g.v[o]||1),1,-(lay(d+e,x)-lay(d-e,x))/(2*e)],l=Math.hypot(...n);for(let k=0;k<3;k++)g.v[o+3+k]=n[k]/l;}
  ctx.frame=[from,g.n];
 },
 };
}

export function openers18d(){
 return {
 // The dome tips forward about its tip, as on the car itself (the casting's is fixed).
 silhouette({g,G,frame:[a,b]}){
  for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=HINGE[1];g.v[o+15]=G.z0+HINGE[2];g.v[o+16]=7.5;}
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES18D,wheels:WHEELS18D,features:features18d,openers:openers18d};
