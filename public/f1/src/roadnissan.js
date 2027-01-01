// Three cars from Prince and Nissan on bodies of their own: the Fairlady Z of 1971 on wide arches, the two-door Skyline of 1973 with its fast roof and
// the square two-door Skyline of 1977. Drawn from measurements of the cars seen square from the side and from photographs of the castings; no scans,
// no third-party meshes, no badges. Each is a function of the kit t of roadmid.js, for a car that keeps the wheels and the paint of its edition.
import {dress,shell,fit,flank,hemOf,curve,mix,unit,smooth,bump} from './roadmid.js?v=1';
import {lip} from './road100-trim.js?v=1';
import {settle,straight,rowsTo,post,handle,mirror,skirt,cowl} from './roadmodern.js?v=1';

const WHITE=[.92,.94,.97],HOLE=[.006,.007,.008];
// An arch let on over a wheel: h how far it stands out, r how broad it is above the opening, soft over how much it runs out.
export const flare=(h,r=.070,soft=.05,to=.03)=>(d,y,{axles,top})=>{let o=0;axles.forEach(([a,R],k)=>{const q=Math.hypot(d-a,Math.max(0,y-R))-R;o=Math.max(o,(Array.isArray(h)?h[k]:h)*smooth((r+soft-q)/soft)*smooth((top+to-y)/.10));});return o;};
// A beam, a chin or an apron round both corners of a face, out to u1: rows of [height, how far it stands] from its upper to its lower edge.
export const chin=(t,f,u1,rows,c,fade=.12,u0=0)=>{const {g,grid,range,pick,twin,stern}=t;twin(()=>grid(g,range(pick(26,15,9,3),q=>{const u=mix(u0,u1,q),k=smooth((u1+.02-u)/fade);return rows.map(([y,l],i)=>f(u,y,i&&i<rows.length-1?l*k:l));}),...c,f===stern));};
// A round lamp let into a face: a dark well, a bright ring, a clear glass.
export const lamp=(t,f,x,y,r,l=.008,ring=t.chrome)=>t.disc(f,x,y,l,!t.hi?[[r,.0005,.008,[.80,.83,.86],t.LENS]]:[[r*1.20,r*1.04,.002,...ring],[r*1.04,r*.92,.013,...ring],[r*.92,r*.42,.005,[.80,.83,.86],t.LENS],[r*.42,.0005,.013,WHITE,t.LENS]]);
// A round red lamp behind a ring.
export const redLamp=(t,x,y,r,l=.010,ring=t.black)=>t.disc(t.stern,x,y,l,!t.hi?[[r,.0005,.010,t.ruby,t.LIGHT]]:[[r*1.18,r*1.02,.004,...ring],[r*1.02,r*.94,.016,...ring],[r*.94,r*.46,.008,t.ruby,t.LIGHT],[r*.46,r*.40,.018,...ring],[r*.40,.0005,.012,[.86,.10,.06],t.LIGHT]]);

// ==== Fairlady Z, 1971: a bonnet as long as the rest of the car, lamps deep in scoops at its corners, a raked screen, glass that ends in an upward point,
// a tail that falls to a flat dark panel; here with a black chin, one bar of a bumper, round arches let on and a lip that turns up off the hatch ====
export const FAI={L:4.115,front:.830,wb:2.305};
const archZ=flare([.052,.066],.060,.075),rollZ=flank({c:d=>mix(.560,.600,smooth((d-1)/2)),soft:()=>1.15,roll:.058,tuck:.050,add:(d,y)=>.010*bump(y-.655,.030)*smooth((d-.35)/.3)*(1-smooth((d-3.75)/.25)),lip:.008});
export const fairladyShape=fit(settle({...shell,front:FAI.front,length:FAI.L,sill:.205,fairing:.090,crisp:.009,columns:15,fan:28,well:.56,
 shoulderAt(d){const e=1-smooth(d/.45),b=smooth((d-3.5)/.45);return [.130-.045*e-.030*b,.100-.040*e-.030*b];},arches:[[.352,.008,0,1],[.372,.008,0,1]],
 body:[[0,.548,.520,.600],[.04,.580,.556,.668],[.12,.626,.616,.730],[.25,.688,.694,.776],[.45,.752,.764,.804],[.830,.824,.818,.818],[1.20,.852,.828,.814],[1.55,.868,.836,.808],[1.95,.868,.836,.806],[2.50,.864,.840,.808],[2.90,.866,.856,.815],[3.135,.868,.864,.817],[3.45,.864,.852,.808],[3.72,.850,.834,.784],[3.93,.818,.800,.744],[4.05,.792,.774,.708],[4.115,.768,.750,.676]],
 nose:[[.170,.070],[.230,.022],[.320,.006],[.420,.004],[.480,0],[.548,.020]],tail:[[.320,.180],[.390,.090],[.460,.040],[.560,.006],[.640,0],[.700,.014],[.768,.040]],sweep:[.200,.110],bow:[.100,.050],
 roof:[[1.620,.898],[1.720,.942],[1.820,1.008],[1.920,1.078],[2.020,1.146],[2.120,1.194],[2.250,1.219],[2.420,1.227],[2.600,1.221],[2.800,1.196],[3.000,1.150],[3.200,1.090],[3.400,1.022],[3.600,.944],[3.700,.900]],
 cabin:{a:1.560,b:2.110,c:2.920,d:3.760,base:.690,roof:.520,door:2.760,quarter:3.200,waist:true,crown:.046,round:.110,pull:[.170,.060,0,-.05],blend:.20,margin:[.935,.840],rearTaper:[1,.840],trim:.012,header:.040,frit:1.020,
  outline:[[1.900,.852,.862],[2.000,.851,.928],[2.100,.850,1.004],[2.220,.850,1.078],[2.340,.850,1.118],[2.500,.850,1.126],[2.700,.850,1.120],[2.860,.856,1.102],[2.980,.874,1.074],[3.080,.902,1.040],[3.160,.940,1.004],[3.192,.962,.984]]},
 seat:2.420,trimming:['#17171b','#3a303c',true],cuts:rowsTo(.720,[6,9]),
 bonnet(d,x,{yc,yh}){const k=smooth((d-.14)/.40)*(1-smooth((d-1.52)/.10)),u=(x-.565)/.130,v=(d-.150)/.200;return mix(yc,yh,smooth((x-.26)/.40))+k*.018*(1-smooth((x-.230)/.075))-.036*smooth(1.15-Math.hypot(u,v))*smooth(d/.08);},
 sideWidth:(d,y,q)=>rollZ(d,y,q)+archZ(d,y,q),hem:hemOf(FAI.L,.205,.170,.330),floor:d=>d<.45?.180:d>3.4?mix(.200,.320,smooth((d-3.4)/.5)):.200,
}),[.318,.330])(FAI.wb);
export const fairlady=dress(t=>{
 const {ctx,kit,hi,close,far,prow,stern,nose,side,line,twin,joint,under,bonnet,chrome,silver,paint,PAINT,shut,drum,lay,black,ruby,LIGHT,LENS,satin,gloss,g,pane,oval,rod}=t,L=FAI.L,shade=t.tint(paint,.42),bar=[t.lin('#4a3c30'),kit.METAL];
 // ---- the chin: black from wheel to wheel, a long opening in it, a duct at each end; the one bar of the bumper over it ----
 twin(()=>{lay(prow,[[0,.186],[.500,.186],[.860,.196]],[[0,.476],[.500,.474],[.860,.462]],...black,.010,{n:20,across:6});
  lay(prow,[[0,.268],[.420,.268],[.480,.290]],[[0,.366],[.430,.366],[.500,.340]],HOLE,kit.grille,.016,{n:12,across:4,rim:[.0070,...black]});
  lay(prow,[[.600,.290],[.760,.296]],[[.610,.362],[.766,.366]],HOLE,satin,.016,{n:4,across:3,rim:[.0070,...black]});
  if(hi)lay(prow,[[.560,.386],[.700,.388]],[[.564,.414],[.704,.416]],[.90,.40,.05],LENS,.018,{n:4,across:2,rim:[.0045,...black]});});
 chin(t,prow,1.12,[[.206,.004],[.196,.040],[.176,.052],[.160,.040],[.166,-.04]],black);
 chin(t,prow,1.02,[[.534,.004],[.530,.036],[.506,.052],[.478,.050],[.462,.032],[.462,.004]],bar,.10);
 // ---- the lamps at the bottom of their scoops, a painted lid over them ----
 twin(()=>{t.disc(nose,.560,.612,.004,!hi?[[.082,.0005,.008,shade,gloss]]:[[.106,.094,.004,paint,PAINT],[.094,.086,-.006,shade,PAINT],[.086,.080,.006,...silver],[.080,.034,.012,shade,LENS],[.034,.0005,.016,[.60,.06,.10],LENS]]);
  if(!far)line(bonnet,t.dense([[.110,.448],[.240,.462],[.360,.520],[.400,.580],[.330,.670],[.230,.716]],.05),.0050,shut,PAINT,.003,true);});
 if(!far){joint(bonnet,[[.050,0],[.060,.330],[.200,.420],[.420,.470],[1.10,.620],[1.52,.700]],.0044);
  if(hi)twin(()=>{for(let j=0;j<3;j++)line(bonnet,[[1.300+j*.036,.380],[1.300+j*.036,.520]],.0110,...black,.003);});}
 // ---- the side: a tall door, its handle in a dish, a skirt between the arches, a round vent on the pillar ----
 joint(side,[[1.660,.836],[1.640,.740],[1.640,.440],[1.680,.292]],.0050);joint(side,[[2.800,.842],[2.790,.660],[2.745,.440],[2.690,.292]],.0050);joint(side,[[1.680,.292],[2.690,.292]],.0050);
 if(hi)twin(()=>t.blob(side,[[2.545,.640,.692],[2.560,.632,.700],[2.700,.632,.700],[2.716,.640,.692]],shut,PAINT,.002,{n:8,across:3,r0:.014,r1:.014}));handle(t,2.560,2.705,.672,{h:.013,c:chrome,l:.012});
 skirt(t,1.230,2.690,[[.296,.002],[.280,.022],[.224,.034],[.190,.030],[.194,-.05]],[paint,PAINT]);
 post(t,[2.810,2.826],.032,[paint,PAINT]);t.paneEdge(.0110,chrome,.006);
 if(hi)twin(()=>oval((d,y,l)=>{const p=pane(d,y);return [p[0]+l,p[1],p[2]];},3.330,.930,.034,.034,0,.004,[[1,.72,.004,...silver],[.72,.0005,.008,...black]]));
 // ---- the tail: a dark panel, wide lamps with an amber bar in them, a bar below, a pipe ----
 twin(()=>{lay(stern,[[0,.520],[.500,.520],[.655,.530]],[[0,.676],[.500,.676],[.640,.664]],...black,.006,{n:14,across:4});
  lay(stern,[[.270,.540],[.610,.542]],[[.270,.656],[.604,.652]],ruby,LIGHT,.014,{n:8,across:4,rim:hi?[.0060,...silver]:null});
  if(hi){line(stern,[[.274,.598],[.606,.598]],.0060,...black,.020);line(stern,[[.500,.570],[.600,.572]],.026,[.92,.44,.06],LENS,.019);line(stern,[[.500,.546],[.500,.650]],.0060,...black,.020);line(stern,[[.516,.628],[.594,.628]],.020,WHITE,LENS,.019);}
  if(hi)drum([.470,.322,L-.150],'z',[[.0005,-.16],[.038,-.16],[.038,.040],[.033,.044],[.031,-.05],[.0005,-.05]],...chrome,close?18:9);});
 chin(t,stern,.99,[[.492,.004],[.486,.034],[.462,.042],[.438,.034],[.432,.004]],black,.10);
 joint(stern,[[0,.712],[.500,.712],[.610,.720]],.0044);
 lip(3.790,4.060,.690,.120,.012)(ctx,kit);
 mirror(t,1.560,.880,.950,{h:.040,w:.120,c:[paint,PAINT]});if(far)return;cowl(t);under([],3.5);t.wipe();void rod;void g;
});

// ==== Skyline 2000GT-R hardtop, 1973: a flat lid that ends in a sharp edge over a face set back into the wings, four round lamps in it, one long roof that slopes
// to a short tail, a waist that rises over the hind wheels, a side window that ends in a hook, a round badge on a very broad pillar, four round red lamps ====
export const KEN={L:4.460,front:.840,wb:2.610};
const surf=curve([[1.4,.655],[2.4,.665],[3.1,.735],[3.5,.755],[4.46,.700]]),archK=flare([.034,.040],.060,.030),rollK=flank({c:surf,soft:()=>.95,roll:.040,tuck:.046,add:(d,y)=>-.012*smooth((surf(d)-y+.004)/.018)*(1-smooth((surf(d)-y-.05)/.14))*smooth((d-.25)/.3)*(1-smooth((d-4.2)/.2)),lip:.006});
export const kenmeriShape=fit(settle(straight({...shell,front:KEN.front,length:KEN.L,rhd:true,sill:.190,fairing:.050,crisp:.006,columns:15,fan:28,well:.56,
 shoulderAt(d){const b=smooth((d-1.5)/1.2),z=smooth((d-4.0)/.4);return [.060+.045*b-.040*z,.050+.050*b-.045*z];},arches:[[.344,.006,0,1],[.344,.006,0,1]],
 body:[[0,.716,.714,.796],[.03,.732,.729,.806],[.08,.746,.741,.814],[.20,.766,.759,.820],[.50,.802,.791,.828],[.840,.832,.818,.832],[1.20,.856,.838,.834],[1.42,.868,.846,.836],[1.80,.872,.852,.838],[2.30,.878,.862,.842],[2.70,.892,.882,.846],[3.05,.916,.912,.849],[3.45,.934,.932,.848],[3.80,.926,.922,.840],[4.10,.900,.896,.826],[4.32,.876,.872,.808],[4.42,.862,.858,.796],[4.460,.850,.846,.786]],
 nose:[[.150,.110],[.230,.040],[.330,.006],[.420,0],[.470,.012],[.560,.010],[.700,0],[.716,.006]],tail:[[.250,.130],[.330,.060],[.400,.020],[.470,.004],[.560,.010],[.700,.006],[.780,0],[.850,.012]],sweep:[.070,.080],bow:[.030,.030],
 roof:[[1.500,.936],[1.620,1.034],[1.740,1.132],[1.860,1.226],[1.960,1.290],[2.080,1.330],[2.250,1.351],[2.450,1.358],[2.650,1.353],[2.850,1.335],[3.050,1.302],[3.250,1.252],[3.450,1.182],[3.650,1.094],[3.850,1.000],[3.950,.952]],
 cabin:{a:1.420,b:2.010,c:3.240,d:4.000,base:.720,roof:.560,door:2.640,quarter:3.160,waist:true,crown:.040,round:.080,pull:[.150,.050,0,-.06],blend:.18,margin:[.940,.860],rearTaper:[1,.860],trim:.012,header:.040,frit:1.020,
  outline:[[1.690,.870,.882],[1.800,.870,.976],[1.910,.870,1.070],[2.010,.871,1.150],[2.110,.872,1.196],[2.380,.875,1.218],[2.660,.886,1.212],[2.800,.896,1.200],[2.880,.930,1.188],[2.980,1.000,1.168],[3.080,1.072,1.140],[3.140,1.110,1.120]]},
 seat:2.300,trimming:['#1a1c1a','#333635',true],cuts:rowsTo(.700,[6,9]),
 bonnet(d,x,{yc,yh}){const k=smooth((d-.05)/.30)*(1-smooth((d-1.36)/.10)),z=smooth((d-3.9)/.2);return mix(yc,yh,smooth((x-.40)/.36))+k*(.012*bump(x-.235,.026)-.006*(1-smooth((x-.20)/.03)))-.012*z*(1-smooth((x-.55)/.10));},
 sideWidth:(d,y,q)=>rollK(d,y,q)+archK(d,y,q),hem:hemOf(KEN.L,.190,.170,.260),floor:d=>d<.45?.180:d>3.9?mix(.190,.260,smooth((d-3.9)/.4)):.190,
})),[.302,.302])(KEN.wb);
export const kenmeri=dress(t=>{
 const {ctx,kit,hi,close,far,hero,prow,stern,side,line,twin,joint,under,bonnet,chrome,silver,paint,PAINT,shut,drum,lay,black,LENS,LIGHT,satin,gloss,g,pane,oval,grid,range,pick,box,S}=t,L=KEN.L,own=[paint,PAINT],coal=[[.020,.021,.024],satin];
 // ---- the face: black, set back, from wing to wing, a plated frame round it; two lamps at each end in one panel, a fine net between ----
 twin(()=>{lay(prow,[[0,.494],[.740,.494]],[[0,.690],[.740,.690]],...coal,.005,{n:16,across:4});
  lay(prow,[[0,.512],[.335,.512]],[[0,.672],[.335,.672]],HOLE,kit.grille,.010,{n:8,across:4});if(close)for(let j=0;j<6;j++)line(prow,[[0,.526+j*.026],[.330,.526+j*.026]],.0050,...silver,.013);
  if(hi){line(prow,[[0,.700],[.400,.700],[.752,.698],[.760,.640],[.756,.488]],.0150,...chrome,.010);line(prow,[[.350,.508],[.350,.676]],.0080,...black,.014);line(prow,[[.740,.496],[.360,.490],[0,.490]],.0080,...chrome,.008);}
  for(const x of [.448,.630])lamp(t,prow,x,.594,.066,.010);});
 if(hi)lay(prow,[[.118,.592],[.206,.592]],[[.118,.638],[.206,.638]],[.62,.05,.04],gloss,.018,{n:2,across:2});
 // ---- a slim bumper in the car's colour, an air slot and a lip under it, amber lamps ----
 chin(t,prow,1.02,[[.462,.002],[.456,.026],[.430,.034],[.402,.030],[.392,.002]],own,.07);
 twin(()=>{lay(prow,[[0,.268],[.440,.268]],[[0,.350],[.440,.350]],HOLE,satin,.008,{n:8,across:3,rim:null});lay(prow,[[.500,.292],[.660,.294]],[[.500,.346],[.660,.346]],[.88,.40,.05],LENS,.010,{n:4,across:2,rim:hi?[.0060,...black]:null});});
 chin(t,prow,1.02,[[.232,.004],[.216,.054],[.186,.078],[.166,.074],[.170,-.04]],own,.10);
 // ---- the lid between two ridges, louvres before the screen, two catches ----
 if(!far){joint(bonnet,[[.050,0],[.052,.700]],.0050);joint(bonnet,[[.060,.700],[.70,.706],[1.38,.700]],.0044);
  twin(()=>{if(hi){for(let j=0;j<(close?9:4);j++)line(bonnet,[[1.300,.300+j*(close?.038:.090)],[1.372,.300+j*(close?.038:.090)]],close?.0110:.022,...black,.003);oval(bonnet,.300,.560,.030,.022,0,.004,[[1,.0005,.006,...silver]]);}});}
 // ---- the side: a plain door, a flap handle, the badge, amber and red markers, a bright line along the sill ----
 joint(side,[[1.560,.850],[1.530,.760],[1.530,.400],[1.560,.252]],.0050);joint(side,[[2.700,.885],[2.700,.700],[2.690,.252]],.0050);joint(side,[[1.560,.252],[2.690,.252]],.0050);
 if(hi)twin(()=>t.blob(side,[[2.488,.738,.784],[2.500,.732,.790],[2.660,.734,.792],[2.672,.740,.786]],shut,PAINT,.002,{n:8,across:3,r0:.012,r1:.012}));handle(t,2.500,2.660,.774,{h:.012,c:chrome,l:.012});
 post(t,[2.716,2.690],.016,black);t.paneEdge(.0120,chrome,.006);
 if(!far)twin(()=>{oval((d,y,l)=>{const p=pane(d,y);return [p[0]+l,p[1],p[2]];},3.330,1.020,.056,.056,0,.004,!hi?[[1,.0005,.006,...silver]]:[[1,.82,.004,...chrome],[.82,.46,.010,...own],[.46,.0005,.016,...own]]);
  lay(side,[[.175,.560],[.300,.562]],[[.175,.600],[.300,.602]],[.88,.40,.05],LENS,.008,{n:3,across:2,rim:hi?[.0055,...silver]:null});lay(side,[[4.300,.600],[4.400,.598]],[[4.300,.640],[4.400,.638]],[.70,.05,.04],LENS,.008,{n:3,across:2,rim:hi?[.0055,...silver]:null});
  line(side,[[1.300,.206],[2.100,.206],[3.000,.206]],.0100,...chrome,.006);
  // the arches are plates let on with screws
  if(hi)ctx.axles.forEach(([a,r])=>{const R=r+.078,q=n=>range(n,u=>{const e=Math.PI*mix(.04,.96,u);return [a-Math.cos(e)*R,r+Math.sin(e)*R];});line(side,q(close?26:14),.0050,shut,PAINT,.003);if(close)for(let j=0;j<7;j++){const e=Math.PI*mix(.12,.88,j/6),p=[a-Math.cos(e)*(R-.024),r+Math.sin(e)*(R-.024)];oval(side,...p,.010,.010,0,.003,[[1,.0005,.004,...silver]]);}});});
 // ---- the tail: two round lamps a side in a dark panel, a slim bumper, the lip that turns up right across, two pipes ----
 twin(()=>{lay(stern,[[.300,.498],[.735,.498]],[[.300,.714],[.735,.714]],...coal,.005,{n:8,across:4,rim:hi?[.0070,...silver]:null});
  for(const x of [.410,.618])redLamp(t,x,.606,.080,.010,silver);
  });
 chin(t,stern,1.00,[[.462,.002],[.456,.024],[.430,.030],[.402,.026],[.392,.002]],own,.07);
 joint(stern,[[0,.762],[.600,.762],[.680,.800]],.0044);if(hi)twin(()=>lay(stern,[[0,.300],[.500,.300]],[[0,.336],[.500,.336]],...black,.004,{n:5,across:2}));
 lip(4.130,4.430,.770,.100,.012)(ctx,kit);
 if(hi)for(const x of [-.590,-.500])drum([x,.258,L-.050],'z',[[.0005,-.14],[.036,-.14],[.036,.040],[.031,.044],[.029,-.05],[.0005,-.05]],...chrome,close?16:9);
 if(far)return;cowl(t);under([],4.1);t.wipe();void hero;void gloss;void g;void grid;void pick;void box;void S;void LIGHT;void mirror;void skirt;
});

// ==== Skyline two-door, 1977: a square nose with a plated frame round four lamps and a net, bumpers with black ends, a level waist, a flat roof, a side window
// whose hind edge leans back to a cut corner, a broad pillar, a long lid, four round lamps in a plated panel ====
export const JAP={L:4.600,front:.900,wb:2.615};
const foldJ=curve([[.2,.655],[1.5,.680],[3.0,.705],[4.6,.690]]),archJ=flare([.046,.054],.070,.060),rollJ=flank({c:foldJ,soft:()=>.85,roll:.034,tuck:.044,add:(d,y)=>.008*bump(y-foldJ(d),.020)-.010*smooth((foldJ(d)-y)/.02)*(1-smooth((foldJ(d)-y-.06)/.16)),lip:.006});
export const c210Shape=fit(settle(straight({...shell,front:JAP.front,length:JAP.L,sill:.185,fairing:.045,crisp:.006,columns:15,fan:28,well:.56,
 shoulderAt(d){const b=smooth((d-1.6)/1),z=smooth((d-4.2)/.3);return [.055+.020*b-.020*z,.045+.018*b-.018*z];},arches:[[.344,.006,0,1],[.350,.006,0,1]],
 body:[[0,.738,.732,.776],[.03,.752,.744,.790],[.08,.762,.753,.800],[.20,.776,.766,.812],[.50,.800,.788,.822],[.900,.828,.814,.828],[1.25,.850,.834,.830],[1.54,.866,.848,.832],[2.00,.870,.856,.834],[2.60,.876,.866,.838],[3.05,.886,.880,.840],[3.515,.896,.892,.840],[3.86,.896,.892,.834],[4.20,.884,.880,.822],[4.45,.868,.864,.804],[4.56,.854,.850,.790],[4.600,.840,.836,.780]],
 nose:[[.170,.110],[.240,.050],[.330,.012],[.430,.004],[.500,.010],[.600,.004],[.700,0],[.738,.006]],tail:[[.250,.120],[.320,.050],[.400,.012],[.480,.002],[.560,.006],[.700,0],[.790,.004],[.840,.016]],sweep:[.060,.070],bow:[.030,.030],
 roof:[[1.620,.940],[1.740,1.044],[1.860,1.142],[1.970,1.224],[2.070,1.286],[2.190,1.326],[2.400,1.347],[2.650,1.354],[2.850,1.348],[3.000,1.328],[3.120,1.286],[3.300,1.196],[3.500,1.092],[3.700,.990],[3.800,.944]],
 cabin:{a:1.540,b:2.110,c:3.050,d:3.850,base:.725,roof:.565,door:2.740,quarter:3.160,waist:true,crown:.036,round:.070,pull:[.130,.045,0,-.05],blend:.18,margin:[.940,.880],rearTaper:[1,.880],trim:.012,header:.040,frit:1.020,
  outline:[[1.780,.876,.888],[1.880,.876,.974],[1.980,.876,1.060],[2.080,.876,1.142],[2.180,.877,1.194],[2.440,.880,1.214],[2.740,.888,1.212],[2.880,.893,1.204],[2.940,.896,1.178],[3.000,.898,1.110],[3.060,.904,1.040],[3.110,.930,.982],[3.130,.944,.958]]},
 seat:2.420,trimming:['#22242a','#3b3d44',true],cuts:rowsTo(.710,[6,9]),
 bonnet(d,x,{yc,yh}){const k=smooth((d-.05)/.35)*(1-smooth((d-1.46)/.10));return mix(yc,yh,smooth((x-.42)/.36))+k*(.010*(1-smooth((x-mix(.180,.420,unit(d/1.5)))/.035)));},
 sideWidth:(d,y,q)=>rollJ(d,y,q)+archJ(d,y,q),hem:hemOf(JAP.L,.185,.180,.260),floor:d=>d<.45?.190:d>4.0?mix(.185,.250,smooth((d-4.0)/.4)):.185,
})),[.294,.292])(JAP.wb);
export const c210=dress(t=>{
 const {ctx,kit,hi,close,far,prow,stern,side,line,twin,joint,under,bonnet,chrome,silver,paint,PAINT,shut,drum,lay,black,LENS,satin}=t,L=JAP.L,own=[paint,PAINT];
 // ---- the face: a broad plated frame, a net behind upright bars, two round lamps at each end on a pale panel ----
 twin(()=>{lay(prow,[[0,.480],[.768,.480]],[[0,.726],[.768,.722]],...chrome,.010,{n:14,across:4});
  lay(prow,[[0,.510],[.385,.510]],[[0,.694],[.385,.694]],HOLE,kit.grille,.016,{n:8,across:4});if(close){for(let j=0;j<6;j++)line(prow,[[0,.524+j*.031],[.384,.524+j*.031]],.0060,[.13,.135,.14],satin,.020);for(let j=0;j<5;j++)line(prow,[[.036+j*.076,.514],[.036+j*.076,.690]],.0060,[.13,.135,.14],satin,.022);}
  lay(prow,[[.400,.508],[.740,.508]],[[.400,.696],[.740,.694]],[.030,.031,.034],satin,.016,{n:6,across:4});
  for(const x of [.482,.656])lamp(t,prow,x,.602,.068,.018);});
 // ---- the bumper: a plated beam, black at both ends, small amber lamps in it; a black chin with a hollow in the middle ----
 chin(t,prow,.700,[[.446,.006],[.440,.066],[.400,.080],[.352,.074],[.342,.006]],chrome,.004);
 for(const [f,a,h] of [[prow,1.04,0],[stern,1.02,.016]])chin(t,f,a,[[h+.450,.004],[h+.444,.074],[h+.396,.092],[h+.348,.084],[h+.336,.004]],black,.08,.672);
 twin(()=>{if(hi)lay(prow,[[.470,.376],[.560,.376]],[[.470,.420],[.560,.420]],[.88,.36,.05],LENS,.086,{n:3,across:2});});
 twin(()=>{lay(prow,[[0,.190],[.800,.196]],[[0,.342],[.800,.338]],...black,.006,{n:12,across:4});if(hi)lay(prow,[[0,.250],[.200,.250],[.260,.274]],[[0,.320],[.250,.320],[.280,.300]],HOLE,satin,.012,{n:6,across:3});});
 chin(t,prow,1.04,[[.252,.004],[.236,.040],[.200,.056],[.176,.050],[.180,-.04]],black,.10);
 if(!far){joint(bonnet,[[.046,0],[.048,.690]],.0050);joint(bonnet,[[.060,.700],[.80,.706],[1.50,.700]],.0044);if(close)for(const s of [-1,1])for(let j=0;j<3;j++)line(bonnet,[[1.390+j*.030,s*.130],[1.390+j*.030,s*.420]],.0110,...black,.003);}
 // ---- the side: amber at the corner, a long door, a slim pane behind a post, skirts between the arches ----
 joint(side,[[1.640,.858],[1.610,.760],[1.610,.400],[1.640,.262]],.0050);joint(side,[[2.850,.876],[2.856,.720],[2.830,.262]],.0050);joint(side,[[1.640,.262],[2.830,.262]],.0050);
 handle(t,2.660,2.800,.782,{h:.016,c:chrome,l:.010});if(hi)twin(()=>line(side,[[2.668,.772],[2.792,.772]],.0060,...black,.016));
 post(t,[2.820,2.780],.018,black);t.paneEdge(.0130,silver,.006);
 skirt(t,1.330,2.990,[[.262,.002],[.248,.026],[.196,.040],[.168,.036],[.172,-.05]],own);
 twin(()=>{lay(side,[[.090,.598],[.250,.600]],[[.090,.650],[.250,.650]],[.88,.40,.05],LENS,.008,{n:4,across:2,rim:hi?[.0070,...black]:null});});
 // ---- the tail: a plated panel, two round lamps a side, the plate between them; the bumper; a pipe ----
 twin(()=>{lay(stern,[[0,.512],[.745,.512]],[[0,.760],[.738,.758]],...silver,.006,{n:14,across:4});if(hi)line(stern,[[0,.768],[.742,.766],[.754,.640],[.750,.504],[0,.504]],.0090,...chrome,.010);
  for(const x of [.372,.602])redLamp(t,x,.640,.082,.014,t.black);});
 lay(stern,[[-.215,.540],[.215,.540]],[[-.215,.714],[.215,.714]],...black,.012,{n:4,across:3});
 chin(t,stern,.700,[[.462,.006],[.456,.062],[.416,.074],[.368,.068],[.358,.006]],chrome,.004);
 twin(()=>{if(hi)lay(stern,[[.470,.394],[.560,.394]],[[.470,.432],[.560,.432]],[.70,.05,.04],LENS,.080,{n:3,across:2});lay(stern,[[0,.262],[.700,.266]],[[0,.350],[.720,.350]],...black,.005,{n:8,across:3});});
 joint(stern,[[0,.790],[.600,.790],[.690,.812]],.0044);
 if(hi)twin(()=>drum([.460,.272,L-.080],'z',[[.0005,-.14],[.036,-.14],[.036,.040],[.031,.044],[.029,-.05],[.0005,-.05]],...chrome,close?16:9));
 if(far)return;cowl(t);under([],4.2);t.wipe();void shut;
});
