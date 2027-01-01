// A wide-bodied endurance racer of 1976 built on the plastic two-seater, a 2015 collector car of the Red Line Club: a
// wedge of a nose with its lamps under clear covers, wings swollen to the width of the tyres, a red roof and a blade
// across the tail. (road15d.js drawn anew on the cabin of road22s.js.) From photographs of the casting; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=4';
import {parts26} from './road26f.js?v=4';
import {SHAPES22S,openers22s} from './road22s.js?v=1';
import {daylight} from './roadchevelle.js?v=2';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2)),V=SHAPES22S.vette,L0=4.620;
// Half the width of the lid (as in road22s.js, whose lid and engine bay are used again), and of the dome along it.
const LID=d=>d<.50?mix(.300,.400,unit((d-.41)/.09)):mix(.410,.490,unit((d-.50)/1.0)),DOME=d=>mix(.215,.350,unit((d-.60)/.80));
const DOOR=[[1.905,.770],[1.885,.700],[1.890,.330],[1.915,.270],[2.840,.270],[2.880,.305],[2.940,.500],[3.010,.690],[3.030,.810]];

export const SHAPES15S={
 greenwood:{...V,
  length:L0,clearance:.030,sill:.180,sidewall:[.004,.004],
  shoulder:[.120,.090],shoulderAt(d){const e=1-smooth(d/.40),b=smooth((d-3.55)/.80);return [.120-.080*e-.080*b,.090-.066*e-.062*b];},
  arches:[[.348,.020,0,1],[.374,.020,0,1]],
  body:[[0,.392,.386,.830],[.05,.428,.424,.874],[.16,.490,.492,.908],[.34,.572,.590,.936],[.60,.655,.716,.962],[.88,.708,.806,.972],[1.10,.738,.826,.962],[1.35,.764,.812,.915],[1.60,.784,.782,.862],
   [1.90,.796,.762,.830],[2.30,.798,.758,.822],[2.62,.798,.774,.846],[2.95,.802,.826,.925],[3.30,.812,.884,.980],[3.70,.820,.904,.990],[4.05,.830,.880,.978],[4.35,.846,.876,.962],[4.52,.862,.878,.946],[L0,.872,.880,.930]],
  nose:[[.140,.030],[.190,.004],[.250,0],[.300,.010],[.350,.040],[.384,.060]],
  tail:[[.300,.170],[.390,.080],[.480,.034],[.620,.020],[.760,.006],[.850,0],[.870,.002]],
  sweep:[.150,.040],
  roof:[[2.060,.878],[2.160,.946],[2.280,1.018],[2.400,1.070],[2.520,1.096],[2.700,1.106],[2.900,1.102],[3.040,1.082],[3.140,1.016],[3.220,.938],[3.280,.872]],
  cabin:{...V.cabin,margin:[.930,.880],paint:'#b8141c'},
  trimming:['#17181b','#8f1420'],
  bonnet(d,x,{yc,yh,t,f}){
   const dome=smooth((d-.52)/.30)*(1-smooth((d-1.745)/.05));
   return mix(yc,yh,f*f)-.008*Math.sin(t*Math.PI)**2+.044*dome*(1-smooth((x-DOME(d)+.070)/.150))
    -.010*smooth((d-3.55)/.20)*(1-smooth((d-4.40)/.10))*(1-smooth((x-.60)/.08));
  },
  sideWidth(d,y,{w,t,top,axles}){
   // flat over the wheels with a rolled lip round each opening, hollow between them, drawn in at the foot
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r-.022;o=Math.max(o,.012*smooth((.055-q)/.035)*smooth((top-.030-y)/.10));});
   const mid=smooth((d-1.40)/.30)*(1-smooth((d-2.70)/.30));
   return w-.012-.030*mid*bump(y-.480,.13)-.020*smooth((.36-y)/.16)-.040*t**3+o;
  },
  hem:(d,open)=>Math.max(open,mix(.030,0,smooth(d/.30)),.300*smooth((d-3.95)/.30)),floor:d=>mix(.150,.320,smooth((d-3.85)/.4)),
 },
};
export const WHEELS15S={
 // eight broad plated spokes far inside a deep rim
 greenwood:{count:8,width:.0190,lip:.040,twist:0,dish:.036,polished:true,hub:true,taper:[1.10,.95,1.00,1.55],caliper:'#1c1d20',cap:'#d9dcdf'},
};

export function features15s(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,red,enamel,grille,seal,range,tint,grid,lin}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],clear=[.80,.83,.86],chrome=[steel,CHROME];
 return {
 greenwood(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rear,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  ctx.kit=kit;const shut=tint(paint,.15),cover=lin(S.cabin.paint),disc=(f,x,y,r,l,rings)=>{const n=close?(hero?28:16):hi?10:5;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+r*k*Math.cos(t*2*Math.PI),y+r*k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  twin(()=>{
   // A slot of a mouth low in the wedge, a riveted lip over it, a flat splitter that turns the corner.
   blob(prow,[[-.02,.215,.285],[.480,.215,.285],[.600,.232,.276]],deep,grille,.003,{n:hero?20:close?12:7,across:4,r0:0,r1:.012,rim:far?null:[.010,ink,gloss,.012]});
   if(hi)for(let j=0;j<(close?3:2);j++){const y=.232+j*(close?.018:.032);line(prow,[[0,y],[.560,y]],.0036,[.09,.092,.10],satin,.008);}
   {const X=far?4:hero?18:close?12:7,edge=(t,l)=>{const p=prow(mix(0,1.04,t),.160,l);return p;};
    grid(g,[.034,.030,-.10].map((l,j)=>range(X,t=>{const p=edge(t,l);return [p[0],j?.150:.158,p[2]];})),ink,gloss,false);grid(g,[-.03,.034].map(l=>range(X,t=>{const p=edge(t,l);return [p[0],.160,p[2]];})),ink,gloss,true);grid(g,[.160,.148].map(y=>range(X,t=>{const p=edge(t,.034);return [p[0],y,p[2]];})),ink,gloss,true);}
   // The lamps: a black well in the slope of each wing, two reflectors in it, a clear cover flush with the skin.
   {const q=(u,v,l)=>bonnet(mix(.105,.430,v)+.030*(u-.5)*(1-v),mix(.440,.800,u)-.020*v,l),W=(o,l)=>{const p=[[o,o],[1-o,o],[1-o,1-o],[o,1-o],[o,o]];return p.flatMap(([u,v],i)=>i===4?[[u,v]]:range(close?5:2,t=>[mix(u,p[i+1][0],t),mix(v,p[i+1][1],t)]).slice(0,-1)).map(([u,v])=>q(u,v,l));};
    grid(g,range(close?6:3,v=>range(close?6:3,u=>q(u,v,.0015))),[.016,.017,.020],gloss);
    if(!far)for(const u of [.28,.70]){const o=q(u,.46,.0),n=close?(hero?26:16):9;for(const [r0,r1,h0,h1,c,m] of [[.066,.058,.004,.010,...chrome],[.058,.020,.010,.004,clear,LENS],[.020,.0005,.004,.008,clear,LENS]])grid(g,range(n,t=>[[r0,h0],[r1,h1]].map(([r,h])=>{const a=t*2*Math.PI,p=q(u+r*Math.cos(a)/.36,.46+r*Math.sin(a)*.92/.325,h);return p;})),c,m);void o;}
    if(hi)grid(g,[W(-.030,.001),W(-.022,.010),W(.018,.010),W(.030,.004)],ink,gloss);
    if(close)for(let j=0;j<5;j++)drum((([x,y,q])=>[x,y,q-dz(0)])(bonnet(.080,mix(.46,.78,j/4),.001)),'y',[[.007,-.002],[.006,.003],[.0005,.004]],...chrome,6);}
   if(far)return;
   // ---- lid, a red dome's edge, wipers ----
   line(bonnet,[[.402,0],...(close?[[.404,.1],[.406,.2]]:[]),[.408,.285],[.420,.304],[.500,.398],...range(close?16:hi?8:4,t=>{const d=mix(.54,1.72,t);return [d,LID(d)+.006];}),[1.756,.470],[1.766,0]],.0052,shut,seal,.003);
   line(bonnet,[[1.800,0],[1.804,.330],[1.830,.480]],.0046,shut,seal,.003);
   if(close)rod([[.24,.812,1.850],[.30,.846,1.950],[.05,.898,2.020]],.0048,ink,satin,5);
   // louvres let into the top of each front wing
   if(hi)for(let j=0;j<(close?7:3);j++){const d=.800+j*(close?.050:.12);line(bonnet,range(close?6:2,t=>[d+.006*t,mix(.640,.840,t)]),.0085,deep,seal,.003);}
   // ---- flanks: door, a scoop behind it, a pipe out of the sill, handle ----
   if(hi)line(side,close?dense(DOOR,.12):DOOR,.0044,shut,seal,.003);
   blob(side,[[2.820,.712,.734],[2.920,.712,.734]],...chrome,.006,{n:6,across:2,r0:.008,r1:.008});
   if(hi)blob(side,[[1.395,.400,.600],[1.440,.380,.610],[1.500,.400,.600]],deep,grille,.003,{n:8,across:3,r0:.020,r1:.020});
   if(hi){rod([[.700,.190,1.420],[.850,.190,1.480],[.880,.185,1.640],[.905,.180,1.760]],.036,...chrome,close?14:8);if(close)drum([.910,.179,1.785],'z',[[.036,-.02],[.036,.010],[.030,.012],[.026,-.02],[.0005,-.03]],...chrome,14);}
   grid(g,range(close?12:5,t=>{const d=mix(1.420,2.960,t);return [[.206,.002],[.200,.020],[.176,.022],[.166,.004]].map(([y,l])=>side(d,y,l));}),ink,gloss);
   // Bright line round the screen, a mirror in a black shell.
   if(hi)g.tube([...range(6,t=>{const p=screen(0,mix(0,.97,t),.975);return [p[0]+.002,p[1]+.006,p[2]];}),...range(6,t=>{const p=screen(0,.985,mix(.955,0,t));return [p[0],p[1]+.006,p[2]];})],.0085,.0068,{sides:hero?6:4,c:steel,m:CHROME});
   if(hi){const p=side(2.160,.750,.0);rod([[p[0]-.05,.772,2.180],[p[0]+.005,.828,2.170]],.008,ink,gloss,6);g.loft([[-.050,.4],[-.036,.85],[0,1],[.026,.96],[.034,.8]].map(([v,k])=>({z:dz(2.170)+v,x:p[0]+.012,w:.110*k,top:.842+.034*k,bot:.842-.034*k,e:2.6})),{seg:close?12:7,sub:1,c:paint,m:PAINT});}
   // ---- tail: two round lamps a side, a black panel between ----
   blob(stern,[[-.02,.560,.760],[.760,.560,.760],[.800,.572,.748]],ink,satin,.004,{n:hero?18:close?12:7,across:4,r0:0,r1:.020});
   for(const x of [.460,.660])disc(stern,x,.660,.066,.008,[[1.0,1.12,.001,...chrome],[.84,1.02,.020,...chrome],[.40,.86,.012,red,LIGHT],[.0005,.42,.024,red,LIGHT]]);
   for(let j=0;j<(close?4:0);j++)line(bonnet,[[3.440,.100+j*.10],[3.440,.170+j*.10]],.010,shut,grille,.004);
  });
  twin(()=>{
   // The sails, from the roof's edge back to the deck, in the roof's red.
   {const n=far?4:hero?26:close?15:8,z0=3.000,z1=3.860,m=close?6:hi?4:3;
    const at=t=>{const d=mix(z0,z1,t),y0=bonnet(d,.62)[1]-.012,h=Math.max(y0+.004,mix(1.088,.866,1-(1-t)**1.22)-.016*Math.sin(t*Math.PI));return {d,y0,h:mix(h,y0+.010,smooth((t-.90)/.10)),xo:mix(.706,.730,t),xt:mix(.572,.690,t),xi:mix(.500,.655,t)};};
    grid(g,range(n,t=>{const {d,y0,h,xo,xt,xi}=at(t);return [...range(m,u=>[mix(xo,xt+.014,u**1.10),mix(y0-.02,h-.013,u),dz(d)]),[xt,h-.003,dz(d)],[mix(xt,xi,.5),h,dz(d)],[xi+.012,h-.004,dz(d)],[xi,h-.018,dz(d)],[xi-.004,y0-.02,dz(d)]];}),cover,C(.2,.02,.85));}
   // Half the blade over the tail: it climbs off the deck, and a plate closes each end.
   {const X=far?3:close?10:6,at=(x,[d,y])=>[x,y,dz(d)],P=[[4.300,.868],[4.420,.898],[4.540,.948],[4.640,.998],[4.668,1.004],[4.664,.984],[4.560,.920],[4.480,.868]];
    grid(g,P.map(p=>range(X,t=>at(mix(0,.930,t),p))),paint,PAINT,true);
    grid(g,[[4.270,.840],[4.330,.900],[4.480,.952],[4.690,1.026],[4.700,.870]].map(([d,y])=>[[.930,y],[.944,y-.002],[.944,.800],[.930,.800]].map(([x,v])=>[x,v,dz(d)])),ink,gloss);
    grid(g,[4.270,4.700].map(d=>[.946,.930].map(x=>[x,.80,dz(d)])),ink,gloss);
    grid(g,[.800,1.026].map(y=>[.930,.944].map(x=>[x,Math.min(y,1.026),dz(4.700)])),ink,gloss);}
  });
  twin(()=>daylight(ctx,[[2.170,.800],[2.440,1.030,.03],[2.560,1.046],[2.920,1.042,.035],[3.020,.866,.03],[2.990,.812,.03],[2.600,.796]],{c:ink,m:satin,w:.0085}));
  if(!far){
   if(close)tag(ctx,.470,rear(0,.470,0)[2]+.050,1,'WIDE 76',[.012,.012,.013],[.90,.90,.86],.300,.080);
   box(0,.175,2.30,1.40,.020,2.60,ink,satin);drum([0,.350,3.474],'x',[[.0005,-.10],[.10,-.08],[.12,0],[.10,.08],[.0005,.10]],ink,satin,14);
   twin(()=>rod([[.36,.290,3.9],[.36,.300,4.60]],.034,...chrome,close?12:7));
  }
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.012,.0010],[R-.014,.0060],[R-.032,.0060],[R-.034,.0010]],[.72,.016,.020],enamel);}
 },
 };
}

export function openers15s(kit,tools){
 return {
 // The lid tips forward on the nose over the big plated eight, as on the Stingray of road22s.js.
 greenwood:openers22s(kit,tools).vette,
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES15S,wheels:WHEELS15S,features:features15s,openers:openers15s};
