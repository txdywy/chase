// The cab-over tractor of the 2021 Red Line Club releases: a tall riveted cab and sleeper over the front wheels,
// chimney stacks between them, a bare deck over two driven axles. From the maker's photographs; no scans,
// third-party meshes or badges, and the haulier's name on its flanks is invented.
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=3';
import {range,undress,bent,facing,rounded,holed} from './road21forms.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const table=rows=>d=>{let k=1;while(k<rows.length-1&&d>rows[k][0])k++;const [a,p]=rows[k-1],[b,q]=rows[k];return mix(p,q,unit((d-a)/(b-a)));};

// Half the width of the cab, the radius of its corners, the ends of cab and sleeper [distance from the bumper].
const W=.860,R=.100,CAB=1.394,BUNK=1.621,BACK=2.715,TANDEM=.464,AXLE=.465,DRIVE=3.662;
const EAVE=2.115,SHOULDER=2.322,ROOF=2.486,RIDGE=.655,TILT=[.050,.600];
// The cab's lower edge over the front wheel, and the top of its flank.
const hem=d=>d<.13?.592:d<AXLE?.353+Math.sqrt(.430**2-(d-AXLE)**2):mix(.783,.836,smooth((d-AXLE)/.30));
const brow=table([[0,EAVE],[.520,EAVE],[.884,SHOULDER],[CAB,SHOULDER]]);
const lean=table([[.5,.016],[1.55,.022],[1.60,.028],[1.985,.092],[2.12,.100]]);
// Points of the cab by (distance round it from the middle of its face, height), of the sleeper by (distance along
// its flank and on round its back, height): both with a lift outwards.
const ARC=R*Math.PI/2,TURN=W-R+ARC,CORNER=.030+R;
const around=(s,y,l=0)=>{
 const o=lean(y);
 if(s<=W-R)return [s,y,o+.030*(s/(W-R))**2-l];
 if(s<TURN){const a=(s-W+R)/R;return [W-R+(R+l)*Math.sin(a),y,o+CORNER-(R+l)*Math.cos(a)];}
 const d=CORNER+s-TURN;return [W+l,y,d+o*(1-smooth((d-.13)/.55))];
};
const FLANK=d=>TURN+d-CORNER,END=BACK-.060-BUNK,BEND=.060*Math.PI/2;
const behind=(t,y,l=0)=>{
 if(t<=END)return [W+l,y,BUNK+t];
 if(t<END+BEND){const a=(t-END)/.060;return [W-.060+(.060+l)*Math.cos(a),y,BACK-.060+(.060+l)*Math.sin(a)];}
 return [Math.max(0,W-.060-(t-END-BEND)),y,BACK+l];
};
const LAST=END+BEND+W-.060;

export const SHAPES21D={
 thunder:{
  // (the skin of the shared body is dropped again in features21d: every panel of this one is its own)
  front:AXLE,length:4.760,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.28,
  shoulder:[.050,.045],sill:.500,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.10,.2,0,1],[.10,.2,0,1]],
  body:[[0,1.640,1.630,.840],[1.40,1.640,1.630,.860],[2.72,1.640,1.630,.860],[4.760,.940,.930,.860]],
  nose:[[.60,.01],[1.20,0],[1.60,.004]],tail:[[.52,.01],[.75,0],[.90,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[.030,.70],top:[.095,.70,1.985],bow:0,bare:true},a:.030,b:.100,c:1.35,d:1.394,base:.840,roof:.800,door:.730,quarter:1.20,frit:.5},
  seat:1.20,trimming:['#77797f','#3a3b40'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,.500),floor:()=>.510,
 },
};
export const WHEELS21D={
 // plated turbines: a ring of narrow vanes round a small hub
 thunder:{count:16,width:.0135,lip:.020,twist:0,polished:true,bright:true,dish:.034,caliper:'#33363a',cap:'#8d9094',taper:[.62,.86,1.05,1.35]},
};

export function features21d(kit){
 const {C,GLASS,LIGHT,LENS,CHROME,METAL,RUBBER,black,dark,grey,steel,red,glass,rubber,enamel,grille,seal,tint,grid}=kit;
 const {shop,letters,stud,spin,turned}=clubTools(kit),{block,turning}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.55,.03,.05),plate=C(.24,.88,.35),deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.020,.021,.023],cloth=[.185,.190,.205],white=[.86,.86,.85],gold=[.52,.33,.055],amber=[.95,.20,.012],clear=[.80,.82,.84],scarlet=[.56,.014,.012],WHITE=C(.2,.02,.85),bright=[[.74,.74,.75],plate],silver=[[.50,.51,.53],C(.34,.65,.25)],gun=[[.40,.41,.43],C(.30,.72,.45)];
 return {
 thunder(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,dz,twin}=ctx,{rod,box,drum}=shop(ctx),P=[paint,PAINT],shade=tint(paint,.30),face=facing(g,grid);
  undress(g,TANDEM);
  const z=p=>[p[0],p[1],dz(p[2])],cab=(s,y,l)=>z(around(s,y,l)),bunk=(t,y,l)=>z(behind(t,y,l)),n=close?(hero?5:3):hi?2:1;
  const form=(x,rows,c,m,{e=4,seg=16}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?10:5,sub:hero?2:1,c,m});
  const steps=(a,b,q)=>range(Math.max(1,Math.round((b-a)/q*(hero?1.5:close?1:hi?.6:.15))),t=>mix(a,b,t));
  // A stripe along a path of (round, height) on either skin, w wide.
  const band=(at,pts,w,l,c,m,dir)=>face(pts.map((p,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],q=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/q*w/2,ny=(b[0]-a[0])/q*w/2;return [-1,1].map(k=>at(p[0]+nx*k,p[1]+ny*k,l));}),c,m,dir);
  const lined=(at,pts,dir)=>{band(at,pts,.066,.0035,gold,enamel,dir);band(at,pts,.047,.0055,ink,enamel,dir);};
  const F=[0,0,-1],O=[1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0],NOSE=[.7,0,-1],REAR=[.7,0,1];
  // ==== what stays on the road: bumper, frame, tanks, deck ====
  const beam=(s,y,l)=>{const q=W+.012,r=.060;const p=s<q-r?[s,y,.022*(s/q)**2-l]:s<q-r+r*Math.PI/2?[q-r+(r+l)*Math.sin((s-q+r)/r),y,.020+r-(r+l)*Math.cos((s-q+r)/r)]:[q+l,y,.080+s-(q-r+r*Math.PI/2)];return z(p);};
  const reach=W+.012-.060+.060*Math.PI/2+.120;
  twin(()=>{
   face([.293,.300,.330,.566,.580,.586].map((y,i)=>[...steps(0,.80,.2),...range(n,t=>mix(.812,.906,t)),reach].map(s=>beam(s,y,i===0||i===5?-.012:i===1||i===4?-.002:0))),...gun,NOSE);
   face([0,.030,.13].map(d=>[0,.40,.80].map(x=>[x,.584,dz(d+.014)])),...gun,U);
   if(!far){
    const f=(x,y,l)=>beam(x,y,l),r=rounded([.300,.405,.468,.528],.024,close?4:1);
    face([[1,0],[1,.012],[.82,.018],[0,.018]].map(([k,l])=>[...r,r[0]].map(([x,y])=>f(.3525+(x-.3525)*k,.498+(y-.498)*k,l))),amber,enamel,F);
    if(hi)spin(g,turned(beam(.640,.390,.001),F),[[.034,0],[.032,.005],[.022,.004],[.020,-.001],[.0005,-.001]],close?18:8,...bright);
    if(close)spin(g,turned(beam(.640,.390,.002),F),[[.021,.001],[.0005,.001]],14,deep,satin);
    face([.545,.584].map(y=>[0,.330].map(x=>beam(x,y,.010))),...gun,F);
   }
   // frame rails, tanks and their straps, brackets
   form(.350,[[.140,.10,.400,.560],[2.650,.10,.400,.600],[4.580,.10,.400,.600]],ink,gloss,{e:7,seg:8});
   g.lathe([.655,.515,dz(2.100)],[[.0005,-.445],[.120,-.445],[.156,-.435],[.166,-.415],...(hi?[[.166,-.340],[.176,-.336],[.176,-.306],[.166,-.302]]:[]),...(hi?[[.166,.302],[.176,.306],[.176,.336],[.166,.340]]:[]),[.166,.415],[.156,.435],[.120,.445],[.0005,.445]].map(([r,o])=>[r,o]),{segs:hero?36:close?20:hi?10:7,c:bright[0],m:plate,axis:'z'});
  });
  // the deck: two rails with a pit between them, a horseshoe plate, the bar across the tail with its flaps
  const deck=table([[2.70,.972],[2.80,.946],[2.92,.932],[4.10,.918],[4.240,.900],[4.560,.792],[4.640,.770]]),stops=far?[2.72,4.24,4.60]:hi&&!close?[2.72,2.92,4.24,4.60]:[2.72,2.76,2.80,2.92,3.30,3.75,4.10,4.18,4.24,4.34,4.46,4.60];
  const wide=d=>mix(.455,.500,smooth((d-4.20)/.36)),inner=d=>.285-.055*smooth((d-3.95)/.35);
  twin(()=>{
   face(stops.map(d=>{const y=deck(d),w=wide(d);return [[w,.600],[w,mix(.6,y,.5)],[w,y-.045],[w-.012,y-.014],[w-.040,y]].map(([x,v])=>z([x,v,d]));}),...P,O);
   face(stops.map(d=>{const y=deck(d),w=wide(d),q=inner(d);return [[w-.040,y],[(w+q)/2,y+.002],[q+.020,y]].map(([x,v])=>z([x,v,d]));}),...P,U);
   face(stops.map(d=>{const y=deck(d),q=inner(d);return [[q+.020,y],[q,y-.018],[q-.012,Math.min(y-.03,.765)]].map(([x,v])=>z([x,v,d]));}),...P,[-1,0,0]);
   face(stops.map(d=>[0,.273].map(x=>z([x,.765-.06*smooth((d-4.2)/.4),d]))),tint(paint,.5),C(.42,.6,.3),U);
   if(hi){
    // non-slip teeth on the rails
    if(close)for(let j=0;j<10;j++){const d=3.255+j*.040;face([[-.017,.001],[-.004,.026],[.006,.026],[.017,.001]].map(([o,l])=>[-1,0,1].map(k=>z([.370+k*.058,deck(d)+l,d+o+(k?.010:-.010)]))),...P,U);}
    // the horseshoe
    const ring=(r,y)=>range(close?14:7,t=>{const a=mix(-.10,1.15,t)*Math.PI/2+Math.PI/2*0;return z([r*Math.cos(a-.35)*1.02,y,3.520-r*Math.sin(a-.35)]);});
    face([ring(.110,.800),ring(.114,.900),ring(.128,.918),ring(.190,.918),ring(.204,.900),ring(.210,.770)],...P,U);
    // a long wedge from the plate to the tail
    face([[3.62,.215,.840],[3.80,.190,.880],[4.02,.150,.880],[4.22,.105,.850],[4.44,.070,.800]].map(([d,x,y])=>[[x-.045,y-.10],[x-.034,y],[x,y+.006],[x+.018,y-.004],[x+.032,y-.10]].map(([a,b])=>z([a,b,d]))),...P,U);
   }
   // the bar across the tail
   const bar=x=>[4.455+.060*smooth((x-.45)/.35),mix(.835,.800,unit((x-.45)/.35))];
   face([[0,0],[.012,.022],[.12,-.018],[.21,-.055],[.232,-.080],[.236,-.190],[.225,-.205]].map(([o,l])=>[0,.25,.45,.60,.740,.795].map(x=>{const [d,y]=bar(x);return z([x,y+l+(o===0?-.02:0),Math.min(4.752,d+o+(x<.45?.030:.058*unit((x-.45)/.3)))]);})),...P,[0,.5,1]);
   face([[.800,.0],[.795,.02]].length?[[.0,-.02],[.012,.022],[.12,-.018],[.21,-.055],[.232,-.080],[.236,-.190]].map(([o,l])=>{const [d,y]=bar(.795);return [[.795,y+l,Math.min(4.752,d+o+.058)],[.795,.600,Math.min(4.752,d+o+.058)]].map(z);}):[],...P,O);
   form(.660,[[4.640,.270,.232,.640],[4.660,.284,.222,.660],[4.700,.284,.222,.660],[4.712,.270,.232,.640]],ink,satin,{e:14,seg:12});
   if(hi)face([.622,.660].map(y=>[.560,.640,.720].map(x=>z([x,y,4.7555]))),scarlet,LIGHT,B);else face([.622,.660].map(y=>[.560,.720].map(x=>z([x,y,4.7555]))),scarlet,LIGHT,B);
   // axles, springs, the guard ahead of the driven wheels
   for(const a of [AXLE,DRIVE-TANDEM,DRIVE+TANDEM]){
    if(close)drum([.40,G.rF,a],'x',[[.060,-.40],[.060,.02],[.120,.05],[.120,.16]],ink,gloss,hero?10:hi?7:5);
    if(close)form(.440,[[a-.340,.075,.450,.475],[a-.12,.080,.405,.450],[a+.12,.080,.405,.450],[a+.340,.075,.450,.475]],coal,satin,{e:5,seg:8});
   }
   if(hi){
    const guard=[[2.640,.880],[2.735,.845],[2.765,.740],[2.735,.560],[2.700,.360]];
    face(guard.map(([d,y])=>[.500,.700,.845].map(x=>z([x,y,d]))),ink,satin,[0,.3,-1]);face(guard.map(([d,y])=>[.500,.700,.845].map(x=>z([x,y,d+.012]))),ink,satin,[0,.3,1]);
    if(close)rod(bent(guard.map(([d,y])=>[.852,y,d+.006]),.07),.017,...bright,close?8:5);
    // under the bunk: the silencer that feeds the stack, a battery box
    if(close)rod(bent([[.800,.700,1.500],[.800,.600,1.500],[.640,.560,1.420],[.400,.600,1.300]],.09),.045,...bright,close?12:6);
    if(close)form(.700,[[1.270,.22,.440,.640],[1.285,.25,.430,.655],[1.440,.25,.430,.655],[1.455,.22,.440,.640]],ink,satin,{e:8,seg:10});
   }
  });
  if(close)for(const a of [DRIVE-TANDEM,DRIVE+TANDEM])g.lathe([0,G.rF,dz(a)],[[.05,-.17],[.13,-.10],[.155,0],[.13,.10],[.05,.17]],{segs:close?18:8,c:coal,m:gloss});
  if(close)rod([[0,.500,1.900],[0,.440,3.100]],.045,coal,gloss,close?10:5);
  // ==== the motor, on show once the cab has gone over ====
  if(hero){
   const green=[.030,.115,.085],GREEN=C(.34,.10,.55);
   form(0,[[.790,.36,.480,.930],[.815,.40,.460,.950],[1.900,.40,.460,.950],[1.925,.36,.480,.930]],green,GREEN,{e:6,seg:18});
   form(0,[[.830,.27,.930,1.080],[.850,.30,.930,1.095],[1.870,.30,.930,1.095],[1.890,.27,.930,1.080]],green,GREEN,{e:7,seg:16});
   for(let j=0;j<3;j++){const d=1.010+j*.350;form(0,[[d-.158,.20,1.09,1.165],[d-.146,.235,1.09,1.182],[d+.146,.235,1.09,1.182],[d+.158,.20,1.09,1.165]],...bright,{e:5,seg:16});for(const [x,o] of [[-.09,-.11],[.09,-.11],[-.09,.11],[.09,.11]])drum([x,1.182,d+o],'y',[[.014,-.004],[.014,.010],[.0005,.012]],...silver,7);
    for(let k=-3;k<4;k++)box(0,1.183,d+k*.026,.110,.006,.008,...silver);}
   // radiator, shroud, fan and belts
   for(const [d0,d1,w,c,m] of [[.235,.300,.80,coal,satin],[.300,.330,.70,ink,satin]])form(0,[[d0,w-.03,.470,1.150],[d0+.012,w,.460,1.160],[d1-.012,w,.460,1.160],[d1,w-.03,.470,1.150]],c,m,{e:9,seg:14});
   for(const x of [-.36,.36])form(x,[[.228,.05,.46,1.17],[.240,.07,.45,1.18],[.305,.07,.45,1.18],[.316,.05,.46,1.17]],...silver,{e:6,seg:10});
   drum([0,.790,.375],'z',[[.330,-.05],[.345,-.048],[.345,.050],[.330,.052],[.322,.048],[.322,-.045]],ink,satin,34);
   for(let j=0;j<8;j++){const a=j*Math.PI/4;for(const k of [1,-1])grid(g,[.05,.18,.300].map(r=>[-.5,.5].map(t=>{const q=a+t*(.52-.55*r);return [r*Math.cos(q),.790+r*Math.sin(q),dz(.395+t*.05)];})),...silver,k>0);}
   drum([0,.790,.440],'z',[[.0005,-.05],[.060,-.045],[.060,.03],[.030,.05],[.030,.32]],ink,gloss,16);
   for(const [x,y,r] of [[0,.79,.075],[0,.560,.105],[.215,.930,.052],[-.220,.900,.060]])drum([x,y,.745],'z',[[.0005,-.030],[r,-.028],[r-.012,-.010],[r-.012,.010],[r,.028],[.02,.050]],...silver,18);
   for(const l of [[[0,.865],[.255,.965]],[[.262,.900],[.10,.530]],[[-.070,.770],[-.280,.905]],[[-.262,.945],[0,.868]]])rod(l.map(([x,y])=>[x,y,.745]),.011,black,enamel,5);
   // six exhaust ports into a manifold and a turbocharger, the charge pipe back over the top
   for(let j=0;j<6;j++){const d=.930+j*.180;rod(bent([[.13,1.000,d],[.250,1.000,d],[.300,.955,d+(1.38-d)*.12]],.05),.030,[.30,.17,.10],C(.55,.5,.1),9);}
   rod([[.300,.955,.900],[.300,.955,1.860]],.040,[.30,.17,.10],C(.55,.5,.1),12);
   drum([.340,1.065,1.300],'z',[[.0005,-.110],[.050,-.108],[.105,-.085],[.112,-.050],[.090,-.020],[.045,-.010],[.045,.020],[.090,.030],[.108,.060],[.096,.095],[.050,.110],[.050,.150]],...silver,24);
   rod(bent([[.340,1.065,1.180],[.340,1.090,1.020],[.220,1.190,.760],[-.120,1.190,.720],[-.290,1.060,.840]],.12),.046,...bright,14);
   rod([[-.260,.985,.860],[-.260,.985,1.870]],.050,green,GREEN,12);
   rod(bent([[.340,1.065,1.440],[.360,1.070,1.620],[.420,.900,1.700],[.420,.640,1.560],[.560,.590,1.480]],.11),.045,...bright,12);
   // hoses, filters, injector lines, dipstick
   rod(bent([[.200,1.100,.320],[.200,1.170,.500],[.100,1.080,.800]],.10),.038,ink,satin,10);rod(bent([[-.260,.520,.320],[-.260,.500,.560],[-.180,.560,.800]],.10),.038,ink,satin,10);
   for(const d of [1.050,1.200,1.350])drum([-.300,.690,d],'y',[[.0005,-.120],[.052,-.118],[.056,-.100],[.056,.080],[.044,.095],[.044,.120]],d===1.350?scarlet:[.75,.74,.70],enamel,16);
   for(let j=0;j<6;j++)rod(bent([[-.235,.830,1.480+j*.026],[-.340,.900,1.480+j*.020],[-.330,1.040,1.10+j*.150],[-.150,1.060,.930+j*.180]],.08),.0065,...silver,5);
   form(-.290,[[1.460,.10,.760,.850],[1.470,.12,.750,.860],[1.640,.12,.750,.860],[1.650,.10,.760,.850]],...silver,{e:6,seg:10});
   form(0,[[1.920,.44,.470,.760],[2.060,.34,.480,.730],[2.420,.26,.490,.680],[2.560,.20,.500,.640]],...silver,{e:3,seg:18});
   for(const x of [-.38,.38])rod([[x,.560,2.200],[x*.98,.800,2.280]],.030,...bright,12);
  }
  // chevron treads
  if(hero)for(const [k,a] of [[0,AXLE],[1,DRIVE-TANDEM],[1,DRIVE+TANDEM]])for(const s of [-1,1]){
   const v=g.n,Q=k?G.rR:G.rF,X=s*(k?G.trackR:G.trackF)/2,N=hero?30:16,cols=k?[-.115,-.038,.038,.115]:[-.075,0,.075];
   for(let j=0;j<N;j++)cols.forEach((x,i)=>{const b=(j+(i%2)/2)*2*Math.PI/N,p=(u,w)=>[X+x+w,Q+(Q+.0035)*Math.cos(b+u),dz(a)+(Q+.0035)*Math.sin(b+u)],e=i%2?1:-1;
    grid(g,[-.031,.031].map(w=>[-.040,.022].map(u=>p(u+e*w*1.1,w))),[.050,.050,.052],RUBBER,true);});
   for(let i=v;i<g.n;i++){const o=i*17;g.v[o+13]=X;g.v[o+14]=Q;g.v[o+15]=dz(a);g.v[o+16]=k?1:2;}
  }
  const mark=g.n;
  // ==== everything from here on tips forward: cab, sleeper, stacks and steps ====
  const pane=[.034,.712,1.604,1.974],door=[FLANK(.196),FLANK(.656),1.596,1.938],belt=1.560,head=2.030;
  const frontS=(hi?[0,.12,.24,.36,.48,.62,.76]:[0,.40,.76]),bow=range(hero?6:close?4:hi?3:1,t=>mix(W-R,TURN,t)),rim=hi?(hero?7:close?5:2):1;
  twin(()=>{
   // face: a skin below the screens, a panel round each, the corner
   face((hi?[.590,.80,1.05,1.30,1.45,belt]:[.590,belt]).map(y=>frontS.map(s=>cab(s,y))),...P,F);
   if(hi)face(holed(cab,[0,W-R,belt,head],pane,.052,rim),...P,F);else face([belt,head].map(y=>[0,.76].map(s=>cab(s,y))),...P,F);
   {const [a,b,c,d]=pane;face((hi?[c-.004,mix(c,d,.33),mix(c,d,.67),d+.004]:[c,d]).map(y=>(hi?[a-.004,mix(a,b,.25),(a+b)/2,mix(a,b,.75),b+.004]:[a-.004,b+.004]).map(s=>cab(s,y,hi?-.016:.004))),glass,GLASS,F);}
   if(close){const r=o=>{const l=rounded([pane[0]-o,pane[1]+o,pane[2]-o,pane[3]+o],.052+o,rim);return [...l,l[0]];};face([r(.012),r(.006),r(0)].map((l,i)=>l.map(([s,y])=>cab(s,y,i===1?.006:.001))),shade,PAINT,F);}
   face((hi?[.592,.90,1.20,belt,1.80,head]:[.592,belt,head]).map(y=>bow.map(s=>cab(s,y))),...P,NOSE);
   // flank: skirt with the opening for the wheel, door panel round its window, the wall behind it
   const S0=[...new Set([CORNER,...(hi?[.17,.23,.31,.39,AXLE,.55,.65,.73]:[.25,AXLE,.73]),.80,1.0,1.2,CAB])].sort((a,b)=>a-b);
   face(S0.map(d=>{const y0=hem(d);return [y0,y0+.03,mix(y0,belt,.35),mix(y0,belt,.7),belt].map(y=>cab(FLANK(d),y));}),...P,O);
   if(hi){face(holed(cab,[FLANK(CORNER),FLANK(.730),belt,head],door,.045,rim),...P,O);face([.730,1.0,1.2,CAB].map(d=>[belt,1.80,head].map(y=>cab(FLANK(d),y))),...P,O);}
   else face([CORNER,.73,CAB].map(d=>[belt,head].map(y=>cab(FLANK(d),y))),...P,O);
   face([door[2]-.004,door[3]+.004].map(y=>[door[0]-.004,(door[0]+door[1])/2,door[1]+.004].map(s=>cab(s,y,hi?-.018:.004))),glass,GLASS,O);
   face([CORNER,.30,.520,...(hi?[.64,.76]:[]),.884,1.1,CAB].map(d=>[head,mix(head,brow(d),.5),brow(d)].map(y=>cab(FLANK(d),y))),...P,O);
   // skirt's inner lip and the wheel's own dark well
   if(hi)face(S0.filter(d=>d<.80).map(d=>[0,-.030].map(l=>cab(FLANK(d),hem(d),l))),...P,D);
   // ---- the visor: a lip all round the face, then the shelf back to the raised roof ----
   const lip=s=>s<TURN?s:s,arcs=[...frontS,...bow.slice(1),TURN+.12,TURN+.30];
   if(hi)face([[head-.016,.0],[head-.010,.044],[head+.008,.058],[head+.045,.060],[EAVE-.018,.050],[EAVE-.004,.030],[EAVE,0]].map(([y,l])=>arcs.map(s=>{const k=1-smooth((s-TURN)/.30);return cab(s,y,Math.max(.0015,l*(s>W-R?mix(1,.35,smooth((s-W+R)/ARC)):1)*k));})),...P,[.4,.4,-1]);
   else face([[head,.0],[head+.02,.055],[EAVE,.02]].map(([y,l])=>[0,.76,TURN].map(s=>cab(s,y,l*(s>W-R?.3:1)))),...P,[.4,.3,-1]);
   const edge=x=>.128+.030*(x/.76)**2+(x>.76?CORNER-Math.sqrt(Math.max(0,R*R-(x-.76)**2))-.030:0),foot=x=>x<.700?mix(.455,.640,x/.700):mix(.640,.520,(x-.700)/.160);
   const X=hi?[0,.17,.35,.52,.700,.76,.80,.835,W]:[0,.35,.70,W];
   face(range(hi?3:1,t=>X.map(x=>z([x,EAVE+.010*Math.sin(t*Math.PI/2)*(1-smooth((x-.70)/.16)),mix(edge(x),foot(x),t)]))),...P,U);
   // ---- the raised roof: two screens in a shallow arrow, a facet at each side, chamfer, ribs ----
   const Bc=[0,EAVE+.008,.455],Bo=[.700,EAVE+.008,.640],Tc=[0,2.470,.715],To=[.610,2.470,.905],lerp=(a,b,t)=>a.map((v,k)=>mix(v,b[k],t)),pn=[.18,.50,-.84];
   const sky=(u,v,l=0)=>z(lerp(lerp(Bc,Bo,u),lerp(Tc,To,u),v).map((q,k)=>q+pn[k]*l)),hole=[.085,.900,.150,.800];
   if(hi)face(holed(sky,[0,1,0,1],hole,.075,rim),...P,pn);else face([0,1].map(v=>[0,1].map(u=>sky(u,v))),...P,pn);
   face([hole[2]-.01,hole[3]+.01].map(v=>[hole[0]-.01,.5,hole[1]+.01].map(u=>sky(u,v,hi?-.016:.004))),glass,GLASS,pn);
   if(close){const r=(o,q)=>{const l=rounded([hole[0]-o,hole[1]+o,hole[2]-o*1.6,hole[3]+o*1.6],.075+o,rim);return [...l,l[0]].map(([u,v])=>sky(u,v,q));};face([r(.030,.001),r(.022,.010),r(.010,.010),r(0,.001)],...P,pn);}
   const Fo=[W,EAVE,.520],Ft=[W,SHOULDER,.884],Fr=[RIDGE,ROOF-.004,.955];
   face(range(hi?3:1,t=>[lerp(Bo,To,t),lerp(lerp(Bo,Fo,.5),lerp(To,Ft,.5).map((v,k)=>k===1?mix(To[1],Ft[1],.5)+.008:v),t),lerp(Fo,Ft,t)].map(z)),...P,[.6,.5,-.6]);
   face([[To,Ft,Fr]].map(([a,b,c])=>[[a,a],[c,b]].map(r=>r.map(z)))[0],...P,[.6,.8,-.1]);
   face([[Tc,To],[[0,ROOF,.755],[RIDGE-.02,ROOF,.955]]].map(r=>[0,.5,1].map(t=>z(lerp(r[0],r[1],t)))),...P,[0,1,-.3]);
   const rolled=hi?[[W,SHOULDER],[W-.006,SHOULDER+.016],[RIDGE+.022,ROOF-.020],[RIDGE,ROOF-.004],[RIDGE-.03,ROOF]]:[[W,SHOULDER],[RIDGE,ROOF]],roofs=[[.955,CAB,0],[BUNK,BACK-.035,.012]];
   for(const [a,b,up] of roofs){
    const rows=hi?[a,mix(a,b,.33),mix(a,b,.66),b]:[a,b];
    face(rows.map(d=>rolled.map(([x,y])=>z([x,y+(x<W-.01?up:0),d===a&&!up&&x>W-.03?.884:d]))),...P,[1,1,0]);
    face(rows.map(d=>[rolled.at(-1)[0],.42,.21,0].map(x=>z([x,ROOF+up+(x<.5?.004:0),d===a&&!up?mix(.755,.955,x/.625):d]))),...P,U);
    if(close)for(const x of [.075,.225,.375,.525]){const s=up?a+.045:1.010+x*.08,e=b-.055,h=ROOF+up+.003;
     face([[s,0],[s+.014,.7],[s+.05,1],[e-.05,1],[e-.014,.7],[e,0]].map(([d,k])=>(close?[[-.020,0],[-.013,.012],[0,.018],[.013,.012],[.020,0]]:[[-.018,0],[0,.017],[.018,0]]).map(([o,l])=>z([x+o,h+l*k,d]))),...P,U);}
   }
   // ---- the trough between cab and sleeper ----
   const q=.700,low=2.400;
   for(const [d,dir] of [[CAB,B],[BUNK,F]]){
    face([1.246,1.6,SHOULDER].map(y=>[q,W].map(x=>z([x,y,d]))),...P,dir);
    face([[0,ROOF],[RIDGE,ROOF],[W,SHOULDER]].map(([x,y])=>[z([Math.min(x,q),low,d]),z([x,y+(d===BUNK&&x<.8?.012:0),d])]),...P,dir);}
   face([CAB,BUNK].map(d=>[1.246,1.7,low].map(y=>z([q,y,d]))),shade,PAINT,O);face([CAB,BUNK].map(d=>[q-.1,W].map(x=>z([x,1.250,d]))),coal,satin,U);for(const [d,dir] of [[CAB,B],[BUNK,F]])face([.837,1.25].map(y=>[W-.03,W].map(x=>z([x,y,d]))),...P,dir);face([CAB,BUNK].map(d=>[0,q].map(x=>z([x,low,d]))),...P,U);
   // ---- the sleeper: flank, back corner, back ----
   const T=[0,.35,.70,END,...range(hi?n+1:1,t=>END+BEND*t).slice(1)],Y=hi?[.836,.866,1.30,1.80,2.10,SHOULDER]:[.836,1.6,SHOULDER];
   face(T.map(t=>Y.map(y=>bunk(t,y))),...P,REAR);
   const xs=[0,.33,RIDGE-.03,RIDGE,W-.060],crown=x=>x<=RIDGE?ROOF+.012:mix(ROOF+.012,SHOULDER,unit((x-RIDGE)/(W-.06-RIDGE)));
   face((hi?[0,.3,.6,.85,.96,1]:[0,1]).map(k=>xs.map(x=>{const y=mix(.836,crown(x),k);return z([x,y,BACK-(k===1&&hi?.012:0)]);})),...P,B);
   face([[0,BACK-.012],[1,BACK-.035]].map(([k,d])=>[0,RIDGE-.03,RIDGE,W-.06,W].map(x=>z([x,(x>W-.05?SHOULDER:crown(x))+(k&&x<RIDGE?.002:0),d]))),...P,[0,1,.4]);
   // underside: a flat floor over the motor, the skirts lined in black
   face([.10,1.0,BACK-.02].map(d=>[0,W-.03].map(x=>z([x,1.248,d]))),coal,satin,D);
   face([BUNK,BACK-.02].map(d=>[.838,1.248].map(y=>z([W-.03,y,d]))),coal,satin,[-1,0,0]);face([.838,1.248].map(y=>[0,W-.03].map(x=>z([x,y,BACK-.02]))),coal,satin,F);
   if(hi)face(S0.map(d=>[hem(d)+.002,1.248].map(y=>z([W-.03,y,d]))),coal,satin,[-1,0,0]);
   // ==== the white, black and gold ====
   const flank=[...(hi?[.40,.65,.90,1.15]:[.7]),CAB-.002].map(FLANK),front=[...frontS.slice(0,-1),...bow],W0=1.527,W1=1.604,run=[...front,...flank];
   const line=(at,list,y0,y1,l,c,m,dir)=>face([y0,y1].map(y=>list.map(s=>at(s,y,l))),c,m,dir);
   if(!far){
    // round the cab
    face([1.330,1.45,belt,1.572,1.584].map((y,i)=>front.map(s=>cab(s,y,i>2?.006:.0028))),white,WHITE,NOSE);line(cab,[TURN,...flank],W0-.182,W1,.002,white,WHITE,O);
    for(const y of [1.482,1.380]){const p=run.map(s=>[s,y-.020*(1-smooth(s/.7))]);lined(cab,p,NOSE);}
    band(cab,[...bow.slice(-2),...flank].map(s=>[s,W1]),.014,.004,gold,enamel,O);
    // the face: white down the middle, two swept panels of colour left bare, white again round the lamps
    const c1=[[.76,1.336],[.70,1.322],[.60,1.290],[.500,1.225],[.440,1.120],[.415,1.000],[.405,.860],[.400,.590]],c2=[[.755,.940],[.70,.930],[.640,.900],[.570,.845],[.530,.775],[.505,.690],[.500,.590]];
    face(c1.map(([s,y])=>[0,s*.5,s].map(x=>cab(x,y,.0025))),white,WHITE,F);
    face(c2.map(([s,y])=>[Math.min(s,.755),mix(Math.min(s,.755),.76,.5),...bow].map(x=>cab(x,y,.0030))),white,WHITE,NOSE);
    const curve=c=>close?bent(c.map(p=>[...p]),.06,2):c;
    {const wrap=[...bow].reverse().slice(0,-1);lined(cab,[...wrap.map(s=>[s,1.372-.030*(1-(s-.76)/ARC)]),...curve(c1)],NOSE);lined(cab,[...wrap.map(s=>[s,.952-.010*(1-(s-.76)/ARC)]),...curve(c2)],NOSE);}
    // the white hem below the rivets
    const hd=S0.filter(d=>d>=CORNER);face(hd.map(d=>[hem(d)+.001,mix(hem(d),.938,.5),.938].map(y=>cab(FLANK(d),y,.0025))),white,WHITE,O);lined(cab,[TURN,...flank].map(s=>[s,.952]),O);
    // the sleeper: a white field with one corner cut off, carried on round its back
    const back=[END,...range(hi?3:1,t=>END+BEND*t).slice(1),LAST-.4,LAST];
    face([[0,1.785],[.180,2.060],[END*.6,2.060],...back.map(t=>[t,2.060])].map(([t,y])=>[W0-.182,mix(W0,y,.5),y].map(v=>bunk(t,v,.0025))),white,WHITE,REAR);
    band(bunk,[[0,1.785],[.180,2.060],...back.map(t=>[t,2.060])],.014,.004,gold,enamel,REAR);
    for(const y of [1.482,1.380])lined(bunk,[0,END*.5,...back].map(t=>[t,y]),REAR);
    face([0,END*.5,END].map(t=>[.838,.938].map(y=>bunk(t,y,.0025))),white,WHITE,O);lined(bunk,[0,END*.5,END].map(t=>[t,.952]),O);
   }else{
    line(cab,[0,.76,TURN,FLANK(CAB)],1.345,1.600,.004,white,WHITE,NOSE);line(bunk,[0,END,END+BEND,LAST],1.345,2.060,.004,white,WHITE,REAR);line(cab,[0,.42],.60,1.35,.004,white,WHITE,F);
   }
   // ==== rivets, door, hatches ====
   if(close){
    const pin=(at,s,y,r=.0125)=>stud(g,(u,v,l)=>at(s+u,y+v,.002+l),0,0,r,...P,hero?7:4);
    for(const d of steps(.20,CAB-.05,hero?.070:.12))pin(cab,FLANK(d),2.045);for(const t of steps(.05,.17,hero?.070:.12))pin(bunk,t,2.045);
    for(const y of steps(1.00,1.30,hero?.075:.13)){pin(cab,TURN+.012,y);pin(cab,TURN-.10,y);pin(bunk,END-.03,y);}for(const y of steps(1.66,1.95,hero?.075:.14))pin(cab,TURN+.012,y);
    if(hero)for(const d of steps(.18,CAB-.05,.060))stud(g,(u,v,l)=>cab(FLANK(d)+u,.952+v,.005+l),0,0,.0085,gold,enamel,5);if(hero)for(const t of steps(.04,END-.03,.060))stud(g,(u,v,l)=>bunk(t+u,.952+v,.005+l),0,0,.0085,gold,enamel,5);
    const loop=(at,[a,b,c,d],r,w,l,c0,m0)=>{const q=o=>{const p=rounded([a-o,b+o,c-o,d+o],r+o,hero?5:2);return [...p,p[0]];};face([[w,0],[w*.4,l],[-w*.4,l],[-w,0]].map(([o,h])=>q(o).map(([s,y])=>at(s,y,.0055+h))),c0,m0,O);};
    loop(cab,[FLANK(.150),FLANK(.722),1.000,1.985],.045,.0065,.005,shade,PAINT);
    loop(cab,[FLANK(.196),FLANK(.656),1.596,1.938],.045,.011,.009,...P);
    loop(cab,[FLANK(.560),FLANK(.650),1.030,1.150],.035,.008,.010,...P);
    loop(cab,[FLANK(.935),FLANK(1.000),1.835,1.990],.028,.009,.010,...P);
    loop(bunk,[.890,.965,2.100,2.250],.030,.009,.010,...P);
    loop(bunk,[.215,.500,1.010,1.395],.030,.008,.006,...P);
    box(W+.012,1.095,.610,.016,.030,.055,...bright);
   }
   // ==== grille and lamps ====
   const G0=(x,y,l)=>cab(x,y,.012+l),arch=x=>1.400+.034*(1-(x/.285)**2);
   face([.560,.80,1.10,1.34].map(y=>[0,.250].map(x=>G0(x,y,.002))),deep,satin,F);face([[0,1.34],[1,1]].map(([k])=>[0,.13,.250].map(x=>G0(x,k?arch(x)-.030:1.34,.002))),deep,satin,F);
   const shell=[[.590,.285],[1.330,.285],[1.385,.272],[arch(.235),.235],[arch(.12),.12],[arch(0),0]],insideOf=[[.590,.248],[1.320,.248],[1.352,.240],[arch(.215)-.036,.210],[arch(.11)-.034,.11],[arch(0)-.034,0]];
   face(shell.map(([y,x],i)=>{const [v,u]=insideOf[i];return [[x,y,-.012],[x,y,.022],[mix(x,u,.25),mix(y,v,.25),.030],[mix(x,u,.75),mix(y,v,.75),.030],[u,v,.022],[u,v,-.004]].map(p=>G0(...p));}),...(far?gun:bright),F);
   if(hi){const N=hero?24:close?14:6;for(let j=0;j<N;j++){const y=.610+j*(.760/N);face([[0,.002],[.004,.020],[.012,.022],[.022,.004]].map(([o,l])=>[0,.248].map(x=>G0(x,y+o,l))),coal,gloss,[0,.4,-1]);}
    face([.590,1.385].map(y=>[0,.007].map(x=>G0(x,y,.026))),...silver,F);}
   {const at=(x,y,l)=>cab(x,y,l),r=(o,l)=>{const p=rounded([.522-o,.738+o,.655-o,.845+o],.030+o,close?4:1);return [...p,p[0]].map(([x,y])=>at(x,y,l));};
    face(hi?[r(.022,.003),r(.020,.018),r(.008,.022),r(0,.008)]:[r(.015,.004),r(0,.012)],...bright,NOSE);
    face([.655,.845].map(y=>[.522,.63,.738].map(x=>at(x,y,.009))),...(far?[clear,LENS]:silver),NOSE);
    if(hi)for(const x of [.576,.684]){const c=turned(at(x,.750,.010),F);if(close)spin(g,c,[[.053,-.002],[.052,.012],[.046,.015],[.044,.006]],close?22:9,...bright);spin(g,c,[[.046,.004],[.036,.014],[.018,.020],[.0005,.022]],close?20:8,clear,LENS);}}
   // ==== marker lamps and horns on the shelf ====
   if(hi)for(const [x,d] of [[.170,.200],[.790,.300]]){form(x,[[d-.03,.030,EAVE-.01,EAVE+.024],[d-.005,.062,EAVE-.01,EAVE+.040],[d+.05,.050,EAVE-.01,EAVE+.028],[d+.11,.012,EAVE-.01,EAVE+.010]],...P,{e:2.4,seg:10});form(x,[[d-.036,.028,EAVE+.004,EAVE+.026],[d-.024,.046,EAVE+.002,EAVE+.034],[d+.004,.052,EAVE+.002,EAVE+.043],[d+.018,.030,EAVE+.010,EAVE+.040]],amber,enamel,{e:2.4,seg:12});}
   if(close){const p=[[.660,EAVE+.052,.110],[.560,EAVE+.052,.430]],q=t=>p[0].map((v,k)=>mix(v,p[1][k],t));
    g.tube([0,.02,.10,.24,.50,.90,1].map(t=>z(q(t))),1,1,{scale:[.047,.046,.030,.020,.016,.015,.018],sides:close?14:7,...{c:bright[0],m:plate},up:[0,1,0]});
    drum([p[1][0]-.006,p[1][1],p[1][2]+.02],'z',[[.0005,-.03],[.028,-.022],[.028,.022],[.0005,.03]],...bright,close?12:6);for(const t of [.30,.85])rod([q(t),[q(t)[0],EAVE,q(t)[2]]],.010,...bright,5);
    drum([.662,p[0][1],p[0][2]-.001],'z',[[.040,0],[.0005,.012]],deep,satin,close?14:6);}
   // ==== grab rails that run down into a step, and the stack ====
   const g0=.925,rail=[[W-.01,1.905,.790],[g0,1.880,.790],[g0,.760,.790],[g0,.600,.880],[g0,.400,.900]],back=[[W-.01,1.905,1.137],[g0,1.880,1.137],[g0,.730,1.137],[g0,.600,1.180],[g0,.400,1.165]];
   const pipe=(p,r,c,m,s,q=.07)=>rod(far?p:bent(p,q,close?4:2),r,c,m,s);
   pipe(rail,.030,...silver,hero?12:close?7:4);pipe(back,.030,...silver,hero?12:close?7:4);
   if(hi){for(const [y,h] of [[.395,.032],[.625,.030]])form(.900,[[.885,.075,y-h,y+h],[.900,.090,y-h-.004,y+h+.004],[1.170,.090,y-h-.004,y+h+.004],[1.185,.075,y-h,y+h]],...silver,{e:6,seg:12});
    form(.880,[[1.000,.05,.42,.60],[1.012,.05,.42,.60]],coal,satin,{e:8,seg:6});box(.780,.640,1.030,.20,.030,.10,ink,satin);}
   const X0=.832,D0=1.500,seg=hero?26:close?16:hi?8:6;
   g.lathe([X0,0,dz(D0)],[[.050,.690],[.050,.930],[.076,.934],[.080,.950],[.080,2.215],[.076,2.232],[.052,2.236],[.052,2.440],[.046,2.446],[.042,2.440],[.042,2.360],[.0005,2.355]].filter((_,i)=>hi||![2,5,8,10].includes(i)),{axis:'y',segs:seg,c:bright[0],m:plate});
   if(hi){if(close)for(const y of [.950,2.190])drum([X0,0,D0],'y',[[.080,y-.004],[.086,y],[.086,y+.022],[.080,y+.026]],...bright,seg);
    const rows=hero?26:close?11:6,cols=hero?11:close?6:4;for(let j=0;j<rows;j++)for(let k=0;k<cols;k++){const y=1.005+j*(1.150/(rows-1)),a=((k+(j%2)/2)/(cols-.5)-.5)*Math.PI*1.25,h=.62*1.150/rows,w=.62*Math.PI*1.25/cols;
     if(Math.abs(a)>1.98)continue;const p=(u,v)=>[X0+.0812*Math.cos(a+u),y+v,dz(D0)+.0812*Math.sin(a+u)];face([[p(-w*.62,0),p(0,h*.62)],[p(0,-h*.62),p(w*.62,0)]],deep,satin,[Math.cos(a),0,Math.sin(a)]);}
    if(close)drum([X0,2.441,D0],'y',[[.041,-.03],[.0005,-.03]],deep,satin,14);}
   // ==== inside: grey buckets, a quilted back wall, the dash ====
   if(hi){
    const x=.560;form(x,[[.760,.38,1.260,1.350],[.785,.42,1.255,1.385],[1.130,.42,1.255,1.380],[1.190,.40,1.260,1.370]],cloth,hide,{e:3.6,seg:18});
    form(x,[[1.100,.36,1.340,1.740],[1.125,.41,1.320,1.820],[1.200,.42,1.320,1.870],[1.260,.38,1.340,1.850]],cloth,hide,{e:3.8,seg:18});
    face([1.255,1.80,2.36].map(y=>[0,.35,W-.02].map(q=>z([Math.min(q,y>2.3?.70:q),y,CAB-.012]))),cloth,hide,F);
    if(close)for(const y of [1.95,2.07,2.19])for(const q of [.12,.36,.60])stud(g,(u,v,l)=>z([q+u,y+v,CAB-.013-l]),0,0,.016,tint(cloth,.6),hide,6);
    face([.10,CAB-.01].map(d=>[0,W-.02].map(q=>z([q,1.254,d]))),coal,hide,U);
    face([[1.255,.13],[1.500,.17],[1.545,.21],[1.550,.34],[1.500,.390],[1.380,.385],[1.310,.330]].map(([y,d])=>[0,.40,W-.03].map(q=>z([q,y,d]))),ink,hide,[0,.6,1]);
    face([1.255,belt].map(y=>[.14,.6,CAB-.01].map(d=>z([W-.022,y,d]))),cloth,hide,[-1,0,0]);
    face([.30,CAB-.01].map(d=>[0,W-.03].map(q=>z([q,EAVE-.015,d]))).slice(0,0).concat([[.11,.44],[.11,.44]].map((r,i)=>r.map(d=>z([i?W-.03:0,EAVE-.012,d])))),cloth,hide,D);
   }
  });
  if(hi){
   if(close)for(const [x,y,r] of [[-.74,1.465,.034],[-.64,1.465,.034],[-.56,1.440,.024],[-.48,1.465,.034],[-.38,1.465,.034],[-.10,1.445,.024],[-.03,1.445,.024]]){const at=turned(z([x,y,.392]),[0,.2,1]);spin(g,at,[[r*1.15,-.006],[r*1.12,.006],[r,.008]],close?14:7,...bright);spin(g,at,[[r,.004],[.0005,.005]],close?12:6,[.62,.61,.56],enamel);}
   const v=g.n,wx=-.560,wy=1.575,wd=.545,at=turned([wx,wy,dz(wd)],[0,.80,.70]),N=hero?36:close?14:8;
   g.tube(range(N,t=>at(.200,0,t*2*Math.PI)),.0125,.0125,{sides:close?6:4,c:ink,m:gloss,up:[0,.7,-.7]});
   for(const a of [Math.PI/2,Math.PI*7/6,-Math.PI/6])grid(g,[.03,.196].map(r=>[-.012,.012].map(w=>at(Math.hypot(r,w),.002,a+Math.atan2(w,r)))),steel,METAL);
   spin(g,at,[[.046,-.012],[.044,.012],[.0005,.018]],12,ink,gloss);
   for(let i=v;i<g.n;i++){const o=i*17;g.v[o+13]=wx;g.v[o+14]=wy;g.v[o+15]=dz(wd);g.v[o+16]=3;}
   if(close)rod([[wx,wy-.02,wd-.02],[wx,1.20,.300]],.022,ink,satin,8);if(close)rod([[.05,1.230,.780],[.05,1.560,.740]],.011,...bright,6);if(close)drum([.05,1.585,.738],'y',[[.0005,-.03],[.026,-.018],[.028,.004],[.018,.024],[.0005,.03]],ink,enamel,12);
   // three lamps in the middle of the shelf share one plinth
   form(0,[[.170,.030,EAVE-.01,EAVE+.024],[.195,.062,EAVE-.01,EAVE+.040],[.250,.050,EAVE-.01,EAVE+.028],[.310,.012,EAVE-.01,EAVE+.010]],...P,{e:2.4,seg:10});form(0,[[.164,.028,EAVE+.004,EAVE+.026],[.176,.046,EAVE+.002,EAVE+.034],[.204,.052,EAVE+.002,EAVE+.043],[.218,.030,EAVE+.010,EAVE+.040]],amber,enamel,{e:2.4,seg:12});
  }
  // the haulier's name, reading forwards on one flank and backwards on neither
  if(close)for(const s of [-1,1]){
   const at=(u,y,l)=>{const [x,v,d]=behind(.555-s*u,y,l);return [s*x,v,dz(d)];},say=(text,u,y,w,h,c,o)=>letters(g,(a,b,l)=>at(a,b,l),text,u,y,w,h,c,enamel,o),plaque=[[-.400,1.720],[.400,1.720],[.420,1.950],[-.380,1.950]];
   const put=(l,c,o,f)=>face([[plaque[0],plaque[1]],[plaque[3],plaque[2]]].map(r=>range(2,t=>at(mix(r[0][0],r[1][0],t)*f,1.835+(mix(r[0][1],r[1][1],t)-1.835)*o,l))),c,enamel,[s,0,0]);
   put(.0045,ink,1.10,1.03);put(.0060,white,1.0,1.0);put(.0070,ink,.90,.975);
   say('RUMBLE',0,1.835,.700,.150,[.93,.19,.015],{lift:.0088,pen:.20,gap:1.26});say('HAULING CO',.03,1.655,.470,.052,ink,{lift:.0045,pen:.16});
   if(hero)for(const [i,t] of ['RIG 0803','AXLES  3','YR  2021'].entries())say(t,-.066*s,1.265-i*.065,.190,.036,white,{lift:.0045,pen:.17});
  }
  ctx.frame=[mark,g.n];
 },
 };
}

export function openers21d(){
 return {
 // The whole cab goes over its front edge, stacks and all, and leaves the motor standing in the frame.
 thunder({g,G,frame:[a,b]}){
  for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=TILT[1];g.v[o+15]=G.z0+TILT[0];g.v[o+16]=10.5;}
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES21D,wheels:WHEELS21D,features:features21d,openers:openers21d};
