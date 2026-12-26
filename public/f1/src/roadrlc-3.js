// The club's lead sleds on shells of their own (road100-tailor.js): the Ford of 1949, the Mercury of 1951, the Buicks of 1950 and 1951, one as
// a hardtop, one as an estate with a house of wood. From photographs of the castings and of the cars and from published dimensions; no
// scans, no third-party meshes, no marks.
import {lin} from './mesh.js?v=5';
import {donorPack} from './road100-donor.js?v=2';
import {tailor,shell} from './road100-tailor.js?v=1';
import {flank,hemOf,curve} from './road100-sport.js?v=1';
import {dye} from './road100-fine-9.js?v=2';
import {tower10} from './road10b.js?v=2';
import {coupeBay} from './road13.js?v=4';
import {TEN,both,rings,plate,hooded,glassline,post,screens,bar,slats} from './roadrlc-kit.js?v=1';
import {mix,unit,smooth,bump} from './road100-trim.js?v=1';

const SKIRT=[.200,-.350,.34,.66],WHITE=[.86,.85,.81];
// the round lid of such cars, and the deck behind the house
const lidded=(LID,x0,rise=.016)=>(d,x,{yc,yh})=>{const s=smooth((d-.04)/.25),front=1-smooth((d-LID)/.14);return yc+(yh-yc)*smooth((x-x0)/(.90-x0))**1.2+front*s*(rise*(1-smooth((x-.30)/.22))-.010*bump(x-.62,.10));};

// ==== Ford, 1949: straight sides, a round eye in the middle of the mouth, a lamp laid in the end of each hind wing, a cut roof ====
const L49=1.270,E49=d=>mix(.460,.600,unit(d/1.2)),MILL={hole:[.700,1.060],half:.150,K:.70,up:.790,mid:.875,well:false};
const box49=tailor('box49',{wheel:TEN,
 shape:{...shell,front:.620,length:4.640,arches:[[.392,.010,0,1],[.424,.010,0,1]],shoulderAt(d){const e=1-smooth(d/.30),b=smooth((d-3.3)/.9);return [.130-.030*e+.030*b,.110-.040*e+.020*b];},
  body:[[0,.756,.790,.812],[.04,.790,.824,.846],[.16,.834,.862,.880],[.40,.866,.888,.902],[.70,.888,.902,.914],[1.20,.908,.910,.922],[1.70,.916,.908,.924],[2.40,.908,.900,.924],[3.00,.892,.888,.922],[3.50,.870,.872,.916],[3.90,.836,.844,.900],[4.25,.786,.800,.872],[4.50,.730,.750,.832],[4.640,.690,.712,.800]],
  nose:[[.280,.150],[.360,.070],[.440,.028],[.560,.012],[.680,.004],[.760,0],[.790,.010]],tail:[[.310,.150],[.390,.070],[.480,.028],[.580,.012],[.660,0],[.712,.010]],sweep:[.080,.070],
  relief(a,y,dir){return dir<0?-.020+.030*smooth((a-.60)/.14)*smooth((y-.52)/.10):-.014;},
  roof:[[1.400,.976],[1.500,1.070],[1.600,1.150],[1.720,1.216],[1.880,1.256],[2.120,1.282],[2.450,1.292],[2.750,1.284],[2.980,1.250],[3.160,1.190],[3.320,1.104],[3.460,1.000],[3.540,.930]],
  cabin:{a:1.350,b:1.760,c:2.980,d:3.600,base:.770,roof:.610,door:2.420,quarter:3.130,drop:.140,crown:.034,round:.110,blend:.22,margin:[.905,.820],trim:.012,header:.066,pillarless:true,frit:.960,paint:'#0d0d0f'},
  seat:2.220,trimming:['#1c1c20','#d8a81a'],columns:12,bonnet:lidded(1.22,.420),
  sideWidth:flank({c:()=>.640,soft:()=>.75,roll:.024,edge:()=>.3,tuck:.044,add:(d,y)=>.010*smooth((d-3.30)/.40)*bump(y-.655,.045),lip:.014}),hem:hemOf(4.640,.220,.300,.330),floor:d=>d<.44?.290:d>4.05?.320:.212},
 parts:t=>{const {ctx,kit,hi,close,hero,far,prow,stern,side,line,blob,twin,mouth,joint,trim,under,silver,ink,satin,bonnet,range,ruby,LIGHT,chrome,disc,clear,LENS,deep,grille,g,dz,drum,rod,mirror}=t,Q=glassline(t,.066,.770),{P,T,belt}=Q;void rod;
  if(!hero)tower10(kit)(ctx,MILL);
  // ---- the mouth: a bright hood over a bar with a round eye in the middle of it ----
  mouth(prow,[[-.02,.430,.610],[.420,.430,.606],[.560,.446,.588],[.640,.480,.560]],.022,[deep,grille],.008);
  twin(()=>line(prow,[[0,.520],[.300,.520],[.610,.518]],.0200,...chrome,.034));
  {const p=prow(0,.520,0),q=p[2]-dz(0);drum([0,.520,q],'z',[[.104,.010],[.106,-.030],[.092,-.058],[.078,-.062]],...chrome,hero?26:close?18:10);drum([0,.520,q],'z',[[.078,-.056],[.060,-.082],[.030,-.096],[.0005,-.100]],...(hi?silver:chrome),hero?24:close?16:8);}
  twin(()=>{blob(prow,[[.560,.398,.426],[.574,.390,.432],[.700,.392,.430],[.716,.400,.424]],clear,LENS,.010,{n:8,across:3,r0:.01,r1:.01,rim:!hi?null:[.007,...chrome,.012]});});
  hooded(t,.690,.660,.094,.034);bar(t,prow,[.330,.052,.070,.945],u=>[.008*smooth((u-.6)/.3),-.012*smooth((u-.84)/.14),1]);if(hi)twin(()=>blob(prow,[[.260,.284,.400],[.274,.270,.424],[.314,.270,.424],[.328,.284,.400]],...chrome,.076,{n:8,across:5,r0:.02,r1:.02}));
  // ---- the tail: a long lamp at the end of a rib in each wing, the lid, a bumper with two uprights ----
  twin(()=>{blob(stern,[[.560,.640,.672],[.600,.622,.686],[.760,.618,.690],[.800,.634,.676]],...chrome,.008,{n:8,across:3,r0:.02,r1:.02});blob(stern,[[.600,.638,.672],[.620,.632,.680],[.746,.630,.680],[.770,.640,.672]],ruby,LIGHT,.022,{n:8,across:3,r0:.014,r1:.014});
   if(hi)line(side,[[3.960,.655],[4.30,.654],[4.560,.653]],.0130,...chrome,.014);});
  bar(t,stern,[.350,.052,.068,.940],u=>[.008*smooth((u-.6)/.3),-.012*smooth((u-.84)/.14),1]);if(hi)twin(()=>blob(stern,[[.300,.304,.420],[.314,.290,.444],[.354,.290,.444],[.368,.304,.420]],...chrome,.074,{n:8,across:5,r0:.02,r1:.02}));
  if(hi)blob(stern,[[-.110,.494,.548],[-.102,.488,.554],[.102,.488,.554],[.110,.494,.548]],ink,satin,.006,{n:8,across:3,r0:.006,r1:.006,rim:[.007,...chrome,.010]});
  // ---- the flank: one bright spear along the whole of it ----
  trim([[1.050,.470],[1.7,.470],[2.4,.470],[3.10,.468]],.0100,silver,.007);trim([[4.12,.466],[4.50,.464]],.0100,silver,.007);
  joint(side,[[1.500,.900],[1.460,.820],[1.450,.320],[1.476,.274],[2.420,.274],[2.460,.310],[2.470,.700],[2.470,.890]]);under([.40],4.42);mirror(1.500,.940,.990);
  if(hi)twin(()=>drum([side(2.330,.736)[0]+.004,.736,2.330],'x',[[.018,-.01],[.018,.014],[.012,.020],[.0005,.022]],...chrome,close?14:8));
  if(far)return;joint(bonnet,[[.120,0],[.120,.330],[.180,E49(.18)-.02],[.60,E49(.60)],[1.0,E49(1.0)],[L49-.03,E49(1.2)],[L49,.500],[L49+.004,0]],.0050);joint(bonnet,[[3.660,0],[3.660,.480],[3.710,.510],[4.30,.480],[4.560,.400]],.0046);
  twin(()=>joint(stern,[[0,.600],[.360,.600],[.400,.630],[.410,.690]],.0044));slats(t,1.295,.56);
  // ---- the glass: two panes, a broad bright frame round each ----
  twin(()=>{const w=hi?.0100:.018;post(t,Q,2.420,2.400,.036,[lin('#0d0d0f'),t.C(.2,.02,.85)],.004);
   line(P,[[1.500,belt(1.5)],[1.600,mix(belt(1.6),T(1.6),.62)],[1.680,T(1.68)-.010],[1.780,T(1.78)],[2.10,T(2.1)],[2.360,T(2.36)],[2.376,mix(T(2.37),belt(2.37),.5)],[2.380,belt(2.38)],[1.90,belt(1.9)],[1.500,belt(1.5)]],w,...chrome,.010);
   line(P,[[2.460,belt(2.46)],[2.446,mix(T(2.45),belt(2.45),.5)],[2.440,T(2.44)],[2.70,T(2.7)],[2.920,T(2.92)-.004],[3.040,T(3.04)-.030],[3.105,mix(T(3.1),belt(3.1),.45)],[3.110,belt(3.11)+.030],[3.060,belt(3.06)],[2.70,belt(2.7)],[2.460,belt(2.46)]],w,...chrome,.010);});
  screens(t,{back:.82,side:.905});}});

// ==== Mercury, 1951: a high round back, one low arc of glass, a leaf of bright metal from the front wheel to the skirt ====
const L51=1.480,E51=d=>mix(.440,.590,unit(d/1.4)),LEAF=[[1.170,.700],[1.80,.690],[2.60,.668],[3.05,.625],[3.36,.520],[3.560,.380],[3.590,.310],[3.540,.282],[3.00,.276],[2.20,.274],[1.560,.276],[1.470,.330],[1.420,.420],[1.350,.560],[1.260,.640],[1.170,.700]];
const merc=tailor('merc',{wheel:TEN,lid:{LID:L51,EDGE:E51,half:.300,high:.990,lip:9,D:.080,Y:.030,start:.150,shelf:-.080},
 shape:{...shell,front:.930,length:5.230,arches:[[.368,.004,0,1],SKIRT],shoulderAt(d){const e=1-smooth(d/.40),b=smooth((d-3.4)/1.2);return [.190-.040*e+.020*b,.170-.060*e+.010*b];},
  body:[[0,.760,.756,.800],[.04,.806,.806,.846],[.16,.862,.862,.900],[.40,.910,.908,.944],[.90,.954,.946,.978],[1.40,.984,.962,.988],[2.00,.990,.962,.988],[2.70,.980,.952,.988],[3.30,.958,.934,.990],[3.80,.922,.906,.984],[4.25,.866,.862,.962],[4.65,.790,.800,.920],[4.95,.712,.734,.866],[5.12,.660,.684,.824],[5.230,.620,.640,.786]],
  nose:[[.230,.160],[.310,.080],[.400,.034],[.520,.014],[.640,0],[.740,.016]],tail:[[.260,.170],[.340,.090],[.430,.038],[.520,.008],[.580,0],[.640,.020]],sweep:[.110,.120],
  relief(a,y,dir){return dir<0?.006+.040*smooth((a-.58)/.16)*smooth((y-.48)/.12):.014;},
  roof:[[1.620,1.044],[1.740,1.134],[1.860,1.216],[1.990,1.282],[2.160,1.328],[2.400,1.356],[2.700,1.366],[3.000,1.356],[3.300,1.322],[3.560,1.264],[3.800,1.184],[4.020,1.092],[4.220,.996],[4.340,.932]],
  cabin:{a:1.560,b:2.040,c:3.360,d:4.400,base:.760,roof:.590,door:2.960,quarter:3.740,drop:.70,slant:true,crown:.034,round:.130,blend:.28,margin:[.890,.700],trim:.012,header:.082,pillarless:true,frit:1.000},
  seat:2.620,trimming:['#1c1c20','#d8782a'],columns:12,bonnet:lidded(1.42,.340,.020),
  sideWidth:flank({c:d=>.640-.05*smooth((d-3.6)/1.4),soft:()=>.80,roll:.030,edge:()=>.2,tuck:.050,add:(d,y)=>.012*smooth((d-3.05)/.30)*(1-smooth((d-4.9)/.3))*smooth((.70-y)/.20),lip:.012}),hem:hemOf(5.230,.182,.262,.262),floor:d=>d<.50?.240:d>4.7?.250:.176},
 parts:t=>{const {hi,close,far,prow,stern,side,line,blob,twin,mouth,joint,trim,under,silver,ink,satin,bonnet,range,ruby,LIGHT,chrome,deep,grille,g,dz,mirror,crate}=t,Q=glassline(t,.082,.760),{P,T,belt}=Q;void crate;void g;void dz;
  // ---- a wide mouth with fat upright teeth on a bar ----
  mouth(prow,[[-.02,.376,.580],[.340,.376,.576],[.500,.392,.560],[.580,.430,.530]],.026,[deep,grille],.008);if(hi)twin(()=>{for(let j=0;j<(close?6:4);j++){const x=j*(close?.092:.150);blob(prow,[[x-.022,.404,.552],[x-.010,.392,.562],[x+.010,.392,.562],[x+.022,.404,.552]],...chrome,.042,{n:close?8:4,across:close?5:3,r0:.014,r1:.014});}line(prow,[[0,.476],[.30,.476],[.560,.478]],.0140,...chrome,.036);});
  hooded(t,.690,.640,.092,.020);bar(t,prow,[.290,.050,.074,.930],u=>[.010*smooth((u-.6)/.3),-.014*smooth((u-.82)/.14),1]);if(hi)twin(()=>blob(prow,[[.250,.244,.360],[.266,.230,.388],[.306,.230,.388],[.322,.244,.360]],...chrome,.082,{n:8,across:5,r0:.02,r1:.02}));
  // ---- the tail: a tall lamp let into the end of each wing ----
  twin(()=>{blob(stern,[[.640,.440,.560],[.656,.420,.592],[.700,.420,.590],[.716,.440,.556]],...chrome,.006,{n:10,across:4,r0:.03,r1:.03});blob(stern,[[.652,.446,.560],[.664,.434,.578],[.694,.434,.576],[.704,.448,.556]],ruby,LIGHT,.022,{n:10,across:4,r0:.024,r1:.024});});
  bar(t,stern,[.302,.048,.072,.920],u=>[.010*smooth((u-.6)/.3),-.014*smooth((u-.82)/.14),1]);if(hi)twin(()=>blob(stern,[[.300,.256,.366],[.316,.244,.392],[.356,.244,.392],[.372,.256,.366]],...chrome,.080,{n:8,across:5,r0:.02,r1:.02}));
  if(hi)blob(stern,[[-.110,.412,.466],[-.102,.406,.472],[.102,.406,.472],[.110,.412,.466]],ink,satin,.006,{n:8,across:3,r0:.006,r1:.006,rim:[.007,...chrome,.010]});
  // ---- the leaf, its bright edge; the door, the skirt's line ----
  trim(LEAF,.0120,chrome,.010);joint(side,[[1.720,.950],[1.680,.860],[1.670,.260],[1.700,.232],[2.900,.232],[2.930,.260],[2.940,.560],[2.940,.940]]);
  if(hi)joint(side,range(close?14:8,v=>{const a=Math.PI*(1-v);return [3.927+.420*Math.cos(a),.236+.360*Math.sin(a)];}),.0040);
  if(hi)twin(()=>line(side,[[1.36,.216],[3.0,.214],[4.6,.226]],.0090,...chrome,.004));under([.42],4.95);mirror(1.720,.980,1.080);
  if(far)return;joint(bonnet,[[.160,0],[.160,.300],[.220,E51(.22)-.02],[.70,E51(.70)],[1.10,E51(1.1)],[L51-.03,E51(1.4)],[L51,.480],[L51+.004,0]],.0050);joint(bonnet,[[4.420,0],[4.420,.440],[4.470,.470],[4.90,.430],[5.080,.330]],.0046);slats(t,1.510,.54);
  // ---- one low arc of glass parted by a slim post ----
  twin(()=>{const w=hi?.0105:.018,arc=[[1.760,belt(1.76)],[1.860,mix(belt(1.86),T(1.86),.60)],[1.960,T(1.96)-.014],[2.080,T(2.08)],...range(close?7:3,v=>{const d=mix(2.25,3.00,v);return [d,T(d)];}),[3.180,T(3.18)-.010],[3.360,mix(belt(3.36),T(3.36),.80)],[3.520,mix(belt(3.52),T(3.52),.50)],[3.640,mix(belt(3.64),T(3.64),.20)],[3.700,belt(3.70)+.004],[3.30,belt(3.3)],[2.50,belt(2.5)],[1.760,belt(1.76)]];line(P,arc,w,...chrome,.010);
   post(t,Q,2.930,2.900,.014,chrome,.008);});screens(t,{back:.70,side:.890});void silver;}});

// ==== Buick, 1950 and 1951: a waterfall of teeth, ports along the wing, a sweep of bright metal that falls to the skirt, a second wing behind ====
const LB=1.560,EB=d=>mix(.380,.560,unit(d/1.5));
const buick=(name,o)=>tailor(name,{wheel:TEN,lid:{LID:LB,EDGE:EB,half:.280,high:1.010,lip:9,D:.080,Y:.055,start:.150,shelf:-.080},
 shape:{...shell,front:.900,length:5.340,arches:[[.386,.004,0,1],SKIRT],shoulderAt(d){const e=1-smooth(d/.40),b=smooth((d-3.4)/1.0);return [.190-.050*e-.010*b,.160-.060*e-.010*b];},
  body:[[0,.830,.800,.790],[.04,.872,.846,.836],[.16,.926,.900,.892],[.40,.970,.946,.938],[.90,1.010,.980,.976],[1.50,1.036,.990,.986],[2.10,1.036,.984,.986],[2.80,1.022,.966,.988],[3.30,1.004,.950,.994],[3.70,.984,.944,1.000],[4.10,.952,.932,.998],[4.50,.898,.898,.978],[4.90,.820,.838,.932],[5.15,.756,.782,.884],[5.340,.700,.724,.836]],
  nose:[[.240,.160],[.320,.080],[.410,.036],[.540,.014],[.680,0],[.790,.012]],tail:[[.260,.170],[.340,.090],[.440,.036],[.560,.008],[.660,0],[.724,.014]],sweep:[.110,.100],
  relief(a,y,dir){return dir<0?-.024+.030*(1-smooth((a-.40)/.16))+.034*smooth((a-.60)/.14)*smooth((y-.52)/.12):-.014;},roof:o.roof,cabin:o.cabin,seat:o.seat,trimming:o.trimming,columns:12,bonnet:lidded(1.50,.300,.026),
  // (the hind wing: a face that starts in a curve behind the door)
  sideWidth:flank({c:d=>.660-.04*smooth((d-3.6)/1.4),soft:()=>.80,roll:.028,edge:()=>.2,tuck:.050,add:(d,y)=>.026*smooth((d-3.50-.42*Math.max(0,.62-y)+.55*Math.max(0,y-.74))/.10)*(1-smooth((d-4.95)/.35))*smooth((.88-y)/.06),lip:.012}),hem:hemOf(5.340,.186,.264,.270),floor:d=>d<.50?.244:d>4.8?.256:.180},
 parts:t=>{const {hi,close,far,prow,stern,side,line,blob,twin,mouth,joint,under,ink,satin,bonnet,range,ruby,LIGHT,chrome,deep,grille,mirror,disc,g,dz}=t;
  // ---- the waterfall: a wide mouth full of fat teeth that hang over the bumper ----
  mouth(prow,[[-.02,.350,.650],[.300,.350,.646],[.470,.366,.620],[.560,.410,.570]],.028,[deep,grille],.008);if(hi)twin(()=>{for(let j=0;j<(close?9:5);j++){const x=.030+j*(close?.060:.110),k=smooth((x-.30)/.26);blob(prow,[[x-.019,.374+.04*k,.624-.07*k],[x-.009,.358+.04*k,.634-.07*k],[x+.009,.358+.04*k,.634-.07*k],[x+.019,.374+.04*k,.624-.07*k]],...chrome,.046,{n:close?8:4,across:close?4:3,r0:.012,r1:.012});}});
  hooded(t,.700,.690,.096,.024);bar(t,prow,[.300,.056,.082,.950],u=>[.012*smooth((u-.6)/.3),-.014*smooth((u-.82)/.14),1]);if(hi)twin(()=>{disc(prow,.700,.478,.006,[[.040,.032,.006,...chrome],[.032,.0005,.012,t.clear,t.LENS]]);blob(prow,[[.330,.250,.380],[.348,.234,.410],[.390,.234,.410],[.408,.250,.380]],...chrome,.092,{n:8,across:5,r0:.02,r1:.02});});
  // ---- the tail ----
  if(o.lamps)o.lamps(t);else twin(()=>{blob(stern,[[.690,.470,.620],[.706,.448,.664],[.756,.448,.660],[.772,.470,.612]],...chrome,.006,{n:10,across:4,r0:.03,r1:.03});blob(stern,[[.702,.478,.620],[.714,.464,.648],[.750,.464,.644],[.760,.480,.612]],ruby,LIGHT,.026,{n:10,across:4,r0:.024,r1:.024});});
  bar(t,stern,[.312,.052,.080,.940],u=>[.010*smooth((u-.6)/.3),-.014*smooth((u-.82)/.14),1]);if(hi)twin(()=>blob(stern,[[.330,.262,.382],[.348,.248,.410],[.390,.248,.410],[.408,.262,.382]],...chrome,.090,{n:8,across:5,r0:.02,r1:.02}));
  if(hi)blob(stern,[[-.120,.440,.500],[-.112,.434,.506],[.112,.434,.506],[.120,.440,.500]],ink,satin,.006,{n:8,across:3,r0:.006,r1:.006,rim:[.007,...chrome,.010]});
  // ---- the sweep: a band that widens as it falls from the front lamp to the skirt; three ports over it ----
  {const W=o.sweep,m=curve(W.map(([d,y])=>[d,y])),h=curve(W.map(([d,,w])=>[d,w]));twin(()=>t.grid(g,range(close?26:hi?13:6,v=>{const d=mix(W[0][0],W.at(-1)[0],1-(1-v)**1.5);return (hi?[-1,-.80,0,.80,1]:[-1,0,1]).map(k=>side(d,m(d)+k*h(d),Math.abs(k)===1?.001:.014));}),...chrome));}
  if(hi)twin(()=>{for(let j=0;j<3;j++)blob(side,[[1.290+j*.190,o.port-.012,o.port+.012],[1.310+j*.190,o.port-.022,o.port+.022],[1.400+j*.190,o.port-.022,o.port+.022],[1.420+j*.190,o.port-.012,o.port+.012]],deep,grille,.006,{n:close?10:5,across:3,r0:.012,r1:.012,rim:[.010,...chrome,.014]});});
  const s=o.door;joint(side,[[s[0]+.04,.970],[s[0],.880],[s[0]-.01,.260],[s[0]+.02,.232],[s[1]-.03,.232],[s[1],.262],[s[1]+.01,.560],[s[1]+.01,.950]]);
  const Z=t.Z;if(hi)joint(side,range(close?14:8,v=>{const a=Math.PI*(1-v);return [Z+.440*Math.cos(a),.236+.340*Math.sin(a)];}),.0040);
  if(hi)twin(()=>line(side,[[1.36,.220],[3.0,.218],[4.7,.230]],.0090,...chrome,.004));under([.44],5.06);mirror(s[0]+.04,.985,1.100);
  if(!far){joint(bonnet,[[.150,0],[.150,.240],[.210,EB(.21)-.02],[.70,EB(.70)],[1.10,EB(1.1)],[LB-.03,EB(1.5)],[LB,.460],[LB+.004,0]],.0050);slats(t,LB+.030,.52);
   if(hi)g.loft([[.050,.10],[.090,.7],[.180,1],[.420,.5],[.900,.3],[1.40,.12]].map(([d,m])=>({x:0,z:dz(d),w:.026*m+.004,top:bonnet(d,0)[1]+.004+.030*m,bot:bonnet(d,0)[1]-.012,e:2.2})),{seg:close?12:6,sub:close?2:1,c:chrome[0],m:chrome[1]});}
  o.house(t);}});

const fine=buick('fine',{door:[1.980,3.360],port:.735,seat:2.860,trimming:['#c9c8c0','#7c7f82'],
 sweep:[[.420,.655,.012],[.90,.630,.018],[1.40,.600,.024],[1.90,.566,.030],[2.40,.530,.036],[2.84,.482,.042],[3.16,.420,.050],[3.42,.340,.056],[3.58,.268,.054],[3.66,.215,.044]],
 roof:[[1.720,1.074],[1.840,1.176],[1.960,1.272],[2.090,1.352],[2.240,1.406],[2.480,1.440],[2.800,1.456],[3.150,1.452],[3.500,1.426],[3.800,1.370],[4.020,1.290],[4.200,1.190],[4.360,1.076],[4.440,1.004]],
 cabin:{a:1.660,b:2.140,c:3.760,d:4.500,base:.770,roof:.590,door:3.320,quarter:4.040,drop:.300,crown:.040,round:.130,blend:.26,margin:[.900,.860],trim:.012,header:.070,pillarless:true,frit:1.040},
 house(t){const {hi,close,twin,line,range,chrome}=t,Q=glassline(t,.070,.770),{P,T,belt}=Q;twin(()=>{const w=hi?.0115:.018;post(t,Q,3.330,3.250,.020,chrome,.008);
  line(P,[[1.850,belt(1.85)],[1.960,mix(belt(1.96),T(1.96),.62)],[2.060,T(2.06)-.012],[2.180,T(2.18)],...range(close?9:4,v=>{const d=mix(2.36,3.62,v);return [d,T(d)];}),[3.780,T(3.78)-.018],[3.900,mix(belt(3.9),T(3.9),.66)],[3.980,mix(belt(3.98),T(3.98),.36)],[4.010,belt(4.01)+.020],[3.960,belt(3.96)],[3.20,belt(3.2)],[2.40,belt(2.4)],[1.850,belt(1.85)]],w,...chrome,.010);
  if(hi)line(P,range(close?16:8,v=>{const d=mix(1.90,4.16,v);return [d,t.rail(d)[1]-.022];}),.0100,...chrome,.012);});screens(t,{back:.86,side:.900});}});
const PINE=lin('#dcc078'),OAK=lin('#8a5a26');
const woody=buick('woody',{door:[1.640,3.030],port:.850,seat:2.620,trimming:['#c8a860','#6a1014'],
 sweep:[[.420,.770,.006],[.80,.758,.012],[1.40,.732,.018],[2.00,.698,.023],[2.50,.655,.028],[2.85,.600,.034],[3.10,.535,.041],[3.30,.450,.046],[3.44,.355,.046],[3.53,.270,.040],[3.57,.222,.034]],
 roof:[[1.590,1.076],[1.710,1.180],[1.830,1.276],[1.950,1.352],[2.100,1.404],[2.350,1.442],[2.750,1.466],[3.250,1.474],[3.750,1.462],[4.100,1.436],[4.300,1.396],[4.460,1.310],[4.610,1.190],[4.740,1.070]],
 cabin:{a:1.530,b:1.990,c:4.200,d:4.800,base:.780,roof:.620,door:3.030,quarter:4.480,drop:.260,crown:.034,round:.110,blend:.20,margin:[.900,.860],trim:.012,header:.090,pillarless:true,frit:1.040},
 // (two round lamps one over the other in the end of each wing)
 lamps(t){const {twin,disc,stern,hi,ruby,LIGHT,chrome}=t;twin(()=>{for(const y of [.500,.610])disc(stern,.730,y,.014,!hi?[[.040,.0005,.010,ruby,LIGHT]]:[[.050,.042,.030,...chrome],[.042,.022,.036,ruby,LIGHT],[.022,.0005,.066,ruby,LIGHT]]);});},
 house(t){const {hi,close,hero,far,twin,line,range,grid,g,dz,satin,gloss}=t,Q=glassline(t,.092,.780),{P,T,belt}=Q,wood=[PINE,t.C(.30,.04,.70)];
  // ---- pale timber round two long panes, a post that leans forward between them ----
  twin(()=>{const w=hi?.0170:.022;post(t,Q,3.640,3.330,.088,wood,.010,hi?8:3);
   const a=[[1.800,belt(1.8)],[1.900,mix(belt(1.9),T(1.9),.62)],[2.000,T(2.0)-.014],[2.120,T(2.12)],...range(close?6:3,v=>{const d=mix(2.30,3.22,v);return [d,T(d)];}),[3.300,mix(T(3.3),belt(3.3),.30)],[3.460,mix(T(3.46),belt(3.46),.70)],[3.560,belt(3.56)],[2.70,belt(2.7)],[1.800,belt(1.8)]],b=[[3.735,belt(3.73)],[3.560,mix(T(3.56),belt(3.56),.55)],[3.430,T(3.43)],[3.80,T(3.8)],[4.120,T(4.12)-.004],[4.260,T(4.26)-.030],[4.380,mix(T(4.38),belt(4.38),.55)],[4.450,belt(4.45)+.020],[4.100,belt(4.1)],[3.735,belt(3.73)]];
   for(const l of [a,b]){line(P,l,w,...wood,.016);if(hi)line(P,l,.0048,OAK,satin,.0225);}
   line(P,range(hi?(close?14:7):3,v=>{const d=mix(1.760,4.470,v);return [d,belt(d)-.022];}),.0220,...wood,.013);if(hi)line(P,range(close?12:6,v=>{const d=mix(1.86,4.40,v);return [d,belt(d)-.022];}),.0095,OAK,satin,.020);});
  screens(t,{back:.86,side:.900});
  // ---- two boards that lie over the seats and out of the open light behind ----
  if(!far)for(const [x,y,c] of [[-.150,1.215,'#e6c878'],[.150,1.200,'#d8b050']]){const L=hero?16:close?11:hi?7:4,W=v=>.128*Math.sin(Math.PI*unit(.06+v*.90))**.42,at=v=>[y-.045+.105*v+.05*v*v,mix(3.300,5.480,v)];
   grid(g,range(L,v=>{const [h,d]=at(v),w=W(v);return range(close?10:6,u=>{const a=u*2*Math.PI;return [x+w*Math.cos(a),h+.020*Math.sin(a),dz(d)];});}),lin(c),gloss,true);
   if(hi)for(const o of [-.045,0,.045])grid(g,range(L,v=>{const [h,d]=at(.04+v*.92);return [-.0045,.0045].map(k=>[x+o+k,h+.0205-(o?.0012:0),dz(d)]);}),OAK,satin,true);}}});

// (the lid of the Ford turns up round the tall eight that stands through it)
const ford={...box49,openers:(kit,api)=>({box49:coupeBay(kit,api,{LID:L49,EDGE:E49,half:.420,high:.934,lip:9,D:.000,Y:-.020,start:.110,shelf:-.070,plant:ctx=>tower10(kit)({...ctx,twin:f=>kit.pair(ctx.g,f)},MILL)})})};
export const pack=donorPack([
 {pack:ford,car:'box49',cars:{shoebox:{open:true,after:plate('BOX 49',.521,.016,.200)}}},
 {pack:merc,car:'merc',cars:{merc51:{open:true,after:both(dye('#e0761c',(x,y,d)=>d<.20&&y<.74),rings(.030,.050,WHITE),plate('LEAF 51',.440,.016,.200))}}},
 {pack:fine,car:'fine',cars:{sofine51:{open:true,after:both(rings(.030,.050,WHITE),plate('LIMELITE',.470,.016,.220))}}},
 {pack:woody,car:'woody',cars:{buick50:{open:true,after:both(dye('#efece2',(x,y,d)=>d<.22),rings(.030,.050,WHITE),plate('SURF 50',.470,.016,.220))}}},
]);
