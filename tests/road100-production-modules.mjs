// Use the browser's current cache-stamped module identities. A concurrent RLC
// addition can bump these versions without changing a 100% casting. Importing an
// old roadmodels instance would leave its lazy-loaded geometry registry empty.
import {readFileSync} from 'node:fs';
const src=new URL('../public/f1/src/',import.meta.url);
function namedDependency(owner,name){
 const source=readFileSync(new URL(owner+'.js',src),'utf8');
 const dep=source.match(new RegExp("['\"]\\./("+name+"\\.js(?:\\?v=\\d+)?)['\"]"))?.[1];
 if(!dep)throw new Error('Missing production dependency '+owner+' -> '+name);
 return import(new URL(dep,src).href);
}
export const {ROAD_TEAMS}=await namedDependency('garage','roadcar');
export const {loadCars}=await namedDependency('main','roadload');
export const {roadGeometry,buildRoadCar}=await namedDependency('roadload','roadmodels');
