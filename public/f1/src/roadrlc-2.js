// The club's two-seaters on shells of their own (road100-tailor.js): the Corvettes of 1962, 1963 and 1965 and the Thunderbird of 1957.
// From photographs of the castings and of the cars and from published dimensions; no scans, no third-party meshes, no marks.
import {donorPack} from './road100-donor.js?v=3';
import {opened} from './road100-open.js?v=1';
import {tailor,shell} from './road100-tailor.js?v=2';
import {flank,hemOf,curve,fit,frame,wipers} from './road100-sport.js?v=2';
import {mix,unit,smooth,bump} from './road100-trim.js?v=1';

const FIVE={polished:true,count:5,width:.0340,lip:.034,twist:0,dish:.030,taper:[1.0,.92,.95,1.30],caliper:'#1c1d20',cap:'#e0e3e6'};
export const rings=(o,w,c)=>(ctx,{enamel},{hoop})=>{for(const k of [0,1]){const R=k?ctx.G.rR:ctx.G.rF;hoop(ctx,k,[[R-o,.0010],[R-o-.002,.0060],[R-o-w,.0060],[R-o-w-.002,.0010]],c,enamel);}};
export const plate=(word,y,l=.014)=>(ctx,kit,{tag})=>{if(ctx.hero)tag(ctx,y,ctx.stern(0,y,l)[2],1,word,[.012,.012,.013],[.86,.86,.84],.250,.074);};
export const both=(...f)=>(...a)=>f.forEach(q=>q(...a));
export const RED=[.72,.016,.020],PALE=[.80,.79,.75];

// ==== Corvette, 1963 to 1967: a crease all round the body, a wing that rises over each wheel, a beak over a low mouth, lamps under lids ====
const LID2=1.500,EDGE2=d=>mix(.500,.560,unit(d/1.4)),CREASE=curve([[0,.560],[.80,.625],[2.2,.655],[3.3,.690],[4.42,.700]]);
// The coupe: a screen that stands further back, a roof that is highest over the seats and runs down in one long curve to the tail, wings that rise
// over the wheels above the lid.
const COUPE63={
 body:[[0,.575,.590,.760],[.05,.612,.634,.802],[.16,.664,.704,.838],[.40,.732,.806,.872],[.80,.788,.872,.896],[1.20,.816,.856,.888],[1.60,.844,.832,.870],[2.10,.850,.828,.862],[2.60,.858,.858,.872],[3.00,.872,.908,.896],[3.30,.874,.926,.904],[3.70,.852,.896,.888],[4.00,.820,.846,.858],[4.25,.788,.800,.816],[4.420,.768,.770,.786]],
 roof:[[1.740,.890],[1.860,.984],[1.970,1.078],[2.070,1.156],[2.190,1.208],[2.360,1.236],[2.580,1.246],[2.800,1.240],[3.020,1.218],[3.220,1.180],[3.420,1.122],[3.620,1.046],[3.800,.964],[3.930,.900],[4.020,.854]],
 cabin:{a:1.700,b:2.070,c:2.940,d:4.040,base:.710,roof:.530,door:2.740,quarter:3.560,taper:.34,crown:.034,round:.120,blend:.20,margin:[.920,.7],trim:.010,header:.036,closed:true,frit:.90,pull:[.13,.085,-.05,-.02]},
 seat:2.560,
};
const c2=(name,o)=>tailor(name,{wheel:o.wheel,lid:{LID:LID2,EDGE:EDGE2,half:.500,high:.830,lip:9,D:.060,Y:-.170,start:.180,shelf:-.080,floor:.300,also:(x,y,d)=>o.open&&Math.abs(x)<.285&&y>.72&&d>.54&&d<1.49},
 shape:fit({...shell,front:.800,length:4.420,arches:[[.400,.010,0,1],[.412,.010,0,1]],
  shoulderAt(d){const e=1-smooth(d/.40),b=smooth((d-3.5)/.7);return [.130-.050*e-.040*b,.090-.055*e-.030*b];},
  body:[[0,.575,.590,.760],[.05,.606,.626,.802],[.16,.646,.684,.838],[.40,.698,.770,.872],[.80,.754,.836,.894],[1.20,.796,.826,.886],[1.60,.834,.810,.870],[2.10,.842,.812,.864],[2.60,.852,.838,.874],[3.00,.866,.882,.896],[3.30,.866,.896,.902],[3.70,.846,.870,.886],[4.00,.814,.828,.858],[4.25,.782,.790,.820],[4.420,.764,.766,.790]],
  nose:[[.240,.190],[.320,.120],[.400,.074],[.480,.040],[.548,0],[.575,.008],[.590,.030]],tail:[[.290,.170],[.370,.100],[.460,.062],[.560,.040],[.660,.020],[.720,.004],[.766,0]],sweep:[.200,.120],
  roof:[[1.620,.900],[1.780,1.010],[1.920,1.110],[2.050,1.184],[2.220,1.226],[2.420,1.238],[2.640,1.224],[2.900,1.176],[3.200,1.090],[3.500,.996],[3.760,.916],[3.980,.850]],
  cabin:{a:1.560,b:2.020,c:2.640,d:4.080,base:.700,roof:.500,door:2.560,quarter:3.060,taper:.36,crown:.030,round:.120,blend:.20,margin:[.920,.7],trim:.010,header:.036,closed:true,frit:.90,pull:[.13,.085,-.05,-.02]},
  seat:2.500,trimming:o.trimming,columns:18,
  // two ridges of the wings, a dome down the middle of the bonnet, a crisp edge round the tail
  bonnet(d,x,{yc,yh,f}){const s=smooth((d-.06)/.30),front=1-smooth((d-1.50)/.12);return yc+(yh-yc)*smooth((x-.300)/.330)+front*s*(.022*(1-smooth((x-.150)/.110))-.012*bump(x-.420,.10));},
  sideWidth:flank({c:CREASE,soft:()=>1.7,roll:.040,edge:()=>2.6,tuck:.050,add:(d,y)=>-.010*smooth((CREASE(d)-.03-y)/.10),lip:.018}),...o.open?{}:COUPE63,
  hem:hemOf(4.420,.232,.270,.330),floor:d=>d<.50?.260:d>3.95?.320:.222},[.360,.373])(2.500),
 parts:t=>{const {ctx,hi,close,hero,far,prow,stern,side,line,blob,twin,mouth,crate,joint,under,handle,silver,ink,satin,gloss,bonnet,range,ruby,LIGHT,chrome,disc,clear,LENS,g,dz,paint,PAINT,grid,screen,pane,rail,rod,drum,deep,grille,pick,beam}=t,open=o.open,B=(d,x,l=0)=>bonnet(d,x,l);
  // ---- the nose: a pair of low mouths of level bars, a thin blade over each that turns up round the corner, lids over the lamps ----
  mouth(prow,[[.050,.330,.462],[.090,.318,.470],[.500,.322,.470],[.640,.340,.462],[.690,.372,.440]],.012,[deep,grille],.004);
  twin(()=>{if(!hi)return;for(let j=0;j<(close?5:3);j++){const y=mix(.346,.450,j/(close?4:2));line(prow,[[.060,y],[.360,y],[mix(.660,.680,1-Math.abs(j-2)/2),y]],.0050,...silver,.016);}
   blob(prow,[[.560,.360,.430],[.572,.352,.438],[.660,.354,.436],[.674,.364,.426]],clear,LENS,.020,{n:close?8:4,across:3,r0:.012,r1:.012,rim:[.007,...chrome,.012]});});
  beam(prow,.900,[[.470,-.004],[.475,.026],[.500,.044],[.524,.030],[.530,-.004]],u=>[.034*smooth((u-.40)/.46),-.004,mix(1,.8,smooth((u-.6)/.3))],chrome,.150);
  if(hi)twin(()=>blob(prow,[[.180,.380,.500],[.192,.366,.520],[.224,.366,.520],[.236,.380,.500]],...chrome,.050,{n:close?8:5,across:close?5:3,r0:.018,r1:.018}));
  if(hi)twin(()=>{const p=[[.030,.430],[.030,.700],[.165,.690],[.185,.450],[.030,.430]];joint(bonnet,p,.0050);if(close)line(bonnet,[[.108,.445],[.100,.695]],.0040,deep,grille,.003);});
  // ---- the tail: two round lamps a side let into the panel under the crease, short blades, the lid of the filler ----
  twin(()=>{for(const x of [.420,.590])disc(stern,x,.620,.006,!hi?[[.054,.0005,.008,ruby,LIGHT]]:[[.064,.054,.006,...chrome],[.054,.046,.018,...chrome],[.046,.022,.006,ruby,LIGHT],[.022,.0005,.018,x<.5?ruby:clear,x<.5?LIGHT:LENS]]);});
  beam(stern,.880,[[.416,-.004],[.421,.030],[.446,.050],[.470,.036],[.476,-.004]],u=>[.026*smooth((u-.50)/.36),-.002,mix(1,.8,smooth((u-.6)/.3))],chrome,.270);
  if(hi)twin(()=>blob(stern,[[.300,.360,.470],[.312,.346,.490],[.344,.346,.490],[.356,.360,.470]],...chrome,.056,{n:close?8:5,across:close?5:3,r0:.018,r1:.018}));
  if(hi)blob(stern,[[-.150,.462,.548],[-.140,.456,.554],[.140,.456,.554],[.150,.462,.548]],ink,satin,.004,{n:close?8:4,across:3,r0:.006,r1:.006,rim:[.006,...chrome,.008]});
  if(hi)twin(()=>drum([.330,.300,4.36],'z',[[.0005,-.30],[.034,-.30],[.034,.02],[.029,.024],[.026,-.02],[.0005,-.03]],...chrome,close?16:8));
  // ---- the flank: a door, slots behind the front wheel, a plated pipe under the sill ----
  if(hi){twin(()=>{const s=open?[[1.390,0],[1.470,0],[1.550,0]]:[];for(const [d] of s)blob(side,[[d,.440,.600],[d+.012,.430,.612],[d+.034,.424,.604],[d+.044,.430,.590]],deep,grille,.004,{n:close?8:4,across:3,r0:.008,r1:.008,rim:!close?null:[.006,...silver,.008]});
    if(!open)for(const y of [.470,.560])blob(side,[[1.330,y,y+.040],[1.350,y-.006,y+.048],[1.560,y-.002,y+.034],[1.600,y+.006,y+.020]],deep,grille,.004,{n:close?8:4,across:3,r0:.010,r1:.010,rim:!close?null:[.005,...silver,.008]});});}
  twin(()=>{rod([[.780,.250,1.230],[.850,.232,1.330],[.866,.232,1.460],[.866,.232,2.800],[.850,.232,2.880]],.034,...chrome,pick(14,10,6,4));if(close)for(let j=0;j<16;j++)drum([.866,.232,1.50+j*.084],'z',[[.034,-.014],[.0385,-.008],[.0385,.008],[.034,.014]],...chrome,hero?14:10);});
  joint(side,open?[[1.720,.806],[1.690,.720],[1.680,.310],[1.710,.262],[2.560,.262],[2.620,.300],[2.640,.720],[2.620,.820]]:[[1.880,.826],[1.850,.720],[1.840,.310],[1.870,.262],[2.640,.262],[2.700,.300],[2.735,.720],[2.728,.850]]);
  handle(open?2.400:2.500,open?.742:.756);under([],4.3);
  // ---- the bonnet: its shut line, the dummy vents of the coupe or a scoop with a dark mouth ----
  if(far)return;
  joint(bonnet,[[.200,0],[.200,.330],[.250,EDGE2(.25)-.03],[.60,EDGE2(.60)],[1.10,EDGE2(1.1)],[LID2-.03,EDGE2(1.4)],[LID2,.500],[LID2+.004,0]],.0050);
  if(close)for(let j=0;j<10;j++)twin(()=>line(bonnet,[[open?1.535:1.590,.040+j*.052],[open?1.560:1.625,.040+j*.052]],.0075,deep,grille,.003));
  if(!open&&!o.racer)twin(()=>blob(bonnet,[[.62,.200,.360],[.66,.186,.376],[.98,.176,.366],[1.02,.190,.350]],ink,satin,.005,{n:close?10:5,across:close?4:3,r0:.02,r1:.02,rim:[.007,...silver,.010]}));
  if(!open&&!o.racer&&hi)twin(()=>{for(let j=0;j<(close?7:4);j++){const d=mix(.670,.970,j/(close?6:3));line(bonnet,[[d,.200],[d,.354]],.0055,...silver,.011);}});
  if(open&&hi){g.loft([[.560,.03],[.640,.6],[.900,1],[1.300,1],[1.440,.7],[1.480,.1]].map(([d,m])=>({x:0,z:dz(d),w:.270*mix(.9,1,m),top:B(d,0)[1]+.004+.040*m,bot:B(d,0)[1]-.030,e:3.4})),{seg:close?18:10,sub:close?2:1,c:paint,m:PAINT});}
  if(hi){const p=B(4.000,0);disc((x,y,l)=>[x,p[1]+.006+l,dz(3.950+y)],0,0,0,[[.090,.082,.002,...chrome],[.082,.0005,.006,paint,PAINT]]);}
  if(hi)twin(()=>{const D=open?0:.120;rod([[.760,.840,1.900+D],[.820,.880,1.880+D],[.850,.905,1.870+D]],.0075,...chrome,6);disc((x,y,l)=>[.862+x,.935+y,dz(1.880+D)+l*2],0,0,0,[[.052,.046,.006,...chrome],[.046,.0005,.008,...chrome]]);disc((x,y,l)=>[.862-x,.935+y,dz(1.880+D)-l*2],0,0,0,[[.052,.040,.010,...chrome],[.040,.0005,.022,...chrome]]);});
  if(open){frame(t,...silver,.0130);wipers(t,...silver);return;}
  // ---- the coupe's glass: two panes part by a ridge down the tail, a small one behind each door, bright lines round them ----
  const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.003));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.040,belt=d=>B(d,.700)[1]+.004,K=[[.012,.016,.022],t.C(.10,.02,.92)];
  const W2=(v,u)=>{const v0=mix(.050,.520,v),p=screen(2,v0,mix(.075,mix(.93,.70,v**1.4),u));return [p[0],p[1]+.005,p[2]];};
  twin(()=>{grid(g,range(pick(14,10,6,3),v=>range(pick(10,8,4,2),u=>W2(v,u))),...K,false);
   if(hi)g.tube([...range(7,v=>W2(v,0)),...range(5,u=>W2(1,u)),...range(7,v=>W2(1-v,1)),...range(5,u=>W2(0,1-u))].map(p=>[p[0],p[1]+.002,p[2]]),.0062,.0052,{sides:close?5:3,c:chrome[0],m:chrome[1]});
   if(close)g.tube([...range(8,v=>{const p=screen(0,mix(.02,.97,v),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,v=>{const p=screen(0,.985,mix(.93,0,v));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:chrome[0],m:chrome[1]});
   // (the broad painted post behind the door, with a pair of slots in it, and the shoulder under the glass that comes round from the tail)
   grid(g,range(hi?6:3,v=>range(hi?4:2,q=>{const d=mix(2.712,3.080,q);return P(d,mix(belt(d)-.02,rail(d)[1]+.010,v),.006);})),paint,PAINT,true);
   if(hi)for(const q of [0,1]){const d=2.850+q*.058;line(P,[[d+.016,belt(d)+.080],[d-.020,T(d)-.100]],.0110,ink,satin,.010);}
   const F=d=>mix(.990,.968,unit((d-3.09)/.42)),up=d=>Math.max(F(d)+.004,T(d)+.030-.120*unit((d-3.34)/.17)**2.2);
   grid(g,range(pick(8,6,4,2),t=>{const d=mix(3.060,3.580,t);return range(hi?2:1,q=>P(d,mix(belt(d)-.02,Math.min(F(d)+.002,rail(d)[1]),q),.008));}),paint,PAINT,true);
   grid(g,range(pick(12,9,6,3),t=>{const d=mix(3.090,3.510,t);return range(hi?4:2,q=>P(d,mix(F(d),up(d),q),.011));}),...K,true);
   if(hi)line(P,[[3.090,F(3.09)],[3.084,T(3.09)+.008],[3.110,up(3.11)],...range(close?6:3,t=>{const d=mix(3.18,3.46,t);return [d,up(d)];}),[3.505,mix(F(3.5),up(3.5),.5)],[3.490,F(3.49)],[3.300,F(3.3)],[3.090,F(3.09)]],.0066,...chrome,.014);
   if(hi)line(P,[[1.950,belt(1.95)],[2.060,T(2.06)-.02],[2.130,T(2.13)],[2.300,T(2.3)],[2.480,T(2.48)],[2.660,T(2.66)-.004],[2.695,T(2.69)-.030],[2.690,mix(T(2.69),belt(2.69),.5)],[2.660,belt(2.66)],[2.300,belt(2.3)],[1.950,belt(1.95)]],.0072,...chrome,.008);
   if(hi)line(P,[[2.190,belt(2.19)],[2.165,T(2.17)-.02]],.0065,...chrome,.008);});
  void gloss;}});
const SLOTS={...FIVE};
const v63=c2('v63',{wheel:SLOTS,trimming:['#1b1b1e','#101012']}),roof65=c2('v65',{open:true,wheel:{polished:true,count:10,width:.0200,lip:.026,twist:0,dish:.020,taper:[1.0,1.0,1.0,1.1],caliper:'#1c1d20',cap:'#c8ccd0',tone:'#c8ccd0'},trimming:['#1c1d20','#101114']});
const v65=opened(roof65,'v65',{foot:[1.600,.700],top:[1.960,.560,1.215],bow:.170,pit:[1.760,2.720],half:.640,seat:2.480,trim:['#1c1d20','#17181a','#101113'],rim:'#5a3a22'});

// ==== Corvette, 1962: two pairs of lamps in the wings, a wide low mouth, a hollow in each flank, a tail with a crisp edge, the hard top ====
const LID1=1.420,EDGE1=d=>mix(.470,.570,unit(d/1.4)),LOW=curve([[1.120,.420],[1.34,.330],[1.90,.318],[2.50,.420],[2.660,.560]]),HIGH=curve([[1.120,.436],[1.24,.610],[1.50,.664],[2.10,.676],[2.660,.586]]);
const v62=tailor('v62',{wheel:FIVE,lid:{LID:LID1,EDGE:EDGE1,half:.470,high:.860,lip:9,D:-.010,Y:-.145,start:.150,shelf:-.050,floor:.300},
 shape:fit({...shell,front:.660,length:4.360,arches:[[.366,.010,0,1],[.372,.010,0,1]],
  shoulderAt(d){const e=1-smooth(d/.30),b=smooth((d-3.3)/.7);return [.150-.030*e-.070*b,.120-.030*e-.070*b];},
  body:[[0,.640,.690,.770],[.05,.676,.736,.812],[.16,.718,.782,.846],[.40,.754,.822,.876],[.66,.776,.842,.890],[1.10,.808,.842,.892],[1.50,.838,.828,.886],[2.10,.842,.822,.882],[2.60,.838,.830,.884],[3.00,.828,.846,.890],[3.30,.814,.846,.886],[3.70,.790,.826,.868],[4.00,.768,.798,.844],[4.25,.746,.768,.816],[4.360,.736,.752,.796]],
  nose:[[.240,.150],[.320,.080],[.400,.030],[.500,.004],[.580,0],[.690,.030]],tail:[[.270,.170],[.350,.100],[.440,.060],[.560,.036],[.660,.012],[.720,0],[.752,.004]],sweep:[.130,.090],
  relief(a,y,dir){return dir<0?.040*smooth((a-.52)/.14)*smooth((y-.50)/.08)-.030*(1-smooth((a-.62)/.10))*smooth((y-.36)/.03)*(1-smooth((y-.55)/.04)):0;},
  roof:[[1.560,.900],[1.680,1.030],[1.790,1.134],[1.890,1.196],[2.050,1.236],[2.300,1.252],[2.500,1.242],[2.660,1.198],[2.790,1.110],[2.900,.990],[2.980,.880]],
  cabin:{a:1.500,b:1.880,c:2.560,d:3.040,base:.720,roof:.540,door:2.500,quarter:2.560,drop:.060,crown:.036,round:.150,blend:.20,margin:[.900,.960],wrap:1.780,trim:.010,header:.044,pillarless:true,frit:.88},
  seat:2.220,trimming:['#1c1d21','#101114'],columns:12,
  bonnet(d,x,{yc,yh}){const s=smooth((d-.05)/.3),front=1-smooth((d-1.46)/.12),b=smooth((d-3.0)/.5);return yc+(yh-yc)*smooth((x-mix(.360,.560,b))/mix(.260,.150,b))+front*s*(.014*bump(x-.300,.060)-.010*bump(x-.440,.080));},
  sideWidth:flank({c:()=>.700,soft:()=>1.25,roll:.034,tuck:.046,add:(d,y)=>-.030*smooth((y-LOW(d))/.030)*smooth((HIGH(d)-y)/.030)*smooth((d-1.12)/.05)*(1-smooth((d-2.56)/.12)),lip:.014}),
  hem:hemOf(4.360,.240,.290,.340),floor:d=>d<.50?.280:d>3.9?.330:.230},[.325,.331])(2.591),
 parts:t=>{const {hi,close,hero,far,prow,stern,side,line,blob,twin,mouth,crate,joint,trim,under,handle,silver,ink,satin,bonnet,range,ruby,LIGHT,chrome,disc,clear,LENS,g,dz,paint,PAINT,grid,screen,pane,rail,rod,deep,grille,beam,mirror}=t,B=bonnet;void paint;void PAINT;
  mouth(prow,[[-.02,.372,.520],[.420,.374,.520],[.560,.390,.510],[.640,.420,.486]],.018,[deep,grille],.010);
  crate(prow,.600,.380,.514,8,16,{l:.020,w:.0036,c:[[.40,.41,.42],satin],taper:u=>1-.10*Math.abs(2*u-1)**2});
  // ---- two lamps a side in bright rings, under one brow; a scoop at each corner; blades that wrap the corners ----
  twin(()=>{for(const x of [.500,.672])disc(prow,x,.630,.006,!hi?[[.072,.0005,.010,clear,LENS]]:[[.084,.074,.004,...chrome],[.074,.068,.024,...chrome],[.068,.030,.014,clear,LENS],[.030,.0005,.024,clear,LENS]]);
   if(hi)blob(prow,[[.690,.400,.486],[.704,.388,.500],[.760,.394,.496],[.774,.410,.480]],deep,grille,.006,{n:close?8:4,across:3,r0:.014,r1:.014,rim:[.008,...chrome,.010]});});
  beam(prow,.930,[[.306,-.004],[.311,.032],[.338,.052],[.366,.036],[.372,-.004]],u=>[.016*smooth((u-.50)/.36),-.004,1],chrome,.180);
  if(hi)twin(()=>blob(prow,[[.200,.306,.420],[.212,.292,.446],[.246,.292,.446],[.258,.306,.420]],...chrome,.056,{n:close?8:5,across:close?5:3,r0:.018,r1:.018}));
  // ---- the tail: two round lamps a side under the crease, a plate in a bright frame, blades ----
  twin(()=>{for(const x of [.480,.630])disc(stern,x,.630,.006,!hi?[[.048,.0005,.010,ruby,LIGHT]]:[[.058,.049,.006,...chrome],[.049,.043,.020,...chrome],[.043,.0005,.018,ruby,LIGHT]]);});
  beam(stern,.900,[[.350,-.004],[.355,.030],[.382,.050],[.410,.034],[.416,-.004]],u=>[.020*smooth((u-.50)/.36),-.002,1],chrome,.230);
  if(hi)blob(stern,[[-.150,.436,.524],[-.140,.430,.530],[.140,.430,.530],[.150,.436,.524]],ink,satin,.006,{n:close?8:4,across:3,r0:.006,r1:.006,rim:[.006,...chrome,.010]});
  if(hi)joint(stern,[[0,.560],[.300,.560],[.330,.590],[.330,.730]],.0044);
  // ---- the hollow of the flank, its bright edge, a row of slats at its front ----
  const e=range(close?16:7,v=>{const d=mix(1.130,2.640,v);return [d,HIGH(d)];});trim([...e,...range(close?16:7,v=>{const d=mix(2.640,1.130,v);return [d,LOW(d)];}),e[0]],.0070,silver,.007);
  if(hi)twin(()=>{for(let j=0;j<(close?6:3);j++){const y=.430+j*(close?.032:.064);line(side,[[1.190,y],[1.420,y+.004]],.0080,...silver,.010);}});
  joint(side,[[1.720,.800],[1.690,.720],[1.680,.320],[1.710,.272],[2.460,.272],[2.500,.310],[2.520,.720],[2.510,.810]]);handle(2.330,.744);if(hi)twin(()=>line(side,[[1.10,.258],[2.8,.258]],.0090,...chrome,.004));under([.56],4.16);mirror(1.720,.900,.955);
  if(far)return;
  joint(bonnet,[[.140,0],[.140,.300],[.190,EDGE1(.19)-.03],[.60,EDGE1(.60)],[1.10,EDGE1(1.1)],[LID1-.03,EDGE1(1.4)],[LID1,.480],[LID1+.004,0]],.0050);joint(bonnet,[[3.120,0],[3.120,.480],[3.170,.510],[4.10,.480],[4.300,.330]],.0046);
  if(hi)twin(()=>line(bonnet,[[.120,.560],[.300,.640],[.480,.690]],.0100,...chrome,.012));
  if(close)for(let j=0;j<10;j++)twin(()=>line(bonnet,[[1.455,.040+j*.052],[1.480,.040+j*.052]],.0075,deep,grille,.003));wipers(t,...silver);
  // ---- the glass: the screen turns the corner to an upright post; the hard top's bright foot ----
  const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.003));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.046,belt=d=>B(d,.720)[1]+.004,W=1.780;
  twin(()=>{grid(g,range(hi?5:2,v=>[-1,1].map(s=>P(W+s*.018,mix(belt(W)-.02,rail(W)[1]-.006,v),.006))),...silver,true);
   if(hi)line(P,[[W+.02,belt(W)],[W+.024,T(W+.02)-.02],[W+.060,T(W+.06)],[2.10,T(2.1)],[2.400,T(2.40)],[2.500,T(2.5)-.01],[2.530,mix(T(2.53),belt(2.53),.4)],[2.550,belt(2.55)],[2.20,belt(2.2)],[W+.02,belt(W)]],.0066,...chrome,.008);
   if(hi)line(P,[[2.030,belt(2.0)],[2.010,T(2.0)-.01]],.0055,...chrome,.008);
   if(close){g.tube([...range(8,v=>{const p=screen(0,.985,v);return [p[0],p[1]+.006,p[2]];})],.0070,.0058,{sides:hero?6:4,c:chrome[0],m:chrome[1]});g.tube(range(10,v=>{const p=screen(0,.016,v);return [p[0],p[1]+.008,p[2]];}),.0070,.0058,{sides:hero?6:4,c:chrome[0],m:chrome[1]});
    g.tube(range(12,v=>{const p=screen(2,.985,v*.99);return [p[0],p[1]+.008,p[2]];}),.0080,.0066,{sides:hero?6:4,c:chrome[0],m:chrome[1]});g.tube([...range(8,v=>{const p=screen(2,.04,v*.95);return [p[0],p[1]+.005,p[2]];}),...range(8,v=>{const p=screen(2,mix(.04,.96,v),.95);return [p[0]+.003,p[1]+.004,p[2]];})],.0062,.0052,{sides:hero?6:4,c:chrome[0],m:chrome[1]});}});
  void rod;void dz;}});

// ==== Thunderbird, 1957: hooded lamps over a broad mouth of squares, fins that start at the door and lean out, great round tail lamps ====
const LIDT=1.400,EDGET=d=>mix(.480,.600,unit(d/1.3)),FINLINE=curve([[2.20,.790],[2.9,.800],[3.6,.812],[4.48,.838]]);
const makeBird=original=>opened(tailor('t57',{wheel:{...FIVE,taper:[.60,.95,1.45,2.05],width:.0400,lip:.026,dish:.014},lid:{LID:LIDT,EDGE:EDGET,half:.480,high:.930,lip:9,D:-.030,Y:-.080,start:.120,shelf:-.020,floor:.320,also:(x,y,d)=>Math.abs(x)<.345&&y>.86&&d>.60&&d<1.26},
 shape:fit({...shell,front:.640,length:4.480,arches:[[.360,.004,0,1],[.366,.010,0,1]],
  shoulderAt(d){const e=1-smooth(d/.30),b=smooth((d-2.6)/.8);return [.110-.030*e-.086*b,.090-.030*e-.074*b];},
  body:[[0,.760,.850,.826],[.05,.790,.872,.858],[.20,.826,.888,.880],[.64,.866,.904,.892],[1.10,.898,.914,.897],[1.46,.922,.912,.896],[2.00,.916,.904,.893],[2.40,.912,.902,.893],[2.70,.912,.916,.896],[3.00,.912,.940,.900],[3.30,.906,.962,.904],[3.70,.888,.984,.904],[4.10,.850,1.000,.898],[4.32,.814,1.006,.888],[4.480,.776,1.004,.876]],
  nose:[[.290,.090],[.370,.062],[.450,.034],[.560,.010],[.700,.004],[.780,0],[.850,.012]],tail:[[.300,.170],[.390,.090],[.480,.050],[.600,.044],[.760,.046],[.870,.040],[.955,.012],[1.004,0]],sweep:[.050,.050],dish:true,
  relief(a,y,dir){return dir<0?-.036+.060*smooth((a-.64)/.14)*smooth((y-.600)/.12)-.022*(1-smooth((a-.66)/.10))*smooth((y-.46)/.03)*(1-smooth((y-.70)/.04)):-.054+.050*smooth((a-.58)/.12)*smooth((y-.52)/.10);},
  roof:[[1.560,1.000],[1.800,1.120],[2.100,1.140],[2.400,1.120],[2.700,1.040],[2.900,.960]],cabin:{a:1.500,b:1.860,c:2.500,d:3.000,base:.700,roof:.560,door:2.50,quarter:2.70,drop:.1,crown:.03,round:.10,blend:.2,margin:[.92,.8],trim:.012,header:.04,frit:1.02},
  seat:2.200,trimming:['#d8d6ce','#8e8c86'],columns:16,
  bonnet(d,x,{yc,yh}){const s=smooth((d-.05)/.2),front=1-smooth((d-1.44)/.12),b=smooth((d-2.7)/.6);return yc+(yh-yc)*smooth((x-mix(.520,.655,b))/mix(.230,.150,b))-b*.030*unit(x/.62)**2.4*(1-smooth((x-.66)/.10))-front*s*.012*bump(x-.580,.060)+front*s*.008*bump(x,.05);},
  // (the fin's face stands proud of the flank over a crease that starts in the door)
  sideWidth:flank({c:d=>.700+.03*smooth((d-2)/2),soft:d=>1-.8*smooth((d-2.6)/.8),roll:.030,tuck:.048,add:(d,y)=>smooth((d-2.10)/.55)*(.030*unit((y-FINLINE(d))/.150)-.026*smooth((FINLINE(d)-y)/.026)*(1-smooth((FINLINE(d)-.14-y)/.14)))-.012*bump(d-.36,.30)*bump(y-.60,.09),lip:.013}),
  hem:hemOf(4.480,.270,.330,.380),floor:d=>d<.50?.320:d>3.9?.370:.262},[.295,.335])(2.591),
 parts:t=>{const {hi,close,hero,far,prow,stern,side,line,blob,twin,mouth,crate,joint,trim,under,handle,silver,ink,satin,bonnet,range,ruby,LIGHT,chrome,disc,clear,LENS,g,dz,paint,PAINT,grid,rod,drum,deep,grille,beam,pick}=t,B=bonnet;
  const zinc=original?[[.59,.61,.58],t.kit.METAL]:chrome;
  mouth(prow,[[-.02,.440,.700],[.300,.440,.692],[.480,.448,.672],[.580,.476,.636],[.622,.510,.600]],.020,original?[[.175,.183,.167],t.kit.METAL]:[deep,grille],.010);if(hi)twin(()=>{const top=x=>mix(.698,.690,unit(x/.3))-.052*smooth((x-.28)/.32),a=close?17:8,b=close?8:4;for(let j=0;j<a;j++){const x=(j+.5)*.605/a,k=smooth((x-.46)/.16);line(prow,[[x,.446+.050*k],[x,top(x)-.004]],.0044,...silver,.018);}for(let j=1;j<b;j++){const y=mix(.448,.690,j/b),X=y>.64?mix(.600,.30,unit((y-.640)/.050)):y<.49?.560:.605;line(prow,[[0,y],[X*.5,y],[X,y]],.0044,...silver,.020);}line(prow,[[0,.488],[.28,.488],[.560,.490]],.0100,...chrome,.026);});
  twin(()=>{const x=.706,y=.772,q=.094;
   if(original)disc(prow,x,y,.006,[[.106,.096,.004,paint,PAINT],[.096,.084,.023,paint,PAINT],
    [.084,.077,.018,...zinc],[.077,.052,.025,...zinc],[.052,.001,.033,...zinc]]);
   else disc(prow,x,y,.006,!hi?[[q,.0005,.010,clear,LENS]]:[[q*1.13,q*1.03,.004,...chrome],[q*1.03,q*.94,.024,...chrome],[q*.94,q*.42,.014,clear,LENS],[q*.42,.0005,.028,clear,LENS]]);
   if(hi)grid(g,range(pick(18,12,7),v=>{const a=mix(-.18,Math.PI+.18,v),n=.25+.75*smooth(Math.sin(Math.max(0,Math.min(Math.PI,a)))*1.3);return [[1.12,-.004],[1.16,.044*n],[1.28,.050*n],[1.50,-.004]].map(([m,l])=>prow(x+q*m*Math.cos(a),y+q*m*Math.sin(a)*.98,l));}),paint,PAINT);
   if(original&&hi)disc(prow,.313,.574,.028,[[.066,.059,.008,...zinc],[.059,.048,.024,...zinc],[.048,.036,.013,...zinc],[.036,.001,.021,...zinc]]);
   else if(hi)disc(prow,.300,.590,.030,[[.050,.040,.006,...chrome],[.040,.0005,.014,clear,LENS]]);
   // (a lamp let into the block at each end of the bumper)
   if(hi&&!original)blob(prow,[[.740,.516,.556],[.752,.508,.564],[.856,.512,.566],[.868,.520,.558]],clear,LENS,.080,{n:close?8:4,across:3,r0:.010,r1:.010,rim:[.006,...chrome,.084]});});
  // (it runs under the mouth, turns up round its corners and ends in a deep block under each lamp)
  beam(prow,.960,[[.366,-.004],[.372,.050],[.400,.080],[.436,.080],[.462,.052],[.470,-.004]],u=>[.122*smooth((u-.500)/.150),-.004-.020*smooth((u-.88)/.08),mix(1,1.32,smooth((u-.52)/.14))]);
  // ---- the tail: a great round lamp in a bright ring under each fin, a bumper that swells round the pipes ----
  twin(()=>{
   if(original){
    const lens=[.92,.071,.011];
    disc(stern,.742,.752,.012,[[.111,.099,.005,paint,PAINT],[.099,.093,.019,paint,PAINT],
     [.093,.079,.024,lens,LIGHT],[.079,.053,.035,lens,LIGHT],[.053,.042,.034,lens,LIGHT],[.042,.001,.047,lens,LIGHT]]);
   }else disc(stern,.742,.752,.012,!hi?[[.096,.0005,.010,ruby,LIGHT]]:[[.112,.098,.004,...chrome],[.098,.088,.026,...chrome],[.088,.060,.018,ruby,LIGHT],[.060,.052,.034,...chrome],[.052,.0005,.030,ruby,LIGHT]]);
   if(hi)drum([.700,.448,4.418],'z',[[.046,.010],[.046,.066],[.038,.070],[.034,.040],[.0005,.034]],...chrome,close?18:10);});
  // (a bar that stands high in the middle and steps down to a deep block at each corner, which holds the pipe)
  beam(stern,.950,[[.394,-.004],[.400,.050],[.424,.078],[.470,.078],[.494,.052],[.502,-.004]],u=>[.066*(1-smooth((u-.430)/.130)),-.006*smooth((u-.86)/.1),mix(.86,1.36,smooth((u-.45)/.12))]);
  if(hi&&!original){blob(stern,[[-.156,.590,.680],[-.146,.584,.686],[.146,.584,.686],[.156,.590,.680]],ink,satin,.004,{n:close?8:4,across:3,r0:.006,r1:.006,rim:[.007,...chrome,.010]});joint(stern,[[0,.566],[.480,.566],[.560,.600],[.590,.740]],.0044);}
  // ---- the flank: a crease that lifts into the fin, a bright strip under the door ----
  if(hi)joint(side,range(close?10:5,v=>{const d=mix(2.36,4.40,v);return [d,FINLINE(d)];}),.0034);
  joint(side,[[1.560,.890],[1.540,.800],[1.540,.360],[1.570,.310],[2.360,.310],[2.400,.350],[2.410,.890]]);if(!original)handle(2.200,.810);if(!original)trim([[1.02,.292],[2.0,.290],[2.84,.292]],.0110,chrome,.004);under([],4.2);
  // (the square mouth of a vent behind the front wheel, a row of short bright bars over it)
  if(hi&&!original)twin(()=>{blob(side,[[1.190,.545,.690],[1.206,.532,.704],[1.300,.530,.702],[1.316,.542,.688]],deep,grille,.004,{n:close?8:4,across:3,r0:.012,r1:.012,rim:!close?null:[.005,paint,PAINT,.007]});
   for(let j=0;j<(close?7:4);j++){const d=1.130+j*(close?.030:.06);line(side,[[d,.752],[d+.006,.800]],.0085,...chrome,.008);}});
  if(original){
   // A single asymmetric fairing blends into the deck behind the left seat.
   const arc=range(pick(30,20,12,7),u=>{
    const d=2.625+.874*u,w=.225*(1-.83*smooth(u)),h=.117*(1-smooth(u))**1.5;
    return range(pick(23,15,9,5),v=>{
     const q=2*v-1,x=-.35+w*q,p=B(d,x);
     return [x,p[1]-.005+h*(1-q*q)**1.4,dz(d)];
    });
   });
   grid(g,arc,paint,PAINT,false);
   grid(g,arc[0].map(([x,y,z])=>[[x,B(2.625,x)[1]-.012,z],[x,y,z]]),paint,PAINT,true);
   if(hi){
    g.loft([[1.879,.126,.424,.495],[1.954,.221,.402,.674],[2.34,.237,.396,.703],[2.55,.195,.413,.686],[2.61,.164,.431,.598]]
     .map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:4})),{seg:close?20:10,sub:1,c:[.78,.69,.49],m:satin});
   }
  }
  if(far)return;
  joint(bonnet,[[.110,0],[.110,.330],[.160,EDGET(.16)-.03],[.60,EDGET(.60)],[1.10,EDGET(1.1)],[LIDT-.03,EDGET(1.3)],[LIDT,.500],[LIDT+.004,0]],.0050);joint(bonnet,[[2.960,0],[2.960,.500],[3.010,.530],[4.20,.500],[4.400,.400]],.0046);
  // ---- the scoop in the middle of the bonnet, its dark mouth ----
  g.loft([[.620,.94,.030],[.640,1,.070],[.900,.96,.060],[1.160,.72,.026],[1.230,.4,.002]].map(([d,w,h])=>({x:0,z:dz(d),w:.330*w,top:B(d,0)[1]+h,bot:B(d,0)[1]-.030,e:3.6})),{seg:hero?20:close?14:8,sub:close?2:1,c:paint,m:PAINT});
  if(hi)g.loft([[.6185,.80],[.632,.80]].map(([d,w])=>({x:0,z:dz(d),w:.330*w,top:B(d,0)[1]+.044,bot:B(d,0)[1]+.008,e:5})),{seg:14,sub:1,c:deep,m:grille});
  if(hi)frame(t,...(original?[paint,PAINT]:chrome),original?.015:.0190);if(close&&!original)wipers(t,...silver);
  if(hi&&!original)twin(()=>{rod([[.780,.920,1.560],[.850,.950,1.545],[.880,.975,1.535]],.0080,...chrome,6);g.loft([[-.045,.30],[-.030,.78],[.010,1],[.020,.96]].map(([v,m])=>({z:dz(1.545+v),x:.892,w:.094*m,top:1.006+.040*m,bot:1.006-.040*m,e:2.1})),{seg:close?14:8,sub:1,c:chrome[0],m:chrome[1]});});}}),
 't57',{foot:[1.500,.700],top:original?[1.756,.636,1.157]:[1.720,.610,1.150],bow:original?.231:.200,pit:[1.620,2.620],half:.660,seat:2.240,trim:original?['#e4d6b9','#dfd0b3','#ae9b82']:['#e4e1d8','#cfccc2','#8e8c86'],rim:'#e4e1d8'});

const tbird=makeBird(false);
export const classicBird=donorPack([{pack:makeBird(true),car:'t57',cars:{bird57:{open:true,after:rings(.024,.014,[.80,.030,.024])}}}]);

export const pack=donorPack([
 {pack:v63,car:'v63',cars:{vette63:{open:true,after:both(rings(.040,.012,RED),plate('RIDGE 63',.505))}}},
 {pack:v65,car:'v65',cars:{vette65:{open:true,after:both(rings(.052,.013,[.58,.42,.12]),plate('CLUB 65',.505))}}},
 {pack:v62,car:'v62',cars:{vette62:{open:true,after:both(rings(.024,.014,PALE),plate('RAY 62',.480,.016))}}},
 {pack:tbird,car:'t57',cars:{bird57:{open:true,after:both(rings(.024,.014,[.80,.030,.024]),plate('CLUB 57',.636))}}},
]);
