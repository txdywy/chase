// A coupe that a toy maker drew from the big American muscle of 1970 to stand for a comic's hero, a Red Line Club car of 2016: a wide mouth with
// lamps in it, haunches over the wheels, a drawn-in waist, a peak in the edge of the roof, a tail that turns up, a strap with a pouch over each
// front wing. From photographs of all sides of the casting; the hero's own signs are left off, and there are no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {coupeBay} from './road13.js?v=4';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.690,.640,unit(d/1.4)),LID=1.420,L0=4.420;
const SEAM=[[1.480,.930],[1.440,.700],[1.430,.480],[1.470,.262],[2.640,.262],[2.730,.330],[2.800,.480],[2.830,.720],[2.800,.960]];

export const SHAPES16J={
 patriot:{
  thin:true,front:.660,length:L0,fairing:.12,crisp:.010,clearance:.026,ownDoors:true,eye:.02,
  shoulder:[.110,.090],sill:.250,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.30);return [.110-.070*e,.090-.056*e];},
  arches:[[.396,.008,0,1],[.446,.010,0,1]],
  body:[[0,.780,.752,.840],[.05,.812,.782,.866],[.20,.846,.816,.896],[.45,.880,.862,.918],[.66,.902,.886,.926],[1.00,.932,.898,.920],[1.40,.956,.902,.900],[1.80,.966,.904,.884],[2.20,.976,.912,.880],[2.55,.990,.946,.898],[2.90,1.000,1.006,.930],[3.20,1.006,1.038,.950],[3.42,1.010,1.044,.952],[3.80,1.020,1.032,.938],[4.10,1.040,1.040,.914],[4.30,1.086,1.082,.890],[L0,1.120,1.112,.872]],
  nose:[[.340,.150],[.400,.060],[.450,.020],[.500,.026],[.560,.040],[.640,.036],[.700,.008],[.740,-.012],[.780,.010]],
  tail:[[.400,.200],[.460,.120],[.560,.070],[.700,.046],[.860,.060],[.980,.080],[1.060,.040],[1.100,0],[1.120,.004]],
  sweep:[.070,.040],
  roof:[[1.480,.968],[1.640,1.060],[1.820,1.160],[2.000,1.244],[2.140,1.292],[2.300,1.322],[2.480,1.332],[2.700,1.322],[2.900,1.292],[3.120,1.234],[3.340,1.160],[3.540,1.090],[3.680,1.042],[3.720,1.026]],pull:.070,
  cabin:{a:1.430,b:2.060,c:2.960,d:3.700,base:.740,roof:.500,door:2.560,quarter:2.850,drop:.70,slant:true,crown:.030,round:.090,blend:.28,margin:[.900,.840],trim:.010,header:.090,pillarless:true,frit:.900},
  columns:12,seat:2.420,trimming:['#1b1c22','#6e2a28'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // a low round hill in the middle of the lid, wings folded over beside it; a trough before the lip of the tail
   const on=smooth((d-.05)/.20)*(1-smooth((d-1.36)/.10)),r=Math.hypot((d-.74)/.58,x/.56);
   return yc+(yh-yc)*f*f+on*.022*(1-smooth((r-.86)/.14));
  },
  sideWidth(d,y,{w,t,top,axles}){
   let o=0;axles.forEach(([a,r],k)=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,(k?.026:.018)*smooth((.090-q)/.060)*smooth((top-.010-y)/.10));});
   // the waist is pressed in between the wheels, deepest at the back of the door, with a fold along its top
   const c=2.35+.35*(y-.5),m=smooth((d-1.30)/.55)*(1-smooth((d-c-.25)/.30));
   return w-.010-.066*m*smooth((.800-y)/.16)*(1-.55*smooth((.40-y)/.12))-.030*smooth((.42-y)/.16)*(1-m)+.008*bump(y-.850,.022)*smooth((d-.2)/.2)*(1-smooth((d-2.55)/.2))+o;
  },
  hem:(d,open)=>Math.max(open,d<.25?mix(.400,.290,smooth(d/.25)):d>3.85?mix(.270,.430,smooth((d-3.85)/.50)):.250),floor:d=>d<.25?.36:d>3.85?mix(.260,.420,smooth((d-3.85)/.5)):.240,
 },
};
export const WHEELS16J={
 // ten plated spokes in a deep rim
 patriot:{polished:true,count:10,width:.0170,lip:.030,twist:0,dish:.034,taper:[1.30,1.0,.95,1.20],caliper:'#1c1d20',cap:'#c8ccd0'},
};

export function features16j(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop,letters}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02],clear=[.80,.83,.86],ruby=[.74,.030,.022],milk=[.80,.78,.71],yolk=[.88,.62,.04];
 return {
 patriot(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=close?14:hi?10:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?28:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // A plated band round an opening whose edge is a line of [x, y, half width of the band].
  const loop=(f,pts,h,flip)=>{const m=pts.length-1,o=pts.map(([x,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(m,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[1]-a[1])/s,-(b[0]-a[0])/s];});
   const sec=close?[[-1,-.006],[-.94,.55*h],[-.62,.92*h],[0,h],[.62,.92*h],[.94,.55*h],[1,-.006]]:hi?[[-1,-.006],[-.75,.85*h],[.75,.85*h],[1,-.006]]:[[-1,0],[0,h],[1,0]];
   grid(g,pts.map(([x,y,w],i)=>sec.map(([k,l])=>f(Math.max(0,x+o[i][0]*w*k),y+o[i][1]*w*k,l))),...chrome,flip);};
  // A bar across nose or tail with one section [height, stand-off] all the way, its far end drawn in.
  const beam=(f,x0,x1,sec,c=chrome,bend=(u,y,l)=>[y,l])=>grid(g,range(n,t=>{const u=mix(x0,x1,t),e=.25+.75*smooth((x1-u)/.07+.02);return sec.map(([y,l])=>{const [a,b]=bend(u,y,l);return f(u,a,b>0?b*e:b);});}),...c,(sec[0][0]<sec.at(-1)[0])!==(f===rear||f===stern));
  const pill=(f,x0,x1,y0,y1,c,l,rim,q=.010)=>blob(f,[[x0,y0+q,y1-q],[x0+q,y0,y1],[x1-q,y0,y1],[x1,y0+q,y1-q]],...c,l,{n:close?8:4,across:close?3:2,r0:q,r1:q,rim:hi&&rim?rim:null});
  twin(()=>{
   // ---- nose: one long dark mouth under the lip, two half-moon lamps a side, a red bar between; a black bumper hangs below ----
   blob(prow,[[-.02,.500,.700],[.640,.500,.700],[.730,.510,.694],[.760,.540,.670]],coal,grille,.006,{n:close?12:6,across:close?5:3,r0:0,r1:.030,rim:!hi?null:[.016,paint,PAINT,.026]});
   blob(prow,[[-.02,.545,.660],[.330,.545,.660],[.352,.560,.645]],[.34,.012,.012],gloss,.018,{n:close?8:4,across:4,r0:0,r1:.016});
   if(hi)for(const y of close?[.574,.602,.630]:[.60])line(prow,[[0,y],[.340,y]],.0044,deep,seal,.022);
   for(const [x,k] of [[.450,-1],[.610,1]]){
    // (a lamp straight on its outer side)
    const D0=[[-.052,.600],[-.052,.640],[-.040,.654],[.012,.654],[.046,.634],[.058,.600],[.046,.566],[.012,.546],[-.040,.546],[-.052,.560],[-.052,.600]].map(([u,y])=>[x+k*u,y]);
    grid(g,(hi?dense(D0,.03):D0).map(([a,b])=>[0,.5,.86,1].filter((_,i)=>hi||i%3===0).map(q=>prow(x+(a-x)*q,.600+(b-.600)*q,.020+.010*(1-q*q)))),clear,LENS,k<0);
    if(hi)line(prow,dense(D0,.03),.0075,...chrome,.022);}
   beam(prow,0,.800,close?[[.322,.010],[.330,.058],[.350,.074],[.392,.074],[.410,.060],[.418,.010]]:[[.322,.010],[.350,.070],[.418,.010]],[coal,satin]);
   if(hi)blob(prow,[[.350,.350,.390],[.366,.340,.400],[.560,.340,.400],[.576,.350,.390]],deep,grille,.076,{n:6,across:3,r0:.008,r1:.008});
   // ---- tail: a red band across under the lip, a deep bumper in the body's colour, a dark number box, two pipes ----
   blob(stern,[[-.02,.840,.990],[.700,.840,.990],[.770,.850,.984],[.790,.880,.960]],ink,gloss,.004,{n,across:4,r0:0,r1:.026,rim:!hi?null:[.012,paint,PAINT,.018]});
   blob(stern,[[-.02,.868,.962],[.690,.868,.962],[.745,.880,.952]],ruby,LIGHT,.012,{n,across:4,r0:0,r1:.020});
   if(hi)for(const y of [.892,.915,.938])line(stern,[[0,y],[.735,y]],.0036,[.30,.010,.010],satin,.016);
   if(hi)blob(stern,[[-.180,.560,.690],[-.168,.552,.698],[.168,.552,.698],[.180,.560,.690]],ink,satin,.003,{n:close?8:4,across:3,r0:.006,r1:.006,rim:[.008,shut,PAINT,.012]});
   beam(stern,0,.800,close?[[.460,.006],[.470,.046],[.500,.062],[.530,.050],[.540,.006]]:[[.460,.006],[.500,.060],[.540,.006]],[paint,PAINT]);
   if(hi)for(const x of [.300,.420])drum([x,.330,4.300],'z',[[.0005,-.40],[.036,-.40],[.036,.10],[.044,.104],[.044,.150],[.032,.154],[.028,.09],[.0005,.08]],...(hi?[[.10,.10,.11],satin]:chrome),close?16:8);
   if(far)return;
   // ---- lid of the bay, wipers, a boot lid's line, a duct each side of the hill ----
   line(bonnet,[...(hi?[[.120,0],[.120,.560]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.150,LID-.035,t);return [d,EDGE(d)+.006];}),[LID,.600],[LID+.004,0]],.0062,deep,seal,.004);
   if(hi)rod([[.50,bonnet(1.45,.5)[1]+.016,1.450],[.10,bonnet(1.47,.1)[1]+.018,1.480]],.0060,ink,satin,5);
   if(hi)line(bonnet,dense([[3.760,.600],[4.240,.620],[4.300,.560],[4.300,0]],.12),.0044,shut,seal,.004);
   // ---- flank: the door and its handle, the fold of the haunch behind it, a black foot ----
   if(hi)line(side,dense(SEAM,close?.10:.18),.0050,shut,seal,.004);
   if(hi)line(side,dense([[2.910,.940],[2.930,.760],[2.900,.560],[2.810,.360]],.08),.0040,shut,seal,.003);
   if(hi)blob(side,[[2.560,.800,.822],[2.572,.796,.826],[2.690,.800,.830],[2.702,.806,.826]],...chrome,.012,{n:7,across:3,r0:.008,r1:.008});
   line(side,range(close?12:5,t=>[mix(1.090,2.900,t),.266]),.0140,ink,satin,.006);
   // ---- a leather strap over the wing with a pouch on it: buckle on top, flap, two studs, the tail of the strap below ----
   {const T=[[1.262,.330],[1.262,.900]],W=.040,hide=C(.48,.04,.14),tan=[.105,.078,.052],dark=[.060,.044,.030],strap=(y0,y1,w,l,c)=>grid(g,range(close?9:4,t=>{const y=mix(y0,y1,t);return [[-w,-.004],[-w,l],[w,l],[w,-.004]].map(([o,q])=>side(1.262+o,y,q));}),c,hide);
    strap(.300,.885,W,.012,tan);
    grid(g,range(close?10:4,t=>{const x=mix(.905,EDGE(1.26)+.030,t);return [[-W,-.004],[-W,.013],[W,.013],[W,-.004]].map(([o,q])=>bonnet(1.262+o,x,q));}),tan,hide,true);
    grid(g,range(4,t=>[[-W,-.004],[-W,.013],[W,.013],[W,-.004]].map(([o,q])=>{const a=side(1.262+o,.885,q),b=bonnet(1.262+o,.905,q);return a.map((v,i)=>mix(v,b[i],t));})),tan,hide);
    const p=side(1.262,.620),pouch=(d0,d1,y0,y1,l,c,r=.35)=>g.loft([[d0,.90],[d0+.012,1],[d1-.012,1],[d1,.90]].map(([d,k])=>({x:p[0]-.02+l/2,z:dz(d),w:l+.04,bot:mix(y0,y1,.5)-(y1-y0)/2*k,top:mix(y0,y1,.5)+(y1-y0)/2*k,e:4})),{seg:close?14:8,sub:1,c,m:hide});
    pouch(1.140,1.384,.490,.705,.050,tan);if(hi){pouch(1.132,1.392,.622,.722,.060,dark);for(const d of [1.200,1.324])drum([p[0]+.044,.644,d],'x',[[.0005,.012],[.012,.010],[.014,0]],[.62,.46,.18],METAL,close?12:6);
     const b=bonnet(1.262,.820,.018);rod([[.775,b[1]+.020,1.212],[.865,b[1]-.004,1.212],[.865,b[1]-.004,1.312],[.775,b[1]+.020,1.312],[.775,b[1]+.020,1.212]],.0085,[.62,.46,.18],METAL,close?6:4);}}
   if(hi){rod([[.750,.980,1.720],[.850,1.004,1.710]],.012,ink,satin);g.loft([[-.050,.30],[-.030,.82],[.016,1],[.034,.80]].map(([v,k])=>({z:dz(1.700+v),x:.905,w:.150*k,top:1.036+.044*k,bot:1.036-.044*k,e:2.6})),{seg:close?16:8,sub:close?2:1,c:paint,m:PAINT});}
   // ---- a dark line round the side glass ----
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.022,b=d=>.972+.030*smooth((d-2.2)/.6);
    if(hi)line(P,[[1.690,b(1.69)],[1.860,1.060],...range(close?7:3,t=>{const d=mix(2.04,2.660,t);return [d,T(d)-(d<2.1?.012:0)];}),[2.780,T(2.78)-.020],[2.840,1.150],[2.830,1.060],[2.760,b(2.76)],[2.300,b(2.3)],[1.690,b(1.69)]],.0080,ink,satin,.006);}
  });
  if(!far){box(0,.262,2.000,1.36,.030,1.60,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.66,r,d],[.66,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  // the edge of the roof comes down over the screen in a point, like a mask
  if(hi)twin(()=>grid(g,range(close?10:5,t=>[0,.5,1].map(k=>{const v=.500*t,q=screen(0,.996-.200*k*(1-t)**1.25,v);return [q[0],q[1]+.005,q[2]];})),paint,PAINT));
  if(hero)tag(ctx,.625,stern(0,.625,.010)[2],1,'STAR 16',[.012,.012,.013],[.86,.86,.84],.260,.074);
 },
 };
}

export function openers16j(kit,api){
 return {
 // Game addition: the casting's lid is solid.
 patriot:coupeBay(kit,api,{LID,EDGE,half:.600,high:.900,lip:9,D:.000,Y:-.030,start:.180,shelf:-.060}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES16J,wheels:WHEELS16J,features:features16j,openers:openers16j};
