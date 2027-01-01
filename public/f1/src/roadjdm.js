// Four Japanese coupes for the id series, each a body of its own measured from the casting seen square from the side: the S14 with its bumper off,
// the FD, the flat-four coupe on bolted flares and the long-nosed Z. Plain words and shapes only where the castings wear sponsors.
import {sheets,overWing} from './roadconv-kit.js?v=2';
import {SHAPES26B,features26b} from './road26b.js?v=3';
import {sift,recoat,alike} from './road100-fine.js?v=1';
import {bench,panels,feet,CLEAR,CAB,unit,smooth,mix,bump} from './roadbench.js?v=1';
import {lin} from './mesh.js?v=5';
const CUTS=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.09,.20,.33,.48,.64,.82,1]];
const lean={...CLEAR,cuts:CUTS,thin:true,columns:14,fan:28};
// A race wing: one blade, a plate at each end, two legs. plates: its outline [station, height]
const plank=(b,ctx,{y,half,f,r,h=.040,rise=.022,c=ctx.paint,m=ctx.PAINT,plate,legs,leg=[c,m],thick=.024})=>{
 b.wing([[half,f+.012,r,y,h],[half*.55,f,r+.004,y+.004,h],[0,f,r+.004,y+.004,h]],{c,m,rise});
 ctx.twin(()=>{ctx.g.plateX(half,plate.map(([d,v])=>[ctx.dz(d),v]),thick,c,m);if(legs)ctx.g.plateX(legs.x,legs.at.map(([d,v])=>[ctx.dz(d),v]),legs.w||.034,...leg);});
};

// ---- S14: narrow lamps over bare cooler and beam, a scooped lid, a high waist, three soft boxes ----
export const S14D={...lean,length:4.350,front:.740,sill:.170,shoulder:[.090,.070],sidewall:[.022,.014],clearance:.030,
 shoulderAt(d){const e=1-smooth(d/.30),b=1-smooth((4.35-d)/.30);return [.090-.034*e-.020*b,.070-.030*e-.016*b];},
 body:[[0,.640,.622,.700],[.05,.690,.664,.768],[.15,.756,.720,.818],[.30,.826,.778,.848],[.48,.892,.828,.868],[.60,.928,.848,.872],[.74,.950,.864,.876],[1.00,.968,.884,.874],[1.25,.984,.900,.866],[1.70,.985,.922,.858],[2.40,1.000,.944,.862],[2.90,1.030,.964,.874],[3.34,1.062,.982,.886],[3.65,1.072,.982,.880],[3.90,1.070,.970,.862],[4.10,1.052,.948,.836],[4.22,1.030,.924,.806],[4.350,1.000,.888,.750]],
 nose:[[.470,.012],[.500,.006],[.560,0],[.610,.012],[.645,.040]],
 tail:[[.420,.050],[.450,.012],[.520,.002],[.680,0],[.760,.010],[.800,.036],[.900,.080],[1.000,.130]],
 sweep:[.150,.130],pull:.080,
 roof:[[1.46,1.008],[1.62,1.088],[1.78,1.178],[1.94,1.266],[2.08,1.316],[2.26,1.344],[2.50,1.356],[2.76,1.350],[2.98,1.322],[3.20,1.254],[3.44,1.158],[3.62,1.092]],
 cabin:{...CAB,a:1.340,b:2.020,c:2.980,d:3.700,base:.705,roof:.535,door:2.540,quarter:3.240,crown:.028,round:.080,blend:.24,margin:[.925,.885],trim:.022,lean:-.03,
  outline:[[1.540,.928,.928],[1.590,.929,.968],[1.800,.932,1.098],[1.980,.935,1.186],[2.140,.938,1.226],[2.460,.944,1.236],[2.660,.948,1.226],[2.840,.952,1.176],[3.020,.957,1.090],[3.140,.960,1.022],[3.220,.963,.972],[3.240,.965,.966]]},
 seat:2.30,rhd:true,trimming:['#1b1d20','#3a4a24',true],
 bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*smooth((x-.30)/.42)+.004*bump(x,.2);},
 sideWidth:panels({arch:[.040,.044],spread:.17,fold:d=>mix(.690,.790,unit((d-.9)/3.0)),proud:.006,skirt:.022,low:.29,waist:.014}),
 hem:(d,open)=>Math.max(open,d<.34?.470:d>3.7?mix(.290,.420,smooth((d-3.72)/.55)):.175),floor:d=>d<.36?.462:d>3.6?mix(.180,.410,smooth((d-3.6)/.6)):.180,
};
export const s14=(ctx,kit)=>{
 const b=bench(ctx,kit),lay=sheets(ctx,kit),{g,paint,PAINT,rear,side,bonnet,prow,stern,twin,blob,hi,close,hero,far,line}=ctx,{LENS,LIGHT,METAL,grille,range,seal}=kit,K=b.ink,Q=b.satin;
 // What the bumper hid: the beam, the cooler with its two pipes, the dark panel behind.
 b.box(0,.390,.300,1.260,.260,.050,K,Q);b.box(0,.500,.075,1.240,.072,.055,[.030,.031,.034],Q);
 b.box(0,.398,.170,.960,.126,.075,b.silver,b.cast);
 if(!far)twin(()=>{b.box(.520,.398,.176,.075,.140,.085,b.bright,b.cast);b.rod([[.550,.395,.190],[.640,.392,.215],[.660,.420,.330]],.036,b.silver,METAL);b.box(.440,.455,.130,.030,.080,.10,K,Q);});
 if(close)for(let j=0;j<4;j++)b.box(0,.356+j*.028,.130,.930,.006,.006,[.10,.105,.11],Q);
 twin(()=>{
  // Lamps: long slits drawn back into the wing; between them two narrow openings.
  blob(prow,[[.340,.548,.592],[.480,.542,.622],[.700,.544,.654],[.900,.558,.670],[1.030,.586,.662]],[.055,.058,.065],LENS,.007,{n:24,across:5,r0:.012,r1:.050,rim:[.006,K,seal,.008]});
  if(hi){blob(prow,[[.370,.558,.590],[.500,.554,.614],[.580,.554,.622]],[.62,.64,.66],LENS,.012,{n:8,across:3,r0:.01,r1:.01});blob(prow,[[.600,.556,.626],[.780,.558,.644]],b.bright,LENS,.012,{n:10,across:3,r0:.01,r1:.01});b.ring(prow,.700,.596,.028,.015,[[.0005,1,0,[.90,.92,.94],LENS]]);blob(prow,[[.810,.564,.648],[.960,.578,.650]],[.66,.30,.08],LENS,.012,{n:8,across:3,r0:.01,r1:.03});}
  blob(prow,[[.020,.556,.596],[.240,.556,.596],[.300,.560,.592]],b.deep,grille,.005,{n:12,across:3,r0:.008,r1:.020,rim:[.005,b.soft,PAINT,.007]});
  // Bolted flares: a rolled edge round each wheel with its row of screws.
  if(hero)for(const [a,r] of ctx.axles)for(let j=0;j<=8;j++){const th=Math.PI*mix(.12,.88,j/8),R=r+.150;b.stud(g,side,a-Math.cos(th)*R,r+Math.sin(th)*R,.0066,b.silver,METAL);}
  for(const [a,r] of ctx.axles)if(close)line(side,range(18,t=>{const th=Math.PI*mix(.07,.93,t),R=r+.178;return [a-Math.cos(th)*R,r+Math.sin(th)*R];}),.0036,b.shut,seal,.003);
  b.seam(side,[[1.400,.930],[1.370,.780],[1.366,.420],[1.390,.255],[2.420,.255],[2.500,.300],[2.548,.440],[2.565,.640],[2.570,.945]]);
  b.handle(2.300,2.490,.830);b.mirror([.915,1.010,1.660],.170,.056,[.765,.945,1.700]);
  b.skirt(1.130,2.960,.165,.270,.030);
  if(far)return;
  // The lid stands up from the wings on a step, a vent across the back of it.
  b.seam(bonnet,[[.120,.02],[.126,.420],[.200,.560],[.50,.660],[1.00,.700],[1.260,.700],[1.300,.640],[1.304,0]]);
  lay(bonnet,[[.780,0],[.800,.300]],[[.860,0],[.872,.330]],b.deep,grille,.005,{n:4,across:3,rim:[.006,b.soft,PAINT]});
  b.seam(bonnet,[[3.770,0],[3.770,.600],[3.810,.655],[4.040,.640],[4.200,.610]]);
  // The tail: one dark band with its lamps, white innermost, two reds, amber round the corner.
  blob(stern,[[-.02,.800,.946],[.700,.800,.946],[.930,.806,.940],[1.010,.820,.928]],K,b.gloss,.004,{n:22,across:4,r0:0,r1:.030,rim:[.005,b.shut,PAINT,.006]});
  for(const [x0,x1,c,m] of [[.300,.390,[.72,.76,.80],LENS],[.402,.560,b.ruby,LIGHT],[.572,.740,b.ruby,LIGHT],[.752,.965,b.amber,LENS]])blob(stern,[[x0,.814,.932],[x1,.816,.930]],c,m,.011,{n:10,across:3,r0:.008,r1:x1>.9?.030:.008});
  b.seam(stern,[[0,.762],[1.02,.768]],.0044);blob(rear,[[-.02,.424,.500],[.560,.424,.500],[.700,.434,.490]],K,Q,.010,{n:14,across:3,r0:0,r1:.030});
 });
 if(far)twin(()=>blob(stern,[[.380,.814,.932],[.960,.820,.926]],b.ruby,LIGHT,.011,{n:6,across:1,r0:0,r1:0}));
 b.wipers(1.370,.60);if(!far)b.tip(-.500,.370,4.372,.056);b.tray(3.55,4.26,.180,.405,.60);
 if(hi)line(bonnet,[[4.020,0],[4.020,.30]],.006,K,seal,.004);
 plank(b,ctx,{y:1.345,half:.800,f:3.930,r:4.260,plate:[[3.900,1.200],[3.910,1.400],[3.950,1.424],[4.290,1.440],[4.312,1.420],[4.318,1.200],[4.250,1.168],[4.010,1.160]],legs:{x:.440,w:.040,at:[[3.880,1.060],[4.020,1.330],[4.140,1.345],[4.020,1.050]]}});
};

// ---- FD: a low drop of a nose with its lids of lamps, vents that step up out of the bonnet, a small round window, a glass hatch and one band of lamps ----
export const FD95={...lean,length:4.210,front:.630,sill:.150,shoulder:[.150,.110],sidewall:[.016,.010],clearance:.030,arches:[[.410,.006,0,1]],valley:true,
 shoulderAt(d){const m=smooth((d-1.25)/.45)*(1-smooth((d-2.75)/.45)),e=1-smooth(d/.26),z=1-smooth((4.21-d)/.36);return [mix(.170,.110,m)-.080*e-.070*z,mix(.130,.075,m)-.085*e-.060*z];},
 body:[[0,.520,.505,.690],[.05,.548,.552,.780],[.13,.588,.624,.850],[.24,.640,.700,.888],[.36,.692,.752,.902],[.50,.742,.788,.910],[.63,.782,.808,.912],[.90,.826,.816,.904],[1.15,.846,.806,.884],[1.45,.850,.806,.862],[1.90,.850,.832,.852],[2.40,.862,.860,.862],[2.80,.884,.892,.890],[3.13,.902,.918,.914],[3.40,.918,.930,.918],[3.68,.932,.926,.898],[3.92,.930,.904,.860],[4.10,.914,.872,.804],[4.210,.892,.836,.720]],
 nose:[[.410,.050],[.440,.026],[.480,.004],[.520,.006]],
 tail:[[.330,.130],[.400,.060],[.480,.010],[.580,0],[.660,.010],[.740,.050],[.820,.100],[.890,.150]],
 sweep:[.150,.180],pull:.110,
 roof:[[1.34,.896],[1.52,.998],[1.70,1.098],[1.86,1.182],[2.02,1.236],[2.22,1.260],[2.42,1.262],[2.64,1.244],[2.90,1.186],[3.16,1.108],[3.42,1.024],[3.62,.962]],
 cabin:{...CAB,a:1.200,b:1.860,c:2.640,d:3.760,base:.700,roof:.510,door:2.330,quarter:2.660,crown:.030,round:.110,blend:.30,margin:[.930,.820],trim:.018,lean:-.02,oval:.10,
  outline:[[1.450,.852,.852],[1.500,.853,.892],[1.660,.856,.986],[1.820,.859,1.070],[1.980,.863,1.120],[2.180,.868,1.144],[2.340,.872,1.142],[2.460,.876,1.114],[2.560,.880,1.046],[2.620,.884,.966],[2.655,.890,.894]]},
 seat:2.08,rhd:true,eye:.16,trimming:['#1c1e21','#7a3a86',true],
 bonnet(d,x,{yc,yh,t}){
  // the lid is a shallow dish between two round wings; behind the lamps its middle steps up over the vents
  const on=smooth((d-.44)/.03)*(1-smooth((d-1.02)/.32));return mix(yc,yh,smooth((t-.42)/.55))+.046*on*(1-smooth((x-.330)/.060));},
 sideWidth:panels({arch:[.034,.040],spread:.20,roll:.030,waist:.030,skirt:.026,low:.27}),
 hem:(d,open)=>Math.max(open,d<.27?.410:d>3.5?mix(.150,.330,smooth((d-3.55)/.55)):.150),floor:d=>d<.29?.402:d>3.4?mix(.150,.310,smooth((d-3.4)/.6)):.150,
};
export const fd95=(ctx,kit)=>{
 const b=bench(ctx,kit),lay=sheets(ctx,kit),wing=overWing(ctx),{g,paint,PAINT,front,rear,side,bonnet,prow,stern,twin,blob,dz,hi,close,hero,far,line}=ctx,{LENS,LIGHT,CHROME,METAL,steel,grille,range,grid,seal}=kit,K=b.ink,Q=b.satin;
 // The nose without its lower half: a cooler behind a bright beam.
 b.box(0,.345,.330,1.260,.130,.10,K,Q);b.box(0,.350,.235,.900,.095,.050,b.silver,b.cast);
 grid(g,range(far?4:hero?22:12,t=>{const u=mix(-.79,.79,t);return [[.452,.004],[.446,.028],[.420,.034],[.404,.026],[.402,-.01]].map(([v,l])=>prow(u,v,l));}),b.silver,b.cast);
 twin(()=>{
  if(!far)for(const [x,w] of [[.560,.20]]){b.box(x,.350,.250,w,.110,.090,[.10,.105,.11],Q);b.rod([[x-.02,.352,.240],[x+.120,.350,.290],[x+.150,.380,.420]],.032,b.silver,METAL);}
  // Lids of the pop-up lamps, lens strips below them at the corner.
  if(!far)lay(wing,[[.140,.440],[.170,.790]],[[.350,.460],[.380,.800]],null,null,0,{rim:[.0060,b.shut,seal,.003],n:10});
  blob(prow,[[.500,.466,.490],[.660,.470,.504],[.820,.482,.518],[.900,.496,.518]],[.72,.74,.77],LENS,.007,{n:16,across:3,r0:.012,r1:.03,rim:[.005,K,seal,.008]});
  // The black mouths of the vents in the step, and the slats that lie behind them.
  if(!far){grid(g,range(close?8:3,t=>{const x=mix(.030,.330,t);return [bonnet(.448,x,.004),bonnet(.482,x,.006)];}),b.deep,grille);
   lay(bonnet,[[.520,.040],[.545,.290]],[[.900,.040],[.860,.270]],K,Q,.006,{n:6,across:5,rim:[.007,b.soft,PAINT]});if(hi)for(let j=0;j<(close?5:3);j++){const d=.560+j*(close?.066:.12);grid(g,[[d,.008],[d+.020,.026],[d+.050,.012]].map(([z,l])=>range(3,u=>bonnet(z,mix(.055,.275,u),l))),[.045,.047,.052],Q);}}
  b.seam(bonnet,[[.110,0],[.112,.360],[.380,.420],[.70,.560],[1.00,.640],[1.170,.660]]);
  // The hollow behind the front wheel, the door that curves up into the hoop, its handle hidden in the edge of the glass.
  if(hi)blob(side,[[1.120,.560,.640],[1.200,.545,.655],[1.300,.560,.630]],b.soft,PAINT,.003,{n:10,across:3,r0:.03,r1:.05});
  b.seam(side,[[1.360,.850],[1.300,.740],[1.262,.560],[1.270,.360],[1.330,.235],[2.150,.205],[2.330,.260],[2.460,.400],[2.560,.580],[2.640,.760],[2.690,.905]]);
  b.seam(side,[[2.700,.910],[2.760,.930]],.003);
  b.mirror([.900,.930,1.480],.165,.056,[.745,.868,1.530]);b.skirt(1.020,2.700,.140,.250,.034);
  if(hero)for(const [a,r] of ctx.axles)for(let j=0;j<=8;j++){const th=Math.PI*mix(.12,.88,j/8),R=r+.140;b.stud(g,side,a-Math.cos(th)*R,r+Math.sin(th)*R,.0064,b.silver,METAL);}
  // Tail: one smoked band right across, two round lamps in each end of it.
  blob(stern,[[-.02,.700,.812],[.600,.694,.818],[.860,.690,.822],[1.040,.704,.806]],[.020,.006,.008],b.gloss,.006,{n:26,across:5,r0:0,r1:.050,rim:[.005,b.shut,PAINT,.008]});
  for(const [x,c] of [[.560,b.ruby],[.720,b.ruby],[.900,b.amber]])if(far)lay(stern,[[x-.05,.710],[x+.05,.710]],[[x-.05,.806],[x+.05,.806]],c,LIGHT,.012,{n:1});else b.ring(stern,x,.756,.050,.014,[[.80,1.04,0,K,b.gloss],[.0005,.82,.004,c,LIGHT]]);
  if(far)return;
  lay(rear,[[0,.340],[.560,.345]],[[0,.430],[.470,.430]],K,Q,.010,{n:12,across:3,rim:[.006,b.soft,PAINT]});b.seam(stern,[[0,.656],[1.10,.650]],.0040);
  b.seam(side,[[3.860,.760],[3.840,.400]],.0036);
  // a loop to tow it by
  if(hi)b.rod([[.300,.520,4.200],[.300,.520,4.260],[.300,.470,4.266],[.300,.466,4.200]],.012,[.45,.05,.35],METAL);
 });
 b.wipers(1.215,.60);if(!far)b.tip(-.470,.340,4.180,.062);b.tray(3.40,4.08,.150,.300,.60);
 plank(b,ctx,{y:1.190,half:.830,f:3.800,r:4.080,plate:[[3.740,1.040],[3.750,1.215],[3.800,1.240],[4.070,1.222],[4.140,1.150],[4.148,1.020],[4.080,.990],[3.860,.985]],legs:{x:.420,w:.036,at:[[3.780,.915],[3.860,1.185],[3.980,1.195],[3.930,.905]]}});
};

// ---- the flat-four coupe of 2012 as a time-attack car: hawk's-eye lamps over a black jaw, the lid raised over the engine, a long arch of a window, wide bolted wings ----
export const BRZ={...lean,length:4.200,front:.750,sill:.170,shoulder:[.130,.100],sidewall:[.026,.020],clearance:.036,arches:[[.392,.006,0,1]],
 shoulderAt(d){const m=smooth((d-1.25)/.4)*(1-smooth((d-2.65)/.45)),e=1-smooth(d/.28),z=1-smooth((4.20-d)/.30);return [mix(.150,.090,m)-.065*e-.055*z,mix(.120,.070,m)-.070*e-.045*z];},
 body:[[0,.612,.600,.700],[.05,.660,.654,.782],[.15,.724,.722,.846],[.30,.800,.790,.888],[.50,.880,.850,.914],[.75,.960,.892,.922],[.95,1.012,.902,.910],[1.15,1.036,.898,.886],[1.40,1.036,.900,.866],[1.80,1.000,.920,.858],[2.30,1.010,.952,.866],[2.70,1.046,.992,.888],[3.05,1.082,1.034,.914],[3.30,1.104,1.054,.924],[3.60,1.118,1.054,.918],[3.85,1.118,1.036,.890],[4.05,1.104,1.004,.836],[4.200,1.080,.960,.750]],
 nose:[[.300,.040],[.340,.012],[.420,0],[.520,.002],[.570,.010],[.610,.036]],
 tail:[[.380,.070],[.430,.020],[.520,0],[.640,.004],[.720,.030],[.800,.070],[.960,.096],[1.060,.120]],
 sweep:[.185,.150],pull:.100,
 roof:[[1.42,1.020],[1.58,1.108],[1.74,1.200],[1.90,1.284],[2.06,1.340],[2.24,1.366],[2.46,1.372],[2.70,1.364],[2.92,1.338],[3.16,1.288],[3.40,1.222],[3.62,1.162]],
 cabin:{...CAB,a:1.280,b:1.920,c:2.910,d:3.730,base:.700,roof:.520,door:2.560,quarter:3.070,crown:.030,round:.090,blend:.26,margin:[.925,.850],trim:.018,lean:-.03,
  outline:[[1.540,.866,.866],[1.590,.868,.930],[1.780,.874,1.076],[1.960,.880,1.188],[2.140,.892,1.248],[2.320,.908,1.268],[2.500,.930,1.258],[2.680,.962,1.222],[2.840,1.002,1.174],[2.980,1.048,1.128],[3.070,1.092,1.096]]},
 seat:2.24,rhd:true,trimming:['#1b1d20','#3b3052',true],
 bonnet(d,x,{yc,yh,t}){return yc+(yh-yc)*smooth((x-.30)/.40)+.004*Math.sin(t*Math.PI);},
 sideWidth:panels({arch:[.044,.050],spread:.18,roll:.020,waist:.030,fold:d=>mix(.560,.780,unit((d-1.2)/1.7)),proud:.010,skirt:.012,low:.30}),
 hem:(d,open)=>Math.max(open,d<.35?.300:d>3.55?mix(.300,.380,smooth((d-3.6)/.4)):.175),floor:d=>d<.33?.290:d>3.5?mix(.180,.370,smooth((d-3.5)/.5)):.180,
};
export const brz=({jaw='#0f1013',trim='#c9cccf',tail='#2a1c6a'}={})=>(ctx,kit)=>{
 const b=bench(ctx,kit),lay=sheets(ctx,kit),{g,paint,PAINT,front,rear,side,bonnet,prow,stern,twin,blob,dz,hi,close,hero,far,line}=ctx,{LENS,LIGHT,CHROME,METAL,steel,grille,range,grid,seal}=kit,K=b.ink,Q=b.satin,J=lin(jaw),T=lin(trim),V=lin(tail),N=b.dense;
 twin(()=>{
  // The jaw: everything under the lamps in black, a trapeze of mesh in the middle, a slot at each corner, the splitter under it all.
  lay(prow,[[0,.302],[.620,.302],[1.080,.330]],[[0,.560],[.420,.556],[1.080,.600]],J,Q,.006,{n:22,across:7});
  lay(front,[[0,.330],[.420,.330]],[[0,.520],[.320,.520]],b.deep,grille,.012,{n:12,across:5,rim:[.007,K,b.gloss]});
  if(hi)for(let j=0;j<4;j++)line(front,[[0,.362+j*.040],[.392-j*.018,.362+j*.040]],.0044,[.07,.072,.078],Q,.018);
  lay(prow,[[.560,.350],[.900,.372]],[[.520,.500],[.900,.520]],b.deep,grille,.012,{n:10,across:4,rim:[.007,K,b.gloss]});
  b.ledge(prow,1.02,[[.322,.002],[.316,.034],[.300,.062],[.284,.060],[.276,.010],[.280,-.05]],K,Q);
  // Lamps: a hook of a shape, sharp inner corner low, the outer end swept up over the wing; a bright L inside.
  lay(prow,[[.420,.596],[.640,.580],[1.060,.660]],[[.440,.616],[.700,.690],[1.130,.742]],[.035,.037,.043],LENS,.009,{n:20,across:6,rim:[.007,K,seal]});
  if(hi){line(prow,N([[.470,.606],[.640,.600],[.800,.632],[.820,.690]],.04),.0095,[.88,.90,.92],LENS,.017,true);for(const [x,y,r] of [[.700,.642,.026],[.930,.690,.024]])b.ring(prow,x,y,r,.014,[[.70,1,0,steel,CHROME],[.0005,.74,.004,[.84,.86,.90],LENS]]);}
  if(!far){lay(front,[[0,.578],[.300,.576]],[[0,.594],[.280,.592]],K,Q,.006,{n:8,across:2});
   // The lid: a black hump with two slots, open at its back edge.
   lay(bonnet,[[.640,.050],[.700,.050]],[[.660,.300],[.730,.300]],b.deep,grille,.005,{n:3,across:5,rim:[.006,K,Q]});
   lay(bonnet,[[.900,.060],[1.020,.060]],[[.910,.330],[1.040,.330]],b.deep,grille,.005,{n:3,across:5,rim:[.006,K,Q]});}
  b.seam(bonnet,[[.160,0],[.170,.400],[.260,.560],[.60,.660],[1.00,.690],[1.220,.690],[1.262,.620],[1.270,0]]);
  // The scoop behind the front wheel: a long slit that runs into the door under a bright blade.
  lay(side,[[1.130,.700],[1.500,.746]],[[1.130,.800],[1.500,.790]],b.deep,grille,.005,{n:8,across:3,rim:[.008,b.soft,PAINT]});
  // The black cheek ahead of the sill, the bright blade along it.
  lay(side,[[1.175,.175],[1.350,.175]],[[1.200,.330],[1.340,.390]],T,b.cast,.040,{n:4,across:4,rim:[.006,K,Q]});lay(side,[[1.205,.205],[1.300,.205]],[[1.220,.310],[1.295,.350]],K,Q,.047,{n:3,across:3});
  b.skirt(1.300,2.900,.165,.260,.050,K,Q);if(hi)line(side,N([[1.380,.262],[2.880,.262]],.1),.0110,T,b.cast,.040);
  // The fin of the rear wing, standing off the door's edge.
  lay(side,[[2.800,.470],[2.880,.470]],[[2.960,.700],[3.020,.720]],T,b.cast,.018,{n:4,across:4,rim:[.005,K,Q]});
  b.seam(side,[[1.420,.880],[1.370,.760],[1.350,.560],[1.370,.300],[2.520,.290],[2.600,.420],[2.640,.640],[2.660,.930]]);
  b.handle(2.390,2.580,.850);b.mirror([.915,.985,1.620],.175,.056,[.760,.905,1.660]);
  if(hero)for(const [k,[a,r]] of ctx.axles.entries())for(let j=0;j<=9;j++){const th=Math.PI*mix(.10,.90,j/9),R=r+(k?.190:.175);b.stud(g,side,a-Math.cos(th)*R,r+Math.sin(th)*R,.0085,b.silver,METAL);}
  // Lamps of the tail: angular, dark, a red hook of light; the bumper's black tray in violet.
  lay(stern,[[.480,.830],[.760,.800],[1.080,.830]],[[.560,.960],[.780,.962],[1.120,.930]],[.028,.008,.010],b.gloss,.007,{n:16,across:5,rim:[.006,K,seal]});
  if(!far)line(stern,N([[.560,.930],[.720,.930],[.720,.850],[.860,.836],[1.020,.850],[1.060,.905],[.800,.930]],.04),.0130,b.ruby,LIGHT,.016,true);
  else lay(stern,[[.560,.836],[1.04,.846]],[[.580,.945],[1.06,.920]],b.ruby,LIGHT,.012,{n:2});
  lay(stern,[[0,.382],[.640,.382],[1.100,.400]],[[0,.560],[.600,.560],[1.100,.640]],V,PAINT,.012,{n:18,across:5});
  if(!far){lay(rear,[[0,.388],[.560,.388]],[[0,.500],[.500,.500]],K,Q,.020,{n:10,across:3});for(const x of [.14,.30,.46])b.box(x,.430,4.170,.014,.110,.150,[.05,.052,.058],Q);
   b.seam(stern,[[0,.750],[1.10,.740]],.0042);b.seam(bonnet,[[3.760,0],[3.760,.560],[3.800,.620],[4.080,.590]]);
   for(const y of [.470,.545])lay(side,[[3.900,y],[4.140,y+.030]],[[3.900,y+.030],[4.140,y+.056]],K,Q,.016,{n:4,across:2});}
 });
 b.wipers(1.300,.60);if(!far)twin(()=>b.tip(.560,.460,4.222,.050));b.tray(3.45,4.10,.180,.365,.60);
 // The wing: two tall necks that hold a deep blade, box-shaped plates.
 plank(b,ctx,{y:1.420,half:.880,f:3.900,r:4.240,h:.050,plate:[[3.880,1.250],[3.890,1.440],[4.000,1.470],[4.310,1.486],[4.330,1.470],[4.300,1.220],[4.110,1.210]],legs:{x:.440,w:.050,at:[[3.700,1.110],[3.800,1.420],[3.860,1.455],[4.060,1.452],[4.060,1.420],[3.920,1.400],[3.880,1.110]]}});
};

// ---- the long-nosed Z on broad bolted arches: lamps deep in their scoops, no bumpers, a spoiler that turns up off the hatch ----
const Z=SHAPES26B.z240;
export const ZID={...Z,lid:undefined,cuts:CUTS,sidewall:[.004,.004],thin:true,columns:14,fan:30,
 sideWidth(d,y,{w,t,axles,top}){
  let o=0;axles.forEach(([a,r],k)=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,(k?.088:.080)*smooth((.215-q)/.070)*mix(.72,1,smooth((q+.02)/.12))*smooth((top+.03-y)/.10));});
  return Z.sideWidth(d,y,{w,t,axles,top})+o;},
};
export const zid=(ctx,kit)=>{
 const first=ctx.g.n,start=ctx.g.i.length;features26b(kit).z240(ctx);
 const b=bench(ctx,kit),lay=sheets(ctx,kit),{g,paint,PAINT,side,prow,front,stern,bonnet,twin,hi,close,hero,far,line,blob}=ctx,{METAL,grille,range,grid,seal,LENS}=kit,K=b.ink,Q=b.satin,dark=c=>Math.max(...c.slice(0,3))<.03;
 // The bars of both bumpers, the slats over the glass, the strip and its name on the screen, the letters on the tyres and the bolted arches of the garage's own car go.
 sift(ctx,start,(p,c)=>p.every(([,y,d])=>d<.40&&y>.500&&y<.586)&&dark(c)||p.every(([,y,d])=>d>3.60&&y>.462&&y<.538)&&dark(c)||p.every(([x,y,d])=>x<.60&&y>.93&&d>2.95&&d<3.80)||p.every(([x,y,d])=>x<.58&&y>1.08&&d>1.80&&d<2.32)||c[0]>.75&&p.every(([x,y])=>x>.70&&y<.64));
 recoat(ctx,first,([x,y,d],c)=>alike(c,[.90,.91,.92])&&d<.36,paint,PAINT);recoat(ctx,first,([x,y,d],c)=>dark(c)&&d>3.785&&y>.80,paint,PAINT);recoat(ctx,first,([x,y,d],c)=>alike(c,paint)&&d<.42&&y<.50,K,Q);
 twin(()=>{
  // a chin all in black, from wheel to wheel
  lay(prow,[[0,.272],[1.020,.272]],[[0,.366],[1.020,.480]],K,Q,.008,{n:20,across:4});lay(prow,[[0,.480],[1.020,.480]],[[0,.566],[1.020,.560]],K,Q,.010,{n:20,across:3});lay(prow,[[.500,.360],[1.020,.360]],[[.500,.486],[1.020,.486]],K,Q,.009,{n:10,across:3});
  // the edge of each arch and its screws
  if(hi)for(const [a,r] of ctx.axles){line(side,range(close?22:8,t=>{const th=Math.PI*mix(.02,.98,t),R=r+.160;return [a-Math.cos(th)*R,r+Math.sin(th)*R];}),.0050,b.shut,seal,.002);if(hero)for(let j=0;j<=8;j++){const th=Math.PI*mix(.10,.90,j/8),R=r+.196;b.stud(g,side,a-Math.cos(th)*R,r+Math.sin(th)*R,.0060,b.silver,METAL);}}
  if(hi)blob(prow,[[.640,.500,.530],[.780,.500,.530]],b.amber,LENS,.014,{n:6,across:2,r0:.01,r1:.01});
 });
 b.wipers(1.640,.55);void front;void stern;void bonnet;void grille;void grid;
};
