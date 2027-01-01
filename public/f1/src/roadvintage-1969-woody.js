// The Classic '31 Ford Woody as it was cast in the United States in 1969 (6251): a tall square estate with three open windows a side and an open tail,
// posts and rails that stand proud of sunk panels (a long one over two rows of small ones, on the sides and on the tail), a flat black top that
// slopes down to the screen inside a rim in the colour of the body, a short round scuttle with a beaded firewall, front wings that sweep down in one
// piece into the running boards and reach forward with two horns beside a bare radiator, hind wings that end in a kick, a bare motor on an open
// deck, four flat pipes a side and two long tail pipes cut on the slant under notches in the tail.
// Measured by solving the cameras of five photographs of the brown casting together; no scans, no third-party meshes, no makers' marks.
import {lin} from './mesh.js?v=5';
import {glazed} from './roadconv-kit.js?v=2';
import {plate as sheet,rib,soft} from './roadvintage-1970-kit.js?v=1';
import {motor} from './roadvintage-1969-motor.js?v=1';
import {tools,shared,wheel,flow,unit,smooth,mix,zinc,ZINC} from './roadvintage-1970-tools.js?v=1';
const key='vintage-6251-us-brown';
// Distances as they were measured; the nose lies at NOSE. Axles, hubs; the length of the body without its pipes, the front of the cab.
const NOSE=.080,A=.450,Z=3.079,L=3.870,RF=.339,RR=.391,CAB=1.530;
// Half the width of the cab by distance (a little more at its foot); the edge of the roof; the heads and sills of the windows, the rails under them.
const WIDE=flow([[CAB,.551],[1.62,.585],[1.90,.627],[2.23,.657],[2.60,.668],[3.10,.671],[3.93,.673]]),X=(d,y)=>WIDE(d)+.014*unit((1.35-y)/.65);
const EDGE=flow([[1.50,1.790],[1.74,1.834],[1.97,1.868],[2.33,1.898],[2.70,1.915],[3.06,1.928],[3.45,1.940],[3.95,1.945]]);
const HEAD=flow([[1.55,1.685],[1.62,1.695],[2.22,1.767],[2.34,1.776],[2.94,1.792],[3.03,1.800],[3.93,1.828]]);
const SILL=flow([[1.61,1.268],[2.24,1.272],[2.36,1.279],[2.95,1.293],[3.04,1.307],[3.87,1.322]]);
const TOP=flow([[1.61,1.212],[2.23,1.201],[2.36,1.207],[2.95,1.218],[3.04,1.233],[3.87,1.250]]);
const RAIL1=flow([[1.61,1.080],[2.23,1.060],[2.36,1.068],[2.95,1.068],[3.04,1.088],[3.87,1.112]]);
const RAIL2=flow([[1.61,.878],[2.23,.860],[2.36,.864],[2.54,.872],[3.47,.910],[3.87,.918]]);
const FOOT=flow([[1.64,.665],[2.24,.688],[2.36,.660],[2.53,.652],[3.50,.735],[3.87,.742]]);
// The rail that bends over the hind wing, and the line on which that wing leaves the body.
const ARCH=flow([[2.52,.650],[2.56,.780],[2.61,.865],[2.69,.940],[2.76,.985],[2.85,1.025],[2.95,1.052],[3.05,1.060],[3.18,1.045],[3.32,.987],[3.40,.940],[3.48,.880],[3.55,.770],[3.60,.680]]);
const ROOT=[[2.515,.440],[2.540,.580],[2.600,.740],[2.735,.905],[2.945,.995],[3.200,.990],[3.385,.910],[3.525,.760],[3.575,.690]];
// The tail stands a little further back at its foot.
const BACK=y=>3.880+.045*unit((1.85-y)/1.15);
// The firewall leans; the scuttle behind it: half its width, its crown.
const WALL=y=>1.150+.090*unit((y-.62)/.66),SCUT=flow([[1.15,.478],[1.25,.488],[1.30,.494],[1.45,.522],[1.57,.545]]),CROWN=flow([[1.15,1.268],[1.25,1.285],[1.40,1.312],[1.55,1.334]]);
// The front wing and its run into the board: eleven places from the board to the tip on its rim, the bead over it, its crest, two lines inside, its root.
const WING=[
 [[.797,.318,1.630],[.797,.362,1.460],[.800,.455,1.280],[.803,.560,1.110],[.810,.690,.935],[.818,.775,.770],[.824,.838,.580],[.826,.848,.410],[.826,.818,.260],[.820,.775,.165],[.805,.752,.115]],
 [[.785,.366,1.625],[.785,.408,1.475],[.785,.497,1.300],[.788,.602,1.135],[.795,.735,.955],[.804,.825,.785],[.810,.885,.585],[.812,.897,.400],[.812,.868,.240],[.805,.815,.135],[.790,.768,.098]],
 [[.745,.388,1.620],[.745,.424,1.480],[.742,.520,1.310],[.738,.640,1.150],[.732,.785,.970],[.728,.885,.795],[.724,.945,.590],[.724,.960,.400],[.724,.930,.225],[.722,.858,.118],[.715,.772,.090]],
 [[.700,.462,1.620],[.695,.490,1.480],[.680,.575,1.310],[.660,.690,1.150],[.630,.810,.970],[.610,.890,.795],[.600,.925,.590],[.600,.930,.400],[.590,.900,.235],[.575,.838,.130],[.590,.764,.096]],
 [[.630,.545,1.620],[.610,.555,1.480],[.575,.615,1.310],[.540,.700,1.150],[.512,.765,.970],[.500,.800,.795],[.495,.812,.590],[.490,.805,.400],[.470,.760,.235],[.448,.695,.140],[.485,.715,.108]],
 [[.590,.618,1.620],[.530,.630,1.480],[.492,.642,1.310],[.465,.690,1.150],[.450,.712,.970],[.445,.715,.795],[.440,.714,.590],[.425,.698,.400],[.398,.645,.235],[.376,.572,.130],[.380,.556,.108]]];
// The hind wing: where it leaves the body and runs on as a free leaf, and its rim. [x, height, distance]
const HIND=[[[.678,.400,2.510],[.680,.580,2.540],[.682,.740,2.600],[.682,.905,2.735],[.680,.995,2.945],[.680,.990,3.200],[.680,.910,3.385],[.678,.760,3.525],[.668,.595,3.612],[.660,.447,3.706]],
 [[.795,.365,2.585],[.797,.520,2.606],[.800,.665,2.645],[.800,.795,2.755],[.800,.862,2.935],[.803,.865,3.130],[.812,.815,3.305],[.822,.735,3.420],[.832,.590,3.530],[.830,.438,3.662]]];
const net=(C,n)=>{const f=C.map(c=>[0,1,2].map(k=>flow(c.map((p,i)=>[i,p[k]]))));return (s,v)=>[0,1,2].map(k=>flow(f.map((q,i)=>[i,q[k](s)]))(v*n));};
const roofBlack=lin('#1b1b1c'),brown=lin('#3a332b'),shade=lin('#1d1815');
const shape=shared(L,A-NOSE,{eye:.44,body:[[0,.620,.610,.300],[1.15,.900,.880,.470],[2.60,1.000,.980,.640],[L,.800,.780,.560]],nose:[[.34,.01],[.50,0],[.70,.004]],tail:[[.34,.01],[.60,0],[.90,.004]],
 cabin:{open:{foot:[1.470,.46],top:[1.480,.46,1.68],bare:true,opaqueCowl:true},a:1.450,b:1.500,c:3.40,d:3.70,base:.500,roof:.480,door:2.10,quarter:2.90,frit:.5},seat:2.060,trimming:['#3a332b','#2b2620'],hem:(d,o)=>Math.max(o,.320),floor:()=>.320});

const draw=kit=>ctx0=>{
 const ctx={...ctx0,dz:d=>ctx0.dz(d-NOSE)},{C,GLASS,glass,CHROME}=kit,{g,hero,close,hi,paint,PAINT,twin}=ctx,tool=tools(ctx,kit),{pick,K,z,face,form,slab,rod,drum,steer,shod}=tool;
 const T={...ctx,grid:kit.grid,range:kit.range},P=[paint,PAINT],F=[0,0,-1],O=[1,0,0],N=[-1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0],cast=[zinc,ZINC(C)],hide=C(.50,.02,.25),satin=C(.58,.03,.16),deep=[.012,.013,.014];
 const nc=pick(4,2,1,0),len=pick(.16,.26,.5,9),side=(d,y,l)=>z([X(d,y)+l,y,d]),tail=(x,y,l)=>z([x,y,BACK(y)+l]),R=.011,FL=d=>HEAD(d)+.014;
 // A sheet of the cab with openings and sunk panels: each panel has sloping edges and a flat floor.
 const cab=(at,n,outline,open,cells,l=len)=>{
  const C2=hi?cells:[];sheet(ctx,{at,out:()=>n,outline,holes:[...open,...C2.map(q=>q(0))],c:paint,m:PAINT,deep:0,len:l});
  if(hi)for(const q of open)face([0,-.040].map(o=>[...q,q[0]].map(([u,v])=>at(u,v,o))),...P,n);
  for(const q of C2){const i=q(.011),j=(k,o)=>[...k,k[0]].map(([u,v])=>at(u,v,o));face(close?[j(q(0),0),j(q(.004),-.0035),j(i,-.011)]:[j(q(0),0),j(i,-.011)],...P,n);sheet(ctx,{at:(u,v,o)=>at(u,v,o-.011),out:()=>n,outline:i,c:paint,m:PAINT,deep:0,len:l*1.4});}};
 // A panel between two stations and two rails, cut by the bent rail over the wing.
 const cell=(a,b,lo,up,cut)=>{const n=cut?pick(12,8,5,3):pick(4,2,1,1),low=(d,r)=>cut?Math.max(lo(d)+r,ARCH(d)+.010+r*1.4):lo(d)+r;let p=a,q=b;if(cut){while(low(p,0)>up(p)-.045)p+=.004;while(low(q,0)>up(q)-.045)q-=.004;}
  const made=r=>{const ds=K(n,p+r,q-r);return soft([...ds.map((d,i)=>[d,low(d,r),i===0||i===n?.020:0]),...[...ds].reverse().map((d,i)=>[d,up(d)-r,i===0||i===n?.020:0])],0,nc);},o=made(0),keep=o.map((v,i)=>{const w=o[(i+o.length-1)%o.length];return Math.hypot(v[0]-w[0],v[1]-w[1])>.0015;});return r=>made(r).filter((_,i)=>keep[i]);};
 const pane=(a,b,a2,b2,r=.030)=>soft([[a,SILL(a),r],...K(pick(4,2,1,1),a,b).slice(1,-1).map(d=>[d,SILL(d),0]),[b,SILL(b),r],[b2,HEAD(b2),r],...K(pick(5,3,2,1),b2,a2).slice(1,-1).map(d=>[d,HEAD(d),0]),[a2,HEAD(a2),r]],0,nc);
 twin(()=>{
  // ==== the side: three windows, three long panels, small ones in two rows ====
  const up=f=>d=>f(d)+R,dn=f=>d=>f(d)-R,V1=[1.825,2.025],V2=[2.545,2.750],V3=[3.477,3.698];
  const cells=[cell(1.638,2.232,up(RAIL1),TOP),cell(2.372,2.943,up(RAIL1),TOP),cell(3.052,3.865,up(RAIL1),TOP),
   ...[[1.638,V1[0]-R],[V1[0]+R,V1[1]-R],[V1[1]+R,2.232]].flatMap(([a,b])=>[cell(a,b,up(RAIL2),dn(RAIL1)),cell(a,b,FOOT,dn(RAIL2))]),
   cell(2.372,V2[0]-R,up(RAIL2),dn(RAIL1)),cell(2.372,V2[0]-R,FOOT,dn(RAIL2),true),cell(V2[0]+R,V2[1]-R,up(RAIL2),dn(RAIL1),true),cell(V2[1]+R,2.943,up(RAIL2),dn(RAIL1),true),
   cell(3.052,V3[0]-R,up(RAIL2),dn(RAIL1),true),cell(V3[0]+R,V3[1]-R,up(RAIL2),dn(RAIL1),true),cell(V3[1]+R,3.865,up(RAIL2),dn(RAIL1)),cell(V3[0]+R,V3[1]-R,FOOT,dn(RAIL2),true),cell(V3[1]+R,3.865,FOOT,dn(RAIL2))];
  const root=flow(ROOT.map((p,i)=>[i,p[0]])),rooty=flow(ROOT.map((p,i)=>[i,p[1]]));
  const line=[[1.575,.605],[2.000,.618],[2.505,.628],...K(pick(24,14,8,4),1.4,8).map(s=>[root(s),rooty(s)]),[3.700,.688],[BACK(.69),.690],[BACK(1.3),1.3],[BACK(1.84),FL(3.88)],...K(pick(16,9,5,2),3.80,1.62).map(d=>[d,FL(d)]),[CAB+.022,FL(1.55)],[CAB+.022,1.10],[1.575,1.08]];
  cab(side,O,line,[pane(1.628,2.242,1.626,2.222),pane(2.357,2.950,2.340,2.935),pane(3.043,3.861,3.025,3.838,.038)],cells);
  // (the lining of the posts)
  if(hi)for(const [a,b] of [[1.555,1.622],[2.248,2.338],[2.955,3.020],[3.866,3.874]])face([1.27,1.79].map(y=>[a,b].map(d=>z([X(d,y)-.041,Math.min(y,HEAD(d)+.02),d]))),shade,hide,N);
  // ==== the tail: an open window, two long panels over four pairs, notches over the pipes ====
  const G=.165,hump=(x,h,r)=>h*Math.sqrt(Math.max(0,1-((x-G)/r)**2)),hemAt=x=>(Math.abs(x)<.054?.672:.690)+(Math.abs(x-G)<.112?hump(x,.048,.112):0),botAt=x=>.744+(Math.abs(x-G)<.118?hump(x,.046,.118):0),tc=(a,b,lo,hg)=>r=>{const n=lo===botAt?pick(12,7,4,1):1,xs=K(n,a+r,b-r);return soft([...xs.map((x,i)=>[x,lo(x)+r,i===0||i===n?.020:0]),[b-r,hg-r,.020],[a+r,hg-r,.020]],0,nc);},flat=v=>()=>v;
  const W=y=>X(3.9,y),tcells=[tc(.045,.586,flat(1.129+R),1.250),tc(.045,.295-R,flat(.941+R),1.129-R),tc(.295+R,.586,flat(.941+R),1.129-R),tc(.045,.295-R,botAt,.941-R),tc(.295+R,.586,botAt,.941-R)];
  {const wx=.590,y0=1.323,y1=1.868,hem=K(pick(24,13,7,1),0,.60),out=[[0,hemAt(0)],...hem.slice(1).map(x=>[x,hemAt(x)]),[W(.69),.690],[W(1.3),1.3],[W(1.90),1.900],[0,1.900],[0,y1],...soft([[wx-.004,y1,.014],[wx,y0,.014]],0,0),[0,y0]];
   cab(tail,B,out,[],tcells,len);if(hi)face([0,-.040].map(o=>[[0,y1],[wx-.004,y1],[wx,y0],[0,y0]].map(([x,y])=>tail(x,y,o))),...P,B);
   if(close)face([0,-.030].map(o=>[...hem.map(x=>[x,hemAt(x)]),[W(.69),.690]].map(([x,y])=>tail(x,y,o))),...P,D);
   // (the scalloped ledge inside its sill)
   if(hi)face([0,1].map(t=>K(pick(14,9,5,2),0,wx).map(x=>z([x,1.322+.030*t*(1-smooth((x-.22)/.28)),3.875-t*(.018+.150*(1-smooth((x-.20)/.28)))]))),...P,U);}
  // ==== the front of the cab round the screen ====
  {const sx=.475,y0=1.262,y1=1.694,xo=WIDE(CAB)+.004,fr=(x,y,l)=>z([x,y,CAB-l]);cab(fr,F,[[0,1.10],[xo,1.10],[xo,1.720],[0,1.720],[0,y1],...soft([[sx,y1,.02],[sx,y0,.02]],0,0),[0,y0]],[],[],len);if(hi)face([0,-.040].map(o=>[[0,y1],[sx,y1],[sx,y0],[0,y0]].map(([x,y])=>fr(x,y,o))),...P,F);
   face([0,1].map(t=>[1.08,1.4,1.715].map(y=>z([mix(xo,X(CAB+.022,y),t),y,CAB+.022*t]))),...P,[.7,0,-.7]);}
  // ==== the roof: a band that stands a little proud of the posts, a rim, the flat black top ====
  {const ds=K(pick(30,18,9,4),1.515,3.925),w=d=>WIDE(Math.max(CAB,d))+.010,crown=(x,d)=>EDGE(d)+.034*(1-(x/w(d))**2)-.018*smooth((1.62-d)/.12);
   const sec=hi?[[-.002,-.1,1],[0,-.085,1],[.001,-.030,0],[-.003,-.012,0],[-.012,-.003,0],[-.024,.0015,0]]:[[0,-.085,1],[0,-.02,0],[-.024,.0015,0]],pt=(d,[o,h,f])=>[w(d)+o,f?FL(d)+(h<-.09?-.002:.004):EDGE(d)+h,d];
   face(sec.map(q=>ds.map(d=>z(pt(d,q)))),...P,[1,.3,0]);face([0,1].map(t=>ds.map(d=>z([w(d)-.030*t,FL(d)-.002,d]))),...P,D);
   // (its ends, front and back, with the same rim)
   for(const [d,n,s] of [[1.515,F,-1],[3.925,B,1]]){const xs=K(pick(8,5,3,1),0,w(d)),lo=n===F?1.705:1.872,y=x=>Math.min(crown(x,d),EDGE(d)+.02),rows=hi?[[lo,0],[mix(lo,EDGE(d),.5),0],[-.020,0],[-.006,.006],[.001,.020]]:[[lo,0],[0,.01]];
    face(rows.map(([v,o],i)=>xs.map(x=>{const e=y(x)-(x>w(d)-.02?.012:0);return z([x*(1-o*.9),i<(hi?2:1)?v:e+v,d-s*o]);})),...P,n);face([0,1].map(t=>xs.map(x=>z([x,lo,d-s*.03*t]))),...P,D);}
   const top=[roofBlack,C(.50,.02,.25)],ts=K(pick(8,5,3,2),0,1);face(ts.map(t=>ds.map((d,i)=>{const dd=Math.min(3.903,Math.max(1.537,d)),x=t*(w(dd)-.024);return z([x,crown(x,dd)+(t<1?.002:-.030*0),dd]);})),...top,U);
   if(hi)face([0,1].map(t=>K(pick(8,5,3,2),1.57,3.86).map(d=>z([t*(WIDE(d)-.042),HEAD(d)+.012+.02*(1-t),d]))),shade,hide,D);}
  // ==== the scuttle: a side with its own panel, a round top; the firewall with two beads round it ====
  {const ys=.605,yt=1.120,sc=(d,y,l)=>z([SCUT(d)+l,y,d]),fd=y=>WALL(y)+.030,pan=r=>soft([[1.322+r,.655+r,.02],[1.552-r,.648+r,.02],[1.552-r,1.085-r,.02],[1.322+r,1.092-r,.02]],0,nc);
   face([.600,1.105].map(y=>[SCUT(1.57)-.01,X(1.575,y)+.001].map(x=>z([x,y,1.5755]))),...P,F);
   cab(sc,O,[[fd(ys),ys],[1.590,ys],[1.580,yt],[fd(yt),yt]],[],[pan],len);
   const as=K(pick(14,8,5,3),0,1).map(t=>t*Math.PI/2),ds=hi?[0,.10,.25,.5,.75,1]:[0,1],curve=(a,w,y,c)=>[w*Math.max(0,Math.cos(a))**.97,y+(c-y)*Math.sin(a)**.97];
   face(ds.map(t=>as.map(a=>{const d0=fd(1.28),d=mix(d0,1.555,t),[x,y]=curve(a,SCUT(d),yt,CROWN(d));return z([x,y,mix(fd(y),1.555,t)]);})),...P,U);
   // (the face, sunk inside its beads)
   const path=[...[.64,.80,.96].map(y=>[1,y]),...as.map(a=>[a])],at=(p,w,c,o)=>{const [x,y]=p.length>1?[w,p[1]]:curve(p[0],w,yt-.005,c);return [x,y,WALL(y)+o];};
   face([path.map(p=>z(at(p,.478,1.262,.032))),path.map(p=>z(at(p,.400,1.215,.012))),path.map(p=>{const q=at(p,.400,1.215,.012);return z([0,q[1],q[2]]);})],...P,F);face([path.map(p=>z(at(p,.478,1.262,.032))),path.map(p=>z(at(p,.486,1.272,.045)))],...P,F);
   face([[.02,.64],[.478,.64]].map(([x,y])=>[y,.60].map(v=>z([x,v,WALL(.64)+.012]))),...P,F);
   if(hi){rod(path.map(p=>at(p,.470,1.262,.022)),.0155,...P,pick(8,6,4,4));rod(path.map(p=>at(p,.433,1.238,.008)),.0185,...P,pick(9,6,5,4));}
   // (the foot of it all: a ledge that runs on from the foot of the doors)
   if(hi)rod([[.470,.648,1.165],[.492,.640,1.30],[.535,.622,1.47],[.568,.612,1.58]],.014,...P,pick(7,5,4,4));}
  // ==== front wing and running board in one sweep, the hind wing ====
  {const f=net(WING,5),sv=pick(K(44,0,10),K(24,0,10),K(12,0,10),K(6,0,10)),vv=pick([0,.06,.13,.2,.28,.36,.44,.52,.62,.74,.87,1],[0,.1,.2,.32,.44,.6,.8,1],[0,.2,.4,.7,1],[0,.4,1]),W=sv.map(s=>vv.map(v=>f(s,v)));
   face(W.map(r=>r.map(z)),...P,[.3,1,0]);
   // (the board behind it: a wall that turns out into a dished step with a beaded edge)
   const ds=pick([1.63,1.68,1.74,1.81,1.90,2.05,2.25,2.42,2.56],[1.63,1.70,1.80,1.95,2.25,2.56],[1.63,1.85,2.56],[1.63,2.56]),e=flow([[1.63,.318],[1.88,.322],[2.22,.333],[2.57,.345]]),bt=flow([[1.63,.366],[1.88,.370],[2.22,.380],[2.57,.392]]),sec=d=>[[.797,e(d)],[.799,bt(d)-.018],[.785,bt(d)],[.768,bt(d)-.006],[.745,mix(.400,bt(d),.5)],[.720,.424],[.700,.462],[.684,.52],[X(d,.62)-.002,.58],[X(d,.62)-.004,.632]].map(([x,y])=>[x,y,d]);
   const along=(l,v)=>{const q=v*(l.length-1),i=Math.min(l.length-2,Math.floor(q));return [0,1,2].map(k=>mix(l[i][k],l[i+1][k],q-i));};
   face(ds.map((d,i)=>vv.map((v,j)=>{const a=W[0][j],b=along(sec(d),v),t=i?smooth((d-1.63)/.22):0;return z(a.map((q,k)=>k<2?mix(q,b[k],t):mix(q,d,i?smooth((d-1.63)/.1):0)));})),...P,[.5,1,0]);face([.797,.60].map(x=>ds.map(d=>z([x,e(d)+(x<.7?.01:0),d]))),...P,D);face([0,.05].map(o=>[[.797,.345],[.785,.392],[.745,.396],[.700,.462],[.67,.60]].map(([x,y])=>z([x-o*.4,y-o*.4,2.560]))),...P,B);
   if(hi){const un=([x,y,d])=>z([x-(y<.5?.02:0),y-.022,d+(d<.3?.016:d>.75?-.016:0)]);face(W.map(r=>r.map(un)),paint,PAINT,D);face([0,1].map(t=>W.map(r=>t?un(r[0]):z(r[0]))),...P,O);face([W.at(-1).map(z),W.at(-1).map(un)],...P,F);}
   // (the apron that falls from the deck between wing and radiator, and its horn)
   face([[.26,.712,.400,.428],[.265,.668,.285,.412],[.270,.610,.185,.390],[.272,.566,.112,.378]].map(([x,y,d,x2])=>[x,mix(x,x2,.5),x2].map((q,i)=>z([q,y+(i===1?.004:0),d]))),...P,U);face([[.26,.712,.400],[.265,.668,.285],[.270,.610,.185],[.272,.566,.112]].map(([x,y,d])=>[0,1].map(t=>z([x,y-.05*t,d+.03*t]))),...P,N);
   form(.325,[[.088,.070,.462,.548],[.096,.098,.450,.562],[.120,.106,.446,.568],[.210,.106,.452,.600]],...P,{e:6,seg:16});
   const rt=[0,1,2].map(k=>flow(HIND[0].map((p,i)=>[i,p[k]]))),rm=[0,1,2].map(k=>flow(HIND[1].map((p,i)=>[i,p[k]]))),hv=pick(K(40,0,9),K(22,0,9),K(11,0,9),K(6,0,9)),uv=pick(K(10,0,1),K(6,0,1),K(3,0,1),K(2,0,1));
   const at2=(s,v,o=0)=>{const a=rt.map(q=>q(s)),b=rm.map(q=>q(s)),c=Math.sin(v*Math.PI/2)**.9,e2=(1-Math.cos(v*Math.PI/2))**1.1;return [mix(a[0],b[0],c)-o*.3,mix(a[1],b[1],e2)-o*(s<2?.3:1),mix(a[2],b[2],e2)+(s<3?o:s>6.5?-o:0)];};
   face(hv.map(s=>uv.map(v=>z(at2(s,v)))),...P,[.5,1,0]);if(hi){face(hv.map(s=>uv.map(v=>z(at2(s,v,.020)))),paint,PAINT,D);face([0,.020].map(o=>hv.map(s=>z(at2(s,1,o)))),...P,[1,-.5,0]);face([0,.020].map(o=>hv.filter(s=>s>=8).map(s=>z(at2(s,0,o)))),...P,N);face([0,.020].map(o=>uv.map(v=>z(at2(9,v,o)))),...P,D);}
   // (the dark house of the hind wheel)
   for(const q of [0,1])face((q?[.10,1]:[0,1]).map(k=>K(pick(16,9,5,3),-1.50,1.05).map(a=>q?z([.520,mix(RR,RR+.560*Math.cos(a),k),Z+.560*Math.sin(a)]):z([mix(.520,.676,k),RR+.560*Math.cos(a),Z+.560*Math.sin(a)]))),deep,satin,q?O:D);}
  // ==== the deck under the motor, its side above the base ====
  face([0,.25,.452].map(x=>[.335,.60,.90,1.180].map(d=>z([Math.min(x,d<.5?.425:.452),.712,d]))),...P,U);face([.712,.52].map(y=>[.335,.60,.90,1.180].map(d=>z([d<.5?.425:.450,y,d]))),...P,O);
 });
 // the screen, clear, with the bright mirror block at its head
 face([0,.25,.5,.75,1].map(t=>K(pick(10,8,4,2),-1,1).map(x=>z([x*.490,mix(1.250,1.705,t),CAB+.022]))),glass,GLASS,F);face([0,1].map(t=>K(2,-1,1).map(x=>z([x*.490,mix(1.250,1.705,t),CAB+.030]))),glass,GLASS,B);
 glazed('#99a29f')(ctx,kit);if(hi)slab([-.075,.075,1.634,1.676,CAB+.055,CAB+.095],[.62,.62,.58],C(.20,.10,.9),.008);
 // (the notch in the bead over the middle of the firewall)
 if(hi)drum([0,1.262,1.222],'y',[[.022,-.014],[.020,.010],[.010,.018],[.0005,.019]],...P,pick(12,8,5,4));
 // ==== bare metal: the base, its step up behind, axles, pipes ====
 {const low=flow([[.30,.318],[2.90,.322],[3.16,.345],[3.30,.560],[3.36,.600],[3.90,.606]]),h=d=>d<3.2?(d<.9?.215:mix(.215,.10,unit((d-.9)/.6))):.085,w=flow([[.30,.483],[1.50,.486],[1.75,.500],[2.25,.580],[2.48,.584],[2.50,.505],[3.35,.500],[3.90,.560]]),ds=hi?[.300,.60,.90,1.20,1.50,1.75,2.00,2.25,2.48,2.52,2.90,3.12,3.20,3.28,3.36,3.60,3.872]:[.300,1.50,2.25,2.90,3.16,3.34,3.872];
  face([-1,1].map(s=>ds.map(d=>z([s*w(d),low(d),d]))),...cast,D);face([-1,1].map(s=>ds.map(d=>z([s*w(d),low(d)+h(d),d]))),...cast,U);twin(()=>face([0,1].map(t=>ds.map(d=>z([w(d),low(d)+t*h(d),d]))),...cast,O));
  for(const [d,n] of [[.300,F],[3.872,B]])face([0,1].map(t=>[-1,1].map(s=>z([s*w(d),low(d)+t*h(d),d]))),...cast,n);
  slab([-.085,.085,.590,.690,3.80,3.905],...cast,.012);
  twin(()=>{slab([0,.505,.340,.520,2.62,3.20],...cast);rod([[.34,RF,A],[.72,RF,A]],.018,...cast,pick(8,6,4,4));rod([[.34,RR,Z],[.72,RR,Z]],.020,...cast,pick(8,6,4,4));
   // the long tail pipes: each swells to a slanting end whose upper lip reaches further back
   {const n=pick(20,13,7,5),G=.165,ring=(r,d,k,y)=>K(n,0,2*Math.PI).map(a=>z([G+r*Math.cos(a),y+r*Math.sin(a),d+k*Math.sin(a)*r])),rows=[[.036,3.30,0,.585],[.037,3.62,0,.612],[.041,3.80,0,.618],[.054,3.93,.3,.620],[.070,4.030,.55,.620],[.073,4.062,.60,.620],[.066,4.066,.60,.620]];
    face((hi?rows:[rows[0],rows[2],rows[5]]).map(q=>ring(...q)),...cast,U);const m=ring(.066,4.066,.60,.620);face([m,m.map(()=>z([G,.620,4.060]))],...cast,B);}
   // the four pipes: side by side, out of the base, down and back
   for(let j=0;j<4;j++){const d=.985+j*.0735,q=[[.440,.455,d-.02],[.520,.452,d],[.585,.425,d+.02],[.690,.380,d+.056],[.845,.318,d+.108],[.880,.305,d+.120]];g.tube((hi?q:[q[0],q[2],q[5]]).map(z),.038,.034,{sides:pick(11,8,5,4),c:cast[0],m:cast[1],up:[0,1,0]});if(close)drum([.880,.305,d+.120],'x',[[.035,0],[.026,.014],[.0005,.018]],...cast,pick(11,8,5,4));}});}
 // ==== the radiator: a flat-sided shell that comes to a low peak, a rim round a square black core, a chin below ====
 {const half=[[0,1.178],[.045,1.168],[.110,1.138],[.180,1.118],[.216,1.105],[.234,1.075],[.241,1.020],[.243,.900],[.241,.720],[.234,.560],[.222,.500],[.190,.452],[.120,.424],[0,.412]],ring=(k,o,c=.795)=>half.map(([x,y])=>z([Math.max(0,x-k*(x>.2?1:x/.2)),y>c?y-k*.95:y+k*.95,.292+o]));
  twin(()=>{face([ring(.004,.110),ring(0,.100),ring(0,.055),ring(.004,.050),ring(.006,.040),ring(0,.034),ring(0,.014),ring(.006,.002)],...cast,O);face([ring(.006,.002),ring(.012,-.003),ring(.020,-.003),ring(.027,.004),ring(.030,.010)],...cast,F);
   face([ring(.030,.010),ring(.030,.010).map(p=>[0,p[1],p[2]])],...cast,F);face([ring(.004,.110),ring(.004,.110).map(p=>[0,p[1],p[2]])],...cast,B);
   const core=soft([[0,.556],[.198,.556,.02],[.198,1.030,.02],[0,1.048]],0,nc);sheet(ctx,{at:(x,y,l)=>z([x,y,.2985-l]),out:()=>F,outline:core,c:roofBlack,m:C(.62,.02,.10),deep:0,len:.5});});
  if(hi){rod([[-.212,.530,.297],[0,.522,.295],[.212,.530,.297]],.008,...cast,pick(6,5,4,4));for(const y of [1.095,.474])drum([0,y,.302],'z',[[.0005,-.014],[.020,-.011],[.026,-.002]],...cast,pick(14,9,5,4));}
  slab([-.20,.20,.50,.75,.395,.50],...cast);}
 motor(ctx,kit,tool,(x,y,d)=>[x*1.02,.930+(y-.807)*1.07,.690+(d-.600)*1.07]);
 // ==== inside, dark brown: a tub, three benches whose tops slope, the wheel ====
 const dark=[brown,hide],tub=[shade,hide];
 twin(()=>{face([.95,1.255].map(y=>K(pick(8,5,3,2),1.56,3.87).map(d=>z([X(d,y)-.044,y===.95?y:SILL(Math.max(1.61,d))-.014,d]))),...tub,N);face([0,1].map(t=>K(pick(8,5,3,2),1.56,3.87).map(d=>z([t*(X(d,.95)-.044),.950,d]))),...tub,U);face([.95,1.30].map(y=>[0,.60].map(x=>z([x,y,3.868]))),...tub,F);});
 for(const [d,w] of [[2.190,1.04],[2.850,1.04],[3.455,1.06]]){const q=[[d-.085,.95],[d-.060,1.262],[d-.050,1.285],[d-.030,1.300],[d+.055,1.338],[d+.075,1.335],[d+.092,1.312],[d+.110,.95]],xs=[-w/2,0,w/2];
  face((hi?q:[q[0],q[2],q[4],q[7]]).map(([a,y])=>xs.map(x=>z([x,y,a]))),...dark,[0,1,-.2]);for(const s of [-1,1])face(q.map(([a,y])=>[y,.95].map(v=>z([s*w/2,v,a]))),...dark,[s,0,0]);}
 form(0,[[1.575,.96,1.00,1.235],[1.60,.98,1.00,1.250],[1.66,.96,1.00,1.235]],...dark,{e:8,seg:16});
 {const o=[-.245,1.235,1.800];steer(o,[0,.50,.866],.118,brown,hide,{thick:.015});rod([[o[0],1.228,o[2]-.01],[o[0],1.15,1.64]],.015,...dark,pick(8,6,4,4));}
 shod();
};
export const pack={shapes:{[key]:shape},wheels:{[key]:wheel},features:kit=>({[key]:draw(kit)}),openers:()=>({})};
