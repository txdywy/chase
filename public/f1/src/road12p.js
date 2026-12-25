// The forward-control van of 1966, one of the 2012 Red Line Club releases, in the form of road25i.js: a slab-sided box with the
// wheels tucked up under it, a flat face with a big screen, round lamps beside a split mouth, chartreuse scallops the length of it.
// From photographs of the casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const FINE=[[0,.03,.07,.12,.18,.25,.33,.41,.50,.59,.68,.77,.85,.93,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
// Where the flank meets the panel above it, the skin's end; the two leaves in the right side [front, middle, rear, foot, top];
// the line of the tail doors [half width, foot, top].
const BELT=1.082,L0=4.030,LEAF=[1.430,2.060,2.670,.300,1.690],GATE=[.640,.330,1.660];

export const SHAPES12P={
 dodgevan:{
  thin:true,front:.885,length:L0,fairing:.10,crisp:.014,clearance:.036,ownDoors:true,
  shoulder:[.030,.026],sill:.160,flare:[0,.5,.6],sidewall:[.004,.004],
  arches:[[.375,-.232,.080,.920],[.405,-.262,.098,.902]],
  body:[[0,.880,.868,.862],[.03,.916,.900,.892],[.08,.962,.944,.914],[.16,1.012,.992,.930],[.30,1.054,1.038,.940],[.60,1.082,1.066,.945],[2.00,1.086,1.070,.946],[3.60,1.086,1.070,.946],[3.90,1.080,1.064,.938],[L0,1.056,1.044,.914]],
  nose:[[.150,.060],[.240,.030],[.360,.012],[.560,0],[.720,.008],[.820,.022],[.880,.040]],
  tail:[[.200,.040],[.300,.012],[.450,0],[.700,0],[.900,.016],[1.040,.040]],
  sweep:[.070,.030],
  roof:[[.170,1.030],[.250,1.200],[.360,1.440],[.450,1.630],[.520,1.744],[.620,1.808],[.860,1.840],[1.500,1.858],[2.600,1.860],[3.400,1.850],[3.600,1.836],[3.680,1.792],[3.735,1.680],[3.800,1.450],[3.890,1.120]],pull:.040,
  cabin:{a:.140,b:.590,c:3.620,d:3.900,base:.900,roof:.775,door:1.115,quarter:1.165,drop:.050,closed:true,flat:true,low:.30,crown:.050,round:.090,blend:.20,margin:[.925,.930],trim:.016,header:.090,pillarless:true},
  seat:1.020,trimming:['#1d2320','#2c3430'],cuts:FINE,
  bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*f*f;},
  sideWidth(d,y,{w,axles}){
   // flat sides that lean in a little above a soft crease and tuck under at the sill, a rolled lip round each arch
   let o=0;axles.forEach(([a],i)=>{const q=Math.hypot(d-a,Math.max(0,y-(i?.046:.076)))-(i?.405:.375);o=Math.max(o,.010*smooth((.065-q)/.045));});
   const k=smooth((d-1.0)/.5)*(1-smooth((d-3.70)/.16));
   return w-.010*smooth((y-.93)/.12)-.012*smooth((.62-y)/.24)-.022*smooth((.30-y)/.13)+k*.006*Math.exp(-(((y-.925)/.022)**2))+o;
  },
  hem:(d,open)=>Math.max(open,d<.4?mix(.180,.160,d/.4):d>3.7?mix(.160,.200,smooth((d-3.7)/.3)):.160),floor:d=>d<.4?.180:.150,
 },
};
export const WHEELS12P={
 // bright five-spoke wheels, the spokes widening towards the rim
 dodgevan:{count:5,width:.0330,lip:.026,twist:0,caliper:'#1c1d20',dish:.016,polished:true,hub:true,taper:[.80,1.05,1.45,2.00],cap:'#d9dcdf'},
};

// Points of the outside by (distance from the nose, height) and, on the tail, (across, height), over the crease too.
const outside=ctx=>{
 const {side,rear,pane,screen}=ctx;
 const wall=(d,y,l=0)=>{if(y<=BELT)return side(d,y,l);const p=pane(d,Math.min(y,ctx.rail(d)[1]-.004));return [p[0]+l,p[1],p[2]];};
 const back=(x,y,l=0)=>{
  if(y<=BELT-.020)return rear(x,y,l);
  let lo=0,hi=1;for(let k=0;k<16;k++){const m=(lo+hi)/2;if(screen(2,m,0)[1]>y)lo=m;else hi=m;}
  const w=screen(2,lo,1)[0],p=screen(2,lo,Math.min(1,Math.abs(x)/w));return [x,p[1],p[2]+l];
 };
 return {wall,back};
};

export function features12p(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],lime=[.38,.60,.012],chrome=[steel,CHROME],clear=[.80,.83,.86],ruby=[.74,.030,.022],amber=[.92,.16,.02];
 const beam=(ctx,f,a,b,n,sec,c,m,shape=(u,s)=>s)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t);return sec.map(s=>{const [y,l]=shape(u,s);return f(u,y,l);});}),c,m,(sec[0][0]<sec.at(-1)[0])!==(f===ctx.rear||f===ctx.stern));
 return {
 dodgevan(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx),{wall,back}=outside(ctx);
  const shut=tint(paint,.14),n=hero?24:close?14:hi?12:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?28:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  twin(()=>{
   // ---- face: a low mouth split in two by a bright post, each half framed and barred ----
   blob(prow,[[-.02,.350,.590],[.520,.350,.590],[.570,.372,.572]],[.12,.125,.13],satin,.008,{n:hero?16:close?10:5,across:close?5:3,r0:0,r1:.016,rim:far?null:[.010,...chrome,.012]});
   for(const [a,b] of [[.374,.450],[.486,.562]]){blob(prow,[[.036,a+.006,b-.006],[.050,a,b],[.500,a,b],[.532,a+.014,b-.010]],deep,grille,.014,{n:hero?14:close?10:4,across:3,r0:.006,r1:.008,rim:!hi?null:[.007,...chrome,.024]});
    if(hi)for(let j=1;j<(close?3:2);j++){const y=mix(a,b,j/(close?3:2));line(prow,[[.046,y],[.270,y],[.516,y]],.0042,...chrome,.020);}}
   if(hi)blob(prow,[[-.012,.360,.580],[.012,.360,.580],[.018,.364,.576]],...chrome,.030,{n:3,across:4,r0:0,r1:.004});
   // Big round lamps in bright rings, the turn lamps under them.
   disc(prow,.722,.620,.012,!hi?[[.110,.0005,.010,clear,LENS]]:close?[[.124,.112,.004,...chrome],[.112,.098,.022,...chrome],[.098,.056,.014,clear,LENS],[.056,.0005,.028,clear,LENS]]:[[.118,.098,.016,...chrome],[.098,.0005,.016,clear,LENS]]);
   blob(prow,[[.626,.384,.450],[.640,.378,.456],[.770,.380,.454],[.786,.388,.446]],amber,LENS,.010,{n:8,across:close?4:2,r0:.008,r1:.008,rim:!hi?null:[.006,...chrome,.012]});
   // Chartreuse brackets on the panel under the screen, a long dart over them.
   if(hi){const P=[[.090,.660],[.090,.790],[.130,.826],[.420,.826],[.470,.790],[.500,.700]];line(prow,dense(P,close?.08:.2),.0110,lime,enamel,.004);line(prow,dense([[.080,.654],[.300,.654],[.480,.690]],close?.10:.2),.0070,lime,enamel,.004);}
   // Plain bumpers that turn the corner.
   beam(ctx,prow,0,1.130,n,(far?[[.334,.004],[.270,.070],[.176,-.02]]:[[.334,-.01],[.330,.054],[.316,.074],[.280,.080],[.236,.074],[.200,.056],[.182,.030],[.174,-.03]]),...chrome,(u,[y,l])=>{const k=smooth((u-.80)/.32);return [y,l>0?l*mix(1,.50,k)*(.25+.75*smooth((1.14-u)/.05)):l];});
   beam(ctx,stern,0,1.120,n,(far?[[.334,.004],[.280,.060],[.196,-.02]]:[[.334,-.01],[.330,.040],[.316,.056],[.284,.060],[.246,.054],[.214,.040],[.200,.024],[.194,-.03]]),...chrome,(u,[y,l])=>{const k=smooth((u-.80)/.32);return [y,l>0?l*mix(1,.50,k)*(.25+.75*smooth((1.13-u)/.05)):l];});
   // ---- tail: two doors with a window in each, round lamps at the corners ----
   if(hi)disc(stern,.782,.640,.006,close?[[.070,.058,.016,...chrome],[.058,.026,.012,ruby,LIGHT],[.026,.0005,.020,clear,LENS]]:[[.070,.056,.012,...chrome],[.056,.0005,.014,ruby,LIGHT]]);else disc(stern,.782,.640,.006,[[.066,.0005,.010,ruby,LIGHT]]);
   blob(back,[[.080,1.230,1.520],[.110,1.200,1.545],[.500,1.200,1.545],[.545,1.230,1.515]],[.018,.022,.028],gloss,.004,{n:hero?14:close?10:5,across:close?5:3,r0:.020,r1:.020,rim:far?null:[.012,ink,satin,.012]});
   if(far)return;
   // ---- the frame of the big screen, wipers ----
   if(hi)g.tube([...range(8,t=>{const p=screen(0,mix(.03,.97,t),.965);return [p[0]+.003,p[1]+.004,p[2]-.004];}),...range(8,t=>{const p=screen(0,.985,mix(.95,0,t));return [p[0],p[1]+.004,p[2]-.004];})],.0085,.0065,{sides:hero?6:4,c:steel,m:CHROME});
   if(close)for(const x of [.10])g.tube(range(6,t=>{const p=screen(0,mix(.030,.20,t),mix(x,x+.46,t));return [p[0],p[1]+.012,p[2]-.014];}),.0055,.0045,{sides:5,c:ink,m:satin});
   // ---- flank: the cab door round the arch, its glass in a frame, its handle; painted sill under the glass ----
   {const at=(d,y,l=.003)=>{const p=pane(d,Math.min(y,rail(d)[1]-.012));return [p[0]+l,p[1],p[2]];},P=[[.372,1.150],[.420,1.260],[.500,1.440],[.556,1.560],[.600,1.586],[1.030,1.592],[1.064,1.560],[1.066,1.160],[1.040,1.132],[.390,1.130],[.372,1.150]];
    if(hi)g.tube(dense(P,close?.10:.3).map(([d,y])=>at(d,y,.005)),.0085,.006,{sides:close?6:4,c:steel,m:CHROME});
    if(hi){grid(g,range(close?10:5,t=>{const d=mix(.300,1.140,t);return [1.074,1.102,1.134].map(y=>at(d,y));}),paint,PAINT,true);grid(g,range(4,t=>[1.062,1.182].map(d=>at(d,mix(1.10,1.600,t)))),paint,PAINT);
     line((d,y,l)=>at(d,y,l),[[.790,1.590],[.790,1.134]],.0060,ink,satin,.003);}
    if(hi){line(wall,dense([[1.112,1.640],[1.112,.480]],close?.10:.3),.0055,shut,seal,.004);line(side,[[.330,1.050],[.345,.700],[.420,.470]],.0050,shut,seal,.003);}}
   blob(side,[[.940,.968,.988],[.960,.964,.992],[1.060,.964,.992],[1.076,.970,.986]],...chrome,.018,{n:8,across:3,r0:.008,r1:.008});
   if(hi)line(side,dense([[.180,1.020],[.120,.700],[.110,.330]],.14),.0045,shut,seal,.003);
   // ---- the tail doors' lines ----
   {const [w,y0,y1]=GATE;line(back,dense([[0,y0],[w-.03,y0],[w,y0+.03],[w,1.05],[w-.020,1.30],[w-.050,y1-.05],[w-.09,y1],[0,y1]],.08),.0060,shut,seal,.005);line(back,dense([[0,y0],[0,y1]],.08),.0060,shut,seal,.005);}
   if(hi)line(back,dense([[.090,.700],[.090,.980],[.520,.980],[.540,.700]],.10),.0100,lime,enamel,.005);
   if(hi)drum([.560,.190,3.900],'z',[[.0005,-.30],[.030,-.30],[.030,.12],[.025,.124],[.022,.08],[.0005,.07]],...chrome,close?16:8);
  });
  // The side doors: two leaves in the right side, a pressed line for them on the left, handles.
  if(hi){const [a,b,c,y0,y1]=LEAF,L=(s,p,w=.0055)=>line((d,y,l)=>{const q=wall(d,y,l);return [s*q[0],q[1],q[2]];},dense(p,close?.10:.3),w,shut,seal,.004);
   for(const s of [-1,1]){for(const d of [a,b,c])L(s,[[d,y0],[d,y1-.02]]);L(s,[[a,y0],[c,y0]]);}}
  if(close)for(const s of [-1,1])for(const d of [1.990,2.130])rod([[s*(side(d,.96)[0]+.016),.930,d],[s*(side(d,.96)[0]+.020),.960,d],[s*(side(d,.96)[0]+.016),.990,d]],.009,...chrome,7);
  if(!far){
   if(hi)blob(back,[[.030,.830,.858],[.046,.826,.862],[.150,.826,.862],[.166,.832,.856]],...chrome,.022,{n:8,across:3,r0:.008,r1:.008});
   box(0,.165,2.02,1.40,.030,1.40,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.70,r,d],[.70,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.13],[.080,-.10],[.110,-.02],[.090,.06],[.0005,.10]],steel,METAL,close?20:8);
  }
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.030,.0010],[R-.032,.0060],[R-.046,.0060],[R-.048,.0010]],[.95,.70,.030],enamel);}
  if(hero)tag(ctx,.420,stern(0,.420,.018)[2],1,'VAN 4',[.012,.012,.013],[.70,.86,.14],.230,.076);
 },
 };
}

export function openers12p(kit,{tools,moving,carve,beside,lacquer}){
 const {C,CHROME,METAL,steel,black,rubber,enamel,range,grid}=kit;
 const satin=C(.42,.1,.35),cloth=C(.70,.03,.10),sheen=C(.38,.30,.30),bone=[.62,.64,.58],moss=[.020,.10,.045],lime=[.38,.60,.012],wood=[.40,.20,.075],ink=[.010,.011,.013],chrome=[steel,CHROME];
 return {
 // Two leaves part in the right side, over a planked bay with a bench, a tool chest and a pair of spare wheels.
 dodgevan(ctx,parts){
  const {g,dz,paint,PAINT,side}=ctx,{box,form,rod,drum}=tools(ctx),{wall,back}=outside(ctx),[a,b,c,y0,y1]=LEAF;
  const T=.034,X=side(b,.9)[0]+.004,hinges=[[8,X,1,a],[11,X,1,c]],skin=r=>lacquer(r)&&r[3]>.5?[T,bone,sheen]:null;
  carve(ctx,[{pick:([x,y,d],t)=>t<parts.cabin&&y>BELT-.040&&Math.abs(x)<.850&&d>1.16&&d<3.86}],kit);
  for(const [p,q,j] of [[a,b,0],[b,c,1]])carve(ctx,[{pick:([x,y,d])=>x>.60&&d>p-.4&&d<q+.4&&y>y0-.3&&y<y1+.12&&Math.abs(x-wall(d,y)[0])<.06,cut:beside([[p,y0],[q,y0],[q,y1],[p,y1]]),hinge:hinges[j],back:skin,jamb:([x,y,d])=>Math.abs(d-b)<.002?null:[x-.050,y,d]}],kit);
  hinges.forEach((hinge,j)=>moving(ctx,hinge,()=>{const p=j?b+.050:a+.050,q=j?c-.050:b-.050;
   for(const [v0,v1] of [[.380,.980],[1.120,1.620]])grid(g,range(8,t=>range(8,u=>{const o=wall(mix(p,q,t),mix(v0,v1,u)),e=Math.min(1,8*t,8*(1-t),8*u,8*(1-u));return [o[0]-T-.004-.016*e,o[1],o[2]];})),v0<1?moss:bone,v0<1?cloth:sheen,true);
   for(const y of [.500,.680,.860])box(wall((p+q)/2,y)[0]-T-.024,y,(p+q)/2,.010,.020,q-p-.08,lime,enamel);
   box(X-.095,1.050,(p+q)/2,.030,.030,q-p,...chrome);}));
  const F=.420,Z0=1.240,Z1=3.740,at=(x,y,d)=>[x,y,dz(d)],inner=(d,y)=>wall(d,y)[0]-.050,top=d=>ctx.rail(d)[1]-.050;
  // planks with bright strips, a step at the doors, boxes over the wheels
  for(let j=0;j<10;j++){const x=-.800+j*.160;grid(g,range(2,t=>[.004,.156].map(o=>at(x+o,F,mix(Z0,Z1,t)))),wood.map(v=>v*(j%2?1:.82)),sheen,true);if(j)box(x,F+.001,(Z0+Z1)/2,.008,.006,Z1-Z0,steel,METAL);}
  grid(g,range(4,t=>{const d=mix(a,c,t);return [at(.800,F,d),at(.880,F-.01,d),at(.885,y0,d),at(side(d,y0)[0]-.004,y0-.001,d)];}),steel,METAL,true);
  for(const s of [-1,1])form(s*.720,[[2.740,.20,F,.66],[2.800,.26,F,.72],[3.540,.26,F,.72],[3.600,.20,F,.66]],moss,sheen,{e:6,seg:14});
  // walls: ribbed below, plain panels above with a lime line between; roof lining and hoops; the tail and the bulkhead
  for(const s of [-1,1])for(const [p,q] of s<0?[[Z0,Z1]]:[[Z0,a-.004],[c+.004,Z1]]){const m=Math.max(4,Math.round((q-p)*20));
   grid(g,range(m,t=>{const d=mix(p,q,t),r=(Math.round(t*m)%2)*.010;return [F,.740,1.060].map(y=>at(s*(inner(d,y)-r),y,d));}),moss,cloth,s>0);
   grid(g,range(6,t=>{const d=mix(p,q,t);return range(4,v=>{const y=mix(1.060,Math.max(1.10,top(d)-.030),v);return at(s*inner(d,y),y,d);});}),bone,sheen,s>0);
   box(s*(inner((p+q)/2,1.06)-.006),1.060,(p+q)/2,.014,.024,q-p-.02,lime,enamel);}
  grid(g,range(10,t=>range(6,u=>{const d=mix(1.130,3.560,t),x=mix(-.735,.735,u);return at(x,top(d)+.020-.030*(x/.735)**2,d);})),bone,cloth,true);
  for(const d of [1.60,2.30,3.00])rod(range(8,u=>{const x=mix(-.740,.740,u);return [x,top(d)+.014-.032*(x/.74)**2,d];}),.011,...chrome,6);
  grid(g,range(5,u=>range(4,t=>{const y=mix(F,1.660,t),x=mix(-.800,.800,u)*(y>1.2?.92:1);return at(x,y,Math.min(Z1,back(Math.min(.6,Math.abs(x)),y)[2]-dz(0)-.055));})),bone,sheen,true);
  // a long bench on the far wall, a chest of drawers, two spare wheels against the tail
  form(-.600,[[1.420,.40,F,.720],[1.450,.46,F,.770],[2.560,.46,F,.770],[2.590,.40,F,.720]],lime.map(v=>v*.7),cloth,{e:6,seg:18});grid(g,range(12,t=>[.80,1.02].map(y=>at(-(inner(2,y)-.030-.020*Math.abs(Math.sin(t*6*Math.PI))),y,mix(1.440,2.570,t)))),lime.map(v=>v*.7),cloth,false);
  box(.420,F+.250,2.980,.46,.50,.42,[.62,.020,.020],enamel);for(let j=0;j<4;j++){box(.420,F+.080+j*.115,2.766,.42,.100,.010,[.74,.030,.030],enamel);box(.420,F+.100+j*.115,2.756,.20,.012,.012,...chrome);}
  for(const [x,d] of [[-.140,3.40],[.060,3.58]]){drum([x,F+.300,d],'z',[[.150,-.075],[.290,-.070],[.300,-.040],[.300,.040],[.290,.070],[.150,.075]],ink,rubber,28);drum([x,F+.300,d-.050],'z',[[.0005,-.034],[.040,-.034],[.052,-.010],[.130,.004],[.150,-.024],[.158,-.024]],...chrome,24);}
  // the backs of the seats, the engine's cover between them, the cab's floor
  for(const s of [-1,1]){form(s*.440,[[1.060,.42,.62,.930],[1.100,.48,.60,.960],[1.200,.48,.60,1.200],[1.230,.42,.62,1.240]],moss,cloth,{e:4,seg:18});}
  form(0,[[.560,.32,F,.860],[.620,.40,F,.920],[1.220,.40,F,.900],[1.280,.32,F,.820]],moss,cloth,{e:5,seg:16});
  grid(g,range(2,t=>range(3,u=>at(mix(-.84,.84,u),F-.004,mix(.300,Z0,t)))),black,rubber);void satin;
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES12P,wheels:WHEELS12P,features:features12p,openers:openers12p};
