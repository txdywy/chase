// Original 1970 US Whip Creamer 6457, not the 2008 convention casting.
// Uses the proven internal wedge construction with original cap wheels, dark
// molded cockpit, black end panels, clear sliding roof and spinning orange
// turbine. All original finish and parts matched against original US photos.
import {clubTools} from './roadclub.js?v=5';
import {range,undress,facing} from './road21forms.js?v=1';
import {glazed} from './roadconv-kit.js?v=2';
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


// Distances run back from the point of the nose. Axles, length, hubs, wheel openings; the ends of the cockpit's hole and of the engine's deck.
const A=1.049,Z=3.605,L=4.290,RF=.300,RR=.352,OF=.330,OR=.378,G0=1.440,G1=2.760,G2=3.760,HOLE=.480;
// The roof runs on a wide bend: the middle of it lies far under the road [height, distance].
const PIN=[-7.000,3.150];
// Half the width at the crease of the flank and at the shoulder; the spine, the shoulder, the crease, the lower edge of the paint.
const W=flow([[0,.520],[.06,.560],[.50,.670],[1.00,.760],[1.60,.830],[2.40,.866],[3.10,.866],[3.70,.830],[L,.740]]);
const SX=flow([[0,.430],[.06,.445],[.50,.500],[1.00,.555],[1.44,.590],[2.70,.622],[3.30,.622],[3.90,.585],[L,.545]]);
const SH=flow([[0,.690],[.07,.735],[.20,.770],[.80,.900],[1.44,.996],[2.00,1.040],[2.70,1.072],[3.20,1.072],[3.65,1.036],[4.00,.950],[L,.846]]);
const MID=flow([[0,.710],[.07,.760],[.20,.797],[.80,.935],[1.44,1.034],[1.60,1.040],[2.70,1.078],[3.65,1.040],[4.00,.955],[L,.850]]);
const BELT=flow([[0,.630],[.50,.612],[1.00,.606],[2.50,.625],[3.05,.680],[3.45,.775],[3.80,.785],[L,.725]]);
const BOT=flow([[0,.560],[.06,.440],[.50,.405],[.80,.385],[1.45,.366],[3.10,.366],[3.98,.415],[4.20,.440],[L,.470]]);
const arch=d=>{for(const [c,h,o] of [[A,RF,OF],[Z,RR,OR]]){const q=o**2-(d-c)**2;if(q>0)return h+Math.sqrt(q)*(c===A?.86:.97);}return 0;};
const foot=d=>Math.min(Math.max(BOT(d),arch(d)),BELT(d)-.030);
// (from above the nose is a blunt arrow, and so, less, is the tail)
const lie=(d,x)=>d+.115*(x/.52)*(1-smooth(d/.55));
// The hood: a raised panel with a border, two lines along its middle.
const lift=(d,x)=>{const e=SX(d)-.060;return .016*(1-smooth((x-e)/.022))*smooth((d-.050)/.030)-.007*(1-smooth(Math.abs(Math.abs(x)-.062)/.012))*smooth((d-.09)/.03);};
const roof=(d,x)=>mix(MID(d),SH(d),(x/SX(d))**2)+(d<G0+.01?lift(d,x):0);
// The flank between the shoulder (0) and the crease (1): the channel that opens toward the cockpit, the ribs.
const CH=[.300,2.640],RIB=[2.765,3.165];
const sunk=(d,s)=>{const t=unit((d-CH[0])/(CH[1]-CH[0])),a=mix(.30,.10,t),b=mix(.36,.56,t);return .052*smooth(t/.8)*(1-smooth((d-CH[1])/.030))*smooth((s-a)/.07)*(1-smooth((s-b)/.07))-(d>RIB[0]&&d<RIB[1]?.020*Math.abs(Math.sin((d-RIB[0])/(RIB[1]-RIB[0])*6*Math.PI))**.7*smooth((s-.02)/.10)*(1-smooth((s-.62)/.14)):0);};
const wall=(d,s)=>{const x=mix(SX(d),W(d),s**.82)-sunk(d,s)*.80,y=mix(SH(d),BELT(d),s)-sunk(d,s)*.45;return [x,y,lie(d,x)];};
// The roof: half its width along its foot, its foot, its crown.
const RW=flow([[1.420,.420],[1.450,.462],[1.52,.480],[2.70,.492],[3.66,.476]]),RT=flow([[1.420,1.030],[1.470,1.110],[1.610,1.262],[1.80,1.316],[2.20,1.380],[2.74,1.424],[3.20,1.420],[3.66,1.376]]),R0=1.420,R1=3.660;

export const SHAPES08M={
 'vintage-6457-us-purple':{
  // (the skin of the shared body is dropped again in features08m: every panel of this one is its own)
  front:A,length:L,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.24,
  shoulder:[.030,.025],sill:.230,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.05,.2,0,1],[.05,.2,0,1]],
  body:[[0,.700,.690,.500],[1.25,.950,.900,.760],[2.40,1.000,.960,.830],[L,.800,.760,.700]],
  nose:[[.30,.01],[.50,0],[.70,.004]],tail:[[.30,.01],[.50,0],[.80,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[1.440,.46],top:[1.620,.42,1.260],bow:0,bare:true},a:1.440,b:1.500,c:2.60,d:2.75,base:.460,roof:.400,door:2.10,quarter:2.50,frit:.5},
  seat:2.260,trimming:['#262727','#1c1d1d'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,.220),floor:()=>.220,
 },
};
export const WHEELS08M={
 // five plated wedges
 'vintage-6457-us-purple':{count:5,width:.039,lip:.026,twist:0,caliper:'#292929',dish:.026,bright:true,polished:true,hub:true,taper:[.62,.95,1.45,2.05],cap:'#d6d8d0',tone:'#c5c7bf'},
};

export function features08m(kit){
 const {C,GLASS,LIGHT,LENS,CHROME,METAL,glass,steel,enamel,tint,grid}=kit;
 const {shop,spin,turned}=clubTools(kit),{hoop}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.45,.86,.45),cast=C(.30,.86,.40),plated=C(.13,.92,.50);
 const deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026],pale=[.019,.020,.020],shade=[.011,.012,.012],gold=[[.58,.59,.56],plated],chrome=[steel,CHROME],alloy=[[.60,.61,.57],METAL],ruby=[.74,.030,.022],flame=[.86,.24,.02],clear=[.80,.83,.86];
 return {
 'vintage-6457-us-purple'(ctx){
  const {g,G,hero,close,hi,paint,PAINT,dz,twin}=ctx,{rod,drum}=shop(ctx),face=facing(g,grid),P=[paint,PAINT],shut=tint(paint,.14);
  undress(g);
  const F=[0,0,-1],O=[1,0,0],N=[-1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0],z=p=>[p[0],p[1],dz(p[2])],pick=(a,b,c,d)=>hero?a:close?b:hi?c:d,K=(n,a,b)=>range(n,t=>mix(a,b,t));
  const form=(x,rows,c,m,{e=4,seg=16}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?Math.min(seg,20):hi?Math.min(seg,12):6,sub:1,c,m});
  const nose=hi?[0,.030,.050,.062,.080,.110]:[0,.07],xs=d=>{const w=SX(d),e=w-.060;return hi?[0,.044,.056,.062,.068,.080,e*.45,e*.75,e-.002,e+.007,e+.015,e+.024,w-.012,w]:[0,e*.5,e,w];};

  // ==== the skin: hood, the strips beside the glass, the flanks with their channels and ribs ====
  twin(()=>{
   {const ds=[...nose,...K(pick(14,8,4,2),.200,G0)],rows=ds.map(d=>xs(d).map(x=>z([x,roof(d,x),lie(d,x)])));face(rows,...P,[0,1,-.1]);}
   face(K(pick(3,2,1,1),0,1).map(t=>K(pick(26,16,7,4),G0,G2).map(d=>{const x=mix(HOLE,SX(d),t);return z([x,roof(d,x),d]);})),...P,U);
   face([0,1].map(t=>K(pick(26,16,7,4),G0,G2).map(d=>z([HOLE-.004*t,roof(d,HOLE)-t*.090,d]))),...P,N);
   // the flank
   {const mark=[CH[1]-.02,CH[1]+.005,CH[1]+.030,...(close?K(hero?48:30,RIB[0],RIB[1]):hi?K(12,RIB[0],RIB[1]):[])],ds=[...new Set([...(hi?[0,.030,.060,.10]:[0,.06]),...K(pick(34,20,8,5),.16,L),...mark].map(d=>+d.toFixed(4)))].sort((a,b)=>a-b);
    const ss=hi?[0,.04,.10,.15,.22,.30,.38,.46,.54,.62,.70,.80,.90,1]:[0,.3,.6,1];
    face((close?ss:hi?ss.filter((_,i)=>i%2===0||i===13):ss).map(s=>ds.map(d=>z(wall(d,s)))),...P,[.8,.6,0]);}
   // under the crease, drawn in to its foot, a lip on the openings
   {const side=(a,b,n)=>{const ds=K(n,a,b),X=(d,t)=>W(d)-.050*t*t;face(K(pick(5,3,2,1),0,1).map(t=>ds.map(d=>z([X(d,t),mix(BELT(d),foot(d),t),lie(d,W(d))]))),...P,[1,-.1,0]);if(hi)face([[0,0],[.045,.004]].map(([x,y])=>ds.map(d=>z([X(d,1)-x,foot(d)+y,lie(d,W(d))]))),...P,D);};
    side(0,A-OF,pick(10,6,3,2));side(A-OF,A+OF,pick(26,16,9,5));side(A+OF,Z-OR,pick(10,6,3,2));side(Z-OR,Z+OR*.985,pick(28,16,9,5));side(Z+OR*.985,L,pick(5,3,2,1));}
   // the bluff nose: a thin face, a slot in it, amber lamps in the slot
   face(K(pick(4,3,2,1),0,1).map(t=>K(pick(10,6,3,2),0,1).map(u=>{const x=u*mix(SX(0),W(0),smooth(t/.4)),y=mix(roof(0,Math.min(x,SX(0))),.560,t);return z([x,y,lie(0,x)-.022*Math.sin(t*Math.PI)]);})),...P,F);
   face([.650,.608].map(y=>K(pick(12,8,5,3),0,1).map(u=>z([u*.46,y,lie(0,u*.46)-.028]))),deep,satin,F);
   // the tail: legs at the corners, bare metal between them
   face(K(pick(6,4,2,1),0,1).map(t=>K(pick(5,3,2,1),0,1).map(u=>z([mix(.470-.02*t,mix(SX(L),W(L),smooth(t/.35))-.040*unit((t-.35)/.65),u),mix(SH(L),.470,t),L-.030*smooth((t-.4)/.6)]))),...P,B);
   face([0,1].map(t=>K(3,0,1).map(u=>z([.470,mix(SH(L),.470,u),mix(L-.028,L-.12,t)]))),...P,N);
   // wells
   for(const [c,h,o] of [[A,RF,OF],[Z,RR,OR]]){const as=K(pick(16,9,6,3),-1.45,1.45),x=c===A?.480:.520;face([x,.90].map(q=>as.map(a=>{const d=c+(o+.004)*Math.sin(a);return z([Math.min(q,W(d)-.045),h+(o+.004)*Math.cos(a)*(c===A?.86:.97),d]);})),ink,satin,D);face([0,1].map(k=>as.map(a=>z([x,k?h+(o+.004)*Math.cos(a)*(c===A?.86:.97):.26,c+(o+.004)*Math.sin(a)]))),ink,satin,O);}
   // (seams: the edge of the hood's panel; behind the glass)
   if(hi)rod(K(pick(18,10,5,3),.075,G0-.01).map(d=>{const x=SX(d)-.034;return [x,roof(d,x)-.002,lie(d,x)];}),.0042,shut,satin,4);

   // ==== bare metal below: a chin, blocks and braces along each side, a tray behind ====
   {const ds=[.055,.30,.700];face([[0,0],[.020,1]].map(([x,t])=>ds.map((d,i)=>z([W(d)-.056-x,mix(BOT(d)+.012,[.400,.270,.235][i],t),lie(d,W(d))]))),...alloy,O);face([0,1].map(k=>ds.map((d,i)=>z([k*(W(d)-.076),[.400,.270,.235][i],lie(d,k*W(d))]))),...alloy,D);face([0,1].map(k=>[.555,.400].map(y=>z([k*(W(.055)-.066),y,lie(.055,k*W(.055))]))),...alloy,F);face([0,1].map(k=>[.40,.235].map(y=>z([k*(W(.7)-.076),y,.72]))),ink,satin,B);}
   for(const [a,b,lo,x] of [[1.460,1.790,.150,.832],[1.790,2.770,.196,.812],[2.770,3.165,.128,.838]])form(x-.12,[[a,.22,lo,.378],[a+.012,.24,lo-.008,.380],[b-.012,.24,lo-.008,.380],[b,.22,lo,.378]],...alloy,{e:9,seg:18});
   if(hi)for(let j=0;j<4;j++)form(.735,[[1.850+j*.310,.170,.170,.350],[1.862+j*.310,.180,.166,.354],[1.888+j*.310,.180,.166,.354],[1.900+j*.310,.170,.170,.350]],...alloy,{e:7,seg:12});
   // Original casting has shallow zinc recesses, not black painted holes.
   if(close)for(let j=0;j<3;j++){const d=2.028+j*.310;g.box(.813,.280,dz(d),.014,.100,.200,[.38,.39,.36],METAL);for(const y of[.229,.331])g.box(.822,y,dz(d),.016,.015,.220,...alloy);}
   form(.310,[[4.040,.30,.300,.460],[4.060,.33,.290,.470],[4.230,.33,.300,.470],[4.250,.30,.31,.46]],...alloy,{e:8,seg:16});
   if(hi)form(.290,[[4.225,.22,.560,.780],[4.240,.24,.552,.788],[4.262,.24,.552,.788],[4.270,.22,.560,.780]],coal,satin,{e:7,seg:14});
   // Original flat black rear cavities, with the exposed square zinc center.
   face([.54,.795].map(y=>K(pick(14,10,6,3),.12,.445).map(x=>z([x,y,L-.018]))),deep,satin,B);
   face([.43,.795].map(y=>K(pick(11,7,4,3),0,.125).map(x=>z([x,y,L-.009]))),...alloy,B);
   // ==== the tail's top: a tray with five stepped teeth across it ====
   {const y=d=>roof(Math.min(d,L),0)-.034;face(K(pick(6,4,2,1),0,1).map(t=>[0,.25,HOLE].map(x=>{const d=mix(G2,L,t);return z([x,y(d)-.030,d]);})),...P,U);face([0,1].map(t=>[0,.25,.470].map(x=>z([x,mix(y(L)-.030,.500,t),L-.026]))),...alloy,B);
    for(const x of [0,.190,.380])for(const [a,b,h] of [[G2+.060,4.080,.030],[4.090,L+.012,.022]]){const w=.124;form(x,[[a,w*.9,y(a)-.040,y(a)+h*.4],[a+.020,w,y(a)-.040,y(a+.02)+h],[b-.012,w,y(b)-.046,y(b)+h*.6],[b,w*.9,y(b)-.040,y(b)+h*.2]],...P,{e:7,seg:14});}}
  });
  rod([[-.76,RF,A],[.76,RF,A]],.030,coal,gloss,pick(12,8,5,4));rod([[-.72,RR,Z],[.72,RR,Z]],.034,coal,gloss,pick(12,8,5,4));
  face([.72,2.4,4.05].map(d=>[-1,0,1].map(s=>z([s*.70,.200,d]))),ink,satin,D);
  if(close){for(let j=0;j<9;j++)g.box(0,.196,dz(3.03+j*.045),.44*Math.sqrt(1-((j-4)/5)**2)+.06,.012,.022,...alloy);}

  // ==== the deck behind the seats: a cast plate, the turbine in its ring, ducts forward and back ====
  {const y=1.000,c=3.280,R=.330;
   face([G1,3.2,G2].map(d=>[-1,0,1].map(s=>z([s*(HOLE-.003),.945,d]))),...gold,U);
   face([0,1].map(t=>[-1,0,1].map(s=>z([s*(HOLE-.003),t?.946:.32,G1]))),shade,hide,F);
   drum([0,y,c],'y',hi?[[R+.052,-.055],[R+.052,.010],[R+.040,.026],[R+.012,.030],[R+.004,.020],[R,-.010],[R,-.050]]:[[R+.05,-.05],[R+.04,.026],[R,-.03]],...gold,pick(48,30,16,8));
   drum([0,y,c],'y',[[R,-.040],[.0005,-.040]],ink,satin,pick(40,24,14,8));
   const turbine=g.n;
   drum([0,y,c],'y',hi?[[.104,-.038],[.104,.050],[.090,.074],[.056,.088],[.0005,.090]]:[[.10,-.04],[.09,.08],[.0005,.09]],flame,gloss,pick(28,18,10,6));
   // twelve blades, each leaning over
   {const n=close?12:hi?12:6;for(let j=0;j<n;j++){const a=j*2*Math.PI/n,at=(r,q,h)=>z([r*Math.cos(a+q),y+h,c+r*Math.sin(a+q)]),rs=hi?[.098,.20,R-.010]:[.10,R-.01];
     for(const [o,f] of [[0,U],[-.012,D]])face([0,1].map(k=>rs.map(r=>at(r,(k?.17:-.02)*mix(1.2,.86,(r-.1)/.22),(k?.076:-.016)*mix(.75,1,(r-.1)/.22)+o))),flame,gloss,f);
     if(hi)face([0,-.012].map(o=>rs.map(r=>at(r,.17*mix(1.2,.86,(r-.1)/.22),.076*mix(.75,1,(r-.1)/.22)+o))),flame,gloss,U);}}
   if(close)for(let j=0;j<6;j++){const a=j*Math.PI/3;drum([.052*Math.cos(a),y+.086,c+.052*Math.sin(a)],'y',[[.010,-.004],[.010,.006],[.0005,.008]],...chrome,6);}
   if(hero)for(let j=turbine;j<g.n;j++){const k=j*17;g.v[k+13]=0;g.v[k+14]=y;g.v[k+15]=dz(c);g.v[k+16]=43.5;}
   twin(()=>{
    // corner braces, ducts, tanks
    if(hi)for(const [x,d] of [[.430,2.870],[.430,3.690]]){drum([x,.962,d],'y',[[.030,-.02],[.030,.014],[.018,.022],[.0005,.024]],...chrome,pick(16,10,6,5));rod([[x,.960,d],[.270,1.000,mix(d,c,.42)]],.018,...gold,pick(9,7,5,4));}
    form(.215,[[2.790,.20,.930,1.010],[2.806,.23,.930,1.030],[2.900,.23,.930,1.034],[2.930,.18,.930,1.02]],...gold,{e:5,seg:18});
    if(hi)for(const x of [.150,.215,.280])rod([[x,1.024,2.800],[x,1.042,2.850],[x,1.026,2.920]],.010,...chrome,pick(7,5,4,4));
    form(.300,[[3.640,.16,.930,.990],[3.655,.19,.930,1.000],[3.740,.19,.92,.990],[3.752,.16,.92,.975]],...gold,{e:5,seg:16});
   });
   if(hi)rod([[0,.985,2.780],[0,1.030,2.850],[0,1.025,2.930]],.034,...chrome,pick(14,9,6,5));
   if(hi)rod([[0,1.000,3.640],[0,.990,3.760]],.042,...gold,pick(14,9,6,5));}

  // ==== inside: a tub, two reclined shells either side of a tall tunnel, a flat dash, the wheel ====
  face([G0-.02,2.1,G1].map(d=>[-1,0,1].map(s=>z([s*(HOLE-.004),.330,d]))),shade,hide,U);
  twin(()=>face([0,1].map(t=>K(pick(8,5,3,2),G0-.01,G1).map(d=>z([HOLE-.005,t?.33:roof(d,HOLE)-.088,d]))),pale,hide,N));
  face([0,1].map(t=>[-1,0,1].map(s=>z([s*(HOLE-.004),t?.33:roof(G0-.01,0)-.012,G0-.012]))),ink,satin,B);
  form(0,[[1.430,.80,.780,.950],[1.460,.84,.760,.980],[1.610,.84,.760,.965],[1.650,.80,.780,.930]],pale,hide,{e:7,seg:22});
  form(0,[[1.640,.13,.33,.700],[1.680,.16,.33,.730],[2.560,.16,.33,.760],[2.600,.13,.33,.74]],pale,hide,{e:6,seg:16});
  if(hi){for(const x of [-.020,.030])rod([[x,.730,1.96],[x-.006,.800,1.93]],.007,...chrome,6);drum([-.300,.940,1.640],'z',[[.046,-.03],[.046,.018],[.038,.022],[.034,.012],[.0005,.012]],...chrome,pick(20,12,7,5));drum([-.180,.940,1.640],'z',[[.034,-.03],[.034,.018],[.027,.022],[.024,.012],[.0005,.012]],...chrome,pick(18,12,7,5));}
  twin(()=>{
   form(.275,[[1.900,.26,.34,.470],[1.930,.33,.34,.510],[2.220,.33,.34,.455],[2.290,.30,.34,.44]],pale,hide,{e:6,seg:18});
   const lean=y=>2.290+.40*(y-.43)/.56;for(const [o,f] of [[-.050,true],[.050,false]])face(K(pick(14,9,5,3),0,1).map(t=>K(pick(10,7,4,2),-1,1).map(k=>{const y=mix(.430,1.000,t),e=(1-Math.abs(k)**7)*(1-Math.abs(2*t-1)**9),w=mix(.170,.110,smooth((y-.84)/.08));return z([.275+k*w,y,lean(y)+o*(.25+.75*e)+(f?.020*(1-k*k):0)]);})),pale,hide,f?F:B);
   if(close)for(const y of [.54,.63,.72,.81])rod([[.150,y,lean(y)-.044],[.275,y-.010,lean(y)-.028],[.400,y,lean(y)-.044]],.006,shade,hide,5);
  });
  {const o=[-.275,.860,1.850],ax=[0,.36,.933],to=turned(z(o),ax),v=g.n,r0=.140;
   spin(g,(r,_,a)=>to(r0+.011*Math.cos(r*2*Math.PI),.011*Math.sin(r*2*Math.PI),a),range(pick(6,5,4,4),t=>[t,0]),pick(28,18,10,7),ink,gloss);
   if(hi)for(let j=0;j<3;j++){const a=j*2*Math.PI/3+Math.PI/2;g.tube([to(.012,-.010,a),to(r0,0,a)],.009,.007,{sides:5,c:steel,m:METAL,up:[0,1,0]});}
   for(let i=v;i<g.n;i++){const j=i*17;g.v[j+13]=o[0];g.v[j+14]=o[1];g.v[j+15]=dz(o[2]);g.v[j+16]=3;}
   rod([[o[0],.855,1.840],[o[0],.800,1.640]],.016,...chrome,pick(8,6,4,4));}

  const mark=g.n;
  // ==== the glass roof: a sloped front, flat sides that lean in, a crowned top with two rails, open behind ====
  {const at=(d,s,l=0)=>{const w=RW(d),y0=roof(Math.max(d,G0),HOLE)-.004,h=RT(d)-y0,a=Math.PI/2*s,e=2/5.2,cx=Math.max(1e-6,Math.cos(a))**e,cy=Math.max(1e-6,Math.sin(a))**e;return [cx*(w-.085*cy*unit(h/.3))-l*cx*.9,y0+h*cy-l*cy,d+(d<1.7?l*.6:0)];};
   const ds=[...(hi?[R0,1.432,1.450,1.480,1.520,1.560,1.610,1.660,1.72]:[R0,1.47,1.61]),...K(pick(18,11,5,3),1.82,R1)],ss=K(pick(16,11,6,4),0,1);
   twin(()=>{face(ss.map(s=>ds.map(d=>z(at(d,s)))),glass,GLASS,[.5,1,-.2]);
    // the bead along its foot, a bright bow at each end
    if(hi)rod(ds.map(d=>at(d,0)),.0090,ink,satin,pick(7,5,4,4));
    rod(K(pick(12,8,5,3),0,1).map(s=>at(R1,s)),.0095,...chrome,pick(8,6,4,4));if(hi)rod(K(pick(12,8,5,3),0,1).map(s=>at(1.620,s)),.0050,ink,satin,5);
    // two rails pressed along the top, joined at the ends
    if(hi){const top=(d,x)=>[x,RT(d)+.003-.20*x*x,d],r=K(pick(12,8,4,2),1.660,2.720);for(const [x,q] of [[.056,.0085],[.110,.0060]])rod(r.map(d=>top(d,x)),q,clear,GLASS,pick(7,5,4,4));for(const d of [1.660,2.720])rod([top(d,0),top(d,.056)],.0085,clear,GLASS,pick(7,5,4,4));}});
   if(hi){drum([0,RT(3.40)-.002,3.40],'y',[[.040,-.004],[.040,.012],[.030,.018],[.0005,.020]],clear,GLASS,pick(20,14,8,5));if(close)for(let j=0;j<6;j++){const a=j*Math.PI/3;drum([.066*Math.cos(a),RT(3.40)-.004,3.40+.066*Math.sin(a)],'y',[[.007,-.004],[.007,.008],[.0005,.010]],...chrome,6);}}
   // runners under its edges
   twin(()=>{if(hi)rod([[.468,roof(1.60,HOLE)-.022,1.60],[.468,roof(2.70,HOLE)-.022,2.70],[.462,roof(3.60,HOLE)-.022,3.60]],.011,...chrome,pick(8,6,4,4));});}
  ctx.frame=[mark,g.n];
  glazed('#a2afa8',false)(ctx,kit); // (clear plastic)
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(hi?ctx:{...ctx,hi:true},k,hi?[[R-.018,.001],[R-.020,.004],[R-.033,.004],[R-.035,.001]]:[[R-.020,.003],[R-.033,.003]],[.72,.016,.020],enamel,hi?undefined:10);}
 },
 };
}

export function openers08m(){
 return {
 // The roof slides back over the tail along its bend.
 'vintage-6457-us-purple'({g,G,frame:[a,b]}){for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=PIN[0];g.v[o+15]=G.z0+PIN[1];g.v[o+16]=7.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES08M,wheels:WHEELS08M,features:features08m,openers:openers08m};
