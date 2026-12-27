// JDK37 2025 Ferrari Heritage Set's 312 P component, not the later JPM48 RLC
// model or any original 1970 redline. Same verified physical retool family,
// edition-specific red seats, chrome-plated chassis, deep-dish redline
// five-spokes and authentic #25 in native vectors, with real rear clamshell.
import {pack as original,parts26} from './road26f.js?v=3';
import {donorPack} from './road100-donor.js?v=2';
import {clubTools} from './roadclub.js?v=5';
import {lin} from './mesh.js?v=5';
const key='designer-jdk37-312p',donor='p312';
const white=lin('#f3f0e4'),ink=lin('#111317'),cast=lin('#c9c9c3'),red=lin('#af0a19');
const wheel={count:5,twist:0,width:.052,lip:.031,dish:.041,bright:true,polished:true,hub:true,holes:undefined,cap:'#d4d7d8',tone:'#c4c7c7',taper:[1.17,.91,1.0,1.32],caliper:'#343434',front:undefined};
const hinge=[7,0,.700,2.520];
function circle(ctx,kit,p,x,y,rx,ry,text,l=.008,flip=false){
 const {g,hero,close,hi}=ctx,{grid,range,C}=kit,mat=C(.49,.03,.29),n=hero?28:close?18:hi?10:6;
 grid(g,range(n,t=>{const a=t*2*Math.PI;return[p(x+rx*Math.cos(a),y+ry*Math.sin(a),l),p(x,y,l)];}),white,mat,flip);
 const {letters}=clubTools(kit);
 letters(g,p,text,x,y,rx*1.44,ry*1.26,ink,mat,{lift:l+.004,pen:.22,gap:1.20,flip});
}
function rearNumber(ctx,kit){
 const p=(x,d,l)=>ctx.bonnet(d,x,l);
 circle(ctx,kit,p,0,3.53,.205,.220,'25',.009,true);
}
const after=(ctx,kit,tools)=>{
 const {g,G,hero,twin,hi,close,side,bonnet}=ctx,{grid,range,METAL,C}=kit;
 // Original chrome-plated base panel; not a decorative floating plate.
 if(hi){const {box}=clubTools(kit).shop(ctx);box(0,.051,2.07,1.40,.020,1.42,cast,METAL);}
 // Deep-dish silver Neo-Classics redlines: each only follows its real axle.
 const {hoop}=parts26(kit);
 for(const k of [0,1]){const r=k?G.rR:G.rF;hoop(ctx,k,[[r-.021,.002],[r-.023,.006],[r-.040,.006],[r-.043,.002]],red,kit.enamel,hero?30:close?20:12);}
 const top=(x,d,l)=>bonnet(d,x,l);
 circle(ctx,kit,top,0,.69,.230,.210,'25',.008,true);
 for(const s of [-1,1]){
  const p=(x,y,l)=>{const q=side(2.06-s*x,y,l);return [s*q[0],q[1],q[2]];};
  circle(ctx,kit,p,0,.498,.224,.155,'25',.008,s<0);
 }
 // Tiny genuine yellow shield approximation, no printed source image.
 if(hi){
  const yellow=lin('#e5c62b'),mat=C(.50,.05,.26);
  for(const s of [-1,1]){
   const p=(d,y,l)=>{const q=side(d,y,l);return [s*q[0],q[1],q[2]];};
   grid(g,[[p(1.60,.562,.010),p(1.69,.562,.010)],[p(1.607,.495,.010),p(1.683,.495,.010)],[p(1.645,.477,.010),p(1.646,.477,.010)]],yellow,mat,s<0);
   grid(g,[[p(1.64,.548,.013),p(1.656,.531,.013)],[p(1.63,.513,.013),p(1.66,.51,.013)]],ink,mat,s<0);
  }
 }
 // In the driving mesh the rear cover is fixed. In hero mode, geometry
 // must be created by the opening callback with the same exact hinge.
 if(!hero)rearNumber(ctx,kit);
};
export const pack=donorPack([{pack:original,car:donor,wheel,shape:{rhd:true,trimming:['#8c1820','#78232a',true]},cars:{[key]:{open:true,after,bay:(ctx,kit,api)=>{api.moving(ctx,hinge,()=>rearNumber(ctx,kit));}}}}]);
