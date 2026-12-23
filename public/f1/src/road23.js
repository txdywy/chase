// The 2023 Red Line Club releases, in the form of road26.js: a 911 of the 964 generation in the taste of its
// owner, a mint green coupe with copper stripes, slots cut in the wings and an engine lid ending in a lip.
// From the maker's photographs and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];

export const SHAPES23={
 s964:{
  front:.720,length:3.980,fairing:.080,crisp:.011,clearance:.026,valley:true,ownDoors:true,
  shoulder:[.090,.080],sill:.165,flare:[0,.5,.6],sidewall:[.008,.006],
  body:[[0,.500,.520,.800],[.05,.528,.578,.822],[.10,.552,.628,.834],[.17,.582,.690,.836],[.25,.612,.735,.830],[.36,.655,.768,.820],[.6,.720,.800,.808],[.9,.782,.818,.804],[1.15,.824,.828,.802],[1.45,.850,.840,.800],[2.0,.862,.850,.798],[2.5,.876,.860,.800],
   [2.8,.898,.868,.803],[3.05,.892,.860,.804],[3.22,.858,.830,.802],[3.40,.788,.778,.796],[3.56,.716,.718,.786],[3.72,.654,.662,.770],[3.86,.602,.610,.752],[3.98,.566,.574,.735]],
  nose:[[.165,.075],[.24,.050],[.32,.034],[.42,.020],[.470,.006],[.496,.010]],
  tail:[[.165,.130],[.26,.070],[.34,.030],[.42,.010],[.470,0],[.560,.004]],
  sweep:[.175,.110],
  roof:[[1.36,.945],[1.55,1.066],[1.74,1.160],[1.90,1.198],[2.16,0],[2.46,1.200],[2.72,1.156],[2.96,1.070],[3.14,.978],[3.24,.920]],pull:.16,
  cabin:{a:1.225,b:1.83,c:2.62,d:3.30,base:.672,roof:.510,door:2.390,quarter:2.980,crown:.040,round:.105,blend:.28,margin:[.915,.840],trim:.036,chrome:true,taper:.36,lean:-.05},
  seat:2.12,trimming:['#c9a878','#6d4a26',true],cuts:FINE,
  shoulderAt(d){
   const fore=smooth((d+.02)/.16)*smooth((1.40-d)/.5),aft=smooth((d-2.43)/.45)*smooth((3.85-d)/.35),end=1-smooth(d/.16);
   return [.080+.100*fore+.055*aft-.025*end,.072+.068*fore+.050*aft-.032*end-.020*smooth((d-3.75)/.2)];
  },
  sideWidth(d,y,{w,t,axles}){
   let o=0;
   axles.forEach(([a,r],k)=>{
    const u=d-a,q=Math.hypot(u/(k&&u<0?1.12:1.04),Math.max(0,y-r)*.96),R=r+(k?.340:.300);
    o=Math.max(o,(k?.096:.054)*smooth((R-q)/(k?.27:.24)));
    o+=.005*bump(Math.hypot(u,Math.max(0,y-r))-r-.024,.016)*smooth((y-.2)/.1);
   });
   return w+.012*Math.sin(Math.PI*t)-.030*t**3+o;
  },
 },
};

export const WHEELS23={
 // ten forked copper spokes in a deep silver dish, a small black cap
 s964:{matt:true,bright:true,count:10,width:.0190,lip:.040,twist:0,caliper:'#33363a',dish:.034,cap:'#8d9094',taper:[1.35,.85,.95,1.90]},
};

export function features23(kit){
 const {C,LIGHT,LENS,CHROME,METAL,black,dark,steel,red,rubber,enamel,grille,seal,range,tint,grid}=kit;
 const {letters,spin,turned,shop}=clubTools(kit),{blade}=forms26(kit);
 const satin=C(.42,.1,.35),frost=C(.30,.80,.22),deep=[.004,.005,.007],ink=[.010,.011,.013],amber=[.80,.27,.012],bright=[.62,.65,.68],silver=[.72,.73,.74],scarlet=[.52,.012,.010];
 return {
 s964(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,dz,line,twin,blob,prow,stern,screen,pane}=ctx,{rod,tip}=shop(ctx),shut=tint(paint,.15),soft=tint(paint,.45);
  twin(()=>{
   // ---- bumpers: one smooth painted moulding at each end, its ends run into the wings ----
   const beam=(f,o,lo,top,back)=>blade(ctx,f,0,(far?[[lo,0],[mix(lo,top,.5),1],[top,0]]:[[lo-.006,-.15],[lo,.36],[lo+.020,.70],[lo+.060,.92],[mix(lo,top,.55),1],[top-.045,.95],[top-.018,.76],[top-.003,.40],[top,-.15]]).map(([y,k])=>[y,k*o]),paint,PAINT,{end:.94,back});
   beam(prow,.092,.222,.462,false);beam(stern,.142,.262,.474,true);
   // black lip, amber lamps, an oval opening beside each, a slot under the middle
   grid(g,range(hero?26:close?14:hi?8:3,t=>{const u=1.05*t,k=smooth((1.07-u)/.10);return [[.232,.030*k],[.214,.070*k],[.186,.086*k],[.158,.084*k],[.148,.066*k],[.152,-.02]].map(([y,l])=>prow(u,y,l));}),ink,satin);
   blob(prow,[[.545,.318,.402],[.70,.318,.402],[.850,.326,.398]],amber,LENS,.108,{n:14,across:4,r0:.016,r1:.024,rim:[.006,shut,PAINT,.107]});
   if(hi)blob(prow,[[.395,.334,.390],[.500,.332,.392]],deep,grille,.106,{n:10,across:3,r0:.024,r1:.024,rim:[.007,paint,PAINT,.110]});
   if(hi)blob(front,[[-.02,.262,.286],[.400,.262,.286]],deep,grille,.098,{n:10,across:2,r0:0,r1:.014,rim:[.003,shut,PAINT,.093]});
   // ---- lamps: upright bowls at the tips of the wings ----
   const o=[.612,.655,dz(.148)],at=turned(o,[.07,.30,-1]),n=close?(hero?36:24):hi?9:6;
   spin(g,at,[[.118,-.14],[.113,-.03],[.108,.006]],n,paint,PAINT);
   spin(g,at,[[.108,.006],[.104,.017],[.095,.018],[.092,.010]],n,steel,close?CHROME:METAL);
   spin(g,at,[[.093,.010],[.074,.024],[.045,.033],[.0004,.037]],n,[.72,.74,.76],LENS);
   if(hero)for(let j=-3;j<4;j++)grid(g,range(6,t=>[-1,1].map(k=>{const u=j*.024+k*.0014,v=mix(-1,1,t)*Math.sqrt(Math.max(0,.086**2-u*u)),r=Math.hypot(u,v);return at(r,.0385-.026*(r/.09)**2,Math.atan2(v,u));})),[.92,.93,.94],LENS);
   // ---- tail: two small round lamps a side behind a clear lens, a red band between them ----
   blob(stern,[[-.02,.486,.556],[.455,.486,.556]],scarlet,LIGHT,.012,{n:14,across:4,r0:0,r1:.006,rim:[.004,ink,seal,.011]});
   blob(stern,[[.468,.484,.556],[.560,.482,.556],[.720,.486,.550]],[.55,.57,.60],LENS,.010,{n:14,across:4,r0:.010,r1:.026,rim:[.006,steel,CHROME,.012]});
   if(!far)for(const [x,r,c] of [[.524,.031,scarlet],[.612,.031,[.95,.42,.015]]])grid(g,range(close?18:9,t=>[[.0005,.026],[.7,.024],[1,.014]].map(([k,l])=>stern(x+r*k*Math.cos(-t*2*Math.PI),.519+r*k*Math.sin(-t*2*Math.PI),l))),c,c===scarlet?LIGHT:LENS);
   if(far)return;
   // ---- shut lines ----
   line(bonnet,[[.182,0],[.186,.27],[.215,.345],[.33,.400],[.70,.470],[1.02,.500],[1.105,.485],[1.130,.40],[1.130,0]],.0032,shut,seal,.002);
   if(close)for(let j=0;j<3;j++)line(bonnet,[[1.152+j*.014,.02],[1.152+j*.014,.250]],.0045,black,seal,.003);
   const door=[[1.270,.790],[1.252,.70],[1.244,.50],[1.248,.290],[1.280,.246],[2.060,.246],[2.150,.284],[2.230,.390],[2.310,.560],[2.370,.700],[2.400,.810]];
   if(hi)line(side,close?door:door.filter((_,i)=>i%3!==1),.0040,shut,seal,.003);
   if(close){const y=.716;blob(side,[[2.140,y-.018,y+.018],[2.310,y-.018,y+.018]],shut,PAINT,.002,{n:8,across:2,r0:.012,r1:.012});rod([side(2.300,y,.006),side(2.285,y,.028),side(2.165,y,.028),side(2.150,y,.006)].map((p,i)=>[p[0],p[1],[2.300,2.285,2.165,2.150][i]]),.0085,paint,PAINT,8);}
   if(hi)line(side,[[3.030,.700],[3.100,.690],[3.150,.640],[3.150,.590]],.0024,shut,seal,.003);
   // sill, with a dark skirt under it
   grid(g,range(hi?8:3,t=>{const d=mix(1.10,2.60,t);return [[.214,.002],[.206,.018],[.172,.020],[.158,-.01]].map(([y,l])=>side(d,y,l));}),ink,satin);
   // ---- slots in the crowns of the front wings: six raised blades with a dark opening behind each ----
   if(hi)for(let j=0;j<(close?7:4);j++){const d=.880+j*(close?.046:.080),x0=.560,x1=.705,w=close?.034:.056;
    grid(g,[[d-w*.10,.001],[d+w*.30,.015],[d+w*.72,.021],[d+w,.007]].map(([q,l])=>range(close?5:2,t=>{const p=bonnet(q,mix(x0,x1,t));return [p[0],p[1]+l*Math.sin(Math.PI*mix(.12,.88,t))**.5,p[2]];})),paint,PAINT);
    if(close)grid(g,[d+w*.98,d+w*1.25].map(q=>range(3,t=>{const p=bonnet(q,mix(x0+.008,x1-.008,t));return [p[0],p[1]+.0025,p[2]];})),deep,seal);}
   // ---- mirrors in the body colour ----
   {const m=[.820,.945,1.520];rod([[.690,.862,1.550],[.745,.905,1.540],[.790,.930,1.525]],.020,paint,PAINT,close?8:4);
    g.loft([[-.085,.35,.42],[-.055,.82,.84],[-.005,.98,1],[.036,1,1],[.043,.93,.90]].map(([v,a,b])=>({z:dz(m[2]+v),x:m[0],w:.160*a,top:m[1]+.055*b,bot:m[1]-.050*b,e:2.8})),{seg:close?20:8,sub:close?3:1,c:paint,m:PAINT});
    if(hi)grid(g,range(close?14:6,t=>[.0005,1].map(k=>[m[0]-.066*k*Math.cos(t*2*Math.PI),m[1]+.043*k*Math.sin(t*2*Math.PI),dz(m[2]+.0445)])),bright,CHROME);}
   // ---- the quarter window's black slats, the pillar ahead of it ----
   const on=(d,y,l)=>{const p=pane(d,y);return [p[0]+l,p[1],p[2]];};
   if(close)for(let j=0;j<7;j++){const d=2.470+j*.046,b=.905,t=Math.min(ctx.rail(d)[1]-.060,1.110-.0*j);if(t>b+.02)grid(g,[b,t].map(y=>[[-.011,.002],[-.004,.010],[.009,.004]].map(([u,l])=>on(d+u,y,l))),ink,satin,true);}
   // ---- bright frames round the two screens ----
   if(hi){const tube=(k,q,w)=>g.tube(q.map(([t,u])=>{const p=screen(k,t,u);return [p[0],p[1]+.004,p[2]+(k?.003:-.003)];}),w,w,{sides:hero?6:4,c:silver,m:frost}),m=close?9:4;
    tube(0,[...range(m,t=>[mix(.015,.97,t),.965]),...range(m,t=>[.985,.965*(1-t)]).slice(1)],.0125);
    tube(2,[...range(m,t=>[.030,t*.945]),...range(m,t=>[mix(.05,.94,t),.955]).slice(1),...range(m,t=>[.965,.945*(1-t)]).slice(1)],.0135);}
   // ---- wires in the rear glass ----
   if(hero)for(let j=0;j<8;j++){const t=.17+j*.085;grid(g,[0,.008].map(v=>range(12,u=>{const p=screen(2,t+v,u*.80);return [p[0],p[1]+.0035,p[2]+.002];})),[.40,.38,.34],satin);}
  });
  ctx.tail=[g.i.length];
  // ---- the engine lid's tail: a painted ramp that sweeps up to a thin lip, hollow under it ----
  const W=.548,n=far?4:hero?26:close?16:hi?7:5,xs=range(n,t=>W*Math.sin(mix(-Math.PI/2,Math.PI/2,t))),back=x=>.060*(x/W)**4;
  const crest=x=>.898+.030*smooth((Math.abs(x)-.38)/.16)-.008*(x/W)**2,deck=(x,d)=>bonnet(Math.min(3.96,d),Math.min(.55,Math.abs(x)))[1];
  const ramp=(x,t)=>{const d=mix(3.296,3.985-back(x),t);return [x,mix(deck(x,3.296)+.004,crest(x),t)-.034*Math.sin(Math.PI*unit((t-.22)/.78))+.012*Math.sin(Math.PI*unit(t/.30)),dz(d)];};
  grid(g,xs.map(x=>range(far?2:hi?10:3,t=>ramp(x,t))),paint,PAINT);
  // (a rolled edge, then the underside running forward to the lid)
  grid(g,xs.map(x=>{const y=crest(x),e=3.985-back(x),k=1-.10*(x/W)**4;return [[e,y],[e+.012,y-.004],[e+.017,y-.016],[e+.010,y-.028],[e-.012,y-.034],[e-.150,y-.066],[3.690,y-.112],[3.620,Math.min(y-.130,deck(x*k,3.62)+.030)],[3.590,deck(x*k,3.59)-.006]].filter((_,i)=>!far||i%2===0).map(([d,h],i)=>[x*(i>3?mix(1,k,unit((e-d)/.35)):1),Math.max(h,deck(x,d)-.006),dz(d)]);}),paint,PAINT);
  for(const s of [-1,1])grid(g,range(far?2:hi?12:4,t=>{const p=ramp(s*W,t),d=mix(3.296,3.985-back(W),t),k=smooth((d-3.50)/.16),low=mix(deck(W,d)-.006,Math.max(deck(W,d)-.006,mix(p[1]-.120,p[1]-.034,unit((d-3.60)/.32))),k);return [p,[p[0]*(1-.03*k*(1-t)),Math.min(p[1]-.004,low),p[2]]];}),paint,PAINT,s<0);
  if(!far){
   // a bright mesh grille let into the ramp
   const on=(x,d,l)=>{const t=unit((d-3.296)/(3.985-back(x)-3.296)),p=ramp(x,t);return [x,p[1]+l,p[2]];},X=.470,a=3.330,b=3.478,edge=x=>.024*(x/X)**2;
   grid(g,range(hi?10:4,t=>{const x=mix(-X,X,t);return [a+edge(x),b+edge(x)*.4].map(d=>on(x,d,.004));}),deep,grille);
   if(hi){for(let j=0;j<(close?5:2);j++){const v=(j+.5)/(close?5:2);grid(g,range(close?14:6,t=>{const x=mix(-X,X,t),d=mix(a+edge(x),b+edge(x)*.4,v);return [-.0036,0,.0036].map((u,i)=>on(x,d+u,i===1?.0115:.005));}),[.86,.87,.88],frost);}
    if(close)for(let j=0;j<(hero?33:17);j++){const x=mix(-X,X,(j+.5)/(hero?33:17));grid(g,[a+edge(x),b+edge(x)*.4].map(d=>[-.0036,0,.0036].map((u,i)=>on(x+u,d,i===1?.0115:.005))),[.86,.87,.88],frost,true);}
    const q=[...range(10,t=>[mix(-X,X,t),0]),...range(10,t=>[mix(X,-X,t),1])];q.push(q[0]);
    g.tube(q.map(([x,k])=>on(x,k?b+edge(x)*.4+.006:a+edge(x)-.006,.006)),.0055,.0055,{sides:close?5:3,c:paint,m:PAINT,up:[0,1,0]});}
   line(bonnet,[[3.292,-.545],[3.292,0],[3.292,.545]],.0032,shut,seal,.003);twin(()=>line(bonnet,[[3.650,.542],[3.74,.535],[3.90,.505]],.0030,shut,seal,.002));
  }
  ctx.tail.push(g.i.length);
  if(!far){
   // Words of our own on the red band and the plate; a dark recess for the plate, two round pipes under it.
   if(close)letters(g,(x,y,l)=>stern(x,.521+y,.0125+l),'VELTRIX',0,0,.700,.040,[.10,.004,.004],enamel,{pen:.24,lift:.003,gap:1.3});
   const zz=stern(0,.40,.152)[2],p=(x,y,l=0)=>[x,y,zz+l];
   grid(g,[-.200,.200].map(x=>[[.250,-.050],[.262,0],[.410,0],[.418,-.030]].map(([y,l])=>p(x,y,l))),ink,satin);grid(g,[-.166,.166].map(x=>[.284,.378].map(y=>p(x,y,.004))),[.030,.034,.045],enamel);
   if(close){letters(g,(x,y,l)=>p(x,.324+y,.004+l),'RENEGADE',0,0,.280,.048,[.85,.42,.03],enamel,{pen:.22,lift:.002});for(const x of [-.115,.115])grid(g,[x-.024,x+.024].map(u=>[.361,.369].map(y=>p(u,y,.006))),x<0?[.06,.24,.55]:scarlet,enamel);}
   blob(rear,[[-.50,.205,.290],[.50,.205,.290]],ink,satin,.004,{n:8,across:3,r0:.02,r1:.02});
  }
  for(const x of [-.115,.115])tip(x,.196,4.145,.040);
 },
 };
}

export function openers23(kit,{lid,tools,moving,flatSix}){
 const {C,black,rubber,pair}=kit,frost=C(.22,.85,.35);
 return {
 // The lid turns up from under the rear window over the flat six.
 s964(ctx,parts){
  const [t0,t1]=ctx.tail,{g}=ctx,{rod}=tools(ctx),hinge=[7,0,.850,3.285],D=.285;
  lid(ctx,parts,{outline:[[.548,3.292],[.550,3.50],[.538,3.74],[.510,3.900],[0,3.900]],hinge,floor:.40,narrow:.50,depth:.05,carry:(c,t)=>t>=t0&&t<t1});
  // (lower and further forward than in the wide-bodied car, whose lid is higher)
  const s=g.n;flatSix({...ctx,dz:d=>ctx.dz(d-D)},{shroud:[.62,.63,.65],finish:frost,fan:[.40,.41,.43]});
  for(let i=s;i<g.n;i++)g.v[i*17+1]-=.112;
  moving(ctx,hinge,()=>pair(g,()=>rod([[.47,.780,3.36],[.47,.690,3.72]],.008,black,rubber,5)));
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES23,wheels:WHEELS23,features:features23,openers:openers23};
