import {frameElapsed} from '../public/f1/src/motion.js?v=3';
// Smooth motion (motion.js) and what a slow frame rate leads to (view.js govern()).
import test from 'node:test';
import assert from 'node:assert/strict';
import {makePacer,makeLookahead,ahead} from '../public/f1/src/motion.js?v=3';
import {DT} from '../public/f1/src/sim.js?v=10';
import {governor,govern,LESS} from '../public/f1/src/view.js?v=63';

// Frame times of a display at hz, with timestamps rounded to 1 ms (iPhone Safari) or exact.
const frames=(hz,round,n=900)=>{let p=0;return Array.from({length:n},(_,i)=>{const t=round?Math.round((i+1)*1000/hz):(i+1)*1000/hz,f=t-p;p=t;return f;});};
test('at a steady speed every frame moves the car by the same distance, at any refresh rate',()=>{
 for(const [hz,round] of [[60,true],[90,true],[120,true],[144,false],[60,false]]){
  const P=makePacer(),L=makeLookahead(),car={s:0,x:0,yaw:0,slip:0},cars=[car],v=83,seen=[];let acc=0;
  L.mark(cars);
  for(const f of frames(hz,round)){
   acc+=P.next(f)/1000;while(acc>=DT){L.mark(cars);car.s+=v*DT;acc-=DT;}
   const s=car.s;L.show(cars,ahead(acc));seen.push(car.s);L.restore(cars);assert.equal(car.s,s,'the simulated value is put back exactly');
  }
  const step=v/hz,d=seen.slice(121).map((s,i)=>s-seen[120+i]);
  for(const x of d)assert.ok(Math.abs(x-step)<step*.03,hz+' Hz: a frame moved '+x.toFixed(3)+' m instead of '+step.toFixed(3));
 }
});
test('the pacer loses no time over jitter, hitches and a change of refresh rate',()=>{
 const P=makePacer();let real=0,out=0;
 for(const f of [0,...frames(60,true,300),400,...frames(60,true,100),...frames(120,true,300),33,...frames(30,true,200)]){real+=f;const e=P.next(f);assert.ok(e>=0);out+=e;}
 assert.ok(Math.abs(real-out)<3,'off by '+(real-out).toFixed(1)+' ms');
});
test('a car that jumps (put back on the track) is drawn where it is, not on the way',()=>{
 const L=makeLookahead(),c={s:500,x:3,yaw:0,slip:0};L.mark([c]);c.s=480;c.x=0;L.show([c],.5);assert.deepEqual([c.s,c.x],[480,0]);L.restore([c]);
});
// ft(tier, scale) -> ms a frame takes on some device; returns the tier and scale it settles on.
function settle(ft,q=1,n=1500){
 const st=governor();let changes=0;
 for(let i=0;i<n;i++){const s=st.scale;govern(st,ft(q,st.scale),q||2,!q);if(st.drop&&q){q=Math.max(0,q-st.drop);changes++;}else if(st.scale!==s)changes++;}
 return {q,scale:st.scale,changes};
}
test('slow frames: a capped display keeps the full picture, a slow GPU gets fewer pixels before less scenery',()=>{
 assert.deepEqual(settle(()=>33.3),{q:1,scale:1,changes:2},'30 fps in Low Power Mode: one try, then the full picture for good');
 assert.deepEqual(settle((q,s)=>Math.max(16.7,34*s*s)),{q:1,scale:LESS,changes:1},'fill-bound: fewer pixels, same scenery');
 assert.equal(settle(q=>q?48:30).q,0,'CPU-bound: the tier goes');
 assert.equal(settle(()=>200,2).q,0,'far too slow: straight down');
 assert.deepEqual(settle(()=>16.7),{q:1,scale:1,changes:0});
 assert.ok(settle(()=>48,0).changes<=2,'on the lowest tier it does not keep trying');
});

// A software renderer can take half a second per frame. Grid lights still use
// elapsed foreground time; once green, moving physics retain the original cap.
test('stationary start lights advance in wall time even under a slow renderer',()=>{
 for(const ms of [16.667,100,500,1200]){
  let count=7.4,acc=0,real=0;
  while(count>0){real+=ms;acc+=frameElapsed(ms,ms,count);
   while(acc>=DT&&count>0){count=Math.max(0,count-DT);acc-=DT;}
   if(count<=0)acc=0;
  }
  assert.ok(real>=7400-1&&real<=7400+ms+DT*1000,'lights '+real+' at '+ms+' ms/frame');
  assert.equal(acc,0,'no old grid time is carried into moving physics');
 }
 assert.equal(frameElapsed(700,700,0),.055);
 assert.equal(frameElapsed(1000,1000,.02),.02+DT);
});
