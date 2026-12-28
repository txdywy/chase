// Original HK 1971 6020 Snorkel: shared short Heavyweights truck casting and separate white bed, red compound articulated lift and original open basket.
import{SHAPES11O,WHEELS11O,features11o}from'./road11o.js?v=2';
import{clubTools}from'./roadclub.js?v=5';import{parts26}from'./road26f.js?v=3';
import{STRIDE,lin}from'./mesh.js?v=5';import{K}from'./car.js?v=7';
const KEY='vintage-6020-hk-green-white',shape=SHAPES11O.ambulance;
const cream=lin('#ede4c6'),white=lin('#eee9d7'),yellow=lin('#ebd54b'),yellowDark=lin('#b37d09'),black=lin('#241f18'),zinc=lin('#c1c3ba'),wire=lin('#d0d1c9'),window=lin('#68b6c7'),red=lin('#e34427'),floor=lin('#d9d2b8');
const mix=(a,b,t)=>a+(b-a)*t,unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t));
const W={...WHEELS11O.ambulance,count:5,twist:0,width:.040,lip:.026,dish:.024,polished:true,bright:true,hub:true,taper:[.62,.95,1.45,2.05],cap:'#d6d7d1',tone:'#c4c6bd'};
const shapes={[KEY]:{...shape,eliteCompactLOD:true,cabin:{...shape.cabin,closed:true,low:shape.cabin.low+.11},trimming:['#e7dfc6','#d1c5a5',true]}};
const mark=(ctx,start,id,x,y,d)=>{if(ctx.hero)for(let i=start;i<ctx.g.n;i++){const k=i*STRIDE;ctx.g.v[k+13]=x;ctx.g.v[k+14]=y;ctx.g.v[k+15]=ctx.dz(d);ctx.g.v[k+16]=id;}};

function snorkelLoad(kit,ctx,k){
 const{g,G,hero,hi,close,dz}=ctx,{face,z,K:steps,pick,form,cup,rod,U,B,F,O,D}=k,{C}=kit,{box}=clubTools(kit).shop(ctx),mat=C(.53,.022,.21),red=lin('#ec4827'),pale=lin('#e9e1c5'),shadow=lin('#bb371f');
 const block=(x0,x1,y0,y1,d0,d1,col=pale,e=9)=>form((x0+x1)/2,[[d0,x1-x0-.018,y0+.012,y1-.012],[d0+.012,x1-x0,y0,y1],[d1-.012,x1-x0,y0,y1],[d1,x1-x0-.018,y0+.012,y1-.012]],col,mat,{e,seg:pick(22,14,9,6)});
 // Fixed white platform has molded toolboxes and vehicle-specific step.
 block(-.89,.89,1.04,1.23,1.55,4.18);
 for(const ss of[-1,1]){
  const x0=ss>0?.34:-.86,x1=ss>0?.86:-.34;
  block(x0,x1,1.20,1.46,1.67,2.28);
  block(x0,x1,1.21,1.40,2.54,3.13);
  block(x0,x1,1.21,1.34,3.35,4.10);
  if(hi)for(let j=0;j<4;j++)block(ss>0?.66:-.85,ss>0?.85:-.66,1.23,1.29,3.43+j*.16,3.48+j*.16);
 }
 // The red first link and fixed rotating bearing are attached at the rear.
 const py=1.36,pd=3.68,hy=1.51,hd=1.96,ey=1.59,ed=3.66;
 block(-.30,.30,1.22,1.39,3.44,3.91,red);for(const ss of[-1,1]){
  rod([[ss*.24,py,pd],[ss*.35,py,pd]],.052,red,mat,pick(12,9,6,4));cup([ss*.27,py,pd],'x',[[.001,-.035],[.118,-.035],[.141,-.012],[.141,.03],[.105,.052],[.001,.052]],red,mat,pick(20,14,9,6));
 }
 const span=(from,to,width,depth,col)=>{const [d0,y0]=from,[d1,y1]=to,dd=d1-d0,dy=y1-y0,n=Math.hypot(dd,dy),py1=dd/n*depth/2,pd1=-dy/n*depth/2;
  for(const [sx,nrm]of [[-width/2,-1],[width/2,1]])face(steps(pick(18,12,8,4),0,1).map(t=>[-1,1].map(s=>z([sx,mix(y0,y1,t)+s*py1,mix(d0,d1,t)+s*pd1]))),col,mat,[nrm,0,0]);
  for(const side of[-1,1])face(steps(pick(18,12,8,4),0,1).map(t=>[-width/2,width/2].map(x=>z([x,mix(y0,y1,t)+side*py1,mix(d0,d1,t)+side*pd1]))),col,mat,[0,side*dd/n,-side*dy/n]);
 };
 const first=g.n;
 span([pd,py],[2.27,1.44],.42,.24,red);span([2.27,1.44],[hd,hy],.42,.24,red);
 for(const ss of[-1,1]){
  rod([[ss*.222,py+.04,pd-.16],[ss*.222,hy+.04,hd+.15]],.022,shadow,mat,pick(10,7,5,4));
  cup([ss*.225,hy,hd],'x',[[.001,-.034],[.119,-.034],[.145,-.012],[.145,.035],[.101,.05],[.001,.052]],red,mat,pick(20,14,9,6));
 }
 mark(ctx,first,59.5,0,py,pd);
 const second=g.n;
 span([hd,hy],[2.26,1.68],.34,.18,red);span([2.26,1.68],[ed,ey],.34,.18,red);
 for(const ss of[-1,1])rod([[ss*.177,1.60,2.40],[ss*.177,ey+.04,ed-.12]],.021,shadow,mat,pick(9,6,4,4));
 cup([0,ey,ed],'x',[[.001,-.25],[.082,-.25],[.095,-.21],[.095,.21],[.082,.25],[.001,.25]],red,mat,pick(20,14,10,6));
 mark(ctx,second,60.5,0,py,pd);
 // Actual open-frame red basket, with molded perforated floor impression,
 // no translucent or solid side walls. Moves on its independent hinge.
 const basket=g.n,Y0=1.40,Y1=1.95,D0=3.39,D1=4.18,X=.64;
 block(-X,X,Y0,Y0+.07,D0,D1,red);
 for(const x of[-X,X])for(const d of[D0,D1])rod([[x,Y0+.03,d],[x,Y1,d]],.042,red,mat,pick(12,8,5,4));
 for(const y of[Y0+.07,Y1]){
  for(const x of[-X,X])rod([[x,y,D0],[x,y,D1]],.045,red,mat,pick(12,9,6,4));
  for(const d of[D0,D1])rod([[-X,y,d],[X,y,d]],.045,red,mat,pick(12,9,6,4));
 }
 for(const x of[-X,X])rod([[x,Y0+.06,3.78],[x,Y1,3.78]],.038,red,mat,pick(10,7,5,4));
 if(hi)for(let j=0;j<7;j++)rod([[-.55,Y0+.075,D0+.08+j*.09],[.55,Y0+.075,D0+.08+j*.09]],.013,shadow,mat,5);
 mark(ctx,basket,61.5,0,py,pd);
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

export const pack={shapes,wheels:{[KEY]:W},features:kit=>({[KEY]:ctx=>{features11o(kit,{load:(c,k)=>snorkelLoad(kit,c,k),plate:'',tones:{seat:lin('#e7dfc6'),floor:lin('#d1c5a5')}}).ambulance(ctx);cleanup(ctx,kit);}}),openers:()=>({[KEY]:()=>{}})};
