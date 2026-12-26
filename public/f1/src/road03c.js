// The timbered estate of 1940, a club car of 2003, in the form of road06.js: full wings and a high bonnet with a blown eight standing through
// it, blond rails round dark boards, a round roof with two surfboards held down by grey straps. The bonnet lifts at its nose. From photographs
// of the casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {range,undress,facing,rounded} from './road21forms.js?v=1';
import {parts26} from './road26f.js?v=3';
import {tower10} from './road10b.js?v=2';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
// A smooth curve through [d, value] points.
const flow=l=>d=>{if(d<=l[0][0])return l[0][1];if(d>=l.at(-1)[0])return l.at(-1)[1];let i=0;while(i<l.length-2&&l[i+1][0]<d)i++;const s=j=>j<=0?(l[1][1]-l[0][1])/(l[1][0]-l[0][0]):j>=l.length-1?(l[j][1]-l[j-1][1])/(l[j][0]-l[j-1][0]):(l[j+1][1]-l[j-1][1])/(l[j+1][0]-l[j-1][0]);
 const [a,b]=[l[i],l[i+1]],h=b[0]-a[0],t=(d-a[0])/h;return (2*t**3-3*t*t+1)*a[1]+(t**3-2*t*t+t)*h*s(i)+(3*t*t-2*t**3)*b[1]+(t**3-t*t)*h*s(i+1);};

// Distances run back from the bumper. Axles; the nose of the bonnet; where the timber begins and ends at its foot; the bonnet's lid [front, rear,
// how far down its side it reaches]; the belt, the eave, the foot of the timber.
const A=.620,Z=A+2.845,NOSE=.040,WOOD=1.445,AFT=4.420,LID=[.220,1.330,.200],BELT=1.262,EAVE=1.655,SILL=.440;
// The hole in the lid [front, rear], half its width, and the eight in it, as tower10 takes it.
const HOLE=[.555,1.180],HALF=.285,MILL={hole:HOLE,half:HALF,K:1.04,up:1.057,mid:.858,well:false,scoop:[.045,.046,.050]};
const TOP=flow([[NOSE,1.170],[.075,1.232],[.150,1.258],[.400,1.270],[.90,1.274],[1.30,1.262],[1.50,1.232]]);
const SIDE=flow([[NOSE,.960],[.450,1.010],[1.00,1.060],[1.50,1.110]]);
const WIDE=flow([[NOSE,.022],[.060,.090],[.100,.150],[.170,.215],[.330,.300],[.60,.405],[1.00,.530],[1.50,.680]]);
const POWER=flow([[NOSE,2.1],[.80,2.3],[1.50,2.8]]);
// The wings and the boards between them: crown, its place across the car, outer edge.
const CREST=flow([[0,.590],[.030,.720],[.080,.830],[.180,.932],[.350,.998],[.550,1.012],[.750,.985],[.950,.900],[1.120,.765],[1.250,.610],[1.360,.470],[1.480,.396],[1.640,.386],[2.720,.386],[2.820,.430],[2.920,.560],[3.040,.730],[3.200,.868],[3.420,.944],[3.620,.944],[3.800,.888],[4.000,.768],[4.200,.590],[4.320,.440],[4.400,.340]]);
const MID=flow([[0,.590],[.300,.630],[.800,.650],[1.200,.690],[1.450,.750],[2.750,.770],[3.200,.785],[3.900,.780],[4.400,.700]]);
const OUT=flow([[0,.700],[.060,.795],[.250,.868],[.600,.896],[1.000,.880],[1.400,.856],[2.750,.860],[3.200,.900],[3.500,.914],[3.900,.900],[4.200,.846],[4.400,.750]]);
const ARCHES=[[A,.345,.388],[Z,.388,.425]];
const LIP=d=>{for(const [c,y,r] of ARCHES)if(Math.abs(d-c)<r)return Math.min(CREST(d)-.020,Math.max(d<.26?.330:d>3.86?.280:.262,y+Math.sqrt(r*r-(d-c)**2)));return Math.min(CREST(d)-.020,d<.26?.330:d>3.86?.280:.262);};
// The timber house: half its width by height, its two ends, which lean in as they rise; the roof over it.
const HOUSE=y=>y<BELT?.752-.050*((BELT-y)/.80)**2:mix(.752,.672,(y-BELT)/(EAVE-BELT));
const FORE=y=>WOOD+(y>BELT?.750*(y-BELT):0),REARS=y=>AFT-(y>.80?.160*(y-.80):0);
const roofX=d=>.704-.050*(1-unit((d-1.722)/.30))**2-.030*unit((d-4.08)/.20)**2,CROWN=flow([[1.722,1.690],[1.800,1.738],[2.000,1.800],[2.450,1.850],[3.100,1.866],[3.700,1.850],[4.050,1.806],[4.200,1.762],[4.290,1.704]]);
const roof=(d,k,l=0)=>[roofX(d)*k,EAVE+.004+(CROWN(d)-EAVE)*Math.max(0,1-Math.abs(k)**3.2)**.60+l,d-.060*(1-k*k)*(1-smooth((d-1.722)/.40))+.040*(1-k*k)*smooth((d-4.08)/.20)];

export const SHAPES03C={
 woody40:{
  // (the skin of the shared body is dropped again in features03c: every panel of this one is its own)
  front:A,length:4.405,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.20,
  shoulder:[.030,.025],sill:.270,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.05,.2,0,1],[.05,.2,0,1]],
  body:[[0,.960,.950,.700],[1.2,1.150,1.140,.800],[2.40,1.180,1.170,.800],[4.405,1.150,1.140,.720]],
  nose:[[.34,.01],[.60,0],[.79,.004]],tail:[[.34,.01],[.50,0],[.98,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[1.540,1.160],top:[1.580,1.180,1.640],bow:0,bare:true},a:1.480,b:1.720,c:2.900,d:3.100,base:.640,roof:.580,door:2.350,quarter:2.80,frit:.5},
  seat:2.170,trimming:['#3a2a1a','#2a2c30'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,.270),floor:()=>.270,
 },
};
export const WHEELS03C={
 // a plated dish pierced by five short windows
 woody40:{polished:true,hub:true,count:5,width:.0560,lip:.030,twist:0,dish:.014,taper:[.95,1.05,1.25,1.45],caliper:'#1c1d20',cap:'#e8eaec'},
};

// The bonnet: at (distance, k) with k 0 at the widest line and 1 on the middle; its side by height. The nose leans back.
const lean=(d,y)=>d+.030*unit((y-.60)/.66)**1.3*(1-smooth((d-NOSE)/.60));
const over=(d,k)=>{const a=k*Math.PI/2,p=2/POWER(d),b=SIDE(d);return [WIDE(d)*Math.max(0,Math.cos(a))**p,b+(TOP(d)-b)*Math.sin(a)**p,d];};
const under=(d,y)=>[WIDE(d)*(1-.08*unit((SIDE(d)-y)/.60)**2),y,d];

export function features03c(kit){
 const {C,GLASS,LIGHT,LENS,CHROME,METAL,glass,steel,rubber,enamel,grille,tint,grid}=kit;
 const {shop,spin,turned}=clubTools(kit),{tag,hoop}=parts26(kit),tower=tower10(kit);
 const satin=C(.42,.1,.35),gloss=C(.12,.06,.09),hide=C(.55,.03,.05),plain=C(.62,.02,.05),plated=C(.13,.92,.50),timber=C(.34,.03,.40),board=C(.40,.03,.30);
 const deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026],dark=[.030,.031,.035],scarlet=[.62,.014,.012],bright=[[.78,.78,.79],plated],chrome=[steel,CHROME],pale=[.760,.440,.165],brown=[.340,.100,.026],oxblood=[.110,.062,.030],cream=[.800,.660,.400],strap=[.270,.280,.300],amber=[.95,.34,.02];
 return {
 woody40(ctx){
  const {g,G,hero,close,hi,paint,PAINT,dz,twin}=ctx,{rod,drum,box}=shop(ctx),face=facing(g,grid),P=[paint,PAINT],W=[pale,timber],M=[brown,board],shut=tint(paint,.13);
  undress(g);
  const F=[0,0,-1],O=[1,0,0],I=[-1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0],z=p=>[p[0],p[1],dz(p[2])],pick=(a,b,c,d)=>hero?a:close?b:hi?c:d;
  const K=(n,a,b)=>range(n,t=>mix(a,b,t)),un=p=>[p[0],p[1],p[2]-dz(0)];
  const form=(x,rows,c,m,{e=4,seg=16,sub=hero?2:1}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?10:hi?6:5,sub,c,m});
  // Points of the body's skin, lifted along its normal.
  const skin=(f)=>(u,v,l=0)=>{const p=f(u,v),q=[p[0],p[1],lean(p[2],p[1])];if(!l)return z(q);const e=.004,a=f(u+e,v),b=f(u,v+e),A1=[a[0]-p[0],a[1]-p[1],a[2]-p[2]],B1=[b[0]-p[0],b[1]-p[1],b[2]-p[2]],n=[A1[1]*B1[2]-A1[2]*B1[1],A1[2]*B1[0]-A1[0]*B1[2],A1[0]*B1[1]-A1[1]*B1[0]],s=Math.hypot(...n)||1,w=(n[0]*Math.sign(p[0]||1)*(Math.abs(p[0])>.02?1:0)+n[1]*.6)<0?-1:1;return z(q.map((x,i)=>x+l*w*n[i]/s));};
  const hood=skin((d,k)=>{const p=over(d,k>1?2-k:k);return k>1?[-p[0],p[1],p[2]]:p;}),flank=skin((d,y)=>under(d,y));
  const wall=(d,y,l=0)=>z([HOUSE(y)+l,y,d]);

  // ==== the floor, the axles, two pipes ====
  face([.60,1.45,4.20].map((d,i)=>[-1,0,1].map(s=>z([s*[.34,.70,.70][i],.270,d]))),ink,plain,D);
  for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.70,r,d],[.70,r,d]],.036,coal,gloss,pick(12,8,5,4));
  if(hi)twin(()=>{rod([[.300,.245,1.40],[.340,.235,3.70],[.340,.235,4.46]],.024,...bright,pick(12,8,5,4));drum([.340,.235,4.46],'z',[[.024,-.01],[.028,.004],[.024,.012],[.020,.006],[.0005,-.05]],...bright,pick(16,10,6,4));});

  // ==== the wings and boards, one piece from the lamps to the tail ====
  twin(()=>{
   const near=(c,r,n)=>K(n,-1,1).map(a=>c+r*Math.sin(a*Math.PI/2)),ds=[...new Set([0,.012,.035,.070,.112,...(close?[.155,.198]:[]),...near(A,.3875,pick(24,15,7,4)).filter(d=>d>.14),...K(pick(9,6,3,2),1.02,1.50),...K(pick(4,3,2,1),1.46,2.70),...K(pick(4,3,2,1),2.76,2.98),...near(Z,.4245,pick(26,16,8,5)),...K(pick(7,4,2,1),3.92,4.40)].map(d=>+d.toFixed(4)))].sort((a,b)=>a-b).filter((d,i,l)=>!i||i===l.length-1||ARCHES.some(([c,y,q])=>Math.abs(Math.abs(d-c)-q)<.0012)||Math.min(d-l[i-1],l[i+1]-d)>.008); // (no slivers: they make a crease in the light)
   const inner=(d,y)=>d<WOOD?mix(under(Math.max(d,NOSE),Math.min(y,SIDE(d)))[0],HOUSE(y),smooth((d-1.26)/.18)):HOUSE(y)-(d>4.28?.02:0);
   const wing=(d,k)=>{ // (k -1 where it meets the body, 0 on the crown, 1 at the lip)
    const c=CREST(d),m=Math.min(MID(d),OUT(d)-.03),s=Math.sin(Math.abs(k)*Math.PI/2),q=Math.max(0,Math.cos(k*Math.PI/2)),flat=smooth((d-1.36)/.16)*(1-smooth((d-2.74)/.18)),e=mix(.86,.42,flat);
    if(k>=0){ // (one smooth shell down to the foot of the wing; the arch only cuts it shorter)
     const b=Math.min(c-.020,mix(.330,.262,smooth((d-.10)/.5))),t=unit((LIP(d)-b)/(c-b)),w=Math.acos(t**(1/e)),a=Math.min(k*Math.PI/2,w*(1-.03*(1-k)));return [m+(OUT(d)-m)*Math.sin(a)**e,b+(c-b)*Math.max(0,Math.cos(a))**e,d];}
    const fall=mix(d<1.6?.110:.050,.002,flat)*smooth((d+.04)/.30),y=Math.max(c-fall,.300),X=Math.max(inner(d,y)-.012,.172);
    return [m+(Math.min(X,m-.004)-m)*s**.95,y+(c-y)*q**.95,d];};
   const ks=pick([-1,-.86,-.68,-.48,-.26,-.08,0,.10,.24,.40,.56,.70,.82,.91,.97,1],[-1,-.75,-.45,-.15,0,.18,.40,.62,.80,.93,1],[-1,-.5,0,.35,.70,1],[-1,0,.6,1]);
   face(ds.map(d=>ks.map(k=>z(wing(d,k)))),...P,[.3,1,0]);
   face([ks.map(k=>z(wing(0,k))),ks.map(k=>{const p=wing(0,k);return z([p[0],mix(p[1],.330,.5),-.006]);}),ks.map(k=>z([wing(0,k)[0],.330,.004]))],...P,F);
   {const q=ds.filter(d=>d<.42);face([q.map(d=>z(wing(d,-1))),q.map(d=>z([wing(d,-1)[0],.330,d+.004]))],...P,I);}
   if(hi){face(ds.map(d=>[[1,0,0],[1,-.030,.004],[1,-.034,.060]].map(([k,x,y],i)=>{const p=wing(d,k);return z([p[0]+x,p[1]+(i===2?Math.min(.05,CREST(d)-p[1]):y),p[2]]);})),coal,satin,I);
    rod(ds.map(d=>{const p=wing(d,1);return [p[0]-.004,p[1]+.002,p[2]];}),.0080,...P,pick(7,5,4,4));
    for(const [c,y,r] of ARCHES){const V=K(pick(18,11,6,4),-1.42,1.42),at=(x,a)=>z([x,y+(r+.012)*Math.cos(a),c+(r+.012)*Math.sin(a)]);face([0,1].map(k=>V.map(a=>at(k?.440:OUT(c)-.040,a))),ink,satin,D);face([0,1].map(k=>V.map(a=>k?z([.440,.27,c+(r+.012)*Math.sin(a)]):at(.440,a))),ink,satin,O);}}
   });

  // ==== inside: a dash, the wheel, two benches, a floor of boards ====
  face([[.440,1.36],[.440,4.30]].map(([y,d])=>[-1,0,1].map(s=>z([s*.70,y,d]))),ink,plain,U);
  if(hi)twin(()=>{face([.440,1.270].map(y=>[1.50,3.0,REARS(y)-.04].map(d=>wall(d,y,-.040))),brown,hide,I);face([1.74,3.0,4.20].map(d=>[0,.66].map(x=>z([x,1.668,d]))),pale,timber,D);});
  const v0=g.n;
  form(0,[[1.660,1.18,.92,1.130],[1.690,1.24,.90,1.160],[1.800,1.24,.90,1.150],[1.820,1.18,.93,1.120]],...P,{e:5});
  for(const [d,c] of [[2.080,oxblood],[3.060,oxblood]]){form(0,[[d,1.10,.420,.640],[d+.030,1.24,.410,.670],[d+.440,1.24,.410,.640],[d+.460,1.12,.420,.610]],c,hide,{e:4.5,seg:22});form(0,[[d+.390,1.12,.600,1.130],[d+.415,1.24,.590,1.190],[d+.520,1.24,.590,1.200],[d+.550,1.14,.620,1.160]],c,hide,{e:4,seg:22});if(close)for(let k=-6;k<7;k++)rod([[k*.088,.674,d+.05],[k*.088,.654,d+.36],[k*.088,.720,d+.400],[k*.088,1.130,d+.406]],.0050,tint(c,.6),hide,4);}
  {const o=[-.330,1.060,1.985],ax=[0,.50,.87],at=turned(z(o),ax),v=g.n,R=.185;
   spin(g,(r,_,a)=>at(R+.011*Math.cos(r*2*Math.PI),.011*Math.sin(r*2*Math.PI),a),range(pick(6,5,4,4),t=>[t,0]),pick(28,18,9,6),pale,gloss);
   if(hi)for(let k=0;k<3;k++){const a=k*2*Math.PI/3+Math.PI/2;g.tube([at(.018,-.012,a),at(R,0,a)],.007,.007,{sides:5,c:steel,m:METAL,up:[0,1,0]});}
   for(let i=v;i<g.n;i++){const k=i*17;g.v[k+13]=o[0];g.v[k+14]=o[1];g.v[k+15]=dz(o[2]);g.v[k+16]=3;}
   rod([[-.330,1.050,1.97],[-.330,.70,1.36]],.016,coal,gloss,pick(8,6,4,4));}

  for(let i=v0;i<g.n;i++){const k=i*17;g.v[k+1]+=.130;g.v[k+2]-=.180;if(g.v[k+16]===3){g.v[k+14]+=.130;g.v[k+15]-=.180;}}

  // ==== the timber house: dark boards, pale rails over them, a pale frame round the glass ====
  const cols=(y,n)=>K(n,FORE(y),REARS(y));
  // A rail or a post laid on a surface at(u, v, lift), its edges turned down to it.
  const plank=(at,[u0,u1,v0,v1],c,m,n,h=.013)=>{const e=Math.min(.007,(u1-u0)/4,(v1-v0)/4),nu=Math.max(1,Math.round((u1-u0)*pick(5,3,1,0.5))),nv=Math.max(1,Math.round((v1-v0)*pick(8,5,2,1)));if(!close)return face([v0,v1].map(v=>K(nu,u0,u1).map(u=>at(u,v,.006))),c,m,n);const us=[u0,u0+.0005,...K(nu,u0+e,u1-e),u1-.0005,u1],vs=[v0,v0+.0005,...K(nv,v0+e,v1-e),v1-.0005,v1],L=(a,l)=>{const i=l.indexOf(a),k=Math.min(i,l.length-1-i);return k===0?0:k===1?.7:1;};face(vs.map(v=>us.map(u=>at(u,v,.001+h*Math.min(L(u,us),L(v,vs))))),c,m,n);};
  // (a surface whose ends lean: u runs from the front edge to the rear one in metres at the belt)
  const E=4.346;
  const lay=(u,y,l)=>{const t=unit((u-WOOD)/(E-WOOD));return wall(mix(FORE(y),REARS(y),t),y,l);};
  const holes=[[1.560,2.240,1.285,1.615],[2.462,3.080,1.285,1.615],[3.262,4.262,1.285,1.615]];
  twin(()=>{
   const ys=K(pick(7,4,2,1),SILL,BELT),n=pick(12,7,3,1);
   {const L=[...K(pick(6,4,2,1),WOOD,2.90),...K(pick(14,9,4,2),2.94,3.98),E],up=u=>{const q=.475**2-(mix(u,mix(FORE(.6),REARS(.6),(u-WOOD)/(E-WOOD)),1)-Z)**2;return q>0?G.rR+Math.sqrt(q)+.01:SILL;};face(ys.map(y=>L.map(u=>lay(u,Math.max(y,Math.min(up(u),1.10)),0))),...M,O);}
   // over the belt: one pale sheet with two openings
   const vs=[BELT,1.285,1.45,1.615,EAVE],us=[WOOD,...holes.flatMap((h,i)=>K(pick(5,4,2,1),h[0],h[1])),E];
   for(let j=1;j<vs.length;j++){let run=[us[0]];const end=()=>{if(run.length>1)face([vs[j-1],vs[j]].map(y=>run.map(u=>lay(u,y,.010))),...W,O);};for(let i=1;i<us.length;i++){const a=(us[i]+us[i-1])/2,hole=(j===2||j===3)&&holes.some(h=>a>h[0]&&a<h[1]);if(hole){end();run=[us[i]];}else run.push(us[i]);}end();}
   for(const h of holes){face(K(pick(3,3,2,1),h[2],h[3]).map(y=>K(pick(5,4,2,1),h[0],h[1]).map(u=>lay(u,y,hi?-.014:.004))),glass,GLASS,O);
    if(hi){const L=rounded([h[0]+.006,h[1]-.006,h[2]+.006,h[3]-.006],.030,pick(4,3,2,1)),loop=[...L,L[0]];g.tube(loop.map(([u,y])=>lay(u,y,.010)),.0120,.0120,{sides:pick(6,5,3,3),c:pale,m:timber,up:[1,0,0]});face([0,1].map(k=>loop.map(([u,y])=>lay(u,y,.008-k*.026))),ink,satin,O);}}
   // rails: under the glass, across the middle, along the foot; posts at each end and each side of the door
   plank(lay,[WOOD,E,1.128,1.264],...W,O,.016);plank(lay,[WOOD,3.090,.772,.828],...W,O);plank(lay,[WOOD,2.840,SILL,.526],...W,O);
   for(const [a,b,y] of [[WOOD,WOOD+.080,SILL],[2.270,2.342,SILL],[2.354,2.426,SILL],[3.092,3.160,.770],[3.172,3.240,.820],[E-.085,E,SILL]])plank(lay,[a,b,y,1.128],...W,O);
   // the seams of the two doors and the grain of the boards
   if(close)for(const [a,b,y0,y1] of [[1.535,2.262,.840,1.116],[2.436,3.084,.840,1.116],[3.250,4.255,.930,1.116],[1.535,2.262,.538,.762],[2.436,2.900,.538,.762]])for(let j=0,n=hero?9:3;j<n;j++){const y=mix(y0,y1,(j+.5)/n),q=j*2.4+a*7,u0=mix(a,b,.02+.10*unit(Math.sin(q))),u1=mix(a,b,.98-.12*unit(Math.cos(q)));face([-.0026,.0026].map(o=>K(hero?10:4,u0,u1).map(u=>lay(u,Math.max(y+o+.008*Math.sin(u*9+q),CREST(u)+.03),.0022))),tint(brown,.42),board,O);}
   if(hi){// the rail that bends over the wing, the shut line of the door, handles
    const arch=K(pick(18,11,6,3),2.800,4.300).map(d=>[d,CREST(d)+.028]);grid(g,arch.map(([d,y],i)=>{const a=arch[Math.max(0,i-1)],b=arch[Math.min(arch.length-1,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1]),q=[-(b[1]-a[1])/s,(b[0]-a[0])/s];return [[-.030,0],[-.026,.013],[.026,.013],[.030,0]].map(([o,l])=>wall(d+q[0]*o,y+q[1]*o,.001+l));}),...W,false);
    for(const u of [2.344,3.162])plank(lay,[u,u+.008,u<3?SILL:.830,EAVE],deep,satin,O,.012);
    for(const q of [2.200,3.020]){const w=wall(q,1.08)[0];drum([w+.012,1.085,q],'x',[[.020,-.002],[.020,.008],[.009,.012],[.009,.030]],...bright,pick(12,9,6,4));rod([[w+.044,1.085,q+.010],[w+.050,1.085,q-.050],[w+.046,1.085,q-.100]],.0085,...bright,pick(7,5,4,4));}
    for(const y of [.580,1.020])drum([wall(1.5,y)[0]+.006,y,WOOD+.010],'y',[[.0005,-.034],[.011,-.032],[.011,.032],[.0005,.034]],...bright,9);}
  });
  // the gate behind, in two leaves, the glass over it, posts at the corners
  {const gate=(x,y,l)=>z([x,y,REARS(y)+.050*(1-(x/.75)**2)+l]),w=y=>HOUSE(y);
   twin(()=>{
    face(K(pick(6,4,2,1),SILL,BELT).map(y=>K(pick(5,3,2,1),0,1).map(t=>gate(w(y)*t,y,0))),...M,B);
    const fit=(x,y,l)=>gate(x/.752*w(y),y,l);
    face([BELT,1.285].map(y=>K(4,0,.752).map(x=>fit(x,y,.006))),...W,B);face([1.615,EAVE].map(y=>K(4,0,.752).map(x=>fit(x,y,.006))),...W,B);face([1.285,1.615].map(y=>[.640,.752].map(x=>fit(x,y,.006))),...W,B);
    face([1.285,1.45,1.615].map(y=>K(pick(7,7,3,2),0,.640).map(x=>fit(x,y,-.010))),glass,GLASS,B);
    plank(fit,[0,.752,1.128,1.252],...W,B);plank(fit,[0,.752,.772,.828],...W,B);plank(fit,[0,.752,SILL,.526],...W,B);plank(fit,[.680,.752,SILL,1.128],...W,B);plank(fit,[0,.030,.526,1.128],...W,B);
    face(K(pick(6,4,2,1),SILL,EAVE).map(y=>[wall(REARS(y)-.003,y,.010),gate(w(y)-.001,y,.006)]),...W,[1,0,1]);
    if(hi){rod([[.640,1.285,REARS(1.285)+.012],[.612,1.610,REARS(1.61)+.014]].map(p=>p),.010,...W,5);for(const y of [1.190])drum([.300,y,REARS(y)+.052],'z',[[.018,-.01],[.018,.014],[.0005,.018]],...bright,10);}
    // small round lamps on stalks from the wings
    {const o=[.800,.690,4.240];rod([[.800,.600,4.12],[.800,.680,4.19]],.012,...bright,6);drum(o,'z',[[.0005,-.070],[.026,-.052],[.040,-.018],[.044,0],[.036,.008]],...chrome,pick(20,12,7,5));drum(o,'z',[[.036,.004],[.022,.014],[.0005,.018]],scarlet,LIGHT,pick(20,12,7,5));}
   });
   if(hi){form(0,[[REARS(.66)+.052,.30,.600,.720],[REARS(.66)+.066,.32,.594,.726],[REARS(.66)+.070,.30,.604,.716]],ink,satin,{e:9,seg:16});if(hero)tag(ctx,.660,dz(REARS(.66)+.075),1,'BEACH 40',[.70,.68,.58],[.10,.05,.02],.280,.090);}}

  // ==== the roof: a painted skin rolled over at every edge ====
  {const ds=[1.722,1.732,...K(pick(24,14,6,4),1.76,4.25),4.282,4.290],ks=K(pick(26,14,7,4),-1,1).map(k=>Math.sign(k)*Math.abs(k)**.85);
   face(ds.map(d=>ks.map(k=>z(roof(d,k)))),...P,U);
   for(const [d,n,o] of [[1.722,F,.006],[4.290,B,-.006]])face([ks.map(k=>z(roof(d,k))),ks.map(k=>{const p=roof(d,k);return z([p[0],Math.max(EAVE-.030,p[1]-.080),p[2]+o]);})],...P,n);
   if(hi)twin(()=>{rod([...K(8,1.740,4.276).map(d=>[roofX(d)+.004,EAVE+.002,d])],.0130,...P,pick(7,5,4,3));});}
  // ==== the screen: two flat panes in a timber frame ====
  {const at=(x,v,l=0)=>{const y=mix(1.262,EAVE+.010,v),k=Math.abs(x);return z([x*mix(.690,.640,v),y,mix(1.385,1.705,v)+.075*k*k-l]);},v0=.15,v1=.88;
   twin(()=>{face([v0,.5,v1].map(v=>K(pick(6,6,4,3),.055,.885).map(x=>at(x,v,-.006))),glass,GLASS,F);
    face([0,v0].map(v=>K(4,0,1).map(x=>at(x,v))),...W,F);face([v1,1].map(v=>K(4,0,1).map(x=>at(x,v))),...W,F);face([v0,v1].map(v=>[.885,1].map(x=>at(x,v))),...W,F);face([v0,v1].map(v=>[0,.055].map(x=>at(x,v))),...W,F);
    face([0,.5,1].map(v=>{const p=at(1,v),y=p[1];return [p,z([HOUSE(y)+.010,y,Math.max(FORE(y),p[2]-dz(0)+.01)])];}),...W,[1,0,-1]);
    {const d=1.405,w=WIDE(d),b=SIDE(d);face([0,1].map(k=>K(pick(16,10,6,3),0,1).map(x=>{const p=at(x,0),X=p[0];return k?z([X,Math.max(1.185,(X<w?b+(TOP(d)-b)*(1-(X/w)**POWER(d))**(1/POWER(d)):b)-.012),d-.004]):p;})),...W,F);} // (the timber sill under it, cut to the bonnet)
   if(hi){const L=rounded([.062,.878,v0+.01,v1-.01],.07,pick(4,3,2,1));g.tube([...L,L[0]].map(([x,v])=>at(x,v,.002)),.0125,.0125,{sides:pick(6,5,3,3),c:pale,m:timber,up:[0,0,1]});}});
  }
  // ==== the bonnet: its fixed nose, sides and cowl ====
  const [l0,l1,lk]=LID,nose=[NOSE,.044,.052,.068,.095,.140,l0].filter((_,i)=>hi||i%3===0);
  twin(()=>{
   const m=K(pick(14,9,5,2),l0,WOOD+.03).slice(1),low=ds=>face(ds.map(d=>K(pick(6,4,2,1),0,1).map(t=>flank(d,mix(SIDE(d),Math.min(.40+.10*unit((d-1.0)/.4),SIDE(d)-.05),t)))),...P,O);low([...nose,...m]);
   const top=(ds,k0,k1,n)=>face(ds.map(d=>K(n,k0,k1).map(k=>hood(d,k))),...P,[.2,1,0]);
   top(nose,0,1,pick(14,9,5,3));top([l0,...m.filter(d=>d<l1),l1],0,lk,pick(4,3,1,1));top([l1,1.40,WOOD+.03],0,1,pick(14,9,5,3));
   face([0,1].map(k=>K(4,.34,SIDE(1.46)).map(y=>k?z([HOUSE(y)+.012,y,WOOD+.002]):flank(1.46,y))),...P,F);face([0,1].map(k=>K(5,0,.7).map(q=>{const p=hood(1.46,q);return k?z([HOUSE(p[1])+.012,p[1],WOOD+.002]):p;})),...P,F);
   // the grille: level bars from the middle to a bright edge, wide at the brow, pointed at the foot
   const row=y=>nose.map(d=>{const b=SIDE(d),x=y<=b?under(d,y)[0]:(()=>{const t=unit((y-b)/Math.max(.001,TOP(d)-b));return WIDE(d)*Math.max(0,1-t**POWER(d))**(1/POWER(d));})();return [x,y,lean(d,y)];});
   const on=(x,y,l=0)=>{const p=row(y);let i=0;while(i<p.length-2&&p[i+1][0]<x)i++;const a=p[i],b=p[i+1],t=unit((x-a[0])/((b[0]-a[0])||1));return z([x+l*.6,y,mix(a[2],b[2],t)-l]);},X=y=>.205-.040*unit((.52-y)/.13)**2-.055*unit((y-.80)/.105)**2.4;
   const Y=K(pick(16,10,5,2),.392,.905);face(Y.map(y=>K(6,0,1).map(t=>on(X(y)*t,y,.003))),deep,grille,F);
   const n=pick(20,13,6,0);for(let j=0;j<n;j++){const y=mix(.412,.890,j/(n-1));g.tube(K(pick(5,4,2,1),0,1).map(t=>on(X(y)*t,y,.007)),hero?.0058:.007,.005,{sides:pick(5,4,3,3),c:bright[0],m:plated,up:[0,1,0]});}
   if(hi)g.tube([...K(pick(16,10,5,3),.392,.905).map(y=>on(X(y),y,.006)),on(0,.912,.006)],.0085,.0085,{sides:pick(6,5,3,3),c:bright[0],m:plated,up:[0,0,1]});
   // lamps let into the noses of the wings, bright rings round them
   {const o=turned(z([.615,.690,.036]),[.12,.20,-1]),N=pick(28,18,9,6);spin(g,o,hi?[[.108,-.060],[.112,-.010],[.108,.006],[.096,.012],[.088,.004]]:[[.110,-.05],[.100,.010]],N,...chrome);spin(g,o,[[.094,.004],[.076,.020],[.040,.032],[.0005,.036]],N,[.80,.82,.84],LENS);}
   if(!hi)return;
   // lines along the lid
   const s=(at,pts,w=.0045,l=.0030)=>grid(g,pts.map(([u,v],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],q=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [-w,w].map(o=>at(u-(b[1]-a[1])/q*o,v+(b[0]-a[0])/q*o,l));}),shut,satin,false),q=pick(18,11,5,2);
   s(hood,K(q,l0,l1).map(d=>[d,lk-.012]));s(hood,K(q,lk,1).map(k=>[l1+.006,k]));s(hood,K(q,lk,1).map(k=>[l0-.006,k]));
  });
  // ==== bumpers: a ribbed blade at each end with two guards ====
  for(const [e,n,s] of [[-.080,F,1],[4.545,B,-1]]){const X=K(pick(26,16,8,4),-1,1),sec=hi?[[-.048,.020],[-.046,-.004],[-.030,-.016],[-.012,-.010],[0,-.018],[.012,-.010],[.030,-.016],[.046,-.004],[.048,.020]]:[[-.048,0],[0,-.016],[.048,0]];
   face(sec.map(([y,l])=>X.map(t=>z([.850*t,.350+y,e+s*(.110*t**4+l)]))),...bright,n);
   if(hi)twin(()=>rod([[.420,.350,e+s*.03],[.400,.350,e+s*.30]],.018,coal,satin,6));}

  // ==== the bay: a flat-headed V8 with three carburettors ====
  {let n=0;tower({...ctx,hi:close,twin:f=>{if(n++)twin(f);}},MILL);} // (without its own covers: the eight below has heads of its own)
  if(close){
   const crate=(x,y,d,w,h,l,c,m)=>form(x,[[d-l/2,w-.02,y-h/2+.01,y+h/2-.01],[d-l/2+.012,w,y-h/2,y+h/2],[d+l/2-.012,w,y-h/2,y+h/2],[d+l/2,w-.02,y-h/2+.01,y+h/2-.01]],c,m,{e:10,seg:16,sub:1});
   twin(()=>{const ds=K(pick(8,5,3,2),l0,l1);
    face([ds.map(d=>hood(d,lk)),ds.map(d=>hood(d,lk,-.022)),ds.map(d=>{const p=hood(d,0);return [Math.max(.05,p[0]-.040),.44,p[2]];})],tint(paint,.5),PAINT,I);
    for(const [d,n] of [[l1,F],[l0+.020,B]])face([0,1].map(t=>K(6,lk,1).map(k=>{const p=hood(d,k,-.010);return t?[p[0],.44,dz(d)]:p;})),tint(paint,.5),PAINT,n);
    face([l0,l1].map(d=>[0,Math.max(.06,WIDE(d)-.03)].map(x=>z([x,.440,d]))),ink,satin,U);
    // each bank under a finned head, its plugs, the pipes that leave it low
    const tilt=(u,v,d)=>z([.190+u*.78+v*.62,.935-u*.62+v*.78,d]);
    const slab=(u0,u1,v0,v1,d0,d1,c,m)=>{const q=[[u0,v0],[u0,v1],[u1,v1],[u1,v0],[u0,v0]];face([d0,d1].map(d=>q.map(([u,v])=>tilt(u,v,d))),c,m,[.6,.8,0]);for(const [d,n] of [[d0,F],[d1,B]])face([[q[0],q[1]],[q[3],q[2]]].map(r=>r.map(([u,v])=>tilt(u,v,d))),c,m,n);};
    slab(-.070,.140,-.220,.004,.700,1.290,[.040,.200,.060],gloss);slab(-.066,.136,.004,.030,.706,1.284,...bright);if(hero){for(let j=0;j<8;j++)slab(-.058+j*.024,-.050+j*.024,.030,.050,.720,1.270,...bright);
     for(let j=0;j<4;j++){const p=un(tilt(.040,.050,.780+j*.150));drum([p[0],p[1],p[2]],'y',[[.011,-.01],[.011,.022],[.0005,.026]],[.80,.80,.76],enamel,7);rod([[p[0],p[1]+.02,p[2]],[p[0]-.03,p[1]+.085,p[2]+.01],[.180,1.060,1.10+j*.010],[.150,1.060,1.200]],.0050,[.62,.050,.020],gloss,5);}}
    rod([[.330,.790,.760],[.350,.720,.900],[.300,.460,1.26]],.028,...bright,pick(11,8,5,4));});
   crate(0,.830,.880,.200,.300,.600,coal,satin);
   // the cooler, a fan, the dynamo, belts
   crate(0,.710,.420,.330,.500,.050,ink,grille);crate(0,.945,.420,.300,.050,.066,...bright);drum([0,.968,.420],'y',[[.024,0],[.024,.012],[.0005,.016]],...bright,12);
   drum([0,.690,.600],'z',[[.0005,-.05],[.026,-.05],[.030,-.01],[.060,-.01],[.064,.02],[.046,.03],[.046,.10]],...bright,pick(24,15,8,6));for(let k=0;k<(close?4:0);k++){const a=k*Math.PI/2+.4,c=Math.cos(a),s=Math.sin(a);for(const [n,o] of [[F,0],[B,.001]])face([[-.026,-.007],[.026,.009]].map(([w,v])=>[.028,.140].map(r=>z([r*c-w*s,.690+r*s+w*c,.545+v+o]))),scarlet,gloss,n);}
   drum([-.060,.890,.660],'z',[[.0005,-.06],[.044,-.056],[.048,-.04],[.048,.080],[.0005,.086]],coal,gloss,pick(20,12,7,5));drum([.060,.560,.620],'z',[[.0005,-.02],[.040,-.02],[.040,.01],[.0005,.01]],...bright,pick(18,12,7,5));rod([[-.108,.890,.610],[-.064,.690,.610],[.060,.520,.610],[.100,.560,.610],[.062,.700,.610],[-.030,.930,.610],[-.108,.890,.610]],.0065,ink,rubber,5);
   if(close){rod([[.060,.860,.600],[.090,.900,.52],[.080,.930,.44]],.020,ink,rubber,9);crate(.300,.900,1.420,.150,.150,.130,ink,satin);for(const x of [.26,.34])drum([x,.976,1.420],'y',[[.012,0],[.012,.014],[.0005,.016]],...bright,8);drum([-.260,.900,1.440],'x',[[.0005,-.04],[.050,-.036],[.056,0],[.050,.036],[.0005,.04]],...bright,16);}}
  // ==== the lid itself, from here on ====
  const mark=g.n;
  {// (each row runs from the lid's edge to the line of the hole, then on to the middle)
   const [h0,h1]=HOLE,part=d=>{const a=Math.acos(Math.min(1,HALF/WIDE(d))**(POWER(d)/2));return Math.max(lk+.06,a*2/Math.PI);},n1=pick(6,4,2,1),n2=pick(12,8,4,2),ds=[...K(pick(9,6,2,1),l0+.004,h0),...K(pick(14,9,4,2),h0,h1).slice(1),...K(pick(5,3,2,1),h1,l1-.004).slice(1)];
   const lid=(l,c,m,n)=>twin(()=>{face(ds.map(d=>K(n1,lk+.004,part(d)).map(k=>hood(d,k,l))),c,m,n);for(const R of [ds.filter(d=>d<=h0),ds.filter(d=>d>=h1)])face(R.map(d=>K(n2,part(d),1).map(k=>hood(d,k,l))),c,m,n);});
   lid(0,...P,U);
   // a rolled edge round the hole, dark walls under it
   twin(()=>{let n0;const e=[...K(pick(6,4,2,1),1,part(h0)).map(k=>[h0,k]),...ds.filter(d=>d>h0&&d<h1).map(d=>[d,part(d)]),...K(pick(6,4,2,1),part(h1),1).map(k=>[h1,k])];
    for(const [r,q] of [[e.slice(0,n0=pick(6,4,2,1)+1),B],[e.slice(n0-1,-n0+1),I],[e.slice(-n0),F]])face([r.map(([d,k])=>hood(d,k)),r.map(([d,k])=>{const p=hood(d,k);return [p[0],p[1]-.045,p[2]];})],ink,satin,q);
    if(hi)rod(e.map(([d,k])=>un(hood(d,k,.001))),.0070,ink,satin,pick(6,5,4,4));});
   if(hi){lid(-.018,tint(paint,.45),PAINT,D);const ks=K(pick(24,16,8,4),lk+.004,2-lk-.004),rim=[...ds.map(d=>[d,ks[0]]),...ks.slice(1).map(k=>[ds[ds.length-1],k]),...ds.slice(0,-1).reverse().map(d=>[d,ks[ks.length-1]]),...ks.slice(0,-1).reverse().map(k=>[ds[0],k])];grid(g,[rim.map(([d,k])=>hood(d,k)),rim.map(([d,k])=>hood(d,k,-.018))],...P,true);
    if(close)for(const s of [.30])for(const q of [s,2-s])rod(K(8,l0+.10,l1-.08).map(d=>un(hood(d,q,-.024))),.010,tint(paint,.45),PAINT,5);}}
  ctx.frame=[mark,g.n];
  // ==== two boards on the roof, fins up at the tail, held down by two grey straps ====
  twin(()=>{
   const X=.345,D0=1.850,D1=4.120,mid=d=>1.985+.055*Math.sin(Math.PI*unit((d-D0)/(D1-D0)))-.020*unit((d-D0)/(D1-D0)),w=t=>.430*Math.min(1,unit(t/.42)**.60)*(1-.42*unit((t-.55)/.45)**2)*Math.sqrt(unit((1.004-t)/.05));
   const ts=pick([0,.004,.02,.05,.10,.17,.26,.36,.48,.60,.72,.83,.91,.96,.985,1],[0,.01,.05,.13,.26,.42,.60,.78,.91,.97,1],[0,.06,.25,.55,.85,1],[0,.25,.85,1]);
   g.loft(ts.map(t=>{const d=mix(D0,D1,t),W=Math.max(.006,w(t)),h=.026*Math.min(1,W/.10)+.002;return {x:X,z:dz(d),w:W,bot:mid(d)-h,top:mid(d)+h,e:2.3};}),{seg:pick(24,16,8,6),sub:hero?2:1,c:cream,m:C(.16,.05,.10)});
   if(hi)for(const x of close?[0]:[])rod(K(14,D0+.06,D1-.03).map(d=>[X+x,mid(d)+.0275,d]),.0042,[.40,.20,.06],timber,4);
   for(const [x,d,h] of [[0,3.985,.165],[.095,3.830,.120],[-.095,3.830,.120]]){const f=[[0,0,1],[.18,.40,.86],[.36,.74,.64],[.50,.94,.42],[.60,1,.20]],n=hi?f:[f[0],f[2],f[4]];for(const [q,o] of [[O,.006],[I,-.006]])face(n.map(([s,y,c])=>[0,.5,1].map(u=>z([X+x*(1+.3*y)+o*Math.sin(Math.PI*u)*(1-y*.7),mid(d)+.018+h*y,d-.075+.165*s+.165*c*u]))),cream,gloss,q);}
   for(const c of [2.340,3.655]){const y=mid(c),R=[[.070,CROWN(c)+.004],[.074,y-.040],[.090,y+.020],[.130,y+.042],[.345,y+.048],[.540,y+.040],[.620,y+.016],[.672,y-.045],[.704,y-.130],[.722,1.700],[.728,1.560]],sm=hi?R.flatMap((p,i)=>i?[p.map((v,k)=>mix(R[i-1][k],v,.5)),p]:[p]):R.filter((_,i)=>i%2===0);
    face(sm.map(([x,v])=>[-.078,-.072,.072,.078].map((o,i)=>z([x+(i%3?.010:0),v+(i%3?.006:0),c+o]))),strap,satin,[1,1,0]);if(hi)face(sm.map(([x,v])=>[-.078,.078].map(o=>z([x-.004,v-.004,c+o]))),tint(strap,.5),satin,[-1,-1,0]);
    box(.731,1.572,c,.036,.110,.330,strap,satin);if(hi)for(const [o,v] of [[-.115,1.572],[.115,1.572],[0,1.640],[0,1.745],[0,1.830]])drum([v>1.8?.712:v>1.7?.722:v>1.6?.732:.748,v,c+o],'x',[[.024,-.006],[.024,.008],[.015,.016],[.0005,.018]],[.42,.43,.45],satin,pick(12,8,5,4));}
  });
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.024,.0010],[R-.027,.0060],[.214,.0060],[.210,.0010]],[.93,.92,.88],enamel,pick(30,20,10,6));}
 },
 };
}

export function openers03c(){
 return {
 // The bonnet's lid turns up at the cowl.
 woody40({g,G,frame:[a,b]}){for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=TOP(LID[1])-.006;g.v[o+15]=G.z0+LID[1]+.004;g.v[o+16]=7.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES03C,wheels:WHEELS03C,features:features03c,openers:openers03c};

// (the lines of the bonnet, for castings that share this body: road100-fine-12.js)
export const FORM03C={over,lean,TOP,WIDE,SIDE,HOUSE,EAVE,HOLE,HALF};
