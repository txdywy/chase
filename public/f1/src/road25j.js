// The longest-tailed of the Swedish hypercars: a visor of a windscreen, a body drawn in one line from its beak to
// a tail with two fins, doors that step out and turn up on end. One of the 2025 Red Line Club releases, in the
// form of road26.js. From the maker's photographs and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {curve,parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.18,.25,.32,.39,.46,.53,.60,.67,.74,.81,.88,.94,1],[0,.11,.25,.44,.68,1]];
const table=(rows,f=t=>t)=>v=>{const i=Math.max(1,Math.min(rows.length-1,rows.findIndex(r=>r[0]>=v)<0?rows.length-1:rows.findIndex(r=>r[0]>=v))),[a,p]=rows[i-1],[b,q]=rows[i];return mix(p,q,f(unit((v-a)/(b-a))));};
// Where the rear wing begins behind the door's duct, by height.
const LIP=table([[.12,2.10],[.250,2.40],[.310,2.58],[.376,2.80],[.450,2.92],[.535,3.03],[.620,3.11],[.700,3.16]]);

export const SHAPES25J={
 jesko:{
  front:.955,length:4.795,crown:-.030,fairing:.15,crisp:.014,clearance:.030,fan:30,well:.60,ownDoors:true,dish:true,eye:.17,
  shoulder:[.17,.13],sill:.105,flare:[0,.5,.6],
  shoulderAt(d){
   const e=smooth(d/.45),m=smooth((d-1.35)/.35)*(1-smooth((d-2.75)/.45)),r=smooth((d-4.10)/.65);
   return [mix(.080,mix(.215,.115,m),e)*mix(1,.42,r),mix(.050,mix(.165,.070,m),e)*mix(1,.36,r)];
  },
  body:[[0,.405,.400,.800],[.05,.432,.440,.862],[.15,.470,.545,.922],[.32,.536,.660,.965],[.50,.604,.754,.988],[.70,.668,.822,1.002],[.95,.732,.855,1.010],[1.18,.774,.846,1.000],[1.45,.792,.820,.984],[1.75,.796,.812,.972],
   [2.10,.802,.826,.970],[2.45,.816,.852,.976],[2.75,.832,.884,.990],[3.05,.842,.912,1.004],[3.35,.838,.926,1.012],[3.65,.822,.926,1.014],[3.95,.795,.912,1.008],[4.25,.756,.880,.990],[4.50,.712,.838,.964],[4.68,.676,.800,.936],[4.795,.652,.770,.905]],
  nose:[[.100,.075],[.160,.070],[.300,.066],[.350,.014],[.378,0],[.405,.008]],
  tail:[[.110,.185],[.170,.115],[.300,.092],[.440,.090],[.540,.062],[.610,.022],[.660,0],[.735,.006]],
  sweep:[.265,.150],
  roof:[[1.28,.866],[1.46,.972],[1.64,1.062],[1.84,1.132],[2.05,1.172],[2.28,0],[2.62,1.170],[2.92,1.092],[3.20,1.000],[3.50,.912],[3.80,.834]],pull:.130,
  cabin:{a:1.130,b:1.800,c:2.640,d:4.020,base:.705,roof:.475,door:2.560,quarter:2.660,taper:.46,crown:.036,round:.120,blend:.22,margin:[.945,.40],trim:.012,pillarless:true,closed:true,frit:.86,pull:[.470,.250,-.030,-.060]},
  seat:2.20,trimming:['#17181b','#d8720c',true],cuts:FINE,
  bonnet(d,x,{yc,yh}){
   // ahead of the screen a flat lid sunk between the wings; behind it a trough each side of the fastback
   const a=mix(yc,yh,smooth((x-mix(.36,.50,smooth(d/.6)))/.32)),b=mix(yc,yh,smooth((x-.690)/.170));
   return mix(a,b,smooth((d-1.05)/.45));
  },
  sideWidth(d,y,{w,t,axles}){
   const mid=smooth((d-1.36)/.30)*(1-smooth((d-3.00)/.25));let o=0;
   axles.forEach(([a,r],k)=>{const q=Math.hypot(d-a,Math.max(0,y-r))-(r+.030);o=Math.max(o,(k?.010:.012)*smooth((.10-q)/.10));});
   // the door hollowed under its shoulder, drawn in to the duct behind it, and the sill standing out below
   const duct=.090*smooth((LIP(y)+.02-d)/.200)*smooth((d-2.40)/.42)*smooth((.725-y)/.040)*smooth((y-.27)/.10);
   return w+.008*Math.sin(Math.PI*Math.min(1,t*1.2))-.030*t**3-mid*(.058*bump(y-.540,.150)-.020*smooth((.31-y)/.09))-duct+o;
  },
  hem:(d,open)=>Math.max(open,mix(.045,0,smooth(d/.30)),mix(0,.060,smooth((d-4.10)/.45))),floor:d=>mix(.085,.200,smooth((d-4.05)/.5)),
 },
};

export const WHEELS25J={
 // black fives in front, black discs with a ring of slots behind, an orange nut in each
 jesko:{count:18,lip:.012,holes:[.203,.0270,.82],caliper:'#33363a',dish:.030,cap:'#17181b',matt:true,front:{count:5,width:.030,lip:.014,twist:0,caliper:'#33363a',dish:.034,cap:'#17181b',matt:true,taper:[.95,.85,.95,1.25]}},
};

export function features25j(kit){
 const {C,GLASS,LIGHT,LENS,CARBON,CHROME,METAL,black,dark,grey,steel,red,glass,rubber,enamel,grille,seal,range,tint,grid,lin}=kit;
 const {letters}=clubTools(kit),{dense}=forms26(kit),{turning,tag}=parts26(kit),{shop}=clubTools(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],weave=[.030,.032,.036],orange=lin('#ee8410'),white=[.82,.82,.80],ice=[.78,.82,.86];
 return {
 jesko(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,bonnet,side,dz,band,line,twin,blob,prow,stern,screen,pane}=ctx,{rod,drum,box}=shop(ctx);
  const shut=tint(paint,.14),soft=tint(paint,.45),deck=(x,d,l)=>bonnet(d,x,l),bright=[steel,CHROME],{a,b,c,d}=S.cabin;
  // The fastback's skin seen from above, and the deck behind it.
  const back=(x,e,l=0)=>{if(e>d-.01)return bonnet(e,x,l);const k=e<b?0:e<c?1:2,D=[a,b,c,d],t=(e-D[k])/(D[k+1]-D[k]);const w=Math.abs(screen(k,t,1)[0])||1,p=screen(k,t,Math.min(1,Math.abs(x)/w));return [x,p[1]+l,dz(e)];};
  twin(()=>{
   // ---- nose: one wide mouth, its upper lip drooping to the middle, ducts and lamps deep inside ----
   blob(prow,[[-.02,.098,.292],[.20,.098,.304],[.52,.098,.338],[.770,.104,.366],[.862,.130,.346],[.892,.150,.300]],deep,grille,.005,{n:24,across:5,r0:0,r1:.020,rim:[.007,soft,PAINT,.006]});
   if(close){
    for(const y of [.150,.186,.222])line(prow,dense([[.045,y],[.330,y+.004]],.1),.0036,[.060,.062,.068],satin,.010);
    blob(prow,[[.040,.128,.236],[.330,.132,.242],[.372,.150,.226]],null,null,.012,{n:14,r0:.02,r1:.03,rim:[.006,ink,gloss,.012]});
    blob(prow,[[.430,.150,.222],[.545,.156,.232]],null,null,.012,{n:12,r0:.03,r1:.03,rim:[.006,ink,gloss,.012]});
    for(const x of [.655])blob(prow,[[x-.055,.196,.262],[x+.055,.196,.262]],ink,gloss,.013,{n:14,across:4,r0:.055,r1:.055,rim:[.008,[.045,.047,.052],gloss,.014]});
   }
   if(!far)blob(prow,[[-.01,.300,.372],[.011,.300,.372]],orange,enamel,.007,{n:4,across:3,r0:0,r1:.001});
   // Splitter: a black blade bowed right across, turned up at its ends, with a bright block on each corner.
   const plan=[[0,-.050],[.30,-.036],[.60,.010],[.82,.085],[.950,.190],[1.005,.330],[1.012,.560]],edge=curve(plan,far?4:hero?20:close?12:hi?8:6);
   grid(g,edge.map(([x,e],i)=>{const p=edge[Math.max(0,i-1)],q=edge[Math.min(edge.length-1,i+1)],l=Math.hypot(q[0]-p[0],q[1]-p[1]),nx=-(q[1]-p[1])/l,nd=(q[0]-p[0])/l,u=.030*smooth((x-.72)/.28);return [[.108,.20],[.100,.02],[.094,.004],[.080,0],[.073,.010],[.070,.20]].map(([y,o])=>[Math.max(0,x+nx*o),y+u,dz(e+nd*o)]);}),ink,gloss);
   if(!far){
    grid(g,range(close?6:hi?3:1,t=>{const x=mix(.800,.985,t),e=table(plan)(x)+.026;return [[.118,.0],[.155,.012],[.166,.060],[.166,.200]].map(([y,o])=>[x,y+.022*t,dz(e+o)]);}),paint,PAINT);
    grid(g,[[0],[.0165]].map(([x])=>[[.0755,-.0525],[.0955,-.0505],[.1035,-.030],[.1105,.030]].map(([y,e])=>[x,y+.001,dz(e)])),orange,enamel);
   }
   // Lamps: a leaf of black glass lying back on the wing, a hooked bar of light in it.
   blob(deck,[[.700,.330,.420],[.765,.262,.560],[.845,.300,.640],[.900,.420,.640]],ink,gloss,.004,{n:20,across:5,r0:.030,r1:.030,rim:[.006,shut,PAINT,.005]});
   blob(deck,[[.742,.345,.395],[.800,.322,.372],[.868,.372,.420]],ice,LENS,.012,{n:12,across:3,r0:.014,r1:.014});
   if(!far)blob(deck,[[.838,.410,.560],[.868,.420,.575]],ice,LENS,.012,{n:8,across:3,r0:.010,r1:.010});
   if(far)return;
   if(close)line(deck,dense([[.752,.420],[.800,.520],[.846,.600]],.05),.0040,[.10,.104,.112],gloss,.010);
   // The lid's edge: a crease in a deep U, from the foot of one pillar round to the other.
   line(bonnet,curve([[.100,0],[.104,.200],[.150,.380],[.330,.500],[.620,.590],[.900,.650],[1.160,.672]],hero?30:14),.0050,shut,seal,.003);
   if(close)line(bonnet,curve([[.230,.560],[.480,.640],[.800,.690],[1.10,.700]],hero?20:10),.0030,soft,seal,.003);
   if(hi)blob(deck,[[-.02,.060,.092],[.022,.062,.088]],[.62,.64,.67],METAL,.006,{n:5,across:2,r0:0,r1:.010});
   // ---- flank ----
   // A tall slot behind the front wheel with an orange tick, and the crease that runs down from the pillar.
   blob(side,[[1.375,.300,.420],[1.420,.250,.640],[1.468,.270,.720],[1.500,.420,.735]],deep,grille,.003,{n:14,across:4,r0:.020,r1:.020,rim:[.006,shut,PAINT,.004]});
   grid(g,[1.362,1.480].map(e=>[[.426,.004],[.430,.016],[.446,.016],[.450,.004]].map(([y,l])=>side(e,y,l))),orange,enamel,true);
   const door=[[1.560,.800],[1.532,.700],[1.545,.480],[1.610,.320],[1.700,.284],[2.300,.300],[2.480,.340],[2.590,.480],[2.660,.660],[2.740,.850]];
   if(hi)line(side,close?dense(door,.10):door,.0050,shut,seal,.004);
   line(side,dense([[1.640,.400],[2.10,.372],[2.420,.390],[2.560,.470]],.10),.0036,soft,seal,.003);
   // The duct: black, wedge-shaped, open to the front; a bright lip along the wing behind it and an orange vane across.
   {const at=(u,v,l)=>{const y=mix(.330,.704,v),e1=LIP(y)+.012,e0=mix(2.520,2.760,unit((y-.33)/.37));return side(mix(Math.min(e0,e1-.03),e1,u),y,l+.006+.026*(4*v*(1-v))**.35*(1-u**8));};
    grid(g,range(hero?14:close?8:hi?5:3,u=>range(close?7:hi?4:2,v=>at(mix(.38,1,u),v,.003))),deep,grille,true);
    if(close)for(const v of [.20,.80])g.tube(range(6,u=>at(mix(.45,.98,u),v,.008)),.0040,.0040,{sides:4,c:[.05,.052,.058],m:satin,up:[0,1,0]});
    const lip=dense([[.715,3.170],[.620,3.115],[.535,3.035],[.450,2.925],[.376,2.805],[.310,2.585],[.268,2.430]].map(([y,e])=>[e,y]),.08);
    g.tube(lip.map(([e,y])=>side(e+.024,y,.003)),.013,.013,{sides:hero?6:4,c:paint,m:PAINT,up:[0,1,0]});
    grid(g,[2.625,2.985].map((e,i)=>[[.530,-.050],[.534,.012],[.552,.012],[.558,-.050]].map(([y,l])=>{const p=side(e,y,0);return [mix(p[0],i?.985:.930,.55)+l,y,p[2]];})),orange,enamel,true);}
   // Sill: a black blade under the bright one.
   grid(g,range(hero?16:close?9:hi?4:2,t=>{const e=mix(1.360,3.235,t);return [[.128,-.006],[.112,.016],[.092,.020],[.084,-.010],[.084,-.200]].map(([y,l])=>{const p=side(e,Math.max(y,.128));return [p[0]+l,y,p[2]];});}),ink,gloss);
   // Mirrors: a long arm up from the door, a rounded pod at its end.
   {const m=[.985,.935,1.790];rod([[.790,.806,1.700],[.850,.850,1.715],[.930,.905,1.765],[m[0]-.03,m[1]-.012,m[2]]],.0170,...bright,close?8:5);
    g.loft([[-.090,.18,.30],[-.060,.74,.76],[-.010,1,1],[.026,1,1],[.036,.90,.88]].map(([v,p,q])=>({z:dz(m[2]+v),x:m[0]+v*.2,w:.150*p,top:m[1]+.050*q,bot:m[1]-.046*q,e:2.4})),{seg:close?18:hi?8:6,sub:close?2:1,c:paint,m:PAINT});
    if(hi)grid(g,range(4,q=>range(3,k=>[m[0]+.008+(q-.5)*.118,m[1]+.002+(k-.5)*.070,dz(m[2]+.0375)])),[.62,.65,.68],CHROME);
    if(hi)box(.795,.812,1.690,.060,.018,.110,ink,gloss);}
   // Where the tail parts from the cabin: down over the sail panel to the duct.
   {const p=(e,y,l)=>{const q=pane(e,y);return [q[0]+l,q[1],q[2]];};if(hi)line(p,range(5,t=>[mix(2.745,2.655,t),mix(.845,1.105,t)]),.0060,shut,seal,.004);}
   line((x,y,l)=>back(x,y,l),range(6,t=>[mix(.200,.470,t),2.650]),.0060,shut,seal,.004);
   // ---- tail ----
   // Lamps: a bright eye round the corner with three red bars in it.
   blob(stern,[[.500,.640,.690],[.620,.632,.716],[.780,.628,.735],[.900,.640,.735],[.955,.665,.722]],[.50,.51,.53],METAL,.004,{n:22,across:5,r0:.030,r1:.018,rim:[.008,...bright,.006]});
   blob(stern,[[.560,.656,.690],[.680,.650,.714],[.860,.652,.720],[.930,.668,.708]],red,LIGHT,.011,{n:18,across:4,r0:.030,r1:.020});
   if(close)for(const y of [.672,.695])line(stern,dense([[.600,y-.004],[.760,y],[.910,y+.004]],.06),.0036,[.55,.56,.58],METAL,.015);
   // Below them all is black, from corner to corner.
   blob(stern,[[-.02,.122,.602],[.460,.122,.606],[.780,.126,.602],[.880,.160,.590]],ink,gloss,.004,{n:22,across:7,r0:0,r1:.030});
   if(close)for(const y of [.474,.432])line(stern,dense([[.21,y],[.60,y+.010],[.84,y+.030]],.1),.0040,[.050,.052,.058],gloss,.012);
   blob(side,[[4.160,.100,.130],[4.360,.100,.215],[4.793,.100,.335]],ink,gloss,.0035,{n:10,across:3,r0:.02,r1:0});
   blob(stern,[[.700,.112,.300],[.860,.112,.330],[.930,.112,.335]],ink,gloss,.0035,{n:8,across:3,r0:0,r1:0});
   blob(stern,[[.430,.392,.424],[.545,.392,.424]],red,LIGHT,.012,{n:8,across:2,r0:.006,r1:.006,rim:[.005,ink,satin,.010]});
   // Diffuser: a deep arch each side with a bright brow, four orange vanes.
   blob(stern,[[-.02,.110,.268],[.170,.110,.272],[.215,.110,.322],[.480,.110,.330],[.610,.112,.232],[.690,.116,.140]],deep,grille,.007,{n:22,across:5,r0:0,r1:.010});
   line(stern,dense([[.175,.272],[.215,.322],[.480,.330],[.560,.290],[.640,.200],[.705,.112]],.05),.0070,...bright,.012);
   if(hi)for(const [x,y] of [[.470,.310],[.168,.238]])grid(g,range(close?7:3,t=>{const v=mix(y,.080,t);return [[-.008,.004],[-.008,.040],[.008,.040],[.008,.004]].map(([q,l])=>stern(x+q,Math.max(v,.112),l+.010*Math.sin(Math.PI*unit(t))).map((p,i)=>i===1?v:p));}),orange,enamel,true);
   if(hi)blob(stern,[[.250,.150,.285],[.420,.150,.292]],[.020,.021,.024],gloss,.010,{n:8,across:3,r0:.02,r1:.02});
   // Two bright blades at each lower corner.
   if(!far)for(const y of [.196,.150])grid(g,range(close?8:hi?4:2,t=>{const x=mix(.735,.965,t);return [[0,.004],[.004,.034],[-.010,.036],[-.016,.004]].map(([q,l])=>stern(x,y+q+.020*t,l));}),[.40,.41,.43],METAL,true);
   blob(stern,[[.600,.548,.572],[.775,.552,.576]],[.045,.047,.052],gloss,.009,{n:8,across:2,r0:.008,r1:.008});
  });
  // The black spine: a scoop let into the roof, glass over the engine, a tongue down on to the tail.
  const half=curve([[2.060,.120],[2.110,.165],[2.300,.180],[2.640,.200],[3.000,.206],[3.500,.200],[3.950,.182],[4.120,.150],[4.185,.030]],far?5:hero?26:close?16:hi?9:6),lay=(rows,c,m,l)=>grid(g,rows.map(([e,w])=>range(far?2:hero?8:hi?4:2,u=>back(mix(-w,w,u),e,l))),c,m,true);
  lay(half,ink,gloss,.0065);
  if(!far){
   const cut=(p,q,k,l,c,m)=>{const w=table(half);lay(range(close?6:3,t=>{const e=mix(p,q,t);return [e,w(e)*k];}),c,m,l);};
   cut(2.200,2.560,.80,.0095,[.020,.021,.024],satin);cut(2.760,3.230,.72,.0095,glass,GLASS);
   twin(()=>{if(hi){
    line((x,y,l)=>back(x,y,l),dense([[.158,2.590],[.158,2.210],[.120,2.180],[0,2.175]],.10),.0055,[.045,.047,.052],gloss,.010);
    line((x,y,l)=>back(x,y,l),dense([[0,2.720],[.162,2.730],[.158,3.250],[0,3.262]],.10),.0060,ink,satin,.011);
    // a bright frame like a drawn bow behind the glass
    line((x,y,l)=>back(x,y,l),dense([[0,3.400],[.165,3.380],[.090,3.640],[0,3.660]],.07),.0090,...bright,.014);
    line((x,y,l)=>back(x,y,l),curve(half.filter(p=>p[0]>3.3).map(([e,w])=>[w,e]),12),.0060,shut,seal,.008);}
    // Fins: rooted along the edge of the spine, leaning out, flat along the top and cut away behind.
    const foot=t=>{const e=mix(2.700,3.800,t);return back(.205,e,-.004);},top=t=>{const e=mix(2.780,4.030,t),y=mix(back(.24,e)[1]+.006,1.108,smooth(t/.20));return [mix(.215,.325,smooth(t/.30)),y-.016*smooth((t-.86)/.14)*(t>.86?1:0),dz(e)];};
    const n=hero?18:close?9:hi?5:3,skin=o=>range(n,t=>{const f=foot(t),h=top(t);return range(close?4:2,v=>[mix(f[0],h[0],v)+o*mix(1.5,.6,v)*(1-smooth((t-.93)/.07)*.6),mix(f[1],h[1],v)+.004*Math.sin(Math.PI*v),mix(f[2],h[2],v)]);});
    const out=skin(.010),inn=skin(-.010);
    grid(g,out,ink,gloss);grid(g,inn,weave,CARBON,true);
    g.tube([...out.map((r,i)=>r.at(-1).map((v,k)=>(v+inn[i].at(-1)[k])/2)),...range(close?3:1,t=>out.at(-1).map((r,k)=>r.map((v,q)=>(v+inn.at(-1)[k][q])/2))[Math.round(mix(out[0].length-1,0,t))]).slice(1)],.0095,.0095,{sides:hero?6:4,c:[.035,.037,.042],m:gloss,up:[1,0,0]});
   });
   // One long wiper standing in the middle of the screen.
   if(hi){const p=[.02,.35,.70].map(t=>{const q=screen(0,t,0);return [q[0],q[1]+.012,q[2]-.006];});g.tube(p,.0065,.0065,{sides:4,c:ink,m:satin,up:[1,0,0]});}
  }
  // The two outlets in one bright surround, plate, and what hangs below.
  if(!far){
   const R=(k,l)=>range(hero?28:close?18:10,t=>{const q=t*2*Math.PI,cx=Math.cos(q),sy=Math.sin(q);return stern(.205*k*Math.sign(cx)*Math.abs(cx)**.80,.548+.058*(k>.9?k:k*.92)*Math.sign(sy)*Math.abs(sy)**.62,l);});
   if(hi)g.tube(R(.92,.030),.012,.012,{sides:close?8:4,c:[.70,.71,.73],m:METAL,up:[0,0,1]});
   const inner=R(.90,.024),mid=stern(0,.548,.022);grid(g,inner.map(p=>[p,mid]),deep,grille);
   grid(g,[-.013,.013].map(x=>[.500,.596].map(y=>stern(x,y,.034))),[.70,.71,.73],METAL,true);
   tag(ctx,.408,stern(0,.408,.020)[2],1,'CHASE',[.018,.019,.022],[.80,.38,.03],.310,.100);
  }
  ctx.frame=g.i.length;
  if(!far){box(0,.100,2.30,1.50,.018,2.20,ink,satin);if(hi)box(0,.150,4.44,.90,.020,.34,ink,satin);}
  // An orange nut on each hub.
  twin(()=>{for(const k of [0,1])turning(ctx,k,1,()=>g.lathe([(k?G.trackR:G.trackF)/2+(k?G.wR:G.wF)/2-(k?.030:.034),k?G.rR:G.rF,k?G.zr:G.zf],[[.036,-.012],[.036,.010],[.026,.020],[.0005,.022]],{segs:hero?18:close?12:hi?7:5,c:orange,m:enamel}));});
  // White ticks round the tyres, broken seven times.
  if(hi)for(const k of [0,1])twin(()=>turning(ctx,k,1,()=>{
   const X=(k?G.trackR:G.trackF)/2+(k?G.wR:G.wF)/2,r=k?G.rR:G.rF,z=k?G.zr:G.zf,N=7,p=2*Math.PI/N;
   for(let j=0;j<N;j++)grid(g,range(hero?8:close?3:1,t=>{const q=(j+mix(.05,.93,t))*p;return [[r-.066,.0045],[r-.045,.0060],[r-.024,.0040]].map(([v,l])=>[X+l,r+v*Math.cos(q),z+v*Math.sin(q)]);}),white,seal);
  }));
 },
 };
}

export function openers25j(kit,{doors}){
 return {
 // Doors that step out from the car and turn up on end about a pin low down in the wing.
 jesko(ctx,parts){
  doors(ctx,parts,{seam:[[1.560,.800],[1.532,.700],[1.545,.480],[1.610,.320],[1.700,.284],[2.300,.300],[2.480,.340],[2.590,.480],[2.660,.660],[2.720,.830]],
   post:1.600,shelf:.34,hinge:[12,.900,.470,1.780],wide:[.330,.760],mirror:[.74,.78,1.60,1.92],
   tub:{w:.70,y0:.150,d0:1.36,d1:2.72,cushion:.15,tunnel:.16,ty:.22,rug:[.020,.020,.023]}});
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES25J,wheels:WHEELS25J,features:features25j,openers:openers25j};
