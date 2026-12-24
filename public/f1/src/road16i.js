// The slammed milk van of the 2016 Red Line Club releases: a van of the forties with a chopped top, wheels in swollen
// arches, a drag car's wing on its roof and parachutes on its tail. From photographs of the casting; no scans,
// third-party meshes or badges, and the dairy named on it is invented.
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=3';
import {range,undress,bent,facing,rounded,holed} from './road21forms.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;

// Distances run back from the nose. Axles; the tail; the crease along the flank; the hinge of the tail door [height, distance].
const AXLE=.590,REAR=3.650,END=4.720,CREASE=.900,PIN=[1.352,4.700];
// The arches: the ridge of the swelling, and the edge of its opening, point for point.
const FRONT=[
 [[.045,.160],[.075,.360],[.165,.580],[.330,.755],[.560,.845],[.790,.815],[1.000,.690],[1.170,.500],[1.300,.310],[1.400,.150]],
 [[.215,.150],[.222,.290],[.280,.440],[.400,.570],[.575,.628],[.750,.598],[.880,.490],[.975,.350],[1.035,.230],[1.080,.150]]];
const AFT=[
 [[3.060,.150],[3.105,.340],[3.180,.560],[3.310,.760],[3.480,.890],[3.670,.945],[3.880,.900],[4.050,.785],[4.170,.610],[4.225,.400],[4.235,.150]],
 [[3.165,.150],[3.190,.340],[3.240,.530],[3.340,.710],[3.480,.835],[3.655,.882],[3.840,.840],[3.985,.730],[4.085,.570],[4.125,.390],[4.130,.150]]];
const along=(l,d)=>{if(d<=l[0][0])return l[0][1];for(let i=1;i<l.length;i++)if(d<=l[i][0]){const t=(d-l[i-1][0])/(l[i][0]-l[i-1][0]);return mix(l[i-1][1],l[i][1],t);}return l.at(-1)[1];};
// The roof along its middle; the bonnet along its middle, its half width.
const ROOF=[[1.470,1.302],[1.490,1.330],[1.530,1.354],[1.600,1.374],[1.720,1.387],[2.200,1.408],[3.200,1.440],[4.720,1.475]];
const HOOD=[[.100,.690],[.150,.765],[.220,.830],[.320,.893],[.450,.946],[.620,.995],[.850,1.040],[1.100,1.074],[1.460,1.100]];
const WIDE=[[.100,.640],[.300,.700],[.600,.748],[1.000,.790],[1.460,.824],[2.000,.846],[4.200,.846],[4.720,.822]];

export const SHAPES16I={
 dairy:{
  // (the skin of the shared body is dropped again in features16i: every panel of this one is its own)
  front:AXLE,length:END,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.24,
  shoulder:[.050,.045],sill:.300,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.05,.2,0,1],[.05,.2,0,1]],
  body:[[0,.900,.890,.800],[1.40,1.000,.990,.840],[2.80,1.000,.990,.840],[END,1.000,.990,.840]],
  nose:[[.60,.01],[.80,0],[.95,.004]],tail:[[.52,.01],[.75,0],[.95,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[1.300,.70],top:[1.470,.68,1.290],bow:0,bare:true},a:1.300,b:1.480,c:2.200,d:2.300,base:.780,roof:.690,door:1.50,quarter:2.20,frit:.5},
  seat:1.98,trimming:['#25272b','#1b1d20'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,.300),floor:()=>.300,
 },
};
export const WHEELS16I={
 // five plated spokes that spread towards the rim, a red line on the sidewall
 dairy:{count:5,width:.0300,lip:.022,twist:0,dish:.034,hub:true,polished:true,taper:[.85,.95,1.20,1.65],caliper:'#1c1d20',cap:'#d9dcdf'},
};

export function features16i(kit){
 const {C,GLASS,LIGHT,LENS,METAL,glass,enamel,tint,grid}=kit;
 const {shop,letters,stud,spin,turned}=clubTools(kit),{hoop}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.55,.03,.05),plated=C(.13,.92,.50),brushed=C(.30,.80,.35),deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026];
 const amber=[.95,.30,.02],clear=[.82,.84,.86],scarlet=[.62,.014,.012],leather=[.040,.042,.050],bright=[[.78,.78,.79],plated],deck=[[.66,.67,.69],brushed];
 return {
 dairy(ctx){
  const {g,G,hero,close,hi,far,paint,PAINT,dz,twin}=ctx,{rod,box,drum}=shop(ctx),P=[paint,PAINT],shade=tint(paint,.30),face=facing(g,grid);
  undress(g);
  const F=[0,0,-1],O=[1,0,0],I=[-1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0],z=p=>[p[0],p[1],dz(p[2])],pick=(a,b,c,d)=>hero?a:close?b:hi?c:d;
  const form=(x,rows,c,m,{e=4,seg=16,sub=hero?2:1}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?10:5,sub,c,m});
  const crate=([x0,x1,y0,y1,d0,d1],c,m,r=.014)=>{const cx=(x0+x1)/2,w=x1-x0;if(!hi)return g.box(cx,(y0+y1)/2,dz((d0+d1)/2),w,y1-y0,d1-d0,c,m);form(cx,[[d0,w-r*2,y0+r,y1-r],[d0+r,w,y0,y1],[d1-r,w,y0,y1],[d1,w-r*2,y0+r,y1-r]],c,m,{e:12,seg:16,sub:1});};
  const R=pick(7,5,4,4);
  // A strip of bright moulding along a line on some surface at(u, v, lift).
  const bead=(at,pts,w,h,c,m,n)=>{
   const L=[[-1,0],[-.55,h],[.55,h],[1,0]];
   face(L.map(([k,l])=>pts.map((p,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return at(p[0]-(b[1]-a[1])/s*w*k,p[1]+(b[0]-a[0])/s*w*k,l+.0015);})),c,m,n);
  };


  const black=[ink,gloss],cream=[.72,.70,.63],tile=C(.30,.03,.40),wood=[.36,.19,.075];
  const rail=d=>along(ROOF,d),wide=d=>along(WIDE,d),brow=d=>mix(1.288,1.388,unit((d-1.47)/3.25)),head=d=>mix(.690,.722,unit((d-1.47)/1.2));

  // ==== underside ====
  crate([-.54,.54,.150,.560,.980,3.130],...black);crate([-.70,.70,.170,.460,4.180,END-.03],...black);crate([-.40,.40,.160,.330,.200,.980],...black);
  rod([[-.80,G.rF,AXLE],[.80,G.rF,AXLE]],.040,kit.grey,METAL,pick(12,8,5,4));rod([[-.76,G.rR,REAR],[.76,G.rR,REAR]],.060,coal,gloss,pick(12,8,5,4));
  if(close)g.lathe([0,G.rR,dz(REAR)],[[.05,-.21],[.15,-.12],[.185,0],[.15,.12],[.05,.21]],{segs:18,c:coal,m:gloss});

  // ==== bonnet: one crowned skin from the top of the grille to the screen, its sides down into the wings ====
  const bow=(x,d)=>.120*(x/.58)**2*(1-smooth(d/.75));
  const hood=(d,k,l=0)=>{const w=wide(d)+l,top=along(HOOD,d),low=mix(.420,CREASE,smooth((d-.35)/.65)),r=mix(.150,.125,unit(d/1.4)),a=w-r,b=r*Math.PI/2,c=Math.max(.02,top-.045-r-low),s=k*(a+b+c);let x,y;
   if(s<=a){x=s;y=top+l-.045*(s/a)**2;}else if(s<a+b){const q=(s-a)/r;x=w-r+r*Math.sin(q);y=top-.045-r+(r+l)*Math.cos(q);}else{x=w;y=top-.045-r-(s-a-b);}
   return z([x,y,d+bow(x,d)]);};
  const HD=[.100,.125,.160,.210,.280,.370,.480,.620,.780,.960,1.140,1.320,1.470].filter((d,i)=>hero||(close?i!==1:i%2===0||i===11));
  // (x, y) on the front below it
  const face0=(x,y,l=0)=>z([x,y,mix(.010,.100,unit((y-.130)/.56))+bow(x,.1)-l]);
  twin(()=>{
   // (the front below it is the same skin, drawn from the sill up)
   const K=pick(26,16,10,6),top=range(K,k=>hood(.100,k)),M=pick(6,4,2,1);
   const chin=range(M,t=>top.map(([x,y])=>{const v=mix(.130,y,t),q=face0(x,v)[2];return [x,v,mix(q,dz(.100+bow(x,.1)),unit((v-.42)/(y-.42+1e-6))**2)];})).slice(0,-1);
   grid(g,[...chin,...HD.map(d=>range(K,k=>hood(d,k)))],...P,true);
   if(close){
    // the lid's shut line, the fold down its middle
    face([-.0045,.0045].map(o=>range(26,t=>{const q=t*1.06,[d,k]=q<.80?[mix(1.300,.330,q/.80),.735]:[.330,mix(.735,0,unit((q-.80)/.26))];return hood(d+(q<.80?0:o),k+(q<.80?o*.8:0),.0045);})),deep,satin,U);
    face([-.0045,.0045].map(o=>range(12,t=>hood(1.300+o,.735*t,.0045))),deep,satin,U);
   }
  });

  // ==== grille: a tapered mouth of six upright bars under a plated peak; a lamp and an amber one either side ====
  {const wG=y=>mix(.150,.178,unit((y-.15)/.55));
   twin(()=>{face([.150,.42,.700].map(y=>[0,.5,1].map(t=>face0(wG(y)*t,y,.004))),deep,satin,F);
    if(hi)face([[0,.004],[.006,.026],[.020,.026],[.028,.002]].map(([o,l])=>[.145,.3,.5,.705].map(y=>face0(wG(y)+o,y,l))),...bright,[.2,0,-1]);
    spinLamp(.415,.410);});
   for(let j=0,n=pick(7,7,4,3);j<n;j++){const t=j/(n-1)*2-1;face([[-.011,.006],[-.007,.030],[.007,.030],[.011,.006]].map(([o,l])=>[.155,.42,.695].map(y=>face0(t*(wG(y)-.018)+o,y,l))),...bright,F);}
   form(0,[[.018,.30,.700,.722],[.030,.37,.692,.748],[.110,.40,.700,.790],[.230,.36,.790,.846],[.250,.32,.800,.846]],...bright,{e:5,seg:22});
   if(hi)crate([-.360,.360,.105,.145,-.004,.060],...bright);
   if(close){face([[.108],[.142]].map(([y])=>[-.1,.1].map(x=>z([x,y,-.006]))),...black,F);}
  }
  function spinLamp(x,y){if(!hi){face([y-.07,y+.07].map(v=>[x-.07,x+.07].map(u=>face0(u,v,.012))),clear,LENS,F);return;}
   const o=turned(face0(x,y),[.18,.12,-1]);spin(g,o,[[.0005,-.10],[.086,-.080],[.096,.010],[.092,.030],[.080,.034],[.074,.022]],pick(28,18,9,6),...bright);spin(g,o,[[.078,.022],[.046,.044],[.0005,.052]],pick(24,16,8,6),clear,LENS);
   const q=turned(face0(x+.010,y-.165),[.18,0,-1]);spin(g,q,[[.034,-.02],[.034,.012],[.027,.016]],pick(16,10,6,5),...bright);spin(g,q,[[.028,.012],[.016,.026],[.0005,.030]],pick(14,10,6,5),amber,LENS);}

  // k runs round a wing from its inner foot over the ridge to its outer lip; the section is part of an ellipse
  const wing=([C,E],[x0,xm,x1],K,lip)=>{
   const L=C.length-1,m=pick(3,2,1,1),S=range(L*m,t=>t*L);
   const at=(s,k)=>{
    const i=Math.min(L-1,Math.floor(s)),t=s-i,q=l=>{const [a,b,c,d]=[l[Math.max(0,i-1)],l[i],l[i+1],l[Math.min(L,i+2)]];return [0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t**3));},c=q(C),e=q(E);
    const a=k*Math.PI/2,h=Math.abs(Math.cos(a))**.80,x=k<0?mix(xm,x0,Math.abs(Math.sin(a))**.9):mix(xm,x1,Math.sin(a)**.9);
    return z([x,mix(e[1],c[1],h),mix(e[0],c[0],h)]);
   };
   const N=range(K,t=>mix(-1,1,t)),rows=S.map(s=>N.map(k=>at(s,k)));
   grid(g,rows,...P,true);
   // the lip rolled under, the dark inside of the opening
   face(S.map(s=>{const p=at(s,1),q=at(s,.8),n=Math.hypot(p[1]-q[1],p[2]-q[2])||1;return [p,[p[0]-.030,p[1]+.004,p[2]],[x0,p[1]+.004,p[2]]];}),ink,satin,D);
   if(close&&lip)face([[0,.001],[.006,.008],[.020,.008],[.026,.001]].map(([o,l])=>S.map(s=>{const p=at(s,1),q=at(s,.7),n=Math.hypot(p[1]-q[1],p[2]-q[2])||1;return [p[0]+l,p[1]+(q[1]-p[1])/n*o,p[2]+(q[2]-p[2])/n*o];})),...(lip===true?P:lip),O);
   for(const i of [0,L]){const c=z([(x0+x1)/2,(C[i][1]+E[i][1])/2,(C[i][0]+E[i][0])/2]);face([N.map(k=>at(i,k)),N.map(()=>c)],...P,i?B:F);}
   return at;
  };
  // ==== arches: the front ones black over the wheel and drawn out far behind it, the rear ones in the body's colour ====
  const hem=d=>{for(const [,E] of [FRONT,AFT])if(d>E[0][0]&&d<E.at(-1)[0])return Math.max(.170,along(E,d)+.012);return .170;};
  const flank=(d,y,l=0)=>z([wide(d)-.020*smooth((CREASE-y)/.70)-.004-.026*(1-smooth((d-.96)/.12))+l,y,d]);
  twin(()=>{
   {const front=wing(FRONT,[.560,.800,.968],pick(22,14,8,5),black);
    // the black that follows the arch back to the door
    if(hi)face(range(pick(9,6,3,2),t=>mix(.10,.995,t)).map(k=>range(pick(40,24,12,8),t=>{const p=front(t*(FRONT[0].length-1),k),c=z([0,.42,.70]),v=[0,p[1]-c[1],p[2]-c[2]],n=Math.hypot(...v)||1;return [p[0]+.004*(k>.4?1:.4),p[1]+v[1]/n*.004,p[2]+v[2]/n*.004];})),...black,[1,.6,0]);}
   wing(AFT,[.700,.858,.972],pick(22,14,8,5),true);
   // the flank below the crease, cut away over the wheels
   const D=[...range(pick(4,3,2,1),t=>mix(.700,1.45,t)),...range(pick(6,4,2,2),t=>mix(1.60,3.05,t)),...range(pick(16,10,6,4),t=>mix(3.150,4.145,t)),...range(pick(3,2,1,1),t=>mix(4.25,END,t))];
   face(range(pick(5,3,2,1),t=>t).map(t=>D.map(d=>flank(d,mix(CREASE-.012,Math.min(CREASE-.02,hem(d)),t)))),...P,O);
   face([[CREASE+.004,-.010],[CREASE-.006,-.014],[CREASE-.030,.002]].map(([y,l])=>[1.10,1.5,2.5,3.4,4.0,END].map(d=>flank(d,y,l+.001))),...black,O);
   // sill in black below, a plated zoomie box ahead of the rear wheel
   crate([.700,.835,.115,.175,1.10,3.13],...black);
   if(hi){form(.880,[[2.420,.05,.095,.150],[2.450,.13,.060,.180],[3.050,.13,.060,.180],[3.080,.10,.070,.170]],...bright,{e:5,seg:18});
    if(close)for(let j=0;j<6;j++)drum([.945,.120,2.520+j*.092],'x',[[.0005,-.010],[.024,-.010],[.026,.012],[.034,.014],[.034,-.004]],...bright,12);
    if(close)for(let j=0;j<6;j++)drum([.945,.120,2.520+j*.092],'x',[[.024,.004],[.0005,.004]],deep,satin,10);}
  });

  // ==== the box above the crease: sides that lean in, round shoulders, a chopped screen ====
  const side=(d,y,l=0)=>z([mix(wide(d)-.016,head(d),unit((y-CREASE)/(brow(d)-CREASE)))+l,y,d]),nose=v=>mix(1.215,1.470,unit((v-CREASE)/.39)),r0=.055;
  const wall=(u,v,l=0)=>side(mix(nose(v)+r0,2.500,u),v,l),screen=(x,v,l=0)=>{const w=side(nose(v)+r0,v)[0]-r0;return z([x*w,v,nose(v)+.040*x*x-l*.7]).map((q,i)=>i===1?q+l*.6:q);};
  const TOPV=1.289,pane=[.030,.700,1.045,1.225],shield=[-.930,.930,1.105,1.262],rim=pick(8,6,2,1);
  twin(()=>{
   if(hi){
    const cut=holed((u,v,l)=>wall(u,v,l),[0,1,CREASE,TOPV],pane,.075,rim);face(cut,...P,O);
    face(range(pick(8,6,3,1),t=>mix(pane[0]-.01,pane[1]+.01,t)).map(u=>range(3,t=>mix(pane[2]-.01,pane[3]+.01,t)).map(v=>wall(u,v,-.014))),glass,GLASS,O);
    if(close){const l=(o,q)=>{const p=rounded([pane[0]-o*.8,pane[1]+o*.8,pane[2]-o,pane[3]+o],.075+o*.4,rim);return [...p,p[0]].map(([u,v])=>wall(u,v,q));};face([l(.014,.001),l(.011,.007),l(.002,.007),l(-.001,-.004)],...bright,O);}
   }else{face([0,1].map(u=>[CREASE,TOPV].map(v=>wall(u,v))),...P,O);face([pane[0],pane[1]].map(u=>[pane[2],pane[3]].map(v=>wall(u,v,.006))),glass,GLASS,O);}
   // between that panel and the shoulder, and the blind side behind it
   face(range(4,t=>mix(nose(TOPV)+r0,2.500,t)).map(d=>[TOPV,brow(d)].map(y=>side(d,y))),...P,O);
   face(range(pick(8,5,3,2),t=>mix(2.500,END,t)).map(d=>range(pick(4,2,1,1),t=>side(d,mix(CREASE,brow(d),t)))),...P,O);
   // the post at the corner of the screen
   face(range(pick(5,3,2,1),t=>t*Math.PI/2).map(a=>[CREASE,1.0,1.1,1.2,TOPV].map(v=>{const p=screen(1,v),q=wall(0,v);return [p[0]+(q[0]-p[0])*Math.sin(a),v,q[2]-(q[2]-p[2])*Math.cos(a)];})),...P,[1,0,-1]);
   // the roof, its front edge rolled over
   const roof=(d,k)=>{const w=head(d),t=rail(d),b=brow(d),r=.095,a=w-r;return k<=.7?z([a*k/.7,t-.018*(k/.7)**2,d]):(q=>z([a+r*Math.sin(q),b+(t-.018-b)*Math.cos(q),d]))((k-.7)/.3*Math.PI/2);};
   const RD=[1.470,1.478,1.490,1.510,1.540,1.590,1.660,1.80,2.2,2.7,3.2,3.7,4.2,END].filter((_,i)=>close||hi&&i%2===0||i===0||i===2||i===13);
   face(RD.map(d=>range(pick(16,10,7,4),k=>roof(d+(d<1.6?.040*(k*.98)**2:0),k))),...P,[.1,1,0]);
  });
  face(range(pick(10,6,3,2),t=>mix(-1,1,t)).map(x=>[TOPV-.004,TOPV+.004].map(v=>screen(x,v))),...P,F);
  if(hi){face(holed(screen,[-1,1,1.000,TOPV],shield,.045,rim),...P,[0,.4,-1]);
   face(range(pick(10,8,4,1),t=>mix(shield[0]-.01,shield[1]+.01,t)).map(x=>range(3,t=>mix(shield[2]-.008,shield[3]+.008,t)).map(v=>screen(x,v,-.014))),glass,GLASS,[0,.4,-1]);
   if(close){const l=(o,q)=>{const p=rounded([shield[0]-o,shield[1]+o,shield[2]-o,shield[3]+o],.045+o*.4,rim);return [...p,p[0]].map(([u,v])=>screen(u,v,q));};face([l(.013,.001),l(.010,.007),l(.002,.007),l(-.001,-.004)],...bright,[0,.4,-1]);}
  }else{face([-1,1].map(x=>[1.0,TOPV].map(v=>screen(x,v))),...P,[0,.4,-1]);face([shield[0],shield[1]].map(x=>[shield[2],shield[3]].map(v=>screen(x,v,.006))),glass,GLASS,[0,.4,-1]);}

  // ==== shut lines and handle of the door, a drip rail ====
  if(close)twin(()=>{
   const cut=(f,pts,w=.0045)=>face([-w,w].map(o=>pts.map((p,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return f(p[0]-(b[1]-a[1])/s*o,p[1]+(b[0]-a[0])/s*o,.0022);})),deep,satin,O);
   cut(flank,[[1.480,.866],[1.480,.250],[1.510,.220],[2.270,.220],[2.300,.250],[2.300,.866]]);cut(side,[[1.480,.910],[1.480,1.020]]);cut(side,[[2.300,.910],[2.300,1.290]]);
   form(flank(2.2,.820,.016)[0],[[2.080,.010,.812,.824],[2.110,.028,.802,.832],[2.210,.028,.802,.832],[2.240,.010,.812,.824]],...bright,{e:2.4,seg:12});
   rod(range(20,t=>{const d=mix(1.54,3.95,t),p=side(d,brow(d));return [p[0]+.002,p[1],d];}),.008,...P,6);
  });

  // ==== wing on the tail of the roof: a shallow tray that climbs behind the body, its sides standing up ====
  {const L=[[3.930,1.462,1.462,1.440],[4.080,1.500,1.478,1.440],[4.320,1.560,1.510,1.425],[4.560,1.622,1.560,1.420],[END,1.655,1.600,1.420],[4.860,1.680,1.632,1.520],[4.950,1.697,1.655,1.612],[4.965,1.700,1.672,1.672]],w=d=>mix(.722,.752,unit((d-3.93)/.5));
   twin(()=>{
    face(L.map(([d,t,f,b])=>[[w(d),b],[w(d)+.006,mix(b,t,.6)],[w(d)-.004,t-.004],[w(d)-.030,t],[w(d)-.052,t-.012],[w(d)-.075,f],[0,f+.004]].map(([x,y])=>z([x,y,d]))),...P,[.3,1,0]);
    face(L.map(([d,t,f,b])=>[0,w(d)].map(x=>z([x,b,d]))),...P,[0,-1,.2]);
    {const [d,t,f,b]=L.at(-1);face([[w(d),b],[w(d)-.03,t],[w(d)-.075,f],[0,f]].map(([x,y])=>[z([x,y,d]),z([x,b,d])]),...P,B);}
   });}

  // ==== tail: a flat back with a door in it; the door is drawn after `mark` ====
  const edge=v=>v<CREASE?flank(END,v)[0]:side(END,v)[0],tail=(u,v,l=0)=>z([u*edge(v),v,END+l]);
  const gate=[-.600,.600,.760,1.325];
  face(holed(tail,[-1,1,.170,brow(END)],gate,.040,rim),...P,B);
  twin(()=>face(range(8,k=>{const a=(1-k)*Math.PI/2,w=head(END);return [w-.095*(1-Math.sin(a)),brow(END)+(rail(END)-.018-brow(END))*Math.cos(a)];}).concat([[0,rail(END)]]).map(([x,y])=>[z([x,y,END]),z([x,brow(END),END])]),...P,B));
  if(hi)twin(()=>{for(const x of [.560,.660])face([.500,.545].map(y=>[x-.042,x+.042].map(u=>z([u,y,END+.006]))),scarlet,LIGHT,B);
   face([[.488,.002],[.494,.012],[.500,.012]].map(([y,l])=>[.505,.715].map(u=>z([u,y,END+l]))),...bright,B);
   // twin parachutes in plated cans, the lines to them
   drum([.130,.610,END],'z',[[.0005,-.02],[.040,-.02],[.044,.030],[.104,.050],[.112,.070],[.112,.200],[.104,.214],[.090,.218],[.084,.205]],...bright,pick(28,18,9,6));
   drum([.130,.610,END],'z',[[.086,.205],[.050,.232],[.0005,.240]],[.030,.032,.036],hide,pick(20,14,8,6));
   if(close){for(const a of [0,1,2,3])rod([[.130+.080*Math.cos(a*Math.PI/2+.8),.610+.080*Math.sin(a*Math.PI/2+.8),END+.216],[.130,.610,END+.246]],.006,...bright,5);rod([[.180,.520,END+.10],[.230,.430,END+.05],[.250,.300,END+.01]],.010,ink,satin,6);}
   // the bar below, its two wheels
   rod([[.300,.250,END-.10],[.300,.190,END+.08],[.300,.110,END+.150]],.018,...bright,8);drum([.300,.075,END+.160],'x',[[.0005,-.022],[.050,-.022],[.056,-.014],[.056,.014],[.050,.022],[.0005,.022]],ink,satin,pick(18,12,7,5));
  });
  // a low rib pressed across the panel below
  twin(()=>face([[.318,.001],[.326,.007],[.366,.007],[.374,.001]].map(([y,l])=>[0,.25,.50].map(x=>z([x,y,END+l]))),...P,B));
  if(hi)crate([-.420,.420,.225,.300,END-.02,END+.060],...bright);
  if(close){crate([-.150,.150,.400,.480,END,END+.012],...black);letters(g,(u,v,l)=>z([u,.440+v,END+.012+l]),'2 PINTS',0,0,.230,.046,[.86,.82,.60],enamel,{lift:.002,pen:.20,gap:1.35});}

  // ==== inside: two seats, a wall behind them, then the dairy's round ====
  if(hi){
   const F0=.620,D1=2.420,D2=END-.030;
   twin(()=>{face([1.35,D1].map(d=>[0,.80].map(x=>z([x,.440,d]))),coal,hide,U);face([.44,1.350].map(y=>[0,mix(.80,.70,(y-.44)/.9)].map(x=>z([x,y,D1]))),leather,hide,F);
    face([.44,CREASE,1.030].map(y=>[1.32,1.8,D1].map(d=>z([(y<=CREASE?wide(d):side(d,y)[0])-.040,y,d]))),leather,hide,I);
    face([[.44,1.520],[.96,1.520],[1.060,1.490],[1.082,1.420],[1.075,1.300]].map(([y,d])=>[0,.3,.70].map(x=>z([x,y,d]))),ink,hide,[0,.5,1]);
    form(.335,[[1.830,.44,.52,.68],[1.860,.50,.50,.73],[2.170,.50,.50,.72],[2.200,.46,.52,.69]],leather,hide,{e:4,seg:16});form(.335,[[2.140,.42,.66,1.15],[2.165,.48,.64,1.21],[2.230,.48,.64,1.22],[2.255,.42,.66,1.18]],leather,hide,{e:4,seg:16});
    // the load bay: tiled below, plain above, planks on the floor, boxes over the wheels
    const W=(y,d)=>(y<=CREASE?wide(d)-.06:side(d,Math.min(y,brow(d)))[0]-.045);
    face([F0,.68,CREASE].map(y=>range(pick(8,5,2,1),t=>{const d=mix(D1+.02,D2,t);return z([W(y,d),y,d]);})),cream,tile,I);face([CREASE,1.1,1.36].map(y=>range(pick(8,5,2,1),t=>{const d=mix(D1+.02,D2,t);return z([W(y,d),Math.min(y,brow(d)),d]);})),[.62,.68,.68],tile,I);
    face([D1+.02,3.2,D2].map(d=>[0,.4,.70].map(x=>z([x,rail(d)-.045-.02*(x/.7)**2,d]))),cream,hide,D);
    crate([.580,.790,F0,.900,3.190,4.100],cream,tile);
    if(close)for(const y of [.60,.75])face([-.003,.003].map(o=>[D1+.03,3.18].map(d=>z([W(y,d)-.002,y+o,d]))),[.35,.40,.40],satin,I);
    for(let j=0,n=pick(5,3,2,1);j<n;j++)face([D1+.02,D2].map(d=>[(j+.03)*.80/n,(j+.97)*.80/n].map(x=>z([x,F0,d]))),wood.map(v=>v*(j%2?1:.80)),tile,U);
    face([D1+.02,D2].map(d=>[0,.80].map(x=>z([x,F0-.003,d]))),ink,satin,U);
   });
   // churns, and crates of bottles by the door
   const churn=(x,d,k=1)=>{drum([x,F0,d],'y',[[.0005,.004],[.112,.004],[.118,.020],[.118,.300],[.112,.330],[.078,.390],[.066,.410],[.066,.440],[.088,.452],[.092,.470],[.084,.484],[.030,.492],[.026,.505],[.0005,.507]].map(([r,h])=>[r*k,h*k]),[.70,.72,.74],brushed,pick(26,16,8,6));
    if(close){for(const h of [.060,.270])drum([x,F0+h*k,d],'y',[[.118*k,-.010],[.123*k,-.006],[.123*k,.006],[.118*k,.010]],...bright,20);for(const s of [-1,1])rod([[x+s*.085*k,F0+.370*k,d-.03],[x+s*.130*k,F0+.385*k,d-.03],[x+s*.130*k,F0+.385*k,d+.03],[x+s*.085*k,F0+.370*k,d+.03]],.007,...bright,5);}};
   for(const [x,d] of [[-.42,3.02],[-.14,3.05],[.14,3.03],[.42,3.05],[-.28,3.34],[.02,3.36],[.32,3.33]].slice(0,pick(7,5,3,0)))churn(x,d);
   const crateOf=(x,y,d)=>{const w=.200,h=.170,l=.150;for(const s of [-1,1]){crate([x+s*w-.008,x+s*w+.008,y,y+h,d-l,d+l],[.62,.05,.03],enamel);crate([x-w,x+w,y,y+h,d+s*l-.008,d+s*l+.008],[.62,.05,.03],enamel);}crate([x-w,x+w,y,y+.014,d-l,d+l],[.50,.04,.025],enamel);
    for(let i=0;i<4;i++)for(let j=0;j<3;j++){const p=[x-.150+i*.100,y+.014,d-.098+j*.098];drum(p,'y',[[.0005,0],[.038,.002],[.040,.140],[.022,.185],[.018,.222],[.022,.226]],[.88,.88,.85],enamel,pick(12,8,5,5));drum([p[0],p[1]+.222,p[2]],'y',[[.023,0],[.023,.010],[.0005,.012]],[.60,.06,.05],plated,pick(10,8,5,5));}};
   if(close){crateOf(-.330,F0,4.330);crateOf(.330,F0,4.380);crateOf(-.330,F0+.262,4.330);if(hero)crateOf(.080,F0,3.86);}else crate([-.53,.30,F0,.90,4.18,4.48],[.62,.05,.03],enamel);
   if(close){const v=g.n,o=turned(z([-.310,1.080,1.640]),[0,.62,.78]);spin(g,(r,h,a)=>o(.165+.013*Math.cos(r*2*Math.PI),.013*Math.sin(r*2*Math.PI),a),range(pick(6,4,4,4),t=>[t,0]),pick(26,14,8,8),ink,gloss);
    for(let k=0;k<3;k++){const a=k*2*Math.PI/3+.5;g.tube([o(.02,-.02,a),o(.160,0,a)],.008,.008,{sides:5,c:bright[0],m:plated,up:[0,1,0]});}for(let i=v;i<g.n;i++){const k=i*17;g.v[k+13]=-.310;g.v[k+14]=1.080;g.v[k+15]=dz(1.640);g.v[k+16]=3;}
    g.tube([o(0,-.01,0),z([-.310,.86,1.46])],.016,.016,{sides:7,c:ink,m:gloss,up:[1,0,0]});}
  }

  for(const [k,r] of [[0,.262],[1,.366]])hoop(ctx,k,[[r-.010,.0010],[r-.008,.0060],[r+.008,.0060],[r+.010,.0010]],[.86,.030,.022],enamel);

  const mark=g.n;
  // ==== everything from here on swings up with the tail door ====
  {const at=(u,v,l=0)=>tail(u,v,l),q=.012,lim=[gate[0]+q,gate[1]-q,gate[2]+q,gate[3]-q],ring=(o,l)=>{const p=rounded([lim[0]+o,lim[1]-o,lim[2]+o,lim[3]-o],.034,rim);return [...p,p[0]].map(([u,v])=>at(u,v,l));};
   const glassy=[.060,.520,1.090,1.265];
   // (the skin: a dense middle, a rim round it)
   const mid=[lim[0]+.04,lim[1]-.04,lim[2]+.04,lim[3]-.04],Nx=pick(32,14,6,2),Ny=pick(24,10,4,2);
   const press=(u,v)=>{const a=unit((.50-Math.abs(u))/.03),b=unit((v-.800)/.02)*unit((1.045-v)/.02);return .001+.008*smooth(a)*smooth(b);};
   face(range(Ny,t=>range(Nx,k=>{const u=mix(mid[0],mid[1],k),v=mix(mid[2],mid[3],t);return at(u,v,press(u,v));})),...P,B);
   face([ring(0,.001),rounded(mid,.002,rim).concat([[mid[1]-.0,mid[3]-.002]]).map(([u,v])=>at(u,v,.001))],...P,B);
   face([ring(0,.001),ring(0,-.034)],...P,O);face([ring(0,-.034),ring(.3,0).map(()=>at(0,1.03,-.034))],cream,tile,F);
   twin(()=>{const g0=glassy,ringed=(o,l)=>{const p=rounded([g0[0]-o,g0[1]+o,g0[2]-o,g0[3]+o],.030+o*.4,rim);return [...p,p[0]].map(([u,v])=>at(u,v,l));};
    face([ringed(0,.004),ringed(0,.004).map(()=>at((g0[0]+g0[1])/2,(g0[2]+g0[3])/2,.004))],[.016,.020,.026],gloss,B);
    if(close)face([ringed(.016,.001),ringed(.013,.009),ringed(.002,.009),ringed(-.001,.003)],...bright,B);
    if(hi)form(.300,[[4.655,.05,1.318,1.340],[4.665,.07,1.310,1.350],[4.735,.07,1.310,1.350],[4.745,.05,1.318,1.340]],...bright,{e:3,seg:10});
   });
   if(hi)rod([[-.075,.930,END+.010],[-.070,.930,END+.042],[.070,.930,END+.042],[.075,.930,END+.010]],.010,...bright,7);
   if(close){face([[.840],[1.010]].map(([v])=>[-.42,.42].map(u=>at(u,v,-.038))),[.66,.64,.57],tile,F);}
  }
  ctx.frame=[mark,g.n];
 },
 };
}

export function openers16i(){
 return {
 // The door in the tail swings up from its top edge, under the wing.
 dairy({g,G,frame:[a,b]}){for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=PIN[0];g.v[o+15]=G.z0+PIN[1];g.v[o+16]=7.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES16I,wheels:WHEELS16I,features:features16i,openers:openers16i};
