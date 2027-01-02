// The 2026 Red Line Club's two pink cars from Japan, in the form of road26.js: the hardtop of 1972 with
// white bolted-on arches under a white bonnet, and the twin-rotor coupe of 1993. From the maker's
// photographs; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=4';
import {curve,parts26} from './road26f.js?v=4';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];

export const SHAPES26H={
 // Crisp edges fore and aft, a crease that runs back over the rear wheel, a short roof that falls straight.
 ht:{
  front:.608,length:4.135,fairing:.060,crisp:.008,clearance:.032,ownDoors:true,rhd:true,
  shoulder:[.055,.050],sill:.170,flare:[0,.5,.6],sidewall:[.006,.006],
  body:[[0,.722,.716,.752],[.05,.736,.728,.764],[.20,.762,.750,.772],[.50,.796,.776,.780],[1.00,.832,.808,.786],[1.30,.848,.822,.788],[2.0,.854,.832,.790],[2.6,.858,.836,.792],[3.1,.864,.842,.790],
   [3.44,.862,.840,.786],[3.75,.838,.822,.776],[3.98,.816,.804,.766],[4.09,.806,.794,.758],[4.135,.790,.780,.748]],
  nose:[[.265,.070],[.31,.050],[.42,.040],[.480,.030],[.500,.006],[.690,0],[.716,.006]],
  tail:[[.290,.075],[.34,.040],[.46,.022],[.62,.006],[.74,0],[.780,.006]],
  sweep:[.060,.050],
  roof:[[1.40,.985],[1.52,1.108],[1.62,1.188],[1.72,1.228],[1.88,1.248],[2.20,1.256],[2.62,1.250],[2.84,1.230],[2.98,1.182],[3.16,1.070],[3.33,.958]],pull:.06,
  cabin:{a:1.300,b:1.690,c:2.930,d:3.440,base:.700,roof:.535,door:2.440,quarter:2.885,taper:.17,crown:.036,round:.060,blend:.24,margin:[.930,.840],trim:.020,frit:.900,lean:-.06},
  lid:{start:.050,end:1.080,half:d=>mix(.655,.668,unit(d)),c:'#efeeea',m:[.24,.05,.70]},
  seat:2.28,trimming:['#e4e0d6','#c81f86',true],cuts:FINE,
  shoulderAt(d){const e=1-smooth(d/.15),b=smooth((d-2.7)/.5);return [.055-.018*e-.012*b,.050-.020*e-.014*b];},
  bonnet(d,x,{yc,yh,t,f}){return yc+(yh-yc)*f*f+.005*Math.sin(t*Math.PI)-.008*bump(x,.10)*smooth(d/.2)*(1-smooth((d-.9)/.3));},
  sideWidth(d,y,{w,t}){
   // the crease that starts at the lamp and kicks up over the rear wheel, a flat flank under it
   const c=mix(.690,.720,unit(d/2.4))+.030*bump(d-3.18,.45),h=y-c;
   return w+(h>0?-.016*smooth(h/.10):.006*Math.exp(h/.09))-.020*smooth((.40-y)/.22)-.004*t;
  },
  hem:(d,open)=>Math.max(open,mix(.270,0,smooth((d-.16)/.04)),mix(0,.275,smooth((d-3.52)/.08))),floor:d=>mix(.190,.300,smooth((d-3.4)/.3)),
 },
 // Nothing flat anywhere: wings that crest over the wheels, a cabin like a canopy, a waist drawn in at the door.
 fd:{
  front:.690,length:4.055,crown:-.045,fairing:.13,crisp:.016,clearance:.034,ownDoors:true,rhd:true,columns:12,
  shoulder:[.120,.095],sill:.120,flare:[0,.5,.6],sidewall:[.006,.006],
  shoulderAt(d){const f=smooth(d/.25)*smooth((1.5-d)/.5),b=smooth((d-2.5)/.5)*smooth((4.05-d)/.4);return [.090+.060*f+.070*b,.070+.045*f+.045*b];},
  body:[[0,.540,.530,.770],[.05,.572,.566,.812],[.13,.604,.610,.838],[.26,.648,.664,.856],[.42,.694,.714,.866],[.69,.750,.768,.872],[1.0,.788,.788,.866],[1.30,.806,.794,.858],[1.8,.816,.800,.856],[2.4,.824,.808,.862],[2.8,.826,.822,.876],
   [3.12,.822,.830,.884],[3.40,.812,.822,.880],[3.62,.802,.806,.868],[3.80,.788,.790,.848],[3.93,.772,.772,.822],[4.02,.744,.742,.790],[4.055,.724,.722,.764]],
  nose:[[.190,.045],[.24,.014],[.32,0],[.44,.004],[.500,.020],[.530,.040]],
  tail:[[.300,.075],[.36,.018],[.44,0],[.52,.004],[.590,.034],[.625,.060],[.700,.066],[.722,.072]],
  sweep:[.230,.170],
  roof:[[1.44,.888],[1.60,.978],[1.76,1.052],[1.91,1.092],[2.10,1.112],[2.30,1.118],[2.52,1.108],[2.72,1.074],[2.95,1.012],[3.20,.936],[3.42,.866]],pull:.13,
  cabin:{a:1.290,b:1.960,c:2.700,d:3.560,base:.690,roof:.495,door:2.200,quarter:2.700,taper:.24,crown:.042,round:.120,blend:.28,margin:[.945,.900],trim:.018,pillarless:true,frit:.900,oval:.34},
  seat:2.22,trimming:['#e4e0d6','#c9c4b8',true],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   const y=mix(yc,yh,smooth((t-.36)/.64)),lamp=.015*smooth((.155-Math.abs(x-.560))/.02)*smooth((d-.110)/.03)*(1-smooth((d-.375)/.03));
   return y+lamp-.010*bump(x-.40,.09)*smooth((d-.35)/.2)*(1-smooth((d-1.15)/.2));
  },
  sideWidth(d,y,{w,t,axles}){
   const waist=smooth((d-1.05)/.45)*(1-smooth((d-2.30)/.55));
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r-.034;o=Math.max(o,.010*bump(q-.014,.030));});
   const skirt=smooth((d-1.0)/.1)*(1-smooth((d-2.8)/.1))*.030*smooth((.185-y)/.06);
   return w-.006-waist*(.050*bump(y-.42,.20)+.010)-.050*t**2.6+o*smooth((y-.18)/.1)+skirt;
  },
  hem:(d,open)=>Math.max(open,mix(.205,0,smooth((d-.02)/.30)),mix(0,.300,smooth((d-3.50)/.50))),floor:d=>mix(.150,.300,smooth((d-3.4)/.5)),
 },
};
export const WHEELS26H={
 // a cast five-spoke of its own day on striped tyres
 ht:{matt:true,count:5,width:.0300,lip:.012,twist:0,caliper:undefined,dish:.034,hub:true,polished:true,taper:[.70,1.05,1.60,2.10]},
 fd:{count:5,width:.0300,lip:.024,twist:0,caliper:'#1c1d20',dish:.040,polished:true,cap:'#a8936a',capRadius:.026,taper:[1.02,.84,.86,1.30]},
};

export function features26h(kit){
 const {C,GLASS,LIGHT,LENS,CHROME,METAL,black,dark,amber,grey,steel,red,smoke,glass,rubber,enamel,grille,seal,range,tint,grid,lin}=kit;
 const {letters,spin,turned,shop,stud}=clubTools(kit),{dense,ringOf,blade,arch}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),bright=[.62,.65,.68],deep=[.004,.005,.007],ink=[.010,.011,.013],indicator=[.80,.27,.012],clear=[.72,.74,.76];
 const WHITE=[.80,.79,.76],ENAMEL=C(.24,.05,.70);
 return {
 ht(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,dz,band,patch,line,twin,blob,prow,stern}=ctx,{rod,drum,box,lamp,tip}=shop(ctx);
  const silver=[.64,.65,.67],CAST=C(.26,.72,.36),shut=tint(paint,.15),soft=tint(paint,.45);
  twin(()=>{
   // White arches bolted on over both wheels, and the white sill that joins them.
   for(const k of [0,1])arch(ctx,k,[[-.006,-.030],[-.006,.046],[.001,.056],[.014,.060],[.050,.058],[.086,.050],[.108,.036],[.116,-.003]],k?.215:.200,.165,WHITE,ENAMEL);
   grid(g,range(far?2:hero?16:8,t=>{const d=mix(1.000,2.790,t);return [[.352,.0025],[.346,.008],[.250,.010],[.180,.010],[.168,-.02]].map(([y,l])=>side(d,y,l));}),WHITE,ENAMEL);
   if(hi)line(side,[[1.005,.374],[2.785,.374]],.0140,WHITE,ENAMEL,.003);
   // The face: one bright pressing with four lamps and a black grille let into it.
   blob(front,[[-.02,.508,.700],[.690,.508,.700],[.742,.524,.688]],[.80,.81,.82],CAST,.004,{n:18,across:4,r0:0,r1:.030,rim:[.008,steel,CHROME,.012]});
   blob(front,[[-.02,.552,.664],[.350,.552,.664],[.372,.560,.656]],deep,grille,.009,{n:12,across:3,r0:0,r1:.012,rim:[.006,steel,CHROME,.012]});
   if(!far)for(const y of [.580,.606,.632])band(front,0,.362,y,y+.006,dark,satin,.014,close?6:3);
   if(hi)band(front,0,.013,.554,.662,steel,CHROME,.018,1);
   for(const x of [.450,.612]){
    const p=front(x,.604,.010),o=[x,.604,p[2]-dz(0)];
    if(hi)spin(g,turned([x,.604,p[2]-.004],[.02,0,-1]),[[.080,.002],[.080,.014],[.072,.018]],close?26:12,steel,CHROME);
    const at=lamp(o,[.02,0,-1],.066,{out:.018,bucket:.03});if(close)spin(g,at,[[.028,.010],[.022,.019],[.0005,.022]],14,bright,CHROME);
   }
   // A slot and small white lamps under it, then the bumper, and a white chin that juts out ahead.
   blob(front,[[-.02,.452,.478],[.365,.452,.478],[.385,.456,.474]],deep,grille,.004,{n:10,across:2,r0:0,r1:.008,rim:[.004,soft,PAINT,.004]});
   blob(front,[[.440,.446,.484],[.640,.446,.484]],clear,LENS,.008,{n:8,across:3,r0:.008,r1:.008,rim:[.005,steel,CHROME,.008]});
   const sec=far?[[.295,0],[.355,.066],[.415,0]]:[[.292,-.012],[.296,.030],[.318,.058],[.350,.068],[.386,.062],[.408,.036],[.414,-.012]];
   blade(ctx,prow,0,sec,silver,CAST,{end:1.07});
   grid(g,range(hero?22:close?14:hi?6:3,t=>{const u=1.01*t,k=smooth((1.04-u)/.10);return [[.285,.004],[.268,.030*k],[.215,.050*k],[.150,.082*k],[.120,.094*k],[.112,.082*k],[.128,.020],[.170,-.03]].map(([v,l])=>prow(u,v,l));}),WHITE,ENAMEL);
   if(far)return;
   // Bonnet edge, cowl slots, doors.
   line(bonnet,[[.050,0],[.050,.655],[1.080,.670],[1.082,0]],.0036,shut,seal,.002);
   if(hi)for(let j=0;j<(close?13:6);j++){const x=.03+j*(close?.043:.09);line(bonnet,[[1.155,x],[1.215,x]],.0085,soft,seal,.003);}
   if(hi)line(bonnet,[[1.262,.02],[1.262,.60]],.0090,black,seal,.004);
   const door=[[1.345,.835],[1.285,.780],[1.258,.700],[1.262,.500],[1.300,.190],[2.395,.190],[2.424,.300],[2.440,.560],[2.462,.835]];
   if(hi)line(side,close?dense(door,.14):door,.0040,shut,seal,.004);
   patch(side,[[2.215,.714,.726],[2.232,.702,.738],[2.350,.702,.738],[2.366,.714,.726]],steel,CHROME,.016,3,3);
   if(hi)drum([side(2.340,.655,.004)[0],.655,2.340],'x',[[.011,-.004],[.011,.004],[.0005,.005]],steel,CHROME,10);
   // Tail: four square lamps in bright frames, the bumper below.
   for(const x of [.385,.560])blob(stern,[[x,.590,.706],[x+.150,.590,.706]],red,LIGHT,.010,{n:8,across:4,r0:.018,r1:.018,rim:[.013,[.82,.83,.84],CAST,.018]});
   if(hi)for(const x of [.385,.560])blob(stern,[[x+.034,.622,.674],[x+.116,.622,.674]],[.16,.004,.03],LENS,.015,{n:6,across:3,r0:.010,r1:.010});
   line(stern,dense([[0,.560],[.330,.560],[.345,.735],[.70,.742]]),.0034,shut,seal,.003);
   line(bonnet,[[3.500,0],[3.500,.600],[3.60,.660],[4.06,.655]],.0034,shut,seal,.002);
   const ts=[[.318,-.012],[.322,.034],[.344,.066],[.378,.078],[.414,.070],[.436,.040],[.442,-.012]];
   blade(ctx,stern,0,ts,silver,CAST,{end:1.18,back:true});
   if(hi)line(stern,dense([[0,.560],[1.0,.560]]),.0030,shut,seal,.003);
   // Mirrors far out on the wings.
   {const f=[.700,bonnet(.420,.700)[1]-.004,.420],m=[.735,.915,.395];rod([f,[.722,.850,.408],[m[0],m[1]-.02,m[2]+.02]],.013,WHITE,ENAMEL);if(hi)drum([f[0],f[1]+.006,f[2]],'y',[[.028,-.006],[.026,.006],[.012,.016]],WHITE,ENAMEL,14);
    g.loft([[-.045,.03,.03],[-.030,.072,.060],[.004,.098,.080],[.026,.100,.082],[.031,.088,.070]].map(([v,w,h])=>({z:dz(m[2]+v),x:m[0],w,top:m[1]+h*.55,bot:m[1]-h*.55,e:2.4})),{seg:close?18:8,sub:close?2:1,c:WHITE,m:ENAMEL});
    if(hi)spin(g,turned([m[0],m[1],dz(m[2]+.0305)],[0,0,1]),[[.036,0],[.0005,.002]],14,bright,CHROME);}
  });
  if(!far){
   tag(ctx,.354,front(0,.354,.076)[2],-1,'HAKO72',[.012,.012,.013],[.86,.72,.08],.220,.104);
   tag(ctx,.560,rear(0,.560,.012)[2],1,'HAKO72',[.012,.012,.013],[.86,.72,.08],.240,.110);
   drum([-.300,.262,4.02],'z',[[.040,-.20],[.040,.06],[.030,.062],[.028,-.06],[.0005,-.07]],WHITE,ENAMEL,close?18:10);
  }
  // The wing on two feet.
  const at=(x,d,y)=>[x,y,dz(d)];
  grid(g,range(far?3:close?16:6,t=>{const x=mix(-.665,.665,t),e=smooth((Math.abs(x)-.60)/.065);return [[3.850,.866],[3.862,.880],[3.960,.914],[4.080,.934],[4.128,.934],[4.140,.920],[4.120,.908],[3.970,.884],[3.850,.866]].map(([d,y])=>at(x,d+.010*e,y-.012*e*smooth((d-3.85)/.1)));}),paint,PAINT,true);
  if(!far)for(const x of [-.470,.470])g.loft([[3.890,.05,.862,.800],[3.93,.056,.892,.795],[4.045,.056,.918,.785],[4.080,.05,.918,.785]].map(([d,w,top,bot])=>({x,z:dz(d),w,top,bot,e:4})),{seg:close?12:6,sub:1,c:paint,m:PAINT});
  if(!far)for(const s of [-1,1])grid(g,[[3.850,.866],[3.960,.914],[4.080,.934],[4.140,.920]].map(([d,y],i)=>[at(s*.665,d+.01,y),at(s*.665,d+.01,[.866,.884,.904,.920][i])]),paint,PAINT,s>0);
  // One line of the body's colour round each tyre.
  const stripe=lin('#d4308f');for(const k of [0,1])hoop(ctx,k,[[.253,.0055],[.250,.0068],[.241,.0070],[.238,.0058]],stripe,seal);
 },
 fd(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,dz,band,patch,line,twin,blob,prow,stern}=ctx,{rod,drum,box,tip}=shop(ctx);
  const shut=tint(paint,.15),soft=tint(paint,.45);
  twin(()=>{
   // A wide mouth with turned-up corners, ducts either side, long oval lamps above them.
   blob(front,[[-.02,.262,.400],[.250,.262,.402],[.335,.274,.398],[.372,.296,.382]],deep,grille,.002,{n:18,across:4,r0:0,r1:.030,rim:[.012,soft,PAINT,.006]});
   blob(prow,[[.560,.312,.366],[.700,.312,.366],[.760,.322,.360]],deep,grille,.002,{n:10,across:3,r0:.014,r1:.014,rim:[.010,soft,PAINT,.005]});
   blob(prow,[[.560,.452,.500],[.700,.444,.516],[.840,.446,.520],[.930,.462,.510]],clear,LENS,.007,{n:18,across:4,r0:.020,r1:.026,rim:[.006,ink,seal,.008]});
   blob(prow,[[.600,.462,.500],[.800,.458,.508]],indicator,LENS,.012,{n:10,across:3,r0:.016,r1:.016});
   if(close)for(let j=0;j<8;j++)line(prow,[[.625+j*.022,.464],[.625+j*.022,.502]],.0016,[.45,.12,.005],LENS,.0155);
   // White lip standing out under the bumper.
   grid(g,range(hero?28:close?16:hi?8:3,t=>{const u=1.10*t,k=smooth((1.13-u)/.10);return [[.236,.002],[.230,.030*k],[.206,.044*k],[.150,.066*k],[.112,.080*k],[.098,.062*k],[.104,-.06]].map(([v,l])=>prow(u,v,l));}),WHITE,ENAMEL);
   if(far)return;
   if(hi)spin(g,turned([0,.498,front(0,.498,.0)[2]],[0,.3,-1]),[[.036,0],[.035,.006],[.024,.006],[.022,.003],[.0005,.004]],24,steel,CHROME);
   // Lids of the hidden lamps, bonnet, doors.
   line(bonnet,ringOf(.112,.392,.415,.708,.045),.0040,shut,seal,.003);
   line(bonnet,[[.128,0],[.120,.380],[.400,.400],[.440,.690],[1.200,.716],[1.262,.690],[1.264,0]],.0036,shut,seal,.003);
   if(hi)line(bonnet,[[1.285,.02],[1.285,.62]],.0100,black,seal,.004);
   const door=curve([[1.530,.815],[1.470,.760],[1.440,.660],[1.432,.500],[1.438,.300],[1.455,.196],[1.600,.186],[1.950,.192],[2.200,.225],[2.420,.300],[2.590,.410],[2.695,.540],[2.735,.680],[2.715,.830]],close?40:16);
   if(hi)line(side,door,.0044,shut,seal,.004);
   // The vent behind the front wheel: a comma pressed into the wing with a fin in it.
   blob(side,[[1.120,.290,.420],[1.170,.270,.452],[1.235,.256,.462],[1.310,.236,.380],[1.350,.232,.268]],tint(paint,.20),PAINT,.003,{n:18,across:4,r0:.050,r1:.012,rim:[.010,paint,PAINT,.010]});
   if(hi)grid(g,range(8,t=>{const y=mix(.268,.440,t);return [[1.190,.003],[1.205,.020],[1.250,.018],[1.262,.003]].map(([d,l])=>side(d-.12*(1-t)**2+.10*(1-t),y,l));}),paint,PAINT);
   blob(side,[[.180,.384,.412],[.280,.384,.412]],indicator,LENS,.006,{n:8,across:2,r0:.014,r1:.014,rim:[.004,shut,PAINT,.006]});
   blob(side,[[3.590,.480,.512],[3.660,.470,.514],[3.732,.480,.510]],[.40,.05,.04],LENS,.006,{n:8,across:2,r0:.014,r1:.014,rim:[.004,shut,PAINT,.006]});
   if(close)line(side,range(20,t=>[3.470+.070*Math.cos(t*2*Math.PI),.690+.070*Math.sin(t*2*Math.PI)]),.0036,shut,seal,.003);
   if(hi)line(side,[[3.845,.300],[3.858,.440],[3.860,.560]],.0050,shut,seal,.003);
   patch(side,[[2.560,.876,.890],[2.575,.866,.912],[2.640,.866,.924],[2.655,.876,.910]],soft,PAINT,.003,3,3);
   // Mirrors.
   {const m=[.880,.885,1.640],f=[.735,.825,1.690];rod([f,[m[0]-.05,m[1]-.03,m[2]+.02]],.022,paint,PAINT);
    g.loft([[-.090,.35,.42],[-.055,.84,.84],[-.005,1,1],[.036,1,1],[.043,.92,.90]].map(([v,a,b])=>({z:dz(m[2]+v),x:m[0],w:.165*a,top:m[1]+.054*b,bot:m[1]-.050*b,e:2.9})),{seg:close?20:8,sub:close?2:1,c:paint,m:PAINT});
    if(hi)grid(g,[-1,1].map(q=>[-1,1].map(k=>[m[0]+q*.066,m[1]+k*.034,dz(m[2]+.0445)])),bright,CHROME);}
   // Tail: a dark band with round lamps in it.
   blob(stern,[[-.02,.622,.690],[.340,.622,.690],[.420,.604,.708],[.80,.604,.708],[1.010,.622,.704]],ink,gloss,.006,{n:24,across:4,r0:0,r1:.040,rim:[.005,shut,PAINT,.006]});
   for(const [x,c] of [[.446,red],[.606,red],[.772,indicator]]){
    const n=close?22:hi?12:7;blob(stern,range(n,t=>{const a=t*Math.PI,r=.036;return [x-Math.cos(a)*r*1.85,.656-Math.sin(a)*r,.656+Math.sin(a)*r];}),c,c===red?LIGHT:LENS,.013,{n,across:4,r0:0,r1:0});
    if(hi)line(stern,range(24,t=>[x+.074*Math.cos(t*2*Math.PI),.656+.041*Math.sin(t*2*Math.PI)]),.0040,ink,gloss,.012);
   }
   if(hi)blob(stern,[[-.02,.646,.664],[.150,.646,.664]],red,LIGHT,.010,{n:6,across:2,r0:0,r1:.006});
   line(stern,dense([[0,.592],[1.06,.592]]),.0036,shut,seal,.003);line(stern,dense([[0,.712],[.72,.716]]),.0034,shut,seal,.004);
   blob(stern,[[.520,.428,.468],[.640,.424,.472],[.760,.430,.466]],deep,seal,.003,{n:10,across:3,r0:.016,r1:.016,rim:[.007,soft,PAINT,.005]});
   blob(stern,[[.560,.436,.462],[.630,.436,.462]],clear,LENS,.010,{n:6,across:2,r0:.008,r1:.008});
   if(hi)line(bonnet,[[3.60,.58],[3.72,.660],[3.94,.690]],.0034,shut,seal,.003);
  });
  if(!far){
   tag(ctx,.424,rear(0,.424,.010)[2],1,'ROTOR',[.78,.70,.72],[.62,.03,.10],.300,.140);
   // Finned tray and the pair of pipes on one side.
   for(const x of [-.300,-.385])tip(x,.232,3.985,.040);
   g.lathe([-.342,.235,dz(3.72)],[[.030,-.28],[.080,-.20],[.084,.10],[.040,.18]],{axis:'z',segs:close?16:6,c:[.55,.55,.56],m:METAL});
   grid(g,range(close?10:4,t=>{const x=mix(-.56,.56,t);return [[3.52,.140],[3.80,.150],[3.975,.170],[3.992,.182],[3.985,.200],[3.90,.204]].map(([d,y])=>[x,y+.02*(x/.56)**2,dz(d-.030*(x/.56)**2)]);}),WHITE,ENAMEL,true);
   if(hi)for(const x of [-.20,-.07,.06,.19,.32,.45])box(x,.150,3.88,.012,.046,.170,WHITE,ENAMEL);
  }
  // Wing: it leaves the deck in two feet and closes over the lamps as one long bow.
  const n=far?5:hero?30:close?16:8;
  grid(g,range(n,t=>{
   const x=mix(-.760,.760,t),a=Math.abs(x),e=smooth((a-.52)/.24),b=.045*(1-(a/.76)**2);
   return [[3.700,.806],[3.712,.826],[3.800,.852],[3.900,.880],[3.965,.892],[3.978,.884],[3.960,.870],[3.850,.838],[3.700,.806]].map(([d,y])=>[x*(1-.012*smooth((d-3.7)/.2)),y-e*.070*smooth((y-.80)/.05),dz(d-.050*e+b*.5)]);
  }),paint,PAINT,true);
  if(!far)for(const s of [-1,1])g.loft([[3.560,.03,.812,.780],[3.620,.075,.836,.780],[3.760,.085,.852,.770],[3.860,.070,.860,.760],[3.900,.03,.850,.760]].map(([d,w,top,bot])=>({x:s*.600,z:dz(d),w,top,bot,e:2.6})),{seg:close?14:6,sub:close?2:1,c:paint,m:PAINT});
 },
 };
}

export function openers26h(kit,{lid,tools,moving,each}){
 const {C,CHROME,METAL,black,dark,lamp,grey,steel,red,rubber,enamel,grille,seal,range,grid,pair,lin}=kit;
 const satin=C(.42,.1,.35),cast=C(.36,.75,.1),alloy=[.40,.41,.43],ink=[.010,.011,.013],WHITE=[.80,.79,.76],ENAMEL=C(.24,.05,.70),silver=[.52,.53,.55],SILVER=C(.34,.85,.12);
 return {
 // The white bonnet swings up from its front edge over a cross-flow six with three twin-choke carburettors.
 ht(ctx,parts){
  const {g,dz,paint,PAINT}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),hinge=[7,0,.735,.052];
  lid(ctx,parts,{outline:[[.655,.050],[.670,1.078],[0,1.080]],hinge,floor:.32,narrow:.60,
   ribs:[[.020,[[.05,.13],[.56,.15],[.59,.95],[.05,1.00]]],[.016,[[.10,.20],[.52,.88]]],[.016,[[.52,.20],[.10,.88]]]]});
  // Inner wings in the body's colour, radiator across the front.
  pair(g,()=>{form(.520,[[.42,.10,.40,.655],[.50,.20,.40,.690],[.70,.20,.40,.690],[.78,.10,.40,.655]],paint,PAINT,{e:2.5,seg:16});drum([.515,.692,.600],'y',[[.050,0],[.050,.008],[.022,.012],[.014,.022],[.0005,.024]],steel,METAL,18);
   grid(g,range(4,t=>{const d=mix(.09,1.04,t);return [[.600,.700],[.560,.660],[.548,.440]].map(([x,y])=>[x,y,dz(d)]);}),paint,PAINT,true);
   moving(ctx,hinge,()=>box(.440,.700,.110,.050,.030,.080,WHITE,ENAMEL));});
  box(0,.530,.170,.66,.30,.050,ink,grille);form(0,[[.145,.66,.660,.704],[.200,.66,.660,.704]],[.50,.33,.10],METAL,{e:5,seg:12,sub:1});cap(.16,.712,.172,.022,steel,METAL);
  drum([0,.520,.250],'z',[[.0005,-.014],[.030,-.012],[.030,.05]],steel,METAL,12);
  for(let j=0;j<6;j++){const a=j*Math.PI/3,at=(r,b,z)=>[r*Math.cos(a+b),.520+r*Math.sin(a+b),dz(.250+z)];grid(g,[.03,.09,.150].map(r=>[at(r,-.17,-.012),at(r,.17,.014)]),steel,METAL,true);}
  // Block, broad head, its twin crackle-black covers with the plugs down the valley.
  box(0,.440,.68,.25,.26,.72,silver,SILVER);box(0,.600,.68,.34,.07,.72,alloy,cast);
  for(const s of [-1,1])form(s*.108,[[.315,.100,.615,.680],[.335,.128,.610,.698],[1.015,.128,.610,.698],[1.035,.100,.615,.680]],silver,SILVER,{e:4,seg:16});
  box(0,.652,.675,.075,.030,.66,ink,satin);
  each(6,.39,.96,(d,j)=>{drum([0,.668,d],'y',[[.014,-.01],[.014,.016],[.0005,.018]],ink,rubber,9);pipe([[0,.684,d],[.050,.716,d+.02],[.090,.712,mix(d,.40,.3)],[.150,.690,mix(d,.34,.75)]],.0055,lin('#c81f86'),rubber,5);for(const s of [-1,1])drum([s*.108,.700,d+.05],'y',[[.009,-.004],[.008,.006],[.0005,.007]],steel,METAL,6);});
  drum([.108,.704,.42],'y',[[.028,-.006],[.028,.012],[.020,.020],[.0005,.021]],steel,CHROME,16);
  each(2,-.108,.108,x=>drum([x,.650,.316],'z',[[.0005,-.020],[.046,-.018],[.050,.0],[.050,.02]],alloy,METAL,16));drum([0,.400,.310],'z',[[.0005,-.030],[.070,-.028],[.074,0]],steel,METAL,18);
  // Carburettors, each with a pair of flared trumpets; headers down the other flank.
  each(3,.46,.90,d=>{form(-.262,[[d-.075,.12,.560,.640],[d-.060,.145,.550,.652],[d+.060,.145,.550,.652],[d+.075,.12,.560,.640]],alloy,cast,{e:3.6,seg:12});box(-.262,.662,d,.070,.026,.090,alloy,cast);
   for(const e of [-.040,.040])drum([-.330,.604,d+e],'x',[[.026,.02],[.026,-.030],[.031,-.055],[.041,-.072],[.036,-.074],[.024,-.050],[.0005,-.010]].map(([r,v])=>[r,v]),steel,CHROME,16);});
  each(6,.40,.96,d=>pipe([[.160,.570,d],[.250,.560,d+.01],[.300,.500,mix(d,.90,.35)],[.290,.360,.98]],.018,[.60,.60,.58],METAL,8));
  drum([.400,.600,.930],'y',[[.052,-.16],[.052,.060],[.030,.076],[.0005,.078]],WHITE,ENAMEL,18);
  box(-.420,.560,.940,.20,.20,.14,ink,satin);each(4,-.485,-.355,x=>cap(x,.664,.940,.010,WHITE,ENAMEL));
 },
 // The bonnet lifts from the nose; a ribbed cooler lies in front of the two rotors and their plumbing.
 fd(ctx,parts){
  const {g,dz,paint,PAINT}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),hinge=[7,0,.800,1.262],P=paint.map(v=>v*1.05);
  lid(ctx,parts,{outline:[[.380,.128],[.402,.400],[.685,.440],[.716,1.200],[.690,1.258],[0,1.262]],hinge,floor:.30,narrow:.60,
   ribs:[[.020,[[.05,.22],[.33,.24],[.36,.50],[.60,.56],[.62,1.12],[.05,1.16]]],[.016,[[.08,.55],[.50,1.06]]],[.016,[[.50,.60],[.08,1.06]]]]});
  // Silver inner panels and strut towers.
  pair(g,()=>{
   grid(g,range(6,t=>{const d=mix(.455,1.235,t);return [[.665,.690],[.600,.650],[.560,.560],[.540,.360]].map(([x,y])=>[x,y,dz(d)]);}),silver,SILVER,true);
   grid(g,range(3,t=>{const d=mix(.145,.430,t);return [[.385,.545+.16*t],[.372,.36]].map(([x,y])=>[x,y,dz(d)]);}),silver,SILVER,true);
   form(.480,[[.60,.12,.40,.660],[.68,.22,.40,.700],[.86,.22,.40,.704],[.95,.12,.40,.670]],silver,SILVER,{e:2.5,seg:18});
   drum([.475,.706,.770],'y',[[.060,0],[.060,.008],[.030,.012],[.018,.024],[.0005,.026]],steel,METAL,20);each(3,0,1,(t,j)=>{const a=j*2.094;drum([.475+.044*Math.cos(a),.712,.770+.044*Math.sin(a)],'y',[[.008,0],[.008,.010],[.0005,.011]],steel,METAL,6);});
   moving(ctx,hinge,()=>rod([[.560,.770,1.235],[.575,.705,1.180],[.585,.690,1.090]],.016,paint,PAINT,8));
  });
  rod([[-.475,.736,.770],[-.40,.748,.770],[.40,.748,.770],[.475,.736,.770]],.016,P,PAINT,12);
  // The cooler, laid back, with its bars in the body's colour.
  const slope=(x,t,l=0)=>[x,mix(.560,.664,t)+l,dz(mix(.170,.470,t)-l*.35)];
  grid(g,[-.330,.330].map(x=>[slope(x,0),slope(x,1)]),ink,grille,false);
  each(9,.06,.94,t=>grid(g,[-.300,.300].map(x=>[[t-.036,.002],[t-.030,.020],[t+.030,.020],[t+.036,.002]].map(([v,l])=>slope(x,v,l))),P,PAINT));
  pair(g,()=>form(.318,[[.165,.05,.530,.580],[.475,.05,.620,.692]],alloy,METAL,{e:4,seg:12,sub:1}));
  // Two rotor housings low in the bay, black elbows and hoses over them, twin turbos to one side.
  form(0,[[.560,.30,.340,.540],[.585,.36,.330,.560],[1.02,.36,.330,.560],[1.05,.30,.340,.540]],alloy,cast,{e:3,seg:20});each(3,.66,.94,d=>box(0,.450,d,.372,.230,.012,dark,cast));
  form(-.060,[[.600,.18,.560,.640],[.63,.24,.555,.662],[.92,.24,.555,.662],[.95,.18,.560,.640]],ink,satin,{e:3.4,seg:18});each(4,-.13,.01,x=>box(x,.664,.775,.010,.010,.24,[.03,.03,.032],satin));
  pipe([[-.060,.640,.62],[-.060,.660,.54],[-.10,.655,.50],[-.24,.640,.50],[-.318,.640,.46]],.042,ink,rubber,14);
  pipe([[.318,.640,.46],[.330,.655,.54],[.300,.640,.66],[.290,.600,.74]],.042,ink,rubber,14);
  for(const d of [.72,.90]){drum([.270,.560,d],'z',[[.0005,-.075],[.036,-.074],[.042,-.050],[.070,-.045],[.074,-.012],[.050,.002],[.030,.014],[.055,.022],[.060,.056],[.0005,.060]],alloy,METAL,20);pipe([[.150,.500,d],[.220,.510,d+.02],[.270,.520,d+.03]],.028,[.30,.19,.12],cast,8);}
  pipe([[.270,.630,.72],[.240,.668,.80],[.160,.672,.96],[.02,.668,1.05]],.022,ink,rubber,9);
  each(4,.64,.90,(d,j)=>pipe([[-.170,.560,d],[-.230,.600,d],[-.300,.640,mix(d,.82,.4)],[-.330,.630,1.02]],.006,lin('#c81f86'),rubber,5));
  drum([-.360,.640,1.060],'y',[[.056,-.12],[.056,.040],[.030,.056],[.0005,.058]],WHITE,ENAMEL,18);
  drum([.300,.660,1.150],'z',[[.088,-.05],[.094,0],[.088,.03]],ink,enamel,22);drum([.300,.660,1.100],'z',[[.028,-.10],[.028,.01]],alloy,METAL,12);drum([.300,.700,1.030],'y',[[.026,-.02],[.026,.024],[.0005,.028]],WHITE,ENAMEL,12);
  form(0,[[1.130,.50,.52,.640],[1.150,.54,.50,.655],[1.220,.54,.50,.660]],ink,satin,{e:5,seg:12,sub:1});
  cap(.120,.690,.545,.024,steel,CHROME);
 },
 // The bonnet with its scoop lifts over a flat four: the cooler lies on top, the red plenum behind the belts.
 '22b'(ctx,parts){
  const {g,dz,paint,PAINT}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),hinge=[7,0,.880,1.330],scarlet=lin('#c3142a'),RED=C(.42,.10,.55);
  lid(ctx,parts,{outline:[[.350,.062],[.640,.150],[.690,.50],[.712,1.00],[.700,1.300],[0,1.318]],hinge,floor:.34,narrow:.58,
   carry:([x,y,d])=>Math.abs(x)<.33&&d>.94&&d<1.44&&y>.80,
   ribs:[[.020,[[.05,.16],[.44,.20],[.60,.38],[.61,1.16],[.05,.90]]],[.016,[[.05,.30],[.52,1.06]]]]});
  // Slam panel, radiator and its two fans.
  box(0,.610,.150,1.00,.030,.090,black,satin);box(0,.470,.215,.74,.26,.050,ink,grille);form(0,[[.190,.76,.590,.636],[.245,.76,.590,.636]],alloy,METAL,{e:5,seg:12,sub:1});cap(.27,.646,.216,.022,steel,METAL);
  for(const x of [-.185,.185]){drum([x,.470,.262],'z',[[.0005,-.012],[.035,-.010],[.040,.0]],ink,satin,12);for(let j=0;j<7;j++){const a=j*2*Math.PI/7,at=(r,b,z)=>[x+r*Math.cos(a+b),.470+r*Math.sin(a+b),dz(.262+z)];grid(g,[.035,.08,.125].map(r=>[at(r,-.16,-.010),at(r,.16,.012)]),[.03,.03,.032],satin,true);}}
  // The flat four: crankcase, a cam cover at each side, belt cover, pulleys.
  box(0,.460,.66,.42,.22,.56,dark,cast);
  pair(g,()=>{
   form(.345,[[.42,.16,.390,.555],[.45,.200,.380,.570],[.86,.200,.380,.570],[.89,.16,.390,.555]],ink,satin,{e:4,seg:14});each(2,.54,.77,d=>drum([.345,.570,d],'y',[[.018,-.006],[.018,.010],[.0005,.012]],steel,METAL,9));
   // strut towers and the silver caps of their mounts
   form(.500,[[.74,.12,.36,.680],[.81,.22,.36,.722],[1.00,.22,.36,.726],[1.08,.12,.36,.690]],[.05,.052,.056],satin,{e:2.5,seg:16});
   drum([.495,.728,.905],'y',[[.062,0],[.062,.010],[.034,.014],[.022,.030],[.0005,.033]],steel,CHROME,22);each(3,0,2,(t,j)=>{const a=j*2.094;drum([.495+.046*Math.cos(a),.736,.905+.046*Math.sin(a)],'y',[[.008,0],[.008,.010],[.0005,.011]],steel,METAL,6);});
   // two runners a side sweep down to the heads
   each(2,.58,.72,d=>pipe([[.080,.660,d],[.190,.672,d],[.280,.630,d],[.320,.560,d]],.028,scarlet,RED,10));
  });
  box(0,.470,.350,.62,.17,.040,black,satin);
  for(const [x,y,r] of [[0,.430,.070],[-.150,.560,.044],[.160,.575,.050],[.060,.560,.030]])drum([x,y,.335],'z',[[.0005,-.034],[r*.4,-.034],[r*.8,-.026],[r,-.022],[r,.010]],alloy,METAL,18);
  form(0,[[.50,.16,.620,.690],[.53,.20,.610,.706],[.76,.20,.610,.706],[.79,.16,.620,.690]],scarlet,RED,{e:3.2,seg:18});each(3,-.05,.05,x=>box(x,.708,.645,.010,.008,.20,[.30,.02,.03],RED));
  pipe([[-.02,.660,.50],[-.02,.672,.43],[.12,.668,.40],[.22,.640,.42]],.030,alloy,METAL,12);
  // The cooler under the scoop, finned, with its two end tanks.
  box(0,.722,1.00,.42,.060,.24,alloy,cast);each(13,-.190,.190,x=>box(x,.755,1.00,.010,.008,.232,steel,METAL));pair(g,()=>form(.235,[[.88,.05,.690,.752],[.90,.075,.682,.760],[1.10,.075,.682,.760],[1.12,.05,.690,.752]],alloy,METAL,{e:3,seg:12}));
  pipe([[.255,.710,1.06],[.330,.700,1.12],[.330,.640,1.20]],.034,ink,rubber,10);
  // Air box, battery, brake cylinder, coolant bottle.
  form(-.440,[[.36,.18,.42,.640],[.39,.22,.41,.655],[.62,.22,.41,.655],[.65,.18,.42,.640]],ink,satin,{e:5,seg:12});pipe([[-.360,.630,.56],[-.260,.690,.52],[-.200,.660,.44]],.034,ink,rubber,10);
  box(.450,.560,.47,.19,.18,.22,ink,satin);box(.450,.652,.47,.192,.010,.222,[.55,.54,.50],enamel);for(const d of [.40,.54])cap(.45,.662,d,.011,d<.5?red:grey,enamel);
  drum([.380,.700,1.225],'z',[[.092,-.04],[.098,0],[.092,.02]],ink,enamel,22);drum([.380,.700,1.180],'z',[[.028,-.08],[.028,.01]],alloy,METAL,12);drum([.380,.742,1.130],'y',[[.028,-.02],[.028,.024],[.0005,.028]],WHITE,ENAMEL,12);
  drum([-.330,.690,1.200],'y',[[.050,-.10],[.050,.030],[.028,.046],[.0005,.048]],WHITE,ENAMEL,16);
  moving(ctx,hinge,()=>pair(g,()=>rod([[.600,.860,1.290],[.620,.800,1.220],[.625,.760,1.130]],.016,paint,PAINT,8)));
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES26H,wheels:WHEELS26H,features:features26h,openers:openers26h};
