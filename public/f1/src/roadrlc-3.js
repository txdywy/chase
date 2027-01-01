// The club's lead sleds on shells of their own (road100-tailor.js): the Ford of 1949, the Mercury of 1951, the Buicks of 1950 and 1951, one as
// a hardtop, one as an estate with a house of wood. From photographs of the castings and of the cars and from published dimensions; no
// scans, no third-party meshes, no marks.
import {lin} from './mesh.js?v=5';
import {donorPack} from './road100-donor.js?v=3';
import {tailor,shell} from './road100-tailor.js?v=2';
import {flank,hemOf,curve} from './road100-sport.js?v=2';
import {tower10} from './road10b.js?v=3';
import {coupeBay} from './road13.js?v=5';
import {TEN,STEEL,DISC,nuts,bullet,arcs,both,rings,plate,hooded,glassline,post,screens,bar,slats} from './roadrlc-kit.js?v=2';
import {mix,unit,smooth,bump} from './road100-trim.js?v=1';

const SKIRT=[.200,-.350,.34,.66],WHITE=[.86,.85,.81];
// the round lid of such cars, and the deck behind the house
const lidded=(LID,x0,rise=.016)=>(d,x,{yc,yh})=>{const s=smooth((d-.04)/.25),front=1-smooth((d-LID)/.14);return yc+(yh-yc)*smooth((x-x0)/(.90-x0))**1.2+front*s*(rise*(1-smooth((x-.30)/.22))-.010*bump(x-.62,.10));};

// ==== Ford, 1949: straight sides, a round eye in the middle of the mouth, a lamp laid in the end of each hind wing, a cut roof ====
const L49=1.270,E49=d=>mix(.460,.600,unit(d/1.2)),MILL={hole:[.700,1.060],half:.150,K:.60,up:.800,mid:.875,well:false};
const box49=tailor('box49',{wheel:STEEL,
 shape:{...shell,front:.620,length:4.640,arches:[[.352,.010,0,1],[.424,.010,0,1]],shoulderAt(d){const e=1-smooth(d/.30),b=smooth((d-3.3)/.9);return [.130-.030*e+.030*b,.110-.040*e+.020*b];},
  body:[[0,.756,.790,.812],[.04,.790,.824,.846],[.16,.834,.862,.880],[.40,.866,.888,.902],[.70,.888,.902,.914],[1.20,.908,.910,.922],[1.70,.916,.908,.924],[2.40,.908,.900,.924],[3.00,.904,.900,.922],[3.50,.898,.898,.916],[3.90,.884,.888,.900],[4.25,.854,.864,.872],[4.50,.806,.822,.832],[4.640,.764,.784,.800]],
  nose:[[.280,.150],[.360,.070],[.440,.028],[.560,.012],[.680,.004],[.760,0],[.790,.010]],tail:[[.250,.150],[.350,.070],[.460,.028],[.590,.012],[.700,0],[.782,.010]],sweep:[.080,.070],
  relief(a,y,dir){return dir<0?-.020+.030*smooth((a-.60)/.14)*smooth((y-.52)/.10):-.014;},
  roof:[[1.400,.976],[1.500,1.070],[1.600,1.150],[1.720,1.216],[1.880,1.256],[2.120,1.282],[2.450,1.292],[2.750,1.284],[2.980,1.250],[3.160,1.190],[3.320,1.104],[3.460,1.000],[3.540,.930]],
  cabin:{a:1.350,b:1.760,c:2.980,d:3.600,base:.770,roof:.610,door:2.420,quarter:3.130,drop:.140,crown:.034,round:.110,blend:.22,margin:[.905,.820],trim:.012,header:.066,pillarless:true,frit:.960,paint:'#0d0d0f'},
  seat:2.220,trimming:['#d8c9a0','#b8a878'],columns:12,bonnet:lidded(1.22,.420),sill:.180,
  sideWidth:flank({c:()=>.640,soft:()=>.75,roll:.024,edge:()=>.3,tuck:.044,add:(d,y)=>.010*smooth((d-3.30)/.40)*bump(y-.655,.045),lip:.014}),hem:hemOf(4.640,.186,.236,.250),floor:d=>d<.44?.226:d>4.05?.240:.178},
 parts:t=>{const {ctx,kit,hi,close,hero,far,prow,stern,side,line,blob,twin,mouth,joint,trim,under,silver,ink,satin,bonnet,range,ruby,LIGHT,chrome,disc,clear,LENS,deep,grille,g,dz,drum,rod,mirror}=t,Q=glassline(t,.066,.770),{P,T,belt}=Q;void rod;
  if(!hero)tower10(kit)(ctx,MILL);
  // ---- the mouth: a bright hood over a bar with a round eye in the middle of it ----
  mouth(prow,[[-.02,.430,.610],[.420,.430,.606],[.560,.446,.588],[.640,.480,.560]],.022,[deep,grille],.008);
  twin(()=>line(prow,[[0,.520],[.300,.520],[.610,.518]],.0200,...chrome,.034));
  {const p=prow(0,.520,0),q=p[2]-dz(0);drum([0,.520,q],'z',[[.104,.010],[.106,-.030],[.092,-.058],[.078,-.062]],...chrome,hero?26:close?18:10);drum([0,.520,q],'z',[[.078,-.056],[.060,-.082],[.030,-.096],[.0005,-.100]],...(hi?silver:chrome),hero?24:close?16:8);}
  twin(()=>{blob(prow,[[.560,.398,.426],[.574,.390,.432],[.700,.392,.430],[.716,.400,.424]],clear,LENS,.010,{n:8,across:3,r0:.01,r1:.01,rim:!hi?null:[.007,...chrome,.012]});});
  hooded(t,.690,.660,.094,.034);bar(t,prow,[.330,.052,.070,.945],u=>[.008*smooth((u-.6)/.3),-.012*smooth((u-.84)/.14),1]);if(hi)twin(()=>blob(prow,[[.260,.284,.400],[.274,.270,.424],[.314,.270,.424],[.328,.284,.400]],...chrome,.076,{n:8,across:5,r0:.02,r1:.02}));
  // ---- the tail: a long lamp at the end of a rib in each wing, the lid, a bumper with two uprights ----
  twin(()=>{blob(stern,[[.560,.690,.722],[.600,.672,.736],[.760,.668,.740],[.800,.684,.726]],...chrome,.008,{n:8,across:3,r0:.02,r1:.02});blob(stern,[[.600,.688,.722],[.620,.682,.730],[.746,.680,.730],[.770,.690,.722]],ruby,LIGHT,.022,{n:8,across:3,r0:.014,r1:.014});
  });
  bar(t,stern,[.350,.052,.068,.940],u=>[.008*smooth((u-.6)/.3),-.012*smooth((u-.84)/.14),1]);if(hi)twin(()=>blob(stern,[[.300,.304,.420],[.314,.290,.444],[.354,.290,.444],[.368,.304,.420]],...chrome,.074,{n:8,across:5,r0:.02,r1:.02}));
  if(hi)blob(stern,[[-.110,.494,.548],[-.102,.488,.554],[.102,.488,.554],[.110,.494,.548]],ink,satin,.006,{n:8,across:3,r0:.006,r1:.006,rim:[.007,...chrome,.010]});
  joint(side,[[1.500,.900],[1.460,.820],[1.450,.270],[1.476,.226],[2.420,.226],[2.460,.262],[2.470,.700],[2.470,.890]]);under([.40],4.42);mirror(1.500,.940,.990);
  if(hi)twin(()=>drum([side(2.330,.736)[0]+.004,.736,2.330],'x',[[.018,-.01],[.018,.014],[.012,.020],[.0005,.022]],...chrome,close?14:8));
  if(far)return;joint(bonnet,[[.120,0],[.120,.330],[.180,E49(.18)-.02],[.60,E49(.60)],[1.0,E49(1.0)],[L49-.03,E49(1.2)],[L49,.500],[L49+.004,0]],.0050);joint(bonnet,[[3.660,0],[3.660,.480],[3.710,.510],[4.30,.480],[4.560,.400]],.0046);
  twin(()=>joint(stern,[[0,.600],[.360,.600],[.400,.630],[.410,.690]],.0044));slats(t,1.295,.56);
  // ---- the glass: two panes, a broad bright frame round each ----
  twin(()=>{const w=hi?.0170:.024,S=[[.62,.62,.62],t.C(.26,.45,.75)];post(t,Q,2.420,2.408,.034,S,.004);
   line(P,[[1.500,belt(1.5)],[1.600,mix(belt(1.6),T(1.6),.62)],[1.680,T(1.68)-.010],[1.780,T(1.78)],[2.10,T(2.1)],[2.360,T(2.36)],[2.376,mix(T(2.37),belt(2.37),.5)],[2.380,belt(2.38)],[1.90,belt(1.9)],[1.500,belt(1.5)]],w,...S,.010);
   line(P,[[2.460,belt(2.46)],[2.446,mix(T(2.45),belt(2.45),.5)],[2.440,T(2.44)],[2.70,T(2.7)],[2.920,T(2.92)-.004],[3.040,T(3.04)-.030],[3.105,mix(T(3.1),belt(3.1),.45)],[3.110,belt(3.11)+.030],[3.060,belt(3.06)],[2.70,belt(2.7)],[2.460,belt(2.46)]],w,...S,.010);});
  screens(t,{back:.82,side:.905});}});

// ==== Mercury, 1951: a high round back, one low arc of glass, a leaf of bright metal from the front wheel to the skirt ====
const L51=1.480,E51=d=>mix(.440,.590,unit(d/1.4)),LEAF=[[.900,.640],[1.40,.628],[1.90,.600],[2.45,.548],[2.82,.490],[3.10,.410],[3.28,.310],[3.375,.200],[3.385,.160],[3.310,.146],[3.02,.146]];
const merc=tailor('merc',{wheel:DISC,lid:{LID:L51,EDGE:E51,half:.300,high:.990,lip:9,D:.080,Y:.030,start:.150,shelf:-.080},
 shape:{...shell,front:.930,length:5.230,arches:[[.368,.004,0,1],SKIRT],shoulderAt(d){const e=1-smooth(d/.40),b=smooth((d-3.4)/1.2);return [.190-.040*e+.020*b,.170-.060*e+.010*b];},
  body:[[0,.770,.770,.800],[.04,.812,.816,.846],[.16,.866,.872,.900],[.40,.912,.914,.944],[.90,.954,.948,.978],[1.40,.984,.962,.988],[2.00,.990,.962,.988],[2.70,.984,.956,.988],[3.30,.972,.948,.990],[3.80,.952,.936,.984],[4.25,.922,.916,.962],[4.65,.876,.882,.920],[4.95,.822,.838,.866],[5.12,.778,.796,.824],[5.230,.736,.754,.786]],
  nose:[[.230,.160],[.310,.080],[.400,.034],[.520,.014],[.640,0],[.740,.016]],tail:[[.230,.170],[.330,.090],[.450,.038],[.570,.008],[.660,0],[.752,.020]],sweep:[.110,.120],
  relief(a,y,dir){return dir<0?.006+.040*smooth((a-.58)/.16)*smooth((y-.56)/.14):.014;},
  roof:[[1.600,1.050],[1.715,1.150],[1.830,1.238],[1.960,1.304],[2.140,1.342],[2.400,1.361],[2.700,1.366],[3.000,1.354],[3.300,1.318],[3.560,1.256],[3.780,1.180],[3.980,1.096],[4.150,1.016],[4.250,.966]],
  cabin:{a:1.550,b:1.990,c:3.560,d:4.290,base:.760,roof:.590,door:2.960,quarter:3.480,drop:.62,slant:true,crown:.034,round:.130,blend:.28,margin:[.890,.700],trim:.012,header:.082,pillarless:true,frit:1.000},
  seat:2.620,trimming:['#1c1c20','#d8782a'],columns:12,bonnet:lidded(1.42,.340,.020),
  sill:.135,sideWidth:flank({c:d=>.640-.05*smooth((d-3.6)/1.4),soft:()=>.80,roll:.030,edge:()=>.2,tuck:.050,add:(d,y)=>.012*smooth((d-3.05)/.30)*(1-smooth((d-4.9)/.3))*smooth((.70-y)/.20),lip:.012}),hem:hemOf(5.230,.140,.204,.216),floor:d=>d<.50?.182:d>4.7?.204:.134},
 parts:t=>{const {hi,close,far,prow,stern,side,line,blob,twin,mouth,joint,trim,under,silver,ink,satin,bonnet,range,ruby,LIGHT,chrome,deep,grille,g,dz,mirror,crate}=t,Q=glassline(t,.104,.760),{P,T,belt}=Q;void crate;void g;void dz;
  // ---- a wide mouth with fat upright teeth on a bar ----
  mouth(prow,[[-.02,.376,.580],[.340,.376,.576],[.500,.392,.560],[.580,.430,.530]],.026,[deep,grille],.008);if(hi)twin(()=>{for(let j=0;j<(close?6:4);j++){const x=j*(close?.092:.150);blob(prow,[[x-.022,.404,.552],[x-.010,.392,.562],[x+.010,.392,.562],[x+.022,.404,.552]],...chrome,.042,{n:close?8:4,across:close?5:3,r0:.014,r1:.014});}line(prow,[[0,.476],[.30,.476],[.560,.478]],.0140,...chrome,.036);});
  hooded(t,.690,.640,.092,.020);bar(t,prow,[.290,.050,.074,.930],u=>[.010*smooth((u-.6)/.3),-.014*smooth((u-.82)/.14),1]);if(hi)twin(()=>blob(prow,[[.250,.244,.360],[.266,.230,.388],[.306,.230,.388],[.322,.244,.360]],...chrome,.082,{n:8,across:5,r0:.02,r1:.02}));
  // ---- the tail: a tall lamp let into the end of each wing ----
  twin(()=>{blob(stern,[[.640,.530,.680],[.656,.508,.716],[.700,.508,.714],[.716,.530,.676]],...chrome,.006,{n:10,across:4,r0:.03,r1:.03});blob(stern,[[.652,.536,.682],[.664,.522,.704],[.694,.522,.702],[.704,.538,.678]],ruby,LIGHT,.022,{n:10,across:4,r0:.024,r1:.024});});
  bar(t,stern,[.302,.048,.072,.920],u=>[.010*smooth((u-.6)/.3),-.014*smooth((u-.82)/.14),1]);if(hi)twin(()=>blob(stern,[[.300,.256,.366],[.316,.244,.392],[.356,.244,.392],[.372,.256,.366]],...chrome,.080,{n:8,across:5,r0:.02,r1:.02}));
  if(hi)blob(stern,[[-.110,.412,.466],[-.102,.406,.472],[.102,.406,.472],[.110,.412,.466]],ink,satin,.006,{n:8,across:3,r0:.006,r1:.006,rim:[.007,...chrome,.010]});
  // ---- the leaf, its bright edge; the door, the skirt's line ----
  trim(hi?arcs(LEAF,close?6:3):LEAF,.0190,chrome,.014);joint(side,[[1.720,.950],[1.680,.860],[1.670,.215],[1.700,.187],[2.900,.187],[2.930,.215],[2.940,.560],[2.940,.940]]);
  if(hi)joint(side,range(close?14:8,v=>{const a=Math.PI*(1-v);return [3.927+.420*Math.cos(a),.236+.360*Math.sin(a)];}),.0040);
  under([.42],4.95);mirror(1.720,.980,1.080);
  if(far)return;joint(bonnet,[[.160,0],[.160,.300],[.220,E51(.22)-.02],[.70,E51(.70)],[1.10,E51(1.1)],[L51-.03,E51(1.4)],[L51,.480],[L51+.004,0]],.0050);joint(bonnet,[[4.420,0],[4.420,.440],[4.470,.470],[4.90,.430],[5.080,.330]],.0046);slats(t,1.510,.54);
  // ---- one low arc of glass parted by a slim post ----
  twin(()=>{const w=hi?.0130:.020,arc=[[1.770,belt(1.77)],[1.830,mix(belt(1.83),T(1.83),.62)],[1.930,T(1.93)-.022],[2.060,T(2.06)-.002],...range(close?7:3,v=>{const d=mix(2.20,2.86,v);return [d,T(d)];}),[3.000,T(3.0)-.010],[3.130,mix(belt(3.13),T(3.13),.80)],[3.270,mix(belt(3.27),T(3.27),.54)],[3.390,mix(belt(3.39),T(3.39),.24)],[3.440,belt(3.44)+.006],[3.10,belt(3.1)],[2.50,belt(2.5)],[1.770,belt(1.77)]];line(P,close?arcs(arc.slice(0,-3),3).concat(arc.slice(-3)):arc,w,...chrome,.010);
   post(t,Q,2.980,2.870,.011,chrome,.008);post(t,Q,2.110,2.110,.008,chrome,.008);});screens(t,{back:.70,side:.890});void silver;}});

// ==== Buick, 1950 and 1951: a waterfall of teeth, ports along the wing, a sweep of bright metal that falls to the skirt, a second wing behind ====
const LB=1.560,EB=d=>mix(.380,.560,unit(d/1.5));
const buick=(name,o)=>tailor(name,{wheel:o.wheel,lid:{LID:LB,EDGE:EB,half:.280,high:1.010,lip:9,D:.080,Y:.055,start:.150,shelf:-.080},
 shape:{...shell,cuts:[[0,.04,.10,.18,.28,.38,.48,.58,.68,.79,.89,1],[0,.12,.24,.36,.48,.60,.72,.86,1]],front:.900,length:5.340,arches:[[.386,.004,0,1],SKIRT],shoulderAt(d){const e=1-smooth(d/.40),b=smooth((d-3.4)/1.0);return [.190-.050*e-.010*b,.160-.060*e-.010*b];},
  body:[[0,.850,.828,.790],[.04,.892,.874,.836],[.16,.944,.930,.892],[.40,.986,.972,.938],[.90,1.018,.998,.976],[1.50,1.040,1.004,.986],[2.10,1.040,1.000,.986],[2.80,1.030,.992,.988],[3.30,1.018,.986,.994],[3.70,1.004,.984,1.000],[4.10,.986,.978,.998],[4.50,.956,.956,.978],[4.90,.906,.912,.932],[5.15,.858,.868,.884],[5.340,.808,.822,.836]],
  nose:[[.240,.160],[.320,.080],[.410,.036],[.540,.014],[.680,0],[.790,.012]],tail:[[.230,.170],[.330,.090],[.460,.036],[.620,.008],[.740,0],[.820,.014]],sweep:[.110,.100],
  relief(a,y,dir){return dir<0?-.024+.030*(1-smooth((a-.40)/.16))+.034*smooth((a-.60)/.14)*smooth((y-.62)/.12):-.014;},roof:o.roof,cabin:o.cabin,seat:o.seat,trimming:o.trimming,columns:11,bonnet:lidded(1.50,.300,.026),
  // (the hind wing: a face that starts in a curve behind the door)
  sill:.150,sideWidth:flank({c:d=>.660-.04*smooth((d-3.6)/1.4),soft:()=>.80,roll:.028,edge:()=>.2,tuck:.050,add:(d,y)=>.028*smooth((d-o.wing-14*(y-.80)**2)/.24)*(1-smooth((d-5.00)/.30))*smooth((y-.44)/.30)*smooth((.965-y)/.07),lip:.012}),hem:hemOf(5.340,.154,.230,.216),floor:d=>d<.50?.210:d>4.8?.206:.148},
 parts:t=>{const {hi,close,far,prow,stern,side,line,blob,twin,mouth,joint,under,ink,satin,bonnet,range,ruby,LIGHT,chrome,deep,grille,mirror,disc,g,dz}=t;
  // ---- the waterfall: a wide mouth full of fat teeth that hang over the bumper ----
  mouth(prow,[[-.02,.350,.650],[.300,.350,.646],[.470,.366,.620],[.560,.410,.570]],.028,[deep,grille],.008);if(hi)twin(()=>{for(let j=0;j<(close?9:5);j++){const x=.030+j*(close?.060:.110),k=smooth((x-.30)/.26);blob(prow,[[x-.019,.374+.04*k,.624-.07*k],[x-.009,.358+.04*k,.634-.07*k],[x+.009,.358+.04*k,.634-.07*k],[x+.019,.374+.04*k,.624-.07*k]],...chrome,.046,{n:close?8:4,across:close?4:3,r0:.012,r1:.012});}});
  hooded(t,.700,.690,.096,.024);bar(t,prow,[.300,.056,.082,.950],u=>[.012*smooth((u-.6)/.3),-.014*smooth((u-.82)/.14),1]);if(hi)twin(()=>{disc(prow,.700,.478,.006,[[.040,.032,.006,...chrome],[.032,.0005,.012,t.clear,t.LENS]]);blob(prow,[[.330,.250,.380],[.348,.234,.410],[.390,.234,.410],[.408,.250,.380]],...chrome,.092,{n:8,across:5,r0:.02,r1:.02});});
  // ---- the tail ----
  if(o.lamps)o.lamps(t);else twin(()=>{blob(stern,[[.690,.530,.700],[.706,.508,.752],[.756,.508,.748],[.772,.530,.692]],...chrome,.006,{n:10,across:4,r0:.03,r1:.03});blob(stern,[[.702,.538,.700],[.714,.524,.738],[.750,.524,.734],[.760,.540,.692]],ruby,LIGHT,.026,{n:10,across:4,r0:.024,r1:.024});});
  bar(t,stern,[.312,.052,.080,.940],u=>[.010*smooth((u-.6)/.3),-.014*smooth((u-.82)/.14),1]);if(hi)twin(()=>blob(stern,[[.330,.262,.382],[.348,.248,.410],[.390,.248,.410],[.408,.262,.382]],...chrome,.090,{n:8,across:5,r0:.02,r1:.02}));
  if(hi)blob(stern,[[-.120,.440,.500],[-.112,.434,.506],[.112,.434,.506],[.120,.440,.500]],ink,satin,.006,{n:8,across:3,r0:.006,r1:.006,rim:[.007,...chrome,.010]});
  // ---- the sweep: a band that widens as it falls from the front lamp to the skirt; three ports over it ----
  // (it is painted silver, not plated; set off square to its own run)
  {const W=arcs(o.sweep,close?3:1),c=[[.62,.63,.63],t.C(.26,.45,.75)];twin(()=>t.grid(g,W.map(([d,y,w],i)=>{const p=W[Math.max(0,i-1)],q=W[Math.min(W.length-1,i+1)],l=Math.hypot(q[0]-p[0],q[1]-p[1]);return (hi?[-1,-.80,0,.80,1]:[-1,0,1]).map(k=>side(d-(q[1]-p[1])/l*k*w,Math.max(.156,y+(q[0]-p[0])/l*k*w),Math.abs(k)===1?.001:.012));}),...c));
   if(hi)line(side,arcs(o.sweep.map(([d,y,w],i)=>{const p=o.sweep[Math.max(0,i-1)],q=o.sweep[Math.min(o.sweep.length-1,i+1)],l=Math.hypot(q[0]-p[0],q[1]-p[1]);return [d-(q[1]-p[1])/l*w,Math.max(.160,y+(q[0]-p[0])/l*w)];}),close?4:2),.0070,...chrome,.008);}
  // three oval ports, each behind upright bars
  if(hi&&o.port)twin(()=>{for(let j=0;j<3;j++){const x=1.010+j*.262,y=o.port-j*.004;blob(side,[[x,y-.022,y+.022],[x+.030,y-.044,y+.044],[x+.085,y-.050,y+.050],[x+.140,y-.044,y+.044],[x+.170,y-.022,y+.022]],...chrome,.010,{n:close?12:6,across:3,r0:.014,r1:.014});
   if(close)for(let k=0;k<4;k++)line(side,[[x+.034+k*.034,y-.030],[x+.034+k*.034,y+.030]],.0085,deep,grille,.0145);}});
  const s=o.door;joint(side,[[s[0]+.04,.970],[s[0],.880],[s[0]-.01,.226],[s[0]+.02,.198],[s[1]-.03,.198],[s[1],.228],[s[1]+.01,.560],[s[1]+.01,.950]]);
  joint(side,[[3.930,.170],[3.850,.280],[3.810,.390],[3.840,.452],[3.930,.470],[4.40,.462],[4.80,.440],[5.12,.390]],.0040);
  under([.44],5.06);mirror(o.mirror,.985,1.110);
  if(!far){joint(bonnet,[[.150,0],[.150,.240],[.210,EB(.21)-.02],[.70,EB(.70)],[1.10,EB(1.1)],[LB-.03,EB(1.5)],[LB,.460],[LB+.004,0]],.0050);slats(t,LB+.030,.52);
   if(hi)g.loft([[.050,.10],[.090,.7],[.180,1],[.420,.5],[.900,.3],[1.40,.12]].map(([d,m])=>({x:0,z:dz(d),w:.026*m+.004,top:bonnet(d,0)[1]+.004+.030*m,bot:bonnet(d,0)[1]-.012,e:2.2})),{seg:close?12:6,sub:close?2:1,c:chrome[0],m:chrome[1]});}
  o.house(t);}});

const fine=buick('fine',{wheel:STEEL,mirror:2.000,wing:3.290,door:[1.960,3.320],port:.725,seat:2.860,trimming:['#d8d5c8','#a8a69c'],
 sweep:[[.300,.610,.008],[.90,.606,.012],[1.40,.596,.020],[1.90,.572,.032],[2.40,.526,.046],[2.80,.468,.060],[3.16,.388,.072],[3.40,.306,.080],[3.56,.220,.084],[3.65,.130,.084]],
 roof:[[1.760,1.080],[1.880,1.190],[1.990,1.290],[2.110,1.368],[2.260,1.416],[2.500,1.444],[2.800,1.456],[3.100,1.452],[3.420,1.430],[3.720,1.382],[3.930,1.318],[4.080,1.236],[4.220,1.130],[4.330,1.034]],
 cabin:{a:1.700,b:2.150,c:3.860,d:4.400,base:.770,roof:.590,door:3.260,quarter:3.900,drop:.420,crown:.040,round:.130,blend:.26,margin:[.900,.860],trim:.012,header:.070,pillarless:true,frit:1.040},
 house(t){const {hi,close,twin,line,range,chrome}=t,Q=glassline(t,.096,.770),{P,T,belt}=Q;twin(()=>{const w=hi?.0190:.026,S=[[.60,.61,.61],t.C(.26,.45,.75)];post(t,Q,3.290,3.080,.026,S,.008);
  t.grid(t.g,range(hi?8:3,v=>{const d=mix(3.060,3.880,v),y=mix(T(3.06),belt(3.88)+.010,v**2.5),q=smooth(v*2.2);return [[d-.004,y-.004],[d+.060*q,y+.040*q],[d+.120*q,y+.080*q]].map(([e,h])=>P(e,Math.min(h,t.rail(e)[1]-.006),.006));}),...S,false);
  line(P,arcs([[1.990,belt(1.99)+.010],[2.080,mix(belt(2.08),T(2.08),.60)],[2.150,T(2.15)-.022],[2.240,T(2.24)-.002],[2.50,T(2.5)],[2.80,T(2.8)],[3.10,T(3.1)],[3.360,T(3.36)-.010],[3.580,mix(belt(3.58),T(3.58),.78)],[3.740,mix(belt(3.74),T(3.74),.46)],[3.840,mix(belt(3.84),T(3.84),.16)]],close?3:1).concat([[3.860,belt(3.86)+.004],[3.20,belt(3.2)+.004],[2.40,belt(2.4)+.004],[1.990,belt(1.99)+.010]]),w,...S,.010);
  if(hi)line(P,range(close?16:8,v=>{const d=mix(1.90,4.16,v);return [d,t.rail(d)[1]-.022];}),.0100,...chrome,.012);});screens(t,{back:.86,side:.900});}});
const PINE=lin('#dcc078'),OAK=lin('#8a5a26');
const woody=buick('woody',{wheel:DISC,mirror:1.660,wing:2.930,door:[1.330,2.840],seat:2.620,trimming:['#c8a860','#6a1014'],
 sweep:[[.200,.800,.008],[.55,.786,.010],[.90,.762,.013],[1.33,.714,.021],[1.75,.660,.028],[2.10,.608,.033],[2.50,.540,.040],[2.84,.466,.047],[3.10,.390,.052],[3.28,.312,.054],[3.38,.238,.050],[3.42,.180,.044]],
 roof:[[1.560,1.080],[1.680,1.204],[1.790,1.314],[1.900,1.394],[2.060,1.436],[2.350,1.458],[2.750,1.470],[3.250,1.474],[3.750,1.464],[4.080,1.444],[4.250,1.402],[4.420,1.300],[4.600,1.180],[4.780,1.060]],
 cabin:{a:1.490,b:1.930,c:4.140,d:4.850,base:.780,roof:.620,door:3.030,quarter:4.480,drop:.260,crown:.034,round:.110,blend:.20,margin:[.900,.860],trim:.012,header:.090,pillarless:true,frit:1.040},
 // (two round lamps one over the other in the end of each wing)
 lamps(t){const {twin,disc,stern,hi,ruby,LIGHT,chrome}=t;twin(()=>{for(const y of [.590,.710])disc(stern,.700,y,.014,!hi?[[.040,.0005,.010,ruby,LIGHT]]:[[.050,.042,.030,...chrome],[.042,.022,.036,ruby,LIGHT],[.022,.0005,.080,ruby,LIGHT]]);});},
 house(t){const {hi,close,hero,far,twin,line,range,grid,g,dz,satin,gloss}=t,Q=glassline(t,.092,.780),{P,T,belt}=Q,wood=[PINE,t.C(.30,.04,.70)];
  // ---- pale timber round two long panes, over a rail of it as deep as a hand; a post that leans forward between them ----
  twin(()=>{const w=hi?.0200:.026,B=d=>belt(d)+.066;post(t,Q,3.620,3.300,.108,wood,.010,hi?8:3);post(t,Q,4.560,4.200,.075,wood,.010,hi?6:3);post(t,Q,1.590,1.890,.040,wood,.010,hi?6:3);
   const a=[[1.700,B(1.7)],[1.800,mix(B(1.8),T(1.8),.45)],[1.900,mix(B(1.9),T(1.9),.86)],[1.980,T(1.98)-.008],[2.120,T(2.12)],...range(close?6:3,v=>{const d=mix(2.30,2.96,v);return [d,T(d)];}),[3.160,T(3.16)-.010],[3.270,mix(T(3.27),B(3.27),.22)],[3.400,mix(T(3.40),B(3.40),.60)],[3.520,B(3.52)],[2.70,B(2.7)],[1.700,B(1.7)]],b=[[3.660,B(3.66)],[3.540,mix(T(3.54),B(3.54),.55)],[3.430,T(3.43)],[3.80,T(3.8)],[4.060,T(4.06)-.004],[4.160,T(4.16)-.024],[4.300,mix(T(4.30),B(4.30),.52)],[4.420,B(4.42)+.010],[4.100,B(4.1)],[3.660,B(3.66)]];
   for(const l of [a,b]){line(P,l,w,...wood,.016);if(hi)line(P,l,.0048,OAK,satin,.0225);}
   line(P,range(hi?(close?14:7):3,v=>{const d=mix(1.600,4.560,v);return [d,belt(d)+.022];}),.0520,...wood,.013);if(hi)line(P,range(close?12:6,v=>{const d=mix(1.70,3.40,v);return [d,belt(d)+.012];}),.0130,lin('#b5682a'),satin,.020);});
  screens(t,{back:.86,side:.900});
  // ---- two boards that lie over the seats and out of the open light behind ----
  if(!far)for(const [x,y,c] of [[-.150,1.215,'#e6c878'],[.150,1.200,'#d8b050']]){const L=hero?16:close?11:hi?7:4,W=v=>.128*Math.sin(Math.PI*unit(.06+v*.90))**.42,at=v=>[y-.045+.105*v+.05*v*v,mix(3.300,5.480,v)];
   grid(g,range(L,v=>{const [h,d]=at(v),w=W(v);return range(close?10:6,u=>{const a=u*2*Math.PI;return [x+w*Math.cos(a),h+.020*Math.sin(a),dz(d)];});}),lin(c),gloss,true);
   if(hi)for(const o of [-.045,0,.045])grid(g,range(L,v=>{const [h,d]=at(.04+v*.92);return [-.0045,.0045].map(k=>[x+o+k,h+.0205-(o?.0012:0),dz(d)]);}),OAK,satin,true);}}});

// (the lid of the Ford turns up round the tall eight that stands through it)
const ford={...box49,openers:(kit,api)=>({box49:coupeBay(kit,api,{LID:L49,EDGE:E49,half:.420,high:.934,lip:9,D:.000,Y:-.020,start:.110,shelf:-.070,plant:ctx=>tower10(kit)({...ctx,twin:f=>kit.pair(ctx.g,f)},MILL)})})};
export const pack=donorPack([
 {pack:ford,car:'box49',cars:{shoebox:{open:true,after:both(rings(.044,.030,WHITE),nuts,plate('BOX 49',.521,.016,.200))}}},
 {pack:merc,car:'merc',cars:{merc51:{open:true,after:both(rings(.030,.056,WHITE),bullet,plate('LEAF 51',.440,.016,.200))}}},
 {pack:fine,car:'fine',cars:{sofine51:{open:true,after:both(rings(.048,.030,WHITE),nuts,plate('LIMELITE',.470,.016,.220))}}},
 {pack:woody,car:'woody',cars:{buick50:{open:true,after:both(rings(.030,.056,WHITE),bullet,plate('SURF 50',.470,.016,.220))}}},
]);
