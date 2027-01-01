// Two cars from Ingolstadt on bodies of their own: the short Sport quattro of 1984 and the RS2 Avant of 1994. Drawn from measurements of the cars seen
// square from the side and from photographs of the castings; no scans, no third-party meshes. Each is a function of the kit t of roadmid.js, for a car
// that keeps the wheels and the paint of its edition.
import {dress,shell,fit,flank,hemOf,curve,mix,unit,smooth,bump,HOLE} from './roadmid.js?v=1';
import {settle,straight,rowsTo,post,handle,mirror,skirt,cowl,apron,deckWing} from './roadmodern.js?v=1';
import {chin,flare} from './roadnissan.js?v=1';

const WHITE=[.92,.94,.97];
// Four rings in a row on a face, linked as they overlap.
const rings=(t,f,y,r,c,l=.016)=>{if(t.hi)for(let i=0;i<4;i++){const x=(i-1.5)*r*1.52;t.line(f,t.range(t.close?22:14,u=>[x+r*Math.cos(u*2*Math.PI),y+r*Math.sin(u*2*Math.PI)]),r*.20,...c,l);}};

// ==== Sport quattro, 1984: the coupe cut short behind the doors, an upright screen, one square lamp at each end of a slatted grille, a painted bumper full of
// slots over a deep black lip, square blisters over the wheels, a small pane behind the door that leans with the tailgate, a wing on the end of the lid ====
export const SQ={L:4.180,front:.860,wb:2.350};
const blister=(d,y,a,L,R,h,top)=>h*smooth((d-a+L)/.34)*smooth((a+R-d)/.40)*(1-smooth((y-top)/.060));
const rollQ=flank({c:()=>.640,soft:()=>.80,roll:.036,tuck:.036,add:(d,y)=>Math.max(blister(d,y,.860,.86,.80,.016,.690),blister(d,y,3.210,.78,1.20,.016,.706)),lip:.004});
export const sportShape=fit(settle(straight({...shell,front:SQ.front,length:SQ.L,sill:.215,fairing:.045,crisp:.006,columns:15,fan:28,well:.56,
 stations:hero=>hero?[.18,.24,1.44,1.50,2.58,2.64]:[.20,1.47,2.61],
 shoulderAt(d){const b=smooth((d-1.4)/1);return [.075-.010*b,.060-.004*b];},arches:[[.384,.004,0,1],[.384,.004,0,1]],
 body:[[0,.752,.742,.764],[.031,.772,.758,.785],[.083,.798,.776,.804],[.207,.836,.810,.834],[.414,.878,.844,.866],[.860,.926,.882,.898],[1.143,.950,.900,.884],[1.385,.962,.908,.846],[1.888,.960,.912,.838],[2.531,.956,.920,.840],[3.210,.970,.940,.904],[3.524,.990,.958,.902],[3.730,.992,.962,.890],[3.953,.982,.956,.862],[4.091,.966,.942,.834],[4.151,.940,.920,.812],[4.180,.915,.900,.796]],
 nose:[[.190,.110],[.260,.058],[.350,.038],[.440,.010],[.560,0],[.590,.024],[.640,.026],[.740,.050],[.752,.060]],tail:[[.280,.150],[.350,.066],[.430,.010],[.560,0],[.610,.034],[.750,.050],[.900,.086]],sweep:[.080,.080],bow:[.030,.030],
 roof:[[1.460,.988],[1.524,1.032],[1.610,1.105],[1.696,1.183],[1.781,1.257],[1.867,1.318],[1.942,1.350],[2.034,1.371],[2.210,1.378],[2.424,1.381],[2.638,1.380],[2.799,1.377],[2.935,1.371],[3.045,1.348],[3.174,1.308],[3.310,1.247],[3.438,1.178],[3.567,1.102],[3.662,1.045],[3.713,1.019]],
 cabin:{a:1.385,b:1.942,c:2.949,d:3.739,base:.735,roof:.560,door:2.531,quarter:3.284,waist:true,crown:.034,round:.060,pull:[.110,.040,0,-.05],blend:.18,margin:[.940,.880],rearTaper:[1,.900],trim:.012,header:.040,frit:1.020,
  outline:[[1.567,.924,.936],[1.653,.924,1.012],[1.749,.924,1.115],[1.835,.924,1.213],[1.921,.924,1.271],[2.081,.924,1.289],[2.488,.926,1.298],[2.788,.930,1.292],[2.874,.932,1.259],[2.992,.934,1.147],[3.109,.937,1.043],[3.224,.942,.976],[3.258,.946,.958]]},
 seat:2.300,trimming:['#17181d','#212229',true],cuts:rowsTo(.720,[7,9]),
 bonnet(d,x,{yc,yh}){const k=smooth((d-.10)/.35)*(1-smooth((d-1.31)/.10));return mix(yc,yh,smooth((x-.44)/.34))+k*.012*(1-smooth((x-.430)/.040));},
 sideWidth:(d,y,q)=>rollQ(d,y,q),hem:hemOf(SQ.L,.225,.190,.290),floor:d=>d<.45?.205:d>3.7?mix(.215,.280,smooth((d-3.7)/.4)):.215,
})),[.339,.339])(SQ.wb);
export const sportQuattro=dress(t=>{
 const {ctx,kit,hi,close,far,prow,stern,side,line,twin,joint,under,bonnet,chrome,silver,paint,PAINT,shut,drum,lay,black,ruby,LENS,LIGHT,satin,gloss,g,box,dz}=t,L=SQ.L,own=[paint,PAINT],alloy=[[.80,.81,.82],kit.METAL];
 // ---- the face: a black band with fine slats, a square lamp at each end of it, four rings ----
 twin(()=>{lay(prow,[[0,.622],[.796,.622]],[[0,.744],[.786,.742]],...black,.006,{n:12,across:4});
  if(hi)for(let j=0;j<5;j++)line(prow,[[0,.636+j*.0235],[.560,.636+j*.0235]],.0080,[.060,.062,.068],satin,.016);
  lay(prow,[[.578,.632],[.782,.632]],[[.578,.736],[.776,.734]],...silver,.014,{n:5,across:3});lay(prow,[[.590,.642],[.772,.642]],[[.590,.726],[.766,.724]],[.74,.77,.80],LENS,.020,{n:5,across:3});
  if(close)for(let j=0;j<8;j++)line(prow,[[.606+j*.021,.646],[.605+j*.021,.722]],.0030,[.50,.52,.55],LENS,.023);if(hi)line(prow,[[.680,.642],[.679,.726]],.0050,...silver,.024);});
 rings(t,prow,.684,.040,alloy,.022);
 // ---- the bumper in the car's colour: a row of three slots, a row of two narrow ones under it, amber at the corners; the black lip ----
 chin(t,prow,1.04,[[.588,.002],[.580,.020],[.560,.026],[.462,.026],[.450,.004]],own,.05);
 const slot=(a,b,y0,y1)=>twin(()=>lay(prow,[[a,y0],[b,y0]],[[a,y1],[b,y1]],...black,.030,{n:7,across:3,rim:hi?[.0060,...silver]:null}));
 for(const [a,b] of [[.018,.222],[.262,.640]]){slot(a,b,.484,.552);if(hi)twin(()=>{for(let j=0;j<2;j++)line(prow,[[a+.010,.508+j*.022],[b-.010,.508+j*.022]],.0050,[.12,.125,.13],satin,.034);});}
 twin(()=>{lay(prow,[[.676,.488],[.770,.490]],[[.676,.550],[.770,.550]],[.90,.40,.05],LENS,.030,{n:4,across:3,rim:hi?[.0050,...black]:null});
  for(const [a,b] of [[.018,.222],[.262,.660]])lay(prow,[[a,.372],[b,.374]],[[a,.420],[b,.420]],...black,.008,{n:7,across:2,rim:hi?[.0055,...silver]:null});});
 chin(t,prow,1.12,[[.346,.004],[.336,.034],[.240,.052],[.200,.084],[.160,.094],[.146,.076],[.150,-.04]],[[.012,.013,.015],gloss],.05);
 if(!far){joint(bonnet,[[.062,0],[.068,.640]],.0044);joint(bonnet,[[.083,.660],[.622,.690],[1.333,.700]],.0044);
  // slots along one flank of the lid, by the screen
  if(hi)twin(()=>{for(let j=0;j<5;j++)line(bonnet,[[1.060+j*.046,.520],[1.090+j*.046,.660]],.0120,...black,.004);});}
 // ---- the side: a crease low on the shoulder, the blisters' upper edge, a short door, the sill ----
 joint(side,[[1.535,.906],[1.492,.780],[1.492,.440],[1.535,.300]],.0052);joint(side,[[2.574,.918],[2.587,.700],[2.552,.300]],.0052);joint(side,[[1.535,.300],[2.552,.300]],.0052);
 handle(t,2.360,2.530,.800,{h:.017,c:black,l:.010});if(hi)twin(()=>line(side,[[2.366,.806],[2.520,.806]],.0070,...silver,.018));
 skirt(t,1.270,2.790,[[.300,.002],[.286,.018],[.230,.026],[.206,.022],[.210,-.05]],[t.ink,satin]);
 post(t,[2.575,2.562],.060,own);if(hi){post(t,[2.537,2.528],.012,black);post(t,[2.613,2.600],.012,black);}t.paneEdge(.0110,black,.005);
 if(hi)twin(()=>{for(let j=0;j<2;j++)line(side,[[3.350,.888+j*.014],[3.700,.892+j*.014]],.0060,...black,.004);});
 // ---- the tail: lamps of red under amber at the corners, a dark panel with the plate between them, the painted bumper, a black apron with two pipes ----
 twin(()=>{lay(stern,[[0,.632],[.780,.632]],[[0,.792],[.772,.790]],...black,.006,{n:12,across:4});
  lay(stern,[[.448,.640],[.774,.640]],[[.448,.704],[.774,.704]],ruby,LIGHT,.014,{n:6,across:3});lay(stern,[[.500,.710],[.772,.710]],[[.500,.784],[.768,.782]],[.92,.42,.06],LENS,.014,{n:6,across:3});lay(stern,[[.448,.710],[.494,.710]],[[.448,.784],[.494,.784]],WHITE,LENS,.014,{n:2,across:3});
  if(hi)for(const x of [.560,.665])line(stern,[[x,.642],[x,.782]],.0060,...black,.018);
  line(stern,[[0,.640],[.440,.640]],.018,ruby,LIGHT,.012);
  lay(stern,[[0,.236],[.330,.236]],[[0,.324],[.330,.324]],...black,.014,{n:4,across:3});});
 lay(stern,[[-.230,.664],[.230,.664]],[[-.230,.772],[.230,.772]],t.tint(paint,.5),gloss,.012,{n:4,across:3,rim:hi?[.0060,...black]:null});
 chin(t,stern,1.02,[[.590,.002],[.582,.020],[.560,.026],[.420,.026],[.406,.004]],own,.05);if(hi)twin(()=>line(stern,[[0,.500],[.800,.500]],.0100,...black,.028));
 if(hi)twin(()=>drum([.150,.290,L-.070],'z',[[.0005,-.14],[.036,-.14],[.036,.030],[.031,.034],[.029,-.05],[.0005,-.05]],...chrome,close?16:9));
 joint(stern,[[0,.812],[.560,.812],[.690,.830]],.0044);
 // ---- the wing: a flat plane between two fins that grow out of the corners of the lid ----
 deckWing(t,{d:3.830,y:1.090,w:.730,chord:.235,rake:.036,thick:.030,feet:[.660,3.830,.180,.030],c:own,foot:own});
 if(!far)twin(()=>{const x=.732;for(const s of [0,1])t.grid(g,[[[3.700,.965],[3.780,1.026],[3.840,1.098],[4.085,1.132]],[[3.700,.930],[3.800,.930],[3.900,.930],[4.090,.930]]].map(r=>r.map(([d,y])=>[x+s*.034-.004*(1-s)*0,y,dz(d)])),paint,PAINT,s===0);
  t.grid(g,[0,1].map(s=>[[3.700,.965],[3.780,1.026],[3.840,1.098],[4.085,1.132],[4.090,.930]].map(([d,y])=>[x+s*.034,y,dz(d)])),paint,PAINT,true);});
 mirror(t,1.640,.965,1.000,{h:.056,w:.130,c:own});if(far)return;cowl(t);under([],3.8);t.wipe();void box;void shut;
});

// ==== RS2 Avant, 1994: the round-edged nose of the 80 with a small shield of a grille, three big openings in the bumper, a long flat roof with rails that ends
// in a lip over a raked tailgate, three panes a side with leaning posts, a red band of light right across the tail ====
export const RS={L:4.510,front:.880,wb:2.597};
const rollS=flank({c:curve([[.3,.620],[1.4,.640],[3.4,.660],[4.5,.640]]),soft:()=>.90,roll:.044,tuck:.040,add:(d,y)=>-.008*bump(d-2.2,1.0)*bump(y-.52,.10)+.010*bump(y-.790,.026),lip:.018});
const archS=flare([.012,.012],.050,.060);
export const rs2Shape=fit(settle(straight({...shell,front:RS.front,length:RS.L,sill:.185,fairing:.060,crisp:.007,columns:15,fan:30,well:.56,
 shoulderAt(d){const e=1-smooth(d/.4),b=smooth((d-1.4)/1.2);return [.115-.040*e-.030*b,.090-.036*e-.020*b];},arches:[[.350,.006,0,1],[.350,.006,0,1]],
 body:[[0,.690,.680,.716],[.04,.724,.706,.752],[.10,.756,.732,.780],[.20,.790,.764,.804],[.40,.838,.806,.824],[.880,.912,.852,.840],[1.24,.952,.884,.842],[1.70,.950,.894,.842],[2.40,.946,.902,.846],[3.00,.950,.914,.850],[3.477,.958,.926,.852],[3.90,.966,.936,.846],[4.20,.972,.942,.834],[4.36,.958,.930,.818],[4.46,.918,.896,.798],[4.510,.880,.862,.780]],
 nose:[[.180,.070],[.240,.026],[.340,.006],[.460,0],[.530,.004],[.560,.030],[.660,.054],[.690,.066]],tail:[[.250,.140],[.320,.056],[.420,.006],[.540,0],[.610,.010],[.700,.026],[.860,.050]],sweep:[.150,.090],bow:[.110,.050],
 roof:[[1.300,1.000],[1.400,1.054],[1.500,1.110],[1.600,1.170],[1.700,1.234],[1.800,1.288],[1.900,1.316],[2.000,1.330],[2.200,1.341],[2.500,1.349],[2.800,1.351],[3.100,1.347],[3.400,1.338],[3.650,1.324],[3.820,1.304],[3.920,1.268],[4.020,1.196],[4.120,1.118],[4.220,1.044],[4.300,.990]],
 cabin:{a:1.235,b:1.800,c:3.860,d:4.340,base:.735,roof:.575,door:2.420,quarter:4.050,waist:true,crown:.036,round:.080,pull:[.150,.055,0,-.05],blend:.18,margin:[.940,.900],rearTaper:[1,.920],trim:.012,header:.040,frit:1.020,cage:false,
  outline:[[1.440,.914,.926],[1.550,.914,1.012],[1.660,.914,1.100],[1.770,.914,1.186],[1.870,.914,1.236],[2.060,.914,1.258],[2.600,.917,1.266],[3.200,.926,1.260],[3.600,.934,1.244],[3.730,.937,1.206],[3.840,.940,1.110],[3.940,.946,1.020],[3.990,.956,.980]]},
 seat:2.240,trimming:['#1a1b1f','#36383a'],cuts:rowsTo(.720,[7,9]),
 bonnet(d,x,{yc,yh}){const k=smooth((d-.10)/.35)*(1-smooth((d-1.16)/.10));return mix(yc,yh,smooth((x-.32)/.40))+k*.008*(1-smooth((x-mix(.300,.520,unit(d/1.2)))/.045));},
 sideWidth:(d,y,q)=>rollS(d,y,q)+archS(d,y,q),hem:hemOf(RS.L,.190,.175,.260),floor:d=>d<.45?.185:d>3.9?mix(.190,.250,smooth((d-3.9)/.4)):.190,
})),[.315,.315])(RS.wb);
export const rs2=dress(t=>{
 const {ctx,kit,hi,close,far,prow,stern,nose,side,line,twin,joint,under,bonnet,chrome,silver,paint,PAINT,shut,drum,lay,black,ruby,LENS,LIGHT,satin,gloss,g,rod,pane,range}=t,L=RS.L,own=[paint,PAINT],net=[[.028,.029,.032],satin],alloy=[[.80,.81,.82],kit.METAL];
 // ---- the shield between the lamps, four rings in it; broad lamps that wrap the corners ----
 twin(()=>{lay(prow,[[0,.546],[.250,.546]],[[0,.670],[.286,.672]],HOLE,kit.grille,.006,{n:7,across:4});if(hi){line(prow,[[0,.678],[.292,.680],[.254,.538],[0,.538]],.0100,...silver,.010);if(close)for(let j=0;j<4;j++)line(prow,[[0,.566+j*.026],[.262,.566+j*.026]],.0040,...net,.011);}
  lay(nose,[[.330,.548],[.560,.550],[.740,.558]],[[.352,.666],[.560,.668],[.740,.664]],[.030,.032,.036],LENS,.007,{n:12,across:4,rim:[.0060,...black]});
  if(hi){lay(nose,[[.350,.560],[.540,.562]],[[.366,.654],[.540,.656]],[.72,.75,.79],LENS,.013,{n:6,across:3});lay(nose,[[.556,.562],[.660,.564]],[[.556,.656],[.660,.656]],[.80,.83,.86],LENS,.013,{n:4,across:3});lay(nose,[[.676,.566],[.736,.570]],[[.676,.654],[.734,.654]],[.66,.69,.73],LENS,.013,{n:3,across:3});}
  // the bumper: lamps let into its upper edge, a long mouth, a round-ended duct either side of it
  lay(prow,[[.430,.450],[.770,.458]],[[.430,.504],[.770,.506]],[.78,.80,.83],LENS,.010,{n:8,across:3,rim:hi?[.0060,...black]:null});if(hi)lay(prow,[[.650,.456],[.768,.460]],[[.650,.500],[.768,.502]],[.90,.42,.06],LENS,.015,{n:4,across:2});
  lay(prow,[[0,.252],[.340,.254],[.380,.280]],[[0,.386],[.370,.386],[.394,.360]],HOLE,kit.grille,.007,{n:9,across:4,rim:null});if(close)for(let j=0;j<4;j++)line(prow,[[0,.276+j*.028],[.376,.276+j*.028]],.0055,...net,.012);
  lay(prow,[[.450,.276],[.660,.280],[.720,.306]],[[.454,.372],[.670,.374],[.724,.352]],HOLE,satin,.007,{n:7,across:4,rim:hi?[.0070,shut,PAINT]:null});
  lay(side,[[.180,.470],[.480,.474]],[[.180,.496],[.480,.500]],...black,.006,{n:4,across:2});});
 rings(t,prow,.608,.038,alloy,.018);
 if(hi)twin(()=>line(prow,[[0,.524],[.400,.524],[.800,.528]],.0080,...black,.006));
 chin(t,prow,1.10,[[.236,.004],[.220,.044],[.186,.080],[.164,.078],[.168,-.04]],black,.10);
 if(!far){joint(bonnet,[[.070,0],[.076,.330],[.130,.560],[.60,.660],[1.18,.710]],.0046);}
 // ---- the side: four doors, handles in dishes, a black strip along them, a black sill ----
 joint(side,[[1.370,.880],[1.330,.760],[1.330,.440],[1.370,.270]],.0050);joint(side,[[2.400,.898],[2.386,.700],[2.380,.270]],.0050);joint(side,[[3.180,.914],[3.210,.780],[3.130,.600],[3.050,.420],[2.990,.270]],.0050);joint(side,[[1.370,.270],[2.990,.270]],.0050);
 for(const [a,y] of [[2.200,.798],[3.000,.812]]){if(hi)twin(()=>t.blob(side,[[a-.016,y-.034,y+.030],[a+.080,y-.044,y+.036],[a+.176,y-.034,y+.030]],shut,PAINT,.002,{n:8,across:3,r0:.016,r1:.016}));handle(t,a,a+.160,y,{h:.017,c:own,l:.014});}
 if(!far)twin(()=>line(side,[[1.300,.520],[2.200,.522],[3.100,.524]],.0080,shut,PAINT,.004));
 skirt(t,1.270,3.090,[[.262,.002],[.246,.030],[.196,.044],[.168,.038],[.172,-.05]],black);
 t.paneEdge(.0110,black,.005);post(t,[2.400,2.350],.056,black);post(t,[3.200,3.000],.040,black);
 if(hi)twin(()=>t.blob(side,[[3.640,.752,.838],[3.652,.742,.850],[3.756,.742,.850],[3.768,.752,.838]],shut,PAINT,.0015,{n:8,across:3,r0:.012,r1:.012}));if(hi)twin(()=>t.blob(side,[[3.648,.758,.834],[3.658,.750,.842],[3.750,.750,.842],[3.760,.758,.834]],...own,.004,{n:8,across:3,r0:.012,r1:.012}));
 twin(()=>lay(side,[[4.120,.470],[4.440,.468]],[[4.120,.496],[4.440,.494]],...black,.006,{n:4,across:2}));
 // ---- rails along the roof, the lip that carries it on over the glass ----
 if(!far){const top=(d,x)=>{const S=ctx.S,c=S.cabin,v=(d-c.b)/(c.c-c.b),p=t.screen(1,unit(v),x);return [p[0],p[1],p[2]];};
  twin(()=>rod([[2.000,.004],[2.090,.040],[2.250,.052],[2.700,.054],[3.200,.052],[3.500,.040],[3.600,.004]].map(([d,h])=>{const p=top(d,.900);return [p[0],p[1]+h,p[2]-t.dz(0)];}),.0170,...own,close?8:5));}
 {const S=ctx.S,Y=1.306,w=.560,dz=t.dz;g.loft([[3.700,1.000,.004],[3.800,1.030,.022],[3.950,1.060,.026],[4.090,1.050,.020],[4.120,1.030,.008]].map(([d,k,h],i)=>({z:dz(d),w:w*2*k,bot:Y-.004-[0,.004,.010,.012,.010][i]+[.004,0,0,0,0][i],top:Y+h+[.012,.010,.004,.002,.002][i]*1,e:4})),{seg:hi?18:8,sub:1,c:paint,m:PAINT});void S;if(hi)lay((x,y,l)=>[x,y,dz(4.122+l)],[[-.150,1.300],[.150,1.300]],[[-.150,1.314],[.150,1.314]],ruby,LIGHT,.002,{n:3,across:2});}
 // ---- the tail: a band of red from corner to corner, dark in the middle of each lamp; the tailgate; a deep bumper with the plate in it; two pipes ----
 twin(()=>{lay(stern,[[0,.690],[.430,.690],[.790,.694]],[[0,.836],[.430,.836],[.786,.832]],[.055,.010,.014],gloss,.006,{n:12,across:4});
  lay(stern,[[0,.700],[.420,.700]],[[0,.826],[.420,.826]],ruby,LIGHT,.010,{n:6,across:3});lay(stern,[[.444,.702],[.784,.704]],[[.444,.824],[.780,.822]],[.62,.020,.020],LIGHT,.012,{n:7,across:3});
  if(hi){line(stern,[[.450,.762],[.782,.762]],.016,[.055,.010,.014],gloss,.016);line(stern,[[.470,.762],[.600,.762]],.012,WHITE,LENS,.019);for(const x of [.140,.280])line(stern,[[x,.702],[x,.824]],.0040,[.20,.012,.012],gloss,.014);}
  lay(side,[[4.300,.702],[4.440,.706]],[[4.300,.822],[4.440,.818]],[.62,.020,.020],LIGHT,.006,{n:4,across:3});
  if(hi)line(stern,[[0,.590],[.400,.590],[.800,.594]],.0080,...black,.006);});
 lay(stern,[[-.270,.430],[.270,.430]],[[-.270,.556],[.270,.556]],t.tint(paint,.45),PAINT,.005,{n:4,across:3,rim:hi?[.0070,shut,PAINT]:null});
 rings(t,stern,.880,.034,alloy,.010);
 joint(stern,[[0,.614],[.700,.614],[.790,.640]],.0044);
 if(hi)for(const x of [-.560,-.470])drum([x,.262,L-.050],'z',[[.0005,-.14],[.040,-.14],[.040,.040],[.035,.044],[.033,-.05],[.0005,-.05]],...chrome,close?16:9);
 chin(t,stern,1.02,[[.280,.004],[.268,.022],[.246,.026],[.240,-.04]],black,.10);
 mirror(t,1.500,.985,.985,{h:.058,w:.150,c:own});if(far)return;cowl(t);apron(t);under([],4.1);t.wipe();void pane;void range;
});
