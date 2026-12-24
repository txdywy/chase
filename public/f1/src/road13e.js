// The drag-strip Beetle of the 2013 Red Line Club releases, over the body of the Kawa-Bug in road24i.js: orange wings and
// sills, a V8 under the bonnet with six trumpets standing out of it, a tall wing, a parachute and a wheelie bar behind.
// From photographs of the casting; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {blownV8} from './road22d.js?v=1';
import {BUG,SHAPES24I} from './road24i.js?v=2';
const {along,skinAt,BONNET,BACK,CORE,LID,WING,WIDE,HATCH}=BUG;
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
// Where the bonnet ends, ahead of the trumpets.
const LIDEND=.745;

export const SHAPES13E={
 dragbug:{...SHAPES24I.kawabug,crown:-.107,trimming:['#17181b','#2a2c31',true]},
};
export const WHEELS13E={
 // plated discs with a ring of small holes round a big hub, deeper behind
 dragbug:{polished:true,bright:true,count:10,lip:.030,holes:[.108,.0110,1],dish:.030,caliper:'#33363a',cap:'#d9dcdf'},
};

export function features13e(kit){
 const {C,LIGHT,LENS,CHROME,METAL,black,steel,rubber,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{branded}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),flat=C(.20,.06,.86),deep=[.004,.005,.007],ink=[.010,.011,.013],clear=[.80,.81,.82],chrome=[steel,CHROME],bright=[[.76,.76,.77],C(.17,.90,.45)],lampRed=[.62,.05,.012],orange=[.90,.150,.014];
 return {
 dragbug(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,screen,pane,dz,line,twin,blob}=ctx;
  const at=(x,y,d)=>[x,y,dz(d)],hubs=[[S.front,G.rF],[S.front+G.WB,G.rR]],RO=[G.rF+.030,G.rR+.016];
  twin(()=>{
   // ---- the wings: a crown over each wheel that rolls over into a flat side round the opening ----
   for(const k of [0,1]){
    const R=RO[k],n=hero?40:close?24:hi?8:6,p=k?WING[1].map(([d,y])=>[d,y+.066*Math.exp(-(((d-2.98)/.34)**2))]):WING[0],[hd,hy]=hubs[k],dir=k?1:-1;
    const X=along(p.map((q,i)=>[i,q[0]])),Y=along(p.map((q,i)=>[i,q[1]])),m=p.length-1;
    const rows=range(n,t=>{
     const i=t*m,d=X(i),y=Y(i),e=.02,[dd,dy]=[X(Math.min(m,i+e))-X(Math.max(0,i-e)),Y(Math.min(m,i+e))-Y(Math.max(0,i-e))],l=Math.hypot(dd,dy),nd=dy/l*-dir*-1,ny=-dd/l*-dir*-1;
     const xo=WIDE[k](d)+k*.012,xi=Math.min(CORE(d)-(k?.05:.12*(1-smooth((d-.05)/.3))+.05),xo-.10);
     // the edge of the opening: round the wheel, then straight down to the hem
     const a=Math.PI*t,c0=dir*Math.cos(a),s0=Math.sin(a),low=.118,ey=Math.max(low,hy+R*s0),ed=ey>hy?hd+R*c0:hd+dir*Math.sign(Math.cos(a))*R;
     const y2=s0<.32?mix(low,hy+R*.32,s0/.32):hy+R*s0,d2=s0<.32?hd+Math.sign(c0)*mix(R*1.0,R*Math.sqrt(1-.32**2),s0/.32):ed;
     const sec=[[0,-.012],[.30,0],[.55,0],[.74,-.010],[.88,-.036],[.96,-.076],[1,-.130]].filter((_,j)=>hi||[0,2,4,6].includes(j));
     const pts=sec.map(([u,o])=>at(mix(xi,xo,u),y+ny*o,d+nd*o)),z=pts.at(-1);
     return [...pts,...[.55,1].map(v=>at(xo-.004*v,mix(z[1],y2,v),mix(z[2]-dz(0),d2,v))),at(xo-.026,y2+.004,d2),at(xo-.030,y2+.012,d2)];
    });
    grid(g,rows,orange,flat,k===1);
    grid(g,rows.map(r=>{const q=r.at(-1);return [q,[.42,q[1],q[2]]];}),black,rubber,k===0);
   }
  });
  const {rod,box,drum}=shop(ctx),{line:draw}=ctx,shut=tint(paint,.15),n1=close?(hero?26:15):hi?8:5;
  // The skin seen from ahead and from behind: x and height, found by halving along the car.
  const find=(f,y,a,b)=>{for(let k=0;k<18;k++){const m=(a+b)/2;if((f(m)-y)*(f(b)-y)>0)b=m;else a=m;}return (a+b)/2;};
  const skin=(f,y,x,a,b,l)=>{const d=find(q=>f(q,x),y,a,b),e=.004,s=(f(d+e,x)-f(d-e,x))/(2*e),t=(f(d,x+e)-f(d,x-e))/(2*e),k=Math.hypot(1,s,t);return at(x-t/k*l,y+l/k,d-s/k*l);};
  const nose=(x,y,l=0)=>y<.345?front(x,y,l):skin(skinAt,y,Math.min(x,.95*CORE(.3)),0,1.05,l);
  const tail=(x,y,l=0)=>y<.36?rear(x,y,l):skin(skinAt,y,x,3.215-.100*(x/.43)**2,3.677,l);
  const back=(x,y,l=0)=>{let t=0,u=0,p=[0,0,0];for(let k=0;k<8;k++){t=find(q=>screen(2,q,u)[1],y,0,1);p=screen(2,t,1);u=x/p[0];}p=screen(2,t,u);const q=screen(2,Math.min(1,t+.02),u),r=screen(2,Math.max(0,t-.02),u),dy=q[1]-r[1],dd=q[2]-r[2],k=Math.hypot(dy,dd);return [x,p[1]+dd/k*l,p[2]-dy/k*l];};
  const ring=(cx,cy,rx,ry,n,e=1)=>range(n,t=>{const a=t*2*Math.PI,c=Math.cos(a),q=Math.sin(a);return [cx+rx*Math.sign(c)*Math.abs(c)**e,cy+ry*Math.sign(q)*Math.abs(q)**e];});
  twin(()=>{
   // ---- lamps: round white lenses in bright rings, let into the crowns of the wings ----
   {const o=[.532,.545,.108],prof=far?[[.0005,-.055],[.105,-.03],[.112,.06]]:[[.117,-.006],[.121,.020],[.112,.075],[.092,.150],[.060,.230]];
    drum(o,'z',prof,far?clear:orange,far?LENS:flat,n1);
    if(hi){drum(o,'z',[[.101,-.016],[.111,-.024],[.119,-.014],[.117,-.004]],...chrome,n1);drum(o,'z',[[.0005,-.052],[.050,-.047],[.085,-.034],[.103,-.016]],clear,LENS,n1);}
    if(close)for(const x of [-.070,-.047,-.024,0,.024,.047,.070]){const h=Math.sqrt(.098**2-x*x);grid(g,[-1,-.5,0,.5,1].map(v=>[-.0025,.0025].map(w=>{const y=v*h,r=Math.min(1,Math.hypot(x,y)/.103);return at(o[0]+x+w,o[1]+y,o[2]-.053+.036*r**2.4);})),[.50,.51,.53],enamel);}}
   // ---- tail lamps, round, their lower halves red ----
   {const o=[.560,.500,3.436];drum(o,'z',far?[[.055,-.04],[.050,.03],[.0005,.045]]:[[.034,-.130],[.058,-.060],[.068,.004],[.067,.024],[.061,.036],[.053,.034]],far?lampRed:orange,far?LIGHT:flat,n1);
    if(hi){drum(o,'z',[[.054,.032],[.056,.042],[.049,.047],[.045,.038]],...chrome,n1);drum(o,'z',[[.047,.038],[.030,.050],[.0005,.054]],[.16,.17,.18],LENS,n1);grid(g,range(close?10:5,t=>{const a=Math.PI*(1+t);return [0,.6,1].map(r=>at(o[0]+.043*r*Math.cos(a),o[1]-.004+.040*r*Math.sin(a),o[2]+.0565-.014*r*r));}),lampRed,LIGHT,true);}}
   // ---- sills: a fat orange step from wing to wing, four plated stubs through each ----
   grid(g,[1.100,1.30,1.90,2.30,2.540].filter((_,i)=>!far||i%4===0).map(d=>[[.630,.262],[.690,.246],[.730,.222],[.756,.196],[.766,.150],[.762,.104],[.740,.082],[.630,.078]].map(([x,y])=>at(x,y,d))),orange,flat,true);
   if(!far)for(let j=0;j<4;j++){const d=1.330+j*.112;rod([[.640,.235,d-.05],[.735,.205,d],[.790,.130,d+.055],[.800,.075,d+.085]],.0370,...bright,hero?14:close?9:hi?5:4);if(close)drum([.800,.0745,d+.0855],'y',[[.031,.002],[.0005,.004]],deep,grille,10);}
   if(far)return;
   // ---- side: shuts, handle, the two panes ----
   const door=[[1.180,.795],[1.180,.40],[1.182,.200],[1.215,.168],[2.050,.168],[2.092,.200],[2.100,.40],[2.100,.795]];
   draw(side,close?dense(door,.10):door,.0050,shut,seal,.003);
   if(close){for(const y of [.300,.640])drum(side(1.168,y,.008).map((v,k)=>k===2?1.168:v),'y',[[.0005,-.034],[.011,-.032],[.011,.032],[.0005,.034]],paint,PAINT,8);
    const y=.720;if(close)blob(side,[[1.965,y-.010,y+.010],[1.985,y-.014,y+.014],[2.030,y-.014,y+.014],[2.048,y-.010,y+.010]],...chrome,.006,{n:8,across:3,r0:.012,r1:.012});rod([[2.030,y],[1.990,y],[1.905,y-.002]].map(([d,v])=>{const p=side(d,v,.034);return [p[0],p[1],d];}),.0085,...chrome,8);rod([side(2.030,y,0),side(2.030,y,.034)].map(p=>[p[0],p[1],2.030]),.009,...chrome,8);}
   // the rear edge of the door on the glass, and a bright bead round the two panes
   if(hi){const P=(d,y,l)=>{const q=pane(d,y);return [q[0]+l,q[1],q[2]];};
    // each pane in a frame of its own, every corner rounded; the rear one runs to a point
    const pane2=(ps,rx)=>{const n=ps.length,q=[];ps.forEach((p,i)=>{const a=ps[(i+n-1)%n],b=ps[(i+1)%n],cut=o=>{const l=Math.hypot(o[0]-p[0],o[1]-p[1]),k=Math.min(.45,p[2]/l);return [mix(p[0],o[0],k),mix(p[1],o[1],k)];},[u,v]=[cut(a),cut(b)];q.push(...range(close?5:1,t=>[(1-t)**2*u[0]+2*t*(1-t)*p[0]+t*t*v[0],(1-t)**2*u[1]+2*t*(1-t)*p[1]+t*t*v[1]]));});q.push(q[0]);
     const m=[q.reduce((s,p)=>s+p[0],0)/q.length,q.reduce((s,p)=>s+p[1],0)/q.length],hw=(Math.max(...q.map(p=>p[0]))-Math.min(...q.map(p=>p[0])))/2,hh=(Math.max(...q.map(p=>p[1]))-Math.min(...q.map(p=>p[1])))/2,out=([d,y],k)=>{return [d+(d-m[0])/hw*k,y+(y-m[1])/hh*k];},lim=([d,y])=>{d=Math.min(rx[1],Math.max(rx[0],d));return [d,Math.min(ctx.rail(d)[1]-.001,Math.max(.772,y))];};
     grid(g,q.map(p=>(close?[[0,.001],[.004,.007],[.020,.009],[.060,.0085],[.130,.009]]:[[0,.004],[.130,.009]]).map(([k,l])=>P(...lim(out(p,k)),l))),paint,PAINT,false);};
    pane2([[1.262,.868,.03],[2.076,.868,.05],[2.076,1.196,.09],[1.560,1.188,.16]],[1.150,2.139]);
    pane2([[2.186,.868,.04],[2.690,.868,.12],[2.800,.930,.09],[2.560,1.120,.16],[2.186,1.192,.05]],[2.139,2.860]);
    if(close)draw((d,y,l)=>P(d,y,.0105),[[2.118,.830],[2.118,ctx.rail(2.118)[1]-.020]],.0045,shut,seal,0);}
   // ---- split windows in the back, each in a rolled rim ----
   {const N=hero?26:close?16:hi?9:6,q=ring(.146,1.108,.128,.066,N,.72);
    grid(g,[[.02,.004],[.55,.004],[.96,.004]].map(([k,l])=>q.map(([x,y])=>back(.146+(x-.146)*k,1.108+(y-1.108)*k,l))),[.018,.022,.028],kit.C(.10,.05,.7),false);
    grid(g,[[1.16,1.24,.000],[1.10,1.16,.009],[1.02,1.04,.010],[.95,.94,.004]].map(([a,b,l])=>q.map(([x,y])=>back(Math.max(.002,.146+(x-.146)*a),1.108+(y-1.108)*b,l))),paint,PAINT,true);}
   // louvres under them
   if(hi)for(let j=0;j<(close?11:4);j++){const x=close?.018+j*.030:.04+j*.082;grid(g,[1.006,.990,.950,.930].map((y,i)=>[[-.0105,0],[-.004,i&&i<3?.009:.001],[.006,i&&i<3?.009:.001],[.0085,0]].map(([u,l])=>back(x+u,y,l+.0015))),paint,PAINT,false);if(close)grid(g,[.996,.940].map(y=>[.0085,.0135].map(u=>back(x+u,y,.0025))),deep,seal,false);}
   // the line where roof and tail meet, the engine lid's shut
   if(hi)grid(g,range(close?14:6,t=>{const x=.425*t,d=3.205-.095*(x/.43)**2,y=BACK(3.205)+.006;return [[-.010,.004],[-.004,.010],[.006,.009],[.014,-.004]].map(([u,l])=>at(x,mix(y,skinAt(3.225-.095*(x/.43)**2,x),unit((u+.010)/.024))+l,d+u*1.2));}),paint,PAINT,true);
   draw(tail,close?dense(HATCH,.06):HATCH,.0065,shut,seal,.004);
  });
  // ---- bonnet: shut line, a bright strip down the middle, its handle ----
  {const q=[...range(close?16:5,t=>{const y=mix(.330,skinAt(LIDEND,LID(LIDEND)),t),d=find(q=>skinAt(q,LID(q)),y,0,1.04);return [LID(d),d];}),[LID(LIDEND),LIDEND]];
   const f=(x,d,l)=>{const p=bonnet(d,x);return [p[0],p[1]+l,p[2]-l*.4];};
   if(hi){twin(()=>grid(g,q.map(([x,d])=>[-.0045,.0045].map(w=>f(x+w*(.8+.4*unit((.2-d)/.2)),d,.0030))),shut,C(PAINT[1],.30,PAINT[3])));draw((x,d,l)=>f(x,d,l),range(8,t=>[mix(-LID(LIDEND),LID(LIDEND),t),LIDEND]),.0050,shut,seal,.0025);}
   if(hi)g.tube([[.362,.002],[.378,.016],[.430,.021],[.482,.016],[.500,.002]].map(([y,l])=>nose(0,y,l)),.010,.010,{sides:close?8:5,c:steel,m:CHROME,up:[1,0,0]});}
  // Aprons under the nose and the tail; tail pipes.
  grid(g,range(close?14:6,t=>{const x=mix(-.50,.50,t);return [[.335,.018],[.240,-.004],[.120,.020],[.085,.050]].map(([y,d])=>at(x,Math.min(y,.335-.10*(x/.5)**2),d+.05*(x/.5)**4-.022));}),orange,flat,false);
  grid(g,range(close?18:6,t=>{const x=mix(-.52,.52,t);return [[.356,3.640],[.300,3.672],[.266,3.680],[.150,3.670],[.110,3.640]].map(([y,d])=>at(x,y,d-.130*Math.abs(x/.52)**3));}),paint,PAINT,true);
  // Parachute: a black pack strapped to the tail, orange tapes round it, a ring to pull.
  g.loft([[3.200,.26],[3.230,.33],[3.460,.36],[3.530,.33],[3.550,.25]].map(([d,w])=>({x:0,z:dz(d),w,bot:.600-.5*(w-.25)*.6,top:.805+.5*(w-.25)*.6,e:3.2})),{seg:far?6:close?22:10,sub:1,c:ink,m:satin});
  if(hi){for(const x of [-.085,.085])g.loft([[3.200,.612,.793],[3.235,.572,.833],[3.460,.560,.845],[3.535,.572,.833],[3.556,.615,.790]].map(([d,b,q])=>({x,z:dz(d),w:.040,bot:b,top:q,e:8})),{seg:close?10:6,sub:1,c:orange,m:satin});
   drum([0,.702,3.550],'z',[[.0005,.012],[.030,.012],[.036,.006],[.036,-.01]],...chrome,close?16:8);}
  // ---- the wing: two plates in the body's colour that grow out of the roof, a blade between a pair of end plates ----
  twin(()=>{
   const X=.330,out=[[2.700,1.150],[2.900,1.175],[3.120,1.205],[3.260,1.235],[3.250,1.170],[3.170,1.080],[3.105,.960],[3.060,.890]],roof=[[2.700,1.120],[2.800,1.060],[2.900,1.000],[2.980,.960],[3.000,.930],[3.020,.910],[3.040,.900],[3.050,.880]];
   for(const s of [-1,1])grid(g,out.map((p,i)=>[p,roof[i]].map(([d,y])=>at(X+s*.011,y,d))),paint,PAINT,s<0);
   if(!far){grid(g,out.map(([d,y])=>[-1,1].map(s=>at(X+s*.011,y,d))),paint,PAINT,true);}
   // blade: thick at its front edge, hollow above, a turned-up lip behind
   const sec=[[3.110,1.190],[3.095,1.215],[3.115,1.240],[3.210,1.258],[3.330,1.300],[3.450,1.372],[3.545,1.450],[3.560,1.452],[3.555,1.435],[3.440,1.335],[3.320,1.262],[3.200,1.212],[3.110,1.190]].filter((_,i)=>!far||i%3===0);
   grid(g,sec.map(([d,y])=>(far?[0,.505]:[0,.25,.505]).map(x=>at(x,y,d))),orange,flat,true);
   grid(g,sec.slice(far?2:6,far?3:9).map(([d,y])=>[0,.507].map(x=>at(x,y+.004,d+.003))),paint,PAINT,true);
   // end plates with rounded corners
   const P=[[3.120,1.165],[3.085,1.200],[3.095,1.270],[3.150,1.390],[3.185,1.415],[3.585,1.478],[3.620,1.462],[3.618,1.360],[3.580,1.235],[3.540,1.205]],c=[3.350,1.310],ring=[...P,P[0]];
   for(const s of [-1,1])grid(g,[1,.02].map(k=>ring.map(([d,y])=>at(.514+s*.009,mix(c[1],y,k),mix(c[0],d,k)))),paint,PAINT,s>0);
   if(hi)grid(g,ring.map(([d,y])=>[-1,1].map(s=>at(.514+s*.009,y,d))),paint,PAINT,false);
   if(close)for(const [d,y] of [[3.17,1.245],[3.36,1.325],[3.50,1.410]])drum([.523,y,d],'x',[[.011,-.002],[.010,.006],[.0005,.008]],...chrome,8);
   if(close)rod([[X+.012,1.205,3.180],[.500,1.235,3.200]],.012,...bright,7);
   // ---- wheelie bar: two long links to a cross tube with small rollers ----
   rod([[.250,.300,3.300],[.120,.215,3.980]],.0165,...bright,close?8:4);if(hi)rod([[.270,.160,3.300],[.120,.205,3.980]],.0140,...bright,close?8:4);
   drum([.105,.205,4.000],'x',[[.0005,-.030],[.062,-.028],[.070,-.018],[.070,.018],[.062,.028],[.0005,.030]],...bright,close?18:7);
   if(close)rod([[.175,.270,3.700],[.180,.185,3.700]],.011,...bright,6);
  });
  if(hi)rod([[-.140,.205,4.000],[.140,.205,4.000]],.0140,...bright,close?8:5);
  // ---- the induction: a black block through the bonnet, six plated trumpets that curve forward out of it ----
  g.loft([[.775,.300],[.790,.340],[1.030,.350],[1.050,.320]].map(([d,w])=>({x:0,z:dz(d),w,bot:.800,top:.988+(d>1.02?-.004:0),e:6})),{seg:far?6:close?16:hi?8:6,sub:1,c:ink,m:satin});
  if(!far)twin(()=>{for(let j=0;j<3;j++){const d=.825+j*.082,x=.085;rod([[x,.960,d+.075],[x,1.030,d+.070],[x,1.075,d+.040],[x,1.098,d-.012],[x,1.110,d-.075]],.0330,...bright,hero?14:close?9:hi?5:4);
    drum([x,1.112,d-.083],'z',[[.034,.02],[.041,-.004],[.037,-.010],[.031,-.004],[.028,.03]],...bright,hero?18:close?12:hi?7:5);if(hi)drum([x,1.112,d-.083],'z',[[.030,.012],[.0005,.013]],deep,grille,8);}
   if(close)rod([[.140,1.000,.840],[.140,1.010,1.040]],.0085,...bright,6);});
  if(hero)branded(ctx,1,'VELTRIX',G.rR-.050,.036,.62,-.7);
 },
 };
}

export function openers13e(kit,{lid,tools,moving,each}){
 const {C,CHROME,METAL,black,steel,rubber,enamel,grille,range,grid,pair,tint}=kit,club=clubTools(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),ink=[.012,.013,.015],bright=[[.76,.76,.77],C(.17,.90,.45)];
 return {
 // The bonnet tips forward about the foot of the nose; the trumpets stay on the engine.
 dragbug(ctx,parts){
  const {g,dz,paint,PAINT}=ctx,{box,rod,pipe,drum,cap}=tools(ctx),hinge=[10,0,.345,.040];
  lid(ctx,parts,{outline:[[0,.030],...range(9,t=>{const d=mix(.045,LIDEND,t**1.3);return [LID(d)-.002,d];}),[0,LIDEND]],hinge,floor:.300,narrow:.40,from:.120,lining:[tint(paint,.6),PAINT],
   ribs:[[.014,range(10,t=>[mix(.090,.340,t),mix(.180,.690,t)])],[.012,range(6,t=>[.310*t,.660])]]});
  blownV8(kit,{...ctx,hero:false},club,{D:.560,Y:.560});
  // the mouth of the blower under its cover, a cooler in the nose, battery, a tank and hoses
  box(0,.722,.560,.230,.022,.330,...bright);each(3,.44,.68,d=>drum([0,.735,d],'y',[[.046,0],[.046,.016],[.036,.020],[.0005,.020]],...bright,16));
  box(0,.440,.170,.360,.200,.040,ink,grille);
  pair(g,()=>{rod([[.165,.520,.180],[.235,.560,.260],[.210,.540,.330]],.018,ink,rubber,8);each(4,.40,.72,d=>rod([[.260,.500,d],[.330,.440,d+.02],[.350,.330,d+.06]],.020,...bright,8));});
  drum([-.330,.520,.300],'y',[[.050,-.16],[.050,.030],[.036,.044],[.0005,.046]],[.50,.03,.02],enamel,16);cap(-.330,.566,.300,.020,steel,CHROME);
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES13E,wheels:WHEELS13E,features:features13e,openers:openers13e};
