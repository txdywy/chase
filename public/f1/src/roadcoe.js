// The cab-over lorry of 1938 in the two forms of the 100% series: a tall round cab whose nose swells forward over the engine, an upright oval grille
// in it, wings that sweep back into the step, teardrop lamps between wing and nose, a bowed bumper, two small panes and a high domed roof with
// lamps on it. Behind it either the long box of road09r.js over its ribbed skirt, or a bare deck that tilts. From photographs of the castings;
// no scans, no third-party meshes.
import {clubTools} from './roadclub.js?v=5';
import {sift,alike} from './road100-fine.js?v=1';
import {features09r,SHAPES09R,WHEELS09R} from './road09r.js?v=3';
import {range,facing,rounded,holed} from './road21forms.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),mix=(a,b,t)=>a+(b-a)*t;
const AXLE=.620,REAR=6.220,TANDEM=.540,CABEND=2.070;
// The lorry of road09r.js sets its hind axles .585 either side of their middle and copies one wheel to both places; the garage hands this one
// two wheels already, .54 either side. Of the four copies that makes the inner two go, and the rest moves in with its axles.
const SPAN=.585,pairs=(g,G)=>{
 const near=(k,s,d)=>Math.abs(g.v[k*17+15]-G.zr-s*d)<.004,rear=k=>g.v[k*17+16]>.9&&g.v[k*17+16]<1.9;
 g.i=g.i.filter((q,j)=>{const k=g.i[j-j%3];return !rear(k)||[-1,1].some(s=>near(k,s,SPAN+TANDEM)||near(k,s,SPAN));});
 for(let k=0;k<g.n;k++){const o=k*17,d=g.v[o+2]-G.zr;if(rear(k)){for(const s of [-1,1])for(const [a,m] of [[SPAN+TANDEM,SPAN],[SPAN,SPAN-TANDEM]])if(near(k,s,a)){g.v[o+2]-=s*m;g.v[o+15]=G.zr+s*TANDEM;}}
  else if(g.v[o+16]<.9&&Math.abs(g.v[o])<.82&&g.v[o+1]<.76&&Math.abs(Math.abs(d)-SPAN)<.45)g.v[o+2]-=Math.sign(d)*(SPAN-TANDEM);}
};
export const KEYS=['100-29213-coe-box','100-29361-coe-flatbed'];
// The cab by height: how far forward its nose lies, where it has come to its full width, half that width, its back, how pointed the nose is in plan.
const CAB=[[.50,.030,1.02,.830,2.050,1.10],[.70,-.095,1.02,.860,2.062,1.12],[1.00,-.150,1.02,.892,2.070,1.12],[1.30,-.165,1.02,.912,2.070,1.12],[1.55,-.150,1.02,.918,2.070,1.12],[1.74,-.095,1.00,.914,2.070,1.10],[1.86,.010,.99,.904,2.068,1.04],[1.94,.150,.98,.896,2.066,.98],[2.00,.340,.98,.888,2.064,.90],[2.04,.560,.99,.882,2.062,.80],
 [2.10,.650,1.01,.872,2.060,.66],[2.22,.725,1.05,.848,2.054,.60],[2.34,.810,1.11,.812,2.040,.58],[2.44,.905,1.18,.764,2.010,.58],[2.52,1.020,1.27,.690,1.950,.62],[2.58,1.170,1.38,.570,1.860,.68],[2.62,1.340,1.48,.400,1.740,.76],[2.640,1.500,1.560,.120,1.610,.90]];
const slopes=j=>CAB.map((r,i)=>{if(!i||i===CAB.length-1)return 0;const a=(r[j]-CAB[i-1][j])/(r[0]-CAB[i-1][0]),b=(CAB[i+1][j]-r[j])/(CAB[i+1][0]-r[0]);return a*b<=0?0:2*a*b/(a+b);}),M=[0,1,2,3,4,5].map(slopes);
const level=y=>{y=Math.min(2.640,Math.max(.50,y));let i=1;while(i<CAB.length-1&&y>CAB[i][0])i++;const a=CAB[i-1],b=CAB[i],h=b[0]-a[0],t=(y-a[0])/h;return a.map((v,j)=>j?v*(1+2*t)*(1-t)**2+M[j][i-1]*h*t*(1-t)**2+b[j]*t*t*(3-2*t)+M[j][i]*h*t*t*(t-1):y);};
// u: 0 the middle of the front, 1 where the side begins, 2 where the back corner begins, 3 the middle of the back
const skin=(u,y)=>{const [,d0,D,w,d1,p]=level(y),r=.150;
 if(u<=1){const q=u*Math.PI/2;return [w*Math.sin(q)**p,y,D-(D-d0)*Math.cos(q)];}if(u<=2)return [w,y,mix(D,Math.max(D,d1-r),u-1)];
 const q=(u-2)*Math.PI/2,b=Math.max(D,d1-r);return [(w-r)*Math.min(1,Math.cos(q)**.5)+r*Math.cos(q)**.9*(q<1.5?1:0),y,b+(d1-b)*Math.sin(q)**.7];};
const lifted=(u,y,l)=>{const e=.004,p=skin(u,y);if(!l)return p;const a=skin(Math.min(3,u+e),y),b=skin(Math.max(0,u-e),y),c=skin(u,y+e),f=skin(u,y-e),t=a.map((v,i)=>v-b[i]),s=c.map((v,i)=>v-f[i]),n=[t[2]*s[1]-t[1]*s[2],t[0]*s[2]-t[2]*s[0],t[1]*s[0]-t[0]*s[1]],k=Math.hypot(...n)||1,g=n[0]*p[0]+n[2]*(p[2]-1.2)+n[1]*.2<0?-1:1;return p.map((v,i)=>v+n[i]/k*l*g);};
const front=(x,y,l=0)=>{const [,,,w,,p]=level(y),q=lifted(Math.asin(unit(Math.abs(x)/w)**(1/p))/(Math.PI/2),y,l);return [x<0?-q[0]:q[0],q[1],q[2]];};
const flank=(d,y,l=0)=>{const [,d0,D,,d1]=level(y);return lifted(d<D?Math.acos(unit((D-d)/(D-d0)))/(Math.PI/2):1+unit((d-D)/(Math.max(D+.01,d1-.150)-D)),y,l);};
const WING=[[[-.100,.470],[-.132,.600],[-.112,.780],[-.050,.950],[.060,1.090],[.220,1.182],[.420,1.218],[.620,1.206],[.840,1.140],[1.040,1.020],[1.220,.880],[1.400,.765],[1.600,.690],[1.820,.655],[2.060,.645]],
 [[.132,.430],[.132,.490],[.148,.575],[.188,.662],[.250,.745],[.340,.815],[.460,.862],[.620,.882],[.780,.856],[.905,.788],[1.010,.680],[1.076,.560],[1.110,.420],[1.500,.400],[2.060,.400]]];
export const features=kit=>{
 const base=features09r(kit).coe38,{C,GLASS,LIGHT,LENS,CHROME,METAL,glass,grille,grid,lin}=kit,{shop}=clubTools(kit);
 const satin=C(.42,.1,.35),deep=[.006,.007,.008],ink=[.012,.013,.015],plated=C(.13,.92,.50),bright=[[.78,.78,.79],plated],raw=[[.42,.43,.45],C(.38,.72,.25)],enamel=C(.20,.04,.70),blue=[.010,.215,.690],amber=[.95,.24,.02],ruby=[.74,.030,.022];
 const truck=(ctx,flat)=>{
  const {g,G,hero,close,hi,far,paint,PAINT,dz,twin}=ctx;base(ctx);pairs(g,G);const kept=ctx.frame,{rod,box,drum}=shop(ctx),P=[paint,PAINT],face=facing(g,grid),pick=(a,b,c,d)=>hero?a:close?b:hi?c:d,z=p=>[p[0],p[1],dz(p[2])];
  // the donor's cab, wings and guard go, its wheels, seats and frame stay; the bare lorry loses the box as well
  const spins=k=>g.v[k*17+16]>.9&&g.v[k*17+16]<2.9,inner=[[.040,.042,.050],[.010,.011,.012],[.022,.023,.026]];
  {let tail=0;const out=[],from=[],[a,b]=kept||[0,0];for(let t=0;t<g.i.length;t+=3){const q=[g.i[t],g.i[t+1],g.i[t+2]];if(!q.every(spins)){const p=q.map(k=>[Math.abs(g.v[k*17]),g.v[k*17+1],g.v[k*17+2]-G.z0]),c=[...g.v.slice(q[0]*17+6,q[0]*17+9)],wheel=q.every(k=>Math.floor(g.v[k*17+16])===3),low=p.every(([x,y,d])=>x<.82&&y<.76&&d>.30&&!(flat&&(x>.44&&d>2.4&&d<4||d>7.6))&&!(d<.60&&y>.60&&x>.5)),seat=p.every(([x,y,d])=>x<.72&&y>1.04&&y<1.98&&d>1.02&&d<2.05)&&inner.some(i=>alike(i,c)),behind=p.every(([,,d])=>d>2.085);
    const stack=p.every(([x,,d])=>x>.86&&d>2.09&&d<2.30&&x<1.0)&&c[0]>.3&&c[0]<.85&&c[0]-c[2]<.03&&!alike(c,paint)&&!alike(c,[.80,.80,.78]);
    if(!(wheel||low&&inner.some(i=>alike(i,c))||low&&g.v[q[0]*17+9]===METAL[0]&&p.every(([x])=>x<.83)||seat||(flat?stack:behind)))continue;}out.push(...q);}
   // (what no triangle needs any more goes; the run of the doors keeps its place)
   const used=[...new Set(out)].sort((p,q)=>p-q),to=new Map(used.map((k,i)=>[k,i]));g.v=used.flatMap(k=>g.v.slice(k*17,k*17+17));g.i=out.map(k=>to.get(k));g.n=used.length;if(kept)ctx.frame=[used.filter(k=>k<a).length,used.filter(k=>k<b).length];void tail;void from;}
  // ---- the cab: the lower shell, the shoulder of the bonnet, the panels round the glass, the roof ----
  const A=[...range(pick(14,9,5,4),t=>t),...range(pick(4,3,2,1),t=>1+t).slice(1),...range(pick(8,5,3,2),t=>2+t).slice(1)],on=(us,ys,c,m,n)=>face(ys.map(y=>us.map(u=>z(skin(u,y)))),c,m,n),O=[1,.1,-.5];
  const low=range(pick(18,11,6,4),t=>mix(.50,1.90,t)),NOSE=.660;
  twin(()=>{
   if(flat){const f=[...A.filter(u=>u<NOSE-.02),NOSE],b=[NOSE,...A.filter(u=>u>NOSE+.02)],cut=1.790;on(f,low.map(y=>Math.min(y,cut)).filter((y,i,l)=>!i||y>l[i-1]),blue,enamel,[.4,0,-1]);on(f,[cut,1.85,1.90],...P,[.3,1,-1]);on(b,low,...P,O);}
   else on(A,low,...P,O);
   const U=.640,top=[1.90,1.94,1.98,2.01,2.04,2.06];on([...A.filter(u=>u<U-.02),U],top,...P,[.2,1,-1]);
   const at=(u,v,l)=>z(lifted(u,v,l)),nn=pick(6,4,2,1),W1=[.050,.500,2.105,2.365],W2=[1.190,1.940,1.965,2.315];
   if(hi){
    face(holed(at,[0,U,2.06,2.42],W1,.045,nn),...P,[.3,.2,-1]);face(holed(at,[U,2,1.90,2.42],W2,.060,nn),...P,[1,.1,-.2]);
    const pane=(h,n)=>face(range(pick(8,6,4,2),t=>mix(h[0]-.012,h[1]+.012,t)).map(u=>range(3,v=>z(lifted(u,mix(h[2]-.012,h[3]+.012,v),-.014)))),glass,GLASS,n);pane(W1,[.3,.2,-1]);pane(W2,[1,0,0]);
    // (a rubber round each pane)
    for(const [h,r,n] of [[W1,.045,[.3,.2,-1]],[W2,.060,[1,0,0]]]){const l=(o,q)=>{const p=rounded([h[0]-o*1.4,h[1]+o*1.4,h[2]-o,h[3]+o],r+o*.4,nn);return [...p,p[0]].map(([u,v])=>at(u,v,q));};face([l(.012,.001),l(.008,.006),l(.001,.006),l(-.001,-.010)],...(flat?raw:[ink,satin]),n);}
   }else{face([0,.3,U].map(u=>[2.06,2.24,2.42].map(v=>at(u,v,0))),...P,[.3,.2,-1]);face([U,1,2].map(u=>[1.90,2.42].map(v=>at(u,v,0))),...P,[1,0,0]);face([.05,.27,.50].map(u=>[2.105,2.365].map(v=>at(u,v,.006))),glass,GLASS,[.3,.2,-1]);face([1.19,1.94].map(u=>[1.965,2.315].map(v=>at(u,v,.006))),glass,GLASS,[1,0,0]);}
   on(A.filter(u=>u>1.99),[1.90,2.1,2.28,2.42],...P,[0,.1,1]);
   on(A,range(pick(9,6,4,3),t=>mix(2.42,2.640,Math.sin(t*Math.PI/2))),...P,[.2,1,0]);
   if(hi){face([.10,.6,1.2,2.05].map(d=>[0,.80].map(x=>z([x,.520,d]))),ink,satin,[0,-1,0]);face([1.10,2.05].map(d=>[0,.80].map(x=>z([x,1.06,d]))),ink,satin,[0,1,0]);}
   // three fine mouldings along the waist, the cuts of the door, its handle, a tall mirror
   if(close){for(const y of [1.800,1.835,1.870])g.tube(range(14,t=>z(flank(mix(.060,2.00,t),y,.002))),.0065,.006,{sides:4,c:paint,m:PAINT,up:[1,0,0]});}
   if(hi){const seam=p=>g.tube(p.map(([d,y])=>z(flank(d,y,.0005))),.0045,.004,{sides:3,c:deep,m:satin,up:[1,0,0]});seam(range(pick(12,8,5),t=>[1.075,mix(2.34,.98,t)]));seam(range(pick(12,8,5),t=>[1.930,mix(2.34,.78,t)]));seam(range(5,t=>[mix(1.10,1.90,t),2.375]));
    {const q=flank(1.80,1.700,.030);g.loft([[-.080,.006],[-.040,.022],[.040,.022],[.080,.008]].map(([o,w])=>({x:q[0],z:dz(1.80+o),w,bot:q[1]-.013,top:q[1]+.013,e:2.4})),{seg:close?10:6,sub:1,c:bright[0],m:bright[1]});}
    {const q=flank(1.110,2.06,0),x=q[0]+.120;rod([[q[0]-.01,2.10,1.12],[x,2.12,1.10]],.012,...raw,5);g.loft([[1.070,.110,.150],[1.085,.130,.170],[1.105,.130,.170],[1.115,.110,.150]].map(([d,w,h])=>({x,z:dz(d),w,bot:2.06-h,top:2.06+h*.86,e:3})),{seg:pick(18,12,8,6),sub:1,c:flat?raw[0]:paint,m:flat?raw[1]:PAINT});}}
  });
  // ---- the grille: an upright oval in a bright ring, dark with fine bars, three stout ones over them ----
  {const Y0=.640,Y1=1.560,wide=y=>.262*Math.sqrt(Math.max(0,1-((y-1.100)/.460)**2))**.86,n=pick(22,14,8,5),Ys=range(n,t=>mix(Y0,Y1,.5-.5*Math.cos(t*Math.PI))),f=(x,y,l)=>z(front(x,y,l));
   face(Ys.map(y=>[-1,-.5,0,.5,1].map(t=>f(t*wide(y),y,.006))),deep,grille,[0,0,-1]);
   const ring=(k,l)=>range(pick(40,26,16,10),t=>{const a=t*2*Math.PI;return f(.262*k*Math.sin(a)*Math.max(1e-3,Math.abs(Math.sin(a)))**-.14,1.100+.460*(1+(k-1)*.57)*Math.cos(a),l);});if(hi)face([ring(1.14,.002),ring(1.12,.026),ring(1.02,.030),ring(.98,.008)],...bright,[0,0,-1]);
   if(hi)for(let j=0;j<(close?13:7);j++){const x=mix(-.225,.225,j/(close?12:6)),h=.460*Math.sqrt(Math.max(0,1-(Math.abs(x)/.262)**2.3)),fat=!close||j%4===0;g.tube(range(close?8:4,t=>f(x,1.100+h*.96*(2*t-1),fat?.022:.012)),fat?.0105:.0052,fat?.010:.005,{sides:fat&&close?6:4,c:bright[0],m:bright[1]});}}
  // ---- wings that run back into the step, a teardrop lamp in the fold beside each ----
  twin(()=>{
   const [CR,E]=WING,LN=CR.length-1,m=pick(3,2,1,1),S=range(LN*m,t=>t*LN),N=range(pick(20,12,6,5),t=>mix(-1,1,t)),cr=(l,s)=>{const i=Math.min(LN-1,Math.floor(s)),t=s-i,[a,b,c,d]=[l[Math.max(0,i-1)],l[i],l[i+1],l[Math.min(LN,i+2)]];return [0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t**3));};
   const at=(s,k)=>{const c=cr(CR,s),e=cr(E,s),a=k*Math.PI/2,h=Math.abs(Math.cos(a))**.72,x=k<0?mix(.830,.500,Math.abs(Math.sin(a))**.9):mix(.830,1.060,Math.sin(a)**.80);return z([x,mix(e[1],c[1],h),mix(e[0],c[0],h)]);};
   grid(g,S.map(s=>N.map(k=>at(s,k))),...P,true);face(S.map(s=>{const p=at(s,1);return [p,[p[0]-.030,p[1]+.004,p[2]],[.500,p[1]+.004,p[2]]];}),ink,satin,[0,-1,0]);
   for(const i of [0,LN]){const c=z([.80,(CR[i][1]+E[i][1])/2,(CR[i][0]+E[i][0])/2]);face([N.map(k=>at(i,k)),N.map(()=>c)],...P,[0,0,i?1:-1]);}
   g.loft([[-.075,.080],[-.060,.200],[-.010,.226],[.060,.216],[.170,.150],[.290,.050],[.340,.012]].map(([d,w])=>({x:.655,z:dz(d),w,bot:1.215-w*.56,top:1.215+w*.60,e:2})),{seg:pick(22,14,8,6),sub:hero?2:1,c:flat?blue:paint,m:flat?enamel:PAINT});
   drum([.655,1.219,-.080],'z',[[.100,.012],[.100,-.010],[.088,-.018]],...raw,pick(20,14,8,6));drum([.655,1.219,-.090],'z',[[.088,0],[.050,-.016],[.0005,-.020]],flat?[.60,.62,.64]:[.62,.63,.64],LENS,pick(18,12,8,6));
  });
  // ---- the bumper: a stout bowed blade of bare metal on two arms; a row of small lamps along the roof ----
  {const n=pick(20,12,8,4),bow=x=>-.330+.250*Math.abs(x)**2.2;face([[.410,.02],[.420,-.022],[.500,-.040],[.590,-.036],[.625,-.014],[.622,.030],[.420,.034],[.410,.02]].map(([y,l])=>range(n,t=>{const x=mix(-1.10,1.10,t),e=unit((1.10-Math.abs(x))/.05);return z([x,mix(.516,y,.4+.6*e),bow(x)+l]);})),...raw,[0,0,-1]);if(hi)twin(()=>rod([[.42,.50,-.27],[.42,.52,.20]],.030,...raw,6));}
  if(hi)for(const x of [-.420,-.140,0,.140,.420]){const big=Math.abs(x)>.3,q=front(x,2.500,.010),y=q[1]+.012,d=q[2];drum([x,y+.012,d],'z',[[.0005,-.020],[.024,-.014],[.030,.004],[.030,.030],[.012,.060]],amber,LENS,pick(12,9,6,6));if(big)rod([[x,y+.040,d+.03],[x,y+.120,d+.06],[x*.96,2.640,d+.60]],.017,...raw,6);}
  if(!flat){const kept=ctx.frame;for(let k=0;k<g.n;k++){const o=k*17;if(!spins(k)&&g.v[o+2]-G.z0>2.2&&alike([...g.v.slice(o+6,o+9)],[.010,.010,.012])&&g.v[o+1]>.74)for(let j=0;j<7;j++)g.v[o+6+j]=j<3?paint[j]:PAINT[j-3];}ctx.frame=kept;return;}
  // ==== the bare lorry: a frame, a bin under the front of the deck, a tank below it, guards behind; the deck itself tilts ====
  twin(()=>{
   box(.30,.960,4.505,.60,.500,4.43,ink,satin);box(.30,.845,7.135,.60,.270,.83,ink,satin);
   g.loft([[2.330,1.0],[2.350,1.02],[3.930,1.02],[3.950,1.0]].map(([d,k])=>({x:.760,z:dz(d),w:.560*k,bot:.760,top:1.225,e:9})),{seg:pick(16,12,6,4),sub:1,c:paint,m:PAINT});
   if(close)for(const y of [.850,.940,1.030,1.120])for(const [a,b] of [[2.42,3.05],[3.22,3.86]])g.box(1.048,y,dz((a+b)/2),.014,.014,b-a,paint,PAINT);
   g.loft([[2.480,.230,.05],[2.520,.310,0],[3.760,.310,0],[3.800,.230,.05]].map(([d,w,q])=>({x:.800,z:dz(d),w,bot:.330+q,top:.700-q,e:2.6})),{seg:pick(20,12,8,5),sub:1,c:raw[0],m:raw[1]});if(hi)for(const d of [2.80,3.48])drum([.800,.515,d],'z',[[.192,-.02],[.196,0],[.192,.02]],...raw,pick(20,14,8));
   // (the black guard over the hindmost wheel)
   face(range(pick(12,8,5,3),t=>{const a=mix(Math.PI*.62,-.30,t);return [.55,1.03].map(x=>z([x,.430+.560*Math.sin(a),REAR+TANDEM+.560*Math.cos(a)]));}),ink,satin,[0,1,1]);face([.27,.60].map(y=>[.55,1.03].map(x=>z([x,y,REAR+TANDEM+.570]))),ink,satin,[0,0,1]);
   drum([.78,.700,REAR+TANDEM+.585],'z',[[.052,0],[.052,.012],[.0005,.022]],ruby,LIGHT,pick(14,10,6,6));
   rod([[0,1.200,6.770],[.62,1.200,6.770]],.040,...raw,hi?10:6);
  });
  const first=g.n;
  {const X=1.090,D0=2.300,D1=8.860,Y0=1.235,Y1=1.345,XS=range(pick(8,3,3,3),t=>t*(X-.012)),DS=range(pick(48,10,4,2),t=>mix(D0,D1,t));
   face(DS.map(d=>XS.map(x=>z([x,Y1,d]))),...P,[0,1,0]);face(DS.map(d=>XS.map(x=>z([-x,Y1,d]))),...P,[0,1,0]);face(DS.map(d=>[-X,0,X].map(x=>z([x,Y0,d]))),...P,[0,-1,0]);
   twin(()=>{face([[X-.012,Y1],[X,Y1-.012],[X,Y0]].map(([x,y])=>DS.map(d=>z([x,y,d]))),blue,enamel,[1,.2,0]);
    // (two low ribs along it, a pad with a step behind them)
    if(hi){for(const [a,b,w,h] of [[3.60,7.05,.110,.016]])g.loft([[a,.6,0],[a+.05,1,h],[b-.05,1,h],[b,.6,0]].map(([d,k,q])=>({x:.420,z:dz(d),w:w*k,bot:Y1-.02,top:Y1+q+.001,e:7})),{seg:8,sub:1,c:paint,m:PAINT});}});
   for(const [d,n] of [[D0,-1],[D1,1]]){face([Y0,Y1-.014].map(y=>[-X+.010,0,X-.010].map(x=>z([x,y,d]))),blue,enamel,[0,0,n]);face([Y1-.014,Y1].map(y=>[-X+.010,0,X-.010].map(x=>z([x,y,d]))),...P,[0,0,n]);}
   if(hi){g.loft([[7.35,.30,0],[7.40,.42,.026],[7.66,.42,.030],[7.80,.30,0]].map(([d,w,q])=>({x:0,z:dz(d),w,bot:Y1-.02,top:Y1+q+.001,e:5})),{seg:12,sub:1,c:paint,m:PAINT});drum([0,Y1,5.300],'y',[[.034,0],[.034,.110],[.028,.118],[.0005,.118]],ink,METAL,12);if(close)for(let j=0;j<4;j++)drum([0,Y1+.026+j*.024,5.300],'y',[[.034,-.006],[.039,0],[.034,.006]],[.05,.05,.055],METAL,12);}}
  // (a bar under the end of the deck on two arms, with a white blank plate)
  twin(()=>rod([[.42,1.230,8.560],[.42,.640,8.600]],.026,ink,satin,hi?6:4));rod([[-.70,.640,8.600],[.70,.640,8.600]],.040,ink,satin,hi?8:4);
  face([.560,.700].map(y=>[-.210,0,.210].map(x=>z([x,y,8.660]))),...P,[0,0,1]);face([.560,.700].map(y=>[-.210,0,.210].map(x=>z([x,y,8.652]))),ink,satin,[0,0,-1]);
  ctx.frame=[first,g.n];void CHROME;void far;
 };
 return {[KEYS[0]]:ctx=>truck(ctx,false),[KEYS[1]]:ctx=>truck(ctx,true)};
};
export const openers=()=>({[KEYS[1]]:({g,dz,frame:[a,b]})=>{for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=1.200;g.v[o+15]=dz(6.770);g.v[o+16]=7.5;}}});
const shape={...SHAPES09R.coe38,seat:1.78,tandemRear:TANDEM};
export const shapes={[KEYS[0]]:{...shape,trimming:['#202123','#292a2a',true]},[KEYS[1]]:{...shape,trimming:['#c5c5c2','#bdbdbb',true]}};
const plate={...WHEELS09R.coe38,polished:true,bright:true,hub:true,twist:0,tone:'#d9dadb',cap:'#dfe0e1',caliper:'#1c1d20'};
// a disc of five narrow slots on the one, a smooth plated dish on the other
export const wheels={[KEYS[0]]:{...plate,count:10,width:.0260,lip:.030,dish:.022,taper:[.90,1,1.1,1.3]},[KEYS[1]]:{...plate,count:5,holes:[.075,.0110,1],lip:.030,dish:.050,capRadius:.050,taper:undefined}};
export const pack={shapes,wheels,features,openers};
void CABEND;
