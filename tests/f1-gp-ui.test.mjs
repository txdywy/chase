// The full race flow through the garage/HUD module with a tiny stand-in DOM:
// qualifying → grid screen → race with gaps, strategy and flags → result lines.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {TEAMS,clamp,readCSV,modelTrack} from '../public/f1/src/sim.js?v=6';
const els=new Map();
function el(id){
 const e={id,textContent:'',hidden:false,value:'',checked:false,className:'',dataset:{},style:{},children:[],on:{},width:216,height:154,
  firstChild:{nodeValue:''},addEventListener(t,f){(e.on[t]||=[]).push(f);},replaceChildren(...c){e.children=c;},append(...c){e.children.push(...c);},
  getContext:()=>new Proxy({},{get:()=>()=>{}, set:()=>true})};
 return e;
}
globalThis.document={getElementById:id=>{if(!els.has(id))els.set(id,el(id));return els.get(id);},createElement:()=>el('')};
const $=id=>document.getElementById(id);
const gp=await import('../public/f1/src/gp-ui.js?v=2');
const track=modelTrack(readCSV(readFileSync(new URL('../public/f1/data/Shanghai.csv',import.meta.url),'utf8')));
const bot=g=>({steer:clamp(-g.x*.42,-1,1),boost:true});
const sfx=[];const sound={sfx:new Proxy({},{get:(o,k)=>()=>sfx.push(k)})};

test('full race flow: qualifying lap, grid screen, then the race on that grid',()=>{
 $('mode').value='real';$('gp-laps').value='5';$('gp-grid').value='quali';$('gp-incidents').checked=true;
 gp.setup(sound);
 assert.equal($('gp-laps').value,'8','8 laps by default');assert.equal($('gp-grid').value,'quali');
 $('gp-laps').value='5';
 assert.equal(gp.active(),true);assert.equal($('gp-opts').hidden,false);
 $('mode').value='race';$('mode').on.change.forEach(f=>f());assert.equal($('gp-opts').hidden,true);
 $('mode').value='real';$('mode').on.change.forEach(f=>f());
 const team=TEAMS[5],setup={assist:true,equal:false,tyre:'H'};
 const q=gp.create(track,team,setup);
 assert.equal(q.quali,true);
 for(let i=0;!q.done&&i<120*400;i++){gp.step1(q,bot(q));if(i===120*20)gp.hud(q);}
 assert.equal($('place').textContent,'排位赛');assert.equal($('lap').textContent,'飞驰圈');
 assert.equal(gp.result(q),true);
 assert.match($('result-title').textContent,/排位第 \d · 发车位 P\d/);
 assert.equal($('classification').children.length,8);assert.equal($('again').firstChild.nodeValue,'开始正赛 ');
 const place=Number($('result-title').textContent.match(/P(\d)/)[1]);
 const g=gp.create(track,team,setup);
 assert.ok(g.rc,'the second start is the race');assert.equal(g.laps,5);assert.equal(g.grid,place,'the race starts from the qualifying place');
 assert.equal(g.ty.c,'H');
 let shown=false;
 for(let i=0;!g.done&&i<120*1500;i++){gp.step1(g,bot(g));if(i%240===0){gp.hud(g);if(!$('gp-line').hidden&&$('gp-plan').textContent)shown=true;}}
 assert.ok(shown,'gaps and strategy line are on the HUD');
 assert.match($('gp-ahead').textContent+$('gp-behind').textContent,/前 [A-Z]{3} \+\d|后 [A-Z]{3} −\d|领跑/);
 assert.equal(g.done,true);
 $('result-summary').textContent='计入';
 assert.equal(gp.result(g),false);assert.match($('result-summary').textContent,/发车 P\d/);
 assert.equal($('again').firstChild.nodeValue,'再跑一次 ');
 // Another start runs a new qualifying; so does any start after a trip to the garage.
 assert.equal(gp.create(track,team,setup).quali,true);
 gp.reset();$('gp-grid').value='back';
 const b=gp.create(track,team,setup);assert.equal(b.grid,8);
});
test('a flag shows on the HUD and raises a radio call',()=>{
 $('gp-grid').value='pace';
 const g=gp.create(track,TEAMS[0],{assist:true,equal:false,tyre:'M'});
 g.count=0;g.rc.sc={kind:'vsc',phase:'vsc',t:2,clear:99};gp.hud(g);
 assert.equal($('flag').hidden,false);assert.equal($('flag').dataset.flag,'vsc');assert.ok(sfx.includes('warn'));
 g.rc.sc=null;gp.hud(g);assert.equal($('flag').hidden,true);
});
