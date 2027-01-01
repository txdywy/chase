// The Custom Continental Mark III, the Custom AMX and the Custom Charger of 1969 (roadvintage-redline.js says how they are made).
import {pack as mark3} from './road12.js?v=5';
import {pack as amx} from './road14f.js?v=2';
import {pack as charger} from './road25d.js?v=4';
import {donorPack} from './road100-donor.js?v=3';
import {original} from './roadvintage-redline.js?v=1';
export const pack=donorPack([
 original({pack:mark3,car:'mark3',key:'vintage-6266-us-pink',bits:[[.70,1.1,.73,.81,3.05,3.32],[.70,1.1,.53,.65,5.02,5.26],[.88,1.2,.80,1.0,2.08,2.24],[0,.25,.34,.86,-.089,-.048]],roof:'own',
  // (seven broad ribs of the casting for the fine bars of the later grille)
  after:({g,G,far},{grid,C})=>{if(!far)for(let j=-3;j<=3;j++){const x=j*.066,y0=Math.abs(j)>2?.400:.372,y1=.838-Math.max(0,Math.abs(j)-1)*.030,z=d=>G.z0+d;grid(g,[[-.020,-.050],[-.014,-.078],[.014,-.078],[.020,-.050]].map(([u,d])=>[y0,y1].map(y=>[x+u,y,z(d)])),[.58,.60,.61],C(.34,.72,.30),false);}}}),
 original({pack:amx,car:'customamx',key:'vintage-6267-us-green',bits:[[.70,1.1,.79,.87,2.45,2.70],[.72,1.1,.86,1.10,1.58,1.72],[.70,1.1,.83,.95,3.20,3.33]]}),
 original({pack:charger,car:'charger',key:'vintage-6268-us-blue',roof:'own',bits:[[.70,1.15,.72,.87,2.60,3.04],[0,1,0,.40,4.86,5.6],[.72,1.2,.86,1.10,1.78,2.00],[.70,1.15,.54,.62,.30,.53],[.70,1.15,.62,.70,4.66,4.88]]}),
]);
