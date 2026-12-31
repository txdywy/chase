// The Karmann Ghia of the 100% series on a shell of its own: from photographs of the casting and the published dimensions of the car; no scans,
// no third-party meshes, no maker's marks.
import {uncover} from './roadconv-kit.js?v=2';
import {tailor,shell} from './road100-tailor.js?v=1';
import {mix,unit,smooth,bump,five} from './road100-trim.js?v=1';
import {paneFrame} from './road100-street.js?v=2';
import {flank,hemOf,wipers,fit} from './road100-sport.js?v=1';

// ==== the coupe: a bluff round nose without a radiator, two small nostrils in it, round lamps in the ends of the wings, a bonnet higher than they are,
// one arc of a roof over slim posts, hips that start behind the doors, a long tail that falls away round ====
const S={...shell,front:.790,length:4.110,sill:.180,eye:.14,shoulderAt(d){const e=1-smooth(d/.40),b=smooth((d-2.5)/.6),z=smooth((d-3.75)/.36);return [mix(.170,.120,e)+.040*b-.060*z,mix(.150,.105,e)+.030*b-.070*z];},arches:[[.350,.004,0,1],[.352,.002,0,1]],columns:16,
 body:[[0,.590,.572,.560],[.035,.644,.634,.664],[.10,.694,.694,.736],[.28,.758,.746,.784],[.55,.812,.772,.806],[.79,.842,.784,.812],[1.10,.870,.796,.810],[1.30,.878,.800,.808],[1.70,.876,.804,.806],[2.10,.876,.810,.806],[2.50,.878,.828,.812],[2.85,.876,.852,.824],
  [3.19,.858,.860,.826],[3.50,.818,.846,.808],[3.75,.768,.812,.768],[3.92,.718,.764,.712],[4.02,.676,.718,.654],[4.08,.636,.672,.590],[4.110,.600,.630,.520]],
 nose:[[.200,.120],[.270,.050],[.350,.016],[.440,0],[.540,.004],[.600,.030]],tail:[[.230,.150],[.300,.060],[.380,.014],[.450,0],[.540,.010],[.630,.040]],sweep:[.150,.190],well:d=>mix(.40,.53,smooth(d/.4))*mix(1,.62,smooth((d-3.6)/.4)),
 roof:[[1.340,.912],[1.460,1.014],[1.580,1.106],[1.700,1.176],[1.830,1.222],[2.020,0],[2.220,1.232],[2.420,1.198],[2.620,1.132],[2.800,1.050],[2.960,.962],[3.070,.896]],pull:.10,
 cabin:{a:1.250,b:1.800,c:2.340,d:3.130,base:.690,roof:.520,door:2.330,quarter:2.735,crown:.040,round:.120,blend:.22,margin:[.930,.870],trim:.010,header:.036,frit:1.020,lean:-.03,oval:.16,heel:.836,
  outline:[[1.385,.808,.808],[1.460,.804,.876],[1.600,.803,1.000],[1.730,.803,1.090],[1.860,.804,1.138],[2.050,.806,1.156],[2.300,.812,1.142],[2.480,.822,1.092],[2.600,.834,1.030],[2.690,.852,.962],[2.735,.890,.896]]},
 seat:2.080,
 bonnet(d,x,{yc,yh}){const back=smooth((d-3.0)/.5);return yc+(yh-yc)*smooth((x-mix(.200,.160,back))/mix(.420,.440,back));},
 sideWidth:flank({c:()=>.500,soft:()=>1.3,roll:.050,tuck:.060,add:(d,y)=>.013*(1-smooth((d-1.18)/.45))*smooth((d-.30)/.3)*bump(y-.60,.20)+.017*smooth((d-2.56)/.12)*(1-smooth((d-3.55)/.45))*bump(y-.62,.22),lip:.010}),hem:hemOf(4.110,.182,.200,.290),floor:d=>d<.45?.226:d>3.6?.270:.172};
export const ghia=trim=>tailor('ghia',{wheel:{...five,front:undefined},shape:fit({...S,trimming:trim},[.315,.320])(2.40),
 parts:t=>{const {ctx,hi,close,far,hero,prow,stern,side,line,blob,twin,joint,under,silver,satin,bonnet,range,ruby,LIGHT,chrome,clear,LENS,g,grid,rod,dz,paint,PAINT,shut,deep,grille,screen,pane,rail,S,spin,turned,drum}=t,ink=[[.016,.017,.019],satin];uncover(ctx);
  // ---- the nose: two small nostrils, each with three bright bars; round lamps standing nearly upright in the ends of the wings ----
  twin(()=>{blob(prow,[[.150,.462,.508],[.166,.450,.522],[.330,.456,.534],[.366,.474,.524]],deep,grille,.006,{n:close?12:5,across:close?4:3,r0:.018,r1:.030,rim:hi?[.0068,...chrome,.010]:null});if(hi)for(const [y,a,b] of close?[[.470,.160,.352],[.489,.158,.360],[.508,.164,.358]]:[[.488,.160,.355]])line(prow,[[a,y],[b,y+.004]],.0056,...chrome,.013);
   const x=.628,y=.592,p=prow(x,y,0),at=turned([x,y,p[2]-.026],[.10,.13,-1]),n=close?(hero?32:20):hi?12:7;
   if(far)spin(g,at,[[.090,.022],[.0005,.030]],n,clear,LENS);
   else{spin(g,at,[[.114,-.120],[.111,.004],[.104,.024]],n,paint,PAINT);spin(g,at,[[.106,.020],[.100,.036],[.088,.038],[.084,.028]],n,...chrome);spin(g,at,[[.086,.028],[.060,.042],[.030,.049],[.0005,.051]],n,clear,LENS);}
   if(hi){const q=prow(.560,.424,0);drum([.560,.424,q[2]-dz(0)],'z',[[.0005,.03],[.034,.03],[.034,-.012],[.027,-.016]],...chrome,close?14:7);drum([.560,.424,q[2]-dz(0)],'z',[[.027,-.014],[.018,-.026],[.0005,-.030]],[.92,.46,.05],LENS,close?12:6);}});
  // ---- the bright air dam under the chin, the boards along the sills ----
  twin(()=>{grid(g,range(hero?22:close?12:hi?7:3,u=>{const x=1.08*u,k=smooth((1.11-u)/.16);return [[.262,.004],[.246,.022*k],[.196,.050*k],[.148,.058*k],[.138,.044*k],[.150,-.02]].map(([v,l])=>prow(x,v,l));}),...silver);
   grid(g,range(close?14:hi?7:3,u=>{const d=mix(1.170,2.810,u),k=smooth(u/.05+.3)*smooth((1-u)/.05+.3);return [[.214,.003],[.204,.030*k],[.170,.040*k],[.146,.034*k],[.150,-.05]].map(([v,l])=>side(d,v,l));}),...silver);});
  // ---- a fine bright line from the lamp to the tail ----
  if(hi)twin(()=>line(side,range(close?26:12,u=>{const d=mix(.36,3.86,u);return [d,.646+.020*smooth((d-2.2)/.9)];}),.0055,...chrome,.004));
  // ---- bright round the glass: the screen, the door's pane, the little one behind it that closes in a curve, the wrapped one at the back ----
  {paneFrame(t,.0085,chrome);if(hi)twin(()=>{
    g.tube([...range(8,u=>screen(0,mix(.02,.97,u),.945)),...range(8,u=>screen(0,.985,mix(.93,0,u)))].map(p=>[p[0]+.002,p[1]+.006,p[2]]),.0095,.0080,{sides:close?6:4,c:chrome[0],m:chrome[1]});
    const q=(v,x)=>{const p=screen(2,v,x);return [p[0],p[1]+.005,p[2]+.003];},half=v=>.900*(1-.16*(1-Math.sqrt(Math.max(0,1-(Math.max(0,Math.abs(2*v-1)-.45)/.55)**2))));
    g.tube([...range(8,u=>q(.03,u*half(.03))),...range(12,u=>q(mix(.05,.95,u),half(mix(.05,.95,u)))),...range(8,u=>q(.970,half(.97)*(1-u)))],.0100,.0085,{sides:close?6:4,c:chrome[0],m:chrome[1]});});}
  // ---- doors with rounded corners, their handles, mirrors; the seams of the lids ----
  joint(side,[[1.420,.782],[1.330,.700],[1.300,.560],[1.310,.300],[1.350,.232],[2.280,.232],[2.350,.280],[2.372,.420],[2.366,.800]]);if(hi)twin(()=>blob(side,[[2.170,.716,.734],[2.182,.710,.740],[2.310,.712,.742],[2.322,.718,.736]],...chrome,.014,{n:8,across:3,r0:.008,r1:.008}));
  if(hi)twin(()=>{rod([[.730,.842,1.440],[.800,.890,1.410],[.818,.915,1.405]],.0085,...chrome,close?6:4);g.loft([[-.050,.35],[-.024,.86],[.014,1],[.024,.95]].map(([v,k])=>({x:.826,z:dz(1.400+v),w:.110*k,top:.935+.050*k,bot:.935-.050*k,e:2.0})),{seg:close?14:8,sub:close?2:1,c:chrome[0],m:chrome[1]});});
  joint(bonnet,[[.150,0],[.160,.200],[.240,.330],[.60,.430],[1.050,.500],[1.160,.470],[1.190,.380],[1.200,0]],.0046);
  // ---- the tail: upright oval lamps at the ends of the hips, a lid with rows of slots, the plate, two pipes ----
  twin(()=>{const L=(y,x,l)=>stern(x,y,l);blob(L,[[.510,.612,.662],[.530,.594,.682],[.620,.590,.682],[.668,.598,.668],[.684,.612,.654]],ruby,LIGHT,.012,{n:close?16:7,across:close?6:3,r0:.040,r1:.040,rim:hi?[.0075,...chrome,.014]:null});if(hi)blob(L,[[.516,.622,.654],[.526,.608,.668],[.552,.604,.672]],[.92,.46,.05],LENS,.018,{n:6,across:3,r0:.016,r1:.004});});
  joint(bonnet,[...LID.map(([x,d])=>[d,x])],.0050);if(hi)twin(()=>{for(const [d,w] of close?[[3.360,.250],[3.395,.262],[3.430,.270],[3.465,.276]]:[[3.38,.255],[3.44,.27]])line(bonnet,[[d,.050],[d,w]],.0085,...ink,.004);});
  if(hi)blob(stern,[[-.180,.392,.484],[-.166,.382,.494],[.166,.382,.494],[.180,.392,.484]],...ink,.010,{n:close?10:5,across:3,r0:.012,r1:.012});
  if(hi)twin(()=>drum([.240,.236,4.030],'z',[[.0005,-.22],[.030,-.22],[.030,.110],[.025,.114],[.0005,.05]],...chrome,close?16:8));
  if(far)return;under([],3.8);wipers(t,...ink);void shut;void unit;}});
// the lid over the engine: [across, distance]
export const LID=[[0,3.230],[.300,3.240],[.390,3.290],[.410,3.500],[.360,3.760],[.200,3.860],[0,3.870]];
