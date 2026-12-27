// The production build publishes its exact checked-out revision and stamped
// entry module. This is independent of the GitHub Actions run history because
// a verified deployment can also come from a clean local checkout.
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {readdirSync,readFileSync} from 'node:fs';
import {join,relative,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
const defaultPublic=join(dirname(fileURLToPath(import.meta.url)),'../public');
export const BUILD_INFO_PATH='f1/build-info.json';
const sha=(text)=>createHash('sha256').update(text).digest('hex');
export const validCommit=v=>typeof v==='string'&&/^[a-f0-9]{40}$/.test(v);
export const validDigest=v=>typeof v==='string'&&/^[a-f0-9]{64}$/.test(v);
export function gitRevision(root,run=(args)=>execFileSync('git',args,{cwd:root,encoding:'utf8',stdio:['ignore','pipe','ignore']})){
 try{
  const head=run(['rev-parse','HEAD']).trim();
  if(!validCommit(head))return {commit:null,clean:false};
  // Dist files and developer screenshots are not source inputs. Dirty or
  // untracked source files must never claim to be an exact committed build.
  const status=run(['status','--porcelain','--untracked-files=normal','--','public','scripts','src','package.json','package-lock.json','wrangler.jsonc','.github']).trim();
  return {commit:head,clean:status===''};
 }catch{return {commit:null,clean:false};}
}
export function makeBuildInfo(files,revision,publicRoot=defaultPublic){
 const main=files.get('f1/src/main.js');
 if(typeof main!=='string')throw new Error('Missing stamped F1 main module');
 const full=sha(main),release=createHash('sha256');
 const assets=new Map(files);
 // Include assets outside the stamped F1/x modules as well: runner bundle,
 // headers, icons, binary geometry/texture data and HTML static pages.
 function walk(dir){
  for(const entry of readdirSync(dir,{withFileTypes:true})){
   const full=join(dir,entry.name);
   if(entry.isDirectory())walk(full);
   else if(entry.isFile()){
    const path=relative(publicRoot,full).replaceAll('\\','/');
    if(!assets.has(path))assets.set(path,readFileSync(full));
   }else throw new Error('Unexpected public asset type: '+full);
  }
 }
 walk(publicRoot);
 for(const [path,text] of [...assets.entries()].sort(([a],[b])=>a<b?-1:a>b?1:0)){
  release.update(path+'\0'+sha(text)+'\n');
 }
 return {schema:1,commit:revision.clean&&validCommit(revision.commit)?revision.commit:null,clean:!!(revision.clean&&validCommit(revision.commit)),mainSha256:full,releaseSha256:release.digest('hex')};
}
export function parseBuildInfo(value){
 if(!value||value.schema!==1||typeof value.clean!=='boolean'||!validDigest(value.mainSha256)||!validDigest(value.releaseSha256)||value.clean!==validCommit(value.commit)||(!value.clean&&value.commit!==null))throw new Error('Malformed production build identity');
 return value;
}
