// A gold fastback of the 2010 Red Line Club cars, in the form of road17.js: a blown eight standing through the bonnet, brows
// over the wheels, a scallop pressed into each flank, louvres on the quarters, a tail that kicks up. From photographs of the
// casting; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const L0=4.900,HOLE=[.660,1.500],HALF=.400;
const SEAM=[[2.105,1.100],[2.080,.950],[2.070,.480],[2.095,.445],[3.110,.445],[3.145,.480],[3.160,.700],[3.140,1.140]];

export const SHAPES10B={
 rodger:{
  thin:true,front:.920,length:L0,fairing:.12,crisp:.012,clearance:.044,ownDoors:true,eye:.10,
  shoulder:[.130,.080],sill:.400,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.34),b=1-smooth((L0-d)/.34);return [.130-.070*e-.060*b,.080-.040*e-.030*b];},
  arches:[[.395,.012,0,1],[.462,.012,0,1]],
  body:[[0,.800,.790,.830],[.05,.822,.812,.856],[.20,.850,.842,.890],[.50,.882,.876,.922],[1.00,.912,.904,.956],[1.60,.924,.936,.992],[2.10,.924,.976,1.026],[2.70,.926,1.020,1.044],[3.10,.936,1.056,1.062],[3.50,.956,1.080,1.078],[3.90,.962,1.080,1.072],[4.30,.944,1.056,1.050],[4.65,.916,1.044,1.050],[4.82,.896,1.056,1.072],[L0,.884,1.064,1.084]],
  nose:[[.430,.190],[.500,.110],[.570,.060],[.640,.024],[.720,.004],[.780,.004],[.830,.030]],
  tail:[[.470,.260],[.560,.180],[.660,.110],[.760,.066],[.860,.036],[.960,.012],[1.060,0]],
  sweep:[.150,.070],
  roof:[[2.040,1.030],[2.180,1.150],[2.320,1.262],[2.440,1.330],[2.600,1.368],[2.840,1.386],[3.060,1.376],[3.300,1.340],[3.560,1.278],[3.820,1.206],[4.040,1.142],[4.240,1.080],[4.330,1.056]],pull:.075,
  cabin:{a:1.990,b:2.450,c:3.260,d:4.300,base:.800,roof:.560,door:3.100,quarter:3.180,drop:.450,crown:.030,round:.150,blend:.24,margin:[.920,.800],trim:.010,header:.080,frit:.900},
  seat:2.86,trimming:['#3a2a20','#2c2019'],cuts:FINE,
  lid:{start:HOLE[0],end:HOLE[1],half:()=>HALF,open:.42},
  // (the middle of the bonnet stands a little above its wings)
  bonnet:(d,x,{yc,yh,t,f})=>yc+(yh-yc)*f*f+.012*(1-smooth((x-.520)/.060))*smooth((d-.12)/.20),
  sideWidth(d,y,{w,t,top,axles}){
   // A broad brow over each wheel; the scallop: a hollow along the door, blunt behind the front wheel, a point at the rear.
   let o=0;axles.forEach(([a,r],i)=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,[.030,.040][i]*smooth((.230-q)/.170)*smooth((top-.010-y)/.08));});
   const k=smooth((d-1.480)/.060)*(1-smooth((d-2.960)/.140))*smooth((.880-y)/.030)*smooth((y-.500)/.030);
   return w-.016-.046*smooth((.60-y)/.22)-.022*unit((y-.84)/.20)**2-.008*bump(y-.70,.14)-.014*k+o;
  },
  hem:(d,open)=>Math.max(open,d<.56?mix(.520,.440,smooth(d/.50)):d>4.40?mix(.440,.560,smooth((d-4.40)/.46)):.420),floor:d=>d<.52?.480:d>4.4?.520:.400,
 },
};
export const WHEELS10B={
 // five bright wedges, broad at the lip, over a dark well
 rodger:{count:5,width:.0400,lip:.030,twist:0,caliper:'#1c1d20',dish:.012,polished:true,hub:true,taper:[.60,.95,1.45,2.05],cap:'#d9dcdf'},
};

// A blown eight that stands through a bonnet, larger than life: K its scale, up and mid its foot and its middle on the lid, foot
// the floor of the well it stands in; horns: eight open trumpets in place of two carburettors;
// scoop: a box with three round butterflies in its mouth, of the colour of their plates, instead of either.
export function tower10(kit){
 const {C,CHROME,METAL,steel,rubber,enamel,grille,seal,range,grid}=kit,{shop}=clubTools(kit);
 const satin=C(.42,.1,.35),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME];
 return (ctx,{hole,half,K,up,mid,foot=.62,horns=false,scoop=null,well=true})=>{
  const {g,hero,close,hi,far,bonnet,dz,line,twin}=ctx,{rod,drum}=shop(ctx);
  const Y=y=>up+(y-.56)*K,D=d=>mid+(d-.81)*K,P=([x,y,d])=>[x*K,Y(y),D(d)];
  const bar=(p,r,...z)=>rod(p.map(P),r*K,...z),turn=(p,axis,prof,...z)=>drum(P(p),axis,prof.map(([r,o])=>[r*K,o*K]),...z);
  const form=(x,rows,c,m,{e=4,seg=14}={})=>g.loft(rows.map(([d,w,bot,top])=>({x:x*K,z:dz(D(d)),w:w*K,bot:Y(bot),top:Y(top),e})),{seg:far?6:hero?seg:close?10:hi?8:4,sub:1,c,m});
  // (well: what it stands in: dark walls and a floor, a thin rolled edge round the opening)
  if(well){const [a,b]=hole,rim=[[a,-half],[a,half],[b,half],[b,-half],[a,-half]].flatMap(([d,x],i,all)=>i?range(4,t=>[mix(all[i-1][0],d,t),mix(all[i-1][1],x,t)]).slice(1):[[d,x]]);
   grid(g,rim.map(([d,x])=>{const q=bonnet(d,x);return [[q[0],q[1]-.004,q[2]],[q[0],foot,q[2]]];}),ink,satin,true);
   grid(g,[a,b].map(d=>[-half,half].map(x=>[x,foot,dz(d)])),deep,satin,true);
   if(hi)line(bonnet,rim,.0080,deep,seal,.004);}
  twin(()=>{
   if(!far){const v=g.n;g.loft([[.540,.150],[.562,.185],[1.090,.185],[1.112,.150]].map(([d,w])=>({z:dz(D(d)),x:0,w:w*.86*K,top:.054*K,bot:-.054*K,e:3.6})),{seg:close?16:hi?12:8,sub:1,c:steel,m:CHROME});
    // covers lying over on their banks, ribbed along the top, four bolts in each
    const a=-.62,co=Math.cos(a),sn=Math.sin(a);if(close)for(let j=0;j<7;j++)g.loft([.590,1.062].map(d=>({z:dz(D(d)),x:(-.108+j*.036)*K,w:.007*K,top:.061*K,bot:.040*K,e:3})),{seg:5,sub:1,c:steel,m:CHROME});
    for(let i=v;i<g.n;i++){const o=i*17,x=g.v[o],y=g.v[o+1],nx=g.v[o+3],ny=g.v[o+4];g.v[o]=.290*K+x*co-y*sn;g.v[o+1]=Y(.704)+x*sn+y*co;g.v[o+3]=nx*co-ny*sn;g.v[o+4]=nx*sn+ny*co;}
    if(hi)for(let j=0;j<4;j++){const d=.585+j*.145;bar([[.330,.640,d],[.400,.610,d+.02],[.428,.586,d+.07],[.436,.578,d+.150]],.024,...chrome,close?10:5);
     if(close){turn([.436,.578,d+.151],'z',[[.024,-.004],[.018,-.010],[.0005,-.012]],deep,satin,10);bar([[.300,.760,d+.04],[.260,.850,d+.05],[.130,.840,1.150]],.0055,ink,rubber,5);turn([.302,.752,d+.04],'y',[[.018,-.02],[.018,.020],[.0005,.026]],ink,rubber,8);}}}
  });
  form(0,[[.560,.27,.480,.740],[.580,.30,.470,.752],[1.090,.30,.470,.752],[1.112,.27,.480,.740]],coal,satin,{e:5,seg:14});
  form(0,[[.580,.190,.740,.880],[.602,.225,.735,.895],[1.060,.225,.735,.895],[1.082,.190,.740,.880]],...chrome,{e:4,seg:hero?24:16});
  if(hi)for(let j=0;j<(close?9:6);j++){const d=.632+j*(close?.0492:.078);form(0,[[d-.012,.228,.740,.898],[d-.007,.250,.732,.908],[d+.007,.250,.732,.908],[d+.012,.228,.740,.898]],...chrome,{e:4,seg:hero?20:10});}
  turn([0,.835,.545],'z',[[.0005,-.046],[.044,-.046],[.074,-.040],[.074,.040]],...chrome,close?22:hi?18:8);turn([0,.600,.530],'z',[[.0005,-.026],[.060,-.026],[.090,-.022],[.090,.045]],...chrome,close?22:hi?18:8);
  if(!far){twin(()=>grid(g,[[.077,.840],[.093,.600]].map(([x,y])=>[[x*K,Y(y),dz(D(.504))],[x*K,Y(y),dz(D(.566))]]),ink,rubber));if(close)for(const x of [-.150,.155])turn([x,.700,.545],'z',[[.0005,-.034],[.040,-.032],[.046,-.024],[.046,.02]],...chrome,16);}
  if(horns){
   // eight open trumpets in two rows on a flat plate, a fuel rail along each row
   form(0,[[.610,.200,.890,.925],[.625,.220,.886,.930],[1.040,.220,.886,.930],[1.055,.200,.890,.925]],...chrome,{e:5,seg:14});
   twin(()=>{for(let j=0;j<4;j++){const d=.672+j*.107,m=close?16:hi?8:5,x=.078,r=[[.030,.925],[.028,1.000],[.031,1.040],[.043,1.072],[.046,1.076],[.041,1.074],[.027,1.040],[.0005,1.000]];
     grid(g,(hi?r:[r[0],r[2],r[4],r[7]]).slice(0,-1).map(([q,y])=>range(m,t=>{const a=t*2*Math.PI;return [(x+q*Math.cos(a))*K,Y(y),dz(D(d+q*Math.sin(a)))];})),...chrome);if(hi)turn([x,1.000,d],'y',[[.031,-.004],[.0005,0]],deep,grille,m);}
    if(hi)bar([[.128,.965,.640],[.134,.965,.840],[.128,.965,1.030]],.009,...chrome,6);});
   return;
  }
  if(scoop){
   // a low box that leans forward over a flat plate, its mouth full of three round plates on one spindle
   form(0,[[.610,.200,.890,.925],[.625,.220,.886,.930],[1.040,.220,.886,.930],[1.055,.200,.890,.925]],...chrome,{e:5,seg:14});
   form(0,[[.560,.236,.930,1.082],[.572,.244,.926,1.090],[.700,.240,.926,1.078],[.940,.220,.926,1.030],[1.040,.200,.926,.985],[1.052,.180,.930,.970]],...chrome,{e:6,seg:hero?22:14});
   grid(g,[.944,1.070].map(y=>[-.222,.222].map(x=>[x*K,Y(y),dz(D(.5585))])),deep,grille,true);
   for(const x of [-.146,0,.146]){turn([x,1.007,.5575],'z',[[.0005,-.006],[.054,-.004],[.054,.006]],scoop,enamel,close?24:hi?14:7);if(hi)turn([x,1.007,.5560],'z',[[.066,-.002],[.062,-.008],[.056,-.008],[.055,.004]],...chrome,close?24:14);}
   if(hi)bar([[-.226,1.007,.548],[.226,1.007,.548]],.007,...chrome,6);if(close)twin(()=>{bar([[.232,1.007,.560],[.250,.990,.640],[.244,.940,.760]],.008,...chrome,6);for(const d of [.640,.780,.920])turn([.247,.985,d],'x',[[.0005,-.014],[.010,-.012],[.010,.004],[.0005,.006]],...chrome,8);});
   return;
  }
  // two carburettors on a plate, each under its own flat hat: rows of ports along the flanks
  form(0,[[.610,.170,.890,.930],[.625,.190,.886,.934],[1.040,.190,.886,.934],[1.055,.170,.890,.930]],...chrome,{e:5,seg:14});
  for(const [k,d] of [.720,.940].entries()){
   form(0,[[d-.074,.130,.930,1.010],[d-.066,.142,.928,1.014],[d+.066,.142,.928,1.014],[d+.074,.130,.930,1.010]],...chrome,{e:5,seg:12});
   form(0,[[d-.094,.168,1.012,1.072],[d-.084,.192,1.008,1.082],[d+.084,.192,1.008,1.082],[d+.094,.168,1.012,1.072]],...chrome,{e:5,seg:16});
   if(!hi)continue;
   twin(()=>{for(let j=0;j<(close?4:2);j++)turn([.186,.972,d-.048+j*(close?.032:.09)],'x',[[.0005,-.050],[.012,-.050],[.013,.012],[.0005,.013]],...chrome,close?9:5);if(close)bar([[.150,.962,d-.055],[.196,.962,d-.055],[.196,.962,d+.055],[.150,.962,d+.055]],.0055,ink,rubber,5);});
   if(close)turn([0,1.080,d],'y',[[.030,-.004],[.026,.008],[.010,.012],[.008,.026],[.0005,.028]],...chrome,14);
   if(!k)grid(g,[1.022,1.066].map(y=>[-.120,.120].map(x=>[x*K,Y(y),dz(D(d-.0945))])),deep,grille,true);}
  if(hi)twin(()=>bar([[.200,.950,.660],[.222,.960,.780],[.222,.960,.960]],.008,...chrome,6));
 };
}

export function features10b(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,rubber,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit),tower=tower10(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 return {
 rodger(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?20:close?14:hi?12:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?24:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  tower(ctx,{hole:HOLE,half:HALF,K:1.38,up:.875,mid:1.075});
  twin(()=>{
   // ---- nose: a dark grille the width of the car in a bright loop, paired lamps at its ends, two slim blades under it ----
   blob(prow,[[-.02,.600,.775],[.700,.600,.775],[.780,.622,.760]],...chrome,.010,{n,across:4,r0:0,r1:.028,rim:!hi?null:[.013,...chrome,.026]});
   blob(prow,[[-.02,.616,.760],[.694,.616,.760],[.764,.634,.746]],deep,satin,.016,{n,across:4,r0:0,r1:.020});
   if(hi)for(let j=0;j<(close?5:3);j++){const y=mix(.636,.740,j/(close?4:2));line(prow,range(close?10:5,t=>[t*.435,y]),close?.0042:.006,[.42,.43,.45],METAL,.022);}
   if(hi)line(prow,[[0,.616],[0,.760]],.012,...chrome,.026);
   for(const [x,r] of [[.535,.058],[.678,.058]])disc(prow,x,.688,.018,!hi?[[r,.0005,.006,clear,LENS]]:close?[[r+.010,r+.002,.006,...chrome],[r+.002,r-.008,.016,...chrome],[r-.008,r*.5,.008,clear,LENS],[r*.5,.0005,.016,clear,LENS]]:[[r+.006,r-.006,.012,...chrome],[r-.006,.0005,.012,clear,LENS]]);
   for(const [y,h] of [[.572,.022],[.500,.026]])blob(prow,[[-.02,y-h,y+h],[.780,y-h,y+h],[.850,y-h*.6,y+h*.8]],...chrome,.030,{n,across:hi?5:3,r0:0,r1:.018});
   if(hi)blob(prow,[[.300,.455,.600],[.312,.448,.608],[.350,.448,.608],[.362,.455,.600]],...chrome,.052,{n:6,across:4,r0:.010,r1:.010});
   if(hi)blob(prow,[[.600,.524,.546],[.720,.524,.546]],[.98,.36,.02],LENS,.020,{n:6,across:2,r0:.006,r1:.006});
   // ---- tail: one long red lamp in a dark band, a bright blade across below it ----
   blob(stern,[[-.02,.780,.960],[.740,.780,.960],[.800,.800,.944]],ink,satin,.006,{n,across:4,r0:0,r1:.024,rim:!hi?null:[.010,...chrome,.018]});
   for(const a of [.090,.300,.510])blob(stern,[[a,.812,.928],[a+.012,.804,.936],[a+.178,.804,.936],[a+.190,.812,.928]],ruby,LIGHT,.016,{n:close?10:5,across:3,r0:.010,r1:.010,rim:!hi?null:[.0055,...chrome,.022]});
   blob(stern,[[-.02,.640,.735],[.760,.640,.735],[.840,.655,.722]],...chrome,.034,{n,across:hi?5:3,r0:0,r1:.030});
   if(hi)blob(stern,[[-.150,.545,.625],[-.140,.541,.629],[.140,.541,.629],[.150,.545,.625]],ink,satin,.004,{n:8,across:3,r0:.004,r1:.004});
   // ---- bright line round the side window ----
   {const F=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.030,B=d=>mix(1.046,1.086,unit((d-2.1)/1));
    line(F,[[2.170,B(2.17)],[2.260,1.130],[2.360,1.205],[2.440,T(2.44)-.006],...range(close?6:3,t=>{const d=mix(2.52,2.960,t);return [d,T(d)];}),[3.040,T(3.04)-.030],[3.080,1.210],[3.082,1.130],[3.060,B(3.06)],[2.600,B(2.6)],[2.170,B(2.17)]],!hi?.014:.0075,...chrome,.006);}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- four raised louvres on the quarter, behind the glass ----
   for(let j=0;j<4;j++){const d=3.250+j*.105,b=S.roof.reduce((q,[e,y],i,R)=>i&&e>=d&&R[i-1][0]<d?mix(R[i-1][1],y,(d-R[i-1][0])/(e-R[i-1][0])):q,1.2),y0=1.112,y1=b-.052;if(y1-y0<.03)continue;
    rod([[0,y0,0],[.030,mix(y0,y1,.5),0],[.055,y1,0]].map(([u,y])=>{const q=pane(d+u,y);return [q[0]+.002,q[1],q[2]-dz(0)];}),.013,paint,PAINT,close?7:4);}
   // ---- bonnet: its shut line, two rows of slots at the cowl, wipers, pins; the lid of the boot ----
   line(bonnet,[[.120,0],[.120,.560],...range(6,t=>[mix(.140,1.900,t),mix(.600,.760,t)]),[1.930,.700],[1.945,0]],.0060,deep,seal,.004);
   for(let j=0;j<(close?12:6);j++){const d=1.560+j*(close?.028:.056);line(bonnet,[[d,.430],[d+.006,.560]],.0070,shut,seal,.004);}
   for(const x of [.500])drum([x,bonnet(.280,x)[1]+.004,.280],'y',[[.018,-.004],[.018,.004],[.008,.008],[.0005,.009]],...chrome,close?14:7);
   if(close)rod([[.20,1.044,2.000],[.30,1.066,2.050],[.06,1.090,2.085]],.0050,ink,satin,5);
   line(bonnet,dense([[4.370,0],[4.370,.620],[4.410,.660],[4.860,.640]],.12),.0044,shut,seal,.004);
   // ---- flank: door, handle, filler, sill ----
   line(side,dense(SEAM.map(([d,y])=>[d,Math.min(y,d<3?1.0:1.075)]),close?.10:.18),.0055,shut,seal,.004);
   blob(side,[[2.920,.930,.962],[2.934,.925,.967],[3.040,.930,.970],[3.054,.935,.966]],...chrome,.008,{n:8,across:3,r0:.010,r1:.010});
   rod([[.800,.420,1.430],[.830,.420,2.300],[.800,.420,3.250]],.026,...chrome,close?9:6);
   rod([[.790,1.050,2.200],[.900,1.066,2.190],[.945,1.090,2.180]],.009,...chrome);g.loft([[-.055,.30],[-.036,.78],[.012,1],[.024,.96]].map(([v,k])=>({z:dz(2.165+v),x:.955,w:.090*k,top:1.105+.044*k,bot:1.105-.044*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});
   for(const x of [.440])drum([x,.460,4.660],'z',[[.0005,-.40],[.036,-.40],[.036,.12],[.031,.124],[.028,.08],[.0005,.07]],...chrome,close?16:8);
  });
  if(!far){
   box(0,.390,2.420,1.36,.040,2.05,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.70,r,d],[.70,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.014,.0010],[R-.016,.0060],[R-.036,.0060],[R-.038,.0010]],[.72,.016,.020],enamel);}
  if(hero)tag(ctx,.585,stern(0,.585,.016)[2],1,'SLIP 73',[.012,.012,.013],[.86,.86,.84],.230,.070);
 },
 };
}

export function openers10b(kit,{doors}){
 return {
 // Two long doors (the casting's are fixed).
 rodger(ctx,parts){doors(ctx,parts,{seam:SEAM,post:2.300,hinge:[8,.980,.66,2.110],wide:[.560,1.000],shelf:.22,top:8.9,tub:{w:.74,y0:.440,d0:1.900,d1:3.300,cushion:.18,ty:.08,rug:[.050,.040,.032]}});},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES10B,wheels:WHEELS10B,features:features10b,openers:openers10b};
