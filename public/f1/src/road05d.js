// The open two-seater of 1965 with a crease that runs all the way round it, a members' election car of 2005: pointed ends, wings that swell over
// each wheel, three upright slots behind the front ones, a ribbed pipe under each door, tall tyres. In the form of road12s.js. From photographs
// of the casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {coupeBay} from './road13.js?v=4';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const EDGE=d=>mix(.470,.610,unit((d-.10)/1.2)),LID=1.440,L0=4.420;
// The well for the seats: its two ends and half its width. Shut lines of the doors. The height of the crease.
const PIT=[1.820,2.900],IN=.630,DOOR=[1.660,2.700],FOOT=.365,CREASE=.640;

export const SHAPES05D={
 vette65:{
  thin:true,front:.800,length:L0,fairing:.12,crisp:.010,clearance:.030,ownDoors:true,
  shoulder:[.090,.070],sill:.330,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.50),b=smooth((d-3.4)/.9);return [.110-.050*e-.050*b,.080-.050*e-.045*b];},
  arches:[[.404,.000,0,1],[.424,-.006,0,1]],
  body:[[0,.676,.684,.714],[.04,.706,.720,.746],[.12,.742,.770,.784],[.30,.792,.838,.830],[.55,.838,.892,.866],[.82,.866,.914,.884],[1.10,.886,.908,.882],[1.40,.898,.894,.870],[1.80,.900,.888,.862],[2.30,.896,.890,.862],[2.70,.910,.908,.870],[2.96,.922,.930,.882],[3.25,.916,.944,.890],[3.55,.884,.924,.882],[3.85,.830,.874,.852],[4.10,.772,.812,.804],[4.28,.722,.754,.750],[4.38,.690,.712,.722],[L0,.674,.690,.700]],
  nose:[[.350,.070],[.430,.050],[.510,.030],[.590,.010],[.640,0],[.690,.014],[.720,.030]],
  tail:[[.350,.150],[.450,.080],[.550,.026],[.620,.002],[.650,0],[.690,.010],[.720,.020]],
  sweep:[.120,.120],
  cabin:{open:{foot:[1.600,.700],top:[1.985,.580,1.215],bow:.150,plain:true},a:1.620,b:1.980,c:2.880,d:2.890,base:.690,roof:.600,door:2.640,quarter:2.840,frit:.5},
  lid:{open:.340,start:PIT[0],end:PIT[1],half:()=>IN,c:'#000000',m:[.8,0,0]},
  seat:2.560,trimming:['#1c1d20','#101114',true],cuts:[[0,.05,.10,.15,.19,.24,.32,.41,.50,.60,.70,.80,.90,1],[0,.08,.17,.30,.46,.62,.78,.90,1]],columns:20,fan:28,
  bonnet(d,x,{w,yc,yh,f}){
   // wings that swell over the wheels beside a flat lid; a raised spine down the middle that widens towards the screen; two low humps behind the seats
   const end=smooth((d-.02)/.22)*(1-smooth((d-L0+.24)/.20)),k=smooth((x-.46)/(w-.62)),y=mix(yc+(yh-yc)*f*f,mix(yc-.010*(x/.6)**2,yh+.004,k),end);
   const spine=.024*smooth((d-.25)/.45)*(1-smooth((d-1.45)/.10))*(1-smooth((x-.090)/.120));
   return y+spine+.030*bump(x-.330,.170)*smooth((d-2.80)/.10)*(1-smooth((d-2.95)/.80))-.005*bump(x-EDGE(d)-.030,.045)*smooth((d-.1)/.2)*(1-smooth((d-1.3)/.2));
  },
  sideWidth(d,y,{w,top,axles}){
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.014*smooth((.085-q)/.055)*smooth((top-.020-y)/.09));});
   // the crease: the flank falls away above it and turns under below it
   return w-.004-.050*unit((y-CREASE)/Math.max(.200,top-CREASE))**1.25-.090*unit((CREASE-y)/.310)**1.15+o;
  },
  hem:(d,open)=>Math.max(open,d<.50?mix(.350,.332,smooth(d/.50)):d>3.80?mix(.332,.370,smooth((d-3.80)/.50)):.330),floor:d=>d<.50?.352:d>3.9?.365:.330,
 },
};
export const WHEELS05D={
 // many thin bright blades in a wide rim
 vette65:{count:15,width:.0120,lip:.030,twist:.06,caliper:'#1c1d20',dish:.026,polished:true,hub:true,taper:[1.6,1.2,.95,.90],cap:'#8a8d90'},
};

export function features05d(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop,spin,turned}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.46,.03,.14),pile=C(.86),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],ruby=[.74,.030,.022],clear=[.80,.83,.86],cream=[.050,.051,.056],wool=[.030,.031,.034],piping=[.13,.132,.14],oak=[.20,.075,.030],scarlet=[.62,.014,.012];
 const beam=(ctx,f,a,b,n,sec,c,m,shape=(u,s)=>s)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t);return sec.map(s=>{const [y,l]=shape(u,s);return f(u,y,l);});}),c,m,(sec[0][0]<sec.at(-1)[0])!==(f===ctx.rear||f===ctx.stern));
 return {
 vette65(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?22:close?14:hi?10:4,A=S.front,Z=A+G.WB,[a,b]=DOOR,at=(x,y,d)=>[x,y,dz(d)];
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?24:16):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  twin(()=>{
   // ---- nose: two low mouths filled with level bars, slim blades over them, a lid over each pair of lamps ----
   blob(prow,[[.050,.424,.540],[.080,.410,.552],[.440,.414,.552],[.560,.436,.546],[.596,.466,.526]],deep,grille,.003,{n:close?14:6,across:close?6:3,r0:.018,r1:.028,rim:!hi?null:[.0085,...chrome,.012]});
   if(hi)for(let j=0;j<(close?6:3);j++){const y=.430+j*(close?.0205:.045);line(prow,[[.074,y],[.30,y+.001],[.560-.012*Math.abs(j-2),y+.004]],close?.0036:.006,[.44,.45,.47],METAL,.010);}
   {const T=[[.090,.590,.000],[.110,.592,.036],[.300,.594,.052],[.520,.600,.050],[.650,.606,.040],[.745,.612,.010]];beam(ctx,(x,y,l)=>prow(x,y,l),.090,.760,n,!hi?[[-.026,.004],[0,.050],[.026,.004]]:[[-.030,-.006],[-.027,.022],[-.014,.046],[0,.052],[.014,.046],[.027,.022],[.030,-.006]],...chrome,(u,[y,l])=>{const q=T.find((t,i)=>i===T.length-1||T[i+1][0]>=u),k=smooth((u-.090)/.030)*smooth((.762-u)/.060);return [q[1]+(u-q[0])*.03+y*(.4+.6*k),l>0?l*k:l];});}
   if(hi)line(bonnet,dense([[.060,.260],[.170,.270],[.200,.610],[.110,.620]],.08),.0046,shut,seal,.004);
   if(hi)blob(prow,[[.500,.366,.396],[.512,.360,.402],[.580,.364,.404],[.592,.372,.398]],clear,LENS,.008,{n:6,across:2,r0:.010,r1:.010,rim:[.0045,...chrome,.012]});
   // ---- tail: two round lamps a side let into a flat panel under the crease, slim blades, the filler's lid on the deck ----
   for(const x of [.390,.560])disc(stern,x,.570,.006,!hi?[[.056,.0005,.012,ruby,LIGHT]]:close?[[.064,.055,.012,...chrome],[.055,.024,.012,ruby,LIGHT],[.024,.0005,.022,ruby,LIGHT]]:[[.062,.052,.010,...chrome],[.052,.0005,.016,ruby,LIGHT]]);
   beam(ctx,stern,.300,.790,n,!hi?[[-.026,.004],[0,.050],[.026,.004]]:[[-.030,-.006],[-.027,.022],[-.014,.046],[0,.052],[.014,.046],[.027,.022],[.030,-.006]],...chrome,(u,[y,l])=>{const k=smooth((u-.300)/.030)*smooth((.792-u)/.060);return [.458+(u-.3)*.05+y*(.4+.6*k),l>0?l*k:l];});
   if(hi)blob(stern,[[-.02,.420,.520],[.190,.420,.520],[.206,.430,.510]],ink,satin,.004,{n:8,across:3,r0:0,r1:.012,rim:[.005,...chrome,.010]});
   if(far)return;
   // ---- flank: door, handle, three upright slots behind the wheel, a ribbed pipe under the sill ----
   if(hi)line(side,dense([[a+.02,.885],[a-.006,.800],[a-.040,FOOT+.050],[a-.010,FOOT],[b-.030,FOOT],[b,FOOT+.040],[b+.030,.800],[b+.020,.885]],close?.10:.2),.0048,shut,seal,.004);
   blob(side,[[2.500,.800,.818],[2.516,.796,.822],[2.620,.796,.822],[2.634,.802,.816]],...chrome,.016,{n:8,across:3,r0:.008,r1:.008});
   for(const d of [1.330,1.415,1.500])blob(side,[[d-.018,.505,.690],[d-.010,.492,.704],[d+.010,.492,.704],[d+.018,.505,.690]],deep,grille,.003,{n:hi?5:3,across:hi?5:3,r0:.010,r1:.010,rim:!hi?null:[.0060,paint,PAINT,.014]});
   {const y=.300,d0=1.230,d1=Z-.470,p=side(1.9,.36,0)[0]+.006;drum([p,y,(d0+d1)/2],'z',hi?[[.0005,-(d1-d0)/2],[.038,-(d1-d0)/2+.004],[.060,-(d1-d0)/2+.050],[.060,(d1-d0)/2-.050],[.036,(d1-d0)/2-.004],[.0005,(d1-d0)/2]]:[[.0005,-(d1-d0)/2],[.058,-(d1-d0)/2+.05],[.058,(d1-d0)/2-.05],[.0005,(d1-d0)/2]],...chrome,close?20:hi?10:6);
    if(close)for(let j=0;j<(hero?30:16);j++){const m=hero?30:16;drum([p,y,mix(d0+.10,d1-.10,j/(m-1))],'z',[[.0605,-.010],[.0635,-.004],[.0635,.004],[.0605,.010]],[.36,.37,.39],METAL,hero?18:12);}
    if(hi)rod([[p-.05,.330,d1-.02],[p-.01,.300,d1+.050]],.030,...chrome,close?10:6);}
   // ---- bonnet: its shut line, the scoop's dark mouth and bright lip, slots at the cowl; the boot ----
   line(bonnet,[...(hi?[[.150,0],[.150,.240],[.160,.430]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.190,LID-.030,t);return [d,EDGE(d)+.012];}),[LID,.600],[LID+.004,0]],.0062,deep,seal,.006);
   if(hi)for(const d of [1.500,1.518])line(bonnet,[[d,.120],[d,.440]],.0050,deep,seal,.003);
   if(hi)line(bonnet,dense([[2.940,0],[2.944,.560],[2.990,.600],[3.300,.560],[3.360,.500],[3.366,0]],.14),.0044,shut,seal,.004);
   if(hi)line(bonnet,range(close?16:8,t=>{const q=t*Math.PI;return [3.780+.085*Math.cos(q),.085*Math.sin(q)];}),.0060,...chrome,.006);
   // ---- a bright foot and edge to the screen, one round mirror ----
   if(hi)g.tube(range(close?14:7,t=>{const p=screen(0,.995,mix(-.0,.98,t));return [p[0],p[1]+.002,p[2]];}),.0075,.0060,{sides:close?6:4,c:steel,m:CHROME});
   if(hi){g.tube(range(6,t=>{const p=screen(0,mix(.02,.98,t),.97);return [p[0]+.002,p[1]+.003,p[2]];}),.0095,.0085,{sides:close?6:4,c:steel,m:CHROME});rod([[.790,.900,1.780],[.840,.960,1.770]],.008,...chrome,6);drum([.850,.985,1.772],'z',[[.0005,-.030],[.040,-.018],[.048,0],[.044,.006],[.0005,.004]],...chrome,close?18:8);}
   if(close)rod([[.24,.912,1.540],[.30,.955,1.640],[.06,1.010,1.720]],.0048,ink,satin,5);
  });
  if(!far){
   box(0,.340,2.050,1.30,.030,1.50,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.68,r,d],[.68,r,d]],.030,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.14],[.090,-.11],[.120,-.02],[.100,.06],[.0005,.11]],steel,METAL,close?20:8);}
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.052,.0010],[R-.053,.0050],[R-.066,.0050],[R-.067,.0010]],[.58,.42,.12],enamel);}
  if(hero)tag(ctx,.470,stern(0,.470,.012)[2],1,'CLUB 65',[.012,.012,.013],[.86,.86,.84],.250,.080);
  if(!hi)return;
  // ---- cockpit ----
  const F=.370,H=.905,form=(x,rows,c,q,{seg=14,e=3.6,sub=2}={})=>g.loft(rows.map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e})),{seg:hero?seg:8,sub:hero?sub:1,c,m:q});
  grid(g,range(close?6:2,t=>[-IN+.004,0,IN-.004].map(x=>at(x,F,mix(PIT[0]+.01,PIT[1]-.01,t)))),wool,pile);
  twin(()=>{
   const s=S.seat,X=.315;
   // two shells: a squab and a back whose top tapers to a flat crown, ribbed down the middle
   form(X,[[s-.520,.44,F+.02,.500],[s-.480,.50,F,.560],[s-.080,.50,F,.540],[s+.020,.46,F+.02,.535]],cream,hide,{e:5,seg:18});
   const back=[[.500,.44,-.070],[.560,.50,-.050],[.780,.50,.040],[.900,.46,.085],[.975,.38,.110],[1.000,.30,.118]];
   for(const [o,f] of [[0,false],[.095,true]])grid(g,back.map(([y,w,l])=>range(close?10:4,t=>{const q=2*t-1;return at(X+w/2*q,y,s+l+o+(f?-1:1)*(-.045*q*q));})),cream,hide,f);
   for(const k of [-1,1])grid(g,back.map(([y,w,l])=>[at(X+k*w/2,y,s+l-.045),at(X+k*w/2,y,s+l+.140)]),cream,hide,k<0);
   grid(g,range(4,t=>{const q=2*t-1;return [at(X+.15*q,1.000,s+.118-.045*q*q),at(X+.15*q,1.000,s+.213+.045*q*q)];}),cream,hide,true);
   if(close)for(let j=-2;j<=2;j++){g.tube(back.slice(1,5).map(([y,w,l])=>at(X+j*w*.13,y,s+l-.045*(j*.26)**2-.006)),.0100,.0080,{sides:5,c:piping,m:hide,up:[1,0,0]});g.tube([at(X+j*.070,.578,s-.500),at(X+j*.070,.566,s-.120)],.0100,.0080,{sides:5,c:piping,m:hide,up:[1,0,0]});}
  });
  const D=1.900,face=(x,y,l=0)=>at(x,y,D+.10*(H-y)+l);
  grid(g,range(close?10:4,t=>{const x=mix(-.630,.630,t);return [[H-.010,-.12],[H+.012,-.04],[H+.006,.012],[H-.012,.022],[H-.170,.010],[H-.190,-.05]].map(([y,l])=>face(x,y,l));}),cream,hide,true);
  twin(()=>{const w=(d,y,l)=>at(IN-.010-l,y,d),panel=(p0,p1,y0,y1,c,q,l)=>grid(g,[p0,p1].map(d=>[y0,y1].map(y=>w(d,y,l))),c,q,true);
   panel(PIT[0]+.02,PIT[1]-.02,F,H-.070,coal,hide,0);panel(PIT[0]+.06,b-.06,.500,H-.090,cream,hide,.007);
   if(close)rod([[IN-.018,.740,2.25],[IN-.044,.740,2.27],[IN-.044,.740,2.43],[IN-.018,.740,2.45]],.0085,...chrome,6);});
  grid(g,range(4,t=>[F,.70,.905].map(y=>at(mix(-IN+.006,IN-.006,t),y,PIT[1]-.012))),wool,pile,true);
  form(0,[[1.88,.20,F,.60],[2.12,.18,F,.520],[2.84,.18,F,.500]],wool,pile,{seg:12});
  if(!close)return;
  const dial=(x,y,q)=>{const p=turned(face(x,y,.020),[0,.10,1]);spin(g,p,[[q*1.14,0],[q*1.10,.008],[q,.010]],hero?24:10,...chrome);spin(g,p,[[q,.006],[.0005,.007]],hero?20:8,[.60,.55,.42],enamel);
   if(hero)for(let j=0;j<9;j++){const r=-.5+j*.52;grid(g,[.70,.90].map(k=>[-1,1].map(v=>p(q*k,.0085,r+v*.05))),ink,enamel);}};
  dial(-.315,H-.085,.066);dial(-.180,H-.090,.032);dial(-.450,H-.090,.032);
  grid(g,[.180,.460].map(x=>[H-.120,H-.050].map(y=>face(x,y,.022))),...chrome);
  // The wheel: a cream rim, three bright spokes and a horn ring.
  const v=g.n,wx=-.315,wy=.880,wd=2.130,p=turned([wx,wy,dz(wd)],[0,.42,1]);
  g.tube(range(hero?40:18,t=>p(.186,0,t*2*Math.PI)),.0125,.0125,{sides:hero?8:5,c:oak,m:gloss,up:[0,0,1]});
  g.tube(range(hero?30:14,t=>p(.105,.006,t*2*Math.PI)),.0050,.0050,{sides:5,c:steel,m:CHROME,up:[0,0,1]});
  for(const r of [-Math.PI/2,Math.PI/8,Math.PI*7/8])grid(g,[.028,.182].map(q=>[-.014,.014].map(w=>p(Math.hypot(q,w),.002,r+Math.atan2(w,q)))),steel,METAL);
  spin(g,p,[[.042,-.010],[.040,.012],[.0005,.018]],14,...chrome);
  for(let i=v;i<g.n;i++){const o=i*17;g.v[o+13]=wx;g.v[o+14]=wy;g.v[o+15]=dz(wd);g.v[o+16]=3;}
  rod([[wx,wy-.012,wd-.03],[wx,wy-.100,D+.02]],.018,ink,satin,8);
  rod([[0,.510,2.280],[0,.620,2.260],[-.010,.660,2.280]],.009,...chrome,7);drum([-.010,.670,2.284],'y',[[.0005,-.022],[.020,-.012],[.024,.002],[.018,.018],[.0005,.024]],cream,gloss,14);
 },
 };
}

export function openers05d(kit,api){
 return {
 // The bonnet turns up at the cowl, over a painted bay.
 vette65:coupeBay(kit,api,{LID,EDGE,half:.430,high:.872,lip:9,D:.100,Y:-.050,start:.156,shelf:-.090}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES05D,wheels:WHEELS05D,features:features05d,openers:openers05d};
