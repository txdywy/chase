// The slant-winged racing Beetle of the toy fairs, a gift car of 2018, over the body of the Kawa-Bug in road24i.js: white wings drawn out into a
// wedge behind each front wheel and a long pod behind each rear one, a low blade across the tail between two square plates, throats standing
// beside the engine lid. From photographs of the casting; no scans, third-party meshes or badges, and the marks on it are invented.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {BUG,SHAPES24I,openers24i} from './road24i.js?v=2';
const {along,skinAt,BACK,CORE,LID,HATCH}=BUG;
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
// Where the bonnet ends, ahead of the screen.
const LIDEND=1.045;
// Each wing: pairs of [station, height] on its crown and on the lower edge of its side, from the front back; how far out it stands; where its
// inner foot is.
const WINGS=[
 [[[-.020,.160],[.170,.160]],[[-.014,.300],[.168,.250]],[[.030,.440],[.172,.360]],[[.100,.575],[.205,.480]],[[.207,.690],[.285,.610]],[[.340,.760],[.390,.685]],[[.480,.793],[.495,.722]],[[.620,.795],[.620,.724]],[[.800,.772],[.765,.672]],[[1.000,.722],[.882,.572]],[[1.180,.657],[.942,.462]],[[1.340,.585],[.962,.360]],[[1.550,.488],[.970,.240]],[[1.735,.394],[.985,.100]],[[1.730,.330],[1.180,.092]],[[1.700,.210],[1.420,.090]],[[1.670,.095],[1.650,.090]]],
 [[[2.490,.090],[2.550,.090]],[[2.505,.250],[2.548,.250]],[[2.545,.394],[2.556,.370]],[[2.600,.525],[2.590,.480]],[[2.676,.640],[2.652,.585]],[[2.770,.735],[2.750,.685]],[[2.880,.790],[2.862,.738]],[[3.020,.812],[2.967,.752]],[[3.156,.806],[3.080,.735]],[[3.280,.780],[3.190,.680]],[[3.396,.737],[3.285,.590]],[[3.530,.655],[3.350,.480]],[[3.670,.566],[3.380,.360]],[[3.910,.468],[3.395,.250]],[[4.170,.425],[3.420,.140]],[[4.185,.350],[3.760,.185]],[[4.180,.262],[4.150,.245]]]];
const OUT=[along([[-.02,.660],[.05,.745],[.15,.805],[.30,.835],[.62,.850],[1.10,.850],[1.74,.835]]),along([[2.49,.840],[2.70,.880],[3.00,.900],[3.40,.895],[3.80,.870],[4.19,.820]])];

export const SHAPES18K={
 kafer:{...SHAPES24I.kawabug,crown:.001,trimming:['#17181b','#2a2c31',true]},
};
export const WHEELS18K={
 // a dark mesh of fine spokes deep in a dark rim
 kafer:{count:16,width:.0085,lip:.020,twist:.10,dish:.026,caliper:'#c8401a',hub:true,taper:[1.10,.90,.90,1.30],cap:'#8c9096'},
};

export function features18k(kit){
 const {C,LIGHT,LENS,CHROME,METAL,black,steel,rubber,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],clear=[.80,.81,.82],chrome=[steel,CHROME],lampRed=[.62,.05,.012],flame=[.84,.120,.012],pale=[.78,.80,.80];
 return {
 kafer(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,screen,pane,dz,line,twin,blob}=ctx;
  const at=(x,y,d)=>[x,y,dz(d)];
  twin(()=>{
   // ---- the wings: a crown that rolls over into a flat side, its lower edge round the wheel and then back to the tip ----
   for(const k of [0,1]){
    const n=hero?46:close?28:hi?16:8,m=WINGS[k].length-1,[cx,cy,ex,ey]=[0,1].flatMap(e=>[0,1].map(v=>along(WINGS[k].map((q,i)=>[i,q[e][v]])))),in0=d=>k&&d>3.42?mix(CORE(3.42)-.05,.500,smooth((d-3.42)/.20)):CORE(d)-(k?.05:.12*(1-smooth((d-.05)/.3))+.05);
    const rows=range(n,t=>{
     const i=t*m,d=cx(i),y=cy(i),e=.02,dd=cx(Math.min(m,i+e))-cx(Math.max(0,i-e)),dy=cy(Math.min(m,i+e))-cy(Math.max(0,i-e)),l=Math.hypot(dd,dy)||1,nd=-dy/l,ny=dd/l,xo=OUT[k](d),xi=Math.min(in0(Math.max(0,d)),xo-.10);
     const sec=[[0,-.012],[.40,0],[.74,-.004],[.90,-.018],[.97,-.044],[1,-.080]].filter((_,j)=>hi||[0,2,5].includes(j));
     const pts=sec.map(([u,o])=>at(mix(xi,xo,u),y+ny*o,d+nd*o)),z=pts.at(-1),d2=ex(i),y2=ey(i);
     return [...pts,...[.55,1].map(v=>at(mix(xo,OUT[k](d2),v)-.003*v,mix(z[1],y2,v),mix(d+nd*-.08,d2,v))),at(OUT[k](d2)-.026,y2+.003,d2),at(OUT[k](d2)-.032,y2+.012,d2)];
    });
    grid(g,rows,pale,gloss,false);
    // dark behind the lower edge, and the inner wall of the pod
    grid(g,rows.map(r=>{const q=r.at(-1);return [q,[.42,q[1],q[2]]];}),black,rubber,true);
    if(k)grid(g,range(far?2:6,t=>{const d=mix(3.44,4.180,t);let i=11;while(i<14&&cx(i)<d)i+=.05;return [cy(i)-.010,mix(.140,.260,t)].map(y=>at(in0(d),y,d));}),pale,gloss,true);
   }
   // the wedge's side is open: an orange net in it, drawn as a sunk panel under a frame
   {const T=[[1.050,.560],[1.250,.480],[1.430,.385],[1.480,.310],[1.450,.200],[1.050,.170]],c=[1.220,.340],at2=(k,l)=>[...T,T[0]].map(([d,y])=>at(.849+l-.010*unit((d-1.1)/.6),c[1]+(y-c[1])*k,c[0]+(d-c[0])*k));
    grid(g,[at2(1,.004),at2(.02,.004)],flame,satin,true);if(!far)grid(g,[at2(1.05,-.002),at2(1.02,.010),at2(.97,.010),at2(.95,.002)],pale,gloss,true);
    if(close)for(let j=0;j<9;j++){const d=1.090+j*.043,top=mix(.530,.330,(d-1.05)/.43);grid(g,[.196,top].map(y=>[-.004,.004].map(w=>at(.856-.010*unit((d-1.1)/.6),y,d+w))),deep,grille,false);}}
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
   // ---- lamps: round lenses in dark cups let into the noses of the wings ----
   {const o=[.575,.500,.092];drum(o,'z',far?[[.0005,-.055],[.105,-.03],[.112,.06]]:[[.106,-.020],[.112,-.006],[.110,.050],[.080,.130]],far?clear:pale,far?LENS:gloss,n1);
    if(hi){drum(o,'z',[[.088,-.026],[.098,-.034],[.108,-.026],[.107,-.012]],...chrome,n1);drum(o,'z',[[.0005,-.052],[.050,-.047],[.078,-.036],[.092,-.024]],clear,LENS,n1);}
    if(close)for(const y of [-.050,-.018,.018,.050]){const h=Math.sqrt(.086**2-y*y);grid(g,[-1,-.5,0,.5,1].map(v=>[-.0022,.0022].map(w=>at(o[0]+v*h,o[1]+y+w,o[2]-.056+.026*(Math.hypot(v*h,y)/.09)**2.4))),[.50,.51,.53],enamel);}}
   // a small red lamp on the end of each pod
   for(const x of hi?[.605,.715]:[.660])drum([x,.345,4.176],'z',far?[[.050,-.02],[.0005,.030]]:[[.044,-.02],[.044,.018],[.034,.028],[.0005,.032]],lampRed,LIGHT,n1);
   grid(g,[.255,.425].map(y=>[.500,.822].map(x=>at(x,y,4.182))),pale,gloss,true);
   // ---- sills: a flat white step from the wedge to the pod ----
   grid(g,[1.560,1.80,2.20,2.560].filter((_,i)=>!far||i%3===0).map(d=>[[.630,.176],[.780,.168],[.822,.150],[.830,.120],[.826,.086],[.800,.074],[.630,.074]].map(([x,y])=>at(x,y,d))),pale,gloss,true);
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
   // ---- a pair of plated throats a side, standing between the lid and the pod ----
   for(const d of [3.330,3.470]){rod([[.470,.420,d],[.520,.640,d],[.545,.760,d]],.034,...chrome,hero?14:close?9:5);drum([.549,.800,d],'y',[[.030,-.05],[.036,-.02],[.052,.016],[.054,.022],[.046,.022],[.030,-.010]],...chrome,hero?20:close?12:7);if(hi)drum([.549,.800,d],'y',[[.031,-.012],[.0005,-.014]],deep,grille,9);}
  });
  // ---- bonnet: shut line, a bright strip down the middle, its handle ----
  {const q=[...range(close?16:5,t=>{const y=mix(.330,skinAt(LIDEND,LID(LIDEND)),t),d=find(q=>skinAt(q,LID(q)),y,0,1.04);return [LID(d),d];}),[LID(LIDEND),LIDEND]];
   const f=(x,d,l)=>{const p=bonnet(d,x);return [p[0],p[1]+l,p[2]-l*.4];};
   if(hi){twin(()=>grid(g,q.map(([x,d])=>[-.0045,.0045].map(w=>f(x+w*(.8+.4*unit((.2-d)/.2)),d,.0030))),shut,C(PAINT[1],.30,PAINT[3])));draw((x,d,l)=>f(x,d,l),range(8,t=>[mix(-LID(LIDEND),LID(LIDEND),t),LIDEND]),.0050,shut,seal,.0025);}
   if(hi)g.tube([[.362,.002],[.378,.016],[.430,.021],[.482,.016],[.500,.002]].map(([y,l])=>nose(0,y,l)),.010,.010,{sides:close?8:5,c:steel,m:CHROME,up:[1,0,0]});}
  // ---- a lip under the nose, its ends turned back along the wings; a tray and three fins under the tail ----
  grid(g,range(close?18:6,t=>{const x=mix(-.700,.700,t),b=.150*Math.abs(x/.70)**3;return [[.176,.010],[.166,-.024],[.120,-.034],[.082,-.030],[.074,.020]].map(([y,d])=>at(x,y,d+b));}),flame,gloss,false);
  grid(g,range(close?14:6,t=>{const x=mix(-.50,.50,t);return [[.335,.018],[.240,-.004],[.150,.020]].map(([y,d])=>at(x,Math.min(y,.335-.10*(x/.5)**2),d+.05*(x/.5)**4+.004));}),paint,PAINT,false);
  grid(g,range(close?18:6,t=>{const x=mix(-.52,.52,t);return [[.356,3.640],[.300,3.672],[.266,3.680],[.150,3.670],[.110,3.640]].map(([y,d])=>at(x,y,d-.130*Math.abs(x/.52)**3));}),paint,PAINT,true);
  if(!far){grid(g,[[3.50,.130],[3.90,.170],[4.100,.250]].map(([d,y])=>[-.500,.500].map(x=>at(x,y,d))),flame,gloss,false);grid(g,[[3.50,.124],[3.90,.164],[4.100,.244]].map(([d,y])=>[-.500,.500].map(x=>at(x,y,d))),flame,gloss,true);
   if(hi)for(const x of [-.25,0,.25])for(const s of [-1,1])grid(g,[[3.60,.140],[3.90,.170],[4.090,.247]].map(([d,y])=>[y,y+.085].map(v=>at(x+s*.005,v,d))),flame,gloss,s<0);
   twin(()=>{rod([[.170,.300,3.62],[.170,.275,3.80],[.190,.300,4.000]],.036,...chrome,close?12:6);if(hi)drum([.190,.300,4.000],'z',[[.029,.002],[.0005,.003]],deep,grille,10);});}
  // ---- the blade across the tail, a square plate with rounded corners at each end, two stays ----
  twin(()=>{
   const sec=[[4.020,.560],[4.030,.590],[4.080,.612],[4.200,.622],[4.330,.648],[4.440,.700],[4.452,.694],[4.350,.622],[4.220,.588],[4.080,.560],[4.020,.560]].filter((_,i)=>!far||[0,3,5,8,10].includes(i));
   grid(g,sec.map(([d,y])=>(far?[0,.800]:[0,.40,.800]).map(x=>at(x,y,d))),pale,gloss,true);
   const P=[[3.985,.450],[3.985,.575],[4.005,.600],[4.450,.715],[4.478,.700],[4.478,.470],[4.455,.440],[4.005,.430]],c=[4.230,.560],ring=[...P,P[0]];
   for(const s of [-1,1])grid(g,[1,.02].map(k=>ring.map(([d,y])=>at(.808+s*.010,mix(c[1],y,k),mix(c[0],d,k)))),pale,gloss,s>0);
   if(hi)grid(g,ring.map(([d,y])=>[-1,1].map(s=>at(.808+s*.010,y,d))),pale,gloss,false);
   if(close)for(const y of [.500,.560])for(let j=0;j<6;j++)drum([.819,y+.012*j*(y>.52?1:.2),4.060+j*.066],'x',[[.013,-.002],[.011,.003],[.0005,.004]],[.60,.62,.63],satin,8);
   if(!far)rod([[.300,.200,4.040],[.300,.420,4.120],[.300,.600,4.170]],.018,...chrome,close?8:4);
  });
  // (a word of our own on the blade)
  if(hero)tag(ctx,.300,dz(4.110),1,'SLANT 18',[.010,.011,.013],[.86,.86,.84],.240,.080);
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.106,.0010],[R-.108,.0060],[R-.120,.0060],[R-.122,.0010]],flame,enamel);}
 },
 };
}

export function openers18k(kit,api){
 return {
 // The engine lid turns up about its top edge, over the flat four; ribs run down it, and it is held by a plated catch.
 kafer(ctx,parts){
  openers24i(kit,api).kawabug(ctx,parts);
  const {grid,range,steel,CHROME}=kit,{dz,paint,PAINT}=ctx,at=(x,d,l)=>[x,skinAt(d,Math.abs(x))+l*.8,dz(d+l*.6)];
  api.moving(ctx,[7,0,.880,3.222],()=>{
   for(let j=-4;j<5;j++){const x=j*.052;grid(ctx.g,range(9,t=>{const d=mix(3.290,3.490,t),h=.010*Math.min(1,9*t,9*(1-t));return [[-.013,-.001],[-.008,h],[.008,h],[.013,-.001]].map(([u,l])=>at(x+u,d,l));}),paint,PAINT,true);}
   api.tools(ctx).drum([0,skinAt(3.590,0)+.004,3.590],'z',[[.030,-.02],[.030,.012],[.022,.022],[.0005,.026]],steel,CHROME,18);
  });
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES18K,wheels:WHEELS18K,features:features18k,openers:openers18k};
