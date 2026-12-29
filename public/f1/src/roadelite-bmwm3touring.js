// HWR93 physical Elite 64 BMW M3 Touring. Mattel studio references 03/04 side,
// 05 front, 06/07/08 overhead and 10 rear. All stations are axle-registered;
// nominal game dimensions and physics are deliberately unchanged.
import{tailor,shell,lipOver}from'./road100-tailor.js?v=1';
import{fit}from'./road100-sport.js?v=1';
import{five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';
const key='elite-hwr93',L=4.80,F=.94,WB=2.857,Z=F+WB;
const shape=fit({...shell,eliteCompactLOD:true,elitePrecisionLOD:true,fan:26,thin:false,front:F,length:L,sill:.145,arches:[[.352,.008,0,1],[.365,.01,0,1]],ownDoors:true,shoulder:[.111,.087],fairing:.075,crisp:.010,
 // Physical profile: sloped bonnet, aero-fascia which narrows at the nose,
 // pronounced rear shoulder and inward-curved tail instead of a square wagon.
 body:[[0,.700,.709,.734],[.07,.743,.772,.798],[.18,.792,.824,.858],[.38,.840,.884,.911],[.62,.892,.924,.956],[.94,.925,.951,.980],[1.20,.945,.964,.972],[1.42,.951,.963,.940],[1.68,.956,.956,.919],[2.08,.961,.961,.917],[2.50,.969,.967,.924],[2.94,.980,.978,.946],[3.39,.991,.995,.987],[3.797,.982,.992,1.0],[4.12,.964,.974,.982],[4.35,.944,.950,.960],[4.55,.920,.924,.925],[4.70,.878,.893,.877],[4.80,.822,.851,.829]],
 nose:[[.15,.041],[.20,.014],[.35,.012],[.46,.008],[.57,.011],[.66,.026],[.75,.041]],tail:[[.15,.038],[.20,.014],[.37,.018],[.50,.012],[.63,.017],[.76,.027],[.85,.058]],sweep:[.115,.138],
 relief(x,y,dir){
  const win=(a,b,f)=>smooth((y-a)/f)*(1-smooth((y-b)/f)),across=(a,b,f)=>smooth((x-a)/f)*(1-smooth((x-b)/f));
  if(dir<0)return -.014*across(.046,.47,.095)*win(.18,.70,.080)
    -.020*across(.37,.92,.095)*win(.20,.40,.080)-.010*across(.85,1.10,.06)*win(.25,.49,.060)
    -.008*across(.43,1.04,.08)*win(.59,.77,.045);
  return -.043*(1-smooth((x-.30)/.09))*win(.50,.655,.065)
   -.012*across(.36,1.05,.085)*win(.74,.88,.045)
   -.025*(1-smooth((x-.72)/.14))*win(.17,.39,.065);
 },
 roof:[[1.46,.953],[1.56,1.040],[1.76,1.182],[1.99,1.335],[2.20,1.390],[2.40,1.403],[2.77,1.404],[3.15,1.410],[3.52,1.410],[3.80,1.398],[4.02,1.359],[4.17,1.310],[4.32,1.214],[4.48,1.074],[4.58,.973],[4.64,.921]],
 // Independent B and raked C pillars; full-size projected side-window
 // envelope traced against official #04, then reconciled to the top-view rails.
 cabin:{touringMargins:true,a:1.46,b:2.18,c:4.11,d:4.68,base:.758,roof:.666,door:2.75,quarter:4.245,drop:.160,crown:.043,round:.070,blend:.12,margin:[.945,.925],trim:.023,header:.045,frit:.96,pull:[.226,.164,-.025,-.064],
  plan:d=>.025*smooth((d-2.95)/.80)+.035*smooth((d-3.63)/.48)+.045*smooth((d-4.10)/.42),
  separateGlazing:{inset:.013,lip:.0045},sidePaintBelow:true,glassTint:'#665d4b',centerCap:{width:.885,color:'#121317'},dripRail:[2.32,4.06],
  screenInset:[[.042,.982],[.070,.900]],rearBacklight:[[0,.535],[.085,.548],[.15,.566],[.35,.578],[.6,.584],[.81,.590],[.875,.574],[1,.558]],rearGlassBow:.008,
  sidePillars:[[2.598,2.827],[3.660,3.798]],pillarSlants:[[2.598,.080,.20],[2.827,.010,.20],[3.660,-.157,.28],[3.798,-.103,.24]],
  sideProfile:[[1.892,.950,.950],[1.922,.951,.982],[2.008,.954,1.073],[2.137,.957,1.174],[2.295,.960,1.253],[2.447,.963,1.285],[2.632,.965,1.294],[2.700,.966,1.296],[2.827,.966,1.299],[3.057,.970,1.296],[3.404,.975,1.291],[3.543,.980,1.285],[3.660,.984,1.278],[3.798,.984,1.268],[3.893,.990,1.244],[4.028,1.005,1.213],[4.083,1.013,1.193],[4.166,1.028,1.154],[4.207,1.044,1.113],[4.229,1.056,1.076],[4.245,1.064,1.064]]},
 seat:2.34,trimming:['#b4b1a5','#252527',true],columns:13,
 shoulderAt(d){return [.090+.037*bump(d-F,.54)+.041*bump(d-Z,.57),.077+.022*bump(d-F,.54)+.027*bump(d-Z,.59)];},
 bonnet(d,x,{yc,yh,f}){const fade=smooth((d-.07)/.30)*(1-smooth((d-1.33)/.22));return yc+(yh-yc)*smooth(f)+ .023*bump(x-.48,.13)*fade-.010*bump(x-.29,.09)*fade-.010*bump(d-.25,.070)*bump(x-.24,.090);},
 sideWidth(d,y,{w,t,top,axles}){const doors=smooth((d-1.29)/.21)*(1-smooth((d-3.40)/.26));return w-.039*unit((y-.69)/.30)**1.55-.050*smooth((.40-y)/.23)
  +.016*bump(d-F,.43)+.022*bump(d-Z,.47)-.021*doors*bump(y-.40,.15)+.021*doors*bump(y-.26,.045)
  +.014*doors*bump(y-.82,.055)-.005*t+lipOver(axles,d,y,top,.014);},
 hem:(d,o)=>Math.max(o,.145+.023*(1-smooth(d/.25))+.030*smooth((d-4.36)/.34)),floor:()=>.155,eye:.09},[.34,.352])(WB);
const wheels={...five,count:10,lace:1,width:.0095,lip:.014,dish:.025,taper:[1.10,.88,.90,1.09],tone:'#242629',cap:'#313338',bright:false,polished:false,unpolished:true,hub:true,caliper:'#34383d'};
export const pack=tailor(key,{shape,wheel:wheels,parts:t=>{
 const {g,dz,hi,close,hero,far,prow,stern,side,bonnet,screen,twin,grid,range,line,beam,joint,trim,rod,drum,blob,box,disc,paint,PAINT,ink,coal,clear,LENS,LIGHT,chrome,gloss,satin,ruby,C}=t;
 const black=[ink,satin],body=[paint,PAINT],shadow=t.tint(paint,.56),lens=C(.25,.56,.84),redLens=C(.27,.11,.83),white=[.88,.90,.92],pale=[.50,.54,.58];
 // Actual front bumper: rounded-edged independent kidney pockets and paint
 // bridges. Their dark rear walls are behind a narrow raised lip; no single
 // rectangular grille patch. Each horizontal blade follows that face.
 twin(()=>{
  const rim=[[.038,.33,.61],[.058,.220,.680],[.105,.181,.704],[.218,.176,.705],[.290,.197,.691],[.342,.270,.670],[.392,.378,.608],[.402,.475,.540]];
  const well=[[.056,.34,.59],[.077,.236,.662],[.114,.200,.682],[.215,.196,.683],[.277,.213,.670],[.325,.280,.650],[.372,.384,.600]];
  blob(prow,rim,null,PAINT,.024,{n:hi?25:9,across:5,r0:.021,r1:.024,rim:close?[.006,paint,PAINT,.035]:null});
  blob(prow,well,[.004,.004,.006],satin,.039,{n:hi?20:8,across:4,r0:.018,r1:.018,rim:close?[.004,ink,gloss,.044]:null});
  if(hi)for(let j=0;j<9;j++){const y=.226+j*.050,a=.09+.018*(1-smooth((y-.25)/.10)),b=.326-.067*(1-smooth((y-.25)/.13))-.041*smooth((y-.56)/.12);line(prow,[[a,y],[mix(a,b,.5),y+.002],[b,y]],.0065,[.028,.030,.031],gloss,.047);}
  // The rounded triangular lower intakes and slim outer brake-duct slit.
  const duct=[[.374,.236,.375],[.435,.210,.414],[.58,.197,.415],[.730,.210,.399],[.797,.255,.355],[.856,.302,.338]];
  blob(prow,duct,null,PAINT,.020,{n:hi?20:8,across:4,r0:.016,r1:.028,rim:close?[.006,paint,PAINT,.032]:null});
  blob(prow,[[.401,.242,.361],[.462,.224,.396],[.576,.216,.397],[.711,.229,.379],[.781,.265,.351]],ink,satin,.035,{n:hi?16:6,across:3,r0:.016,r1:.023});
  if(hi){for(const [x,dy] of [[.475,.0],[.535,.008],[.59,.012]])line(prow,[[x+.035,.238+dy],[x-.010,.368-dy]],.007,[.075,.078,.08],gloss,.046);line(prow,[[.43,.225],[.66,.220],[.77,.247]],.006,[.025,.027,.029],gloss,.048);}
  blob(prow,[[.855,.278,.43],[.886,.254,.47],[.917,.303,.456]],ink,satin,.015,{n:10,across:3,r0:.010,r1:.010});
  // Front #05 silver optics: dark gasket, multi-planar bright reflector and
  // larger swept outer lamp, clear lens texture and two white DRL hooks.
  const lamp=[[.443,.614,.639],[.490,.583,.660],[.600,.587,.690],[.715,.617,.732],[.842,.656,.769],[.929,.690,.765],[.974,.721,.740]];
  blob(prow,lamp,ink,satin,.014,{n:hi?24:8,across:4,r0:.012,r1:.015});
  blob(prow,[[.462,.620,.639],[.506,.603,.652],[.612,.605,.683],[.720,.633,.724],[.842,.675,.760],[.916,.703,.755],[.951,.723,.739]],pale,lens,.024,{n:hi?21:8,across:4,r0:.011,r1:.012});
  if(hi){
   line(prow,[[.494,.632],[.524,.620],[.567,.621],[.581,.643],[.577,.670]],.008,white,LENS,.033);
   line(prow,[[.633,.663],[.671,.644],[.717,.659],[.740,.683],[.741,.711]],.008,white,LENS,.033);
   line(prow,[[.782,.696],[.812,.688],[.852,.719],[.898,.739]],.005,[.67,.70,.73],lens,.032);
  }
  // Integrated fender relief slopes from wheel arch into the door, black G81
  // blade gill is short and angled (photo04), not a floating vertical oval.
  blob(side,[[1.36,.60,.66],[1.39,.582,.704],[1.45,.62,.735],[1.52,.696,.759],[1.56,.746,.764]],shadow,PAINT,.007,{n:hi?12:5,across:3,r0:.013,r1:.014});
  blob(side,[[1.374,.615,.649],[1.407,.606,.687],[1.457,.644,.718],[1.523,.724,.749]],ink,gloss,.015,{n:hi?10:5,across:3,r0:.010,r1:.012});
  if(hi)line(side,[[1.43,.664],[1.488,.72]],.003,[.42,.45,.47],gloss,.024);
 });
 // Model-specific black chin lip; center is low, the side ends curl upward.
 beam(prow,.87,[[.151,-.006],[.164,.022],[.187,.034],[.208,.020],[.217,-.006]],x=>[.026*smooth((x-.55)/.34),.012*smooth(x/.87),1],black);
 // The hood's two narrow depressions and sloped shut-line are on its actual
 // rounded shoulder; the two small inverted ducts sit near the leading edge.
 if(hi)twin(()=>{
  line(bonnet,t.dense([[.16,.03],[.17,.31],[.24,.51],[.43,.66],[1.25,.70],[1.40,.68]],.06),.0023,shadow,satin,.011);
  line(bonnet,[[.239,.155],[.251,.202],[.262,.273],[.260,.319]],.007,ink,gloss,.018);
 });
 // Door shutlines follow the physical front A seam and angled rear wheel
 // arch. Deep stamped waist and narrow black rocker separate the panels.
 if(hi){
  joint(side,[[1.52,.936],[1.58,.817],[1.58,.47],[1.55,.272],[1.61,.224],[2.676,.223],[2.703,.35],[2.740,.650],[2.754,.951]],.0026,shadow);
  joint(side,[[2.756,.954],[2.742,.602],[2.720,.224],[3.341,.224],[3.388,.285],[3.462,.460],[3.545,.650],[3.653,.984]],.0026,shadow);
  twin(()=>{
   for(const d of [2.418,3.372]){
    blob(side,[[d-.096,.792,.818],[d-.058,.779,.833],[d+.053,.781,.833],[d+.097,.799,.818]],shadow,satin,.010,{n:12,across:3,r0:.019,r1:.019});
    blob(side,[[d-.080,.802,.818],[d-.035,.806,.833],[d+.057,.806,.829],[d+.087,.809,.819]],paint,PAINT,.020,{n:10,across:3,r0:.010,r1:.013});
   }
   // Small black aero mirrors, attached with necks at the lower A pillars.
   rod([[.775,.957,1.78],[.85,.986,1.742],[.956,1.003,1.710]],.018,...black,7);
   g.loft([[1.626,.040,.992,1.035],[1.675,.153,.977,1.079],[1.739,.218,.977,1.081],[1.813,.171,.989,1.061],[1.844,.064,1.006,1.041]].map(([d,w,bot,top])=>({x:.958,z:dz(d),w,bot,top,e:3.0})),{seg:close?15:8,sub:1,c:ink,m:gloss});
   if(close)g.loft([[1.814,.150,.999,1.051],[1.849,.105,1.005,1.045]].map(([d,w,bot,top])=>({x:.958,z:dz(d),w,bot,top,e:3.0})),{seg:10,sub:1,c:[.44,.46,.48],m:lens});
   // Very low genuine flush black roof rail, clear of the blue painted rim.
   const railPath=[.07,.13,.22,.46,.72,.86,.94].map((t,j)=>{const p=screen(1,t,.83);return [p[0],p[1]+(j===0||j===6?.005:.015),p[2]-dz(0)];});
   rod(railPath,.010,...black,close?7:5);
  });
  trim([[1.312,.239],[1.508,.184],[2.470,.184],[3.369,.191],[3.507,.227]],.024,black,.010);
 }
 // Actual hatch roof overhang is a thick curved part at the header, not a
 // suspended wing slab. Flush black blade with low raised tips and red third light.
 g.loft([[4.068,1.17,1.312,1.363],[4.145,1.23,1.306,1.374],[4.215,1.25,1.294,1.360],[4.285,1.22,1.283,1.332],[4.325,1.13,1.279,1.309]].map(([d,w,bot,top])=>({x:0,z:dz(d),w,bot,top,e:3.5})),{seg:hero?22:close?14:hi?9:5,sub:1,c:ink,m:gloss});
 if(hi){grid(g,range(12,u=>{const x=mix(-.175,.175,u);return [[x,1.316,dz(4.309)],[x,1.333,dz(4.285)]];}),[.8,.022,.014],redLens);if(close)g.loft([[3.72,.049,1.402,1.436],[3.765,.073,1.397,1.469],[3.830,.057,1.393,1.445],[3.86,.036,1.387,1.412]].map(([d,w,bot,top])=>({x:0,z:dz(d),w,bot,top,e:3})),{seg:12,sub:1,c:ink,m:gloss});}
 // Distinct rear lenses, hatch shutline, actual recessed plate and quad
 // exhaust sockets. The red outer lamp runs around the body's rear quarter.
 twin(()=>{
  const lamp=[[.365,.756,.838],[.418,.732,.867],[.600,.735,.858],[.754,.759,.861],[.874,.785,.882],[1.024,.805,.869],[1.105,.822,.851]];
  blob(stern,lamp,ink,satin,.014,{n:hi?23:8,across:4,r0:.018,r1:.019});
  blob(stern,[[.388,.762,.826],[.447,.745,.850],[.601,.749,.844],[.758,.770,.850],[.877,.800,.868],[1.014,.816,.854],[1.081,.827,.846]],ruby,LIGHT,.027,{n:hi?23:8,across:4,r0:.016,r1:.015});
  if(hi){
   blob(stern,[[.425,.804,.837],[.48,.793,.835],[.615,.795,.831],[.675,.796,.821]],pale,lens,.033,{n:13,across:3,r0:.011,r1:.012});
   blob(stern,[[.745,.809,.846],[.808,.817,.850],[.87,.826,.856]],pale,lens,.035,{n:11,across:2,r0:.010,r1:.010});
   line(stern,[[.438,.764],[.64,.769],[.789,.786],[.91,.813],[1.044,.832]],.006,[.89,.039,.018],redLens,.036);
   line(stern,[[.706,.758],[.706,.852]],.004,shadow,satin,.039);
   line(stern,[[.658,.728],[.646,.584],[.574,.495],[.491,.467],[.02,.460]],.004,shadow,satin,.004);
   // Narrow vertical reflectors; the rear bumper sculpt rises onto the fender.
   blob(stern,[[.855,.343,.483],[.871,.326,.505],[.882,.349,.479]],ruby,redLens,.015,{n:8,across:3,r0:.004,r1:.006});
  }
  if(!far)for(const x of [.360,.500]){
   drum([x,.224,4.783],'z',[[.059,-.074],[.060,.017],[.052,.027],[.042,.027],[.041,-.026]],...chrome,close?18:9);
   drum([x,.224,4.783],'z',[[.041,-.026],[.001,-.026]],ink,satin,close?12:8);
  }
 });
 // Wraparound G81 lower diffuser, taller centre and four separate pipe holes.
 beam(stern,.88,[[.147,-.008],[.164,.022],[.212,.049],[.301,.038],[.353,.002]],x=>[-.047*smooth((x-.58)/.30),.009,1],black);
 if(hi){for(const x of [-.25,-.12,0,.12,.25])box(x,.181,4.68,.021,.068,.235,ink,satin);t.under([],4.45);}
 // Collector edition plates (physical front/rear #05/#10), geometric frame
 // and EU stripe rather than a large fake black rectangle over the grille.
 if(hi){
  const plate=(f,y)=>{const dir=f===prow?-1:1,d=f(0,y,.042)[2]-dz(0),z=dz(d+dir*.015);
   box(0,y,d,.56,.134,.021,ink,gloss);
   box(0,y,d+dir*.013,.514,.106,.007,[.89,.88,.82],C(.46,.01,.16));
   box(dir*.235,y,d+dir*.018,.038,.104,.004,[.03,.18,.62],C(.46,.01,.16));
   if(!close)return;
   const glyph={H:[[0,0],[0,1],[0,.5],[1,.5],[1,0],[1,1]],W:[[0,1],[.2,0],[.5,.55],[.8,0],[1,1]],E:[[1,1],[0,1],[0,0],[1,0],[0,0],[0,.5],[.8,.5]],L:[[0,1],[0,0],[1,0]],I:[[.5,1],[.5,0]],T:[[0,1],[1,1],[.5,1],[.5,0]],'6':[[1,.9],[.3,1],[0,.7],[0,.15],[.28,0],[.9,.1],[1,.45],[.25,.55],[0,.45]],'4':[[.82,0],[.82,1],[.05,.38],[1,.38]]};
   for(const [j,ch] of [...'HWELITE64'].entries()){const pts=glyph[ch].map(([u,v])=>[dir*(-.193+j*.046+u*.025),y-.030+v*.058,z+dir*.005]);
    for(let i=1;i<pts.length;i++)g.tube([pts[i-1],pts[i]],.0025,.0025,{sides:4,c:ink,m:satin});}
  };plate(prow,.432);plate(stern,.600);
  // Bonnet and hatch roundels are formed by real narrow dark/silver rings.
  disc(prow,0,.715,.016,[[.023,.018,.008,...chrome],[.018,.001,.015,[.03,.13,.34],lens]]);
  disc(stern,0,.925,.016,[[.026,.020,.008,...chrome],[.020,.001,.016,[.035,.16,.40],lens]]);
 }
}});
