// The great finned convertible of 1959, "Stunning in the Spotlight" of the 2009 Red Line Club: pale pink under black scallops, a wrapped screen,
// two bullets halfway up each fin, a black cover with a rose on it over the folded hood. In the form of road12s.js. From photographs of the
// casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {coupeBay} from './road13.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const EDGE=d=>mix(.660,.715,unit((d-.10)/1.2)),LID=1.370,L0=5.715;
// The well for the seats: its two ends and half its width. Shut lines of the doors.
const PIT=[1.880,3.560],IN=.770,DOOR=[1.790,3.030],FOOT=.335;

export const SHAPES09Q={
 eldo59:{
  thin:true,dish:true,front:.860,length:L0,fairing:.12,crisp:.012,clearance:.036,ownDoors:true,
  shoulder:[.080,.055],sill:.285,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.40),b=smooth((d-3.3)/1.0);return [.080-.035*e-.050*b,.055-.022*e-.026*b];},
  arches:[[.392,.004,0,1],[.460,-.359,.215,.785]],
  body:[[0,.760,.790,.905],[.05,.822,.852,.950],[.14,.866,.898,.980],[.40,.908,.926,.998],[1.00,.938,.934,1.004],[1.50,.948,.932,1.004],[2.00,.944,.928,1.003],[2.60,.940,.926,1.002],[3.10,.940,.930,1.000],[3.60,.938,.950,.998],[4.20,.916,.990,.992],[4.80,.880,1.034,.982],[5.30,.838,1.074,.966],[5.56,.806,1.092,.950],[L0,.790,1.086,.938]],
  nose:[[.250,.120],[.360,.080],[.500,.066],[.545,.020],[.700,.012],[.860,0],[.940,.020]],
  tail:[[.260,.140],[.360,.080],[.530,.066],[.565,.024],[.600,.024],[.760,.050],[.900,.070],[1.090,.050]],
  sweep:[.075,.040],
  cabin:{open:{foot:[1.460,.810],top:[2.030,.705,1.372],bow:.360,plain:true},a:1.480,b:2.040,c:3.560,d:3.570,base:.810,roof:.690,door:2.960,quarter:3.400,frit:.5},
  lid:{open:.340,start:PIT[0],end:PIT[1],half:()=>IN,c:'#000000',m:[.8,0,0]},
  seat:2.800,trimming:['#0e0f11','#0e0f11',true],cuts:[[0,.05,.10,.15,.19,.24,.32,.41,.50,.60,.70,.80,.90,1],[0,.08,.17,.30,.46,.62,.78,.90,1]],columns:18,fan:28,
  bonnet(d,x,{w,yc,yh,f}){
   // a flat lid between two low wings in front; behind, a deck that falls away while each wing goes on up into a thin fin, its inner face hollow
   const n=smooth((d-.01)/.14),b=smooth((d-3.40)/1.0),in0=mix(w-.300,w-.190,b),k=smooth((x-in0)/mix(.230,.135,b)),flat=yc-.016*(x/.7)**2;
   return mix(yc+(yh-yc)*f*f,mix(flat,yh,k),n)-.007*bump(x-EDGE(d)-.030,.040)*smooth((d-.1)/.2)*(1-smooth((d-1.3)/.2));
  },
  sideWidth(d,y,{w,top,axles}){
   let o=0;axles.forEach(([a,r],i)=>{if(i)return;const q=Math.hypot(d-a,Math.max(0,y-r+.004))-r;o=Math.max(o,.012*smooth((.085-q)/.055)*smooth((top-.020-y)/.09));});
   // a slab of a flank, drawn in at the foot, with a long crease that starts at the lamps and swells into the rear quarter; the fin leans in over it
   const r=smooth((d-3.0)/1.4),fin=smooth((d-3.6)/1.2);
   return w-.008-.050*smooth((.50-y)/.24)+.012*r*bump(y-.560,.13)-fin*.040*smooth((y-.780)/.16)-.012*smooth((y-.80)/.10)*(1-fin)+o;
  },
  hem:(d,open)=>Math.max(open,d<.40?mix(.310,.285,smooth(d/.40)):d>4.70?mix(.285,.330,smooth((d-4.70)/.70)):.285),floor:d=>d<.45?.300:d>4.9?.330:.275,
 },
};
export const WHEELS09Q={
 // fine plated wires, laced, round a small cap
 eldo59:{count:20,width:.0030,lip:.020,twist:0,dish:.012,lace:1,polished:true,cap:'#d9dcdf'},
};

export function features09q(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop,spin,turned}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.46,.03,.16),pile=C(.86),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],ruby=[.74,.030,.022],clear=[.80,.83,.86],jet=[.016,.016,.018],rose=[.74,.40,.38],thread=[.80,.36,.38];
 const beam=(ctx,f,a,b,n,sec,c,m,shape=(u,s)=>s)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t);return sec.map(s=>{const [y,l]=shape(u,s);return f(u,y,l);});}),c,m,(sec[0][0]<sec.at(-1)[0])!==(f===ctx.rear||f===ctx.stern));
 return {
 eldo59(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?26:close?16:hi?10:4,A=S.front,Z=A+G.WB,[a,b]=DOOR,at=(x,y,d)=>[x,y,dz(d)];
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?24:14):hi?8:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // rows of small studs, each a little pyramid
  const studs=(f,x0,x1,y0,y1,p,q,l)=>{const dx=(x1-x0)/p,dy=(y1-y0)/q;for(let i=0;i<p;i++)for(let j=0;j<q;j++){const x=x0+dx*(i+.5),y=y0+dy*(j+.5),r=dx*.38,s=dy*.38;
   grid(g,[[-r,-s],[r,-s],[r,s],[-r,s],[-r,-s]].map(([u,v])=>[f(x+u,y+v,l),f(x+u*.2,y+v*.2,l+.013)]),...chrome,f===stern);}};
  twin(()=>{
   // ---- nose: a jewelled grille in two tiers with a broad bar between them, paired lamps, a bumper with a pod under each pair ----
   blob(prow,[[-.02,.540,.665],[.880,.540,.665],[.930,.556,.655]],deep,grille,.003,{n,across:3,r0:0,r1:.020,rim:!hi?null:[.008,...chrome,.012]});
   blob(prow,[[-.02,.700,.822],[.500,.700,.822],[.530,.706,.818]],deep,grille,.003,{n,across:3,r0:0,r1:.012,rim:!hi?null:[.008,...chrome,.012]});
   if(close){studs(prow,.004,.500,.706,.818,hero?12:8,hero?3:2,.004);studs(prow,.004,.890,.546,.660,hero?20:12,hero?3:2,.004);}
   else if(hi)for(const y of [.580,.625,.740,.780])line(prow,[[0,y],[y<.7?.88:.49,y]],.006,[.40,.41,.43],METAL,.010);
   beam(ctx,prow,0,.955,n,!hi?[[.704,.004],[.682,.030],[.660,.004]]:[[.706,-.004],[.702,.020],[.690,.032],[.674,.032],[.662,.020],[.658,-.004]],...chrome);
   for(const x of [.632,.812])disc(prow,x,.772,.004,!hi?[[.078,.0005,.012,clear,LENS]]:[[.086,.070,.014,...chrome],[.070,.046,.008,clear,LENS],[.046,.0005,.015,clear,LENS]]);
   // (a small bright eyebrow over each pair)
   if(hi)line(prow,[[.535,.866],[.700,.872],[.830,.864]],.0060,...chrome,.003);
   beam(ctx,prow,0,1.030,n,!hi?[[.520,.004],[.430,.070],[.300,.0]]:[[.528,-.006],[.520,.040],[.496,.060],[.450,.070],[.390,.062],[.330,.044],[.300,-.006]],...chrome,(u,[y,l])=>{const p=smooth((u-.50)/.16),e=smooth((1.03-u)/.06);return [mix(.440+(y-.414)*.55,y,p),l>0?l*mix(.62,1.10,p)*(.40+.60*e):l];});
   disc(prow,.800,.420,.074,!hi?[[.050,.0005,.004,clear,LENS]]:[[.062,.050,.012,...chrome],[.050,.0005,.012,[.86,.60,.30],LENS]]);
   if(hi)blob(prow,[[-.02,.338,.392],[.440,.338,.392],[.470,.346,.386]],deep,grille,.004,{n:8,across:2,r0:0,r1:.010});
   // ---- tail: a studded panel under the deck, a bumper with a round pod at each end ----
   blob(stern,[[-.02,.560,.690],[.640,.560,.690],[.670,.572,.680]],deep,grille,.004,{n:8,across:3,r0:0,r1:.014,rim:!hi?null:[.008,...chrome,.012]});
   if(close)studs(stern,.004,.640,.566,.684,hero?16:9,hero?3:2,.005);
   beam(ctx,stern,0,1.020,n,!hi?[[.540,.004],[.430,.070],[.320,.0]]:[[.546,-.006],[.538,.034],[.510,.058],[.440,.070],[.380,.060],[.336,.036],[.318,-.006]],...chrome,(u,[y,l])=>{const p=smooth((u-.52)/.16),e=smooth((1.02-u)/.06);return [mix(.440+(y-.430)*.62,y,p),l>0?l*mix(.60,1,p)*(.40+.60*e):l];});
   drum([.800,.465,5.610],'z',[[.100,-.120],[.140,-.060],[.146,.010],[.134,.060],[.104,.084],[.092,.082],[.080,.050],[.064,.044]],...chrome,close?26:hi?12:6);
   if(hi)drum([.800,.465,5.610],'z',[[.064,.044],[.040,.056],[.0005,.062]],clear,LENS,close?18:8);
   // ---- the pod on each fin: a long cone that grows out of it, a bright collar, two bullets ----
   const X=.905,Y=.905;
   drum([X,Y,5.10],'z',[[.004,-.62],[.030,-.42],[.052,-.18],[.068,.10],[.074,.36],[.074,.42]],paint,PAINT,close?20:hi?10:6);
   drum([X,Y,5.50],'z',[[.074,.018],[.080,.022],[.080,.044],[.070,.052],[.0005,.050]],...chrome,close?20:hi?10:6);
   for(const y of [-.037,.037])drum([X,Y+y,5.55],'z',[[.034,0],[.034,.022],[.028,.062],[.016,.094],[.0005,.108]],ruby,LIGHT,close?14:hi?8:5);
   if(far)return;
   // ---- flank: door, handle, the bead over the covered wheel ----
   if(hi)line(side,dense([[a+.01,.925],[a,.860],[a,FOOT+.050],[a+.030,FOOT],[b-.030,FOOT],[b,FOOT+.040],[b+.004,.860],[b,.925]],close?.10:.2),.0048,shut,seal,.004);
   blob(side,[[2.800,.792,.808],[2.816,.788,.812],[2.930,.788,.812],[2.944,.794,.806]],...chrome,.016,{n:8,across:3,r0:.008,r1:.008});
   if(hi)line(side,dense([[Z-.600,.440],[Z-.585,.468],[Z-.540,.480],[Z+.280,.480],[Z+.330,.468],[Z+.345,.440]],.12),.0100,paint,PAINT,.007);
   line(side,[[A+.470,.318],[2.40,.314],[Z-.480,.318]],.0085,...chrome,.006);
   // ---- the lid's shut line, slots at the cowl, wipers; the boot ----
   line(bonnet,[...(hi?[[.120,0],[.120,.340],[.128,.600]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.165,LID-.030,t);return [d,EDGE(d)+.012];}),[LID,.660],[LID+.004,0]],.0062,deep,seal,.006);
   // (the cowl runs up under the wrapped foot of the screen)
   grid(g,range(close?12:6,t=>{const x=.815*t,e=1.468+.362*(x/.81)**2;return range(4,s=>bonnet(mix(1.440,e,s),x,.0035));}),paint,PAINT);
   if(hi)for(const d of [1.405,1.423,1.441])line(bonnet,range(close?8:4,t=>{const x=.62*t;return [d+.34*(x/.81)**2*.9,x];}),.0050,deep,seal,.0065);
   if(hi)line(bonnet,dense([[4.330,0],[4.330,.600],[4.370,.660],[4.900,.640],[5.420,.600],[5.560,.560],[5.590,0]],.16),.0044,shut,seal,.004);
   // ---- a bright foot to the screen and its quarter pane, a round mirror ----
   if(hi){const p=range(close?8:4,t=>screen(0,t,1)),q=p.map(([x,y,z],i)=>{const t=i/(p.length-1);return [x+.008,mix(y,.955,.0)-.004,z-.0];});g.tube(q,.0130,.0100,{sides:close?6:4,c:steel,m:CHROME,up:[1,0,0]});}
   if(close){rod([[.965,.935,1.960],[.985,.990,1.970]],.008,...chrome,6);drum([.990,1.020,1.970],'z',[[.0005,-.030],[.040,-.014],[.050,.008],[.046,.014]],...chrome,16);}
  });
  if(!far){
   box(0,.290,2.60,1.40,.030,1.90,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.70,r,d],[.70,r,d]],.030,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.14],[.090,-.11],[.120,-.02],[.100,.06],[.0005,.11]],steel,METAL,close?20:8);}
  // broad whitewalls
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.030,.0010],[R-.034,.0060],[R-.094,.0060],[R-.100,.0010]],[.80,.80,.77],enamel);}
  if(hero)tag(ctx,.440,stern(0,.440,.050)[2],1,'SPOT 59',[.70,.62,.60],[.03,.03,.034],.300,.090);
  if(!hi)return;
  // ---- the black cover over the folded hood, a rose and scrolls laid on it ----
  const cover=[[3.480,1.44,.860,1.000],[3.540,1.60,.860,1.046],[3.660,1.64,.860,1.062],[3.900,1.64,.860,1.054],[4.120,1.60,.860,1.014],[4.220,1.54,.860,.965],[4.250,1.46,.860,.930]],lie=d=>{const i=Math.max(1,cover.findIndex(r=>r[0]>=d)),[p,q]=[cover[i-1],cover[i]];return mix(p[3],q[3],unit((d-p[0])/(q[0]-p[0])));};
  const form=(x,rows,c,q,{seg=14,e=3.6,sub=2}={})=>g.loft(rows.map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e})),{seg:hero?seg:8,sub:hero?sub:1,c,m:q});
  form(0,cover,jet,hide,{e:9,seg:24});
  if(close){const lay=(p,r=.0040)=>g.tube(p.map(([x,d])=>at(x,lie(d)+.004,d)),r,r*.6,{sides:4,c:thread,m:enamel,up:[0,1,0]}),c=3.780;
   lay(range(hero?32:20,t=>{const q=t*6.2*Math.PI,r=.010+.052*t+.006*Math.sin(q*2.5);return [r*Math.cos(q),c+r*Math.sin(q)];}));
   twin(()=>{lay(range(12,t=>[.060+.46*t,c+.055+.10*Math.sin(t*Math.PI)*(1-t*.3)-.05*t]));lay(range(12,t=>[.050+.34*t,c+.090+.12*t*t]));lay(range(10,t=>[.180+.20*t,c+.120-.13*Math.sin(t*Math.PI*.8)]));lay(range(8,t=>[.050+.10*t,c-.040-.07*t*t]));lay(range(8,t=>[.030+.05*t,c+.070+.20*t]));});}
  // ---- cockpit ----
  const F=.330,H=.945;
  grid(g,range(close?6:2,t=>[-IN+.004,0,IN-.004].map(x=>at(x,F,mix(PIT[0]+.01,PIT[1]-.01,t)))),jet,pile);
  // a black shell with a pleated pink middle: cushion from d0 to d1, back of height up; w wide, p of it pink
  const seat=(X,s,w,p,up,seg)=>{
   form(X,[[s-.560,w-.06,F+.02,.560],[s-.520,w,F,.625],[s-.080,w,F,.600],[s+.020,w-.04,F+.02,.590]],jet,hide,{e:6,seg});
   form(X,[[s-.075,w-.02,.500,.640],[s-.030,w,.500,.840],[s+.030,w,.500,up-.030],[s+.085,w-.02,.500,up],[s+.130,w-.04,.500,up-.020],[s+.150,w-.08,.500,up-.080]],jet,hide,{e:6,seg});
   const q=hero?9:4,h=.0065,back=v=>s-mix(.100,-.020,v);
   for(let j=0;j<q;j++){const x0=X-p/2+p*j/q,x1=X-p/2+p*(j+1)/q,row=(x,y,d)=>at(x,y,d);
    grid(g,[x0+.002,(x0+x1)/2,x1-.002].map((x,i)=>range(4,t=>row(x,.628+(i===1?h:0)-.022*t+.004,mix(s-.505,s-.120,t)))),rose,hide);
    grid(g,[x0+.002,(x0+x1)/2,x1-.002].map((x,i)=>range(4,t=>row(x,mix(.640,up-.040,t),back(t)-.006-(i===1?h:0)))),rose,hide);}
  };
  twin(()=>seat(.385,S.seat-.130,.58,.340,1.050,14));seat(0,3.480,1.42,1.060,1.020,20);
  const D=1.960,face=(x,y,l=0)=>at(x,y,D+.10*(H-y)+l);
  grid(g,range(close?10:4,t=>{const x=mix(-.755,.755,t);return [[H-.010,-.16],[H+.018,-.04],[H+.010,.014],[H-.012,.026],[H-.150,.010],[H-.200,-.05]].map(([y,l])=>face(x,y,l));}),jet,hide,true);
  twin(()=>{const w=(d,y,l)=>at(IN-.010-l,y,d),panel=(p0,p1,y0,y1,c,q,l)=>grid(g,[p0,p1].map(d=>[y0,y1].map(y=>w(d,y,l))),c,q,true);
   panel(PIT[0]+.02,PIT[1]-.02,F,H-.030,jet,hide,0);panel(a+.18,b-.08,.500,.740,rose,hide,.007);panel(b+.10,PIT[1]-.10,.500,.740,rose,hide,.007);
   if(close){rod([[IN-.018,.770,2.35],[IN-.050,.770,2.37],[IN-.050,.770,2.62],[IN-.018,.770,2.64]],.0100,...chrome,6);rod([[IN-.020,.850,a+.20],[IN-.020,.850,b-.10]],.0050,...chrome,5);}
   // the crown of the door, black, over the edge of the well
   g.tube(range(6,t=>at(IN+.004,mix(.938,.944,t),mix(PIT[0]+.05,PIT[1]-.06,t))),.020,.014,{sides:close?8:5,c:jet,m:hide,up:[0,1,0]});});
  grid(g,range(4,t=>[F,.80,.955].map(y=>at(mix(-IN+.006,IN-.006,t),y,PIT[1]-.012))),jet,pile,true);
  form(0,[[1.94,.24,F,.62],[2.30,.20,F,.500],[3.00,.20,F,.470]],jet,pile,{seg:12});
  if(!close)return;
  const dial=(x,y,q)=>{const p=turned(face(x,y,.022),[0,.10,1]);spin(g,p,[[q*1.14,0],[q*1.10,.008],[q,.010]],hero?24:10,...chrome);spin(g,p,[[q,.006],[.0005,.007]],hero?20:8,[.70,.66,.60],enamel);
   if(hero)for(let j=0;j<9;j++){const r=-.5+j*.52;grid(g,[.70,.90].map(k=>[-1,1].map(v=>p(q*k,.0085,r+v*.05))),ink,enamel);}};
  dial(-.385,H-.070,.056);dial(-.235,H-.072,.038);dial(-.535,H-.072,.038);
  grid(g,[.050,.640].map(x=>[H-.100,H-.030].map(y=>face(x,y,.026))),...chrome);grid(g,[.090,.600].map(x=>[H-.088,H-.042].map(y=>face(x,y,.029))),rose,enamel);
  // The wheel: a pink rim, a bright bar across it and a horn ring.
  const v=g.n,wx=-.385,wy=.900,wd=2.240,p=turned([wx,wy,dz(wd)],[0,.42,1]);
  g.tube(range(hero?30:18,t=>p(.196,0,t*2*Math.PI)),.0125,.0125,{sides:hero?8:5,c:rose,m:gloss,up:[0,0,1]});
  g.tube(range(hero?20:14,t=>p(.112,.006,t*2*Math.PI)),.0050,.0050,{sides:5,c:steel,m:CHROME,up:[0,0,1]});
  for(const r of [0,Math.PI])grid(g,[.028,.192].map(q=>[-.020,.020].map(w=>p(Math.hypot(q,w),.002,r+Math.atan2(w,q)))),steel,METAL);
  spin(g,p,[[.046,-.010],[.044,.012],[.0005,.018]],14,...chrome);
  for(let i=v;i<g.n;i++){const o=i*17;g.v[o+13]=wx;g.v[o+14]=wy;g.v[o+15]=dz(wd);g.v[o+16]=3;}
  rod([[wx,wy-.012,wd-.03],[wx,wy-.100,D+.02]],.020,ink,satin,8);rod([[wx-.02,wy-.040,wd-.07],[wx-.14,wy-.020,wd-.06]],.006,...chrome,6);
 },
 };
}

export function openers09q(kit,api){
 return {
 // The bonnet turns up at the cowl, over a painted bay.
 eldo59:coupeBay(kit,api,{LID,EDGE,half:.640,high:.936,lip:9,D:.020,Y:.005,start:.122,shelf:-.050}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES09Q,wheels:WHEELS09Q,features:features09q,openers:openers09q};
