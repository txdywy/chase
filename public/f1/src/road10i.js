// The Large and In Charger of the 2010 Red Line Club cars: the long coupe of road25d.js on taller tyres, black over spectraflame,
// a blown eight standing through its bonnet, a bright arch over the side glass. From photographs of the casting; no scans,
// third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=3';
import {SHAPES25D,features25d} from './road25d.js?v=2';
import {tower10} from './road10b.js?v=2';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const C0=SHAPES25D.charger,HOLE=[.560,1.300],HALF=.385;
const SEAM=[[1.765,1.040],[1.722,.900],[1.722,.350],[1.752,.316],[3.040,.316],[3.088,.360],[3.096,.780],[3.110,1.060]];

export const SHAPES10I={
 larger:{...C0,
  arches:[[.392,.012,0,1],[.432,.012,0,1]],trimming:['#1c1d20','#111214'],
  cuts:[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]],
  cabin:{...C0.cabin,chrome:false,paint:'#0c0d0f'},
  lid:{start:HOLE[0],end:HOLE[1],half:()=>HALF,open:.42},
  bonnet(d,x,{yc,yh,t,f}){const lid=smooth((d-.10)/.14)*(1-smooth((d-1.34)/.12));return yc+(yh-yc)*f*f+.010*lid*(1-smooth((x-.60)/.06));},
 },
};
export const WHEELS10I={
 // a mesh of fine bright spokes in a deep polished lip
 larger:{count:12,width:.0150,lip:.044,twist:.10,caliper:'#33363a',dish:.040,polished:true,hub:true,taper:[1.2,1.0,.9,1.1],cap:'#c9ccd0'},
};

export function features10i(kit){
 const {C,CHROME,steel,range,enamel}=kit,{shop}=clubTools(kit),{hoop,letters}=parts26(kit),tower=tower10(kit),base=features25d(kit,{blown:true}).charger,chrome=[steel,CHROME];
 const satin=C(.42,.1,.35),coal=[.022,.023,.026];
 return {
 larger(ctx){
  const {g,G,hero,close,hi,far,pane,rail,line,twin,side}=ctx,{rod}=shop(ctx);
  base(ctx);tower({...ctx,close:hero,hi:close,far:far||!hi},{hole:HOLE,half:HALF,K:1.02,up:.850,mid:.930,foot:.56});
  // the bright arch: from the foot of the screen over the glass, down behind it to the belt
  twin(()=>{const F=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.014;
   // (over the glass on the pane, then on the outside of the sail)
   const at=(d,y,l)=>{const q=F(d,y,l),t=unit((d-3.6)/.96),k=unit((y-.96)/.26);return [Math.max(q[0],smooth((d-3.40)/.2)*(mix(mix(.768,.830,t),mix(.671,.786,t),k**.87)+.004)),q[1],q[2]];};
   line(at,[...range(close?14:hi?10:2,t=>{const d=mix(2.20,3.360,t);return [d,T(d)];}),[3.480,T(3.48)-.016],[3.600,1.196],[3.720,1.140],[3.840,1.066],[3.930,.992]].filter((_,i)=>hi||i%2===0),!hi?.020:.0125,...chrome,.008);
  });
  // white letters on the tyres
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.030,.0010],[R-.032,.0050],[R-.036,.0050],[R-.038,.0010]],[.80,.80,.78],enamel);}
  void letters;void hero;void side;
 },
 };
}

export function openers10i(kit,{doors}){
 return {
 // Two long doors (the casting's are fixed).
 larger(ctx,parts){doors(ctx,parts,{seam:SEAM,post:2.160,hinge:[8,.900,.62,1.730],wide:[.450,.900],shelf:.20,top:8.9,tub:{w:.76,y0:.340,d0:1.560,d1:3.260,cushion:.18,ty:.08,rug:[.030,.031,.034]}});},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES10I,wheels:WHEELS10I,features:features10i,openers:openers10i};
