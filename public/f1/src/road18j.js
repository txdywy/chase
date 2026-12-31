// The muscle coupe of 1969, a collectors' car of 2018, in the form of road08e.js: four round lamps in one dark mouth from wing to wing, a split
// bumper, a long raised middle on the lid with two plated vents at its foot, tall lamps at the corners of a dark tail panel. From
// photographs of the casting and published dimensions; no scans, third-party meshes or badges, and the words on it are invented.
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=4';
import {shape69,parts69,bay69} from './roadchevelle.js?v=2';
const mix=(a,b,t)=>a+(b-a)*t;
// (the shell of roadchevelle.js, a little higher on its wheels than the low casting of 2009)
const UP=.045;

export const SHAPES18J={
 chevelle69:{...shape69(UP),seat:2.58,trimming:['#1d1b1a','#111010']},
};
export const WHEELS18J={
 // five plated spokes with a sunk middle, a polished lip
 chevelle69:{count:5,width:.0300,lip:.030,twist:0,caliper:'#1c1d20',dish:.026,polished:true,hub:true,taper:[1.05,.95,1.05,1.40],cap:'#d9dcdf'},
};

export function features18j(kit){
 const {C,CHROME,METAL,steel,enamel}=kit;
 const {shop}=clubTools(kit),{hoop,tag}=parts26(kit),body=parts69(UP,{frame:true});
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME];
 return {
 chevelle69(ctx){
  const {G,S,hero,close,hi,far,bonnet,side,line,twin,blob,stern}=ctx,{rod,box,drum}=shop(ctx),A=S.front,Z=A+G.WB;
  body(ctx,kit,{tag});
  if(!far)twin(()=>{
   // two plated vents side by side at the foot of the raised part of the lid, a pin at each front corner of it
   if(hi)for(const x of [.150,.262])for(let j=0;j<(close?4:2);j++){const d=mix(1.230,1.380,j/(close?3:1));line(bonnet,[[d,x-.040],[d,x+.040]],close?.0130:.020,...chrome,.007);}
   if(hi)blob((a,b,l)=>bonnet(b,a,l),[[.096,1.202,1.408],[.102,1.196,1.414],[.310,1.196,1.414],[.316,1.202,1.408]],ink,satin,.0035,{n:4,across:2,r0:.006,r1:.006});
   if(hi)drum([.560,bonnet(.300,.560)[1]+.004,.300],'y',[[.018,-.004],[.018,.004],[.008,.008],[.0005,.009]],...chrome,close?14:7);
   // a bright sill, a second pair of tail pipes
   if(hi)line(side,[[1.340,.262],[2.32,.260],[3.300,.262]],.0140,...chrome,.004);
   if(hi)drum([.590,.345,4.700],'z',[[.0005,-.40],[.030,-.40],[.030,.12],[.025,.124],[.022,.08],[.0005,.07]],...chrome,close?16:8);
  });
  if(!far){
   box(0,.240,2.480,1.40,.030,1.95,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.70,r,d],[.70,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.034,.0010],[R-.036,.0060],[R-.054,.0060],[R-.056,.0010]],[.72,.016,.020],enamel);}
  if(hero)tag(ctx,.668,stern(0,.668,.012)[2],1,'EMBERS 69',[.012,.012,.013],[.86,.86,.84],.240,.074);
 },
 };
}

export function openers18j(kit,api){
 return {
 // The long lid turns up at the cowl, over a painted bay.
 chevelle69:bay69(UP)(kit,api),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES18J,wheels:WHEELS18J,features:features18j,openers:openers18j};
