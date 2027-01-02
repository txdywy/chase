// The Aston Martin Valhalla as it was first shown in 2019, on a body of its own: a thin nose that floats over a black opening from wheel to wheel, high round
// wings, a black canopy with a small window far forward, a snorkel on the roof, a hollow flank under a rising line, hips that run out level to a tail cut
// off square and left open. Drawn from photographs of the casting; no scans, no third-party meshes, no badges.
import {dress,shell,fit,flank,curve,mix,unit,smooth,bump,HOLE} from './roadmid.js?v=1';
import {settle,straight,rowsTo} from './roadmodern.js?v=1';
import {chin} from './roadnissan.js?v=1';

const WHITE=[.92,.94,.97];
export const VAL={L:4.650,front:.930,wb:2.830};
// the line above the hollow: it climbs from the foot of the door and falls to the hind wheel
const over=curve([[1.20,.470],[1.40,.600],[1.75,.650],[2.40,.650],[2.70,.600],[3.05,.470],[3.40,.300]]);
const roll=flank({c:curve([[.3,.560],[.93,.640],[1.6,.700],[2.6,.760],[3.8,.780],[4.6,.700]]),soft:()=>.95,roll:.050,tuck:.030,add:(d,y)=>{const k=smooth((d-1.26)/.22)*(1-smooth((d-2.75)/.55));return -k*(.100+.040*smooth((2.1-d)/.7))*(1-smooth((y-over(d)+.050)/.060))*smooth((y-.060)/.12);},lip:.012});
export const valhallaShape=fit(settle(straight({...shell,front:VAL.front,length:VAL.L,sill:.110,fairing:.070,crisp:.006,columns:18,fan:32,well:.56,eye:.12,
 stations:hero=>hero?[1.24,1.32,1.40,2.62,2.74,2.86,2.98]:[1.3,2.7,2.9],
 shoulderAt(d){const e=1-smooth(d/.5),m=smooth((d-1.25)/.3)*(1-smooth((d-2.7)/.5)),z=smooth((d-4.1)/.45);return [.170-.070*e-.070*m-.060*z,.120-.050*e-.050*m-.050*z];},arches:[[.362,.006,0,1],[.386,.006,0,1]],
 body:[[0,.408,.400,.640],[.04,.432,.440,.740],[.10,.458,.492,.812],[.20,.498,.572,.878],[.34,.552,.668,.928],[.50,.608,.752,.962],[.70,.668,.822,.982],[.930,.738,.852,.986],[1.12,.788,.840,.972],[1.30,.822,.806,.944],[1.50,.842,.790,.918],[1.80,.854,.794,.904],[2.20,.862,.814,.904],[2.60,.872,.850,.920],[3.00,.890,.896,.946],[3.40,.916,.936,.968],[3.760,.936,.958,.976],[4.05,.946,.962,.970],[4.35,.950,.954,.952],[4.55,.946,.942,.926],[4.650,.938,.932,.900]],
 nose:[[.100,.200],[.170,.160],[.240,.130],[.290,.060],[.320,.014],[.360,0],[.408,.006]],tail:[[.200,.220],[.320,.180],[.460,.150],[.620,.110],[.740,.040],[.800,0],[.938,.010]],sweep:[.300,.060],bow:[.120,.030],
 roof:[[1.100,.868],[1.200,.922],[1.320,.990],[1.440,1.056],[1.560,1.112],[1.680,1.156],[1.800,1.186],[1.940,1.204],[2.100,1.210],[2.300,1.206],[2.500,1.194],[2.700,1.174],[2.900,1.146],[3.150,1.104],[3.400,1.058],[3.650,1.012],[3.820,.984]],
 cabin:{a:1.000,b:1.760,c:2.520,d:3.900,base:.700,roof:.480,door:2.610,quarter:2.750,closed:true,heel:.900,crown:.034,round:.100,pull:[.340,.090,0,0],blend:.18,margin:[.950,.560],trim:.012,header:.050,frit:.90,paint:'#0e1113',cap:'#0c0e10',
  plan:d=>.030*smooth((1.35-d)/.3)+.040*smooth((d-2.3)/.5)+.150*smooth((d-2.8)/1.0),
  outline:[[1.480,.826,.836],[1.600,.828,.920],[1.720,.830,.986],[1.860,.834,1.036],[2.040,.840,1.058],[2.240,.848,1.058],[2.420,.856,1.046],[2.560,.866,1.022],[2.660,.880,.986],[2.720,.904,.944]]},
 seat:2.060,dash:[.88,.16,.08],trimming:['#15171a','#22272b',true],cuts:rowsTo(d=>d>1.2&&d<3?.700:.760,[7,9]),
 bonnet(d,x,{yc,yh}){const f=1-smooth((d-1.30)/.30),e=mix(.260,.420,unit(d/1.0)),r=smooth((d-3.0)/.5);return mix(yc,yh,mix(smooth((x-.50)/.30),smooth((x-e)/.30),f))-f*smooth(d/.12)*.016*bump(x-e+.02,.060)-r*.014*(1-smooth((x-.40)/.16));},
 sideWidth:(d,y,q)=>roll(d,y,q),hem:(d,o)=>Math.max(o,d<.5?mix(.110,.100,smooth(d/.45)):mix(.100,.180,smooth((d-4.0)/.5))),floor:d=>d>4.0?mix(.105,.180,smooth((d-4.0)/.5)):.105,
})),[.337,.366])(VAL.wb);
export const valhalla=dress(t=>{
 const {ctx,kit,hi,close,far,hero,prow,stern,nose,side,line,twin,joint,under,bonnet,chrome,silver,paint,PAINT,shut,drum,lay,black,CF,ruby,LENS,LIGHT,satin,gloss,g,dz,range,pick,screen}=t,L=VAL.L,own=[paint,PAINT],pit=[[.010,.011,.013],satin],shine=[[.014,.015,.017],gloss];
 // smoked glass
 for(let j=0;j<g.v.length;j+=17)if(g.v[j+9]===5){t.lin('#3e3b35').forEach((v,i)=>{g.v[j+6+i]=v;});g.v[j+11]=.86;}
 // ---- the nose: everything under its edge is black and set back, with a painted blade each side of the middle; a splitter in three steps ----
 twin(()=>{lay(prow,[[0,.112],[.500,.112],[.930,.124]],[[0,.300],[.500,.300],[.900,.318]],...pit,.006,{n:16,across:6});
  if(hi)for(const [x,k] of [[.300,.030],[.560,.050]])t.grid(g,[0,1].map(s=>[[x+k,.300],[x+k*.5,.200],[x,.116]].map(([u,y])=>prow(u+s*.034,y,.011))),...shine,true);
  if(close)for(const y of [.170,.230])line(prow,[[0,y],[.290,y]],.0060,[.10,.102,.108],satin,.012);
  lay(side,[[.180,.110],[.560,.110]],[[.140,.330],[.520,.420]],...pit,.005,{n:7,across:5});});
 chin(t,prow,1.14,[[.134,-.02],[.126,.090],[.116,.128],[.100,.126],[.104,-.05]],shine,.10);
 // ---- the lamps lie in the wings, one behind the other, under a short brow; the line of the lid ----
 {const W=(u,v,l)=>t.wing(u,v,l);twin(()=>{lay(W,[[.300,.560],[.420,.590],[.560,.650]],[[.350,.700],[.450,.752],[.585,.800]],...shine,.007,{n:9,across:6,rim:hi?[.0060,...black]:null});
   if(hi){for(const [d,x] of [[.400,.655],[.500,.705]])t.oval(W,d,x,.034,.026,.3,.013,[[1,.74,.004,...chrome],[.74,.0005,.006,WHITE,LENS]]);line(W,[[.330,.600],[.440,.640],[.550,.690]],.0080,WHITE,LENS,.014,true);}else line(W,[[.340,.620],[.540,.720]],.030,WHITE,LENS,.012);});}
 if(!far){twin(()=>lay(bonnet,[[.820,.060],[.900,.080]],[[.830,.200],[.905,.210]],HOLE,satin,.004,{n:3,across:3,rim:hi?[.0060,...black]:null}));}
 // ---- the side: a door cut that follows the canopy, a black board that swells behind the front wheel, a dark throat in the hollow ----
 joint(side,[[1.360,.790],[1.300,.660],[1.330,.560]],.0050);joint(side,[[2.560,.846],[2.640,.720],[2.560,.640]],.0050);if(hi)twin(()=>line(side,[[2.640,.740],[3.000,.760],[3.360,.800]],.0050,shut,PAINT,.004));
 twin(()=>{t.grid(g,range(pick(24,14,7,3),u=>{const d=mix(1.300,3.360,u),k=smooth(u/.05)*smooth((1-u)/.05),o=.150-.050*smooth((d-1.9)/.5)+.030*smooth((d-2.9)/.3);return [[.170,.002],[.158,o*.75],[.140,o],[.112,o],[.108,-.05]].map(([y,l],i)=>side(d,y,i&&i<4?l*k+.002:l));}),...shine,true);
  });
 // ---- the canopy: a black edge round the small window, the snorkel that runs back along the spine, slats over the engine ----
 t.hips(3.050);t.paneEdge(.0100,black,.004);
 if(hi)twin(()=>line((d,y,l)=>{const p=t.pane(d,y);return [p[0]+l,p[1],p[2]];},[[2.550,.880],[2.700,.960],[2.900,1.010],[3.200,.985]],.0100,own[0],own[1],.004));
 {const at=(d,x,h)=>{const c=ctx.S.cabin,k=d<c.c?1:2,p=screen(k,k===1?(d-c.b)/(c.c-c.b):(d-c.c)/(c.d-c.c),Math.abs(x));return [Math.sign(x||1)*p[0],p[1]+h,p[2]];};
  if(!far){t.grid(g,[[2.180,.300,.030],[2.220,.330,.058],[2.500,.340,.056],[2.800,.300,.050],[3.200,.220,.040],[3.600,.140,.028],[3.860,.100,.004]].map(([d,w,h])=>range(close?12:6,u=>{const x=2*u-1;return at(d,w*x,.003+h*(1-smooth((Math.abs(x)-.72)/.28)));})),...shine);
   t.grid(g,range(close?12:6,u=>{const x=2*u-1;return [at(2.178,.290*x,.030*(1-smooth((Math.abs(x)-.72)/.28))),at(2.190,.290*x,.001)];}),HOLE,satin);
   if(hi)twin(()=>{for(let j=0;j<4;j++)t.grid(g,range(4,u=>[at(2.960+j*.160,mix(.420,.800,u),.004),at(3.010+j*.160,mix(.420,.800,u),.012),at(3.060+j*.160,mix(.420,.800,u),.004)]),...shine);});}}
 // ---- the hips, level to the end; a lip; behind them nothing but black: a net, one thin line of light, two pipes high up, a tall diffuser ----
 if(!far)lay(bonnet,[[3.960,-.240],[4.500,-.170]],[[3.960,.240],[4.500,.170]],...pit,.004,{n:6,across:4});
 twin(()=>{lay(stern,[[0,.200],[.500,.200],[.860,.230]],[[0,.780],[.500,.780],[.860,.790]],...pit,.004,{n:14,across:8});
  lay(stern,[[0,.560],[.700,.560]],[[0,.700],[.760,.710]],HOLE,kit.grille,.010,{n:10,across:4});
  lay(stern,[[.360,.742],[.880,.748]],[[.360,.772],[.880,.776]],[.050,.008,.010],gloss,.012,{n:8,across:2});line(stern,[[.370,.757],[.620,.757],[.870,.762]],hi?.0130:.020,ruby,LIGHT,.018,true);
  lay(side,[[4.400,.200],[4.630,.230]],[[4.440,.560],[4.640,.600]],...pit,.004,{n:4,across:4});
  if(hi)drum([.110,.640,L-.080],'z',[[.0005,-.10],[.066,-.10],[.066,.030],[.058,.034],[.055,-.04],[.0005,-.04]],...chrome,close?20:9);
  if(hi)for(const x of [.200,.440,.680])g.plateX(x,[[4.200,.110],[4.600,.130],[4.660,.170],[4.560,.460],[4.300,.420]].map(([d,y])=>[dz(d),y]),.016,...shine);});
 t.grid(g,range(far?2:close?14:6,u=>{const x=mix(-.900,.900,u),e=.050*(x/.9)**2;return [[4.420,.948],[4.560,.952],[4.690-e,.962],[4.700-e,.952],[4.690-e,.926],[4.600,.900]].map(([d,y])=>[x,y,dz(d)]);}),...own,true);
 t.tray(.760,4.02,L-.010,.120,.022);
 t.mirrorAt([1.560,.980,.910],[1.420,.860,.780],{w:.170,h:.044,r:.013,c:shine,foot:shine,long:.110});
 if(far)return;t.cowl(.016);under([],3.9);t.wipe();void hero;void nose;void silver;void CF;void bump;void joint;
},true);
