// A hot-rodded saloon of 1932 with no wings, no bonnet and most of its roof cut away, from the 2013 Red Line Club series:
// tall white-walled tyres, a longhorn skull for a nose, pipes that fold like a squeeze-box, a big black hat out through the
// roof and an arm out of the window. The body tips up about its tail over the seats, the shaft and the rear axle.
// From photographs of the casting and the drawings on its card; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {range,undress,facing,rounded,holed} from './road21forms.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const along=l=>d=>{let i=0;while(i<l.length-2&&l[i+1][0]<d)i++;const [a,b]=[l[i],l[i+1]];return mix(a[1],b[1],unit((d-a[0])/(b[0]-a[0])));};

// Distances run back from the tip of the skull. Axles; the body from its cowl to its tail; the pin [height, distance] it tips about.
const A=.430,Z=A+2.750,COWL=1.537,END=3.550,TURN=.150,PIN=[.700,3.480];
const PLAN=along([[COWL,.500],[1.640,.535],[1.760,.570],[1.950,.596],[2.200,.612],[2.500,.620],[3.000,.620],[3.250,.612],[END,.600]]);
const BELT=along([[COWL,.872],[1.720,.892],[2.450,.892],[3.100,.880],[END,.872]]);
const ROOF=along([[1.655,1.112],[1.760,1.142],[1.900,1.172],[2.150,1.222],[2.450,1.274],[2.800,1.312],[3.100,1.334],[3.330,1.343],[END,1.336]]);
// How far the edge of the roof lies below its crown, and how wide the round between them is.
const DROP=d=>mix(.052,.100,smooth((d-3.20)/.25)),EAVE=d=>ROOF(d)-DROP(d);
const ARCH=.470,HOLE=[1.800,3.090,.440],DOOR=[1.807,2.447];

export const SHAPES13F={
 honkytonk:{
  // (the skin of the shared body is dropped again in features13f: every panel of this one is its own)
  front:A,length:3.660,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.26,
  shoulder:[.030,.025],sill:.240,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.05,.2,0,1],[.05,.2,0,1]],
  body:[[0,.700,.690,.500],[COWL,.880,.870,.540],[2.40,.900,.890,.620],[3.660,.880,.870,.600]],
  nose:[[.24,.01],[.50,0],[.70,.004]],tail:[[.24,.01],[.50,0],[.88,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[1.720,.60],top:[1.760,.56,1.060],bow:0,bare:true},a:1.700,b:1.880,c:3.300,d:3.520,base:.560,roof:.540,door:2.440,quarter:3.10,frit:.5},
  seat:2.300,trimming:['#b8b2a4','#8a857a'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,.240),floor:()=>.240,
 },
};
export const WHEELS13F={
 // five plated wedges over a dark well, a white wall nearly as wide as the tyre is deep
 honkytonk:{count:5,width:.0300,lip:.018,twist:0,caliper:'#1c1d20',dish:.020,polished:true,hub:true,taper:[.70,1.0,1.45,1.90],cap:'#1c1d20',wall:[.010,.162],
  front:{count:5,width:.0280,lip:.016,twist:0,caliper:'#1c1d20',dish:.018,polished:true,hub:true,taper:[.70,1.0,1.45,1.90],cap:'#1c1d20',wall:[.010,.124]}},
};

// The side of the body at (distance, height), and how the opening over the rear wheel cuts its lower edge.
const sideX=(d,y)=>{const b=BELT(d);return PLAN(d)*(1-.030*smooth((.42-y)/.20))+.006*Math.exp(-(((y-b)/.014)**2))-(y>b?.062*unit((y-b)/.42):0);};
const HEM=d=>{const o=Math.abs(d-Z)<ARCH?.436+Math.sqrt(ARCH*ARCH-(d-Z)**2):0;return Math.max(mix(.240,.262,unit((d-COWL)/.9)),d>2.42?mix(.262,.390,unit((d-2.42)/(Z-ARCH-2.42))):0,o);};
// The back: the line across it bends round to the sides; it leans forward towards the roof.
const backD=(x,y)=>{const w=sideX(3.40,y);return END-TURN*(1-(1-unit(Math.abs(x)/w)**5)**.2)-.018*smooth((.90-y)/.25)-.030*smooth((y-.95)/.30);};

export function features13f(kit){
 const {C,GLASS,LIGHT,LENS,CHROME,METAL,glass,steel,rubber,enamel,grille,tint,grid}=kit;
 const {shop,letters,spin,turned}=clubTools(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.55,.03,.05),plain=C(.62,.02,.05),sheen=C(.34,.02,.30),plated=C(.13,.92,.50);
 const deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026],bone=[.80,.775,.66],flesh=[.62,.36,.17],denim=[.030,.040,.075],pale=[.50,.49,.46],lens=[.80,.82,.84],scarlet=[.62,.014,.012],bright=[[.78,.78,.79],plated],chrome=[steel,CHROME];
 return {
 honkytonk(ctx){
  const {g,G,hero,close,hi,paint,PAINT,dz,twin}=ctx,{rod,drum,box}=shop(ctx),face=facing(g,grid),P=[paint,PAINT],shut=tint(paint,.13);
  undress(g);
  const F=[0,0,-1],O=[1,0,0],I=[-1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0],z=p=>[p[0],p[1],dz(p[2])],pick=(a,b,c,d)=>hero?a:close?b:hi?c:d;
  const K=(n,a,b)=>range(n,t=>mix(a,b,t));
  const form=(x,rows,c,m,{e=4,seg=16,sub=hero?2:1}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?10:hi?6:5,sub,c,m});
  // A smooth tube of changing thickness through points [x, y, d, r].
  const limb=(pts,c,m,n=pick(14,9,6,4),k=pick(4,3,1,1))=>{
   const l=pts.length-1,cat=(i,t)=>{const [p,q,r,s]=[pts[Math.max(0,i-1)],pts[i],pts[i+1],pts[Math.min(l,i+2)]];return q.map((_,j)=>.5*(2*q[j]+(r[j]-p[j])*t+(2*p[j]-5*q[j]+4*r[j]-s[j])*t*t+(3*q[j]-p[j]-3*r[j]+s[j])*t**3));};
   const run=[...Array.from({length:l*k},(_,i)=>cat(Math.floor(i/k),i%k/k)),pts[l]];
   grid(g,run.map((p,i)=>{const a=run[Math.max(0,i-1)],b=run[Math.min(run.length-1,i+1)],at=turned(z(p),[b[0]-a[0],b[1]-a[1],b[2]-a[2]]);return range(n,t=>at(Math.max(.0005,p[3]),0,t*2*Math.PI));}),c,m,false);
  };
  const ball=(o,r,c,m,n=pick(16,10,6,4))=>grid(g,range(Math.ceil(n*.6),t=>range(n,u=>{const a=t*Math.PI,b=u*2*Math.PI,s=Math.max(.001,Math.sin(a));return z([o[0]+r[0]*s*Math.cos(b),o[1]+r[1]*Math.cos(a),o[2]+r[2]*s*Math.sin(b)]);})),c,m,false);

  // ==== the frame: two bone-coloured rails that sweep up to the front axle, plated below; axles and shaft ====
  twin(()=>{
   limb([[.300,.330,3.10,.036],[.320,.300,2.60,.038],[.320,.270,2.00,.040],[.310,.272,1.50,.042],[.270,.330,1.00,.042],[.220,.385,.62,.038],[.200,.395,.40,.030]],bone,sheen,pick(12,8,5,4));
   if(hi)rod([[.345,.215,2.55],[.345,.208,1.50],[.300,.262,1.02],[.235,.330,.60]],.022,...bright,pick(9,6,4,4));
   // a radius rod from each end of the axles
   rod([[.560,.360,A+.02],[.460,.300,1.05],[.360,.270,1.46]],.0170,...bright,pick(9,6,4,4));
   if(hi)rod([[.560,.400,Z],[.460,.340,2.80],[.360,.300,2.44]],.0190,...bright,pick(9,6,4,4));
   if(hi)drum([.700,G.rF,A],'x',[[.040,-.120],[.130,-.105],[.142,-.080],[.128,-.050],[.040,-.030]],...bright);
   if(hi)drum([.560,G.rR,Z],'x',[[.040,-.110],[.150,-.095],[.160,-.060],[.150,-.030],[.040,-.010]],...bright);
   if(close)limb([[.440,.600,Z+.10,.030],[.430,.360,Z+.06,.030]],...bright,8,1);
  });
  rod([[-.690,G.rF,A],[-.40,G.rF,A],[-.20,.325,A],[.20,.325,A],[.40,G.rF,A],[.690,G.rF,A]],.026,...bright,pick(10,7,5,4));
  rod([[-.62,G.rR,Z],[.62,G.rR,Z]],.048,coal,gloss,pick(12,8,5,4));
  drum([0,G.rR,Z],'z',[[.0005,-.170],[.060,-.170],[.080,-.110],[.150,-.070],[.150,.060],[.110,.110],[.0005,.125]],...bright);
  if(hi)rod([[0,.390,1.60],[0,.420,Z-.15]],.034,coal,gloss,pick(10,8,5,4));
  if(hi)for(const [d,y] of [[1.62,.270],[2.42,.285],[2.95,.330]])rod([[-.320,y,d],[.320,y,d]],.024,coal,satin,pick(8,6,4,4));

  // ==== the skull: a long snout that points down and forward, two horns that sweep out and forward ====
  {const rows=[[.000,.030,.392,.424],[.018,.056,.378,.446],[.080,.064,.378,.468],[.160,.070,.396,.505],[.230,.092,.420,.548],[.300,.128,.446,.592],[.370,.142,.470,.618],[.440,.128,.480,.622],[.500,.080,.500,.606],[.520,.030,.530,.585]];
   form(0,(hi?rows:rows.filter((_,i)=>i%2===0||i===9)).map(([d,w,b,t])=>[d,w*2,b,t]),bone,sheen,{e:2.4,seg:26});
   twin(()=>{
    limb([[.090,.588,.390,.046],[.180,.606,.380,.042],[.270,.592,.330,.036],[.335,.590,.250,.029],[.365,.622,.170,.021],[.362,.668,.110,.012],[.350,.700,.078,.002]],bone,sheen);
    if(!hi)return;
    // the hollow of the eye under its brow, the nostril, a crack down the forehead
    ball([.116,.532,.292],[.026,.026,.034],deep,plain,pick(14,10,6,4));limb([[.082,.555,.235,.010],[.124,.570,.290,.015],[.140,.548,.350,.012]],bone,sheen,pick(8,6,4,4));
    if(close){ball([.030,.424,.020],[.013,.017,.022],deep,plain,10);rod([[.004,.522,.180],[.010,.560,.250],[.002,.600,.320]],.0028,[.30,.27,.20],plain,4);}
    // two long leaves behind it carry the axle
    limb([[.060,.480,.480,.026],[.160,.420,.430,.024],[.300,.400,.440,.020],[.420,.388,.440,.016]],bone,sheen,pick(9,6,4,4));
   });}
  // lamps on a bar ahead of the engine
  twin(()=>{const o=[.315,.560,.690];rod([[0,.520,.720],[.200,.520,.720],[.315,.505,.715],[.315,.545,.715]],.014,...bright,pick(8,6,4,4));
   drum(o,'z',hi?[[.058,-.004],[.066,.002],[.066,.020],[.056,.060],[.034,.092],[.0005,.102]]:[[.064,0],[.050,.070],[.0005,.098]],...chrome,pick(26,16,9,6));drum(o,'z',[[.0005,-.022],[.034,-.017],[.059,-.001]],lens,LENS,pick(26,16,9,6));});

  // ==== the engine: a bone-coloured block, plated heads and tops, four stubs on one side and a squeeze-box on the other ====
  {const D0=.860,D1=1.500,L=D1-D0,m=(D0+D1)/2;
   form(0,[[D0,.300,.330,.560],[D0+.020,.340,.310,.580],[D1-.02,.340,.310,.580],[D1+.03,.300,.320,.560]],bone,sheen,{e:5,seg:20});
   form(0,[[D0+.02,.220,.235,.330],[D0+.05,.260,.225,.330],[D1-.05,.260,.225,.330],[D1,.220,.240,.330]],...bright,{e:5,seg:18});
   if(hi)drum([0,.430,D0-.004],'z',[[.0005,-.052],[.050,-.052],[.082,-.044],[.082,-.014],[.060,-.010],[.060,0]],...bright);
   if(hi)drum([0,.640,D0+.010],'z',[[.0005,-.070],[.044,-.070],[.064,-.062],[.064,-.030],[.030,-.024],[.030,.02]],...bright);
   if(close)twin(()=>grid(g,[D0-.034,D0-.062].map(d=>[[.083,.430],[.065,.640]].map(([x,y])=>z([x,y,d]))),ink,rubber,true));
   // the head and its dark cover on the side with the stubs
   form(.140,[[D0+.02,.140,.560,.700],[D0+.04,.170,.550,.715],[D1-.03,.170,.550,.715],[D1-.01,.140,.560,.700]],...bright,{e:6});
   {const n=hi?3:1;for(let j=0;j<n;j++){const a=D0+.045+j*(L-.075)/n,b=a+(L-.075)/n-.016;form(.170,[[a,.110,.705,.782],[a+.012,.128,.700,.796],[b-.012,.128,.700,.796],[b,.110,.705,.782]],coal,gloss,{e:5});
     if(close)for(let k=0;k<4;k++)box(.170,.797,mix(a,b,.2+k*.2),.110,.008,.014,...bright);}}
   for(let j=0;j<4;j++){const d=D0+.095+j*.150;limb([[.200,.640,d,.036],[.270,.634,d,.040],[.330,.610,d,.044]],...bright,pick(16,10,6,4),pick(3,2,1,1));
    drum([.330,.609,d],'x',[[.044,-.004],[.056,.004],[.058,.016],[.050,.022],[.040,.014]],...bright,pick(24,14,7,5));drum([.330,.609,d],'x',[[.041,.012],[.0005,.004]],deep,grille,pick(20,12,6,5));}
   // the plated rail along the top
   form(.020,[[D0+.02,.120,.690,.800],[D0+.05,.150,.690,.824],[D1-.05,.150,.690,.824],[D1-.02,.120,.690,.800]],...bright,{e:5});
   if(close)for(let j=0;j<4;j++)drum([.020,.824,D0+.10+j*.147],'y',[[.036,0],[.036,.010],[.026,.016],[.0005,.018]],...bright,16);
   // the squeeze-box: pipes that fan down from the rail to a row of round mouths
   const n=hi?8:4;
   for(let j=0;j<n;j++){const t=j/(n-1),d=mix(D0+.040,D1-.040,t),e=mix(D0+.010,D1+.020,t),r=hi?.034:.062;
    limb([[-.030,.775,d,r],[-.120,.782,d,r*1.04],[-.215,.735,mix(d,e,.5),r*1.04],[-.300,.650,e,r],[-.345,.590,e,r*.96]],...bright,pick(12,8,5,4),pick(4,2,1,1));
    if(hi)drum([-.352,.580,e],'x',[[.0005,-.018],[.026,-.018],[.038,-.010],[.040,.006],[.030,.014]],...bright,pick(16,10,6,4));}
   if(close)for(const [x,y] of [[-.180,.795],[-.275,.712]])rod([[x,y,D0+.01],[x,y,D1]],.0085,...bright,6);
   // the gearbox runs back under the cowl
   form(0,[[D1,.280,.300,.560],[D1+.12,.240,.300,.520],[D1+.40,.180,.310,.470],[D1+.62,.120,.340,.440]],...bright,{e:4});}

  // ==== inside: floor, two buckets and a bench, the wheel, the driver ====
  face([1.60,2.30,3.00].map(d=>[-1,0,1].map(s=>z([s*(PLAN(d)-.050),.345,d]))),ink,plain,U);
  twin(()=>{
   const seat=(x,d,y,w)=>{form(x,[[d-.24,w*.86,y,y+.120],[d-.21,w,y-.01,y+.150],[d+.17,w,y-.01,y+.120],[d+.20,w*.9,y,y+.100]],pale,hide,{e:4.5,seg:18});
    form(x,[[d+.13,w*.86,y+.09,y+.42],[d+.155,w,y+.07,y+.47],[d+.235,w,y+.07,y+.48],[d+.265,w*.86,y+.10,y+.44]],pale,hide,{e:4,seg:18});
    if(close){for(let k=0;k<4;k++)rod([[x-w*.36+k*w*.24,y+.152,d-.19],[x-w*.36+k*w*.24,y+.148,d+.12]],.0045,[.24,.235,.22],hide,4);}};
   seat(.290,2.260,.380,.400);seat(.275,2.780,.420,.440);
  });
  {const o=[-.290,.900,1.960],ax=[0,.42,.91],at=turned(z(o),ax),v=g.n,R=.150;
   spin(g,(r,_,a)=>at(R+.012*Math.cos(r*2*Math.PI),.012*Math.sin(r*2*Math.PI),a),range(pick(6,5,4,4),t=>[t,0]),pick(28,18,9,6),ink,gloss);
   if(hi)for(let k=0;k<3;k++){const a=k*2*Math.PI/3+Math.PI/2;g.tube([at(.018,-.012,a),at(R,0,a)],.008,.008,{sides:5,c:steel,m:METAL,up:[0,1,0]});}
   for(let i=v;i<g.n;i++){const k=i*17;g.v[k+13]=o[0];g.v[k+14]=o[1];g.v[k+15]=dz(o[2]);g.v[k+16]=3;}
   rod([[-.290,.895,1.945],[-.290,.780,1.690]],.016,...bright,pick(8,6,4,4));}
  // The driver: a dark shirt, a face in the shade, and the hat out through the roof.
  {const x=-.270,d=2.330;
   limb([[x,.520,d+.02,.110],[x,.700,d+.05,.130],[x,.880,d+.05,.150],[x,.990,d+.03,.110],[x,1.040,d+.02,.055]],denim,plain,pick(18,12,7,5));
   ball([x,1.160,d-.005],[.080,.115,.098],flesh,sheen);
   if(hi){ball([x,1.150,d-.100],[.013,.018,.024],flesh,sheen,8);rod([[x-.072,1.182,d-.068],[x,1.184,d-.102],[x+.072,1.182,d-.068]],.0145,deep,gloss,pick(8,6,4,4));ball([x,1.140,d+.030],[.084,.090,.085],[.030,.018,.010],plain);
    limb([[x+.13,.930,d+.02,.056],[x+.170,.800,d-.06,.050],[x+.120,.790,d-.200,.040],[x+.060,.900,d-.345,.034],[x+.050,.930,d-.360,.020]],denim,plain,pick(12,8,5,4));}
   // brim: an oval turned up at the sides; crown: pinched at the front, a crease along its top
   const by=1.268,N=pick(40,26,12,7),rim=(k,a,l=0)=>{const c=Math.cos(a),s=Math.sin(a),rx=mix(.092,.205,k),rd=mix(.112,.258,k);return z([x+rx*c,by+.075*k*k*Math.abs(c)**1.6-.022*k*k*Math.abs(s)**3+l,d+rd*s]);};
   for(const [l,n] of [[.006,U],[-.006,D]])face((hi?[0,.35,.7,1]:[0,1]).map(k=>range(N,t=>rim(k,t*2*Math.PI,l))),ink,satin,n);
   if(hi)grid(g,range(N,t=>[-.006,.006].map(l=>rim(1.004,t*2*Math.PI,l))),coal,satin,false);
   const crown=(k,a)=>{const c=Math.cos(a),s=Math.sin(a),h=.215*k,q=k<.82?1-.16*k:Math.sqrt(Math.max(0,1-((k-.82)/.18)**2))*.868,front=unit(-s),top=smooth((k-.75)/.25);return z([x+.092*q*c*(1-.30*front*k),by+h-.045*top*(1-Math.abs(c)*q)+.014*top*front,d+.112*q*s*(1-.05*k)+.010*k]);};
   grid(g,range(N,t=>(hi?[0,.20,.45,.70,.82,.90,.96,.99,1]:[0,.6,.9,1]).map(k=>crown(k,t*2*Math.PI))),ink,satin,true);
   if(hi)grid(g,range(N,t=>[.03,.19].map(k=>{const p=crown(k,t*2*Math.PI);return [x+(p[0]-x)*1.03,p[1],dz(d)+(p[2]-dz(d))*1.03];})),[.10,.012,.012],sheen,true);}

  const mark=g.n;
  // ==== everything from here on tips up: the body, its glass, the lamps on it, the arm with its levers ====
  const wall=(d,y,l=0)=>z([sideX(d,y)+l,y,d]),back=(x,y,l=0)=>z([x,y,backD(x,y)+l]);
  const bow=u=>{const a=u*Math.PI/2;return Math.sin(a)**.4;}; // (a fraction of the half width; the round of the corner lies near 1)
  twin(()=>{
   const n=pick(26,13,7,3),near=[...K(pick(6,4,2,1),COWL,DOOR[0]),...K(pick(6,3,1,1),DOOR[0],2.42).slice(1),...K(pick(3,2,1,1),2.42,Z-ARCH).slice(1)],ds=[...near,...K(n,-Math.PI/2,Math.asin((3.40-Z)/ARCH)).slice(1).map(a=>Z+ARCH*Math.sin(a))];
   // flank below the belt, its foot turned in
   face(K(pick(9,5,3,2),0,1).map(t=>ds.map(d=>{const h=Math.min(HEM(d),.875);return wall(d,mix(BELT(d),h,t));})),...P,O);
   if(hi)face([0,1].map(k=>ds.map(d=>{const p=wall(d,HEM(d));return [p[0]-k*.050,p[1]+k*.004,p[2]];})),...P,D);
   // the back, round the corner from the end of the flank
   const us=K(pick(16,9,5,3),0,1),low=.690,bx=(u,y)=>sideX(3.40,y)*bow(u);
   face([...K(pick(4,3,1,1),low,BELT(3.5)),...K(pick(4,2,1,1),BELT(3.5),EAVE(3.4)-.16).slice(1)].map(y=>us.map(u=>back(bx(u,y),y))),...P,[.3,0,1]);
   if(hi)face([0,1].map(k=>us.map(u=>{const p=back(bx(u,low),low);return [p[0]*(1-k*.06),p[1],p[2]-k*.05];})),...P,D);
   // posts and windows
   const at=(u,v,l=0)=>{const b=BELT(u),y=mix(b,EAVE(u),v/.35);return wall(u,y,l);},R=pick(5,3,2,1);
   const panes=[[1.720,DOOR[1],[1.880,2.382,.055,.272]],[DOOR[1],3.400,[2.492,3.128,.070,.278]]];
   for(const [a,b,w] of panes){
    const q=.040;
    if(hi){face(holed(at,[a,b,0,.35],w,q,R),...P,O);
     const loop=(o,l)=>{const p=rounded([w[0]-o,w[1]+o,w[2]-o,w[3]+o],q+o*.8,R);return [...p,p[0]].map(([u,v])=>at(u,v,l));};
     if(close)face([[.026,.0005],[.021,.007],[.006,.008],[0,-.002]].map(([o,l])=>loop(o,l)),...P,O);
     face([loop(0,0),loop(0,-.024)],...P,U);}
    else face([0,.35].map(v=>[a,b].map(u=>at(u,v))),...P,O);
    face(K(6,w[0]-.01,w[1]+.01).map(u=>K(5,w[2]-.01,w[3]+.01).map(v=>at(u,v,hi?-.018:.006))),glass,GLASS,O);
   }
   // the window in the back
   const top=()=>EAVE(3.40),slot=[-.215,.215,1.105,1.180];
   {const y0=EAVE(3.4)-.16,xs=us.map(u=>bx(u,1.12)),in0=.300;
    // (outside the slot the panel runs round to the side; across it, it is cut)
    face(K(pick(4,3,2,1),y0,top()).map(y=>[in0,...us.filter((_,i)=>xs[i]>in0+.02).map(u=>bx(u,y))].map(x=>back(x,y))),...P,[.3,0,1]);
    const half=(o,l)=>{const p=rounded([slot[0]-o,slot[1]+o,slot[2]-o,slot[3]+o],.026+o*.7,R),k=R+1;return [...p.slice(k*3),...p.slice(0,k)].map(([x,y])=>[x,y,l]);};
    // right half of the slot, from the middle of its foot round to the middle of its head
    const path=(o,l)=>[[0,slot[2]-o,l],...half(o,l),[0,slot[3]+o,l]],outer=path(0,0).map(([x,y],i,a)=>i===0?[0,y0]:i===a.length-1?[0,top()]:[in0,y0+(top()-y0)*unit((i-1)/(a.length-3))]);
    const edge=outer.map(([x,y],i,a)=>i===1?[in0,y0]:i===a.length-2?[in0,top()]:[x,y]);
    if(hi){face([edge.map(([x,y])=>back(x,y)),path(0,0).map(([x,y])=>back(x,y)),path(0,0).map(([x,y])=>back(x,y,-.024))],...P,B);
     if(close)face([[.024,.0005],[.019,.007],[.006,.008],[0,-.002]].map(([o,l])=>path(o,l).map(([x,y])=>back(x,y,l))),...P,B);}
    else face([y0,top()].map(y=>[0,in0].map(x=>back(x,y))),...P,B);
    face(K(8,0,slot[1]+.01).map(x=>K(4,slot[2]-.01,slot[3]+.01).map(y=>back(x,y,hi?-.018:.006))),glass,GLASS,B);}
   // ---- the roof: from the edge over a round to the opening, whose lip turns down ----
   {const [h0,h1,hw]=HOLE,r=.060,m=R+1,fr=1.655;
    const inner=[...K(3,0,hw-r).slice(0,-1).map(x=>[x,h0]),...range(m,t=>[hw-r+r*Math.sin(t*Math.PI/2),h0+r-r*Math.cos(t*Math.PI/2)]),...K(pick(12,6,3,1),h0+r,h1-r).slice(1,-1).map(d=>[hw,d]),...range(m,t=>[hw-r+r*Math.cos(t*Math.PI/2),h1-r+r*Math.sin(t*Math.PI/2)]),...K(3,hw-r,0).slice(1).map(x=>[x,h1])];
    const E=d=>sideX(d,EAVE(d)),outer=inner.map(([x,d],i)=>{
     if(i<=3){return [E(fr)*(i/3)*.97,fr];}
     if(i<=3+m){const t=(i-3)/m;return t<=.5?[E(fr)*mix(.97,1,t*2),fr]:[E(mix(fr,h0+r,(t-.5)*2)),mix(fr,h0+r,(t-.5)*2)];}
     const j=inner.length-1-i;
     if(j<3){const X=E(3.40)*(j/3)*.80;return [X,backD(X,top())];}
     if(j<=3+m){const t=1-(j-3)/m,u=mix(1,Math.asin(.80**2.5)/(Math.PI/2),t),X=E(3.40)*bow(u);return [X,mix(backD(X,top()),3.40,t<=0?1:0)];}
     const s=(d-(h0+r))/(h1-h0-2*r),q=mix(h0+r,3.40,s);return [E(q),q];});
    // Each line across the roof starts at its edge, rises over a quarter round and runs on to the opening.
    const S=hi?[0,.10,.25,.45,.70,1]:[0,.4,1],rad=.085,lines=outer.map(([x,d],i)=>{const [u,e]=inner[i],l=Math.hypot(u-x,e-d),k=Math.min(.75,rad/l);
     return [...S.map(q=>{const t=k*(1-Math.cos(q*Math.PI/2)),f=1-Math.sin(q*Math.PI/2),X=mix(x,u,t),Q=mix(d,e,t),b=Math.min(Q,3.40);return z([X,ROOF(b)-DROP(b)*f,Q]);}),...(hi?[.5,1]:[1]).map(s=>{const t=mix(k,1,s),X=mix(x,u,t),Q=mix(d,e,t);return z([X,ROOF(Math.min(Q,3.40)),Q]);}),
      ...(hi?[[.004,-.006],[.004,-.034]]:[]).map(([o,y])=>{const c=[0,(h0+h1)/2],w=Math.hypot(u-c[0],e-c[1]);return z([u*(1-o/w),ROOF(e)+y,mix(e,c[1],o/w)]);})];});
    face(lines,...P,[.1,1,0]);
    if(hi){// its lining, and a bead along the gutter
     face(lines.map(l=>[l[2],l[5],l[7],l.at(-1)].map(p=>[p[0]*.975,p[1]-.016,p[2]+(p[2]<dz(1.75)?.02:0)])),tint(paint,.45),PAINT,D);
     if(close)rod(K(pick(16,8,4,2),1.68,3.38).map(d=>[sideX(d,EAVE(d))+.003,EAVE(d)+.001,d]),.0100,...P,6);}
    // the peak over the screen: its underside back to the frame
    face([[fr,EAVE(fr)],[fr+.004,EAVE(fr)-.018],[1.752,EAVE(fr)-.014]].map(([d,y])=>K(4,0,1).map(t=>z([(sideX(Math.max(d,1.66),y)-.001)*t,y,d]))),...P,[0,-.6,-1]);
    face([0,1].map(k=>[[fr,EAVE(fr)],[1.726,EAVE(1.726)]].map(([d,y])=>z([sideX(d,y),mix(y,EAVE(fr)-.018,k),d]))),...P,O);}
   // ---- the screen: a wide low opening over the cowl ----
   {const y0=.880,y1=EAVE(1.655)-.014,sx=(x,y,l=0)=>z([x,y,1.700+(y-y0)*.20+l-.030*(1-(x/.57)**2)]),w=y=>sideX(1.725,y)-.001,s=[.460,.955,1.036],R2=pick(5,3,2,1);
    const arc=(o,l)=>[[0,s[1]-o],...range(R2,t=>[s[0]+o-.024+.024*Math.sin(t*Math.PI/2),s[1]-o+.024-.024*Math.cos(t*Math.PI/2)]),...range(R2,t=>[s[0]+o-.024+.024*Math.cos(t*Math.PI/2),s[2]+o-.024+.024*Math.sin(t*Math.PI/2)]),[0,s[2]+o]].map(([x,y])=>sx(x,y,l));
    const nn=2*(R2+1),out=[[0,y0],...range(nn-1,t=>[w(mix(y0,y1,t)),mix(y0,y1,t)]),[0,y1]].map(([x,y])=>sx(x,y));
    if(hi){face([out,arc(0,0),arc(0,.022)],...P,F);if(close)face([arc(.020,-.0005),arc(.015,-.007),arc(.004,-.007),arc(0,0)],...P,F);}else face([y0,y1].map(y=>[0,w(y)].map(x=>sx(x,y))),...P,F);
    face(K(12,0,s[0]+.01).map(x=>K(4,s[1]-.01,s[2]+.01).map(y=>sx(x,y,hi?.016:-.006))),glass,GLASS,F);}
   // ---- the cowl: a low crown between the belts, a rolled edge round a dark bulkhead ----
   {const cs=K(pick(6,4,2,1),COWL,1.735),xs=K(pick(12,8,4,3),0,1),top=(d,t)=>{const w=sideX(d,BELT(d));return z([w*t,BELT(d)+.040*(1-t**2.6)**.8,d]);};
    face(cs.map(d=>xs.map(t=>top(d,t))),...P,U);
    const ring=(k,l)=>[...xs.map(t=>{const p=top(COWL,t);return [p[0]*(1-k/.5),p[1]-k,p[2]+l];}),...K(pick(6,4,2,1),BELT(COWL),HEM(COWL)).slice(1).map(y=>z([sideX(COWL,y)-k,Math.max(y,HEM(COWL)+k),COWL+l])),z([0,HEM(COWL)+k,COWL+l])];
    face(close?[ring(0,0),ring(.004,-.008),ring(.014,-.011),ring(.026,-.006),ring(.030,.040)]:[ring(0,0),ring(.030,-.004),ring(.030,.040)],...P,F);
    {const r=ring(.029,.034),c=z([0,.60,COWL+.034]);face([r,r.map(()=>c)],ink,satin,F);}
    if(close){for(const [x,y] of [[.10,.80],[.26,.78],[.38,.70]])drum([x,y,COWL+.030],'z',[[.0005,-.014],[.012,-.014],[.014,0]],...bright,8);rod([[.12,.62,COWL+.02],[.12,.62,COWL-.02]],.05,coal,satin,12);}}
   if(!hi)return;
   // ---- beads and shut lines: the door between two posts, its hinges and handle ----
   for(const d of DOOR)rod(K(pick(14,8,3,2),.275,EAVE(d)-.004).map(y=>[sideX(d,y)-.001,y,d]),.0085,...P,pick(6,5,4,4));
   grid(g,K(pick(16,6,2,1),COWL,3.40).map(d=>[[-.016,.0005],[-.010,.009],[.010,.009],[.016,.0005]].map(([y,l])=>wall(d,BELT(d)+y,l))),...P,false);
   grid(g,us.map(u=>[[-.016,.0005],[-.010,.009],[.010,.009],[.016,.0005]].map(([y,l])=>{const h=BELT(3.5)+y;return back(bx(u,h),h,l);})),...P,true);
   if(close){const s=(pts,w=.0045)=>grid(g,pts.map(([d,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],q=Math.hypot(b[0]-a[0],b[1]-a[1]);return [-w,w].map(o=>wall(d-(b[1]-a[1])/q*o,y+(b[0]-a[0])/q*o,.0032));}),shut,satin,false);
    s([...K(16,.870,.300).map(y=>[DOOR[0]+.014,y]),...K(16,DOOR[0]+.022,DOOR[1]-.022).map(d=>[d,.292]),...K(16,.300,.870).map(y=>[DOOR[1]-.014,y])]);
    for(const y of [.400,.760])drum([sideX(DOOR[0],y)+.006,y,DOOR[0]],'y',[[.0005,-.032],[.013,-.030],[.013,.030],[.0005,.032]],...P,9);
    drum([sideX(2.385,.815),.815,2.385],'x',[[.018,-.002],[.018,.010],[.008,.014],[.008,.030]],...bright,12);rod([[sideX(2.385,.815)+.030,.815,2.392],[sideX(2.32,.815)+.030,.813,2.320],[sideX(2.28,.815)+.026,.808,2.285]],.0075,...bright,7);}
  });
  // its inside: a dark skin a little way in, so that it stands on its own when it is up
  if(hi)twin(()=>{
   face(K(3,0,1).map(t=>K(pick(26,13,7,3),COWL+.05,3.38).map(d=>{const h=Math.min(HEM(d),.860);return wall(d,mix(BELT(d)+.02,h,t),-.034);})),tint(paint,.30),satin,I);
   face([.70,.90,1.09].map(y=>K(5,0,.55).map(x=>back(x,y,-.036))),tint(paint,.30),satin,F);
  });
  // the tubs over the rear wheels
  twin(()=>{const w=.500,c=[.440,Z],r=.462;face([0,1].map(k=>K(pick(16,10,5,3),-1.57,1.30).map(a=>z([k?w:.585,c[0]+r*Math.cos(a),c[1]+r*Math.sin(a)]))),ink,satin,D);
   face([0,1].map(k=>K(pick(16,10,5,3),-1.57,1.30).map(a=>z([w,k?c[0]+r*Math.cos(a):.385,c[1]+r*Math.sin(a)]))),ink,satin,O);if(hi)face([0,1].map(k=>K(pick(16,10,5,3),-1.57,1.30).map(a=>z([w-.004,k?c[0]+r*Math.cos(a):.385,c[1]+r*Math.sin(a)]))),ink,satin,I);});
  // ---- a tank across the tail with a lamp at each end, the plate below ----
  {const y=.835,q=backD(0,y)+.052;drum([0,y,q],'x',[[.0005,-.345],[.030,-.345],[.046,-.330],[.050,-.312],[.050,.312],[.046,.330],[.030,.345],[.0005,.345]],...bright,pick(26,16,9,6));
   if(hi)for(const x of [-.205,-.105,.105,.205])drum([x,y,q],'x',[[.050,-.012],[.055,-.010],[.055,.010],[.050,.012]],coal,satin,pick(26,16,9,6));
   twin(()=>{const o=[.265,.835,q+.040];drum(o,'z',[[.040,-.030],[.040,.004],[.034,.010]],...chrome,pick(20,12,7,5));drum(o,'z',[[.034,.006],[.022,.016],[.0005,.020]],scarlet,LIGHT,pick(20,12,7,5));});
   const p=[0,.742],at=(u,v,l)=>z([u,v,backD(0,.742)+.012+l]);
   face([-.040,.040].map(v=>[-.105,.105].map(u=>at(p[0]+u,p[1]+v,0))),[.020,.150,.050],gloss,B);if(hi)face([[-.046,-.004],[-.046,.004],[-.038,.006]].map(([o,l])=>[[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]].map(([a,b])=>at(a*(.065-o),p[1]+b*(0-o),l))),...bright,B);
   if(close)letters(g,(u,v,l)=>at(u,v,l),'HONK 13',0,p[1],.170,.040,[.80,.78,.70],enamel,{lift:.003,pen:.20,gap:1.35});}
  // ---- the arm out of the left window, its hand on the first of two long levers ----
  {const s=-1,a=(x,y,d,r)=>[s*x,y,d,r];
   limb([a(.470,1.020,2.290,.052),a(.560,1.028,2.290,.060),a(.640,.985,2.290,.060)],denim,plain,pick(14,9,6,4));
   limb([a(.620,1.000,2.290,.048),a(.672,.920,2.290,.047),a(.690,.830,2.285,.042),a(.698,.785,2.255,.040),a(.700,.782,2.190,.040),a(.700,.790,2.080,.036),a(.700,.800,1.985,.026)],flesh,sheen);
   ball(a(.700,.806,1.935),[.032,.040,.046],flesh,sheen);
   if(close)for(let k=0;k<4;k++)limb([a(.728,.836-k*.0175,1.950,.0095),a(.738,.838-k*.0175,1.915,.0105),a(.718,.840-k*.0175,1.894,.0095),a(.688,.842-k*.0175,1.902,.0080)],flesh,sheen,7,2);
   for(const [d,y,c] of [[1.925,.860,ink],[2.160,.735,[.70,.68,.62]]]){rod([[s*.655,.440,2.300],[s*.690,y-.02,d]],.0100,...bright,pick(8,6,4,4));ball(a(.690,y,d-.004),[.024,.024,.024],c,gloss,pick(14,10,6,4));}
   if(hi)form(s*.645,[[2.250,.050,.425,.470],[2.262,.066,.410,.490],[2.340,.066,.410,.490],[2.352,.050,.425,.470]],...bright,{e:4});}
  const tip=g.n;
  ctx.frame=[mark,tip];
 },
 };
}

export function openers13f(){
 return {
 // The body tips up about a pin under its tail; the hat stays on its driver, whom the opening in the roof clears.
 honkytonk({g,G,frame:[a,b]}){for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=PIN[0];g.v[o+15]=G.z0+PIN[1];g.v[o+16]=7.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES13F,wheels:WHEELS13F,features:features13f,openers:openers13f};
