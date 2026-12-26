// Takes the roof off a hand-drawn hardtop of the garage: the same shell with a well cut into its deck, a bowed screen in a bright frame,
// and a cockpit drawn here: carpet, bucket seats, a bench behind them, a dash with the car's wheel, trimmed doors. For castings of the
// open versions of those cars (road100-fine-11.js and on). From photographs of the castings; no scans, no third-party meshes, no marks.
import {lin} from './mesh.js?v=5';
import {clubTools} from './roadclub.js?v=5';
import {facing} from './road21forms.js?v=1';
import {sift} from './road100-fine.js?v=1';
import {mix,unit} from './road100-trim.js?v=1';

const HIDE=[.55,.03,.05],PILE=[.86,.02,.04],SATIN=[.42,.1,.35];
// open: {foot, top, bow: the screen, as in roadmodels.js; pit: [where the well begins, where it ends]; half: half its width; floor; seat: the
// distance of the front seats' backs; bench: the same behind, if there is one; x: how far out the front seats sit; trim: [seats, doors and
// dash, carpet]; rim: the colour of the steering wheel; cover: the colour of a folded top behind the seats}
export function opened(pack,car,{foot,top,bow=.10,pit:[p0,p1],half,floor=.33,seat,bench,x:sx=.350,trim=['#1c1d20','#17181a','#101113'],rim='#141518',cover,columns=14,shape={}}){
 const S=pack.shapes[car],own={...S,roof:undefined,columns,seat,...shape,lid:{open:floor,start:p0,end:p1,half:()=>half,c:'#000000',m:[.8,0,0]},
  cabin:{...S.cabin,paint:undefined,open:{foot,top,bow,plain:true},a:foot[0],b:top[0],c:p1-.02,d:p1,door:p1-.3,quarter:p1-.1,...shape.cabin}};
 const features=kit=>{
  const shell=pack.features(kit)[car],{C,CHROME,METAL,steel,range,grid}=kit,{shop,spin,turned}=clubTools(kit);
  return {[car]:ctx=>{
   const {g,G,hero,close,hi,far,dz,bonnet,twin,pane,rail}=ctx,from=g.i.length;
   // (what the hardtop has round its side and rear windows lands far below the road, and goes)
   const screen=ctx.screen;ctx.rail=()=>[.5,1.2];ctx.pane=(d,y)=>[.2,y-9,dz(d)];ctx.screen=(k,...a)=>k?[.2,-9,dz(3)]:screen(k,...a);
   try{shell(ctx);}finally{ctx.pane=pane;ctx.rail=rail;ctx.screen=screen;}
   sift(ctx,from,p=>p.some(q=>!(q[1]>-1)));
   if(far)return;
   const {rod,drum}=shop(ctx),face=facing(g,grid),[hide,door,wool]=trim.map(c=>lin(c)),q=C(...HIDE),pile=C(...PILE),W=half-.004,at=(x,y,d)=>[x,y,dz(d)],n=close?(hero?14:9):hi?5:2,H=bonnet((p0+p1)/2,half)[1],F=floor+.012;
   // a cushion or a back: rings of a rounded section, [distance, height] of their middles, half width, half thickness, and the way they lean
   const pad=(x,rows,c,m=q,seg=close?(hero?18:12):hi?8:4)=>{const ring=([d,y,w,h,a=0])=>range(seg,t=>{const s=t*2*Math.PI,k=v=>Math.sign(v)*Math.abs(v)**.5,u=k(Math.cos(s))*w,l=k(Math.sin(s))*h;return at(x+u,y+l*Math.cos(a),d+l*Math.sin(a));}),r=rows.map(ring),end=(e,p)=>[r[e],r[e].map(()=>at(x,p[1],p[0]))];
    const mid=p=>p.reduce((s,v)=>s.map((k,i)=>k+v[i]/p.length),[0,0,0]),quad=(a,b,z)=>{for(let t=0;t<seg;t++){const o=mid([a[t],a[t+1],b[t],b[t+1]]);face([[a[t],a[t+1]],[b[t],b[t+1]]],c,m,o.map((v,i)=>v-z[i]));}};
    for(let j=0;j+1<r.length;j++)quad(r[j],r[j+1],mid([...r[j].slice(1),...r[j+1].slice(1)]));void end;
    for(const e of [0,rows.length-1]){const z=mid(r[e].slice(1)),i=mid(r[e?e-1:1].slice(1)),o=z.map((v,k)=>v-i[k]);for(let t=0;t<seg;t++)face([[r[e][t],r[e][t+1]],[z,z]],c,m,o);}};
   // ---- the well: carpet, tunnel, the lining of the doors, the walls ahead and behind ----
   face(range(close?6:3,t=>[-W,0,W].map(x=>at(x,F,mix(p0+.01,p1-.01,t)))),wool,pile,[0,1,0]);
   twin(()=>{
    const y1=d=>bonnet(d,half)[1]-.004,ds=range(close?12:5,t=>mix(p0+.004,p1-.004,t));
    face(ds.map(d=>[[W-.002,y1(d)],[W-.026,y1(d)-.010],[W-.040,y1(d)-.060],[W-.046,mix(y1(d),F,.55)],[W-.030,F]].map(([x,y])=>at(x,y,d))),door,q,[-1,.1,0]);
    if(close)face([p0+.34,Math.min(p1-.35,seat+.28)].map(d=>[[W-.050,H-.120],[W-.092,H-.130],[W-.092,H-.165],[W-.050,H-.185]].map(([x,y])=>at(x,y,d))),hide,q,[-1,.3,0]);
    if(close)rod([[W-.046,H-.235,p0+.58],[W-.075,H-.235,p0+.60],[W-.075,H-.235,p0+.70],[W-.046,H-.235,p0+.72]],.0065,steel,CHROME,5);
   });
   face(range(4,t=>[F,.60,bonnet(p1-.01,0)[1]-.006].map((y,i)=>at(mix(-W,W,t),i===2?bonnet(p1-.01,Math.abs(mix(-W,W,t)))[1]-.006:y,p1-.012))),door,q,[0,0,-1]);
   if(hi)pad(0,[[p0+.05,F+.02,.10,.10],[p0+.30,F,.095,.085],[seat+.05,F,.085,.075],[(bench||p1)-.42,F,.080,.06]],wool,pile,close?10:6);
   // ---- seats: two in front, each a cushion and a back with a rounded crown; the bench behind them ----
   const back=(x,w,s,h0,h1,th)=>pad(x,[[s-.075,h0,w*.95,th*.8,1.2],[s-.045,mix(h0,h1,.18),w,th,1.2],[s+.020,mix(h0,h1,.60),w,th*.95,1.25],[s+.062,mix(h0,h1,.90),w*.92,th*.80,1.25],[s+.075,h1,w*.80,th*.45,1.25]].map(([d,y,W2,t,a])=>[d,y,W2,t,Math.PI/2-.24]),hide),
    cushion=(x,w,a,b,y,th)=>pad(x,[[a,y-.005,w*.92,th*.55],[a+.030,y,w,th],[mix(a,b,.6),y-.010,w,th],[b,y-.030,w*.96,th*.7]],hide);
   if(hi)twin(()=>{cushion(sx,.235,seat-.50,seat-.02,F+.150,.070);back(sx,.230,seat,F+.170,H+.045,.055);
    if(close){for(const u of [-.10,0,.10])rod([[sx+u,F+.2215,seat-.45],[sx+u,F+.2215,seat-.12]],.0055,hide.map(v=>v*.45),q,4);
     for(const u of [-.10,0,.10])rod([[sx+u,F+.300,seat-.112],[sx+u,mix(F+.170,H+.045,.62),seat-.043]],.0055,hide.map(v=>v*.45),q,4);}});
   if(bench){cushion(0,W-.06,bench-.42,bench-.02,F+.170,.075);back(0,W-.07,bench,F+.190,H-.005,.060);if(close)for(const u of [-.36,-.18,0,.18,.36])rod([[u,F+.330,bench-.112],[u,mix(F+.190,H,.62),bench-.047]],.0055,hide.map(v=>v*.45),q,4);}
   // ---- dash: a padded roll over a face with dials, below the foot of the screen ----
   const D=p0+.055,roll=[[-.055,H-.004],[.010,H+.010],[.040,H-.002],[.046,H-.030],[.020,H-.060],[.016,H-.170],[-.020,H-.195]];
   face(range(n,t=>{const x=mix(-W,W,t);return roll.map(([d,y])=>at(x,y-.010*(x/W)**2,D+d));}),door,q,[0,.4,1]);
   // ---- the folded top under its cover: a soft roll round the end of the well ----
   if(cover){const c=lin(cover),m=C(.72,.02,.05),end=p1-.02,path=range(close?22:10,t=>{const a=(t-.5)*2,s=Math.abs(a),x=Math.sign(a)*(s<.62?s/.62*(half-.12):half-.12+.115*Math.sin((s-.62)/.38*Math.PI/2)),d=s<.62?end:end-.30*(1-Math.cos((s-.62)/.38*Math.PI/2))-.02*(s-.62);return [x,d];});
    const sec=[[-.120,-.030],[-.118,.030],[-.085,.072],[-.020,.092],[.050,.082],[.098,.045],[.108,-.004]];
    face(path.map(([x,d],i)=>{const a=path[Math.max(0,i-1)],b=path[Math.min(path.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=(b[1]-a[1])/l*-1,nd=(b[0]-a[0])/l,k=mix(1,.72,unit((Math.abs(x)-half+.12)/.12));return sec.map(([o,h])=>{const X=x+nx*o*k,Z=d+nd*o*k;return at(X,bonnet(Z,Math.min(Math.abs(X),half+.12))[1]+h*k,Z);});}),c,m,[0,1,0]);
    if(close)for(const s of [-1,1])for(const u of [.18,.40])drum([s*u,bonnet(end+.07,u)[1]+.068,end+.060],'y',[[.009,-.004],[.009,.003],[.0005,.005]],steel,CHROME,8);}
   const wx=-sx,wy=H-.045,wd=seat-.545;
   if(close){for(const [x,r] of [[wx-.10,.046],[wx+.02,.046],[wx+.15,.036],[.06,.026]]){const p=turned(at(x,H-.105,D+.020),[0,.05,1]);spin(g,p,[[r*1.15,0],[r*1.08,.007],[r,.008]],hero?20:10,steel,CHROME);spin(g,p,[[r,.005],[.0005,.006]],hero?18:8,[.62,.63,.60],C(...SATIN));if(hero)grid(g,[.05,.85].map(k=>[-.05,.05].map(v=>p(r*k,.0075,2.2+v/(k+.1)))),[.55,.03,.02],C(...SATIN));}
    face([.18,.46].map(x=>[H-.135,H-.075].map(y=>at(x,y,D+.024))),steel,METAL,[0,0,1]);}
   // ---- the wheel turns with the car's own ----
   if(!hi)return;
   const v=g.n,p=turned([wx,wy,dz(wd)],[0,.40,1]),R=.185,INKED=C(.24,.05,.70);
   g.tube(range(hero?36:close?20:12,t=>p(R,0,t*2*Math.PI)),.0120,.0120,{sides:hero?8:close?6:4,c:lin(rim),m:INKED,up:[0,0,1]});
   for(const r of [-Math.PI/2,Math.PI/9,Math.PI*8/9])grid(g,[.025,R-.004].map(k=>[-.012,.012].map(w=>p(Math.hypot(k,w),.002,r+Math.atan2(w,k)))),steel,METAL);
   spin(g,p,[[.040,-.010],[.038,.012],[.0005,.018]],close?14:8,steel,CHROME);
   for(let i=v;i<g.n;i++){const o=i*17;g.v[o+13]=wx;g.v[o+14]=wy;g.v[o+15]=dz(wd);g.v[o+16]=3;}
   rod([[wx,wy-.010,wd-.03],[wx,H-.110,D+.02]],.017,lin('#1a1b1d'),C(...SATIN),6);
   if(hi){rod([[0,F+.09,seat-.36],[0,F+.22,seat-.38],[-.008,F+.275,seat-.36]],.008,steel,CHROME,6);if(close)drum([-.008,F+.285,seat-.358],'y',[[.0005,-.020],[.019,-.012],[.023,.002],[.017,.017],[.0005,.022]],lin('#e8e6df'),INKED,12);}
  }};
 };
 return {shapes:{[car]:own},wheels:pack.wheels,features,openers:pack.openers||(()=>({}))};
}
