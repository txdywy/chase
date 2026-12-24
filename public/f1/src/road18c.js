// A long-nosed coupe of 1967 as the castings of the next year drew it, one of the 2018 Red Line Club releases, in
// the form of road26.js: two dark halves of a grille either side of a painted nose, blades for front wings, a black
// covered roof. From photographs of the casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {bigBlock} from './road22.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
// Half the width of the bonnet, and its rear edge.
const EDGE=d=>mix(.690,.655,unit(d/1.3)),LID=1.390;
// The low crease of the flank from wheel to wheel, and how far the hips behind the door have risen.
const FOOT=d=>mix(.440,.475,unit((d-1.1)/2.2)),HIP=d=>smooth((d-2.80)/.55)*(1-smooth((d-3.95)/.75));

export const SHAPES18C={
 cougar:{
  thin:true,front:.860,length:4.780,fairing:.10,crisp:.012,clearance:.040,ownDoors:true,eye:.10,
  shoulder:[.060,.050],sill:.320,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.24),b=1-smooth((4.780-d)/.40);return [.060-.030*e-.020*b,.050-.022*e-.016*b];},
  arches:[[.395,.012,0,1],[.405,.012,0,1]],
  body:[[0,.862,.846,.868],[.05,.880,.856,.884],[.15,.896,.868,.896],[.40,.920,.884,.906],[.80,.944,.904,.910],[1.20,.960,.920,.908],[1.45,.966,.930,.906],[1.75,.956,.930,.902],[2.20,.942,.926,.900],[2.70,.944,.930,.904],[2.95,.962,.948,.910],[3.20,.990,.974,.916],[3.50,1.008,.984,.918],[3.75,1.010,.976,.914],[4.05,.996,.954,.906],[4.35,.964,.920,.894],[4.60,.926,.886,.880],[4.780,.892,.862,.866]],
  nose:[[.430,.115],[.480,.055],[.530,.024],[.640,.010],[.740,0],[.800,.002],[.842,.010]],
  tail:[[.400,.105],[.450,.048],[.510,.022],[.600,.006],[.660,0],[.740,.010],[.810,.022],[.856,.034]],
  sweep:[.030,.035],
  roof:[[1.700,1.090],[1.820,1.202],[1.920,1.276],[2.015,1.322],[2.230,1.344],[2.600,1.348],[2.900,1.340],[3.100,1.316],[3.260,1.270],[3.420,1.196],[3.560,1.108],[3.650,1.035]],pull:.055,
  cabin:{a:1.570,b:1.985,c:3.240,d:3.700,base:.755,roof:.605,door:2.640,quarter:2.990,drop:.300,crown:.034,round:.075,blend:.20,margin:[.930,.790],trim:.012,header:.085,pillarless:true,frit:.950,paint:'#121214',matt:true,pull:[.150,.060,-.030,-.050]},
  seat:2.42,trimming:['#e6dfb8','#cfc694'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // the lid lies proud of a groove beside each wing, a ridge down its middle that broadens to the back
   const on=smooth((d-.02)/.04)*(1-smooth((d-LID)/.060)),X=EDGE(d);
   return yc+(yh-yc)*f*f+on*.012*(1-smooth((x-X+.030)/.060))+on*.014*(1-smooth((x-mix(.075,.125,unit(d/.9)))/.030))*(1-smooth((d-1.18)/.14))-.010*bump(d-3.88,.14)*(1-smooth((x-.52)/.25));
  },
  sideWidth(d,y,{w,t,top,axles}){
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.016*smooth((.075-q)/.055)*smooth((top-.010-y)/.09));});
   // a slight fall from the crest, a hollow over the low crease between the wheels, the sill tucked in below it
   const mid=smooth((d-1.05)/.45)*(1-smooth((d-3.00)/.40)),c=y-FOOT(d);
   return w-.008-.010*smooth((top-y)/.50)-HIP(d)*.014*smooth((y-.84)/.12)-mid*(c>0?.012*bump(c-.075,.070):.052*smooth(-c/.13))-(1-mid)*.024*smooth((.56-y)/.18)+o;
  },
  hem:(d,open)=>Math.max(open,d<.56?mix(.470,.375,smooth(d/.50)):d>3.80?mix(.360,.430,smooth((d-3.90)/.75)):.320),floor:d=>d<.50?.400:d>4.15?.430:.290,
 },
};

export const WHEELS18C={
 // five bright wedges, broad at the lip, over a dark well
 cougar:{count:5,width:.0400,lip:.030,twist:0,caliper:'#1c1d20',dish:.012,polished:true,hub:true,taper:[.60,.95,1.45,2.05],cap:'#d9dcdf'},
};

const edgeOf=(ctx,pts)=>pts.map(([d,x])=>[x,ctx.bonnet(d,x)[2]-ctx.G.z0]);

export function features18c(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,red,enamel,grille,seal,range,tint,grid,lin}=kit;
 const {shop}=clubTools(kit),{dense,blade}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME];
 const beam=(ctx,f,a,b,n,sec,c,m,shape=(u,s)=>s)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t);return sec.map(s=>{const [y,l]=shape(u,s);return f(u,y,l);});}),c,m,(sec[0][0]<sec.at(-1)[0])!==(f===ctx.rear||f===ctx.stern));
 return {
 cougar(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?26:close?14:hi?12:4,A=S.front,Z=A+G.WB;
  // The screen's pillars are the body's: the roof and what stands behind the doors are covered in black.
  // (whole triangles change colour, with corners of their own, so that no tint is mixed along the edge of the cover)
  {const cover=lin(S.cabin.paint),mine=new Map(),black=o=>g.v[o+9]===PAINT[0]&&[0,1,2].every(k=>g.v[o+6+k]===cover[k]);
   for(let k=0;k<g.i.length;k+=3){const q=[0,1,2].map(j=>g.i[k+j]*17);
    if(!q.every(black)||q.reduce((a,o)=>a+g.v[o+2]-G.z0,0)>=1.970*3||q.reduce((a,o)=>a+g.v[o+1],0)>=1.262*3)continue;
    q.forEach((o,j)=>{if(!mine.has(o)){mine.set(o,g.n);const c=g.v.slice(o,o+17);for(let k=0;k<3;k++)c[6+k]=paint[k];for(let k=0;k<4;k++)c[9+k]=PAINT[k];g.v.push(...c);g.n++;}g.i[k+j]=mine.get(o);});}}
  // (drawn right across, so that no seam shows in the middle)
  {const m=hero?30:close?18:hi?14:6,fall=x=>1-smooth((Math.abs(x)-.600)/.080);
   grid(g,range(m,t=>{const x=mix(-.676,.676,t),q=bonnet(.060,x,.002),k=.35+.65*fall(x);return [q,[x,q[1]-.010,dz(.020)],[x,q[1]-.020,dz(-.010*k)],[x,.844,dz(-.026*k)],[x,.830,dz(-.028*k)],[x,.819,dz(-.016*k)],[x,.815,dz(.014)]];}),paint,PAINT);}
  // One small bright plate at the outer end of the grille's right half, and the block for a number on the bumper.
  if(hi)grid(g,[[.752,.030],[.746,.038],[.674,.038],[.668,.030]].map(([y,l])=>[.596,.604,.736,.744].map((x,i)=>prow(x,y,i%3?l:.030))),...chrome,true);
  if(!far)grid(g,[[.514,.056],[.506,.074],[.388,.066],[.376,.030]].map(([y,l])=>[-.158,-.150,.150,.158].map((x,i)=>prow(x,y,i%3?l:l-.030))),...chrome,true);
  if(hi)grid(g,[[.778,.022],[.770,.034],[.650,.034],[.642,.022]].map(([y,l])=>[-.118,-.108,.108,.118].map((x,i)=>stern(x,y,i%3?l:.020))),...chrome,true);
  // The painted lip of the boot over the tail's panel.
  grid(g,range(close?22:hi?14:6,t=>{const x=mix(-.790,.790,t),q=bonnet(4.720,x,.003);return [q,[x,q[1]-.012,stern(x,.852,.006)[2]],[x,.838,stern(x,.838,.012)[2]],[x,.820,stern(x,.820,.012)[2]],[x,.816,stern(x,.816,-.01)[2]]];}),paint,PAINT,true);
  twin(()=>{

   // Face: a grille of fine upright bars in two halves, each in a slim bright frame, the painted nose between them.
   const NOSE=y=>mix(.028,.062,smooth((y-.55)/.24));
   blob(prow,[[.046,.560,.794],[.300,.554,.798],[.790,.554,.798],[.806,.560,.792]],...chrome,.010,{n:hero?20:close?13:hi?9:5,across:close?6:3,r0:.020,r1:.040,rim:far?null:[.010,...chrome,.004]});
   blob(prow,[[.066,.580,.774],[.300,.574,.778],[.776,.574,.778],[.786,.580,.772]],ink,satin,.020,{n:hero?20:close?13:hi?9:4,across:close?6:3,r0:.016,r1:.034,rim:far?null:[.010,...chrome,.030]});
   if(hi)for(let i=0;i<(hero?26:close?17:8);i++){const x=.095+i*(hero?.0272:close?.0410:.086);grid(g,[.584,.768].map(y=>[-.0026,.0026].map(k=>prow(x+k,y,.0250))),[.060,.062,.068],satin,true);}
   if(close)for(const y of [.598,.755])line(prow,[[.080,y],[.774,y]],.0055,...chrome,.029);
   grid(g,range(close?8:4,t=>{const y=mix(.536,.812,t),w=NOSE(y);return [[0,.050],[w*.45,.046],[w*.85,.032],[w,.004]].map(([x,l])=>prow(x,y,l));}),paint,PAINT);
   if(hi)line(prow,range(6,t=>{const y=mix(.548,.798,t);return [NOSE(y)+.006,y];}),.0110,...chrome,.030);
   // The bumper: a deep plated pan, proud along its upper edge, a boss under the nose, climbing round the corner.
   beam(ctx,prow,0,1.180,n,(far?[[.552,.010],[.470,.052],[.346,-.02]]:[[.556,.010],[.550,.040],[.534,.056],[.498,.056],[.478,.042],[.410,.034],[.362,.014],[.346,-.03]]),...chrome,(u,[y,l])=>{const k=smooth((u-.86)/.26);return [mix(y,.346+(y-.346)*1.12,k),l>0?(l+.012*(1-smooth((u-.070)/.050)))*mix(1,.42,k)*(.25+.75*smooth((1.19-u)/.05)):l];});
   if(far)grid(g,[.400,.350].map(y=>range(4,t=>{const p=prow(mix(0,.800,t),.42,0);return [p[0],y,p[2]+.02];})),ink,satin,true);
   else grid(g,[.352,.338,.322].map((y,k)=>range(6,t=>{const p=prow(mix(0,.770,t),.420,.010);return [p[0],y,p[2]+.010+.022*k];})),...chrome,true);
   // Tail: bright from corner to corner, a broad red lamp of upright ribs in each half, a block between them.
   blob(stern,[[-.02,.622,.806],[.760,.622,.806],[.806,.634,.794]],...chrome,.006,{n:hero?18:close?12:hi?10:5,across:close?4:hi?3:2,r0:0,r1:.022});
   blob(stern,[[.150,.648,.782],[.735,.648,.782],[.782,.660,.770]],[.62,.030,.020],LIGHT,.020,{n:hero?16:close?10:4,across:close?4:2,r0:.012,r1:.020,rim:far?null:[.010,...chrome,.022]});
   if(hi)for(let i=0;i<(hero?21:close?13:7);i++){const x=.172+i*(hero?.0292:close?.0480:.092);grid(g,[.654,.776].map(y=>[[-.0050,.018],[-.0025,.030],[.0025,.030],[.0050,.018]].map(([k,l])=>stern(x+k,y,l))),[.36,.018,.014],LIGHT);}
   // Rear bumper: one slim blade, wrapped round the corner.
   beam(ctx,stern,0,1.040,n,(far?[[.612,.004],[.520,.060],[.400,-.02]]:[[.616,-.01],[.612,.034],[.596,.056],[.552,.064],[.480,.050],[.424,.026],[.402,-.03]]),...chrome,(u,[y,l])=>[y,l>0?l*mix(1,.55,smooth((u-.86)/.14))*(.25+.75*smooth((1.05-u)/.05)):l]);
   if(far)return;
   // ---- bonnet: its shut line, the bulge, cowl ----
   line(bonnet,[...range(close?12:hi?10:4,t=>{const d=mix(.045,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.630],[LID+.004,0]],.0085,deep,seal,.003);
   {// two long humps beside it, round at the back, that taper forward into its edges
    const h=d=>.060*smooth((d-.500)/.520)*Math.sqrt(Math.max(0,1-smooth((d-1.120)/.085))),out=d=>mix(.128,.318,smooth((d-.500)/.480))-.030*smooth((d-1.10)/.10);
    grid(g,(close?[.500,.560,.630,.70,.78,.86,.95,1.04,1.115,1.150,1.178,1.196,1.206]:[.50,.68,.88,1.10,1.18,1.206]).map(d=>{const H=h(d),b=out(d),a=.112;return [[0,-.004],[.05,.25],[.16,.72],[.36,.97],[.62,1],[.84,.80],[.95,.36],[1,-.004]].map(([k,l])=>bonnet(d,mix(a,b,k),l<0?l:H*l+.001));}),paint,PAINT);}
   if(hi){for(let j=0;j<(close?10:5);j++){const x=.030+j*(close?.062:.124);line(bonnet,[[1.435,x],[1.470,x+.004]],.0100,deep,seal,.003);}}
   if(close)rod([[.28,.968,1.560],[.33,1.000,1.640],[.08,1.036,1.690]],.0050,ink,satin,5);
   // Bright bead round the windscreen's glass and along the edge of the covered roof.
   if(hi)g.tube([...range(6,t=>{const p=screen(0,mix(.01,.97,t),.940);return [p[0]+.002,p[1]+.006,p[2]];}),...range(6,t=>{const p=screen(0,.985,mix(.920,0,t));return [p[0],p[1]+.006,p[2]];})],.008,.0065,{sides:hero?6:4,c:tint(paint,.7),m:PAINT});
   if(hi)g.tube(range(close?12:6,t=>{const d=mix(2.910,3.660,t),p=pane(d,bonnet(d,.77)[1]-.004);return [p[0]+.010,p[1],p[2]];}),.0060,.0060,{sides:4,c:ink,m:satin,up:[0,1,0]});
   // ---- flank: door, handle, the raised middle of the boot ----
   const door=[[1.790,.905],[1.772,.840],[1.777,.372],[1.797,.352],[2.888,.352],[2.910,.376],[2.918,.925]];
   if(hi)line(side,dense(door,close?.14:.18),.0050,shut,seal,.003);
   blob(side,[[2.680,.826,.846],[2.705,.822,.850],[2.825,.822,.850],[2.846,.828,.844]],...chrome,.014,{n:10,across:3,r0:.010,r1:.008});
   if(hi)line(bonnet,dense([[3.800,0],[3.800,.610],[3.840,.660],[4.690,.670]],.14),.0050,shut,seal,.003);
   // Mirror on the door.
   if(hi){rod([[.840,.925,1.900],[.915,.966,1.890]],.009,...chrome);g.loft([[-.045,.30],[-.030,.78],[.010,1],[.022,.96]].map(([v,k])=>({z:dz(1.885+v),x:.930,w:.120*k,top:.982+.042*k,bot:.982-.042*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   // The plated chassis shows under the flank; four pipes dive out of it behind the front wheel.
   box(.795,.298,2.270,.130,.050,1.860,...chrome);
   for(let j=0;j<(hi?4:3);j++){const d=1.420+j*(hi?.088:.130);rod([[.690,.325,d-.06],[.825,.292,d],[.890,.254,d+.050]],.032,...chrome,close?9:hi?7:5);if(close)drum([.893,.252,d+.052],'x',[[.031,-.004],[.018,.008],[.0005,.010]],...chrome,9);}
   if(hi){box(.670,.392,4.420,.280,.030,.560,...chrome);}
  });
  if(!far){
   // ---- what hangs under it: a plated pan, axles, sump, final drive on its springs, the long shaft ----
   box(0,.282,2.27,1.34,.030,1.80,...chrome);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.74,r,d],[.74,r,d]],.032,...chrome,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);rod([[0,G.rR,Z-.14],[0,.258,2.45],[0,.265,1.50]],.030,...chrome,close?10:6);
   if(hi){box(0,.300,1.080,.40,.150,.62,...chrome);for(const x of [-.44,.44])rod([[x,.420,Z-.60],[x,.300,Z-.05],[x,.300,Z+.05],[x,.430,Z+.62]],.022,...chrome,6);}
  }
  // Red line round each tyre, the plates.
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.012,.0010],[R-.014,.0060],[R-.034,.0060],[R-.036,.0010]],[.72,.016,.020],enamel);}
  if(hero)tag(ctx,.710,stern(0,.710,.037)[2],1,'PROWLER 7',[.012,.012,.013],[.86,.86,.84],.200,.080);
 },
 };
}

export function openers18c(kit,{lid,tools,moving,each}){
 const {C,CHROME,METAL,steel,red,black,rubber,enamel,grille,range,grid,pair}=kit;
 const satin=C(.42,.1,.35),silver=C(.30,.88,.20),ink=[.012,.013,.015],chrome=[steel,CHROME];
 return {
 // The lid turns up at the cowl, over an engine and a bay in the car's own colour with bright fittings.
 cougar(ctx,parts){
  const {g,dz,bonnet,paint,PAINT}=ctx,hinge=[7,0,.976,LID],X=d=>EDGE(d)+.010,D=.020,Y=.020,body=paint.map(v=>v*.62);
  lid(ctx,parts,{carry:([x,y,d])=>d<.090&&Math.abs(x)<.678&&y>.8125&&(y>.840||d<-.004||d<.0085)&&(d<.0085||y>bonnet(.060,Math.abs(x))[1]-.029||d>.014&&y>bonnet(.060,Math.abs(x))[1]-.055)||Math.abs(x)<.33&&Math.abs(x)>.10&&d>.48&&d<1.22&&y>bonnet(d,Math.abs(x))[1]+.0002,outline:[...edgeOf(ctx,[[.040,0],[.040,.35],[.040,.635]]),...range(7,t=>{const d=mix(.060,LID-.03,t);return [X(d),d];}),[.630,LID],[0,LID+.004]],hinge,floor:.38,narrow:.62,from:.130,lining:[body,PAINT],
   ribs:[[.020,[[.05,.20],[.46,.22],[.54,.32],[.54,1.16],[.44,1.29],[.05,1.30]]],[.016,[[.08,.32],[.46,1.20]]],[.016,[[.46,.32],[.08,1.20]]]]});
  moving(ctx,hinge,()=>pair(g,()=>tools(ctx).box(.490,.918,1.310,.028,.05,.13,paint,PAINT)));
  // (the engine and what stands round it, set where this longer bay wants them)
  const T=tools(ctx),at=p=>[p[0],p[1]+Y,p[2]+D];
  const box=(x,y,d,...r)=>T.box(x,y+Y,d+D,...r),rod=(p,...r)=>T.rod(p.map(at),...r),pipe=(p,...r)=>T.pipe(p.map(at),...r),drum=(p,...r)=>T.drum(at(p),...r),cap=(x,y,d,...r)=>T.cap(x,y+Y,d+D,...r),form=(x,rows,...r)=>T.form(x,rows.map(([d,w,a,b])=>[d+D,w,a+Y,b+Y]),...r);
  pair(g,()=>{
   grid(g,range(8,t=>{const d=mix(.12,1.35,t),y=Math.min(.860,bonnet(d,.62)[1]-.045);return [[X(d)-.004,bonnet(d,X(d)-.004)[1]-.016],[X(d)-.018,y],[.620,y-.012],[.580,y-.110],[.550,.370]].map(([x,v])=>[x,v,dz(d)]);}),body,PAINT,true);
   form(.530,[[.520,.10,.38,.640],[.610,.22,.38,.745],[.810,.26,.38,.780],[1.000,.22,.38,.755],[1.080,.10,.38,.650]],body,PAINT,{e:2.6,seg:20});drum([.530,.770,.810],'y',[[.040,0],[.040,.012],[.016,.016],[.012,.032],[.0005,.034]],...chrome,16);
   rod([[.530,.800,.810],[.290,.820,1.330]],.0105,...chrome,8);
  });
  // Slotted shelf over the grille, cooler and fan.
  grid(g,range(8,u=>[[.030,.806],[.090,.812],[.210,.806],[.220,.750]].map(([d,y])=>[mix(-.660,.660,u),y,dz(d+.02)])),body,PAINT);
  for(let j=-5;j<6;j++)T.box(j*.115,.814,.165,.070,.006,.050,ink,satin);
  box(0,.540,.280,.80,.340,.060,ink,grille);form(0,[[.242,.66,.690,.752],[.260,.72,.686,.764],[.310,.72,.686,.764],[.328,.66,.690,.752]],...chrome,{e:4,seg:16});cap(.180,.768,.285,.028,...chrome);
  drum([0,.560,.362],'z',[[.215,-.03],[.215,.03],[.205,.05],[.196,.03]],ink,satin,30);each(7,0,2*Math.PI*6/7,a=>grid(g,[.036,.100,.180].map(r=>[[r*Math.cos(a-.12),.560+Y+r*Math.sin(a-.12),dz(.376+D)],[r*Math.cos(a+.16),.560+Y+r*Math.sin(a+.16),dz(.402+D)]]),steel,CHROME,true));
  for(const [x,y,r] of [[0,.560,.070],[-.200,.670,.050],[.190,.640,.052],[0,.420,.078]])drum([x,y,.478],'z',[[.0005,-.024],[r*.8,-.022],[r,-.014],[r,.014]],...chrome,18);pipe([[-.200,.724,.473],[0,.632,.473],[.190,.694,.473],[.244,.630,.473],[.080,.410,.473],[-.080,.410,.473],[-.252,.660,.473],[-.200,.724,.473]],.008,ink,rubber,28);drum([-.200,.670,.550],'z',[[.060,-.05],[.066,-.04],[.066,.06],[.054,.07]],...chrome,16);
  bigBlock(kit,ctx,T,each,-.065+D,.018+Y);
  // (the block and the pan of the filter are painted too)
  box(0,.500,.835,.44,.22,.62,body,PAINT);drum([0,.852,.815],'y',[[.178,-.002],[.186,.004],[.150,.010],[.060,.014],[.0005,.014]],body,PAINT,30);
  // The snorkel of the filter, plated loops of the exhaust, hoses, battery, washer bottle, servo.
  form(0,[[.520,.09,.800,.842],[.535,.11,.796,.848],[.660,.11,.796,.848]],...chrome,{e:4,seg:14});
  pair(g,()=>pipe([[.330,.660,.560],[.400,.740,.560],[.440,.720,.700],[.440,.560,.820]],.034,...chrome,12));
  pipe([[.080,.720,.580],[.130,.770,.470],[.200,.735,.340]],.028,...chrome,12);
  box(.460,.660,.380,.18,.180,.22,ink,satin);for(const d of [.320,.440])cap(.460,.757,d,.013,d<.38?red:black,enamel);form(-.460,[[.300,.13,.54,.700],[.320,.16,.53,.722],[.460,.16,.53,.730],[.480,.13,.54,.712]],[.70,.71,.72],satin,{e:3,seg:14});cap(-.460,.732,.390,.024,red);
  drum([-.360,.770,1.250],'z',[[.092,-.05],[.098,0],[.092,.04]],...chrome,22);form(-.360,[[1.050,.07,.740,.800],[1.065,.09,.734,.812],[1.180,.09,.734,.812],[1.195,.07,.740,.800]],...chrome,{e:4,seg:12});
  T.box(0,.700,1.362,1.14,.340,.018,body,PAINT);form(.260,[[1.235,.20,.72,.820],[1.250,.24,.71,.836],[1.330,.24,.71,.836]],...chrome,{e:4.5,seg:12});
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES18C,wheels:WHEELS18C,features:features18c,openers:openers18c};
