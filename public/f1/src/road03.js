// The coke-bottle coupe of 1971, a club car of 2003, in the form of road12i.js: a plated loop on each side of a split nose, a slatted
// black panel in a raised bonnet, two slots pressed in each door, a roof whose rear posts run out over the deck, a turned-up tail.
// From photographs of the casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=4';
import {shapeD,partsD,bayD} from './roadmopar.js?v=1';
export const SHAPES03={
 charger71:shapeD,
};
export const WHEELS03={
 // five bright spokes that widen to the rim
 charger71:{polished:true,count:5,width:.044,lip:.030,twist:0,dish:.028,taper:[.8,.95,1.15,1.45],caliper:'#1c1d20',cap:'#d9dcdf'},
};

export function features03(kit){
 const {C,METAL,steel,enamel}=kit;
 const {shop}=clubTools(kit),{hoop,tag}=parts26(kit);
 const gloss=C(.16,.05,.89),coal=[.022,.023,.026];
 return {
 charger71(ctx){
  const {G,S,hero,close,hi,far,stern}=ctx,{rod,drum}=shop(ctx),A=S.front,Z=A+G.WB;
  partsD()(ctx,kit);
  if(!far){
   for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.70,r,d],[.70,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.014,.0010],[R-.016,.0030],[R-.018,.0030],[R-.020,.0010]],[.05,.05,.055],enamel);}
  if(hero)tag(ctx,.400,stern(0,.400,.018)[2],1,'SWOOP 71',[.012,.012,.013],[.86,.86,.84],.240,.074);
 },
 };
}

export function openers03(kit,api){
 return {
 // The long lid turns up at the cowl, over a painted bay.
 charger71:bayD(kit,api),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES03,wheels:WHEELS03,features:features03,openers:openers03};
