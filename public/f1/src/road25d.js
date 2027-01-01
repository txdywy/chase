// Two American coupes of the 2025 Red Line Club releases, in the form of road26.js: a long body pinched at
// the doors, whose roof runs back over its sunken rear window in two sails; and a short one with a
// splitter like a shelf, a bulge in its bonnet and a tall wing. From the maker's photographs and published
// dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=4';
import {curve,parts26} from './road26f.js?v=4';
import {square} from './muscle-lines.js?v=1';
import {settle,paneEdge,post} from './roadmodern.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
// The hollows in the long car's bonnet: a ramp down towards the front that ends at a step.
const HOLLOW=(d,x)=>smooth((d-.66)/.025)*(1-unit((d-.68)/.50))*smooth((x-.205)/.020)*(1-smooth((x-.530)/.020));
// The bulge in the short car's: it swells out of the lid and ends short of the screen.
const BULGE=(d,x)=>.056*smooth((d-.30)/.62)*(1-smooth((d-1.17)/.16))*(1-smooth((x-mix(.12,.215,unit((d-.2)/.9)))/.13));

export const SHAPES25D={
 charger:square({
  front:1.020,length:5.215,fairing:.12,crisp:.012,clearance:.030,ownDoors:true,
  shoulder:[.095,.075],sill:.245,flare:[0,.5,.6],sidewall:[.010,.010],
  shoulderAt(d){const e=1-smooth(d/.24),b=1-smooth((5.215-d)/.30);return [.095-.045*e-.030*b,.075-.040*e-.024*b];},
  body:[[0,.716,.706,.905],[.05,.742,.734,.930],[.15,.778,.768,.948],[.35,.822,.812,.960],[.65,.858,.848,.967],[1.02,.884,.870,.970],[1.47,.906,.888,.966],[2.0,.922,.902,.958],[2.6,.932,.908,.952],[3.1,.944,.922,.955],
   [3.50,.960,.956,.964],[3.99,.972,.984,.970],[4.50,.970,.976,.958],[4.90,.960,.958,.938],[5.12,.950,.944,.918],[5.215,.936,.930,.902]],
  nose:[[.265,.110],[.320,.060],[.400,.030],[.480,.022],[.520,.004],[.640,0],[.704,.006]],
  tail:[[.400,.110],[.460,.060],[.560,.034],[.700,.022],[.760,.026],[.900,.004],[.925,0]],
  sweep:[.070,.060],
  roof:[[1.74,.998],[1.88,1.120],[2.02,1.226],[2.16,1.288],[2.45,0],[3.30,1.312],[3.52,1.288],[3.76,1.196],[3.98,1.098],[4.12,1.036]],pull:.070,
  cabin:{a:1.600,b:2.180,c:3.400,d:4.180,base:.755,roof:.600,door:3.050,quarter:3.600,taper:.46,crown:.036,round:.075,blend:.24,margin:[.930,.800],trim:.022,chrome:true,pillarless:true,frit:.900,paint:'#efece4'},
  seat:2.62,trimming:['#d9d2c8','#c04460'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   const lid=smooth((d-.10)/.14)*(1-smooth((d-1.34)/.12));
   return yc+(yh-yc)*f*f+.008*lid*(1-smooth((x-.03)/.05))+.007*lid*(1-smooth((x-.60)/.06))-.030*HOLLOW(d,x);
  },
  sideWidth(d,y,{w,t,top,axles}){
   let o=0;axles.forEach(([a,r],k)=>{const q=Math.hypot((d-a)/1.10,Math.max(0,y-r))-r-.024;o=Math.max(o,.010*smooth((.16-q)/.16)*smooth((top+.01-y)/.12));o+=.005*bump(q-.008,.018)*smooth((y-.28)/.1);});
   const waist=smooth((d-1.35)/.45)*(1-smooth((d-2.75)/.75)),c=y-.700;
   return w-.010-waist*.016*bump(y-.56,.16)+(c>0?.010*Math.exp(-c/.10):.010*bump(c,.13))-.074*t**2.6+o;
  },
  hem:(d,open)=>Math.max(open,mix(.300,0,smooth(d/.35)),mix(0,.300,smooth((d-4.30)/.10))+.130*smooth((d-4.40)/.60)),floor:d=>mix(mix(.290,.245,smooth(d/.35)),.430,smooth((d-3.95)/.6)),
 },{nose:[.800,.800,.945],sweep:[.060,.040],face:[[0,.96,.500,.730,-.040]]}),
 cobrar:settle({
  front:.980,length:4.590,fairing:.12,crisp:.010,clearance:.028,ownDoors:true,
  shoulder:[.105,.080],sill:.150,flare:[0,.5,.6],sidewall:[.006,.006],
  shoulderAt(d){const e=1-smooth(d/.26),b=1-smooth((4.59-d)/.30),h=smooth((d-2.7)/.6);return [.120-.050*e-.050*b+.020*h,.092-.040*e-.040*b+.016*h];},
  body:[[0,.662,.640,.800],[.05,.696,.678,.836],[.15,.740,.722,.862],[.35,.792,.772,.878],[.65,.846,.816,.888],[.98,.890,.842,.890],[1.47,.930,.852,.884],[1.80,.940,.856,.880],[2.2,.944,.870,.880],[2.6,.952,.888,.884],[3.0,.968,.910,.891],
   [3.30,.984,.928,.898],[3.60,1.000,.944,.902],[3.90,1.004,.950,.894],[4.15,1.000,.944,.876],[4.35,.990,.930,.852],[4.50,.970,.910,.824],[4.590,.940,.884,.796]],
  nose:[[.120,.070],[.160,.030],[.210,.012],[.300,.004],[.500,0],[.545,.006],[.570,.034],[.650,.052]],
  tail:[[.300,.080],[.340,.030],[.420,.006],[.560,0],[.672,.004],[.690,.034],[.780,.064],[.870,.090],[.932,.088]],
  sweep:[.200,.150],bow:[.060,.050],
  roof:[[1.600,.992],[1.700,1.046],[1.800,1.096],[1.900,1.144],[2.000,1.192],[2.100,1.240],[2.200,1.276],[2.300,1.301],[2.420,1.318],[2.580,1.330],[2.760,1.334],[2.920,1.326],[3.080,1.307],[3.220,1.280],[3.360,1.240],[3.500,1.189],[3.640,1.133],[3.760,1.084],[3.860,1.044]],pull:.060,
  cabin:{a:1.500,b:2.160,c:3.020,d:3.920,base:.690,roof:.535,door:2.880,quarter:3.270,waist:true,crown:.036,round:.110,blend:.24,pull:[.240,.090,0,-.08],margin:[.940,.870],rearTaper:[1,.880],oval:.06,trim:.012,header:.044,frit:1.020,
   outline:[[1.690,.866,.876],[1.800,.868,.966],[1.900,.870,1.030],[2.040,.873,1.098],[2.200,.878,1.150],[2.380,.885,1.182],[2.600,.894,1.198],[2.840,.904,1.192],[3.000,.912,1.166],[3.120,.920,1.128],[3.210,.930,1.076],[3.260,.950,1.020],[3.268,.976,.998]]},
  seat:2.55,trimming:['#17181b','#2b2d32',true],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   const y=mix(yc,yh,smooth((t-.24)/.76)),on=smooth((d-.12)/.25)*(1-smooth((d-1.28)/.16));
   return y+BULGE(d,x)+.008*on*bump(x-mix(.36,.52,unit(d/1.3)),.05);
  },
  sideWidth(d,y,{w,t,top,axles}){
   let o=0;axles.forEach(([a,r],k)=>{const q=Math.hypot((d-a)/1.10,Math.max(0,y-r))-r-.028;o=Math.max(o,(k?.032:.026)*smooth((.20-q)/.17)*smooth((top+.015-y)/.10));o+=.006*bump(q-.010,.020)*smooth((y-.18)/.1);});
   const [f,b]=axles,mid=d>f[0]&&d<b[0]?1:0,skirt=mid*.030*smooth((.250-y)/.035);
   // the flank is drawn in along the door, below a soft fold that climbs to the scoop
   const in_=smooth((d-1.4)/.3)*(1-smooth((d-2.75)/.35))*bump(y-mix(.52,.58,unit((d-1.5)/1.4)),.13);
   return w-.004-.014*in_-.030*t**2.6+Math.max(o,skirt);
  },
  hem:(d,open)=>Math.max(open,mix(0,.300,smooth((d-3.85)/.10))),floor:d=>mix(.150,.320,smooth((d-3.70)/.40)),
 }),
};

export const WHEELS25D={
 // five thick spokes and a deep plated lip
 charger:{count:5,width:.0260,lip:.040,twist:0,caliper:'#33363a',dish:.044,polished:true,hub:true,taper:[1.35,.90,.82,1.10]},
 // five flat spokes in white
 cobrar:{count:5,width:.0250,lip:.024,twist:0,caliper:'#33363a',dish:.034,hub:true,taper:[1.10,.95,.90,1.00]},
};

const edgeOf=(ctx,pts)=>pts.map(([d,x])=>[x,ctx.bonnet(d,x)[2]-ctx.G.z0]);

// (blown: the long car with an engine through its bonnet, without the marks of the plain lid)
export function features25d(kit,{blown=false}={}){
 const {C,LIGHT,LENS,CHROME,METAL,black,dark,grey,steel,red,rubber,enamel,grille,seal,range,tint,grid,lin}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),vinyl=C(.2,.02,.85),bright=[.62,.65,.68],deep=[.004,.005,.007],ink=[.010,.011,.013],indicator=[.80,.27,.012],clear=[.72,.74,.76],chrome=[steel,CHROME];
 const disc=(ctx,f,x,y,r,l,rings)=>{const {g,close,hero,hi}=ctx,n=close?(hero?26:16):hi?10:5;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+r*k*Math.cos(t*2*Math.PI),y+r*k*Math.sin(t*2*Math.PI),l+q))),c,m);};
 // A bumper blade along the skin from u = a to b: rounded, h tall and l proud, thinning to its end.
 const blade=(ctx,f,a,b,y0,y1,h,l,n)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t),k=.45+.55*smooth((1-t)/.16),y=mix(y0,y1,smooth((t-.7)/.3));return [[-.5,-.004],[-.48,.6],[-.30,.95],[0,1],[.30,.95],[.48,.6],[.5,-.004]].map(([v,q])=>f(u,y+v*h*k,q>0?q*l*(.5+.5*k):q));}),...chrome);
 return {
 charger(ctx){
  const us=ctx.S.charger6268;
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,screen,dz,band,line,twin,blob,nose,prow,stern}=ctx,{rod,tip,box}=shop(ctx);
  const shut=tint(paint,.15),soft=tint(paint,.45),deck=(x,d,l)=>bonnet(d,x,l),white=lin(S.cabin.paint);
  twin(()=>{
   // One slot from corner to corner in a bright frame, a post in the middle; the lamps hide behind the
   // same blades at each end.
   if(us){
    // Black paint follows the raised horizontal bars behind the hidden lights.
    const n=hero?22:close?13:7,count=hi?5:3;
    grid(g,range(n,t=>{
     const x=.036+.825*t,k=1-.22*smooth((t-.915)/.085);
     const profile=[[.519,.006],[.526,.021],[.535,.024]];
     for(let j=0;j<count;j++){
      const y=.54+.14*j/count;
      profile.push([y,.009],[y+.074/count,.010],[y+.104/count,.023],[y+.132/count,.023]);
     }
     profile.push([.684,.024],[.694,.021],[.7,.004]);
     return profile.map(([y,l])=>front(x,.61+(y-.61)*k,l));
    }),[.019,.021,.026],satin,true);
    grid(g,[0,.021,.032,.041].map((x,i)=>[[.518,.007],[.532,.031],[.61,.038],[.689,.032],[.701,.008]].map(([y,l])=>front(x,y,l*[1,.97,.86,.48][i]))),...chrome,true);
   }else{
   blob(front,[[.046,.536,.672],[.46,.536,.672],[.800,.540,.672],[.858,.552,.664]],deep,grille,.003,{n:18,across:4,r0:.008,r1:.018,rim:[.013,...chrome,.010]});
   if(!far)band(front,0,.036,.534,.676,...chrome,.012,2);
   if(hi){for(let j=0;j<(close?4:2);j++){const y=close?.560+j*.030:.575+j*.055;line(front,dense([[.056,y],[.842,y]],.2),.0036,[.020,.021,.024],satin,.008);}
    line(front,[[.430,.540],[.430,.668]],.0060,[.10,.102,.108],satin,.011);}
   }
   // Thin bumper under the painted band, turned round the corner; lamps and a valance below.
   blade(ctx,prow,0,1.10,.432,.446,.084,.044,hero?28:close?16:hi?8:4);
   if(!far)for(const x of [.255])g.loft([[-.070,.7],[-.064,.95],[-.030,1],[.02,1]].map(([v,k])=>({x,z:front(x,.42,0)[2]+v,w:.046*k,bot:.425-.075*k,top:.425+.060*k,e:3})),{seg:close?14:7,sub:1,c:steel,m:CHROME});
   blob(prow,[[.500,.322,.374],[.680,.322,.374]],clear,LENS,.006,{n:8,across:3,r0:.012,r1:.012,rim:[.005,ink,seal,.006]});
   if(far)return;
   line(prow,dense([[0,.500],[.90,.500],[1.10,.504]]),.0036,shut,seal,.003);
   // The bonnet with its step-edged hollows; a row of slots in the cowl.
   const L=[[.058,0],[.058,.560],[.070,.660],[.110,.695],...range(hi?8:4,t=>{const d=mix(.16,1.395,t);return [d,mix(.698,.735,t)];}),[1.420,.715],[1.424,0]];
   line(bonnet,L,.0046,shut,seal,.003);
   if(!blown&&!us)blob(deck,[[.214,.664,.686],[.520,.664,.686]],deep,grille,.004,{n:8,across:2,r0:.006,r1:.006});
   if(hi)for(let j=0;j<(close?16:8);j++){const x=.020+j*(close?.034:.070);line(bonnet,[[1.476,x],[1.548,x+.004]],.0090,deep,seal,.004);}
   if(hi)for(const [a,b] of [[.04,.34],[.38,.68]])rod([[a,bonnet(1.592,a)[1]+.014,1.592],[b,bonnet(1.592,b)[1]+.018,1.606]],.0065,...chrome);
   // Doors, button handle.
   const door=[[1.760,.905],[1.722,.820],[1.722,.340],[1.750,.312],[3.040,.312],[3.088,.360],[3.096,.780],[3.110,.920]];
   if(hi)line(side,close?dense(door,.12):door,.0046,shut,seal,.004);
   if(!us){
   blob(side,[[2.840,.806,.826],[2.930,.804,.830],[3.040,.808,.828]],...chrome,.016,{n:10,across:3,r0:.008,r1:.008});
   if(hi)blob(side,[[2.945,.752,.776],[2.970,.752,.776]],...chrome,.008,{n:5,across:2,r0:.012,r1:.012});
   // Bright strip along the sill, side lamps, mirror.
   line(side,dense([[1.420,.268],[3.560,.268]],.18),.0080,...chrome,.004);
   blob(side,[[.360,.560,.600],[.500,.560,.600]],indicator,LENS,.006,{n:8,across:2,r0:.010,r1:.010,rim:[.005,...chrome,.006]});
   blob(side,[[4.700,.640,.680],[4.840,.640,.680]],red,LIGHT,.006,{n:8,across:2,r0:.010,r1:.010,rim:[.005,...chrome,.006]});
   {const m=[.985,1.000,1.900];rod([[.845,.925,1.930],[.900,.965,1.920],[m[0]-.03,m[1]-.020,m[2]+.01]],.011,...chrome);
    g.loft([[-.050,.35],[-.036,.80],[-.005,1],[.020,1],[.024,.92]].map(([v,k])=>({z:dz(m[2]+v),x:m[0],w:.150*k,top:m[1]+.046*k,bot:m[1]-.046*k,e:2.6})),{seg:close?18:8,sub:close?2:1,c:steel,m:CHROME});}
   }
   // Tail: a dished panel with a long bright loop to each side, deeper towards the corner, a red bar in it.
   if(us){
    const rows=range(hero?22:close?14:8,t=>{
     const x=.121+.747*t,k=1-.29*(1-smooth(t/.07)+smooth((t-.93)/.07));
     const y=.816-.009*smooth((t-.22)/.17);
     return [[-.069,.002],[-.057,.018],[-.045,.022],[.045,.022],[.057,.018],[.069,.002]].map(([v,l])=>stern(x,y+k*v,l));
    });
    grid(g,rows.map(row=>row.slice(2,4)),[.93,.153,.013],enamel);
    for(const i of [0,3])grid(g,rows.map(row=>row.slice(i,i+3)),[.75,.054,.011],LIGHT);
   }else{
   blob(stern,[[.120,.742,.892],[.60,.742,.894],[.880,.742,.890]],soft,PAINT,.002,{n:14,across:4,r0:.02,r1:.03,rim:[.006,shut,PAINT,.004]});
   blob(stern,[[.150,.806,.866],[.320,.806,.866],[.440,.784,.868],[.840,.780,.868],[.868,.790,.860]],ink,gloss,.005,{n:22,across:4,r0:.022,r1:.018,rim:[.011,...chrome,.012]});
   blob(stern,[[.176,.824,.850],[.340,.822,.850],[.460,.802,.852],[.846,.798,.852]],red,LIGHT,.014,{n:18,across:3,r0:.012,r1:.012});
   }
   // The heavier rear bumper dips in the middle for the plate, an over-rider to each side of it.
   blade(ctx,stern,.300,1.16,.640,.650,.122,.052,hero?26:close?14:hi?8:4);
   g.loft([[-.02,.95],[.050,1],[.076,.92],[.086,.60]].map(([v,k])=>({x:.300,z:rear(.300,.62,0)[2]+v,w:.056*k,bot:.610-.110*k,top:.610+.098*k,e:3})),{seg:close?14:7,sub:1,c:steel,m:CHROME});
   blade(ctx,rear,0,.300,.550,.530,.058,.040,close?6:3);
   line(bonnet,dense([[4.330,0],[4.330,.700],[4.360,.735],[5.13,.720]],.1),.0044,shut,seal,.003);
   line(stern,dense([[0,.905],[.90,.905]],.2),.0040,shut,seal,.003);
  });
  // The sails: from the roof's edge back to the deck, standing over the glass between them.
  {const n=far?4:hero?24:close?14:8,z0=3.600,z1=4.560,m=close?6:hi?4:3;twin(()=>{
   const at=t=>{const d=mix(z0,z1,t),e=Math.max(.004,1-t),y0=bonnet(d,.74)[1]-.012,h=Math.max(y0+.004,mix(1.248,.985,1-(1-t)**1.25)),xo=mix(.768,.830,t),xt=mix(.655,.770,t),xi=mix(.590,.735,t);
    return {d,y0,h:mix(h,y0+.010,smooth((t-.90)/.10)),xo,xt,xi};};
   grid(g,range(n,t=>{const {d,y0,h,xo,xt,xi}=at(t);return [...range(m,u=>[mix(xo,xt+.016,u**1.15),mix(y0-.02,h-.014,u),dz(d)]),[xt,h-.003,dz(d)],[mix(xt,xi,.5),h,dz(d)],[xi+.012,h-.004,dz(d)],[xi,h-.018,dz(d)],[xi-.006,y0-.02,dz(d)]];}),white,vinyl);
  });}
  // The front quarter-light has a bright post of its own.
  if(hi)twin(()=>{const at=(d,y)=>{const p=ctx.pane(d,y);return [p[0]+.004,p[1],p[2]];};g.tube([[2.225,.930],[2.170,1.080],[2.120,1.225]].map(([d,y])=>at(d,y)),.0085,.0085,{sides:close?6:4,c:steel,m:CHROME,up:[0,1,0]});});
  // Fuel cap on the left haunch, and the plate.
  if(hi){const p=bonnet(4.480,-.800),q=close?20:9;g.lathe([p[0],p[1]+.002,p[2]],[[.062,-.012],[.062,.006],[.050,.014],[.046,.010],[.0005,.012]],{axis:'y',segs:q,c:steel,m:CHROME});}
  if(!far&&!us){tag(ctx,.652,rear(0,.652,.012)[2],1,blown?'BIG 69':'PINK 69',[.012,.012,.013],[.90,.70,.05],.330,.140);
   box(0,.300,4.98,1.30,.036,.040,steel,METAL);}
  if(!us)for(const x of [-.560,.560])tip(x,.318,5.130,.040);
 },
 cobrar(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,dz,band,line,twin,blob,nose,prow,stern}=ctx,{rod,tip}=shop(ctx);
  const shut=tint(paint,.15),soft=tint(paint,.45),deck=(x,d,l)=>bonnet(d,x,l);
  twin(()=>{
   // Under the lid a grille that is wider above, in a hollow of the bumper.
   blob(nose,[[-.02,.566,.656],[.180,.568,.656],[.250,.590,.656],[.318,.646,.657]],deep,grille,.004,{n:16,across:4,r0:0,r1:.006,rim:[.007,soft,PAINT,.006]});
   if(hi)line(nose,[[0,.546],[.200,.548],[.300,.606],[.340,.662]],.0050,shut,PAINT,.003);
   // The lamps: long, straight edged, cut off aslant at the outer end; a dark case, two bowls, amber behind the corner.
   blob(nose,[[.366,.606,.646],[.388,.572,.664],[.640,.574,.688],[.846,.590,.700]],ink,gloss,.004,{n:20,across:5,r0:.006,r1:.010,rim:[.006,shut,PAINT,.006]});
   blob(nose,[[.394,.584,.654],[.440,.582,.658],[.652,.584,.678]],[.16,.165,.175],LENS,.009,{n:14,across:4,r0:.006,r1:.004});
   if(!far)for(const [q,h,r] of [[.460,.622,.026],[.590,.632,.032]])disc(ctx,nose,q,h,r,.013,[[.72,1,0,...chrome],[.0005,.72,.005,clear,LENS]]);
   blob(nose,[[.664,.588,.680],[.846,.600,.692]],indicator,LENS,.009,{n:8,across:4,r0:.004,r1:.004});
   blob(side,[[.015,.598,.696],[.180,.606,.698],[.300,.622,.690],[.352,.656,.676]],ink,gloss,.005,{n:12,across:4,r0:.004,r1:.010,rim:[.006,shut,PAINT,.007]});
   blob(side,[[.030,.612,.684],[.180,.620,.686],[.280,.634,.680]],indicator,LENS,.009,{n:10,across:3,r0:.004,r1:.008});
   // The mouth below, two posts in it in body colour, a pod with two rounds at each side.
   blob(front,[[-.02,.250,.372],[.300,.250,.372],[.360,.256,.352],[.416,.250,.300]],deep,grille,.003,{n:18,across:4,r0:0,r1:.014,rim:[.009,soft,PAINT,.007]});
   if(!far){band(front,.146,.172,.250,.372,paint,PAINT,.012,2);if(hi)for(let j=0;j<(close?5:3);j++){const y=.268+j*(close?.0210:.040);line(front,dense([[0,y],[.340,y]],.2),.0030,[.10,.102,.108],satin,.008);}}
   blob(prow,[[.470,.262,.330],[.560,.258,.376],[.700,.260,.382],[.752,.290,.366]],deep,grille,.004,{n:16,across:4,r0:.030,r1:.030,rim:[.008,soft,PAINT,.007]});
   if(!far)disc(ctx,prow,.662,.318,.050,.010,[[.84,1.04,.006,[.045,.047,.052],satin],[.0005,.86,0,deep,grille]]);
   // The splitter: a fin that rises off the corner ahead of the wheel, and a shelf across the front.
   grid(g,range(hero?28:close?16:hi?9:4,t=>{const u=1.10*t,k=smooth((1.13-u)/.10),up=.055*smooth((u-.62)/.30);return [[.232+up,.002],[.204+up*.7,.012*k],[.178+up*.3,.034*k],[.166,.056*k],[.142,.060*k],[.128,.050*k],[.130,-.03]].map(([v,l])=>prow(u,v,l));}),paint,PAINT);
   if(far)return;
   line(prow,dense([[0,.552],[.36,.556]],.1),.0036,shut,seal,.003);
   // The lid, its louvres on the back of the bulge, and the cowl.
   line(bonnet,[[.046,.310],[.058,.42],[.100,.56],[.160,.650]],.0042,shut,seal,.003);
   line(bonnet,[...range(hi?10:4,t=>{const d=mix(.160,1.420,t);return [d,mix(.650,.735,smooth((d-.1)/.9))];}),[1.440,.715],[1.446,0]],.0042,shut,seal,.003);
   for(let j=0;j<4;j++){const d=.930+j*.078;blob(deck,[[-.02,d,d+.026],[.130,d,d+.026],[.158,d+.004,d+.024]],deep,grille,.004,{n:8,across:2,r0:0,r1:.012,rim:[.0045,paint,PAINT,.007]});}
   if(hi)for(let j=0;j<(close?16:7);j++){const x=.020+j*(close?.038:.090);line(bonnet,[[1.476,x],[1.520,x+.004]],.0085,black,seal,.004);}
   if(hi)for(const [a,b] of [[.02,.30],[.34,.64]])rod([[a,bonnet(1.514,a)[1]+.016,1.514],[b,bonnet(1.514,b)[1]+.018,1.524]],.0065,black,rubber);
   // Doors, handles, mirrors.
   const door=curve([[1.640,.850],[1.560,.790],[1.540,.620],[1.544,.400],[1.566,.310],[1.630,.280],[2.200,.278],[2.840,.280],[2.930,.310],[2.962,.450],[2.976,.650],[2.970,.780],[2.900,.896]],close?40:14);
   if(hi)line(side,door,.0046,shut,seal,.004);
   blob(side,[[2.620,.722,.768],[2.660,.712,.782],[2.800,.714,.782],[2.840,.728,.768]],shut,PAINT,.002,{n:12,across:3,r0:.02,r1:.02});
   blob(side,[[2.636,.736,.768],[2.700,.732,.772],[2.830,.736,.766]],paint,PAINT,.017,{n:10,across:3,r0:.014,r1:.014});
   {const m=[.905,.965,1.830];rod([[.735,.905,1.870],[m[0]-.06,m[1]-.020,m[2]+.02]],.024,ink,satin);
    g.loft([[-.094,.26,.34],[-.060,.78,.80],[-.005,1,1],[.036,1,1],[.043,.92,.90]].map(([v,a,b])=>({z:dz(m[2]+v),x:m[0],w:.196*a,top:m[1]+.058*b,bot:m[1]-.054*b,e:2.6})),{seg:close?20:8,sub:close?2:1,c:ink,m:gloss});
    if(hi)grid(g,[-1,1].map(q=>[-1,1].map(k=>[m[0]+q*.078,m[1]+k*.040,dz(m[2]+.0445)])),bright,CHROME);}
   {const k={S,pane:ctx.pane,line,twin:f=>f(),hi,dense,rail:null};if(hi){post(k,[2.875,2.890],.034,[ink,gloss]);paneEdge(k,.0095,[ink,satin]);}}
   // The scoop ahead of the rear wheel: a tall wedge, wide at the top.
   blob((y,d,l)=>side(d,y,l),[[.400,3.120,3.140],[.520,3.062,3.128],[.680,3.030,3.140],[.780,3.040,3.176]],shut,PAINT,.003,{n:16,across:4,r0:.010,r1:.020,rim:[.009,paint,PAINT,.007]});
   blob((y,d,l)=>side(d,y,l),[[.500,3.086,3.122],[.640,3.054,3.120],[.754,3.062,3.144]],deep,grille,.006,{n:10,across:3,r0:.010,r1:.016});
   // Step along the sill.
   if(hi)for(const y of [.236,.206])line(side,dense([[1.480,y],[3.080,y]],.16),.0040,shut,seal,.004);
   // Seams of the bumpers.
   line(stern,dense([[0,.682],[.80,.682],[1.06,.700]]),.0044,shut,seal,.003);
   // Tail lamps in three upright bars.
   blob(stern,[[.486,.706,.880],[.640,.704,.886],[.860,.708,.880],[1.010,.726,.850]],ink,gloss,.005,{n:26,across:6,r0:.010,r1:.016,rim:[.006,shut,PAINT,.006]});
   for(const [a,b,h] of [[.500,.584,.868],[.600,.690,.870],[.706,.800,.868],[.812,.980,.856]])blob(stern,[[a,.718,h],[b,.720,h-.004]],red,LIGHT,.012,{n:6,across:4,r0:.006,r1:.006});
   blob(stern,[[.606,.726,.770],[.684,.726,.770]],[.80,.80,.80],LENS,.016,{n:6,across:2,r0:.008,r1:.008});
   // The plate's recess, high lamp, slot in the bumper.
   blob(rear,[[-.02,.700,.866],[.270,.700,.866],[.304,.710,.858]],soft,PAINT,.002,{n:12,across:4,r0:0,r1:.014,rim:[.009,paint,PAINT,.006]});
   blob(rear,[[-.02,.878,.910],[.296,.878,.910]],ink,gloss,.004,{n:6,across:2,r0:0,r1:.006});blob(rear,[[-.02,.886,.902],[.240,.886,.902]],red,LIGHT,.010,{n:6,across:2,r0:0,r1:.006});
   blob(rear,[[-.02,.424,.444],[.400,.424,.444]],deep,grille,.004,{n:8,across:2,r0:0,r1:.02,rim:[.006,shut,PAINT,.005]});
   if(hi)line(bonnet,dense([[3.930,.700],[4.44,.670]],.08),.0040,shut,seal,.003);
  });
  // The wing: a thin flat blade as high as the roof on two feet that lean back, small plates at its ends.
  const foil=[[4.020,1.300],[4.030,1.318],[4.120,1.332],[4.240,1.334],[4.360,1.338],[4.450,1.350],[4.454,1.340],[4.320,1.312],[4.140,1.294]];
  grid(g,range(far?2:hero?16:close?9:5,t=>{const x=mix(-.780,.780,t);return [...foil,foil[0]].map(([d,y])=>[x,y,dz(d)]);}),paint,PAINT);
  twin(()=>{
   const o=[[4.000,1.292],[4.010,1.356],[4.060,1.372],[4.420,1.378],[4.470,1.366],[4.474,1.290],[4.430,1.270],[4.050,1.272]],c=[4.240,1.324];
   grid(g,[[.776,.02],[.780,1],[.796,1],[.798,.02]].map(([x,k])=>[...o,o[0]].map(([d,y])=>[x,mix(c[1],y,k),dz(mix(c[0],d,k))])),paint,PAINT,true);
   if(!far)grid(g,range(hi?12:6,t=>{const a=t*2*Math.PI,q=Math.cos(a),n=Math.sin(a);return [[.955,4.040,.115],[1.030,4.070,.095],[1.180,4.135,.080],[1.310,4.200,.082]].map(([y,d,r])=>[.500+.020*Math.sign(n)*Math.abs(n)**.6,y,dz(d+r*q)]);}),paint,PAINT,true);
  });
  // Fuel flap on the right.
  if(hi)blob(side,[[4.010,.712,.872],[4.092,.712,.872],[4.174,.712,.872]],null,PAINT,.003,{n:14,across:2,r0:.080,r1:.080,rim:[.0075,shut,PAINT,.004]});
  if(!far){
   tag(ctx,.780,rear(0,.780,.010)[2],1,'ONE 300',[.80,.80,.76],[.03,.34,.40],.300,.130);
   grid(g,range(close?10:4,t=>{const x=mix(-.62,.62,t);return [[3.95,.170],[4.20,.230],[4.400,.290],[4.460,.325]].map(([d,y])=>[x,y+.02*(x/.62)**2,dz(d)]);}),[.030,.031,.034],satin,true);
   // Pipes that come out ahead of the rear wheels, two to a side.
   twin(()=>{for(const d of [3.020,3.110])g.lathe([.870,.132,dz(d)],[[.036,-.24],[.037,.050],[.040,.056],[.034,.060],[.029,.052],[.028,-.05]],{axis:'x',segs:hero?18:close?12:7,c:steel,m:CHROME});});
  }
 },
 };
}

export function openers25d(kit,{lid,tools,moving,each}){
 const {C,CHROME,METAL,black,dark,grey,steel,red,rubber,enamel,grille,range,grid,pair}=kit;
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),cast=C(.36,.75,.1),alloy=[.40,.41,.43],ink=[.012,.013,.015],liner=[.040,.042,.047],silver=C(.30,.88,.20),scarlet=[.42,.012,.014],chrome=[steel,CHROME];
 return {
 // The big V8 fills a painted bay: ribbed bright covers, a wide flat filter case in fins between them.
 charger(ctx,parts){
  const {g,dz,paint,PAINT}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),hinge=[7,0,.900,1.424];
  lid(ctx,parts,{outline:[...edgeOf(ctx,[[.058,0],[.058,.30],[.058,.560],[.070,.660]]),...range(6,t=>{const d=mix(.115,1.395,t);return [mix(.695,.735,t),d];}),[.715,1.420],[0,1.424]],hinge,floor:.36,narrow:.66,from:.150,
   ribs:[[.022,[[.05,.14],[.52,.16],[.62,.32],[.64,1.10],[.58,1.32],[.05,1.34]]],[.018,[[.12,.40],[.54,1.24]]]]});
  moving(ctx,hinge,()=>pair(g,()=>{box(.600,.835,1.300,.030,.06,.18,paint,PAINT);}));
  pair(g,()=>{
   // inner wings and towers in the car's colour
   grid(g,range(8,t=>{const d=mix(.16,1.37,t),y=Math.min(.72,ctx.bonnet(d,.66)[1]-.06);return [[.655,y],[.600,y-.015],[.560,y-.120],[.540,.380]].map(([x,v])=>[x,v,dz(d)]);}),paint,PAINT,true);
   form(.520,[[.80,.10,.38,.640],[.88,.18,.38,.712],[1.10,.18,.38,.716],[1.18,.10,.38,.650]],paint,PAINT,{e:2.6,seg:18});drum([.500,.716,.990],'y',[[.046,0],[.046,.010],[.016,.014],[.012,.034],[.0005,.036]],steel,METAL,16);
   box(.625,.800,1.330,.040,.10,.09,ink,satin);
  });
  // Cooler with a bright header, fan in front of the pulleys, painted slam panel.
  box(0,.520,.330,.80,.300,.070,ink,grille);form(0,[[.290,.62,.660,.716],[.310,.68,.655,.724],[.365,.68,.655,.724],[.385,.62,.660,.716]],ink,gloss,{e:4,seg:16});cap(.120,.726,.338,.034,...chrome);box(0,.712,.215,1.28,.026,.070,paint,PAINT);
  drum([0,.530,.440],'z',[[.0005,-.012],[.040,-.010],[.044,.05]],alloy,METAL,14);each(7,0,2*Math.PI*6/7,a=>grid(g,[.040,.100,.155].map(r=>[[r*Math.cos(a-.12),.530+r*Math.sin(a-.12),dz(.425)],[r*Math.cos(a+.16),.530+r*Math.sin(a+.16),dz(.452)]]),steel,METAL,true));
  for(const [x,y,r] of [[0,.530,.070],[-.180,.640,.052],[.170,.600,.046],[0,.390,.075]])drum([x,y,.500],'z',[[.0005,-.024],[r*.8,-.022],[r,-.014],[r,.014]],ink,enamel,20);
  // Block, manifold, covers.
  box(0,.460,.900,.40,.30,.72,dark,cast);form(0,[[.600,.24,.560,.668],[.620,.28,.550,.690],[1.220,.28,.550,.700],[1.240,.24,.560,.680]],alloy,silver,{e:4,seg:16});
  pair(g,()=>{form(.255,[[.560,.14,.560,.672],[.582,.18,.550,.698],[1.236,.18,.550,.708],[1.258,.14,.560,.684]],...chrome,{e:3.4,seg:18});each(5,-.052,.052,x=>box(.255+x,.7055,.910,.008,.010,.56,alloy,METAL));
   each(4,.66,1.14,d=>{pipe([[.330,.560,d],[.410,.540,d+.01],[.440,.450,d+.04]],.030,[.40,.39,.38],cast,9);pipe([[.345,.620,d+.05],[.375,.690,d+.05],[.300,.740,d+.03],[.140,.720,1.20]],.0065,scarlet,rubber,5);});});
  drum([.050,.700,1.235],'y',[[.050,-.08],[.050,.030],[.040,.046],[.0005,.048]],scarlet,enamel,18);
  // The filter case: a flat box in cross fins, one bright nut.
  form(0,[[.700,.30,.700,.752],[.725,.36,.695,.762],[1.090,.36,.695,.768],[1.115,.30,.700,.758]],alloy,silver,{e:5,seg:18});each(11,.738,1.080,d=>form(0,[[d-.007,.345,.755,.782],[d+.007,.345,.755,.782]],steel,CHROME,{e:6,seg:12,sub:1}));drum([0,.782,.910],'y',[[.020,0],[.020,.012],[.010,.020],[.0005,.022]],...chrome,12);
  // Hoses, coil, battery, brake cylinder.
  pipe([[.100,.690,.60],[.180,.720,.50],[.240,.680,.40]],.032,ink,rubber,12);pipe([[-.180,.600,.49],[-.300,.560,.45],[-.340,.480,.38]],.030,ink,rubber,12);
  box(-.460,.600,.400,.19,.17,.26,ink,satin);for(const d of [.330,.470])cap(-.460,.692,d,.013,d<.4?red:grey,enamel);form(.460,[[.300,.14,.52,.660],[.320,.17,.51,.680],[.500,.17,.51,.690],[.520,.14,.52,.670]],[.60,.60,.58],enamel,{e:4,seg:14});cap(.460,.692,.410,.024,black);
  drum([-.400,.700,1.340],'z',[[.092,-.05],[.098,0],[.092,.03]],ink,enamel,22);form(-.400,[[1.150,.07,.665,.730],[1.165,.09,.660,.740],[1.280,.09,.660,.740],[1.295,.07,.665,.730]],alloy,cast,{e:4,seg:12});
 },
 // A silver plenum like a fist over the V8, black trunking to one side, silver strut tops.
 cobrar(ctx,parts){
  const {g,dz,paint,PAINT}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),hinge=[7,0,.905,1.446];
  lid(ctx,parts,{outline:[...edgeOf(ctx,[[.040,0],[.040,.20],[.046,.310],[.058,.42],[.100,.56]]),...range(6,t=>{const d=mix(.160,1.420,t);return [mix(.650,.735,smooth((d-.1)/.9)),d];}),[.715,1.440],[0,1.446]],hinge,floor:.34,narrow:.62,from:.170,
   ribs:[[.020,[[.05,.14],[.48,.18],[.60,.36],[.64,1.10],[.58,1.34],[.05,1.36]]],[.016,[[.20,.50],[.54,1.26]]]]});
  moving(ctx,hinge,()=>pair(g,()=>rod([[.606,.870,1.380],[.612,.790,1.290],[.612,.720,1.250]],.022,paint,PAINT,8)));
  pair(g,()=>{form(.510,[[.78,.11,.36,.640],[.86,.21,.36,.716],[1.09,.21,.36,.726],[1.18,.11,.36,.660]],ink,satin,{e:2.4,seg:20});
   drum([.500,.726,.975],'y',[[.064,0],[.064,.008],[.044,.014],[.040,.006],[.020,.010],[.018,.028],[.0005,.030]],...chrome,22);each(3,0,1,(t,j)=>{const a=j*2.094;drum([.500+.052*Math.cos(a),.732,.975+.052*Math.sin(a)],'y',[[.008,0],[.008,.010],[.0005,.011]],steel,CHROME,6);});});
  box(0,.500,.290,.76,.280,.055,ink,grille);form(0,[[.215,1.02,.600,.632],[.240,1.06,.596,.640],[.330,1.06,.596,.644],[.350,1.02,.600,.638]],ink,satin,{e:6,seg:14,sub:1});box(.05,.646,.290,.42,.010,.060,alloy,silver);
  each(2,-.17,.17,x=>{drum([x,.500,.345],'z',[[.118,0],[.118,.020],[.108,.022]],ink,satin,20);drum([x,.500,.340],'z',[[.0005,.026],[.034,.026],[.036,.004]],ink,satin,14);});
  // Block, black cam covers canted out to each side.
  box(0,.440,.900,.42,.28,.74,dark,cast);
  pair(g,()=>{form(.270,[[.560,.14,.520,.652],[.585,.19,.510,.680],[1.250,.19,.510,.694],[1.275,.14,.520,.672]],ink,satin,{e:3.6,seg:18});each(5,.64,1.20,d=>drum([.340,.674+(d-.64)*.02,d],'y',[[.009,0],[.008,.012],[.0005,.013]],steel,METAL,7));});
  // Plenum: a domed case, eight ribbed runners down to the heads, a red strip on its crown.
  form(0,[[.700,.18,.640,.744],[.740,.26,.630,.776],[1.130,.27,.630,.792],[1.180,.19,.640,.764]],[.56,.57,.59],silver,{e:3.2,seg:22});pair(g,()=>each(4,.790,1.110,d=>pipe([[.080,.745,d],[.150,.735,d],[.205,.675,d]],.030,[.56,.57,.59],silver,10)));
  box(0,.7925,.950,.090,.010,.250,ink,gloss);box(0,.7985,.950,.060,.006,.200,scarlet,enamel);
  // Throttle and the trunk that carries air to it from the corner.
  drum([.020,.700,.660],'z',[[.050,-.04],[.056,-.036],[.056,.03],[.050,.05]],alloy,METAL,20);
  pipe([[.020,.700,.630],[.040,.700,.520],[-.140,.690,.440],[-.300,.670,.440]],.050,ink,rubber,16);each(5,0,1,t=>{const x=mix(-.10,-.24,t);drum([x,mix(.694,.680,t),.445],'x',[[.050,-.010],[.056,0],[.050,.010]],ink,rubber,14);});
  form(-.420,[[.330,.22,.42,.640],[.360,.26,.42,.664],[.580,.26,.42,.690],[.610,.22,.42,.676]],ink,satin,{e:4.5,seg:14});each(4,-.50,-.34,x=>box(x,.682,.470,.012,.014,.19,ink,satin));
  // Battery, tanks, brake servo; hoses.
  form(.430,[[.360,.17,.42,.640],[.385,.21,.41,.664],[.590,.21,.41,.684],[.615,.17,.42,.672]],ink,satin,{e:4,seg:14});for(const x of [.380,.480])cap(x,.688,.480,.013,x<.4?red:grey,enamel);
  form(.500,[[1.200,.10,.52,.700],[1.215,.13,.51,.718],[1.320,.13,.51,.728],[1.340,.10,.52,.710]],[.60,.60,.58],enamel,{e:4,seg:14});cap(.500,.732,1.270,.024,black);
  drum([-.430,.690,1.330],'z',[[.092,-.05],[.098,0],[.092,.03]],ink,enamel,22);drum([-.430,.690,1.270],'z',[[.028,-.08],[.028,.01]],alloy,METAL,12);
  for(const [x,y,r] of [[-.10,.600,.050],[.120,.600,.050],[0,.450,.070]])drum([x,y,.500],'z',[[.0005,-.022],[r*.8,-.020],[r,-.012],[r,.014]],alloy,METAL,18);
  pipe([[.100,.640,.60],[.200,.690,.48],[.240,.650,.36]],.026,ink,rubber,11);
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES25D,wheels:WHEELS25D,features:features25d,openers:openers25d};
