// HWR93 physical Elite 64 BMW M3 Touring. Mattel studio references 03/04 side,
// 05 front, 06/07/08 overhead and 10 rear. All stations are axle-registered;
// nominal game dimensions and physics are deliberately unchanged.
import{tailor,shell}from'./road100-tailor.js?v=2';
import{fit}from'./road100-sport.js?v=2';
import{five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';
const key='elite-hwr93',L=4.80,F=.94,WB=2.857,Z=F+WB;
const arches=[[.352,.008,0,1],[.365,.01,0,1]];
// Follow the lifted cutout centre and actual stamped radius, including the
// straight returns below hub height. Ease the outer roll into the shoulder.
const archRoll=(axles,d,y,top)=>{
 const i=d<(F+Z)/2?0:1,[a,hub]=axles[i],[radius,lift]=arches[i];
 const gap=Math.hypot(d-a,Math.max(0,y-hub-lift))-radius;
 const roll=1-smooth((gap-.009)/.093);
 return .018*roll*smooth((top-y-.012)/.102);
};
const shape=fit({...shell,eliteCompactLOD:true,elitePrecisionLOD:true,fan:36,thin:false,front:F,length:L,sill:.145,arches,ownDoors:true,shoulder:[.111,.087],fairing:.075,crisp:.010,
 // Physical profile: sloped bonnet, aero-fascia which narrows at the nose,
 // pronounced rear shoulder and inward-curved tail instead of a square wagon.
 body:[[0,.706,.722,.759],[.07,.737,.756,.814],[.18,.754,.779,.863],[.38,.798,.843,.918],[.62,.851,.905,.961],[.94,.896,.943,.985],[1.20,.921,.951,.968],[1.42,.951,.963,.940],[1.68,.956,.956,.919],[2.08,.961,.961,.917],[2.50,.969,.967,.924],[2.94,.980,.978,.946],[3.39,.991,1.002,.987],[3.797,.982,1.009,.997],[4.12,.964,.995,.995],[4.35,.944,.965,.959],[4.55,.913,.923,.907],[4.70,.866,.878,.851],[4.80,.822,.851,.829]],
 nose:[[.15,.041],[.20,.014],[.35,.012],[.46,.008],[.57,.011],[.66,.026],[.75,.041]],tail:[[.15,.085],[.207,.064],[.284,.031],[.37,.009],[.486,.006],[.56,.015],[.636,.042],[.71,.048],[.795,.041],[.85,.053]],sweep:[.115,.138],
 relief(x,y,dir){
  const win=(a,b,f)=>smooth((y-a)/f)*(1-smooth((y-b)/f)),across=(a,b,f)=>smooth((x-a)/f)*(1-smooth((x-b)/f));
  if(dir<0)return -.023*across(.015,.51,.094)*win(.17,.71,.08)
    -.018*across(.41,.92,.095)*win(.20,.40,.080)-.010*across(.85,1.10,.06)*win(.25,.49,.060)
    -.017*across(.39,1.04,.08)*win(.535,.725,.039);
  return -.043*(1-smooth((x-.30)/.09))*win(.50,.655,.065)
   -.012*across(.36,1.05,.085)*win(.74,.88,.045)
   -.025*(1-smooth((x-.72)/.14))*win(.17,.39,.065);
 },
 roof:[[1.46,.953],[1.56,1.040],[1.76,1.182],[1.99,1.335],[2.20,1.390],[2.40,1.403],[2.77,1.404],[3.15,1.410],[3.52,1.410],[3.80,1.403],[4.02,1.380],[4.17,1.330],[4.32,1.214],[4.48,1.074],[4.58,.973],[4.64,.921]],
 // Independent B and raked C pillars; full-size projected side-window
 // envelope traced against official #04, then reconciled to the top-view rails.
 cabin:{touringMargins:true,a:1.46,b:2.18,c:4.11,d:4.68,base:.758,roof:.666,door:2.75,quarter:4.337,drop:.160,crown:.043,round:.070,blend:.12,margin:[.945,.925],trim:.023,header:.045,frit:.96,pull:[.193,.149,-.025,-.064],
  plan:d=>.025*smooth((d-2.95)/.80)+.035*smooth((d-3.63)/.48)+.045*smooth((d-4.10)/.42),
  separateGlazing:{inset:.013,lip:.0045},sidePaintBelow:true,glassTint:'#383738',centerCap:{width:.885,color:'#121317'},dripRail:[2.32,4.06],
  screenInset:[[.042,.982],[.070,.900]],rearBacklight:[[0,.535],[.085,.548],[.15,.566],[.35,.578],[.6,.584],[.81,.590],[.875,.574],[1,.558]],rearGlassBow:.008,
  sidePillars:[[2.676,2.796],[3.660,3.744]],pillarSlants:[[2.736,.025,.29],[3.702,-.136,.35]],
  // Raise the daylight line under the long roof, retaining a radiused rear kick.
  sideProfile:[[1.683,.950,.950],[1.742,.951,.985],[1.868,.954,1.082],[2.013,.957,1.188],[2.135,.960,1.264],[2.253,.962,1.308],[2.447,.963,1.334],[2.632,.965,1.343],[2.796,.966,1.345],[3.057,.970,1.344],[3.404,.975,1.337],[3.660,.984,1.329],[3.744,.987,1.325],[3.82,.991,1.318],[3.893,.996,1.305],[4.028,1.004,1.272],[4.121,1.011,1.228],[4.213,1.021,1.175],[4.281,1.035,1.112],[4.318,1.050,1.092],[4.337,1.077,1.077]]},
 seat:2.34,trimming:['#655d51','#252527',true],columns:17,
 shoulderAt(d){return [.078+.023*bump(d-F,.54)+.041*bump(d-Z,.57),.066+.012*bump(d-F,.54)+.027*bump(d-Z,.59)];},
 bonnet(d,x,{yc,yh,f}){const fade=smooth((d-.07)/.30)*(1-smooth((d-1.33)/.22));return yc+(yh-yc)*smooth(f)+ .026*bump(x-(.348+.149*d),.128)*fade-.014*bump(x-(.235+.079*d),.113)*fade-.006*bump(d-.25,.098)*bump(x-.24,.091);},
 sideWidth(d,y,{w,t,top,axles}){const doors=smooth((d-1.29)/.21)*(1-smooth((d-3.40)/.26));return w-.052*unit((y-.72)/.29)**1.85-.050*smooth((.40-y)/.23)
  +.018*bump(d-F,.43)+.026*bump(d-Z,.48)
  +.014*bump(y-.748,.079)*bump(d-F,.60)
  +.029*bump(y-(.748+.082*smooth((d-Z)/.61)),.113)*bump(d-Z,.695)
  -.024*bump(y-.49,.14)*(1-smooth((d-.19)/.32))-.044*doors*bump(y-(.389+.064*(d-1.6)),.151)+.039*doors*bump(y-.272,.061)
  -.059*smooth((d-4.03)/.36)*bump(y-(.59+.26*(d-4.28)),.086)
  -.024*smooth((d-4.09)/.31)*smooth((.42-y)/.18)
  +.026*doors*bump(y-(.849+.029*(d-1.6)),.052)-.005*t+archRoll(axles,d,y,top);},
 hem:(d,o)=>Math.max(o,.145+.023*(1-smooth(d/.25))+.092*smooth((d-4.16)/.44)),floor:d=>.155+.058*smooth((d-4.28)/.42),eye:.09},[.34,.352])(WB);
const wheels={...five,count:10,lace:1,width:.013,lip:.012,dish:.018,tone:'#48494c',cap:'#36373b',bright:false,polished:false,unpolished:true,hub:true,caliper:'#34383d'};
export const pack=tailor(key,{shape,wheel:wheels,parts:t=>{
 const {g,dz,hi,close,hero,far,prow,stern,side,bonnet,screen,twin,grid,range,line,beam,joint,trim,rod,drum,blob,box,disc,paint,PAINT,ink,coal,clear,LENS,LIGHT,chrome,gloss,satin,ruby,C}=t;
 const black=[ink,satin],body=[paint,PAINT],shadow=t.tint(paint,.56),lens=C(.25,.56,.84),redLens=C(.27,.11,.83),white=[.88,.90,.92],pale=[.50,.54,.58];
 // Actual front bumper: rounded-edged independent kidney pockets and paint
 // bridges. Their dark rear walls are behind a narrow raised lip; no single
 // rectangular grille patch. Each horizontal blade follows that face.
 twin(()=>{
  // HWR93 #05, traced as horizontal sections [height, inner x, outer x].
  // Each cheek rolls from the bumper skin over a lip into the grille well.
  const cut=[[.202,.078,.213],[.210,.047,.248],[.235,.032,.277],[.306,.018,.319],
   [.386,.016,.348],[.475,.016,.352],[.54,.019,.342],[.614,.023,.323],
   [.647,.036,.310],[.663,.070,.286],[.666,.092,.258]];
  const rows=close?cut:cut.filter((_,j)=>j%2===0);
  const grille=(x,y,l)=>[x,y,dz(.020+.038*x*x-l)];
  const apron=(sections,c,m)=>grid(g,rows.map(([y,a,b])=>sections.map(([u,l])=>grille(mix(a,b,u),y,l))),c,m);
  apron([[0,.019],[.5,.018],[1,.019]],[.003,.004,.007],satin);
  for(const edge of [0,1]){
   const rim=close?[[-.012,.006],[0,.031],[.008,.037],[.014,.034],[.022,.016]]:[[-.01,.006],[.008,.035],[.022,.016]];
   grid(g,rows.map(([y,a,b])=>rim.map(([dx,l])=>grille(edge?b-dx:a+dx,y,l))),paint,PAINT,!!edge);
  }
  if(hi){
   if(close)for(const [y,a,b,sgn] of [[.202,.078,.213,-1],[.666,.092,.258,1]]){
    grid(g,range(4,v=>{
     const x=mix(a,b,v);
     return [[0,.018],[.004,.031],[.009,.035],[.016,.005]].map(([dy,l])=>grille(x,y+sgn*dy,l));
    }),paint,PAINT,sgn>0);
   }
   for(let j=0;j<(close?7:4);j++){
    const y=.243+j*(close?.063:.124),k=cut.findIndex(p=>p[0]>=y);
    const lo=cut[k-1],hiRow=cut[k],u=(y-lo[0])/(hiRow[0]-lo[0]);
    const a=mix(lo[1],hiRow[1],u)+.012,b=mix(lo[2],hiRow[2],u)-.012;
    grid(g,range(close?5:1,v=>{
     const x=mix(a,b,v),h=y+.004*Math.sin(Math.PI*v);
     return (close?[[-.011,.016],[-.003,.032],[.002,.034],[.008,.019]]:[[-.007,.02],[.006,.034]]).map(([dy,l])=>grille(x,h+dy,l));
    }),[.006,.007,.010],C(.33,.17,.29),true);
   }
  }
  // Lower corner openings share the diagonal of the kidney's lower edge.
  const duct=[[.245,.18,.204],[.337,.18,.331],[.389,.18,.408],[.59,.19,.414],[.665,.215,.363],[.711,.251,.287]];
  blob(prow,duct,paint,PAINT,.012,{n:hi?19:6,across:3,r0:.01,r1:.01,rim:close?[.008,paint,PAINT,.027]:null});
  blob(prow,[[.266,.202,.217],[.350,.196,.326],[.391,.197,.391],[.576,.202,.396],[.65,.221,.345],[.692,.261,.284]],ink,satin,.032,{n:hi?17:6,across:3,r0:.006,r1:.009});
  if(close)for(const x of [.406,.465,.52]){
   // Recessed vane with a narrow bevel catching the studio light.
   grid(g,range(5,u=>{
    const a=mix(x-.043,x,u),y=mix(.217,.363,u);
    return [[-.011,.034],[-.006,.047],[.003,.049],[.009,.034]].map(([dx,h])=>prow(a+dx,y,h));
   }),[.047,.049,.055],gloss);
  }
  blob(prow,[[.798,.235,.411],[.824,.19,.472],[.852,.231,.430]],ink,satin,.022,{n:10,across:3,r0:.009,r1:.013});
  // The outer lens sweeps over the corner with a near-horizontal lower edge.
  // Seat the optics in the recessed fascia. Keep the light guides just
  // proud of the lens so they follow the bumper in a grazing side view.
  const lamp=[[.396,.602,.624],[.432,.566,.646],[.510,.550,.671],[.693,.576,.725],[.800,.589,.737],[.925,.621,.727],[1.035,.698,.711]];
  blob(prow,lamp,ink,satin,.009,{n:hi?24:8,across:4,r0:.012,r1:.015});
  blob(prow,[[.417,.602,.621],[.46,.581,.643],[.528,.571,.662],[.69,.597,.701],[.796,.610,.713],[.907,.638,.709],[.997,.686,.702]],pale,lens,.013,{n:hi?21:8,across:4,r0:.011,r1:.012});
  if(close)for(const [x,y] of [[.545,.629],[.707,.662]]){
   disc(prow,x,y,.017,[[.054,.040,.001,[.032,.033,.038],gloss],[.039,.034,.009,...chrome],[.034,.001,.004,[.069,.086,.108],lens]],.80);
  }
  if(hi){
   line(prow,[[.438,.606],[.486,.582],[.55,.587],[.587,.616],[.6,.662]],.011,white,LENS,.028);
   line(prow,[[.611,.631],[.64,.609],[.706,.622],[.741,.638],[.75,.693]],.011,white,LENS,.028);
   line(prow,[[.774,.641],[.819,.661],[.837,.702]],.005,[.67,.70,.73],lens,.024);
  }
  // Integrated fender relief slopes from wheel arch into the door, black G81
  // blade gill is short and angled (photo04), not a floating vertical oval.
  blob(side,[[1.316,.555,.626],[1.352,.533,.706],[1.424,.608,.754],[1.511,.714,.797],[1.556,.773,.806]],shadow,PAINT,.007,{n:hi?12:5,across:3,r0:.013,r1:.014});
  blob(side,[[1.33,.571,.621],[1.362,.555,.695],[1.43,.626,.742],[1.532,.763,.787]],ink,gloss,.015,{n:hi?10:5,across:3,r0:.010,r1:.012});
  if(hi)line(side,[[1.368,.642],[1.413,.676],[1.49,.746]],.005,[.42,.45,.47],gloss,.024);
 });
 // Model-specific black chin lip; center is low, the side ends curl upward.
 beam(prow,.863,[[.148,-.005],[.162,.027],[.182,.033],[.197,.009]],x=>[.03*smooth((x-.59)/.27),.008*smooth(x/.87),1],body);
 // The hood's two narrow depressions and sloped shut-line are on its actual
 // rounded shoulder; the two small inverted ducts sit near the leading edge.
 if(hi)twin(()=>{
  line(bonnet,t.dense([[.112,0],[.12,.29],[.24,.51],[.43,.66],[1.25,.70],[1.40,.68]],.06),.0024,shadow,satin,.008,true);
  line(bonnet,[[.239,.155],[.251,.202],[.262,.273],[.260,.319]],.004,shadow,gloss,.010,true);
 });
 // Door shutlines follow the physical front A seam and angled rear wheel
 // arch. Deep stamped waist and narrow black rocker separate the panels.
 if(hi){
  joint(side,[[1.57,.936],[1.574,.817],[1.57,.47],[1.575,.272],[1.61,.241],[2.639,.241],[2.647,.35],[2.684,.650],[2.735,.951]],.004,t.shut);
  joint(side,[[2.735,.951],[2.684,.650],[2.647,.35],[2.639,.241],[3.175,.241],[3.267,.258],[3.343,.32],[3.469,.575],[3.66,.984]],.004,t.shut);
  twin(()=>{
   if(close){
    // Thin seal running between the two glass channels on each post.
    for(const [a,b] of [[2.734,2.755],[3.695,3.563]]){
     const seal=range(8,u=>{const [x,y,z]=t.pane(mix(a,b,u),mix(.98,1.312,u));return [x+.006,y,z-dz(0)];});
     rod(seal,.004,[.054,.055,.059],gloss,5);
    }
   }
   for(const d of [2.512,3.435]){
    blob(side,[[d-.096,.792,.818],[d-.058,.779,.833],[d+.053,.781,.833],[d+.097,.799,.818]],ink,satin,.017,{n:12,across:3,r0:.019,r1:.019});
    blob(side,[[d-.080,.808,.818],[d-.035,.815,.833],[d+.057,.815,.829],[d+.087,.811,.819]],t.tint(paint,1.24),PAINT,.034,{n:10,across:3,r0:.010,r1:.013});
   }
   // Small black aero mirrors, attached with necks at the lower A pillars.
   rod([[.775,.957,1.78],[.85,.986,1.742],[.956,1.003,1.710]],.018,...black,7);
   g.loft([[1.626,.040,.992,1.035],[1.675,.153,.977,1.079],[1.739,.218,.977,1.081],[1.813,.171,.989,1.061],[1.844,.064,1.006,1.041]].map(([d,w,bot,top])=>({x:.958,z:dz(d),w,bot,top,e:3.0})),{seg:close?15:8,sub:1,c:ink,m:gloss});
   if(close)g.loft([[1.814,.150,.999,1.051],[1.849,.105,1.005,1.045]].map(([d,w,bot,top])=>({x:.958,z:dz(d),w,bot,top,e:3.0})),{seg:10,sub:1,c:[.44,.46,.48],m:lens});
   // Very low genuine flush black roof rail, clear of the blue painted rim.
   const railPath=[.07,.13,.22,.46,.72,.86,.94].map((t,j)=>{const p=screen(1,t,.83);return [p[0],p[1]+(j===0||j===6?.005:.015),p[2]-dz(0)];});
   rod(railPath,.010,...black,close?7:5);
  });
  // Right quarter only. Register the rounded flap above the rear axle
  // where the shoulder starts climbing towards the tail lamp (studio 03).
  if(close)line(side,t.dense([[3.786,.828],[3.790,.909],[3.804,.923],[3.820,.928],
   [3.999,.928],[4.015,.922],[4.022,.904],[4.022,.827],[4.016,.808],
   [4.002,.802],[3.804,.802],[3.790,.811],[3.786,.828]],.036),.004,t.shut,satin,.006);
  // Rolled black side sill and upturned bumper return around the rear wheel.
  twin(()=>{
   grid(g,range(close?18:3,u=>{
    const d=mix(1.307,3.418,u),rise=.034*smooth((u-.87)/.13);
    return [[.143,0],[.154,.045],[.192,.053],[.218,.032],[.224,0]].map(([h,x])=>side(d,h+rise,x));
   }),...black,true);
   if(close)grid(g,range(12,u=>{
    const d=mix(4.183,4.8,u),h=.145+.092*smooth((d-4.16)/.44);
    return [[0,0],[.018,.014],[.069,.012],[.085,.001]].map(([y,x])=>side(d,h+y,x));
   }),...black,true);
   if(close)line(side,[[4.06,.596],[4.19,.615],[4.31,.635],[4.44,.665],[4.52,.718],[4.57,.761]],.004,shadow,satin,.005);
  });
 }
 // Actual hatch roof overhang is a thick curved part at the header, not a
 // suspended wing slab. Flush black blade with low raised tips and red third light.
 g.loft([[4.068,1.17,1.312,1.382],[4.145,1.23,1.306,1.390],[4.215,1.25,1.294,1.370],[4.285,1.22,1.283,1.332],[4.325,1.13,1.279,1.309]].map(([d,w,bot,top])=>({x:0,z:dz(d),w,bot,top,e:3.5})),{seg:hero?22:close?14:hi?9:5,sub:1,c:ink,m:gloss});
 if(hi){grid(g,range(12,u=>{const x=mix(-.175,.175,u);return [[x,1.316,dz(4.309)],[x,1.333,dz(4.285)]];}),[.8,.022,.014],redLens);if(close)g.loft([[3.72,.049,1.402,1.436],[3.765,.073,1.397,1.469],[3.830,.057,1.393,1.445],[3.86,.036,1.387,1.412]].map(([d,w,bot,top])=>({x:0,z:dz(d),w,bot,top,e:3})),{seg:12,sub:1,c:ink,m:gloss});}
 // Distinct rear lenses, hatch shutline, actual recessed plate and quad
 // exhaust sockets. The red outer lamp runs around the body's rear quarter.
 twin(()=>{
  const lamp=[[.29,.739,.832],[.37,.709,.866],[.600,.725,.858],[.754,.733,.861],[.874,.754,.882],[1.024,.746,.882],[1.138,.773,.866],[1.234,.831,.851]];
  blob(stern,lamp,ink,satin,.014,{n:hi?23:8,across:4,r0:.018,r1:.019});
  blob(stern,[[.312,.748,.82],[.376,.723,.852],[.601,.742,.847],[.758,.751,.85],[.877,.769,.868],[1.014,.760,.870],[1.128,.789,.854],[1.216,.830,.842]],ruby,LIGHT,.027,{n:hi?23:8,across:4,r0:.016,r1:.015});
  if(hi){
   blob(stern,[[.425,.804,.837],[.48,.793,.835],[.615,.795,.831],[.675,.796,.821]],pale,lens,.033,{n:13,across:3,r0:.011,r1:.012});
   blob(stern,[[.745,.809,.846],[.808,.817,.850],[.87,.826,.856]],pale,lens,.035,{n:11,across:2,r0:.010,r1:.010});
   line(stern,[[.438,.764],[.64,.769],[.789,.786],[.91,.799],[1.044,.796],[1.134,.822]],.006,[.89,.039,.018],redLens,.036);
   line(stern,[[.706,.758],[.706,.852]],.004,shadow,satin,.039);
   line(stern,[[.658,.728],[.646,.584],[.574,.495],[.491,.467],[.02,.460]],.004,shadow,satin,.004);
   // Narrow vertical reflectors; the rear bumper sculpt rises onto the fender.
   blob(stern,[[.855,.343,.483],[.871,.326,.505],[.882,.349,.479]],ruby,redLens,.015,{n:8,across:3,r0:.004,r1:.006});
  }
  if(!far)for(const x of [.193,.334]){
   drum([x,.233,4.763],'z',[[.057,-.074],[.058,.008],[.054,.018],[.046,.018],[.045,.011]],...chrome,close?18:7);
   drum([x,.233,4.763],'z',[[.046,.011],[.001,.011]],ink,satin,close?12:6);
  }
 });
 // Wraparound G81 lower diffuser, taller centre and four separate pipe holes.
 beam(stern,.825,[[.216,.001],[.227,.008],[.259,.013],[.295,.014],[.338,.002]],x=>[.015*smooth((x-.58)/.26),0,1],black);
 if(close){
  g.loft([[4.48,1.20,.163,.26],[4.62,1.136,.156,.278],[4.726,1.017,.161,.295],[4.745,.934,.178,.27]].map(([d,w,bot,top])=>({x:0,z:dz(d),w,bot,top,e:3.1})),{seg:16,sub:1,c:ink,m:satin});
 }
 if(hi){for(const x of [-.43,-.078,.078,.43])box(x,.204,4.67,.021,.07,.17,ink,satin);t.under([],4.45);}
 // Collector edition plates (physical front/rear #05/#10), geometric frame
 // and EU stripe rather than a large fake black rectangle over the grille.
 if(hi){
  const plate=(f,y)=>{const scale=f===prow?.89:1,dir=f===prow?-1:1,d=f(0,y,.042)[2]-dz(0),z=dz(d+dir*.015);
   box(0,y,d,.56*scale,.134*scale,.021,ink,gloss);
   box(0,y,d+dir*.013,.514*scale,.106*scale,.007,[.89,.88,.82],C(.46,.01,.16));
   box(-dir*.235*scale,y,d+dir*.018,.038*scale,.104*scale,.004,[.03,.18,.62],C(.46,.01,.16));
   if(!close)return;
   const glyph={H:[[0,0],[0,1],[0,.5],[1,.5],[1,0],[1,1]],W:[[0,1],[.2,0],[.5,.55],[.8,0],[1,1]],E:[[1,1],[0,1],[0,0],[1,0],[0,0],[0,.5],[.8,.5]],L:[[0,1],[0,0],[1,0]],I:[[.5,1],[.5,0]],T:[[0,1],[1,1],[.5,1],[.5,0]],'6':[[1,.9],[.3,1],[0,.7],[0,.15],[.28,0],[.9,.1],[1,.45],[.25,.55],[0,.45]],'4':[[.82,0],[.82,1],[.05,.38],[1,.38]]};
   for(const [j,ch] of [...'HWELITE64'].entries()){const pts=glyph[ch].map(([u,v])=>[dir*scale*(-.174+j*.046+u*.027+(v-.5)*.009),y+scale*(v*.058-.030),z+dir*.005]);
    for(let i=1;i<pts.length;i++)g.tube([pts[i-1],pts[i]],.0034,.0034,{sides:4,c:ink,m:satin});}
  };plate(prow,.431);plate(stern,.600);
  // Bonnet and hatch roundels are formed by real narrow dark/silver rings.
  disc(prow,0,.69,.016,[[.033,.025,.008,...chrome],[.025,.019,.012,...black],[.019,.001,.015,[.09,.28,.57],lens]]);
  blob(stern,[[-.351,.742,.806],[-.23,.755,.811],[.23,.755,.811],[.351,.742,.806]],ink,gloss,.012,{n:10,across:2,r0:.005,r1:.005});
  if(close)for(const start of [0,Math.PI]){
   grid(g,range(6,u=>[.018,.001].map(r=>prow(r*Math.cos(start+u*Math.PI/2),.69+r*Math.sin(start+u*Math.PI/2),.033))),[.84,.84,.82],gloss,true);
  }
  disc(stern,0,.807,.018,[[.026,.020,.008,...chrome],[.020,.001,.016,[.035,.16,.40],lens]]);
 }
}});
