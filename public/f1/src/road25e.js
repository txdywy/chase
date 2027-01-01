// Two American haulers of the 2025 Red Line Club releases, in the form of road26.js: a short square estate
// whose lower half is one piece of satin cladding, and a slammed pick-up with an open bed whose tailgate
// drops as its bonnet lifts. From the maker's photographs and published dimensions; no scans,
// third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=4';
import {parts26} from './road26f.js?v=4';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
// The raised middle of the pick-up's bonnet: it grows towards the screen and ends there in a step.
const COWL=(d,x)=>.046*smooth((d-.22)/.70)*(1-smooth((d-1.165)/.050))*(1-smooth((x-.268)/.085));
// The pick-up's bed: its two ends, half width and floor.
const BED=[2.755,4.835,.860,.480];

export const SHAPES25E={
 typhoon:{
  front:.714,length:4.326,fairing:.10,crisp:.010,clearance:.034,ownDoors:true,
  shoulder:[.055,.045],sill:.194,flare:[0,.5,.6],sidewall:[0,0],
  body:[[0,.884,.868,.782],[.05,.908,.892,.798],[.15,.932,.914,.808],[.35,.962,.943,.814],[.75,1.000,.980,.817],[1.10,1.020,.996,.818],[1.35,1.012,.990,.818],[1.7,.996,.980,.817],[2.6,.990,.975,.817],[3.6,.988,.972,.815],[4.05,.982,.966,.810],[4.22,.974,.956,.800],[4.326,.962,.942,.790]],
  nose:[[.173,.030],[.200,.010],[.260,.002],[.360,0],[.490,.004],[.520,.014],[.534,.080],[.580,.088],[.820,.094],[.880,.112]],
  tail:[[.254,.034],[.300,.008],[.360,0],[.490,.002],[.523,.012],[.533,.084],[.553,.0865],[.620,.088],[.700,.089],[.800,.090],[.900,.100],[.945,.112]],
  sweep:[.090,.045],
  roof:[[1.24,1.156],[1.36,1.272],[1.48,1.384],[1.55,1.436],[1.64,1.464],[1.80,1.478],[2.10,1.486],[2.5,0],[3.30,1.492],[3.55,1.487],[3.68,1.468],[3.78,1.398],[3.96,1.196],[4.12,1.024]],pull:.036,
  cabin:{a:1.110,b:1.585,c:3.725,d:4.240,base:.748,roof:.632,door:2.300,quarter:4.022,crown:.030,round:.055,blend:.16,margin:[.915,.885],trim:.014,pillarless:true,waist:true,frit:.990,
   outline:[[1.300,1.002,1.007],[1.420,1.002,1.130],[1.560,1.002,1.282],[1.655,1.002,1.386],[1.685,1.002,1.412],[1.725,1.002,1.424],[2.200,1.003,1.432],[2.900,1.004,1.434],[3.590,1.005,1.434],[3.632,1.005,1.418],[3.720,1.006,1.328],[3.860,1.007,1.180],[3.980,1.009,1.052],[4.015,1.012,1.016]]},
  seat:2.14,trimming:['#1a1b1e','#3a3d42'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   const lid=smooth((d-.13)/.05)*(1-smooth((d-1.03)/.05)),e=x-mix(.625,.690,unit((d-.1)/1.0));
   return yc+(yh-yc)*f*f+lid*(.007*(1-smooth(e/.02))+.006*bump(x,.018));
  },
  sideWidth(d,y,{w,t}){
   // painted sheet, drawn in above a crease at the lamps and tucked under at the sill; the cladding is a
   // shell of its own over it (features), all but the ends of the bumpers
   const ends=Math.max(1-smooth((d-.10)/.20),smooth((d-4.03)/.20));
   return w-.004-.010*smooth((y-.80)/.14)-.012*smooth((.30-y)/.12)+ends*.048*smooth((.541-y)/.020);
  },
  hem:(d,open)=>Math.max(open,d<.35?.173+.012*smooth((d-.1)/.2):d>3.9?.254:.194),floor:d=>d>3.9?.262:.196,
 },
 ss454:{
  front:.7535,length:4.930,fairing:.12,crisp:.010,clearance:.034,ownDoors:true,
  well:.620,shoulder:[.075,.060],sill:.150,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.418,-.092,0,1],[.418,-.092,0,1]],
  body:[[0,.812,.790,.878],[.06,.836,.812,.902],[.155,.862,.836,.922],[.35,.902,.876,.940],[.55,.932,.908,.948],[.80,.962,.940,.954],[1.10,.984,.962,.956],[1.36,.992,.970,.956],[1.70,.984,.966,.956],[2.60,.978,.965,.957],[2.75,.970,.966,.957],[4.70,.968,.966,.955],[4.85,.966,.964,.950],[4.930,.962,.960,.944]],
  nose:[[.112,.060],[.150,.032],[.230,.014],[.250,.018],[.275,.006],[.350,0],[.450,.004],[.480,.016],[.494,.082],[.640,.084],[.780,.090],[.812,.106],[.830,.120]],
  tail:[[.224,.036],[.262,.010],[.320,0],[.400,.002],[.425,.014],[.436,.092],[.456,.093],[.520,.0935],[.600,.094],[.700,.095],[.820,.097],[.960,.100]],
  sweep:[.075,.030],
  roof:[[1.44,1.062],[1.60,1.216],[1.76,1.342],[1.86,1.408],[1.95,1.438],[2.08,1.456],[2.25,0],[2.46,1.458],[2.535,1.434],[2.575,1.360],[2.610,1.210],[2.645,1.050]],pull:.036,
  cabin:{a:1.330,b:1.880,c:2.540,d:2.690,base:.770,roof:.625,door:2.420,quarter:2.470,crown:.035,round:.060,blend:.20,margin:[.925,.880],trim:.022,drop:.040,header:.062,pillarless:true,frit:.900,pull:[.115,.060,-.008,-.010]},
  lid:{open:BED[3]-.006,start:BED[0],end:BED[1],half:()=>BED[2],c:'#000000',m:[.8,0,0]},
  seat:2.24,trimming:['#8d8579','#5d574e'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   if(d>2.70)return yh;
   const on=smooth((d-.18)/.10)*(1-smooth((d-1.27)/.05));
   return yc+(yh-yc)*f*f+COWL(d,x)-.006*on*bump(x-.455,.030);
  },
  sideWidth(d,y,{w,t,top,axles}){
   // a full flank, drawn in a little under the belt, a soft lip round each opening; the moulding along
   // the bottom and the sides of the bumpers are shells of their own (features)
   const belt=-.010*bump(y-.735,.070),ends=Math.max(1-smooth((d-.08)/.16),smooth((d-4.72)/.14)),lim=d<2?.497:.441;
   let lip=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-.234))-.418;lip=Math.max(lip,.012*bump(q-.028,.034));});
   return w-.012+belt+lip-.012*smooth((.30-y)/.14)+ends*.034*smooth((lim-y)/.016);
  },
  hem:(d,open)=>Math.max(open,d<.33?.112+.016*smooth(d/.25):d>4.15?mix(.186,.224,smooth((d-4.2)/.4)):.150),floor:d=>d>4.15?.230:d<.33?.140:.156,
 },
};

export const WHEELS25E={
 // six blunt satin spokes; five polished ones deep in a wide lip
 typhoon:{count:6,width:.0360,lip:.020,twist:0,caliper:'#33363a',dish:.030,hub:true,taper:[1.05,.95,1.0,1.25]},
 ss454:{count:5,width:.0240,lip:.044,twist:0,caliper:'#33363a',dish:.042,polished:true,hub:true,taper:[1.30,.95,.90,1.15]},
};

// A shell over the side of the car: `ds` its stations, `top` and `foot` its edges there, `lift(d,y,e)` how
// far it stands off the skin e metres in from its rounded upper edge, `inset(d,y)` that distance.
const shell=({g,side,hero,close,hi},grid,ds,top,foot,inset,lift,c,m,round=.020)=>{
 const vs=hero?[0,.012,.030,.060,.10,.16,.24,.34,.46,.60,.74,.88,1]:close?[0,.03,.09,.20,.38,.60,.82,1]:hi?[0,.08,.35,1]:[0,1];
 grid(g,ds.map(d=>{const a=top(d),b=foot(d);return [...vs.map(v=>{const y=mix(a,b,v),e=Math.max(0,inset(d,y)),k=v===0?0:Math.sqrt(1-(1-unit(e/round))**2);return side(d,y,mix(-.002,lift(d,y),k));}),side(d,b,-.010)];}),c,m,true);
};
const edgeOf=(ctx,pts)=>pts.map(([d,x])=>[x,ctx.bonnet(d,x)[2]-ctx.G.z0]);

export function features25e(kit){
 const {C,LIGHT,LENS,CHROME,METAL,black,dark,grey,steel,red,rubber,enamel,grille,seal,range,tint,grid,lin}=kit;
 const {shop,letters}=clubTools(kit),{dense}=forms26(kit),{tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),bright=[.62,.65,.68],deep=[.004,.005,.007],ink=[.010,.011,.013],indicator=[.80,.36,.012],clear=[.74,.76,.78],chrome=[steel,CHROME],silver=C(.34,.55,.45);
 // Upright flutes behind a lamp's glass.
 const flutes=(ctx,f,a,b,y0,y1,n,l)=>{for(let j=0;j<n;j++){const x=mix(a,b,(j+.5)/n);ctx.line(f,[[x,y0],[x,y1]],.0030,[.10,.11,.12],satin,l);}};
 return {
 typhoon(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,dz,pane,rail,line,twin,blob,prow,stern}=ctx,{rod}=shop(ctx);
  const shut=tint(paint,.15),soft=tint(paint,.45);
  twin(()=>{
   // The cladding: one shell from bumper to bumper, rising in a ring round each wheel.
   {const [A,Z]=[S.front,S.front+G.WB],rc=G.rF,R=.488,O=G.rF+S.clearance,Y=.533,n=hero?26:close?16:hi?9:5,e=.0015;
    const near=d=>Math.abs(d-A)<Math.abs(d-Z)?A:Z,q=(d,y)=>Math.hypot(d-near(d),Math.max(0,y-rc)),foot=d=>{const x=Math.abs(d-near(d));return x<O?rc+Math.sqrt(O*O-x*x):S.hem(d,0);};
    const top=d=>{const x=Math.abs(d-near(d));return x<R?Math.max(Y,rc+Math.sqrt(R*R-x*x)):Y;},inset=(d,y)=>Math.max(Y-y,R-q(d,y));
    const ends=d=>Math.max(1-smooth((d-.10)/.20),smooth((d-4.03)/.20));
    const lift=(d,y)=>{const ring=smooth((.545-q(d,y))/.070),mid=d>A&&d<Z?0:1;return mix(.018,.048,Math.max(ring,mid))-.010*smooth((.405-q(d,y))/.020)*(1-mid*0)+(mid?0:.024*smooth((.326-y)/.020)*(1-ring))-ends(d)*.045*smooth((.541-y)/.020);};
    const arch=a=>[a-O-e*2,...range(n,t=>a-(O-e*0)*Math.cos(Math.PI*t)),a+O+e*2],fill=(p,r,k)=>range(k,t=>mix(p,r,t));
    const m=hero?8:close?5:2,ds=[...fill(.012,A-O-.012,hero?9:close?6:2),...arch(A),...fill(A+O+.012,Z-O-.012,hero?18:close?10:4),...arch(Z),...fill(Z+O+.012,4.314,hero?12:close?7:2)];
    shell(ctx,grid,ds,top,foot,inset,lift,paint,PAINT);}
   // Face: a dark ribbed grille let in flush, squared lamps in satin housings, amber round the corner.
   blob(front,[[-.02,.572,.808],[.370,.572,.808],[.392,.582,.798]],ink,satin,.004,{n:12,across:4,r0:0,r1:.014,rim:[.010,shut,PAINT,.006]});
   if(hi)for(let j=0;j<(close?9:4);j++){const y=close?.590+j*.025:.610+j*.055;line(front,[[0,y],[.378,y]],.0050,[.030,.031,.034],satin,.007);}
   blob(front,[[.480,.566,.812],[.720,.566,.812]],[.46,.47,.49],silver,.005,{n:12,across:4,r0:.020,r1:.020,rim:[.005,shut,PAINT,.006]});
   blob(front,[[.504,.604,.776],[.700,.604,.776]],ink,gloss,.009,{n:12,across:3,r0:.026,r1:.026});
   blob(front,[[.516,.616,.764],[.688,.616,.764]],clear,LENS,.013,{n:12,across:4,r0:.022,r1:.022});
   if(close)flutes(ctx,front,.524,.680,.626,.754,hero?9:5,.0165);
   blob(side,[[.018,.570,.800],[.070,.566,.804]],indicator,LENS,.006,{n:6,across:4,r0:.008,r1:.008,rim:[.004,shut,PAINT,.006]});
   if(far)return;
   // Bumper: amber bars, a scoop with a lamp under each, a shallow cut in the chin.
   blob(prow,[[.500,.388,.438],[.680,.388,.438]],indicator,LENS,.006,{n:8,across:2,r0:.008,r1:.008,rim:[.005,ink,gloss,.006]});
   blob(prow,[[.500,.246,.312],[.520,.240,.318],[.660,.240,.318],[.680,.248,.310]],ink,satin,.003,{n:10,across:3,r0:.016,r1:.016});
   blob(prow,[[.530,.252,.306],[.650,.252,.306]],clear,LENS,.008,{n:8,across:3,r0:.016,r1:.016});
   blob(prow,[[-.02,.176,.212],[.330,.176,.212],[.380,.176,.190]],deep,grille,.003,{n:8,across:2,r0:0,r1:.02});
   // Bonnet: lid between two upright wing tops, slots in the cowl.
   line(bonnet,[[.140,0],[.140,.600],...range(hi?8:3,t=>[mix(.148,1.035,t),mix(.628,.690,t)]),[1.050,.670],[1.054,0]],.0056,shut,seal,.010);
   if(hi)for(let j=0;j<(close?22:9);j++){const x=.014+j*(close?.0285:.068);line(bonnet,[[1.074,x],[1.098,x+.002]],.0080,deep,seal,.004);}
   line(side,[[1.036,.806],[1.040,.960]],.0036,shut,seal,.003);
   // Door, its handle set in a dished plate; the crease from lamp to lamp.
   const door=[[1.258,.975],[1.240,.820],[1.240,.330],[1.262,.312],[2.330,.312],[2.352,.334],[2.352,.960]];
   if(hi)line(side,dense(door,.12),.0050,shut,seal,.004);
   line(side,dense([[.075,.806],[4.200,.806]],hero?.06:.3),.0050,shut,seal,.0045);
   blob(side,[[2.105,.846,.918],[2.125,.836,.926],[2.300,.836,.926],[2.320,.846,.918]],shut,PAINT,.003,{n:12,across:3,r0:.018,r1:.018});
   blob(side,[[2.122,.858,.916],[2.302,.858,.916]],paint,PAINT,.018,{n:10,across:3,r0:.016,r1:.016});
   // Where the cladding is parted for the door.
   for(const d of [1.240,2.352])line(side,[[d,.326],[d,.526]],.0050,deep,seal,.0215);
   // The broad painted post between the two side windows.
   {const n=close?8:3,post=k=>range(n,t=>{const y=mix(.985,1.446,t),d=mix(k<0?2.226:2.530,k<0?2.186:2.392,t),p=pane(d,y);return [p[0]+.0060,y,p[2]];});
    grid(g,[...range(close?4:1,u=>u)].map(u=>{const a=post(-1),b=post(1);return a.map((p,i)=>p.map((v,k)=>mix(v,b[i][k],u)));}),paint,PAINT,true);
    if(hi)for(const [k,o] of [[-1,-.008],[1,.008]])grid(g,[0,1].map(u=>post(k).map(([x,y,z])=>[x-u*.006,y,z+u*o])),ink,seal,k>0);}
   // Mirror on the door.
   {const m=[.905,1.030,1.500];rod([[.790,.985,1.560],[m[0]-.03,m[1]-.02,m[2]+.02]],.022,ink,satin);
    g.loft([[-.070,.35],[-.045,.82],[-.004,1],[.030,1],[.036,.92]].map(([v,k])=>({z:dz(m[2]+v),x:m[0],w:.170*k,top:m[1]+.058*k,bot:m[1]-.056*k,e:3.2})),{seg:close?20:8,sub:close?2:1,c:ink,m:satin});
    if(hi)grid(g,[-1,1].map(q=>[-1,1].map(k=>[m[0]+q*.066,m[1]+k*.042,dz(m[2]+.0375)])),bright,CHROME);}
   // Tail: lamps in dark frames at the corners, tailgate between them, plate in the bumper.
   blob(stern,[[.708,.560,.796],[.800,.560,.796],[.845,.560,.796]],ink,gloss,.005,{n:12,across:4,r0:.010,r1:.006});
   blob(side,[[4.205,.560,.796],[4.322,.560,.796]],ink,gloss,.004,{n:5,across:4,r0:.006,r1:.006});
   blob(stern,[[.722,.632,.784],[.836,.632,.784]],red,LIGHT,.011,{n:8,across:4,r0:.008,r1:.008});
   blob(side,[[4.222,.632,.784],[4.322,.632,.784]],red,LIGHT,.008,{n:4,across:4,r0:.006,r1:.006});
   blob(stern,[[.722,.570,.622],[.836,.570,.622]],clear,LENS,.011,{n:8,across:2,r0:.008,r1:.008});
   line(stern,dense([[0,.552],[.672,.552],[.690,.566],[.690,.920]],.14),.0050,shut,seal,.004);
   if(hi)line(stern,dense([[0,.900],[.690,.900]],.2),.0050,shut,seal,.004);
   blob(rear,[[-.02,.366,.516],[.176,.366,.516],[.200,.376,.506]],ink,satin,.003,{n:8,across:3,r0:0,r1:.012});
   // Glass hinges, and the catch in the middle of the pane's foot.
   if(hi){const p=ctx.screen(2,.05,.70);g.loft([[-.030,.8],[0,1],[.055,.8]].map(([v,k])=>({z:p[2]+v,x:p[0],w:.040*k,top:p[1]+.018-v*.7,bot:p[1]-.014-v*.9,e:3})),{seg:8,sub:1,c:grey,m:satin});}
   // Pressed channels along the rear of the roof.
   if(hi)for(const x of [.115,.270]){const W=t=>.0125*Math.sin(Math.PI*unit(t*1.0))**.4;grid(g,range(hero?16:8,t=>[-1,-.4,.4,1].map(k=>{const u=mix(.42,.90,t),q=ctx.screen(1,u,(x+k*W(t))/.60);return [q[0],q[1]+.0016-(Math.abs(k)<.9?.0:.001),q[2]];})),tint(paint,.30),PAINT);}
  });
  if(far)return;
  if(hi){const W=t=>.0125*Math.sin(Math.PI*unit(t))**.4;twin(()=>grid(g,range(hero?16:8,t=>[0,1].map(k=>{const q=ctx.screen(1,mix(.42,.90,t),k*W(t)/.60);return [q[0],q[1]+.0016,q[2]];})),tint(paint,.30),PAINT));
   const p=ctx.screen(2,.90,0);g.loft([[-.030,.8],[-.010,1],[.020,.9]].map(([v,k])=>({z:p[2]+v,x:0,w:.130*k,top:p[1]+.030-v,bot:p[1]-.020-v,e:3})),{seg:10,sub:1,c:dark,m:satin});}
  if(hi)letters(g,(x,y,l)=>front(-x,y,l),'REDLINE',0,.690,.330,.062,[.62,.02,.03],enamel,{lift:.013,pen:.24,flip:true});
  tag(ctx,.440,rear(0,.440,.006)[2],1,'BAD 92',[.86,.88,.90],[.08,.42,.66],.260,.112);
 },
 ss454(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,dz,pane,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.15),soft=tint(paint,.45),[b0,b1,bw,bf]=BED;
  twin(()=>{
   // Mouldings: the sides of the two bumpers, and one along the sill between the wheels.
   {const A=S.front,Z=A+G.WB,R=.418,cy=G.rF-.092,k=hero?1:close?.6:.25,ends=d=>Math.max(1-smooth((d-.08)/.16),smooth((d-4.72)/.14));
    const foot=d=>{const x=Math.min(Math.abs(d-A),Math.abs(d-Z));return x<R?Math.max(S.hem(d,0),cy+Math.sqrt(R*R-x*x)):S.hem(d,0);};
    for(const [p,r,y,h,n] of [[0,A-R-.004,.490,.034,8],[A+R+.004,Z-R-.004,.433,.024,26],[Z+R+.004,4.930,.433,.030,12]]){
     const lim=d=>y;shell(ctx,grid,range(Math.max(2,Math.round(n*k)),t=>mix(p,r,t)),lim,foot,(d,v)=>y-v,(d,v)=>{const e=ends(d);return h+.004*e-(.008*bump(v-.300,.016)+.018*smooth((.240-v)/.10))*(1-e)-e*.034*smooth(((d<2?.497:.441)-v)/.016);},paint,PAINT,.016);
     if(hi)for(const [q,f] of [[p,false],[r,true]])grid(g,range(4,t=>{const v=mix(y-.003,foot(q)+.003,t);return [side(q,v,-.012),side(q,v,h*.8-.012*smooth((.240-v)/.10))];}),soft,PAINT,f);
    }}
   // Two rows of lamps and grille with a painted bar between, amber blocks at the corners.
   for(const [y0,y1] of [[.526,.614],[.668,.768]]){
    blob(front,[[-.02,y0,y1],[.474,y0,y1]],ink,satin,.007,{n:12,across:3,r0:0,r1:.006,rim:[.006,shut,PAINT,.006]});
    if(hi)for(let j=0;j<(close?8:4);j++){const w=close?.0585:.117,x=j*w;blob(front,[[x+.004,y0+.006,(y0+y1)/2-.003],[x+w-.004,y0+.006,(y0+y1)/2-.003]],[.030,.031,.034],satin,.015,{n:4,across:2,r0:.005,r1:.005});blob(front,[[x+.004,(y0+y1)/2+.003,y1-.006],[x+w-.004,(y0+y1)/2+.003,y1-.006]],[.030,.031,.034],satin,.015,{n:4,across:2,r0:.005,r1:.005});}
    blob(front,[[.486,y0,y1],[.826,y0,y1]],bright,gloss,.004,{n:10,across:3,r0:.006,r1:.006,rim:[.004,shut,PAINT,.006]});
    blob(front,[[.494,y0+.007,y1-.007],[.652,y0+.007,y1-.007]],clear,LENS,.010,{n:8,across:3,r0:.006,r1:.006});
    blob(front,[[.660,y0+.007,y1-.007],[.820,y0+.007,y1-.007]],clear,LENS,.010,{n:8,across:3,r0:.006,r1:.006});
    if(close)flutes(ctx,front,.498,.816,y0+.014,y1-.014,hero?17:9,.0125);
    blob(front,[[.832,y0,y1],[.874,y0,y1]],indicator,LENS,.009,{n:5,across:3,r0:.006,r1:.004});
    blob(side,[[.010,y0,y1],[.070,y0,y1]],indicator,LENS,.007,{n:5,across:3,r0:.004,r1:.006});
   }
   if(far)return;
   // Deep bumper with a step across it and a little lamp in a notch at each side.
   blob(prow,[[.560,.150,.212],[.700,.150,.212]],soft,PAINT,.002,{n:8,across:3,r0:.010,r1:.010,rim:[.005,shut,PAINT,.004]});
   blob(prow,[[.590,.166,.200],[.676,.166,.200]],clear,LENS,.007,{n:6,across:2,r0:.008,r1:.008});
   // Bonnet with its raised middle, doors with the dark flag of the mirror.
   line(bonnet,[[.120,0],[.120,.560],[.136,.690],...range(hi?10:4,t=>[mix(.165,1.260,t),mix(.758,.862,smooth(t*1.15))]),[1.284,.845],[1.290,0]],.0050,shut,seal,.008);
   if(hi)blob((x,d,l)=>bonnet(d,x,l),[[-.02,1.206,1.226],[.250,1.206,1.226]],deep,seal,.006,{n:6,across:2,r0:0,r1:.02});
   const door=[[1.352,.978],[1.330,.900],[1.330,.176],[1.350,.158],[2.560,.158],[2.584,.180],[2.590,.968]];
   if(hi)line(side,dense(door,.12),.0052,shut,seal,.004);
   line(side,[[2.700,.160],[2.700,.962]],.0072,deep,seal,.004);line(bonnet,[[2.700,0],[2.700,.905]],.0060,deep,seal,.002);
   blob(side,[[2.330,.768,.846],[2.350,.758,.856],[2.480,.758,.856],[2.500,.768,.846]],ink,satin,.006,{n:10,across:3,r0:.020,r1:.020});
   blob(side,[[2.352,.790,.832],[2.480,.790,.832]],[.030,.031,.034],satin,.016,{n:8,across:2,r0:.010,r1:.010});
   // Dark rubber along the foot of the glass, and the triangle ahead of it.
   {const at=(d,y,l)=>{const p=pane(d,y);return [p[0]+l,p[1],p[2]];};
    if(hi)grid(g,[[1.520,.972,.985],[1.560,.972,1.030],[1.700,.972,1.150],[1.722,.972,1.040],[1.735,.972,.998]].map(([d,a,b])=>[a,b].map(y=>at(d,y,.007))),ink,satin,true);
    line(side,dense([[1.400,.948],[2.580,.948]],.2),.0120,ink,satin,.006);}
   {const m=[1.060,1.055,1.640];rod([[.900,.985,1.680],[m[0]-.03,m[1]-.03,m[2]+.02]],.026,ink,satin);
    g.loft([[-.075,.45,.50],[-.050,.85,.86],[-.004,1,1],[.036,1,1],[.043,.92,.92]].map(([v,a,b])=>({z:dz(m[2]+v),x:m[0],w:.200*a,top:m[1]+.092*b,bot:m[1]-.080*b,e:4})),{seg:close?22:8,sub:close?2:1,c:ink,m:satin});
    if(hi)grid(g,[-1,1].map(q=>[-1,1].map(k=>[m[0]+q*.082,m[1]+.006+k*.068,dz(m[2]+.0445)])),bright,CHROME);}
   // Tall lamps on the rear corners, red with a white square at the foot.
   blob(stern,[[.826,.592,.906],[.862,.588,.908],[.946,.592,.904]],red,LIGHT,.010,{n:10,across:5,r0:.010,r1:.004,rim:[.005,shut,PAINT,.006]});
   blob(side,[[4.812,.596,.898],[4.930,.592,.904]],red,LIGHT,.008,{n:6,across:5,r0:.018,r1:.004,rim:[.005,shut,PAINT,.006]});
   blob(stern,[[.852,.606,.654],[.916,.606,.654]],clear,LENS,.016,{n:5,across:2,r0:.006,r1:.006});
   // Tailgate: its edges, a rolled top, the handle.
   line(stern,dense([[0,.448],[.790,.448],[.808,.466],[.808,.962]],.14),.0062,deep,seal,.004);
   if(hi)line(stern,dense([[0,.930],[.800,.930]],.2),.0040,soft,PAINT,.004);
   blob(rear,[[-.02,.758,.846],[.092,.758,.846],[.112,.770,.834]],ink,satin,.006,{n:8,across:3,r0:0,r1:.016});
   if(hi)blob(rear,[[-.02,.784,.816],[.080,.784,.816]],[.030,.031,.034],satin,.018,{n:5,across:2,r0:0,r1:.012});
   blob(rear,[[-.02,.300,.398],[.190,.300,.398],[.210,.310,.388]],soft,PAINT,.002,{n:8,across:3,r0:0,r1:.012,rim:[.006,shut,PAINT,.004]});
  });
  // ---- the open bed: ribbed floor, dimpled walls, a round wheel box to each side ----
  const near=.004,edge=d=>bonnet(d,bw)[2]-dz(0),d0=edge(b0)+near,d1=edge(b1)-near,wall=[tint(paint,.80),PAINT];
  twin(()=>{
   const n=far||!hi?1:close?17:9;
   if(n<2)grid(g,[d0,d1].map(d=>[[0,bf,dz(d)],[bw-near,bf,dz(d)]]),...wall);
   else{const xs=[];for(let j=0;j<n;j++){const a=j/n*(bw-near),w=(bw-near)/n;xs.push([a,j%2?.012:0],[a+w*.72,j%2?.012:0]);}xs.push([bw-near,0]);
    grid(g,[d0,d1].map(d=>xs.map(([x,h])=>[x,bf+h,dz(d)])),...wall);}
   grid(g,range(far?1:hi?6:2,t=>{const d=mix(d0,d1,t);return [[bw-near-.014,bf,dz(d)],[bw-near-.012,.900,dz(d)],[bw-near-.012,.928,dz(d)],[bw+.004,.9675,dz(d)]];}),...wall);
   grid(g,[0,bw].map(x=>[[x,bf,dz(d0)],[x,.9665,dz(d0)]]),...wall);
   if(far)return;
   // (the wheel box: a half drum cut off flat at its sides, a little flange along the floor)
   const c=S.front+G.WB,R=.400,N=hero?20:close?12:7;
   const arch=(r,x)=>range(N,t=>{const a=Math.PI*t;return [x,bf+.002+Math.sin(a)**.8*r*.66,dz(c-Math.cos(a)*r)];});
   const rows=[arch(R,bw),arch(R,.590),arch(R-.010,.566),arch(R-.034,.556)];grid(g,rows,...wall,true);
   grid(g,[rows[3],rows[3].map(([x,,z])=>[x-.002,bf+.002,z])],...wall);
   if(!hi)return;
   // Pressed pockets down the walls.
   for(const d of [2.90,3.06,3.22,4.36,4.52,4.68])blob((y,z,l)=>[bw-near-.0085-l,y,dz(z)],[[.560,d-.045,d+.045],[.860,d-.030,d+.030]],tint(paint,.34),PAINT,.004,{n:8,across:2,r0:.012,r1:.012});
  });
  // Inner face of the tailgate with its six shovel-shaped pockets.
  grid(g,range(3,u=>[bf-.02,.9665].map(y=>[mix(-.795,.795,u),y,dz(d1)])),...wall);
  if(hi)for(let j=0;j<6;j++){const x=-.650+j*.260;grid(g,[[.560,.092],[.700,.066],[.860,.034]].map(([y,w])=>[-1,1].map(k=>[x+k*w,y,dz(d1-.004)])),tint(paint,.30),PAINT);
   if(close)grid(g,[[.560,.092,.004],[.590,.086,.022],[.600,.084,.004]].map(([y,w,l])=>[-1,1].map(k=>[x+k*w,y,dz(d1-l)])),...wall);}
  if(far)return;
  // Three bars across the back window.
  if(hi)for(const u of [-.40,0,.40])grid(g,range(6,t=>[-1,1].map(k=>{const q=ctx.screen(2,mix(.10,.86,t),u*.88+k*.012);return [q[0],q[1]+.002,q[2]+.009];})),ink,satin);
  tag(ctx,.348,rear(0,.348,.006)[2],1,'BIG 454',[.012,.012,.013],[.30,.62,.88],.290,.092);
  // Twin pipes side by side under the right-hand corner.
  for(const x of [.560,.640])drum([x,.196,4.560],'z',[[.030,-.30],[.031,.030],[.034,.036],[.028,.040],[.024,.032],[.023,-.05]],steel,METAL,hero?18:close?12:7);
  if(hi)for(const x of [.560,.640])drum([x,.196,4.560],'z',[[.024,-.012],[.0005,-.014]],black,grille,10);
 },
 };
}

export function openers25e(kit,{lid,tools,moving,each,carve,lacquer}){
 const {C,CHROME,METAL,black,dark,grey,steel,red,rubber,enamel,grille,range,grid,pair,tint}=kit;
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),cast=C(.36,.75,.1),alloy=[.40,.41,.43],ink=[.012,.013,.015],silver=C(.30,.88,.20),scarlet=[.42,.012,.014],chrome=[steel,CHROME];
 return {
 // A blown V6 set well back in a black bay: ribbed bright covers, a fat black trunk across the front.
 typhoon(ctx,parts){
  const {g,dz,paint,PAINT}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),hinge=[7,0,1.000,1.052];
  lid(ctx,parts,{outline:[...edgeOf(ctx,[[.140,0],[.140,.300],[.140,.600]]),...range(6,t=>[mix(.628,.690,t),mix(.150,1.035,t)]),[.672,1.050],[0,1.054]],hinge,floor:.44,narrow:.62,from:.170,
   ribs:[[.022,[[.05,.22],[.48,.23],[.57,.34],[.60,.84],[.52,.97],[.05,.98]]],[.018,[[.08,.56],[.52,.92]]],[.018,[[.08,.62],[.50,.28]]]]});
  // Hinge arms in body colour, inner wings, bulkhead.
  moving(ctx,hinge,()=>pair(g,()=>rod([[.500,.960,.990],[.505,.880,.900],[.500,.800,.880]],.026,paint,PAINT,8)));
  grid(g,range(4,u=>[.50,.930].map(y=>[mix(-.62,.62,u),y,dz(1.030)])),paint,PAINT);
  pair(g,()=>{form(.560,[[.46,.10,.45,.700],[.54,.18,.45,.780],[.86,.18,.45,.790],[.96,.10,.45,.720]],ink,satin,{e:2.6,seg:18});box(.610,.800,.590,.018,.10,.82,ink,satin);});
  box(0,.640,.215,1.08,.300,.050,ink,grille);form(0,[[.180,1.18,.785,.820],[.200,1.22,.780,.828],[.262,1.22,.780,.828],[.280,1.18,.785,.820]],ink,satin,{e:5,seg:16,sub:1});
  // Block, covers canted either side of the plenum.
  box(0,.560,.720,.44,.24,.50,dark,cast);
  form(.115,[[.560,.15,.720,.830],[.585,.19,.710,.850],[.880,.19,.710,.862],[.905,.15,.720,.840]],[.52,.50,.50],silver,{e:4,seg:18});each(6,.605,.865,d=>box(.115,.858,d,.17,.010,.014,scarlet,enamel));
  drum([.115,.856,.735],'y',[[.034,0],[.034,.012],[.0005,.013]],ink,gloss,18);
  form(-.135,[[.590,.16,.720,.820],[.612,.21,.710,.846],[.900,.21,.710,.856],[.925,.16,.720,.830]],[.52,.50,.50],silver,{e:4,seg:18});each(7,-.215,-.055,x=>box(x,.852,.760,.010,.012,.26,ink,satin));
  pair(g,()=>each(3,.60,.86,d=>pipe([[.215,.770,d],[.290,.760,d],[.330,.680,d+.02]],.020,alloy,silver,9)));
  // Turbo low on one side, belt drive in front, alternator and pump.
  drum([.330,.720,.520],'z',[[.0005,-.070],[.050,-.066],[.086,-.050],[.092,-.010],[.070,.020],[.040,.030],[.060,.045],[.062,.080],[.0005,.084]],alloy,cast,22);pipe([[.330,.800,.500],[.300,.850,.460],[.200,.850,.400]],.036,scarlet,rubber,12);
  drum([-.270,.740,.500],'z',[[.0005,-.060],[.056,-.056],[.064,-.030],[.064,.040],[.050,.060],[.0005,.062]],alloy,cast,20);each(8,0,2*Math.PI*7/8,a=>box(-.270+.046*Math.cos(a),.740+.046*Math.sin(a),.438,.012,.012,.010,ink,satin));
  for(const [x,y,r] of [[0,.620,.075],[.150,.690,.045],[-.140,.690,.045],[0,.760,.050]])drum([x,y,.500],'z',[[.0005,-.028],[r*.8,-.026],[r,-.016],[r,.016]],alloy,METAL,20);
  // The trunk from the filter box round to the turbo, its collar at one end.
  pipe([[.250,.800,.400],[.060,.770,.345],[-.180,.760,.350],[-.330,.780,.420]],.050,ink,rubber,16);drum([.262,.806,.408],'x',[[.056,-.016],[.060,0],[.056,.016]],scarlet,enamel,18);drum([-.335,.782,.425],'x',[[.054,-.014],[.058,0],[.054,.014]],steel,METAL,18);
  form(-.430,[[.330,.16,.600,.800],[.350,.19,.590,.816],[.520,.19,.590,.822],[.540,.16,.600,.806]],ink,satin,{e:4.5,seg:14});each(3,.375,.495,d=>box(-.430,.823,d,.17,.008,.016,ink,gloss));
  // Red battery, coolant tank, master cylinder, washer bottle.
  form(-.480,[[.600,.17,.640,.820],[.618,.20,.630,.836],[.800,.20,.630,.840],[.818,.17,.640,.824]],scarlet,enamel,{e:5,seg:14});for(const d of [.655,.760])cap(-.480,.842,d,.012,d<.7?steel:grey,METAL);
  form(.470,[[.320,.14,.620,.800],[.340,.17,.610,.814],[.480,.17,.610,.818],[.500,.14,.620,.802]],[.56,.57,.58],satin,{e:4,seg:14});drum([.410,.818,.300],'y',[[.040,-.06],[.040,.006],[.034,.012],[.0005,.013]],alloy,silver,18);drum([.410,.831,.300],'y',[[.022,0],[.014,.002]],scarlet,enamel,16);
  form(.500,[[.600,.13,.660,.810],[.615,.16,.650,.826],[.760,.16,.650,.830],[.775,.13,.660,.812]],[.56,.57,.58],silver,{e:5,seg:14});
  rod([[-.400,.850,.960],[-.400,.840,.880]],.032,alloy,cast,12);cap(-.400,.880,.920,.024,ink);
  pipe([[-.060,.840,.480],[-.080,.830,.620]],.014,ink,rubber,8);pipe([[.020,.830,.440],[.030,.870,.560],[.030,.850,.700]],.016,ink,rubber,8);
 },
 // The big V8 with bright covers in a bay plated like the body; the tailgate comes down as the lid goes up.
 ss454(ctx,parts){
  const {g,dz,paint,PAINT}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),hinge=[7,0,.972,1.288],gate=[7,0,.455,4.800],P=[tint(paint,.85),PAINT];
  const [,b1,bw,bf]=BED;
  // The tailgate first: both its skins and whatever is on them, cut free of the corner posts.
  carve(ctx,[
   {pick:([x,y,d],t)=>t>=parts.features&&d>4.700&&d<4.90&&Math.abs(x)<.800&&y>.455,hinge:gate},
   {pick:([x,y,d],t)=>t<parts.cabin&&d>4.700&&y>.43&&Math.abs(x)<.90,cut:[[1,0,0,.806],[-1,0,0,.806],[0,-1,0,-.450],[0,0,-1,-4.735]],hinge:gate},
  ],kit);
  moving(ctx,gate,()=>pair(g,()=>grid(g,[.460,.962].map(y=>[4.768,4.832].map(d=>[.8055,y,dz(d)])),...P)));
  pair(g,()=>grid(g,[.450,.964].map(y=>[4.765,4.828].map(d=>[.8075,y,dz(d)])),tint(paint,.30),PAINT,true));
  grid(g,[4.750,4.830].map(d=>range(3,u=>[mix(-.805,.805,u),.449,dz(d)])),tint(paint,.30),PAINT,true);
  lid(ctx,parts,{outline:[...edgeOf(ctx,[[.120,0],[.120,.30],[.120,.560],[.136,.690]]),...range(7,t=>[mix(.758,.862,smooth(t*1.15)),mix(.165,1.260,t)]),[.845,1.284],[0,1.290]],hinge,floor:.40,narrow:.78,from:.170,
   ribs:[[.024,[[.05,.20],[.60,.22],[.70,.36],[.76,1.02],[.66,1.14],[.05,1.15]]],[.020,[[.20,.42],[.64,1.08]]]]});
  moving(ctx,hinge,()=>pair(g,()=>rod([[.640,.930,1.210],[.650,.850,1.110],[.640,.780,1.080]],.030,paint,PAINT,8)));
  // Plated bay: bulkhead, broad inner wings stepping down to the engine.
  grid(g,range(4,u=>[.45,.900].map(y=>[mix(-.78,.78,u),y,dz(1.262)])),...P);
  pair(g,()=>{
   form(.590,[[.360,.30,.42,.740],[.420,.38,.42,.800],[1.020,.38,.42,.826],[1.090,.30,.42,.770]],...P,{e:3.4,seg:20});
   form(.590,[[.460,.24,.800,.822],[.480,.27,.800,.832],[.720,.27,.800,.838],[.740,.24,.800,.830]],...P,{e:5,seg:14});each(4,.510,.690,d=>box(.590,.838,d,.22,.010,.016,tint(paint,.4),PAINT));
  });
  box(0,.620,.225,.92,.330,.055,ink,grille);form(0,[[.190,1.30,.775,.806],[.210,1.34,.770,.814],[.285,1.34,.770,.814],[.305,1.30,.775,.806]],...P,{e:5,seg:16,sub:1});
  // Block, covers with a flat along the top, manifold with paired runners, throttle body and its lid.
  box(0,.540,.830,.44,.28,.62,dark,cast);
  pair(g,()=>{form(.255,[[.520,.13,.660,.780],[.545,.17,.650,.806],[1.080,.17,.650,.822],[1.105,.13,.660,.796]],[.50,.51,.52],silver,{e:3.4,seg:20});each(6,.60,1.04,d=>drum([.330,.792+(d-.6)*.026,d],'y',[[.009,0],[.008,.010],[.0005,.011]],steel,METAL,7));
   each(6,.590,1.040,d=>pipe([[.050,.830,d],[.120,.815,d],[.165,.755,d]],.027,...P,10));
   pipe([[.340,.640,.60],[.420,.620,.66],[.430,.520,.80]],.034,alloy,cast,10);});
  form(0,[[.560,.15,.720,.840],[.590,.20,.710,.858],[1.060,.20,.710,.870],[1.090,.15,.720,.846]],...P,{e:4,seg:18});box(0,.872,.720,.130,.016,.110,...P);
  drum([0,.846,.980],'y',[[.120,0],[.128,.010],[.128,.040],[.110,.050],[.020,.052],[.012,.066],[.0005,.068]],...P,30);
  // The front of the engine: a fluted blower drum, two pumps, pulleys.
  drum([0,.720,.450],'z',[[.0005,-.052],[.052,-.050],[.060,-.036],[.088,.030],[.092,.070],[.0005,.074]],alloy,silver,24);each(9,0,2*Math.PI*8/9,a=>rod([[.056*Math.cos(a),.720+.056*Math.sin(a),.408],[.088*Math.cos(a),.720+.088*Math.sin(a),.478]],.006,steel,CHROME,5));
  pair(g,()=>drum([.235,.700,.455],'z',[[.0005,-.056],[.040,-.052],[.066,-.036],[.070,-.004],[.050,.010],[.060,.024],[.060,.060],[.0005,.062]],alloy,silver,20));
  for(const [x,y,r] of [[0,.560,.090],[.130,.610,.040]])drum([x,y,.440],'z',[[.0005,-.028],[r*.8,-.026],[r,-.016],[r,.016]],alloy,METAL,20);
  pipe([[.110,.800,.52],[.200,.830,.42],[.240,.790,.32]],.028,ink,rubber,12);pipe([[-.120,.680,.44],[-.260,.620,.38],[-.320,.560,.30]],.030,ink,rubber,12);
  // Battery, brake booster, bottle.
  form(-.520,[[.250,.18,.640,.790],[.268,.22,.630,.806],[.400,.22,.630,.812],[.418,.18,.640,.796]],ink,satin,{e:5,seg:14});for(const x of [-.590,-.450])cap(x,.812,.330,.012,x<-.5?red:grey,enamel);
  drum([-.420,.800,1.180],'z',[[.096,-.05],[.104,0],[.096,.03]],...P,24);drum([-.420,.800,1.110],'z',[[.030,-.08],[.030,.02]],alloy,METAL,12);form(.460,[[.260,.14,.640,.780],[.275,.17,.630,.796],[.390,.17,.630,.800],[.405,.14,.640,.784]],[.60,.60,.58],enamel,{e:4,seg:14});cap(.460,.802,.330,.024,ink);
  pipe([[.300,.830,1.180],[.200,.860,1.120],[.110,.850,1.060]],.012,scarlet,rubber,6);
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES25E,wheels:WHEELS25E,features:features25e,openers:openers25e};
