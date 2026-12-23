// Hot Wheels id physical releases. Each pack imports metadata eagerly and loads
// meshes only when selected, after the player has chosen a car.
// This registry is filled only with catalogued, individually modelled editions.
import {CARS as C18,PAINT as P18,ART as A18} from './roadid-18-data.js?v=1';
import {CARS as C19a,PAINT as P19a,ART as A19a} from './roadid-19a-data.js?v=1';
import {CARS as C19b,PAINT as P19b,ART as A19b} from './roadid-19b-data.js?v=1';
import {CARS as C19c,PAINT as P19c,ART as A19c} from './roadid-19c-data.js?v=1';
import {CARS as C19d,PAINT as P19d,ART as A19d} from './roadid-19d-data.js?v=1';
import {CARS as C19e,PAINT as P19e,ART as A19e} from './roadid-19e-data.js?v=1';
import {CARS as C19f,PAINT as P19f,ART as A19f} from './roadid-19f-data.js?v=1';
const PACKS=[{cars:C18,paint:P18,art:A18,load:()=>import('./roadid-18.js?v=1')},
 {cars:C19a,paint:P19a,art:A19a,load:()=>import('./roadid-19a.js?v=1')},
 {cars:C19b,paint:P19b,art:A19b,load:()=>import('./roadid-19b.js?v=1')},
 {cars:C19c,paint:P19c,art:A19c,load:()=>import('./roadid-19c.js?v=1')},
 {cars:C19d,paint:P19d,art:A19d,load:()=>import('./roadid-19d.js?v=1')},
 {cars:C19e,paint:P19e,art:A19e,load:()=>import('./roadid-19e.js?v=1')},
 {cars:C19f,paint:P19f,art:A19f,load:()=>import('./roadid-19f.js?v=1')}];
export const ID_CARS=PACKS.flatMap(p=>p.cars);
export const ID_PAINT=Object.assign({},...PACKS.map(p=>p.paint));
export const ID_ART=Object.assign({},...PACKS.map(p=>p.art));
export const ID_FILES=PACKS.map(p=>[p.cars.map(c=>c.key).join(' '),p.load]);
