// A fastback of 1967 as the castings of the next year drew it, one of the 2018 Red Line Club releases, in the form of
// road26.js: two dark halves of a grille with a round lamp at the end of each, a wide curved rear window that runs
// down to the tail. From photographs of the casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {bigBlock} from './road22.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
// Half the width of the bonnet, and its rear edge.
const EDGE=d=>mix(.690,.640,unit(d/1.3)),LID=1.330;

export const SEAM18G=[[1.740,.895],[1.722,.830],[1.727,.372],[1.747,.350],[2.850,.350],[2.872,.374],[2.880,.920]];

export const SHAPES18G={
 barracuda:{
  thin:true,front:.850,length:4.880,fairing:.10,crisp:.012,clearance:.040,ownDoors:true,eye:.06,
  shoulder:[.070,.060],sill:.310,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.24),b=1-smooth((4.880-d)/.40);return [.070-.038*e-.028*b,.060-.030*e-.022*b];},
  arches:[[.395,.012,0,1],[.410,.012,0,1]],
  body:[[0,.804,.786,.852],[.05,.822,.796,.868],[.15,.842,.808,.880],[.40,.870,.830,.892],[.85,.902,.856,.902],[1.30,.924,.880,.902],[1.65,.930,.894,.899],[2.20,.920,.898,.894],[2.70,.924,.912,.894],[2.95,.944,.934,.899],[3.25,.974,.958,.908],[3.60,.990,.964,.911],[3.95,.984,.952,.905],[4.30,.962,.930,.893],[4.60,.932,.904,.878],[4.880,.896,.872,.856]],
  nose:[[.420,.115],[.470,.055],[.520,.024],[.620,.010],[.700,0],[.752,.002],[.782,.010]],
  tail:[[.400,.105],[.450,.048],[.510,.022],[.600,.006],[.660,0],[.740,.006],[.810,.016],[.862,.030]],
  sweep:[.050,.040],
  roof:[[1.640,1.030],[1.790,1.150],[1.910,1.242],[2.020,1.296],[2.250,1.326],[2.600,1.336],[2.900,1.324],[3.150,1.294],[3.450,1.230],[3.750,1.148],[4.020,1.066],[4.220,1.004],[4.350,.964]],pull:.060,
  cabin:{a:1.545,b:1.980,c:3.180,d:4.340,base:.752,roof:.592,door:2.740,quarter:3.170,taper:.520,slant:true,crown:.036,round:.090,blend:.24,margin:[.930,.800],trim:.012,pillarless:true,frit:.965},
  seat:2.44,trimming:['#33363b','#22252a'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // the lid lies proud of a groove beside each wing, a faint ridge down its middle
   const on=smooth((d-.02)/.04)*(1-smooth((d-LID)/.060)),X=EDGE(d);
   return yc+(yh-yc)*f*f+on*.012*(1-smooth((x-X+.030)/.060))+on*.007*(1-smooth(x/.055));
  },
  sideWidth(d,y,{w,t,top,axles}){
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.014*smooth((.078-q)/.058)*smooth((top-.010-y)/.09));});
   // round flanks, a soft crease along the middle, the hips swelling behind the door
   const c=y-mix(.655,.690,unit((d-1)/2.4)),k=smooth((d-.7)/.5)*(1-smooth((d-4.1)/.5));
   return w-.010-.030*unit((y-.70)/.25)**2-.046*smooth((.60-y)/.26)+k*.008*bump(c,.030)+o;
  },
  hem:(d,open)=>Math.max(open,d<.56?mix(.440,.365,smooth(d/.50)):d>3.90?mix(.350,.430,smooth((d-4.00)/.75)):.310),floor:d=>d<.50?.400:d>4.25?.430:.285,
 },
};

export const WHEELS18G={
 // five bright wedges, broad at the lip, over a dark well
 barracuda:{count:5,width:.0400,lip:.030,twist:0,caliper:'#1c1d20',dish:.012,polished:true,hub:true,taper:[.60,.95,1.45,2.05],cap:'#d9dcdf'},
};

const edgeOf=(ctx,pts)=>pts.map(([d,x])=>[x,ctx.bonnet(d,x)[2]-ctx.G.z0]);

// (open: the same car without its bonnet, for road17.js)
export function features18g(kit,{open=false}={}){
 const {C,LIGHT,LENS,CHROME,METAL,steel,red,enamel,grille,seal,range,tint,grid,lin}=kit;
 const {shop}=clubTools(kit),{dense,blade}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME];
 const beam=(ctx,f,a,b,n,sec,c,m,shape=(u,s)=>s)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t);return sec.map(s=>{const [y,l]=shape(u,s);return f(u,y,l);});}),c,m,(sec[0][0]<sec.at(-1)[0])!==(f===ctx.rear||f===ctx.stern));
 return {
 barracuda(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?21:close?14:hi?12:4,A=S.front,Z=A+G.WB,pearl=[.82,.85,.88];
  const disc=(f,x,y,r,l,rings)=>{const n=close?(hero?28:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+r*k*Math.cos(t*2*Math.PI),y+r*k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // The rolled lip of the bonnet, drawn right across so that no seam shows in the middle.
  {const m=hero?24:close?18:hi?14:6,fall=x=>1-smooth((Math.abs(x)-.600)/.080);
   grid(g,range(m,t=>{const x=mix(-.676,.676,t),q=bonnet(.060,x,.002),k=.35+.65*fall(x);return [q,[x,q[1]-.010,dz(.020)],[x,q[1]-.020,dz(-.010*k)],[x,.786,dz(-.024*k)],[x,.772,dz(-.026*k)],[x,.761,dz(-.014*k)],[x,.757,dz(.014)]];}),paint,PAINT);}
  // The painted lip of the boot over the tail's panel.
  grid(g,range(close?22:hi?14:6,t=>{const x=mix(-.780,.780,t),q=bonnet(4.820,x,.003);return [q,[x,q[1]-.012,stern(x,.862,.006)[2]],[x,.846,stern(x,.846,.014)[2]],[x,.828,stern(x,.828,.014)[2]],[x,.822,stern(x,.822,-.01)[2]]];}),paint,PAINT,true);
  twin(()=>{
   // Face: a dark opening each side in a bright frame, a round lamp in its outer end, the painted nose between them.
   const NOSE=y=>mix(.030,.092,smooth((y-.53)/.22));
   blob(prow,[[.050,.556,.700],[.110,.532,.742],[.300,.520,.748],[.760,.520,.748],[.806,.548,.722]],...chrome,.010,{n:hero?24:close?15:hi?9:5,across:close?6:3,r0:.030,r1:.050,rim:far?null:[.010,...chrome,.004]});
   blob(prow,[[.082,.574,.688],[.130,.552,.724],[.300,.542,.728],[.744,.542,.728],[.784,.566,.704]],deep,satin,.020,{n:hero?24:close?15:hi?9:4,across:close?6:3,r0:.024,r1:.044,rim:far?null:[.008,...chrome,.026]});
   if(hi)for(let j=1;j<(hero?9:6);j++){const y=mix(.548,.722,j/(hero?9:6));line(prow,[[.110,y],[.600,y]],close?.0030:.006,[.070,.072,.076],satin,.026);}
   if(close)for(let i=0;i<(hero?13:9);i++){const x=.125+i*(hero?.0380:.0550);grid(g,[.552,.720].map(y=>[-.0014,.0014].map(k=>prow(x+k,y,.0265))),[.055,.057,.060],satin,true);}
   if(far)disc(prow,.700,.635,.074,.028,[[.0005,1,0,pearl,LENS]]);
   else disc(prow,.700,.635,.080,.024,[[.84,1.04,.010,...chrome],[.50,.88,.012,pearl,LENS],[.0005,.52,.020,[.90,.92,.95],LENS]]);
   grid(g,range(close?8:4,t=>{const y=mix(.516,.758,t),w=NOSE(y);return [[0,.058],[w*.45,.052],[w*.85,.034],[w,.004]].map(([x,l])=>prow(x,y,l));}),paint,PAINT);
   // Bumper: a plated blade a little proud of the face, dipped under the nose, climbing round the corner.
   beam(ctx,prow,0,1.120,n,(far?[[.520,.010],[.460,.056],[.372,-.02]]:[[.522,-.010],[.519,.034],[.506,.056],[.478,.062],[.440,.052],[.410,.030],[.392,-.03]]),...chrome,(u,[y,l])=>{const k=smooth((u-.80)/.26);return [y-.016*(1-smooth((u-.05)/.16))+.026*k,l>0?l*mix(1,.46,k)*(.25+.75*smooth((1.13-u)/.05)):l];});
   grid(g,(far?[.400,.345]:[.402,.380,.350,.334]).map((y,k)=>range(close?8:5,t=>{const p=prow(mix(0,.800,t),.420,.006);return [p[0],y,p[2]+(far?.02:[.0,.004,.020,.050][k])];})),...chrome,true);
   // Tail: a bright panel from corner to corner; the lamps run across its upper half, a plain band under them.
   blob(stern,[[-.02,.594,.818],[.770,.594,.818],[.814,.610,.802]],...chrome,.006,{n:hero?18:close?12:hi?10:5,across:close?4:hi?3:2,r0:0,r1:.024});
   blob(stern,[[-.02,.716,.794],[.750,.716,.794],[.784,.726,.784]],[.58,.026,.018],LIGHT,.020,{n:hero?18:close?12:hi?9:4,across:close?4:2,r0:0,r1:.016,rim:far?null:[.010,...chrome,.022]});
   if(hi)for(const y of [.742,.768])line(stern,[[0,y],[.770,y]],.0030,[.30,.014,.012],LIGHT,.023);
   if(hi)line(stern,[[0,.690],[.790,.690]],.0055,[.30,.31,.33],METAL,.012);
   beam(ctx,stern,0,1.040,n,(far?[[.592,.004],[.510,.060],[.400,-.02]]:[[.596,-.01],[.592,.034],[.576,.056],[.536,.064],[.474,.050],[.424,.026],[.402,-.03]]),...chrome,(u,[y,l])=>[y+.020*smooth((u-.62)/.25),l>0?l*mix(1,.55,smooth((u-.86)/.14))*(.25+.75*smooth((1.05-u)/.05)):l]);
   if(far)return;
   // ---- bonnet: its shut line, two long scoops, cowl ----
   if(!open){
   line(bonnet,[...range(close?12:hi?10:4,t=>{const d=mix(.045,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.600],[LID+.004,0]],.0085,deep,seal,.003);
   {// each a tongue with a sharp tip in front and a square end, a rib with a slot in its face standing on it
    const tongue=(a,b,m,w,H,e)=>{const W=d=>w*Math.sqrt(unit((d-a)/(m-a)))+.001,L=d=>H*smooth((d-a)/((m-a)*.7))*(1-smooth((d-b+e)/e));
     grid(g,(close?[0,.02,.08,.18,.32,.50,.68,.84,.93,.97,1]:[0,.10,.32,.68,.93,1]).map(t=>{const d=mix(a,b,t);return [[-1,-.002],[-.86,.75],[-.55,1],[0,1.04],[.55,1],[.86,.75],[1,-.002]].map(([k,l])=>bonnet(d,.172+W(d)*k,l<0?l:L(d)*l+.001));}),paint,PAINT);};
    tongue(.340,1.120,.700,.078,.026,.060);tongue(.560,1.085,.660,.040,.050,.040);
    if(hi)grid(g,[[.006,0],[.030,.012]].map(([l,o])=>[-.026,.026].map(k=>bonnet(.606+o,.172+k,l+.012))),deep,satin);}
   }
   if(hi){for(let j=0;j<(close?10:5);j++){const x=.030+j*(close?.058:.116);line(bonnet,[[1.370,x],[1.402,x+.004]],.0100,deep,seal,.003);}}
   if(close)rod([[.28,.980,1.500],[.33,1.006,1.580],[.08,1.040,1.630]],.0050,ink,satin,5);
   // The painted end of the fastback, from the glass down to the deck; the wide rear window in a slim bright frame.
   grid(g,range(close?6:3,q=>range(close?8:4,u=>{const p=screen(2,Math.min(.985,mix(.925,1.05,q)),u*.985);return q>.99?bonnet(p[2]-dz(0)+.050,p[0],.0015):[p[0],p[1]+.005,p[2]+.003];})),paint,PAINT);
   if(hi){const w=.0080;g.tube([...range(6,t=>{const p=screen(0,mix(0,.97,t),.975);return [p[0]+.002,p[1]+.006,p[2]];}),...range(6,t=>{const p=screen(0,.985,mix(.955,0,t));return [p[0],p[1]+.006,p[2]];})],w,w*.8,{sides:hero?6:4,c:steel,m:CHROME});}
   const V=t=>mix(.945,.860,t/.930),glassed=(t,u,l)=>{const p=screen(2,t,u);return [p[0],p[1]+l,p[2]+l*.5];};
   grid(g,range(close?8:3,q=>[0,.5,1].map(k=>{const t=mix(0,.930,q);return glassed(t,mix(V(t),.995,k),.0085);})),paint,PAINT);
   if(hi)g.tube([...range(5,u=>glassed(.930,u*V(.930),.005)),...range(8,q=>{const t=mix(.930,.050,q);return glassed(t,V(t),.005);}).slice(1),...range(5,u=>glassed(.045,V(.05)*(1-u),.005)).slice(1)],.0095,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- flank: door, handle, filler on the wing, the boot ----
      if(hi)line(side,dense(SEAM18G,close?.14:.18),.0050,shut,seal,.003);
   blob(side,[[2.640,.812,.832],[2.665,.808,.836],[2.785,.808,.836],[2.806,.814,.830]],...chrome,.014,{n:10,across:3,r0:.010,r1:.008});
   if(hi)line(bonnet,dense([[4.440,0],[4.440,.600],[4.480,.650],[4.790,.660]],.14),.0050,shut,seal,.003);
   if(hi){rod([[.830,.905,1.850],[.905,.948,1.840]],.009,...chrome);g.loft([[-.045,.30],[-.030,.78],[.010,1],[.022,.96]].map(([v,k])=>({z:dz(1.835+v),x:.920,w:.120*k,top:.964+.042*k,bot:.964-.042*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   // The plated chassis shows under the flank; four pipes dive out of it behind the front wheel.
   box(.780,.290,2.225,.130,.050,1.830,...chrome);
   for(let j=0;j<(hi?4:3);j++){const d=1.400+j*(hi?.088:.130);rod([[.680,.318,d-.06],[.812,.286,d],[.878,.248,d+.050]],.032,...chrome,close?9:hi?7:5);if(close)drum([.881,.246,d+.052],'x',[[.031,-.004],[.018,.008],[.0005,.010]],...chrome,9);}
   if(hi){box(.670,.392,4.500,.280,.030,.560,...chrome);}
  });
  // the filler cap in the left wing
  if(close){const at=p=>side(4.02,p,0),q=side(4.02,.800,0);drum([-q[0]+.006,.800,4.02],'x',[[.070,.010],[.070,-.006],[.060,-.014],[.030,-.012],[.0005,-.018]],...chrome,hero?26:16);void at;}
  if(!far){
   // ---- what hangs under it: a plated pan, axles, sump, final drive on its springs, the long shaft ----
   box(0,.276,2.22,1.32,.030,1.80,...chrome);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.72,r,d],[.72,r,d]],.032,...chrome,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);rod([[0,G.rR,Z-.14],[0,.254,2.40],[0,.260,1.48]],.030,...chrome,close?10:6);
   if(hi){box(0,.296,1.060,.40,.150,.62,...chrome);for(const x of [-.44,.44])rod([[x,.420,Z-.60],[x,.300,Z-.05],[x,.300,Z+.05],[x,.430,Z+.62]],.022,...chrome,6);}
  }
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.012,.0010],[R-.014,.0060],[R-.034,.0060],[R-.036,.0010]],[.72,.016,.020],enamel);}
  if(hero&&!open)tag(ctx,.645,stern(0,.645,.018)[2],1,'REEF 67',[.012,.012,.013],[.86,.86,.84],.180,.066);
 },
 };
}

export function openers18g(kit,{lid,tools,moving,each}){
 const {C,CHROME,METAL,steel,red,black,rubber,enamel,grille,range,grid,pair}=kit;
 const satin=C(.42,.1,.35),silver=C(.30,.88,.20),ink=[.012,.013,.015],chrome=[steel,CHROME];
 return {
 // The lid turns up at the cowl, over an engine and a bay in the car's own colour with bright fittings.
 barracuda(ctx,parts){
  const {g,dz,bonnet,paint,PAINT}=ctx,hinge=[7,0,.930,LID],X=d=>EDGE(d)+.010,D=-.020,Y=-.010,body=paint.map(v=>v*.62);
  lid(ctx,parts,{carry:([x,y,d])=>d<.090&&Math.abs(x)<.678&&y>.7545&&(y>.782||d<-.004||d<.0085)&&(d<.0085||y>bonnet(.060,Math.abs(x))[1]-.029||d>.014&&y>bonnet(.060,Math.abs(x))[1]-.055)||Math.abs(x)<.30&&Math.abs(x)>.08&&d>.33&&d<1.13&&y>bonnet(d,Math.abs(x))[1]+.0002,outline:[...edgeOf(ctx,[[.040,0],[.040,.35],[.040,.635]]),...range(7,t=>{const d=mix(.060,LID-.03,t);return [X(d),d];}),[.600,LID],[0,LID+.004]],hinge,floor:.38,narrow:.62,from:.130,lining:[body,PAINT],
   ribs:[[.020,[[.05,.20],[.46,.22],[.52,.32],[.52,1.12],[.44,1.24],[.05,1.25]]],[.016,[[.08,.32],[.46,1.20]]],[.016,[[.46,.32],[.08,1.20]]]]});
  moving(ctx,hinge,()=>pair(g,()=>tools(ctx).box(.470,.872,1.255,.028,.05,.13,paint,PAINT)));
  // (the engine and what stands round it, set where this longer bay wants them)
  const T=tools(ctx),at=p=>[p[0],p[1]+Y,p[2]+D];
  const box=(x,y,d,...r)=>T.box(x,y+Y,d+D,...r),rod=(p,...r)=>T.rod(p.map(at),...r),pipe=(p,...r)=>T.pipe(p.map(at),...r),drum=(p,...r)=>T.drum(at(p),...r),cap=(x,y,d,...r)=>T.cap(x,y+Y,d+D,...r),form=(x,rows,...r)=>T.form(x,rows.map(([d,w,a,b])=>[d+D,w,a+Y,b+Y]),...r);
  pair(g,()=>{
   grid(g,range(8,t=>{const d=mix(.12,1.29,t),y=Math.min(.830,bonnet(d,.62)[1]-.045);return [[X(d)-.004,bonnet(d,X(d)-.004)[1]-.016],[X(d)-.018,y],[.620,y-.012],[.580,y-.110],[.550,.370]].map(([x,v])=>[x,v,dz(d)]);}),body,PAINT,true);
   form(.530,[[.520,.10,.38,.640],[.610,.22,.38,.745],[.810,.26,.38,.780],[1.000,.22,.38,.755],[1.080,.10,.38,.650]],body,PAINT,{e:2.6,seg:20});drum([.530,.770,.810],'y',[[.040,0],[.040,.012],[.016,.016],[.012,.032],[.0005,.034]],...chrome,16);
   rod([[.530,.800,.810],[.290,.820,1.330]],.0105,...chrome,8);
  });
  // Slotted shelf over the grille, cooler and fan.
  grid(g,range(8,u=>[[.030,.750],[.090,.756],[.210,.752],[.220,.700]].map(([d,y])=>[mix(-.660,.660,u),y,dz(d+.02)])),body,PAINT);
  for(let j=-5;j<6;j++)T.box(j*.115,.757,.145,.070,.006,.050,ink,satin);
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
  T.box(0,.670,1.302,1.10,.330,.018,body,PAINT);form(.260,[[1.235,.20,.72,.820],[1.250,.24,.71,.836],[1.330,.24,.71,.836]],...chrome,{e:4.5,seg:12});
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES18G,wheels:WHEELS18G,features:features18g,openers:openers18g};
