// More of the 2025 Red Line Club releases, in the form of road26.js: a round-eyed coupe on swollen arches
// with a dome in its bonnet, and a long-distance racer no higher than a table, riveted together, whose
// whole tail tips back. From the maker's photographs and published dimensions; no scans, third-party
// meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=4';
import {curve,parts26} from './road26f.js?v=4';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];

export const SHAPES25C={
 // A wedge with every edge rounded: a domed bonnet, a roof that runs out in one curve to a short high
 // deck, arches drawn well out over the wheels, one crease along the handles.
 e46:{
  front:.750,length:4.455,fairing:.12,crisp:.012,clearance:.028,ownDoors:true,
  shoulder:[.080,.062],sill:.130,flare:[0,.5,.6],sidewall:[.006,.006],
  shoulderAt(d){const e=1-smooth(d/.28),b=1-smooth((4.455-d)/.32);return [.080-.024*e-.018*b,.062-.022*e-.014*b];},
  body:[[0,.704,.672,.756],[.05,.736,.700,.794],[.15,.774,.738,.824],[.35,.820,.794,.842],[.60,.856,.838,.850],[.90,.892,.864,.850],[1.27,.926,.888,.848],[1.9,.936,.904,.846],[2.6,.954,.924,.850],[3.1,.972,.946,.856],
   [3.48,.990,.964,.862],[3.85,1.006,.972,.856],[4.12,1.012,.968,.840],[4.30,1.006,.954,.818],[4.455,.978,.926,.786]],
  nose:[[.110,.070],[.140,.030],[.180,.008],[.260,0],[.420,0],[.500,.002],[.514,.020],[.580,.028],[.674,.044]],
  tail:[[.240,.075],[.290,.024],[.360,.004],[.460,0],[.545,.002],[.560,.030],[.640,.044],[.800,.046],[.900,.030],[.970,.022]],
  sweep:[.198,.150],
  roof:[[1.42,1.000],[1.59,1.108],[1.76,1.206],[1.93,1.280],[2.10,1.324],[2.32,1.342],[2.64,0],[3.00,1.330],[3.22,1.300],[3.44,1.242],[3.64,1.172],[3.82,1.102],[3.96,1.052]],pull:.100,
  cabin:{a:1.280,b:2.020,c:3.180,d:4.010,base:.700,roof:.555,door:2.660,quarter:3.500,crown:.034,round:.070,blend:.24,margin:[.935,.910],trim:.018,frit:.900,
   outline:[[1.560,.946,.946],[1.600,.947,.990],[1.720,.948,1.082],[1.860,.950,1.172],[2.000,.952,1.232],[2.180,.955,1.268],[2.500,.959,1.282],[2.820,.963,1.274],[3.060,.966,1.244],[3.250,.969,1.186],[3.390,.973,1.112],[3.470,.982,1.046],[3.500,1.000,1.004]]},
  seat:2.40,trimming:['#17181b','#2b2d32'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // the dome over the tall engine: narrow at the nostrils, wide at the screen
   const y=mix(yc-.012,yh,smooth((t-.12)/.88)),on=smooth((d-.10)/.25)*(1-smooth((d-1.12)/.16));
   return y+.022*on*(1-smooth((x-mix(.17,.33,unit(d/1.2)))/.15))+.012*(1-on)*(1-smooth(t/.5));
  },
  sideWidth(d,y,{w,t,top,axles}){
   let o=0;axles.forEach(([a,r],k)=>{const q=Math.hypot((d-a)/1.08,Math.max(0,y-r))-r-.028;o=Math.max(o,(k?.033:.031)*smooth((.135-q)/.085)*smooth((top+.015-y)/.10));o+=.006*bump(q-.010,.020)*smooth((y-.16)/.1);});
   const [f,b]=axles,mid=d>f[0]&&d<b[0]?1:0,skirt=mid*.026*smooth((.285-y)/.040);
   const c=y-mix(.735,.790,unit((d-1.2)/2.4)),on=smooth((d-1.1)/.2)*(1-smooth((d-3.0)/.3)),line=on*(c>0?.009*Math.exp(-c/.035):.009*bump(c,.018));
   return w-.004+.006*Math.sin(Math.PI*Math.min(1,t*1.1))-.026*t**2.6+Math.max(o,skirt)+line;
  },
  hem:(d,open)=>Math.max(open,mix(0,.240,smooth((d-4.00)/.36))),floor:d=>mix(.130,.270,smooth((d-3.9)/.4)),
 },
 // Knee-high nose under a sharp edge, wings that crest over the tyres, a cabin like a visor; from the
 // doors back one tapering volume that ends in a flat upright panel.
 gt40:{
  front:.880,length:4.100,fairing:.13,crisp:.012,clearance:.034,fan:32,well:.62,ownDoors:true,valley:true,eye:.20,rhd:true,
  shoulder:[.17,.13],sill:.095,flare:[0,.5,.6],
  shoulderAt:d=>{const m=smooth((d-1.20)/.30)*(1-smooth((d-2.45)/.40)),e=smooth(d/.40),r=smooth((d-3.55)/.50);return [mix(.060,mix(.185,.090,m),e)*mix(1,.34,r),mix(.035,mix(.150,.070,m),e)*mix(1,.28,r)];},
  body:[[0,.352,.338,.742],[.06,.398,.394,.790],[.18,.462,.490,.836],[.36,.532,.616,.868],[.62,.612,.734,.882],[.88,.664,.776,.884],[1.08,.690,.772,.880],[1.30,.704,.744,.866],[1.60,.706,.722,.852],[2.10,.706,.716,.850],[2.45,.716,.734,.856],
   [2.75,.738,.770,.868],[3.05,.760,.802,.880],[3.32,.774,.816,.885],[3.60,.776,.808,.880],[3.85,.768,.784,.866],[4.02,.764,.770,.852],[4.100,.768,.770,.846]],
  nose:[[.075,.070],[.105,.030],[.180,.012],[.300,.002],[.338,0]],
  tail:[[.340,.095],[.42,.070],[.55,.040],[.68,.014],[.768,0]],
  sweep:[.180,.040],
  roof:[[1.34,.786],[1.48,.868],[1.64,.944],[1.80,.986],[2.05,0],[2.50,.994],[2.78,.944],[3.08,.884],[3.36,.824]],pull:.130,
  cabin:{a:1.190,b:1.800,c:2.500,d:3.560,base:.630,roof:.500,door:2.330,quarter:2.340,crown:.022,round:.110,blend:.24,margin:[.955,.660],oval:.16,trim:.014,header:.062,drop:.05,pillarless:true,own:true,frit:.80,pull:[.250,.170,-.020,-.060]},
  seat:2.02,trimming:['#1b1c20','#33363c'],cuts:FINE,
  bonnet(d,x,{yc,yh}){
   const f=smooth((1.55-d)/.35),r=smooth((d-2.55)/.4),k=smooth((d-.05)/.4);
   return mix(yc,yh,smooth((x-mix(.20,.40,k))/mix(.40,.30,k)))-.012*bump(x-.43,.08)*f*smooth((d-.25)/.25)-.008*bump(x-.55,.09)*r*smooth((3.8-d)/.3);
  },
  sideWidth(d,y,{w,t,axles}){
   const mid=smooth((d-1.28)/.24)*(1-smooth((d-2.45)/.35));
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-(r+.030);o=Math.max(o,.010*smooth((.09-q)/.09));});
   return w+.010*Math.sin(Math.PI*Math.min(1,t*1.1))-.050*t**2.6-mid*.012*bump(y-.54,.10)+mid*.018*smooth((.345-y)/.012)+o;
  },
  hem:(d,open)=>Math.max(open,mix(0,.360,smooth((d-3.62)/.10))),
  floor:d=>mix(mix(.075,.070,smooth((d-.2)/.4)),.345,smooth((d-3.50)/.2)),
 },
};

export const WHEELS25C={
 // five straight spokes bolted through a wide bright lip
 e46:{count:5,width:.0235,lip:.030,twist:0,caliper:'#33363a',dish:.034,polished:true,hub:true,taper:[1.20,.92,.84,1.02]},
 // cast magnesium in gold: ten narrow spokes round a silver spinner
 gt40:{count:10,width:.0120,lip:.022,twist:0,caliper:'#33363a',dish:.026,hub:true,cap:'#d6dade',taper:[1.10,.86,.92,1.45]},
};

const lidAt=(ctx,d,x)=>ctx.bonnet(d,x)[1];
const edgeOf=(ctx,pts)=>pts.map(([d,x])=>[x,ctx.bonnet(d,x)[2]-ctx.G.z0]);

export function features25c(kit){
 const {C,LIGHT,LENS,CHROME,METAL,black,dark,grey,steel,red,rubber,enamel,grille,seal,range,tint,grid}=kit;
 const {spin,turned,shop,stud}=clubTools(kit),{dense}=forms26(kit),{tag,branded}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),bright=[.62,.65,.68],deep=[.004,.005,.007],ink=[.010,.011,.013],indicator=[.80,.27,.012],clear=[.72,.74,.76],mesh=[.20,.205,.215];
 // rings of light and metal laid on a face: [inner, outer, lift, colour, material] as shares of r
 const disc=(ctx,f,x,y,r,l,rings)=>{const {g,close,hero,hi}=ctx,n=close?(hero?26:16):hi?10:5;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+r*k*Math.cos(t*2*Math.PI),y+r*k*Math.sin(t*2*Math.PI),l+q))),c,m);};
 return {
 e46(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,dz,band,line,twin,blob,nose,prow,stern}=ctx,{rod,tip}=shop(ctx);
  const shut=tint(paint,.15),soft=tint(paint,.45),plastic=[.022,.023,.026];
  twin(()=>{
   // Two wide nostrils in heavy bright frames, black blades standing in them.
   blob(nose,[[.030,.556,.676],[.052,.542,.692],[.160,.538,.696],[.246,.546,.696],[.276,.566,.682]],deep,grille,.010,{n:20,across:4,r0:.014,r1:.020,rim:[.017,steel,CHROME,.013]});
   if(hi)for(let j=0;j<(close?8:4);j++){const x=close?.058+j*.027:.07+j*.052;line(nose,[[x,.548],[x,.688]],.0052,[.035,.036,.040],satin,.016);}
   // Lamps: one clear cover from the nostril to the corner, two rounds behind it, amber at the outer end.
   const eye=[[.350,.560,.614],[.384,.542,.646],[.54,.538,.668],[.70,.548,.692],[.800,.582,.712]];
   blob(nose,eye,[.30,.31,.33],LENS,.006,{n:24,across:7,r0:.014,r1:.030,rim:[.008,ink,gloss,.007]});
   if(!far)for(const x of [.448,.592])disc(ctx,nose,x,x<.5?.598:.608,.052,.010,close?[[.86,1,.002,steel,CHROME],[.50,.88,0,[.50,.52,.55],LENS],[.34,.54,.004,steel,CHROME],[.0005,.36,.007,[.95,.96,.98],LENS]]:[[.0005,1,0,[.80,.82,.85],LENS]]);
   blob(side,[[.205,.586,.704],[.250,.592,.714],[.310,.628,.722],[.345,.676,.722]],indicator,LENS,.006,{n:12,across:4,r0:.010,r1:.040,rim:[.005,ink,seal,.007]});
   // The bumper: a wide mouth narrowing downwards behind mesh, a slot and a round fog lamp each side.
   blob(front,[[-.02,.196,.352],[.300,.196,.352],[.350,.216,.352],[.402,.318,.350]],deep,grille,.003,{n:18,across:4,r0:0,r1:.020,rim:[.010,soft,PAINT,.007]});
   if(hi){const m=close?6:3;for(let j=0;j<m;j++){const y=mix(.212,.338,j/(m-1)),e=y<.25?.326:.366;line(front,[[0,y],[e,y]],.0030,mesh,METAL,.009);}
    if(close)for(let j=0;j<(hero?16:9);j++){const x=.010+j*(hero?.0230:.041);line(front,[[x,.204+.10*smooth((x-.31)/.09)],[x,.344]],.0026,mesh,METAL,.010);}}
   blob(prow,[[.468,.236,.314],[.560,.232,.320],[.640,.236,.320]],deep,grille,.004,{n:12,across:3,r0:.022,r1:.016,rim:[.008,soft,PAINT,.006]});
   if(!far)disc(ctx,prow,.690,.280,.046,.006,close?[[.86,1.08,0,ink,gloss],[.0005,.88,.005,clear,LENS]]:[[.0005,1,0,clear,LENS]]);
   // A blade of a lip along the chin.
   grid(g,range(hero?26:close?14:hi?8:3,t=>{const u=1.02*t,k=smooth((1.05-u)/.12);return [[.172,.002],[.156,.014*k],[.136,.022*k],[.118,.014*k],[.114,-.03]].map(([v,l])=>prow(u,v,l));}),paint,PAINT);
   if(far)return;
   line(prow,dense([[0,.507],[.90,.512],[1.06,.520]]),.0042,shut,seal,.003);
   // The bonnet: its front edge runs over the lamps, its sides up the wings; louvres before the screen.
   line(bonnet,[[.056,.330],[.066,.44],[.100,.58],[.150,.665]],.0040,shut,seal,.003);
   line(bonnet,[...range(hi?10:4,t=>{const d=mix(.150,1.210,t);return [d,mix(.665,.735,smooth((d-.1)/.7))];}),[1.228,.715],[1.234,0]],.0040,shut,seal,.003);
   if(hi){line(bonnet,[[1.262,.02],[1.262,.66]],.0140,black,seal,.004);
    for(const [a,b] of [[.02,.30],[.33,.64]])rod([[a,bonnet(1.282,a)[1]+.016,1.282],[b,bonnet(1.282,b)[1]+.018,1.290]],.0065,black,rubber);}
   blob((x,d,l)=>bonnet(d,x,l),[[-.02,1.052,1.108],[.200,1.052,1.108],[.232,1.060,1.102]],shut,PAINT,.002,{n:8,across:2,r0:0,r1:.018,rim:[.005,paint,PAINT,.004]});
   if(hi)for(let j=0;j<(close?9:5);j++){const x=.012+j*(close?.024:.043);line(bonnet,[[1.060,x],[1.100,x]],.0056,deep,seal,.004);}
   // The gill behind the front wheel, a bright bar across it.
   blob(side,[[1.120,.735,.788],[1.160,.722,.792],[1.330,.728,.796],[1.362,.740,.790]],shut,PAINT,.003,{n:14,across:3,r0:.020,r1:.014,rim:[.007,soft,PAINT,.005]});
   if(hi)for(const y of [.742,.758,.774])line(side,[[1.146,y],[1.340,y+.004]],.0044,deep,seal,.006);
   blob(side,[[1.205,.752,.768],[1.272,.753,.769]],...[steel,CHROME],.011,{n:8,across:2,r0:.008,r1:.008});
   // Doors with their rounded lower corners, handle, rubbing strip in body colour.
   const door=curve([[1.452,.905],[1.420,.820],[1.408,.620],[1.412,.420],[1.436,.345],[1.500,.318],[2.000,.318],[2.520,.322],[2.590,.360],[2.634,.470],[2.700,.620],[2.712,.780],[2.700,.935]],close?40:14);
   if(hi)line(side,door,.0044,shut,seal,.004);
   blob(side,[[2.430,.790,.822],[2.480,.778,.836],[2.620,.780,.838],[2.660,.794,.826]],shut,PAINT,.002,{n:12,across:3,r0:.02,r1:.02});
   blob(side,[[2.440,.800,.822],[2.530,.794,.828],[2.650,.798,.824]],paint,PAINT,.017,{n:10,across:3,r0:.012,r1:.012});
   if(hi){line(side,dense([[4.165,.300],[4.170,.545],[4.40,.552]],.08),.0040,shut,seal,.003);line(side,[[.300,.500],[.36,.505]],.0036,shut,seal,.003);}
   blob(side,[[3.975,.445,.478],[4.120,.447,.480]],[.55,.030,.028],LENS,.006,{n:8,across:2,r0:.012,r1:.012,rim:[.004,shut,PAINT,.006]});
   // Mirrors on two thin arms.
   {const m=[.910,1.000,1.700];for(const q of [.018,-.024])rod([[.720,m[1]-.052+q*.4,1.750],[m[0]-.06,m[1]-.004+q,m[2]+.02]],.011,paint,PAINT);
    g.loft([[-.092,.26,.34],[-.060,.78,.80],[-.005,1,1],[.036,1,1],[.043,.92,.90]].map(([v,a,b])=>({z:dz(m[2]+v),x:m[0],w:.184*a,top:m[1]+.054*b,bot:m[1]-.056*b,e:2.6})),{seg:close?20:8,sub:close?2:1,c:paint,m:PAINT});
    if(hi)grid(g,[-1,1].map(q=>[-1,1].map(k=>[m[0]+q*.074,m[1]+k*.038,dz(m[2]+.0445)])),bright,CHROME);}
   // Tail lamps: red below from the corner in to the lid, a taller clear and red part outside.
   blob(stern,[[.372,.691,.797],[.420,.677,.825],[.560,.679,.835],[.590,.681,.901],[.700,.695,.913],[.860,.719,.901]],[.100,.012,.014],LENS,.005,{n:26,across:6,r0:.034,r1:.040,rim:[.007,shut,gloss,.008]});
   blob(stern,[[.392,.701,.799],[.440,.693,.811],[.580,.695,.817]],red,LIGHT,.011,{n:12,across:3,r0:.030,r1:.004});
   blob(stern,[[.600,.697,.807],[.840,.737,.811]],red,LIGHT,.011,{n:12,across:3,r0:.004,r1:.030});
   blob(stern,[[.606,.819,.891],[.700,.819,.899],[.836,.823,.887]],[.80,.62,.60],LENS,.012,{n:12,across:3,r0:.004,r1:.030});
   // The lid of the boot, its ducktail edge and the recess for the plate.
   line(stern,dense([[.352,.556],[.352,.750],[.565,.800],[.600,.900],[.640,.955]],.08),.0042,shut,seal,.003);
   blob(rear,[[-.02,.600,.760],[.250,.600,.760],[.320,.620,.750]],soft,PAINT,.002,{n:12,across:4,r0:0,r1:.030,rim:[.010,paint,PAINT,.006]});
   if(hi)blob(rear,[[-.02,.752,.768],[.200,.752,.766]],shut,PAINT,.006,{n:6,across:2,r0:0,r1:.006});
   grid(g,range(hero?22:close?12:hi?7:3,t=>{const x=.665*t,b=.030*(x/.665)**2;return [[4.270,-.004],[4.350,.010],[4.420,.024],[4.434,.020],[4.424,-.004],[4.400,-.030]].map(([d,h])=>[x,bonnet(4.300,x)[1]+.004+h-b*.15-.022*smooth((t-.72)/.28),dz(d-b)]);}),paint,PAINT);
   if(hi)line(bonnet,dense([[4.030,.690],[4.32,.665]],.08),.0036,shut,seal,.003);
   line(stern,dense([[0,.552],[.60,.553],[1.10,.556]]),.0050,shut,seal,.002);
   if(hi)line(stern,dense([[0,.482],[.60,.484],[1.12,.488]]),.0046,soft,PAINT,.003);
  });
  // Fuel flap on the right.
  if(hi)blob(side,[[3.800,.700,.822],[3.880,.700,.824],[3.960,.702,.822]],null,PAINT,.003,{n:12,across:2,r0:.020,r1:.020,rim:[.0065,shut,PAINT,.004]});
  if(!far){
   tag(ctx,.684,rear(0,.684,.010)[2],1,'BAHN 46',[.80,.80,.76],[.05,.14,.42],.300,.118);
   grid(g,range(close?10:4,t=>{const x=mix(-.60,.60,t);return [[3.86,.150],[4.10,.200],[4.300,.250],[4.375,.285]].map(([d,y])=>[x,y+.02*(x/.6)**2,dz(d)]);}),[.030,.031,.034],satin,true);
  }
  for(const x of [-.440,-.330,.330,.440])tip(x,.212,4.445,.040);
 },
 gt40(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,dz,band,line,twin,blob,prow,stern,screen,pane}=ctx,{rod,drum,box}=shop(ctx);
  const shut=tint(paint,.15).map(v=>v*.6),edge=tint(paint,.9),deck=(x,d,l)=>bonnet(d,x,l),bare=[.46,.48,.50],plate=[.075,.078,.085];
  // a row of rivets along a run of points on some face
  const rivets=(f,pts,n,r=.0085)=>{if(close)for(const [u,v] of curve(pts,n-1))stud(g,f,u,v,r,steel,METAL);};
  twin(()=>{
   // The mouth: a slatted cooler standing in a shallow frame, an upright duct at each end.
   if(hi)blob(front,[[-.02,.084,.272],[.330,.084,.272],[.400,.104,.262]],shut,PAINT,.002,{n:14,across:4,r0:0,r1:.030,rim:[.007,edge,PAINT,.005]});
   blob(front,[[-.02,.112,.248],[.330,.112,.248]],deep,grille,.006,{n:8,across:3,r0:0,r1:.004});
   if(!far)for(let j=0;j<(close?9:4);j++){const y=.118+j*(close?.0142:.034);band(front,0,.326,y,y+.0065,[.36,.37,.385],METAL,.010,close?5:2);}
   if(hi)blob(front,[[.448,.108,.276],[.486,.092,.280],[.520,.100,.276]],deep,grille,.004,{n:8,across:3,r0:.020,r1:.020,rim:[.007,edge,PAINT,.006]});
   // A bare plate at each corner, riveted on, with a white lamp over an orange one.
   if(!far)blob(prow,[[.570,.108,.292],[.650,.112,.296],[.768,.128,.300]],plate,satin,.004,{n:12,across:4,r0:.008,r1:.008,rim:[.005,[.16,.165,.175],satin,.005]});
   if(!far){blob(prow,[[.606,.206,.272],[.706,.208,.274]],[.90,.91,.92],LENS,.010,{n:8,across:3,r0:.008,r1:.008,rim:[.005,ink,seal,.010]});
    disc(ctx,prow,.672,.164,.024,.010,[[.0005,1,0,[.86,.16,.02],LENS]]);}
   rivets((u,v,l)=>prow(u,v,l+.004),[[.582,.284],[.752,.290]],4,.0075);rivets((u,v,l)=>prow(u,v,l+.004),[[.752,.142],[.752,.240]],3,.0065);
   // The sharp edge all round the nose.
   if(!far)g.tube(range(hero?20:close?12:6,t=>prow(.86*t,.330,.001)),.0085,.0085,{sides:close?6:4,c:paint,m:PAINT,up:[0,1,0]});
   // Lamps under covers let into the wings, each in a riveted bare-metal frame; two units in a row inside.
   const eye=[[.500,.150,.352],[.600,.110,.380],[.720,.110,.392],[.800,.150,.360]];
   blob(deck,eye,[.012,.013,.016],gloss,.004,{n:close?20:10,across:close?6:3,r0:.014,r1:.050,rim:[.013,bare,METAL,.006]});
   if(!far)for(const [x,d,r] of [[.594,.290,.047],[.704,.284,.050]])disc(ctx,(u,v,l)=>deck(x+(u-x),d+(v-d)*.92,l),x,d,r,.007,close?[[.84,1,0,steel,CHROME],[.0005,.86,.004,[.80,.82,.84],LENS]]:[[.0005,1,0,[.80,.82,.84],LENS]]);
   rivets((u,v,l)=>deck(u,v,l+.008),[[.508,.176],[.506,.330]],4,.0065);rivets((u,v,l)=>deck(u,v,l+.008),[[.560,.130],[.700,.116]],4,.0065);
   // The cooler breathes out through a deep step across the nose, turned up behind the front edge; the
   // panel round it is held by clips.
   blob(deck,[[-.02,.480,.655],[.300,.480,.655],[.386,.500,.645]],deep,grille,.005,{n:14,across:4,r0:0,r1:.022,rim:[.010,edge,PAINT,.008]});
   if(hi)for(let j=0;j<(close?5:3);j++){const d=.510+j*(close?.030:.060);line(bonnet,dense([[d,0],[d,.350]],.12),.0062,[.050,.052,.060],satin,.010);}
   if(far)return;
   line(bonnet,[[.655,.392],[1.020,.420],[1.060,.400],[1.066,0]],.0042,shut,seal,.004);
   for(const [x,d] of [[.330,1.066],[.372,.660]]){const p=bonnet(d,x);box(x,p[1]+.008,d,.036,.014,.052,steel,CHROME);}
   // Ducts let into the crests of the wings.
   blob(deck,[[.470,.760,.800],[.520,.735,.862],[.572,.800,.880]],deep,grille,.004,{n:8,across:3,r0:.018,r1:.018,rim:[.006,edge,PAINT,.005]});
   line(side,dense([[1.245,.090],[1.245,.560],[1.215,.690]],.1),.0044,shut,seal,.003);
   // Door: bolted seams, handle; the front post is a strip of metal with rivets in it.
   const door=[[1.440,.735],[1.408,.640],[1.408,.345],[2.300,.345],[2.352,.440],[2.372,.690]];if(hi)line(side,close?dense(door,.12):door,.0046,shut,seal,.003);
   blob(side,[[2.186,.590,.606],[2.290,.590,.612]],steel,CHROME,.012,{n:8,across:2,r0:.008,r1:.008});
   blob(side,[[1.372,.400,.480],[1.388,.400,.480]],steel,CHROME,.006,{n:5,across:2,r0:.004,r1:.004});
   // The mouth behind the door, a deeper slot above it at the shoulder.
   blob(side,[[2.405,.400,.640],[2.440,.380,.664],[2.500,.380,.656]],deep,grille,.004,{n:12,across:5,r0:.018,r1:.018,rim:[.008,edge,PAINT,.006]});
   blob(side,[[2.590,.600,.640],[2.680,.566,.664],[2.860,.572,.660],[2.950,.596,.636]],tint(paint,.35),PAINT,.002,{n:close?18:8,across:4,r0:.05,r1:.05,rim:[.007,edge,PAINT,.005]});
   blob(side,[[2.610,.606,.640],[2.680,.580,.656],[2.740,.590,.650]],deep,grille,.004,{n:10,across:3,r0:.04,r1:.03});
   if(close)for(const [d,y] of [[2.780,.395],[1.300,.150],[2.800,.150]])stud(g,side,d,y,.0085,steel,METAL);
   // Where the tail parts from the cabin.
   line(side,dense([[2.545,.735],[2.545,.110]],.1),.0062,deep,seal,.004);line(bonnet,[[2.545,.640],[2.545,.800]],.0062,deep,seal,.004);
   // Two snorkels standing over the deck, open to the front.
   {const n=hero?20:close?12:hi?10:5,row=[[3.200,.955,.066,.060],[3.225,.968,.074,.070],[3.300,.958,.072,.070],[3.420,.900,.058,.066],[3.540,.826,.036,.046],[3.620,.786,.010,.012]].filter((_,i)=>hi||i!==1&&i!==4);
    grid(g,row.map(([d,y,w,h])=>range(n,t=>{const a=t*2*Math.PI,s=Math.sin(a);return [.400+w*Math.cos(a),s<0?mix(y,bonnet(d,.40)[1]-.02,-s):y+h*s,dz(d+(s<0?.030*s:0))];})),paint,PAINT,true);
    if(hi)grid(g,range(n,t=>[1,.0005].map(q=>{const a=t*2*Math.PI,s=Math.sin(a);return [.400+.058*q*Math.cos(a),.950+(s<0?.085:.052)*q*s,dz(3.206+(s<0?.02*s:0))];})),deep,grille,true);}
   // A box of louvres behind the glass, with a bright bar at its front edge.
   blob(deck,[[-.02,3.640,3.780],[.200,3.640,3.780],[.236,3.650,3.770]],shut,PAINT,.006,{n:8,across:3,r0:0,r1:.018,rim:[.008,edge,PAINT,.008]});
   // The upright panel: rivets, mesh in thin frames, a round red lamp over another, a gap for the pipes.
   if(!far)g.tube(range(hero?16:close?9:5,t=>rear(.830*t,.760,.002)),.0095,.0095,{sides:close?6:4,c:paint,m:PAINT,up:[0,1,0]});
   if(hi)for(const x of [.215,.470,.725])disc(ctx,rear,x,.704,.020,.003,[[.0005,1,.004,steel,METAL]]);
   if(hi)blob(rear,[[-.02,.372,.655],[.166,.372,.655]],deep,grille,.004,{n:6,across:4,r0:0,r1:.012,rim:[.007,shut,PAINT,.005]});
   blob(rear,[[.212,.428,.640],[.620,.434,.640],[.648,.446,.630]],[.035,.036,.040],grille,.004,{n:12,across:4,r0:.008,r1:.010,rim:[.008,plate,satin,.006]});
   if(hi){const nx=hero?22:close?13:7,ny=hero?11:close?7:4;for(let j=0;j<nx;j++){const x=mix(.226,.634,j/(nx-1));line(rear,[[x,.438],[x,.632]],.0036,bare,METAL,.009);}for(let j=0;j<ny;j++){const y=mix(.440,.630,j/(ny-1));line(rear,dense([[.218,y],[.642,y]],.15),.0036,bare,METAL,.011);}}
   rivets((u,v,l)=>rear(u,v,l+.004),[[.240,.658],[.620,.656]],4,.0060);rivets((u,v,l)=>rear(u,v,l+.004),[[.240,.412],[.620,.416]],4,.0060);
   for(const y of [.596,.470]){const p=rear(.755,y,0),at=turned([.755,y,p[2]+.002],[0,.02,1]);
    if(hi)spin(g,at,[[.052,-.01],[.053,.010],[.047,.014],[.043,.008]],close?22:10,ink,gloss);spin(g,at,[[.044,.008],[.034,.020],[.018,.022],[.016,.030],[.0005,.032]],close?18:8,red,LIGHT);}
  });
  if(hi){
   // Riveted frames round the side glass, a small sliding pane in each; seams and hinge of the roof doors.
   const pin=(p,q,l=.004)=>[p[0]+q*l,p[1],p[2]];
   twin(()=>{
    if(close)for(let j=0;j<13;j++){const t=j/12,d=mix(1.42,2.30,t),p=pane(d,.735);g.lathe(pin(p,1),[[.0075,-.004],[.0065,.004],[.0005,.006]],{axis:'x',segs:6,c:steel,m:METAL});}
    const w=[[1.960,.800],[2.160,.800],[2.160,.900],[1.960,.900],[1.960,.800]].map(([d,y])=>pin(pane(d,y),1,.006));g.tube(w,.0055,.0055,{sides:4,c:grey,m:satin,up:[0,1,0]});
   });
   twin(()=>{
    // the doors are cut well into the roof
    const top=(u,t,l)=>{const p=screen(1,t,u);return [p[0],p[1]+l,p[2]];};
    line(top,[[.95,.04],[.60,.06],[.54,.12],[.54,.66],[.62,.74],[.95,.76]],.0046,shut,seal,.004);
    if(close)for(let j=0;j<6;j++)stud(g,top,mix(.60,.94,j/5),.80,.0070,steel,METAL);
    const e=range(hero?22:10,t=>{const p=screen(2,mix(.04,.955,t),S.cabin.margin[1]*(1-.16*(1-Math.sqrt(Math.max(0,1-(Math.max(0,Math.abs(2*mix(.04,.955,t)-1)-.45)/.55)**2)))));return [p[0],p[1]+.004,p[2]];});g.tube(e,.0075,.0075,{sides:hero?6:4,c:edge,m:PAINT,up:[0,1,0]});
   });
   for(const x of [-.075,.075]){const p=screen(1,.965,x/.5);box(x,p[1]+.006,p[2]-dz(0),.070,.016,.085,steel,CHROME);}
  }
  // The bubble in the right-hand half of the roof, room for a tall driver's helmet.
  {const n=hero?22:close?14:hi?12:6,p=screen(1,.36,.44);grid(g,range(n,t=>(!hi?[1,.72,.0005]:[1,.90,.72,.45,.0005]).map((q,k)=>[p[0]+.150*q*Math.cos(t*2*Math.PI),p[1]+[-.006,.020,.034,.041,.043][hi?k:k*2]-.010*q*Math.cos(t*2*Math.PI),p[2]+.190*q*Math.sin(t*2*Math.PI)])),paint,PAINT);}
  // ---- frame ----
  ctx.frame=g.i.length;
  if(!far){
   box(0,.085,2.10,1.40,.020,2.20,ink,satin);
   // Two fat pipes side by side through the gap, the gearbox in its cradle beneath.
   for(const x of [-.088,.088]){drum([x,.440,4.100],'z',[[.074,-.36],[.076,.030],[.080,.040],[.074,.052],[.062,.046],[.060,-.10]],[.20,.202,.21],METAL,hero?24:close?14:hi?12:7);drum([x,.440,4.080],'z',[[.061,0],[.0005,-.002]],deep,grille,hero?16:7);}
   g.loft([[3.62,.30,.130,.330],[3.92,.38,.120,.330],[4.02,.36,.130,.320],[4.035,.32,.150,.300]].map(([d,w,b,t])=>({x:0,z:dz(d),w,bot:b,top:t,e:5})),{seg:close?16:hi?12:8,sub:1,c:ink,m:gloss});
   if(hi)twin(()=>{box(.300,.290,3.985,.180,.060,.060,ink,gloss);rod([[.330,.290,3.96],[.640,.300,3.62]],.018,ink,satin,close?8:5);});
  }
  // White letters round each tyre; the word is made up.
  if(hero){branded(ctx,0,'VELTRIX',.262,.044,.42);branded(ctx,1,'VELTRIX',.262,.044,.42);}
  // The engine seen through the glass on the meshes that do not open; the opener models it in full.
  if(close&&!hero){box(0,.560,2.95,.50,.14,.62,dark,satin);drum([0,.690,2.95],'y',[[.110,-.05],[.110,.030],[.080,.034],[.0005,.020]],[.66,.46,.12],METAL,14);}
 },
 };
}

export function openers25c(kit,{lid,tools,moving,each,carve,above,beside,hull,lacquer}){
 const {C,CHROME,METAL,black,dark,grey,steel,red,rubber,enamel,grille,range,grid,pair}=kit,{coil}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),cast=C(.36,.75,.1),alloy=[.40,.41,.43],ink=[.012,.013,.015],liner=[.040,.042,.047],silver=C(.30,.88,.20),scarlet=[.42,.012,.014],sky=[.015,.34,.72],gold=[.66,.44,.10];
 return {
 // The nostrils go up with the lid. A bright straight six in blue hoses under a red brace.
 e46(ctx,parts){
  const {g,dz,paint,PAINT,front}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),hinge=[7,0,.905,1.234];
  lid(ctx,parts,{outline:[...edgeOf(ctx,[[.048,0],[.048,.20],[.050,.32],[.066,.44],[.100,.58]]),...range(6,t=>{const d=mix(.150,1.210,t);return [mix(.665,.735,smooth((d-.1)/.7)),d];}),[.715,1.228],[0,1.234]],hinge,floor:.32,narrow:.60,from:.170,
   carry:([x,y,d])=>d<.16&&Math.abs(x)<.345&&y>.495&&y<.72,
   ribs:[[.020,[[.05,.12],[.50,.16],[.60,.32],[.62,.86],[.57,1.12],[.05,1.14]]],[.016,[[.10,.66],[.52,1.08]]],[.016,[[.10,.66],[.48,.24]]]]});
  // behind them a second pair, and the edge of the lid folded down round their frames
  moving(ctx,hinge,()=>grid(g,range(16,t=>{const x=mix(-.330,.330,t);return [[.690,-.012],[.600,-.010],[.512,-.004]].map(([y,l])=>front(x,y,l+.010));}),paint,PAINT,true));
  pair(g,()=>grid(g,range(8,t=>[.530,.650].map(y=>front(mix(.040,.290,t),y,.005))),[.030,.031,.034],grille,true));
  moving(ctx,hinge,()=>pair(g,()=>rod([[.600,.862,1.170],[.606,.780,1.080],[.606,.720,1.050]],.022,paint,PAINT,8)));
  pair(g,()=>{form(.500,[[.55,.11,.36,.640],[.63,.21,.36,.712],[.86,.21,.36,.722],[.95,.11,.36,.660]],ink,satin,{e:2.4,seg:20});
   drum([.490,.724,.745],'y',[[.060,0],[.060,.008],[.030,.012],[.018,.024],[.0005,.026]],steel,METAL,22);each(3,0,1,(t,j)=>{const a=j*2.094;drum([.490+.044*Math.cos(a),.730,.745+.044*Math.sin(a)],'y',[[.008,0],[.008,.010],[.0005,.011]],steel,CHROME,6);});});
  pipe([[-.460,.744,.745],[-.300,.772,.735],[0,.782,.730],[.300,.772,.735],[.460,.744,.745]],.014,scarlet,enamel,12);
  // Cooler, shroud, and a bright slam panel across the front.
  box(0,.470,.275,.74,.260,.055,dark,grille);form(0,[[.215,.86,.610,.640],[.235,.90,.606,.646],[.300,.90,.606,.650],[.315,.86,.610,.644]],alloy,silver,{e:6,seg:14,sub:1});
  drum([-.02,.470,.330],'z',[[.130,0],[.130,.020],[.118,.022]],ink,satin,22);each(5,0,2*Math.PI*.8,a=>rod([[-.02,.470,.338],[-.02+.115*Math.cos(a),.470+.115*Math.sin(a),.340]],.012,ink,satin,5));
  // Block and long black cam cover with a bright rib down it, tipped a little to the right.
  box(.030,.480,.76,.30,.26,.78,dark,cast);
  form(.070,[[.385,.19,.560,.676],[.415,.24,.550,.704],[1.08,.24,.560,.728],[1.11,.19,.570,.712]],ink,satin,{e:4.5,seg:18});form(.070,[[.440,.070,.690,.716],[1.05,.070,.708,.740]],alloy,silver,{e:5,seg:12,sub:1});
  each(6,.47,1.03,d=>pair(g,()=>drum([.070+.098,.700+(d-.47)*.03,d],'y',[[.009,0],[.008,.012],[.0005,.013]],steel,METAL,7)));
  drum([.125,.716,.500],'y',[[.030,-.01],[.030,.020],[.024,.026],[.0005,.027]],sky,enamel,16);
  for(const [x,y,r] of [[-.02,.600,.056],[.120,.600,.056],[.05,.450,.066],[-.150,.500,.044]])drum([x,y,.355],'z',[[.0005,-.020],[r*.4,-.020],[r*.8,-.014],[r,-.012],[r,.014]],alloy,METAL,20);
  // Six throttles in a row under a silver plenum, blue couplings between them.
  form(-.270,[[.430,.13,.550,.686],[.460,.17,.540,.712],[1.03,.17,.540,.726],[1.06,.13,.550,.706]],alloy,silver,{e:3,seg:18});
  each(6,.500,1.00,d=>{pipe([[-.200,.640,d],[-.135,.640,d],[-.060,.620,d]],.027,sky,enamel,12);drum([-.150,.641,d],'x',[[.029,-.008],[.033,-.006],[.033,.006],[.029,.008]],steel,METAL,14);});
  // Air box on the right-hand front corner feeding it, blue hoses forward to the cooler.
  form(-.400,[[.290,.22,.42,.624],[.320,.27,.42,.650],[.520,.27,.42,.674],[.550,.22,.42,.660]],ink,satin,{e:4.5,seg:14});each(5,-.50,-.30,x=>box(x,.668,.420,.012,.014,.17,ink,satin));
  pipe([[.060,.640,.40],[.120,.668,.345],[.240,.660,.330],[.300,.600,.300]],.026,sky,rubber,12);pipe([[.180,.560,.42],[.270,.600,.52],[.330,.640,.72],[.320,.660,.95]],.022,sky,rubber,12);
  form(.420,[[.300,.16,.42,.620],[.325,.20,.41,.644],[.490,.20,.41,.664],[.515,.16,.42,.652]],[.60,.60,.58],enamel,{e:4,seg:16});cap(.420,.668,.400,.030,sky,enamel);
  form(.480,[[.980,.12,.50,.700],[1.000,.15,.49,.722],[1.110,.15,.49,.732],[1.130,.12,.50,.716]],alloy,silver,{e:4,seg:14});cap(.480,.738,1.055,.024,black);
  drum([-.420,.690,1.090],'z',[[.088,-.05],[.094,0],[.088,.03]],ink,enamel,22);drum([-.420,.690,1.030],'z',[[.028,-.08],[.028,.01]],alloy,METAL,12);
  each(6,.50,1.02,(d,j)=>pipe([[.070,.722+(d-.5)*.03,d],[.130,.748,d+.01],[.215,.700,d+.02],[.240,.600,d+.03]],.007,scarlet,rubber,5));
  form(0,[[1.140,1.00,.50,.715],[1.155,1.04,.49,.730],[1.185,1.04,.49,.738],[1.198,1.00,.50,.730]],ink,satin,{e:6,seg:12,sub:1});
 },
 // The whole tail goes back on hinges at its lower edge and bares a big iron eight under one round filter.
 gt40(ctx,parts){
  const {g,G,S,dz}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),hinge=[7,0,.390,4.010],ax=S.front+G.WB,{rR}=G,half=G.trackR/2-G.wR/2,E=2.545,chrome=[steel,CHROME];
  const tail=beside(hull([[E,-.4],[E,2],[5.5,2],[5.5,-.4]])),far=([x,y,d])=>d>E-.02;
  carve(ctx,[
   {pick:([x,y,d],t)=>t<parts.cabin&&d>E+.01&&Math.abs(x)<.66&&(y<.33||Math.abs(x)>.55&&Math.hypot(d-ax,y-rR)<rR+.075)},
   // (nor is there sheet metal under the glass)
   {pick:([x,y,d],t)=>t<parts.cabin&&d>E+.03&&d<3.56&&Math.abs(x)<.56&&y>.60,cut:above([[.44,2.62],[.40,3.46],[-.40,3.46],[-.44,2.62]]),rest:hinge},
   {pick:(c,t)=>t<parts.interior&&far(c),cut:tail,hinge,back:r=>lacquer(r)?[.012,ctx.paint.map(v=>v*.45+.004),ctx.PAINT]:null},
   {pick:(c,t)=>t>=parts.features&&t<ctx.frame&&far(c),cut:tail,hinge},
  ],kit);
  const wall=[[.838,.110],[.838,.600],[.800,.700],[.640,.735],[.600,.860],[.480,.965],[0,.985]];
  grid(g,[...wall,...wall.slice(0,-1).reverse().map(([x,y])=>[-x,y])].map(([x,y])=>[[x,y,dz(E+.006)],[x*.94,.11,dz(E+.030)]]),ctx.paint,ctx.PAINT,true);
  grid(g,range(8,t=>[.790,.920].map(y=>[mix(-.36,.36,t),y,dz(E+.012+.024*(.985-y)/.87)])),black,grille,true);
  box(0,.095,3.10,1.16,.020,1.08,ink,satin);
  pair(g,()=>{
   for(const p of [[[.42,.62,2.58],[.34,.54,3.70]],[[.42,.16,2.58],[.34,.20,3.74]],[[.42,.16,2.58],[.40,.57,3.10]],[[.34,.20,3.74],[.40,.57,3.10]],[[.34,.54,3.70],[.34,.20,3.74]]])rod(p,.016,ink,satin,8);
   // valve covers with bright ribs, plugs and leads, four pipes a side crossing up and over to the tail
   form(.235,[[2.640,.13,.560,.652],[2.660,.17,.550,.676],[3.200,.17,.550,.676],[3.220,.13,.560,.652]],...chrome,{e:3.4,seg:18});each(4,-.045,.045,x=>box(.235+x,.678,2.93,.009,.008,.46,alloy,METAL));
   each(4,2.72,3.14,(d,j)=>{pipe([[.300,.520,d],[.390,.560,d+.02],[.400,.650-.02*j,mix(d,3.36,.55)],[.260-.03*j,.640-.03*j,3.44],[.110,.540,3.62]],.025,[.60,.60,.58],enamel,10);pipe([[.300,.590,d+.03],[.355,.650,d+.03],[.200,.700,d+.05],[.070,.690,3.22]],.0060,ink,rubber,5);});
   const hub=half-.02;
   for(const [y0,y1] of [[.180,rR-.13],[.470,rR+.14]])for(const d of [ax-.42,ax+.14])rod([[.330,y0,d],[hub,y1,ax]],.013,...chrome,8);
   rod([[hub-.10,rR,ax],[.16,rR,ax]],.026,dark,cast,10);drum([hub-.04,rR,ax],'x',[[.0005,-.04],[.120,-.036],[.120,.012],[.0005,.016]],alloy,METAL,22);
   rod([[hub-.05,rR+.10,ax+.05],[.370,.640,ax+.02]],.019,gold,enamel,10);coil(ctx,[(hub+.330)/2,rR+.12,ax+.03],.160,.040,6,.007,...chrome);
   // brake ducts, tanks in the sponsons
   form(.640,[[2.60,.24,.12,.44],[2.86,.20,.12,.42]],ink,satin,{e:4,seg:12});cap(.640,.452,2.70,.034,...chrome);pipe([[.560,.560,2.60],[.620,.560,2.90],[.560,.500,3.10],[hub-.06,.420,ax-.06]],.034,ink,rubber,12);
  });
  box(0,.360,2.93,.40,.36,.66,dark,cast);
  form(0,[[2.660,.20,.560,.664],[2.680,.24,.550,.686],[3.180,.24,.550,.686],[3.200,.20,.560,.664]],alloy,silver,{e:4,seg:16});
  // One four-barrel carburettor under a round filter: gold ring, bright lid, wing nut.
  form(0,[[2.850,.13,.680,.735],[2.870,.16,.680,.745],[3.010,.16,.680,.745],[3.030,.13,.680,.735]],alloy,cast,{e:4,seg:14});
  drum([0,.772,2.940],'y',[[.148,-.026],[.156,-.020],[.156,-.006]],...chrome,30);drum([0,.772,2.940],'y',[[.148,-.010],[.148,.026]],gold,satin,30);drum([0,.772,2.940],'y',[[.156,.024],[.156,.034],[.140,.042],[.050,.040],[.0005,.040]],...chrome,30);drum([0,.814,2.940],'y',[[.010,0],[.010,.016],[.0005,.018]],...chrome,8);
  drum([0,.690,3.215],'y',[[.044,-.08],[.044,.030],[.034,.046],[.0005,.048]],scarlet,enamel,18);
  form(0,[[3.220,.34,.150,.540],[3.34,.28,.150,.520],[3.62,.24,.160,.360],[3.70,.22,.170,.330]],alloy,cast,{e:3.4,seg:18});each(4,3.40,3.60,d=>form(0,[[d-.007,.290,.155,.512-.50*(d-3.34)],[d+.007,.290,.155,.508-.50*(d-3.34)]],alloy,cast,{e:3.4,seg:12,sub:1}));
  pair(g,()=>pipe([[.110,.540,3.60],[.095,.480,3.70],[.088,.440,3.78]],.060,[.60,.60,.58],enamel,14));
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES25C,wheels:WHEELS25C,features:features25c,openers:openers25c};
