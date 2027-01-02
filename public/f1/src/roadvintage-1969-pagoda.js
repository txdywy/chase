// Mercedes-Benz 280 SL, the original of 1969 (Hong Kong, 6275), on a body of its own: the two-seater with the hard top whose roof dips between
// two raised edges. Upright lamps with round heads at the ends of a cast nose, a wide low grille with the star in a ring between two bars,
// wings that stand as crests over a bonnet with a bulge, a level waist, thin posts, blue glass, a cast panel with two lamps across the tail.
// Measured by fitting cameras to photographs of the casting; the metal under the bonnet is estimated. No scans, no new marks.
import {tailor,shell,lipOver} from './road100-tailor.js?v=2';
import {mix,unit,smooth} from './road100-trim.js?v=1';
import {flow} from './roadvintage-1970-tools.js?v=1';
import {lin,STRIDE} from './mesh.js?v=5';
import {K} from './car.js?v=7';
import {pressed} from './roadvintage-redline.js?v=1';
import {plate,soft,house,rib,redlines,without,hang,cast,RED} from './roadvintage-1970-kit.js?v=1';
const key='vintage-6275-hk-red',F=.780,WB=2.400,Z=F+WB,L=4.000,LID0=.045,LID=1.395;
const ivory='#e6ddc4',blue=lin('#4f9fc4'),ruby=lin('#a51f2b');
// How far the front lies back beside its middle, seen from above; and the crest of the wings, the middle and the edge of the bonnet.
const bow=flow([[-.25,.014],[0,0],[.25,.014],[.50,.072],[.62,.112],[.72,.145],[.80,.190],[.86,.240]]),crest=flow([[0,.866],[.10,.874],[.30,.888],[.70,.914],[1.35,.940],[1.70,.950],[2.90,.950],[3.20,.928],[3.50,.894],[3.75,.850],[3.88,.802],[3.95,.745],[L,.680]]),
 keel=flow([[0,.800],[.05,.836],[.10,.880],[.16,.908],[.30,.934],[.60,.960],[.90,.972],[1.15,.962],[1.33,.938],[1.40,.926]]),seam=flow([[0,.776],[.10,.784],[.50,.834],[.95,.884],[1.40,.922]]),boot=flow([[3.0,.938],[3.13,.930],[3.50,.888],[3.78,.845],[3.87,.790],[3.93,.720],[L,.655]]);
// (half the width of the bulge at its foot)
const swell=d=>mix(.095,.455,smooth((d-.02)/1.15)**.8),half=d=>mix(.500,.632,unit(d/LID)),FACE=.785;
const shape={...shell,ownDoors:true,front:F,length:L,sill:.445,well:.58,clearance:.03,fairing:.06,crisp:.014,flare:[0,.5,.6],columns:22,eye:.13,sidewall:[.002,.002],
 arches:[[.460,.064,.106,.964],[.437,.056,.043,.922]],stations:()=>[1.725,1.738,3.70,3.80,3.86,3.905,3.94,3.97],
 body:[[0,.850,crest(0),FACE],[.10,.870,crest(.10),.790],[.30,.90,crest(.30),.798],[.70,.90,crest(.70),.815],[1.25,.93,crest(1.25),.848],[1.70,.932,crest(1.70),.856],[2.30,.935,.950,.855],[2.75,.935,crest(2.75),.842],[3.20,.925,crest(3.20),.800],[3.50,.888,crest(3.50),.784],[3.75,.850,crest(3.75),.780],[3.88,.785,crest(3.88),.774],[3.95,.695,crest(3.95),.770],[L,.655,crest(L),.764]],
 nose:[[.52,.030],[.62,.010],[.74,.004],[.84,.016]],tail:[[.48,.020],[.56,.006],[.64,0]],sweep:[.10,.028],
 relief:(a,y,dir)=>dir<0?.10*(.29*a*a+.71*a**6)-bow(a*FACE):0,
 shoulder:[.100,.060],shoulderAt:d=>{const e=1-smooth(d/.55),b=smooth((d-3.55)/.35);return [.100+.030*e-.045*b,.055-.008*e-.018*b];},
 cabin:{a:1.715,b:1.92,c:2.85,d:3.10,base:.70,roof:.56,door:2.40,quarter:2.66,periodSeat:true,open:{opaqueCowl:true},solo:true},seat:2.25,trimming:[ivory,'#cbbf9c',true],
 lid:{start:LID0,end:LID,half,open:.40},
 // the bonnet: a slab with a soft crown that carries the bulge, the crests of the wings beside it; behind the cab the boot between two lower crests
 bonnet(d,x,{yh,w}){
  const c=w-shape.shoulderAt(d)[0],h=half(d);
  if(d<1.62){const s=seam(d),q=unit(x/h),k=smooth((d-LID)/.06);
   const wide=swell(d),base=s+.042*(1-q*q)*(1-.55*unit(d/1.2)),hump=Math.max(0,keel(d)-seam(d)-.042*(1-.55*unit(d/1.2)))*smooth((wide-x)/Math.min(.120,wide*.9));
   const slab=x<h?base+hump:mix(s,yh,smooth((x-h)/Math.max(.02,c-h)));
   return mix(slab,mix(.930+.012*unit(x/.6)**2,yh,smooth((x-h)/Math.max(.02,c-h))),k);}
  const u=smooth((x-c+.075)/.075),m=boot(d)+.010*(1-(x/c)**2);return d<2.9?mix(.930,yh,u):mix(m,yh,u);},
 sideWidth(d,y,{w,top,axles}){return w-.004-.058*smooth((y-.68)/.20)*smooth(d/.5)*(1-smooth((d-2.7)/.5)*.6)+.010*smooth((.70-y)/.20)*(1-smooth((d-3.5)/.4))*smooth(d/.5)-.016*smooth((.49-y)/.05)*.5+lipOver(axles,d,y,top,.012);},
 hem:(d,o)=>Math.max(o,d<.42?mix(.548,.535,d/.42):d>3.40?.492:.445),floor:d=>d<.44||d>3.4?.48:.40};
// ---- the hard top ----
const FOOT=.930,HEAD=1.338,X=(d,y)=>.735-.410*(y-FOOT)-.045*smooth((d-2.55)/.65),front=(x,y)=>mix(1.712,1.934,unit((y-FOOT)/(HEAD-FOOT)))+.055*unit(x/.74)**3+.10*Math.max(0,y-HEAD),
 back=(x,y)=>mix(3.165,2.812,unit((y-FOOT)/(HEAD-FOOT)))+.012*unit(x/.7)**2;
// (the roof: a shallow trough between its two long edges)
const roofY=(x,d)=>{const e=flow([[1.90,1.368],[2.08,1.386],[2.40,1.392],[2.64,1.376],[2.76,1.354],[2.86,1.335]])(d);return e+.012-.024*(1-smooth((x-.385)/.085))-.018*smooth((x-.485)/.06);};
const pack0=tailor(key,{shape,wheel:{...pressed},parts:t=>{
 const {ctx,g,G,kit,hero,close,hi,far,dz,twin,grid,range,pick,bonnet,side,prow,stern,line,rod,box,drum,paint,PAINT,C,tint,dense,LIGHT}=t,bare=[cast,C(.34,.72,.30)],zinc=[lin('#a4a7a6'),C(.36,.80,.26)],dark=[[.030,.034,.037],C(.45,.55,.25)],plastic=C(.50,.03,.27),W0=[lin(ivory),plastic],shut=[tint(paint,.20),C(PAINT[1],.30,PAINT[3])],gk={g,grid,range};
 const loft=(x,rows,c,m,e=3.4,s=1)=>g.loft(rows.map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e})),{seg:pick(16,11,7,5),sub:s,c,m});
 without(ctx,(x,y,d,f)=>f===0&&x<half(.1)+.008&&d<.15&&y>.555);without(ctx,(x,y,d,f)=>f===0&&x<.715&&d>1.74&&d<3.10&&y>.90);
 // ---- the bonnet, with its lip over the grille ----
 const first=g.n,nx=pick(30,20,10,4),lip=(x,q,l=0)=>{const a=bonnet(.0,x);return [a[0],a[1]-.030*q,a[2]-.018*Math.sin(Math.PI*Math.min(1,.5+q*.5))-l];};
 const rows=[...range(pick(3,2,1,1),q=>x=>lip(x,1-q)),...range(pick(44,22,9,4),q=>x=>bonnet(mix(.014,LID-.010,q**1.25),x,.001))],at=i=>{const m=pick(3,2,1,1);return i<=m?0:mix(.014,LID-.010,((i-m-1)/pick(44,22,9,4))**1.25);},wide=i=>half(at(i))-.006;
 const skin=(lift,c,m,flip)=>grid(g,rows.map((f,i)=>range(nx,u=>{const q=2*u-1,a=Math.abs(q),e=Math.min(swell(at(i)),wide(i)*.9),b=e-Math.min(.120,e*.9),p=f(Math.sign(q)*(a<.3?b*a/.3:a<.66?mix(b,e,(a-.3)/.36):mix(e,wide(i),(a-.66)/.34)));return [p[0],p[1]-lift,p[2]];})),c,m,flip);
 skin(0,paint,PAINT,true);
 if(hero){skin(.026,tint(paint,.55),PAINT,false);for(const s of [-1,1])grid(g,rows.map((f,i)=>{const p=f(s*wide(i));return [p,[p[0],p[1]-.026,p[2]]];}),paint,PAINT,s<0);
  for(const f of [rows[0],rows.at(-1)])grid(g,range(nx,u=>{const p=f(mix(-1,1,u)*wide(f===rows[0]?0:rows.length-1));return [p,[p[0],p[1]-.026,p[2]]];}),paint,PAINT,f!==rows[0]);}
 // (the round badge on the tip of its bulge: a ring with three spokes)
 const star=(f,r,c,m,w=.007,l=.010)=>{if(!hi)return;const n=pick(24,16,10,6),at=(a,q,o)=>f(q*Math.cos(a),q*Math.sin(a),o);grid(g,range(n,u=>{const a=u*2*Math.PI;return [[1.10,0],[1.03,l],[.88,l],[.82,.001]].map(([q,o])=>at(a,r*q,o));}),c,m,true);
  for(let k=0;k<3;k++){const a=Math.PI/2+k*2*Math.PI/3,P=(u,v,o)=>f(u*Math.cos(a)-v*Math.sin(a),u*Math.sin(a)+v*Math.cos(a),o);grid(g,range(3,u=>[[-1,.001],[0,l*.9],[1,.001]].map(([v,o])=>P(r*.86*u,v*w*mix(1.5,.6,u),o))),c,m,false);}};
 if(close)star((u,v,l)=>{const p=bonnet(.115+v*.80,u,l);return [p[0],p[1],p[2]-l*.6];},.046,tint(paint,1.25),PAINT,.006,.007);
 hang(ctx,first,[.800,.050]);
 // ---- under it: one rough casting with the long six and the six pipes of its injection (estimated) ----
 if(hero){const b=(...a)=>box(...a,...bare);b(0,.43,.74,1.02,.04,1.26);b(0,.64,.155,.96,.27,.05);for(let j=0;j<7;j++)b(-.33+j*.11,.66,.126,.030,.20,.02);
  grid(g,range(4,u=>[[mix(-.62,.62,u),.915,dz(LID+.004)],[mix(-.58,.58,u),.44,dz(LID-.02)]]),tint(paint,.50),PAINT,true);
  twin(()=>grid(g,range(8,u=>{const d=mix(.07,LID,u),x=half(d)+.002;return [[x,bonnet(d,x)[1]-.012,dz(d)],[x-.03,.60,dz(d)],[x-.04,.43,dz(d)]];}),tint(paint,.50),PAINT,true));
  b(.02,.56,.80,.34,.24,.84);loft(.02,[[.36,.20,.66,.745],[.40,.23,.66,.775],[1.20,.23,.66,.775],[1.24,.20,.66,.745]],...bare,4,2);for(let j=0;j<4;j++)drum([.02,.775,.50+j*.20],'y',[[.018,0],[.018,.010],[.0005,.012]],...bare,9);
  loft(-.33,[[.40,.14,.58,.70],[.44,.17,.57,.72],[1.14,.17,.57,.72],[1.18,.14,.58,.70]],...bare,3,2);for(let j=0;j<6;j++){const d=.46+j*.135;rod([[-.33,.70,d],[-.27,.765,d],[-.17,.770,d],[-.08,.725,d]],.020,...bare,8);rod([[.12,.69,d],[.24,.66,d],[.28,.55,d+.02]],.026,...bare,7);}
  b(.38,.60,.50,.20,.20,.28);drum([.38,.60,.98],'y',[[.085,-.14],[.090,.08],[.070,.10],[.0005,.105]],...bare,18);drum([.02,.62,.27],'z',[[.0005,-.02],[.13,-.015],[.135,.01],[.0005,.02]],...bare,20);}
 // ---- the nose: one cast piece from wing to wing ----
 const R=(x,y,l=0)=>prow(x,y,l),top=x=>mix(.784,.872,smooth((x-.520)/.055))-.10*Math.max(0,1-Math.sqrt(Math.max(0,1-unit((Math.abs(x-.655)-.02)/.14)**2)))*(x>.655?1:0),foot=.535,xs=[...range(pick(9,6,4,2),u=>.505*u),...range(pick(12,7,4,2),u=>mix(.505,.778,u)).slice(1)];
 twin(()=>{
  // (the field between and under the lamps; behind the grille it lies deeper)
  const sink=(x,y)=>-.060*(1-smooth((x-.478)/.030))*smooth((y-.585)/.022);
  grid(g,xs.map(x=>range(pick(12,8,5,3),v=>{const y=mix(foot,x<.506?.796:top(x),v);return R(x,y,.006+sink(x,y));})),...bare,true);
  // the corner runs round to the edge of the wing
  if(hi)grid(g,range(pick(8,5,3,1),v=>{const y=mix(foot,.835,v);return [R(.778,y,.006),side(.012,y,.006),side(.030,y,.004)];}),...bare,false);
  // the lamp: an upright shield with a round head, domed, ribbed lengthways
  const lx=.652,rx=.088,m=pick(28,18,9,4);
  if(!far){
   // Work from the outside of the bezel to the centre, so the cast
   // highlights face forward. Keep the flutes inside the rolled lip.
   const profile=hi?[[1.10,.004],[1.065,.021],[1.01,.031],[.96,.033],[.922,.025],[.867,.024],[.815,.034],[.70,.041],[.52,.046],[.32,.049],[.15,.050],[.001,.0505]]:[[1.1,.004],[1,.032],[.83,.026],[.56,.044],[.001,.05]];
   grid(g,profile.map(([q,l])=>range(2*m,u=>{
    const a=u*2*Math.PI,s=Math.sin(a),c=Math.cos(a),up=s>0;
    const x=rx*c*q*(up?1:1+.05*s),y=Math.sign(s)*Math.abs(s)**(up?.92:.62)*(up?.120:.190)*q;
    const flute=close?.0016*Math.cos(8*Math.PI*x/rx)*(1-smooth((q-.60)/.22)):0;
    return R(lx+x,.752+y,l+flute);
   })),...zinc,false);
  }
  // the grille: a dark mouth with three cast bands in it, the middle one split by a groove, and a lip under it
  grid(g,range(pick(8,5,3,2),u=>[.592,.700,.798].map(y=>R(.492*u,y,-.046))),...dark,true);
  const band=(a,b,l,x1=.492,c=bare)=>grid(g,range(pick(10,6,4,2),u=>{const x=x1*u;return [[a,-.046],[a+.006,l],[b-.006,l],[b,-.046]].map(([y,o])=>R(x,y,o));}),...c,true);
  band(.748,.800,-.016);if(hi){band(.690,.722,-.006);band(.648,.684,-.006);}else band(.648,.722,-.006);
  if(close)for(let j=0;j<pick(20,11,0,0);j++){const x=.12+.365*j/pick(19,10,1,1);for(const [a,b,l] of [[.752,.796,-.015],[.652,.681,-.005]])line(R,[[x,a],[x,b]],.0030,...dark,l,true);}
  if(hi){rib(gk,R,[[0,.592],[.30,.592],[.46,.598],[.492,.620],[.500,.70],[.500,.79]],.011,.018,...bare,false,3);rib(gk,R,[[0,.566],[.35,.566],[.52,.572],[.62,.566]],.008,.014,...bare,false,3);}
  // the bumper: a round bar with a ledge above it, its ends carried back along the wings and tapered
  const M=pick(22,14,8,4),E=[[.556,.004],[.552,.040],[.535,.052],[.528,.078],[.495,.090],[.455,.080],[.428,.048],[.424,.004]],N=pick(8,5,3,2);
  grid(g,[...range(M,u=>{const x=.768*u,dy=-.030*unit(x/.8)**2;return (hi?E:E.filter((_,i)=>i%2===0||i===7)).map(([y,l])=>{const p=R(x,Math.max(y,.50),l);return [x+.012*unit((x-.70)/.1)*(l>.03?1:0),y+dy,p[2]];});}),
   ...range(N,u=>{const d=mix(.050,.320,u),k=Math.sqrt(Math.max(.02,1-u**2.2));return (hi?E:E.filter((_,i)=>i%2===0||i===7)).map(([y,l])=>{const p=side(d,.56,.004+l*.42*k);return [p[0],mix(.492,y,mix(.35,1,k))-.030+.012*u,p[2]];});})],...zinc,false);});
 // (the badge: the star in its ring, before the bands)
 {const c=(u,v,l)=>R(u,.698+v,l+.014),n=pick(26,18,10,6);if(!far)grid(g,[[.094,-.055],[.094,.004],[.086,.012],[.074,.012],[.068,-.004],[.001,-.002]].map(([r,l])=>range(n,u=>c(r*Math.cos(u*2*Math.PI),r*Math.sin(u*2*Math.PI),l))),...bare,false);
  if(hi)for(let k=0;k<3;k++){const a=Math.PI/2+k*2*Math.PI/3;grid(g,range(3,u=>[[-1,-.003],[0,.013],[1,-.003]].map(([v,o])=>{const q=.074*u,w=.013*mix(1,.30,u);return c(q*Math.cos(a)-v*w*Math.sin(a),q*Math.sin(a)+v*w*Math.cos(a),o);})),...bare,true);}}
 // ---- the hard top ----
 house(t,{X,foot:FOOT,head:HEAD,front,back,panes:[[[1.868,.985,.015],[2.618,.985,.012],[2.560,1.312,.012],[2.015,1.312,.030]],[[2.636,.985,.012],[2.965,.985,.030],[2.900,1.110,.05],[2.750,1.275,.10],[2.580,1.312,.03]]],glazed:i=>i===1,
  screen:[[0,1.322],[.505,1.318,.030],[.655,.965,.045],[0,.952]],rear:[[0,1.300],[.425,1.296,.030],[.515,.965,.030],[0,.958]],top:roofY,r:.062,glass:[blue,[K.GLASS,.08,.95,.85]],deep:.030});
 if(hi){rib(gk,(u,v,l)=>{const x=u*.700,y=bonnet(1.69,Math.abs(x))[1];return [x,y+.002+l,dz(front(Math.abs(x),FOOT)-.006+v)];},range(pick(22,13,8,4),u=>[2*u-1,0]),.016,.018,paint,PAINT,true,3);
  rib(gk,(u,v,l)=>{const x=u*.66,d=back(Math.abs(x),FOOT)+.010;return [x,bonnet(d,Math.abs(x))[1]+.001+l,dz(d+v)];},range(pick(22,13,8,4),u=>[2*u-1,0]),.013,.013,paint,PAINT,true,3);
  // (the louvres of the cowl before the screen)
  grid(g,[[1.560,.0],[1.566,.028],[1.620,.030],[1.668,.022]].map(([d,l])=>range(pick(10,6,4,2),u=>bonnet(d,mix(-.300,.300,u),l))),paint,PAINT,true);for(const s of [-1,1])grid(g,[[1.560,0],[1.566,.028],[1.620,.030],[1.668,.022]].map(([d,l])=>[bonnet(d,s*.300,l),bonnet(d,s*.318,0)]),paint,PAINT,s>0);
  // the blue sheet of the rear quarter goes on as a strip along the head of the open window
  twin(()=>{line((d,y,l)=>[X(d,y)+l,y,dz(d)],[[2.628,.98],[2.570,1.310]],.010,lin('#1f5f96'),plastic,-.008);});}
 // ---- the tail: a cast panel with a lamp at either end over a bumper in two halves ----
 twin(()=>{const S=(x,y,l)=>stern(x,y,l);
  grid(g,range(pick(12,7,4,2),u=>[[.648,-.012],[.652,.012],[.640,.018],[.525,.018],[.510,.004]].map(([y,l])=>S(.748*u,y,l))),...bare,true);
  if(hi)grid(g,range(pick(4,3,2,1),v=>{const y=mix(.525,.645,v);return [S(.748,y,.018),side(L-.004,y,.018),side(L-.055,y,.010),side(L-.058,y,-.004)];}),...bare,true);
  plate(ctx,{at:(x,y,l)=>S(x,y,.021+l),out:()=>[0,0,1],outline:soft([[.428,.534],[.742,.534],[.742,.642],[.428,.642]],.010,hi?2:0),c:ruby,m:LIGHT,deep:0,len:.16});
  if(hi)for(const y of [.570,.606])line(S,[[.434,y],[.748,y]],.0035,tint(ruby,.45),LIGHT,.022,true);
  const M=pick(20,13,7,4),E=[[.530,.006],[.526,.085],[.508,.110],[.455,.110],[.425,.085],[.405,.010]],N=pick(7,5,3,2);
  grid(g,[...range(M,u=>{const x=.735*u,k=mix(.50,1,smooth((x-.235)/.07)),dip=.018*(1-smooth((x-.235)/.07));return E.map(([y,l],i)=>S(x,y-(i<3?dip:0),l*k+.010));}),...range(N,u=>{const d=mix(L-.02,L-.20,u),k=Math.sqrt(Math.max(.03,1-u**2.2));return E.map(([y,l])=>{const p=side(d,.52,-.012+l*.16*k);return [p[0],mix(.470,y,mix(.5,1,k)),p[2]];});})],...zinc,true);
  // (the cast floor shows under the wing behind the wheel)
  grid(g,range(3,u=>{const d=mix(3.60,L-.03,u);return [[side(d,.50,-.010)[0],.500,dz(d)],[.770,.425,dz(d)],[.700,.405,dz(d)]];}),...zinc,true);});
 if(close)star((u,v,l)=>bonnet(3.775-v*.9,u,l+.001),.050,tint(paint,1.3),PAINT,.006,.007);
 // ---- the flank: the fold under the crest, two ridges along the sill, the door's gaps and its button ----
 if(hi)twin(()=>{
  // (a point of the flank that goes on over the round of the shoulder)
  const over=(d,y,l)=>{const {w,yh}=t.B(d),[rx,ry]=shape.shoulderAt(d),top=yh-ry;if(y<=top)return side(d,y,l);const c=Math.max(0,Math.min(1,1-(yh-y)/ry)),s=Math.sqrt(1-c*c),p=side(d,top,0);return [mix(w-rx,p[0],s)+l*s,y+l*c,p[2]];};
  const at=(d0,d1,y,n=pick(26,16,9,4))=>range(n,u=>[mix(d0,d1,u),typeof y==='function'?y(mix(d0,d1,u)):y]);
  rib(gk,side,at(.03,3.86,d=>crest(d)-.060-.006*smooth((d-3.5)/.3)),.008,.009,paint,PAINT,false,3);
  for(const y of [.556,.500])rib(gk,side,at(1.262,2.700,y),.0065,.007,paint,PAINT,false,3);
  for(const pts of [[[1.478,.885],[1.474,.700],[1.462,.455]],[[2.655,.935],[2.640,.880],[2.628,.700],[2.600,.455]]])line(over,dense(pts,.10),.0048,...shut,.003);
  drum([side(2.575,.845)[0],.845,2.575],'x',[[.021,-.01],[.021,.010],[.015,.016],[.0005,.017]],paint,PAINT,pick(14,10,6,4));line(side,[[2.20,.852],[2.555,.846]],.0055,paint,PAINT,.005);});
 // ---- underneath: the cast floor comes out below the doors ----
 twin(()=>{grid(g,range(pick(6,4,2,1),u=>{const d=mix(1.225,2.735,u);return [[.845,.452],[.818,.440],[.812,.312],[.800,.298],[0,.298]].map(([x,y])=>[x,y,dz(d)]);}),...zinc,true);for(const [d,s] of [[1.225,true],[2.735,false]])grid(g,[[.818,.440],[.812,.300]].map(([x,y])=>[[x,y,dz(d)],[0,y,dz(d)]]),...zinc,s);});
 box(0,.475,.42,1.20,.04,.54,...zinc);box(0,.430,3.72,1.36,.04,.46,...zinc);box(0,.415,.22,.23,.05,.06,...zinc);
 for(const [d,r] of [[F,G.rF],[Z,G.rR]]){rod([[-.74,r,d],[.74,r,d]],.026,...zinc,pick(10,8,5,4));box(0,.44,d,.86,.06,.90,...zinc);}
 if(hi){rod([[0,.285,1.30],[0,.290,2.0],[0,.335,Z-.15]],.045,...zinc,8);drum([0,.345,Z],'z',[[.0005,-.16],[.06,-.14],[.110,-.05],[.115,.03],[.08,.10],[.0005,.12]],...zinc,pick(16,12,8,6));rod([[-.20,.36,.70],[-.22,.285,1.30],[-.22,.285,2.60],[-.34,.36,3.10],[-.36,.385,3.62]],.024,...zinc,7);loft(-.36,[[3.58,.10,.34,.42],[3.62,.13,.33,.43],[3.90,.13,.33,.43],[3.93,.08,.35,.41]],...zinc,2.6);rod([[-.36,.385,3.93],[-.36,.385,4.03]],.022,...zinc,7);}
 // ---- one piece of ivory plastic inside: a bench with two ribbed seats, the dash, the wheel ----
 {const T=[lin(ivory),C(.51,.04,0)];box(0,.46,2.35,1.14,.04,1.40,...W0);box(0,.915,2.98,1.24,.04,.28,...W0);
  loft(0,[[1.78,1.32,.80,.930],[1.81,1.36,.80,.968],[1.88,1.38,.80,.975],[1.94,1.34,.82,.930]],...T,5,hi?2:1);
  twin(()=>{grid(g,range(4,u=>{const d=mix(1.80,3.0,u);return [[.700-.03*smooth((d-2.55)/.65),.975,dz(d)],[.66,.80,dz(d)]];}),...W0);
   loft(.315,[[2.10,.48,.46,.58],[2.20,.54,.44,.62],[2.48,.54,.44,.615],[2.54,.50,.46,.58]],...T,5,hi?2:1);loft(.315,[[2.48,.50,.58,1.050],[2.54,.55,.52,1.095],[2.64,.55,.52,1.100],[2.70,.50,.60,1.06]],...T,7,hi?2:1);
   if(close)for(let j=0;j<5;j++)rod([[.175+j*.07,.70,2.498],[.175+j*.07,1.05,2.535]],.010,...T,5);});
  const x=-.315,y=.975,d=2.03,a=g.n,q=.150;if(!far){rod([[x,.93,1.88],[x,y,d]],.018,...W0,6);g.tube(range(pick(24,16,10,8),u=>[x+q*Math.cos(u*2*Math.PI),y+q*.88*Math.sin(u*2*Math.PI),dz(d-.34*q*Math.sin(u*2*Math.PI))]),.013,.013,{sides:pick(6,5,4,3),c:W0[0],m:W0[1]});for(const e of [0,Math.PI,1.5*Math.PI])rod([[x,y,d],[x+q*Math.cos(e),y+q*.88*Math.sin(e),d-.34*q*Math.sin(e)]],.012,...W0,4);
   for(let i=a;i<g.n;i++){const k=i*STRIDE;g.v[k+13]=x;g.v[k+14]=y;g.v[k+15]=dz(d);g.v[k+16]=3;}}}
 redlines(ctx,kit,[1.0,1.0],RED);
}});
export const pack={...pack0,openers:()=>({[key]:()=>{}})};
