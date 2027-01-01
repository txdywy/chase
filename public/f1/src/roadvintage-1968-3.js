// The Custom Firebird and the Custom Fleetside of 1968 (roadvintage-redline.js says how they are made).
import {pack as firebird} from './road18f.js?v=2';
import {pack as fleetside} from './road22g.js?v=1';
import {donorPack} from './road100-donor.js?v=2';
import {original} from './roadvintage-redline.js?v=1';
export const pack=donorPack([
 original({pack:firebird,car:'firebird',key:'vintage-6212-us-red',frame:true,bits:[[.74,1.0,.82,1.02,2.05,2.25],[.74,1.0,.74,.88,2.74,2.98],[.74,1.0,.78,.90,1.98,2.16]],dye:[[[.215,.455,.720],'#e6dcc2'],[[.120,.290,.500],'#cabd9c'],[[.130,.260,.330],'#8f8a78']]}),
 original({pack:fleetside,car:'fleetside',key:'vintage-6213-us-blue',shape:{trimming:['#1b1c1f','#101113',true]},cabin:{paint:'#15161a',matt:true},dye:[[[.86,.855,.83],'#1b1c20',[.55,.03,.10]]]}),
]);
