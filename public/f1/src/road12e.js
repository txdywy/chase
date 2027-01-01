// The compact fastback of 1971, one of the 2012 Red Line Club releases, in the form of road12b.js: a short sharp-edged nose, a
// roof that slopes to a turned-up tail, a pale panel on the bonnet and a stripe that climbs over both wheels. From photographs
// of the casting and published dimensions; no scans, third-party meshes or badges.
import {backlight,daylight,windscreen} from './roadchevelle.js?v=2';
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=4';
import {parts26} from './road26f.js?v=4';
import {coupeBay} from './road13.js?v=5';
import {square} from './muscle-lines.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.18,.26,.35,.44,.53,.62,.71,.81,.90,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.630,.690,unit(d/1.3)),LID=1.410,L0=4.420;
const SEAM=[[1.560,.860],[1.448,.800],[1.446,.290],[1.466,.252],[2.700,.252],[2.728,.280],[2.748,.560],[2.750,.880]];

export const SHAPES12E={
 maverick:square({
  thin:true,front:.820,length:L0,fairing:.10,crisp:.012,clearance:.040,ownDoors:true,eye:.10,
  shoulder:[.080,.056],sill:.205,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.28),b=1-smooth((L0-d)/.30);return [.080-.042*e-.030*b,.056-.032*e-.020*b];},
  arches:[[.372,.012,0,1],[.372,.012,0,1]],
  body:[[0,.792,.772,.800],[.05,.806,.788,.818],[.20,.830,.812,.840],[.50,.862,.838,.862],[.90,.888,.852,.878],[1.40,.905,.862,.882],[2.00,.900,.864,.880],[2.60,.904,.880,.886],[3.00,.922,.906,.896],[3.40,.954,.930,.902],[3.55,.972,.936,.902],[3.80,.960,.930,.894],[4.10,.922,.914,.872],[4.32,.926,.912,.848],[L0,.920,.904,.830]],
  nose:[[.290,.150],[.350,.134],[.430,.118],[.500,.104],[.620,.064],[.700,.030],[.750,.006],[.772,0]],
  tail:[[.310,.170],[.400,.110],[.470,.076],[.560,.058],[.700,.040],[.800,.024],[.860,.004],[.900,0],[.920,.004]],
  sweep:[.070,.045],
  roof:[[1.610,.994],[1.780,1.124],[1.930,1.232],[2.040,1.284],[2.180,1.308],[2.420,1.320],[2.680,1.314],[2.940,1.288],[3.200,1.238],[3.460,1.170],[3.700,1.096],[3.880,1.034],[4.000,.990]],pull:.070,
  cabin:{a:1.550,b:2.050,c:3.040,d:4.040,base:.730,roof:.560,door:2.742,quarter:3.380,taper:.300,crown:.022,round:.090,blend:.24,margin:[.930,.780],trim:.010,header:.052,frit:.920,pillarless:true,drop:.260},
  seat:2.40,trimming:['#17181b','#24262b'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // a raised field down the lid, wider towards the screen, between two shallow troughs; the tail turns up into a lip
   const on=smooth((d-.04)/.10)*(1-smooth((d-LID)/.06)),X=mix(.210,.330,unit(d/1.4));
   return yc+(yh-yc)*f*f+on*.018*(1-smooth((x-X+.025)/.060))+on*.004*(1-smooth((x-.660)/.03))+.022*smooth((d-4.20)/.16)+.006*bump(x-.800,.05)*smooth((d-.1)/.2)*(1-smooth((d-1.5)/.3));
  },
  sideWidth(d,y,{w,t,top,axles}){
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.012*smooth((.080-q)/.060)*smooth((top-.010-y)/.09));});
   // an edge along the shoulder from lamp to lamp that kicks up behind the door, plain below it, the foot tucked under
   const c=y-mix(.735,.775,smooth((d-2.6)/.8)),k=smooth((d-.10)/.4)*(1-smooth((d-4.15)/.2));
   return w-.004-.030*unit(c/.14)**2-.048*smooth((.44-y)/.24)+k*(c>0?.010*Math.exp(-c/.05):.010*bump(c,.04))-.008*bump(y-.60,.10)+o;
  },
  hem:(d,open)=>Math.max(open,d<.46?mix(.290,.215,smooth(d/.44)):d>3.90?mix(.215,.330,smooth((d-3.90)/.50)):.205),floor:d=>d<.46?mix(.420,.280,smooth((d-.18)/.20)):d>4.0?.330:.200,
 },{nose:[.812,.800,.852],tail:[.930,.905,.852],sweep:[.080,.045],lip:.014,face:[[0,.96,.510,.735,-.016]],rump:[[0,.90,.575,.815,-.030]]}),
};
export const WHEELS12E={
 // five bright wedges, broad at the lip, over a dark well
 maverick:{count:5,width:.0400,lip:.028,twist:0,caliper:'#1c1d20',dish:.012,polished:true,hub:true,taper:[.45,.80,1.45,2.30],cap:'#d9dcdf'},
};

export function features12e(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 const beam=(ctx,f,a,b,n,sec,c,m,shape=(u,s)=>s)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t);return sec.map(s=>{const [y,l]=shape(u,s);return f(u,y,l);});}),c,m,(sec[0][0]<sec.at(-1)[0])!==(f===ctx.rear||f===ctx.stern));
 return {
 maverick(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  ctx.kit=kit;const shut=tint(paint,.14),n=hero?20:close?14:hi?10:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?24:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  twin(()=>{
   // ---- nose: a wide dark mouth of fine bars in a bright frame, a round lamp at each end of it ----
   blob(prow,[[-.02,.500,.704],[.740,.500,.704],[.786,.508,.696]],[.007,.008,.009],satin,.018,{n,across:hero?8:6,r0:0,r1:.018,rim:[.008,...chrome,.022]});
   if(hi)for(let j=1;j<(hero?9:close?7:6);j++){const y=mix(.500,.704,j/(hero?9:close?7:6));line(prow,[[0,y],[.270,y],[.545,y]],close?.0040:.006,[.085,.088,.094],METAL,.024);}
   if(hi)for(let j=0;j<(hero?16:9);j++){const x=.018+j*.535/(hero?16:9);line(prow,[[x,.506],[x,.698]],.0024,[.060,.062,.066],METAL,.023);}
   if(hi&&!S.mighty)blob(prow,[[.400,.566,.638],[.410,.560,.644],[.520,.560,.644],[.530,.566,.638]],clear,LENS,.032,{n:6,across:3,r0:.008,r1:.008,rim:[.0080,...chrome,.035]});
   disc(prow,.668,.604,.026,!hi?[[.082,.0005,.006,clear,LENS]]:close?[[.094,.086,.004,...chrome],[.086,.076,.014,...chrome],[.076,.040,.006,clear,LENS],[.040,.0005,.016,clear,LENS]]:[[.090,.076,.010,...chrome],[.076,.0005,.010,clear,LENS]]);
   // Bumper: a plain plated blade that wraps back; lamps in the valance under it.
   beam(ctx,prow,0,1.080,n,!hi?[[.476,.004],[.430,.060],[.372,-.01]]:[[.480,-.006],[.476,.034],[.460,.056],[.426,.062],[.396,.052],[.378,.030],[.374,-.01]],...chrome,(u,[y,l])=>{const k=smooth((u-.68)/.34);return [y+.014*k,l>0?l*mix(1,.5,k)*(.25+.75*smooth((1.09-u)/.05)):l];});
   if(hi)blob(prow,[[.480,.316,.356],[.498,.312,.360],[.640,.314,.360],[.660,.320,.354]],amber,LENS,.008,{n:8,across:2,r0:.008,r1:.008,rim:[.005,...chrome,.010]});
   if(hi)blob(prow,[[-.02,.300,.352],[.340,.300,.352],[.370,.308,.346]],deep,grille,.003,{n:close?10:5,across:3,r0:0,r1:.010});
   // ---- tail: two wide lamps a side with a clear one between, on the painted panel; a bright strip; the bumper ----
   blob(stern,[[.380,.610,.716],[.394,.602,.724],[.728,.606,.726],[.742,.614,.718]],coal,satin,.006,{n:close?10:5,across:3,r0:.010,r1:.010,rim:!hi?null:[.0095,...chrome,.014]});
   for(const [a,b,c,m] of [[.394,.470,clear,LENS],[.484,.730,ruby,LIGHT]])blob(stern,[[a,.622,.706],[a+.008,.616,.712],[b-.008,.616,.712],[b,.622,.706]],c,m,.012,{n:close?8:4,across:close?3:2,r0:.006,r1:.006,rim:!hi?null:[.0045,...chrome,.015]});
   if(hi)line(stern,[[0,.846],[.360,.846],[.770,.840]],.0060,deep,satin,.004);
   beam(ctx,stern,0,1.080,n,!hi?[[.520,.004],[.474,.056],[.412,-.01]]:[[.524,-.006],[.520,.034],[.504,.054],[.470,.060],[.438,.050],[.418,.030],[.414,-.01]],...chrome,(u,[y,l])=>{const k=smooth((u-.68)/.34);return [y+.012*k,l>0?l*mix(1,.5,k)*(.25+.75*smooth((1.09-u)/.05)):l];});
   // The side windows: a door glass behind a raked post, a broad bright upright, a pane that runs to a point under the slope of the roof.
   daylight(ctx,[[1.715,.914],[2.025,1.214,.03],[2.200,1.238],[2.740,1.236],[3.040,1.194,.10],[3.352,1.012,.03],[3.345,.950,.03],[3.000,.922],[2.300,.908]],{c:chrome[0],m:chrome[1],w:.0125});
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];};line(P,[[2.770,.918],[2.758,1.08],[2.742,1.232]],.0330,...chrome,.0074,true);if(close)line(P,[[2.796,.922],[2.784,1.08],[2.768,1.228]],.0034,ink,satin,.0088,true);}
   if(far)return;
   // ---- bonnet: the lid's shut line, two sunken nostrils, slots along the cowl ----
   line(bonnet,[...(hi?[[.070,0],[.070,.560]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.090,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.660],[LID+.004,0]],.0068,deep,seal,.004);
   if(hi&&!S.mighty){blob((d,x,l)=>bonnet(d,x,l),[[.880,.395,.430],[.910,.385,.465],[1.080,.385,.470],[1.110,.395,.440]],deep,satin,.004,{n:8,across:3,r0:.010,r1:.010});line(bonnet,[[.872,.380],[.872,.480]],.0090,paint,PAINT,.012);}
   if(hi)for(let j=0;j<(close?14:7);j++){const x=.030+j*(close?.0460:.092);line(bonnet,[[1.452,x],[1.506,x]],.0080,deep,seal,.003);}
   if(close)rod([[.26,.925,1.560],[.32,.955,1.640],[.06,.990,1.710]],.0050,ink,satin,5);
   if(hi)line(bonnet,dense([[4.020,0],[4.020,.600],[4.060,.655],[4.350,.650]],.14),.0044,shut,seal,.004);
   // ---- flank: door, handle, side lamps at the ends of the stripe, sill ----
   if(hi)line(side,dense(SEAM,close?.10:.18),.0050,shut,seal,.004);
   blob(side,[[2.520,.768,.790],[2.545,.764,.794],[2.660,.766,.794],[2.682,.772,.790]],...chrome,.016,{n:10,across:3,r0:.008,r1:.006});
   if(!S.mighty)for(const [a,b,c] of [[.235,.345,ruby],[4.140,4.250,ruby]])blob(side,[[a,.490,.536],[a+.012,.486,.540],[b-.012,.486,.540],[b,.490,.536]],c,LENS,.008,{n:6,across:2,r0:.006,r1:.006,rim:hi?[.0050,...chrome,.010]:null});
   if(hi)line(side,[[1.240,.228],[2.0,.226],[3.020,.228]],.0100,...chrome,.004);
   if(hi){rod([[.800,.850,1.740],[.880,.895,1.730]],.009,...chrome);g.loft([[-.055,.30],[-.036,.78],[.012,1],[.024,.96]].map(([v,k])=>({z:dz(1.715+v),x:.895,w:.110*k,top:.912+.042*k,bot:.912-.042*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   if(hi&&!S.mighty)drum([.440,.262,4.260],'z',[[.0005,-.30],[.030,-.30],[.030,.12],[.025,.124],[.022,.08],[.0005,.07]],...chrome,close?16:8);
  });
  windscreen(ctx,...chrome);backlight(ctx,{apron:5,t0:.10,t1:.84,u0:.84,u1:.86,r:.07,c:chrome[0],m:chrome[1]});
  if(!far){
   box(0,.200,2.200,1.24,.030,1.65,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.66,r,d],[.66,r,d]],.032,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  if(S.mighty)return; // (road12n.js draws the rest of the wide one)
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.012,.0010],[R-.014,.0060],[R-.034,.0060],[R-.036,.0010]],[.72,.016,.020],enamel);}
  if(hero)tag(ctx,.655,stern(0,.655,.012)[2],1,'GRB 71',[.012,.012,.013],[.86,.86,.84],.240,.074);
 },
 };
}

export function openers12e(kit,api){
 return {
 // The lid turns up at the cowl, over a painted bay.
 maverick:coupeBay(kit,api,{LID,EDGE,half:.630,high:.896,lip:9,D:.010,Y:-.055,start:.076,shelf:.010}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES12E,wheels:WHEELS12E,features:features12e,openers:openers12e};
