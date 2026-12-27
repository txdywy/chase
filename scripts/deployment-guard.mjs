// Protect both CI and manual, verified production releases against the
// out-of-order completion of older CI runs after a newer direct deployment.
import {fileURLToPath} from 'node:url';
import {dirname,join} from 'node:path';
import {createHash} from 'node:crypto';
import {appendFileSync} from 'node:fs';
import {BUILD_INFO_PATH,gitRevision,makeBuildInfo,parseBuildInfo} from './deployment-info.mjs';
const root=join(dirname(fileURLToPath(import.meta.url)),'..');
const hash=value=>createHash('sha256').update(value).digest('hex');
const bust=(base,path)=>new URL(path+'?release_check='+Date.now(),base+'/');
const get=(fetcher,url,headers={})=>fetcher(url,{headers:{'cache-control':'no-cache',...headers},signal:AbortSignal.timeout(20000)});
export async function readLiveIdentity(base,fetcher=fetch){
 const r=await get(fetcher,bust(base,BUILD_INFO_PATH));
 if(r.status===404)return null; // Bootstrap: old releases have no identity.
 if(!r.ok)throw new Error('Unable to read production identity: HTTP '+r.status);
 const live=parseBuildInfo(await r.json());
 const page=await get(fetcher,bust(base,'f1/'));
 if(!page.ok)throw new Error('Unable to verify production page: HTTP '+page.status);
 const html=await page.text(),stamp=html.match(/<script type="module" src="\/f1\/src\/main\.js\?v=([0-9a-f]{10})"/)?.[1];
 if(stamp!==live.mainSha256.slice(0,10))throw new Error('Production identity and entry page disagree; retry after deployment propagation');
 const entry=await get(fetcher,new URL('f1/src/main.js?v='+stamp+'&release_check='+Date.now(),base+'/'));
 if(!entry.ok||hash(await entry.text())!==live.mainSha256)throw new Error('Production identity and entry module disagree; retry after deployment propagation');
 return live;
}
export async function decideDeployment(candidate,live,compare){
 parseBuildInfo(candidate);
 if(!candidate.clean)throw new Error('Production release must be a clean committed checkout');
 if(!live)return {skip:false,reason:'Legacy deployment without an identity; installing the guard'};
 parseBuildInfo(live);
 if(!live.clean)throw new Error('Current production is not an identified clean commit; refusing to overwrite unknown content');
 const relation=live.commit===candidate.commit?'identical':await compare(candidate.commit,live.commit);
 switch(relation){
  case 'ahead':return {skip:true,reason:'Production is already newer: '+live.commit};
  case 'behind':return {skip:false,reason:'Production is an ancestor of this verified commit'};
  case 'identical':
   if(live.releaseSha256===candidate.releaseSha256&&live.mainSha256===candidate.mainSha256)return {skip:false,reason:'Same revision and content; safe idempotent deployment'};
   // Same commit but not the same build is evidence of altered source or
   // stale/inconsistent assets. Never quietly replace ambiguous content.
   throw new Error('Same revision claims different generated content; investigate production identity');
  default:throw new Error('Production revision is not comparable to this verified commit: '+relation);
 }
}
export async function githubRelation(repo,candidate,live,token,fetcher=fetch){
 if(!/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(repo))throw new Error('Invalid GitHub repository');
 const url='https://api.github.com/repos/'+repo+'/compare/'+candidate+'...'+live;
 const r=await get(fetcher,url,{Accept:'application/vnd.github+json',...(token?{Authorization:'Bearer '+token}:{})});
 if(!r.ok)throw new Error('GitHub ancestry comparison failed: HTTP '+r.status);
 return (await r.json()).status;
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 try{
  const [base='https://chase.hackx64.eu.org',repo=process.env.GITHUB_REPOSITORY||'txdywy/chase']=process.argv.slice(2);
  const {site}=await import('./site.mjs');
  const candidate=makeBuildInfo(site(),gitRevision(root));let live;
  // During edge propagation, retry once instead of risking a downgrade.
  for(let i=0;i<2;i++){
   try{live=await readLiveIdentity(base);break;}catch(e){if(i===1)throw e;console.warn(String(e));await new Promise(r=>setTimeout(r,3000));}
  }
  const out=await decideDeployment(candidate,live,(a,b)=>githubRelation(repo,a,b,process.env.GH_TOKEN||process.env.GITHUB_TOKEN));
  console.log(out.reason);
  if(process.env.GITHUB_OUTPUT)appendFileSync(process.env.GITHUB_OUTPUT,'skip='+out.skip+'\n');
  else if(out.skip)process.exitCode=3; // manual callers must not deploy
 }catch(e){console.error('Deployment guard:',String(e));process.exitCode=1;}
}
