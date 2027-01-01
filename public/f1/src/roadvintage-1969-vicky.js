// The Classic '32 Ford Vicky as it was cast in the United States in 1969 (6250): a tall saloon that leans forward and widens all the way back, four open
// side windows with round corners, a roof that rolls in on all sides round a flat black panel, a tail that kicks out under the belt, four short wings that
// stand free of the body, a bare motor with a ribbed blower and a flared scoop on an open deck, a tall radiator shell with a black face between two
// braced brackets, four straight pipes a side that fan out under the cowl, and a bare base that climbs behind the axle to a pair of flared pipes.
// Measured by solving the cameras of four photographs of the brown casting together; no scans, no third-party meshes, no makers' marks.
import {lin} from './mesh.js?v=5';
import {glazed} from './roadconv-kit.js?v=2';
import {plate as sheet,rib,soft} from './roadvintage-1970-kit.js?v=1';
import {motor} from './roadvintage-1969-motor.js?v=1';
import {tools,shared,wheel,flow,unit,smooth,mix,zinc,ZINC} from './roadvintage-1970-tools.js?v=1';
const key='vintage-6250-us-bronze';
// Distances as they were measured; the nose lies at NOSE. Axles, hubs; firewall, windscreen, the seam of the tail.
const NOSE=.080,A=.450,Z=3.142,L=3.770,RF=.329,RR=.375,WALL=1.125,SCREEN=1.462,SEAM=3.040,LEAN=.040;
const WIDE=flow([[WALL,.482],[1.60,.553],[2.30,.626],[2.70,.648],[SEAM,.657]]);
const BELT=flow([[WALL,.868],[1.45,.908],[1.70,.944],[2.20,1.005],[2.57,1.050],[SEAM,1.128],[3.20,1.146],[3.42,1.158]]);
const EAVE=flow([[SCREEN,1.405],[1.60,1.420],[2.00,1.475],[2.30,1.506],[2.87,1.542],[3.40,1.545]]);
const SPINE=flow([[SCREEN,1.520],[1.55,1.538],[1.65,1.556],[2.05,1.603],[2.53,1.662],[2.85,1.694],[3.00,1.695],[3.20,1.668],[3.40,1.610]]);
// Where the middle of the tail stands at each height.
const TAIL=flow([[.60,3.725],[.67,3.705],[.76,3.655],[.94,3.535],[1.06,3.455],[1.14,3.425],[1.24,3.408],[1.40,3.362],[1.56,3.300],[1.70,3.250]]);
// The foot of the side: the sill, then round the hind wheel under the root of its wing.
const FOOT=flow([[WALL,.344],[1.75,.344],[2.20,.372],[2.57,.430],[2.60,.560],[2.69,.740],[2.84,.880],[3.04,.930],[3.20,.920],[3.34,.860],[3.44,.760],[3.52,.680],[3.60,.655],[3.80,.655]]);
// A line round the body at the height y: u 0…1 across the front to its corner, 1…2 along the side, 2…3 round the tail to its middle. [x, d]
const plan=(u,y)=>{const over=(y>BELT(2.6)?LEAN*(y-1.06):0),lip=y>1.3?mix(.007,.016,smooth((u-.9)/.35))*smooth((y-EAVE(u<1?SCREEN:u>2?SEAM:mix(SCREEN+.045,SEAM,u-1))+.030)/.030)*smooth((2.45-u)/.4):0;
 if(u<1){const w=WIDE(SCREEN+.045)-over+lip,r=.045+lip,o=SCREEN-lip;if(u<.85)return [u/.85*(w-r),o];const a=(u-.85)/.15*Math.PI/2;return [w-r+r*Math.sin(a),o+r*(1-Math.cos(a))];}
 if(u<=2){const d=mix(SCREEN+.045,SEAM,u-1);return [WIDE(d)-over+lip,d];}
 const a=(u-2)*Math.PI/2,w=WIDE(SEAM)-over+lip,b=TAIL(y)-SEAM,n=mix(.60,.87,smooth((y-.66)/.5));return [w*Math.max(0,Math.cos(a))**n,SEAM+b*Math.sin(a)**n];};
const ud=d=>1+(d-SCREEN-.045)/(SEAM-SCREEN-.045);
const around=(u,y,o=0)=>{const [x,d]=plan(u,y);if(!o)return [x,y,d];const p=plan(Math.max(.001,u-.012),y),q=plan(Math.min(2.999,u+.012),y),a=q[0]-p[0],b=q[1]-p[1],l=Math.hypot(a,b)||1;return [x+o*b/l,y,d-o*a/l];};
// The roof: it rolls in from the edge of the walls to the rim of the black panel (t 0…1), then runs out flat to the middle line (t 1…2).
const ROLL=u=>mix(.15,.25,smooth((u-.8)/.5)),PANEL=u=>{
 if(u<1){const r=.045;if(u<.85)return [u/.85*(.405-r),1.690];const a=(u-.85)/.15*Math.PI/2;return [.405-r+r*Math.sin(a),1.690+r*(1-Math.cos(a))];}
 if(u<=2)return [mix(.405,.412,u-1),mix(1.735,2.990,u-1)];
 const a=(u-2)*Math.PI/2;return [.412*Math.max(0,Math.cos(a))**.42,2.990+.095*Math.sin(a)**.62];};
const roof=(u,t,lift=0)=>{const e=u<1?EAVE(SCREEN):EAVE(plan(u,1.2)[1]),p=plan(u,e),q=PANEL(u),l=Math.hypot(p[0]-q[0],p[1]-q[1]),v=Math.min(1,t),w=Math.max(0,t-1),x=mix(mix(p[0],q[0],v),0,w),d=mix(mix(p[1],q[1],v),Math.min(2.85,Math.max(1.90,q[1])),w),f=Math.sqrt(1-(1-unit((l*v+.30*w)/ROLL(u)))**2);return [x,mix(e,top(x,d),f)+lift,d];};
const top=(x,d)=>SPINE(d)-.026*(x/.45)**2;
const roofBlack=lin('#1a1a1b'),seat=lin('#998f7e'),shade=lin('#6f675a');
// The front wing as a net: its rim, the outer side of its crest, the crest, its inner side, its root, each from the tip to the hind end.
const WING=[
 [[.775,.614,.134],[.840,.630,.180],[.874,.690,.285],[.877,.729,.400],[.877,.740,.520],[.874,.712,.660],[.866,.635,.780],[.852,.530,.875],[.825,.408,.945]],
 [[.748,.606,.126],[.815,.675,.148],[.848,.745,.260],[.852,.782,.390],[.852,.792,.525],[.850,.764,.672],[.840,.680,.805],[.822,.565,.902],[.790,.420,.962]],
 [[.712,.602,.122],[.720,.720,.152],[.728,.795,.260],[.730,.822,.390],[.730,.828,.530],[.726,.797,.678],[.716,.706,.815],[.700,.585,.910],[.680,.425,.968]],
 [[.668,.604,.126],[.600,.694,.152],[.590,.748,.255],[.592,.764,.385],[.594,.766,.525],[.590,.728,.672],[.582,.634,.805],[.580,.525,.900],[.600,.415,.962]],
 [[.630,.612,.136],[.555,.625,.160],[.505,.610,.260],[.492,.600,.390],[.492,.598,.525],[.492,.588,.660],[.496,.555,.790],[.515,.470,.888],[.560,.405,.952]],
 [[.606,.606,.146],[.560,.604,.166],[.482,.560,.265],[.470,.535,.390],[.470,.535,.525],[.470,.535,.660],[.476,.520,.780],[.505,.440,.880],[.555,.392,.948]]];
// The hind wing: where it leaves the body, and its rim. [x, height, distance]
const HIND=[[[.640,.440,2.560],[.640,.640,2.585],[.642,.800,2.672],[.647,.918,2.820],[.650,.975,3.030],[.648,.972,3.190],[.626,.930,3.320],[.590,.835,3.430],[.555,.735,3.515],[.530,.665,3.590]],
 [[.755,.470,2.600],[.768,.560,2.645],[.785,.698,2.712],[.800,.800,2.795],[.814,.895,2.990],[.816,.900,3.120],[.814,.850,3.270],[.806,.755,3.390],[.770,.672,3.480],[.650,.648,3.565]]];
const net=(C,n)=>{const f=C.map(c=>[0,1,2].map(k=>flow(c.map((p,i)=>[i,p[k]]))));return (s,v)=>[0,1,2].map(k=>flow(f.map((q,i)=>[i,q[k](s)]))(v*n));};

const shape=shared(L,A-NOSE,{eye:.42,body:[[0,.520,.510,.300],[WALL-NOSE,.800,.780,.470],[2.60,.900,.880,.640],[L,.800,.780,.560]],nose:[[.34,.01],[.50,0],[.70,.004]],tail:[[.34,.01],[.60,0],[.90,.004]],
 cabin:{open:{foot:[1.390,.44],top:[1.400,.44,1.34],bare:true,opaqueCowl:true},a:1.380,b:1.440,c:3.05,d:3.25,base:.500,roof:.480,door:2.00,quarter:2.80,frit:.5},seat:1.980,trimming:['#b3a894','#8f8574'],hem:(d,o)=>Math.max(o,.300),floor:()=>.300});

const draw=kit=>ctx0=>{
 const ctx={...ctx0,dz:d=>ctx0.dz(d-NOSE)},{C,GLASS,glass}=kit,{g,hero,close,hi,paint,PAINT,twin}=ctx,tool=tools(ctx,kit),{pick,K,z,face,form,slab,rod,drum,steer,shod}=tool;
 const T={...ctx,grid:kit.grid,range:kit.range},P=[paint,PAINT],F=[0,0,-1],O=[1,0,0],N=[-1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0],cast=[zinc,ZINC(C)],hide=C(.52,.02,.20),satin=C(.58,.03,.16),deep=[.012,.013,.014],dark=[.030,.027,.025];
 const cos=(n,a,b)=>K(n,0,1).map(t=>mix(a,b,.5-.5*Math.cos(Math.PI*t))),at=(u,y,l)=>z(around(Math.min(3,u),y,l)),out=u=>{const a=around(u,1,0),b=around(u,1,.1);return [b[0]-a[0],0,b[2]-a[2]];};
 const nc=pick(5,3,2,0),len=pick(.085,.15,.34,9);
 // ==== the saloon: its side with two openings, its front with the screen, the round tail with the rear window ====
 const DOOR=[[1.612,1.032],[1.606,1.345],[2.292,1.450],[2.322,1.126]],SIDE=[[2.436,1.143],[2.416,1.456],[2.872,1.496],[2.914,1.204]];
 const uv=([d,y,r=.055])=>[ud(d),y,r],scale=q=>soft(q.map(([u,y,r])=>[u*1.5,y,r]),0,nc).map(([u,y])=>[u/1.5,y]);
 const holes=[DOOR,SIDE].map(q=>scale(q.map(uv))),us=K(pick(18,11,6,3),1,2);
 // (the rear window lies across the tail: its half in steps of u from the middle)
 const back=(x,y)=>{let a=2.2,b=3;for(let i=0;i<22;i++){const m=(a+b)/2;if(plan(m,y)[0]>x)a=m;else b=m;}return (a+b)/2;},RW=.330,ry=[1.243,1.492],rr=.085;
 const rear=[[0,ry[0]],...K(nc+1,-Math.PI/2,0).map(a=>[RW-rr+rr*Math.cos(a),ry[0]+rr+rr*Math.sin(a)]),...K(nc+1,0,Math.PI/2).map(a=>[RW-rr+rr*Math.cos(a),ry[1]-rr+rr*Math.sin(a)]),[0,ry[1]]];
 const edge=u=>(u<1?EAVE(SCREEN):EAVE(plan(u,1.2)[1]))-.030,low=u=>BELT(plan(u,1.12)[1]);
 twin(()=>{
  for(const [o,col,m,sg] of hi?[[0,...P,1],[-.034,dark,hide,-1]]:[[0,...P,1]]){const A2=(u,y,l)=>at(u,y,o+sg*l),O2=u=>()=>{const n=out(u);return n.map(v=>v*sg);};
   // the side
   sheet(ctx,{at:A2,out:O2(1.5),outline:[...us.map(u=>[u,low(u)]),...[...us].reverse().map(u=>[u,edge(u)])],holes:sg>0||close?holes:holes,c:col,m,deep:sg>0&&hi?.034:0,len:len*.9});
   // the tail, from the seam to the edge of the window and round it
   const ks=K(pick(12,7,4,2),2,3),hole=rear.map(([x,y])=>[back(x,y),y]);
   sheet(ctx,{at:A2,out:O2(2.7),outline:[...ks.map(u=>[u,low(u)]),...hole,...[...ks].reverse().map(u=>[u,edge(u)])],c:col,m,len:len*.62});
   if(sg>0&&hi)face([hole.map(([u,y])=>at(u,y,0)),hole.map(([u,y])=>at(u,y,-.034))],...P,B);
   // the front round the screen, its corner
   const y0=.905,sy=[1.052,1.345],sx=.446,xu=x=>x*.85/(WIDE(SCREEN+.045)-LEAN*.2-.045);
   sheet(ctx,{at:A2,out:O2(.3),outline:[[0,y0],[1,y0],[1,edge(.5)],[0,edge(.5)],[0,sy[1]],...soft([[xu(sx)*1,sy[1],.02],[xu(sx),sy[0],.02]],0,0).map(p=>[p[0],p[1]]),[0,sy[0]]],c:col,m,len:len});
   if(sg>0&&hi)face([0,-.034].map(l=>[[0,sy[1]],[xu(sx),sy[1]],[xu(sx),sy[0]],[0,sy[0]]].map(([u,y])=>at(u,y,l))),...P,F);}
  // a narrow frame raised round each opening
  if(close)for(const q of holes)rib(T,(u,y,l)=>at(u,y,l),[...q,q[0]],.010,.007,...P,false,pick(4,3,2,2));
  if(hi)rod(rear.map(([x,y])=>{const p=around(back(x,y),y,.004);return [x,p[1],p[2]];}),.013,...P,pick(8,6,4,4));
  // ==== under the belt: one sheet from the firewall to the tail, cut out over the hind wheel ====
  const seq=[...K(pick(10,6,3,1),WALL,SCREEN+.045).slice(0,-1).map(d=>[d,null]),...K(pick(34,20,10,5),1,2).map(u=>[plan(u,1)[1],u]),...K(pick(16,10,6,3),2,3).slice(1).map(u=>[0,u])];
  const vs=hi?[0,.18,.36,.54,.72,.88,1]:[0,1];
  const low2=(s,v)=>{const [d,u]=s;if(u===null){const y=mix(BELT(d),FOOT(d),v);return [WIDE(d),y,d];}const d0=plan(u,1.0)[1],b=low(u),f=u<2?FOOT(d0):FOOT(mix(SEAM,3.72,Math.sin((u-2)*Math.PI/2))),y=mix(b,f,v);return around(u,y,0);};
  face(vs.map(v=>seq.map(s=>z(low2(s,v)))),...P,O);
  if(hi)face([0,-.05].map(o=>seq.map(s=>{const p=low2(s,1);return z([Math.max(0,p[0]+o*(s[1]>2.5?.2:1)),p[1],p[2]+(s[1]>2.3?o:0)]);})),...P,D);
  // the bead along the belt and round the tail, with a fine line over and under it
  if(hi){const bd=(t,y,l)=>{if(t<0){const d=mix(WALL+.34,SCREEN+.045,1+t);return z([WIDE(d)+l,y,d]);}return at(1+t,y,l);},line=(o,w,h)=>rib(T,(t,y,l)=>bd(t,y,l),K(pick(44,26,13,5),0,1.999).map(t=>[t,low(1+t)+o]),w,h,...P,false,pick(5,3,2,2));line(-.012,.016,.009);if(hero)line(.020,.007,.004);}
  // the seam up the side before the tail; the line down the tail
  if(close){rib(T,(u,y,l)=>at(u,y,l),K(10,BELT(SEAM)+.02,1.530).map(y=>[2.0,y]),.008,.005,...P,false,3);rib(T,(u,y,l)=>at(u,y,l),K(8,.985,BELT(SEAM)-.03).map(y=>[2.0,y]),.008,.004,...P,false,3);
   const line=(y0,y1)=>rod(K(10,y0,y1).map(y=>{const p=around(back(.432,y),y,-.0015);return [p[0],y,p[2]];}),.0042,...P,4);line(.675,1.130);line(1.175,1.545);}
  // a rolled lip along the foot of the tail
  if(hi)rod(K(pick(10,6,3,2),0,1).map(t=>{const u=back(t*.53,.66),p=around(u,.662,.004);return [t*.53,.660,p[2]];}),.014,...P,pick(8,6,4,4));
  // ==== the roof, and the flat black panel in the middle of it ====
  const rk=[...K(pick(6,4,2,1),0,.85),...K(pick(4,2,1,1),.85,1).slice(1),...us.slice(1),...K(pick(16,9,5,2),2,3).slice(1)],ss=hero?[0,.015,.05,.11,.19,.29,.42,.58,.78,1]:close?[0,.03,.11,.26,.52,1]:hi?[0,.08,.3,1]:[0,.2,1];
  face([...(hi?pick([0,.17,.33,.5,.67,.83],[0,.33,.67],[0],[0]).map(t=>rk.map(u=>at(u,edge(u)+.030*t,0))):[rk.map(u=>at(u,edge(u),0))]),...ss.map(t=>rk.map(u=>z(roof(u,t))))],...P,[.6,1,0]);
  {const rb=[roofBlack,C(.50,.02,.25)];if(close)face([0,.0035].map(l=>rk.map(u=>z(roof(u,1,l)))),...rb,[.6,.3,0]);face((hero?[1,1.12,1.3,1.5,1.75,2]:close?[1,1.25,1.6,2]:[1,2]).map(t=>rk.map(u=>z(roof(u,t,close?.0035:0)))),...rb,U);}
  if(hi)face(K(pick(6,4,2,1),0,1).map(t=>K(pick(10,6,3,2),1.52,3.16).map(d=>z([t*(WIDE(d)-.05),EAVE(d)-.01+(SPINE(d)-EAVE(d)-.10)*(1-t**2)*smooth((d-1.46)/.3)*smooth((3.35-d)/.35),d]))),dark,hide,D);
  // ==== the bonnet stump: a round-shouldered scuttle that flares into the pillars, its flat front ====
  const ds=hi?[WALL+.000,WALL+.012,WALL+.04,1.22,1.32,1.39,1.44,1.475]:[WALL,1.475],as=cos(pick(18,10,5,3),0,1),X=flow([[WALL,.474],[1.30,.494],[1.40,.518],[1.475,.546]]),YB=flow([[WALL,.858],[1.30,.886],[1.475,.928]]),YT=flow([[WALL,1.012],[1.30,1.040],[1.475,1.060]]);
  const hood=(a,d)=>{const e=hi&&d<WALL+.011?.012:0,c=Math.cos(a*Math.PI/2),s=Math.sin(a*Math.PI/2);return [(X(d)-e)*Math.max(0,c)**.62,mix(YB(d),YT(d)-e,s**.72)-(a===0?.0:0),d];};
  face(ds.map(d=>as.map(a=>z(hood(a,d)))),...P,U);face([0,1].map(t=>ds.map(d=>z([mix(X(d),WIDE(d)+.001,t),YB(d)-.004*t,d]))),...P,U);
  face([as.map(a=>z(hood(a,WALL))),as.map(a=>{const p=hood(a,WALL);return z([p[0],.55,WALL]);})],...P,F);face([[.462,.55],[WIDE(WALL),.344]].map(([x])=>[.86,.344].map(y=>z([x,y,WALL]))),...P,F);
  if(hi)rod(ds.slice(2).map(d=>[X(d)+.004,YB(d)-.002,d]),.008,...P,pick(6,5,4,4));
 });
 // (the round mark of the mould on the scuttle)
 if(close)rod(K(pick(28,16,8,6),0,2*Math.PI).map(a=>{const x=.078*Math.cos(a),d=1.255+.078*Math.sin(a);return [x,1.0395+.10*(d-1.255)-.02*(x/.3)**2,d];}),.0035,...P,4);
 // the screen, clear; nothing in the sides
 face([0,.5,1].map(t=>K(pick(8,5,3,2),-1,1).map(x=>z([x*.462,mix(1.040,1.356,t),SCREEN+.020]))),glass,GLASS,F);face([0,1].map(t=>K(3,-1,1).map(x=>z([x*.462,mix(1.040,1.356,t),SCREEN+.028]))),glass,GLASS,B);
 twin(()=>{const R2=(x,y,o)=>z(around(back(x,y),y,o));for(const [o,n] of [[-.022,B],[-.030,F]])face([0,.5,1].map(t=>[0,.33,.66,1].map(x=>R2(x*.325,mix(ry[0]+.004,ry[1]-.004,t),o))),glass,GLASS,n);});
 glazed('#8f9a97')(ctx,kit);
 // ==== the deck before the firewall, its sides, the box against the wall ====
 twin(()=>{face([0,.45,.470].map(x=>[.292,.60,.90,WALL].map(d=>z([x,.540+.018*(d-.3)-(x>.46?.006:0),d]))),...P,U);face([0,1].map(t=>[.292,.60,.90,WALL].map(d=>z([.470,t?.335:.534+.018*(d-.3),d]))),...P,O);face([.540,.470].map(y=>[0,.470].map(x=>z([x,y,.292]))),...P,F);});
 slab([-.118,.118,.545,.655,.985,WALL+.02],...P,.012);form(0,[[1.000,.170,.60,.700],[1.012,.190,.60,.728],[1.060,.196,.60,.742],[WALL+.01,.200,.60,.748]],...P,{e:9,seg:18});
 // ==== the wings ====
 twin(()=>{
  {const f=net(WING,5),sv=pick(cos(30,0,8),cos(18,0,8),cos(9,0,8),K(5,0,8)),vv=pick([0,.06,.13,.2,.27,.34,.42,.5,.6,.7,.8,.9,1],[0,.1,.2,.3,.42,.56,.7,.85,1],[0,.2,.42,.7,1],[0,.4,1]),W=sv.map(s=>vv.map(v=>f(s,v)));
   face(W.map(r=>r.map(z)),...P,[.3,1,0]);
   if(hi){face(W.map(r=>r.map(([x,y,d])=>z([x-(y<.7?.004:0),y-.022,d+(d<.3?.014:d>.8?-.016:0)]))),paint,PAINT,D);face([0,1].map(t=>W.map(r=>{const [x,y,d]=r[0];return z(t?[x-.004,y-.022,d+(d<.3?.014:d>.8?-.016:0)]:[x,y,d]);})),...P,O);
    for(const [r,n] of [[W[0],F],[W.at(-1),B]])face([r.map(z),r.map(([x,y,d])=>z([x,y-.022,d+(d<.3?.014:-.016)]))],...P,n);}}
  {const foot=HIND[0].map(([x,y,d])=>{let a=2,b=3;if(d<SEAM)return [WIDE(d)-.008,y,d];for(let i=0;i<20;i++){const m=(a+b)/2;if(plan(m,y)[1]<d)a=m;else b=m;}return [plan(a,y)[0]-.010,y,d];}),rt=[0,1,2].map(k=>flow(foot.map((p,i)=>[i,p[k]]))),rm=[0,1,2].map(k=>flow(HIND[1].map((p,i)=>[i,p[k]]))),sv=pick(K(40,0,9),K(22,0,9),K(11,0,9),K(6,0,9)),vv=pick(K(10,0,1),K(6,0,1),K(3,0,1),K(2,0,1));
   const at2=(s,v,o=0)=>{const a=rt.map(q=>q(s)),b=rm.map(q=>q(s)),c=Math.sin(v*Math.PI/2),e=1-Math.cos(v*Math.PI/2);return [mix(a[0],b[0],c)-o*.3,mix(a[1],b[1],e)-o*(s<2?.3:1),mix(a[2],b[2],e)+(s<3?o:s>7?-o:0)];};
   face(sv.map(s=>vv.map(v=>z(at2(s,v)))),...P,[.5,1,0]);if(hi){face(sv.map(s=>vv.map(v=>z(at2(s,v,.020)))),paint,PAINT,D);face([0,.020].map(o=>sv.map(s=>z(at2(s,1,o)))),...P,[1,-.5,0]);for(const [s,n] of [[0,D],[9,D]])face([0,.020].map(o=>vv.map(v=>z(at2(s,v,o)))),...P,n);
    // (the small lamp cast on its tail)
    form(.672,[[3.400,.050,.770,.835],[3.430,.085,.745,.852],[3.500,.088,.735,.848],[3.520,.074,.742,.838],[3.526,.040,.765,.815]],...P,{e:3.2,seg:16});}
   // the dark house of the hind wheel
   face([0,1].map(k=>K(pick(16,9,5,3),-1.35,1.00).map(a=>z([mix(.475,.640,k),RR+.535*Math.cos(a),Z+.535*Math.sin(a)]))),deep,satin,D);face([0,1].map(k=>K(pick(16,9,5,3),-1.35,1.00).map(a=>z([.475,mix(RR-.05,RR+.535*Math.cos(a),k),Z+.535*Math.sin(a)]))),deep,satin,O);}
 });
 // ==== bare metal: the base, which climbs behind the axle, its tunnel, axles, brackets ====
 {const low3=flow([[.28,.235],[1.20,.258],[2.20,.290],[2.90,.325],[3.20,.345],[3.38,.425],[3.60,.440]]),h=d=>d>3.3?.170:.060,w=d=>d<2.2?.482:mix(.482,.492,unit((d-2.2)/1.2)),ds=hi?[.285,.60,1.10,1.60,2.20,2.80,3.14,3.26,3.34,3.42,3.60]:[.285,1.10,2.20,3.14,3.40,3.60];
  face([-1,1].map(s=>ds.map(d=>z([s*w(d),low3(d),d]))),...cast,D);face([-1,1].map(s=>ds.map(d=>z([s*w(d),low3(d)+h(d),d]))),...cast,U);twin(()=>face([0,1].map(t=>ds.map(d=>z([w(d),low3(d)+t*h(d),d]))),...cast,O));
  face([-1,1].map(s=>[0,1].map(t=>z([s*w(3.6),low3(3.6)+t*.170,3.6]))),...cast,B);face([-1,1].map(s=>[0,1].map(t=>z([s*w(.285),low3(.285)+t*.06,.285]))),...cast,F);
  slab([-.105,.105,.425,.606,3.58,3.665],...cast,.014);
  rod([[0,.262,.62],[0,.262,1.20]],.050,...cast,pick(10,7,5,4));rod([[0,.262,1.20],[0,.275,1.50],[0,.300,2.70],[0,.325,3.02]],.024,...cast,pick(8,6,4,4));if(hi)drum([0,.266,1.215],'z',[[.0005,-.03],[.085,-.03],[.090,0],[.060,.05],[.030,.14]],...cast,pick(16,10,6,4));
  twin(()=>{slab([.0,.47,.290,.420,.45,1.10],...cast);slab([.0,.50,.340,.470,2.62,3.30],...cast);rod([[.34,RF,A],[.70,RF,A]],.018,...cast,pick(8,6,4,4));rod([[.34,RR,Z],[.70,RR,Z]],.020,...cast,pick(8,6,4,4));
   // the tail pipes: they leave the base, and flare at their ends
   rod([[.120,.440,3.300],[.130,.418,3.560]],.040,...cast,pick(10,7,5,4));drum([.140,.408,3.560],'z',hi?[[.040,0],[.040,.09],[.048,.16],[.062,.225],[.074,.262],[.075,.285],[.068,.290],[.060,.276],[.0005,.268]]:[[.045,0],[.075,.28],[.0005,.28]],...cast,pick(22,14,8,5));
   // four straight pipes that fan out behind the front wheel
   for(let j=0;j<4;j++){const d=.630+j*.118,e=1.130+j*.118,y=.262-.000*j;rod([[.340,y-.004,d],[.800,y+.006,e]],.0285,...cast,pick(12,8,5,4));if(hi)drum([.800,y+.006,e],'x',[[.0005,-.001],[.0005,0]],...cast,4);}
   // the bracket beside the radiator: a frame with one brace across it
   if(hi){const d0=.285,d1=.330,b=(x0,x1,y0,y1)=>slab([x0,x1,y0,y1,d0,d1],...cast,.006);b(.262,.492,.205,.250);b(.262,.486,.470,.505);b(.452,.490,.215,.500);b(.262,.300,.215,.500);rod([[.300,.475,.310],[.455,.262,.310]],.022,...cast,pick(7,5,4,4));face([.25,.47].map(y=>[.29,.46].map(x=>z([x,y,d1-.006]))),[.20,.205,.21],ZINC(C),F);}else slab([.262,.490,.205,.505,.285,.330],...cast);
  });}
 // ==== the radiator: a tall shell, wider at its shoulders, a black face inside its rim ====
 {const lean=y=>.122-.026*unit((y-.1)/.8),half=[[0,.912],[.055,.922],[.190,.916],[.255,.892],[.288,.840],[.302,.740],[.297,.600],[.280,.420],[.262,.270],[.240,.180],[.190,.112],[.110,.080],[0,.072]],fx=flow(half.map((p,i)=>[i,p[0]])),n=pick(40,24,13,7),path=K(n,0,12).map(t=>{const i=Math.min(11,Math.floor(t)),f=t-i,p=k=>half[Math.max(0,Math.min(12,k))],cr=k=>{const [a,b,c,e]=[p(i-1)[k],p(i)[k],p(i+1)[k],p(i+2)[k]];return .5*(2*b+(c-a)*f+(2*a-5*b+4*c-e)*f*f+(3*b-a-3*c+e)*f**3);};return [Math.max(0,cr(0)),cr(1)];});void fx;
  const ring=(k,o)=>path.map(([x,y])=>z([x*k,.500+(y-.500)*(1-(1-k)*.62)-(k<1&&x<.07&&y>.8?.006*(1-x/.07):0),lean(y)+o]));
  twin(()=>{const R=hi?[[.925,.098],[.985,.096],[1,.080],[1,.030],[.985,.006],[.945,-.004],[.880,-.004],[.800,.004],[.765,.018]]:[[.96,.11],[1,.06],[.90,0],[.765,.018]];
   face(R.slice(0,hi?5:2).map(([k,o])=>ring(k,o)),...cast,O);face(R.slice(hi?4:1).map(([k,o])=>ring(k,o)),...cast,F);face([ring(R[0][0],R[0][1]),ring(R[0][0],R[0][1]).map(p=>[0,p[1],p[2]])],...cast,B);
   face([ring(.765,.017),ring(.765,.017).map(p=>[0,p[1],p[2]])],roofBlack,C(.55,.02,.18),F);});}
 motor(ctx,kit,tool);
 // ==== inside, one pale piece: a floor, two front seats with fluted backs, a bench behind, dash and wheel ====
 const pale=[seat,hide];
 slab([-.50,.50,.440,.480,1.48,3.06],shade,hide,0);twin(()=>face([.48,1.00].map(y=>K(pick(5,3,2,1),1.50,3.05).map(d=>z([WIDE(d)-.045,y+(y>.9?BELT(d)-1.02:0),d]))),dark,hide,N));
 // (every back is a wedge: a plain face that leans, a top that falls backwards in flutes)
 const wedge=(x0,x1,prof,n,taper=0)=>{const xs=K(pick(n*6,n*2,4,1),0,1),fl=x=>hero?-.008*Math.abs(Math.sin(x*Math.PI*n)):0,X=(x,y)=>{const m=(x0+x1)/2,w=(x1-x0)/2*(1-taper*unit((y-.8)/.5));return m+w*(2*x-1);};
  face(prof.map(([d,y,f=0])=>xs.map(x=>z([X(x,y),y+f*fl(x),d]))),...pale,[0,1,-.3]);for(const [q,s2] of [[0,-1],[1,1]])face(prof.map(([d,y])=>[0,1].map(t=>z([X(q,y),mix(y,Math.min(y,Math.max(.70,prof[0][1])),t),d]))),...pale,[s2,0,0]);};
 twin(()=>{form(.255,[[1.690,.34,.48,.690],[1.720,.37,.48,.725],[1.930,.37,.48,.720]],...pale,{e:6,seg:16});
  wedge(.100,.420,[[1.895,.70],[1.915,1.000],[1.950,1.235],[1.968,1.268],[2.000,1.276],[2.030,1.258,1],[2.075,1.215,1],[2.095,1.180],[2.110,1.000],[2.120,.70]],4,.22);
  wedge(.060,.470,[[2.330,.70],[2.345,.960],[2.360,1.010],[2.385,1.026],[2.415,1.012,1],[2.500,.955,1],[2.540,.920],[2.720,.900]],4,.15);});
 wedge(-.530,.530,[[2.740,.96],[2.768,1.000],[2.800,1.140],[2.822,1.245],[2.850,1.285],[2.880,1.290],[2.920,1.276,1],[3.060,1.190,1],[3.130,1.130,1],[3.160,1.090],[3.170,.96]],11,.10);
 slab([-.48,.48,.840,1.030,1.500,1.560],shade,hide,.012);
 {const o=[-.225,1.055,1.700];steer(o,[0,.55,.835],.118,seat,hide,{thick:.014});rod([[o[0],1.045,o[2]-.01],[o[0],.930,1.545]],.015,...pale,pick(8,6,4,4));}
 shod();
};
export const pack={shapes:{[key]:shape},wheels:{[key]:wheel},features:kit=>({[key]:draw(kit)}),openers:()=>({})};
