// The desert Beetle of 2003, a club car, in the form of road19b.js: a cut-short nose and tail, small black wings high over tall knobbly tyres, an open
// roof with a periscope of a scoop behind it, a bare flat four and its pipes under the tail. From photographs of the casting; no scans,
// third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {along} from './road22d.js?v=1';
import {facing,rounded} from './road21forms.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;

// Down the middle: the bonnet, and the back from the roof to the hem. Half the width of the body behind the bonnet,
// of the nose between the wings, of the bonnet at its shut line, and what the cabin loses in width to the tail.
const FLAT=1.010,LIDEND=.975;
const BONNET=along([[-.60,-1.0],[-.02,.270],[0,.340],[.02,.420],[.05,.520],[.10,.630],[.20,.775],[.40,.930],[.64,1.022],[.86,1.070],[1.06,1.094],[1.30,1.100]]);
const BACK=along([[2.25,1.555],[2.57,1.485],[2.77,1.375],[2.93,1.262],[3.10,1.100],[3.21,.970],[3.33,.815],[3.42,.705],[3.49,.625],[3.535,.578],[3.558,.555],[4.0,.10]]);
const CORE=along([[0,.250],[.955,.250],[1.005,.630],[1.10,.664],[1.30,.670],[2.40,.670],[2.62,.650],[2.85,.598],[3.10,.532],[3.30,.488],[3.45,.446],[3.558,.396]]);
const NOSE=along([[0,.135],[.03,.240],[.10,.335],[.25,.412],[.50,.474],[.75,.545],[.92,.612],[1.02,.652],[1.30,.668]]);
const LID=along([[0,.115],[.03,.215],[.10,.305],[.25,.372],[.50,.415],[.75,.455],[LIDEND,.500]]);
const plan=along([[2.00,0],[2.40,.026],[2.70,.078],[2.90,.128],[3.12,.200]]);
// The shape is drawn as the road car's and then cut down: what lies ahead of the front hub and behind the rear one is drawn in, the body stands
// high over the tyres, its roof a little taller. For a coordinate, its new place and the slope there.
const F0=.518,R0=2.918,cut=(u,k,w)=>{const t=unit(u/w);return [u*(1-(1-k)*smooth(t)),1-(1-k)*(smooth(t)+u*(t<1?6*t*(1-t)/w:0))];};
const LONG=d=>{if(d<F0){const [u,v]=cut(F0-d,.60,.44);return [F0-u,v];}if(d>R0){const [u,v]=cut(d-R0,.62,.50);return [R0+u,v];}return [d,1];};
const RISE=.160,TALL=(y,k=.24)=>{const u=Math.max(0,y-1.02);return [y+RISE+k*u*unit(u/.12),1+k*(u<.12?2*u/.12:1)];};
const back1=(f,v,a,b)=>{for(let k=0;k<40;k++){const m=(a+b)/2;if(f(m)[0]<v)a=m;else b=m;}return (a+b)/2;};
// (from places measured on the casting back to the drawing)
const drawn=l=>l.map(([d,y])=>[+back1(LONG,d,-.4,4.4).toFixed(4),+(y-RISE).toFixed(4)]);
// The bonnet is whole: [where its rows change, half width of a hole].
const HOLE=[.330,.0001],gap=d=>{const t=unit((d-HOLE[0])/.130);return HOLE[1]*Math.sqrt(1-(1-t)**2);};
// Each wing: the line over its crown [station, height] from the bumper back, the edge of its opening from the same
// end, and how far out it stands.
const WING=[drawn([[.198,.905],[.180,.985],[.215,1.060],[.330,1.122],[.530,1.150],[.710,1.132],[.850,1.060],[.975,.930],[1.070,.765],[1.130,.560]]),
 drawn([[3.345,.745],[3.366,.840],[3.332,.945],[3.235,1.040],[3.090,1.090],[2.910,1.098],[2.735,1.062],[2.595,.975],[2.480,.840],[2.410,.690],[2.362,.545]])];
const OPEN=[drawn([[.222,.888],[.262,.902],[.350,.918],[.518,.940],[.665,.912],[.790,.840],[.890,.720],[.960,.560]]),
 drawn([[3.310,.745],[3.268,.818],[3.160,.884],[3.010,.926],[2.860,.926],[2.710,.868],[2.590,.765],[2.500,.640],[2.455,.545]])];
const WIDE=[along([[-.02,.700],[.05,.770],[.15,.815],[.30,.838],[.50,.846],[.90,.815],[1.14,.735]]),along([[2.33,.735],[2.50,.810],[2.75,.850],[3.05,.856],[3.32,.840],[3.50,.800],[3.68,.730]])];
// The engine lid, seen from behind: [x, height] down one side.
const HATCH=[[0,1.022],[.130,1.017],[.260,1.000],[.365,.966],[.405,.938],[.398,.890],[.372,.790],[.330,.680],[.285,.610],[.250,.580],[0,.580]];

// (ahead of the screen the shared body lies low under panels of this car's own)
const skinAt=(d,x)=>{
 const w=CORE(d);x=Math.min(x,w-.05);
 if(d<1.9)return mix(mix(.345,.560,smooth((d-.06)/.2)),FLAT,smooth((d-.985)/.030));
 const y=mix(FLAT,BACK(d+.50*x*x+.05*(x/w)**6),smooth((d-3.045+.100*(x/.43)**2)/.045));
 return mix(y,Math.min(y,FLAT),smooth((x-.425)/.050)*(1-smooth((d-3.05)/.14)));
};
const hoodAt=(d,x)=>Math.max(.300,BONNET(d-x*x*(.92+.10*smooth(d/.5))));
export const SHAPES03D={
 bajabug:{
  front:.518,length:3.558,crown:-.013,fairing:.05,crisp:.014,ownDoors:true,eye:.73,
  well:.30,sill:.375,flare:[0,.5,.6],sidewall:[0,0],shoulder:[.050,.045],
  arches:[[.02,-.300,0,1],[.02,-.300,0,1]],
  body:[0,.20,.518,.80,.95,.982,.992,1.002,1.012,1.022,1.10,1.25,2.00,2.70,2.90,2.955,2.98,3.005,3.03,3.055,3.08,3.105,3.14,3.18,3.26,3.34,3.42,3.48,3.525,3.558].map(d=>[d,skinAt(d,0),skinAt(d,9),CORE(d)]),
  nose:[[.420,.040],[.500,.030]],
  tail:[[.490,.040],[.505,.020],[.525,.006],[.540,0]],
  sweep:[.010,.050],
  roof:[[1.13,1.255],[1.25,1.370],[1.39,1.448],[1.60,1.488],[1.93,1.530],[2.29,1.480],[2.57,1.432],[2.77,1.345],[2.935,1.250]],pull:.060,
  cabin:{a:.990,b:1.370,c:2.250,d:3.105,heel:.885,plan,base:.648,cover:.430,roof:.530,door:1.930,quarter:2.675,crown:.090,round:.080,blend:.24,margin:[.850,.600],trim:.014,drop:.340,low:.640,header:.075,pillarless:true,closed:true,pull:[.110,.060,-.010,-.090]},
  seat:1.880,trimming:['#c4c1ba','#5c5a57',true],cuts:[[0,.5,1],[0,.20,.46,.74,1]],columns:16,fan:2,
  bonnet:(d,x)=>skinAt(d,x),
  sideWidth(d,y,{w}){return w-.012+.024*Math.exp(-(((y-.68)/.28)**2))-.014*smooth((y-.95)/.10);},
  hem:d=>d<.30?.300:d<.96?.340:.378+.110*smooth((d-3.05)/.30),floor:d=>d<.30?.305:d<.96?.345:.382+.110*smooth((d-3.05)/.30),
 },
};
export const WHEELS03D={
 // five short plated spokes round a wide hub
 bajabug:{count:5,width:.0560,lip:.020,twist:0,caliper:'#33363a',dish:.018,polished:true,bright:true,hub:true,taper:[.95,1.05,1.25,1.45],cap:'#d9dcdf'},
};

export function features03d(kit){
 const {C,LIGHT,LENS,CHROME,METAL,black,steel,rubber,enamel,grille,seal,range,tint,grid}=kit;
 const tools=clubTools(kit),{dense}=forms26(kit),{hoop}=parts26(kit);
 const satin=C(.42,.1,.35),film=C(.46,.05,.25),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.016,.017,.019],clear=[.80,.81,.82],chrome=[steel,CHROME],bright=[[.76,.76,.77],C(.17,.90,.45)],silver=[[.52,.53,.55],C(.30,.72,.35)],lampRed=[.62,.05,.012],white=[.012,.013,.022],WHITE=C(.14,.05,.90);
 return {
 bajabug(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,rear,side,screen,pane,dz,line:draw,twin,blob}=ctx,{rod,box,drum}=tools.shop(ctx),face=facing(g,grid),shut=tint(paint,.15);
  const own=ctx.key==='bajabug',HIGH=own?.10:.24; // (the club's car itself: a lower roof, blue-black wings, its own words)
  const at=(x,y,d)=>[x,y,dz(d)],n1=close?(hero?28:12):hi?7:5,F=[0,0,-1],O=[1,0,0],U=[0,1,0],D=[0,-1,0];
  // ================= the bonnet: it tips forward about the foot of the nose =================
  const lift=(x,d,l=0)=>{const e=.004,p=hoodAt(d,x),s=(hoodAt(d+e,x)-hoodAt(d-e,x))/(2*e),t=(hoodAt(d,x+e)-hoodAt(d,Math.max(0,x-e)))/(x<e?e+x:2*e)*(x<e?0:1),k=Math.hypot(1,s,t);return at(x-t/k*l,p+l/k,d-s/k*l);};
  const nd=close?(hero?22:8):hi?7:3,front=range(nd,t=>mix(.004,HOLE[0],t**1.5)),after=range(close?(hero?26:8):hi?6:4,t=>mix(HOLE[0],LIDEND,t**1.4)),na=close?(hero?16:8):hi?4:3;
  // Two pressed ribs that run from the hole down into the nose, and a rolled rim round the hole.
  const press=(x,d)=>.009*Math.exp(-(((x-mix(.030,.135,smooth(d/.42)))/.016)**2))*smooth((d-.030)/.06)*(1-smooth((d-.52)/.12))+.006*Math.exp(-(((x-LID(d)*.86)/.022)**2))*smooth((d-.05)/.1);
  const sheet=(l,c,m,n)=>twin(()=>{
   face(front.map(d=>range(na,t=>{const x=LID(d)*t;return lift(x,d,l+(hi&&l>=0?press(x,d):0));})),c,m,n);
   face(after.map(d=>range(na,t=>{const x=mix(gap(d),LID(d),t);return lift(x,d,l+(hi&&l>=0?press(x,d):0));})),c,m,n);
  });
  sheet(0,paint,PAINT,[0,1,-.6]);
  if(hi){
   sheet(-.016,tint(paint,.45),PAINT,[0,-1,.6]);
   const m=close?(hero?22:12):6;
   twin(()=>{
    // its outer edge, the stiffeners under it, the catch at the back
    face([0,-.016].map(l=>[...front,...after.slice(1)].map(d=>lift(LID(d),d,l))),paint,PAINT,O);
    if(close){g.tube(range(hero?14:6,t=>lift(mix(LID(.12),LID(.93),t)-.045,mix(.14,.93,t),-.030)),.014,.014,{sides:6,c:paint,m:PAINT});g.tube(range(6,t=>lift(mix(0,LID(.23)-.05,t),mix(.270,.215,t*t),-.030)),.014,.014,{sides:6,c:paint,m:PAINT});
     for(const d of [.32,.55,.78])drum([LID(d)-.045,hoodAt(d,LID(d)-.045)-.040,d],'y',[[.0005,-.012],[.013,-.010],[.013,.012]],...bright,8);}});
  }
  ctx.frame=g.i.length;
  // ================= what stays =================
  twin(()=>{
   // ---- the wings, white: a crown that rolls over into the side round the opening ----
   for(const k of [0,1]){
    const n=hero?44:close?14:hi?7:5,p=WING[k],q=OPEN[k],X=along(p.map((v,i)=>[i,v[0]])),Y=along(p.map((v,i)=>[i,v[1]])),A=along(q.map((v,i)=>[i,v[0]])),V=along(q.map((v,i)=>[i,v[1]])),m=p.length-1,r=q.length-1;
    const rows=range(n,t=>{
     const i=t*m,d=X(i),y=Y(i),e=.03,dd=X(Math.min(m,i+e))-X(Math.max(0,i-e)),dy=Y(Math.min(m,i+e))-Y(Math.max(0,i-e)),l=Math.hypot(dd,dy)||1,s=k?-1:1,nz=-dy/l*s,ny=dd/l*s;
     const xo=WIDE[k](d)-.045*(1-smooth(t/.09)),xi=k?Math.max(.44,CORE(d)-.045):Math.max(mix(.47,.30,smooth((d+.02)/.24)),(d<.30?LID(Math.max(0,d))+.004:d>.955?CORE(d)-.045:NOSE(d)-.030)),low=k?0:-.030*smooth((d-.12)/.2),curl=mix(.50,1,smooth(t/.10));
     const pts=[[0,low-.004],[.20,low*.3],[.42,0],[.62,-.004],[.78,-.020],[.90,-.052],[.97,-.092],[1,-.140]].filter((_,j)=>hi||j%2===0||j===7).map(([u,o])=>at(mix(xi,xo,u),y+ny*o*curl,d+nz*o*curl)),z=pts.at(-1),d2=A(t*r),y2=V(t*r);
     // (its inner edge comes down to the panel beside the bonnet)
     if(!k){const h=Math.min(0,hoodAt(Math.max(.004,d),xi)-.012-pts[0][1]);pts[0][1]+=h;if(hi)pts[1][1]+=h*.30;}
     return [...pts,...[.35,.70,1].filter((_,j)=>hi||j===2).map(v=>at(xo+.008*Math.sin(v*Math.PI)-.004*v,mix(z[1],y2,v),mix(z[2]-dz(0),d2,v))),at(xo-.026,y2+.004,d2),at(xo-.030,y2+.012,d2)];
    });
    grid(g,rows,own?[.007,.010,.046]:white,WHITE,k===1);
    if(!far)grid(g,rows.map(v=>{const w=v.at(-1);return [w,[k?.60:.62,w[1]+.01,w[2]]];}),black,rubber,k===0);
   }
   // ---- the nose between wing and bonnet, the scuttle behind it, the skirt under it ----
   {const N=[...front.filter((_,i)=>i%2===0),...after.filter((_,i)=>i%2===0||i===after.length-1)].filter((d,i,a)=>!i||d>a[i-1]),E=d=>NOSE(d);
    face(N.map(d=>{const w=E(d),x0=LID(d)-.012;return [[x0,-.010],[LID(d)+.006,0],[mix(LID(d),w,.6),0],[w-.018,-.012],[w,-.060],[w+.004,-.30]].map(([x,o])=>at(x,Math.max(.27,hoodAt(d,Math.min(x,w-.01))+o),d));}),paint,PAINT,[.4,1,0]);
    // (behind the bonnet: up to the foot of the screen, and down the sides to the doors)
    const R=[LIDEND+.006,1.03,1.10,1.20,1.34],q=d=>Math.min(1,(d-LIDEND)/.10);
    face(R.map(d=>[0,.16,.32,LID(LIDEND),.58,E(d)-.040,E(d)-.012,E(d)+.002].map((x,i)=>at(x,hoodAt(d,Math.min(x,.55))-(i>6?.050:i>5?.016:0),d))),paint,PAINT,U);
    face([.90,.96,1.03,1.10,1.20].map(d=>[0,.33,.66,1].map(t=>{const w=E(d);return at(w+.002+.010*Math.sin(t*Math.PI),mix(hoodAt(d,.55)-.050,.390,t),d);})),paint,PAINT,O);
   }
   // white apron from wing to wing, a seam to each side of the bonnet's tip
   face([[.392,.020],[.384,-.004],[.360,-.014],[.310,-.014],[.268,.004],[.258,.090]].map(([y,d],i)=>[0,.10,.20,.30,.37,.420].map(x=>at(x,y+(i<3?.050*(x/.50)**2:0),d+.045*(x/.55)**4))),paint,PAINT,F);
   if(0)draw((x,y,l)=>at(x,y,-.0135+.0007-l),[[.215,.275],[.205,.375]],.0040,[.05,.05,.05],seal,.004);
   // ---- the bay ----
   if(hi){
    const bay=[[.045,.395],[.20,.470],[.50,.485],[.75,.520],[.965,.580]];
    face(bay.map(([d,x])=>[[x,-.020],[x-.035,-.06],[x-.045,-.30]].map(([a,o])=>at(Math.min(a,NOSE(d)-.02),Math.max(.34,hoodAt(d,Math.min(a,NOSE(d)-.03))+o),d))),tint(paint,.5),PAINT,[-1,.4,0]);
    face([.05,.50,.965].map(d=>[0,.45].map(x=>at(x,.345,d))),ink,satin,U);
    face([1.030,.70,.345].map(y=>[0,.30,.56].map(x=>at(x,Math.min(y,hoodAt(LIDEND,x)-.012),.966))),tint(paint,.5),PAINT,F);
    face([.48,.345].map(y=>[0,.15,.29].map(x=>at(x,y,.110+.60*x*x))),tint(paint,.5),PAINT,[0,0,1]);
    if(close){
     // rails, turrets, the battery and a tank, hoses
     drum([.440,.740,.560],'y',[[.095,-.32],[.090,-.02],[.070,.010],[.026,.014],[.020,.040],[.0005,.044]],...bright,hero?20:12);
    }
   }
  });
  if(far)twin(()=>face([1.0,2.35].map(d=>[.40,.65].map(x=>at(x,.36,d))),ink,satin,D));
  if(hi){
   // under the bonnet: a flat tank with its cap, the spare wheel stood in the nose, a strapped can
   g.loft([[.440,.60],[.462,.66],[.880,.72],[.902,.66]].map(([d,w])=>({x:0,z:dz(d),w,bot:.420,top:.640,e:6})),{seg:close?20:8,sub:1,c:ink,m:gloss});
   drum([.180,.640,.780],'y',[[.040,-.01],[.040,.022],[.030,.028],[.0005,.030]],...bright,close?16:8);
   drum([0,.525,.340],'z',[[.100,.075],[.170,.078],[.190,.050],[.192,-.050],[.170,-.078],[.100,-.075]],[.016,.017,.019],rubber,close?32:12);drum([0,.525,.340],'z',[[.102,-.066],[.090,-.056],[.054,-.024],[.0005,-.020]],...bright,close?24:10);
   if(close){twin(()=>rod([[.300,.470,.430],[.300,.655,.440],[.330,.655,.895],[.330,.470,.910]],.012,...bright,6));rod([[.180,.660,.780],[.300,.700,.840],[.380,.640,.930]],.012,ink,rubber,6);
    g.loft([[.500,.17],[.512,.20],[.680,.20],[.692,.17]].map(([d,w])=>({x:-.210,z:dz(d),w,bot:.640,top:.770,e:5})),{seg:14,sub:1,c:lampRed,m:gloss});}
  }
  // ---- the back ----
  const find=(f,y,a,b)=>{for(let k=0;k<18;k++){const m=(a+b)/2;if((f(m)-y)*(f(b)-y)>0)b=m;else a=m;}return (a+b)/2;};
  const skin=(f,y,x,a,b,l)=>{const d=find(q=>f(q,x),y,a,b),e=.004,s=(f(d+e,x)-f(d-e,x))/(2*e),t=(f(d,x+e)-f(d,x-e))/(2*e),k=Math.hypot(1,s,t);return at(x-t/k*l,y+l/k,d-s/k*l);};
  const tail=(x,y,l=0)=>y<.572?rear(x,y,l):skin(skinAt,y,x,3.105-.100*(x/.43)**2,3.557,l);
  const back=(x,y,l=0)=>{let t=0,u=0,p=[0,0,0];for(let k=0;k<8;k++){t=find(q=>screen(2,q,u)[1],y,0,1);p=screen(2,t,1);u=x/p[0];}p=screen(2,t,u);const q=screen(2,Math.min(1,t+.02),u),r=screen(2,Math.max(0,t-.02),u),dy=q[1]-r[1],dd=q[2]-r[2],k=Math.hypot(dy,dd);return [x,p[1]+dd/k*l,p[2]-dy/k*l];};
  twin(()=>{
   if(far)return;
   // ---- side: a thin bright strip, shuts, handle ----
   if(hi){const f=[[1.010,.992],[1.50,.990],[2.00,.990],[2.55,.984],[2.72,.976]];grid(g,(close?dense(f,.10):f).map(([d,y])=>[[-.010,.001],[-.005,.009],[.005,.009],[.010,.001]].map(([v,l])=>side(d,y+v,l))),paint,PAINT,true);}
   const door=[[1.110,1.004],[1.110,.60],[1.112,.420],[1.140,.396],[1.880,.396],[1.905,.420],[1.912,.60],[1.912,1.004]];
   draw(side,close?dense(door,.10):door,.0050,shut,seal,.003);
   if(close){const y=.900;for(const v of [.520,.850])drum(side(1.098,v,.008).map((q,k)=>k===2?1.098:q),'y',[[.0005,-.034],[.011,-.032],[.011,.032],[.0005,.034]],paint,PAINT,8);
    blob(side,[[1.775,y-.010,y+.010],[1.795,y-.014,y+.014],[1.840,y-.014,y+.014],[1.858,y-.010,y+.010]],...chrome,.006,{n:8,across:3,r0:.012,r1:.012});rod([[1.840,y],[1.800,y],[1.715,y-.002]].map(([d,v])=>{const p=side(d,v,.034);return [p[0],p[1],d];}),.0085,...chrome,8);rod([side(1.840,y,0),side(1.840,y,.034)].map(p=>[p[0],p[1],1.840]),.009,...chrome,8);}
   // the two panes of a side, each in a rolled frame; the rear one runs to a point
   if(hi){const P=(d,y,l)=>{const q=pane(d,y);return [q[0]+l,q[1],q[2]];},low=FLAT+.004;
    const pane2=(ps,rx,far1=.130)=>{const n=ps.length,q=[];ps.forEach((p,i)=>{const a=ps[(i+n-1)%n],b=ps[(i+1)%n],cut=o=>{const l=Math.hypot(o[0]-p[0],o[1]-p[1]),k=Math.min(.45,p[2]/l);return [mix(p[0],o[0],k),mix(p[1],o[1],k)];},[u,v]=[cut(a),cut(b)];q.push(...range(close?5:1,t=>[(1-t)**2*u[0]+2*t*(1-t)*p[0]+t*t*v[0],(1-t)**2*u[1]+2*t*(1-t)*p[1]+t*t*v[1]]));});q.push(q[0]);
     const m=[q.reduce((s,p)=>s+p[0],0)/q.length,q.reduce((s,p)=>s+p[1],0)/q.length],hw=(Math.max(...q.map(p=>p[0]))-Math.min(...q.map(p=>p[0])))/2,hh=(Math.max(...q.map(p=>p[1]))-Math.min(...q.map(p=>p[1])))/2,out=([d,y],k)=>[d+(d-m[0])/hw*k,y+(y-m[1])/hh*k],lim=([d,y])=>{d=Math.min(rx[1],Math.max(rx[0],d));return [d,Math.min(ctx.rail(d)[1]-.001,Math.max(low-.02,y))];};
     grid(g,q.map(p=>(close?[[0,.001],[.004,.009],[.012,.012],[.022,.009],[.060,.0085],[far1,.009]]:[[0,.004],[far1,.009]]).map(([k,l])=>P(...lim(out(p,k)),l))),paint,PAINT,false);};
    pane2([[1.185,1.078,.03],[1.880,1.078,.05],[1.880,1.418,.08],[1.400,1.404,.14]],[1.080,1.931]);
    pane2([[1.972,1.082,.04],[2.480,1.094,.10],[2.600,1.170,.09],[2.380,1.350,.16],[1.972,1.416,.05]],[1.931,2.690],.260);
    if(close)draw((d,y,l)=>P(d,y,.0105),[[1.912,1.040],[1.912,ctx.rail(1.912)[1]-.020]],.0045,shut,seal,0);}
   // ---- two oval windows in the back, their rolled rims; louvres under them ----
   {const N=hero?30:close?18:9,cy=1.300,cx=.172,q=range(N,t=>{const a=t*2*Math.PI-Math.PI/2,c=Math.cos(a),s=Math.sin(a);return [cx+.132*Math.sign(c)*Math.abs(c)**.80*(1-.10*s*Math.sign(c)),cy+.094*Math.sign(s)*Math.abs(s)**.80];}),K=(k,l)=>q.map(([x,y])=>back(cx+(x-cx)*k,cy+(y-cy)*k,l));
    face([K(.02,.004),K(.55,.004),K(.97,.004)],[.018,.022,.028],kit.C(.10,.05,.7),[0,.5,1]);
    face([[1.13,0],[1.09,.009],[1.02,.010],[.96,.004]].map(([k,l])=>q.map(([x,y])=>back(Math.max(.004,cx+(x-cx)*k),cy+(y-cy)*k,l))),paint,PAINT,[0,.5,1]);}
   if(hi)for(let j=0;j<(close?(hero?11:8):4);j++){const x=close?.018+j*.030:.04+j*.082;grid(g,[1.196,1.180,1.140,1.120].map((y,i)=>[[-.0105,0],[-.004,i&&i<3?.009:.001],[.006,i&&i<3?.009:.001],[.0085,0]].map(([u,l])=>back(x+u,y,l+.0015))),paint,PAINT,false);if(close)grid(g,[1.186,1.130].map(y=>[.0085,.0135].map(u=>back(x+u,y,.0025))),deep,seal,false);}
   // the foot of the roof's back, carried down to the tail under the seam
   if(hi)face(range(close?12:6,t=>{const x=.445*t,d=.095*(x/.43)**2;return [back(x,1.175,-.002),back(x,1.160,.003),at(x,Math.max(BACK(3.078),skinAt(3.078-d,x))+.012,3.078-d),at(x,skinAt(3.115-d,x)+.010,3.115-d),at(x,skinAt(3.150-d,x)+.005,3.150-d),at(x,skinAt(3.160-d,x)-.004,3.160-d)];}),paint,PAINT,[0,1,.6]);
   draw(tail,close?dense(HATCH,.06):HATCH,.0065,shut,seal,.004);
  });
  if(!far){
   // the skirt below the tail
   grid(g,range(close?18:6,t=>{const x=mix(-.44,.44,t);return [[.570,3.500],[.530,3.543],[.480,3.552],[.425,3.530],[.405,3.480]].map(([y,d])=>at(x,mix(y,.560,.92*Math.abs(x/.44)**2.4),d-.080*Math.abs(x/.44)**3));}),paint,PAINT,true);
   // ---- the open roof: a dark well in a rolled frame, the bars of the cage across it ----
   {const P=(t,u,l)=>{const p=screen(1,t,u),q=screen(1,Math.min(1,t+.02),u),r=screen(1,Math.max(0,t-.02),u),dy=q[1]-r[1],dd=q[2]-r[2],k=Math.hypot(dy,dd);return [p[0],p[1]+dd/k*l,p[2]-dy/k*l];},n=close?5:2,box4=own?[-.70,.70,.315,.900]:[-.70,.70,.070,.600],r=(o,l)=>{const p=rounded([box4[0]-o,box4[1]+o,box4[2]-o*.8,box4[3]+o*.8],.07+o,n);return [...p,p[0]].map(([u,t])=>P(t,u,l));};
    face(range(close?(hero?14:8):5,v=>{const t=mix(box4[2],box4[3],v),e=Math.min(t-box4[2],box4[3]-t),w=.70-.07*(1-Math.sqrt(1-(1-Math.min(1,Math.max(0,e)/.07))**2));return range(close?(hero?14:8):5,q=>P(t,mix(-w,w,q),.007));}),[.0030,.0034,.0040],satin,U);
    if(hi){for(const t of own?[.47,.72]:[.20,.46])g.tube(range(7,q=>P(t,mix(-.68,.68,q),.010)),.0150,.0150,{sides:close?8:4,c:coal,m:gloss,up:[0,1,0]});if(close)for(const s of [-1,1])g.tube([P(own?.47:.20,s*.60,.012),P(own?.72:.46,s*.02,.012)],.0120,.0120,{sides:7,c:coal,m:gloss,up:[0,1,0]});}
    if(hi)face([r(.050,.001),r(.040,.012),r(.010,.013),r(-.004,.006)],paint,PAINT,U);}
  }
  // ==== everything so far moves to its place on the cut-down car; what turns with the road wheels stays ====
  for(let i=0;i<g.n;i++){const o=i*17,f=g.v[o+16];if(f===1||f===2)continue;
   const [d,a]=LONG(g.v[o+2]-dz(0)),[y,b]=TALL(g.v[o+1],HIGH),n=[g.v[o+3],g.v[o+4]/b,g.v[o+5]/a],l=Math.hypot(...n)||1;g.v[o+1]=y;g.v[o+2]=dz(d);for(let k=0;k<3;k++)g.v[o+3+k]=n[k]/l;
   if(f){g.v[o+14]=TALL(g.v[o+14],HIGH)[0];g.v[o+15]=dz(LONG(g.v[o+15]-dz(0))[0]);}}
  // ==== from here in the car's own measures ====
  const form=(x,rows,c,m,{e=4,seg=16}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?10:hi?7:5,sub:1,c,m}),nn=close?(hero?14:8):hi?4:3;
  // the periscope: a square horn that leans forward over the open roof
  form(0,[[2.235,.330,1.905,2.085],[2.245,.350,1.895,2.100],[2.330,.345,1.835,2.096],[2.440,.340,1.745,2.030],[2.570,.330,1.660,1.890],[2.690,.312,1.560,1.750],[2.810,.250,1.480,1.590]].map(([d,w,b,h])=>[d,w,own?b-.075:b,h]),paint,PAINT,{e:6,seg:24});
  face([1.918,2.074].map(y=>[-.148,.148].map(x=>at(x,y,2.2335))),deep,grille,F);
  if(close)for(let j=0;j<4;j++)box(0,1.944+j*.035,2.231,.290,.007,.006,...silver);
  // the floor and the pan, the axles, trailing arms
  box(0,.500,1.72,1.18,.05,2.10,ink,satin);
  for(const [d,R] of [[F0,G.rF],[R0,G.rR]])rod([[-.62,R,d],[.62,R,d]],.045,coal,gloss,nn);
  if(hi)twin(()=>{for(const y of [.360,.470])rod([[.200,y,F0],[.560,y+.02,F0-.02]],.030,...bright,nn);rod([[.420,.500,.700],[.520,.430,F0]],.024,coal,gloss,nn);rod([[.500,.480,2.300],[.560,.420,R0]],.034,coal,gloss,nn);
   for(const d of [F0-.06,R0+.07]){rod([[.500,.420,d],[.450,.820,d+.02]],.030,...bright,nn);if(close)for(let j=0,m=hero?8:4;j<m;j++)drum([mix(.494,.462,j/7*7/(m-1)*(m-1)/7),mix(.480,.740,j/7),d+.01],'y',[[.030,-.008],[.050,-.006],[.050,.006],[.030,.008]],lampRed,gloss,hero?14:8);}});
  // plated tubes along the sills with their ends turned in
  twin(()=>{rod([[.560,.505,1.030],[.690,.470,1.110],[.700,.465,1.300],[.700,.465,2.180],[.690,.470,2.350],[.560,.505,2.430]],.050,...bright,hero?16:close?9:5);if(hi)rod([[.600,.545,1.240],[.600,.545,2.240]],.026,...bright,nn);});
  // a bar and a skid plate under the nose, two lamps on it, small amber lamps on the wings
  rod([[-.420,.640,.300],[-.340,.665,.205],[0,.670,.190],[.340,.665,.205],[.420,.640,.300]],.026,...bright,nn);
  if(hi)rod([[-.300,.500,.300],[-.270,.535,.215],[0,.540,.205],[.270,.535,.215],[.300,.500,.300]],.022,...bright,nn);
  face([[.655,.215],[.545,.215],[.440,.330],[.430,.520]].map(([y,d])=>[-.26,0,.26].map(x=>at(x,y,d))),...silver,[0,-.4,-1]);
  twin(()=>{const o=[.200,.780,.225];drum(o,'z',[[.0005,.075],[.060,.060],[.092,.020],[.098,-.006],[.090,-.016],[.082,-.008]],...chrome,close?(hero?26:14):hi?8:6);drum(o,'z',[[.0005,-.026],[.050,-.020],[.084,-.008]],clear,LENS,close?(hero?26:14):hi?8:6);
   if(hi)rod([[.200,.690,.240],[.200,.665,.205]],.012,...bright,6);
   const p=[.700,1.040,.265];form(p[0],[[p[2]-.040,.050,1.010,1.040],[p[2],.075,1.000,1.075],[p[2]+.060,.060,1.050,1.100]],[.95,.42,.04],LIGHT,{e:2.6,seg:10});
   form(.735,[[3.255,.070,.930,1.000],[3.300,.080,.900,.990],[3.335,.060,.880,.950]],lampRed,LIGHT,{e:2.6,seg:10});});
  // ==== the bare flat four under the tail: case, cooling shroud, two finned barrels a side, headers up into a stinger ====
  {const Y=.700,Q=3.170;
   form(0,[[Q-.22,.26,Y-.13,Y+.10],[Q-.20,.30,Y-.15,Y+.12],[Q+.08,.30,Y-.15,Y+.12],[Q+.10,.26,Y-.13,Y+.10]],...silver,{e:5});
   form(0,[[Q-.03,.50,Y+.10,Y+.345],[Q-.015,.54,Y+.08,Y+.365],[Q+.065,.54,Y+.08,Y+.365],[Q+.080,.50,Y+.10,Y+.345]],...bright,{e:4,seg:22});
   drum([0,Y+.225,Q+.080],'z',[[.112,-.01],[.112,.012],[.100,.014],[.096,.002],[.0005,.002]],...bright,close?(hero?28:16):hi?9:6);
   if(hi)for(let j=0;j<(close?9:5);j++){const a=j*2*Math.PI/(close?9:5);rod([[.030*Math.cos(a),Y+.225+.030*Math.sin(a),Q+.090],[.092*Math.cos(a+.3),Y+.225+.092*Math.sin(a+.3),Q+.088]],.0070,deep,satin,4);}
   drum([0,Y-.020,Q+.110],'z',[[.0005,.030],[.030,.028],[.060,.022],[.092,.020],[.096,.002],[.092,-.014]],...bright,close?(hero?24:14):hi?8:6);
   if(hi){twin(()=>{rod([[.093,Y-.010,Q+.112],[.112,Y+.225,Q+.100]],.008,ink,rubber,5);
     for(const d of [Q-.140,Q+.020]){for(let j=0;j<(hero?6:3);j++){const x=.170+j*(hero?.024:.050);drum([x,Y-.015,d],'x',[[.044,-.006],[.072,-.004],[.072,.004],[.044,.006]],[.36,.37,.39],METAL,hero?16:8);}}
     form(.350,[[Q-.215,.075,Y-.08,Y+.045],[Q-.205,.090,Y-.09,Y+.055],[Q+.085,.090,Y-.09,Y+.055],[Q+.095,.075,Y-.08,Y+.045]],...bright,{e:5});
     // a carburettor on its own tall stack each side
     rod([[.235,Y+.05,Q-.060],[.255,Y+.180,Q-.060]],.030,...bright,nn);drum([.260,Y+.180,Q-.060],'y',[[.040,0],[.040,.070],[.054,.078],[.054,.130],[.046,.136],[.0005,.138]],...bright,hero?18:9);});
    twin(()=>{for(const [j,d] of [Q-.140,Q+.020].entries())rod([[.330,Y-.080,d],[.360,Y-.190,d+.030],[.300,Y-.215,Q+.120+j*.02],[.130-j*.05,Y-.140+j*.02,Q+.235],[.050-j*.02,Y+.020,Q+.250]],.024,...bright,hero?10:nn);});}
   // the stinger
   rod([[0,Y-.060,Q+.245],[0,Y+.060,Q+.250],[0,Y+.300,Q+.262],[0,Y+.500,Q+.300]],.032,...bright,hero?14:nn);drum([0,Y+.500,Q+.300],'y',[[.032,-.02],[.038,.010],[.031,.012],[.027,-.04],[.0005,-.05]],...bright,close?16:8);
   // the hoop of tube round it
   if(hi)twin(()=>{rod([[.420,.640,3.080],[.440,.560,3.300],[.340,.560,3.420],[0,.560,3.440]],.022,...bright,nn);rod([[.440,.560,3.300],[.400,.900,3.330],[.300,.960,3.340],[.300,.930,3.200]],.020,...bright,nn);});
  }
  if(own&&close)for(const k of [0,1])hoop(ctx,k,hero?[[.094,-.034],[.090,-.012],[.074,-.005],[.040,-.002],[.034,.006],[.0005,.008]]:[[.090,-.012],[.0005,.004]],...bright);
  // blocks round the shoulders of all four tyres, white words on their walls
  if(close){const {turning,block,branded}=parts26(kit),n=hero?22:8;
   for(const k of [0,1])for(const q of [-1,1])turning(ctx,k,q,()=>{const z=k?G.zr:G.zf,R=k?G.rR:G.rF,X=q*(k?G.trackR:G.trackF)/2,W=k?G.wR:G.wF;for(let j=0;j<n;j++)for(const t of [-1,1]){const a=(j+(t>0?.5:0))*2*Math.PI/n,co=Math.cos(a),si=Math.sin(a);block(g,(u,v,h)=>[X+t*W*.30+v,R+(R-.022+h)*co-u*si,z+(R-.022+h)*si+u*co],W*.42,2*Math.PI*R/n*.56,.030);}});
   if(hero)for(const k of [0,1]){const R=k?G.rR:G.rF;branded(ctx,k,own?'CHARITY RUN':'DUST RUN',R*(own?.745:.700),.052,own?.470:.340,Math.PI*.5);branded(ctx,k,own?'2003':'SANDPIT',R*(own?.745:.700),.052,own?.170:.300,-Math.PI*.5);}}
 },
 };
}

export function openers03d(kit,{carve}){
 return {
 // The bonnet tips forward round the engine, about the foot of the nose.
 bajabug(ctx,parts){
  carve(ctx,[{pick:(c,t)=>t>=parts.features&&t<ctx.frame,hinge:[10,0,.505,.235]}],kit);
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES03D,wheels:WHEELS03D,features:features03d,openers:openers03d};
