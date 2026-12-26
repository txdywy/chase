// The estate of 1937 with timber sides, a convention car of 2006: a black prow with a grille of level bars, lamps let into the wings, a square
// house of pale rails round dark boards, a low black roof. The bonnet lifts at its nose. In the form of road11g.js. From photographs of the
// casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {range,undress,facing,rounded} from './road21forms.js?v=1';
import {parts26} from './road26f.js?v=3';
import {STEEL,nuts} from './roadrlc-kit.js?v=2';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
// A smooth curve through [d, value] points.
const flow=l=>d=>{if(d<=l[0][0])return l[0][1];if(d>=l.at(-1)[0])return l.at(-1)[1];let i=0;while(i<l.length-2&&l[i+1][0]<d)i++;const s=j=>j<=0?(l[1][1]-l[0][1])/(l[1][0]-l[0][0]):j>=l.length-1?(l[j][1]-l[j-1][1])/(l[j][0]-l[j-1][0]):(l[j+1][1]-l[j-1][1])/(l[j+1][0]-l[j-1][0]);
 const [a,b]=[l[i],l[i+1]],h=b[0]-a[0],t=(d-a[0])/h;return (2*t**3-3*t*t+1)*a[1]+(t**3-2*t*t+t)*h*s(i)+(3*t*t-2*t**3)*b[1]+(t**3-t*t)*h*s(i+1);};

// Distances run back from the bumper. Axles; the nose of the bonnet; where the timber begins and ends at its foot; the bonnet's lid [front, rear,
// how far down its side it reaches]; the belt, the eave, the foot of the timber.
const A=.640,Z=A+2.845,NOSE=.160,WOOD=1.640,AFT=4.380,LID=[.330,1.520,.200],BELT=1.100,EAVE=1.520,SILL=.300;
const TOP=flow([[NOSE,.960],[.190,.995],[.260,1.030],[.450,1.066],[.90,1.106],[1.30,1.136],[1.70,1.160]]);
const SIDE=flow([[NOSE,.800],[.450,.870],[1.00,.930],[1.70,1.010]]);
const WIDE=flow([[NOSE,.022],[.175,.090],[.215,.150],[.290,.205],[.450,.268],[.90,.400],[1.30,.530],[1.70,.680]]);
const POWER=flow([[NOSE,2.1],[.90,2.3],[1.70,2.8]]);
// The wings and the boards between them: crown, its place across the car, outer edge.
const CREST=flow([[.040,.500],[.080,.640],[.160,.780],[.320,.890],[.560,.940],[.800,.915],[1.040,.820],[1.250,.660],[1.420,.480],[1.560,.352],[1.700,.312],[2.840,.312],[2.980,.370],[3.080,.500],[3.200,.655],[3.360,.770],[3.560,.812],[3.760,.795],[3.980,.720],[4.180,.590],[4.330,.450],[4.440,.350]]);
const MID=flow([[0,.580],[.300,.620],[.800,.640],[1.200,.670],[1.600,.740],[2.850,.760],[3.200,.780],[3.900,.780],[4.440,.700]]);
const OUT=flow([[.040,.700],[.100,.790],[.300,.862],[.600,.884],[1.000,.870],[1.400,.846],[2.850,.850],[3.200,.884],[3.500,.902],[3.900,.892],[4.200,.840],[4.440,.750]]);
const ARCHES=[[A,.334,.384],[Z,.348,.398]];
const LIP=d=>{for(const [c,y,r] of ARCHES)if(Math.abs(d-c)<r)return Math.min(CREST(d)-.020,Math.max(d<.3?.440:d>3.85?.340:.250,y+Math.sqrt(r*r-(d-c)**2)));return Math.min(CREST(d)-.020,d<.3?.440:d>3.85?.340:.250);};
// The timber house: half its width by height, its two ends, which lean in as they rise; the roof over it.
const HOUSE=y=>y<BELT?.752-.050*((BELT-y)/.80)**2:mix(.752,.672,(y-BELT)/(EAVE-BELT));
const FORE=y=>WOOD+(y>BELT?.660*(y-BELT):0),REARS=y=>AFT-(y>.80?.250*(y-.80):0);
const roofX=d=>.704-.050*(1-unit((d-1.86)/.30))**2-.030*unit((d-4.05)/.20)**2,CROWN=flow([[1.860,1.556],[1.960,1.600],[2.200,1.650],[2.700,1.690],[3.300,1.692],[3.900,1.660],[4.150,1.622],[4.260,1.575]]);
const roof=(d,k,l=0)=>[roofX(d)*k,EAVE+.004+(CROWN(d)-EAVE)*Math.max(0,1-Math.abs(k)**3.2)**.60+l,d-.060*(1-k*k)*(1-smooth((d-1.86)/.40))+.040*(1-k*k)*smooth((d-4.05)/.20)];

export const SHAPES06={
 woody37:{
  // (the skin of the shared body is dropped again in features06: every panel of this one is its own)
  front:A,length:4.420,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.20,
  shoulder:[.030,.025],sill:.270,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.05,.2,0,1],[.05,.2,0,1]],
  body:[[0,.800,.790,.700],[1.2,.990,.980,.800],[2.40,1.020,1.010,.800],[4.420,.990,.980,.720]],
  nose:[[.34,.01],[.60,0],[.79,.004]],tail:[[.34,.01],[.50,0],[.98,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[1.720,1.00],top:[1.760,1.02,1.500],bow:0,bare:true},a:1.660,b:1.900,c:2.900,d:3.100,base:.640,roof:.580,door:2.500,quarter:2.80,frit:.5},
  seat:2.350,trimming:['#5a1c12','#2a2c30'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,.270),floor:()=>.270,
 },
};
export const WHEELS06={
 // a plain plated dish with a low cap
 woody37:{...STEEL,lip:.012,dish:.030,taper:undefined},
};

// The bonnet: at (distance, k) with k 0 at the widest line and 1 on the middle; its side by height. The nose leans back.
const lean=(d,y)=>d+.150*unit((y-.42)/.56)**1.3*(1-smooth((d-NOSE)/.60));
const over=(d,k)=>{const a=k*Math.PI/2,p=2/POWER(d),b=SIDE(d);return [WIDE(d)*Math.max(0,Math.cos(a))**p,b+(TOP(d)-b)*Math.sin(a)**p,d];};
const under=(d,y)=>[WIDE(d)*(1-.10*unit((SIDE(d)-y)/.50)**2),y,d];

export function features06(kit){
 const {C,GLASS,LIGHT,LENS,CHROME,METAL,glass,steel,rubber,enamel,grille,tint,grid}=kit;
 const {shop,spin,turned}=clubTools(kit),{tag,hoop}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.12,.06,.09),hide=C(.55,.03,.05),plain=C(.62,.02,.05),plated=C(.13,.92,.50),timber=C(.34,.03,.40),board=C(.40,.03,.30);
 const deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026],dark=[.030,.031,.035],scarlet=[.62,.014,.012],bright=[[.78,.78,.79],plated],chrome=[steel,CHROME],pale=[.600,.315,.150],brown=[.205,.066,.022],oxblood=[.235,.040,.022],amber=[.95,.34,.02];
 return {
 woody37(ctx){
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
  face([.60,1.60,4.20].map((d,i)=>[-1,0,1].map(s=>z([s*[.34,.70,.70][i],.270,d]))),ink,plain,D);
  for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.70,r,d],[.70,r,d]],.036,coal,gloss,pick(12,8,5,4));
  if(hi)twin(()=>{rod([[.300,.245,1.40],[.340,.235,3.70],[.340,.235,4.46]],.024,...bright,pick(12,8,5,4));drum([.340,.235,4.46],'z',[[.024,-.01],[.028,.004],[.024,.012],[.020,.006],[.0005,-.05]],...bright,pick(16,10,6,4));});

  // ==== the wings and boards, one piece from the lamps to the tail ====
  twin(()=>{
   const near=(c,r,n)=>K(n,-1,1).map(a=>c+r*Math.sin(a*Math.PI/2)),ds=[...new Set([.040,.060,.090,.130,...near(A,.3835,pick(24,15,7,4)).filter(d=>d>.15),...K(pick(9,6,3,2),1.06,1.62),...K(pick(4,3,2,1),1.75,2.80),...K(pick(4,3,2,1),2.86,3.06),...near(Z,.3975,pick(26,16,8,5)),...K(pick(7,4,2,1),3.90,4.44)].map(d=>+d.toFixed(4)))].sort((a,b)=>a-b);
   const inner=(d,y)=>d<WOOD?mix(under(Math.max(d,NOSE),Math.min(y,SIDE(d)))[0],HOUSE(y),smooth((d-1.45)/.19)):HOUSE(y)-(d>4.30?.02:0);
   const wing=(d,k)=>{ // (k -1 where it meets the body, 0 on the crown, 1 at the lip)
    const c=CREST(d),m=Math.min(MID(d),OUT(d)-.03),s=Math.sin(Math.abs(k)*Math.PI/2),q=Math.max(0,Math.cos(k*Math.PI/2)),flat=smooth((d-1.42)/.20)*(1-smooth((d-2.80)/.20)),e=mix(.86,.42,flat);
    if(k>=0){const l=LIP(d);return [m+(OUT(d)-m)*s**e,l+(c-l)*q**e,d];}
    const fall=mix(d<1.6?.150:.050,.002,flat)*smooth((d-.02)/.30),y=Math.max(c-fall,.300),X=Math.max(inner(d,y)-.012,.200+.16*unit((.36-d)/.30));
    return [m+(Math.min(X,m-.004)-m)*s**.95,y+(c-y)*q**.95,d];};
   const ks=pick([-1,-.86,-.68,-.48,-.26,-.08,0,.10,.24,.40,.56,.70,.82,.91,.97,1],[-1,-.75,-.45,-.15,0,.18,.40,.62,.80,.93,1],[-1,-.5,0,.35,.70,1],[-1,0,.6,1]);
   face(ds.map(d=>ks.map(k=>z(wing(d,k)))),...P,[.3,1,0]);
   face([ks.map(k=>z(wing(.040,k))),ks.map(k=>{const p=wing(.040,k);return z([p[0],mix(p[1],.440,.5),.030]);}),ks.map(k=>z([wing(.040,k)[0],.440,.036]))],...P,F);
   if(hi){face(ds.map(d=>[[1,0,0],[1,-.030,.004],[1,-.034,.060]].map(([k,x,y],i)=>{const p=wing(d,k);return z([p[0]+x,p[1]+(i===2?Math.min(.05,CREST(d)-p[1]):y),p[2]]);})),coal,satin,I);
    rod(ds.map(d=>{const p=wing(d,1);return [p[0]-.004,p[1]+.002,p[2]];}),.0080,...P,pick(7,5,4,4));
    for(const [c,y,r] of ARCHES){const V=K(pick(18,11,6,4),-1.42,1.42),at=(x,a)=>z([x,y+(r+.012)*Math.cos(a),c+(r+.012)*Math.sin(a)]);face([0,1].map(k=>V.map(a=>at(k?.440:OUT(c)-.040,a))),ink,satin,D);face([0,1].map(k=>V.map(a=>k?z([.440,.27,c+(r+.012)*Math.sin(a)]):at(.440,a))),ink,satin,O);}}
   if(close)for(let j=0;j<5;j++)rod([[.768+j*.018,.316,1.76],[.768+j*.018,.316,2.80]],.0036,ink,satin,4);
   if(hi)rod([[.846,.256,1.10],[.848,.254,2.0],[.850,.256,3.02]],.0075,...bright,pick(7,5,4,4));
  });

  // ==== inside: a dash, the wheel, two benches, a floor of boards ====
  face([[.340,1.50],[.340,4.30]].map(([y,d])=>[-1,0,1].map(s=>z([s*.70,y,d]))),ink,plain,U);
  if(hi)twin(()=>{face([.340,1.110].map(y=>[1.66,3.0,REARS(y)-.04].map(d=>wall(d,y,-.040))),brown,hide,I);face([1.86,3.0,4.20].map(d=>[0,.66].map(x=>z([x,1.535,d]))),pale,timber,D);});
  form(0,[[1.660,1.18,.92,1.130],[1.690,1.24,.90,1.160],[1.800,1.24,.90,1.150],[1.820,1.18,.93,1.120]],...P,{e:5});
  for(const [d,c] of [[2.080,oxblood],[3.060,oxblood]]){form(0,[[d,1.10,.420,.640],[d+.030,1.24,.410,.670],[d+.440,1.24,.410,.640],[d+.460,1.12,.420,.610]],c,hide,{e:4.5,seg:22});form(0,[[d+.390,1.12,.600,1.130],[d+.415,1.24,.590,1.190],[d+.520,1.24,.590,1.200],[d+.550,1.14,.620,1.160]],c,hide,{e:4,seg:22});if(close)for(let k=-6;k<7;k++)rod([[k*.088,.674,d+.05],[k*.088,.654,d+.36],[k*.088,.720,d+.400],[k*.088,1.130,d+.406]],.0050,tint(c,.6),hide,4);}
  {const o=[-.330,1.060,1.985],ax=[0,.50,.87],at=turned(z(o),ax),v=g.n,R=.185;
   spin(g,(r,_,a)=>at(R+.011*Math.cos(r*2*Math.PI),.011*Math.sin(r*2*Math.PI),a),range(pick(6,5,4,4),t=>[t,0]),pick(28,18,9,6),pale,gloss);
   if(hi)for(let k=0;k<3;k++){const a=k*2*Math.PI/3+Math.PI/2;g.tube([at(.018,-.012,a),at(R,0,a)],.007,.007,{sides:5,c:steel,m:METAL,up:[0,1,0]});}
   for(let i=v;i<g.n;i++){const k=i*17;g.v[k+13]=o[0];g.v[k+14]=o[1];g.v[k+15]=dz(o[2]);g.v[k+16]=3;}
   rod([[-.330,1.050,1.97],[-.330,.70,1.36]],.016,coal,gloss,pick(8,6,4,4));}

  // ==== the timber house: dark boards, pale rails over them, a pale frame round the glass ====
  const cols=(y,n)=>K(n,FORE(y),REARS(y));
  // A rail or a post laid on a surface at(u, v, lift), its edges turned down to it.
  const plank=(at,[u0,u1,v0,v1],c,m,n,h=.013)=>{const e=Math.min(.007,(u1-u0)/4,(v1-v0)/4),nu=Math.max(1,Math.round((u1-u0)*pick(5,3,1,0.5))),nv=Math.max(1,Math.round((v1-v0)*pick(8,5,2,1)));if(!hi)return face([v0,v1].map(v=>K(nu,u0,u1).map(u=>at(u,v,.006))),c,m,n);const us=[u0,u0+.0005,...K(nu,u0+e,u1-e),u1-.0005,u1],vs=[v0,v0+.0005,...K(nv,v0+e,v1-e),v1-.0005,v1],L=(a,l)=>{const i=l.indexOf(a),k=Math.min(i,l.length-1-i);return k===0?0:k===1?.7:1;};face(vs.map(v=>us.map(u=>at(u,v,.001+h*Math.min(L(u,us),L(v,vs))))),c,m,n);};
  // (a surface whose ends lean: u runs from the front edge to the rear one in metres at the belt)
  const lay=(u,y,l)=>{const t=unit((u-WOOD)/(4.305-WOOD));return wall(mix(FORE(y),REARS(y),t),y,l);},E=4.305;
  const holes=[[1.720,2.560,1.176,1.468],[2.745,4.215,1.176,1.468]];
  twin(()=>{
   const ys=K(pick(7,4,2,1),SILL,BELT),n=pick(12,7,3,1);
   {const L=[...K(pick(6,4,2,1),WOOD,3.02),...K(pick(14,9,4,2),3.05,3.95),E],up=u=>{const q=.41**2-(mix(u,mix(FORE(.6),REARS(.6),(u-WOOD)/(E-WOOD)),1)-Z)**2;return q>0?G.rR+Math.sqrt(q)+.01:SILL;};face(ys.map(y=>L.map(u=>lay(u,Math.max(y,Math.min(up(u),1.05)),0))),...M,O);}
   // over the belt: one pale sheet with two openings
   const vs=[BELT,1.176,1.32,1.468,EAVE],us=[...K(2,WOOD,1.720),...K(pick(6,4,2,1),1.720,2.560).slice(1),2.745,...K(pick(9,6,3,2),2.745,4.215).slice(1),E];
   for(let j=1;j<vs.length;j++){let run=[us[0]];const end=()=>{if(run.length>1)face([vs[j-1],vs[j]].map(y=>run.map(u=>lay(u,y,.010))),...W,O);};for(let i=1;i<us.length;i++){const a=(us[i]+us[i-1])/2,hole=(j===2||j===3)&&holes.some(h=>a>h[0]&&a<h[1]);if(hole){end();run=[us[i]];}else run.push(us[i]);}end();}
   for(const h of holes){face(K(pick(3,3,2,1),h[2],h[3]).map(y=>K(pick(5,4,2,1),h[0],h[1]).map(u=>lay(u,y,hi?-.014:.004))),glass,GLASS,O);
    if(hi){const L=rounded([h[0]+.006,h[1]-.006,h[2]+.006,h[3]-.006],.030,pick(4,3,2,1)),loop=[...L,L[0]];g.tube(loop.map(([u,y])=>lay(u,y,.010)),.0120,.0120,{sides:pick(6,5,3,3),c:pale,m:timber,up:[1,0,0]});face([0,1].map(k=>loop.map(([u,y])=>lay(u,y,.008-k*.026))),ink,satin,O);}}
   if(hi)for(const u of [3.460])plank(lay,[u-.010,u+.010,1.176,1.468],ink,satin,O,.004);
   // the grain of the boards
   if(close)for(const [a,b,y0,y1] of [[1.680,2.560,.775,1.050],[1.680,2.560,.390,.685],[2.740,4.215,.900,1.050],[2.740,3.000,.390,.685]])for(let j=0,n=hero?8:3;j<n;j++){const y=mix(y0,y1,(j+.5)/n),q=j*2.4+a*7,u0=mix(a,b,.02+.10*unit(Math.sin(q))),u1=mix(a,b,.98-.12*unit(Math.cos(q*1.7)));rod(K(hero?6:3,u0,u1).map((u,i)=>un(lay(u,y+.006*Math.sin(q+i*1.1),.0005))),.0022,[.110,.030,.010],satin,3);}
   // rails: under the glass, across the middle, along the foot; posts at each end and each side of the door
   plank(lay,[WOOD,E,1.070,1.165],...W,O,.016);plank(lay,[WOOD,E,.700,.752],...W,O);plank(lay,[WOOD,3.030,SILL,.370],...W,O);
   for(const [a,b] of [[WOOD,WOOD+.066],[2.572,2.640],[2.652,2.720],[E-.070,E]])plank(lay,[a,b,SILL,1.070],...W,O);
   if(hi){// the rail that bends over the wing, the shut line of the door, handles
    const arch=K(pick(18,11,6,3),2.92,4.22).map(d=>[d,CREST(d)+.036]);grid(g,arch.map(([d,y],i)=>{const a=arch[Math.max(0,i-1)],b=arch[Math.min(arch.length-1,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1]),q=[-(b[1]-a[1])/s,(b[0]-a[0])/s];return [[-.030,0],[-.026,.013],[.026,.013],[.030,0]].map(([o,l])=>wall(d+q[0]*o,y+q[1]*o,.001+l));}),...W,false);
    plank(lay,[2.642,2.650,SILL,EAVE],deep,satin,O,.012);
    const w=wall(2.5,.98)[0];drum([w+.012,.985,2.520],'x',[[.020,-.002],[.020,.008],[.009,.012],[.009,.030]],...bright,pick(12,9,6,4));rod([[w+.044,.985,2.530],[w+.050,.985,2.470],[w+.046,.985,2.420]],.0085,...bright,pick(7,5,4,4));
    if(close)for(const y of [.470,.920,1.330])drum([w+.006,y,1.655+(y>BELT?.16:0)],'y',[[.0005,-.034],[.011,-.032],[.011,.032],[.0005,.034]],...bright,9);}
  });
  // the gate behind, in two leaves, the glass over it, posts at the corners
  {const gate=(x,y,l)=>z([x,y,REARS(y)+.050*(1-(x/.75)**2)+l]),w=y=>HOUSE(y);
   twin(()=>{
    face(K(pick(6,4,2,1),SILL,BELT).map(y=>K(pick(5,3,2,1),0,1).map(t=>gate(w(y)*t,y,0))),...M,B);
    const fit=(x,y,l)=>gate(x/.752*w(y),y,l);
    face([BELT,1.180].map(y=>K(4,0,.752).map(x=>fit(x,y,.006))),...W,B);face([1.460,EAVE].map(y=>K(4,0,.752).map(x=>fit(x,y,.006))),...W,B);face([1.180,1.460].map(y=>[.640,.752].map(x=>fit(x,y,.006))),...W,B);
    face([1.180,1.32,1.460].map(y=>K(pick(7,7,3,2),0,.640).map(x=>fit(x,y,-.010))),glass,GLASS,B);
    plank(fit,[0,.752,1.050,1.150],...W,B);plank(fit,[0,.752,.660,.712],...W,B);plank(fit,[0,.752,.420,.490],...W,B);plank(fit,[.690,.752,SILL,1.050],...W,B);plank(fit,[0,.030,.490,1.050],...W,B);
    face(K(pick(6,4,2,1),SILL,EAVE).map(y=>[wall(REARS(y)-.003,y,.010),gate(w(y)-.001,y,.006)]),...W,[1,0,1]);
    if(hi){rod([[.640,1.176,REARS(1.18)+.012],[.612,1.462,REARS(1.46)+.014]].map(p=>p),.010,...W,5);for(const y of [1.090])drum([.300,y,REARS(y)+.052],'z',[[.018,-.01],[.018,.014],[.0005,.018]],...bright,10);}
    // small round lamps on stalks from the wings
    {const o=[.800,.660,4.215];rod([[.800,.600,4.13],[.800,.650,4.17]],.012,...bright,6);drum(o,'z',[[.0005,-.070],[.026,-.052],[.040,-.018],[.044,0],[.036,.008]],...chrome,pick(20,12,7,5));drum(o,'z',[[.036,.004],[.022,.014],[.0005,.018]],scarlet,LIGHT,pick(20,12,7,5));}
   });
   if(hi){form(0,[[REARS(.58)+.052,.30,.520,.640],[REARS(.58)+.066,.32,.514,.646],[REARS(.58)+.070,.30,.524,.636]],ink,satin,{e:9,seg:16});if(hero)tag(ctx,.580,dz(REARS(.58)+.075),1,'OAK 37',[.70,.68,.58],[.10,.05,.02],.280,.090);}}

  // ==== the roof: a black skin rolled over at every edge ====
  {const ds=[1.862,1.872,...K(pick(24,14,6,4),1.90,4.22),4.252,4.262],ks=K(pick(26,16,8,4),-1,1).map(k=>Math.sign(k)*Math.abs(k)**.85);
   face(ds.map(d=>ks.map(k=>z(roof(d,k)))),...P,U);
   for(const [d,n,o] of [[1.862,F,.006],[4.262,B,-.006]])face([ks.map(k=>z(roof(d,k))),ks.map(k=>{const p=roof(d,k);return z([p[0],Math.max(EAVE-.030,p[1]-.080),p[2]+o]);})],...P,n);
   if(hi)twin(()=>{rod([...K(8,1.880,4.250).map(d=>[roofX(d)+.004,EAVE+.002,d])],.0130,...P,pick(7,5,4,3));if(close)rod(K(10,1.90,4.24).map(d=>[roofX(d)-.006,EAVE+.040,d]),.0050,...P,4);});}
  // ==== the screen: two flat panes between black posts ====
  {const at=(x,v,l=0)=>{const y=mix(1.120,EAVE+.010,v),k=Math.abs(x);return z([x*mix(.690,.640,v),y,mix(1.560,1.860,v)+.075*k*k-l]);},v0=.10,v1=.92;
   twin(()=>{face([v0,.5,v1].map(v=>K(pick(6,6,4,3),.026,.930).map(x=>at(x,v,-.006))),glass,GLASS,F);
    face([0,v0].map(v=>K(4,0,1).map(x=>at(x,v))),...P,F);face([v1,1].map(v=>K(4,0,1).map(x=>at(x,v))),...P,F);face([v0,v1].map(v=>[.930,1].map(x=>at(x,v))),...P,F);
    face([0,.5,1].map(v=>{const p=at(1,v),y=p[1];return [p,z([HOUSE(y)+.010,y,Math.max(FORE(y),p[2]-dz(0)+.01)])];}),...P,[1,0,-1]);
    if(hi){const L=rounded([.030,.926,v0+.01,v1-.01],.05,pick(4,3,2,1));g.tube([...L,L[0]].map(([x,v])=>at(x,v,.002)),.0085,.0085,{sides:pick(6,5,3,3),c:steel,m:CHROME,up:[0,0,1]});if(close)rod([un(at(.34,.98,.010)),un(at(.44,.45,.012))],.0050,...bright,5);}});
   if(hi)rod([un(at(0,.04,.002)),un(at(0,.96,.002))],.0100,...P,6);}

  // ==== the bonnet: its fixed nose, sides and cowl ====
  const [l0,l1,lk]=LID,nose=[NOSE,.166,.176,.195,.225,.265,l0].filter((_,i)=>hi||i%3===0);
  twin(()=>{
   const m=K(pick(14,9,5,2),l0,WOOD+.03).slice(1),low=ds=>face(ds.map(d=>K(pick(6,4,2,1),0,1).map(t=>flank(d,mix(SIDE(d),Math.min(.40+.10*unit((d-1.2)/.4),SIDE(d)-.05),t)))),...P,O);low([...nose,...m]);
   const top=(ds,k0,k1,n)=>face(ds.map(d=>K(n,k0,k1).map(k=>hood(d,k))),...P,[.2,1,0]);
   top(nose,0,1,pick(14,9,5,3));top([l0,...m.filter(d=>d<l1),l1],0,lk,pick(4,3,1,1));top([l1,1.58,WOOD+.03],0,1,pick(14,9,5,3));
   face([0,1].map(k=>K(4,.34,SIDE(1.62)).map(y=>k?z([HOUSE(y)+.012,y,WOOD+.002]):flank(1.62,y))),...P,F);face([0,1].map(k=>K(5,0,.7).map(q=>{const p=hood(1.62,q);return k?z([HOUSE(p[1])+.012,p[1],WOOD+.002]):p;})),...P,F);
   // the grille: level bars from the middle to a bright edge, wide at the brow, pointed at the foot
   const row=y=>nose.map(d=>{const b=SIDE(d),x=y<=b?under(d,y)[0]:(()=>{const t=unit((y-b)/Math.max(.001,TOP(d)-b));return WIDE(d)*Math.max(0,1-t**POWER(d))**(1/POWER(d));})();return [x,y,lean(d,y)];});
   const on=(x,y,l=0)=>{const p=row(y);let i=0;while(i<p.length-2&&p[i+1][0]<x)i++;const a=p[i],b=p[i+1],t=unit((x-a[0])/((b[0]-a[0])||1));return z([x+l*.6,y,mix(a[2],b[2],t)-l]);},X=y=>.030+.195*unit((y-.420)/.36)**.80*(1-.55*unit((y-.78)/.14)**2);
   const Y=K(pick(16,10,5,2),.420,.920);face(Y.map(y=>K(6,0,1).map(t=>on(X(y)*t,y,.003))),deep,grille,F);
   const n=pick(20,14,6,0);for(let j=0;j<n;j++){const y=mix(.445,.900,j/(n-1));g.tube(K(pick(5,4,2,1),0,1).map(t=>on(X(y)*t,y,.007)),hero?.0058:.007,.005,{sides:pick(5,4,3,3),c:bright[0],m:plated,up:[0,1,0]});}
   if(hi)g.tube([...K(pick(16,10,5,3),.420,.920).map(y=>on(X(y),y,.006)),on(0,.935,.006)],.0085,.0085,{sides:pick(6,5,3,3),c:bright[0],m:plated,up:[0,0,1]});
   // lamps let into the noses of the wings, bright rings round them
   {const o=turned(z([.600,.735,.120]),[.10,.10,-1]),N=pick(28,18,9,6);spin(g,o,hi?[[.108,-.060],[.112,-.010],[.108,.006],[.096,.012],[.088,.004]]:[[.110,-.05],[.100,.010]],N,...chrome);spin(g,o,[[.094,.004],[.076,.020],[.040,.032],[.0005,.036]],N,[.80,.82,.84],LENS);}
   if(!hi)return;
   // lines along the lid, bright strips down the side, a small ornament
   const s=(at,pts,w=.0045,l=.0030)=>grid(g,pts.map(([u,v],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],q=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [-w,w].map(o=>at(u-(b[1]-a[1])/q*o,v+(b[0]-a[0])/q*o,l));}),shut,satin,false),q=pick(18,11,5,2);
   s(hood,K(q,l0,l1).map(d=>[d,lk-.012]));s(hood,K(q,lk,1).map(k=>[l1+.006,k]));s(hood,K(q,lk,1).map(k=>[l0-.006,k]));
   for(const [y,a,b] of [[.835,.62,1.40],[.800,.66,1.38],[.765,.72,1.36]])g.tube(K(8,a,b).map(d=>flank(d,y+.05*(d-.6),.003)),.0055,.0055,{sides:pick(6,5,3,3),c:bright[0],m:plated,up:[0,1,0]});
  });
  // ==== bumpers: a ribbed blade at each end with two guards ====
  for(const [e,n,s] of [[.016,F,1],[4.560,B,-1]]){const X=K(pick(26,16,8,4),-1,1),sec=hi?[[-.048,.020],[-.046,-.004],[-.030,-.016],[-.012,-.010],[0,-.018],[.012,-.010],[.030,-.016],[.046,-.004],[.048,.020]]:[[-.048,0],[0,-.016],[.048,0]];
   face(sec.map(([y,l])=>X.map(t=>z([.840*t,(s>0?.440:.440)+y,e+s*(.110*t**4+l)]))),...bright,n);
   if(hi)twin(()=>{form(.300,[[e-s*.050,.030,.390,.500],[e-s*.034,.046,.370,.550],[e+s*.010,.046,.370,.556],[e+s*.030,.036,.390,.510]].sort((a,b)=>a[0]-b[0]),...bright,{e:3,seg:14});rod([[.340,.430,e+s*.02],[.330,.420,e+s*.26]],.018,coal,satin,6);});}

  // ==== the bay: a flat-headed V8 with three carburettors ====
  if(hi){
   const crate=(x,y,d,w,h,l,c,m)=>form(x,[[d-l/2,w-.02,y-h/2+.01,y+h/2-.01],[d-l/2+.012,w,y-h/2,y+h/2],[d+l/2-.012,w,y-h/2,y+h/2],[d+l/2,w-.02,y-h/2+.01,y+h/2-.01]],c,m,{e:10,seg:16,sub:1});
   twin(()=>{const ds=K(pick(8,5,3,2),l0,l1);
    face([ds.map(d=>hood(d,lk)),ds.map(d=>hood(d,lk,-.022)),ds.map(d=>{const p=hood(d,0);return [Math.max(.05,p[0]-.040),.44,p[2]];})],tint(paint,.5),PAINT,I);
    for(const [d,n] of [[l1,F],[l0+.020,B]])face([0,1].map(t=>K(6,lk,1).map(k=>{const p=hood(d,k,-.010);return t?[p[0],.44,dz(d)]:p;})),tint(paint,.5),PAINT,n);
    face([l0,l1].map(d=>[0,Math.max(.06,WIDE(d)-.03)].map(x=>z([x,.440,d]))),ink,satin,U);
    // each bank under a finned head, its plugs, the pipes that leave it low
    const tilt=(u,v,d)=>z([.105+u*.78+v*.62,.785-u*.62+v*.78,d]);
    const slab=(u0,u1,v0,v1,d0,d1,c,m)=>{const q=[[u0,v0],[u0,v1],[u1,v1],[u1,v0],[u0,v0]];face([d0,d1].map(d=>q.map(([u,v])=>tilt(u,v,d))),c,m,[.6,.8,0]);for(const [d,n] of [[d0,F],[d1,B]])face([[q[0],q[1]],[q[3],q[2]]].map(r=>r.map(([u,v])=>tilt(u,v,d))),c,m,n);};
    slab(-.070,.140,-.220,.004,.700,1.290,[.030,.110,.060],satin);slab(-.066,.136,.004,.030,.706,1.284,...bright);if(close){for(let j=0;j<8;j++)slab(-.058+j*.024,-.050+j*.024,.030,.050,.720,1.270,...bright);
     for(let j=0;j<4;j++){const p=un(tilt(.040,.050,.780+j*.150));drum([p[0],p[1],p[2]],'y',[[.011,-.01],[.011,.022],[.0005,.026]],[.80,.80,.76],enamel,7);rod([[p[0],p[1]+.02,p[2]],[p[0]-.03,p[1]+.085,p[2]+.01],[.050,.965,1.10+j*.012],[.030,.985,1.200]],.0050,[.62,.050,.020],gloss,5);}}
    rod([[.270,.640,.760],[.310,.580,.900],[.290,.440,1.36]],.028,...bright,pick(11,8,5,4));});
   crate(0,.770,.995,.200,.110,.560,...bright);
   for(let j=0;j<3;j++){const d=.820+j*.175;drum([0,.820,d],'y',[[.046,0],[.046,.030],[.034,.040],[.034,.080],[.052,.088],[.056,.110],[.044,.122],[.0005,.126]],...bright,pick(22,14,8,6));if(close)drum([0,.914,d],'y',[[.0575,0],[.0575,.010]],ink,satin,18);}
   if(close)rod([[.070,.860,.78],[.070,.860,1.24]],.006,[.60,.40,.05],gloss,5);
   // the cooler, a fan, the dynamo, belts
   crate(0,.710,.420,.330,.500,.050,ink,grille);crate(0,.945,.420,.300,.050,.066,...bright);drum([0,.968,.420],'y',[[.024,0],[.024,.012],[.0005,.016]],...bright,12);
   drum([0,.690,.600],'z',[[.0005,-.05],[.026,-.05],[.030,-.01],[.060,-.01],[.064,.02],[.046,.03],[.046,.10]],...bright,pick(24,15,8,6));for(let k=0;k<(close?4:0);k++){const a=k*Math.PI/2+.4,c=Math.cos(a),s=Math.sin(a);for(const [n,o] of [[F,0],[B,.001]])face([[-.026,-.007],[.026,.009]].map(([w,v])=>[.028,.140].map(r=>z([r*c-w*s,.690+r*s+w*c,.545+v+o]))),scarlet,gloss,n);}
   drum([-.060,.890,.660],'z',[[.0005,-.06],[.044,-.056],[.048,-.04],[.048,.080],[.0005,.086]],coal,gloss,pick(20,12,7,5));drum([.060,.560,.620],'z',[[.0005,-.02],[.040,-.02],[.040,.01],[.0005,.01]],...bright,pick(18,12,7,5));rod([[-.108,.890,.610],[-.064,.690,.610],[.060,.520,.610],[.100,.560,.610],[.062,.700,.610],[-.030,.930,.610],[-.108,.890,.610]],.0065,ink,rubber,5);
   if(close){rod([[.060,.860,.600],[.090,.900,.52],[.080,.930,.44]],.020,ink,rubber,9);crate(.300,.900,1.420,.150,.150,.130,ink,satin);for(const x of [.26,.34])drum([x,.976,1.420],'y',[[.012,0],[.012,.014],[.0005,.016]],...bright,8);drum([-.260,.900,1.440],'x',[[.0005,-.04],[.050,-.036],[.056,0],[.050,.036],[.0005,.04]],...bright,16);}}
  // ==== the lid itself, from here on ====
  const mark=g.n;
  {const ds=K(pick(26,16,6,3),l0+.004,l1-.004),ks=K(pick(24,16,8,4),lk+.004,2-lk-.004);
   face(ds.map(d=>ks.map(k=>hood(d,k))),...P,U);
   if(hi){face(ds.map(d=>ks.map(k=>hood(d,k,-.018))),tint(paint,.45),PAINT,D);const rim=[...ds.map(d=>[d,ks[0]]),...ks.slice(1).map(k=>[ds[ds.length-1],k]),...ds.slice(0,-1).reverse().map(d=>[d,ks[ks.length-1]]),...ks.slice(0,-1).reverse().map(k=>[ds[0],k])];grid(g,[rim.map(([d,k])=>hood(d,k)),rim.map(([d,k])=>hood(d,k,-.018))],...P,true);
    rod(K(14,l0+.02,l1-.02).map(d=>[0,TOP(d)+.002,lean(d,TOP(d))]),.0070,...bright,pick(7,5,4,4));
    {const d=.420,y=TOP(d);form(0,[[lean(d,y)-.060,.010,y+.018,y+.034],[lean(d,y)-.030,.024,y+.006,y+.050],[lean(d,y)+.060,.016,y+.004,y+.046],[lean(d,y)+.130,.006,y+.004,y+.016]],...bright,{e:2.4,seg:12});}
    if(close)for(const s of [.42,.70])for(const q of [s,2-s])rod(K(8,l0+.10,l1-.08).map(d=>un(hood(d,q,-.024))),.010,tint(paint,.45),PAINT,5);}}
  ctx.frame=[mark,g.n];
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.042,.0010],[R-.044,.0060],[R-.080,.0060],[R-.082,.0010]],[.86,.85,.81],enamel,pick(30,20,10,6));}
  nuts(ctx,kit,parts26(kit));
 },
 };
}

export function openers06(){
 return {
 // The bonnet's lid turns up at the cowl.
 woody37({g,G,frame:[a,b]}){for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=TOP(LID[1])-.006;g.v[o+15]=G.z0+LID[1]+.004;g.v[o+16]=7.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES06,wheels:WHEELS06,features:features06,openers:openers06};
