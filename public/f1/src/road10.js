// The Mountain Goat, a hot-rodded little four-by-four that a toy maker drew in 1973, one of the 2010 Red Line Club releases: flat
// wings on slanted legs over open front wheels, a blown engine through a narrow bonnet, a pane of blue glass for a screen, a
// ribbed cover over the bed that tips back over what is stowed there. In the form of road11n.js, from photographs of the casting
// and the drawings on its card; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {range,undress,facing,rounded} from './road21forms.js?v=1';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const along=l=>d=>{let i=0;while(i<l.length-2&&l[i+1][0]<d)i++;const [a,b]=[l[i],l[i+1]];return mix(a[1],b[1],unit((d-a[0])/(b[0]-a[0])));};

// Distances run back from the winch. Axles; the wings; the scuttle; the end of the tub; the hub, the wheel opening; the pin [height, distance].
const A=.570,Z=A+2.050,NOSE=.270,WING=.790,SCUTTLE=1.250,END=3.290,L=3.545,HUB=.348,R0=.440,HALF=.745,SILL=.310,LID=[2.450,3.180,.590],PIN=[.945,3.180];
// The upper edge of the flank: level over the scuttle, down round the seats, up again to the bed.
const TOP=along([[0,WING],[1.236,WING],[1.252,1.000],[1.290,1.020],[1.500,1.020],[1.560,1.008],[1.605,.970],[1.650,.890],[1.700,.770],[1.735,.700],[1.775,.655],[1.830,.632],[1.900,.625],[2.060,.625],[2.130,.632],[2.185,.655],[2.235,.705],[2.300,.800],[2.355,.875],[2.400,.915],[2.450,.932],[2.520,.935],[END,.935]]);
// Its forward edge, the slanted leg under the wing.
const LEG=y=>mix(1.165,.960,unit((y-SILL)/(WING-SILL)));
const sideX=(d,y)=>HALF-.012*unit((y-.6)/.4)-.016*unit((.5-y)/.2);
const foot=d=>Math.abs(d-Z)<R0?Math.max(SILL,HUB+Math.sqrt(R0*R0-(d-Z)**2)):d>Z?.360:SILL;

export const SHAPES10={
 goat73:{
  // (the skin of the shared body is dropped again in features10: every panel of this one is its own)
  front:A,length:L,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.24,
  shoulder:[.030,.025],sill:.310,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.05,.2,0,1],[.05,.2,0,1]],
  body:[[0,.780,.770,.700],[1.25,.950,.940,.730],[2.40,.930,.920,.730],[L,.920,.910,.720]],
  nose:[[.30,.01],[.50,0],[.77,.004]],tail:[[.30,.01],[.50,0],[.91,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[1.390,.98],top:[1.430,.60,1.380],bow:0,bare:true},a:1.300,b:1.560,c:2.350,d:2.420,base:.600,roof:.600,door:2.100,quarter:2.30,frit:.5},
  seat:2.010,trimming:['#141517','#222428'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,.310),floor:()=>.310,
 },
};
export const WHEELS10={
 // five plated wedges over a dark well
 goat73:{count:5,width:.0340,lip:.022,twist:0,caliper:'#1c1d20',dish:.022,polished:true,hub:true,taper:[.55,1.0,1.75,2.55],cap:'#1c1d20'},
};

export function features10(kit){
 const {C,GLASS,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,tint,grid}=kit;
 const {shop,spin,turned}=clubTools(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.55,.03,.05),plain=C(.62,.02,.05),plated=C(.13,.92,.50);
 const deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026],dark=[.024,.025,.028],blue=[.030,.100,.400],scarlet=[.62,.014,.012],oxide=[.170,.020,.016],canvas=[.200,.165,.090],rope=[.42,.33,.18],bright=[[.78,.78,.79],plated],chrome=[steel,CHROME];
 return {
 goat73(ctx){
  const {g,G,hero,close,hi,paint,PAINT,dz,twin}=ctx,{rod,drum}=shop(ctx),face=facing(g,grid),P=[paint,PAINT],shade=[tint(paint,.45),satin],shut=tint(paint,.13);
  undress(g);
  const F=[0,0,-1],O=[1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0],N=[-1,0,0],z=p=>[p[0],p[1],dz(p[2])],pick=(a,b,c,d)=>hero?a:close?b:hi?c:d;
  const K=(n,a,b)=>range(n,t=>mix(a,b,t)),R=pick(5,3,2,1);
  const form=(x,rows,c,m,{e=4,seg=16}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?10:hi?6:5,sub:1,c,m});
  const cup=(p,ax,rows,c,m,n=pick(26,16,9,6))=>drum(p,ax,rows,c,m,n);
  const block=(x,d0,d1,w,b,t,c,m,r=.012)=>form(x,[[d0,w-r*2,b+r,t-r],[d0+r,w,b,t],[d1-r,w,b,t],[d1,w-r*2,b+r,t-r]],c,m,{e:12,seg:20});
  const wall=(d,y,l=0)=>z([sideX(d,y)+l,y,d]);

  // ==== the frame, the axles on leaf springs, the front bumper with a winch on it, the step ====
  twin(()=>{
   grid(g,[[.11,.400],[1.10,.360],[2.20,.360],[2.60,.440],[3.24,.440]].map(([d,y])=>[[0,-.045],[0,.045],[.056,.045],[.056,-.045],[0,-.045]].map(([x,v])=>z([.300+x,y+v,d]))),coal,gloss,false);
   if(hi)for(const [d,r] of [[A,G.rF],[Z,G.rR]])for(let i=0;i<pick(3,3,1,1);i++)rod(K(6,-1,1).map(t=>[.420,r-.075-.030*i+.090*t*t*(1-.2*i),d+t*(.40-.09*i)]),.0120,coal,gloss,pick(6,5,4,4));
   // a damper to each front wheel
   if(hi)rod([[.500,.300,A+.05],[.460,.720,A+.12]],.020,...chrome,pick(8,6,4,4));
  });
  for(const [r,d] of [[G.rF,A],[G.rR,Z]]){rod([[-.74,r,d],[.74,r,d]],.044,coal,gloss,pick(12,8,5,4));cup([d===A?.16:0,r,d],'z',[[.0005,-.150],[.060,-.145],[.120,-.070],[.130,0],[.120,.060],[.050,.110],[.0005,.115]],coal,gloss);}
  form(0,[[.085,1.36,.385,.455],[.095,1.42,.372,.468],[.150,1.42,.372,.468],[.160,1.36,.385,.455]],...chrome,{e:9,seg:20});
  cup([0,.515,.110],'x',[[.0005,-.170],[.060,-.168],[.064,-.150],[.044,-.146],[.044,.146],[.064,.150],[.060,.168],[.0005,.170]],...chrome,pick(24,14,8,6));
  if(close)for(let i=0;i<11;i++){const x=-.130+i*.026;cup([x,.515,.110],'x',[[.044,-.013],[.054,0],[.044,.013]],[.30,.31,.33],C(.35,.8,.4),14);}
  if(hi){rod([[.05,.470,.075],[.05,.430,.020],[.05,.395,.012],[.05,.372,.040]],.0120,...chrome,pick(8,6,4,4));cup([.230,.515,.110],'x',[[.0005,-.050],[.050,-.048],[.050,.048],[.0005,.050]],coal,gloss,pick(18,12,7,5));for(const x of [-.225,.225])block(x,.070,.170,.030,.455,.570,coal,gloss);}
  block(0,3.300,3.420,1.10,.350,.390,...chrome,.010);twin(()=>{if(hi)rod([[.300,.440,3.200],[.300,.372,3.320]],.018,coal,gloss,6);rod([[.360,.330,1.30],[.420,.300,2.10],[.450,.300,2.22],[.560,.290,2.28]],.026,...chrome,pick(10,7,5,4));});

  // ==== the engine: a plated eight that stands through the bonnet, a blower with a hooded scoop on it ====
  form(0,[[.480,.380,.420,.900],[.510,.430,.400,.930],[1.100,.430,.400,.930],[1.130,.380,.420,.900]],coal,gloss,{e:6});
  block(0,.500,1.120,.560,.930,1.030,...bright);
  twin(()=>{block(.205,.520,1.100,.130,1.000,1.085,...bright,.018);if(hi)for(const x of [.170,.205,.240])rod([[x,1.090,.550],[x,1.090,1.070]],.0070,...chrome,pick(7,5,4,4));
   if(hi)for(let j=0;j<4;j++){const d=.575+j*.150;rod([[.270,.990,d],[.340,.985,d],[.385,.940,d+.02],[.395,.840,d+.05]],.0210,...chrome,pick(10,7,5,4));}});
  block(0,.560,1.060,.300,1.030,1.120,...bright);block(0,.600,1.020,.270,1.115,1.185,...chrome,.030);
  if(hi)for(let j=0;j<pick(9,7,4,1);j++){const d=mix(.630,.990,j/pick(8,6,3,1));rod([[-.139,1.125,d],[-.139,1.178,d],[-.115,1.190,d],[.115,1.190,d],[.139,1.178,d],[.139,1.125,d]],.0070,...chrome,pick(6,5,4,4));}
  {const s=[[.640,.250,1.185,1.325],[.700,.270,1.185,1.325],[.880,.270,1.185,1.310],[.985,.230,1.185,1.230]];form(0,s,oxide,enamel,{e:7});
   face([1.200,1.312].map(y=>[-.108,.108].map(x=>z([x,y,.6385]))),deep,grille,F);if(hi){const p=rounded([-.112,.112,1.198,1.314],.015,R);rod([...p,p[0]].map(([x,y])=>[x,y,.638]),.0090,...chrome,pick(7,5,4,4));}}
  if(hi){for(const [x,y,r] of [[0,1.150,.070],[0,.800,.095],[.140,.920,.045]])cup([x,y,.470],'z',[[.0005,-.040],[r*.5,-.040],[r,-.034],[r*.92,-.020],[r,-.006],[r*.6,0],[r*.5,.05]],...bright);
   if(close)for(const s of [-1,1])rod([[s*.066,1.150,.450],[s*.092,.800,.450]],.0080,ink,satin,5);}

  // ==== the front: a narrow bonnet with a sloped face, flat wings on slanted legs ====
  {const w=(y,d)=>mix(.360,.440,unit((y-.42)/.5))+.020*unit((d-.3)/.9),nz=y=>NOSE+.030*unit((y-.42)/.54),ds=K(pick(8,5,3,1),0,1),xs=K(pick(10,7,4,2),-1,1),top=(x,d)=>.962+.016*(1-x*x)+.040*smooth((d-1.05)/.2);
   // (the engine stands in a well with a rolled edge)
   const hole=[-.335,.335,.455,1.165];
   if(hi){const at=(u,v,l=0)=>z([u,top(u/.46,v)+l,v]),W=(v,s)=>s*w(.96,v);
    face(ds.map(t=>[-1,0].map(k=>{const v=mix(nz(.96),SCUTTLE,t);return at(k?W(v,-1):-.335,v);})),...P,U);face(ds.map(t=>[1,0].map(k=>{const v=mix(nz(.96),SCUTTLE,t);return at(k?W(v,1):.335,v);})),...P,U);
    face([nz(.96),hole[2]].map(v=>xs.map(x=>at(x*.335,v))),...P,U);face([hole[3],SCUTTLE].map(v=>xs.map(x=>at(x*.335,v))),...P,U);
    const e=[...K(8,-.335,.335).map(x=>[x,hole[2]]),...K(8,hole[2],hole[3]).map(v=>[.335,v]),...K(8,.335,-.335).map(x=>[x,hole[3]]),...K(8,hole[3],hole[2]).map(v=>[-.335,v])];
    rod(e.map(([x,v])=>[x,top(x/.46,v),v]),.0110,...P,pick(7,5,4,4));face([0,-.140].map(l=>e.map(([x,v])=>at(x,v,l))),ink,satin,U);}
   else face(ds.map(t=>xs.map(x=>{const d=mix(nz(.96),SCUTTLE,t);return z([x*w(.96,d),top(x,d),d]);})),...P,U);
   twin(()=>{face(K(pick(5,3,2,1),.420,.962).map(y=>ds.map(t=>{const d=mix(nz(y),SCUTTLE,t);return z([w(y,d),y,d]);})),...P,O);
    if(hi)rod(ds.map(t=>{const d=mix(nz(.96),SCUTTLE,t);return [w(.96,d),top(1,d)-.004,d];}),.0120,...P,pick(7,5,4,4));});
   face(K(pick(6,4,2,1),.420,.962).map(y=>xs.map(x=>z([x*w(y,.27),y+(y>.95?.016*(1-x*x):0),nz(y)]))),...P,F);
   if(hi){// louvres let into the face, a rim, lamps sunk in square cups
    const f=(x,y,l)=>z([x,y,nz(y)-l]);face([.500,.880].map(y=>K(4,-.190,.190).map(x=>f(x,y,.003))),deep,grille,F);
    for(let i=0;i<pick(7,6,4,1);i++){const y=mix(.530,.850,i/pick(6,5,3,1));grid(g,[-.186,.186].map(x=>[[-.018,.004],[.004,.022],[.012,.004]].map(([v,l])=>f(x,y+v,l))),...P,true);}
    const p=rounded([-.196,.196,.494,.886],.020,R);rod([...p,p[0]].map(([x,y])=>[x,y,nz(y)-.003]),.0085,...chrome,pick(7,5,4,4));}
   twin(()=>{const o=[.292,.800,nz(.8)];if(hi)cup(o,'z',[[.066,.004],[.072,-.014],[.066,-.024],[.058,-.018]],...chrome,pick(28,18,10,6));cup(o,'z',[[.0005,-.032],[.034,-.029],[.060,-.016]],[.86,.88,.88],LENS,pick(28,18,10,6));if(hi)cup([.292,.655,nz(.65)],'z',[[.0005,-.022],[.020,-.019],[.030,-.006],[.031,.002]],[.94,.40,.03],LENS,14);});}
  twin(()=>{
   const wing=[...K(pick(3,2,1,1),NOSE-.010,.930)],xs=[.420,.560,.700,HALF-.004];
   face(wing.map(d=>xs.map(x=>z([x,WING,d]))),...P,U);face(wing.map(d=>[.42,HALF-.010].map(x=>z([x,WING-.026,d]))),...shade,D);
   // its lip: outside and in front, rolled
   const lip=[...K(4,.420,HALF-.030).map(x=>[x,NOSE-.010]),...K(R,0,1).map(t=>[HALF-.030+.030*Math.sin(t*Math.PI/2),NOSE+.020-.030*Math.cos(t*Math.PI/2)]),...K(6,.340,.950).map(d=>[HALF,d])];
   face([[WING,0],[WING-.006,.006],[WING-.050,.006],[WING-.052,-.010]].map(([y,l])=>lip.map(([x,d])=>z([x+(d>NOSE+.01?l:0),y,d-(d<=NOSE+.01?l:0)]))),...P,[1,0,-1]);
   // the leg: a slanted sheet from the wing down to the sill, with its bright edge
   const ys=K(pick(6,4,2,1),SILL,WING);face(ys.map(y=>[.440,.600,HALF].map(x=>z([x,y,LEG(y)-.002]))),...P,F);
   if(hi)rod([...ys.map(y=>[sideX(1,y)-.002,y,LEG(y)]),[HALF-.003,WING-.006,.900]],.0095,...P,pick(7,5,4,4));
   // ==== the flank, one sheet from the leg to the tail, cut round the rear wheel ====
   const ds=[...K(pick(6,4,2,1),0,1).map(t=>['leg',t]),1.236,1.252,1.29,...K(pick(4,3,2,1),1.340,1.500),...(hi?[1.560,1.605,1.650,1.700,1.735,1.775,1.830,1.900,1.980,2.060,2.130]:[1.6,1.7,1.80,2.06]),...K(pick(26,16,9,5),Z-R0+.002,Z+R0-.002),3.120,END-.090].map((d,i,l)=>d);
   const vs=pick([0,.08,.25,.5,.75,.92,1],[0,.12,.4,.7,1],[0,.5,1],[0,1]);
   face(vs.map(v=>ds.filter(d=>d[0]==='leg'||d>1.17).map(d=>{if(d[0]==='leg'){const y=mix(SILL,WING,v);return wall(mix(LEG(y),1.200,d[1]),y);}const a=foot(d),b=TOP(d);return wall(d,mix(a,b,v));})),...P,O);
   // the corner at the tail, the tail
   const q=K(pick(6,4,2,1),0,1).map(t=>t*Math.PI/2);face(vs.map(v=>q.map(a=>{const y=mix(.360,.935,v),x=sideX(3.2,y);return z([x-.090*(1-Math.cos(a)),y,END-.090*(1-Math.sin(a))]);})),...P,[1,0,1]);
   if(!hi)return;
   // the rolled upper edge, a step pressed round the wheel, the lining
   const e=ds.filter(d=>d>1.24).map(d=>[sideX(d,TOP(d)),TOP(d),d]);rod([...e,...q.slice(1).map(a=>[HALF-.012-.090*(1-Math.cos(a)),.935,END-.090*(1-Math.sin(a))]),[0,.935,END]],.0130,...P,pick(8,6,4,4));
   grid(g,K(pick(26,16,9,5),-1.45,1.45).map(a=>[[R0-.003,-.020],[R0-.002,.010],[R0+.018,.013],[R0+.030,.001]].map(([r,l])=>{const y=HUB+r*Math.cos(a);return wall(Z+r*Math.sin(a),y,l);})),...P,true);
   const inn=ds.filter(d=>d>1.24&&d<2.46);face([.36,.60,1].map(t=>inn.map(d=>wall(d,t<1?Math.min(t,TOP(d)):TOP(d)-.004,-.034))),...shade,N);
   face(K(pick(16,10,6,3),-1.5,1.5).map(a=>[.500,.735].map(x=>z([x,HUB+(R0+.010)*Math.cos(a),Z+(R0+.010)*Math.sin(a)]))),ink,satin,D);
   // the bright strip under the sill
   face([[SILL+.004,.004],[SILL-.002,.014],[.282,.014],[.274,-.010]].map(([y,l])=>[1.150,Z-R0-.02].map(d=>z([.728+l,y,d]))),...bright,O);
   // a latch strap, a grab iron, a step
   rod([[.735,.952,2.520],[.735,.995,2.540],[.735,.995,2.660],[.735,.952,2.680]],.0095,...chrome,pick(8,6,4,4));
   if(close)rod([[.740,.440,1.780],[.790,.420,1.790],[.790,.420,2.010],[.740,.440,2.020]],.0110,...chrome,7);
  });
  // ---- the tail panel, the can on it, lamps, a plate ----
  face([.360,.60,.935].map(y=>[-1,0,1].map(s=>z([s*(HALF-.100),y,END]))),...P,B);
  if(hi)twin(()=>{cup([.600,.560,END],'z',[[.044,-.004],[.046,.014],[.038,.022]],...chrome,pick(20,12,7,5));});twin(()=>cup([.600,.560,END],'z',[[.038,.016],[.022,.028],[.0005,.032]],scarlet,LIGHT,pick(20,12,7,5)));
  {const x=-.350,d0=END+.025,d1=L-.010,y0=.600,y1=1.080,p=(l,h)=>{const q=rounded([x-.200+h,x+.200-h,d0+h,d1-h],Math.max(.004,.040-h),R);return [...q,q[0]].map(([u,d])=>z([u,l,d]));};
   const rows=close?[[y0+.012,.012],[y0+.020,.002],[y0+.10,0],[mix(y0,y1,.5)-.012,0],[mix(y0,y1,.5),-.006],[mix(y0,y1,.5)+.012,0],[y1-.10,0],[y1-.020,.002],[y1-.006,.010],[y1,.024]]:[[y0,0],[y1-.02,0],[y1,.020]];
   face(rows.map(([y,h])=>p(y,h)),...P,B);{const q=p(y1,.024);face([q,q.map(()=>z([x,y1+.002,(d0+d1)/2]))],...P,U);}
   if(hi){for(const s of [-1,1])grid(g,[[-1,-1],[1,1]].map(([a,b])=>[-.012,0,.012].map((o,i)=>z([x+a*.140+o,(y0+y1)/2+s*b*.150+(i===1?0:0),d1+(i===1?.008:-.001)]))),...P,s>0);
    cup([x+.110,y1,(d0+d1)/2],'y',[[.034,-.004],[.034,.022],[.026,.030],[.0005,.030]],...chrome,pick(16,10,7,5));for(const o of [-.09,-.03,.03])rod([[x+o,y1-.002,d0+.03],[x+o,y1+.032,d0+.05],[x+o,y1+.032,d1-.05],[x+o,y1-.002,d1-.03]],.0085,...P,pick(7,5,4,4));
    for(const y of [.680,.960])rod([[x-.206,y,END],[x-.206,y,d1+.004],[x+.206,y,d1+.004],[x+.206,y,END]],.0095,ink,satin,pick(6,5,4,4));}
   else face([d0,d1].map(d=>[x-.2,x+.2].map(u=>z([u,y1,d]))),...P,U);
   block(x,END,END+.16,.360,.565,.600,coal,gloss,.006);}
  if(hero)tag(ctx,.530,dz(END+.004),1,'UPHILL',[.012,.012,.013],[.88,.88,.86],.260,.072);
  // ---- the scuttle, the panel behind it with its clocks, the pane ----
  {const xs=K(pick(12,8,4,2),-1,1),y=(x,d)=>TOP(d)+.022*(1-x*x)+.0;face([SCUTTLE,1.29,1.40,1.50,1.545].map(d=>xs.map(x=>z([x*(HALF-.014),y(x,Math.min(d,1.5))-(d>1.52?.012:0),d]))),...P,U);
   face([.780,1.0].map((v,i)=>xs.map(x=>z([x*(HALF-.010),i?y(x,1.27):v,SCUTTLE-.001]))),...P,F);
   face([0,1].map(k=>xs.map(x=>z([x*(HALF-.036),k?y(x,1.5)-.014:.800,1.546]))),coal,satin,B);if(hi)face([.36,.80].map(v=>[-1,1].map(x=>z([x*(HALF-.036),v,1.300+(v<.5?.10:0)]))),ink,plain,B);
   if(hi)for(const [x,r] of [[-.335,.052],[-.200,.034],[-.080,.034],[.040,.034]]){cup([x,.940,1.546],'z',[[r,-.004],[r+.004,.010],[r-.004,.014],[r-.006,.004]],...chrome,pick(20,12,8,5));cup([x,.940,1.546],'z',[[r-.005,.004],[.0005,.004]],ink,satin,pick(16,10,7,5));if(close)rod([[x,.940,1.553],[x-.4*r,.940+.5*r,1.553]],.0028,[.85,.85,.82],satin,4);}
   const s=(x,t,l=0)=>z([x*.605,1.030+t*.352,1.390+.055*t+.012*x*x+l]);
   for(const [l,n] of [[-.010,F],[.010,B]])face(K(pick(4,4,2,1),0,1).map(t=>xs.map(x=>s(x,t,l))),[.050,.180,.520],GLASS,n);
   if(hi){const e=[...K(3,0,1).map(t=>[-1,t]),...K(8,-1,1).slice(1).map(x=>[x,1]),...K(3,1,0).slice(1).map(t=>[1,t])];face([-.010,.010].map(l=>e.map(([x,t])=>s(x,t,l))),blue,enamel,U);
    for(const x of [-.74,.74])rod([[x*.605,1.010,1.405],[x*.605,1.150,1.426]],.0140,...chrome,pick(8,6,4,4));form(0,[[1.360,1.22,1.015,1.044],[1.430,1.22,1.015,1.044]],...chrome,{e:8});}}

  // ==== inside: floor, a black bench, the wheel, a pair of levers ====
  face([1.29,1.80,2.44].map(d=>[-1,0,1].map(s=>z([s*.705,.345,d]))),ink,plain,U);
  face([.345,.930].map(y=>[-.705,.705].map(x=>z([x,y,2.430]))),...shade,F);
  form(0,[[1.720,1.10,.350,.500],[1.750,1.20,.350,.545],[2.140,1.20,.350,.520],[2.170,1.12,.350,.500]],dark,hide,{e:6,seg:22});
  {const lean=y=>2.150+.110*(y-.52)/.6,m=pick(14,10,6,2);for(const [o,n] of [[0,F],[.110,B]])face([.500,.560,.80,1.00,1.060,1.080].map((y,i)=>K(m,-1,1).map(k=>{const e=(1-Math.abs(k)**9)*(i>4?.2:1);return z([k*(.600-(i>4?.03:0)),y-(i>3?.02*k**8:0),lean(y)+(o?o-.050*(1-e):.050*(1-e)-.012*Math.abs(Math.sin(k*6*Math.PI/2)))]);})),dark,hide,n);
   if(close)for(let i=-6;i<=6;i++)if(i)rod([[i*.09,.548,1.78],[i*.09,.526,2.13],[i*.09,.600,lean(.6)-.004],[i*.09,1.040,lean(1.04)-.004]],.0060,[.050,.051,.056],hide,4);}
  {const o=[-.335,.980,1.720],ax=[0,.50,.866],at=turned(z(o),ax),v=g.n,r0=.170;
   spin(g,(r,_,a)=>at(r0+.012*Math.cos(r*2*Math.PI),.012*Math.sin(r*2*Math.PI),a),range(pick(6,5,4,4),t=>[t,0]),pick(28,18,9,6),ink,gloss);
   if(hi)for(let j=0;j<3;j++){const a=j*2*Math.PI/3+Math.PI/2;g.tube([at(.018,-.012,a),at(r0,0,a)],.008,.008,{sides:5,c:steel,m:METAL,up:[0,1,0]});}
   for(let i=v;i<g.n;i++){const j=i*17;g.v[j+13]=o[0];g.v[j+14]=o[1];g.v[j+15]=dz(o[2]);g.v[j+16]=3;}
   rod([[-.335,.975,1.708],[-.335,.600,1.330]],.017,...chrome,pick(8,6,4,4));}
  if(hi)for(const [x,h] of [[0,.80],[.09,.68]]){rod([[x,.36,1.62],[x,.55,1.63],[x,h,1.72]],.0100,...chrome,6);cup([x,h,1.722],'y',[[.0005,.028],[.020,.018],[.025,0],[.0005,-.024]],ink,gloss,10);}

  // ==== the bed: its lining, the rails the cover shuts on, a spare wheel, a box of tools, a coil of rope ====
  {const [a,b,w]=LID;twin(()=>{face([2.410,b+.02,END-.02].map(d=>[w,HALF-.020].map(x=>z([x,.936,d]))),...P,U);face([.500,.935].map(y=>[2.44,END-.03].map(d=>z([w,y,d]))),...shade,N);if(hi)rod([[w,.937,a],[w,.937,b]],.0085,ink,satin,pick(6,5,4,4));});
   face([[2.392,.925],[a,.936]].map(([d,y])=>[-1,1].map(s=>z([s*(HALF-.020),y,d]))),...P,U);face([b,END].map(d=>[-1,1].map(s=>z([s*w,.936,d]))),...P,U);
   face([a,END-.03].map(d=>[-1,1].map(s=>z([s*w,.500,d]))),...shade,U);face([.5,.935].map(y=>[-1,1].map(s=>z([s*w,y,a]))),...shade,B);face([.5,.935].map(y=>[-1,1].map(s=>z([s*w,y,b+.002]))),...shade,F);
   const o=[-.235,.560,2.810];cup(o,'y',hi?[[.170,-.055],[.250,-.060],[.292,-.040],[.300,0],[.292,.050],[.250,.072],[.175,.066]]:[[.17,-.05],[.300,0],[.17,.066]],coal,plain,pick(36,22,12,7));cup(o,'y',[[.172,.060],[.150,.046],[.090,.030],[.060,.050],[.0005,.052]],...bright,pick(30,18,10,6));
   block(.310,2.520,2.860,.440,.505,.720,scarlet,enamel,.014);if(hi){rod([[.200,.715,2.690],[.215,.760,2.690],[.405,.760,2.690],[.420,.715,2.690]],.0100,...chrome,6);for(const d of [2.60,2.78])block(.310,d-.016,d+.016,.450,.640,.690,...chrome,.004);}
   block(.310,2.930,3.150,.400,.505,.660,canvas,plain,.030);if(hi)for(let i=0;i<pick(5,4,2,1);i++)cup([-.235,.640+i*.022,2.810],'y',[[.120,-.012],[.134,0],[.120,.012],[.106,0],[.120,-.012]],rope,plain,pick(24,14,8,6));}
  const mark=g.n;
  // ==== the cover: a crowned sheet with rolled ribs along it, a lip all round ====
  {const [a,b,w]=LID,y=x=>.948+.034*(1-(x/w)**4),ds=K(pick(20,9,3,1),a+.004,b-.002),ribs=[-.42,-.28,-.14,0,.14,.28,.42],rib=x=>.013*Math.max(...ribs.map(r=>Math.exp(-(((x-r)/.020)**2))));
   const xs=hi?[...new Set([-w,-w*.95,...ribs.flatMap(r=>(close?[-.036,-.018,0,.018,.036]:[-.03,0,.03]).map(o=>r+o)),w*.95,w])]:[-w,-w*.9,0,w*.9,w];
   face(ds.map(d=>xs.map(x=>z([x,y(x)+rib(x)*smooth((d-a-.02)/.05)*smooth((b-.02-d)/.05),d]))),...P,U);
   if(hi){face(ds.map(d=>K(pick(12,12,6,3),-w*.97,w*.97).map(x=>z([x,y(x)-.020,d]))),...shade,D);
    const e=[...K(6,-w,w).map(x=>[x,a+.004]),...K(6,a+.004,b-.002).slice(1).map(d=>[w,d]),...K(6,w,-w).slice(1).map(x=>[x,b-.002]),...K(6,b-.002,a+.004).slice(1).map(d=>[-w,d])];
    rod(e.map(([x,d])=>[x,y(x)-.006,d]),.0105,...P,pick(8,6,4,4));face([-.004,-.030].map(l=>e.map(([x,d])=>z([x*.998,y(x)+l,d]))),...P,D);for(const x of [-.30,.30])rod([[x-.10,y(x)-.030,a+.05],[x+.10,y(x)-.030,a+.05]],.0085,coal,satin,6);
    for(const d of [2.62,2.82,3.02])rod(K(8,-w*.94,w*.94).map(x=>[x,y(x)-.030,d]),.0120,...shade,pick(6,5,4,4));
    for(const x of [-.36,.36]){rod([[x-.06,.950,b],[x+.06,.950,b]],.0125,...chrome,pick(8,6,4,4));rod([[x,.950,a-.010],[x,.968,a+.002],[x,y(x)+.010,a+.050]],.0095,...chrome,pick(7,5,4,4));}}}
  ctx.frame=[mark,g.n];
  if(hi)for(const k of [0,1]){const q=k?G.rR:G.rF;hoop(ctx,k,[[q-.022,.0010],[q-.024,.0060],[q-.038,.0060],[q-.040,.0010]],[.72,.016,.020],enamel);}
 },
 };
}

export function openers10(){
 return {
 // The cover of the bed tips back about its hinges.
 goat73({g,G,frame:[a,b]}){for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=PIN[0];g.v[o+15]=G.z0+PIN[1];g.v[o+16]=7.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES10,wheels:WHEELS10,features:features10,openers:openers10};
