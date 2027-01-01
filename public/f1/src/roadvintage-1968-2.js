// The Custom Barracuda, the Custom Cougar and the Custom Corvette of 1968 (roadvintage-redline.js says how they are made).
import {pack as barracuda} from './road18g.js?v=1';
import {pack as cougar} from './road18c.js?v=1';
import {pack as corvette} from './road22b.js?v=1';
import {donorPack} from './road100-donor.js?v=2';
import {original} from './roadvintage-redline.js?v=1';
export const pack=donorPack([
 original({pack:barracuda,car:'barracuda',key:'vintage-6211-us-lightblue',bits:[[.70,1.1,.79,.85,2.60,2.84],[.72,1.1,.86,1.10,1.70,1.92],[.70,1.1,.70,.90,3.92,4.12],[0,.60,0,.345,1.60,3.45]]}),
 original({pack:cougar,car:'cougar',key:'vintage-6205-us-green',roof:'own',bits:[[.70,1.1,.80,.87,2.64,2.88],[.72,1.1,.86,1.10,1.78,2.00]]}),
 original({pack:corvette,car:'vette',key:'vintage-6215-us-blue',bits:[[.60,1.1,.78,.95,1.78,1.92],[.50,1.1,.44,.54,.26,.43],[.50,1.1,.53,.62,4.26,4.43],[0,.22,.48,.68,4.50,4.62]],dye:[[[.28,0,0],'#8f9394',[.34,.72,.30]]],
  // (the bare metal panel of the US cars, whose lamps are cast in it and not painted)
  after:({blob,stern,hi,far,line},{METAL})=>{if(!far)blob(stern,[[-.700,.500,.752],[0,.500,.760],[.700,.500,.752]],[.56,.58,.59],METAL,.0015,{n:hi?16:6,across:hi?4:2,r0:.020,r1:.020});if(hi)blob(stern,[[-.250,.512,.640],[0,.512,.640],[.250,.512,.640]],[.47,.49,.50],METAL,.008,{n:10,across:3,r0:.014,r1:.014});void line;}}),
]);
