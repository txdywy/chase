// A pony car of 1967 with its top down, as the castings of the next year drew it; one of the 2018 Red Line Club
// releases. Every panel is its own (road21forms.js). From photographs of the casting and published dimensions; no
// scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=3';
import {bigBlock} from './road22.js?v=1';
import {range,undress,bent,facing} from './road21forms.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const table=rows=>d=>{let k=1;while(k<rows.length-1&&d>rows[k][0])k++;const [a,p]=rows[k-1],[b,q]=rows[k];return mix(p,q,unit((d-a)/(b-a)));};
// (the same, with the corners taken off)
const curve=(rows,w=.07)=>{const f=table(rows);return d=>(f(d-w)+f(d-w/2)+f(d)+f(d+w/2)+f(d+w))/5;};

const AXLE=.900,BASE=2.743,TAIL=4.795,LID=1.640,LX=.600;
const arch=(c,y,rx,ry,l)=>l.map(a=>[c+rx*Math.cos(a*Math.PI/180),y+ry*Math.sin(a*Math.PI/180)]);
// The lower edge of the flank [distance from the nose, height].
const HEM=[[.225,.400],[.440,.385],...arch(AXLE,.330,.400,.395,[172,155,135,112,90,68,46,26,10]),[1.400,.352],[3.150,.352],...arch(AXLE+BASE,.340,.425,.405,[170,152,133,112,90,68,46,28,12]),[4.180,.425],[TAIL,.500]],hem=table(HEM);
// The nose from above, the crest of the flank, its reach, the middle of the car from bonnet to boot.
const nose=x=>.155*(Math.abs(x)/.80)**1.45,LIP=.070,CORNER=.225;
const crest=curve([[.10,.748],[.40,.775],[.90,.808],[1.60,.806],[2.10,.790],[2.60,.782],[3.05,.812],[3.45,.862],[3.90,.872],[4.60,.852],[4.670,.842],[4.880,.560]],.05);
const reach=curve([[.10,.800],[.25,.835],[.50,.872],[.90,.902],[1.50,.905],[2.20,.888],[2.75,.882],[3.20,.908],[3.65,.930],[4.10,.918],[4.50,.888],[4.80,.848]]);
const mid=curve([[-.05,.788],[.10,.808],[.40,.858],[.90,.918],[1.45,.952],[1.90,.962],[2.30,.922],[2.70,.908],[3.00,.932],[3.32,.990],[3.60,1.006],[4.10,.986],[4.660,.938],[4.880,.625]],.045);
const OVER=.655;
// (two raised folds run forward from the scoops to the nose; a low ridge between them)
const fold=(d,x)=>.014*(1-smooth((x-mix(.230,.375,unit((d-.1)/1.4))+.045)/.090))*smooth((d-.10)/.12)*(1-smooth((d-1.62)/.16))+.010*(1-smooth(x/.085))*(1-smooth((d-.7)/.5));
const lay=(d,x)=>{const h=mid(d),R=reach(d),e=h-.024*(x/OVER)**2;return x<=OVER?e+fold(d,x):e-.024*((x/OVER)**2-1)-Math.max(0,e-.024*((x/OVER)**2-1)-crest(d))*unit((x-OVER)/(R-OVER))**2.1;};
const side=(d,h)=>{const c=crest(d);return reach(d)-.060*unit((.70-h)/.36)**1.7-.010*unit((h-.70)/(c-.70+.001))**2+.012*Math.exp(-(((h-.70)/.045)**2))*smooth((d-.3)/.5)*(1-smooth((d-4.2)/.5));};
// The cockpit's edge [half width, distance]: under the screen, along the doors, round behind the bench.
const foot=x=>1.950+.120*(x/.655)**2,EDGE=[[.655,2.110],[.655,2.40],[.655,2.72],[.655,3.02],[.650,3.150],[.628,3.245],[.575,3.312],[.480,3.342],[.250,3.358],[0,3.362]];

// The two ends of the door.
const DOOR=[2.110,3.020];

export const SHAPES18F={
 firebird:{
  // (the skin of the shared body is dropped again in features18f: every panel of this one is its own)
  front:AXLE,length:TAIL,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.10,
  shoulder:[.050,.045],sill:.330,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.10,.2,0,1],[.10,.2,0,1]],
  body:[[0,.800,.760,.780],[.90,.910,.880,.850],[1.80,.910,.880,.850],[3.30,.930,.900,.872],[TAIL,.850,.820,.800]],
  nose:[[.40,.20],[.60,.06],[.74,.004]],tail:[[.44,.30],[.70,.10],[.90,.004]],sweep:[.120,.010],
  cabin:{open:{foot:[1.960,.62],top:[2.250,.57,1.322],bow:0,bare:true},a:1.960,b:2.250,c:3.10,d:3.35,base:.690,roof:.600,door:3.05,quarter:3.05,frit:.5},
  seat:2.66,trimming:['#79b6e2','#4b88bb'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,.300),floor:()=>.260,
 },
};
export const WHEELS18F={
 // the first redline wheel: five wedges in a bright face
 firebird:{count:5,width:.0400,lip:.030,twist:0,caliper:'#1c1d20',dish:.012,polished:true,hub:true,taper:[.60,.95,1.45,2.05],cap:'#d9dcdf'},
};

// (open: the same car as a hot rod for road16.js: no bonnet, and doors that come away)
export function features18f(kit,{open=false,hot}={}){
 const {C,GLASS,LIGHT,LENS,CHROME,METAL,steel,rubber,enamel,grille,seal,tint,grid}=kit;
 const {shop,spin,turned}=clubTools(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.55,.03,.05),deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.020,.021,.023],line=[.50,.022,.012],RED=C(.24,.02,.70),chrome=[steel,CHROME],pale=open?[.030,.031,.035]:[.215,.455,.720],shade=open?[.014,.015,.018]:[.120,.290,.500],sky=[.130,.260,.330];
 return {
 firebird(ctx){
  const {g,G,hero,close,hi,far,paint,PAINT,dz,twin}=ctx,{rod,box,drum}=shop(ctx),P=[paint,PAINT],face=facing(g,grid);
  undress(g);
  const z=p=>[p[0],p[1],dz(p[2])],F=[0,0,-1],O=[1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0];
  const form=(x,rows,c,m,{e=4,seg=16}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?10:5,sub:hero?2:1,c,m});
  const cut=(a,b,q)=>range(Math.max(1,Math.round((b-a)/q*(hero?1.6:close?1:hi?.55:.12))),t=>mix(a,b,t));
  const wall=(d,h,l=0)=>z([side(d,h)+l,h,d]),N=hero?10:close?7:hi?5:2,A=AXLE,Z=AXLE+BASE;
  // a row of the upper body from x0 out over the shoulder and down to the crest
  const roll=(d,x0,n=N)=>{const r=reach(d),o=Math.max(x0+.004,OVER),k=Math.max(1,Math.round(n*.5));return [...range(k,t=>mix(x0,o,t)),...range(Math.max(2,n-k+1),t=>mix(o,r,t)).slice(1)].map(x=>z([x,lay(d,x),d]));};
  const at=(x,s)=>{const c=mix(CORNER,LID,s);return c-(nose(.80)-nose(Math.min(.80,x)))*(1-s);}; // rows that turn from the line of the nose to straight across
  const flank=l=>{
   face(l.map(d=>{const a=hem(d),b=crest(d);return (hero?[0,.10,.25,.42,.58,.72,.86,1]:hi?[0,.18,.42,.68,.86,1]:[0,.5,1]).map(t=>t===1?z([reach(d),b,d]):wall(d,mix(a,b,t)));}),...P,O);
   if(hi)face(l.map(d=>{const h=hem(d);return [[0,0],[.007,-.004],[.004,-.013],[-.030,-.012]].map(([l,o])=>z([side(d,h)+l,h+o,d]));}),...P,[.6,-.8,0]);
  };
  twin(()=>{
   // ---- the wing beside the bonnet, the cowl, the shoulders along the cockpit, the deck ----
   face((hi?range(hero?16:close?10:6,t=>t):[0,.5,1]).map(s=>{const R=reach(mix(CORNER,LID,s));return range(hero?8:close?6:hi?4:2,t=>mix(LX,R,t)).map(x=>{const d=at(x,s);return z([x,x>R-.001?crest(mix(CORNER,LID,s)):lay(d,x),d]);});}),...P,U);
   const screen=hi?[[foot(0),0],[foot(.2),.2],[foot(.4),.4],[foot(.55),.55],[foot(.655),.655]]:[[foot(0),0],[foot(.655),.655]];
   const beside=cut(open?DOOR[0]:2.20,DOOR[1],.20).map(d=>[d,.655]),behind=[...(open?[[DOOR[1],.655]]:[]),...EDGE.slice(4).map(([x,d])=>[d,x]),...cut(3.44,4.60,.24).map(d=>[d,0]),[4.645,0],...(hi?[[4.672,0],[4.700,0],[4.745,0]]:[]),[TAIL,0]],before=[[LID,0],[1.80,0],...screen,...(open?[[DOOR[0],.655]]:[])];
   for(const l of open?[before,behind]:[[...before,...beside,...behind]])face(l.map(([d,x])=>roll(d,x)),...P,U);
   // the tail: a painted lip over the bumper, the ends of the wings beside it
   const T=reach(TAIL),low=lay(TAIL,0);
   face([0,-.035].map(l=>range(hi?6:2,t=>z([t*.740,lay(TAIL,t*.740),TAIL+l]))),...P,D);
   face((hi?[0,.2,.45,.7,1]:[0,1]).map(t=>[0,.5,1].map(k=>{const top=mix(lay(TAIL,.72),crest(TAIL),k),h=mix(top,.500,t);return z([mix(.722,t?side(TAIL,h):T,k),h,TAIL-.012*k]);})),...P,B);
   face([[TAIL,0],[TAIL-.22,0]].map(([d])=>[lay(TAIL,.72),.500].map(h=>z([.722,h,d]))),...P,[-1,0,0]);
   // ---- flank ----
   const Ds=[...new Set([...(far?[CORNER,.504,.70,.90,1.10,1.294,3.224,3.45,3.643,3.85,4.06]:HEM.map(p=>p[0]).filter((_,i)=>close||!(i%2)||i<1)),...(far?[]:[...cut(1.55,3.05,.25),...DOOR,4.45,4.62,4.68,4.74]),TAIL])].sort((a,b)=>a-b).filter((d,i,a)=>!i||d-a[i-1]>.004);
   const out=open?[Ds.filter(d=>d<=DOOR[0]),Ds.filter(d=>d>=DOOR[1])]:[Ds];
   if(open&&far){out[0].push(DOOR[0]);out[1].unshift(DOOR[1]);}
   for(const l of out)flank(l);
   // ---- face: one bright beak round two dark openings, a deep bumper under it ----
   {const M=.684,c=.412,w=.352,H=x=>{const u=Math.abs((x-c)/w);return u>=1?0:.088*(1-u**5)**(1/5);},top=x=>lay(nose(x)+LIP,Math.min(x,reach(CORNER)-.001))+.003;
    const inner=(hero?range(18,t=>t):close?range(12,t=>t):hi?range(8,t=>t):[0,.12,.88,1]).map(t=>c-w*Math.cos(Math.PI*mix(t,smooth(t),.0))),xs=[0,.030,...inner,.790,.832];
    const pt=(x,h,l)=>{const q=Math.max(0,x-.76)/.072;return z([x,h,nose(x)+l+.045*q*q]);};
    face(xs.map(x=>{const e=M+H(x),t=Math.max(e+.012,top(x));return [[t-.004,LIP],[t,LIP-.024],[t-.006,.012],[mix(t,e,.45),0],[mix(t,e,.85),.004],[e,.018]].map(([h,l])=>pt(x,h,l));}),...chrome,F);
    face(xs.map(x=>{const e=M-H(x),b=x>.05&&x<.78?.572:.572;return [[e,.018],[mix(e,Math.min(e,b)-.012,.6),.004],[Math.min(e,b)-.012,0],[.535,.002],[.505,-.008],[.455,.006],[.400,.040],[.365,.090],[.350,.160]].map(([h,l])=>pt(x*(h<.5?mix(1,.90,(.5-h)/.15):1),h,l));}),...chrome,F);
    // (the inside of each opening, and the dark at the back of it)
    face(xs.slice(2,-2).map(x=>[.018,.075].map(l=>pt(x,M+H(x),l))),...chrome,D);face(xs.slice(2,-2).map(x=>[.018,.075].map(l=>pt(x,M-H(x),l))),...chrome,U);
    face(xs.slice(2,-2).map(x=>[1,-1].map(s=>pt(x,M+s*H(x),.070))),deep,satin,F);
    if(close)for(let j=1;j<(hero?9:6);j++){const h=mix(M-.086,M+.086,j/(hero?9:6));face([-.0024,.0024].map(o=>range(12,t=>pt(mix(.082,.742,t),h+o,.055))),coal,satin,F);}
    // its end, round the corner to the wing
    face([[0,.045],[.5,.075],[1,.150]].map(([k,l])=>[crest(CORNER)+.002,.68,.572,.50,.400].map(h=>{const p=[.832*(h<.5?mix(1,.90,(.5-h)/.15):1),h,nose(.832)+.045+(h<.5?.02:0)],q=[side(CORNER,h)-.004,h,CORNER+.020];return z(p.map((v,i)=>i===1?v:mix(v,q[i],k)));})),...chrome,[.8,0,-.5]);
    face([[.350,.155],[.345,.50]].map(([h,l])=>[0,.4,.79].map(x=>pt(x,h,l))),ink,satin,D);
    if(hi)face([.460,.400].map((h,j)=>range(4,t=>pt(mix(.0,.10,t),h,.0+.034*j))),...chrome,F);
   }
   // ---- tail: a bright bumper with a slim red lamp let into each half ----
   {const X=[0,.03,.09,.35,.62,.70,.722],b=(x,h,l)=>z([x,h,TAIL-.030+l]),y0=lay(TAIL,.3)-.012;
    face([[y0,-.02],[y0-.004,.016],[y0-.020,.026],[y0-.120,.026],[y0-.134,.036],[.560,.040],[.505,.028],[.480,-.010],[.470,-.10]].map(([h,l])=>X.map(x=>b(x,h,l-(x>.71?.02:0)))),...chrome,B);
    face((hi?[[.014,.027],[.018,.034],[.044,.040],[.092,.040],[.112,.034],[.116,.027]]:[[.018,.032],[.112,.032]]).map(([o,l])=>[.070,.076,.36,.654,.660].map((x,i)=>b(x,y0-.008-o,i%4?l:.027))),[.52,.022,.018],LIGHT,B);
    if(close)for(const h of [y0-.022,y0-.124])rod([[.066,h,TAIL-.002],[.664,h,TAIL-.002]],.0045,...chrome,5);
    if(hi)face([[.560,.041],[.548,.058],[.500,.050],[.486,.020]].map(([h,l])=>[.150,.158,.182,.190].map((x,i)=>b(x,h,i%3?l:.02))),...chrome,B);}
   // ---- a bright rail under the doors, four pipes behind the front wheel, dark wells ----
   face([1.330,...(hi?[1.38,2.2,3.10]:[]),3.170].map(d=>[.375,.350,.300,.282].map((h,k)=>z([side(d,.36)-[.030,.004,.004,.050][k],h,d]))),...chrome,O);
   face([1.32,3.20].map(d=>[0,.80].map(x=>z([x,.282,d]))),ink,satin,D);
   for(let j=0;j<(hi?4:3);j++){const d=1.400+j*(hi?.082:.12);rod([[.700,.350,d-.08],[.838,.318,d-.02],[.902,.272,d+.050]],.030,...chrome,close?10:hi?7:5);if(close)drum([.905,.270,d+.053],'x',[[.029,-.004],[.018,.008],[.0005,.010]],deep,satin,10);}
   for(const [a,b] of [[.44,1.33],[3.170,4.20]]){const list=Ds.filter(d=>d>=a-.02&&d<=b+.02).filter((_,i,l)=>close||!(i%3)||i===l.length-1);
    face(list.map(d=>[side(d,hem(d))-.028,.60].map(x=>z([x,Math.min(hem(d)-.010,.735),d]))),coal,satin,D);face(list.map(d=>[.24,Math.min(hem(d)-.010,.735)].map(y=>z([.605,y,d]))),deep,hide,O);}
   face([[4.16,.40],[TAIL-.13,.47]].map(([d,h])=>[0,.80].map(x=>z([x,h,d]))),coal,satin,D);face([.28,.42].map(y=>[0,.80].map(x=>z([x,y,4.17]))),deep,hide,B);
   if(hi)for(const [s,r] of [[A,G.rF],[Z,G.rR]])drum([.62,r,s],'x',[[.050,-.60],[.050,-.02],[.100,.02],[.100,.08]],ink,gloss,close?14:6);
   // ---- cockpit: a moulded tub with a broad rim ----
   const RIM=[[.40,foot(.40)+.03],[.655,foot(.655)+.005],...EDGE.slice(1)],into=([x,d],k)=>[x*(1-.075*k),d>3.02?mix(d,3.02,.17*k):d];
   const rims=open?[RIM.slice(0,3),RIM.slice(5)]:[RIM];
   for(const RIM of rims){face([[0,.002],[.10,.012],[.45,.016],[.85,.008],[1,-.010]].filter((_,i)=>hi||!(i%2)).map(([k,l])=>RIM.map(p=>{const [x,d]=into(p,k);return z([x,lay(p[1],p[0])+l,d]);})),pale,hide,U);
   face([-.010,-.14,-.52].map((l,i)=>RIM.map(p=>{const [x,d]=into(p,1+i*.12);return z([x,lay(p[1],p[0])+l,d]);})),pale,hide,[-1,0,-.6]);}
   face([1.96,3.32].map(d=>[0,.60].map(x=>z([x,.425,d]))),shade,hide,U);
   if(hi){
    // dash
    face([[foot(0)+.02,.955],[2.080,.958],[2.120,.935],[2.128,.880],[2.105,.800],[2.060,.700],[1.98,.60]].map(([d,h])=>[0,.30,.612].map(x=>z([x,h-.02*(x/.6)**2,d+.075*(x/.6)**2]))),pale,hide,[0,.5,1]);
    // buckets, bench, tunnel
    form(.325,[[2.340,.40,.420,.545],[2.370,.46,.410,.600],[2.740,.46,.410,.580],[2.820,.42,.420,.570]],pale,hide,{e:3.4,seg:18});
    form(.325,[[2.735,.38,.500,.900],[2.765,.45,.480,.965],[2.840,.45,.480,.985],[2.890,.40,.500,.960]],pale,hide,{e:3.6,seg:18});
    if(close)for(let j=-3;j<4;j++)rod([[.325+j*.054,.622,2.42],[.325+j*.054,.604,2.68],[.325+j*.052,.740,2.745],[.325+j*.050,.945,2.768]],.0065,shade,hide,5);
    face([[2.980,.44],[2.985,.600],[3.02,.622],[3.170,.590],[3.200,.62],[3.265,.880],[3.300,.955]].map(([d,h])=>[0,.30,.585].map(x=>z([x,h,d]))),pale,hide,[0,.5,-1]);
    if(close)for(let j=0;j<8;j++){const x=.035+j*.068;rod([[x,.628,3.03],[x,.600,3.16],[x,.640,3.200],[x,.930,3.284]],.0065,shade,hide,5);}
    form(0,[[2.100,.15,.40,.720],[2.250,.15,.40,.600],[2.920,.15,.40,.560],[2.960,.13,.40,.540]],shade,hide,{e:6,seg:12});
    // the inside of the door: an arm rest, a crank
    if(!open)form(.575,[[2.36,.05,.660,.690],[2.40,.09,.655,.700],[2.70,.09,.655,.700],[2.74,.05,.660,.690]],shade,hide,{e:3,seg:12});
    if(close&&!open)rod([[.590,.760,2.30],[.565,.760,2.30],[.562,.735,2.37]],.008,...chrome,6);
   }
   // ---- under the bonnet's opening: the edge all round it ----
   if(hero){const n=16,l=range(n,s=>z([LX,lay(at(LX,s),LX),at(LX,s)]));face([0,-.030].map(o=>l.map(p=>[p[0],p[1]+o,p[2]])),...P,[-1,0,0]);
    face([0,-.030].map(o=>[0,.3,LX].map(x=>z([x,lay(LID,x)+o,LID]))),...P,F);}
  });
  // ---- mirror on the driver's door ----
  if(hi&&!open){rod([[-.800,.850,2.16],[-.850,.925,2.15]],.010,...chrome);g.loft([[-.045,.30],[-.030,.78],[.010,1],[.022,.96]].map(([v,k])=>({z:dz(2.150+v),x:-.866,w:.110*k,top:.950+.044*k,bot:.950-.044*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
  if(close){
   for(const [x,r] of [[-.430,.046],[-.260,.046],[-.345,.028]]){const q=turned(z([x,.872,2.150]),[0,.10,1]);spin(g,q,[[r*1.14,-.006],[r*1.12,.006],[r,.008]],16,...chrome);spin(g,q,[[r,.004],[.0005,.005]],14,ink,enamel);rod([[x,.870,2.158],[x+r*.5,.870+r*.55,2.158]],.0022,[.70,.10,.05],satin,4);}
   box(.05,.862,2.142,.20,.034,.010,...chrome);box(.33,.862,2.160,.24,.010,.008,...chrome);
   rod([[.02,.55,2.42],[.02,.665,2.44]],.009,...chrome,8);drum([.02,.680,2.443],'y',[[.0005,-.022],[.018,-.014],[.021,0],[.014,.015],[.0005,.020]],ink,gloss,14);
   for(const s of [-1,1])rod([[s*.12,.950,2.02],[s*.30,.973,2.03]],.006,ink,satin,6);
  }
  if(!far){for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.74,r,d],[.74,r,d]],.032,...chrome,close?12:6);box(0,.300,2.25,.10,.03,1.8,...chrome);drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  // cut lines: the doors, the boot
  if(hi)for(const s of [-1,1]){const strip=(pts,w)=>g.tube(pts,w,w*.35,{sides:4,c:tint(paint,.16),m:seal,up:[s,0,0]});
   if(!open){strip(bent([[2.045,.845],[2.030,.700],[2.045,.375]],.1).map(([d,h])=>{const q=side(d,Math.min(h,crest(d)-.001))+.001;return z([s*q,h>crest(d)?crest(d)+.003:h,d]);}),.0045);
   strip(bent([[3.010,.800],[3.020,.640],[2.985,.375]],.1).map(([d,h])=>z([s*(side(d,Math.min(h,crest(d)-.001))+.001),Math.min(h,crest(d)+.003),d])),.0045);
   for(const d of [2.045,3.010])strip(range(6,t=>{const x=mix(.665,reach(d),t);return z([s*x,lay(d,x)+.0015,d]);}),.0045);
   }
   g.tube([...range(4,t=>[mix(0,.60,t),3.600]),...range(6,t=>[mix(.625,.660,t),mix(3.625,4.640,t)])].map(([x,d])=>z([s*x,lay(d,x)+.0015,d])),.0045,.0016,{sides:4,c:tint(paint,.16),m:seal,up:U});
   if(close&&!open)drum([s*(side(2.86,.725)+.006),.725,2.86],'x',[[.018,-.01*s],[.018,.004*s],[.0005,.006*s]],...chrome,12);
   if(!open)form(s*(side(2.86,.735)+.010),[[2.800,.012,.738,.750],[2.815,.026,.734,.756],[2.935,.026,.734,.756],[2.950,.012,.738,.750]],...chrome,{e:3,seg:10});
  }
  for(const k of [0,1]){const r=k?G.rR:G.rF;hoop(ctx,k,[[r*.775,.0015],[r*.775,.0060],[r*.815,.0055],[r*.815,.0005]],line,RED,close?(hero?48:28):14);}
  if(hero)tag(ctx,.522,G.z0+TAIL+.012,1,open?'EMBER 2':'DROPTOP',[.012,.012,.013],[.86,.86,.84],.240,.062);
  // ---- steering wheel ----
  if(hi){
   const v=g.n,wx=-.345,wy=.950,wd=2.400,at=turned([wx,wy,dz(wd)],[0,.40,1]),n=hero?36:close?18:9;
   g.tube(range(n,t=>at(.150,0,t*2*Math.PI)),.0120,.0120,{sides:close?6:4,c:ink,m:gloss,up:[0,0,1]});
   for(const a of [Math.PI*.06,Math.PI*.94,-Math.PI/2])grid(g,[.02,.145].map(r=>[-.013,.013].map(w=>at(Math.hypot(r,w),.002,a+Math.atan2(w,r)))),steel,METAL);
   spin(g,at,[[.040,-.010],[.038,.012],[.0005,.018]],close?14:6,...chrome);
   for(let i=v;i<g.n;i++){const o=i*17;g.v[o+13]=wx;g.v[o+14]=wy;g.v[o+15]=dz(wd);g.v[o+16]=3;}
   if(close)rod([[wx,wy-.01,wd-.02],[wx,.850,2.17]],.018,ink,satin,8);
  }
  // ==== glass: one pane, its ends turned back along the doors ====
  {const Y=1.322,W=hi?[0,.25,.5,.75,.92,1]:[0,.6,1],p=(k,t)=>{const x=k*mix(.640,.560,t),d=mix(foot(x),2.235+.055*k*k,t);return [x,mix(lay(foot(x),x)+.004,Y-.030*k*k,t),d];};
   const both=(rows,dir)=>face(rows.map(r=>[...r.slice().reverse().map(([x,h,d])=>z([-x,h,d])),...r.slice(1).map(z)]),sky,GLASS,dir);
   both((hi?[0,.33,.67,1]:[0,1]).map(t=>W.map(k=>p(k,t))),[0,.6,-1]);
   twin(()=>{const a=t=>p(1,t),b=t=>[mix(.652,.566,t),mix(lay(2.32,.655)+.012,Y-.050,t),mix(2.340,2.350,t)];
    face((hi?[0,.33,.67,1]:[0,1]).map(t=>[a(t),b(t)].map(z)),sky,GLASS,O);
    if(hi){const c=[.24,.42,.52],r=(pts,w=.006)=>g.tube(pts.map(z),w,w,{sides:close?6:4,c,m:gloss,up:U});r([...W.map(k=>p(k,1)),b(1)]);r([b(1),b(.5),b(0)]);r(W.map(k=>p(k,0)),.005);}
   });
  }
  // (strips that meet lie on one surface, so their normals are taken from it rather than from each strip)
  const even=from=>{for(let i=from;i<g.n;i++){const o=i*17,x=Math.abs(g.v[o]),d=g.v[o+2]-G.z0;if(g.v[o+9]!==PAINT[0]||d<nose(x)+.05||x>reach(d)-.012||d>TAIL-.001||g.v[o+4]<.25||Math.abs(g.v[o+1]-lay(d,x))>.0022)continue;
   const e=.010,n=[-(lay(d,x+e)-lay(d,Math.max(0,x-e)))/(x+e-Math.max(0,x-e))*Math.sign(g.v[o]||1),1,-(lay(d+e,x)-lay(d-e,x))/(2*e)],l=Math.hypot(...n);for(let k=0;k<3;k++)g.v[o+3+k]=n[k]/l;}};
  if(open)return hot(ctx,{lay,side,crest,reach,nose,roll,flank,EDGE,DOOR,face,form,cut,even,z,tones:[pale,shade,hide],TAIL,LID,LX,LIP});
  even(0);
  // ==== the bonnet, a part of its own ====
  const from=g.n;
  {const w=LX-.006,X=hero?range(48,t=>mix(-w,w,t)):close?range(28,t=>mix(-w,w,t)):hi?range(10,t=>mix(-w,w,t)):[-w,0,w],Q=hero?range(16,t=>t):close?range(9,t=>t):hi?range(5,t=>t):[0,.5,1];
   const D0=(x,s)=>{const a=Math.abs(x);return mix(nose(a)+LIP+.006,LID-.006,s);},skin=(x,s,l=0)=>{const d=D0(x,s);return z([x,lay(d,Math.abs(x))+l,d]);};
   face(Q.map(s=>X.map(x=>skin(x,s,.001))),...P,U);
   if(hero){const inner=paint.map(v=>v*.62);face(Q.map(s=>X.map(x=>skin(x,s,-.018))),inner,PAINT,D);
    for(const s of [0,1])face([.001,-.018].map(l=>X.map(x=>skin(x,s,l))),...P,s?B:F);for(const x of [-w,w])face([.001,-.018].map(l=>Q.map(s=>skin(x,s,l))),...P,[Math.sign(x),0,0]);
    const stiff=(x0,s0,x1,s1)=>rod(range(8,t=>{const x=mix(x0,x1,t),d=D0(x,mix(s0,s1,t));return [x,lay(d,Math.abs(x))-.024,d];}),.013,inner,PAINT,8);
    for(const s of [.07,.95])stiff(-w+.05,s,w-.05,s);for(const s of [-1,1]){stiff(s*(w-.05),.07,s*(w-.05),.95);stiff(s*.06,.07,s*(w-.06),.95);stiff(s*(w-.06),.07,s*.06,.95);box(s*.46,lay(LID,.46)-.050,LID-.035,.045,.040,.080,...chrome);}
    drum([0,lay(.20,0)-.030,.150],'y',[[.020,0],[.020,-.03],[.012,-.05],[.0005,-.052]],...chrome,12);}
   // two scoops: open to the front, sharp along their edges, dying away towards the screen
   const h=d=>.050*(1-smooth((d-1.02)/.50));
   for(const s of [-1,1]){const a=d=>mix(.165,.120,unit((d-.84)/.62)),b=d=>mix(.335,.355,unit((d-.84)/.62)),SD=close?[.840,.90,1.00,1.10,1.20,1.30,1.40,1.50]:hi?[.840,1.05,1.25,1.50]:[.84,1.50];
    face(SD.map(d=>[[a(d)-.012,-.004],[a(d),h(d)*.86],[a(d)+.012,h(d)],[b(d)-.012,h(d)],[b(d),h(d)*.86],[b(d)+.012,-.004]].map(([x,l])=>z([s*x,lay(d,x)+l+.0015,d]))),...P,U);
    const f=(x,k)=>z([s*x,lay(.84,x)+mix(.0,h(.84),k),.840]);
    face([[0,1]].flatMap(()=>[[0,0],[0,1]]).slice(0,2).map((_,i)=>[a(.84)-.010,a(.84)+.012,b(.84)-.012,b(.84)+.010].map((x,j)=>f(x,i?(j%3?1:.80):0))),...P,F);
    if(hi)face([.22,.84].map(k=>[a(.84)+.016,b(.84)-.016].map(x=>{const q=f(x,k);return [q[0],q[1],q[2]-.002];})),deep,satin,F);}
  }
  even(from);
  ctx.frame=[from,g.n];
 },
 };
}

export function openers18f(kit,{tools,each}){
 const {C,CHROME,METAL,steel,red,black,rubber,enamel,grille,range,grid,pair}=kit;
 const satin=C(.42,.1,.35),ink=[.012,.013,.015],chrome=[steel,CHROME];
 return {
 // The bonnet turns up at the cowl, over an engine and a bay in the car's own colour.
 firebird(ctx){
  const {g,G,frame:[a,b],dz,paint,PAINT}=ctx,body=paint.map(v=>v*.62),face=facing(g,grid),z=p=>[p[0],p[1],dz(p[2])];
  for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=lay(LID,0)-.020;g.v[o+15]=G.z0+LID;g.v[o+16]=7.5;}
  // ---- the bay ----
  const start=x=>nose(x)+.095,top=(x,d)=>lay(d,x)-.022;
  pair(g,()=>{
   grid(g,range(8,t=>{const d=mix(start(.6),LID,t);return [[.606,top(.60,d)],[.600,top(.60,d)-.030],[.585,.700],[.575,.420]].map(([x,h])=>z([x,h,d]));}),body,PAINT,true);
   // spring towers
   tools(ctx).form(.500,[[.660,.12,.42,.690],[.720,.18,.42,.760],[.900,.20,.42,.780],[1.080,.18,.42,.765],[1.140,.12,.42,.700]],body,PAINT,{e:2.6,seg:18});
   tools(ctx).drum([.505,.772,.900],'y',[[.040,0],[.040,.012],[.016,.016],[.012,.030],[.0005,.032]],...chrome,16);
  });
  face([LID,LID-.03].map((d,i)=>range(6,t=>{const x=mix(-.60,.60,t);return z([x,i?.420:top(Math.abs(x),LID),d]);})),body,PAINT,[0,0,-1]);
  face(range(4,t=>range(8,u=>{const x=mix(-.60,.60,u),d=start(x)+mix(0,.20,t);return z([x,Math.min(.790,top(Math.abs(x),start(x)))-.004-.05*t*t,d]);})),body,PAINT,[0,1,0]);
  face([.42,1].map(k=>range(8,u=>{const x=mix(-.60,.60,u),d=start(x)+.20;return z([x,k===1?.728:k,d]);})),ink,satin,[0,0,1]);
  face([.24,LID].map(d=>[-.60,.60].map(x=>z([x,.415,d]))),ink,satin,[0,1,0]);
  const T=tools(ctx),{box,rod,pipe,drum,form,cap}=T;
  // cooler with bright tanks, fan, belts
  box(0,.570,.385,.84,.30,.055,ink,grille);form(0,[[.350,.66,.705,.762],[.368,.74,.700,.774],[.405,.74,.700,.774],[.420,.66,.705,.762]],...chrome,{e:4,seg:16});cap(.200,.780,.386,.028,...chrome);
  drum([0,.565,.440],'z',[[.190,-.02],[.190,.03],[.182,.04],[.174,.02]],ink,satin,28);each(6,0,2*Math.PI*5/6,q=>grid(g,[.034,.100,.165].map(r=>[[r*Math.cos(q-.12),.565+r*Math.sin(q-.12),dz(.448)],[r*Math.cos(q+.18),.565+r*Math.sin(q+.18),dz(.470)]]),steel,CHROME,true));
  for(const [x,y,r] of [[0,.565,.066],[-.200,.672,.050],[.190,.640,.050],[0,.450,.070]])drum([x,y,.516],'z',[[.0005,-.022],[r*.8,-.020],[r,-.012],[r,.012]],...chrome,18);
  pipe([[-.200,.724,.512],[0,.634,.512],[.190,.692,.512],[.242,.630,.512],[.070,.430,.512],[-.070,.430,.512],[-.252,.660,.512],[-.200,.724,.512]],.008,ink,rubber,28);drum([-.200,.672,.585],'z',[[.056,-.05],[.062,-.04],[.062,.05],[.050,.06]],...chrome,16);
  bigBlock(kit,ctx,T,each,.010,-.010);
  // the block in the maker's blue, hoses, battery, washer bottle, servo and wipers' motor
  box(0,.490,.910,.42,.21,.62,[.020,.085,.190],enamel);
  pipe([[.080,.715,.640],[.130,.755,.540],[.200,.735,.420]],.026,ink,rubber,12);
  box(.470,.640,.440,.17,.170,.21,ink,satin);for(const d of [.385,.495])cap(.470,.736,d,.013,d<.42?red:black,enamel);
  form(-.470,[[.360,.12,.52,.680],[.380,.15,.51,.706],[.510,.15,.51,.714],[.530,.12,.52,.694]],[.70,.71,.72],satin,{e:3,seg:14});cap(-.470,.716,.445,.024,red);
  drum([-.360,.750,1.520],'z',[[.092,-.05],[.098,0],[.092,.04]],...chrome,22);form(-.360,[[1.330,.07,.720,.780],[1.345,.09,.714,.792],[1.450,.09,.714,.792],[1.465,.07,.720,.780]],...chrome,{e:4,seg:12});
  form(.250,[[1.500,.22,.70,.800],[1.515,.26,.69,.816],[1.590,.26,.69,.816]],...chrome,{e:4.5,seg:12});
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES18F,wheels:WHEELS18F,features:features18f,openers:openers18f};
