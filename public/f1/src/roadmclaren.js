// The cars from Woking: the 720S of 2017, a drop with sockets for eyes and a hollow drawn into each door; the Senna of 2018, all blades and glass;
// the long-lived F1 as it raced in 1995. Drawn from the published dimensions and from views square on; no scans, no third-party meshes, no badges.
import {dress,rowsTo,shell,fit,flank,hemOf,curve,mix,unit,smooth,bump,DARK,HOLE} from './roadmid.js?v=1';

const clearGlass=[.92,.94,.97];
const line3=p=>d=>{let i=1;while(i<p.length-1&&d>p[i][0])i++;const [a,b]=[p[i-1],p[i]];return mix(a[1],b[1],unit((d-a[0])/(b[0]-a[0])));},roofAt=(r,d)=>line3(r)(d);
// ---------------------------------------------------------------- 720S
const MS={L:4.515,front:1.010,wb:2.700},Ls=MS.L;
// the lower edge of the hollow in the door: it falls from behind the front wheel and climbs again to the rear one
const swoop=curve([[1.05,.600],[1.28,.575],[1.55,.420],[1.80,.325],[2.10,.330],[2.70,.385],[3.30,.470],[3.70,.500]]);
const door=d=>smooth((d-1.26)/.50)*(1-smooth((d-2.95)/.55));
const roll7=flank({c:curve([[.4,.560],[1.05,.640],[1.6,.690],[2.4,.730],[3.2,.720],[4.5,.640]]),soft:()=>1.05,roll:.050,tuck:.050,add:(d,y)=>{const k=door(d),s=swoop(d);return -k*.080*smooth((y-s+.005)/.075)*(1-smooth((y-s-.07)/.36))+k*.012*bump(y-s+.020,.030)-k*.020*smooth((s-y)/.22);},lip:.014});
export const mclaren720Shape=fit({...shell,front:MS.front,length:Ls,sill:.120,fairing:.085,crisp:.008,columns:18,fan:30,well:.56,clearance:.026,
 shoulderAt(d){const e=1-smooth(d/.45),b=smooth((d-4.05)/.45),r=smooth((d-2.6)/.6);return [.170-.095*e+.030*r-.070*b,.110-.070*e+.020*r-.050*b];},arches:[[.366,.011,0,1],[.390,.011,0,1]],
 body:[[0,.462,.462,.690],[.05,.496,.498,.765],[.13,.538,.546,.828],[.24,.584,.602,.876],[.38,.632,.668,.914],[.55,.680,.730,.940],[.75,.728,.776,.956],[.92,.764,.797,.962],[1.045,.788,.804,.963],[1.22,.802,.798,.958],[1.45,.806,.786,.948],[1.80,.822,.790,.938],[2.20,.850,.812,.938],[2.60,.880,.852,.946],[2.95,.906,.896,.956],[3.30,.918,.922,.964],[3.715,.916,.928,.965],[4.00,.902,.912,.957],[4.22,.880,.888,.930],[4.38,.858,.862,.890],[4.460,.838,.840,.850],[4.515,.822,.822,.810]],
 nose:[[.130,.080],[.165,.020],[.200,.026],[.260,.040],[.320,.022],[.380,.004],[.440,0],[.456,.004]],tail:[[.215,.290],[.300,.140],[.400,.062],[.500,.016],[.600,0],[.680,.020],[.760,.050],[.815,.010]],sweep:[.360,.330],
 roof:[[1.16,.870],[1.32,.930],[1.465,.990],[1.685,1.094],[1.905,1.164],[2.10,1.189],[2.28,1.196],[2.55,1.187],[2.80,1.150],[3.10,1.066],[3.35,.998],[3.55,.950]],
 cabin:{a:1.010,b:1.840,c:2.640,d:3.620,base:.735,roof:.500,door:2.560,quarter:2.680,pillarless:true,closed:true,heel:.93,crown:.030,round:.09,pull:[.400,.080,0,0],blend:.16,margin:[.955,.62],trim:.012,header:.045,frit:.90,paint:'#14161a',cap:'#111217',
  plan:d=>.030*smooth((1.30-d)/.3)+.030*smooth((d-2.3)/.6)+.130*smooth((d-2.70)/.80),
  outline:[[1.640,.786,.794],[1.780,.798,.900],[1.930,.808,1.014],[2.080,.820,1.066],[2.300,.840,1.082],[2.550,.868,1.074],[2.700,.888,1.040],[2.880,.908,.984],[3.030,.926,.940]]},
 seat:2.160,dash:[.90,.16,.08],eye:.19,trimming:['#1b1c20','#ff6017'],
 cuts:(d,y1,y0,hero)=>{const s=Math.max(y0+(y1-y0)*.18,Math.min(y1-(y1-y0)*.34,swoop(d))),e=s+Math.min(.075,(y1-s)*.4),r=(a,b,n)=>Array.from({length:n},(_,i)=>mix(a,b,i/n));return [...r(y1,e,hero?6:4),...r(e,s,hero?3:2),...r(s,y0,hero?4:3),y0];},
 bonnet(d,x,{yc,yh,w}){
  if(d<1.6){const k=smooth((1.5-d)/.45)*smooth((d-.12)/.3),e=mix(.30,.62,unit((d-.10)/.95));return mix(yc,yh,smooth((x-e+.06)/.30))-k*.022*bump(x-e+.02,.075)+k*.008*(1-smooth((x-e+.10)/.10));}
  return mix(yc,yh,smooth((x-.560)/.320))-smooth((d-3.0)/.4)*(1-smooth((d-4.25)/.2))*.012*bump(x-.560,.10);},
 sideWidth:(d,y,o)=>roll7(d,y,o),hem:hemOf(Ls,.122,.130,.225),floor:d=>d<.4?.130:d>3.95?mix(.120,.225,smooth((d-3.95)/.45)):.120,
},[.327,.3455])(MS.wb);

export const mclaren720=dress(t=>{
 const {hi,close,far,prow,stern,nose,side,line,twin,joint,silver,satin,gloss,bonnet,ruby,LIGHT,chrome,LENS,paint,PAINT,g,range,screen,black,CF,lay,oval,board,bars,back,kit,tint,shut,seal,drum}=t,net=[[.050,.052,.058],kit.grille],pit=[[.020,.021,.024],gloss];
 // ---- the sockets: a black drop let into each corner, a bar of light across it, air below the bar ----
 twin(()=>{lay(nose,[[.462,.428],[.560,.398],[.690,.376],[.810,.388],[.866,.480]],[[.470,.442],[.550,.516],[.650,.596],[.755,.642],[.876,.622]],...pit,.018,{n:24,across:11,rim:[.0065,...black]});
  if(hi){line(nose,[[.500,.440],[.640,.462],[.770,.508],[.826,.560]],.0150,[.30,.31,.33],kit.METAL,.018);line(nose,[[.500,.448],[.640,.473],[.765,.520],[.818,.572]],.0060,clearGlass,LENS,.030,true);
   lay(nose,[[.655,.520],[.740,.540],[.800,.572]],[[.665,.556],[.738,.598],[.796,.606]],[.26,.27,.30],LENS,.017,{n:6,across:3});if(close)for(const [x,y] of [[.695,.548],[.750,.574]])oval(nose,x,y,.022,.017,.4,.018,[[1,.62,.004,...chrome],[.62,.0005,.008,clearGlass,LENS]]);
   line(nose,[[.560,.412],[.680,.400],[.790,.412]],.0050,tint(paint,.7),PAINT,.016);}
  else line(nose,[[.500,.446],[.640,.470],[.765,.516],[.818,.566]],.0110,clearGlass,LENS,.018);
  // the mouth: low, wide, with a vane that rises in it on each side
  lay(prow,[[0,.166],[.400,.168],[.620,.180],[.735,.215]],[[0,.268],[.300,.282],[.540,.322],[.752,.262]],HOLE,kit.grille,.010,{n:18,across:7,rim:[.0065,...black]});
  bars(prow,[[[0,.206],[.400,.210],[.700,.230]],[[0,.244],[.400,.254],[.700,.262]]],.0050,net,.018);
  if(hi)line(prow,[[.250,.176],[.330,.214],[.400,.262],[.480,.318]],.0150,...CF,.022);
  board(prow,0,1.10,[[.158,.002],[.150,.026],[.138,.036],[.124,.030],[.128,-.05]],CF,.10);});
 // ---- the lid between two folds that part from the nose; a slot at each side of it ----
 if(!far){joint(bonnet,[[.085,0],[.095,.180],[.150,.310],[.360,.440],[.640,.570],[.920,.660]],.0050);
  twin(()=>lay(bonnet,[[.400,.392],[.600,.462],[.820,.585]],[[.430,.372],[.640,.420],[.835,.560]],HOLE,kit.grille,.006,{n:8,across:3,rim:[.0050,...black]}));}
 // ---- the door: its seam runs along the foot of the hollow ----
 joint(side,[[1.205,.760],[1.260,.660],[1.300,.560],[1.520,.420],[1.800,.316],[2.120,.322],[2.430,.352],[2.560,.480],[2.650,.700],[2.660,.800],[2.640,.850]],.0050);
 if(hi)twin(()=>line(side,[[1.300,.556],[1.520,.416],[1.800,.312],[2.120,.318],[2.700,.374],[3.260,.462]],.0045,tint(paint,.62),PAINT,.004));
 twin(()=>{lay(side,[[2.540,.166],[2.700,.174],[2.840,.222]],[[2.550,.172],[2.680,.246],[2.860,.276]],HOLE,kit.grille,.008,{n:8,across:4,rim:[.0055,...black]});
  board(side,1.430,3.290,[[.150,.002],[.142,.018],[.130,.024],[.118,.018],[.122,-.04]],CF,.05);
  if(hi){line(side,[[.300,.352],[.400,.360]],.0085,[.86,.36,.04],LENS,.006);line(side,[[4.090,.624],[4.200,.664]],.0110,[.62,.64,.66],LENS,.007);}});
 // ---- glass: black all round, the arch of the roof; the pane over the engine, slats behind it ----
 t.hips(3.060);t.paneEdge(.0110,black);t.post(2.620,.880,2.560,.026);
 if(hi){twin(()=>g.tube(range(8,u=>{const p=screen(1,.955-.03*u,u*.985);return [p[0],p[1]+.004,p[2]];}),.0045,.0030,{sides:4,c:shut,m:seal}));
  const f=t.onBack(1);twin(()=>g.tube(range(8,u=>f(.24,mix(.03,.93,u),.004)),.0040,.0030,{sides:4,c:shut,m:seal}));}
 back(.120,.600,v=>mix(.700,.600,v),[.030,.032,.038],LENS,.006,10);
 if(hi){const f=t.onBack();twin(()=>g.tube([f(0,.115,.006),f(.700,.120,.006),f(.605,.605,.006),f(0,.610,.006)],.0070,.0055,{sides:4,c:DARK,m:satin}));}
 lay(bonnet,[[3.600,-.300],[3.780,-.240],[3.960,-.110]],[[3.600,.300],[3.780,.240],[3.960,.110]],...pit,.006,{n:7,across:6});
 if(hi)for(const [d,w] of [[3.660,.250],[3.740,.215],[3.820,.170],[3.890,.115]])line(bonnet,[[d,-w],[d+.012,0],[d,w]],.0080,...CF,.014);
 // ---- the wing lies flush: its seam and its lip ----
 if(!far)joint(bonnet,[[4.290,0],[4.260,.360],[4.180,.640],[4.120,.800]],.0050);
 // ---- the tail: a black hollow from side to side, thin blades of light in its upper edge, two round pipes high up; the shell bows down round a black foot ----
 twin(()=>{lay(stern,[[0,.602],[.300,.584],[.520,.592],[.690,.628],[.780,.690]],[[0,.748],[.300,.756],[.420,.800],[.640,.806],[.795,.768]],HOLE,kit.grille,.010,{n:22,across:8,rim:[.0070,...black]});
  bars(stern,[[[.390,.625],[.660,.655]],[[.390,.655],[.720,.690]]],.0045,net,.015);
  line(stern,[[.320,.726],[.450,.752],[.600,.752],[.782,.714]],hi?.0170:.019,...pit,.026);line(stern,[[.330,.730],[.450,.757],[.600,.757],[.778,.720]],hi?.0085:.012,ruby,LIGHT,.042,true);
  lay(stern,[[0,.232],[.420,.234],[.640,.250],[.735,.262]],[[0,.528],[.300,.524],[.520,.486],[.730,.286]],...pit,.008,{n:18,across:8,rim:[.0060,...black]});
  if(hi){lay(stern,[[.360,.424],[.560,.418]],[[.350,.452],[.540,.452]],ruby,LENS,.016,{n:5,across:2});line(stern,[[0,.326],[.300,.334],[.480,.350],[.600,.316],[.690,.262]],.0110,...CF,.020);}
  board(stern,0,.960,[[.262,.002],[.250,.030],[.234,.038],[.220,.028],[.224,-.05]],CF,.12);});
 if(!far){for(const s of [-1,1])drum([s*.285,.640,Ls+.004],'z',[[.0005,-.10],[.074,-.10],[.074,.020],[.062,.026],[.058,-.05]],...silver,close?22:10);for(const s of [-1,1])drum([s*.285,.640,Ls-.016],'z',[[.058,-.01],[.0005,.002]],...black,close?16:8);
  lay(stern,[[-.230,.408],[.230,.408]],[[-.230,.506],[.230,.506]],tint(paint,.50),PAINT,.014,{n:4,across:3,rim:[.0050,shut,PAINT]});}
 t.fins([.12,.34,.54],{d0:4.06,d1:Ls-.120,y0:.170,y1:.270});
 // ---- mirrors on arms that lean out of the doors ----
 t.mirrorAt([1.600,.930,.892],[1.480,.850,.700],{w:.180,h:.058,r:.017,c:pit,foot:[paint,PAINT],long:.120});
 if(far)return;t.cowl(.016);t.under([],3.9);t.wipe();
});

// ---------------------------------------------------------------- Senna
const SE={L:4.680,front:1.170,wb:2.670},Lq=SE.L;
const gap=(d,y)=>-.060*smooth((d-1.62)/.16)*(1-smooth((d-2.52)/.16))*smooth((y-.300)/.08)*(1-smooth((y-.610)/.05)),
 inlet=(d,y)=>-.046*smooth((d-2.56)/.20)*(1-smooth((d-2.90)/.12))*smooth((y-.300)/.14)*(1-smooth((y-.740)/.09));
const rollS=flank({c:curve([[.4,.520],[.9,.665],[1.45,.690],[1.9,.700],[2.6,.740],[3.4,.740],[4.6,.600]]),soft:()=>1.0,roll:.040,tuck:.030,add:(d,y)=>gap(d,y)+inlet(d,y),lip:.018});
export const sennaShape=fit({...shell,front:SE.front,length:Lq,sill:.110,fairing:.070,crisp:.006,columns:18,fan:30,well:.56,clearance:.034,
 stations:hero=>hero?[2.62,2.70,2.78,2.86,2.90,2.94,2.98,3.02]:[2.90],
 shoulderAt(d){const e=1-smooth(d/.45),b=smooth((d-4.10)/.45);return [.110-.050*e-.030*b,.060-.030*e-.020*b];},arches:[[.374,.014,0,1],[.398,.018,0,1]],
 body:[[0,.360,.360,.640],[.05,.410,.412,.715],[.13,.450,.456,.780],[.25,.500,.512,.840],[.40,.553,.574,.890],[.58,.604,.634,.928],[.78,.652,.682,.952],[.98,.696,.718,.962],[1.17,.728,.740,.965],[1.38,.748,.746,.955],[1.70,.762,.750,.928],[2.10,.782,.770,.905],[2.50,.804,.800,.908],[2.80,.822,.828,.930],[3.05,.832,.850,.956],[3.40,.838,.874,.965],[3.84,.834,.880,.966],[4.05,.822,.862,.958],[4.25,.800,.820,.932],[4.42,.772,.768,.892],[4.56,.742,.716,.840],[4.680,.700,.670,.770]],
 nose:[[.110,.085],[.160,.060],[.240,.034],[.310,.012],[.350,0],[.358,.002]],tail:[[.130,.150],[.240,.070],[.380,.020],[.460,0],[.560,.040],[.640,.060],[.690,.030]],sweep:[.340,.200],
 roof:[[1.28,.814],[1.47,.878],[1.67,.960],[1.92,1.066],[2.10,1.122],[2.30,1.150],[2.50,1.154],[2.72,1.140],[2.98,1.092],[3.22,1.024],[3.48,.944],[3.75,.888],[3.95,.856]],
 cabin:{a:1.130,b:1.930,c:2.700,d:3.980,base:.735,roof:.520,door:2.640,quarter:2.740,pillarless:true,closed:true,heel:.842,crown:.024,round:.07,pull:[.330,.070,0,0],blend:.14,margin:[.955,.62],trim:.012,header:.045,frit:.90,paint:'#0e1013',cap:'#0c0d10',
  plan:d=>.030*smooth((1.40-d)/.3)+.100*smooth((d-2.2)/.7)+.190*smooth((d-2.90)/.90),
  outline:[[1.690,.756,.764],[1.830,.764,.882],[1.980,.770,.978],[2.150,.776,1.032],[2.400,.788,1.046],[2.640,.806,1.026],[2.760,.822,.988],[2.900,.842,.950],[3.000,.858,.876]]},
 seat:2.200,dash:[.90,.16,.08],eye:.17,trimming:['#17181b','#303338'],
 cuts:(d,y1,y0,hero)=>{const ys=hero?[.80,.76,.70,.655,.615,.58,.53,.47,.41,.36,.32,.26,.18]:[.74,.62,.46,.30],n=ys.length,out=[y1];let p=y1;ys.forEach((y,i)=>{const lo=mix(y1,y0,(i+1)/(n+1)*.98);const q=Math.min(p-.004,Math.max(y0+(n-i)*.004,(d>1.60&&d<3.10)?y:lo));out.push(q);p=q;});out.push(y0);return out;},
 bonnet(d,x,{yc,yh,w}){
  if(d<1.7){const k=smooth((1.6-d)/.4)*smooth((d-.12)/.3);return mix(yc,yh,smooth((x-.45)/.25))-k*.034*smooth((x-.10)/.05)*(1-smooth((x-.30-.36*unit((d-.4)/.75))/.10))*smooth((d-.42)/.08);}
  const r=smooth((d-3.05)/.35)*(1-smooth((d-4.30)/.25));return mix(yc,yh,smooth((x-.660)/.130))-r*(.095*smooth((x-mix(.50,.26,unit((d-3.1)/1.0)))/.10)*(1-smooth((x-.730)/.075)));},
 sideWidth:(d,y,o)=>rollS(d,y,o),hem:hemOf(Lq,.112,.120,.150),floor:d=>d>4.0?mix(.110,.145,smooth((d-4.0)/.4)):.110,
},[.334,.3515])(SE.wb);

export const senna=dress(t=>{
 const {ctx,hi,close,far,prow,stern,nose,side,line,twin,joint,silver,satin,gloss,bonnet,ruby,LIGHT,chrome,LENS,paint,PAINT,g,range,mix:m,screen,black,CF,lay,oval,board,bars,back,kit,tint,shut,seal,drum,rod,dz,box}=t,net=[[.050,.052,.058],kit.grille],pit=[[.020,.021,.024],gloss];
 // ---- the splitter juts out all round; a square mouth between two painted pillars, a duct outside each ----
 twin(()=>{lay(prow,[[0,.125],[.440,.128]],[[0,.292],[.300,.290],[.440,.282]],HOLE,kit.grille,.010,{n:9,across:6,rim:[.0060,...black]});
  bars(prow,[[[0,.170],[.430,.170]],[[0,.212],[.430,.212]],[[0,.252],[.430,.250]]],.0050,net,.017);
  if(hi)lay(prow,[[.130,.308],[.390,.300]],[[.135,.328],[.385,.322]],HOLE,satin,.008,{n:5,across:2,rim:[.0040,...black]});
  lay(prow,[[.590,.128],[.740,.134],[.930,.150]],[[.580,.296],[.740,.296],[.930,.300]],HOLE,kit.grille,.010,{n:12,across:6,rim:[.0060,...black]});
  if(close)for(const y of [.175,.245])line(prow,[[.600,y],[.760,y+.010],[.910,y+.030]],.0160,...CF,.020);
  board(prow,0,1.35,[[.132,.002],[.112,.050],[.100,.085],[.086,.085],[.078,.060],[.080,-.06]],CF,.12,far?4:hi?26:9);
  // the eyes: a black slot rising to the wing, a band of light above, a blade across it
  lay(nose,[[.480,.352],[.580,.326],[.720,.318],[.850,.350]],[[.475,.372],[.600,.442],[.740,.516],[.866,.572]],...pit,.013,{n:18,across:9,rim:[.0060,...black]});
  lay(nose,[[.620,.424],[.740,.470],[.845,.516]],[[.625,.440],[.740,.506],[.850,.556]],[.70,.73,.77],LENS,.024,{n:8,across:3});
  if(close)for(const [x,y] of [[.670,.455],[.730,.482],[.790,.508]])oval(nose,x,y,.013,.011,.3,.028,[[1,.0005,.005,clearGlass,LENS]]);
  if(hi){line(nose,[[.520,.366],[.660,.378],[.800,.420]],.0120,[.50,.52,.55],kit.METAL,.024);line(side,[[.360,.300],[.440,.308]],.0080,[.86,.36,.04],LENS,.006);}});
 // ---- the lid: black from wing to wing, two deep basins in it, a spine down the middle ----
 lay(bonnet,[[.400,-.150],[.470,-.360],[.620,-.470],[.860,-.590],[1.080,-.670],[1.180,-.690]],[[.400,.150],[.470,.360],[.620,.470],[.860,.590],[1.080,.670],[1.180,.690]],[.024,.025,.028],satin,.011,{n:16,across:18});
 twin(()=>{lay(bonnet,[[.455,.120],[.560,.120],[.660,.120]],[[.462,.330],[.560,.410],[.660,.420]],HOLE,kit.grille,.013,{n:6,across:5});if(hi)line(bonnet,[[.402,.150],[.470,.362],[.620,.474],[.860,.594],[1.100,.680]],.0065,paint,PAINT,.012);
  if(hi)line(bonnet,[[.240,.460],[.500,.590],[.900,.720],[1.200,.800]],.0045,shut,seal,.004);});
 lay(bonnet,[[.300,-.060],[.420,-.085],[1.150,-.080]],[[.300,.060],[.420,.085],[1.150,.080]],...black,.017,{n:12,across:4});
 // ---- the doors: a second window low in each, a blade of paint above it ----
 twin(()=>{lay(side,[[1.665,.596],[1.760,.440],[1.900,.306],[2.360,.398],[2.500,.480],[2.595,.612]],[[1.672,.612],[1.840,.624],[2.080,.636],[2.380,.646],[2.560,.650],[2.602,.638]],...pit,.010,{n:24,across:9,rim:[.0065,...black]});
  if(hi){line(side,[[1.790,.600],[1.880,.430],[1.960,.350]],.0160,...CF,.016);line(side,[[1.950,.336],[2.330,.412],[2.500,.500]],.0100,...CF,.016);}
  // the mouth in the hip
  lay(side,[[2.800,.420],[2.870,.440],[2.960,.560]],[[2.820,.690],[2.890,.735],[2.975,.690]],HOLE,kit.grille,.014,{n:8,across:9,rim:[.0065,paint,PAINT]});
  lay(side,[[4.270,.150],[4.420,.150],[4.600,.160]],[[4.262,.600],[4.420,.520],[4.600,.455]],...pit,.008,{n:8,across:8});
  board(side,1.560,3.460,[[.176,.002],[.160,.026],[.134,.040],[.112,.034],[.116,-.05]],CF,.05);
  lay(side,[[2.950,.120],[3.420,.120]],[[2.960,.170],[3.425,.235]],...CF,.008,{n:6,across:3});
  if(hi)line(side,[[1.880,.268],[2.300,.300],[2.860,.350],[3.400,.352]],.0045,shut,seal,.004);});
 joint(side,[[1.390,.735],[1.420,.620],[1.500,.480],[1.660,.300],[2.060,.180],[2.520,.170],[2.640,.330],[2.750,.560],[2.755,.700],[2.700,.810]],.0050);
 // ---- all glass and carbon above: panes in the roof, a snorkel along its back ----
 t.paneEdge(.0110,black);t.post(2.690,.800,2.640,.030);
 if(hi)twin(()=>{const f=t.onBack(1);lay((u,v,l)=>f(u,v,l),[[.16,.24],[.60,.24]],[[.16,.86],[.58,.80]],[.050,.054,.062],LENS,.005,{n:4,across:4});});
 back(.300,.640,v=>mix(.640,.560,v),[.034,.037,.044],LENS,.006,9);
 if(!far)g.loft([[2.72,.075,.006],[2.735,.110,.060],[2.90,.112,.064],[3.10,.105,.060],[3.26,.092,.040],[3.36,.080,.006]].map(([d,w,h])=>{const y=roofAt(ctx.S.roof,d);return {z:dz(d),w,bot:y-.05,top:y+h,e:4};}),{seg:hi?14:8,sub:1,c:CF[0],m:CF[1]});
 if(hi)box(0,1.176,2.722,.170,.040,.012,HOLE,satin);
 // ---- behind the cabin: louvred basins between spine and hips ----
 twin(()=>{lay(bonnet,[[3.340,.500],[3.560,.400],[3.900,.340],[4.200,.330]],[[3.345,.700],[3.560,.735],[3.900,.742],[4.200,.735]],...pit,.006,{n:12,across:7});
  if(close)for(const d of [3.46,3.62,3.78,3.94,4.10])line(bonnet,[[d,m(.46,.36,unit((d-3.4)/.4))],[d+.02,.56],[d+.01,.725]],.0150,...CF,.016);});
 // ---- the tail: all black below the lip; two thin red lines a side, three pipes that breathe upward, a floor like a stair ----
 twin(()=>{lay(stern,[[0,.180],[.500,.182],[.700,.200],[.830,.260]],[[0,.622],[.500,.622],[.700,.612],[.800,.500]],...pit,.009,{n:20,across:10,rim:[.0060,...black]});
  if(close)lay(stern,[[0,.480],[.690,.478]],[[0,.560],[.700,.556]],HOLE,kit.grille,.014,{n:10,across:4});bars(stern,[[[0,.506],[.690,.504]],[[0,.532],[.690,.530]]],.0050,net,.019);
  line(stern,[[.300,.588],[.560,.590],[.720,.580]],hi?.0100:.013,ruby,LIGHT,.024,true);line(stern,[[.560,.384],[.770,.388]],hi?.0090:.012,ruby,LIGHT,.024,true);
  if(close)line(stern,[[0,.440],[.420,.440],[.560,.400],[.790,.330]],.0100,...CF,.020);});
 if(hi){for(const [x,y] of [[-.046,.708],[.046,.708],[0,.655]])drum([x,y,Lq-.040],'z',[[.0005,-.06],[.031,-.06],[.031,.018],[.026,.022],[.0005,-.03]],...silver,close?14:8);lay(stern,[[-.130,.690],[-.050,.612],[.050,.612],[.130,.690]],[[-.128,.700],[-.090,.752],[.090,.752],[.128,.700]],...pit,.004,{n:8,across:4,rim:[.0050,...silver]});
  lay(stern,[[-.150,.340],[.150,.340]],[[-.150,.424],[.150,.424]],[.09,.092,.098],satin,.016,{n:3,across:2});}
 t.tray(.780,4.02,Lq+.050,.124,.024);t.fins([.10,.30,.50,.72],{d0:4.10,d1:Lq+.050,y0:.120,y1:.330,lean:.08});
 // ---- the wing: two posts, a plane that steps up outboard, hanging cheeks ----
 const sec=[[-.5,.1],[-.42,.9],[-.10,1],[.30,.9],[.49,.55],[.5,.1],[.2,-.5],[-.2,-.8],[-.42,-.7],[-.5,.1]],W=.865,yw=x=>1.110+.052*smooth((Math.abs(x)-.300)/.170);
 t.grid(g,range(far?8:close?36:hi?18:12,u=>{const x=m(-W,W,u);return sec.map(([a,b])=>[x,yw(x)+.055*(a+.5)+.013*b,dz(4.330+.440*a)]);}),paint,PAINT,true);
 twin(()=>{g.plateX(W,[[4.000,.955],[4.030,.925],[4.400,.925],[4.440,.985],[4.560,1.210],[4.545,1.232],[4.300,1.215],[4.120,1.150]].map(([d,y])=>[dz(d),y]),.018,paint,PAINT);
  if(!far)rod([[.400,.780,4.060],[.405,.960,4.110],[.405,1.115,4.240]],.030,paint,PAINT,close?10:6);else rod([[.40,.78,4.06],[.40,1.12,4.24]],.03,paint,PAINT,4);});
 t.mirrorAt([1.700,.985,.812],[1.600,.840,.742],{w:.175,h:.050,r:.018,long:.120});
 if(far)return;t.cowl(.016);t.under([],3.95);t.wipe();void chrome;void tint;void screen;
},true);

// ---------------------------------------------------------------- F1 GTR, the short tail of 1995
const F1={L:4.315,front:.975,wb:2.720},Lf=F1.L;
// the door of the F1 is folded: a hollow that opens towards the engine, between a crease that climbs to the hip and one under it
const upF=line3([[1.40,.700],[1.70,.660],[2.10,.655],[2.80,.700],[3.10,.720]]),loF=line3([[1.30,.640],[1.58,.420],[2.05,.240],[2.60,.320],[3.10,.430],[3.40,.480]]);
const rollF=flank({c:curve([[.4,.520],[.975,.640],[1.6,.690],[2.6,.740],[3.7,.760],[4.3,.660]]),soft:()=>1.0,roll:.050,tuck:.045,add:(d,y)=>{const k=smooth((d-1.40)/.42)*(1-smooth((d-2.75)/.55)),a=loF(d),b=upF(d);return -k*.050*smooth((y-a+.01)/.07)*(1-smooth((y-b+.05)/.09));},lip:.015});
export const f1gtrShape=fit({...shell,front:F1.front,length:Lf,sill:.120,fairing:.085,crisp:.007,columns:18,fan:30,well:.56,clearance:.044,
 shoulderAt(d){const e=1-smooth(d/.45),b=smooth((d-3.85)/.40),k=smooth((d-1.3)/.4)*(1-smooth((d-2.6)/.6));return [.140-.075*e-.030*k-.050*b,.095-.055*e-.025*k-.035*b];},arches:[[.352,.012,0,1],[.384,.012,0,1]],
 body:[[0,.318,.318,.670],[.05,.360,.362,.740],[.12,.396,.404,.796],[.22,.438,.470,.848],[.36,.488,.545,.892],[.50,.532,.608,.918],[.66,.578,.668,.934],[.82,.620,.708,.940],[.975,.660,.730,.940],[1.15,.694,.732,.944],[1.38,.722,.722,.940],[1.75,.752,.742,.914],[2.15,.782,.774,.912],[2.55,.812,.806,.918],[2.95,.842,.836,.930],[3.35,.868,.864,.944],[3.695,.878,.876,.948],[3.95,.876,.872,.940],[4.12,.866,.860,.908],[4.24,.852,.846,.850],[4.315,.842,.834,.770]],
 nose:[[.120,.050],[.180,.018],[.250,.006],[.300,0],[.318,.004]],tail:[[.260,.130],[.320,.055],[.440,.012],[.580,0],[.612,.020],[.640,.056],[.780,.072],[.835,.040]],sweep:[.310,.070],
 roof:[[.94,.706],[1.12,.776],[1.32,.852],[1.58,.958],[1.85,1.058],[2.05,1.104],[2.28,1.128],[2.50,1.126],[2.72,1.104],[3.00,1.052],[3.30,.988],[3.55,.930]],
 cabin:{a:.840,b:1.850,c:2.500,d:3.680,base:.725,roof:.510,door:2.560,quarter:2.660,pillarless:true,closed:true,solo:true,heel:.892,crown:.034,round:.10,pull:[.470,.110,0,0],blend:.18,margin:[.950,.62],trim:.012,header:.045,frit:.90,
  plan:d=>.026*smooth((1.30-d)/.3)+.030*smooth((d-2.7)/.8),
  outline:[[1.560,.748,.756],[1.690,.756,.846],[1.810,.762,.912],[1.980,.774,.986],[2.140,.786,1.026],[2.380,.804,1.034],[2.600,.822,.998],[2.850,.844,.938],[3.030,.860,.896],[3.090,.866,.876]]},
 seat:2.080,eye:.20,central:.30,dash:[.90,.16,.08],trimming:['#9da0a1','#626568',true],
 cuts:(d,y1,y0,hero)=>{const s=Math.max(y0+(y1-y0)*.16,Math.min(y1-(y1-y0)*.46,loF(d))),b=Math.max(s+.05,Math.min(y1-.05,upF(d))),r=(a,c,n)=>Array.from({length:n},(_,i)=>mix(a,c,i/n));return [...r(y1,b,hero?4:2),...r(b,s,hero?6:3),...r(s,y0,hero?4:2),y0];},
 bonnet(d,x,{yc,yh,w}){
  if(d<1.6){const k=smooth((1.5-d)/.4)*smooth((d-.10)/.3);return mix(yc,yh,smooth((x-.330)/.260))+k*.010*(1-smooth((x-.30)/.03));}
  return mix(yc,yh,smooth((x-.560)/.300));},
 sideWidth:(d,y,o)=>rollF(d,y,o),hem:hemOf(Lf,.120,.120,.255),floor:d=>d>3.75?mix(.120,.240,smooth((d-3.75)/.4)):.120,
},[.321,.350])(F1.wb);

// the road car of 1992: the same shell, a hand narrower in the lip, its deck a little lower at the end
export const f1roadShape={...f1gtrShape,body:f1gtrShape.body.map(([d,y,h,w])=>[d,y,h,w*.968]),arches:[[.356,.012,0,1],[.394,.010,0,1]],central:undefined,cabin:{...f1gtrShape.cabin,solo:false},trimming:['#d39942','#a87530']};
// lip: the colour of the splitter; road: the road car, with no wing, no gills, amber lamps under the eyes and a smooth roof
export const f1gtr=({lip,road}={})=>dress(t=>{
 const {ctx,hi,close,far,prow,stern,nose,side,line,twin,joint,silver,satin,gloss,bonnet,ruby,LIGHT,chrome,LENS,disc,paint,PAINT,g,range,screen,black,CF,lay,wing,oval,board,bars,back,kit,tint,shut,seal,drum,rod,dz,box}=t,net=[[.050,.052,.058],kit.grille],pit=[[.020,.021,.024],gloss],red=road?[paint,PAINT]:lip?[kit.lin(lip),gloss]:CF;
 // ---- a letter box at each side under the nose, a small one between, a thin splitter ----
 twin(()=>{lay(prow,[[.380,.138],[.560,.142],[.735,.158]],[[.372,.292],[.560,.292],[.742,.284]],HOLE,kit.grille,.010,{n:10,across:6,rim:[.0065,...black]});
  bars(prow,[[[.385,.190],[.735,.200]],[[.380,.240],[.740,.244]]],.0050,net,.017);if(close)lay(prow,[[.255,.150],[.292,.150]],[[.255,.292],[.292,.292]],HOLE,satin,.008,{n:2,across:3});
  board(prow,0,1.10,road?[[.144,.002],[.134,.012],[.124,.016],[.112,.010],[.114,-.05]]:[[.140,.002],[.130,.050],[.120,.074],[.106,.072],[.110,-.05]],red,.10,far?4:close?22:9);
  if(close){line(prow,[[0,.322],[.560,.318],[.760,.306]],.0050,shut,seal,.004);lay(prow,[[.390,.346],[.660,.352]],[[.392,.376],[.655,.384]],...pit,.010,{n:6,across:2,rim:[.0045,...black]});line(prow,[[.420,.361],[.620,.367]],road?.0130:.0100,road?[.90,.38,.04]:clearGlass,LENS,.018);}
  // the eyes: glass that lies back on the wing over two round lamps
  const W=(u,v,l)=>wing(u,v,l);
  lay(W,[[.262,.440],[.400,.460],[.556,.488]],[[.312,.660],[.420,.790],[.566,.820]],...pit,.010,{n:12,across:9,rim:[.0065,...black]});
  for(const [d,x,r] of [[.420,.555,.062],[.462,.700,.062]])oval(W,d,x,r*1.15,r,.2,.016,close?[[1,.80,.006,...chrome],[.80,.0005,.002,clearGlass,LENS]]:[[1,.0005,.006,clearGlass,LENS]]);
  // gills on the wing
  if(close&&!road)for(const d of [.860,.920,.980,1.040])line(W,[[d,.660],[d+.004,.740],[d,.815]],.0150,HOLE,satin,.005);});
 if(close&&!road)lay(prow,[[-.160,.196],[.160,.196]],[[-.160,.284],[.160,.284]],HOLE,kit.grille,.008,{n:5,across:4,rim:[.0055,...black]});
 // ---- the lid: a sunken tray with two nostrils ----
 if(!far){twin(()=>{joint(bonnet,[[.270,0],[.275,.150],[.310,.215],[.760,.310],[.830,.312]],.0050);lay(bonnet,[[.370,.055],[.480,.050],[.600,.120]],[[.360,.170],[.480,.190],[.610,.205]],HOLE,kit.grille,.008,{n:6,across:3,rim:[.0055,...black]});});
  lay(bonnet,[[.640,-.250],[.790,-.285]],[[.640,.250],[.790,.285]],...pit,.006,{n:4,across:6});}
 // ---- the doors: a long cut from the wing to the sill, creases, the low duct ahead of the rear wheel ----
 joint(side,[[1.300,.735],[1.420,.590],[1.700,.400],[2.010,.260],[2.070,.150]],.0050);joint(side,[[2.070,.200],[2.500,.500],[2.690,.660],[2.710,.740],[2.660,.815]],.0050);
 twin(()=>{lay(side,[[2.800,.196],[2.930,.196],[3.060,.200]],[[2.810,.206],[2.940,.250],[3.070,.286]],HOLE,kit.grille,.008,{n:7,across:4,rim:[.0055,...black]});
  if(close){line(side,[[1.640,.350],[1.720,.386],[2.300,.480],[3.060,.590]],.0055,tint(paint,.55),PAINT,.005);oval(side,2.760,.775,.022,.022,0,.003,[[1,.62,.004,...black],[.62,.0005,.007,tint(paint,.7),PAINT]]);}
  if(hi||!road)board(side,1.350,3.300,[[.160,.002],[.150,.014],[.134,.018],[.120,.014],[.124,-.04]],road?[paint,PAINT]:black,.05);
  if(road&&hi){line(side,[[1.300,.560],[1.345,.566]],.0140,[.90,.38,.04],LENS,.007);line(side,[[2.480,.792],[2.560,.800]],.0085,...silver,.008);}});
 // ---- glass: a post that leans forward; two panes over the engine with a painted spine between them, the mouth of the snorkel over the screen ----
 t.hips(3.110);t.paneEdge(.0115,black);t.post(2.690,.836,2.450,.034);
 twin(()=>{const f=t.onBack();lay((v,u,l)=>f(u,v,l),[[.060,.370],[.400,.360],[.740,.330]],[[.070,.900],[.400,.880],[.700,.800]],[.045,.048,.054],LENS,.006,{n:12,across:6,rim:[.0065,...black]});
  if(close)for(const v of [.20,.36,.52])g.tube(range(4,q=>f(mix(.40,.86,q),v+.02*q,.011)),.0075,.0060,{sides:4,c:DARK,m:satin});});
 if(!far){g.loft((road?[[1.880,.120,.006],[1.905,.160,.030],[2.020,.170,.034],[2.300,.164,.022],[2.700,.150,.014],[3.200,.140,.010],[3.660,.130,-.034]]:[[1.900,.110,.010],[1.925,.150,.044],[2.050,.164,.052],[2.300,.164,.044],[2.700,.158,.036],[3.200,.150,.026],[3.660,.130,-.030]]).map(([d,w,h])=>({z:dz(d),w,bot:roofAt(ctx.S.roof,d)-.05,top:roofAt(ctx.S.roof,d)+.020+h,e:4})),{seg:close?14:8,sub:1,c:paint,m:PAINT});
  g.loft((road?[[1.892,.130,.012],[1.898,.142,.022]]:[[1.912,.120,.020],[1.918,.132,.032]]).map(([d,w,h])=>({z:dz(d),w,bot:roofAt(ctx.S.roof,d)+.012,top:roofAt(ctx.S.roof,d)+.016+h,e:5})),{seg:close?12:8,sub:1,c:HOLE,m:satin});}
 // ---- the deck: slots either side of the spine ----
 if(close)twin(()=>{for(const x of [.270,.360])lay(bonnet,[[3.720,x-.022],[3.980,x-.022]],[[3.720,x+.022],[3.980,x+.022]],HOLE,kit.grille,.005,{n:3,across:2});});
 // ---- the tail: a black band under the lip, two round lamps at each end of it, a box of a diffuser with four pipes over it ----
 lay(stern,[[-.735,.690],[-.690,.632],[.690,.632],[.735,.690]],[[-.735,.720],[-.690,.796],[.690,.796],[.735,.720]],...pit,.010,{n:22,across:5,rim:[.0065,...black]});
 if(close)lay(stern,[[-.400,.652],[.400,.652]],[[-.400,.776],[.400,.776]],HOLE,kit.grille,.016,{n:8,across:3});if(close)for(const y of [.675,.700,.725,.752])line(stern,[[-.395,y],[.395,y]],.0060,...net,.022);
 twin(()=>{for(const x of [.505,.655])disc(stern,x,.714,.012,!hi?[[.062,.0005,.012,ruby,LIGHT]]:[[.069,.060,.004,...black],[.060,.054,.016,...chrome],[.054,.024,.010,ruby,LIGHT],[.024,.0005,.016,[.95,.20,.12],LIGHT]]);
  lay(stern,[[0,.262],[.480,.262]],[[0,.440],[.470,.440]],...pit,.010,{n:8,across:5,rim:[.0060,...black]});
  if(close)joint(stern,[[.500,.440],[.720,.420],[.790,.560],[.780,.800]],.0045);});
 if(!far){for(const x of [-.140,-.047,.047,.140])drum([x,.362,Lf-.030],'z',[[.0005,-.08],[.034,-.08],[.034,.020],[.028,.024],[.0005,-.04]],...silver,close?14:8);}
 if(!road)t.tray(.500,3.980,Lf-.060,.150,.022);if(!road)t.fins([.10,.29,.485],{d0:3.960,d1:Lf-.050,y0:.146,y1:.330,lean:.04});
 // ---- the wing across the tail, on two plates ----
 if(road){if(hi)t.board(stern,0,.700,[[.838,.002],[.850,.030],[.858,.050],[.846,.052],[.828,.004]],[paint,PAINT],.30);}
 else{t.blade({d:4.140,y:1.052,w:.800,ch:.265,lift:.050,th:.026,c:[paint,PAINT],tips:[[paint,PAINT],-.085,.092,.280]});
 twin(()=>{if(!far)g.plateX(.395,[[4.030,.840],[4.170,.840],[4.200,1.062],[4.090,1.050]].map(([d,y])=>[dz(d),y]),.024,paint,PAINT);});}
 t.mirrorAt([1.460,.925,.806],[1.360,.820,.735],{w:.140,h:.062,r:.022,long:.110,e:3.4});
 if(far)return;t.cowl(.016);t.under([],3.80);t.wipe();void chrome;void rod;void box;void nose;void back;void screen;
},true);
