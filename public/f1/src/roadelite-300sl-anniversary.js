// JNF05 raw ZAMAC 140 anniversary physical variation: red cockpit and matte black hubs.
// The door seam crosses the roundel on the 140th anniversary casting.
// Official Mattel photos show the painted hub steelies, auxiliary covered lamps and side pipe.
import {roadPack} from './roadmodels.js?v=66';
import {donorPack} from './road100-donor.js?v=3';
import {steelies} from './road100-fine-9.js?v=3';
import {lin,STRIDE} from './mesh.js?v=5';
const base=roadPack('sl300');
const wheel={...steelies,polished:false,bright:false,unpolished:true,tone:'#292a2b',cap:'#292a2b',capRadius:.048,dish:.027,lip:.016,holes:[.123,.010,2.1],caliper:'#2a2c2f'};
const after=(ctx,kit,tools)=>{const {g,G,S,close,hero,hi,far,twin,front,bonnet,side,stern,dz,paint,PAINT,blob,pane,rail,line}=ctx,{METAL,CHROME,LENS,steel,range,grid}=kit;
 // The white auxiliary front light covers occupy the edges of the oval grille.
 twin(()=>{const q=front(.372,.497,.028),n=hero?28:hi?16:8;
 g.lathe(q,[[.076,-.012],[.082,-.006],[.080,.005],[.071,.008],[.066,.010]],{axis:'z',segs:n,c:steel,m:CHROME});
 g.lathe(q,[[.068,-.012],[.063,-.015],[.040,-.018],[.0005,-.019]],{axis:'z',segs:n,c:[.93,.94,.91],m:kit.C(.25,.03,.45)});});
 // Single grille bar and raised three-point medallion.
 if(hi){
  const p=front(0,.496,.045);
  g.lathe(p,[[.099,-.008],[.092,-.014],[.084,-.012],[.084,.004]],{axis:'z',segs:close?32:12,c:steel,m:CHROME});
  for(const a of [0,2.0944,-2.0944])line(front,[[0,.496],[.088*Math.sin(a),.496+.088*Math.cos(a)]],.009,steel,CHROME,.063);
 }
 if(close)twin(()=>{
  const p=ctx.nose(.60,.672);
  g.lathe([.604,.676,p[2]-.033],[[.076,.006],[.068,-.002],[.043,-.01],[.001,-.014]],{axis:'z',segs:hero?28:16,c:lin('#988531'),m:LENS});
 });
 // Rectangular rear light clusters sit flush into the rounded casting.
 twin(()=>{blob(stern,[[.500,.449,.526],[.522,.438,.537],[.597,.439,.537],[.616,.455,.521]],[.64,.045,.055],kit.LIGHT,.006,{n:12,across:3,r0:.010,r1:.010,rim:hi?[.004,steel,CHROME,.007]:null});if(hi)blob(stern,[[.501,.448,.477],[.519,.442,.480],[.546,.444,.480],[.554,.450,.475]],kit.amber,LENS,.010,{n:8,across:2,r0:.009,r1:.009});});
 // Framed sliding light inside the main gullwing aperture.
 if(close)twin(()=>{
  const P=(d,y)=>{const p=pane(d,Math.min(y,rail(d)[1]-.008));return [p[0]+.004,p[1],p[2]]};
  g.tube([[2.057,.946],[2.09,1.104],[2.139,1.132],[2.432,1.131],[2.462,1.103],[2.461,.946],[2.057,.946]].map(([d,y])=>P(d,y)),.008,.006,{sides:6,c:steel,m:CHROME});
  g.tube([P(2.185,.949),P(2.185,1.131)],.006,.006,{sides:6,c:steel,m:CHROME});
 });
 // JNF05 has a single short oval side outlet immediately behind the right door.
 if(hi){const x=.858,d=2.74,y=.245;g.lathe([x,y,dz(d)],[[.057,-.018],[.057,.030],[.048,.044],[.038,.046],[.037,.017],[.0005,.010]],{axis:'x',segs:close?24:12,c:steel,m:CHROME});}
 // Three chrome vent rows below the original casting's upper strakes; high detail only.
 if(close)twin(()=>{for(const y of [.476,.412])line(side,[[1.28,y-.018],[1.36,y],[1.52,y],[1.64,y+.003]],.010,steel,CHROME,.014,true);});
 // Rolled vermilion rocker and black top bead follow the sill return.
 if(close)twin(()=>{
  grid(g,range(hero?32:14,t=>{
   const d=1.246+t*1.568;
   return [[.219,.005],[.233,.021],[.282,.027],[.331,.022],[.349,.008]].map(([y,h])=>side(d,y,h));
  }),lin('#ee3622'),kit.C(.33,.05,.45),true);
  line(side,[[1.248,.354],[2.796,.354]],.007,lin('#22201f'),METAL,.014);
 });
 // Fine separate dark chassis and satin sill rivets observed in the official side profile.
 if(close)twin(()=>{for(const d of [1.80,2.01,2.27,2.47,2.92]){const p=side(d,.294,.029);g.lathe(p,[[.013,-.003],[.015,.006],[.0005,.010]],{axis:'x',segs:8,c:steel,m:METAL});}});
};
const shape={elitePrecisionLOD:true,fan:28,columns:14,
 roof:[[1.66,1.021],[1.82,1.147],[1.98,1.219],[2.14,1.249],[2.34,0],[2.62,1.248],[2.84,1.197],[3.06,1.108],[3.34,1.005]],
 trimming:['#b32c25','#68201e',true],cabin:{chrome:true,trim:.017,periodSeat:true,quarter:3.019,separateGlazing:{inset:.014,lip:.004},
 sideProfile:[[1.776,.912,.912],[1.879,.913,1.028],[2.046,.915,1.153],[2.153,.915,1.186],[2.397,.915,1.188],[2.492,.915,1.166],[2.559,.915,1.115],[2.64,.916,1.108],[2.796,.918,1.057],[2.973,.932,.963],[3.019,.944,.944]]},fairing:.15};
const inherited=donorPack([{pack:base,car:'sl300',shape,wheel,drop:(pts,col)=>pts.every(([x,y,d])=>d>4.38&&Math.abs(x)<.19&&y>.409&&y<.578)||pts.every(([x,y,d])=>d>4.24&&y<.34&&Math.abs(x)<.65)||pts.every(([x,y,d])=>d>4.07&&y>.425&&y<.62&&Math.abs(x)>.445)&&col[0]>col[1]*2.3,cars:{'elite-jnf05':{open:true,after}}}]);
// Match the photographed scarlet cabin. The shared original gullwing opener creates a red carpet;
// recolour that exact source material only, preserving the genuine cut-out doors and pivots.
const oldRug=lin('#5a1a14'),newRug=lin('#8c241d');
export const pack={...inherited,openers:(kit,api)=>{const f=inherited.openers(kit,api)['elite-jnf05'];return {'elite-jnf05':(ctx,parts)=>{f(ctx,parts);for(let i=0;i<ctx.g.v.length;i+=STRIDE){const v=ctx.g.v;if(Math.max(...oldRug.map((x,j)=>Math.abs(v[i+6+j]-x)))<.002)for(let j=0;j<3;j++)v[i+6+j]=newRug[j];}}};}};
