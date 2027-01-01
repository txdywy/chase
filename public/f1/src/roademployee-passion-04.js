// The employees' gift of 2004, H6498: Passion Too, the sled of 1990 with a white canvas top in place of its roof, on wheels with red lines.
// Redrawn from photographs of two numbered cars, on the garage's own body of this casting.
import {donorPack} from './road100-donor.js?v=3';
import {pack as house} from './road08p.js?v=3';
import {SLED,gone,hemmed,sled} from './roadconv-n.js?v=3';
import {bare,rims} from './roadhouse.js?v=2';
import {recoat,alike} from './road100-fine.js?v=1';
import {STRIDE} from './mesh.js?v=5';
import {redline} from './roadconv-kit.js?v=2';
const TOP='#f1ede0';
const shape={...SLED,trimming:['#e5dfcf','#cfc8b6',true],
 roof:[[1.420,1.050],[1.520,1.138],[1.620,1.214],[1.740,1.276],[1.900,1.312],[2.150,1.330],[2.500,1.332],[2.800,1.322],[3.050,1.296],[3.230,1.246],[3.380,1.160],[3.500,1.060],[3.590,.965]],
 cabin:{...SLED.cabin,c:3.060,d:3.560,quarter:2.900,drop:.10,margin:[.900,.560],periodSeat:true,paint:TOP,cap:TOP}};
// The canvas has a small window behind, in canvas below it; the lip over the mouth and the rings of the lamps are white with the nose.
const dress=(ctx,kit,t,first)=>{const canvas=kit.lin(TOP),frost=kit.lin('#f2efdf'),dull=kit.C(.55,.03,.25);
 recoat(ctx,first,([x,y,d],q)=>y>.955&&d>3.02&&d<3.72&&alike(q,ctx.paint),canvas,dull);
 const v=ctx.g.v,m=kit.C(.20,.04,.75);for(let o=0;o<v.length;o+=STRIDE)if(v[o+2]-ctx.G.z0<.34&&v[o+1]<.84&&(v[o+5]<-.35||o>=first*STRIDE&&v[o+1]<.75)&&alike(v.slice(o+6,o+9),ctx.paint)){for(let j=0;j<3;j++)v[o+6+j]=frost[j];for(let j=0;j<4;j++)v[o+9+j]=m[j];}};
export const pack=donorPack([{pack:house,car:'purple',cars:{'employee-2004-h6498':{open:false,shape,drop:gone,wheel:{...bare,wall:undefined},
 after:(...a)=>{hemmed(3.48,.194)(...a);sled({plate:''})(...a);rims('redline',{light:true,c:'#d4d7da',cap:'#8c9094'})(...a);redline([0,1],{c:'#c8242a',at:.34,w:.013})(...a);dress(...a);}}}}]);
