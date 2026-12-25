// 伏牛 OXBOW: a cab-over tractor of this garage's own, that stands up on its nose and becomes a robot. An original
// design with nothing cast, licensed or copied behind it: a low streamlined cab with one wrap-round visor and a pair of
// swept copper horns; the two halves of its lower cab are the legs, the shell above them slides back over
// the frame to be the chest, the wings over the rear wheels are the arms, and the head comes out of the tail.
// Every part is drawn where it sits in the truck; shaders.js (robo) moves it. d is the distance from the bumper.
import {clubTools} from './roadclub.js?v=5';
import {range,undress,bent,facing,rounded} from './road21forms.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const table=rows=>d=>{let k=1;while(k<rows.length-1&&d>rows[k][0])k++;const [a,p]=rows[k-1],[b,q]=rows[k];return mix(p,q,unit((d-a)/(b-a)));};

const AXLE=.98,REAR=4.08,L=5,W=.965,SILL=.33,WAIST=1.15,ROOF=2.16,TAIL=1.90;
// The parts of the robot (the whole numbers of the flag in the vertices; the wheels keep theirs).
export const PARTS={frame:30,shell:31,leg:32,toe:33,shoulder:34,arm:35,forearm:36,hand:37,head:38};

export const SHAPES_BOT={
 oxbow:{
  front:AXLE,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.42,
  shoulder:[.050,.045],sill:.500,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.10,.2,0,1],[.10,.2,0,1]],
  body:[[0,1.10,1.09,.90],[1.40,1.14,1.13,.965],[2.72,1.10,1.09,.95],[L,.94,.93,.94]],
  nose:[[.60,.01],[1.00,0],[1.10,.004]],tail:[[.52,.01],[.75,0],[.90,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[.30,.70],top:[.60,.70,1.90],bow:0,bare:true},a:.30,b:.60,c:1.55,d:1.88,base:.840,roof:.800,door:.90,quarter:1.40,frit:.5},
  seat:1.36,trimming:['#6d4a33','#2f3033'],cuts:[[0,.5,1],[0,1]],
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
 const gun=[[.22,.24,.245],C(.36,.72,.35)],pewter=[[.46,.47,.47],C(.34,.75,.3)],copper=[[.62,.27,.105],C(.24,.86,.45)],bone=[[.80,.74,.60],C(.28,.03,.80)];
 const amber=[.98,.36,.030],clear=[.86,.86,.80],scarlet=[.56,.014,.012],leather=[.155,.070,.032];
 return {
 oxbow(ctx){
  const {g,G,hero,close,hi,far,paint,PAINT,dz,twin}=ctx,{rod,box,drum}=shop(ctx),P=[paint,PAINT],shade=[tint(paint,.38),PAINT],face=facing(g,grid),marks=[];
  undress(g);
  // Everything drawn by fn belongs to one part (roadbot's opener gives it its flag). s: on both sides, mirrored.
  const part=(name,fn,s=true)=>{const a=g.n;s?twin(fn):fn();marks.push([a,g.n,PARTS[name],s?a+(g.n-a)/2:g.n]);};
  const z=p=>[p[0],p[1],dz(p[2])];
  const form=(x,rows,c,m,{e=5,seg=16,sub=2}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?Math.ceil(seg*.6):hi?8:6,sub:hero?sub:1,c,m});
  // A block with rounded ends along d: [d0, d1], width, [bottom, top], bevel.
  const slab=(x,d0,d1,w,b,t,c,m,{r=.03,e=7,seg=16}={})=>form(x,hi?[[d0,w-2*r,b+r,t-r],[d0+r*.35,w-r*.6,b+r*.3,t-r*.3],[d0+r,w,b,t],[d1-r,w,b,t],[d1-r*.35,w-r*.6,b+r*.3,t-r*.3],[d1,w-2*r,b+r,t-r]]:[[d0,w,b,t],[d1,w,b,t]],c,m,{e,seg,sub:1});
  const steps=(a,b,q)=>range(Math.max(1,Math.round((b-a)/q*(hero?1.6:close?1:hi?.6:.25))),t=>mix(a,b,t));
  const F=[0,0,-1],O=[1,0,0],B=[0,0,1],U=[0,1,0];

  // ==== the lower cab: two shells that meet in the middle, a leg each ====
  const lean=table([[.33,.075],[.52,.018],[.74,0],[.95,.030],[1.15,.095]]),R=.30,arc=R*Math.PI/2;
  // (s: the way round from the middle of the nose; the nose is bowed, its corners are round)
  const RUN=W-R,skin=(s,y,l=0)=>{
   const o=lean(y),tuck=.030*smooth((.55-y)/.25);
   if(s<=RUN)return z([s,y,o+.050*(s/RUN)**2-l]);
   if(s<RUN+arc){const a=(s-RUN)/R;return z([RUN+(R+l)*Math.sin(a)-tuck*Math.sin(a),y,o*(1-Math.sin(a)*.5)+.050+R-(R+l)*Math.cos(a)]);}
   const d=.050+R+s-RUN-arc;return z([W+l-tuck,y,d+o*.5*(1-smooth((d-.35)/.5))]);
  };
  const at=d=>RUN+arc+d-.050-R,WELL=.545;
  const hem=d=>Math.abs(d-AXLE)<WELL?Math.max(SILL,G.rF+Math.sqrt(WELL*WELL-(d-AXLE)**2)*.98):SILL;
  const around=[...(hi?range(hero?6:3,t=>mix(.018,RUN,t)):[.018,RUN]),...range(hero?8:close?5:hi?3:1,t=>RUN+arc*t).slice(1)];
  const flank=[...new Set([.42,...(hi?range(hero?18:close?12:7,t=>AXLE-WELL*Math.cos(t*Math.PI)):[AXLE-WELL,AXLE-.33,AXLE,AXLE+.33,AXLE+WELL]),1.60,1.75,TAIL])];
  part('leg',()=>{
   const ys=hi?[SILL,.36,.45,.60,.74,.88,1.00,1.10,1.135,WAIST]:[SILL,.74,WAIST];
   face(ys.map((y,i)=>around.map(s=>skin(s,y,hi&&(i===0||i===ys.length-1)?-.014:0))),...P,[.5,0,-1]);
   face(flank.map(d=>{const a=hem(d),e=WAIST;return (hi?[a,mix(a,e,.12),mix(a,e,.4),mix(a,e,.75),e-.015,e]:[a,e]).map((y,i)=>skin(at(d),y,hi&&i===5?-.014:0));}),...P,O);
   // deck, inner wall, back, the dark well over the wheel
   const rim=[...around.map(s=>skin(s,WAIST,-.014)),...flank.slice(1).map(d=>skin(at(d),WAIST,-.014))];
   face(rim.map(p=>[[.018,p[1],p[2]],p]),...P,U);
   if(close){// the shin, under the shell until the truck stands up: a bone guard, a copper knee, ribs beside them
    form(.49,[[.62,.20,1.10,1.165],[.70,.34,1.10,1.200],[1.30,.42,1.10,1.215],[1.42,.34,1.10,1.190]],...bone,{e:4,seg:18});
    drum([.49,1.150,1.62],'y',[[.170,-.02],[.170,.030],[.150,.050],[.095,.054],[.085,.040],[.0005,.044]],...copper,hero?26:14);
    if(hero)for(let j=0;j<4;j++)slab(.49,.76+j*.14,.80+j*.14,.24,1.19,1.222,...gun,{r:.008,seg:10});
    if(hero)for(const x of [.15,.83])for(let j=0;j<5;j++)slab(x,.70+j*.15,.78+j*.15,.13,1.13,1.170,...gun,{r:.010,seg:10});}
   const inner=hi?[.10,.5,1.0,1.5,TAIL]:[.10,TAIL];
   face(inner.map(d=>[SILL+.03,.60,.90,WAIST].map(y=>z([.018,y,d]))),...gun,[-1,0,0]);
   face([SILL,.74,WAIST].map(y=>[.018,.45,W-.02].map(x=>z([x,y,TAIL]))),...gun,B);
   face([.12,.42].map(d=>[.018,.55,.80].map(x=>z([x,SILL,d]))),...gun,[0,-1,0]);face([1.54,TAIL].map(d=>[.018,W-.03].map(x=>z([x,SILL,d]))),...gun,[0,-1,0]);
   face([.42,1.54].map(d=>[.018,.60].map(x=>z([x,SILL+.02,d]))),coal,satin,[0,-1,0]);
   if(hi){
    face(flank.filter(d=>Math.abs(d-AXLE)<=WELL+.001).map(d=>[W-.010,.60].map(x=>z([x,hem(d),d]))),coal,satin,[0,-1,0]);
    face([.43,.98,1.53].map(d=>[SILL,.70,1.0].map(y=>z([.60,y,d]))),coal,satin,O);
   }
   // a rolled copper lip round the wheel opening
   if(hi)rod(range(hero?20:close?12:7,t=>{const d=AXLE-WELL*Math.cos(t*Math.PI);return [W-.018+.012*Math.sin(t*Math.PI),Math.max(SILL+.03,hem(d)),d];}),.017,...copper,hero?8:5);
   // the yoke: a curved copper bar low across the nose, with a knuckle in the middle
   const yoke=(s,y,l)=>skin(s,y+.045*smooth(s/RUN)-.0,l),sec=[[-.075,.0],[-.070,.050],[-.035,.082],[.035,.082],[.070,.050],[.075,0]],ends=[...around,...(hi?[.44,.47]:[.45]).map(at)];
   face(sec.map(([y,l])=>ends.map(s=>yoke(s,.415+y,l+.012))),...copper,[.4,0,-1]);
   if(hi){const e=at(.47);face([sec.map(([y,l])=>yoke(e,.415+y,l+.012)),sec.map(([y])=>yoke(e,.415+y,0))],...copper,B);
    slab(.105,-.062,.060,.17,.335,.500,...gun,{r:.028});}
   // a nostril each side: a deep oval mouth with three blades, a copper rim
   const oval=(cx,cy,a,b,l,n)=>range(n,t=>{const q=t*2*Math.PI,c=Math.cos(q),s=Math.sin(q);return skin(cx+a*Math.sign(c)*Math.abs(c)**.72,cy+b*Math.sign(s)*Math.abs(s)**.72+.045*c,l);}),n=hero?36:close?22:hi?12:8;
   const mouth=[.345,.665];
   face([oval(...mouth,.250,.112,.004,n),oval(...mouth,.250,.112,.026,n),oval(...mouth,.222,.086,.026,n),oval(...mouth,.214,.080,.006,n)],...copper,F);
   face([oval(...mouth,.216,.082,.007,n),oval(...mouth,.001,.001,.007,n)],ink,satin,F);
   if(hi)for(const y of [-.040,0,.040])face([[y-.009,.010],[y,.022],[y+.009,.010]].map(([q,l])=>range(hero?8:3,t=>{const c=mix(-.19,.19,t);return skin(mouth[0]+c,mouth[1]+q+.045*c/.25,l);})),...pewter,F);
   // a brow lamp: a slim bar that runs out round the corner
   const lampS=hi?range(hero?16:close?9:4,t=>mix(.30,RUN+arc*.86,t)):[.30,RUN,RUN+arc*.86],bar=(w,l)=>[-1,1].map(k=>lampS.map((s,i)=>{const e=Math.sqrt(Math.max(.02,1-(Math.abs(i/(lampS.length-1)*2-1))**10));return skin(s,.905+.055*smooth((s-.30)/.75)+k*w*e,l);}));
   if(hi)face([bar(.056,.003)[0],bar(.050,.020)[0],bar(.036,.020)[0],bar(.034,.008)[0]],...copper,[.4,0,-1]);
   if(hi)face([bar(.056,.003)[1],bar(.050,.020)[1],bar(.036,.020)[1],bar(.034,.008)[1]],...copper,[.4,0,-1]);
   face(bar(.035,.010),clear,LENS,[.4,0,-1]);
   if(close)for(const t of [.2,.4,.6,.8]){const s=mix(.30,RUN+arc*.86,t);face([-.034,.034].map(k=>[-.004,.004].map(o=>skin(s+o,.905+.055*smooth((s-.30)/.75)+k,.0125))),ink,satin,[.4,0,-1]);}
   // steps and a tank ahead of the frame, a bone panel line along the flank
   if(hi){for(const y of [.42,.62,.82])slab(W-.010,1.590,1.850,.07,y-.016,y+.016,...pewter,{r:.010,seg:10});
    face([1.575,1.865].map(d=>[.36,.90].map(y=>skin(at(d),y,.003))),ink,satin,O);}
   if(close){const l=[[.40,1.075],[1.0,1.085],[1.88,1.085]].map(([d,y])=>[W-.010,y,d]);rod(l,.010,...copper,6);}
   // the calf seen when the legs part: ribs down the inner wall
   if(hero)for(let j=0;j<7;j++)slab(.016,.36+j*.20,.48+j*.20,.030,.46,.98,...pewter,{r:.010,seg:10});
  });
  if(hero)part('toe',()=>{
   // (packed inside the nose until it is wanted)
   form(.49,[[.150,.62,.70,1.04],[.165,.70,.68,1.08],[.36,.70,.68,1.08],[.52,.62,.68,1.05],[.56,.54,.70,1.02]],...copper,{e:5,seg:22});
   for(const x of [.28,.49,.70])slab(x,.135,.40,.15,.98,1.105,...gun,{r:.022});
  });

  // ==== the shell above: rounded in plan, raked in front, one visor right round it ====
  const hs=table([[1.15,.955],[1.45,.950],[1.62,.930],[1.92,.840],[2.05,.745],[2.13,.610],[2.16,.46]]),fr=table([[1.15,.125],[1.45,.200],[1.56,.255],[1.92,.560],[2.05,.735],[2.13,.920],[2.16,1.07]]),bk=table([[1.15,1.885],[1.60,1.870],[1.92,1.800],[2.05,1.720],[2.13,1.600],[2.16,1.46]]);
  const plan=(u,y,l=0)=>{ // u 0 at the middle of the front, 1 at the middle of the back
   const w=hs(y),a=fr(y),b=bk(y),q=-Math.PI/2+u*Math.PI,c=Math.cos(q),s=Math.sin(q),e=s<0?.62:.40,m=(a+b)/2,h=(b-a)/2;
   const x=w*Math.abs(c)**(s<0?.62:.40),d=m+h*Math.sign(s)*Math.abs(s)**e,nx=Math.max(.0,c),nd=s;
   return z([u===0||u===1?0:x+l*nx,y+l*.35,d+l*nd]);
  };
  const us=hi?range(hero?44:close?26:14,t=>t):range(8,t=>t),band=[1.525,1.905],vis=(y0,y1,l,c,m,a,b,n=5)=>{const u=us.filter(t=>t>a&&t<b),r=[a,...u,b];face(range(hi?n:1,t=>r.map(t2=>plan(t2,mix(y0,y1,t),l))),c,m,O);};
  const low=hi?[1.15,1.17,1.30,1.45,band[0]]:[1.15,band[0]],high=hi?[band[1],1.95,2.00,2.05,2.09,2.13,2.15,ROOF]:[band[1],2.05,ROOF];
  const FRONT=.545,BACK=[.80,1];
  part('shell',()=>{
   face(low.map(y=>us.map(u=>plan(u,y))),...P,O);
   face(high.map(y=>us.map(u=>plan(u,y))),...P,[1,.6,0]);
   {const top=us.map(u=>plan(u,ROOF)),mid=us.map(u=>{const p=plan(u,ROOF);return [p[0]*.45,ROOF+.014,mix(dz(1.26),p[2],.45)];});face([top,mid,us.map(()=>[0,ROOF+.018,dz(1.26)])],...P,U);}
   // the glass, the pillar behind the door, the window in the back
   vis(band[0]-.006,band[1]+.006,hi?-.012:.002,glass,GLASS,0,FRONT);vis(band[0]-.006,band[1]+.006,hi?-.012:.002,glass,GLASS,...BACK);
   vis(band[0],band[1],0,...P,FRONT,BACK[0]);
   if(hi){for(const y of band)vis(y-.016,y+.016,.007,...copper,0,1,1);
    for(const u of [FRONT,BACK[0],.345])face([-.0045,.0045].map(o=>range(6,t=>plan(u+o*(u===.345?1.4:1),mix(...band,t),.004))),...(u===.345?gun:P),O);}
   // a floor, so that the shell is whole when it leaves the legs
   face([us.map(u=>plan(u,1.152)),us.map(()=>[0,1.152,dz(1.0)])],coal,satin,[0,-1,0]);
   if(close)face([us.map(u=>{const p=plan(u,1.22);return [p[0]*.97,1.200,p[2]];}),us.map(()=>[0,1.200,dz(1.0)])],leather,hide,U);
   // seats
   if(hi){form(.360,[[1.08,.40,1.205,1.36],[1.12,.46,1.205,1.40],[1.42,.46,1.205,1.38],[1.50,.40,1.205,1.36]],leather,hide,{e:4,seg:14});
    form(.360,[[1.44,.40,1.36,1.80],[1.47,.44,1.33,1.86],[1.56,.44,1.33,1.88],[1.60,.38,1.36,1.84]],leather,hide,{e:4,seg:14});}
   // horns: they leave the shell behind the door and sweep out, back and up to a point
   const horn=bent([[.80,1.72,1.58],[1.02,1.76,1.60],[1.09,2.00,1.74],[.965,2.235,1.99]],.24,close?6:3),N=horn.length-1;
   if(hi)g.tube(horn.map(z),.072,.072,{sides:hero?16:close?10:6,c:copper[0],m:copper[1],scale:horn.map((_,i)=>mix(1,.10,(i/N)**1.5))});
   else g.tube([horn[0],horn[N>>1],horn[N]].map(z),.066,.066,{sides:4,c:copper[0],m:copper[1],scale:[1,.8,.12]});
   if(hi)drum([.850,1.728,1.585],'x',[[.105,-.03],[.105,.018],[.082,.040],[.070,.040]],...gun,hero?22:10);
   // three amber louvres each side of a ridge along the roof
   if(hi){for(let j=0;j<3;j++){const d=1.00+j*.17;face([[d,.003],[d+.012,.026],[d+.075,.026],[d+.10,.003]].map(([q,l])=>[.085,.20,.330-.03*j].map(x=>z([x,ROOF+.012+l-.02*(x/.3)**2,q]))),amber,LENS,U);}
    }
   if(close){// door line, handle, bone cheek line
    const run=[...range(6,t=>plan(.345,mix(1.165,band[0]-.02,t),.0025)),];g.tube(run,.0055,.0055,{sides:4,c:ink,m:satin});
    g.tube(range(6,t=>plan(.532,mix(1.165,band[0]-.02,t),.0025)),.0055,.0055,{sides:4,c:ink,m:satin});
    g.tube(range(4,t=>plan(mix(.485,.515,t),1.44,.018)),.012,.012,{sides:6,c:copper[0],m:copper[1]});
   }
  });
  part('shell',()=>{
   form(0,[[.82,.05,2.03,2.10],[.94,.10,2.06,2.185],[1.40,.10,2.10,2.205],[1.66,.05,2.02,2.12]],...bone,{e:3,seg:14});
   if(hi){// the dash, its dials, the wheel in the driver's hands
    form(0,[[.36,1.30,1.21,1.40],[.42,1.50,1.21,1.46],[.60,1.56,1.21,1.45],[.66,1.50,1.21,1.40]],ink,hide,{e:4,seg:20});
    if(close)for(const x of [-.54,-.36,-.18])drum([x,1.40,.652],'z',[[.050,0],[.050,.014],[.042,.016],[.0005,.010]],...pewter,14);
    const v=g.n,o=[-.36,1.50,.80],q=turned(z(o),[0,.62,.78]),n=hero?32:close?16:10;
    g.tube(range(n,t=>q(.185,0,t*2*Math.PI)),.014,.014,{sides:close?6:4,c:ink,m:gloss,up:[0,.8,-.6]});
    for(const a of [0,Math.PI*2/3,Math.PI*4/3])grid(g,[.03,.180].map(r=>[-.012,.012].map(w=>q(Math.hypot(r,w),.002,a+Math.atan2(w,r)))),...copper);
    spin(g,q,[[.045,-.010],[.042,.012],[.0005,.018]],12,ink,gloss);
    for(let i=v;i<g.n;i++){const k=i*17;g.v[k+13]=o[0];g.v[k+14]=o[1];g.v[k+15]=dz(o[2]);g.v[k+16]=3;}
    if(close)rod([[-.36,1.485,.78],[-.36,1.30,.60]],.020,ink,satin,8);
   }
  },false);

  // ==== the frame: hips, waist, a ribbed trunk, the tail that holds the head ====
  part('frame',()=>{
   form(0,[[1.93,.60,.50,.96],[1.96,.70,.46,1.00],[2.52,.66,.47,1.00],[2.62,.96,.44,1.04],[2.70,1.06,.42,1.065],[4.58,1.08,.42,1.065],[4.66,1.02,.44,1.05]],...gun,{e:8,seg:28});
   if(hi){
    for(let j=0;j<5;j++)slab(0,2.02+j*.105,2.09+j*.105,.74,.44,1.030,...(j%2?pewter:gun),{r:.018,seg:18});
    // fifth wheel and its ramp behind the cab
    form(0,[[2.86,.62,1.05,1.115],[2.90,.78,1.05,1.130],[3.42,.78,1.05,1.130],[3.62,.46,1.05,1.085]],...pewter,{e:4,seg:18});
    drum([0,1.128,3.16],'y',[[.075,-.01],[.075,.020],[.055,.032],[.0005,.030]],ink,gloss,hero?20:10);
    // spine on the underside: the back of the robot
    for(let j=0;j<(close?9:4);j++){const d=2.80+j*(close?.20:.45);slab(0,d,d+.13,.26,.375,.46,...(j%2?copper:pewter),{r:.020,seg:12});}
   }
  },false);
  part('frame',()=>{
   if(hi){form(.360,[[2.78,.13,.385,.45],[2.82,.16,.375,.46],[4.40,.16,.375,.46],[4.46,.13,.385,.45]],coal,satin,{e:5,seg:12});}
   // axle stubs
   drum([.40,G.rF,REAR],'x',[[.075,-.40],[.075,.12],[.12,.13],[.12,.22]],gun[0],METAL,hero?14:hi?8:5);
   if(hero){
    // hip joints and thighs, inside the lower cab until the legs come away
    drum([.34,.74,1.99],'x',[[.0005,-.20],[.19,-.19],[.205,-.17],[.205,.17],[.19,.19],[.0005,.20]],...copper,26);
    slab(.34,.80,2.00,.34,.50,.98,...gun,{r:.03,seg:18});
    for(let j=0;j<5;j++)slab(.34,1.18+j*.135,1.255+j*.135,.365,.485,.995,...pewter,{r:.014,seg:18});
    for(const x of [.20,.48])rod([[x,1.010,.95],[x,1.010,1.86]],.026,...copper,10);
   }
  });

  // ==== the wings over the rear wheels: upper arm, forearm, and the hand folded away in it ====
  const X=.785,wing=(d0,d1,rows,cap)=>face(rows.map(([w,y])=>steps(d0,d1,.12).map(d=>z([X+w,y,d]))),...P,cap);
  const box2=(d0,d1,{top=1.375,w=.345,b=.935,r=.055}={})=>form(X,hi?[[d0,w-r,b+r*.6,top-r*.6],[d0+.018,w-.012,b+.012,top-.012],[d0+.06,w,b,top],[d1-.06,w,b,top],[d1-.018,w-.012,b+.012,top-.012],[d1,w-r,b+r*.6,top-r*.6]]:[[d0,w,b,top],[d1,w,b,top]],...P,{e:5.5,seg:26,sub:1});
  const clasp=(d,w=.365)=>slab(X,d-.030,d+.030,w,.925,1.388,...bone,{r:.014,seg:22,e:5.5});
  part('arm',()=>{
   box2(3.36,4.76);if(!far)clasp(4.18);
   if(hi){drum([X,1.155,4.44],'x',[[.0005,-.185],[.135,-.184],[.150,-.170],[.150,.180],[.135,.198],[.075,.200],[.070,.188],[.0005,.186]],...copper,hero?28:12);
    for(let j=0;j<(close?4:2);j++)slab(X,3.52+j*.13,3.585+j*.13,.16,1.36,1.402,...gun,{r:.012,seg:10});}
   if(hero)drum([X,1.155,3.36],'x',[[.0005,-.15],[.115,-.145],[.125,-.13],[.125,.13],[.115,.145],[.0005,.15]],...gun,22);
  });
  part('forearm',()=>{
   box2(2.02,3.32,{w:.360,top:1.385});if(!far){clasp(2.20,.380);}
   if(hi){// a vent of three blades on the flank, a copper keel on top
    for(let j=0;j<3;j++)slab(X+.178,2.62+j*.15,2.72+j*.15,.020,1.03,1.28,...gun,{r:.008,seg:8});
    form(X,[[2.36,.05,1.36,1.395],[2.46,.09,1.36,1.418],[3.06,.09,1.36,1.418],[3.18,.05,1.36,1.395]],...copper,{e:3,seg:10});}
  });
  if(hero)part('hand',()=>{
   slab(X,2.10,2.50,.20,1.05,1.26,...gun,{r:.03});
   slab(X,2.13,2.30,.265,1.02,1.29,...copper,{r:.03});
   for(let j=0;j<4;j++){const y=1.045+j*.074;form(X+.035,[[2.045,.13,y-.028,y+.028],[2.060,.19,y-.032,y+.032],[2.150,.20,y-.032,y+.032],[2.175,.16,y-.028,y+.028]],...pewter,{e:4,seg:12});}
   form(X-.120,[[2.09,.055,1.215,1.285],[2.11,.070,1.205,1.300],[2.24,.070,1.205,1.300],[2.26,.055,1.215,1.285]],...pewter,{e:4,seg:12});
  });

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
   if(hi)slab(.76,4.70,4.72,.33,.16,.52,ink,satin,{r:.006,seg:10});
  });
  if(hi)part('frame',()=>{drum([0,.60,4.72],'z',[[.0005,-.06],[.060,-.05],[.060,.04],[.042,.055],[.0005,.05]],...gun,14);},false);

  // ==== the head, face up inside the tail: a broad brow, one amber visor, short horns of its own ====
  if(hero)part('head',()=>{
   slab(0,3.98,4.26,.24,.62,.90,...gun,{r:.03});
   form(0,[[4.16,.26,.58,.92],[4.19,.33,.55,.985],[4.30,.39,.53,1.010],[4.40,.42,.52,.990],[4.52,.41,.53,.955],[4.62,.33,.57,.905],[4.655,.20,.62,.850]],...P,{e:4,seg:30});
   // muzzle, brow and crest
   form(0,[[4.150,.15,.90,1.000],[4.165,.20,.88,1.030],[4.285,.23,.88,1.045],[4.310,.20,.90,1.025]],...bone,{e:4,seg:18});
   form(0,[[4.418,.36,.90,1.010],[4.435,.42,.88,1.030],[4.475,.42,.88,1.012],[4.500,.36,.88,.985]],...copper,{e:4,seg:20});
   form(0,[[4.44,.05,.90,1.030],[4.52,.075,.88,1.010],[4.62,.065,.80,.955],[4.670,.03,.74,.880]],...bone,{e:3,seg:12});
   face([[4.335,1.004],[4.345,1.016],[4.395,1.014],[4.405,1.000]].map(([d,y])=>[-.185,-.12,0,.12,.185].map(x=>z([x,y-.9*x*x,d+.35*Math.abs(x)*.25]))),[1,.50,.06],LENS,U);
  },false);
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
