// HNG51 graphite-grey Elite 64 300 SL #417: separate physical edition of the gullwing.
// Official Mattel photos show the painted hub steelies, auxiliary covered lamps and side pipe.
import {roadPack} from './roadmodels.js?v=60';
import {donorPack} from './road100-donor.js?v=2';
import {steelies} from './road100-fine-9.js?v=2';
import {lin,STRIDE} from './mesh.js?v=5';
const base=roadPack('sl300');
const wheel={...steelies,polished:false,bright:false,unpolished:true,tone:'#657078',cap:'#626c73',capRadius:.068,dish:.027,lip:.016,holes:[.123,.010,2.1],caliper:'#2a2c2f'};
const after=(ctx,kit,tools)=>{const {g,G,S,close,hero,hi,far,twin,front,bonnet,side,stern,dz,paint,PAINT,blob,pane,rail,line}=ctx,{METAL,CHROME,LENS,steel,range,grid}=kit;
 // The white auxiliary front light covers occupy the edges of the oval grille.
 twin(()=>{const q=front(.372,.497,.028),n=hero?28:hi?16:8;
 g.lathe(q,[[.076,-.012],[.082,-.006],[.080,.005],[.071,.008],[.066,.010]],{axis:'z',segs:n,c:steel,m:CHROME});
 g.lathe(q,[[.068,-.012],[.063,-.015],[.040,-.018],[.0005,-.019]],{axis:'z',segs:n,c:[.93,.94,.91],m:kit.C(.25,.03,.45)});});
 // A single grille rail passes behind the raised circular centre.
 if(hi){
  const p=front(0,.494,.041);
  g.lathe(p,[[.094,-.012],[.091,-.021],[.080,-.020],[.076,-.008]],{axis:'z',segs:close?36:18,c:steel,m:CHROME});
  for(const angle of [0,2*Math.PI/3,-2*Math.PI/3])
   g.tube([0,.079].map(r=>[r*Math.sin(angle),p[1]+r*Math.cos(angle),p[2]-.016]),.008,.008,{sides:6,c:steel,m:CHROME});
  line(stern,[[-.34,.477],[0,.473],[.34,.477]],.022,[.012,.014,.017],METAL,.014);
 }
 twin(()=>{
  blob(stern,[[.515,.444,.528],[.657,.447,.533]],steel,CHROME,.013,{n:10,across:3,r0:.009,r1:.009});
  blob(stern,[[.527,.454,.518],[.589,.455,.519]],kit.amber,LENS,.021,{n:5,r0:.004,r1:.004});
  blob(stern,[[.597,.455,.519],[.646,.457,.521]],[.80,.021,.034],kit.LIGHT,.022,{n:5,r0:.004,r1:.004});
  if(hi)line(stern,[[0,.393],[.38,.396],[.68,.412]],.009,[.015,.018,.02],METAL,.010);
 });
 if(close)twin(()=>{const P=(d,y)=>{const p=pane(d,Math.min(y,rail(d)[1]-.008));return [p[0]+.009,p[1],p[2]]};for(const loop of [[[1.83,.853],[1.91,1.04],[2.11,1.19],[2.49,1.18],[2.58,1.09],[2.59,.855],[1.83,.853]],[[2.72,.855],[2.72,1.102],[2.84,1.116],[3.08,.942],[3.17,.855],[2.72,.855]]])g.tube(loop.map(([d,y])=>P(d,y)),.008,.006,{sides:6,c:steel,m:CHROME});});
 // HNG51 has a single short oval side outlet immediately behind the right door.
 if(hi){const x=.858,d=2.74,y=.245;g.lathe([x,y,dz(d)],[[.057,-.018],[.057,.030],[.048,.044],[.038,.046],[.037,.017],[.0005,.010]],{axis:'x',segs:close?24:12,c:steel,m:CHROME});}
 // Stepped brightwork follows the three rows of recessed side vents.
 if(hi)twin(()=>{
  for(let i=0;i<3;i++){
   const y=.397+i*.081,d=1.28+i*.022;
   blob(side,[[d,y,y+.040],[d+.05,y,y+.058],[1.665,y,y+.050]],[.028,.034,.040],METAL,.008,{n:9,across:2,r0:.01,r1:.01});
   if(close)for(let j=0;j<5;j++){
    const x=d+.042+j*.061;
    line(side,[[x,y],[x+.023,y+.042]],.012,steel,METAL,.014);
   }
   line(side,[[d-.01,y-.012],[d+.036,y],[1.59,y],[1.67,y+.006]],.016,steel,CHROME,.020,true);
  }
  line(side,[[1.23,.329],[1.58,.321],[2.20,.320],[2.89,.327]],.012,steel,CHROME,.013,true);
 });
 // Fine separate dark chassis and satin sill rivets observed in the official side profile.
 if(close)twin(()=>{for(const d of [1.80,2.01,2.27,2.47,2.92]){const p=side(d,.294,.009);g.lathe(p,[[.013,-.003],[.015,.006],[.0005,.010]],{axis:'x',segs:8,c:steel,m:METAL});}});
};
const shape={trimming:['#17191b','#202326'],cabin:{chrome:true,trim:.023,periodSeat:true},fairing:.15};
// Remove only the donor trim. Body and moving door cuts remain independent.
const drop=pts=>pts.every(([x,y,d])=>d>3.60&&y<.57)
 ||pts.every(([x,y,d])=>d<.79&&y<.391)
 ||pts.every(([x,y,d])=>d<.20&&x>.272&&x<.328&&y<.435)
 ||pts.every(([x,y,d])=>x>.68&&d>1.265&&d<1.65&&y>.51&&y<.72);
const inherited=donorPack([{pack:base,car:'sl300',shape,wheel,drop,cars:{'elite-hng51':{open:true,after}}}]);
// Match the photographed black cabin. The shared original gullwing opener creates a red carpet;
// recolour that exact source material only, preserving the genuine cut-out doors and pivots.
const oldRug=lin('#5a1a14'),newRug=lin('#1a1d20');
export const pack={...inherited,openers:(kit,api)=>{const f=inherited.openers(kit,api)['elite-hng51'];return {'elite-hng51':(ctx,parts)=>{f(ctx,parts);for(let i=0;i<ctx.g.v.length;i+=STRIDE){const v=ctx.g.v;if(Math.max(...oldRug.map((x,j)=>Math.abs(v[i+6+j]-x)))<.002)for(let j=0;j<3;j++)v[i+6+j]=newRug[j];}}};}};
