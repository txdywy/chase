// The coupe R35 of 2009 and of 2017: one body and its two faces, for the convention cars and the id series alike. Drawn from measurements of
// the car seen square from the side, the front and the rear; no badges and no maker's lettering.
import {sheets,overWing} from './roadconv-kit.js?v=2';
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=4';
import {parts26} from './road26f.js?v=4';
import {lin} from './mesh.js?v=5';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t,bump=(v,w)=>Math.exp(-((v/w)**2));

// ---- the coupe of 2009 and of 2017: a wedge with a floating roof. The bonnet lies on two sharp lines, tall lamps climb the wings, the wing
// ends behind the wheel in a slanting vent, one straight fold runs from arch to arch, and the tail leans in over its four round lamps ----
// the line of the vent: the end of the front wing
const vent=y=>mix(1.480,1.760,unit((.715-y)/.385));
export const S35={length:4.645,front:.965,fan:undefined,columns:undefined,fairing:.09,crisp:.006,clearance:.024,ownDoors:true,sill:.165,shoulder:[.120,.100],sidewall:[.004,.004],
 shoulderAt(d){const f=smooth(d/.55)*(1-smooth((d-1.20)/.45)),r=smooth((d-2.95)/.65),e=smooth((4.645-d)/.25);return [.070+.090*f+.150*r-.030*(1-e)-.022*(1-smooth(d/.20)),.045+.085*f+.175*r-.030*(1-e)-.012*(1-smooth(d/.20))];},
 body:[[0,.632,.606,.784],[.04,.684,.65,.832],[.1,.738,.704,.87],[.25,.822,.782,.9],[.5,.896,.852,.916],[.8,.954,.906,.924],[1.13,.996,.942,.922],[1.4,1.012,.962,.912],[1.75,1.014,.978,.9],[2.2,1.016,.992,.9],[2.8,1.026,1.008,.908],[3.2,1.036,1.018,.92],[3.7,1.046,1.026,.93],[4.1,1.048,1.018,.92],[4.35,1.04,1.004,.898],[4.55,1.024,.982,.864],[4.645,1.002,.956,.826]],
 nose:[[.140,.030],[.195,.006],[.240,.002],[.300,.022],[.440,.018],[.560,.010],[.600,.022],[.628,.044]],
 tail:[[.200,.110],[.250,.030],[.300,.004],[.340,.010],[.372,.026],[.520,.018],[.640,.012],[.700,.018],[.840,.050],[.970,.088]],
 sweep:[.190,.110],pull:.060,
 roof:[[1.62,1.092],[1.78,1.180],[1.94,1.262],[2.08,1.322],[2.22,1.354],[2.42,1.366],[2.68,1.364],[2.96,1.344],[3.24,1.304],[3.52,1.242],[3.80,1.156],[4.00,1.090]],
 cabin:{a:1.450,b:2.140,c:3.060,d:4.080,base:.778,roof:.592,door:2.930,quarter:3.440,taper:.150,slant:true,crown:.026,round:.070,blend:.16,margin:[.935,.850],trim:.014,pillars:true,lean:-.05,header:.046},
 seat:2.45,trimming:['#17191c','#2a2c30'],
 cuts:(d,y1,y0,hero)=>{const F=.762+.012*unit((d-1.4)/2.4),up=hero?4:2,low=hero?8:5,on=y0<F-.10&&y1>F+.02,f=on?F:mix(y1,y0,.30);return [...Array.from({length:up},(_,i)=>mix(y1,f+.006,i/up)),f+.006,f-.006,...Array.from({length:low},(_,i)=>mix(f-.006,y0,(i+1)/low))];},
 bonnet(d,x,{yc,yh,w}){
  // the raised middle of the lid between two sharp lines that open towards the screen
  const k=smooth((d-.05)/.22)*(1-smooth((d-1.36)/.16)),e=mix(.270,.520,unit(d/1.35)),rx=S35.shoulderAt(d)[0],u=unit((x-e)/(w-rx-e)),f=unit(x/(w-rx));
  return mix(mix(yc,yh,f*f),yc+.010-(yc+.010-yh)*u**.80-.012*Math.sin(Math.PI*Math.min(1,u*1.6))*smooth(u/.2),k);},
 sideWidth(d,y,{w,t,axles}){
  let o=0;axles.forEach(([a,r],k)=>{const u=d-a,q=Math.hypot(u/1.10,Math.max(0,y-r))-r-.024;o=Math.max(o,(k?.026:.020)*smooth((.150-q)/.150)*smooth((.800-y)/.06));o+=.004*bump(q,.014)*smooth((y-.2)/.1);});
  // over the fold the metal leans in; below it the door is a hollow that runs out in a second line low down
  const fold=.762+.012*unit((d-1.4)/2.4),c=y-fold,door=smooth((d-1.55)/.10)*(1-smooth((d-2.75)/.45)),low=smooth((.420-y)/.030),
   wing=smooth((vent(y)-d)/.026)*smooth((d-1.0)/.25)*smooth((.735-y)/.02)*smooth((y-.30)/.05);
  return w-(c>0?.30*(Math.sqrt(c*c+.0001)-.004)*smooth((d-.35)/.5):0)-door*(.022*smooth(-c/.05)-.024*low*smooth((y-.18)/.05))+.018*wing-.024*t**4+o;
 },
 hem:(d,open)=>Math.max(open,d>3.9?mix(.165,.235,smooth((d-3.95)/.4)):.165),floor:d=>d>3.9?mix(.155,.225,smooth((d-3.95)/.4)):.155,
};
// year: 2009 a wide dark frame with a slot over a grey beam, 2017 a plated V in a black mouth
export const r35=({year=2017,plate='LA 40TH',ink:PI='#8fb4ff',lamp='#c9ced4',flake='#17181c',badge=true}={})=>(ctx,kit)=>{
 const {g,G,hero,hi,close,far,paint,PAINT,front,rear,bonnet,side,nose,dz,line,patch,twin,blob,band,prow,stern}=ctx,{C,LIGHT,LENS,METAL,CHROME,steel,seal,grille,range,grid,tint}=kit,{blade,dense}=forms26(kit),{tag}=parts26(kit),{tip,box}=clubTools(kit).shop(ctx),{spin,turned}=clubTools(kit),lay=sheets(ctx,kit),wing=overWing(ctx),early=year<2011;
 const ink=[.012,.013,.015],deep=[.004,.005,.007],satin=C(.40,.08,.35),gloss=C(.16,.05,.89),silver=[.60,.62,.65],cast=C(.24,.80,.35),dark=Math.max(...paint)<.02,shut=tint(paint,dark?2:.18),ruby=lin('#d81f2a'),amber=lin('#f0843a'),FL=lin(flake),FM=early?C(.42,.55,.35):satin,rim=[.006,ink,seal];
 const eye=(x,y,l)=>nose(x*.955,y+.012,l);
 twin(()=>{
  if(early){
   // A frame in the dark grey of the sills: a slot over a broad beam, the lower mesh with a square at each end.
   lay(front,[[0,.158],[.522,.158]],[[0,.600],[.404,.598],[.528,.462],[.522,.158]].slice(0,3),FL,FM,.010,{n:16,across:10,rim:[.007,FL,FM]});
   lay(front,[[0,.532],[.340,.532]],[[0,.582],[.392,.580]],deep,grille,.012,{n:10,across:3});
   lay(front,[[0,.172],[.505,.172]],[[0,.300],[.505,.300]],deep,grille,.012,{n:10,across:3});
   if(hi){b_ar(.300,.330,.030);for(let j=0;j<3;j++)line(front,[[0,.200+j*.032],[.360,.200+j*.032]],.0040,[.045,.047,.052],satin,.016);lay(front,[[.372,.172],[.392,.172]],[[.352,.300],[.372,.300]],FL,FM,.018,{n:2,across:3});}
   if(!far)grid(g,range(close?12:4,t=>{const x=.375*t;return [[.532,.012],[.524,.034],[.470,.032],[.455,.014]].map(([y,l])=>front(x*(1+.25*(.532-y)/.08),y,l));}),FL,FM);
  }else{
   lay(front,[[0,.110],[.545,.130]],[[0,.598],[.395,.596],[.545,.440]],deep,grille,.012,{n:16,across:12,rim:[.007,ink,gloss]});
   if(hi)for(let j=0;j<4;j++){const y=.470+j*.032;line(front,[[0,y],[.250+j*.030,y]],.0040,[.050,.052,.058],satin,.010);}
   if(hi)for(let j=0;j<4;j++)line(front,[[0,.160+j*.034],[.525,.160+j*.034]],.0036,[.040,.042,.047],satin,.017);
   // the beam across the mouth in gloss black, over it the plated V, broad at its foot
   lay(front,[[0,.300],[.535,.300]],[[0,.426],[.300,.426],[.540,.436]],[.016,.017,.020],gloss,.014,{n:10,across:3});
   if(!far){lay(front,[[0,.424],[.262,.424],[.290,.436],[.428,.594]],[[0,.452],[.246,.452],[.264,.462],[.392,.596]],silver,cast,.030,{n:16,across:3});if(close)line(front,dense([[0,.426],[.264,.426],[.290,.438],[.426,.592]],.05),.0060,[.80,.82,.84],CHROME,.034,true);}
  }
  // The corners: one deep fold of the bumper each side of the mouth, and in it a slot, or a bar of light in a black pocket.
  if(early){lay(prow,[[.660,.262],[.860,.268]],[[.660,.292],[.860,.306]],deep,grille,.006,{n:6,across:2});line(prow,dense([[.620,.330],[.860,.330],[1.000,.352]],.06),.0060,shut,seal,.004);}
  else{lay(prow,[[.690,.215],[.900,.215]],[[.690,.395],[.920,.415]],ink,satin,.006,{n:8,across:4,rim:[.005,ink,seal]});lay(prow,[[.700,.350],[.905,.362]],[[.700,.384],[.915,.398]],[.86,.88,.90],LENS,.014,{n:7,across:2});
   if(!far)lay(prow,[[.560,.128],[.720,.170],[.985,.150]],[[.560,.180],[.700,.232],[.985,.205]],paint,PAINT,.018,{n:12,across:3});}
  // The chin from wheel to wheel.
  grid(g,range(hero?26:close?14:hi?8:3,t=>{const u=1.16*t,k=smooth((1.19-u)/.10),h=early?.040*smooth((u-.55)/.4):0;return [[.168+h,.003],[.160+h,.018*k],[.130,.036*k],[.104,.040*k],[.097,.030*k],[.104,-.05]].map(([v,l])=>prow(u,v,l));}),FL,FM);
  // Lamps: tall panes that stand on their point beside the lid and climb the wing; two round projectors at the foot, a white hook round them.
  lay(eye,[[.612,.622],[.632,.548],[.838,.572]],[[.622,.660],[.760,.815],[.846,.830]],early?[.10,.10,.11]:[.030,.032,.038],LENS,.007,{n:18,across:8,rim:[.006,ink,seal]});
  if(hi){
   const n=close?20:6;for(const [x,y,q] of early?[[.704,.616,.036],[.790,.624,.032]]:[[.700,.608,.034],[.782,.622,.030]]){grid(g,range(n,t=>[q,q*.70].map(k=>eye(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),.013))),steel,CHROME);grid(g,range(n,t=>[q*.70,.0005].map((k,i)=>eye(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),.013+i*.006))),[.70,.76,.82],LENS);}
   if(early)lay(eye,[[.730,.700],[.836,.700]],[[.770,.796],[.840,.806]],lin(lamp),LENS,.013,{n:5,across:4});
   else{line(eye,dense([[.822,.592],[.828,.690],[.756,.690],[.700,.668]],.03),.0070,[.88,.90,.92],LENS,.014,true);line(eye,dense([[.836,.720],[.842,.806],[.780,.798]],.03),.0060,[.88,.90,.92],LENS,.014,true);}
  }
  if(far)return;
  // Two inlets in the lid, its seams.
  lay(bonnet,[[1.070,.395],[1.150,.372]],[[1.070,.405],[1.140,.470]],deep,grille,.005,{n:5,across:4,rim:[.006,shut,PAINT]});
  line(bonnet,dense([[.118,0],[.128,.300],[.170,.560]],.08),.0040,shut,seal,.003);line(bonnet,dense([[.640,.770],[.900,.768],[1.200,.760],[1.420,.735]],.12),.0040,shut,seal,.003);
  // The vent that ends the front wing: black, slanting from under a bright blade down to the sill.
  lay(side,[[1.744,.340],[1.600,.538],[1.478,.706]],[[1.790,.340],[1.652,.538],[1.560,.706]],ink,grille,.004,{n:14,across:3});
  line(side,dense([[1.742,.336],[1.600,.532],[1.474,.706]],.05),.0070,shut,PAINT,.012);
  lay(side,[[1.430,.722],[1.480,.712],[1.690,.740]],[[1.436,.748],[1.500,.768],[1.700,.768]],early?FL:silver,early?FM:cast,.018,{n:9,across:3});
  if(hi)lay(side,[[1.590,.735],[1.660,.744]],[[1.590,.758],[1.660,.762]],ink,seal,.024,{n:3,across:2});
  lay(side,[[.440,.640],[.590,.652]],[[.440,.664],[.600,.676]],early?amber:[.80,.80,.78],LENS,.006,{n:5,across:2,rim:[.004,ink,seal]});
  // Door, handle, bumper seams, filler flap.
  const door=[[1.700,.945],[1.690,.80],[1.720,.680],[1.850,.300],[2.660,.300],[2.770,.360],[2.900,.610],[2.965,.760],[2.985,.900],[2.985,.985]];
  if(hi)line(side,close?dense(door,.10):door,.0050,shut,seal,.004);
  lay(side,[[2.700,.822],[2.730,.814],[2.930,.822]],[[2.700,.842],[2.730,.854],[2.940,.856]],silver,cast,.012,{n:7,across:3});
  line(side,dense([[3.98,.560],[4.20,.566],[4.44,.600]],.1),.0040,shut,seal,.004);line(side,dense([[.30,.560],[.44,.590],[.60,.600]],.05),.0036,shut,seal,.004);
  if(close)line(side,range(24,t=>[4.045+.078*Math.cos(t*2*Math.PI),.745+.078*Math.sin(t*2*Math.PI)]),.0030,shut,seal,.003);
  lay(side,[[4.330,.600],[4.352,.600]],[[4.270,.752],[4.290,.752]],early?ruby:[.62,.62,.63],LENS,.007,{n:2,across:5});
 });
 // Skirts.
 twin(()=>grid(g,range(hero?18:close?10:4,t=>{const d=mix(1.330,3.400,t),k=smooth(t/.03+.2)*smooth((1-t)/.03+.2);return [[.262,.002],[.254,.018*k],[.190,.034*k],[.138,.032*k],[.146,-.06]].map(([v,l])=>side(d,v,l));}),FL,FM));
 twin(()=>{
  // Four round lamps, the outer pair larger: a ring of light round a clear well.
  for(const [x,y,q,ax] of [[.690,.796,.102,.34],[.486,.780,.082,.12]]){
   const z=rear(x,y,0)[2]-dz(0)+dz(-.010),at=turned([x,y,z],[ax,.16,1]),n=close?(hero?34:20):hi?9:6;
   if(far){spin(g,at,[[q,.012],[.0005,.016]],n,ruby,LIGHT);continue;}
   spin(g,at,[[q*1.10,-.05],[q*1.10,.006],[q*1.02,.012]],n,ink,gloss);spin(g,at,[[q*1.02,.012],[q*.94,.020],[q*.58,.020],[q*.52,.010]],n,ruby,LIGHT);spin(g,at,[[q*.52,.010],[q*.34,.016],[.0005,.020]],n,early?[.55,.56,.58]:[.22,.010,.014],LENS);
  }
  // The black tray between two pairs of pipes set wide, a bright line over the diffuser of the later car.
  lay(stern,[[0,.180],[.520,.170],[.930,.190]],[[0,.360],[.480,.352],[.930,.372]],FL,FM,.010,{n:18,across:4,rim:[.006,shut,PAINT]});
  blade(ctx,stern,0,[[.262,-.02],[.256,.018],[.206,.030],[.180,.026],[.172,-.03]],FL,FM,{end:1.14,back:true});
  if(!far){if(close)for(const x of [.560,.716])tip(x,.268,4.648,.062,[.62,.63,.66],METAL);if(hi)for(const x of [.09,.24])box(x,.205,4.54,.014,.090,.20,ink,satin);
   if(!early)line(stern,dense([[0,.344],[.330,.344],[.440,.226]],.05),.0100,silver,cast,.024);
   // the boot: its lid between the inner lamps, the hollow for the plate
   line(stern,dense([[0,.654],[.400,.660],[.615,.700],[.620,.930]],.08),.0040,shut,seal,.004);line(bonnet,dense([[4.10,.640],[4.52,.610]],.1),.0040,shut,seal,.004);
   line(stern,dense([[0,.606],[.400,.606],[.318,.398],[0,.398]],.06),.0055,shut,PAINT,.009);}
  // Two feet for the wing.
  const y0=bonnet(4.36,.560)[1];
  g.loft([[4.190,.085,y0+.012,y0-.03],[4.260,.076,y0+.070,y0-.03],[4.380,.070,y0+.100,y0-.03],[4.470,.064,y0+.104,y0+.01]].map(([d,w,top,bot])=>({z:dz(d),x:.600,w,top,bot,e:3.6})),{seg:close?14:8,sub:close?2:1,c:paint,m:PAINT});
  // the edge that the pillar behind the side glass turns on, from the roof down to the deck
  if(close){const e=range(10,t=>{const d=mix(3.20,3.98,t),p=ctx.rail(d);return [p,t];});grid(g,e.map(([p,t])=>{const k=.012*Math.sin(Math.PI*Math.min(1,.15+t*.9));return [[-.030,-.006],[.004,k],[.012,-.050]].map(([x,y])=>[p[0]+x,p[1]+y+.003,p[2]]);}),paint,PAINT);}
 });
 // The wing: one swept blade, its ends drawn down to the flanks.
 const Y=bonnet(4.36,.560)[1]+.104;
 grid(g,range(far?4:hero?28:close?16:6,t=>{const x=mix(-.790,.790,t),a=Math.abs(x)/.79,e=smooth((a-.78)/.22),y=Y+.024-.016*a*a-.060*e*e,f=4.230+.050*a*a,b=4.510-.030*a*a,h=.020+.014*e;
  return [[f,y-.012],[f+.020,y+.004],[f+.11,y+.012],[b-.07,y+.018],[b-.008,y+.026],[b,y+.014],[b-.010,y-h],[f+.11,y-h-.010],[f+.020,y-h+.002],[f,y-.012]].map(([d,v])=>[x,v,dz(d)]);}),paint,PAINT,true);
 if(!far)for(const q of [-1,1])grid(g,[[4.290,-.052,-.085],[4.38,-.040,-.102],[4.480,-.026,-.092]].map(([d,a,b])=>[[q*.790,Y+a,dz(d)],[q*.790,Y+b,dz(d)]]),paint,PAINT,q>0);
 if(far)return;
 // Plain red and silver bars in the place of the letters; the plate.
 if(hi&&badge)for(const [f,x0,y,l] of [[front,0,early?.554:.526,.020],[rear,.330,.706,.012]])for(const [v,c] of [[y+.014,silver],[y-.012,ruby]])blob(f,[[x0-.034,v-.010,v+.010],[x0+.034,v-.010,v+.010]],c,METAL,l,{n:4,across:2,r0:.004,r1:.004});
 if(plate)tag(ctx,.500,rear(0,.500,.014)[2],1,plate,lin('#101216'),lin(PI),.290,.120);
 if(hi)box(0,.150,2.35,1.30,.020,2.30,ink,satin);
 // (the edge of the grey beam in the mouth)
 function b_ar(y0,y1,l){grid(g,range(close?10:4,t=>{const x=.505*t;return [[y1,.012],[y1-.008,l],[y0+.004,l],[y0,.012]].map(([y,q])=>front(x,y,q));}),FL,FM);}
};
