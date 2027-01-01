// The employees' gift at the end of 1992: the plated Purple Passion with flames in green and red, a red cabin and basic wheels with white
// walls. Redrawn from photographs of the cars in both cards, on the garage's own body of this casting.
import {donorPack} from './road100-donor.js?v=3';
import {pack as house} from './road08p.js?v=3';
import {SLED,gone,hemmed,sled} from './roadconv-n.js?v=3';
import {bare} from './roadhouse.js?v=2';
import {rings} from './roadrlc-kit.js?v=2';
import {lin} from './mesh.js?v=5';
const wheel={...bare,count:5,width:.050,lip:.016,dish:.020,hub:true,cap:'#cfd1d2',tone:'#d6d8d9',taper:[1.35,.9,.95,1.5],wall:undefined};
const white=lin('#e8e4d6');
export const pack=donorPack([{pack:house,car:'purple',cars:{'employee-1992-purple-passion-silver':{open:false,
 shape:{...SLED,cabin:{...SLED.cabin,periodSeat:true},trimming:['#b02a26','#8a1d1c',true]},drop:gone,wheel,
 after:(...a)=>{hemmed(3.48,.194)(...a);sled({plate:''})(...a);(a[0].far?()=>{}:rings(.014,.060,white))(...a);}}}}]);
