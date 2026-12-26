// Cars of the shows whose bodies other castings share (road03c.js, road03e.js, road04b.js, road04c.js, road05c.js, road08p.js): the wheels, the stance and the parts that are
// theirs alone. From photographs of the castings; no scans, no third-party meshes, no marks.
import {donorPack} from './road100-donor.js?v=2';
import {pack as sled} from './road08p.js?v=2';
import {pack as swoops} from './road03e.js?v=1';
import {pack as surf} from './road03c.js?v=2';
import {pack as deliv} from './road05c.js?v=1';
import {pack as three} from './road04b.js?v=2';
import {pack as blown} from './road04c.js?v=1';
import {alike,recoat,sift} from './road100-fine.js?v=1';
import {STEEL,nuts,rings,both} from './roadrlc-kit.js?v=2';

const WHITE=[.86,.85,.81],banded=(p,c)=>alike(c.slice(0,3),[.95,.94,.90]);
// The coupe of 1934: its engine all of bright metal, a broad plated sill that runs along below each board.
const bright=(ctx,{METAL})=>recoat(ctx,0,(p,c)=>alike(c,[.40,.036,.028]),[.62,.63,.64],METAL);
const sill34=(ctx,kit)=>{const {g,dz,twin,hero,close,hi}=ctx,{CHROME,steel}=kit;if(!hi)return;
 twin(()=>{g.loft([[.960,.050,.330,.372],[1.020,.090,.306,.386],[1.200,.110,.292,.392],[2.420,.110,.292,.392],[2.560,.090,.306,.386],[2.600,.050,.330,.372]].map(([d,w,bot,top])=>({x:.790,z:dz(d),w,bot,top,e:4})),{seg:hero?18:close?12:8,sub:hero?2:1,c:steel,m:CHROME});});};

// The blown coupe: louvres punched in rows along the roof and down the lid of the boot. The skin's height at a point is read off its nearest corners.
const over=(ctx,lo)=>{const {g,G,paint}=ctx,o=[];for(let k=0;k<g.v.length;k+=17)if(g.v[k+1]>lo&&g.v[k+4]>.45&&alike(g.v.slice(k+6,k+9),paint))o.push([Math.abs(g.v[k]),g.v[k+1],g.v[k+2]-G.z0]);return (x,d)=>{let a=0,s=0;for(const [u,y,e] of o){const r=(u-Math.abs(x))**2+(e-d)**2;if(r<.03){const w=1/(r+1e-4)**1.5;a+=y*w;s+=w;}}return s?a/s:0;};};
const louvres=(ctx,{C})=>{const {g,dz,paint,PAINT,hero,close}=ctx;if(!close)return;const n=hero?13:7,dark=paint.map(v=>v*.25),put=(at,xs,d0,d1)=>{for(const x of xs)for(let i=0;i<n;i++){const d=d0+(d1-d0)*i/(n-1),y=at(x,d),q=at(x,d+.03);if(!y||!q)continue;
  const h=.013,z=dz(d),l=.026,c=[[x-.034,y+.001,z],[x+.034,y+.001,z],[x+.030,y+h,z+.004],[x-.030,y+h,z+.004],[x-.034,q+.001,z+l],[x+.034,q+.001,z+l]],N=[[0,.1961,-.9806],[0,.9138,.4061]],m=C(.5,.05,.3);
  const b=g.n;for(const p of c.slice(0,4))g.add(p,N[0],dark,m);g.quad(b,b+3,b+2,b+1);const e=g.n;for(const p of [c[3],c[2],c[5],c[4]])g.add(p,N[1],paint,PAINT);g.quad(e,e+3,e+2,e+1);}};
 put(over(ctx,1.40),[-.22,-.11,0,.11,.22],1.80,2.38);put(over(ctx,.70),[-.34,-.24,.24,.34],2.84,3.24);};

const creamy=(p,c)=>alike(c.slice(0,3),[.93,.92,.88])||alike(c.slice(0,3),[.82,.81,.77]);
// The delivery van: its running boards are black between silver wings.
const boards=(ctx,{C})=>recoat(ctx,0,([x,y,d],c)=>x>.64&&y<.40&&d>1.36&&d<2.86&&alike(c,[.46,.47,.49]),[.012,.012,.014],C(.30,.06,.60));

// The estate of 1940: a square scoop, as tall as the blower that it stands on, in place of the donor's wedge.
const wedge=p=>p.every(([x,y,d])=>x<.32&&y>1.415&&d>.58&&d<1.30);
const boxy=(ctx,kit)=>{const {g,dz,hero,close,far}=ctx,{CHROME,steel,grille}=kit,F=(rows,c,m)=>g.loft(rows.map(([d,w,bot,top])=>({x:0,z:dz(d),w,bot,top,e:7})),{seg:far?8:hero?28:close?16:8,sub:1,c,m});
 F([[.660,.390,1.405,1.655],[.672,.420,1.396,1.668],[1.060,.420,1.396,1.660],[1.110,.400,1.398,1.600],[1.122,.370,1.400,1.580]],steel,CHROME);if(!far)F([[.6590,.350,1.425,1.635],[.6595,.004,1.52,1.54]],[.010,.011,.013],grille);};
// (a donor's lid is a run of vertices, which no longer holds once some are left out: it is hung before anything is added)
const hung=(p,car)=>ctx=>{if(ctx.hero)p.openers()[car](ctx);ctx.frame=[0,0];};

// (seen from the track the finned drums, the pulley of the crank and the rear axle's case are left out)
const drums=ctx=>{if(ctx.hi&&!ctx.close)sift(ctx,0,(p,c)=>alike(c.slice(0,3),[.62,.63,.64])&&p.every(([x,y,d])=>d<.50)||Math.abs(c[0]-.40)<.006&&Math.abs(c[2]-.48)<.006&&p.every(([x,y])=>Math.abs(x)<.15&&y<.67));};

export const pack=donorPack([
 {pack:sled,car:'purple',wheel:{...STEEL,lip:.012,dish:.028,taper:undefined},cars:{purple:{open:true,after:nuts}}},
 {pack:three,car:'window34',wheel:{...STEEL,lip:.012,dish:.050,taper:undefined},drop:banded,cars:{window34:{open:true,after:both(hung(three,'window34'),rings(.058,.044,WHITE),nuts,bright,sill34)}}},
 {pack:blown,car:'blown34',cars:{blown34:{open:true,after:both(louvres,drums)}}},
 {pack:swoops,car:'swoop',wheel:{...STEEL,lip:.012,dish:.028,taper:undefined},drop:creamy,cars:{swoop:{open:true,after:both(hung(swoops,'swoop'),rings(.024,.060,WHITE),nuts)}}},
 {pack:surf,car:'woody40',wheel:{...STEEL,lip:.012,dish:.034,hub:true,taper:undefined},drop:wedge,cars:{woody40:{open:true,after:both(hung(surf,'woody40'),nuts,boxy)}}},
 {pack:deliv,car:'deliv34',wheel:{...STEEL,lip:.012,dish:.044,taper:undefined},drop:(p,c)=>creamy(p,c)||banded(p,c),cars:{deliv34:{open:true,after:both(hung(deliv,'deliv34'),rings(.040,.032,WHITE),nuts,boards)}}},
]);
