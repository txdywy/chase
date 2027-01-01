// Whip Creamer II, the toy maker's own sequel of 2003 to the wedge of road08m.js, cast again for the Nationals of 2008: an arrow of a nose,
// two raised panels on the hood, gills in the flanks, open hind wings on either side of a plated deck. Its glass roof slides back over the
// tail, on the casting too. From photographs of the casting from the side, above and behind; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {range,undress,facing} from './road21forms.js?v=1';
import {parts26} from './road26f.js?v=4';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
// A smooth curve through [distance, value] points.
const flow=l=>d=>{
 if(d<=l[0][0])return l[0][1];if(d>=l.at(-1)[0])return l.at(-1)[1];
 let i=1;while(d>l[i][0])i++;
 const S=j=>(l[j][1]-l[j-1][1])/(l[j][0]-l[j-1][0]),M=j=>j<1?S(1):j>=l.length-1?S(l.length-1):S(j)*S(j+1)<=0?0:2*S(j)*S(j+1)/(S(j)+S(j+1));
 const h=l[i][0]-l[i-1][0],t=(d-l[i-1][0])/h,a=t*t*(3-2*t);
 return l[i-1][1]*(1-a)+l[i][1]*a+h*(t*(1-t)**2*M(i-1)-t*t*(1-t)*M(i));
};
// Straight runs between points.
const along=l=>d=>{for(let k=1;k<l.length;k++)if(d<=l[k][0])return mix(l[k-1][1],l[k][1],unit((d-l[k-1][0])/(l[k][0]-l[k-1][0])));return l.at(-1)[1];};

// Distances run back from the point of the nose. Axles, length, hubs, wheel openings; the corners of the cockpit's hole, its end; half its width.
const A=.718,Z=3.694,L=4.398,RF=.348,RR=.348,OF=.374,OR=.384,G0=1.660,G1=2.720,HOLE=.575;
// The roof runs on a wide bend: the middle of it lies far under the road [height, distance].
const PIN=[-7.000,3.150];
// Half the width at the crease of the flank and at the shoulder; the spine, the shoulder, the crease, the lower edge of the paint.
const W=flow([[0,.560],[.06,.600],[.20,.690],[.45,.795],[.72,.834],[1.05,.818],[1.40,.826],[2.30,.850],[3.00,.862],[3.45,.892],[3.75,.896],[4.05,.856],[4.25,.782],[L,.690]]);
const SX=flow([[0,.460],[.09,.500],[.36,.580],[.90,.625],[1.60,.645],[2.60,.660],[3.50,.668],[4.00,.655],[L,.622]]);
const SH=flow([[0,.598],[.09,.668],[.36,.768],[.72,.852],[1.05,.878],[1.40,.900],[1.69,.920],[2.10,.940],[2.64,.978],[3.10,.985],[3.51,.966],[3.73,.938],[4.00,.898],[4.19,.843],[L,.770]]);
const MID=flow([[0,.612],[.09,.690],[.36,.796],[.88,.924],[1.36,.972],[1.70,.976]]);
const BELT=flow([[0,.575],[.40,.600],[1.20,.585],[3.20,.600],[3.80,.630],[L,.600]]);
const BOT=along([[0,.400],[.06,.330],[.16,.225],[.28,.180],[.40,.170],[1.07,.130],[1.17,.130],[1.39,.307],[2.89,.367],[3.12,.172],[3.24,.172],[4.04,.262],[4.25,.320],[L,.420]]);
const arch=d=>{for(const [c,h,o] of [[A,RF,OF],[Z,RR,OR]]){const q=o**2-(d-c)**2;if(q>0)return h+Math.sqrt(q)*(c===A?.86:1);}return 0;};
const foot=d=>Math.min(Math.max(BOT(d),arch(d)),BELT(d)-.020);
// (from above the nose is an arrow)
const lie=(d,x)=>d+.180*(x/.60)*(1-smooth(d/.38));
// The front edge of the hole, an arrow too.
const lead=x=>1.380+.280*Math.min(1,Math.abs(x)/HOLE)**1.7;
// The hood: a fine ridge along its middle, a raised panel each side of it that narrows to the nose.
const lift=(d,x)=>{const e=SX(d)-.075,a=.095;return .013*(1-smooth((Math.abs(x)-.026)/.016))*smooth((d-.05)/.05)+.017*smooth((x-a)/.026)*(1-smooth((x-e)/.030))*smooth((d-.215-.10*x)/.035)*(1-smooth((d-1.275-.20*x)/.040));};
const roof=(d,x)=>mix(MID(Math.min(d,1.7)),SH(d),unit(x/SX(d))**2)*(d<1.7?1:0)+(d<1.7?lift(d,x):SH(d));
// The flank between the shoulder (0) and the crease (1): three gills that lean, a blister over each wheel.
const GILL=[2.660,3.130];
const sunk=(d,s)=>{const e=d+.16*(s-.4),k=(e-GILL[0])/(GILL[1]-GILL[0]),b=c=>Math.exp(-(((d-c)/.30)**2))*smooth((s-.36)/.30);return (k>0&&k<1?.024*Math.max(0,Math.sin(k*6*Math.PI))**.8*smooth((s-.12)/.10)*(1-smooth((s-.62)/.10)):0)-.026*b(A)-.030*b(Z);};
const wall=(d,s)=>{const x=mix(SX(d),W(d),s**.80)-sunk(d,s)*.80,y=mix(SH(d),BELT(d),s)-sunk(d,s)*.45;return [x,y,lie(d,x)];};
// The roof: its crest, its hind edge with a tongue each side of a notch, its section from the foot (0) to the middle (1) as [x, share of the height].
const RT=flow([[1.36,.978],[1.50,.994],[1.83,1.062],[2.10,1.098],[2.64,1.118],[3.19,1.108],[3.62,1.096],[3.87,1.106],[4.20,1.186]]),HEEL=flow([[0,3.770],[.10,3.800],[.21,4.160],[.33,4.200],[.42,4.140],[.572,3.860]]);
const RX=flow([[0,.572],[.30,.482],[.46,.405],[.62,.285],[.74,.205],[.84,.130],[1,.0005]]),RY=flow([[0,0],[.30,.62],[.46,.90],[.62,1],[.74,.985],[.84,.84],[1,.80]]);

export const SHAPES08R={
 whip2:{
  // (the skin of the shared body is dropped again in features08r: every panel of this one is its own)
  front:A,length:L,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.33,
  shoulder:[.030,.025],sill:.200,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.05,.2,0,1],[.05,.2,0,1]],
  body:[[0,.600,.590,.520],[1.25,.930,.880,.760],[2.40,.950,.920,.830],[L,.760,.740,.680]],
  nose:[[.26,.01],[.45,0],[.59,.004]],tail:[[.30,.01],[.50,0],[.75,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[1.640,.46],top:[1.800,.42,1.060],bow:0,bare:true},a:1.640,b:1.700,c:2.60,d:2.70,base:.460,roof:.400,door:2.10,quarter:2.50,frit:.5},
  seat:2.330,trimming:['#8a8d92','#3a3c40'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,.190),floor:()=>.190,
 },
};
export const WHEELS08R={
 // a bright mag with five round-cornered holes
 whip2:{count:5,holes:[.124,.040,1.25],width:.0520,lip:.022,twist:0,caliper:'#0c0c0e',dish:.012,polished:true,hub:true,taper:[1.15,1.0,1.05,1.45],cap:'#17181a'},
};

export function features08r(kit){
 const {C,GLASS,LIGHT,LENS,CHROME,METAL,steel,enamel,grid}=kit;
 const {shop,spin,turned}=clubTools(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.46,.05,.14),cast=C(.30,.80,.35),plated=C(.13,.92,.50);
 const deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026],pale=[.36,.37,.385],shade=[.12,.125,.13],dark=[.060,.062,.066],chrome=[steel,CHROME],alloy=[[.60,.61,.63],plated],ruby=[.74,.030,.022],clear=[.80,.83,.86],glassy=[.46,.010,.020],RED=GLASS.map((v,i)=>i===2?.9:v),edge=[[.42,.010,.018],gloss];
 return {
 whip2(ctx){
  const {g,G,hero,close,hi,paint,PAINT,dz,twin}=ctx,{rod,drum}=shop(ctx),face=facing(g,grid),P=[paint,PAINT];
  undress(g);
  const F=[0,0,-1],O=[1,0,0],N=[-1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0],z=p=>[p[0],p[1],dz(p[2])],pick=(a,b,c,d)=>hero?a:close?b:hi?c:d,K=(n,a,b)=>range(n,t=>mix(a,b,t));
  const form=(x,rows,c,m,{e=4,seg=16}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?Math.min(seg,20):hi?Math.min(seg,12):6,sub:1,c,m});
  const nose=hi?[0,.035,.060,.090,.150,.215,.240,.270,.310]:[0,.09],xs=d=>{const w=SX(d),e=w-.075;return hi?[0,.026,.034,.044,.095,.104,.113,.123,mix(.123,e,.5),e-.002,e+.010,e+.020,e+.032,w-.012,w]:[0,e*.5,e,w];};

  // ==== the skin: hood, the strips beside the glass, the flanks with their channels and ribs ====
  // ==== the skin: hood, the strips beside the glass, the flanks with their gills, the inner faces of the hind wings ====
  const D1=1.180;
  twin(()=>{
   {const ds=[...nose,...K(pick(12,7,3,2),.350,D1)],end=hi?[.12,.24,.34,.42,.52,.62,.74,.87,1]:[.5,1],X=xs(D1),rows=[...ds.map(d=>xs(d).map(x=>z([x,roof(d,x),lie(d,x)]))),...end.map(t=>X.map((x,i)=>{const d=mix(D1,lead(Math.min(x,HOLE)),t),q=i===X.length-1?SX(d):x;return z([q,roof(Math.min(d,1.699),q),d]);}))];face(rows,...P,[0,1,-.1]);}
   face(K(pick(3,2,1,1),0,1).map(t=>K(pick(30,18,8,4),G0,L).map(d=>{const x=mix(HOLE,SX(d),t);return z([x,SH(d)-.010*(1-t)*smooth((d-3.6)/.5),d]);})),...P,U);
   face([0,.35,1].map(t=>K(pick(30,18,8,4),G0,L-.004).map(d=>z([HOLE-.004*t,mix(SH(d)-.010*smooth((d-3.6)/.5),d>3.0?.46:SH(d)-.10,t),d]))),...P,N);
   {const mark=close?K(hero?40:26,GILL[0]-.06,GILL[1]+.06):hi?K(12,GILL[0]-.04,GILL[1]+.04):[],ds=[...new Set([...(hi?[0,.030,.060,.10]:[0,.06]),...K(pick(38,22,8,5),.16,L),...mark].map(d=>+d.toFixed(4)))].sort((a,b)=>a-b);
    const ss=hi?[0,.06,.12,.18,.25,.33,.42,.52,.60,.68,.76,.84,.92,1]:[0,.3,.6,1];
    face((close?ss:hi?ss.filter((_,i)=>i%2===0||i===13):ss).map(s=>ds.map(d=>z(wall(d,s)))),...P,[.8,.6,0]);}
   // under the crease, drawn in to its foot, a lip on the openings
   {const side=(a,b,n,more=[])=>{const ds=[...K(n,a,b),...more].sort((p,q)=>p-q),X=(d,t)=>W(d)+.012*(Math.exp(-(((d-A)/.32)**2))+Math.exp(-(((d-Z)/.32)**2)))*(1-t)-.034*t*t;face(K(pick(5,3,2,1),0,1).map(t=>ds.map(d=>z([t?X(d,t):wall(d,1)[0],mix(BELT(d)-(t?0:sunk(d,1)*.45),foot(d),t),lie(d,W(d))]))),...P,[1,-.1,0]);if(hi)face([[0,0],[.045,.004]].map(([x,y])=>ds.map(d=>z([X(d,1)-x,foot(d)+y,lie(d,W(d))]))),...P,D);};
    side(0,A-OF,pick(12,7,4,3));side(A-OF,A+OF,pick(26,16,9,5));side(A+OF,Z-OR,pick(12,7,4,3),[1.170,1.390,2.890,3.120]);side(Z-OR,Z+OR*.985,pick(28,16,9,5));side(Z+OR*.985,L,pick(6,3,2,1));}
   // the nose: a thin edge over a long dark mouth with a bright lower lip
   face(K(pick(4,3,2,1),0,1).map(t=>K(pick(12,7,3,2),0,1).map(u=>{const x=u*mix(SX(0),W(0),smooth(t/.4)),y=mix(roof(0,Math.min(x,SX(0))),.545,t);return z([x,y,lie(0,x)-.014*Math.sin(t*Math.PI)]);})),...P,F);
   face([[.547,.004],[.500,.022],[.430,.050]].map(([y,q])=>K(pick(8,5,3,2),0,1).map(u=>z([u*.470,y,lie(0,u*.470)+q]))),deep,satin,F);
   if(hi){for(const [y,q,r] of [[.432,.030,.011],[.546,-.002,.006]])rod(K(8,0,1).map(u=>[u*.475,y,lie(0,u*.475)+q]),r,...chrome,pick(8,6,4,4));for(const y of [.470,.508])rod(K(6,0,1).map(u=>[u*.460,y,lie(0,u*.460)+.030]),.0045,...alloy,5);
    for(const x of [.330,.415])drum([x,.490,lie(0,x)+.020],'z',[[.030,.03],[.030,-.004],[.018,-.014],[.0005,-.016]],clear,LENS,pick(16,10,6,5));}
   // the cheeks beside the mouth
   face([0,1].map(t=>K(pick(5,3,2,1),0,1).map(u=>z([mix(.470,mix(W(0),W(.12)-.02,t),u),mix(.547,.400,t),lie(0,mix(.470,W(0),u))+t*(.012+.050*(1-u))]))),...P,F);
   // the chin drawn back under it to the floor
   face([0,.4,1].map(t=>K(pick(8,5,3,2),0,1).map(u=>{const x=u*(W(0)-.010-.02*t);return z([x,mix(.402,.200,t),lie(0,x)+.050*(1-u)+.060*t*(1-t)-.020*t]);})),coal,satin,F);
   // the ends of the hind wings: an upright edge with a round red lamp low in it
   face(K(pick(6,4,2,1),0,1).map(t=>K(pick(4,3,2,1),0,1).map(u=>z([mix(HOLE,mix(SX(L),W(L),smooth(t/.35))-.030*unit((t-.4)/.6),u),mix(SH(L)-.010,.420,t),L-.040*smooth((t-.5)/.5)]))),...P,B);
   drum([.632,.560,L-.004],'z',hi?[[.040,-.02],[.040,.008],[.034,.012]]:[[.036,-.02],[.034,.010]],...chrome,pick(18,12,7,5));drum([.632,.560,L-.004],'z',[[.034,.010],[.020,.018],[.0005,.020]],ruby,LIGHT,pick(18,12,7,5));
   // wells
   for(const [c,h,o] of [[A,RF,OF],[Z,RR,OR]]){const f=c===A?.86:1,as=K(pick(16,9,6,3),-1.45,1.45),x=c===A?.520:HOLE+.004;face([x,.92].map(q=>as.map(a=>{const d=c+(o+.004)*Math.sin(a);return z([Math.min(q,W(d)-.030),h+(o+.004)*Math.cos(a)*f,d]);})),ink,satin,D);face([0,1].map(k=>as.map(a=>z([x,k?h+(o+.004)*Math.cos(a)*f:.24,c+(o+.004)*Math.sin(a)]))),ink,satin,O);}

   // ==== a plated sill between the wheels that widens into an outlet ====
   form(.745,[[1.230,.10,.180,.250],[1.340,.15,.172,.330],[2.480,.15,.180,.372],[2.500,.17,.172,.376],[2.860,.17,.176,.380],[2.950,.12,.184,.270]],...chrome,{e:7,seg:18});
   if(hi){form(.812,[[2.560,.060,.216,.336],[2.580,.070,.208,.344],[2.800,.070,.208,.344],[2.840,.060,.216,.320]],ink,satin,{e:6,seg:12});rod([[.826,.352,1.420],[.826,.364,2.440]],.007,...chrome,6);}
  });
  rod([[-.76,RF,A],[.76,RF,A]],.030,coal,gloss,pick(12,8,5,4));rod([[-.72,RR,Z],[.72,RR,Z]],.034,coal,gloss,pick(12,8,5,4));
  face([.22,2.4,4.10].map(d=>[-1,0,1].map(s=>z([s*.66,.190,d]))),ink,satin,D);

  // ==== the deck behind the seats: a plated casting, the turbine flat in its ring, ribs, two finned stacks at the end ====
  {const y=.760,c=3.440,R=.318,top=.730;
   face([G1,3.2,3.7,4.290].map(d=>[-1,0,1].map(s=>z([s*(HOLE-.005),top-.10*smooth((d-3.9)/.35),d]))),...alloy,U);
   face([0,1].map(t=>[-1,0,1].map(s=>z([s*(HOLE-.005),t?top:.27,G1]))),shade,hide,F);
   drum([0,y,c],'y',hi?[[R+.054,-.045],[R+.054,.014],[R+.042,.030],[R+.012,.034],[R+.004,.022],[R,-.010],[R,-.050]]:[[R+.05,-.045],[R+.04,.030],[R,-.03]],...chrome,pick(48,30,16,8));
   drum([0,y,c],'y',[[R,-.036],[.0005,-.036]],ink,satin,pick(40,24,14,8));
   drum([0,y,c],'y',hi?[[.092,-.034],[.092,.040],[.078,.058],[.046,.068],[.0005,.070]]:[[.09,-.04],[.08,.06],[.0005,.07]],coal,gloss,pick(28,18,10,6));
   {const n=hi?12:6;for(let j=0;j<n;j++){const a=j*2*Math.PI/n,at=(r,q,h)=>z([r*Math.cos(a+q),y+h,c+r*Math.sin(a+q)]),rs=hi?[.086,.19,R-.010]:[.09,R-.01];
     for(const [v,f] of [[0,U],[-.012,D]])face([0,1].map(k=>rs.map(r=>at(r,(k?.18:-.02)*mix(1.2,.86,(r-.1)/.22),(k?.062:-.016)*mix(.75,1,(r-.1)/.22)+v))),dark,cast,f);
     if(hi)face([0,-.012].map(v=>rs.map(r=>at(r,.18*mix(1.2,.86,(r-.1)/.22),.062*mix(.75,1,(r-.1)/.22)+v))),dark,cast,U);}}
   if(close)for(let j=0;j<6;j++){const a=j*Math.PI/3;drum([.044*Math.cos(a),y+.066,c+.044*Math.sin(a)],'y',[[.009,-.004],[.009,.006],[.0005,.008]],...chrome,6);}
   // the throat that leads out of the ring to the tail, flanked by leaning ribs
   for(const j of hi?[-3,-2,-1,0,1,2,3]:[-1,1])rod([[j*.030,top+.028,c+R+.04],[j*.050,top+.020,4.02],[j*.062,.690,4.280]],.013,...chrome,pick(8,6,4,4));
   twin(()=>{
    if(hi){for(const [p,q] of [[[.545,3.060],[.330,3.150]],[[.545,3.220],[.400,3.260]],[[.545,3.700],[.395,3.640]],[[.545,3.860],[.320,3.760]]])rod([[p[0],top+.024,p[1]],[q[0],top+.030,q[1]]],.018,...chrome,pick(9,7,5,4));
     for(const d of [2.790,2.900])form(.300,[[d-.040,.42,top-.01,top+.030],[d-.026,.46,top-.01,top+.052],[d+.026,.46,top-.01,top+.052],[d+.040,.42,top-.01,top+.030]],...chrome,{e:5,seg:16});
     for(const d of [2.960,3.900])drum([.500,top,d],'y',[[.034,-.01],[.034,.030],[.022,.040],[.0005,.042]],...chrome,pick(16,10,6,5));}
    // a stack with cooling fins, its dark mouth to the rear
    form(.345,[[3.930,.22,.660,.800],[3.960,.27,.640,.860],[4.300,.27,.600,.884],[4.318,.24,.610,.874]],...chrome,{e:8,seg:18});
    if(hi)for(let j=0;j<(close?6:3);j++){const d=3.990+j*(close?.056:.13);form(.345,[[d-.010,.300,.620,.896+.004*j],[d+.010,.300,.620,.896+.004*j]],...chrome,{e:8,seg:14});}
    if(hi)form(.345,[[4.312,.180,.670,.830],[4.322,.180,.670,.830]],ink,satin,{e:6,seg:14});
    // rods down the back of the casting
    if(hi)for(const x of [.180,.500])rod([[x,.700,4.300],[x,.560,4.318],[x,.400,4.270]],.022,...chrome,pick(9,7,5,4));
   });
   form(0,[[4.170,1.08,.500,.620],[4.190,1.12,.490,.630],[4.300,1.12,.490,.630],[4.316,1.08,.500,.620]],...chrome,{e:10,seg:22});
   form(0,[[4.000,.96,.250,.500],[4.040,1.04,.235,.500],[4.220,1.04,.260,.500],[4.260,.96,.300,.490]],...alloy,{e:6,seg:22});
   drum([0,.330,4.230],'z',hi?[[.120,-.10],[.124,.040],[.112,.056],[.094,.050],[.090,.010],[.0005,.010]]:[[.12,-.1],[.11,.05],[.0005,.04]],...chrome,pick(30,18,10,6));
   if(hero)tag(ctx,.566,dz(4.322),1,'WHIRL 2',[.012,.012,.013],[.86,.86,.84],.260,.070);}

  // ==== inside: a plated tub, two reclined shells either side of a tunnel, a flat dash, the wheel ====
  face([1.60,2.1,G1].map(d=>[-1,0,1].map(s=>z([s*(HOLE-.006),.270,d]))),shade,hide,U);
  twin(()=>face([0,1].map(t=>K(pick(8,5,3,2),1.62,G1).map(d=>z([HOLE-.006,t?.27:SH(Math.max(d,G0))-.090,d]))),pale,hide,N));
  twin(()=>face([0,1].map(t=>K(pick(8,5,3,2),0,1).map(u=>{const x=u*HOLE;return z([x,t?.27:roof(Math.min(lead(x),1.69),x)-.008,lead(x)-.006]);})),ink,satin,B));
  form(0,[[1.560,.90,.660,.800],[1.590,.98,.640,.826],[1.740,.98,.640,.812],[1.780,.92,.660,.780]],pale,hide,{e:7,seg:22});
  form(0,[[1.770,.14,.27,.600],[1.810,.17,.27,.626],[2.640,.17,.27,.650],[2.680,.14,.27,.630]],pale,hide,{e:6,seg:16});
  if(hi){for(const x of [-.022,.030])rod([[x,.630,2.06],[x-.006,.700,2.03]],.007,...chrome,6);drum([-.330,.784,1.772],'z',[[.042,-.03],[.042,.018],[.034,.022],[.030,.012],[.0005,.012]],...chrome,pick(20,12,7,5));drum([-.215,.784,1.772],'z',[[.030,-.03],[.030,.018],[.024,.022],[.020,.012],[.0005,.012]],...chrome,pick(18,12,7,5));}
  twin(()=>{
   form(.310,[[1.990,.30,.27,.396],[2.020,.37,.27,.430],[2.290,.37,.27,.382],[2.360,.34,.27,.37]],pale,hide,{e:6,seg:18});
   const lean=y=>2.340+.34*(y-.35)/.48;for(const [q,f] of [[-.046,true],[.046,false]])face(K(pick(14,9,5,3),0,1).map(t=>K(pick(10,7,4,2),-1,1).map(k=>{const y=mix(.350,.830,t),e=(1-Math.abs(k)**7)*(1-Math.abs(2*t-1)**9),w=mix(.186,.120,smooth((y-.70)/.07));return z([.310+k*w,y,lean(y)+q*(.25+.75*e)+(f?.020*(1-k*k):0)]);})),pale,hide,f?F:B);
   if(close)for(const y of [.44,.52,.60,.68])rod([[.170,y,lean(y)-.040],[.310,y-.010,lean(y)-.025],[.450,y,lean(y)-.040]],.006,shade,hide,5);
  });
  {const o=[-.310,.735,1.950],ax=[0,.36,.933],to=turned(z(o),ax),v=g.n,r0=.128;
   spin(g,(r,_,a)=>to(r0+.011*Math.cos(r*2*Math.PI),.011*Math.sin(r*2*Math.PI),a),range(pick(6,5,4,4),t=>[t,0]),pick(28,18,10,7),ink,gloss);
   if(hi)for(let j=0;j<3;j++){const a=j*2*Math.PI/3+Math.PI/2;g.tube([to(.012,-.010,a),to(r0,0,a)],.009,.007,{sides:5,c:steel,m:METAL,up:[0,1,0]});}
   for(let i=v;i<g.n;i++){const j=i*17;g.v[j+13]=o[0];g.v[j+14]=o[1];g.v[j+15]=dz(o[2]);g.v[j+16]=3;}
   rod([[o[0],.730,1.940],[o[0],.690,1.770]],.016,...chrome,pick(8,6,4,4));}

  const mark=g.n;
  // ==== the red glass roof: an arrow in front, two crests with a valley between them, a tongue turned up behind each ====
  {const at=(u,s,l=0)=>{const x=RX(s),d=mix(lead(x)-.004,HEEL(x),u),y0=mix(roof(Math.min(lead(x),1.699),x),SH(Math.max(d,G0)),smooth(u/.12))+.002,q=smooth((d-3.62)/.55),h=Math.max(.004,RT(d)-y0),k=RY(s),y=y0+h*mix(k,mix(k,1,.55),q)*smooth((u+.03)/.10+.12*k);return [Math.max(.0004,x-l*.7*(1-k)),y-l,d];};
   const us=hi?[0,.015,.04,.07,.11,...K(pick(20,12,6,3),.16,1)]:[0,.08,.3,.65,1],ss=K(pick(26,16,7,4),0,1);
   twin(()=>{face(ss.map(s=>us.map(u=>z(at(u,s)))),glassy,RED,[.4,1,-.2]);if(close)face(ss.map(s=>us.map(u=>z(at(u,s,.012)))),glassy,RED,[-.4,-1,.2]);
    // its thick edges: along the foot, round the tongues and the notch, over the arrow
    const e=.0085,m=pick(7,5,4,4);rod(us.map(u=>at(u,0)),e,...edge,m);rod(ss.map(s=>at(1,s)),e,...edge,m);if(hi)rod(ss.map(s=>at(0,s)),e*.8,...edge,m);
    if(hi)rod(us.map(u=>{const p=at(u,.62);return [p[0],p[1]+.003,p[2]];}),.0062,...edge,5);});
   twin(()=>{if(hi)rod([[.548,SH(1.75)-.030,1.75],[.548,SH(2.70)-.030,2.70],[.548,SH(3.60)-.030,3.60]],.011,...chrome,pick(8,6,4,4));});}
  ctx.frame=[mark,g.n];
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.040,.0010],[R-.042,.0060],[R-.056,.0060],[R-.058,.0010]],[.72,.016,.020],enamel);}
 },
 };
}

export function openers08r(){
 return {
 // The roof slides back over the tail along its bend.
 whip2({g,G,frame:[a,b]}){for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=PIN[0];g.v[o+15]=G.z0+PIN[1];g.v[o+16]=7.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES08R,wheels:WHEELS08R,features:features08r,openers:openers08r};
