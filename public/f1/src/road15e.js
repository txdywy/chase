// The shuttle van of the 2015 Red Line Club series: a van's cab under a tall box with a brow over the screen, a blown
// eight through its bonnet, four short pipes a side, flames and a door in its tail. From photographs of the casting; no
// scans, third-party meshes or badges, and the name on its flanks is invented.
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=3';
import {range,undress,facing,rounded} from './road21forms.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;

// Distances run back from the nose. Axles; the tail; the box's front edge; the sill; the hinge of the tail door [height, distance].
const AXLE=.660,REAR=4.160,END=5.720,BOX=2.300,SILL=.460,BELT=1.260,HEAD=1.800,PIN=[2.165,5.700];
const along=(l,d)=>{if(d<=l[0][0])return l[0][1];for(let i=1;i<l.length;i++)if(d<=l[i][0]){const t=(d-l[i-1][0])/(l[i][0]-l[i-1][0]);return mix(l[i-1][1],l[i][1],t);}return l.at(-1)[1];};
const HALF=[[.060,.690],[.120,.735],[.300,.785],[1.000,.840],[1.400,.895],[2.300,.985],[2.800,1.000],[END,1.000]];
const RAIL=[[1.120,2.045],[1.150,2.130],[1.220,2.220],[1.340,2.320],[1.500,2.405],[1.720,2.470],[2.000,2.510],[2.300,2.530],[END,2.600]];
const HOOD=[[.100,.985],[.130,1.030],[.200,1.075],[.350,1.125],[.600,1.190],[1.040,1.300]];
const BAYS=[[2.300,2.920],[2.920,3.600],[3.600,4.280],[4.280,4.960],[4.960,END]];

export const SHAPES15E={
 haulflame:{
  // (the skin of the shared body is dropped again in features15e: every panel of this one is its own)
  front:AXLE,length:END,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.24,
  shoulder:[.050,.045],sill:SILL,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.05,.2,0,1],[.05,.2,0,1]],
  body:[[0,1.200,1.190,.800],[1.40,1.300,1.290,.840],[2.80,1.300,1.290,.840],[END,1.300,1.290,.840]],
  nose:[[.60,.01],[.80,0],[1.20,.004]],tail:[[.52,.01],[.75,0],[1.20,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[1.000,.74],top:[1.380,.72,1.780],bow:0,bare:true},a:1.000,b:1.390,c:2.200,d:2.300,base:.800,roof:.780,door:1.50,quarter:2.20,frit:.8},
  seat:1.90,trimming:['#25272b','#1b1d20'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,SILL),floor:()=>SILL,
 },
};
export const WHEELS15E={
 // ten slim plated spokes, an orange line on the sidewall
 haulflame:{count:10,width:.0190,lip:.034,twist:0,dish:.050,hub:true,polished:true,taper:[1.05,.90,.95,1.50],caliper:'#1c1d20',cap:'#d9dcdf'},
};

export function features15e(kit){
 const {C,GLASS,LIGHT,LENS,METAL,glass,enamel,tint,grid}=kit;
 const {shop,letters,spin,turned}=clubTools(kit),{hoop}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.55,.03,.05),plated=C(.13,.92,.50),brushed=C(.30,.80,.35),deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026];
 const amber=[.95,.30,.02],clear=[.82,.84,.86],scarlet=[.62,.014,.012],bright=[[.78,.78,.79],plated],flame=[.72,.15,.03],grey=[.42,.43,.45];
 return {
 haulflame(ctx){
  const {g,G,hero,close,hi,far,paint,PAINT,dz,twin}=ctx,{rod,box,drum}=shop(ctx),P=[paint,PAINT],face=facing(g,grid);
  undress(g);
  const F=[0,0,-1],O=[1,0,0],I=[-1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0],z=p=>[p[0],p[1],dz(p[2])],pick=(a,b,c,d)=>hero?a:close?b:hi?c:d;
  const form=(x,rows,c,m,{e=4,seg=16,sub=hero?2:1}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?10:5,sub,c,m});
  const crate=([x0,x1,y0,y1,d0,d1],c,m,r=.014)=>{const cx=(x0+x1)/2,w=x1-x0;if(!hi)return g.box(cx,(y0+y1)/2,dz((d0+d1)/2),w,y1-y0,d1-d0,c,m);form(cx,[[d0,w-r*2,y0+r,y1-r],[d0+r,w,y0,y1],[d1-r,w,y0,y1],[d1,w-r*2,y0+r,y1-r]],c,m,{e:12,seg:16,sub:1});};
  const K=(n,a,b)=>range(n,t=>mix(a,b,t)),half=d=>along(HALF,d),rail=d=>along(RAIL,d),brow=d=>rail(d)-.120;
  const seam=(at,pts,n,w=.0055)=>face([-w,w].map(o=>pts.flatMap((p,i,a)=>i===a.length-1?[p]:K(4,0,1).slice(0,-1).map(t=>[mix(p[0],a[i+1][0],t),mix(p[1],a[i+1][1],t)])).map((p,i,l)=>{const a=l[Math.max(0,i-1)],b=l[Math.min(l.length-1,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return at(p[0]-(b[1]-a[1])/s*o,p[1]+(b[0]-a[0])/s*o,.0035);})),deep,satin,n);
  // A panel [u0, u1, v0, v1] with a rounded opening; its outline can be drawn again larger or smaller at any depth.
  const R=pick(6,4,2,1);
  const window=(at,[u0,u1,v0,v1],hole,r,ku=1)=>{
   const inner=rounded([hole[0]*ku,hole[1]*ku,hole[2],hole[3]],r,R).map(([u,v])=>[u/ku,v]),outer=inner.map(([u,v],i)=>{const q=Math.floor(i/(R+1)),t=i%(R+1)/R,U=q===0||q===3?u1:u0,V=q<2?v1:v0,a=q%2?[u,V]:[U,v],b=q%2?[U,v]:[u,V];return t<.5?[mix(a[0],U,t*2),mix(a[1],V,t*2)]:[mix(U,b[0],t*2-1),mix(V,b[1],t*2-1)];});
   const loop=l=>[...l,l[0]],m=[(hole[0]+hole[1])/2,(hole[2]+hole[3])/2],grow=(o,l)=>loop(inner).map(([u,v])=>at(u+Math.sign(u-m[0])*o/ku,v+Math.sign(v-m[1])*o,l));
   return {panel:[loop(outer).map(([u,v])=>at(u,v,0)),grow(0,0)],grow};
  };

  // ==== underside: frame, axles, tanks ====
  twin(()=>crate([.34,.44,.420,.540,.150,5.600],ink,gloss));crate([-.80,.80,.440,.560,1.200,3.550],ink,gloss);crate([-.86,.86,.470,.600,4.760,END-.02],ink,gloss);
  rod([[-.80,G.rF,AXLE],[.80,G.rF,AXLE]],.050,kit.grey,METAL,pick(12,8,5,4));rod([[-.78,G.rR,REAR],[.78,G.rR,REAR]],.070,coal,gloss,pick(12,8,5,4));
  if(close)g.lathe([0,G.rR,dz(REAR)],[[.05,-.24],[.18,-.13],[.215,0],[.18,.13],[.05,.24]],{segs:18,c:coal,m:gloss});

  // ==== flanks below the belt, cut away over the wheels ====
  const RF=.468,RR=.556,cut=(d,a,r,c)=>Math.abs(d-a)<r?c+Math.sqrt(r*r-(d-a)**2):0,sill=d=>d<.19?.560:d>4.72?.560:SILL,hem=d=>Math.max(sill(d),cut(d,AXLE,RF,G.rF-.02),cut(d,REAR,RR,G.rR-.02));
  // (the front is bowed: at its sides everything lies further back)
  const back=d=>.115*(half(d)/.70)**2*(1-smooth(d/.55)),ahead=d=>{if(d>.62)return d;let a=.05,b=.62;for(let i=0;i<14;i++){const m=(a+b)/2;m+back(m)<d?a=m:b=m;}return (a+b)/2;};
  const crown=d=>along(HOOD,ahead(d))-.050-.095,wall=(d,y,l=0)=>z([half(ahead(d))-.030*smooth((.80-y)/.45)+l,y,d]),top=d=>d<1.0?crown(d):BELT;
  const round=(a,r,n)=>range(n,t=>a-r*Math.cos(Math.PI*t)),STEP=[1.545,2.255];
  twin(()=>{
   const M=pick(5,3,2,1),strip=ds=>face(range(M,t=>ds.map(d=>wall(d,mix(top(d),hem(d),t)))),...P,O),nF=pick(20,12,7,4),nR=pick(24,14,8,4);
   {const f=.100+back(.100);strip([f,...round(AXLE,RF-.0005,nF).filter(d=>d>f+.01&&d<.995),.9999]);}strip([1.0,...round(AXLE,RF-.0005,nF).filter(d=>d>1.005),1.30,STEP[0]]);
   strip([STEP[1],BOX,2.9,3.3,...round(REAR,RR-.0005,nR),4.9,5.3,END]);
   // black lips in the openings, the dark behind them
   for(const [a,r,c,n] of [[AXLE,RF,G.rF-.02,nF],[REAR,RR,G.rR-.02,nR]]){const arc=(q,l)=>range(n,t=>{const s=Math.PI*mix(.03,.97,t),d=a-q*Math.cos(s),y=c+q*Math.sin(s);return wall(d,Math.max(SILL,y),l);});
    face([arc(r+.006,.001),arc(r+.002,.014),arc(r-.020,.014),arc(r-.026,-.004)],ink,gloss,O);face([arc(r-.004,-.002),arc(r-.004,-.002).map(([x,y,q])=>[.575,y,q])],ink,satin,D);
    if(hi)face([.50,1].map(t=>range(n,k=>{const s=Math.PI*k;return z([.575,c+Math.sin(s)*r*t-.10*(1-t),a-Math.cos(s)*r*t]);})),ink,satin,O);}
   // four plated pipes out of the sill
   if(hi)for(let j=0;j<4;j++){const d=2.700+j*.190;rod([[.86,.640,d-.06],[.985,.600,d],[1.050,.520,d+.110],[1.070,.470,d+.190]],.046,...bright,pick(14,10,6,4));if(close)drum([1.071,.466,d+.194],'z',[[.036,.004],[.020,-.006],[.0005,-.01]],deep,satin,10);}
   else crate([.96,1.05,.46,.62,2.68,3.42],...bright);
  });

  // ==== bonnet and front: a short rounded snout, lamps in a plated panel, a deep plated bumper ====
  const snout=(x,d)=>.115*(x/.70)**2*(1-smooth(d/.55)),hood=(d,k,l=0)=>{const w=half(d)+l,t=along(HOOD,d),r=.095,a=w-r;if(k<=.72){const s=k/.72;return z([a*s,t-.050*s*s+l,d+snout(a*s,d)]);}const q=(k-.72)/.28*Math.PI/2,x=a+r*Math.sin(q);return z([x,t-.050-r+(r+l)*Math.cos(q),d+snout(x,d)]);};
  const nose=(x,y,l=0)=>z([x,y,mix(.040,.100,unit((y-.62)/.365))+snout(x,.06)-l]);
  // Faces that look ahead, tilted a little for the paint so that the cab's colour runs over them.
  const lean=v=>{for(;v<g.n;v++){const o=v*17,y=g.v[o+4]+.55,l=Math.hypot(g.v[o+3],y,g.v[o+5]);g.v[o+3]/=l;g.v[o+4]=y/l;g.v[o+5]/=l;}};
  twin(()=>{
   const k=K(pick(14,9,5,3),0,1),lip=k.map(q=>hood(.100,q));
   face([.100,.130,.200,.350,.600,.820,1.040].filter((_,i)=>close||i%2===0).map(d=>k.map(q=>hood(d,q))),...P,[0,1,-.2]);
   const v0=g.n;face([1,.75,.4,0].map(t=>lip.map(([x,y,q])=>{const v=mix(.560,y,t),n=nose(x,v)[2];return [x,v,mix(n,q,t**3)];})),...P,F);
   lean(v0);
   if(close){seam((d,x,l)=>{const p=hood(d,Math.min(1,x/half(d)*.80),l);return p;},[[.190,0],[.200,.60],[.96,.72]],U);}
   // a plated panel right across with a dark opening either side of the middle, two round lamps, amber beside them
   face([[.655,.002],[.662,.018],[.905,.018],[.914,.002]].map(([y,l])=>K(pick(10,6,3,2),0,.690).map(x=>nose(x,y,l))),...bright,F);
   face([.690,.880].map(y=>K(3,.035,.330).map(x=>nose(x,y,.022))),deep,satin,F);if(close)for(let j=0;j<6;j++){const x=.060+j*.048;face([-.004,.004].map(o=>[.695,.875].map(y=>nose(x+o,y,.027))),...bright,F);}
   if(hi){const o=turned(nose(.480,.785,.014),[.10,0,-1]);spin(g,o,[[.100,-.01],[.100,.016],[.088,.020],[.082,.008]],pick(28,18,9,6),...bright);spin(g,o,[[.084,.010],[.050,.026],[.0005,.032]],pick(24,16,8,6),clear,LENS);face([.720,.850].map(y=>[.600,.672].map(x=>nose(x,y,.024))),amber,LENS,F);}
   else face([.72,.85].map(y=>[.40,.56].map(x=>nose(x,y,.022))),clear,LENS,F);
  });
  {const X=pick(16,10,5,4),bar=(x,y,l)=>z([x,y,.020+.150*(Math.abs(x)/.76)**3-l]);
   face([[.430,-.05],[.436,.020],[.470,.040],[.580,.040],[.618,.022],[.626,-.05]].map(([y,l])=>K(X,-.760,.760).map(x=>bar(x,y,l))),...bright,F);
   if(close){face([.475,.575].map(y=>[-.170,.170].map(x=>bar(x,y,.046))),[.012,.012,.013],enamel,F);letters(g,(u,v,l)=>bar(-u,.525+v,.048+l),'HOT SEAT',0,0,.280,.055,[.95,.50,.10],enamel,{lift:.002,pen:.20,gap:1.35});}}

  // ==== the cab: a leaning screen, side windows, a folding door on the right; the brow over it all ====
  const lead=y=>mix(1.000,1.380,unit((y-BELT)/(HEAD-BELT))),pillar=(u,y,l=0)=>wall(mix(lead(y),STEP[0],u),y,l),under=d=>mix(1.925,HEAD,unit((d-1.12)/.26));
  const screen=(x,v,l=0)=>{const y=mix(BELT+.020,HEAD,v),w=half(lead(y))-.055;return z([x*w,y+l*.6,lead(y)-.045*(1-x*x)-l*.8]);};
  const pane=[.190,.830,BELT+.050,HEAD-.060],shield=[-.915,.915,.10,.90];
  twin(()=>{
   if(hi){const w=window(pillar,[0,1,BELT,HEAD],pane,.050,.45);face(w.panel,...P,O);face(K(pick(8,6,3,1),pane[0]-.02,pane[1]+.02).map(u=>K(4,pane[2]-.02,pane[3]+.02).map(y=>pillar(u,y,-.014))),glass,GLASS,O);if(close)face([w.grow(.016,.001),w.grow(.012,.008),w.grow(.002,.008),w.grow(-.002,-.010)],ink,gloss,O);}
   else{face([0,1].map(u=>[BELT,HEAD].map(y=>pillar(u,y))),...P,O);face([pane[0],pane[1]].map(u=>[pane[2],pane[3]].map(y=>pillar(u,y,.006))),glass,GLASS,O);}
   face(K(pick(4,3,2,1),0,Math.PI/2).map(a=>K(4,0,1).map(v=>{const p=screen(1,v),q=pillar(0,mix(BELT,HEAD,v));return [p[0]+(q[0]-p[0])*Math.sin(a),mix(p[1],q[1],Math.sin(a)),q[2]-(q[2]-p[2])*Math.cos(a)];})),...P,[1,0,-1]);
   // above it, back to the box; the brow's underside and its rounded front
   const T=[1.120,1.150,1.220,1.340,1.380,1.500,1.720,2.000,BOX].filter((_,i)=>close||i%2===0),roof=(d,k)=>{const w=half(d),r=.120,a=w-r,t=rail(d);if(k<=.7)return z([a*k/.7,t-.012*(k/.7)**2,d]);const q=(k-.7)/.3*Math.PI/2;return z([a+r*Math.sin(q),t-.120+(.108)*Math.cos(q),d]);};
   face(T.map(d=>K(2,0,1).map(t=>wall(d,mix(under(d),brow(d),t)))),...P,O);
   const k=K(pick(14,9,6,4),0,1);face([...T,...K(pick(8,5,2,1),BOX,END).slice(1)].map(d=>k.map(q=>roof(d,q))),...P,U);
   {const v=g.n;face([0,1].map(j=>k.map(q=>{const p=roof(1.120,q);return j?[p[0]*.99,1.925,p[2]+.004]:p;})),...P,F);lean(v);}
   face([1.124,1.250,1.380].map(d=>[0,.5,1].map(x=>z([x*(half(d)-.002),under(d),d]))),...P,D);
   if(hi)for(const x of [.24,.56])drum([x,2.105,1.150],'z',[[.0005,-.034],[.030,-.030],[.036,-.012],[.036,.03]],amber,LENS,pick(14,10,6,4));
   // a mirror on two arms
   if(hi){rod([[.850,1.330,1.120],[1.060,1.350,1.060]],.010,ink,gloss,6);rod([[.880,1.620,1.260],[1.060,1.600,1.070]],.010,ink,gloss,6);form(1.075,[[1.030,.09,1.330,1.610],[1.045,.13,1.310,1.630],[1.075,.13,1.310,1.630],[1.085,.12,1.320,1.620]],...bright,{e:5,seg:14});}
  });
  face(K(pick(8,5,2,1),-1,1).map(x=>[-.02,0].map(v=>screen(x,v))),...P,F);
  if(hi){const w=window(screen,[-1,1,0,1],shield,.10,.8);face(w.panel,...P,[0,.4,-1]);face(K(pick(10,8,4,1),-.93,.93).map(x=>K(4,.08,.92).map(v=>screen(x,v,-.014))),glass,GLASS,[0,.4,-1]);
   if(close){face([w.grow(.022,.001),w.grow(.018,.008),w.grow(.002,.008),w.grow(-.002,-.006)],ink,gloss,[0,.4,-1]);for(const s of [-1,1])rod([[s*.08,1.300,.965],[s*.36,1.330,.990],[s*.70,1.470,1.130]].map(([x,y,d])=>[x,y,d-.030]),.007,ink,satin,5);}}
  else{face([-1,1].map(x=>[0,1].map(v=>screen(x,v))),...P,[0,.4,-1]);face([-.9,.9].map(x=>[.1,.9].map(v=>screen(x,v,.006))),glass,GLASS,[0,.4,-1]);}
  if(hi)face([STEP[0]-.03,BOX+.01].map(d=>[SILL+.05,BELT,HEAD,2.36].map(y=>z([-half(d)+.040,y,d]))),[.62,.62,.60],satin,O);
  // left: the driver's door in a plain side; right: two glazed leaves in a dark frame, a step below them
  {const left=(d,y,l=0)=>wall(d,y,l).map((v,i)=>i?v:-v);
   face([STEP[0],1.9,STEP[1],BOX].map(d=>[BELT,1.55,HEAD].map(y=>left(d,y))),...P,I);face([STEP[0],1.9,STEP[1]].map(d=>[SILL,.62,.80,BELT].map(y=>left(d,y))),...P,I);
   if(close){seam(left,[[1.060,1.235],[1.180,.960],[1.180,.560],[1.210,.530],[1.900,.530],[1.930,.560],[1.930,1.790]],I);form(-half(1.80)-.012,[[1.730,.012,1.120,1.140],[1.750,.030,1.112,1.148],[1.850,.030,1.112,1.148],[1.870,.012,1.120,1.140]],...bright,{e:2.4,seg:12});}
   const right=(d,y,l=0)=>wall(d,y,l),[a,b]=STEP,y0=.500,y1=2.230;
   face([STEP[1],BOX].map(d=>[BELT,HEAD].map(y=>right(d,y))),...P,O);face([a,b].map(d=>[SILL,y0].map(y=>right(d,y))),...P,O);
   face([a,b].map(d=>[y0,y0+.002].map((y,j)=>j?z([.60,y0,d]):right(d,y0))),ink,satin,U);
   for(const j of [0,1]){const d0=mix(a,b,j/2)+.012,d1=mix(a,b,(j+1)/2)-.012,leaf=(u,v,l)=>right(mix(d0,d1,u),v,-.030+l+(j?u:1-u)*.022),h=[.11,.89,y0+.060,HEAD-.045];
    if(hi){const w=window(leaf,[0,1,y0+.010,HEAD],h,.030,.33);face(w.panel,grey,brushed,O);face(K(pick(4,2,1,1),.08,.92).map(u=>K(6,h[2]-.02,h[3]+.02).map(v=>leaf(u,v,-.012))),glass,GLASS,O);if(close)face([w.grow(.010,.001),w.grow(.007,.006),w.grow(.001,.006),w.grow(-.002,-.006)],ink,satin,O);}
    else face([0,1].map(u=>[y0,HEAD].map(v=>leaf(u,v,0))),glass,GLASS,O);}
   face([a,b].map(d=>[HEAD-.002,HEAD].map((y,j)=>right(d,y,j?0:-.04))),ink,satin,D);for(const d of [a,b])face([right(d,y0),right(d,HEAD)].map(p=>[p,[p[0]-.045,p[1],p[2]]]),ink,satin,d===a?B:F);
   // (a glazed light over the door)
   if(hi){const lamp=(u,v,l)=>right(mix(a+.03,b-.03,u),v,l),w=window(lamp,[0,1,HEAD+.050,y1],[.02,.98,HEAD+.060,y1-.010],.030,.6);face([w.grow(.012,.001),w.grow(.008,.007),w.grow(0,.007),w.grow(-.002,.002)],grey,brushed,O);face([0,1].map(u=>[HEAD+.060,y1-.010].map(v=>lamp(u,v,.004))),glass,GLASS,O);}}

  // ==== the box: five pressed bays a side between ribs ====
  twin(()=>{
   const yt=d=>brow(d);
   BAYS.forEach(([a,b],i)=>{const at=(d,y,l=0)=>wall(d,y>2.27?mix(2.27,yt(d),(y-2.27)/.10):y,l),q=[a+(i?.040:.150),b-.040-(i===4?.080:0),1.340,2.190];
    if(hi){const w=window(at,[a,b,BELT,2.370],q,.045);face([w.panel[0],w.panel[1],w.grow(-.012,-.004),w.grow(-.034,-.034)],...P,O);face(K(pick(5,3,1,1),q[0]+.030,q[1]-.030).map(d=>K(pick(6,3,1,1),q[2]+.030,q[3]-.030).map(y=>wall(d,y,-.034))),...P,O);}
    else face([a,b].map(d=>[BELT,2.370].map(y=>at(d,y))),...P,O);});
   // rails pressed along the sill, a bead down the box's front edge
   if(hi)for(const y of [.700,1.215])face([[-.018,.001],[-.010,.012],[.010,.012],[.018,.001]].map(([o,l])=>[...K(6,2.32,3.55),...(y>1.1?K(6,3.6,4.7):[]),4.78,5.2,END-.01].filter(d=>y>1.1||d<3.58||d>4.75).slice(0,y>1.1?99:7).map(d=>wall(d,y+o,l))),...P,O);
   if(hi)face([[-.024,.001],[-.014,.018],[.014,.018],[.024,.001]].map(([o,l])=>K(8,SILL+.02,brow(BOX)).map(y=>wall(BOX+o,y,l))),...P,O);
   if(hi)for(const [d,c,m] of [[2.42,amber,LENS],[5.60,scarlet,LIGHT]])crate([half(d)-.004,half(d)+.014,.770,.810,d-.045,d+.045],c,m,.006);
  });

  // ==== the engine through the bonnet: a plated blower, two throats ====
  form(0,[[.390,.30,1.130,1.420],[.410,.35,1.120,1.440],[.900,.35,1.150,1.440],[.920,.30,1.160,1.420]],...bright,{e:4,seg:22});
  if(hi)for(let j=0;j<pick(8,8,4,0);j++){const d=.440+j*pick(.0600,.0600,.12,.1);form(0,[[d-.014,.355,1.140,1.440],[d-.008,.385,1.130,1.456],[d+.008,.385,1.130,1.456],[d+.014,.355,1.140,1.440]],...bright,{e:4,seg:18,sub:1});}
  form(0,[[.450,.240,1.430,1.500],[.470,.280,1.425,1.515],[.850,.280,1.425,1.515],[.870,.240,1.430,1.500]],...bright,{e:5,seg:16});
  if(hi){for(const d of [.560,.760])for(const x of [-.070,.070]){drum([x,1.510,d],'y',[[.030,0],[.032,.05],[.046,.150],[.056,.172],[.058,.180],[.046,.172],[.034,.10]],...bright,pick(20,14,7,5));drum([x,1.510,d],'y',[[.036,.110],[.0005,.108]],deep,satin,pick(14,10,6,5));}
   drum([0,1.300,.355],'z',[[.0005,-.05],[.050,-.05],[.092,-.044],[.092,.03]],...bright,pick(24,16,8,6));drum([0,1.100,.330],'z',[[.0005,-.05],[.070,-.05],[.105,-.044],[.105,.03]],...bright,pick(24,16,8,6));
   twin(()=>face([[.095,1.300],[.108,1.100]].map(([x,y])=>[.312,.372].map(d=>z([x,y,d]))),ink,satin,O));
   face([.300,1.000].map(d=>[-.215,.215].map(x=>z([x,along(HOOD,d)-.050*(x/.62)**2+.004,d+snout(x,d)]))),deep,satin,U);}

  // ==== tail: a flat back round the opening of its door, a shelf of a wing at the roof, lamps, a step ====
  const tail=(x,y,l=0)=>z([x,y,END+l]),gate=[-.690,.690,.760,2.150],W=y=>half(END)-.030*smooth((.80-y)/.45);
  {const at=(u,v,l=0)=>tail(u*W(v),v,l),w=window(at,[-1,1,.560,brow(END)],gate,.060,1);face(w.panel.concat([w.grow(-.002,-.040)]),...P,B);
   twin(()=>face(range(8,k=>{const a=(1-k)*Math.PI/2;return [END?.88+.120*Math.sin(a):0,brow(END)+.108*Math.cos(a)];}).concat([[0,rail(END)]]).map(([x,y])=>[tail(x,y),tail(x,brow(END))]),...P,B));}
  twin(()=>{
   const L=[[5.560,2.600],[5.700,2.612],[5.860,2.628],[5.945,2.632],[5.950,2.612],[5.860,2.585],[END+.002,2.555]];face(L.map(([d,y])=>[0,.5,.965].map(x=>z([x,y,d]))),...P,U);
   face([[5.460,2.500,2.560],[5.700,2.460,2.625],[5.900,2.470,2.655],[5.955,2.520,2.655]].flatMap(([d,a,b])=>[[.960,b,d],[.994,b-.006,d],[.994,a,d],[.960,a,d]].reduce((r,p)=>{r[0].push(z(p));return r;},[[]])),...P,O);
   if(hi){for(const [y,c,m] of [[1.020,scarlet,LIGHT],[.905,amber,LENS],[.800,clear,LENS]]){drum([.840,y,END],'z',[[.054,-.005],[.054,.012],[.046,.016]],...bright,pick(20,12,7,5));drum([.840,y,END],'z',[[.047,.012],[.026,.024],[.0005,.027]],c,m,pick(16,10,6,5));}
    drum([.70,2.330,END],'z',[[.036,0],[.030,.020],[.0005,.026]],scarlet,LIGHT,pick(14,10,6,4));}
   crate([.560,.985,.420,.600,END-.12,END+.075],[.62,.62,.60],enamel);
  });
  // a low painted rib across the panel below the door
  twin(()=>face([[.640,.001],[.650,.008],[.700,.008],[.710,.001]].map(([y,l])=>[0,.3,.62].map(x=>tail(x,y,l))),...P,B));
  crate([-.560,.560,.420,.530,END-.05,END+.060],...bright);if(close){crate([-.170,.170,.440,.515,END+.058,END+.068],[.012,.012,.013],enamel);letters(g,(u,v,l)=>z([u,.478+v,END+.069+l]),'HOT SEAT',0,0,.280,.050,[.95,.50,.10],enamel,{lift:.002,pen:.20,gap:1.35});}

  // ==== inside: two seats, benches along the walls, racks of toy cars ====
  if(hi){
   const F0=.640,tile=C(.30,.03,.40),cream=[.62,.62,.60],D2=END-.040;
   face([1.10,D2].map(d=>[-.90,0,.90].map(x=>z([x,F0,d]))),[.10,.105,.115],tile,U);
   twin(()=>{face([0,BELT,1.80,2.34].map(y=>[BOX+.01,3.55,3.56,4.76,4.77,D2].map(d=>z([half(d)-.050,y||(d>3.555&&d<4.765?1.090:F0),d]))),cream,tile,I);
    face([[.950,1.090],[.560,1.090],[.560,F0]].map(([x,y])=>[3.56,4.76].map(d=>z([x,y,d]))),[.16,.165,.17],satin,[-.5,1,0]);for(const [d,n] of [[3.56,F],[4.76,B]])face([F0,1.090].map(y=>[.560,.950].map(x=>z([x,y,d]))),[.16,.165,.17],satin,n);face([1.40,BOX,3.6,D2].map(d=>[0,.5,.93].map(x=>z([x*half(d),rail(d)-.130,d]))),cream,hide,D);
    face([[F0,1.020],[1.10,1.030],[1.230,1.130],[1.270,1.120],[1.275,1.01]].map(([y,d])=>[0,.4,.80].map(x=>z([x,y,d]))),ink,hide,[0,.5,1]);
    form(.420,[[1.760,.44,.80,.98],[1.790,.52,.78,1.02],[2.160,.52,.78,1.01],[2.190,.46,.80,.98]],coal,hide,{e:4,seg:16});form(.420,[[2.130,.42,.94,1.62],[2.155,.50,.92,1.70],[2.225,.50,.92,1.71],[2.250,.42,.94,1.66]],coal,hide,{e:4,seg:16});
    // benches
    form(.700,[[2.480,.42,F0,1.06],[2.510,.46,F0,1.08],[3.490,.46,F0,1.08],[3.520,.42,F0,1.06]],[.50,.10,.03],hide,{e:6,seg:14});form(.880,[[2.480,.10,1.06,1.56],[2.510,.12,1.05,1.60],[3.490,.12,1.05,1.60],[3.520,.10,1.06,1.56]],[.50,.10,.03],hide,{e:5,seg:14});
    // racks behind them
    crate([.480,.930,F0,1.960,4.790,4.815],...bright);crate([.480,.930,F0,1.960,5.560,5.590],...bright);});
   const tones=[[.62,.04,.03],[.05,.22,.62],[.78,.52,.04],[.06,.42,.20],[.52,.10,.48],[.78,.30,.04],[.08,.48,.56]];
   const toy=(x,y,d,c)=>{form(x,[[d-.140,.10,y+.022,y+.050],[d-.125,.118,y+.016,y+.062],[d,.122,y+.016,y+.070],[d+.125,.118,y+.016,y+.068],[d+.140,.10,y+.024,y+.060]],c,gloss,{e:3.4,seg:10,sub:1});form(x,[[d-.060,.080,y+.062,y+.066],[d-.020,.092,y+.060,y+.100],[d+.050,.092,y+.060,y+.102],[d+.100,.080,y+.060,y+.068]],[.02,.025,.03],gloss,{e:3,seg:8,sub:1});
    if(hero)for(const s of [-1,1])for(const o of [-.082,.082])drum([x+s*.056,y+.022,d+o],'x',[[.0005,-.008],[.023,-.008],[.023,.008],[.0005,.008]],ink,satin,8);};
   for(const s of [-1,1])for(let j=0;j<4;j++){const y=.760+j*.320;crate([Math.min(s*.480,s*.930),Math.max(s*.480,s*.930),y-.018,y,4.800,5.580],[.36,.37,.39],brushed,.006);
    if(close)for(let i=0;i<2;i++)for(const [n,x] of [[0,.600],[1,.800]])if(n===0||hero)toy(s*x,y,5.010+i*.370,tones[(i+j*3+n*2+(s>0?4:0))%7]);}
   if(close){const v=g.n,o=turned(z([-.420,1.300,1.330]),[0,.70,.71]);spin(g,(r,h,a)=>o(.190+.014*Math.cos(r*2*Math.PI),.014*Math.sin(r*2*Math.PI),a),range(pick(6,4,4,4),t=>[t,0]),pick(26,14,8,8),ink,gloss);
    for(let k=0;k<3;k++){const a=k*2*Math.PI/3+.5;g.tube([o(.02,-.02,a),o(.185,0,a)],.009,.009,{sides:5,c:bright[0],m:plated,up:[0,1,0]});}for(let i=v;i<g.n;i++){const k=i*17;g.v[k+13]=-.420;g.v[k+14]=1.300;g.v[k+15]=dz(1.330);g.v[k+16]=3;}g.tube([o(0,-.01,0),z([-.420,1.05,1.14])],.018,.018,{sides:7,c:ink,m:gloss,up:[1,0,0]});}
  }
  for(const [k,r] of [[0,.318],[1,.392]])hoop(ctx,k,[[r-.007,.0010],[r-.005,.0060],[r+.005,.0060],[r+.007,.0010]],[.80,.24,.03],enamel);

  const mark=g.n;
  // ==== everything from here on swings up with the tail door: a black frame, a dark window, a name on it ====
  {const q=.010,lim=[gate[0]*W(1)+q,gate[1]*W(1)-q,gate[2]+q,gate[3]-q],r=pick(8,6,2,1),ring=(o,l)=>{const p=rounded([lim[0]+o,lim[1]-o,lim[2]+o,lim[3]-o],.052,r);return [...p,p[0]].map(([u,v])=>tail(u,v,l));};
   const mid=[lim[0]+.06,lim[1]-.06,lim[2]+.06,lim[3]-.06],nx=pick(32,14,6,2),ny=pick(26,12,4,2),press=(x,y)=>.008*smooth((.56-Math.abs(x))/.03)*smooth((y-1.12)/.03)*smooth((2.03-y)/.03);
   face(K(ny,mid[2],mid[3]).map(y=>K(nx,mid[0],mid[1]).map(x=>tail(x,y,.006-press(x,y)))),[.013,.015,.020],gloss,B);
   face([ring(0,-.004),ring(.010,.006),rounded(mid,.002,r).concat([[mid[1],mid[3]-.002]]).map(([u,v])=>tail(u,v,.006))],ink,gloss,B);face([ring(0,-.004),ring(0,-.040)],ink,satin,O);
   face([ring(0,-.040),ring(.3,0).map(()=>tail(0,1.45,-.040))],coal,satin,F);
   if(hi)letters(g,(u,v,l)=>tail(u,1.300+v,l),'FIRE BUS',0,0,.940,.180,flame,enamel,{lift:.004,pen:.20,gap:1.3});
   if(hi){rod([[-.090,.850,END+.004],[-.085,.850,END+.042],[.085,.850,END+.042],[.090,.850,END+.004]],.012,...bright,7);twin(()=>form(.420,[[END-.055,.06,2.120,2.150],[END-.040,.09,2.110,2.160],[END+.014,.09,2.110,2.160],[END+.024,.06,2.120,2.150]],...bright,{e:3,seg:10}));}
  }
  ctx.frame=[mark,g.n];
 },
 };
}

export function openers15e(){
 return {
 // The door in the tail swings up from its top edge (the casting's is fixed).
 haulflame({g,G,frame:[a,b]}){for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=PIN[0];g.v[o+15]=G.z0+PIN[1];g.v[o+16]=7.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES15E,wheels:WHEELS15E,features:features15e,openers:openers15e};
