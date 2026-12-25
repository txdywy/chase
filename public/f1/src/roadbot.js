// 伏牛 OXBOW: a cab-over tractor of this garage's own, that stands up on its nose and becomes a robot. An original
// design with nothing cast, licensed or copied behind it: a tall flat-faced cab with a split screen over the front
// wheels, a sleeper behind it, chimney stacks between them and a bare deck over two driven axles. The two halves of the
// lower cab are the legs, the upper cab slides back over the frame to be the chest, the sleeper opens down the middle
// and its halves are the arms, and the head comes out of the tail.
// Every part is drawn where it sits in the truck; shaders.js (robo) moves it. d is the distance from the bumper.
import {clubTools} from './roadclub.js?v=5';
import {range,undress,bent,facing,rounded,holed} from './road21forms.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const table=rows=>d=>{let k=1;while(k<rows.length-1&&d>rows[k][0])k++;const [a,p]=rows[k-1],[b,q]=rows[k];return mix(p,q,unit((d-a)/(b-a)));};

// The axles (the rear pair half a TANDEM either side of REAR), half the width; the cab from its lower edge to where its
// two halves part, the foot of the screens, their head, the eave, the edge of the roof and its top; the back of the cab.
const AXLE=.72,REAR=4.00,TANDEM=.50,L=5,W=.965,SILL=.36,WAIST=1.38,BELT=1.50,HEAD=2.06,EAVE=2.12,SHOULDER=2.34,ROOF=2.54,TAIL=1.52;
// The sleeper: front and back, floor and roof; the seam between the outer and the inner column of each half.
const BUNK=[1.67,2.43],BED=[1.10,2.60],SEAM=.480;
// The parts of the robot (the whole numbers of the flag in the vertices; the wheels keep theirs).
export const PARTS={frame:30,shell:31,leg:32,toe:33,shoulder:34,arm:35,forearm:36,hand:37,head:38};

export const SHAPES_BOT={
 oxbow:{
  front:AXLE,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.30,
  shoulder:[.050,.045],sill:.500,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.10,.2,0,1],[.10,.2,0,1]],
  body:[[0,1.640,1.630,.940],[1.40,1.640,1.630,.965],[2.45,1.640,1.630,.965],[L,.940,.930,.940]],
  nose:[[.60,.01],[1.20,0],[1.60,.004]],tail:[[.52,.01],[.75,0],[.90,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[.030,.70],top:[.095,.70,1.985],bow:0,bare:true},a:.030,b:.100,c:1.35,d:1.52,base:.840,roof:.800,door:.90,quarter:1.30,frit:.5},
  seat:1.22,trimming:['#6d4a33','#2f3033'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,.500),floor:()=>.510,
 },
};
export const WHEELS_BOT={
 // ten round-ended spokes, like a cart wheel, in copper
 oxbow:{count:10,width:.017,lip:.022,twist:0,polished:true,dish:.030,caliper:'#33363a',cap:'#b8733c',taper:[1.25,1.0,.85,.95]},
};

export function featuresBot(kit){
 const {C,GLASS,LIGHT,LENS,METAL,glass,tint,grid}=kit,{shop,turned,spin}=clubTools(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.60,.03,.05),ink=[.012,.014,.014],coal=[.030,.033,.034];
 const gun=[[.22,.24,.245],C(.36,.72,.35)],pewter=[[.46,.47,.47],C(.34,.75,.3)],bright=[[.72,.72,.71],C(.22,.88,.35)],copper=[[.62,.27,.105],C(.24,.86,.45)],bone=[[.80,.74,.60],C(.28,.03,.80)];
 const amber=[.98,.36,.030],clear=[.86,.86,.80],scarlet=[.56,.014,.012],leather=[.155,.070,.032];
 return {
 oxbow(ctx){
  const {g,G,hero,close,hi,far,paint,PAINT,dz,twin}=ctx,{rod,box,drum}=shop(ctx),P=[paint,PAINT],shade=[tint(paint,.38),PAINT],face=facing(g,grid),marks=[];
  undress(g,TANDEM);
  // Everything drawn by fn belongs to one part (roadbot's opener gives it its flag). s: on both sides, mirrored.
  // up: it is drawn lying along the truck and then stood on end: its d becomes the height, minus its height the d.
  const part=(name,fn,{s=true,up=false}={})=>{
   const a=g.n;s?twin(fn):fn();marks.push([a,g.n,PARTS[name],s?a+(g.n-a)/2:g.n]);
   if(up)for(let i=a;i<g.n;i++){const o=i*17,v=g.v,y=v[o+1],z=v[o+2],b=v[o+4],c=v[o+5];v[o+1]=z-dz(0);v[o+2]=dz(-y);v[o+4]=c;v[o+5]=-b;}
  };
  const z=p=>[p[0],p[1],dz(p[2])];
  const form=(x,rows,c,m,{e=5,seg=16,sub=2}={})=>g.loft(rows.map(([d,w,b,t,o=0])=>({x:x+o,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?Math.ceil(seg*.6):hi?8:6,sub:hero?sub:1,c,m});
  // A block with rounded ends along d: [d0, d1], width, [bottom, top], bevel.
  const slab=(x,d0,d1,w,b,t,c,m,{r=.03,e=7,seg=16}={})=>form(x,hero?[[d0,w-2*r,b+r,t-r],[d0+r*.35,w-r*.6,b+r*.3,t-r*.3],[d0+r,w,b,t],[d1-r,w,b,t],[d1-r*.35,w-r*.6,b+r*.3,t-r*.3],[d1,w-2*r,b+r,t-r]]:close?[[d0,w-1.4*r,b+r*.7,t-r*.7],[d0+r*.7,w,b,t],[d1-r*.7,w,b,t],[d1,w-1.4*r,b+r*.7,t-r*.7]]:[[d0,w,b,t],[d1,w,b,t]],c,m,{e,seg,sub:1});
  const F=[0,0,-1],O=[1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0],NOSE=[.6,0,-1];

  // ==== the skin of the cab, from bumper to eave ====
  // (s: the way round from the middle of the face, y: the height, l: how far it is lifted; the face is all but flat)
  const lean=table([[.33,0],[WAIST,.012],[BELT,.020],[EAVE,.088]]),R=.10,arc=R*Math.PI/2,RUN=W-R,BOW=.030;
  const skin=(s,y,l=0)=>{
   const o=lean(y);
   if(s<=RUN)return z([s,y,o+BOW*(s/RUN)**2-l]);
   if(s<RUN+arc){const a=(s-RUN)/R;return z([RUN+(R+l)*Math.sin(a),y,o+BOW+R-(R+l)*Math.cos(a)]);}
   const d=BOW+R+s-RUN-arc;return z([W+l,y,d+o*(1-smooth((d-.13)/.6))]);
  };
  const at=d=>RUN+arc+d-BOW-R,NEAR=BOW+R,WELL=.525;
  const hem=d=>Math.abs(d-AXLE)<WELL?Math.max(SILL,G.rF-.02+Math.sqrt(WELL*WELL-(d-AXLE)**2)*.98):SILL;
  const frontS=hi?[0,.12,.26,.40,.55,.70,RUN]:[0,RUN],bow=hi?range(hero?6:close?4:2,t=>RUN+arc*t):[RUN,RUN+arc];
  const around=[...frontS,...bow.slice(1)];
  // A stripe of the skin between two heights, over the points of l.
  const stripe=(l,y0,y1,o,c,m,dir)=>face([y0,y1].map(y=>l.map(s=>skin(s,y,o))),c,m,dir);

  // ==== the lower cab: two shells that meet in the middle, a leg each ====
  const flank=[...new Set([NEAR,...(hi?range(hero?18:close?12:7,t=>AXLE-WELL*Math.cos(t*Math.PI)):[AXLE-WELL,AXLE-.33,AXLE,AXLE+.33,AXLE+WELL]),1.38,TAIL])];
  part('leg',()=>{
   const X0=.012,front=[X0,...around.slice(1)],ys=hi?[SILL,.55,.90,1.20,WAIST-.012,WAIST]:[SILL,WAIST];
   face(ys.map((y,i)=>front.map(s=>skin(s,y,hi&&i===5?-.012:0))),...P,[.5,0,-1]);
   face(flank.map(d=>{const a=hem(d),e=WAIST;return (hi?[a,mix(a,e,.12),mix(a,e,.5),e-.012,e]:[a,e]).map((y,i)=>skin(at(d),y,hi&&i===4?-.012:0));}),...P,O);
   // deck, inner wall, back, the dark well over the wheel
   const rim=[...front.map(s=>skin(s,WAIST,-.012)),...flank.slice(1).map(d=>skin(at(d),WAIST,-.012))];
   face(rim.map(p=>[[X0,p[1],p[2]],p]),...P,U);
   if(close){// the shin, under the upper cab until the truck stands up: a bone guard, a copper knee, ribs beside them
    const q=WAIST;
    form(.49,[[.58,.20,q-.05,q+.015],[.66,.36,q-.05,q+.055],[1.10,.44,q-.05,q+.070],[1.20,.36,q-.05,q+.040]],...bone,{e:4,seg:18});
    drum([.49,q,1.350],'y',[[.150,-.02],[.150,.030],[.132,.050],[.085,.054],[.075,.040],[.0005,.044]],...copper,hero?26:14);
    if(hero)for(let j=0;j<4;j++)slab(.49,.71+j*.115,.75+j*.115,.25,q+.040,q+.080,...gun,{r:.008,seg:10});
    if(hero)for(const x of [.14,.84])for(let j=0;j<6;j++)slab(x,.62+j*.14,.70+j*.14,.13,q-.02,q+.022,...gun,{r:.010,seg:10});}
   const inner=hi?[.10,.5,1.0,TAIL]:[.10,TAIL];
   face(inner.map(d=>[SILL+.03,.60,.90,WAIST].map(y=>z([X0,y,d]))),...gun,[-1,0,0]);
   face([SILL,.74,WAIST].map(y=>[X0,.45,W].map(x=>z([x,y,TAIL]))),...gun,B);
   face([.06,AXLE-WELL].map(d=>[X0,.55,W-.03].map(x=>z([x,SILL,d]))),...gun,D);face([AXLE+WELL,TAIL].map(d=>[X0,W-.01].map(x=>z([x,SILL,d]))),...gun,D);
   face([AXLE-WELL,AXLE+WELL].map(d=>[X0,.60].map(x=>z([x,SILL+.02,d]))),coal,satin,D);
   if(hi){
    face(flank.filter(d=>Math.abs(d-AXLE)<=WELL+.001).map(d=>[W-.004,.60].map(x=>z([x,hem(d),d]))),coal,satin,D);
    face([AXLE-WELL,AXLE,AXLE+WELL].map(d=>[SILL,.70,1.0].map(y=>z([.60,y,d]))),coal,satin,O);
    // a black lip round the wheel opening
    rod(range(hero?20:close?12:7,t=>{const d=AXLE-WELL*Math.cos(t*Math.PI);return [W-.004,Math.max(SILL+.03,hem(d)),d];}),.014,ink,satin,hero?8:5);
   }
   // the bumper: a deep plated beam that wraps the corners, a copper lip, fog lamps and a tow eye let into it
   const ends=[X0,...around.slice(1),...[.17,.19].map(at)],beam=[[.285,-.01],[.292,.036],[.315,.048],[.545,.048],[.568,.036],[.575,-.01]];
   face((hi?beam:[beam[0],beam[2],beam[3],beam[5]]).map(([y,l])=>ends.map(s=>skin(s,y,l))),...bright,NOSE);
   face(beam.map(([y,l])=>[l,-.01].map(q=>skin(at(.19),y,q))),...bright,B);
   if(!far)stripe(ends,.548,.566,.0495,...copper,NOSE);
   if(hi){for(const [x,r,c,m] of [[.700,.052,clear,LENS],[.560,.052,amber,LENS]]){const t=turned(skin(x,.430,.048),F);spin(g,t,[[r+.012,-.001],[r+.010,.012],[r,.014],[r-.003,.004]],close?22:10,...gun);spin(g,t,[[r-.002,.004],[r*.6,.011],[.0005,.014]],close?18:8,c,m);}
    slab(.140,-.085,.02,.075,.385,.475,...gun,{r:.018,seg:10});}
   // the radiator: a tall upright mouth between plated posts, its blades across both halves
   const TOP=1.300,g0=.300;
   face([.600,TOP].map(y=>[X0,g0].map(s=>skin(s,y,.004))),ink,satin,F);
   if(hi){const N=hero?22:close?14:7;for(let j=0;j<N;j++){const y=.612+j*(TOP-.612)/N;face([[0,.006],[.005,.024],[.016,.026],[.025,.007]].map(([o,l])=>[X0,g0].map(s=>skin(s,y+o,l))),...pewter,[0,.4,-1]);}}
   {const post=[[-.030,.002],[-.026,.034],[-.012,.042],[.012,.042],[.026,.034],[.030,.002]];
    face(post.map(([o,l])=>[.585,TOP+.030].map(y=>skin(g0+o,y,l))),...bright,F);
    face(post.map(([o,l])=>[X0,g0+.028].map(s=>skin(s,TOP+.012+o,l))),...bright,F);
    if(hi)face([[.0,.004],[.0,.046],[.020,.050],[.020,.004]].map(([o,l])=>[.600,TOP-.02].map(y=>skin(X0+o,y,l))),...copper,F);}
   // twin square lamps in a plated frame each side, a turn lamp above
   {const q=[.500,.830,.690,.880],r=(o,l)=>{const p=rounded([q[0]-o,q[1]+o,q[2]-o,q[3]+o],.030+Math.max(0,o),close?4:1);return [...p,p[0]].map(([s,y])=>skin(s,y,l));};
    face(hi?[r(.024,.002),r(.022,.022),r(.006,.026),r(0,.008)]:[r(.02,.006),r(0,.014)],...bright,F);
    face([q[2],q[3]].map(y=>[q[0],q[1]].map(s=>skin(s,y,.007))),...(far?[clear,LENS]:gun),F);
    if(hi)for(const x of [.585,.745]){const p=rounded([x-.068,x+.068,.708,.862],.018,close?3:1),ring=(k,l)=>[...p,p[0]].map(([s,y])=>skin(x+(s-x)*k,.785+(y-.785)*k,l));face([ring(1,.008),ring(1,.020),ring(.92,.022),ring(.90,.014)],...bright,F);face([ring(.90,.014),ring(.5,.020),ring(.002,.022)],clear,LENS,F);}
    if(hi)face([.915,.965].map(y=>[.520,.810].map(s=>skin(s,y,.012))),amber,LENS,F);
    if(close)face([[.905,.001],[.908,.010],[.972,.010],[.975,.001]].map(([y,l])=>[.508,.822].map(s=>skin(s,y,l))),...gun,F);}
   // a bone band with copper edges, that runs on round the sleeper
   const run=[...[g0+.034,.55,RUN],...bow.slice(1),...[.5,1.0,TAIL].map(at)];
   stripe(run,1.120,1.215,.0030,...bone,NOSE);if(!far)for(const y of [1.108,1.227])stripe(run,y-.009,y+.009,.0045,...copper,NOSE);
   // two steps and a grab iron behind the wheel, the door's lower edge
   if(hi){for(const y of [.46,.68])slab(W-.002,1.285,1.490,.080,y-.020,y+.020,...bright,{r:.012,seg:10});
    face([1.275,1.500].map(d=>[.40,.80].map(y=>skin(at(d),y,.002))),ink,satin,O);}
   if(close){const o=.0025;g.tube([[1.05,WAIST-.01],[1.05,1.01],[.95,1.01]].map(([d,y])=>skin(at(d),y,o)),.0055,.0055,{sides:4,c:ink,m:satin});
    if(hero)for(let j=0;j<16;j++){const s=skin(at(.22+j*.082),1.285,0);drum([s[0],s[1],s[2]-dz(0)],'x',[[.0085,0],[.0060,.005],[.0005,.006]],...P,6);}}
   // the calf seen when the legs part: ribs down the inner wall
   if(hero)for(let j=0;j<6;j++)slab(.012,.22+j*.21,.35+j*.21,.022,.46,1.24,...pewter,{r:.008,seg:10});
  });
  if(hero)part('toe',()=>{
   // (packed over the axle until it is wanted)
   const y=WAIST-1.15;
   form(.49,[[.150,.62,.72+y,1.04+y],[.165,.70,.70+y,1.08+y],[.36,.70,.70+y,1.08+y],[.52,.62,.70+y,1.05+y],[.56,.54,.72+y,1.02+y]],...copper,{e:5,seg:22});
   for(const x of [.28,.49,.70])slab(x,.135,.40,.15,.98+y,1.105+y,...gun,{r:.022});
  });

  // ==== the upper cab: split screen, doors, visor, a raised roof set back from the face ====
  const pane=[.034,.800,1.560,1.990],door=[at(.215),at(.800),1.570,1.965],rimN=hero?7:close?5:2,END=1.52;
  const FLAT=.700,top=x=>x<=FLAT?ROOF+.010*(1-(x/FLAT)**2):mix(ROOF,SHOULDER,(x-FLAT)/(W-FLAT)),CREST=.660;
  part('shell',()=>{
   face([WAIST,BELT].map(y=>[...around,...[.6,1.05,END].map(at)].map(s=>skin(s,y))),...P,NOSE);
   if(hi){face(holed(skin,[0,RUN,BELT,HEAD],pane,.045,rimN),...P,F);face(holed(skin,[at(NEAR),at(.90),BELT,HEAD],door,.045,rimN),...P,O);}
   else{face([BELT,HEAD].map(y=>[0,RUN].map(s=>skin(s,y))),...P,F);face([BELT,HEAD].map(y=>[NEAR,.90].map(d=>skin(at(d),y))),...P,O);}
   face((hi?[BELT,1.68,1.87,HEAD]:[BELT,HEAD]).map(y=>bow.map(s=>skin(s,y))),...P,NOSE);
   face([BELT,HEAD].map(y=>[.90,1.2,END].map(d=>skin(at(d),y))),...P,O);
   face([HEAD,EAVE].map(y=>[...around,...[.4,.9,END].map(at)].map(s=>skin(s,y))),...P,NOSE);
   const l=hi?-.016:.004;
   face((hi?range(3,t=>mix(pane[2]-.004,pane[3]+.004,t)):pane.slice(2)).map(y=>(hi?range(4,t=>mix(pane[0]-.004,pane[1]+.004,t)):pane.slice(0,2)).map(s=>skin(s,y,l))),glass,GLASS,F);
   face([door[2]-.004,door[3]+.004].map(y=>[door[0]-.004,door[1]+.004].map(s=>skin(s,y,l))),glass,GLASS,O);
   if(close)for(const [q,dir] of [[pane,F],[door,O]]){const r=(o,h)=>{const p=rounded([q[0]-o,q[1]+o,q[2]-o,q[3]+o],.045+o,rimN);return [...p,p[0]].map(([s,y])=>skin(s,y,h));};face([r(.016,.001),r(.012,.009),r(.003,.009),r(0,-.002)],...(dir===F?[ink,satin]:gun),dir);}
   // the visor over the screens
   const arcs=[...around,at(.30)],hang=s=>1-smooth((s-RUN-arc*.5)/.16);
   face((hi?[[HEAD-.030,.070],[HEAD-.026,.094],[HEAD-.006,.100],[EAVE-.012,.040],[EAVE,.002]]:[[HEAD-.02,.09],[EAVE,.002]]).map(([y,o])=>arcs.map(s=>skin(s,y,Math.max(.002,o*hang(s))))),...P,[.2,.5,-1]);
   if(hi)face([[HEAD-.030,.070],[HEAD-.004,.002]].map(([y,o])=>arcs.map(s=>skin(s,y,Math.max(.001,o*hang(s))))),...shade,[0,-1,.2]);
   // the roof: a slope up from the eave, a flat with chamfered edges, the flank under them
   const foot=skin(RUN+arc,EAVE),d0=foot[2]-dz(0),up=d=>mix(EAVE,SHOULDER,unit((d-d0)/(CREST-d0)));
   const strip=(xs,dir)=>{const s=x=>x<=RUN?x:RUN+R*Math.asin(Math.min(1,(x-RUN)/R)),a=xs.map(x=>skin(s(x),EAVE)),b=xs.map(x=>z([x,top(x),CREST]));
    face((hi?[0,.5,1]:[0,1]).map(t=>a.map((p,i)=>p.map((v,k)=>mix(v,b[i][k],t)))),...P,[dir[0],.6,-.6]);
    face([CREST,1.1,END-.015].map(d=>xs.map(x=>z([x,top(x),d]))),...P,dir);
    face([[0,END-.015],[-.02,END]].map(([o,d])=>xs.map(x=>z([x,top(x)+o,d]))),...P,[0,.5,1]);};
   strip([0,.35,FLAT],U);strip([FLAT,RUN,...(hi?[RUN+R*.5,RUN+R*.87]:[]),W],[.7,.7,0]);
   face([d0,CREST,1.1,END-.015].map(d=>[EAVE,up(d)].map(y=>z([W,y,d]))),...P,O);
   face([WAIST,EAVE,SHOULDER-.02].map(y=>[0,W].map(x=>z([x,y,END]))),...P,B);
   face([[0,FLAT,W].map(x=>z([x,SHOULDER-.02,END])),[0,FLAT,W].map(x=>z([x,top(x)-.02,END]))],...P,B);
   // the floor, so that the cab is whole when it leaves the legs
   face([.06,END].map(d=>[0,W-.01].map(x=>z([x,WAIST+.002,d]))),coal,satin,D);
   if(close)face([.12,END-.02].map(d=>[0,W-.03].map(x=>z([x,WAIST+.030,d]))),leather,hide,U);
   if(hi){// seats
    const y=WAIST-1.15;
    form(.420,[[.86,.42,1.205+y,1.35+y],[.90,.48,1.205+y,1.39+y],[1.20,.48,1.205+y,1.37+y],[1.28,.42,1.205+y,1.35+y]],leather,hide,{e:4,seg:14});
    form(.420,[[1.22,.42,1.36+y,1.80+y],[1.25,.46,1.33+y,1.86+y],[1.34,.46,1.33+y,1.88+y],[1.38,.40,1.36+y,1.84+y]],leather,hide,{e:4,seg:14});
    // five amber lamps along the brow (one in the middle, below), a trumpet on each side of the roof
    for(const x of [.42,.80]){const d=.200+(x>.7?.075:0);form(x,[[d-.05,.05,EAVE,EAVE+.045],[d-.03,.095,EAVE-.01,EAVE+.066],[d+.05,.085,EAVE-.01,EAVE+.066],[d+.11,.02,EAVE,EAVE+.045]],amber,LENS,{e:2.6,seg:12});}
    const h=[[.560,ROOF+.085,.560],[.560,ROOF+.085,1.180]],q=t=>h[0].map((v,k)=>mix(v,h[1][k],t));
    g.tube([0,.02,.10,.24,.50,.90,1].map(t=>z(q(t))),1,1,{scale:[.066,.064,.042,.029,.023,.021,.026],sides:hero?18:close?12:7,c:copper[0],m:copper[1],up:[0,1,0]});
    drum([h[0][0],h[0][1],h[0][2]-.001],'z',[[.058,0],[.0005,.016]],ink,satin,close?14:7);
    if(close)for(const t of [.35,.88])rod([q(t),[q(t)[0],ROOF-.01,q(t)[2]]],.013,...bright,6);
    // west-coast mirrors on a plated loop
    rod(bent([[W,2.02,.300],[1.055,2.02,.215],[1.055,1.62,.215],[W,1.62,.300]],.05,close?4:2),.011,...bright,close?7:4);
    slab(1.055,.190,.235,.140,1.655,1.985,...bright,{r:.012,e:9,seg:14});
    face([1.68,1.96].map(y=>[.997,1.113].map(x=>z([x,y,.2365]))),[.10,.13,.14],C(.05,.95,.5),B);
   }else slab(1.055,.190,.235,.140,1.655,1.985,...bright);
   // three amber louvres each side of a ridge along the roof: the robot's chest
   if(hi)for(let j=0;j<3;j++){const d=.80+j*.20;face([[d,.001],[d+.014,.030],[d+.090,.030],[d+.12,.001]].map(([q,o])=>[.105,.24,.40-.03*j].map(x=>z([x,top(x)+o,q]))),amber,LENS,U);}
   if(hi)face([[CREST+.04,0],[CREST+.06,.018],[END-.09,.018],[END-.07,0]].map(([d,o])=>[.660,.690].map(x=>z([x,top(x)+o,d]))),...copper,U);
   // the band carries on below the glass; door line, handle, louvres in the corner of the cab
   const run=[...around,...[.6,1.05,END].map(at)];if(!far)stripe(run,BELT-.075,BELT-.057,.0035,...copper,NOSE);
   if(close){
    for(const d of [.175,.960])g.tube([WAIST+.02,1.6,1.85,HEAD-.02].map(y=>skin(at(d),y,.0025)),.0055,.0055,{sides:4,c:ink,m:satin});
    slab(W+.012,.760,.900,.022,1.462,1.488,...bright,{r:.006,seg:8});
    for(let j=0;j<6;j++)slab(W,1.08,1.36,.018,1.60+j*.060,1.632+j*.060,...gun,{r:.006,seg:8});
    rod(bent([[W,2.00,1.010],[W+.045,2.00,1.010],[W+.045,1.44,1.010],[W,1.44,1.010]],.04),.012,...bright,7);
    if(hero)for(let j=0;j<15;j++){const s=skin(at(.22+j*.088),HEAD+.028,0);drum([s[0],s[1],s[2]-dz(0)],'x',[[.0085,0],[.0060,.005],[.0005,.006]],...P,6);}
    for(const s of [.24,.60]){const a=skin(s,1.545,.010),b=skin(s+.17,1.80,-.004);g.tube([a,b],.006,.006,{sides:5,c:ink,m:satin});}
   }
  });
  part('shell',()=>{
   form(0,[[CREST+.06,.05,ROOF-.02,ROOF+.030],[CREST+.16,.115,ROOF-.02,ROOF+.075],[1.28,.115,ROOF-.02,ROOF+.075],[1.44,.05,ROOF-.02,ROOF+.030]],...bone,{e:3,seg:14});
   if(hi){// the lamp in the middle of the brow; the dash, its dials, the wheel in the driver's hands
    form(0,[[.13,.05,EAVE,EAVE+.045],[.15,.095,EAVE-.01,EAVE+.066],[.23,.085,EAVE-.01,EAVE+.066],[.29,.02,EAVE,EAVE+.045]],amber,LENS,{e:2.6,seg:12});
    const y=WAIST-1.15;
    form(0,[[.14,1.50,1.21+y,1.33+y],[.20,1.64,1.21+y,1.38+y],[.38,1.66,1.21+y,1.37+y],[.44,1.60,1.21+y,1.32+y]],ink,hide,{e:4,seg:20});
    if(close)for(const x of [-.60,-.42,-.24])drum([x,1.325+y,.432],'z',[[.045,0],[.045,.014],[.038,.016],[.0005,.010]],...pewter,14);
    const v=g.n,o=[-.42,1.46+y,.60],q=turned(z(o),[0,.72,.68]),n=hero?32:close?16:10;
    g.tube(range(n,t=>q(.185,0,t*2*Math.PI)),.014,.014,{sides:close?6:4,c:ink,m:gloss,up:[0,.8,-.6]});
    for(const a of [0,Math.PI*2/3,Math.PI*4/3])grid(g,[.03,.180].map(r=>[-.012,.012].map(w=>q(Math.hypot(r,w),.002,a+Math.atan2(w,r)))),...copper);
    spin(g,q,[[.045,-.010],[.042,.012],[.0005,.018]],12,ink,gloss);
    for(let i=v;i<g.n;i++){const k=i*17;g.v[k+13]=o[0];g.v[k+14]=o[1];g.v[k+15]=dz(o[2]);g.v[k+16]=3;}
    if(close)rod([[-.42,1.445+y,.585],[-.42,1.26+y,.46]],.020,ink,satin,8);
   }
  },{s:false});

  // ==== the frame: hips, waist, a ribbed trunk, the deck, the tail that holds the head ====
  const [b0,b1]=BUNK,[e0,e1]=BED;
  part('frame',()=>{
   form(0,[[1.56,.60,.50,.90],[1.60,.70,.46,.94],[2.52,.70,.46,.96],[2.58,.94,.44,1.01],[2.66,1.04,.42,1.030],[4.58,1.04,.42,1.030],[4.66,.98,.44,1.02]],coal,satin,{e:8,seg:28});
   // what the sleeper stands on, a locker in each end: the robot's belt
   slab(0,b0+.01,b1-.01,1.90,.850,e0-.012,...P,{r:.030,e:10,seg:28});
   // the deck, painted, falling away to the tail
   face([[2.60,.90],[2.66,1.045],[2.72,1.052],[4.30,1.052],[4.62,1.036],[4.66,1.00]].map(([d,y])=>[-.50,-.47,0,.47,.50].map((x,i)=>z([x,i%4?y:y-.03,d]))),...P,U);
   if(hi){
    if(hero)for(let j=0;j<4;j++)slab(0,2.03+j*.130,2.12+j*.130,.76,.44,.975,...(j%2?pewter:gun),{r:.018,seg:18});
    // the robot's buckle, hidden by the sleeper
    if(hero){slab(0,1.74,2.36,.62,e0-.03,e0-.002,...gun,{r:.012,seg:18});slab(0,1.80,2.30,.20,e0-.02,e0+.012,...copper,{r:.014,seg:14});for(const x of [-.23,.23])for(let j=0;j<3;j++)slab(x,1.82+j*.17,1.93+j*.17,.13,e0-.02,e0+.008,...bone,{r:.008,seg:10});}
    // a dark well in the deck with treads across it, the air lines from the back of the sleeper
    face([2.74,3.44].map(d=>[-.27,.27].map(x=>z([x,1.0535,d]))),ink,satin,U);
    if(close){for(let j=0;j<(hero?8:4);j++)slab(0,2.79+j*(hero?.080:.160),2.825+j*(hero?.080:.160),.50,1.045,1.066,...pewter,{r:.006,seg:10});
     for(const [x,c] of [[-.36,scarlet],[.36,[.05,.16,.42]]])rod(bent([[x,.99,2.52],[x,1.13,2.66],[x*.8,1.10,3.10],[x*.4,1.10,3.44]],.09),.016,c,gloss,7);}
    // fifth wheel: a horseshoe on its cradle, with the slot open to the rear
    form(0,[[3.50,.50,1.04,1.10],[3.54,.70,1.04,1.125],[3.90,.80,1.04,1.130],[4.02,.78,1.04,1.130],[4.10,.74,1.04,1.100]],...pewter,{e:4,seg:20});
    drum([0,1.128,3.84],'y',[[.075,-.01],[.075,.018],[.055,.028],[.0005,.026]],ink,gloss,hero?20:10);
    // spine on the underside: the back of the robot
    if(close)for(let j=0;j<(hero?9:4);j++){const d=2.72+j*(hero?.20:.45);slab(0,d,d+.13,.26,.375,.46,...(j%2?copper:pewter),{r:.020,seg:12});}
   }
  },{s:false});
  part('frame',()=>{
   if(close){
    form(.360,[[2.70,.13,.385,.45],[2.74,.16,.375,.46],[4.40,.16,.375,.46],[4.46,.13,.385,.45]],coal,satin,{e:5,seg:12});
    // a lip each side of the slot, the ramps behind it
    slab(.215,4.12,4.50,.11,1.04,1.080,...gun,{r:.016,seg:10});
    // the locker's lid, its handle; the band on the belt
    slab(W-.012,b0+.09,b1-.09,.022,.895,1.055,...shade,{r:.010,seg:10});slab(W,1.96,2.14,.022,.965,.985,...bright,{r:.006,seg:8});
   }
   if(hi){for(const y of [.47,.985])slab(.525,2.68,4.62,.050,y-.018,y+.018,...gun,{r:.010,seg:8});if(close)for(let j=0;j<6;j++)slab(.525,2.80+j*.34,2.83+j*.34,.040,.48,.98,...gun,{r:.008,seg:8});}
   // a plated tank under the sleeper, with its straps
   const R0=.200;g.lathe([.755,.600,dz(2.05)],[[.0005,-.440],[.150,-.440],[.186,-.425],[R0,-.400],...(close?[-.24,.20].flatMap(o=>[[R0,o],[R0+.010,o+.004],[R0+.010,o+.036],[R0,o+.040]]):[]),[R0,.400],[.186,.425],[.150,.440],[.0005,.440]],{segs:hero?36:close?18:hi?10:7,c:bright[0],m:bright[1],axis:'z'});
   // the foot of the stack
   if(hi)rod(bent([[.50,.62,1.600],[.850,.62,1.592],[.850,1.095,1.592]],.10,close?5:2),.052,...bright,hero?14:close?9:6);
   // a guard over the first pair of driven wheels
   if(hi){const q=[[2.560,.92],[2.70,.93],[2.86,.86],[2.955,.70],[2.965,.46]];for(const [o,dir] of [[0,[0,.4,-1]],[.012,[0,.3,1]]])face(q.map(([d,y])=>[.545,W-.02].map(x=>z([x,y,d+o]))),ink,satin,dir);
    if(close)rod(bent(q.map(([d,y])=>[W-.02,y,d+.006]),.05),.014,...bright,7);}
   // axle stubs
   for(const a of [REAR-TANDEM,REAR+TANDEM])drum([.40,G.rR,a],'x',[[.075,-.40],[.075,.12],[.12,.13],[.12,.22]],gun[0],METAL,hero?14:hi?8:5);
   if(hero){
    // hip joints and thighs, inside the lower cab until the legs come away
    drum([.34,.74,1.99],'x',[[.0005,-.20],[.19,-.19],[.205,-.17],[.205,.17],[.19,.19],[.0005,.20]],...copper,26);
    slab(.35,.56,2.00,.48,.48,1.02,...gun,{r:.03,seg:18});
    for(let j=0;j<7;j++)slab(.35,.78+j*.135,.855+j*.135,.505,.465,1.035,...pewter,{r:.014,seg:18});
    for(const x of [.20,.50])rod([[x,1.040,.60],[x,1.040,1.86]],.026,...copper,10);
   }
  });

  // ==== the sleeper: each half is an upper arm (its outer column) and a forearm (its inner one) ====
  // Drawn lying down: d is the height here, and minus the height is the distance from the bumper.
  const mid=-(b0+b1)/2,XO=(SEAM+W)/2,wO=W-SEAM,XI=SEAM/2,wI=SEAM-.012;
  part('arm',()=>{
   const w=wO,b=-b1,t=-b0,r=.035;
   form(XO,hi?[[e0,w-2*r,b+r,t-r],[e0+.012,w-.02,b+.01,t-.01],[e0+.035,w,b,t],[SHOULDER,w,b,t],[SHOULDER+.02,w-.012,b,t,-.006],[mix(SHOULDER,e1,.75),w-.150,b+.02,t-.01,-.075],[e1-.004,w-.225,b+.045,t-.03,-.1125],[e1,w-.28,b+.075,t-.06,-.115]]:[[e0,w,b,t],[SHOULDER,w,b,t],[e1,w-.24,b+.03,t-.02,-.115]],...P,{e:12,seg:30,sub:1});
   // the band, its copper edges
   slab(XO,1.120,1.215,w+.008,b-.004,t+.004,...bone,{r:.004,seg:26,e:12});
   if(close)for(const y of [1.111,1.224])slab(XO,y-.009,y+.009,w+.012,b-.006,t+.006,...copper,{r:.003,seg:26,e:12});
   // the stack stands against the front of it
   const S=[.850,-1.592,0],k=[[.052,e0],[.052,1.24],[.078,1.245],[.082,1.26],[.082,2.44],[.078,2.455],[.054,2.46],[.054,2.80],[.047,2.806],[.043,2.80],[.043,2.70],[.0005,2.695]];
   drum(S,'z',k.filter((_,i)=>hi||![2,5,8,9,10].includes(i)),...bright,hero?26:close?14:hi?8:6);
   if(close){for(let j=0;j<(hero?11:6);j++)for(let i=0;i<(hero?10:6);i++){const a=(i+(j%2)/2)/(hero?10:6)*2*Math.PI,q=1.32+j*(hero?.105:.19),f=(u,v)=>[S[0]+.0835*Math.cos(a+u),S[1]+.0835*Math.sin(a+u),dz(q+v)];grid(g,[[f(-.16,-.028),f(-.16,.028)],[f(.16,-.028),f(.16,.028)]],ink,satin,true);}
    for(const q of [1.40,2.36])slab(.850,q-.014,q+.014,.05,-b0-.01,-1.60,...gun,{r:.005,seg:8});}
   if(hi){// the bunk's window and a vent on the flank, ribs down the back
    const q=rounded([-2.250,-1.870,1.690,2.050],.060,close?5:2),ring=(o,l)=>[...q,q[0]].map(([y,d])=>[W+l,-2.06+(y+2.06)*o,dz(1.87+(d-1.87)*o)]);
    face([ring(1.10,.001),ring(1.08,.012),ring(1.01,.012),ring(1,.002)],...copper,O);face([ring(1,.004),ring(.002,.004)],glass,GLASS,O);
    if(close)for(let j=0;j<4;j++)slab(W+.002,2.130+j*.050,2.160+j*.050,.018,-2.24,-1.88,...gun,{r:.006,seg:8});
    if(close)for(let j=0;j<5;j++)slab(XO,1.50+j*.13,1.57+j*.13,.26,b-.018,b+.02,...gun,{r:.010,seg:10});
    // the shoulder joint, let into the flank
    drum([W-.03,mid,1.420],'x',[[.115,0],[.115,.040],[.100,.050],[.060,.050],[.055,.040],[.0005,.038]],...copper,hero?28:12);}
  },{up:true});
  part('forearm',()=>{
   const w=wI,b=-b1+.030,t=-b0-.030,r=.035;
   form(XI,hi?[[e0,w-2*r,b+r,t-r],[e0+.035,w,b,t],[e1-.06,w,b,t],[e1-.018,w-.02,b+.012,t-.012],[e1,w-2*r,b+r,t-r]]:[[e0,w,b,t],[e1,w,b,t]],...P,{e:12,seg:28,sub:1});
   slab(XI,1.120,1.215,w+.006,b-.004,t+.004,...bone,{r:.004,seg:24,e:12});
   if(hi){// a copper keel and three blades on the back of the sleeper: the front of the forearm
    form(XI,[[1.58,.05,b-.030,b+.02],[1.68,.10,b-.044,b+.02],[2.26,.10,b-.044,b+.02],[2.38,.05,b-.030,b+.02]],...copper,{e:3,seg:10});
    if(close)for(const x of [XI-.145,XI+.145])for(let j=0;j<5;j++)slab(x,1.62+j*.14,1.71+j*.14,.09,b-.016,b+.02,...gun,{r:.008,seg:8});
    slab(XI,2.44,2.50,w+.010,b-.006,t+.006,...bone,{r:.010,seg:24,e:12});}
   if(hero)drum([XI,mid,e0+.05],'x',[[.0005,-.19],[.16,-.185],[.175,-.17],[.175,.17],[.16,.185],[.0005,.19]],...gun,24);
  },{up:true});
  if(hero)part('hand',()=>{
   const y=mid,q=e1-.05; // (its knuckles end just inside the roof)
   slab(XI,q-.62,q-.10,.24,y-.13,y+.13,...gun,{r:.03});
   slab(XI,q-.34,q-.12,.32,y-.16,y+.16,...copper,{r:.03});
   for(let j=0;j<4;j++){const v=y-.122+j*.081;form(XI+.03,[[q-.145,.18,v-.030,v+.030],[q-.130,.23,v-.036,v+.036],[q-.02,.23,v-.036,v+.036],[q,.19,v-.030,v+.030]],...pewter,{e:4,seg:12});}
   form(XI-.150,[[q-.20,.060,y-.200,y-.110],[q-.18,.078,y-.210,y-.100],[q-.06,.078,y-.205,y-.100],[q-.04,.060,y-.195,y-.110]],...pewter,{e:4,seg:12});
  },{up:true});

  // ==== the tail: a cross-member in two halves with the lamps, a mud flap ====
  part('shoulder',()=>{
   const x0=.008;
   const sec=[[4.68,.52],[4.70,.485],[4.90,.485],[4.975,.52],[L,.58],[L,.86],[4.975,.915],[4.92,.935],[4.70,.935],[4.68,.90]];
   face(sec.map(([d,y])=>[x0,.40,.80,.905,.935].map((x,i)=>z([x,mix(y,.71,i===4?.12:0),d-(x>.8?.030*(i===4?1.6:.3):0)]))),...P,[0,0,1]);
   for(const [x,dir] of [[x0,[-1,0,0]],[.935,O]])face([[4.70,4.92],[4.70,4.92]].map((r,i)=>r.map(d=>z([x,i?.92:.50,d]))),...shade,dir);
   const lamp=(a,b,y0,y1,c,m,l)=>face([y0,y1].map(y=>[a,(a+b)/2,b].map(x=>z([x,y,L+l]))),c,m,B);
   if(hi){const q=rounded([.42,.88,.625,.805],.045,close?4:1),ring=(k,l)=>[...q,q[0]].map(([x,y])=>z([.65+(x-.65)*k,.715+(y-.715)*(k<1?1-(1-k)*2.4:1+(k-1)*2.4),L+l]));face([ring(1.05,.001),ring(1.04,.014),ring(1,.014),ring(.98,.004)],...copper,B);}
   lamp(.44,.72,.640,.790,scarlet,LIGHT,.006);lamp(.725,.86,.640,.790,amber,LENS,.006);
   if(close)for(const x of [.53,.62])face([.642,.788].map(y=>[x-.004,x+.004].map(v=>z([v,y,L+.008]))),ink,satin,B);
   if(hi)slab(.76,4.965,4.985,.33,.16,.52,ink,satin,{r:.006,seg:10});
  });
  if(close)part('frame',()=>{drum([0,.60,4.72],'z',[[.0005,-.06],[.060,-.05],[.060,.04],[.042,.055],[.0005,.05]],...gun,14);},{s:false});

  // ==== the head, face up inside the tail: a broad brow, one amber visor, short horns of its own ====
  if(hero)part('head',()=>{
   slab(0,3.98,4.26,.24,.62,.90,...gun,{r:.03});
   form(0,[[4.16,.26,.58,.92],[4.19,.33,.55,.985],[4.30,.39,.53,1.010],[4.40,.42,.52,.990],[4.52,.41,.53,.955],[4.62,.33,.57,.905],[4.655,.20,.62,.850]],...P,{e:4,seg:30});
   // muzzle, brow and crest
   form(0,[[4.150,.15,.90,1.000],[4.165,.20,.88,1.030],[4.285,.23,.88,1.045],[4.310,.20,.90,1.025]],...bone,{e:4,seg:18});
   form(0,[[4.418,.36,.90,1.010],[4.435,.42,.88,1.030],[4.475,.42,.88,1.012],[4.500,.36,.88,.985]],...copper,{e:4,seg:20});
   form(0,[[4.44,.05,.90,1.030],[4.52,.075,.88,1.010],[4.62,.065,.80,.955],[4.670,.03,.74,.880]],...bone,{e:3,seg:12});
   face([[4.335,1.004],[4.345,1.016],[4.395,1.014],[4.405,1.000]].map(([d,y])=>[-.185,-.12,0,.12,.185].map(x=>z([x,y-.9*x*x,d+.35*Math.abs(x)*.25]))),[1,.50,.06],LENS,U);
  },{s:false});
  if(hero)part('head',()=>{
   for(const d of [4.195,4.235,4.275])slab(.055,d-.010,d+.010,.055,1.036,1.050,...gun,{r:.004,seg:8});
   drum([.205,.755,4.40],'x',[[.090,-.02],[.090,.030],[.070,.045],[.0005,.040]],...copper,20);
   const h=bent([[.235,.76,4.41],[.345,.77,4.42],[.385,.80,4.54],[.340,.86,4.675]],.12,6);
   g.tube(h.map(z),.046,.046,{sides:12,c:bone[0],m:bone[1],scale:h.map((_,i)=>mix(1,.12,(i/(h.length-1))**1.4))});
  });
  ctx.frame=marks;
 },
 };
}

export function openersBot(){
 return {
 // Gives every vertex the flag of its part. The extras hold which side it is on (x: -1, 0, 1) and where the bumper is (z).
 oxbow({g,G,frame}){
  const put=(i,id,s)=>{const o=i*17;g.v[o+13]=s;g.v[o+14]=0;g.v[o+15]=G.z0;g.v[o+16]=id+.5;};
  for(const [a,b,id,half] of frame)for(let i=a;i<b;i++)put(i,id,half===b?0:i<half?1:-1);
  // (the wheels keep their own flag and centre, and are marked as part of something that moves)
  for(let i=0;i<g.n;i++){const w=g.v[i*17+16];if(w>.9&&w<2.4)g.v[i*17+16]=w+.5;}
 },
 };
}
export const pack={shapes:SHAPES_BOT,wheels:WHEELS_BOT,features:featuresBot,openers:openersBot};
