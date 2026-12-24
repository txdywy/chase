// The six-wheeled recovery truck of the 2019 Red Line Club releases: a riveted cab of the thirties, a chain case and
// plated plumbing behind it, a jib over the bed. From photographs of the casting; no scans, third-party meshes or
// badges, and the haulier named on its doors is invented.
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=3';
import {range,undress,bent,facing,rounded,holed} from './road21forms.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),mix=(a,b,t)=>a+(b-a)*t;

// Distances run back from the bumper. Half widths of cab and wings; ends of the cab; axles; the jib's pin.
const W=.660,WING=1.080,FACE=1.340,BACK=2.470,AXLE=.667,REAR=4.726,TANDEM=.5285,PIN=[1.900,3.500];
const HEM=1.130,SILL=1.780,EAVE=2.330;
// The outline of the front wings and of the bed over the rear wheels: outer edge, and the edge of the opening in it.
const FRONT=[[[.095,1.010],[.190,1.180],[1.190,1.215],[1.385,.340]],[[.165,1.010],[.238,1.105],[1.112,1.130],[1.285,.340]]];
const BED=[[[3.545,.170],[3.690,1.100],[6.030,1.100],[6.290,.520]],[[3.655,.170],[3.775,.960],[5.975,.960],[6.195,.520]]];

export const SHAPES19={
 steampunk:{
  // (the skin of the shared body is dropped again in features19: every panel of this one is its own)
  front:AXLE,length:6.460,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.28,
  shoulder:[.050,.045],sill:.500,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.10,.2,0,1],[.10,.2,0,1]],
  body:[[0,1.640,1.630,1.040],[1.40,1.640,1.630,1.060],[2.72,1.640,1.630,1.060],[6.460,.940,.930,1.060]],
  nose:[[.60,.01],[1.20,0],[1.60,.004]],tail:[[.52,.01],[.75,0],[.90,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[1.300,.70],top:[1.365,.70,1.985],bow:0,bare:true},a:1.300,b:1.360,c:2.420,d:2.470,base:.840,roof:.800,door:1.40,quarter:2.20,frit:.5},
  seat:2.10,trimming:['#3a2a1e','#2a2422'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,.500),floor:()=>.510,
 },
};
export const WHEELS19={
 // black five-spokes in gilt rims
 steampunk:{count:5,width:.0420,lip:.030,twist:0,dish:.060,hub:true,tone:'#141518',taper:[1.30,1.0,.92,1.15],caliper:'#33363a',cap:'#8d9094'},
};

export function features19(kit){
 const {C,GLASS,LIGHT,LENS,METAL,grey,glass,enamel,tint,grid}=kit;
 const {shop,letters,stud,spin,turned}=clubTools(kit),{hoop,coil}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.55,.03,.05),plated=C(.17,.90,.45),gilt=C(.24,.88,.35),deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.020,.021,.023];
 const cream=[.80,.77,.66],amber=[.90,.30,.02],clear=[.80,.82,.84],scarlet=[.60,.016,.012],oxblood=[.150,.010,.012],leather=[.115,.050,.022];
 const bright=[[.76,.76,.77],plated],silver=[[.56,.57,.59],C(.30,.72,.35)],gold=[[.80,.52,.13],gilt];
 return {
 steampunk(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,dz,twin}=ctx,{rod,box,drum}=shop(ctx),P=[paint,PAINT],shade=tint(paint,.30),face=facing(g,grid);
  undress(g,TANDEM);
  const F=[0,0,-1],O=[1,0,0],I=[-1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0],z=p=>[p[0],p[1],dz(p[2])];
  const form=(x,rows,c,m,{e=4,seg=16,sub=hero?2:1}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?10:5,sub,c,m});
  const steps=(a,b,q)=>range(Math.max(1,Math.round((b-a)/q*(hero?1.5:close?.65:.5))),t=>mix(a,b,t)),pick=(a,b,c,d)=>hero?a:close?b:hi?c:d;
  // A box with eased edges: [x0, x1, y0, y1, d0, d1].
  const crate=([x0,x1,y0,y1,d0,d1],c,m,r=.012)=>{const cx=(x0+x1)/2,w=x1-x0;if(!hero)return g.box(cx,(y0+y1)/2,dz((d0+d1)/2),w,y1-y0,d1-d0,c,m);form(cx,[[d0,w-r*2,y0+r,y1-r],[d0+r,w,y0,y1],[d1-r,w,y0,y1],[d1,w-r*2,y0+r,y1-r]],c,m,{e:14,seg:12,sub:1});};
  // A plate standing along the car between two lines of [distance, height], with its rims: outer face at x1, inner at x0.
  const web=(a,b,x0,x1,c,m,{inner=true,rims=true}={})=>{
   face([a,b].map(l=>l.map(([d,y])=>z([x1,y,d]))),c,m,O);if(inner)face([a,b].map(l=>l.map(([d,y])=>z([x0,y,d]))),c,m,I);
   if(rims)for(const [l,o] of [[a,b],[b,a]])for(let i=1;i<l.length;i++){const [p,q]=[l[i-1],l[i]],n=[0,(p[1]+q[1])/2-(o[i-1][1]+o[i][1])/2,(p[0]+q[0])/2-(o[i-1][0]+o[i][0])/2];face([x0,x1].map(x=>[p,q].map(([d,y])=>z([x,y,d]))),c,m,n);}
  };
  // Bolt heads: along the car at x facing out; on top at height y; on a face across the car.
  const R=pick(6,4,4,4),side=(x,d,y,c=paint,m=PAINT,r=.0125)=>stud(g,(u,v,l)=>z([x+l,y+v,d-u]),0,0,r,c,m,R),up=(x,y,d,c=paint,m=PAINT,r=.012)=>stud(g,(u,v,l)=>z([x+u,y+l,d+v]).map((q,k)=>q),0,0,r,c,m,R);
  const fore=(x,y,d,c=paint,m=PAINT,r=.012)=>stud(g,(u,v,l)=>z([x-u,y+v,d-l]),0,0,r,c,m,R);
  // A pipe with collars at its bends.
  const pipe=(pts,r,c,m,{q=.07,collars=hero,sides}={})=>{
   rod(far?pts:bent(pts,q,pick(3,2,1,1)),r,c,m,Math.min(sides||10,pick(10,6,4,4)));
   if(collars)for(let i=1;i<pts.length;i++){const [a,b]=[pts[i-1],pts[i]],l=Math.hypot(...a.map((v,k)=>b[k]-v));if(l<q*2.6)continue;for(const t of [q*1.05/l,1-q*1.05/l]){const o=a.map((v,k)=>mix(v,b[k],t));spin(g,turned(z(o),a.map((v,k)=>b[k]-v+(k?0:1e-5))),[[r,-.014],[r*1.28,-.012],[r*1.28,.012],[r,.014]],pick(10,8,5,4),c,m);}}
  };

  // ==== chassis: rails, axles, springs ====
  twin(()=>{
   crate([.330,.430,.560,.760,.420,6.020],ink,gloss);
   for(const [a,x] of [[AXLE,.700],[REAR-TANDEM,.700],[REAR+TANDEM,.700]]){
    if(close)drum([.40,G.rF,a],'x',[[.060,-.40],[.060,.10],[.130,.14],[.130,.26]],ink,gloss,pick(14,8,6,5));
    if(hi)form(.500,[[a-.380,.080,.590,.615],[a-.14,.090,.520,.575],[a+.14,.090,.520,.575],[a+.380,.080,.590,.615]],coal,satin,{e:5,seg:8});
   }
   if(hero)coil(ctx,[.560,.640,.520],.440,.060,6,.013,gold[0],gilt);
  });
  if(close)rod([[0,.520,1.6],[0,.450,4.10]],.050,coal,gloss,pick(12,8,5,4));
  if(close)for(const a of [REAR-TANDEM,REAR+TANDEM])g.lathe([0,G.rF,dz(a)],[[.05,-.19],[.14,-.11],[.170,0],[.14,.11],[.05,.19]],{segs:pick(18,10,8,8),c:coal,m:gloss});
  // engine block and gearbox, seen between the pipes
  crate([-.34,.34,.44,1.10,.60,2.60],ink,satin);if(hi)crate([-.50,.50,.70,1.10,2.50,3.52],coal,satin);

  // ==== wings and bed ====
  const arch=([out,inn],x0,skirt)=>{
   const n=out.length;
   face([out,inn].map(l=>l.map(([d,y])=>z([WING,y,d]))),...P,O);
   for(let i=1;i<n;i++){
    const [a,b]=[out[i-1],out[i]],nrm=[0,b[0]-a[0],-(b[1]-a[1])];
    face([a,b].map(([d,y])=>[x0,mix(x0,WING,.6),WING-.012].map(x=>z([x,y,d]))),...P,nrm);
    const [p,q]=[inn[i-1],inn[i]];
    face([p,q].map(([d,y])=>[x0,WING].map(x=>z([x,y,d]))),ink,satin,nrm.map(v=>-v));
    if(close)face([a,b].map(([d,y])=>[z([WING-.012,y,d]),z([WING+.004,y+.006*nrm[1]/Math.hypot(...nrm),d+.006*nrm[2]/Math.hypot(...nrm)]),z([WING+.004,mix(y,mix(p[1],q[1],.5),.10),d])]),...P,[1,.3,0]);
   }
   for(const i of [0,n-1])face([out[i],inn[i]].map(([d,y])=>[x0,WING].map(x=>z([x,y,d]))),...P,D);
   if(skirt)face([out,inn].map(l=>l.map(([d,y])=>z([x0,y,d]))),ink,satin,I);
  };
  twin(()=>{
   arch(FRONT,.560,true);arch(BED,0,false);
   // inside walls of the wings
   if(hi)face([[.20,1.00],[1.15,1.00]].map(([d,y])=>[.70,1.13].map(v=>z([.540,v,d]))),ink,satin,O);
   if(close){
    // rivets round the bed and along the wings' inner edges, a raised strip each side of the bed
    for(const d of steps(3.76,5.96,.105))up(WING-.055,1.100,d);
    for(const y of steps(.27,1.00,.12)){const t=(y-.17)/.93;stud(g,(u,v,l)=>z([WING-.06+u,y+v,mix(3.545,3.690,t)-l]),0,0,.012,...P,R);}
    for(const x of steps(.10,.95,.12)){up(x,1.100,5.985);up(x,1.100,3.735);}
    for(const t of steps(.06,.94,.11)){up(.605,mix(1.180,1.215,t),mix(.19,1.19,t));}
    for(const t of steps(.10,.94,.16))side(WING,mix(1.337,1.150,t),mix(.34,1.17,t),...P,.011);
    for(const t of steps(.10,.94,.15))side(WING,mix(3.600,3.730,t),mix(.17,1.03,t),...P,.011);
   }
   // tail plate: two round lamps and a lip
   {const at=(x,t,l=0)=>{const h=Math.hypot(.58,.26);return z([x,mix(1.100,.520,t)+l*.26/h,mix(6.030,6.290,t)+l*.58/h]);},ax=[0,.26,.58];
    if(hi){spin(g,turned(at(.860,.50),ax),[[.066,-.004],[.066,.018],[.054,.024],[.050,.012]],pick(22,12,8,6),...gold);spin(g,turned(at(.860,.50),ax),[[.052,.010],[.030,.022],[.0005,.026]],pick(18,10,8,6),scarlet,LIGHT);}
    else face([.40,.60].map(t=>[.80,.92].map(x=>at(x,t,.004))),scarlet,LIGHT,B);
    if(close)for(const x of steps(.06,.70,.13))for(const t of [.10,.90])stud(g,(u,v,l)=>at(x-u,t-v/.636,l),0,0,.011,...P,R);}
  });

  // ==== bumper: a flat riveted plate with raked ends, a blank plate on it ====
  const beam=(s,y,l=0)=>{const a=Math.abs(s),k=unit((a-.460)/.520);return z([s,y+.055*k*(y<.6?1:-.25),.012+k*.215-l]);};
  twin(()=>{
   const X=[0,.460,.980],Y=[.440,.455,.785,.800];
   face(Y.map((y,i)=>X.map(x=>beam(x,y,i===0||i===3?-.012:0))),...silver,F);face([.44,.80].map(y=>X.map(x=>beam(x,y,-.050))),grey,METAL,B);
   face([0,.05].map(l=>X.map(x=>beam(x,.80,-l))),...silver,U);face([0,.05].map(l=>X.map(x=>beam(x,.44,-l))),...silver,D);face([.44,.80].map(y=>[-.05,-.01].map(l=>beam(.980,y,l))),...silver,O);
   if(hi)crate([.300,.400,.560,.700,.050,.460],ink,gloss);
   if(close){
    for(const x of steps(.045,.430,.075))for(const y of [.475,.765])stud(g,(u,v,l)=>beam(x-u,y+v,l),0,0,.0125,...bright,R);
    for(const x of close&&!hero?[.560,.900]:[.490,.610,.730,.850,.950])for(const y of [.500,.760])stud(g,(u,v,l)=>beam(x-u,y+v,l),0,0,.0125,...bright,R);
    face([[.545,0],[.550,.007],[.690,.007],[.695,0]].map(([y,l])=>[0,.350,.356].map((x,i)=>beam(x,y,i>1?0:l))),...silver,F);
    for(const y of [.570,.670])stud(g,(u,v,l)=>beam(.330-u,y+v,.007+l),0,0,.008,...bright,R);
   }
  });
  // the gilt compressor behind it, with its red cap
  if(hi){
   const o=[.170,.930,.215],n=pick(22,12,7,6);
   drum(o,'x',[[.0005,-.215],[.045,-.212],[.080,-.185],[.086,-.150],[.100,-.146],[.100,-.118],[.086,-.112],[.086,.112],[.100,.118],[.100,.146],[.086,.150],[.080,.185],[.045,.212],[.0005,.215]],...gold,n);
   drum([.170,1.010,.215],'y',[[.048,-.02],[.048,.020],[.040,.026],[.040,.050]],...gold,n);drum([.170,1.055,.215],'y',[[.044,-.01],[.046,.020],[.034,.040],[.0005,.046]],scarlet,LENS,n);
   if(close){pipe([[-.040,.930,.215],[-.170,.930,.215],[-.170,.700,.300]],.022,...gold);pipe([[.300,.850,.215],[.300,.700,.330]],.020,...gold);}
  }

  // ==== radiator, lamps ====
  {const shell=(k,l)=>{const w=.270*k+.0*l,top=1.690-(1-k)*.27,r=w;const pts=[];for(const t of range(pick(12,8,4,3),t=>t)){const a=t*Math.PI/2;pts.push([r*Math.sin(a),top-r+r*Math.cos(a)]);}pts.push([w,1.20],[w*.94,.860]);return pts.map(([x,y])=>z([x,y,l]));};
   twin(()=>{
    face([[1,.560],[1,.392],[.985,.366],[.955,.352],[.840,.350],[.800,.360],[.790,.420]].map(([k,l])=>shell(k,l)),...bright,[.5,.3,-1]);
    face([.86,1.20,1.42,1.630].map(y=>[0,.10,.205].map(x=>z([Math.min(x,y>1.6?.10:.205),y,.402]))),deep,satin,F);
    if(hi)for(let j=0;j<pick(8,8,4,2);j++){const x=(j+.5)*.208/pick(8,8,4,2),top=1.420+Math.sqrt(Math.max(0,.205**2-x*x));face([[-.0075,0],[-.004,.018],[.004,.018],[.0075,0]].map(([o,l])=>[.862,top].map(y=>z([x+o,y,.394-l]))),coal,gloss,F);}
    face([[0,.866],[.250,.866]].map(([x,y])=>[y-.03,y].map(v=>z([x,v,.372]))),...bright,F);
   });
   if(close){face([[.030,0],[.024,.008],[.0005,.010]].map(([r,l])=>range(16,t=>z([1.7*r*Math.cos(t*2*Math.PI),1.636+r*.62*Math.sin(t*2*Math.PI),.350-l]))),...silver,F);
    drum([0,1.690,.450],'y',[[.036,-.01],[.036,.014],[.026,.020],[.026,.036],[.040,.040],[.040,.056],[.0005,.064]],...bright,pick(16,10,8,6));}
  }
  twin(()=>{
   const c=[.470,1.440,.250],n=pick(32,14,10,7);
   drum(c,'z',[[.150,.012],[.168,-.010],[.178,-.002],[.178,.030],[.168,.040],[.164,.120],[.140,.200],[.090,.262],[.0005,.282]].filter((_,i)=>hi||i%2===0),...bright,n);
   drum(c,'z',[[.152,.010],[.120,-.016],[.060,-.032],[.0005,-.036]],clear,LENS,n);
   if(close){drum([c[0],c[1],c[2]-.034],'z',[[.030,.004],[.026,-.010],[.0005,-.014]],...silver,12);form(c[0],[[.330,.030,c[1]+.150,c[1]+.170],[.345,.050,c[1]+.145,c[1]+.190],[.430,.046,c[1]+.135,c[1]+.180],[.455,.020,c[1]+.140,c[1]+.160]],scarlet,LENS,{e:2.4,seg:10});}
   if(hi){rod([[.250,1.300,.460],[.470,1.280,.400]],.026,...silver);rod([[.470,1.150,.420],[.470,1.300,.380]],.030,...silver);}
   // small gilt lamps out on the wings
   drum([.870,1.262,.420],'z',[[.046,-.060],[.052,-.064],[.054,-.050],[.050,-.010],[.036,.050],[.0005,.086]].filter((_,i)=>hi||i%2===0),...gold,pick(18,10,7,5));drum([.870,1.262,.360],'z',[[.046,.0],[.026,-.014],[.0005,-.018]],amber,LENS,pick(14,8,6,5));
   if(close)drum([.870,1.200,.420],'y',[[.034,-.010],[.030,.010],[.018,.020],[.018,.030]],...gold,10);
  });

  // ==== bonnet: from the arch of the radiator to the width of the cab ====
  const hood=(t,k)=>{ // t back along it, k round it from the ridge to the lower edge
   const e=t*t*(3-2*t),w=mix(.258,W-.030,e),top=mix(1.678,SILL+.020,Math.sin(t*Math.PI/2)),r=mix(.250,.170,t),low=mix(1.00,1.10,t),d=mix(.500,FACE+.01,t);
   const a=w-r,b=r*Math.PI/2,c=top-r-low,s=k*(a+b+c);
   if(s<=a)return z([s,top-.030*(s/w)**2*t,d]);
   if(s<a+b){const q=(s-a)/r;return z([a+r*Math.sin(q),top-r+r*Math.cos(q)-.030*(a/w)**2*t*(1-q/(Math.PI/2)),d]);}
   return z([w,top-r-(s-a-b),d]);
  };
  twin(()=>{
   const T=range(pick(12,6,3,1),t=>t),K=range(pick(20,10,6,3),t=>t);
   face(T.map(t=>K.map(k=>hood(t,k))),...P,[.5,1,0]);
   if(close){
    // the spear along its side, louvres, the centre hinge, rivets along the lower edge
    const swell=(t,k,l)=>{const p=hood(t,k),q=hood(t,k+.01),h=[p[0]-0,p[1]-q[1],0],n=[-(q[1]-p[1]),q[0]-p[0]],m=Math.hypot(...n)||1;return [p[0]+l*n[0]/m,p[1]+l*n[1]/m,p[2]];};
    face([[-.028,0],[-.014,.014],[0,.019],[.014,.014],[.028,0]].map(([o,l])=>range(12,t=>swell(mix(.04,.97,t),.545+o*(1-t*.3),l*Math.min(1,(1-t)*8,.2+t*8)))),...P,[1,.5,0]);
    for(let j=0;j<pick(9,6,0,0);j++){const t=.22+j*(.64/pick(9,6,1,1));face([[0,0],[.014,.018],[.034,0]].map(([o,l])=>[.66,.70,.80,.84].map((k,i)=>swell(t+o,k,i%3?l:0))),...P,[1,0,-.2]);}
    face([[0,.012],[.010,.009],[.014,0]].map(([x,l])=>[.03,.5,.97].map(t=>{const p=hood(t,0);return [x,p[1]+l,p[2]];})),...bright,U);
    if(hero)for(const t of steps(.10,.95,.09))stud(g,(u,v,l)=>swell(t+u/.85,.95+v/1.1,l),0,0,.011,...P,R);
   }
  });

  // ==== the cab ====
  const LEAN=.030,cab=(x,y,d)=>z([x-(x>W-.05?LEAN*unit((y-1.80)/.55):0),y,d]),at=(d,y,l=0)=>cab(W+l,y,d);
  const win=[1.527,2.130,1.955,2.235],pane=[.030,.585,1.820,2.235],rim=pick(6,4,1,1),TOP=2.330;
  twin(()=>{
   // flank with its window, the face with its screen
   if(hi){
    face(holed((u,v,l)=>at(u,v,l),[FACE,2.215,1.930,TOP],win,.022,rim),...P,O);
    face([FACE,1.8,2.215].map(d=>[HEM,1.45,1.72,1.930].map(y=>at(d,y))),...P,O);face([2.215,BACK].map(d=>[HEM,1.5,1.930,TOP].map(y=>at(d,y))),...P,O);
    face(holed((u,v,l)=>cab(u,v,FACE-l),[0,W,SILL-.02,TOP],pane,.030,rim),...P,F);
   }else{face([FACE,BACK].map(d=>[HEM,1.93,TOP].map(y=>at(d,y))),...P,O);face([SILL-.02,TOP].map(y=>[0,W].map(x=>cab(x,y,FACE))),...P,F);}
   face([HEM,SILL].map(y=>[.30,W].map(x=>cab(x,y,FACE))),...P,F);
   face([win[2]-.004,win[3]+.004].map(y=>[win[0]-.004,1.83,win[1]+.004].map(d=>at(d,y,hi?-.018:.004))),glass,GLASS,O);
   face((close?[pane[2]-.004,1.96,2.10,pane[3]+.004]:[pane[2]-.004,pane[3]+.004]).map(y=>(close?[pane[0]-.004,.16,.30,.45,pane[1]+.004]:[hi?pane[0]-.004:0,.3,pane[1]+.004]).map(x=>cab(x,y,FACE-(hi?-.016:.004)))),glass,GLASS,F);
   face([HEM,1.7,TOP].map(y=>[0,W].map(x=>cab(x,y,BACK))),...P,B);face([FACE,BACK].map(d=>[0,W].map(x=>z([x,HEM,d]))),ink,satin,D);
   // roof: rolled edges, a dark red canvas let into it, the visor out over the screen
   const roll=[[W-LEAN,TOP],[W-LEAN+.004,TOP+.022],[W-LEAN-.012,TOP+.048],[W-.085,TOP+.066],[.510,TOP+.074]].filter((_,i)=>hi||i%2===0),crown=x=>TOP+.074+.018*(1-(x/.51)**2);
   face([FACE,BACK-.02,BACK].map((d,i)=>roll.map(([x,y])=>z([x,y-(i>1?.014:0),d]))),...P,[1,1,0]);
   face([FACE,FACE+.03].map(d=>[.510,.34,.17,0].map(x=>z([x,crown(x),d]))),...P,U);face([BACK-.09,BACK].map((d,i)=>[.510,.34,.17,0].map(x=>z([x,crown(x)-(i?.012:0),d]))),...P,U);
   face([FACE+.03,1.75,BACK-.09].map(d=>[.510,.34,.17,0].map(x=>z([x,crown(x)+(hi?-.004:0),d]))),oxblood,satin,U);
   face([0,.51,W-.085,W-LEAN].map(x=>[TOP,x>.6?TOP+.02:x>.52?TOP+.066:crown(x)-.012].map(y=>z([x,y,BACK]))),...P,B);
   const VIS=[1.205,TOP-.030],brim=[[FACE,0],[1.27,-.012],[VIS[0]+.008,-.052],[VIS[0],-.070]];
   face(brim.map(([d,o])=>[0,.17,.34,.510,W-.085,W-LEAN+.004].map((x,i)=>z([x+(i>3?.016*unit((FACE-d)/.06):0),(i>4?TOP+.022:i>3?TOP+.066:crown(x))+o,d+.028*(x/W)**2]))),...P,[0,1,-.4]);
   face([[VIS[0],-.070],[VIS[0]+.006,-.082],[FACE,-.030]].map(([d,o])=>[0,.34,.510,W-.02].map(x=>z([x,(x>.6?TOP+.022:crown(x))+o,d+.028*(x/W)**2]))),shade,PAINT,D);
   if(hi)face([[FACE,TOP],[FACE,TOP+.022]].map(([d,y],i)=>[[1.235,TOP-.045],[1.30,TOP-.02],[FACE,TOP-.03]].map(([e,v])=>z([W-.014,i?v+.045:v,e]))),...P,O);
   if(close){
    // door cut, belts, rivets, hinges, handle
    const groove=(a,b,w=.006)=>{const h=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=-(b[1]-a[1])/h*w,ny=(b[0]-a[0])/h*w;face([-1,1].map(k=>[a,b].map(([d,y])=>at(d+nx*k,y+ny*k,.0016))),deep,satin,O);};
    const L=[[1.385,1.150],[1.385,2.300],[2.190,2.300],[2.190,1.150]];for(let i=0;i<3;i++)groove(L[i],L[i+1]);groove(L[3],L[0]);
    const ridge=(a,b,w=.013,l=.010)=>{const h=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=-(b[1]-a[1])/h*w,ny=(b[0]-a[0])/h*w;face([[-1,0],[-.45,1],[.45,1],[1,0]].map(([k,q])=>[a,b].map(([d,y])=>at(d+nx*k,y+ny*k,q*l+.001))),...P,O);};
    ridge([1.400,1.920],[2.175,1.920]);ridge([2.215,1.920],[2.460,1.920],.009);ridge([2.222,1.140],[2.222,2.320],.010);ridge([2.330,1.140],[2.330,2.320],.007,.006);
    {const r=o=>{const l=rounded([win[0]-o,win[1]+o,win[2]-o,win[3]+o],.022+o,rim);return [...l,l[0]];};face([r(.022),r(.017),r(.006),r(0)].map((l,i)=>l.map(([d,y])=>at(d,y,i%3?.008:.001))),...P,O);}
    {const r=o=>{const l=rounded([pane[0]-o*.8,pane[1]+o,pane[2]-o,pane[3]+o],.030+o,rim);return [...l,l[0]];};face([r(.022),r(.017),r(.006),r(0)].map((l,i)=>l.map(([x,y])=>cab(x,y,FACE-(i%3?.010:.001)))),...P,F);}
    const row=pick(.060,.130,1,1);
    for(const y of range(Math.round(1.12/row),t=>mix(1.165,2.295,t))){side(W-LEAN*unit((y-1.8)/.55),2.262,y);side(W-LEAN*unit((y-1.8)/.55),2.435,y);}
    for(const d of range(Math.round(.80/row),t=>mix(1.40,2.17,t)))side(W-LEAN+.004,d,TOP+.012,...P,.009);
    for(const x of range(Math.round(.56/row),t=>mix(.03,.60,t)))fore(x,1.782,FACE,...P,.009);
    if(hero)for(const d of range(Math.round(1.0/row),t=>mix(1.38,2.34,t)))up(.535,TOP+.074,d,...P,.009);
    if(hero)for(const y of [1.300,1.650]){drum([W+.010,y,1.378],'y',[[.0005,-.034],[.012,-.032],[.012,.032],[.0005,.034]],...bright,8);}
    pipe([[W,1.800,2.140],[W+.030,1.800,2.140],[W+.030,1.800,2.040]],.009,...bright,{q:.016,collars:false,sides:7});
    // rain strip and mirror on a stalk
    pipe([[W-.01,1.900,FACE+.03],[W+.130,1.980,FACE-.06]],.008,...bright,{collars:false,sides:6});spin(g,turned(z([W+.140,2.040,FACE-.075]),[0,0,1]),[[.0005,-.020],[.050,-.012],[.064,.004],[.060,.010],[.0005,.010]],pick(20,12,8,8),...bright);
   }
  });
  // the haulier's roundel on each door: a star in a ring, words round it
  if(close){
   const c=[1.795,1.525];
   for(const s of [-1,1]){
    const q=(u,v,l)=>{const p=z([W+l,c[1]+v,c[0]-s*u]);p[0]*=s;return p;},disc=(r0,r1,l,col,m)=>face([r0,r1].map(r=>range(pick(36,14,8,8),t=>q(r*Math.cos(t*2*Math.PI),r*Math.sin(t*2*Math.PI),l))),col,m,[s,0,0]);
    disc(.0005,.142,.0024,oxblood,enamel);disc(.0005,.122,.0034,ink,enamel);
    for(let k=0;k<10;k++){const a=k*Math.PI/5,b=(k+1)*Math.PI/5,r=i=>i%2?.056:.145;const m=[0,0,.016],p=[r(k)*Math.sin(a),r(k)*Math.cos(a),.005],w=[r(k+1)*Math.sin(b),r(k+1)*Math.cos(b),.005];face([[q(...m),q(...m)],[q(...p),q(...w)]],k%2?[.95,.66,.16]:[.62,.38,.06],enamel,[s,0,0]);}
    const word=(text,r,arc,h,foot)=>letters(g,(u,v,l)=>{const a=u/r;return foot?q((r-v)*Math.sin(a),-(r-v)*Math.cos(a),l):q((r+v)*Math.sin(a),(r+v)*Math.cos(a),l);},text,0,0,arc,h,cream,enamel,{lift:.003,pen:.20,gap:1.35,flip:s<0});
    word('IRON VALLEY',.205,.500,.052,false);if(hero)word('HEAVY SALVAGE',.205,.560,.052,true);
   }
  }
  // inside: a leather bench, a dash with gilt dials, the wheel
  if(hi){
   twin(()=>{face([FACE+.02,BACK-.02].map(d=>[0,W-.03].map(x=>z([x,HEM+.012,d]))),coal,hide,U);face([HEM,2.30].map(y=>[0,W-.05].map(x=>z([x,y,BACK-.02]))),leather,hide,F);
    face([HEM,1.930].map(y=>[FACE+.02,1.9,BACK-.02].map(d=>z([W-.030,y,d]))),leather,hide,I);face([FACE+.02,BACK-.02].map(d=>[0,W-.06].map(x=>z([x,2.320,d]))),leather,hide,D);
    face([[HEM,.05],[1.60,.09],[1.735,.12],[1.765,.10],[1.770,.01]].map(([y,o])=>[0,.3,W-.035].map(x=>z([x,y,FACE+o]))),ink,hide,[0,.4,1]);});
   form(0,[[1.860,1.02,1.18,1.42],[1.890,1.10,1.17,1.47],[2.300,1.10,1.17,1.46],[2.330,1.06,1.18,1.44]],leather,hide,{e:4,seg:18});form(0,[[2.240,1.04,1.40,1.86],[2.265,1.10,1.38,1.93],[2.400,1.10,1.38,1.95],[2.430,1.04,1.40,1.92]],leather,hide,{e:4,seg:18});
   if(close){if(hero)for(const x of [-.46,-.34,-.22,.05])spin(g,turned(z([x,1.665,FACE+.108]),[0,.35,1]),[[.046,-.004],[.046,.010],[.036,.012],[.034,.004],[.0005,.004]],14,...gold);
    const stem=g.n,o=turned(z([-.340,1.700,1.640]),[0,.62,.78]);spin(g,(r,h,a)=>o(.170+.014*Math.cos(r*2*Math.PI),.014*Math.sin(r*2*Math.PI),a),range(pick(6,4,4,4),t=>[t,0]),pick(26,14,8,8),leather,gloss);
    for(let k=0;k<4;k++){const a=k*Math.PI/2+.4;g.tube([o(.02,-.02,a),o(.165,0,a)],.008,.008,{sides:5,c:bright[0],m:plated,up:[0,1,0]});}for(let i=stem;i<g.n;i++){const k=i*17;g.v[k+13]=-.340;g.v[k+14]=1.700;g.v[k+15]=dz(1.640);g.v[k+16]=3;}
    g.tube([o(0,-.01,0),z([-.340,1.44,1.42])],.016,.016,{sides:7,c:ink,m:gloss,up:[1,0,0]});}
  }

  // ==== plumbing under the cab ====
  twin(()=>{
   const n=pick(24,10,8,6);
   // the stack
   g.lathe([.735,0,dz(2.565)],[[.058,1.215],[.082,1.225],[.082,2.425],[.074,2.436],[.066,2.425],[.066,2.33],[.0005,2.325]].filter((_,i)=>hi||i%2===1||i===6),{axis:'y',segs:n,c:bright[0],m:plated});
   if(close)for(const y of [1.300,1.950])drum([.735,y,2.565],'y',[[.082,-.016],[.089,-.012],[.089,.012],[.082,.016]],...silver,n);
   // the corrugated hose
   {const k=pick(12,8,4,2),pr=[];for(let j=0;j<k;j++){const a=-.300+j*.600/k,h=.600/k;pr.push([.084,a],...(close?[[.104,a+h*.28],[.106,a+h*.5],[.104,a+h*.72]]:[[.105,a+h*.5]]));}pr.push([.084,.300]);drum([.800,.985,1.735],'z',[[.0005,-.312],[.084,-.306],...pr,[.084,.306],[.0005,.312]],...gold,n);}
   // the plated tank: bands, bolts, a red button, two gilt taps
   drum([.740,.735,3.145],'z',[[.0005,-.312],[.190,-.308],[.232,-.290],[.244,-.280],[.244,-.225],[.232,-.218],[.232,.218],[.244,.225],[.244,.280],[.232,.290],[.190,.308],[.0005,.312]].filter((_,i)=>hi||[0,1,4,7,10,11].includes(i)),...bright,pick(32,14,10,7));
   const tank=(a,d,l)=>z([.740+(.232+l)*Math.cos(a),.735+(.232+l)*Math.sin(a),d]),out=a=>[Math.cos(a),Math.sin(a),0];
   if(hi){spin(g,turned(tank(.36,3.170,0),out(.36)),[[.060,-.004],[.056,.018],[.034,.030],[.0005,.034]],pick(18,12,8,6),scarlet,LENS);
    for(const d of [3.060,3.260]){spin(g,turned(tank(-.45,d,0),out(-.45)),[[.026,-.01],[.026,.034],[.046,.036],[.046,.058],[.030,.066],[.0005,.068]],pick(14,10,6,6),...gold);if(close)pipe([[.960,.600,d],[.970,.500,d],[.760,.470,d],[.600,.560,d]],.017,...gold,{q:.04,collars:false});}}
   if(close)for(const d of [2.892,3.398])for(const a of range(pick(12,5,0,0),t=>mix(-1.5,2.0,t)))stud(g,(u,v,l)=>tank(a+v/.244,d+u,.012+l),0,0,.010,...silver,R);
   if(hi){
    // the main pipe forward over the tank and down to the valve
    pipe([[.860,1.040,3.640],[.860,1.040,2.830],[.900,.720,2.700],[.930,.470,2.420],[.930,.420,2.270]],.046,...gold,{q:.13});
    drum([.930,.420,2.255],'z',[[.0005,-.075],[.050,-.070],[.062,-.050],[.062,-.020],[.084,-.016],[.084,.014],[.060,.018],[.060,.060],[.046,.070]],...gold,pick(18,12,8,6));
    drum([1.000,.420,2.225],'x',[[.040,-.03],[.040,.030],[.054,.034],[.054,.052],[.0005,.056]],...gold,pick(14,8,6,6));
    // a second one off the stack, elbows and a hand wheel
    pipe([[.735,1.240,2.565],[.760,1.230,2.330],[.840,1.150,2.250],[.870,.780,2.230],[.910,.500,2.230]],.050,...gold,{q:.12});
    pipe([[.600,.950,2.460],[.820,.950,2.460],[.880,.840,2.380],[.900,.640,2.330]],.038,...gold,{q:.09});
    if(hero)pipe([[.600,1.060,2.620],[.800,1.060,2.620],[.830,.780,2.590],[.700,.620,2.560]],.034,...gold,{q:.09});if(close){pipe([[.600,.780,2.120],[.900,.780,2.120],[.930,.600,2.180]],.030,...gold,{q:.07});pipe([[.800,.985,2.040],[.800,.985,2.110],[.700,.900,2.180],[.560,.900,2.180]],.056,...gold,{q:.09});
     if(hero){const w=turned(z([.985,.860,2.330]),[1,.1,0]);spin(g,(r,h,a)=>w(.078+.011*Math.cos(r*2*Math.PI),.011*Math.sin(r*2*Math.PI),a),range(6,t=>[t,0]),pick(20,14,8,8),...bright);for(let k=0;k<4;k++)g.tube([w(.008,0,k*Math.PI/2),w(.074,0,k*Math.PI/2)],.007,.007,{sides:5,c:bright[0],m:plated,up:[0,1,0]});g.tube([w(0,.014,0),w(0,-.10,0)],.012,.012,{sides:6,c:gold[0],m:gilt,up:[0,1,0]});
     for(const [y,d,r] of [[.980,2.330,.046],[.700,2.480,.040],[1.110,2.440,.036]])drum([.900,y,d],'x',[[.0005,-.05],[r,-.04],[r,.016],[r*.8,.024],[.0005,.028]],...bright,pick(16,10,8,6));
     pipe([[.300,.480,2.700],[.720,.470,2.560],[.780,.440,2.050],[.740,.440,1.600]],.044,...bright,{q:.12,collars:false});}}
   }
   // the step: a raked plate with three pressed louvres
   const step=(u,v,l=0)=>z([mix(.760,1.010,v)+l*.8,mix(.815,.480,v)+l*.6,mix(1.520,1.945,u)+v*.115]);
   face((hi?[0,.33,.66,1]:[0,1]).map(v=>[0,.5,1].map(u=>step(u,v))),...bright,[.8,.6,0]);face([0,1].map(v=>[0,1].map(u=>step(u,v,-.022))),...silver,[-.8,-.6,0]);
   for(const u of [0,1])face([0,1].map(v=>[-.022,0].map(l=>step(u,v,l))),...silver,[0,0,u?1:-1]);face([0,1].map(u=>[-.022,0].map(l=>step(u,1,l))),...silver,D);
   if(close)for(const u of [.22,.50,.78]){face([[-.070,0],[-.045,.020],[0,.027],[.045,.020],[.070,0]].map(([o,l])=>[.13,.22,.5,.78,.87].map((v,i)=>step(u+o,v,i%4?l:0))),...bright,[.8,.6,0]);face([[.070,.002],[.092,.002]].map(([o,l])=>[.20,.80].map(v=>step(u+o,v,l))),deep,satin,[.8,.6,0]);}
  });

  // ==== the tower behind the cab, the cheeks that carry the jib ====
  const T0=2.665,T1=2.985,girder=(y)=>mix(.620,.500,unit((y-1.60)/.80));
  twin(()=>{
   const Y=[1.090,1.60,2.36,2.400];
   for(const [d,dir] of [[T0,F],[T1,B]])face(Y.map(y=>[0,girder(y)].map(x=>z([x,y,d]))),...P,dir);
   face(Y.map(y=>[T0,T1].map(d=>z([girder(y),y,d]))),...P,O);face([T0,T1].map(d=>[0,.500].map(x=>z([x,2.400,d]))),...P,U);
   if(close){for(const y of range(pick(16,7,0,0),t=>mix(1.20,2.34,t)))for(const d of [T0+.035,T1-.035])side(girder(y),d,y);for(const y of range(pick(12,7,0,0),t=>mix(1.40,2.34,t)))stud(g,(u,v,l)=>z([girder(y)-.04+u,y+v,T1+l]),0,0,.012,...P,R);for(const x of steps(.04,.46,.09))stud(g,(u,v,l)=>z([x+u,2.355+v,T1+l]),0,0,.012,...P,R);}
   // beacons
   form(.340,[[T0+.050,.120,2.390,2.420],[T0+.070,.150,2.390,2.425],[T1-.070,.150,2.390,2.425],[T1-.050,.120,2.390,2.420]],...gold,{e:5,seg:12});
   form(.340,[[T0+.062,.080,2.420,2.470],[T0+.085,.120,2.420,2.505],[T0+.16,.128,2.420,2.522],[T1-.085,.120,2.420,2.505],[T1-.062,.080,2.420,2.470]],scarlet,LENS,{e:2.6,seg:18});
   // the cheeks, with lightening holes and a pin through them
   const a=[[T1-.02,2.330],[3.300,2.170],[3.620,2.020],[3.800,1.820],[4.720,1.140]],b=[[T1-.02,1.095],[3.300,1.095],[3.620,1.095],[3.800,1.095],[4.720,1.095]];
   web(a,b,.215,.262,...P);
   if(hi)for(const [d,y,r] of [[3.900,1.480,.092],[4.230,1.300,.066],[3.540,1.480,.110],[3.180,1.920,.080]])for(const [x,s] of [[.262,1]])
    {drum([x,y,d],'x',[[r*1.24,-.002],[r*1.20,.012],[r*1.02,.013],[r,.003]],...P,pick(24,14,8,6));drum([x,y,d],'x',[[r,.0032],[.0005,.0030]],deep,satin,pick(24,14,8,6));}
   drum([.262,PIN[0],PIN[1]],'x',[[.082,-.004],[.082,.030],[.062,.040],[.034,.042],[.034,.060],[.0005,.064]],...gold,pick(20,12,8,6));
   if(close){for(const [d,y] of [[3.12,2.20],[3.42,2.05],[3.70,1.86],[3.98,1.63],[4.22,1.455],[4.46,1.275]])side(.262,d,y);for(const d of [3.25,3.75,4.25])up(.300,1.112,d);web([[3.1,1.112],[4.75,1.112]],[[3.1,1.095],[4.75,1.095]],.262,.330,...P);}
  });

  // ==== the chain case: two spoked wheels with gilt teeth, a belt round both, small gears between ====
  twin(()=>{
   const A=[3.410,1.810,.165],E=[2.876,1.480,.240],X=.800,len=Math.hypot(E[0]-A[0],E[1]-A[1]),th=Math.atan2(E[1]-A[1],E[0]-A[0]),be=Math.acos((A[2]-E[2])/len),n=pick(14,7,4,2);
   // round the outline: the small wheel's far side, then the large one's
   const line=o=>[...range(n,t=>{const a=th+be+t*(2*Math.PI-2*be);return [A[0]+(A[2]+o)*Math.cos(a),A[1]+(A[2]+o)*Math.sin(a)];}),...range(n,t=>{const a=th-be+t*2*be;return [E[0]+(E[2]+o)*Math.cos(a),E[1]+(E[2]+o)*Math.sin(a)];})],loop=(o,x)=>{const l=line(o);return [...l,l[0]].map(([d,y])=>z([x,y,d]));};
   face([loop(.0,.560),loop(0,X-.010),loop(-.008,X),loop(-.028,X),loop(-.034,X-.030)],ink,satin,O);
   {const mid=[...line(-.034),line(-.034)[0]],m=(d,y)=>{const t=unit(((d-A[0])*(E[0]-A[0])+(y-A[1])*(E[1]-A[1]))/len**2);return z([X-.030,mix(A[1],E[1],t),mix(A[0],E[0],t)]);};face([mid.map(([d,y])=>z([X-.030,y,d])),mid.map(([d,y])=>m(d,y))],...silver,O);}
   for(const [d,y,r] of [A,E]){
    const R0=r-.040,seg=pick(34,16,10,7);
    drum([X,y,d],'x',[[R0+.012,-.030],[R0+.012,.014],[R0-.016,.018],[R0-.022,-.006]],...gold,seg);
    if(close){const N=Math.round(R0*pick(140,50,0,0));for(let j=0;j<N;j++){const a=j*2*Math.PI/N,h=.38*2*Math.PI/N,p=(q,u,l)=>z([X+l,y+q*Math.sin(a+u),d+q*Math.cos(a+u)]);face([[R0+.008,.014],[R0+.030,.012],[R0+.030,-.02]].map(([q,l])=>[-h,h*.0,h].map(u=>p(q,u*(q>R0+.01?.7:1),l))),...gold,[1,0,0]);}
     const V=pick(10,6,0,0);for(let j=0;j<V;j++){const a=j*2*Math.PI/V;face([-.5,.5].map(w=>range(4,t=>{const q=mix(.030,R0-.016,t),u=a+.75*t*t+w*mix(.55,.26,t);return z([X+.006+(w>0?-.008:.004),y+q*Math.sin(u),d+q*Math.cos(u)]);})),...bright,O);}
     drum([X,y,d],'x',[[.040,-.02],[.040,.020],[.026,.028],[.012,.030],[.012,.040],[.0005,.042]],...bright,14);drum([X-.012,y,d],'x',[[R0-.02,0],[.0005,0]],deep,satin,seg);
    }else drum([X,y,d],'x',[[R0-.016,-.006],[.0005,.004]],...bright,seg);
   }
   if(hero)for(const [t,o,r] of [[.44,-.045,.062],[.56,.060,.050],[.34,.070,.036]]){const d=mix(A[0],E[0],t)-o*.52,y=mix(A[1],E[1],t)+o*.85;drum([X-.030,y,d],'x',[[r,-.005],[r,.022],[r*.72,.026],[r*.68,.012],[r*.35,.012],[r*.30,.034],[.0005,.036]],...(t===.44?gold:bright),16);
    const N=pick(12,0,0,0);for(let j=0;j<N;j++){const a=j*2*Math.PI/N;box(X-.018,y+(r+.004)*Math.sin(a),d+(r+.004)*Math.cos(a),.018,.013,.013,...(t===.44?gold:bright));}}
   if(hero){const l=line(.0),N=l.length;for(let j=0;j<N;j++){const [d,y]=l[j],[e,v]=l[(j+1)%N],h=Math.hypot(e-d,v-y),k=Math.max(1,Math.round(h/.034));for(let i=0;i<k;i++){const t=(i+.5)/k,p=[mix(d,e,t),mix(y,v,t)],ux=(e-d)/h,uy=(v-y)/h;let nx=uy,ny=-ux;const cx=p[0]-(A[0]+E[0])/2,cy=p[1]-(A[1]+E[1])/2;if(nx*cx+ny*cy<0){nx=-nx;ny=-ny;}
     face([[-.011,0],[-.006,.010],[.006,.010],[.011,0]].map(([o,q])=>[.690,X-.008].map(x=>z([x,p[1]+uy*o+ny*q,p[0]+ux*o+nx*q]))),coal,satin,[0,ny,nx]);}}}
  });

  // ==== the winch on the bed ====
  crate([-.300,.300,1.095,1.135,4.780,5.560],...gold);
  if(hi){
   const n=pick(28,14,9,7);
   drum([0,1.345,5.250],'x',[[.0005,-.262],[.175,-.260],[.180,-.250],[.180,-.226],[.118,-.220],...(close?range(pick(16,6,1,1),t=>t).flatMap((t,i,l)=>i===l.length-1?[]:[[.112,mix(-.215,.215,t)+.004],[.122,mix(-.215,.215,t+.5/(l.length-1))]]):[]),[.118,.220],[.180,.226],[.180,.250],[.175,.260],[.0005,.262]],...gold,n);
   twin(()=>{web([[5.10,1.390],[5.40,1.390]],[[5.02,1.120],[5.48,1.120]],.268,.300,...gold);if(close)drum([.300,1.345,5.250],'x',[[.060,-.004],[.056,.020],[.020,.026],[.0005,.028]],...bright,16);});
   drum([.060,1.260,4.980],'z',[[.0005,-.170],[.060,-.168],[.098,-.150],[.104,-.135],[.104,-.02],[.112,-.016],[.112,.012],[.104,.016],[.104,.120],[.090,.130],[.0005,.132]],...gold,pick(24,14,8,6));
   if(close){if(hero)for(let k=0;k<8;k++){const a=k*Math.PI/4;box(.060+.108*Math.cos(a),1.260+.108*Math.sin(a),4.900,.012,.012,.11,...gold);}
    pipe([[-.140,1.135,4.880],[-.140,1.330,4.880],[-.140,1.330,5.080]],.026,...gold);pipe([[-.220,1.135,4.850],[-.235,1.470,4.800]],.011,...bright,{collars:false,sides:7});drum([-.236,1.485,4.798],'y',[[.0005,-.024],[.024,-.012],[.024,.012],[.0005,.024]],scarlet,LENS,12);
    for(const x of [-.26,.26])for(const d of [4.82,5.52])up(x,1.135,d,...bright,.016);
    // a chain of tools along the bed: gilt pipes, a plated oil can, a spare hook block
    twin(()=>{pipe([[.480,1.135,3.80],[.480,1.150,4.60],[.340,1.150,4.78]],.030,...gold);});
    if(hero){crate([.420,.640,1.100,1.250,4.860,5.200],...bright);crate([-.640,-.420,1.100,1.200,4.860,5.340],paint,PAINT);for(const d of [4.94,5.12])drum([.530,1.250,d],'y',[[.036,-.004],[.036,.026],[.0005,.030]],...gold,12);for(const d of [4.98,5.22])side(-.420,d,1.150);
    pipe([[-.640,1.170,4.98],[-.670,1.170,4.98],[-.670,1.170,5.22],[-.640,1.170,5.22]],.010,...bright,{q:.02,collars:false,sides:6});}}
  }

  // chunky treads
  if(hero)for(const [k,a] of [[0,AXLE],[1,REAR-TANDEM],[1,REAR+TANDEM]])for(const s of [-1,1]){
   const v=g.n,Q=k?G.rR:G.rF,X=s*(k?G.trackR:G.trackF)/2,N=k?20:24,cols=k?[-.135,-.045,.045,.135]:[-.120,-.040,.040,.120];
   for(let j=0;j<N;j++)cols.forEach((x,i)=>{const b=(j+(i%2)/2)*2*Math.PI/N,e=i<2?-1:1,p=(u,w)=>[X+x+w,Q+(Q+.0035)*Math.cos(b+u),dz(a)+(Q+.0035)*Math.sin(b+u)];grid(g,[-.036,.036].map(w=>[-.052,.040].map(u=>p(u+e*w*1.0,w))),[.050,.050,.052],kit.RUBBER,true);});
   for(let i=v;i<g.n;i++){const o=i*17;g.v[o+13]=X;g.v[o+14]=Q;g.v[o+15]=dz(a);g.v[o+16]=k?1:2;}
  }
  {// (one ring per wheel: the rear pair stands apart from the axle the shared parts know)
   const n=pick(44,22,11,10);
   for(const [k,a] of [[0,AXLE],[1,REAR-TANDEM],[1,REAR+TANDEM]])for(const s of [-1,1]){const v=g.n,Q=k?G.rR:G.rF,X=(k?G.trackR:G.trackF)/2,h=(k?G.wR:G.wF)/2;
    const at=turned([s*(X+h),Q,dz(a)],[s,0,0]);spin(g,at,(hi?[[.348,-.006],[.350,.004],[.338,.008],[.318,.002],[.306,-.020],[.300,-.060]]:[[.350,.004],[.304,.002]]),n,...gold);
    for(let i=v;i<g.n;i++){const o=i*17;g.v[o+13]=s*X;g.v[o+14]=Q;g.v[o+15]=dz(a);g.v[o+16]=k?1:2;}}
  }

  const mark=g.n;
  // ==== everything from here on goes up with the jib ====
  {const y0=1.735,y1=2.080,w=.165,e0=3.300,e1=5.700;
   const Q=[[0,y0],[w-.010,y0],[w,y0+.010],[w,y1-.010],[w-.010,y1],[0,y1]];
   twin(()=>{
    for(const [i,dir] of [[1,D],[3,O],[5,U]])face([e0,3.8,4.4,5.0,e1].filter((_,j)=>hi||j%4===0).map(d=>[Q[i-1],Q[i]].map(([x,y])=>z([x,y,d]))),...P,dir);
    if(hi)for(const [i,dir] of [[2,[1,-1,0]],[4,[1,1,0]]])face([e0,e1].map(d=>[Q[i-1],Q[i]].map(([x,y])=>z([x,y,d]))),...P,dir);
    face([y0,y1].map(y=>[0,w].map(x=>z([x,y,e0]))),...P,F);
    if(close){
     // the long panel sunk in its side: a frame of four strips, bolts along it
     const at=(d,y,l)=>z([w+l,y,d]),r=(o,l)=>{const p=rounded([3.900+o,5.440-o,y0+.055+o,y1-.050-o],.03,3);return [...p,p[0]].map(([d,y])=>at(d,y,l));};
     face([r(-.016,.001),r(-.010,.010),r(.006,.010),r(.012,.001)],...P,O);
     for(const d of steps(3.98,5.36,.115)){side(w,d,1.965);side(w,d,1.850);}
     if(hero)for(const d of steps(3.40,5.40,.10)){side(w,d,y0+.026,...P,.009);}
     face([[y0-.004,w-.02],[y0-.014,w+.030],[y0+.002,w+.032],[y0+.004,w]].map(([y,x])=>[e0+.05,e1-.12].map(d=>z([x,y,d]))),...P,[1,-.3,0]);
     drum([w,PIN[0],PIN[1]],'x',[[.115,-.01],[.115,.016],[.090,.026],[.0005,.026]],...P,pick(22,14,8,6));
    }
    // the collar at its end, eight-sided, with a bolt through
    {const o=(k,d)=>[[0,1],[.45,1],[1,.45],[1,-.45],[.45,-1],[0,-1]].map(([a,b])=>z([a*.215*k,1.900+b*.235*k,d]));
     face([o(.93,5.470),o(1,5.490),o(1,5.710),o(.93,5.730)],...P,O);for(const [d,dir] of [[5.470,F],[5.730,B]])face([o(.93,d),o(.02,d)],...P,dir);
     if(hi)drum([.215,1.900,5.600],'x',[[.086,-.004],[.086,.022],[.064,.034],[.040,.034],[.040,.050],[.0005,.054]],...gold,pick(18,12,8,6));
     if(hero)for(const [a,b] of [[.115,.21],[.115,-.21],[.19,.115],[.19,-.115]])stud(g,(u,v,l)=>z([a+u*.8,1.900+b*.93+v*.8,5.730+l]),0,0,.012,...P,R);}
    // the wedge under the end of it
    if(hi)web([[5.080,y0],[5.470,y0]],[[5.140,y0-.090],[5.420,y0-.090]],0,.110,...P,{inner:false});
    // the plated extension: two rods and the head they carry
    rod([[.062,1.905,5.700],[.062,1.905,6.180]],.040,...bright,pick(14,9,6,4));
    web([[6.080,1.985],[6.300,1.985],[6.360,1.930]],[[6.080,1.800],[6.220,1.770],[6.330,1.820]],.060,.105,...bright);
   });
   // the ram on top: rod, barrel, bands
   drum([0,2.185,4.580],'z',[[.0005,-1.020],[.070,-1.015],[.092,-.995],[.092,-.90],[.104,-.89],[.104,-.84],[.092,-.83],[.092,-.56],[.104,-.55],[.104,-.50],[.092,-.49],[.092,-.22],[.106,-.21],[.106,-.12],[.090,-.10],[.084,-.02],[.058,.0],[.058,.62],[.070,.63],[.070,.70],[.0005,.72]].filter((_,i)=>hi||[0,2,12,15,16,19,20].includes(i)),...gold,pick(26,14,8,6));
   if(hi){for(const d of [3.660,5.240])crate([-.060,.060,2.070,2.150,d-.035,d+.035],...gold);if(close){pipe([[.095,2.185,3.76],[.140,2.140,3.76],[.140,2.110,3.95],[.140,2.110,4.62],[.060,2.160,4.68]],.013,...gold,{q:.04,collars:false,sides:7});}}
   // sheave, hook
   drum([0,1.880,6.265],'x',[[.0005,-.056],[.092,-.054],[.092,-.034],[.066,-.014],[.066,.014],[.092,.034],[.092,.054],[.0005,.056]].filter((_,i)=>hi||i%2===0||i===7),...silver,pick(24,14,8,6));
   if(close)twin(()=>drum([.105,1.880,6.265],'x',[[.040,-.004],[.036,.016],[.0005,.022]],...gold,12));
   rod([[0,1.880,6.350],[0,1.690,6.352]],.014,...silver,pick(8,6,4,4));
   crate([-.046,.046,1.600,1.700,6.305,6.400],...bright);
   {const c=[1.510,6.352],r=.070,arc=range(pick(14,8,5,4),t=>{const a=mix(Math.PI/2,-Math.PI*.92,t);return [0,c[0]+r*Math.sin(a),c[1]+r*Math.cos(a)];});
    const pts=[[0,1.620,6.352],...arc.map(([x,y,d],i)=>i===0?[0,1.590,6.352]:[x,y,d])];
    g.tube(pts.map(z),1,1,{scale:pts.map((_,i)=>mix(.026,.010,unit((i/(pts.length-1)-.55)/.45))),sides:pick(10,7,5,4),c:bright[0],m:plated,up:[1,0,0]});}
   if(close)rod([[0,2.000,5.70],[0,1.975,6.265]],.010,...silver,6);
  }
  ctx.frame=[mark,g.n];
 },
 };
}

export function openers19(){
 return {
 // The jib goes up about the pin between the cheeks, hook and all.
 steampunk({g,G,frame:[a,b]}){
  for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=PIN[0];g.v[o+15]=G.z0+PIN[1];g.v[o+16]=10.5;}
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES19,wheels:WHEELS19,features:features19,openers:openers19};
