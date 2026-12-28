// HGW13 Elite 64 modified 1969 Mustang. Blue widened GT casting; the whole
// upper nose lifts off the toy, leaving the low splitter and wheel assemblies.
import {SHAPES13B} from './road13b.js?v=2';
import {tailor,lipOver} from './road100-tailor.js?v=1';
import {fit,motor,wipers} from './road100-sport.js?v=1';
import {five,mix,unit,smooth,bump} from './road100-trim.js?v=1';
// Axle-registered from official side 02: front wheel x1114/rear x393,
// nominal 2.743m wheelbase; the image is not a calibrated scan. Use the short
// real front cap, swept fastback and separate long rear wing, not a stock Boss body.
const key='elite-hgw13',L=4.56,F=.80,WB=2.743,Z=F+WB,base=SHAPES13B.mustang69;
const shape=fit({...base,length:L,front:F,sill:.132,columns:12,arches:[[.353,.015,0,1],[.371,.015,0,1]],ownDoors:true,
 body:[[0,.682,.713,.875],[.08,.721,.754,.902],[.18,.760,.790,.922],[.34,.784,.830,.944],[.60,.806,.869,.967],[.80,.829,.887,.982],[1.05,.837,.884,.969],[1.31,.854,.875,.942],[1.60,.865,.879,.932],[1.81,.861,.865,.930],[2.10,.850,.855,.925],[2.45,.850,.857,.930],[2.75,.853,.866,.935],[3.04,.859,.890,.957],[3.31,.862,.914,.982],[3.543,.862,.926,1.004],[3.78,.856,.910,.989],[4.04,.855,.888,.969],[4.25,.858,.878,.940],[4.46,.880,.889,.900],[4.56,.881,.880,.874]],
 nose:[[.155,.042],[.195,.030],[.25,.013],[.34,.006],[.415,.014],[.50,.022],[.61,.012],[.70,.035]],tail:[[.25,.075],[.32,.043],[.41,.017],[.48,.008],[.65,.008],[.78,.026],[.87,.039]],sweep:[.092,.092],
 roof:[[1.67,.904],[1.80,1.011],[1.94,1.111],[2.08,1.185],[2.22,1.207],[2.49,1.210],[2.77,1.205],[2.93,1.192],[3.15,1.148],[3.42,1.090],[3.70,1.013],[3.98,.944],[4.20,.890]],
 cabin:{...base.cabin,a:1.67,b:2.18,c:2.86,d:4.20,base:.755,roof:.592,door:2.79,quarter:3.065,pillarless:false,chrome:true,paint:null,cap:null,trim:.016,margin:[.91,.77],header:.035,taper:.28,crown:.030,glassTint:'#6a6661',separateGlazing:{inset:.017,lip:.008},
 sideProfile:[[1.78,.877,.877],[1.84,.878,.934],[1.96,.880,1.051],[2.08,.881,1.126],[2.21,.882,1.145],[2.46,.882,1.146],[2.65,.883,1.143],[2.79,.884,1.131],[2.89,.884,1.087],[2.98,.885,1.022],[3.035,.888,.945],[3.065,.891,.891]]},
 trimming:['#c8c4b4','#23252a'],seat:2.45,
 shoulderAt(d){const f=smooth((d+.04)/.18)*smooth((1.52-d)/.49),r=smooth((d-2.83)/.44)*smooth((L-d)/.40);return [.075+.046*f+.052*r,.066+.038*f+.047*r];},
 bonnet(d,x,{yc,yh,f}){const ramp=smooth((d-.46)/.31)*smooth((1.44-d)/.18),width=.300+.025*smooth((d-.72)/.55);return yc+(yh-yc)*f*f+.104*ramp*(1-smooth((x-width)/.040))+.012*bump(x-.64,.075)*smooth(d/.19)*smooth((1.56-d)/.22);},
 relief(a,y,dir){const win=(s,e,f)=>smooth((y-s)/f)*smooth((e-y)/f);
  if(dir<0)return -.075*(1-smooth((a-.66)/.09))*win(.475,.670,.024)-.081*(1-smooth((a-.59)/.075))*win(.158,.337,.028)-.025*smooth((a-.70)/.06)*smooth((.96-a)/.07)*win(.482,.648,.023);
  return -.051*(1-smooth((a-.79)/.08))*win(.447,.706,.027)-.034*smooth((a-.78)/.06)*smooth((.99-a)/.05)*win(.488,.748,.029);
 },
 sideWidth(d,y,{w,t,top,axles}){
  // Real lower scallop is a concavity: forward inlet pocket and the
  // trailing swept line are separate from the wide, rounded rocker.
  const rear=2.58+.62*(y-.27),pocket=smooth((d-1.60)/.135)*smooth((rear-d)/.215)*smooth((y-.245)/.065)*smooth((.715-y)/.044);
  const inlet=smooth((d-1.29)/.080)*smooth((1.59-d)/.060)*smooth((y-.245)/.050)*smooth((.700-y)/.068);
  const rocker=smooth((d-1.21)/.18)*smooth((3.18-d)/.17)*smooth((.34-y)/.055);
  const haunch=smooth((d-2.66-.44*(y-.28))/.15)*smooth((3.96-d)/.38)*bump(y-.68,.16);
  return w-.073*pocket-.063*inlet+.039*haunch-.023*unit((y-.72)/.22)**2-.030*smooth((.51-y)/.28)+.047*rocker+.023*bump(d-F,.43)+.028*bump(d-Z,.43)+lipOver(axles,d,y,top,.026)-.005*t;
 },
 hem:(d,o)=>Math.max(o,.135,.405*smooth((d-3.98)/.34)),floor:d=>mix(.145,.396,smooth((d-4.02)/.32))},[.322,.344])(WB);
const wheel={...five,count:5,width:.042,lip:.034,dish:.045,tone:'#5a5d65',cap:'#c8ccd0',caliper:'#32343a',taper:[1,.87,.87,1.13]};
const body=tailor(key,{shape,wheel,parts:t=>{
 const {g,dz,hi,far,close,hero,pick,prow,stern,side,bonnet,twin,grid,range,line,mouth,crate,trim,joint,wing,under,rod,drum,box,blob,disc,beam,paint,PAINT,ink,clear,LENS,LIGHT,chrome,steel,METAL,grille,satin,gloss,silver,seal,C}=t,black=[ink,satin],blue=[paint,PAINT];
 // Recessed upper grille with two dark inboard ducts and real clear outboard lamps.
 twin(()=>{
  blob(prow,[[0,.475,.674],[.43,.475,.676],[.62,.483,.664],[.67,.507,.640]],ink,grille,.028,{n:pick(26,18,10,6),across:4,r0:0,r1:.022});
  if(hi)for(let j=1;j<(hero?7:4);j++){const y=mix(.484,.666,j/(hero?7:4));line(prow,[[0,y],[.20,y],[.35,y]],.0024,[.055,.058,.062],satin,.036);}
  if(close)for(let j=1;j<(hero?12:6);j++){const x=.015+j*.028;line(prow,[[x,.490],[x,.658]],.0016,[.036,.04,.044],gloss,.036);}
  disc(prow,.49,.575,.046,[[.090,.075,.004,[.035,.04,.045],satin],[.075,.060,.008,[.09,.11,.13],gloss],[.060,.001,.008,ink,satin]]);
  blob(prow,[[.67,.481,.653],[.752,.464,.660],[.82,.478,.642],[.87,.498,.626]],paint,PAINT,.020,{n:pick(16,10,7,4),across:3,r0:.014,r1:.016});
  disc(prow,.760,.572,.032,[[.075,.064,.003,ink,seal],[.064,.057,.010,[.37,.39,.40],C(.30,.6,.5)],[.057,.045,.014,[.7,.72,.73],LENS],[.045,.0005,.017,clear,LENS]]);
  if(close)for(const x of [.733,.749,.765,.781])line(prow,[[x,.543],[x,.599]],.0015,[.76,.77,.76],LENS,.053);
  if(hi)for(const y of [.505,.540])line(prow,[[.855,y],[.908,y+.006]],.008,ink,satin,.022);
  // lower apron: black central intake, three curved painted corner strakes
  blob(prow,[[0,.154,.340],[.38,.154,.343],[.53,.164,.335],[.60,.181,.305]],ink,grille,.026,{n:pick(25,15,9,5),across:3,r0:0,r1:.027});
  if(hi)for(const y of [.209,.267,.325])line(prow,[[.635,y-.016],[.775,y],[.89,y+.016]],.019,paint,PAINT,.035);
  blob(prow,[[.59,.222,.344],[.72,.234,.351],[.85,.251,.331]],ink,grille,.012,{n:hi?10:5,across:3,r0:.015,r1:.015});
  // polished splitter stays fixed, not part of the detachable bonnet.
  grid(g,range(pick(20,14,9,5),u=>{const x=u*.99,d=.03+.14*smooth((x-.60)/.39);return [[x,.113,dz(d-.14)],[x,.122,dz(d-.16)],[x,.147,dz(d-.09)],[x,.151,dz(d+.18)]];}),ink,gloss,true);
  if(hi)for(const x of [.16,.477]){
   rod([[x,.134,-.101],[x-.008,.323,.007]],.025,...chrome,close?8:6);
   for(const y of [.151,.311]){const d=-.101+(y-.134)*.57;rod([[x,y-.019,d-.011],[x,y+.019,d+.011]],.036,...silver,6);}
  }
 });
 if(hero)for(const [x,c] of [[.219,[.77,.035,.022]],[.232,[.91,.92,.91]],[.245,[.06,.25,.65]]])line(prow,[[x,.516],[x,.634]],.005,c,LENS,.042);
 // Body lip between grille and lower intake.
 beam(prow,.92,[[.375,.001],[.395,.030],[.423,.035],[.448,.009]],u=>[.010*smooth((u-.69)/.23),.006,1],blue);
 // Physical raised bonnet dome is molded in the detachable cap; this profile
 // follows the main surface, including the two skinny rear/fender seams.
 if(hi)twin(()=>{
  line(bonnet,[[.12,.53],[.25,.60],[.62,.69],[1.12,.68],[1.56,.59]],.005,ink,seal,.009);
  if(hero)for(let j=0;j<7;j++)line(bonnet,[[.86+j*.045,.59],[.86+j*.045,.69]],.0034,t.tint(paint,.55),seal,.007);
 });
 // Door scallop and rear quarter scoop follow the photo geometry; never put
 // a seam through the wheel. Physical front cap shut line is behind the wheel.
 joint(side,[[1.60,.849],[1.58,.668],[1.59,.420],[1.66,.284],[1.76,.250],[2.57,.250],[2.72,.393],[2.81,.594],[2.83,.831]],.004,t.tint(paint,.48));
 trim([[1.22,.183],[1.52,.160],[2.75,.160],[3.18,.182]],.016,blue,.012);
 twin(()=>{
  if(hi){
   blob(side,[[2.78,.695,.748],[2.92,.669,.779],[3.15,.699,.775],[3.20,.754,.770]],t.tint(paint,.30),PAINT,.013,{n:hi?10:6,across:2,r0:.016,r1:.008});
   line(side,[[2.77,.752],[2.91,.783],[3.16,.780],[3.20,.765]],.014,paint,PAINT,.022);
   blob(side,[[2.88,.175,.241],[2.92,.161,.253],[3.15,.161,.253],[3.20,.178,.236]],ink,satin,.026,{n:10,across:2,r0:.012,r1:.012,rim:[.010,...chrome,.029]});
   line(side,[[2.58,.770],[2.726,.770]],.013,...chrome,.021);
  }
 });
 if(!close)t.lights({front:[1.78,2.12],back:[2.79,3.065],belt:.875,w:.011,drop:.027,c:chrome,post:[[2.79,2.79,.013]]});
 // Metal fuel filler in the painted sail panel, visible behind the quarter pane.
 if(close)twin(()=>{for(const [outer,inner,c,m]of [[.055,.043,...chrome],[.043,.001,...black]])grid(g,range(12,u=>[outer,inner].map(r=>{const a=u*2*Math.PI,p=t.pane(3.20+r*Math.cos(a),1.025+r*Math.sin(a));return [p[0]+.010,p[1],p[2]];})),c,m);});
 // Contoured rear recessed matte black panel with six independent red optics,
 // polished cap, actual corner slots and visibly separate lower diffuser.
 twin(()=>{
  blob(stern,[[0,.452,.703],[.51,.452,.709],[.70,.468,.688],[.74,.490,.663]],ink,satin,.023,{n:pick(24,16,9,5),across:4,r0:0,r1:.023});
  for(const x of [.42,.54,.66]){
   const f=(y,u,l)=>stern(x+u,y,l);
   blob(f,[[.510,-.044,.044],[.660,-.044,.044]],ink,seal,.028,{n:hi?10:4,across:2,r0:.018,r1:.018});
   blob(f,[[.520,-.034,.034],[.652,-.034,.034]],[.80,.028,.02],LIGHT,.039,{n:hi?8:4,across:3,r0:.011,r1:.011});
   if(hero)line(f,[[.529,-.015],[.644,-.015]],.002,[.98,.12,.06],LENS,.046);
  }
  blob(stern,[[.765,.487,.733],[.843,.487,.745],[.892,.512,.728]],ink,grille,.026,{n:hi?10:5,across:3,r0:.014,r1:.014,rim:close?[.006,paint,PAINT,.028]:null});
 });
 // One continuous flat diffuser assembly, not two floating humps. It
 // follows the upswept black undertray and has discrete vertical strakes.
 // The rear of the real casting is a relatively flat black diffuser, with
 // a raised centre and matte vertical ribs, not a rounded rear bumper.
 g.loft([[3.98,1.42,.235,.392],[4.13,1.60,.208,.401],[4.30,1.72,.181,.398],[4.44,1.76,.169,.382],[4.50,1.70,.166,.377]].map(([d,w,bot,top])=>({z:dz(d),x:0,w,bot,top,e:4.8})),{seg:pick(18,12,8,5),sub:1,c:ink,m:satin});
 grid(g,range(pick(26,18,10,5),u=>{const x=.86*(2*u-1),q=Math.abs(x),top=.355+.067*(1-smooth((q-.28)/.13)),d=4.545-.032*smooth((q-.69)/.17);return [[x,.171,dz(d)],[x,.192,dz(d+.009)],[x,top-.016,dz(d+.008)],[x,top,dz(d-.016)]];}),ink,satin,false);
 if(close)twin(()=>{for(const x of [.16,.39,.62])g.box(x,.195,dz(4.53),.018,.080,.22,[.008,.009,.011],satin);});
 if(hi)disc(stern,0,.578,.031,[[.083,.061,.001,...chrome],[.061,.021,.007,[.28,.31,.33],LENS],[.021,.001,.012,...chrome]]);
 // Tall angled physical struts run rearward into the blade overhanging the deck.
 if(hi)twin(()=>{rod([[.47,.850,4.06],[.47,1.086,4.36],[.47,1.154,4.51]],.033,...black,8);rod([[.53,.862,4.09],[.53,1.076,4.40]],.019,...silver,6);});
 g.wing({x0:-.91,x1:.91,z:dz(4.46),y:1.17,chord:.42,aoa:.040,th:.14,camber:.012,te:.07,zf:x=>.015*Math.abs(x/.91),steps:hero?14:hi?8:3,c:ink,m:gloss});
 if(hi)twin(()=>g.box(.91,1.17,dz(4.64),.019,.090,.43,ink,satin));
 if(close)twin(()=>rod([[.53,.48,1.90],[.53,1.03,2.36],[.53,1.11,2.58],[.53,.53,3.35]],.022,[.72,.74,.73],gloss,7));
 if(!far)under([.52,.68],4.36);
}});
export const pack={...body,openers:(kit,api)=>({[key]:(ctx,parts)=>{
 const back=r=>r[12]>.84&&r[1]>.52?[.014,[.048,.053,.058],kit.C(.50,.04,.20)]:null;
 // The physical front cap contains bonnet, upper headlights and fenders,
 // but the low splitter, supports, wheels and chassis do not move with it.
 api.carve(ctx,[{pick:(c,t)=>t<parts.cabin,cut:[[0,0,1,1.57],[0,-1,0,-.349]],hinge:[23,0,0,0],back},
 {pick:(c,t)=>t>=parts.features&&c[2]<1.59&&c[1]>.35,cut:[[0,0,1,1.57],[0,-1,0,-.349]],hinge:[23,0,0,0]}],kit);
 motor(kit,api,ctx,{D:.72,end:1.54,kind:'v',cover:'#c9cdd0',len:.75,rad:.24});
}})};
