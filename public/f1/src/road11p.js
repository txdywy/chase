// The Noodlist, a mid-engined wedge that a toy maker drew in 1971, one of the 2011 Red Line Club releases: a long nose with two
// ramps on it, a faceted glass canopy against a tall hoop, a plated engine bare on both flanks, twelve pipes that turn inward
// and run side by side to the tail. The canopy tips forward. In the form of road11o.js, from photographs of the casting and the
// drawings on its card; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {range,undress,facing,rounded} from './road21forms.js?v=1';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const along=l=>d=>{let i=0;while(i<l.length-2&&l[i+1][0]<d)i++;const [a,b]=[l[i],l[i+1]];return mix(a[1],b[1],unit((d-a[0])/(b[0]-a[0])));};

// Distances run back from the nose. Axles, length; where paint gives way to bright metal, the top of the hull's sides; the hub and
// the wheel openings; the back of the front body; the front of the canopy; the pin [height, distance].
const A=.910,Z=A+2.550,L=4.350,HEM=.500,RIM=.870,HUB=.304,R0=.405,BACK=2.250,GLAZE=1.240,PIN=[.935,1.225];
const NOSE=along([[.350,.150],[.400,.080],[.500,.010],[.550,0],[.600,.022],[.700,.115],[.800,.240],[.850,.330],[RIM,.390]]);
const TAIL=along([[.350,4.230],[.400,4.290],[.500,4.340],[.550,L],[.600,4.338],[.720,4.262],[.820,4.170],[RIM,4.100]]);
const TURN=y=>mix(.200,.330,unit((y-.35)/.5));
// Half the width at a height: fullest at the crease, under it upright, above it a broad round to the deck.
const WIDE=y=>y<.700?.868-.028*((.700-y)/.35)**2:.868-.118*((y-.700)/.170)**1.7;
const hullX=(d,y)=>WIDE(y)-.018*smooth((.9-d)/.7)-.020*smooth((d-3.5)/.8);
const nose=(y,a)=>[(WIDE(y)-.018)*Math.sin(a)**.50,y,NOSE(y)+.050*Math.sin(a)**2+(TURN(y)-.050)*(1-Math.cos(a)**.80)];
const tail=(y,a)=>[hullX(L,y)*Math.cos(a)**.42,y,TAIL(y)-.110+.110*Math.sin(a)**.62];
const foot=d=>Math.max(HEM,...[A,Z].map(a=>Math.abs(d-a)<R0+.02?HUB+Math.sqrt((R0+.02)**2-(d-a)**2):0));
// The deck: its middle rises from the nose to the canopy.
const RISE=along([[.390,0],[.60,.030],[.90,.052],[1.24,.070],[2.30,.070]]),deckY=(d,s)=>RIM+RISE(d)*(1-Math.abs(s)**2.6);
// How far the canopy reaches to the side at its foot.
const SILL=d=>d<=GLAZE?0:d<1.360?.500*Math.sqrt((d-GLAZE)/.120):mix(.500,.560,unit((d-1.360)/.8));
const FRONT=x=>GLAZE+.120*(x/.500)**2;

export const SHAPES11P={
 noodlist:{
  // (the skin of the shared body is dropped again in features11p: every panel of this one is its own)
  front:A,length:L,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.02,
  shoulder:[.030,.025],sill:.240,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.05,.2,0,1],[.05,.2,0,1]],
  body:[[0,.560,.550,.780],[.60,.880,.860,.850],[3.60,.880,.870,.850],[L,.600,.590,.800]],
  nose:[[.24,.01],[.40,0],[.55,.004]],tail:[[.24,.01],[.40,0],[.60,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[1.280,.90],top:[1.780,.90,1.13],bow:0,bare:true},a:1.260,b:1.560,c:2.260,d:2.330,base:.560,roof:.360,door:2.100,quarter:2.20,frit:.5},
  seat:1.920,trimming:['#b8a888','#8a7c62'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,.240),floor:()=>.240,
 },
};
export const WHEELS11P={
 // five plated wedges over a dark well
 noodlist:{count:5,width:.0320,lip:.022,twist:0,caliper:'#1c1d20',dish:.022,polished:true,hub:true,taper:[.55,1.0,1.75,2.55],cap:'#1c1d20'},
};

export function features11p(kit){
 const {C,GLASS,LIGHT,CHROME,METAL,glass,steel,enamel,grille,tint,grid}=kit;
 const {shop,spin,turned}=clubTools(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.50,.03,.12),plain=C(.62,.02,.05),plated=C(.13,.92,.50);
 const deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026],tan=[.46,.38,.25],sand=[.30,.24,.155],scarlet=[.70,.016,.014],bright=[[.78,.78,.79],plated],chrome=[steel,CHROME];
 return {
 noodlist(ctx){
  const {g,G,hero,close,hi,paint,PAINT,dz,twin}=ctx,{rod,drum}=shop(ctx),face=facing(g,grid),P=[paint,PAINT],shut=tint(paint,.13);
  undress(g);
  const F=[0,0,-1],O=[1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0],N=[-1,0,0],z=p=>[p[0],p[1],dz(p[2])],un=p=>[p[0],p[1],p[2]-dz(0)],pick=(a,b,c,d)=>hero?a:close?b:hi?c:d;
  const K=(n,a,b)=>range(n,t=>mix(a,b,t)),R=pick(6,4,2,1),Q=Math.PI/2;
  const form=(x,rows,c,m,{e=4,seg=16}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?10:hi?6:5,sub:1,c,m});
  const cup=(p,ax,rows,c,m,n=pick(26,16,9,6))=>drum(p,ax,rows,c,m,n);
  const hull=(d,y,l=0)=>z([hullX(d,y)+l,y,d]);
  const fore=(y,a,l=0)=>{const p=nose(y,a);return z([p[0]+l*Math.sin(a),y+l*.3,p[2]-l*Math.cos(a)]);},rear=(y,a,l=0)=>{const p=tail(y,a);return z([p[0]+l*Math.cos(a),y+l*.3,p[2]+l*Math.sin(a)]);};
  const as=K(pick(16,10,6,3),0,1).map(t=>Q*t**1.5),START=y=>NOSE(y)+TURN(y),STOP=y=>TAIL(y)-.110;
  // A smooth tube through points [x, y, d].
  const pipe=(pts,r,c,m,n,j)=>{const l=pts.length-1,cat=(i,t)=>{const [p,q,u,s]=[pts[Math.max(0,i-1)],pts[i],pts[i+1],pts[Math.min(l,i+2)]];return q.map((_,e)=>.5*(2*q[e]+(u[e]-p[e])*t+(2*p[e]-5*q[e]+4*u[e]-s[e])*t*t+(3*q[e]-p[e]-3*u[e]+s[e])*t**3));};
   g.tube([...Array.from({length:l*j},(_,i)=>cat(Math.floor(i/j),i%j/j)),pts[l]].map(z),r,r,{sides:n,c,m,up:[0,1,0]});};

  // ==== the frame, the axles, the wells of the wheels ====
  for(const [r,d] of [[G.rF,A],[G.rR,Z]])rod([[-.70,r,d],[.70,r,d]],.036,coal,gloss,pick(12,8,5,4));
  face([.16,1.0,2.4,3.4,4.22].map(d=>[-1,0,1].map(s=>z([s*.560,d<.3||d>4?.36:.255,d]))),ink,satin,D);
  twin(()=>{for(const c of [A,Z]){face(K(pick(16,10,6,3),-Q*.86,Q*.86).map(a=>[.560,.800].map(x=>z([x,Math.min(HUB+(R0+.03)*Math.cos(a),.78),c+(R0+.03)*Math.sin(a)]))),ink,satin,D);
    face([0,1].map(k=>K(pick(8,5,3,1),-.42,.42).map(q=>z([.560,k?Math.max(.27,HUB+Math.sqrt(Math.max(0,.1764-q*q))):.260,c+q]))),ink,satin,O);}});

  twin(()=>{for(const [a,b] of [[.200,.520],[3.830,4.180]])face([.330,.640].map(y=>[a,b].map(d=>z([.558,y,d]))),ink,satin,O);});

  // ==== the front body: sides and nose in one, the deck ====
  twin(()=>{
   const rows=pick([0,.10,.24,.40,.54,.66,.78,.88,.95,1],[0,.20,.42,.62,.80,.92,1],[0,.35,.70,1],[0,.5,1]);
   const wheel=c=>K(pick(18,12,7,4),-.376,.376).map(q=>c+q);
   const fr=[...as.map(a=>['n',a]),...[...wheel(A).filter(d=>d>.62&&d<GLAZE-.02),...K(pick(5,3,2,1),GLAZE+.004,1.360),...K(pick(9,6,3,2),1.42,BACK)].map(d=>['s',d])];
   const bk=[...[...K(pick(6,4,2,1),3.020,3.090).slice(0,-1),...wheel(Z),...K(pick(4,3,2,1),3.88,4.02)].map(d=>['s',d]),...K(pick(8,6,4,2),0,1).map(t=>['t',t*Q])];
   const lip=d=>d>2.9?mix(.640,RIM,smooth((d-3.020)/.360)):RIM,low=d=>d>2.9&&d<3.3?Math.max(foot(d),.610):foot(d);
   const at=([q,v],t,l=0)=>q==='n'?fore(mix(HEM,RIM,t),v,l):q==='t'?rear(mix(HEM,RIM,t),v,l):hull(v,mix(low(v),Math.max(low(v)+.004,lip(v)),t),l);
   for(const c of [fr,bk]){face(rows.map(t=>c.map(k=>at(k,t))),...P,O);if(hi)face([0,-.030].map(l=>c.map(k=>at(k,0,l))),...P,D);}
   // the deck, from the sides to the middle or to the foot of the canopy
   {const n=pick(9,6,4,2);face(fr.map(c=>{const p=un(at(c,1)),d=Math.min(p[2],BACK),e=SILL(d);return K(n,0,1).map(t=>{const x=mix(p[0],e,t);return z([x,deckY(d,x/Math.max(.001,p[0])),p[2]]);});}),...P,U);}
   // the fender behind: its flat top, the wall to the pipes
   {const d=[...K(pick(7,5,3,2),3.380,4.000),...K(pick(6,4,3,1),0,1).map(t=>-.0001-t*Q*.62)],top=v=>v<0?un(rear(RIM,-v)):un(hull(v,RIM));
    face(d.map(v=>{const p=top(v);return [0,.25,.6,1].map(t=>z([mix(p[0],.512,t),RIM+.030*Math.sin(t*Q),p[2]]));}),...P,U);
    face([0,1].map(k=>d.map(v=>z([.512,k?.78:RIM+.030,top(v)[2]]))),...P,N);
    // its leading edge, cut back at a slant
    const f=K(pick(7,5,3,2),3.020,3.380);face(f.map(q=>K(3,0,1).map(t=>{const p=un(hull(q,Math.max(low(q)+.004,lip(q))));return z([mix(p[0],.512,t),p[1]+.030*Math.sin(t*Q)*smooth((q-3.02)/.36),q]);})),...P,[0,1,-1]);}
   // a crease along the flank
   if(hi)grid(g,fr.map(c=>[[.694,0],[.700,.004],[.706,0]].map(([y,l])=>{const b=c[0]==='s'?low(c[1]):HEM;return at(c,Math.max(.03,(y-b)/(RIM-b)),l);})),...P,false);
   // ==== bright metal below: the chin, the sill, the tail ====
   const edge=(c,y,s)=>c+s*Math.sqrt(Math.max(0,R0*R0-(y-HUB)**2)),ys=K(pick(5,3,2,1),.350,HEM+.004);
   face(ys.map(y=>[...as.map(a=>fore(y,a,.004)),...K(2,0,1).slice(1).map(t=>z([hullX(.6,y)+.002,y,mix(START(y),Math.max(START(y)+.004,edge(A,y,-1)),t)]))]),...bright,[.3,0,-1]);
   face(ys.map(y=>[...K(2,0,1).slice(0,-1).map(t=>z([hullX(4,y)+.002,y,mix(edge(Z,y,1),STOP(y),t)])),...K(pick(8,6,4,2),0,1).map(t=>rear(y,t*Q,.004))]),...bright,[.5,0,1]);
   face([[.350,0],[.350,-.30]].map(([y,l])=>as.map(a=>{const p=nose(y,a);return z([p[0],y,p[2]-l]);})),...bright,D);
   for(const [m,n] of [[0,3],[2,5]])face([[.506,.004],[.496,.014],[.290,.006],[.250,-.010],[.238,-.060]].slice(m,n).map(([y,l])=>K(pick(6,4,2,1),0,1).map(t=>z([.860+l,y,mix(edge(A,Math.max(y,.30),1)+.012,BACK+.020,t)]))),...bright,m?D:O);
   if(hi)face([.250,.500].map(y=>[.52,.870].map(x=>z([x,y,BACK+.020]))),...bright,B);
   // a dark lip round each opening
   for(const c of [A,Z])face([[R0+.001,-.040],[R0+.001,.002],[R0+.021,.003]].map(([r,l])=>K(pick(26,16,9,5),-1,1).map(t=>{const a=t*(c===Z&&t<0?.92:1.42),y=HUB+r*Math.cos(a);return z([hullX(c+r*Math.sin(a),y)+l,y,c+r*Math.sin(a)]);})),ink,gloss,O);
   // ---- the nose: a slot between the paint and the chin, a pair of thin lamps in it; the ramps on the deck ----
   if(hi){face([.470,.530].map(y=>K(pick(12,8,5,3),0,1.02).map(a=>fore(y,a,.012))),deep,grille,F);
    for(const y of [.462,.538])grid(g,K(pick(14,9,5,3),0,1.06).map(a=>[[-.007,.006],[0,.022],[.007,.006]].map(([v,l])=>fore(y+v,a,l))),...bright,true);
    face([.482,.520].map(y=>K(5,.50,.92).map(a=>fore(y,a,.017))),[.90,.90,.86],kit.LENS,F);}
   {const x0=.105,x1=.475,d0=.560,d1=1.060,top=(x,d)=>deckY(d,x/.75)+.004+.052*unit((d-d0)/(d1-d0))**1.2,m=pick(6,4,2,1);
    face(K(m,d0,d1).map(d=>[x0,mix(x0,x1,.5),x1].map(x=>z([x,top(x,d),d]))),...P,U);
    for(const [x,n] of [[x0,N],[x1,O]])face(K(m,d0,d1).map(d=>[top(x,d),deckY(d,x/.75)-.010].map(y=>z([x,y,d]))),...P,n);
    face([0,1].map(k=>[x0,x1].map(x=>z([x,k?top(x,d1):deckY(d1,x/.75)-.010,d1]))),deep,grille,B);
    if(hi){rod([[x0,top(x0,d1)-.004,d1],[(x0+x1)/2,top((x0+x1)/2,d1)-.004,d1],[x1,top(x1,d1)-.004,d1]],.0075,...P,6);for(const x of [mix(x0,x1,.33),mix(x0,x1,.67)])rod([[x,top(x,d1)-.006,d1+.002],[x,deckY(d1,x/.75),d1+.002]],.006,...P,5);}}
   // tail lamps in a dark panel
   if(hi)face([.585,.775].map(y=>K(8,.46,Q).map(a=>rear(y,a,.010))),deep,grille,B);
   for(const [a,b] of [[.52,.74],[.79,1.01]])face([.610,.750].map(y=>K(4,a,b).map(v=>rear(y,v,.016))),scarlet,LIGHT,B);
   if(hi)for(const y of [.582,.778])grid(g,K(10,.44,Q).map(a=>[[-.006,.004],[0,.020],[.006,.004]].map(([v,l])=>rear(y+v,a,l))),...bright,false);
   if(close)for(const y of [.640,.680,.720])grid(g,K(6,1.10,Q).map(a=>[[-.004,.010],[0,.019],[.004,.010]].map(([v,l])=>rear(y+v,a,l))),...bright,false);
   if(hi){cup([.300,.400,4.300],'z',[[.0005,-.03],[.034,-.03],[.040,.03],[.045,.050],[.034,.050]],...chrome,pick(18,12,7,5));}
  });

  // ==== the hoop: the paint climbs over the seats in a tall arch, then falls away to a point between the pipes ====
  {const arc=[[.750,RIM],[.660,.905],[.585,.950],[.520,1.030],[.455,1.120],[.400,1.176],[.320,1.204],[.180,1.214],[0,1.218]],m=pick(24,16,9,6),run=K(m,0,1).map(t=>{const u=t*(arc.length-1),i=Math.min(arc.length-2,Math.floor(u)),f=u-i,s=k=>{const a=arc[Math.max(0,k-1)],b=arc[Math.min(arc.length-1,k+1)];return [0,1].map(e=>(b[e]-a[e])/2);},[p,q,a,b]=[arc[i],arc[i+1],s(i),s(i+1)];return [0,1].map(e=>(2*f**3-3*f*f+1)*p[e]+(f**3-2*f*f+f)*a[e]+(3*f*f-2*f**3)*q[e]+(f**3-f*f)*b[e]);});
   const inn=([x,y],k)=>[x*(1-.10*k*unit((y-.90)/.2)),y-.050*k*unit((y-.88)/.25)];
   twin(()=>{
    // from the canopy up to the crest and over it
    const prof=close?[[2.130,.95],[2.170,.55],[2.215,.18],[2.260,0],[2.300,.02],[2.320,.12]]:[[2.130,.95],[2.200,.3],[2.260,0],[2.320,.12]];
    face(prof.map(([d,k])=>run.map(p=>{const q=inn(p,k);return z([q[0],q[1],d+.05*unit((p[1]-.90)/.3)]);})),...P,U);
    // the back: down each flank to the sill
    const side=K(pick(8,5,3,2),0,1).map(t=>[hullX(BACK,mix(RIM,HEM,t)),mix(RIM,HEM,t)]);
    face([[BACK-.002,0],[2.300,0],[2.318,-.012]].map(([d,l])=>side.map(([x,y])=>z([x+l,y,d]))),...P,O);
    face([1,0].map(k=>[...side.map(([x,y])=>z([(x-.012)*k,mix(.70,y,k),2.318]))]),coal,satin,B);
    face([1,0].map(k=>run.map(p=>{const q=inn(p,.12);return z([q[0]*k,mix(.70,q[1],k),2.319+.05*unit((p[1]-.90)/.3)*k]);})),coal,satin,B);
    // the wedge behind the crest: a ridge that runs down to a point
    const w=K(pick(9,6,3,2),0,1);face(w.map(t=>K(pick(6,4,2,1),0,1).map(s=>{const x=mix(.445,.012,t**.85)*(1-s),y=mix(1.180,.985,t)+.034*(1-t)*(1-(1-s)**2)-(1-s)**3*.05*(1-t);return z([x,y,mix(2.350,2.960,t)]);})),...P,U);
    face(w.map(t=>[0,1].map(k=>{const x=mix(.445,.012,t**.85),y=mix(1.180,.985,t)-.05*(1-t);return z([x-.02*k,y-.12*k,mix(2.350,2.960,t)]);})),...P,O);
   });
   if(hi)rod(run.map(p=>[p[0],p[1]-.004,2.300+.05*unit((p[1]-.90)/.3)]).filter(p=>p[1]>.93),.0110,...P,pick(7,5,4,4)),rod(run.map(p=>[-p[0],p[1]-.004,2.300+.05*unit((p[1]-.90)/.3)]).filter(p=>p[1]>.93),.0110,...P,pick(7,5,4,4));
  }

  // ==== the engine: a dark block across the car, on each flank a plated case with bars in a window, a finned head over it ====
  form(0,[[2.330,.560,.300,.900],[2.360,.620,.280,.930],[2.980,.620,.280,.930],[3.020,.560,.300,.880]],coal,gloss,{e:7,seg:18});
  form(0,[[2.980,.260,.280,.700],[3.300,.230,.300,.620],[3.700,.180,.310,.500]],...bright,{e:4});
  face([2.96,3.40,4.115].map(d=>[-1,0,1].map(s=>z([s*.520,d<3?.86:.868,d]))),coal,gloss,U);
  twin(()=>{
   const slab=(d0,d1,y0,y1,x0,x1,r,c,m)=>{const o=(k,x)=>{const p=rounded([d0+k,d1-k,y0+k,y1-k],Math.max(.004,r-k),pick(4,3,1,1));return [...p,p[0]].map(([d,y])=>z([x,y,d]));};
    face((close?[[0,x0],[0,x1-.012],[.004,x1-.003],[.012,x1]]:[[0,x0],[0,x1-.008],[.010,x1]]).map(([k,x])=>o(k,x)),c,m,O);const q=o(close?.012:.010,x1),e=z([x1,(y0+y1)/2,(d0+d1)/2]);face([q,q.map(()=>e)],c,m,O);};
   slab(2.330,2.980,.290,.440,.50,.800,.014,...bright);slab(2.335,2.975,.430,.850,.50,.815,.020,...bright);
   if(hi)for(const y of [.322,.352,.382,.412])rod([[.803,y,2.350],[.803,y,2.960]],.0085,...chrome,pick(8,6,4,4));
   // the window with its bars, bolts round it
   slab(2.440,2.930,.500,.790,.80,.822,.024,deep,grille);if(hi){const p=rounded([2.440,2.930,.500,.790],.024,R);rod([...p,p[0]].map(([d,y])=>[.822,y,d]),.0085,...chrome,pick(8,6,4,4));}
   for(let i=0;i<pick(5,5,3,2);i++){const y=.545+i*pick(.050,.050,.1,.2);rod([[.828,y,2.462],[.828,y,2.908]],.0150,...chrome,pick(12,8,5,4));}
   if(close)for(const [d,y] of [[2.390,.810],[2.390,.480],[2.685,.820],[2.955,.480],[2.955,.810]])cup([.815,y,d],'x',[[.013,0],[.013,.008],[.007,.013],[.0005,.013]],...chrome,8);
   if(hi)cup([.815,.645,2.388],'x',[[.032,0],[.032,.014],[.022,.020],[.022,.030],[.0005,.032]],...chrome,pick(18,12,8,5));
   // the finned head that leans in over the case
   {const rows=[[.812,.850],[.822,.880],[.800,.945],[.740,.985],[.640,1.000]];face(rows.map(([x,y])=>K(pick(4,3,2,1),2.335,2.975).map(d=>z([x,y,d]))),...bright,[1,1,0]);
    for(const [d,n] of [[2.335,F],[2.975,B]])face([rows,rows.map(()=>[.60,.86])].map(l=>l.map(([x,y])=>z([x,y,d]))),...bright,n);
    const m=pick(9,9,4,2);if(hi)for(let i=0;i<m;i++){const d=mix(2.375,2.935,i/(m-1));rod(rows.slice(0,4).map(([x,y])=>[x+.004,y+.004,d]),.0120,...chrome,pick(8,6,4,4));}}
   // ---- six pipes: each leaves the case a little further back and lower, turns inward on the slant, then runs straight to the tail ----
   const six=pick(6,6,6,3),from=[[2.480,.985,.700],[2.640,.985,.720],[2.800,.980,.735],[2.960,.940,.770],[2.975,.840,.795],[2.975,.730,.800]];
   for(let i=0;i<six;i++){const j=hi?i:i*2,[d,y,x]=from[j],e=.044+.0845*j,r=hi?.0385:.060,s=d+.045+.035*Math.max(0,j-3),w=2.985+.085*j+(j>3?.05*(j-3):0),h=.922;
    pipe([[x-.05,y-.02,d-.02],[x,y+(j<3?.030:.02),s],[mix(x,e,.45),mix(y,h,.62)+.030,mix(s,w,.47)],[mix(x,e,.86),h+.012,mix(s,w,.88)],[e,h,w+.09],[e,h,3.60],[e,h-.012,4.160-.012*j]],r,...chrome,pick(14,10,6,4),pick(6,4,3,2));
    if(hi)cup([e,h-.012,4.160-.012*j],'z',[[r,-.004],[r+.002,.004],[r-.008,.004],[.0005,-.040]],...chrome,pick(14,10,6,4));if(hi)cup([e,h-.012,4.166-.012*j],'z',[[r-.009,-.004],[.0005,-.006]],deep,grille,pick(12,8,6,4));}
   if(hi)for(const d of [3.52,3.98])rod([[0,.966,d],[.500,.966,d]],.0080,...chrome,pick(6,5,4,4));
  });

  // ==== inside: a tub, two reclined seats, the wheel, a cowl over the instruments ====
  face([1.35,1.60,2.31].map(d=>[-1,0,1].map(s=>z([s*.556,.300,d]))),sand,plain,U);
  twin(()=>{face([[.556,.300],[.556,.740],[.640,.850],[.560,.905]].map(([x,y])=>K(5,1.350,2.300).map(d=>z([Math.min(x,SILL(d)+.14),y,d]))),sand,plain,N);});
  face([[.30,2.315],[.86,2.306],[1.15,2.300]].map(([y,d])=>[-1,0,1].map(s=>z([s*(y>1?.36:.54),y,d]))),sand,plain,F);
  {const seat=(x,w)=>{form(x,[[1.500,w*.84,.360,.460],[1.530,w,.350,.490],[1.900,w,.330,.440],[1.960,w*.9,.340,.430]],tan,hide,{e:4.5,seg:18});
    const lean=y=>1.880+.300*(y-.38)/.55;for(const [o,f] of [[0,true],[.110,false]])face([0,.12,.4,.75,.94,1].map(t=>K(pick(8,6,4,2),-1,1).map(k=>{const y=mix(.380,.930,t),e=(1-Math.abs(k)**5)*(1-Math.abs(2*t-1)**7);return z([x+k*w/2*(1-.12*t**6),y,lean(y)+o+(f?-1:1)*.045*e+(f?.030*(1-k*k):0)]);})),tan,hide,f?F:B);
    form(x,[[2.130,.150,.900,1.010],[2.145,.190,.890,1.025],[2.205,.190,.890,1.025],[2.220,.150,.900,1.010]],tan,hide,{e:4});
    if(close)for(const k of [-.28,0,.28])rod([[x+k*w,.482,1.56],[x+k*w,.446,1.88],[x+k*w,.520,lean(.52)-.012],[x+k*w,.880,lean(.88)-.008]],.0055,sand,hide,5);};
   for(const x of [-.285,.285])seat(x,.420);
   form(0,[[1.36,.130,.300,.560],[1.40,.160,.300,.580],[2.24,.160,.300,.500],[2.28,.130,.300,.480]],sand,plain,{e:5});}
  {const o=[-.285,.810,1.560],ax=[0,.32,.947],at=turned(z(o),ax),v=g.n,r0=.150;
   spin(g,(r,_,a)=>at(r0+.012*Math.cos(r*2*Math.PI),.012*Math.sin(r*2*Math.PI),a),range(pick(6,5,4,4),t=>[t,0]),pick(28,18,9,6),ink,gloss);
   if(hi)for(let j=0;j<3;j++){const a=j*2*Math.PI/3+Math.PI/2;g.tube([at(.018,-.012,a),at(r0,0,a)],.008,.008,{sides:5,c:steel,m:METAL,up:[0,1,0]});}
   for(let i=v;i<g.n;i++){const j=i*17;g.v[j+13]=o[0];g.v[j+14]=o[1];g.v[j+15]=dz(o[2]);g.v[j+16]=3;}
   rod([[-.285,.805,1.545],[-.285,.700,1.300]],.016,...chrome,pick(8,6,4,4));}
  form(0,[[1.270,.80,.660,.880],[1.300,.94,.640,.900],[1.420,1.04,.640,.900],[1.450,1.00,.660,.885]],sand,plain,{e:6});
  if(close)for(const x of [-.385,-.285,-.185,.02,.12])cup([x,.790,1.452],'z',[[.0005,.004],[.032,.004],[.037,.009],[.043,-.004]],...chrome,14);
  if(hi)rod([[0,.500,1.66],[0,.620,1.640]],.009,...chrome,6);if(hi)cup([0,.625,1.640],'y',[[.0005,.022],[.018,.014],[.022,0],[.0005,-.020]],ink,gloss,10);
  if(hi)rod([[-.36,.945,2.262],[-.33,1.085,2.272],[.33,1.085,2.272],[.36,.945,2.262]],.016,...chrome,pick(8,6,4,4));

  const mark=g.n;
  // ==== the canopy: a screen, a roof and two side lights that meet in sharp edges, in a painted frame ====
  {const E=2.128,crest=1.150,base=(x,d)=>deckY(d,x/.75)+.006,s0=x=>[x*.500,base(x*.5,FRONT(x*.5))+.004,FRONT(x*.5)],s1=x=>[x*.330,1.112+.010*(1-x*x),1.760+.050*x*x],lerp=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t));
   const xs=K(pick(14,12,5,2),-1,1),b1=t=>{const d=mix(FRONT(.5),E,t),x=SILL(d);return [x,base(x,d)+.004,d];},t1=t=>[mix(.330,.352,t),mix(1.112,crest-.010,t),mix(1.810,E+.03,t)];
   face(K(pick(10,9,3,2),0,1).map(t=>xs.map(x=>{const p=lerp(s0(x),s1(x),t);return z([p[0],p[1]+.012*Math.sin(t*Math.PI)*(1-x*x),p[2]]);})),glass,GLASS,F);
   face(K(pick(4,3,2,1),0,1).map(t=>xs.map(x=>{const a=s1(x),b=[x*.352,crest+.004*(1-x*x)-.010*x*x,E+.03];return z(lerp(a,b,t));})),glass,GLASS,U);
   twin(()=>{face(K(pick(6,6,3,1),0,1).map(t=>K(pick(8,8,3,2),0,1).map(q=>{const p=lerp(b1(q),t1(q),t);return z([p[0]+.014*Math.sin(t*Math.PI),p[1],p[2]]);})),glass,GLASS,O);
    // the frame: a flat band along the foot with a bead on it, a fine bright edge where two panes meet
    const band=(f,w0,w1,l=.0)=>face([[-w0,0],[-w0*.6,.012],[w1*.6,.013],[w1,.001]].map(([o,h])=>f(o,h+l)),...P,U);
    band((o,h)=>K(pick(18,16,6,3),0,1).map(q=>{const p=b1(q);return z([p[0]-o,p[1]+h+Math.max(0,o)*1.0,p[2]]);}),.012,.026);
    band((o,h)=>K(pick(10,7,4,2),0,1).map(x=>{const p=s0(x);return z([p[0],p[1]+h+Math.max(0,o)*.4,p[2]+o]);}),.016,.034);
    rod(K(3,0,1).map(t=>lerp(s0(1),s1(1),t)),.0085,...chrome,pick(9,9,4,4));rod(K(3,0,1).map(t=>t1(t)),.0085,...chrome,pick(9,9,4,4));
    rod(K(6,0,1).map(x=>s1(x)),.0075,...chrome,pick(8,6,4,4));
    // the rear frame, which meets the hoop
    rod([...K(5,0,1).map(t=>lerp(b1(1),t1(1),t)),...K(5,1,0).slice(1).map(x=>[x*.352,crest+.004*(1-x*x)-.010*x*x,E+.03])],.0150,...P,pick(10,10,5,4));
    if(hi){rod(K(12,0,1).map(q=>{const p=b1(q);return [p[0]-.018,p[1]-.012,p[2]];}),.0090,ink,satin,pick(6,5,4,4));rod(K(8,0,1).map(x=>{const p=s0(x);return [p[0],p[1]-.010,p[2]+.026];}),.0090,ink,satin,pick(6,5,4,4));
     cup([.240,s0(.48)[1]+.012,FRONT(.24)+.004],'x',[[.0005,-.040],[.013,-.038],[.013,.038],[.0005,.040]],...chrome,10);
     const h=lerp(b1(1),t1(1),.12);cup([h[0]+.012,h[1]+.010,h[2]-.045],'x',[[.018,-.002],[.018,.010],[.008,.014],[.0005,.014]],...chrome,12);}});
  }
  ctx.frame=[mark,g.n];
  // a mirror on each side, a filler
  if(hi)twin(()=>{const o=[.640,.985,1.470];rod([[.640,.900,1.490],[.640,.970,1.480]],.0080,...chrome,6);cup(o,'z',[[.0005,-.045],[.022,-.034],[.034,-.008],[.036,.012],[.032,.016]],...P,pick(18,12,8,5));cup(o,'z',[[.032,.014],[.0005,.014]],...bright,pick(18,12,8,5));});
  if(hi)cup([.655,.905,2.020],'y',[[.040,-.010],[.040,.010],[.030,.015],[.0005,.015]],...chrome,pick(20,12,8,5));
  if(close)twin(()=>{const s=[[2.115,.862],[2.115,.560],[1.440,.560],[1.440,.862]];for(let i=1;i<4;i++)rod(K(8,0,1).map(t=>{const d=mix(s[i-1][0],s[i][0],t),y=mix(s[i-1][1],s[i][1],t);return [hullX(d,y)-.001,y,d];}),.0040,shut,satin,4);rod([[hullX(2,.74)+.010,.742,1.985],[hullX(2,.74)+.012,.742,2.070]],.0085,...chrome,8);});
  if(hero)tag(ctx,.430,dz(L-.008),1,'NOODLE',[.012,.012,.013],[.88,.88,.86],.250,.072);
  if(hi)for(const k of [0,1]){const q=k?G.rR:G.rF;hoop(ctx,k,[[q-.022,.0010],[q-.024,.0060],[q-.036,.0060],[q-.038,.0010]],[.72,.016,.020],enamel);}
 },
 };
}

export function openers11p(){
 return {
 // The canopy tips forward about its leading edge.
 noodlist({g,G,frame:[a,b]}){for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=PIN[0];g.v[o+15]=G.z0+PIN[1];g.v[o+16]=7.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES11P,wheels:WHEELS11P,features:features11p,openers:openers11p};
