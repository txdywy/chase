import test from 'node:test';
import assert from 'node:assert/strict';
import {BITE, dateSeed, makeRoute, makeRun, steer, tick} from '../public/x/route.js';

test('day resets on Beijing midnight', () => {
  assert.equal(dateSeed(new Date('2026-12-31T15:59:59Z')),20261231);
  assert.equal(dateSeed(new Date('2026-12-31T16:00:00Z')),20270101);
});
test('same day reproduces all rows; alternate days differ after the opening', () => {
  const a=makeRoute(20261216),b=makeRoute(20261216),c=makeRoute(20261217);
  let different=false;
  for(let i=0;i<200;i++){const row=a();assert.deepEqual(row,b());if(JSON.stringify(row)!==JSON.stringify(c()))different=true;}
  assert.ok(different);
});
test('every row has a reachable safe route with a travel margin and no infinite obstacle accumulation', () => {
  for(const seed of [1,3,20261216,4294967295]){
    const spawn=makeRoute(seed);let prev=spawn();
    assert.equal(prev.blocks.length,0);
    for(let i=0;i<300;i++){
      const row=spawn();assert.ok(Math.abs(row.safe-prev.safe)<=1);
      assert.ok(!row.blocks.includes(row.safe));
      assert.ok((row.z-prev.z)/58 > 1/9+.4);
      prev=row;
    }
    const game=makeRun(seed);
    for(let i=0;i<120*85;i++){
      const row=game.rows.find(r=>!r.done);
      if(row && row.z-game.z<21)steer(game,Math.sign(row.safe-game.target));
      tick(game);assert.equal(game.ended,false); assert.ok(game.rows.length<12);
    }
    assert.ok(game.z>3200);
  }
});
test('boost saves a crash; unboosted collision stops the run exactly once', () => {
  const r=makeRun(123);r.rows=[{z:0,blocks:[1],safe:0,fish:false},{z:190}];
  assert.equal(tick(r),'crash');const end=r.z;assert.equal(tick(r),null);assert.equal(r.z,end);
  const b=makeRun(123);b.rows=[{z:0,blocks:[1],safe:0,fish:false},{z:190}];b.boost=2;
  assert.equal(tick(b),'break'); assert.equal(b.ended,false);
});
test('six fish activate boost, near miss registers independently', () => {
  const r=makeRun(200);
  r.rows=[{z:0,blocks:[0],safe:1,fish:true},{z:190}];r.charge=BITE-1;
  assert.equal(tick(r),'boost');assert.equal(r.charge,0);assert.equal(r.boost,3);assert.equal(r.fish,1);
  r.rows=[{z:r.z,blocks:[0],safe:1,fish:false},{z:r.z+190}];r.movedAt=r.t;
  assert.equal(tick(r),'dodge');assert.equal(r.dodge,1);
});
