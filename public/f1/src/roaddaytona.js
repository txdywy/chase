// Shelby's Daytona Coupe of 1965: a long low nose that rounds down over a small mouth with a driving lamp at each side, lamps lying back in the wings under
// clear covers, a slot across the lid that lets the radiator's air out ahead of a hump, a tall slot behind the front wheel, two pipes under each door, a short
// tall cabin with a small pane behind the door, a roof that runs down in glass to a tail cut off square, with a lip that stands up from it. Drawn from views
// of the car from the side, the front and the rear and from photographs of the castings; no scans, no third-party meshes, no marks.
import {shell} from './road100-tailor.js?v=2';
import {mix,unit,smooth,bump} from './road100-trim.js?v=1';
import {flank,hemOf,wipers,fit} from './road100-sport.js?v=2';
import {settle,rowsTo,bench,paneEdge,post,cowl} from './roadmodern.js?v=1';
import {sheets,overWing} from './roadconv-kit.js?v=2';

export const DAY={L:4.150,front:.900,wb:2.286};
const roll=flank({c:d=>mix(.500,.580,smooth((d-1)/2)),soft:()=>1.25,roll:.066,tuck:.050,add:(d,y)=>.012*bump(d-3.30,.55)*smooth((.86-y)/.2)-.010*bump(d-1.95,.55),lip:.014});
export const daytonaShape=fit(settle({...shell,front:DAY.front,length:DAY.L,sill:.205,fairing:.110,crisp:.010,columns:15,fan:28,well:.54,clearance:.036,
 shoulderAt(d){const f=smooth(d/.55),b=smooth((4.15-d)/.55),k=Math.min(f,b);return [.090+.105*k,.080+.085*k];},arches:[[.372,.012,0,1],[.386,.012,0,1]],
 body:[[0,.542,.530,.520],[.04,.578,.566,.602],[.10,.612,.612,.678],[.20,.650,.674,.744],[.40,.712,.748,.806],[.62,.764,.790,.836],[.900,.810,.808,.848],[1.20,.842,.808,.844],[1.55,.868,.804,.832],[1.88,.884,.806,.822],[2.40,.886,.814,.820],[2.80,.886,.838,.834],[3.186,.888,.874,.856],[3.55,.884,.880,.850],[3.80,.874,.864,.822],[3.98,.858,.842,.784],[4.09,.836,.818,.736],[4.150,.808,.792,.690]],
 nose:[[.200,.120],[.260,.044],[.340,.008],[.420,0],[.490,.010],[.542,.044]],tail:[[.300,.140],[.360,.064],[.440,.016],[.560,0],[.700,.008],[.808,.030]],sweep:[.250,.070],bow:[.060,.040],
 roof:[[1.960,.936],[2.040,1.010],[2.120,1.080],[2.200,1.136],[2.300,1.174],[2.450,1.195],[2.650,1.201],[2.850,1.193],[3.050,1.168],[3.250,1.124],[3.450,1.066],[3.650,.998],[3.800,.944],[3.880,.916]],
 cabin:{a:1.880,b:2.260,c:2.960,d:3.940,base:.660,roof:.490,door:2.900,quarter:3.120,waist:true,crown:.044,round:.140,pull:[.210,.060,0,-.080],blend:.22,margin:[.930,.860],rearTaper:[1,.860],trim:.010,header:.036,frit:1.020,
  outline:[[2.200,.842,.854],[2.270,.842,.930],[2.350,.842,1.012],[2.440,.843,1.058],[2.600,.845,1.076],[2.840,.850,1.074],[2.960,.855,1.052],[3.040,.864,1.004],[3.090,.880,.946],[3.110,.896,.918]]},
 seat:2.620,trimming:['#1d1e21','#17181a'],cuts:rowsTo(.700,[6,9]),
 bonnet(d,x,{yc,yh}){const e=mix(.250,.330,smooth((d-1.0)/.8)),h=smooth((d-1.030)/.05)*(1-smooth((d-1.78)/.10)),k=smooth((d-.10)/.35)*(1-smooth((d-1.80)/.08)),b=smooth((d-2.9)/.6);return mix(yc,yh,mix(smooth((x-.30)/.34),smooth((x-.52)/.24),b))+h*.036*(1-smooth((x-e)/.060))-k*.016*bump(x-.420,.090);},
 sideWidth:(d,y,q)=>roll(d,y,q),hem:hemOf(DAY.L,.206,.215,.310),floor:d=>d<.50?.196:d>3.4?mix(.200,.300,smooth((d-3.4)/.5)):.200,
}),[.324,.336])(DAY.wb);

export const daytonaParts=t=>{
 const {ctx,kit,hi,close,far,hero,prow,stern,side,line,twin,joint,under,bonnet,chrome,silver,paint,PAINT,shut,rod,drum,disc,blob,g,grid,range,pick,screen,dz,ink,satin,ruby,LIGHT,LENS,dense,gloss}=t,{black}=bench(t),lay=sheets(ctx,kit),W=overWing(ctx),L=DAY.L,plate=[[.70,.71,.72],silver[1]],WHITE=[.92,.94,.97],HOLE=[.006,.007,.008];
 // ---- the mouth, wider than it is high, a net in it; a driving lamp sunk in each cheek ----
 twin(()=>{lay(prow,[[0,.250],[.240,.252],[.300,.280]],[[0,.418],[.250,.416],[.304,.388]],HOLE,kit.grille,.005,{n:9,across:4});if(hi)line(prow,[[0,.426],[.256,.424],[.316,.392],[.312,.276],[.246,.244],[0,.242]],.0090,...plate,.008);
  disc(prow,.430,.345,.004,!hi?[[.068,.0005,.004,[.80,.83,.86],LENS]]:[[.078,.066,.004,paint,PAINT],[.066,.060,-.004,...black],[.060,.052,.010,...chrome],[.052,.0005,.008,[.86,.88,.90],LENS]]);});
 // ---- the lamps: dark wells that run back along the wings under clear covers, a round lamp at the front of each ----
 {const n=pick(32,20,10,6),at=(q,u,l)=>{const a=u*2*Math.PI,s=Math.sin(a),k=s>0?1:.82;return W(.215+(s>0?.250:.135)*q*s,.575+.105*k*q*Math.cos(a)+.030*q*s,l);};
  twin(()=>{grid(g,range(n,u=>[1,.70,.36,.0005].map(q=>at(q,u,.004+.010*(1-q*q)))),[.060,.064,.070],LENS,true);if(hi)g.tube(range(n,u=>at(1.02,u,.003)),.0070,.0070,{sides:close?6:4,c:shut,m:PAINT,up:[0,1,0]});
   if(!far){const ring=(r0,r1,l,c,m)=>grid(g,range(n,u=>[r0,r1].map(q=>{const a=u*2*Math.PI;return W(.205+1.20*q*Math.sin(a),.580+.96*q*Math.cos(a),l);})),c,m,true);if(hi){ring(.056,.068,.016,...chrome);ring(.020,.057,.018,[.74,.76,.79],LENS);}ring(.0005,hi?.022:.060,.021,WHITE,LENS);}});}
 // ---- the slot across the lid, its two side walls, the hump behind it; small scoops by the screen ----
 if(!far){lay(bonnet,[[.880,-.270],[1.040,-.250]],[[.880,.270],[1.040,.250]],HOLE,kit.grille,.004,{n:4,across:8});for(const s of [-1,1])line(bonnet,[[.868,s*.276],[1.046,s*.256]],.0100,...plate,.010);line(bonnet,[[1.050,-.262],[1.050,0],[1.050,.262]],.0090,paint,PAINT,.006);
  if(hi)twin(()=>{blob((x,d,l)=>bonnet(d,x,l),[[.590,1.700,1.780],[.606,1.690,1.800],[.680,1.690,1.800],[.696,1.700,1.780]],...black,.004,{n:6,across:3,r0:.014,r1:.014,rim:[.0110,paint,PAINT,.014]});});}
 // ---- a tall slot behind the front wheel with bright blades in it; two pipes, one over the other, under the door ----
 twin(()=>{lay(side,[[1.560,.420],[1.660,.420]],[[1.560,.650],[1.660,.650]],...black,.004,{n:3,across:6,rim:hi?[.0070,...plate]:null});if(close)for(let j=0;j<6;j++)line(side,[[1.566,.446+j*.035],[1.654,.452+j*.035]],.0050,...plate,.008);else if(hi)for(let j=0;j<3;j++)line(side,[[1.566,.470+j*.060],[1.654,.476+j*.060]],.0080,...plate,.008);
  if(hi)for(const [y,o] of [[.262,.030],[.196,.004]]){rod([[.700,y+.010,1.380],[.790+o,y,1.480],[.826+o,y,1.600],[.832+o,y,2.560]],.032,...chrome,hero?14:close?10:6);drum([.832+o,y,2.562],'z',[[.032,-.01],[.026,.004],[.0005,-.03]],...black,12);}});
 // ---- the tail: cut off and a little hollow, two round lamps a side one above the other, the lip that stands up along its edge, higher at the middle ----
 twin(()=>{for(const [y,r] of [[.690,.044],[.575,.044]])disc(stern,.590,y,.004,!hi?[[r,.0005,.012,ruby,LIGHT]]:[[r*1.22,r*1.04,.004,...chrome],[r*1.04,r*.92,.014,...chrome],[r*.92,.0005,.016,ruby,LIGHT]]);
  grid(g,range(close?14:6,u=>{const x=mix(0,.690,u),p=stern(x,.800,0),k=1-.55*smooth((u-.55)/.45);return [[-.250,.004],[-.120,.036*k],[-.020,.104*k],[.024,.124*k],[.030,.116*k],[.014,.070*k],[.002,-.010]].map(([d,h])=>[p[0],bonnet(L-.050+Math.min(d,0),x)[1]+h,p[2]+d]);}),paint,PAINT,true);});
 if(hi)joint(stern,[[0,.770],[.380,.770],[.430,.730],[.430,.420],[.390,.380],[0,.380]],.0044);if(hi)disc(stern,0,.450,.004,[[.030,.0005,.012,...chrome]]);
 // ---- glass: a post that leans back behind the door and a small pane after it; the frame of the plexiglass over the tail ----
 paneEdge(t,.0095,silver);post(t,[2.950,2.900],.036,[paint,PAINT]);
 if(close)g.tube([...range(8,u=>{const p=screen(0,mix(.02,.97,u),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,u=>{const p=screen(0,.985,mix(.93,0,u));return [p[0],p[1]+.006,p[2]];})],.0090,.0070,{sides:hero?6:4,c:silver[0],m:silver[1]}),g.tube([...range(8,u=>{const p=screen(0,mix(.02,.97,u),.945);return [-p[0]-.002,p[1]+.005,p[2]];}),...range(8,u=>{const p=screen(0,.985,mix(.93,0,u));return [-p[0],p[1]+.006,p[2]];})],.0090,.0070,{sides:hero?6:4,c:silver[0],m:silver[1]});
 if(hi){const q=(v,x)=>{const p=screen(2,v,x);return [p[0],p[1]+.005,p[2]+.003];};twin(()=>g.tube([...range(8,u=>q(.05,u*.86)),...range(9,u=>q(mix(.07,.93,u),mix(.86,.82,u))),...range(8,u=>q(.950,mix(.82,0,u)))],.0080,.0070,{sides:close?6:4,c:silver[0],m:silver[1]}));}
 // (a filler on the right shoulder, small mirrors)
 if(hi){const p=bonnet(3.700,.610);drum([.610,p[1],3.700],'y',[[.050,-.03],[.050,.010],[.040,.018],[.0005,.020]],...chrome,close?16:8);}
 if(close)twin(()=>{const p=side(2.190,.820,0);rod([[p[0]-.010,.815,2.190],[p[0]+.010,.880,2.170],[p[0]+.040,.910,2.160]],.008,...chrome,5);g.loft([[-.050,.30],[-.030,.80],[.010,1],[.020,.95]].map(([v,k])=>({z:dz(2.160+v),x:p[0]+.050,w:.096*k,top:.920+.038*k,bot:.920-.038*k,e:2.1})),{seg:12,sub:1,c:silver[0],m:kit.CHROME});});
 joint(side,[[2.130,.812],[2.060,.700],[2.050,.360],[2.080,.270]],.0050);joint(side,[[2.080,.270],[2.780,.270]],.0050);joint(side,[[2.980,.836],[2.960,.700],[2.860,.420],[2.780,.270]],.0050);joint(side,[[1.835,.798],[1.835,.260]],.0056);
 if(close)twin(()=>blob(side,[[2.800,.716,.732],[2.812,.710,.738],[2.880,.712,.740],[2.892,.718,.734]],...silver,.010,{n:8,across:3,r0:.010,r1:.010}));
 if(far)return;joint(bonnet,[[1.840,0],[1.838,.480],[1.834,.660]],.0056);cowl(t);under([],3.6);wipers(t,...black);void unit;void dense;void gloss;void ink;
};
