// The second small coupe of one maker, 1970 to 1981: a long low nose, a roof that leans back in one line to a short turned-up tail, one window a side
// that ends at an upright post, a broad sail behind it, round flanks that swell over each wheel. One shell; the face and the tail are each year's
// own: 1970 with a beak between two hooded openings and one round lamp outside each, 1977 with a sharp prow and two square lamps in either opening.
// Measured off side views of the castings and the published dimensions of the full-size cars; the undersides are estimated. No badges.
import {coupeBay} from './road13.js?v=4';
import {base,blade,backlight,daylight,dense,draw,lamp,lips,mirror,seams,windscreen} from './roadchevelle.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t,bump=(v,w)=>Math.exp(-((v/w)**2));
const range=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n));
const EDGED=[[0,-.2],[.04,.62],[.40,.84],[.50,.98],[.62,1],[.90,.92],[.97,.60],[1,-.2]],DEEP=[.006,.007,.008],INK=[.012,.013,.015];
const boxes=(...l)=>(a,y)=>l.reduce((s,[a0,a1,y0,y1,q,ra=.04,ry=.022])=>s+q*(a0<=0?1:smooth((a-a0)/ra))*smooth((a1-a)/ra)*smooth((y-y0)/ry)*smooth((y1-y)/ry),0);
export const FT=.960,LT=4.820,LIDT=FT+.640,L77=4.960;
const EDGET=d=>mix(.560,.690,unit(d/1.6));
// Each opening of 1970 as a hollow in the face, deepest at the beak, and the round one of the lamp.
const HOLE70=boxes([.140,.660,.408,.640,-.046,.045,.026]),HOLE77=boxes([.050,.985,.446,.622,-.046,.040,.026]);
const FACE70=(a,y)=>HOLE70(a,y)+.062*(1-smooth(a/.24))*smooth((y-.34)/.10),
 FACE77=(a,y)=>HOLE77(a,y)+.090*(1-smooth(a/.30))*smooth((y-.30)/.08);
const shell=(late,o={})=>{const L=late?L77:LT;return {
 ...base,front:FT,length:L,fairing:.10,eye:.12,
 shoulder:[.140,.110],sill:.190,
 shoulderAt(d){const e=1-smooth(d/.45),b=1-smooth((L-d)/.42);return [.140-.060*e-.060*b,.110-.056*e-.056*b];},
 body:[[0,late?.640:.690,late?.622:.672,late?.800:.790],[.05,late?.668:.718,late?.652:.700,late?.842:.836],[.18,late?.712:.760,late?.704:.744,late?.890:.884],[.45,late?.776:.806,late?.784:.802,.924],[.96,.858,.868,.948],[1.42,.898,.888,.936],[1.78,.916,.896,.922],[2.20,.910,.892,.906],[2.60,.908,.898,.906],[2.95,.914,.922,.926],[3.30,.928,.954,.952],[3.70,.940,.966,.962],[4.05,.938,.950,.950],[L-.46,.920,.922,.924],[L-.20,.898,.892,.892],[L,.860,.852,.846]],
 nose:late?[[.215,.180],[.270,.110],[.330,.040],[.380,.006],[.430,0],[.470,.012],[.520,.030],[.590,.056],[.632,.078]]:[[.230,.200],[.290,.120],[.350,.060],[.410,.020],[.460,.004],[.520,0],[.600,.014],[.645,.032],[.682,.054]],
 tail:late?[[.290,.230],[.350,.120],[.410,.040],[.460,.006],[.520,0],[.560,.030],[.620,.046],[.720,.040],[.800,.014],[.860,0]]:[[.300,.240],[.370,.150],[.440,.092],[.520,.062],[.600,.044],[.700,.034],[.790,.012],[.860,0]],sweep:[.170,.095],
 relief(a,y,dir){return dir<0?(late?FACE77:FACE70)(a,y):late?0:-.016*smooth((y-.570)/.016)*smooth((.756-y)/.016)*smooth((.93-a)/.03);},
 roof:[[.870,.990],[1.000,1.078],[1.130,1.158],[1.230,1.206],[1.350,1.236],[1.560,1.252],[1.780,1.252],[2.000,1.240],[2.200,1.216],[2.400,1.180],[2.600,1.134],[2.800,1.082],[3.000,1.028],[3.160,.986],[3.260,.962]].map(([x,y])=>[+(x+FT).toFixed(3),y]),pull:.060,
 cabin:{a:FT+.790,b:FT+1.290,c:FT+2.060,d:FT+3.300,base:.755,roof:.575,door:FT+1.960,quarter:FT+2.110,drop:.080,crown:.028,round:.100,blend:.20,margin:[.930,.800],trim:.012,header:.052,pillarless:true,frit:.90},seat:FT+1.62,trimming:['#1b1c1f','#2a2b2f'],
 bonnet(d,x,{yc,yh,f}){
  // a ridge on each side that runs from the beak to the cowl, the wings a little higher outside them
  const lie=1-smooth((d-LIDT+.05)/.05),w=mix(.110,.330,unit(d/1.6));return yc+(yh-yc)*f*f+lie*.016*(1-smooth((x-w)/.060))*smooth((d-.02)/.20);
 },
 sideWidth(d,y,{w,top,axles}){
  // round from the shoulder down, drawn in along the door, a swelling round each wheel that fades slowly
  const c=y-.700,mid=smooth((d-1.45)/.55)*(1-smooth((d-3.0)/.45));
  return w-.010-.040*unit(c/.22)**1.6-.050*smooth((.46-y)/.27)-mid*(.020*bump(y-.50,.16)+.004)+mid*.006*bump(y-.715,.03)+lips(axles,d,y,top-.01,.030,.190,0,.010);
 },
 arches:[[.374,-.006,0,1],[.386,-.006,0,1]],
 hem:(d,open)=>Math.max(open,d<.55?mix(late?.235:.250,.200,smooth(d/.48)):d>4.12?mix(.215,.330,smooth((d-4.12)/(L-4.30))):.195),floor:d=>d<.55?.250:d>4.2?.315:.180,
 ...o,
};};
export const shape70T=shell(false),shape77T=shell(true);
const GLASS=[[1.020,.940],[1.335,1.172,.05],[1.560,1.196],[1.940,1.196],[2.060,1.180,.05],[2.080,1.060,.05],[2.050,.944,.04],[1.500,.936]].map(([x,y,r])=>[x+FT,y,r]);
// The scoop that stands through the lid, closed in front, open to the glass; c, m: what it is painted with.
export const shaker=(ctx,kit,c,m,d0=1.060,D=.520)=>{const {g,bonnet,dz,close,hi,far}=ctx,{grid,grille,range}=kit,n=close?9:hi?5:3,at=(t,a)=>{const w=mix(.120,.215,smooth(t*2.4)),h=mix(.034,.088,smooth(t*2.0)),x=Math.sin(a)*w*(1-.06*Math.cos(a)**2),k=Math.max(0,Math.cos(a))**.42;return [x,mix(bonnet(d0+D*t,0)[1]-.030,bonnet(d0+D*t,0)[1]+h,k),dz(d0+D*t)];};
 const m1=close?16:hi?10:6;grid(g,range(n,t=>range(m1,u=>at(t,(u-.5)*Math.PI))),c,m,false);if(far)return;
 grid(g,[range(m1,u=>at(0,(u-.5)*Math.PI)),range(m1,u=>{const p=at(0,(u-.5)*Math.PI);return [p[0]*.6,mix(p[1],bonnet(d0,0)[1]-.02,.7),p[2]-.045];})],c,m,true);
 grid(g,[range(m1,u=>at(1,(u-.5)*Math.PI)),range(m1,u=>{const p=at(1,(u-.5)*Math.PI);return [p[0]*.90,mix(p[1],bonnet(d0+D,0)[1],.14),p[2]+.001];}),range(m1,u=>{const p=at(1,(u-.5)*Math.PI);return [p[0]*.88,mix(p[1],bonnet(d0+D,0)[1],.18),p[2]-.060];})],DEEP,grille);
};
// A lip that rises from the boot and wraps its ends round the wings.
const tailLip=(ctx,{grid,C},{L,h,x1,c,m,late})=>{const {g,hero,close,hi,bonnet,dz,twin}=ctx,n=hero?22:close?14:hi?7:3;
 twin(()=>{const at=x=>{const e=smooth((x-.60)/(x1-.60)),H=h*(1-.35*e**2),y=d=>bonnet(d,Math.min(x,.83))[1]-(x>.83?(x-.83)*1.6:0),back=late?.045:.020,z=d=>dz(d-.055*e*e);
  return [[L-.330,-.004],[L-.200,H*.26],[L-.070,H*.80],[L-.010,H],[L+back*.8,H+.004],[L+back,H-.016],[L-.004,mix(-.050,-.006,e)]].map(([d,l])=>[x,y(Math.min(d,L))+l,z(d)]);};
  grid(g,range(n,t=>at(x1*t)),c,m);const p=at(x1),q=p.reduce((a,v)=>a.map((k,i)=>k+v[i]/p.length),[0,0,0]);grid(g,[p,p.map(()=>[q[0]-.004,q[1],q[2]])],c,m);});
};
// o: year, trim (lines round the windows), scoop, lip ([colour, material] where it is not the body's), spats
export const partsT=(o={})=>draw((ctx,kit)=>{
 const late=o.year===77,L=late?L77:LT,{g,G,hero,close,hi,far,paint,PAINT,bonnet,side,pane,rail,dz,line,twin,blob,prow,stern}=ctx,{C,LIGHT,LENS,CHROME,METAL,steel,grille,seal,tint,grid}=kit;
 const satin=C(.42,.1,.35),chrome=[steel,CHROME],own=[paint,PAINT],trim=o.trim||chrome,ruby=[.74,.030,.022],amber=[.95,.30,.02],n=hero?22:close?15:6,shut=tint(paint,.16);
 twin(()=>{
  if(late){
   // ---- 1977: in each half of the prow an opening that narrows to the beak, with two square lamps at its outer end ----
   blob(prow,[[.060,.505,.578],[.110,.484,.588],[.400,.476,.590],[.700,.478,.586],[.752,.490,.574]],DEEP,grille,.004,{n:n+4,across:4,r0:.012,r1:.016,rim:!hi?null:[.0130,...own,.014]});
   if(hi)for(let j=0;j<(close?5:3);j++){const y=mix(.490,.574,j/(close?4:2));line(prow,[[.080,mix(y,.540,.35)],[.200,y],[.366,y]],close?.0036:.006,o.bars||[.30,.31,.32],METAL,.010);}
   for(const x of [.468,.648])blob(prow,[[x-.080,.480,.584],[x+.080,.481,.582]],[.84,.86,.88],LENS,.009,{n:close?9:5,across:3,r0:.010,r1:.010,rim:!hi?null:[.0075,...chrome,.013]});
   if(close)for(const x of [.468,.648])for(let j=0;j<5;j++)line(prow,[[x-.056+j*.028,.486],[x-.056+j*.028,.578]],.0024,[.55,.57,.60],LENS,.0125);
   // the bumper below: a broad roll of the body, a slot under it, a chin
   if(hi)blob(prow,[[.120,.292,.346],[.136,.284,.354],[.600,.288,.350],[.640,.298,.340]],DEEP,grille,.004,{n:close?12:6,across:3,r0:.010,r1:.022,rim:[.0085,...own,.012]});
   if(hi)blob(prow,[[.500,.300,.338],[.600,.302,.336]],amber,LENS,.012,{n:6,across:2,r0:.008,r1:.010});
  }else{
   // ---- 1970: two hooded openings beside the beak, a round lamp deep in a hood of its own outside each ----
   blob(prow,[[.150,.462,.580],[.180,.446,.596],[.440,.440,.596],[.486,.454,.584]],DEEP,grille,.004,{n,across:4,r0:.020,r1:.024,rim:!hi?null:[.0130,...own,.012]});
   if(hi)for(let j=0;j<(close?6:3);j++){const y=mix(.464,.576,j/(close?5:2));line(prow,[[.166,y],[.300,y],[.470,y]],close?.0036:.006,[.24,.25,.26],METAL,.010);}
   lamp(ctx,prow,.640,.524,.084,.004,{ring:1.14});
   if(hi)blob(prow,[[.150,.298,.360],[.165,.290,.368],[.560,.294,.362],[.590,.302,.350]],DEEP,grille,.004,{n:close?12:6,across:3,r0:.010,r1:.020,rim:[.0075,...own,.010]});
   if(hi)lamp(ctx,prow,.680,.330,.036,.004,{glass:[.95,.62,.28]});
  }
  // a chin that hangs under the nose
  if(hi){const y0=late?.236:.256,at=(t,k)=>{const x=.740*t,p=prow(x,y0+.022,0);return [x,mix(y0+.022,y0-(late?.040:.045),k)+.030*t**3,p[2]+mix(.006,-.018,k)+.050*t**4];};grid(g,range(close?14:6,t=>[0,.5,1].map(k=>at(t,k))),...(o.chin||own),true);grid(g,range(close?14:6,t=>[at(t,1),[at(t,1)[0],at(t,1)[1]+.004,at(t,1)[2]+.055]]),...(o.chin||own),true);}
  // ---- the tail ----
  if(late){
   // a wide band of lamps with fine dark ribs, over a bumper that is part of the body
   blob(stern,[[.150,.590,.726],[.164,.582,.734],[.800,.586,.732],[.836,.598,.720]],INK,satin,.004,{n:close?14:6,across:3,r0:.010,r1:.016,rim:!hi?null:[.0080,...own,.010]});
   for(let k=0;k<(far?1:3);k++)blob(stern,far?[[.170,.600,.716],[.810,.600,.716]]:[[.170,.602+k*.040,.634+k*.040],[.816,.604+k*.040,.634+k*.040]],ruby,LIGHT,.010,{n:close?14:5,across:2,r0:.006,r1:.010});
   if(close)for(let k=1;k<6;k++)line(stern,[[.170+k*.108,.592],[.170+k*.108,.728]],.0040,INK,satin,.014);
   if(hi&&o.plate!==false)blob(stern,[[-.02,.598,.720],[.118,.598,.720],[.130,.606,.712]],[.80,.81,.80],satin,.006,{n:6,across:2,r0:0,r1:.006,rim:[.0060,...own,.010]});
  }else{
   // a lamp of two rows a side in a hollow panel, a blade of plate under each that leaves the middle free
   if(hi)blob(stern,[[-.02,.580,.746],[.820,.582,.746],[.850,.594,.734]],o.panel||paint,o.panel?satin:PAINT,.002,{n:close?12:5,across:3,r0:0,r1:.014});
   for(const y of [.626,.700])blob(stern,[[.300,y-.030,y+.026],[.314,y-.034,y+.030],[.790,y-.032,y+.030],[.810,y-.026,y+.024]],ruby,LIGHT,.008,{n:close?12:5,across:2,r0:.008,r1:.010,rim:!hi?null:[.0060,...chrome,.012]});
   blade(ctx,stern,[[.250,.470,.520,.012],[.290,.446,.542,.050],[.420,.440,.550,.054],[.640,.442,.550,.050],[.780,.448,.548,.040],[.870,.458,.542,.028],[.950,.470,.534,.012],[1.050,.482,.522,.004]],...chrome,EDGED);
   if(hi)blob(stern,[[-.02,.462,.556],[.150,.462,.556],[.164,.470,.548]],INK,satin,.004,{n:6,across:2,r0:0,r1:.006});
  }
  if(hi)for(const [a,b,y,c] of [[.260,.380,late?.440:.500,amber],[L-.420,L-.300,late?.500:.600,ruby]])for(const s of late?[-.017,.017]:[0])blob(side,[[a,y+s-.012,y+s+.012],[a+.008,y+s-(late?.013:.020),y+s+(late?.013:.020)],[b-.008,y+s-(late?.013:.020),y+s+(late?.013:.020)],[b,y+s-.012,y+s+.012]],c,LENS,.007,{n:6,across:2,r0:.005,r1:.005,rim:late?undefined:[.0045,...chrome,.008]});
  // ---- the window: one pane, upright behind ----
  daylight(ctx,GLASS,{c:trim[0],m:trim[1],w:.0110});
  if(far)return;
  // the vent behind the front wheel: a scallop that opens backwards
  if(hi){const a=1.520,b=1.640,y0=.600,y1=.770,at=(u,v)=>side(mix(a,b,u),mix(y0,y1,v),.002+.026*smooth(u*1.2)*smooth(Math.min(v,1-v)/.18));grid(g,range(close?7:4,u=>range(close?8:4,v=>at(u,v))),paint,PAINT,true);grid(g,[range(close?8:4,v=>at(1,v)),range(close?8:4,v=>side(b-.004,mix(y0,y1,v),.001))],DEEP,grille,false);blob(side,[[b,y0+.012,y1-.012],[b+.030,y0+.022,y1-.022]],DEEP,satin,.003,{n:5,across:2,r0:.002,r1:.014});}
  line(bonnet,[...(hi?[[.090,0],[.110,.30],[.180,.500]]:[]),...range(close?12:4,t=>{const d=mix(.230,LIDT-.03,t);return [d,EDGET(d)+.010];}),[LIDT,.655],[LIDT+.004,0]],.0060,DEEP,seal,.004);
  if(hi)line(bonnet,dense([[FT+3.330,0],[FT+3.330,.560],[FT+3.400,.590],[L-.120,.580],[L-.100,.540]],.14),.0044,shut,seal,.004);
  if(hi)seams(ctx,[[1.850,.890],[1.810,.780],[1.792,.560],[1.812,.260],[1.840,.232],[2.985,.232],[3.030,.264],[3.062,.480],[3.070,.700],[3.060,.900]],side);
  blob(side,[[2.780,.782,.812],[2.792,.776,.818],[2.950,.776,.818],[2.962,.782,.812]],...(o.handle||chrome),.010,{n:8,across:3,r0:.010,r1:.010});if(close)blob(side,[[2.806,.786,.800],[2.936,.786,.800]],DEEP,satin,.014,{n:5,across:2,r0:.005,r1:.005});
  if(hi&&o.mirror!==false)mirror(ctx,FT+1.050,.880,.965,.9);
  if(hi)for(const x of late?[.430,.510]:[.500]){g.tube([[x,.270,dz(L-.62)],[x,.270,dz(L-.05)]],.034,.034,{sides:close?10:6,c:steel,m:CHROME});g.lathe([x,.270,dz(L-.049)],[[.028,0],[.0005,0]],{axis:'z',segs:8,c:DEEP,m:satin});}
 });
 tailLip(ctx,kit,{L,h:late?.075:.060,x1:.868,c:o.lip?.[0]||paint,m:o.lip?.[1]||PAINT,late});
 windscreen(ctx,...trim);backlight(ctx,late?{apron:8,t0:.26,t1:.86,u0:.93,u1:.93,r:.05,c:trim[0],m:trim[1]}:{apron:8,t0:.28,t1:.82,u0:.84,u1:.80,r:.08,c:trim[0],m:trim[1]});
 if(!far)g.box(0,.180,-.05,1.34,.04,2.0,INK,satin);
});
export const bayT=(kit,api)=>coupeBay(kit,api,{LID:LIDT,EDGE:EDGET,half:.560,high:.880,lip:9,D:.120,Y:-.080,start:.210,shelf:-.050,floor:.300});
