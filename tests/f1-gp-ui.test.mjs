// The race weekend through gp-ui.js with a tiny stand-in DOM: qualifying → its rivals' laps worked out
// in slices → grid screen → the race on that grid with intervals, strategy line and flags → restart.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {TRACKS,TEAMS,readCSV,modelTrack,step} from '../public/f1/src/sim.js?v=10';
const els=new Map();
function el(id){
 const e={id,textContent:'',hidden:false,value:'',className:'',dataset:{},style:{setProperty(){}},children:[],firstChild:{nodeValue:''},
  replaceChildren(...c){e.children=c;},append(...c){e.children.push(...c);}};
 return e;
}
globalThis.document={getElementById:id=>{if(!els.has(id))els.set(id,el(id));return els.get(id);},createElement:()=>el('')};
const $=id=>document.getElementById(id);
const gp=await import('../public/f1/src/gp-ui.js?v=41');
const track=modelTrack(readCSV(readFileSync(new URL('../public/f1/data/Shanghai.csv',import.meta.url),'utf8')),TRACKS[2]);
const sfx=[];gp.setup({sfx:new Proxy({},{get:(o,k)=>()=>sfx.push(k)})});
const put=(id,text)=>{$(id).textContent=text;};
const P={gpLaps:5,gpGrid:'quali',incidents:true,difficulty:'medium',equal:false,assist:true,steerAssist:true,tyre:'H'};

test('race weekend: qualifying lap, grid screen, then the race on that grid',()=>{
 const team=TEAMS[5];
 const q=gp.create(track,team,P);
 assert.ok(q.quali);assert.equal(q.compound,'S');assert.equal(q.mode,'trial');
 for(let i=0;!q.done&&i<120*200;i++){step(q,{});if(i%12===0)gp.frame(1);if(i===120*30)gp.hud(q,put);}
 assert.match($('gp-plan').textContent,/一圈定发车位/);
 assert.equal(gp.result(q),true);
 assert.match($('result-title').children.join(''),/排位第 \d · 发车位 P\d|最后发车/);
 assert.equal($('classification').children.length,8);assert.equal($('again').firstChild.nodeValue,'开始正赛 ');
 const place=Number($('result-title').dataset.place);
 const g=gp.create(track,team,P);
 assert.ok(g.rc,'the second start is the race');assert.equal(g.laps,5);assert.equal(g.grid,place,'from the qualifying place');
 assert.equal(g.compound,'H','the race starts on the tyres chosen in the garage');
 for(let i=0;i<120*60;i++)step(g,{launch:g.count<=0});
 gp.hud(g,put);
 assert.equal($('gp-plan').hidden,false);assert.match($('gp-plan').textContent,/进站|撑到终点/);
 const G=gp.gaps(g);assert.ok(G.ahead||G.behind);
 // 重新开始 runs the same race from the same grid; a new start after it qualifies again.
 const again=gp.create(track,team,P,true);assert.ok(again.rc);assert.equal(again.grid,place);
 assert.deepEqual(again.players.map(a=>a.team.id),g.players.map(a=>a.team.id));
 assert.ok(gp.create(track,team,P).quali);
 gp.reset();
 const back=gp.create(track,team,{...P,gpGrid:'back'});assert.equal(back.grid,8);
});
test('a flag raises a radio call; race-control messages reach the HUD once',()=>{
 const g=gp.create(track,TEAMS[0],{...P,gpGrid:'pace'});
 g.count=0;g.rc.sc={kind:'vsc',phase:'vsc',t:2,clear:99};g.rc.msg={text:'虚拟安全车 VSC',tone:'vsc',until:5};
 sfx.length=0;
 const m=gp.hud(g,put);assert.equal(m.text,'虚拟安全车 VSC');assert.equal(gp.hud(g,put),null);
 assert.equal(gp.flag(g).id,'vsc');assert.ok(sfx.includes('warn'));
 // A race left under the VSC does not swallow the call for the next one.
 const next=gp.create(track,TEAMS[0],{...P,gpGrid:'pace'});next.count=0;next.rc.sc={...g.rc.sc};
 sfx.length=0;gp.hud(next,put);assert.ok(sfx.includes('warn'));
 g.rc.sc=null;gp.hud(g,put);assert.equal(gp.flag(g),null);
});
