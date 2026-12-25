// The open two-seater of 1957, the Red Line Club's club car of 2012, in the form of road12g.js: a long flat flank that ends in a low fin,
// a wide mouth with its lamps inside it, a scoop on the bonnet, a cut-down screen, two shell seats and a deck that falls away behind them.
// From the photograph on its card, the drawing above it and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {coupeBay} from './road13.js?v=2';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const EDGE=d=>mix(.560,.655,unit((d-.10)/1.2)),LID=1.370,L0=4.480;
// The well for the seats: its two ends and half its width. Shut lines of the doors. The scoop: its mouth, its end, half its width.
const PIT=[1.700,2.940],IN=.640,DOOR=[1.630,2.760],FOOT=.330,SCOOP=[.860,1.240,.170];

export const SHAPES12S={
 bird57:{
  thin:true,front:.640,length:L0,fairing:.12,crisp:.016,clearance:.040,ownDoors:true,
  shoulder:[.090,.070],sill:.285,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.40),b=smooth((d-3.2)/.8);return [.090-.045*e-.052*b,.070-.034*e-.040*b];},
  arches:[[.374,.012,0,1],[.392,-.024,0,1]],
  body:[[0,.700,.752,.752],[.04,.752,.832,.806],[.10,.800,.872,.838],[.22,.850,.892,.860],[.45,.900,.904,.876],[.80,.946,.908,.886],[1.20,.976,.912,.890],[1.50,.986,.916,.890],[1.70,.988,.920,.890],[2.30,.986,.924,.890],[2.94,1.030,.932,.888],[3.20,1.010,.938,.884],[3.60,.962,.944,.872],[3.90,.918,.942,.852],[4.15,.872,.930,.826],[4.34,.830,.908,.800],[4.44,.796,.880,.780],[L0,.770,.850,.766]],
  nose:[[.310,.110],[.380,.050],[.470,.014],[.560,0],[.650,.006],[.700,.010],[.780,.022]],
  tail:[[.310,.110],[.380,.060],[.470,.024],[.580,.004],[.680,0],[.780,.010],[.850,.030]],
  sweep:[.120,.100],
  cabin:{open:{foot:[1.560,.690],top:[1.850,.625,1.160],bow:.140,plain:true},a:1.580,b:1.860,c:2.920,d:2.930,base:.690,roof:.620,door:2.700,quarter:2.900,frit:.5},
  lid:{open:.340,start:PIT[0],end:PIT[1],half:()=>IN,c:'#000000',m:[.8,0,0]},
  seat:2.560,trimming:['#d8d6ce','#8e8c86',true],cuts:[[0,.05,.10,.15,.19,.24,.32,.41,.50,.60,.70,.80,.90,1],[0,.08,.17,.30,.46,.62,.78,.90,1]],columns:20,fan:28,
  bonnet(d,x,{w,yc,yh,f}){
   // wings that stand a little above the lid at both ends, a hollow beside the lid, the scoop with its open front
   const end=smooth((d-.01)/.14)*(1-smooth((d-L0+.15)/.14)),k=smooth((x-.50)/(w-.60)),y=mix(yc+(yh-yc)*f*f,mix(yc-.014*(x/.6)**2,yh+.010*smooth((d-3.2)/.6),k),end),on=smooth((d-SCOOP[0])/.030)*(1-smooth((d-SCOOP[0]-.04)/(SCOOP[1]-SCOOP[0]-.04)))*(1-smooth((x-SCOOP[2]+.045)/.045));
   return y+.048*on-.006*bump(x-EDGE(d)-.030,.045)*smooth((d-.1)/.2)*(1-smooth((d-1.3)/.2));
  },
  sideWidth(d,y,{w,top,axles}){
   let o=0;axles.forEach(([a,r],i)=>{const q=Math.hypot(d-a,Math.max(0,y-r+(i?.024:-.012)))-r;o=Math.max(o,.014*smooth((.085-q)/.055)*smooth((top-.020-y)/.09));});
   // a flat flank drawn in at the foot; behind the door a ledge that runs out into the fin
   const fin=smooth((d-2.70)/.50);
   return w-.006-.052*smooth((.56-y)/.28)-fin*.034*smooth((.850-y)/.030)*(1-smooth((.72-y)/.34))+.018*smooth((d-3.5)/.8)*smooth((y-.80)/.08)+o;
  },
  hem:(d,open)=>Math.max(open,d<.40?mix(.330,.290,smooth(d/.40)):d>3.80?mix(.290,.350,smooth((d-3.80)/.60)):.285),floor:d=>d<.45?.320:d>3.9?.350:.275,
 },
};
export const WHEELS12S={
 // five bright wedges over a dark well
 bird57:{count:5,width:.0340,lip:.018,twist:0,caliper:'#1c1d20',dish:.012,polished:true,hub:true,taper:[.45,.85,1.55,2.40],cap:'#d9dcdf'},
};

export function features12s(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop,spin,turned}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.46,.03,.14),pile=C(.86),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],ruby=[.74,.030,.022],clear=[.80,.83,.86],cream=[.66,.65,.61],wool=[.10,.10,.105],scarlet=[.62,.014,.012];
 const beam=(ctx,f,a,b,n,sec,c,m,shape=(u,s)=>s)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t);return sec.map(s=>{const [y,l]=shape(u,s);return f(u,y,l);});}),c,m,(sec[0][0]<sec.at(-1)[0])!==(f===ctx.rear||f===ctx.stern));
 return {
 bird57(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?22:close?14:hi?10:4,A=S.front,Z=A+G.WB,[a,b]=DOOR,at=(x,y,d)=>[x,y,dz(d)];
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?24:16):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  twin(()=>{
   // ---- nose: a wide low mouth in a bright lip, fine upright bars, two small lamps in each end of it ----
   blob(prow,[[-.02,.470,.692],[.440,.470,.692],[.560,.484,.680],[.620,.520,.640]],deep,grille,.003,{n,across:4,r0:0,r1:.030,rim:!hi?null:[.013,...chrome,.012]});
   if(hi)for(let j=0;j<(hero?20:close?14:6);j++){const k=hero?20:close?14:6,x=.010+j*.420/k;line(prow,[[x,.480],[x,.682]],close?.0030:.006,[.40,.41,.43],METAL,.010);}
   if(hi)blob(prow,[[-.02,.574,.588],[.420,.574,.588],[.440,.577,.585]],...chrome,.018,{n:8,across:2,r0:0,r1:.005});
   for(const x of [.458,.554])disc(prow,x,.582,.010,!hi?[[.044,.0005,.010,clear,LENS]]:[[.050,.041,.012,...chrome],[.041,.020,.008,clear,LENS],[.020,.0005,.015,clear,LENS]]);
   // the wings' own lamps under their peaks
   if(hi)disc(prow,.700,.752,.004,[[.050,.040,.014,...chrome],[.040,.018,.010,clear,LENS],[.018,.0005,.018,clear,LENS]]);
   // the bumper: a pod at each corner, a bar between them
   beam(ctx,prow,0,1.040,n,!hi?[[.450,.004],[.390,.070],[.330,.0]]:[[.452,-.006],[.448,.036],[.430,.060],[.394,.070],[.356,.060],[.334,.036],[.330,-.006]],...chrome,(u,[y,l])=>{const p=smooth((u-.42)/.12),k=smooth((u-.74)/.30);return [mix(.394+(y-.391)*.62,y+.014,p),l>0?l*mix(.70,1.12,p)*mix(1,.42,k)*(.25+.75*smooth((1.05-u)/.05)):l];});
   // ---- tail: a round lamp under each fin, a bright bumper that rises to a pod with the pipe in it ----
   disc(stern,.630,.700,.006,!hi?[[.070,.0005,.012,ruby,LIGHT]]:close?[[.082,.072,.008,...chrome],[.072,.066,.024,...chrome],[.066,.030,.024,ruby,LIGHT],[.030,.0005,.036,ruby,LIGHT]]:[[.080,.066,.016,...chrome],[.066,.0005,.022,ruby,LIGHT]]);
   beam(ctx,stern,0,1.120,n,!hi?[[.470,.004],[.410,.070],[.350,.0]]:[[.472,-.006],[.468,.036],[.450,.060],[.412,.070],[.374,.060],[.352,.036],[.348,-.006]],...chrome,(u,[y,l])=>{const p=smooth((u-.40)/.14),k=smooth((u-.80)/.32);return [mix(.414+(y-.410)*.62,y+.014,p),l>0?l*mix(.70,1.10,p)*mix(1,.42,k)*(.25+.75*smooth((1.13-u)/.05)):l];});
   if(hi)disc(stern,.600,.424,.066,[[.036,.028,.012,...chrome],[.028,.0005,-.004,deep,grille]]);
   if(hi)blob(stern,[[-.02,.500,.640],[.380,.500,.640],[.420,.512,.628]],shut,satin,.002,{n:8,across:3,r0:0,r1:.020,rim:[.005,...chrome,.006]});
   if(far)return;
   // ---- flank: door, handle, the peak that starts the fin's line, a red strip along the sill ----
   if(hi)line(side,dense([[a+.02,.905],[a,.840],[a,FOOT+.050],[a+.030,FOOT],[b-.030,FOOT],[b,FOOT+.040],[b+.004,.840],[b,.905]],close?.10:.2),.0048,shut,seal,.004);
   blob(side,[[2.560,.800,.818],[2.576,.796,.822],[2.680,.796,.822],[2.694,.802,.816]],...chrome,.016,{n:8,across:3,r0:.008,r1:.008});
   if(hi)line(side,dense([[2.700,.800],[2.780,.842],[3.300,.852],[4.300,.866]],.16),.0065,...chrome,.006);
   line(side,[[A+.440,.330],[1.90,.328],[Z-.440,.330]],.0100,scarlet,enamel,.004);
   // ---- bonnet: its shut line, the scoop's dark mouth and bright lip, slots at the cowl; the boot ----
   line(bonnet,[...(hi?[[.150,0],[.150,.300],[.160,.520]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.190,LID-.030,t);return [d,EDGE(d)+.012];}),[LID,.600],[LID+.004,0]],.0062,deep,seal,.006);
   if(hi){grid(g,range(6,t=>{const x=.120*t,y0=bonnet(SCOOP[0]-.006,x)[1],y1=bonnet(SCOOP[0]+.034,x)[1];return [[y0+.004,-.003],[y1-.008,.012]].map(([y,o])=>at(x,y,SCOOP[0]+o));}),deep,grille,true);line(bonnet,range(6,t=>[SCOOP[0]+.034,.122*t]),.0060,...chrome,.004);}
   if(hi)for(const d of [1.450,1.468])line(bonnet,[[d,.120],[d,.460]],.0050,deep,seal,.003);
   if(hi)line(bonnet,dense([[3.300,0],[3.300,.480],[3.340,.540],[3.900,.520],[4.260,.470],[4.330,.420],[4.350,0]],.14),.0044,shut,seal,.004);
   // ---- a bright foot and edge to the cut-down screen, one round mirror ----
   if(hi)g.tube(range(close?14:7,t=>{const p=screen(0,.995,mix(-.0,.98,t));return [p[0],p[1]+.002,p[2]];}),.0075,.0060,{sides:close?6:4,c:steel,m:CHROME});
   if(close)rod([[.24,1.000,1.480],[.30,1.020,1.560],[.08,1.060,1.630]],.0048,ink,satin,5);
  });
  if(!far){
   box(0,.290,2.050,1.36,.030,1.50,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.68,r,d],[.68,r,d]],.030,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.14],[.090,-.11],[.120,-.02],[.100,.06],[.0005,.11]],steel,METAL,close?20:8);}
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.024,.0010],[R-.026,.0060],[R-.040,.0060],[R-.042,.0010]],[.80,.030,.024],enamel);}
  if(hero)tag(ctx,.570,stern(0,.570,.010)[2],1,'CLUB 57',[.012,.012,.013],[.86,.86,.84],.250,.080);
  if(!hi)return;
  // ---- cockpit ----
  const F=.330,H=.965,form=(x,rows,c,q,{seg=14,e=3.6,sub=2}={})=>g.loft(rows.map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e})),{seg:hero?seg:8,sub:hero?sub:1,c,m:q});
  grid(g,range(close?6:2,t=>[-IN+.004,0,IN-.004].map(x=>at(x,F,mix(PIT[0]+.01,PIT[1]-.01,t)))),wool,pile);
  twin(()=>{
   const s=S.seat,X=.315;
   // two shells: a squab and a back whose top tapers to a flat crown, ribbed down the middle
   form(X,[[s-.560,.44,F+.02,.500],[s-.520,.50,F,.570],[s-.080,.50,F,.545],[s+.020,.46,F+.02,.540]],cream,hide,{e:5,seg:18});
   const back=[[.500,.44,-.070],[.560,.50,-.050],[.800,.50,.040],[.960,.42,.095],[1.070,.30,.125],[1.100,.22,.135]];
   for(const [o,f] of [[0,false],[.095,true]])grid(g,back.map(([y,w,l])=>range(close?10:4,t=>{const q=2*t-1;return at(X+w/2*q,y,s+l+o+(f?-1:1)*(-.045*q*q));})),cream,hide,f);
   for(const k of [-1,1])grid(g,back.map(([y,w,l])=>[at(X+k*w/2,y,s+l-.045),at(X+k*w/2,y,s+l+.140)]),cream,hide,k<0);
   grid(g,range(4,t=>{const q=2*t-1;return [at(X+.11*q,1.100,s+.135-.045*q*q),at(X+.11*q,1.100,s+.230+.045*q*q)];}),cream,hide,true);
   if(close)for(let j=-2;j<=2;j++){g.tube(back.slice(1,5).map(([y,w,l])=>at(X+j*w*.13,y,s+l-.045*(j*.26)**2-.006)),.0100,.0080,{sides:5,c:[.50,.49,.46],m:hide,up:[1,0,0]});g.tube([at(X+j*.070,.578,s-.500),at(X+j*.070,.566,s-.120)],.0100,.0080,{sides:5,c:[.50,.49,.46],m:hide,up:[1,0,0]});}
  });
  const D=1.780,face=(x,y,l=0)=>at(x,y,D+.10*(H-y)+l);
  grid(g,range(close?10:4,t=>{const x=mix(-.630,.630,t);return [[H-.010,-.12],[H+.012,-.04],[H+.006,.012],[H-.012,.022],[H-.170,.010],[H-.190,-.05]].map(([y,l])=>face(x,y,l));}),cream,hide,true);
  twin(()=>{const w=(d,y,l)=>at(IN-.010-l,y,d),panel=(p0,p1,y0,y1,c,q,l)=>grid(g,[p0,p1].map(d=>[y0,y1].map(y=>w(d,y,l))),c,q,true);
   panel(PIT[0]+.02,PIT[1]-.02,F,H-.070,coal,hide,0);panel(a+.12,b-.08,.480,H-.090,cream,hide,.007);
   if(close)rod([[IN-.018,.780,2.15],[IN-.044,.780,2.17],[IN-.044,.780,2.33],[IN-.018,.780,2.35]],.0085,...chrome,6);});
  grid(g,range(4,t=>[F,.80,.985].map(y=>at(mix(-IN+.006,IN-.006,t),y,PIT[1]-.012))),wool,pile,true);
  form(0,[[1.76,.20,F,.60],[2.05,.18,F,.500],[2.88,.18,F,.480]],wool,pile,{seg:12});
  if(!close)return;
  const dial=(x,y,q)=>{const p=turned(face(x,y,.020),[0,.10,1]);spin(g,p,[[q*1.14,0],[q*1.10,.008],[q,.010]],hero?24:10,...chrome);spin(g,p,[[q,.006],[.0005,.007]],hero?20:8,[.60,.55,.42],enamel);
   if(hero)for(let j=0;j<9;j++){const r=-.5+j*.52;grid(g,[.70,.90].map(k=>[-1,1].map(v=>p(q*k,.0085,r+v*.05))),ink,enamel);}};
  dial(-.315,H-.085,.066);dial(-.180,H-.090,.032);dial(-.450,H-.090,.032);
  grid(g,[.180,.460].map(x=>[H-.120,H-.050].map(y=>face(x,y,.022))),...chrome);
  // The wheel: a cream rim, three bright spokes and a horn ring.
  const v=g.n,wx=-.315,wy=.900,wd=2.030,p=turned([wx,wy,dz(wd)],[0,.42,1]);
  g.tube(range(hero?40:18,t=>p(.186,0,t*2*Math.PI)),.0125,.0125,{sides:hero?8:5,c:cream,m:gloss,up:[0,0,1]});
  g.tube(range(hero?30:14,t=>p(.105,.006,t*2*Math.PI)),.0050,.0050,{sides:5,c:steel,m:CHROME,up:[0,0,1]});
  for(const r of [-Math.PI/2,Math.PI/8,Math.PI*7/8])grid(g,[.028,.182].map(q=>[-.014,.014].map(w=>p(Math.hypot(q,w),.002,r+Math.atan2(w,q)))),steel,METAL);
  spin(g,p,[[.042,-.010],[.040,.012],[.0005,.018]],14,...chrome);
  for(let i=v;i<g.n;i++){const o=i*17;g.v[o+13]=wx;g.v[o+14]=wy;g.v[o+15]=dz(wd);g.v[o+16]=3;}
  rod([[wx,wy-.012,wd-.03],[wx,wy-.100,D+.02]],.018,ink,satin,8);
  rod([[0,.500,2.200],[0,.640,2.180],[-.010,.680,2.200]],.009,...chrome,7);drum([-.010,.690,2.204],'y',[[.0005,-.022],[.020,-.012],[.024,.002],[.018,.018],[.0005,.024]],cream,gloss,14);
 },
 };
}

export function openers12s(kit,api){
 return {
 // The bonnet turns up at the cowl, over a painted bay.
 bird57:coupeBay(kit,api,{LID,EDGE,half:.520,high:.960,lip:9,D:.030,Y:.030,start:.156,shelf:-.092}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES12S,wheels:WHEELS12S,features:features12s,openers:openers12s};
