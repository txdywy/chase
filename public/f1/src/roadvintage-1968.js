// The Custom Camaro and the Custom Mustang of 1968 (roadvintage-redline.js says how they are made).
import {pack as camaro} from './road22.js?v=2';
import {pack as mustang} from './road20.js?v=2';
import {donorPack} from './road100-donor.js?v=3';
import {original} from './roadvintage-redline.js?v=1';
export const pack=donorPack([
 original({pack:camaro,car:'camaro67',key:'vintage-6208-us-blue-black',cabin:{paint:'#111113',matt:true},bits:[[.70,1.1,.75,.81,2.44,2.68],[.70,1.1,.53,.62,4.15,4.35]]}),
 original({pack:mustang,car:'mustang67',key:'vintage-6206-hk-red',cabin:{glassTint:'#5798ad'},bits:[[0,.60,0,.345,1.60,3.45]]}),
]);
