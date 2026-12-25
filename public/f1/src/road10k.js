// The classic phaeton of 1937, one of the 2010 Red Line Club releases: a coffin of a nose ribbed right round, front wings like
// drops of water, a round tail under a cloth top, two carburettors out through the bonnet. The bonnet turns up at the cowl. In the
// form of road12w.js, from photographs of the casting and the drawings on its card; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {range,undress,facing} from './road21forms.js?v=1';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t,Q=Math.PI/2;
// A smooth curve through [distance, value] points.
const flow=l=>d=>{
 if(d<=l[0][0])return l[0][1];if(d>=l.at(-1)[0])return l.at(-1)[1];
 let i=1;while(d>l[i][0])i++;
 const S=j=>(l[j][1]-l[j-1][1])/(l[j][0]-l[j-1][0]),M=j=>j<1?S(1):j>=l.length-1?S(l.length-1):S(j)*S(j+1)<=0?0:2*S(j)*S(j+1)/(S(j)+S(j+1));
 const h=l[i][0]-l[i-1][0],t=(d-l[i-1][0])/h,a=t*t*(3-2*t);
 return l[i-1][1]*(1-a)+l[i][1]*a+h*(t*(1-t)**2*M(i-1)-t*t*(1-t)*M(i));
};

// Distances run back from the front bumper. Axles, length, hub and wheel openings; the nose, the back of the bonnet, the
// cockpit's ends, the tail; the foot of the body, the foot of the lid; the pin [height, distance].
const A=.700,Z=3.875,L=4.880,HUB=.368,OPEN=.408,NOSE=.440,LID=1.700,SCREEN=1.965,BACK=3.700,TAIL=4.740,LOW=.300,LIP=.872,PIN=[1.075,1.690];
const W0=flow([[NOSE,.250],[.70,.325],[1.00,.410],[1.40,.492],[1.72,.545],[2.00,.580],[2.50,.640],[3.00,.700],[3.40,.735],[3.75,.735],[4.10,.690],[4.40,.590],[TAIL,.420]]);
const round=(u,p)=>u>=1?1:u<=0?0:(1-(1-u)**p)**(1/p);
const WIDE=d=>W0(d)*round((d-NOSE)/.170,2.5)*round((TAIL-d)/.200,2.2);
const TOP=flow([[NOSE,1.020],[.52,1.062],[.75,1.082],[1.20,1.100],[1.72,1.118],[2.00,1.122],[2.80,1.120],[3.50,1.112],[3.75,1.090],[4.00,1.030],[4.25,.920],[4.50,.740],[4.66,.580],[TAIL,.440]]);
const POWER=flow([[NOSE,3.6],[1.70,4.6],[2.4,6.5],[3.3,6.5],[4.0,3.4],[TAIL,2.4]]);
// The section of the body: a runs from the foot of the flank, 0, over the shoulder to the middle, 1; under the lip it hangs straight.
const shell=(d,a,l=0)=>{const n=2/POWER(d),t=a*Q,lo=LOW+.16*smooth((d-4.2)/.5),h=TOP(d),c=Math.max(0,Math.cos(t))**n,s=Math.max(0,Math.sin(t))**n,y=lo+(h-lo)*s;return [WIDE(d)*c-.020*unit((.62-y)/.32)**2*(d<TAIL-.3?1:0)+l*Math.cos(t),y+l*Math.sin(t),d];};
// Where that section passes a height, or a width.
const seek=(d,f)=>{let a=0,b=1;for(let i=0;i<22;i++){const m=(a+b)/2;if(f(shell(d,m)))a=m;else b=m;}return a;};
const atY=(d,y)=>seek(d,p=>p[1]<y),atX=(d,x)=>seek(d,p=>p[0]>x);
const FRONT=[[.200,.420,-80],[.235,.560,-67],[.330,.735,-48],[.470,.850,-28],[.670,.895,-6],[.870,.872,14],[1.030,.808,30],[1.190,.720,45],[1.350,.618,60],[1.490,.530,74],[1.610,.462,86],[1.740,.400,[1.540,.292]],[1.860,.348,[1.780,.288]],[1.960,.306,[1.940,.284]]];
const HIND=[[3.170,.400,-88],[3.220,.585,-76],[3.320,.760,-58],[3.460,.880,-40],[3.660,.940,-18],[3.880,.935,0],[4.070,.880,18],[4.260,.780,38],[4.430,.655,56],[4.560,.530,72],[4.650,.425,84],[4.680,.365,89]];
const inF=flow([[.200,.300],[.50,.290],[.90,.380],[1.40,.470],[1.96,.560]]),outF=flow([[.200,.720],[.290,.850],[.50,.912],[.90,.915],[1.25,.865],[1.60,.765],[1.96,.640]]);
const inR=flow([[3.17,.660],[3.75,.690],[4.25,.600],[4.68,.420]]),outR=flow([[3.17,.800],[3.34,.885],[3.66,.930],[4.08,.920],[4.42,.845],[4.68,.700]]);

export const SHAPES10K={
 cord:{
  // (the skin of the shared body is dropped again in features10k: every panel of this one is its own)
  front:A,length:L,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.02,
  shoulder:[.030,.025],sill:LOW,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.05,.2,0,1],[.05,.2,0,1]],
  body:[[0,.800,.790,.500],[2.00,1.100,1.090,.600],[3.40,1.100,1.090,.700],[L,.900,.890,.700]],
  nose:[[.32,.01],[.60,0],[.78,.004]],tail:[[.32,.01],[.60,0],[.88,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[1.980,.55],top:[2.170,.50,1.440],bow:0,bare:true},a:1.980,b:2.170,c:3.40,d:3.70,base:.600,roof:.520,door:2.90,quarter:3.30,frit:.5},
  seat:2.760,trimming:['#7a3a20','#54240f'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,LOW),floor:()=>LOW,
 },
};
export const WHEELS10K={
 // six slim plated spokes
 cord:{count:6,width:.0190,lip:.024,twist:0,caliper:'#1c1d20',dish:.018,polished:true,hub:true,taper:[1.0,.92,1.0,1.35],cap:'#b8bcc0'},
};

export function features10k(kit){
 const {C,GLASS,LIGHT,LENS,CHROME,METAL,glass,steel,enamel,grille,tint,grid}=kit;
 const {shop,spin,turned}=clubTools(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.50,.03,.12),cloth=C(.86,.02,.06),plated=C(.13,.92,.50),cast=C(.42,.70,.30);
 const deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026],canvas=[.020,.020,.023],tan=[.30,.105,.045],dark=[.16,.050,.020],scarlet=[.70,.016,.014],bright=[[.78,.78,.79],plated],chrome=[steel,CHROME],alloy=[[.52,.53,.55],cast];
 return {
 cord(ctx){
  const {g,G,hero,close,hi,paint,PAINT,dz,twin}=ctx,{rod,drum}=shop(ctx),face=facing(g,grid),P=[paint,PAINT],shut=tint(paint,.14);
  undress(g);
  const F=[0,0,-1],O=[1,0,0],N=[-1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0],z=p=>[p[0],p[1],dz(p[2])],pick=(a,b,c,d)=>hero?a:close?b:hi?c:d,K=(n,a,b)=>range(n,t=>mix(a,b,t));
  const form=(x,rows,c,m,{e=4,seg=16}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?10:hi?6:5,sub:1,c,m});
  const cat=(p,i,t)=>{const l=p.length-1,[a,q,r,s]=[p[Math.max(0,i-1)],p[i],p[i+1],p[Math.min(l,i+2)]];return q.map((_,j)=>.5*(2*q[j]+(r[j]-a[j])*t+(2*a[j]-5*q[j]+4*r[j]-s[j])*t*t+(3*q[j]-a[j]-3*r[j]+s[j])*t**3));};
  const curve=(p,k)=>[...Array.from({length:(p.length-1)*k},(_,i)=>cat(p,Math.floor(i/k),i%k/k)),p.at(-1)];
  const pipe=(pts,r,c,m,n=pick(14,10,6,4),k=pick(5,3,2,1))=>g.tube(curve(pts,k).map(z),r,r,{sides:n,c,m,up:[0,1,0]});
  const skin=(d,a,l=0)=>z(shell(d,a,l)),flat=(d,y,l=0)=>{const p=shell(d,atY(d,y));return [p[0]+l,y,d];};

  // ==== the frame and the axles ====
  twin(()=>pipe([[.32,.40,.18],[.34,.33,.60],[.36,.27,1.30],[.42,.26,2.60],[.42,.30,3.40],[.40,.46,3.85],[.36,.40,4.72]],.038,coal,satin,pick(9,6,4,4)));
  for(const [r,d] of [[G.rF,A],[G.rR,Z]])rod([[-.74,r,d],[.74,r,d]],.034,coal,gloss,pick(12,8,5,4));drum([0,G.rR,Z],'z',[[.0005,-.16],[.110,-.12],[.140,-.02],[.110,.07],[.0005,.13]],coal,gloss,pick(20,12,7,5));
  face([.62,1.9,3.2,4.60].map(d=>[-1,0,1].map(s=>z([s*Math.max(.05,WIDE(d)-.05),.292,d]))),ink,satin,D);

  // ==== the wings, their wells ====
  const wing=(CREST,hub,x0,x1)=>{
   const lip=([, ,w])=>Array.isArray(w)?w:[hub+OPEN*Math.sin(w*Math.PI/180),HUB+OPEN*Math.cos(w*Math.PI/180)],line=curve(CREST.map(p=>[p[0],p[1],...lip(p)]),pick(4,2,1,1));
   const T=[[0,.90],[.05,.965],[.16,.995],[.34,1],[.55,.985],[.74,.930],[.88,.820],[.96,.660],[.995,.460],[1,.240],[.990,.060],[.978,0]].filter((_,i)=>hero||(close?i!==1&&i!==10:hi?[0,3,6,8,11].includes(i):[0,3,7,11].includes(i)));
   const at=([d,y,e,h],[q,f],s=0)=>z([mix(x0(d),x1(d),q)-s*(q>.8?1:.2),mix(h,y,f)-s*(f>.7?1:0),mix(e,d,f)]);
   face(T.map(t=>line.map(p=>at(p,t))),...P,[.35,1,0]);
   if(hi){face(T.map(t=>line.map(p=>at(p,t,.014))),ink,satin,[-.3,-1,0]);face([0,.014].map(s=>line.map(p=>at(p,T.at(-1),s))),...P,D);}
   // the round front, back to the body
   return line;
  };
  const crestF=flow(FRONT.map(p=>[p[0],p[1]])),crestR=flow(HIND.map(p=>[p[0],p[1]]));
  twin(()=>{
   const f=wing(FRONT,A,inF,outF);wing(HIND,Z,inR,outR);
   // aprons between the wings and the body: ahead of the cowl, round the nose, beside the tail
   const ds=K(pick(16,9,5,3),.330,1.92);
   face(range(pick(6,4,2,1),t=>ds.map(d=>{const a=d<NOSE+.02?0:Math.max(0,WIDE(d)-.030),b=inF(d)+.012,y=crestF(d)*.92-.010;return z([mix(a,b,t),mix(Math.min(y,mix(.560,.420,smooth((d-.6)/1.2))),y,t*t),d]);})),...P,U);
   face([0,.35,1].map(k=>K(pick(6,4,2,1),0,1).map(t=>{const b=inF(.33)+.012,y=crestF(.33)*.92-.010;return z([b*t,mix(mix(Math.min(y,.560),y,t*t),.330,k),.330+.06*k*k-.012*Math.sin(Math.PI*k)]);})),...P,F);
   {const near=f.filter(p=>p[0]<.60);face([.90,.45,0].map(q=>near.map(([d,y,e,h])=>z([inF(d)+.002,mix(h,y,q),mix(e,d,q)]))),...P,N);}
   const rs=K(pick(12,7,4,2),3.24,4.60);face([0,.5,1].map(t=>rs.map(d=>{const y=crestR(d)*.92-.012;return z([mix(Math.max(.05,WIDE(d)-.05),inR(d)+.012,t),y-.010*Math.sin(Math.PI*t),d]);})),...P,U);
   for(const [h,x] of [[A,.330],[Z,.480]]){const as=K(pick(16,8,6,3),-1.40,1.44),r=OPEN+.012;face([x,.88].map(q=>as.map(a=>z([Math.min(q,h===A?.88:.90),HUB+r*Math.cos(a),h+r*Math.sin(a)]))),ink,satin,D);face([0,1].map(k=>as.map(a=>z([x,k?HUB+r*Math.cos(a):.34,h+r*Math.sin(a)]))),ink,satin,O);}
   // a lamp's round lid flush in each front wing, a side lamp on its crest
   if(hi){const o=(a,r,l)=>{const x=.640+r*Math.cos(a),y=.600+r*Math.sin(a),k=unit((x-inF(.25))/(outF(.25)-inF(.25))),bow=.050*(k-.42)**2*4;const d=flow([[.40,.198],[.56,.236],[.735,.330],[.85,.47]])(y/.985);return z([x,y,d+bow-l]);};
    const n=pick(30,20,12,8);for(const [r,w] of [[.092,.0035]])face([[r-w,.001],[r,.004],[r+w,.001]].map(([q,l])=>range(n,t=>o(t*4*Q,q,l+.012))),...chrome,F);
    face([.088,.05,.0005].map(r=>range(n,t=>o(t*4*Q,r,.010))),...P,F);}
   {const x=.620,d=.640;form(x,[[d-.12,.004,.905,.910],[d-.09,.044,.895,.935],[d-.03,.058,.892,.944],[d+.06,.042,.892,.932],[d+.15,.004,.892,.898]],...chrome,{e:2.2,seg:14});if(hi)drum([x,.915,d-.105],'z',[[.0005,-.004],[.014,0],[.018,.012]],[.86,.80,.62],LENS,pick(14,9,6,5));}
   // boards: a pair of bright tubes that open out towards the rear wing, a bright shield against the stones
   for(const [o,y,r] of [[0,.352,.040],[.062,.322,.040]])pipe([[.575+o,y-.03,1.90],[.605+o,y,2.02],[.690+o,y+.004,2.60],[.765+o,y+.006,3.08],[.775+o,y-.02,3.18]],r,...bright,pick(16,10,6,4));
   if(close)for(const d of [2.16,2.52,2.90])form(mix(.665,.795,(d-2.16)/.8)-.02,[[d-.026,.190,.300,.400],[d-.018,.200,.296,.406],[d+.018,.200,.296,.406],[d+.026,.190,.300,.400]],...chrome,{e:5,seg:14});
   face([[.400,3.160],[.500,3.168],[.600,3.205],[.680,3.240]].map(([y,d])=>K(3,.700,.850).map(x=>z([x-.03*unit((y-.55)/.15),y,d-.012]))),...bright,F);
  });

  // ==== the nose below the lid: ribs that run right round it, dark between them; behind them the pipes come out ====
  twin(()=>{
   const N0=pick(16,10,6,3),nose=[...K(N0,0,1).map(t=>NOSE+.170*(1-Math.cos(t*Q))),...K(pick(6,4,2,1),.61,1.080).slice(1)];
   const y0=.440,skirt=(d,y,l)=>{const p=shell(d,atY(d,Math.max(y,.62))),s=d-NOSE<.170?Math.sqrt(unit((d-NOSE)/.170)):1;return z([Math.max(0,p[0]-.020*unit((.80-y)/.4)+l*s),y,d-l*(1-s)+.030*unit((.80-y)/.4)]);};
   face(K(pick(8,5,3,1),y0,LIP).map(y=>nose.map(d=>skirt(d,y,0))),deep,satin,[.5,0,-1]);
   const m=pick(9,9,5,3);for(let j=0;j<m;j++){const y=mix(.480,LIP-.018,j/(m-1)),h=.0135*(hi?1:1.8);face((hi?[[-1,.002],[-.7,.017],[.5,.021],[1,.006]]:[[-1,.004],[0,.022],[1,.004]]).map(([k,l])=>nose.map(d=>skirt(d,y+k*h,l))),...P,[.5,.2,-1]);}
   // the panel behind the ribs, sunk, with a bright log and two branches that dive into the wing
   const back=K(pick(6,4,2,1),1.080,LID+.004);face([LIP,.70,.42].map(y=>back.map(d=>z(flat(d,Math.max(y,.60),y>.86?-.012:-.030)).map((v,i)=>i===1?y:v))),coal,satin,O);
   face([0,-.030].map(l=>[LIP,.42].map(y=>z([flat(1.080,Math.max(y,.6))[0]+l,y,1.080]))),...P,B);
   const x=d=>flat(d,.86)[0];
   pipe([[x(1.12)-.03,.826,1.120],[x(1.16)+.030,.826,1.160],[x(1.38)+.034,.826,1.38],[x(1.60)+.030,.826,1.600],[x(1.64)-.03,.826,1.640]],.040,...chrome);
   for(const d of [1.200,1.480]){pipe([[x(d)+.030,.826,d],[x(d)+.085,.790,d+.010],[x(d)+.112,.710,d+.030],[x(d)+.112,crestF(d+.05)*.88,d+.050]],.036,...chrome);if(close)drum([x(d)+.034,.826,d],'z',[[.041,-.046],[.050,-.042],[.050,.042],[.041,.046]],...bright,pick(18,12,8,5));}
   if(close)for(const d of [1.130,1.340,1.625])drum([x(d)+.045,.858,d],'y',[[.014,-.01],[.014,.010],[.0005,.012]],...bright,8);
  });

  // ==== the body from the cowl back: its flanks, the rim of the cockpit, the round tail ====
  twin(()=>{
   const rim=d=>d<SCREEN||d>BACK?1:atX(d,WIDE(d)-.075),as=n=>K(n,0,1);
   const seg=(a,b,n,f)=>{const ds=K(n,a,b);face(as(pick(20,12,6,4)).map(t=>ds.map(d=>skin(d,f(d)*(t<.5?t*2*.62:mix(.62,1,(t-.5)*2)**1)))),...P,[1,.5,0]);};
   seg(LID,SCREEN,pick(5,3,2,1),()=>1);seg(SCREEN,BACK,pick(16,10,5,3),rim);
   // (the tail closes to a rounded end)
   const ts=[...K(pick(9,6,3,2),BACK,4.54),...K(pick(9,6,4,2),0,1).slice(1).map(t=>4.54+.199*Math.sin(t*Q))];
   face(as(pick(20,12,6,4)).map(t=>ts.map(d=>skin(d,t))),...P,[.5,.8,.3]);
   // the padded edge of the cockpit
   const ds=K(pick(14,9,4,2),SCREEN-.01,BACK+.01),edge=d=>shell(d,atX(d,WIDE(d)-.075))[1];face([[.071,-.003],[.077,.013],[.094,.017],[.108,.004],[.110,-.060]].map(([o,h])=>ds.map(d=>z([WIDE(d)-o,edge(d)+h,d]))),tan,hide,U);
   // shut lines of the door, its handle, hinges; the lid of the boot with a rib at its edge
   if(hi){const cut=pts=>rod(pts.map(([d,y])=>flat(d,y,.0005)),.0040,shut,satin,4);const v=(d,n=6)=>K(n,.345,1.045).map(y=>[d,y]);cut(v(2.020));cut(v(2.930));cut(K(6,2.020,2.930).map(d=>[d,.345]));cut(v(1.712,4).filter(p=>p[1]>.42));
    pipe([flat(2.800,.985,.004),flat(2.808,.985,.024),flat(2.860,.985,.026),flat(2.900,.982,.020)],.0085,...chrome,8,2);
    if(close)for(const y of [.50,.92])drum(flat(2.022,y,.006),'y',[[.0005,-.030],[.011,-.028],[.011,.028],[.0005,.030]],...chrome,8);
    const lid=[...K(8,3.830,4.500).map(d=>[d,mix(.480,.300,(d-3.83)/.67)]),[4.560,.200],[4.580,0]];rod([[3.830,0],...lid].map(([d,x])=>{const p=shell(d,atX(d,x),.0005);return [x,p[1],d];}),.0042,shut,satin,4);
    if(close)drum([0,shell(4.50,1)[1]+.004,4.500],'y',[[.030,-.02],[.026,.010],[.0005,.014]],...chrome,12);}
   // bright line along the foot
   if(hi)rod(K(8,1.98,3.16).map(d=>[flat(d,.62)[0]-.012,.305,d]),.012,...chrome,pick(8,6,4,4));
  });
  if(hi)rod(K(8,4.00,4.55).map(d=>[0,TOP(d)+.002,d]),.008,...P,pick(6,5,4,4));

  // ==== the cloth top: a flat crown, a deep quarter with a slanted edge ahead, a back that rolls down to the tail ====
  {const spine=[[2.150,1.446],[2.300,1.472],[2.550,1.490],[2.850,1.494],[3.150,1.486],[3.380,1.456],[3.520,1.396],[3.640,1.300],[3.740,1.190],[3.800,1.100],[3.810,1.050]];
   const edge=[[2.165,1.400],[2.300,1.404],[2.550,1.408],[2.850,1.404],[3.060,1.384],[3.170,1.300],[3.270,1.200],[3.360,1.130],[3.450,1.080],[3.570,1.060],[3.640,1.040]],half=[.520,.530,.545,.560,.575,.600,.625,.645,.655,.640,.610];
   const k=pick(3,2,1,1),S=curve(spine,k),E=curve(edge,k),H=curve(half.map(v=>[v]),k),rows=pick([0,.15,.3,.45,.6,.72,.82,.90,.96,1],[0,.25,.5,.7,.85,.95,1],[0,.4,.75,1],[0,.6,1]);
   const at=(i,s,l=0)=>{const t=s*Q,n=.50,c=Math.max(0,Math.cos(t))**n,q=Math.sin(t)**.78;return z([(H[i][0]+l)*q,mix(E[i][1],S[i][1],c)+l,mix(E[i][0],S[i][0],c)]);};
   twin(()=>{face(rows.map(s=>S.map((_,i)=>at(i,s))),canvas,cloth,[.4,1,0]);
    if(hi)face(rows.map(s=>S.map((_,i)=>at(i,s,-.016))),[.10,.085,.065],cloth,[-.4,-1,0]);
    // its hem, the seams over the bows, the bright rail over the screen
    if(hi){const un=p=>[p[0],p[1],p[2]-dz(0)];rod(S.map((_,i)=>un(at(i,1,.002))),.0110,canvas,cloth,pick(8,6,4,4));for(const f of [.22,.40])rod(rows.map(s=>un(at(Math.round(f*(S.length-1)),s,.002))),.0065,canvas,cloth,pick(6,5,4,4));
     rod(rows.map(s=>un(at(0,s,.002))),.0150,...chrome,pick(10,7,5,4));}});
   // the pane in the back
   if(hi){const f=(x,t,l)=>{const i=mix(6.35*k,7.85*k,t),a=Math.floor(i),p=[0,1].map(j=>mix(S[a][j],S[Math.min(S.length-1,a+1)][j],i-a));return z([x,p[1]+l,p[0]+l]);};
    face([0,.5,1].map(t=>K(4,-.235,.235).map(x=>f(x,t,.004))),glass,GLASS,B);
    const o=[[-.215,0],[-.235,.10],[-.235,.90],[-.215,1],[.215,1],[.235,.90],[.235,.10],[.215,0],[-.215,0]].map(([x,t])=>f(x,t,.007));g.tube(o,.0085,.0085,{sides:pick(7,5,4,4),c:steel,m:CHROME,up:[0,1,1]});}}

  // ==== the screen: two flat panes in a bright frame, a post in the middle ====
  {const lo=x=>[x*.548,1.128,1.968+.035*x*x],up=x=>[x*.512,1.416,2.146+.018*x*x],pt=(x,t)=>lo(x).map((v,i)=>mix(v,up(x)[i],t));
   face(K(pick(6,5,2,1),0,1).map(t=>K(pick(12,8,4,2),-1,1).map(x=>z(pt(x,t)))),glass,GLASS,F);
   const r=pick(9,7,5,4);rod(K(8,-1,1).map(lo),.0130,...chrome,r);rod(K(8,-1,1).map(up),.0110,...chrome,r);for(const x of [-1,1])rod([lo(x),up(x)],.0150,...chrome,r);rod([lo(0),up(0)],.0090,...chrome,r);
   if(close)for(const s of [-1,1])rod([[s*.10,1.140,1.945],[s*.14,1.200,1.985],[s*.36,1.300,2.052]],.0045,ink,satin,5);
   if(close)twin(()=>{pipe([[.555,1.140,1.990],[.640,1.170,1.975],[.700,1.215,1.965]],.0080,...chrome,6,2);drum([.720,1.250,1.960],'z',[[.0005,-.030],[.040,-.018],[.056,.004],[.054,.012]],...chrome,pick(18,12,8,5));drum([.720,1.250,1.960],'z',[[.052,.010],[.0005,.010]],...bright,pick(18,12,8,5));});}

  // ==== inside: floor, lined sides, two deep benches, the dash, the wheel ====
  face([1.72,2.6,BACK].map(d=>[-1,0,1].map(s=>z([s*(WIDE(d)-.075),.340,d]))),dark,cloth,U);
  twin(()=>face([.34,.75,1.08].map(y=>K(pick(6,4,2,1),SCREEN-.1,BACK).map(d=>z([WIDE(d)-.085,y,d]))),tan,hide,N));
  face([.34,1.06].map((y,i)=>K(2,-1,1).map(x=>z([x*.64,y,BACK-.02+.03*i]))),dark,cloth,F);
  {const bench=(d0,w)=>{form(0,[[d0-.480,w-.06,.420,.610],[d0-.450,w,.410,.650],[d0-.060,w,.400,.610],[d0-.01,w-.04,.410,.600]],tan,hide,{e:7,seg:22});
    const lean=y=>d0+.170*(y-.55)/.55;for(const [o,f] of [[-.055,true],[.075,false]])face([0,.12,.4,.75,.94,1].map(t=>K(pick(10,7,4,2),-1,1).map(k=>{const y=mix(.560,1.130,t),e=(1-Math.abs(k)**9)*(1-Math.abs(2*t-1)**7);return z([k*w/2,y,lean(y)+.01+(o-.01)*e]);})),tan,hide,f?F:B);
    if(close)for(let j=0;j<9;j++){const x=mix(-w*.42,w*.42,j/8);rod([[x,.640,d0-.42],[x,.652,d0-.24],[x,.618,d0-.05],[x,.640,lean(.64)-.050],[x,.86,lean(.86)-.052],[x,1.09,lean(1.09)-.044]],.0080,dark,hide,5);}};
   bench(2.760,1.080);bench(3.500,1.180);}
  form(0,[[1.800,.90,.880,1.080],[1.840,.98,.860,1.100],[1.985,1.02,.860,1.100],[2.010,1.00,.880,1.085]],...bright,{e:7});
  if(close)for(const x of [-.40,-.29,-.18,-.02,.12,.26])drum([x,.985,2.008],'z',[[.0005,.004],[.034,.004],[.040,.010],[.046,-.004]],...(x<.2?[ink,gloss]:chrome),16);
  {const o=[-.290,1.030,2.200],ax=[0,.42,.907],at=turned(z(o),ax),v=g.n,r0=.190;
   spin(g,(r,_,a)=>at(r0+.011*Math.cos(r*2*Math.PI),.011*Math.sin(r*2*Math.PI),a),range(pick(6,5,4,4),t=>[t,0]),pick(32,20,10,7),[.62,.56,.42],gloss);
   if(hi)for(let j=0;j<3;j++){const a=j*2*Math.PI/3+Q;for(const q of close?[-.05,.05]:[0])g.tube([at(.020,-.012,a+q*3),at(r0,0,a+q)],.0055,.0055,{sides:5,c:steel,m:METAL,up:[0,1,0]});}
   for(let i=v;i<g.n;i++){const j=i*17;g.v[j+13]=o[0];g.v[j+14]=o[1];g.v[j+15]=dz(o[2]);g.v[j+16]=3;}
   rod([[-.290,1.022,2.182],[-.290,.860,1.840]],.017,...chrome,pick(8,6,4,4));}
  if(hi){rod([[.02,.340,2.16],[.02,.62,2.14],[.03,.76,2.20]],.0100,...chrome,6);drum([.03,.775,2.205],'y',[[.0005,.026],[.020,.016],[.024,0],[.0005,-.022]],[.62,.56,.42],gloss,10);}

  // ==== bumpers: a blade across the front on two irons, two short ones behind; the lamps at the tail ====
  {const bar=(xs,d,y,s,h=.046)=>face((hi?[[-h,.034],[-h*.92,.010],[-h*.45,0],[h*.45,0],[h*.92,.010],[h,.034]]:[[-h,.03],[0,0],[h,.03]]).map(([v,e])=>xs.map(x=>z([x,y+v,d(x)+s*e]))),...bright,s>0?F:B);
   bar(K(pick(28,18,9,5),-.790,.790),x=>.006+.090*Math.abs(x/.79)**2.4,.430,1);
   twin(()=>{if(hi)form(.300,[[-.004,.040,.350,.500],[.004,.052,.340,.512],[.040,.052,.340,.512],[.052,.040,.350,.500]],...chrome,{e:4,seg:14});rod([[.300,.430,.03],[.320,.420,.14],[.335,.390,.28]],.022,...bright,pick(9,6,5,4));
    bar(K(pick(10,7,4,2),.200,.640),x=>4.876-.070*((x-.2)/.44)**2.2,.440,-1,.050);if(hi)form(.300,[[4.836,.040,.360,.520],[4.846,.052,.350,.530],[4.878,.052,.350,.530],[4.884,.040,.360,.520]],...chrome,{e:4,seg:14});rod([[.330,.440,4.85],[.340,.420,4.74],[.330,.400,4.60]],.022,...bright,pick(9,6,5,4));
    const o=[.620,.640,4.560];drum(o,'z',[[.0005,-.110],[.030,-.080],[.050,-.020],[.056,.020],[.050,.030]],...chrome,pick(22,14,8,5));drum(o,'z',[[.050,.026],[.034,.040],[.0005,.046]],scarlet,LIGHT,pick(22,14,8,5));});}
  if(close)tag(ctx,.500,dz(4.790),1,'FLOW 37',[.86,.86,.84],[.012,.012,.013],.300,.084);

  // ==== under the lid: a V8 between the inner panels, two carburettors that stand out through it ====
  twin(()=>face([LIP-.02,.46].map(y=>K(pick(5,3,2,1),.64,LID).map(d=>z([flat(d,Math.max(y,.62))[0]-.036,y,d]))),shut,PAINT,N));
  face([[.50,.62],[.50,LID]].map(([y,d])=>[-1,1].map(s=>z([s*(WIDE(d)-.03),y,d]))),ink,satin,U);
  face([.50,.8,1.06].map(y=>K(4,-1,1).map(x=>z([x*(flat(LID,Math.min(y,1.02))[0]-.02),y,LID-.004]))),shut,PAINT,F);
  form(0,[[.600,.30,.52,.930],[.612,.36,.50,.965],[.668,.36,.50,.965],[.680,.30,.52,.930]],...bright,{e:6,seg:18});drum([.0,.985,.640],'y',[[.034,-.03],[.034,.012],[.020,.020],[.0005,.022]],...chrome,pick(18,12,7,5));
  if(close){drum([0,.720,.735],'z',[[.0005,-.02],[.040,-.02],[.044,.03]],...bright,14);for(let j=0;j<6;j++){const a=j*Math.PI/3;face([0,1].map(q=>[.036,.150].map(r=>{const b=a+(q?.22:-.22)*(r<.1?1:.75);return z([r*Math.cos(b),.720+r*Math.sin(b),.730+(q?.016:-.016)]);})),[.60,.05,.04],gloss,F);}}
  form(0,[[.800,.260,.480,.760],[.830,.320,.470,.790],[1.480,.320,.470,.790],[1.520,.260,.480,.760]],[.10,.22,.12],gloss,{e:6,seg:18});form(0,[[1.500,.300,.480,.760],[1.560,.260,.500,.720],[LID,.180,.520,.680]],...alloy,{e:3});
  form(0,[[.880,.150,.770,.880],[.900,.190,.760,.900],[1.400,.190,.760,.900],[1.420,.150,.770,.880]],...alloy,{e:5,seg:16});
  twin(()=>{const lean=[[.080,.800],[.120,.850],[.250,.790],[.262,.700]];face(lean.map(([x,y])=>[.840,1.460].map(d=>z([x,y,d]))),...alloy,[.5,1,0]);for(const [d,n] of [[.840,F],[1.460,B]])face([lean.slice(0,2),lean.slice(2).reverse()].map(l=>l.map(([x,y])=>z([x,y,d]))),...alloy,n);
   if(close)for(let j=0;j<pick(9,6,3,1);j++){const d=mix(.88,1.42,j/pick(8,5,2,1));rod([[.118,.856,d],[.185,.830,d],[.252,.796,d]],.0085,...bright,pick(6,5,4,4));}
   if(close)for(let j=0;j<4;j++){const d=.90+j*.16;drum([.185,.836,d],'y',[[.013,-.01],[.013,.030],[.018,.036],[.0005,.050]],ink,hide,pick(10,7,5,4));if(close)pipe([[.185,.880,d],[.150,.930,d+.02],[.060,.920,1.30]],.0055,[.55,.03,.02],hide,5,4);}
   for(let j=0;j<4;j++){const d=.92+j*.15;pipe([[.240,.700,d],[.300,.710,d+.01],[.340,.740,d+.04]],.024,[.62,.60,.56],satin,pick(9,6,5,4),pick(3,2,1,1));}
   rod([[.345,.745,.90],[.360,.745,1.46]],.034,[.62,.60,.56],satin,pick(12,8,5,4));});
  if(close){drum([0,.900,1.360],'y',[[.044,-.02],[.048,.030],[.040,.070],[.0005,.076]],[.40,.02,.015],gloss,pick(18,12,8,5));form(-.270,[[1.500,.12,.60,.80],[1.512,.14,.59,.82],[1.640,.14,.59,.82],[1.652,.12,.60,.80]],ink,gloss,{e:8});for(const d of [1.54,1.61])drum([-.270,.825,d],'y',[[.013,-.01],[.013,.012],[.0005,.014]],...bright,8);
   form(.270,[[1.520,.09,.66,.84],[1.530,.11,.65,.86],[1.630,.11,.65,.86],[1.640,.09,.66,.84]],...bright,{e:5});}
  for(const d of [.940,1.160]){form(0,[[d-.085,.140,.890,1.020],[d-.075,.160,.885,1.030],[d+.075,.160,.885,1.030],[d+.085,.140,.890,1.020]],...alloy,{e:6,seg:16});form(0,[[d-.092,.200,1.110,1.168],[d-.080,.226,1.104,1.178],[d+.080,.226,1.104,1.178],[d+.092,.200,1.110,1.168]],...chrome,{e:5,seg:18});
   form(0,[[d-.060,.120,1.02,1.115],[d+.060,.120,1.02,1.115]],...chrome,{e:4,seg:14});if(hi)face([1.122,1.162].map(y=>[-.085,.085].map(x=>z([x,y,d-.0925]))),deep,grille,F);if(hi)drum([0,1.178,d],'y',[[.026,-.004],[.022,.008],[.008,.012],[.007,.024],[.0005,.026]],...bright,pick(14,9,6,5));}

  const mark=g.n;
  // ==== the lid: the top of the coffin, open for the carburettors ====
  {const ds=sort([...K(pick(9,6,4,2),0,1).map(t=>NOSE+.170*(1-Math.cos(t*Q))),...K(pick(5,3,2,1),.62,.810),...K(pick(8,5,3,1),.810,1.290),...K(pick(6,4,2,1),1.290,LID-.006)]),H0=[.810,1.290],hole=.150;
   function sort(l){return [...new Set(l.map(v=>+v.toFixed(5)))].sort((a,b)=>a-b);}
   const base=d=>atY(d,LIP+.004),m=pick(16,11,6,3);
   twin(()=>{for(const [l,c,n] of [[0,P,[.4,1,-.2]],...(hi?[[-.014,[shut,PAINT],[-.4,-1,.2]]]:[])]){
     for(const part of [ds.filter(d=>d<=H0[0]+1e-4),ds.filter(d=>d>=H0[0]-1e-4&&d<=H0[1]+1e-4),ds.filter(d=>d>=H0[1]-1e-4)]){const open=part[0]>H0[0]-1e-4&&part.at(-1)<H0[1]+1e-4;
      face(K(m,0,1).map(t=>part.map(d=>{const a=base(d),b=open?atX(d,hole):1;return skin(d,mix(a,b,t),l);})),...c,n);}
     }
    // edges: the foot, the back, round the opening
    if(hi){face([0,-.014].map(l=>ds.map(d=>skin(d,base(d),l))),...P,D);const d=LID-.006;face([0,-.014].map(l=>K(m,base(d),1).map(a=>skin(d,a,l))),...P,B);
     const e=[...K(3,0,hole).map(x=>[H0[0],x]),...K(6,H0[0],H0[1]).map(q=>[q,hole]),...K(3,hole,0).map(x=>[H0[1],x])];rod(e.map(([q,x])=>{const p=shell(q,atX(q,Math.max(.0005,x)),.002);return [x,p[1],q];}),.0095,...chrome,pick(8,6,4,4));
     // three ribs along each side of it, louvres in a row over them
     for(const y of [.915,.955])rod(K(pick(18,11,6,3),0,1).map(t=>{const q=mix(NOSE,1.30,t**1.6),p=shell(q,atY(q,y),.004);return [q<=NOSE+1e-6?0:p[0],p[1],q===NOSE?NOSE-.004:p[2]-(q<.5?.004:0)];}),.0100,...P,pick(7,5,4,4));
     for(let j=0;j<pick(9,7,0,0);j++){const q=1.345+j*pick(.036,.046,.08,.2),a=atX(q,.300),b=atX(q,.190);rod(K(3,a,b).map(t=>{const p=shell(q,t,.003);return p;}),.0085,...P,pick(6,5,4,4));}}
   });
   // a rib down its middle, a small bright figure at the front
   rod(K(pick(5,3,2,1),.480,.800).map(d=>[0,TOP(d)+.003,d]),.0100,...chrome,pick(8,6,4,4));rod(K(pick(5,3,2,1),1.300,LID-.01).map(d=>[0,TOP(d)+.003,d]),.0085,...chrome,pick(8,6,4,4));
   if(hi)form(0,[[.470,.010,1.050,1.062],[.500,.026,1.056,1.090],[.560,.020,1.070,1.112],[.660,.006,1.078,1.092]],...chrome,{e:2.4,seg:12});
   if(hi)twin(()=>drum([.330,PIN[0]-.030,PIN[1]],'x',[[.0005,-.04],[.014,-.04],[.014,.04],[.0005,.042]],...bright,8));}
  ctx.frame=[mark,g.n];
  // white walls
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.040,.0010],[R-.044,.0070],[R-.100,.0070],[R-.104,.0010]],[.80,.80,.77],enamel);}
 },
 };
}

export function openers10k(){
 return {
 // The lid turns up about the cowl.
 cord({g,G,frame:[a,b]}){for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=PIN[0];g.v[o+15]=G.z0+PIN[1];g.v[o+16]=7.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES10K,wheels:WHEELS10K,features:features10k,openers:openers10k};
