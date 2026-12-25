// The fastback saloon with its engine behind, turned out for the drag strip: one half of a pair of 2010, in the form of road10o.js: a
// short round nose with one lamp a side, a chopped roof that falls to the tail, a wing on two side plates, small wheels before big
// ones, a tank and bottles under the front lid. From photographs of the casting in this and two other liveries and published
// dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.500,.610,unit(d/1.0)),LID=1.130,L0=4.050;
const SEAM=[[1.290,.850],[1.268,.700],[1.262,.230],[1.290,.196],[2.300,.196],[2.328,.226],[2.334,.560],[2.330,.905]];
const HEM=[[0,.215],[.30,.165],[.60,.150],[1.2,.150],[2.6,.180],[3.55,.235],[4.05,.285]];
const along=(rows,d)=>{for(let k=1;k<rows.length;k++)if(d<=rows[k][0]){const [a,p]=rows[k-1],[b,q]=rows[k];return mix(p,q,unit((d-a)/(b-a)));}return rows[rows.length-1][1];};
// The wing on the tail: how high its board stands at a distance from the nose.
const WING=[3.560,4.330],wingAt=d=>mix(.985,1.110,unit((d-WING[0])/(WING[1]-WING[0])));

export const SHAPES10S={
 vwfast:{
  thin:true,front:.780,length:L0,fairing:.10,crisp:.014,clearance:.040,ownDoors:true,eye:.04,
  shoulder:[.090,.075],sill:.180,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.30),b=1-smooth((L0-d)/.30);return [.090-.030*e-.020*b,.075-.020*e-.016*b];},
  arches:[[.334,-.040,0,1],[.396,-.090,0,1]],
  body:[[0,.640,.628,.716],[.05,.682,.664,.734],[.20,.732,.712,.758],[.50,.780,.760,.782],[.80,.812,.792,.796],[1.10,.850,.826,.802],[1.30,.876,.850,.804],[1.70,.890,.878,.806],[2.20,.904,.904,.808],[2.80,.930,.930,.812],[3.30,.958,.948,.816],[3.60,.954,.944,.814],[3.85,.940,.930,.802],[4.00,.920,.910,.790],[L0,.900,.892,.780]],
  nose:[[.215,.150],[.290,.070],[.370,.026],[.460,.004],[.540,0],[.620,.018],[.680,.050]],
  tail:[[.285,.090],[.380,.040],[.500,.010],[.620,0],[.760,.006],[.880,.026]],
  sweep:[.120,.060],
  roof:[[1.300,1.000],[1.400,1.112],[1.500,1.202],[1.600,1.258],[1.760,1.290],[2.000,1.306],[2.300,1.310],[2.560,1.302],[2.800,1.276],[3.020,1.226],[3.220,1.152],[3.400,1.066],[3.520,1.004]],pull:.060,
  cabin:{a:1.230,b:1.600,c:3.000,d:3.570,base:.665,roof:.520,door:2.330,quarter:3.230,drop:.800,crown:.034,round:.090,blend:.24,margin:[.920,.760],trim:.010,header:.070,own:true,frit:.900},
  columns:10,seat:2.02,trimming:['#1c1d20','#101114'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // a rounded lid between two wings that stand a little proud of it toward the lamps
   const on=smooth((d-.05)/.2)*(1-smooth((d-1.15)/.12));
   return yc+(yh-yc)*f*f-on*.012*bump(x-.560,.055)+on*.006*(1-smooth((x-.10)/.14));
  },
  sideWidth(d,y,{w,t,top,axles}){
   // plain flanks with a rounded edge along the belt, swelling round each wheel, the foot drawn in
   let o=0;axles.forEach(([a,r],k)=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,(k?.010:.008)*smooth((.110-q)/.095)*smooth((top-.010-y)/.22));});
   return w-.006-.024*unit((y-.70)/(top-.70))**1.8+.006*bump(y-.715,.035)-.048*smooth((.42-y)/.22)+o;
  },
  hem:(d,open)=>Math.max(open,along(HEM,d)),floor:d=>along(HEM,d)+.004,
 },
};
export const WHEELS10S={
 // five plated spokes; the front pair small and narrow
 vwfast:{polished:true,count:5,width:.0400,lip:.028,twist:0,dish:.040,taper:[.80,.95,1.15,1.45],caliper:'#1c1d20',cap:'#c9ccd0',
  front:{polished:true,count:5,width:.0320,lip:.020,twist:0,dish:.018,taper:[.80,.95,1.15,1.45],caliper:'#1c1d20',cap:'#c9ccd0'}},
};

export function features10s(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02],red10=[.62,.018,.014],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 return {
 vwfast(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?20:close?14:hi?10:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?24:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // A plated band round an opening whose edge is a line of [x, y, half width of the band].
  const loop=(f,pts,h,flip)=>{const m=pts.length-1,o=pts.map(([x,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(m,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[1]-a[1])/s,-(b[0]-a[0])/s];});
   const sec=close?[[-1,-.006],[-.94,.55*h],[-.62,.92*h],[0,h],[.62,.92*h],[.94,.55*h],[1,-.006]]:hi?[[-1,-.006],[-.75,.85*h],[.75,.85*h],[1,-.006]]:[[-1,0],[0,h],[1,0]];
   grid(g,pts.map(([x,y,w],i)=>sec.map(([k,l])=>f(Math.max(0,x+o[i][0]*w*k),y+o[i][1]*w*k,l))),...chrome,flip);};
  const T0=([x,y,d])=>drum([x,y,d],'x',[[.010,-.001],[.010,.002],[.006,.005],[.0005,.006]],...chrome,close?8:5);
  twin(()=>{
   // ---- nose: one round lamp a side in a deep ring, a slim bar between them, a black dam with a mouth in it ----
   blob(prow,[[-.02,.236,.470],[.400,.236,.470],[.620,.250,.462],[.716,.290,.430]],ink,gloss,.004,{n:n+2,across:6,r0:0,r1:.030,rim:!hi?null:[.008,...chrome,.010]});
   if(hi)blob(prow,[[-.02,.300,.410],[.330,.300,.410],[.380,.320,.390]],deep,grille,.014,{n:close?10:5,across:4,r0:0,r1:.020,rim:[.006,coal,satin,.022]});
   if(close)for(let j=0;j<5;j++){const y=.318+j*.0185;line(prow,range(6,t=>[t*.345,y]),.0032,[.34,.35,.37],METAL,.020);}
   if(hi)disc(prow,.520,.352,.014,[[.050,.042,.008,...chrome],[.042,.0005,.010,[.86,.78,.40],LENS]]);
   disc(prow,.590,.566,.012,!hi?[[.082,.0005,.006,clear,LENS]]:close?[[.098,.090,.000,red10,PAINT],[.090,.082,.012,red10,PAINT],[.082,.074,.018,...chrome],[.074,.036,.010,clear,LENS],[.036,.0005,.018,clear,LENS]]:[[.094,.078,.010,red10,PAINT],[.078,.0005,.012,clear,LENS]]);
   if(hi)line(prow,range(close?10:4,t=>[t*.460,.560]),.0060,...chrome,.006);
   // ---- tail: a black panel with a tall lamp at each end, slots for the engine, a parachute pack between two pipes ----
   blob(stern,[[-.02,.330,.826],[.600,.336,.824],[.740,.350,.806],[.772,.400,.760]],ink,gloss,.004,{n:n+2,across:7,r0:0,r1:.030,rim:!hi?null:[.006,...chrome,.008]});
   blob(stern,[[.590,.580,.740],[.606,.566,.754],[.668,.566,.754],[.684,.580,.740]],ruby,LIGHT,.012,{n:close?7:4,across:close?6:3,r0:.016,r1:.016,rim:!hi?null:[.006,...chrome,.018]});
   if(hi)for(let j=0;j<(close?9:4);j++){const x=.060+j*(close?.050:.110);line(stern,[[x,.700],[x,.780]],.0100,deep,seal,.008);}
   // ---- the roof's side: a bright line round each pane, the post between them in the body's colour ----
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.070,B=d=>.930+.030*smooth((d-2.4)/.8);
    const R=d=>Math.min(T(d),mix(B(d)-.02,rail(d)[1],.30+.70*Math.sqrt(1-(1-unit((3.230-d)/.80))**2)));
    if(hi){line(P,[[1.440,B(1.44)],[1.520,1.060],[1.610,T(1.61)-.012],[1.690,T(1.69)],...range(close?5:3,t=>{const d=mix(1.78,2.250,t);return [d,T(d)];}),[2.272,T(2.27)-.02],[2.272,B(2.27)+.006],[2.250,B(2.25)],[1.900,B(1.9)],[1.440,B(1.44)]],.0080,...chrome,.007);
     line(P,[[2.390,B(2.39)],[2.390,T(2.39)-.02],[2.410,T(2.41)],...range(close?9:4,t=>{const d=mix(2.48,3.170,t);return [d,R(d)];}),[3.200,1.020],[3.206,B(3.2)],[2.800,B(2.8)],[2.390,B(2.39)]],.0080,...chrome,.007);}
    grid(g,range(hi?5:3,t=>range(2,u=>P(2.331+(u-.5)*.092,mix(B(2.33)-.01,T(2.33)+.01,t),.005))),paint,PAINT,true);}
   // ---- the wing: a side plate from the deck, a board across with an edge that turns up, a bright strip behind ----
   {const Q=.690,foot=d=>bonnet(d,Math.min(.700,Q))[1]-.006,ds=range(hi?8:4,t=>mix(WING[0]-.060,L0-.040,t));
    const low=d=>d<L0-.040?foot(d):mix(foot(L0-.040),wingAt(d)-.050,unit((d-L0+.040)/(WING[1]-L0+.040))),D=range(hi?12:5,t=>mix(WING[0]-.060,WING[1],t));
    const hiAt=d=>Math.max(low(d)+.002,mix(foot(d),wingAt(d)+.022,smooth((d-WING[0]+.060)/.16)));
    for(const [x,f] of [[Q+.018,true],[Q-.010,false]])grid(g,D.map(d=>[[x,low(d),dz(d)],[x,hiAt(d),dz(d)]]),paint,PAINT,f);
    grid(g,D.map(d=>[[Q+.018,hiAt(d),dz(d)],[Q-.010,hiAt(d),dz(d)]]),paint,PAINT,true);grid(g,D.map(d=>[[Q-.010,low(d),dz(d)],[Q+.018,low(d),dz(d)]]),paint,PAINT,true);
    grid(g,[[Q-.010],[Q+.018]].map(([x])=>[[x,low(WING[1]),dz(WING[1])],[x,hiAt(WING[1]),dz(WING[1])]]),paint,PAINT);
    const X=range(close?6:3,t=>t*(Q-.008)),R=range(close?6:3,t=>mix(WING[0]+.030,WING[1],t));
    grid(g,R.map(d=>X.map(x=>[x,wingAt(d),dz(d)])),ink,gloss,true);grid(g,R.map(d=>X.map(x=>[x,wingAt(d)-.022,dz(d)])),paint,PAINT);
    grid(g,[-.022,.020].map(y=>X.map(x=>[x,wingAt(WING[1])+y,dz(WING[1])+.004])),paint,PAINT);grid(g,[0,.020].map(y=>X.map(x=>[x,wingAt(WING[1]-.02)+y,dz(WING[1])-.022])),paint,PAINT,true);grid(g,[-.022,.004].map(q=>X.map(x=>[x,wingAt(WING[1])+.020,dz(WING[1])+q])),paint,PAINT);
    grid(g,[-.022,0].map(y=>X.map(x=>[x,wingAt(R[0])+y,dz(R[0])])),paint,PAINT,true);
    if(hi)for(let j=0;j<(close?6:3);j++){const d=mix(3.74,4.25,j/(close?5:2)),y=wingAt(d)-.004;T0([Q+.018,y,d]);}}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- bonnet: the lid's shut line, slots at the cowl, a handle at its front edge, wipers ----
   line(bonnet,[...(hi?[[.100,0],[.100,.420]]:[]),...range(close?10:hi?8:4,t=>{const d=mix(.128,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.560],[LID+.004,0]],.0060,deep,seal,.004);
   if(hi)for(let j=0;j<(close?11:6);j++){const x=.030+j*(close?.0440:.088);line(bonnet,[[1.162,x],[1.200,x]],.0070,deep,seal,.003);}
   if(close)rod([[.22,.892,1.210],[.28,.940,1.290],[.05,.985,1.350]],.0050,ink,satin,5);
   // ---- flank: door, handle, a bright strip along the sill, lamps at the ends ----
   if(hi)line(side,dense(SEAM,close?.10:.2),.0046,shut,seal,.004);
   if(hi)blob(side,[[2.170,.836,.852],[2.182,.832,.856],[2.280,.832,.856],[2.292,.836,.852]],...chrome,.014,{n:8,across:3,r0:.010,r1:.010});
   if(hi)line(side,[[1.180,.196],[1.9,.198],[2.660,.206]],.0080,...chrome,.004);
   if(hi)blob(side,[[.300,.560,.584],[.310,.556,.588],[.380,.556,.588],[.390,.560,.584]],amber,LENS,.008,{n:6,across:2,r0:.006,r1:.006,rim:[.0040,...chrome,.010]});
   if(hi){rod([[.690,.900,1.440],[.760,.915,1.425],[.820,.930,1.415]],.008,...chrome);g.loft([[-.045,.30],[-.030,.78],[.010,1],[.020,.96]].map(([v,k])=>({z:dz(1.405+v),x:.830,w:.100*k,top:.946+.040*k,bot:.946-.040*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   // ---- behind: a pipe a side out of the engine bay, an arm with a little wheel to keep the nose down ----
   drum([.420,.330,4.060],'z',[[.0005,-.30],[.038,-.30],[.044,.12],[.038,.124],[.034,.06],[.0005,.05]],...chrome,close?18:9);
   if(hi){rod([[.250,.250,3.550],[.250,.150,4.180]],.016,...chrome,close?10:6);rod([[.250,.400,3.700],[.250,.156,4.150]],.011,...chrome,close?8:5);
    drum([.250,.075,4.190],'x',[[.0005,-.026],[.040,-.026],[.074,-.020],[.074,.020],[.040,.026],[.0005,.026]],coal,satin,close?20:10);if(close)drum([.250,.075,4.190],'x',[[.0005,-.028],[.036,-.028],[.036,.028],[.0005,.028]],...chrome,16);}
  });
  // the parachute in its pack, with a ring to pull
  if(!far){const z=stern(0,.50,0)[2]-G.z0;box(0,.590,z+.075,.250,.180,.150,ink,satin);if(hi){for(const y of [.535,.645])box(0,y,z+.078,.260,.020,.158,red10,satin);rod([[0,.590,z+.150],[0,.590,z+.175]],.010,...chrome,8);}
   box(0,.196,2.000,1.10,.028,2.10,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.58,r,d],[.58,r,d]],.030,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.022,.0010],[R-.024,.0060],[R-.034,.0060],[R-.036,.0010]],[.72,.016,.020],enamel);}
  if(hero)tag(ctx,.420,stern(0,.420,.010)[2],1,'VENTO 65',[.012,.012,.013],[.86,.86,.84],.240,.070);
 },
 };
}

export function openers10s(kit,api){
 return {
 // The front lid turns up at the cowl. The engine is behind, so what lies here is a drum of fuel, two bottles, a battery and pumps.
 vwfast(ctx,parts){
  const {C,CHROME,steel,red,rubber,enamel,range,grid,pair}=kit,{lid,tools,moving}=api;
  const {g,dz,bonnet,paint,PAINT}=ctx,hinge=[7,0,.846,LID],body=paint.map(v=>v*.62),satin=C(.42,.1,.35),ink=[.012,.013,.015],chrome=[steel,CHROME],X=d=>EDGE(d)+.010;
  const at=(d,x)=>[x,bonnet(d,x)[2]-ctx.G.z0];
  lid(ctx,parts,{carry:([x,y,d])=>d<.10&&Math.abs(x)<.44&&y>9,outline:[at(.112,0),at(.112,.30),at(.112,.44),...range(7,t=>{const d=mix(.140,LID-.03,t);return [X(d),d];}),[.540,LID],[0,LID+.004]],hinge,floor:.30,narrow:.60,from:.130,lining:[body,PAINT],
   ribs:[[.018,[[.05,.22],[.36,.24],[.42,.32],[.44,.92],[.38,1.00],[.05,1.01]]],[.014,[[.08,.32],[.38,.94]]],[.014,[[.38,.32],[.08,.94]]]]});
  moving(ctx,hinge,()=>pair(g,()=>tools(ctx).box(.420,.812,LID-.150,.028,.05,.13,paint,PAINT)));
  const T=tools(ctx);
  // the walls of the well, turned in under the wings
  pair(g,()=>grid(g,range(9,t=>{const d=mix(.16,LID-.06,t),x=X(d)-.004,y=bonnet(d,x)[1];return [[x,y-.016],[x-.020,y-.050],[x-.040,y-.150],[x-.060,.360]].map(([p,v])=>[p,v,dz(d)]);}),body,enamel,true));
  // the drum of fuel in its straps, with a cap, a gauge and a pipe across the front
  T.drum([0,.560,.560],'x',[[.0005,-.260],[.090,-.256],[.120,-.236],[.126,-.210],[.126,.210],[.120,.236],[.090,.256],[.0005,.260]],...chrome,40);
  for(const x of [-.150,.150])T.drum([x,.560,.560],'x',[[.128,-.018],[.133,-.016],[.133,.016],[.128,.018]],ink,satin,40);
  T.cap(0,.686,.560,.046,...chrome);T.cap(0,.702,.560,.030,red,enamel);
  // two bottles laid side by side with their valves forward, a clamp round each
  pair(g,()=>{T.drum([.150,.520,.860],'z',[[.0005,-.215],[.020,-.214],[.024,-.180],[.058,-.150],[.074,-.110],[.074,.150],[.060,.176],[.0005,.186]],[.03,.13,.48],enamel,28);
   for(const d of [-.060,.080])T.drum([.150,.520,.860+d],'z',[[.076,-.012],[.081,-.010],[.081,.010],[.076,.012]],...chrome,28);T.drum([.150,.520,.640],'y',[[.0005,-.02],[.020,-.02],[.020,.036],[.0005,.038]],...chrome,12);
   T.pipe([[.150,.560,.640],[.200,.640,.600],[.300,.610,.660],[.340,.520,.900],[.340,.440,1.040]],.009,...chrome,8);
   T.rod([[.420,.700,.260],[.460,.740,1.020]],.013,...chrome,10);});
  // battery, pump and filter, lines, a cross-brace behind
  T.box(.360,.480,.360,.170,.160,.200,ink,satin);for(const d of [.300,.420])T.cap(.360,.566,d,.013,d<.36?red:ink,enamel);
  T.drum([-.350,.500,.360],'z',[[.0005,-.090],[.044,-.086],[.050,-.060],[.050,.060],[.044,.086],[.0005,.090]],red,enamel,24);T.drum([-.350,.500,.500],'z',[[.0005,-.050],[.034,-.048],[.034,.048],[.0005,.050]],...chrome,20);
  T.pipe([[-.350,.520,.270],[-.250,.620,.230],[0,.650,.250],[.100,.640,.420]],.012,ink,rubber,10);T.pipe([[-.350,.500,.550],[-.400,.440,.720],[-.380,.420,1.040]],.012,red,rubber,10);
  T.box(0,.360,.620,.900,.020,.960,body,enamel);T.box(0,.580,LID-.110,.980,.360,.016,body,enamel);T.rod([[-.440,.735,1.000],[.440,.735,1.000]],.015,...chrome,12);
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES10S,wheels:WHEELS10S,features:features10s,openers:openers10s};
