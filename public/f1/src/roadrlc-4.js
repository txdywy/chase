// Four of the club's hardtops on shells of their own (road100-tailor.js): the Mustang of 1965, the Falcon of 1964, the Coupe de Ville of 1963
// and the Buick estate of 1957. From photographs of the castings and of the cars and from published dimensions; no scans, no third-party
// meshes, no marks.
import {donorPack} from './road100-donor.js?v=2';
import {tailor,shell} from './road100-tailor.js?v=1';
import {flank,hemOf,curve,fit} from './road100-sport.js?v=1';
import {FIVE,RED,both,rings,plate,hooded,glassline,post,screens,bar,slats} from './roadrlc-kit.js?v=2';
import {mix,unit,smooth,bump} from './road100-trim.js?v=1';

const BROAD={polished:true,count:5,width:.0360,lip:.030,twist:0,dish:.036,taper:[.90,1.0,1.10,1.30],caliper:'#1c1d20',cap:'#c9ccd0'};

// ==== Mustang, 1965: a trapeze of a mouth set back between two lamps in deep eyes, a hollow along the door that ends in a scoop ====
const LM=1.500,EM=d=>mix(.560,.640,unit(d/1.4)),UPM=curve([[1.16,.590],[1.32,.700],[2.10,.712],[2.980,.716]]),LOM=curve([[1.16,.520],[1.32,.470],[2.10,.456],[2.980,.456]]);
const pony=tailor('pony',{wheel:BROAD,lid:{LID:LM,EDGE:EM,half:.590,high:.885,lip:9,D:.050,Y:-.060,start:.090,shelf:-.044},
 shape:fit({...shell,front:.820,length:4.548,arches:[[.364,.008,0,1],[.372,.008,0,1]],shoulderAt(d){const e=1-smooth(d/.26),b=smooth((d-2.8)/.6);return [.100-.030*e-.020*b,.080-.030*e-.016*b];},
  body:[[0,.802,.812,.806],[.05,.824,.838,.832],[.20,.846,.862,.850],[.50,.866,.880,.866],[.82,.878,.890,.874],[1.30,.894,.894,.874],[1.60,.902,.892,.868],[2.20,.902,.888,.864],[2.70,.900,.894,.868],[3.10,.898,.908,.880],[3.56,.892,.910,.884],[4.00,.878,.898,.872],[4.35,.860,.882,.852],[4.548,.844,.866,.838]],
  nose:[[.270,.150],[.350,.080],[.430,.050],[.540,.044],[.660,.030],[.760,.006],[.812,0]],tail:[[.290,.160],[.370,.080],[.460,.040],[.560,.034],[.700,.026],[.800,.006],[.866,0]],sweep:[.040,.050],
  // (the wings run on ahead of the mouth; the panel between the tail lamps lies back)
  relief(a,y,dir){return dir<0?-.010+.050*smooth((a-.52)/.05)*smooth((y-.470)/.05)-.030*(1-smooth((a-.50)/.06))*smooth((y-.46)/.03)*(1-smooth((y-.70)/.05)):-.006-.018*(1-smooth((a-.78)/.08))*smooth((y-.52)/.04)*(1-smooth((y-.76)/.05));},
  roof:[[1.660,.968],[1.780,1.074],[1.890,1.160],[2.000,1.222],[2.160,1.262],[2.420,1.288],[2.680,1.286],[2.900,1.262],[3.050,1.214],[3.190,1.126],[3.330,1.024],[3.440,.938]],
  cabin:{a:1.600,b:2.000,c:2.940,d:3.500,base:.735,roof:.580,door:2.836,quarter:3.050,drop:.180,crown:.030,round:.100,blend:.20,margin:[.915,.860],trim:.010,header:.052,pillarless:true,frit:.920},
  seat:2.420,trimming:['#8a1218','#5c0a10'],columns:10,
  bonnet(d,x,{yc,yh}){const s=smooth((d-.03)/.2),front=1-smooth((d-1.52)/.12),b=smooth((d-3.2)/.5);return yc+(yh-yc)*smooth((x-mix(.420,.560,b))/mix(.340,.200,b))+front*s*(.016*(1-smooth((x-.250)/.110))-.008*bump(x-.560,.070));},
  sideWidth:flank({c:()=>.735,soft:()=>.80,roll:.028,edge:()=>.8,tuck:.044,add:(d,y)=>-.017*smooth((y-LOM(d))/.034)*smooth((UPM(d)-y)/.034)*smooth((d-1.18)/.10)*(1-smooth((d-2.98)/.03))+.010*smooth((d-2.96)/.05)*(1-smooth((d-3.24)/.20))*bump(y-.590,.12),lip:.014}),
  hem:hemOf(4.548,.232,.300,.340),floor:d=>d<.50?.290:d>4.0?.330:.222},[.324,.330])(2.743),
 parts:t=>{const {hi,close,far,prow,stern,side,line,blob,twin,mouth,joint,trim,handle,under,silver,ink,satin,bonnet,range,ruby,LIGHT,chrome,disc,clear,LENS,deep,grille,mirror,crate,lin}=t,Q=glassline(t,.052,.735),{P,T,belt}=Q;
  mouth(prow,[[-.02,.480,.692],[.330,.482,.690],[.430,.500,.684],[.476,.530,.664]],.013,[deep,grille],.006);crate(prow,.440,.490,.684,9,14,{l:.012,w:.0026,c:[[.28,.29,.31],satin],taper:u=>1-.08*(1-u)});
  if(hi){twin(()=>line(prow,[[.110,.588],[.280,.588],[.440,.588]],.0075,...chrome,.026));blob(prow,[[-.090,.560,.616],[-.078,.546,.630],[.078,.546,.630],[.090,.560,.616]],...chrome,.024,{n:8,across:3,r0:.012,r1:.012});blob(prow,[[-.070,.572,.604],[-.060,.562,.614],[.060,.562,.614],[.070,.572,.604]],deep,grille,.030,{n:8,across:3,r0:.010,r1:.010});}
  // ---- three gills and a round lamp in the eye of each wing; a small lamp under the bumper ----
  twin(()=>{disc(prow,.650,.604,.004,!hi?[[.082,.0005,.010,clear,LENS]]:[[.096,.086,.004,...chrome],[.086,.080,.022,...chrome],[.080,.036,.012,clear,LENS],[.036,.0005,.022,clear,LENS]]);if(hi)for(let j=0;j<3;j++)blob(prow,[[.500,.552+j*.044,.562+j*.044],[.510,.548+j*.044,.572+j*.044],[.548,.548+j*.044,.572+j*.044],[.556,.554+j*.044,.566+j*.044]],deep,grille,.005,{n:6,across:3,r0:.006,r1:.006});
   if(hi)blob(prow,[[.560,.352,.384],[.574,.344,.392],[.676,.346,.390],[.690,.354,.382]],[.98,.42,.05],LENS,.008,{n:8,across:3,r0:.012,r1:.012,rim:[.006,...chrome,.010]});});
  bar(t,prow,[.440,.030,.040,.940],u=>[.010*smooth((u-.6)/.3),-.004,1]);if(hi)twin(()=>blob(prow,[[.250,.396,.486],[.262,.384,.508],[.292,.384,.508],[.304,.396,.486]],...chrome,.048,{n:8,across:5,r0:.018,r1:.018}));
  // ---- the tail: three upright lamps a side in one bright frame, a round cap between them ----
  twin(()=>{for(let j=0;j<3;j++){const x=.500+j*.082;blob(stern,[[x-.034,.560,.690],[x-.026,.548,.702],[x+.026,.548,.702],[x+.034,.560,.690]],...chrome,.006,{n:8,across:3,r0:.010,r1:.010});blob(stern,[[x-.026,.566,.686],[x-.020,.558,.694],[x+.020,.558,.694],[x+.026,.566,.686]],ruby,LIGHT,.024,{n:8,across:3,r0:.008,r1:.008});}});
  if(hi){disc(stern,0,.628,.004,[[.074,.062,.006,...chrome],[.062,.034,.016,...silver],[.034,.0005,.022,[.10,.11,.14],satin]]);twin(()=>line(stern,[[0,.754],[.40,.754],[.740,.752]],.0060,...chrome,.006));}
  bar(t,stern,[.456,.030,.040,.940],u=>[.010*smooth((u-.6)/.3),-.004,1]);if(hi)twin(()=>blob(stern,[[.330,.412,.500],[.342,.400,.522],[.372,.400,.522],[.384,.412,.500]],...chrome,.048,{n:8,across:5,r0:.018,r1:.018}));
  // ---- the hollow's bright end, the door, the sill ----
  if(hi)twin(()=>{line(side,[[2.600,.468],[2.900,.470],[2.968,.500],[2.976,.600],[2.960,.690]],.0085,...chrome,.008);line(side,[[1.24,.246],[2.2,.244],[3.14,.246]],.0100,...chrome,.004);blob(side,[[2.976,.516,.668],[2.986,.508,.678],[3.012,.512,.676],[3.020,.524,.664]],deep,grille,.004,{n:8,across:3,r0:.008,r1:.008});});
  joint(side,[[1.800,.880],[1.770,.800],[1.760,.310],[1.790,.270],[2.840,.270],[2.880,.310],[2.890,.700],[2.880,.880]]);handle(2.700,.806);under([.46],4.34);mirror(1.840,.905,.985);
  if(far)return;joint(bonnet,[[.066,0],[.066,.500],[.110,EM(.11)-.02],[.60,EM(.60)],[1.10,EM(1.1)],[LM-.03,EM(1.4)],[LM,.560],[LM+.004,0]],.0050);joint(bonnet,[[3.560,0],[3.560,.560],[3.610,.590],[4.30,.570],[4.500,.540]],.0046);slats(t,1.535,.60);twin(()=>joint(stern,[[0,.520],[.420,.520],[.440,.540],[.440,.770]],.0040));
  // ---- the glass ----
  twin(()=>{const w=hi?.0070:.016;line(P,[[1.800,belt(1.8)],[1.900,mix(belt(1.9),T(1.9),.62)],[1.980,T(1.98)-.010],[2.080,T(2.08)],...range(close?6:3,v=>{const d=mix(2.20,2.84,v);return [d,T(d)];}),[2.930,T(2.93)-.014],[3.000,mix(T(3.0),belt(3.0),.45)],[3.040,belt(3.04)+.014],[2.990,belt(2.99)],[2.40,belt(2.4)],[1.800,belt(1.8)]],w,...chrome,.008);
   if(hi){line(P,[[2.070,belt(2.07)],[2.050,T(2.05)]],.0060,...chrome,.009);line(P,[[2.760,belt(2.76)],[2.740,T(2.74)]],.0050,...chrome,.009);}});
  screens(t,{side:.915});void lin;}});

// ==== Falcon, 1964: a bright grille from lamp to lamp, a spear pressed into the flank, a great round lamp at each end of the tail, a scoop ====
const LF=1.420,EF=d=>mix(.600,.660,unit(d/1.4)),SPU=curve([[.150,.655],[.300,.690],[1.000,.704],[2.400,.722],[4.440,.738]]),SPL=curve([[.260,.604],[.480,.574],[1.000,.566],[2.400,.566],[4.440,.570]]);
const falcon=tailor('falcon',{wheel:BROAD,lid:{LID:LF,EDGE:EF,half:.620,high:.890,lip:9,D:.030,Y:-.050,start:.090,shelf:-.050,also:(x,y,d,{bonnet})=>Math.abs(x)<.26&&d>.29&&d<1.28&&y>bonnet(d,Math.abs(x))[1]-.0045},
 shape:fit({...shell,front:.750,length:4.560,arches:[[.356,.008,0,1],[.372,.008,0,1]],shoulderAt(d){const e=1-smooth(d/.26),b=smooth((d-3.0)/.8);return [.080-.030*e-.020*b,.062-.024*e-.012*b];},
  body:[[0,.832,.844,.832],[.05,.852,.866,.858],[.20,.868,.882,.874],[.75,.888,.896,.890],[1.40,.908,.902,.894],[2.20,.908,.896,.890],[3.00,.900,.892,.892],[3.60,.890,.890,.890],[4.10,.872,.880,.878],[4.40,.854,.868,.862],[4.560,.840,.856,.850]],
  nose:[[.280,.140],[.360,.070],[.440,.040],[.540,.040],[.660,.026],[.780,.004],[.844,0]],tail:[[.300,.150],[.380,.070],[.470,.030],[.580,.024],[.700,.016],[.800,.004],[.856,0]],sweep:[.040,.050],
  relief(a,y,dir){return dir<0?.004+.024*smooth((a-.90)/.06)-.026*(1-smooth((a-.88)/.05))*smooth((y-.53)/.03)*(1-smooth((y-.74)/.04)):.006;},
  roof:[[1.560,.980],[1.680,1.094],[1.790,1.190],[1.900,1.258],[2.060,1.300],[2.360,1.324],[2.680,1.324],[2.920,1.302],[3.080,1.254],[3.240,1.164],[3.400,1.060],[3.560,.954]],
  cabin:{a:1.490,b:1.900,c:2.960,d:3.620,base:.755,roof:.600,door:2.760,quarter:3.140,drop:.200,crown:.030,round:.100,blend:.20,margin:[.915,.850],trim:.010,header:.052,pillarless:true,frit:.920},
  seat:2.360,trimming:['#1b1c1f','#101114'],columns:10,
  bonnet(d,x,{yc,yh}){const s=smooth((d-.03)/.2),front=1-smooth((d-1.44)/.12);return yc+(yh-yc)*smooth((x-.480)/.300)+front*s*(.012*bump(x-.560,.050)-.008*bump(x-.420,.080));},
  sideWidth:flank({c:()=>.800,soft:()=>.7,roll:.022,edge:()=>.5,tuck:.042,add:(d,y)=>-.012*smooth((y-SPL(d))/.026)*smooth((SPU(d)-y)/.026)*smooth((d-.20)/.10),lip:.013}),
  hem:hemOf(4.560,.240,.300,.340),floor:d=>d<.50?.290:d>4.0?.330:.230},[.318,.342])(2.781),
 parts:t=>{const {hi,close,far,hero,prow,stern,side,line,blob,twin,mouth,joint,trim,handle,under,silver,ink,satin,bonnet,range,ruby,LIGHT,chrome,disc,clear,LENS,deep,grille,mirror,g,dz,paint,PAINT}=t,Q=glassline(t,.052,.755),{P,T,belt}=Q,B=bonnet;
  mouth(prow,[[-.02,.548,.722],[.700,.548,.722],[.780,.560,.712],[.806,.586,.692]],.016,[deep,grille],.006);
  if(hi)twin(()=>{const n=close?26:12;for(let j=0;j<n;j++){const x=(j+.5)*.560/n;line(prow,[[x,.560],[x,.712]],.0044,...silver,.016);}for(const y of [.600,.636,.672])line(prow,[[0,y],[.280,y],[.560,y]],.0040,...silver,.018);line(prow,[[.574,.556],[.574,.716]],.0080,...chrome,.018);});
  twin(()=>{disc(prow,.684,.636,.010,!hi?[[.078,.0005,.010,clear,LENS]]:[[.092,.082,.004,...chrome],[.082,.076,.022,...chrome],[.076,.034,.012,clear,LENS],[.034,.0005,.022,clear,LENS]]);if(hi)blob(prow,[[.600,.470,.504],[.614,.462,.512],[.720,.464,.510],[.734,.472,.502]],[.98,.42,.05],LENS,.008,{n:8,across:3,r0:.012,r1:.012,rim:[.006,...chrome,.010]});});
  bar(t,prow,[.410,.038,.056,.950],u=>[.010*smooth((u-.6)/.3),-.006,1]);
  twin(()=>disc(stern,.688,.640,.006,!hi?[[.086,.0005,.010,ruby,LIGHT]]:[[.106,.092,.006,...chrome],[.092,.084,.030,...chrome],[.084,.044,.018,ruby,LIGHT],[.044,.038,.030,...chrome],[.038,.0005,.028,clear,LENS]]));
  if(hi)twin(()=>{line(stern,[[0,.730],[.30,.730],[.570,.728]],.0060,...chrome,.006);line(stern,[[0,.560],[.30,.560],[.570,.562]],.0060,...chrome,.006);});
  bar(t,stern,[.424,.038,.056,.950],u=>[.010*smooth((u-.6)/.3),-.006,1]);
  // ---- the spear in bright lines, three hashes at its end; door, sill ----
  trim(range(close?12:6,v=>{const d=mix(1.12,3.10,v);return [d,SPU(d)];}),.0060,silver,.006);trim(range(close?12:6,v=>{const d=mix(1.14,3.12,v);return [d,SPL(d)];}),.0060,silver,.006);trim([[.300,SPU(.30)],[.380,SPU(.38)],[.420,SPU(.42)]],.0060,silver,.006);trim([[3.940,SPU(3.9)],[4.440,.738]],.0060,silver,.006);trim([[3.940,SPL(3.9)],[4.440,.570]],.0060,silver,.006);
  if(hi)twin(()=>{for(let j=0;j<4;j++)line(side,[[4.180+j*.046,.612],[4.180+j*.046,.700]],.0100,ink,satin,.010);line(side,[[1.16,.254],[2.2,.252],[3.12,.254]],.0095,...chrome,.004);});
  joint(side,[[1.720,.880],[1.690,.800],[1.680,.320],[1.710,.276],[2.760,.276],[2.800,.320],[2.810,.700],[2.800,.880]]);handle(2.620,.816);under([.46],4.34);mirror(1.740,.920,.985);
  if(far)return;joint(bonnet,[[.070,0],[.070,.540],[.110,EF(.11)-.02],[.60,EF(.60)],[1.10,EF(1.1)],[LF-.03,EF(1.4)],[LF,.600],[LF+.004,0]],.0050);joint(bonnet,[[3.680,0],[3.680,.560],[3.730,.590],[4.36,.580],[4.510,.560]],.0046);slats(t,1.450,.62);
  // ---- the scoop in the middle of the lid ----
  g.loft([[.300,.94,.020],[.322,1,.066],[.700,.96,.060],[1.120,.80,.030],[1.260,.5,.002]].map(([d,w,h])=>({x:0,z:dz(d),w:.480*w,top:B(d,0)[1]+h,bot:B(d,0)[1]-.004,e:4})),{seg:hero?20:close?14:8,sub:close?2:1,c:paint,m:PAINT});
  if(hi)g.loft([[.2985,.86],[.314,.86]].map(([d,w])=>({x:0,z:dz(d),w:.480*w,top:B(d,0)[1]+.046,bot:B(d,0)[1]+.010,e:5})),{seg:14,sub:1,c:deep,m:grille});
  twin(()=>{const w=hi?.0070:.016;line(P,[[1.700,belt(1.7)],[1.800,mix(belt(1.8),T(1.8),.62)],[1.880,T(1.88)-.010],[1.980,T(1.98)],...range(close?6:3,v=>{const d=mix(2.12,2.84,v);return [d,T(d)];}),[2.980,T(2.98)-.010],[3.070,mix(T(3.07),belt(3.07),.40)],[3.130,belt(3.13)+.014],[3.080,belt(3.08)],[2.40,belt(2.4)],[1.700,belt(1.7)]],w,...chrome,.008);
   if(hi){line(P,[[1.970,belt(1.97)],[1.950,T(1.95)]],.0060,...chrome,.009);line(P,[[2.700,belt(2.7)],[2.680,T(2.68)]],.0050,...chrome,.009);}});screens(t,{side:.915});}});

// ==== Coupe de Ville, 1963: long and flat, two pairs of lamps beside a crate of two tiers, low fins over tall plated pods ====
const LD=1.660,ED=d=>mix(.660,.760,unit(d/1.6));
const ville=tailor('ville',{wheel:{...FIVE,width:.0400,lip:.030,dish:.026},lid:{LID:LD,EDGE:ED,half:.690,high:.965,lip:9,D:.130,Y:.010,start:.120,shelf:-.050},
 shape:fit({...shell,front:.900,length:5.590,arches:[[.392,.008,0,1],[.386,.006,0,1]],shoulderAt(d){const e=1-smooth(d/.26),b=smooth((d-3.4)/1.0);return [.070-.026*e-.030*b,.056-.022*e-.024*b];},
  body:[[0,.862,.884,.946],[.05,.884,.908,.966],[.20,.902,.926,.978],[.90,.930,.944,.988],[1.60,.964,.954,.990],[2.40,.966,.950,.988],[3.10,.958,.948,.988],[3.70,.946,.958,.990],[4.30,.926,.976,.986],[4.90,.898,.990,.974],[5.30,.878,.994,.958],[5.590,.866,.986,.944]].map(([d,a,b,w])=>[d,a,b,w+.012]),
  nose:[[.290,.150],[.370,.070],[.450,.036],[.580,.030],[.720,.022],[.820,.004],[.884,0]],tail:[[.300,.150],[.380,.070],[.470,.034],[.600,.026],[.780,.016],[.920,.004],[.986,0]],sweep:[.040,.036],
  relief(a,y,dir){return dir<0?-.010+.036*smooth((a-.92)/.05)*smooth((y-.56)/.06)-.016*(1-smooth((a-.88)/.05))*smooth((y-.55)/.03)*(1-smooth((y-.79)/.04)):-.014+.034*smooth((a-.84)/.05)*smooth((y-.40)/.06);},
  roof:[[1.760,1.050],[1.890,1.156],[2.010,1.248],[2.130,1.320],[2.310,1.366],[2.640,1.392],[3.040,1.394],[3.360,1.374],[3.560,1.326],[3.740,1.238],[3.920,1.136],[4.080,1.036],[4.140,1.000]],
  cabin:{a:1.700,b:2.120,c:3.420,d:4.200,base:.850,roof:.690,door:3.060,quarter:3.600,drop:.170,crown:.032,round:.120,blend:.20,margin:[.925,.860],trim:.010,header:.054,pillarless:true,frit:1.045},
  seat:2.660,trimming:['#a88860','#5a4630'],columns:10,
  bonnet(d,x,{yc,yh}){const s=smooth((d-.03)/.2),front=1-smooth((d-1.68)/.12),b=smooth((d-3.8)/.9);return yc+(yh-yc)*smooth((x-mix(.640,.800,b))/mix(.200,.110,b))+front*s*(.014*(1-smooth((x-.560)/.070))-.008*bump(x-.700,.050)+.010*bump(x,.10));},
  sideWidth:flank({c:d=>.640-.03*smooth((d-2)/3),soft:()=>.60,roll:.024,edge:()=>1.2,tuck:.050,add:(d,y)=>.008*bump(y-.870,.035)*smooth((d-.3)/.4),lip:.011}),
  hem:hemOf(5.590,.230,.300,.330),floor:d=>d<.50?.290:d>5.0?.320:.222},[.352,.352])(3.289),
 parts:t=>{const {hi,close,far,prow,stern,side,line,blob,twin,mouth,joint,trim,handle,under,silver,ink,satin,bonnet,range,ruby,LIGHT,chrome,disc,clear,LENS,deep,grille,mirror,crate,g,dz}=t,Q=glassline(t,.054,.850),{P,T,belt}=Q;
  mouth(prow,[[-.02,.560,.770],[.500,.560,.770],[.560,.572,.758]],.014,[deep,grille],.006);crate(prow,.545,.566,.764,9,20,{l:.014,w:.0040,c:[[.62,.62,.60],satin]});if(hi)twin(()=>line(prow,[[0,.668],[.270,.668],[.560,.668]],.0110,...chrome,.026));
  twin(()=>{if(hi)blob(prow,[[.578,.572,.758],[.590,.560,.772],[.900,.562,.768],[.914,.576,.752]],deep,grille,.004,{n:10,across:3,r0:.03,r1:.03,rim:[.010,...chrome,.014]});for(const x of [.664,.826])disc(prow,x,.666,.010,!hi?[[.072,.0005,.010,clear,LENS]]:[[.080,.072,.006,...chrome],[.072,.066,.024,...chrome],[.066,.030,.014,clear,LENS],[.030,.0005,.022,clear,LENS]]);
   if(hi)blob(prow,[[.620,.388,.446],[.640,.378,.456],[.860,.380,.454],[.880,.392,.442]],[.98,.42,.05],LENS,.054,{n:8,across:3,r0:.014,r1:.014});});
  bar(t,prow,[.412,.088,.062,.975],u=>[.010*smooth((u-.6)/.3),-.008*smooth((u-.86)/.1),1]);if(hi)twin(()=>line(prow,hi?[[0,.430],[.250,.430],[.560,.430]]:[[0,.43],[.5,.43]],.0300,deep,grille,.066));
  // ---- the tail: a tall pod in the end of each wing with a narrow lamp in it, a wide panel between ----
  twin(()=>{blob(stern,[[.800,.420,.900],[.814,.400,.948],[.886,.404,.944],[.902,.424,.890]],...chrome,.010,{n:close?12:5,across:close?6:3,r0:.03,r1:.03});blob(stern,[[.826,.620,.880],[.834,.606,.900],[.866,.606,.898],[.874,.622,.874]],ruby,LIGHT,.038,{n:close?12:5,across:3,r0:.016,r1:.016});if(hi)disc(stern,.850,.500,.034,[[.034,.026,.006,...chrome],[.026,.0005,.010,clear,LENS]]);});
  if(hi)twin(()=>{line(stern,[[0,.800],[.40,.800],[.780,.800]],.0080,...chrome,.008);for(const y of [.700,.730,.760])line(stern,[[0,y],[.40,y],[.780,y]],.0050,...silver,.006);});
  bar(t,stern,[.430,.066,.062,.965],u=>[.004*smooth((u-.6)/.3),-.008*smooth((u-.86)/.1),1]);
  trim([[1.34,.610],[2.4,.598],[3.76,.584]],.0080,silver,.007);trim([[4.62,.578],[5.42,.566]],.0080,silver,.007);if(hi)twin(()=>line(side,[[1.36,.246],[2.6,.244],[3.74,.246]],.0120,...chrome,.004));
  joint(side,[[2.000,.930],[1.970,.850],[1.960,.310],[1.990,.264],[3.200,.264],[3.240,.310],[3.250,.720],[3.240,.930]]);handle(3.030,.834);under([.56],5.30);mirror(2.020,1.010,1.060);
  if(far)return;joint(bonnet,[[.090,0],[.090,.600],[.140,ED(.14)-.02],[.70,ED(.70)],[1.20,ED(1.2)],[LD-.03,ED(1.6)],[LD,.690],[LD+.004,0]],.0052);joint(bonnet,[[4.260,0],[4.260,.700],[4.310,.730],[5.30,.700],[5.520,.680]],.0046);slats(t,1.690,.72);
  if(hi)twin(()=>g.loft([[.120,.10],[.160,.8],[.260,1],[.420,.4],[.480,.08]].map(([d,m])=>({x:.860,z:dz(d),w:.030*m,top:bonnet(d,.860)[1]+.004+.026*m,bot:bonnet(d,.860)[1]-.010,e:2.2})),{seg:close?12:6,sub:1,c:chrome[0],m:chrome[1]}));
  twin(()=>{const w=hi?.0080:.018;line(P,[[1.960,belt(1.96)],[2.060,mix(belt(2.06),T(2.06),.60)],[2.150,T(2.15)-.010],[2.260,T(2.26)],...range(close?8:3,v=>{const d=mix(2.42,3.30,v);return [d,T(d)];}),[3.450,T(3.45)-.012],[3.540,mix(T(3.54),belt(3.54),.40)],[3.590,belt(3.59)+.014],[3.540,belt(3.54)],[2.80,belt(2.8)],[1.960,belt(1.96)]],w,...chrome,.008);
   if(hi){line(P,[[2.280,belt(2.28)],[2.250,T(2.25)]],.0060,...chrome,.009);line(P,[[3.160,belt(3.16)],[3.130,T(3.13)]],.0050,...chrome,.009);}});screens(t,{side:.925});}});

// ==== Buick, 1957, the estate without a middle post: a screen wrapped round the corner, a waist that dips behind the door, plated blades at the tail ====
const LQ=1.420,EQ=d=>mix(.600,.720,unit(d/1.4)),SPEAR=[[.060,.780],[.600,.752],[1.200,.722],[1.800,.690],[2.400,.638],[2.900,.588],[3.250,.556],[3.450,.546],[3.540,.566],[3.640,.640],[3.760,.706],[3.920,.738],[4.100,.746],[4.500,.738],[5.120,.722]];
const estate=tailor('estate',{wheel:{polished:true,count:8,width:.0150,lip:.040,twist:.06,dish:.018,taper:[1,1,1,1],caliper:'#1c1d20',cap:'#2a2c30',capRadius:.034},lid:{LID:LQ,EDGE:EQ,half:.640,high:.990,lip:9,D:-.020,Y:.010,start:.120,shelf:-.040},
 shape:fit({...shell,front:.850,length:5.240,arches:[[.390,.010,0,1],[.386,.008,0,1]],shoulderAt(d){const e=1-smooth(d/.30),b=smooth((d-3.6)/.8);return [.110-.030*e-.050*b,.090-.034*e-.040*b];},
  body:[[0,.840,.888,.880],[.05,.868,.914,.906],[.20,.896,.934,.928],[.50,.924,.950,.940],[.85,.946,.962,.948],[1.42,.982,.976,.954],[2.10,.988,.976,.954],[2.70,.982,.970,.954],[3.05,.972,.946,.956],[3.35,.958,.930,.960],[3.70,.940,.940,.964],[4.10,.918,.964,.960],[4.50,.900,.986,.948],[4.90,.884,.998,.930],[5.240,.874,.994,.912]],
  nose:[[.280,.150],[.360,.070],[.450,.032],[.560,.018],[.700,.010],[.820,0],[.888,.012]],tail:[[.300,.160],[.380,.080],[.470,.036],[.600,.024],[.760,.012],[.900,.002],[.994,0]],sweep:[.050,.044],
  relief(a,y,dir){return dir<0?-.040+.048*smooth((a-.66)/.14)*smooth((y-.62)/.12)-.018*(1-smooth((a-.70)/.08))*smooth((y-.48)/.03)*(1-smooth((y-.70)/.04)):-.026+.036*smooth((a-.80)/.08)*smooth((y-.46)/.10);},
  roof:[[1.530,1.050],[1.640,1.164],[1.740,1.268],[1.840,1.352],[1.970,1.412],[2.200,1.448],[2.600,1.464],[3.000,1.456],[3.360,1.434],[3.700,1.420],[4.060,1.412],[4.260,1.386],[4.420,1.310],[4.580,1.196],[4.740,1.068],[4.840,.978]],
  cabin:{a:1.470,b:1.880,c:4.180,d:4.900,base:.810,roof:.640,door:2.780,quarter:4.580,drop:.260,crown:.034,round:.150,blend:.20,margin:[.900,.860],wrap:1.780,trim:.012,header:.064,pillarless:true,frit:.860},
  seat:2.400,trimming:['#c6ccd0','#8a9298'],columns:10,
  bonnet(d,x,{yc,yh}){const s=smooth((d-.03)/.2),front=1-smooth((d-1.44)/.12),b=smooth((d-3.4)/.8);return yc+(yh-yc)*smooth((x-mix(.560,.740,b))/mix(.230,.130,b))+front*s*(.018*(1-smooth((x-.500)/.080))-.012*bump(x-.640,.060)+.010*bump(x,.08));},
  sideWidth:flank({c:d=>.780,soft:d=>.9-.5*smooth((d-3.4)/.8),roll:.030,edge:()=>.6,tuck:.050,add:(d,y)=>.006*bump(y-.700,.06),lip:.012}),
  hem:hemOf(5.240,.212,.290,.320),floor:d=>d<.50?.270:d>4.7?.310:.204},[.345,.345])(3.099),
 parts:t=>{const {hi,close,far,prow,stern,side,line,blob,twin,mouth,joint,trim,handle,under,silver,ink,satin,bonnet,range,ruby,LIGHT,chrome,disc,clear,LENS,deep,grille,mirror,drum,g,dz,grid,paint,PAINT,S,screen,rail}=t,Q=glassline(t,.066,.810),{P,T,belt}=Q,W=1.780,lines=l=>close?t.dense(l,.2):l.filter((_,i)=>i%2===0||i===l.length-1);
  mouth(prow,[[-.02,.490,.690],[.560,.492,.690],[.660,.508,.680],[.710,.540,.656]],.016,[deep,grille],.008);if(hi)twin(()=>{const n=close?30:14;for(let j=0;j<n;j++){const x=(j+.5)*.670/n,k=smooth((x-.5)/.2);line(prow,[[x,.500+.012*k],[x,.682-.014*k]],.0050,...silver,.020);}line(prow,[[0,.706],[.34,.706],[.690,.700]],.0140,...chrome,.022);});
  hooded(t,.752,.780,.092,.046);
  bar(t,prow,[.404,.062,.084,.970],u=>[.016*smooth((u-.6)/.3),-.012*smooth((u-.86)/.1),1]);twin(()=>{const p=prow(.560,.452,0),q=p[2]-dz(0);drum([.560,.452,q],'z',[[.084,-.02],[.082,-.090],[.066,-.130],[.036,-.156],[.0005,-.164]],...chrome,close?20:hi?10:6);if(hi)blob(prow,[[.680,.556,.592],[.694,.546,.602],[.776,.548,.600],[.790,.558,.590]],[.98,.42,.05],LENS,.010,{n:8,across:3,r0:.012,r1:.012,rim:[.007,...chrome,.012]});});
  // ---- the tail: a plated blade down each corner, two round lamps in it; the gate ----
  twin(()=>{blob(stern,[[.760,.500,.880],[.776,.480,.950],[.858,.484,.968],[.876,.504,.930]],...chrome,.012,{n:close?12:5,across:close?6:3,r0:.02,r1:.02});for(const y of [.600,.720])disc(stern,.820,y,.026,!hi?[[.036,.0005,.010,ruby,LIGHT]]:[[.044,.036,.006,...chrome],[.036,.018,.014,ruby,LIGHT],[.018,.0005,.028,ruby,LIGHT]]);});
  bar(t,stern,[.404,.058,.074,.965],u=>[.010*smooth((u-.6)/.3)+.012*smooth((u-.74)/.1),-.010*smooth((u-.86)/.1),mix(1,1.2,smooth((u-.7)/.12))]);
  if(hi){twin(()=>{joint(stern,[[0,.500],[.700,.500],[.730,.530],[.730,.860]],.0046);line(stern,[[0,.700],[.34,.700],[.720,.700]],.0080,...chrome,.008);grid(g,range(4,v=>range(close?8:4,u=>bonnet(mix(S.cabin.d-.075,S.length-.012,v),u*.780,.007))),paint,PAINT);});blob(stern,[[-.160,.556,.644],[-.150,.550,.650],[.150,.550,.650],[.160,.556,.644]],ink,satin,.006,{n:8,across:3,r0:.006,r1:.006,rim:[.007,...chrome,.010]});}
  // ---- the sweep between the two colours, four ports over the wing, two doors ----
  twin(()=>line(side,lines(SPEAR),hi?.0125:.018,...chrome,.008));if(hi)twin(()=>{for(let j=0;j<4;j++)blob(side,[[1.000+j*.150,.838,.852],[1.014+j*.150,.830,.862],[1.090+j*.150,.830,.862],[1.104+j*.150,.838,.852]],deep,grille,.006,{n:close?9:5,across:3,r0:.010,r1:.010,rim:[.008,...chrome,.012]});line(side,[[1.30,.226],[2.4,.224],[3.50,.226]],.0110,...chrome,.004);});
  joint(side,[[W-.02,.930],[W-.05,.860],[W-.06,.290],[W-.03,.246],[2.720,.246],[2.760,.290],[2.770,.920]]);if(hi)joint(side,[[2.770,.290],[2.800,.246],[3.380,.246],[3.460,.340],[3.540,.520],[3.560,.880]]);handle(2.560,.800);handle(3.330,.800);under([.52],4.98);mirror(W-.04,.975,1.060);
  if(!far){joint(bonnet,[[.100,0],[.100,.540],[.150,EQ(.15)-.02],[.60,EQ(.60)],[1.10,EQ(1.1)],[LQ-.03,EQ(1.4)],[LQ,.660],[LQ+.004,0]],.0052);slats(t,1.450,.66);if(hi)g.loft([[.060,.10],[.100,.8],[.220,1],[.420,.5],[.560,.10]].map(([d,m])=>({x:0,z:dz(d),w:.034*m,top:bonnet(d,0)[1]+.004+.040*m,bot:bonnet(d,0)[1]-.010,e:2.2})),{seg:close?12:6,sub:close?2:1,c:chrome[0],m:chrome[1]});}
  // ---- the glass: an upright post at the corner, a broad one that leans back over the hip, ribs on the roof behind it ----
  twin(()=>{const w=hi?.0085:.018;post(t,Q,W+.004,W+.004,.022,[paint,PAINT]);if(hi)for(const s of [-1,1])line(P,[[W+.004+s*.022,belt(W)],[W+.004+s*.020,rail(W)[1]-.03]],.0060,...chrome,.010);if(hi)line(P,[[W+.200,belt(W+.2)],[W+.160,T(W+.16)]],.0062,...chrome,.009);
   post(t,Q,3.560,3.260,.080,[paint,PAINT],.008,hi?7:3);
   line(P,[[W+.03,belt(W)],[W+.03,T(W+.03)-.02],[W+.070,T(W+.07)],...range(close?6:3,v=>{const d=mix(W+.14,3.00,v);return [d,T(d)];}),[3.150,T(3.15)-.020],[3.300,mix(T(3.3),belt(3.3),.40)],[3.440,mix(T(3.44),belt(3.44),.86)],[3.460,belt(3.46)],[2.60,belt(2.6)],[W+.03,belt(W)]],w,...chrome,.012);
   line(P,[[3.650,belt(3.65)],[3.480,mix(T(3.48),belt(3.48),.44)],[3.360,T(3.36)],[3.80,T(3.8)],[4.140,T(4.14)],[4.300,T(4.3)-.020],[4.450,mix(T(4.45),belt(4.45),.50)],[4.550,belt(4.55)+.020],[4.200,belt(4.2)],[3.650,belt(3.65)]],w,...chrome,.012);
   if(hi)line(P,range(close?16:8,v=>{const d=mix(W-.02,4.46,v);return [d,rail(d)[1]-.018];}),.0066,...chrome,.010);});
  if(hi)for(let j=0;j<(close?6:3);j++){const v=mix(.70,.97,j/(close?5:2));twin(()=>g.tube(range(close?9:5,u=>{const p=screen(1,v,u*.90);return [p[0],p[1]+.002,p[2]];}),.0085,.0066,{sides:close?5:3,c:chrome[0],m:chrome[1]}));}screens(t,{back:.86});}});

export const pack=donorPack([
 {pack:pony,car:'pony',cars:{mustang65:{open:true,after:plate('PONY 65',.345,.016)}}},
 {pack:falcon,car:'falcon',cars:{falcon64:{open:true,after:both(rings(.022,.010,RED),plate('DART 64',.620,.014))}}},
 {pack:ville,car:'ville',cars:{deville63:{open:true,after:both(rings(.022,.062,[.80,.79,.75]),plate('GALA 63',.600,.014))}}},
 {pack:estate,car:'estate',cars:{buick57:{open:true,after:both(rings(.036,.072,[.80,.80,.77]),plate('VOTE 57',.600,.016))}}},
]);
