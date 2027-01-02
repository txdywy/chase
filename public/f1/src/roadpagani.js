// The Huayra of 2012: a teardrop of a cabin set over a shell that swells round each wheel, a low pointed nose with a parted mouth, two leaning ovals
// for eyes, a spine that runs from the roof to four pipes in a ring, three round lamps a side. As the coupe and with the lift-out roof of the
// roadster. Drawn from the published dimensions and from views square on; no scans, no third-party meshes, no badges.
import {dress,rowsTo,shell,fit,flank,hemOf,curve,mix,unit,smooth,bump,DARK,HOLE} from './roadmid.js?v=1';

export const HU={L:4.605,W:2.036,H:1.169,front:1.030,wb:2.795};
const L=HU.L;
// half the width of the spine behind the cabin, and of the cabin's foot
const spine=curve([[2.55,.640],[3.05,.500],[3.60,.310],[4.00,.215],[4.60,.150]]);
const wave=curve([[.6,.560],[1.4,.500],[2.4,.470],[3.2,.560],[4.6,.560]]);
const roll=flank({c:wave,soft:()=>1.10,roll:.060,tuck:.070,add:(d,y)=>-.046*bump(d-2.10,.78)*bump(y-.400,.150)+.012*bump(y-.235-.13*unit((d-1.6)/1.7),.030)*smooth((d-1.5)/.2)*(1-smooth((d-3.2)/.2)),lip:.016});
const hull=(front,wb)=>fit({...shell,front,length:L,sill:.150,fairing:.10,crisp:.008,columns:18,fan:30,well:.56,clearance:.030,
 shoulderAt(d){const e=1-smooth(d/.45),b=smooth((d-4.10)/.45),m=smooth((d-1.35)/.4)*(1-smooth((d-2.70)/.5));return [.190-.110*e-.050*m-.080*b,.130-.085*e-.050*m-.060*b];},arches:[[.375,.012,0,1],[.392,.012,0,1]],
 body:[[0,.500,.500,.660],[.05,.520,.522,.740],[.12,.548,.552,.810],[.22,.582,.600,.872],[.36,.628,.668,.922],[.52,.678,.736,.956],[.70,.730,.786,.974],[.90,.778,.812,.980],[1.03,.804,.816,.980],[1.20,.820,.808,.974],[1.45,.834,.784,.956],[1.80,.858,.760,.934],[2.20,.880,.756,.926],[2.55,.896,.776,.942],[2.90,.906,.820,.972],[3.20,.910,.868,1.000],[3.50,.906,.902,1.014],[3.825,.900,.916,1.018],[4.05,.892,.910,1.012],[4.25,.880,.896,.990],[4.42,.856,.872,.950],[4.54,.812,.832,.905],[4.605,.760,.780,.870]],
 nose:[[.130,.150],[.170,.110],[.240,.084],[.340,.052],[.430,.014],[.468,0],[.490,.006]],tail:[[.225,.110],[.290,.040],[.380,.010],[.460,0],[.560,.022],[.660,.054],[.740,.084]],sweep:[.330,.170],
 roof:[[1.20,.880],[1.38,.966],[1.56,1.044],[1.74,1.102],[1.94,1.132],[2.20,1.143],[2.48,1.130],[2.80,1.082],[3.10,1.022],[3.35,.970],[3.55,.936]],pull:.10,
 cabin:{a:1.040,b:1.700,c:2.560,d:3.640,base:.700,roof:.505,door:2.500,quarter:3.050,pillarless:true,closed:true,heel:.915,crown:.032,round:.10,pull:[.400,.110,0,0],blend:.20,margin:[.945,.60],trim:.012,header:.050,frit:.90,
  plan:d=>.030*smooth((1.30-d)/.3)+.050*smooth((d-2.2)/.5)+.150*smooth((d-2.60)/.55)+.200*smooth((d-3.05)/.60),
  outline:[[1.600,.826,.836],[1.760,.842,.950],[1.900,.856,1.030],[2.040,.868,1.074],[2.250,.882,1.090],[2.480,.894,1.076],[2.700,.904,1.030],[2.900,.910,.976],[3.030,.914,.930]]},
 seat:2.180,dash:[.90,.16,.08],eye:.20,
 cuts:rowsTo(.756),
 bonnet(d,x,{yc,yh,w}){
  if(d<1.5){const k=smooth((1.5-d)/.5),v=smooth((d-.10)/.35),e=mix(.10,.34,smooth((d-.1)/.7));return mix(yc,yh,smooth((x-.300)/.330))-k*v*.018*bump(x-e-.10,.10)+k*v*.010*(1-smooth((x-e)/.05));}
  const r=smooth((d-2.60)/.60),s=d>2.5?spine(d):.66,mid=mix(yc,yh,smooth((x-.690)/.230)),z=1-smooth((d-4.30)/.25);
  return mix(mid,mix(yc,yh,smooth((x-s)/Math.max(.12,.700-s)))-z*.052*bump(x-mix(s,.700,.42),.130),r);},
 sideWidth:(d,y,o)=>roll(d,y,o),hem:hemOf(L,.150,.140,.225),floor:d=>d<.45?.140:d>4.0?mix(.150,.230,smooth((d-4.0)/.45)):.150,
},[.345,.365])(wb),shape=hull(HU.front,HU.wb);
// long: the boxed coupe, whose casting has its axles further apart than the car
export const huayraShape=(trimming,{long,...o}={})=>{const s=long?hull(.965,2.935):shape;return {...s,trimming,...o,cabin:{...s.cabin,...o.cabin}};};

// roadster: the seams of a roof that lifts out; carbon: the lower flank in woven black
export const huayra=({roadster,carbon,top}={})=>dress(t=>{
 const {ctx,hi,close,far,prow,stern,front,side,line,blob,twin,joint,silver,ink,satin,gloss,bonnet,ruby,LIGHT,chrome,disc,clear,LENS,paint,PAINT,dense,g,grid,range,pick,dz,rod,drum,screen,black,CF,lay,wing,oval,board,bars,back,onBack,kit,tint,G,grille}=t,mesh=[[.030,.032,.036],kit.METAL],R=G.rF;
 // ---- the mouth: two wide nets either side of a painted keel, a duct at each corner, a chin held on struts ----
 twin(()=>{lay(prow,[[.075,.262],[.300,.262],[.560,.286],[.700,.322]],[[.045,.428],[.300,.424],[.560,.404],[.720,.372]],HOLE,grille,.004,{n:16,across:6,rim:[.0075,tint(paint,.45),PAINT]});
  bars(prow,[[[.070,.300],[.400,.302],[.640,.330]],[[.064,.340],[.400,.342],[.690,.352]],[[.056,.380],[.400,.380],[.690,.374]]],.0042,mesh,.010);if(close)for(let j=0;j<9;j++){const x=.110+j*.066;line(prow,[[x,.268+.010*j*.4],[x+.004,.422-.004*j]],.0036,...mesh,.010);}
  line(prow,[[.430,.270],[.455,.418]],.0130,paint,PAINT,.012);
  lay(prow,[[.620,.176],[.760,.186],[.900,.214]],[[.600,.268],[.760,.296],[.930,.312]],HOLE,grille,.004,{n:10,across:5,rim:[.0070,...black]});
  board(prow,0,1.02,[[.176,.002],[.168,.030],[.150,.040],[.134,.034],[.138,-.05]],CF,.10);});
 if(hi)twin(()=>line(prow,[[.190,.160],[.205,.262]],.0110,...CF,.020));
 // ---- the eyes: a pair of ovals each side, lying back up the wing in dark cups ----
 twin(()=>{for(const [d,x] of [[.545,.625],[.590,.765]])oval((u,v,l)=>wing(u,v,l),d,x,.165,.047,.10,.004,!hi?[[1,.0005,.010,clear,LENS]]:[[1.12,1,.003,...black],[1,.86,.010,...chrome],[.86,.0005,.006,[.17,.18,.20],LENS]]);
  if(close)for(const [d,x] of [[.545,.625],[.590,.765]])for(const e of [-.068,.060])oval((u,v,l)=>wing(u,v,l),d+e,x+e*.10,.044,.030,.1,.014,[[1,.62,.004,...chrome],[.62,.0005,.009,[.92,.94,.96],LENS]]);
  if(hi)line((u,v,l)=>wing(u,v,l),dense([[.300,.560],[.420,.545],[.560,.530],[.700,.545]],.05),.0045,[.92,.94,.96],LENS,.010,true);});
 // ---- the lid: a ridge from the beak to each side of the screen, the flaps, the seam to the wings ----
 if(!far){joint(bonnet,[[.150,.090],[.300,.150],[.520,.260],[.760,.350],[.960,.400]],.0050);joint(bonnet,[[.120,.560],[.300,.520],[.700,.510],[1.050,.560],[1.330,.660]],.0046);
  if(hi)twin(()=>lay(bonnet,[[.330,.190],[.500,.440],[.530,.505]],[[.300,.200],[.455,.470],[.480,.530]],...black,.005,{n:6,across:2}));}
 // ---- the slats behind the front wheel ----
 twin(()=>{if(hi)for(const [y,a,b] of [[.648,1.415,1.600],[.545,1.440,1.640]]){lay(side,[[a,y-.018],[b-.05,y-.012],[b,y]],[[a-.012,y+.016],[b-.05,y+.010],[b,y+.002]],HOLE,grille,.004,{n:6,across:3});line(side,[[a-.010,y+.022],[b-.04,y+.014],[b,y]],.0070,paint,PAINT,.012);}});
 // ---- the door, its cut into the roof ----
 joint(side,[[1.560,.790],[1.480,.700],[1.470,.560],[1.500,.300],[1.560,.232],[2.420,.318],[2.500,.400],[2.610,.700],[2.620,.800]],.0050);
 if(hi){const E=ctx.S.cabin,q=(k,v,u,l=.004)=>{const p=screen(k,v,u);return [p[0],p[1]+l,p[2]];},w=.0050;
  twin(()=>{t.g.tube([...range(6,u=>q(1,mix(.10,.92,u),.10)),...range(6,u=>q(1,.92,mix(.10,.985,u)))],w,w*.7,{sides:4,c:t.shut,m:t.seal});
   if(roadster)t.g.tube(range(8,u=>q(1,.07,u*.985)),w,w*.7,{sides:4,c:t.shut,m:t.seal});});
  // (two panes let into the roof)
  if(!roadster)twin(()=>grid(g,range(5,v=>range(4,u=>q(1,mix(.20,.80,v),mix(.22,.74,u),.005))),top||[.030,.032,.037],LENS,false));void E;}
 // ---- the sill: a black blade that climbs to the rear wheel ----
 twin(()=>{if(carbon)lay(side,[[1.440,.165],[2.300,.165],[3.380,.165]],[[1.440,.215],[2.300,.330],[3.380,.420]],[.022,.023,.026],kit.CARBON,.004,{n:18,across:5});
  board(side,1.415,3.420,[[.192,.002],[.182,.026],[.162,.032],[.146,.026],[.150,-.04]],CF,.05);
  if(hi)line(side,dense([[1.600,.215],[2.100,.300],[2.700,.360],[3.380,.420]],.08),.0050,t.shut,PAINT,.004);
  // the scoop behind the side glass
  lay(side,[[3.040,.735],[3.120,.700],[3.240,.720]],[[3.030,.772],[3.110,.800],[3.250,.790]],HOLE,grille,.004,{n:7,across:4,rim:[.0065,...black]});
  if(hi)blob(side,[[.660,.462,.480],[.672,.456,.486],[.760,.458,.488],[.772,.464,.482]],[.86,.36,.04],LENS,.005,{n:7,across:3,r0:.008,r1:.008});});
 // ---- glass: black round the doors, the long pane behind the roof that ends in a point ----
 t.hips(3.040);t.paneEdge(.0100,black);t.post(2.560,.900,2.500,.022,[paint,PAINT]);
 back(.050,.800,v=>.62*Math.sqrt(Math.max(0,1-((v-.05)/.752)**2.4)),[.028,.030,.035],LENS,.006,14);
 if(hi){const f=onBack();twin(()=>g.tube(range(close?22:10,q=>{const v=.05+.75*q,u=.62*Math.sqrt(Math.max(0,1-q**2.4));return f(u,v,.007);}),.0065,.0050,{sides:4,c:DARK,m:satin}));
  // (the seam of the cover, on either side of the spine)
  joint(bonnet,[[3.120,.500],[3.500,.352],[3.900,.250],[4.300,.180],[4.560,.150]],.0052);joint(bonnet,[[4.120,.250],[4.120,.560],[4.150,.590],[4.500,.590]],.0044);}
 // ---- the tail: a long net under the lip from lamp to lamp, four pipes in a ring in its middle, three round lamps a side ----
 twin(()=>{lay(stern,[[.105,.612],[.400,.612],[.660,.642]],[[.105,.742],[.400,.750],[.680,.700]],HOLE,grille,.005,{n:14,across:5,rim:[.0075,...black]});
  bars(stern,[[[.110,.645],[.400,.645],[.660,.662]],[[.110,.680],[.400,.682],[.680,.684]],[[.110,.715],[.400,.718],[.640,.708]]],.0042,mesh,.010);if(close)for(let j=0;j<9;j++){const x=.140+j*.058;line(stern,[[x,.618+.002*j],[x,.742-.003*j]],.0036,...mesh,.010);}
  for(const [x,y] of [[.720,.812],[.832,.826],[.826,.706]])disc(stern,x,y,.002,!hi?[[.050,.0005,.012,ruby,LIGHT]]:[[.060,.050,.004,...black],[.050,.044,.018,...chrome],[.044,.022,.012,ruby,LIGHT],[.022,.0005,.018,[.95,.20,.12],LIGHT]]);});
 disc(stern,0,.676,.004,[[.112,.104,.004,[.20,.205,.215],satin],[.104,.0005,.006,...black]]);
 if(!far)for(const [x,y] of [[-.043,.720],[.043,.720],[-.043,.634],[.043,.634]])drum([x,y,L-.020],'z',[[.0005,-.10],[.039,-.10],[.039,.012],[.032,.016],[.0005,-.05]],...silver,close?18:9);
 if(!far){lay(stern,[[-.270,.430],[.270,.430]],[[-.270,.570],[.270,.570]],tint(paint,.55),PAINT,.004,{n:5,across:3,rim:[.0050,t.shut,PAINT]});joint(stern,[[0,.592],[.560,.592],[.740,.560],[.760,.420],[.780,.300]],.0050);joint(stern,[[0,.425],[.60,.430],[.760,.440]],.0042);}
 twin(()=>lay(stern,[[0,.262],[.520,.264],[.700,.292]],[[0,.330],[.500,.334],[.690,.372]],...CF,.006,{n:10,across:4,rim:[.0055,...black]}));
 t.fins([.10,.30,.52],{d0:4.24,d1:L+.010,y0:.196,y1:.330});t.tray(.60,4.10,L-.030,.206);
 // ---- mirrors: leaves on long bent stalks that spring from the wings ----
 t.mirrorAt([1.150,.965,.945],[1.060,.760,.800],{w:.185,h:.044,r:.0135,long:.120});
 if(far)return;t.cowl();t.under([],4.0);t.wipe();void front;void gloss;void R;
});
