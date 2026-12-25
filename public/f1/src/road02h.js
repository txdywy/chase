// Watson Roadster, a convention car of 2002: the front-engined track racer of about 1960. A long shell with a round mouth, a deep open cockpit behind
// a low dyed screen, one pipe along its left side, torsion arms outside, a plated bow round the tail. The engine cover lifts.
// From photographs of the casting; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {range,undress,facing} from './road21forms.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
// A smooth curve through [d, value] points.
const flow=l=>d=>{let i=0;while(i<l.length-2&&l[i+1][0]<d)i++;const s=j=>j<=0?(l[1][1]-l[0][1])/(l[1][0]-l[0][0]):j>=l.length-1?(l[j][1]-l[j-1][1])/(l[j][0]-l[j-1][0]):(l[j+1][1]-l[j-1][1])/(l[j+1][0]-l[j-1][0]);
 const [a,b]=[l[i],l[i+1]],h=b[0]-a[0],t=unit((d-a[0])/h);return (2*t**3-3*t*t+1)*a[1]+(t**3-2*t*t+t)*h*s(i)+(3*t*t-2*t**3)*b[1]+(t**3-t*t)*h*s(i+1);};


const along=(row,u)=>[0,1].map(k=>flow(row.map((p,i)=>[i/(row.length-1),p[k]]))(u));

const net=rows=>{const n=rows[0][1].length,f=range(n-1,t=>[0,1].map(k=>flow(rows.map(([d,p])=>[d,p[Math.round(t*(n-1))][k]]))));return d=>f.map(q=>q.map(h=>h(d)));};

// Distances run back from the mouth. Axles; the engine cover; the cockpit's opening [front, rear, half width]; the tail; the pin of the cover.
const A=.580,Z=A+2.440,HOOD=[.760,1.740],PIT=[2.000,2.940,.300],TAIL=3.980,PIN=[.780,1.735],UH=.500;
// Half a section: [distance, [x, y] from the crown over the shoulder and down to the middle of the belly].
const HULL=net([
 [0,[[0,.574],[.124,.576],[.240,.550],[.287,.408],[.238,.266],[.124,.242],[0,.241]]],
 [.050,[[0,.592],[.138,.598],[.264,.566],[.304,.411],[.260,.253],[.138,.222],[0,.221]]],
 [.200,[[0,.640],[.160,.662],[.318,.630],[.362,.430],[.314,.222],[.160,.192],[0,.190]]],
 [.450,[[0,.698],[.170,.724],[.345,.690],[.392,.450],[.342,.202],[.176,.174],[0,.172]]],
 [HOOD[0],[[0,.758],[.175,.760],[.340,.700],[.396,.465],[.350,.196],[.180,.168],[0,.166]]],
 [1.300,[[0,.812],[.185,.802],[.344,.728],[.404,.482],[.355,.194],[.182,.166],[0,.164]]],
 [HOOD[1],[[0,.846],[.192,.834],[.356,.752],[.414,.496],[.360,.194],[.184,.166],[0,.164]]],
 [2.100,[[0,.886],[.200,.872],[.370,.776],[.422,.505],[.364,.194],[.186,.166],[0,.164]]],
 [2.900,[[0,.912],[.198,.894],[.364,.782],[.414,.508],[.358,.200],[.184,.168],[0,.166]]],
 [3.200,[[0,.892],[.180,.870],[.332,.752],[.392,.506],[.340,.226],[.172,.184],[0,.180]]],
 [3.600,[[0,.782],[.146,.760],[.262,.664],[.314,.486],[.270,.286],[.138,.244],[0,.240]]],
 [3.850,[[0,.646],[.098,.632],[.166,.574],[.200,.464],[.170,.360],[.094,.330],[0,.326]]],
 [TAIL,[[0,.530],[.036,.526],[.058,.502],[.066,.462],[.058,.420],[.036,.384],[0,.380]]]]);
const hull=(d,u)=>{const n=HULL(d),k=Math.min(5,Math.floor(u*6)),t=u*6-k,q=i=>n[Math.max(0,Math.min(6,i))],w=[-.5*t+t*t-.5*t**3,1-2.5*t*t+1.5*t**3,.5*t+2*t*t-1.5*t**3,-.5*t*t+.5*t**3];
 const p=j=>j<0?[-n[1][0],n[1][1]]:j>6?[-n[5][0],n[5][1]]:q(j);return [0,1].map(c=>w.reduce((s,v,i)=>s+v*p(k-1+i)[c],0));};
// The half width of the cockpit at a distance, and where that is on the shell.
const pit=d=>{const [a,b,w]=PIT,f=a+.460,r=b-.090;return d<=a||d>=b?0:d<f?w*Math.sqrt(Math.max(0,1-((f-d)/.460)**2)):d>r?w*Math.sqrt(Math.max(0,1-((d-r)/.090)**2))**.6:w;};
const rimU=(d,w=pit(d))=>{if(w<1e-4)return 0;let a=0,b=.42;for(let k=0;k<20;k++){const m=(a+b)/2;hull(d,m)[0]<w?a=m:b=m;}return a;};

export const SHAPES02H={
 watson:{
  // (the skin of the shared body is dropped again in features02h: every panel of this one is its own)
  front:A,length:4.110,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.62,
  shoulder:[.030,.025],sill:.300,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.05,.2,0,1],[.05,.2,0,1]],
  body:[[0,.420,.410,.260],[.60,.430,.420,.340],[2.00,.430,.420,.380],[4.110,.430,.420,.340]],
  nose:[[.34,.01],[.38,0],[.44,.004]],tail:[[.32,.01],[.38,0],[.44,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[2.060,.70],top:[2.080,.74,.95],bow:0,bare:true},a:1.980,b:2.240,c:2.800,d:2.960,base:.320,roof:.290,door:2.700,quarter:2.85,frit:.5},
  seat:2.600,trimming:['#1a1b1e','#2c2e33'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,.300),floor:()=>.300,
 },
};
export const WHEELS02H={
 // cast discs with a ring of oval holes, dyed gold, round a plated hub
 watson:{count:6,holes:[.112,.030,1.2],width:.012,lip:.020,twist:0,dish:.034,polished:true,hub:true,tone:'#a87c34',caliper:'#1c1d20',cap:'#c8ccd0'},
};

export function features02h(kit){
 const {C,GLASS,LIGHT,CHROME,METAL,glass,steel,enamel,grille,tint,grid}=kit;
 const {shop,spin,turned}=clubTools(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.64,.03,.12),plain=C(.62,.02,.05),plated=C(.13,.92,.50),cast=C(.32,.85,.30);
 const deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026],scarlet=[.62,.014,.012],bright=[[.78,.78,.79],plated],alloy=[[.52,.53,.55],cast],chrome=[steel,CHROME],HIDE=[[.028,.029,.033],hide],teal=[.02,.30,.31];
 return {
 watson(ctx){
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


  const at=(d,u,l=0)=>{const p=hull(d,u),q=hull(d,Math.min(1,u+.01)),r=hull(d,Math.max(0,u-.01)),n=[r[1]-q[1],q[0]-r[0]],k=Math.hypot(...n)||1;return z([p[0]+n[0]/k*l,p[1]+n[1]/k*l,d]);},off=(d,u,l=0)=>raw(at(d,u,l));
  const REF={ref:z([0,.45,2])};

  // ==== the shell: a net with the cover and the cockpit left out of it ====
  {const row=(d,a)=>us.map(u=>at(d,a>=UH?a+(1-a)*u:u>UH?u:a+(UH-a)*u/UH)),out=(ds,a)=>face(ds.map(d=>row(d,a(d))),...P,O,REF);
   twin(()=>{
    out([0,.012,.030,...K(pick(12,8,5,3),.050,HOOD[0])],()=>0);
    out(K(pick(12,7,4,2),...HOOD),()=>UH);
    out([...K(pick(5,3,2,1),HOOD[1],PIT[0]),...K(pick(12,8,5,3),0,1).slice(1).map(t=>PIT[0]+.460*(1-Math.cos(t*Math.PI/2))),...K(pick(6,4,2,1),PIT[0]+.460,PIT[1]-.090).slice(1),...K(pick(7,5,3,2),0,1).slice(1).map(t=>PIT[1]-.090+.090*Math.sin(t*Math.PI/2)),...K(pick(14,9,6,4),PIT[1],TAIL).slice(1)],d=>rimU(d));
    face([[1,0],[.55,.010],[.04,.014]].map(([k,l])=>us.map(u=>{const p=hull(TAIL,u);return z([p[0]*k,mix(.465,p[1],k),TAIL+l]);})),...P,B);
    // the lip of the mouth turns in to a mesh; a splitter bar across it
    face([[0,.995],[-.006,.975],[-.004,.945],[.016,.915],[.090,.86]].map(([d,k])=>us.map(u=>{const p=hull(0,u);return z([p[0]*k,.408+(p[1]-.408)*k,d]);})),...bright,I);
    // the lip under the cover, dark
    if(hi)face(K(pick(8,5,3,2),...HOOD).map(d=>[UH,UH-.022].map((u,i)=>at(d,u,-.006-.020*i))),ink,satin,U);
    if(hi)rod(K(pick(10,6,4,2),HOOD[0]+.01,HOOD[1]-.01).map(d=>off(d,UH+.002,.0003)),.0034,shut,satin,4);
    for(const d of HOOD)if(hi)rod(K(pick(12,8,5,3),0,UH).map(u=>off(d,u,.0002)),.0034,shut,satin,4);
    // rivets along the seam between shell and belly pan, small straps over the cover
    if(close)for(let j=0;j<pick(26,12,0,0);j++){const d=.62+j*(2.9/pick(25,11,1,1));const p=off(d,.690,.001);drum(p,'x',[[.0060,-.004],[.0045,.003],[.0005,.004]],...alloy,5);}
    if(hi)rod(K(pick(24,14,8,4),.10,3.80).map(d=>off(d,.655,.0004)),.0028,shut,satin,4);
   });
   {const m=[0,1].flatMap(k=>us.map(u=>{const p=hull(0,k?1-u:u);return [p[0]*.87*(k?-1:1),.408+(p[1]-.408)*.87];}));const half=us.map(u=>{const p=hull(0,u);return [p[0]*.87,.408+(p[1]-.408)*.87];});face([-1,0,1].map(s=>half.map(([x,y])=>z([x*s,y,.085]))),deep,grille,F);
    if(hi)for(let j=-4;j<5;j++){const h=.128-Math.abs(j)*.012;rod([[j*.040,.408-h,.078],[j*.040,.408+h,.078]],.0045,...alloy,5);}rod([[-.196,.408,.060],[.196,.408,.060]],.0090,...bright,pick(9,6,4,4));}
   // the bulkheads fore and aft of the engine
   for(const [d,n] of [[HOOD[0]+.004,B],[HOOD[1]+.004,F]])face([-1,-.5,0,.5,1].map(s=>[0,.5,1].map(v=>{const q=hull(d,Math.abs(s)*UH);return z([Math.sign(s)*q[0]*.99,mix(q[1]-.022,.260,v),d]);})),ink,satin,n);
   face([HOOD[0],HOOD[1]].map(d=>[-.34,0,.34].map(x=>z([x,.250,d]))),ink,satin,U);twin(()=>face([HOOD[0],1.25,HOOD[1]].map(d=>[UH,.62,.76].map(u=>at(d,u,-.014))),ink,satin,I));}

  // ==== the engine: four cylinders under two long cam boxes, four slanted throats on the right, plugs down the middle ====
  {const a=.900,b=1.560;
   form(0,[[a,.220,.270,.560],[a+.02,.250,.260,.570],[b-.02,.250,.260,.570],[b,.220,.270,.560]],...alloy,{e:6,seg:18});
   if(hi)for(let j=0;j<pick(6,5,3,0);j++)form(0,[[a+.05+j*.110,.266,.300,.540],[a+.066+j*.110,.266,.300,.540]],...alloy,{e:6,seg:12,sub:1});
   form(0,[[a+.02,.270,.560,.640],[a+.03,.290,.555,.650],[b-.03,.290,.555,.650],[b-.02,.270,.560,.640]],...bright,{e:6,seg:18});
   twin(()=>{const x=.088;form(x,[[a-.010,.090,.640,.706],[a+.006,.112,.634,.722],[b-.006,.112,.634,.722],[b+.010,.090,.640,.706]],...bright,{e:4.5,seg:16});
    if(hi)for(let j=0;j<pick(6,5,4,0);j++)for(const o of [-.050,.050])drum([x+o,.672,a+.050+j*.112],'y',[[.0090,-.004],[.0090,.016],[.0005,.018]],...chrome,6);
    if(hi)for(const s of [-.022,.022])rod([[x+s,.7225,a+.04],[x+s,.7225,b-.04]],.0050,...alloy,5);
    drum([x,.676,a-.006],'z',[[.0005,-.030],[.030,-.028],[.040,-.012],[.042,.01]],...bright,pick(16,10,6,5));});
   form(0,[[a-.030,.240,.420,.660],[a-.012,.270,.400,.690],[a+.012,.270,.400,.690]],...alloy,{e:4,seg:18});
   for(let j=0;j<4;j++){const d=a+.085+j*.162;
    if(hi)rod([[0,.650,d],[0,.722,d]],.0110,ink,gloss,7);if(hi)rod([[0,.722,d],[.010,.742,d+.030],[.008,.735,b],[.02,.640,b+.050]],.0062,scarlet,hide,5);
    // throats on the right, ports on the left that run out through the side of the shell
    limb([[.130,.606,d,.032],[.200,.632,d,.032],[.258,.668,d,.034],[.280,.690,d,.042]],...bright,pick(14,9,5,4),pick(4,3,2,1));if(hi)rod([[.215,.660,d],[.240,.700,d],[.160,.735,d]],.0048,...alloy,4);
    limb([[-.130,.600,d,.030],[-.230,.606,d,.031],[-.330,.604,d+.010,.031],[-.408,.596,d+.030,.031],[-.446,.580,d+.075,.031],[-.456,.566,d+.130,.030]],...bright,pick(14,9,5,4),pick(4,3,2,1));
    if(hi)drum([-.384,.600,d+.022],'x',[[.032,-.012],[.050,-.010],[.050,.006],[.034,.010]],ink,satin,pick(14,9,6,5));}
   if(hi)rod([[.215,.700,a+.04],[.215,.700,b]],.0100,...bright,6);
   drum([.150,.400,a-.02],'z',[[.0005,-.10],[.044,-.098],[.050,-.085],[.050,.04],[.0005,.05]],...alloy,pick(16,10,6,5));
   if(hi)limb([[0,.560,a-.03,.032],[0,.580,a-.075,.032],[0,.500,a-.110,.032]],ink,hide,pick(12,8,5,4),3);
   form(.0,[[1.600,.300,.300,.560],[1.720,.300,.300,.560]],ink,satin,{e:5});}

  // ==== the long pipe on the left: a collector that climbs past the cockpit and ends open beyond the hoop ====
  limb([[-.456,.566,.960,.002],[-.456,.566,.966,.022],[-.456,.566,.985,.031],[-.458,.562,1.100,.040],[-.460,.560,1.300,.046],[-.462,.562,1.640,.046],[-.466,.590,1.800,.042],[-.474,.700,2.120,.038],[-.468,.812,2.480,.038],[-.450,.856,2.760,.038],[-.440,.868,3.100,.038],[-.436,.872,3.560,.038]],...bright,pick(18,11,6,5),pick(5,4,2,1));
  drum([-.436,.872,3.560],'z',[[.038,-.01],[.040,.002],[.034,.004],[.032,-.030],[.0005,-.05]],ink,satin,pick(18,11,6,5));
  if(hi)for(const [x,y,d,q] of [[-.468,.812,2.480,.36],[-.440,.868,3.100,.30]]){drum([x,y,d],'z',[[.0385,-.016],[.0430,-.012],[.0430,.012],[.0385,.016]],...chrome,pick(18,11,7,5));rod([[x+.02,y-.03,d],[x+.075,y-.10,d],[-q,y-.16,d]],.0085,...bright,5);}

  // ==== running gear: tube axles, torsion arms down the right side and shorter ones on the left, friction dampers, the oil tank ====
  for(const [d,r] of [[A,G.rF],[Z,G.rR]])limb([[-.640,r,d,.026],[-.300,r+(d>1?0:-.055),d,.028],[0,r+(d>1?0:-.065),d,d>1?.034:.028],[.300,r+(d>1?0:-.055),d,.028],[.640,r,d,.026]],...bright,pick(14,9,5,4),pick(4,3,2,1));
  drum([0,G.rR,Z],'z',[[.0005,-.16],[.050,-.15],[.100,-.080],[.112,0],[.100,.080],[.050,.10],[.0005,.11]],...alloy,pick(18,11,7,5));
  twin((s)=>{
   for(const [d,r,m,y] of [[A,G.rF,1,.300],[Z,G.rR,-1,.330]]){const e=d+m*1.080;
    // the arm from the axle to its cross tube, the tube's boss with a lever, a damper of two discs
    limb([[.520,r-.040,d,.0145],[.500,mix(r,y+.05,.5)-.01,d+m*.54,.0150],[.470,y+.050,e,.0145]],...bright,pick(9,6,4,4),pick(3,2,1,1));
    drum([.400,y+.050,e],'x',[[.0005,.110],[.022,.108],[.030,.095],[.030,.04],[.040,.035],[.040,0]],...bright,pick(14,9,6,5));
    if(hi)rod([[.460,y+.050,e],[.468,y+.180,e+m*.01]],.0125,...bright,6);if(hi)drum([.455,y+.180,e+m*.01],'x',[[.0005,.026],[.017,.025],[.017,-.06]],...chrome,8);
    if(hi)rod([[.520,r+.035,d],[.470,r+.120,d+m*.180],[.400,r+.130,d+m*.300]],.0110,...bright,6);
    if(hi)drum([.420,r+.130,d+m*.300],'x',[[.0005,.040],[.050,.038],[.054,.030],[.054,.010],[.0005,.008]],...alloy,pick(16,10,6,5));
    drum([.540,r,d],'x',[[.026,-.05],[.060,-.045],[.150,-.030],[.158,-.010],[.158,.020],[.040,.03]],coal,satin,pick(24,14,7,5));}
   if(hi)rod([[.500,G.rF-.020,A-.080],[.300,G.rF-.050,A-.090],[0,G.rF-.055,A-.090]],.0110,...bright,6);
  });
  // (the drag link goes down the left)
  if(hi)rod([[-.500,G.rF+.010,A-.070],[-.480,.460,1.200],[-.440,.500,1.960]],.0100,...bright,6);
  limb([[-.500,.330,.985,.012],[-.505,.330,1.010,.070],[-.510,.330,1.080,.104],[-.512,.330,1.280,.110],[-.512,.330,1.560,.110],[-.508,.330,1.720,.092],[-.500,.330,1.800,.056],[-.494,.330,1.830,.010]].map(([x,y,d,r])=>[x+.012,y,d,r*.92]),...P,pick(22,13,6,5),pick(4,3,2,1));
  if(hi)for(const d of [1.180,1.640])rod([[-.440,.330,d],[-.360,.340,d]],.0160,...bright,6);
  if(hi)drum([-.500,.425,1.420],'y',[[.026,-.01],[.028,.020],[.022,.026],[.0005,.028]],...bright,pick(14,9,6,5));

  // ==== the cockpit: a padded rim, a dark tub, one deep seat, a big wheel, a dash of dials ====
  {const D0=PIT[0]+.460,D1=PIT[1]-.090,edge=[...K(pick(16,10,6,4),0,1).map(t=>PIT[0]+.460*(1-Math.cos(t*Math.PI/2))),...K(3,D0,D1).slice(1),...K(pick(8,5,3,2),0,1).slice(1).map(t=>D1+.090*Math.sin(t*Math.PI/2))].map(d=>[d,rimU(d)]);
   twin(()=>{
    if(hi)rod(edge.map(([d,u])=>off(d,u,.002)),.0130,...HIDE,pick(9,6,4,4));
    face(edge.map(([d,u])=>[0,1].map(k=>{const p=at(d,u);return k?[p[0]*.96,.270,p[2]]:[p[0]-.004,p[1]-.006,p[2]];})),coal,plain,I,{ref:z([.9,.5,2.45])});
    // the screen: a dyed band that starts low beside the shoulder and sweeps round the front
    const sc=edge.filter(([d])=>d<2.640),h=d=>.150*Math.sqrt(unit((2.660-d)/.62));
    face(sc.map(([d,u])=>K(pick(5,4,3,1),0,1).map(k=>{const p=at(d,u,.004),q=h(d)*k;return [p[0]*(1-.10*k*unit((2.5-d)/.5))+.012*k,p[1]+q,p[2]+q*.62];})),teal,[GLASS[0],GLASS[1],.9,GLASS[3]],[.7,.5,-.7],{ref:z([0,.5,2.6])});
    if(hi)rod(sc.map(([d,u])=>{const p=at(d,u,.004),q=h(d);return raw([p[0]*(1-.10*unit((2.5-d)/.5))+.012,p[1]+q,p[2]+q*.62]);}),.0055,[.02,.10,.11],gloss,5);
    if(close)for(let j=0;j<5;j++){const d=PIT[0]+.012+j*j*.030,p=off(d,rimU(d),.010);drum(p,'y',[[.0075,-.006],[.006,.004],[.0005,.006]],...chrome,6);}
   });
   face([PIT[0],PIT[1]].map(d=>[-1,0,1].map(s=>z([s*.300,.275,d]))),ink,plain,U);
   // the dash hangs across under the scuttle
   face([0,1].map(k=>K(6,-1,1).map(s=>{const p=hull(2.170,Math.abs(s)*rimU(2.170));return z([Math.sign(s)*p[0],k?.560:p[1]-.016,2.176-.02*k]);})),...alloy,B);
   if(hi)for(const [x,r] of [[-.110,.026],[0,.044],[.110,.026]])for(const [c,m,e] of [[...bright,0],[ink,gloss,1]])drum([x,.780-(Math.abs(x)>.05?.01:0),2.178],'z',e?[[.0005,.007],[r*.86,.007]]:[[r*.88,.006],[r,.010],[r*1.05,.006],[r*1.05,-.01]],c,m,pick(16,10,7,5));
   form(0,[[2.420,.400,.300,.400],[2.450,.430,.290,.430],[2.700,.430,.290,.410],[2.760,.400,.300,.390]],...HIDE,{e:4.5,seg:18});
   form(0,[[2.690,.360,.390,.600],[2.720,.400,.380,.790],[2.800,.410,.380,.905],[2.850,.360,.420,.900]],...HIDE,{e:3.6,seg:20});
   twin(()=>form(.205,[[2.460,.050,.380,.500],[2.500,.064,.370,.560],[2.740,.064,.370,.640],[2.790,.050,.400,.660]],...HIDE,{e:3,seg:12}));
   if(close)for(let k=-2;k<3;k++)rod([[k*.066,.428,2.480],[k*.066,.412,2.660],[k*.066,.600,2.694],[k*.066,.780,2.722]],.0045,[.09,.09,.10],hide,4);
   // two belts
   if(hi)twin(()=>face([[.880,2.716],[.700,2.700],[.480,2.682],[.436,2.620]].map(([y,d],i)=>[.040+i*.012,.080+i*.012].map(x=>z([x,y+(i>2?.012:0),d-.006]))),[.42,.40,.34],hide,[0,.3,-1]));
   if(hi)form(0,[[2.590,.070,.424,.444],[2.640,.070,.424,.444]],...chrome,{e:4,seg:10});}
  {const o=[0,.800,2.400],ax=[0,.34,.940],w=turned(z(o),ax),v=g.n,R=.175;
   spin(g,(r,_,a)=>w(R+.0125*Math.cos(r*2*Math.PI),.0125*Math.sin(r*2*Math.PI),a),range(pick(6,5,4,4),t=>[t,0]),pick(34,21,10,7),ink,gloss);
   if(hi)for(let k=0;k<4;k++){const a=k*Math.PI/2+Math.PI/4;g.tube([w(.024,-.012,a),w(R,0,a)],.008,.008,{sides:5,c:steel,m:METAL,up:[0,1,0]});}
   if(hi)spin(g,(r,_,a)=>w([.0005,.026,.034,.030][Math.round(r*3)],[.012,.010,-.002,-.016][Math.round(r*3)],a),range(3,t=>[t,0]),pick(14,9,6,5),steel,METAL);
   for(let i=v;i<g.n;i++){const k=i*17;g.v[k+13]=0;g.v[k+14]=o[1];g.v[k+15]=dz(o[2]);g.v[k+16]=3;}
   rod([[0,.796,2.390],[0,.690,2.100]],.014,...bright,pick(8,6,4,4));}

  // ==== behind the driver: the hoop with its braces, a filler, a bow round the tail, straps over the tank ====
  limb([[-.176,.850,3.080,.017],[-.180,.960,3.066,.017],[-.150,1.070,3.052,.017],[-.080,1.120,3.046,.017],[0,1.130,3.044,.017],[.080,1.120,3.046,.017],[.150,1.070,3.052,.017],[.180,.960,3.066,.017],[.176,.850,3.080,.017]],...bright,pick(12,8,5,4),pick(4,3,2,1));
  if(hi)twin(()=>{rod([[.110,1.105,3.050],[.110,.960,3.200],[.105,.850,3.310]],.0110,...bright,6);drum([.177,.876,3.080],'y',[[.0170,.016],[.032,.012],[.034,-.03]],...chrome,pick(14,9,6,5));});
  drum([0,.832,3.420],'y',[[.052,-.03],[.052,.020],[.060,.024],[.060,.038],[.040,.046],[.0005,.048]],...bright,pick(22,13,7,5));if(hi)rod([[-.075,.884,3.420],[.075,.884,3.420]],.0100,...bright,6);
  limb([[-.392,.440,3.300,.0150],[-.372,.440,3.560,.0150],[-.330,.446,3.860,.0150],[-.270,.452,4.030,.0150],[-.170,.456,4.088,.0150],[0,.458,4.095,.0150],[.170,.456,4.088,.0150],[.270,.452,4.030,.0150],[.330,.446,3.860,.0150],[.372,.440,3.560,.0150],[.392,.440,3.300,.0150]],...bright,pick(12,8,5,4),pick(4,3,2,1));
  rod([[-.050,.462,TAIL-.03],[-.050,.460,4.092]],.0110,...bright,pick(7,5,4,4));rod([[.050,.462,TAIL-.03],[.050,.460,4.092]],.0110,...bright,pick(7,5,4,4));
  if(hi)twin(()=>rod(K(pick(16,10,6,4),0,.62).map(u=>off(3.560,u,.001)),.0040,shut,satin,4));
  // a red lamp low in the tail, for running behind the pace car
  drum([0,.560,TAIL-.045],'z',[[.030,-.03],[.034,.020],[.030,.030]],...chrome,pick(16,10,6,5));drum([0,.560,TAIL-.045],'z',[[.030,.026],[.018,.038],[.0005,.042]],scarlet,LIGHT,pick(16,10,6,5));

  const mark=g.n;
  // ==== the engine cover lifts about its hind edge ====
  {const [a,b]=[HOOD[0]+.006,HOOD[1]-.006],ds=K(pick(16,10,6,3),a,b),vs=K(pick(12,8,5,3),0,UH-.004);
   twin(()=>{face(ds.map(d=>vs.map(u=>at(d,u))),...P,U,REF);face(ds.map(d=>vs.map(u=>at(d,u,-.014))),coal,plain,D);
    if(hi)rod(ds.map(d=>off(d,UH-.006,-.004)),.0065,...P,pick(7,5,4,4));for(const d of [a,b])if(hi)rod(vs.map(u=>off(d,u,-.004)),.0065,...P,pick(7,5,4,4));
    // turn-buttons along its foot, a rib inside
    if(hi)for(let j=0;j<4;j++){const p=off(a+.10+j*.262,UH-.035,.001);drum(p,'x',[[.017,-.006],[.016,.004],[.0005,.006]],...chrome,pick(12,8,6,5));if(close)rod([[p[0]+.006,p[1]-.010,p[2]],[p[0]+.007,p[1]+.010,p[2]]],.0030,ink,satin,4);}
    if(hi)for(const d of [a+.05,(a+b)/2,b-.05])rod(vs.map(u=>off(d,u,-.020)),.0085,...alloy,5);});
   if(hi)for(const x of [-.120,.120]){const y=hull(b,.08)[1];form(x,[[b-.050,.050,y-.004,y+.008],[b-.002,.050,y-.004,y+.008]],...chrome,{e:5,seg:8});}
   if(hi)rod([[-.040,hull(a,0)[1]+.004,a+.050],[-.040,hull(a,0)[1]+.022,a+.050],[.040,hull(a,0)[1]+.022,a+.050],[.040,hull(a,0)[1]+.004,a+.050]],.0055,...chrome,6);
  }
  ctx.frame=[mark,g.n];
 },
 };
}

export function openers02h(){
 return {
 // The cover of the engine tips up about its hind edge.
 watson({g,G,frame:[a,b]}){for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=PIN[0];g.v[o+15]=G.z0+PIN[1];g.v[o+16]=7.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES02H,wheels:WHEELS02H,features:features02h,openers:openers02h};
