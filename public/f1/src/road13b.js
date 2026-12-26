// The fastback of 1969 on big wheels, one of the 2013 Red Line Club releases, on the body and over the engine of the 1970
// car in road24b.js: four round lamps, a scoop on the bonnet and one on each haunch, a stripe that turns back on itself.
// From photographs of the casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {SHAPES24B,openers24b} from './road24b.js?v=2';
import {square} from './muscle-lines.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const BASE=SHAPES24B.boss302,L0=BASE.length;

export const SHAPES13B={
 mustang69:square({...BASE,sill:.170,trimming:['#17181b','#24262b'],
  cabin:{...BASE.cabin,quarter:3.250,chrome:true},
  bonnet(d,x,{yc,yh,t,f}){
   // the lid; a low lip at the end of the deck
   const lid=smooth((d-.130)/.03)*(1-smooth((d-1.47)/.05));
   return yc+(yh-yc)*f*f+.005*lid*(1-smooth((x-.660)/.020))+.034*smooth((d-4.38)/.30);
  },
  sideWidth(d,y,{w,t,top,axles}){
   // round flanks with a crease along them, a slim lip round each wheel, full hips
   let o=0;axles.forEach(([a,r],k)=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,(k?.026:.022)*smooth((.110-q)/.085)*smooth((top-.010-y)/.09));});
   const [f,b]=axles,c=y-mix(.640,.700,unit((d-1)/2.4)),k=smooth((d-.6)/.5)*(1-smooth((d-4.2)/.4)),hip=.024*bump(d-3.55,.55)*smooth((y-.40)/.25),mid=d>f[0]&&d<b[0]?1:0;
   return w-.010-.026*unit((y-.70)/.22)**2-.040*smooth((.52-y)/.26)+k*(c>0?.010*Math.exp(-c/.06):.010*bump(c,.05))+hip+Math.max(o,mid*.020*smooth((.290-y)/.035));
  },
 },{nose:[.806,.812,.885],face:[[0,.60,.500,.720,-.035],[.70,.98,.480,.740,.020,.07,.05]]}),
};
export const WHEELS13B={
 // five long flat spokes out to a thin lip
 mustang69:{count:5,width:.0290,lip:.020,twist:0,caliper:'#33363a',dish:.034,polished:true,hub:true,taper:[1.25,1.05,1.0,1.10],cap:'#c9cccf'},
};

export function features13b(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,red,enamel,grille,seal,range,tint,grid}=kit,{shop}=clubTools(kit),{dense}=forms26(kit),{tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],clear=[.80,.83,.86],chrome=[steel,CHROME],silver=C(.30,.80,.20);
 const beam=(ctx,f,a,b,n,sec,c,m,shape=(u,s)=>s)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t);return sec.map(s=>{const [y,l]=shape(u,s);return f(u,y,l);});}),c,m,(sec[0][0]<sec.at(-1)[0])!==(f===ctx.rear||f===ctx.stern));
 return {
 mustang69(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?26:close?16:hi?10:5,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?28:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  const lamp=(x,y,r,l)=>disc(prow,x,y,l,far?[[r,.0005,.004,clear,LENS]]:close?[[r*1.16,r*1.02,.004,...chrome],[r*1.02,r*.92,.010,...chrome],[r*.92,r*.45,.006,clear,LENS],[r*.45,.0005,.014,clear,LENS]]:[[r*1.1,r*.92,.006,...chrome],[r*.92,.0005,.008,clear,LENS]]);
  twin(()=>{
   // Nose: a dark mouth of fine bars, a lamp inside each end of it; the outer lamps stand in deep square pockets in the wing tips.
   blob(prow,[[-.02,.460,.664],[.600,.460,.664],[.655,.466,.658]],coal,satin,.003,{n,across:5,r0:0,r1:.016,rim:[.008,...chrome,.014]});
   if(hi)for(let j=1;j<(hero?9:close?7:4);j++){const y=mix(.460,.664,j/(hero?9:close?7:4));line(prow,[[0,y],[.320,y],[.645,y]],.0032,[.13,.135,.14],METAL,.010);}
   if(close)for(let j=0;j<(hero?14:8);j++){const x=.020+j*(hero?.0350:.0620);line(prow,[[x,.468],[x,.656]],.0022,[.05,.052,.056],satin,.009);}
   lamp(.572,.562,.066,.016);
   blob(prow,[[.690,.476,.646],[.830,.476,.646],[.850,.486,.636]],ink,satin,.003,{n:close?8:4,across:3,r0:.014,r1:.018,rim:[.009,paint,PAINT,.015]});lamp(.768,.561,.070,.008);
   // Bumper: a slim plated blade that wraps the corners; below it a painted valance with a slot, and a splitter that reaches out.
   beam(ctx,prow,0,1.140,n,far?[[.444,.004],[.400,.050],[.356,-.01]]:[[.446,-.006],[.442,.030],[.426,.048],[.400,.054],[.376,.046],[.362,.028],[.358,-.01]],...chrome,(u,[y,l])=>{const k=smooth((u-.74)/.34);return [y+.024*k,l>0?l*mix(1,.5,k)*(.25+.75*smooth((1.15-u)/.05)):l];});
   blob(prow,[[-.02,.286,.334],[.480,.286,.334],[.530,.300,.328]],deep,grille,.004,{n:close?12:5,across:3,r0:0,r1:.012,rim:far?null:[.006,paint,PAINT,.008]});
   {const at=x=>{const e=smooth((x-.460)/.260);return [[.040+.17*e,.136],[.030+.17*e,.148],[.046+.17*e,.160],[.250,.214],[.300,.200]];};
    grid(g,range(n,t=>{const x=mix(0,.780,t);return at(x).map(([d,y])=>[x,y,dz(d)]);}),steel,silver,true);grid(g,range(n,t=>{const x=mix(0,.780,t),q=at(x);return [q[0],q[4]].map(([d,y])=>[x,y,dz(d)]);}),steel,silver);}
   // Tail: three upright lamps a side, each a rounded bar in a bright frame, on the painted panel; a slim bumper.
   for(const x of [.440,.570,.700]){const at=(v,u,l)=>stern(x+u,v,l);blob(at,[[.566,-.046,.046],[.734,-.046,.046]],[.70,.026,.020],LIGHT,.012,{n:hero?14:close?9:4,across:close?5:2,r0:.030,r1:.030,rim:far?null:[.010,...chrome,.020]});if(close)line(at,[[.580,0],[.720,0]],.0045,...chrome,.021);}
   beam(ctx,stern,0,1.100,n,far?[[.516,.004],[.470,.050],[.424,-.01]]:[[.518,-.006],[.514,.030],[.498,.048],[.470,.054],[.444,.046],[.430,.028],[.426,-.01]],...chrome,(u,[y,l])=>{const k=smooth((u-.72)/.32);return [y+.020*k,l>0?l*mix(1,.5,k)*(.25+.75*smooth((1.11-u)/.05)):l];});
   if(far)return;
   blob(stern,[[-.02,.300,.386],[.300,.300,.386],[.330,.312,.378]],ink,satin,.010,{n:6,across:3,r0:0,r1:.012});
   rod([[.540,.236,4.30],[.540,.244,4.660]],.028,...chrome);if(close)drum([.540,.244,4.662],'z',[[.027,.002],[.020,-.03],[.0005,-.032]],deep,satin,14);
   // ---- bonnet: shut line, the mouth of the scoop, louvred cowl ----
   line(bonnet,[[.124,0],[.124,.630],[.146,.656],...range(hi?6:3,t=>[mix(.18,1.440,t),mix(.660,.676,t)]),[1.462,.660],[1.468,0]],.0062,shut,seal,.003);
   {// a flat black scoop, its mouth cut square and dark, a spearhead lying ahead of it
    const W=d=>mix(.205,.155,unit((d-.700)/.660)),H=d=>mix(.046,.020,unit((d-.700)/.660))*(1-smooth((d-1.320)/.060)),D=close?[.700,.712,.80,.95,1.10,1.25,1.32,1.35,1.385]:[.700,1.0,1.32,1.385];
    grid(g,D.map(d=>[[0,1],[.45,1],[.86,.97],[.96,.86],[1.03,.45],[1.08,-.05]].map(([k,h])=>bonnet(d,k*W(d),h*H(d)+.001))),ink,gloss);
    grid(g,[.94,.10].map(h=>[0,.5,.93].map(k=>bonnet(.6985,k*.205,h*.046))),deep,satin,true);if(close)line(bonnet,[[.697,-.0005],[.697,.0005]],.006,ink,gloss,.024);
    grid(g,[[.360,.004],[.45,.070],[.56,.130],[.690,.196]].map(([d,w])=>[0,.5,.94,1].map((k,i)=>bonnet(d,k*w,i===3?-.001:.0050))),ink,gloss);}
   if(hi)for(let j=0;j<(close?14:7);j++){const x=.120+j*(close?.0360:.072);line(bonnet,[[1.512,x],[1.562,x]],.0070,shut,seal,.004);}
   if(close)rod([[.28,.918,1.590],[.34,.950,1.670],[.08,.990,1.760]],.0050,ink,satin,5);
   // ---- glass: bright edges ----
   if(hi)g.tube([...range(6,t=>{const p=screen(0,mix(.01,.97,t),.975);return [p[0]+.003,p[1]+.006,p[2]];}),...range(6,t=>{const p=screen(0,.985,mix(.95,0,t));return [p[0],p[1]+.006,p[2]];})],.0085,.0065,{sides:hero?6:4,c:steel,m:CHROME});
   if(hi)g.tube([...range(6,t=>{const p=screen(2,mix(.03,.94,t),.970);return [p[0]+.003,p[1]+.006,p[2]];}),...range(6,t=>{const p=screen(2,.95,mix(.95,0,t));return [p[0],p[1]+.006,p[2]];})],.0080,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];};line(P,range(3,t=>[mix(2.900,2.915,t),mix(.915,1.150,t)]),.0120,ink,satin,.006);}
   // ---- flank: door, handle, the scoop on the haunch, side lamps ----
   const door=[[1.800,.860],[1.780,.790],[1.790,.420],[1.812,.260],[1.834,.222],[3.020,.222],[3.056,.254],[3.066,.780],[3.050,.868]];
   if(hi)line(side,close?dense(door,.12):door,.0050,shut,seal,.004);
   blob(side,[[2.820,.752,.776],[2.845,.748,.780],[2.980,.754,.774],[3.000,.756,.772]],...chrome,.020,{n:12,across:3,r0:.008,r1:.006});
   {const k=t=>.042*(1-smooth(t))*Math.sqrt(1),D=close?[0,.10,.25,.45,.7,1]:[0,.4,1],V=[-1,-.82,-.4,0,.4,.82,1];
    grid(g,D.map(t=>V.map(v=>side(3.120+.420*t,.800+.050*v*(1-.35*t),Math.abs(v)===1?-.003:k(t)*(1-.35*v*v)+.001))),paint,PAINT,true);
    grid(g,[-.76,0,.76].map(v=>[.002,.034].map(l=>side(3.117,.800+.046*v,l*(1-.3*v*v)))),deep,satin);}
   blob(side,[[4.440,.500,.550],[4.560,.500,.550]],red,LIGHT,.007,{n:6,across:3,r0:.006,r1:.006,rim:[.0040,...chrome,.008]});
   blob(side,[[.420,.470,.515],[.530,.470,.515]],[.95,.36,.03],LENS,.007,{n:6,across:3,r0:.006,r1:.006,rim:[.0040,...chrome,.008]});
   if(hi)line(bonnet,dense([[4.290,0],[4.290,.600],[4.325,.640],[4.690,.630]],.14),.0044,shut,seal,.003);
   if(hi){rod([[.850,.850,1.960],[.930,.905,1.950]],.009,...chrome);g.loft([[-.050,.30],[-.034,.78],[.010,1],[.022,.96]].map(([v,k])=>({z:dz(1.940+v),x:.945,w:.120*k,top:.922+.046*k,bot:.922-.046*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
  });
  if(!far){
   drum([0,.650,stern(0,.650,.004)[2]-dz(0)],'z',[[.062,-.01],[.062,.012],[.052,.020],[.040,.014],[.0005,.018]],...chrome,close?26:12);
   box(0,.196,2.360,1.30,.030,1.75,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.68,r,d],[.68,r,d]],.032,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);
   grid(g,range(close?10:4,t=>{const x=mix(-.56,.56,t);return [[4.12,.205],[4.36,.215],[4.60,.225]].map(([d,y])=>[x,y,dz(d)]);}),[.030,.031,.034],satin,true);
  }
  if(hero)tag(ctx,.343,stern(0,.343,.014)[2],1,'PONY 69',[.012,.012,.013],[.90,.84,.30],.300,.064);
 },
 };
}

export function openers13b(kit,more){
 const {boss302}=openers24b(kit,more);
 return {mustang69:boss302};
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES13B,wheels:WHEELS13B,features:features13b,openers:openers13b};
