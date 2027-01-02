// HNJ60 Elite 64: the actual 1990 BMW 318i Touring casting, not the road-car E30
// dimensions copied onto a generic estate. Mattel physical views 01-07 were
// registered to both axles; body stations, cabin envelope, glazing partitions,
// wheels and removable hood are independently constrained. Measured estimates.
import{tailor,shell}from'./road100-tailor.js?v=2';
import{fit,wipers}from'./road100-sport.js?v=2';
import{five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';
import{STRIDE,lin}from'./mesh.js?v=5';
const key='elite-hnj60',L=4.30,F=.735,WB=2.57,Z=F+WB,H0=.13,H1=1.37;
const CAB_B=1.89,CAB_C=3.79,SUN_D0=1.985,SUN_D1=2.45,SUN_W=.668;
const hw=d=>Math.min(mix(.47,.688,smooth((d-H0)/.25)),mix(.48,.688,smooth((H1-d)/.18)));
const arches=[[.332,.008,0,1],[.332,.008,0,1]];
// Follow the lifted cutout centre and actual stamped radius, including the
// straight returns below hub height. Ease the outer roll into the shoulder.
const archRoll=(axles,d,y,top)=>{
 const i=d<(F+Z)/2?0:1,[a,hub]=axles[i],[radius,lift]=arches[i];
 const gap=Math.hypot(d-a,Math.max(0,y-hub-lift))-radius;
 const roll=1-smooth((gap-.009)/.067);
 return .019*roll*smooth((top-y-.012)/.102);
};
const shape=fit({...shell,eliteCompactLOD:true,elitePrecisionLOD:true,fan:42,columns:17,front:F,length:L,sill:.10,arches,ownDoors:true,shoulder:[.068,.065],fairing:.047,crisp:.013,well:.52,studioCamber:.018,
 // In the reference side image the axle centres are at x≈962 and 310 px.
 // Overall overhangs ≈.72/.96m after normalising to WB; body side crease is
 // above the wheels and low skirts; use shallow hood and rear hatch shoulder.
 body:[[0,.69,.715,.765],[.055,.715,.743,.805],[.19,.738,.77,.836],[.40,.76,.79,.865],[.735,.788,.82,.887],[.98,.809,.828,.881],[1.22,.828,.838,.856],[1.37,.837,.844,.842],[1.62,.840,.846,.839],[2.07,.841,.847,.845],[2.40,.841,.847,.851],[2.78,.844,.85,.861],[3.10,.849,.86,.887],[3.305,.85,.861,.892],[3.64,.848,.855,.875],[3.92,.834,.847,.864],[4.15,.808,.838,.823],[4.30,.79,.803,.782]],
 // Formed bumper relief: recessed lamp masks, lower apron and two independent
 // impact-bar steps, all merged smoothly to the sides. No flat sticker nose.
 nose:[[.10,.069],[.135,.036],[.18,.015],[.23,.006],[.28,.014],[.345,.008],[.385,.022],[.423,.039],[.485,.020],[.59,.028],[.69,.035],[.73,.042]],
 tail:[[.10,.072],[.145,.038],[.19,.019],[.25,.012],[.31,.013],[.345,.031],[.4,.042],[.48,.027],[.60,.019],[.70,.018],[.79,.027]],sweep:[.067,.062],
 relief(a,y,dir){return dir<0?-.018*bump(y-.575,.13)*smooth((.98-a)/.12)-.024*bump(y-.24,.08)*smooth((.65-a)/.18):-.017*bump(y-.58,.105)*smooth((.96-a)/.12)-.028*bump(y-.18,.072)*smooth((.80-a)/.16);},
 // The near-side cabin aperture and far-side roof silhouette are different
 // outlines in the elevated official side photo. Fit both, not a taller
 // generic greenhouse. A roof bridge remains ahead of the raised insert.
 roof:[[1.36,.815],[1.47,.928],[1.58,1.061],[1.71,1.207],[1.81,1.307],[1.89,1.360],[2.03,1.380],[2.26,1.389],[2.60,1.394],[2.95,1.391],[3.34,1.385],[3.62,1.376],[3.78,1.350],[3.88,1.275],[4.03,1.098],[4.17,.816]],
 cabin:{a:1.34,b:CAB_B,c:CAB_C,d:4.18,base:.735,roof:.645,door:2.32,quarter:3.910,drop:.34,flat:true,crown:.026,round:.05,blend:.10,pull:[.034,.037,-.036,-.055],margin:[.935,.94],trim:.009,header:.047,
  // Correct painted A/D pillars and rounded, deep-black optical surrounds;
  // front opening narrows toward the roof and the hatch opening widens toward
  // its lower edge, but both retain a distinct thicker header/lower crossbar.
  separateGlazing:{inset:.022,lip:.010},glassTint:'#090b0e',physicalE30Join:true,rearGlassBow:.011,
  frontBacklight:[[0,.623],[.045,.652],[.14,.659],[.35,.632],[.58,.592],[.77,.561],[.93,.538],[1,.510]],
  rearBacklight:[[0,.533],[.07,.566],[.16,.583],[.35,.605],[.56,.629],[.75,.649],[.89,.652],[1,.624]],
  screenInset:[[.076,.887],[.045,.886]],frit:.82,sidePaintBelow:true,
  plan:z=>.007*smooth((1.75-z)/.36)+.009*smooth((z-3.55)/.46),
  dripRail:[1.91,3.72],dripRailPaint:true,roofHole:[(SUN_D0-CAB_B)/(CAB_C-CAB_B),(SUN_D1-CAB_B)/(CAB_C-CAB_B),SUN_W],
  // The earlier first-round mesh's B/C posts were 20-30px too far forward
  // against both registered axles; the photographed C post also leans toward
  // the front at its top. Trace the corrected upper/lower rails separately.
  sideProfile:[[1.345,.815,.815],[1.382,.823,.823],[1.465,.828,.898],[1.595,.831,1.033],[1.755,.838,1.207],[1.835,.843,1.284],[1.885,.843,1.316],[1.98,.844,1.319],[2.21,.845,1.321],[2.52,.846,1.322],[2.87,.847,1.321],[3.13,.847,1.318],[3.37,.847,1.315],[3.49,.847,1.312],[3.565,.847,1.307],[3.605,.847,1.286],[3.68,.847,1.185],[3.76,.849,1.067],[3.84,.849,.963],[3.882,.854,.911],[3.900,.861,.896],[3.910,.878,.878]],
  sidePillars:[[2.260,2.326],[3.197,3.321]],physicalPillarTaper:[[2.260,2.326,2.300,2.355,.22],[3.197,3.321,3.077,3.155,.34]],
 },seat:1.99,trimming:['#222326','#303033'],
 lid:{open:.43,start:H0,end:H1,half:hw,c:'#141518',m:[.62,.04,.3]},
 bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*smooth(f)+.010*bump(x-.52,.11)*smooth((d-.06)/.3)*(1-smooth((d-1.24)/.14));},
 sideWidth(d,y,{w,top,t,axles}){const middle=smooth((d-1.08)/.27)*smooth((3.02-d)/.26),lower=(.008*bump(y-.466,.024)-.006*bump(y-.325,.092)+.013*bump(y-.677,.030)-.012*bump(y-.593,.079))*middle;
  const apron=1-smooth((d-.30)/.11)+smooth((d-3.65)/.13);
  return w+apron*(.016*bump(y-.30,.070))-.033*unit((y-.665)/.19)**1.6-(.047-.026*middle)*smooth((.37-y)/.18)+lower+(.040*bump(d-F,.455)+.046*bump(d-Z,.49))
   *smooth((y-.20)/.20)*(1-.89*smooth((y-.625)/.105))-.004*t+archRoll(axles,d,y,top);},
 hem:(d,o)=>Math.max(o,.10),floor:()=>.105,eye:.09},[.318,.318])(WB);
// Eight thick, softly tapered bright spokes and low-profile tyre. visualRatio
// is the display rim proportion of the diecast only; performance tyre metadata
// remains the original estimate (the real 1:64 wheel is not a 20" road rim).
const wheel={...five,count:8,width:.032,taper:[1.31,.94,.86,1.39],visualRatio:.825,tone:'#d2ceca',cap:'#c5c2be',capRadius:.054,dish:.014,lip:.015,bright:true,polished:true,hub:true,caliper:'#393a3c'};
function module(ctx,fn){const{g,G,hero}=ctx,a=g.n;fn();if(hero)for(let i=a;i<g.n;i++){const o=i*STRIDE;g.v[o+13]=.59;g.v[o+14]=-.053;g.v[o+15]=G.z0;g.v[o+16]=24.5;}}
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const{ctx,g,dz,hi,hero,close,far,pick,prow,stern,side,bonnet,screen,twin,grid,range,line,crate,beam,joint,trim,rod,drum,blob,disc,box,paint,PAINT,ink,clear,LENS,LIGHT,chrome,gloss,satin,ruby,C}=t,black=[ink,satin],body=[paint,PAINT],tint=t.tint(paint,.56),darkGlass=[.028,.034,.042];
 // Actual HNJ60 black mask and four separate halogen/projector cups.
 // The physical toy has small smoked clear lenses over faceted plated
 // reflectors, not bright modern rings. All components stand distinctly
 // off the sculpted grille/white fender and are retained when hood is removed.
 const cupMat=C(.23,.64,.35),cupDark=lin('#343638'),cupBright=lin('#d2d0c5');
 const lensMat=[t.kit.GLASS[0],.115,.22,.85],lensColor=lin('#c7c3b5');
 const lampN=pick(32,18,8,6);
 const polar=(x,y,r,a,l)=>prow(x+r*Math.cos(a),y+r*Math.sin(a),l);
 const annulus=(x,y,r1,l1,r2,l2,col,mat,n=lampN,a0=0,a1=2*Math.PI)=>grid(g,range(n,u=>{const a=mix(a0,a1,u);return [polar(x,y,r1,a,l1),polar(x,y,r2,a,l2)];}),col,mat,true);
 const headlamp=(x,y,r,outer)=>{
  // Narrow actual black mounting lip and the tapered return of the cup wall.
  annulus(x,y,r*1.12,.012,r*1.03,.020,ink,satin);
  annulus(x,y,r*1.03,.020,r*.94,.026,lin('#252528'),gloss);
  if(close){
   // Segmented radial inner reflector facets with subdued silver highlights.
   // Each facet occupies a true annular sector of a concave physical dish.
   const petals=hero?16:8;
   for(let i=0;i<petals;i++){
    const a=2*Math.PI*i/petals,b=2*Math.PI*(i+1)/petals;
    const f=(outer?.24:.52)+(outer?.46:.40)*(.5+.5*Math.sin(i*2.399+(.65*Number(outer))));
    const col=cupDark.map((v,j)=>mix(v,cupBright[j],f));
    annulus(x,y,r*.94,.024,r*.38,.013,col,cupMat,hero?2:3,a,b);
    if(hero)annulus(x,y,r*.38,.013,r*.20,.016,col.map(v=>v*.55),cupMat,2,a,b);
   }
   annulus(x,y,r*.20,.016,r*.001,.022,outer?lin('#a39a81'):lin('#d7d6cb'),cupMat);
  }else annulus(x,y,r*.94,.024,r*.001,.016,lin('#6b6c67'),cupMat);
  // Independent outwardly convex smoked lens; display mesh uses transmissive
  // glazing to reveal the dished reflector, while lower LODs use dark solid lenses.
  const rings=close?[[.99,.028],[.89,.035],[.56,.041],[.20,.044],[.0006,.045]]:[[.99,.028],[.60,.039],[.0006,.044]];
  for(let i=1;i<rings.length;i++)annulus(x,y,r*rings[i-1][0],rings[i-1][1],r*rings[i][0],rings[i][1],close?lensColor:lin(outer?'#65625e':'#98988f'),close?lensMat:LENS);
 };
 twin(()=>{
  blob(prow,[[.164,.485,.688],[.220,.478,.694],[.56,.482,.693],[.69,.487,.686],[.763,.516,.659]],ink,satin,.008,{n:pick(24,15,10,5),across:3,r0:.012,r1:.022});
  headlamp(.374,.585,.077,false);headlamp(.581,.585,.079,true);
  // Thin rounded dark openings and silver kidney lips, distinct black vertical
  // slots and the grille's horizontal louvres between each lamp.
  blob(prow,[[.013,.511,.697],[.031,.495,.705],[.132,.500,.702],[.170,.520,.683]],ink,satin,.017,{n:pick(14,10,7,4),across:3,r0:.012,r1:.012,rim:hi?[.0055,...chrome,.014]:null});
  if(close){
   for(let j=0;j<5;j++)line(prow,[[.034+j*.025,.516],[.037+j*.025,.688]],.0030,[.044,.045,.045],gloss,.031);
   for(let j=0;j<5;j++){const y=.512+j*.032;
    line(prow,[[.177,y],[.282,y]],.0036,[.082,.083,.082],gloss,.012);
    line(prow,[[.465,y],[.486,y]],.0032,[.060,.060,.060],gloss,.012);
    if(j>0&&j<4)line(prow,[[.668,y],[.727,y]],.0030,[.056,.056,.056],gloss,.012);
   }
  }
  blob(prow,[[.530,.319,.397],[.607,.318,.403],[.720,.320,.402],[.735,.330,.392]],lin('#b76511'),gloss,.007,{n:pick(12,8,6,3),r0:.009,r1:.010});
  blob(prow,[[.539,.326,.391],[.607,.324,.397],[.713,.326,.395],[.729,.335,.387]],lin('#f5a82c'),LENS,.016,{n:pick(14,10,6,3),r0:.009,r1:.010});
  if(hi){
   blob(prow,[[.620,.224,.286],[.715,.223,.286],[.751,.232,.277]],[.21,.22,.21],gloss,.007,{n:10,r0:.007,r1:.008});
   blob(prow,[[.628,.229,.282],[.715,.228,.281],[.743,.235,.274]],[.68,.69,.66],LENS,.014,{n:12,r0:.008,r1:.010});
  }
  blob(prow,[[.255,.188,.280],[.353,.175,.285],[.511,.178,.279]],ink,satin,.008,{n:pick(13,10,6,4),r0:.009,r1:.012});
 });
 blob(prow,[[-.23,.177,.286],[-.13,.165,.294],[0,.164,.294],[.13,.165,.294],[.23,.177,.286]],ink,satin,.012,{n:pick(25,16,12,6),r0:.011,r1:.011});
 if(hi){for(const x of [-.172,-.11,-.047,.047,.11,.172])line(prow,[[x,.184],[x,.274]],.006,[.20,.21,.22],satin,.019);line(prow,[[-.218,.231],[.218,.231]],.006,[.19,.2,.21],satin,.018);}
 // prow/stern are true corner-wrap maps: let the impact strip run onto
 // the flank as one continuous swept part instead of disconnected line decals.

 beam(prow,.803,[[.104,-.004],[.121,.036],[.142,.056],[.193,.048],[.209,-.004]],()=>[0,0,1],body);
 // Real separate hood, paint and underside share the exact opening. Remains
 // rigid when lifted sideways; the lamp mask and fenders never move with it.
 module(ctx,()=>{const n=pick(26,16,10,5),w=pick(15,11,8,5);grid(g,range(n,u=>{const d=mix(H0+.002,H1-.002,u);return range(w,v=>bonnet(d,mix(-hw(d)+.003,hw(d)-.003,v),.009));}),paint,PAINT,false);
 if(!far)grid(g,range(n,u=>{const d=mix(H0+.002,H1-.002,u);return range(w,v=>bonnet(d,mix(-hw(d)+.003,hw(d)-.003,v),-.012));}),paint.map(x=>x*.60),C(.43,.02,.26),true);
 if(hero){
  // Close all four edges of the moving stamping, including the curved sides.
  for(const sign of [-1,1])grid(g,range(n,u=>{
   const d=mix(H0+.002,H1-.002,u);
   return [-.012,.009].map(h=>bonnet(d,sign*(hw(d)-.003),h));
  }),paint,PAINT,sign>0);
  for(const d of [H0+.002,H1-.002])grid(g,[-.012,.009].map(h=>range(w,v=>bonnet(d,mix(-hw(d)+.003,hw(d)-.003,v),h))),paint,PAINT,d>H0+.002);
 }
 });
 if(hero){
  const alloy=[.55,.56,.56],bBlue=lin('#118cc7'),brace=lin('#e22123');
  box(0,.46,.752,.56,.22,.86,ink,satin);
  g.loft([[.35,.29,.56,.65],[.43,.35,.56,.70],[1.055,.35,.57,.704],[1.14,.30,.57,.65]].map(([d,w,bot,top])=>({x:0,z:dz(d),w,bot,top,e:4})),{seg:18,sub:2,c:ink,m:satin});
  box(-.09,.709,.746,.24,.028,.58,alloy,C(.25,.69,.35));
  for(let j=0;j<7;j++)rod([[-.21,.728,.474+j*.086],[.028,.728,.474+j*.086]],.006,alloy,C(.25,.59,.37),6);
  // Black six curved intake runners along silver S54 cover, red strut bar and
  // distinct bright blue tubs at each side. These are visible in source 01.
  for(let j=0;j<6;j++){const d=.44+j*.10;rod([[.12,.686,d],[.24,.693,d],[.32,.655,d+.05]],.025,...black,8);rod([[-.20,.66,d],[-.30,.645,d],[-.36,.615,d]],.014,...black,7);}
  twin(()=>{box(.49,.585,.89,.27,.15,.51,bBlue,gloss);diskCap(.49,.70,1.07);});
  function diskCap(x,y,d){drum([x,y,d],'y',[[.070,-.015],[.076,-.006],[.068,.008],[.014,.010]],brace,C(.23,.12,.7),12);}
  rod([[-.51,.713,1.19],[-.28,.745,1.205],[.28,.745,1.205],[.51,.713,1.19]],.022,brace,gloss,10);
  box(.0,.605,.23,1.05,.24,.073,ink,satin);for(let j=0;j<4;j++)rod([[-.46,.60+j*.029,.185],[.46,.60+j*.029,.185]],.005,alloy,satin,6);
  drum([-.40,.58,3.62],'z',[[.059,-.13],[.070,-.10],[.070,.10],[.055,.145],[.02,.16]],bBlue,gloss,16);
 }
 // Four doors with carefully rounded stamped seams, black recessed handles,
 // body-coloured deep long rocker moulding, wraparound bumper rubber strip.
 for(const [a,b]of [[1.32,2.293],[2.326,3.235]]){
  const cut=b>3?[[2.253,.183],[2.42,.183],[2.79,.184],[b-.334,.184],[b-.325,.31],[b-.292,.445],[b-.217,.586],[b-.095,.684],[b,.748],[b,.829]]:[[a,.829],[a-.023,.712],[a-.012,.245],[a+.032,.183],[b-.04,.183],[b+.004,.302],[b+.002,.65],[b,.829]];
  joint(side,cut,.005,t.tint(paint,.32));
  if(hi)twin(()=>{blob(side,[[b-.246,.708,.757],[b-.219,.700,.763],[b-.120,.700,.763],[b-.102,.708,.757]],t.tint(paint,.55),PAINT,.006,{n:8,r0:.006,r1:.007});blob(side,[[b-.242,.718,.754],[b-.110,.718,.754]],ink,satin,.016,{n:7,r0:.005,r1:.005});});
 }
 twin(()=>{
  if(hi){rod([[.711,.866,1.44],[.811,.922,1.47]],.018,...black,7);g.loft([[1.40,.801,.031,.906,.950],[1.44,.821,.081,.901,.964],[1.52,.817,.082,.899,.960],[1.56,.801,.045,.906,.948]].map(([d,x,w,bot,top])=>({x,z:dz(d),w,bot,top,e:3})),{seg:close?12:8,sub:1,c:paint,m:PAINT});}
  // Deep rocker in the photographed white aero kit. Curved cross section
  // bridges between the wheel arcs; no silver floating or skinny bar.
  grid(g,range(pick(28,18,10,5),u=>{const d=mix(F+.347,Z-.347,u),f=.81+.19*smooth(u/.08)*smooth((1-u)/.08);return [[.10,.002],[.110,.046*f],[.128,.054*f],[.206,.051*f],[.232,.046*f],[.247,.028*f],[.253,.002]].map(([y,x])=>side(d,y,x));}),paint,PAINT,true);
 });
 joint(side,[[.19,.681],[.86,.682],[1.31,.677],[2.03,.674],[2.70,.675],[3.28,.678],[3.78,.679],[4.12,.685]],.0028,t.tint(paint,.64));
 // Rubber returns terminate at the wheel openings.
 for(const [face,end,h,lift] of [[prow,1.095,.418,.014],[stern,1.365,.361,.022]]){
  // Sample the corner separately so the strip stays proud of the bumper.
  const section=[[h-.016,-.002],[h-.010,lift*.8],[h+.009,lift],[h+.016,-.002]];
  beam(face,.735,section,undefined,black);
  beam(face,end,section,x=>[0,0,1-.40*smooth((x-end+.032)/.032)],black,.735);
 }
 // Right-hand square fuel-filler stamped recess, physically bounded.
 if(hi)line(side,[[3.686,.506],[3.686,.621],[3.699,.633],[3.837,.633],[3.849,.621],[3.849,.506],[3.835,.493],[3.699,.493],[3.686,.506]],.004,t.tint(paint,.39),satin,.006);
 // The pop-up glass panel is fixed in the physical casting. A separate
 // stationary painted roof cut, real deep rubber reveal, and raised glass slab
 // form the photo's perimeter. The front edge remains hinged to the opening,
 // the rear edge stands proud; the upper metal header is not merged with it.
 const ns=pick(14,10,6,3),us=pick(16,12,6,4);
 const roofAt=(d,u)=>screen(1,unit((d-CAB_B)/(CAB_C-CAB_B)),u*SUN_W);
 const stationary=(d,u,h=0)=>{const q=roofAt(d,u);return [q[0],q[1]+h,q[2]];};
 const perimeter=[[SUN_D0,-1],[SUN_D0,1],[SUN_D1,1],[SUN_D1,-1],[SUN_D0,-1]];
 const outline=(a,b,w)=>[[a,-w],[a,w],[b,w],[b,-w],[a,-w]];
 const darkwell=range(ns,t=>range(us,u=>stationary(mix(SUN_D0,SUN_D1,t),mix(-1,1,u),-.035)));
 grid(g,darkwell,[.012,.014,.016],satin,true);
 const wall=(d,u)=>[stationary(d,u,-.031),stationary(d,u,-.004)];
 const edges=([a,u],[b,v])=>range(pick(12,8,5,3),f=>wall(mix(a,b,f),mix(u,v,f)));
 for(let i=1;i<perimeter.length;i++)grid(g,edges(perimeter[i-1],perimeter[i]),ink,satin,i===1||i===4);
 // Fixed roof gasket follows the actual crown and corner parameters.
 g.tube(perimeter.map(([d,u])=>stationary(d,u,.003)),.009,.007,{sides:close?7:5,c:ink,m:satin,up:[0,1,0]});
 const sun=(d,u,h=0)=>{const a=unit((d-SUN_D0)/(SUN_D1-SUN_D0)),q=roofAt(d,u);return [q[0],1.389+.116*a-.006*u*u+h,q[2]];};
 const plate=(a,b,w,h,mat,col,rev=false)=>grid(g,range(ns,u=>range(us,v=>sun(mix(a,b,u),mix(-w,w,v),h))),col,mat,rev);
 plate(SUN_D0+.012,SUN_D1-.011,.972,-.024,satin,ink,true);
 plate(SUN_D0+.013,SUN_D1-.012,.965,.001,gloss,[.025,.029,.031]);
 const slab=outline(SUN_D0+.012,SUN_D1-.011,.972);
 for(let i=1;i<slab.length;i++){const[a,u]=slab[i-1],[b,v]=slab[i];
  grid(g,range(pick(12,8,5,3),f=>[-.024,.001].map(h=>sun(mix(a,b,f),mix(u,v,f),h))),ink,satin,i===2||i===3);}
 const outer=outline(SUN_D0+.009,SUN_D1-.008,.986).map(([d,u])=>sun(d,u,.002));
 g.tube(outer,.009,.008,{sides:close?7:5,c:ink,m:satin,up:[0,1,0]});
 if(hi){const rim=outline(SUN_D0+.023,SUN_D1-.022,.936).map(([d,u])=>sun(d,u,.004));g.tube(rim,.005,.0045,{sides:5,c:[.24,.23,.19],m:gloss,up:[0,1,0]});
  for(const u of[-.72,.72]){const a=stationary(SUN_D0+.045,u,-.007),b=sun(SUN_D0+.055,u,-.024);g.tube([a,b],.013,.011,{sides:6,c:ink,m:satin,up:[0,0,1]});}}
 // Roof spoiler is a SOLID cast continuation of the hatch header. The
 // real roof has raised end haunches, not a suspended racing aero plane.
 // Inner leading edge follows the actual roof's crown, with a continuous
 // lower return connected to the rear header beneath both end haunches.
 const spoiler=(u,v,k)=>{
  const t=2*u-1,e=smooth((Math.abs(t)-.78)/.22);
  const d=mix(3.64+.018*e,3.990-.027*e-.014*t*t,v);
  const q=d<CAB_C?screen(1,unit((d-CAB_B)/(CAB_C-CAB_B)),t):screen(2,unit((d-CAB_C)/(4.18-CAB_C)),t);
  const x=mix(q[0],(.668-.019*smooth((v-.76)/.24))*t,smooth(v/.73)),bottom=mix(q[1]-.008,1.346+.011*e+.045*v*v,smooth(v/.72));
  const top=Math.max(bottom+.014,mix(q[1]+.006,1.396+.014*e+.027*v*v+.007*Math.sin(Math.PI*v),smooth(v/.62)));
  return [x,k<0?bottom:top,dz(d)];
 };
 const sn=pick(22,14,8,4),sv=pick(13,8,5,3);
 for(const k of[-1,1])grid(g,range(sv,v=>range(sn,u=>spoiler(u,v,k))),paint,PAINT,k<0);
 for(const v of[0,1])grid(g,range(sn,u=>[-1,1].map(k=>spoiler(u,v,k))),paint,PAINT,v===1);
 for(const u of[0,1])grid(g,range(sv,v=>[-1,1].map(k=>spoiler(u,v,k))),paint,PAINT,u===0);
 // Original tail lamps are separate clear coloured castings in shallow
 // recessed red-brown mounts; the lens wraps slightly around the rear corner.
 // Upper/lower red compartments and the amber end have real moulded bevels
 // and a narrow divider. The outer shell has its own thickness, not a black
 // rectangular picture, and no exaggerated 360-degree black border.
 const lampLower=x=>.494+.010*smooth((x-.66)/.12);
 const lampUpper=x=>.665-.020*smooth((x-.67)/.11);
 const lensAmber=C(.125,.025,.94);
 const tailColor={high:lin('#c92010'),low:lin('#f52d13'),amber:lin('#f39317'),amberLow:lin('#ffae27')};
 const cell=(x0,x1,v0,v1,c,mat,end0=false,end1=false)=>{
  const n=pick(10,9,5,3),nv=pick(4,4,2,1);
  const row=(u,v,k)=>{const x=mix(x0,x1,u),lo=lampLower(x),hi=lampUpper(x),q=mix(v0,v1,v),gx=unit((x-.304)/(.783-.304));
   const edge=smooth(gx/.060)*smooth((1-gx)/.060),yy=mix(mix(lo,hi,.5),mix(lo,hi,q),.82+.18*edge);
   const crown=.0045*Math.sin(Math.PI*q)+.003*Math.sin(Math.PI*gx);
   return stern(x,yy,k===0?.010:.024+crown*edge);
  };
  grid(g,range(n,u=>range(nv,v=>row(u,v,1))),c,mat);
  if(close){
   const border=c.map(z=>z*.60);
   for(const v of [0,1])grid(g,range(n,u=>[row(u,v,0),row(u,v,1)]),border,mat,v===1);
   for(const u of [0,1])grid(g,range(nv,v=>[row(u,v,0),row(u,v,1)]),border,mat,u===0);
  }
 };
 // A continuous transparent coloured outer cover over the independently
 // partitioned reflector cells. Rounded corners and the actual moulded
 // sidewall form a shallow solid prism; the front remains real tinted glass,
 // not an opaque red-painted shell. Use the same curvature across partitions.
 const tailCover=(x0,x1,c)=>{
  const n=hero?10:7,nv=hero?4:3;
  const at=(u,v,outer)=>{
   const x=mix(x0,x1,u),gx=unit((x-.299)/(.788-.299)),edge=smooth(gx/.067)*smooth((1-gx)/.067);
   const lo=lampLower(x)-.002,hi=lampUpper(x)+.002,y=mix(mix(lo,hi,.5),mix(lo,hi,v),.80+.20*edge);
   const crown=.006*Math.sin(Math.PI*v)+.003*Math.sin(Math.PI*gx);
   return stern(x,y,outer?.032+crown*edge:.013);
  };
  grid(g,range(n,u=>range(nv,v=>at(u,v,true))),c,lensMat);
  for(const v of [0,1])grid(g,range(n,u=>[at(u,v,false),at(u,v,true)]),c,lensMat,v===1);
  for(const u of [0,1])grid(g,range(nv,v=>[at(u,v,false),at(u,v,true)]),c,lensMat,u===0);
 };
 twin(()=>{
  blob(stern,[[.289,.498,.660],[.318,.491,.667],[.60,.491,.665],[.72,.497,.653],[.786,.513,.641]],lin('#713125'),gloss,.007,{n:pick(22,14,8,4),r0:.012,r1:.013});
  // The ribbed corner return turns away from the rear reflector face.
  blob(stern,[[.781,.508,.643],[.805,.511,.640],[.858,.524,.631],[.872,.539,.614]],lin('#ed891c'),lensAmber,.022,{n:12,across:close?4:1,r0:.004,r1:.008});
  cell(.304,.483,.508,.990,tailColor.high,LIGHT,true);
  cell(.486,.652,.508,.990,tailColor.high,LIGHT);
  cell(.304,.483,.010,.496,tailColor.low,LIGHT,true);
  cell(.486,.652,.010,.496,tailColor.low,LIGHT);
  cell(.656,.783,.508,.990,tailColor.amber,lensAmber,false,true);
  cell(.656,.783,.010,.496,tailColor.amberLow,lensAmber,false,true);
  if(close){tailCover(.299,.654,lin('#ed4123'));tailCover(.654,.788,lin('#ffb749'));}
  if(close){
   // The visible lens divisions are the actual thin moulded transparent ribs,
   // limited to the physical one horizontal and two vertical compartments.
   line(stern,[[.312,.575],[.47,.575],[.64,.575],[.768,.575]],.0025,lin('#ed7445'),gloss,.0315);
   line(stern,[[.484,.502],[.484,.657]],.0022,lin('#b72711'),gloss,.0315);
   line(stern,[[.654,.503],[.654,.654]],.0026,lin('#e6691d'),gloss,.0315);
   // Small fine internal prism ribs towards the amber outer corner.
   if(hero)for(const xx of [.686,.708,.731,.753])line(stern,[[xx,.513],[xx,.567]],.0014,lin('#c06a12'),gloss,.035);
  }
  blob(stern,[[.43,.145,.238],[.55,.147,.24],[.62,.16,.226]],ink,satin,.008,{n:pick(11,8,6,3),r0:.009,r1:.009});
 });
 // Plate mount and hatch handle are independent surfaces; atlas supplies the
 // exact ON TOUR printed plate and badge, limited to this physical edition.
 blob(stern,[[-.184,.482,.635],[-.145,.473,.643],[.145,.473,.643],[.184,.482,.635]],ink,satin,.014,{n:pick(17,11,7,4),r0:.010,r1:.010});
 blob(stern,[[-.149,.502,.617],[.149,.502,.617]],paint,PAINT,.030,{n:pick(12,10,6,3),r0:.007,r1:.007});
 if(hi)blob(stern,[[-.08,.659,.686],[.08,.659,.686]],ink,satin,.013,{n:8,r0:.005,r1:.005});

 // The lower bumper lip sits BELOW the two recessed vents, so it must
 // not cover them with a second full-width overlay. One exposed exhaust is
 // visible at the rear left in physical view 07, not a mirrored dual system.
 beam(stern,.791,[[.104,-.009],[.117,.024],[.135,.042],[.145,.024],[.154,-.003]],()=>[0,0,1],body);
 beam(stern,.785,[[.155,-.004],[.186,.024],[.222,.030],[.253,-.004]],()=>[0,0,1],body,.665);
 if(hi)drum([-.53,.164,L-.048],'z',[[.035,-.085],[.036,.039],[.028,.043],[.023,.017]],...chrome,close?18:10);
 if(hi){blob(stern,[[-.34,.149,.211],[.34,.149,.211]],[.35,.36,.37],satin,.016,{n:12,r0:.013,r1:.013});if(close)wipers(t,...black);}
}});
