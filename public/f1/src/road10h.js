// The Ford J-Car, one of the 2010 Red Line Club releases: Ford's bonded-honeycomb endurance prototype of 1966, with a long roof
// that runs level to a chopped tail. The whole tail lifts about its foot over a V8. In the form of road11p.js, from photographs
// of the casting and the drawings on its card; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {range,undress,facing} from './road21forms.js?v=1';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const along=l=>d=>{let i=0;while(i<l.length-2&&l[i+1][0]<d)i++;const [a,b]=[l[i],l[i+1]];return mix(a[1],b[1],unit((d-a[0])/(b[0]-a[0])));};
// The same through a smooth curve.
const curve=l=>d=>{let i=0;while(i<l.length-2&&l[i+1][0]<d)i++;const n=l.length-1,s=k=>{const a=l[Math.max(0,k-1)],b=l[Math.min(n,k+1)];return (b[1]-a[1])/(b[0]-a[0]);},[a,b]=[l[i],l[i+1]],w=b[0]-a[0],t=unit((d-a[0])/w);return (2*t**3-3*t*t+1)*a[1]+(t**3-2*t*t+t)*w*s(i)+(3*t*t-2*t**3)*b[1]+(t**3-t*t)*w*s(i+1);};

// Distances run back from the nose. Axles, length; the hub and the wheel openings; the foot of the sides; the cut between the
// cabin and the tail; the pin [height, distance].
const A=1.000,Z=3.413,L=4.158,HUB=.324,R0=.358,HEM=.250,CUT=2.488,PIN=[.390,4.040],Q=Math.PI/2;
// The plan of the nose, then half the width; the top edge of the flanks; the crests of the fenders; the lid between them.
const PLAN=.460,HALF=.862,PW=.87;
const OUT=d=>d<PLAN?HALF*Math.max(0,1-(1-d/PLAN)**(2/PW))**(PW/2):HALF-.022*smooth((d-3.6)/.5);
const EDGE=curve([[0,.400],[.12,.425],[.28,.480],[.46,.560],[.66,.650],[.84,.712],[1.02,.735],[1.30,.722],[1.60,.722],[2.488,.760],[3.40,.742],[4.12,.700]]);
const CREST=curve([[0,.415],[.12,.458],[.28,.545],[.46,.640],[.66,.735],[.84,.800],[1.02,.830],[1.24,.822],[1.50,.800],[2.00,.806],[2.488,.835],[3.40,.812],[4.12,.768]]);
const LID=curve([[0,.415],[.15,.452],[.40,.520],[.70,.592],[1.00,.660],[1.30,.725],[1.60,.780],[2.00,.806],[2.488,.835],[3.40,.812],[4.12,.768]]);
const deckY=(d,x)=>{const w=Math.abs(x),t=mix(LID(d),CREST(d),smooth((w-.32)/.26)),k=unit((OUT(d)-w)/mix(.05,.170,unit(d/.5)));return EDGE(d)+(t-EDGE(d))*(1-(1-k)**2.3)**(1/2.3);};
// The flanks lean in a little under the crease; the chin draws back.
const TUCK=y=>y>.52?.004*((y-.52)/.2)**2:.030*((.52-y)/.27)**2;
const skin=(d,y,l=0)=>{const a=d<PLAN?unit(d/PLAN):1,t=-TUCK(y)-(d<PLAN?.030*(1-a)*unit((.36-y)/.10)**1.5:0)+l;return [Math.max(0,OUT(d)+t*Math.sqrt(a)),y,d-t*(1-a)];};
const foot=d=>Math.max(HEM,...[A,Z].map(a=>Math.abs(d-a)<R0?HUB+Math.sqrt(R0*R0-(d-a)**2):0));
// The cabin and the long hump behind it: half the width at the foot and at the eaves, the height of the ridge.
const FOOT=along([[1.30,.560],[2.488,.560],[3.985,.335]]),EAVE=along([[1.90,.405],[2.488,.410],[3.985,.282]]);
const RIDGE=curve([[1.84,1.030],[2.00,1.058],[2.15,1.068],[2.488,1.040],[3.20,.985],[3.985,.915]]);

export const SHAPES10H={
 jcar:{
  // (the skin of the shared body is dropped again in features10h: every panel of this one is its own)
  front:A,length:L,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.02,
  shoulder:[.030,.025],sill:.200,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.05,.2,0,1],[.05,.2,0,1]],
  body:[[0,.560,.420,.780],[.60,.880,.700,.850],[3.60,.880,.780,.850],[L,.600,.590,.800]],
  nose:[[.20,.01],[.33,0],[.42,.004]],tail:[[.20,.01],[.40,0],[.60,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[1.400,.80],top:[1.900,.80,1.02],bow:0,bare:true},a:1.300,b:1.700,c:2.400,d:2.470,base:.560,roof:.360,door:2.200,quarter:2.35,frit:.5},
  seat:2.020,trimming:['#24262a','#17181b'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,.200),floor:()=>.200,
 },
};
export const WHEELS10H={
 jcar:{count:5,width:.0320,lip:.020,twist:0,caliper:'#1c1d20',dish:.020,polished:true,hub:true,taper:[.6,1.0,1.65,2.40],cap:'#b8bcc0'},
};

export function features10h(kit){
 const {C,GLASS,LIGHT,LENS,CHROME,METAL,glass,steel,clear,enamel,grille,tint,grid}=kit;
 const {shop,spin,turned}=clubTools(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.50,.03,.12),plain=C(.62,.02,.05),plated=C(.13,.92,.50),cast=C(.42,.70,.30);
 const deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026],scarlet=[.70,.016,.014],alloy=[[.52,.53,.55],cast],bright=[[.78,.78,.79],plated],chrome=[steel,CHROME],blue=[[.030,.12,.40],gloss];
 return {
 jcar(ctx){
  const {g,G,hero,close,hi,paint,PAINT,dz,twin}=ctx,{rod,drum}=shop(ctx),face=facing(g,grid),P=[paint,PAINT],shut=tint(paint,.13);
  undress(g);
  const F=[0,0,-1],O=[1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0],N=[-1,0,0],z=p=>[p[0],p[1],dz(p[2])],un=p=>[p[0],p[1],p[2]-dz(0)],pick=(a,b,c,d)=>hero?a:close?b:hi?c:d;
  const K=(n,a,b)=>range(n,t=>mix(a,b,t)),lerp=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t));
  const form=(x,rows,c,m,{e=4,seg=16}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?10:hi?6:5,sub:1,c,m});
  const cup=(p,ax,rows,c,m,n=pick(26,16,9,6))=>drum(p,ax,rows,c,m,n);
  const pipe=(pts,r,c,m,n,j)=>{const l=pts.length-1,cat=(i,t)=>{const [p,q,u,s]=[pts[Math.max(0,i-1)],pts[i],pts[i+1],pts[Math.min(l,i+2)]];return q.map((_,e)=>.5*(2*q[e]+(u[e]-p[e])*t+(2*p[e]-5*q[e]+4*u[e]-s[e])*t*t+(3*q[e]-p[e]-3*u[e]+s[e])*t**3));};
   g.tube([...Array.from({length:l*j},(_,i)=>cat(Math.floor(i/j),i%j/j)),pts[l]].map(z),r,r,{sides:n,c,m,up:[0,1,0]});};
  const sort=l=>[...new Set(l.map(v=>+v.toFixed(5)))].sort((a,b)=>a-b).filter((v,i,q)=>!i||v-q[i-1]>.004);
  const wheel=c=>K(pick(20,12,8,4),-Q,Q).map(a=>c+R0*Math.sin(a));

  // ==== the floor, the axles, the wells of the wheels ====
  for(const [r,d] of [[G.rF,A],[G.rR,Z]])rod([[-.70,r,d],[.70,r,d]],.034,coal,gloss,pick(12,8,5,4));
  face([.16,1.0,2.4,3.4,4.02].map(d=>[-1,0,1].map(s=>z([s*Math.min(.545,OUT(d)-.06),d<.3||d>3.9?.30:.215,d]))),ink,satin,D);
  twin(()=>{for(const c of [A,Z]){const h=c===A?.66:.62;face(K(pick(16,10,6,3),-Q*.94,Q*.94).map(a=>[.545,.800].map(x=>z([x,Math.min(HUB+(R0+.022)*Math.cos(a),h+.03),c+(R0+.022)*Math.sin(a)]))),ink,satin,D);
    face([0,1].map(k=>K(pick(8,5,3,1),-.374,.374).map(q=>z([.545,k?Math.max(.24,HUB+Math.sqrt(Math.max(0,.1429-q*q))-.01):.215,c+q]))),ink,satin,O);}});

  // ==== the front body: flank and nose in one, the lid with its two fenders ====
  const nosed=K(pick(18,11,6,3),0,1).map(t=>PLAN*(1-Math.cos(t*Q)**PW));
  const tall=pick([0,.06,.16,.30,.46,.62,.78,.92,1],[0,.12,.30,.5,.75,1],[0,.35,.7,1],[0,.5,1]);
  const fore=sort([...nosed,...wheel(A),...K(pick(4,3,2,1),A+R0,1.62),...K(pick(5,3,2,1),1.62,CUT-.006)]);
  // (in two strips, so that the wheel openings leave the light along the upper edge alone)
  const MID=d=>EDGE(d)-mix(.012,.040,unit(d/.6)),flank=(ds,t,k)=>ds.map(d=>z(skin(d,k?mix(MID(d),foot(d),t):mix(EDGE(d),MID(d),t))));
  twin(()=>{
   for(const k of [0,1])face((k?tall:pick([0,.5,1],[0,1],[0,1],[0,1])).map(t=>flank(fore,t,k)),...P,[1,0,-.2]);
   // under the edge: the skin turns in
   if(hi)face([[0,0],[-.004,-.012],[-.030,-.014]].map(([l,h])=>fore.map(d=>{const p=skin(d,foot(d),l);return z([p[0],p[1]+h*(foot(d)>HEM+.001?-1:1)*.4,p[2]]);})),...P,D);
   // the lid, to the foot of the cabin
   const lid=sort([...fore.filter(d=>d<1.90),...K(pick(4,3,2,1),1.92,CUT-.006)]),xo=.560;
   face(lid.map(d=>{const o=OUT(d),i=Math.min(xo,o*.72);return pick([0,.10,.22,.36,.52,.66,.78,.88,.95,.985,1],[0,.2,.45,.68,.86,.96,1],[0,.35,.75,1],[0,.7,1]).map(s=>{const x=mix(i,o,s);return z([x,deckY(d,x),d]);});}),...P,U);
   face(sort([...lid.filter(d=>d<1.28),...K(pick(8,6,4,2),0,1).map(t=>1.288+.245*(t*xo/.548)**2)]).map(d=>{const o=OUT(d),i=Math.min(xo,o*.72),j=d<=1.288?0:Math.min(i,.548*Math.sqrt((d-1.288)/.245));return pick([0,.18,.36,.5,.62,.73,.84,.93,1],[0,.35,.6,.8,1],[0,.5,.8,1],[0,1]).map(s=>{const x=mix(j,i,s);return z([x,deckY(d,x),d]);});}),...P,U);
   // round lamps let into the fenders under a clear cover, a small round one inboard
   if(hi){const at=(d,x,l=0)=>z([x,deckY(d,x)+l,d]),oval=(d0,x0,a,b,l,n=pick(30,20,12,8))=>range(n,t=>{const q=t*2*Math.PI;return at(d0+a*Math.cos(q),x0+b*Math.sin(q)+a*Math.cos(q)*.30,l);});
    const pane=(d,x,a,b,l,c,m)=>face([1,.5,0].map(k=>oval(d,x,a*k,b*k,l+.004*(1-k))),c,m,U);
    pane(.395,.572,.168,.092,.0070,deep,grille);
    for(const [d,x,r] of [[.325,.540,.052],[.452,.596,.056]])pane(d,x,r,r,.0110,[.80,.82,.84],LENS),rod(oval(d,x,r,r,.012).map(un),.0055,...chrome,pick(6,5,4,4));
    rod(oval(.395,.572,.170,.094,.006).map(un),.0060,...chrome,pick(7,5,4,4));}
   // a clip each side of the lid, the slot that lets the radiator's air out, folded round its corner
   if(hi){const at=(d,x,l=0)=>z([x,deckY(d,x)+l,d]);
    face([.700,.748].map(d=>K(6,0,.335).map(x=>at(d,x,.003))),deep,grille,U);face([.290,.335].map(x=>K(5,.748,1.010).map(d=>at(d,x,.003))),deep,grille,U);
    rod(K(8,0,.335).map(x=>{const p=at(.697,x,.004);return [p[0],p[1],.697];}),.0070,...P,pick(6,5,4,4));rod(K(5,.697,1.010).map(d=>[.337,deckY(d,.337)+.004,d]),.0065,...P,pick(6,5,4,4));
    if(close){for(const d of [.716,.732])rod(K(6,0,.330).map(x=>[x,deckY(d,x)+.005,d]),.0028,coal,satin,4);
     const c=[.150,.250];cup([c[0],deckY(c[1],c[0])+.004,c[1]],'y',[[.018,-.004],[.016,.003],[.0005,.004]],...chrome,12);}}
   // the mouth in the chin: a wide dark slot with a bright edge, thin lamps at its ends
   if(hi){const m=K(pick(12,8,5,3),0,1).map(t=>PLAN*(1-Math.cos(t*1.08)**PW));face([.282,.352].map(y=>m.map(d=>z(skin(d,y,.004)))),deep,grille,F);
    for(const y of [.279,.355])g.tube(m.map(d=>z(skin(d,y,.006))),.0060,.0060,{sides:pick(7,5,4,4),c:bright[0],m:plated,up:[0,1,0]});
    if(close)for(const y of [.300,.317,.334])g.tube(m.map(d=>z(skin(d,y,.004))),.0026,.0026,{sides:4,c:coal,m:satin,up:[0,1,0]});}
  });

  // ==== the cabin: a deep curved screen, a roof with a raised panel, side windows in a painted frame ====
  const s0=x=>{const d=1.288+.245*x*x;return [x*.548,deckY(d,x*.548)+.004,d];},s1=x=>[x*.392,RIDGE(1.86+.055*x*x)-.030*Math.abs(x)**3,1.862+.055*x*x];
  const xs=K(pick(16,12,6,3),-1,1);
  face(K(pick(9,7,3,2),0,1).map(t=>xs.map(x=>{const p=lerp(s0(x),s1(x),t);return z([p[0],p[1]+.022*Math.sin(t*Math.PI)*(1-.6*x*x),p[2]-.004*Math.sin(t*Math.PI)]);})),glass,GLASS,F);
  const roofAt=(d,s)=>{const w=EAVE(d);return [s*w,RIDGE(d)-.030*Math.abs(s)**3,d];};
  face(K(pick(8,6,3,2),0,1).map(t=>xs.map(x=>{const a=s1(x);return z(roofAt(mix(a[2],CUT-.006,t),x*mix(.392/EAVE(a[2]),1,t)));})),...P,U);
  const sideAt=(d,t)=>{const f=[FOOT(d)-.012,deckY(d,.55)-.004,d],e=[EAVE(d),RIDGE(d)-.030,d];return [mix(f[0],e[0],t)+.016*Math.sin(t*Math.PI),mix(f[1],e[1],t),d];};
  twin(()=>{
   // glass between the screen's edge and the post
   const a=t=>lerp(s0(1),s1(1),t),b=t=>sideAt(2.440,t),pt=(q,t)=>{const p=lerp(a(t),b(t),q);p[0]+=.012*Math.sin(t*Math.PI)*Math.sin(q*Math.PI);return p;};
   face(K(pick(7,6,3,1),0,1).map(t=>K(pick(8,7,3,2),0,1).map(q=>z(pt(q,t)))),glass,GLASS,O);
   // the frame: a post, a rail over the glass, a sill, the slim pillar
   face(K(pick(6,4,2,1),0,1).map(t=>[2.405,2.430,CUT-.006].map((d,i)=>{const p=sideAt(d,t);return z([p[0]+(i?.006:.001),p[1],d]);})),...P,O);
   face([[.84,.001],[.87,.008],[1,.006],[1.03,-.002]].map(([t,l])=>K(pick(8,6,3,2),0,1).map(q=>{const p=pt(q,Math.min(1,t));return z([p[0]+l,p[1]+(t>1?.006:0),p[2]]);})),...P,O);
   rod(K(pick(6,4,3,2),0,1).map(t=>{const p=a(t);return [p[0]+.002,p[1]+.020*Math.sin(t*Math.PI)*.4,p[2]];}),.0165,...P,pick(10,8,5,4));
   if(hi){rod(K(8,0,1).map(q=>{const p=pt(q,.02);return [p[0]+.004,p[1],p[2]];}),.0095,ink,satin,pick(6,5,4,4));rod(K(10,0,1).map(x=>{const p=s0(x);return [p[0],p[1]+.004,p[2]];}),.0095,ink,satin,pick(6,5,4,4));rod(K(8,0,1).map(x=>{const p=s1(x);return [p[0],p[1]+.002,p[2]];}),.0080,ink,satin,pick(6,5,4,4));}
   // the wall behind the seats closes the cabin; it shows when the tail is up
   face([0,1].map(k=>[...K(4,0,1).map(t=>sideAt(CUT-.006,t)),...K(6,1,0).map(s=>roofAt(CUT-.006,s))].map(p=>z([p[0]*k,mix(.60,p[1],k),CUT-.005]))),coal,satin,B);
   face([[0,.62],[1,.25]].map(([t,y])=>[0,.55,.80].map(x=>z([x,t?y:.84,CUT-.005]))),coal,satin,B);face([[.62,.83],[.25,.80]].map(([y,x])=>[0,1].map(s=>z([mix(.5,x,s),y+(y>.5?.13:0),CUT-.004]))),coal,satin,B);
   if(close)for(const y of [.46,.70])rod([[.0,y,CUT+.004],[.50,y,CUT+.004]],.010,...alloy,6);
   if(close)face([.905,.985].map(y=>[0,.26].map(x=>z([x,y,CUT]))),glass,GLASS,B);
   // the door: cut lines, a sunk latch, the hinge; a mirror on the fender
   if(close){const s=[[2.470,.735],[2.470,.330],[1.715,.330],[1.690,.728]];for(let i=1;i<4;i++)rod(K(8,0,1).map(t=>{const d=mix(s[i-1][0],s[i][0],t),y=mix(s[i-1][1],s[i][1],t),p=skin(d,y,-.001);return p;}),.0040,shut,satin,4);
    rod([skin(2.31,.655,.007),skin(2.40,.655,.007)],.0085,...chrome,8);
    rod(K(10,1.68,CUT-.01).map(d=>[.555,deckY(d,.555)+.001,d]),.0036,shut,satin,4);}
   if(hi){const o=[.660,.905,1.420];rod([[.655,.800,1.440],[.660,.890,1.430]],.0080,...chrome,6);cup(o,'z',[[.0005,-.045],[.022,-.034],[.034,-.008],[.036,.012],[.032,.016]],...P,pick(18,12,8,5));cup(o,'z',[[.032,.014],[.0005,.014]],...bright,pick(18,12,8,5));}
  });
  // the raised panel over the driver's head, a rib down the roof's middle, wiper
  if(hi)face([[0,0],[.03,.012],[.12,.018],[.30,.016],[.34,.004]].map(([o,h])=>K(6,-.28,.28).map(x=>{const p=roofAt(2.02+o,x/.41);return z([x,p[1]+h*(1-(x/.28)**6)+.001,p[2]]);})),...P,U);
  if(close){const p=s0(-.25),q=lerp(s0(.35),s1(.35),.42);rod([[p[0],p[1]+.012,p[2]-.004],[mix(p[0],q[0],.5),mix(p[1],q[1],.5)+.040,mix(p[2],q[2],.5)],[q[0],q[1]+.030,q[2]]],.0050,ink,satin,5);}

  // ==== inside: a tub, two low seats, the wheel, a cowl over the instruments ====
  face([1.35,1.60,CUT-.01].map(d=>[-1,0,1].map(s=>z([s*.556,.262,d]))),coal,plain,U);
  twin(()=>face([[.556,.262],[.556,.680],[.548,.776]].map(([x,y])=>K(5,1.40,CUT-.01).map(d=>z([x,Math.min(y,deckY(d,.55)-.01),d]))),coal,plain,N));
  face([[.26,2.476],[.80,2.470],[1.00,2.468]].map(([y,d])=>[-1,0,1].map(s=>z([s*(y>.9?.36:.54),y,d]))),coal,plain,F);
  {const seat=(x,w)=>{form(x,[[1.640,w*.84,.300,.385],[1.670,w,.290,.410],[2.040,w,.275,.360],[2.100,w*.9,.285,.350]],ink,hide,{e:4.5,seg:18});
    const lean=y=>2.030+.300*(y-.30)/.52;for(const [o,f] of [[0,true],[.100,false]])face([0,.12,.4,.75,.94,1].map(t=>K(pick(8,6,4,2),-1,1).map(k=>{const y=mix(.300,.830,t),e=(1-Math.abs(k)**5)*(1-Math.abs(2*t-1)**7);return z([x+k*w/2*(1-.12*t**6),y,lean(y)+o+(f?-1:1)*.045*e+(f?.030*(1-k*k):0)]);})),ink,hide,f?F:B);
    form(x,[[2.290,.150,.810,.915],[2.305,.190,.800,.930],[2.360,.190,.800,.930],[2.375,.150,.810,.915]],ink,hide,{e:4});
    if(close)for(const k of [-.28,0,.28])rod([[x+k*w,.402,1.70],[x+k*w,.366,2.03],[x+k*w,.440,lean(.44)-.012],[x+k*w,.780,lean(.78)-.008]],.0055,coal,hide,5);};
   for(const x of [-.285,.285])seat(x,.410);
   form(0,[[1.45,.130,.270,.500],[1.49,.160,.270,.520],[2.36,.160,.270,.440],[2.40,.130,.270,.420]],coal,plain,{e:5});}
  {const o=[-.285,.735,1.720],ax=[0,.32,.947],at=turned(z(o),ax),v=g.n,r0=.145;
   spin(g,(r,_,a)=>at(r0+.012*Math.cos(r*2*Math.PI),.012*Math.sin(r*2*Math.PI),a),range(pick(6,5,4,4),t=>[t,0]),pick(28,18,9,6),ink,gloss);
   if(hi)for(let j=0;j<3;j++){const a=j*2*Math.PI/3+Q;g.tube([at(.018,-.012,a),at(r0,0,a)],.008,.008,{sides:5,c:steel,m:METAL,up:[0,1,0]});}
   for(let i=v;i<g.n;i++){const j=i*17;g.v[j+13]=o[0];g.v[j+14]=o[1];g.v[j+15]=dz(o[2]);g.v[j+16]=3;}
   rod([[-.285,.730,1.705],[-.285,.620,1.500]],.016,...chrome,pick(8,6,4,4));}
  form(0,[[1.400,.78,.560,.735],[1.440,.94,.540,.770],[1.560,1.02,.540,.780],[1.590,.98,.560,.765]],coal,plain,{e:6});
  if(close)for(const x of [-.385,-.285,-.185,.02,.12])cup([x,.690,1.592],'z',[[.0005,.004],[.032,.004],[.037,.009],[.043,-.004]],...chrome,14);
  if(hi)rod([[.50,.430,1.86],[.50,.560,1.840]],.009,...chrome,6),cup([.50,.565,1.840],'y',[[.0005,.022],[.018,.014],[.022,0],[.0005,-.020]],ink,gloss,10);

  // ==== under the tail: a big V8 on a square frame, gearbox behind it, a snake of pipes over that ====
  twin(()=>{for(const [y,x] of [[.300,.440],[.560,.500]])rod([[x,y,CUT],[x,y,3.10],[.34,y,3.96]],.020,...alloy,pick(10,7,5,4));
   if(hi)for(const [a,b] of [[2.56,3.02],[3.05,3.40],[3.44,3.80]])rod([[mix(.44,.40,(a-2.5)/1.4),.30,a],[mix(.50,.42,(b-2.5)/1.4),.560,b]],.013,...alloy,pick(8,6,4,4));
   // springs and arms
   if(hi){const at=turned(z([.470,.470,3.52]),[-.10,1,.10]);if(close)g.tube(range(90,t=>at(.042,mix(-.130,.130,t),t*7*2*Math.PI)),.0085,.0085,{sides:5,c:[.70,.02,.016],m:gloss,up:[0,1,0]});rod([[.485,.310,3.50],[.455,.640,3.54]],.022,...bright,pick(10,7,5,4));
    for(const [y,d] of [[.250,3.30],[.460,3.36]])rod([[.62,y,Z],[.30,y,d]],.013,...alloy,pick(8,6,4,4));}});
  if(hi)for(const [y,w,d] of [[.560,.34,3.96],[.300,.34,3.96],[.560,.38,3.62]])rod([[-w,y,d],[w,y,d]],.018,...alloy,pick(9,6,4,4));
  form(0,[[2.560,.300,.250,.560],[2.590,.360,.240,.600],[3.160,.360,.240,.600],[3.190,.300,.250,.560]],...blue,{e:7,seg:18});
  form(0,[[3.180,.380,.250,.560],[3.250,.300,.270,.520],[3.420,.240,.280,.480],[3.440,.300,.260,.500],[3.660,.280,.260,.500],[3.900,.170,.300,.440],[3.920,.120,.330,.410]],...alloy,{e:4,seg:20});
  if(close)for(let i=0;i<6;i++)rod([[-.152,.300,3.47+.034*i],[-.152,.505,3.47+.034*i],[.152,.505,3.47+.034*i],[.152,.300,3.47+.034*i]],.0055,...alloy,5);
  twin(()=>{// each head with a plated cover, its plugs and leads
   const lean=[[.085,.610],[.150,.640],[.290,.520],[.255,.470]];
   face(lean.map(([x,y])=>[2.580,3.170].map(d=>z([x,y,d]))),...blue,U);for(const [d,n] of [[2.580,F],[3.170,B]])face([lean.slice(0,2),lean.slice(2).reverse()].map(l=>l.map(([x,y])=>z([x,y,d]))),...blue,n);
   const cov=[[.140,.640],[.158,.690],[.196,.704],[.262,.650],[.290,.600],[.284,.548]];face(cov.map(([x,y])=>K(pick(4,3,2,1),2.590,3.160).map(d=>z([x,y,d]))),...chrome,[1,1,0]);
   for(const [d,n] of [[2.590,F],[3.160,B]])face([cov,cov.map(()=>[.215,.610])].map(l=>l.map(([x,y])=>z([x,y,d]))),...chrome,n);
   if(close)for(let i=0;i<3;i++)rod([[.205,.700,2.64+.028*i],[.205,.700,3.02+.0*i],[.205,.700,3.11-.028*i]].map(([x,y,d])=>[x+.024*(i-1),y-.012*Math.abs(i-1)+.003,d]),.0050,...bright,5);
   // four pipes a side sweep up, cross and gather over the gearbox
   for(let i=0;i<4;i++){const d=2.660+.145*i,j=i-1.5;pipe([[.250,.500,d],[.360,.500,d+.015],[.415,.590,d+.075],[.360-.02*i,.700,Math.max(d+.18,3.04+.03*i)],[.190+.035*j,.700+.020*Math.abs(j),3.30],[.150+.034*(i%2?1:-1),.600+.034*(i>1?1:-1),3.52]],hi?.0265:.034,[.80,.78,.72],satin,pick(12,8,5,4),pick(6,4,3,2));}
   rod([[.150,.600,3.50],[.150,.585,3.62],[.150,.560,3.80],[.150,.545,4.110]],.054,[.80,.78,.72],satin,pick(20,12,7,5));
   if(hi)cup([.150,.545,4.112],'z',[[.054,-.01],[.056,.004],[.046,.004],[.044,-.03],[.0005,-.04]],...chrome,pick(20,12,7,5));
   // oil coolers beside the box, tanks ahead
   if(hi){form(.545,[[3.700,.10,.36,.60],[3.720,.12,.34,.62],[3.80,.12,.34,.62],[3.82,.10,.36,.60]],coal,satin,{e:8});pipe([[.52,.60,3.74],[.44,.65,3.60],[.36,.60,3.30],[.30,.45,3.16]],.012,ink,satin,pick(8,6,4,4),4);}
   form(.610,[[2.520,.20,.26,.58],[2.545,.24,.25,.61],[2.960,.24,.25,.61],[2.985,.20,.26,.58]],...alloy,{e:8});
  });
  // the intake: a flat plenum, two carburettors under one long filter, the belts ahead
  form(0,[[2.600,.200,.580,.700],[2.620,.240,.570,.715],[3.130,.240,.570,.715],[3.150,.200,.580,.700]],...alloy,{e:6});
  for(const d of [2.740,3.010]){form(0,[[d-.090,.130,.700,.765],[d-.080,.150,.700,.780],[d+.080,.150,.700,.780],[d+.090,.130,.700,.765]],[.62,.50,.24],cast,{e:6});}
  {const oval=(k,y)=>range(pick(40,24,14,8),t=>{const a=t*2*Math.PI,s=Math.sin(a),c=Math.cos(a);return z([.135*k*c,y,2.875+.150*Math.sign(s)*Math.min(1,Math.abs(s)*3)+.135*k*s]);});
   face([[1,.782],[1.03,.790],[1.03,.800],[.97,.803],[.97,.842],[1.03,.845],[1.03,.856],[.97,.864],[.5,.866],[0,.866]].map(([k,y])=>oval(k,y)),...chrome,U);if(hi)grid(g,[[.98,.804],[.98,.841]].map(([k,y])=>oval(k,y)),[.62,.54,.38],hide,true);
   if(hi)cup([0,.868,2.875],'y',[[.026,-.004],[.024,.012],[.0005,.014]],...bright,12);}
  if(hi){for(const [x,y,r] of [[0,.36,.090],[0,.545,.062],[.150,.44,.045]])cup([x,y,2.545],'z',[[.0005,-.026],[r,-.024],[r,.010]],...bright,pick(22,14,9,6));
   cup([.0,.640,3.185],'y',[[.040,-.05],[.044,.03],[.050,.04],[.046,.085],[.0005,.09]],[.40,.02,.015],gloss,pick(18,12,8,5));
   if(close)twin(()=>{for(let i=0;i<4;i++)pipe([[.015+.006*i,.735-.006*i,3.185],[.10,.735,3.12-.09*i],[.235,.700,2.665+.145*i],[.300,.585,2.665+.145*i]],.0055,[.55,.03,.02],hide,5,5);});}

  const mark=g.n;
  // ==== from here on it lifts: the tail in one piece ====
  const aft=sort([...K(pick(4,3,2,1),CUT,Z-R0),...wheel(Z),...K(pick(5,3,2,1),Z+R0,4.080)]),END=4.080;
  // the corner and the chopped end, whose lip stands furthest back
  const TAIL=curve([[.270,4.050],[.36,4.110],[.440,4.146],[.480,L-.002],[.540,4.120],[.64,4.108],[.74,4.100]]),hold=(y,l=0)=>K(pick(6,4,2,1),0,1).map(t=>{const a=t*Q,p=skin(END-.004,y);return z([p[0]-.050*(1-Math.cos(a))+l*Math.cos(a),y,mix(END-.004,TAIL(y)+l,Math.sin(a))]);});
  const TOP=EDGE(END),low=.290;
  twin(()=>{
   const end=d=>Math.max(foot(d),d>Z?mix(HEM,low,unit((d-Z-R0)/.25)):0),rows=(k,l,c,m,n)=>face((k?tall:pick([0,.5,1],[0,1],[0,1],[0,1])).map(t=>aft.map(d=>z(skin(d,k?mix(MID(d),end(d),t):mix(EDGE(d),MID(d),t),l)))),c,m,n);
   for(const k of [0,1]){rows(k,0,...P,O);if(hi)rows(k,-.016,ink,satin,N);}
   if(hi)face([0,-.022].map(l=>aft.map(d=>z(skin(d,Math.max(foot(d),d>Z?mix(HEM,low,unit((d-Z-R0)/.25)):0),l)))),...P,D);
   // the shelf beside the hump, then the narrow one across behind it
   const shelf=(h,c,m,n)=>face([...aft.filter(d=>d<END-.001),END].map(d=>{const f=d>3.985?mix(.335,0,0):FOOT(d),o=OUT(d);return pick([0,.12,.3,.5,.68,.80,.89,.95,.985,1],[0,.25,.55,.76,.9,.97,1],[0,.5,.85,1],[0,.7,1]).map(s=>{const x=mix(f-.004,o-(h?.016:0),s);return z([x,deckY(d,x)-h,d]);});}),c,m,n);
   shelf(0,...P,U);if(hi)shelf(.016,ink,satin,D);
   // the hump: its flank leans in, a round eave, the level roof
   const sec=pick([0,.2,.45,.7,.88],[0,.35,.7,.9],[0,.5,.88],[0,.88]),over=pick([1,.96,.88,.75,.5,.25,0],[1,.94,.8,.5,0],[1,.8,0],[1,0]),back=K(pick(8,6,4,2),CUT,3.985);
   const line=(d,k=1)=>[...sec.map(t=>{const p=sideAt(d,t);return p;}),...over.map(s=>{const p=roofAt(d,s);return s>.99?[p[0]-.004,p[1]+.002,d]:p;})].map(p=>[p[0]*k,p[1]-(1-k)*.5,d]);
   face(back.map(d=>line(d).map(z)),...P,U);if(hi)face(back.map(d=>line(d,.972).map(z)),ink,satin,D);
   face([line(CUT),line(CUT,.972)].map(l=>l.map(z)),...P,F);
   {const rim=(l,h)=>[...tall.slice().reverse().map(t=>skin(CUT,mix(EDGE(CUT),HEM,t),-l)),...[.97,.88,.7,.4,0].map(s=>{const x=mix(.556,HALF,s);return [x,deckY(CUT,x)-h,CUT];})];face([rim(0,0),rim(.018,.018)].map(l=>l.map(z)),...P,F);}
   // its end: a sunk dark window in a painted lip, sloping back to the shelf
   const e0=line(3.985),e1=e0.map(([x,y])=>[x*1.0,mix(deckY(4.04,.3),y,.55),4.046]),floor=deckY(4.05,0);
   face([e0,e0.map(([x,y])=>[x*.985,floor+(y-floor)*.93,4.016]),e0.map(([x,y])=>[x*.90,floor+(y-floor)*.84,4.022])].map(l=>l.map(z)),...P,[0,.4,1]);void e1;
   face([e0.map(([x,y])=>[x*.90,floor+(y-floor)*.84,4.018]),e0.map(([x])=>[x*.90,floor-.01,4.030])].map(l=>l.map(z)),deep,grille,B);
   if(close)for(const k of [.25,.45,.65])rod([[0,floor+(RIDGE(3.985)-floor)*k,4.030],[mix(.29,.262,k),floor+(RIDGE(3.985)-floor)*k,4.030]],.0045,coal,satin,5);
   face([0,1].map(k=>K(4,0,1).map(s=>{const x=s*.80;return z([x,mix(deckY(4.080,x),deckY(4.0,Math.min(x,.336)),k),mix(4.080,3.99,k)]);})),...P,U);
   // the corner, the chopped end and its lip
   const ys=pick([TOP,.68,.64,.58,.54,.51,.48,.45,.40,.34,low],[TOP,.64,.54,.48,.42,.34,low],[TOP,.54,.48,.40,low],[TOP,.48,low]);
   face(ys.map(y=>hold(y)),...P,[.4,0,1]);const flat=y=>{const p=skin(END-.004,y)[0]-.050;return K(pick(4,3,2,1),0,1).map(s=>z([p*s,y,TAIL(y)]));};face(ys.map(y=>flat(y)),...P,B);
   face([0,1].map(k=>[0,.25,.5,.8,1].map(s=>{const p=skin(END-.004,TOP)[0]-.050,x=s*(k?p:.80);return z([x,k?TOP:deckY(END,x),k?TAIL(TOP):END]);})),...P,U);face([0,1].map(k=>hold(TOP).map((p,i,l)=>k?p:z([mix(OUT(END),.80,i/(l.length-1)),deckY(END,mix(OUT(END),.80,i/(l.length-1))),END]))),...P,U);
   if(hi)face([0,1].map(k=>[0,.4,.8].map(x=>z([x,mix(low,TOP,k),4.040]))),ink,satin,F);
   // the dark panel with its round lamps, a mesh between, the foot under the lip
   const back2=(x,y,l)=>z([x,y,TAIL(y)+l]);
   if(hi){face([.545,.670].map(y=>K(3,0,.745).map(x=>back2(x,y,.006))),deep,grille,B);for(const y of [.541,.674])rod([[0,y,TAIL(y)+.007],[.748,y,TAIL(y)+.007]],.0055,...bright,pick(6,5,4,4));}
   for(const x of [.535,.665]){cup([x,.608,TAIL(.608)+.010],'z',[[.054,-.02],[.055,.010],[.048,.014],[.046,.006]],...chrome,pick(24,16,9,6));cup([x,.608,TAIL(.608)+.010],'z',[[.047,.006],[.030,.016],[.0005,.020]],scarlet,LIGHT,pick(24,16,9,6));}
   if(hi)cup([.415,.608,TAIL(.608)+.010],'z',[[.034,-.02],[.035,.008],[.029,.010],[.018,.014],[.0005,.016]],clear,LENS,pick(18,12,8,5));
   if(hi)face([.320,.420].map(y=>K(3,0,.60).map(x=>back2(x,y,.004))),deep,grille,B);
   if(close)for(let i=0;i<9;i++)rod([[.03+.07*i,.324,TAIL(.324)+.006],[.03+.07*i,.416,TAIL(.416)+.006]],.0035,coal,satin,4);
   // clips, cut lines
   if(close){for(const [d,y] of [[2.545,.690],[2.545,.340]]){const p=skin(d,y,.002);cup(p,'x',[[.016,-.002],[.014,.006],[.0005,.007]],...chrome,10);}
    rod(K(8,CUT+.02,3.96).map(d=>[FOOT(d)-.006,deckY(d,.52)+.002,d]),.0036,shut,satin,4);}
  });
  if(close)tag(ctx,.480,dz(L-.006),1,'J 1966',[.86,.86,.84],[.012,.012,.013],.300,.076);
  ctx.frame=[mark,g.n];
  if(hi)twin(()=>cup([.560,PIN[0],PIN[1]-.02],'x',[[.0005,-.03],[.026,-.03],[.026,.03],[.0005,.032]],...bright,pick(14,10,7,5)));
  if(hi)for(const k of [0,1]){const q=k?G.rR:G.rF;hoop(ctx,k,[[q-.022,.0010],[q-.024,.0060],[q-.036,.0060],[q-.038,.0010]],[.72,.016,.020],enamel);}
 },
 };
}

export function openers10h(){
 return {
 // The whole tail lifts about a pin at its foot.
 jcar({g,G,frame:[a,b]}){for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=PIN[0];g.v[o+15]=G.z0+PIN[1];g.v[o+16]=7.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES10H,wheels:WHEELS10H,features:features10h,openers:openers10h};
