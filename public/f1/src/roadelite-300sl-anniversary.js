// JNF05 raw ZAMAC 140 anniversary physical variation: red cockpit and matte black hubs.
// JNF05 graphite-grey Elite 64 300 SL #417: separate physical edition of the gullwing.
// Official Mattel photos show the painted hub steelies, auxiliary covered lamps and side pipe.
import {roadPack} from './roadmodels.js?v=60';
import {donorPack} from './road100-donor.js?v=2';
import {steelies} from './road100-fine-9.js?v=2';
import {lin,STRIDE} from './mesh.js?v=5';
const base=roadPack('sl300');
const wheel={...steelies,polished:false,bright:false,unpolished:true,tone:'#292a2b',cap:'#292a2b',capRadius:.048,dish:.027,lip:.016,holes:[.123,.010,2.1],caliper:'#2a2c2f'};
const after=(ctx,kit,tools)=>{const {g,G,S,close,hero,hi,far,twin,front,bonnet,side,stern,dz,paint,PAINT,blob,pane,rail,line}=ctx,{METAL,CHROME,LENS,steel,range,grid}=kit;
 // The white auxiliary front light covers occupy the edges of the oval grille.
 twin(()=>{const q=front(.372,.497,.028),n=hero?28:hi?16:8;
 g.lathe(q,[[.076,-.012],[.082,-.006],[.080,.005],[.071,.008],[.066,.010]],{axis:'z',segs:n,c:steel,m:CHROME});
 g.lathe(q,[[.068,-.012],[.063,-.015],[.040,-.018],[.0005,-.019]],{axis:'z',segs:n,c:[.93,.94,.91],m:kit.C(.25,.03,.45)});});
 // Wide horizontal chrome bars and plain medallion (no badge artwork copied).
 if(hi){for(const y of [.468,.523])line(front,[[-.312,y],[-.18,y+.004],[0,y+.005],[.18,y+.004],[.312,y]],.007,steel,CHROME,.018);const p=front(0,.494,.030);g.lathe(p,[[.049,-.008],[.046,.008],[.042,.006],[.039,-.002]],{axis:'z',segs:close?28:14,c:steel,m:CHROME});}
 // Rectangular rear light clusters sit flush into the rounded casting.
 twin(()=>{blob(stern,[[.500,.449,.526],[.522,.438,.537],[.597,.439,.537],[.616,.455,.521]],[.64,.045,.055],kit.LIGHT,.006,{n:12,across:3,r0:.010,r1:.010,rim:hi?[.004,steel,CHROME,.007]:null});if(hi)blob(stern,[[.501,.448,.477],[.519,.442,.480],[.546,.444,.480],[.554,.450,.475]],kit.amber,LENS,.010,{n:8,across:2,r0:.009,r1:.009});});
 if(close)twin(()=>{const P=(d,y)=>{const p=pane(d,Math.min(y,rail(d)[1]-.008));return [p[0]+.009,p[1],p[2]]};for(const loop of [[[1.83,.853],[1.91,1.04],[2.11,1.19],[2.49,1.18],[2.58,1.09],[2.59,.855],[1.83,.853]],[[2.72,.855],[2.72,1.102],[2.84,1.116],[3.08,.942],[3.17,.855],[2.72,.855]]])g.tube(loop.map(([d,y])=>P(d,y)),.008,.006,{sides:6,c:steel,m:CHROME});});
 // JNF05 has a single short oval side outlet immediately behind the right door.
 if(hi){const x=.858,d=2.74,y=.245;g.lathe([x,y,dz(d)],[[.057,-.018],[.057,.030],[.048,.044],[.038,.046],[.037,.017],[.0005,.010]],{axis:'x',segs:close?24:12,c:steel,m:CHROME});}
 // Three chrome vent rows below the original casting's upper strakes; high detail only.
 if(close)twin(()=>{for(const y of [.49,.435,.38])line(side,[[1.28,y-.018],[1.36,y],[1.52,y],[1.64,y+.003]],.010,steel,CHROME,.014,true);});
 // Fine separate dark chassis and satin sill rivets observed in the official side profile.
 if(close)twin(()=>{for(const d of [1.80,2.01,2.27,2.47,2.92]){const p=side(d,.294,.009);g.lathe(p,[[.013,-.003],[.015,.006],[.0005,.010]],{axis:'x',segs:8,c:steel,m:METAL});}});
};
const shape={trimming:['#b32c25','#68201e',true],cabin:{chrome:true,trim:.023,periodSeat:true},fairing:.15};
const inherited=donorPack([{pack:base,car:'sl300',shape,wheel,drop:(pts,col)=>pts.every(([x,y,d])=>d>4.24&&y<.34&&Math.abs(x)<.65)||pts.every(([x,y,d])=>d>4.07&&y>.425&&y<.62&&Math.abs(x)>.445)&&col[0]>col[1]*2.3,cars:{'elite-jnf05':{open:true,after}}}]);
// Match the photographed black cabin. The shared original gullwing opener creates a red carpet;
// recolour that exact source material only, preserving the genuine cut-out doors and pivots.
const oldRug=lin('#5a1a14'),newRug=lin('#8c241d');
export const pack={...inherited,openers:(kit,api)=>{const f=inherited.openers(kit,api)['elite-jnf05'];return {'elite-jnf05':(ctx,parts)=>{f(ctx,parts);for(let i=0;i<ctx.g.v.length;i+=STRIDE){const v=ctx.g.v;if(Math.max(...oldRug.map((x,j)=>Math.abs(v[i+6+j]-x)))<.002)for(let j=0;j<3;j++)v[i+6+j]=newRug[j];}}};}};
