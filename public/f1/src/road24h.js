// The 1961 Lincoln Continental convertible among the 2024 Red Line Club releases, in the form of road26.js: an open
// car with slab sides under one bright line from lamp to lamp, and four doors that part in the middle. From the
// maker's photographs and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
// The cockpit: a well from the scuttle to the back seat, inside the thickness of the doors.
const PIT=[1.830,3.600],IN=.835;
// Shut lines of the doors [station], their lower edge.
const DOOR=[1.677,2.596,3.458],FOOT=.200;

export const SHAPES24H={
 lincoln:{
  front:.831,length:5.207,fairing:.09,crisp:.010,ownDoors:true,
  shoulder:[.022,.018],sill:.190,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.392,-.054,0,1],[.440,-.252,.130,.870]],
  body:[[0,.664,.752,.962],[.05,.694,.764,.972],[.16,.738,.776,.982],[.40,.776,.790,.990],[.80,.806,.808,.996],[1.30,.838,.830,.998],[1.70,.852,.843,.998],[2.60,.852,.845,.997],[3.08,.856,.846,.996],
   [3.20,.866,.878,.995],[3.34,.882,.901,.995],[3.70,.892,.902,.994],[4.20,.886,.893,.990],[4.70,.862,.880,.982],[5.05,.832,.866,.972],[5.16,.818,.856,.966],[5.207,.806,.846,.962]],
  nose:[[.190,.090],[.240,.045],[.300,.030],[.360,.034],[.420,.046],[.500,.044],[.600,.034],[.660,.020],[.700,.004],[.750,0]],
  tail:[[.200,.090],[.260,.034],[.330,.020],[.500,.012],[.560,.006],[.640,0],[.760,.010],[.830,.040],[.850,.060]],
  sweep:[.060,.050],
  cabin:{open:{foot:[1.560,.800],top:[2.110,.650,1.300],bow:.110,plain:true},a:1.600,b:2.140,c:3.600,d:3.610,base:.800,roof:.640,door:2.596,quarter:3.458,frit:.5},
  lid:{open:.262,start:PIT[0],end:PIT[1],half:()=>IN,c:'#000000',m:[.8,0,0]},
  seat:2.50,trimming:['#e9e6df','#17181b',true],cuts:[[0,.05,.12,.20,.29,.38,.48,.58,.68,.78,.87,.94,1],[0,.12,.28,.46,.64,.82,1]],columns:20,fan:28,
  bonnet(d,x,{yc,yh,w}){
   // thin blades along the wings, a step down inside them, then a lid that swells to the middle
   const e=w-x,low=mix(yc,yh-.046,unit(x/.86)**2.6),lid=.006*bump(x,.07)*(1-smooth((d-1.3)/.3));
   return mix(low+lid,yh,1-smooth((e-.050)/.050));
  },
  sideWidth(d,y,{w,yh}){
   // sheer sides: a hair's breadth in under the blade, full at mid height, drawn in at the sill
   return w-.004+.008*bump(y-.560,.18)-.010*smooth((y-yh+.075)/.05)-.030*smooth((.330-y)/.15);
  },
  hem:(d,open)=>Math.max(open,d<.45?mix(.205,.232,d/.45):0,d>4.4?mix(.232,.250,smooth((d-4.4)/.6)):.190),floor:d=>mix(.170,.235,smooth((d-4.3)/.5)),
 },
};

export const WHEELS24H={
 // laced wheels with a plain cap behind a broad whitewall
 lincoln:{count:18,width:.0040,lip:.014,twist:0,dish:.008,lace:1,polished:true,cap:'#b9b7ad',wall:[.014,.032]},
};

export function features24h(kit){
 const {C,GLASS,LIGHT,LENS,CHROME,METAL,black,grey,steel,glass,rubber,enamel,grille,seal,range,tint,grid,lin}=kit;
 const {shop,letters,spin,turned}=clubTools(kit),{dense}=forms26(kit),{tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.50,.03,.10),pile=C(.86),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],white=[.74,.72,.67],wool=[.60,.585,.55],walnut=[.46,.115,.022],lacquer=C(.24,.05,.70);
 const chrome=[steel,CHROME],gold=[[.96,.87,.63],CHROME],clear=[.84,.85,.86],amber=[.72,.17,.015],lampRed=[.62,.022,.026],plateYellow=[.86,.52,.03];
 return {
 lincoln(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,screen,dz,line,twin,blob,prow,stern,B}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.15),n=hero?34:close?16:hi?9:5,[a,m,b]=DOOR,at=(x,y,d)=>[x,y,dz(d)];
  const oval=(f,x,y,rx,ry,l,rings)=>{for(const [r0,r1,q,c,k] of rings)grid(g,range(close?(hero?28:14):hi?8:5,t=>[r0,r1].map(v=>f(x+rx*v*Math.cos(t*2*Math.PI),y+ry*v*Math.sin(t*2*Math.PI),l+q))),c,k);};
  twin(()=>{
   // ---- the bright line: over the crest of each wing from the front lamp to the rear, and down both ends ----
   const strip=(p,q,k)=>grid(g,range(k,t=>{const d=mix(p,q,t),{w,yh}=B(d);return [[0,.036],[0,.005],[1,-.003],[1,-.021]].map(([s,o])=>{if(s)return side(d,yh-.018+o,.0045);const v=bonnet(d,w-.022-o);return [v[0],v[1]+.0045,v[2]];});}),...chrome);
   const k=hero?1:close?.5:hi?.22:.12;
   for(const [p,q] of [[.012,a-.004],[a+.004,m-.004],[m+.004,b-.004],[b+.004,G.L-.010]])strip(p,q,Math.max(2,Math.round((q-p)*26*k)));
   blob(prow,[[.905,.500,.742],[.945,.488,.752],[.972,.484,.754]],...chrome,.005,{n:8,across:4,r0:.004,r1:.004});
   // ---- nose: a mesh in two storeys between twin lamps in oval housings ----
   blob(front,[[-.02,.352,.632],[.60,.356,.630],[.905,.384,.606]],[.13,.115,.07],grille,.002,{n:hero?24:12,across:4,r0:0,r1:.070,rim:[.009,...gold,.010]});
   const mesh=(y0,y1,rows,cols,w)=>{
    for(let j=0;j<=rows;j++){const y=mix(y0,y1,j/rows);grid(g,range(hi?6:3,t=>[-1,1].map(v=>front(w*t,y+v*.0048,.010))),...gold,true);}
    for(let j=0;j<cols;j++){const x=(j+.5)*w/cols;grid(g,[-1,1].map(v=>[y0,y1].map(y=>front(x+v*.0050,y,.014))),...gold,true);}
   };
   if(far)blob(front,[[-.02,.480,.616],[.52,.480,.616]],...gold,.008,{n:3,across:1,r0:0,r1:0});
   else{mesh(.482,.618,close?5:2,hero?20:close?11:6,.520);mesh(.366,.428,close?3:1,hero?20:close?11:6,.560);}
   if(hero)for(const [y0,y1,rows,w] of [[.482,.618,5,.52],[.366,.428,3,.56]])for(let j=0;j<20;j++)for(let i=0;i<rows;i++){const x=(j+.5)*w/20,y=mix(y0,y1,(i+.5)/rows);grid(g,[[-1,0],[0,1]].map(([u,v])=>[front(x+u*.0065,y+v*.0075,.012),front(x-v*.0065,y+u*.0075,.012)]),...gold,true);}
   // (the bar between them)
   grid(g,range(hi?8:3,t=>[[.476,.004],[.470,.020],[.442,.022],[.434,.004]].map(([y,l])=>front(.555*t,y,l))),...gold);
   blob(front,[[.505,.402,.602],[.560,.386,.616],[.840,.386,.612],[.900,.402,.598]],[.62,.55,.36],CHROME,.010,{n:hero?18:10,across:4,r0:.055,r1:.055,rim:[.008,...gold,.016]});
   for(const x of [.618,.784])oval(front,x,.500,.078,.078,.014,far?[[.0005,1,0,clear,LENS]]:[[.92,1.10,.002,...gold],[.80,.94,.013,...chrome],[.0005,.82,.010,clear,LENS]]);
   if(hero)for(const x of [.618,.784])for(let j=-3;j<4;j++){const u=j*.018,h=Math.sqrt(.062**2-u*u);line(front,[[x+u,.500-h],[x+u,.500+h]],.0018,[.55,.56,.57],LENS,.0255);}
   // ---- bumpers: a deep plain blade whose ends stand up round the corner ----
   const wrap=(f,u1,sec,lo,up,from)=>grid(g,range(n,t=>{const u=u1*t,y0=lo(u),y1=up(u),q=smooth((u1+.012-u)/.05);return sec.map(([v,l])=>f(u,mix(y0,y1,v),l>0?l*mix(.45,1,q):l));}),...chrome,f===stern);
   wrap(prow,1.120,[[1,-.012],[.985,.026],[.90,.038],[.55,.044],[.20,.036],[.05,.018],[0,-.012]].filter((_,i)=>close||[0,1,3,5,6].includes(i)),u=>mix(.200,.176,smooth((u-.88)/.06)),u=>mix(.352,.482,smooth((u-.885)/.030)));
   wrap(stern,1.105,[[1,-.012],[.98,.030],[.90,.040],[.55,.046],[.20,.040],[.05,.022],[0,-.012]].filter((_,i)=>close||[0,1,3,5,6].includes(i)),()=>.236,u=>mix(.520,.548,smooth((u-.90)/.03)));
   if(hi)for(const [y,f,w] of [[.352,prow,.86],[.500,stern,.90]])line(f,[[0,y-.010],[w,y-.010]],.0045,...chrome,f===prow?.040:.046);
   blob(front,[[.452,.226,.432],[.470,.216,.440],[.488,.226,.432]],...gold,.066,{n:6,across:4,r0:.006,r1:.006});
   if(!far)grid(g,range(4,t=>{const y=mix(.220,.436,t);return [[.450,.030],[.454,.066],[.486,.066],[.490,.030]].map(([x,l])=>front(x,y,l));}),...gold,false);
   blob(prow,[[.660,.212,.250],[.800,.212,.250]],amber,LENS,.050,{n:8,across:2,r0:.010,r1:.010,rim:[.0060,...chrome,.050]});
   // ---- tail: a sunken panel with a band of mesh, tall lamps in the tips of the wings ----
   blob(rear,[[-.02,.582,.786],[.780,.582,.786],[.832,.596,.774]],tint(paint,.42),PAINT,.002,{n:hero?22:10,across:3,r0:0,r1:.040,rim:[.0065,tint(paint,1.2).map(v=>v+.03),PAINT,.006]});
   blob(rear,[[-.02,.632,.712],[.740,.632,.712],[.782,.642,.704]],[.10,.10,.095],grille,.006,{n:hero?20:9,across:2,r0:0,r1:.030,rim:[.0060,...chrome,.010]});
   if(hi){for(const y of [.6345,.672,.7095])grid(g,range(6,t=>[-1,1].map(v=>rear(.768*t,y+v*.0045,.012))),...chrome);
    const c=hero?32:close?16:8;for(let j=0;j<c;j++){const x=(j+.5)*.756/c;grid(g,[-1,1].map(v=>[.634,.710].map(y=>rear(x+v*.0052,y,.015))),...chrome);}
    if(hero)for(let j=0;j<c;j++)for(const y of [.653,.691]){const x=(j+.5)*.756/c;grid(g,[[-1,0],[0,1]].map(([u,v])=>[rear(x+u*.0075,y+v*.0085,.014),rear(x-v*.0075,y+u*.0085,.014)]),...chrome);}}
   else if(!far)blob(rear,[[-.02,.640,.704],[.75,.640,.704]],...chrome,.010,{n:3,across:1,r0:0,r1:0});
   blob(stern,[[.888,.640,.800],[.930,.632,.826],[1.012,.634,.822]],lampRed,LIGHT,.012,{n:10,across:5,r0:.012,r1:.010,rim:[.0060,...chrome,.012]});
   blob(stern,[[.884,.560,.634],[.930,.554,.630],[1.014,.556,.632]],...chrome,.010,{n:8,across:3,r0:.010,r1:.010});
   blob(stern,[[.640,.338,.408],[.830,.338,.408]],clear,LENS,.052,{n:10,across:3,r0:.016,r1:.016,rim:[.0085,...chrome,.054]});
   if(hero)for(let j=0;j<9;j++)line(stern,[[.662+j*.0185,.346],[.662+j*.0185,.400]],.0022,[.56,.57,.58],LENS,.0535);
   // the bright edge of the boot lid
   grid(g,range(hi?14:4,t=>{const x=.862*t;return [[-.022,.004],[-.002,.010],[.004,-.004]].map(([o,l])=>{const p=o<0?bonnet(G.L+o,x):rear(x,bonnet(G.L,x)[1]+l-.006,.006);return [p[0],p[1]+(o<0?l:0),p[2]];});}),...chrome,true);
   // ---- sill moulding ----
   const run=[[.200,.000],[.197,.014],[.180,.022],[.150,.018],[.134,.004],[.134,-.030]].filter((_,i)=>hi||[0,2,4].includes(i));
   grid(g,range(hero?22:close?10:4,t=>{const d=mix(1.300,3.480,t);return run.map(([y,l])=>side(d,y,l));}),...chrome,true);
   if(far)return;
   // ---- shut lines, handles, a word in script on the hind wing ----
   for(const d of [a,m,b])if(hi){line(side,[[d,.832],[d,FOOT+.004]],.0050,shut,seal,.004);if(close)for(const o of [-.0085,.0085])line(side,[[d+o,.826],[d+o,FOOT+.006]],.0018,tint(paint,1.5).map(v=>v+.07),PAINT,.0025);}
   line(bonnet,[[.058,.02],[.058,.60],[.100,.80],[.30,.862],[.80,.872],[1.50,.874]],.0044,shut,seal,.003);
   line(bonnet,range(close?16:4,t=>[4.200,.882*t]),.0040,...chrome,.0060);
   if(hi)for(const s of [0,1]){const p=s?m+.030:m-.245;
    blob(side,[[p,.764,.806],[p+.215,.764,.806]],shut,PAINT,.003,{n:8,across:2,r0:.012,r1:.012});
    blob(side,[[p+.006,.782,.803],[p+.030,.776,.808],[p+.186,.776,.808],[p+.209,.782,.803]],...chrome,.022,{n:12,across:3,r0:.008,r1:.008});
    if(close)drum([side(p+(s?.030:.185),.757)[0]+.002,.757,p+(s?.030:.185)],'x',[[.0095,0],[.008,.006],[.0005,.007]],...chrome,8);}
   // Mirrors on the doors.
   if(hi){rod([[.915,.842,1.985],[.930,.892,1.980]],.011,...chrome,close?8:5);g.loft([[-.055,.50],[-.036,.86],[.004,1],[.018,.94]].map(([v,q])=>({z:dz(1.975+v),x:.935,w:.118*q,top:.922+.040*q,bot:.922-.040*q,e:2.4})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   // Quarter lights in bright frames, fixed to the front doors.
   if(hi){
    const X=y=>.846-.20*(y-.84)/.46,P=[[2.150,1.130],[2.172,.856],[1.790,.856]].map(([d,y])=>at(X(y),y,d));
    grid(g,range(5,t=>range(5,u=>P[0].map((v,i)=>mix(v,mix(P[2][i],P[1][i],u),t)))),glass,GLASS);
    g.tube([P[0],P[1],P[2],P[0]],.0115,.0115,{sides:close?6:4,c:steel,m:CHROME,up:[1,0,0]});
   }
  });
  if(close){
   // A word in a round hand on each hind wing: loops joined along a rising line.
   const pen=[[0,.5],[.02,.95],[.07,1],[.075,.6],[.06,.05],[.10,.55],[.15,.75],[.165,.40],[.15,.05],[.20,.35],[.245,.52],[.235,.18],[.20,.10],[.215,.42],[.27,.12],[.31,.50],[.315,.10],[.36,.48],[.385,.10],[.43,.46],[.46,.10],[.51,.50],[.49,.12],[.55,.12],[.60,.95],[.575,.98],[.56,.12],[.62,.12],[.66,.52],[.64,.10],[.70,.12],[.76,.98],[.73,.98],[.715,.12],[.80,.14],[1,.42]];
   for(const k of [-1,1])line((d,y,l)=>{const q=side(d,y,l);return [k*q[0],q[1],q[2]];},dense(pen.map(([u,v])=>[4.805-k*((u-.5)*.360+(v-.5)*.020),.705+u*.030+v*.066]),hero?.02:.05),.0034,...chrome,.006);
  }
  if(!far){
   const tail=stern(0,.390,.050)[2];
   blob(rear,[[-.190,.292,.500],[.190,.292,.500]],[.40,.40,.39],CHROME,.049,{n:12,across:3,r0:.030,r1:.030,rim:[.0075,...chrome,.052]});
   tag(ctx,.396,tail+.012,1,'SLAB 61',plateYellow,[.020,.018,.016],.290,.130);
   tag(ctx,.232,prow(0,.232,.044)[2]-.012,-1,'SLAB 61',plateYellow,[.020,.018,.016],.290,.120);
  }
  if(!hi)return;
  // ---- cockpit ----
  const F=.285,form=(x,rows,c,q,{seg=14,e=3.6,sub=2}={})=>g.loft(rows.map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e})),{seg:hero?seg:8,sub:hero?sub:1,c,m:q});
  grid(g,range(close?6:2,t=>[-IN+.004,0,IN-.004].map(x=>at(x,F,mix(PIT[0]+.01,PIT[1]-.01,t)))),wool,pile);
  // A bench: white all round, dark pleated insets in the seat and back, an arm rest between them.
  const bench=(s,top,split)=>{
   form(0,[[s-.56,1.44,F,.500],[s-.52,1.50,F,.540],[s-.06,1.50,F,.520],[s,1.46,F,.52]],white,hide,{seg:20,e:7});
   twin(()=>{
    g.loft([[-.085,1],[-.055,1.04],[.035,1.04],[.070,1]].map(([o,q])=>({x:split?.385:.375,z:dz(s+.03+o),w:(split?.700:.750)*q,bot:.42,top,e:7,dz:.075})),{seg:hero?20:close?12:8,sub:hero?2:1,c:white,m:hide});
    if(!close)return;
    const K=hero?14:4,x0=.120,x1=.650,lean=y=>2*(y-.42)/(top-.42)-1,face=(x,y,l)=>at(x,y,s-.055+.075*lean(y)-l),seat=(x,d,l)=>at(x,mix(.541,.522,unit((d-s+.52)/.46))+l,d);
    const ribs=range(K*2,t=>[mix(x0,x1,t),(Math.round(t*K*2)%2)*.010]);
    grid(g,ribs.map(([x,l])=>[.545,.66,.74,top-.062].map(y=>face(x,y,.022+l))),coal,hide);
    grid(g,ribs.map(([x,l])=>[s-.500,s-.30,s-.105].map(d=>seat(x,d,.006+l))),coal,hide,true);
   });
   if(close)form(0,[[s-.44,.160,.50,.600],[s-.40,.185,.50,.625],[s-.02,.185,.50,.640],[s+.02,.160,.50,.62]],white,hide,{seg:12,e:5});
  };
  bench(S.seat,.842,true);bench(3.465,.866,false);
  // The hind seat's shoulders run round to the doors; a pale roll closes the well behind it.
  grid(g,range(close?16:6,t=>{const x=mix(-IN-.004,IN+.004,t),y=bonnet(3.60,x)[1];return [[.60,3.500],[y-.012,3.496],[y+.010,3.515],[y+.014,3.560],[y+.008,3.605],[y-.010,3.618]].map(([v,d])=>at(x,v,d));}),white,hide,true);
  // Dash: padded top, wood along its face, dials behind the wheel, a bright panel in the middle.
  const D=1.875,face=(x,y,l=0)=>at(x,y,D+.10*(.850-y)+l);
  grid(g,range(close?10:4,t=>{const x=mix(-.80,.80,t);return [[.846,-.11],[.868,-.03],[.862,.012],[.846,.018],[.660,.010],[.640,-.05]].map(([y,l])=>face(x,y,l));}),coal,hide,true);
  if(!close)return;
  for(const [x0,x1] of [[-.735,-.135],[.135,.735]]){
   grid(g,[x0,x1].map(x=>[.700,.832].map(y=>face(x,y,.022))),walnut,lacquer);
   g.tube([[x0,.700],[x1,.700],[x1,.832],[x0,.832],[x0,.700]].map(([x,y])=>face(x,y,.022)),.0050,.0050,{sides:4,c:steel,m:CHROME,up:[0,0,1]});
  }
  grid(g,[-.110,.110].map(x=>[.690,.836].map(y=>face(x,y,.024))),[.46,.47,.48],METAL);
  if(hero)for(let j=0;j<5;j++)grid(g,[-.096,.096].map(x=>[.706+j*.026,.716+j*.026].map(y=>face(x,y,.030))),j%2?steel:ink,j%2?CHROME:satin);
  const dial=(x,y,q)=>{const p=turned(face(x,y,.024),[0,.10,1]);spin(g,p,[[q*1.14,0],[q*1.10,.008],[q,.010]],hero?20:8,...chrome);spin(g,p,[[q,.006],[.0005,.007]],hero?18:8,[.012,.013,.015],enamel);
   if(hero)for(let j=0;j<7;j++){const r=-.5+j*.69;grid(g,[.68,.90].map(k=>[-1,1].map(w=>p(q*k,.0085,r+w*.05))),[.80,.80,.76],enamel);}};
  for(const x of [-.560,-.440,-.320])dial(x,.768,.046);
  form(0,[[1.85,.24,F,.62],[1.99,.22,F,.430],[2.06,.20,F,.36]],wool,pile,{seg:12});
  // The wheel: a thin dark rim, three bright spokes.
  const v=g.n,wx=-.440,wy=.780,wd=2.060,p=turned([wx,wy,dz(wd)],[0,.36,1]);
  g.tube(range(hero?40:18,t=>p(.176,0,t*2*Math.PI)),.0125,.0125,{sides:hero?8:5,c:ink,m:gloss,up:[0,0,1]});
  for(const r of [-Math.PI/2,Math.PI/8,Math.PI*7/8])grid(g,[.028,.172].map(q=>[-.015,.015].map(w=>p(Math.hypot(q,w),.002,r+Math.atan2(w,q)))),steel,METAL);
  spin(g,p,[[.042,-.010],[.040,.012],[.0005,.018]],14,...chrome);
  for(let i=v;i<g.n;i++){const o=i*17;g.v[o+13]=wx;g.v[o+14]=wy;g.v[o+15]=dz(wd);g.v[o+16]=3;}
  rod([[wx,wy-.012,wd-.03],[wx,wy-.085,D+.02]],.018,ink,satin,8);
  // Inner doors: black, with a panel of wood above and below a bright arm rest (they swing with the doors).
  twin(()=>{for(const [d0,d1,s] of [[a+.05,m-.05,1],[m+.05,b-.05,0]]){
   const w=(d,y,l)=>at(IN-.012-l,y,d),panel=(p0,p1,y0,y1,c,q,l)=>grid(g,[p0,p1].map(d=>[y0,y1].map(y=>w(d,y,l))),c,q,true);
   panel(d0-.03,d1+.03,.300,.835,coal,hide,0);
   for(const [y0,y1] of [[.690,.800],[.440,.640]]){panel(d0,d1,y0,y1,walnut,lacquer,.006);g.tube([[d0,y0],[d1,y0],[d1,y1],[d0,y1],[d0,y0]].map(([d,y])=>w(d,y,.007)),.0045,.0045,{sides:4,c:steel,m:CHROME,up:[1,0,0]});}
   const h=mix(d0,d1,s?.42:.50);
   rod([[IN-.024,.745,h-.10],[IN-.044,.745,h-.08],[IN-.044,.745,h+.08],[IN-.024,.745,h+.10]],.0085,...chrome,6);
   box(IN-.042,.655,mix(d0,d1,.5),.052,.026,(d1-d0)*.62,ink,satin);panel(h-.09,h+.09,.545,.572,...chrome,.012);
  }});
 },
 };
}

// Four doors: the front pair on its front edge, the hind pair on its back one.
export function openers24h(kit,{carve,beside,tools,lacquer}){
 const {C,black,rubber,steel,METAL,grid,range,pair}=kit,satin=C(.42,.1,.35),lining=[.022,.023,.026];
 return {
 lincoln(ctx,parts){
  const {g,G,dz,side,paint,PAINT}=ctx,{rod}=tools(ctx),[a,m,b]=DOOR,top=1.30;
  carve(ctx,[-1,1].map(s=>({pick:([x,y,d],t)=>t>=parts.features&&x*s>.70&&y>.868&&d>a+.06&&d<2.25,hinge:[8,s*.955,1,a+.004]})),kit);
  // (each door in turn: a panel that reaches over two of them is cut for both)
  for(const [p,q,id,hd] of [[a,m,8,a+.004],[m,b,11,b-.004]])carve(ctx,[-1,1].map(s=>({
   pick:([x,y,d],t)=>(t<parts.cabin||t>=parts.features)&&x*s>IN-.074&&y>FOOT-.02&&y<top&&d>p-.35&&d<q+.35&&!(t<parts.cabin&&x*s<IN-.03),
   cut:[...beside([[p,FOOT],[q,FOOT],[q,top],[p,top]]),[-s,0,0,-(IN-.075)]],hinge:[id,s*.955,1,hd],
   back:(r,t)=>t<parts.cabin&&lacquer(r)&&r[3]*Math.sign(r[0])>.6?[.125,lining,satin]:null,
   jamb:([x,y,d])=>Math.abs(d-m)<.002?null:y>.780?[x,.70,d]:[s*(IN+.004),y,d]})),kit);
  // What the doors shut against: the sill's upper face, and the posts at both ends and in the middle.
  pair(g,()=>{
   grid(g,range(8,t=>{const d=mix(a,b,t);return [[side(d,FOOT)[0]-.002,FOOT-.001,dz(d)],[IN+.030,FOOT+.004,dz(d)],[IN-.004,.286,dz(d)]];}),black,rubber);
   grid(g,range(6,t=>{const d=mix(a+.05,b-.05,t);return [.955,.885].map(x=>[x,FOOT+.006,dz(d)]);}),steel,METAL,true);
   rod([[IN+.045,FOOT,m],[IN+.045,.66,m]],.030,lining,satin,8);
   for(const y of [.36,.62])for(const [d,o] of [[a,.05],[b,-.05]])rod([[.900,y,d],[.930,y,d+o*.4]],.016,steel,METAL,6);
  });
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES24H,wheels:WHEELS24H,features:features24h,openers:openers24h};
