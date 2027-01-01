// The employees' gift of 1989: the '57 Chevy of 1977 with its engine through the bonnet, in white (D1) and plated (D2).
// Redrawn from photographs of both cars on the garage's own hardtop of 1957: the body of the casting stands on basic wheels with black
// walls, its pillars are painted, its glass is red, and two rows of four short stacks stand on a finned block in the cut of the bonnet.
import {donorPack} from './road100-donor.js?v=2';
import {trifive} from './roadrlc-tri.js?v=4';
import {recoat,sift,alike} from './road100-fine.js?v=1';
import {bare,glazed} from './roadhouse.js?v=1';
import {clubTools} from './roadclub.js?v=5';
import {STRIDE} from './mesh.js?v=5';
const LOW=[[1.560,1.066],[1.640,1.185],[1.720,1.290],[1.800,1.366],[1.920,1.412],[2.120,1.434],[2.500,1.448],[2.850,1.446],[3.080,1.432],[3.230,1.398],[3.350,1.318],[3.450,1.205],[3.550,1.075]];
const own=trifive('own57',{year:57,up:.115,tall:1.22,rake:-.020,r:[.465,.525],top:LOW,wheel:{},trimming:['#7d1f25','#5a151a'],plain:true});
const blank={shapes:own.shapes,wheels:own.wheels,features:()=>({own57:()=>{}})};
// No mirrors and no tail pipes on the casting.
const noMirror=p=>p.every(([x,y,d])=>x>.83&&y>.93&&d>1.2&&d<2.2),noPipes=p=>p.every(([x,y,d])=>x>.40&&x<.70&&y<.40&&d>3.9);
const plated=(kit,m)=>alike(m,kit.CHROME);
// The print of the flank does not run over to the inner sides of the fins.
const cleanFins=({g,G,PAINT})=>{const v=g.v;for(let o=0;o<v.length;o+=STRIDE)if(v[o+9]===PAINT[0]&&v[o+11]===PAINT[2]&&v[o+12]>1.005&&v[o+2]-G.z0>3.75&&Math.abs(v[o])>.55&&Math.abs(v[o])<.86)v[o+11]=.065;};
// A plated pipe along each sill.
const pipe=(ctx,kit)=>{const {steel,CHROME}=kit,{twin,close,hi}=ctx,{rod}=clubTools(kit).shop(ctx),x=.905,y=.345;twin(()=>rod([[x-.16,y+.06,1.26],[x-.05,y+.02,1.33],[x,y,1.42],[x,y,3.12],[x-.02,y-.01,3.22],[x-.08,y-.05,3.28]],.040,steel,CHROME,close?12:hi?8:5));};
// The engine: a block with fins across it, and short fat stacks with a collar below the lip.
const engine=(ctx,kit)=>{const {g,dz,bonnet,hero,close,hi,far}=ctx,{CHROME,steel,grille}=kit,{drum}=clubTools(kit).shop(ctx),y=bonnet(.90,0)[1],chrome=[steel,CHROME],grey=[[.50,.50,.49],CHROME];
 const form=(x,rows,c=grey,e=5)=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:far?6:hero?16:close?10:8,sub:1,c:c[0],m:c[1]});
 if(hi)form(0,[[.515,.60,y-.05,y+.006],[.525,.64,y-.05,y+.014],[1.285,.64,y-.05,y+.014],[1.295,.60,y-.05,y+.006]],[[.012,.013,.015],grille],8);
 form(0,[[.560,.46,y-.05,y+.050],[.580,.52,y-.05,y+.072],[1.230,.52,y-.05,y+.072],[1.250,.46,y-.05,y+.050]]);
 if(hi)for(const s of [-1,1])for(let j=0,n=close?11:6;j<n;j++)g.box(s*.215,y+.076,dz(.60+j*.61/(n-1)),.110,.022,.022,...grey);
 form(0,[[.585,.25,y+.05,y+.112],[.600,.30,y+.05,y+.126],[1.210,.30,y+.05,y+.126],[1.225,.25,y+.05,y+.112]]);
 for(const s of [-1,1])for(let j=0;j<4;j++){const d=.665+j*.160;drum([s*.086,y+.12,d],'y',!close?[[.056,0],[.056,.13],[.064,.15],[.0005,.19]]:[[.060,-.02],[.060,.100],[.068,.106],[.068,.132],[.058,.140],[.050,.180],[.053,.196],[.044,.198],[.034,.150],[.0005,.140]],...chrome,hero?16:close?10:6);}};
const shape={rake:0,columns:12,cabin:{paint:undefined,plated:undefined,roofHole:undefined,b:1.830,c:3.200,d:3.610,quarter:3.300}};
// The basic wheel: seven holes in a plated dish.
const wheel={...bare,count:7,width:.046,lip:.018,dish:.022,hub:true,cap:'#cfd1d2',tone:'#d2d4d5',taper:[1.55,.95,.95,1.55]};
const draw=(ctx,kit,t,first)=>{const from=ctx.g.i.length;own.features(kit).own57(ctx);sift(ctx,from,p=>noMirror(p)||noPipes(p));cleanFins(ctx);
 // (no bright work round the glass nor on the corners of the tail)
 recoat(ctx,first,([x,y,d],q,m)=>plated(kit,m)&&(y>1.30&&x>.40&&d>1.40||d>4.6&&x>.64&&y>.865),ctx.paint,ctx.PAINT);
 glazed('#a3121c',.84)(ctx,kit);pipe(ctx,kit);engine(ctx,kit);};
export const pack=donorPack([{pack:blank,car:'own57',shape,wheel,after:draw,cars:{'employee-1989-57chevy-d1':{},'employee-1989-57chevy-d2':{}}}]);
