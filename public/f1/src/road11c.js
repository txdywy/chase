// The street racer on the coupe of 1970, a gift car of the 2011 Red Line Club, on the shell of roadchevelle.js: tall on its wheels, a thick
// silver frame round the side window and round each wheel, the throttle box of a blower standing through the bonnet. From
// photographs of the casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=3';
import {shape70,parts70,bay70} from './roadchevelle.js?v=1';
const mix=(a,b,t)=>a+(b-a)*t;
// (the shell of roadchevelle.js) HAT: where the throttle box stands
const HAT=.900;

// ---- the blower's throttle box, which stays with the engine: a copper-coloured case with three round mouths, a scoop's lip ----
// (drawn once the lid has been cut free, where that opens)
const throttle=(ctx,kit)=>{
 const {C,CHROME,steel,grille,range,grid,pair}=kit,{g,dz}=ctx,{drum}=clubTools(kit).shop(ctx),hi=ctx.hi!==false,close=ctx.close!==false,deep=[.004,.005,.007],chrome=[steel,CHROME],brass=[.62,.30,.13],plated=C(.16,.90,.45);
 pair(g,()=>{
   const y0=.850,y1=1.200,w=.112,l=.140; // (the case is one tall panel: what lies close to the lid would rise with it)
    [[y0,.88],[y1-.002,.88],null,[y1-.082,.88],[y1-.076,1.06],[y1-.006,1.06],[y1,1.0]].reduce((a,q)=>(q?a.at(-1).push(q):a.push([]),a),[[]]).forEach(rows=>grid(g,rows.map(([y,k])=>range(hi?10:4,t=>{const a=-Math.PI/2+t*Math.PI;return [w*k*Math.max(0,Math.cos(a))**.35,y,dz(HAT+l*k*Math.sign(Math.sin(a))*Math.abs(Math.sin(a))**.35)];})),brass,plated,true));
    grid(g,[0,1].map(q=>range(hi?10:4,t=>{const a=-Math.PI/2+t*Math.PI;return [w*(1-q)*Math.max(0,Math.cos(a))**.35,y1-.004*q,dz(HAT+l*(1-q)*Math.sign(Math.sin(a))*Math.abs(Math.sin(a))**.35)];})),brass,plated,true);
    if(hi)for(const y of [y1-.096,y1-.112,y1-.128].slice(0,close?3:1))grid(g,[0,1].map(q=>range(10,t=>{const a=-Math.PI/2+t*Math.PI;return [w*.93*Math.max(0,Math.cos(a))**.35,y-q*.012,dz(HAT+l*.93*Math.sign(Math.sin(a))*Math.abs(Math.sin(a))**.35)];})),...chrome,true);
    if(hi)for(const d of [-.080,0,.080])for(const [r,h,c,m] of [[.036,.012,...chrome],[.029,.014,deep,grille]])drum([.052,y1,HAT+d],'y',[[r,-.006],[r,h],[.0005,h+(c===deep?.001:0)]],c,m,close?16:8);
 });
};

export const SHAPES11C={
 ssexpress:{...shape70(.050),seat:2.45,trimming:['#17181b','#24262b']},
};
export const WHEELS11C={
 // six broad spokes in a polished dish
 ssexpress:{polished:true,count:6,width:.0300,lip:.024,twist:0,dish:.024,taper:[1.0,1.1,1.25,1.4],caliper:'#1c1d20',cap:'#d9dcdf'},
};

export function features11c(kit){
 const {C,METAL,steel,enamel,range,grid}=kit;
 const {shop}=clubTools(kit),{hoop,tag}=parts26(kit),body=parts70({bright:true,frame:[[.70,.71,.73],kit.C(.34,.55,.35)]});
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],coal=[.022,.023,.026],silver=[.70,.71,.73],brushed=C(.34,.55,.35);
 return {
 ssexpress(ctx){
  const {g,G,S,hero,close,hi,far,bonnet,side,line,twin,stern}=ctx,{rod,drum}=shop(ctx),A=S.front,Z=A+G.WB;
  body(ctx,kit,{tag});
  twin(()=>{
   // ---- a broad silver band over each wheel, the dark hole in the lid that the box stands in ----
   for(const [h,q] of [[A,.424],[Z,.441]])line(side,range(close?26:hi?14:7,t=>{const a=mix(-1.72,1.72,t);return [h+q*Math.sin(a),(h===A?G.rF+.030:G.rR+.034)+q*Math.cos(a)];}),!hi?.024:.0190,silver,brushed,.007);
   if(!far){const h=(d,x,l)=>{const [a,b,c]=bonnet(d,x);return [a,b+l,c];};grid(g,[1,.0001].map(k=>range(hi?12:5,t=>{const a=-Math.PI/2+t*Math.PI;return h(HAT+.170*k*Math.sign(Math.sin(a))*Math.abs(Math.sin(a))**.5,.140*k*Math.max(0,Math.cos(a))**.5,.004);})),deep,satin,true);}
  });
  if(!hero&&!far)throttle(ctx,kit);
  if(!far){for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.70,r,d],[.70,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.050,.0010],[R-.052,.0060],[R-.070,.0060],[R-.072,.0010]],[.72,.016,.020],enamel);}
  if(hero)tag(ctx,.560,stern(0,.560,.050)[2],1,'XPRS 70',[.012,.012,.013],[.86,.86,.84],.240,.074);
 },
 };
}

export function openers11c(kit,api){
 return {
 // The long lid turns up at the cowl, over a painted bay.
 ssexpress(ctx,parts){bay70(kit,api)(ctx,parts);throttle(ctx,kit);},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES11C,wheels:WHEELS11C,features:features11c,openers:openers11c};
