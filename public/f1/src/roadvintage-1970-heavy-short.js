// Original Hong Kong 1970 short Heavyweights: Tow Truck 6450 and Ambulance
// 6451. Share the historically common wedge cab and zinc chassis, not the
// later club accessories. Independently built factory yellow/white plastic
// loads, red cross transfers, true opening hatch and spring-loaded tow boom.
import{SHAPES11O,WHEELS11O,features11o}from'./road11o.js?v=3';
import{clubTools}from'./roadclub.js?v=5';import{parts26}from'./road26f.js?v=4';
import{STRIDE,lin}from'./mesh.js?v=5';import{K}from'./car.js?v=7';
const TOW='vintage-6450-hk-blue',AMB='vintage-6451-hk-green',shape=SHAPES11O.ambulance;
const cream=lin('#ede4c6'),white=lin('#eee9d7'),yellow=lin('#edaf15'),yellowDark=lin('#b37d09'),black=lin('#241f18'),zinc=lin('#c1c3ba'),wire=lin('#d0d1c9'),window=lin('#68b6c7'),red=lin('#e34427'),floor=lin('#d9d2b8');
const mix=(a,b,t)=>a+(b-a)*t,unit=t=>Math.min(1,Math.max(0,t));
const W={...WHEELS11O.ambulance,count:5,twist:0,width:.040,lip:.026,dish:.024,polished:true,bright:true,hub:true,taper:[.62,.95,1.45,2.05],cap:'#d6d7d1',tone:'#c4c6bd'};
const shapes={[TOW]:{...shape,eliteCompactLOD:true,cabin:{...shape.cabin,closed:true,low:shape.cabin.low+.11},trimming:['#ede4c6','#d9d2b8',true]},[AMB]:{...shape,eliteCompactLOD:true,trimming:['#ede4c6','#d9d2b8',true]}};
const mark=(ctx,start,id,x,y,d)=>{if(ctx.hero)for(let i=start;i<ctx.g.n;i++){const k=i*STRIDE;ctx.g.v[k+13]=x;ctx.g.v[k+14]=y;ctx.g.v[k+15]=ctx.dz(d);ctx.g.v[k+16]=id;}};
function towLoad(kit,ctx,k){const{g,G,hero,hi,close,dz}=ctx,{face,z,K:steps,pick,form,cup,rod,hull,up,upX,crown,rear,U,B,F,O,D}=k,{C}=kit,{box}=clubTools(kit).shop(ctx),{letters}=clubTools(kit),mat=C(.47,.02,.30),M=kit.METAL;
 const crate=(x0,x1,y0,y1,d0,d1,col=yellow,e=10)=>form((x0+x1)/2,[[d0,x1-x0-.018,y0+.009,y1-.009],[d0+.009,x1-x0,y0,y1],[d1-.009,x1-x0,y0,y1],[d1,x1-x0-.018,y0+.009,y1-.009]],col,mat,{e,seg:pick(20,12,8,5),near:12});
 // Period bright yellow snap-in load: back of cab, recessed rectangular
 // wells, ribbed pump towers and the broad central raised box.
 face(steps(pick(18,12,7,4),1.45,4.09).map(d=>[-.72,.72].map(x=>z([x,1.075,d]))),yellow,mat,U);
 form(0,[[1.46,1.10,1.07,1.60],[1.49,1.20,1.07,1.641],[1.57,1.20,1.07,1.618],[1.67,1.18,1.07,1.570],[1.84,1.05,1.07,1.47]],yellow,mat,{e:8,seg:pick(24,16,10,6)});
 for(const s of[-1,1]){const left=s<0;crate(left?-.78:.68,left?-.68:.78,1.06,1.21,2.42,4.10);crate(left?-.69:.28,left?-.28:.69,1.06,1.19,2.52,2.64);crate(left?-.69:.28,left?-.28:.69,1.06,1.19,3.42,3.54);
  form(s*.58,[[1.64,.38,1.02,1.29],[1.69,.43,1.02,1.32],[2.12,.43,1.02,1.32],[2.15,.43,1.02,1.27],[2.45,.39,1.02,1.24]],yellow,mat,{e:8,seg:pick(22,14,8,5)});
  // Factory yellow side tool box and sticker, not the club's black flanks.
  crate(left?-.886:.60,left?-.60:.886,.950,1.26,1.76,2.40);
  if(hi){for(let j=0;j<4;j++)crate(left?-.73:.43,left?-.43:.73,1.314,1.344,1.70+j*.10,1.74+j*.10);
   const at=(u,v,l=0)=>[s*(.886+l),v,dz(2.07-s*u)];
   letters(g,at,'TOW SERVICE',0,1.068,.54,.071,black,mat,{lift:.010,pen:.14,gap:1.13,flip:s>0});
   const rows=[[-.17,1.205,1.215],[-.11,1.17,1.21],[.02,1.17,1.21],[.14,1.192,1.218],[.20,1.215,1.220]];
   face(rows.map(([x,a,b])=>[at(x,a,.008),at(x,b,.008)]),black,mat,[s,0,0]);
   letters(g,at,'HOT WHEELS',.02,1.202,.27,.029,yellow,mat,{lift:.012,pen:.16,gap:1.08,flip:s>0});
  }
  cup([s*.34,1.600,1.71],'y',[[.063,-.01],[.070,.015],[.046,.041],[.001,.049]],yellow,mat,pick(14,10,6,4));
 }
 crate(-.78,.78,1.06,1.21,3.98,4.10);crate(-.26,.26,1.07,1.23,2.74,3.84);
 const pinY=1.23,pinD=2.05;
 form(0,[[1.91,.31,1.07,1.31],[2.02,.34,1.07,1.33],[2.18,.31,1.07,1.29]],yellow,mat,{e:8,seg:pick(18,12,7,5)});
 rod([[-.19,pinY,pinD],[.19,pinY,pinD]],.026,zinc,M,pick(12,8,5,4));
 const start=g.n;
 // Original ivory molded open channel, bent elbow and single rounded
 // pin at the end for the two independent wire hooks. The boom is a
 // single pivoting assembly; the animation does not pretend to winch.
 const rows=[[1.97,1.255,.155,.122],[2.22,1.386,.152,.115],[2.55,1.563,.145,.108],[2.93,1.755,.137,.102],[3.19,1.804,.126,.095],[3.60,1.828,.117,.083],[4.09,1.865,.104,.073]];
 const line=rows.flatMap((a,i)=>i===rows.length-1?[a]:steps(pick(6,4,2,1),0,1).slice(0,-1).map(t=>a.map((v,j)=>mix(v,rows[i+1][j],t))));
 const at=(i,x,h)=>{const[d,y,w,b]=line[i];return z([x*w,y+h*b,d]);};
 face(line.map((_,i)=>[-1,-.82,0,.82,1].map(x=>at(i,x,x===0?-.14:0))),cream,mat,U);
 for(const s of[-1,1]){face(line.map((_,i)=>[at(i,s,0),at(i,s,-1)]),cream,mat,[s,0,0]);face(line.map((_,i)=>[at(i,s,-1),at(i,s*.79,-1)]),cream,mat,D);if(hi)face(line.map((_,i)=>[at(i,s*.79,-1),at(i,s*.79,-.15)]),cream,mat,[-s,0,0]);}
 for(const i of[0,line.length-1])face([[-1,1].map(x=>at(i,x,0)),[-1,1].map(x=>at(i,x,-1))],cream,mat,i?B:F);
 if(hi)for(const d of[2.33,2.61,2.90,3.36]){const i=line.reduce((a,b,j)=>Math.abs(b[0]-d)<Math.abs(line[a][0]-d)?j:a,0);face([at(i,-.80,-.12),at(i,.80,-.12)].map(p=>[p,[p[0],p[1]-.061,p[2]+.03]]),cream,mat,B);}
 cup([0,1.817,4.095],'z',[[.076,-.053],[.084,.018],[.071,.052],[.035,.078],[.001,.079]],cream,mat,pick(24,16,10,6));
 rod([[-.19,1.829,4.09],[.19,1.829,4.09]],.025,cream,mat,pick(12,8,5,4));
 for(const s of[-1,1]){const x=s*.23;rod([[s*.16,1.823,4.095],[x,1.799,4.12],[x,1.25,4.20],[s*.26,.955,4.26],[s*.276,.915,4.31],[s*.33,.935,4.70],[s*.34,.963,4.82],[s*.34,1.033,4.86]],.0155,wire,M,pick(12,8,5,4));}
 mark(ctx,start,7.5,0,pinY,pinD);
}
function ambulanceLoad(kit,ctx,k){const{g,G,hero,hi,close,dz}=ctx,{face,z,K:steps,pick,form,cup,rod,hull,up,upX,crown,U,B,F,O,N,D}=k,{box}=clubTools(kit).shop(ctx),mat=kit.C(.48,.025,.28),glz=[K.GLASS,.07,.44,.82],redMat=kit.C(.57,.02,.24);
 // Plain off-white plastic roof and side shell; side glazing is a genuine
 // cutout between separate plastic borders, not a texture over a solid box.
 const f=(d,y,s,l=0)=>{const p=up(d,y,l);return[s*p[0],p[1],p[2]];};
 const sheet=(a,b,lo,hi,s,c=white,l=0)=>face(steps(pick(18,12,7,4),a,b).map(d=>[lo,hi].map(y=>f(d,y,s,l))),c,mat,[s,0,0]);
 const AFT=y=>4.105-.480*Math.max(0,(y-1.07)/(1.59-1.07))**1.12,FORE=y=>mix(1.66,1.49,unit((y-1.07)/.52)),wy0=1.20,wy1=1.49,wx0=1.99,wx1=3.60;
 // The original injection-molded opening is radiused at each corner,
 // with a larger rounding toward the angled rear; preserve a true cutout.
 const inset=(y,r)=>{const t=Math.min(y-wy0,wy1-y);return r-Math.sqrt(Math.max(0,r*r-Math.max(0,r-t)**2));};
 const wl=y=>wx0+inset(y,.052),wr=y=>wx1-inset(y,.093)-.033*unit((y-wy0)/(wy1-wy0));

 for(const s of[-1,1]){
  const panel=(lo,hi,L,R)=>face(steps(pick(16,10,6,3),lo,hi).map(y=>steps(pick(22,14,9,5),0,1).map(u=>f(mix(L(y),R(y),u),y,s))),white,mat,[s,0,0]);
  panel(1.075,wy0,FORE,AFT);panel(wy0,wy1,FORE,wl);panel(wy0,wy1,wr,AFT);panel(wy1,1.59,FORE,AFT);
  const wy=steps(pick(16,10,6,3),wy0,wy1);
  face(wy.map(y=>steps(pick(20,14,8,5),wl(y)-.006,wr(y)+.006).map(d=>f(d,y,s,-.026))),window,glz,[s,0,0]);
  // Rounded inner wall of the molded aperture, not a painted-on rectangle.
  for(const fn of [wl,wr])face(wy.map(y=>[f(fn(y),y,s,0),f(fn(y),y,s,-.028)]),white,mat,[0,0,fn===wl?1:-1]);
  for(const y of [wy0,wy1])face(steps(pick(16,10,6,3),wl(y),wr(y)).map(d=>[f(d,y,s,0),f(d,y,s,-.028)]),white,mat,[0,y===wy0?1:-1,0]);
  // Actual original thick stepped white apron and side red cross.
  face(steps(pick(20,12,6,3),1.65,2.71).map(d=>[[1.087,.015],[1.030,.016],[.960,.019],[.936,.008]].map(([y,l])=>{const p=hull(d,y,l);return[s*p[0],p[1],p[2]];})),white,mat,[s,0,0]);
  const cross=(d0,d1,y0,y1)=>face(steps(pick(10,6,3,2),d0,d1).map(d=>[y0,y1].map(y=>f(d,y,s,.010))),red,redMat,[s,0,0]);
  cross(1.80,1.86,1.278,1.326);cross(1.750,1.910,1.326,1.388);cross(1.80,1.86,1.388,1.45);

 }
 const roof=(d,s,l=0)=>z([s*upX(Math.min(d,3.6),1.59),crown(d,s)+l,d]);
 face(steps(pick(30,18,10,5),1.49,3.60).map(d=>steps(pick(26,16,9,5),-1,1).map(s=>roof(d,s))),white,mat,U);
 // Rounded plastic cap closes the actual side-slope junction and roof lip.
 for(const s of[-1,1]){face(steps(pick(18,12,7,4),1.49,3.62).map(d=>[[s*upX(d,1.59),1.59,d],[s*upX(d,1.59),crown(d,1),d]].map(z)),white,mat,[s,0,0]);}
 const q=[0,crown(1.96,0)-.005,1.96];
 cup(q,'y',[[.103,0],[.103,.016],[.080,.027],[.060,.032],[.06,.052],[.053,.095],[.028,.109],[.001,.114]],lin('#279bbd'),kit.C(.25,.12,.77),pick(26,16,10,6));
 // Fixed original ivory interior insert, twin molded benches/trays rather
 // than the later club cot, red blanket and colored medical cabinets.
 box(0,.748,2.80,1.09,.095,1.95,white,mat);
 for(const s of[-1,1]){form(s*.264,[[2.11,.40,.79,.865],[2.24,.47,.79,.92],[2.38,.47,.79,.92],[3.60,.47,.79,.86],[3.81,.45,.79,.85]],white,mat,{e:5,seg:pick(20,12,7,5)});box(s*.264,.93,2.19,.43,.12,.30,cream,mat);if(hi)for(let j=0;j<2;j++)box(s*.264,.867,2.82+j*.55,.39,.020,.045,cream,mat);}
 // Tail frame, with a distinct rearward-tilted removable door leaf.
 const leaf=(x,y,l=0)=>z([x,y+l*.45,AFT(y)+.012*(1-(x/.75)**2)+l*.9]);
 for(const s of[-1,1])face(steps(pick(18,12,7,4),1.075,1.59).map(y=>[s*.51,s*upX(4.0,y)].map(x=>leaf(x,y))),white,mat,B);
 face(steps(pick(20,13,8,5),-.65,.65).map(x=>[1.075,1.115].map(y=>leaf(x,y))),white,mat,B);
 // Return the crowned roof to the fixed hinge header above the moving leaf.
 face(steps(pick(26,16,9,5),-1,1).map(s=>{
  const x=s*upX(4,1.59);
  return [roof(3.60,s),leaf(x,1.59),leaf(x,1.574)];
 }),white,mat,B);
 const start=g.n,h0=1.125,h1=1.57,w=.504,x0=.28,y0=1.33,y1=1.49;
 // Sample the molded window and the inset pane on the same rounded corners.
 // Split the header and sill at the jambs to keep both skins watertight.
 const radius=.028,nx=pick(18,12,6,3),ns=pick(6,4,2,1),ny=pick(12,8,4,2);
 const width=y=>{const r=Math.max(0,radius-Math.min(y-y0,y1-y));
  return x0-radius+Math.sqrt(Math.max(0,radius*radius-r*r));};
 const middle=steps(ny,0,1).map(t=>mix(y0,y1,(1-Math.cos(Math.PI*t))/2));
 const low=steps(pick(7,4,2,1),h0,y0),high=steps(pick(4,3,2,1),y1,h1);
 const heights=[...low.slice(0,-1),...middle,...high.slice(1)];
 const half=y=>width(Math.min(y1,Math.max(y0,y)));
 const across=(y,l)=>steps(nx,-half(y),half(y)).map(x=>leaf(x,y,l));
 const jamb=(s,y,l)=>steps(ns,half(y),w).map(x=>leaf(s*x,y,l));
 const outside=.009,inside=-.024,pane=-.014;
 for(const l of [outside,inside]){
  const normal=l===outside?B:F;
  for(const ys of [low,high])face(ys.map(y=>across(y,l)),white,mat,normal);
  for(const s of [-1,1])face(heights.map(y=>jamb(s,y,l)),white,mat,normal);
 }
 for(const s of [-1,1]){
  face(heights.map(y=>[outside,inside].map(l=>leaf(s*w,y,l))),white,mat,[s,0,0]);
  face(middle.map(y=>[outside,pane,inside].map(l=>leaf(s*half(y),y,l))),white,mat,[-s,0,0]);
 }
 for(const y of [h0,h1]){
  const normal=y===h0?D:U;
  face([outside,inside].map(l=>across(y,l)),white,mat,normal);
  for(const s of [-1,1])face([outside,inside].map(l=>jamb(s,y,l)),white,mat,normal);
 }
 for(const y of [y0,y1])face([outside,pane,inside].map(l=>across(y,l)),white,mat,y===y0?U:D);
 face(middle.map(y=>across(y,pane)),window,glz,B);
 // Non-overlapping transfer strips avoid doubled colour at the centre.
 const cross=(a,b,c,d)=>face(steps(pick(10,6,4,2),a,b).map(x=>[c,d].map(y=>leaf(x,y,.014))),red,redMat,B);
 cross(-.028,.028,1.170,1.209);cross(-.078,.078,1.209,1.265);cross(-.028,.028,1.265,1.303);
 mark(ctx,start,7.5,0,1.59,AFT(1.59));
}
function cleanup(ctx,kit){const{g,G,hero,hi,paint}=ctx,out=[];
 // Remove modern fabricated display plate and luminous road lamps. The
 // original toys have a dull zinc lower chassis and molded dark recesses.
 for(let i=0;i<g.i.length;i+=3){const q=g.i.slice(i,i+3);if(q.every(j=>{const k=j*STRIDE,x=Math.abs(g.v[k]),y=g.v[k+1],d=g.v[k+2]-G.z0,f=g.v[k+16],kind=g.v[k+9];const isColor=c=>c.every((v,j)=>Math.abs(g.v[k+6+j]-v)<1e-5),clubAmber=kind===K.COLOR&&isColor([.94,.40,.03]),clubHead=kind===K.COLOR&&isColor([.86,.88,.90]),clubGrille=kind===K.COLOR&&isColor([.78,.78,.79]);return f===0&&((x<.165&&d>4.21&&y>.712&&y<.810)||(d<.45&&clubAmber)||(d<.45&&y>.800&&y<.948&&(clubHead||clubGrille))||(d>4.10&&kind===K.LIGHT));}))continue;out.push(...q);}g.i=out;
 const map=new Map(),v=[],ix=[];for(const j of g.i){let n=map.get(j);if(n===undefined){n=v.length/STRIDE;map.set(j,n);for(let k=0;k<STRIDE;k++)v.push(g.v[j*STRIDE+k]);}ix.push(n);}g.v=v;g.i=ix;g.n=v.length/STRIDE;
 for(let k=0;k<g.v.length;k+=STRIDE){const d=g.v[k+2]-G.z0,y=g.v[k+1],kind=g.v[k+9],f=g.v[k+16],x=Math.abs(g.v[k]);if(kind===K.GLASS){for(let j=0;j<3;j++)g.v[k+6+j]=window[j];g.v[k+11]=.63;}if(kind===K.LIGHT){for(let j=0;j<3;j++)g.v[k+6+j]=black[j];g.v[k+9]=K.COLOR;g.v[k+10]=.58;g.v[k+11]=.02;g.v[k+12]=.21;}
 if(f===0&&y<.80&&(kind===K.METAL||kind===K.COLOR&&[.78,.78,.79].every((q,j)=>Math.abs(g.v[k+6+j]-q)<1e-5))){g.v[k+9]=K.METAL;for(let j=0;j<3;j++)g.v[k+6+j]=zinc[j];g.v[k+10]=.36;g.v[k+11]=.60;g.v[k+12]=.24;}
 if(f===0&&d<.38&&y>.80&&y<.95&&!paint.every((q,j)=>Math.abs(g.v[k+6+j]-q)<1e-5)&&[K.METAL,K.COLOR].includes(kind)){for(let j=0;j<3;j++)g.v[k+6+j]=black[j];g.v[k+9]=K.COLOR;g.v[k+10]=.63;g.v[k+11]=.025;g.v[k+12]=.24;}
 if(f===0&&d>4.10&&y>.84&&y<.98&&kind===K.COLOR&&!paint.every((q,j)=>Math.abs(g.v[k+6+j]-q)<1e-5)){for(let j=0;j<3;j++)g.v[k+6+j]=paint[j];g.v[k+10]=.23;g.v[k+11]=.045;g.v[k+12]=1;}
 }
 const{hoop}=parts26(kit);for(let k=0;k<2;k++){const r=k?G.rR:G.rF;hoop(hi?ctx:{...ctx,hi:true},k,hi?[[r-.018,.001],[r-.020,.004],[r-.033,.004],[r-.035,.001]]:[[r-.020,.003],[r-.033,.003]],[.72,.016,.020],kit.enamel,hi?undefined:10);}
}
export const pack={shapes,wheels:{[TOW]:W,[AMB]:W},features:kit=>Object.fromEntries([TOW,AMB].map(key=>[key,ctx=>{const fn=key===TOW?towLoad:ambulanceLoad;features11o(kit,{load:(c,k)=>fn(kit,c,k),plate:'',tones:{seat:cream,floor}}).ambulance(ctx);cleanup(ctx,kit);} ])),openers:()=>({[TOW]:()=>{},[AMB]:()=>{}})};
