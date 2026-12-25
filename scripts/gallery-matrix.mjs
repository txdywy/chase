// Derive the collector gallery from the immutable checkout's actual roster.
// Legacy shards retain their historical 37-way coverage. New galleries keep
// about six models per job, allowing all physical editions to be captured.
import {fileURLToPath} from 'node:url';
import {ROAD_TEAMS} from '../public/f1/src/roadcar.js?v=29';
export function galleryMatrix(teams){
 const physical=teams.filter(t=>t.road.series==='100% 限定');
 if(new Set(physical.map(t=>t.id)).size!==physical.length)throw Error('Duplicate collector ID');
 const matrix=[...['chase','f1','screens','perf'].map(suite=>({suite,part:'1/1'}))];
 for(let i=1;i<=37;i++)matrix.push({suite:'gallery',part:i+'/37'});
 // GitHub's per-job matrix ceiling is 256; cap below it while preserving all
 // IDs via round-robin test selection. At 1200+ models raise timeout separately
 // if measured browser activity requires it.
 const count=Math.min(200,Math.ceil(physical.length/6));
 for(let i=1;i<=count;i++)matrix.push({suite:'gallery',part:'hundred:'+i+'/'+count});
 for(let i=1;i<=2;i++)matrix.push({suite:'gallery',part:'mobile:'+i+'/2'});
 return {include:matrix};
}
if(process.argv[1]===fileURLToPath(import.meta.url))console.log(JSON.stringify(galleryMatrix(ROAD_TEAMS)));
