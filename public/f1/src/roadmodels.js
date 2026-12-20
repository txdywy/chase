// Procedural models of the 名车车库 road cars, built to each car's published length, width,
// height, wheelbase, track and tyre sizes (garage-data.js). Every shape is our own modelling of
// the body's well-known lines from those dimensions: no badges, logos, scans or third-party models.
// Same vertex layout and local frame as car.js: x right, y up, -z forward, wheelbase centred on z = 0.
// Road paint uses the plain colour material (kind 7), so none of the F1 livery shading applies.
import {Geo,lin} from './mesh.js?v=4';
import {K} from './car.js?v=6';
import {wheelRadius} from './garage-data.js?v=3';

const C=(r,mt=0,cc=0)=>[K.COLOR,r,mt,cc];
const GLASS=[K.GLASS,.12,.25,.85],LIGHT=[K.LIGHT,.3,0,0],LENS=[K.COLOR,.08,0,1],RUBBER=[K.RUBBER,.85,0,0],CARBON=[K.CARBON,.32,0,.85];
const CHROME=[K.METAL,.1,1,0],METAL=[K.METAL,.3,1,0];
const black=lin('#0d0e11'),dark=lin('#1a1c20'),glass=lin('#15202d'),tyre=lin('#17181a'),lamp=lin('#e9eef4'),amber=lin('#d9821c'),grey=lin('#3a3d42'),steel=lin('#a9afb7'),
 red=lin('#8f0c0d'),smoke=lin('#2a1416'),mesh=lin('#141518'),disc=lin('#6c7076');

// Monotone cubic (Fritsch-Carlson) through [x, y] knots: smooth, and never overshoots a knot.
function pchip(xs,ys){
 const n=xs.length,h=[],dl=[],m=new Array(n).fill(0);
 for(let i=0;i<n-1;i++){h[i]=xs[i+1]-xs[i];dl[i]=(ys[i+1]-ys[i])/h[i];}
 if(n<2)return ()=>ys[0];
 m[0]=dl[0];m[n-1]=dl[n-2];
 for(let i=1;i<n-1;i++){if(dl[i-1]*dl[i]<=0)m[i]=0;else{const w1=2*h[i]+h[i-1],w2=h[i]+2*h[i-1];m[i]=(w1+w2)/(w1/dl[i-1]+w2/dl[i]);}}
 return x=>{
  if(x<=xs[0])return ys[0];if(x>=xs[n-1])return ys[n-1];
  let i=0;while(xs[i+1]<x)i++;
  const t=(x-xs[i])/h[i],t2=t*t,t3=t2*t;
  return (2*t3-3*t2+1)*ys[i]+(t3-2*t2+t)*h[i]*m[i]+(-2*t3+3*t2)*ys[i+1]+(t3-t2)*h[i]*m[i+1];
 };
}
// A table [[d, a, b, ...]] with named columns -> d => {a, b, ...}.
function table(cols,rows){
 const d=rows.map(r=>r[0]),f=cols.map((c,k)=>pchip(d,rows.map(r=>r[k+1])));
 return x=>{const o={};cols.forEach((c,k)=>o[c]=f[k](x));return o;};
}
// Station distances are from the nose. The wheel centres, rim sizes and tyre sections come from
// garage-data. The rest are styling controls in metres, not measured body scans.
// body = [distance, bonnet/deck centre height, wing crest height, half width before flares].
// ends = inset of the bumper surface at each height, plus the sweep back around its corners.
// cabin = windscreen foot, roof start/end, rear screen foot, belt/roof half widths, door end,
//         side glass end. The shoulder radius and inset control the character line.
const CARS={
 f40:{
  front:.95,shoulder:[.085,.058],sill:.118,flare:[.012,.48,.6],
  body:[[0,.415,.42,.801],[.22,.49,.515,.884],[.53,.572,.644,.925],[.94,.633,.738,.94],
   [1.32,.685,.746,.929],[1.59,.722,.745,.913],[2.05,.746,.757,.894],[2.43,.77,.784,.904],
   [2.78,.798,.827,.938],[3.04,.817,.865,.96],[3.4,.84,.873,.973],[3.97,.853,.88,.97],[4.358,.864,.87,.944]],
  nose:[[.118,.03],[.175,0],[.32,.004],[.37,.017],[.42,.058]],tail:[[.118,.20],[.22,.064],[.38,.017],[.43,0],[.495,.01],[.54,.031],[.82,.031],[.87,.014]],
  sweep:[.154,.096],cabin:{a:1.30,b:2.095,c:2.60,d:4.03,base:.754,roof:.58,door:2.59,quarter:2.93},
 },
 quattro:{
  front:.98,shoulder:[.047,.039],sill:.145,flare:[.052,.515,.705],
  body:[[0,.72,.713,.776],[.15,.751,.742,.80],[.48,.77,.76,.809],[.98,.802,.788,.809],
   [1.56,.837,.83,.808],[2.45,.871,.858,.807],[3.04,.89,.877,.809],[3.5,.93,.91,.809],[4.06,.972,.949,.808],[4.404,.948,.936,.784]],
  nose:[[.145,.095],[.26,.066],[.302,0],[.425,0],[.452,.064],[.7,.089],[.72,.101]],
  tail:[[.145,.155],[.26,.08],[.305,0],[.428,0],[.46,.061],[.705,.068],[.93,.096],[.95,.106]],
  sweep:[.072,.075],cabin:{a:1.415,b:2.087,c:3.067,d:3.985,base:.769,roof:.62,door:2.765,quarter:3.57},
 },
 '22b':{
  front:.93,shoulder:[.066,.07],sill:.138,flare:[.057,.647,.747],
  body:[[0,.665,.659,.753],[.19,.718,.71,.808],[.49,.744,.745,.826],[.93,.793,.807,.828],
   [1.38,.846,.852,.821],[1.62,.873,.878,.818],[2.16,.887,.895,.816],[2.88,.916,.924,.821],
   [3.45,.956,.949,.828],[3.88,.967,.955,.823],[4.19,.961,.945,.811],[4.365,.93,.913,.771]],
  nose:[[.138,0],[.184,.007],[.204,.032],[.397,.024],[.455,.006],[.495,.009],[.528,.049],[.666,.113]],
  tail:[[.138,.145],[.22,.046],[.31,.008],[.45,0],[.515,.01],[.55,.046],[.73,.06],[.884,.102],[.93,.149]],
  sweep:[.157,.146],cabin:{a:1.36,b:2.105,c:2.91,d:3.675,base:.77,roof:.594,door:2.598,quarter:3.23},
 },
 amg:{
  front:.96,shoulder:[.118,.098],sill:.102,flare:[.022,.674,.7],
  body:[[0,.592,.596,.797],[.27,.686,.718,.897],[.59,.729,.795,.938],[.96,.771,.847,.949],
   [1.31,.814,.842,.927],[1.8,.867,.883,.909],[2.08,.89,.913,.888],[2.55,.908,.935,.895],
   [2.96,.924,.963,.943],[3.59,.94,1.012,.989],[3.99,.946,.99,.971],[4.36,.962,.95,.932],[4.604,.946,.913,.847]],
  nose:[[.102,.025],[.158,.076],[.28,.082],[.486,.031],[.56,.054],[.60,.099]],
  tail:[[.102,.185],[.2,.058],[.36,.01],[.45,0],[.53,.014],[.68,.081],[.81,.106],[.90,.162],[.95,.165]],
  sweep:[.246,.234],cabin:{a:1.89,b:2.67,c:3.096,d:4.18,base:.778,roof:.575,door:3.105,quarter:3.57},
 },
};

export function roadGeometry(spec){
 const {length:L,width:W,height:H,wheelbase:WB,trackF,trackR}=spec.dims,S=CARS[spec.key];
 const rF=wheelRadius(spec.tyres.front,spec.tyres.rimF),rR=wheelRadius(spec.tyres.rear,spec.tyres.rimR);
 const wF=+spec.tyres.front.split('/')[0]/1000,wR=+spec.tyres.rear.split('/')[0]/1000;
 const z0=-(WB/2+S.front);
 return {L,W,H,WB,trackF,trackR,rF,rR,wF,wR,S,z0,zf:-WB/2,zr:WB/2};
}
// Bonnet camera for the 车头 view: centred, low, just ahead of the windscreen.
export function roadEye(spec){
 const G=roadGeometry(spec),c=G.S.cabin;
 const height=table(['yc'],G.S.body)(c.a).yc;
 return [0,height+.135,G.z0+c.a-.12];
}

const mix=(a,b,t)=>a+(b-a)*t,unit=t=>Math.min(1,Math.max(0,t));
const smooth=t=>unit(t)**2*(3-2*unit(t));
const range=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i/n));
const rubber=C(.68),enamel=C(.22,.24,.85),grille=C(.84),seal=C(.52);
const tint=(c,k)=>c.map(v=>v*k);

// Build one side where possible. Mirroring the finished triangles also mirrors their normals,
// so the highlights on the arches and the reflections in the windows stay continuous.
function pair(g,fn){
 const v=g.n,i=g.i.length;
 fn();g.mirrorX(v,i);
}
function grid(g,rows,c,m,reverse=false){
 // The shadow pass offsets along the vertex normal. Orient the skin outwards even
 // for the surfaces which the colour pass shades on both sides.
 if(reverse)rows=rows.slice().reverse();
 const v=g.n,i=g.i.length;
 let last;
 for(const row of rows){
  // Window corners and the last bumper row taper to a point. Emit a single triangle
  // where the strip pinches out instead of generating a zero-area second face.
  const next=[];
  for(const p of row){
   const prev=row[next.length-1];
   next.push(prev&&p.every((x,j)=>x===prev[j])?next.at(-1):g.add(p,[0,1,0],c,m));
  }
  if(last)for(let k=1;k<next.length;k++){
   if(next[k-1]!==next[k])g.tri(last[k-1],next[k-1],next[k]);
   if(last[k-1]!==last[k])g.tri(last[k-1],next[k],last[k]);
  }
  last=next;
 }
 g.smooth(v,i);
}

export function buildRoadCar(spec,detail=1){
 const G=roadGeometry(spec),{S,L,z0,WB,rF,rR}=G,key=spec.key,g=new Geo();
 const hi=detail>0,far=detail<0,paint=lin(spec.paint),trim=lin(spec.trim);
 const PAINT=C(key==='amg'?.26:.23,key==='22b'||key==='amg'?.22:.045,1);
 const B=table(['yc','yh','w'],S.body),dz=d=>z0+d;
 const axles=[[S.front,rF],[S.front+WB,rR]];
 const [rx,ry]=S.shoulder,[depth,reach,shelf]=S.flare;
 const flare=d=>{
  const dist=Math.min(...axles.map(([a])=>Math.abs(d-a)));
  return depth*smooth((reach-dist)/(key==='quattro'?.109:reach-.226));
 };
 // The same parameterisation drives the bumper skins, their trim and the ends of the body.
 // A straight centre and a faster sweep at the corners let the lamps wrap onto the wings.
 const face=(rows,dir,sweep)=>{
  const f=pchip(rows.map(p=>p[0]),rows.map(p=>p[1])),w=B(dir<0?0:L).w;
  return (x,y,lift=0)=>{
   const a=x/w;
   return [x,y,dz(dir<0?0:L)+dir*(lift-f(y)-sweep*(.29*a*a+.71*a**6))];
  };
 };
 const front=face(S.nose,-1,S.sweep[0]),rear=face(S.tail,1,S.sweep[1]);
 function skin(x,y,d){
  const z=dz(d);
  if(d<.52)return [x,y,z+(front(x,y)[2]-z0)*(1-smooth(d/.52))];
  if(L-d<.55)return [x,y,z+(rear(x,y)[2]-dz(L))*(1-smooth((L-d)/.55))];
  return [x,y,z];
 }
 function sideWidth(d,y){
  const {w,yh}=B(d),t=unit((yh-ry-y)/(yh-ry-S.sill));
  const bulge=flare(d)*smooth((shelf+.027-y)/(key==='quattro'?.031:.155));
  return w+bulge-(key==='quattro'?.013:.036)*t**3+.009*Math.sin(t*5);
 }
 const side=(d,y,lift=0)=>skin(sideWidth(d,y)+lift,y,d);
 function bonnet(d,x,lift=0){
  const {w,yc,yh}=B(d),t=Math.min(1,Math.abs(x)/(w-rx));
  const f=t*t*(3-2*t),valley=key==='f40'||key==='amg';
  return skin(x,mix(yc,yh,valley?f*f:f)+(valley?-.009:.006)*Math.sin(t*Math.PI)**2+lift,d);
 }
 const ctx={g,G,S,key,code:spec.code,hi,far,paint,trim,PAINT,dz,front,rear,B,bonnet,side,axles};
 body(ctx,rx,ry,skin,sideWidth);
 cabin(ctx);
 wheels(ctx,spec);
 details(ctx);
 return g.arrays();
}

// A continuous deck and two independent wheel wells. Each arch is cut out of the side panel
// only. The rolled lip turns inwards to meet a dark liner, with a flat floor between the tyres.
function body({g,G,S,key,hi,far,paint,PAINT,front,rear,B,bonnet,side,axles},rx,ry,skin,sideWidth){
 const {L}=G,n=hi?14:far?6:10,cols=hi?5:far?2:4;
 const rows=S.body.map(([d])=>[d,S.sill]);

 const clearance=key==='quattro'?.044:.032;
 for(const [a,r] of axles){
  const R=r+clearance;
  for(let j=rows.length-1;j>=0;j--)if(Math.abs(rows[j][0]-a)<R+.027)rows.splice(j,1);
  for(const s of [-1,1]){
   rows.push([a+s*(R+.022),S.sill]);
   if(!far)rows.push([a+s*(R+.106),S.sill]);
  }
  rows.push(...range(n,t=>[a-R*Math.cos(t*Math.PI),r+R*Math.sin(t*Math.PI)]));
 }
 if(hi)for(let d=.22;d<L;d+=.22)if(rows.every(([z])=>Math.abs(d-z)>.065)&&axles.every(([a,r])=>Math.abs(d-a)>r+.09))rows.push([d,S.sill]);
 rows.sort((a,b)=>a[0]-b[0]);
 const decks=[],flanks=[],edges=[],inside=[],floor=[];
 for(const [d,y0] of rows){
  const {w,yh}=B(d),y1=yh-ry;
  const deck=range(cols,t=>bonnet(d,(w-rx)*t));
  const outer=sideWidth(d,y1);
  for(let j=1,N=hi?4:far?1:2;j<=N;j++){
   const a=j/N*Math.PI/2;
   deck.push(skin(mix(w-rx,outer,Math.sin(a)),yh-ry*(1-Math.cos(a)),d));
  }
  decks.push(deck);
  const levels=[y1,mix(y1,y0,.22),mix(y1,y0,.61),y0+Math.min(.035,(y1-y0)*.19),y0];
  if(key==='quattro'&&y1>.738&&y0<.69)levels.splice(1,2,.732,.701,mix(.701,y0,.5));
  else if(key==='quattro')levels.splice(1,1,mix(y1,y0,.18),mix(y1,y0,.32));
  const end=d===0?S.nose:d===L?S.tail:null;
  const heights=end?[y1,...end.map(p=>p[0]).filter(y=>y<y1-.012).reverse()]:far?[y1,(y0+y1)/2,y0]:levels;
  const flank=heights.map(y=>side(d,y));
  flanks.push(flank);
  const edge=flank.at(-1),inner=skin(.53,y0,d);
  edges.push([edge,skin(edge[0]-.021,y0+.004,d)]);
  inside.push([edges.at(-1)[1],inner,skin(.53,S.sill-.009,d)]);
  floor.push([skin(0,S.sill-.009,d),inside.at(-1)[2]]);
 }
 pair(g,()=>{
  grid(g,decks,paint,PAINT);grid(g,flanks.slice(1,-1),paint,PAINT);
  // Stitch bumper creases to the side profile by merging both edge lists in height order.
  for(const [a,b] of [[flanks[0],flanks[1]],[flanks.at(-2),flanks.at(-1)]]){
   const v=g.n,i=g.i.length;
   const [left,right]=[a,b].map(ps=>ps.map(p=>g.add(p,[1,0,0],paint,PAINT)));
   let j=0,k=0;
   while(j+1<left.length||k+1<right.length){
    if((a[j+1]?.[1]??-1)>(b[k+1]?.[1]??-1)){g.tri(left[j],right[k],left[j+1]);j++;}
    else{g.tri(left[j],right[k],right[k+1]);k++;}
   }
   g.smooth(v,i);
  }
  grid(g,edges,tint(paint,.47),PAINT);grid(g,inside,black,grille);grid(g,floor,black,grille);
  // The end panels share the outermost row of the deck. Interior rows track bumper ridges.
  for(const [k,end] of [[0,front],[rows.length-1,rear]]){
   const cap=decks[k],d=rows[k][0],base=flanks[k].map(p=>p[1]).reverse();
   const lines=base.map(y=>cap.map(([x])=>end(x*sideWidth(d,y)/cap.at(-1)[0],y)));
   // Round the shoulders into the face without stretching a single triangle across the corner.
   lines.push(cap);
   grid(g,lines,paint,PAINT,end===rear);
  }
  if(far)return;
  for(const [a,r] of axles){
   const R=r+clearance;
   const path=range(n,t=>{
    const u=-Math.cos(t*Math.PI),v=Math.sin(t*Math.PI);
    return [[0,0],[.009,.01],[.027,.003]].map(([dr,dx])=>side(a+u*(R+dr),r+v*(R+dr),dx));
   });
   grid(g,path,paint,PAINT);
  }
 });
}

// Glass, seals and painted pillars use common edges instead of a second shell just above
// the glass. A curved screen meets a narrower roof, with extra rake towards the corners.
function cabin({g,G,S,key,hi,far,paint,PAINT,dz,bonnet}){
 const {a,b,c,d,base,roof,door,quarter}=S.cabin,{H}=G;
 const f40=key==='f40',amg=key==='amg',box=key==='quattro';
 const crown=box?.026:.046,round=box?.035:.096;
 const arc=(u,v,t,h)=>mix(u,v,t)+4*t*(1-t)*h;
 const belt=z=>bonnet(z,base)[1]-.012;
 const D=[a,b,c,d],W=[base,roof,roof,base],Y=[belt(a),H-crown,H-crown,belt(d)];
 const pull=[round,round*.68,-round*.64,-round];
 const step=hi?5:far?2:4,N=hi?6:far?2:4;
 function screen(k,t,u){
  const z=mix(D[k],D[k+1],t),w=arc(W[k],W[k+1],t,k===1?.01:0);
  const y=arc(Y[k],Y[k+1],t,k===1?crown*.36:box?.018:k===2&&f40?.006:.041);
  const ht=k===1?crown*.64:mix(k===0?.012:crown*.64,k===0?crown*.64:.012,t);
  return [w*u,y+ht*(1-u*u),dz(z+mix(pull[k],pull[k+1],t)*u*u)];
 }
 const strip=(rows,col,mat)=>grid(g,rows,col,mat);
 const flank=(rows,col,mat)=>grid(g,rows,col,mat,true);
 pair(g,()=>{
  const rim=[];
  for(let k=0;k<3;k++){
   const sheet=(l,r,t0,t1,col,mat,nu,nt)=>strip(range(nt,v=>range(nu,u=>screen(k,mix(t0,t1,v),mix(l,r,u)))),col,mat);
   if(k===1)sheet(0,1,0,1,amg?black:paint,amg?CARBON:PAINT,N,step);
   else{
    const margin=f40&&k===2?.77:.92;
    sheet(0,margin,0,1,glass,GLASS,N,step);
    sheet(margin,margin+.026,0,1,black,seal,1,step);
    sheet(margin+.026,1,0,1,paint,PAINT,1,step);
    if(!far){
     const trim=(t,dt)=>strip([t,t+dt].map(v=>range(N,u=>{
      const p=screen(k,v,u*margin);p[1]+=.004;return p;
     })),black,seal);
     trim(0,.034);trim(.969,.031);
     if(hi&&k===0){
      // Two blades resting along the curved lower edge of the windscreen.
      const blade=t=>range(6,u=>{
       const p=screen(0,t+.046*u,.04+.74*u);p[1]+=.006;return p;
      });
      strip([blade(.057),blade(.08)],black,rubber);
     }
    }
    if(f40&&k===2){
     // Slots in the clear engine cover. The exposed red ribs run along the two sides.
     for(let i=0;i<(far?4:9);i++){
      const t=.115+i*(far?.19:.09);
      strip([t,t+.043].map(v=>range(3,u=>{
       const p=screen(k,v,u*.68);p[1]+=.008;return p;
      })),black,rubber);
     }
    }
   }
   for(let j=k?1:0;j<=step;j++)rim.push(screen(k,j/step,1));
  }
  const first=rim[0][2]-G.z0;
  // Interpolate the upper rail by distance so a B pillar or the sloped aft edge can be
  // introduced at any point without changing the windscreen silhouette.
  const top=z=>{
   const i=Math.max(1,rim.findIndex(p=>p[2]>=dz(z)-1e-6)),p=rim[i-1],q=rim[i];
   return p.map((v,k)=>mix(v,q[k],unit((dz(z)-p[2])/(q[2]-p[2]))));
  };
  const point=(z,t)=>{
   const p=top(z);
   return [mix(base,p[0],t)+.013*Math.sin(Math.PI*t),mix(belt(z),p[1],t),dz(z)];
  };
  const stations=[...rim.map(p=>p[2]-G.z0),door-.032,door+.032,quarter,quarter-.052,quarter-.14,quarter-.212,first+.115];
  if(amg||f40)stations.push(quarter-.32);
  const zs=[...new Set(stations)].sort((p,q)=>p-q);
  const bands=[[],[],[],[]];
  for(const z of zs){
   if(z>quarter)break;
   const h=Math.max(.001,top(z)[1]-belt(z)),q=unit((quarter-z)/(amg||f40?.38:.23));
   const bottom=unit(.024/h+(amg?.13:.028)*(1-q));
   const upper=Math.max(bottom,Math.min(1-.041/h,smooth(q)*.94,unit((z-first)/.14)));
   const cuts=[0,bottom,upper,unit(upper+.016/h),1];
   cuts.slice(1).forEach((t,j)=>bands[j].push([point(z,cuts[j]),point(z,t)]));
  }
  flank(bands[0],black,seal);
  // Smooth reflections over each pane, with a separate satin-black B pillar.
  if(amg)flank(bands[1],glass,GLASS);
  else{
   const start=zs.indexOf(door-.032),end=zs.indexOf(door+.032);
   flank(bands[1].slice(0,start+1),glass,GLASS);
   flank(bands[1].slice(start,end+1),dark,seal);
   flank(bands[1].slice(end),glass,GLASS);
  }
  flank(bands[2],black,seal);
  flank(bands[3],paint,PAINT);
  // The first sail panel section shares the cut points at the rear edge of the side window.
  const aft=zs.filter(z=>z>=quarter);
  const baseRow=[bands[0].at(-1)[0],bands[0].at(-1)[1],...bands[3].at(-1)];
  const sail=aft.map(z=>[point(z,0),point(z,.2),point(z,.4),point(z,1)]);
  sail[0]=baseRow;
  flank(sail,paint,PAINT);
  if(f40&&!far){
   const scoop=range(5,t=>[point(3.02+.36*t,.17),point(3.02+.36*t,.78-.36*t)]);
   for(const row of scoop)for(const p of row)p[0]+=.012;
   flank(scoop,black,grille);
  }
 });
}

// Machined lip, recessed barrel, rotor, hub and tapered spokes. Each spoke has a dished
// centre and a narrow bevel. Keep the rotating and blur layers on the renderer's .1/.2 flags.
const RIMS={
 f40:{count:5,width:.041,lip:.032,twist:0,caliper:'#33363a'},
 quattro:{count:8,width:.029,lip:.019,twist:0,caliper:'#44464a'},
 '22b':{count:6,width:.017,lip:.014,twist:0,split:.082,caliper:'#bd7632'},
 amg:{count:5,width:.018,lip:.013,twist:.115,split:.126,caliper:'#c48a3c'},
};
function wheels({g,G,key,hi,far},spec){
 const rim=lin(spec.wheel),R=RIMS[key],lock=key==='f40',mat=C(.29,.69,.44);
 pair(g,()=>{
  for(const [x,z,r,w,inches,flag] of [[G.trackF/2,G.zf,G.rF,G.wF,spec.tyres.rimF,2],[G.trackR/2,G.zr,G.rR,G.wR,spec.tyres.rimR,1]]){
   const h=w/2,rr=inches*.0127,segs=hi?24:far?10:16,centre=[x,r,z],e=[...centre,flag];
   const ring=(profile,c,m,n=segs,extra=e)=>g.lathe(centre,profile,{segs:n,c,m,e:extra});
   const tread=far?[[rr,-h],[r,-h+.02],[r,h-.02],[rr,h]]:
    [[rr,-h],[r-.028,-h],[r-.004,-h+.017],[r,h-.027],[r-.009,h-.008],[r-.032,h+.003],[rr+.006,h-.003]];
   ring(tread,tyre,RUBBER);
   if(far){ring([[rr+.005,h],[.03,h-.018],[0,h]],rim,mat);continue;}
   const inner=rr-R.lip;
   ring([[rr+.008,h-.002],[rr,h+.001],[inner,h-R.lip],[inner,h-.091]],rim,mat);
   ring([[inner,h-.088],[.001,h-.088]],dark,rubber,hi?16:10);
   ring([[inner-.016,h-.068],[.048,h-.068]],disc,[K.DISC,.38,.77,0],hi?20:12);
   if(hi)g.box(x+h-.053,r+.02,z+inner-.046,.025,.144,.054,lin(R.caliper),enamel);
   const n=R.count,es=[...centre,flag+.1];
   for(let j=0;j<n;j++)for(const s of R.split?[-1,1]:[0]){
    const a=j*2*Math.PI/n;
    const spoke=(rad,t,width,offset)=>{
     const angle=a+R.twist*t+s*(R.split||0)*(.52+t*.65),co=Math.cos(angle),sn=Math.sin(angle);
     const pt=(u,v)=>[x+h-offset-v,r+co*rad-sn*u,z+sn*rad+co*u];
     return [pt(-width,.018),pt(-width*.72,0),pt(width*.72,0),pt(width,.018)];
    };
    const rows=[spoke(.035,0,R.width,.024),spoke(.093,.35,R.width*.83,.007),spoke(inner+.005,1,R.width*.74,R.lip+.002)];
    const v=g.n,i=g.i.length;
    const idx=rows.map(row=>row.map(p=>g.add(p,[1,0,0],rim,mat,es)));
    for(let k=0;k<2;k++)for(let l=0;l<3;l++)g.quad(idx[k][l],idx[k+1][l],idx[k+1][l+1],idx[k][l+1]);
    g.smooth(v,i);
   }
   ring([[inner,h-.026],[.05,h-.021]],tint(rim,.42),[K.BLUR,.4,.5,.3],hi?20:12,[...centre,flag+.2]);
   ring([[.062,h-.033],[.052,h-.012],[.001,h-.012]],rim,mat,hi?12:8);
   if(hi){
    ring([[.032,h-.01],[.027,h+.002],[.001,h+.002]],lock?steel:dark,METAL,lock?6:12);
    if(!lock)for(let j=0;j<5;j++){
     const a=j*2*Math.PI/5;
     const y=r+.041*Math.cos(a),zz=z+.041*Math.sin(a);
     const lug=Array.from({length:5},(_,k)=>g.add([x+h-.009,y+.006*Math.cos(2*Math.PI*k/5),zz+.006*Math.sin(2*Math.PI*k/5)],[1,0,0],steel,METAL,e));
     for(let k=1;k<4;k++)g.tri(lug[0],lug[k],lug[k+1]);
    }
   }
  }
 });
}

// Stamped garage codes on the number plates. Strokes use a four by six grid and
// follow the local curvature of the rear panel, including on the lower graphics tier.
const LETTERS={
 F:['0040','0006','0333'],4:['0003','0343','3036'],0:['0040460600'],
 Q:['0040460600','2446'],U:['00064640'],A:['06004046','0343'],
 2:['004043030646'],B:['06003041423303','3344453606'],M:['0600234046'],G:['400006464323'],
};

// A strip of [distance, low, high] sections in the coordinates of a skin (end, flank or
// bonnet). Re-sampling along each edge keeps trim, lamp lenses and ducts on curved panels.
function details(ctx){
 const {g,G,S,hi,far,key,code,B,front,rear,side,bonnet,dz,paint,PAINT,trim}=ctx;
 function patch(surface,profile,c,m,lift=.006,sub=1,across=1){
  const rows=[];
  if(!hi)across=Math.min(across,2);
  for(let k=1;k<profile.length;k++){
   const a=profile[k-1],b=profile[k],count=far?1:hi?sub:Math.ceil(sub*.72);
   for(let j=k===1?0:1;j<=count;j++){
    const [z,lo,up]=a.map((v,i)=>mix(v,b[i],j/count));
    rows.push(range(far?1:across,t=>surface(z,mix(lo,up,t),lift)));
   }
  }
  grid(g,rows,c,m,surface===front||surface===side);
 }
 const band=(f,l,r,b,t,...opts)=>patch(f,[[l,b,t],[r,b,t]],...opts);
 const line=(f,path,width=.004,c=black,m=seal,lift=.006)=>{
  const points=path.map(([u,v])=>f(u,v,lift));
  g.tube(points,width,width,{sides:4,c,m,up:[0,1,0]});
 };
 const pipe=(x,y,r)=>{
  const z=Math.min(dz(G.L)+.018,rear(x,y,key==='amg'?.075:.056)[2]),n=hi?14:8;
  g.lathe([x,y,z],[[r,-.129],[r,0],[r*.81,0],[r*.81,-.032]],{axis:'z',segs:n,c:steel,m:METAL});
  g.lathe([x,y,z],[[r*.82,-.006],[.001,-.007]],{axis:'z',segs:n,c:black,m:grille});
 };
 const plate=(y,w=.238)=>{
  band(rear,-w-.023,w+.023,y-.079,y+.084,black,seal,.014,6);
  band(rear,-w,w,y-.057,y+.057,grey,enamel,.019,6);
  if(!far)for(let j=0;j<code.length;j++)for(const stroke of LETTERS[code[j]]){
   const glyph=(u,v)=>rear((j-1)*.081+(u-2)*.013,y+(.5-v/6)*.073,.023);
   for(let i=2;i<stroke.length;i+=2){
    const [a,b,c,d]=[...stroke.slice(i-2,i+2)].map(Number),l=Math.hypot(c-a,d-b);
    const dx=.43*(b-d)/l,dy=.43*(c-a)/l;
    grid(g,[[glyph(a-dx,b-dy),glyph(a+dx,b+dy)],[glyph(c-dx,d-dy),glyph(c+dx,d+dy)]],lamp,enamel);
   }
  }
  if(hi)for(const s of [-1,1])band(rear,s*(w-.03)-.006,s*(w-.03)+.006,y-.006,y+.006,steel,METAL,.022);
 };
 const twin=fn=>pair(g,fn);
 if(!far)twin(()=>{
  const {a,door}=S.cabin,ad=S.front+G.rF+.058,ed=S.front+G.WB-G.rR-.058;
  // Sill with a rolled upper edge and a return under the rocker panel.
  const y=S.sill;
  grid(g,range(hi?10:5,t=>{
   const z=mix(ad,ed,t);
   return [side(z,y+.073),side(z,y+.049,.02),side(z,y+.006,.025),side(z,y-.008,-.025)];
  }),key==='amg'||key==='quattro'?trim:paint,key==='amg'?CARBON:PAINT);
  const height=z=>B(z).yh-S.shoulder[1]-.016;
  if(hi){
   const foot=Math.max(ad+.06,a+.054);
   line(side,[[foot,height(foot)],[foot-.02,.51],[foot-.04,.32],[foot-.02,y+.115],[foot+.062,y+.083],
    [door-.16,y+.083],[door-.091,y+.112],[door-.037,.37],[door-.008,.57],[door,height(door)]],.0032,tint(paint,.14));
   const handle=height(door)-.046;
   patch(side,[[door-.227,handle,handle+.024],[door-.204,handle-.012,handle+.035],[door-.074,handle-.012,handle+.035],[door-.061,handle,handle+.024]],dark,seal);
   band(side,door-.21,door-.08,handle+.005,handle+.026,key==='quattro'?grey:paint,PAINT,.012);
   const seam=key==='amg'?.51:key==='f40'?.44:.62;
   line(bonnet,range(10,t=>[mix(.22,a,t),seam+.026*t]),.003,tint(paint,.16));
  }
  // Door mirror and stalk anchored at the A pillar, just above the belt.
  const z=a+.25,h=B(z).yh+.055,x=S.cabin.base+.179,mc=key==='quattro'||key==='amg'?trim:paint;
  g.tube([[S.cabin.base-.04,h-.078,dz(z+.05)],[x-.015,h,dz(z)]],.019,.016,{sides:5,c:trim,m:seal});
  g.loft([[-.087,.06,.021],[-.042,.167,.048],[.04,.183,.052]].map(([v,w,r])=>({z:dz(z+v),x,w,top:h+r,bot:h-r,e:key==='quattro'?4:2.4})),{seg:hi?12:6,sub:1,c:mc,m:PAINT});
  g.loft([{z:dz(z+.04),x,w:.161,top:h+.043,bot:h-.043},{z:dz(z+.043),x,w:.154,top:h+.039,bot:h-.039}],{seg:hi?10:6,sub:1,c:steel,m:CHROME});
 });
 FEATURES[key]({...ctx,patch,band,line,pipe,plate,twin});
}

// The four fascias and aero packages. All distances below are in car-local metres.
const FEATURES={
 f40({g,hi,far,paint,PAINT,front,rear,bonnet,side,dz,band,patch,line,pipe,plate,twin}){
  // Deep front lip, cooling mouths, indicators under glass and shut pop-up lids.
  g.plateY([[-.854,dz(.48)],[-.837,dz(.16)],[-.7,dz(.049)],[0,dz(.009)],[.7,dz(.049)],[.837,dz(.16)],[.854,dz(.48)]],.091,.133,black,rubber);
  patch(front,[[-.435,.224,.282],[-.38,.173,.317],[0,.165,.325],[.38,.173,.317],[.435,.224,.282]],mesh,grille,.009,2);
  twin(()=>{
   patch(front,[[.505,.191,.304],[.664,.193,.301],[.728,.219,.282]],black,grille,.011,3);
   patch(bonnet,[[.055,.461,.701],[.117,.462,.752],[.289,.489,.754]],black,seal,.009,3,3);
   band(bonnet,.079,.264,.484,.69,steel,LENS,.014,3,3);
   band(bonnet,.108,.259,.693,.737,amber,LENS,.016,2);
   if(!far){
    band(bonnet,.118,.224,.507,.603,lamp,LENS,.018,2);
    band(bonnet,.116,.23,.614,.672,grey,LENS,.019,2);
    patch(bonnet,[[.653,.215,.231],[.88,.192,.264],[.99,.16,.298],[1.046,.166,.292]],mesh,grille,.006,2);
    band(bonnet,1.135,1.243,.076,.425,dark,grille,.006,2,3);
   }
   if(hi){
    line(bonnet,[[.333,.475],[.333,.606],[.333,.73],[.442,.738],[.571,.738],[.614,.716],[.614,.606],[.614,.474],[.461,.474],[.333,.475]],.004);
    for(let j=0;j<3;j++)band(bonnet,1.153+j*.032,1.16+j*.032,.082,.415,grey,seal,.01,1,3);
   }
   // The waist strip runs through the clamshell joints, interrupted by the wheel openings.
   for(const [l,r] of [[.07,.62],[1.287,3.047],[3.762,4.355]])band(side,l,r,.452,.474,black,rubber,.009,hi?10:4);
   patch(side,[[1.88,.618,.628],[2.23,.59,.638],[2.42,.542,.663],[2.49,.542,.657]],dark,grille,.008,2);
   patch(side,[[2.59,.213,.245],[2.76,.205,.365],[2.983,.22,.437],[3.02,.25,.435]],black,grille,.01,2);
   if(!far){
    patch(side,[[2.598,.23,.249],[2.76,.328,.365],[2.988,.37,.437]],tint(paint,.42),PAINT,.013,3);
    patch(side,[[1.888,.619,.628],[2.228,.59,.609],[2.464,.541,.581]],tint(paint,.45),PAINT,.013,3);
   }
   if(!far)for(let j=0;j<4;j++){
    const x=3.826+j*.084;
    patch(side,[[x,.26,.275],[x+.04,.271,.43],[x+.055,.336,.429]],mesh,grille,.008);
   }
   // Swept uprights flow from the haunches to the high, full-span wing.
   g.plateX(.903,[[dz(3.45),.826],[dz(4.304),.82],[dz(4.335),1.113],[dz(3.98),1.104],[dz(3.72),.984]],.051,paint,PAINT);
  });
  g.wing({x0:-.92,x1:.92,z:dz(3.985),y:1.084,chord:.322,aoa:.058,th:.126,camber:-.024,steps:far?1:4,c:paint,m:PAINT});
  // Recessed grille with concentric bezels, separate light cores and three hollow outlets.
  twin(()=>{
   patch(rear,[[0,.515,.817],[.76,.515,.817],[.889,.54,.807],[.91,.591,.778]],mesh,grille,.009,hi?5:3,2);
   if(hi)for(let j=0;j<7;j++)band(rear,0,.86,.548+j*.039,.553+j*.039,grey,grille,.011,8);
   for(const x of [.591,.784]){
    const p=rear(x,.672,.015),n=hi?16:8;
    g.lathe(p,[[.088,-.025],[.088,.016],[.077,.022]],{axis:'z',segs:n,c:black,m:seal});
    g.lathe(p,[[.078,.016],[.071,.029],[.001,.034]],{axis:'z',segs:n,c:red,m:LIGHT});
    if(hi)g.lathe(p,[[.041,.035],[.001,.04]],{axis:'z',segs:12,c:x>.7?lin('#ed5217'):lin('#b32b1b'),m:LENS});
   }
   band(rear,0,.906,.441,.467,black,rubber,.009,9);
   patch(rear,[[0,.121,.294],[.72,.123,.295],[.837,.16,.244]],dark,grille,.015,5,3);
   if(!far)for(const x of [.26,.54,.69])g.plateX(x,[[dz(4.015),.106],[dz(4.302),.097],[dz(4.342),.23],[dz(4.14),.18]],.013,black,seal);
  });
  if(!far){plate(.649);for(const x of [-.11,0,.11])pipe(x,.222,x?.05:.041);}
 },
 quattro({g,hi,far,front,rear,side,dz,band,pipe,plate,twin}){
  // Moulded rubber bumpers return around the corners. Twin rectangular sealed beams sit
  // behind separate reflectors in a continuous, horizontally slatted surround.
  twin(()=>{
   for(const end of [front,rear]){
    const w=end===front?.775:.783;
    band(end,0,w,.294,.439,black,rubber,.012,8,3);
    if(!far)band(end,0,.768,.398,.411,grey,seal,.018,7);
   }
   for(const [a,b] of [[0,.423],[3.98,4.404]])band(side,a,b,.294,.439,black,rubber,.011,4,3);
   band(front,0,.746,.491,.698,black,grille,.01,7,2);
   for(const x of [.343,.552]){
    band(front,x,x+.181,.525,.678,grey,seal,.014,3);
    band(front,x+.009,x+.172,.539,.665,steel,LENS,.017,3);
    if(!far){
     band(front,x+.015,x+.167,.549,.595,lamp,LENS,.022,3);
     band(front,x+.031,x+.147,.602,.649,lin('#83919b'),LENS,.022,3);
    }
    if(hi)for(let j=1;j<8;j++)band(front,x+.021*j,x+.021*j+.004,.547,.656,steel,LENS,.024);
   }
   if(!far)for(let j=0;j<6;j++)band(front,0,.323,.51+.031*j,.52+.031*j,grey,seal,.016,2);
   band(front,.525,.728,.327,.389,amber,LENS,.019,3);
   band(front,0,.381,.19,.258,mesh,grille,.014,3);
   if(!far)band(front,.454,.661,.189,.265,steel,LENS,.017,4);
   // Segmented tail panel, dark central surround, amber corners and reversing lights.
   band(rear,0,.758,.671,.894,black,seal,.012,9,2);
   band(rear,.272,.745,.688,.881,smoke,LENS,.018,7);
   band(rear,.288,.738,.702,.783,red,LIGHT,.022,6);
   band(rear,.286,.437,.796,.867,steel,LENS,.024,3);
   band(rear,.444,.627,.796,.867,red,LENS,.024,3);
   band(rear,.633,.739,.796,.867,amber,LENS,.024,3);
   if(hi)for(let j=0;j<4;j++)band(rear,.284,.737,.723+j*.039,.729+j*.039,smoke,LENS,.026,6);
   if(!far){
    band(side,1.32,3.168,.426,.475,black,seal,.015,24);
    band(side,1.32,3.168,.455,.464,grey,seal,.018,24);
    band(side,3.86,4.267,.436,.472,black,seal,.009,6);
    band(rear,0,.745,.479,.5,grey,seal,.009,8);
   }
  });
  plate(.777);
  if(!far){pipe(-.574,.236,.033);pipe(-.497,.236,.033);}
  g.loft([[4.128,1.427,.971,.943],[4.264,1.525,1.008,.935],[4.383,1.486,1.04,.983]]
   .map(([d,w,top,bot])=>({z:dz(d),w,top,bot,e:5})),{seg:hi?16:8,sub:1,c:black,m:rubber});
 },
 '22b'({g,hi,far,paint,PAINT,front,rear,bonnet,side,dz,band,patch,pipe,plate,twin}){
  twin(()=>{
   // Split grille, swept headlights, separate corner indicators and rally fog pods.
   patch(front,[[0,.218,.399],[.326,.214,.397],[.409,.245,.374]],mesh,grille,.009,3,2);
   patch(front,[[0,.524,.657],[.245,.531,.657],[.322,.632,.655]],black,grille,.012,3);
   if(!far){
    for(let j=0;j<3;j++)band(front,0,.34,.25+j*.046,.257+j*.046,grey,seal,.014,3);
    band(front,0,.24,.607,.62,grey,seal,.02,3);
   }
   patch(front,[[.27,.54,.572],[.329,.543,.659],[.646,.536,.672],[.734,.556,.645]],dark,seal,.01,4);
   patch(front,[[.298,.557,.582],[.342,.555,.644],[.629,.553,.656],[.72,.564,.638]],steel,LENS,.015,4);
   if(!far){
    band(front,.349,.474,.56,.623,lamp,LENS,.018,2);
    band(front,.486,.616,.568,.645,lin('#a3b4c7'),LENS,.018,3);
    band(front,.634,.709,.562,.621,amber,LENS,.021,3);
   }
   patch(front,[[.462,.289,.371],[.485,.229,.414],[.652,.228,.416],[.709,.263,.371]],black,grille,.014,3,2);
   const p=front(.578,.324,.006),n=hi?20:8;
   g.lathe(p,[[.097,.03],[.091,-.012],[.074,-.016]],{axis:'z',segs:n,c:dark,m:seal});
   g.lathe(p,[[.075,.011],[.062,.022],[.001,.03]].map(([r,z])=>[r,-z]),{axis:'z',segs:n,c:lamp,m:LENS});
   if(!far){
    band(front,.519,.683,.439,.473,amber,LENS,.017,4);
    band(front,0,.745,.147,.17,grey,seal,.009,9);
    band(side,1.308,3.086,.473,.501,tint(paint,.62),PAINT,.008,14);
    patch(bonnet,[[.643,.41,.521],[.883,.376,.565],[1.016,.387,.563]],dark,grille,.007,3);
    if(hi)for(let j=0;j<5;j++)band(bonnet,.697+j*.063,.724+j*.063,.39,.559,paint,PAINT,.012,1,3);
   }
   // Tall adjustable spoiler with broad swept pedestals and upturned end fences.
   g.plateX(.592,[[dz(3.864),.939],[dz(4.265),.914],[dz(4.278),1.191],[dz(4.119),1.205]],.074,paint,PAINT);
   g.plateX(.704,[[dz(4.002),1.14],[dz(4.321),1.161],[dz(4.312),1.264],[dz(4.104),1.246]],.029,paint,PAINT);
   // Two-storey combination lamps curve into the quarters.
   patch(rear,[[.319,.753,.886],[.38,.705,.897],[.688,.71,.883],[.764,.747,.858]],smoke,LENS,.011,4);
   patch(rear,[[.34,.759,.804],[.393,.72,.807],[.693,.723,.804],[.756,.751,.8]],red,LIGHT,.017,4);
   band(rear,.348,.465,.816,.878,lamp,LENS,.018,3);
   band(rear,.472,.615,.816,.875,red,LENS,.018,3);
   band(rear,.621,.743,.811,.865,amber,LENS,.019,4);
   if(!far){
    band(rear,0,.708,.538,.555,tint(paint,.3),seal,.009,8);
    band(rear,0,.32,.861,.876,dark,seal,.01,4);
    band(rear,0,.681,.167,.223,dark,seal,.015,7,2);
    patch(side,[[4.085,.802,.835],[4.19,.746,.866],[4.365,.738,.86]],red,LENS,.009,5);
    band(side,4.193,4.365,.814,.853,amber,LENS,.014,4);
   }
  });
  // Open scoop with a painted rolled edge, tapering into the bonnet at the back.
  g.loft([[.772,.526,.834,.754],[.847,.548,.862,.76],[1.136,.512,.85,.782],[1.25,.458,.819,.803]]
   .map(([d,w,top,bot])=>({z:dz(d),w,top,bot,e:5})),{seg:hi?16:8,sub:1,c:paint,m:PAINT});
  g.plateZ(dz(.769),[[-.241,.781],[.241,.781],[.215,.82],[-.215,.82]],.01,black,grille);
  g.wing({x0:-.709,x1:.709,z:dz(4.04),y:1.185,chord:.261,aoa:.134,th:.145,camber:-.021,steps:hi?5:2,c:paint,m:PAINT});
  plate(.736,.218);
  if(!far){band(rear,-.165,.165,.887,.902,red,LIGHT,.013,4);pipe(-.541,.211,.062);}
 },
 amg({g,hi,far,front,rear,bonnet,side,dz,band,patch,line,pipe,plate,twin}){
  // Splitter and wide, inverted trapezoidal grille. Each upright follows the nose rake.
  g.plateY([[-.935,dz(.605)],[-.907,dz(.257)],[-.727,dz(.087)],[0,dz(-.008)],[.727,dz(.087)],[.907,dz(.257)],[.935,dz(.605)]],.071,.109,dark,CARBON);
  twin(()=>{
   patch(front,[[0,.133,.557],[.288,.136,.545],[.357,.141,.508],[.449,.163,.258],[.451,.192,.218]],dark,CARBON,.012,3,5);
   patch(front,[[0,.158,.536],[.285,.159,.52],[.347,.167,.493],[.429,.189,.246]],black,grille,.021,4,5);
   if(!far)for(let j=0;j<=8;j++){
    const x=.008+j*.049;
    band(front,x,x+.012,.17,.525-.05*x-Math.max(0,x-.322)*2.6,steel,enamel,.03,1,5);
   }
   patch(front,[[.465,.157,.259],[.528,.157,.386],[.712,.155,.418],[.783,.148,.372]],black,grille,.014,3,3);
   if(!far)for(const x of [.553,.654,.74])band(front,x,x+.022,.146,.385,grey,CARBON,.023,1,3);
   // Dark headlamp recess with a separate daytime running light and twin projectors.
   patch(bonnet,[[.012,.454,.622],[.101,.468,.716],[.285,.588,.762],[.463,.731,.773]],dark,LENS,.011,3,3);
   if(!far){
    line(bonnet,[[.039,.48],[.054,.594],[.101,.681],[.201,.721],[.302,.747],[.419,.761]],.01,lamp,LENS,.021);
    for(const x of [.543,.633])band(bonnet,.109,.189,x,x+.065,steel,LENS,.02,2,2);
   }
   // Heat extractors either side of the raised spine, and vents above the front tyres.
   patch(bonnet,[[.455,.086,.299],[.627,.084,.423],[1.36,.118,.474],[1.623,.195,.441]],dark,CARBON,.009,4,3);
   if(!far){
    for(let j=0;j<(hi?8:4);j++){
     const d=.695+j*(hi?.096:.192);
     band(bonnet,d,d+.028,.126,.408,black,grille,.015,1,3);
    }
    for(let j=0;j<3;j++)band(bonnet,.825+j*.082,.864+j*.082,.63,.792,black,CARBON,.008,1,3);
    patch(side,[[1.384,.313,.65],[1.5,.318,.686],[1.739,.487,.668],[1.98,.594,.63]],black,grille,.009,3,2);
    for(const y of [.527,.591])patch(side,[[1.411,y,y+.022],[1.736,y+.018,y+.031]],grey,CARBON,.016,4);
   }
   // Shallow tail lamps with a contoured LED ribbon and light-catching upper edge.
   patch(rear,[[.254,.785,.822],[.392,.743,.835],[.695,.74,.847],[.819,.772,.835]],smoke,LENS,.011,4,2);
   patch(rear,[[.282,.795,.809],[.398,.765,.798],[.701,.764,.797],[.806,.793,.822]],red,LIGHT,.017,5);
   if(!far){
    band(rear,.407,.742,.812,.827,red,LENS,.016,6);
    patch(side,[[4.22,.804,.815],[4.389,.775,.816],[4.604,.774,.809]],red,LENS,.009,4);
    band(rear,0,.252,.689,.709,black,seal,.012,3);
   }
   // Carbon apron rising around four exhaust tips. Vertical strakes continue underneath.
   patch(rear,[[0,.124,.434],[.35,.118,.44],[.531,.113,.417],[.745,.127,.443],[.823,.168,.504]],dark,CARBON,.02,3,5);
   if(!far){
    patch(rear,[[.493,.194,.302],[.548,.165,.363],[.729,.165,.358],[.787,.206,.316]],black,grille,.028,3,2);
    band(rear,.561,.758,.469,.491,red,LENS,.009,4);
    for(const x of [.557,.694])pipe(x,.265,.06);
    for(const x of [.077,.218,.359])g.plateX(x,[[dz(4.21),.1],[dz(4.559),.079],[dz(4.609),.288],[dz(4.435),.214]],.018,grey,CARBON);
   }
   // Swan-neck supports and the endplates of the two-element carbon wing.
   g.plateX(.415,[[dz(4.027),.919],[dz(4.267),.918],[dz(4.364),1.219],[dz(4.285),1.207]],.033,dark,CARBON);
   g.plateX(.875,[[dz(4.024),1.055],[dz(4.459),1.092],[dz(4.49),1.286],[dz(4.28),1.276],[dz(4.041),1.193]],.018,dark,CARBON);
  });
  plate(.571);
  g.wing({x0:-.88,x1:.88,z:dz(4.073),y:1.123,chord:.31,aoa:.081,th:.103,camber:-.048,zf:x=>.056*x*x,steps:far?1:4,c:dark,m:CARBON});
  if(!far)g.wing({x0:-.877,x1:.877,z:dz(4.277),y:1.191,chord:.18,aoa:.338,th:.122,camber:-.048,steps:hi?5:2,c:dark,m:CARBON});
 },
};
