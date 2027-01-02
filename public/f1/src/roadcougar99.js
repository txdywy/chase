// The tuned Cougar of the 100% series: a short round tail, a cabin that starts over the front wheels, one arch of a roof whose side window runs to a
// point, a deep blunt apron, a white wing carried back past the tail. From photographs of the castings; no scans, no third-party meshes, no marks.
import {tailor,shell} from './road100-tailor.js?v=2';
import {unit,smooth,mix,bump} from './road100-trim.js?v=1';
import {flank,hemOf,wipers,fit,seat} from './road100-sport.js?v=2';
import {inkOf,plank,plate,wingMirror,backFrame} from './road100-street.js?v=2';
import {daylight} from './roadchevelle.js?v=2';
const lampAt=(t,pts,c,rim,m)=>{const {blob,bonnet,twin,hi,close}=t,[Q,s]=seat(t,pts);twin(()=>blob(bonnet,Q,...c,.005,{n:close?16:7,across:close?6:3,r0:.050,r1:.070,rim:hi?[.0050,...(rim||inkOf(t)),.005]:null}));void m;return s;};

export const cougar99=wheel=>tailor('cougar99',{wheel,
 shape:fit({...shell,sidewall:[.004,.040],front:.870,length:4.300,shoulderAt(d){const e=1-smooth(d/.40),b=smooth((d-3.0)/.6);return [.160-.040*e-.020*b,.130-.040*e-.030*b];},arches:[[.372,.010,0,1],[.404,.012,0,1]],
  body:[[0,.520,.505,.730],[.04,.580,.568,.796],[.16,.650,.642,.850],[.45,.755,.762,.884],[.87,.868,.862,.904],[1.15,.930,.878,.902],[1.60,.930,.884,.888],[2.10,.930,.890,.876],[2.70,.936,.918,.884],[3.10,.950,.962,.900],[3.57,.970,.996,.908],[3.85,.970,.986,.892],[4.05,.956,.956,.858],[4.18,.928,.918,.810],[4.26,.880,.870,.760],[4.300,.830,.820,.720]],
  nose:[[.190,.030],[.260,.004],[.340,0],[.430,.008],[.500,.030],[.560,.076]],tail:[[.300,.130],[.370,.040],[.460,0],[.560,.004],[.640,.020],[.780,.026],[.860,.050],[.930,.100]],sweep:[.165,.170],
  roof:[[1.360,.955],[1.500,1.036],[1.660,1.122],[1.820,1.194],[1.980,1.248],[2.180,1.288],[2.440,1.306],[2.700,1.300],[2.920,1.276],[3.120,1.236],[3.340,1.168],[3.540,1.094],[3.720,1.020],[3.780,.996]],
  cabin:{a:1.300,b:2.020,c:3.020,d:3.820,base:.730,roof:.530,door:2.620,quarter:3.120,drop:.076,crown:.046,round:.130,blend:.24,margin:[.930,.840],trim:.012,header:.042,frit:1.020,pillarless:true},
  seat:2.430,trimming:['#232427','#1c1d20'],columns:14,
  bonnet(d,x,{yc,yh}){const front=1-smooth((d-1.32)/.2),s=smooth((d-.10)/.35),back=smooth((d-3.0)/.5);return yc+(yh-yc)*mix(smooth((x-.360)/.360),smooth((x-.50)/.25),back)+front*s*(.016*bump(x-mix(.36,.56,unit(d/1.3)),.060)-.012*bump(x-mix(.46,.68,unit(d/1.3)),.050));},
  sideWidth:flank({c:d=>mix(.540,.640,smooth((d-1)/2)),soft:()=>1.2,roll:.046,add:(d,y)=>.020*smooth((.300-y)/.03)*smooth((d-1.28)/.06)*(1-smooth((d-3.12)/.06))-.026*bump(y-.480,.080)*smooth((d-2.0)/.8)*(1-smooth((d-3.05)/.10)),lip:.014}),hem:hemOf(4.300,.206,.190,.330),floor:d=>d<.50?.210:d>3.8?.330:.196},[.317,.353])(2.7),
 parts:t=>{const {ctx,hi,close,far,prow,stern,side,line,blob,twin,lights,joint,under,silver,satin,ink,bonnet,ruby,LIGHT,chrome,disc,clear,LENS,dz,paint,PAINT,drum,g,grid,range,mix,steel,CHROME,rod}=t,black=inkOf(t),lens=[[.70,.72,.74],LENS],white=[[.90,.90,.88],t.kit.enamel];void steel;void CHROME;
  // ---- a wide mouth under the lip with two bright lamps a side in it ----
  blob(prow,[[-.500,.330,.370],[-.450,.302,.398],[0,.286,.406],[.450,.302,.398],[.500,.330,.370]],...black,.003,{n:close?20:10,across:close?4:3,r0:.040,r1:.040});twin(()=>{for(const x of [.300,.420])if(hi)disc(prow,x,.348,.006,[[.046,.036,.004,...chrome],[.036,.0005,.012,clear,LENS]]);});
  if(hi)blob(prow,[[-.240,.450,.468],[-.220,.442,.476],[.220,.442,.476],[.240,.450,.468]],...black,.004,{n:12,across:3,r0:.010,r1:.010});
  const s=lampAt(t,[[.115,.440,.570],[.135,.420,.690],[.250,.490,.780],[.370,.630,.805],[.440,.735,.795]],lens);if(close)twin(()=>{for(const [d,x] of [[.200,.565+s],[.285,.690+s]]){const n=16;for(const [r0,r1,c,m] of [[.042,.034,...silver],[.034,.0005,[.86,.88,.90],LENS]])grid(g,range(n,u=>[r0,r1].map(k=>{const a=u*2*Math.PI;return bonnet(d+k*.8*Math.sin(a),x+k*Math.cos(a),.010);})),c,m);}});
  // ---- what the clear lid shows: two covers, runners between them, a throttle, on a smoked field in a frame ----
  {const f=bonnet;blob((x,d,l)=>{const p=f(d,Math.abs(x),l);return [Math.sign(x||1)*p[0],p[1],p[2]];},[[-.330,.700,1.060],[-.290,.600,1.150],[0,.560,1.180],[.290,.600,1.150],[.330,.700,1.060]],[.030,.032,.035],LENS,.004,{n:close?16:8,across:close?6:3,r0:.040,r1:.040,rim:hi?[.0070,[.10,.105,.11],satin,.006]:null});
   if(hi)twin(()=>{const c=[[.52,.53,.54],satin];blob(bonnet,[[.690,.170,.240],[.710,.160,.254],[1.060,.176,.274],[1.080,.190,.260]],...c,.010,{n:close?10:5,across:close?4:3,r0:.020,r1:.020});for(let j=0;j<(close?5:3);j++)line(bonnet,[[.730+j*(close?.075:.13),0],[.726+j*(close?.075:.13),.090],[.735+j*(close?.075:.13),.180]],.0220,[.62,.63,.64],satin,.012);line(bonnet,[[.630,.030],[.630,.200]],.0200,[.40,.41,.42],satin,.012);});}
  // ---- the tail: lamps cut by lines, an arched lip, pipes ----
  twin(()=>{blob(stern,[[.400,.640,.730],[.420,.612,.758],[.640,.622,.762],[.700,.650,.734]],ruby,LIGHT,.006,{n:close?12:6,across:close?6:3,r0:.030,r1:.030,rim:hi?[.0060,...black,.006]:null});blob(side,[[3.960,.800,.812],[4.060,.752,.826],[4.150,.716,.820],[4.180,.720,.790]],ruby,LIGHT,.006,{n:close?10:5,across:close?5:3,r0:.006,r1:.010,rim:hi?[.0050,...black,.006]:null});if(close)for(const x of [.480,.560])line(stern,[[x,.624],[x+.010,.758]],.0060,...black,.012);});
  if(hi){blob(stern,[[-.260,.490,.570],[-.236,.476,.586],[.236,.476,.586],[.260,.490,.570]],...black,.003,{n:12,across:3,r0:.020,r1:.020});twin(()=>drum([.400,.310,4.270],'z',[[.0005,-.24],[.042,-.24],[.042,.020],[.034,.024],[.0005,-.02]],...chrome,close?16:8));}joint(stern,[[0,.440],[.700,.456]],.0050);
  {const {pane}=ctx;ctx.kit=t.kit;twin(()=>{daylight(ctx,[[1.600,.930],[1.860,1.106,.08],[2.120,1.212,.08],[2.440,1.250],[2.740,1.212,.10],[3.190,1.006,.018],[2.700,.958],[2.100,.934]],{c:black[0],m:black[1],w:.0120});if(hi)line((d,y,l)=>{const q=pane(d,y);return [q[0]+l,q[1],q[2]];},[[2.640,.962],[2.610,1.10],[2.570,1.236]],.0190,...black,.0085);});}backFrame(t,.915);
  joint(side,[[1.590,.900],[1.560,.780],[1.560,.330],[1.590,.290],[2.440,.290],[2.500,.360],[2.590,.620],[2.640,.930]]);joint(side,[[1.260,.316],[3.120,.316]],.0046);
  if(hi)twin(()=>blob(side,[[2.420,.810,.836],[2.432,.802,.844],[2.540,.804,.846],[2.552,.812,.838]],t.shut,PAINT,.006,{n:8,across:3,r0:.012,r1:.012}));
  wingMirror(t,1.700,.985,.900);
  // ---- the wing: a white plank on a pair of legs that spread from the middle of the lid ----
  plank(t,{x:.760,at:[4.340,1.160],chord:.330,thick:.036,tilt:.044,c:white});plate(t,[[3.900,.950],[4.160,.920],[4.520,1.170],[4.370,1.176]],.150,{th:.018,lean:.060,c:white});
  if(far)return;joint(bonnet,[[.150,0],[.170,.380],[.330,.460],[.90,.660],[1.210,.715],[1.310,.640],[1.320,0]],.0050);under([],3.95);wipers(t,...black);void rod;void grid;void range;void mix;void g;}});
