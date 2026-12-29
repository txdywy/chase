// HNJ60 Elite 64: the actual 1990 BMW 318i Touring casting, not the road-car E30
// dimensions copied onto a generic estate. Mattel physical views 01-07 were
// registered to both axles; body stations, cabin envelope, glazing partitions,
// wheels and removable hood are independently constrained. Measured estimates.
import{tailor,shell,lipOver}from'./road100-tailor.js?v=1';
import{fit,wipers}from'./road100-sport.js?v=1';
import{five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';
import{STRIDE,lin}from'./mesh.js?v=5';
const key='elite-hnj60',L=4.30,F=.735,WB=2.57,Z=F+WB,H0=.13,H1=1.37;
const hw=d=>Math.min(mix(.47,.688,smooth((d-H0)/.25)),mix(.48,.688,smooth((H1-d)/.18)));
const shape=fit({...shell,eliteCompactLOD:true,elitePrecisionLOD:true,fan:30,columns:13,front:F,length:L,sill:.10,arches:[[.332,.008,0,1],[.332,.008,0,1]],ownDoors:true,shoulder:[.068,.065],fairing:.047,crisp:.013,well:.52,studioCamber:.018,
 // In the reference side image the axle centres are at x≈962 and 310 px.
 // Overall overhangs ≈.72/.96m after normalising to WB; body side crease is
 // above the wheels and low skirts; use shallow hood and rear hatch shoulder.
 body:[[0,.69,.715,.765],[.055,.715,.743,.805],[.19,.738,.77,.836],[.40,.76,.79,.865],[.735,.788,.82,.887],[.98,.809,.828,.881],[1.22,.828,.838,.856],[1.37,.837,.844,.842],[1.62,.840,.846,.839],[2.07,.841,.847,.845],[2.40,.841,.847,.851],[2.78,.844,.85,.861],[3.10,.849,.86,.887],[3.305,.85,.861,.892],[3.64,.848,.855,.875],[3.92,.834,.847,.864],[4.15,.808,.838,.823],[4.30,.79,.803,.782]],
 // Formed bumper relief: recessed lamp masks, lower apron and two independent
 // impact-bar steps, all merged smoothly to the sides. No flat sticker nose.
 nose:[[.10,.069],[.135,.036],[.18,.015],[.23,.006],[.28,.014],[.345,.008],[.385,.022],[.423,.039],[.485,.020],[.59,.028],[.69,.035],[.73,.042]],
 tail:[[.10,.072],[.145,.038],[.19,.019],[.25,.012],[.31,.013],[.345,.031],[.4,.042],[.48,.027],[.60,.019],[.70,.018],[.79,.027]],sweep:[.067,.062],
 relief(a,y,dir){return dir<0?-.018*bump(y-.575,.13)*smooth((.98-a)/.12)-.024*bump(y-.24,.08)*smooth((.65-a)/.18):-.017*bump(y-.58,.105)*smooth((.96-a)/.12)-.028*bump(y-.18,.072)*smooth((.80-a)/.16);},
 roof:[[1.39,.818],[1.49,.935],[1.64,1.10],[1.80,1.275],[1.92,1.35],[2.02,1.390],[2.25,1.405],[2.60,1.413],[3.00,1.409],[3.39,1.402],[3.66,1.387],[3.77,1.355],[3.89,1.245],[4.03,1.065],[4.17,.816]],
 cabin:{a:1.36,b:1.99,c:3.755,d:4.18,base:.735,roof:.645,door:2.25,quarter:3.94,drop:.31,flat:true,crown:.019,round:.05,blend:.10,pull:[.034,.037,-.036,-.055],margin:[.92,.86],trim:.018,header:.064,
  separateGlazing:{inset:.015,lip:.009},glassTint:'#0a0d12',rearGlassBow:.013,rearTaper:[.92,1.02],screenInset:[[.028,.965],[.055,.967]],frit:.82,
  dripRail:[1.97,3.71],roofHole:[.025,.285,.66],
  // Three physical daylight openings; explicit envelope rather than tapering
  // generic tall estate glass; the B/C posts split the actual glass mesh.
  sideProfile:[[1.39,.838,.838],[1.44,.839,.885],[1.57,.841,1.045],[1.71,.842,1.170],[1.82,.843,1.258],[1.92,.843,1.300],[2.06,.842,1.308],[2.24,.842,1.309],[2.55,.844,1.310],[2.87,.846,1.309],[3.13,.846,1.305],[3.37,.846,1.304],[3.55,.846,1.295],[3.67,.845,1.260],[3.76,.845,1.170],[3.85,.846,1.035],[3.925,.847,.847],[3.94,.847,.847]],
  sidePillars:[[2.19,2.27],[3.13,3.215]],pillarSlants:[[2.23,.035,.30],[3.17,-.075,.28]],
 },seat:1.99,trimming:['#222326','#303033'],
 lid:{open:.43,start:H0,end:H1,half:hw,c:'#141518',m:[.62,.04,.3]},
 bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*smooth(f)+.010*bump(x-.52,.11)*smooth((d-.06)/.3)*(1-smooth((d-1.24)/.14));},
 sideWidth(d,y,{w,top,t,axles}){const middle=smooth((d-1.08)/.27)*smooth((3.02-d)/.26),lower=.018*bump(y-.49,.16)*middle;
  return w-.022*unit((y-.64)/.22)**1.5-.047*smooth((.37-y)/.18)+lower+.026*bump(d-F,.40)*smooth((y-.26)/.24)+.030*bump(d-Z,.43)*smooth((y-.26)/.24)-.004*t+lipOver(axles,d,y,top,.013);},
 hem:(d,o)=>Math.max(o,.10),floor:()=>.105,eye:.09},[.318,.318])(WB);
// Eight thick, softly tapered bright spokes and low-profile tyre. visualRatio
// is the display rim proportion of the diecast only; performance tyre metadata
// remains the original estimate (the real 1:64 wheel is not a 20" road rim).
const wheel={...five,count:8,width:.022,taper:[1.18,.85,.92,1.23],visualRatio:.825,tone:'#c7c9c8',cap:'#aeb1b2',capRadius:.051,dish:.012,lip:.014,bright:true,polished:true,hub:true,caliper:'#393a3c'};
function module(ctx,fn){const{g,G,hero}=ctx,a=g.n;fn();if(hero)for(let i=a;i<g.n;i++){const o=i*STRIDE;g.v[o+13]=0;g.v[o+14]=0;g.v[o+15]=G.z0;g.v[o+16]=24.5;}}
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const{ctx,g,dz,hi,hero,close,far,pick,prow,stern,side,bonnet,screen,twin,grid,range,line,crate,beam,joint,trim,rod,drum,blob,disc,box,paint,PAINT,ink,clear,LENS,LIGHT,chrome,gloss,satin,ruby,C}=t,black=[ink,satin],body=[paint,PAINT],tint=t.tint(paint,.56),darkGlass=[.028,.034,.042];
 // The photographed black front panel is slightly inboard of the fenders.
 // Four real circular opaque-dark lamp housings, polished projector edges,
 // smoked outer lens and inner reflectors (not four solid white flat discs).
 twin(()=>{
  blob(prow,[[.180,.493,.683],[.240,.484,.693],[.56,.478,.693],[.68,.485,.686],[.755,.515,.662]],ink,satin,.010,{n:pick(22,14,10,5),across:3,r0:.012,r1:.022});
  for(const [x,r]of [[.322,.087],[.586,.091]])disc(prow,x,.590,.015,hi?[[r*1.13,r,.002,[.10,.10,.11],satin],[r,r*.85,.006,[.30,.32,.32],gloss],[r*.85,r*.43,.009,[.047,.052,.056],LENS],[r*.43,.0005,.013,[.26,.27,.28],LENS]]:[[r,.0005,.009,[.12,.13,.14],LENS]]);
  // Upright kidney grilles: black aperture separated by the white rib and
  // thin bright cast border. Each slot's relief is physically represented.
  blob(prow,[[.015,.510,.698],[.038,.497,.705],[.133,.499,.702],[.167,.521,.683]],ink,satin,.019,{n:pick(14,10,7,4),across:3,r0:.014,r1:.012,rim:hi?[.007,...chrome,.011]:null});
  if(hi)for(let i=0;i<4;i++)line(prow,[[.042+i*.027,.519],[.044+i*.027,.686]],.0036,[.30,.31,.32],gloss,.032);
  // The bumper lamps are rectangular clear/orange, lower recesses three-part.
  blob(prow,[[.530,.319,.397],[.607,.318,.403],[.720,.320,.402],[.735,.330,.392]],t.kit.amber,LENS,.012,{n:pick(12,8,6,3),r0:.009,r1:.010});
  if(hi)blob(prow,[[.62,.224,.286],[.715,.223,.286],[.751,.232,.277]],[.56,.58,.60],LENS,.010,{n:10,r0:.007,r1:.008});
  blob(prow,[[.255,.188,.280],[.353,.175,.285],[.511,.178,.279]],ink,satin,.008,{n:pick(13,10,6,4),r0:.009,r1:.012});
 });
 blob(prow,[[-.23,.177,.286],[-.13,.165,.294],[0,.164,.294],[.13,.165,.294],[.23,.177,.286]],ink,satin,.012,{n:pick(25,16,12,6),r0:.011,r1:.011});
 if(hi){for(const x of [-.172,-.11,-.047,.047,.11,.172])line(prow,[[x,.184],[x,.274]],.006,[.20,.21,.22],satin,.019);line(prow,[[-.218,.231],[.218,.231]],.006,[.19,.2,.21],satin,.018);}
 // prow/stern are true corner-wrap maps: let the impact strip run onto
 // the flank as one continuous swept part instead of disconnected line decals.
 beam(prow,1.055,[[.403,-.003],[.409,.008],[.425,.012],[.434,-.003]],()=>[0,0,1],black);
 beam(prow,.803,[[.104,-.004],[.121,.036],[.142,.056],[.193,.048],[.209,-.004]],()=>[0,0,1],body);
 // Real separate hood, paint and underside share the exact opening. Remains
 // rigid when lifted sideways; the lamp mask and fenders never move with it.
 module(ctx,()=>{const n=pick(26,16,10,5),w=pick(15,11,8,5);grid(g,range(n,u=>{const d=mix(H0+.002,H1-.002,u);return range(w,v=>bonnet(d,mix(-hw(d)+.003,hw(d)-.003,v),.009));}),paint,PAINT,false);
 if(!far)grid(g,range(n,u=>{const d=mix(H0+.002,H1-.002,u);return range(w,v=>bonnet(d,mix(-hw(d)+.003,hw(d)-.003,v),-.012));}),paint.map(x=>x*.60),C(.43,.02,.26),true);});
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
 for(const [a,b]of [[1.34,2.24],[2.27,3.18]]){
  const cut=b>3?[[a,.829],[a-.023,.71],[a-.012,.244],[a+.03,.184],[b-.285,.184],[b-.267,.31],[b-.223,.445],[b-.163,.586],[b-.072,.684],[b,.748],[b,.829]]:[[a,.829],[a-.023,.712],[a-.012,.245],[a+.032,.183],[b-.04,.183],[b+.016,.302],[b+.014,.65],[b,.829]];
  joint(side,cut,.0035,tint);
  if(hi)twin(()=>{blob(side,[[b-.235,.714,.753],[b-.218,.709,.758],[b-.125,.709,.758],[b-.115,.714,.753]],paint,PAINT,.006,{n:8,r0:.006,r1:.007});blob(side,[[b-.212,.721,.747],[b-.139,.721,.747]],ink,satin,.016,{n:7,r0:.005,r1:.005});});
 }
 twin(()=>{
  if(hi){rod([[.711,.866,1.44],[.811,.922,1.47]],.018,...black,7);g.loft([[1.40,.801,.031,.906,.950],[1.44,.821,.081,.901,.964],[1.52,.817,.082,.899,.960],[1.56,.801,.045,.906,.948]].map(([d,x,w,bot,top])=>({x,z:dz(d),w,bot,top,e:3})),{seg:close?12:8,sub:1,c:paint,m:PAINT});}
  // Deep rocker in the photographed white aero kit. Curved cross section
  // bridges between the wheel arcs; no silver floating or skinny bar.
  grid(g,range(pick(28,18,10,5),u=>{const d=mix(F+.347,Z-.347,u),f=.55+.45*smooth(u/.14)*smooth((1-u)/.14);return [[.11,.004],[.124,.030*f],[.167,.037*f],[.205,.025*f],[.233,.002]].map(([y,x])=>side(d,y,x));}),paint,PAINT);
 });
 joint(side,[[.19,.712],[.86,.746],[1.31,.775],[2.03,.782],[2.70,.786],[3.28,.792],[3.78,.787],[4.12,.746]],.0021,t.tint(paint,.85));
 // Right-hand square fuel-filler stamped recess, physically bounded.
 if(hi)line(side,[[3.63,.542],[3.64,.653],[3.78,.657],[3.81,.642],[3.81,.548],[3.78,.537],[3.63,.542]],.0032,t.tint(paint,.55),satin,.006);
 // The photographed black pop-up sunroof is a fixed raised insert over a
 // genuinely cut roof aperture (not an extra opening advertised in the UI).
 // Front edge low / rear edge raised. The rounded metallic and rubber rim is
 // kept separate from the smoky plate with a tiny dark visible aperture well.
 const dS=1.99+(3.755-1.99)*.025,dE=1.99+(3.755-1.99)*.285,W=.43;
 const sun=(d,u,h=0)=>[u*W,1.411+.095*unit((d-dS)/(dE-dS))-.006*u*u+h,dz(d)];
 const ns=pick(14,10,6,3),us=pick(16,12,6,4),plate=(a,b,w,h,mat,col,rev=false)=>grid(g,range(ns,u=>range(us,v=>sun(mix(a,b,u),mix(-w,w,v),h))),col,mat,rev);
 plate(dS+.013,dE-.012,.94,-.032,satin,ink,true);
 const ring=[[dS-.006,-1],[dS-.006,1],[dE+.006,1],[dE+.006,-1],[dS-.006,-1]],outer=ring.map(([d,u])=>sun(d,u,.001));
 g.tube(outer,.010,.010,{sides:close?7:5,c:ink,m:satin,up:[0,1,0]});
 plate(dS+.020,dE-.017,.928,.001,gloss,[.034,.031,.026]);
 if(hi){const rim=[[dS+.017,-.93],[dS+.017,.93],[dE-.014,.93],[dE-.014,-.93],[dS+.017,-.93]].map(([d,u])=>sun(d,u,.005));g.tube(rim,.003,.003,{sides:5,c:[.20,.19,.16],m:gloss,up:[0,1,0]});}
 // Roof lip joins the painted roof, with thicker rounded ends and a slightly
 // recessed centre. Top/bottom and outer end faces are closed 3D geometry.
 const spoiler=(u,v,k)=>{const x=mix(-.676,.676,u),e=smooth((Math.abs(x)-.50)/.176),d=mix(3.64,4.00-.04*e,v),y=1.351+.032*(1-v)+.012*v+.049*e*smooth(v/.7);return [x,y+k*.024*(.5+.5*e)*(.8+.2*Math.sin(v*Math.PI)),dz(d)];};
 const sn=pick(18,12,8,4),sv=pick(10,7,5,3);
 for(const k of[-1,1])grid(g,range(sv,v=>range(sn,u=>spoiler(u,v,k))),paint,PAINT,k<0);
 for(const v of[0,1])grid(g,range(sn,u=>[-1,1].map(k=>spoiler(u,v,k))),paint,PAINT,v===1);
 for(const u of[0,1])grid(g,range(sv,v=>[-1,1].map(k=>spoiler(u,v,k))),paint,PAINT,u===0);
 // Distinct hatch metal frame, horizontally segmented amber/red rear lenses,
 // real lamp cup reveal, clean black rub strip and two apron recesses.
 twin(()=>{
  blob(stern,[[.29,.497,.674],[.40,.485,.677],[.68,.488,.677],[.769,.507,.658]],ink,satin,.015,{n:pick(16,13,9,4),r0:.010,r1:.014});
  blob(stern,[[.307,.507,.663],[.38,.498,.668],[.62,.498,.667],[.655,.505,.660]],ruby,LIGHT,.027,{n:pick(18,12,9,5),across:4,r0:.012,r1:.009});
  blob(stern,[[.656,.506,.659],[.720,.507,.659],[.75,.520,.648]],t.kit.amber,LENS,.030,{n:pick(10,8,6,3),across:4,r0:.007,r1:.010});
  if(hi){line(stern,[[.314,.556],[.65,.556]],.005,[.24,.038,.021],gloss,.036);line(stern,[[.661,.559],[.738,.559]],.004,[.45,.18,.027],gloss,.038);for(const xx of[.39,.50,.61,.693])line(stern,[[xx,.510],[xx,.654]],.004,[.51,.12,.048],gloss,.038);}
  blob(stern,[[.43,.145,.238],[.55,.147,.24],[.62,.16,.226]],ink,satin,.008,{n:pick(11,8,6,3),r0:.009,r1:.009});
  
 });
 // Plate mount and hatch handle are independent surfaces; atlas supplies the
 // exact ON TOUR printed plate and badge, limited to this physical edition.
 blob(stern,[[-.184,.482,.635],[-.145,.473,.643],[.145,.473,.643],[.184,.482,.635]],ink,satin,.014,{n:pick(17,11,7,4),r0:.010,r1:.010});
 blob(stern,[[-.149,.502,.617],[.149,.502,.617]],paint,PAINT,.030,{n:pick(12,10,6,3),r0:.007,r1:.007});
 if(hi)blob(stern,[[-.08,.659,.686],[.08,.659,.686]],ink,satin,.013,{n:8,r0:.005,r1:.005});
 beam(stern,1.335,[[.348,-.005],[.353,.008],[.369,.012],[.375,-.003]],()=>[0,0,1],black);
 // The lower bumper lip sits BELOW the two recessed vents, so it must
 // not cover them with a second full-width overlay. One exposed exhaust is
 // visible at the rear left in physical view 07, not a mirrored dual system.
 beam(stern,.791,[[.104,-.009],[.117,.024],[.135,.042],[.145,.024],[.154,-.003]],()=>[0,0,1],body);
 beam(stern,.785,[[.155,-.004],[.186,.024],[.222,.030],[.253,-.004]],()=>[0,0,1],body,.665);
 if(hi)drum([-.53,.164,L-.048],'z',[[.035,-.085],[.036,.039],[.028,.043],[.023,.017]],...chrome,close?18:10);
 if(hi){blob(stern,[[-.34,.149,.211],[.34,.149,.211]],[.35,.36,.37],satin,.016,{n:12,r0:.013,r1:.013});if(close)wipers(t,...black);}
}});
