// Maserati Mistral, the original of 1969 (Hong Kong, 6277), on a body of its own: a slim nose between two round wings whose lamps look out of
// their ends, a full-width cast bumper and grille under it, a bonnet with a raised scoop between two pockets that hinges at the nose, a screen
// bent like a bow, and a round roof that runs out into a rear window as long as the roof itself. Blue glass, ivory plastic, a plated panel
// with two long lamps. Measured by fitting cameras to photographs of the casting from six sides. No scans, no new marks.
import {tailor,shell,lipOver} from './road100-tailor.js?v=2';
import {mix,unit,smooth} from './road100-trim.js?v=1';
import {flow} from './roadvintage-1970-tools.js?v=1';
import {lin,STRIDE} from './mesh.js?v=5';
import {K} from './car.js?v=7';
import {pressed} from './roadvintage-redline.js?v=1';
import {plate,soft,house,rib,redlines,without,hang,cast,RED} from './roadvintage-1970-kit.js?v=1';
const key='vintage-6277-hk-red',F=.690,WB=2.400,Z=F+WB,L=4.120;
const ivory='#e6ddc4',blue=lin('#4f9fc4'),edge=lin('#1f6fa8'),ruby=lin('#b8323a');
const bow=flow([[-.30,.025],[0,0],[.30,.025],[.50,.100],[.63,.145],[.70,.195],[.78,.27]]),
 crest=flow([[0,.704],[.04,.714],[.075,.748],[.105,.804],[.135,.853],[.17,.884],[.25,.913],[.36,.938],[.60,.965],[.90,.985],[1.20,.988],[1.50,.978],[1.80,.965],[2.40,.958],[3.10,.957],[3.60,.955],[3.92,.950],[4.00,.930],[4.07,.906],[L,.884]]),
 pan=flow([[0,.716],[.05,.732],[.15,.756],[.30,.790],[.55,.838],[.85,.890],[1.12,.938],[1.36,.964],[1.50,.960],[1.80,.955]]);
// the bonnet: half its width, its two ends in the middle and how far they swing at the corners
const LID0=.295,LID=1.360,half=d=>mix(.342,.446,unit((d-LID0)/(LID-LID0))),rearEdge=q=>LID-.050*(1-q*q),frontEdge=q=>LID0+.012*q*q,FACE=.705;
const shape={...shell,ownDoors:true,front:F,length:L,sill:.362,well:.53,clearance:.03,fairing:.07,crisp:.014,flare:[0,.5,.6],columns:24,eye:.13,sidewall:[.002,.002],
 arches:[[.474,-.021,.262,.965],[.450,.020,.012,.925]],stations:()=>[.04,.07,.10,.13,.16,.19,.22,3.95,4.02,4.07],
 body:[[0,.716,crest(0),FACE],[.10,.745,crest(.10),.722],[.30,.79,crest(.30),.745],[.60,.845,crest(.60),.764],[1.00,.915,crest(1),.773],[1.60,.958,crest(1.6),.775],[2.00,.955,crest(2),.770],[2.60,.955,crest(2.6),.772],[3.10,.955,crest(3.1),.754],[3.50,.953,crest(3.5),.722],[3.85,.950,crest(3.85),.680],[4.05,.910,crest(4.05),.652],[L,.884,crest(L),.624]],
 nose:[[.62,.016],[.665,.002],[.70,0]],tail:[[.640,.010],[.70,0],[.84,0]],sweep:[.10,.080],
 relief:(a,y,dir)=>dir<0?.10*(.29*a*a+.71*a**6)-bow(a*FACE):0,
 shoulder:[.150,.110],shoulderAt:d=>{const e=1-smooth(d/.30),b=smooth((d-2.9)/.9);return [.150-.040*e-.065*b,.115-.070*e-.062*b];},
 cabin:{a:1.475,b:1.97,c:3.05,d:3.90,inset:.42,base:.60,roof:.50,door:2.40,quarter:2.68,periodSeat:true,open:{opaqueCowl:true},solo:true},seat:2.20,trimming:[ivory,'#d0bea2',true],
 lid:{start:LID0,end:LID,half,open:.42},
 bonnet(d,x,{yh,w}){
  const c=w-shape.shoulderAt(d)[0],v=mix(.452,.515,unit((d-.05)/1.35)),y=pan(d)-.012*unit(x/v)**2;
  if(d>2.9)return mix(yh-.004,yh,unit(x/c));
  // (a narrow gully runs along the foot of each wing)
  return mix(y-.010*Math.exp(-(((x-v)/.05)**2))*(1-smooth((d-1.35)/.15)),yh,smooth((x-v)/Math.max(.05,c-v))**.85);},
 sideWidth(d,y,{w,top,axles}){return w-.020*smooth((.62-y)/.30)+lipOver(axles,d,y,top,.012);},
 hem:(d,o)=>Math.max(o,d<.40?.655:d>3.68?.655:d>3.3?.450:.362),floor:d=>d<.40?.50:d>3.4?.47:.33};
// ---- the cab ----
const FOOT=.952,HEAD=1.300,ty=y=>unit((y-FOOT)/(HEAD-FOOT)),X=(d,y)=>.640-.390*(y-FOOT)-.085*smooth((d-2.95)/.9),
 front=(x,y)=>mix(1.428+.34*(Math.abs(x)/.58)**3.1,1.975+.080*(x/.43)**2,ty(y)),back=(x,y)=>mix(3.930-.05*(x/.52)**2,3.105-.02*(x/.5)**2,ty(y)),
 ridge=flow([[1.98,1.338],[2.10,1.350],[2.30,1.370],[2.50,1.380],[2.70,1.377],[2.90,1.361],[3.02,1.346],[3.14,1.326]]),roofY=(x,d)=>ridge(d)-.030*(x/.47)**2;
const pack0=tailor(key,{shape,wheel:{...pressed},parts:t=>{
 const {ctx,g,G,kit,hero,close,hi,far,dz,twin,grid,range,pick,bonnet,side,prow,stern,line,rod,box,drum,paint,PAINT,C,tint,dense,LIGHT}=t,bare=[cast,C(.34,.72,.30)],zinc=[lin('#a4a7a6'),C(.36,.80,.26)],dull=[lin('#85888a'),C(.50,.62,.14)],bright=[lin('#d6d9da'),kit.CHROME],dark=[[.030,.034,.037],C(.45,.55,.25)],plastic=C(.50,.03,.27),W0=[lin(ivory),plastic],shut=[tint(paint,.20),C(PAINT[1],.30,PAINT[3])],gk={g,grid,range};
 const loft=(x,rows,c,m,e=3.4,s=1)=>g.loft(rows.map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e})),{seg:pick(16,11,7,5),sub:s,c,m});
 without(ctx,(x,y,d,f)=>f===0&&x<.60&&d>1.60&&d<back(x,FOOT)-.035&&y>.90&&x<X(d,FOOT)-.01&&(d>2.1||d>front(x,FOOT)+.06));
 // ---- the bonnet: a scoop that grows out of its rear edge and stops short of the nose, a pocket on either side of it ----
 const first=g.n,nx=pick(36,22,10,4),nd=pick(44,22,9,4);
 const H=(q,u,l=0)=>{const a=Math.abs(q),d=mix(frontEdge(a)+.006,rearEdge(a)-.006,u),h=half(d)-.006,x=a*h,w=mix(.196,.250,unit((d-.56)/.76)),s=.032*smooth((d-.548)/.022)*(1-.70*smooth((d-.60)/.72))*smooth((w+.010-x)/.020),
   p=.013*smooth((d-.90)/.30)*(1-smooth((d-1.245)/.010))*smooth((x-w-.018)/.014)*smooth((h-.030-x)/.014)*(1-smooth((d-1.31)/.01)),b=bonnet(d,x);return [Math.sign(q)*x,b[1]+s-p+.001+l,b[2]];};
 // (columns that follow the edges of the scoop and of the pockets)
 const cols=hi?(()=>{const w=.545,e=[0,w*.5,w-.04,w-.005,w+.035,w+.075,w+.115,.5*(w+1)+.02,.915,.955,1];const r=close?e:e.filter((_,i)=>[0,2,4,7,10].includes(i));return [...r.slice(1).reverse().map(v=>-v),...r];})():range(nx,u=>2*u-1);
 const us=hi?[...new Set([...range(pick(18,9,4,2),u=>u),...(close?[.236,.243,.250,.257,.264,.272,.880,.888,.894,.900,.906]:[.236,.264])])].sort((a,b)=>a-b):range(nd,u=>u);
 const sheet=(lift,c,m,flip)=>grid(g,us.map(u=>cols.map(q=>H(q,u,-lift))),c,m,flip);
 sheet(0,paint,PAINT,true);
 if(hero){sheet(.026,tint(paint,.55),PAINT,false);for(const s of [-1,1])grid(g,us.map(u=>[H(s,u),H(s,u,-.026)]),paint,PAINT,s<0);for(const u of [0,1])grid(g,cols.map(q=>[H(q,u),H(q,u,-.026)]),paint,PAINT,u===1);}
 if(hero)twin(()=>box(.17,.740,.345,.05,.07,.06,...bare));
 hang(ctx,first,[.755,.315]);
 // (the body meets the swung ends of the bonnet)
 grid(g,range(pick(16,10,6,3),u=>{const q=2*u-1,a=Math.abs(q);return [rearEdge(a)+.003,LID+.004].map(d=>bonnet(d,q*half(d),0));}),paint,PAINT,false);
 if(hi)grid(g,range(pick(10,6,4,2),u=>{const q=2*u-1,a=Math.abs(q);return [LID0-.004,frontEdge(a)+.002].map(d=>bonnet(d,q*half(d),0));}),paint,PAINT,false);
 if(hi)twin(()=>line(bonnet,dense([[rearEdge(0)+.001,0],[rearEdge(.5)+.001,half(LID)*.5],[rearEdge(1)+.001,half(LID)],[mix(LID0,LID,.5),half(mix(LID0,LID,.5))],[LID0+.011,half(LID0)],[LID0+.001,half(LID0)*.5],[LID0-.001,0]],.10),.0055,...shut,.003));
 // ---- under it, as the photographs show: a light frame round the bay, the six at the back of it, the radiator bar and two arms before it ----
 if(hero){const b=(...a)=>box(...a,...bare),fr=(a,d,k)=>{const p=bonnet(d,a*half(d));return [p[0]-Math.sign(a)*.045*k,p[1]-.014-.020*k,p[2]];};
  for(const s of [-1,1])grid(g,range(10,u=>{const d=mix(LID0+.004,LID-.055*(1-0)*.1,u);return [fr(s,d,0),fr(s,d,1),[s*(half(d)-.055),.60,dz(d)],[s*(half(d)-.06),.46,dz(d)]];}),...bare,s>0);
  grid(g,range(12,u=>{const q=2*u-1,d=rearEdge(Math.abs(q)),p=bonnet(d,q*half(d));return [[p[0],p[1]-.014,p[2]],[p[0]*.93,p[1]-.032,dz(d-.05)],[p[0]*.90,.70,dz(d-.06)]];}),...bare,true);
  b(0,.60,.99,.70,.05,.56);b(0,.735,.985,.150,.24,.50);loft(0,[[.735,.16,.80,.850],[.755,.19,.80,.868],[1.205,.19,.80,.874],[1.225,.16,.80,.855]],...bare,6,1);
  for(const x of [-.045,.045])for(let j=0;j<7;j++)drum([x,.868,.79+j*.063],'y',[[.011,0],[.011,.009],[.0005,.011]],...bare,7);for(const x of [-.088,.088])b(x,.845,.98,.014,.040,.50);
  b(0,.79,.700,.20,.10,.05);for(let j=0;j<3;j++)drum([-.06+j*.06,.800,.672],'z',[[.022,.02],[.022,-.008],[.0005,-.010]],...bare,10);
  // (on one side two banks of three pipes, on the other the long air box over its trumpets)
  for(const k of [0,1])for(let j=0;j<3;j++)rod([[-.10,.79,.80+k*.24+j*.058],[-.20,.785,.80+k*.24+j*.058],[-.265,.70,.80+k*.24+j*.058]],.021,...bare,8);
  b(-.20,.68,.985,.20,.10,.44);b(.235,.68,.985,.17,.10,.46);rod([[.205,.795,.77],[.205,.795,1.21]],.036,...bare,10);for(let j=0;j<6;j++)b(.275,.755,.79+j*.078,.085,.030,.026);drum([.205,.80,.99],'y',[[.055,-.02],[.055,.030],[.040,.038],[.0005,.040]],...bare,16);b(.13,.77,.99,.05,.025,.07);
  b(0,.56,.47,.34,.24,.05);rod([[-.30,.62,.60],[.30,.62,.60]],.018,...bare,8);for(const x of [-.20,.20])rod([[x,.64,.36],[x,.66,.68]],.020,...bare,8);}
 // ---- the lamps, in rings at the ends of the wings ----
 const eye=[.606,.774,.157],tilt=.36,disc=(r,a,l)=>{const u=r*Math.cos(a),v=r*Math.sin(a)*1.0;return [eye[0]+u,eye[1]+v*Math.cos(tilt)+l*Math.sin(tilt),dz(eye[2]+.18*u+v*Math.sin(tilt)-l*Math.cos(tilt))];};
 twin(()=>grid(g,(!hi?[[.100,-.05],[.100,.012],[.0005,.010]]:[[.112,-.055],[.110,-.006],[.108,.004],[.105,.011],[.101,.014],[.096,.015],[.092,.013],[.089,.008],[.088,-.004],[.082,-.003],[.074,.003],[.060,.007],[.042,.011],[.023,.013],[.0005,.014]]).map(([r,l])=>range(pick(30,20,11,7),u=>disc(r,u*2*Math.PI,l))),...zinc,false));
 if(hi)twin(()=>grid(g,[[.122,-.130],[.116,-.030],[.113,.000],[.107,.004]].map(([r,l])=>range(pick(30,20,11,7),u=>disc(r,u*2*Math.PI,l))),paint,PAINT,false));
 // ---- the nose: one casting, a round bar over an apron with a wide shallow mouth ----
 const nose=[[-.34,-.075],[0,-.105],[.34,-.075],[.55,-.008],[.68,.070],[.742,.165],[.768,.290],[.762,.405]];
 // (a plan path: u 0 the middle, 1 the end; gives the point and the way out of it)
 const along=pts=>{const s=[0];const P=pts.filter(p=>p[0]>=0);for(let i=1;i<P.length;i++)s.push(s[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const M=s.at(-1),fx=flow([[-s[1],-P[1][0]],...P.map((p,i)=>[s[i],p[0]])]),fd=flow([[-s[1],P[1][1]],...P.map((p,i)=>[s[i],p[1]])]),at=u=>[fx(u*M),fd(u*M)];
  return u=>{const p=at(u),a=at(Math.max(-.01,u-.01)),b=at(Math.min(1,u+.01)),l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;let n=[-(b[1]-a[1])/l,(b[0]-a[0])/l];if(u<=0)n=[0,Math.sign(n[1])];return [...p,...n];};};
 const A=along(nose),N=pick(30,18,9,5);
 const ease=u=>1-(1-u)**1.15,bar=(f,y,h,r,end)=>{const m=pick(9,6,4,3);return range(N,u0=>{const u=ease(u0),k=Math.sqrt(Math.max(.02,1-unit((u-end)/(1-end))**2));return range(m,v=>{const a=mix(-Math.PI/2-.35,Math.PI/2+.35,v);return f(u,-.028+r*mix(.55,1,k)*Math.cos(a),y(u)+h*k*Math.sin(a));});});};
 const Nf=(u,o,y)=>{const [x,d,a,b]=A(u);return [Math.max(0,x-a*o),y,dz(d-b*o)];};
 twin(()=>{grid(g,bar(Nf,u=>.620+.022*u*u,.046,.034,.84),...zinc,true);
  // (the apron leans back to its foot and ends in a slant under the wing)
  const ap=(u,v,l=0)=>{const e=mix(1,.735,v**1.1),y=mix(.592,.402,v);return Nf(u*e,-.030-.040*v**1.6-.030*v*smooth((u-.55)/.3)+l,y);};
  grid(g,range(N,u=>range(pick(7,5,3,2),v=>ap(ease(u),v))),...zinc,false);if(hi)grid(g,range(pick(10,6,4,2),u=>[ap(u,1),[ap(u,1)[0]*.8,.415,ap(u,1)[2]+.10]]),...zinc,true);
  // (the mouth: a field of fine mesh in a raised frame)
  const M=(x,y,l)=>ap(x/.995,(.592-y)/.190,l),x1=.515,xb=.490;
  if(!far)grid(g,range(pick(14,8,5,3),u=>[.486,.525,.563].map(y=>M(mix(xb,x1,(y-.486)/.077)*u,y,.005))),[.078,.085,.088],C(.51,.58,.14),true);
  if(hi)rib(gk,M,[[0,.478],[.25,.478],[.470,.480],[.500,.495],[.522,.560],[.522,.566]],.009,.013,...bare,false,3);
  if(hi)rib(gk,M,[[0,.5715],[.25,.5715],[.522,.569]],.007,.012,...bare,false,3);
  if(close){for(let j=0;j<pick(26,13,0,0);j++){const x=.010+.49*(j+.5)/pick(26,13,1,1);line(M,[[x,.487],[x*1.03,.562]],.0026,...dull,.009,true);}for(const y of [.505,.525,.545])line(M,[[0,y],[.25,y],[.497,y]],.0026,...dull,.009,true);
   grid(g,[[0,.566],[.030,.566]].map(([x,y])=>[[x,y],[0,.541]].map(([a,b])=>M(a,b,.014))),...bare,false);}});
 // ---- the cab: bowed screen, round roof, the window of the tail; the glass stands a little proud of the metal ----
 // (the window of the tail has sides of its own: a sliver of glass between its edge and the sail)
 const hind=y=>{let d=back(.55,y);for(let i=0;i<4;i++)d=back(X(d,y),y);return d-.012;},SIDE=[[hind(.992),.992],[3.480,1.030,.10],[3.255,1.080,.07],[3.155,1.170,.05],[3.130,1.262],[hind(1.262),1.262],[hind(1.130),1.130]];
 const SC=[[0,1.284],[.420,1.280,.035],[.578,.982,.060],[0,.964]],RG=[[0,1.268],[.490,1.264,.030],[.521,.994,.025],[0,.984]];
 house(t,{X,foot:FOOT,head:HEAD,front,back,panes:[[[1.905,.980,.02],[2.662,.968,.012],[2.650,1.266,.012],[2.110,1.266,.060]],[[2.680,.968,.012],[2.880,.970,.060],[2.930,1.070,.06],[2.925,1.240,.035],[2.860,1.262,.02],[2.668,1.266,.012]],SIDE],glazed:i=>i>0,
  screen:SC,rear:RG,top:roofY,r:.120,glass:[blue,[K.GLASS,.08,.95,.85]],deep:.030,inset:-.012});
 if(hi)twin(()=>{for(const [f,H0,o] of [[front,SC,-1],[back,RG,1]]){const h=soft(H0,0,pick(6,4,2,0));grid(g,h.map(([x,y])=>[[x,y,dz(f(x,y)+o*.012)],[x+.004*Math.sign(x),y,dz(f(x,y)-o*.002)]]),edge,plastic,false);grid(g,h.map(([x,y])=>[[x,y,dz(f(x,y)+o*.012)],[x+.004*Math.sign(x),y,dz(f(x,y)-o*.002)]]),edge,plastic,true);}
  grid(g,range(pick(9,6,3,2),u=>{const y=mix(.990,1.268,u),d=back(.5,y),x=X(d,y);return [[x-.020,y,dz(back(x-.02,y)+.014)],[x+.006,y,dz(d+.012)],[x+.013,y,dz(d-.022)]];}),edge,plastic,false);
  line((d,y,l)=>[X(d,y)+l,y,dz(d)],[[2.672,.965],[2.660,1.268]],.009,edge,plastic,.006);
  // (the foot of the screen and of the tail's window stand in a low bead)
  rib(gk,(u,v,l)=>{const x=.632*u,d=front(x,FOOT)-.014+v;return [x,bonnet(d,x)[1]+.001+l,dz(d)];},range(pick(18,11,7,4),u=>[u,0]),.014,.014,paint,PAINT,true,3);
  rib(gk,(u,v,l)=>{const x=.540*u,d=back(x,FOOT)+.006+v;return [x,bonnet(d,x)[1]-.002+l,dz(d)];},range(pick(14,9,6,3),u=>[u,0]),.018,.014,paint,PAINT,true,3);
  const crestX=d=>mix(t.B(d).w-shape.shoulderAt(d)[0]+.004,X(d,FOOT)+.004,smooth((3.62-d)/.22));
  // (the crease of the hind wing: from the tail forward, then up behind the quarter window)
  rib(gk,(d,y,l)=>y<.958?[crestX(d),bonnet(d,crestX(d))[1]+l-.001,dz(d)]:[X(d,y)+l,y,dz(d)],[[3.98,.95],[3.80,.95],[3.60,.95],[3.42,.95]],.012,.008,paint,PAINT,true,3);
  rib(gk,(d,y,l)=>[X(d,y)+l,y,dz(d)],[[3.42,.960],[3.28,.966],[3.16,.988],[3.07,1.035],[3.02,1.110],[3.005,1.200],[3.00,1.275]],.013,.009,paint,PAINT,false,3);});
 // ---- the tail: a plated panel with two long lamps, a round bumper whose ends run forward along the wings ----
 const tailPath=[[-.30,4.268],[0,4.272],[.30,4.268],[.48,4.248],[.575,4.205],[.632,4.120],[.668,3.990],[.690,3.840],[.694,3.710]],T=along(tailPath);
 const NR=(u,o,y)=>{const [x,d,a,b]=T(u);return [Math.max(0,x+a*o),y,dz(d+b*o)];};
 twin(()=>{const S=(x,y,l)=>stern(x,y,l);
  grid(g,range(pick(12,7,4,2),u=>[[.880,-.010],[.876,.016],[.852,.020],[.846,.010],[.800,.010],[.716,.010],[.706,.022],[.660,.026],[.645,.010]].filter((_,i)=>hi||i%2===0).map(([y,l])=>S(.562*u,y,l))),...bright,true);
  if(hi)grid(g,range(pick(4,3,2,1),v=>{const y=mix(.655,.872,v);return [S(.562,y,.018),S(.568,y,.002),S(.578,y,-.006)];}),...dark,false);
  // (the plate in the middle; the lamps: rounded bars in a plated surround)
  grid(g,range(pick(6,4,2,1),u=>[[.842,.010],[.838,.019],[.722,.019],[.718,.010]].map(([y,l])=>S(.222*u,y,l))),...bare,false);if(hi)grid(g,[[.842,.010],[.838,.019],[.722,.019],[.718,.010]].map(([y,l])=>[S(.222,y,l),S(.228,y,.008)]),...zinc,true);
  const pill=(x0,x1,y,h,k)=>range(pick(18,12,8,5),u=>{const a=u*2*Math.PI,cx=(x0+x1)/2,w=(x1-x0)/2-h;return [cx+Math.sign(Math.cos(a))*w*(Math.abs(Math.cos(a))>.02?1:0)+h*Math.cos(a)*k,y+h*Math.sin(a)*k];});
  grid(g,[[1.28,.008],[1.20,.026],[1.05,.028]].map(([k,l])=>pill(.246,.548,.768,.024,k).map(([x,y])=>S(x,y,l))),...bright,false);
  plate(ctx,{at:(x,y,l)=>S(x,y,.034+l),out:()=>[0,0,1],outline:pill(.246,.548,.768,.024,1.02).slice(0,-1),c:ruby,m:LIGHT,deep:0,len:.2});if(hi)grid(g,pill(.246,.548,.768,.024,1.04).map(([x,y])=>[S(x,y,.026),S(x,y,.034)]),ruby,LIGHT,false);
  if(hi)for(const y of [.800,.744])line(S,[[.240,y+(y>.77?.022:-.022)],[.556,y+(y>.77?.022:-.022)]],.0045,...bright,.016);
  grid(g,bar(NR,()=>.622,.050,.038,.86),...zinc,false);
  grid(g,range(N,u=>range(pick(5,4,2,1),v=>NR(u*mix(1,.965,v),-.024-.045*v**1.5,mix(.592,.460,v)))),...zinc,true);
  if(hi)rib(gk,(u,y,l)=>NR(u,-.030+l,y),range(pick(24,14,8,4),u=>[u*.96,.555]),.008,.012,...zinc,false,3);});
 // ---- the flank: the door, the vent in the front wing ----
 if(hi)twin(()=>{
  // (a point of the flank that goes on over the round of the shoulder)
  const over=(d,y,l)=>{const {w,yh}=t.B(d),[rx,ry]=shape.shoulderAt(d),top=yh-ry;if(y<=top)return side(d,y,l);const c=Math.max(0,Math.min(1,1-(yh-y)/ry)),s=Math.sqrt(1-c*c),p=side(d,top,0);return [mix(w-rx,p[0],s)+l*s,y+l*c,p[2]];};
  for(const pts of [[[1.700,.930],[1.590,.932],[1.572,.915],[1.580,.700],[1.598,.425]],[[1.598,.425],[2.000,.430],[2.340,.442],[2.470,.480],[2.560,.560],[2.630,.690],[2.672,.820],[2.682,.935]]])line(over,dense(pts,.09),.0050,...shut,.003);
  for(const pts of [[[1.540,.738],[1.220,.734]],[[1.505,.640],[1.165,.626]],[[1.540,.738],[1.505,.640]],[[1.378,.735],[1.332,.636]]])rib(gk,side,dense(pts,.08),.0065,.007,paint,PAINT,false,3);
  // Two shallow paint-coloured recesses follow the rake of the wing.
  // Leave the rounded divider and both lips above the shadowed floor.
  for(const [a,b,c,d] of [[1.183,1.325,1.234,1.369],[1.344,1.497,1.388,1.528]]){
   const point=(u,v,h)=>side(mix(mix(a,b,u),mix(c,d,u),v),
    mix(.634+.012*(a-1.18)/.16,.727,v),h);
   grid(g,range(close?7:4,u=>[0,.17,.55,.86,1].map(v=>point(u,v,.002))),
    tint(paint,.39),C(.32,.38,.50),true);
   grid(g,range(close?7:4,u=>[[.71,.003],[.86,.008],[.94,.011],[1,.006]].map(([v,h])=>point(u,v,h))),paint,PAINT,true);
  }
 });
 // ---- underneath: one flat casting, two pipes that run out under the tail ----
 box(0,.345,1.98,1.24,.040,1.42,...zinc);box(0,.450,.28,.96,.05,.40,...zinc);box(0,.480,3.80,.98,.05,.60,...zinc);box(0,.375,Z,.84,.05,.72,...zinc);box(0,.375,F,.84,.05,.62,...zinc);
 for(const [d,r] of [[F,G.rF],[Z,G.rR]])rod([[-.68,r,d],[.68,r,d]],.026,...zinc,pick(10,8,5,4));
 if(hi){rod([[0,.320,1.20],[0,.320,2.30],[0,.335,Z-.15]],.034,...zinc,8);drum([0,.345,Z],'z',[[.0005,-.16],[.06,-.14],[.110,-.05],[.115,.03],[.08,.10],[.0005,.12]],...zinc,pick(16,12,8,6));
  for(const k of [0,1]){const x=-.13-k*.055;rod([[x-.10,.36,.95],[x,.318,1.45],[x,.318,2.60]],.020,...zinc,7);rod([[x,.400,3.42],[x-.18,.400,4.02],[x-.20,.404,4.20]],.026,...zinc,pick(12,9,6,4));}}
 // ---- one piece of ivory plastic inside: two seats with ribbed backs, the shelf under the long window ----
 {const S0=[lin(ivory),C(.51,.04,0)];box(0,.42,2.20,1.16,.04,1.30,...W0);box(0,.930,3.36,1.06,.035,1.00,...W0);box(0,.79,2.86,.98,.28,.03,...W0);
  grid(g,range(pick(14,8,5,3),u=>{const q=2*u-1,x=.585*q;return [[x,.955,dz(front(x,FOOT)+.030)],[x,.972,dz(1.84)],[x*.98,.972,dz(1.90)],[x*.96,.84,dz(1.93)]];}),...W0,true);
  twin(()=>{grid(g,range(5,u=>{const d=mix(1.86,3.80,u);return [[X(d,.955)-.030,.958,dz(d)],[.50,.84,dz(d)]];}),...W0);
   loft(.285,[[2.02,.40,.44,.56],[2.12,.46,.42,.60],[2.40,.46,.42,.60],[2.46,.42,.44,.56]],...S0,4.5,hi?2:1);});
  // (the backs lean and taper to their heads)
  twin(()=>{const B=(x,y,k)=>[.285+x,y,dz(mix(2.43,2.66,(y-.50)/.70)+k)],w=y=>mix(.225,.165,smooth((y-.85)/.33)),ys=range(pick(9,6,3,2),v=>mix(.50,1.185,v)),top=y=>1-smooth((y-1.10)/.085)*.55;
   grid(g,ys.map(y=>range(pick(8,5,3,2),u=>B(mix(-w(y),w(y),u)*mix(1,.92,1-top(y)),y,.010*(2*u-1)**2))),...S0,true);grid(g,ys.map(y=>range(pick(8,5,3,2),u=>B(mix(-w(y),w(y),u)*mix(1,.92,1-top(y)),y,.085*top(y)))),...S0,false);
   for(const s of [-1,1])grid(g,ys.map(y=>{const q=s*w(y)*mix(1,.92,1-top(y));return [B(q,y,.010),B(q,y,.085*top(y))];}),...S0,s>0);grid(g,range(pick(8,5,3,2),u=>{const y=1.185,q=mix(-w(y),w(y),u)*mix(1,.92,1-top(y));return [B(q,y,.010),B(q,y,.085*top(y))];}),...S0,false);
   if(close)for(let j=0;j<4;j++){const x=-.085+j*.057;rod([[.285+x,.66,mix(2.43,2.66,.16/.70)-.002],[.285+x,1.06,mix(2.43,2.66,.56/.70)-.002]],.010,...S0,5);}});
  const x=-.285,y=.990,d=2.06,a=g.n,q=.145;if(!far){rod([[x,.93,1.88],[x,y,d]],.018,...W0,6);g.tube(range(pick(24,16,10,8),u=>[x+q*Math.cos(u*2*Math.PI),y+q*.88*Math.sin(u*2*Math.PI),dz(d-.34*q*Math.sin(u*2*Math.PI))]),.015,.015,{sides:pick(6,5,4,3),c:W0[0],m:W0[1]});for(const e of [0,Math.PI,1.5*Math.PI])rod([[x,y,d],[x+q*Math.cos(e),y+q*.88*Math.sin(e),d-.34*q*Math.sin(e)]],.013,...W0,4);
   for(let i=a;i<g.n;i++){const k=i*STRIDE;g.v[k+13]=x;g.v[k+14]=y;g.v[k+15]=dz(d);g.v[k+16]=3;}}}
 redlines(ctx,kit,[1.0,1.0],RED);
}});
export const pack={...pack0,openers:()=>({[key]:()=>{}})};
