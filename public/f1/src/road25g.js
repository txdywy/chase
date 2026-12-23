// A mid-engined coupe of 1971 with lamps lying on its wings and slats over its engine, and the square
// hatchback of 1993 that was sold to racers without a back seat: two more of the 2025 Red Line Club
// releases, in the form of road26.js. From the maker's photographs and published
// dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {curve,parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];

export const SHAPES25G={
 // Low nose between two long wings, a cabin like a bubble set into them, haunches that swell over the
 // rear wheels and a tail cut off in one shallow panel.
 miura:{
  front:.935,length:4.390,fairing:.15,crisp:.012,clearance:.026,fan:32,well:.58,ownDoors:true,valley:true,eye:.18,
  shoulder:[.17,.14],sill:.215,flare:[0,.5,.6],
  shoulderAt(d){
   const e=smooth(d/.50),r=1-smooth((d-3.95)/.42),m=smooth((d-1.45)/.35)*(1-smooth((d-2.75)/.35));
   return [mix(.070,mix(.200,.110,m),e)*mix(.42,1,r),mix(.050,mix(.165,.055,m),e)*mix(.40,1,r)];
  },
  body:[[0,.448,.440,.600],[.05,.486,.482,.672],[.14,.530,.572,.736],[.30,.584,.682,.790],[.50,.626,.772,.828],[.70,.656,.820,.850],[.90,.690,.856,.858],[1.10,.722,.862,.852],[1.35,.756,.842,.838],[1.62,.782,.790,.828],
   [1.95,.790,.752,.828],[2.40,.796,.746,.834],[2.75,.812,.766,.846],[3.05,.826,.806,.866],[3.40,.832,.838,.886],[3.70,.830,.836,.882],[3.95,.818,.812,.866],[4.18,.804,.784,.836],[4.32,.792,.762,.796],[4.390,.770,.738,.752]],
  nose:[[.200,.120],[.240,.050],[.275,.018],[.340,.006],[.385,.002],[.420,0],[.445,.006]],
  tail:[[.350,.100],[.380,.070],[.480,.052],[.500,.040],[.640,.038],[.680,.016],[.715,0],[.738,.004]],
  sweep:[.250,.110],
  roof:[[1.60,.840],[1.76,.930],[1.92,1.006],[2.06,1.062],[2.24,1.088],[2.50,0],[2.72,1.090],[2.92,1.052],[3.20,.984],[3.50,.908],[3.76,.850]],pull:.130,
  cabin:{a:1.470,b:2.130,c:2.800,d:3.840,base:.700,roof:.520,door:2.560,quarter:2.830,taper:.34,crown:.024,round:.100,blend:.22,margin:[.925,.700],trim:.018,header:.050,chrome:true,own:true,frit:.80,pull:[.400,.150,-.020,-.050]},
  seat:2.24,trimming:['#1b1c20','#b98546'],cuts:FINE,
  bonnet(d,x,{yc,yh,f}){
   // a flat valley between the wings, the ridge along its middle, the tail's deck let down between two seams
   const k=smooth((d-.05)/.45),b=smooth((d-2.7)/.5);
   return mix(yc,yh,smooth((x-mix(.24,.36,k)-.14*b)/mix(.34,.26,k)))+.010*bump(x,.016)*smooth((d-.36)/.06)*(1-smooth((d-1.30)/.10));
  },
  sideWidth(d,y,{w,t,axles}){
   let o=0;axles.forEach(([a,r],k)=>{const q=Math.hypot((d-a)/1.05,Math.max(0,y-r))-(r+.030);o=Math.max(o,(k?.018:.012)*smooth((.13-q)/.13));});
   const mid=smooth((d-1.45)/.30)*(1-smooth((d-2.75)/.25));
   return w+.012*Math.sin(Math.PI*Math.min(1,t*1.1))-.060*t**2.6-mid*.020*smooth((.40-y)/.20)+o;
  },
  hem:(d,open)=>Math.max(open,mix(.040,0,smooth(d/.4)),mix(0,.356,smooth((d-3.84)/.42))),
  floor:d=>mix(mix(.150,.090,smooth((d-.2)/.4)),.300,smooth((d-3.60)/.5)),
 },
 // A short wedge on a flat waist: upright lamps under a low bonnet, thin pillars, a hatch of glass that runs
 // down to a hooped wing, dark skirts all round below the rubbing strip.
 fox93:{
  front:.930,length:4.560,fairing:.10,crisp:.010,clearance:.030,ownDoors:true,
  shoulder:[.070,.055],sill:.225,flare:[0,.5,.6],
  shoulderAt(d){const e=1-smooth(d/.22),b=1-smooth((4.56-d)/.26);return [.070-.030*e-.026*b,.055-.022*e-.018*b];},
  body:[[0,.690,.676,.782],[.05,.722,.712,.806],[.14,.760,.752,.824],[.35,.800,.792,.836],[.65,.840,.826,.846],[.93,.868,.848,.850],[1.30,.900,.868,.850],[1.70,.914,.876,.848],[2.30,.918,.880,.846],[2.90,.926,.884,.846],[3.48,.936,.886,.846],
   [3.90,.928,.882,.838],[4.20,.906,.870,.822],[4.42,.884,.854,.802],[4.560,.866,.840,.782]],
  nose:[[.200,.050],[.240,.026],[.330,.034],[.440,.020],[.462,.004],[.500,0],[.560,.002],[.580,.026],[.690,.050]],
  tail:[[.250,.060],[.300,.030],[.420,.016],[.462,.004],[.500,0],[.590,.002],[.612,.022],[.820,.040],[.850,.044]],
  sweep:[.130,.060],
  roof:[[1.52,.985],[1.68,1.090],[1.84,1.188],[1.98,1.258],[2.12,1.296],[2.40,0],[2.96,1.302],[3.12,1.284],[3.32,1.206],[3.58,1.090],[3.84,.985]],pull:.070,
  cabin:{a:1.420,b:2.060,c:3.050,d:3.900,base:.738,roof:.530,door:2.830,quarter:3.540,taper:.60,crown:.030,round:.055,blend:.18,margin:[.930,.880],trim:.018,frit:.915},
  seat:2.42,trimming:['#1b1c20','#4a4d52'],cuts:FINE,
  bonnet(d,x,{yc,yh,t}){
   // the lid stands a finger proud of the wings and dips at its front edge
   const on=smooth((d-.13)/.10)*(1-smooth((d-1.30)/.12));
   return mix(yc,yh,smooth((t-.30)/.70))+.010*on*(1-smooth((x-.600)/.030))-.006*on*bump(x-.34,.10);
  },
  sideWidth(d,y,{w,t,axles}){
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-(r+.036);o=Math.max(o,.014*smooth((.060-q)/.055));});
   const [f,b]=axles,mid=d>f[0]&&d<b[0]?1:0;
   return w-.006+.008*Math.sin(Math.PI*Math.min(1,t*1.1))-.030*t**2.6+o+mid*.020*smooth((.330-y)/.05);
  },
  hem:(d,open)=>Math.max(open,mix(0,.080,smooth((d-3.95)/.40))),floor:d=>mix(.180,.300,smooth((d-3.70)/.40)),
 },
};

export const WHEELS25G={
 // six blunt spokes in bare metal over a black well, a bright lip
 fox93:{count:6,width:.0215,lip:.020,twist:0,caliper:'#33363a',dish:.034,hub:true,taper:[1.10,1.0,1.0,1.10]},
 // cast magnesium: five kidney-shaped holes round a star with a big centre nut
 miura:{count:5,lip:.018,holes:[.118,.0230,1.85],caliper:'#33363a',dish:.028,polished:true,hub:true},
};

const edgeOf=(ctx,pts)=>pts.map(([d,x])=>[x,ctx.bonnet(d,x)[2]-ctx.G.z0]);

export function features25g(kit){
 const {C,LIGHT,LENS,CHROME,METAL,black,dark,grey,steel,red,rubber,enamel,grille,seal,range,tint,grid}=kit;
 const {spin,turned,shop,stud}=clubTools(kit),{dense}=forms26(kit),{tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],indicator=[.80,.27,.012],clear=[.72,.74,.76],silver=C(.30,.88,.20),alloy=[.40,.41,.43];
 // rings of light and metal laid on a face: [inner, outer, lift, colour, material] as shares of r
 const disc=(ctx,f,x,y,r,l,rings,ry=r)=>{const {g,close,hero,hi}=ctx,n=close?(hero?28:16):hi?10:5;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+r*k*Math.cos(t*2*Math.PI),y+ry*k*Math.sin(t*2*Math.PI),l+q))),c,m);};
 return {
 miura(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,dz,band,line,twin,blob,prow,stern,screen,pane}=ctx,{drum,box,tip}=shop(ctx);
  const shut=tint(paint,.15),soft=tint(paint,.45),deck=(x,d,l)=>bonnet(d,x,l);
  twin(()=>{
   // One long slot from lamp to lamp under the nose, slats deep in it; white and amber at its ends.
   blob(prow,[[-.02,.272,.350],[.560,.274,.352],[.770,.288,.352],[.830,.304,.344]],deep,grille,.004,{n:close?26:12,across:4,r0:0,r1:.030,rim:[.008,soft,PAINT,.007]});
   if(hi)for(let j=0;j<(close?3:2);j++){const y=.292+j*.019;line(prow,dense([[0,y],[.60,y+.002]],.08),.0040,[.030,.031,.034],satin,.008);}
   if(!far){blob(prow,[[.600,.294,.340],[.690,.296,.342]],clear,LENS,.013,{n:8,across:3,r0:.010,r1:.002,rim:[.006,ink,gloss,.012]});blob(prow,[[.694,.297,.342],[.780,.304,.342]],indicator,LENS,.013,{n:8,across:3,r0:.002,r1:.016,rim:[.006,ink,gloss,.012]});}
   if(hi)blob(prow,[[.060,.232,.248],[.440,.234,.250]],deep,grille,.002,{n:10,across:2,r0:.007,r1:.007,rim:[.005,shut,PAINT,.004]});
   // Lamps lying back on the wings: a black oval with a lash of slats before and behind the white glass.
   {const x=.592,d=.330,rx=.112,rd=.158;
    disc(ctx,deck,x,d,rx,.004,close?[[1,1.08,0,ink,gloss],[.0005,1,.003,[.012,.013,.015],gloss]]:[[.0005,1.05,0,[.012,.013,.015],gloss]],rd);
    if(!far)disc(ctx,deck,x,d,.090,.011,close?[[.92,1.04,0,steel,CHROME],[.55,.93,.004,[.80,.82,.84],LENS],[.0005,.56,.007,[.92,.93,.95],LENS]]:[[.0005,1,0,[.84,.86,.88],LENS]],.100);
    if(close)for(const s of [-1,1])for(let j=0;j<5;j++){const q=x+(j-2)*.030,e=d+s*(.112+.0*j),f=d+s*(.140-.006*(j-2)**2);line(deck,[[q,e],[q,f]],.0045,[.06,.062,.068],satin,.012);}}
   // Two slatted vents in the valley.
   blob(deck,[[.052,.520,.660],[.300,.520,.660],[.372,.536,.655]],deep,grille,.004,{n:10,across:3,r0:.008,r1:.022,rim:[.007,shut,PAINT,.006]});
   if(hi)for(let j=0;j<(close?12:6);j++){const x=.066+j*(close?.0262:.056);line(deck,[[x,.532],[x,.650]],.0068,[.030,.031,.035],satin,.010);}
   if(far)return;
   // Side lamps, in black frames.
   blob(side,[[.290,.330,.364],[.392,.330,.364]],indicator,LENS,.006,{n:8,across:2,r0:.005,r1:.005,rim:[.005,ink,gloss,.006]});
   blob(side,[[4.000,.470,.512],[4.098,.470,.512]],red,LIGHT,.006,{n:8,across:2,r0:.005,r1:.005,rim:[.005,ink,gloss,.006]});
   // Shut lines: where the nose and the tail part from the cabin, the door with its raked rear edge.
   if(hi){const at=x=>1.378+.30*x;line(side,range(close?10:5,t=>{const y=mix(.226,.700,t);return [at(side(1.62,y)[0]),y];}),.0062,shut,seal,.004);line(bonnet,range(close?12:6,t=>{const x=mix(.780,0,t);return [at(x),x];}),.0055,shut,seal,.004);}
   line(side,dense([[2.560,.226],[2.630,.420],[2.740,.690]],.08),.0050,shut,seal,.003);
   line(side,dense([[2.897,.226],[2.897,.770]],.08),.0065,shut,seal,.004);
   // Handle: one bright bar lost in the slats behind the glass.
   blob(side,[[2.480,.700,.714],[2.600,.700,.716]],steel,CHROME,.010,{n:6,across:2,r0:.006,r1:.006});
   // (the tail comes away with the whole of the roof's sides behind the door)
   if(hi){const p=(d,y,l)=>{const q=pane(d,y);return [q[0]+l,q[1],q[2]];};line(p,[[2.897,.765],[2.897,.90],[2.897,1.040]],.0062,shut,seal,.004);}
   // Tail: a panel let in under the lip. Three-part lamps, a black honeycomb below with red fog lamps in it.
   line(rear,dense([[0,.640],[.40,.640],[.690,.632],[.735,.590],[.740,.500]],.08),.0060,shut,seal,.002);
   {const L=[[.368,.462,clear,LENS],[.464,.556,red,LIGHT],[.558,.664,indicator,LENS]];
    blob(rear,[[.352,.520,.612],[.500,.518,.612],[.682,.524,.608]],soft,PAINT,.003,{n:12,across:3,r0:.016,r1:.024,rim:[.006,steel,METAL,.005]});
    for(const [a,b,c,m] of L)blob(rear,[[a,.530,.600],[b,.530,.600]],c,m,.013,{n:6,across:3,r0:.006,r1:.006});}
   blob(rear,[[-.02,.384,.486],[.560,.384,.486],[.690,.400,.484]],deep,grille,.004,{n:14,across:4,r0:0,r1:.040,rim:[.008,shut,PAINT,.006]});
   if(hi)for(let j=0;j<(close?5:3);j++){const y=close?.398+j*.0185:.405+j*.030;line(rear,dense([[.170,y],[.640,y]],.12),.0032,[.075,.077,.083],satin,.009);}
   if(close)for(let j=0;j<5;j++)for(let k=0;k<7;k++){const x=.185+k*.068+(j%2)*.034,y=.390+j*.0185;if(x<.64)line(rear,[[x,y],[x,y+.016]],.0032,[.075,.077,.083],satin,.009);}
   blob(rear,[[.455,.424,.456],[.545,.424,.456]],red,LIGHT,.018,{n:6,across:2,r0:.006,r1:.006,rim:[.004,ink,gloss,.014]});
   if(close)for(const x of [.070])blob(rear,[[x-.024,.476,.492],[x+.024,.476,.492]],steel,CHROME,.016,{n:6,across:2,r0:.006,r1:.006});
   // The deck between its two seams, a lip along the edge.
   if(hi)line(bonnet,[[3.860,.500],[4.080,.498],[4.340,.490]],.0050,shut,seal,.003);
   line(bonnet,dense([[3.860,0],[3.860,.500]],.12),.0042,shut,seal,.003);
  });
  if(hi){
   // Four slats in black over the engine, wide as the glass, each a bright-edged plate standing off the next.
   const n=5,at=(u,t,l)=>{const p=screen(2,t,u*.985);return [p[0],p[1]+l,p[2]];};
   for(let j=0;j<=n;j++){const t0=.055+j*.150,t1=t0+.118,row=q=>range(hero?14:close?8:4,u=>{const p=at(mix(-S.cabin.margin[1],S.cabin.margin[1],u),q[0],q[1]);return p;});
    grid(g,[[t0,.004],[t0,.030],[t1,.012],[t1,.004]].map(row),[.022,.023,.026],satin,true);
    if(close)g.tube(row([t0+.004,.031]),.0040,.0040,{sides:4,c:[.20,.205,.215],m:satin,up:[0,1,0]});}
   twin(()=>{
    // Slats behind the side glass, edged in the body colour.
    const p=(d,y,l)=>{const q=pane(d,y);return [q[0]+l,q[1],q[2]];};
    grid(g,range(4,t=>{const y=mix(.722,.995,t),t1=(y-.735)/.25;return [2.600-.05*t1,2.812-.14*t1].map(d=>p(d,y,.0025));}),deep,grille,true);
    for(let j=0;j<(close?7:4);j++){const t=j/(close?7:4),y=mix(.735,.985,t),d0=2.610-.05*t,d1=2.800-.14*t;
     grid(g,[[0,.003],[.004,.018],[.020,.016],[.024,.003]].map(([e,l])=>[d0,(d0+d1)/2,d1].map(d=>p(d,y+e,l))),paint,PAINT,true);}
   });
  }
  // A line of cabin roof turned up over the slats.
  if(hi)g.tube(range(hero?22:10,t=>{const p=screen(1,.985,mix(-1,1,t)*.94);return [p[0],p[1]+.006,p[2]];}),.012,.012,{sides:close?6:4,c:paint,m:PAINT,up:[0,1,0]});
  // The screen in a broad silver frame.
  if(!far)twin(()=>{const e=range(hero?16:close?10:5,t=>{const p=screen(0,mix(.02,.97,t),.965);return [p[0],p[1]+.004,p[2]-.002];}),h=range(hero?10:4,t=>{const p=screen(0,.97,mix(.965,0,t));return [p[0],p[1]+.004,p[2]];});g.tube([...e,...h.slice(1)],.017,.006,{sides:close?6:4,c:[.62,.63,.65],m:silver,up:[0,1,0]});});
  // One long wiper parked upright-ish across the glass.
  if(close){const a=screen(0,.05,.05),b=screen(0,.70,.42);g.tube([a,b].map(([x,y,z])=>[x,y+.012,z-.008]),.0045,.0045,{sides:4,c:ink,m:satin,up:[0,1,0]});}
  ctx.frame=g.i.length;
  if(!far)twin(()=>{
   // A silver sill with a notch where the jack goes.
   grid(g,range(hero?22:close?12:5,t=>{const d=mix(1.390,2.990,t);return [[.214,-.004],[.208,.010],[.180,.014],[.100,.012],[.078,-.004],[.076,-.060]].map(([y,l])=>{const p=side(d,Math.max(y,.216));return [p[0]+l-.10*Math.max(0,.18-y),y,p[2]];});}),[.56,.57,.59],silver);
   if(close)line((d,y,l)=>{const p=side(d,.216);return [p[0]+.013-.10*Math.max(0,.18-y)+l,y,p[2]];},[[2.640,.086],[2.660,.130],[2.610,.150],[2.625,.200]],.0045,[.70,.71,.73],METAL,.003);
  });
  if(!far){
   tag(ctx,.415,rear(0,.415,.016)[2],1,'HELIOR',[.70,.71,.72],[.02,.02,.022],.250,.058);
   box(0,.120,2.20,1.36,.020,1.70,ink,satin);
   // Two pairs of pipes, tucked under.
   for(const x of [-.360,.360])for(const k of [-.038,.038])drum([x+k,.262,4.220],'z',[[.030,-.30],[.030,.030],[.024,.030],[.022,-.10]],[.50,.51,.53],METAL,close?14:6);
   if(hi)box(0,.270,4.02,.72,.110,.20,dark,satin);
  }
 },
 fox93(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,dz,band,line,twin,blob,nose,prow,stern,pane}=ctx,{rod,tip,box}=shop(ctx);
  const shut=tint(paint,.15),soft=tint(paint,.45),deck=(x,d,l)=>bonnet(d,x,l),skirt=[.040,.041,.046],coat=C(.36,.35,.35),chrome=[steel,CHROME];
  // Skirts: dark from the rubbing strip down, cut round by the wheel openings; rows of heights, each from one end to the other.
  const Y=.452,ax=S.front+G.WB,edge=(a,r,y)=>Math.sqrt(Math.max(.0001,(r+.030)**2-(y-r)**2));
  const cloth=(f,d0,d1,n)=>grid(g,range(close?5:hi?3:2,t=>{const y=mix(Y,S.sill+.004,t),a=d0(y),b=d1(y);return range(n,u=>f(mix(a,b,u),y,.0035));}),skirt,coat,false);
  twin(()=>{
   cloth(side,()=>.10,y=>S.front-edge(S.front,G.rF,y),far?1:4);cloth(side,y=>S.front+edge(S.front,G.rF,y),y=>ax-edge(ax,G.rR,y),far?2:hero?14:8);cloth(side,y=>ax+edge(ax,G.rR,y),()=>4.46,far?1:5);
   grid(g,range(close?5:2,t=>range(far?3:hero?16:9,u=>prow(mix(0,1.02,u),mix(Y,.206,t),.0045))),skirt,coat);
   grid(g,range(close?5:2,t=>range(far?3:hero?16:9,u=>stern(mix(0,1.02,u),mix(Y,.258,t),.0045))),skirt,coat);
   // Grille: one shallow slot under the lid.
   blob(nose,[[-.02,.602,.668],[.240,.602,.668],[.284,.606,.660]],deep,grille,.004,{n:12,across:3,r0:0,r1:.030,rim:[.007,soft,PAINT,.006]});
   if(hi)line(nose,dense([[0,.634],[.262,.634]],.1),.0038,soft,PAINT,.010);
   // Lamps: amber wedge, clear block, amber wrapped round the corner.
   blob(prow,[[.296,.590,.626],[.350,.588,.690],[.420,.588,.714],[.700,.588,.722],[.900,.592,.716],[.965,.604,.690]],ink,gloss,.004,{n:24,across:5,r0:.010,r1:.030,rim:[.006,shut,PAINT,.006]});
   blob(prow,[[.314,.600,.630],[.362,.598,.690],[.424,.598,.706]],indicator,LENS,.010,{n:8,across:4,r0:.008,r1:.003});
   blob(prow,[[.438,.600,.706],[.690,.600,.712]],clear,LENS,.010,{n:10,across:4,r0:.008,r1:.008});
   blob(prow,[[.704,.600,.712],[.880,.602,.706],[.946,.614,.684]],indicator,LENS,.010,{n:12,across:4,r0:.006,r1:.024});
   if(close)for(let j=1;j<4;j++)line(prow,[[.446,.600+j*.026],[.682,.602+j*.027]],.0018,grey,seal,.0125);
   // Bumper with a groove along it, a mouth and two deep fog pockets in the dark apron.
   line(prow,dense([[0,.552],[.80,.552],[.90,.552]],.12),.0050,shut,seal,.003);
   if(!far)blob(prow,[[.070,.236,.300],[.330,.236,.300],[.372,.250,.290]],deep,grille,.007,{n:10,across:3,r0:.012,r1:.020,rim:[.006,skirt,coat,.010]});
   blob(prow,[[.520,.256,.330],[.600,.240,.352],[.720,.252,.340]],deep,grille,.007,{n:12,across:4,r0:.030,r1:.030,rim:[.009,skirt,coat,.010]});
   if(hi)disc(ctx,prow,.612,.298,.038,.012,[[.84,1.04,0,ink,satin],[.0005,.86,.003,clear,LENS]]);
   if(far)return;
   // Bonnet, cowl louvres in a raised black block, wipers.
   line(bonnet,[[.040,.290],[.060,.360],[.130,.440],[.150,.620],...range(hi?8:3,t=>[mix(.180,1.330,t),mix(.640,.690,t)]),[1.350,.665],[1.356,0]],.0046,shut,seal,.003);
   blob(deck,[[-.02,1.240,1.312],[.250,1.240,1.312]],[.62,.64,.67],C(.30,.88,.20),.004,{n:5,across:2,r0:0,r1:.006});
   if(hi)for(let j=0;j<(close?6:4);j++){const d=1.246+j*(close?.0122:.020);line(deck,[[0,d],[.246,d]],.0042,[.72,.74,.77],METAL,.010);}
   if(hi)for(const [a,b] of [[.02,.30],[.36,.66]])rod([[a,bonnet(1.440,a)[1]+.014,1.440],[b,bonnet(1.440,b)[1]+.016,1.450]],.0060,black,rubber);
   // Doors, dished handles, mirrors, the strip that divides paint from skirt.
   const door=[[1.545,.905],[1.505,.820],[1.500,.300],[1.530,.262],[2.790,.262],[2.830,.300],[2.836,.910]];
   if(hi)line(side,close?dense(door,.12):door,.0050,shut,seal,.004);
   for(const [a,b] of [[.250,.530],[1.330,3.090],[3.880,4.440]]){line(side,dense([[a,.500],[b,.500]],.16),.0052,shut,seal,.004);line(side,dense([[a,.474],[b,.474]],.16),.0044,...chrome,.005);}
   blob(side,[[2.590,.706,.752],[2.660,.702,.756],[2.770,.704,.754]],shut,PAINT,.002,{n:12,across:3,r0:.014,r1:.014,rim:[.005,ink,satin,.004]});
   blob(side,[[2.610,.728,.750],[2.752,.728,.750]],paint,PAINT,.014,{n:8,across:3,r0:.010,r1:.010});
   {const m=[.905,.955,1.760];rod([[.770,.905,1.790],[m[0]-.05,m[1]-.020,m[2]+.02]],.022,paint,PAINT);
    g.loft([[-.090,.30,.36],[-.058,.80,.82],[-.005,1,1],[.032,1,1],[.038,.92,.90]].map(([v,a,b])=>({z:dz(m[2]+v),x:m[0],w:.180*a,top:m[1]+.054*b,bot:m[1]-.050*b,e:3})),{seg:close?20:8,sub:close?2:1,c:paint,m:PAINT});
    if(hi)grid(g,[-1,1].map(q=>[-1,1].map(k=>[m[0]+q*.072,m[1]+k*.038,dz(m[2]+.0395)])),[.62,.65,.68],CHROME);}
   // A black post between the two side windows.
   if(hi){const p=(d,y)=>{const q=pane(d,y);return [q[0]+.004,q[1],q[2]];};grid(g,range(4,t=>{const y=mix(.905,1.245,t);return [-.030,.030].map(e=>p(mix(2.855,2.800,t)+e,y));}),ink,gloss,true);}
   // Tail: two rows of slats across the lamps, red below, red, amber and white above.
   blob(stern,[[.176,.616,.816],[.700,.616,.816],[.840,.620,.812]],ink,gloss,.004,{n:18,across:5,r0:.006,r1:.012,rim:[.006,shut,PAINT,.006]});
   for(const [y0,y1,L] of [[.722,.804,[[.196,.372,clear,LENS],[.376,.560,indicator,LENS],[.564,.826,red,LIGHT]]],[.628,.712,[[.196,.826,red,LIGHT]]]])for(const [a,b,c,m] of L)blob(stern,[[a,y0,y1],[b,y0,y1]],c,m,.011,{n:b-a>.4?12:6,across:3,r0:.004,r1:.006});
   if(hi)for(const y of [.655,.684,.748,.776])line(stern,dense([[.196,y],[.826,y]],.1),.0030,[.030,.010,.012],gloss,.0165);
   line(stern,dense([[0,.560],[.80,.560],[.90,.560]],.12),.0050,shut,seal,.003);
   // Hatch and bumper seams, washer nozzle.
   line(bonnet,dense([[3.930,.700],[4.300,.690],[4.530,.670]],.1),.0044,shut,seal,.003);line(side,[[4.440,.462],[4.440,.780]],.0044,shut,seal,.003);
  });
  // The wing: one bow from haunch to haunch, a blade on four short legs with three windows below it.
  twin(()=>{
   const P=[[0,4.330,4.560,.982,1.010],[.30,4.330,4.560,.982,1.010],[.56,4.326,4.556,.978,1.006],[.680,4.280,4.540,.962,.994],[.745,4.180,4.500,.918,.966],[.766,4.080,4.440,.880,.930]].filter((_,i)=>!far||i!==1&&i!==3);
   grid(g,P.map(([x,a,b,y0,y1])=>[[a,y0-.006],[a+.02,y0+.014],[mix(a,b,.55),mix(y0,y1,.45)+.026],[b-.014,y1+.016],[b,y1+.008],[b-.004,y1-.010],[mix(a,b,.55),mix(y0,y1,.40)-.010],[a,y0-.006]].map(([d,y])=>[x,y,dz(d)])),paint,PAINT,true);
   if(!far)for(const [x0,x1] of [[.216,.262],[.640,.735]])g.loft([[4.250,.4],[4.290,.9],[4.420,1],[4.500,.8]].map(([d,k])=>({x:(x0+x1)/2,z:dz(d),w:(x1-x0)*k,bot:bonnet(d,(x0+x1)/2)[1]-.010,top:.992,e:4})),{seg:close?12:6,sub:1,c:paint,m:PAINT});
  });
  // Fuel door on the right.
  if(hi)blob(side,[[3.940,.640,.772],[4.062,.640,.772]],null,PAINT,.003,{n:10,across:2,r0:.014,r1:.014,rim:[.0065,shut,PAINT,.004]});
  if(!far){
   blob(rear,[[-.160,.630,.822],[.160,.630,.822]],soft,PAINT,.004,{n:10,across:4,r0:.010,r1:.010});
   tag(ctx,.716,rear(0,.716,.016)[2],1,'DUSK 93',[.012,.012,.013],[.86,.72,.05],.280,.130);
   grid(g,range(close?10:4,t=>{const x=mix(-.60,.60,t);return [[3.95,.200],[4.20,.225],[4.440,.262],[4.500,.300]].map(([d,y])=>[x,y+.02*(x/.6)**2,dz(d)]);}),[.030,.031,.034],satin,true);
  }
  for(const x of [-.560,.560])tip(x,.286,4.590,.036);
 },
 };
}

const tint3=(c,k)=>c.map(v=>v*k);

export function openers25g(kit,{lid,tools,moving,each,carve,above,beside,hull,lacquer}){
 const {C,CHROME,METAL,black,dark,grey,steel,red,rubber,enamel,grille,range,grid,pair}=kit,{coil}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),cast=C(.36,.75,.1),alloy=[.40,.41,.43],ink=[.012,.013,.015],silver=C(.30,.88,.20),scarlet=[.42,.012,.014],brass=[.62,.40,.12],chrome=[steel,CHROME];
 return {
 // Nose and tail both tip away from the cabin: spare wheel, battery and tanks ahead; behind the glass
 // twelve cylinders lying across the car under four triple carburettors.
 miura(ctx,parts){
  const {g,G,S,dz,paint,PAINT,bonnet,side}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),nose=[10,0,.300,.150],tail=[7,0,.420,4.250],af=S.front,ar=af+G.WB,{rF,rR}=G,E=2.905,K=.30,N=1.370;
  const l=Math.hypot(1,K),before=s=>[[-s*K/l,0,1/l,N/l]],edge=x=>N+K*Math.abs(x),behind=[[0,0,-1,-E]];
  const under=[paint.map(v=>v*.70+.002),PAINT],well=(d,y)=>Math.min(Math.hypot(d-af,y-rF),Math.hypot(d-ar,y-rR))<.42;
  carve(ctx,[
   // wheel housings, floor and what would stand under the glass are left out
   {pick:([x,y,d],t)=>t<parts.cabin&&(d<1.64&&d>.22&&Math.abs(x)<.60&&y<.36||d>2.93&&d<4.20&&Math.abs(x)<.70&&y<.36||Math.abs(x)<side(d,Math.max(y,.23))[0]-.018&&y<.60&&(d>af+.34&&d<1.64||d>E&&d<ar-.36)||well(d,y)&&Math.abs(x)<.80&&y<bonnet(d,Math.min(.8,Math.abs(x)))[1]-.05)},
   ...[-1,1].map(s=>({pick:([x,y,d],t)=>(t<parts.cabin||t>=parts.features&&t<ctx.frame)&&d<edge(x)+.10&&(s>0?x>=0:x<0),cut:before(s),hinge:nose})),
   {pick:([x,y,d],t)=>(t<parts.interior||t>=parts.features&&t<ctx.frame)&&d>E-.12,cut:behind,hinge:tail},
  ],kit);
  // An inner skin for each half, a finger's breadth inside the outer one and joined to it along the cut.
  const skin=(hinge,at,end,a,rad)=>moving(ctx,hinge,()=>pair(g,()=>{
   const foot=d=>{const q=Math.abs(d-a);return q<rad?G[a===af?'rF':'rR']+Math.sqrt(rad*rad-q*q):mix(.24,.36,smooth((d-3.9)/.3));};
   grid(g,[0,...range(28,t=>t)].map((t,i)=>{
    // (straight across the round of the shoulder)
    const l=i?.013:0,d=mix(at(.80),end,t),[sx,sy]=S.shoulderAt(d),xs=side(d,.50)[0]-sx-.015,ys=bonnet(d,xs)[1]-sy-.02;
    return [...range(7,u=>{const x=mix(0,xs,u);return bonnet(mix(at(x),end,t),x,-l*(a===af?1:2.4));}),...range(6,u=>{const p=side(d,mix(ys,Math.min(ys-.01,foot(d)),u));return [p[0]-l,p[1],p[2]];})];
   }),...under,a===af);
  }));
  skin(nose,edge,.16,af,rF+.040);skin(tail,()=>E,4.26,ar,rR+.040);
  // Bulkheads follow the two edges, a step inside the skin.
  const wall=(at,q)=>{
   const half=[...range(9,t=>{const y=mix(.225,.690,t),x=.800,d=at(x)+q*.008,p=side(d,y);return [p[0]-.014,y,d];}),...range(12,t=>{const x=mix(.780,0,t),d=at(x)+q*.008;return [x,Math.min(bonnet(d,x)[1]-.014,.72+.9*(.80-x)),d];})];
   grid(g,[...half,...half.slice(0,-1).reverse().map(([x,y,d])=>[-x,y,d])].map(([x,y,d])=>[[x,y,dz(d)],[x*.60,mix(y,.45,.55),dz(d)],[x*.05,.45,dz(d)]]),paint,PAINT,true);};
  wall(edge,1);wall(()=>E,-1);
  // the roof's end behind the bulkhead: a wide pane over the engine
  grid(g,range(8,t=>[.765,.985].map(y=>[mix(-.44,.44,t)*(1.12-.35*(y-.765)),y,dz(E+.004)])),[.05,.06,.07],gloss,true);
  box(0,.180,.94,.76,.020,.90,ink,satin);box(0,.180,3.50,.88,.020,1.16,ink,satin);
  // ---- ahead ----
  pair(g,()=>{
   for(const p of [[[.36,.42,1.36],[.33,.38,.42]],[[.36,.20,1.36],[.33,.20,.40]],[[.33,.38,.42],[.33,.20,.40]],[[.36,.42,1.00],[.36,.20,1.20]],[[.36,.42,1.00],[.34,.20,.72]]])rod(p,.018,ink,satin,8);
   const hub=G.trackF/2-G.wF/2-.02;for(const [y0,y1] of [[.200,rF-.12],[.430,rF+.14]])for(const d of [af-.13,af+.13])rod([[.360,y0,d],[hub,y1,af]],.013,ink,satin,8);
   drum([hub-.03,rF,af],'x',[[.0005,-.03],[.130,-.026],[.130,.010],[.0005,.014]],alloy,METAL,24);rod([[hub-.05,rF+.06,af+.04],[.400,.540,af+.02]],.018,ink,satin,10);coil(ctx,[(hub+.350)/2,rF+.11,af+.03],.150,.038,6,.007,...chrome);
   form(.590,[[1.16,.16,.20,.42],[1.20,.22,.18,.48],[1.36,.22,.18,.48]],ink,satin,{e:4,seg:12});
   drum([.200,.290,.500],'z',[[.0005,-.030],[.100,-.028],[.108,.0],[.108,.030],[.100,.032]],ink,satin,20);each(4,0,Math.PI*1.5,a=>rod([[.200,.290,.468],[.200+.085*Math.cos(a),.290+.085*Math.sin(a),.466]],.012,grey,satin,5));
  });
  grid(g,range(8,t=>[[.180,.400],[.440,.440]].map(([y,d])=>[mix(-.36,.36,t),y,dz(d)])),dark,grille,true);form(0,[[.415,.70,.430,.465],[.430,.74,.426,.474],[.480,.74,.426,.474],[.495,.70,.430,.465]],alloy,silver,{e:5,seg:14,sub:1});cap(.240,.474,.455,.028,...chrome);
  // Spare wheel lying flat, strapped down.
  {const at=[0,.450,.980];drum(at,'y',[[.170,-.05],[.262,-.085],[.300,-.060],[.306,0],[.300,.060],[.262,.085],[.190,.070]],[.020,.021,.023],rubber,34);drum(at,'y',[[.196,.060],[.190,.030],[.150,.018],[.070,.030],[.040,.036],[.0005,.036]],alloy,METAL,28);
   each(5,0,Math.PI*1.6,a=>drum([.120*Math.cos(a),.474,.980+.120*Math.sin(a)],'y',[[.026,0],[.020,.004],[.0005,.004]],black,satin,12));
   rod([[-.31,.470,.98],[-.20,.545,.98],[.20,.545,.98],[.31,.470,.98]],.012,[.16,.12,.07],satin,6);}
  // Battery with red caps, washer bottle, brake and clutch reservoirs, pipes along the tub.
  box(-.270,.430,.560,.200,.150,.150,ink,satin);each(6,-.345,-.195,x=>drum([x,.505,.560],'y',[[.011,0],[.011,.010],[.0005,.012]],scarlet,enamel,8));for(const x of [-.340,-.200])drum([x,.505,.610],'y',[[.010,0],[.010,.022],[.0005,.024]],...chrome,8);
  form(.270,[[.500,.10,.36,.50],[.515,.14,.35,.52],[.610,.14,.35,.52],[.625,.10,.36,.50]],[.72,.73,.70],enamel,{e:4,seg:14});cap(.270,.524,.560,.026);
  pair(g,()=>{drum([.200,.560,1.300],'y',[[.036,-.07],[.036,.030],[.0005,.032]],[.74,.74,.68],enamel,16);cap(.200,.592,1.300,.032);});
  pipe([[.300,.500,.600],[.400,.480,.80],[.420,.440,1.30]],.010,scarlet,rubber,6);pipe([[-.300,.440,.47],[-.410,.420,.70],[-.420,.420,1.32]],.022,ink,rubber,10);
  // ---- behind ----
  pair(g,()=>{
   for(const p of [[[.46,.560,2.93],[.42,.500,4.06]],[[.46,.180,2.93],[.42,.200,4.10]],[[.42,.500,4.06],[.42,.200,4.10]],[[.46,.180,2.93],[.45,.540,3.42]],[[.45,.540,3.42],[.42,.200,3.80]]])rod(p,.019,ink,satin,8);
   const hub=G.trackR/2-G.wR/2-.02;for(const [y0,y1] of [[.190,rR-.13],[.470,rR+.14]])for(const d of [ar-.20,ar+.14])rod([[.440,y0,d],[hub,y1,ar]],.014,ink,satin,8);
   drum([hub-.03,rR,ar],'x',[[.0005,-.03],[.140,-.026],[.140,.010],[.0005,.014]],alloy,METAL,24);rod([[hub-.10,rR,ar],[.20,rR-.02,ar]],.026,dark,cast,10);
   rod([[hub-.05,rR+.08,ar+.05],[.460,.640,ar+.04]],.020,ink,satin,10);coil(ctx,[(hub+.420)/2,rR+.13,ar+.045],.170,.042,6,.008,...chrome);
   form(.650,[[2.94,.20,.18,.60],[3.00,.24,.18,.64],[3.06,.18,.18,.62]],ink,satin,{e:4,seg:12});
  });
  // The block across the car, two banks leaning fore and aft, each under a pair of ribbed covers.
  box(0,.400,3.300,.92,.32,.44,[.34,.35,.37],cast);
  const across=(rows,c,m,o={})=>{const {e=3.2,n=18}=o;grid(g,rows.map(([x,h,q,y,d,t])=>range(n,u=>{const a=u*2*Math.PI,k=(v)=>Math.sign(v)*Math.abs(v)**(2/e),p=k(Math.cos(a))*q,w=k(Math.sin(a))*h,s=Math.sin(t),z=Math.cos(t);return [x,y+w*z+p*s,dz(d+p*z-w*s)];})),c,m,true);};
  for(const [d,t] of [[3.120,-.42],[3.480,.42]]){
   across([[-.450,.0005,.0005,.610,d,t],[-.450,.045,.090,.610,d,t],[-.440,.055,.102,.610,d,t],[.440,.055,.102,.610,d,t],[.450,.045,.090,.610,d,t],[.450,.0005,.0005,.610,d,t]],alloy,silver,{e:4});
   for(const o of [-.052,.052]){const z=d+o*Math.cos(t),y=.654+o*Math.sin(t);across([[-.425,.0005,.0005,y,z,t],[-.425,.022,.034,y,z,t],[-.415,.028,.042,y,z,t],[.415,.028,.042,y,z,t],[.425,.022,.034,y,z,t],[.425,.0005,.0005,y,z,t]],[.62,.63,.65],silver,{e:3});
    each(10,-.36,.36,x=>box(x,y+.027*Math.cos(t),z-.027*Math.sin(t),.010,.010,.066,alloy,METAL));}
   each(6,-.340,.340,x=>pipe([[x,.672,d],[x+.02,.720,d+(d<3.3?.05:-.05)],[x*.92,.735,3.300]],.0060,ink,rubber,5));
   each(6,-.350,.350,x=>pipe([[x,.550,d+Math.sign(t)*.110],[x*.96,.450,d+Math.sign(t)*.200],[x*.8,.300,d+Math.sign(t)*.220]],.022,[.44,.36,.28],METAL,9));}
  // Four triple-choke carburettors in the vee, brass trumpets under two flat black air boxes.
  for(const x of [-.330,-.110,.110,.330]){box(x,.700,3.300,.180,.080,.120,[.58,.58,.56],silver);each(3,x-.058,x+.058,q=>drum([q,.745,3.300],'y',[[.022,-.01],[.022,.026],[.032,.046],[.028,.048],[.016,.020]],brass,METAL,12));drum([x,.700,3.236],'z',[[.018,-.02],[.018,.004],[.0005,.005]],brass,METAL,10);}
  pair(g,()=>{form(.225,[[3.215,.40,.795,.820],[3.235,.42,.788,.832],[3.365,.42,.788,.832],[3.385,.40,.795,.820]],ink,satin,{e:5,seg:16});each(5,.08,.37,x=>box(x,.834,3.300,.010,.006,.13,grey,satin));drum([.225,.834,3.300],'y',[[.012,0],[.012,.012],[.0005,.014]],...chrome,8);});
  // Distributors, filler, coils; gearbox behind and below; a luggage well right at the back.
  pair(g,()=>{drum([.505,.620,3.120],'x',[[.0005,.055],[.030,.054],[.040,.030],[.040,-.03]],[.30,.10,.05],enamel,16);drum([.520,.560,3.700],'y',[[.026,-.06],[.026,.050],[.012,.060],[.0005,.062]],scarlet,enamel,14);});
  drum([.300,.700,3.560],'y',[[.030,-.04],[.030,.016],[.024,.024],[.0005,.026]],...chrome,16);
  form(0,[[3.52,.60,.18,.440],[3.62,.58,.17,.460],[3.80,.44,.18,.420],[3.86,.40,.20,.380]],[.36,.37,.39],cast,{e:3.4,seg:20});each(7,-.24,.24,x=>box(x,.455,3.68,.010,.022,.20,alloy,cast));
  form(0,[[3.93,.82,.27,.500],[3.95,.86,.26,.520],[4.20,.84,.27,.520],[4.22,.80,.28,.500]],ink,satin,{e:7,seg:20,sub:1});form(0,[[3.955,.80,.500,.528],[4.195,.78,.500,.528]],[.030,.031,.034],C(.80),{e:8,seg:16,sub:1});
  pair(g,()=>{pipe([[.300,.270,3.52],[.380,.230,3.72],[.380,.262,3.95]],.040,[.40,.38,.35],METAL,12);pipe([[.440,.620,2.95],[.500,.640,3.20],[.500,.600,3.60],[.450,.540,3.90]],.018,ink,rubber,8);});
 },
 // A small V8 under a cast plenum, braced across by a bright triangle; the bay is plated like the body.
 fox93(ctx,parts){
  const {g,dz,paint,PAINT}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),hinge=[7,0,.885,1.356],mirror=[[.30,.31,.33],C(.24,.9,.3)];
  lid(ctx,parts,{outline:[...edgeOf(ctx,[[.034,0],[.040,.290],[.060,.360],[.130,.440],[.150,.560]]),...range(5,t=>[mix(.625,.690,t),mix(.180,1.330,t)]),[.665,1.350],[0,1.356]],hinge,floor:.32,narrow:.60,from:.175,lining:[tint3(paint,.55),PAINT],
   ribs:[[.020,[[.05,.16],[.44,.19],[.57,.34],[.60,1.04],[.54,1.24],[.05,1.26]]],[.016,[[.10,1.16],[.30,.90],[.50,.34]]],[.014,[[0,.62],[.16,.66],[.20,.86],[.12,1.00],[0,1.02]]]]});
  moving(ctx,hinge,()=>pair(g,()=>rod([[.560,.850,1.290],[.570,.770,1.200],[.560,.690,1.180]],.028,paint,PAINT,8)));
  pair(g,()=>{
   grid(g,range(7,t=>{const d=mix(.18,1.30,t),y=Math.min(.715,ctx.bonnet(d,.60)[1]-.055);return [[.598,y],[.550,y-.012],[.520,y-.110],[.505,.340]].map(([x,v])=>[x,v,dz(d)]);}),tint3(paint,.7),PAINT,true);
   form(.470,[[.74,.10,.34,.600],[.82,.19,.34,.690],[1.04,.19,.34,.700],[1.12,.10,.34,.630]],tint3(paint,.7),PAINT,{e:2.6,seg:18});
   drum([.460,.700,.930],'y',[[.058,0],[.058,.008],[.020,.012],[.016,.028],[.0005,.030]],...mirror,20);each(3,0,1,(t,j)=>{const a=j*2.094;drum([.460+.044*Math.cos(a),.708,.930+.044*Math.sin(a)],'y',[[.008,0],[.008,.010],[.0005,.011]],steel,CHROME,6);});
   rod([[.440,.728,.900],[.100,.770,1.290]],.017,...mirror,8);
  });
  rod([[-.450,.728,.880],[.450,.728,.880]],.017,...mirror,8);
  // Cooler, slam panel and hoses.
  box(0,.470,.290,.78,.260,.060,ink,grille);form(0,[[.190,1.04,.600,.640],[.212,1.08,.596,.650],[.300,1.08,.596,.662],[.320,1.04,.600,.654]],...mirror,{e:6,seg:14,sub:1});cap(.240,.664,.268,.024);each(9,-.46,.46,x=>drum([x,.655,.255],'y',[[.009,0],[.008,.007],[.0005,.008]],steel,METAL,6));
  drum([.040,.470,.370],'z',[[.150,0],[.150,.024],[.138,.026]],ink,satin,22);each(6,0,Math.PI*5/3,a=>rod([[.040,.470,.375],[.040+.135*Math.cos(a),.470+.135*Math.sin(a),.378]],.011,ink,satin,5));
  pipe([[.160,.640,.560],[.250,.660,.470],[.310,.620,.360]],.026,ink,rubber,11);pipe([[-.140,.520,.480],[-.260,.480,.430],[-.330,.420,.340]],.026,ink,rubber,11);
  // Block, covers with a rib, the two-part plenum: a flat case on six curved runners.
  box(0,.420,.860,.40,.26,.64,dark,cast);
  pair(g,()=>{form(.215,[[.580,.12,.520,.620],[.602,.16,.510,.646],[1.140,.16,.510,.652],[1.162,.12,.520,.630]],alloy,silver,{e:3.6,seg:18});each(4,.66,1.08,d=>{drum([.215,.648,d],'y',[[.009,0],[.008,.010],[.0005,.011]],steel,METAL,7);pipe([[.290,.540,d],[.370,.520,d+.01],[.390,.430,d+.04]],.026,[.36,.35,.34],cast,9);pipe([[.305,.590,d+.05],[.300,.690,d+.05],[.150,.715,1.12]],.0060,scarlet,rubber,5);});});
  form(0,[[.640,.20,.560,.650],[.660,.24,.550,.668],[1.080,.24,.550,.672],[1.100,.20,.560,.656]],alloy,silver,{e:4,seg:16});
  form(-.030,[[.690,.24,.690,.742],[.712,.30,.684,.758],[1.030,.30,.684,.764],[1.052,.24,.690,.750]],[.56,.57,.59],silver,{e:5,seg:18});box(-.030,.762,.870,.170,.008,.052,scarlet,enamel);each(4,-.140,.080,x=>box(x,.760,.970,.010,.008,.080,alloy,METAL));
  each(6,.730,1.010,d=>pipe([[.110,.720,d],[.200,.712,d],[.190,.650,d],[.110,.640,d]],.021,[.56,.57,.59],silver,10));
  drum([.120,.720,.640],'x',[[.040,-.05],[.046,-.046],[.046,.03],[.040,.04]],alloy,METAL,18);pipe([[.170,.720,.640],[.300,.710,.620],[.380,.690,.500],[.410,.650,.420]],.040,ink,rubber,14);
  form(.440,[[.300,.18,.40,.610],[.325,.22,.39,.632],[.500,.22,.39,.650],[.525,.18,.40,.640]],ink,satin,{e:4.5,seg:14});
  // Pulleys, distributor, battery, bottles, servo.
  for(const [x,y,q,c] of [[-.200,.610,.050,alloy],[.190,.570,.054,ink],[0,.540,.062,alloy],[0,.380,.075,ink]])drum([x,y,.500],'z',[[.0005,-.024],[q*.8,-.022],[q,-.014],[q,.014]],c,c===ink?enamel:METAL,18);drum([-.200,.610,.570],'z',[[.066,-.04],[.070,-.03],[.070,.06],[.060,.07]],alloy,silver,18);
  drum([-.020,.660,.600],'y',[[.042,-.04],[.042,.030],[.034,.044],[.0005,.046]],ink,gloss,16);
  box(-.440,.560,.420,.180,.170,.220,ink,satin);for(const x of [-.500,-.380])cap(x,.652,.420,.012,x<-.4?red:grey,enamel);
  form(.470,[[1.150,.10,.50,.680],[1.165,.13,.49,.698],[1.260,.13,.49,.704],[1.280,.10,.50,.690]],[.60,.60,.58],enamel,{e:4,seg:14});cap(.470,.710,1.210,.024);
  drum([-.400,.680,1.250],'z',[[.088,-.05],[.094,0],[.088,.03]],ink,enamel,22);drum([-.400,.680,1.190],'z',[[.026,-.08],[.026,.01]],alloy,METAL,12);
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES25G,wheels:WHEELS25G,features:features25g,openers:openers25g};
