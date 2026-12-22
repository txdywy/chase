// Three more of the 2026 Red Line Club releases, in the form of road26.js: a track-only coupe with a
// carbon spine, an open sports prototype of 1969, and a crew-cab truck on tractor tyres dressed for
// Christmas. From the maker's photographs; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
// Through [x, y] knots: straight between them, or eased from knot to knot.
const poly=(pts,ease=t=>t)=>x=>{let i=1;while(i<pts.length-1&&pts[i][0]<x)i++;const [a,b]=[pts[i-1],pts[i]];return mix(a[1],b[1],ease(unit((x-a[0])/(b[0]-a[0]))));};
// Along a run of points, evenly by index, with the corners rounded (Catmull-Rom).
export const curve=(pts,n)=>Array.from({length:n+1},(_,i)=>{
 const t=i/n*(pts.length-1),k=Math.min(pts.length-2,Math.floor(t)),u=t-k,P=j=>pts[Math.max(0,Math.min(pts.length-1,j))];
 return P(k).map((_,q)=>{const [a,b,c,d]=[P(k-1)[q],P(k)[q],P(k+1)[q],P(k+2)[q]];return b+.5*u*(c-a+u*(2*a-5*b+4*c-d+u*(3*(b-c)+d-a)));});
});

// The coupe: the shoulder that carries the side glass on into the rear deck, and the line its sill leaves the doors on.
const LEAN=[[0,.04,.09,.15,.22,.30,.38,.47,.56,.65,.75,.85,.93,1],FINE[1]];

const SHOULDER=poly([[1.0,.785],[1.40,.802],[1.9,.850],[2.35,.915],[2.8,.938],[3.2,.925],[3.55,.885],[3.9,.820],[4.2,.768],[4.48,.735]],smooth),SKIRT=poly([[1.22,.205],[1.8,.270],[2.5,.345],[3.25,.400]]);
// The prototype's cockpit.
const TUB=[1.62,2.42],tub=d=>.520*Math.sqrt(Math.max(.14,1-(Math.max(0,1.86-d)/.29)**2));
// The truck: the light colour of the face comes down to a point.
const VEE=poly([[0,1.00],[.10,1.10],[.20,1.28],[.32,1.45],[.46,1.555],[.62,1.625],[.74,1.660]]);

export const SHAPES26F={
 // Wings that swell out of the nose and run back to a long tail; a narrow glasshouse set well forward.
 huayra:{
  front:.850,length:4.480,crown:-.060,columns:11,fairing:.14,crisp:.018,clearance:.032,ownDoors:true,
  shoulder:[.150,.105],sill:.090,flare:[0,.5,.6],sidewall:[.006,.020],
  shoulderAt:d=>{const e=smooth(d/.35);return [mix(.090,.150,e),mix(.055,.105,e)];},
  body:[[0,.400,.390,.70],[.06,.438,.448,.785],[.15,.482,.525,.860],[.40,.585,.700,.950],[.60,.660,.768,.980],[.85,.748,.802,.990],[1.10,.792,.796,.984],[1.4,.800,.782,.962],[2.0,.800,.782,.950],[2.5,.800,.800,.956],[2.9,.830,.835,.984],
   [3.3,.850,.865,1.0],[3.5,.845,.872,1.0],[3.75,.822,.850,.992],[4.0,.790,.808,.972],[4.25,.760,.762,.935],[4.40,.745,.742,.900],[4.48,.735,.728,.866]],
  nose:[[.100,.120],[.16,.072],[.25,.038],[.32,.010],[.355,0]],
  tail:[[.380,.060],[.45,.022],[.55,.002],[.64,0]],
  sweep:[.150,.055],
  roof:[[1.15,.905],[1.38,1.012],[1.60,1.092],[1.82,1.134],[2.05,0],[2.40,1.118],[2.70,1.056],[3.0,.985],[3.25,.932]],pull:.110,
  cabin:{a:.850,b:1.580,c:2.440,d:3.420,base:.700,roof:.500,door:2.230,quarter:2.440,crown:.035,round:.170,blend:.24,margin:[.935,.40],trim:.012,pillarless:true,closed:true,inset:.330,frit:.790,pull:[.330,.200,-.040,-.080]},
  seat:2.02,trimming:['#1b1c20','#7a1418',true],cuts:LEAN,
  bonnet(d,x,{yc,yh,t}){
   // ahead of the screen a flat centre between the wings; behind it the shoulder of the cabin
   const a=mix(yc,yh,smooth((t-.34)/.66))+.010*bump(x-.02,.05)*smooth((d-.05)/.2)-.012*bump(x-.34,.12)*smooth((d-.15)/.2);
   const b=mix(mix(yc,SHOULDER(d),smooth((x-.26)/.32)),yh,smooth((x-.670)/.17));
   return mix(a,b,smooth((d-.92)/.34));
  },
  sideWidth(d,y,{w,t,axles}){
   const mid=smooth((d-1.18)/.36)*(1-smooth((d-2.72)/.40));
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-(r+.032);o=Math.max(o,.014*bump(q-.020,.050));});
   return w+.006*Math.sin(Math.PI*Math.min(1,t*1.2))-mid*(.050*bump(y-.470,.17)+.012*bump(y-.700,.05))-.040*t**3*(1-.6*mid)+o;
  },
  hem:(d,open)=>Math.max(open,d>1.20&&d<3.27?SKIRT(d)-.030:0,mix(0,.105,smooth((.50-d)/.1)),mix(0,.380,unit((d-3.98)/.46))),floor:d=>mix(.080,.300,smooth((d-3.95)/.4)),
 },
 // Two tall pairs of wings with a trough between them, cut off square behind; a hole for two in the middle.
 p312:{
  front:.980,length:4.180,fairing:.15,crisp:.014,clearance:.040,ownDoors:true,valley:true,eye:.20,
  shoulder:[.20,.15],sill:.300,flare:[0,.5,.6],
  shoulderAt:d=>{const e=smooth(d/.40),m=smooth((d-1.36)/.3)*(1-smooth((d-2.42)/.3));return [mix(.060,mix(.215,.070,m),e)*mix(1,.45,smooth((d-3.75)/.4)),mix(.045,mix(.165,.055,m),e)*mix(1,.32,smooth((d-3.75)/.4))];},
  body:[[0,.264,.258,.800],[.08,.300,.312,.858],[.25,.355,.436,.915],[.45,.420,.565,.945],[.65,.480,.678,.960],[.85,.535,.768,.970],[1.10,.588,.818,.976],[1.35,.634,.770,.972],[1.58,.668,.716,.962],[2.0,.690,.706,.952],[2.42,.712,.720,.956],[2.60,.728,.752,.968],
   [2.85,.744,.808,.984],[3.10,.750,.858,.990],[3.30,.748,.878,.990],[3.60,.732,.862,.988],[3.90,.704,.800,.976],[4.08,.684,.728,.955],[4.180,.672,.676,.930]],
  nose:[[.105,.060],[.130,.032],[.165,.010],[.200,0]],
  tail:[[.270,.330],[.34,.215],[.42,.140],[.52,.075],[.600,.025],[.640,0]],
  sweep:[.130,.060],
  cabin:{open:{foot:[1.440,.505],top:[1.590,.490,.835],bow:.360,bare:true},a:1.440,b:1.80,c:2.42,d:2.43,base:.520,roof:.490,door:2.20,quarter:2.42,frit:.5},
  lid:{open:.140,start:TUB[0],end:TUB[1],half:tub,c:'#000000',m:[.8,0,0]},
  seat:2.28,trimming:['#7c0c10','#2a2c31',true],cuts:FINE,
  bonnet(d,x,{yc,yh,t}){return mix(yc,yh,smooth((t-.42)/.58));},
  sideWidth(d,y,{w,t,axles}){
   let o=0;axles.forEach(([a,r],k)=>{const q=Math.hypot(d-a,Math.max(0,y-r))-(r+.040);o=Math.max(o,.012*smooth((.10-q)/.10));});
   const mid=smooth((d-1.36)/.25)*(1-smooth((d-2.40)/.3));
   return w+.010*Math.sin(Math.PI*Math.min(1,t*1.15))-.060*t**2.6*(1-mid)-mid*(.050*t)+o;
  },
  hem:(d,open)=>open>.301?open:d<.70?.105:d>3.6?.270:.300,floor:d=>d>3.6?mix(.180,.330,smooth((d-3.7)/.4)):.110,
 },
 // A forward-control crew cab stood on tyres as tall as its doors.
 rockster:{
  front:.770,length:3.540,crown:-.408,columns:12,fairing:.10,crisp:.016,ownDoors:true,eye:.20,
  shoulder:[.030,.026],sill:.955,flare:[0,.5,.6],
  arches:[[.345,.440,0,1],[.345,.440,0,1]],
  body:[[0,1.735,1.728,.640],[.05,1.740,1.734,.680],[.20,1.745,1.740,.718],[.60,1.748,1.744,.736],[1.75,1.750,1.746,.742],[2.0,1.748,1.744,.742],[3.0,1.746,1.742,.742],[3.45,1.744,1.740,.738],[3.54,1.742,1.738,.732]],
  nose:[[1.000,.022],[1.10,.006],[1.22,0],[1.40,.014],[1.58,.052],[1.700,.092]],
  tail:[[.985,.020],[1.06,.004],[1.20,0],[1.70,.002]],
  sweep:[.200,.030],
  roof:[[.130,1.830],[.215,1.930],[.300,2.020],[.390,2.076],[.56,2.108],[.90,0],[1.40,2.108],[1.66,2.082],[1.760,2.030],[1.800,1.90]],pull:.040,
  cabin:{a:.075,b:.420,c:1.720,d:1.830,base:.712,roof:.606,door:1.170,quarter:1.700,crown:.034,round:.120,blend:.28,margin:[.935,.70],trim:.036,drop:.030,header:.105,paint:'#efece4',own:true,pillarless:true,frit:1.76,pull:[.150,.060,-.020,-.030]},
  lid:{open:1.360,start:2.000,end:3.440,half:()=>.650,c:'#000000',m:[.8,0,0]},
  seat:1.02,trimming:['#cfc9bb','#b01018',true],cuts:LEAN,
  bonnet:(d,x,{yc,yh,f})=>yc+(yh-yc)*f*f,
  sideWidth(d,y,{w,t}){
   // the pressed belt under the windows stands out over the panels
   return w-.006+.010*Math.sin(Math.PI*Math.min(1,t*1.1))-.010*t**4+.012*smooth((y-1.655)/.012);
  },
  floor:()=>.965,
 },
};
export const WHEELS26F={
 huayra:{count:10,width:.0088,lip:.012,twist:0,caliper:'#a01218',dish:.034,taper:[1.0,.95,1.0,1.5]},
 p312:{count:5,lip:.012,holes:[.118,.0225,1.45],caliper:'#33363a',dish:.030},
 rockster:{count:5,width:.044,lip:.020,twist:0,caliper:'#33363a',dish:.030,polished:true,hub:true,taper:[.95,1.05,1.75,2.35]},
};

// What several of these cars share: parts that turn with a wheel, plates, coil springs, tread blocks.
export function parts26(kit){
 const {METAL,RUBBER,grey,tyre,enamel,seal,range,grid}=kit,{letters}=clubTools(kit);
 const turning=({g,G},k,s,fn)=>{const v=g.n;fn();for(let i=v;i<g.n;i++){const o=i*17;g.v[o+13]=s*(k?G.trackR:G.trackF)/2;g.v[o+14]=k?G.rR:G.rF;g.v[o+15]=k?G.zr:G.zf;g.v[o+16]=k?1:2;}};
 // A ring let into the face of both tyres or rims of an axle: [radius, out from the tyre's side].
 const hoop=(ctx,k,profile,c,m,n)=>{if(!ctx.hi)return;const {g,G}=ctx,X=(k?G.trackR:G.trackF)/2,h=(k?G.wR:G.wF)/2;ctx.twin(()=>turning(ctx,k,1,()=>g.lathe([X,k?G.rR:G.rF,k?G.zr:G.zf],profile.map(([r,o])=>[r,h+o]),{segs:n||(ctx.hero?44:ctx.close?24:12),c,m})));};
 const branded=(ctx,k,text,r,h,arc,at=0)=>{
  const {g,G}=ctx,z=k?G.zr:G.zf,R=k?G.rR:G.rF,x=(k?G.trackR:G.trackF)/2+(k?G.wR:G.wF)/2;
  for(const s of [-1,1])turning(ctx,k,s,()=>letters(g,(u,y,l)=>{const a=at+u/r;return [s*(x+.0035+l),R+(r+y)*Math.cos(a),z-s*(r+y)*Math.sin(a)];},text,0,0,arc,h,[.86,.86,.83],seal,{lift:.002,pen:.20,gap:1.25}));
 };
 const tag=(ctx,y,z,f,text,c=[.02,.02,.022],t=[.86,.66,.05],w=.270,h=.118)=>{
  const {g}=ctx;g.box(0,y,z,w,h,.012,c,enamel);
  if(ctx.close)letters(g,(x,v,l)=>[x*f,y-.008+v,z+f*(.008+l)],text,0,0,w*.84,h*.50,t,enamel,{pen:.2,lift:.004});
 };
 const coil=({g,dz,hero},[x,y,d],h,r,turns,wire,c=grey,m=METAL)=>g.tube(range(turns*(hero?8:5),t=>[x+r*Math.cos(t*turns*2*Math.PI),y+h*t,dz(d)+r*Math.sin(t*turns*2*Math.PI)]),wire,wire,{sides:hero?5:3,c,m});
 // One block of a knobbly tread at angle a round a frame at(along the tread, across it, outwards).
 const block=(g,at,w,l,h,k=.82)=>{
  const f=[[-1,-1],[1,-1],[1,1],[-1,1]],b=f.map(([p,q])=>at(p*l/2,q*w/2,-.006)),t=f.map(([p,q])=>at(p*l/2*k,q*w/2*k,h));
  grid(g,[[t[0],t[1]],[t[3],t[2]]],tyre,RUBBER);f.forEach((_,i)=>{const j=(i+1)%4;grid(g,[[b[i],t[i]],[b[j],t[j]]],tyre,RUBBER);});
 };
 return {turning,hoop,branded,tag,coil,block};
}

export function features26f(kit){
 const {C,GLASS,LIGHT,LENS,CARBON,CHROME,METAL,RUBBER,black,dark,amber,grey,steel,red,glass,tyre,rubber,enamel,grille,seal,range,tint,grid,lin}=kit;
 const {letters,spin,turned,shop,stud}=clubTools(kit),{dense,ringOf}=forms26(kit),{turning,hoop,branded,tag,coil,block}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),bright=[.62,.65,.68],deep=[.004,.005,.007],ink=[.010,.011,.013],scarlet=[.42,.010,.012];
 const white=[.80,.79,.76],resin=C(.34,.03,.60),hide=C(.55,.03,.05),gold=[.62,.40,.05],brass=C(.30,.65,.4),weave=[.030,.032,.036];

 return {
 huayra(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,dz,band,line,twin,blob,prow,stern}=ctx,{rod,drum,box,lamp}=shop(ctx);
  const shut=tint(paint,.15),soft=tint(paint,.45),flat=(d,y,l)=>side(d,y,l),deck=(x,d,l)=>bonnet(d,x,l);
  const strip=(pts,rx,ry,c,m,n)=>g.tube(pts.map(([x,y,d])=>[x,y,dz(d)]),rx,ry,{sides:n||(hero?8:close?6:4),c,m,up:[0,1,0]});
  twin(()=>{
   // The mouth: one wide black opening under the beak, its floor running on as the splitter.
   blob(prow,[[-.02,.090,.338],[.40,.090,.326],[.66,.092,.300],[.840,.096,.232],[.900,.098,.190]],deep,grille,.004,{n:24,across:5,r0:0,r1:.016,rim:[.006,soft,PAINT,.005]});
   if(close)for(const y of [.170,.215,.260])band(front,0,.620-(y-.17)*.6,y,y+.006,ink,satin,.010,8);
   if(hi)band(front,.300,.308,.120,.320,ink,satin,.012,1);
   const plan=[[0,-.065],[.30,-.050],[.58,-.010],[.80,.070],[.930,.190],[.975,.340],[.982,.560]];
   const edge=curve(plan,far?4:hero?20:close?12:8);
   grid(g,edge.map(([x,d],i)=>{const a=edge[Math.max(0,i-1)],b=edge[Math.min(edge.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=-(b[1]-a[1])/l,nd=(b[0]-a[0])/l;return [[.105,.20],[.098,.02],[.092,.004],[.080,0],[.074,.010],[.072,.20]].map(([y,o])=>[Math.max(0,x+nx*o),y,dz(d+nd*o)]);}),ink,gloss);
   // Winglets at its corners: upright blades leaning out, a little plane on each.
   grid(g,range(close?6:2,t=>{const y=mix(.095,.305,t);return [[.955+.030*t,.120+.10*t],[.985+.030*t,.25],[.990+.026*t,.470-.06*t]].map(([x,d])=>[x,y,dz(d)]);}),ink,gloss,true);
   if(!far)grid(g,[[.930,.300,.150],[1.000,.285,.140]].map(([x,y,d])=>[[x-.10,y-.035,dz(d-.01)],[x-.10,y-.02,dz(d+.12)]]),ink,gloss,true);
   // Two round lamps a side in an oval tray, let into the slope of the wing.
   blob(deck,[[.595,.225,.330],[.720,.205,.355],[.905,.240,.395]],soft,PAINT,.0035,{n:18,across:4,r0:.045,r1:.050,rim:[.006,shut,PAINT,.005]});
   for(const [x,d] of [[.690,.285],[.822,.310]]){
    if(!close){grid(g,range(7,t=>[1,.0004].map(q=>deck(x+.056*q*Math.cos(t*2*Math.PI),d+.050*q*Math.sin(t*2*Math.PI),.006+.012*(1-q)))),[.42,.44,.46],LENS);continue;}
    const p=bonnet(d,x,0),o=[x,p[1]-.004,p[2]-dz(0)],ax=[.12,.72,-1],at=lamp(o,ax,.056,{ring:ink,ringM:gloss,c:[.035,.037,.042],out:.018,bucket:.05});
    if(!far){spin(g,at,[[.030,.017],[.026,.024],[.014,.027],[.0005,.028]],hero?12:10,[.74,.77,.80],LENS);}
   }
   if(far)return;
   // Louvre behind the lamps, vent behind the wheel, seams of the nose and the front lid.
   blob(deck,[[.800,.455,.500],[.880,.420,.640]],deep,grille,.004,{n:10,across:3,r0:.02,r1:.02,rim:[.005,shut,PAINT,.004]});
   if(hi)for(let j=0;j<(close?4:2);j++)grid(g,[-.004,.004].map(w=>[.800,.885].map(x=>deck(x,.455+j*(close?.045:.09)+w+(x-.8)*.4,.008))),ink,satin);
   line(bonnet,curve([[.050,.150],[.300,.300],[.560,.470],[.820,.560],[1.02,.660]],hero?30:14),.0036,shut,seal,.0045);
   line(bonnet,curve([[.030,.020],[.40,.065],[.820,.110]],hero?24:12),.0032,soft,seal,.0045);
   blob(flat,[[1.180,.632,.655],[1.330,.640,.668]],deep,grille,.004,{n:10,across:3,r0:.010,r1:.014,rim:[.005,shut,PAINT,.004]});
   // A blade standing off the flank ahead of the door.
   if(hi)g.loft([[0,.010,.006],[.030,.040,.026],[.120,.052,.030],[.215,.034,.022],[.250,.008,.005]].map(([v,w,h])=>({z:dz(1.400+v),x:side(1.400+v,.470)[0]+.004,w,bot:.470-h,top:.470+h,e:2.2})),{seg:hero?12:8,sub:hero?2:1,c:paint,m:PAINT});
   const door=[[1.400,.780],[1.445,.640],[1.420,.420],[1.400,.262],[2.250,.335],[2.330,.420],[2.255,.640],[2.300,.850],[2.390,.925]];
   if(hi)line(side,close?dense(door,.14):door,.0036,shut,seal,.003);
   // Where the tail parts from the cabin.
   line(side,dense([[2.878,.385],[2.735,.790]],.12),.0060,deep,seal,.004);line(bonnet,[[2.722,.800],[2.715,.700]],.0060,deep,seal,.004);
   line((x,y,l)=>{const p=ctx.screen(2,x,y);return [p[0],p[1]+l,p[2]];},range(8,t=>[.292,mix(.40,.985,t)]),.0070,deep,seal,.003);
   if(hi)drum([.612,.990,2.500],'x',[[.032,-.03],[.030,.012],[.0005,.018]],soft,PAINT,close?16:8);
   // Mirrors: a black leaf leaning out on a thin stalk.
   strip(curve([[.820,.790,.830],[.900,.860,.790],[.975,.905,.775]],close?6:2),.011,.011,ink,gloss,close?6:3);
   {const u=[.42,.10,-.0],pts=[[-.115,.004],[-.070,.034],[0,.048],[.070,.040],[.118,.006]];
    grid(g,range(close?8:3,t=>{const a=mix(-Math.PI/2,Math.PI/2,t);return pts.map(([q,r])=>[1.010+q*.86+u[0]*0,.925+q*.42+r*Math.sin(a),dz(.775-.052*Math.cos(a)*(r/.048))]);}),ink,gloss,true);
    if(hi)grid(g,range(6,t=>pts.map(([q,r])=>[1.010+q*.86,.925+q*.42+r*.92*mix(-1,1,t),dz(.777)])),[.40,.42,.44],CHROME);}
  });
  // Skirts: a shell of their own from the wheel to the wheel, under the slanting line.
  twin(()=>{
   const n=far?3:hero?30:close?16:6;
   const row=d=>{const y=SKIRT(d),x=side(d,y+.004)[0],X=mix(.978,.992,unit((d-1.22)/2));return [[x-.012,y+.012],[mix(x,X,.62),y+.006],[X,y-.022],[X-.018,mix(y,.150,.55)],[X-.004,.135],[X-.004,.090],[.84,.078]].map(([a,b])=>[a,b,dz(d)]);};
   const rows=range(n,t=>row(mix(1.225,3.248,t)));grid(g,rows,paint,PAINT,true);
   for(const [r,f] of [[rows[0],false],[rows[n],true]])grid(g,[r,r.map(([x,y,z])=>[.70,y,z])],paint,PAINT,f);
   if(!far)line((d,y,l)=>{const p=side(d,y,l);return p;},dense([[1.235,SKIRT(1.235)+.014],[3.240,SKIRT(3.240)+.014]],.2),.0050,deep,seal,.002);
   // Three bands of colour at its tail.
   const at=(d,t,l)=>{const r=row(d),y=mix(SKIRT(d)-.030,.142,t),x=mix(r[2][0],r[3][0],unit(t*2))+(t>.5?(r[4][0]-r[3][0])*(2*t-1):0);return [x+l,y,dz(d)];};
   if(!far)[['#0f8a3c',3.236,3.150],['#eceae2',3.150,3.055],['#cf1f26',3.055,2.975]].forEach(([c,a,b])=>grid(g,range(4,t=>range(2,u=>at(mix(b,a,u)+(t-.5)*.030*0,t,.004))),lin(c),enamel,false));
  });
  // The carbon spine: a duct mouth over the roof, tapering away along the back to a point.
  const top=poly([[1.86,1.236],[2.05,1.240],[2.40,1.204],[2.80,1.112],[3.10,1.016],[3.36,.918]],smooth),half=poly([[1.86,.165],[2.10,.205],[2.45,.200],[2.90,.130],[3.36,.012]],smooth);
  const roofAt=(d,x)=>{const c=S.cabin;if(d>c.d-.02)return bonnet(d,x)[1];const k=d<c.b?0:d<c.c?1:2,D=[c.a,c.b,c.c,c.d];return ctx.screen(k,(d-D[k])/(D[k+1]-D[k]),0)[1]-.030*(x/.5)**2;};
  {
   const n=far?5:hero?24:close?12:8,m=far?4:hero?11:close?8:6;
   grid(g,range(n,t=>{const d=mix(1.86,3.36,t),w=half(d),h=top(d);return range(m,u=>{const a=mix(-1,1,u),x=w*a,base=roofAt(d,x)-.012;return [x,mix(base,h,(1-Math.abs(a)**3.2)**.55)+.010*bump(a,.10)*smooth((3.3-d)/.3),dz(d-.05*(1-a*a)*(1-smooth((d-1.86)/.2)))];});}),weave,CARBON);
   if(!far){const rim=range(hi?m*2:m,t=>{const a=mix(-1,1,t),d=1.86,x=half(d)*a,base=roofAt(d,x)+.006;return [x*1.02,mix(base,top(d)+.004,(1-Math.abs(a)**3.2)**.55),dz(d-.052*(1-a*a))];});
    if(hi)g.tube(rim,.010,.010,{sides:hero?6:4,c:paint,m:PAINT,up:[0,0,1]});
    grid(g,range(m,u=>{const p=rim[Math.round(u*(hi?m*2:m))];return [[p[0]*.96,p[1]-.006,p[2]+.010],[p[0]*.96,roofAt(1.86,p[0])+.002,p[2]+.020]];}),deep,grille);
    if(hi)grid(g,[-.004,.004].map(x=>[[x,top(1.86)-.006,dz(1.818)],[x,1.150,dz(1.830)]]),ink,satin);}
   // a fin along the last of it
   if(hi)grid(g,range(8,t=>{const d=mix(2.75,3.45,t);return [[0,top(Math.min(d,3.36))-.02,dz(d)],[0,top(Math.min(d,3.36))+.050*Math.sin(Math.PI*unit(t*1.05))**.7,dz(d+.02)]];}),ink,gloss);
  }
  twin(()=>{
   // Tail: a black panel across the whole width, the wings standing round it with a red edge to each opening.
   blob(stern,[[-.02,.392,.640],[.460,.392,.644],[.780,.396,.676],[.892,.420,.664]],ink,gloss,.004,{n:22,across:5,r0:0,r1:.060});
   const ring=[[.690,.695],[.800,.712],[.880,.690],[.905,.610],[.900,.480],[.880,.400]];
   if(hi)g.tube(curve(ring,hero?14:10).map(([x,y])=>stern(x,y,.012)),.014,.014,{sides:hero?6:5,c:scarlet,m:gloss,up:[0,0,1]});
   blob(stern,[[.640,.500,.640],[.860,.490,.650]],deep,grille,.006,{n:10,across:4,r0:.05,r1:.04});
   for(const [x,y] of [[.700,.572],[.795,.578]]){if(!close){blob(stern,[[x-.034,y-.03,y+.03],[x+.034,y-.03,y+.03]],red,LIGHT,.014,{n:8,across:2,r0:.034,r1:.034});continue;}const p=stern(x,y,0),at=lamp([x,y,p[2]-dz(0)-.002],[.05,.02,1],.034,{ring:dark,ringM:satin,c:red,m:LIGHT,out:.014,bucket:.02});if(hero)spin(g,at,[[.012,.014],[.0005,.019]],10,bright,LENS);}
   if(!far)line(stern,dense([[0,.668],[.46,.672],[.70,.706]],.1),.0050,shut,seal,.003);
   // a black shelf across the panel over the pipes, hollow under it
   if(!far)grid(g,range(close?12:6,t=>{const x=.640*t;return [[.612,.004],[.606,.050],[.590,.056],[.566,.030],[.556,.004]].map(([y,l])=>stern(x,y,l*(1-.8*t**4)));}),ink,gloss,true);
   // Black channels where the arms of the wing leave the deck, and the arms themselves.
   if(!far)blob(deck,[[.655,3.50,3.56],[.700,3.46,3.98],[.760,3.52,4.06]],deep,grille,.005,{n:12,across:4,r0:.02,r1:.02});
   strip(curve([[.700,.860,3.500],[.704,.975,3.680],[.700,1.012,3.950],[.690,.992,4.230],[.680,.968,4.420]],far?4:hero?18:10),.013,.030,ink,gloss);
   // The wing: carbon in the middle, white tips turned up at the ends, a second plane under each.
   const foil=(rows,c,m)=>{
    const sec=hero?[[1,.0],[.7,.016],[.35,.030],[.08,.020],[0,0],[.08,-.010],[.35,-.012],[.7,-.006],[1,0]]:[[1,0],[.35,.028],[0,0],[.35,-.012],[1,0]];
    grid(g,rows.map(([x,y,d,l,h,a])=>sec.map(([u,o])=>[x,y+o*h+(u-.5)*l*a,dz(d+u*l)])),c,m);
    for(const [k,f] of [[0,false],[rows.length-1,true]]){const [x,y,d,l,h,a]=rows[k];grid(g,sec.slice(0,(sec.length+1)/2).map(([u,o],q)=>{const v=sec[sec.length-1-q];return [[x,y+o*h+(u-.5)*l*a,dz(d+u*l)],[x,y+v[1]*h+(v[0]-.5)*l*a,dz(d+v[0]*l)]];}),c,m,f);}
   };
   foil(range(far?2:hero?9:6,t=>{const x=.640*t;return [x,.990,4.290-.050*(1-t*t),.225,1,.10];}),weave,CARBON);
   const up=t=>smooth((t-.45)/.55);
   foil(range(far?2:hero?10:6,t=>[mix(.620,1.000,t),.992+.052*up(t),4.300+.05*up(t),.270-.090*up(t),1.5,.12]),white,resin);
   if(hi){foil(range(close?8:3,t=>[mix(.620,.930,t),.934+.020*t,4.360,.190-.05*t,1.3,.16]),white,resin);
    g.loft([[4.330,.02,.030],[4.360,.034,.070],[4.500,.034,.080],[4.560,.024,.050]].map(([d,w,h])=>({x:.640,z:dz(d),w,bot:.962-h/2,top:.962+h/2,e:3})),{seg:hero?14:8,sub:hero?2:1,c:white,m:resin});}
  });
  if(close)letters(g,(x,y,l)=>[x,.999+y*.18+l,dz(4.400)+y],'CHASE',0,0,.440,.060,[.70,.71,.72],enamel,{lift:.012,pen:.2,gap:1.35});
  // ---- the frame: diffuser, pipes, and what lies under the tail (the opener draws the rest) ----
  ctx.frame=g.i.length;
  twin(()=>{
   // a black tray sweeping up behind the wheels, thick at its trailing edge, tall fins hanging in it
   const lift=poly([[4.02,.100],[4.18,.135],[4.36,.235],[4.49,.345]],smooth);
   grid(g,range(far?2:close?10:5,t=>{const x=.880*t,k=smooth((t-.7)/.3);return [...range(close?6:3,u=>{const d=mix(4.02,4.49,u);return [x,lift(d)+k*.02,dz(d-.045*k*u)];}),[x,.385+k*.02,dz(4.495-.045*k)],[x,.395+k*.02,dz(4.30)]];}),ink,gloss,true);
   if(hi)for(const x of close?[.09,.26,.43,.60,.77]:[.26,.60])for(const s of [-1,1])grid(g,range(hero?5:2,u=>{const d=mix(4.12,4.485,u);return [[x+s*.007,lift(d),dz(d)],[x+s*.005,mix(.100,.130,u),dz(d)],[x,mix(.098,.126,u),dz(d)]];}),ink,gloss,s<0);
  });
  // Four tail pipes in one white casting.
  if(!far){
   g.loft([[-.16,.10,.08],[-.03,.150,.146],[.010,.156,.152]].map(([v,w,h])=>({z:dz(4.500+v),x:0,w,bot:.500-h/2,top:.500+h/2,e:4})),{seg:close?18:8,sub:close?2:1,c:white,m:resin});
   if(hi)for(const x of [-.040,.040])for(const y of [.463,.537]){if(!close){drum([x,y,4.532],'z',[[.030,0],[.0005,-.004]],deep,grille,7);continue;}drum([x,y,4.520],'z',[[.036,-.02],[.036,.010],[.028,.010],[.028,-.03]],white,resin,hero?14:close?10:7);drum([x,y,4.520],'z',[[.029,-.008],[.0005,-.010]],deep,grille,hero?14:close?9:7);}
   drum([0,.300,4.505],'z',[[.030,-.02],[.030,.006],[.0005,.010]],red,LIGHT,close?14:8);
  }
  hoop(ctx,0,[[.250,-.002],[.246,.006],[.232,.006],[.226,-.010]],[.66,.68,.70],METAL);hoop(ctx,1,[[.254,-.002],[.250,.006],[.236,.006],[.230,-.010]],[.66,.68,.70],METAL);
 },
 p312(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,dz,band,line,twin,blob,prow,stern}=ctx,{rod,drum,box}=shop(ctx);
  const shut=tint(paint,.15),soft=tint(paint,.45),flat=(d,y,l)=>side(d,y,l),deck=(x,d,l)=>bonnet(d,x,l),milk=[.86,.86,.83];
  const loft=(rows,o)=>g.loft(rows.map(([d,x,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e:o.e||3})),{seg:hero?o.seg||22:close?12:8,sub:hero?3:close?2:1,c:o.c||paint,m:o.m||PAINT});
  twin(()=>{
   // A slot along the chin with a small scoop at each end of it.
   blob(prow,[[-.02,.128,.192],[.420,.128,.192],[.455,.134,.186]],deep,grille,.004,{n:14,across:3,r0:0,r1:.020,rim:[.005,shut,PAINT,.004]});
   blob(prow,[[.520,.130,.190],[.655,.132,.190]],deep,grille,.004,{n:10,across:3,r0:.024,r1:.024,rim:[.006,soft,PAINT,.004]});
   // Lamps behind drop-shaped covers on the slope of the wings: a clear lamp above, dark mesh below.
   const drop=[[.585,.330,.430],[.620,.215,.545],[.690,.150,.585],[.760,.165,.572],[.812,.235,.500],[.830,.320,.420]];
   blob(deck,drop,[.035,.037,.042],satin,.004,{n:hero?22:close?14:8,across:close?5:3,r0:.03,r1:.03,rim:[.006,shut,PAINT,.004]});
   if(!far){
    const p=bonnet(.470,.705,0);grid(g,range(close?18:8,t=>[1,.6,.0004].map(q=>{const a=t*2*Math.PI;return deck(.705+.082*q*Math.cos(a),.470+.066*q*Math.sin(a),.007+.016*(1-q*q));})),[.80,.82,.83],LENS);
    if(close)for(let j=0;j<5;j++)grid(g,[-.0024,.0024].map(w=>range(5,t=>deck(mix(.640,.772,t),.215+j*.035+w+.02*(2*t-1)**2,.007))),[.16,.165,.17],satin);
   }
   if(far)return;
   // Slots on the crests, louvred nose vents, filler caps, shut lines.
   blob(deck,[[.560,1.260,1.360],[.590,1.200,1.370]],deep,grille,.004,{n:8,across:3,r0:.01,r1:.01,rim:[.005,soft,PAINT,.006]});
   if(hi)blob(deck,[[.300,1.030,1.120],[.330,1.000,1.130]],deep,grille,.004,{n:8,across:3,r0:.01,r1:.01,rim:[.005,soft,PAINT,.006]});
   if(hi)blob(deck,[[.640,3.390,3.470],[.700,3.380,3.480]],deep,grille,.005,{n:8,across:3,r0:.012,r1:.012,rim:[.007,soft,PAINT,.008]});
   if(hi){const p=bonnet(1.500,.640);drum([.640,p[1],1.500],'y',[[.040,-.02],[.040,.012],[.032,.020],[.0005,.022]],steel,CHROME,close?20:10);}
   line(bonnet,[[1.330,0],[1.330,.46],[1.300,.62],[1.285,.76]],.0040,shut,seal,.003);
   line(side,dense([[1.290,.640],[1.420,.310]],.1),.0044,shut,seal,.003);
   const door=[[1.560,.660],[1.545,.560],[1.665,.316],[2.290,.316],[2.440,.640]];if(hi)line(side,close?dense(door,.14):door,.0036,shut,seal,.003);
   // The tail section lifts from here back.
   line(side,dense([[2.460,.670],[2.585,.316]],.1),.0070,deep,seal,.004);line(bonnet,[[2.452,0],[2.452,.86]],.0070,deep,seal,.003);
   // Bolts and catches along the sill.
   if(close)for(const [d,y] of [[1.70,.345],[2.20,.345],[2.70,.345]])stud(g,side,d,y,.0075,steel,METAL);
  });
  // The sills: a flat box under each door, square behind and raked in front.
  twin(()=>{
   const X=d=>.952+.012*smooth((d-1.4)/.6),rows=range(far?2:hero?16:8,t=>{const q=t;return [[.90,.316],[1,.306],[1.004,.27],[1,.12],[.994,.065],[.97,.046],[.80,.042]].map(([k,y])=>{const d0=mix(1.310,1.420,unit((y-.046)/.27)),d=mix(d0,2.930,q);return [X(d)*k,y,dz(d)];});});
   grid(g,rows,paint,PAINT,true);grid(g,[rows.at(-1),rows.at(-1).map(([x,y,z])=>[.60,y,z])],paint,PAINT,true);grid(g,[rows[0],rows[0].map(([x,y,z])=>[.60,y,z])],paint,PAINT);
   if(hi)blob((d,y,l)=>[X(d)+l,y,dz(d)],[[2.360,.212,.236],[2.500,.205,.243]],soft,PAINT,.002,{n:8,across:3,r0:.01,r1:.01});
  });
  if(!far)box(0,.055,2.10,1.60,.020,1.60,ink,satin);
  // Intake cover: a low box over the engine, open to the front.
  loft([[2.500,0,.40,.700,.815],[2.520,0,.44,.695,.850],[2.70,0,.45,.70,.868],[3.00,0,.42,.71,.852],[3.12,0,.38,.72,.815],[3.150,0,.30,.725,.775]],{e:3.6});
  if(!far)blob((x,y,l)=>[x,y,dz(2.4965-l)],[[-.165,.745,.805],[.165,.745,.805]],deep,grille,.006,{n:12,across:3,r0:.016,r1:.016,rim:[.006,soft,PAINT,.007]});
  if(hi)line(bonnet,[[3.17,-.22],[3.30,-.12],[3.34,0],[3.30,.12],[3.17,.22]],.0036,shut,seal,.003);
  twin(()=>{
   // The tail: a deep black slot from side to side, three round lamps at each end.
   blob(stern,[[-.02,.420,.560],[.780,.420,.560],[.840,.432,.552]],deep,grille,.004,{n:20,across:4,r0:0,r1:.030,rim:[.010,soft,PAINT,.008]});
   blob(stern,[[.440,.428,.552],[.800,.428,.552]],ink,satin,.008,{n:close?12:8,across:close?3:2,r0:.020,r1:.022});
   for(const [x,c,m] of [[.505,red,LIGHT],[.612,[.70,.24,.02],LENS],[.720,red,LIGHT]]){const p=stern(x,.490,0),at=turned([x,.490,p[2]+.006],[0,-.45,1]);
    spin(g,at,[[.046,-.01],[.047,.010],[.042,.014],[.038,.008]],close?24:hi?10:6,grey,METAL);spin(g,at,[[.039,.008],[.024,.020],[.0005,.024]],close?20:8,c,m);}
   if(close)for(let j=0;j<4;j++)band(rear,0,.400,.445+j*.028,.450+j*.028,[.05,.05,.055],satin,.010,6);
   if(!far)line(stern,dense([[0,.398],[.80,.398]]),.0040,shut,seal,.003);
  });
  // ---- from here on it stays with the chassis ----
  ctx.frame=g.i.length;
  // Black pad and its hoop behind the driver, a white mirror on the other side, small caps.
  {
   const x=.250;
   loft([[2.392,x,.30,.600,.640],[2.400,x,.34,.560,.700],[2.440,x,.34,.560,.700],[2.450,x,.30,.600,.640]],{c:ink,m:satin,e:5});
   grid(g,[[.620,.180],[.700,.170],[.800,.105],[.865,.060],[.878,.030]].flatMap(([y,w],i,a)=>[[y,w]]).map(([y,w])=>[[-1,.012],[-.9,-.018],[.9,-.018],[1,.012]].map(([k,o])=>[x+k*w,y,dz(2.392+o)])),ink,satin,true);
   grid(g,[[.620,.180],[.700,.170],[.800,.105],[.865,.060],[.878,.030]].map(([y,w])=>[-1,1].map(k=>[x+k*w,y,dz(2.404)])),ink,satin);
   rod(curve([[x-.178,.560,2.415],[x-.165,.700,2.415],[x-.085,.840,2.415],[x,.878,2.415],[x+.085,.840,2.415],[x+.165,.700,2.415],[x+.178,.560,2.415]],hero?20:10),.017,ink,satin,close?8:4);
  }
  if(!far){
   const m=[-.300,.800,1.700];rod([[m[0],bonnet(1.52,.30)[1],1.520],[m[0],m[1]-.045,m[2]]],.012,steel,CHROME,6);
   g.loft([[-.085,.05,.03],[-.060,.110,.066],[0,.135,.082],[.048,.140,.085],[.054,.126,.076]].map(([v,w,h])=>({z:dz(m[2]+v),x:m[0],w,bot:m[1]-h/2,top:m[1]+h/2,e:2.4})),{seg:close?18:8,sub:close?3:1,c:milk,m:gloss});
   grid(g,range(close?16:8,t=>[.0004,1].map(q=>[m[0]+q*.060*Math.cos(t*2*Math.PI),m[1]+q*.035*Math.sin(t*2*Math.PI),dz(m[2]+.056)])),steel,CHROME,true);
   if(hi)drum([-.440,bonnet(1.36,.44)[1],1.360],'y',[[.034,-.02],[.034,.008],[.0005,.012]],steel,CHROME,close?16:8);
  }
  hoop(ctx,0,[[.200,-.004],[.198,.004],[.188,.004],[.184,-.010]],[.55,.42,.16],METAL);hoop(ctx,1,[[.200,-.004],[.198,.004],[.188,.004],[.184,-.010]],[.55,.42,.16],METAL);
  if(!close)return;
  // ---- cockpit: red padded tub, two seats, a black dash with three dials ----
  const form=(x,rows,c,m,seg=14)=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e:3.2})),{seg:hero?seg:8,sub:hero?2:1,c,m}),leather=lin(S.trimming[0]),seam=leather.map(v=>v*.35),s=S.seat;
  grid(g,range(hero?10:5,t=>[.17,.40,.63].map(y=>[mix(-.50,.50,t),y,dz(TUB[1]-.012-.05*(.63-y))])),leather,hide);
  if(hero)for(let j=0;j<10;j++)rod([[-.49,.22+j*.043,TUB[1]-.018-.05*(.41-j*.043)],[.49,.22+j*.043,TUB[1]-.018-.05*(.41-j*.043)]],.0050,seam,hide,5);
  twin(()=>{
   const x=.255;
   form(x,[[s-.62,.30,.17,.26],[s-.58,.38,.16,.29],[s-.16,.40,.15,.24],[s-.06,.38,.15,.25]],leather,hide);
   g.loft([[-.09,.30],[-.06,.38],[.02,.40],[.05,.36]].map(([o,w])=>({x,z:dz(s+o),w,bot:.20,top:.625,e:3.2,dz:.14})),{seg:hero?16:8,sub:2,c:leather,m:hide});
   if(hero)for(let j=-3;j<4;j++)rod([[x+j*.050,.262,s-.55],[x+j*.050,.225,s-.17]],.0050,seam,hide,5);
   grid(g,range(8,t=>{const d=mix(1.70,TUB[1]-.02,t),q=tub(d)-.004;return [[q,bonnet(d,q)[1]-.006,dz(d)],[q-.012,.42,dz(d)],[q-.02,.17,dz(d)]];}),leather,hide,true);
   const e=range(hero?26:14,t=>{const d=mix(TUB[0]+.004,TUB[1],t);return [tub(d)+.003,bonnet(d,tub(d))[1]+.003,dz(d)];});g.tube(e,.010,.010,{sides:hero?7:5,c:leather,m:hide,up:[0,1,0]});
  });
  // the scuttle: painted metal from the rim of the opening to the dash
  grid(g,range(12,t=>{const u=mix(-1,1,t),x=.505*u,d=mix(1.665,1.70,Math.abs(u));return [[x,bonnet(1.63,Math.min(.5,Math.abs(x)))[1]-.004,dz(1.60+.17*u*u)],[x*.97,.664,dz(d)]];}),paint,PAINT);
  const D=1.735,face=(x,y,l=0)=>[x,y,dz(D+.030*(.64-y)/.2+l)];
  grid(g,range(12,t=>{const x=mix(-.40,.40,t);return [[.655,-.10],[.660,-.02],[.648,.004],[.50,.004],[.490,-.04]].map(([y,l])=>face(x,y,l));}),ink,hide,true);
  for(const [x,y,q] of [[.255,.590,.050],[.130,.585,.032],[.380,.585,.032],[.040,.585,.024]]){const at=turned(face(x,y,.004),[0,.10,1]);spin(g,at,[[q*1.16,0],[q*1.14,.008],[q,.010]],hero?20:10,steel,CHROME);spin(g,at,[[q,.006],[.0005,.007]],hero?18:10,[.012,.013,.015],enamel);
   if(hero){for(let j=0;j<9;j++){const a=-.7+j*.57;grid(g,[.70,.90].map(k=>[-1,1].map(w=>at(q*k,.0085,a+w*.05))),[.80,.80,.76],enamel);}grid(g,[0,.78].map(k=>[-1,1].map(w=>at(q*Math.max(k,.04),.0100,2.2+w*(k?.03:.9)))),[.75,.12,.04],enamel);}}
  const v=g.n,wx=.255,wy=.560,wd=1.900,at=turned([wx,wy,dz(wd)],[0,.34,1]),N=hero?36:18;
  g.tube(range(N,t=>at(.145,0,t*2*Math.PI)),.0135,.0135,{sides:hero?8:5,c:ink,m:hide,up:[0,0,1]});
  for(const a of [-Math.PI/2,Math.PI/6,Math.PI*5/6])grid(g,[.030,.140].map(q=>[-.012,.012].map(w=>at(Math.hypot(q,w),.002,a+Math.atan2(w,q)))),steel,METAL);
  spin(g,at,[[.034,-.010],[.032,.010],[.0005,.014]],16,[.80,.62,.04],gloss);
  for(let i=v;i<g.n;i++){const o=i*17;g.v[o+13]=wx;g.v[o+14]=wy;g.v[o+15]=dz(wd);g.v[o+16]=3;}
  rod([[wx,wy-.01,wd-.03],[wx,wy-.06,D]],.014,ink,satin,8);
  rod([[.500,.42,2.02],[.480,.560,2.00]],.008,steel,CHROME,8);drum([.478,.575,2.00],'y',[[.0005,-.022],[.016,-.014],[.022,0],[.016,.014],[.0005,.022]],black,enamel,12);
 },
 rockster(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,dz,band,line,twin,blob,prow,stern,screen,pane}=ctx,{rod,drum,box,lamp}=shop(ctx);
  const shut=tint(paint,.15),soft=tint(paint,.45),cream=white,green=[.035,.30,.045],GREEN=C(.30,.05,.7),{rF,rR}=G,ax=S.front+G.WB;
  const loft=(rows,c,m,o={})=>g.loft(rows.map(([d,x,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e:o.e||5})),{seg:hero?o.seg||20:close?10:6,sub:o.sub&&close?(hero?o.sub:2):1,c,m});
  twin(()=>{
   // The face: pale down to a point between two coloured lobes, a disc of gold in the middle.
   grid(g,range(hero?24:close?14:hi?8:3,t=>{const x=.632*t;return range(far?1:hero?9:close?4:2,u=>front(x,mix(VEE(x),1.712,u),.004));}),cream,resin,true);
   if(!far)line(front,range(hero?20:9,t=>[.628*t,VEE(.628*t)]),.0060,cream,resin,.006,true);
   grid(g,range(far?4:hero?40:close?22:14,t=>[1.664,1.742].map(y=>side(mix(.10,3.52,t),y,.005))),cream,resin,true);
   grid(g,range(far?1:4,t=>[1.664,1.738].map(y=>rear(.700*t,y,.005))),cream,resin);
   {const p=front(.470,1.300);lamp([.470,1.300,p[2]-dz(0)-.010],[.16,-.04,-1],.086,{out:.032,bucket:.05});}
   if(hi&&!close){const p=front(.545,1.505);spin(g,turned(p,[.22,.10,-1]),[[.040,0],[.0005,.016]],8,amber,LENS);}else if(hi){const p=front(.545,1.505);lamp([.545,1.505,p[2]-dz(0)-.004],[.22,.10,-1],.034,{ring:amber,ringM:gloss,c:amber,out:.016,bucket:.02});}
   // White flares standing out over the tyres like shelves, bolted on.
   const eyebrow=(out,inn,n)=>{
    const a=curve(out,n),b=curve(inn,n),P=(p,l)=>side(Math.max(.02,Math.min(3.52,p[0])),p[1],l),X=.905;
    const mid=a.map((p,i)=>[mix(p[0],b[i][0],.5),mix(p[1],b[i][1],.5)]),flat=(p,x)=>[x,p[1],dz(p[0])];
    grid(g,a.map((p,i)=>[P(p,-.006),P(p,.030),flat([mix(p[0],b[i][0],.10),mix(p[1],b[i][1],.10)],X-.030),flat([mix(p[0],b[i][0],.24),mix(p[1],b[i][1],.24)],X),flat(mid[i],X+.004),flat(b[i],X),flat([b[i][0],b[i][1]],X-.030),P(b[i],-.05)]),cream,resin,true);
    for(const [i,f] of [[0,true],[n,false]])grid(g,[0,1].map(k=>[P(a[i],0),P(b[i],0)].map((q,j)=>k?flat([a,b][j][i],X-.02):q)),cream,resin,f);
    if(hero)for(let j=1;j<8;j++){const q=mid[Math.round(j*n/8)];stud(g,(u,v,l)=>[X+.004+l,q[1]+v,dz(q[0]+u)],0,0,.011,[.60,.60,.58],resin,8);}
   };
   const nf=far?5:hero?28:close?11:7;
   const FRONT=[[.255,1.010],[.330,1.150],[.430,1.280],[.560,1.390],[.700,1.445],[.830,1.462],[1.080,1.465],[1.335,1.462]],REAR=[[2.540,.957],[2.620,1.080],[2.720,1.200],[2.840,1.300],[2.960,1.355],[3.090,1.378],[3.260,1.383],[3.440,1.383]];
   eyebrow([[.140,1.010],[.215,1.180],[.330,1.360],[.480,1.490],[.650,1.560],[.820,1.580],[1.080,1.580],[1.335,1.575]],FRONT,nf);
   eyebrow([[2.400,.957],[2.500,1.110],[2.610,1.260],[2.740,1.390],[2.900,1.465],[3.080,1.497],[3.260,1.500],[3.440,1.500]],REAR,nf);
   if(far)return;
   // Sill plate with its rivets, stepping up round the port behind the door.
   const top=poly([[1.300,1.095],[2.120,1.095],[2.230,1.255],[2.560,1.255]]);
   grid(g,range(hero?22:close?14:7,t=>{const d=mix(1.325,2.560,t),a=Math.max(.957,.957+(d>2.41?(d-2.41)*1.55:0));return [[top(d),-.004],[top(d)-.004,.016],[mix(top(d),a,.5),.018],[a+.004,.016],[a,-.004]].map(([y,l])=>side(d,Math.max(y,a),l));}),cream,resin,true);
   {const p=side(2.330,1.090,.016);drum([p[0],1.090,2.330],'x',[[.070,-.02],[.070,.012],[.056,.014],[.052,-.02]],cream,resin,hero?24:close?14:10);drum([p[0],1.090,2.330],'x',[[.053,-.012],[.0005,-.014]],deep,grille,hero?20:close?12:10);}
   if(hero)for(const [d,y] of [[1.40,1.030],[1.62,1.030],[1.84,1.030],[2.06,1.030],[2.20,.990]])stud(g,(u,v,l)=>side(d+u,y+v,l+.018),0,0,.012,[.60,.60,.58],resin,8);
   // Doors, the break between cab and bed, pressed panels along the bed.
   if(hi){
    line(side,dense([[1.775,1.720],[1.775,1.420],[2.560,1.420]],.16),.0050,shut,seal,.004);
    line(side,dense([[1.030,1.655],[1.030,1.585]],.1),.0040,shut,seal,.004);line(side,dense([[1.345,1.420],[1.440,1.110]],.1),.0040,shut,seal,.004);
    if(close)for(const [a,b] of [[1.910,2.325],[2.440,2.850],[2.955,3.390]])line(side,dense(ringOf(a,b,1.515,1.622,.018),.10),.0070,soft,PAINT,.006);
    line(side,[[1.800,1.655],[1.800,1.440]],.0070,soft,PAINT,.006);
   }
   // White inner wings fill the space under each flare; the dampers stand in front of them.
   const inner=(inn,aft)=>{const top=curve(inn,24),n=hero?16:close?9:8,a=inn[0][0],hi_=d=>{let i=1;while(i<24&&top[i][0]<d)i++;return mix(top[i-1][1],top[i][1],unit((d-top[i-1][0])/(top[i][0]-top[i-1][0])));};
    grid(g,range(n,t=>[.960,1.20,2].map(y=>{const b=aft(Math.min(y,1.46)),d=mix(a,b,t),h=Math.min(y,hi_(Math.min(d,inn.at(-1)[0]))+.012);return side(d,h,.015);})),cream,resin,true);};
   inner(FRONT,y=>mix(1.400,1.255,unit((y-.96)/.5)));inner(REAR,()=>3.455);
   // Window pillars.
   for(const [z,w] of [[.485,.026],[1.140,.070]]){const lo=1.752;grid(g,[-1,1].map(k=>range(close?6:3,t=>{const y=mix(lo,2.040,t),p=pane(z+k*w,y);return [p[0]+.006,p[1],p[2]];})),cream,resin,false);}
   grid(g,[1.610,1.775].map(d=>range(close?6:3,t=>{const p=pane(d,mix(1.750,2.045,t));return [p[0]+.006,p[1],p[2]];})),cream,resin);
   // Tail: lamps in recesses, a folded edge, plate between them.
   blob(stern,[[.480,1.130,1.330],[.585,1.130,1.330]],soft,PAINT,.004,{n:8,across:3,r0:.03,r1:.03,rim:[.005,shut,PAINT,.004]});
   blob(stern,[[.500,1.155,1.305],[.566,1.155,1.305]],scarlet,LIGHT,.018,{n:8,across:4,r0:.03,r1:.03});
   line(rear,dense([[0,1.440],[.36,1.440],[.42,1.500],[.690,1.500]],.1),.0060,soft,PAINT,.005);line(rear,dense([[0,1.080],[.30,1.080],[.36,1.120],[.690,1.120]],.1),.0060,soft,PAINT,.005);
  });
  // The disc: a plain ring and a star where a badge would be.
  if(!far){
   const p=front(0,1.545,.006),at=turned(p,[0,.22,-1]),n=hero?32:close?18:9;if(close)spin(g,at,[[.105,-.01],[.105,.008],[.094,.016],[.088,.010]],n,gold,brass);spin(g,at,[[close?.089:.100,.009],[.0005,.009]],n,[.72,.55,.16],brass);
   if(close)for(let j=0;j<5;j++){const a=Math.PI/2+j*Math.PI*.4,q=(r,b)=>at(r,.015,a+b);grid(g,[[q(.004,0),q(.030,-.62)],[q(.030,.62),q(.076,0)]],gold,brass);}
  }
  if(!far)tag(ctx,1.215,rear(0,1.215,.010)[2],1,'RED LINE',[.80,.80,.78],[.05,.14,.42],.300,.130);
  // Roof: the coloured cap overhangs the pale frame of the windows.
  if(hi){twin(()=>{const e=range(hero?28:close?10:6,t=>{const p=screen(1,t,1);return [p[0]+.010,p[1]+.004,p[2]];});g.tube(e,.016,.014,{sides:hero?8:5,c:paint,m:PAINT,up:[0,1,0]});});
   if(close)g.tube(range(hero?16:8,t=>{const p=screen(1,0,mix(-1,1,t));return [p[0],p[1]+.006,p[2]-.006];}),.016,.014,{sides:hero?8:5,c:paint,m:PAINT,up:[0,1,0]});
   // The windscreen in two halves, propped open at the foot.
   grid(g,range(6,t=>[-.024,.024].map(u=>{const p=screen(0,mix(.02,.98,t),u);return [p[0],p[1]+.006,p[2]-.008];})),cream,resin);}
  twin(()=>{
   const N=far?2:close?10:5,at=(t,u)=>{const p=screen(0,mix(.10,.94,t),mix(.075,.900,u));const k=(1-t);return [p[0],p[1]+.030*k,p[2]-.115*k];};
   if(!hi)return;
   grid(g,range(close?4:2,t=>range(N,u=>at(t,u))),glass,GLASS);
   if(!close)return;const edge=[...range(N,u=>at(0,u)),...range(4,t=>at(t,1)).slice(1),...range(N,u=>at(1,1-u)).slice(1),...range(4,t=>at(1-t,0)).slice(1)];g.tube(edge,.009,.009,{sides:hero?6:3,c:ink,m:satin});
  });
  // ---- the bed: rails, the throne with its fin, painted side panels, the spare lying on its slope ----
  twin(()=>{
   grid(g,range(far?2:8,t=>{const d=mix(1.850,3.520,t);return [[.690,1.735],[.752,1.742],[.756,1.772],[.740,1.784],[.650,1.780],[.640,1.60]].map(([x,y])=>[x,y,dz(d)]);}),cream,resin,true);
   // wedge: high behind the cab, down to the rail over the wheel
   const y=poly([[1.860,2.190],[1.900,2.200],[3.080,1.760]]),n=far?2:hero?14:7;
   grid(g,range(n,t=>{const d=mix(1.860,3.080,t);return [[.690,1.770],[.684,y(d)-.012],[.672,y(d)],[.632,y(d)],[.620,y(d)-.012],[.614,1.60]].map(([x,h])=>[x,h,dz(d)]);}),cream,resin,true);
   grid(g,[[.684,1.77],[.684,2.180]].map(([x,h])=>[[x,h,dz(1.860)],[.60,h,dz(1.860)]]),cream,resin,true);
   if(far)return;
   const face=(d,h,l)=>[.690-.006*unit((h-1.77)/.42)+l,h,dz(d)],low=1.795,hiY=d=>y(d)-.040;
   grid(g,range(n,t=>{const d=mix(1.915,2.930,t);return [face(d,low,.004),face(d,Math.max(low+.001,hiY(d)),.004)];}),green,GREEN,true);
   // Parcels along it, each with a ribbon and a bow.
   if(hi)for(const [d,w,h,c,r] of [[2.005,.160,.120,'#c9161c','#eceae2'],[2.175,.130,.215,'#6fa4d8','#d63a20'],[2.330,.120,.110,'#2f8f3a','#c9161c'],[2.455,.100,.155,'#4aa050','#d63a20'],[2.570,.095,.110,'#e07a28','#c9161c'],[2.690,.080,.075,'#c9161c','#eceae2'],[2.790,.070,.045,'#d9a02c','#c9161c']]){
    const R=(a,b,e,f,col,l)=>grid(g,[e,f].map(q=>[a,b].map(p=>face(p,q,l))),lin(col),enamel);
    R(d-w/2,d+w/2,low,low+h,c,.007);R(d-w*.10,d+w*.10,low,low+h,r,.009);R(d-w/2-.006,d+w/2+.006,low+h-.030,low+h,c,.010);R(d-w*.10,d+w*.10,low+h-.030,low+h,r,.011);
    if(close)for(const s of [-1,1])grid(g,[[0,.0],[.034,.030]].map(([a,b])=>[face(d+s*a,low+h+b*.2,.010),face(d+s*a,low+h+b+.004,.010)]),lin(r),enamel);
   }
  });
  loft([[2.060,0,1.26,1.60,1.800],[2.960,0,1.26,1.60,1.780]],cream,resin,{e:8});
  loft([[1.985,0,.10,1.78,2.30],[2.010,0,.17,1.78,2.47],[2.080,0,.24,1.78,2.545],[2.180,0,.30,1.78,2.535],[2.280,0,.34,1.78,2.470],[2.350,0,.36,1.78,2.330],[2.395,0,.36,1.78,2.120],[2.440,0,.36,1.78,2.075],[2.60,0,.40,1.78,2.050],[2.690,0,.42,1.78,2.010],[2.720,0,.40,1.78,1.900]],cream,resin,{e:3.2,sub:3});
  if(!far){
   twin(()=>{loft([[2.040,.460,.170,1.79,2.140],[2.330,.460,.170,1.79,2.130],[2.400,.460,.160,1.79,2.03],[2.70,.460,.160,1.79,1.930]],cream,resin,{e:4,sub:2});
    // a pair of green lamps on the bulkhead, looking over the roof
    for(const x of [.350,.500]){box(x,2.215,1.935,.120,.078,.070,cream,resin);box(x,2.215,1.898,.096,.054,.010,[.10,.52,.16],LENS);}
    box(.425,2.165,1.945,.300,.024,.05,cream,resin);
    if(hi)rod([[.10,2.10,1.99],[.06,2.44,1.99],[0,2.50,1.99]],.018,cream,resin,6);});
  }
  const ox=0,oy=1.965,od=3.090,tilt=turned([ox,oy,dz(od)],[0,.880,.475]),n=hero?44:close?18:hi?12:9;
  spin(g,tilt,[[.300,-.170],[.470,-.180],[.500,-.150],[.505,0],[.500,.140],[.470,.176],[.300,.166]],n,tyre,RUBBER);
  spin(g,tilt,[[.300,.166],[.292,.176],[.274,.170],[.262,.080],[.0005,.075]],n,steel,CHROME);if(hero)spin(g,tilt,[[.300,-.170],[.0005,-.165]],n,ink,satin);
  if(close)spin(g,tilt,[[.385,.1755],[.385,.1805],[.368,.1815],[.366,.176]],n,scarlet,enamel);
  if(hi)for(let j=0;j<5;j++){const a=Math.PI/2+j*Math.PI*.4;grid(g,[[.040,.055,.150],[.150,.046,.162],[.262,.075,.150]].map(([q,w,l])=>[-1,-.6,.6,1].map((k,i)=>tilt(Math.hypot(q,w*k*.6),l-(i%3?0:.03),a+Math.atan2(w*k*.6,q)))),steel,CHROME);}
  if(close)spin(g,tilt,[[.066,.120],[.062,.168],[.040,.176],[.0005,.176]],close?18:10,grey,METAL);
  if(hero)for(let j=0;j<26;j++)for(const s of [-1,1]){const a=j*Math.PI/13+(s>0?.12:0);block(g,(u,v,q)=>tilt(.503+q,s*.086+v,a+u/.503),.150,.080,.020);}
  // ---- chassis: what stays on the ground when the body tips ----
  ctx.frame=g.i.length;
  // Front bumper: a deep tray with a hoop over it, plate and winch; a dimpled guard below.
  loft([[-.225,0,1.36,.850,.985],[-.190,0,1.48,.838,1.000],[-.02,0,1.52,.835,1.005],[.050,0,1.40,.85,.995]],cream,resin,{e:6});
  twin(()=>{
   const h=curve([[.350,.960,-.110],[.356,1.130,-.120],[.330,1.270,-.230],[.250,1.350,-.330],[.150,1.372,-.352],[0,1.374,-.356]],far?4:hero?20:10);g.tube(h.map(([x,y,d])=>[x,y,dz(d)]),.050,.050,{sides:hero?12:close?7:5,c:cream,m:resin,up:[1,0,0]});
   if(!hi)return;
   box(.520,.925,-.215,.200,.070,.030,[.60,.60,.58],resin);if(close)lamp([.520,.925,-.232],[0,0,-1],.028,{ring:cream,ringM:resin,c:bright,out:.010,bucket:.02});
   rod([[.180,.935,-.235],[.180,.985,-.262],[.235,.985,-.262],[.235,.935,-.235]],.013,cream,resin,close?7:4);
   // guard plate
   grid(g,range(3,t=>[[.840,-.150],[.560,.200],[.520,.330]].map(([y,d])=>[.480*t,y,dz(d)])),cream,resin,true);grid(g,[[.840,-.150],[.560,.200],[.520,.330]].map(([y,d])=>[[.480,y,dz(d)],[.480,.860,dz(Math.max(d,-.05))]]),cream,resin);
   if(hero)for(const [x,t] of [[.10,.22],[.30,.22],[.20,.55],[.40,.55],[.10,.86],[.30,.86]]){const o=[x,mix(.840,.560,t),dz(mix(-.150,.200,t))],at=turned(o,[0,-.78,-.62]);spin(g,at,[[.066,.001],[.054,-.010+.016],[.0005,.004]],16,[.52,.52,.50],resin);}
   // Side steps: a fat tube on two brackets.
   rod([[.86,.880,1.380],[.900,.880,1.440],[.900,.880,2.560],[.86,.880,2.640]],.060,cream,resin,hero?14:8);
   for(const d of [1.60,2.40])box(.70,.840,d,.40,.060,.060,cream,resin);
   // Ladder frame, gold dampers with green springs.
   rod([[.400,.840,.060],[.400,.840,3.440]],.050,cream,resin,close?8:4);
   for(const [d,k] of [[.540,0],[1.010,0],[2.920,1],[3.330,1]])if(hi){
    if(!close){drum([.800,1.060,d-((k?ax:S.front)>d?-1:1)*.13],'y',[[.050,-.10],[.050,.13],[.020,.15],[.0005,.16]],green,GREEN,6);continue;}
    const s=(k?ax:S.front)>d?-1:1,y0=.930,x=.820;
    rod([[x,y0,d],[x-.02,1.200,d-s*.060]],.022,gold,brass,hero?10:4);rod([[x-.02,1.200,d-s*.060],[x-.03,1.250,d-s*.120],[x-.03,1.215,d-s*.180]],.014,gold,brass,6);
    coil(ctx,[x-.03,.950,d-s*.190],.230,.052,hero?5:3,.016,green,GREEN);drum([x-.03,1.200,d-s*.190],'y',[[.040,-.02],[.040,.020],[.022,.040],[.022,.080],[.0005,.085]],gold,brass,hero?14:7);
   }
  });
  for(const [y,d] of [[rF,S.front],[rR,ax]]){rod([[-.70,y,d],[.70,y,d]],.060,cream,resin,far?4:hero?12:close?5:4);if(!far)drum([0,y,d],'z',[[.0005,-.19],[.070,-.18],[.150,-.07],[.155,.05],[.110,.13],[.0005,.155]],cream,resin,hero?20:close?10:6);}
  // Tail pan under the gate with the towing ball housing.
  loft([[3.080,0,1.06,.700,.960],[3.480,0,1.12,.560,.962],[3.560,0,1.10,.545,.940]],cream,resin,{e:7});
  if(!far){loft([[3.550,0,.24,.560,.740],[3.640,0,.22,.580,.725],[3.665,0,.15,.610,.700]],cream,resin,{e:3});box(0,.820,3.566,.80,.030,.012,[.60,.60,.58],resin);box(0,.760,1.95,.78,.120,2.10,[.50,.50,.49],resin);rod([[0,.70,.95],[0,.66,3.0]],.040,steel,METAL,8);}
  for(const k of [0,1]){hoop(ctx,k,[[.385,.0015],[.383,.0070],[.366,.0070],[.364,.0015]],scarlet,enamel);
   if(hero)for(const q of [-1,1])turning(ctx,k,q,()=>{const z=k?G.zr:G.zf,R=k?rR:rF,X=q*(k?G.trackR:G.trackF)/2;
    for(let j=0;j<24;j++)for(const s of [-1,1]){const a0=j*Math.PI/12+(s>0?.13:0),r=R-.010;block(g,(u,v,h)=>{const a=a0+u/r;return [X+s*.100+v,R+(r+h)*Math.cos(a),z+(r+h)*Math.sin(a)];},.180,.084,.022);}});}
 },
 };
}

// ---- what opens ----
export function openers26f(kit,{tools,carve,moving,beside,hull,each,lacquer}){
 const {C,CHROME,METAL,black,dark,grey,steel,red,rubber,enamel,grille,range,grid,pair,lin}=kit,{coil}=parts26(kit);
 const satin=C(.42,.1,.35),cast=C(.36,.75,.1),alloy=[.40,.41,.43],white=lin('#e4e2da'),resin=C(.34,.03,.60),gold=[.62,.40,.05],brass=C(.30,.65,.4),ink=[.012,.013,.015],crinkle=C(.62,.2,.12);
 return {
 // The whole tail goes up on hinges at its lower edge, wing and all.
 huayra(ctx,parts){
  const {g,G,S,dz}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),hinge=[7,0,.430,4.440],ax=S.front+G.WB,{rR}=G,half=G.trackR/2-G.wR/2;
  const tail=beside(hull([[2.900,-.4],[2.900,.320],[2.735,.790],[2.722,.860],[2.722,2],[5.5,2],[5.5,-.4]])),far=([x,y,d])=>d>2.700;
  carve(ctx,[
   {pick:([x,y,d],t)=>t<parts.cabin&&d>2.90&&Math.abs(x)<.56&&y<.31},
   {pick:(c,t)=>t<parts.interior&&far(c),cut:tail,hinge,back:r=>lacquer(r)?[.012,[.030,.032,.036],satin]:null,jamb:([x,y,d])=>[x*.93,Math.min(y,.90),d-.02]},
   {pick:([x,y,d],t)=>t>=parts.features&&t<ctx.frame&&far([x,y,d])&&!(y<.42&&d<3.30),cut:tail,hinge},
  ],kit);
  // Bulkhead, floor, and the black pan the suspension stands on.
  const wall=[[.94,.36],[.93,.62],[.86,.78],[.70,.895],[.45,.965],[.20,1.055],[0,1.075]];
  grid(g,[...wall,...wall.slice(0,-1).reverse().map(([x,y])=>[-x,y])].map(([x,y])=>[[x,y,dz(2.80-.10*(y-.36))],[x*.80,.10,dz(2.80)]]),ink,satin,true);
  box(0,.095,3.46,1.16,.020,1.24,ink,satin);
  form(0,[[2.80,1.10,.12,.44],[2.96,.92,.12,.40]],ink,satin,{e:6,seg:12,sub:1});
  // V12: black crankcase, two silver covers, white plenum along the middle, carbon box ahead.
  box(0,.360,3.18,.44,.34,.66,dark,cast);
  pair(g,()=>{
   form(.185,[[2.88,.15,.500,.612],[2.91,.19,.490,.640],[3.44,.19,.490,.640],[3.47,.15,.500,.612]],ink,crinkle,{e:3.6,seg:16});
   each(6,2.96,3.40,d=>{drum([.185,.640,d],'y',[[.018,-.006],[.016,.007],[.0005,.008]],steel,METAL,8);});
   form(.185,[[2.92,.05,.63,.652],[3.43,.05,.63,.652]],alloy,METAL,{e:4,seg:8,sub:1});
   // white headers: six pipes a side gathered into one that runs back over the gearbox
   each(6,2.95,3.40,d=>pipe([[.275,.520,d],[.355,.485,d+.03],[.350,.440,3.50]],.022,white,resin,5));
   pipe([[.350,.440,3.44],[.330,.470,3.66],[.240,.540,3.86],[.115,.530,4.12],[.060,.500,4.36]],.054,white,resin,12);
   drum([.300,.490,3.72],'z',[[.060,-.012],[.064,0],[.060,.012]],gold,brass,16);
   // Wishbones, white pushrods, gold coil-overs lying across the gearbox.
   const hub=[half-.02,rR];
   for(const [y0,y1] of [[.250,rR-.12],[.455,rR+.13]])for(const d of [ax-.30,ax+.20])rod([[.200,y0,d],[hub[0],y1,ax]],.015,white,resin,6);
   rod([[hub[0],rR-.10,ax-.03],[.240,.600,ax-.14]],.014,white,resin,8);rod([[.200,.300,ax+.30],[hub[0],rR,ax+.09]],.012,white,resin,7);
   rod([[hub[0]-.13,rR,ax],[.18,rR+.01,ax]],.022,steel,METAL,10);drum([hub[0]-.02,rR,ax],'x',[[.0005,-.05],[.085,-.045],[.095,0],[.095,.030],[.0005,.032]],dark,cast,20);
   rod([[.235,.610,ax-.14],[.060,.640,ax-.14]],.022,gold,brass,10);
   g.tube(range(30,t=>[mix(.215,.085,t),.625+.036*Math.cos(t*10*Math.PI),dz(ax-.14)+.036*Math.sin(t*10*Math.PI)]),.0065,.0065,{sides:4,c:white,m:resin});
   // braces from the bulkhead to the gearbox
   rod([[.560,.800,2.760],[.190,.560,3.62]],.017,white,resin,9);rod([[.560,.360,2.780],[.250,.300,3.62]],.015,ink,satin,8);
   form(.660,[[2.86,.16,.14,.44],[3.06,.14,.14,.40]],ink,satin,{e:4,seg:12,sub:1});each(5,.20,.38,y=>box(.660,y,3.065,.13,.010,.012,grey,METAL));
  });
  form(0,[[2.84,.17,.590,.700],[2.88,.21,.585,.715],[3.40,.21,.585,.715],[3.45,.16,.590,.695]],ink,satin,{e:4,seg:18});each(7,2.94,3.36,d=>box(0,.717,d,.19,.008,.012,grey,satin));
  form(0,[[2.760,.30,.70,.90],[2.90,.22,.66,.76]],ink,satin,{e:4,seg:16});
  // Gearbox: cast, ribbed, with the hoop the wing load runs into.
  form(0,[[3.48,.36,.200,.470],[3.60,.30,.190,.480],[3.95,.24,.190,.440],[4.20,.18,.210,.390]],alloy,cast,{e:3.4,seg:18});each(3,3.64,3.90,d=>form(0,[[d-.008,.315,.186,.487],[d+.008,.315,.186,.487]],alloy,cast,{e:3.4,seg:12,sub:1}));
  drum([0,.440,3.56],'y',[[.050,-.05],[.050,.050],[.040,.060],[.0005,.062]],steel,METAL,18);box(0,.505,3.78,.12,.050,.18,ink,satin);
  pipe([[-.12,.500,3.80],[-.22,.560,3.62],[-.24,.620,3.46]],.010,red,rubber,6);pipe([[.10,.500,3.82],[.20,.560,3.66],[.10,.660,3.46]],.010,lin('#1b57c4'),rubber,6);
  rod([[-.80,.330,4.36],[.80,.330,4.36]],.020,ink,satin,8);
 },
 // The tail tips up from behind the seats and shows a twelve with a chrome trumpet to each cylinder.
 p312(ctx,parts){
  const {g,G,S,dz}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),hinge=[7,0,.700,2.520],ax=S.front+G.WB,{rR}=G,half=G.trackR/2-G.wR/2;
  const tail=beside(hull([[2.590,-.4],[2.590,.300],[2.462,.660],[2.452,.72],[2.452,2],[5.5,2],[5.5,-.4]])),far=([x,y,d])=>d>2.44,yellow=[.80,.58,.03];
  carve(ctx,[
   {pick:([x,y,d],t)=>t<parts.cabin&&d>2.44&&Math.abs(x)<.56&&y<.34},
   {pick:(c,t)=>t<parts.cabin&&far(c),cut:tail,hinge,back:r=>lacquer(r)?[.012,ctx.paint.map(v=>v*.6),ctx.PAINT]:null},
   {pick:([x,y,d],t)=>t>=parts.features&&t<ctx.frame&&far([x,y,d])&&y>.320,cut:tail,hinge},
  ],kit);
  // Bulkhead in body colour, belly pan, tubes of the frame.
  const wall=[[.93,.30],[.93,.60],[.86,.695],[.50,.705],[0,.700]];
  grid(g,[...wall,...wall.slice(0,-1).reverse().map(([x,y])=>[-x,y])].map(([x,y])=>[[x,y,dz(2.470+.36*(.70-y))],[x*.9,.06,dz(2.60)]]),ctx.paint,ctx.PAINT,true);
  box(0,.070,3.05,.92,.020,.98,ink,satin);
  pair(g,()=>{
   for(const p of [[[.36,.64,2.52],[.30,.46,3.60]],[[.36,.12,2.60],[.30,.16,3.62]],[[.36,.12,2.60],[.33,.55,3.06]],[[.30,.16,3.62],[.33,.55,3.06]],[[.30,.46,3.60],[.30,.16,3.62]]])rod(p,.015,[.52,.53,.54],METAL,8);
   // cam covers in red, plugs, a trumpet over each port, headers under
   form(.150,[[2.62,.13,.440,.520],[2.65,.165,.435,.545],[3.20,.165,.435,.545],[3.23,.13,.440,.520]],[.42,.02,.02],crinkle,{e:3.4,seg:16});
   each(6,2.70,3.16,d=>{drum([.150,.546,d],'y',[[.012,-.004],[.011,.008],[.0005,.009]],steel,CHROME,7);
    drum([.056,.590,d],'y',[[.026,-.07],[.026,.030],[.029,.048],[.037,.060],[.034,.064],[.026,.050],[.022,.020]],steel,CHROME,16);drum([.056,.590,d],'y',[[.023,.022],[.0005,.020]],black,grille,10);
    pipe([[.225,.470,d],[.290,.450,d],[.330,.400,mix(d,3.20,.3)],[.330,.360,3.26]],.020,white,resin,9);
    pipe([[.196,.545,d],[.120,.560,d+.01],[.100,.500,3.24]],.0050,ink,rubber,4);});
   pipe([[.330,.360,3.20],[.350,.380,3.42],[.330,.420,3.62],[.250,.400,3.84],[.205,.350,4.06]],.044,white,resin,14);drum([.200,.344,4.080],'z',[[.045,-.02],[.045,.008],[.036,.008],[.036,-.02]],white,resin,16);
   pipe([[.300,.330,3.20],[.440,.330,3.40],[.430,.370,3.62],[.340,.350,3.84],[.310,.310,4.04]],.040,white,resin,14);
   const hub=half-.02;
   for(const [y0,y1] of [[.170,rR-.13],[.440,rR+.14]])for(const d of [ax-.42,ax+.16])rod([[.300,y0,d],[hub,y1,ax]],.013,steel,CHROME,8);
   rod([[hub-.10,rR,ax],[.14,rR,ax]],.024,dark,cast,10);drum([hub-.04,rR,ax],'x',[[.0005,-.04],[.110,-.036],[.110,.012],[.0005,.016]],alloy,METAL,22);
   rod([[hub-.05,rR+.10,ax+.05],[.360,.620,ax+.02]],.020,yellow,enamel,10);coil(ctx,[(hub+.310)/2,rR+.14,ax+.03],.150,.040,6,.007,steel,CHROME);
   form(.62,[[2.62,.30,.10,.36],[2.92,.26,.10,.34]],[.50,.51,.53],METAL,{e:4,seg:12});cap(.62,.372,2.74,.032,steel,CHROME);
  });
  box(0,.300,2.92,.34,.30,.62,dark,cast);form(0,[[2.64,.10,.45,.535],[3.22,.10,.45,.535]],alloy,cast,{e:4,seg:10,sub:1});
  // Ignition at the back of the engine, gearbox with its yellow cover, oil cooler over it.
  form(0,[[3.24,.30,.150,.460],[3.34,.26,.150,.450],[3.62,.22,.160,.420],[3.80,.17,.190,.370]],alloy,cast,{e:3.4,seg:18});box(0,.470,3.52,.190,.070,.200,yellow,enamel);each(4,3.45,3.59,d=>box(0,.507,d,.170,.008,.012,[.50,.35,.02],enamel));
  pair(g,()=>drum([.080,.520,3.290],'z',[[.0005,-.05],[.044,-.046],[.044,.030],[.0005,.040]],ink,enamel,16));pipe([[-.09,.36,3.70],[-.22,.44,3.64],[-.26,.50,3.40]],.012,ink,rubber,7);
  box(0,.300,3.83,.120,.060,.060,yellow,enamel);
 },
 // Cab and bed tip forwards together about the front bumper, clear of the flat four in the tail.
 rockster(ctx,parts){
  const {g,G,S,dz}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),hinge=[7,0,.960,.060],ax=S.front+G.WB;
  carve(ctx,[{pick:(c,t)=>!(t>=parts.interior&&t<parts.features)&&t<ctx.frame,hinge}],kit);
  for(let i=0;i<g.n;i++){const o=i*17;if(g.v[o+16]===3){g.v[o+13]=0;g.v[o+14]=hinge[2];g.v[o+15]=hinge[3]+G.z0;g.v[o+16]=7.5;}}
  // Floor pan and cross members, tank, transfer box and shafts.
  each(6,.30,2.70,d=>rod([[-.40,.840,d],[.40,.840,d]],.026,ink,satin,8));box(0,.860,1.62,.76,.016,2.00,ink,satin);
  form(0,[[1.10,.30,.74,.955],[1.50,.32,.72,.965],[1.80,.24,.74,.945]],alloy,cast,{e:3.4,seg:16});form(-.02,[[2.00,.56,.86,1.020],[2.06,.60,.85,1.040],[2.40,.60,.85,1.040],[2.46,.56,.86,1.020]],[.42,.02,.02],enamel,{e:5,seg:16});cap(.18,1.046,2.10,.036,steel,CHROME);
  // Flat four behind the axle: tin shroud, upright fan housing, two carburettors, chrome dress-up.
  const y=1.000;
  box(0,y-.09,3.14,.34,.22,.44,dark,cast);
  pair(g,()=>{
   form(.330,[[2.93,.30,y-.13,y+.02],[2.97,.34,y-.14,y+.05],[3.30,.34,y-.14,y+.05],[3.34,.30,y-.13,y+.02]],ink,satin,{e:4,seg:16});
   form(.500,[[2.96,.09,y-.10,y+.03],[3.31,.09,y-.10,y+.03]],steel,CHROME,{e:3.4,seg:12});
   each(2,3.05,3.23,d=>pipe([[.330,y+.050,d],[.330,y+.130,mix(d,3.14,.4)],[.300,y+.170,3.14]],.024,steel,METAL,10));
   drum([.300,y+.200,3.14],'y',[[.040,-.05],[.044,0],[.070,.010],[.074,.020],[.074,.060],[.066,.068],[.0005,.070]],steel,CHROME,22);
   each(2,3.05,3.23,d=>pipe([[.500,y-.04,d],[.440,y-.17,d+.04],[.300,y-.20,3.40]],.024,white,resin,10));
   pipe([[.300,y-.20,3.40],[.180,y-.19,3.46],[.180,y-.18,3.560]],.034,steel,CHROME,12);
  });
  drum([0,y+.150,3.060],'z',[[.0005,-.075],[.150,-.070],[.172,-.050],[.172,.050],[.150,.070],[.120,.072]],[.42,.02,.02],enamel,34);drum([0,y+.150,3.140],'z',[[.110,-.03],[.110,.020],[.040,.030],[.0005,.032]],steel,CHROME,24);
  drum([0,y+.130,3.240],'z',[[.0005,-.06],[.062,-.058],[.062,.050],[.050,.058],[.0005,.060]],alloy,METAL,20);drum([0,y+.130,3.330],'z',[[.0005,-.012],[.072,-.012],[.072,.010],[.0005,.012]],steel,CHROME,24);drum([0,y-.120,3.390],'z',[[.0005,-.014],[.094,-.014],[.094,.010],[.0005,.012]],steel,CHROME,26);
  pair(g,()=>grid(g,[[.072,y+.130],[.094,y-.120]].map(([x,h])=>[[x,h,dz(3.325)],[x,h,dz(3.385)]]),black,rubber));
  cap(-.140,y+.080,3.300,.026,steel,CHROME);box(.330,.950,2.700,.24,.16,.18,ink,satin);box(.330,1.036,2.700,.245,.012,.185,grey,satin);for(const x of [.27,.39])cap(x,1.044,2.70,.013,x<.3?red:grey,enamel);
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES26F,wheels:WHEELS26F,features:features26f,openers:openers26f};
