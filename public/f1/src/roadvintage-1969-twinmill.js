// The Twin Mill of 1969, whose canopy does not open (roadvintage-redline.js says how it is made).
import {pack as twinmill} from './road02e.js?v=1';
import {donorPack} from './road100-donor.js?v=2';
import {original} from './roadvintage-redline.js?v=1';
export const pack=donorPack([
 original({pack:twinmill,car:'twinmill',key:'vintage-6258-us-aqua',open:false,dye:[[[.030,.031,.035],'#e6dcc2'],[[.42,.020,.026],'#cabd9c']]}),
]);
