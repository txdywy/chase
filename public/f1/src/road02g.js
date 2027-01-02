// T-Bucket, a convention car of 2002: the open tub and short bed of the twenties on a bare painted frame, an injected V8 behind a gold radiator, one fat
// pipe a side, a flat pane on two posts. The cover of the bed lifts. From photographs of the casting; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {range,undress,facing} from './road21forms.js?v=1';
import {parts26} from './road26f.js?v=4';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
// A smooth curve through [d, value] points.
const flow=l=>d=>{let i=0;while(i<l.length-2&&l[i+1][0]<d)i++;const s=j=>j<=0?(l[1][1]-l[0][1])/(l[1][0]-l[0][0]):j>=l.length-1?(l[j][1]-l[j-1][1])/(l[j][0]-l[j-1][0]):(l[j+1][1]-l[j-1][1])/(l[j+1][0]-l[j-1][0]);
 const [a,b]=[l[i],l[i+1]],h=b[0]-a[0],t=unit((d-a[0])/h);return (2*t**3-3*t*t+1)*a[1]+(t**3-2*t*t+t)*h*s(i)+(3*t*t-2*t**3)*b[1]+(t**3-t*t)*h*s(i+1);};


const along=(row,u)=>[0,1].map(k=>flow(row.map((p,i)=>[i/(row.length-1),p[k]]))(u));

// Distances run back from the front of the tyres. Axles; the tub; the bed; the height of its rim; the pin of the cover.
const A=.310,Z=A+2.540,COWL=1.640,POST=1.830,BACK=2.600,BED=[2.625,3.080],RIM=.935,PIN=[.938,2.640];
const RAIL=flow([[.330,.560],[.480,.548],[.700,.500],[1.100,.470],[1.700,.462],[2.350,.470],[2.560,.520],[2.760,.590],[3.060,.590]]);
// The tub from above: half its outline from the middle of the firewall round the corner, along the door and round the back.
const PLAN=[[0,COWL],[.300,COWL],[.420,COWL+.012],[.476,COWL+.055],[.498,COWL+.120],[.520,POST],[.546,2.060],[.556,2.260],[.552,2.420],[.530,2.520],[.470,2.580],[.360,BACK],[0,BACK]];
// The sill, and where the skin ends below: it tucks up at the back corner.
const SILL=flow([[COWL,.930],[POST,.915],[2.100,.905],[2.350,.915],[2.520,.945],[BACK,.960]]),FOOT=flow([[COWL,.430],[2.250,.430],[2.400,.450],[2.520,.520],[BACK,.600]]);

export const SHAPES02G={
 tbucket:{
  // (the skin of the shared body is dropped again in features02g: every panel of this one is its own)
  front:A,length:3.188,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.32,
  shoulder:[.030,.025],sill:.420,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.05,.2,0,1],[.05,.2,0,1]],
  body:[[0,.620,.610,.420],[.60,.830,.820,.440],[1.70,.920,.910,.520],[3.188,.940,.930,.520]],
  nose:[[.54,.01],[.58,0],[.64,.004]],tail:[[.52,.01],[.70,0],[.94,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[1.780,.90],top:[1.800,.94,1.10],bow:0,bare:true},a:1.700,b:1.980,c:2.500,d:2.640,base:.480,roof:.440,door:2.300,quarter:2.50,frit:.5},
  seat:2.300,trimming:['#d8d6cc','#eceae0'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,.420),floor:()=>.420,
 },
};
export const WHEELS02G={
 // five plated spokes, narrow at the hub, deep in a fat black tyre
 tbucket:{polished:true,bright:true,count:5,width:.0420,lip:.036,twist:0,dish:.046,taper:[.62,.78,1.05,1.45],tone:'#dcdee0',caliper:'#1c1d20',cap:'#c8ccd0'},
};

export function features02g(kit){
 const {C,GLASS,LIGHT,CHROME,METAL,glass,steel,enamel,grille,tint,grid}=kit;
 const {shop,spin,turned}=clubTools(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.46,.03,.12),plain=C(.62,.02,.05),plated=C(.13,.92,.50),cast=C(.32,.85,.30);
 const deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026],scarlet=[.62,.014,.012],bright=[[.78,.78,.79],plated],alloy=[[.52,.53,.55],cast],chrome=[steel,CHROME],GOLD=[[.86,.52,.10],C(.15,.95,.50)],cream=[.74,.73,.68];
 return {
 tbucket(ctx){
  const {g,G,hero,close,hi,paint,PAINT,dz,twin}=ctx,{rod,drum}=shop(ctx),face=facing(g,grid),P=[paint,PAINT],shut=tint(paint,.13),HIDE=[cream,hide];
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


  // ==== the bare frame: two painted rails that climb over the hind axle, cross members, the axles and what holds them ====
  twin(()=>{
   const ds=K(pick(22,14,8,5),.330,3.060);
   for(const [o,m] of [[[1,0],O],[[-1,0],I],[[0,1],U],[[0,-1],D]])face(ds.map(d=>[-1,1].map(t=>{const y=RAIL(d),h=.046,w=.032;return z(o[0]?[.300+o[0]*w,y+t*h,d]:[.300+t*w,y+o[1]*h,d]);})),...P,m);
   if(hi)for(const s of [-1,1])rod(ds.map(d=>[.300+s*.030,RAIL(d)+.044,d]),.0070,...P,5);
   for(const [d,m] of [[.330,F],[3.060,B]])face([-1,1].map(k=>[-1,1].map(t=>z([.300+t*.034,RAIL(d)+k*.048,d]))),...P,m);
   // hairpins fore and aft, a friction damper, a brake drum behind each front wheel
   if(hi)for(const y of [G.rF+.060,G.rF-.060])rod([[.560,y,A+.02],[.470,G.rF+y*.1+.02,.800],[.340,.440,1.080]],.0125,...bright,pick(9,6,4,4));
   if(hi){rod([[.560,G.rR+.03,Z-.02],[.420,.430,2.460],[.330,.420,2.200]],.0150,...bright,pick(9,6,4,4));drum([.350,.640,Z-.120],'y',[[.0005,-.240],[.036,-.240],[.036,-.020],[.046,-.020],[.046,.110],[.0005,.112]],...bright,pick(14,9,6,5));
    drum([.385,.560,.420],'x',[[.0005,-.020],[.055,-.020],[.055,.012],[.030,.022],[.0005,.022]],...GOLD,pick(18,11,7,5));rod([[.400,.560,.420],[.520,.360,.330]],.0110,...bright,pick(8,6,4,4));}
   if(hi)drum([.560,G.rF,A],'x',[[.040,-.050],[.150,-.045],[.158,-.020],[.150,0],[.040,.02]],...bright);
   // the front lamps stand on a bar
   limb([[.300,.590,.440,.016],[.380,.640,.432,.015],[.455,.700,.430,.014]],...bright,pick(9,6,4,4),pick(3,2,1,1));
   drum([.460,.760,.430],'z',[[.0005,.110],[.040,.100],[.078,.060],[.094,.010],[.096,-.030],[.100,-.040],[.092,-.050]],...bright,pick(26,15,5,5));drum([.460,.760,.430],'z',[[.092,-.046],[.060,-.060],[.0005,-.066]],[.84,.85,.86],kit.LENS,pick(26,15,5,5));
  });
  limb([[-.640,G.rF,A,.030],[-.520,G.rF-.005,A,.030],[-.400,G.rF+.060,A,.030],[0,G.rF+.075,A,.030],[.400,G.rF+.060,A,.030],[.520,G.rF-.005,A,.030],[.640,G.rF,A,.030]],...bright,pick(12,8,5,4),pick(4,3,2,1));
  form(0,[[A+.040,.640,.480,.560],[A+.052,.680,.470,.580],[A+.120,.680,.470,.580],[A+.132,.640,.480,.560]],...P,{e:6,seg:18});
  for(const d of [2.440,3.030])form(0,[[d-.03,.58,RAIL(d)-.040,RAIL(d)+.036],[d+.03,.58,RAIL(d)-.040,RAIL(d)+.036]],...P,{e:7});
  rod([[-.66,G.rR,Z],[.66,G.rR,Z]],.052,...bright,pick(14,9,5,4));
  drum([0,G.rR,Z],'z',[[.0005,-.200],[.060,-.200],[.080,-.130],[.130,-.075],[.140,.040],[.110,.090],[.0005,.105]],...bright,pick(22,14,8,6));
  rod([[0,.400,1.900],[0,G.rR,Z-.15]],.036,...bright,pick(12,8,5,4));

  // ==== the gold radiator with its spun tank, and the engine: block, finned covers, eight open stacks ====
  {const shell=(r,k)=>K(pick(24,15,7,5),0,1).map(t=>{const a=Math.PI*(1-t);return [Math.cos(a)*.215*k,.900+Math.sin(a)**.8*.150*k];}),ring=k=>[[-.200*k,.520+.03*(1-k)],...shell(0,k),[.200*k,.520+.03*(1-k)]];
   const rows=[[.86,.560],[.98,.552],[1,.566],[1,.664],[.97,.680]].map(([k,d])=>ring(k).map(([x,y])=>z([x,y,d])));face(rows,...GOLD,[0,.3,-.2],{ref:z([0,.78,.62])});
   const inner=ring(.86);for(const [d,m] of [[.564,F],[.676,B]])face([0,1].map(k=>inner.map(([x,y])=>z([x,k?y:.53,d]))),deep,grille,m);
   if(hi)for(let j=-5;j<6;j++){const x=j*.031;rod([[x,.548,.559],[x,.900+.125*Math.sqrt(Math.max(0,1-(x/.19)**2)),.559]],.0045,...GOLD,4);}
   drum([0,1.052,.612],'y',[[.040,-.02],[.040,.014],[.048,.018],[.048,.034],[.0005,.040]],...bright,pick(18,11,7,5));
   // the tank lies across, ahead of the radiator
   drum([0,.700,.450],'x',[[.0005,-.250],[.045,-.245],[.075,-.225],[.088,-.195],[.090,-.150],[.090,.150],[.088,.195],[.075,.225],[.045,.245],[.0005,.250]],...GOLD,pick(28,16,6,6));
   if(hi)twin(()=>{hoopAt(.130);rod([[.130,.620,.455],[.190,.560,.440]],.012,...bright,6);});
   function hoopAt(x){drum([x,.700,.450],'x',[[.0905,-.012],[.0935,-.010],[.0935,.010],[.0905,.012]],...bright,pick(28,16,6,6));}
   drum([0,.785,.450],'y',[[.026,-.01],[.030,.020],[.024,.026],[.0005,.028]],...bright,pick(14,9,6,5));}
  {const a=.800,b=1.400;
   form(0,[[a,.280,.400,.780],[a+.02,.320,.390,.800],[b-.02,.320,.390,.800],[b,.280,.400,.780]],...bright,{e:6,seg:18});
   form(0,[[a+.05,.260,.330,.440],[b-.05,.260,.330,.440]],...bright,{e:5});
   // bell housing and box
   limb([[0,.620,b-.02,.200],[0,.615,b+.04,.196],[0,.600,b+.130,.150],[0,.580,b+.180,.120],[0,.560,b+.500,.090]],...alloy,pick(24,14,7,6),pick(3,2,1,1));
   // pulleys and a belt at the front
   for(const [x,y,r] of [[0,.520,.080],[0,.700,.066],[.140,.740,.040]])drum([x,y,a],'z',[[.0005,-.074],[r*.4,-.072],[r*.5,-.060],[r*.88,-.060],[r,-.070],[r*.92,-.048],[r,-.026],[r*.6,-.02],[r*.5,.02]],...bright,pick(20,12,5,5));
   if(hi)for(const s of [-1,1])rod([[s*.070,.520,a-.047],[s*.058,.700,a-.047]],.0080,ink,hide,5);
   twin(()=>{
    // the head leans out; a finned cover lies along it
    const tip=(o,l,d)=>[.225+o*.80+l*.60,.800-o*.60+l*.80,d];
    const block=(o0,o1,l0,l1,d0,d1,c,m)=>{const q=[[o0,l0],[o0,l1-.012],[o0+.012,l1],[o1-.012,l1],[o1,l1-.012],[o1,l0]];face([d0,d1].map(d=>q.map(([o,l])=>z(tip(o,l,d)))),c,m,[.4,1,0]);for(const [d,n] of [[d0,F],[d1,B]])face([q.slice(0,3),q.slice(3).reverse()].map(r=>r.map(([o,l])=>z(tip(o,l,d)))),c,m,n);};
    block(-.090,.110,-.110,.040,a+.015,b-.015,...bright);block(-.070,.095,.040,.115,a+.030,b-.030,...bright);
    if(hi)for(let j=0;j<pick(8,6,5,0);j++){const o=-.052+j*.128/pick(7,5,4,1);rod([tip(o,.116,a+.060),tip(o,.116,b-.060)],.0075,...bright,5);}
    if(hi)for(const o of [-.062,.086])for(const d of [a+.045,b-.045])drum(tip(o,.112,d),'y',[[.010,-.005],[.010,.014],[.0005,.016]],...chrome,6);
    // four stacks a side, each a flared trumpet on a flange; a fuel line along their feet
    for(let j=0;j<4;j++){const d=a+.095+j*.137;
     drum([.085,.860,d],'y',[[.052,-.060],[.052,.010],[.036,.018],[.034,.150],[.037,.195],[.046,.222],[.053,.232],[.050,.236],[.040,.222],[.030,.190],[.030,.120],[.0005,.118]],...bright,pick(20,12,5,5));
     if(hi)rod([[.140,.885,d],[.170,.930,d+.02],[.150,.960,d+.06]],.0050,scarlet,hide,4);
     // ports: a stub from the head down into the collector
     limb([[.330,.690,d,.030],[.410,.670,d-.01,.032],[.470,.600,d-.05,.034],[.500,.500,d-.10,.036]],...alloy,pick(12,8,5,4),pick(4,3,2,1));}
    if(hi)rod([[.140,.880,a+.050],[.140,.880,b-.050]],.0120,...bright,pick(8,6,4,4));
    // plug leads: a loom along the head, a short tail to each plug between the ports
    if(hi){rod([tip(.128,-.010,a+.090),tip(.132,-.006,(a+b)/2),tip(.128,-.010,b-.030),[.300,.830,b+.010],[.120,.930,b-.010],[.040,.975,b-.02]],.0105,ink,hide,6);for(let j=0;j<4;j++){const d=a+.130+j*.137;rod([tip(.130,-.010,d),tip(.150,-.040,d+.006),tip(.118,-.070,d+.010)],.0070,scarlet,hide,5);}}
    // the pipe: down, round and back under the body, swelling; two short tails out of its end
    limb([[.476,.570,1.260,.036],[.482,.556,1.170,.050],[.500,.500,.960,.068],[.510,.430,.790,.074],[.525,.340,.760,.080],[.540,.285,.850,.086],[.550,.270,1.080,.092],[.555,.270,1.500,.084],[.560,.280,1.900,.066],[.565,.285,2.060,.058]],[.60,.61,.63],C(.36,.80,.30),pick(20,12,5,5),pick(5,4,2,1));
    if(hi)for(const d of [1.930])drum([.561,.281,d],'z',[[.066,-.014],[.078,-.010],[.078,.010],[.064,.014]],...bright,pick(18,11,7,5));
    for(const o of [0,.125])limb([[.565,.285,2.020+o*.3,.044],[.590,.280,2.110+o,.044],[.650,.276,2.180+o,.043],[.700,.274,2.200+o,.042]],...bright,pick(14,9,5,4),pick(4,3,2,1)),drum([.700,.274,2.200+o],'x',[[.042,-.004],[.036,.003],[.030,-.010],[.0005,-.030]],ink,satin,pick(14,9,5,4));
   });
   // a little distributor by the firewall
   drum([0,.960,b-.02],'y',[[.034,-.14],[.034,-.01],[.056,.000],[.056,.050],[.038,.066],[.0005,.070]],scarlet,gloss,pick(16,10,6,5));}

  // ==== the tub: skin, domed cowl, padded sill, floor ====
  {const path=t=>{const n=PLAN.length-1;return [0,1].map(k=>flow(PLAN.map((p,i)=>[i/n,p[k]]))(t));},ts=[...K(pick(34,21,11,8),0,1)];
   // (the skin bellies out a little halfway down and rolls under)
   const skin=(t,u)=>{const [x,d]=path(t),y=mix(SILL(d),FOOT(d),u),k=1+.014*Math.sin(Math.PI*u)-.05*unit((u-.86)/.14)**2;return z([x*k,y,d]);};
   twin(()=>{
    face(ts.map(t=>K(pick(8,6,4,2),0,1).map(u=>skin(t,u))),...P,[1,0,0],{ref:z([0,.7,2.12])});
    face(ts.filter(t=>path(t)[1]>POST-.03).map(t=>{const [x,d]=path(t);return [SILL(d)-.004,Math.max(.470,FOOT(d)+.05)].map(y=>z([x-.022,y,d]));}),cream,hide,I,{ref:z([.9,.7,2.12])});
    // a raised bead along the flank under the sill and round the back; the shut line of a door
    if(hi)rod(ts.filter(t=>path(t)[1]>1.70).map(t=>{const [x,d]=path(t);return [x+.004,SILL(d)-.085,d];}),.0065,...P,5);
    if(hi)for(const d of [1.900,2.330]){const x=flow(PLAN.slice(4,10).map(p=>[p[1],p[0]]))(d);rod(K(5,SILL(d)-.01,.480).map(y=>{const u=(SILL(d)-y)/(SILL(d)-FOOT(d));return [x*(1+.014*Math.sin(Math.PI*u))+.0005,y,d];}),.0035,shut,satin,4);}
    if(hi)drum([.560,.800,2.290],'x',[[.014,-.01],[.012,.020],[.0005,.022]],...chrome,8);
    // the pad: a white roll from the post back, that climbs over the seat
    const pad=[[.522,.925,POST+.02],[.545,.918,2.060],[.553,.920,2.260],[.550,.960,2.390],[.528,1.060,2.490],[.470,1.150,2.560],[.330,1.185,2.590],[.140,1.195,2.598],[0,1.196,2.600]];
    limb(pad.map(([x,y,d],i)=>[x-.012,y,d,.026+.010*unit((i-2)/2)]),...HIDE,pick(12,8,5,4),pick(4,3,2,1));
    // the back of the seat wraps round from the pad down to the tub, inside white and buttoned, outside white too
    const f=k=>flow(pad.slice(2).map((p,i)=>[i/6,p[k]])),q=[0,1,2].map(f);
    face(K(pick(16,10,5,4),0,1).map(t=>[1,.6,.2,0].map(h=>z([q[0](t)-.030,mix(.640,q[1](t),h),q[2](t)-.030]))),...HIDE,[-.5,0,-1]);
    face(K(pick(16,10,5,4),0,1).map(t=>[1,0].map(h=>z([q[0](t)-.006,mix(SILL(q[2](t))-.01,q[1](t),h),q[2](t)+.012]))),...HIDE,[.5,0,1]);
    if(close)for(let j=1;j<6;j++){const t=.25+j*.13;rod([.96,.6,.2].map(h=>[q[0](t)-.034,mix(.560,q[1](t),h),q[2](t)-.036]),.0040,[.50,.49,.45],hide,4);}
   });
   // the cowl: a low dome between firewall and windscreen, with a dash hung under its hind edge
   const dome=(t,d)=>{const x=Math.sin(t*Math.PI/2),w=flow(PLAN.slice(2,6).map(p=>[p[1],p[0]]))(Math.max(d,COWL+.012));return z([x*w,mix(SILL(d),1.075,Math.sqrt(Math.max(0,1-Math.abs(x)**2.6)))-.010*unit((COWL+.05-d)/.05)**2,d]);};
   const xs=K(pick(24,15,7,5),-1,1);
   face([COWL+.012,COWL+.030,COWL+.060,COWL+.120,POST].map(d=>xs.map(t=>dome(t,d))),...P,U);
   face([1,.92].map((k,i)=>xs.map(t=>{const p=dome(t,COWL+.012);return [p[0]*k,mix(.93,p[1],k),p[2]-(i?.012:0)];})),...P,F);
   face([1,0].map(k=>xs.map(t=>{const p=dome(t,COWL+.012);return [p[0]*.92,k?mix(.93,p[1],.92):.900,p[2]-.012];})),...P,F);
   if(hi)rod(xs.map(t=>{const p=dome(t,COWL+.016);return [p[0],p[1]+.001,p[2]-dz(0)];}),.0090,...P,pick(7,5,4,4));
   face([1,0].map(k=>xs.map(t=>{const p=dome(t,POST);return [p[0]*.97,k?p[1]-.004:.840,p[2]+(k?0:.020)];})),cream,hide,B);
   if(hi)for(const x of [-.300,-.200,-.100,.200])drum([x,.950,POST+.014],'z',[[.0005,.004],[.030,.005],[.033,.012],[.040,.012],[.040,-.01]],...bright,pick(16,10,6,5));
   if(hi)for(const x of [-.300,-.200,-.100,.200])drum([x,.950,POST+.0145],'z',[[.0005,.0055],[.029,.0055]],ink,gloss,pick(16,10,6,5));
   face([COWL+.01,COWL+.10,1.90,2.42,BACK-.03].map((d,i)=>[-1,0,1].map(s=>z([s*[.40,.47,.50,.50,.42][i],.470,d]))),[.05,.05,.055],plain,U);face([COWL+.01,COWL+.10,1.90,2.42].map((d,i)=>[-1,0,1].map(s=>z([s*[.40,.45,.48,.48][i],.440,d]))),ink,satin,D);
   face([0,1].map(k=>[-1,0,1].map(s=>z([s*.440,mix(.470,.900,k),COWL+.030]))),[.05,.05,.055],plain,B);}

  // ==== inside: a white bench in two halves, a wheel on a plated column, a gear lever ====
  for(const x of [-.235,.235]){const w=.450;form(x,[[2.130,w*.90,.480,.600],[2.155,w,.475,.630],[2.440,w,.475,.615],[2.500,w*.94,.480,.590]],...HIDE,{e:4.5,seg:18});
   form(x,[[2.430,w*.90,.600,.800],[2.455,w,.580,.980],[2.530,w*.96,.580,1.080],[2.570,w*.70,.620,1.060]],...HIDE,{e:4,seg:18});
   if(close)for(let k=1;k<5;k++){const q=x-w/2+k*w/5;rod([[q,.626,2.165],[q,.622,2.420],[q,.760,2.448],[q,.960,2.462]],.0045,[.50,.49,.45],hide,4);}}
  {const o=[-.235,.985,2.080],ax=[0,.60,.80],at=turned(z(o),ax),v=g.n,R=.150;
   spin(g,(r,_,a)=>at(R+.013*Math.cos(r*2*Math.PI),.013*Math.sin(r*2*Math.PI),a),range(pick(6,5,4,4),t=>[t,0]),pick(30,19,10,7),cream,gloss);
   if(hi)for(let k=0;k<3;k++){const a=k*2*Math.PI/3+Math.PI/2;g.tube([at(.018,-.014,a),at(R,0,a)],.009,.007,{sides:5,c:steel,m:METAL,up:[0,1,0]});}
   for(let i=v;i<g.n;i++){const k=i*17;g.v[k+13]=o[0];g.v[k+14]=o[1];g.v[k+15]=dz(o[2]);g.v[k+16]=3;}
   rod([[-.235,.978,2.072],[-.235,.560,1.720]],.016,...bright,pick(9,6,4,4));}
  if(hi){rod([[0,.470,2.040],[.010,.700,2.100],[0,.860,2.090]],.0100,...bright,pick(8,6,4,4));drum([0,.880,2.090],'y',[[.0005,-.03],[.024,-.016],[.030,0],[.024,.018],[.0005,.030]],scarlet,gloss,pick(12,8,6,5));}

  // ==== the windscreen: a flat pane in a plated frame on two posts ====
  {const lean=y=>POST-.010+(y-1.0)*.060,pt=(x,y)=>[x,y,lean(y)];
   twin(()=>{rod([pt(.505,.900),pt(.500,1.120),pt(.488,1.420)],hi?.0140:.016,...bright,pick(10,7,5,4));if(hi)drum(pt(.506,.960),'x',[[.0005,.034],[.026,.032],[.030,.020],[.030,-.02]],...bright,pick(14,9,6,5));
    if(hi)rod([pt(.495,1.230),[.420,1.080,1.700],[.400,1.030,1.680]],.0070,...bright,5);});
   for(const y of [1.085,1.420])rod([pt(-.490,y),pt(0,y),pt(.490,y)],hi?.0110:.013,...bright,pick(9,6,4,4));
   for(const [o,m] of [[-.0035,F],[.0035,B]])face(K(pick(5,4,2,1),1.085,1.416).map(y=>K(pick(9,8,4,2),-.488,.488).map(x=>{const p=pt(x,y);return z([p[0],p[1],p[2]+o]);})),glass,GLASS,m);
   if(hi){rod([pt(0,1.410),[0,1.385,POST+.045]],.006,...bright,5);form(0,[[POST+.040,.140,1.345,1.395],[POST+.058,.150,1.340,1.400]],...chrome,{e:4,seg:14});}}

  // ==== the bed: leaning walls with a rolled rim and pressed ribs, a tail board, what it carries ====
  {const [a,b]=BED,W=.500,wall=(d,y)=>[W-.030*unit((RIM-y)/.36),y],end=y=>b-.050*unit((RIM-y)/.36);
   twin(()=>{
    face(K(pick(6,4,3,2),0,1).map(t=>K(pick(5,4,2,1),RIM,.580).map(y=>z([...wall(0,y),mix(a,end(y),t)]))),...P,O);
    face(K(4,0,1).map(t=>[RIM-.01,.620].map(y=>z([wall(0,y)[0]-.024,y,mix(a+.02,end(y)-.024,t)]))),ink,satin,I);
    limb([[W-.006,RIM,a+.004,.0150],[W-.006,RIM,mix(a,b,.5),.0150],[W-.006,RIM,b-.040,.0150],[W-.020,RIM,b-.010,.0150],[W-.045,RIM,b-.004,.0150],[0,RIM,b-.002,.0150]],...P,pick(9,6,4,4),pick(3,2,1,1));
    if(hi)for(const t of [.10,.90])rod(K(4,RIM-.03,.590).map(y=>[wall(0,y)[0]+.002,y,mix(a,end(y),t)]),.0080,...P,5);
    if(hi)rod([.08,.92].map(t=>[wall(0,.755)[0]+.002,.755,mix(a,end(.755),t)]),.0070,...P,5);
    drum([.380,.655,end(.655)],'z',[[.036,-.04],[.044,.006],[.046,.022],[.040,.028]],...chrome,pick(18,11,7,5));drum([.380,.655,end(.655)],'z',[[.040,.024],[.026,.036],[.0005,.040]],scarlet,LIGHT,pick(18,11,7,5));
    // chain hooks at the corners
    if(hi)rod([[.478,.900,b-.004],[.480,.780,b+.004],[.468,.700,b-.018]],.0080,...bright,5);
   });
   face(K(pick(5,4,2,1),RIM,.580).map(y=>K(pick(6,4,2,2),-1,1).map(t=>z([t*wall(0,y)[0],y,end(y)]))),...P,B);
   face([RIM-.01,.620].map(y=>[-1,0,1].map(t=>z([t*.470,y,end(y)-.024]))),ink,satin,F);face([RIM-.01,.620].map(y=>[-1,0,1].map(t=>z([t*.470,y,a+.020]))),ink,satin,B);
   face([a+.01,b-.03].map(d=>[-1,0,1].map(t=>z([t*.480,.622,d]))),coal,plain,U);face([a,b-.05].map(d=>[-1,0,1].map(t=>z([t*.480,.582,d]))),ink,satin,D);
   if(hi)for(const s of [[-.330,.330]])rod([[s[0],.760,end(.760)+.002],[s[1],.760,end(.760)+.002]],.0080,...P,5);
   // a spun fuel tank on two saddles, a battery with its leads, a coil of hose
   drum([-.150,.735,2.850],'x',[[.0005,-.230],[.050,-.225],[.080,-.205],[.094,-.175],[.096,-.13],[.096,.13],[.094,.175],[.080,.205],[.050,.225],[.0005,.230]],...bright,pick(30,18,6,6));
   for(const x of [-.270,-.030]){drum([x,.735,2.850],'x',[[.0965,-.016],[.101,-.013],[.101,.013],[.0965,.016]],...GOLD,pick(30,18,6,6));if(hi)form(x,[[2.780,.040,.622,.680],[2.920,.040,.622,.680]],...alloy,{e:6,seg:10});}
   drum([-.150,.826,2.850],'y',[[.030,-.01],[.034,.020],[.028,.028],[.0005,.030]],...bright,pick(16,10,6,5));
   form(.260,[[2.740,.230,.624,.770],[2.750,.250,.622,.782],[2.950,.250,.622,.782],[2.960,.230,.624,.770]],coal,gloss,{e:9,seg:20});
   if(hi)form(.260,[[2.756,.236,.780,.800],[2.944,.236,.780,.800]],[.60,.02,.015],gloss,{e:9,seg:16});
   if(hi)for(const [x,c] of [[.180,scarlet],[.340,ink]]){drum([x,.800,2.800],'y',[[.014,-.01],[.013,.020],[.0005,.022]],...alloy,9);rod([[x,.815,2.800],[x+.02,.850,2.760],[x-.02,.800,2.700],[x-.04,.640,2.680]],.0090,c,hide,6);}
   if(hi)rod([[-.380,.735,2.850],[-.440,.700,2.840],[-.440,.640,2.740],[-.300,.632,2.680]],.0085,...bright,6);
   if(hi)for(const s of [-1,1])for(let j=0;j<4;j++)rod([[s*(.100+j*.09),.626,2.660],[s*(.100+j*.09),.626,3.010]],.0045,[.05,.05,.055],plain,4);}

  const mark=g.n;
  // ==== the cover of the bed lifts about its front edge: a crowned panel with a rolled rim, ribs and a strut's bracket under it ====
  {const a=2.640,b=3.055,W=.468,top=(x,d)=>.946+.018*(1-(x/W)**4)*(1-Math.abs((d-a)/(b-a)*2-1)**5),ds=K(pick(18,9,5,3),a,b),xs=K(pick(26,13,7,4),-1,1);
   face(ds.map(d=>xs.map(t=>z([t*W,top(t*W,d),d]))),...P,U);
   face(ds.map(d=>xs.map(t=>z([t*(W-.006),top(t*W,d)-.014,d]))),ink,plain,D);
   const edge=[[-W,.944,a],[-W,.944,(a+b)/2],[-W+.004,.944,b-.02],[-W+.024,.944,b],[0,.944,b+.002],[W-.024,.944,b],[W-.004,.944,b-.02],[W,.944,(a+b)/2],[W,.944,a]];
   rod(edge,.0085,...P,pick(8,6,4,4));rod([[-W,.944,a],[W,.944,a]],.0085,...P,pick(8,6,4,4));
   if(hi)for(const x of [-.300,0,.300])form(x,[[a+.03,.030,.920,.940],[b-.03,.030,.920,.940]],...alloy,{e:6,seg:8});
   if(hi)for(const d of [a+.12,b-.12])form(0,[[d-.014,.840,.922,.938],[d+.014,.840,.922,.938]],...alloy,{e:6,seg:8});
   if(hi)twin(()=>{for(let j=0;j<pick(5,4,3,0);j++)drum([.445,top(.445,2.70+j*.08)+.001,2.700+j*.080],'y',[[.009,-.003],[.008,.004],[.0005,.006]],...chrome,7);form(.300,[[a-.012,.060,.930,.952],[a+.040,.060,.940,.958]],...bright,{e:5,seg:10});});
   rod([[-.060,.950,b-.004],[-.050,.966,b+.012],[.050,.966,b+.012],[.060,.950,b-.004]],.0080,...bright,pick(8,6,4,4));
  }
  ctx.frame=[mark,g.n];
  if(hero)tag(ctx,.690,dz(3.066),1,'T-22',[.012,.012,.013],[.86,.86,.84],.190,.064);
 },
 };
}

export function openers02g(){
 return {
 // The bed's cover lifts about its front edge.
 tbucket({g,G,frame:[a,b]}){for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=PIN[0];g.v[o+15]=G.z0+PIN[1];g.v[o+16]=7.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES02G,wheels:WHEELS02G,features:features02g,openers:openers02g};
