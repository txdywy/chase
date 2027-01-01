// What opens on the RLC-inspired cars, as on the castings: bonnets, the 930's engine lid, doors that
// swing, scissor or lift like wings, and a bus whose body tips off its chassis. The studio mesh alone
// is cut: the closed car is built first, then its triangles are divided along the shut lines, the moving
// ones are given a hinge (shaders.js, parts 7 to 9) and what they uncover is modelled behind them.
import {STRIDE} from './mesh.js?v=5';
import {clubTools} from './roadclub.js?v=5';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;

// ---- cutting ----
// Convex outline (any order) of a set of points in a plane, counter-clockwise.
export function hull(pts){
 const p=[...pts].sort((a,b)=>a[0]-b[0]||a[1]-b[1]),turn=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);
 const half=q=>{const h=[];for(const v of q){while(h.length>1&&turn(h.at(-2),h.at(-1),v)<=1e-12)h.pop();h.push(v);}h.pop();return h;};
 return [...half(p),...half(p.reverse())];
}
// The half-spaces [nx, ny, nd, c] (inside: n·p <= c) of an outline drawn from above, (x, d), or from the side, (d, y).
const walls=(pts,axes)=>{
 const q=hull(pts);
 return q.map((a,i)=>{
  const b=q[(i+1)%q.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]),u=(b[1]-a[1])/l,v=(a[0]-b[0])/l,n=[0,0,0,u*a[0]+v*a[1]];
  n[axes[0]]=u;n[axes[1]]=v;return n;
 });
};
const above=pts=>walls(pts,[0,2]),beside=pts=>walls(pts,[2,1]);

// rules: [{pick(centre, triangle, corners), cut, hinge, back, jamb}], the first whose pick holds applies.
//  cut: half-spaces; the part of the triangle inside them is taken out (without cut: all of it);
//  hinge: [id, x, y, d] of the part it moves with; without one it is thrown away;
//  rest: the hinge of what the cut leaves over, where that moves too;
//  back(corner, index): [thickness, colour, material] of an inner skin, or null;
//  jamb(point): where the edge of the opening left in the body leads to, or null.
function carve({g,G},rules,{black,rubber}){
 const old=g.i,v=g.v,z0=G.z0;g.i=[];
 const moved=new Map(),row=i=>v.slice(i*STRIDE,i*STRIDE+STRIDE);
 const put=(r,ext)=>{const n=[...r];if(ext){n[13]=ext[0];n[14]=ext[1];n[15]=ext[2];n[16]=ext[3];}v.push(...n);return g.n++;};
 const side=(w,r)=>w[0]*r[0]+w[1]*r[1]+w[2]*(r[2]-z0)-w[3];
 const lerp=(a,b,t)=>{
  const r=a.map((x,k)=>k>8&&k<17?x:x+(b[k]-x)*t),l=Math.hypot(r[3],r[4],r[5])||1;r[3]/=l;r[4]/=l;r[5]/=l;return r;
 };
 const split=(poly,w)=>{
  const inn=[],out=[],s=poly.map(r=>side(w,r));
  poly.forEach((a,i)=>{
   const j=(i+1)%poly.length,b=poly[j],p=s[i],q=s[j];
   if(p<=1e-7)inn.push(a);if(p>=-1e-7)out.push(a);
   if(p<-1e-7&&q>1e-7||p>1e-7&&q<-1e-7){
    // (from the same end whichever side it is met from, so that neighbours share the point exactly)
    const m=p<q?lerp(a,b,p/(p-q)):lerp(b,a,q/(q-p));inn.push(m);out.push(m);
   }
  });
  return [inn,out];
 };
 const area=p=>{let s=0;for(let i=1;i<p.length-1;i++){const [a,b,c]=[p[0],p[i],p[i+1]],u=[0,1,2].map(k=>b[k]-a[k]),w=[0,1,2].map(k=>c[k]-a[k]);s+=Math.hypot(u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]);}return s;};
 const fan=(poly,ext)=>{const q=poly.map(r=>put(r,ext));for(let i=1;i<q.length-1;i++)g.tri(q[0],q[i],q[i+1]);};
 const inner=(poly,cut,rule,ext,t)=>{
  const spec=rule.back?.(poly[0],t);if(!spec)return;
  const [th,c,m]=spec,deep=poly.map(r=>{const n=[...r];for(let k=0;k<3;k++){n[k]-=r[3+k]*th;n[3+k]=-r[3+k];n[6+k]=c[k];}for(let k=0;k<4;k++)n[9+k]=m[k];return n;});
  fan([...deep].reverse(),ext);
  // Along the cut itself: the edge of the panel, and the return of the body it shuts against.
  if(cut)poly.forEach((a,i)=>{
   const j=(i+1)%poly.length,b=poly[j],w=cut.find(w=>Math.abs(side(w,a))<1e-6&&Math.abs(side(w,b))<1e-6);
   if(!w||Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])<1e-4)return;
   const edge=(p,n)=>{const r=[...p];r[3]=n*w[0];r[4]=n*w[1];r[5]=n*w[2];return r;};
   const thick=k=>{const r=edge(poly[k],1);for(let q=0;q<3;q++)r[q]=deep[k][q];return r;};
   fan([edge(a,1),thick(i),thick(j),edge(b,1)],ext);
   const to=rule.jamb&&[a,b].map(p=>rule.jamb([p[0],p[1],p[2]-z0]));
   if(to){
    const dull=(p,at)=>{const r=edge(p,-1);if(at){r[0]=at[0];r[1]=at[1];r[2]=at[2]+z0;}for(let k=0;k<3;k++)r[6+k]=black[k];for(let k=0;k<4;k++)r[9+k]=rubber[k];return r;};
    fan([dull(a),dull(b),dull(b,to[1]),dull(a,to[0])]);
   }
  });
 };
 for(let t=0;t<old.length;t+=3){
  const ids=[old[t],old[t+1],old[t+2]],o=ids[0]*STRIDE;
  if(v[o+16]>.5){g.tri(...ids);continue;} // wheels and the steering wheel turn on their own
  const c=[0,1,2].map(k=>ids.reduce((s,i)=>s+v[i*STRIDE+k],0)/3-(k===2?z0:0));
  const rule=rules.find(r=>r.pick(c,t,v[o+9]));
  if(!rule){g.tri(...ids);continue;}
  const ext=rule.hinge&&[rule.hinge[1],rule.hinge[2],rule.hinge[3]+z0,rule.hinge[0]+.5];
  const left=rule.rest&&[rule.rest[1],rule.rest[2],rule.rest[3]+z0,rule.rest[0]+.5];
  let poly=ids.map(row);const rest=[];
  for(const w of rule.cut||[]){
   const [i,o]=split(poly,w);poly=i;
   if(o.length>2&&area(o)>1e-9)rest.push(o);
   if(poly.length<3||area(poly)<1e-9){poly=null;break;}
  }
  if(!poly){if(left)fan(ids.map(row),left);else g.tri(...ids);continue;}
  for(const p of rest)fan(p,left);
  if(ext){
   if(rest.length||poly.length>3)fan(poly,ext);
   else g.tri(...ids.map(i=>{const k=i+'/'+ext;let n=moved.get(k);if(n===undefined)moved.set(k,n=put(row(i),ext));return n;}));
   inner(poly,rule.cut,rule,ext,t);
  }
 }
}

// Opening parts of one car: called once the closed car is complete, `parts` holds where in the index
// list its body, cabin and own features begin.
// `more` is what the other cars' files need to cut theirs open.
export function openers(kit){
 const {C,CHROME,METAL,black,dark,lamp,grey,steel,red,rubber,enamel,grille,seal,range,grid,pair,lin}=kit;
 const {shop}=clubTools(kit),satin=C(.42,.1,.35),iron=C(.42,.5,.2),hide=C(.55,.03,.05),carpet=C(.86),cast=C(.36,.75,.1);
 const liner=[.040,.042,.047],alloy=[.40,.41,.43],brass=[.50,.33,.10],blue=[.03,.09,.30];

 // Sheet metal, as against the seals, seams and trim made of the same kind of material.
 const lacquer=r=>r[9]===kit.PAINTED&&r[12]>.84;
 // Everything drawn by fn moves about a hinge.
 const moving=({g,G},[id,x,y,d],fn)=>{
  const s=g.n;fn();
  for(let i=s;i<g.n;i++){const o=i*STRIDE;g.v[o+13]=x;g.v[o+14]=y;g.v[o+15]=G.z0+d;g.v[o+16]=id+.5;}
 };
 const tools=ctx=>{
  const {g,dz}=ctx,s=shop(ctx);
  // A hose or pipe with its corners rounded off.
  const pipe=(pts,r,c=steel,m=METAL,sides)=>{
   const path=[pts[0]];
   for(let i=1;i<pts.length-1;i++)path.push(...range(3,t=>pts[i].map((v,j)=>v+.40*((pts[i-1][j]-v)*(1-t)**2+(pts[i+1][j]-v)*t*t))));
   path.push(pts.at(-1));s.rod(path,r,c,m,sides);
  };
  // A cushion or casting: [d, width, bottom, top] sections round x.
  const form=(x,rows,c,m,{e=3.2,seg=14,sub=2}={})=>g.loft(rows.map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e})),{seg,sub,c,m});
  const cap=(x,y,d,r,c=black,m=seal)=>s.drum([x,y,d],'y',[[r,-.02],[r,.012],[r*.82,.020],[.0005,.020]],c,m,14);
  return {...s,pipe,form,cap};
 };

 // ---- under a bonnet ----
 // The lid is cut along `outline` ((x, d) of one side), a tub with sloping sides hangs from its edge.
 const lid=(ctx,parts,{outline,hinge,floor,narrow=.515,ribs,depth=.045,carry=()=>false,back=.016,from=0,lining=[liner,satin]})=>{
  // (from: where the tub begins, for a lid that reaches right to the nose; lining: its underside)
  const {g,bonnet,B,dz}=ctx,cut=above([...outline,...outline.map(([x,d])=>[-x,d])]);
  const near=([x,y,d])=>{const h=y-bonnet(Math.max(0,d),x)[1];return h>-depth&&h<.05;};
  carve(ctx,[
   {pick:(c,t)=>t>=parts.features&&carry(c,t),hinge},
   {pick:(c,t)=>(t<parts.cabin||t>=parts.features)&&near(c),cut,hinge,
    back:(r,t)=>t<parts.cabin?[back,...lining]:null,
    jamb:([x,y,d])=>[Math.sign(x)*Math.min(Math.abs(x),narrow+.02),Math.min(y-.05,.70),Math.max(d,from)]},
  ],kit);
  // Tub: from under the jamb down to the floor, open at the top.
  const q=hull([...outline,...outline.map(([x,d])=>[-x,d])]),ring=[...q,q[0]].map(([x,d])=>[Math.sign(x)*Math.min(Math.abs(x),narrow+.02),Math.max(d,from)]);
  grid(g,ring.map(([x,d])=>{const y=Math.min(bonnet(d,x)[1]-.05,.70);return [[x,y,dz(d)],[x*.97,mix(y,floor,.5),dz(d)],[x*.97,floor,dz(d)]];}),black,rubber);
  const ds=outline.map(p=>Math.max(p[1],from));
  g.box(0,floor-.01,dz((Math.min(...ds)+Math.max(...ds))/2),narrow*1.98,.02,Math.max(...ds)-Math.min(...ds),black,rubber);
  // Pressed stiffeners under the lid.
  if(ribs)moving(ctx,hinge,()=>{for(const [w,pts] of ribs)pair(g,()=>grid(g,pts.map(([x,d],i)=>{
   const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=-(b[1]-a[1])/l*w,nd=(b[0]-a[0])/l*w;
   return [[-1,.0],[-.55,.014],[.55,.014],[1,0]].map(([k,h])=>bonnet(d+nd*k,x+nx*k,-back-.003-h));
  }),...(lining[0]===liner?[grey,satin]:lining)));});
 };

 // ---- engines that sit in more than one car ----
 const each=(n,a,b,fn)=>{for(let j=0;j<n;j++)fn(mix(a,b,n>1?j/(n-1):.5),j);};
 // An air-cooled flat six behind the axle, its fan upright in the middle.
 const flatSix=(ctx,{shroud,finish,fan})=>{
  const {g,dz}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx);
  // Crankcase, cylinder shrouds, and the fan standing up behind them in its ring.
  box(0,.47,3.68,.40,.16,.34,dark,cast);
  form(0,[[3.50,.94,.52,.655],[3.56,.98,.50,.675],[3.86,.98,.50,.675],[3.93,.90,.52,.655]],shroud,finish,{e:5,seg:20});
  each(5,-.40,.40,x=>x&&box(x,.679,3.70,.012,.010,.34,black,satin));
  drum([0,.640,3.90],'z',[[.150,-.16],[.150,.045],[.143,.052],[.132,.045],[.128,-.06]],alloy,METAL,32);
  drum([0,.640,3.90],'z',[[.128,-.050],[.0005,-.052]],black,rubber,20);
  for(let j=0;j<11;j++){const a=j*2*Math.PI/11,at=(r,b,z)=>[r*Math.cos(a+b),.640+r*Math.sin(a+b),dz(3.90+z)];grid(g,[.052,.090,.126].map(r=>[at(r,-.10,.020),at(r,.16,-.030)]),fan,C(.35,.4,.4));}
  drum([0,.640,3.90],'z',[[.054,-.04],[.054,.030],[.040,.044],[.012,.046],[.0005,.052]],alloy,METAL,20);
  rod([[0,.640,3.945],[-.02,.47,3.945]],.012,black,rubber,6);
  // Intake: one plenum along the top, three runners a side, the boost pipe and its hose clips.
  form(0,[[3.52,.16,.700,.775],[3.56,.20,.690,.785],[3.70,.20,.690,.785],[3.74,.15,.700,.775]],alloy,cast,{seg:16});
  pair(g,()=>{
   each(3,3.55,3.71,d=>pipe([[.08,.735,d],[.20,.755,d],[.285,.735,d],[.300,.66,d]],.024,alloy,METAL,10));
   each(3,3.55,3.71,d=>{drum([.300,.690,d],'y',[[.031,-.010],[.031,.010]],black,rubber,12);});
   // Hot air hoses down to the heater boxes, cam covers far out.
   pipe([[.36,.675,3.52],[.42,.690,3.60],[.455,.62,3.68],[.46,.46,3.70]],.034,[.35,.16,.05],rubber,10);
   box(.455,.545,3.76,.05,.12,.40,black,satin);
  });
  pipe([[.10,.745,3.60],[.20,.795,3.53],[.38,.770,3.60],[.42,.70,3.86],[.40,.56,3.96]],.032,steel,CHROME,12);
  for(const [x,y,d] of [[.405,.730,3.76]])drum([x,y,d],'z',[[.036,-.012],[.036,.012]],blue,rubber,14);
  // Coil, oil filler, ignition box and its loom.
  drum([-.36,.735,3.88],'x',[[.0005,-.070],[.028,-.068],[.028,.060],[.012,.064],[.012,.085],[.0005,.086]],black,enamel,14);
  drum([.30,.715,3.93],'y',[[.030,-.06],[.030,.020],[.036,.022],[.036,.038],[.0005,.040]],lin('#d9b23a'),enamel,14);
  box(-.38,.725,3.60,.11,.05,.15,grey,cast);
  pipe([[-.33,.735,3.88],[-.24,.76,3.83],[-.15,.72,3.80]],.007,red,rubber,5);
  each(6,-.27,.27,(x,j)=>pipe([[x*.4,.73,3.80],[x,.715,3.82],[x*1.2,.665,3.76]],.0055,j%2?red:black,rubber,4));
 };
 // A straight six across two cam covers, plenum on one side and two turbos on the other.
 const rb26=(ctx,{cap:top=.775}={})=>{
  const {g,dz}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx);
  // Slam panel, radiator with its shroud and twin fans, strut brace.
  box(0,.735,.135,1.05,.030,.130,liner,satin);for(const x of [-.30,.30])box(x,.752,.150,.10,.012,.05,steel,METAL);
  box(0,.575,.225,.74,.30,.055,dark,grille);form(0,[[.200,.76,.715,.765],[.255,.76,.715,.765]],alloy,METAL,{e:5,seg:12,sub:1});
  box(0,.585,.262,.70,.31,.020,black,satin);cap(.27,top,.228,.022,steel,METAL);
  // Block, the two cam covers with the coil cover between, timing cover and oil cap.
  box(0,.555,.74,.30,.26,.78,dark,cast);
  const crimson=lin('#a3161d');
  pair(g,()=>form(.082,[[.375,.105,.660,.735],[.40,.125,.655,.748],[1.09,.125,.655,.748],[1.115,.105,.660,.735]],crimson,C(.45,.2,.45),{e:4,seg:12}));
  form(0,[[.42,.060,.68,.752],[1.07,.060,.68,.752]],black,satin,{e:5,seg:10,sub:1});
  each(6,.47,1.03,d=>{box(0,.756,d,.030,.010,.046,grey,satin);pair(g,()=>drum([.125,.742,d],'y',[[.008,0],[.007,.007],[.0005,.008]],steel,METAL,6));});
  box(0,.600,.345,.27,.27,.035,black,satin);
  for(const [x,y,r] of [[-.082,.690,.052],[.082,.690,.052],[0,.480,.060],[.13,.560,.040]])drum([x,y,.330],'z',[[.0005,-.030],[r*.4,-.030],[r*.8,-.022],[r,-.020],[r,.010]],alloy,METAL,18);
  drum([.085,.757,.455],'y',[[.026,-.01],[.026,.012],[.022,.018],[.0005,.019]],black,enamel,12);
  // Intake on one side: plenum, six runners, throttle; two turbos and their pipes on the other.
  const L=-1;
  form(L*.330,[[.42,.105,.640,.735],[.45,.125,.630,.748],[1.03,.125,.630,.748],[1.06,.105,.640,.735]],alloy,METAL,{e:3,seg:16});
  each(6,.48,1.0,d=>pipe([[L*.300,.665,d],[L*.215,.640,d],[L*.150,.625,d]],.022,alloy,METAL,8));
  pipe([[L*.330,.690,.43],[L*.330,.700,.34],[L*.40,.66,.26],[L*.47,.52,.22]],.036,steel,CHROME,12);
  rod([[L*.262,.700,.45],[L*.262,.700,1.03]],.010,lin('#2d59a8'),METAL,8);
  for(const d of [.56,.84]){
   drum([.300,.600,d],'z',[[.0005,-.075],[.036,-.074],[.040,-.050],[.070,-.045],[.074,-.015],[.050,0],[.030,.012],[.055,.020],[.060,.055],[.0005,.060]],alloy,METAL,20);
   pipe([[.170,.640,d+.03],[.225,.630,d+.035],[.290,.625,d+.035]],.024,[.30,.19,.12],cast,8);
   pipe([[.300,.610,d-.07],[.330,.665,d-.10],[.375,.690,d-.05],[.400,.690,.44]],.028,black,rubber,10);
  }
  box(.262,.665,.72,.13,.012,.42,alloy,METAL);
  form(.40,[[.29,.20,.61,.74],[.32,.23,.60,.752],[.45,.23,.60,.752],[.48,.20,.61,.74]],black,satin,{e:5,seg:12});
  // Strut towers and the brace across, battery, reservoirs, fuse box.
  pair(g,()=>{
   form(.455,[[.72,.10,.45,.735],[.79,.17,.45,.755],[.93,.17,.45,.755],[1.0,.10,.45,.735]],black,satin,{e:2.4,seg:14});
   drum([.445,.755,.86],'y',[[.062,0],[.062,.008],[.030,.012],[.020,.024],[.0005,.026]],steel,METAL,18);
   each(3,0,2,(_,j)=>{const a=j*2.094;drum([.445+.044*Math.cos(a),.763,.86+.044*Math.sin(a)],'y',[[.008,0],[.007,.010],[.0005,.011]],steel,CHROME,6);});
  });
  rod([[-.43,.782,.86],[-.38,.796,.86],[.38,.796,.86],[.43,.782,.86]],.015,steel,CHROME,10);
  box(-.40,.690,1.17,.17,.13,.12,liner,satin);box(-.40,.757,1.17,.172,.012,.122,lin('#e8c53a'),enamel);
  for(const x of [-.455,-.345])cap(x,.765,1.17,.011,x<-.4?red:grey,enamel);
  box(.44,.700,1.17,.13,.10,.12,lin('#cfd0c8'),satin);cap(.44,.758,1.17,.030,black);
  drum([.20,.690,1.19],'z',[[.105,-.05],[.110,.0],[.105,.03]],black,enamel,22);drum([.20,.690,1.14],'z',[[.030,-.08],[.030,0]],alloy,METAL,12);
  drum([-.47,.690,.44],'y',[[.050,-.14],[.050,.05],[.024,.062],[.024,.078],[.0005,.080]],lin('#cfd0c8'),satin,14);
  pipe([[-.10,.735,.29],[-.12,.745,.33],[-.05,.690,.37]],.022,black,rubber,8);
  rod([[.50,.700,.20],[.30,.745,1.25]],.006,grey,METAL,5);
 };

 // ---- behind a door ----
 // seam: the door's cut below the glass, [d, y]; post: where its window begins behind the windscreen
 // pillar; roof: [front, rear, half width] of the piece of roof that lifts with a gullwing; shelf: how far in
 // from the flank the door's top reaches; top: the height of its upper edge, for a door that stops short of the
 // roof rail in a painted side of its own.
 const doors=(ctx,parts,{seam,post,hinge,roof,tub,wide,mirror,rear=seam.at(-1)[0],shelf=.16,innerEdge,top=9,lining})=>{
  const {g,G,S,B,bonnet,side,rail,dz}=ctx,{base,a}=S.cabin,[id,hx,hy,hd]=hinge;
  const rules=[];
  const lower=hull([...seam,[seam[0][0],B(seam[0][0]).yh+.035],[rear,B(rear).yh+.035]]);
  // The window follows the roof rail a finger's breadth under it, up to the lifting piece of roof if there is one.
  const line=range(10,t=>mix(post,rear,t)).filter(d=>!roof||d<roof[0]||d>roof[1]).map(d=>[d,Math.min(top,rail(d)[1]-(roof?.030:.014))]);
  if(roof)line.push([roof[0],G.H+.1],[roof[1],G.H+.1]);
  const upper=hull([...line,[post-.02,B(post).yc-.10],[rear,B(rear).yc-.10]]);
  const cloth=lin(S.trimming[0]),lined=lining||cloth;
  const jamb=([x,y,d])=>[Math.sign(x)*Math.min(Math.abs(x),tub.w),y,d];
  for(const s of [-1,1]){
   const hinge=[id,s*hx,hy,hd],inside=x=>[-s,0,0,-x];
   if(mirror)rules.push({pick:([x,y,d],t)=>t>=parts.features&&x*s>mirror[0]&&y>mirror[1]&&d>mirror[2]&&d<mirror[3],hinge});
   rules.push({pick:([x,y,d],t)=>(t<parts.cabin||t>=parts.features)&&x*s>base-.02&&y<B(Math.max(0,d)).yh+(top<9&&t>=parts.features?.004:.05)&&x*s>side(d,Math.min(y,B(d).yh-.05))[0]-shelf,cut:[...beside(lower),inside(innerEdge??base-.02)],hinge,
    back:(r,t)=>lacquer(r)&&t<parts.cabin&&r[4]<.75?[.042,lined,hide]:null,jamb});
   rules.push({pick:([x,y,d],t)=>t>=parts.cabin&&t<parts.interior&&x*s>0||t>=parts.features&&(roof?x*s>roof[2]-.02:top<9&&x*s>S.cabin.roof-.05&&y>B(Math.max(0,d)).yh),cut:[...beside(upper),inside(roof?roof[2]:S.cabin.roof-.05)],hinge,
    back:(r,t)=>lacquer(r)&&(top<9||t<parts.features)?[.022,lined,hide]:null,jamb:p=>jamb([p[0]-s*.03,p[1]-(roof?.02:0),p[2]])});
  }
  // The sheet across the car at the height of the sills goes: a footwell takes its place.
  rules.push({pick:([x,y,d],t)=>t<parts.cabin&&Math.abs(x)<base+.02&&y>bonnet(d,x)[1]-.05,cut:above([[base-.02,a+.06],[-base+.02,a+.06],[base-.02,tub.d1],[-base+.02,tub.d1]])});
  carve(ctx,rules,kit);

  const {box,rod,pipe,form,drum}=tools(ctx),{w,y0,d0,d1,tunnel=.13,ty=.16,back=0,cushion=.17}=tub,belt=d=>bonnet(d,.3)[1]-.03;
  const trim=lin(S.trimming[1]),sill=Math.min(...seam.map(p=>p[1])),f=seam[0][0],seat=S.seat,rug=tub.rug||[.020,.020,.023];
  // Footwell: floor, bulkheads, the sides ahead of and behind the opening, tunnel.
  box(0,y0-.01,(d0+d1)/2,w*2,.02,d1-d0,rug,carpet);
  grid(g,range(4,u=>[y0,belt(d0)+.02].map(y=>[mix(-w,w,u),y,dz(d0)])),black,rubber);
  grid(g,range(4,u=>[[y0,-back],[belt(d1),0]].map(([y,o])=>[mix(-w,w,u),y,dz(d1+o)])),rug,carpet);
  if(!S.central)form(0,[[d0,tunnel*2.2,y0-.05,y0+ty*1.3],[d0+.35,tunnel*2,y0-.05,y0+ty],[d1-.02,tunnel*2,y0-.05,y0+ty]],rug,carpet,{e:4,seg:16});
  const chair=(x,seat)=>{
   const b=belt(seat)+.02,top=y0+cushion;
   form(x,[[seat-.52,.36,y0+.02,top-.03],[seat-.48,.41,y0+.02,top+.015],[seat-.30,.42,y0+.02,top+.01],[seat-.02,.40,y0+.02,top-.02]],cloth,hide);
   form(x,[[seat-.46,.20,top-.02,top+.028],[seat-.30,.23,top-.02,top+.024],[seat-.10,.23,top-.02,top+.012]],trim,hide,{e:4});
   for(const s of [-1,1])form(x+s*.185,[[seat-.46,.055,y0+.03,top+.02],[seat-.30,.072,y0+.03,top+.045],[seat-.06,.070,y0+.03,top+.075]],cloth,hide,{seg:10});
   if(b>top+.03){
    g.loft([[-.115,.30],[-.07,.40],[.02,.40],[.055,.36]].map(([o,wd])=>({x,z:dz(seat+o),w:wd,bot:top-.05,top:b,e:3.4,dz:.02})),{seg:14,sub:2,c:cloth,m:hide});
    for(const s of [-1,1])rod([[x+s*.09,top+.02,seat-.122],[x+s*.09,b,seat-.098]],.006,trim,hide,6);
   }
   rod([[x-.17,y0+.012,seat-.50],[x-.17,y0+.012,seat]],.010,grey,METAL,5);rod([[x+.17,y0+.012,seat-.50],[x+.17,y0+.012,seat]],.010,grey,METAL,5);
  };
  // (a driver in the middle sits ahead of the two passengers)
  if(S.central){pair(g,()=>chair(.385,seat+S.central));chair(0,seat);}
  pair(g,()=>{
   for(const [p,q,h] of [[d0,f,1],[rear,d1,1],[f,rear,0]])if(q-p>.01)grid(g,range(2,t=>{const d=mix(p,q,t);return [[w,y0,dz(d)],[w,h?belt(d)+.02:sill+.004,dz(d)]];}),black,hide);
   // Sill plate, and the seat's lower half: squab, bolsters and the back down to it.
   grid(g,range(8,t=>{const d=mix(f+.06,rear-.10,t);return [[w+.004,sill+.008,dz(d)],[side(d,sill+.03)[0]-.055,sill+.008,dz(d)]];}),...(S.sillFinish?[lin(S.sillFinish),enamel]:[steel,METAL]));
   if(S.sillFinish)rod([[w+.031,sill+.013,f+.08],[w+.031,sill+.013,rear-.12]],.006,steel,METAL,5);
   if(!S.central)chair(.36,seat);
  });
  // Dash underside, gauges' cowl support, pedals, gear lever and hand brake.
  const dy=belt(a+.3);
  grid(g,range(4,u=>[[dy-.03,a+.43],[dy-.11,a+.36],[dy-.14,d0+.02]].map(([y,d])=>[mix(-w,w,u),y,dz(d)])),dark,hide);
  const left=S.rhd?1:-1;
  for(let j=0;j<3;j++){const px=(S.central?0:left*.36)+(j-1)*.085;pipe([[px,dy-.12,d0+.06],[px,y0+.17,d0+.10],[px,y0+.12,d0+.15]],.008,grey,METAL,5);box(px,y0+.115,d0+.155,.050,.062,.012,steel,METAL);}
  const gx=S.central?.27:left*-.02,gd=seat-(S.central?.42:.56);
  drum([gx,y0+ty,gd],'y',[[.052,-.01],[.040,.022],[.016,.050],[.0005,.052]],black,hide,14);
  rod([[gx,y0+ty+.03,gd],[gx-left*-.015,y0+ty+.15,gd+.02]],.007,steel,CHROME,8);
  drum([gx+left*.015,y0+ty+.165,gd+.022],'y',[[.0005,-.024],[.018,-.016],[.024,0],[.018,.016],[.0005,.024]],tub.knob||black,enamel,14);
  pipe([[gx-left*.075,y0+ty-.01,gd+.26],[gx-left*.075,y0+ty+.045,gd+.16],[gx-left*.075,y0+ty+.055,gd+.06]],.011,black,hide,7);
  // The door's own trim: a padded panel, arm rest and pull, window winder, bright strip.
  const mid=mix(f,rear,.5),len=rear-f,cx=(d,y,l=0)=>[side(d,y)[0]-.046-l,y,dz(d)],[lo,hi]=wide;
  // (within the pair: the mirror image takes its hinge across with it)
  pair(g,()=>moving(ctx,hinge,()=>{
   const pad=(d0,d1,lo,hi,c,m,l)=>grid(g,range(10,t=>[[lo,0],[lo+.006,l],[mix(lo,hi,.5),l*1.15],[hi-.006,l],[hi,0]].map(([y,q])=>cx(mix(d0,d1,t),y,(t===0||t===1?0:q)))),c,m,true);
   const p=mix(f,rear,.17),q=mix(f,rear,.86);
   pad(p,q,mix(lo,hi,.46),mix(lo,hi,.90),trim,hide,.012);
   pad(p,q,mix(lo,hi,.08),mix(lo,hi,.36),dark,carpet,.010);
   grid(g,range(10,t=>[-.004,.004].map(k=>cx(mix(p,q,t),mix(lo,hi,.41)+k,.007))),steel,CHROME,true);
   const ay=mix(lo,hi,.58),A=t=>cx(mid+len*mix(-.12,.22,t),ay);
   g.tube(range(6,t=>{const v=A(t);return [v[0]-.030*Math.sin(Math.PI*unit(t*1.0+.0))**.5-.006,v[1]+.012*t,v[2]];}),.018,.016,{sides:8,c:dark,m:hide});
   const k=cx(mid-len*.22,mix(lo,hi,.64),.012);
   g.lathe(k,[[.020,.002],[.018,-.010],[.0005,-.012]],{axis:'x',segs:12,c:steel,m:CHROME});
   g.tube([[k[0]-.010,k[1],k[2]],[k[0]-.016,k[1]-.055,k[2]+.030]],.005,.005,{sides:6,c:steel,m:CHROME});
   g.lathe([k[0]-.016,k[1]-.055,k[2]+.030],[[.010,.002],[.010,-.018],[.0005,-.020]],{axis:'x',segs:10,c:black,m:hide});
  }));
 };

 // A row of `n` things between two stations.

 const cars={
 // The tail lid with its tray and wing, over an air-cooled flat six under its fan.
 rwb(ctx,parts){
  const {g,G,dz}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),hinge=[7,0,.835,3.46];
  const [t0,t1]=ctx.tail;
  lid(ctx,parts,{outline:[[.500,3.49],[.500,3.62],[.508,3.96],[.505,4.045],[0,4.045]],hinge,floor:.40,narrow:.50,depth:.05,
   carry:(c,t)=>t>=t0&&t<t1});
  flatSix(ctx,{shroud:lin('#b3261c'),finish:enamel,fan:lin('#d9a43a')});
  // Stay of the lid.
  moving(ctx,hinge,()=>pair(g,()=>rod([[.46,.775,3.56],[.46,.775,3.98]],.008,black,rubber,5)));
 },
 // The straight six of the Skyline under its carbon bonnet.
 r34(ctx,parts){
  const {g,S,dz}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),hinge=[7,0,.835,1.315];
  lid(ctx,parts,{outline:[...range(8,t=>{const d=mix(.076,1.316,t);return [S.lid.half(d)+.003,d];})],hinge,floor:.36,
   ribs:[[.020,[[.05,.17],[.40,.20],[.55,.32],[.57,.95],[.53,1.22],[.05,1.24]]],[.016,[[.16,.74],[.42,1.18]]]]});
  rb26(ctx);
 },
 // Two side-draught twin-choke carburettors on a small four, the lid hinged at the front.
 d510(ctx,parts){
  const {g,dz}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),hinge=[7,0,.735,.080];
  lid(ctx,parts,{outline:[[.595,.076],[.655,.110],[.668,.60],[.676,1.155],[.640,1.185],[0,1.190]],hinge,floor:.34,narrow:.50,
   ribs:[[.018,[[.05,.16],[.50,.18],[.58,.30],[.60,1.05],[.50,1.12],[.05,1.13]]],[.014,[[.05,.30],[.46,1.06]]]]});
  // Radiator, its top tank, hose and fan.
  box(0,.555,.225,.50,.31,.050,black,grille);form(0,[[.200,.50,.690,.742],[.255,.50,.690,.742]],brass,METAL,{e:5,seg:12,sub:1});cap(.12,.752,.228,.022,steel,METAL);
  pipe([[-.06,.715,.255],[-.07,.725,.32],[-.03,.690,.40]],.020,black,rubber,8);
  drum([0,.560,.305],'z',[[.0005,-.016],[.030,-.014],[.030,.05]],steel,METAL,12);
  for(let j=0;j<5;j++){const a=j*2*Math.PI/5,at=(r,b,z)=>[r*Math.cos(a+b),.560+r*Math.sin(a+b),dz(.305+z)];grid(g,[.03,.09,.145].map(r=>[at(r,-.20,-.012),at(r,.20,.016)]),lin('#e0b52a'),enamel);}
  // The block leans a little; a long ribbed cam cover with its filler, plugs and leads.
  box(0,.520,.70,.24,.27,.56,lin('#2a4d86'),satin);
  form(0,[[.43,.150,.640,.722],[.46,.175,.635,.738],[.95,.175,.635,.738],[.98,.150,.640,.722]],alloy,METAL,{e:3.6,seg:16});
  each(5,-.052,.052,x=>box(x,.739,.71,.007,.008,.44,steel,CHROME));
  drum([.0,.742,.52],'y',[[.030,-.006],[.030,.012],[.024,.018],[.0005,.019]],black,enamel,14);
  each(4,.50,.92,(d,j)=>{drum([.112,.600,d],'x',[[.012,-.03],[.012,.018],[.0005,.020]],lamp,enamel,8);pipe([[.128,.600,d],[.180,.625,d],[.185,.640,mix(d,.60,.5)],[.165,.600,.56]],.006,lin('#e0641a'),rubber,5);});
  drum([.165,.560,.56],'y',[[.035,-.06],[.035,.02],[.026,.045],[.0005,.048]],black,satin,14);
  // Carburettors: bodies, float covers and four bright trumpets; opposite, the four-into-one header.
  each(2,.590,.830,d=>{
   form(-.235,[[d-.085,.10,.585,.650],[d-.07,.12,.575,.660],[d+.07,.12,.575,.660],[d+.085,.10,.585,.650]],alloy,cast,{e:4,seg:12});
   box(-.232,.672,d,.075,.024,.075,alloy,METAL);drum([-.232,.684,d],'y',[[.010,0],[.010,.012],[.0005,.014]],brass,METAL,8);
   for(const o of [-.044,.044]){
    drum([-.300,.618,d+o],'x',[[.024,.02],[.024,-.050],[.030,-.075],[.040,-.084],[.041,-.080],[.030,-.066],[.022,-.045],[.021,0]],steel,CHROME,20);
    drum([-.300,.618,d+o],'x',[[.0215,-.030],[.0005,-.032]],black,rubber,12);
    pipe([[-.185,.615,d+o],[-.140,.600,d+o],[-.110,.590,d+o]],.022,alloy,METAL,8);
   }
  });
  rod([[-.232,.708,.50],[-.232,.708,.92]],.006,lin('#2d59a8'),METAL,6);
  each(4,.52,.90,d=>pipe([[.115,.545,d],[.200,.550,d],[.265,.500,mix(d,.80,.35)],[.285,.380,mix(d,.88,.7)]],.019,[.62,.62,.60],C(.5,0,.25),8));
  // Strut tops and a brace, battery, brake cylinders, washer bottle, catch tank.
  pair(g,()=>{form(.435,[[.60,.10,.42,.665],[.65,.16,.42,.690],[.78,.16,.42,.690],[.83,.10,.42,.665]],ctx.paint,ctx.PAINT,{e:2.4,seg:14});drum([.430,.690,.715],'y',[[.050,0],[.050,.008],[.020,.012],[.0005,.022]],steel,METAL,16);});
  rod([[-.42,.712,.715],[-.36,.752,.715],[.36,.752,.715],[.42,.712,.715]],.012,lin('#e0641a'),enamel,8);
  box(.38,.620,1.05,.20,.15,.13,black,satin);for(const x of [.32,.44])cap(x,.702,1.05,.010,x<.4?red:grey,enamel);
  each(2,-.40,-.29,x=>{rod([[x,.655,1.16],[x,.650,1.04]],.020,alloy,METAL,10);drum([x,.670,1.07],'y',[[.024,0],[.024,.045],[.0005,.047]],lin('#d9d6c2'),satin,12);});
  drum([-.40,.600,.36],'y',[[.050,-.10],[.050,.07],[.018,.085],[.018,.100],[.0005,.101]],steel,CHROME,18);
  moving(ctx,hinge,()=>{for(const s of [-1,1])box(s*.40,.715,.115,.05,.03,.07,grey,METAL);});
 },
 // A small four standing upright behind the front axle, red-topped, blown by a belt-driven centrifugal
 // supercharger at its front corner; pink wherever the workshop had paint left.
 s2000(ctx,parts){
  const {g,dz,paint,PAINT}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),hinge=[7,0,.820,1.470];
  lid(ctx,parts,{outline:[[.200,.150],[.285,.165],[.375,.55],[.485,1.00],[.572,1.36],[.575,1.44],[.520,1.462],[0,1.470]],hinge,floor:.32,narrow:.50,
   ribs:[[.018,[[.05,.24],[.22,.25],[.30,.50],[.46,1.22],[.42,1.36],[.05,1.38]]],[.014,[[.10,.34],[.38,1.28]]]]});
  // Radiator lying back behind the bumper, slam panel, hoses, twin fans.
  // Keep the slam panel and radiator below the closed sloping nose envelope.
  box(0,.525,.185,.86,.024,.075,paint,PAINT);
  box(0,.455,.265,.70,.23,.050,black,grille);form(0,[[.238,.70,.520,.558],[.292,.70,.520,.558]],alloy,METAL,{e:5,seg:12,sub:1});cap(-.22,.565,.265,.020,steel,METAL);
  pair(g,()=>{drum([.17,.455,.300],'z',[[.112,-.01],[.112,.020],[.104,.024],[.100,.0]],black,satin,24);drum([.17,.455,.310],'z',[[.030,-.02],[.030,.012],[.0005,.014]],grey,satin,12);
   for(let j=0;j<5;j++){const a=j*2*Math.PI/5,at=(r,b,z)=>[.17+r*Math.cos(a+b),.455+r*Math.sin(a+b),dz(.306+z)];grid(g,[.028,.066,.099].map(r=>[at(r,-.24,-.008),at(r,.24,.010)]),grey,satin);}});
  pipe([[-.24,.545,.290],[-.22,.580,.40],[-.12,.620,.52],[-.09,.600,.62]],.022,lin('#ff4f9f'),rubber,10);
  // Block and head, the wrinkle-red cover with its raised spine, coils' cover, filler.
  box(0,.500,.93,.25,.26,.52,alloy,cast);box(0,.590,.925,.29,.06,.54,alloy,cast);
  const crimson=lin('#c0141c');
  form(0,[[.655,.250,.605,.690],[.685,.285,.600,.712],[1.165,.285,.600,.712],[1.195,.250,.605,.690]],crimson,C(.50,.15,.35),{e:4.5,seg:20});
  form(0,[[.70,.080,.70,.728],[1.15,.080,.70,.728]],black,satin,{e:5,seg:10,sub:1});
  each(4,.76,1.09,d=>box(0,.731,d,.050,.008,.036,grey,satin));
  pair(g,()=>each(4,.70,1.15,d=>drum([.118,.708,d],'y',[[.008,0],[.007,.007],[.0005,.008]],steel,CHROME,6)));
  drum([.085,.712,.735],'y',[[.027,-.01],[.027,.013],[.022,.020],[.0005,.021]],black,enamel,14);
  pair(g,()=>rod([[.142,.655,.70],[.142,.655,1.15]],.005,steel,CHROME,5));
  // Belt drive at the front: crank, idler and the supercharger's own small pulley.
  const pulley=(x,y,r)=>drum([x,y,.625],'z',[[.0005,-.028],[r*.35,-.028],[r*.55,-.018],[r*.92,-.018],[r,-.012],[r*.93,0],[r,.012],[r,.022]],alloy,METAL,20);
  pulley(0,.440,.070);pulley(.125,.505,.036);pulley(-.115,.520,.040);pulley(.262,.600,.034);
  const belt=[[-.045,.386],[.055,.396],[.155,.485],[.292,.585],[.278,.632],[.236,.624],[.05,.560],[-.105,.560],[-.153,.530],[-.150,.495]];
  g.tube([...belt,belt[0],belt[1]].map(([x,y])=>[x,y,dz(.612)]),.004,.011,{sides:5,c:black,m:rubber,up:[0,0,1]});
  // The blower: a polished snail, its bypass, and the charge pipe round to the plenum.
  drum([.262,.600,.700],'z',[[.045,-.060],[.052,-.050],[.052,.0],[.092,.006],[.108,.026],[.108,.058],[.092,.078],[.048,.086],[.046,.120],[.038,.120],[.036,.06]],steel,CHROME,30);
  g.tube(range(18,t=>{const a=-.5+t*4.6,r=.088+.012*t;return [.262+r*Math.cos(a),.600+r*Math.sin(a),dz(.742)];}),.026,.026,{sides:10,c:steel,m:CHROME,up:[0,0,1],scale:range(18,t=>.70+.42*t)});
  drum([.262,.600,.835],'z',[[.046,-.02],[.046,.02]],lin('#2d59a8'),rubber,16);
  pipe([[.262,.600,.840],[.275,.610,.95],[.340,.625,1.03]],.040,black,rubber,14);
  drum([.365,.640,1.12],'z',[[.0005,-.11],[.040,-.108],[.052,-.085],[.074,.085],[.074,.105],[.0005,.108]],lin('#ff4f9f'),C(.75),22);
  pipe([[.215,.530,.70],[.10,.560,.555],[-.06,.625,.535],[-.23,.650,.57],[-.290,.655,.70]],.033,steel,CHROME,14);
  for(const [x,y,d] of [[-.262,.654,.625]])drum([x,y,d],'z',[[.040,-.022],[.040,.022]],lin('#2d59a8'),rubber,14);
  // Plenum with four short runners, fuel rail, throttle; four-into-two header on the other side.
  form(-.310,[[.70,.090,.600,.690],[.73,.115,.592,.702],[1.09,.115,.592,.702],[1.12,.090,.600,.690]],alloy,METAL,{e:3,seg:16});
  each(4,.76,1.07,d=>pipe([[-.270,.640,d],[-.205,.625,d],[-.135,.600,d]],.022,alloy,METAL,10));
  rod([[-.200,.672,.72],[-.200,.672,1.11]],.009,lin('#ff4f9f'),METAL,8);each(4,.76,1.07,d=>rod([[-.200,.668,d],[-.170,.628,d]],.008,black,satin,6));
  each(4,.76,1.07,d=>pipe([[.130,.560,d],[.195,.550,d],[.235,.470,mix(d,.95,.4)],[.240,.370,mix(d,1.0,.7)]],.019,[.55,.50,.46],C(.42,.6,.2),8));
  // Strut towers in the body colour and the brace across them, battery, reservoirs, brake servo.
  pair(g,()=>{
   form(.465,[[.68,.10,.40,.655],[.74,.16,.40,.690],[.88,.16,.40,.690],[.94,.10,.40,.655]],paint,PAINT,{e:2.4,seg:16});
   drum([.455,.692,.81],'y',[[.056,0],[.056,.008],[.028,.012],[.018,.022],[.0005,.024]],steel,METAL,18);
   each(3,0,2,(_,j)=>{const a=j*2.094;drum([.455+.040*Math.cos(a),.699,.81+.040*Math.sin(a)],'y',[[.007,0],[.006,.009],[.0005,.010]],steel,CHROME,6);});
  });
  rod([[-.445,.715,.81],[-.38,.738,.81],[.38,.738,.81],[.445,.715,.81]],.013,steel,CHROME,10);
  box(-.37,.665,1.235,.19,.14,.12,lin('#4a4d54'),satin);box(-.37,.737,1.235,.192,.010,.122,lin('#ff4f9f'),enamel);for(const x of [-.43,-.31])cap(x,.745,1.235,.010,x<-.4?red:grey,enamel);
  drum([.18,.660,1.265],'z',[[.092,-.05],[.098,0],[.092,.03]],black,enamel,22);drum([.18,.660,1.215],'z',[[.026,-.07],[.026,0]],alloy,METAL,12);
  drum([.18,.700,1.165],'y',[[.026,0],[.026,.038],[.0005,.040]],lin('#d9d6c2'),satin,12);
  drum([-.450,.580,.50],'y',[[.045,-.12],[.045,.045],[.022,.056],[.022,.070],[.0005,.072]],lin('#cfd0c8'),satin,14);
  box(.43,.590,.46,.14,.12,.17,black,satin);
  each(4,.76,1.07,(d,j)=>pipe([[.02,.735,d],[.10,.742,d+.012],[.165,.700,1.16],[.18,.62,1.24]],.0045,j%2?lin('#ff4f9f'):black,rubber,4));
 },
 // Two long doors on a tuck-and-roll cabin.
 gasser(ctx,parts){
  doors(ctx,parts,{seam:[[1.535,1.050],[1.520,.80],[1.520,.500],[1.545,.462],[2.60,.440],[2.655,.465],[2.672,.60],[2.680,.85],[2.680,1.030]],
   post:1.735,hinge:[8,.900,.70,1.545],wide:[.480,.980],
   tub:{w:.74,y0:.440,d0:1.42,d1:3.30,cushion:.24,ty:.10,rug:lin('#3a0d22'),knob:lamp}});
 },
 // Scissor doors, turning about one pin ahead of them.
 countach(ctx,parts){
  doors(ctx,parts,{seam:[[1.560,.735],[1.500,.60],[1.470,.44],[1.480,.318],[1.520,.292],[2.36,.300],[2.44,.330],[2.50,.45],[2.555,.62],[2.605,.790]],
   post:1.50,hinge:[7,0,.560,1.540],wide:[.330,.760],mirror:[.70,.74,1.50,1.80],
   tub:{w:.68,y0:.175,d0:1.30,d1:2.62,cushion:.15,tunnel:.17,ty:.24,rug:[.16,.10,.045]}});
 },
 // Gullwings hinged in the roof, over a high sill on its space frame.
 sl300(ctx,parts){
  doors(ctx,parts,{seam:[[1.735,.800],[1.722,.70],[1.735,.600],[1.785,.566],[2.42,.566],[2.505,.590],[2.545,.67],[2.560,.800]],
   // Carry the wide inner return with the gullwing door so no deck strip spans the opening.
   ...((ctx.spec.key==='elite-jnf05'||ctx.spec.key==='elite-hng51'||ctx.spec.key==='designer-hjp38')?{shelf:.26,innerEdge:.578}:{}),
   post:1.790,hinge:[9,.080,1.285,2.37],roof:[2.156,2.593,.078],wide:[.600,.800],
   tub:{w:.60,y0:.270,d0:1.36,d1:2.72,cushion:.20,ty:.17,rug:lin('#5a1a14')}});
 },
 // The whole body tips forward off its chassis, clear of the engine in its tail.
 dragbus(ctx,parts){
  const {g,G,S,dz}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),hinge=[7,0,.300,.040],{rF,rR}=G,ax=S.front+G.WB;
  carve(ctx,[
   {pick:([x,y,d],t)=>t<parts.cabin&&Math.abs(x)<.66&&y>1.02,cut:above([[.70,.14],[-.70,.14],[.70,3.96],[-.70,3.96]]),rest:hinge},
   {pick:([x,y,d],t)=>t<parts.cabin&&Math.abs(x)<.52&&Math.abs(y-S.floor(d))<.02&&d>.02&&d<G.L-.02},
   {pick:(c,t)=>t<parts.cabin,hinge,back:r=>lacquer(r)?[.012,liner,satin]:null},
   {pick:(c,t)=>!(t>=parts.interior&&t<parts.features)&&!(t>=ctx.frame),hinge},
  ],kit);
  // Ladder frame kicked up over the rear axle, cross members, the floor pan and its tunnel.
  pair(g,()=>{
   rod([[.40,.300,.16],[.40,.300,2.60],[.40,.400,2.86],[.40,.400,3.92]],.036,black,enamel,8);
   box(.33,.345,1.62,.56,.016,1.90,grey,C(.6,.5,.1));
   each(5,.80,2.45,d=>rod([[0,.300,d],[.60,.300,d]],.018,black,enamel,6));
   // Front beam with its trailing arms, ladder bars and coil springs behind.
   rod([[0,rF+.02,S.front-.09],[.56,rF+.02,S.front-.09]],.034,dark,iron,10);rod([[.54,rF+.02,S.front-.09],[.57,rF,S.front]],.026,dark,iron,8);
   rod([[.44,rR-.07,ax],[.40,.300,2.45]],.016,steel,METAL,6);rod([[.44,rR+.08,ax],[.40,.300,2.45]],.014,steel,METAL,6);
   const n=30;g.tube(range(n,t=>[.47+.040*Math.cos(t*10*Math.PI),mix(rR+.05,rR+.33,t),dz(ax+.11+.040*Math.sin(t*10*Math.PI))]),.0075,.0075,{sides:5,c:red,m:enamel});
   rod([[.47,rR+.02,ax+.11],[.47,rR+.38,ax+.11]],.014,steel,CHROME,8);
   // Seat frames down to the floor.
   form(.36,[[S.seat-.50,.40,.90,1.045],[S.seat-.46,.45,.89,1.075],[S.seat-.06,.45,.89,1.060],[S.seat+.04,.42,.90,1.085]],lin(S.trimming[0]),hide);
   for(const [x,d] of [[.20,S.seat-.44],[.52,S.seat-.44],[.20,S.seat],[.52,S.seat]])rod([[x,.90,d],[x,.35,d+.02]],.012,grey,METAL,6);
  });
  form(0,[[.62,.18,.33,.44],[2.30,.18,.33,.44]],grey,C(.6,.5,.1),{e:4,seg:12,sub:1});
  // Steering box and column foot, pedals.
  rod([[-.36,1.05,.50],[-.36,.42,.34]],.014,grey,METAL,8);each(3,-.45,-.27,x=>{rod([[x,.36,.42],[x,.50,.36]],.008,steel,METAL,5);box(x,.505,.355,.05,.012,.06,steel,METAL);});
  // Engine below the covers: block, heads, sump, bell housing, gearbox and the short shaft to the axle.
  const y=1.060;
  form(0,[[2.64,.34,.60,1.05],[2.68,.40,.58,1.08],[3.26,.40,.58,1.08],[3.30,.34,.60,1.05]],lin('#c04a12'),enamel,{e:5,seg:16,sub:1});
  form(0,[[2.70,.26,.42,.60],[3.24,.26,.42,.60]],steel,CHROME,{e:5,seg:12,sub:1});
  pair(g,()=>{
   form(.255,[[2.66,.13,.90,1.06],[3.28,.13,.90,1.06]],dark,iron,{e:5,seg:10,sub:1});
   // headers: four pipes a side sweeping back to join those at the tail
   each(4,2.76,3.18,(d,j)=>pipe([[.31,.975,d],[.40,.965,d+.03],[.455,.90-.03*j,d+.14],[.44,.84-.03*j,3.62],[mix(.110,.415,j/3),.735,4.02]],.0205,steel,CHROME,8));
   rod([[.18,.66,2.76],[.40,.40,2.76]],.020,black,enamel,6);rod([[.18,.66,3.20],[.40,.42,3.20]],.020,black,enamel,6);
  });
  form(0,[[3.28,.40,.60,.98],[3.34,.42,.58,1.0],[3.42,.30,.44,.80],[3.30+.20,.26,.32,.62],[ax-.16+.35,.20,.32,.52]].filter((r,i,a)=>!i||r[0]>a[i-1][0]),alloy,cast,{e:3,seg:14,sub:1});
  // Crank, blower and water-pump pulleys on the nose, with their belt.
  drum([0,.720,2.62],'z',[[.0005,-.034],[.050,-.034],[.082,-.028],[.082,.03]],steel,CHROME,20);
  pair(g,()=>grid(g,[[.083,y+.130],[.085,.720]].map(([x,h])=>[[x,h,dz(2.585)],[x,h,dz(2.640)]]),black,rubber));
  // Radiator behind the seats, its hoses, a red bottle on the floor beside it, fuel cell and battery.
  box(0,.640,2.02,.72,.50,.060,black,grille);box(0,.900,2.02,.74,.050,.075,alloy,METAL);box(0,.375,2.02,.74,.040,.075,alloy,METAL);cap(.28,.935,2.02,.024,steel,METAL);
  pipe([[-.24,.900,2.06],[-.26,.930,2.24],[-.14,.94,2.50],[-.10,.92,2.66]],.024,black,rubber,8);pipe([[.24,.400,2.06],[.26,.42,2.30],[.16,.66,2.56],[.12,.70,2.66]],.024,black,rubber,8);
  drum([.44,.470,1.66],'z',[[.0005,-.33],[.060,-.32],[.095,-.27],[.098,-.22],[.098,.20],[.080,.25],[.030,.28],[.026,.33],[.0005,.335]],lin('#c2101a'),enamel,24);
  for(const d of [1.50,1.80])drum([.44,.470,d],'z',[[.101,-.014],[.101,.014]],steel,CHROME,24);
  pipe([[.44,.470,1.98],[.45,.56,2.08],[.40,.72,2.30],[.16,y+.10,2.70]],.0085,steel,METAL,6);
  form(-.42,[[1.42,.30,.36,.60],[1.46,.34,.355,.62],[1.80,.34,.355,.62],[1.84,.30,.36,.60]],steel,METAL,{e:6,seg:14,sub:1});cap(-.42,.632,1.63,.034,steel,CHROME);
  box(-.47,.45,2.30,.18,.18,.25,black,satin);for(const d of [2.22,2.38])cap(-.47,.548,d,.012,d<2.3?red:grey,enamel);
 },
 };
 return {cars,more:{lid,doors,tools,carve,moving,above,beside,hull,each,lacquer,rb26,flatSix}};
}
