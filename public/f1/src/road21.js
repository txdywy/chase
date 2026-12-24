// A long front-drive coupe of 1968 as the castings of that year drew it, one of the 2021 Red Line Club
// releases, in the form of road26.js: blades for front wings, a raised bonnet between them, a white covered
// roof. From the maker's photographs and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {bigBlock} from './road22.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
// The raised bonnet: half the width of its flat top, and of its foot in the groove beside the wing; its rear edge.
const TOP=d=>mix(.600,.560,unit(d/1.7)),FOOT=d=>mix(.800,.775,unit(d/1.7)),LID=1.690;

export const SHAPES21={
 eldorado:{
  front:1.020,length:5.360,fairing:.10,crisp:.012,clearance:.100,ownDoors:true,valley:true,fan:34,eye:.20,
  shoulder:[.050,.045],sill:.430,flare:[0,.5,.6],sidewall:[0,0],
  shoulderAt(d){const r=smooth((d-3.30)/.35)*(1-.45*smooth((d-4.9)/.45));return [.040+.075*r,.036+.090*r];},
  body:[[0,.905,.895,.965],[.03,.950,.905,.975],[.07,1.018,.914,.980],[.14,1.032,.924,.984],[.40,1.044,.944,.990],[.90,1.062,.962,.996],[1.40,1.080,.980,.990],[1.72,1.080,.996,.982],[1.95,1.060,1.010,.976],[2.50,1.046,1.030,.970],[3.10,1.052,1.036,.974],
   [3.34,1.090,1.064,.990],[3.55,1.130,1.124,1.006],[3.90,1.164,1.158,1.014],[4.25,1.172,1.166,1.014],[4.65,1.150,1.150,1.004],[4.90,1.105,1.120,.990],[5.06,1.030,1.070,.976],[5.20,.900,.976,.958],[5.30,.800,.870,.940],[5.360,.752,.790,.925]],
  nose:[[.400,.055],[.440,.030],[.500,.012],[.600,.002],[.720,0],[.840,.004],[.880,.012]],
  tail:[[.440,.180],[.500,.130],[.580,.060],[.660,.020],[.720,0],[.760,.004],[.790,.012]],
  sweep:[.020,.100],
  roof:[[1.96,1.165],[2.10,1.275],[2.24,1.372],[2.36,1.430],[2.58,1.466],[3.00,0],[3.45,1.466],[3.68,1.428],[3.82,1.366],[3.98,1.272]],pull:.050,
  cabin:{a:1.800,b:2.330,c:3.690,d:4.140,base:.790,roof:.640,door:2.900,quarter:3.330,drop:.050,crown:.034,round:.075,blend:.20,margin:[.930,.800],trim:.012,header:.105,pillarless:true,frit:.990,paint:'#f1efe9',matt:true,pull:[.200,.070,-.030,-.055]},
  seat:2.86,trimming:['#e4e2dc','#cfccc4'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   if(d<1.90){
    // a flat lid, folded along its middle, on bevelled sides that come down in a groove beside each wing
    const a=TOP(d),b=FOOT(d),on=1-smooth((d-LID)/.10),low=yh-.030*smooth((d-.02)/.10);
    const lid=mix(yc-.012*(x/a)**2+.006*bump(x,.05),low,smooth((x-a)/(b-a))),wing=mix(lid,yh,smooth((x-b)/.040));
    return mix(yc+(yh-yc)*f*f,wing,on);
   }
   // behind the roof a shallow fold divides the boot from the round tops of the wings
   const r=smooth((d-4.15)/.35);
   return yc+(yh-yc)*mix(f*f,smooth((x-.70)/.12),r)-.012*r*bump(x-.700,.030);
  },
  sideWidth(d,y,{w,t,yh}){
   // flat from the crest down with a soft crease along it; over the rear wheel a full round hip
   const hip=smooth((d-3.30)/.40),c=y-.800;
   return w-.010+(1-hip)*(.012*bump(c,.10)-.022*smooth((.66-y)/.24))-hip*(.060*t**2.2-.012*bump(y-.93,.12))-.016*bump(y-.955,.030)*smooth((d-1.7)/.4)*(1-smooth((d-3.2)/.25));
  },
  hem:(d,open)=>Math.max(open,d<1?mix(.500,.418,smooth(d/.5)):d>3.9?mix(.480,.585,smooth((d-4.45)/.85)):.430),
  floor:d=>d<.55?.40:d>4.5?mix(.36,.50,smooth((d-4.5)/.7)):.330,
 },
};

export const WHEELS21={
 // five bright wedges, broad at the lip, over a dark well
 eldorado:{count:5,width:.0400,lip:.034,twist:0,caliper:'#1c1d20',dish:.012,polished:true,hub:true,taper:[.62,.95,1.45,2.05],cap:'#d9dcdf'},
};

const edgeOf=(ctx,pts)=>pts.map(([d,x])=>[x,ctx.bonnet(d,x)[2]-ctx.G.z0]);

export function features21(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,red,rubber,enamel,grille,seal,range,tint,grid,lin}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop}=parts26(kit);
 const satin=C(.42,.1,.35),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.020,.021,.024],rough=C(.62,.1,.10),chrome=[steel,CHROME];
 // Sections of a bumper [height, how far it stands off the skin] swept along the skin round a corner.
 const beam=(ctx,f,a,b,n,sec,c,m,shape=(u,s)=>s)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t);return sec.map(s=>{const [y,l]=shape(u,s);return f(u,y,l);});}),c,m,(sec[0][0]<sec.at(-1)[0])!==(f===ctx.rear||f===ctx.stern));
 return {
 eldorado(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.15),n=hero?30:close?16:hi?9:5,A=S.front,Z=A+G.WB;
  // The screen's pillars are the body's, and a slim strip of it runs on over the door's glass: only the roof is covered in white.
  {const white=lin(S.cabin.paint);for(let i=0;i<g.n;i++){const o=i*17,d=g.v[o+2]-G.z0;
   if(d<2.30&&g.v[o+9]===PAINT[0]&&[0,1,2].every(k=>g.v[o+6+k]===white[k])){for(let k=0;k<3;k++)g.v[o+6+k]=paint[k];for(let k=0;k<4;k++)g.v[o+9+k]=PAINT[k];}}}
  twin(()=>{
   grid(g,range(far?4:close?12:7,t=>{const d=mix(2.05,2.700,t),q=rail(d)[1],h=Math.min(q-.006,1.386);return [h,h-(h-q+.110)*(1-smooth((d-2.36)/.34))].map(y=>{const p=pane(d,y);return [p[0]+.004,p[1],p[2]];});}),paint,PAINT);
   // Face: grille and bumper come to a prow in the middle and fall back to the blades of the wings, which stand
   // clear of them. The lip of the bonnet hangs over the grille and opens with it (openers21).
   const V=x=>.036*(1-Math.min(1,Math.abs(x)/.80)),F=(x,y,l)=>front(x,y,l+V(x)),m=far?3:hero?16:close?10:6;
   grid(g,range(m,t=>{const x=mix(0,.790,t),q=bonnet(.090,x,.003),h=Math.min(1.006,q[1]-.010);return [q,[x,h,dz(-.012)-V(x)],[x,h-.018,dz(-.034)-V(x)],[x,.924,dz(-.038)-V(x)],[x,.914,dz(-.026)-V(x)],[x,.914,dz(-.002)]];}),paint,PAINT);
   blob(F,[[-.02,.742,.918],[.40,.742,.918],[.796,.742,.918]],coal,rough,.006,{n:hero?18:close?10:5,across:5,r0:0,r1:.002});
   // The bumper: a broad bright blade across the middle, its corners turning down under the wings and back to the wheels.
   beam(ctx,F,0,.800,m,[[.752,-.004],[.750,.036],[.738,.048],[.716,.048],[.704,.036],[.690,.030],[.600,.036],[.500,.030],[.430,.014],[.404,-.004],[.402,-.03]],...chrome);
   // The blades: flat-fronted, square to the grille, rolled over at the crest.
   {const D=[-.074,-.068,-.040,.110],cols=[[.806,.02],[.806,D[1]],[.814,D[0]],[.90,D[0]+.004],[1,D[1]+.008],[1,D[2]],[1,D[3]]];
    const at=([k,d],y)=>{const x=k<1?k:side(.110,Math.min(.870,y))[0]-(d<D[3]?.010:-.002);return [k<1&&k>.85?mix(.814,x,.5):x,y,dz(d)];};
    const rows=[.452,.470,.560,.660,.760,.850,.884];
    grid(g,[...cols.map(q=>[...rows.map(y=>{const p=at(q,y);return y<.46?[p[0]-(q[0]===1?.012:0),p[1],p[2]+(q[1]<0?.014:0)]:p;}),...[[.906,.10],[.918,.55]].map(([y,k])=>{const p=at(q,.87),d=p[2]-dz(0);return [p[0]-(q[0]===1?.008+.012*k:0),y,dz(mix(d,.120,k*.30))];}),(()=>{const p=at(q,.87),x=Math.min(p[0]-(q[0]===1?.022:0),.955);const b=bonnet(.125,x,.003);return b;})()])],paint,PAINT);
    grid(g,cols.slice(1,6).map(q=>{const p=at(q,.46);return [[p[0],.452,p[2]+.010],[p[0],.452,dz(.10)]];}),paint,PAINT);}
   if(!far)grid(g,[[.796,.0],[.802,.066],[.812,.080]].map(([x,l])=>[.752,.60,.47,.404].map(y=>front(x,y,l*(y>.7?.75:1)))),...chrome);
   beam(ctx,prow,.780,1.480,n,[[.492,-.012],[.490,.010],[.476,.018],[.440,.019],[.408,.014],[.396,.002],[.398,-.03]],...chrome,(u,[y,l])=>{const k=smooth((u-.80)/.55);const out=.064*(1-smooth((u-.86)/.26));return [mix(y,.400+(y-.440)*.62,k),(l+(l>0?out:0))*(1-.55*k*(out?0:1))*(.3+.7*smooth((1.49-u)/.05))];});
   // Tail: a black textured panel in a heavy bright frame that runs on along the flanks to the wheels.
   beam(ctx,stern,0,.900,far?3:hero?18:close?10:6,[[.742,-.010],[.744,.030],[.728,.046],[.706,.044],[.700,.026]],...chrome);
   beam(ctx,stern,0,.900,far?3:hero?18:close?10:6,[[.704,.028],[.640,.036],[.560,.048],[.492,.052]],coal,rough);
   beam(ctx,stern,0,.900,far?3:hero?18:close?10:6,[[.496,.050],[.488,.070],[.470,.070],[.458,.052],[.462,.0]],...chrome);
   beam(ctx,stern,.860,1.760,n,[[.742,-.012],[.744,.030],[.728,.046],[.640,.052],[.540,.060],[.476,.062],[.456,.044],[.462,-.02]],...chrome,(u,[y,l])=>{const k=smooth((u-.915)/.24),e=smooth((u-.95)/.75);const lo=mix(.456,.436,e),hi=mix(.744,mix(.590,.500,e),k);return [lo+(y-.456)/(.744-.456)*(hi-lo),l*mix(1,.42,k)*(.25+.75*smooth((1.77-u)/.05))];});
   // Slim upright lamps let into the ends of the black panel.
   blob(stern,[[.800,.520,.684],[.838,.520,.684]],red,LIGHT,.050,{n:4,across:4,r0:.008,r1:.008,rim:far?null:[.005,...chrome,.006]});
   if(far)return;
   // Bonnet: its shut line in the groove, two long flat scoops on it with a dark slit at the front of each.
   line(bonnet,[...range(hi?10:4,t=>{const d=mix(.075,LID-.03,t);return [d,FOOT(d)+.006];}),[LID,.740],[LID+.004,0]],.0060,shut,seal,.003);
   {const h=d=>.058*smooth((d-.700)/.10)*(1-smooth((d-1.36)/.12)),a=d=>mix(.150,.170,unit((d-.7)/.7)),b=d=>mix(.400,.385,unit((d-.7)/.7));
    grid(g,(close?[.700,.722,.750,.790,.86,.98,1.12,1.26,1.36,1.40,1.44,1.485]:[.700,.780,1.10,1.36,1.485]).map(d=>{const H=h(d),A=a(d),B=b(d);return [[A-.022,-.003],[A,H*.70],[A+.016,H],[mix(A,B,.5),H*1.04],[B-.016,H],[B,H*.70],[B+.022,-.003]].map(([x,l])=>bonnet(d,x,l+.001));}),paint,PAINT);
    if(hi)blob((x,d,l)=>bonnet(d,x,l),[[.168,.715,.742],[.386,.715,.742]],deep,grille,.024,{n:6,across:2,r0:.008,r1:.008});}
   // Boot lid, then the doors with their slim handles and a bright line along the foot of the glass.
   if(hi){line(bonnet,dense([[4.215,0],[4.215,.640],[4.260,.690],[4.90,.690]],.12),.0050,shut,seal,.003);line(bonnet,dense([[4.90,.690],[5.10,.690],[5.27,.690]],.06),.0050,shut,seal,.004);}
   const door=[[2.000,.985],[1.985,.900],[1.990,.470],[2.010,.452],[3.270,.452],[3.292,.475],[3.300,.900],[3.306,1.020]];
   if(hi)line(side,close?dense(door,.14):door,.0050,shut,seal,.003);
   blob(side,[[3.040,.868,.892],[3.070,.864,.898],[3.210,.864,.898],[3.235,.870,.890]],...chrome,.014,{n:10,across:3,r0:.010,r1:.008});
   // Scuttle, wipers, round mirror.
   if(hi){for(let j=0;j<(close?10:5);j++){const x=.030+j*(close?.066:.132);line(bonnet,[[1.735,x],[1.770,x+.004]],.0100,deep,seal,.003);}
    rod([[.930,.985,2.140],[.985,1.030,2.130]],.010,...chrome);g.loft([[-.050,.30],[-.034,.78],[.010,1],[.022,.96]].map(([v,k])=>({z:dz(2.125+v),x:1.000,w:.130*k,top:1.050+.046*k,bot:1.050-.046*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   // Bright bead round the windscreen's glass.
   if(hi)g.tube([...range(6,t=>{const p=screen(0,mix(.01,.97,t),.940);return [p[0]+.002,p[1]+.006,p[2]];}),...range(6,t=>{const p=screen(0,.985,mix(.920,0,t));return [p[0],p[1]+.006,p[2]];})],.008,.0065,{sides:hero?6:4,c:steel,m:CHROME});
   // The chassis shows under the flank: a black rail, four plated pipes diving into it behind the front wheel.
   box(.880,.360,2.545,.130,.120,1.980,ink,satin);
   if(hi)box(.925,.408,2.65,.060,.018,1.74,[.10,.105,.115],METAL);
   for(let j=0;j<(close?5:3);j++){const d=1.580+j*(close?.068:.120);rod([[.800,.392,d-.03],[.930,.386,d],[.962,.366,d+.035]],.030,...chrome,hero?12:close?8:5);}
   if(hi)rod([[.955,.352,1.860],[.955,.340,3.420]],.026,...chrome,close?10:6);
  });
  if(!far){box(0,.330,2.60,1.50,.040,3.00,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.80,r,d],[.80,r,d]],.034,...chrome);
   drum([0,G.rR,Z],'z',[[.110,-.10],[.120,.02],[.080,.070],[.0005,.080]],steel,METAL);}
  // Red line round each tyre.
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.022,.0010],[R-.024,.0065],[R-.047,.0065],[R-.049,.0010]],[.72,.016,.020],enamel);}
 },
 };
}

const tone=(c,k)=>c.map(v=>v*k+.001);

export function openers21(kit,{lid,tools,moving,each}){
 const {C,CHROME,METAL,steel,red,black,rubber,enamel,grille,range,grid,pair}=kit;
 const satin=C(.42,.1,.35),silver=C(.30,.88,.20),ink=[.012,.013,.015],chrome=[steel,CHROME];
 return {
 // The whole raised bonnet turns up at the scuttle, over a plated engine under a black shelf.
 eldorado(ctx,parts){
  const {g,dz,bonnet,paint,PAINT}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),hinge=[7,0,1.040,LID],body=tone(paint,.55),X=d=>FOOT(d)+.004;
  lid(ctx,parts,{carry:([x,y,d])=>d<.10&&Math.abs(x)<.800&&y>.9135&&(d<0||y>.94),outline:[...edgeOf(ctx,[[.050,0],[.050,.35],[.050,.700]]),...range(7,t=>{const d=mix(.075,LID-.02,t);return [X(d),d];}),[.740,LID],[0,LID+.004]],hinge,floor:.38,narrow:.74,from:.150,depth:.13,back:.018,lining:[tone(paint,.60),PAINT],
   ribs:[[.022,[[.05,.22],[.46,.24],[.54,.34],[.52,1.40],[.46,1.56],[.05,1.58]]],[.018,[[.08,.36],[.46,1.46]]],[.018,[[.48,.38],[.08,1.46]]]]});
  moving(ctx,hinge,()=>pair(g,()=>box(.500,.965,1.590,.028,.07,.16,paint,PAINT)));
  // Shelf over the grille, inner wings, the shock towers.
  grid(g,range(8,u=>[[.030,.915],[.110,.905],[.330,.880],[.345,.800]].map(([d,y])=>[mix(-.780,.780,u),y,dz(d+.02)])),[.016,.017,.020],satin);
  pair(g,()=>{
   grid(g,range(8,t=>{const d=mix(.12,1.66,t),y=Math.min(.905,bonnet(d,.80)[1]-.035);return [[.772,y],[.715,y-.012],[.660,y-.130],[.620,.390]].map(([x,v])=>[x,v,dz(d)]);}),body,PAINT,true);
   form(.600,[[.740,.10,.40,.740],[.820,.22,.40,.830],[1.180,.22,.40,.840],[1.270,.10,.40,.750]],body,PAINT,{e:2.6,seg:20});drum([.560,.838,1.010],'y',[[.040,0],[.040,.012],[.016,.016],[.012,.030],[.0005,.032]],steel,METAL,16);
   rod([[.545,.850,1.010],[.300,.880,1.620]],.0105,...chrome,8);
   // plated ducts lying on the shelf, one behind each lamp
   form(.430,[[.230,.30,.885,.902],[.250,.36,.880,.922],[.330,.36,.880,.922],[.350,.30,.885,.902]],...chrome,{e:4,seg:16});
  });
  // Cooler, tank and fan.
  box(0,.610,.440,.86,.420,.060,ink,grille);form(0,[[.402,.72,.800,.848],[.420,.78,.796,.860],[.470,.78,.796,.860],[.488,.72,.800,.848]],steel,CHROME,{e:4,seg:16});cap(.200,.864,.445,.030,...chrome);
  drum([0,.640,.530],'z',[[.225,-.03],[.225,.03],[.215,.05],[.206,.03]],ink,satin,30);each(7,0,2*Math.PI*6/7,a=>grid(g,[.036,.100,.190].map(r=>[[r*Math.cos(a-.12),.640+r*Math.sin(a-.12),dz(.550)],[r*Math.cos(a+.16),.640+r*Math.sin(a+.16),dz(.576)]]),steel,CHROME,true));drum([0,.640,.580],'z',[[.0005,-.036],[.036,-.034],[.040,.05]],...chrome,14);
  for(const [x,y,r] of [[0,.640,.070],[-.210,.750,.050],[.200,.720,.052],[0,.500,.078]])drum([x,y,.660],'z',[[.0005,-.024],[r*.8,-.022],[r,-.014],[r,.014]],...chrome,18);pipe([[-.210,.804,.655],[0,.712,.655],[.200,.774,.655],[.254,.710,.655],[.080,.490,.655],[-.080,.490,.655],[-.262,.740,.655],[-.210,.804,.655]],.008,ink,rubber,28);drum([-.210,.750,.735],'z',[[.060,-.05],[.066,-.04],[.066,.06],[.054,.07]],...chrome,16);
  bigBlock(kit,ctx,tools(ctx),each,.115,.095);
  // Hoses, battery, washer bottle, servo and cylinder, heater box.
  pipe([[.080,.795,.755],[.130,.835,.650],[.200,.815,.490]],.030,ink,rubber,12);pipe([[-.150,.690,.690],[-.280,.630,.580],[-.300,.550,.490]],.028,ink,rubber,12);
  box(.480,.715,.560,.20,.180,.25,ink,satin);for(const d of [.485,.635])cap(.480,.812,d,.013,d<.55?red:black,enamel);form(-.480,[[.450,.13,.62,.780],[.470,.16,.61,.800],[.640,.16,.61,.810],[.660,.13,.62,.792]],[.70,.71,.72],satin,{e:3,seg:14});cap(-.480,.814,.560,.026,red);
  drum([-.390,.830,1.590],'z',[[.092,-.05],[.098,0],[.092,.04]],...chrome,22);form(-.390,[[1.390,.07,.800,.860],[1.405,.09,.794,.872],[1.520,.09,.794,.872],[1.535,.07,.800,.860]],...chrome,{e:4,seg:12});
  box(0,.700,1.664,1.30,.400,.020,body,PAINT);form(.270,[[1.570,.20,.76,.880],[1.585,.24,.75,.896],[1.650,.24,.75,.896]],ink,satin,{e:4.5,seg:12});for(const o of [0,.05])pipe([[.220+o,.860,1.580],[.340+o,.890,1.420],[.360+o,.870,1.000],[.230+o,.815,.730]],.013,ink,rubber,9);
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES21,wheels:WHEELS21,features:features21,openers:openers21};
