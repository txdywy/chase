// Seventeen hot rods of the 100% series on the hand-drawn bodies that the garage has for the same Fords: the coupes of 1932 without a
// bonnet, the sedan of 1932 under a closed one, the five-window coupes of 1934, the three-window coupes of 1934 on wings, and bare on
// open wheels, two of them long and low for the dry lakes. From photographs of the castings; no scans, no third-party meshes, no marks.
import {pack as deuce} from './road22e.js?v=1';
import {pack as blown} from './road04c.js?v=1';
import {pack as three,FORM04B} from './road04b.js?v=2';
import {pack as vicky} from './road11f.js?v=1';
import {lin} from './mesh.js?v=5';
import {clubTools} from './roadclub.js?v=5';
import {alike,recoat,sift,tidy} from './road100-fine.js?v=1';
import {donorPack} from './road100-donor.js?v=2';
import {stretched} from './road100-shift.js?v=1';
import {mix,smooth,unit,seats} from './road100-trim.js?v=1';

export const all=(...f)=>(...a)=>{for(const g of f)g?.(...a);},any=(...f)=>(...a)=>f.some(g=>g?.(...a));
export const within=(x0,x1,y0,y1,d0,d1)=>p=>p.every(([x,y,d])=>x>=x0&&x<=x1&&y>=y0&&y<=y1&&d>=d0&&d<=d1);
const SATIN=[.42,.1,.35],black=[.010,.011,.013];
const dark=seats('#1c1d1f','#2b2c2f'),tan=seats('#b98d4e','#a57a40');
const shop=(ctx,kit)=>clubTools(kit).shop(ctx);

// ---- wheels ----
export const steelies={count:5,width:.030,lip:.026,twist:0,dish:.020,polished:true,bright:true,hub:true,holes:[.125,.014,2.4],taper:undefined,tone:'#d3d5d6',cap:'#dfe1e2',capRadius:.082,front:undefined};
const caps=(tone,cap='#e2e4e5')=>({...steelies,tone,cap,holes:undefined,width:.075,count:6,taper:[1,1,1,1]});
export const rally={count:5,width:.044,lip:.040,twist:0,dish:.046,polished:true,bright:true,hub:true,taper:[.66,.86,1.06,1.30],tone:'#d6d8d9',cap:'#c9cbcc',holes:undefined};
const star={count:5,width:.022,lip:.024,twist:0,dish:.022,polished:true,bright:true,hub:true,taper:[1.5,.95,.80,.95],tone:'#d2d4d5',cap:'#dcdedf',holes:undefined,front:undefined};
const thin={count:10,width:.0120,lip:.018,twist:0,dish:.010,polished:true,bright:true,hub:true,taper:[1.2,1,1,1.3],tone:'#d2d4d5',cap:'#dcdedf',holes:undefined};
// (a white band on each tyre)
export const white=(w=.050,o=.034)=>(ctx,{enamel},{hoop})=>{const {G}=ctx;for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-o,.0010],[R-o-.002,.0060],[R-o-w,.0060],[R-o-w-.002,.0010]],[.95,.94,.90],enamel);}};

// Parts of a donor that lays its whole body itself, left out by place and colour; the wheels are not touched.
export const strip=f=>(ctx,kit)=>{const {g,G}=ctx,kept=[],v=g.v;for(let t=0;t<g.i.length;t+=3){const o=[0,1,2].map(j=>g.i[t+j]*17),k=v[o[0]+16];if(k>0&&k<6&&!alike(v.slice(o[0]+6,o[0]+9),[.95,.94,.90])&&!alike(v.slice(o[0]+6,o[0]+9),[.72,.016,.020])&&!alike(v.slice(o[0]+6,o[0]+9),[.74,.016,.020])||!f(o.map(q=>[Math.abs(v[q]),v[q+1],v[q+2]-G.z0]),v.slice(o[0]+6,o[0]+13),kit))kept.push(g.i[t],g.i[t+1],g.i[t+2]);}g.i=kept;tidy(ctx,0);};
// Another colour for the painted skin where pick(across, height, distance, how far it looks up) holds.
export const dye=(c,pick)=>ctx=>{const {g,G,paint,PAINT}=ctx,to=lin(c);for(let k=0;k<g.v.length;k+=17)if(g.v[k+9]===PAINT[0]&&Math.abs(g.v[k+10]-PAINT[1])<.002&&paint.every((q,j)=>Math.abs(q-g.v[k+6+j])<1e-4)&&pick(Math.abs(g.v[k]),g.v[k+1],g.v[k+2]-G.z0,g.v[k+4]))for(let j=0;j<3;j++)g.v[k+6+j]=to[j];};
// Bright bars in place of a dark mouth.
const bars=(ctx,{METAL})=>recoat(ctx,0,([x,y,d],q)=>x<.21&&d<.40&&alike(q,[.004,.005,.007]),[.52,.53,.54],METAL);

// ==== 1932: the coupes without a bonnet ====
const blower=(p,c,kit)=>within(0,.35,.925,1.3,.55,1.14)(p)&&(c[3]===kit.CHROME[0]||c[0]<.05),braces=(p,c)=>within(.17,.47,.74,1.02,.44,1.135)(p)&&c[5]<.1&&c[4]<.4;
const unburnt=(ctx,{steel,CHROME})=>recoat(ctx,0,(p,c,m)=>Math.abs(m[1]-.18)<.001&&Math.abs(m[2]-.92)<.001,steel,CHROME);
// Four tall pipes, two and two, that bend over to look ahead; the box they stand on.
const stacks=(ctx,kit)=>{
 const {twin,hero,close,hi,far}=ctx,{CHROME,steel}=kit,{rod,box,drum}=shop(ctx,kit),n=close?(hero?12:6):4;if(!hi)return box(0,1.02,.86,.20,.22,.30,steel,CHROME);
 box(0,.935,.840,.280,.040,.360,steel,CHROME);box(0,.900,.840,.340,.050,.420,lin('#a9acad'),kit.METAL);
 twin(()=>{for(const d of [.735,.930]){rod([[.062,.940,d],[.062,1.080,d],[.062,1.145,d-.010],[.062,1.178,d-.036],[.062,1.186,d-.062]],.036,steel,CHROME,n);if(close)drum([.062,1.186,d-.066],'z',[[.036,.006],[.040,0],[.032,-.002],[.028,.030],[.0005,.032]],steel,CHROME,close?14:7);if(hero)drum([.062,.955,d],'y',[[.050,0],[.050,.016],[.038,.022]],steel,CHROME,14);}});
};
// Eight short horns under one long box: the injector of the drag strip.
const horns=(ctx,kit)=>{
 const {g,dz,twin,hero,close,hi,far}=ctx,{CHROME,steel,grille}=kit,{rod}=shop(ctx,kit),F=(rows,c,m,e=5)=>g.loft(rows.map(([d,w,bot,top])=>({x:0,z:dz(d),w,bot,top,e})),{seg:far?8:hero?22:close?14:8,sub:1,c,m});
 F([[.630,.250,.930,1.010],[.640,.270,.925,1.016],[1.030,.270,.925,1.016],[1.040,.250,.930,1.010]],steel,CHROME);
 if(hi)twin(()=>{for(let j=0;j<4;j++)rod([[.092,1.005,.690+j*.098],[.082,1.075,.690+j*.098]],.036,steel,CHROME,close?(hero?10:7):5);});
 F([[.612,.300,1.068,1.168],[.622,.330,1.058,1.182],[1.040,.330,1.058,1.182],[1.052,.300,1.068,1.168]],steel,CHROME,4);
 if(hi)F([[.6115,.262,1.082,1.156],[.618,.004,1.118,1.122]],black,grille,4);
};
// The panel behind the engine: a plate with a rolled edge, or a sheet of squares.
const panel=(c1,c2,m)=>(ctx,{range,grid,C,METAL,CHROME,steel})=>{
 const {g,dz,twin,hero,close,hi,far}=ctx,X=.478,Y0=.560,Y1=1.056,r=.085,D=1.094,e=y=>y>Y1-r?X-r+Math.sqrt(Math.max(0,r*r-(y-Y1+r)**2)):X-.030*unit((.80-y)/.3),mat=m?METAL:C(.30,.05,.6);
 const ys=close?[0,.2,.4,.6,.75,.84,.90,.95,.98,1].map(t=>mix(Y0,Y1,t)):[Y0,Y1-r,Y1];
 twin(()=>grid(g,ys.map(y=>[0,.5,1].map(t=>[e(y)*t,y,dz(D)])),lin(c1),mat,true));
 if(far||!hi)return;
 if(c2){const n=hero?14:8,s=2*X/n;for(let i=0;i<n;i++)for(let j=0;(j+1)*s<Y1-Y0+.001;j++)if((i+j)%2){const a=-X+i*s,b=a+s,y=Y0+j*s,q=Math.min(y+s,Y1),k=Math.max(Math.abs(a),Math.abs(b));if(k<=e(q)+.012)grid(g,[y,q].map(v=>[a,b].map(x=>[x,v,dz(D-.002)])),lin(c2),mat,true);}}
 else if(close)twin(()=>g.tube([...ys.map(y=>[e(y),y,dz(D-.004)]),[0,Y1,dz(D-.004)]],.0085,.0085,{sides:close?6:4,c:lin(c1),m:mat}));
 void CHROME;void steel;
};
// The pipe runs on under the running board to the hind axle; a bright loop guards the tail.
const under32=(loop=true)=>(ctx,kit)=>{const {twin,close,hero,far}=ctx,{CHROME,steel}=kit,{rod}=shop(ctx,kit);if(!ctx.hi)return;
 twin(()=>{rod(close?[[.630,.268,1.545],[.600,.262,1.660],[.545,.285,1.80],[.530,.320,2.30],[.500,.340,2.62]]:[[.630,.268,1.545],[.545,.285,1.80],[.500,.340,2.62]],.024,steel,CHROME,close?(hero?9:5):4);
  if(loop)rod(close?[[.400,.690,3.40],[.400,.790,3.560],[.385,.812,3.605],[.330,.815,3.622],[0,.815,3.626]]:[[.400,.690,3.40],[.390,.812,3.60],[0,.815,3.626]],.017,steel,CHROME,close?(hero?8:4):4);});};
// One long window a side: the sheet that held the second is laid new, without a hole.
const blank=(ctx,{range,grid,PAINT:_,seal,tint})=>{
 const {g,paint,PAINT,pane,rail,twin,hero,close,hi}=ctx,top=d=>rail(d)[1]-.004,P=(d,y,l)=>{const q=pane(d,Math.min(top(d),y));return [q[0]+l,q[1],q[2]];};
 sift(ctx,0,(p,c)=>p.every(([x,y,d])=>{if(d<2.148||d>2.645||y<1.044||y>top(d)+.0015)return false;const q=pane(d,Math.min(top(d),y))[0];return x>q-.004&&x<q+.024;})&&alike(c.slice(0,3),paint));
 twin(()=>grid(g,range(close?10:4,t=>{const d=mix(2.150,2.640,t);return range(close?6:3,u=>P(d,mix(1.046,top(d),u),.008));}),paint,PAINT,true));
 void hero;void hi;void seal;void tint;
};

// ==== the sedan of 1932: a closed bonnet between the shell and the cowl, no wings in front ====
export const engineBay=within(0,.62,.30,1.30,.215,.998),wings32=p=>p.every(([x,,d])=>x>.40&&d<.96)&&!within(.20,.40,.66,.90,.03,.22)(p);
const redRing=(p,c)=>alike(c.slice(0,3),[.72,.016,.020])&&p.every(([x])=>x>.55);
// One bucket on the left and a bright hoop behind it, in place of the donor's two seats and bench.
const places=(p,c)=>within(-.6,.6,.45,1.10,1.75,3.10)(p)&&c[0]<.07&&(Math.abs(c[4]-.55)<.01||p.some(([,y])=>y>.52)&&p.every(([x])=>Math.abs(x)<.52));
const driver=(ctx,kit)=>{
 const {g,dz,hero,close,hi,far}=ctx,{C,CHROME,steel}=kit,{rod}=shop(ctx,kit),c=lin('#1a1b1c'),hide=C(.55,.03,.05),F=(rows,e)=>g.loft(rows.map(([d,w,bot,top])=>({x:-.255,z:dz(d),w,bot,top,e})),{seg:far?8:hero?20:close?14:8,sub:1,c,m:hide});
 F([[1.82,.36,.480,.600],[1.85,.42,.470,.630],[2.23,.42,.470,.600],[2.26,.38,.480,.580]],4.5);F([[2.19,.36,.570,.940],[2.215,.42,.550,1.00],[2.295,.42,.550,1.01],[2.325,.36,.580,.960]],4);
 if(hi)rod([[-.50,.46,2.44],[-.50,1.02,2.44],[-.485,1.12,2.44],[-.44,1.20,2.44],[-.36,1.25,2.44],[-.255,1.27,2.44],[-.15,1.25,2.44],[-.07,1.20,2.44],[-.025,1.12,2.44],[-.01,1.02,2.44],[-.01,.46,2.44]],.022,steel,CHROME,hero?10:close?8:5);
};
export const bonnet32=(ctx,kit)=>{
 const {g,dz,paint,PAINT,twin,hero,close,hi,far}=ctx,{range,grid,seal,tint,C,CHROME,steel}=kit,{rod,drum}=shop(ctx,kit),D0=.140,D1=1.030,n=hero?14:close?9:hi?5:2,k=hero?10:close?7:hi?5:3;
 const P=(t,u)=>{const d=mix(D0,D1,t),w=mix(.205,.392,t**.9),b=mix(.965,1.030,t),h=mix(1.074,1.126,t),a=u*Math.PI/2,p=2/2.9;return [w*Math.max(0,Math.cos(a))**p,b+(h-b)*Math.sin(a)**p,dz(d)];};
 const S=(t,v,l=0)=>{const q=P(t,0);return [q[0]-.012*v+l,mix(q[1],.470,v),q[2]];};
 twin(()=>{grid(g,range(n,t=>range(k,u=>P(t,u))),paint,PAINT,true);grid(g,range(n,t=>range(3,v=>S(t,v))),paint,PAINT,false);
  if(!hi)return;const shut=tint(paint,.2);
  g.tube(range(n,t=>{const q=P(t,.02);return [q[0]+.002,q[1],q[2]];}),.0050,.0050,{sides:4,c:paint,m:PAINT});
  g.tube(range(k,u=>{const q=P(.965,u);return [q[0],q[1]+.001,q[2]];}),.0036,.0030,{sides:4,c:shut,m:seal});g.tube(range(3,v=>S(.965,v,.001)),.0036,.0030,{sides:4,c:shut,m:seal});
  g.tube(range(n,t=>{const q=P(t,1);return [0,q[1]+.001,q[2]];}),.0036,.0030,{sides:4,c:shut,m:seal});});
 if(far)return;
 // the axle, its rods and drums, the pipes along the frame
 twin(()=>{rod([[0,.265,.330],[.32,.265,.334],[.48,.300,.360],[.70,ctx.G.rF,.367]],.026,lin('#c62a2c'),PAINT,close?8:5);
  drum([.590,ctx.G.rF,ctx.S.front],'x',[[.050,-.080],[.128,-.066],[.132,.020],[.110,.050]],steel,kit.METAL,close?18:9);
  for(const y of [.360,.430])rod([[.440,y,.60],[.500,y-.01,.80],[.520,y-.02,1.10],[.530,.340,1.45]],.026,steel,CHROME,close?8:5);
  rod([[.530,.340,1.40],[.540,.325,2.30],[.520,.320,2.72]],.024,steel,CHROME,close?8:5);
  if(close)for(let j=0;j<5;j++)drum([.560,.345,1.42+j*.17],'y',[[.0005,-.040],[.020,-.036],[.026,0],[.020,.036],[.0005,.040]],black,C(...SATIN),8);});
};

// ==== 1934, five windows: louvres in the roof, the bonnet's top in the second colour ====
const slots=(d0,d1,rows,x1)=>(ctx,{PAINT:_})=>{const {g,paint,PAINT,dz,hero}=ctx;if(!hero)return;
 for(let j=0;j<rows;j++)for(let i=0;i<11;i++){const x=mix(-x1,x1,j/(rows-1)),d=mix(d0,d1,i/10),q=roofY(ctx,Math.abs(x),d);if(q)g.box(x,q+.002,dz(d),.052,.010,.014,paint,PAINT);}};
// (the height of the roof at x and d: the highest painted vertex near)
const roofY=(ctx,x,d)=>{const m=ctx.roofs||(ctx.roofs=(()=>{const {g,G}=ctx,o=[];for(let k=0;k<g.v.length;k+=17)if(g.v[k+1]>1.30)o.push([Math.abs(g.v[k]),g.v[k+1],g.v[k+2]-G.z0]);return o;})());let a=0,s=0;for(const [u,y,e] of m){const r=(u-x)**2+(e-d)**2;if(r<.02){const w=1/(r+1e-4)**1.5;a+=y*w;s+=w;}}return s?a/s:0;};

// ==== 1934, three windows ====
const {under,lean,BELT,FOOT}=FORM04B;
// All that stands outside the body: wings, boards, wells, bumpers; the lamps stay.
const bare=(p,c)=>alike(c.slice(0,3),[.95,.94,.90])||p.some(([x,y,d])=>y<1.03&&x>under(Math.max(.30,Math.min(3.94,d)),Math.min(y,BELT(Math.max(.30,Math.min(3.94,d)))))[0]+.006)&&(c[5]<.1||!within(0,.52,.585,.92,.10,.46)(p))||p.every(([,y,d])=>d<.262&&y<.62)||p.some(([,,d])=>d>3.99);
const block34=(p,c)=>(c[5]>.07||c[4]>.3)&&within(0,.46,.38,1.06,.60,1.36)(p);
// The bonnet's sides, closed; louvres in them.
const sides=louvre=>(ctx,kit)=>{
 const {g,dz,paint,PAINT,twin,hero,close,hi}=ctx,{range,grid,tint,seal}=kit,n=close?(hero?14:9):hi?5:2,at=(d,y,l=0)=>{const p=under(d,y);return [p[0]+.003+l,p[1],dz(lean(d,y))];};
 twin(()=>{grid(g,range(n,t=>{const d=mix(.640,1.235,t);return range(close?6:3,u=>at(d,mix(BELT(d)-.004,FOOT(d),u)));}),paint,PAINT,false);
  if(hi)g.tube(range(6,t=>at(.660,mix(BELT(.66)-.02,FOOT(.66)+.02,t),.001)),.0034,.0030,{sides:4,c:tint(paint,.2),m:seal});
  if(close&&louvre)for(let j=0;j<18;j++){const d=mix(.740,1.200,j/17);g.tube(range(4,t=>at(d+.045*t,mix(.900,.700,t),.004)),.0075,.0060,{sides:5,c:paint,m:PAINT});if(hero)g.tube(range(3,t=>at(d+.013+.045*t,mix(.900,.700,t),.002)),.0040,.0030,{sides:4,c:black,m:seal});}});
};
// Open wheels: arms, springs and steering in front, the axle and its springs behind.
const legs=(ctx,kit)=>{
 const {G,S,twin,hero,close,hi,far}=ctx,{CHROME,METAL,steel}=kit,{rod,drum}=shop(ctx,kit),A=S.front,Z=A+G.WB,x=G.trackF/2-G.wF/2-.04,X=G.trackR/2-G.wR/2-.03,n=close?(hero?10:7):hi?5:4;
 // two round lamps in the tail
 twin(()=>{const o=[.262,.530,Z+.632],m=close?(hero?20:12):7;if(hi)drum(o,'z',[[.040,-.05],[.044,.002],[.036,.010]],steel,CHROME,m);drum(o,'z',far?[[.040,-.02],[.0005,.012]]:[[.036,.006],[.022,.016],[.0005,.020]],[.62,.014,.012],kit.LIGHT,m);});if(far)return;
 twin(()=>{for(const [y,d] of [[G.rF+.085,.055],[G.rF-.085,.075]])for(const s of [-1,1])rod([[.130,y+.03,A+s*d*1.5],[.300,y+.02,A+s*d],[x,y,A]],.0150,steel,CHROME,n);
  rod([[x,G.rF-.105,A],[x,G.rF+.105,A]],.026,steel,CHROME,n);rod([[x-.02,G.rF,A],[x+.07,G.rF,A]],.040,steel,METAL,n);
  if(hi){rod([[.250,G.rF-.075,A-.045],[.330,G.rF+.02,A-.050],[.290,G.rF+.18,A-.045]],.016,steel,CHROME,n);for(let j=0;j<(close?6:3);j++)drum([mix(.262,.326,j/6),mix(G.rF-.05,G.rF+.11,j/(close?6:3)),A-.048],'y',[[.030,-.007],[.034,0],[.030,.007]],steel,CHROME,close?10:6);}
  rod([[0,G.rR,Z],[X+.06,G.rR,Z]],.044,steel,CHROME,n);if(hi){rod([[.330,G.rR+.02,Z+.07],[.300,G.rR+.30,Z+.04]],.018,steel,CHROME,n);rod([[.420,.330,Z-.62],[.440,G.rR-.02,Z]],.016,steel,CHROME,n);}
  rod([[.360,.290,1.60],[.380,.280,2.50],[.420,.290,2.78],[.440,.300,2.90]],.024,steel,CHROME,n);});
};
// The whole body h lower over its wheels.
const lower=h=>ctx=>{const v=ctx.g.v;for(let k=0;k<v.length;k+=17){const f=v[k+16];if(f&&f!==3)continue;v[k+1]-=h;if(f)v[k+14]-=h;}};
const SINK=.090;
// A lower roof: what stands above the waist is pressed down to k of its height.
const chop=k=>ctx=>{const {g,G}=ctx;for(let i=0;i<g.v.length;i+=17){const d=g.v[i+2]-G.z0,y=g.v[i+1];if(y>1.20&&d>1.4){g.v[i+1]=1.20+(y-1.20)*k;const q=Math.hypot(g.v[i+3],g.v[i+4]/k,g.v[i+5])||1;g.v[i+3]/=q;g.v[i+4]/=k*q;g.v[i+5]/=q;}if(g.v[i+16]&&g.v[i+14]>1.20)g.v[i+14]=1.20+(g.v[i+14]-1.20)*k;}};
// The bright pipe that runs along below the bonnet of the lakes cars.
const lakes=(ctx,kit)=>{const {twin,close,hero,far,dz}=ctx,{CHROME,steel}=kit,{rod}=shop(ctx,kit);if(far)return;void dz;
 twin(()=>{for(const o of [0,.055])rod([[.330,.430-o,.98],[.420,.400-o,1.06],[.480,.370-o,1.24],[.550,.345-o*.8,1.60],[.590,.335-o*.6,1.86]],.024,steel,CHROME,close?(hero?10:7):4);rod([[.585,.318,1.84],[.600,.314,1.98]],.036,steel,CHROME,close?(hero?12:8):5);});};
// The coupe that a real street rod lent its shape to: the roof cut low, two small lamps close to the shell in buckets of the car's own paint.
const luceLamps=c=>(ctx,kit)=>{const {twin,close,hero,hi,far}=ctx,{CHROME,steel,LENS,PAINT:_}=kit,{drum,rod}=shop(ctx,kit),n=close?(hero?26:16):hi?9:6,o=[.330,.690,.120],tone=c?lin(c):ctx.paint;void _;
 twin(()=>{drum(o,'z',far?[[.082,-.06],[.0005,-.075]]:[[.0005,.115],[.040,.100],[.070,.062],[.082,.010],[.084,-.040],[.080,-.052]],tone,ctx.PAINT,n);if(far)return;drum(o,'z',[[.080,-.050],[.076,-.060],[.070,-.054]],steel,CHROME,n);drum(o,'z',[[.070,-.054],[.040,-.066],[.0005,-.070]],[.82,.80,.66],LENS,n);if(hi)rod([[.150,.640,.27],[.300,.675,.18]],.026,tone,ctx.PAINT,6);});};
// (and the shell drawn out ahead of the axle, its foot well forward of its head)
const laid=ctx=>{const {g,G}=ctx,v=g.v;for(let k=0;k<v.length;k+=17){const f=v[k+16],d=v[k+2]-G.z0;if(f&&f!==3||d>.80||Math.abs(v[k])>.56)continue;v[k+2]-=unit((.80-d)/.55)*(.130+.130*unit((.94-v[k+1])/.55));}};
const oldLamps=p=>p.every(([x,y,d])=>d<.47&&d>-.05&&x>.16&&y>.70&&y<1.02)&&p.some(([x,,d])=>x>.300);
const LONG=.345,to=d=>d+LONG*unit((d-.62)/.86);
const longPack={...three,shapes:{window34:{...three.shapes.window34,length:3.970+LONG,body:three.shapes.window34.body.map(([d,...r])=>[to(d),...r]),cabin:{...three.shapes.window34.cabin,open:{...three.shapes.window34.cabin.open,foot:[1.560+LONG,1.10],top:[1.580+LONG,1.12,1.50]},a:1.5+LONG,b:1.76+LONG,c:2.7+LONG,d:3+LONG,door:2.2+LONG,quarter:2.5+LONG},seat:2.22+LONG}},
 // (it lays its whole body itself: what it has laid is carried back from the bonnet on)
 features:kit=>{const run=three.features(kit).window34;return {window34:ctx=>{const {g,G,dz}=ctx;run(ctx);for(let k=0;k<g.v.length;k+=17){const f=g.v[k+16];if(f&&f!==3)continue;g.v[k+2]=dz(to(g.v[k+2]-G.z0));if(f)g.v[k+15]=dz(to(g.v[k+15]-G.z0));}}};}};
// (its parts are dropped in the measures of the shorter car)
const back=d=>{let a=0,b=5;for(let k=0;k<22;k++){const m=(a+b)/2;if(to(m)<d)a=m;else b=m;}return a;},short=f=>(p,c,kit)=>f(p.map(([x,y,d])=>[x,y,back(d)]),c,kit);
const longer=f=>(ctx,kit)=>stretched(at=>f(at,kit),LONG,to)(ctx);

// (the mouth of the bay and the plate at the tail of the donor)
const tag34=p=>within(0,.13,.59,.70,3.90,3.99)(p);
const INK=lin('#141517');
const boards=(ctx,{C})=>recoat(ctx,0,([x,y,d],q)=>x>.70&&y<.462&&d>1.40&&d<2.58&&alike(q,ctx.paint),INK,C(...SATIN));
const block=(ctx,{CHROME,steel})=>{const {g,dz,hero,close,hi}=ctx;if(!hi)return;g.loft([[.800,.150,1.110,1.166],[.812,.176,1.100,1.176],[1.060,.176,1.120,1.192],[1.074,.150,1.130,1.182]].map(([d,w,bot,top])=>({x:0,z:dz(d),w,bot,top,e:7})),{seg:hero?20:close?14:8,sub:1,c:steel,m:CHROME});};
const cast=(ctx,{METAL})=>recoat(ctx,0,(p,q)=>alike(q,[.40,.036,.028]),[.55,.56,.57],METAL);

// (seen from the track the finned drums are left out)
const light=(ctx,kit)=>{if(ctx.hi&&!ctx.close)strip((p,c)=>alike(c.slice(0,3),[.62,.63,.64])&&within(.33,.76,.14,.56,.12,.46)(p))(ctx,kit);};
const five32=(own,plate,...more)=>({...own,after:all(unburnt,light,bars,stacks,panel(...plate),under32(),...more)});
export const pack=donorPack([
 {pack:deuce,car:'ford32',shape:dark,drop:any(blower,braces),cars:{
  'hundred-54508':five32({wheel:{...rally,front:{...rally,dish:.016,lip:.030}}},['#23262b','#8fb0cf']),
  '100-19025-ford':five32({wheel:steelies},['#b9bcbe',null,true]),
  '100-20287-magenta':five32({wheel:caps('#d6d8d9')},['#d9d9d5'],white()),'100-20287-teal':five32({wheel:caps('#d6d8d9')},['#d9d9d5'],white()),
  '100-27009-ford':five32({wheel:caps('#c4262b')},['#17181a','#efeee8'],white())}},
 {pack:deuce,car:'ford32',shape:dark,drop:any(blower,braces),after:all(unburnt,bars,horns,panel('#17181a','#efeee8'),blank),wheel:{...rally,front:{...rally,dish:.024}},cars:{'100-56567-yellow':{},'100-56567-orange':{}}},
 {pack:vicky,car:'vicky32',shape:{...dark,cabin:{solo:true}},wheel:{...star,count:3,width:.050},after:all(strip(any(engineBay,wings32,redRing,places)),bonnet32,driver,dye('#c8262c',(x,y,d)=>d<.40&&x<.42)),cars:{'100-54517':{}}},
 {pack:blown,car:'blown34',shape:dark,wheel:five34(),drop:(p,c)=>alike(c.slice(0,3),[.95,.94,.90]),after:slots(1.72,2.30,5,.20),cars:{'hundred-54512':{after:dye('#141518',(x,y,d,n)=>d>.38&&(y>1.055||y>.86&&n>.45))},'100-53820-blown-ford':{}}},
 {pack:three,car:'window34',shape:dark,wheel:{...slotted34()},after:all(strip(tag34),boards,block,cast),cars:{'100-56572-blue':{},'100-56572-grey':{}}},
 {pack:three,car:'window34',after:all(strip(any(bare,block34,tag34)),sides(false),lower(SINK),legs),cars:{
  '100-54545':{shape:dark,wheel:star,after:dye('#141518',(x,y,d,n)=>d>.45&&(y>1.10||n>.50&&d<3.72))},}},
 {pack:three,car:'window34',after:all(strip(any(bare,block34,tag34,oldLamps)),sides(false),chop(.70),lower(SINK),laid,legs),cars:{
  '100-vern-luce-15798':{shape:tan,wheel:{...rally,holes:[.105,.013],width:.03,front:undefined},after:luceLamps()},
  '100-29361-vern-luce':{shape:dark,wheel:{...star,front:thin},after:all(dye('#efd91c',(x,y,d)=>d<.70&&y>.20),luceLamps('#efd91c'))},
  '100-54652-vernluce':{shape:dark,wheel:{...star,front:thin},after:all(dye('#e8dc22',(x,y,d)=>d<.66&&y>.20),luceLamps('#e8dc22'))}}},
 {pack:longPack,car:'window34',shape:dark,after:all(strip(short(any(bare,block34,tag34))),longer(sides(true)),chop(.62),lower(SINK),legs,lakes),cars:{'100-54523':{after:dye('#f0d62a',(x,y,d)=>d<.56&&y>.31),wheel:{...steelies,holes:undefined,width:.075,taper:[1,1,1,1],tone:'#c4262b'}},'100-57338':{wheel:star}}},
]);
function five34(){return {count:5,width:.033,lip:.030,twist:0,dish:.040,polished:true,bright:true,hub:true,taper:[1.1,.95,.95,1.35],tone:'#d3d5d6',cap:'#dcdedf',front:{count:5,width:.030,lip:.024,twist:0,dish:.012,polished:true,bright:true,hub:true,taper:[1.1,.95,.95,1.35],tone:'#d3d5d6',cap:'#dcdedf'}};}
function slotted34(){return {count:4,width:.046,lip:.034,twist:0,dish:.028,polished:true,bright:true,hub:true,taper:[.62,.82,1.04,1.34],tone:'#d6d8d9',cap:'#d0d2d3'};}
