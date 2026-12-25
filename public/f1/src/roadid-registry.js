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
import {CARS as C20a,PAINT as P20a,ART as A20a} from './roadid-20a-data.js?v=1';
import {CARS as C20b,PAINT as P20b,ART as A20b} from './roadid-20b-data.js?v=1';
import {CARS as C20c,PAINT as P20c,ART as A20c} from './roadid-20c-data.js?v=1';
import {CARS as C21a,PAINT as P21a,ART as A21a} from './roadid-21a-data.js?v=1';
import {CARS as C21b,PAINT as P21b,ART as A21b} from './roadid-21b-data.js?v=1';
import {CARS as C21c,PAINT as P21c,ART as A21c} from './roadid-21c-data.js?v=1';
import {CARS as C22a,PAINT as P22a,ART as A22a} from './roadid-22a-data.js?v=1';
import {CARS as C22b,PAINT as P22b,ART as A22b} from './roadid-22b-data.js?v=1';
const PACKS=[{cars:C18,paint:P18,art:A18,load:()=>import('./roadid-18.js?v=1')},
 {cars:C19a,paint:P19a,art:A19a,load:()=>import('./roadid-19a.js?v=2')},
 {cars:C19b,paint:P19b,art:A19b,load:()=>import('./roadid-19b.js?v=2')},
 {cars:C19c,paint:P19c,art:A19c,load:()=>import('./roadid-19c.js?v=2')},
 {cars:C19d,paint:P19d,art:A19d,load:()=>import('./roadid-19d.js?v=1')},
 {cars:C19e,paint:P19e,art:A19e,load:()=>import('./roadid-19e.js?v=1')},
 {cars:C19f,paint:P19f,art:A19f,load:()=>import('./roadid-19f.js?v=2')},
 {cars:C20a,paint:P20a,art:A20a,load:()=>import('./roadid-20a.js?v=3')},
 {cars:C20b,paint:P20b,art:A20b,load:()=>import('./roadid-20b.js?v=3')},
 {cars:C20c,paint:P20c,art:A20c,load:()=>import('./roadid-20c.js?v=2')},
 {cars:C21a,paint:P21a,art:A21a,load:()=>import('./roadid-21a.js?v=3')},
 {cars:C21b,paint:P21b,art:A21b,load:()=>import('./roadid-21b.js?v=1')},
 {cars:C21c,paint:P21c,art:A21c,load:()=>import('./roadid-21c.js?v=1')},
 {cars:C22a,paint:P22a,art:A22a,load:()=>import('./roadid-22a.js?v=3')},
 {cars:C22b,paint:P22b,art:A22b,load:()=>import('./roadid-22b.js?v=2')}];
export const ID_CARS=PACKS.flatMap(p=>p.cars);
export const ID_PAINT=Object.assign({},...PACKS.map(p=>p.paint));
export const ID_ART=Object.assign({},...PACKS.map(p=>p.art));
export const ID_FILES=PACKS.map(p=>[p.cars.map(c=>c.key).join(' '),p.load]);
