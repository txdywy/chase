// A Stingray of 1968 as the castings of that year drew it, one of the 2022 Red Line Club releases, in the form of
// road26.js: four peaks over the wheels, a drawn-in waist, a small upright window between two sails.
// From the maker's photographs and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=4';
import {parts26} from './road26f.js?v=4';
import {bigBlock} from './road22.js?v=2';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
// Half the width of the lid, and of the dome along its middle.
const LID=d=>d<.50?mix(.300,.400,unit((d-.41)/.09)):mix(.410,.490,unit((d-.50)/1.0)),DOME=d=>mix(.150,.205,unit((d-.70)/.80));

export const SHAPES22B={
 vette:{
  front:.985,length:4.600,fairing:.14,crisp:.012,clearance:.028,valley:true,ownDoors:true,eye:.20,
  shoulder:[.120,.090],sill:.215,flare:[0,.5,.6],sidewall:[.006,.006],
  shoulderAt(d){const e=1-smooth(d/.40),b=1-smooth((4.600-d)/.34);return [.120-.066*e-.070*b,.090-.060*e-.056*b];},
  body:[[0,.556,.556,.760],[.05,.582,.584,.800],[.16,.616,.634,.836],[.34,.652,.714,.862],[.60,.692,.802,.876],[.88,.732,.862,.880],[1.10,.760,.866,.872],[1.35,.790,.838,.854],[1.60,.818,.804,.836],
   [1.90,.830,.786,.826],[2.30,.826,.788,.826],[2.70,.824,.812,.838],[3.05,.826,.858,.862],[3.40,.832,.898,.878],[3.70,.838,.902,.878],[4.05,.840,.880,.862],[4.35,.842,.854,.838],[4.52,.846,.846,.816],[4.600,.836,.836,.800]],
  nose:[[.200,.180],[.280,.100],[.340,.046],[.440,.022],[.520,.004],[.546,0]],
  tail:[[.330,.150],[.410,.070],[.490,.030],[.620,.022],[.740,.012],[.800,0],[.822,.002]],
  sweep:[.150,.060],
  roof:[[1.72,.908],[1.84,.996],[1.96,1.076],[2.08,1.136],[2.26,1.172],[2.50,1.184],[2.72,1.166],[2.88,1.108],[3.02,1.010],[3.14,.910]],pull:.070,
  cabin:{a:1.620,b:2.080,c:2.820,d:3.200,base:.690,roof:.530,door:2.560,quarter:2.720,taper:.46,crown:.034,round:.085,blend:.22,margin:[.930,.900],trim:.020,frit:.880},
  seat:2.36,trimming:['#17181b','#2a2b30'],
  bonnet(d,x,{yc,yh,t,f}){
   const lid=smooth((d-.405)/.03)*(1-smooth((d-1.560)/.04)),dome=smooth((d-.66)/.16)*(1-smooth((d-1.545)/.05));
   return mix(yc,yh,f*f)-.010*Math.sin(t*Math.PI)**2+.018*lid*(1-smooth((x-LID(d)+.008)/.022))+.036*dome*(1-smooth((x-DOME(d))/.045))
    -.012*smooth((d-3.55)/.20)*(1-smooth((d-4.46)/.10))*(1-smooth((x-.54)/.08))+.008*smooth((d-4.46)/.08);
  },
  sideWidth(d,y,{w,t,top,axles}){
   // a crease at the waist, hollow under it between the wheels, blistered over each of them
   let o=0;axles.forEach(([a,r],k)=>{const q=Math.hypot((d-a)/1.18,Math.max(0,y-r))-r;o=Math.max(o,(k?.030:.026)*smooth(((k?.24:.22)-q)/.22)*smooth((top-.010-y)/.16));});
   const c=y-.640,mid=smooth((d-1.20)/.40)*(1-smooth((d-3.05)/.30));
   return w-.012+(c>0?.010*Math.exp(-c/.09):.010*bump(c,.12))-.026*mid*bump(y-.470,.12)-.070*t**2.5+o;
  },
  hem:(d,open)=>Math.max(open,mix(.050,0,smooth(d/.34)),.345*smooth((d-3.88)/.30)),floor:d=>mix(.180,.350,smooth((d-3.78)/.4)),
 },
};

export const WHEELS22B={
 vette:{count:5,width:.0360,lip:.022,twist:0,caliper:'#33363a',dish:.016,polished:true,hub:true,taper:[1.02,1.02,1.24,1.62],cap:'#d9dcdf'},
};

export function features22b(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,red,rubber,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),deep=[.004,.005,.007],ink=[.010,.011,.013],frost=[.66,.67,.68],silver=C(.30,.80,.20),chrome=[steel,CHROME];
 const disc=(ctx,f,x,y,r,l,rings)=>{const {g,close,hero,hi}=ctx,n=close?(hero?28:16):hi?10:5;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+r*k*Math.cos(t*2*Math.PI),y+r*k*Math.sin(t*2*Math.PI),l+q))),c,m);};
 return {
 vette(ctx){
  const {g,G,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rear,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum,tip}=shop(ctx);
  const shut=tint(paint,.15);
  twin(()=>{
   // One wide mouth in a bright frame, narrower below; the plate stands in the middle, a clear lamp out at the end.
   blob(prow,[[-.02,.356,.528],[.560,.356,.528],[.640,.392,.526],[.700,.500,.522]],deep,grille,.003,{n:hero?26:close?16:8,across:5,r0:0,r1:.010,rim:far?null:[.017,...chrome,.026]});
   if(hi)for(let j=0;j<(close?6:3);j++){const y=.378+j*(close?.027:.056);line(prow,[[.110,y],[mix(.585,.660,(y-.378)/.135),y]],.0040,[.050,.052,.058],satin,.008);}
   if(!far){blob(prow,[[-.02,.390,.500],[.096,.390,.500]],[.050,.052,.056],silver,.012,{n:4,across:2,r0:0,r1:.010});disc(ctx,prow,.600,.462,.030,.012,[[.86,1.10,0,...chrome],[.0005,.88,.004,[.76,.78,.80],LENS]]);}
   if(!far)grid(g,range(5,t=>{const x=mix(0,.60,t);return [[.120,.222],[.140,.196],[.420,.190]].map(([d,y])=>[x,y,dz(d+.10*(x/.6)**2)]);}),ink,satin);
   if(far)return;
   // ---- lid, sunk wipers, lamp covers ----
   line(bonnet,[[.402,0],[.408,.285],[.420,.304],[.500,.398],...range(hi?8:4,t=>{const d=mix(.54,1.52,t);return [d,LID(d)+.006];}),[1.556,.470],[1.566,0]],.0052,shut,seal,.003);
   line(bonnet,[[1.600,0],[1.604,.330],[1.625,.470]],.0046,shut,seal,.003);
   if(close)line(bonnet,[[.110,.440],[.110,.650],[.270,.700],[.290,.480],[.110,.440]],.0026,shut,seal,.003);
   // ---- flanks: doors, four raked gills in bright frames, a bright sill, flush handles ----
   const door=[[1.700,.800],[1.690,.700],[1.700,.360],[1.722,.300],[2.580,.300],[2.606,.330],[2.620,.500],[2.630,.812]];
   if(hi)line(side,close?dense(door,.12):door,.0044,shut,seal,.003);
   for(let j=0;j<(hi?4:0);j++){const d=1.395+j*.066;blob((v,u,l)=>side(d+u-(v-.520)*.22,v,l),[[.455,-.017,.017],[.590,-.017,.017]],deep,grille,.004,{n:8,across:3,r0:.014,r1:.014,rim:[.0060,...chrome,.009]});}
   if(hi)grid(g,range(12,t=>{const d=mix(1.390,3.030,t);return [[.244,.002],[.240,.012],[.222,.014],[.212,.004]].map(([y,l])=>side(d,y,l));}),...chrome);
   blob(side,[[2.440,.756,.778],[2.540,.756,.778]],shut,seal,.004,{n:6,across:2,r0:.008,r1:.008});
   if(hi){blob(side,[[.300,.470,.500],[.390,.480,.510]],[.86,.30,.03],LENS,.006,{n:6,across:2,r0:.006,r1:.006,rim:[.004,...chrome,.006]});blob(side,[[4.300,.560,.590],[4.390,.560,.590]],red,LIGHT,.006,{n:6,across:2,r0:.006,r1:.006,rim:[.004,...chrome,.006]});}
   if(close)for(let j=0;j<4;j++)line(bonnet,[[3.300,.100+j*.10],[3.300,.170+j*.10]],.010,shut,grille,.004);
   // Slim bright line round the windscreen.
   if(hi){const w=.0085;g.tube([...range(6,t=>{const p=screen(0,mix(0,.97,t),.975);return [p[0]+.002,p[1]+.006,p[2]];}),...range(6,t=>{const p=screen(0,.985,mix(.955,0,t));return [p[0],p[1]+.006,p[2]];})],w,w*.8,{sides:hero?6:4,c:steel,m:CHROME});}
   // Door mirror: a small bright egg on a stalk.
   if(hi){const p=side(1.860,.800,.0);rod([[p[0]-.05,.806,1.880],[p[0]+.005,.862,1.870]],.008,...chrome,6);g.loft([[-.050,.4],[-.036,.85],[0,1],[.026,.96],[.034,.8]].map(([v,k])=>({z:dz(1.870)+v,x:p[0]+.012,w:.100*k,top:.872+.032*k,bot:.872-.032*k,e:2.2})),{seg:close?12:7,sub:1,c:paint,m:PAINT});}
   // ---- tail: two round lamps a side in deep bright cups, round tips under them, a lip above ----
   for(const x of [.420,.608])disc(ctx,stern,x,.668,.060,.003,far?[[.0005,1,.002,red,LIGHT]]:[[1.0,1.12,.001,...chrome],[.84,1.02,.024,...chrome],[.66,.86,.012,frost,silver],[.34,.70,.020,red,LIGHT],[.0005,.36,.026,red,LIGHT]]);
   line(stern,dense([[0,.776],[.730,.776]],.12),.0060,shut,seal,.003);
   if(hi)blob(stern,[[-.02,.486,.500],[.300,.486,.500]],ink,satin,.004,{n:6,across:2,r0:0,r1:.006});
   tip(.560,.455,4.590,.044);
   if(close){const p=stern(.560,.455,.020);drum([.560,.455,4.590],'z',[[.046,-.02],[.052,.012],[.046,.020]],...chrome);void p;}
   // Luggage straps are gone; a filler lid sits on the deck.
   if(hi)line(bonnet,range(close?20:10,t=>[4.120+.075*Math.cos(t*Math.PI),.075*Math.sin(t*Math.PI)]),.0036,shut,seal,.003);
   // The sails, from the roof's edge back to the deck, standing clear of the window between them.
   {const n=far?4:hero?26:close?15:8,z0=2.755,z1=4.060,m=close?6:hi?4:3;
    const at=t=>{const d=mix(z0,z1,t),y0=bonnet(d,.62)[1]-.012,h=Math.max(y0+.004,mix(1.166,.852,1-(1-t)**1.22)-.030*Math.sin(t*Math.PI));
     return {d,y0,h:mix(h,y0+.010,smooth((t-.90)/.10)),xo:mix(.706,.730,t),xt:mix(.572,.690,t),xi:mix(.500,.655,t)};};
    grid(g,range(n,t=>{const {d,y0,h,xo,xt,xi}=at(t);return [...range(m,u=>[mix(xo,xt+.014,u**1.10),mix(y0-.02,h-.013,u),dz(d)]),[xt,h-.003,dz(d)],[mix(xt,xi,.5),h,dz(d)],[xi+.012,h-.004,dz(d)],[xi,h-.018,dz(d)],[xi-.004,y0-.02,dz(d)]];}),paint,PAINT);}
  });
  if(!far){
   // plate in a hooded recess
   box(0,.578,4.578,.36,.150,.024,ink,satin);tag(ctx,.578,rear(0,.578,0)[2]+.014,1,'CHASE 68',[.012,.012,.013],[.90,.72,.05],.290,.120);
   box(0,.205,2.30,1.40,.020,2.60,ink,satin);drum([0,.360,3.474],'x',[[.0005,-.10],[.10,-.08],[.12,0],[.10,.08],[.0005,.10]],ink,satin,14);
  }
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.036,.0010],[R-.038,.0060],[R-.054,.0060],[R-.056,.0010]],[.66,.020,.016],enamel);}
 },
 };
}

const tone=(c,k)=>c.map(v=>v*k+.001);

export function openers22b(kit,{lid,tools,moving,each}){
 const {C,CHROME,METAL,steel,red,rubber,enamel,grille,range,grid,pair}=kit;
 const satin=C(.42,.1,.35),silver=C(.30,.88,.20),ink=[.012,.013,.015],gold=[.62,.42,.10],chrome=[steel,CHROME];
 return {
 // The lid tips forward on the nose; the plated big-block lies well back behind it.
 vette(ctx,parts){
  const {g,dz,paint,PAINT,bonnet}=ctx,t=tools(ctx),{box,rod,pipe,form,drum,cap}=t,hinge=[7,0,.640,.420],body=tone(paint,.80);
  const E=(d,x)=>[x,bonnet(d,x)[2]-ctx.G.z0];
  lid(ctx,parts,{outline:[E(.402,0),E(.404,.14),E(.408,.285),E(.420,.306),E(.460,.354),E(.500,.400),...range(8,u=>{const d=mix(.54,1.52,u);return E(d,LID(d)+.006);}),E(1.556,.470),E(1.564,.24),E(1.566,0)],hinge,floor:.300,narrow:.46,from:.44,lining:[[.030,.031,.034],satin],
   ribs:[[.018,[[.04,.48],[.30,.50],[.38,.62],[.44,1.46],[.04,1.48]]],[.014,[[.24,.60],[.24,1.40]]]]});
  // Inner wings, bulkhead, cooler with its shroud.
  pair(g,()=>{grid(g,range(8,u=>{const d=mix(.50,1.52,u),y=Math.min(.70,bonnet(d,.46)[1]-.060);return [[.478,y],[.440,y-.012],[.425,y-.110],[.410,.310]].map(([x,v])=>[x,v,dz(d)]);}),body,PAINT,true);
   form(.420,[[.760,.08,.31,.520],[.860,.14,.31,.610],[1.060,.14,.31,.620],[1.150,.08,.31,.560]],ink,satin,{e:2.6,seg:16});});
  box(0,.500,1.548,.92,.330,.018,body,PAINT);
  box(0,.440,.560,.64,.240,.056,ink,grille);form(0,[[.524,.52,.540,.592],[.542,.58,.536,.602],[.586,.58,.536,.602],[.604,.52,.540,.592]],steel,CHROME,{e:4,seg:16});cap(.230,.604,.564,.028,...chrome);
  drum([0,.440,.630],'z',[[.190,-.03],[.190,.03],[.180,.05],[.172,.03]],ink,satin,30);each(7,0,2*Math.PI*6/7,a=>grid(g,[.036,.090,.160].map(r=>[[r*Math.cos(a-.12),.440+r*Math.sin(a-.12),dz(.646)],[r*Math.cos(a+.16),.440+r*Math.sin(a+.16),dz(.670)]]),steel,METAL,true));drum([0,.440,.672],'z',[[.0005,-.03],[.034,-.028],[.038,.05]],...chrome,14);
  for(const [x,y,r] of [[0,.440,.066],[-.190,.530,.046],[.180,.510,.048],[0,.330,.072]])drum([x,y,.752],'z',[[.0005,-.024],[r*.8,-.022],[r,-.014],[r,.014]],...chrome,18);pipe([[-.190,.580,.748],[0,.508,.748],[.180,.560,.748],[.230,.500,.748],[.074,.322,.748],[-.074,.322,.748],[-.238,.520,.748],[-.190,.580,.748]],.008,ink,rubber,28);drum([-.190,.530,.810],'z',[[.056,-.04],[.060,-.03],[.060,.05],[.050,.06]],...chrome,16);
  bigBlock(kit,ctx,t,each,.230,-.128);
  // Hoses, a golden coil and relay box, servo with its cylinder, battery behind the seat of the real car.
  pipe([[.080,.580,.860],[.130,.610,.760],[.180,.570,.610]],.027,ink,rubber,12);pipe([[-.150,.470,.790],[-.230,.430,.700],[-.250,.370,.620]],.026,ink,rubber,12);
  drum([-.320,.585,1.470],'z',[[.074,-.05],[.080,0],[.074,.04]],gold,silver,22);form(-.320,[[1.310,.06,.560,.610],[1.324,.08,.554,.620],[1.420,.08,.554,.620],[1.434,.06,.560,.610]],...chrome,{e:4,seg:12});
  form(.310,[[1.360,.13,.540,.640],[1.375,.16,.530,.656],[1.500,.16,.530,.656],[1.515,.13,.540,.640]],gold,silver,{e:4.5,seg:12});for(const o of [0,.045])pipe([[.250+o,.600,1.500],[.340+o,.620,1.340],[.350+o,.600,1.060],[.200+o,.560,.850]],.012,ink,rubber,9);
  pair(g,()=>rod([[.395,.600,.900],[.300,.660,1.500]],.009,...chrome,8));
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
// (the garage's own car has been redrawn in road22s.js; under the name sting68 the convention car made from this first mesh still takes it)
const both=o=>({...o,sting68:o.vette});
export const pack={shapes:both(SHAPES22B),wheels:both(WHEELS22B),features:kit=>both(features22b(kit)),openers:(kit,api)=>both(openers22b(kit,api))};
