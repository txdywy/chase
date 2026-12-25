// The Italian-dressed coupe on the people's running gear, turned into a drag car: a convention car of 2008, in the form of road10s.js: two
// round lamps in tall front wings, a chopped roof, hips that stand above the tail, a red spine from the roof to a board on two struts, a
// tank and bottles under the front lid. From photographs of the casting and published dimensions; no scans, meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.460,.580,unit(d/1.0)),LID=1.180,L0=4.080;
const SEAM=[[1.390,.810],[1.360,.690],[1.350,.190],[1.376,.160],[2.330,.160],[2.360,.190],[2.372,.560],[2.390,.835]];
const HEM=[[0,.170],[.30,.140],[.60,.130],[1.2,.130],[2.6,.140],[3.55,.190],[4.08,.260]];
const along=(rows,d)=>{for(let k=1;k<rows.length;k++)if(d<=rows[k][0]){const [a,p]=rows[k-1],[b,q]=rows[k];return mix(p,q,unit((d-a)/(b-a)));}return rows[rows.length-1][1];};
const ROOF=[[1.340,.920],[1.450,1.020],[1.560,1.108],[1.680,1.172],[1.850,1.214],[2.050,1.230],[2.300,1.220],[2.550,1.172],[2.800,1.088],[3.050,.988],[3.250,.912],[3.400,.862]];

export const SHAPES08L={
 ghia:{
  thin:true,front:.700,length:L0,fairing:.10,crisp:.014,clearance:.036,ownDoors:true,eye:.04,
  shoulder:[.125,.095],sill:.150,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.30),b=1-smooth((L0-d)/.30);return [.125-.040*e-.030*b,.095-.030*e-.036*b];},
  arches:[[.362,-.010,0,1],[.390,-.080,0,1]],
  body:[[0,.586,.606,.690],[.05,.632,.664,.738],[.20,.690,.740,.792],[.45,.734,.796,.826],[.75,.770,.816,.838],[1.05,.800,.806,.818],[1.30,.830,.810,.804],[1.70,.842,.822,.800],[2.20,.848,.834,.808],[2.55,.846,.862,.834],[2.85,.832,.888,.866],[3.15,.814,.892,.882],[3.50,.790,.872,.876],[3.80,.756,.828,.852],[4.00,.722,.782,.820],[L0,.700,.752,.800]],
  nose:[[.180,.120],[.260,.070],[.360,.026],[.460,.004],[.540,0],[.600,.014],[.660,.044]],
  tail:[[.265,.110],[.360,.054],[.480,.018],[.600,0],[.700,.006],[.780,.026]],
  sweep:[.120,.060],
  roof:ROOF,pull:.060,
  cabin:{a:1.280,b:1.690,c:2.780,d:3.440,base:.655,roof:.490,door:2.380,quarter:2.680,drop:.700,crown:.034,round:.100,blend:.24,margin:[.920,.740],trim:.010,header:.070,own:true,frit:.880},
  columns:10,seat:2.12,trimming:['#7c1018','#520810'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // behind, the deck lies low between the hips; ahead, a pointed ridge falls to the nose between two high wings
   const back=smooth((d-2.50)/.50),on=smooth((d-.05)/.2)*(1-smooth((d-LID-.02)/.12));
   return yc+(yh-yc)*mix(f*f*f,f**6,back)+on*.014*(1-smooth((x-.05)/mix(.10,.30,unit(d/1.1))));
  },
  sideWidth(d,y,{w,t,top,axles}){
   // a round crest along the wings, the foot drawn in, the hip full over the rear wheel, a hollow ahead of it
   let o=0;axles.forEach(([a,r],k)=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,(k?.016:.012)*smooth((.110-q)/.095)*smooth((top-.010-y)/.22));});
   return w-.006-.040*unit((y-.62)/(top-.62))**2-.050*smooth((.38-y)/.22)-.018*bump(d-2.46,.16)*bump(y-.52,.20)+o;
  },
  hem:(d,open)=>Math.max(open,along(HEM,d)),floor:d=>along(HEM,d)+.004,
 },
};
export const WHEELS08L={
 // five plated spokes; the front pair small and narrow
 ghia:{polished:true,count:5,width:.0460,lip:.030,twist:0,dish:.036,taper:[.95,1.0,1.10,1.25],caliper:'#1c1d20',cap:'#c9ccd0',
  front:{polished:true,count:5,width:.0400,lip:.024,twist:0,dish:.020,taper:[.95,1.0,1.10,1.25],caliper:'#1c1d20',cap:'#c9ccd0'}},
};

export function features08l(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02],maroon=[.30,.010,.018],white=[.80,.80,.77],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 return {
 ghia(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?20:close?14:hi?10:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?24:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // A plated band round an opening whose edge is a line of [x, y, half width of the band].
  const loop=(f,pts,h,flip)=>{const m=pts.length-1,o=pts.map(([x,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(m,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[1]-a[1])/s,-(b[0]-a[0])/s];});
   const sec=close?[[-1,-.006],[-.94,.55*h],[-.62,.92*h],[0,h],[.62,.92*h],[.94,.55*h],[1,-.006]]:hi?[[-1,-.006],[-.75,.85*h],[.75,.85*h],[1,-.006]]:[[-1,0],[0,h],[1,0]];
   grid(g,pts.map(([x,y,w],i)=>sec.map(([k,l])=>f(Math.max(0,x+o[i][0]*w*k),y+o[i][1]*w*k,l))),...chrome,flip);};
  const T0=([x,y,d])=>drum([x,y,d],'x',[[.010,-.001],[.010,.002],[.006,.005],[.0005,.006]],...chrome,close?8:5);
  twin(()=>{
   // ---- nose: one round lamp a side on a painted stalk, a narrow mouth each side of the middle, a bare metal lip on the ground ----
   if(hi)blob(prow,[[.200,.400,.450],[.220,.388,.462],[.360,.396,.470],[.400,.412,.462]],deep,grille,.003,{n:close?8:4,across:3,r0:.018,r1:.022,rim:[.0065,...chrome,.012]});
   if(close)for(const y of [.412,.430,.448])line(prow,[[.212,y],[.385,y+.008]],.0032,[.55,.56,.58],METAL,.010);
   disc(prow,.560,.560,.012,!hi?[[.088,.0005,.010,clear,LENS]]:close?[[.112,.096,.000,paint,PAINT],[.096,.086,.022,...chrome],[.086,.046,.016,clear,LENS],[.046,.0005,.028,clear,LENS]]:[[.106,.088,.012,...chrome],[.088,.0005,.018,clear,LENS]]);
   if(hi)disc(prow,.560,.392,.006,[[.034,.026,.008,...chrome],[.026,.0005,.010,amber,LENS]]);
   // ---- tail: a lamp in each wing, slots under the spine, a dark cut below ----
   blob(stern,[[.600,.500,.640],[.614,.486,.654],[.676,.488,.650],[.692,.504,.632]],ruby,LIGHT,.012,{n:close?7:4,across:close?7:3,r0:.026,r1:.026,rim:!hi?null:[.007,...chrome,.018]});
   blob(stern,[[-.02,.290,.396],[.520,.294,.396],[.600,.312,.384]],ink,satin,.004,{n:n,across:4,r0:0,r1:.024});
   // ---- the roof's side: a bright line round each pane, the post between them in the body's colour ----
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.056,B=d=>.880+.016*smooth((d-2.2)/.5);
    const R=d=>Math.min(T(d),mix(B(d),T(2.30),Math.sqrt(Math.max(0,1-(1-unit((2.700-d)/.42))**2))));
    if(hi)line(P,[[1.530,B(1.53)],[1.600,1.000],[1.680,T(1.68)-.020],[1.760,T(1.76)],...range(close?8:3,t=>{const d=mix(1.84,2.32,t);return [d,T(d)];}),...range(close?10:4,t=>{const d=mix(2.36,2.700,Math.sin(t*Math.PI/2));return [d,R(d)];}),[2.690,B(2.69)-.004],[2.500,B(2.5)-.008],[2.200,B(2.2)-.006],[1.530,B(1.53)]],.0095,...chrome,.007);
    if(hi)line(P,[[2.310,B(2.31)],[2.345,1.02],[2.390,T(2.39)-.012]],.0100,...chrome,.007);}
   // ---- the red spine: a raised band down the roof that spreads over the tail and drops down its end ----
   {const HW=[[1.700,.175],[2.300,.200],[2.750,.225],[3.000,.300],[3.200,.400],[3.420,.440],[3.800,.420],[4.060,.400]],Y=d=>d<3.30?along(ROOF,d):mix(along(ROOF,Math.min(d,3.40)),bonnet(Math.min(d,L0-.03),0)[1],smooth((d-3.30)/.12));
    const skin=(d,u)=>{const w=along(HW,d);return [u*w,Y(d)+.030+.034*(1-smooth((d-2.75)/.45))-.020*u*u-.040*smooth((u-.86)/.14)-(d<3.2?.030*(u*w/.45)**2:0),dz(d)];},ds=[1.700,1.712,...range(hero?34:close?22:hi?11:5,t=>mix(1.74,4.060,t))],us=hi?[0,.3,.6,.80,.88,.94,1]:[0,.6,1];
    grid(g,ds.map(d=>us.map(u=>{const p=skin(d,u);if(d<1.706)p[1]-=.030;return p;})),maroon,gloss,true);
    // (its skirt, down to the deck)
    grid(g,ds.map(d=>[skin(d,1),[skin(d,1)[0]+.006,skin(d,1)[1]-(d>3?.090:.052),dz(d)]]),maroon,gloss,true);
    // the end that turns down the tail
    grid(g,range(hi?8:3,t=>us.map(u=>{const p=skin(4.060,u),y=mix(p[1],.440,t);return [u*mix(.400,.340,t),y,mix(p[2],stern(Math.min(.38,u*.36),Math.max(.46,Math.min(.66,y)),.020)[2],smooth(t/.35))];})),maroon,gloss,true);
    // slanted slots pressed into it
    if(hi)for(let j=0;j<(close?11:5);j++){const d=2.98+j*(close?.050:.11);g.tube([[.13,d],[.21,d+.030],[.29,d+.060]].map(([x,q])=>{const w=along(HW,q);const p=skin(q,Math.min(.8,x/w));return [p[0],p[1]+.002,p[2]];}),.0060,.0050,{sides:4,c:deep,m:seal});}
    // two struts and the board with its end plates
    const f=d=>.985+.10*(d-4.18)/.42;
    for(const x of [.200])for(const [a,s] of [[-.016,true],[.016,false]])grid(g,range(5,t=>[0,1].map(k=>[x+a,mix(.560,f(4.30)-.012,t),dz(mix(3.99,4.20,t)+k*mix(.13,.20,t))])),maroon,gloss,s);
    for(const k of [0,1])grid(g,range(5,t=>[-.016,.016].map(a=>[.200+a,mix(.560,f(4.30)-.012,t),dz(mix(3.99,4.20,t)+k*mix(.13,.20,t))])),maroon,gloss,k===0);
    const X=range(close?6:3,t=>t*.660),sec=hi?[[4.160,-.004],[4.175,.016],[4.260,.030],[4.420,.032],[4.560,.052],[4.590,.070],[4.592,.050],[4.420,.004],[4.260,-.006],[4.160,-.004]]:[[4.160,0],[4.30,.030],[4.590,.070],[4.40,0],[4.160,0]];
    grid(g,sec.map(([d,h])=>X.map(x=>[x,f(d)+h,dz(d)])),maroon,gloss,true);
    if(close)grid(g,[[4.470,.050],[4.480,.066],[4.590,.110],[4.592,.098],[4.480,.052],[4.470,.050]].map(([d,h])=>X.map(x=>[x,f(d)+h+.004,dz(d)])),maroon,gloss,true);
    const pl=[[4.130,-.070,.030],[4.150,-.090,.060],[4.330,-.100,.075],[4.540,-.050,.110],[4.612,-.010,.130]];
    for(const [x,s] of [[.660,false],[.682,true]])grid(g,pl.map(([d,a,b])=>[[x,f(d)+a,dz(d)],[x,f(d)+b,dz(d)]]),maroon,gloss,s);
    grid(g,pl.map(([d,,b])=>[[.660,f(d)+b,dz(d)],[.682,f(d)+b,dz(d)]]),maroon,gloss,false);grid(g,pl.map(([d,a])=>[[.660,f(d)+a,dz(d)],[.682,f(d)+a,dz(d)]]),maroon,gloss,true);
    for(const i of [0,4]){const [d,a,b]=pl[i];grid(g,[a,b].map(h=>[[.660,f(d)+h,dz(d)],[.682,f(d)+h,dz(d)]]),maroon,gloss,i===0);}}
   // ---- the bare metal along the ground: a lip under the nose, a running board a side ----
   grid(g,range(hi?14:5,t=>{const x=t*.735,p=prow(Math.min(x,.70),.190,.030);return [[x,.150],[x,.120],[x,.106]].map(([a,y],i)=>[a+(i===0?0:.006),y,p[2]+(i===0?.030:0)-.02+.05*smooth((x-.55)/.18)]);}),[.56,.57,.58],METAL);
   for(const [y,s] of [[.150,true],[.106,false]])grid(g,range(hi?14:5,t=>{const x=t*.741,p=prow(Math.min(x,.70),.190,.030);return [p[2]-.02+.05*smooth((x-.55)/.18),dz(.34)].map(q=>[x,y,q]);}),[.56,.57,.58],METAL,s);
   box(.735,.136,1.725,.130,.060,1.130,[.56,.57,.58],METAL);
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- bonnet: the lid's shut line, slots at the cowl, a handle at its front edge, wipers ----
   line(bonnet,[...(hi?[[.100,0],[.100,.420]]:[]),...range(close?10:hi?8:4,t=>{const d=mix(.128,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.540],[LID+.004,0]],.0060,deep,seal,.004);
   if(hi)for(let j=0;j<(close?11:6);j++){const x=.030+j*(close?.0440:.088);line(bonnet,[[1.212,x],[1.246,x]],.0070,deep,seal,.003);}
   if(close)rod([[.22,.858,1.290],[.28,.890,1.370],[.05,.930,1.420]],.0050,ink,satin,5);
   // ---- flank: door, handle, a bright strip along the sill, lamps at the ends ----
   if(hi)line(side,dense(SEAM,close?.10:.2),.0046,shut,seal,.004);
   if(hi)blob(side,[[2.220,.760,.780],[2.232,.756,.784],[2.316,.756,.784],[2.328,.760,.780]],...chrome,.014,{n:8,across:3,r0:.010,r1:.010});
   if(hi){rod([[.690,.850,1.500],[.760,.862,1.485],[.820,.880,1.475]],.008,...chrome);g.loft([[-.045,.30],[-.030,.78],[.010,1],[.020,.96]].map(([v,k])=>({z:dz(1.465+v),x:.830,w:.100*k,top:.896+.038*k,bot:.896-.038*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   // ---- behind: a pipe a side under the tail ----
   drum([.300,.300,4.080],'z',[[.0005,-.30],[.038,-.30],[.044,.09],[.038,.094],[.034,.04],[.0005,.03]],...chrome,close?18:9);
  });
  if(!far){
   box(0,.160,1.960,1.10,.028,2.00,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.58,r,d],[.58,r,d]],.030,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.104,.0010],[R-.106,.0060],[R-.114,.0060],[R-.116,.0010]],white,enamel);}
  if(hero)tag(ctx,.345,stern(0,.345,.010)[2],1,'KG 65',[.012,.012,.013],[.86,.86,.84],.240,.070);
 },
 };
}

export function openers08l(kit,api){
 return {
 // The front lid turns up at the cowl. The engine is behind, so what lies here is a drum of fuel, two bottles, a battery and pumps.
 ghia(ctx,parts){
  const {C,CHROME,steel,red,rubber,enamel,range,grid,pair}=kit,{lid,tools,moving}=api;
  const {g,dz,bonnet,paint,PAINT}=ctx,hinge=[7,0,.820,LID],body=paint.map(v=>v*.62),satin=C(.42,.1,.35),ink=[.012,.013,.015],chrome=[steel,CHROME],X=d=>EDGE(d)+.010;
  const at=(d,x)=>[x,bonnet(d,x)[2]-ctx.G.z0];
  lid(ctx,parts,{carry:([x,y,d])=>d<.10&&Math.abs(x)<.40&&y>9,outline:[at(.112,0),at(.112,.28),at(.112,.40),...range(7,t=>{const d=mix(.140,LID-.03,t);return [X(d),d];}),[.520,LID],[0,LID+.004]],hinge,floor:.30,narrow:.60,from:.130,lining:[body,PAINT],
   ribs:[[.018,[[.05,.22],[.36,.24],[.42,.32],[.44,.92],[.38,1.00],[.05,1.01]]],[.014,[[.08,.32],[.38,.94]]],[.014,[[.38,.32],[.08,.94]]]]});
  moving(ctx,hinge,()=>pair(g,()=>tools(ctx).box(.400,.784,LID-.150,.028,.05,.13,paint,PAINT)));
  const T=tools(ctx);
  // the walls of the well, turned in under the wings
  pair(g,()=>grid(g,range(9,t=>{const d=mix(.16,LID-.06,t),x=X(d)-.004,y=bonnet(d,x)[1];return [[x,y-.016],[x-.020,y-.050],[x-.040,y-.150],[x-.060,.360]].map(([p,v])=>[p,v,dz(d)]);}),body,enamel,true));
  // the drum of fuel in its straps, with a cap, a gauge and a pipe across the front
  T.drum([0,.546,.560],'x',[[.0005,-.260],[.090,-.256],[.120,-.236],[.126,-.210],[.126,.210],[.120,.236],[.090,.256],[.0005,.260]],...chrome,40);
  for(const x of [-.150,.150])T.drum([x,.546,.560],'x',[[.128,-.018],[.133,-.016],[.133,.016],[.128,.018]],ink,satin,40);
  T.cap(0,.672,.560,.046,...chrome);T.cap(0,.686,.560,.030,red,enamel);
  // two bottles laid side by side with their valves forward, a clamp round each
  pair(g,()=>{T.drum([.150,.520,.860],'z',[[.0005,-.215],[.020,-.214],[.024,-.180],[.058,-.150],[.074,-.110],[.074,.150],[.060,.176],[.0005,.186]],[.03,.13,.48],enamel,28);
   for(const d of [-.060,.080])T.drum([.150,.520,.860+d],'z',[[.076,-.012],[.081,-.010],[.081,.010],[.076,.012]],...chrome,28);T.drum([.150,.520,.640],'y',[[.0005,-.02],[.020,-.02],[.020,.036],[.0005,.038]],...chrome,12);
   T.pipe([[.150,.560,.640],[.200,.640,.600],[.300,.610,.660],[.340,.520,.900],[.340,.440,1.040]],.009,...chrome,8);
   T.rod([[.420,.700,.260],[.460,.740,1.020]],.013,...chrome,10);});
  // battery, pump and filter, lines, a cross-brace behind
  T.box(.360,.480,.360,.170,.160,.200,ink,satin);for(const d of [.300,.420])T.cap(.360,.566,d,.013,d<.36?red:ink,enamel);
  T.drum([-.350,.500,.360],'z',[[.0005,-.090],[.044,-.086],[.050,-.060],[.050,.060],[.044,.086],[.0005,.090]],red,enamel,24);T.drum([-.350,.500,.500],'z',[[.0005,-.050],[.034,-.048],[.034,.048],[.0005,.050]],...chrome,20);
  T.pipe([[-.350,.520,.270],[-.250,.620,.230],[0,.650,.250],[.100,.640,.420]],.012,ink,rubber,10);T.pipe([[-.350,.500,.550],[-.400,.440,.720],[-.380,.420,1.040]],.012,red,rubber,10);
  T.box(0,.360,.620,.900,.020,.960,body,enamel);T.box(0,.560,LID-.110,.900,.340,.016,body,enamel);T.rod([[-.420,.715,1.000],[.420,.715,1.000]],.015,...chrome,12);
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES08L,wheels:WHEELS08L,features:features08l,openers:openers08l};
