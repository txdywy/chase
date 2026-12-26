// Physical NFT redemption packs: metadata eager, individual meshes lazy.
import {CARS as C0,PAINT as P0,ART as A0} from './roadnft-s1-data.js?v=1';
import {CARS as C1,PAINT as P1,ART as A1} from './roadnft-s2-data.js?v=1';
import {CARS as C2,PAINT as P2,ART as A2} from './roadnft-s3-data.js?v=1';
import {CARS as C3,PAINT as P3,ART as A3} from './roadnft-s4-data.js?v=1';
import {CARS as C4,PAINT as P4,ART as A4} from './roadnft-s5-data.js?v=2';
import {CARS as C5,PAINT as P5,ART as A5} from './roadnft-s6-data.js?v=2';
import {CARS as C6,PAINT as P6,ART as A6} from './roadnft-s7-data.js?v=1';
import {CARS as C7,PAINT as P7,ART as A7} from './roadnft-s8-data.js?v=2';
import {CARS as C8,PAINT as P8,ART as A8} from './roadnft-s9-data.js?v=1';
import {CARS as C9,PAINT as P9,ART as A9} from './roadnft-s10-data.js?v=1';
import {CARS as C10,PAINT as P10,ART as A10} from './roadnft-special-data.js?v=2';
export const NFT_CARS=[C0,C1,C2,C3,C4,C5,C6,C7,C8,C9,C10].flatMap((cars,i)=>cars.map(c=>({...c,estimated:c.estimated??true,nftDrop:i<10?'Series '+(i+1):'主题/年度限定'})));
export const NFT_PAINT=Object.assign({},P0,P1,P2,P3,P4,P5,P6,P7,P8,P9,P10);
export const NFT_ART=Object.assign({},A0,A1,A2,A3,A4,A5,A6,A7,A8,A9,A10);
export const NFT_FILES=[
 [C0.map(c=>c.key).join(' '),()=>import('./roadnft-s1.js?v=2')],
 [C1.map(c=>c.key).join(' '),()=>import('./roadnft-s2.js?v=1')],
 [C2.map(c=>c.key).join(' '),()=>import('./roadnft-s3.js?v=1')],
 [C3.map(c=>c.key).join(' '),()=>import('./roadnft-s4.js?v=1')],
 [C4.map(c=>c.key).join(' '),()=>import('./roadnft-s5.js?v=2')],
 [C5.map(c=>c.key).join(' '),()=>import('./roadnft-s6.js?v=2')],
 [C6.map(c=>c.key).join(' '),()=>import('./roadnft-s7.js?v=1')],
 [C7.map(c=>c.key).join(' '),()=>import('./roadnft-s8.js?v=2')],
 [C8.map(c=>c.key).join(' '),()=>import('./roadnft-s9.js?v=1')],
 [C9.map(c=>c.key).join(' '),()=>import('./roadnft-s10.js?v=2')],
 [C10.map(c=>c.key).join(' '),()=>import('./roadnft-special.js?v=2')],
];
