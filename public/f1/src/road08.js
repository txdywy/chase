// The members' choice that closed the Red Line Club's vote of 2008: the cut-off hatchback of road09.js drawn out in front over four
// steered wheels in one long opening, twelve cylinders in two finned banks lying open on its bonnet, a plated pan along each sill.
// From photographs of the casting of 1972 and of the club's; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
// Distances run back from the nose. O: how much longer the car is ahead of its doors; the second pair of front wheels; the well of the engine.
const O=.900,L0=3.640+O,A1=.750,A2=1.650,RF=.415,HOLE=[.330,2.060],HALF=.520;
const SEAM=[[1.560,.990],[1.520,.860],[1.446,.520],[1.470,.480],[2.440,.480],[2.476,.510],[2.480,.760],[2.450,1.020]].map(([d,y])=>[d+O,y]);

export const SHAPES08={
 openfire:{
  thin:true,front:A1,mid:A2,length:L0,fairing:.09,crisp:.010,clearance:.040,ownDoors:true,eye:.10,
  shoulder:[.080,.070],sill:.440,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.26),b=1-smooth((L0-d)/.40);return [.080-.030*e,.070-.024*e-.016*b];},
  arches:[[RF,.004,.075,.5],[.446,-.004,.06,.94],[RF,.004,.5,.925]],
  body:[[0,.850,.842,.812],[.05,.866,.858,.836],[.20,.886,.876,.858],[.60,.906,.896,.876],[1.20,.932,.922,.884],[1.80,.962,.950,.888],[2.35,1.002,.990,.890],
   ...[[1.90,1.010,1.000,.892],[2.40,1.015,1.012,.900],[2.80,1.022,1.036,.910],[3.10,1.024,1.052,.914],[3.28,1.022,1.040,.908],[3.38,1.000,1.000,.902],[3.46,.930,.926,.894],[3.54,.838,.832,.884],[3.61,.752,.746,.872],[3.640,.712,.706,.866]].map(([d,...v])=>[d+O,...v])],
  nose:[[.440,.110],[.500,.064],[.560,.028],[.640,.006],[.740,0],[.820,.004]],
  tail:[[.430,.110],[.500,.050],[.560,.016],[.620,0],[.700,.004]],
  sweep:[.040,.050],
  roof:[[1.600,1.110],[1.720,1.222],[1.830,1.306],[1.930,1.352],[2.080,1.374],[2.340,1.384],[2.640,1.380],[2.900,1.366],[3.050,1.346],[3.140,1.310],[3.230,1.206],[3.330,1.080]].map(([d,y])=>[d+O,y]),pull:.050,
  cabin:{a:1.500+O,b:1.930+O,c:3.080+O,d:3.400+O,base:.770,roof:.600,door:2.350+O,quarter:2.850+O,drop:.070,crown:.026,round:.080,blend:.14,margin:[.930,.840],trim:.010,header:.090,frit:.960},
  columns:10,seat:2.34+O,trimming:['#d8d2c2','#a59f90'],cuts:FINE,
  lid:{start:HOLE[0],end:HOLE[1],half:()=>HALF,open:.50},
  bonnet:(d,x,{yc,yh,t,f})=>yc+(yh-yc)*f*f+.010*(1-smooth((x-.640)/.060))*smooth((d-.05)/.15)*(1-smooth((d-2.24)/.10)),
  sideWidth(d,y,{w,t,top,axles}){
   // flat flanks with a line along the belt, a wide lip round each wheel, a hip that swells behind the door
   let o=0;axles.forEach(([a,r],k)=>{const q=Math.hypot(k===1?d-a:d<A1?d-A1:d>A2?d-A2:0,Math.max(0,y-r))-r;o=Math.max(o,(k===1?.046:.040)*smooth((.130-q)/.095)*smooth((top-.010-y)/.07));});
   return w-.014-.018*unit((y-(top-.090))/.10)**1.6+.006*bump(y-.800,.030)-.040*smooth((.62-y)/.16)+o;
  },
  hem:(d,open)=>Math.max(open,d>=A1&&d<=A2?.360+.004+RF-.022*Math.sin((d-A1)/(A2-A1)*Math.PI):d<.30?mix(.500,.480,d/.3):d>3.20+O?mix(.480,.560,smooth((d-3.2-O)/.3)):.465),floor:d=>d<.30?.490:d>3.20+O?.566:.450,
 },
};
export const WHEELS08={
 // five bright wedges, broad at the lip, over a dark well
 openfire:{count:5,width:.0400,lip:.030,twist:0,caliper:'#1c1d20',dish:.012,polished:true,hub:true,taper:[.60,.95,1.45,2.05],cap:'#d9dcdf'},
};

export function features08(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 // The engine: two banks of six under long finned covers, a mouth of pleated tin at the front of each, runners down their flanks.
 const twelve=(ctx,rod,drum)=>{
  const {g,hero,close,hi,far,bonnet,dz,line,twin}=ctx,form=(x,rows,c,m,{e=4,seg=14}={})=>g.loft(rows.map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e})),{seg:far?5:hero?seg:close?8:6,sub:1,c,m}),[a,b]=HOLE;
  {const rim=[[a,-HALF],[a,HALF],[b,HALF],[b,-HALF],[a,-HALF]].flatMap(([d,x],i,all)=>i?range(close?8:4,t=>[mix(all[i-1][0],d,t),mix(all[i-1][1],x,t)]).slice(1):[[d,x]]);
   if(hi)line(bonnet,rim,.0095,tint(ctx.paint,.7),ctx.PAINT,.005);
   grid(g,[a,b].map(d=>[-HALF,HALF].map(x=>[x,.700,dz(d)])),deep,satin,true);}
  twin(()=>{
   form(.265,[[.790,.29,.80,1.010],[.805,.33,.80,1.030],[2.010,.33,.80,1.078],[2.030,.29,.80,1.056]],...chrome,{e:5,seg:18});
   if(hi)form(.265,[[.850,.18,1.0,1.044],[.862,.20,1.0,1.050],[1.960,.20,1.0,1.094],[1.972,.18,1.0,1.086]],...chrome,{e:5,seg:16});
    // teeth along the edges of the cover
    if(hero)for(let j=0;j<22;j++){const d=.850+j*.0535,y=mix(1.030,1.078,(d-.805)/1.205);for(const x of [.145,.385])form(x,[[d-.010,.026,y-.03,y+.010],[d+.010,.026,y-.03,y+.011]],...chrome,{e:4,seg:6});}
   // six runners a side, bending down into the well
   if(hi)for(let j=0;j<6;j++){const d=.900+j*.200,y=mix(1.000,1.044,(d-.8)/1.2);rod([[.400,y-.02,d],[.448,y-.030,d+.012],[.486,y-.075,d+.024],[.492,y-.17,d+.030]],.030,...chrome,hero?10:close?6:4);}
   // the mouth: a pleated horn that flares forward
   const m=hero?28:close?14:hi?10:5,ring=(d,w,h,y,k)=>range(m,t=>{const q=t*2*Math.PI,f=1+k*(Math.round(t*m)%2?1:-1)*.06,s=v=>Math.sign(v)*Math.abs(v)**.7;return [.265+w*s(Math.cos(q))*f,y+h*s(Math.sin(q))*f,dz(d)];});
   grid(g,[[.800,.130,.080,.985,0],[.740,.130,.080,.985,0],[.735,.150,.098,.985,0],[.700,.150,.098,.985,0],[.695,.128,.080,.985,0],[.675,.128,.080,.985,0],[.670,.150,.098,.985,0],[.640,.150,.098,.985,0],[.632,.118,.076,.988,0],[.560,.124,.080,.996,1],[.400,.160,.092,1.012,1],[.392,.150,.084,1.012,1],[.440,.110,.060,1.010,0]].filter((_,i)=>close||[0,8,9,10,12].includes(i)).map(r=>ring(...r)),...chrome,false);
   grid(g,[ring(.440,.110,.060,1.010,0),ring(.440,.001,.001,1.010,0)],deep,satin,false);
  });
  // the pipe that runs back between the banks, cross-tubes, the box at the cowl with its cap
  rod([[0,1.000,.700],[0,1.020,.760],[0,1.066,2.000]],.040,...chrome,close?14:hi?8:4);
  if(close)for(let j=0;j<6;j++){const d=.900+j*.200,y=mix(1.000,1.044,(d-.8)/1.2);rod([[-.120,y+.01,d],[.120,y+.01,d]],.022,...chrome,hero?8:4);}
  form(0,[[2.030,.34,.80,1.090],[2.045,.38,.80,1.104],[2.200,.38,.80,1.112],[2.215,.34,.80,1.096]],...chrome,{e:5});
  if(hi)drum([0,1.112,2.125],'y',[[.066,-.01],[.066,.012],[.050,.020],[.050,.050],[.034,.060],[.0005,.062]],...chrome,close?24:10);
 };
 return {
 openfire(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx),back={...ctx,dz:d=>dz(d+O)},tail=shop(back),sideB=(d,...q)=>side(d+O,...q),paneB=(d,...q)=>pane(d+O,...q),railB=d=>rail(d+O),deckB=(d,...q)=>bonnet(d+O,...q);
  const SEAMB=k=>dense(SEAM,k).map(([d,y])=>[d-O,y]),shut=tint(paint,.14),n=hero?20:close?10:hi?7:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=hero?24:close?13:hi?8:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // A plated band round an opening whose edge is a line of [x, y, half width of the band].
  const loop=(f,pts,h,flip)=>{const m=pts.length-1,o=pts.map(([x,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(m,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[1]-a[1])/s,-(b[0]-a[0])/s];});
   const sec=close?[[-1,-.006],[-.94,.55*h],[-.62,.92*h],[0,h],[.62,.92*h],[.94,.55*h],[1,-.006]]:hi?[[-1,-.006],[-.75,.85*h],[.75,.85*h],[1,-.006]]:[[-1,0],[0,h],[1,0]];
   grid(g,pts.map(([x,y,w],i)=>sec.map(([k,l])=>f(Math.max(0,x+o[i][0]*w*k),y+o[i][1]*w*k,l))),...chrome,flip);};
  twelve(ctx,rod,drum);
  twin(()=>{
   // ---- nose: a plated face with a grille of small squares in it and one round lamp a side; a deep plated bumper ----
   blob(prow,[[-.02,.630,.880],[.720,.630,.880],[.782,.642,.868]],...chrome,.008,{n,across:5,r0:0,r1:.018,rim:!hi?null:[.010,...chrome,.016]});
   blob(prow,[[-.02,.672,.842],[.470,.672,.842],[.510,.686,.828]],deep,satin,.014,{n,across:4,r0:0,r1:.020,rim:!hi?null:[.008,ink,gloss,.020]});
   if(hi)for(let j=0;j<(close?6:2);j++){const y=mix(.690,.826,j/(close?5:1));line(prow,range(hero?8:3,t=>[t*.492,y]),.0040,[.42,.43,.45],METAL,.022);}
   if(hi)for(let j=0;j<(close?12:4);j++){const x=.022+j*(close?.0410:.126);line(prow,[[x,.680],[x,.836]],.0034,[.42,.43,.45],METAL,.020);}
   disc(prow,.632,.757,.016,!hi?[[.088,.0005,.006,clear,LENS]]:close?[[.098,.090,.006,...chrome],[.090,.080,.018,...chrome],[.080,.040,.010,clear,LENS],[.040,.0005,.018,clear,LENS]]:[[.094,.080,.012,...chrome],[.080,.0005,.012,clear,LENS]]);
   {const P=[[0,.560,.060],[.220,.560,.060],[.460,.560,.060],[.680,.560,.060],[.790,.562,.056],[.860,.568,.046],[.900,.576,.034]];loop(prow,hi?dense(P,close?.07:.2).map(([x,y],i,a)=>[x,y,mix(.060,.034,smooth((i/(a.length-1)-.8)/.2))]):P.filter((_,i)=>i%2===0),.060,false);}
   blob((d,y,l)=>side(d,y,l),[[.040,.650,.850],[.052,.640,.860],[.084,.640,.860],[.096,.650,.850]],[.92,.20,.03],LENS,.008,{n:close?6:4,across:close?6:3,r0:.010,r1:.010,rim:!hi?null:[.006,...chrome,.012]});
   // ---- tail: a lamp a side let into the foot of the slope, the round filler between them, a deep bumper ----
   blob(stern,[[.470,.610,.690],[.484,.602,.698],[.756,.602,.698],[.770,.610,.690]],ruby,LIGHT,.012,{n:close?8:4,across:close?5:3,r0:.012,r1:.012,rim:!hi?null:[.007,...chrome,.018]});
   if(hi)blob(stern,[[.500,.632,.668],[.508,.628,.672],[.572,.628,.672],[.580,.632,.668]],clear,LENS,.022,{n:5,across:3,r0:.006,r1:.006});
   if(hi)disc(stern,0,.650,.010,[[.048,.040,.004,...chrome],[.040,.010,.012,...chrome],[.010,.0005,.016,ink,satin]]);
   {const P=[[0,.530,.056],[.240,.530,.056],[.500,.530,.056],[.720,.530,.056],[.830,.533,.052],[.890,.540,.042],[.925,.548,.032]];loop(stern,hi?dense(P,close?.07:.2).map(([x,y],i,a)=>[x,y,mix(.056,.032,smooth((i/(a.length-1)-.8)/.2))]):P.filter((_,i)=>i%2===0),.060,true);}
   // ---- the side window: its rear edge leans back as it climbs; the post stands behind the door's glass ----
   {const P=(d,y,l)=>{const q=paneB(d,Math.min(y,railB(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>railB(d)[1]-.082,B=d=>1.034+.018*smooth((d-2.2)/.6);
    grid(g,range(hi?7:4,t=>{const y=mix(1.010,T(2.80)+.030,t),e=mix(2.660,2.800,unit((y-1.02)/.27));return [e,mix(e,2.880,.5),2.880].map(d=>P(d,y,.0045));}),paint,PAINT,true);
    line(P,[[1.700,B(1.70)],[1.800,1.150],[1.890,T(1.89)-.030],[1.960,T(1.96)],...range(close?7:3,t=>{const d=mix(2.04,2.760,t);return [d,T(d)];}),[2.796,T(2.79)-.014],[2.740,1.170],[2.690,1.080],[2.660,B(2.66)],[2.300,B(2.3)],[1.700,B(1.70)]],!hi?.014:.0065,...chrome,.008);
    grid(g,range(hi?5:3,t=>range(2,u=>P(mix(2.340,2.310,t)+(u-.5)*.044,mix(B(2.33),T(2.33),t),.006))),ink,satin,true);if(hi)for(const o of [-.026,.026])line(P,[[2.340+o,B(2.33)],[2.310+o,T(2.31)]],.0050,...chrome,.008);}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   if(close)g.tube([...range(7,t=>{const p=screen(2,mix(.04,.94,t),.950);return [p[0]+.002,p[1]+.005,p[2]+.004];}),...range(6,t=>{const p=screen(2,.96,mix(.93,0,t));return [p[0],p[1]+.006,p[2]+.004];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- cowl: slots, wipers; pins at the nose ----
   if(hi)for(let j=0;j<(close?10:5);j++){const x=.140+j*(close?.0440:.088);line(deckB,[[1.448,x],[1.486,x]],.0075,deep,seal,.003);}
   if(hi)drum([.640,bonnet(.180,.640)[1]+.004,.180],'y',[[.018,-.004],[.018,.004],[.008,.008],[.0005,.009]],...chrome,close?14:7);
   if(close)tail.rod([[.30,1.024,1.500],[.36,1.060,1.560],[.10,1.105,1.620]],.0050,ink,satin,5);
   // ---- flank: door, square handle, filler, plated pipes along the sill with a flat shield over them ----
   line(sideB,SEAMB(close?.10:.18),.0055,shut,seal,.004);
   if(hi)blob(sideB,[[2.270,.836,.884],[2.280,.830,.890],[2.370,.830,.890],[2.380,.836,.884]],shut,satin,.003,{n:6,across:3,r0:.008,r1:.008,rim:[.0055,...chrome,.008]});if(hi)line(sideB,[[2.290,.860],[2.360,.860]],.0090,...chrome,.012);
   // the pan along the sill: a deep plated box, a long panel sunk in its face, a step at its rear end
   {const P=[[.780,.470],[.885,.452],[.930,.430],[.940,.410],[.940,.270],[.925,.250],[.780,.240]],ds=[1.300,1.312,2.500,2.512];
    grid(g,ds.map((d,i)=>P.map(([x,y])=>[x-(i%3?0:.014),y,dz(d+O)])),...chrome,false);for(const d of [1.300,2.512])grid(g,[P.map(([x,y])=>[x-.014,y,dz(d+O)]),P.map(([x])=>[.78,.35,dz(d+O)])],...chrome,d<2);
    if(hi){const q=[[1.390,.300],[1.390,.385],[2.200,.385],[2.200,.300],[1.390,.300]];line((d,y,l)=>[.940+l,y,dz(d+O)],dense(q,.12),.0075,...chrome,.012);
     grid(g,[1.400,2.190].map(d=>[.310,.375].map(y=>[.9425,y,dz(d+O)])),ink,satin,true);
     for(const [a,b] of [[2.270,2.355],[2.385,2.470]])grid(g,[a,b].map(d=>[.310,.375].map(y=>[.9425,y,dz(d+O)])),ink,satin,true);}}
   if(hi){tail.rod([[.790,1.030,1.690],[.880,1.050,1.675],[.930,1.075,1.665]],.009,...chrome);g.loft([[-.045,.30],[-.030,.78],[.010,1],[.020,.96]].map(([v,k])=>({z:dz(1.655+O+v),x:.945,w:.100*k,top:1.092+.042*k,bot:1.092-.042*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   if(hi)tail.drum([.360,.440,3.560],'z',[[.0005,-.30],[.034,-.30],[.034,.14],[.029,.144],[.026,.10],[.0005,.09]],...chrome,close?16:8);
  });
  if(!far){
   box(0,.430,2.400,1.30,.040,3.30,ink,satin);for(const [d,r] of [[A,G.rF],[A2,G.rF],[Z,G.rR]])rod([[-.66,r,d],[.66,r,d]],.034,coal,gloss,close?12:6);
   // (between the front wheels: the plated chassis and a leading arm)
   if(hi)twin(()=>{box(.560,.430,1.200,.060,.150,.560,...chrome);rod([[.640,.360,A1+.05],[.640,.390,1.200],[.640,.360,A2-.05]],.022,...chrome,close?8:5);});
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.040,.0010],[R-.042,.0060],[R-.062,.0060],[R-.064,.0010]],[.72,.016,.020],enamel);}
  if(hero)tag(ctx,.530,stern(0,.530,.064)[2],1,'TWELVE',[.012,.012,.013],[.86,.86,.84],.230,.070);
  // The second pair of front wheels, a copy of the first.
  {const seen=new Map(),take=k=>{let n=seen.get(k);if(n===undefined){seen.set(k,n=g.n++);const v=g.v.slice(k*17,k*17+17);v[2]+=A2-A1;v[15]+=A2-A1;g.v.push(...v);}return n;};
   for(let t=0,e=g.i.length;t<e;t+=3){const w=g.v[g.i[t]*17+16];if(w>1.9&&w<2.9)g.i.push(take(g.i[t]),take(g.i[t+1]),take(g.i[t+2]));}}
 },
 };
}

export function openers08(kit,api){
 return {
 // Two doors (the casting's are fixed).
 openfire(ctx,parts){api.doors(ctx,parts,{seam:SEAM,post:1.720+O,hinge:[8,.880,.70,1.500+O],wide:[.520,.880],shelf:.20,top:8.9,tub:{w:.68,y0:.490,d0:1.340+O,d1:2.720+O,cushion:.16,ty:.07,rug:[.050,.046,.040]}});},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES08,wheels:WHEELS08,features:features08,openers:openers08};
