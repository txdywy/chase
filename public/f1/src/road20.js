// The 2020 Red Line Club release, in the form of road26.js: the first year's fastback as the castings of 1968
// drew it, nose down on small front wheels, a scoop with two windows in its bonnet. From the maker's photographs
// and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {bigBlock} from './road22.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
// Half the width of the bonnet, and its rear edge.
const EDGE=d=>mix(.655,.625,unit(d/1.3)),LID=1.345;

export const SHAPES20={
 mustang67:{
  thin:true,front:.790,length:4.520,fairing:.10,crisp:.012,clearance:.040,ownDoors:true,
  shoulder:[.085,.070],sill:.280,flare:[0,.5,.6],sidewall:[.006,.006],
  shoulderAt(d){const e=1-smooth(d/.24),b=1-smooth((4.520-d)/.30);return [.085-.045*e-.040*b,.070-.036*e-.030*b];},
  body:[[0,.832,.776,.846],[.05,.850,.790,.862],[.18,.874,.806,.878],[.42,.905,.832,.888],[.80,.934,.862,.895],[1.20,.954,.886,.893],[1.55,.966,.904,.888],[2.10,.940,.914,.880],[2.60,.940,.930,.884],[2.80,.950,.950,.892],[2.95,.966,.984,.902],
   [3.10,.996,1.010,.914],[3.30,1.036,1.024,.916],[3.54,1.070,1.030,.918],[3.85,1.090,1.028,.908],[4.10,1.050,1.014,.895],[4.30,1.006,.990,.882],[4.44,.967,.962,.872],[4.520,.938,.936,.862]],
  nose:[[.250,.150],[.300,.094],[.370,.052],[.420,.034],[.540,.024],[.660,.014],[.730,.002],[.776,.008]],
  tail:[[.400,.170],[.450,.090],[.520,.040],[.620,.026],[.760,.016],[.880,.002],[.936,.012]],
  sweep:[.060,.035],
  roof:[[1.66,1.052],[1.80,1.178],[1.92,1.270],[2.03,1.324],[2.30,1.350],[2.60,1.350],[2.88,1.330],[3.10,1.292],[3.30,1.244],[3.60,1.178],[3.88,1.116],[4.02,1.080]],pull:.070,
  cabin:{a:1.560,b:2.000,c:3.120,d:3.990,base:.750,roof:.592,door:2.860,quarter:2.900,drop:.085,crown:.038,round:.085,blend:.24,margin:[.930,.800],trim:.018,frit:.965},
  seat:2.46,trimming:['#dedad0','#c6c1b5',true],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // the lid lies proud of a groove beside each wing, a fine spine down its middle
   const on=smooth((d-.02)/.04)*(1-smooth((d-LID)/.060)),X=EDGE(d);
   return yc+(yh-yc)*f*f+on*(.013*(1-smooth((x-X+.030)/.060))+.008*bump(x,.020))-.012*bump(x-.62,.16)*smooth((d-4.0)/.3);
  },
  sideWidth(d,y,{w,t,top,axles}){
   // the hollow of the flank closes in a tall scallop ahead of the rear wheel; round hips over that, a crease along the wing
   let o=0;axles.forEach(([a,r],k)=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,(k?.018:.016)*smooth(((k?.110:.085)-q)/.075)*smooth((top-.010-y)/.09));});
   const e=2.985+.16*(y-.67),cut=smooth((d-1.20)/.60)*(1-smooth((d-e)/.060)),c=y-mix(.775,.800,unit((d-1.2)/1.7));
   return w-.012+(c>0?.012*Math.exp(-c/.08):.012*bump(c,.090))-cut*.042*smooth((.785-y)/.050)*smooth((y-.460)/.20)-.048*t**2.4+o;
  },
  hem:(d,open)=>Math.max(open,mix(.050,0,smooth(d/.35)),.445*smooth((d-3.90)/.24)),floor:d=>mix(.260,.440,smooth((d-3.75)/.4)),
 },
};

export const WHEELS20={
 // five bright spokes with squared ends, almost flush in front, down in a deep dish behind
 mustang67:{count:5,width:.0360,lip:.030,twist:0,caliper:'#33363a',dish:.070,polished:true,hub:true,bright:true,taper:[1.30,1.0,.92,1.15],cap:'#b9bab8',
  front:{count:5,width:.0300,lip:.022,twist:0,caliper:'#33363a',dish:.022,polished:true,hub:true,bright:true,taper:[1.25,1.0,.92,1.12],cap:'#b9bab8'}},
};

const edgeOf=(ctx,pts)=>pts.map(([d,x])=>[x,ctx.bonnet(d,x)[2]-ctx.G.z0]);

export function features20(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,red,rubber,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{blade,dense}=forms26(kit),{hoop}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],pearl=[.82,.85,.88];
 return {
 mustang67(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx),shut=tint(paint,.12);
  const disc=(f,x,y,r,l,rings)=>{const n=close?(hero?28:16):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+r*k*Math.cos(t*2*Math.PI),y+r*k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  const form=(x,rows,c,m,{e=4,seg=14}={})=>g.loft(rows.map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e})),{seg:far?6:hero?seg:close?10:6,sub:1,c,m});
  twin(()=>{
   // ---- face: the rolled lip of the bonnet, a wide dark mouth in a bright frame, a lamp let into the end of each wing ----
   {const m=far?3:hero?14:close?9:5,fall=x=>1-smooth((Math.abs(x)-.560)/.085);
    grid(g,range(m,t=>{const x=mix(0,.640,t),q=bonnet(.060,x,.002),k=.35+.65*fall(x);return [q,[x,q[1]-.010,dz(.022)],[x,q[1]-.030,dz(-.006*k)],[x,.768,dz(-.024*k)],[x,.735,dz(-.026*k)],[x,.712,dz(-.014*k)],[x,.704,dz(.012)]];}),paint,PAINT);}
   blob(prow,[[-.02,.452,.688],[.560,.452,.688],[.618,.456,.682],[.640,.480,.660]],...chrome,.006,{n:hero?24:close?14:8,across:close?6:3,r0:0,r1:.028});
   blob(prow,[[-.02,.482,.650],[.500,.482,.646],[.560,.498,.632],[.582,.530,.604]],coal,grille,.016,{n:hero?22:close?14:7,across:4,r0:0,r1:.024});
   if(hi)for(const y of [.522,.566,.610])line(prow,[[.150,y],[.545,y]],.0055,ink,gloss,.024);
   if(close)line(prow,[[.150,.566],[.530,.566]],.0120,coal,satin,.026);
   // (an own mark in the frame in the middle: three slanted bars)
   if(!far){blob(prow,[[-.02,.512,.620],[.112,.512,.620],[.130,.518,.614]],[.72,.74,.76],METAL,.030,{n:8,across:3,r0:0,r1:.012});blob(prow,[[-.02,.524,.608],[.106,.524,.608],[.116,.528,.604]],ink,satin,.034,{n:8,across:3,r0:0,r1:.006});}
   if(far)disc(prow,.762,.572,.070,.012,[[.0005,1,0,pearl,LENS]]);
   else{disc(prow,.762,.572,.098,.004,[[.86,1.06,.010,paint,PAINT],[.62,.88,.004,tint(paint,.7),PAINT]]);disc(prow,.762,.572,.064,.012,[[.92,1.10,.002,...chrome],[.55,.96,.020,pearl,LENS],[.0005,.57,.030,[.90,.92,.95],LENS]]);}
   // Bumper: one slim blade a little wider than the car, turned round at the ends.
   blade(ctx,prow,0,far?[[.388,0],[.436,.060],[.488,0]]:[[.384,-.02],[.390,.030],[.408,.052],[.436,.060],[.462,.052],[.482,.030],[.488,-.02]],...chrome,{end:1.03,tuck:.030});
   // (its pan hangs upright from the bumper, plain paint: a stripe seen from above does not run down it)
   if(!far)grid(g,[.386,.330,.262,.246].map((y,k)=>range(close?10:5,t=>{const p=prow(mix(0,.830,t),.386,.012);return [p[0]*(1-.05*unit((.386-y)/.14)),y,p[2]+(k===3?.030:.012*unit((.386-y)/.12))];})),paint,PAINT,true);
   if(hi)line(prow,[[.470,.270],[.470,.372]],.0050,shut,seal,.008);
   if(far)return;
   // ---- bonnet: its shut line, the scoop, cowl ----
   line(bonnet,[...range(close?12:5,t=>{const d=mix(.045,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.600],[LID+.004,0]],.0090,deep,seal,.003);
   {// a tall frame that comes to a point in front, two windows in it either side of the spine
    const tip=x=>mix(.445,.610,unit(x/.262)),out=[[0,.445],[.262,.610],[.292,.660],[.280,1.050],[.250,1.085],[0,1.085]],at=(x,d,l)=>bonnet(d,Math.max(0,x),l);
    const ring=k=>out.map(([x,d])=>[x*k[0],mix(.800,d,k[1])]);
    grid(g,[[1.07,1.04,-.002],[1,1,.010],[.90,.925,.054],[.86,.895,.062]].map(k=>ring(k).map(([x,d])=>at(x,d,k[2]))),paint,PAINT);
    // the frame's flat top, its windows' edges, what is seen through them
    const top=ring([.86,.895]),win=[[.026,.560],[.170,.660],[.186,.690],[.180,.985],[.168,1.000],[.026,1.000]],hem=[[0,.482],[.225,.630],[.251,.675],[.241,1.024],[.215,1.055],[0,1.055]];void hem;
    grid(g,[top,win].map((r,i)=>r.map(([x,d])=>at(x,d,i?.060:.062))),paint,PAINT);
    grid(g,[win,win.map(([x,d])=>[mix(x,.10,.03),mix(d,.8,.03)])].map((r,i)=>r.map(([x,d])=>at(x,d,i?.012:.060))),tint(paint,.6),PAINT);
    grid(g,[[0,.545],[.026,.545],[.026,1.010],[0,1.010]].reduce((a,p,i)=>(i%2?a.at(-1).push(p):a.push([p]),a),[]).map((r,i)=>(i?[...r].reverse():r).map(([x,d])=>at(x,d,.0605))),paint,PAINT);
    grid(g,[.545,.80,1.005].map(d=>[0,.10,.190].map(x=>at(Math.min(x,mix(.03,.19,unit((d-.53)/.14))),d,.009))),deep,seal);
    if(hi){// (the bright lid of the air filter, a pipe and the edge of a rocker cover)
     const n=close?14:7;grid(g,[.0,.55,.90,1].map((k,i)=>range(n,t=>{const a=mix(-Math.PI/2,Math.PI/2,t),x=.150*k*Math.cos(a),d=.755+.150*k*Math.sin(a);return at(Math.min(Math.max(.022,x),d<.66?mix(.03,.17,(d-.56)/.10):.180),Math.max(.572,d),[.034,.033,.028,.012][i]);})),...chrome);
     rod([[.040,bonnet(.95,.04)[1]+.020,.950],[.170,bonnet(.95,.17)[1]+.020,.950]],.011,...chrome,close?8:5);rod([[.150,bonnet(.95,.15)[1]+.014,.870],[.150,bonnet(.95,.15)[1]+.014,.992]],.013,...chrome,close?8:5);}}
   // (the painted end of the fastback, from the glass down to the deck)
   grid(g,range(close?6:3,q=>range(close?8:4,u=>{const p=screen(2,Math.min(.985,mix(.925,1.05,q)),u*.985);return q>.99?bonnet(p[2]-dz(0)+.050,p[0],.0015):[p[0],p[1]+.005,p[2]+.003];})),paint,PAINT);
   if(hi){const w=.0085;g.tube([...range(6,t=>{const p=screen(0,mix(0,.97,t),.975);return [p[0]+.002,p[1]+.006,p[2]];}),...range(6,t=>{const p=screen(0,.985,mix(.955,0,t));return [p[0],p[1]+.006,p[2]];})],w,w*.8,{sides:hero?6:4,c:ink,m:satin});}
   if(close)rod([[.30,.985,1.560],[.34,1.010,1.640],[.10,1.050,1.700]],.0050,ink,satin,5);
   // Rear glass, flush in a black frame.
   const U=t=>mix(.915,.735,t/.930),pane2=(t,u,l)=>{const p=screen(2,t,u);return [p[0],p[1]+l,p[2]+l*.5];};
   grid(g,range(close?8:3,q=>[0,.5,1].map(k=>{const t=mix(0,.930,q);return pane2(t,mix(U(t),.995,k),.0085);})),paint,PAINT);
   if(hi)g.tube([...range(5,u=>pane2(.930,u*U(.930),.005)),...range(8,q=>{const t=mix(.930,.050,q);return pane2(t,U(t),.005);}).slice(1),...range(5,u=>pane2(.045,U(.05)*(1-u),.005)).slice(1)],.0110,.0060,{sides:hero?6:4,c:ink,m:gloss});
   // ---- tail: a dished pale panel (painted by the livery) with three upright lamps a side, bright blade under it ----
   for(const x of [.548,.640,.732])blob((v,u,l)=>stern(x+u,v,l),[[.650,-.016,.016],[.676,-.022,.022],[.780,-.022,.022],[.804,-.017,.017]],red,LIGHT,.020,{n:hero?14:close?9:6,across:close?4:2,r0:.014,r1:.016,rim:far?null:[.0050,tint(paint,.5),seal,.004]});
   line(stern,[[0,.606],[.790,.606]],.0060,shut,seal,.004);
   blade(ctx,stern,0,far?[[.500,0],[.550,.045],[.600,0]]:[[.500,-.02],[.506,.030],[.528,.046],[.560,.050],[.586,.040],[.598,.022],[.602,-.02]],...chrome,{end:1.02,back:true,tuck:.030});
   if(hi)blade(ctx,stern,.86,[[.590,-.01],[.596,.030],[.640,.034],[.680,.022],[.690,-.01]],...chrome,{end:1.02,back:true,tuck:.020});
   blob(stern,[[-.02,.420,.496],[.700,.420,.496],[.760,.440,.492]],ink,satin,.004,{n:12,across:3,r0:0,r1:.014});
   // Four plated stubs a side under the sill behind the front wheel.
   if(hi)for(let j=0;j<(close?4:3);j++){const d=1.395+j*(close?.076:.110);rod([[.730,.330,d-.030],[.830,.312,d],[.884,.284,d+.014]],.029,...chrome,close?(hero?12:8):5);if(close)drum([.8860,.283,d+.015],'x',[[.029,-.004],[.018,.008],[.0005,.010]],...chrome,hero?12:8);}
   if(hi)line(side,dense([[1.210,.300],[3.100,.300]],.16),.0080,ink,satin,.004);
  });
  if(!far){
   // ---- what hangs under it: sump, a deep axle on leaf springs ----
   const Z=S.front+G.WB;box(0,.270,2.25,1.36,.020,2.30,ink,satin);
   form(0,[[.560,.30,.250,.420],[.620,.36,.215,.420],[1.000,.36,.215,.420],[1.080,.30,.250,.420]],ink,gloss,{e:4});
   rod([[-.70,G.rR,Z],[.70,G.rR,Z]],.040,ink,gloss,close?12:6);drum([0,G.rR,Z+.02],'z',[[.0005,-.16],[.120,-.12],[.160,-.02],[.150,.05],[.110,.10],[.0005,.13]],ink,gloss,close?20:8);
   if(hi)for(const x of [-.42,.42]){rod([[x,.420,Z-.60],[x,.300,Z-.05],[x,.300,Z+.05],[x,.430,Z+.62]],.022,ink,satin,6);rod([[x*1.12,.300,Z+.03],[x*1.0,.560,Z+.16]],.026,coal,gloss,close?10:5);}
   rod([[-.62,G.rF,S.front],[.62,G.rF,S.front]],.030,ink,satin,6);
  }
  // Red line round each tyre, close to its edge.
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.013,.0010],[R-.015,.0060],[R-.030,.0060],[R-.032,.0010]],[.66,.020,.016],enamel);}
  // the mark
  if(hi)for(const x of [-.042,0,.042])grid(g,[[-.010,.540],[.010,.592]].map(([o,y])=>[-.010,.010].map(w=>prow(x+o+w,y,.0365))),[.80,.81,.82],METAL);
 },
 };
}

const tone=(c,k)=>c.map(v=>v*k+.001);

export function openers20(kit,{lid,tools,moving,each}){
 const {C,CHROME,METAL,steel,red,black,rubber,enamel,grille,range,grid,pair}=kit;
 const satin=C(.42,.1,.35),silver=C(.30,.88,.20),ink=[.012,.013,.015],chrome=[steel,CHROME];
 return {
 // The lid turns up at the cowl, over an engine and a bay plated all through.
 mustang67(ctx,parts){
  const {g,dz,bonnet,paint,PAINT}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),hinge=[7,0,.968,LID],X=d=>EDGE(d)+.010;
  lid(ctx,parts,{carry:([x,y,d])=>d<.055&&Math.abs(x)<.655&&y>.700&&(d<.004||y>.80)||Math.abs(x)<.30&&d>.43&&d<1.10&&y>bonnet(d,Math.abs(x))[1]+.005,outline:[...edgeOf(ctx,[[.040,0],[.040,.30],[.040,.600]]),...range(7,t=>{const d=mix(.060,LID-.03,t);return [X(d),d];}),[.600,LID],[0,LID+.004]],hinge,floor:.38,narrow:.60,from:.120,lining:[[.40,.41,.42],silver],
   ribs:[[.020,[[.32,.20],[.52,.30],[.52,1.14],[.44,1.26],[.05,1.27]]],[.016,[[.33,.30],[.34,1.10],[.05,1.12]]],[.016,[[.05,.20],[.32,.20]]]]});
  moving(ctx,hinge,()=>pair(g,()=>box(.480,.905,1.265,.028,.05,.13,paint,PAINT)));
  pair(g,()=>{
   grid(g,range(8,t=>{const d=mix(.10,1.31,t),y=Math.min(.86,bonnet(d,.60)[1]-.045);return [[.632,y],[.590,y-.012],[.555,y-.110],[.530,.370]].map(([x,v])=>[x,v,dz(d)]);}),...chrome,true);
   form(.520,[[.500,.10,.38,.640],[.590,.20,.38,.745],[.790,.24,.38,.780],[.980,.20,.38,.755],[1.060,.10,.38,.650]],[.62,.63,.65],silver,{e:2.6,seg:20});drum([.490,.770,.790],'y',[[.040,0],[.040,.012],[.016,.016],[.012,.032],[.0005,.034]],...chrome,16);
   rod([[.490,.800,.790],[.280,.820,1.290]],.0105,...chrome,8);
  });
  // Slotted shelf over the grille, cooler and fan.
  grid(g,range(8,u=>[[.030,.722],[.090,.734],[.215,.728],[.225,.690]].map(([d,y])=>[mix(-.625,.625,u),y,dz(d+.02)])),...chrome);
  for(let j=-4;j<5;j++)box(j*.120,.738,.165,.070,.006,.045,ink,satin);
  box(0,.540,.300,.76,.320,.060,ink,grille);form(0,[[.262,.62,.690,.752],[.280,.68,.686,.764],[.330,.68,.686,.764],[.348,.62,.690,.752]],...chrome,{e:4,seg:16});cap(.180,.768,.305,.028,...chrome);
  drum([0,.560,.372],'z',[[.215,-.03],[.215,.03],[.205,.05],[.196,.03]],ink,satin,30);each(7,0,2*Math.PI*6/7,a=>grid(g,[.036,.100,.180].map(r=>[[r*Math.cos(a-.12),.560+r*Math.sin(a-.12),dz(.386)],[r*Math.cos(a+.16),.560+r*Math.sin(a+.16),dz(.412)]]),steel,CHROME,true));
  for(const [x,y,r] of [[0,.560,.070],[-.200,.670,.050],[.190,.640,.052],[0,.420,.078]])drum([x,y,.478],'z',[[.0005,-.024],[r*.8,-.022],[r,-.014],[r,.014]],...chrome,18);pipe([[-.200,.724,.473],[0,.632,.473],[.190,.694,.473],[.244,.630,.473],[.080,.410,.473],[-.080,.410,.473],[-.252,.660,.473],[-.200,.724,.473]],.008,ink,rubber,28);drum([-.200,.670,.550],'z',[[.060,-.05],[.066,-.04],[.066,.06],[.054,.07]],...chrome,16);
  bigBlock(kit,ctx,tools(ctx),each,-.065,.018);
  // The snorkel of the filter, plated loops of the exhaust, hoses, battery, washer bottle, servo.
  form(0,[[.520,.09,.800,.842],[.535,.11,.796,.848],[.660,.11,.796,.848]],...chrome,{e:4,seg:14});
  pair(g,()=>pipe([[.330,.660,.560],[.400,.740,.560],[.440,.720,.700],[.440,.560,.820]],.034,...chrome,12));
  pipe([[.080,.720,.580],[.130,.770,.470],[.200,.735,.360]],.028,...chrome,12);
  box(.450,.640,.400,.17,.170,.20,ink,satin);for(const d of [.345,.455])cap(.450,.732,d,.013,d<.4?red:black,enamel);form(-.450,[[.320,.12,.54,.690],[.340,.15,.53,.712],[.470,.15,.53,.720],[.490,.12,.54,.702]],[.70,.71,.72],satin,{e:3,seg:14});cap(-.450,.722,.405,.024,red);
  drum([-.340,.755,1.225],'z',[[.088,-.05],[.094,0],[.088,.04]],...chrome,22);form(-.340,[[1.030,.07,.725,.785],[1.045,.09,.719,.797],[1.160,.09,.719,.797],[1.175,.07,.725,.785]],...chrome,{e:4,seg:12});
  box(0,.660,1.318,1.10,.330,.018,[.62,.63,.65],silver);form(.250,[[1.215,.20,.70,.800],[1.230,.24,.69,.816],[1.300,.24,.69,.816]],...chrome,{e:4.5,seg:12});
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES20,wheels:WHEELS20,features:features20,openers:openers20};
