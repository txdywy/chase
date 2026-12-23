// Hot Wheels id physical-casting hardware. Opt-in only, from exact SKU photos:
// regular ID5 wheels (white/chrome disk, five swept recessed spokes + outer pockets),
// and the clear NFC inlay on the underside. Not a digital race chip; no I/O.
// OTD Viper wheel + underside photos:
// https://orangetrackdiecast.com/2019/07/15/hot-wheels-id-speed-demons-srt-viper-gts-r/
// Mattel's regular / off-road announcement:
// https://community.creations.mattel.com/news/hot-wheels/public-news-stories/hot-wheels%E2%84%A2-id-a-new-dimension-for-your-collection-r925/
// IDP7 is a different seven-spoke 2022 wheel; Mainline chase uses ordinary mainline
// wheels, so neither calls this regular-ID5 overlay by default.
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const smooth=t=>{t=clamp(t,0,1);return t*t*(3-2*t);};
const tau=2*Math.PI;
const sector=a=>((a+Math.PI/5)% (tau/5)+tau/5)%(tau/5)-Math.PI/5;
const range=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i/n));

// Existing wheel builder keeps axle centres, tire dimensions, physics, flags and
// blur discs. This dark backing recipe is only to be used WITH the ID5 face
// overlay; without it, use the actual SKU-specific wheel recipe instead.
export function id5WheelRecipe({back='#16171b'}={}){
 return {count:5,width:.026,lip:.021,twist:.24,dish:.024,matt:true,unpolished:true,tone:back,cap:back};
}
// The established shader uses coat[0]<0 for opaque enamel, [0,...] polished
// plated base and tinted lacquer. These are starting shapes, not measured
// physical reflectance; choose by comparing exact release photographs.
export function idCoat(kind='spectraflame'){
 const v={spectraflame:[0,.24,.13,0],chrome:[0,.12,.085,0],zamac:[0,.17,.12,0],metalflake:[.26,.20,.17,0],enamel:[-1,.30,.18,0]}[kind];
 if(!v)throw Error('unknown id finish '+kind);return [...v];
}

// Monoline lettering, in normalized 4x6 glyph coordinates; tiny printing on the
// wheel sidewall intentionally only in close/hero meshes.
const font={
 A:['00404046','0600','0333'],B:['06003041423303','3344453606'],C:['40000646'],
 D:['06003041453606'],E:['40000646','0333'],F:['0040','0006','0333'],G:['400006464333'],
 H:['0006','4046','0343'],I:['2026'],J:['400005063646'],K:['0006','400346'],L:['000646'],
 M:['0600234046'],N:['06004640'],O:['0040460600'],P:['06003041423303'],Q:['0040460600','2446'],
 R:['06003041423303','1346'],S:['400003434606'],T:['0040','2026'],U:['00064640'],V:['002640'],
 W:['0016223640'],X:['0046','4006'],Y:['002240','2226'],Z:['00400646'],
 '0':['0040460600'],'1':['112026'],'2':['004043030646'],'3':['00404606','3336'],
 '4':['000343','4046'],'5':['400003434606'],'6':['400006464303'],'7':['004016'],
 '8':['0040460600','0343'],'9':['464040000343'],
 i:['2226','2021'],d:['043646424004'], ' ':[], '-':['0343'], '&':['0024404606','2440'],
};
function strokeText(g,at,text,col,mat,e,normal,{pen=.07}={}){
 // at(u,v) maps unit u across entire word and unit v down its visual glyph height;
 // each segment rendered as a tiny opaque sliver on the face.
 const chars=[...text],n=chars.length;
 if(!n)return;
 for(let k=0;k<n;k++)for(const s of font[chars[k]]||font[chars[k].toUpperCase()]||[]){
  for(let i=0;i+3<s.length;i+=2){
   const ax=(k+(+s[i])/5)/n,ay=(+s[i+1])/6,
         bx=(k+(+s[i+2])/5)/n,by=(+s[i+3])/6;
   const dx=(bx-ax)*n,dy=by-ay,l=Math.hypot(dx,dy)||1;
   const ox=-dy/l*pen/n,oy=dx/l*pen;
   const q=[at(ax+ox,ay+oy),at(ax-ox,ay-oy),at(bx-ox,by-oy),at(bx+ox,by+oy)];
   // The front/back normal needs the correct GL face winding.
   quad(g,q,col,mat,e,normal);
  }
 }
}
function quad(g,points,col,mat,e,n){
 const ids=points.map(p=>g.add(p,n,col,mat,e));
 const [a,b,c]=points,u=b.map((v,k)=>v-a[k]),v=c.map((w,k)=>w-a[k]),cross=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
 if(cross.reduce((a,v,k)=>a+v*n[k],0)<0)g.quad(ids[0],ids[3],ids[2],ids[1]);else g.quad(...ids);
}
export function idHardware(kit){
 const {C,lin,CHROME,METAL}=kit;
 const opaque=C(.32,.05,.60),black=lin('#111316'),blackM=C(.62,.03,.13),bevel=lin('#222426');
 const lite=lin('#eae5d9');
 function wheelFaces(ctx,{face='#f0f0ea',metal=false,band=null,bandSegments=0,bandDuty=.62,rimColor=null,tireColor=null,series=null,sideText='HWiD SERIES',print='#eeeeeb',rear=null,front=null}={}){
  if(ctx.skipIdHardware)return; // reuse a physical casting with different edition wheels
  const {g,G,spec,hero,close,hi,far}=ctx;
  for(const [track,z,r,w,inch,flag,over] of [[G.trackF,G.zf,G.rF,G.wF,spec.tyres.rimF,2,front],[G.trackR,G.zr,G.rR,G.wR,spec.tyres.rimR,1,rear]])for(const sign of [-1,1]){
   const opt={face,metal,band,bandSegments,bandDuty,rimColor,tireColor,series,sideText,print,...over},rr=inch*.0127,half=w*.5,x=sign*track/2,
       e=[x,r,z,flag+.1],n=[sign,0,0],R=rr*.986;
   if(opt.skip)continue; // one axle can have a different physical wheel family
   const white=lin(opt.face),M=opt.metal?CHROME:opaque;
   // Angle convention starts at 12 o'clock and reads across in the same direction on
   // both outside faces: never simply mirror the letters.
   const at=(a,rad,offset=0)=>[x+sign*(half+.006+offset),r+Math.cos(a)*rad,z+sign*Math.sin(a)*rad];
   // Indexed strips share vertices around the rim. Keep this pack additive:
   // no duplicating each quad (which would exceed close-tier budgets on detailed cars).
   const N=hero?65:close?45:hi?30:far?15:20;
   // Some physical ID5 tyres are dyed translucent plastic rather than black.
   // Re-cover the underlying common tread with a glossy colored solid surface
   // (visual approximation of the photo; no refraction claim). Keep the exact
   // axle/radius, +0.35 mm max anti-z-fighting lift, and integer wheel flag.
   if(opt.tireColor){
    const tread=far?[[rr,-half-.002],[r+.00035,-half+.017],[r+.00035,half-.017],[rr,half+.002]]:
     [[rr,-half-.003],[r-.029,-half-.003],[r-.0035,-half+.016],[r+.00035,half-.027],[r-.0085,half-.008],[r-.0315,half+.0045],[rr+.005,half+.002]];
    g.lathe([x,r,z],tread,{segs:N,c:lin(opt.tireColor),m:C(.22,.025,.84),e:[x,r,z,flag]});
   }
   const strip=(r0,r1,c,m,off=0)=>{
    const ids=range(N,t=>{const a=t*tau;return [g.add(at(a,r0(a)*R,off),n,c,m,e),g.add(at(a,r1(a)*R,off),n,c,m,e)];});
    for(let j=0;j<N;j++)g.quad(ids[j][0],ids[j][1],ids[j+1][1],ids[j+1][0]);
   };
   const fan=(radius,c,m,off=0)=>{
    const mid=g.add(at(0,0,off),n,c,m,e),ids=range(N,t=>g.add(at(t*tau,radius*R,off),n,c,m,e));
    for(let j=0;j<N;j++)g.tri(mid,ids[j],ids[j+1]);
   };
   // Black backing recess. The silver axle button remains at the center; generic
   // alloy detail is covered under the intentional black molded cavities.
   fan(1,black,blackM,-.012);
   // Physical ID5 is not an ordinary five-spoke split alloy. The shallow recess
   // is a swept central black star, and each intervening outer triangle is a
   // second recess. Two connected radial strips leave actual openings in the
   // white face. Taper the star's arms at their ends (wavy, not straight spokes).
   function outline(a){
    // Evaluate the swept star by radial intervals, not a straight radial
    // cosine. At its root, each arm is broad; its centreline rotates outward.
    let star=.29;
    for(let j=0;j<=48;j++){const t=j/48,rad=.29+.50*t,ang=.018+.28*t*t,hw=.090*(1-.42*t)/rad;
     if(Math.abs(sector(a-ang))<hw)star=Math.max(star,rad);}
    // Pockets lie BETWEEN arms; the pocket's narrower corner points inward.
    const v=Math.abs(sector(a-Math.PI/5-.22));
    const open=smooth((.25-v)/.18);
    const lo=.86-.33*open,up=.86+.035*open;
    return [Math.min(.89,star),Math.max(star,lo),Math.max(star,up)];
   }
   strip(a=>outline(a)[0],a=>outline(a)[1],white,M);
   strip(a=>outline(a)[2],()=>1.005,white,M);
   // Small central axle button. The dark hub surround remains recessed.
   fan(.085,lin('#c6c5bc'),METAL,.004);
   if(opt.rimColor)strip(()=>.942,()=>1.005,lin(opt.rimColor),M,.002);
   if(hero)strip(a=>outline(a)[0],a=>outline(a)[0]+.008,bevel,blackM,.001);
   // Optional thin colored sidewall stripe appears outside the molded disk.
   // Keep the text/stripe inside tire bounds even on modern low-profile tyres.
   const wall=r-rr;
   if(opt.band&&wall>.035){
    const bandCol=lin(opt.band),center=rr+wall*.40,rad0=center-wall*.08,rad1=center+wall*.08;
    if(!opt.bandSegments)strip(()=>rad0/R,()=>rad1/R,bandCol,opaque,.001);
    else{
     const seg=Math.round(clamp(opt.bandSegments,3,32)),duty=clamp(opt.bandDuty,.2,.9),sub=Math.max(2,Math.round(N/seg));
     for(let k=0;k<seg;k++){const a=tau*k/seg,b=a+tau*duty/seg;
      const ids=range(sub,t=>{const p=a+(b-a)*t;return [g.add(at(p,rad0,.001),n,bandCol,opaque,e),g.add(at(p,rad1,.001),n,bandCol,opaque,e)];});
      for(let j=0;j<sub;j++)g.quad(ids[j][0],ids[j][1],ids[j+1][1],ids[j+1][0]);
     }
    }
   }
   if(hero&&wall>.035){
    const col=lin(opt.print),radius=rr+wall*.66,h=Math.min(wall*.26,.024);
    for(const [label,center] of [[opt.series,0],[opt.sideText,Math.PI]]){
     if(!label)continue;const chars=String(label).slice(0,22);
     const arc=Math.min(1.38,chars.length*h*.95/radius);
     strokeText(g,(u,v)=>at(center-(u-.5)*arc,radius+(0.5-v)*h,.003),chars,col,opaque,e,n);
    }
   }
  }
 }
 // A shallow central polycarbonate inlay. Existing floor is opaque geometry;
 // represent the visible translucent substrate with neutral glossy layers,
 // coil traces and a restrained label. Never create another buried wheel/axle.
 // Per-model center in longitudinal metres from front bumper, span/width in
 // metres, measured from exact view when available. Omit if unknown.
 function underside(ctx,{center=null,length=null,width=null,caseColor='#9d9e9f',label='HOT WHEELS iD',evidence=null,verifiedBottom=false}={}){
  if(ctx.skipIdHardware)return; // the donor's NFC inlay is not an edition guarantee
  const {g,G,S,dz,close,hi,far}=ctx;
  if(!hi||far||center==null||!evidence||!verifiedBottom)return; // exact underside photograph required
  if(typeof evidence!=='string'||!/^https:\/\//.test(evidence))throw Error('chip inlay needs physical photo source');
  const d0=G.S.front,d1=d0+G.WB,
    l=clamp(length??G.WB*.56,.30,Math.max(.31,G.WB*.78)),wid=clamp(width??G.W*.54,.18,.98);
  const pos=clamp(center,d0+l/2+.03,d1-l/2-.03),a=pos-l/2,b=pos+l/2,x=wid*.5,n=[0,-1,0],e=[0,0,0,0];
  const at=(u,d,depth)=>[u,Math.max(.003,(S.floor?S.floor(d):S.sill-.009)-depth),dz(d)];
  const plate=(x0,x1,d0,d1,col,depth,mat=opaque)=>{
   quad(g,[at(x0,d0,depth),at(x1,d0,depth),at(x1,d1,depth),at(x0,d1,depth)],col,mat,e,n);
  };
  plate(-x,x,a,b,lin('#393d42'),.004);
  plate(-x*.93,x*.93,a+l*.032,b-l*.032,lin(caseColor),.007,C(.29,.10,.62));
  plate(-x*.76,x*.76,a+l*.12,b-l*.14,lin('#d2d0c4'),.009,C(.38,.12,.45));
  // Concentric rounded rectangular traces in the visible NFC foil. This is a
  // stylized physical detail, not functional NFC. No fabricated serial number.
  const c=lin('#bcbfc2'),gap=Math.min(x,l)*.067,widTrace=Math.max(.0025,gap*.27),p0=(a+b)/2;
  const rounded=(xx,dd,rad,phi)=>[xx+rad*Math.cos(phi),dd+rad*Math.sin(phi)];
  for(let j=0;j<(close?7:4);j++){
   const xx=x*.66-j*gap,zz=l*.32-j*gap,rr=Math.min(xx,zz)*.25;
   if(xx<.05||zz<.06)break;
   const P=[];
   for(let k=0;k<4;k++){
    const sx=k===0||k===3?1:-1,sz=k<2?1:-1;
    const base=Math.PI*.5*k;
    for(let i=0;i<=(close?4:2);i++){
     const t=base+(Math.PI*.5)*i/(close?4:2);
     P.push(rounded(sx*(xx-rr),p0+sz*(zz-rr),rr,t));
    }
   }
   for(let i=0;i<P.length;i++){
    const p=P[i],q=P[(i+1)%P.length],du=q[0]-p[0],dv=q[1]-p[1],len=Math.hypot(du,dv)||1,
      ox=-dv/len*widTrace/2,oz=du/len*widTrace/2;
    quad(g,[at(p[0]-ox,p[1]-oz,.012),at(p[0]+ox,p[1]+oz,.012),at(q[0]+ox,q[1]+oz,.012),at(q[0]-ox,q[1]-oz,.012)],c,METAL,e,n);
   }
  }
  // Exposed square die to one corner and printed brand. If a chassis has no
  // readable marking use label:null; do not invent a unique vehicle serial.
  plate(x*.49,x*.68,b-l*.24,b-l*.14,lin('#232528'),.014,blackM);
  if(close&&label)strokeText(g,(u,v)=>at((u-.5)*wid*.76,pos+(v-.5)*l*.17,.016),String(label).slice(0,22),black,blackM,e,n,{pen:.10});
 }
 // Use in pack.features(kit): const id=idHardware(kit); feature(ctx) {
 //   ...bespoke physical body detail...; id.wheelFaces(ctx,{series:'SPEED DEMONS',face:'#eeeeea',band:'#1d50b6'});
 //   id.underside(ctx,{center:...,length:...,width:...,evidence:'https://...'}); }
 return {wheelFaces,underside};
}
