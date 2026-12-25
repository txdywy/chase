// A gangster's hot rod, one of the 2012 Red Line Club releases, in the form of road12h.js: a black delivery saloon with its roof
// chopped down to a slit, long wings that sweep back into the running boards with bright spats behind the front wheels, two
// scoops on a blower through the bonnet. The gate at the back lifts over the loot.
// From photographs of the casting and the drawing on its card; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=3';
import {sidewall} from './road26b.js?v=2';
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

// Distances run back from the tips of the front wings. Axles; the radiator; the cowl; the front of the cab; the back; the end of the wings.
const A=.424,Z=A+2.700,NOSE=.300,DASH=1.400,FRONT=1.700,END=3.780;
const FOOT=.262,BELT=.925,EAVE=1.372,BACK=y=>3.650+.095*unit((y-.45)/.85);
const WIDE=d=>flow([[NOSE,.205],[.70,.320],[1.10,.420],[DASH,.490],[1.60,.545],[2.00,.585],[2.60,.605],[3.20,.605],[3.76,.585]],d);
const sideX=(d,y)=>WIDE(d)-(y>BELT?.046*(y-BELT)/(EAVE-BELT):.018*unit((BELT-y)/.60)**2);
const HUB=[Z,.350],OPEN=.446,WING=.606,HEM=d=>Math.max(d>Z?mix(FOOT,.400,unit((d-Z)/.6)):FOOT,Math.abs(d-HUB[0])<OPEN?HUB[1]+Math.sqrt(OPEN*OPEN-(d-HUB[0])**2):0);
const DOOR=[1.745,2.720],PIN=[1.336,3.748],GATE=.455,G0=.470,G1=1.330;
// The roof: how far out its edge is, and its height at fraction k of that; a low brow over the screen.
const R0=FRONT+.020,R1=3.755,SPAN=d=>sideX(d,EAVE)+.004-.030*smooth((d-3.60)/.155);
const roof=(d,k,l=0)=>[SPAN(d)*k,EAVE-.004+(.076-.030*(1-smooth((d-R0)/.30))-.030*smooth((d-3.50)/.25))*Math.max(0,1-Math.abs(k)**3)**.5+l,d-.030*(1-k*k)*(1-smooth((d-R0)/.30))];

export const SHAPES12Q={
 mobster:{
  // (the skin of the shared body is dropped again in features12q: every panel of this one is its own)
  front:A,length:END,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.16,
  shoulder:[.030,.025],sill:FOOT,flare:[0,.5,.6],sidewall:[.004,.004],
  arches:[[.05,.2,0,1],[.05,.2,0,1]],
  body:[[0,.800,.790,.400],[DASH,.920,.910,.480],[2.40,.925,.915,.600],[END,.925,.915,.580]],
  nose:[[.30,.01],[.50,0],[.78,.004]],tail:[[.30,.01],[.50,0],[.91,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[1.720,.52],top:[1.750,.50,1.300],bow:0,bare:true},a:1.720,b:1.760,c:3.500,d:3.700,base:.580,roof:.550,door:2.660,quarter:3.60,frit:.5},
  seat:2.300,trimming:['#5a0c12','#38080c'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,FOOT),floor:()=>FOOT,
 },
};
export const WHEELS12Q={
 // five bright wedges over a dark well
 mobster:{count:5,width:.0340,lip:.018,twist:0,caliper:'#1c1d20',dish:.012,polished:true,hub:true,taper:[.45,.85,1.55,2.40],cap:'#d9dcdf',
  front:{count:5,width:.0320,lip:.018,twist:0,caliper:'#1c1d20',dish:.012,polished:true,hub:true,taper:[.45,.85,1.55,2.40],cap:'#d9dcdf'}},
};

export function features12q(kit){
 const {C,GLASS,LIGHT,LENS,METAL,glass,rubber,enamel,grille,tint,grid}=kit;
 const {shop,letters,spin,turned}=clubTools(kit),{hoop}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.50,.03,.10),pile=C(.80,.02,.05),plated=C(.13,.92,.50),brushed=C(.30,.80,.35),timber=C(.40,.12,.25),deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026];
 const wine=[.17,.008,.014],dusk=[.07,.005,.008],oak=[.34,.18,.070],straw=[.50,.34,.13],leather=[.12,.045,.018],green=[.10,.26,.10],gold=[.80,.54,.14],scarlet=[.86,.070,.034],pink=[.90,.40,.62],clear=[.80,.83,.86],bright=[[.78,.78,.79],plated],dull=[[.52,.53,.55],brushed];
 return {
 mobster(ctx){
  const {g,G,hero,close,hi,paint,PAINT,dz,twin}=ctx,{rod,drum}=shop(ctx),P=[paint,PAINT],face=facing(g,grid),shut=tint(paint,.10);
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

  // ==== the frame, the axles, the red words and lines on the tyres ====
  twin(()=>{
   limb([[.250,.330,.340,.030],[.300,.290,.80,.036],[.340,.250,1.40,.036],[.350,.250,2.40,.036],[.350,.420,2.80,.036],[.360,.470,3.12,.034],[.360,.420,3.60,.032]],coal,satin,pick(9,6,4,4));
   if(hi)limb([[.560,.262,A+.02,.016],[.440,.260,.90,.018],[.340,.250,1.34,.020]],...dull,pick(9,6,4,4),1);
  });
  rod([[-.680,G.rF,A],[-.40,G.rF,A],[-.24,.250,A],[.24,.250,A],[.40,G.rF,A],[.680,G.rF,A]],.024,...bright,pick(10,7,5,4));
  rod([[-.66,G.rR,Z],[.66,G.rR,Z]],.044,kit.grey,METAL,pick(12,8,5,4));drum([0,G.rR,Z],'z',[[.0005,-.150],[.060,-.150],[.080,-.100],[.130,-.060],[.130,.050],[.100,.100],[.0005,.110]],...bright,pick(20,12,7,5));
  crate([-.56,.56,.250,.274,1.420,2.660],ink,satin);
  for(const k of [0,1]){const q=k?G.rR:G.rF;hoop(ctx,k,[[q-.030,.0010],[q-.032,.0060],[q-.040,.0060],[q-.042,.0010]],scarlet,enamel);}
  if(close)for(const k of [0,1])sidewall(ctx,letters,'NIGHT OWL',k,{c:scarlet,m:enamel,arc:1.10,h:k?.038:.032,at:.050});

  // ==== wings and running boards ====
  // the front wing down its middle [distance, height], where it starts and ends across the car
  const RUN=[[.004,.350],[0,.470],[.030,.590],[.100,.670],[.200,.718],[.330,.746],[.474,.758],[.620,.748],[.773,.716],[.950,.658],[1.110,.590],[1.280,.502],[1.450,.408],[1.600,.330],[1.730,.280],[1.860,.262],[2.660,.262]];
  const spine=(()=>{const L=RUN.length-1,k=pick(3,2,1,1),o=[];for(let i=0;i<L;i++)for(let j=0;j<(i===L-1?1:k);j++){const t=j/k,[p,q,r,s]=[RUN[Math.max(0,i-1)],RUN[i],RUN[i+1],RUN[Math.min(L,i+2)]];o.push([0,1].map(n=>.5*(2*q[n]+(r[n]-p[n])*t+(2*p[n]-5*q[n]+4*r[n]-s[n])*t*t+(3*q[n]-p[n]-3*r[n]+s[n])*t**3)));}o.push(RUN[L]);return o;})();
  const nrm=i=>{const a=spine[Math.max(0,i-1)],b=spine[Math.min(spine.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return [-(b[1]-a[1])/l,(b[0]-a[0])/l];};
  const inX=d=>flow([[0,.420],[.20,.330],[.45,.225],[.80,.310],[1.20,.410],[1.55,.500],[1.90,.555],[2.66,.585]],d),outX=d=>flow([[0,.780],[.08,.835],[.25,.885],[.50,.905],[1.10,.895],[1.80,.865],[2.66,.865]],d);
  twin(()=>{
   const T=(hi?[[0,-.060],[.05,-.028],[.14,-.004],[.30,.016],[.50,.024],[.68,.018],[.82,.000],[.92,-.026],[.98,-.058],[1,-.092],[.985,-.100]]:[[0,-.050],[.40,.022],[.80,.002],[1,-.092]]).filter((_,i)=>close||!hi||i%2===0);
   const flat=d=>1-.80*smooth((d-1.35)/.45); // (the boards are flatter than the wings)
   const skin=(l,q)=>spine.map(([d,y],i)=>{const n=nrm(i),r=l*flat(d)*(y<.60&&d<.05?.55:1);return z([mix(inX(d),outX(d),q),y+n[1]*r,d+n[0]*r]);});
   face(T.map(([q,l])=>skin(l,q)),...P,[.2,1,-.2]);
   if(hi){face(T.map(([q,l])=>skin(l-.013,mix(.012,.978,q))),ink,satin,[0,-1,.1]);face([0,1].map(k=>T.map(([q,l])=>skin(l-k*.013,q)[0])),...P,D);
    if(close)for(let j=0;j<6;j++)face([-.006,.006].map(o=>K(6,1.90,2.600).map(d=>z([.640+j*.034+o,.262+.0060,d]))),ink,rubber,U);}
   // a square lamp let into the face of the wing, its bright frame and its two bars
   const lamp=(x,y,l)=>{let i=0;while(i<spine.length-2&&spine[i+1][1]<y)i++;const [a,b]=[spine[i],spine[i+1]],t=unit((y-a[1])/(b[1]-a[1]));return z([x,y,mix(a[0],b[0],t)-.014-l]);};
   if(hi){face([[.560,.360,.750,.510,.014],[.572,.372,.738,.498,.016]].map(([a,b,c,d,l])=>loop(full(rounded([a,c,b,d],.018,R))).map(([x,y])=>lamp(x,y,l))),...bright,F);const r=loop(full(rounded([.572,.738,.372,.498],.014,R)));face([r.map(([x,y])=>lamp(x,y,.012)),r.map(([x,y])=>lamp(mix(x,.655,.5),mix(y,.435,.5),.018)),r.map(()=>lamp(.655,.435,.022))],clear,LENS,F);
    if(close)for(const x of [.625,.685])face([-.004,.004].map(o=>[.378,.492].map(y=>lamp(x+o,y,.026))),...bright,F);}
   else face([.365,.505].map(y=>[.565,.745].map(x=>lamp(x,y,.008))),clear,LENS,F);
   // the bright spat behind the front wheel: it hangs from the edge of the wing and runs out to a point on the board
   {const crest=d=>flow(RUN.slice(5),d)-.090,n=pick(16,9,5,3),m=pick(8,5,3,2),bow=s=>.060*Math.sin(Math.PI*s*.9);
    const at=(t,s,l=0)=>{const u=t,top=[mix(.735,1.690,u),0],bot=[mix(.850,1.690,u),mix(.150,.176,u)];top[1]=Math.max(bot[1]+.030,crest(top[0]));const d=mix(bot[0],top[0],s)-bow(s)*(1-u)*.5;return z([outX(d)-.052+.044*(1-s)**1.4+.010*Math.sin(Math.PI*s)*(1-u)+l,mix(bot[1],top[1],s),d]);};
    face(K(n,0,1).map(t=>K(m,0,1).map(s=>at(t,s))),...bright,O);
    if(hi){face(K(n,0,1).map(t=>K(m,0,1).map(s=>at(t,s,-.014))),ink,satin,I);face([0,-.014].map(l=>K(m,0,1).map(s=>at(0,s,l))),...bright,F);face([0,-.014].map(l=>K(n,0,1).map(t=>at(t,0,l))),...bright,D);}
    if(close)limb(K(n,0,1).map(t=>{const p=at(t,0,.002);return [p[0],p[1],p[2]-dz(0),.0075];}),...bright,6,1);}
   // the wing over the rear wheel, from the end of the board round to its own tail
   const as=K(pick(34,16,10,6),-1.700,1.640),ring=(r,x)=>as.map(a=>{const taper=1-.12*smooth((a-1.10)/.50);return z([x>.64?mix(.64,x,taper):x,HUB[1]+r*Math.cos(a),HUB[0]+r*Math.sin(a)]);});
   const W=[[.576,WING-.024],[.606,WING-.006],[.660,WING+.006],[.720,WING+.010],[.780,WING+.002],[.832,WING-.020],[.866,WING-.050],[.880,WING-.084],[.878,WING-.110],[.864,WING-.116]].filter((_,i)=>hi||i%3===0);
   face(W.map(([x,r])=>ring(r,x)),...P,[.2,1,0]);
   if(hi){face([[.576,OPEN-.004],[.740,WING-.040],[.830,WING-.060],[.864,WING-.116]].map(([x,r])=>ring(r,x)),ink,satin,D);
    for(const [a,n] of [[1.640,[0,-1,.2]],[-1.700,[0,-1,-.2]]])face([0,1].map(k=>W.map(([x,r])=>{const q=r-k*.020;return z([mix(.64,x,x>.64&&a>0?.88:1),HUB[1]+q*Math.cos(a),HUB[0]+q*Math.sin(a)]);})),...P,n);}
   // one straight pipe under each board
   limb([[.560,.170,1.300,.028],[.700,.168,1.560,.030],[.800,.170,1.760,.030],[.806,.172,2.300,.030],[.806,.176,2.700,.030]],...bright,pick(16,9,6,4));
   if(hi)drum([.806,.176,2.700],'z',[[.029,-.02],[.037,-.012],[.039,.004],[.036,.012],[.028,.008],[.024,-.04],[.0005,-.05]],...bright,pick(22,12,7,5));
  });

  // ==== the flanks: one skin from the cowl to the back, hollowed over the rear wheel ====
  const arc=K(pick(18,11,6,4),-Math.PI/2,Math.PI/2-.35).map(a=>HUB[0]+OPEN*Math.sin(a)),tail=y=>BACK(y);
  twin(()=>{
   const ds=[...K(pick(8,5,3,1),DASH,HUB[0]-OPEN),...arc,...K(pick(4,3,1,1),arc.at(-1),1)].slice(0,-(pick(4,3,1,1))-1);
   const end=K(pick(4,3,1,1),0,1).slice(1),rows=K(pick(8,5,3,1),0,1).map(t=>[...ds.map(d=>flank(d,mix(BELT,HEM(d),t))),...end.map(e=>{const d0=arc.at(-1),y=mix(BELT,mix(HEM(d0),HEM(3.65),e),t);return flank(mix(d0,tail(y),e),y);})]);
   face(rows,...P,O);
   if(hi){// (its inner face, the lower edge at the tail, the well round the wheel)
    face(K(pick(16,10,6,3),FRONT,3.700).map(d=>[Math.max(.30,HEM(d)+.012),.70,BELT].map(y=>z([sideX(d,y)-.030,y,Math.min(d,tail(y)-.02)]))),dusk,hide,I);}
   const r=OPEN+.004;face([.400,.600].map(x=>K(pick(18,11,6,3),-1.60,1.60).map(a=>z([x,HUB[1]+r*Math.cos(a),HUB[0]+r*Math.sin(a)]))),ink,satin,D);
   for(const [x,n] of [[.400,O],[.398,I]])if(hi||n===O)face([0,1].map(k=>K(pick(18,11,6,3),-1.60,1.60).map(a=>z([x,k?HUB[1]+r*Math.cos(a):.300,HUB[0]+r*Math.sin(a)]))),ink,satin,n);
   // the upper half: a slit of glass in a stepped frame, a blind panel behind it
   const h=[1.905,2.600,1.075,1.250],w=window(flank,[FRONT,DOOR[1],BELT,EAVE],h,.026),lift=(k,l)=>w.grow(k,l);
   if(hi){face(w.panel.map((r,i)=>i?w.grow(.082,0):r),...P,O);face([w.grow(.082,0),w.grow(.074,-.012),w.grow(.020,-.014),w.grow(.012,-.008),w.grow(.003,-.008),w.grow(0,-.030)].filter((_,j)=>close||j%2===1||j===0),...P,O);}
   else face([BELT,EAVE].map(y=>[FRONT,DOOR[1]].map(d=>flank(d,y))),...P,O);
   glaze(flank,h,O,hi?-.024:.005);void lift;
   const us=K(pick(8,5,3,1),0,1),vs=K(pick(5,3,2,1),0,1);
   face(vs.map(v=>us.map(u=>{const y=mix(BELT,EAVE,v);return flank(mix(DOOR[1],tail(y),u),y);})),...P,O);
   if(hi)face(vs.map(v=>us.map(u=>{const y=mix(BELT,EAVE,v);return flank(mix(DOOR[1],tail(y)-.02,u),y,-.028);})),dusk,hide,I);
   // the bead along the waist, the lines of the door, its hinges and handle
   const line=(pts,w=.0042)=>bead(flank,pts,w,.0014,shut,satin,O);
   if(hi){bead(flank,K(pick(24,14,6,2),DASH+.02,3.690).map(d=>[d,BELT+.004]),.008,.008,...P,O);
    line(K(8,EAVE-.012,.300).map(y=>[DOOR[0],y]));line(K(8,EAVE-.012,.300).map(y=>[DOOR[1],Math.max(y,wingTop(DOOR[1])+.006)]).filter((p,i,a)=>!i||p[1]<a[i-1][1]-1e-4));line([[DOOR[0],.300],[2.2,.300],[2.500,.300]]);line(K(5,BELT-.01,.44).map(y=>[DASH+.006,y]));}
   if(close){const p=flank(2.610,.860,.010);drum([p[0],.860,2.610],'x',[[.017,-.004],[.017,.008],[.008,.012],[.008,.028]],...bright,10);rod([[p[0]+.026,.860,2.618],[p[0]+.028,.860,2.560],[p[0]+.020,.854,2.516]],.0072,...bright,7);
    for(const y of [.420,.800,1.180])drum([sideX(DOOR[0],y)+.010,y,DOOR[0]-.004],'y',[[.0005,-.024],[.010,-.022],[.010,.022],[.0005,.024]],...bright,8);}
   // the back, outside the gate
   const X=y=>sideX(3.72,y);
   face([.330,.62,BELT,1.15,EAVE].map(y=>[GATE,mix(GATE,X(y),.6),X(y)].map(x=>back(x,y))),...P,B);
   if(hi){face([0,.040].map(o=>[G0,.9,EAVE].map(y=>back(GATE,y,-o))),...P,I);face([G0,.9,EAVE].map(y=>[GATE,X(y)-.028].map(x=>back(x,y,-.040))),dusk,hide,F);}
   face([.300,.400,G0].map(y=>[0,.24,GATE].map(x=>back(x,y))),...P,B);if(hi)face([0,.040].map(o=>[0,GATE].map(x=>back(x,G0,-o))),...P,U);
   face([G1+.004,1.392].map(y=>[0,.24,GATE].map(x=>back(x,Math.min(y,EAVE),y>EAVE?-.004:0)).map((p,i)=>[p[0],y,p[2]])),...P,B);
   // round lamps on the tail of each wing, a plain bar between the wings
   {const o=[.720,.600,3.735];limb([[.700,.620,3.640,.012],[.715,.602,3.700,.014]],...bright,pick(9,6,4,4),1);drum(o,'z',hi?[[.0005,-.045],[.028,-.040],[.048,-.012],[.052,.020],[.044,.032]]:[[.03,-.04],[.052,.026]],...bright,pick(26,16,9,6));drum(o,'z',[[.046,.024],[.030,.042],[.0005,.048]],scarlet,LIGHT,pick(24,14,8,6));}
   if(hi)limb([[0,.300,3.760,.022],[.330,.300,3.755,.022],[.520,.300,3.720,.020]],...bright,pick(10,7,5,4),1);
  });
  function wingTop(d){return Math.abs(d-HUB[0])<WING?HUB[1]+Math.sqrt(WING**2-(d-HUB[0])**2):0;}

  // ==== bonnet, cowl, screen and roof ====
  const lid=(d,t,l=0)=>{const w=WIDE(d),top=mix(.905,.956,smooth((d-NOSE)/1.2))+.022*smooth((d-DASH)/.30),a=unit(t)*Math.PI/2;return [w*Math.sin(a)**.62+l*Math.sin(a),top-.130*(1-Math.max(0,Math.cos(a))**.80)+l*Math.cos(a),d];};
  twin(()=>{
   const xs=K(pick(12,8,5,3),0,1),cs=K(pick(14,9,5,2),NOSE+.030,FRONT+.030);
   face(cs.map(d=>xs.map(t=>z(lid(d,t)))),...P,[.3,1,0]);
   // its sides down behind the wings; behind the cowl they meet the waist
   face(K(pick(5,3,2,1),0,1).map(t=>cs.map(d=>{const y=mix(lid(d,1)[1],d<DASH?.330:BELT-.10,t),x=d<DASH?WIDE(d)-.010*t:Math.max(lid(d,1)[0],sideX(d,y)-.001);return z([x,y,d]);})),...P,O);
   if(hi){bead((t,q,l)=>z(lid(q,t,l)),K(pick(20,12,6,3),NOSE+.05,DASH).map(d=>[1,d]).reverse(),.010,.007,...P,O);
    bead((t,q,l)=>z(lid(q,t,l)),K(pick(16,10,6,3),0,1).map(t=>[t,DASH]),.0050,.0014,shut,satin,U);bead((t,q,l)=>z(lid(q,t,l)),K(pick(14,8,4,2),NOSE+.05,DASH).map(d=>[0,d]),.006,.007,...bright,U);
    // three long darts pressed in the side of the bonnet
    for(let j=0;j<3;j++)bead((d,y,l)=>z([WIDE(d)-.008+l,y,d]),K(6,.86+j*.03,1.350).map(d=>[d,.800-j*.045]),.010,.012,...(j===1?P:P),O);}
   // the screen between its posts
   const w=y=>sideX(FRONT,Math.max(y,BELT))-.001,sx=(x,y,l)=>z([x,y,FRONT+(y-BELT)*.050-.012*(1-(x/.56)**2)-l]),h=[1.055,1.290];
   const arcs=(o,l)=>{const r=.030,u=.440+o,v0=h[0]-o,v1=h[1]+o,q=r+o*.7,n=R;return [[0,v0],...range(n,t=>[u-q+q*Math.sin(t*Math.PI/2),v0+q-q*Math.cos(t*Math.PI/2)]),...range(n,t=>[u-q+q*Math.cos(t*Math.PI/2),v1-q+q*Math.sin(t*Math.PI/2)]),[0,v1]].map(([x,y])=>sx(x,y,l));},n=2*(R+1);
   const rim=[[0,.930],...range(n-1,t=>t<.25?[mix(.40,w(BELT),t*4),.930]:t<.75?[w(mix(BELT,EAVE,(t-.25)*2)),mix(.930,EAVE,(t-.25)*2)]:[mix(w(EAVE),.40,(t-.75)*4),EAVE]),[0,EAVE]].map(([x,y])=>sx(x,y,0));
   if(hi){face([rim,arcs(0,0),arcs(0,-.026)],...P,F);if(close)face([arcs(.022,.0005),arcs(.017,.008),arcs(.005,.008),arcs(0,0)],...bright,F);}else face([.930,EAVE].map(y=>[0,1].map(s=>sx(s*w(y),y,0))),...P,F);
   face(K(8,0,.450).map(x=>K(3,h[0]-.01,h[1]+.01).map(y=>sx(x,y,hi?-.014:.006))),glass,GLASS,F);
   face([BELT,1.10,1.25,EAVE].map(y=>[sx(w(y),y,0),flank(FRONT+.012,y)]),...P,O);
   if(close){const a=sx(.10,1.290,.012),b=sx(.30,1.120,.012);rod([a,b].map(([x,y,q])=>[x,y,q-dz(0)]),.0045,ink,satin,5);}
   const ks=K(pick(18,11,6,3),0,1);
   face([ks.map(k=>{const p=roof(R0,k);return z([p[0]*.985,p[1]-.030,p[2]+.014]);}),ks.map(k=>{const p=roof(R0,k);return z([p[0]*.995,p[1]-.012,p[2]-.004]);}),...K(pick(16,10,5,2),R0+.006,R1).map(d=>ks.map(k=>z(roof(d,k)))),ks.map(k=>{const p=roof(R1,k);return z([p[0]*.985,p[1]-.022,p[2]+.006]);})],...P,U);
   if(close)bead((q,d,l)=>z(roof(d,q,l+.001)),K(20,R0+.05,R1-.03).map(d=>[.985,d]),.010,.007,...P,U);
   if(hi)face(K(pick(8,5,3,2),R0+.03,R1-.02).map(d=>ks.map(k=>{const p=roof(d,k);return z([p[0]*.955,p[1]-.032,p[2]]);})),wine,hide,D);
  });

  // ==== the blower: a bright manifold through the bonnet, a ribbed case, two long scoops side by side ====
  {const D0=.760,D1=1.330,y0=.920;
   crate([-.175,.175,y0-.03,y0+.030,.850,1.230],...dull,.010);
   form(0,[[.835,.300,y0,1.055],[.860,.340,y0,1.075],[1.215,.340,y0,1.075],[1.240,.300,y0,1.055]],...bright,{e:3.4,seg:20});
   if(hi)twin(()=>{for(let j=0;j<4;j++){const d=.895+j*.095;limb([[.150,1.045,d,.026],[.200,1.000,d,.028],[.235,.925,d,.030]],...bright,pick(12,8,5,4),pick(3,2,1,1));}if(close)rod([[.190,1.052,.860],[.190,1.052,1.215]],.011,...bright,8);});
   crate([-.165,.165,1.070,1.100,.850,1.225],...dull,.006);
   for(const s of [-1,1]){form(s*.118,[[D0,.150,1.120,1.262],[D0+.03,.182,1.108,1.300],[D1-.07,.182,1.108,1.312],[D1-.02,.166,1.114,1.300],[D1,.120,1.130,1.270]],...bright,{e:4.2,seg:22});
    if(close)for(let j=0;j<6;j++)rod([[s*.118+(j-2.5)*.027,1.304+.004,D0+.050],[s*.118+(j-2.5)*.027,1.314,D1-.085]],.0052,...dull,5);
    // two mouths in the face of each
    if(hi)for(const k of [-1,1])drum([s*.118+k*.038,1.208,D0-.002],'z',[[.036,.020],[.036,-.006],[.030,-.008],[.028,.010],[.0005,.012]],...(close?bright:dull),pick(18,12,7,5));
    if(close)for(const k of [-1,1])drum([s*.118+k*.038,1.208,D0+.004],'z',[[.0275,-.002],[.0005,-.001]],deep,grille,16);
    else face([1.150,1.260].map(y=>[s*.118-.070,s*.118+.070].map(x=>z([x,y,D0-.004]))),deep,grille,F);}
   if(hi){drum([0,1.030,.815],'z',[[.0005,-.026],[.040,-.026],[.062,-.018],[.062,.016],[.030,.020]],...bright,pick(24,14,8,5));}}
  // ==== the radiator: a tall bright shell between the wings, barred across ====
  {const hull=(k,n=pick(8,5,3,2))=>{const w=.205-k,b=.330+k,t=.925-k,r=.070-k*.5;return [[0,b],[w*.90,b],[w*.90,b+.02],...K(3,b+.02,t-r).slice(1,-1).map(y=>[w*mix(.90,1,(y-b)/(t-b)),y]),...range(n,q=>[w-r+r*Math.cos(q*Math.PI/2),t-r+r*Math.sin(q*Math.PI/2)]),[0,t+.012]];},at=([x,y],l)=>z([x,y,.262+(y-.33)*.050-.010*(1-(x/.2)**2)+l]);
   twin(()=>{
    face([hull(0).map(p=>at(p,.090)),hull(0).map(p=>at(p,.014)),hull(.008).map(p=>at(p,0)),hull(.026).map(p=>at(p,0)),hull(.032).map(p=>at(p,.030))].filter((_,i)=>hi||i%2===0),...bright,[.6,.6,-.6]);
    const r=hull(.030);face([r.map(p=>at(p,.026)),r.map(()=>at([0,.62],.026))],deep,grille,F);const q=hull(.002);face([q.map(p=>at(p,.086)),q.map(()=>at([0,.62],.086))],coal,satin,B);
    if(hi)for(let j=0;j<(close?9:5);j++){const n=close?9:5,y=.392+j*.470/(n-1),e=.176*mix(.90,1,(y-.33)/.6);face([[-.014,.010],[-.004,-.004],[.012,.018]].map(([o,l])=>K(4,0,e).map(x=>at([x,y+o-.010*(x/.2)**2],l))),...bright,F);}
   });
   drum([0,.944,.330],'y',[[.026,-.01],[.026,.010],[.016,.016],[.008,.034],[.0005,.038]],...bright,pick(18,12,7,5));}

  // ==== inside: floor, a bench, the wheel; behind it the takings ====
  face([1.42,2.66].map(d=>[-1,0,1].map(s=>z([s*(sideX(d,.4)-.030),.290,d]))),dusk,pile,U);face([2.66,3.62].map(d=>[-1,0,1].map(s=>z([s*(d>2.7&&d<3.6?.400:.400),.452,d]))),dusk,pile,U);face([.29,.452].map(y=>[-.55,.55].map(x=>z([x,y,2.660]))),dusk,pile,F);
  twin(()=>{if(hi)face([[2.66,.452],[2.68,.800],[3.58,.800],[3.61,.452]].map(([d,y])=>[.398,.570].map(x=>z([x,y,d]))),dusk,pile,U);});
  if(hi){
   form(0,[[2.080,1.02,.300,.560],[2.110,1.08,.300,.600],[2.500,1.08,.300,.580],[2.540,1.02,.300,.570]],wine,hide,{e:9,seg:20});form(0,[[2.500,1.00,.540,1.060],[2.530,1.06,.530,1.100],[2.600,1.06,.530,1.100],[2.630,1.00,.550,1.070]],wine,hide,{e:9,seg:20});
   if(close)for(let j=0;j<=8;j++){const x=mix(-.46,.46,j/8);limb([[x,.604,2.13,.006],[x,.594,2.48,.006]],dusk,hide,5,1);limb([[x,.640,2.498,.006],[x,1.060,2.506,.006]],dusk,hide,5,1);}
   face([[.80,1.480],[.930,1.660],[.970,1.780],[.950,1.820],[.860,1.830],[.830,1.800]].map(([y,d])=>[-.50,0,.50].map(x=>z([x,y,d]))),...P,[0,.5,1]);
   {const o=turned(z([-.260,.975,1.990]),[0,.42,.91]),v=g.n;spin(g,(r,_,a)=>o(.165+.011*Math.cos(r*2*Math.PI),.011*Math.sin(r*2*Math.PI),a),range(pick(6,4,4,4),t=>[t,0]),pick(32,18,9,8),ink,gloss);
    for(let k=0;k<4;k++){const a=k*Math.PI/2+.4;g.tube([o(.02,-.02,a),o(.160,0,a)],.007,.007,{sides:5,c:bright[0],m:plated,up:[0,1,0]});}for(let i=v;i<g.n;i++){const k=i*17;g.v[k+13]=-.260;g.v[k+14]=.975;g.v[k+15]=dz(1.990);g.v[k+16]=3;}
    g.tube([o(0,-.01,0),z([-.260,.82,1.700])],.015,.015,{sides:7,c:ink,m:gloss,up:[1,0,0]});}
   if(close)for(const x of [-.36,-.26,-.16])spin(g,turned(z([x,.905,1.826]),[0,0,1]),[[.032,0],[.032,.008],[.025,.010],[.0005,.006]],16,...bright);
   // two slatted crates of bottles, a fiddle case, sacks of coins
   for(const [x,d] of [[-.215,3.300],[.200,3.420]]){for(let j=0;j<3;j++){const y=.490+j*.090;for(const s of [-1,1]){crate([x-.170,x+.170,y,y+.060,d+s*.170-.008,d+s*.170+.008],oak,timber,.003);crate([x+s*.165-.008,x+s*.165+.008,y,y+.060,d-.170,d+.170],oak,timber,.003);}}
    crate([x-.165,x+.165,.458,.470,d-.165,d+.165],oak.map(v=>v*.7),timber,.003);for(const s of [-1,1])for(const e of [-1,1])crate([x+s*.150-.012,x+s*.150+.012,.458,.735,d+e*.150-.012,d+e*.150+.012],oak.map(v=>v*.8),timber,.003);
    if(close)for(let i=0;i<9;i++){const u=x+(i%3-1)*.095,v=d+(Math.floor(i/3)-1)*.095;drum([u,.470,v],'y',[[.0005,0],[.036,.002],[.038,.150],[.030,.190],[.014,.220],[.013,.290],[.016,.292],[.016,.304],[.0005,.306]],i%2?green:[.22,.10,.020],gloss,pick(12,8,5,4));if(hero)drum([u,.470,v],'y',[[.0145,.272],[.0170,.276],[.0170,.306],[.0005,.309]],gold,plated,8);}}
   form(-.020,[[2.760,.10,.690,.760],[2.775,.17,.680,.776],[2.900,.17,.680,.776],[2.985,.10,.680,.776],[3.050,.10,.680,.776],[3.120,.14,.680,.776],[3.150,.08,.690,.764]].map(([d,w,b,t])=>[d,w*1.3,b-.225,t-.200]),leather,hide,{e:3,seg:20});
   for(const [x,y,d,r] of [[.235,.452,2.830,.092],[.250,.452,3.010,.080],[-.255,.452,2.930,.088]]){form(x,[[d-r,r*.7,y+.02,y+r*.7],[d-r*.6,r*1.7,y,y+r*1.35],[d,r*2.05,y,y+r*1.6],[d+r*.6,r*1.7,y,y+r*1.35],[d+r,r*.7,y+.02,y+r*.7]],straw,pile,{e:2.4,seg:18});drum([x,y+r*1.52,d],'y',[[r*.34,0],[r*.26,.020],[r*.46,.060],[.0005,.050]],straw,pile,pick(14,9,5,4));if(close)drum([x,y+r*1.52,d],'y',[[r*.285,.014],[r*.34,.020],[r*.285,.026]],scarlet,pile,12);}
  }

  const mark=g.n;
  // ==== everything from here on is the gate: a slit of glass in its upper half, the spare wheel's cover below ====
  twin(()=>{
   const X=GATE-.004,y0=G0+.004,y1=G1,h=[-1,.330,1.075,1.250],hole=(o,l)=>{const r=.026+o*.7,u=h[1]+o,a=h[2]-o,b=h[3]+o;return [[0,a],...range(R,t=>[u-r+r*Math.sin(t*Math.PI/2),a+r-r*Math.cos(t*Math.PI/2)]),...range(R,t=>[u-r+r*Math.cos(t*Math.PI/2),b-r+r*Math.sin(t*Math.PI/2)]),[0,b]].map(([x,y])=>back(x,y,l+.002));};
   const S=K(pick(12,5,2,1),0,X),lay=(x,y,l)=>back(x,y,l+.002),n=2*(R+1);
   face(K(pick(9,4,2,1),y0,BELT).map(y=>S.map(x=>lay(x,y,0))),...P,B);
   const rim=[[0,BELT],...range(n-1,q=>q<.25?[mix(h[1]*.9,X,q*4),BELT]:q<.75?[X,mix(BELT,y1,(q-.25)*2)]:[mix(X,h[1]*.9,(q-.75)*4),y1]),[0,y1]].map(([x,y])=>lay(x,y,0));
   if(hi)face([rim,hole(.040,0),hole(.034,-.010),hole(.004,-.010),hole(0,-.030)],...P,B);else face([BELT,y1].map(y=>[0,X].map(x=>lay(x,y,0))),...P,B);
   face(K(6,0,h[1]+.01).map(x=>K(3,h[2]-.01,h[3]+.01).map(y=>back(x,y,hi?-.018:.008))),glass,GLASS,B);
   if(hi){bead(lay,K(5,0,X-.02).map(x=>[x,BELT+.004]),.008,.008,...P,B);
    face([y0,BELT+.02].map(y=>S.map(x=>back(x,y,-.034))),wine,hide,F);face([hole(0,-.030),hole(.075,-.034)],wine,hide,F);
    face([0,-.036].map(l=>[y0,BELT,y1].map(y=>back(X,y,l+.002))),...P,O);for(const [y,q] of [[y0,D],[y1,U]])face([0,-.036].map(l=>S.map(x=>back(x,y,l+.002))),...P,q);
    drum([.300,PIN[0]+.010,BACK(PIN[0])+.016],'x',[[.0005,-.050],[.011,-.048],[.011,.048],[.0005,.050]],...bright,pick(12,8,5,4));}
  });
  {const d=BACK(.70)+.016;drum([0,.700,d],'z',hi?[[.244,-.006],[.247,.010],[.250,.040],[.240,.072],[.212,.090],[.150,.094],[.140,.088],[.0005,.092]]:[[.240,0],[.232,.080],[.0005,.092]],...P,pick(48,26,14,8));if(hi)drum([0,.700,d],'z',[[.206,.0905],[.200,.0965],[.186,.0965],[.180,.0925]],...bright,pick(44,26,14,8));if(hi)drum([0,.700,d],'z',[[.050,.088],[.048,.104],[.030,.112],[.0005,.114]],...bright,pick(22,14,8,6));}
  if(hi)rod([[.330,.900,BACK(.9)+.012],[.334,.900,BACK(.9)+.044],[.420,.900,BACK(.9)+.042],[.424,.900,BACK(.9)+.010]],.0090,...bright,pick(9,6,4,4));
  ctx.frame=[mark,g.n];
  if(hi){const card=(u,v,l)=>z([u,.372+v,BACK(.37)+.024+l]);face([-.040,.040].map(v=>[-.115,.115].map(u=>card(u,v,.002))),[.012,.012,.014],enamel,B);if(close)letters(g,card,'OWL 12',0,0,.176,.044,pink,enamel,{lift:.004,pen:.20,gap:1.35});}
 },
 };
}

export function openers12q(){
 return {
 // The gate lifts about the hinges at its top.
 mobster({g,G,frame:[a,b]}){for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=PIN[0];g.v[o+15]=G.z0+PIN[1];g.v[o+16]=7.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES12Q,wheels:WHEELS12Q,features:features12q,openers:openers12q};
