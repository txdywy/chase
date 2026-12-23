// FORMULA 26 music: the sequence data and the race-intensity mapping (pure, no audio needed).
import test from 'node:test';
import assert from 'node:assert/strict';
import {SONGS,notesAt,raceMix,chord,hz} from '../public/f1/src/music.js';

const VOICES=new Set(['kick','snare','rim','hat','open','shaker','crash','bass','pad','keys','arp','lead','bell']);
const span=(song,mix,steps=16*song.bars.length)=>{const out=[];for(let s=0;s<steps;s++)for(const e of notesAt(song,s,mix))out.push({...e,s});return out;};
const pitches=e=>Array.isArray(e.n)?e.n:typeof e.n==='number'&&e.n>0?[e.n]:[];

test('every event is a known voice with sane pitch, length and level', ()=>{
 for(const song of Object.values(SONGS))for(const mix of [{level:0},{level:.5},{level:1},{level:1,final:true},{grid:true}]){
  for(const e of span(song,mix)){
   assert.ok(VOICES.has(e.v),e.v);
   assert.ok(e.d>0&&e.d<=16,'length '+e.d);
   assert.ok(e.g>0&&e.g<=1,'velocity '+e.g);
   for(const n of pitches(e))assert.ok(n>=40&&n<=96,`${song.name} ${e.v} MIDI ${n}`);
  }
 }
 assert.equal(Math.round(hz(69)),440);
});

test('race track: layers follow intensity, the grid is calm, the final lap lifts a whole step', ()=>{
 const R=SONGS.race,count=(mix,v)=>span(R,mix).filter(e=>e.v===v).length;
 assert.equal(R.lead.length,R.bars.length,'one lead bar per chord bar');
 for(const bar of R.lead)for(const [p,,d] of bar)assert.ok(p+d<=16,'lead note stays in its bar');
 // Kick on every beat while racing, never on the grid.
 assert.equal(count({level:.5},'kick'),4*R.bars.length);
 assert.equal(count({grid:true},'kick'),0);
 assert.deepEqual([...new Set(span(R,{grid:true}).map(e=>e.v))].sort(),['bass','pad']);
 // Quiet race: no arpeggio or 16th hats; hot race: both.
 assert.equal(count({level:.3},'arp'),0);
 assert.equal(count({level:1},'arp'),16*R.bars.length);
 assert.ok(count({level:1},'hat')>count({level:.3},'hat')*3);
 assert.equal(count({level:1},'lead'),0,'the lead melody is kept for the final lap');
 assert.ok(count({level:.5,final:true},'lead')>40);
 // Final lap: same patterns two semitones up, at full intensity.
 const base=notesAt(R,0,{level:1}).find(e=>e.v==='bass').n,up=notesAt(R,0,{level:.2,final:true}).find(e=>e.v==='bass').n;
 assert.equal(up-base,2);
 assert.ok(notesAt(R,1,{level:.2,final:true}).some(e=>e.v==='arp'));
 // Notes stay in A natural minor, apart from the G sharp of the E major turnaround.
 const scale=new Set([0,2,3,5,7,8,10].map(i=>(45+i)%12));
 const out=span(R,{level:1}).flatMap(e=>pitches(e).map(n=>n%12)).filter(n=>!scale.has(n));
 assert.deepEqual([...new Set(out)],[(45+11)%12]);
});

test('garage track: swung, no four-on-the-floor, chords in D major', ()=>{
 const G=SONGS.garage;
 assert.ok(G.swing>0&&G.bpm<SONGS.race.bpm);
 const ev=span(G,{level:.7});
 assert.equal(ev.filter(e=>e.v==='kick').length,2*G.bars.length);
 assert.ok(ev.some(e=>e.v==='bell'));
 assert.ok(!span(G,{level:.4}).some(e=>e.v==='bell'),'the bell waits for the full mix');
 const scale=new Set([0,2,4,5,7,9,11].map(i=>(50+i)%12));
 for(const e of ev)for(const n of pitches(e))assert.ok(scale.has(n%12)||e.v==='bell','note '+n);
 assert.deepEqual(chord(62,[5,'M7']),[67,71,74,78]);
});

test('race intensity: grid, cruising, battle, boost and the final lap', ()=>{
 const base={count:0,lap:1,laps:2,progress:.1,v:60,near:99,deploy:false};
 assert.equal(raceMix({...base,count:2.5}).grid,true);
 assert.equal(raceMix({...base,count:.3}).grid,false);
 const calm=raceMix(base).level,fight=raceMix({...base,near:8}).level,boost=raceMix({...base,near:8,deploy:true}).level;
 assert.ok(calm>.3&&calm<.6,'cruising '+calm);
 assert.ok(fight>=.6,'wheel to wheel brings the arpeggio '+fight);
 assert.ok(boost>fight&&boost<=1);
 assert.equal(raceMix({...base,lap:1}).final,false);
 assert.equal(raceMix({...base,lap:2}).final,true);
 assert.equal(raceMix({...base,lap:4,laps:4}).final,true);
 assert.equal(raceMix({...base,laps:1,progress:.5}).final,false,'time trial builds late in the lap');
 assert.equal(raceMix({...base,laps:1,progress:.8}).final,true);
});

// A pending suspend can be queued while AudioContext.state is still "running".
// Starting a race or enabling music must enqueue resume after that command.
test('shared audio resumes after an in-flight idle suspend',async()=>{
 const {makeAudio}=await import('../public/f1/src/audio.js?v=6');
 let notify;const issued=new Promise(r=>notify=r);
 const commands=[],prior=globalThis.window;
 class PendingAudioContext{
  state='running';currentTime=0;
  suspend(){commands.push('suspend');notify();return Promise.resolve();}
  resume(){commands.push('resume');return Promise.resolve();}
  flush(){for(const command of commands)this.state=command==='suspend'?'suspended':'running';}
 }
 globalThis.window={AudioContext:PendingAudioContext};
 try{
  const audio=makeAudio(),ctx=audio.context(true);
  audio.hold(false);await issued;
  assert.equal(ctx.state,'running','asynchronous suspend has not changed the state snapshot');
  audio.hold(true);ctx.flush();
  assert.deepEqual(commands,['suspend','resume']);assert.equal(ctx.state,'running');
 }finally{if(prior===undefined)delete globalThis.window;else globalThis.window=prior;}
});
