// The widest and lowest of the air-cooled turbo coupes, the 993 GT2 of 1995, a 2016 collector car of the Red Line Club, in
// the form of road23.js: bolted-on arches, a two-storey wing on ducted struts, black centre-lock wheels. From photographs
// of the casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];

// How far from an axle a bolted-on arch reaches.
const RING=.492;
export const SHAPES16F={
 gt293:{
  front:.720,length:3.980,fairing:.080,crisp:.011,clearance:.024,valley:true,ownDoors:true,
  shoulder:[.090,.080],sill:.150,flare:[0,.5,.6],sidewall:[.008,.006],
  body:[[0,.500,.520,.812],[.05,.532,.575,.836],[.10,.560,.620,.850],[.17,.592,.672,.854],[.25,.622,.708,.850],[.36,.662,.742,.842],[.6,.726,.786,.832],[.9,.786,.812,.828],[1.15,.826,.826,.826],[1.45,.850,.840,.824],[2.0,.862,.852,.822],[2.5,.876,.864,.826],
   [2.8,.898,.874,.832],[3.05,.896,.870,.836],[3.22,.868,.846,.834],[3.40,.808,.804,.830],[3.56,.744,.752,.822],[3.72,.686,.700,.808],[3.86,.636,.650,.790],[3.98,.596,.608,.770]],
  nose:[[.150,.075],[.24,.050],[.32,.034],[.42,.020],[.470,.006],[.496,.010]],
  tail:[[.165,.130],[.26,.070],[.34,.030],[.42,.010],[.490,0],[.590,.004]],
  sweep:[.175,.110],
  roof:[[1.36,.945],[1.55,1.066],[1.74,1.160],[1.90,1.198],[2.16,0],[2.46,1.200],[2.72,1.156],[2.96,1.070],[3.14,.978],[3.24,.924]],pull:.16,
  cabin:{a:1.225,b:1.83,c:2.62,d:3.30,base:.676,roof:.510,door:2.390,quarter:2.980,crown:.040,round:.105,blend:.28,margin:[.915,.840],trim:.036,taper:.36,lean:-.05},
  seat:2.12,trimming:['#1b1c20','#c8402c',true],cuts:FINE,
  shoulderAt(d){
   const fore=smooth((d+.02)/.16)*smooth((1.40-d)/.5),aft=smooth((d-2.43)/.45)*smooth((3.85-d)/.35),end=1-smooth(d/.16);
   return [.080+.090*fore+.055*aft-.025*end,.072+.058*fore+.050*aft-.032*end-.020*smooth((d-3.75)/.2)];
  },
  sideWidth(d,y,{w,t,axles}){
   // a full haunch under each arch, and on it the arch itself with a hard outer edge and a rolled lip
   let o=0;
   axles.forEach(([a,r],k)=>{
    const u=d-a,q=Math.hypot(u/(k&&u<0?1.12:1.04),Math.max(0,y-r)*.96),R=r+(k?.340:.300);
    o=Math.max(o,(k?.050:.026)*smooth((R-q)/.26));
    const e=Math.hypot(u,Math.max(0,y-r));o+=(k?.046:.042)*smooth((RING-e)/.034)-.010*smooth((.385-e)/.030);
   });
   return w+.012*Math.sin(Math.PI*t)-.030*t**3+o;
  },
 },
};

export const WHEELS16F={
 // six blunt black spokes far inside a thin gold-edged rim
 gt293:{matt:true,count:6,width:.0300,lip:.014,twist:0,caliper:'#33363a',dish:.030,cap:'#55585c',taper:[1.25,.95,.95,1.25]},
};

export function features16f(kit){
 const {C,LIGHT,LENS,CHROME,METAL,black,dark,steel,red,rubber,enamel,grille,seal,range,tint,grid}=kit;
 const {letters,spin,turned,shop}=clubTools(kit),{blade}=forms26(kit),{hoop}=parts26(kit);
 const satin=C(.42,.1,.35),frost=C(.30,.80,.22),deep=[.004,.005,.007],ink=[.010,.011,.013],amber=[.80,.27,.012],bright=[.62,.65,.68],silver=[.72,.73,.74],scarlet=[.52,.012,.010];
 return {
 gt293(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,dz,line,twin,blob,prow,stern,screen,pane}=ctx,{rod,tip}=shop(ctx),shut=tint(paint,.15),soft=tint(paint,.45);
  twin(()=>{
   // ---- bumpers: one smooth painted moulding at each end, its ends run into the arches ----
   const beam=(f,o,lo,top,back)=>blade(ctx,f,0,(far?[[lo,0],[mix(lo,top,.5),1],[top,0]]:[[lo-.006,-.15],[lo,.36],[lo+.020,.70],[lo+.060,.92],[mix(lo,top,.55),1],[top-.045,.95],[top-.018,.76],[top-.003,.40],[top,-.15]]).map(([y,k])=>[y,k*o]),paint,PAINT,{end:.94,back});
   beam(prow,.100,.200,.468,false);beam(stern,.150,.230,.488,true);
   // a deep black lip that juts out under it; a broad mouth with an opening each side, slim amber lamps in the corners
   grid(g,range(hero?26:close?14:hi?8:3,t=>{const u=1.08*t,k=smooth((1.10-u)/.10);return [[.206,.060*k],[.196,.120*k],[.176,.146*k],[.158,.146*k],[.140,.120*k],[.138,-.02]].map(([y,l])=>prow(u,y,l));}),ink,satin);
   blob(prow,[[-.02,.236,.326],[.330,.236,.326],[.372,.246,.316]],deep,grille,.116,{n:14,across:3,r0:0,r1:.026,rim:[.006,shut,PAINT,.119]});
   blob(prow,[[.440,.250,.330],[.560,.244,.336],[.730,.262,.326]],deep,grille,.116,{n:12,across:3,r0:.022,r1:.026,rim:[.006,shut,PAINT,.119]});
   blob(prow,[[.500,.382,.424],[.62,.380,.426],[.800,.388,.420]],amber,LENS,.114,{n:12,across:3,r0:.012,r1:.018,rim:[.005,shut,PAINT,.116]});
   if(close)for(const y of [.262,.288,.312])line(prow,[[0,y],[.352,y]],.0040,[.10,.105,.11],satin,.121);
   // ---- lamps: ovals laid back into the wings ----
   const o=[.610,.652,dz(.236)],at=turned(o,[.10,.66,-1]),n=close?(hero?36:24):hi?9:6,sq=(r,l,a)=>{const p=at(r,l,a);return p;};
   spin(g,sq,[[.124,-.08],[.118,-.012],[.110,.006]],n,paint,PAINT);
   spin(g,sq,[[.110,.006],[.106,.012],[.098,.012],[.094,.006]],n,ink,seal);
   spin(g,sq,[[.096,.006],[.076,.020],[.046,.029],[.0004,.033]],n,[.72,.74,.76],LENS);
   if(close)spin(g,at,[[.050,.0290],[.046,.0315],[.040,.0325]],n,[.50,.52,.55],CHROME);
   // ---- tail: one red band from corner to corner that turns up at its ends ----
   blob(stern,[[-.02,.508,.570],[.560,.508,.572],[.700,.510,.590],[.800,.520,.600]],scarlet,LIGHT,.012,{n:18,across:4,r0:0,r1:.016,rim:[.005,ink,seal,.011]});
   if(hi)blob(stern,[[.600,.518,.546],[.690,.518,.548]],amber,LENS,.018,{n:6,across:2,r0:.004,r1:.004});
   blob(stern,[[.330,.262,.330],[.620,.262,.330],[.660,.272,.320]],deep,grille,.156,{n:10,across:3,r0:.014,r1:.020,rim:far?null:[.005,shut,PAINT,.158]});
   if(far)return;
   // ---- shut lines ----
   line(bonnet,[[.272,0],[.276,.27],[.300,.345],[.38,.400],[.70,.470],[1.02,.500],[1.105,.485],[1.130,.40],[1.130,0]],.0032,shut,seal,.002);
   if(close)for(let j=0;j<3;j++)line(bonnet,[[1.152+j*.014,.02],[1.152+j*.014,.250]],.0045,black,seal,.003);
   if(hi)for(const [d,x] of [[.420,.330],[1.040,.420]]){const p=bonnet(d,x,.004);g.lathe(p,[[.018,-.002],[.018,.004],[.012,.006],[.0005,.007]],{axis:'y',segs:close?12:6,c:steel,m:METAL});}
   blob(bonnet,[[.620,.150,.230],[.700,.140,.236]],deep,grille,.004,{n:4,across:3,r0:.010,r1:.010});
   const door=[[1.270,.790],[1.252,.70],[1.244,.50],[1.248,.290],[1.280,.246],[2.060,.246],[2.150,.284],[2.230,.390],[2.310,.560],[2.370,.700],[2.400,.810]];
   if(hi)line(side,close?door:door.filter((_,i)=>i%3!==1),.0040,shut,seal,.003);
   if(close){const y=.716;blob(side,[[2.140,y-.018,y+.018],[2.310,y-.018,y+.018]],shut,PAINT,.002,{n:8,across:2,r0:.012,r1:.012});rod([side(2.300,y,.006),side(2.285,y,.028),side(2.165,y,.028),side(2.150,y,.006)].map((p,i)=>[p[0],p[1],[2.300,2.285,2.165,2.150][i]]),.0085,paint,PAINT,8);}
   if(hi)line(side,[[3.030,.700],[3.100,.690],[3.150,.640],[3.150,.590]],.0024,shut,seal,.003);
   // sill: a deep skirt between the arches
   grid(g,range(hi?8:3,t=>{const d=mix(1.18,2.52,t);return [[.300,.002],[.290,.026],[.230,.040],[.170,.044],[.150,.030],[.146,-.01]].map(([y,l])=>side(d,y,l));}),paint,PAINT);
   // ---- mirrors in the body colour ----
   {const m=[.820,.945,1.520];rod([[.690,.862,1.550],[.745,.905,1.540],[.790,.930,1.525]],.020,paint,PAINT,close?8:4);
    g.loft([[-.085,.35,.42],[-.055,.82,.84],[-.005,.98,1],[.036,1,1],[.043,.93,.90]].map(([v,a,b])=>({z:dz(m[2]+v),x:m[0],w:.160*a,top:m[1]+.055*b,bot:m[1]-.050*b,e:2.8})),{seg:close?20:8,sub:close?3:1,c:paint,m:PAINT});
    if(hi)grid(g,range(close?14:6,t=>[.0005,1].map(k=>[m[0]-.066*k*Math.cos(t*2*Math.PI),m[1]+.043*k*Math.sin(t*2*Math.PI),dz(m[2]+.0445)])),bright,CHROME);}
   // ---- the black surround of the side windows ----
   const on=(d,y,l)=>{const p=pane(d,y);return [p[0]+l,p[1],p[2]];};void on;
   if(hi){const tube=(k,q,w)=>g.tube(q.map(([t,u])=>{const p=screen(k,t,u);return [p[0],p[1]+.004,p[2]+(k?.003:-.003)];}),w,w,{sides:hero?6:4,c:ink,m:satin}),m=close?9:4;
    tube(0,[...range(m,t=>[mix(.015,.97,t),.965]),...range(m,t=>[.985,.965*(1-t)]).slice(1)],.0125);
    tube(2,[...range(m,t=>[.030,t*.945]),...range(m,t=>[mix(.05,.94,t),.955]).slice(1),...range(m,t=>[.965,.945*(1-t)]).slice(1)],.0135);}
   // ---- wires in the rear glass ----
   if(hero)for(let j=0;j<8;j++){const t=.17+j*.085;grid(g,[0,.008].map(v=>range(12,u=>{const p=screen(2,t+v,u*.80);return [p[0],p[1]+.0035,p[2]+.002];})),[.40,.38,.34],satin);}
  });
  ctx.tail=[g.i.length];
  // ---- the wing: a ducted strut each side rising into an end plate, a deep blade across the top and one half way up ----
  {const sec=far?5:hero?22:close?16:9,k0=far?1:close?2:1;
   for(const s of [-1,1]){
    g.loft([[3.380,.060,.780,.850],[3.420,.110,.770,.905],[3.560,.120,.730,.960],[3.680,.110,.700,1.060],[3.760,.086,.720,1.210],[3.840,.066,.790,1.262],[3.960,.056,.930,1.268],[4.080,.052,1.060,1.262],[4.104,.040,1.080,1.250]].map(([d,w,bot,top])=>({x:s*mix(.500,.612,smooth((d-3.40)/.40)),z:dz(d),w,bot,top,e:5})),{seg:sec,sub:k0,c:paint,m:PAINT});
    // the mouth of the duct
    if(!far)g.loft([[3.374,.066,.800,.880],[3.384,.020,.830,.850]].map(([d,w,bot,top])=>({x:s*.503,z:dz(d),w,bot,top,e:4})),{seg:close?12:8,sub:1,c:deep,m:grille});}
   const blade2=(d0,d1,y0,y1,th,X)=>{const P=close?[[0,0],[.04,.7],[.16,1],[.45,.85],[.80,.30],[1,.06],[1,-.06],[.75,-.10],[.35,-.45],[.10,-.55],[.02,-.35],[0,0]]:[[0,0],[.16,1],[1,.06],[1,-.06],[.35,-.45],[0,0]];
    grid(g,(hi?[-X,-X*.5,0,X*.5,X]:[-X,X]).map(x=>P.map(([u,v])=>[x,mix(y0,y1,u)+.10*(u**3)*(y1-y0)+v*th,dz(mix(d0,d1,u))])),paint,PAINT,false);};
   blade2(3.770,4.108,1.206,1.250,.026,.590);if(!far)blade2(3.700,3.960,.905,.950,.018,.560);
   if(hi)grid(g,[-.588,.588].map(x=>[[1.262,4.096],[1.290,4.106],[1.290,4.112],[1.250,4.110]].map(([y,d])=>[x,y,dz(d)])),paint,PAINT,false);
  }
  ctx.tail.push(g.i.length);
  if(!far){
   // a black mesh let into the engine lid under the wing
   const X=.400,a=3.400,b=3.640;grid(g,range(hi?8:3,t=>{const x=mix(-X,X,t);return range(hi?4:1,u=>bonnet(mix(a,b,u),Math.abs(x),.004)).map(p=>[x,p[1],p[2]]);}),deep,grille);
   if(hi)for(let j=0;j<(close?8:4);j++){const d=mix(a+.015,b-.015,j/((close?8:4)-1));grid(g,range(close?8:4,t=>{const x=mix(-X,X,t),p=bonnet(d,Math.abs(x),0);return [[-.007,.004],[0,.013],[.006,.005]].map(([u,l])=>[x,p[1]+l,p[2]+u]);}),ink,satin);}
   line(bonnet,[[3.300,-.548],[3.300,0],[3.300,.548]],.0032,shut,seal,.003);twin(()=>line(bonnet,[[3.300,.548],[3.60,.540],[3.90,.505]],.0030,shut,seal,.002));
   if(close)letters(g,(x,y,l)=>stern(x,.539+y,.0130+l),'TURBO WERK',0,0,.560,.034,[.10,.004,.004],enamel,{pen:.24,lift:.003,gap:1.3});
   blob(rear,[[-.60,.190,.270],[.60,.190,.270]],ink,satin,.004,{n:8,across:3,r0:.02,r1:.02});
  }
  for(const k of [0,1]){const r=(k?S.wheelR:0)||.229;hoop(ctx,k,[[r+.006,.0010],[r+.004,.0070],[r-.010,.0070],[r-.012,.0010]],[.62,.42,.14],METAL);}
  for(const x of [-.400,.400])tip(x,.215,4.150,.046);
 },
 };
}

export function openers16f(kit,{lid,tools,moving,flatSix}){
 const {C,black,rubber,pair}=kit,frost=C(.22,.85,.35);
 return {
 // The lid turns up from under the rear window, wing and all, over the flat six.
 gt293(ctx,parts){
  const [t0,t1]=ctx.tail,{g}=ctx,{rod}=tools(ctx),hinge=[7,0,.850,3.285],D=.285;
  lid(ctx,parts,{outline:[[.548,3.292],[.550,3.50],[.538,3.74],[.510,3.900],[0,3.900]],hinge,floor:.40,narrow:.50,depth:.05,carry:(c,t)=>t>=t0&&t<t1});
  // (lower and further forward than in the wide-bodied car, whose lid is higher)
  const s=g.n;flatSix({...ctx,dz:d=>ctx.dz(d-D)},{shroud:[.62,.63,.65],finish:frost,fan:[.40,.41,.43]});
  for(let i=s;i<g.n;i++)g.v[i*17+1]-=.090;
  moving(ctx,hinge,()=>pair(g,()=>rod([[.47,.780,3.36],[.47,.690,3.72]],.008,black,rubber,5)));
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES16F,wheels:WHEELS16F,features:features16f,openers:openers16f};
