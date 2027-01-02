// 1970 Hong Kong original Heavyweights long frame. The wedge-shaped cab
// and chassis are the same period casting family as road12d.js; both
// physical plastic load shapes are independently reconstructed here.
// Dump Truck 6453: molded yellow tipped bed and independently opening gate.
// Cement Mixer 6452: brown snap-on cradle, real rotating yellow drum
// with original Hot Wheels Cement Co. sticker and open rear nozzle.
import{SHAPES12D,WHEELS12D,features12d}from'./road12d.js?v=3';
import{clubTools}from'./roadclub.js?v=5';import{parts26}from'./road26f.js?v=4';
import{STRIDE,lin}from'./mesh.js?v=5';import{K}from'./car.js?v=7';
const DUMP='vintage-6453-hk-green',MIXER='vintage-6452-hk-copper',S=SHAPES12D.dumper;
const Y=lin('#f4ca1b'),YD=lin('#c49312'),MIX_Y=lin('#f4b72a'),MIX_D=lin('#be8818'),BROWN=lin('#6d422a'),BROWN_D=lin('#513322'),ZINC=lin('#c3c4bb'),GZ=lin('#72b5c5'),CAB=lin('#ddd5ba'),CAB_D=lin('#b8b19b'),INK=lin('#2b2219'),RED=lin('#cb3d24');
const mix=(a,b,t)=>a+(b-a)*t,unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t));
const W={...WHEELS12D.dumper,count:5,twist:0,width:.040,lip:.026,dish:.027,bright:true,polished:true,hub:true,taper:[.62,.95,1.45,2.04],cap:'#d6d8d0',tone:'#c3c6bc'};
const shape={...S,eliteCompactLOD:true,trimming:['#ddd5ba','#b8b19b',true]};
const mark=(ctx,start,id,x,y,d)=>{if(ctx.hero)for(let j=start;j<ctx.g.n;j++){const k=j*STRIDE;ctx.g.v[k+13]=x;ctx.g.v[k+14]=y;ctx.g.v[k+15]=ctx.dz(d);ctx.g.v[k+16]=id;}};
const foot=1.255,rim=2.270,lip=2.348,bedPin=[1.225,6.20],tail=y=>mix(6.390,6.640,unit((y-foot)/(rim-foot))),head=y=>mix(1.925,1.740,unit((y-foot)/(rim-foot))),half=y=>mix(.915,1.025,unit((y-foot)/(rim-foot)));
function dumper(kit,ctx,k){const{g,G,hero,close,hi,dz}=ctx,{face,crate,form,rod,drum,z,K:steps,pick}=k,M=kit.METAL,mat=kit.C(.42,.025,.35),shade=kit.C(.57,.02,.24),U=[0,1,0],D=[0,-1,0],F=[0,0,-1],B=[0,0,1];
 // The brown snap-in base remains stationary on the actual long cast
 // chassis. Large square rear plastic skirt, axle cutout, shallow locating
 // tray. This differs materially from the newer RLC red frame.
 crate([-.96,.96,1.12,1.235,1.70,6.32],BROWN,mat,.028);
 crate([-.83,.83,.98,1.25,5.63,6.38],BROWN,mat,.022);
 for(const s of[-1,1]){const a=s>0?.90:-1.016,b=s>0?1.016:-.90;crate([a,b,.635,1.22,5.46,6.33],BROWN,mat,.016);
  crate([s>0?.58:-.80,s>0?.80:-.58,1.235,1.277,1.90,5.85],BROWN_D,shade,.018);}
 rod([[-.64,bedPin[0],bedPin[1]],[.64,bedPin[0],bedPin[1]]],.041,BROWN_D,mat,pick(14,9,6,4));
 if(hi)drum([0,1.238,2.45],'y',[[.082,0],[.083,.006],[.050,.010],[.049,-.003]],BROWN_D,shade,pick(18,12,7,5));
 const start=g.n,rows=[foot,foot+.04,1.72,rim-.045,rim],T=.048;
 // Hollow tapered yellow plastic bucket. Broad vertical pressed ribs are
 // actual 3D surfaces; smooth interior and continuous bottom, no fake cap.
 for(const s of[-1,1]){
  const side=(d,y,q=0)=>z([s*(half(y)+q),y,d]);
  face(rows.map(y=>steps(pick(36,20,12,6),head(y),tail(y)).map(d=>side(d,y))),Y,mat,[s,0,0]);
  face(rows.map(y=>steps(pick(30,18,10,5),head(y)+T,tail(y)-T).map(d=>side(d,y+(.008*(y<1.3)), -T))),Y,mat,[-s,0,0]);
  // closed front wall joins the two sidewalls and bottom.
  face(rows.map(y=>steps(pick(16,10,6,3),0,1).map(t=>z([s*half(y)*t,y,head(y)]))),Y,mat,F);
  face(rows.map(y=>steps(pick(16,10,6,3),0,1).map(t=>z([s*(half(y)-T)*t,y,head(y)+T]))),Y,mat,B);
  if(hi)for(let i=0;i<18;i++){const t=(i+.5)/18,at=(y,x,o)=>{const d=mix(head(y)+.13,tail(y)-.13,t);return side(d+x,y,o);};
   face([foot+.035,1.60,rim-.035].map(y=>[at(y,-.048,.001),at(y,-.027,.022),at(y,.027,.022),at(y,.048,.001)]),Y,mat,[s,0,0]);}
  // original smooth rounded lip and flat top above the glass cab
  face(steps(pick(32,20,12,6),0,1).map(t=>[[half(rim)-T,rim-.008],[half(rim)+.026,rim+.012],[half(rim)+.028,lip-.015],[half(rim)+.007,lip]].map(([x,y])=>z([s*x,y,mix(head(rim)-.030,tail(rim)+.015,t)]))),Y,mat,[s,1,0]);
  // Real thick, rounded injection-molded cab-over extension. It shares
  // the bucket's pivot and its top/underside/front/edge form a closed shell.
  const fd0=head(rim)-.91,fd1=head(rim)+.018,fw=d=>mix(.965,1.04,smooth((d-fd0)/.91))-.055*(1-smooth((d-fd0)/.12)),flap=(d,t,b=0)=>z([s*fw(d)*t,lip-.022*(1-smooth((d-fd0)/.13))+.010*(1-t*t)-b,d]);
  const dd=steps(pick(20,12,7,4),fd0,fd1),tt=steps(pick(16,10,6,4),0,1);
  face(dd.map(d=>tt.map(t=>flap(d,t))),Y,mat,U);
  face(dd.map(d=>tt.map(t=>flap(d,t,.083))),Y,mat,D);
  face(dd.map(d=>[flap(d,1),flap(d,1,.083)]),Y,mat,[s,0,0]);
  face(tt.map(t=>[flap(fd0,t),flap(fd0,t,.083)]),Y,mat,F);
  face(tt.map(t=>[flap(fd1,t),flap(fd1,t,.083)]),Y,mat,B);
  face(steps(pick(24,14,8,4),head(foot)+T,tail(foot)-T).map(d=>[0,1].map(t=>z([s*(half(foot)-T)*t,foot+.045,d]))),Y,mat,U);
  face(steps(pick(24,14,8,4),head(foot),tail(foot)).map(d=>[0,1].map(t=>z([s*half(foot)*t,foot-.006,d]))),YD,shade,D);
  // The molded rear bottom sill remains attached to the bucket.
  face([[foot-.005,tail(foot)],[foot+.055,tail(foot)+.005]].map(([y,d])=>[0,1].map(t=>z([s*half(foot)*t,y,d]))),Y,mat,B);
 }
 mark(ctx,start,7.5,0,...bedPin);
 // The separately molded original rear gate pivots about its bottom
 // hinge as the bucket raises. Flag 39 applies the gate hinge relative
 // to the moving bucket, keeping the lower edge exactly coincident.
 const gateStart=g.n,gateY=1.28,gateD=6.390;
 const v=(u,t,l=0)=>{const y=mix(gateY,rim-.004,u),x=mix(-1,1,t)*mix(.899,1.009,u),d=mix(gateD,tail(rim)-.014,u);return z([x,y,d+l]);};
 face(steps(pick(18,12,7,4),0,1).map(u=>steps(pick(24,16,9,5),0,1).map(t=>v(u,t,.018))),Y,mat,B);
 face(steps(pick(18,12,7,4),0,1).map(u=>steps(pick(24,16,9,5),0,1).map(t=>v(u,t,-.037))),Y,mat,F);
 for(const u of[0,1])face(steps(pick(24,16,9,5),0,1).map(t=>[v(u,t,.018),v(u,t,-.037)]),Y,mat,u?U:D);
 for(const t of[0,1])face(steps(pick(18,12,7,4),0,1).map(u=>[v(u,t,.018),v(u,t,-.037)]),Y,mat,[t?1:-1,0,0]);
 if(hi)for(let i=0;i<12;i++){const t=(i+.5)/12;face(steps(pick(14,8,5,3),.04,.96).map(u=>[v(u,t-.017,.019),v(u,t-.010,.036),v(u,t+.01,.036),v(u,t+.017,.019)]),Y,mat,B);}
 mark(ctx,gateStart,39.5,0,...bedPin);
}
const axisD=2.49,axisY=1.545,lean=.20,co=Math.cos(lean),si=Math.sin(lean),DRUM=[[0,.0005],[0,.31],[.017,.36],[.062,.443],[.28,.53],[.76,.681],[1.03,.775],[1.14,.796],[1.27,.795],[1.41,.766],[2.30,.583],[2.58,.475],[2.75,.383],[2.83,.336],[3.05,.336],[3.09,.307],[3.09,.248],[2.88,.248]];
function mixer(kit,ctx,k){const{g,G,hero,hi,close,dz}=ctx,{face,crate,form,rod,drum,z,K:steps,pick,letters}=k,mat=kit.C(.42,.025,.36),shade=kit.C(.57,.03,.25),U=[0,1,0],B=[0,0,1],F=[0,0,-1],D=[0,-1,0];
 const at=(d,r,a)=>z([r*Math.sin(a),axisY+d*si+r*Math.cos(a)*co,axisD+d*co-r*Math.cos(a)*si]);
 // Original molded brown frame with simple housing at the cab and large
 // squared end skirts. No fabricated modern hoses, gauges, hydraulic lines.
 // Leave a well under the low part of the tilted barrel. The decal must
 // also clear the side rails when the drum is turned through a full cycle.
 for(const [a,b] of [[1.71,2.44],[4.82,6.31]])
  crate([-.96,.96,1.11,1.265,a,b],BROWN,mat,.025);
 for(const x of [-.80,.80])crate([x-.16,x+.16,1.11,1.265,2.43,4.83],BROWN,mat,.014);
 form(0,[[1.72,1.59,1.25,1.75],[1.75,1.69,1.25,1.80],[2.14,1.69,1.25,1.80],[2.24,1.57,1.25,1.56],[2.44,1.45,1.25,1.43]],BROWN,mat,{e:8,seg:pick(22,14,9,5)});
 for(const s of[-1,1]){const a=s>0?.91:-1.018,b=s>0?1.018:-.91;crate([a,b,.65,1.25,5.50,6.31],BROWN,mat,.018);
  crate([s>0?.71:-.82,s>0?.82:-.71,1.24,1.33,2.05,6.18],BROWN_D,shade,.018);}
 // Fixed front journal meets the centre of the rotating end face.
 const n=pick(64,40,22,12);
 kit.grid(g,[[-.32,.108],[-.18,.108],[-.147,.092],[-.018,.092],[0,.083]].map(
  ([d,r])=>steps(pick(24,16,9,5),0,2*Math.PI).map(a=>at(d,r,a))),BROWN_D,shade,true);
 // Rear cylindrical cradle, directly molded as upper arches and two
 // small columns beneath the tail. It is fixed while the yellow barrel
 // rotates on the actual inclined axis.
 const end=axisD+3.09*co,hy=axisY+3.09*si;
 // The cradle bears on the bottom of the collar, clear of its bore.
 form(0,[[end-.33,1.20,1.24,hy-.49],[end-.30,1.24,1.24,hy-.46],[end+.02,1.24,1.24,hy-.39],[end+.22,1.16,1.24,hy-.39]],BROWN,mat,{e:8,seg:pick(20,12,8,5)});
 const ring=steps(n,0,2*Math.PI),p=(r,a,o)=>at(3.095+o,r,a);
 const collar=[[-.078,.361],[-.078,.389],[-.068,.400],[.060,.400],[.072,.388],[.072,.360],[.060,.349],[-.066,.349],[-.078,.361]];
 const band=(rows,c,m)=>kit.grid(g,rows.map(([o,r])=>ring.map(a=>p(r,a,o))),c,m,true);
 band(collar.slice(0,6),BROWN,mat);
 band(collar.slice(5),BROWN_D,shade);
 // original short integral chute directly below the open rotating mouth.
 const chute=(u,v,o=0)=>{const a=mix(-Math.PI/2,Math.PI/2,v),w=mix(.32,.21,u),d=mix(end+.155,6.25,u);return z([w*Math.sin(a),mix(hy-.20,hy-.46,u)-w*.66*Math.cos(a)+o,d]);};
 face(steps(pick(16,10,6,3),0,1).map(u=>steps(pick(18,12,7,4),0,1).map(v=>chute(u,v))),BROWN,mat,U);
 face(steps(pick(16,10,6,3),0,1).map(u=>steps(pick(18,12,7,4),0,1).map(v=>chute(u,v,-.026))),BROWN_D,shade,D);
 for(const v of[0,1])face(steps(pick(16,10,6,3),0,1).map(u=>[chute(u,v),chute(u,v,-.026)]),BROWN,mat,[v?1:-1,0,0]);
 for(const u of [0,1])face(steps(pick(18,12,7,4),0,1).map(v=>[chute(u,v),chute(u,v,-.026)]),BROWN,mat,u?B:F);
 const start=g.n;
 // Actual single plastic barrel, open-hole factory variant. Smooth
 // continuous curved revolution, separate short neck and dark cavity.
 // Blend the shoulder stations locally and form the raised bead in the
 // same surface. The printed transfer samples this very same radius table.
 const body=hi?DRUM.slice(0,5).concat([[.32,.545],[.339,.558],[.358,.559],[.38,.562]],DRUM.slice(5,14)):DRUM.filter((_,i)=>[0,1,3,5,7,9,11,13].includes(i));
 const skin=body.flatMap(([d,r],i)=>{
  if(!close||d<.75||i===body.length-1)return [[d,r]];
  const [a,x]=body[i-1],[b,y]=body[i+1],w=Math.min(.095,.45*(d-a),.45*(b-d));
  return steps(hero?5:3,0,1).map(t=>[d+w*(2*t-1),r+w*((x-r)/(d-a)*(1-t)**2+(y-r)/(b-d)*t*t)]);
 });
 const turn=(rows,c,m)=>kit.grid(g,rows.map(([d,r])=>ring.map(a=>at(d,r,a))),c,m,true);
 turn([...skin,[3.045,.336],[3.067,.331],[3.085,.317],[3.09,.307],[3.09,.261],[3.082,.251],[3.065,.248]],MIX_Y,mat);
 turn([[3.065,.248],[2.86,.248],[2.77,.264],[2.60,.345],[2.46,.38],[2.39,.31],[2.37,.0005]],MIX_D,shade);
 const radial=d=>{for(let i=1;i<skin.length;i++){const a=skin[i-1],b=skin[i];if(d>=a[0]&&d<=b[0]&&b[0]>a[0])return mix(a[1],b[1],unit((d-a[0])/(b[0]-a[0])));}return .30;};
 // Factory "Hot Wheels Cement Co." clear decal only; text and logo follow
 // the curved barrel, so they turn with the genuine plastic drum.
 if(hi)for(const s of[-1,1]){
  const atDecal=(u,v,l=0)=>{const d=1.04-v,r=radial(d)+.009+l,a=s*Math.PI/2-s*u/r;return at(d,r,a);};
  letters(g,atDecal,'CEMENT CO.',0,0,1.12,.135,INK,mat,{lift:.007,pen:.15,gap:1.13,flip:s<0});
  const logo=[[-.47,-.25,-.20],[-.34,-.28,-.205],[-.22,-.295,-.185],[-.02,-.29,-.178],[.19,-.26,-.18],[.40,-.20,-.185]];
  face(logo.map(([x,lo,hi])=>[atDecal(x,lo,.007),atDecal(x,hi,.007)]),RED,mat,[s,0,0]);letters(g,atDecal,'HOT WHEELS',-.03,-.234,.67,.076,MIX_Y,mat,{lift:.016,pen:.17,gap:1.08,flip:s<0});
 }
 mark(ctx,start,40.5,0,axisY,axisD);
}
function cleanup(ctx,kit){const{g,G,hi,paint}=ctx,out=[];
 // Remove invented modern licence plate and light optics from the club
 // donor cab. Retain painted original shape and real zinc lower cast.
 for(let i=0;i<g.i.length;i+=3){const q=g.i.slice(i,i+3);if(q.every(j=>{const k=j*STRIDE,x=Math.abs(g.v[k]),y=g.v[k+1],d=g.v[k+2]-G.z0,f=g.v[k+16],kind=g.v[k+9];const lens=kind===K.COLOR&&Math.abs(g.v[k+10]-.08)<1e-5&&Math.abs(g.v[k+12]-.9)<1e-5,bright=kind===K.METAL||kind===K.COLOR&&[.78,.78,.79].every((q,j)=>Math.abs(g.v[k+6+j]-q)<1e-5);
 const oldRoundHousing=kind===K.COLOR&&[.78,.78,.79].every((c,j)=>Math.abs(g.v[k+6+j]-c)<1e-5)&&d<.175&&Math.hypot(x-.700,y-.750)>.065&&Math.hypot(x-.700,y-.750)<.113;
 return f===0&&((x<.19&&d>6.34&&y>.725&&y<.875)||(lens&&(d<.7||d>6.15))||oldRoundHousing||(kind===K.LIGHT&&d>6.15)||(d>6.27&&y>.545&&y<1.065&&bright));}))continue;out.push(...q);}g.i=out;
 const map=new Map(),v=[],ix=[];for(const j of g.i){let n=map.get(j);if(n===undefined){n=v.length/STRIDE;map.set(j,n);for(let k=0;k<STRIDE;k++)v.push(g.v[j*STRIDE+k]);}ix.push(n);}g.v=v;g.i=ix;g.n=v.length/STRIDE;
 for(let k=0;k<g.v.length;k+=STRIDE){const d=g.v[k+2]-G.z0,y=g.v[k+1],kind=g.v[k+9],f=g.v[k+16],x=Math.abs(g.v[k]),a=g.v.slice(k+6,k+9);
  if(kind===K.GLASS){for(let j=0;j<3;j++)g.v[k+6+j]=GZ[j];g.v[k+11]=.63;}
  if(kind===K.LIGHT){for(let j=0;j<3;j++)g.v[k+6+j]=INK[j];g.v[k+9]=K.COLOR;g.v[k+10]=.57;g.v[k+11]=.03;g.v[k+12]=.23;}
  if(f===0&&y<1.035&&(kind===K.METAL||kind===K.COLOR&&[.78,.78,.79].every((q,j)=>Math.abs(a[j]-q)<1e-5))){for(let j=0;j<3;j++)g.v[k+6+j]=ZINC[j];g.v[k+9]=K.METAL;g.v[k+10]=.38;g.v[k+11]=.57;g.v[k+12]=.24;}
  // The original molded window perimeter is cast body color, not
  // the donor RLC's separate bright trim.
  if(f===0&&d<1.30&&y>1.215&&y<2.145&&kind===K.COLOR&&[.78,.78,.79].every((q,j)=>Math.abs(a[j]-q)<1e-5)){for(let j=0;j<3;j++)g.v[k+6+j]=paint[j];g.v[k+10]=.23;g.v[k+11]=.045;g.v[k+12]=1;}
  if(f===0&&d<1.65&&x<.90&&y>.77&&y<2.18&&kind===K.COLOR&&[.022,.023,.026].every((q,j)=>Math.abs(a[j]-q)<1e-5)){const c=d>1.02&&x>.13&&x<.72&&y>.875&&y<1.72?CAB:CAB_D;for(let j=0;j<3;j++)g.v[k+6+j]=c[j];}
  if(f===0&&d<1.64&&x<.72&&y>.88&&y<1.25&&kind===K.COLOR&&[.010,.011,.012].every((q,j)=>Math.abs(a[j]-q)<1e-5)){for(let j=0;j<3;j++)g.v[k+6+j]=CAB_D[j];}
  if(f===0&&d<.38&&y>.66&&y<.84&&!paint.every((q,j)=>Math.abs(a[j]-q)<1e-5)&&[K.COLOR,K.METAL].includes(kind)){const c=x<.46?INK:ZINC;for(let j=0;j<3;j++)g.v[k+6+j]=c[j];g.v[k+9]=x<.46?K.COLOR:K.METAL;g.v[k+10]=.42;g.v[k+11]=x<.46?.025:.57;g.v[k+12]=.24;}

 }
 const{hoop}=parts26(kit);if(!hi)for(let j=0;j<2;j++){const r=j?G.rR:G.rF;hoop({...ctx,hi:true},j,[[r-.020,.003],[r-.035,.003]],[.72,.016,.020],kit.enamel,10);}
 // Actual original rear zinc casting protrudes between the brown plastic
 // end blocks. A pair of thin red painted strips replaces the donor's
 // later multiple metal/lens housings and chrome bar.
 g.loft([[6.25,1.36,.56,1.10],[6.34,1.43,.55,1.10],[6.405,1.37,.58,1.085],[6.42,1.28,.61,1.06]].map(([d,w,bot,top])=>({x:0,z:ctx.dz(d),w,bot,top,e:5.5})),{seg:ctx.hero?28:ctx.close?18:hi?10:6,sub:1,c:ZINC,m:kit.METAL});
 for(const s of[-1,1])kit.grid(g,[[s*.56,s*.625],[s*.56,s*.625]].map((x,i)=>x.map(q=>[q,.72+i*.245,ctx.dz(6.424)])),RED,kit.C(.49,.04,.26),s>0);
}
export const pack={shapes:{[DUMP]:shape,[MIXER]:shape},wheels:{[DUMP]:W,[MIXER]:W},features:kit=>Object.fromEntries([DUMP,MIXER].map(key=>[key,ctx=>{const load=key===DUMP?dumper:mixer;features12d(kit,{frame:BROWN,plate:'',load:(c,k)=>load(kit,c,k)}).dumper(ctx);cleanup(ctx,kit);} ])),openers:()=>({[DUMP]:()=>{},[MIXER]:()=>{}})};
