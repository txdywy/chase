// Two hot rods of 1929 that share a front, both from the designer's anniversary set of 2009 for the Red Line Club, in the form of road09u.js: a
// delivery van whose engine stands bare beside its narrow bonnet, and a pickup with a little timber house on its bed. The van's gate and the
// house open in the game only. From photographs of the castings; no scans, third-party meshes or badges, and the words are invented.
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=3';
import {range,undress,facing,rounded} from './road21forms.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
// A smooth curve through [distance, value] points.
const flow=(l,d)=>{
 if(d<=l[0][0])return l[0][1];if(d>=l.at(-1)[0])return l.at(-1)[1];
 let i=1;while(d>l[i][0])i++;
 const S=j=>(l[j][1]-l[j-1][1])/(l[j][0]-l[j-1][0]),M=j=>j<1?S(1):j>=l.length-1?S(l.length-1):S(j)*S(j+1)<=0?0:2*S(j)*S(j+1)/(S(j)+S(j+1));
 const h=l[i][0]-l[i-1][0],t=(d-l[i-1][0])/h,a=t*t*(3-2*t);
 return l[i-1][1]*(1-a)+l[i][1]*a+h*(t*(1-t)**2*M(i-1)-t*t*(1-t)*M(i));
};

// Distances run back from the front bumper. Axles; the radiator; the cowl; the front of the cab; the end of the rear bumper.
const A=.550,Z=A+2.630,NOSE=.560,DASH=1.300,FRONT=1.585,END=[3.700,4.060];
const FOOT=.335,BELT=1.215,EAVE=1.700;
const WIDE=d=>flow([[NOSE,.200],[.90,.275],[DASH,.365],[1.46,.450],[FRONT,.520],[1.90,.570],[2.40,.592],[3.00,.600],[3.90,.590]],d);
const sideX=(d,y)=>WIDE(d)-(y>BELT?.040*(y-BELT)/(EAVE-BELT):.014*unit((BELT-y)/.60)**2);
const HUB=[Z,.385],OPEN=.442,WING=.572,HEM=d=>Math.max(d>Z?mix(FOOT,.560,unit((d-Z)/.18)):FOOT,Math.abs(d-HUB[0])<OPEN?HUB[1]+Math.sqrt(OPEN*OPEN-(d-HUB[0])**2):0);
// The bonnet along its crest, and how far its edge lies below that: behind the cowl it comes up to the waist.
const CREST=d=>mix(1.150,1.186,smooth((d-NOSE)/.8))+.046*smooth((d-DASH)/.285),EDGE=d=>d>FRONT-.002?BELT:CREST(d)-mix(.130,CREST(d)-BELT,smooth((d-DASH)/.285));
const DOOR=[1.640,2.300],GATE=.455,G0=.640,G1=1.650;
// Where the two part: the back of the van or of the pickup's cab, the hinge of what opens, the bed with its rail and its floor, the house on it.
const REAR=[3.375,2.415],PINS=[[1.675,3.385],[1.190,3.800]],BED=[2.440,3.900,1.130,.760],HOUSE=[2.450,3.820,1.150,1.800,2.030];

const shape=k=>({
 // (the skin of the shared body is dropped again in features09u: every panel of these is its own)
 front:A,length:END[k],crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.24,
 shoulder:[.030,.025],sill:FOOT,flare:[0,.5,.6],sidewall:[.004,.004],
 arches:[[.05,.2,0,1],[.05,.2,0,1]],
 body:[[0,.900,.890,.300],[DASH,1.180,1.170,.360],[2.20,1.200,1.190,.580],[END[k],1.100,1.090,.580]],
 nose:[[.36,.01],[.60,0],[.88,.004]],tail:[[.36,.01],[.60,0],[1.05,.004]],sweep:[.010,.010],
 cabin:{open:{foot:[1.600,.50],top:[1.630,.48,1.640],bow:0,bare:true},a:1.600,b:1.640,c:2.300,d:2.400,base:.570,roof:.540,door:2.240,quarter:2.300,frit:.5},
 seat:2.100,trimming:k?['#2a1c14','#1c1410']:['#241c30','#16121e'],cuts:[[0,.5,1],[0,1]],
 hem:(d,open)=>Math.max(open,FOOT),floor:()=>FOOT,
});
export const SHAPES09U={aok:shape(0),pickup29:shape(1)};
export const WHEELS09U={
 // five plain spokes in a deep bright dish; five dark ones behind a slim bright lip
 aok:{count:5,width:.0330,lip:.030,twist:0,caliper:'#1c1d20',dish:.032,polished:true,hub:true,taper:[.80,.95,1.10,1.35],cap:'#d9dcdf'},
 pickup29:{count:5,width:.0420,lip:.026,twist:0,caliper:'#1c1d20',dish:.022,polished:true,taper:[.80,.95,1.10,1.45],cap:'#5a5e64'},
};

export function features09u(kit){
 const {C,GLASS,LIGHT,LENS,METAL,glass,rubber,enamel,grille,tint,grid}=kit;
 const {shop,letters,spin,turned}=clubTools(kit),{hoop}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.50,.03,.10),pile=C(.80,.02,.05),plated=C(.13,.92,.50),brushed=C(.30,.80,.35),timber=C(.40,.12,.25),deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026];
 const wine=[.17,.008,.014],dusk=[.07,.005,.008],oak=[.34,.18,.070],straw=[.50,.34,.13],leather=[.12,.045,.018],green=[.10,.26,.10],gold=[.80,.54,.14],scarlet=[.86,.070,.034],pink=[.90,.40,.62],clear=[.80,.83,.86],blue=[.022,.034,.200],olive=[.150,.088,.012],red=[.34,.066,.026],plank=[.120,.034,.014],yolk=[.80,.50,.020],shingle=[.34,.115,.045],bright=[[.78,.78,.79],plated],dull=[[.52,.53,.55],brushed];
 const build=(ctx,k)=>{
  const van=!k,BACK=()=>REAR[k],PIN=PINS[k],R0=FRONT-.075,R1=REAR[k]+(van?.012:.030);
  // The roof: how far out its edge is, and its height at fraction q of that; it runs a little ahead of the screen.
  const SPAN=d=>sideX(d,EAVE)+.010-(van?.026*smooth((d-3.24)/.145):0);
  const roof=(d,q,l=0)=>[SPAN(d)*q,EAVE-.004+(.092-.030*(1-smooth((d-R0)/.24))-.030*smooth((d-R1+.24)/.24))*Math.max(0,1-Math.abs(q)**3)**.5+l,d-.024*(1-q*q)*(1-smooth((d-R0)/.30))];
  const {g,G,hero,close,hi,paint,PAINT,dz,twin}=ctx,{rod,drum}=shop(ctx),P=[paint,PAINT],V=k?[olive,gloss]:[blue,gloss],face=facing(g,grid),shut=tint(paint,.10);
  undress(g);
  const F=[0,0,-1],O=[1,0,0],I=[-1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0],z=p=>[p[0],p[1],dz(p[2])],pick=(a,b,c,d)=>hero?a:close?b:hi?c:d,K=(n,a,b)=>range(n,t=>mix(a,b,t));
  const form=(x,rows,c,m,{e=4,seg=16,sub=hero?2:1}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?10:hi?6:5,sub,c,m});
  // A block with softened edges.
  const crate=([x0,x1,y0,y1,d0,d1],c,m,r=.010)=>{const cx=(x0+x1)/2,w=x1-x0;if(!hi)return g.box(cx,(y0+y1)/2,dz((d0+d1)/2),w,y1-y0,d1-d0,c,m);form(cx,[[d0,w-r*2,y0+r,y1-r],[d0+r,w,y0,y1],[d1-r,w,y0,y1],[d1,w-r*2,y0+r,y1-r]],c,m,{e:14,seg:16,sub:1});};
  // A smooth tube of changing thickness through points [x, y, d, r].
  const limb=(pts,c,m,n=pick(14,8,6,4),k=pick(4,2,1,1))=>{
   const l=pts.length-1,cat=(i,t)=>{const [p,q,r,s]=[pts[Math.max(0,i-1)],pts[i],pts[i+1],pts[Math.min(l,i+2)]];return q.map((_,j)=>.5*(2*q[j]+(r[j]-p[j])*t+(2*p[j]-5*q[j]+4*r[j]-s[j])*t*t+(3*q[j]-p[j]-3*r[j]+s[j])*t**3));};
   const run=[...Array.from({length:l*k},(_,i)=>cat(Math.floor(i/k),i%k/k)),pts[l]];
   grid(g,run.map((p,i)=>{const a=run[Math.max(0,i-1)],b=run[Math.min(run.length-1,i+1)],at=turned(z(p),[b[0]-a[0],b[1]-a[1],b[2]-a[2]]);return range(n,t=>at(Math.max(.0005,p[3]),0,t*2*Math.PI));}),c,m,false);
  };
  // A moulding of half width w and height h along a line on some surface at(u, v, lift).
  const bead=(at,pts,w,h,c,m,n)=>{const N=pts.length;face((close?[[-1,0],[-.80,h],[.80,h],[1,0]]:[[-1,h*.8],[1,h*.8]]).map(([k,l])=>pts.map((p,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(N-1,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return at(p[0]-(b[1]-a[1])/s*w*k,p[1]+(b[0]-a[0])/s*w*k,l+.0012);})),c,m,n);};
  const R=pick(6,3,2,1),E=pick(6,3,2,1);
  const loop=l=>[...l,l[0]],full=l=>l.flatMap((p,i)=>(i+1)%(R+1)?[p]:range(E,t=>{const q=l[(i+1)%l.length];return [mix(p[0],q[0],t),mix(p[1],q[1],t)];}).slice(0,-1));
  // The rows of a panel [u0, u1, v0, v1] with a rounded opening in it; that opening grown by k and lifted by l.
  const window=(at,[u0,u1,v0,v1],hole,r)=>{
   const c=rounded(hole,r,R),o=c.map(([u,v],i)=>{const q=Math.floor(i/(R+1)),t=i%(R+1)/R,X=q===0||q===3?u1:u0,Y=q<2?v1:v0,a=q%2?[u,Y]:[X,v],b=q%2?[X,v]:[u,Y];return t<.5?[mix(a[0],X,t*2),mix(a[1],Y,t*2)]:[mix(X,b[0],t*2-1),mix(Y,b[1],t*2-1)];});
   const inner=loop(full(c)),outer=loop(full(o)),grow=(k,l)=>loop(full(rounded([hole[0]-k,hole[1]+k,hole[2]-k,hole[3]+k],Math.max(.004,r+k*.8),R))).map(([u,v])=>at(u,v,l));
   return {panel:[0,1].map(t=>inner.map(([u,v],i)=>at(mix(outer[i][0],u,t),mix(outer[i][1],v,t),0))),grow};
  };
  const glaze=(at,h,n,l)=>face(K(pick(8,3,2,1),h[0]-.01,h[1]+.01).map(u=>K(pick(4,3,2,1),h[2]-.01,h[3]+.01).map(v=>at(u,v,l))),glass,GLASS,n);
  const flank=(d,y,l=0)=>z([sideX(d,y)+l,y,d]),back=(x,y,l=0)=>z([x,y,BACK(y)+.012*(1-(x/.60)**2)+l]);

  // ==== the frame, the axles, a line round each tyre ====
  twin(()=>{
   limb([[.260,.420,.260,.030],[.280,.400,.80,.036],[.340,.330,1.40,.036],[.350,.330,2.40,.036],[.350,.460,2.80,.036],[.360,.540,Z,.034],[.360,.500,END[k]-.10,.030]],coal,satin,pick(9,6,4,4));
   if(hi)limb([[.560,.262,A+.02,.016],[.440,.260,.90,.018],[.340,.250,1.34,.020]],...dull,pick(9,6,4,4),1);
  });
  rod([[-.680,G.rF,A],[-.40,G.rF,A],[-.24,.250,A],[.24,.250,A],[.40,G.rF,A],[.680,G.rF,A]],.024,...bright,pick(10,7,5,4));
  rod([[-.66,G.rR,Z],[.66,G.rR,Z]],.044,kit.grey,METAL,pick(12,8,5,4));drum([0,G.rR,Z],'z',[[.0005,-.150],[.060,-.150],[.080,-.100],[.130,-.060],[.130,.050],[.100,.100],[.0005,.110]],...bright,pick(20,12,7,5));
  crate([-.50,.50,.330,.350,1.320,2.660],ink,satin);
  for(const w of [0,1]){const q=w?G.rR:G.rF;hoop(ctx,w,[[q-.030,.0010],[q-.032,.0060],[q-.040,.0060],[q-.042,.0010]],van?scarlet:[.78,.77,.73],enamel);}

  // ==== wings and running boards ====
  // the front wing down its middle [distance, height], where it starts and ends across the car
  const RUN=[[.268,.570],[.256,.640],[.282,.720],[.360,.786],[.470,.822],[.600,.826],[.740,.796],[.870,.734],[.985,.645],[1.085,.540],[1.185,.440],[1.285,.374],[1.400,.346],[1.600,.340],[2.780,.340]];
  const spine=(()=>{const L=RUN.length-1,k=pick(3,2,1,1),o=[];for(let i=0;i<L;i++)for(let j=0;j<(i===L-1?1:k);j++){const t=j/k,[p,q,r,s]=[RUN[Math.max(0,i-1)],RUN[i],RUN[i+1],RUN[Math.min(L,i+2)]];o.push([0,1].map(n=>.5*(2*q[n]+(r[n]-p[n])*t+(2*p[n]-5*q[n]+4*r[n]-s[n])*t*t+(3*q[n]-p[n]-3*r[n]+s[n])*t**3)));}o.push(RUN[L]);return o;})();
  const nrm=i=>{const a=spine[Math.max(0,i-1)],b=spine[Math.min(spine.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return [-(b[1]-a[1])/l,(b[0]-a[0])/l];};
  const inX=d=>flow([[.25,.340],[.55,.300],[.90,.330],[1.20,.390],[1.60,.500],[2.00,.555],[2.78,.585]],d),outX=d=>flow([[.25,.740],[.34,.790],[.55,.828],[1.10,.826],[1.70,.812],[2.78,.812]],d);
  twin(()=>{
   const T=(hi?[[0,-.060],[.05,-.028],[.14,-.004],[.30,.016],[.50,.024],[.68,.018],[.82,.000],[.92,-.026],[.98,-.058],[1,-.092],[.985,-.100]]:[[0,-.050],[.40,.022],[.80,.002],[1,-.092]]).filter((_,i)=>close||!hi||i%2===0);
   const flat=d=>1-.80*smooth((d-1.10)/.30); // (the boards are flatter than the wings)
   const skin=(l,q)=>spine.map(([d,y],i)=>{const n=nrm(i),r=l*flat(d)*(y<.70&&d<.30?.55:1);return z([mix(inX(d),outX(d),q),y+n[1]*r,d+n[0]*r]);});
   face(T.map(([q,l])=>skin(l,q)),...V,[.2,1,-.2]);
   if(hi){face(T.map(([q,l])=>skin(l-.013,mix(.012,.978,q))),ink,satin,[0,-1,.1]);face([0,1].map(k=>T.map(([q,l])=>skin(l-k*.013,q)[0])),...V,D);
    if(close)for(let j=0;j<5;j++)face([-.006,.006].map(o=>K(6,1.56,2.560).map(d=>z([.636+j*.034+o,.340+.0070,d]))),ink,rubber,U);}
   // the wing over the rear wheel, from the end of the board round to its own tail
   const as=K(pick(34,16,10,6),-1.660,1.220),ring=(r,x)=>as.map(a=>{const taper=1-.12*smooth((a-.76)/.46);return z([x>.64?mix(.64,x,taper):x,HUB[1]+r*Math.cos(a),HUB[0]+r*Math.sin(a)]);});
   const W=[[.576,WING-.024],[.606,WING-.006],[.660,WING+.006],[.720,WING+.010],[.780,WING+.002],[.832,WING-.020],[.866,WING-.050],[.880,WING-.084],[.878,WING-.110],[.864,WING-.116]].filter((_,i)=>hi||i%3===0);
   face(W.map(([x,r])=>ring(r,x)),...V,[.2,1,0]);
   if(hi){face([[.576,OPEN-.004],[.740,WING-.040],[.830,WING-.060],[.864,WING-.116]].map(([x,r])=>ring(r,x)),ink,satin,D);
    for(const [a,n] of [[1.220,[0,-1,.2]],[-1.660,[0,-1,-.2]]])face([0,1].map(k=>W.map(([x,r])=>{const q=r-k*.020;return z([mix(.64,x,x>.64&&a>0?.88:1),HUB[1]+q*Math.cos(a),HUB[0]+q*Math.sin(a)]);})),...V,n);}
  });

  // two flat blades, one over the other, bent back at their ends
  const bumper=(d0,y0,q)=>{for(const e of hi?[-.036,.036]:[0])face((hi?[[-.026,.012],[-.022,0],[.022,0],[.026,.012]]:[[-.055,0],[.055,0]]).map(([v,l])=>K(pick(14,8,5,3),0,.700).map(x=>z([x,y0+e+v,d0-q*(l+.110*(x/.70)**3)]))),...bright,q<0?F:B);if(hi)crate([.250,.320,y0-.070,y0+.070,d0-.030,d0+.012],...bright);};

  // ==== the flanks: one skin from the cowl to the back, hollowed over the rear wheel ====
  const arc=K(pick(14,9,5,3),-Math.PI/2,Math.asin((3.300-HUB[0])/OPEN)).map(a=>HUB[0]+OPEN*Math.sin(a)),tail=y=>BACK(y);
  twin(()=>{
   const ds=van?[...K(pick(8,5,3,1),DASH,HUB[0]-OPEN),...arc]:K(pick(8,5,3,1),DASH,2.300);
   const end=K(pick(4,3,1,1),0,1).slice(1),rows=K(pick(8,5,3,1),0,1).map(t=>[...ds.map(d=>flank(d,mix(EDGE(d),HEM(d),t))),...end.map(e=>{const d0=ds.at(-1),y=mix(BELT,mix(HEM(d0),van?G0-.04:FOOT,e),t);return flank(mix(d0,tail(y),e),y);})]);
   face(rows,...P,O);
   if(hi){// (its inner face, the lower edge at the tail, the well round the wheel)
    face(K(pick(16,10,6,3),FRONT,BACK()-.03).map(d=>[Math.max(.345,HEM(d)+.012),.90,BELT].map(y=>z([sideX(d,y)-.030,y,Math.min(d,tail(y)-.02)]))),dusk,hide,I);}
   const r=OPEN+.004,a1=van?Math.asin((3.350-Z)/r):1.25;face([.400,.600].map(x=>K(pick(18,11,6,3),-1.60,a1).map(a=>z([x,HUB[1]+r*Math.cos(a),HUB[0]+r*Math.sin(a)]))),ink,satin,D);
   for(const [x,n] of [[.400,O],[.398,I]])if(hi||n===O)face([0,1].map(k=>K(pick(18,11,6,3),-1.60,a1).map(a=>z([x,k?HUB[1]+r*Math.cos(a):.300,HUB[0]+r*Math.sin(a)]))),ink,satin,n);
   // the upper half: a pane in a stepped frame, a blind panel behind it
   const h=[1.690,2.205,1.300,1.615],w=window(flank,[FRONT,DOOR[1],BELT,EAVE],h,.036),lift=(k,l)=>w.grow(k,l);
   if(hi){face(w.panel.map((r,i)=>i?w.grow(.046,0):r),...P,O);face([w.grow(.046,0),w.grow(.040,-.010),w.grow(.018,-.011),w.grow(.012,-.008),w.grow(.003,-.008),w.grow(0,-.030)].filter((_,j)=>close||j%2===1||j===0),...P,O);}
   else face([BELT,EAVE].map(y=>[FRONT,DOOR[1]].map(d=>flank(d,y))),...P,O);
   glaze(flank,h,O,hi?-.024:.005);void lift;
   const us=K(pick(8,5,3,1),0,1),vs=K(pick(5,3,2,1),0,1);
   face(vs.map(v=>us.map(u=>{const y=mix(BELT,EAVE,v);return flank(mix(DOOR[1],tail(y),u),y);})),...P,O);
   if(hi)face(vs.map(v=>us.map(u=>{const y=mix(BELT,EAVE,v);return flank(mix(DOOR[1],tail(y)-.02,u),y,-.028);})),dusk,hide,I);
   // the bead along the waist, the lines of the door, its hinges and handle
   const line=(pts,w=.0042)=>bead(flank,pts,w,.0014,shut,satin,O);
   if(hi){bead(flank,K(pick(24,14,6,2),FRONT,BACK()-.01).map(d=>[d,BELT+.004]),.008,.008,...P,O);
    line(K(8,EAVE-.012,.350).map(y=>[DOOR[0],y]));line(K(8,EAVE-.012,.350).map(y=>[DOOR[1],y]));line([[DOOR[0],.350],[2.0,.350],[DOOR[1],.350]]);line(K(5,BELT-.01,.44).map(y=>[DASH+.006,y]));
    // a framed panel behind the door of the van, two pressed ones in the door of the pickup
    const box=(a,b,c,e,q=.030)=>bead(flank,loop(full(rounded([a,b,c,e],q,R))),.0065,.0065,...P,O);
    if(van)box(2.370,3.300,1.300,1.625);else{box(1.700,2.240,.870,1.120);box(1.700,2.240,.480,.800);}}
   if(close){const p=flank(2.220,1.150,.010);drum([p[0],1.150,2.220],'x',[[.017,-.004],[.017,.008],[.008,.012],[.008,.028]],...bright,10);rod([[p[0]+.026,1.150,2.228],[p[0]+.028,1.150,2.170],[p[0]+.020,1.146,2.126]],.0072,...bright,7);
    for(const y of [.480,.900,1.360])drum([sideX(DOOR[0],y)+.010,y,DOOR[0]-.004],'y',[[.0005,-.024],[.010,-.022],[.010,.022],[.0005,.024]],...bright,8);}
   // the back: outside the gate of the van; of the pickup's cab, whole, with a small pane
   const X=y=>sideX(BACK()-.02,y);
   if(van){
    face([G0-.03,.90,BELT,1.45,EAVE].map(y=>[GATE,mix(GATE,X(y),.6),X(y)].map(x=>back(x,y))),...P,B);
    if(hi){face([0,.040].map(o=>[G0,1.1,EAVE].map(y=>back(GATE,y,-o))),...P,I);face([G0,1.1,EAVE].map(y=>[GATE,X(y)-.028].map(x=>back(x,y,-.040))),dusk,hide,F);}
    face([.480,.560,G0].map(y=>[0,.24,GATE].map(x=>back(x,y))),...P,B);if(hi)face([0,.040].map(o=>[0,GATE].map(x=>back(x,G0,-o))),...P,U);
    face([G1+.004,EAVE+.040].map(y=>[0,.24,GATE].map(x=>back(x,y,y>EAVE?-.004:0))),...P,B);
   }else{face([FOOT,.8,BELT,EAVE,EAVE+.030].map(y=>[0,.3,X(Math.min(y,EAVE))].map(x=>back(x,y))),...P,B);face([1.300,1.560].map(y=>[0,.300].map(x=>back(x,y,.006))),glass,GLASS,B);}
   // round lamps on short stalks at the tail, the plated bumper on two irons
   {const e=END[k],o=[.690,.640,van?3.560:3.700];limb([[.560,.560,o[2]-.16,.014],[.640,.610,o[2]-.08,.014],[.690,.640,o[2]-.02,.014]],...bright,pick(9,6,4,4),1);drum(o,'z',hi?[[.0005,-.045],[.028,-.040],[.048,-.012],[.052,.020],[.044,.032]]:[[.03,-.04],[.052,.026]],...bright,pick(26,16,9,6));drum(o,'z',[[.046,.024],[.030,.042],[.0005,.048]],scarlet,LIGHT,pick(24,14,8,6));
    bumper(e-.020,.500,1);limb([[.300,.500,e-.22,.020],[.300,.500,e-.03,.020]],...bright,pick(9,6,4,4),1);}
   bumper(.020,.450,-1);limb([[.280,.420,.26,.020],[.280,.450,.03,.020]],...bright,pick(9,6,4,4),1);
  });

  // ==== bonnet, cowl, screen and roof ====
  const lid=(d,t,l=0)=>{const w=WIDE(d),top=CREST(d),a=unit(t)*Math.PI/2;return [w*Math.sin(a)**.62+l*Math.sin(a),top-(top-EDGE(d))*(1-Math.max(0,Math.cos(a))**.80)+l*Math.cos(a),d];};
  twin(()=>{
   const xs=K(pick(12,8,5,3),0,1),cs=[...K(pick(7,5,3,1),NOSE+.030,DASH),...K(pick(7,4,2,1),DASH,FRONT+.012).slice(1)];
   face(cs.map(d=>xs.map(t=>z(lid(d,t)))),...P,[.3,1,0]);
   // its sides: down behind the wings on the pickup, louvred; on the van only a lip over the bare engine. Behind the cowl the flanks come up to meet it
   const skirt=(l,low)=>face(K(pick(5,3,2,1),0,1).map(t=>l.map(d=>{const y=mix(lid(d,1)[1],low(d),t),x=d<=DASH?WIDE(d)-.010*t:Math.max(lid(d,1)[0],sideX(d,y)-.001);return z([x,y,d]);})),...P,O);
   skirt(cs.filter(d=>d<=DASH+1e-6),()=>van?.985:.420);
   if(!van&&hi)for(let j=0;j<pick(13,9,5,1);j++){const d=.700+j*pick(.044,.064,.12,.2);limb([[WIDE(d)-.004,.780,d,.010],[WIDE(d+.01)-.004,1.000,d+.010,.010]],...P,pick(6,5,4,4),1);}
   if(van){face([.36,.8,1.12].map(y=>[0,WIDE(DASH)-.004].map(x=>z([x,y,DASH+.002]))),...P,F);if(hi)face([.99,1.08].map(y=>K(3,NOSE+.04,DASH).map(d=>z([WIDE(d)-.030,y,d]))),ink,satin,I);}
   if(hi){bead((t,q,l)=>z(lid(q,t,l)),K(pick(20,12,6,3),NOSE+.05,DASH).map(d=>[1,d]).reverse(),.010,.007,...P,O);
    bead((t,q,l)=>z(lid(q,t,l)),K(pick(16,10,6,3),0,1).map(t=>[t,DASH]),.0050,.0014,shut,satin,U);bead((t,q,l)=>z(lid(q,t,l)),K(pick(14,8,4,2),NOSE+.05,DASH).map(d=>[0,d]),.006,.007,...bright,U);
   }
   // the screen between its posts
   const w=y=>sideX(FRONT,Math.max(y,BELT))-.001,sx=(x,y,l)=>z([x,y,FRONT+(y-BELT)*.030-.012*(1-(x/.56)**2)-l]),h=[1.310,1.625];
   const arcs=(o,l)=>{const r=.030,u=.450+o,v0=h[0]-o,v1=h[1]+o,q=r+o*.7,n=R;return [[0,v0],...range(n,t=>[u-q+q*Math.sin(t*Math.PI/2),v0+q-q*Math.cos(t*Math.PI/2)]),...range(n,t=>[u-q+q*Math.cos(t*Math.PI/2),v1-q+q*Math.sin(t*Math.PI/2)]),[0,v1]].map(([x,y])=>sx(x,y,l));},n=2*(R+1);
   const rim=[[0,1.205],...range(n-1,t=>t<.25?[mix(.40,w(BELT),t*4),1.205]:t<.75?[w(mix(BELT,EAVE,(t-.25)*2)),mix(1.205,EAVE,(t-.25)*2)]:[mix(w(EAVE),.40,(t-.75)*4),EAVE]),[0,EAVE]].map(([x,y])=>sx(x,y,0));
   if(hi){face([rim,arcs(0,0),arcs(0,-.026)],...P,F);if(close)face([arcs(.022,.0005),arcs(.017,.008),arcs(.005,.008),arcs(0,0)],...bright,F);}else face([1.205,EAVE].map(y=>[0,1].map(s=>sx(s*w(y),y,0))),...P,F);
   face(K(8,0,.450).map(x=>K(3,h[0]-.01,h[1]+.01).map(y=>sx(x,y,hi?-.014:.006))),glass,GLASS,F);
   face([BELT,1.38,1.54,EAVE].map(y=>[sx(w(y),y,0),flank(FRONT+.012,y)]),...P,O);
   if(close){const a=sx(.10,1.620,.012),b=sx(.30,1.400,.012);rod([a,b].map(([x,y,q])=>[x,y,q-dz(0)]),.0045,ink,satin,5);}
   const ks=K(pick(18,11,6,3),0,1);
   const T=van?P:[ink,C(.55,.03,.10)]; // (the pickup's roof is cloth)
   face([ks.map(k=>{const p=roof(R0,k);return z([p[0]*.985,p[1]-.030,p[2]+.014]);}),ks.map(k=>{const p=roof(R0,k);return z([p[0]*.995,p[1]-.012,p[2]-.004]);}),...K(pick(12,8,4,2),R0+.006,R1).map(d=>ks.map(k=>z(roof(d,k)))),ks.map(k=>{const p=roof(R1,k);return z([p[0]*.985,p[1]-.022,p[2]+.006]);})],...T,U);
   if(close)bead((q,d,l)=>z(roof(d,q,l+.001)),K(20,R0+.05,R1-.03).map(d=>[.985,d]),.010,.007,...T,U);
   if(hi)face(K(pick(8,5,3,2),R0+.03,R1-.02).map(d=>ks.map(k=>{const p=roof(d,k);return z([p[0]*.955,p[1]-.032,p[2]]);})),wine,hide,D);
  });

  // ==== a small eight; bare on the van, its headers falling to a pipe along each side ====
  if(van){form(0,[[.720,.300,.560,.900],[.745,.350,.540,.930],[1.250,.350,.540,.930],[1.275,.300,.560,.900]],[.30,.018,.012],gloss,{e:5,seg:18});
   if(hi)drum([0,.800,.700],'z',[[.0005,-.030],[.100,-.026],[.110,0],[.070,.020]],...bright,pick(18,12,7,5));
   twin(()=>{form(.205,[[.745,.090,.900,.985],[.765,.130,.890,1.006],[1.235,.130,.890,1.006],[1.255,.090,.900,.985]],...bright,{e:3.4,seg:16});
    if(hi)form(.215,[[.750,.110,.800,.890],[1.250,.110,.800,.890]],...dull,{e:5,seg:12});
    if(hi)for(let j=0;j<4;j++){const d=.790+j*.135;limb([[.255,.850,d,.026],[.335,.846,d+.010,.028],[.372,.780,d+.030,.028],[.366,.690,d+.075,.027],[.340,.610,d+.130,.026]],...bright,pick(12,8,5,4),pick(4,2,1,1));if(close)limb([[.262,.950,d+.02,.006],[.330,.930,d+.03,.006],[.335,.880,d+.045,.006]],scarlet,rubber,5,2);}
    limb([[.330,.600,.840,.034],[.340,.580,1.200,.038],[.350,.500,1.360,.036],[.360,.400,1.500,.034]],...bright,pick(12,8,5,4));});}
  // ==== two big round lamps on a bar between the wings ====
  twin(()=>{const o=[.335,.990,.470];drum(o,'z',hi?[[.0005,.130],[.050,.112],[.088,.060],[.106,-.006],[.112,-.024],[.100,-.032]]:[[.02,.120],[.112,-.020]],...bright,pick(30,18,10,7));drum(o,'z',[[.100,-.030],[.060,-.044],[.0005,-.050]],clear,LENS,pick(26,16,9,6));
   if(hi)limb([[.335,.880,.490,.014],[.336,.830,.500,.018]],...bright,pick(9,6,4,4),1);});
  if(hi)rod([[-.460,.830,.500],[-.335,.872,.490],[0,.878,.480],[.335,.872,.490],[.460,.830,.500]],.0140,...bright,pick(10,7,5,4));
  // ==== the radiator: a tall bright shell between the wings, barred across ====
  {const hull=(k,n=pick(8,5,3,2))=>{const w=.225-k,b=.470+k,t=1.165-k,r=.080-k*.5;return [[0,b],[w*.90,b],[w*.90,b+.02],...K(3,b+.02,t-r).slice(1,-1).map(y=>[w*mix(.90,1,(y-b)/(t-b)),y]),...range(n,q=>[w-r+r*Math.cos(q*Math.PI/2),t-r+r*Math.sin(q*Math.PI/2)]),[0,t+.012]];},at=([x,y],l)=>z([x,y,.500+(y-.47)*.030-.010*(1-(x/.2)**2)+l]);
   twin(()=>{
    face([hull(0).map(p=>at(p,.090)),hull(0).map(p=>at(p,.014)),hull(.008).map(p=>at(p,0)),hull(.026).map(p=>at(p,0)),hull(.032).map(p=>at(p,.030))].filter((_,i)=>hi||i%2===0),...bright,[.6,.6,-.6]);
    const r=hull(.030);face([r.map(p=>at(p,.026)),r.map(()=>at([0,.82],.026))],deep,grille,F);const q=hull(.002);face([q.map(p=>at(p,.086)),q.map(()=>at([0,.82],.086))],coal,satin,B);
    if(hi)for(let j=0;j<(close?9:5);j++){const n=close?9:5,y=.530+j*.540/(n-1),e=.194*mix(.90,1,(y-.47)/.7);face([[-.014,.010],[-.004,-.004],[.012,.018]].map(([o,l])=>K(4,0,e).map(x=>at([x,y+o-.010*(x/.2)**2],l))),...bright,F);}
   });
   drum([0,1.184,.570],'y',[[.036,-.01],[.036,.012],[.020,.020],[.016,.040],[.030,.050],[.030,.072],[.0005,.086]],...bright,pick(18,12,7,5));}

  // ==== inside: floor, a bench, the wheel; behind it the takings ====
  face([1.32,van?2.72:2.40].map(d=>[-1,0,1].map(s=>z([s*(sideX(d,.4)-.030),.360,d]))),dusk,pile,U);if(van){face([2.72,3.35].map(d=>[-1,0,1].map(s=>z([s*.400,.590,d]))),dusk,pile,U);face([.36,.590].map(y=>[-.55,.55].map(x=>z([x,y,2.720]))),dusk,pile,F);
   twin(()=>{if(hi)face([[2.72,.590],[2.74,.870],[3.33,.870],[3.35,.590]].map(([d,y])=>[.398,.570].map(x=>z([x,y,d]))),dusk,pile,U);});}
  if(hi){const v0=g.n;
   form(0,[[2.080,1.02,.300,.560],[2.110,1.08,.300,.600],[2.500,1.08,.300,.580],[2.540,1.02,.300,.570]],wine,hide,{e:9,seg:20});form(0,[[2.500,1.00,.540,1.060],[2.530,1.06,.530,1.100],[2.600,1.06,.530,1.100],[2.630,1.00,.550,1.070]],wine,hide,{e:9,seg:20});
   if(close)for(let j=0;j<=8;j++){const x=mix(-.46,.46,j/8);limb([[x,.604,2.13,.006],[x,.594,2.48,.006]],dusk,hide,5,1);limb([[x,.640,2.498,.006],[x,1.060,2.506,.006]],dusk,hide,5,1);}
   face([[.80,1.480],[.930,1.660],[.970,1.780],[.950,1.820],[.860,1.830],[.830,1.800]].map(([y,d])=>[-1,0,1].map(x=>z([x*(d<1.7?.300:.470),y,d]))),...P,[0,.5,1]);
   // (both of these were set out for a lower car whose cab began further back)
   {const o=turned(z([-.260,.975,1.990]),[0,.42,.91]),v=g.n;spin(g,(r,_,a)=>o(.165+.011*Math.cos(r*2*Math.PI),.011*Math.sin(r*2*Math.PI),a),range(pick(6,4,4,4),t=>[t,0]),pick(32,18,9,8),ink,gloss);
    for(let k=0;k<4;k++){const a=k*Math.PI/2+.4;g.tube([o(.02,-.02,a),o(.160,0,a)],.007,.007,{sides:5,c:bright[0],m:plated,up:[0,1,0]});}for(let i=v;i<g.n;i++){const k=i*17;g.v[k+13]=-.260;g.v[k+14]=.975;g.v[k+15]=dz(1.990);g.v[k+16]=3;}
    g.tube([o(0,-.01,0),z([-.260,.82,1.700])],.015,.015,{sides:7,c:ink,m:gloss,up:[1,0,0]});}
   if(close)for(const x of [-.36,-.26,-.16])spin(g,turned(z([x,.905,1.826]),[0,0,1]),[[.032,0],[.032,.008],[.025,.010],[.0005,.006]],16,...bright);
   const shift=(a,y,d)=>{for(let i=a;i<g.n;i++){const v=i*17;g.v[v+1]+=y;g.v[v+2]+=d;if(g.v[v+16]===3){g.v[v+14]+=y;g.v[v+15]+=d;}}};shift(v0,.090,van?-.130:-.200);
   if(van){const v1=g.n;
   // two slatted crates of bottles, a fiddle case, sacks of coins
   for(const [x,d] of [[-.215,3.300],[.200,3.420]]){for(let j=0;j<3;j++){const y=.490+j*.090;for(const s of [-1,1]){crate([x-.170,x+.170,y,y+.060,d+s*.170-.008,d+s*.170+.008],oak,timber,.003);crate([x+s*.165-.008,x+s*.165+.008,y,y+.060,d-.170,d+.170],oak,timber,.003);}}
    crate([x-.165,x+.165,.458,.470,d-.165,d+.165],oak.map(v=>v*.7),timber,.003);for(const s of [-1,1])for(const e of [-1,1])crate([x+s*.150-.012,x+s*.150+.012,.458,.735,d+e*.150-.012,d+e*.150+.012],oak.map(v=>v*.8),timber,.003);
    if(close)for(let i=0;i<9;i++){const u=x+(i%3-1)*.095,v=d+(Math.floor(i/3)-1)*.095;drum([u,.470,v],'y',[[.0005,0],[.036,.002],[.038,.150],[.030,.190],[.014,.220],[.013,.290],[.016,.292],[.016,.304],[.0005,.306]],i%2?green:[.22,.10,.020],gloss,pick(12,8,5,4));if(hero)drum([u,.470,v],'y',[[.0145,.272],[.0170,.276],[.0170,.306],[.0005,.309]],gold,plated,8);}}
   form(-.020,[[2.760,.10,.690,.760],[2.775,.17,.680,.776],[2.900,.17,.680,.776],[2.985,.10,.680,.776],[3.050,.10,.680,.776],[3.120,.14,.680,.776],[3.150,.08,.690,.764]].map(([d,w,b,t])=>[d,w*1.3,b-.225,t-.200]),leather,hide,{e:3,seg:20});
   shift(v1,.138,-.270);}
  }

  // ==== the pickup's bed: framed sides, a rolled rail, boards on its floor, a bunk, a stove and a lantern for when the house is up ====
  if(!van){const [b0,b1,top,low]=BED,bx=(d,y,l=0)=>z([.598-.014*unit((top-y)/.6)**2+l,y,d]);
   twin(()=>{const ds=[...K(pick(4,3,2,1),b0,HUB[0]-OPEN),...K(pick(16,10,5,3),-1.5,1.5).map(a=>HUB[0]+OPEN*Math.sin(a)),...K(pick(4,3,2,1),HUB[0]+OPEN,b1)],h=d=>Math.max(.560,HEM(d)*(Math.abs(d-HUB[0])<OPEN?1:0));
    face(K(pick(6,4,2,1),0,1).map(t=>ds.map(d=>bx(d,mix(top,h(d),t)))),...P,O);
    face([top,low].map(y=>K(3,b0,b1).map(d=>bx(d,y,-.034))),...P,I);face([.034,0].map(l=>[b0,b1].map(d=>bx(d,top,-l))),...P,U);
    limb(K(4,b0,b1).map(d=>[.606,top+.004,d,.020]),...P,pick(10,7,5,4),1);for(const d of [b0,b1])face([top,.560].map(y=>[bx(d,y),bx(d,y,-.034)]),...P,d===b0?F:B);
    if(hi)for(const [a,e] of [[2.500,2.720],[2.800,3.560],[3.640,3.850]])bead((d,y,l)=>bx(d,y,l),loop(full(rounded([a,e,a>2.79&&a<3?1.010:.700,1.080],.024,R))),.0070,.0070,...P,O);
    // (the inner halves of the wells)
    face([[Z-.46,low],[Z-.40,.900],[Z+.40,.900],[Z+.46,low]].map(([d,y])=>[.400,.566].map(x=>z([x,y,d]))),...P,U);face([low,.900].map(y=>[Z-.42,Z+.42].map(d=>z([.400,y,d]))),...P,I);});
   face([b0,b1].map(d=>[-.566,.566].map(x=>z([x,low,d]))),plank,timber,U);if(close)for(let j=-4;j<5;j++)rod([[j*.118,low+.003,b0+.02],[j*.118,low+.003,b1-.02]],.0050,...bright,4);
   face([top,low-.12].map(y=>[-.584,.584].map(x=>z([x,y,b1]))),...P,B);face([top,low].map(y=>[-.566,.566].map(x=>z([x,y,b1-.030]))),...P,F);face([0,.030].map(o=>[-.584,.584].map(x=>z([x,top,b1-o]))),...P,U);face([top,low].map(y=>[-.566,.566].map(x=>z([x,y,b0]))),...P,B);
   if(hi){bead((x,y,l)=>z([x,y,b1+l]),loop(full(rounded([-.500,.500,.720,1.070],.024,R))),.0070,.0070,...P,B);
    form(-.270,[[2.560,.44,low,.900],[2.580,.50,low,.930],[3.560,.50,low,.930],[3.580,.44,low,.900]],[.46,.10,.050],pile,{e:9,seg:18});form(-.270,[[2.580,.34,.925,.985],[2.610,.40,.920,1.010],[2.760,.40,.920,1.010],[2.790,.34,.925,.985]],[.70,.66,.56],pile,{e:4,seg:16});
    if(close)for(let j=0;j<4;j++)crate([-.522,-.018,.9315,.9360,2.90+j*.16,2.96+j*.16],yolk,pile,.002);
    drum([.250,low,2.680],'y',[[.110,0],[.110,.020],[.100,.030],[.112,.150],[.104,.240],[.060,.262],[.040,.270],[.040,.330],[.0005,.332]],ink,satin,pick(24,14,8,6));if(close)crate([.200,.300,low+.080,low+.170,2.560,2.580],[.62,.10,.010],gloss,.004);
    drum([.290,low,3.300],'y',[[.050,0],[.052,.016],[.030,.024],[.030,.030]],...bright,14);drum([.290,low+.030,3.300],'y',[[.030,0],[.042,.040],[.026,.100]],clear,LENS,14);drum([.290,low+.130,3.300],'y',[[.034,0],[.020,.030],[.0005,.036]],...bright,14);}}

  // The house: walls of upright boards under a gabled roof of shingles, a window with shutters on each side, a door at the back.
  function house(){
   const [a,b,y0,y1,yr]=HOUSE,x1=.590,over=.075,wall=x=>mix(yr,y1,Math.abs(x)/x1)-.030,RD=[red,timber];
   twin(()=>{
    const h=[2.920,3.300,1.330,1.640],side=(d,y,l=0)=>z([x1+l,y,d]);
    if(hi){const w=window(side,[a,b,y0,y1],h,.004);face(w.panel,...RD,O);face([w.grow(0,0),w.grow(0,-.030)],...RD,O);}else face([y0,y1].map(y=>[a,b].map(d=>side(d,y))),...RD,O);
    face([y0,y1].map(y=>[a,b].map(d=>side(d,y,-.024))),plank,timber,I);
    if(close)for(let j=0;j<pick(27,18,1,1);j++){const d=mix(a+.02,b-.02,j/pick(26,17,1,1)),gap=d>h[0]-.17&&d<h[1]+.17;for(const [p,q] of gap?[[y0,h[2]-.03],[h[3]+.03,y1]]:[[y0,y1]])face([-.0035,.0035].map(o=>[p,q].map(y=>side(d+o,y,.0015))),plank,satin,O);}
    // the window: a frame, a cross in it, a shutter of slats each side
    face([h[2],h[3]].map(y=>[h[0],h[1]].map(d=>side(d,y,hi?-.020:.004))),glass,GLASS,O);
    if(hi){const bar=(d0,d1,p,q,l=.010)=>crate([x1-.012,x1+l,p,q,d0,d1],yolk,gloss,.003);bar(h[0]-.030,h[1]+.030,h[2]-.030,h[2]+.004);bar(h[0]-.030,h[1]+.030,h[3]-.004,h[3]+.030);bar(h[0]-.030,h[0]+.004,h[2],h[3]);bar(h[1]-.004,h[1]+.030,h[2],h[3]);bar((h[0]+h[1])/2-.014,(h[0]+h[1])/2+.014,h[2],h[3],.006);bar(h[0],h[1],1.471,1.499,.006);
     for(const [p,q] of [[h[0]-.165,h[0]-.034],[h[1]+.034,h[1]+.165]]){bar(p,q,h[2]-.030,h[3]+.030,.012);if(close)for(let j=0;j<pick(10,6,1,1);j++){const y=mix(h[2]+.010,h[3]-.010,j/pick(9,5,1,1));face([-.004,.004].map(o=>[p+.020,q-.020].map(d=>side(d,y+o,.0135))),[.46,.26,.010],satin,O);}}}
    else face([h[2]-.03,h[3]+.03].map(y=>[h[0]-.16,h[0]-.02,h[1]+.02,h[1]+.16].map(d=>side(d,y,.003))),yolk,gloss,O);
    // the two ends up to the gable, the roof's slope with its rows of shingles
    for(const [d,n,q] of [[a,F,0],[b,B,0],[a+.024,B,1],[b-.024,F,1]])if(hi||!q)face([0,1].map(t=>[0,x1].map(x=>z([x,mix(y0,wall(x),t),d]))),...(q?[plank,timber]:RD),n);
    if(close)for(let j=0;j<6;j++){const x=.040+j*.100;if(x>.23)face([-.0035,.0035].map(o=>[y0,wall(x)].map(y=>z([x+o,y,b+.0015]))),plank,satin,B);}
    const slope=(x,l=0)=>mix(yr,y1,x/x1)+l,X=x1+.085,rows=pick(7,5,3,1);
    for(let j=0;j<rows;j++){const u0=X*j/rows,u1=X*(j+1)/rows+.006,n=pick(20,12,1,1);
     face([[u0,.004],[u1,.022],[u1,.004]].map(([x,l],i)=>range(n*(close?2:1),t=>{const c=Math.round(t*n*2),w=close&&c%2?.004:0;return z([Math.min(X,x),slope(x,l+w*(i===1?1:0)),mix(a-over,b+over,t)]);})),shingle.map(v=>v*(j%2?.86:1)),timber,U);}
    face([a-over,b+over].map(d=>[0,X].map(x=>z([x,slope(x,-.022),d]))),plank,timber,D);for(const [d,n] of [[a-over,F],[b+over,B]])face([-.022,.012].map(l=>[0,X].map(x=>z([x,slope(x,l),d]))),shingle,timber,n);
   });
   if(hi)limb([[0,yr+.010,a-over,.016],[0,yr+.010,b+over,.016]],shingle,timber,6,1);
   // the door: a yellow leaf with a square light in it, a knob, three straps
   {const d=b+.002,box=(x0,x1,p,q,l,c=yolk,m=gloss)=>crate([x0,x1,p,q,d-.01,d+l],c,m,.004);box(-.200,.200,y0+.010,1.800,.014);if(hi){box(-.110,.110,1.460,1.700,.020);face([1.480,1.680].map(y=>[-.090,.090].map(x=>z([x,y,d+.0215]))),glass,GLASS,B);box(-.008,.008,1.480,1.680,.024);box(-.090,.090,1.572,1.588,.024);
     for(const x of [-.215,.200])box(x,x+.015,y0+.010,1.815,.022,plank,timber);box(-.215,.215,1.800,1.815,.022,plank,timber);drum([.160,1.380,d+.030],'z',[[.010,-.02],[.010,0],[.020,.006],[.020,.018],[.0005,.026]],...bright,12);}}
   if(hi)twin(()=>drum([.420,PIN[0]-.030,PIN[1]+.016],'x',[[.0005,-.060],[.014,-.058],[.014,.058],[.0005,.060]],...bright,pick(12,8,5,4)));
  }

  const mark=g.n;
  if(!van){house();ctx.frame=[mark,g.n];return;}
  // ==== everything from here on is the gate: a slit of glass in its upper half, ====
  twin(()=>{
   const X=GATE-.004,y0=G0+.004,y1=G1,h=[-1,.300,1.320,1.590],hole=(o,l)=>{const r=.026+o*.7,u=h[1]+o,a=h[2]-o,b=h[3]+o;return [[0,a],...range(R,t=>[u-r+r*Math.sin(t*Math.PI/2),a+r-r*Math.cos(t*Math.PI/2)]),...range(R,t=>[u-r+r*Math.cos(t*Math.PI/2),b-r+r*Math.sin(t*Math.PI/2)]),[0,b]].map(([x,y])=>back(x,y,l+.002));};
   const S=K(pick(24,5,2,1),0,X),lay=(x,y,l)=>back(x,y,l+.002),n=2*(R+1);
   face(K(pick(18,4,2,1),y0,BELT).map(y=>S.map(x=>lay(x,y,0))),...P,B);
   const rim=[[0,BELT],...range(n-1,q=>q<.25?[mix(h[1]*.9,X,q*4),BELT]:q<.75?[X,mix(BELT,y1,(q-.25)*2)]:[mix(X,h[1]*.9,(q-.75)*4),y1]),[0,y1]].map(([x,y])=>lay(x,y,0));
   if(hi)face([rim,hole(.040,0),hole(.034,-.010),hole(.004,-.010),hole(0,-.030)],...P,B);else face([BELT,y1].map(y=>[0,X].map(x=>lay(x,y,0))),...P,B);
   face(K(6,0,h[1]+.01).map(x=>K(3,h[2]-.01,h[3]+.01).map(y=>back(x,y,hi?-.018:.008))),glass,GLASS,B);
   if(hi){bead(lay,K(5,0,X-.02).map(x=>[x,BELT+.004]),.008,.008,...P,B);
    face([y0,BELT+.02].map(y=>S.map(x=>back(x,y,-.034))),wine,hide,F);face([hole(0,-.030),hole(.075,-.034)],wine,hide,F);
    face([0,-.036].map(l=>[y0,BELT,y1].map(y=>back(X,y,l+.002))),...P,O);for(const [y,q] of [[y0,D],[y1,U]])face([0,-.036].map(l=>S.map(x=>back(x,y,l+.002))),...P,q);
    drum([.300,PIN[0]+.010,BACK(PIN[0])+.016],'x',[[.0005,-.050],[.011,-.048],[.011,.048],[.0005,.050]],...bright,pick(12,8,5,4));}
  });
  if(hi)rod([[.330,1.130,BACK()+.012],[.334,1.130,BACK()+.044],[.420,1.130,BACK()+.042],[.424,1.130,BACK()+.010]],.0090,...bright,pick(9,6,4,4));
  ctx.frame=[mark,g.n];
  if(hi){const card=(u,v,l)=>z([u,.780+v,BACK()+.020+l]);face([-.040,.040].map(v=>[-.115,.115].map(u=>card(u,v,.002))),[.012,.012,.014],enamel,B);if(close)letters(g,card,'AOK 29',0,0,.176,.044,[.86,.86,.84],enamel,{lift:.004,pen:.20,gap:1.35});}
 };
 return {aok:ctx=>build(ctx,0),pickup29:ctx=>build(ctx,1)};
}

export function openers09u(){
 // The gate lifts about the hinges at its top; the house tips back over the tail.
 const turn=k=>({g,G,frame:[a,b]})=>{for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=PINS[k][0];g.v[o+15]=G.z0+PINS[k][1];g.v[o+16]=7.5;}};
 return {aok:turn(0),pickup29:turn(1)};
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES09U,wheels:WHEELS09U,features:features09u,openers:openers09u};
