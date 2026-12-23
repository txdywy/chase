// Physical NFT redemption packs: metadata eager, individual meshes lazy.
import {CARS as C0,PAINT as P0,ART as A0} from './roadnft-s1-data.js?v=1';
import {CARS as C1,PAINT as P1,ART as A1} from './roadnft-s2-data.js?v=1';
import {CARS as C2,PAINT as P2,ART as A2} from './roadnft-s3-data.js?v=1';
import {CARS as C3,PAINT as P3,ART as A3} from './roadnft-s4-data.js?v=1';
import {CARS as C4,PAINT as P4,ART as A4} from './roadnft-s5-data.js?v=1';
export const NFT_CARS=[C0,C1,C2,C3,C4].flatMap((cars,i)=>cars.map(c=>({...c,nftDrop:'Series '+(i+1)})));
export const NFT_PAINT=Object.assign({},P0,P1,P2,P3,P4);
export const NFT_ART=Object.assign({},A0,A1,A2,A3,A4);
export const NFT_FILES=[
 [C0.map(c=>c.key).join(' '),()=>import('./roadnft-s1.js?v=1')],
 [C1.map(c=>c.key).join(' '),()=>import('./roadnft-s2.js?v=1')],
 [C2.map(c=>c.key).join(' '),()=>import('./roadnft-s3.js?v=1')],
 [C3.map(c=>c.key).join(' '),()=>import('./roadnft-s4.js?v=1')],
 [C4.map(c=>c.key).join(' '),()=>import('./roadnft-s5.js?v=1')],
];
