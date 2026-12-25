// A chopped wagon with timber sides on the body of a 1949 Mercury, a collector's casting of 2013: long low wings, covered rear
// wheels, a tail drawn out into a shelf, flames in white frames on the timber and on the roof, a surfboard out of the back.
// From photographs of the casting and the drawings on its card; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=3';
import {range,undress,facing,rounded} from './road21forms.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;

// Distances run back from the middle of the nose. Axles; the end of the tail; the pin of the bonnet [height, distance]; the
// two ends of its lid and how far across it reaches.
const A=.670,Z=A+2.997,END=5.110,PIN=[1.060,1.265],LID=[.170,1.265,.955];
// A smooth curve through [distance, value] points.
const flow=(l,d)=>{
 if(d<=l[0][0])return l[0][1];if(d>=l.at(-1)[0])return l.at(-1)[1];
 let i=1;while(d>l[i][0])i++;
 const S=j=>(l[j][1]-l[j-1][1])/(l[j][0]-l[j-1][0]),M=j=>j<1?S(1):j>=l.length-1?S(l.length-1):S(j)*S(j+1)<=0?0:2*S(j)*S(j+1)/(S(j)+S(j+1));
 const h=l[i][0]-l[i-1][0],t=(d-l[i-1][0])/h,a=t*t*(3-2*t);
 return l[i-1][1]*(1-a)+l[i][1]*a+h*(t*(1-t)**2*M(i-1)-t*t*(1-t)*M(i));
};
// The bonnet down its middle; the fold where it meets the wing [height, half width]; the crest of the wing; the half width.
const TOP=d=>flow([[.09,.880],[.13,.920],[.22,.965],[.45,1.012],[.80,1.048],[1.30,1.076],[1.62,1.080]],d),FOLD=d=>flow([[.09,.785],[.15,.815],[.30,.848],[.60,.872],[1.00,.890],[1.50,.930],[1.62,.935]],d),HALF=d=>flow([[.09,.500],[.30,.585],[.60,.640],[1.00,.680],[1.62,.740]],d);
const CREST=d=>flow([[.09,.780],[.15,.815],[.30,.862],[.60,.890],[1.00,.900],[1.50,.935],[1.62,.940]],d),WIDE=d=>flow([[.09,.785],[.20,.815],[.45,.850],[.80,.872],[1.50,.885],[3.00,.890],[4.20,.876],[4.76,.850],[END,.800]],d);
const BELT=.935,sideX=(d,y)=>WIDE(d)*(1-.050*unit((.50-y)/.35)**2-.045*unit((y-.50)/.435)**2);
const SHOULDER=.100,push=(x,d)=>.150*(Math.abs(x)/.80)**2.8*(1-smooth((d-.09)/.85));
// The opening over the front wheel is wider than it is high; the lower edge everywhere else.
const arch=d=>{const q=(d-A-.010)/.415;return Math.abs(q)<1?.265+.385*Math.sqrt(1-q*q):0;},HEM=d=>Math.max(d<.40?.205:.170,arch(d));
// (the front of the body bends back towards its sides) The section whose side stands at distance w.
const cut=w=>{let a=.09,b=w;for(let i=0;i<18;i++){const m=(a+b)/2;if(m+push(sideX(m,.40),m)<w)a=m;else b=m;}return (a+b)/2;};
// The front of the body across from its middle: bonnet [0,1], the top of the wing [1,2], down its side [2,3].
const fore=(d,k,l=0)=>{
 const H=TOP(d),V=FOLD(d),C=CREST(d),xh=HALF(d),y2=C-SHOULDER;
 if(k<=1)return [xh*k,H-(H-V)*k**2.5+l,d+push(xh*k,d)];
 if(k<=2){const t=k-1,x=mix(xh,sideX(d,y2),Math.sin(t*Math.PI/2));return [x+l*t*t,mix(V,C,smooth(t/.45))-SHOULDER*(1-Math.cos(unit((t-.25)/.75)*Math.PI/2))+l*(1-t*t),d+push(x,d)];}
 const y=mix(y2,Math.min(y2-.02,HEM(d+push(sideX(d,.40),d))),k-2),x=sideX(d,y);return [x+l,y,d+push(x,d)];
};
// The cabin: where its glazed sides begin and end at fraction v of their height, the edge and the crown of the roof.
const BACK=y=>y>BELT?mix(4.470,4.240,unit((y-BELT)/.330)):4.470+(BELT-y)*.500;
const EDGE=[v=>mix(1.520,1.890,v),v=>mix(2.790,2.640,v),v=>BACK(mix(BELT,1.265,v))],EAVE=d=>1.265-.018*smooth((2.4-d)/.6)-.012*smooth((d-3.9)/.35),SPAN=d=>flow([[1.88,.622],[2.70,.655],[3.60,.650],[4.24,.622]],d),CROWN=d=>flow([[1.88,1.392],[2.10,1.430],[2.70,1.466],[3.30,1.462],[3.80,1.426],[4.10,1.372],[4.24,1.322]],d);
const roof=(d,k,l=0)=>{const x=SPAN(d)*k;return [x,EAVE(d)+(CROWN(d)-EAVE(d))*Math.max(0,1-k**2.7)**.62+l,d-.150*(1-k*k)*(1-smooth((d-1.88)/.55))];};
const wall=(d,v,l=0)=>[mix(WIDE(d)*.955,SPAN(d),v)+.014*Math.sin(Math.PI*v)+l,mix(BELT,EAVE(d),v)+l*.4,d];

export const SHAPES13G={
 passion:{
  // (the skin of the shared body is dropped again in features13g: every panel of this one is its own)
  front:A,length:END,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.24,
  shoulder:[.050,.045],sill:.170,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.05,.2,0,1],[.05,.2,0,1]],
  body:[[0,.900,.890,.800],[1.40,1.000,.990,.840],[2.80,1.000,.990,.840],[END,1.000,.990,.840]],
  nose:[[.60,.01],[.80,0],[.95,.004]],tail:[[.52,.01],[.75,0],[.95,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[1.500,.68],top:[1.880,.58,1.330],bow:0,bare:true},a:1.500,b:1.900,c:4.100,d:4.300,base:.740,roof:.600,door:2.70,quarter:4.00,frit:.5},
  seat:2.420,trimming:['#d8d4c8','#a8a498'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,.170),floor:()=>.170,
 },
};
export const WHEELS13G={
 // plated from hub to rim, five long slots round the middle
 passion:{polished:true,count:5,lip:.022,holes:[.088,.0170,1.5],dish:.014,caliper:'#1c1d20',cap:'#d9dcdf'},
};

export function features13g(kit){
 const {C,GLASS,LIGHT,LENS,METAL,glass,enamel,tint,grid}=kit;
 const {shop,letters,spin,turned}=clubTools(kit),{hoop}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.55,.03,.05),matt=C(.56,.02,.06),plated=C(.13,.92,.50),brushed=C(.30,.80,.35),timber=C(.46,.02,.20),deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026];
 const clear=[.82,.84,.86],scarlet=[.62,.014,.012],ivory=[.66,.645,.59],white=[.80,.80,.78],oak=[.300,.112,.020],pale=[.385,.152,.030],grain=[.160,.052,.009],bright=[[.78,.78,.79],plated];
 return {
 passion(ctx){
  const {g,G,hero,close,hi,paint,PAINT,dz,twin}=ctx,{rod,drum}=shop(ctx),P=[paint,PAINT],K0=[ink,matt],WOOD=[oak,timber],RIB=[pale,timber],WHITE=[white,enamel],face=facing(g,grid);
  undress(g);
  const F=[0,0,-1],O=[1,0,0],I=[-1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0],z=p=>[p[0],p[1],dz(p[2])],pick=(a,b,c,d)=>hero?a:close?b:hi?c:d,K=(n,a,b)=>range(n,t=>mix(a,b,t));
  const form=(x,rows,c,m,{e=4,seg=16,sub=hero?2:1}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?10:5,sub,c,m});
  const crate=([x0,x1,y0,y1,d0,d1],c,m,r=.014)=>{const cx=(x0+x1)/2,w=x1-x0;if(!hi)return g.box(cx,(y0+y1)/2,dz((d0+d1)/2),w,y1-y0,d1-d0,c,m);form(cx,[[d0,w-r*2,y0+r,y1-r],[d0+r,w,y0,y1],[d1-r,w,y0,y1],[d1,w-r*2,y0+r,y1-r]],c,m,{e:12,seg:16,sub:1});};
  // A moulding of half width w and height h along a line on some surface at(u, v, lift).
  const bead=(at,pts,w,h,c,m,n,loop=false)=>{const N=pts.length,L=loop?[...pts,pts[0]]:pts;face((close?[[-1,0],[-.55,h],[.55,h],[1,0]]:[[-1,h*.6],[1,h*.6]]).map(([k,l])=>L.map((p,i)=>{const a=loop?pts[(i+N-1)%N]:pts[Math.max(0,i-1)],b=loop?pts[(i+1)%N]:pts[Math.min(N-1,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return at(p[0]-(b[1]-a[1])/s*w*k,p[1]+(b[0]-a[0])/s*w*k,l+.0015);})),c,m,n);};
  const R=pick(6,4,2,1),E=pick(9,5,3,1),dense=(pts,step)=>pts.flatMap((p,i)=>{if(i===pts.length-1)return [p];const q=pts[i+1],n=Math.max(1,Math.ceil(Math.hypot(q[0]-p[0],q[1]-p[1])/step));return range(n,t=>p.map((v,j)=>mix(v,q[j],t))).slice(0,-1);});
  // A panel with a rounded opening whose long edges follow the curve of the surface; its outline grown by k.
  const window=(at,[u0,u1,v0,v1],hole,r)=>{
   const c=rounded(hole,r,R),o=c.map(([u,v],i)=>{const q=Math.floor(i/(R+1)),t=i%(R+1)/R,X=q===0||q===3?u1:u0,Y=q<2?v1:v0,a=q%2?[u,Y]:[X,v],b=q%2?[X,v]:[u,Y];return t<.5?[mix(a[0],X,t*2),mix(a[1],Y,t*2)]:[mix(X,b[0],t*2-1),mix(Y,b[1],t*2-1)];});
   const fill=l=>l.flatMap((p,i)=>(i+1)%(R+1)?[p]:range(E,t=>{const q=l[(i+1)%l.length];return [mix(p[0],q[0],t),mix(p[1],q[1],t)];}).slice(0,-1)),loop=l=>[...l,l[0]],inner=loop(fill(c)),outer=loop(fill(o));
   const grow=(k,l)=>loop(fill(rounded([hole[0]-k,hole[1]+k,hole[2]-k,hole[3]+k],r+k*.8,R))).map(([u,v])=>at(u,v,l));
   return {panel:[0,.5,1].map(t=>inner.map(([u,v],i)=>at(mix(outer[i][0],u,t),mix(outer[i][1],v,t),0))).concat([grow(0,-.022)]),grow};
  };
  const glaze=(at,h,n,l=-.014)=>face(K(pick(10,6,3,1),h[0]-.01,h[1]+.01).map(u=>K(pick(5,5,2,1),h[2]-.01,h[3]+.01).map(v=>at(u,v,l))),glass,GLASS,n);
  const at=(d,k,l=0)=>z(fore(d,k,l)),flank=(d,y,l=0)=>{const x=sideX(d,y);return z([x+l,y,d+push(x,d)]);};

  // ==== underside ====
  crate([-.72,.72,.110,.200,1.180,4.700],ink,gloss);crate([-.42,.42,.120,.240,.250,1.200],ink,gloss);
  rod([[-.72,G.rF,A],[.72,G.rF,A]],.040,kit.grey,METAL,pick(12,8,5,4));rod([[-.68,G.rR,Z],[.68,G.rR,Z]],.056,coal,gloss,pick(12,8,5,4));
  twin(()=>{
   // the well over the front wheel: its roof and its wall
   if(hi){face([.520,.800].map(x=>K(pick(16,10,6,3),-.99,.99).map(q=>z([x,arch(A+.010+q*.415),A+.010+q*.415]))),ink,satin,D);face([0,1].map(k=>K(pick(16,10,6,3),-.99,.99).map(q=>z([.520,k?arch(A+.010+q*.415):.14,A+.010+q*.415]))),ink,satin,O);}
   // a long bright pipe under each sill, turned in at the front, capped at the back
   rod([[.560,.120,1.120],[.720,.112,1.150],[.800,.108,1.230],[.830,.106,1.360],[.838,.105,3.050]],.030,...bright,pick(14,9,6,4));
   if(hi)drum([.838,.105,3.060],'z',[[.030,-.03],[.036,-.026],[.036,.010],[.026,.016],[.0005,.018]],...bright,pick(18,12,7,5));
   if(close)for(const d of [1.50,2.15,2.80])rod([[.838,.140,d],[.820,.190,d]],.010,...bright,6);
  });

  // ==== wings, nose and the fixed edge of the bonnet ====
  const nose=(x,y,l=0)=>z([x,y,.090+push(x,.09)-.034*Math.sin(Math.PI*unit((y-.18)/.66))-l]);
  // (the dark top runs down over the nose to a rounded tongue)
  const tongue=x=>.640+.150*unit(Math.abs(x)/.50)**2.2;
  twin(()=>{
   const n=pick(12,8,4,2),top=K(n,1,2),ds=[.09,.12,.16,.22,...K(pick(16,9,5,3),.30,1.62)],mid=K(pick(14,9,5,3),0,1);
   face(ds.map(d=>top.map(k=>at(d,k))),...P,[.3,1,-.1]);
   // the side ahead of the timber, drawn finely round the opening
   const arcs=K(pick(26,16,9,5),-Math.PI/2,Math.PI/2).map(a=>A+.010+.415*Math.sin(a)),us=[.09,.095,.10,.11,...arcs.map(cut),...K(pick(5,3,2,1),1.12,1.62)].filter((_,i)=>hi||i%2===0||i>3);
   face(K(pick(9,5,3,2),2,3).map(k=>us.map(d=>at(d,k))),...P,O);
   if(hi)face([0,.028].map(o=>us.map(d=>{const p=fore(d,3);return z([p[0]-o,p[1]+o*.1,p[2]]);})),...P,D);
   if(close)face([[0,.001],[.006,.007],[.020,.007],[.026,.001]].map(([o,l])=>arcs.map(d=>{const q=(d-A-.010)/.415,y=Math.max(.180,arch(d)+o*Math.sqrt(1-q*q));return flank(cut(d+o*q),y,l);})),...P,O);
   // the face: dark tongue above, colour round it and down to the chin
   face(range(pick(6,4,2,1),t=>mid.map(k=>{const p=fore(.09,k);return nose(p[0],mix(p[1],tongue(p[0]),t));})),...K0,F);
   face(range(pick(8,5,3,1),t=>[...mid,...top.slice(1)].map(k=>{const p=fore(.09,k),a=k<=1?tongue(p[0]):p[1];return nose(p[0],mix(a,.205,t));})),...P,F);
   if(hi)face([[0,0],[.05,.012]].map(([b,h])=>K(8,0,.785).map(x=>{const p=nose(x,.205);return [p[0],p[1]+h,p[2]+b];})),ink,satin,D);
   // the rim round the bay, and the dark cowl behind it
   face([.09,.13,LID[0]].map(d=>mid.map(k=>at(d,k))),...K0,U);
   face(K(pick(14,8,5,2),LID[0],LID[1]).map(d=>[LID[2],1].map(k=>at(d,k))),...K0,U);
   face([LID[1],1.40,1.62].map(d=>mid.map(k=>at(d,k))),...K0,U);
   if(hi){face([[0,0],[-.014,-.016],[-.050,-.024]].map(([l,h])=>K(pick(14,8,4,2),LID[0],LID[1]).map(d=>{const p=at(d,LID[2]);return [p[0]+l,p[1]+h,p[2]];})),ink,satin,[-1,.6,0]);
    bead((d,k,l)=>at(d,k,l),K(pick(22,12,6,3),.095,1.50).map(d=>[d,1.0]),.012,.005,deep,satin,U);}
   // lamps let into the ends of the wings
   {const o=turned(nose(.655,.700),[.30,.05,-1]),N=pick(34,20,10,6);spin(g,o,hi?[[.112,-.030],[.112,.004],[.104,.014],[.094,.014],[.086,.002]]:[[.108,-.03],[.100,.012]],N,...bright);spin(g,o,[[.092,.002],[.074,.018],[.040,.030],[.0005,.034]],N,clear,LENS);
    if(close)for(let j=-3;j<4;j++){const x=j*.022,h=.080*Math.sqrt(1-(x/.082)**2);face([-.0018,.0018].map(w=>K(6,-1,1).map(t=>{const y=t*h,r=Math.hypot(x+w,y);return o(r,.036-.034*(r/.092)**2,Math.atan2(y,x+w));})),[.55,.56,.58],METAL,F);}}
  });
  // Grille: a wide mouth in a bright frame, toothed from side to side.
  {const M=[-.560,.560,.290,.535],mouth=(o,l)=>{const p=rounded([M[0]-o,M[1]+o,M[2]-o,M[3]+o],.070+o*.6,R+1);return [...p,p[0]].flatMap((q,i,a)=>i<a.length-1&&(i+1)%(R+2)===0?K(i%(2*R+4)>R+1?2:10,0,1).slice(0,-1).map(t=>[mix(q[0],a[i+1][0],t),mix(q[1],a[i+1][1],t)]):[q]).map(([x,y])=>nose(x,y,l));};
   const pit=dense([...rounded(M,.070,R+1),rounded(M,.070,R+1)[0]],.09);face([pit.map(([x,y])=>nose(x,y,.004)),pit.map(([x])=>nose(x*.96,.412,.004))],deep,satin,F);
   if(hi)face([[.030,.001],[.026,.022],[.012,.030],[0,.022],[-.004,.004]].filter((_,i)=>close||i%2===0).map(([o,l])=>mouth(o,l)),...bright,F);
   const n=hi?11:5;for(let j=0;j<n;j++){const x=mix(-.485,.485,j/(n-1)),w=hi?.026:.036;
    grid(g,range(pick(12,7,4,2),t=>{const y=mix(.292,.533,t),s=Math.sin(Math.PI*unit(mix(.06,.94,t))),b=.62+.38*Math.abs(Math.sin(Math.PI*2*t+.35));return range(pick(8,6,4,2),u=>{const a=mix(-Math.PI/2,Math.PI/2,u);return nose(x+w*b*s**.35*Math.sin(a),y,.004+.044*b*s**.5*Math.cos(a));});}),...bright,true);}}
  // Bumpers: one round-faced blade that wraps the corners at each end.
  {const sec=[[.290,-.030],[.288,.020],[.270,.046],[.235,.052],[.200,.046],[.182,.020],[.180,-.030]].filter((_,i)=>close||i%2===0||i===3),X=K(pick(30,18,10,6),-1,1);
   face(sec.map(([y,l])=>X.map(t=>{const x=.835*Math.sin(t*Math.PI/2),p=Math.min(1,Math.abs(x)/.835);return z([x,y,.030+.300*p**4.5-l]);})),...bright,F);
   if(close)twin(()=>drum([.300,.236,-.018],'z',[[.012,0],[.012,-.010],[.0005,-.012]],...bright,8));
   if(hi)twin(()=>rod([[.300,.230,.03],[.300,.200,.300]],.020,coal,satin,6));}

  // ==== timber sides: one skin from the sill to the belt, ribs and framed panels on it ====
  const FRONT=y=>1.500+.012*smooth((y-.5)/.4),AFT=y=>BACK(y)-.115;
  twin(()=>{
   const ys=K(pick(8,5,3,2),.170,BELT);
   face(ys.map(y=>[...K(pick(6,4,2,1),FRONT(y),2.720),...K(pick(9,5,3,1),2.720,AFT(y)).slice(1)].map(d=>flank(d,y,.006))),...WOOD,O);
   if(hi){face([0,.006].map(l=>ys.map(y=>flank(FRONT(y),y,l))),...WOOD,F);face([0,.006].map(l=>ys.map(y=>flank(AFT(y),y,l))),...WOOD,B);}
   // below it the sill, and the painted corner behind it
   face([.170,.230,.262].map((y,i)=>K(pick(9,5,3,1),1.500,3.10).map(d=>flank(d,y,i===2?.007:.011))),...P,O);
   face(ys.map(y=>[AFT(y),AFT(y)+.05,BACK(y)-.012].map(d=>flank(d,y))),...P,O);
   const lay=(d,y,l)=>flank(d,y,l+.006),rib=(pts,w=.021,h=.010)=>bead(lay,dense(pts,.22),w,h,...RIB,O);
   rib([[1.520,.905],[2.700,.905]]);rib([[2.740,.905],[AFT(.905)-.02,.905]]);rib([[1.520,.585],[2.700,.585]]);rib([[2.740,.585],[AFT(.585)-.02,.585]]);rib([[1.520,.285],[2.985,.285]]);
   rib([[1.524,.285],[1.524,.905]]);rib([[AFT(.40)-.022,.40],[AFT(.905)-.022,.905]]);
   if(hi){rib([[2.698,.285],[2.698,.905]],.018);rib([[2.752,.285],[2.752,.905]],.018);}
   // panels in white frames; the last one is a long sliver that turns down to a point ahead of the skirt
   const sheets=[[[1.580,.625],[2.640,.625],[2.640,.862],[1.655,.862],[1.580,.800]],[[1.580,.322],[2.640,.322],[2.640,.550],[1.580,.550]],[[2.815,.625],[AFT(.625)-.080,.625],[AFT(.862)-.080,.862],[2.815,.862]]];
   const N=pick(12,8,4,1);
   for(const s of sheets){const span=(y,side)=>{let a=side?-9:9;s.forEach((p,i)=>{const q=s[(i+1)%s.length];if((p[1]-y)*(q[1]-y)<=1e-9&&Math.abs(p[1]-q[1])>1e-6){const x=mix(p[0],q[0],unit((y-p[1])/(q[1]-p[1])));a=side?Math.max(a,x):Math.min(a,x);}});return a;};
    const y0=s[0][1],y1=s[2][1],yy=s.length>4?[y0,.70,.800,y1]:[y0,(y0+y1)/2,y1];face(yy.map(y=>K(N,span(y,0),span(y,1)).map(d=>lay(d,y,.004))),...P,O);
    bead(lay,dense([...s,s[0]],.18).slice(0,-1),.0095,.007,...WHITE,O,true);}
   const sliver=[[2.815,.550],[AFT(.55)-.070,.550],[AFT(.50)-.060,.503],[2.905,.503],[2.890,.455],[2.975,.330],[2.815,.330]];
   face([.550,.503].map(y=>K(N,2.815,AFT(y)-.065).map(d=>lay(d,y,.004))),...P,O);face([[.503,2.905],[.455,2.890],[.330,2.975]].map(([y,e])=>[2.815,e].map(d=>lay(d,y,.004))),...P,O);
   bead(lay,dense([...sliver,sliver[0]],.20).slice(0,-1),.0085,.007,...WHITE,O,true);
   if(close){
    // the shut line of the door between the two posts, its handle, a few lines of grain
    bead(lay,dense([[2.725,.200],[2.725,.930]],.1),.0045,.001,deep,satin,O);bead(lay,dense([[1.560,.262],[2.725,.262]],.2),.0035,.001,deep,satin,O);
    form(flank(2.61,.882,.030)[0],[[2.530,.010,.876,.888],[2.550,.024,.870,.894],[2.650,.024,.870,.894],[2.670,.010,.876,.888]],...bright,{e:2.4,seg:12});
    for(const [a,b,y] of [[1.56,2.66,.905],[1.60,2.60,.588],[2.80,4.25,.908],[2.80,4.40,.582],[1.60,2.90,.287],[2.9,4.1,.900],[1.8,2.5,.580]])for(const o of hero?[-.009,.004]:[-.004])bead(lay,K(10,a,b).map(d=>[d,y+o+.0035*Math.sin(d*7+y*30)]),.0014,.0122,grain,timber,O);}
  });

  // ==== the glazed sides: timber frames round two long windows; dark pillars, screen and roof ====
  const TALL=.330,LONG=[1.010,1.590],side=(s,t,l=0)=>{const v=t/TALL,i=s<=LONG[0]?0:1,u=i?(s-LONG[0])/LONG[1]:s/LONG[0];return z(wall(mix(EDGE[i](v),EDGE[i+1](v),u),v,l));};
  const S1=LONG[0]+LONG[1],holes=[[.110,.920,.040,.290],[1.120,2.485,.040,.290]];
  const screen=(s,v,l=0)=>{const q=Math.abs(s),t=roof(1.880,q),b=[.705*q,1.066-.098*q*q,1.300+.245*q*q];return [Math.sign(s)*mix(b[0],t[0],v),mix(b[1],t[1],v)+l*.6,dz(mix(b[2],t[2],v))-l*.8];};
  twin(()=>{
   [[0,LONG[0]],[LONG[0],S1]].forEach(([a,b],i)=>{
    if(hi){const w=window(side,[a,b,0,TALL],holes[i],i?.045:.050);face(w.panel,...WOOD,O);face([w.grow(.034,.001),w.grow(.027,.010),w.grow(.008,.010),w.grow(0,.002),w.grow(0,-.008)].filter((_,j)=>close||j!==2),...RIB,O);}
    else face([0,TALL].map(t=>K(2,a,b).map(s=>side(s,t))),...WOOD,O);
    glaze(side,holes[i],O,hi?-.016:.006);});
   if(close)bead(side,K(8,.010,TALL-.01).map(t=>[LONG[0]-.004,t]),.0040,.001,deep,satin,O);
   // the pillar beside the screen, and the round behind the last window
   face(K(pick(5,3,2,1),0,1).map(t=>K(pick(5,4,2,1),0,1).map(v=>{const p=screen(1,v),q=side(0,v*TALL),a=t*Math.PI/2;return [mix(p[0],q[0],Math.sin(a)),mix(p[1],q[1],t),mix(p[2],q[2],1-Math.cos(a))];})),...K0,[1,.2,-1]);
   face([[-.115,.008],[-.060,.010],[-.012,.004],[0,-.004]].map(([o,l])=>K(4,0,1).map(v=>{const d=BACK(mix(BELT,1.265,v));return z(wall(d+o,v,l));})),...K0,O);
   // screen, in two flat panes
   const h=[.040,.930,.130,.905];if(hi){const w=window(screen,[0,1,-.10,1],h,.075);face(w.panel,...K0,[0,.5,-1]);if(close)face([w.grow(.030,.001),w.grow(.024,.008),w.grow(.006,.008),w.grow(-.002,-.004)],...bright,[0,.5,-1]);}else face([0,.5,1].map(x=>[-.1,1].map(v=>screen(x,v))),...K0,[0,.5,-1]);
   glaze(screen,h,[0,.5,-1],hi?-.012:.008);
   if(close){const p=screen(.30,.10),q=screen(.62,.52);rod([p,q].map(([x,y,w])=>[x,y+.010,w-dz(0)-.010]),.0055,ink,satin,5);rod([screen(.42,.60),screen(.66,.30)].map(([x,y,w])=>[x,y+.012,w-dz(0)-.012]),.0050,ink,satin,5);}
   // roof: a dark skin turned over at the front and back
   const ks=K(pick(18,11,6,3),0,1),rows=K(pick(20,12,7,4),1.880,4.240);
   face([ks.map(k=>{const p=roof(1.880,k);return z([p[0]*.99,p[1]-.026,p[2]+.012]);}),...rows.map(d=>ks.map(k=>z(roof(d,k)))),ks.map(k=>{const p=roof(4.240,k);return z([p[0],p[1]-.030,p[2]+.014]);})],...K0,U);
   if(hi)bead((d,l0,l)=>{const p=roof(d,1);return z([p[0]+.003+l,p[1]+l0,p[2]]);},K(pick(18,10,5,2),1.890,4.235).map(d=>[d,-.004]),.010,.008,...K0,O);
   if(hi)face(rows.map(d=>ks.map(k=>{const p=roof(d,k);return z([p[0]*.97,p[1]-.032,p[2]]);})),[.42,.40,.35],hide,D);
   // on it a panel of flames in a white frame each side of a broad white stripe
   const deck=(d,x,l)=>{const p=roof(d,x/SPAN(d),l+.002);return z([x,p[1],p[2]]);},Y=K(pick(14,9,4,2),1.960,4.060);
   face(Y.map(d=>K(pick(6,4,2,1),.235,.535).map(x=>deck(d,x,.004))),...P,U);face(Y.map(d=>[0,.09,.185].map(x=>deck(d,x,.004))),...WHITE,U);
   bead(deck,dense([[1.960,.235],[4.060,.235],[4.060,.535],[1.960,.535],[1.960,.235]],.22).slice(0,-1),.0110,.007,...WHITE,U,true);
  });
  if(hi)rod([screen(0,-.02,.004),screen(0,1,.002)].map(([x,y,w])=>[x,y,w-dz(0)]),.012,...K0,6);

  // ==== the back: a timber gate between painted corners, three lights over it, the middle one open for the board ====
  const gate=(x,y,l=0)=>z([x,y,BACK(y)+.060*(1-unit(Math.abs(x)/.86)**4)+l]),GX=.580;
  const upper=(x,v,l=0)=>{const y=mix(BELT,1.238,v),X=mix(.835,.612,v);return gate(x*X,y,l);};
  twin(()=>{
   const ys=K(pick(6,4,2,1),.350,BELT),edge=y=>sideX(BACK(y)-.012,y);
   face(ys.map(y=>K(pick(8,5,3,1),0,1).map(t=>{const x=mix(GX,edge(y),t);return z([x,y,mix(gate(x,y)[2]-dz(0),BACK(y)-.012,smooth((t-.70)/.30))]);})),...P,B);
   face(ys.map(y=>K(pick(6,4,2,1),0,GX).map(x=>gate(x,y,.006))),...WOOD,B);if(hi)face([0,.006].map(l=>ys.map(y=>gate(GX,y,l))),...WOOD,O);
   const lay=(x,y,l)=>gate(x,y,l+.006),X=K(pick(6,4,2,1),0,GX-.024);
   for(const y of [.905,.690,.412])bead(lay,X.map(x=>[x,y]),.020,.010,...RIB,B);bead(lay,K(4,.412,.905).map(y=>[GX-.022,y]),.021,.010,...RIB,B);
   for(const [a,b] of [[.722,.872],[.446,.656]]){face([a,b].map(y=>K(pick(5,3,2,1),0,GX-.062).map(x=>lay(x,y,.004))),ink,gloss,B);
    if(hi)for(const [x0,y0,l,h,w,k] of a>.7?[[.0,.800,.44,.030,.028,1],[.03,.752,.40,.020,.014,-1]]:[[.0,.575,.45,.045,.034,1],[.04,.490,.42,.020,.020,-1],[.0,.615,.30,.015,.014,1]])face([-1,1].map(e=>K(pick(12,8,4,2),0,1).map(t=>lay(x0+l*t,y0+h*t+.016*k*Math.sin(t*Math.PI*1.7)+e*w*(1-t)**.75*(1-.25*Math.sin(t*Math.PI))*(x0?Math.sqrt(Math.min(1,t*4)):1),.0065))),...WHITE,B);bead(lay,dense([[0,b],[GX-.062,b],[GX-.062,a],[0,a]],.1),.0080,.007,...WHITE,B);}
   // the three lights
   const post=.300,h=[[.352,.900,.13,.93]];
   if(hi){const w=window(upper,[post,1,0,1],h[0],.060);face(w.panel,...K0,B);if(close)face([w.grow(.028,.001),w.grow(.022,.008),w.grow(.006,.008),w.grow(-.002,-.002)],...RIB,B);
    face([0,.13].map(v=>[0,post].map(x=>upper(x,v))),...K0,B);face([.95,1].map(v=>[0,post].map(x=>upper(x,v))),...K0,B);face([0,-.030].map(l=>K(3,.13,.95).map(v=>upper(post,v,l))),...K0,I);}
   else{face([0,1].map(v=>[post,1].map(x=>upper(x,v))),...K0,B);}
   glaze(upper,h[0],B,hi?-.012:.008);
   // ---- the skirt over the rear wheel, drawn out into the tail, and the shelf between them ----
   const T=d=>flow([[3.00,.385],[3.60,.398],[4.30,.386],[4.76,.362],[5.02,.305],[END,.262]],d),L=d=>flow([[3.00,.165],[4.30,.165],[END,.200]],d),plan=d=>flow([[3.00,.004],[3.05,.030],[3.30,.046],[4.40,.046],[4.90,.034],[END,.020]],d);
   const Q=K(pick(12,7,4,2),0,1),Ds=[3.00,3.02,3.05,...K(pick(20,12,6,4),3.12,4.90),...K(pick(5,3,1,1),4.90,5.05).slice(1)];
   const pod=(d,q)=>{const y=mix(T(d),L(d),q),s=Math.sin(Math.PI*mix(.02,.62,q))**.55;return z([sideX(Math.min(d,4.76),y)-(d>4.76?(d-4.76)*.10:0)+plan(d)*s-(q===0?.010:0),y,d+(q)*.030*(1-unit((d-3.0)/.2))]);};
   face(Ds.map(d=>Q.map(q=>pod(d,q))),...P,O);face([0,1].map(k=>Q.map(q=>{const p=pod(3.00,q);return [p[0]-k*.03,p[1],p[2]];})),...P,F);
   if(hi)face([0,1].map(k=>Ds.map(d=>{const p=pod(d,1);return [p[0]-k*.06,p[1]+k*.004,p[2]];})),...P,D);
   const last=Q.map(q=>pod(5.05,q)),lx=t=>[...K(pick(12,8,4,2),0,.90),1].map(u=>u*last[0][0]);
   const curl=(x,k)=>k*(1-unit(x/last[0][0])**6);
   face([[4.740,.375,0],[4.85,.352,0],[4.95,.330,0],[5.03,.306,.010],[5.05,.296,.030]].map(([d,y,c])=>lx().map(x=>z([x*(d<5?sideX(4.76,.36)/last[0][0]*1.0:1),y-.014*unit(x/.8)**4,d+curl(x,c)]))),...P,U);
   // the end of the tail: a rounded lip and the panel under it
   face([[.296,.030],[.270,.052],[.235,.056],[.205,.044],[.190,.020]].map(([y,c])=>lx().map(x=>z([x*(1+.004),y-.014*unit(x/.8)**4*(y>.28?1:.3),5.05+curl(x,c)+.004]))),...P,B);
   {const o=turned(z([.660,.250,5.088]),[.18,0,1]),N=pick(20,12,7,5);spin(g,o,[[.036,-.02],[.036,.012],[.029,.016]],N,...bright);spin(g,o,[[.030,.010],[.018,.022],[.0005,.025]],N,scarlet,LIGHT);}
   if(hi){rod([[.420,.150,4.40],[.420,.145,5.10]],.026,...bright,pick(14,9,6,4));drum([.420,.145,5.112],'z',[[.030,-.03],[.031,.004],[.022,.004],[.021,-.02]],...bright,pick(18,12,7,5));}
  });
  // a plate let into the shelf's lip
  if(hi){const card=(u,v,l)=>z([u,.243+v,5.110+l]);face([-.036,.036].map(v=>[-.105,.105].map(u=>card(u,v,.002))),[.62,.50,.10],enamel,B);if(close)letters(g,card,'WAVE 49',0,0,.170,.040,[.020,.022,.05],enamel,{lift:.004,pen:.20,gap:1.35});}

  // ==== the board: a long plank that rises from behind the seats and out of the middle light ====
  {const a=[2.780,.800],b=[4.880,1.262],W=t=>.235*Math.sin(Math.PI*Math.min(.5,(t+.004)*1.9/2+.0))**.62*(1-.50*smooth((t-.55)/.45)),line=t=>[mix(a[0],b[0],t),mix(a[1],b[1],t)-.035*Math.sin(Math.PI*t)];
   const TT=[0,.01,.03,.07,...K(pick(18,10,6,3),.13,.97)],sec=pick(12,8,6,4);
   grid(g,TT.map(t=>{const [d,y]=line(t),w=Math.max(.004,W(t)),h=.030*Math.min(1,(t+.02)*12);return range(sec*2,s=>{const q=s*2*Math.PI,c=Math.cos(q),v=Math.sin(q);return z([w*Math.sign(c)*Math.abs(c)**.55,y+h*Math.sign(v)*Math.abs(v)**.8,d-.21*h*v]);});}),ivory,gloss,true);
   // its tail is cut to two points; one fin stands under it, a dark line runs down the middle
   twin(()=>{const [d,y]=line(.97),w=W(.97),n=[[0,0],[.35,.015],[.75,.095],[1,.110]];face([.028,-.028].flatMap((h,i)=>i?[n.map(([u,o])=>z([w*u,y+o*.2+h,d+o]))]:[n.map(([u])=>z([w*u,y+h,d-.006])),n.map(([u,o])=>z([w*u,y+o*.2+h*.8,d+o]))]),ivory,gloss,U);face([n.map(([u])=>z([w*u,y-.028,d-.006])),n.map(([u,o])=>z([w*u,y+o*.2-.026,d+o]))],ivory,gloss,D);});
   {const [d,y]=line(.925);for(const s of [-1,1])face([[[-.110,.020],[.045,.050]],[[-.030,.090],[.075,.105]],[[.045,.150],[.105,.150]]].map(r=>r.map(([o,h])=>z([s*.006*(1-h*4),y+h,d+o]))),ivory,gloss,[s,0,0]);}
   if(hi)face([-.006,.006].map(x=>K(12,.04,.96).map(t=>{const [d,y]=line(t);return z([x,y+.0315*Math.min(1,(t+.02)*12),d]);})),scarlet,enamel,U);}

  // ==== inside: pale buckets, a dash, the wheel, a slatted floor for the board ====
  if(hi){
   twin(()=>{
    face([1.45,2.90].map(d=>[0,.80].map(x=>z([x,.260,d]))),coal,hide,U);face(K(3,1.52,2.92).map(d=>[.26,.60,.925].map(y=>z([sideX(d,y)-.045,y,d]))),[.40,.385,.34],hide,I);
    face([[.27,1.50],[.70,1.56],[.930,1.66],[.985,1.60],[1.000,1.46]].map(([y,d])=>[0,.40,.74].map(x=>z([x*(y>.95?.88:1),y,d]))),ink,hide,[0,.5,1]);
    form(.350,[[2.200,.44,.34,.52],[2.230,.52,.32,.57],[2.620,.52,.32,.55],[2.650,.48,.34,.52]],ivory,hide,{e:4,seg:16});form(.350,[[2.580,.44,.50,1.00],[2.610,.50,.48,1.07],[2.700,.50,.48,1.08],[2.730,.44,.50,1.02]],ivory,hide,{e:4,seg:16});
    face([.26,.560].map(y=>[0,.80].map(x=>z([x,y,2.92]))),oak,timber,F);face(K(3,2.92,4.45).map(d=>[.560,.925].map(y=>z([sideX(d,y)-.045,y,d]))),oak,timber,I);
   });
   for(let j=0;j<8;j++)face([2.92,4.44].map(d=>[0,.185].map(x=>z([-.760+j*.190+x,.560,d]))),oak.map(v=>v*(j%2?1:.80)),timber,U);
   {const v=g.n,o=turned(z([-.350,.965,1.880]),[0,.50,.87]);spin(g,(r,_,a)=>o(.180+.012*Math.cos(r*2*Math.PI),.012*Math.sin(r*2*Math.PI),a),range(pick(6,4,4,4),t=>[t,0]),pick(28,16,9,8),ivory,gloss);
    for(let k=0;k<3;k++){const a=k*2*Math.PI/3+.5;g.tube([o(.02,-.02,a),o(.175,0,a)],.007,.007,{sides:5,c:bright[0],m:plated,up:[0,1,0]});}for(let i=v;i<g.n;i++){const k=i*17;g.v[k+13]=-.350;g.v[k+14]=.965;g.v[k+15]=dz(1.880);g.v[k+16]=3;}
    g.tube([o(0,-.01,0),z([-.350,.78,1.62])],.016,.016,{sides:7,c:ink,m:gloss,up:[1,0,0]});}
   if(close)for(const x of [-.43,-.27])spin(g,turned(z([x,.880,1.640]),[0,.35,1]),[[.050,0],[.050,.010],[.040,.012],[.0005,.008]],16,...bright);
  }

  // ==== engine: a flat-topped V8 with finned heads and three small carburettors in a dark bay ====
  if(hi){
   twin(()=>{
    face(K(3,.22,1.26).map(d=>[.26,.52,FOLD(d)-.035].map((y,i)=>z([Math.min(.50,HALF(d)-.04+(i<2?-.02:0)),y,d]))),ink,satin,I);face([.22,1.26].map(d=>[0,.50].map(x=>z([x,.262,d]))),ink,satin,U);
    face([.262,.90].map(y=>[0,.58].map(x=>z([x,y,1.262]))),ink,satin,F);face([.262,.80].map(y=>[0,.46].map(x=>z([x,y,.200]))),ink,satin,B);
    const lean=(x,y,d)=>z([.150+x*.86+y*.50,.720-x*.50+y*.86,d]),slab=(x0,x1,y0,y1,d0,d1,c,m)=>{const q=[[x0,y0],[x0,y1],[x1,y1],[x1,y0],[x0,y0]];face([d0,d1].map(d=>q.map(([x,y])=>lean(x,y,d))),c,m,[.6,.8,0]);for(const [d,n] of [[d0,F],[d1,B]])face([[q[0],q[1]],[q[3],q[2]]].map(r=>r.map(([x,y])=>lean(x,y,d))),c,m,n);};
    slab(-.100,.110,-.300,.010,.480,1.140,[.10,.16,.10],satin);slab(-.095,.105,.010,.055,.490,1.130,...bright);
    if(close)for(let j=0;j<9;j++)slab(-.082+j*.021,-.074+j*.021,.055,.078,.505,1.115,...bright);
    if(close)for(let j=0;j<4;j++){const d=.560+j*.165;rod([[...lean(.020,.070,d)].map((v,i)=>i===2?v-dz(0):v),[.190,.830,d+.01],[.120,.840,d+.05],[.040,.800,1.060]],.0065,[.60,.40,.05],gloss,5);}
    rod([[.300,.540,.560],[.350,.500,.700],[.345,.420,1.16]],.036,...bright,pick(12,8,5,4));
    if(close){form(.400,[[.300,.150,.560,.700],[.310,.160,.555,.705],[.480,.160,.555,.705],[.490,.150,.560,.700]],ink,gloss,{e:9,seg:14});for(const d of [.35,.44])drum([.400,.705,d],'y',[[.014,0],[.014,.016],[.0005,.018]],...bright,8);}
   });
   crate([-.130,.130,.300,.720,.470,1.150],[.10,.16,.10],satin);crate([-.085,.085,.700,.790,.510,1.090],...bright);
   for(let j=0;j<3;j++){const d=.600+j*.190;drum([0,.790,d],'y',[[.050,0],[.050,.030],[.040,.040],[.040,.070],[.056,.078],[.056,.104],[.040,.112],[.0005,.114]],...bright,pick(22,14,8,6));}
   form(0,[[.215,.66,.30,.78],[.235,.70,.29,.80],[.290,.70,.29,.80],[.310,.66,.30,.78]],[.05,.052,.056],satin,{e:9,seg:18});
   drum([0,.560,.400],'z',[[.0005,-.040],[.030,-.040],[.034,-.01],[.075,-.01],[.080,.02],[.060,.03],[.060,.07]],...bright,pick(26,16,8,6));
   if(close){for(let k=0;k<4;k++){const a=k*Math.PI/2+.4,c=Math.cos(a),s=Math.sin(a);face([[-.030,-.008],[.030,.010]].map(([w,o])=>[.035,.165].map(r=>z([r*c-w*s,.560+r*s+w*c,.352+o]))),scarlet,gloss,F);face([[-.030,-.008],[.030,.010]].map(([w,o])=>[.035,.165].map(r=>z([r*c-w*s,.560+r*s+w*c,.353+o]))),scarlet,gloss,B);}
    rod([[.060,.750,.300],[.080,.780,.400],[.090,.790,.520]],.024,ink,satin,9);}
  }
  // a thin red line on each tyre
  for(const k of [0,1]){const T=k?G.rR:G.rF;hoop(ctx,k,[[T-.040,.0010],[T-.038,.0065],[T-.027,.0065],[T-.025,.0010]],[.66,.020,.016],enamel);}

  const mark=g.n;
  // ==== everything from here on is the bonnet's lid: it lifts at the front ====
  {const D0=LID[0]+.004,D1=LID[1]-.004,k=K(pick(16,10,5,3),0,LID[2]-.012),L=K(pick(22,12,6,3),D0,D1),under=(d,q)=>{const p=at(d,q);return [p[0]*.985,p[1]-.018,p[2]];};
   twin(()=>{
    face(L.map(d=>k.map(q=>at(d,q))),...K0,U);
    if(hi){face(L.map(d=>k.map(q=>under(d,q))),coal,satin,D);face([0,1].map(j=>L.map(d=>j?under(d,LID[2]-.012):at(d,LID[2]-.012))),...K0,O);for(const [d,n] of [[D0,F],[D1,B]])face([0,1].map(j=>k.map(q=>j?under(d,q):at(d,q))),...K0,n);
     // two ribs under it and a hem round its edge
     bead((d,q,l)=>{const p=under(d,q);return [p[0],p[1]-l,p[2]];},K(10,.26,1.18).map(d=>[d,.45]),.016,.014,coal,satin,D);
     face([[0,.0005],[.020,.010],[.036,.010],[.056,.0005]].map(([o,l])=>L.map(d=>{const p=at(d,LID[2]-.03-o,0);return [p[0],p[1]-.018-l,p[2]];})),coal,satin,D);}
    // a low fold down the middle
    if(hi)face([[0,.007],[.012,.004],[.026,.0005]].map(([x,l])=>L.map(d=>{const p=at(d,0,l);return [x,p[1],p[2]];})),...K0,U);
   });}
  ctx.frame=[mark,g.n];
 },
 };
}

export function openers13g(){
 return {
 // The bonnet lifts at the front about a pin ahead of the screen.
 passion({g,G,frame:[a,b]}){for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=PIN[0];g.v[o+15]=G.z0+PIN[1];g.v[o+16]=7.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES13G,wheels:WHEELS13G,features:features13g,openers:openers13g};
