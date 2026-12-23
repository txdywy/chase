// A small hardtop of 1968 on wide arches, with its lamps deep in two bright-edged grilles: one of the 2025
// Red Line Club releases, in the form of road26.js. From the maker's photographs and published
// dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
// How far a point of the flank is outside the opening of a wheel, square-shouldered above it.
const round8=(d,y,a,r)=>(Math.abs(d-a)**2.7+Math.max(0,y-r)**2.7)**(1/2.7)-r;

export const SHAPES25H={
 // Long bonnet, short cabin set well back, hips that rise over the rear wheels; blistered arches with a
 // step along the sill between them.
 cuda:{
  front:.880,length:4.866,fairing:.12,crisp:.012,clearance:.030,ownDoors:true,
  shoulder:[.090,.070],sill:.205,flare:[0,.5,.6],sidewall:[.006,.006],
  shoulderAt(d){const e=1-smooth(d/.22),b=1-smooth((4.866-d)/.30);return [.090-.045*e-.030*b,.070-.036*e-.024*b];},
  body:[[0,.800,.790,.842],[.05,.820,.812,.860],[.15,.842,.832,.874],[.35,.862,.852,.884],[.65,.882,.872,.890],[.88,.896,.884,.892],[1.40,.916,.900,.890],[2.0,.926,.904,.886],[2.5,.932,.910,.886],[2.95,.942,.940,.892],
   [3.30,.952,.966,.900],[3.62,.954,.968,.900],[4.1,.948,.950,.888],[4.5,.936,.926,.868],[4.78,.922,.906,.848],[4.866,.908,.894,.830]],
  nose:[[.270,.150],[.340,.080],[.420,.036],[.520,.014],[.580,0],[.765,0],[.796,.008]],
  tail:[[.360,.170],[.430,.080],[.520,.024],[.600,0],[.640,.004],[.860,.030],[.892,.036]],
  sweep:[.080,.070],
  roof:[[1.66,.985],[1.80,1.106],[1.93,1.206],[2.08,1.268],[2.40,0],[2.92,1.296],[3.14,1.262],[3.38,1.172],[3.60,1.064],[3.76,.984]],pull:.080,
  cabin:{a:1.545,b:2.070,c:3.060,d:3.830,base:.735,roof:.560,door:2.800,quarter:3.220,taper:.50,crown:.040,round:.085,blend:.24,margin:[.930,.830],trim:.020,chrome:true,pillarless:true,frit:.910,paint:'#0d0e10'},
  seat:2.46,trimming:['#17181b','#2a2c31'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   const lid=smooth((d-.165)/.03)*(1-smooth((d-1.34)/.05));
   return yc+(yh-yc)*f*f+.006*lid*(1-smooth((x-.655)/.020));
  },
  sideWidth(d,y,{w,t,top,axles}){
   let o=0;axles.forEach(([a,r],k)=>{const q=round8(d,y,a,r);o=Math.max(o,(k?.058:.050)*smooth(((k?.185:.155)-q)/.080)*smooth((top-.005-y)/.07));});
   const [f,b]=axles,mid=d>f[0]&&d<b[0]?1:0,c=y-mix(.740,.780,unit((d-1.4)/2));
   return w-.012+(c>0?.012*Math.exp(-c/.09):.012*bump(c,.12))-.052*t**2.6+Math.max(o,mid*.046*smooth((.300-y)/.030));
  },
  hem:(d,open)=>Math.max(open,mix(.100,0,smooth(d/.30)),mix(0,.300,smooth((d-3.90)/.05))+.070*smooth((d-4.10)/.70)),floor:d=>mix(.170,.380,smooth((d-3.80)/.5)),
 },
};

export const WHEELS25H={
 // five fat black spokes deep in a bright lip, a bright cap
 cuda:{count:5,width:.0300,lip:.030,twist:0,caliper:'#33363a',dish:.050,polished:true,hub:true,taper:[1.25,.90,.85,1.15],cap:'#c9ced3'},
};

const edgeOf=(ctx,pts)=>pts.map(([d,x])=>[x,ctx.bonnet(d,x)[2]-ctx.G.z0]);

export function features25h(kit){
 const {C,LIGHT,LENS,CHROME,METAL,black,dark,grey,steel,red,rubber,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{tag,hoop}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],clear=[.76,.78,.80],silver=C(.30,.80,.20),chrome=[steel,CHROME];
 const disc=(ctx,f,x,y,r,l,rings,ry=r)=>{const {g,close,hero,hi}=ctx,n=close?(hero?28:16):hi?10:5;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+r*k*Math.cos(t*2*Math.PI),y+ry*k*Math.sin(t*2*Math.PI),l+q))),c,m);};
 // A bumper blade along the skin from u = a to b: rounded, h tall and l proud, thinning to its end.
 const blade=(ctx,f,a,b,y0,y1,h,l,n)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t),k=.40+.60*smooth((1-t)/.12),y=mix(y0,y1,smooth((t-.7)/.3));return [[-.5,-.004],[-.48,.6],[-.30,.95],[0,1],[.30,.95],[.48,.6],[.5,-.004]].map(([v,q])=>f(u,y+v*h*k,q>0?q*l*(.5+.5*k):q));}),...chrome);
 return {
 cuda(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,screen,dz,band,line,twin,blob,prow,stern,pane}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.15),soft=tint(paint,.45),deck=(x,d,l)=>bonnet(d,x,l),seg=close?(hero?22:14):7;
  // A slab across the car, its section [d, y] set by x.
  const slab=(f,x0,x1,n,c,m)=>{const at=x=>f(x).map(([d,y])=>[x,y,dz(d)]);grid(g,range(n,t=>{const p=at(mix(x0,x1,t));return [...p,p[0]];}),c,m);for(const [x,s] of [[x0,1],[x1,-1]]){const p=at(x),q=p.reduce((a,v)=>a.map((h,i)=>h+v[i]/p.length),[0,0,0]);grid(g,[...p,p[0]].map(v=>[v,q]),c,m,s>0);}};
  twin(()=>{
   // Grilles: two deep mouths, blunt at the lamps and pointed towards the middle, in heavy bright frames.
   blob(prow,[[.064,.640,.690],[.120,.606,.734],[.190,.594,.752],[.680,.592,.752],[.800,.606,.740],[.836,.630,.716]],deep,grille,.003,{n:26,across:5,r0:.012,r1:.020,rim:[.013,...chrome,.012]});
   if(hi)for(let j=0;j<(close?15:7);j++){const x=.120+j*(close?.0300:.064);line(front,[[x,.606+.02*smooth((.17-x)/.05)],[x,.738-.02*smooth((.17-x)/.05)]],.0036,[.040,.042,.047],satin,.008);}
   disc(ctx,prow,.700,.674,.076,.010,far?[[.0005,1,0,clear,LENS]]:[[.86,1.10,0,steel,CHROME],[.76,.90,.012,steel,CHROME],[.36,.78,.008,clear,LENS],[.0005,.38,.012,[.90,.91,.92],LENS]]);
   if(hi)disc(ctx,front,.440,.694,.054,.012,[[.84,1.10,0,steel,CHROME],[.0005,.86,.005,[.84,.85,.86],LENS]],.024);
   // One bumper from corner to corner, a pair of round lamps hung below it, black shelf out in front.
   blade(ctx,prow,0,1.02,.496,.512,.098,.056,hero?30:close?16:hi?8:4);
   if(!far){drum([.150,.392,.030],'z',[[.0005,-.070],[.040,-.068],[.056,-.060],[.062,-.050],[.064,-.030],[.056,.020],[.030,.060]],...chrome);drum([.150,.392,.030],'z',[[.0005,-.0725],[.052,-.0640]],[.80,.81,.83],LENS);rod([[.150,.44,.03],[.150,.40,.06]],.012,ink,satin);}
   {const at=x=>{const k=smooth((x-.200)/.045),e=smooth((x-.800)/.060);return [[-.030+.028*(1-k)+.06*e,.140],[-.034+.028*(1-k)+.06*e,.152],[-.022+.028*(1-k)+.06*e,.160],[.560,.166],[.560,.142]];};slab(at,0,.856,far?3:close?16:9,ink,satin);
    if(hi)grid(g,range(4,t=>{const d=mix(.040,.520,t);return [[.856,.150,dz(d+.03)],[.862,.176+.030*t,dz(d+.03)]];}),ink,satin,true);}
   if(far)return;
   // Bonnet: a square lid with its own gap, louvred backs of the two wedges in bright frames.
   const L=[[.156,0],[.156,.640],[.176,.664],...range(hi?6:3,t=>[mix(.21,1.310,t),mix(.668,.690,t)]),[1.330,.672],[1.336,0]];
   line(bonnet,L,.0066,shut,seal,.003);
   // (each wedge starts at a point, widens and climbs to a cut-off back; the louvre lies in its top)
   {const rise=d=>.036*smooth((d-.36)/.72),out=d=>mix(.172,.306,smooth((d-.32)/.80)),f=(x,d,l)=>deck(x,d,l+rise(d));
    grid(g,range(close?12:6,t=>{const d=mix(.360,1.236,t),a=.140,b=out(d),h=rise(d);return [[a-.006,-.002],[a+.012,h*.85],[a+.024,h],[mix(a+.024,b-.020,.5),h],[b-.020,h],[b-.006,h*.80],[b+.012,-.002]].map(([x,l])=>deck(x,d,l+.001));}),paint,PAINT);
    grid(g,[[.140,.000],[.164,1],[.286,1],[.306,.000]].map(([x,k])=>[deck(x,1.236,rise(1.236)*k),deck(x,1.246,-.002)]),paint,PAINT);
    blob((d,x,l)=>f(x,d,l),[[.780,.176,.212],[.830,.170,.232],[1.170,.170,.262],[1.222,.172,.264]],deep,grille,.004,{n:16,across:4,r0:.030,r1:.006,rim:[.0066,...chrome,.009]});
    if(hero)for(let j=0;j<9;j++){const d=.835+j*.045;for(const s of [0,1])line(f,[[s?.176:mix(.230,.254,j/8),d-.018],[s?mix(.230,.254,j/8):.176,d+.018]],.0026,[.10,.105,.112],satin,.008);}}
   if(hi)for(let j=0;j<(close?12:6);j++){const x=.020+j*(close?.036:.072);line(bonnet,[[1.400,x],[1.446,x+.003]],.0085,deep,seal,.004);}
   if(hi)for(const [a,b] of [[.05,.30],[.36,.64]])rod([[a,bonnet(1.500,a)[1]+.016,1.500],[b,bonnet(1.500,b)[1]+.018,1.512]],.0070,ink,satin);
   // Bright line round both screens.
   if(close){const e=range(10,t=>{const p=screen(0,mix(.01,.98,t),.955);return [p[0],p[1]+.005,p[2]];}),h=range(8,t=>{const p=screen(0,.98,mix(.955,0,t));return [p[0],p[1]+.006,p[2]];});g.tube([...e,...h.slice(1)],.0085,.0085,{sides:hero?6:4,c:steel,m:CHROME});}
   if(hi){const Q=[...range(6,t=>[.030,.860*t]),...range(6,t=>{const a=t*Math.PI/2;return [.030+.10*(1-Math.cos(a)),.860+.060*Math.sin(a)];}).slice(1),...range(close?12:6,t=>[mix(.13,.88,t),.920]).slice(1),...range(6,t=>{const a=t*Math.PI/2;return [.88+.095*Math.sin(a),.860+.060*Math.cos(a)];}).slice(1),...range(6,t=>[.975,.860*(1-t)]).slice(1)];
    g.tube(Q.map(([u,v])=>{const p=screen(2,u,v);return [p[0],p[1]+.006,p[2]+.003];}),.014,.010,{sides:hero?6:4,c:[.80,.80,.80],m:silver});}
   // Doors, pull handles, bullet mirrors in body colour; a front quarter-light with its post.
   const door=[[1.560,.905],[1.520,.830],[1.512,.330],[1.532,.306],[2.740,.306],[2.782,.350],[2.800,.780],[2.810,.920]];
   if(hi)line(side,close?dense(door,.12):door,.0048,shut,seal,.004);
   if(close)line(side,dense([[1.600,.372],[2.730,.372]],.14),.0030,shut,seal,.003);
   blob(side,[[2.560,.806,.826],[2.590,.802,.834],[2.660,.806,.828],[2.740,.810,.826]],...chrome,.018,{n:12,across:3,r0:.008,r1:.006});
   rod([[.800,.925,1.800],[.850,.960,1.800],[.880,.985,1.790]],.014,paint,PAINT);
   g.loft([[-.090,.10],[-.070,.52],[-.030,.86],[.020,1],[.054,.98],[.060,.90]].map(([v,k])=>({z:dz(1.790+v),x:.900,w:.142*k,top:1.000+.054*k,bot:1.000-.050*k,e:2.3})),{seg,sub:close?2:1,c:paint,m:PAINT});
   if(hi)disc(ctx,(x,y)=>[x,y,dz(1.8515)],.900,1.002,.058,0,[[.0005,1,0,[.62,.65,.68],CHROME]],.044);
   if(hi){const at=(d,y)=>{const p=pane(d,y);return [p[0]+.004,p[1],p[2]];};g.tube([[2.030,.930],[1.985,1.060],[1.950,1.165]].map(([d,y])=>at(d,y)),.0075,.0075,{sides:close?6:4,c:[.05,.052,.058],m:satin,up:[0,1,0]});}
   // Side pipes: a flat black box under the step, just ahead of the rear wheel.
   box(.900,.168,3.080,.110,.066,.300,ink,satin);box(.952,.168,3.080,.012,.070,.290,steel,METAL);box(.957,.168,3.080,.010,.036,.250,deep,grille);
   // Tail: one wide dished panel in a bright frame, a red bar across it, vertical breaks at its ends.
   blob(stern,[[-.02,.632,.862],[.740,.632,.862],[.808,.640,.850]],[.46,.47,.48],silver,.003,{n:22,across:6,r0:0,r1:.020,rim:[.012,...chrome,.012]});
   blob(stern,[[-.02,.670,.826],[.782,.672,.826]],[.030,.031,.035],satin,.007,{n:16,across:3,r0:0,r1:.006,rim:[.0045,steel,METAL,.009]});
   for(const [a,b] of [[-.02,.694],[.706,.768]])blob(stern,[[a,.706,.790],[b,.706,.790]],red,LIGHT,.012,{n:a<0?14:4,across:3,r0:0,r1:.003});
   if(hi)line(stern,[[.700,.640],[.700,.856]],.0050,steel,METAL,.016);
   blade(ctx,stern,0,1.04,.540,.556,.100,.056,hero?30:close?16:hi?8:4);
   blob(rear,[[-.02,.602,.616],[.230,.602,.616]],deep,grille,.006,{n:5,across:2,r0:0,r1:.006});
   line(bonnet,dense([[3.900,0],[3.900,.610],[3.940,.650],[4.70,.640]],.1),.0044,shut,seal,.003);
  });
  // The black lip on the tail: two high ends, a lower stretch between them, tapering off at the corners.
  twin(()=>slab(x=>{const y=bonnet(4.72,x)[1],e=1-smooth((x-.700)/.110),h=(.074+.018*smooth((x-.235)/.030))*mix(.25,1,e);return [[4.690,y-.012],[4.710,y+.006],[4.785,y+h*.52],[4.857,y+h],[4.869,y+h-.004],[4.855,y-.010]];},0,.812,far?4:hero?26:close?16:9,ink,satin));
  // Fuel cap high on the left hip, plate below the rear bumper.
  if(hi){const p=side(3.985,.800,.004),n=close?20:9;g.lathe([-p[0],p[1],p[2]],[[.058,-.020],[.058,.012],[.050,.020],[.044,.016],[.0005,.020]].map(([r,o])=>[r,-o]),{axis:'x',segs:n,c:steel,m:CHROME});}
  if(!far){const z=dz(4.849)+.016;box(0,.420,4.849,.300,.140,.030,paint,PAINT);tag(ctx,.424,z+.004,1,'NO BAIT',[.012,.012,.013],[.86,.62,.05],.262,.116);
   grid(g,range(close?10:4,t=>{const x=mix(-.60,.60,t);return [[4.02,.190],[4.30,.260],[4.62,.340],[4.76,.372]].map(([d,y])=>[x,y+.02*(x/.6)**2,dz(d)]);}),[.030,.031,.034],satin,true);}
  // Red lines on the tyres.
  if(hi)for(const k of [0,1]){const r=k?.276:.250;hoop(ctx,k,[[r+.008,.0010],[r+.006,.0060],[r-.006,.0060],[r-.008,.0010]],[.66,.030,.026],enamel);}
 },
 };
}

const tone=(c,k)=>c.map(v=>v*k+.001);

export function openers25h(kit,{lid,tools,moving,each}){
 const {C,CHROME,METAL,black,dark,grey,steel,red,rubber,enamel,grille,range,grid,pair}=kit;
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),cast=C(.36,.75,.1),alloy=[.40,.41,.43],ink=[.012,.013,.015],silver=C(.30,.88,.20),scarlet=[.42,.012,.014],orange=[.60,.080,.010],chrome=[steel,CHROME];
 return {
 // A small-block in a painted bay: orange covers, an open round filter on the carburettor.
 cuda(ctx,parts){
  const {g,dz,paint,PAINT}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),hinge=[7,0,.895,1.336],body=tone(paint,.72);
  lid(ctx,parts,{outline:[...edgeOf(ctx,[[.156,0],[.156,.22],[.156,.44],[.156,.630]]),...range(6,t=>[mix(.664,.690,t),mix(.190,1.310,t)]),[.670,1.330],[0,1.336]],hinge,floor:.34,narrow:.62,from:.215,lining:[tone(paint,.55),PAINT],
   ribs:[[.020,[[.05,.22],[.52,.24],[.62,.34],[.63,1.10],[.58,1.26],[.05,1.28]]],[.016,[[.08,.34],[.54,1.14]]],[.016,[[.54,.36],[.08,1.14]]]]});
  moving(ctx,hinge,()=>pair(g,()=>box(.590,.836,1.240,.028,.05,.16,paint,PAINT)));
  pair(g,()=>{
   grid(g,range(8,t=>{const d=mix(.21,1.28,t),y=Math.min(.74,ctx.bonnet(d,.63)[1]-.055);return [[.636,y],[.590,y-.012],[.552,y-.120],[.530,.350]].map(([x,v])=>[x,v,dz(d)]);}),body,PAINT,true);
   form(.510,[[.70,.10,.36,.640],[.78,.18,.36,.716],[.98,.18,.36,.724],[1.06,.10,.36,.660]],body,PAINT,{e:2.6,seg:18});drum([.500,.722,.880],'y',[[.046,0],[.046,.010],[.016,.014],[.012,.032],[.0005,.034]],steel,METAL,16);
  });
  // Cooler with a bright-capped black tank, painted slam panel, belt-driven fan.
  box(0,.500,.330,.72,.290,.066,ink,grille);form(0,[[.290,.56,.640,.700],[.308,.62,.636,.712],[.362,.62,.636,.712],[.380,.56,.640,.700]],ink,gloss,{e:4,seg:16});cap(.180,.714,.336,.030,...chrome);box(0,.690,.232,1.24,.024,.070,body,PAINT);
  drum([0,.510,.440],'z',[[.0005,-.012],[.038,-.010],[.042,.05]],alloy,METAL,14);each(6,0,2*Math.PI*5/6,a=>grid(g,[.036,.095,.150].map(r=>[[r*Math.cos(a-.14),.510+r*Math.sin(a-.14),dz(.424)],[r*Math.cos(a+.18),.510+r*Math.sin(a+.18),dz(.450)]]),steel,METAL,true));
  for(const [x,y,r] of [[0,.510,.066],[-.190,.620,.052],[.180,.600,.044],[0,.370,.074]])drum([x,y,.500],'z',[[.0005,-.024],[r*.8,-.022],[r,-.014],[r,.014]],ink,enamel,18);drum([-.190,.620,.575],'z',[[.062,-.05],[.066,-.04],[.066,.06],[.054,.07]],alloy,silver,16);
  // Block, cross-ribbed manifold, covers with bolts, headers, leads.
  box(0,.430,.860,.38,.28,.66,orange,enamel);form(0,[[.590,.22,.530,.638],[.610,.26,.520,.664],[1.130,.26,.520,.672],[1.150,.22,.530,.650]],alloy,silver,{e:4,seg:14});
  pair(g,()=>{each(5,.660,1.080,d=>box(.110,.668,d,.110,.018,.036,alloy,silver));
   form(.235,[[.560,.13,.530,.638],[.582,.17,.520,.664],[1.146,.17,.520,.674],[1.168,.13,.530,.650]],orange,enamel,{e:3.2,seg:18});each(4,.640,1.090,d=>drum([.235,.666,d],'y',[[.009,0],[.008,.010],[.0005,.011]],steel,CHROME,7));
   each(4,.63,1.08,d=>{pipe([[.310,.540,d],[.385,.520,d+.01],[.410,.420,d+.05]],.028,[.40,.39,.38],cast,9);pipe([[.325,.590,d+.05],[.350,.670,d+.05],[.250,.716,d+.03],[.070,.700,1.150]],.0065,ink,rubber,5);});});
  drum([.030,.680,1.165],'y',[[.044,-.06],[.044,.030],[.036,.044],[.0005,.046]],ink,gloss,16);
  // Carburettor and the open filter: pleats between a black tray and a bright lid.
  box(0,.690,.860,.14,.060,.17,alloy,cast);drum([0,.716,.860],'y',[[.0005,0],[.178,0],[.186,.006],[.186,.012]],ink,gloss,30);drum([0,.728,.860],'y',[[.170,0],[.170,.050]],[.50,.075,.012],satin,30);each(28,0,2*Math.PI*27/28,a=>box(.170*Math.cos(a),.753,.860+.170*Math.sin(a),.008,.048,.008,[.30,.040,.008],satin));
  drum([0,.778,.860],'y',[[.186,-.004],[.186,.006],[.176,.012],[.120,.014],[.060,.022],[.0005,.022]],...chrome,30);drum([0,.800,.860],'y',[[.018,0],[.018,.010],[.010,.018],[.0005,.020]],...chrome,10);
  // Hoses, battery, washer tank, heater box, servo and cylinder.
  pipe([[.090,.650,.590],[.180,.690,.490],[.240,.660,.390]],.030,ink,rubber,12);pipe([[-.170,.560,.500],[-.270,.510,.440],[-.310,.430,.380]],.028,ink,rubber,12);
  box(-.440,.580,.410,.18,.170,.24,ink,satin);for(const d of [.345,.475])cap(-.440,.672,d,.013,d<.4?red:grey,enamel);each(6,.33,.49,d=>cap(-.500,.670,d,.009,grey,enamel));form(.440,[[.300,.13,.50,.640],[.320,.16,.49,.660],[.470,.16,.49,.672],[.490,.13,.50,.656]],[.60,.60,.58],enamel,{e:4,seg:14});cap(.440,.674,.390,.022,black);
  drum([-.390,.690,1.250],'z',[[.088,-.05],[.094,0],[.088,.03]],ink,enamel,22);form(-.390,[[1.060,.07,.655,.716],[1.075,.09,.650,.726],[1.190,.09,.650,.726],[1.205,.07,.655,.716]],alloy,cast,{e:4,seg:12});
  form(.250,[[1.215,.20,.60,.700],[1.230,.24,.59,.716],[1.290,.24,.59,.716]],ink,satin,{e:4.5,seg:12});rod([[-.120,.760,.980],[-.160,.740,1.100],[-.170,.730,1.280]],.006,steel,METAL,5);pipe([[.200,.690,1.240],[.260,.700,1.050],[.300,.690,.800],[.220,.680,.600]],.012,scarlet,rubber,7);
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES25H,wheels:WHEELS25H,features:features25h,openers:openers25h};
