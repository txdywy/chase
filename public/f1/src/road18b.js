// A long personal coupe of 1967 as the castings of the next year drew it, one of the 2018 Red Line Club
// releases, in the form of road26.js: one wide mouth in a bright frame, a bulge on the bonnet, a black covered
// roof. From photographs of the casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {bigBlock} from './road22.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
// Half the width of the bonnet, and its rear edge.
const EDGE=d=>mix(.735,.690,unit(d/1.4)),LID=1.500;
// The crease of the flank: low at both ends, up over the wheels, fading along the doors.
const CREASE=d=>d<2.5?mix(.665,.875,smooth((d+.10)/1.5)):mix(.875,.655,smooth((d-3.25)/1.35)),ENDS=d=>Math.max(1-smooth((d-.75)/.85),smooth((d-3.40)/.85));

export const SEAM18B=[[1.900,.965],[1.880,.900],[1.885,.395],[1.905,.375],[3.090,.375],[3.112,.400],[3.118,.980]];

export const SHAPES18B={
 tbird:{
  thin:true,front:.921,length:5.050,fairing:.10,crisp:.012,clearance:.040,ownDoors:true,eye:.18,
  shoulder:[.075,.060],sill:.345,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.24),b=1-smooth((5.050-d)/.40);return [.075-.040*e-.030*b,.060-.030*e-.022*b];},
  arches:[[.402,.015,0,1],[.428,.015,0,1]],
  body:[[0,.905,.856,.882],[.05,.934,.874,.904],[.15,.956,.892,.920],[.40,.986,.922,.934],[.65,1.004,.942,.940],[1.00,1.022,.964,.942],[1.50,1.038,.988,.940],[1.75,1.032,.994,.938],[2.20,1.010,.990,.936],[2.90,1.010,.990,.938],[3.25,1.022,.990,.942],[3.55,1.042,.988,.947],[3.85,1.060,.978,.949],[4.10,1.054,.960,.946],[4.40,1.032,.934,.938],[4.70,.992,.896,.924],[4.90,.950,.866,.910],[5.050,.905,.842,.894]],
  nose:[[.460,.120],[.510,.055],[.560,.022],[.660,.008],[.760,0],[.820,.004],[.850,.012]],
  tail:[[.410,.110],[.460,.050],[.520,.025],[.600,.004],[.650,0],[.720,.018],[.790,.036],[.836,.050]],
  sweep:[.055,.035],
  roof:[[1.800,1.160],[1.920,1.270],[2.020,1.346],[2.120,1.394],[2.350,1.416],[2.750,1.420],[3.080,1.414],[3.290,1.394],[3.460,1.350],[3.640,1.270],[3.800,1.160],[3.890,1.085]],pull:.055,
  cabin:{a:1.670,b:2.090,c:3.440,d:3.940,base:.775,roof:.620,door:2.840,quarter:3.100,drop:.050,crown:.034,round:.075,blend:.20,margin:[.930,.800],trim:.012,header:.090,pillarless:true,frit:1.000,paint:'#121214',matt:true,pull:[.170,.065,-.030,-.050]},
  seat:2.60,trimming:['#e6dfb8','#cfc694'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // the lid lies proud of a groove beside each wing; behind the rear window the boot is dished
   const on=smooth((d-.02)/.04)*(1-smooth((d-LID)/.060)),X=EDGE(d);
   return yc+(yh-yc)*f*f+on*.012*(1-smooth((x-X+.030)/.060))-.014*bump(d-4.10,.16)*(1-smooth((x-.55)/.25));
  },
  sideWidth(d,y,{w,t,top,axles}){
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.013*smooth((.080-q)/.060)*smooth((top-.010-y)/.09));});
   const k=ENDS(d),c=CREASE(d)-y;
   return w-.010+(c<0?-.030*k*smooth(-c/.22)-.012*smooth((y-.88)/.12):-.032*k*smooth((c+.010)/.075)-(1-k)*.030*smooth((c-.18)/.34))+.007*bump(c,.030)*k+o;
  },
  hem:(d,open)=>Math.max(open,d<.60?mix(.500,.400,smooth(d/.55)):d>3.95?mix(.375,.440,smooth((d-4.10)/.80)):.345),floor:d=>d<.55?.420:d>4.4?.440:.300,
 },
};

export const WHEELS18B={
 // five bright wedges, broad at the lip, over a dark well
 tbird:{count:5,width:.0400,lip:.030,twist:0,caliper:'#1c1d20',dish:.012,polished:true,hub:true,taper:[.60,.95,1.45,2.05],cap:'#d9dcdf'},
};

const edgeOf=(ctx,pts)=>pts.map(([d,x])=>[x,ctx.bonnet(d,x)[2]-ctx.G.z0]);

// (open: the same car without its bonnet, for road16.js)
export function features18b(kit,{open=false}={}){
 const {C,LIGHT,LENS,CHROME,METAL,steel,red,enamel,grille,seal,range,tint,grid,lin}=kit;
 const {shop}=clubTools(kit),{dense,blade}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME];
 const beam=(ctx,f,a,b,n,sec,c,m,shape=(u,s)=>s)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t);return sec.map(s=>{const [y,l]=shape(u,s);return f(u,y,l);});}),c,m,(sec[0][0]<sec.at(-1)[0])!==(f===ctx.rear||f===ctx.stern));
 return {
 tbird(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?26:close?14:hi?12:4,A=S.front,Z=A+G.WB;
  // The screen's pillars and the strip over the door's glass are the body's: only the roof is covered in black.
  {const cover=lin(S.cabin.paint);for(let i=0;i<g.n;i++){const o=i*17,d=g.v[o+2]-G.z0;
   if(d<2.075&&g.v[o+9]===PAINT[0]&&[0,1,2].every(k=>g.v[o+6+k]===cover[k])){for(let k=0;k<3;k++)g.v[o+6+k]=paint[k];for(let k=0;k<4;k++)g.v[o+9+k]=PAINT[k];}}}
  // (drawn right across, so that no seam shows in the middle)
  {const m=hero?30:close?18:hi?14:6,fall=x=>1-smooth((Math.abs(x)-.640)/.090);
   grid(g,range(m,t=>{const x=mix(-.722,.722,t),q=bonnet(.060,x,.002),k=.35+.65*fall(x);return [q,[x,q[1]-.010,dz(.020)],[x,q[1]-.026,dz(-.010*k)],[x,.872,dz(-.028*k)],[x,.857,dz(-.030*k)],[x,.846,dz(-.016*k)],[x,.842,dz(.014)]];}),paint,PAINT);}
  // The painted lip of the boot over it.
  grid(g,range(close?22:hi?14:6,t=>{const x=mix(-.800,.800,t),q=bonnet(4.990,x,.003);return [q,[x,q[1]-.012,stern(x,.836,.006)[2]],[x,.826,stern(x,.826,.012)[2]],[x,.806,stern(x,.806,.012)[2]],[x,.802,stern(x,.802,-.01)[2]]];}),paint,PAINT,true);
  twin(()=>{
   grid(g,range(far?4:hi?14:6,t=>{const d=mix(1.860,3.060,t),q=rail(d)[1],h=q-.006;return [h,h-.050].map(y=>{const p=pane(d,y);return [p[0]+.004,p[1],p[2]];});}),paint,PAINT);
   // Face: one wide mouth under the rolled lip of the bonnet, whose bright frame is the upper edge of the bumper.
   blob(prow,[[-.02,.532,.822],[.690,.532,.822],[.775,.546,.812],[.822,.590,.772]],...chrome,.012,{n:hero?26:close?16:hi?12:6,across:close?6:3,r0:0,r1:.050,rim:far?null:[.012,...chrome,.004]});
   blob(prow,[[-.02,.572,.796],[.670,.572,.796],[.742,.584,.786],[.782,.622,.748]],deep,grille,.022,{n:hero?26:close?16:hi?12:5,across:close?6:3,r0:0,r1:.044,rim:far?null:[.014,...chrome,.034]});
   if(hi)for(let j=1;j<(hero?9:7);j++){const y=mix(.572,.796,j/(hero?9:7));line(prow,[[0,y],[.720,y]],close?.0034:.006,coal,satin,.026);}
   if(close)for(let i=0;i<(hero?15:12);i++){const x=.018+i*(hero?.0490:.061);grid(g,[.576,.792].map(y=>[-.0014,.0014].map(k=>prow(x+k,y,.0265))),coal,satin,true);}
   // (the covers of the hidden lamps, and an own mark between them: a slim lozenge)
   if(close)for(const x of [.300,.690])line(prow,[[x,.580],[x,.790]],.0050,ink,gloss,.028);
   if(hi)grid(g,[[.650,.004],[.684,.050],[.718,.004]].map(([y,w])=>[0,w].map(x=>prow(x,y,.030))),[.46,.47,.49],METAL,true);
   // The bumper: a deep plated blade below the mouth, climbing round the corner towards the wheel.
   beam(ctx,prow,0,1.300,n,(far?[[.566,.010],[.505,.054],[.440,-.02]]:[[.572,.012],[.566,.036],[.548,.052],[.505,.058],[.470,.050],[.446,.026],[.438,-.03]]),...chrome,(u,[y,l])=>{const k=smooth((u-.90)/.30);return [mix(y,.415+(y-.438)*.62,k),l>0?l*mix(1,.42,k)*(.25+.75*smooth((1.31-u)/.05)):l];});
   if(far)grid(g,[.440,.380].map(y=>range(4,t=>{const p=prow(mix(0,.840,t),.44,0);return [p[0],y,p[2]+.02];})),ink,satin,true);
   else grid(g,[.442,.400,.350].map((y,k)=>range(6,t=>{const p=prow(mix(0,.800,t),.450,.010);return [p[0],y,p[2]+.008+.022*k];})),...chrome,true);
   // Tail: a black panel from corner to corner in a bright frame, one slim red lamp along it.
   blob(stern,[[-.02,.632,.800],[.770,.632,.800],[.818,.642,.792]],...chrome,.006,{n:hero?18:close?12:hi?10:5,across:close?4:hi?3:2,r0:0,r1:.022});
   blob(stern,[[-.02,.650,.786],[.760,.650,.786],[.796,.660,.776]],ink,satin,.014,{n:hero?18:close?12:hi?10:5,across:close?4:hi?3:2,r0:0,r1:.018,rim:far?null:[.006,...chrome,.018]});
   blob(stern,[[-.02,.706,.734],[.730,.706,.734],[.746,.709,.731]],[.80,.030,.024],LIGHT,.026,{n:hero?16:close?10:5,across:close?4:2,r0:0,r1:.010,rim:far?null:[.004,[.20,.010,.010],enamel,.016]});
   // Rear bumper: broad and plain, dipping in the middle over the plate, wrapped round the corner.
   beam(ctx,stern,0,1.060,n,(far?[[.632,.004],[.560,.064],[.462,-.02]]:[[.634,-.01],[.632,.030],[.616,.052],[.560,.066],[.510,.062],[.476,.040],[.466,-.03]]),...chrome,(u,[y,l])=>[y-(y>.58?.016*(1-smooth((u-.16)/.08)):0),l>0?l*mix(1,.55,smooth((u-.88)/.14))*(.25+.75*smooth((1.07-u)/.05)):l]);
   if(far)return;
   // ---- bonnet: its shut line, the bulge, cowl ----
   if(!open)line(bonnet,[...range(close?12:hi?10:4,t=>{const d=mix(.045,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.665],[LID+.004,0]],.0085,deep,seal,.003);
   if(!open){const h=d=>.066*smooth((d-.560)/.240)*(1-smooth((d-1.260)/.130)),W=d=>mix(.250,.325,smooth((d-.56)/.22));
    grid(g,(close?[.560,.610,.660,.710,.760,.82,1.0,1.20,1.26,1.30,1.345,1.39]:[.560,.680,.80,1.10,1.28,1.39]).map(d=>{const H=h(d),B=W(d);return [[0,H],[B*.55,H],[B-.030,H*.985],[B-.008,H*.86],[B+.012,H*.40],[B+.030,-.003]].map(([x,l])=>bonnet(d,x,l+.0015));}),paint,PAINT);
    // (a fold runs from the bulge to the lip)
    if(hi)grid(g,range(6,t=>{const d=mix(.075,.600,t),x=mix(.400,.262,t);return [[-.030,.0005],[0,.0075],[.012,.0005]].map(([k,l])=>bonnet(d,x+k,l));}),paint,PAINT);}
   if(hi){for(let j=0;j<(close?10:5);j++){const x=.030+j*(close?.062:.124);line(bonnet,[[1.545,x],[1.580,x+.004]],.0100,deep,seal,.003);}}
   if(close)rod([[.28,1.040,1.660],[.33,1.070,1.740],[.08,1.105,1.790]],.0050,ink,satin,5);
   // Bright bead round the windscreen's glass and along the edge of the covered roof.
   if(hi)g.tube([...range(6,t=>{const p=screen(0,mix(.01,.97,t),.940);return [p[0]+.002,p[1]+.006,p[2]];}),...range(6,t=>{const p=screen(0,.985,mix(.920,0,t));return [p[0],p[1]+.006,p[2]];})],.008,.0065,{sides:hero?6:4,c:tint(paint,.7),m:PAINT});
   if(hi)g.tube(range(close?12:6,t=>{const d=mix(3.110,3.900,t),p=pane(d,bonnet(d,.80)[1]-.004);return [p[0]+.010,p[1],p[2]];}),.0060,.0060,{sides:4,c:ink,m:satin,up:[0,1,0]});
   // ---- flank: door, handle, the raised middle of the boot ----
   if(hi)line(side,dense(SEAM18B,close?.14:.18),.0050,shut,seal,.003);
   blob(side,[[2.880,.876,.896],[2.905,.872,.900],[3.030,.872,.900],[3.052,.878,.894]],...chrome,.014,{n:10,across:3,r0:.010,r1:.008});
   {const lift=d=>.013*smooth((d-4.300)/.120);grid(g,range(hi?10:4,t=>{const d=mix(4.300,4.985,t),B=mix(.235,.255,t);return [[0,1],[B-.014,1],[B,.8],[B+.010,-.1]].map(([x,k])=>bonnet(d,x,lift(d)*k+.0015));}),paint,PAINT);}
   if(hi)line(bonnet,dense([[4.030,0],[4.030,.640],[4.070,.690],[4.960,.700]],.14),.0050,shut,seal,.003);
   // Mirror on the door.
   if(hi){rod([[.870,.985,2.020],[.950,1.030,2.010]],.009,...chrome);g.loft([[-.045,.30],[-.030,.78],[.010,1],[.022,.96]].map(([v,k])=>({z:dz(2.005+v),x:.965,w:.120*k,top:1.046+.042*k,bot:1.046-.042*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   // The plated chassis shows under the flank; four pipes dive out of it behind the front wheel.
   box(.835,.320,2.475,.130,.060,1.950,...chrome);
   for(let j=0;j<(hi?4:3);j++){const d=1.500+j*(hi?.088:.130);rod([[.720,.345,d-.06],[.860,.310,d],[.925,.268,d+.050]],.032,...chrome,close?9:hi?7:5);if(close)drum([.928,.266,d+.052],'x',[[.031,-.004],[.018,.008],[.0005,.010]],...chrome,9);}
   if(hi){box(.700,.400,4.640,.300,.036,.620,...chrome);box(.700,.420,.330,.300,.036,.280,...chrome);}
  });
  if(!far){
   // ---- what hangs under it: a plated pan, axles, sump, final drive on its springs, the long shaft ----
   box(0,.300,2.45,1.40,.030,1.90,...chrome);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.78,r,d],[.78,r,d]],.032,...chrome,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);rod([[0,G.rR,Z-.14],[0,.268,2.60],[0,.275,1.60]],.030,...chrome,close?10:6);
   if(hi){box(0,.310,1.150,.40,.150,.66,...chrome);for(const x of [-.44,.44])rod([[x,.420,Z-.60],[x,.300,Z-.05],[x,.300,Z+.05],[x,.430,Z+.62]],.022,...chrome,6);}
  }
  // Red line round each tyre, the plates.
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.012,.0010],[R-.014,.0060],[R-.034,.0060],[R-.036,.0010]],[.72,.016,.020],enamel);}
  if(hero&&!open){tag(ctx,.505,prow(0,.505,.082)[2],-1,'NITEBIRD',[.012,.012,.013],[.90,.66,.10],.250,.082);tag(ctx,.545,stern(0,.545,.074)[2],1,'NITEBIRD',[.012,.012,.013],[.90,.66,.10],.250,.090);}
 },
 };
}

export function openers18b(kit,{lid,tools,moving,each}){
 const {C,CHROME,METAL,steel,red,black,rubber,enamel,grille,range,grid,pair}=kit;
 const satin=C(.42,.1,.35),silver=C(.30,.88,.20),ink=[.012,.013,.015],chrome=[steel,CHROME];
 return {
 // The lid turns up at the cowl, over an engine and a bay plated all through.
 tbird(ctx,parts){
  const {g,dz,bonnet,paint,PAINT}=ctx,hinge=[7,0,1.040,LID],X=d=>EDGE(d)+.010,D=.110,Y=.060;
  lid(ctx,parts,{carry:([x,y,d])=>d<.090&&Math.abs(x)<.724&&y>.8385&&(d<.0085||y>bonnet(.060,Math.abs(x))[1]-.029||d>.014&&y>bonnet(.060,Math.abs(x))[1]-.055)||Math.abs(x)<.45&&d>.06&&d<1.42&&y>bonnet(d,Math.abs(x))[1]+.0002,outline:[...edgeOf(ctx,[[.040,0],[.040,.35],[.040,.680]]),...range(7,t=>{const d=mix(.060,LID-.03,t);return [X(d),d];}),[.665,LID],[0,LID+.004]],hinge,floor:.40,narrow:.66,from:.130,lining:[[.40,.41,.42],silver],
   ribs:[[.020,[[.05,.20],[.50,.22],[.58,.32],[.58,1.26],[.48,1.40],[.05,1.41]]],[.016,[[.08,.32],[.50,1.30]]],[.016,[[.50,.32],[.08,1.30]]]]});
  moving(ctx,hinge,()=>pair(g,()=>tools(ctx).box(.520,.985,1.420,.028,.05,.13,paint,PAINT)));
  // (the engine and what stands round it, set where this longer bay wants them)
  const T=tools(ctx),at=p=>[p[0],p[1]+Y,p[2]+D];
  const box=(x,y,d,...r)=>T.box(x,y+Y,d+D,...r),rod=(p,...r)=>T.rod(p.map(at),...r),pipe=(p,...r)=>T.pipe(p.map(at),...r),drum=(p,...r)=>T.drum(at(p),...r),cap=(x,y,d,...r)=>T.cap(x,y+Y,d+D,...r),form=(x,rows,...r)=>T.form(x,rows.map(([d,w,a,b])=>[d+D,w,a+Y,b+Y]),...r);
  pair(g,()=>{
   grid(g,range(8,t=>{const d=mix(.12,1.46,t),y=Math.min(.920,bonnet(d,.66)[1]-.045);return [[.706,y],[.660,y-.012],[.620,y-.110],[.590,.390]].map(([x,v])=>[x,v,dz(d)]);}),...chrome,true);
   form(.560,[[.520,.10,.38,.640],[.610,.22,.38,.745],[.810,.26,.38,.780],[1.000,.22,.38,.755],[1.080,.10,.38,.650]],[.62,.63,.65],silver,{e:2.6,seg:20});drum([.530,.770,.810],'y',[[.040,0],[.040,.012],[.016,.016],[.012,.032],[.0005,.034]],...chrome,16);
   rod([[.530,.800,.810],[.290,.820,1.330]],.0105,...chrome,8);
  });
  // Slotted shelf over the grille, cooler and fan.
  grid(g,range(8,u=>[[.030,.838],[.090,.846],[.300,.838],[.310,.780]].map(([d,y])=>[mix(-.700,.700,u),y,dz(d+.02)])),...chrome);
  for(let j=-5;j<6;j++)T.box(j*.115,.848,.200,.070,.006,.050,ink,satin);
  box(0,.540,.280,.80,.340,.060,ink,grille);form(0,[[.242,.66,.690,.752],[.260,.72,.686,.764],[.310,.72,.686,.764],[.328,.66,.690,.752]],...chrome,{e:4,seg:16});cap(.180,.768,.285,.028,...chrome);
  drum([0,.560,.362],'z',[[.215,-.03],[.215,.03],[.205,.05],[.196,.03]],ink,satin,30);each(7,0,2*Math.PI*6/7,a=>grid(g,[.036,.100,.180].map(r=>[[r*Math.cos(a-.12),.560+Y+r*Math.sin(a-.12),dz(.376+D)],[r*Math.cos(a+.16),.560+Y+r*Math.sin(a+.16),dz(.402+D)]]),steel,CHROME,true));
  for(const [x,y,r] of [[0,.560,.070],[-.200,.670,.050],[.190,.640,.052],[0,.420,.078]])drum([x,y,.478],'z',[[.0005,-.024],[r*.8,-.022],[r,-.014],[r,.014]],...chrome,18);pipe([[-.200,.724,.473],[0,.632,.473],[.190,.694,.473],[.244,.630,.473],[.080,.410,.473],[-.080,.410,.473],[-.252,.660,.473],[-.200,.724,.473]],.008,ink,rubber,28);drum([-.200,.670,.550],'z',[[.060,-.05],[.066,-.04],[.066,.06],[.054,.07]],...chrome,16);
  bigBlock(kit,ctx,T,each,-.065+D,.018+Y);
  // The snorkel of the filter, plated loops of the exhaust, hoses, battery, washer bottle, servo.
  form(0,[[.520,.09,.800,.842],[.535,.11,.796,.848],[.660,.11,.796,.848]],...chrome,{e:4,seg:14});
  pair(g,()=>pipe([[.330,.660,.560],[.400,.740,.560],[.440,.720,.700],[.440,.560,.820]],.034,...chrome,12));
  pipe([[.080,.720,.580],[.130,.770,.470],[.200,.735,.340]],.028,...chrome,12);
  box(.490,.660,.380,.19,.180,.22,ink,satin);for(const d of [.320,.440])cap(.490,.757,d,.013,d<.38?red:black,enamel);form(-.490,[[.300,.13,.54,.700],[.320,.16,.53,.722],[.460,.16,.53,.730],[.480,.13,.54,.712]],[.70,.71,.72],satin,{e:3,seg:14});cap(-.490,.732,.390,.024,red);
  drum([-.360,.770,1.250],'z',[[.092,-.05],[.098,0],[.092,.04]],...chrome,22);form(-.360,[[1.050,.07,.740,.800],[1.065,.09,.734,.812],[1.180,.09,.734,.812],[1.195,.07,.740,.800]],...chrome,{e:4,seg:12});
  T.box(0,.740,1.472,1.20,.360,.018,[.62,.63,.65],silver);form(.260,[[1.235,.20,.72,.820],[1.250,.24,.71,.836],[1.330,.24,.71,.836]],...chrome,{e:4.5,seg:12});
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES18B,wheels:WHEELS18B,features:features18b,openers:openers18b};
