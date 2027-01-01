// The Porsche 935/78 of Le Mans on a body of its own: a flat nose that slopes down to a lip, a square radiator mouth between two posts, doors that lie
// deep between the wheels, the cabin of a 911 with its roof drawn out straight over a very long tail, a wing on two uprights. Drawn from a view of
// the car square from the side and from photographs of the casting; no scans, no third-party meshes, no badges.
import {dress,shell,fit,flank,curve,mix,unit,smooth,bump,HOLE} from './roadmid.js?v=1';
import {settle,rowsTo,post,mirror,cowl} from './roadmodern.js?v=1';
import {chin} from './roadnissan.js?v=1';
import {porscheParts} from './roadnft-porsche.js?v=1';

const WHITE=[.92,.94,.97];
export const MOBY={L:4.830,front:1.060,wb:2.279};
const wide=[[0,.930],[.06,.962],[.16,.984],[.40,.996],[1.060,1.000],[1.32,.992],[1.48,.950],[1.62,.904],[1.80,.884],[2.20,.880],[2.52,.884],[2.68,.900],[2.78,.950],[2.90,.992],[3.10,1.006],[3.339,1.010],[3.80,1.004],[4.20,.984],[4.55,.956],[4.76,.928],[4.830,.905]],W=d=>{let i=1;while(i<wide.length-1&&d>wide[i][0])i++;const [a,b]=[wide[i-1],wide[i]];return mix(a[1],b[1],unit((d-a[0])/(b[0]-a[0])));};
const belly=d=>d<.4?.092:d>3.62?mix(.100,.410,smooth((d-3.62)/1.18)**.95):.092;
const roll=flank({c:()=>.560,soft:()=>.75,roll:.050,tuck:.004,add:(d,y)=>{const m=smooth((d-1.40)/.10)*(1-smooth((d-2.86)/.08));return m*(.992-W(d))*(1-smooth((y-.262)/.050));},lip:.010});
export const mobyShape=fit(settle({...shell,front:MOBY.front,length:MOBY.L,sill:.100,fairing:.060,crisp:.006,columns:18,fan:32,thin:false,well:.56,eye:.10,
 stations:hero=>hero?[1.45,1.55,2.62,2.72,2.76,2.82,2.86]:[1.5,2.7,2.80],
 shoulderAt(d){const e=1-smooth(d/.5),m=smooth((d-1.35)/.3)*(1-smooth((d-2.7)/.35)),z=smooth((d-4.0)/.7);return [.130-.050*e-.060*m-.040*z,.080-.035*e-.035*m-.030*z];},arches:[[.362,.006,0,1],[.400,.006,0,1]],
 body:[[0,.352,.348],[.05,.374,.372],[.10,.392,.394],[.20,.430,.440],[.30,.470,.488],[.40,.508,.532],[.54,.572,.598],[.72,.656,.672],[.89,.716,.724],[1.060,.754,.758],[1.25,.782,.776],[1.45,.800,.782],[1.70,.812,.784],[2.20,.814,.786],[2.60,.812,.798],[2.90,.814,.818],[3.15,.818,.832],[3.339,.824,.834],[3.60,.826,.822],[3.90,.822,.794],[4.15,.800,.762],[4.40,.752,.732],[4.60,.716,.712],[4.76,.704,.702],[4.830,.698,.694]].map(([d,a,b])=>[d,a,b,W(d)]),
 nose:[[.092,0],[.130,.030],[.170,.066],[.250,.110],[.320,.150],[.352,.176]],tail:[[.405,.040],[.430,.014],[.470,0],[.560,.006],[.660,.012],[.698,.024]],sweep:[.060,.060],bow:[.060,.040],
 roof:[[1.600,.862],[1.700,.934],[1.830,1.034],[1.920,1.106],[2.010,1.172],[2.080,1.210],[2.180,1.232],[2.300,1.242],[2.480,1.247],[2.720,1.240],[2.890,1.222],[3.130,1.172],[3.300,1.124],[3.540,1.046],[3.770,.964],[3.950,.902],[4.060,.866]],
 cabin:{a:1.500,b:2.090,c:2.840,d:4.120,base:.700,roof:.500,door:2.600,quarter:3.560,waist:true,closed:true,crown:.050,round:.120,pull:[.190,.060,0,-.05],blend:.20,margin:[.940,.780],rearTaper:[1,.800],trim:.012,header:.040,frit:1.020,cage:true,
  outline:[[1.830,.812,.822],[1.930,.812,.906],[2.040,.812,.996],[2.150,.812,1.060],[2.300,.813,1.092],[2.520,.816,1.102],[2.750,.822,1.088],[2.950,.832,1.056],[3.120,.842,1.014],[3.300,.854,.962],[3.460,.868,.912],[3.550,.880,.892]]},
 seat:2.300,trimming:['#15171a','#202127',true],cuts:rowsTo(d=>d>2.8?.800:.720,[7,9]),
 bonnet(d,x,{yc,yh}){const k=smooth((d-.20)/.35)*(1-smooth((d-1.40)/.12)),z=smooth((d-3.4)/.5);return mix(yc,yh,smooth((x-.44)/.28))-k*.014*bump(x-.600,.050)-z*(1-smooth((d-4.6)/.2))*.010*bump(x-.62,.10);},
 sideWidth:(d,y,q)=>roll(d,y,q),hem:(d,o)=>Math.max(o,belly(d)),floor:belly,
}),[.325,.366])(MOBY.wb);
export const moby=dress(t=>{
 const {ctx,kit,hi,close,far,prow,stern,side,line,twin,joint,under,bonnet,chrome,silver,paint,PAINT,shut,drum,lay,black,ruby,LENS,LIGHT,satin,gloss,g,dz}=t,L=MOBY.L,own=[paint,PAINT],pit=[[.012,.013,.015],gloss],{racingRim}=porscheParts(kit,ctx);
 // ---- the face lies back: a square mouth with a net between two posts, each with a round hole in it; a black corner beyond, a lamp behind its glass ----
 twin(()=>{lay(prow,[[0,.142],[.420,.142]],[[0,.306],[.400,.306]],HOLE,kit.grille,.006,{n:9,across:5});if(hi){line(prow,[[0,.314],[.408,.314],[.430,.134],[0,.134]],.0100,own[0],own[1],.014);if(close)for(let j=0;j<5;j++)line(prow,[[0,.164+j*.028],[.412,.164+j*.028]],.0040,[.070,.072,.078],satin,.011);}
  t.oval(prow,.520,.226,.042,.066,0,.006,!hi?[[1,.0005,.002,...pit]]:[[1.16,1,.006,...own],[1,.0005,-.002,...pit]]);
  lay(prow,[[.620,.138],[.780,.138],[.930,.146]],[[.616,.300],[.780,.306],[.930,.316]],...pit,.007,{n:9,across:5,rim:hi?[.0080,...own]:null});
  if(hi)for(const x of [.710,.830])t.disc(prow,x,.224,.010,[[.044,.036,.002,...silver],[.036,.0005,.006,WHITE,LENS]]);
  lay(side,[[.170,.134],[.500,.142],[.620,.148]],[[.300,.330],[.480,.340],[.600,.336]],...pit,.005,{n:8,across:4,rim:hi?[.0070,...own]:null});});
 chin(t,prow,1.10,[[.126,.004],[.116,.034],[.104,.044],[.092,.038],[.094,-.05]],own,.10);
 // ---- the wings: rows of open slats on their backs; the lid between them with two caps ----
 if(!far){joint(bonnet,[[.120,0],[.125,.330],[.300,.400],[1.00,.470],[1.44,.500]],.0046);
  twin(()=>{for(let j=0;j<(close?9:5);j++){const d=.560+j*(close?.056:.100);lay(bonnet,[[d,.680],[d,.880]],[[d+(close?.026:.050),.680],[d+(close?.026:.050),.880]],HOLE,satin,.004,{n:3,across:2});if(close)line(bonnet,[[d+.034,.676],[d+.034,.884]],.0110,...own,.010);}
   if(hi)t.oval(bonnet,1.240,.330,.040,.040,0,.004,[[1,.70,.004,...silver],[.70,.0005,.008,shut,gloss]]);});
  if(hi)t.oval(bonnet,.700,-.250,.050,.050,0,.004,[[1,.62,.004,...silver],[.62,.0005,.008,shut,gloss]]);}
 // ---- the doors in their hollow, a duct in the step before the hind wheel, a square sill with the pipes under it ----
 joint(side,[[1.640,.800],[1.632,.640],[1.640,.330]],.0050);joint(side,[[2.780,.806],[2.690,.640],[2.620,.440],[2.560,.330]],.0050);joint(side,[[1.640,.330],[2.560,.330]],.0050);
 if(!far)twin(()=>lay(side,[[2.735,.350],[2.800,.350]],[[2.745,.640],[2.815,.690]],HOLE,kit.grille,.004,{n:3,across:6,rim:hi?[.0070,shut,PAINT]:null}));
 if(hi)twin(()=>line(side,[[1.500,.296],[2.000,.296],[2.760,.296]],.0060,shut,PAINT,.004));if(hi)twin(()=>t.blob(side,[[2.480,.712,.728],[2.494,.704,.736],[2.600,.704,.736],[2.614,.712,.728]],...black,.010,{n:8,across:3,r0:.008,r1:.008}));
 // ---- glass: the round-topped side windows of the 911, two posts, a lip of black round the lot; the pane behind under the drawn-out roof ----
 t.paneEdge(.0150,black,.004);post(t,[2.100,2.040],.016,black);post(t,[2.760,2.700],.050,black);
 t.back(.040,.400,.760,[.030,.032,.038],LENS,.005,10);
 if(hi){const f=t.onBack();twin(()=>g.tube([f(0,.030,.005),f(.780,.034,.005),f(.780,.404,.005),f(0,.410,.005)],.0070,.0050,{sides:4,c:t.ink,m:satin}));if(close)for(let j=0;j<5;j++)twin(()=>line((x,y,l)=>f(x,y,l),[[.300,.560+j*.030],[.640,.560+j*.030]],.0090,...black,.003));}
 if(!far)joint(bonnet,[[4.140,0],[4.140,.600],[4.000,.740]],.0046);
 // ---- the tail: cut off square, lamps in long red bars, a dark hole between them with two pipes; the belly climbs to it ----
 twin(()=>{lay(stern,[[0,.450],[.400,.450]],[[0,.664],[.400,.664]],...pit,.006,{n:7,across:4});lay(stern,[[.430,.500],[.905,.504]],[[.430,.664],[.900,.660]],...pit,.006,{n:8,across:4,rim:hi?[.0070,...own]:null});
  lay(stern,[[.450,.520],[.700,.520]],[[.450,.646],[.700,.646]],ruby,LIGHT,.012,{n:5,across:3});lay(stern,[[.712,.522],[.886,.524]],[[.712,.646],[.884,.644]],[.90,.40,.05],LENS,.012,{n:4,across:3});if(hi)line(stern,[[.452,.583],[.884,.585]],.0060,...black,.016);
  if(hi)drum([.200,.540,L-.010],'z',[[.0005,-.10],[.056,-.10],[.056,.030],[.049,.034],[.047,-.04],[.0005,-.04]],...chrome,close?18:9);});
 joint(stern,[[0,.690],[.900,.688]],.0044);
 // ---- the wing: a broad blade let in between dark cheeks, on two uprights that stand on the tail ----
 {const sec=[[-.5,0],[-.44,.7],[-.12,1],[.28,.8],[.5,.35],[.49,.05],[.2,-.4],[-.2,-.7],[-.44,-.5],[-.5,0]],X=.880;t.grid(g,t.range(far?1:close?12:5,u=>{const x=mix(-X,X,u);return sec.map(([a,h])=>[x,1.196+.090*(a+.5)+.024*h,dz(4.560+.420*a)]);}),...own,true);
  if(hi)line((x,d,l)=>[x,1.196+.090*((d-4.560)/.420+.5)+.020+l,dz(d)],[[-X+.02,4.700],[X-.02,4.700]],.0070,shut,PAINT,.004);
  twin(()=>{g.plateX(X+.012,[[4.330,1.150],[4.340,1.120],[4.700,1.150],[4.790,1.200],[4.800,1.330],[4.760,1.340],[4.360,1.250],[4.330,1.220]].map(([d,y])=>[dz(d),y]),.026,...pit);
   for(const x of [.455,.505])t.grid(g,[[[4.310,.740],[4.420,.960],[4.450,1.212]],[[4.480,.726],[4.530,.950],[4.560,1.222]],[[4.690,.700],[4.660,.950],[4.690,1.236]]].map(r=>r.map(([d,y])=>[x,y,dz(d)])),...own,x<.48);
   if(!far)for(const k of [0,2])t.grid(g,[.455,.505].map(x=>(k?[[4.690,.700],[4.660,.950],[4.690,1.236]]:[[4.310,.740],[4.420,.960],[4.450,1.212]]).map(([d,y])=>[x,y,dz(d)])),...own,!k);});}
 const white=t.C(.38,.03,.52);racingRim(true,WHITE,white);racingRim(false,WHITE,white);
 mirror(t,1.900,.905,.925,{h:.052,w:.140,c:own});if(far)return;cowl(t);if(hi){const p=t.screen(1,.35,0);drum([0,p[1],p[2]-dz(0)],'y',[[.016,-.01],[.016,.018],[.0005,.026]],...black,8);}under([],3.6);t.wipe();void bump;void curve;
});
