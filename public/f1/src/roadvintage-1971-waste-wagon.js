// 1971 original HK 6192 Waste Wagon. Shared original long Heavyweights truck body, independent orange garbage receptacle with actual top access and one-piece black molded scoop/arms.
import{SHAPES12D,WHEELS12D,features12d}from'./road12d.js?v=2';
import{clubTools}from'./roadclub.js?v=5';
import{parts26}from'./road26f.js?v=3';
import{STRIDE,lin}from'./mesh.js?v=5';
import{K}from'./car.js?v=7';
const key='vintage-6192-hk-light-green',S=SHAPES12D.dumper,
WHITE=lin('#f0ebd8'),ZINC=lin('#c3c4bb'),GZ=lin('#55a6c3'),CAB=lin('#2e3529'),CAB_D=lin('#1d251c'),INK=lin('#222820'),RED=lin('#cf3823'),Y=lin('#e9bd16'),BLUE=lin('#2469a7');
const mix=(a,b,t)=>a+(b-a)*t,unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t));
const wheel={...WHEELS12D.dumper,count:5,twist:0,width:.040,lip:.026,dish:.027,bright:true,polished:true,hub:true,taper:[.62,.95,1.45,2.04],cap:'#d6d8d0',tone:'#c3c6bc'};
const shape={...S,length:7.63,eliteCompactLOD:true,trimming:['#2e3529','#1d251c',true]};
function waste(kit,ctx,k){const{g,G,hero,close,hi,dz}=ctx,{face,crate,form,rod,drum,z,K:steps,pick,letters}=k,mat=kit.C(.43,.035,.33),shade=kit.C(.52,.025,.24),U=[0,1,0],B=[0,0,1],F=[0,0,-1],D=[0,-1,0];
 const orange=lin('#fa9026'),oDark=lin('#ce6f12'),coal=lin('#262626'),decal=lin('#251c0b'),at=(x,y,d)=>z([x,y,d]);
 const d0=1.80,d1=6.46,lo=1.27,px=4.82,py=1.45;
 const interp=rows=>d=>{let i=1;while(i<rows.length-1&&d>rows[i][0])i++;const[a,b]=[rows[i-1],rows[i]];return mix(a[1],b[1],smooth(unit((d-a[0])/(b[0]-a[0]))));};
 const H=interp([[d0,2.24],[2.01,2.31],[2.72,2.33],[3.70,2.33],[4.66,2.31],[5.15,2.26],[5.58,2.14],[5.92,1.91],[6.22,1.62],[d1,1.42]]);
 const W=interp([[d0,.86],[2.08,.96],[3.3,.97],[4.66,.97],[5.58,.965],[6.22,.94],[d1,.89]]);
 crate([-.99,.99,1.08,1.24,1.73,6.50],orange,mat,.025);
 const rows=[...new Set([...steps(pick(46,28,16,9),d0,d1),2.12,2.98,5.2,6.22].map(d=>+d.toFixed(5)))].sort((a,b)=>a-b);
 // Continuous rounded original orange molded container, raised rib and
 // actual rectangular top opening near the forward high portion.
 for(const s of[-1,1]){
  face(rows.map(d=>steps(pick(11,7,4,3),0,1).map(u=>at(s*(W(d)-.055*(1-u)**2-.066*u*u),mix(lo,H(d),u),d))),orange,mat,[s,0,0]);
  for(const [a,b,w]of[[d0,2.12,0],[2.12,2.98,.42],[2.98,d1,0]]){const set=rows.filter(d=>d>=a&&d<=b);face(set.map(d=>steps(pick(8,5,3,2),0,1).map(u=>at(s*mix(W(d)-.066,w,u),H(d)-.045*(1-u)**2,d))),orange,mat,U);}
  if(hi){for(const d of[3.18,3.56,3.95,4.33,4.70,5.05,5.42,5.80])rod([[s*(W(d)-.008),lo+.10,d],[s*(W(d)-.007),Math.min(H(d)-.16,2.14),d]],.023,orange,mat,pick(10,7,5,4));
   rod([[s*.92,1.31,2.00],[s*.95,1.36,2.65],[s*.96,1.51,3.15],[s*.94,1.72,3.62]],.023,orange,mat,pick(12,8,5,4));}
 }
 face([lo,1.55,2.15,2.26].map(y=>[-.87,.87].map(x=>at(x,y,d0))),orange,mat,F);
 face([lo,1.42].map(y=>[-.89,.89].map(x=>at(x,y,d1))),orange,mat,B);
 // Real intake hole inner walls are deeper orange; the top has no bogus
 // triangles across it, and the opening remains visible in overhead view.
 for(const s of[-1,1])face(steps(pick(14,9,5,3),2.12,2.98).map(d=>[1.87,2.32].map(y=>at(s*.42,y,d))),oDark,shade,[-s,0,0]);
 for(const[d,n]of[[2.12,B],[2.98,F]])face([1.87,2.32].map(y=>[-.42,.42].map(x=>at(x,y,d))),oDark,shade,n);
 face(steps(pick(14,9,5,3),2.12,2.98).map(d=>[-.42,.42].map(x=>at(x,1.87,d))),oDark,shade,U);
 // Authentic original black three-line sanitation transfer on both sides.
 for(const s of[-1,1]){
  const f=(x,y,l=0)=>{const d=2.38-s*x,u=unit((y-lo)/(H(d)-lo));return at(s*(W(d)-.055*(1-u)**2-.066*u*u+l),y,d);};
  if(hi){letters(g,f,'DEPT.',.12,1.99,.60,.145,decal,mat,{lift:.012,pen:.18,gap:1.03,flip:s>0});letters(g,f,'OF',.12,1.82,.31,.145,decal,mat,{lift:.012,pen:.18,gap:1.03,flip:s>0});letters(g,f,'SANITATION',.12,1.65,1.05,.135,decal,mat,{lift:.013,pen:.19,gap:1.04,flip:s>0});}
 }
 // Two actual black molded side arms are a rigid assembly with the open
 // rear scoop. Pivot is fixed through the orange body, original flange visible.
 for(const s of[-1,1])drum([s*.965,py,px],'x',[[.001,-.037],[.123,-.037],[.144,-.011],[.144,.024],[.11,.045],[.001,.045]],coal,shade,pick(22,15,9,6));
 const start=g.n;
 for(const s of[-1,1]){
  crate([s>0?.95:-1.05,s>0?1.05:-.95,py-.09,py+.09,px,6.66],coal,shade,.018);
  if(hi)for(let j=0;j<5;j++)crate([s>0?1.044:-1.061,s>0?1.061:-1.044,py-.06,py+.06,px+.15+j*.31,px+.36+j*.31],coal,shade,.012);
 }
 const a=6.47,b=7.58,half=.86,y0=1.18,y1=1.78;
 face(steps(pick(24,16,10,5),a,b).map(d=>[-half,0,half].map(x=>at(x,y0,d))),coal,shade,U);
 face(steps(pick(24,16,10,5),a,b).map(d=>[-half,0,half].map(x=>at(x,y0-.055,d))),coal,shade,D);
 for(const s of[-1,1]){
  for(const x of[s*half,s*(half-.061)])face(steps(pick(22,14,9,5),a,b).map(d=>[y0,y1].map(y=>at(x,y,d))),coal,shade,[x===s*half?s:-s,0,0]);
  face(steps(pick(22,14,9,5),a,b).map(d=>[at(s*half,y1,d),at(s*(half-.06),y1,d)]),coal,shade,U);
 }
 face([y0,y1].map(y=>[-half,half].map(x=>at(x,y,b))),coal,shade,B);
 face([y0,y1].map(y=>[-half,half].map(x=>at(x,y,a))),coal,shade,F);
 if(hi)for(let j=0;j<5;j++){const x=-.68+j*.34;rod([[x,y0+.06,b+.016],[x,y1-.05,b+.016]],.033,coal,shade,pick(9,6,4,4));}
 // Both arms and scoop form one original moving assembly (no fake hinge).
 if(hero)for(let j=start;j<g.n;j++){const i=j*STRIDE;g.v[i+13]=0;g.v[i+14]=py;g.v[i+15]=dz(px);g.v[i+16]=7.5;}
}
function cleanup(ctx,kit){const{g,G,hi,paint}=ctx,out=[];
 // Remove invented modern licence plate and light optics from the club
 // donor cab. Retain painted original shape and real zinc lower cast.
 for(let i=0;i<g.i.length;i+=3){const q=g.i.slice(i,i+3);if(q.every(j=>{const k=j*STRIDE,x=Math.abs(g.v[k]),y=g.v[k+1],d=g.v[k+2]-G.z0,f=g.v[k+16],kind=g.v[k+9];const lens=kind===K.COLOR&&Math.abs(g.v[k+10]-.08)<1e-5&&Math.abs(g.v[k+12]-.9)<1e-5,bright=kind===K.METAL||kind===K.COLOR&&[.78,.78,.79].every((q,j)=>Math.abs(g.v[k+6+j]-q)<1e-5);
 return f===0&&((x<.19&&d>6.34&&y>.725&&y<.875)||(lens&&(d<.7||d>6.15))||(kind===K.LIGHT&&d>6.15)||(d>6.27&&y>.545&&y<1.065&&bright));}))continue;out.push(...q);}g.i=out;
 const map=new Map(),v=[],ix=[];for(const j of g.i){let n=map.get(j);if(n===undefined){n=v.length/STRIDE;map.set(j,n);for(let k=0;k<STRIDE;k++)v.push(g.v[j*STRIDE+k]);}ix.push(n);}g.v=v;g.i=ix;g.n=v.length/STRIDE;
 for(let k=0;k<g.v.length;k+=STRIDE){const d=g.v[k+2]-G.z0,y=g.v[k+1],kind=g.v[k+9],f=g.v[k+16],x=Math.abs(g.v[k]),a=g.v.slice(k+6,k+9);
  if(kind===K.GLASS){for(let j=0;j<3;j++)g.v[k+6+j]=GZ[j];g.v[k+11]=.94;}
  if(kind===K.LIGHT||kind===K.LENS){for(let j=0;j<3;j++)g.v[k+6+j]=INK[j];g.v[k+9]=K.COLOR;g.v[k+10]=.57;g.v[k+11]=.03;g.v[k+12]=.23;}
  if(f===0&&y<1.035&&(kind===K.METAL||kind===K.COLOR&&[.78,.78,.79].every((q,j)=>Math.abs(a[j]-q)<1e-5))){for(let j=0;j<3;j++)g.v[k+6+j]=ZINC[j];g.v[k+9]=K.METAL;g.v[k+10]=.38;g.v[k+11]=.57;g.v[k+12]=.24;}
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

export const pack={shapes:{[key]:shape},wheels:{[key]:wheel},features:kit=>({[key]:ctx=>{features12d(kit,{frame:lin('#f29a2b'),plate:'',load:(c,k)=>waste(kit,c,k)}).dumper(ctx);cleanup(ctx,kit);}}),openers:()=>({[key]:()=>{}})};
