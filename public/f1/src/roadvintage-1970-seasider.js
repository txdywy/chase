// Seasider, the original of 1970 (US, 6413), on a body of its own: the pick-up of 1968 without its bed cover. An open bay with eight cast
// stacks, a short round-edged cab whose sides run back and down as the walls of the bed, one raised fold from the nose over both wheels to
// the tail with black below it, a cast frame round a slot for a grille, two cast pipes a side, three cast blocks for a bumper with a gap on
// either side of the middle one, and a white and orange plastic boat that lies against the cab and lifts off. Measured on photographs of
// the casting; no scans, no marks.
import {tailor,shell,lipOver} from './road100-tailor.js?v=2';
import {mix,unit,smooth,bump} from './road100-trim.js?v=1';
import {lin,STRIDE} from './mesh.js?v=5';
import {K} from './car.js?v=7';
import {pressed} from './roadvintage-redline.js?v=1';
import {plate,soft,house,rib,redlines,without,RED} from './roadvintage-1970-kit.js?v=1';
const key='vintage-6413-us-lightgreen',F=.740,WB=2.870,Z=F+WB,L=4.730,BAY=[.255,1.105],BED=[2.690,4.680],W1=.700,FLOOR=.800;
const black=lin('#212325'),cast=lin('#c5c7c4'),white=lin('#f5eee1'),orange=lin('#e56415'),clear=lin('#93a3a5');
// the fold of the flank: the larger of a level line and a ring about each wheel
const FOLD=d=>{const level=d<F?mix(.680,.705,d/F):d>Z?mix(.735,.750,(d-Z)/1.1):.470,ring=(a,y,r)=>{const q=r*r-(d-a)**2;return q>0?y+Math.sqrt(q):0;};return Math.max(level,ring(F,.335,.408),ring(Z,.375,.452));};
const shape={...shell,ownDoors:true,front:F,length:L,sill:.345,well:d=>d<2?.60:.66,clearance:.03,fairing:.08,crisp:.014,flare:[0,.5,.6],columns:20,dish:true,eye:.14,sidewall:[.002,.003],
 arches:[[.372,.010,.03,.99],[.414,.004,.01,.97]],
 body:[[0,.770,.788,.868],[.06,.806,.818,.886],[.20,.850,.858,.908],[.50,.892,.900,.926],[.90,.926,.934,.934],[1.20,.948,.954,.936],[1.60,.962,.966,.936],[2.20,.966,.968,.938],[2.80,.962,.964,.942],[3.40,.958,.960,.944],[4.00,.952,.954,.940],[4.45,.944,.946,.930],[L,.936,.938,.918]],
 nose:[[.36,.090],[.50,.066],[.66,.034],[.74,.010],[.79,0]],tail:[[.38,.040],[.60,.012],[.94,0]],sweep:[.050,.015],
 shoulder:[.095,.075],shoulderAt:d=>{const e=1-smooth(d/.40);return [.095-.040*e,.078-.030*e];},
 cabin:{a:1.12,b:1.46,c:2.34,d:2.62,base:.84,roof:.62,door:2.15,quarter:2.18,sideOpen:true,periodSeat:true,open:{opaqueCowl:true},solo:true},seat:1.90,trimming:['#252529','#1c1c20',true],
 frontLid:{start:BAY[0],end:BAY[1],half:d=>mix(.455,.620,unit((d-BAY[0])/.85)),open:.42},lid:{start:BED[0],end:BED[1],half:()=>W1,open:.77,c:'#272729',m:[.65,.04,.24]},
 // (the top of the bonnet is flat between two soft edges that run along the wings)
 bonnet(d,x,{yc,yh,w}){const f=1-smooth((d-1.15)/.25),e=.735+.05*unit(d);return mix(yc+.008*(1-(x/.8)**2),yh,smooth((x-e+.06)/.05))-f*.016*bump(x-e-.055,.045)*smooth(d/.2);},
 sideWidth(d,y,{w,top,axles}){const r=FOLD(d);return w-.006-.022*smooth((y-.84)/.16)**1.5-.012*bump(y-.72,.10)*smooth((d-1.1)/.3)*(1-smooth((d-3.0)/.3))-.016*smooth((r-y)/.020)-.012*smooth((.40-y)/.06)+lipOver(axles,d,y,top,.004);},
 hem:(d,o)=>Math.max(o,d<.40?mix(.36,.335,d/.4):d>4.0?mix(.430,.400,unit((d-4.0)/.3))+.10*unit((d-4.45)/.28)**2:.345),floor:d=>d>4.08?.445:d<.34?.38:.335};
// ---- the cab ----
const HEAD=1.212,FOOT=.925,X=(d,y)=>.866-.215*(y-FOOT)/(HEAD-FOOT)-.020*smooth((d-3.6)/1.1),front=(x,y)=>{const t=(y-FOOT)/(HEAD-FOOT);return mix(1.125,1.415,t)+mix(.100,.055,t)*(x/.75)**2;},
 back=(x,y)=>{const t=(y-FOOT)/(HEAD-FOOT);return mix(2.640,2.345,t)-.020*(x/.75)**2;},roofY=(x,d)=>mix(1.298,1.318,smooth((d-1.5)/.35))-.018*smooth((d-2.15)/.25)+.020*(1-(x/.55)**2);
// the upper edge of the sides behind it
const EDGE=[[2.325,HEAD],[2.44,1.165],[2.60,1.112],[2.85,1.068],[3.20,1.036],[3.60,1.016],[4.05,.998],[4.45,.982],[4.66,.972],[4.715,.955]],edgeY=d=>{let i=1;while(i<EDGE.length-1&&d>EDGE[i][0])i++;const [a,b]=[EDGE[i-1],EDGE[i]];return mix(a[1],b[1],unit((d-a[0])/(b[0]-a[0])));};
const pack0=tailor(key,{shape,wheel:{...pressed},parts:t=>{
 const {ctx,g,G,kit,hero,close,hi,far,dz,twin,grid,range,pick,bonnet,side,prow,stern,line,rod,box,drum,paint,PAINT,C,tint}=t,BARE=[cast,C(.34,.72,.30)],zinc=[lin('#aeb0ac'),C(.36,.78,.27)],shut=[tint(paint,.22),C(PAINT[1],.30,PAINT[3])],inside=[tint(paint,.66),PAINT],dark=C(.46,.03,.34),DARK=[black,dark],seat=[lin('#252529'),C(.50,.03,.27)];
 const loft=(x,rows,c,m,e=3.4,s=1)=>g.loft(rows.map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e})),{seg:pick(16,11,6,5),sub:s,c,m});
 // (the bed has no gate: what the body draws there goes; so does its deck under the roof)
 without(ctx,(x,y,d,f)=>f===0&&x<W1+.012&&d>BED[1]-.012&&y>.56);without(ctx,(x,y,d,f)=>f===0&&x<.80&&d>1.24&&d<2.30&&y>.90);
 const sides=[...range(3,q=>{const y=mix(FOOT,HEAD,q);let d=front(.7,y);for(let i=0;i<4;i++)d=front(X(d,y),y);return [d,y];}),...(hi?range(24,u=>{const d=mix(2.325,4.66,u**1.3);return [d,edgeY(d)];}):EDGE.filter((_,i)=>i<9&&(i%2===0||i===8))),[4.700,.960],[4.712,.945],[4.712,.900]];
 house(t,{X,foot:FOOT,head:HEAD,front,back,side:sides,panes:[[[1.345,.992,.015],[2.165,.992,.020],[2.150,1.060,.05],[2.065,1.176,.085],[1.560,1.176,.070]]],
  screen:[[0,1.208],[.540,1.204,.035],[.690,.972,.045],[0,.952]],rear:[[0,1.204],[.540,1.200,.030],[.600,.975,.030],[0,.970]],top:roofY,r:.165,glass:[clear,[K.GLASS,.08,.95,.85]],deep:.035});
 // the walls of the bed: a rounded upper edge, an inner face down to the floor, a closed end
 twin(()=>{const D=range(pick(26,16,7,3),u=>mix(2.36,4.700,u)),top=d=>edgeY(d);
  grid(g,D.map(d=>{const y=top(d),x=X(d,y),i=Math.max(W1,.64+.06*smooth((d-2.36)/.5));return [[x,y],[x-.022,y+.012],[mix(x,i,.55),y+.013],[i+.020,y+.008],[i,y-.012],[Math.min(i,W1-.018),mix(y,FLOOR,.35)],[Math.min(i,W1-.020),FLOOR-.01]].map(([a,b])=>[a,b,dz(d)]);}),paint,PAINT,true);
  const E=[[.915,.60],[X(4.71,.945),.945],[X(4.71,.95)-.05,.967],[W1,.955],[W1,.60]];grid(g,[E.slice(0,3),[E[4],E[3],E[3]]].map(r=>r.map(([x,y])=>[x,y,dz(4.712)])),paint,PAINT,true);});
 // its floor: two boxes over the wheels, a step behind the cab, a low lip at the end
 grid(g,range(pick(8,5,3,1),u=>range(6,v=>[mix(-W1,W1,v),FLOOR,dz(mix(2.56,4.715,u))])),paint,PAINT,true);
 grid(g,[[2.50,.925],[2.66,.920],[2.672,.905],[2.676,FLOOR]].map(([d,y])=>range(4,v=>[mix(-.70,.70,v),y,dz(d)])),paint,PAINT,true);
 if(hi){twin(()=>loft(.590,[[3.24,.16,.78,.855],[3.29,.20,.78,.895],[3.93,.20,.78,.895],[3.98,.16,.78,.855]],paint,PAINT,5));rod([[-W1,FLOOR+.006,4.700],[W1,FLOOR+.006,4.700]],.014,paint,PAINT,pick(8,6,4,3));}
 // ---- the bay, painted, and the engine in it: fins, two long bases, eight stacks ----
 const half=shape.frontLid.half;
 if(!far){twin(()=>grid(g,range(pick(8,5,3,1),u=>{const d=mix(...BAY,u),x=half(d);return [[x,bonnet(d,x)[1]+.001,dz(d)],[x-.010,bonnet(d,x)[1]-.03,dz(d)],[x-.020,.50,dz(d)]];}),...inside,false));
  for(const [d,f] of [[BAY[0]+.002,false],[BAY[1]-.002,true]])grid(g,range(4,u=>{const x=mix(-half(d),half(d),u);return [[x,bonnet(d,Math.abs(x))[1]+.001,dz(d)],[x,.50,dz(d+(f?-.01:.02))]];}),...inside,f);
  box(0,.50,(BAY[0]+BAY[1])/2,1.18,.02,BAY[1]-BAY[0]-.02,tint(paint,.42),PAINT);
  if(hi){box(.465,.80,.965,.20,.16,.13,...inside);box(.455,.70,.50,.10,.22,.28,...inside);}}
 {const c=BARE,stack=(x,d,h)=>drum([x,h,d],'y',hi?[[.050,-.190],[.047,-.030],[.046,.022],[.038,.030],[.028,.026],[.026,-.030],[.0005,-.034]]:[[.050,-.19],[.045,.028],[.0005,.030]],...c,pick(18,12,6,5));
  box(0,.625,.690,.44,.24,.66,...c);loft(0,[[.375,.34,.52,.795],[.400,.40,.52,.820],[.980,.40,.52,.840],[1.005,.34,.52,.815]],...c,6);
  twin(()=>{if(!far)for(let j=0;j<pick(7,6,4,0);j++){const d=mix(.415,.965,j/(pick(7,6,4,2)-1));box(.305,.765,d,.215,.075,.045,...c);box(.305,.800,d,.215,.020,.022,...c);}box(.30,.725,.690,.22,.06,.60,...c);
   for(const [a,b] of [[.420,.655],[.715,.950]])loft(.150,[[a-.035,.085,.80,.868],[a-.010,.135,.80,.886],[b+.010,.135,.80,.892],[b+.035,.085,.80,.874]],...c,3);
   for(const d of [.455,.620,.750,.915])stack(.150,d,1.040);});
  drum([0,.905,.985],'y',[[.030,-.12],[.030,.035],[.042,.045],[.042,.062],[.0005,.064]],...c,pick(12,9,6,5));box(0,.66,.335,.22,.20,.05,...c);}
 // ---- the nose: a cast frame with a raised ring round a dark slot; the lip of the bonnet rolls over it ----
 twin(()=>{const y1=x=>.706-.030*(x/.82)**2;
  grid(g,range(pick(16,10,6,3),u=>{const x=.818*u;return [.385,.392,.45,.54,.64,y1(x)-.006,y1(x)].map((y,i,a)=>prow(x,y,i===0||i===a.length-1?.000:.012));}),...zinc,true);
  grid(g,[.392,.50,.60,.672].map(y=>[prow(.818,y,.012),prow(.826,y,-.002)]),...zinc,true);
  const slot=[[0,.640,0],[.56,.634],[.640,.620],[.672,.565],[.645,.505],[.56,.486],[0,.480,0]],S=soft(slot,.035,hi?3:0);
  plate(ctx,{at:(x,y,l)=>prow(x,y,.016+l),out:()=>[0,0,-1],outline:S,c:black,m:C(.7,.03,.1),deep:0,len:.3});
  if(hi)rib({g,grid,range},prow,soft(slot.map(([x,y,q])=>[x*1.022,y+(y>.56?.012:-.012),q]),.035,3),.016,.034,...zinc,false,4);});
 // ---- the flank: black below the fold, the fold itself, the gaps of the door ----
 const hub=(a,y,r,t0,t1,n)=>range(n,q=>{const s=mix(t0,t1,q)*Math.PI;return [a-r*Math.cos(s),y+r*Math.sin(s)];}),n=pick(14,9,5,3),on=(d,y,l)=>side(d,y,l+.0065);
 twin(()=>{
  const arcF=q=>hub(F,.335,.376,q[0],q[1],n),arcR=q=>hub(Z,.379,.418,q[0],q[1],n),low=d=>shape.hem(d,.345)-.003;
  const A=arcF([.02,.405]).filter(p=>p[1]<FOLD(p[0])-.012),B=arcF([.60,.99]).filter(p=>p[1]<.462),Q=arcR([.01,.40]).filter(p=>p[1]<.462),R=arcR([.60,.97]).filter(p=>p[1]<FOLD(p[0])-.012);
  const cut=(a,b,k)=>range(k,u=>{const d=mix(a,b,u);return [d,FOLD(d)-.006];});
  plate(ctx,{at:on,out:()=>[1,0,0],outline:[[.012,.356],[.006,FOLD(0)-.006],...cut(.03,A.at(-1)[0]-.004,pick(5,4,2,1)),...[...A].reverse(),[A[0][0]-.004,low(.35)]],c:black,m:dark,deep:0,len:pick(.07,.12,.3,9)});
  plate(ctx,{at:on,out:()=>[1,0,0],outline:[...[...Q],[Q.at(-1)[0]-.006,.464],[B[0][0]+.006,.464],...B,[B.at(-1)[0]+.004,.342],[Q[0][0]-.004,.342]],c:black,m:dark,deep:0,len:pick(.09,.16,.5,9)});
  plate(ctx,{at:on,out:()=>[1,0,0],outline:[...R.slice(),[R.at(-1)[0]+.004,low(4.03)],...range(4,u=>{const d=mix(4.10,4.712,u);return [d,low(d)];}),[4.720,.742],...cut(4.70,R[0][0]+.004,pick(5,4,2,1))],c:black,m:dark,deep:0,len:pick(.07,.12,.3,9)});
  if(!far){const P=range(pick(84,48,16,9),u=>mix(.008,4.716,u)).map(d=>[d,FOLD(d)+.006]),K=[];for(const p of P){const q=K.at(-1);if(q&&Math.abs(p[1]-q[1])>.05){const m=3;for(let i=1;i<m;i++){const d=mix(q[0],p[0],i/m);K.push([d,FOLD(d)+.006]);}}K.push(p);}
   rib({g,grid,range},side,K,.021,.019,paint,PAINT,true,close?4:2);}
  if(hi){line(side,[[1.255,.915],[1.262,.70],[1.270,.505]],.0052,...shut,.003);line(side,[[2.190,.930],[2.196,.70],[2.196,.505]],.0052,...shut,.003);}
  // the two pipes of the casting, and the sheet they stand on
  for(const [x,y,r] of [[.905,.292,.046],[.828,.262,.044]])rod([[x-.20,y+.020,1.140],[x-.07,y+.004,1.270],[x,y,1.390],[x,y,2.810],[x-.01,y,2.850]],r,cast,zinc[1],pick(14,9,6,4));
  box(.72,.305,2.05,.22,.035,1.66,...zinc);});
 // ---- the tail: three cast blocks with a gap on both sides of the middle one, where the legs of the boat go ----
 {const blk=(x,w,tip)=>{const q=[[4.690,.560],[4.690,.800],[4.740,.812],[4.800,.800],[4.820,.760],[4.842,.640],[4.905,.612],[4.908,.575],[4.880,.560]],a=q.map(([d,y])=>[[x-w,y,dz(d)],[x+w+(tip&&y<.63&&d>4.84?.030:0),y,dz(d)]]);
   if(hi)grid(g,[...a,a[0]].map(([p,r])=>[p,...[.05,.95].map(k=>p.map((v,i)=>mix(v,r[i],k))),r]),...zinc,false);else grid(g,[...a,a[0]],...zinc,false);
   for(const e of [0,1]){const m=[x+(e?w:-w),.66,dz(4.77)];grid(g,a.map(r=>[m,r[e]]),...zinc,e>0);}};
  blk(0,.185,false);twin(()=>blk(.645,.235,true));box(0,.560,4.700,1.50,.05,.06,...zinc);}
 twin(()=>{grid(g,range(pick(6,4,2,1),u=>[.395,.47,.565].map(y=>stern(.915*u,Math.max(y,.395),.006))),...DARK,true);});
 // ---- underneath: one flat cast sheet ----
 box(0,.330,2.34,1.28,.036,4.20,...zinc);for(const [d,r] of [[F,G.rF],[Z,G.rR]])rod([[-.74,r,d],[.74,r,d]],.028,...zinc,pick(10,8,5,4));
 if(hi)for(const d of [.42,4.34])drum([0,.312,d],'y',[[.085,.01],[.085,-.012],[.06,-.018],[.0005,-.016]],...zinc,pick(16,12,8,6));
 // ---- dark plastic in the cab ----
 box(0,.47,1.90,1.30,.05,1.40,...seat);box(0,.90,1.36,1.50,.10,.24,...seat);box(0,.86,2.47,1.44,.10,.26,...seat);grid(g,range(pick(6,4,3,2),u=>{const q=2*u-1;return [[q*.79,.936,dz(1.150+.10*q*q)],[q*.79,.955,dz(1.33)],[q*.79,.945,dz(1.46)]];}),...seat,true);
 twin(()=>{loft(.36,[[1.62,.50,.48,.66],[1.72,.58,.48,.70],[2.00,.58,.48,.70]],...seat,3.2,hi?2:1);loft(.36,[[1.95,.50,.60,1.03],[2.04,.58,.56,1.10],[2.13,.56,.56,1.10],[2.18,.48,.60,1.04]],...seat,3.2,hi?2:1);if(close)for(let j=0;j<6;j++){const x=.14+j*.088;rod([[x,.74,1.965],[x,1.06,1.995]],.009,...seat,4);}});
 {const x=-.36,y=.985,d=1.55,a=g.n,R=.140;if(!far){rod([[x,.92,1.40],[x,y,d]],.018,...seat,6);g.tube(range(pick(26,18,12,8),u=>[x+R*Math.cos(u*2*Math.PI),y+R*.90*Math.sin(u*2*Math.PI),dz(d-.34*R*Math.sin(u*2*Math.PI))]),.014,.014,{sides:pick(7,5,4,3),c:seat[0],m:seat[1]});
  for(const q of [0,Math.PI,1.5*Math.PI])rod([[x,y,d],[x+R*Math.cos(q),y+R*.9*Math.sin(q),d-.34*R*Math.sin(q)]],.011,...seat,4);for(let i=a;i<g.n;i++){const k=i*STRIDE;g.v[k+13]=x;g.v[k+14]=y;g.v[k+15]=dz(d);g.v[k+16]=3;}}}
 // ---- the boat: an orange hull cut off square against the cab, a white deck with a long flat cabin that ends in a scoop, two cowls and two legs ----
 const first=g.n,poly=C(.35,.05,.55),H0=2.385,H1=4.660,lean=y=>.16*unit((1.325-y)/.40),gun=d=>mix(.610,.655,smooth((d-H0)/.5))-.045*smooth((d-4.1)/.55),sheer=d=>mix(1.205,1.118,smooth((d-H0)/1.9)),sail=(d,x)=>{const r=smooth((d-3.800-.34*(x/.55)**1.5)/.30);return mix(1.318+.012*bump(d-3.5,.7),sheer(d)+.040,r);};
 const dAt=(u,y)=>mix(H0+lean(y),H1,u),DECK=(u,v)=>{const s=Math.min(1,v),d0=mix(H0,H1,u),w=gun(d0),x=w*s,k=smooth((1-s)/.27)**.72,y=mix(sheer(d0)+.006,sail(d0,x),k)+.009*k*(1-s*s)+.006*bump(s-.735,.065)*smooth((d0-H0)/.16)*smooth((H1-d0)/.24);return [x,y,dz(dAt(u,y))];};
 twin(()=>{grid(g,range(pick(56,34,13,7),u=>range(pick(22,14,6,4),v=>DECK(u,1-(1-v)**1.6))),white,poly,true);
  const HULL=(u,v)=>{const d0=mix(H0,H1,u),w=gun(d0),y0=sheer(d0)+.006,pts=[[w,y0],[w+.006,y0-.020],[w-.055,y0-.130],[w-.130,y0-.215],[.30,.872],[0,.835]],i=Math.min(4,Math.floor(v*5)),q=v*5-i,x=mix(pts[i][0],pts[i+1][0],q),y=mix(pts[i][1],pts[i+1][1],q);return [x,y,dz(mix(dAt(u,y),d0,0)-.050*u*unit((y0-y)/.25))];};
  grid(g,range(pick(40,24,11,5),u=>range(pick(20,10,5,5),v=>HULL(u,v))),orange,poly,true);
  // One mould parting line across both end caps. Both outlines run clockwise
  // from deck centre to keel, so their outward normals must agree.
  for(const u of [0,1]){
   const edge=HULL(u,0),mid=[0,edge[1],edge[2]];
   grid(g,range(pick(20,10,5,5),v=>[mid,HULL(u,v)]),orange,poly,u<1);
   grid(g,range(pick(22,14,6,4),v=>[mid,DECK(u,1-(1-v)**1.6)]),white,poly,u<1);
  }
  // (a cowl over each motor, rounded at its end, and the leg that goes down through the gap of the bumper)
  const s=sheer(4.5)+.03;loft(.300,[[4.20,.10,s-.02,s+.012],[4.34,.25,s-.03,s+.075],[4.56,.31,s-.05,s+.118],[4.70,.29,s-.06,s+.108],[4.760,.20,s-.04,s+.060]],white,poly,2.6,close?3:1);
  loft(.280,[[4.675,.10,.690,1.10],[4.70,.13,.680,1.12],[4.750,.13,.680,1.12],[4.772,.09,.700,1.09]],white,poly,4);});
 if(hi)drum([0,sheer(4.1)+.040,4.120],'y',[[.040,-.02],[.040,.030],[.028,.046],[.0005,.050]],white,poly,pick(14,10,7,5));
 if(hero)for(let i=first;i<g.n;i++){const k=i*STRIDE;g.v[k+13]=0;g.v[k+14]=0;g.v[k+15]=G.z0;g.v[k+16]=26.5;}
 redlines(ctx,kit,[1.0,1.06],RED);
}});
export const pack={...pack0,openers:()=>({[key]:()=>{}})};
