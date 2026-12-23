// A long show pick-up of the 2022 Red Line Club releases, in the form of road26.js: one of the first sixteen
// castings of 1968, with one dark mouth for a face, eight stacks through its bonnet and a hard white cover over
// the bed. From the maker's photographs; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
// How far a point of the flank is outside the opening of a wheel.
const arch=(d,y,a,r)=>Math.hypot(d-a,Math.max(0,y-r))-r;
// The cover of the bed: its two ends and half its width, front and rear.
const COVER=[2.790,4.610],HALF=d=>mix(.795,.765,unit((d-COVER[0])/(COVER[1]-COVER[0])));

export const SHAPES22G={
 // One long level line from the headlamps to the tail, a crease low along the flank that climbs over the wheels.
 fleetside:{
  front:.680,length:4.740,fairing:.10,crisp:.012,clearance:.030,ownDoors:true,
  shoulder:[.105,.100],sill:.310,flare:[0,.5,.6],sidewall:[.006,.006],
  arches:[[.375,.075,.03,.97],[.375,.075,.03,.97]],
  body:[[0,.815,.785,.842],[.04,.884,.842,.866],[.11,.944,.888,.884],[.25,.990,.922,.902],[.45,1.022,.940,.918],[.68,1.040,.956,.926],[1.00,1.062,.970,.930],[1.30,1.068,.980,.930],[1.70,1.060,.990,.930],[2.40,1.052,.998,.932],
   [2.72,1.050,1.000,.934],[3.20,1.050,1.002,.938],[3.60,1.048,1.002,.938],[4.10,1.042,1.000,.930],[4.45,1.034,.994,.916],[4.60,1.024,.984,.902],[4.690,1.004,.962,.884],[4.740,.972,.930,.862]],
  nose:[[.290,.170],[.330,.146],[.400,.120],[.500,.083],[.600,.048],[.700,.014],[.745,0],[.800,.004]],
  tail:[[.400,.300],[.440,.190],[.490,.110],[.540,.050],[.600,.012],[.660,0],[.860,0],[.920,.010]],
  sweep:[.060,.035],
  roof:[[1.31,1.130],[1.40,1.226],[1.47,1.312],[1.52,1.384],[1.60,1.430],[1.76,1.452],[2.00,1.460],[2.24,1.452],[2.32,1.420],[2.42,1.342],[2.54,1.240],[2.66,1.140],[2.75,1.066]],pull:.090,
  cabin:{a:1.215,b:1.520,c:2.310,d:2.760,base:.745,roof:.640,door:2.040,quarter:2.255,taper:.190,slant:true,crown:.034,round:.075,blend:.22,margin:[.935,.840],trim:.014,header:.120,pillarless:true,frit:1.075,paint:'#f1f0ea',pull:[.070,.050,-.020,-.040]},
  seat:1.98,trimming:['#e9e7e0','#d9d6cc',true],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // the wedge the stacks stand in, long flat sides falling away; the slab over the bed
   const w=mix(.165,.215,unit((d-.62)/.5)),wedge=.105*smooth((d-.600)/.100)*(1-smooth((d-1.075)/.130))*(1-smooth((x-w)/.055));
   const slab=.066*smooth((d-COVER[0]+.020)/.022)*(1-smooth((d-4.545)/.075))*(1-smooth((x-HALF(d)+.052)/.052));
   return yc+(yh-yc)*f*f+wedge+slab;
  },
  sideWidth(d,y,{w,t,top,axles}){
   // a rounded lip round each opening, a low crease between them, tucked in beneath
   let lip=0,near=1;axles.forEach(([a])=>{const q=Math.hypot(d-a,Math.max(0,y-.385))-.385;lip=Math.max(lip,.026*Math.exp(-(((q-.052)/.030)**2))+.010*smooth((.052-q)/.03));near=Math.min(near,smooth((q-.03)/.09));});
   const c=y-mix(.560,.585,unit((d-1.0)/2.2));
   return w-.020-.026*smooth((y-.80)/.22)+near*(c>0?.014*Math.exp(-c/.060):.014*bump(c,.030)-.014*smooth(-c/.05))-.050*smooth((.52-y)/.26)+lip;
  },
  hem:(d,open)=>Math.max(open,d<.35?mix(.300,.330,unit(d/.3)):d>3.9?mix(.370,.425,smooth((d-4.05)/.40))+.090*smooth((d-4.44)/.30):.305),floor:d=>d>3.7?mix(.330,.470,smooth((d-3.8)/.8)):.310,
 },
};

export const WHEELS22G={
 // five bright wedges, broad at the lip, over a dark well
 fleetside:{count:5,width:.0400,lip:.020,twist:0,caliper:'#33363a',dish:.012,polished:true,hub:true,taper:[.90,1.05,1.36,1.74],cap:'#d9dcdf'},
};

export function features22g(kit){
 const {C,LIGHT,CHROME,METAL,steel,red,rubber,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop}=parts26(kit);
 const satin=C(.42,.1,.35),deep=[.004,.005,.007],ink=[.010,.011,.013],pewter=[.36,.37,.385],dull=C(.24,.90,.20),white=[.86,.855,.83],WHITE=C(.2,.02,.85),chrome=[steel,CHROME];
 return {
 fleetside(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx),shut=tint(paint,.12);
  // A rounded oblong round the face or the tail, half of it from the top middle to the bottom middle.
  const oblong=(f,[w,y0,y1,r],n)=>{const p=[[-.004,y1]];for(const [cx,cy,a] of [[w-r,y1-r,0],[w-r,y0+r,1]])for(let j=0;j<=n;j++){const q=(a+j/n)*Math.PI/2;p.push([cx+r*Math.sin(q),cy+r*Math.cos(q)]);}p.push([-.004,y0]);return p.map(([x,y])=>f(x,y));};
  const frame=(f,o,i,ls,c,m,n,flip=false)=>{const rings=ls.map(([k,l])=>oblong((x,y)=>f(x,y,l),o.map((v,j)=>mix(v,i[j],k)),n));grid(g,rings,c,m,flip);return rings;};
  twin(()=>{
   const n=hero?7:close?4:hi?3:2;
   // ---- face: one dark mouth in a dull bright frame that leans forward at the top ----
   {const O=[.832,.318,.768,.050],I=[.772,.392,.716,.055];
    frame(prow,O,I,far?[[0,-.01],[0,.036],[1,.034],[1.04,.004]]:close?[[0,-.020],[0,.034],[.10,.044],[.55,.046],[.85,.042],[1,.030],[1.04,.004]]:[[0,-.015],[.05,.042],[.80,.042],[1.04,.004]],pewter,dull,n);
    const v=oblong((x,y)=>prow(x,y,.007),I.map((q,j)=>q+(j===1?-.004:.004)),n);grid(g,[1,.85,.66,.33,0].map(k=>v.map(p=>[p[0]*k,p[1],prow(p[0]*k,p[1],.009)[2]])),deep,grille,false);}
   // ---- tail: a sunken bright panel in a frame, an upright lamp in a bullet at each end ----
   {const O=[.806,.500,.848,.040],I=[.752,.556,.800,.035];
    frame(stern,O,I,far?[[0,-.02],[0,.040],[1,.014]]:close?[[0,-.03],[0,.030],[.12,.042],[.50,.042],[.66,.020],[1,.014]]:[[0,-.02],[.05,.040],[.55,.040],[1,.014]],pewter,dull,n,true);
    const v=oblong((x,y)=>stern(x,y,.014),I,n);grid(g,[1,.66,.33,0].map(k=>v.map(p=>[p[0]*k,p[1],stern(p[0]*k,p[1],.014)[2]])),[.62,.63,.65],C(.42,.62,.20),true);
    if(close)for(const y of [.640,.735])line(stern,[[0,y],[.640,y]],.0040,ink,satin,.017);
    blob(stern,[[.655,.560,.735],[.672,.560,.762],[.690,.560,.770],[.708,.560,.762],[.725,.560,.735]],...chrome,.050,{n:close?10:5,across:close?6:3,r0:.010,r1:.030});
    blob(stern,[[.668,.566,.728],[.690,.566,.744],[.712,.566,.728]],red,LIGHT,.062,{n:close?8:4,across:3,r0:.006,r1:.012});}
   // the notched upper edge of the tailgate
   if(hi)line(stern,[[.250,.905],[.262,.935],[.262,.958]],.0050,shut,seal,.004);
   // ---- the white slab over the bed, its bevelled edge, the block it hinges on ----
   const [c0,c1]=COVER,ds=(far?[0,.014,.955,1]:close?[-.008,.004,.012,...range(8,t=>mix(.05,.945,t)),.962,.978,.990,1]:[-.006,.008,.30,.60,.945,.970,1]).map(t=>mix(c0,c1,t)),us=close?[0,.18,.36,.54,.70,.82,.90,.934,.952,.970,.988,1.004]:far?[0,.90,1.004]:[0,.45,.90,.95,1.004];
   grid(g,ds.map(d=>us.map(u=>bonnet(d,u*HALF(d),.0110))),white,WHITE,true);
   // (the screen's foot meets it; the pillars beside the screen are the body's colour, not the roof's)
   {const ts=range(close?8:hi?4:2,t=>mix(0,.94,t)),row=(t,u,l)=>{const p=screen(0,t,u);return [p[0]+l*.6,p[1]+l*.5,p[2]-l];};
    const back=(t,k,l)=>{const p=screen(0,t,1),d=p[2]-dz(0)+k,q=pane(d,Math.min(p[1],ctx.rail(Math.min(d,2.2))[1]-.006));return [q[0]+l,q[1],q[2]];};
    grid(g,ts.map(t=>[row(t,.952,.003),row(t,.975,.008),row(t,1,.009),back(t,.020,.009),back(t,.066,.006),back(t,.078,.0005)]),paint,PAINT,false);
    grid(g,range(close?8:3,t=>{const u=t;return [[.905,.003],[.935,.008],[.965,.007],[.975,.001]].map(([k,l])=>row(k,u,l));}),paint,PAINT,true);}
   // ---- the stacks: two rows of four, and the stubs that show at the foot of the wedge ----
   for(let j=0;j<4;j++){const d=.735+j*.092,y=bonnet(d,.070)[1];
    drum([.070,y,d],'y',far?[[.034,-.02],[.034,.060],[.0005,.074]]:close?[[.030,-.03],[.030,.018],[.027,.026],[.034,.040],[.037,.056],[.034,.070],[.024,.079],[.0005,.083]]:[[.030,-.02],[.036,.056],[.026,.076],[.0005,.082]],...chrome,close?(hero?20:12):hi?7:5);
    if(hi){const p=bonnet(d,.238);drum([p[0],p[1]+.004,d],'y',close?[[.026,-.02],[.026,.012],[.019,.022],[.0005,.026]]:[[.026,-.01],[.0005,.022]],...chrome,close?12:6);}}
   if(far)return;
   // the edge of the bonnet's flat middle, running back to the foot of the screen
   if(hi){line(bonnet,close?dense([[.560,0],[.560,.560],[.640,.640],[1.190,.735]],.08):[[.560,.0],[.560,.560],[.640,.640],[1.190,.735]],.0050,shut,seal,.003);}
   if(close)g.tube(range(6,t=>{const p=screen(0,mix(.05,.12,t),mix(.06,.60,t));return [p[0],p[1]+.012,p[2]-.008];}),.0050,.0040,{sides:4,c:ink,m:satin,up:[0,1,0]});
   // a bright strip under the sill, the floor pan showing between the wheels
   if(hi)box(.760,.285,2.180,.120,.030,2.02,...chrome);
   // Four plated stubs a side, side by side behind the front wheel.
   for(let j=0;j<(close?4:3);j++){const d=1.300+j*(close?.082:.120);rod([[.700,.290,d-.040],[.840,.262,d-.004],[.905,.240,d+.016]],.032,...chrome,close?(hero?12:8):5);if(close)drum([.9070,.2394,d+.0165],'x',[[.024,-.001],[.0005,.001]],deep,grille,8);}
   // A plated strut to each front wheel.
   if(hi)rod([[.480,.300,S.front+.42],[.660,.300,S.front+.40],[.700,.310,S.front+.05]],.024,...chrome,close?8:5);
  });
  if(!far){box(0,.268,2.30,1.50,.020,2.90,ink,satin);rod([[-.62,G.rR,S.front+G.WB],[.62,G.rR,S.front+G.WB]],.040,...chrome);rod([[-.62,G.rF,S.front],[.62,G.rF,S.front]],.032,...chrome);
   drum([0,G.rR,S.front+G.WB+.04],'z',[[.120,-.10],[.120,.02],[.090,.066],[.0005,.080]],steel,METAL);}
  // Red line round each tyre.
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.034,.0010],[R-.036,.0060],[R-.050,.0060],[R-.052,.0010]],[.66,.020,.016],enamel);}
 },
 };
}

export function openers22g(kit,{lid,tools,moving}){
 const {C,CHROME,METAL,steel,rubber,range,grid,pair}=kit;
 const satin=C(.42,.1,.35),lining=C(.2,.02,.80),cream=[.80,.79,.755],ink=[.012,.013,.015],wood=[.30,.145,.055],sheen=C(.38,.30,.30),chrome=[steel,CHROME];
 return {
 // The cover swings up from its hinge behind the cab, over a bed with a wooden floor.
 fleetside(ctx,parts){
  const {g,dz,bonnet,paint,PAINT}=ctx,{box,rod,form}=tools(ctx),[c0,c1]=COVER,hinge=[7,0,1.080,c0+.012],F=.560;
  lid(ctx,parts,{outline:[[0,c0-.012],[HALF(c0)+.002,c0-.012],[HALF(3.4)+.002,3.4],[HALF(c1)+.002,c1+.002],[0,c1+.002]],hinge,floor:F-.02,narrow:.84,depth:.085,back:.020,lining:[cream,lining],
   ribs:[[.026,[[0,2.92],[.62,2.92],[.68,3.02],[.66,4.42],[.58,4.50],[0,4.50]]],[.020,[[0,3.45],[.66,3.45]]],[.020,[[0,3.98],[.65,3.98]]]]});
  // Walls from the edge of the opening down, a rail along the top, planks with bright strips.
  const at=(x,y,d)=>[x,y,dz(d)],edge=(d,x)=>bonnet(d,x)[1]-.012,W=d=>HALF(d)+.004;
  pair(g,()=>{
   grid(g,range(10,t=>{const d=mix(c0-.012,c1,t);return [[W(d)-.002,edge(d,W(d))],[W(d)-.012,edge(d,W(d))-.030],[W(d)-.016,.900],[W(d)-.040,.880],[W(d)-.044,F]].map(([x,y])=>at(x,y,d));}),paint,PAINT,true);
   for(const d of [3.05,3.40,3.98,4.32])form(.728,[[d-.030,.030,F,.880],[d-.024,.050,F,.884],[d+.024,.050,F,.884],[d+.030,.030,F,.880]],paint,PAINT,{e:4,seg:10,sub:1});
   form(.660,[[3.300,.10,F-.02,.640],[3.360,.17,F-.02,.720],[3.840,.17,F-.02,.720],[3.900,.10,F-.02,.640]],paint,PAINT,{e:3.4,seg:16});
   // the stay that holds the cover, folded along the wall
   rod([[.700,.905,3.02],[.700,.915,3.62]],.010,...chrome,8);
  });
  for(const [d,s] of [[c0-.010,1],[c1,-1]])grid(g,range(4,u=>{const x=mix(-W(d),W(d),u);return [edge(d,Math.abs(x)),.900,F].map((y,j)=>at(x,y,d+s*j*.010));}),paint.map(v=>v*.9),lining,s>0);
  for(let j=0;j<9;j++){const w=1.480/9,x=-.740+j*w;grid(g,range(2,t=>[.004,w-.004].map(o=>at(x+o,F+.002,mix(c0+.01,c1-.02,t)))),wood.map(v=>v*(j%2?1:.80)),sheen,true);if(j)box(x,F+.004,(c0+c1)/2,.009,.006,c1-c0-.06,steel,METAL);}
  // a spare wheel lying ahead, its bright cap
  {const R=[0,F,3.200],{drum}=tools(ctx);drum(R,'y',[[.200,.004],[.262,.010],[.300,.040],[.304,.090],[.290,.140],[.250,.160],[.196,.156]],ink,rubber,36);drum(R,'y',[[.198,.040],[.198,.150],[.186,.158],[.178,.120],[.060,.100],[.052,.130],[.0005,.140]],...chrome,30);}
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES22G,wheels:WHEELS22G,features:features22g,openers:openers22g};
