// Derive the collector gallery from the immutable checkout's actual roster.
// Legacy shards retain their historical 37-way coverage. New galleries keep
// about six models per job, allowing all physical editions to be captured.
// With the directory of an earlier, tested checkout as its argument it plans only
// the cars that differ from it (gallery-affected.mjs says how that is told).
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {affected,snapshot} from './gallery-affected.mjs';
import {ROAD_TEAMS} from '../public/f1/src/roadcar.js?v=28';
export function galleryMatrix(teams,ids=null){
 const physical=teams.filter(t=>t.road.series==='100% 限定');
 if(new Set(physical.map(t=>t.id)).size!==physical.length)throw Error('Duplicate collector ID');
 const matrix=[...['chase','f1','screens','perf'].map(suite=>({suite,part:'1/1'}))];
 if(ids)for(let i=0;i<ids.length;i+=6)matrix.push({suite:'gallery',part:'ids:'+ids.slice(i,i+6).join(',')});
 else{
  // (about nine to a job, as the list grows)
  const legacy=Math.max(37,Math.ceil((teams.length-physical.length)/9));
  for(let i=1;i<=legacy;i++)matrix.push({suite:'gallery',part:i+'/'+legacy});
  // GitHub's per-job matrix ceiling is 256; cap below it while preserving all
  // IDs via round-robin test selection. At 1200+ models raise timeout separately
  // if measured browser activity requires it.
  const count=Math.min(200,250-legacy,Math.ceil(physical.length/6));
  for(let i=1;i<=count;i++)matrix.push({suite:'gallery',part:'hundred:'+i+'/'+count});
 }
 for(let i=1;i<=2;i++)matrix.push({suite:'gallery',part:'mobile:'+i+'/2'});
 return {include:matrix};
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 let pick=null;
 if(process.argv[2]){
  const {all,ids}=affected(await snapshot(resolve(process.argv[2])),await snapshot(resolve(fileURLToPath(import.meta.url),'../..')));
  console.error(all.length?'Every car: they share '+all.join(', '):ids.length+' of '+ROAD_TEAMS.length+' cars: '+ids.join(' '));
  if(!all.length)pick=ids;
 }
 console.log(JSON.stringify(galleryMatrix(ROAD_TEAMS,pick)));
}
