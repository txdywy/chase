// Original HK 1971 6193 Scooper: same short cab as prior Heavyweights, fixed yellow open bin; separate white pivoting arms and upright original yellow toy scoop.
import{SHAPES11O,WHEELS11O,features11o}from'./road11o.js?v=2';
import{clubTools}from'./roadclub.js?v=5';import{parts26}from'./road26f.js?v=3';
import{STRIDE,lin}from'./mesh.js?v=5';import{K}from'./car.js?v=7';
const KEY='vintage-6193-hk-green',shape=SHAPES11O.ambulance;
const cream=lin('#ede4c6'),white=lin('#eee9d7'),yellow=lin('#ebd54b'),yellowDark=lin('#b37d09'),black=lin('#241f18'),zinc=lin('#c1c3ba'),wire=lin('#d0d1c9'),window=lin('#68b6c7'),red=lin('#e34427'),floor=lin('#d9d2b8');
const mix=(a,b,t)=>a+(b-a)*t,unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t));
const W={...WHEELS11O.ambulance,count:5,twist:0,width:.040,lip:.026,dish:.024,polished:true,bright:true,hub:true,taper:[.62,.95,1.45,2.05],cap:'#d6d7d1',tone:'#c4c6bd'};
const shapes={[KEY]:{...shape,eliteCompactLOD:true,cabin:{...shape.cabin,closed:true,low:shape.cabin.low+.11},trimming:['#252823','#1d201d',true]}};
const mark=(ctx,start,id,x,y,d)=>{if(ctx.hero)for(let i=start;i<ctx.g.n;i++){const k=i*STRIDE;ctx.g.v[k+13]=x;ctx.g.v[k+14]=y;ctx.g.v[k+15]=ctx.dz(d);ctx.g.v[k+16]=id;}};

function scoopLoad(kit,ctx,k){
 const{g,G,hero,hi,close,dz}=ctx,{face,z,K:steps,pick,form,cup,rod,U,B,F,O,D}=k,{C}=kit,{box}=clubTools(kit).shop(ctx),mat=C(.53,.022,.21),M=kit.METAL,blueGlass=[K.GLASS,.10,.95,.66];
 const crate=(x0,x1,y0,y1,d0,d1,col=yellow,e=9)=>form((x0+x1)/2,[[d0,x1-x0-.024,y0+.012,y1-.012],[d0+.012,x1-x0,y0,y1],[d1-.012,x1-x0,y0,y1],[d1,x1-x0-.024,y0+.012,y1-.012]],col,mat,{e,seg:pick(22,14,9,6)});
 // Original fixed yellow roll-off style open bin on the authentic short
 // Heavyweights chassis. Thick molded side and rear panels, no lid.
 const front=1.56,back=4.18,bottom=1.06,top=1.74;
 const ds=steps(pick(34,22,12,6),front,back);
 for(const s of[-1,1]){
  face(ds.map(d=>[[s*.77,bottom,d],[s*.90,top-.045,d],[s*.90,top,d]].map(z)),yellow,mat,[s,0,0]);
  face(ds.map(d=>[[s*.71,bottom+.07,d],[s*.84,top-.045,d],[s*.84,top,d]].map(z)),yellow,mat,[-s,0,0]);
  face(ds.map(d=>[z([s*.84,top,d]),z([s*.90,top,d])]),yellow,mat,U);
  // Original ribs molded into the yellow casting, not painted on.
  for(const d of[2.07,2.67,3.25,3.82])crate(s>0?.80:-.93,s>0?.93:-.80,1.09,1.49,d-.055,d+.055);
  crate(s>0?.82:-.93,s>0?.93:-.82,1.28,1.35,1.64,4.10);
 }
 face(ds.map(d=>[-.74,0,.74].map(x=>z([x,bottom,d]))),yellow,mat,U);
 face(ds.map(d=>[-.77,0,.77].map(x=>z([x,bottom-.035,d]))),yellow,mat,D);
 for(const[d,n]of[[front,F],[back,B]])face([bottom,top-.03,top].map(y=>[-.87,.87].map(x=>z([x,y,d]))),yellow,mat,n);
 // Pair of original ivory plastic swivel arms on a shared pin, bent to
 // tuck the bucket away behind the cab.
 const py=1.36,pd=1.74,cy=1.78,cd=3.78;
 for(const ss of[-1,1]){
  rod([[ss*.81,py,pd],[ss*.98,py,pd]],.04,cream,mat,pick(12,9,6,4));cup([ss*.94,py,pd],'x',[[.001,-.035],[.129,-.035],[.143,-.012],[.143,.024],[.102,.046],[.001,.046]],cream,mat,pick(24,16,10,6));
 }
 const first=g.n,arms=[[pd,py],[2.05,1.39],[2.48,1.41],[2.92,1.47],[3.26,1.57],[3.52,1.70],[cd,cy]];
 for(const ss of[-1,1]){
  const S=ss*.91;
  const rows=arms.flatMap((a,i)=>i===arms.length-1?[a]:steps(pick(4,3,2,1),0,1).slice(0,-1).map(u=>a.map((n,j)=>mix(n,arms[i+1][j],u))));
  for(const x of[S-.052,S+.052])face(rows.map(([d,y])=>[z([x,y-.068,d]),z([x,y+.068,d])]),cream,mat,[x===S-.052?-1:1,0,0]);
  for(const side of[-1,1])face(rows.map(([d,y])=>[z([S-.052,y+side*.068,d]),z([S+.052,y+side*.068,d])]),cream,mat,[0,side,0]);
  cup([S,cy,cd],'x',[[.001,-.06],[.124,-.058],[.145,-.035],[.145,.035],[.102,.061],[.001,.061]],cream,mat,pick(26,16,10,6));
 }
 mark(ctx,first,56.5,0,py,pd);
 // The actual yellow molded scoop is open at the top. Its own toy swivel
 // keeps the bowl upright as the arms are elevated.
 const scoop=g.n,section=[[3.36,1.66],[3.40,1.43],[3.56,1.30],[3.80,1.31],[4.00,1.46],[4.15,1.71]];
 const pts=section.flatMap((a,i)=>i===section.length-1?[a]:steps(pick(5,3,2,1),0,1).slice(0,-1).map(t=>a.map((v,j)=>mix(v,section[i+1][j],t))));
 face(pts.map(([d,y])=>[-.62,0,.62].map(x=>z([x,y,d]))),yellow,mat,[0,1,0]);
 face(pts.map(([d,y])=>[-.65,0,.65].map(x=>z([x,y-.056,d]))),yellow,mat,[0,-1,0]);
 for(const ss of[-1,1]){
  for(const x of[ss*.62,ss*.68])face(pts.map(([d,y])=>[z([x,y,d]),z([x,mix(1.75,1.84,smooth((d-3.36)/.80)),d])]),yellow,mat,[x===ss*.68?ss:-ss,0,0]);
  face(pts.map(([d])=>[z([ss*.62,mix(1.75,1.84,smooth((d-3.36)/.80)),d]),z([ss*.68,mix(1.75,1.84,smooth((d-3.36)/.80)),d])]),yellow,mat,U);
  cup([ss*.71,cy,cd],'x',[[.001,-.075],[.095,-.072],[.110,-.034],[.110,.036],[.001,.060]],yellow,mat,pick(20,14,8,5));
 }
 rod([[-.66,1.75,3.36],[.66,1.75,3.36]],.044,yellow,mat,pick(12,8,5,4));
 mark(ctx,scoop,57.5,0,py,pd);
}
function cleanup(ctx,kit){const{g,G,hero,hi,paint}=ctx,out=[];
 // Remove modern fabricated display plate and luminous road lamps. The
 // original toys have a dull zinc lower chassis and molded dark recesses.
 for(let i=0;i<g.i.length;i+=3){const q=g.i.slice(i,i+3);if(q.every(j=>{const k=j*STRIDE,x=Math.abs(g.v[k]),y=g.v[k+1],d=g.v[k+2]-G.z0,f=g.v[k+16],kind=g.v[k+9];return f===0&&((x<.165&&d>4.21&&y>.712&&y<.810)||(d<1.0&&kind===K.LENS)||(d>4.10&&kind===K.LIGHT));}))continue;out.push(...q);}g.i=out;
 const map=new Map(),v=[],ix=[];for(const j of g.i){let n=map.get(j);if(n===undefined){n=v.length/STRIDE;map.set(j,n);for(let k=0;k<STRIDE;k++)v.push(g.v[j*STRIDE+k]);}ix.push(n);}g.v=v;g.i=ix;g.n=v.length/STRIDE;
 for(let k=0;k<g.v.length;k+=STRIDE){const d=g.v[k+2]-G.z0,y=g.v[k+1],kind=g.v[k+9],f=g.v[k+16],x=Math.abs(g.v[k]);if(kind===K.GLASS){for(let j=0;j<3;j++)g.v[k+6+j]=window[j];g.v[k+11]=.95;}if(kind===K.LIGHT||kind===K.LENS){for(let j=0;j<3;j++)g.v[k+6+j]=black[j];g.v[k+9]=K.COLOR;g.v[k+10]=.58;g.v[k+11]=.02;g.v[k+12]=.21;}
 if(f===0&&y<.80&&(kind===K.METAL||kind===K.COLOR&&[.78,.78,.79].every((q,j)=>Math.abs(g.v[k+6+j]-q)<1e-5))){g.v[k+9]=K.METAL;for(let j=0;j<3;j++)g.v[k+6+j]=zinc[j];g.v[k+10]=.36;g.v[k+11]=.60;g.v[k+12]=.24;}
 if(f===0&&d<.38&&y>.80&&y<.95&&!paint.every((q,j)=>Math.abs(g.v[k+6+j]-q)<1e-5)&&[K.METAL,K.COLOR,K.LENS].includes(kind)){for(let j=0;j<3;j++)g.v[k+6+j]=black[j];g.v[k+9]=K.COLOR;g.v[k+10]=.63;g.v[k+11]=.025;g.v[k+12]=.24;}
 if(f===0&&d>4.10&&y>.84&&y<.98&&kind===K.COLOR&&!paint.every((q,j)=>Math.abs(g.v[k+6+j]-q)<1e-5)){for(let j=0;j<3;j++)g.v[k+6+j]=paint[j];g.v[k+10]=.23;g.v[k+11]=.045;g.v[k+12]=1;}
 }
 const{hoop}=parts26(kit);for(let k=0;k<2;k++){const r=k?G.rR:G.rF;hoop(hi?ctx:{...ctx,hi:true},k,hi?[[r-.018,.001],[r-.020,.004],[r-.033,.004],[r-.035,.001]]:[[r-.020,.003],[r-.033,.003]],[.72,.016,.020],kit.enamel,hi?undefined:10);}
}

export const pack={shapes,wheels:{[KEY]:W},features:kit=>({[KEY]:ctx=>{features11o(kit,{load:(c,k)=>scoopLoad(kit,c,k),plate:'',tones:{seat:lin('#252823'),floor:lin('#1d201d')}}).ambulance(ctx);cleanup(ctx,kit);}}),openers:()=>({[KEY]:()=>{}})};
