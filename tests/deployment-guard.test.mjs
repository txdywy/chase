import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,writeFileSync,rmSync,mkdirSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import {gitRevision,makeBuildInfo,parseBuildInfo} from '../scripts/deployment-info.mjs';
import {decideDeployment,readLiveIdentity,githubRelation} from '../scripts/deployment-guard.mjs';
const A='a'.repeat(40),B='b'.repeat(40),C='c'.repeat(40),H='0'.repeat(64),R='1'.repeat(64);
const identity=(commit,main=H,release=R)=>({schema:1,commit,clean:true,mainSha256:main,releaseSha256:release});
const unknown={schema:1,commit:null,clean:false,mainSha256:H,releaseSha256:R};
test('clean revision and content identity deterministic, every binary and header included',()=>{
 const root=mkdtempSync(join(tmpdir(),'chase-release-'));
 try{
  mkdirSync(join(root,'f1'));writeFileSync(join(root,'f1','a.bin'),Buffer.from([0,1,255]));
  writeFileSync(join(root,'_headers'),'Cache-Control: no-cache');
  const files=new Map([['f1/src/main.js','main'],['f1/index.html','index']]);
  const old=makeBuildInfo(files,{commit:A,clean:true},root);
  assert.equal(old.mainSha256,createHash('sha256').update('main').digest('hex'));
  assert.deepEqual(old,makeBuildInfo(new Map([...files].reverse()),{commit:A,clean:true},root));
  assert.equal(parseBuildInfo(old).commit,A);
  writeFileSync(join(root,'f1','a.bin'),Buffer.from([0,2,255]));
  assert.notEqual(old.releaseSha256,makeBuildInfo(files,{commit:A,clean:true},root).releaseSha256);
  assert.equal(makeBuildInfo(files,{commit:A,clean:false},root).commit,null);
  assert.deepEqual(gitRevision(root,args=>args[0]==='rev-parse'?A:' M public/test'),{commit:A,clean:false});
  assert.deepEqual(gitRevision(root,args=>args[0]==='rev-parse'?A:''),{commit:A,clean:true});
  assert.deepEqual(gitRevision(root,()=>{throw Error('no git')}),{commit:null,clean:false});
 }finally{rmSync(root,{recursive:true,force:true});}
});
test('newer directly deployed commit cannot be overwritten by an older CI release',async()=>{
 const calls=[];const d=await decideDeployment(identity(A),identity(B,'2'.repeat(64)),async(a,b)=>{calls.push([a,b]);return 'ahead';});
 assert.equal(d.skip,true);assert.deepEqual(calls,[[A,B]]);
 // Even if the main module and asset digest are identical, do not roll back
 // the public revision marker or rewrite a newer deployment.
 assert.equal((await decideDeployment(identity(A),identity(B),async()=> 'ahead')).skip,true);
});
test('older live ancestor, same verified revision, and bootstrap deploy safely',async()=>{
 assert.equal((await decideDeployment(identity(B),identity(A,'2'.repeat(64)),async()=> 'behind')).skip,false);
 assert.equal((await decideDeployment(identity(A),identity(A),async()=>{throw Error()})).skip,false);
 assert.equal((await decideDeployment(identity(A),null,async()=>{throw Error()})).skip,false);
});
test('dirty, divergent, malformed, same-revision differing content are never overwritten',async()=>{
 await assert.rejects(decideDeployment(identity(A),unknown,async()=> 'ahead'),/not an identified clean commit/);
 await assert.rejects(decideDeployment(unknown,identity(A),async()=> 'behind'),/clean committed checkout/);
 await assert.rejects(decideDeployment(identity(A),identity(B),async()=> 'diverged'),/not comparable/);
 await assert.rejects(decideDeployment(identity(A),identity(A,'2'.repeat(64)),async()=> 'identical'),/different generated content/);
 await assert.rejects(decideDeployment(identity(A),{schema:1},async()=> 'behind'),/Malformed/);
 await assert.rejects(decideDeployment(identity(A),identity(C,'2'.repeat(64)),async()=>{throw Error('rate limit')}),/rate limit/);
});
test('production identity is read from same stamped HTML and exact entry content',async()=>{
 const body='export const version=1;',digest=createHash('sha256').update(body).digest('hex'),live=identity(A,digest),base='https://example.invalid';
 const seen=[];
 const fake=async url=>{
  const u=new URL(url);seen.push(u.pathname);
  assert.ok(u.searchParams.has('release_check'));
  if(u.pathname==='/f1/build-info.json')return new Response(JSON.stringify(live));
  if(u.pathname==='/f1/')return new Response('<script type="module" src="/f1/src/main.js?v='+digest.slice(0,10)+'"></script>');
  if(u.pathname==='/f1/src/main.js'){assert.equal(u.searchParams.get('v'),digest.slice(0,10));return new Response(body);}
  throw Error(u.pathname);
 };
 assert.deepEqual(await readLiveIdentity(base,fake),live);
 assert.deepEqual(seen,['/f1/build-info.json','/f1/','/f1/src/main.js']);
 assert.equal(await readLiveIdentity(base,async()=>new Response('legacy',{status:404})),null);
 await assert.rejects(readLiveIdentity(base,async()=>new Response('error',{status:503})),/HTTP 503/);
 await assert.rejects(readLiveIdentity(base,async url=>new URL(url).pathname==='/f1/build-info.json'?new Response(JSON.stringify(live)):new Response('<script type="module" src="/f1/src/main.js?v=aaaaaaaaaa"></script>')),/disagree/);
 await assert.rejects(readLiveIdentity(base,async url=>new URL(url).pathname==='/f1/src/main.js'?new Response('wrong byte'):fake(url)),/entry module disagree/);
});
test('GitHub ancestry uses verified two commits and fails closed',async()=>{
 const r=await githubRelation('txdywy/chase',A,B,'token',async(url,opts)=>{ assert.equal(url,'https://api.github.com/repos/txdywy/chase/compare/'+A+'...'+B);assert.equal(opts.headers.Authorization,'Bearer token');return new Response(JSON.stringify({status:'ahead'}));});
 assert.equal(r,'ahead');
 await assert.rejects(githubRelation('txdywy/chase',A,B,null,async()=>new Response('rate limit',{status:403})),/403/);
});
