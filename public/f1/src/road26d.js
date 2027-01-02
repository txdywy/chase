// Three more of the 2026 Red Line Club releases, in the form of road26.js: a wide-bodied muscle coupe with
// a parachute, a two-tone pick-up a finger's breadth off the road, and an open roadster with its pipes
// along the sills. From the maker's photographs; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=4';
import {wide} from './roadmopar.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
// The scoop on the coupe's bonnet, and the half width of the roadster's cockpit.
const LIDW=d=>mix(.690,.775,smooth((d-.16)/.55)),SCOOP=(d,x)=>.080*smooth((d-.345)/.050)*(1-smooth((d-1.06)/.26))*(1-smooth((Math.abs(x)/LIDW(d)-.500)/.074));
const PIT=[1.66,2.60],pit=d=>.555*Math.sqrt(Math.max(.10,1-(Math.max(0,d-2.40)/.215)**2));

export const SHAPES26D={
 // Slab sides, a kick in the window line, flares bolted on over drag tyres; bonnet, roof and lip in black.
 demon:{
  front:.815,length:4.790,crown:-.070,fairing:.10,crisp:.012,clearance:.026,ownDoors:true,
  shoulder:[.085,.065],sill:.215,flare:[0,.5,.6],sidewall:[-.014,.004],
  body:[[0,.752,.735,.845],[.05,.782,.765,.872],[.18,.812,.796,.895],[.45,.842,.830,.915],[.82,.872,.862,.925],[1.2,.900,.886,.925],[1.5,.930,.912,.925],[2.0,.946,.926,.925],[2.6,.954,.936,.925],[2.86,.966,.950,.928],[3.06,1.004,.990,.935],
   [3.24,1.048,1.032,.942],[3.45,1.066,1.044,.945],[3.9,1.060,1.036,.942],[4.3,1.046,1.020,.925],[4.6,1.030,1.000,.895],[4.79,1.004,.970,.860]],
  nose:[[.215,.050],[.26,.022],[.284,.017],[.300,.015],[.380,.011],[.396,.010],[.47,0],[.545,.004],[.575,.014],[.588,.017],[.602,.019],[.655,.022],[.704,.026],[.720,.028]],
  relief(a,y,dir){const q=(v,u)=>smooth((y-v)/.012)*smooth((u-y)/.012);return dir<0?-.030*q(.590,.718)*smooth((.985-a)/.03)-.024*q(.286,.394)*smooth((.945-a)/.03):-.018*smooth((y-.764)/.014)*smooth((.900-y)/.014)*smooth((.99-a)/.03);},
  tail:[[.250,.190],[.33,.110],[.45,.030],[.52,.004],[.60,0],[.70,.010],[.78,.030],[.89,.040]],
  sweep:[.120,.075],
  roof:[[1.56,1.012],[1.72,1.118],[1.90,1.220],[2.06,1.292],[2.22,1.330],[2.70,0],[3.16,1.338],[3.32,1.312],[3.52,1.236],[3.74,1.146],[3.92,1.088]],pull:.080,
  cabin:{a:1.42,b:2.14,c:3.30,d:4.06,base:.760,roof:.570,door:2.90,quarter:3.350,crown:.036,round:.080,blend:.24,margin:[.930,.840],trim:.018,pillarless:true,cap:'#0b0c0e',frit:.900},
  lid:{start:.165,end:1.330,half:LIDW,c:'#0b0c0e',m:[.40,.10,.45]},
  seat:2.62,trimming:['#17181b','#c2186c',true],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){return yc+(yh-yc)*f*f+SCOOP(d,x)+.006*bump(x-.52,.05)*smooth((d-.2)/.2)*(1-smooth((d-1.1)/.2));},
  sideWidth(d,y,{w,t,axles}){
   const h=y-mix(.765,.845,smooth((d-.4)/2.6)),line=h>0?.012*Math.exp(-h/.10):.012*bump(h,.050);
   let o=0;axles.forEach(([a,r],k)=>{const q=Math.hypot(d-a,Math.max(0,y-r))-(r+.026),e=k?.112:.090;o=Math.max(o,(k?.072:.058)*smooth((e-q)/.042)*smooth(((k?.965:.800)-y)/.07));});
   const scallop=-.020*smooth((d-1.3)/.4)*(1-smooth((d-3.0)/.4))*bump(y-.52,.17);
   return Math.max(w-.006+line+scallop-.034*t**3,Math.min(w+o,1.002-.004*t));
  },
  stations:hero=>!hero?[]:[.426,.442,.460].flatMap(v=>[.815-v,.815+v]).concat([.462,.482,.502].flatMap(v=>[3.765-v,3.765+v])),
  hem:(d,open)=>Math.max(open,mix(0,.330,smooth((d-4.36)/.36))),floor:d=>mix(.210,.330,smooth((d-4.2)/.4)),
 },
 // Cab and bed in one pressing: straight sides with a ledge at the waist, everything above it in cream
 // but for the roof and the back of the cab (roadfinish.js), a flat cover over the bed.
 f100:{
  front:.650,length:4.690,fairing:.085,crisp:.010,clearance:.032,ownDoors:true,
  shoulder:[.055,.042],sill:.125,ledge:[.806,.793,.782,.771,.755,.735],flare:[0,.5,.6],sidewall:[.004,.004],
  arches:[[.352,.006,0,1],[.372,-.018,0,1]],
  body:[[0,.868,.858,.880],[.05,.896,.884,.896],[.20,.922,.908,.912],[.50,.940,.924,.924],[.90,.952,.934,.930],[1.17,.958,.940,.932],[1.6,.960,.942,.934],[2.5,.964,.948,.936],[3.5,.970,.958,.936],[4.3,.976,.964,.930],[4.60,.974,.960,.920],[4.690,.950,.938,.908]],
  nose:[[.130,.085],[.18,.060],[.40,.052],[.740,.044],[.772,.040],[.796,.006],[.812,0],[.838,.004]],
  tail:[[.130,.075],[.18,.040],[.25,.014],[.40,.006],[.60,0],[.80,0],[.90,.008]],
  sweep:[.045,.030],
  roof:[[1.38,1.060],[1.48,1.186],[1.57,1.300],[1.645,1.366],[1.76,1.394],[2.1,0],[2.40,1.392],[2.465,1.362],[2.53,1.17]],pull:.036,
  cabin:{a:1.290,b:1.700,c:2.460,d:2.585,base:.740,roof:.645,door:2.180,quarter:2.330,crown:.032,round:.040,blend:.18,margin:[.930,.86],trim:.016,drop:.035,header:.072,pillarless:true,frit:.900,pull:[.110,.060,-.010,-.010]},
  seat:2.05,trimming:['#1d7f96','#e6ddc4',true],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   const lid=smooth((d-.05)/.16)*(1-smooth((d-1.02)/.12));
   return yc+(yh-yc)*f*f+.014*lid*(1-smooth((x-.40)/.10))-.006*lid*bump(x-.56,.05);
  },
  sideWidth(d,y,{w,t,axles}){
   // the ledge: the upper body stands back a hand's breadth from the wings below
   const k=smooth((.792-y)/.022),roll=.012*bump(y-.752,.022);
   let o=0;axles.forEach(([a,r],j)=>{const q=Math.hypot((d-a)/1.06,Math.max(0,y-r))-(j?.372:.352);o=Math.max(o,.022*bump(q-.030,.045));});
   return w+(k*(.034+roll)-.018*smooth((y-.82)/.12))+k*(-.012*bump(y-.655,.060)-.030*smooth((.36-y)/.24))+o*k*smooth((.74-y)/.06);
  },
 },
 // Round wings over fat tyres, a mouth in a tapering nose, no roof: the cockpit is a well in the deck.
 cobra:{
  front:.580,length:3.800,fairing:.13,crisp:.020,clearance:.034,ownDoors:true,valley:true,eye:.20,
  shoulder:[.17,.13],sill:.190,flare:[0,.5,.6],
  shoulderAt:d=>{const e=smooth(d/.30)*smooth((3.80-d)/.30),m=smooth((d-1.2)/.4)*(1-smooth((d-2.35)/.35));return [mix(.120,mix(.200,.115,m),e),mix(.080,mix(.165,.090,m),e)];},
  body:[[0,.600,.575,.640],[.08,.648,.640,.705],[.25,.715,.735,.775],[.58,.790,.806,.808],[.90,.845,.806,.775],[1.2,.880,.806,.750],[1.5,.898,.810,.742],[1.66,.892,.812,.742],[1.95,.846,.814,.745],[2.35,.850,.822,.762],[2.60,.892,.850,.800],
   [2.866,.914,.872,.838],[3.15,.898,.854,.822],[3.40,.838,.790,.760],[3.60,.752,.712,.680],[3.73,.670,.640,.605],[3.80,.610,.585,.550]],
  nose:[[.215,.130],[.25,.070],[.31,.022],[.38,.004],[.45,0],[.52,.012],[.56,.030]],
  tail:[[.270,.110],[.32,.045],[.40,.010],[.47,0],[.54,.012],[.58,.030]],
  sweep:[.200,.190],
  cabin:{open:{foot:[1.560,.600],top:[1.880,.548,1.196],bow:.120},a:1.560,b:1.880,c:2.60,d:2.61,base:.555,roof:.548,door:2.30,quarter:2.60,frit:.5},
  lid:{open:.270,start:PIT[0],end:PIT[1],half:pit,c:'#000000',m:[.8,0,0]},
  seat:2.36,trimming:['#141518','#2a2c31',true],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){return yc+(yh-yc)*f-.012*Math.sin(t*Math.PI)**2*(1-smooth((d-1.3)/.3));},
  sideWidth(d,y,{w,t,axles}){
   let o=0;axles.forEach(([a,r],k)=>{const q=Math.hypot(d-a,Math.max(0,y-r))-(r+.034);o=Math.max(o,.026*smooth((.16-q)/.16));});
   return w+.004+.022*Math.sin(Math.PI*Math.min(1,t*1.15))*(1-smooth((Math.abs(d-1.7)-.3)/.5))-.050*t**2.4+o;
  },
  hem:(d,open)=>Math.max(open,mix(.300,0,smooth((d-.02)/.22)),mix(0,.290,smooth((d-3.24)/.40))),floor:d=>mix(.200,.290,smooth((d-3.2)/.4)),
 },
};
export const WHEELS26D={
 demon:{count:5,width:.0135,lip:.013,twist:0,split:.150,caliper:'#7a1420',dish:.020,taper:[1.0,.92,1.0,1.3]},
 f100:{count:5,lip:.012,holes:[.146,.0215,1.55],caliper:'#33363a',dish:.012,polished:true,hub:true,wall:[.040,.018]},
 cobra:{count:10,width:.0125,lip:.018,twist:0,caliper:'#33363a',dish:.052,polished:true,hub:true,taper:[1.0,.88,.95,1.5]},
};

export function features26d(kit){
 const {C,GLASS,LIGHT,LENS,CHROME,METAL,black,dark,amber,grey,steel,red,smoke,glass,rubber,enamel,grille,seal,range,tint,grid,pair,lin}=kit;
 const {letters,spin,turned,shop,stud}=clubTools(kit),{dense,ringOf,blade}=forms26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),bright=[.62,.65,.68],deep=[.004,.005,.007],ink=[.010,.011,.013],scarlet=[.42,.010,.012];
 const plated=[.52,.53,.54],silver=C(.34,.55,.35),hide=C(.55,.03,.05),yellow=[.86,.66,.05];
 const mirror=(ctx,m,w,h,c,mat,foot,e=3)=>{
  const {g,dz,close,hi}=ctx;
  shop(ctx).rod([foot,[m[0]-w*.42,m[1]-h*.5,m[2]+.01]],.018,black,rubber);
  g.loft([[-.080,.35,.42],[-.050,.82,.84],[-.005,.98,1],[.036,1,1],[.043,.93,.90]].map(([v,a,b])=>({z:dz(m[2]+v),x:m[0],w:w*a,top:m[1]+h*b,bot:m[1]-h*b*.92,e})),{seg:close?20:8,sub:close?3:1,c,m:mat});
  if(hi)grid(g,[-1,1].map(q=>[-1,1].map(k=>[m[0]+q*w*.42,m[1]+k*h*.74,dz(m[2]+.0445)])),bright,CHROME);
 };
 // Raised letters round the upper half of each tyre, turning with it.
 const branded=(ctx,k,text,r,h,arc)=>{
  const {g,G}=ctx,z=k?G.zr:G.zf,R=k?G.rR:G.rF,x=(k?G.trackR:G.trackF)/2+(k?G.wR:G.wF)/2;
  for(const s of [-1,1]){
   const v=g.n;
   letters(g,(u,y,l)=>{const a=u/r;return [s*(x+.0035+l),R+(r+y)*Math.cos(a),z-s*(r+y)*Math.sin(a)];},text,0,0,arc,h,[.86,.86,.83],seal,{lift:.002,pen:.20,gap:1.25});
   for(let i=v;i<g.n;i++){const o=i*17;g.v[o+13]=s*(k?G.trackR:G.trackF)/2;g.v[o+14]=R;g.v[o+15]=z;g.v[o+16]=k?1:2;}
  }
 };
 // A number plate standing at z, read from ahead (f = -1) or behind (1).
 const tag=(ctx,y,z,f,text,c=[.02,.02,.022],t=yellow,w=.270,h=.118)=>{
  const {g,hi}=ctx;g.box(0,y,z,w,h,.012,c,enamel);
  if(hi)letters(g,(x,v,l)=>[x*f,y-.008+v,z+f*(.008+l)],text,0,0,w*.84,h*.50,t,enamel,{pen:.2,lift:.004});
 };

 return {
 demon(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,dz,band,patch,line,twin,blob,prow,stern,B}=ctx,{rod,drum,box,lamp}=shop(ctx);
  const shut=tint(paint,.15),soft=tint(paint,.45);
  wide(ctx,kit);
  twin(()=>{
   // The slot from corner to corner with two ringed lamps at each end, and the mouth below.
   blob(prow,[[-.02,.614,.708],[.490,.614,.708],[.530,.602,.710],[.770,.602,.710],[.838,.612,.702]],deep,grille,.004,{n:26,across:4,r0:0,r1:.030,rim:[.006,ink,satin,.006]});
   if(hi)blob(prow,[[.520,.603,.709],[.770,.603,.709],[.830,.614,.700]],ink,gloss,.006,{n:12,across:3,r0:.018,r1:.028});
   if(hi)for(let j=0;j<(close?5:2);j++)band(front,0,.500,.612+j*(close?.021:.045),.618+j*(close?.021:.045),grey,satin,.010,8);
   if(hero)for(let j=0;j<20;j++)band(front,.012+j*.025,.016+j*.025,.617,.706,dark,satin,.009,1);
   for(const [x,r,c] of [[.590,.052,[.40,.56,.78]],[.745,.052,[.70,.72,.74]]]){
    const p=front(x,.654,0);lamp([x,.654,p[2]-dz(0)+.004],[.10,.02,-1],r,{ring:dark,ringM:satin,c:[.10,.12,.15],out:.016,bucket:.05});
    if(hi){const at=turned([x,.654,p[2]-.004],[.10,.02,-1]);spin(g,at,[[r*.86,.010],[r*.80,.020],[r*.62,.021],[r*.56,.014]],close?26:12,c,LENS);if(close)spin(g,at,[[r*.36,.014],[r*.28,.022],[.0005,.024]],16,bright,CHROME);}
   }
   blob(front,[[-.02,.284,.394],[.520,.284,.394],[.575,.300,.386]],deep,grille,.004,{n:18,across:4,r0:0,r1:.020,rim:[.007,soft,PAINT,.006]});
   if(hi)for(let j=0;j<(close?4:2);j++)band(front,0,.530,.303+j*(close?.024:.05),.309+j*(close?.024:.05),grey,satin,.010,8);
   blob(prow,[[.640,.290,.388],[.80,.296,.392],[.840,.306,.386]],deep,grille,.004,{n:10,across:4,r0:.012,r1:.020,rim:[.006,soft,PAINT,.006]});
   if(hi)band(side,.215,.330,.372,.392,[.55,.20,.02],LENS,.006,3);
   // Splitter: a black shelf that runs round to the wheel.
   grid(g,range(hero?30:close?16:hi?8:3,t=>{const u=1.16*t,k=smooth((1.20-u)/.12);return [[.232,.000],[.214,.030*k],[.206,.064*k],[.186,.068*k],[.180,.040*k],[.186,-.03]].map(([y,l])=>prow(u,y,l));}),ink,satin,true);
   if(far)return;
   line(prow,dense([[0,.566],[.90,.560]]),.0030,shut,seal,.003);line(prow,dense([[0,.428],[.86,.420]]),.0028,shut,seal,.003);
   const door=[[1.545,.880],[1.470,.800],[1.440,.690],[1.448,.500],[1.485,.250],[2.850,.258],[2.900,.430],[2.915,.700],[2.900,.930]];
   if(hi)line(side,close?dense(door,.12):door,.0042,shut,seal,.003);
   patch(side,[[2.690,.850,.862],[2.710,.836,.876],[2.835,.836,.876],[2.852,.848,.864]],paint,PAINT,.014,3,3);
   if(hi)line(side,[[2.700,.830],[2.845,.830]],.0060,deep,seal,.004);
   // The cut between wing and bumper, down to the flare.
   if(hi)line(side,[[.175,.775],[.225,.640],[.285,.505],[.390,.485]],.0042,shut,seal,.003);
   // The bumper cut at the tail and its return to the arch.
   line(side,[[4.555,.965],[4.548,.800],[4.560,.640],[4.600,.590],[4.780,.575]],.0036,shut,seal,.003);
   if(hi)line(side,[[1.30,.300],[1.46,.262]],.003,shut,seal,.003);
   if(close){const o=[1.340,.690];spin(g,(r,h,a)=>side(o[0]+r*Math.cos(a),o[1]+r*Math.sin(a),h),[[.036,.002],[.034,.006],[.0005,.007]],14,ink,gloss);
    line(side,[[o[0]-.018,o[1]+.020],[o[0]-.002,o[1]-.016],[o[0]+.020,o[1]+.022]],.005,steel,CHROME,.010);}
   mirror(ctx,[.925,.990,1.760],.140,.062,paint,PAINT,[.800,.930,1.790]);
   // The scoop's mouth, bonnet pins, wipers' cowl.
   blob((x,y,l)=>[x,y,dz(.372-l-(.918-y)*.45)],[[-.02,.850,.900],[.300,.848,.898],[.330,.854,.892]],deep,grille,.012,{n:14,across:3,r0:0,r1:.016,rim:[.005,dark,satin,.014]});
   if(close)for(const [d,x] of [[.250,.560]])stud(g,(a,b,l)=>bonnet(d+a,x+b,l),0,0,.017,steel,CHROME,12);
   if(hi)for(let j=0;j<2;j++)line(bonnet,[[1.352+j*.018,.02],[1.352+j*.018,.62]],.0050,black,seal,.004);
  });
  // Lip across the tail.
  const n=far?4:hero?30:close?18:10,edge=x=>{const k=(Math.abs(x)/.850)**4;return [-.060*k,-.040*k];};
  grid(g,range(n,t=>{const x=mix(-.850,.850,t),[o,h]=edge(x);return [[4.530,1.030],[4.590,1.058],[4.720,1.086],[4.800,1.108],[4.812,1.098],[4.770,1.052],[4.700,1.006]].map(([d,y])=>[x,y+h,dz(d+o)]);}),ink,satin);
  for(const s of [-1,1]){const [o,h]=edge(.850),P=[[4.530,1.030],[4.590,1.058],[4.720,1.086],[4.800,1.108],[4.812,1.098],[4.770,1.052],[4.700,1.006]];grid(g,P.map(([d,y])=>[[s*.850,y+h,dz(d+o)],[s*.838,1.030+h,dz(4.68+o)]]),ink,satin,s<0);}
  twin(()=>{
   // Tail lamps: one bar from side to side in a black frame.
   blob(stern,[[-.02,.758,.905],[.780,.762,.905],[.870,.776,.892]],ink,gloss,.004,{n:22,across:4,r0:0,r1:.030,rim:[.006,shut,PAINT,.004]});
   for(const [a,b] of [[.110,.486],[.500,.836]]){
    blob(stern,[[a,.792,.874],[b,.794,.873]],[.44,.008,.014],LIGHT,.010,{n:12,across:3,r0:.010,r1:.014});
    if(hi)blob(stern,[[a+.018,.816,.848],[b-.018,.817,.848]],[.66,.42,.42],LENS,.014,{n:10,across:2,r0:.008,r1:.008});
   }
   blob(stern,[[-.02,.300,.505],[.250,.300,.505],[.330,.290,.440],[.740,.300,.425],[.860,.330,.400]],ink,satin,.006,{n:26,across:4,r0:0,r1:.030,rim:[.006,shut,PAINT,.005]});
   if(hi)blob(stern,[[.480,.448,.470],[.640,.448,.470]],red,LENS,.006,{n:8,across:2,r0:.008,r1:.008});
   if(!far){
    // squared-off tailpipes
    const z=4.735;for(const [w,h,c,m,d,b] of [[.150,.070,steel,METAL,z,.16],[.124,.046,black,grille,z+.003,.02]])g.loft([-b,0].map(v=>({z:dz(d+v),x:.575,w,top:.318+h/2,bot:.318-h/2,e:5})),{seg:close?24:10,sub:1,c,m});
    for(const x of [.12,.30])box(x,.262,4.64,.012,.075,.20,ink,satin);
   }
  });
  if(!far){
   tag(ctx,.438,rear(0,.44,0)[2]+.018,1,'IMP 170');
   // The parachute: a laced black pack on a bracket, its silver strap looping down.
   const px=.035,pz=4.905;
   rod([[px-.03,.560,4.79],[px-.03,.900,pz-.02]],.024,ink,satin,close?8:5);
   g.loft([[-.085,.205,.895,1.080],[-.062,.255,.870,1.108],[.035,.262,.858,1.112],[.066,.225,.880,1.088],[.074,.080,.960,1.010]].map(([v,w,b,t])=>({z:dz(pz+v),x:px,w,bot:b,top:t,e:4.2})),{seg:close?26:10,sub:close?2:1,c:ink,m:hide});
   if(close){for(let j=0;j<10;j++){const a=j*Math.PI/5;rod([[px+.012*Math.cos(a),.985+.012*Math.sin(a),pz+.080],[px+.108*Math.cos(a),.985+.098*Math.sin(a),pz+.060]],.0050,grey,hide,5);}drum([px,.985,pz+.074],'z',[[.022,0],[.018,.010],[.0005,.012]],dark,satin,12);}
   const strap=[[px+.075,.880,pz+.020],[px+.120,.780,pz+.052],[px+.115,.660,pz+.058],[px+.060,.575,pz+.020],[px,.548,pz-.050]];
   rod(hi?range(12,t=>{const u=t*4,i=Math.min(3,Math.floor(u)),f=smooth(u-i);return strap[i].map((v,k)=>mix(v,strap[i+1][k],mix(u-i,f,.35)));}):strap,.022,[.60,.61,.63],silver,close?8:5);
  }
  if(close){
   // The hoop behind the front seats, in the body colour, and the driver's harness.
   const bar=pts=>rod(pts,.022,paint,PAINT,hero?10:6),d=2.86;
   bar([[-.60,.86,d],[-.560,1.10,d],[-.470,1.225,d],[.470,1.225,d],[.560,1.10,d],[.60,.86,d]]);bar([[-.57,1.00,d],[.57,1.00,d]]);bar([[-.50,1.000,d],[.42,1.215,d]]);
  }
 },
 f100(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,dz,band,patch,line,twin,blob,prow,stern,pane}=ctx,{rod,drum,box,lamp}=shop(ctx);
  const shut=tint(paint,.15),soft=tint(paint,.45),trim=close?steel:grey,cream=[.80,.74,.60];
  twin(()=>{
   // Silver mask: lamps at its ends, three bars between them, slots above.
   blob(front,[[-.02,.400,.660],[.800,.400,.660],[.850,.412,.650]],plated,silver,.010,{n:18,across:4,r0:0,r1:.030,rim:[.006,shut,PAINT,.008]});
   blob(front,[[-.02,.438,.628],[.520,.438,.628],[.560,.448,.618]],deep,grille,.012,{n:12,across:3,r0:0,r1:.014});
   for(let j=0;j<3;j++)blob(front,[[-.02,.450+j*.062,.482+j*.062],[.580,.450+j*.062,.482+j*.062]],plated,silver,.030,{n:8,across:3,r0:0,r1:.006});
   if(close)for(const x of [.120,.300,.470])band(front,x,x+.010,.442,.624,plated,silver,.024,1,3);
   const p=front(.700,.530,0);lamp([.700,.530,p[2]-dz(0)-.004],[.02,.01,-1],.092,{ring:trim,c:[.72,.74,.76],out:.026,bucket:.03});
   if(hero){const at=turned([.700,.530,p[2]-.004],[.02,.01,-1]);for(let j=-4;j<5;j++)grid(g,range(6,t=>[-1,1].map(k=>{const u=j*.018+k*.0012,v=mix(-1,1,t)*Math.sqrt(Math.max(0,.080**2-u*u)),q=Math.hypot(u,v);return at(q,.0290-.014*(q/.09)**2,Math.atan2(v,u));})),bright,LENS);}
   if(hi)for(const x of [.10,.34,.58])blob(front,[[x-.055,.694,.712],[x+.055,.694,.712]],deep,grille,.004,{n:6,across:2,r0:.008,r1:.008});
   // Deep bumper with its corners turned back, in the same silver.
   const sec=far?[[.120,0],[.215,.075],[.330,0]]:[[.118,-.02],[.124,.050],[.150,.068],[.225,.074],[.300,.068],[.326,.050],[.332,-.02]];
   blade(ctx,prow,0,sec,plated,silver,{end:.965,tuck:.0});
   if(far)return;
   // Shut lines: the clamshell bonnet, doors to the sill, a bright line along the ledge.
   line(side,[[1.170,.795],[1.170,.910]],.0050,deep,seal,.004);line(bonnet,[[1.170,0],[1.170,.86]],.0046,deep,seal,.003);
   line(prow,dense([[0,.786],[1.0,.786]]),.0060,deep,seal,.004);line(side,dense([[.05,.792],[1.170,.792]],hero?.1:.3),.0050,deep,seal,.004);
   const door=[[1.435,.780],[1.435,.140],[2.390,.140],[2.390,.780]];
   if(hi)line(side,dense(door,.16),.0055,shut,seal,.003);
   if(hi)line(side,dense([[1.19,.786],[4.60,.786]],hero?.12:.4),.0030,trim,CHROME,.006);
   patch(side,[[2.235,.846,.858],[2.250,.838,.866],[2.355,.838,.866],[2.368,.846,.858]],trim,CHROME,.016,3,3);
   line(bonnet,[[2.640,0],[2.640,.86]],.0036,shut,seal,.003);
   // Spear on the side of the bonnet: red script in a chrome loop.
   if(hi)line(side,[[.62,.850],[.70,.868],[1.03,.868],[1.03,.832],[.70,.832],[.62,.850]],.0042,trim,CHROME,.010);
   // A quarter-light in the front of the door glass, chrome gutter over the window.
   const P=(d,y,l)=>{const q=pane(d,y);return [q[0]+l,q[1],q[2]];};
   if(close){line(P,[[1.735,.975],[1.735,1.300]],.010,steel,CHROME,.008);}
   // The bed: a fold round the cover, housings at the corners with tall red lamps.
   if(hi)line(bonnet,[[2.700,0],[2.700,.80],[4.58,.80],[4.58,0]],.0040,tint(paint,.6),seal,.003);
   blob((x,y,l)=>stern(x,y,l),[[.846,.690,.900],[.868,.672,.916],[.892,.676,.912],[.908,.690,.898]],[.52,.030,.012],LIGHT,.014,{n:12,across:5,r0:.014,r1:.014,rim:[.004,trim,CHROME,.013]});
   // Tailgate: a panel let in between them, its edges rolled.
   line(rear,[[0,.395],[.700,.395],[.742,.420],[.742,.905],[0,.905]],.0070,shut,seal,.004);
   if(hi)line(rear,[[0,.415],[.705,.415],[.722,.435],[.722,.885],[0,.885]],.0040,soft,PAINT,.006);
   if(hi)for(const y of [.540,.460])drum([.800,y,4.692],'z',[[.018,-.02],[.018,.012],[.0005,.014]],trim,CHROME,10);
   drum([.40,.200,4.52],'z',[[.030,-.30],[.030,.05],[.024,.05],[.024,-.02]],steel,METAL,hi?14:6);
  });
  if(!far){
   if(hi)for(const [i,ch] of [...'CHASE'].entries())letters(g,(x,y,l)=>rear(x,y,l),ch,-.560+i*.280,.655,.115,.255,[.84,.84,.80],enamel,{lift:.007,pen:.19});
   tag(ctx,.225,prow(0,.225,.074)[2]-.012,-1,'LOW 62');tag(ctx,.300,rear(0,.30,0)[2]+.016,1,'LOW 62');
   if(hi)for(const s of [-1,1])letters(g,(x,y,l)=>{const p=side(s>0?1.66-x-.0:x,y,l);return [s*p[0],p[1],p[2]];},'SLIPPER',.830,.850,.270,.026,scarlet,enamel,{lift:.007,pen:.22});
   if(close){const at=turned([0,.850,front(0,.85,0)[2]-.006],[0,.25,-1]);spin(g,at,[[.050,0],[.046,.008],[.0005,.012]],18,trim,CHROME);spin(g,at,[[.036,.010],[.0005,.0145]],14,scarlet,enamel);}
  }
  // Chassis rails and tie bars under the sills, seen through the arches.
  if(close)twin(()=>{rod([[.52,.130,.30],[.52,.130,4.45]],.022,steel,CHROME,6);rod([[.50,.150,3.05],[.55,.300,3.54]],.016,steel,CHROME,6);});
 },
 cobra(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,dz,band,patch,line,twin,blob,prow,stern,screen}=ctx,{rod,drum,box,lamp,tip}=shop(ctx);
  const shut=tint(paint,.15),soft=tint(paint,.45),trim=close?steel:grey,wood=[.46,.17,.030];
  twin(()=>{
   // The mouth: a wide oval with a rolled lip, slats inside; a slot under it for the oil cooler.
   const oval=(a,cy,b,e=2.3)=>[-.02,...range(9,t=>a*Math.sin(t*Math.PI/2)).slice(1)].map(x=>{const h=b*Math.max(.02,1-Math.abs(x/a)**e)**(1/e);return [x,cy-h,cy+h];});
   blob(front,oval(.292,.452,.088),deep,grille,.004,{n:22,across:5,r0:0,r1:0,rim:[.013,soft,PAINT,.004]});
   if(hi)for(let j=0;j<(close?8:3);j++){const y=.388+j*(close?.0185:.055),w=.284*(1-Math.abs((y-.452)/.090)**2.3)**(1/2.3);band(front,0,w*.96,y,y+.0045,grey,satin,.009,6);}
   blob(front,oval(.200,.300,.032,3.2),deep,grille,.004,{n:14,across:3,r0:0,r1:0,rim:[.007,soft,PAINT,.004]});
   // Lamps at the tips of the wings, amber ones below, chrome overriders on their stalks.
   lamp([.560,.578,.150],[.12,.10,-1],.090,{ring:trim,c:[.76,.77,.78],out:.030,bucket:.09,shell:paint});
   if(hero){const at=turned([.560,.578,dz(.150)],[.12,.10,-1]);for(let j=-4;j<5;j++)grid(g,range(6,t=>[-1,1].map(k=>{const u=j*.018+k*.0012,v=mix(-1,1,t)*Math.sqrt(Math.max(0,.080**2-u*u)),q=Math.hypot(u,v);return at(q,.0335-.018*(q/.09)**2,Math.atan2(v,u));})),bright,LENS);}
   lamp([.580,.395,.075],[.20,.0,-1],.036,{ring:trim,c:[.78,.27,.03],out:.022,bucket:.05});
   for(const [x,y,z0,f] of [[.395,.335,-.020,-1],[.430,.375,3.815,1]]){
    if(far){box(x,y-.03,z0+f*.015,.045,.22,.05,steel,METAL);continue;}
    g.tube([[0,-.150,-.012],[0,-.110,.022],[0,-.02,.042],[0,.070,.038],[0,.105,.010]].map(([a,b,c])=>[x+a,y+b,dz(z0+f*c)]),.025,.024,{sides:close?10:6,c:steel,m:CHROME,up:[1,0,0]});
    rod([[x,y-.01,z0+f*.03],[x*.97,y-.01,z0-f*.10]],.018,steel,CHROME,6);
   }
   // Pipes: four stubs out of the wing into a fat silencer along the sill, a turned-out end.
   const X=.792;
   drum([X,.205,1.720],'z',far?[[.050,-.38],[.050,.62]]:[[.0005,-.560],[.030,-.555],[.036,-.480],[.052,-.440],[.052,.180],[.036,.205],[.036,.250],[.056,.285],[.056,.440],[.034,.470],[.034,.690],[.026,.690],[.026,.640]],steel,CHROME,hero?22:close?14:8);
   if(!far)drum([X,.205,2.404],'z',[[.027,0],[.0005,-.001]],black,grille,12);
   if(hi)for(let j=0;j<(close?4:2);j++)rod([[.700,.330-j*.006,1.060+j*.030],[X-.022,.335-j*.010,1.110+j*.030],[X-.004,.290-j*.018,1.180+j*.020],[X,.220,1.270+j*.012]],.022,steel,CHROME,close?8:5);
   if(hi)for(const d of [2.04,2.30])box(X-.030,.262,d,.080,.018,.040,steel,CHROME);
   if(far)return;
   // Side vent with four slanting blades, and a small enamel plate over it.
   blob((d,y,l)=>side(d,y,l),[[1.060,.452,.560],[1.110,.440,.572],[1.300,.440,.572],[1.340,.452,.560]],deep,grille,.004,{n:12,across:4,r0:.02,r1:.02,rim:[.005,shut,PAINT,.005]});
   if(hi)for(let j=0;j<(close?5:3);j++){const d=1.092+j*(close?.050:.09);line(side,[[d+.028,.450],[d-.004,.562]],.011,paint,PAINT,.012);}
   if(hi){band(side,1.100,1.250,.604,.660,[.02,.02,.024],enamel,.008,3);band(side,1.176,1.244,.610,.632,[.05,.24,.62],enamel,.010,2);band(side,1.176,1.244,.632,.654,[.62,.07,.03],enamel,.010,2);}
   // Door: cut low and rounded, a wing mirror on the scuttle.
   const door=[[1.675,.800],[1.700,.700],[1.700,.520],[1.670,.410],[1.600,.360],[1.80,.345],[2.10,.350],[2.300,.430],[2.420,.590],[2.485,.800]];
   if(hi)line(side,dense([door[0],door[1],door[2],door[3],[1.720,.362],...door.slice(5)],.12),.0040,shut,seal,.003);
   // Lids: bonnet and boot, and the filler on the haunch.
   line(bonnet,[[.420,0],[.420,.150],[.450,.220],[.70,.290],[1.10,.380],[1.36,.420],[1.420,.390],[1.430,0]],.0036,shut,seal,.003);
   line(bonnet,[[3.020,0],[3.020,.36],[3.06,.42],[3.40,.44],[3.60,.40]],.0036,shut,seal,.003);
   // Tall red tail lamps in chrome frames.
   blob(stern,[[.565,.455,.545],[.610,.455,.545]],red,LIGHT,.012,{n:6,across:3,r0:.008,r1:.008,rim:[.008,trim,CHROME,.012]});
  });
  // Rear lamps' neighbours: plate with its light, boot handle.
  if(!far){
   const z=rear(0,.52,0)[2];tag(ctx,.520,z+.012,1,'SNAKE 7');if(hi)box(0,.596,z+.004,.10,.022,.05,steel,CHROME);
   drum([-.500,bonnet(3.22,.50)[1]+.004,3.22],'y',[[.052,-.03],[.052,.010],[.040,.020],[.0005,.024]],steel,CHROME,hi?18:8);
   lamp([-.555,.985,1.600],[-.02,.05,1],.052,{ring:trim,c:bright,m:CHROME,out:.004,bucket:.034});rod([[-.555,.940,1.585],[-.555,.830,1.585]],.010,steel,CHROME,6);
  }
  // Air scoop on the bonnet, open to the front.
  ctx.tail=[g.i.length];
  const n=far?2:close?12:5,W=d=>mix(.150,.185,unit((d-.88)/.5)),top=d=>mix(.905,.948,smooth((d-.86)/.28))-.034*smooth((d-1.28)/.12);
  if(!far)twin(()=>{
   grid(g,range(n,t=>{const d=mix(.880,1.400,t),w=W(d),y=top(d);return [...range(close?5:2,u=>[mix(0,w-.03,u),y-.004*u*u,dz(d)]),[w-.008,y-.014,dz(d)],[w,y-.034,dz(d)],[w+.006,bonnet(d,w)[1]-.008,dz(d)]];}),paint,PAINT,true);
   const d=.880,w=W(d)-.016;grid(g,range(close?6:2,u=>[mix(0,w,u)]).map(([x])=>[[x,top(d)-.010,dz(d+.012)],[x,bonnet(d,x)[1]-.004,dz(d+.012)]]),deep,grille,true);
   grid(g,range(close?6:2,u=>{const x=mix(0,W(1.4),u);return [[x,top(1.4)-.006*u*u-(u>.9?.02:0),dz(1.400)],[x,bonnet(1.42,x)[1]-.006,dz(1.425)]];}),paint,PAINT);
  });
  ctx.tail.push(g.i.length);
  // Hoop over the driver with a stay to the deck.
  const hoop=(pts,r=.026)=>rod(pts,r,ink,satin,hero?12:close?8:5),cx=-.300,r=.215,yd=.86;
  hoop([[cx-r,yd,2.700],[cx-r,1.060,2.715],...range(far?3:10,t=>{const a=Math.PI*(1-t);return [cx+r*Math.cos(a),1.060+.158*Math.sin(a),2.725];}).slice(1,-1),[cx+r,1.060,2.715],[cx+r,yd,2.700]]);
  hoop([[cx+.02,1.205,2.730],[cx+.09,.885,3.030]],.024);
  if(!close)return;
  // ---- cockpit: footwell, two buckets, a dash full of dials, the wooden wheel ----
  const form=(x,rows,c,m,seg=14)=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e:3.2})),{seg:hero?seg:8,sub:hero?2:1,c,m}),pad=[.018,.019,.022],seam=[.060,.062,.068];
  form(0,[[1.60,.26,.26,.52],[2.00,.20,.26,.45],[2.55,.20,.26,.44]],pad,hide);
  twin(()=>{
   const x=.300,s=S.seat;
   form(x,[[s-.50,.32,.30,.41],[s-.46,.38,.30,.45],[s-.10,.38,.30,.42],[s,.36,.30,.42]],pad,hide);
   g.loft([[-.105,.30],[-.07,.38],[.02,.38],[.055,.34]].map(([o,w])=>({x,z:dz(s+.02+o),w,bot:.38,top:.86,e:3.4,dz:.09})),{seg:hero?16:8,sub:2,c:pad,m:hide});
   if(hero){for(let j=-3;j<4;j++){rod([[x+j*.045,.46,s-.075],[x+j*.045,.830,s+.000]],.0055,seam,hide,5);rod([[x+j*.045,.452,s-.44],[x+j*.045,.432,s-.12]],.0055,seam,hide,5);}
    for(const k of [-1,1])grid(g,[[.86,s-.02],[.66,s-.070],[.47,s-.115],[.462,s-.30]].map(([y,d])=>[-.020,.020].map(o=>[x+k*.085+o,y+.004,dz(d-.012)])),[.05,.052,.058],hide);}
  });
  // The rim of the cockpit is padded.
  twin(()=>{const e=range(hero?22:12,t=>{const d=mix(1.68,PIT[1],t);return [pit(d)+.004,bonnet(d,pit(d))[1]+.004,dz(d)];});g.tube(e,.014,.014,{sides:hero?8:5,c:pad,m:hide,up:[0,1,0]});});
  const D=1.745,face=(x,y,l=0)=>[x,y,dz(D+.030*(.84-y)/.2+l)];
  grid(g,range(12,t=>{const x=mix(-.55,.55,t);return [[.875,-.10],[.880,-.02],[.866,.004],[.70,.004],[.690,-.04]].map(([y,l])=>face(x,y,l));}),pad,hide,true);
  const dial=(x,y,q)=>{const at=turned(face(x,y,.004),[0,.10,1]);spin(g,at,[[q*1.16,0],[q*1.14,.008],[q,.010]],hero?22:12,steel,CHROME);spin(g,at,[[q,.006],[.0005,.007]],hero?20:10,[.012,.013,.015],enamel);
   if(hero){for(let j=0;j<9;j++){const a=-.7+j*.57;grid(g,[.70,.90].map(k=>[-1,1].map(w=>at(q*k,.0085,a+w*.05))),[.80,.80,.76],enamel);}grid(g,[[-.0,.0],[.78,.0]].map(([k])=>[-1,1].map(w=>at(q*Math.max(k,.04),.0100,2.2+w*(k?.03:.9)))),[.75,.12,.04],enamel);}};
  dial(-.390,.800,.044);dial(-.215,.800,.044);for(const [x,y] of [[-.050,.826],[.045,.826],[-.050,.756],[.045,.756],[.135,.826]])dial(x,y,.026);
  if(hero)for(let j=0;j<4;j++)drum([.120+j*.045,.745,D+.022],'z',[[.008,0],[.007,.022],[.0005,.024]],steel,CHROME,8);
  rod([[0,.45,2.02],[.010,.60,2.04]],.008,steel,CHROME,8);drum([.010,.615,2.04],'y',[[.0005,-.024],[.018,-.016],[.024,0],[.018,.016],[.0005,.024]],black,enamel,12);
  const v=g.n,wx=-.300,wy=.765,wd=1.955,at=turned([wx,wy,dz(wd)],[0,.30,1]),N=hero?40:18;
  g.tube(range(N,t=>at(.170,0,t*2*Math.PI)),.0135,.0135,{sides:hero?8:5,c:wood,m:gloss,up:[0,0,1]});
  for(const a of [-Math.PI/2,Math.PI/6,Math.PI*5/6])grid(g,[.030,.165].map(q=>[-.013,.013].map(w=>at(Math.hypot(q,w),.002,a+Math.atan2(w,q)))),steel,METAL);
  spin(g,at,[[.040,-.010],[.038,.010],[.0005,.016]],16,ink,gloss);
  for(let i=v;i<g.n;i++){const o=i*17;g.v[o+13]=wx;g.v[o+14]=wy;g.v[o+15]=dz(wd);g.v[o+16]=3;}
  rod([[wx,wy-.01,wd-.03],[wx,wy-.09,D]],.016,ink,satin,8);
  if(hero)for(const k of [0,1])branded(ctx,k,'VELTRIX',k?.262:.247,.052,k?.40:.36);
 },
 };
}

export function openers26d(kit,{lid,tools,carve,moving,beside,hull,each,lacquer}){
 const {C,CHROME,METAL,black,dark,lamp,grey,steel,red,rubber,enamel,grille,range,grid,pair,lin}=kit;
 const satin=C(.42,.1,.35),cast=C(.36,.75,.1),alloy=[.40,.41,.43],crinkle=C(.62,.2,.12);
 return {
 // The big supercharged eight: a ribbed black lid over the rotors, hoses in orange, purple and green.
 demon(ctx,parts){
  const {g,dz,paint,PAINT}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),hinge=[7,0,.905,1.330],half=ctx.S.lid.half,ink=[.012,.013,.015];
  lid(ctx,parts,{outline:[[0,.166],...range(7,t=>{const d=mix(.166,1.328,t);return [half(d)+.002,d];}),[0,1.329]],hinge,floor:.36,narrow:.60,depth:.045,
   ribs:[[.020,[[.05,.24],[.52,.25],[.62,.36],[.66,1.12],[.54,1.22],[.05,1.23]]],[.018,[[.16,.40],[.52,1.08]]],[.016,[[.05,.70],[.30,.72]]]]});
  // Painted cowl and slam panel; the fat black hinges.
  box(0,.812,1.250,1.36,.030,.10,paint,PAINT);box(0,.735,.220,1.20,.045,.080,paint,PAINT);
  pair(g,()=>{box(.545,.800,1.205,.055,.10,.10,ink,satin);drum([.545,.852,1.190],'x',[[.0005,-.034],[.022,-.034],[.022,.034],[.0005,.034]],grey,METAL,10);});
  box(0,.565,.300,.96,.30,.055,black,grille);box(0,.585,.345,.90,.30,.020,black,satin);
  // Block, covers, and the supercharger casing with its grid of ribs.
  box(0,.540,.86,.40,.26,.66,dark,cast);
  pair(g,()=>{form(.270,[[.58,.13,.60,.705],[.61,.155,.59,.725],[1.10,.155,.59,.725],[1.13,.13,.60,.705]],ink,crinkle,{e:4,seg:14});
   each(4,.66,1.04,d=>{box(.285,.732,d,.050,.022,.060,ink,satin);pipe([[.285,.742,d],[.330,.750,d+.02],[.365,.700,d+.03]],.007,lin('#c65512'),rubber,5);});});
  form(0,[[.56,.34,.66,.790],[.60,.38,.65,.812],[1.12,.38,.65,.812],[1.16,.34,.66,.790]],ink,crinkle,{e:5,seg:20});
  each(8,-.150,.150,x=>box(x,.816,.86,.010,.016,.46,dark,satin));each(9,.65,1.07,d=>box(0,.816,d,.33,.014,.010,dark,satin));
  form(0,[[.46,.24,.63,.755],[.56,.30,.63,.775]],alloy,cast,{e:4,seg:16,sub:1});
  // Belt drive in front.
  for(const [x,y,r] of [[0,.700,.056],[-.150,.640,.046],[.160,.640,.046],[0,.520,.080],[-.250,.560,.040]])drum([x,y,.430],'z',[[.0005,-.026],[r*.4,-.026],[r*.8,-.020],[r,-.018],[r,.012]],alloy,METAL,18);
  // Intake: a ribbed black hose to an open filter in the front corner, orange element, purple caps.
  pipe([[.10,.760,.500],[.260,.775,.430],[.420,.745,.420]],.048,ink,rubber,14);each(6,.180,.380,x=>drum([x,.772-.09*(x-.18),.432],'x',[[.054,-.006],[.054,.006]],ink,rubber,14));
  drum([.500,.705,.440],'x',[[.0005,-.072],[.075,-.070],[.075,.070],[.060,.078],[.0005,.080]],lin('#c4481c'),rubber,22);each(5,-.050,.050,x=>drum([.500+x,.705,.440],'x',[[.079,-.004],[.079,.004]],ink,satin,20));
  const violet=lin('#7a3fb0'),green=lin('#1f9a4a');
  drum([-.460,.715,1.020],'y',[[.060,-.12],[.060,.030],[.036,.040],[.036,.060],[.0005,.062]],[.62,.62,.58],satin,16);cap(-.460,.780,1.020,.034,violet,enamel);cap(-.360,.755,1.120,.024,violet,enamel);
  pipe([[-.440,.770,.960],[-.300,.800,.700],[-.180,.780,.520]],.016,ink,rubber,8);pipe([[-.060,.775,.470],[.030,.790,.440],[.120,.770,.480]],.014,green,enamel,8);box(.02,.735,.400,.120,.020,.050,green,enamel);
  box(-.470,.660,.480,.22,.17,.28,ink,satin);box(-.470,.750,.480,.225,.014,.285,grey,satin);for(const x of [-.53,-.41])cap(x,.760,.400,.012,x<-.5?red:grey,enamel);
  box(.480,.690,.980,.16,.12,.26,ink,satin);box(.480,.756,.980,.162,.012,.262,dark,satin);
  pair(g,()=>{drum([.610,.735,.80],'y',[[.050,-.05],[.050,.006],[.020,.012],[.012,.026],[.0005,.028]],steel,METAL,16);rod([[.600,.750,.62],[.330,.800,1.18]],.014,paint,PAINT,8);});
  rod([[-.350,.752,.60],[-.350,.752,1.10]],.009,lin('#c65512'),rubber,6);
 },
 // An overhead-valve eight in body-coloured covers, down between cream inner wings; the lid is a clamshell.
 f100(ctx,parts){
  const {g,dz,paint}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),hinge=[7,0,.945,1.170],cream=[.78,.72,.58],F=C(.22,.10,.85),E=1.170,Y=.790;
  carve(ctx,[
   {pick:(c,t)=>t<parts.cabin&&c[2]<E+.10&&c[1]>.62,cut:beside(hull([[-.3,Y],[-.3,1.4],[E,1.4],[E,Y]])),hinge,back:r=>lacquer(r)?[.014,cream,F]:null,jamb:([x,y,d])=>[Math.sign(x)*Math.min(Math.abs(x),.62),d>E-.01?.74:.768,Math.max(.10,Math.min(E-.01,d))]},
   {pick:([x,y,d],t)=>t>=parts.features&&d<E-.004&&y>Y+.006,hinge},
  ],kit);
  // Inner wings, bulkhead, floor.
  pair(g,()=>{
   grid(g,range(12,t=>{const d=mix(.075,E-.006,t),q=Math.abs(d-.65)<.36?.10*Math.sqrt(1-((d-.65)/.36)**2):0;return [[.896,.7905,dz(d)],[.62+.02*bump(d-.65,.3),.780,dz(d)],[.50-.6*q,.700,dz(d)],[.44-.5*q,.36,dz(d)]];}),cream,F,true);
   form(.565,[[.42,.10,.62,.752],[.52,.18,.62,.785],[.78,.18,.62,.785],[.88,.10,.62,.752]],cream,F,{e:2.4,seg:16});
  });
  grid(g,range(4,u=>[.36,.80].map(y=>[mix(-.86,.86,u),y,dz(E-.008)])),cream,F);grid(g,range(4,u=>[.36,.745].map(y=>[mix(-.60,.60,u),y,dz(.092)])),cream,F,true);
  box(0,.35,.64,1.0,.02,1.08,black,rubber);box(0,.775,.115,1.62,.022,.10,cream,F);
  box(0,.560,.205,.66,.33,.055,black,grille);form(0,[[.170,.68,.720,.760],[.240,.68,.720,.760]],black,satin,{e:5,seg:12,sub:1});cap(0,.770,.205,.026,steel,METAL);
  // Engine: cast block, covers in teal with chrome nuts, a low intake and a chrome air cleaner.
  const teal=paint.map(v=>v*1.0+.006),T=C(.26,.25,.85);
  box(0,.500,.70,.34,.28,.62,grey,cast);
  pair(g,()=>{form(.190,[[.42,.105,.60,.700],[.45,.135,.59,.722],[.97,.135,.59,.722],[1.00,.105,.60,.700]],teal,T,{e:3.4,seg:16});each(3,.53,.89,d=>drum([.190,.722,d],'y',[[.013,-.004],[.011,.012],[.0005,.014]],steel,CHROME,8));
   each(4,.50,.92,d=>pipe([[.250,.590,d],[.320,.570,d],[.345,.480,mix(d,.72,.4)]],.021,steel,CHROME,9));
   each(4,.50,.92,d=>pipe([[.255,.650,d],[.300,.690,d],[.200,.735,mix(d,.99,.5)],[.050,.700,1.020]],.0055,black,rubber,5));});
  form(0,[[.46,.18,.60,.680],[.96,.18,.60,.680]],alloy,cast,{e:4,seg:14,sub:1});box(0,.700,.70,.12,.05,.14,alloy,METAL);
  drum([0,.735,.70],'y',[[.040,-.03],[.040,0],[.130,.004],[.136,.010],[.136,.045],[.126,.055],[.040,.060],[.0005,.062]],steel,CHROME,32);drum([0,.797,.70],'y',[[.014,-.004],[.012,.010],[.0005,.012]],steel,CHROME,8);
  drum([0,.665,1.030],'y',[[.050,-.06],[.050,.020],[.034,.050],[.0005,.052]],black,satin,16);
  drum([0,.600,.330],'z',[[.0005,-.030],[.052,-.028],[.060,-.010],[.060,.030]],steel,CHROME,20);each(5,0,4,(_,j)=>{const a=j*1.2566;grid(g,[.050,.165].map(q=>[-.18,.18].map(w=>[q*Math.cos(a+w*.10/q),.600+q*Math.sin(a+w*.10/q),dz(.300+w*.10)])),steel,METAL);});
  drum([0,.450,.350],'z',[[.0005,-.030],[.070,-.026],[.074,.02]],dark,satin,18);
  pipe([[.10,.730,.235],[.12,.735,.320],[.060,.660,.420]],.026,black,rubber,10);
  box(-.420,.640,.260,.20,.16,.16,black,satin);for(const x of [-.47,-.37])cap(x,.728,.260,.012,x<-.42?red:grey,enamel);
  drum([.380,.700,1.090],'z',[[.0005,-.040],[.044,-.038],[.044,.030],[.0005,.032]],steel,CHROME,16);drum([-.380,.640,1.080],'y',[[.040,-.05],[.040,.040],[.020,.050],[.0005,.052]],alloy,METAL,14);
 },
 // A plated big-block under an oval air cleaner, the lid tipping forwards.
 cobra(ctx,parts){
  const {g,dz,paint,PAINT}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),hinge=[7,0,.735,.425],[a,b]=ctx.tail;
  lid(ctx,parts,{outline:[[0,.420],[.150,.420],[.222,.452],[.290,.70],[.380,1.10],[.420,1.36],[.392,1.420],[0,1.430]],hinge,floor:.34,narrow:.43,depth:.05,back:.014,
   carry:(c,t)=>t>=a&&t<b,ribs:[[.014,[[.05,.48],[.17,.49],[.25,.74],[.345,1.18],[.34,1.33],[.05,1.36]]]]});
  // Plated side panels between the frame tubes, painted hinge brackets.
  pair(g,()=>{grid(g,[[.225,.50],[.300,.80],[.395,1.20],[.410,1.36]].map(([x,d])=>[[x+.010,.700,dz(d)],[x-.020,.60,dz(d)],[x-.030,.40,dz(d)]]),[.45,.46,.48],METAL,true);rod([[.200,.690,.52],[.385,.740,1.34]],.014,steel,CHROME,8);box(.120,.675,.470,.050,.080,.060,paint,PAINT);});
  box(0,.540,.500,.34,.24,.045,black,grille);form(0,[[.470,.36,.650,.690],[.530,.36,.650,.690]],alloy,METAL,{e:5,seg:12,sub:1});
  box(0,.500,.98,.28,.22,.66,dark,cast);
  pair(g,()=>{form(.205,[[.70,.095,.585,.690],[.73,.120,.575,.712],[1.30,.120,.575,.712],[1.33,.095,.585,.690]],steel,CHROME,{e:4,seg:16});each(4,-.036,.036,x=>box(.205+x,.716,1.02,.006,.008,.46,steel,METAL));
   each(4,.76,1.26,d=>pipe([[.250,.580,d],[.310,.560,d],[.350,.480,d+.03]],.022,steel,CHROME,9));
   each(4,.78,1.24,d=>pipe([[.262,.640,d],[.292,.700,d],[.200,.745,mix(d,1.0,.3)],[.070,.735,1.33]],.0055,black,rubber,5));});
  form(0,[[.70,.22,.58,.690],[1.32,.22,.58,.690]],alloy,METAL,{e:4,seg:14,sub:1});
  // Air cleaner: an oval pan, its rolled edge and the black filter with a wing nut.
  const ring=(r,y,k=1)=>range(32,t=>{const q=t*2*Math.PI,c=Math.cos(q),s=Math.sin(q);return [.132*r*c,y,dz(1.020+Math.sign(s)*.080*k+.115*r*s)];}),ovals=(rows,c,m)=>{for(let i=1;i<rows.length;i++)grid(g,rows[i-1].map((p,j)=>[p,rows[i][j]]),c,m,true);};
  ovals([ring(.80,.725),ring(1,.735),ring(1.02,.762),ring(.96,.772),ring(.86,.764),ring(.05,.764,.1)],steel,CHROME);
  drum([0,.765,1.020],'y',[[.082,-.004],[.082,.020],[.070,.026],[.050,.024],[.046,.030],[.0005,.032]],[.018,.018,.020],satin,26);drum([0,.797,1.020],'y',[[.014,-.004],[.012,.008],[.0005,.010]],steel,CHROME,8);
  // Blue rocker-cover breather box by the hinge, red cap, plate on the cover.
  box(-.120,.655,.635,.150,.080,.120,steel,CHROME);box(-.120,.704,.635,.158,.022,.128,[.03,.16,.46],enamel);cap(.090,.700,.640,.030,[.45,.03,.02],enamel);
  grid(g,range(2,t=>[.175,.235].map(x=>[x,.7225,dz(mix(1.13,1.27,t))])),[.80,.80,.76],enamel,true);grid(g,range(2,t=>[.178,.205].map(x=>[x,.7240,dz(mix(1.20,1.265,t))])),[.62,.07,.03],enamel,true);grid(g,range(2,t=>[.205,.232].map(x=>[x,.7240,dz(mix(1.20,1.265,t))])),[.05,.24,.62],enamel,true);
  drum([0,.560,.600],'z',[[.0005,-.030],[.050,-.028],[.056,-.010],[.056,.030]],steel,CHROME,20);each(6,0,5,(_,j)=>{const q=j*1.0472;grid(g,[.044,.125].map(r=>[-.18,.18].map(w=>[r*Math.cos(q+w*.08/r),.560+r*Math.sin(q+w*.08/r),dz(.572+w*.08)])),steel,METAL);});
  drum([0,.690,1.360],'y',[[.044,-.05],[.044,.010],[.030,.034],[.0005,.036]],black,satin,16);
  pipe([[.10,.665,.505],[.11,.680,.580],[.060,.620,.660]],.022,black,rubber,10);
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES26D,wheels:WHEELS26D,features:features26d,openers:openers26d};
