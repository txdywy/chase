// The garage's cars by the file that models them. The first ones are part of the game; the rest are
// fetched when a car is chosen, joins a race or was the last one driven, so that a long car list
// costs nothing until it is used.
import {addRoadCars} from './roadmodels.js?v=37';

import {NFT_FILES} from './roadnft-registry.js?v=1';
import {ID_FILES} from './roadid-registry.js?v=1';
import {HUNDRED_FILES} from './road100-registry.js?v=1';
const FILES=[
 ...NFT_FILES,...ID_FILES,...HUNDRED_FILES,
 ['veneno-nft',()=>import('./roadnft.js?v=1')],
 ['e30 nsx golf',()=>import('./road26.js?v=3')],
 ['r32 z240 targa',()=>import('./road26b.js?v=2')],
 ['s1 k720 j2000',()=>import('./road26c.js?v=2')],
 ['demon f100 cobra',()=>import('./road26d.js?v=2')],
 ['javelin fleetline bronco',()=>import('./road26e.js?v=2')],
 ['huayra p312 rockster',()=>import('./road26f.js?v=3')],
 ['supra itr e36 etype',()=>import('./road25b.js?v=1')],
 ['e46 gt40',()=>import('./road25c.js?v=1')],
 ['charger cobrar',()=>import('./road25d.js?v=1')],
 ['typhoon ss454',()=>import('./road25e.js?v=1')],
 ['sr5 brookwood',()=>import('./road25f.js?v=1')],
 ['miura fox93',()=>import('./road25g.js?v=1')],
 ['cuda',()=>import('./road25h.js?v=1')],
 ['tradesman',()=>import('./road25i.js?v=1')],
 ['jesko',()=>import('./road25j.js?v=1')],
 ['mcf1',()=>import('./road24.js?v=1')],
 ['ss69 boss302',()=>import('./road24b.js?v=1')],
 ['g63',()=>import('./road24c.js?v=1')],
 ['impala monte',()=>import('./road24d.js?v=1')],
 ['c10',()=>import('./road24e.js?v=1')],
 ['w200',()=>import('./road24f.js?v=1')],
 ['wagon',()=>import('./road24g.js?v=1')],
 ['lincoln',()=>import('./road24h.js?v=1')],
 ['kawabug',()=>import('./road24i.js?v=1')],
 ['s964',()=>import('./road23.js?v=1')],
 ['mangusta',()=>import('./road23b.js?v=1')],
 ['snova',()=>import('./road23c.js?v=1')],
 ['camaro67',()=>import('./road22.js?v=1')],
 ['vette',()=>import('./road22b.js?v=1')],
 ['bosshoss',()=>import('./road22c.js?v=1')],
 ['willys',()=>import('./road22d.js?v=1')],
 ['ford32',()=>import('./road22e.js?v=1')],
 ['delivery',()=>import('./road22f.js?v=1')],
 ['fleetside',()=>import('./road22g.js?v=1')],
 ['hauler',()=>import('./road22h.js?v=1')],
 ['grosser',()=>import('./road25k.js?v=1')],
 ['eldorado',()=>import('./road21.js?v=1')],
 ['raptor',()=>import('./road21b.js?v=1')],
 ['mb44',()=>import('./road21c.js?v=1')],
 ['thunder',()=>import('./road21d.js?v=1')],
 ['tvbat',()=>import('./road21e.js?v=1')],
 ['mustang67',()=>import('./road20.js?v=1')],
 ['steampunk',()=>import('./road19.js?v=1')],
 ['customvw',()=>import('./road19b.js?v=1')],
 ['texas',()=>import('./road18.js?v=1')],
 ['tbird',()=>import('./road18b.js?v=2')],
 ['cougar',()=>import('./road18c.js?v=1')],
 ['silhouette',()=>import('./road18d.js?v=1')],
 ['cheetah',()=>import('./road18e.js?v=1')],
 ['firebird',()=>import('./road18f.js?v=2')],
 ['barracuda',()=>import('./road18g.js?v=1')],
 ['kingkuda',()=>import('./road17.js?v=1')],
 ['heavychevy',()=>import('./road17.js?v=1')],
 ['cabbin',()=>import('./road17b.js?v=1')],
 ['tntbird',()=>import('./road16.js?v=1')],
 ['lightfire',()=>import('./road16.js?v=1')],
 ['torino',()=>import('./road16b.js?v=1')],
 ['goat64',()=>import('./road16c.js?v=1')],
 ['champ63',()=>import('./road16d.js?v=1')],
 ['gmc64',()=>import('./road16e.js?v=1')],
 ['gt293',()=>import('./road16f.js?v=1')],
 ['longgone',()=>import('./road16g.js?v=1')],
 ['convoy',()=>import('./road16h.js?v=1')],
 ['dairy',()=>import('./road16i.js?v=1')],
 ['fury58',()=>import('./road15.js?v=1')],
 ['elcamino',()=>import('./road15b.js?v=1')],
 ['airflow',()=>import('./road15c.js?v=1')],
 ['greenwood',()=>import('./road15d.js?v=1')],
 ['haulflame',()=>import('./road15e.js?v=1')],
 ['f499 p4',()=>import('./road25.js?v=1')],
 // (the F40 and the 22B are part of the game, but what is under their lids is not)
 ['nova p959 f40',()=>import('./road26g.js?v=2')],
 ['ht fd 22b',()=>import('./road26h.js?v=2')],
];
const file=new Map(FILES.flatMap(([keys,get])=>{const f={get,job:null,here:false};return keys.split(' ').map(k=>[k,f]);}));
// (a failed download is tried again the next time the car is asked for)
const load=f=>f.job??=f.get().then(m=>{addRoadCars(m.pack);f.here=true;}).catch(e=>{f.job=null;throw e;});

const missing=teams=>[...new Set(teams.map(t=>file.get(t.road?.key)).filter(f=>f&&!f.here))];
export const carsReady=teams=>!missing(teams).length;
export const loadCars=teams=>Promise.all(missing(teams).map(load));
