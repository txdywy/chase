// Original 1971 HK Heavyweights Fuel Tanker 6018. Real white injection
// molded tanker, original top filler strip, yellow RACING FUEL decal and
// captive sliding twin black dispensing hoses. Magenta preproduction excluded.
import{SHAPES12D,WHEELS12D,features12d}from'./road12d.js?v=2';
import{clubTools}from'./roadclub.js?v=5';
import{parts26}from'./road26f.js?v=3';
import{STRIDE,lin}from'./mesh.js?v=5';
import{K}from'./car.js?v=7';
const key='vintage-6018-hk-white-racing-fuel',S=SHAPES12D.dumper,
WHITE=lin('#f0ebd8'),ZINC=lin('#c3c4bb'),GZ=lin('#55a6c3'),CAB=lin('#2e3529'),CAB_D=lin('#1d251c'),INK=lin('#222820'),RED=lin('#cf3823'),Y=lin('#e9bd16'),BLUE=lin('#2469a7');
const mix=(a,b,t)=>a+(b-a)*t,unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t));
const wheel={...WHEELS12D.dumper,count:5,twist:0,width:.040,lip:.026,dish:.027,bright:true,polished:true,hub:true,taper:[.62,.95,1.45,2.04],cap:'#d6d8d0',tone:'#c3c6bc'};
const shape={...S,eliteCompactLOD:true,trimming:['#2e3529','#1d251c',true]};
function tank(kit,ctx,k){const{g,G,hero,close,hi,dz}=ctx,{face,crate,form,rod,drum,z,K:steps,pick,letters}=k,mat=kit.C(.43,.035,.33),shade=kit.C(.52,.025,.24),M=kit.METAL,U=[0,1,0],B=[0,0,1],F=[0,0,-1],D=[0,-1,0];
 const d0=1.79,d1=6.31,lo=1.30,hiY=2.30,w=.965,at=(x,y,d)=>z([x,y,d]);
 // Original snap-in white molded load floor and raised deck board.
 crate([-.99,.99,1.10,1.245,1.73,6.52],WHITE,mat,.025);
 for(const s of[-1,1]){const a=s>0?.76:-.98,b=s>0?.98:-.76;crate([a,b,1.23,1.31,1.76,6.46],WHITE,mat,.022);
  for(let j=0;j<5;j++){const d=1.94+j*.83;crate([s>0?.61:-.86,s>0?.86:-.61,1.25,1.44,d,d+.13],WHITE,mat,.018);}
 }
 // White tank cross section with rounded top shoulders, flat lower wall
 // and smooth curved ends. Closed shell is molded around two actual rear ports.
 const sec=[[-.82,1.40],[-.95,1.49],[-.97,1.74],[-.94,1.99],[-.83,2.18],[-.63,2.275],[-.35,2.30],[0,2.31],[.35,2.30],[.63,2.275],[.83,2.18],[.94,1.99],[.97,1.74],[.95,1.49],[.82,1.40]];
 const rows=[d0,d0+.035,d0+.12,...steps(pick(32,19,10,5),d0+.17,d1-.16),d1-.09,d1-.025,d1];
 face(rows.map(d=>sec.map(([x,y])=>{const e=1-.045*(1-smooth((d-d0)/.12))-.035*(1-smooth((d1-d)/.10));return at(x*e,mix(1.80,y,e),d);})),WHITE,mat,[0,1,0]);
 face(rows.map(d=>[-.82,0,.82].map(x=>at(x,1.405,d))),WHITE,mat,D);
 face(sec.map(([x,y])=>[at(0,1.80,d0+.002),at(x*.955,mix(1.80,y,.955),d0)]),WHITE,mat,F);
 const h=1.49,r=.065,px=.47,back=(x,y,l=0)=>at(x,y,d1+.006+l);
 // Rear cap with genuinely open circular dispensing ports, fixed shroud.
 const patch=(x0,x1,y0,y1)=>face(steps(pick(14,9,5,3),x0,x1).map(x=>[back(x,y0),back(x,y1)]),WHITE,mat,B);
 patch(-.81,.81,1.40,h-r);patch(-.92,.92,h+r,2.15);patch(-.66,.66,2.15,2.27);
 patch(-.91,-px-r,h-r,h+r);patch(-px+r,px-r,h-r,h+r);patch(px+r,.91,h-r,h+r);
 for(const s of[-1,1]){
  const x=s*px;for(const sign of[-1,1])face(steps(pick(18,12,7,4),-r,r).map(q=>[back(x+q,h+sign*r),back(x+q,h+sign*Math.sqrt(Math.max(0,r*r-q*q)))]),WHITE,mat,B);
  drum([x,h,d1],'z',[[r+.008,-.015],[r+.006,.013],[r-.008,.017],[r-.009,-.018]],WHITE,mat,pick(24,16,9,6));
 }
 crate([-.25,.25,1.25,1.65,6.28,6.43],WHITE,mat,.018);
 if(hi)for(let j=0;j<10;j++){const x=mix(-.20,.20,j/9);rod([[x,1.30,6.435],[x,1.62,6.435]],.008,WHITE,shade,pick(9,6,4,3));}
 // Original blue printed strip follows the curved top; three round filler
 // caps and fine ridges are actual small molded parts of the white tank.
 const top=(d,x,l=0)=>at(x,2.310-.012*(x/.39)**2+l,d);
 face(steps(pick(36,20,12,6),1.98,6.12).map(d=>steps(pick(12,8,5,3),-.36,.36).map(x=>top(d,x,.002))),BLUE,mat,U);
 if(hi)for(let j=0;j<9;j++){const x=mix(-.32,.32,j/8);g.tube(steps(18,2.00,6.10).map(d=>top(d,x,.010)),.005,.005,{sides:4,c:BLUE,m:mat});}
 for(const d of[2.70,4.06,5.48]){drum([0,2.316,d],'y',[[.18,0],[.18,.023],[.145,.027],[.115,.072],[.075,.081],[.001,.081]],BLUE,mat,pick(24,16,10,6));if(hi)rod([[-.08,2.40,d],[.08,2.40,d]],.016,BLUE,mat,pick(8,6,5,4));}
 // Physical Racing Fuel transfer on each molded side wall.
 for(const s of[-1,1]){const f=(u,y,l=0)=>at(s*(.973+l),y,4.10-s*u);face(steps(pick(32,19,11,6),2.13,6.12).map(d=>[at(s*.975,1.63,d),at(s*.975,1.935,d)]),Y,mat,[s,0,0]);letters(g,f,'RACING FUEL',.53,1.79,2.48,.185,RED,mat,{lift:.010,pen:.22,flip:s>0});
  const logo=[[-1.98,1.78,1.81],[-1.86,1.76,1.845],[-1.65,1.72,1.87],[-1.38,1.73,1.86],[-1.16,1.77,1.83],[-1.11,1.80,1.81]];
  face(logo.map(([x,a,b])=>[f(x,a,.014),f(x,b,.014)]),RED,mat,[s,0,0]);
  letters(g,f,'HOT WHEELS',-1.55,1.799,.66,.074,WHITE,mat,{lift:.020,pen:.16,flip:s>0});}
 // The physical black hoses slide out of their molded holes; both remain
 // engaged in the white tank at full extension. No invented pumping animation.
 for(const s of[-1,1]){const start=g.n,x=s*px;
  rod([[x,h,3.53],[x,h,6.43]],.044,INK,shade,pick(16,10,7,5));
  drum([x,h,6.42],'z',[[.046,-.02],[.058,0],[.058,.036],[.039,.044],[.038,.10],[.027,.134],[.001,.138]],INK,shade,pick(18,12,8,5));
  if(hero)for(let j=start;j<g.n;j++){const i=j*STRIDE;g.v[i+13]=0;g.v[i+14]=0;g.v[i+15]=G.z0;g.v[i+16]=47.5;}
 }
}
function cleanup(ctx,kit){const{g,G,hi,paint}=ctx,out=[];
 // Remove invented modern licence plate and light optics from the club
 // donor cab. Retain painted original shape and real zinc lower cast.
 for(let i=0;i<g.i.length;i+=3){const q=g.i.slice(i,i+3);if(q.every(j=>{const k=j*STRIDE,x=Math.abs(g.v[k]),y=g.v[k+1],d=g.v[k+2]-G.z0,f=g.v[k+16],kind=g.v[k+9];const lens=kind===K.COLOR&&Math.abs(g.v[k+10]-.08)<1e-5&&Math.abs(g.v[k+12]-.9)<1e-5,bright=kind===K.METAL||kind===K.COLOR&&[.78,.78,.79].every((q,j)=>Math.abs(g.v[k+6+j]-q)<1e-5);
 return f===0&&((x<.19&&d>6.34&&y>.725&&y<.875)||(lens&&(d<.7||d>6.15))||(kind===K.LIGHT&&d>6.15)||(d>6.27&&y>.545&&y<1.065&&bright));}))continue;out.push(...q);}g.i=out;
 const map=new Map(),v=[],ix=[];for(const j of g.i){let n=map.get(j);if(n===undefined){n=v.length/STRIDE;map.set(j,n);for(let k=0;k<STRIDE;k++)v.push(g.v[j*STRIDE+k]);}ix.push(n);}g.v=v;g.i=ix;g.n=v.length/STRIDE;
 for(let k=0;k<g.v.length;k+=STRIDE){const d=g.v[k+2]-G.z0,y=g.v[k+1],kind=g.v[k+9],f=g.v[k+16],x=Math.abs(g.v[k]),a=g.v.slice(k+6,k+9);
  if(kind===K.GLASS){for(let j=0;j<3;j++)g.v[k+6+j]=GZ[j];g.v[k+11]=.63;}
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

export const pack={shapes:{[key]:shape},wheels:{[key]:wheel},features:kit=>({[key]:ctx=>{features12d(kit,{frame:WHITE,plate:'',load:(c,k)=>tank(kit,c,k)}).dumper(ctx);cleanup(ctx,kit);}}),openers:()=>({[key]:()=>{}})};
