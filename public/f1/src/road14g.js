// The lift-body drag car of the 2014 Red Line Club releases: the shell of a 1977 coupe with a split nose, drawn out low
// over a blown eight in a tube frame. The shell tips up from the tail, as on the full-size cars. From photographs of the
// casting; no scans, third-party meshes or badges, and the words on it are invented.
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=3';
import {bent} from './road21forms.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));

// Front axle, length, rear axle; the opening in the bonnet for the air intake [front, rear, half width]; the pin the
// shell tips about [height, distance]; where the driver sits.
const AXLE=.620,END=4.800,REAR=3.770,HOLE=[1.690,2.130,.190],PIN=[.330,4.690],SEAT=3.020;

export const SHAPES14G={
 firebirdfc:{
  thin:true,front:AXLE,length:END,fairing:.06,crisp:.010,clearance:.030,ownDoors:true,eye:.10,central:true,fan:24,columns:14,
  shoulder:[.080,.065],sill:.110,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.24),b=1-smooth((END-d)/.40);return [.080-.040*e-.030*b,.065-.030*e-.022*b];},
  arches:[[.345,.010,0,1],[.435,.012,0,1]],
  body:[[0,.590,.560,.800],[.05,.622,.592,.838],[.15,.656,.626,.872],[.35,.694,.668,.900],[.62,.734,.710,.915],[1.00,.788,.754,.908],[1.40,.836,.790,.896],[1.80,.874,.820,.888],[2.25,.904,.846,.888],[2.70,.910,.866,.894],[3.10,.918,.890,.908],[3.45,.936,.918,.932],[3.80,.952,.940,.944],[4.15,.950,.942,.936],[4.50,.936,.926,.912],[END,.912,.896,.880]],
  nose:[[.120,.040],[.180,.014],[.280,.004],[.340,0],[.360,.018],[.440,.030],[.540,.040],[.590,.050]],
  tail:[[.380,.110],[.460,.060],[.540,.030],[.640,.010],[.760,0],[.860,.010],[.910,.022]],
  sweep:[.110,.040],
  roof:[[2.320,1.010],[2.460,1.150],[2.580,1.248],[2.690,1.300],[2.850,1.324],[3.050,1.330],[3.260,1.316],[3.450,1.276],[3.700,1.190],[3.950,1.090],[4.150,1.010],[4.260,.966]],pull:.050,
  cabin:{a:2.230,b:2.640,c:3.340,d:4.260,base:.740,roof:.540,door:3.130,quarter:3.400,taper:.480,slant:true,crown:.034,round:.080,blend:.22,margin:[.930,.760],trim:.010,pillarless:true,solo:true,frit:.955},
  seat:SEAT,trimming:['#22252a','#2c2f34'],
  cuts:[[0,.04,.09,.15,.22,.30,.38,.46,.54,.62,.70,.78,.85,.92,1],[0,.10,.22,.36,.50,.64,.78,.90,1]],
  bonnet(d,x,{yc,yh,t,f}){
   // a ridge down the middle, wide at the cowl, that runs out to the point of the nose; a dip each side of it
   const on=smooth((d-.02)/.10)*(1-smooth((d-2.10)/.25)),w=mix(.120,.330,unit(d/2));
   return yc+(yh-yc)*f*f+on*.022*(1-smooth((Math.abs(x)-w)/.110))-on*.010*bump(Math.abs(x)-w-.200,.110);
  },
  sideWidth(d,y,{w,t,top,axles}){
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.020*smooth((.150-q)/.130)*smooth((top-.010-y)/.09));});
   // flanks that swell over the wheels and fall in between them, a crease high up, straight below
   const c=y-mix(.600,.760,unit((d-.6)/3)),k=smooth((d-.3)/.4)*(1-smooth((d-4.2)/.5));
   return w-.008-.026*unit((y-.70)/.25)**2-.030*smooth((.50-y)/.36)+k*.010*bump(c,.030)-k*.008*bump(c+.090,.060)*bump(d-2.1,.9)+o;
  },
  hem:(d,open)=>Math.max(open,d<.40?mix(.125,.110,d/.4):d>3.95?mix(.250,.400,smooth((d-4.00)/.65)):.110),floor:d=>d>3.95?.400:.105,
 },
};
export const WHEELS14G={
 // five round holes behind, five narrow spokes ahead, all plated
 firebirdfc:{count:5,lip:.030,holes:[.108,.0300,1.35],dish:.050,polished:true,hub:true,caliper:'#1c1d20',cap:'#d9dcdf',
  front:{count:5,width:.026,lip:.018,twist:0,dish:.016,polished:true,hub:true,taper:[1.05,1.0,1.15,1.35],cap:'#d9dcdf',caliper:'#1c1d20'}},
};

// What stays on the ground: the frame, the engine, the driver's place, axles. (low: under a shell with a lower roof and an unbroken
// bonnet, the cage and the intake are cut down to fit)
export function chassis(ctx,kit,low=false){
 const lo=y=>low?y-.150*smooth((y-.80)/.30):y;
 const {g,G,hero,close,hi,far,dz}=ctx,{C,CHROME,METAL,steel,red,rubber,enamel,range,grid,lin,pair}=kit,twin=fn=>pair(g,fn),{shop}=clubTools(kit),{rod,box,drum}=shop(ctx);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),brushed=C(.30,.80,.35),ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],tin=[[.52,.53,.55],brushed],frame=[[.030,.032,.036],gloss],hide=C(.60,.03,.10),bucket=lin('#26282c');
 const pick=(a,b,c,d)=>hero?a:close?b:hi?c:d,sides=pick(10,7,6,4),R=.021;
 const form=(x,rows,c,m,{e=4,seg=14}={})=>g.loft(rows.map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e})),{seg:far?6:hero?seg:close?10:hi?6:4,sub:1,c,m});
 const bar=(pts,r=R,[c,m]=frame,n=sides)=>rod(pts,r,c,m,n);
 const Z=REAR,E0=1.520,E1=2.200;
 // ---- the frame: two rails a side with struts between them, crossbars ----
 twin(()=>{
  bar([[.270,.150,.200],[.330,.150,1.200],[.360,.150,2.300],[.360,.170,3.500],[.300,.300,4.250]],R*1.15);
  if(far)return;
  bar([[.250,.300,.360],[.320,.380,1.250],[.360,.430,2.300],[.360,.470,3.300],[.310,.470,4.100]]);
  const S=[[.60,.150,.318],[1.24,.150,.380],[2.26,.150,.430],[2.75,.150,.448],[3.36,.170,.470],[4.10,.260,.470]];
  for(const [d,a,b] of S)bar([[mix(.28,.36,unit((d-.3)/2)),a,d],[mix(.28,.36,unit((d-.3)/2)),b,d]],R*.8);
  if(hi)for(let i=1;i<S.length;i++)bar([[mix(.28,.36,unit((S[i-1][0]-.3)/2)),S[i-1][1],S[i-1][0]],[mix(.28,.36,unit((S[i][0]-.3)/2)),S[i][2],S[i][0]]],R*.65);
 });
 if(!far)for(const [d,y,w] of [[.24,.150,.27],[.37,.300,.25],[1.24,.150,.33],[2.30,.430,.36],[3.34,.160,.36],[4.10,.470,.31]])bar([[-w,y,d],[w,y,d]],R*.8);
 // sheet-metal pan, the bulkhead between engine and driver, tin sides
 form(0,[[.30,.50,.108,.120],[1.30,.62,.106,.118],[2.30,1.02,.106,.118],[3.42,1.02,.118,.130]],...tin,{e:10,seg:8});
 if(hi){
  grid(g,[[.118,.500],[.480,.520],[.700,.440],[.800,.250]].map(([y,w])=>range(6,t=>[mix(-w,w,t),y,dz(2.360)])),...tin,true);
  twin(()=>{grid(g,[2.360,2.800,3.300].map(d=>[[.500,.118,dz(d)],[.515,.300,dz(d)],[.500,.470,dz(d)]]),...tin);grid(g,[2.360,2.800,3.300].map(d=>[[.492,.118,dz(d)],[.507,.300,dz(d)],[.492,.470,dz(d)]]),...tin,true);});
 }
 // ---- the tank in the nose, front axle, steering ----
 form(0,[[.300,.36,.200,.420],[.320,.42,.190,.440],[.520,.42,.190,.440],[.540,.36,.200,.420]],...chrome,{e:5,seg:16});
 if(hi)drum([.100,.440,.420],'y',[[.050,-.01],[.050,.020],[.040,.030],[.0005,.032]],red,enamel,pick(16,12,8,6));
 rod([[-G.trackF/2+.06,G.rF,AXLE],[G.trackF/2-.06,G.rF,AXLE]],.026,...chrome,sides);
 if(hi)twin(()=>{bar([[.300,.150,1.050],[.560,G.rF-.02,AXLE+.02]],.015,chrome);bar([[.580,G.rF+.02,AXLE+.10],[0,G.rF+.06,AXLE+.13]],.011,chrome);
  drum([G.trackF/2-.105,G.rF,AXLE],'x',[[.128,-.006],[.128,.006],[.050,.008]],...tin,pick(26,18,10,6));if(close)box(G.trackF/2-.115,G.rF+.02,AXLE+.115,.050,.090,.060,red,enamel);});
 // ---- the engine: block, heads and covers, blower and its drive, headers down under the sill ----
 form(0,[[E0,.30,.240,.600],[E0+.03,.36,.230,.620],[E1-.03,.36,.230,.620],[E1,.30,.240,.600]],coal,satin,{e:4,seg:16});form(0,[[E0+.04,.26,.130,.250],[E1-.04,.26,.130,.250]],...tin,{e:5});
 twin(()=>{
  const v=g.n;g.loft([[E0+.02,.140],[E0+.04,.172],[E1-.04,.172],[E1-.02,.140]].map(([d,w])=>({z:dz(d),x:0,w,top:.046,bot:-.060,e:3.6})),{seg:hero?18:close?10:6,sub:1,c:red,m:enamel});
  const a=-.70,co=Math.cos(a),sn=Math.sin(a);for(let i=v;i<g.n;i++){const o=i*17,x=g.v[o],y=g.v[o+1],nx=g.v[o+3],ny=g.v[o+4];g.v[o]=.250+x*co-y*sn;g.v[o+1]=.630+x*sn+y*co;g.v[o+3]=nx*co-ny*sn;g.v[o+4]=nx*sn+ny*co;}
  const n=far?2:4;for(let j=0;j<n;j++){const d=E0+.11+j*.160*(far?3:1);
   // a pipe from each port, all four swept back side by side
   rod(bent([[.260,.540,d],[.430,.470,d+.02],[.560,.235,d+.20+j*.012],[.925,.150,d+.40-j*.055]],.13,pick(5,3,2,1)),.041,...chrome,pick(12,8,6,4));
   if(close){const p=[.927,.1495,d+.402-j*.055];drum(p,'x',[[.035,-.002],[.026,-.012],[.0005,-.014]],ink,satin,10);drum([.270,.672,d],'y',[[.018,-.02],[.018,.024],[.0005,.030]],...chrome,8);rod([[.272,.700,d],[.230,.735,d+.04],[.090,.700,E1+.06]],.0065,[.70,.42,.02],rubber,5);}}
 });
 form(0,[[E0+.05,.25,.600,.720],[E1-.05,.25,.600,.720]],...tin,{e:5});
 form(0,[[E0+.040,.230,.715,.838],[E0+.060,.270,.706,.850],[E1-.090,.270,.706,.850],[E1-.070,.230,.715,.838]],...chrome,{e:4,seg:hero?22:14});
 if(hi)for(let j=0;j<(close?8:4);j++){const d=E0+.095+j*(close?.0620:.124);form(0,[[d-.012,.275,.708,.852],[d-.007,.300,.698,.862],[d+.007,.300,.698,.862],[d+.012,.275,.708,.852]],...chrome,{e:4,seg:hero?18:10});}
 drum([0,.780,E0-.030],'z',[[.0005,-.060],[.040,-.060],[.080,-.054],[.080,.050]],...chrome,pick(24,16,10,6));drum([0,.330,E0-.030],'z',[[.0005,-.050],[.050,-.050],[.092,-.044],[.092,.040]],...chrome,pick(24,16,10,6));
 if(!far){twin(()=>grid(g,[[.083,.780],[.095,.330]].map(([x,y])=>[[x,y,dz(E0-.075)],[x,y,dz(E0+.005)]]),ink,rubber));if(close)drum([.130,.560,E0-.030],'z',[[.0005,-.046],[.040,-.044],[.046,-.036],[.046,.02]],...chrome,16);}
 // the intake that stands out of the bonnet: a plated box, three round butterflies in its open face
 if(low){form(0,[[E0+.10,.200,.850,.880],[E0+.12,.250,.848,.905],[E1-.16,.250,.848,.895],[E1-.14,.200,.850,.875]],...chrome,{e:6,seg:18});if(hi)for(const x of [-.075,.075])drum([x,.886,E0+.092],'z',[[.0005,-.004],[.022,-.004],[.024,-.010],[.028,-.010],[.028,.006]],red,enamel,pick(18,12,8,6));}
 else {const [a,b]=[HOLE[0]+.030,HOLE[1]-.030],w=.300;
  form(0,[[a+.05,.200,.840,.900],[b-.02,.200,.840,.900]],...tin,{e:5});
  form(0,[[a,w,.893,1.002],[a+.012,w+.012,.888,1.008],[mix(a,b,.55),w,.888,.996],[b-.02,w*.82,.888,.944],[b,w*.70,.890,.920]],...chrome,{e:6,seg:18});
  if(!far){grid(g,[.906,.990].map(y=>[-.136,.136].map(x=>[x,y,dz(a-.003)])),ink,satin,true);if(hi)for(const x of [-.090,0,.090])drum([x,.948,a-.006],'z',[[.0005,-.004],[.034,-.004],[.036,-.012],[.042,-.012],[.042,.004]],...(close?[red,enamel]:chrome),pick(18,12,8,6));}}
 // ---- clutch can, gearbox with its levers, shaft, rear axle, brakes ----
 if(!far)form(0,[[E1,.40,.170,.560],[E1+.10,.36,.190,.530],[E1+.150,.22,.240,.460]],...tin,{e:2.4,seg:18});
 if(hi){form(0,[[2.340,.18,.250,.430],[2.780,.17,.250,.420]],...tin,{e:3,seg:14});if(close)for(const d of [2.47,2.58,2.69]){form(0,[[d-.014,.215,.238,.440],[d+.014,.215,.238,.440]],...chrome,{e:2.6,seg:14});rod([[-.120,.400,d],[-.150,.560,d-.04]],.007,...chrome,6);drum([-.150,.570,d-.04],'y',[[.0005,-.014],[.016,-.008],[.016,.008],[.0005,.016]],red,enamel,8);}
  rod([[0,.340,2.760],[0,.355,Z-.16]],.036,...chrome,sides);}
 rod([[-G.trackR/2+.12,G.rR,Z],[G.trackR/2-.12,G.rR,Z]],.052,coal,gloss,pick(14,9,6,4));
 if(!far)drum([0,G.rR,Z],'z',[[.0005,-.19],[.080,-.17],[.150,-.06],[.150,.04],[.110,.10],[.0005,.13]],...tin,pick(26,16,10,6));
 if(hi)twin(()=>{drum([.470,G.rR,Z],'x',[[.155,-.008],[.155,.008],[.060,.012]],...tin,pick(28,18,10,6));if(close)box(.470,G.rR+.090,Z-.110,.070,.110,.060,red,enamel);bar([[.330,.170,3.300],[.330,G.rR,Z]]);});
 // ---- two long arms out behind, a small wheel at the end of each; what slows it is packed in the tail ----
 twin(()=>{rod([[.170,.330,Z+.10],[.150,.150,4.700]],.016,...chrome,sides);if(hi)rod([[.170,.480,Z+.16],[.150,.170,4.660]],.012,...chrome,sides);drum([.150,.094,4.720],'x',[[.0005,-.026],[.070,-.026],[.082,-.018],[.082,.018],[.070,.026],[.0005,.026]],...chrome,pick(20,14,8,6));});
 if(!close)return;
 // ---- the driver's place: a bucket in the middle, belts, a cage over it, a small wheel, a fire bottle ----
 g.loft([[SEAT-.26,.36,.190,.300],[SEAT-.18,.44,.175,.330],[SEAT+.10,.44,.175,.335],[SEAT+.19,.42,.180,.480],[SEAT+.25,.40,.260,.800],[SEAT+.32,.32,.420,.930],[SEAT+.35,.24,.500,.900]].map(([d,w,b,t])=>({z:dz(d),x:0,w,bot:b,top:t,e:3.2})),{seg:hero?24:12,sub:hero?2:1,c:bucket,m:hide});
 for(const x of [-.075,.075])grid(g,[[.905,SEAT+.262],[.760,SEAT+.232],[.560,SEAT+.196],[.350,SEAT+.100],[.342,SEAT-.060]].map(([y,d])=>[-.024,.024].map(k=>[x*(y>.4?1:.6)+k,y,dz(d)-.012])),red,hide,true);
 twin(()=>{
  bar(bent([[.360,.450,3.360],[.350,lo(.900),3.360],[.230,lo(1.225),3.300],[0,lo(1.255),3.300]],.16,5),.022);bar(bent([[.360,.430,2.420],[.340,.840,2.440],[.240,lo(1.205),2.860],[.225,lo(1.222),3.300]],.16,4),.020);
  bar([[.340,.830,2.440],[0,.830,2.440]],.018);bar([[.350,lo(.880),3.360],[.310,.470,4.100]],.018);bar([[.355,.640,3.360],[.352,.560,2.430]],.018);bar([[.150,lo(1.243),3.300],[.150,.900,3.375],[0,.900,3.375]],.014);
  rod([[.400,.200,2.760],[.400,.200,3.120]],.052,red,enamel,12);drum([.400,.200,3.140],'z',[[.030,-.01],[.024,.02],[.0005,.026]],...chrome,10);
  drum([.420,.560,2.420],'z',[[.0005,.026],[.044,.024],[.046,.010],[.046,-.02]],ink,satin,14);
 });
 form(0,[[2.420,.52,.690,.840],[2.460,.50,.690,.840]],ink,satin,{e:5,seg:14});for(const x of [-.150,-.050,.050,.150])drum([x,.770,2.466],'z',[[.034,-.004],[.034,.006],[.028,.004],[.0005,.004]],...chrome,12);
 {const o=[0,.660,SEAT-.360],at=(r,a)=>[o[0]+r*Math.cos(a),o[1]+r*Math.sin(a)*.94,dz(o[2]+r*Math.sin(a)*.34)];rod([[0,.620,2.470],[0,.655,SEAT-.370]],.013,...chrome,7);
  const v=g.n;g.tube(range(hero?30:20,t=>at(.120,t*2*Math.PI)),.012,.012,{sides:6,c:ink,m:hide,up:[0,0,1]});for(let j=0;j<3;j++){const a=j*2*Math.PI/3+Math.PI/2;g.tube([at(.012,a),at(.114,a)],.009,.006,{sides:5,c:steel,m:METAL,up:[0,0,1]});}
  for(let i=v;i<g.n;i++){const k=i*17;g.v[k+13]=o[0];g.v[k+14]=o[1];g.v[k+15]=dz(o[2]);g.v[k+16]=3;}}
}

export function features14g(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,red,enamel,seal,range,tint,grid}=kit,{shop}=clubTools(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],chrome=[steel,CHROME],white=[[.80,.80,.78],gloss];
 return {
 firebirdfc(ctx){
  const {g,G,hero,close,hi,far,paint,PAINT,bonnet,side,screen,dz,line,twin,blob,prow,stern}=ctx,{rod,box}=shop(ctx),shut=tint(paint,.12);
  const face=prow,n=hero?22:close?14:hi?9:5;
  twin(()=>{
   // Nose: a long dark opening each side of a painted beak, two square lamps in each behind fine mesh; under them the
   // white bumper, a blunt band that runs round the corners.
   const M=[[.100,.420,.540],[.150,.404,.560],[.560,.404,.556],[.700,.420,.540]];
   blob(face,M,deep,satin,.012,{n,across:close?5:3,r0:.030,r1:.040,rim:far?null:[.016,paint,PAINT,.026]});
   if(hi)for(let i=0;i<(hero?20:close?12:6);i++){const x=.120+i*(hero?.0290:close?.0480:.095);line(face,[[x,.418],[x+.020,.544]],.0030,[.10,.105,.11],satin,.016);}
   if(hi)for(let j=1;j<(close?6:3);j++){const y=mix(.408,.556,j/(close?6:3));line(face,[[.110,y],[.400,y],[.685,y]],.0028,[.10,.105,.11],satin,.017);}
   for(const [a,b] of [[.395,.525],[.545,.672]])blob(face,[[a,.428,.534],[b,.428,.534]],[.82,.85,.88],LENS,.024,{n:close?6:2,across:close?4:2,r0:.010,r1:.010,rim:far?null:[.008,...chrome,.028]});
   const B=far?[[.130,.004],[.250,.036],[.372,.004]]:[[.116,-.02],[.122,.014],[.150,.030],[.250,.038],[.330,.034],[.356,.022],[.366,.002]];
   grid(g,range(n,u=>B.map(([y,l])=>{const x=u*.990;return face(x,y,l*(.35+.65*smooth((1.02-x)/.20)));})),...white,true);
   if(hi)line(face,[[0,.372],[.400,.372],[.800,.372]],.0050,[.62,.030,.018],enamel,.022);
   // Tail: a plain panel with three dark slats a side, the lamps behind them painted on.
   blob(stern,[[.200,.620,.800],[.720,.620,.800],[.760,.640,.785]],ink,satin,.008,{n:close?12:5,across:3,r0:.012,r1:.020});
   if(!far)for(let j=0;j<4;j++){const y=.640+j*.0385;blob(stern,[[.220,y,y+.026],[.735,y,y+.026]],[.46,.020,.016],LIGHT,.013,{n:close?10:5,across:2,r0:.006,r1:.006});}
   if(far)return;
   // ---- slim edges of the glass, the shut lines the full-size car has painted on, the lip of the opening ----
   if(hi)g.tube([...range(6,t=>{const p=screen(0,mix(0,.97,t),.985);return [p[0]+.003,p[1]+.005,p[2]];}),...range(6,t=>{const p=screen(0,.985,mix(.97,0,t));return [p[0],p[1]+.005,p[2]];})],.0060,.0050,{sides:hero?6:4,c:ink,m:satin});
   if(hi)line(side,[[2.260,.840],[2.250,.600],[2.262,.180],[2.300,.150],[3.080,.150],[3.130,.190],[3.180,.420],[3.190,.880]],.0036,shut,seal,.003);
   if(hi)line(side,[[3.010,.800],[3.110,.804]],.0110,deep,satin,.005);
  });
  // The lip round the opening in the bonnet.
  if(hi){const [a,b,w]=HOLE;g.tube([[a,0],[a,w],[mix(a,b,.5),w],[b,w],[b,0],[b,-w],[mix(a,b,.5),-w],[a,-w],[a,0]].map(([d,x])=>bonnet(d,x,.003)),.0070,.0060,{sides:hero?6:4,c:ink,m:satin});}
  // The spoiler: the fastback swept up off the deck to a high edge between two plates that grow out of the flanks.
  {const W=.800,m=hero?22:close?14:hi?8:4,rise=[[4.140,.004],[4.280,.014],[4.420,.056],[4.560,.122],[4.700,.200],[4.780,.246],[4.796,.250],[4.796,.232],[4.700,.170],[4.560,.080],[4.500,.004]];
   const at=(d,x,l)=>{const q=bonnet(Math.min(d,4.62),x,0);return [x,q[1]+l*(1-.10*(1-(x/W)**2)),dz(d)];};
   grid(g,range(m,t=>rise.map(([d,l])=>at(d,mix(-W,W,t),l))),paint,PAINT,true);
   twin(()=>{
    // (each plate: its upper edge climbs ahead of the blade, its foot follows the shoulder of the car)
    const up=t=>{const d=mix(3.980,4.796,t);return [d,bonnet(Math.min(d,4.62),.800)[1]+.006+.285*smooth(t*1.02)**1.05];},K=range(close?14:hi?8:4,t=>t);
    const wall=o=>K.map(t=>{const [d,y]=up(t),f=side(Math.min(d,4.74),.800,.002),x=Math.abs(f[0]);return [[x+o*0,.800,dz(d)],[mix(x,W+.040,.55)+o,mix(.800,y,.45),dz(d)],[W+.030+o,y,dz(d)]];});
    const out=wall(0),inn=wall(-.022);grid(g,out,paint,PAINT,true);grid(g,inn,paint,PAINT);
    grid(g,K.map((_,i)=>[out[i][2],inn[i][2]]),paint,PAINT,true);grid(g,[0,1,2].map(j=>[out.at(-1)[j],inn.at(-1)[j]]),paint,PAINT);
   });}
  if(hi){box(0,.560,4.760,.300,.170,.060,ink,satin);if(hero)tag(ctx,.560,dz(4.794),1,'WILD 77',[.012,.012,.013],[.86,.80,.20],.220,.070);}
  for(const k of [1])hoop(ctx,k,[[G.rR-.050,.0010],[G.rR-.052,.0050],[G.rR-.058,.0050],[G.rR-.060,.0010]],[.62,.62,.60],enamel);
  ctx.frame=g.i.length;
  if(!hero)chassis(ctx,kit);
 },
 };
}

export function openers14g(kit,{carve,above}){
 const {C,PAINT}=kit;
 return {
 // The whole shell, its glass with it, tips up about a pin under the tail; the opening in its bonnet clears the intake.
 firebirdfc(ctx,parts){
  const {G,S,paint}=ctx,[a,b,w]=HOLE,hinge=[7,0,...PIN],inside=[.012,[.30,.31,.33],C(.45,.04,.40)],back=r=>r[12]>.84?inside:null,out=above([[w,a],[w,b],[-w,a],[-w,b]]);
  const hatch=([x,y,d])=>Math.abs(x)<w+.12&&d>a-.12&&d<b+.12&&y>.70;
  carve(ctx,[
   // (the shared body's own floor is thrown away)
   {pick:([x,y,d],t)=>t<parts.cabin&&Math.abs(x)<.80&&y<S.floor(d)+.012&&d>.12&&d<4.30},
   {pick:(c,t)=>t<parts.cabin&&hatch(c),cut:out,rest:hinge},
   {pick:(c,t)=>t<parts.cabin,hinge,back},
   {pick:(c,t)=>t<parts.interior||t>=parts.features&&t<ctx.frame,hinge},
  ],kit);
  chassis(ctx,kit);
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES14G,wheels:WHEELS14G,features:features14g,openers:openers14g};
