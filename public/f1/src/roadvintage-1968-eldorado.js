// The Custom Eldorado of 1968 (roadvintage-redline.js says how it is made).
import {pack as eldorado} from './road21.js?v=1';
import {donorPack} from './road100-donor.js?v=2';
import {original,plain} from './roadvintage-redline.js?v=1';
export const pack=donorPack([
 original({pack:eldorado,car:'eldorado',key:'vintage-6218-us-red',cabin:{paint:'#15161a',matt:true},bits:[[.70,1.1,.84,.92,3.00,3.27],[.88,1.2,.90,1.15,2.05,2.20]],
  // (the tail is painted all over, down to its plain cast bumper)
  after:ctx=>plain(ctx,(x,y,d,c)=>d>5.0&&y>.40&&(Math.max(...c)<.12||c[0]>.25&&c[1]<.06))}),
]);
