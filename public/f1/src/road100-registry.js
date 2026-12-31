// Physical Hot Wheels 100% collector releases. Register only verified, modelled
// road-car editions. Full mesh packs are dynamic imports (no modulepreload).
// Each entry: {cars:CARS,paint:PAINT,art:ART,load:()=>dynamicImporter()}.
// CARS use stable numeric id, key, physicalSku, physicalEdition, hundredReleaseYear
// (toy year; year remains prototype year), series:'100% 限定', ordinary road spec.
// Pack meshes retain the roadmodels.js pack contract. Do not put gallery-only
// motorcycles, boats, trailers or transformations in this racing registry.
import {CARS as C0,PAINT as P0,ART as A0} from './road100-early-a-data.js?v=1';
import {CARS as C1,PAINT as P1,ART as A1} from './road100-99-a-data.js?v=1';
import {CARS as C2,PAINT as P2,ART as A2} from './road100-mid-a-data.js?v=1';
import {CARS as C3,PAINT as P3,ART as A3} from './road100-late-a-data.js?v=1';
import {CARS as C4,PAINT as P4,ART as A4} from './road100-late-b-data.js?v=1';
import {CARS as C5,PAINT as P5,ART as A5} from './road100-99-b-data.js?v=1';
import {CARS as C6,PAINT as P6,ART as A6} from './road100-mid-b-data.js?v=1';
import {CARS as C7,PAINT as P7,ART as A7} from './road100-early-b-data.js?v=1';
import {CARS as C8,PAINT as P8,ART as A8} from './road100-early-c-data.js?v=2';
import {CARS as C9,PAINT as P9,ART as A9} from './road100-99-c-data.js?v=1';
import {CARS as C10,PAINT as P10,ART as A10} from './road100-mid-c-data.js?v=1';
import {CARS as C11,PAINT as P11,ART as A11} from './road100-late-c-data.js?v=1';
import {CARS as C12,PAINT as P12,ART as A12} from './road100-99-d-data.js?v=1';
import {CARS as C13,PAINT as P13,ART as A13} from './road100-early-d-data.js?v=1';
import {CARS as C14,PAINT as P14,ART as A14} from './road100-mid-d-data.js?v=1';
import {CARS as C15,PAINT as P15,ART as A15} from './road100-late-d-data.js?v=1';
import {CARS as C16,PAINT as P16,ART as A16} from './road100-mid-e-data.js?v=1';
import {CARS as C17,PAINT as P17,ART as A17} from './road100-late-e-data.js?v=1';
import {CARS as C18,PAINT as P18,ART as A18} from './road100-early-e-data.js?v=2';
import {CARS as C19,PAINT as P19,ART as A19} from './road100-99-e-data.js?v=1';
import {CARS as C20,PAINT as P20,ART as A20} from './road100-early-f-data.js?v=1';
import {CARS as C21,PAINT as P21,ART as A21} from './road100-99-f-data.js?v=2';
import {CARS as C22,PAINT as P22,ART as A22} from './road100-mid-f-data.js?v=1';
import {CARS as C23,PAINT as P23,ART as A23} from './road100-late-f-data.js?v=2';
import {CARS as C24,PAINT as P24,ART as A24} from './road100-mid-g-data.js?v=2';
import {CARS as C25,PAINT as P25,ART as A25} from './road100-late-g-data.js?v=2';
import {CARS as C26,PAINT as P26,ART as A26} from './road100-preferred-g-data.js?v=2';
import {CARS as C27,PAINT as P27,ART as A27} from './road100-preferred-h-data.js?v=1';
import {CARS as C28,PAINT as P28,ART as A28} from './road100-preferred-i-data.js?v=1';
import {CARS as C29,PAINT as P29,ART as A29} from './road100-preferred-j-data.js?v=1';
import {CARS as C30,PAINT as P30,ART as A30} from './road100-preferred-k-data.js?v=2';
import {CARS as C31,PAINT as P31,ART as A31} from './road100-preferred-l-data.js?v=2';
import {CARS as C32,PAINT as P32,ART as A32} from './road100-preferred-m-data.js?v=2';
import {CARS as C33,PAINT as P33,ART as A33} from './road100-preferred-n-data.js?v=1';
import {CARS as C34,PAINT as P34,ART as A34} from './road100-preferred-o-data.js?v=2';
import {CARS as C35,PAINT as P35,ART as A35} from './road100-preferred-p-data.js?v=1';
import {CARS as C36,PAINT as P36,ART as A36} from './road100-preferred-q-data.js?v=2';
import {CARS as C37,PAINT as P37,ART as A37} from './road100-preferred-r-data.js?v=2';
import {CARS as C38,PAINT as P38,ART as A38} from './road100-preferred-s-data.js?v=2';
import {CARS as C39,PAINT as P39,ART as A39} from './road100-preferred-t-data.js?v=1';
import {CARS as C40,PAINT as P40,ART as A40} from './road100-preferred-u-data.js?v=1';
import {CARS as C41,PAINT as P41,ART as A41} from './road100-preferred-v-data.js?v=1';
import {CARS as C42,PAINT as P42,ART as A42} from './road100-preferred-w-data.js?v=2';
import {CARS as C43,PAINT as P43,ART as A43} from './road100-preferred-x-data.js?v=2';
import {CARS as C44,PAINT as P44,ART as A44} from './road100-preferred-y-data.js?v=2';
import {CARS as C45,PAINT as P45,ART as A45} from './road100-preferred-z-data.js?v=2';
import {CARS as C46,PAINT as P46,ART as A46} from './road100-preferred-aa-data.js?v=2';
import {CARS as C47,PAINT as P47,ART as A47} from './road100-preferred-ab-data.js?v=2';
import {CARS as C48,PAINT as P48,ART as A48} from './road100-preferred-ac-data.js?v=2';
import {CARS as C49,PAINT as P49,ART as A49} from './road100-preferred-ad-data.js?v=1';
import {CARS as C50,PAINT as P50,ART as A50} from './road100-preferred-ae-data.js?v=2';
import {CARS as C51,PAINT as P51,ART as A51} from './road100-preferred-af-data.js?v=1';
import {CARS as C52,PAINT as P52,ART as A52} from './road100-preferred-ag-data.js?v=2';
import {CARS as C53,PAINT as P53,ART as A53} from './road100-preferred-ah-data.js?v=1';
import {CARS as C54,PAINT as P54,ART as A54} from './road100-preferred-ai-data.js?v=1';
import {CARS as C55,PAINT as P55,ART as A55} from './road100-preferred-aj-data.js?v=1';
import {CARS as C56,PAINT as P56,ART as A56} from './road100-preferred-ak-data.js?v=1';
import {CARS as C57,PAINT as P57,ART as A57} from './road100-preferred-al-data.js?v=2';
import {CARS as C58,PAINT as P58,ART as A58} from './road100-preferred-am-data.js?v=2';
import {CARS as C59,PAINT as P59,ART as A59} from './road100-preferred-an-data.js?v=1';
import {CARS as C60,PAINT as P60,ART as A60} from './road100-preferred-ao-data.js?v=1';
import {CARS as C61,PAINT as P61,ART as A61} from './road100-preferred-ap-data.js?v=2';
import {CARS as C62,PAINT as P62,ART as A62} from './road100-preferred-aq-data.js?v=1';
import {CARS as C63,PAINT as P63,ART as A63} from './road100-preferred-ar-data.js?v=2';
import {CARS as C64,PAINT as P64,ART as A64} from './road100-preferred-as-data.js?v=1';
import {CARS as C65,PAINT as P65,ART as A65} from './road100-preferred-at-data.js?v=2';
import {CARS as F1C,ART as F1A} from './road100-fine-1-data.js?v=3';
import {CARS as F2C,ART as F2A,COATS as F2P} from './road100-fine-2-data.js?v=1';
import {CARS as F3C,ART as F3A} from './road100-fine-3-data.js?v=2';
import {CARS as F4C,ART as F4A} from './road100-fine-4-data.js?v=2';
import {CARS as F5C,ART as F5A} from './road100-fine-5-data.js?v=2';
import {CARS as F6C,ART as F6A} from './road100-fine-6-data.js?v=2';
import {CARS as F7C,ART as F7A} from './road100-fine-7-data.js?v=2';
import {CARS as F8C,ART as F8A} from './road100-fine-8-data.js?v=2';
import {CARS as F9C,ART as F9A} from './road100-fine-9-data.js?v=2';
import {CARS as F10C,ART as F10A} from './road100-fine-10-data.js?v=1';
import {CARS as F11C,ART as F11A} from './road100-fine-11-data.js?v=3';
import {CARS as F12C,ART as F12A} from './road100-fine-12-data.js?v=2';
import {CARS as F13C,ART as F13A,COATS as F13P} from './road100-fine-13-data.js?v=2';
import {CARS as F14C,ART as F14A} from './road100-fine-14-data.js?v=2';
import {CARS as F15C,ART as F15A} from './road100-fine-15-data.js?v=2';
import {CARS as F16C,ART as F16A} from './road100-fine-16-data.js?v=2';
import {CARS as F17C,ART as F17A} from './road100-fine-17-data.js?v=2';
import {CARS as F18C,ART as F18A} from './road100-fine-18-data.js?v=1';
import {CARS as F19C,ART as F19A,COATS as F19P} from './road100-fine-19-data.js?v=2';
import {CARS as F20C,ART as F20A} from './road100-fine-20-data.js?v=1';
import {CARS as F21C,ART as F21A} from './road100-fine-21-data.js?v=1';
import {CARS as F22C,ART as F22A} from './road100-fine-22-data.js?v=1';
import {CARS as F23C,ART as F23A} from './road100-fine-23-data.js?v=1';
import {CARS as FPC,ART as FPA} from './road100-fine-pony-data.js?v=1';
import {CARS as C66,PAINT as P66,ART as A66} from './road100-preferred-au-data.js?v=1';
import {CARS as C67,PAINT as P67,ART as A67} from './road100-preferred-av-data.js?v=1';
import {CARS as C68,PAINT as P68,ART as A68} from './road100-preferred-aw-data.js?v=2';
import {CARS as C69,PAINT as P69,ART as A69} from './road100-preferred-ax-data.js?v=1';
import {CARS as C70,PAINT as P70,ART as A70} from './road100-preferred-ay-data.js?v=1';
import {CARS as C71,PAINT as P71,ART as A71} from './road100-preferred-az-data.js?v=2';
import {CARS as C72,PAINT as P72,ART as A72} from './road100-preferred-ba-data.js?v=2';
import {CARS as C73,PAINT as P73,ART as A73} from './road100-preferred-bb-data.js?v=1';
import {CARS as C74,PAINT as P74,ART as A74} from './road100-preferred-bc-data.js?v=2';
const PACKS=[
 {cars:C0,paint:P0,art:A0,load:()=>import('./road100-early-a.js?v=1')},
 {cars:C1,paint:P1,art:A1,load:()=>import('./road100-99-a.js?v=2')},
 {cars:C2,paint:P2,art:A2,load:()=>import('./road100-mid-a.js?v=1')},
 {cars:C3,paint:P3,art:A3,load:()=>import('./road100-late-a.js?v=1')},
 {cars:C7,paint:P7,art:A7,load:()=>import('./road100-early-b.js?v=1')},
 {cars:C5,paint:P5,art:A5,load:()=>import('./road100-99-b.js?v=1')},
 {cars:C6,paint:P6,art:A6,load:()=>import('./road100-mid-b.js?v=1')},
 {cars:C4,paint:P4,art:A4,load:()=>import('./road100-late-b.js?v=1')},
 {cars:C8,paint:P8,art:A8,load:()=>import('./road100-early-c.js?v=4')},
 {cars:C9,paint:P9,art:A9,load:()=>import('./road100-99-c.js?v=1')},
 {cars:C10,paint:P10,art:A10,load:()=>import('./road100-mid-c.js?v=1')},
 {cars:C11,paint:P11,art:A11,load:()=>import('./road100-late-c.js?v=1')},
 {cars:C12,paint:P12,art:A12,load:()=>import('./road100-99-d.js?v=1')},
 {cars:C13,paint:P13,art:A13,load:()=>import('./road100-early-d.js?v=1')},
 {cars:C14,paint:P14,art:A14,load:()=>import('./road100-mid-d.js?v=1')},
 {cars:C15,paint:P15,art:A15,load:()=>import('./road100-late-d.js?v=1')},
 {cars:C16,paint:P16,art:A16,load:()=>import('./road100-mid-e.js?v=1')},
 {cars:C17,paint:P17,art:A17,load:()=>import('./road100-late-e.js?v=1')},
 {cars:C18,paint:P18,art:A18,load:()=>import('./road100-early-e.js?v=4')},
 {cars:C19,paint:P19,art:A19,load:()=>import('./road100-99-e.js?v=1')},
 {cars:C20,paint:P20,art:A20,load:()=>import('./road100-early-f.js?v=1')},
 {cars:C21,paint:P21,art:A21,load:()=>import('./road100-99-f.js?v=4')},
 {cars:C22,paint:P22,art:A22,load:()=>import('./road100-mid-f.js?v=2')},
 {cars:C23,paint:P23,art:A23,load:()=>import('./road100-late-f.js?v=4')},
 {cars:C24,paint:P24,art:A24,load:()=>import('./road100-mid-g.js?v=4')},
 {cars:C25,paint:P25,art:A25,load:()=>import('./road100-late-g.js?v=5')},
 {cars:C26,paint:P26,art:A26,load:()=>import('./road100-preferred-g.js?v=5')},
 {cars:C27,paint:P27,art:A27,load:()=>import('./road100-preferred-h.js?v=2')},
 {cars:C28,paint:P28,art:A28,load:()=>import('./road100-preferred-i.js?v=1')},
 {cars:C29,paint:P29,art:A29,load:()=>import('./road100-preferred-j.js?v=1')},
 {cars:C30,paint:P30,art:A30,load:()=>import('./road100-preferred-k.js?v=4')},
 {cars:C31,paint:P31,art:A31,load:()=>import('./road100-preferred-l.js?v=4')},
 {cars:C32,paint:P32,art:A32,load:()=>import('./road100-preferred-m.js?v=4')},
 {cars:C33,paint:P33,art:A33,load:()=>import('./road100-preferred-n.js?v=1')},
 {cars:C34,paint:P34,art:A34,load:()=>import('./road100-preferred-o.js?v=5')},
 {cars:C35,paint:P35,art:A35,load:()=>import('./road100-preferred-p.js?v=1')},
 {cars:C36,paint:P36,art:A36,load:()=>import('./road100-preferred-q.js?v=5')},
 {cars:C37,paint:P37,art:A37,load:()=>import('./road100-preferred-r.js?v=3')},
 {cars:C38,paint:P38,art:A38,load:()=>import('./road100-preferred-s.js?v=4')},
 {cars:C39,paint:P39,art:A39,load:()=>import('./road100-preferred-t.js?v=1')},
 {cars:C40,paint:P40,art:A40,load:()=>import('./road100-preferred-u.js?v=1')},
 {cars:C41,paint:P41,art:A41,load:()=>import('./road100-preferred-v.js?v=3')},
 {cars:C42,paint:P42,art:A42,load:()=>import('./road100-preferred-w.js?v=4')},
 {cars:C43,paint:P43,art:A43,load:()=>import('./road100-preferred-x.js?v=4')},
 {cars:C44,paint:P44,art:A44,load:()=>import('./road100-preferred-y.js?v=4')},
 {cars:C45,paint:P45,art:A45,load:()=>import('./road100-preferred-z.js?v=4')},
 {cars:C46,paint:P46,art:A46,load:()=>import('./road100-preferred-aa.js?v=4')},
 {cars:C47,paint:P47,art:A47,load:()=>import('./road100-preferred-ab.js?v=4')},
 {cars:C48,paint:P48,art:A48,load:()=>import('./road100-preferred-ac.js?v=4')},
 {cars:C49,paint:P49,art:A49,load:()=>import('./road100-preferred-ad.js?v=1')},
 {cars:C50,paint:P50,art:A50,load:()=>import('./road100-preferred-ae.js?v=4')},
 {cars:C51,paint:P51,art:A51,load:()=>import('./road100-preferred-af.js?v=1')},
 {cars:C52,paint:P52,art:A52,load:()=>import('./road100-preferred-ag.js?v=4')},
 {cars:C53,paint:P53,art:A53,load:()=>import('./road100-preferred-ah.js?v=4')},
 {cars:C54,paint:P54,art:A54,load:()=>import('./road100-preferred-ai.js?v=2')},
 {cars:C55,paint:P55,art:A55,load:()=>import('./road100-preferred-aj.js?v=1')},
 {cars:C56,paint:P56,art:A56,load:()=>import('./road100-preferred-ak.js?v=1')},
 {cars:C57,paint:P57,art:A57,load:()=>import('./road100-preferred-al.js?v=4')},
 {cars:C58,paint:P58,art:A58,load:()=>import('./road100-preferred-am.js?v=4')},
 {cars:C59,paint:P59,art:A59,load:()=>import('./road100-preferred-an.js?v=1')},
 {cars:C60,paint:P60,art:A60,load:()=>import('./road100-preferred-ao.js?v=1')},
 {cars:C61,paint:P61,art:A61,load:()=>import('./road100-preferred-ap.js?v=4')},
 {cars:C62,paint:P62,art:A62,load:()=>import('./road100-preferred-aq.js?v=1')},
 {cars:C63,paint:P63,art:A63,load:()=>import('./road100-preferred-ar.js?v=4')},
 {cars:C64,paint:P64,art:A64,load:()=>import('./road100-preferred-as.js?v=1')},
 {cars:C65,paint:P65,art:A65,load:()=>import('./road100-preferred-at.js?v=4')},
 {cars:C66,paint:P66,art:A66,load:()=>import('./road100-preferred-au.js?v=1')},
 {cars:C67,paint:P67,art:A67,load:()=>import('./road100-preferred-av.js?v=1')},
 {cars:C68,paint:P68,art:A68,load:()=>import('./road100-preferred-aw.js?v=2')},
 {cars:C69,paint:P69,art:A69,load:()=>import('./road100-preferred-ax.js?v=1')},
 {cars:C70,paint:P70,art:A70,load:()=>import('./road100-preferred-ay.js?v=1')},
 {cars:C71,paint:P71,art:A71,load:()=>import('./road100-preferred-az.js?v=2')},
 {cars:C72,paint:P72,art:A72,load:()=>import('./road100-preferred-ba.js?v=2')},
 {cars:C73,paint:P73,art:A73,load:()=>import('./road100-preferred-bb.js?v=1')},
 {cars:C74,paint:P74,art:A74,load:()=>import('./road100-preferred-bc.js?v=2')},
];

// Castings redrawn since: what changes in the entry of each car (dimensions, tyres, bay), its artwork where that is drawn anew, and the
// file with its new mesh, which counts instead of the one above; coats: another paint for the finish of the casting itself.
const REFINED=[
 {cars:F1C,art:F1A,load:()=>import('./road100-fine-1.js?v=5')},
 {cars:F2C,art:F2A,coats:F2P,load:()=>import('./road100-fine-2.js?v=3')},
 {cars:F3C,art:F3A,load:()=>import('./road100-fine-3.js?v=5')},
 {cars:F4C,art:F4A,load:()=>import('./road100-fine-4.js?v=5')},
 {cars:F5C,art:F5A,load:()=>import('./road100-fine-5.js?v=4')},
 {cars:F6C,art:F6A,load:()=>import('./road100-fine-6.js?v=4')},
 {cars:F7C,art:F7A,load:()=>import('./road100-fine-7.js?v=3')},
 {cars:F8C,art:F8A,load:()=>import('./road100-fine-8.js?v=4')},
 {cars:F9C,art:F9A,load:()=>import('./road100-fine-9.js?v=3')},
 {cars:F10C,art:F10A,load:()=>import('./road100-fine-10.js?v=3')},
 {cars:F11C,art:F11A,load:()=>import('./road100-fine-11.js?v=4')},
 {cars:F12C,art:F12A,load:()=>import('./road100-fine-12.js?v=2')},
 {cars:F13C,art:F13A,coats:F13P,load:()=>import('./road100-fine-13.js?v=3')},
 {cars:F14C,art:F14A,load:()=>import('./road100-fine-14.js?v=2')},
 {cars:F15C,art:F15A,load:()=>import('./road100-fine-15.js?v=4')},
 {cars:F16C,art:F16A,load:()=>import('./road100-fine-16.js?v=2')},
 {cars:F17C,art:F17A,load:()=>import('./road100-fine-17.js?v=2')},
 {cars:F18C,art:F18A,load:()=>import('./road100-fine-18.js?v=2')},
 {cars:F19C,art:F19A,coats:F19P,load:()=>import('./road100-fine-19.js?v=2')},
 {cars:F20C,art:F20A,load:()=>import('./road100-fine-20.js?v=3')},
 {cars:F21C,art:F21A,load:()=>import('./road100-fine-21.js?v=1')},
 {cars:F22C,art:F22A,load:()=>import('./road100-fine-22.js?v=1')},
 {cars:F23C,art:F23A,load:()=>import('./road100-fine-23.js?v=1')},
 {cars:FPC,art:FPA,load:()=>import('./road100-fine-pony.js?v=1')},
];

// (roadfinish.js paints parts of some of these cars by their number, in the measures of the older mesh; the redrawn ones carry all in their artwork)
const NO_FINISH=1999;

const rolling=t=>{const [,w,a]=/(\d+)\/(\d+)/.exec(t.rear);return t.rimR*.0127+w*a/1e5;};
export function makeHundredRegistry(packs,refined=[]){
 const cars=[],paint={},art={},files=[],ids=new Set(),keys=new Set(),editions=new Set();
 for(const pack of packs){
  if(!Array.isArray(pack.cars)||!pack.paint||!pack.art||typeof pack.load!=='function')throw new Error('Invalid 100% pack metadata');
  for(const c of pack.cars){
   if(!Number.isInteger(c.id)||c.id<2000||typeof c.key!=='string'||!c.key||!c.physicalSku||!c.physicalEdition||!Number.isInteger(c.hundredReleaseYear)||c.series!=='100% 限定'||
    c.kind&&!['car','car-with-trailer'].includes(c.kind))throw new Error('Invalid 100% road edition '+c.key);
   if(ids.has(c.id)||keys.has(c.key)||editions.has(c.physicalEdition))throw new Error('Duplicate 100% physical edition '+c.key);
   const p=pack.paint[c.key];
   if(!p||p.id!==c.id||!Array.isArray(p.finishes)||p.finishes.length<3||p.finishes.length>4||
     p.finishes.some(f=>f.art&&typeof pack.art[c.key]?.[f.art-1]!=='function'))throw new Error('Invalid 100% finish registration '+c.key);
   ids.add(c.id);keys.add(c.key);editions.add(c.physicalEdition);
   cars.push(c);paint[c.key]=p;if(pack.art[c.key])art[c.key]=pack.art[c.key];
  }
  files.push([pack.cars.map(c=>c.key).join(' '),pack.load]);
 }
 for(const pack of refined){
  for(const {key,...change} of pack.cars){
   const i=cars.findIndex(c=>c.key===key);
   if(i<0||change.id||change.open&&!cars[i].open)throw new Error('Invalid refined 100% casting '+key);
   // (the axle's own ratio follows a rear tyre of another size, so that the car keeps its speeds in the gears)
   const was=cars[i],turn=change.tyres&&was.ratios&&!change.ratios?rolling(change.tyres)/rolling(was.tyres):1;
   cars[i]={...was,...change,...turn!==1&&{ratios:{...was.ratios,final:+(was.ratios.final*turn).toFixed(3)}}};paint[key]={...paint[key],finish:NO_FINISH,...pack.coats?.[key]&&{finishes:paint[key].finishes.map(f=>f.art?{...f,...pack.coats[key]}:f)}};if(pack.art?.[key])art[key]=pack.art[key];
  }
  files.push([pack.cars.map(c=>c.key).join(' '),pack.load]);
 }
 return {cars,paint,art,files};
}
const reg=makeHundredRegistry(PACKS,REFINED);
export const HUNDRED_CARS=reg.cars;
export const HUNDRED_PAINT=reg.paint;
export const HUNDRED_ART=reg.art;
export const HUNDRED_FILES=reg.files;
