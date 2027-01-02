// The small hatchback of 2001, a 2012 collector release, in the form of road25b.js: round upright lamps in a short clamshell bonnet,
// a level roof in white over a glasshouse with blacked-out pillars, a wheel at each corner under black arches.
// From the photograph of the casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=4';
import {parts26} from './road26f.js?v=4';
import {straight} from './roadmodern.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
// The lid: its half width and rear edge. The scoop: its mouth, its end, half its width. The door's shut line.
const EDGE=d=>mix(.370,.715,smooth((d-.08)/.42)),LID=.960,L0=3.630,SCOOP=[.560,.800,.170];
const DOOR=[[1.215,.890],[1.150,.850],[1.128,.780],[1.112,.600],[1.116,.420],[1.132,.282],[2.300,.286],[2.340,.440],[2.366,.640],[2.362,.800],[2.330,.890],[2.290,.936]];

export const SHAPES12V={
 mini01:straight({
  front:.625,length:L0,fairing:.11,crisp:.012,clearance:.030,ownDoors:true,
  shoulder:[.105,.085],sill:.150,flare:[0,.5,.6],sidewall:[.006,.006],
  shoulderAt(d){const e=1-smooth(d/.30),b=1-smooth((L0-d)/.34);return [.110-.030*e-.010*b,.088-.026*e];},
  body:[[0,.640,.592,.600],[.04,.682,.642,.680],[.11,.722,.698,.742],[.22,.772,.752,.786],[.40,.830,.812,.818],[.625,.876,.854,.834],[.84,.908,.878,.840],[1.00,.928,.890,.838],[1.40,.930,.904,.834],[2.00,.942,.926,.832],[2.60,.958,.946,.836],[3.10,.974,.964,.832],[3.30,.976,.962,.808],[3.46,.968,.946,.770],[3.56,.950,.922,.728],[L0,.926,.892,.690]],
  nose:[[.120,.060],[.170,.018],[.240,.004],[.340,0],[.470,.002],[.530,.014],[.590,.034],[.640,.060]],
  tail:[[.200,.130],[.270,.070],[.350,.026],[.440,.002],[.520,0],[.575,.022],[.605,.066],[.720,.076],[.820,.094],[.900,.126],[.940,.160]],
  sweep:[.215,.165],
  roof:[[1.060,1.010],[1.160,1.105],[1.260,1.204],[1.350,1.286],[1.410,1.326],[1.500,1.344],[1.700,1.350],[2.300,1.356],[2.900,1.352],[3.060,1.340],[3.150,1.300],[3.230,1.210],[3.310,1.108],[3.390,1.008]],pull:.040,
  // (the roof lies like a lid on a band of glass and black posts that runs right round the car)
  cabin:{a:.985,b:1.410,c:3.120,d:3.430,base:.722,roof:.560,door:2.300,quarter:3.200,crown:.060,round:.060,pull:[.170,.075,-.050,-.075],blend:.16,margin:[.930,.900],trim:.012,frit:.880,paint:'#0b0c0e',own:true,lean:0,
   outline:[[1.205,.899,.903],[1.265,.901,.965],[1.360,.904,1.092],[1.460,.908,1.226],[1.512,.910,1.290],[1.545,.911,1.312],[2.000,.924,1.320],[2.600,.940,1.320],[2.990,.950,1.316],[3.050,.952,1.300],[3.100,.954,1.196],[3.150,.956,1.076],[3.196,.958,.966]]},
  seat:1.98,trimming:['#17181b','#24262b'],cuts:FINE,
  bonnet(d,x,{yc,yh,t}){
   // a round lid with a crease either side, and the scoop's low hood
   const y=mix(yc,yh,smooth((t-.15)/.85)),on=smooth((d-SCOOP[0])/.030)*(1-smooth((d-SCOOP[0]-.05)/(SCOOP[1]-SCOOP[0]-.05)))*(1-smooth((x-SCOOP[2]+.045)/.045));
   return y+.036*on+.007*bump(x-mix(.34,.50,unit(d/.9)),.09)*smooth((d-.12)/.2)*(1-smooth((d-.82)/.12));
  },
  sideWidth(d,y,{w,t,top,axles}){
   let o=0;axles.forEach(([a,r],k)=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.014*smooth((.150-q)/.110)*smooth((top-.01-y)/.12));});
   return w+.004*Math.sin(Math.PI*Math.min(1,t*1.1))-.030*t**2.6+o-.012*smooth((.32-y)/.12);
  },
  hem:(d,open)=>Math.max(open,mix(0,.170,smooth((d-3.20)/.30))),floor:d=>mix(.150,.200,smooth((d-3.1)/.4)),
 }),
};
export const WHEELS12V={
 // white wheels: eight broad webs with a slot between each pair, a shallow dish
 mini01:{matt:true,count:8,width:.0270,lip:.016,twist:0,caliper:'#33363a',dish:.022,cap:'#eceef0',taper:[1.50,1.20,1.05,1.10]},
};

export function features12v(kit){
 const {C,LIGHT,LENS,CHROME,METAL,black,dark,steel,rubber,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),moulded=C(.55,.05,.12),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.020,.021,.024],chrome=[steel,CHROME],clear=[.80,.83,.86],ruby=[.72,.024,.018],amber=[.90,.26,.014];
 return {
 mini01(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,rear,dz,line,twin,blob,prow,stern}=ctx,{rod,drum}=shop(ctx);
  const shut=tint(paint,.14),A=S.front,Z=A+G.WB,n=hero?20:close?14:hi?8:4;
  const disc=(f,x,y,l,rings,e=1)=>{const n=close?(hero?30:20):hi?12:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+e*k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  twin(()=>{
   // ---- face: a grille with three bright bars, a wide lower mouth, fog lamps, large lamps in plated rings ----
   blob(prow,[[-.02,.482,.594],[.250,.482,.594],[.350,.490,.590],[.400,.516,.570]],deep,grille,.004,{n,across:close?4:2,r0:0,r1:.020,rim:[.014,...chrome,.012]});
   if(hi)for(const y of [.512,.538,.564])line(prow,[[0,y],[.200,y],[.376,y]],.0060,...chrome,.013);
   blob(prow,[[-.02,.215,.392],[.340,.215,.392],[.420,.226,.386],[.468,.250,.366]],deep,grille,.004,{n,across:close?4:2,r0:0,r1:.030,rim:far?null:[.012,coal,moulded,.008]});
   if(hi)line(prow,[[0,.302],[.250,.302],[.450,.306]],.0110,coal,moulded,.012);
   // Each lamp stands in a round pod of the body's colour, turned a little outwards.
  const F=prow(.440,.640,0)[2],FZ=Math.sign(prow(.440,.640,.01)[2]-F),pod=(x,y,l)=>{const u=x-.555,v=y-.640;return [x+l*.26,y,F+(-.066-.42*u-.16*v+l)*FZ];};
  if(hi)grid(g,range(n*2,t=>{const c=Math.cos(t*2*Math.PI),q=Math.sin(t*2*Math.PI);return [[.128,-.095],[.128,-.020],[.122,.004],[.112,.010]].map(([r,l])=>pod(.555+r*c,.640+1.13*r*q,l));}),paint,PAINT);
  disc(pod,.555,.640,.008,!hi?[[.098,.0005,.010,clear,LENS]]:close?[[.114,.108,.002,ink,seal],[.108,.095,.016,...chrome],[.095,.088,.008,ink,seal],[.088,.066,.012,[.36,.38,.41],LENS],[.066,.0005,.024,clear,LENS]]:[[.108,.092,.012,...chrome],[.092,.0005,.018,clear,LENS]],1.13);
   if(hi){disc(pod,.555,.640,.010,[[.050,.040,.024,...chrome]],1.05);disc(prow,.545,.318,.010,[[.050,.040,.010,...chrome],[.040,.0005,.018,clear,LENS]]);}
   if(hi)disc(prow,.640,.455,.004,[[.036,.029,.008,...chrome],[.029,.0005,.014,amber,LENS]]);
   // ---- tail: upright lamps in plated surrounds, the recess for the plate, black valance, twin pipes in the middle ----
   blob(stern,[[.560,.648,.842],[.576,.632,.866],[.650,.640,.862],[.706,.668,.800]],ruby,LIGHT,.012,{n:close?10:5,across:close?5:2,r0:.012,r1:.012,rim:far?null:[.012,...chrome,.014]});
   if(hi)blob(stern,[[.584,.722,.768],[.596,.716,.774],[.650,.716,.774],[.664,.724,.766]],[.80,.80,.80],LENS,.022,{n:6,across:3,r0:.008,r1:.008});
   blob(stern,[[-.02,.640,.784],[.250,.640,.784],[.286,.652,.772]],shut,satin,.002,{n:8,across:3,r0:0,r1:.020,rim:[.005,shut,seal,.004]});
   blob(stern,[[-.02,.196,.300],[.500,.196,.300],[.580,.206,.292]],coal,moulded,.006,{n:10,across:3,r0:0,r1:.024});
   if(far)return;
   disc(stern,.070,.240,.010,[[.048,.040,.030,...chrome],[.040,.0005,-.010,deep,grille]]);
   if(hi)line(stern,[[0,.590],[.300,.590],[.760,.592]],.0040,shut,seal,.003);
   if(!far)blob(stern,[[-.02,.420,.462],[.620,.420,.462],[.690,.424,.458]],...chrome,.016,{n:14,across:3,r0:0,r1:.020});
   if(hi)blob(stern,[[-.02,.790,.816],[.280,.790,.814],[.310,.794,.806]],...chrome,.020,{n:6,across:3,r0:0,r1:.008});
   if(close)line(rear,dense([[0,.602],[.480,.606],[.520,.660],[.540,.900]],.1),.0044,shut,seal,.004);
   // ---- black arches and sills ----
   for(const [a,R,p,q] of [[A,G.rF,-.06,1.04],[Z,G.rR,-.04,1.06]]){const r=R+.030,m=hero?30:close?20:hi?12:6;
    grid(g,range(m,t=>{const s=Math.PI*mix(p,q,t);return [[.000,.001],[.006,.013],[.084,.013],[.094,.002]].map(([o,l])=>{const d=Math.min(L0-.035,Math.max(.205,a-(r+o)*Math.cos(s))),y=Math.max(.165,R+(r+o)*Math.sin(s));return side(S.unsweep(d,y),y,l);});}),coal,moulded,true);}
   grid(g,range(close?10:4,t=>{const d=mix(A+G.rF+.070,Z-G.rR-.070,t);return [[.158,.004],[.164,.013],[.232,.013],[.240,.002]].map(([y,l])=>side(d,y,l));}),coal,moulded);
   // ---- bonnet: its shut line comes down round the lamps, the mouth of the scoop, washers, wipers ----
   line(bonnet,[[.085,0],[.085,.200],[.094,.320],...range(close?14:hi?8:4,t=>{const d=mix(.140,LID-.030,t);return [d,EDGE(d)+.012];}),[LID,.690],[LID+.004,.400],[LID+.004,0]],.0048,deep,seal,.004);
   if(hi){grid(g,range(6,t=>{const x=.122*t,y0=bonnet(SCOOP[0]-.006,x)[1],y1=bonnet(SCOOP[0]+.034,x)[1];return [[y0+.003,-.003],[y1-.006,.012]].map(([y,o])=>[x,y,dz(SCOOP[0]+o)]);}),deep,grille,true);line(bonnet,range(6,t=>[SCOOP[0]+.034,.122*t]),.0060,...chrome,.004);}
   if(hi){line(bonnet,[[.976,.02],[.976,.660]],.0110,black,seal,.004);for(const [x0,x1] of [[.05,.52]])rod([[x0,bonnet(.985,x0)[1]+.018,.985],[x1,bonnet(.985,x1)[1]+.022,.995]],.0060,black,rubber);}
   // ---- flank: door, handle, the bright side lamp, the line under the glass ----
   if(hi)line(side,close?dense(DOOR,.12):DOOR,.0044,shut,seal,.004);
   blob(side,[[2.090,.788,.810],[2.106,.782,.816],[2.240,.784,.818],[2.258,.792,.812]],...chrome,.018,{n:10,across:3,r0:.010,r1:.010});
   blob(side,[[.868,.720,.756],[.888,.714,.762],[.993,.724,.760],[1.013,.732,.752]],...chrome,.010,{n:8,across:3,r0:.010,r1:.010});
   if(hi)blob(side,[[.948,.730,.750],[1.000,.734,.750]],amber,LENS,.014,{n:5,across:2,r0:.006,r1:.006});
   if(hi)line(side,[[3.330,.560],[3.360,.594],[3.440,.600]],.0034,shut,seal,.003);
  });
  // the edge of the roof, thick as a lid, over the band of glass; a bright line under it; a flap for the fuel on one side
  {const {screen,pane}=ctx,e=range(far?3:hero?22:close?14:8,t=>screen(1,t,1)),F=range(far?2:hero?14:close?9:5,u=>screen(1,0,u)),B=range(far?2:hero?14:close?9:5,u=>screen(1,1,u)),lip=(p,o,h,z)=>[p[0]+o,p[1]+h,p[2]+z];
   twin(()=>{grid(g,[...F.slice(0,-1).map((p,i)=>[p,0,-1]),...e.map((p,i)=>[p,1,i?i===e.length-1?.7:0:-.7]),...B.slice(0,-1).reverse().map(p=>[p,0,1])].map(([p,a,b])=>[[.002,-.034],[.013,-.028],[.016,-.010],[.010,.004],[-.030,.010]].map(([o,h])=>lip(p,o*a,h-(o<0?.002:0),o*b))),paint,PAINT,true);
    if(hi)line((d,y,l)=>{const p=pane(d,y);return [p[0]+l,p[1],p[2]];},S.cabin.outline.filter((_,i)=>i>0&&i<12).map(([d,y])=>[d,y-.010]),.0052,...chrome,.006);});
   if(hi)line((d,y,l)=>{const q=side(d,y,l);return [-q[0],q[1],q[2]];},range(close?22:12,t=>[2.830+.074*Math.cos(t*2*Math.PI),.826+.074*Math.sin(t*2*Math.PI)]),.0040,shut,seal,.003);}
  twin(()=>{if(far)return;
   // mirrors on the corner of each door's glass, their caps in white
   const m=[.860,.975,1.330];rod([[.730,.890,1.340],[m[0]-.06,m[1]-.020,m[2]+.03]],.022,ink,satin);
   g.loft([[-.085,.35,.40],[-.052,.84,.84],[-.005,1,1],[.036,1,1],[.043,.92,.90]].map(([v,a,b])=>({z:dz(m[2]+v),x:m[0],w:.166*a,top:m[1]+.056*b,bot:m[1]-.054*b,e:2.6})),{seg:close?20:8,sub:close?2:1,c:[.84,.85,.85],m:gloss});
   if(hi)grid(g,[-1,1].map(q=>[-1,1].map(k=>[m[0]+q*.064,m[1]+k*.036,dz(m[2]+.0445)])),[.40,.43,.46],CHROME);});
  if(hi)hoop(ctx,0,[[G.rF-.020,.0010],[G.rF-.022,.0045],[G.rF-.030,.0045],[G.rF-.032,.0010]],[.60,.018,.016],enamel);
  if(hi)hoop(ctx,1,[[G.rR-.020,.0010],[G.rR-.022,.0045],[G.rR-.030,.0045],[G.rR-.032,.0010]],[.60,.018,.016],enamel);
  if(hero)tag(ctx,.708,stern(0,.708,.010)[2],1,'GO 12',[.86,.86,.84],[.05,.05,.06],.300,.080);
  if(close)drum([0,.200,3.10],'z',[[.0005,-.22],[.070,-.21],[.080,-.16],[.080,.16],[.070,.21],[.0005,.22]],steel,METAL,14);void dark;void gloss;
 },
 };
}

export function openers12v(kit,{lid,tools,moving,each}){
 const {C,CHROME,METAL,steel,black,rubber,red,enamel,grille,range,grid,pair}=kit;
 const satin=C(.42,.1,.35),alloy=C(.34,.85,.15),ink=[.012,.013,.015],silver=[.50,.51,.53],chrome=[steel,CHROME];
 return {
 // The clamshell turns up at the cowl, over a four set across the car with a blower's cooler on top of it.
 mini01(ctx,parts){
  const {g,dz,bonnet,paint,PAINT}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),hinge=[7,0,.930,LID],body=paint.map(v=>v*.62),X=d=>EDGE(d)+.010;
  lid(ctx,parts,{outline:[...[[.085,0],[.085,.120],[.086,.220],[.094,.310]].map(([d,x])=>[x,bonnet(d,x)[2]-ctx.G.z0]),...range(12,t=>{const d=mix(.140,LID-.030,t);return [X(d),d];}),[.690,LID],[0,LID+.004]],hinge,floor:.30,narrow:.60,from:.150,lining:[body,enamel],
   ribs:[[.018,[[.05,.18],[.36,.20],[.46,.32],[.54,.72],[.48,.88],[.05,.90]]],[.014,[[.10,.30],[.44,.82]]],[.014,[[.40,.30],[.10,.50]]]]});
  moving(ctx,hinge,()=>pair(g,()=>box(.560,bonnet(LID-.10,.56)[1]-.040,LID-.100,.026,.034,.09,paint,PAINT)));
  pair(g,()=>{
   grid(g,range(8,t=>{const d=mix(.30,LID-.06,t),x=X(d);return [[x-.004,bonnet(d,x-.004)[1]-.014],[x-.030,bonnet(d,x-.03)[1]-.060],[.560,Math.min(.72,bonnet(d,.56)[1]-.08)],[.540,.36]].map(([q,y])=>[q,y,dz(d)]);}),body,enamel,true);
   form(.480,[[.440,.10,.34,.640],[.500,.20,.34,.712],[.700,.20,.34,.722],[.780,.10,.34,.660]],body,enamel,{e:2.4,seg:18});drum([.480,.722,.600],'y',[[.050,0],[.050,.008],[.026,.012],[.014,.022],[.0005,.024]],steel,METAL,20);
  });
  // cooler and fan behind the grille, the panel over it
  box(0,.440,.200,.78,.260,.050,ink,grille);form(0,[[.150,1.02,.590,.622],[.170,1.06,.584,.632],[.225,1.06,.584,.638],[.240,1.02,.590,.630]],ink,satin,{e:6,seg:14,sub:1});
  drum([0,.450,.262],'z',[[.150,-.01],[.150,.018],[.140,.022]],ink,satin,24);each(6,0,2*Math.PI*5/6,a=>rod([[0,.450,.268],[.132*Math.cos(a),.450+.132*Math.sin(a),.270]],.010,ink,satin,5));
  // the block lying across, its cam cover with two rows of bolts, plug leads
  box(.040,.440,.500,.50,.240,.26,silver,alloy);form(.040,[[.385,.46,.540,.628],[.400,.50,.530,.650],[.520,.50,.530,.662],[.535,.46,.540,.650]],body,enamel,{e:5,seg:20});
  for(const d of [.420,.500])each(5,-.170,.250,x=>drum([x,.655,d],'y',[[.009,-.004],[.009,.006],[.0005,.008]],steel,METAL,7));
  drum([-.130,.664,.460],'y',[[.026,-.01],[.026,.014],[.020,.020],[.0005,.021]],black,enamel,16);
  // the flat cooler on top with its fins and end tanks, fed by a duct from the scoop
  form(.020,[[.585,.46,.664,.708],[.595,.48,.660,.712],[.790,.48,.668,.722],[.800,.46,.674,.718]],silver,alloy,{e:10,seg:14});each(17,-.180,.220,x=>box(x,.7215,.692,.007,.005,.170,ink,satin));
  for(const x of [-.245,.285])form(x,[[.580,.06,.650,.716],[.592,.08,.644,.722],[.792,.08,.652,.730],[.804,.06,.660,.724]],ink,satin,{e:4,seg:12});
  pipe([[.285,.660,.680],[.320,.600,.600],[.300,.560,.470],[.270,.560,.380]],.034,ink,rubber,12);pipe([[-.245,.660,.680],[-.300,.590,.620],[-.300,.530,.500]],.034,ink,rubber,12);
  // the blower at the end of the block with its belt, exhaust ports to the front
  drum([.310,.480,.500],'x',[[.0005,-.02],[.060,-.02],[.060,.020],[.048,.026],[.020,.030],[.0005,.032]],steel,METAL,20);drum([.310,.560,.400],'x',[[.036,-.02],[.036,.020],[.0005,.026]],steel,METAL,16);rod([[.320,.542,.500],[.320,.596,.400]],.008,black,rubber,5);
  each(4,-.120,.200,x=>pipe([[x,.560,.380],[x,.540,.330],[x+(.04-x)*.3,.440,.310]],.020,[.30,.20,.14],alloy,9));
  // battery box, air box, reservoirs, brace of the towers
  form(-.400,[[.270,.20,.40,.590],[.290,.24,.40,.612],[.420,.24,.40,.622],[.440,.20,.40,.610]],ink,satin,{e:4,seg:14});form(.430,[[.270,.12,.40,.570],[.290,.16,.40,.590],[.380,.16,.40,.600],[.400,.12,.40,.590]],[.70,.71,.70],satin,{e:3.5,seg:14});cap(.430,.602,.335,.026,red);
  cap(-.400,.624,.360,.014,black);form(-.330,[[.850,.18,.56,.690],[.862,.22,.55,.712],[.905,.22,.55,.716],[.915,.18,.56,.700]],ink,satin,{e:4,seg:12});drum([.330,.700,.850],'z',[[.074,-.05],[.080,0],[.074,.03]],ink,enamel,22);
  rod([[-.470,.742,.600],[-.400,.764,.640],[0,.772,.830],[.400,.764,.640],[.470,.742,.600]],.011,...chrome,9);
  each(3,-.10,.16,(x,j)=>pipe([[x,.660,.440],[x+.04,.690,.500],[.200,.676,.560]],.006,j%2?red:ink,rubber,5));
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES12V,wheels:WHEELS12V,features:features12v,openers:openers12v};
