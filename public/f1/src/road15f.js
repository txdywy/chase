// Deora, a club car of 2015 after a casting of 1968: the wedge-nosed show pick-up without doors in its sides. A low cab over the front wheels, a raked
// screen for a front door, a flat black deck with two surfboards. The screen lifts. From photographs of the casting; no scans, meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {range,undress,facing} from './road21forms.js?v=1';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
// A smooth curve through [d, value] points.
const flow=l=>d=>{let i=0;while(i<l.length-2&&l[i+1][0]<d)i++;const s=j=>j<=0?(l[1][1]-l[0][1])/(l[1][0]-l[0][0]):j>=l.length-1?(l[j][1]-l[j-1][1])/(l[j][0]-l[j-1][0]):(l[j+1][1]-l[j-1][1])/(l[j+1][0]-l[j-1][0]);
 const [a,b]=[l[i],l[i+1]],h=b[0]-a[0],t=unit((d-a[0])/h);return (2*t**3-3*t*t+1)*a[1]+(t**3-2*t*t+t)*h*s(i)+(3*t*t-2*t**3)*b[1]+(t**3-t*t)*h*s(i+1);};



// Distances run back from the lip of the nose. Axles; the tail; the deck; the crease along the flank; the pin of the screen.
const A=1.280,Z=A+2.286,TAIL=4.840,DECK=.932,TOP=.955,FOLD=.592,PIN=[1.425,.700];
// How far the body stands out at each height; where nose and tail stand at each height; how far down it goes; how it narrows at both ends.
const OUT=flow([[.20,.800],[.250,.880],[.340,.915],[.480,.925],[.585,.926],[.600,.972],[.680,.982],[.780,.980],[.860,.966],[.915,.935],[.945,.900],[TOP,.876]]);
const NOSE=flow([[.20,.640],[.250,.470],[.320,.370],[.420,.285],[.590,.205],[.800,.112],[.920,.046],[.945,.044],[TOP,.052]]);
const BACK=flow([[.20,4.120],[.300,4.520],[.420,4.690],[.520,4.770],[.680,4.820],[.790,4.800],[.880,4.700],[.930,4.580],[TOP,4.500]]);
const FOOT=flow([[0,.300],[.420,.262],[.800,.238],[1.70,.225],[3.00,.225],[4.00,.225],[TAIL,.290]]),PLAN=flow([[0,.925],[.250,.965],[.700,.995],[1.200,1],[3.900,1],[4.400,.985],[TAIL,.925]]);
const warp=(d,y)=>d<.700?.700-(.700-NOSE(y))*(1-d/.700):d>3.960?mix(3.960,BACK(y),(d-3.960)/(TAIL-3.960)):d;
const arch=d=>Math.max(...[A,Z].map(c=>{const q=.345**2-(d-c)**2;return q>0?.300+Math.sqrt(q):0;}));
// The flank of the cab leans in. Its outline and the hole for the pane, corner by corner: [distance, height].
const lean=y=>mix(.872,.752,unit((y-.94)/.44)),WALL=[[.385,.950],[.735,1.372],[1.600,1.380],[1.680,1.330],[1.965,.950]],PANE=[[.500,.968],[.870,1.248],[1.490,1.256],[1.560,1.175],[1.365,.968]];
// The screen: where it meets the cowl and the roof, side to side.
const SILL=s=>[.842*s,1.000-.034*s*s,.290+.100*s*s],HEAD=s=>[.722*s,1.452-.066*s**4,.655+.075*s*s];

export const SHAPES15F={
 deora:{
  // (the skin of the shared body is dropped again in features15f: every panel of this one is its own)
  front:A,length:TAIL,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.330,
  shoulder:[.030,.025],sill:.300,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.05,.2,0,1],[.05,.2,0,1]],
  body:[[0,.820,.810,.800],[.60,.940,.930,.900],[2.00,.945,.935,.900],[TAIL,.900,.890,.860]],
  nose:[[.54,.01],[.58,0],[.64,.004]],tail:[[.52,.01],[.70,0],[.94,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[.400,.86],top:[.700,.74,1.40],bow:0,bare:true},a:.440,b:.820,c:1.560,d:1.900,base:.820,roof:.740,door:1.500,quarter:1.80,frit:.5},
  seat:1.180,trimming:['#1a1b1e','#2c2e33'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,.300),floor:()=>.300,
 },
};
export const WHEELS15F={
 // five plated wedges with dark between them, a narrow tyre with a red line
 deora:{polished:true,count:5,width:.0400,lip:.026,twist:0,dish:.020,taper:[.42,.72,1.15,1.70],caliper:'#1c1d20',cap:'#c8ccd0'},
};

export function features15f(kit){
 const {C,GLASS,LIGHT,CHROME,METAL,glass,steel,enamel,grille,tint,grid}=kit;
 const {shop,spin,turned}=clubTools(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.52,.03,.05),plain=C(.62,.02,.05),plated=C(.13,.92,.50),cast=C(.32,.85,.30),resin=C(.20,.05,.60);
 const deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026],scarlet=[.62,.014,.012],bright=[[.78,.78,.79],plated],alloy=[[.52,.53,.55],cast],chrome=[steel,CHROME],HIDE=[[.030,.031,.035],hide];
 return {
 deora(ctx){
  const {g,G,hero,close,hi,paint,PAINT,dz,twin}=ctx,{rod,drum}=shop(ctx),face=facing(g,grid),P=[paint,PAINT],shut=tint(paint,.13);
  undress(g);
  const F=[0,0,-1],O=[1,0,0],I=[-1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0],z=p=>[p[0],p[1],dz(p[2])],pick=(a,b,c,d)=>hero?a:close?b:hi?c:d;
  const K=(n,a,b)=>range(n,t=>mix(a,b,t)),raw=p=>[p[0],p[1],p[2]-dz(0)];
  const form=(x,rows,c,m,{e=4,seg=16,sub=hero?2:1}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?10:hi?6:5,sub,c,m});
  // A smooth tube of changing thickness through points [x, y, d, r].
  const limb=(pts,c,m,n=pick(14,9,6,4),k=pick(4,3,1,1))=>{
   const l=pts.length-1,cat=(i,t)=>{const [p,q,r,s]=[pts[Math.max(0,i-1)],pts[i],pts[i+1],pts[Math.min(l,i+2)]];return q.map((_,j)=>.5*(2*q[j]+(r[j]-p[j])*t+(2*p[j]-5*q[j]+4*r[j]-s[j])*t*t+(3*q[j]-p[j]-3*r[j]+s[j])*t**3));};
   const run=[...Array.from({length:l*k},(_,i)=>cat(Math.floor(i/k),i%k/k)),pts[l]];
   grid(g,run.map((p,i)=>{const a=run[Math.max(0,i-1)],b=run[Math.min(run.length-1,i+1)],at=turned(z(p),[b[0]-a[0],b[1]-a[1],b[2]-a[2]]);return range(n,t=>at(Math.max(.0005,p[3]),0,t*2*Math.PI));}),c,m,false);
  };

  const us=K(pick(22,13,8,5),0,1);


  const REF={ref:z([0,.6,2.4])},skin=(d,y,l=0)=>[OUT(y)*PLAN(d)+l,y,warp(d,y)];

  // ==== the hull: above the crease one swelling band from lip to tail, under it a panel tucked in, cut by the two arches ====
  {const ends=[A-.3452,A+.3452,Z-.3452,Z+.3452],arc=c=>K(pick(18,11,6,3),-1,1).map(t=>c+.344*Math.sin(t*Math.PI/2));
   const ds=[...K(pick(10,7,4,3),0,A-.350),...arc(A),...K(pick(9,5,3,2),A+.350,Z-.350),...arc(Z),...K(pick(14,9,6,4),Z+.350,TAIL),...(hi?ends:[])].sort((a,b)=>a-b);
   const hi1=K(pick(12,8,5,3),0,1).map(t=>1-Math.cos(t*Math.PI/2)**1.2);
   twin(()=>{
    face(ds.map(d=>{const f=Math.max(.602,arch(d));return hi1.map(t=>z(skin(d,mix(TOP,f,t))));}),...P,O,REF);
    if(hi)face(ds.map(d=>[.602,.594,.586].map(y=>{const f=arch(d);return z(skin(d,Math.max(y,Math.min(f,.602))));})),...P,[1,-.4,0],REF);
    // (over a wheel the lower panel has shrunk to nothing)
    const low=(a,b)=>face(ds.filter(d=>d>=a-1e-6&&d<=b+1e-6).map(d=>{const f=Math.max(FOOT(d),arch(d));return K(pick(7,5,3,2),0,1).map(t=>z(skin(d,mix(hi?.586:.602,Math.min(f,.586),t))));}),...P,O,REF);
    low(0,TAIL);
    // the turned lip of each arch and the dark well behind it
    for(const c of [A,Z]){const as=K(pick(26,16,8,5),-1.56,1.56);
     face(as.map(a=>[[.347,.000],[.350,.009],[.336,.010],[.330,-.030]].map(([r,o])=>{const y=.300+r*Math.cos(a),d=c+r*Math.sin(a);return z([OUT(y)+o,y,d]);})),...P,[0,-1,0]);
     face(K(pick(26,16,8,5),-1.76,1.76).map(a=>[-.030,-.420].map(o=>{const y=.300+.336*Math.cos(a);return z([OUT(y)+o,y,c+.336*Math.sin(a)]);})),ink,satin,D);
     face(as.map(a=>[1,0].map(k=>z([.560,.300+.336*Math.cos(a)*k,c+.336*Math.sin(a)*k]))),ink,satin,O);}
    // a hair line where cab and bed would part, the fuel lid behind it
    if(hi)rod(K(pick(8,6,4,4),TOP-.022,.606).map(y=>skin(2.060,y,.0006)),.0032,shut,satin,4);
    if(hi)rod(K(pick(6,5,3,2),.584,.240).map(y=>skin(2.060,y,.0006)),.0032,shut,satin,4);
    if(hi)rod([[2.300,.850],[2.300,.700],[2.460,.700],[2.460,.850],[2.300,.850]].map(([d,y])=>skin(d,y,.0006)),.0028,shut,satin,4);
    // a plated thread along the edge of the bed, as on the full-size truck
    if(hi)rod(K(pick(22,12,6,4),2.000,4.30).map(d=>skin(d,.930,.002)),.0058,...bright,pick(6,5,4,4));
   });
   // the deck: a painted rim that goes in from the flank, then the flat black cover with a fine grain down it
   twin(()=>face(ds.filter(d=>d>=1.60&&d<=4.4).concat([4.420]).map(d=>{const p=skin(d,TOP);return [z(p),z([p[0]-.020,DECK+.018,p[2]]),z([p[0]-.030,DECK,p[2]])];}),...P,U));
   const back=warp(4.420,TOP),w=d=>skin(d,TOP)[0]-.030;
   face(K(pick(9,6,3,2),1.700,4.420).map(d=>[-1,-.5,0,.5,1].map(t=>z([t*w(d),DECK+.012*(1-t*t),warp(d,TOP)]))),[.020,.021,.023],C(.70,.02,.05),U);
   if(hi)for(let j=-pick(9,6,3,0);j<=pick(9,6,3,0);j++){const x=j*.780/pick(9,6,3,1);rod([[x,DECK+.012*(1-(x/.85)**2),1.960],[x,DECK+.012*(1-(x/.85)**2),back-.030]],.0038,[.036,.037,.040],plain,4);}
   // the tail: painted brow, a plated panel with one long red lamp
   const rear=(t,y,l=0)=>{const x=t*OUT(y)*PLAN(TAIL);return z([x,y,BACK(y)+.030*(1-t*t)+l]);},ts=K(pick(18,12,8,4),-1,1);
   face([4.420,4.55,4.70,TAIL].map(d=>ts.map(t=>{const x=t*OUT(TOP)*PLAN(d);return z([x,TOP-.020*(1-unit((d-4.42)/.12))*(1-t**8),warp(d,TOP)+.030*(1-t*t)*unit((d-4.42)/.4)]);})),...P,U);
   face([TOP,.935,.905,.870,.820,.770,.700,.600,.500,.400,.330,.290].map(y=>ts.map(t=>rear(t,y))),...P,B);
   const kk=.900;face([.772,.764,.62,.50,.42,.36,.318,.310].map((y,i,a)=>ts.map(t=>rear(t*kk,y,i===0||i===a.length-1?-.004:.012))),...bright,B);
   if(hi)twin(()=>rod([.768,.62,.46,.314].map(y=>raw(rear(kk,y,.004))),.0095,...bright,6));
   face([.710,.700,.612,.600].map((y,i)=>ts.map(t=>rear(t*.800,y,i%3?.021:.010))),scarlet,LIGHT,B);
   if(hi)for(const y of [.716,.594])rod(ts.map(t=>raw(rear(t*.812,y,.014))),.0070,...chrome,5);
   if(hi)for(let j=-4;j<5;j++)rod([.702,.610].map(y=>raw(rear(j*.170,y,.0215))),.0026,[.30,.006,.006],satin,4);
   if(hi)twin(()=>drum([.420,.262,4.400],'z',[[.0005,.02],[.030,.02],[.034,.060],[.036,.110],[.030,.112],[.028,.04]],...bright,pick(16,10,6,5)));

   // the nose: a cowl in front of the screen that rolls over the lip; below, a plated frame that leans back round four lamps and a recess
   const lip=(s,y,l=0)=>{const x=s*OUT(y)*PLAN(0);return z([x,y,NOSE(y)-.042*(1-s*s)+l]);},ss=K(pick(22,14,8,4),-1,1);
   face(K(pick(6,5,3,2),0,1).map(k=>ss.map(s=>{const b=SILL(s),e=lip(s,TOP),x=mix(e[0],s*Math.max(b[0]/(s||1),OUT(TOP)*PLAN(.38)),k);return z([x,mix(TOP,mix(b[1],TOP,s**4),k)+.010*Math.sin(k*Math.PI)*(1-s*s),mix(e[2]-dz(0),b[2]+.006,k)]);})),...P,U);
   face([TOP,.950,.938,.924,.908,.896].map((y,i)=>ss.map(s=>lip(s,y,i>4?.014:0))),...P,F);
   const frame=(s,y,l=0)=>{const p=lip(s*.955,y,l);return p;};
   face([.898,.880,.700,.560,.550].map((y,i)=>ss.map(s=>frame(s,y,i===0?.030:.026))),...bright,F);
   // the painted panel between the lamps lies deeper, with a dark reveal round it
   const inner=[-.640,.640],ps=K(pick(12,8,5,3),...inner);
   face([.878,.582].map(y=>ps.map(s=>frame(s,y,.020))),deep,satin,F);face([.862,.600].map(y=>ps.map(s=>frame(s*.965,y,.014))),...P,F);
   if(hi)rod([[-.625,.866],[.625,.866],[.600,.594],[-.600,.594],[-.625,.866]].flatMap(([s,y],i,a)=>i?K(6,0,1).slice(1).map(t=>raw(frame(mix(a[i-1][0],s,t),mix(a[i-1][1],y,t),.012))):[raw(frame(s,y,.012))]),.0075,...bright,5);
   twin(()=>{for(const y of [.800,.655]){const p=raw(frame(.795,y,.010));drum(p,'z',[[.066,.012],[.066,-.008],[.058,-.014],[.054,-.004]],...chrome,pick(24,14,7,5));drum(p,'z',[[.054,-.006],[.036,-.012],[.0005,-.015]],[.84,.85,.86],kit.LENS,pick(24,14,7,5));}});
   // the slot, and a plated chin under it that turns below the car
   face([.552,.546,.482,.474].map((y,i)=>ss.map(s=>frame(s,y,i%3?.050:.022))),deep,grille,F);
   if(hi)for(const y of [.530,.512,.496])rod(ss.map(s=>raw(frame(s*.985,y,.034))),.0045,...alloy,4);
   face([.476,.468,.400,.330,.290,.268].map((y,i)=>ss.map(s=>frame(s,y,i===0?.024:i===5?.060:.000))),...bright,F);
   // the floor
   face([.560,.70,A-.46].map(d=>[-1,0,1].map(t=>z([t*.800,.262,d]))),...alloy,D);face([A+.46,2.40,Z-.46].map(d=>[-1,0,1].map(t=>z([t*.800,.236,d]))),...alloy,D);face([Z+.46,4.20,4.60].map((d,i)=>[-1,0,1].map(t=>z([t*[.78,.80,.76][i],.240+[0,.03,.12][i],d]))),...alloy,D);
   for(const c of [A,Z])face([c-.37,c+.37].map(d=>[-.60,0,.60].map(x=>z([x,.300,d]))),coal,satin,D);
   if(hi)for(const x of [-.60,-.30,0,.30,.60])rod([[x,.225,1.700],[x,.222,3.150]],.014,...alloy,6);
   if(hi)twin(()=>rod([[.420,.215,1.90],[.420,.205,3.10],[.420,.262,4.400]],.026,...alloy,pick(9,6,4,4)));}
  for(const [d,r] of [[A,G.rF],[Z,G.rR]]){rod([[-.80,r,d],[.80,r,d]],.034,coal,gloss,pick(10,7,5,4));if(hi)twin(()=>drum([.700,r,d],'x',[[.040,-.050],[.130,-.045],[.138,-.020],[.130,0],[.040,.02]],...alloy,pick(20,12,7,5)));}

  // ==== the cab: a leaning wall each side round one long pane, a crowned roof, a rear light between two buttresses ====
  {const n=pick(6,4,2,1),loop=(L,close)=>L.flatMap((p,i)=>i?K(n,0,1).slice(1).map(t=>[mix(L[i-1][0],p[0],t),mix(L[i-1][1],p[1],t)]):[p]),wall=loop([...WALL,WALL[0]]),hole=loop([...PANE,PANE[0]]),at=([d,y],l=0)=>[lean(y)+l,y,d],roofY=(x,d)=>1.378+.094*Math.sqrt(Math.max(0,1-Math.abs(x/.755)**3.2))-.018*unit((d-1.35)/.30)**2;
   twin(()=>{
    face(wall.map((p,i)=>[0,.3,.7,1].map(k=>z(at([mix(p[0],hole[i][0],k),mix(p[1],hole[i][1],k)],.006*Math.sin(k*Math.PI))))),...P,O,{ref:z([0,1.1,1.1])});
    // the reveal of the pane, a dark seal and a bright bead, the glass
    face(hole.map(p=>[0,-.022].map(l=>z(at(p,l)))),...P,I);if(hi)rod(hole.map(p=>at(p,.002)),.0055,...bright,5);
    const m=pick(8,6,4,2),tp=t=>{const q=t*2;return q<1?[mix(PANE[0][0],PANE[1][0],q),mix(PANE[0][1],PANE[1][1],q)]:[mix(PANE[1][0],PANE[2][0],q-1),mix(PANE[1][1],PANE[2][1],q-1)];},bt=t=>{const q=t*2;return q<1?[mix(PANE[0][0],PANE[4][0],q),PANE[0][1]]:[mix(PANE[4][0],PANE[3][0],q-1),mix(PANE[4][1],PANE[3][1],q-1)];};
    face(K(m,0,1).map(t=>K(pick(4,3,2,1),0,1).map(k=>{const a=tp(t),b=bt(t);return z(at([mix(a[0],b[0],k),mix(a[1],b[1],k)],-.014));})),glass,GLASS,O);
    // the inner side of the wall
    face(wall.map((p,i)=>[0,1].map(k=>z(at([mix(p[0],hole[i][0],k),mix(p[1],hole[i][1],k)],-.024)))),coal,plain,I);
    // the buttress behind the wall runs down to the bed
    face([[1.640,1.374],[1.700,1.322],[1.800,1.186],[1.900,1.046],[1.968,.946]].map(([d,y])=>[0,.045,.110].map((o,i)=>z([lean(y)-o,y-(i===0?.002:-.002),d-(i===2?.030:0)]))),...P,[0,1,1]);
    face([[1.640,1.374],[1.700,1.322],[1.800,1.186],[1.900,1.046],[1.968,.946]].map(([d,y])=>[0,1].map(k=>z([lean(y)-.110,y+.002,d-.030-k*.080]))),...P,I);
   });
   const xs=K(pick(22,14,8,4),-1,1),fr=s=>.655+.075*s*s,re=s=>1.655-.030*s*s;
   face(K(pick(14,9,5,3),0,1).map(k=>xs.map(s=>{const d=mix(fr(s),re(s),k);return z([s*.755,roofY(s*.755,d)-(k===0?.004:0),d]);})),...P,U);
   face([0,1].map(k=>xs.map(s=>{const d=re(s);return z([s*.755,roofY(s*.755,d)-.060*k,d-.004*k]);})),...P,B);
   face([.68,1.10,1.62].map(d=>[-1,-.6,0,.6,1].map(t=>z([t*.720,roofY(t*.720,d)-.034,d]))),[.20,.20,.21],plain,D);
   // the lamp and mirror under the roof; a drip rail along it
   if(hi)twin(()=>rod(K(pick(14,8,5,4),.740,1.640).map(d=>[.757,1.378,d]),.0060,...bright,5));
   if(hi)form(0,[[.900,.180,1.330,1.385],[.915,.190,1.325,1.390]],...chrome,{e:4,seg:14});
   // the rear light and the ledge under it
   const rl=(s,k,l=0)=>[s*mix(.640,.745,k),mix(1.395,.965,k),mix(1.625,1.880,k)+l];
   face(K(pick(5,4,2,1),0,1).map(k=>K(pick(8,6,4,2),-1,1).map(s=>z(rl(s,k)))),glass,GLASS,B);face(K(2,0,1).map(k=>K(2,-1,1).map(s=>z(rl(s,k,-.005)))),glass,GLASS,F);
   if(hi)rod([[-1,0],[1,0],[1,1],[-1,1],[-1,0]].map(([s,k])=>rl(s,k,.004)),.0110,ink,satin,6);
   face([1.60,1.90].map(d=>[-1,0,1].map(s=>z([s*.760,.950,d]))),...P,U);
   // under the screen: the sill of the hatch and the roof's front edge, dark
   if(hi){rod(xs.map(s=>{const p=SILL(s);return [p[0],p[1]-.002,p[2]+.012];}),.0130,ink,satin,6);rod(xs.map(s=>{const p=HEAD(s);return [p[0],p[1]-.012,p[2]+.018];}),.0120,ink,satin,6);}}

  // ==== inside: a dark tub, two deep seats, a tiller-like wheel on a column from the side wall, a console with dials ====
  face([.420,1.00,1.780].map(d=>[-1,0,1].map(s=>z([s*.800,.440,d]))),ink,plain,U);
  face([.440,.950].map(y=>[-1,0,1].map(s=>z([s*.810,y,1.760]))),coal,plain,F);face([.440,.970].map(y=>[-1,0,1].map(s=>z([s*.810,y,.400]))),coal,plain,B);
  twin(()=>face([.400,1.10,1.780].map(d=>[.440,.960].map(y=>z([.830,y,d]))),coal,plain,I));
  for(const x of [-.370,.370]){const w=.460,d=1.180;form(x,[[d-.250,w*.86,.500,.630],[d-.220,w,.490,.665],[d+.140,w,.490,.640],[d+.180,w*.90,.500,.600]],...HIDE,{e:4.5,seg:18});
   form(x,[[d+.080,w*.86,.600,.780],[d+.110,w,.590,.920],[d+.240,w,.590,1.080],[d+.310,w*.84,.680,1.070]],...HIDE,{e:4,seg:18});form(x,[[d+.215,.240,1.070,1.180],[d+.235,.270,1.060,1.210],[d+.290,.250,1.070,1.205]],...HIDE,{e:3.4,seg:14});
   if(close)for(let k=1;k<6;k++){const q=x-w/2+k*w/6;rod([[q,.668,d-.200],[q,.650,d+.050],[q,.800,d+.086],[q,.930,d+.112],[q,1.060,d+.226]],.0055,[.10,.10,.11],hide,4);}}
  form(0,[[.520,.170,.440,.760],[.560,.200,.440,.800],[1.250,.200,.440,.640],[1.300,.170,.440,.620]],...HIDE,{e:5,seg:16});
  if(hi)for(const d of [.600,.700,.800]){const y=.812-(d-.56)*.20;drum([0,y,d],'y',[[.036,-.012],[.040,.004],[.034,.008]],...chrome,pick(16,10,6,5));drum([0,y,d],'y',[[.034,.004],[.0005,.005]],ink,gloss,pick(16,10,6,5));}
  if(hi){rod([[.030,.690,1.000],[.032,.860,.980]],.0100,...bright,6);drum([.032,.875,.978],'y',[[.0005,-.024],[.022,-.012],[.026,0],[.020,.016],[.0005,.024]],ink,gloss,10);}
  {const o=[-.370,.930,.850],ax=[0,.62,.785],at=turned(z(o),ax),v=g.n,R=.165;
   spin(g,(r,_,a)=>at(R+.012*Math.cos(r*2*Math.PI),.012*Math.sin(r*2*Math.PI),a),range(pick(6,5,4,4),t=>[t,0]),pick(30,19,10,7),ink,gloss);
   if(hi)for(let k=0;k<3;k++){const a=k*2*Math.PI/3+Math.PI/2;g.tube([at(.018,-.012,a),at(R,0,a)],.009,.007,{sides:5,c:steel,m:METAL,up:[0,1,0]});}
   for(let i=v;i<g.n;i++){const k=i*17;g.v[k+13]=o[0];g.v[k+14]=o[1];g.v[k+15]=dz(o[2]);g.v[k+16]=3;}
   limb([[-.370,.924,.840,.018],[-.380,.850,.740,.022],[-.480,.720,.640,.026],[-.780,.640,.620,.030]],...bright,pick(12,8,5,4),pick(4,3,2,1));}

  // ==== the boards: one yellow, one orange, each with a stringer down it and a fin at the tail, on two low racks ====
  for(const d of [2.300,3.800]){rod([[-.640,DECK+.050,d],[.640,DECK+.050,d]],.0150,...bright,pick(9,6,4,4));if(hi)for(const x of [-.560,0,.560])form(x,[[d-.030,.060,DECK,DECK+.042],[d+.030,.060,DECK,DECK+.042]],coal,plain,{e:5,seg:8});}
  for(const [x,c,s,o] of [[-.310,[.86,.50,.010],[.62,.10,.006],0],[.310,[.80,.120,.008],[.86,.50,.010],.050]]){
   const rows=[[1.985,.020,.020],[2.000,.110,.030],[2.060,.200,.040],[2.200,.290,.050],[2.500,.370,.056],[2.950,.410,.060],[3.450,.390,.060],[3.900,.320,.054],[4.180,.240,.044],[4.280,.190,.034],[4.300,.130,.022]],y=d=>DECK+.072+.050*unit((2.45-d)/.47)**2+.012*unit((d-3.7)/.6)**2;
   form(x,rows.map(([d,w,t])=>[d+o,w,y(d),y(d)+t]),c,resin,{e:2.6,seg:22,sub:hero?3:2});
   if(hi)rod(rows.slice(1,-1).map(([d,,t])=>[x,y(d)+t+.0005,d+o]),.0060,s,resin,5);
   // a lens section for the fin, swept back
   const fin=K(pick(7,5,3,2),0,1).map(k=>{const e=k**.8;return [mix(3.560,3.930,e)+o,mix(4.150,4.130,k)+o,y(3.9)+.040+.250*k];});
   for(const q of [-1,1])face(fin.map(([a,b,h],i)=>K(pick(6,4,2,2),0,1).map(t=>z([x+q*.016*Math.sin(t*Math.PI)*(1-.55*i/(fin.length-1)),h,mix(a,b,t)]))),c,resin,[q,0,0]);
   if(hi)rod(fin.map(([a,,h])=>[x,h,a+.002]),.0035,c,resin,4);if(hi)rod([[x,fin.at(-1)[2],fin.at(-1)[0]],[x,fin.at(-1)[2],fin.at(-1)[1]]],.0040,c,resin,4);
  }
  if(hi)twin(()=>{for(const d of [2.300,3.800])rod([[.040,DECK+.052,d],[.060,DECK+.136,d+.004],[.310,DECK+.146,d+.004],[.560,DECK+.136,d+.004],[.580,DECK+.052,d]],.0060,[.05,.05,.055],hide,4);});

  const mark=g.n;
  // ==== the screen lifts about its head: the pane, its painted frame, a seal, a wiper, two struts and a handle ====
  {const m=pick(26,13,7,4),n=pick(10,6,3,2),pt=(s,k,l=0)=>{const a=HEAD(s),b=SILL(s),h=.030*Math.sin(k*Math.PI);return [mix(a[0],b[0],k),mix(a[1],b[1],k)+h*.55+l*.55,mix(a[2],b[2],k)-h*.83-l*.83];},ss=K(m,-1,1);
   face(K(n,.060,.955).map(k=>ss.map(s=>z(pt(s*.955,k)))),glass,GLASS,F);
   const rim=[[-1,0],...K(m,-1,1).slice(1).map(s=>[s,0]),...K(n,0,1).slice(1).map(k=>[1,k]),...K(m,1,-1).slice(1).map(s=>[s,1]),...K(n,1,0).slice(1).map(k=>[-1,k])];
   const ring=(s,k,q)=>[s*mix(1,.945,q),mix(k,mix(.075,.945,k),q)];
   face(rim.map(([s,k])=>K(pick(4,3,2,1),0,1).map(q=>z(pt(...ring(s,k,q),.007*Math.sin(q*Math.PI)+.002)))),...P,F);
   face(rim.map(([s,k])=>[0,1].map(q=>z(pt(...ring(s,k,q),-.018)))),ink,satin,B);
   if(hi){rod(rim.map(([s,k])=>pt(...ring(s,k,1),.003)),.0060,...bright,pick(6,5,4,4));rod(rim.map(([s,k])=>pt(...ring(s,k,.04),-.006)),.0070,...P,5);}
   if(hi){const p=pt(-.100,.965,.010),e=pt(-.520,.560,.012);drum(p,'y',[[.016,-.014],[.018,.004],[.0005,.010]],ink,gloss,8);rod([p,mix3(p,e,.5,.012),e],.0050,ink,gloss,5);rod([pt(-.360,.420,.008),pt(-.660,.740,.008)],.0062,ink,hide,5);
    rod([pt(-.090,.985,.010),pt(-.080,.985,.030),pt(.080,.985,.030),pt(.090,.985,.010)],.0070,...chrome,6);
    twin(()=>rod([pt(.930,.120,-.024),pt(.930,.620,-.030)],.0080,...alloy,6));}
   function mix3(a,b,t,l){return [mix(a[0],b[0],t),mix(a[1],b[1],t)+l,mix(a[2],b[2],t)-l];}
  }
  ctx.frame=[mark,g.n];
  if(hero)tag(ctx,.395,dz(BACK(.395)+.044),1,'SURF 68',[.012,.012,.013],[.86,.86,.84],.210,.066);
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.030,.0010],[R-.032,.0060],[R-.046,.0060],[R-.048,.0010]],[.72,.016,.020],enamel);}
 },
 };
}

export function openers15f(){
 return {
 // The screen, which is the only door, tips up about its head.
 deora({g,G,frame:[a,b]}){for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=PIN[0];g.v[o+15]=G.z0+PIN[1];g.v[o+16]=7.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES15F,wheels:WHEELS15F,features:features15f,openers:openers15f};
