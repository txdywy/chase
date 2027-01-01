// The lift-body drag car made for the 2012 collectors' convention: the shell of a 1970 coupe drawn out low over a blown eight in a
// tube frame. The shell tips up from the tail, as on the full-size cars. From photographs of the casting (its flank) and of the
// coupe it copies; no scans, third-party meshes or badges, and the words on it are invented.
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=4';
import {chassis} from './road14g.js?v=3';
import {square} from './muscle-lines.js?v=1';
import {bare,glazed,lettered,rims,windowFrame} from './roadhouse.js?v=2';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));

// Front axle, length; the pin the shell tips about [height, distance]; where the driver sits. (The frame is that of road14g.js.)
const AXLE=.620,END=4.800,PIN=[.330,4.690],SEAT=3.020;

export const SHAPES12ZB={
 camarofc:square({
  thin:true,front:AXLE,length:END,fairing:.06,crisp:.010,clearance:.030,ownDoors:true,eye:.10,central:true,fan:24,columns:10,
  shoulder:[.085,.070],sill:.110,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.24),b=1-smooth((END-d)/.40);return [.085-.035*e-.030*b,.070-.030*e-.022*b];},
  arches:[[.345,.010,0,1],[.435,.012,0,1]],
  body:[[0,.705,.640,.790],[.05,.742,.670,.830],[.15,.775,.705,.866],[.35,.812,.745,.896],[.62,.845,.775,.912],[1.00,.876,.795,.905],[1.40,.900,.806,.892],[1.72,.915,.812,.884],[2.25,.915,.822,.882],[2.70,.915,.832,.888],[3.10,.922,.846,.905],[3.45,.930,.862,.932],[3.80,.925,.868,.946],[4.15,.900,.858,.940],[4.50,.868,.836,.914],[END,.838,.808,.880]],
  nose:[[.120,.075],[.180,.030],[.270,.008],[.380,0],[.520,.002],[.610,.012],[.670,.030],[.705,.050]],
  tail:[[.380,.110],[.460,.060],[.540,.026],[.640,.008],[.740,0],[.810,.010],[.840,.022]],
  sweep:[.150,.050],
  roof:[[1.800,.985],[1.930,1.110],[2.060,1.228],[2.170,1.296],[2.320,1.322],[2.560,1.312],[2.850,1.270],[3.150,1.205],[3.420,1.128],[3.680,1.048],[3.900,.985],[4.080,.938]],pull:.050,
  cabin:{a:1.720,b:2.170,c:3.060,d:4.080,base:.740,roof:.540,door:2.900,quarter:3.060,taper:.480,crown:.034,round:.080,blend:.22,margin:[.930,.760],trim:.010,pillarless:true,solo:true,frit:.955},
  seat:SEAT,trimming:['#22252a','#2c2f34'],
  cuts:[[0,.04,.09,.15,.22,.30,.39,.48,.57,.66,.75,.84,.92,1],[0,.12,.28,.46,.64,.82,1]],
  bonnet(d,x,{yc,yh,t,f}){
   // a flat-topped dome down the middle that grows towards the screen, two faint creases outside it
   const on=smooth((d-.10)/.25)*(1-smooth((d-1.72)/.12)),w=mix(.190,.300,unit(d/1.7)),a=Math.abs(x);
   return yc+(yh-yc)*f*f+on*mix(.022,.052,unit((d-.2)/1.4))*(1-smooth((a-w)/.050))-on*.008*bump(a-w-.110,.070);
  },
  sideWidth(d,y,{w,t,top,axles}){
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.020*smooth((.150-q)/.130)*smooth((top-.010-y)/.09));});
   // flanks full at mid height, a soft hip over the back wheels
   const c=y-mix(.580,.640,unit((d-.6)/3)),k=smooth((d-.3)/.4)*(1-smooth((d-4.2)/.5));
   return w-.006-.034*unit((y-.62)/.25)**2-.030*smooth((.50-y)/.36)+k*.007*bump(c,.040)+.010*bump(d-3.75,.45)*bump(y-.76,.10)+o;
  },
  hem:(d,open)=>Math.max(open,d<.40?mix(.150,.112,d/.4):d>3.95?mix(.250,.420,smooth((d-4.00)/.65)):.110),floor:d=>d>3.95?.420:.105,
 },{nose:[.752,.740,.850],sweep:[.090,.050],beak:[.040,.40]}),
};
export const WHEELS12ZB={
 // five open spokes, plated, deep behind
 // (the plated faces with their round windows are drawn with the shell, below)
 camarofc:{...bare,front:bare},
};

export function features12zb(kit){
 const {C,LIGHT,LENS,CHROME,steel,red,enamel,seal,range,tint,grid}=kit,{shop}=clubTools(kit),tools=parts26(kit),{hoop,tag}=tools;
 const satin=C(.42,.1,.35),deep=[.004,.005,.007],ink=[.010,.011,.013],chrome=[steel,CHROME],amber=[.90,.30,.02],mesh=[.10,.105,.11];
 return {
 camarofc(ctx){
  const {g,G,hero,close,hi,far,paint,PAINT,bonnet,side,screen,dz,line,twin,blob,prow,stern}=ctx,{box,drum}=shop(ctx),shut=tint(paint,.12);
  const face=prow,pick=(a,b,c,d)=>hero?a:close?b:hi?c:d,n=pick(20,11,9,5),K=(k,a,b)=>range(k,t=>mix(a,b,t));
  twin(()=>{
   // Nose: a tall mouth in the middle with a painted frame that stands proud of it, a road lamp and a head lamp each side, short
   // bumpers under those, a dark slot and a lip below.
   const M=[[.0005,.330,.628],[.170,.330,.628],[.230,.342,.624],[.275,.390,.606],[.300,.470,.580],[.314,.510,.560]];
   blob(face,M,deep,satin,.010,{n:pick(14,9,5,3),across:close?5:3,r0:.0005,r1:.030});
   if(close){for(let i=1;i<pick(12,6,5,1);i++){const x=.288*i/pick(12,6,5,1),e=.150*smooth((x-.17)/.14);line(face,[[x,.336+e],[x,.500],[x,.622-e*.25]],.0030,mesh,satin,.015);}
    for(let j=0;j<pick(8,5,3,1);j++){const y=.362+j*pick(.0345,.055,.11,.2),e=.085*smooth((.52-y)/.18);line(face,[[.0005,y],[.130,y],[.300-e,y]],.0030,mesh,satin,.016);}}
   const ring=(k,l)=>[[0,.650+k],[.120,.650+k],[.200,.646+k],[.272+k*.6,.632+k*.7],[.322+k,.594],[.332+k,.540],[.316+k,.440],[.288+k,.366],[.240+k*.6,.320-k*.7],[.185,.308-k],[.120,.306-k],[0,.306-k]].map(([x,y])=>face(x,y,l));
   grid(g,(hi?[[.022,.000],[.018,.020],[.004,.030],[-.012,.028],[-.020,.010]]:[[.020,.004],[0,.028],[-.018,.012]]).map(([k,l])=>ring(k,l)),paint,PAINT,true);
   const lamp=(x,y,r,col)=>{const p=face(x,y,0),o=[p[0],p[1],p[2]-dz(0)];
    if(!close)return blob(face,[[x-r,y-r*.45,y+r*.45],[x-r*.5,y-r,y+r],[x+r*.5,y-r,y+r],[x+r,y-r*.45,y+r*.45]],col,LENS,.014,{n:4,across:2});
    drum(o,'z',[[r*1.22,.030],[r*1.20,-.008],[r*1.08,-.014],[r*1.00,-.004]],...chrome,pick(32,18,10,6));drum(o,'z',[[r*1.02,-.004],[r*.70,-.016],[r*.35,-.021],[.0005,-.022]],col,LENS,pick(28,14,9,6));};
   lamp(.600,.500,.086,[.82,.85,.88]);lamp(.425,.500,.042,[.86,.80,.62]);
   const B=far?[[.316,.004],[.345,.034],[.374,.004]]:[[.308,-.02],[.312,.014],[.326,.032],[.345,.036],[.364,.032],[.378,.014],[.382,-.02]];
   grid(g,range(n,u=>B.map(([y,l])=>{const x=mix(.355,.985,u);return face(x,y,l*(.35+.65*smooth((1.02-x)/.20))*(.4+.6*smooth((x-.350)/.05)));})),...chrome,true);
   blob(face,[[.0005,.205,.262],[.460,.205,.262],[.520,.215,.250]],ink,satin,.007,{n:pick(12,8,4,3),across:3,r0:.0005,r1:.014});
   if(hi)blob(face,[[.600,.215,.262],[.740,.220,.262]],amber,LENS,.010,{n:pick(10,6,4,3),across:3,r0:.010,r1:.014,rim:[.007,...chrome,.012]});
   if(hi)line(face,[[0,.140],[.40,.140],[.80,.145]],.0080,ink,satin,.016);
   // Tail: two round lamps a side in plated rings, a slim bumper, a dark panel for the number between them.
   for(const x of [.360,.600]){const p=stern(x,.660,0),o=[p[0],p[1],p[2]-dz(0)],r=.068;
    if(!close)blob(stern,[[x-.07,.63,.69],[x-.035,.595,.725],[x+.035,.595,.725],[x+.07,.63,.69]],[.52,.016,.014],LIGHT,.012,{n:4,across:2});
    else{drum(o,'z',[[r*1.22,-.030],[r*1.20,.010],[r*1.06,.018],[r*.98,.008]],...chrome,pick(30,18,10,6));drum(o,'z',[[r*1.00,.008],[r*.66,.018],[r*.36,.022]],[.56,.016,.014],LIGHT,pick(26,16,9,6));drum(o,'z',[[r*.36,.022],[r*.20,.024],[.0005,.0245]],[.86,.86,.84],LENS,pick(18,12,8,6));}}
   if(!far)grid(g,range(n,u=>[[.500,-.02],[.504,.012],[.518,.030],[.540,.034],[.562,.028],[.572,.010],[.574,-.02]].map(([y,l])=>{const x=u*.985;return stern(x,y,l*(.35+.65*smooth((1.02-x)/.20)));})),...chrome,true);
   if(far)return;
   // ---- slim edges of the glass, the shut lines the full-size car has painted on, handles ----
   if(hi)g.tube([...range(6,t=>{const p=screen(0,mix(0,.97,t),.985);return [p[0]+.003,p[1]+.005,p[2]];}),...range(6,t=>{const p=screen(0,.985,mix(.97,0,t));return [p[0],p[1]+.005,p[2]];})],.0060,.0050,{sides:hero?6:4,c:ink,m:satin});
   if(hi)line(side,[[1.830,.800],[1.820,.600],[1.832,.180],[1.870,.150],[2.880,.150],[2.930,.190],[2.980,.420],[2.990,.820]],.0036,shut,seal,.003);
  });
  // The seams of the bonnet, a row of pins.
  if(hi)twin(()=>{for(const [d,x] of [[.250,.560],[1.560,.620]]){const p=bonnet(d,x,.002);drum([p[0],p[1],p[2]-dz(0)],'y',[[.020,0],[.018,.006],[.0005,.008]],...chrome,pick(16,10,6,5));}});
  // The spoiler: a low blade across the deck, its ends carried forward along the shoulders.
  {const W=.800,m=hero?16:close?8:hi?8:4,rise=[[4.250,.004],[4.360,.008],[4.460,.024],[4.560,.050],[4.660,.076],[4.720,.088],[4.732,.090],[4.734,.076],[4.660,.050],[4.560,.020],[4.500,.004]];
   const at=(d,x,l)=>{const q=bonnet(Math.min(d,4.62),x,0);return [x,q[1]+l*(1-.10*(1-(x/W)**2)),dz(d)];};
   grid(g,range(m,t=>rise.map(([d,l])=>at(d,mix(-W,W,t),l))),paint,PAINT,true);
   twin(()=>{
    const up=t=>{const d=mix(4.080,4.734,t);return [d,bonnet(Math.min(d,4.62),.800)[1]+.006+.095*smooth(t*1.02)**1.05];},T=range(close?10:hi?8:4,t=>t);
    const wall=o=>T.map(t=>{const [d,y]=up(t),x=Math.abs(side(Math.min(d,4.70),.780,.002)[0]);return [[x,.780,dz(d)],[mix(x,W+.040,.55)+o,mix(.780,y,.45),dz(d)],[W+.030+o,y,dz(d)]];});
    const out=wall(0),inn=wall(-.022);grid(g,out,paint,PAINT,true);grid(g,inn,paint,PAINT);
    grid(g,T.map((_,i)=>[out[i][2],inn[i][2]]),paint,PAINT,true);grid(g,[0,1,2].map(j=>[out.at(-1)[j],inn.at(-1)[j]]),paint,PAINT);
   });}
  if(hero)tag(ctx,.655,stern(0,.655,.010)[2],1,'GOOD 70',[.012,.012,.013],[.86,.86,.82],.250,.085);
  if(hi)box(0,.440,4.700,.300,.120,.060,ink,satin);
  for(const k of [0,1]){const q=k?G.rR:G.rF;hoop(ctx,k,[[q-.050,.0010],[q-.052,.0050],[q-.058,.0050],[q-.060,.0010]],[.62,.62,.60],enamel);}
  glazed('#23202b',.85)(ctx,kit);
  windowFrame([[[[1.850,.905],[1.960,1.06],[2.080,null],[2.200,null],[2.400,null],[2.560,null],[2.700,1.17],[2.860,1.04],[3.000,.905],[2.600,.898],[1.850,.905]]]],{c:'#dcdce2',metal:false})(ctx,kit);
  ctx.frame=g.i.length;
  if(!hero)chassis(ctx,kit,true);
  rims('mag',{light:true,cap:'#8a8d92'})(ctx,kit,tools);lettered('RACEWAY',{near:true,h:.052,arc:.66,arcs:[.25,.75],at:.52,axles:[1]})(ctx,kit,tools);
 },
 };
}

export function openers12zb(kit,{carve}){
 const {C}=kit;
 return {
 // The whole shell, its glass with it, tips up about a pin under the tail.
 camarofc(ctx,parts){
  const {S}=ctx,hinge=[7,0,...PIN],inside=[.012,[.050,.052,.056],C(.45,.04,.40)],back=r=>r[12]>.84?inside:null;
  carve(ctx,[
   // (the shared body's own floor is thrown away)
   {pick:([x,y,d],t)=>t<parts.cabin&&Math.abs(x)<.80&&y<S.floor(d)+.012&&d>.12&&d<4.30},
   {pick:(c,t)=>t<parts.cabin,hinge,back},
   {pick:(c,t)=>t<parts.interior||t>=parts.features&&t<ctx.frame,hinge},
  ],kit);
  chassis(ctx,kit,true);
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES12ZB,wheels:WHEELS12ZB,features:features12zb,openers:openers12zb};
