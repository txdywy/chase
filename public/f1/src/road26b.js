// More of the 2026 Red Line Club releases, in the form of road26.js: a square-cut coupe under four
// round tail lamps, a long-nosed fastback in racing trim, and a wide-tailed targa with its own hoop.
// Drawn from the maker's photographs and published dimensions. No scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=4';
import {sheets} from './roadconv-kit.js?v=2';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];

export const SHAPES26B={
 // Soft-edged and muscular: a bonnet leaning over slim lamps, blisters round the rear wheels, a short
 // high boot under a hoop of a wing.
 r32:{
  front:.850,length:4.500,fairing:.10,crisp:.010,clearance:.026,ownDoors:true,rhd:true,
  shoulder:[.070,.060],sill:.150,flare:[0,.5,.6],sidewall:[.006,.006],
  body:[[0,.690,.676,.806],[.04,.708,.692,.824],[.16,.736,.716,.838],[.40,.780,.758,.844],[.85,.852,.826,.846],[1.25,.908,.880,.842],[1.5,.932,.910,.838],[1.9,.940,.926,.836],[2.4,.946,.934,.836],[3.0,.952,.942,.840],
   [3.46,.956,.944,.844],[3.9,.954,.938,.840],[4.25,.950,.930,.828],[4.42,.942,.920,.814],[4.50,.926,.902,.800]],
  nose:[[.110,.034],[.135,.012],[.180,.004],[.215,.016],[.40,.014],[.440,.002],[.545,0],[.566,.012],[.585,.030],[.672,.036]],
  tail:[[.200,.085],[.26,.045],[.33,.016],[.40,.002],[.545,0],[.562,.008],[.582,.022],[.80,.030],[.870,.040]],
  sweep:[.150,.090],
  roof:[[1.56,1.012],[1.72,1.112],[1.88,1.208],[2.00,1.268],[2.12,1.298],[2.50,0],[2.84,1.300],[2.96,1.280],[3.12,1.206],[3.32,1.096],[3.52,.996]],pull:.036,
  cabin:{a:1.44,b:2.08,c:2.89,d:3.62,base:.745,roof:.585,door:2.560,quarter:3.262,crown:.032,round:.050,blend:.22,margin:[.925,.900],trim:.016,frit:.900,lean:-.05,
   outline:[[1.565,.952,.952],[1.640,.950,.998],[1.820,.950,1.110],[1.980,.951,1.204],[2.060,.952,1.238],[2.180,.953,1.256],[2.820,.957,1.258],[2.880,.958,1.240],[3.040,.960,1.128],[3.200,.962,1.012],[3.250,.963,.976],[3.262,.968,.968]]},
  seat:2.36,trimming:['#17181b','#34363c'],cuts:FINE,
  shoulderAt(d){const e=1-smooth(d/.26),b=1-smooth((4.5-d)/.3);return [.058-.018*e-.010*b,.048-.018*e-.012*b];},
  bonnet(d,x,{yc,yh,t,f}){
   const along=smooth((d-.10)/.25)*(1-smooth((d-1.02)/.25));
   return yc+(yh-yc)*f*f+.004*Math.sin(t*Math.PI)+.010*along*(1-smooth((t-mix(.52,.66,unit(d/1.2)))/.12));
  },
  sideWidth(d,y,{w,t,top,axles}){
   let o=0;
   axles.forEach(([a,r],k)=>{
    const u=d-a,q=Math.hypot(u/(k?1.42:1.20),Math.max(0,y-r)*(k?.98:1.03)),R=r+(k?.330:.300);
    o=Math.max(o,(k?.048:.040)*smooth((R-q)/(k?.20:.16))*smooth((top+.020-y)/.085));
    const lip=Math.hypot(u,Math.max(0,y-r))-r-.024;o+=.006*bump(lip,.020)*smooth((y-.2)/.1);
   });
   const [f,b]=axles,skirt=d>f[0]&&d<b[0]?.044*smooth((.262-y)/.026):0;
   // the swage under the handles, and the flat face below it
   const c=y-mix(.742,.770,unit((d-1.3)/1.8)),line=(c>0?.008*Math.exp(-c/.05):.008*bump(c,.016))-.007*bump(c+.065,.040);
   const step=d>3.95?.010*smooth((.560-y)/.03)*smooth((d-3.95)/.12):0;
   return w+.008*Math.sin(Math.PI*Math.min(1,t*1.15))-.018*t**3+Math.max(o+line,skirt)+step;
  },
 },
 // A bonnet as long as the rest of the car, lamps sunk in scoops in the wing tips, a roof falling in
 // one line to a cut-off tail; round arches riveted on over wide tyres.
 z240:{
  front:.800,length:4.070,fairing:.10,crisp:.011,clearance:.030,ownDoors:true,
  shoulder:[.085,.075],sill:.265,flare:[0,.5,.6],sidewall:[.006,.006],
  body:[[0,.720,.640,.680],[.04,.745,.668,.708],[.16,.782,.728,.744],[.36,.822,.790,.766],[.80,.872,.846,.782],[1.20,.904,.876,.786],[1.55,.928,.892,.786],[2.1,.926,.892,.784],[2.7,.920,.898,.784],[3.105,.930,.906,.784],
   [3.45,.920,.900,.772],[3.75,.892,.876,.750],[3.95,.866,.852,.722],[4.07,.846,.834,.698]],
  nose:[[.265,.070],[.30,.040],[.36,.018],[.46,.012],[.500,.004],[.60,0],[.660,.004],[.700,.020]],
  tail:[[.360,.090],[.40,.055],[.47,.026],[.55,.010],[.62,.004],[.75,0],[.815,.010]],
  sweep:[.205,.135],
  roof:[[1.80,1.046],[1.94,1.142],[2.08,1.214],[2.22,1.246],[2.42,0],[2.74,1.196],[2.96,1.150],[3.20,1.088],[3.44,1.006],[3.62,.938]],pull:.12,
  cabin:{a:1.62,b:2.17,c:2.98,d:3.76,base:.660,roof:.520,door:2.640,quarter:3.120,crown:.040,round:.095,blend:.26,margin:[.915,.800],trim:.022,frit:.900,lean:-.05},
  // (a carbon panel laid on the middle of the bonnet)
  lid:{start:.030,end:1.200,half:d=>.470-.235*smooth((d-.10)/.95),c:'#15171a',carbon:true},
  seat:2.42,trimming:['#1f7fa8','#8fd0e6',true],cuts:FINE,
  shoulderAt(d){const e=1-smooth(d/.30),b=1-smooth((4.07-d)/.35);return [.085-.030*e-.015*b,.075-.025*e-.015*b];},
  bonnet(d,x,{w,yc,yh,t,f}){
   const y=yc+(yh-yc)*f*f;
   // the long bulge down the middle, and the scoops the lamps lie in
   const power=.016*smooth((d-.10)/.35)*(1-smooth((d-1.30)/.25))*(1-smooth((x-.255)/.070));
   const u=(x-.565)/.125,v=(d-.17)/.21,scoop=-.030*smooth(1.15-Math.hypot(u,v))*smooth(d/.08);
   return y+power+scoop+.004*Math.sin(t*Math.PI);
  },
  sideWidth(d,y,{w,t,axles}){
   const h=y-.640,crease=(h>0?.012*Math.exp(-h/.10):.012*bump(h,.060));
   const [,b]=axles,hip=.026*smooth((.55-Math.abs(d-b[0]-.05))/.40)*smooth((y-.40)/.25);
   return w-.012+crease+hip+.010*Math.sin(Math.PI*Math.min(1,t*1.1))-.040*t**3;
  },
  hem:(d,open)=>Math.max(open,d>3.45?mix(.265,.360,smooth((d-3.50)/.3)):.265),
  floor:d=>d>3.4?mix(.255,.350,smooth((d-3.50)/.3)):.255,
 },
 // The air-cooled shell again, on its own steel wings: impact bumpers standing off both ends, a black
 // roof panel ahead of a black hoop, and one pane of glass wrapped round behind it.
 targa:{
  front:.720,length:3.980,fairing:.080,crisp:.011,clearance:.028,valley:true,ownDoors:true,
  shoulder:[.090,.080],sill:.190,flare:[0,.5,.6],sidewall:[.008,.006],
  body:[[0,.500,.520,.800],[.05,.528,.578,.822],[.10,.552,.628,.834],[.17,.582,.690,.836],[.25,.612,.735,.830],[.36,.655,.768,.820],[.6,.720,.800,.808],[.9,.782,.818,.804],[1.15,.824,.828,.802],[1.45,.850,.840,.800],[2.0,.862,.850,.798],[2.5,.876,.860,.800],
   [2.8,.898,.868,.803],[3.05,.892,.860,.804],[3.22,.858,.830,.802],[3.40,.788,.778,.796],[3.56,.716,.718,.786],[3.72,.654,.662,.770],[3.86,.602,.610,.752],[3.98,.566,.574,.735]],
  nose:[[.190,.075],[.24,.050],[.32,.034],[.42,.020],[.470,.006],[.496,.010]],
  tail:[[.190,.130],[.26,.070],[.34,.030],[.42,.010],[.470,0],[.560,.004]],
  sweep:[.175,.110],
  roof:[[1.42,.962],[1.60,1.074],[1.78,1.160],[1.92,1.192],[2.20,0],[2.52,1.196],[2.70,1.172],[2.86,1.112],[3.02,1.028],[3.16,.940]],pull:.10,
  cabin:{a:1.265,b:1.86,c:2.70,d:3.27,base:.672,roof:.520,door:2.42,quarter:2.470,crown:.040,round:.105,blend:.28,margin:[.930,1],trim:.022,pillarless:true,drop:.10,
   targa:{hoop:2.700,c:'#101114'}},
  seat:2.10,trimming:['#b9b8b1','#8d8c86',true],cuts:FINE,
  shoulderAt(d){
   const fore=smooth((d+.02)/.16)*smooth((1.40-d)/.5),aft=smooth((d-2.43)/.45)*smooth((3.85-d)/.35),end=1-smooth(d/.16);
   return [.080+.100*fore+.055*aft-.025*end,.072+.068*fore+.050*aft-.032*end-.020*smooth((d-3.75)/.2)];
  },
  sideWidth(d,y,{w,t,axles}){
   let o=0;
   axles.forEach(([a,r],k)=>{
    const u=d-a,q=Math.hypot(u/(k&&u<0?1.12:1.04),Math.max(0,y-r)*.96),R=r+(k?.340:.300);
    o=Math.max(o,(k?.092:.050)*smooth((R-q)/(k?.27:.24)));
    o+=.005*bump(Math.hypot(u,Math.max(0,y-r))-r-.024,.016)*smooth((y-.2)/.1);
   });
   return w+.012*Math.sin(Math.PI*t)-.030*t**3+o;
  },
 },
};

export const WHEELS26B={
 r32:{count:5,width:.0300,lip:.022,twist:0,caliper:'#33363a',dish:.026,polished:true,hub:true,taper:[.92,.86,.90,1.12]},
 // eight broad spokes, deep-set, gold right out to the edge
 z240:{matt:true,count:8,width:.0215,lip:.020,twist:0,caliper:'#33363a',dish:.052,hub:true,taper:[.92,.98,1.20,1.55]},
 targa:{matt:true,count:10,width:.0150,lip:.036,twist:0,caliper:'#33363a',dish:.030,polished:true,cap:'#8a3a18',taper:[1.0,.95,1.05,1.5]},
};

// Words in raised white round a tyre's outer wall, turning with the wheel.
export function sidewall(ctx,letters,text,k,{c=[.82,.82,.80],m,arc=1.05,h=.040,at=.030}={}){
 const {g,G,hi}=ctx;if(!hi)return;
 const X=(k?G.trackR/2+G.wR/2:G.trackF/2+G.wF/2),r=k?G.rR:G.rF,z=k?G.zr:G.zf;
 for(const f of [1,-1]){
  const x=f*X,s=g.n;
  for(const o of [0,Math.PI])letters(g,(u,v,l)=>{const a=o-f*u/(r-at),q=r-at-h/2+v;return [x+f*(.001+l),r+q*Math.cos(a),z+q*Math.sin(a)];},text,0,0,arc*(r-at),h,c,m,{lift:.004,pen:.24,gap:1.3,flip:f<0});
  for(let i=s;i<g.n;i++){const o=i*17;g.v[o+13]=x;g.v[o+14]=r;g.v[o+15]=z;g.v[o+16]=(k?1:2)+.1;}
 }
}

export function features26b(kit){
 const {C,GLASS,LIGHT,LENS,CHROME,METAL,black,dark,amber,grey,steel,red,smoke,glass,rubber,enamel,grille,seal,range,tint,grid,lin}=kit;
 const {letters,spin,turned,shop,stud}=clubTools(kit),{dense,ringOf,blade,arch}=forms26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),clear=[.78,.79,.80],bright=[.62,.65,.68],deep=[.004,.005,.007],ink=[.010,.011,.013],scarlet=[.42,.010,.012],indicator=[.80,.27,.012];
 // A blade bent into a hoop: stations [x, y, front edge, rear edge, thickness] across the car.
 const hoop=(ctx,st,c,m)=>{
  const {g,dz,far,hero}=ctx,n=far?6:hero?16:10;
  grid(g,st.map(([x,y,d0,d1,th],i)=>{
   const a=st[Math.max(0,i-1)],b=st[Math.min(st.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/l,ny=(b[0]-a[0])/l;
   return range(n,t=>{const q=t*2*Math.PI,u=.5-.5*Math.cos(q),h=Math.sin(q)*th*.5*(1-.45*u)+.10*th*Math.sin(u*Math.PI);return [x+nx*h,y+ny*h,dz(mix(d0,d1,u))];});
  }),c,m);
 };
 const mirrorOf=(ctx,m,w,h,c,mat,{foot,arm=black,e=3.0}={})=>{
  const {g,dz,close,hi}=ctx;
  shop(ctx).rod([foot,[m[0]-w*.42,m[1]-h*.55,m[2]+.01]],.018,arm,rubber);
  g.loft([[-.080,.35,.42],[-.050,.82,.84],[-.005,.98,1],[.036,1,1],[.043,.93,.90]].map(([v,a,b])=>({z:dz(m[2]+v),x:m[0],w:w*a,top:m[1]+h*b,bot:m[1]-h*b*.92,e})),{seg:close?20:8,sub:close?3:1,c,m:mat});
  if(hi)grid(g,[-1,1].map(q=>[-1,1].map(k=>[m[0]+q*w*.42,m[1]+k*h*.74,dz(m[2]+.0445)])),bright,CHROME);
 };

 return {
 r32(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,dz,band,patch,line,twin,blob,prow,stern,plate}=ctx,{rod,drum,tip}=shop(ctx);
  const shut=tint(paint,.15),soft=tint(paint,.45),lay=sheets(ctx,kit);
  const lampOn=(f,x,y,r,l=.010)=>{const ring=(r0,r1,q,c,m)=>grid(g,range(close?20:10,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),q))),c,m);ring(r*.74,r,l,dark,seal);ring(r*.42,r*.78,l+.003,steel,CHROME);ring(.0005,r*.46,l+.006,[.95,.96,.98],LENS);};
  twin(()=>{
   // Chin: a lip in the body colour that leans out and wraps back to the wheel, two slots over it.
   grid(g,range(hero?26:close?14:hi?8:3,t=>{const u=1.14*t,k=smooth((1.16-u)/.10);return [[.190,.002],[.172,.020*k],[.140,.034*k],[.104,.036*k],[.092,.026*k],[.098,-.02]].map(([y,l])=>prow(u,y,l));}),paint,PAINT);
   if(hi)blob(prow,[[.440,.172,.206],[.56,.176,.212],[.690,.190,.216]],deep,grille,.012,{n:12,across:3,r0:.010,r1:.016,rim:[.004,shut,PAINT,.014]});
   // The big opening with the intercooler standing in it.
   lay(front,[[0,.222],[.420,.222]],[[0,.416],[.430,.416]],deep,grille,.004,{n:12,across:4,rim:[.007,soft,PAINT,.006]});
   if(!far){band(front,0,.400,.236,.402,[.115,.115,.118],satin,.008,4,3);if(hi)for(let j=0;j<(close?9:4);j++){const y=close?.244+j*.0175:.255+j*.04;band(front,0,.396,y,y+.0075,[.36,.36,.36],METAL,.012,close?4:2);}}
   // Slatted ducts beside it.
   lay(prow,[[.500,.250],[.770,.256]],[[.500,.394],[.782,.394]],deep,grille,.004,{n:10,across:4,rim:[.006,soft,PAINT,.005]});
   if(hi)for(const y of [.284,.334])grid(g,range(close?8:4,t=>{const u=mix(.504,.768,t);return [[y,.002],[y+.010,.014],[y+.022,.013],[y+.028,.002]].map(([v,l])=>prow(u,v,l));}),paint,PAINT);
   // Bumper top: a small lamp in a square recess either side of the plate.
   lay(front,[[.176,.456],[.386,.456]],[[.176,.532],[.386,.532]],deep,seal,.004,{n:5,across:3,rim:[.008,paint,PAINT,.012]});
   if(!far)lay(front,[[.222,.470],[.340,.470]],[[.222,.520],[.340,.520]],bright,LENS,.012,{n:4,across:3});
   // Between the lamps a slot with one bar in it, under the lip of the bonnet.
   lay(front,[[0,.578],[.300,.576]],[[0,.660],[.306,.660]],deep,grille,.006,{n:8,across:3,rim:[.005,soft,PAINT,.007]});
   if(!far){band(front,0,.296,.610,.632,paint,PAINT,.016,5,2);if(close)for(const y of [.590,.644])band(front,0,.296,y,y+.005,grey,satin,.010,4);}
   // Lamps: long, low and square-cut, a projector and a reflector side by side; the amber corner runs round on to the wing in the same band.
   lay(prow,[[.314,.572],[.690,.570]],[[.314,.664],[.690,.676]],[.52,.54,.57],LENS,.006,{n:12,across:4,rim:[.005,black,seal,.008]});
   if(!far){if(close)lay(prow,[[.330,.580],[.560,.580]],[[.330,.656],[.560,.664]],[.030,.032,.036],LENS,.009,{n:8,across:3});lampOn(prow,.505,.622,.038,.012);lampOn(prow,.385,.619,.034,.012);}
   if(close)for(let j=0;j<7;j++)band(prow,.582+j*.014,.587+j*.014,.580,.668,[.86,.87,.88],LENS,.011,1);
   lay(prow,[[.696,.570],[1.010,.584]],[[.696,.676],[.960,.672]],indicator,LENS,.007,{n:12,across:4,rim:[.004,shut,PAINT,.009]});
   if(far)return;
   line(prow,dense([[0,.556],[1.05,.560]]),.0030,shut,seal,.003);
   // Bonnet, wings, doors, boot.
   line(bonnet,[...range(hi?14:5,t=>{const d=mix(.055,1.270,t);return [d,mix(.640,.700,smooth(d/.6))];}),[1.292,.660],[1.300,.40],[1.300,0]],.0034,shut,seal,.002);
   line(bonnet,[[.046,0],[.050,.60],[.055,.640]],.0030,shut,seal,.002);
   const door=[[1.520,.905],[1.470,.80],[1.448,.68],[1.442,.50],[1.452,.260],[1.480,.222],[2.500,.222],[2.590,.290],[2.650,.420],[2.665,.560],[2.645,.76],[2.600,.915]];
   if(hi)line(side,close?door:door.filter((_,i)=>i%3!==1),.0040,shut,seal,.003);
   if(hi)line(side,[[1.22,.258],[1.9,.258],[2.96,.258]],.0028,shut,seal,.003);
   line(side,[[.10,.560],[.30,.562],[.47,.575]],.0030,shut,seal,.003);line(side,[[3.86,.548],[4.10,.552],[4.46,.552]],.0030,shut,seal,.004);
   blob(side,[[2.420,.752,.806],[2.590,.752,.806]],shut,PAINT,.002,{n:8,across:2,r0:.012,r1:.012,rim:[.004,paint,PAINT,.006]});
   patch(side,[[2.435,.772,.788],[2.450,.766,.795],[2.560,.766,.795],[2.575,.772,.788]],black,rubber,.012,3,3);
   if(hi)blob(side,[[1.262,.540,.575],[1.300,.540,.575]],bright,LENS,.006,{n:6,across:3,r0:.014,r1:.014});
   mirrorOf(ctx,[.868,.998,1.640],.172,.056,paint,PAINT,{foot:[.760,.945,1.680]});
  });
  // The fuel flap is on the right side only.
  if(hi)line(side,dense(ringOf(3.890,4.055,.655,.775,.028),.03).map(([a,b])=>[a,b]),.0036,shut,seal,.003);
  twin(()=>{
   // Two round lamps a side with a small amber one between them, on a black band across the boot.
   blob(rear,[[-.02,.592,.690],[.340,.592,.690]],ink,satin,.004,{n:8,across:3,r0:0,r1:.006,rim:[.004,shut,PAINT,.005]});
   for(const [x,y,r,ax] of [[.690,.690,.080,.24],[.448,.692,.090,.07]]){
    const z=rear(x,y,0)[2],at=turned([x,y,z],[ax,.02,1]),n=close?(hero?34:20):hi?14:6;
    if(far){spin(g,at,[[r,.012],[.0005,.016]],n,red,LIGHT);continue;}
    spin(g,at,[[r*1.10,-.03],[r*1.10,.006],[r*1.01,.013]],n,black,seal);
    spin(g,at,[[r,.013],[r*.92,.021],[r*.56,.022],[r*.52,.017]],n,red,LIGHT);
    spin(g,at,[[r*.52,.017],[r*.46,.022],[.0005,.026]],n,[.80,.10,.05],LIGHT);
   }
   if(!far)blob(rear,[[.548,.672,.716],[.592,.672,.716]],[.80,.62,.05],LENS,.007,{n:8,across:3,r0:.02,r1:.02});
   if(!far){
    line(rear,[[0,.572],[.330,.572],[.352,.590]],.0034,shut,seal,.003);line(bonnet,[[3.700,0],[3.700,.62],[3.740,.690],[4.30,.680],[4.47,.650]],.0032,shut,seal,.003);
    if(hi)line(stern,dense([[0,.556],[1.0,.556]]),.0034,shut,seal,.003);
   }
   // Under the bumper: black tray between two painted corners.
   blob(rear,[[-.02,.196,.262],[.52,.196,.262],[.60,.204,.250]],deep,grille,.004,{n:8,across:2,r0:0,r1:.02});
   if(hi)for(const x of [.11,.24,.37])g.box(x,.214,rear(x,.21,0)[2]-.03,.012,.05,.12,dark,rubber);
  });
  // The wing: a hoop rising from the edges of the boot lid.
  const y0=bonnet(4.15,.70)[1],half=[[.742,y0-.010,3.96,4.44,.030],[.748,y0+.030,4.01,4.45,.040],[.744,y0+.075,4.07,4.465,.046],[.728,y0+.112,4.12,4.480,.050],[.690,y0+.136,4.15,4.488,.050],[.60,y0+.146,4.16,4.492,.050],[.38,y0+.150,4.165,4.494,.050],[.19,y0+.151,4.165,4.494,.050],[0,y0+.152,4.165,4.494,.050]];
  hoop(ctx,[...half.map(([x,...q])=>[-x,...q]),...half.slice(0,-1).reverse()],paint,PAINT);
  if(!far){
   blob((x,z,l)=>bonnet(4.30+z,x,l),[[-.44,-.045,.045],[.44,-.045,.045]],deep,satin,.006,{n:8,across:2,r0:.01,r1:.01});
   for(const s of [-1,1])g.box(s*.40,y0+.080,dz(4.27),.024,.170,.200,paint,PAINT);
   if(hi)blob(rear,[[-.075,.860,.888],[.075,.860,.888]],scarlet,LIGHT,.006,{n:6,across:2,r0:.004,r1:.004});
   plate(.345,.165);
  }
  tip(-.500,.196,4.535,.056);
  g.lathe([-.500,.196,dz(4.42)],[[.040,-.20],[.054,-.10],[.054,.10]],{axis:'z',segs:far?6:18,c:steel,m:METAL});
 },
 z240(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,dz,band,patch,line,twin,blob,prow,stern,plate,screen,pane}=ctx,{rod,drum,tip}=shop(ctx);
  const shut=tint(paint,.15),soft=tint(paint,.45);
  twin(()=>{
   // Round-shouldered arches bolted on over the wheels, their feet out past the sills.
   for(const k of [0,1]){const o=k?.076:.062;arch(ctx,k,[[-.006,-.030],[-.006,o-.012],[.001,o-.002],[.012,o],[.040,o*.94],[.080,o*.70],[.120,o*.38],[.150,o*.13],[.170,-.003]],.255,.360);}
   if(hero)for(const k of [0,1]){const [a,r]=ctx.axles[k];for(let j=1;j<10;j++){const t=j/10*Math.PI,q=r+.170,u=a-Math.cos(t)*q,v=r+Math.sin(t)*q;if(v<ctx.B(u).yh-.08)stud(g,side,u,v,.006,steel,METAL);}}
   // Black sill below the doors.
   grid(g,range(far?2:hero?18:8,t=>{const d=mix(1.22,2.63,t);return [[.395,.0025],[.388,.007],[.330,.009],[.282,.006],[.268,-.012]].map(([y,l])=>side(d,y,l));}),ink,satin);
   // Grille: three dark blades in a wide low mouth above the bumper.
   blob(front,[[-.02,.590,.698],[.395,.590,.694],[.445,.606,.680]],deep,grille,.004,{n:14,across:4,r0:0,r1:.020,rim:[.007,ink,satin,.008]});
   if(!far)for(const y of [.610,.640,.668])grid(g,range(8,t=>{const x=.415*t;return [[y-.005,.004],[y,.024],[y+.009,.022],[y+.013,.004]].map(([v,l])=>front(x,v,l));}),dark,gloss);
   // Bumper: a black bar round to the wheel, thin rubber strip along it.
   const y=.545,sec=far?[[y-.035,0],[y,.044],[y+.035,0]]:[[y-.038,-.012],[y-.034,.024],[y-.018,.042],[y+.012,.045],[y+.030,.030],[y+.036,-.012]];
   blade(ctx,prow,0,sec,ink,gloss,{end:1.02});
   // Apron: a deep mesh mouth in the body colour, two square lamps, a square-cut lip.
   blob(front,[[-.02,.368,.478],[.440,.368,.478],[.500,.384,.470]],deep,grille,.004,{n:14,across:4,r0:0,r1:.022,rim:[.008,paint,PAINT,.010]});
   if(close)for(let j=0;j<13;j+=hero?1:2)for(const s of [-1,1]){const x=.018+j*.037,a=front(x-s*.026,.374,.010),b=front(x+s*.026,.472,.010);if(x<.47)g.tube([a,b],.0034,.0034,{sides:4,c:[.20,.20,.205],m:METAL,up:[0,0,1]});}
   grid(g,range(hero?24:close?14:hi?8:3,t=>{const u=1.00*t,k=smooth((1.03-u)/.12);return [[.362,.004],[.345,.024*k],[.310,.040*k],[.270,.046*k],[.255,.038*k],[.262,-.02]].map(([v,l])=>prow(u,v,l));}),paint,PAINT);
   blob(prow,[[.560,.375,.440],[.690,.380,.440]],bright,LENS,.008,{n:10,across:3,r0:.012,r1:.012,rim:[.006,ink,seal,.009]});
   // Lamps under teardrop covers lying back in the wing tips.
   const at=turned([.562,bonnet(.170,.562)[1]+.004,dz(.165)],[.16,1.0,-.66]),n=close?(hero?36:16):hi?10:8;
   if(!far)spin(g,at,[[.132,-.09],[.128,-.012],[.119,.006],[.110,.010]],n,paint,PAINT);
   spin(g,at,[[.112,.008],[.096,.020],[.066,.029],[.032,.034],[.0005,.036]],n,[.90,.91,.92],LENS);
   if(far)return;
   // Two rows of slots in the bonnet, wipers' panel, shut lines.
   if(hi)for(const d of [.86,1.00])blob((x,z,l)=>bonnet(d+z,x,l),[[.060,-.040,.030],[.150,-.030,.040],[.205,-.012,.044]],deep,grille,.006,{n:10,across:3,r0:.02,r1:.02,rim:[.006,ink,satin,.008]});
   line(bonnet,[[.034,0],[.040,.455],[.20,.440],[.36,.520],[.60,.590],[1.40,.618]],.0032,shut,seal,.002);line(bonnet,[[1.450,0],[1.450,.55],[1.425,.618]],.0032,shut,seal,.002);
   if(close)for(let j=0;j<4;j++)line(bonnet,[[1.480+j*.014,.06],[1.480+j*.014,.50]],.0036,black,seal,.003);
   if(close)for(const s of [0])line(bonnet,[[1.02,.330],[1.36,.330],[1.36,.500],[1.02,.500],[1.02,.330]],.0026,shut,seal,.002);
   const door=[[1.800,.862],[1.745,.80],[1.722,.70],[1.715,.50],[1.715,.405],[2.560,.405],[2.612,.470],[2.660,.620],[2.690,.760],[2.700,.862]];
   if(hi)line(side,close?door:door.filter((_,i)=>i%3!==1),.0038,shut,seal,.003);if(hi)line(side,[[1.715,.400],[1.715,.290]],.0034,black,seal,.012);
   blob(side,[[2.440,.726,.778],[2.600,.726,.778]],shut,PAINT,.002,{n:8,across:2,r0:.018,r1:.018});
   patch(side,[[2.450,.750,.768],[2.466,.742,.776],[2.575,.742,.776],[2.590,.750,.768]],steel,CHROME,.013,3,3);
   if(close)line(side,dense(ringOf(3.690,3.865,.735,.822,.022),.03),.0036,shut,seal,.004);
   // Round vent badge in the sail panel, bright frames to the glass.
   if(close){const p=(a,b,l)=>{const q=pane(3.290+a,1.004+b);return [q[0]+l,q[1],q[2]];};grid(g,range(16,t=>[[.0005,.010],[.022,.009],[.030,.001]].map(([r,l])=>p(r*Math.cos(-t*2*Math.PI),r*Math.sin(-t*2*Math.PI),l))),steel,CHROME);}
   mirrorOf(ctx,[.800,.985,1.940],.130,.052,ink,gloss,{foot:[.690,.915,1.960],e:2.4});
   // Seven slats lie across the rear glass.
   if(close)for(let j=0;j<7;j++){const t=.13+j*.115;grid(g,[[t,.010],[t+.018,.034],[t+.062,.030],[t+.068,.022]].map(([v,l])=>range(hero?8:4,u=>{const p=screen(2,Math.min(.98,v),u*.74);return [p[0],p[1]+l*.8,p[2]+l*.35];})),ink,satin);}
  });
  // Sun strip with a name across the head of the windscreen.
  const on=(t,u,l)=>{const p=screen(0,t,Math.abs(u));return [Math.sign(u||1)*p[0],p[1]+l,p[2]-l*.6];};
  if(!far){grid(g,range(close?4:2,t=>range(hero?16:8,u=>on(mix(.745,.968,t),mix(-.905,.905,u),.006))),ink,satin);
   if(close)letters(g,(x,y,l)=>on(.856+y,-x,.006+l),'VELTRIX',0,0,.96,.105,[.80,.80,.78],enamel,{pen:.24,gap:1.4});}
  twin(()=>{
   // Tail: a dark panel, red lamps over a white bar, the plate between them.
   blob(stern,[[-.02,.575,.728],[.600,.575,.728],[.860,.590,.716]],ink,satin,.004,{n:16,across:3,r0:0,r1:.030,rim:[.005,shut,PAINT,.005]});
   blob(stern,[[.350,.640,.706],[.770,.642,.704]],red,LIGHT,.013,{n:12,across:4,r0:.012,r1:.016,rim:[.005,steel,CHROME,.013]});
   blob(stern,[[.352,.592,.630],[.560,.592,.630]],clear,LENS,.012,{n:8,across:3,r0:.010,r1:.006,rim:[.004,steel,CHROME,.012]});
   blob(stern,[[.568,.592,.630],[.768,.594,.630]],red,LIGHT,.012,{n:8,across:3,r0:.006,r1:.012,rim:[.004,steel,CHROME,.012]});
   if(hi)band(stern,.360,.762,.670,.675,[.80,.78,.76],LENS,.0165,8);
   const y=.500,sec=far?[[y-.032,0],[y,.044],[y+.032,0]]:[[y-.034,-.012],[y-.030,.022],[y-.014,.040],[y+.014,.042],[y+.030,.024],[y+.033,-.012]];
   blade(ctx,stern,0,sec,ink,gloss,{end:1.10,back:true});
   if(far)return;
   line(rear,dense([[0,.742],[.60,.742],[.66,.760]]),.0032,shut,seal,.003);
   line(bonnet,[[3.80,.60],[3.92,.590],[4.03,.560]],.0030,shut,seal,.003);
  });
  // Black spoiler: a wide lip flicked up from the tail, its ends turning down on the wings.
  grid(g,range(far?4:hero?28:14,t=>{
   const x=mix(-.700,.700,t),k=smooth((Math.abs(x)-.52)/.18),y=mix(.900,.848,k),b=mix(4.112,4.050,k*k),p=bonnet(3.79,x);
   return [[p[0],p[1]-.004,p[2]],[x,mix(p[1],y,.30)+.004,dz(3.86)],[x,mix(p[1],y,.78),dz(3.98)],[x,y,dz(b-.018)],[x,y-.004,dz(b)],[x,y-.024,dz(b+.003)],[x,y-.050,dz(b-.030)],[x,y-.090,dz(b-.052)]];
  }),ink,gloss,true);
  if(!far){plate(.655,.150);blob(rear,[[-.50,.405,.462],[.50,.405,.462]],soft,PAINT,.003,{n:8,across:2,r0:.02,r1:.02});}
  for(const x of [-.560,-.235]){tip(x,.372,4.110,.042);drum([x,.372,3.91],'z',[[.036,-.12],[.044,.0],[.044,.12]],steel,METAL,hero?14:8);}
  if(close)for(const k of [0,1])sidewall(ctx,letters,'CHASE',k,{m:enamel,arc:k?1.20:1.25,h:k?.052:.044,at:k?.028:.026});
 },
 targa(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,dz,band,patch,line,twin,blob,prow,stern,plate,screen,pane}=ctx,{rod,drum,tip}=shop(ctx);
  const shut=tint(paint,.15),soft=tint(paint,.45),pearl=[.74,.75,.76];
  twin(()=>{
   // Front bumper: a body-coloured beam with a black cushion on top, bellows at the ends, amber lamps
   // let into its corners; the apron below with its fog lamps and a black lip.
   const beam=(f,o,lo,hi_,back)=>{
    const m=(lo+hi_)/2;
    blade(ctx,f,0,far?[[lo,0],[m,o],[hi_,0]]:[[lo-.004,-.02],[lo,o*.72],[lo+.014,o*.95],[m,o],[hi_-.012,o*.97],[hi_,o*.80],[hi_+.004,-.02]],paint,PAINT,{end:.93,back});
    blade(ctx,f,0,far?[[hi_-.02,0],[hi_,o+.014],[hi_+.04,0]]:[[hi_-.014,o*.9],[hi_-.012,o+.013],[hi_+.004,o+.017],[hi_+.022,o+.008],[hi_+.030,o*.6],[hi_+.030,-.02]],ink,rubber,{end:.955,back});
   };
   beam(prow,.082,.350,.450,false);beam(stern,.134,.350,.455,true);
   blob(prow,[[.560,.364,.426],[.70,.364,.426],[.800,.366,.424]],indicator,LENS,.089,{n:12,across:4,r0:.012,r1:.016,rim:[.004,ink,seal,.088]});
   for(const [f,x] of [[side,[.055,.225]],[side,[3.800,3.950]]]){
    if(close)for(let j=0;j<4;j++){const d=mix(x[0],x[1],j/3);patch(f,[[d-.024,.350,.474],[d,.346,.478],[d+.024,.350,.474]],ink,rubber,.026,3,3);}
    else band(f,x[0]-.02,x[1]+.02,.350,.474,ink,rubber,.02,2);
   }
   blob(front,[[.430,.242,.300],[.610,.244,.300]],[.80,.81,.82],LENS,.012,{n:10,across:3,r0:.014,r1:.014,rim:[.006,shut,PAINT,.010]});
   grid(g,range(hero?26:close?14:hi?8:3,t=>{const u=1.05*t,k=smooth((1.07-u)/.10);return [[.214,.002],[.200,.030*k],[.172,.052*k],[.138,.058*k],[.126,.046*k],[.132,-.02]].map(([y,l])=>prow(u,y,l));}),ink,satin);
   // Upright round lamps at the tips of the wings.
   const o=[.612,.655,dz(.148)],at=turned(o,[.07,.30,-1]),n=close?(hero?36:24):hi?9:6;
   spin(g,at,[[.118,-.14],[.113,-.03],[.108,.006]],n,paint,PAINT);
   spin(g,at,[[.108,.006],[.104,.017],[.095,.018],[.092,.010]],n,steel,close?CHROME:METAL);
   spin(g,at,[[.093,.010],[.074,.024],[.045,.033],[.0004,.037]],n,[.72,.74,.76],LENS);
   if(hero)for(let j=-3;j<4;j++)grid(g,range(6,t=>[-1,1].map(k=>{const u=j*.024+k*.0014,v=mix(-1,1,t)*Math.sqrt(Math.max(0,.086**2-u*u)),r=Math.hypot(u,v);return at(r,.0385-.026*(r/.09)**2,Math.atan2(v,u));})),[.92,.93,.94],LENS);
   // Rubber guards ahead of the rear wheels.
   const [a,r]=ctx.axles[1];
   if(!far)grid(g,range(hero?16:8,t=>{const y=mix(.215,.560,t),back=a-Math.sqrt(Math.max(0,(r+.050)**2-Math.max(0,y-r)**2)),w=mix(.205,.050,smooth((t-.35)/.65));return range(4,u=>side(back-w*(1-u),y,.0045));}),ink,satin);
   if(far)return;
   line(bonnet,[[.182,0],[.186,.27],[.215,.345],[.33,.400],[.70,.470],[1.02,.500],[1.115,.485],[1.140,.40],[1.140,0]],.0032,shut,seal,.002);
   if(close)for(let j=0;j<3;j++)line(bonnet,[[1.172+j*.016,.02],[1.172+j*.016,.250]],.0050,black,seal,.003);
   const door=[[1.290,.775],[1.272,.70],[1.264,.50],[1.268,.305],[1.300,.262],[2.080,.262],[2.170,.300],[2.250,.400],[2.330,.560],[2.390,.700],[2.420,.800]];
   if(hi)line(side,close?door:door.filter((_,i)=>i%3!==1),.0040,shut,seal,.003);
   patch(side,[[2.170,.706,.716],[2.190,.698,.726],[2.310,.698,.726],[2.330,.706,.716]],steel,CHROME,.013,3,3);
   blob(side,[[1.165,.628,.660],[1.235,.630,.660]],indicator,LENS,.006,{n:8,across:3,r0:.012,r1:.012});
   grid(g,range(hi?8:3,t=>{const d=mix(1.10,2.62,t);return [[.220,.002],[.212,.020],[.176,.022],[.166,-.01]].map(([y,l])=>side(d,y,l));}),ink,satin);
   mirrorOf(ctx,[.830,.945,1.560],.150,.055,paint,PAINT,{foot:[.700,.850,1.590],arm:paint,e:4});
   // The hoop: three slots pressed in each side of it, a seal along its front edge.
   const on=(d,y,l)=>{const p=pane(d,y);return [p[0]+l,p[1],p[2]];};
   if(close)for(let j=0;j<3;j++){const d=2.560+j*.034;patch(on,[[d,.955,1.085],[d+.008,.950,1.090],[d+.016,.955,1.085]],deep,grille,.006,2,2);}
   if(hi)line(on,[[2.700,.885],[2.690,1.00],[2.676,1.135]],.0075,black,seal,.006);
   // Heater wires in the glass.
   if(close)for(let j=0;j<9;j++){const t=.13+j*.088;grid(g,[0,.010].map(v=>range(14,u=>{const p=screen(2,t+v,u*.97);return [p[0],p[1]+.0035,p[2]+.002];})),[.40,.38,.34],satin);}
  });
  // Joints of the lift-out panel.
  if(close)for(const t of [.030,.700])grid(g,[0,.012].map(v=>range(20,u=>{const p=screen(1,t+v,Math.abs(mix(-.99,.99,u)));return [Math.sign(u-.5||1)*p[0],p[1]+.003,p[2]];})),deep,seal);
  twin(()=>{
   // One strip of lamps: amber corner, a white square, red across the middle.
   blob(stern,[[-.02,.478,.548],[.560,.478,.548]],red,LIGHT,.008,{n:18,across:3,r0:0,r1:.002,rim:[.004,black,seal,.007]});
   blob(stern,[[.566,.478,.548],[.626,.478,.547]],pearl,LENS,.009,{n:6,across:3,r0:.002,r1:.002});
   blob(stern,[[.632,.478,.547],[.78,.478,.546],[.880,.484,.542]],indicator,LENS,.009,{n:12,across:3,r0:.002,r1:.020});
   // Overriders beside the plate.
   const p=stern(.330,.42,.150);
   if(hi)g.loft([[-.10,.075,.055],[.01,.085,.066],[.046,.078,.060],[.056,.060,.046]].map(([v,w,h])=>({z:p[2]+v,x:.330,w,top:.418+h,bot:.418-h*1.1,e:3.4})),{seg:close?18:8,sub:close?2:1,c:ink,m:satin});
   if(!far)line(bonnet,[[3.30,.500],[3.44,.500],[3.62,.505],[3.78,.510],[3.90,.505]],.0030,shut,seal,.002);
  });
  ctx.tail=[g.i.length];
  // Tea-tray tail: a riser in the body colour, a black tray with a soft lip all round its edge.
  const half=.600,n=far?4:hero?22:close?14:hi?8:5,xs=range(n,t=>mix(-half,half,t)),corner=x=>1-Math.sqrt(Math.max(0,1-(Math.max(0,Math.abs(x)-half+.10)/.10)**2));
  const zs=(x,d)=>dz(d-.090*corner(x)*smooth((d-3.35)/.4)),droop=x=>-.026*smooth((Math.abs(x)-.44)/.16)*.5;
  grid(g,xs.map(x=>{const k=Math.abs(x)/half,u=x*.93;return [[3.615,.690],[3.665,.765],[3.735,.825],[3.810,.868],[3.850,.884]].map(([d,y])=>[u,y+droop(x)*.6-.004*k,zs(x,d)]);}),paint,PAINT,true);
  const top=(d,x)=>{const t=unit((d-3.20)/.66);return mix(bonnet(3.20,x)[1]+.012,.930,smooth(t*1.35))+droop(x)*t;};
  grid(g,xs.map(x=>range(far?2:hi?8:3,t=>{const d=mix(3.205,3.850,t);return [x,top(d,x),zs(x,d)];})),ink,satin);
  if(close)for(let j=0;j<8;j++){const d=3.42+j*.042;grid(g,[[d,.004],[d+.010,.017],[d+.026,.004]].map(([q,l])=>range(8,u=>{const x=mix(-.42,.42,u);return [x,top(q,x)+l,dz(q)];})),dark,satin);}
  // (the lip: a fat round moulding from one front corner round the back to the other)
  const run=[...range(5,t=>[-half,mix(3.23,3.72,t)]),...range(5,t=>[-half+.10*(1-Math.cos(t*Math.PI/2)),3.72+.155*Math.sin(t*Math.PI/2)]).slice(1),...range(8,t=>[mix(-half+.10,half-.10,t),3.875+.012*Math.sin(t*Math.PI)]).slice(1,-1),...range(5,t=>[half-.10*(1-Math.sin(t*Math.PI/2)),3.72+.155*Math.cos(t*Math.PI/2)]),...range(5,t=>[half,mix(3.72,3.23,t)]).slice(1)];
  grid(g,run.map(([x,d],i)=>{
   const a=run[Math.max(0,i-1)],b=run[Math.min(run.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=-(b[1]-a[1])/l,nd=(b[0]-a[0])/l,y=top(d,x),s=smooth((d-3.21)/.25);
   return [[-.050,.002],[-.018,.020],[.018,.030],[.046,.022],[.054,.000],[.034,-.030],[-.010,-.050],[-.050,-.046]].map(([o,h])=>[x+nx*o*mix(.35,1,s),y+h*mix(.3,1,s),dz(d+nd*o)]);
  }),ink,satin);
  ctx.tail.push(g.i.length);
  if(!far){
   const q=x=>stern(x,.40,.165);
   const zz=q(0)[2];g.box(0,.398,zz,.470,.105,.012,dark,enamel);g.box(0,.398,zz+.007,.450,.090,.006,[.74,.74,.72],enamel);
   if(close)letters(g,(x,y,l)=>[x,.398+y,zz+.010+l],'TARGA',0,0,.330,.056,ink,enamel,{pen:.22,lift:.001});
   blob(rear,[[-.46,.250,.330],[.46,.250,.330]],soft,PAINT,.004,{n:8,across:3,r0:.02,r1:.02});
  }
  for(const x of [-.585,-.505])tip(x,.178,3.985,.036);
 },
 };
}

export function openers26b(kit,{lid,doors,tools,carve,moving,above,each,lacquer,rb26,flatSix}){
 const {C,CHROME,METAL,black,dark,lamp,grey,steel,red,rubber,enamel,grille,range,grid,pair,lin}=kit;
 const satin=C(.42,.1,.35),cast=C(.36,.75,.1),alloy=[.40,.41,.43];
 return {
 r32(ctx,parts){
  lid(ctx,parts,{outline:[[.600,.048],[.640,.055],...range(7,t=>{const d=mix(.20,1.270,t);return [mix(.640,.700,smooth(d/.6)),d];}),[.660,1.292],[0,1.300]],hinge:[7,0,.900,1.300],floor:.36,
   ribs:[[.020,[[.05,.15],[.42,.17],[.56,.30],[.60,.95],[.54,1.20],[.05,1.22]]],[.016,[[.14,.74],[.44,1.16]]],[.016,[[.05,.62],[.50,.40]]]]});
  // (set back a little, under a bonnet lower at its front edge)
  const {g}=ctx,s=g.n;rb26({...ctx,dz:d=>ctx.dz(d+.075)},{cap:.750});
  for(let i=s;i<g.n;i++)g.v[i*17+1]-=.024;
 },
 // The long bonnet swings forward over a straight six and its pair of dashpot carburettors.
 z240(ctx,parts){
  const {g,dz,paint,PAINT}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),hinge=[7,0,.700,.050];
  lid(ctx,parts,{outline:[[.450,.036],[.440,.20],[.520,.36],[.590,.60],[.618,1.40],[.550,1.448],[0,1.452]],hinge,floor:.36,narrow:.50,
   ribs:[[.018,[[.05,.14],[.34,.16],[.44,.42],[.54,1.28],[.46,1.38],[.05,1.39]]],[.014,[[.05,.50],[.44,1.30]]]]});
  // Radiator well forward, its hoses and yellow fan.
  box(0,.545,.330,.58,.30,.050,black,grille);form(0,[[.305,.58,.672,.722],[.360,.58,.672,.722]],[.50,.33,.10],METAL,{e:5,seg:12,sub:1});cap(.15,.732,.332,.022,steel,METAL);
  pipe([[-.12,.695,.360],[-.14,.715,.44],[-.06,.690,.53]],.022,black,rubber,8);
  drum([0,.560,.430],'z',[[.0005,-.016],[.030,-.014],[.030,.06]],steel,METAL,12);
  for(let j=0;j<7;j++){const a=j*2*Math.PI/7,at=(r,b,z)=>[r*Math.cos(a+b),.560+r*Math.sin(a+b),dz(.430+z)];grid(g,[.03,.09,.150].map(r=>[at(r,-.16,-.012),at(r,.16,.016)]),lin('#e0b52a'),enamel);}
  // Block, head, and the long cast cam cover with three ribs, its cap and six bolts.
  box(0,.520,.86,.23,.28,.74,lin('#24508c'),satin);box(0,.655,.86,.25,.05,.74,alloy,cast);
  form(0,[[.49,.140,.665,.745],[.52,.168,.660,.765],[1.19,.168,.660,.765],[1.22,.140,.665,.745]],alloy,METAL,{e:3.8,seg:18});
  each(3,-.040,.040,x=>box(x,.766,.88,.010,.010,.54,steel,CHROME));
  drum([0,.768,.565],'y',[[.034,-.006],[.034,.012],[.026,.020],[.0005,.021]],black,enamel,16);
  each(6,.56,1.16,(d,j)=>{drum([.120,.620,d],'x',[[.012,-.03],[.012,.018],[.0005,.020]],lamp,enamel,8);pipe([[.136,.620,d],[.190,.650,d],[.205,.680,mix(d,.70,.5)],[.190,.640,.66]],.006,lin('#1f7fd0'),rubber,5);});
  drum([.190,.590,.66],'y',[[.036,-.08],[.036,.03],[.026,.056],[.0005,.060]],black,satin,16);
  // Two carburettors with polished domes, the air box over their mouths in orange.
  each(2,.70,.99,d=>{
   form(-.235,[[d-.060,.10,.590,.665],[d-.045,.13,.580,.675],[d+.045,.13,.580,.675],[d+.060,.10,.590,.665]],alloy,cast,{e:3.4,seg:14});
   drum([-.235,.670,d],'y',[[.044,0],[.046,.020],[.040,.050],[.020,.068],[.016,.090],[.0005,.092]],steel,CHROME,22);
   drum([-.160,.620,d],'x',[[.030,-.02],[.030,.05]],alloy,METAL,14);
   drum([-.235,.560,d],'y',[[.034,-.05],[.034,.02]],alloy,METAL,14);
  });
  form(-.375,[[.58,.13,.585,.700],[.61,.15,.575,.712],[1.08,.15,.575,.712],[1.11,.13,.585,.700]],lin('#e8641a'),enamel,{e:4.5,seg:18});
  drum([-.375,.640,.575],'z',[[.0005,-.13],[.034,-.13],[.040,-.10],[.040,.02]],black,satin,16);
  rod([[-.235,.700,.62],[-.235,.700,1.08]],.006,grey,METAL,6);
  // Headers sweeping down on the same side as the ports, strut tops with a brace, brake cylinders.
  each(6,.58,1.14,d=>pipe([[-.120,.560,d],[-.200,.540,d+.02],[-.240,.470,mix(d,1.0,.5)],[-.230,.38,1.06]],.017,[.62,.62,.60],C(.5,0,.25),8));
  pair(g,()=>{form(.440,[[.70,.10,.44,.715],[.75,.17,.44,.742],[.90,.17,.44,.742],[.95,.10,.44,.715]],paint,PAINT,{e:2.4,seg:16});drum([.435,.744,.825],'y',[[.054,0],[.054,.008],[.024,.012],[.016,.022],[.0005,.024]],steel,METAL,18);});
  rod([[-.43,.770,.825],[-.36,.795,.825],[.36,.795,.825],[.43,.770,.825]],.012,steel,CHROME,10);
  box(.36,.660,1.25,.20,.16,.13,black,satin);box(.36,.744,1.25,.202,.010,.132,lin('#d9d9d2'),enamel);for(const x of [.30,.42])cap(x,.752,1.25,.010,x<.4?red:grey,enamel);
  drum([-.330,.700,1.300],'z',[[.076,-.05],[.082,0],[.076,.03]],black,enamel,22);
  each(2,-.36,-.29,x=>drum([x,.735,1.21],'y',[[.022,-.05],[.022,.020],[.0005,.022]],lin('#d9d6c2'),satin,12));
  drum([.400,.640,.56],'y',[[.046,-.10],[.046,.050],[.020,.060],[.020,.074],[.0005,.076]],lin('#cfd0c8'),satin,14);
  moving(ctx,hinge,()=>{for(const s of [-1,1])box(s*.34,.690,.100,.05,.03,.07,grey,METAL);});
 },
 // The tail lifts with its tray: the flat six, fan upright in the middle, everything in bare metal.
 targa(ctx,parts){
  const [t0,t1]=ctx.tail,{g}=ctx,{rod}=tools(ctx),hinge=[7,0,.858,3.225],D=.285;
  lid(ctx,parts,{outline:[[.490,3.250],[.500,3.40],[.506,3.70],[.505,3.850],[0,3.850]],hinge,floor:.40,narrow:.49,depth:.05,carry:(c,t)=>t>=t0&&t<t1});
  // (lower and further forward than in the wide-bodied car, whose lid is higher)
  const s=g.n;flatSix({...ctx,dz:d=>ctx.dz(d-D)},{shroud:[.13,.135,.14],finish:C(.40,.55,.25),fan:alloy});
  for(let i=s;i<g.n;i++)g.v[i*17+1]-=.112;
  moving(ctx,hinge,()=>pair(g,()=>rod([[.45,.780,3.33],[.45,.690,3.72]],.008,black,rubber,5)));
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES26B,wheels:WHEELS26B,features:features26b,openers:openers26b};
