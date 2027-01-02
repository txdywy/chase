// The compact hardtop of 1968 in drag-strip trim, one of the 2011 Red Line Club releases, in the form of road11.js: flat sides,
// a pale upright roof with a hollowed back window, single round lamps, a big scoop that widens towards the nose. From photographs
// of the casting and its card, and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=4';
import {shapeT,partsT8,bayT8} from './roadmopar.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),mix=(a,b,t)=>a+(b-a)*t;

export const SHAPES11B={
 dart68:shapeT,
};
export const WHEELS11B={
 // five broad spokes in a deep polished dish
 dart68:{polished:true,count:5,width:.0340,lip:.028,twist:0,dish:.030,taper:[1.0,1.05,1.2,1.4],caliper:'#1c1d20',cap:'#3a3c40'},
};

export function features11b(kit){
 const {C,METAL,steel,enamel,grille,seal,tint,grid}=kit;
 const {shop}=clubTools(kit),{hoop,tag}=parts26(kit);
 const gloss=C(.16,.05,.89),deep=[.004,.005,.007],coal=[.022,.023,.026];
 return {
 dart68(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,dz,line,twin,stern}=ctx,{rod,drum}=shop(ctx),shut=tint(paint,.14),A=S.front,Z=A+G.WB;
  partsT8()(ctx,kit);if(far)return;
  twin(()=>{
   // ---- the scoop: narrow at the back, wide and tall at the front, a dark mouth in a thick edge ----
   {const D0=.560,D1=1.240,X=d=>mix(.390,.235,unit((d-D0)/(D1-D0))),H=d=>.088*(1-unit((d-D0-.05)/(D1-D0-.05)))**.8+.008,top=(d,x)=>bonnet(d,x)[1],ds=(close?[0,.02,.06,.15,.3,.45,.6,.75,.9,1]:hi?[0,.06,.3,.6,1]:[0,.5,1]).map(t=>mix(D0,D1,t));
    const sec=close?[[1.10,0],[1.02,.45],[.985,.80],[.95,.95],[.88,1],[.60,1.02],[.30,1.03],[0,1.03]]:[[1.10,0],[.96,.92],[.6,1.02],[0,1.03]];
    grid(g,ds.map(d=>sec.map(([k,h])=>[X(d)*k,top(d,X(d)*k)-.004+(H(d)+.004)*h,dz(d)])),paint,PAINT,true);
    const ring=(k,l)=>sec.map(([x,h])=>[X(D0)*x*(x>1?1:k),top(D0,X(D0)*x)-.004+(H(D0)+.004)*(h?h*k+.0:.12*(1-k)*8),dz(D0+l)]);
    grid(g,[ring(1,0),ring(.90,0),ring(.88,.030)],paint,PAINT,true);grid(g,[ring(.88,.030),sec.map(([x])=>[X(D0)*x*.8,top(D0,0)+.012,dz(D0+.03)])],deep,grille,true);
    if(hi)for(const x of [.080,.170])line((d,v,l)=>{const p=[v*X(d)/X(D0),0,0];return [p[0],top(d,p[0])+H(d)*1.02+l,dz(d)];},[[.62,x],[.90,x],[1.16,x]],.0050,shut,seal,.002);}
  });
  if(!far){
   for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.70,r,d],[.70,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.014,.0010],[R-.016,.0060],[R-.034,.0060],[R-.036,.0010]],[.72,.016,.020],enamel);}
  if(hero)tag(ctx,.510,stern(0,.510,.064)[2],1,'SLAB 68',[.012,.012,.013],[.86,.86,.84],.240,.074);
 },
 };
}

export function openers11b(kit,api){
 return {
 // The long lid turns up at the cowl, over a painted bay.
 dart68:bayT8(kit,api),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES11B,wheels:WHEELS11B,features:features11b,openers:openers11b};
