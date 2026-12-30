// Daniel Arsham physical Silkstone castings: HPJ32 pink Twin Mill and
// HPJ28 pale-blue Rodger Dodger. The original sculptural cavities are
// real recessed independent geometry with faceted mineral clusters.
// No transparent windows, glowing lights, fake moving seams, or photos.
import{pack as s1}from'./roadnft-s1.js?v=3';import{lin,STRIDE}from'./mesh.js?v=5';import{K}from'./car.js?v=7';
import{clubTools}from'./roadclub.js?v=5';
import{mix,unit,smooth}from'./road100-trim.js?v=1';
const TM='designer-hpj32',RD='designer-hpj28';
const stock=s1.shapes['nft-hlp61'];
// Rise into the leading blade, with a shallow undertray between the axles.
const under=d=>.193+.016*(1-smooth(d/.77))+.048*smooth((d-3.49)/.65);
const twinShape={
 hem:(d,o)=>Math.max(o,under(d)),floor:under,
 tail:[[.241,.123],[.296,.072],[.366,.043],[.452,.023],[.544,.012],[.629,.005],[.755,0]],
 nose:[[.20,.07],[.244,.003],[.285,.024],[.327,.082]],
 sideWidth(d,y,{w,t}){
  const waist=smooth((d-1.44)/.39)*(1-smooth((d-3.44)/.54));
  return w-.025*t*t-.058*waist*Math.exp(-(((y-.37)/.13)**2))
   -.074*smooth((.447-y)/.204)+.012*Math.exp(-(((y-.421)/.032)**2));
 },
 eliteCompactLOD:true,elitePrecisionLOD:true,thin:true,fan:24,columns:18,
 body:stock.body.map(([d,y,h,w])=>{
  const shoulder=smooth((d-1.44)/.89)*(1-smooth((d-3.76)/.58));
  return [d,y+.098*shoulder+.044*(1-smooth(d/.56)),h+.112*shoulder+.049*(1-smooth(d/.52)),w*(.56+.44*smooth((d+.45)/1.03))];
 }),
 roof:[[2.30,.798],[2.48,.86],[2.69,.942],[2.89,.986],[3.12,1.012],[3.35,1.022],[3.58,1.016],[3.78,.968],[3.97,.844]],
 bonnet(d,x,p){
  const slot=smooth((d-1.34)/.19)*(1-smooth((d-2.136)/.145))*smooth((Math.abs(x)-.084)/.135);
  return stock.bonnet(d,x,p)-.174*slot;
 }
};
function castBlowers(ctx,kit){
 const {g,dz,twin,hi,close,hero,paint,PAINT,side}=ctx,{box,rod}=clubTools(kit).shop(ctx);
 twin(()=>{
  const bank=(x,rows)=>g.loft(rows.map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e:4})),{seg:hero?22:close?14:hi?9:6,sub:1,c:paint,m:PAINT});
  bank(.515,[[1.415,.26,.36,.584],[1.52,.34,.36,.654],[1.978,.34,.36,.67],[2.09,.295,.42,.64]]);
  bank(.788,[[1.53,.091,.414,.57],[1.61,.154,.407,.68],[1.96,.154,.407,.716],[2.042,.102,.426,.642]]);
  bank(.521,[[1.514,.112,.57,.719],[1.571,.154,.57,.791],[1.951,.154,.59,.788],[2.003,.105,.6,.705]]);
  for(const dir of [-1,1]){
   const x=.521+dir*.176;
   bank(x,[[1.52,.054,.55,.714],[1.586,.082,.56,.755],[1.928,.082,.56,.748],[1.997,.052,.576,.712]]);
   if(hi)for(let j=0;j<4;j++)box(x,.752,1.62+.088*j,.105,.042,.041,paint,PAINT);
  }
  if(hi){
   for(let j=0;j<4;j++){
    const d=1.606+.102*j;
    rod([[.56,.789,d],[.644,.834,d],[.709,.825,d],[.77,.757,d],[.792,.69,d]],.029,paint,PAINT,close?9:5);
   }
   box(.515,.818,1.785,.185,.091,.31,paint,PAINT);
   for(let j=-1;j<=1;j++)box(.515+.054*j,.867,1.782,.024,.023,.243,paint,PAINT);
  }
  const spear=[[1.68,.008,-.022],[1.74,.031,.004],[1.94,.037,.013],[2.43,.037,.016],[2.77,.035,.012],[2.94,.026,.005],[3.08,.007,-.018]];
  kit.grid(g,spear.map(([d,r,l])=>kit.range(hi?8:4,u=>{
   const a=Math.PI*u;
   return side(d,.424-r*Math.cos(a),l+r*Math.sin(a));
  })),paint,PAINT,true);
 });
}
const entries={
 [TM]:{base:'nft-hlp61',color:'#e2d0cf',inner:'#ac807a',facet:['#a77c76','#bf918a','#d6aaa2','#ead0c7','#f0d9d2'],shape:twinShape,patches:[
  {face:'top',d:.682,x:-.183,du:.448,dv:.31,depth:.146,seed:13},
  {face:'top',d:1.145,x:-.446,du:.327,dv:.143,depth:.097,seed:23},
  {face:'top',d:2.45,x:.642,du:.231,dv:.17,depth:.085,seed:37},
  {face:'top',d:4.395,x:.096,du:.255,dv:.232,depth:.075,seed:61},
  {face:'side',d:2.89,y:.644,du:.428,dv:.117,depth:.091,seed:79,sign:1}]},
 [RD]:{base:'nft-hlp62',color:'#c7dde1',inner:'#80a7b3',facet:['#6c9ba9','#87b2bd','#abcbd3','#c4dfe1','#e4eef0'],shape:{eliteCompactLOD:true,thin:true,fan:22,columns:16},patches:[
  {face:'top',d:1.57,x:-.39,du:.24,dv:.17,depth:.078,seed:11},
  {face:'side',d:1.45,y:.67,du:.33,dv:.17,depth:.089,seed:29,sign:1},
  {face:'side',d:1.44,y:.68,du:.25,dv:.15,depth:.076,seed:33,sign:-1},
  {face:'roof',d:3.00,x:-.29,du:.18,dv:.12,depth:.070,seed:43},
  {face:'top',d:4.36,x:.43,du:.24,dv:.17,depth:.084,seed:57},
  {face:'side',d:4.30,y:.88,du:.19,dv:.10,depth:.055,seed:71,sign:1}]}
};
const rand=(a,b=0)=>{let v=Math.sin(a*127.1+b*311.7)*43758.5453;return v-Math.floor(v);};
const norm=v=>{let r=Math.hypot(...v)||1;return v.map(x=>x/r);};
const sub=(a,b)=>a.map((x,i)=>x-b[i]),add=(a,b)=>a.map((x,i)=>x+b[i]),scale=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
function triangle(g,a,b,c,col,mat){const n=norm(cross(sub(b,a),sub(c,a)));if(n.every(x=>x===0))return;g.tri(g.add(a,n,col,mat),g.add(b,n,col,mat),g.add(c,n,col,mat));}
function erode(ctx,kit,e,p){
 const {g,G,S,dz,bonnet,side,screen,hero,close,hi,far,paint}=ctx,{grid,range,C}=kit;
 const skin=ctx.paint,dark=lin(e.inner).map((q,j)=>Math.max(.02,Math.min(1,q+skin[j]-lin(e.color)[j]))),colors=e.facet.map(lin),mat=C(.63,.025,.20),mineral=C(.58,.06,.32),sign=p.sign||1;
 const v0=p.face==='side'?p.y:p.x,RR=a=>1+.14*Math.sin(a*3+p.seed)+.095*Math.cos(a*7+p.seed*.73)+.04*Math.sin(a*11-p.seed*.3)+.035*Math.cos(a*17+p.seed);
 // Roof surface parameterization uses the donor's real curved central roof.
 const at=(d,v,l=0)=>{
  if(p.face==='side'){const q=side(d,v,l);return[q[0]*sign,q[1],q[2]];}
  if(p.face==='roof'&&screen){const w=S.cabin.roof||.60,u=unit((d-S.cabin.b)/(S.cabin.c-S.cabin.b)),q=screen(1,u,Math.min(.97,Math.abs(v)/w));return[q[0]*Math.sign(v),q[1]+l,q[2]];}
  return bonnet(d,v,l);
 };
 const radial=(d,v)=>{let x=(d-p.d)/p.du,y=(v-v0)/p.dv,a=Math.atan2(y,x);return Math.hypot(x,y)/RR(a);};
 const radialPoint=(a,r,l)=>at(p.d+p.du*r*RR(a)*Math.cos(a),v0+p.dv*r*RR(a)*Math.sin(a),l);
 // Remove only local shell triangles from the actual physical casting, with a
 // wider hand-shaped rim covering the irregular original tessellation.
 // Far LOD uses a dark shallow relief rather than perforating large triangles.
 if(close){const kept=[];for(let i=0;i<g.i.length;i+=3){const t=g.i.slice(i,i+3).map(k=>k*STRIDE),q=t.map(k=>[g.v[k],g.v[k+1],g.v[k+2]-G.z0]),m=q.reduce((s,a)=>s.map((x,j)=>x+a[j]/3),[0,0,0]),[x,y,d]=m,v=p.face==='side'?y:x;
   if(t.some(k=>g.v[k+16]!==0)||radial(d,v)>.99||q.some(z=>radial(z[2],p.face==='side'?z[1]:z[0])>1.37)){kept.push(...g.i.slice(i,i+3));continue;}
   const h=at(d,v),outer=p.face==='side'?Math.abs(x-h[0])<.11:Math.abs(y-h[1])<.11;
   if(!outer||p.face==='side'&&Math.sign(x)!==sign){kept.push(...g.i.slice(i,i+3));continue;}
 }g.i=kept;}
 const n=hero?38:close?20:hi?15:10,depth=close?p.depth:hi?.016:.008,lip=close?.008:.015;
 const colorWall=skin.map((x,j)=>mix(x,dark[j],.65)),floor=dark.map((x,j)=>mix(x,skin[j],.33));
 grid(g,range(n,u=>{let a=u*Math.PI*2;return[radialPoint(a,1.20,lip),radialPoint(a,1.01,lip*.65)];}),skin,mat,false);
 grid(g,range(n,u=>{let a=u*Math.PI*2;return[radialPoint(a,1.01,lip*.65),radialPoint(a,.84,-depth*.35),radialPoint(a,.69,-depth*.78)];}),colorWall,mat,false);
 grid(g,range(n,u=>{let a=u*Math.PI*2;return[radialPoint(a,.69,-depth*.78),radialPoint(a,.46,-depth*.92),radialPoint(a,.002,-depth)];}),floor,mat,false);
 // Unequal faceted crystal prisms. Each has three rings of faceted vertices
 // and a pitched termination; no flat sprite, texture or floating shard.
 const normal=p.face==='side'?[sign,0,0]:[0,1,0],U=[0,0,1],V=p.face==='side'?[0,1,0]:[1,0,0];
 const count=e===entries[TM]&&hero?28:hero?20:close?6:hi?4:2;
 for(let j=0;j<count;j++){
  const a=rand(j,p.seed)*Math.PI*2,r=.54*Math.sqrt(rand(j,p.seed+2)),d=p.d+p.du*r*Math.cos(a),v=v0+p.dv*r*Math.sin(a);
  const base=at(d,v,-depth*.88),A=rand(j,p.seed+4)*Math.PI*2,du=add(scale(U,Math.cos(A)),scale(V,Math.sin(A))),dv=add(scale(U,-Math.sin(A)),scale(V,Math.cos(A))),w=(e===entries[TM]&&j%5===0?.083:.020)+.040*rand(j,p.seed+6),h=close?Math.min(depth*.90+.012,depth*.74+.026*rand(j,p.seed+7)):.019+.012*rand(j,p.seed+7),tilt=scale(du,(rand(j,p.seed+9)-.5)*w),q=5+(j%2),rings=[];
  for(const [yy,rr]of[[0,.76],[h*.72,1],[h,.72]])rings.push(Array.from({length:q},(_,i)=>{const t=i*Math.PI*2/q;return add(add(add(base,scale(normal,yy)),scale(tilt,yy/h)),add(scale(du,rr*w*Math.cos(t)),scale(dv,rr*w*Math.sin(t))));}));
  const apex=add(add(base,scale(normal,h+.007)),tilt);
  for(let i=0;i<q;i++){const k=(i+1)%q;for(let z=0;z<2;z++){let c=colors[(i+j+z)%colors.length];triangle(g,rings[z][i],rings[z][k],rings[z+1][k],c,mineral);triangle(g,rings[z][i],rings[z+1][k],rings[z+1][i],c,mineral);}triangle(g,rings[2][i],rings[2][k],apex,colors[(i+j+2)%colors.length],mineral);}
 }
}
export const pack={shapes:Object.fromEntries(Object.entries(entries).map(([k,e])=>[k,{...s1.shapes[e.base],...e.shape,cabin:{...s1.shapes[e.base].cabin,solo:true}}])),
 wheels:Object.fromEntries(Object.entries(entries).map(([k,e])=>[k,{...s1.wheels[e.base],count:5,width:.033,tone:e.color,cap:e.color,wall:undefined,matt:true,polished:false,...(k===TM?{count:6,holes:[.139,.055,1.13],dish:.028,lip:.017,capRadius:.044}:null)}])),
 features:kit=>{const f=s1.features(kit);return Object.fromEntries(Object.entries(entries).map(([key,e])=>[key,ctx=>{
  // Alias only the donor feature branch independent of player state.
  if(key===TM)castBlowers(ctx,kit);
  else{const orig=ctx.spec;ctx.spec={...orig,key:e.base};try{f[e.base](ctx);}finally{ctx.spec=orig;}}
  const{g}=ctx,skin=ctx.paint,shadow=lin(e.inner).map((q,j)=>Math.max(.02,Math.min(1,q+skin[j]-lin(e.color)[j]))),metal=kit.METAL;
  // The Silkstone casting makes its glazing and lamp bowls solid pastel,
  // and even its rubber tires are pale; retain actual wheel animation flags.
  // No hidden conventional steering pivot or fake light material survives.
  const kept=[];for(let k=0;k<g.i.length;k+=3){let ix=g.i.slice(k,k+3);if(ix.every(j=>g.v[j*STRIDE+16]===3))continue;kept.push(...ix);}g.i=kept;
  for(let k=0;k<g.v.length;k+=STRIDE){const v=g.v,flag=v[k+16],kind=v[k+9];let avg=(v[k+6]+v[k+7]+v[k+8])/3;
   // The shaded base of each perforation is recessed behind the rotating web.
   const well=key===TM&&flag>0&&flag<3&&kind===K.DISC;
   const factor=well?0:kind===K.RUBBER?.92:kind===K.GLASS?.97:avg<.04?.89:kind===K.METAL?.96:1;
   for(let j=0;j<3;j++)v[k+6+j]=well?.28*shadow[j]:mix(shadow[j],skin[j],factor);
   if(flag===3){v[k+16]=0;v[k+13]=v[k+14]=v[k+15]=0;}
   if(kind===K.RUBBER){v[k+10]=.78;v[k+11]=0;v[k+12]=.04;continue;}
   if(kind===K.METAL&&(v[k+1]<.27||flag>0&&flag<3)){v[k+10]=.56;v[k+11]=.17;v[k+12]=.16;continue;}
   v[k+9]=K.COLOR;v[k+10]=.57;v[k+11]=.025;v[k+12]=.27;
  }
  // Fine recessed molded canopy borders visible in the original Silkstone
  // specimen. Opaque sculpture, not a real transparent windshield.
  if(key===TM&&ctx.close&&ctx.screen){
   // Continuous chevron around the solid canopy, curling back in at the tips.
   const points=[[2.38,0],[2.42,.27],[2.54,.66],[2.66,.87],[2.79,.91],[3.12,.93],[3.38,.92],[3.51,.88],[3.54,.82],[3.49,.76],[3.24,.71],[3.12,.66],[3.04,.54],[2.94,.23],[2.90,0]];
   const arc=[];
   for(let i=1;i<points.length;i++){
    const [a,x]=points[i-1],[b,y]=points[i];
    for(let j=0;j<4;j++){
     const d=mix(a,b,j/4),k=d<2.77?0:d<3.18?1:2;
     const t=(d-[2.18,2.77,3.18][k])/[.59,.41,.76][k];
     const [u,h,z]=ctx.screen(k,t,mix(x,y,j/4));
     arc.push([u,h+.003,z]);
    }
   }
   const q=ctx.screen(1,(2.90-2.77)/.41,0);
   const loop=[...arc,[0,q[1]+.003,q[2]],...arc.slice().reverse().map(([x,y,z])=>[-x,y,z])];
   g.tube(loop,.010,.009,{sides:ctx.hero?6:4,c:shadow.map(x=>x*.53),m:kit.C(.58,.03,.25)});
  }
  // Both physical editions have a small bare die-cast chassis beneath
  // their Silkstone upper shell, even at the coarsest level.
  g.box(0,key===TM?.204:.249,ctx.dz(ctx.G.L*.51),key===TM?.94:1.04,.028,ctx.G.L*.63,skin,kit.METAL);
  let maxX=0;for(let k=0;k<g.v.length;k+=STRIDE)maxX=Math.max(maxX,Math.abs(g.v[k]));const start=g.n;
  for(const p of e.patches)erode(ctx,kit,e,p);
  for(let k=start*STRIDE;k<g.v.length;k+=STRIDE)g.v[k]=Math.max(-maxX,Math.min(maxX,g.v[k]));
 }]))},openers:()=>({})};
