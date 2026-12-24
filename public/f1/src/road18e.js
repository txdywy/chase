// A pointed show rod with a chopped roof and its engine out in the open, as the first castings of 1968 drew it; one of
// the 2018 Red Line Club releases. Every panel is its own (road21forms.js). From photographs of the casting and of the
// castings it repeats; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=3';
import {range,undress,bent,facing} from './road21forms.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const table=rows=>d=>{let k=1;while(k<rows.length-1&&d>rows[k][0])k++;const [a,p]=rows[k-1],[b,q]=rows[k];return mix(p,q,unit((d-a)/(b-a)));};

const AXLE=1.070,BASE=2.600,TAIL=4.410;
// The lower edge of the flank [distance from the nose, height]: round the front wheel, along the bright sill, up and
// away over the back wheel.
const ARCH=[172,155,135,112,90,68,46,26,14].map(a=>[AXLE+.425*Math.cos(a*Math.PI/180),.345+.475*Math.sin(a*Math.PI/180)]);
const HEM=[...ARCH,[1.500,.448],[1.560,.446],[3.020,.505],...bent([[3.060,.512],[3.290,.770],[3.420,.815],[4.100,.846]],.10,3),[TAIL-.045,.862]],hem=table(HEM);
// The crease along the flank, the ridge over the wing, the middle of the bonnet and of the deck.
const crest=table([[.12,.715],[.35,.755],[.60,.806],[.85,.858],[1.07,.884],[1.45,.890],[1.90,.882],[2.60,.884],[3.30,.896],[3.80,.910],[TAIL,.918]]);
const reach=table([[.12,.735],[.20,.792],[.35,.830],[.60,.862],[.85,.880],[1.10,.888],[1.60,.880],[2.40,.868],[3.20,.872],[3.70,.888],[4.15,.878],[TAIL,.845]]);
const ridge=table([[.12,.718],[.20,.760],[.35,.818],[.60,.898],[.85,.962],[1.05,.990],[1.40,.996],[1.90,.984],[2.60,.975],[3.30,.982],[3.80,.972],[TAIL,.944]]);
const over=table([[.12,.735],[.35,.722],[.60,.700],[.93,.672],[1.50,.665],[2.00,.745],[3.30,.745],[TAIL,.720]]);
const mid=table([[0,.770],[.10,.772],[.93,.866],[1.40,.905],[1.66,.955],[1.87,1.040],[2.30,1.050],[3.30,1.016],[3.80,1.002],[4.20,.982],[TAIL,.958]]);
const lay=(d,x)=>{const h=mid(d),r=ridge(d),o=over(d),R=reach(d);if(x>=o)return r-(r-crest(d))*unit((x-o)/(R-o))**1.9;
 return mix(x<.50?h:mix(h-.012*Math.sin(unit((x-.50)/.06)*Math.PI/2),r,smooth((x-.545)/(o-.555))),mix(h,r,(x/o)**2),smooth((d-1.45)/.42));};
const side=(d,h)=>{const c=crest(d);return reach(d)-.075*unit((c-h)/.44)**1.35;};
// The front edge of the bonnet from above, the foot of the screen, the back window's foot [half width, distance].
const lip=x=>.128*(x/.62)**1.15,foot=x=>1.870+.165*(x/.780)**2,BACK=[[.738,3.300],[.732,3.440],[.690,3.510],[.560,3.545],[0,3.562]];
const LIDS=[3.640,4.250,.630],HINGE=[0,1.000,3.640],TOP=1.368;

export const SHAPES18E={
 cheetah:{
  // (the skin of the shared body is dropped again in features18e: every panel of this one is its own)
  front:AXLE,length:TAIL,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.06,
  shoulder:[.050,.045],sill:.330,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.10,.2,0,1],[.10,.2,0,1]],
  body:[[0,.780,.740,.780],[.90,.900,.880,.880],[1.80,1.020,.950,.875],[3.30,1.010,.950,.872],[TAIL,.950,.920,.845]],
  nose:[[.40,.20],[.60,.06],[.74,.004]],tail:[[.44,.30],[.70,.10],[.90,.004]],sweep:[.120,.010],
  cabin:{open:{foot:[1.900,.60],top:[2.330,.55,1.330],bow:0,bare:true},a:1.900,b:2.330,c:3.10,d:3.50,base:.760,roof:.600,door:3.05,quarter:3.05,frit:.5},
  seat:2.72,trimming:['#8e1420','#5e0c14'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,.300),floor:()=>.260,
 },
};
export const WHEELS18E={
 // the first redline wheel: five wedges in a bright face
 cheetah:{count:5,width:.0400,lip:.030,twist:0,caliper:'#1c1d20',dish:.012,polished:true,hub:true,taper:[.60,.95,1.45,2.05],cap:'#d9dcdf'},
};

export function features18e(kit){
 const {C,GLASS,LIGHT,LENS,CHROME,METAL,steel,rubber,enamel,grille,seal,tint,grid}=kit;
 const {shop,spin,turned}=clubTools(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.55,.03,.05),deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.020,.021,.023],line=[.50,.022,.012],RED=C(.24,.02,.70),chrome=[steel,CHROME],silver=[[.74,.75,.76],C(.30,.62,.36)],pale=[.230,.020,.028],sky=[.120,.230,.290];
 const hood=[.022,.022,.021],flat=C(.62,.04,.10);
 return {
 cheetah(ctx){
  const {g,G,hero,close,hi,far,paint,PAINT,dz,twin}=ctx,{rod,box,drum}=shop(ctx),P=[paint,PAINT],face=facing(g,grid);
  undress(g);
  const z=p=>[p[0],p[1],dz(p[2])],F=[0,0,-1],O=[1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0];
  const form=(x,rows,c,m,{e=4,seg=16}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?10:5,sub:hero?2:1,c,m});
  const cut=(a,b,q)=>range(Math.max(1,Math.round((b-a)/q*(hero?1.5:close?1:hi?.55:.12))),t=>mix(a,b,t));
  const wall=(d,h,l=0)=>z([side(d,h)+l,h,d]),N=close?(hero?9:6):hi?4:2;
  // a row of the upper body from x0 out over the ridge and down to the crease
  const roll=(d,x0,n=N)=>{const r=reach(d),o=Math.max(x0+.02,over(d)),k=Math.max(1,Math.ceil(n*.6));return [...range(k,t=>mix(x0,o,t)),...range(Math.max(2,n-k+1),t=>mix(o,r,t)).slice(1)].map(x=>z([x,lay(d,x),d]));};
  const EN=d=>.415,HOLE=[.930,1.660];
  twin(()=>{
   // ---- bonnet: a broad flat tongue with a blunt point ----
   const X=close?[0,.05,.18,.34,.48,.505,.56,.60]:hi?[0,.18,.48,.56,.60]:[0,.50,.60],S=hi?range(close?6:3,t=>t):[0,1];
   face(S.map(s=>X.map(x=>{const d=mix(lip(x),HOLE[0],s);return z([x,lay(Math.max(.10,d),x)+.010*(1-smooth(x/.05))*(1-s*.5),d]);})),...P,U);
   face((hi?[[0,0],[-.006,-.012],[-.004,-.030],[.020,-.055],[.060,-.060]]:[[0,0],[.02,-.055]]).map(([o,l])=>X.map(x=>z([x,lay(.10,x)+.010*(1-smooth(x/.05))+l,lip(x)+o]))),...P,F);
   // ---- the wing's spear ahead of the wheel ----
   const SP=close?[.122,.132,.150,.180,.225,.290,.380,.500,.668]:hi?[.122,.150,.225,.380,.668]:[.122,.25,.668];
   const low=d=>mix(.690,.372,unit((d-.13)/.53)),ring=d=>{const s=Math.sqrt(unit((d-.120)/.20)),o=over(d),R=reach(d),b=low(d),tip=[.737,.712];
    const pts=[[.600,b+.02],[.600,mix(b,lay(d,.60),.55)],[.600,lay(d,.60)],[mix(.60,o,.5),lay(d,mix(.60,o,.5))],[o,ridge(d)],...(hi?[.35,.7]:[.6]).map(t=>[mix(o,R,t),lay(d,mix(o,R,t))]),[R,crest(d)],...(hi?[.3,.65]:[.5]).map(t=>mix(crest(d),b,t)).map(h=>[side(d,h),h]),[side(d,b)-.004,b],[.700,b-.004],[.600,b+.02]];
    return pts.map(([x,h])=>z([mix(tip[0],x,s),mix(tip[1],h,s),d]));};
   face(SP.map(ring),...P,[.6,.1,-.2]);
   // ---- top of the body, from the wheels to the tail ----
   face([.668,.80,HOLE[0]].map(d=>roll(d,.60,Math.max(3,N-3))),...P,U);
   face([HOLE[0],...cut(1.02,1.56,.18),HOLE[1]].map(d=>roll(d,EN(d))),...P,U);
   const screen=hi?[[1.870,0],[1.876,.15],[1.895,.304],[1.930,.470],[1.980,.637],[2.035,.780]]:[[1.870,0],[1.930,.470],[2.035,.780]];
   face([[HOLE[1],0],[1.77,0],...screen,...cut(2.25,3.10,.28).map(d=>[d,.780]),[3.240,.752],...BACK.map(([x,d])=>[d,x]),[LIDS[0],0]].map(([d,x])=>roll(d,x)),...P,U);
   face([LIDS[0],...cut(3.78,4.12,.17),LIDS[1]].map(d=>roll(d,LIDS[2],Math.max(3,N-3))),...P,U);
   const edge=TAIL-.030;face([LIDS[1],4.31,edge].map(d=>roll(d,0)),...P,U);
   // the tail's lip, turned under
   {const x=range(hi?6:2,t=>t),R=reach(edge);face((hi?[[0,0],[.020,-.010],[.030,-.034],[.022,-.062],[-.020,-.078],[-.180,-.090]]:[[0,0],[.028,-.034],[-.10,-.085]]).map(([o,l],i)=>x.map(t=>{const w=t*R;return z([w,mix(lay(edge,w),.918,unit(i/3))+l,edge+o-.03*t**6]);})),...P,B);}
   // ---- flank ----
   const Ds=[...new Set([...(far?[.668,.80,1.07,1.34,1.482,1.56,3.02,3.29,3.42,TAIL-.045]:HEM.map(p=>p[0]).filter((_,i)=>close||!(i%2)||i<1)),...(far?[]:cut(1.75,2.85,.26)),TAIL-.045])].sort((a,b)=>a-b).filter((d,i,a)=>d>=.645&&(!i||d-a[i-1]>.004));
   face(Ds.map(d=>{const a=hem(d),b=crest(d);return (hi?[0,.12,.32,.55,.80,1]:[0,.5,1]).map(t=>wall(d,mix(a,b,t)));}),...P,O);
   if(hi)face(Ds.map(d=>{const h=hem(d);return [[0,0],[.007,-.004],[.004,-.013],[-.030,-.012]].map(([l,o])=>z([side(d,h)+l,h+o,d]));}),...P,[.6,-.8,0]);
   // ---- the bright pan under the nose ----
   const pan=(x,t)=>{const w=mix(.605,.520,t**1.5)*x;return z([w,mix(lay(.10,Math.min(.6,w))-.052,.345,t)+.012*Math.sin(t*Math.PI)*x,lip(w)+.022+.300*t**1.6]);};
   face((hi?range(close?8:4,t=>t):[0,1]).map(t=>[0,.25,.5,.75,.92,1].map(x=>pan(x,t))),...chrome,[0,-.5,-1]);
   face((hi?range(close?6:3,t=>t):[0,1]).map(t=>[0,.18,.40].map(o=>{const q=pan(1,t);return [q[0]-.02*o,q[1],Math.min(q[2]+o,dz(.70))];})),...chrome,O);
   if(close)for(const t of [.30,.40])face([-.010,.010].map(o=>[.06,.35,.70,.93].map(x=>{const p=pan(x,t+o);return [p[0],p[1],p[2]-.003];})),ink,satin,F);
   face([0,1].map(t=>[0,.5,.93].map(x=>{const p=pan(x,1);return t?[p[0],.300,dz(.660)]:p;})),...chrome,D);
   // ---- sill: a bright slab set in under the doors; dark floor, wells ----
   const sill=(d,h)=>side(d,.46)-.030-.055*unit((.47-h)/.22);
   face([1.535,...(hi?[1.60,2.2,2.95]:[]),3.075].map((d,i,a)=>[.545,.44,.300,.262,.250].map((h,k)=>z([sill(d,h)-(k===4?.03:0),h,d+(i===a.length-1?-.035*(1-unit((h-.25)/.2)):i?0:.035*(1-unit((h-.25)/.2)))]))),...silver,O);
   for(const [d,n] of [[1.535,F],[3.075,B]])face([.262,.545].map(h=>[.60,sill(d,h)].map(x=>z([x,h,d]))),...silver,n);
   face([1.50,3.20].map(d=>[0,.80].map(x=>z([x,.250,d]))),ink,satin,D);
   for(const [a,b] of [[.645,1.535],[3.075,4.16]]){const list=Ds.filter(d=>d>=a-.02&&d<=b+.02).filter((_,i,l)=>close||!(i%3)||i===l.length-1);
    face(list.map(d=>[side(d,hem(d))-.028,.58].map(x=>z([x,Math.min(hem(d)-.012,a>2?.84:.80),d]))),coal,satin,D);face(list.map(d=>[.22,Math.min(hem(d)-.012,.80)].map(y=>z([.585,y,d]))),deep,hide,O);}
   face([.30,.72].map(y=>[.55,.80].map(x=>z([x,y,3.080]))),deep,hide,B);face([.33,.50].map(y=>[.50,.78].map(x=>z([x,y,.672]))),deep,hide,B);
   if(hi)for(const [s,r] of [[AXLE,G.rF],[AXLE+BASE,G.rR]])drum([.62,r,s],'x',[[.050,-.60],[.050,-.02],[.100,.02],[.100,.08]],ink,gloss,close?14:6);
   // ---- tail: a bright panel leaning in under the deck ----
   const tail=(x,h,l=0)=>z([x,h+l*.45,mix(4.130,4.345,unit((h-.43)/.42))+l]);
   face([.430,.60,.845].map(h=>[0,.30,.600,.622].map((x,i)=>tail(x-(h<.5?.02:0),h,i===3?-.020:0))),...silver,B);
   face([.430,.845].map(h=>[0,-.170].map(l=>tail(.622-(h<.5?.02:0),h,l-.020))),...silver,O);
   face([[.430,0],[.405,-.10],[.400,-.55]].map(([h,l])=>[0,.60].map(x=>z([x,h,4.130+l]))),...silver,D);
   // ---- cabin: pillars and frame of the body's colour under a black roof ----
   const px=h=>mix(.790,.668,unit((h-.975)/(TOP-.975))),at=([d,h],l=0)=>z([px(h)+l,h,d]);
   const OUT=[[2.035,.978],[2.120,1.105],[2.215,1.250],[2.312,TOP],[2.62,TOP],[2.95,TOP],[3.36,TOP],[3.345,1.25],[3.318,1.10],[3.290,.978]],IN=[[2.180,.990],[2.255,1.105],[2.350,1.235],[2.440,1.316],[2.66,1.333],[2.93,1.333],[3.055,1.303],[3.085,1.22],[3.092,1.10],[3.095,.990]];
   face([OUT.map(p=>at(p)),OUT.map((p,i)=>at([mix(p[0],IN[i][0],.88),mix(p[1],IN[i][1],.88)],.004)),IN.map(p=>at(p,.001)),IN.map(p=>at(p,-.030))],...P,O);
   face([[2.180,3.095].map(d=>at([d,.992])),[2.180,3.095].map(d=>at([d,.970],-.030))],...P,U);
   if(hi)face([OUT.slice(0,4).map(p=>at(p)),OUT.slice(0,4).map(p=>at(p,-.040))],...P,F);
   if(hi)face([OUT.slice(6).map(p=>at(p)),OUT.slice(6).map(p=>at(p,-.045))],...P,B);
   // roof: a slab with a rolled edge, highest behind the seats
   const rh=table([[2.24,1.408],[2.45,1.440],[2.75,1.458],[3.05,1.460],[3.30,1.452],[3.50,1.436]]),rw=table([[2.24,.640],[2.40,.672],[3.35,.690],[3.44,.678],[3.50,.640]]);
   const RD=close?[2.24,2.30,2.42,2.60,2.85,3.10,3.32,3.44,3.50]:hi?[2.24,2.42,2.85,3.32,3.50]:[2.24,2.8,3.50],nose=(d,x)=>d+(d<2.6?.040*(x/.65)**2*(2.6-d)/.36:0);
   face(RD.map(d=>{const w=rw(d),h=rh(d);return [...(hi?[0,.3,.6,.82]:[0,.7]).map(t=>[w*t,h-.018*t**2.4]),[w*.95,h-.026],[w*.99,h-.040],[w,h-.058],[w-.004,TOP-.004]].map(([x,y])=>z([x,y,nose(d,x)]));}),hood,flat,U);
   for(const [d,o,n] of [[2.24,-.010,F],[3.50,.010,B]])face([[0,0],[.45,1],[1,.6]].map(([k,q])=>[0,.3,.6,.82,.94,1].map(t=>{const w=rw(d)*t,h=rh(d)-.018*t**2.4-(t>.9?.02:0)-(t>.99?.022:0);return z([w,mix(h,TOP-.006,k),nose(d,w)+o*q]);})),hood,flat,n);
   face([2.24,2.9,3.50].map(d=>[0,.35,rw(d)-.004].map(x=>z([x,TOP-.006,nose(d,x)]))),coal,hide,D);
   // ---- cockpit ----
   if(hi){
    face([1.95,2.4,2.9,3.40].map(d=>[.40,.70,.975].map(h=>z([.735,h,d]))),deep,hide,[-1,0,0]);face([1.90,3.50].map(d=>[0,.74].map(x=>z([x,.400,d]))),deep,hide,U);
    face([[.62,2.20],[.90,2.13],[.985,2.15],[1.010,2.06],[1.030,1.90]].map(([h,d])=>[0,.40,.735].map(x=>z([x,h-.03*(x/.735)**2,d+.13*(x/.78)**2*(d<2.1?1:.3)]))),coal,satin,[0,.6,1]);
    form(.345,[[2.340,.40,.420,.540],[2.370,.48,.410,.600],[2.740,.48,.410,.580],[2.820,.44,.420,.570]],pale,hide,{e:3.4,seg:18});
    form(.345,[[2.740,.40,.500,.960],[2.770,.48,.480,1.090],[2.880,.48,.480,1.130],[2.950,.42,.500,1.100]],pale,hide,{e:3.6,seg:18});
    if(close)for(let j=-3;j<4;j++)rod([[.345+j*.058,.620,2.42],[.345+j*.058,.602,2.70],[.345+j*.056,.770,2.756],[.345+j*.050,1.070,2.785]],.0065,tint(pale,.45),hide,5);
    face([3.02,3.25,3.52].map(d=>[0,.40,.70].map(x=>z([x,mix(.90,1.005,(d-3.02)/.5),d]))),coal,hide,U);
    form(0,[[2.170,.13,.40,.880],[2.330,.14,.40,.700],[2.820,.14,.40,.680],[2.880,.12,.40,.670]],coal,satin,{e:6,seg:12});
   }
   // ---- the hole for the engine ----
   face([HOLE[0],1.3,HOLE[1]].map(d=>[lay(d,EN(d)),.65,.44].map(h=>z([EN(d),h,d]))),...P,[-1,0,0]);
   face(HOLE.map(d=>[0,.42].map(x=>z([x,.445,d]))),deep,satin,U);
   face([.44,.70,1].map(k=>[0,.25,EN(0)].map(x=>z([x,k===1?lay(HOLE[1],x):k,HOLE[1]+.001]))),...P,F);face([.44,.70,1].map(k=>[0,.25,EN(0)].map(x=>z([x,k===1?lay(HOLE[0],x)-.002:k,HOLE[0]+.001]))),...P,B);
   // ---- the engine, plated all over: a cover with four bolts on each bank ----
   if(hi){
    const bank=(d,u,h)=>[.252+.105*u+.030*h,.785-.055*u+.075*h,d];
    face([[-1,-.4],[-1,.55],[-.7,.95],[.55,.95],[.95,.6],[1,-.6]].map(([u,h])=>[1.020,1.040,1.32,1.590,1.610].map((d,k)=>z(bank(d,u,k===0||k===4?Math.min(h,.5):h)))),...chrome,[.5,1,0]);
    for(const [d,n] of [[1.020,F],[1.610,B]])face([[-1,1],[-.4,.5]].slice(0,1).concat([[0,0]]).map((q,k)=>[-1,-.3,.4,1].map(u=>z(bank(d,u,k?.5:-.6)))),...chrome,n);
    if(close)for(let k=0;k<4;k++){const [x,h,d]=bank(1.105+k*.142,-.05,.95),q=turned(z([x,h,d]),[.42,.90,0]);spin(g,q,[[.030,-.004],[.030,.012],[.022,.020],[.0005,.022]],hero?16:10,...chrome);
     rod(bent([[.090,.930,d],[.170,.955,d],[.215,.870,d+.012]],.05),.0095,...chrome,6);
     if(hero)rod(bent([[.345,.740,d-.02],[.392,.725,d],[.400,.640,d+.03],[.395,.480,d+.09]],.07),.024,...chrome,9);}
   }else face([[.36,.70],[.30,.86],[.13,.88],[.12,1.17],[0,1.18]].map(([x,h])=>[1.03,1.60].map(d=>z([x,h,d]))),...chrome,[.4,1,0]);
  });
  if(hi){
   form(0,[[1.030,.34,.450,.780],[1.050,.38,.440,.840],[1.590,.38,.440,.840],[1.610,.34,.450,.780]],...chrome,{e:4,seg:16});
   // the blower: four fat ribs, a peaked cover over its drive at the front, two scoops on top
   form(0,[[1.050,.21,.800,1.090],[1.070,.24,.790,1.120],[1.580,.24,.790,1.120],[1.600,.21,.800,1.090]],...chrome,{e:4,seg:16});
   for(let k=0;k<4;k++){const d=1.135+k*.128;form(0,[[d-.050,.225,.830,1.110],[d-.036,.275,.820,1.150],[d,.300,.815,1.168],[d+.036,.275,.820,1.150],[d+.050,.225,.830,1.110]],...chrome,{e:3,seg:18});}
   form(0,[[.985,.20,.760,1.090],[1.000,.235,.750,1.110],[1.040,.235,.750,1.110],[1.052,.21,.760,1.095]],...chrome,{e:2.5,seg:18});
   if(close)for(const [y,r] of [[.830,.062],[.985,.044]])drum([0,y,.988],'z',[[.0005,-.022],[r*.6,-.022],[r,-.014],[r,.004]],...chrome,20);
   for(const d of [1.200,1.420]){form(0,[[d-.078,.13,1.150,1.255],[d-.070,.16,1.140,1.290],[d+.020,.17,1.140,1.300],[d+.078,.13,1.140,1.215]],...chrome,{e:3,seg:16});if(close)face([1.175,1.262].map(h=>[-.052,.052].map(x=>z([x,h,d-.0795]))),deep,satin,F);}
   tag(ctx,.610,G.z0+4.236,1,'SPOTS 9',[.012,.012,.013],[.86,.86,.84],.220,.074);
  }
  // the tail panel's own fittings: one long red lamp to the left, a column of four round ones to the right
  if(!far){const T=(x,h,l)=>z([x,h+l*.45,mix(4.130,4.345,unit((h-.43)/.42))+l]);
   face([[-.555,.655,.800]].flatMap(([x0,a,b])=>[a,b].map(h=>[x0,-.135].map(x=>T(x,h,.004)))),...chrome,B);
   face([.680,.775].map(h=>[-.525,-.165].map(x=>T(x,h,.012))),[.62,.040,.012],LIGHT,B);
   if(hi){face([.530,.820].map(h=>[.330,.470].map(x=>T(x,h,.004))),...chrome,B);for(let j=0;j<4;j++){const q=turned(T(.400,.576+j*.066,.004),[0,-.45,.89]);spin(g,q,[[.031,-.004],[.029,.014],[.024,.016],[.021,.006]],close?16:8,...chrome);spin(g,q,[[.022,.004],[.0005,.012]],close?12:6,[.62,.022,.020],LIGHT);}}
  }
  // redlines
  for(const k of [0,1]){const r=k?G.rR:G.rF;hoop(ctx,k,[[r*.775,.0015],[r*.775,.0060],[r*.815,.0055],[r*.815,.0005]],line,RED,close?(hero?48:28):14);}
  // ---- steering wheel ----
  if(hi){
   const v=g.n,wx=-.345,wy=1.030,wd=2.350,at=turned([wx,wy,dz(wd)],[0,.40,1]),n=hero?36:close?18:9;
   g.tube(range(n,t=>at(.150,0,t*2*Math.PI)),.0120,.0120,{sides:close?6:4,c:pale,m:gloss,up:[0,0,1]});
   for(const a of [Math.PI*.06,Math.PI*.94,-Math.PI/2])grid(g,[.02,.145].map(r=>[-.013,.013].map(w=>at(Math.hypot(r,w),.002,a+Math.atan2(w,r)))),steel,METAL);
   spin(g,at,[[.040,-.010],[.038,.012],[.0005,.018]],close?14:6,...chrome);
   for(let i=v;i<g.n;i++){const o=i*17;g.v[o+13]=wx;g.v[o+14]=wy;g.v[o+15]=dz(wd);g.v[o+16]=3;}
   if(close)rod([[wx,wy-.01,wd-.02],[wx,.93,2.14]],.018,ink,satin,8);
   if(close)for(const [x,r] of [[-.46,.030],[-.345,.040],[-.23,.030],[.20,.030],[.33,.030]]){const q=turned(z([x,.945,2.146]),[0,.10,1]);spin(g,q,[[r*1.14,-.006],[r*1.12,.006],[r,.008]],14,...chrome);spin(g,q,[[r,.004],[.0005,.005]],12,[.55,.60,.62],enamel);}
  }
  // ==== glass ====
  {const px=h=>mix(.790,.668,unit((h-.975)/(TOP-.975))),W=[0,.25,.5,.75,.92,1],n=hi?W:[0,.6,1];
   const both=(rows,dir)=>face(rows.map(r=>[...r.slice().reverse().map(([x,h,d])=>z([-x,h,d])),...r.slice(1).map(z)]),sky,GLASS,dir);
   both((hi?[0,.33,.67,1]:[0,1]).map(t=>n.map(k=>{const x=k*mix(.775,.650,t);return [x,mix(lay(foot(x),x)+.004,TOP+.004,t)+.012*Math.sin(t*Math.PI),mix(foot(x),2.285+.030*k*k,t)-.012*Math.sin(t*Math.PI)];})),[0,.6,-1]);
   if(hi)for(const s of [-1,1])g.tube(n.map(k=>{const x=k*.775*s;return z([x,lay(foot(Math.abs(x)),Math.abs(x))+.005,foot(Math.abs(x))-.004]);}),.008,.008,{sides:4,c:coal,m:seal,up:U});
   const back=hi?BACK.slice().reverse():[BACK[4],BACK[2],BACK[0]];
   both((hi?[0,.5,1]:[0,1]).map(t=>back.map(([x,d])=>[x*mix(1,.905,t),mix(lay(d,x)+.003,TOP,t),d-.020-.030*t])),[0,0,1]);
   // (the body's colour runs on across the top of the rear window, under the roof)
   face((hi?[.80,.815,1]:[.80,1]).map((t,j)=>[...back.slice().reverse().map(([x,d])=>[-x,d]),...back.slice(1)].map(([x,d])=>z([x*mix(1,.905,t),mix(lay(d,Math.abs(x))+.003,TOP,t),d-.020-.030*t+(hi&&!j?.002:.012)]))),...P,B);
   twin(()=>{const lo=[[2.180,.992],[2.48,.992],[2.78,.992],[3.095,.992]];
    face([lo,[[2.255,1.105],[2.52,1.12],[2.80,1.12],[3.093,1.10]],[[2.350,1.235],[2.58,1.24],[2.82,1.24],[3.086,1.22]],[[2.440,1.318],[2.66,1.334],[2.93,1.334],[3.055,1.306]]].map(r=>r.map(([d,h])=>z([px(h)-.012,h,d]))),sky,GLASS,O);});
  }
  // ==== boot, and the lid over it, a part of its own ====
  if(hero){
   face([3.60,4.20].map(d=>[-.60,0,.60].map(x=>z([x,.700,d]))),coal,hide,U);
   for(const [n,a] of [[F,4.200],[B,3.628]])face([.70,.955].map(h=>[-.60,.60].map(x=>z([x,h,a]))),coal,hide,n);
   for(const s of [-1,1])face([3.62,4.20].map(d=>[.70,.955].map(h=>z([s*.602,h,d]))),coal,hide,[-s,0,0]);
   // a spare wheel lying flat, a fuel tank with a bright cap, straps, a rolled tool bag
   drum([-.250,.700,3.910],'y',[[.190,.012],[.250,.010],[.282,.030],[.290,.070],[.282,.125],[.250,.148],[.200,.150],[.188,.130],[.186,.060]],[.012,.012,.013],rubber,40);
   drum([-.250,.700,3.910],'y',[[.188,.120],[.176,.132],[.168,.110],[.150,.060],[.060,.070],[.055,.098],[.0005,.104]],...chrome,36);
   for(let j=0;j<5;j++){const a=j*Math.PI*.4,c=[-.250+.105*Math.cos(a),.774,3.910+.105*Math.sin(a)];drum(c,'y',[[.028,-.004],[.0005,-.003]],deep,satin,12);}
   form(.345,[[3.700,.36,.715,.870],[3.725,.42,.705,.895],[4.130,.42,.705,.895],[4.155,.36,.715,.870]],...silver,{e:4,seg:20});
   for(const d of [3.830,4.050])form(.345,[[d-.018,.424,.704,.899],[d+.018,.424,.704,.899]],ink,hide,{e:4,seg:20});
   drum([.420,.895,3.940],'y',[[.046,-.004],[.046,.014],[.040,.022],[.0005,.024]],...chrome,20);rod([[.300,.900,3.94],[.260,.925,3.90],[.180,.820,3.75],[.170,.720,3.66]],.012,...chrome,8);
   form(-.160,[[3.640,.24,.715,.780],[3.655,.30,.705,.795],[3.700,.30,.705,.795],[3.712,.24,.715,.780]],[.10,.045,.020],hide,{e:2.4,seg:16});
  }
  const from=g.n;
  {const w=LIDS[2]-.005,a=LIDS[0]+.005,b=LIDS[1]-.005,X=hero?range(26,t=>mix(-w,w,t)):hi?range(8,t=>mix(-w,w,t)):[-w,0,w],Q=hero?range(17,t=>mix(a,b,t)):hi?range(3,t=>mix(a,b,t)):[a,b];
   const skin=(x,d,l=0)=>z([x,lay(d,Math.abs(x))+.014*(1-smooth(Math.abs(x)/.035))+l,d]);
   face(Q.map(d=>X.map(x=>skin(x,d,.001))),...P,U);
   if(hero){face(Q.map(d=>X.map(x=>skin(x,d,-.020))),coal,satin,D);
    for(const d of [a,b])face([.001,-.020].map(l=>X.map(x=>skin(x,d,l))),...P,d===a?F:B);for(const x of [-w,w])face([.001,-.020].map(l=>Q.map(d=>skin(x,d,l))),...P,[Math.sign(x),0,0]);
    const stiff=(x0,d0,x1,d1)=>rod(range(7,t=>{const x=mix(x0,x1,t),d=mix(d0,d1,t);return [x,lay(d,Math.abs(x))-.026,d];}),.013,coal,satin,8);
    for(const d of [a+.05,b-.05])stiff(-w+.05,d,w-.05,d);for(const s of [-1,1]){stiff(s*(w-.05),a+.05,s*(w-.05),b-.05);stiff(0,a+.05,s*(w-.05),b-.05);}
    for(const s of [-1,1])box(s*.42,lay(a,.42)-.045,a+.03,.050,.040,.070,...chrome);rod([[0,lay(b,0)-.030,b-.05],[0,lay(b,0)-.090,b-.046]],.010,...chrome,10);}
  }
  // (strips that meet lie on one surface, so their normals are taken from it rather than from each strip)
  for(let i=0;i<g.n;i++){const o=i*17,x=Math.abs(g.v[o]),d=g.v[o+2]-G.z0;if(g.v[o+9]!==PAINT[0]||d<.30||x>reach(d)-.020||g.v[o+4]<.25||Math.abs(g.v[o+1]-lay(d,x))>.0016)continue;
   const e=.012,n=[-(lay(d,x+e)-lay(d,Math.max(0,x-e)))/(x+e-Math.max(0,x-e))*Math.sign(g.v[o]||1),1,-(lay(d+e,x)-lay(d-e,x))/(2*e)],l=Math.hypot(...n);for(let k=0;k<3;k++)g.v[o+3+k]=n[k]/l;}
  ctx.frame=[from,g.n];
 },
 };
}

export function openers18e(){
 return {
 // The lid of the boot lifts at the tail (the casting's is fixed).
 cheetah({g,G,frame:[a,b]}){
  for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=HINGE[1];g.v[o+15]=G.z0+HINGE[2];g.v[o+16]=7.5;}
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES18E,wheels:WHEELS18E,features:features18e,openers:openers18e};
