// The Custom Continental Mark III, the Custom AMX and the Custom Charger of 1969 (roadvintage-redline.js says how they are made).
import {pack as mark3} from './road12.js?v=5';
import {pack as amx} from './road14f.js?v=2';
import {pack as charger} from './road25d.js?v=4';
import {donorPack} from './road100-donor.js?v=3';
import {original} from './roadvintage-redline.js?v=1';
// US 6268 has a single power bulge cast into the hinged lid.
const ease=x=>{const t=Math.min(1,Math.max(0,x));return t*t*(3-2*t);};
function chargerLid(d,x,{yc,yh,f}){
 const a=Math.abs(x),rise=ease((d-.16)/.52),fall=1-ease((d-1.13)/.25);
 const width=.225+.094*ease((d-.18)/.95);
 const crown=(1-ease((a-width)/.164))*(1-.16*(a/.46)**2);
 return yc+(yh-yc)*f*f+.115*rise*fall*crown;
}
export const pack=donorPack([
 original({pack:mark3,car:'mark3',key:'vintage-6266-us-pink',roof:'own',shape:{continental6266:true},cabin:{matt:false}}),
 original({pack:amx,car:'customamx',key:'vintage-6267-us-green',shape:{amx6267:true}}),
 original({pack:charger,car:'charger',key:'vintage-6268-us-blue',roof:'own',shape:{charger6268:true,bonnet:chargerLid}}),
]);
