// FORMULA 26 music: two original tracks, synthesised live with Web Audio (no files, no samples).
//  · garage  "Pit Lane Coffee"  92 bpm, D major, swung: electric-piano chords, round bass, shaker, bell melody.
//  · race    "Apex Line"       128 bpm, A minor: four-on-the-floor kick, galloping bass, pad; hats, backbeat
//            and a delayed arpeggio come in as the race heats up. On the final lap it builds with a noise
//            riser and lifts a whole step (to B minor) with a lead melody on top.
// The sequence is plain data read by notesAt(), which is pure and unit-tested. The player schedules
// notes about 0.3 s ahead from a timer, so the game's animation frame only stores a few numbers.
// It shares the sound module's AudioContext (opts.context(), one context is lighter on phones) and
// asks it to stay awake while music plays (opts.hold(true)); that module otherwise suspends the
// context whenever no race runs.
// Phone speakers play little below 150 Hz: the bass is a sawtooth with a quiet sine an octave down,
// and the kick has a click on top, so both still read on a phone.
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
export const hz=n=>440*Math.pow(2,(n-69)/12);
const CH={m:[0,3,7],M:[0,4,7],m7:[0,3,7,10],M7:[0,4,7,11],7:[0,4,7,10],sus:[0,5,7,10]};
// Chord tones from a base note: the root is placed in the octave above base.
export function chord(base,[root,type]){const r=base+((root%12)+12)%12;return CH[type].map(i=>r+i);}

// Lead lines: [16th position, semitones from the base note, length in 16ths].
const LEAD_A=[
 [[0,7,2],[2,12,2],[4,10,2],[6,7,4],[12,5,2],[14,7,2]],
 [[0,3,3],[4,0,2],[6,3,2],[8,5,4],[12,7,2],[14,8,2]],
 [[0,10,2],[2,7,2],[4,3,2],[6,7,2],[8,10,4],[12,12,2],[14,10,2]],
 [[0,14,6],[8,10,2],[10,7,2],[12,5,4]],
];
const LEAD_B=[
 [[0,5,4],[4,8,2],[6,12,2],[8,10,4],[12,8,4]],
 [[0,7,4],[4,8,2],[6,7,2],[8,3,4],[12,0,4]],
 [[0,2,2],[2,5,2],[4,10,2],[6,14,2],[8,12,4],[12,10,4]],
 [[0,11,6],[8,7,2],[10,11,2],[12,14,4]],
];
const BELL=[
 [[0,9,6],[6,7,2],[8,4,4],[12,2,4]],
 [[0,4,6],[6,2,2],[8,-1,4],[12,2,4]],
 [[0,7,4],[4,4,4],[8,2,8]],
 [[0,4,2],[2,2,2],[4,0,4],[8,-3,8]],
];
const A=[[0,'m'],[8,'M'],[3,'M'],[10,'M']], B=[[5,'m'],[8,'M'],[10,'M'],[7,'M']];
export const SONGS={
 garage:{name:'Pit Lane Coffee',bpm:92,key:50,swing:.14,
  bars:[[5,'M7'],[4,'m7'],[2,'m7'],[7,'sus'],[9,'m7'],[5,'M7'],[2,'m7'],[7,'7']]},
 race:{name:'Apex Line',bpm:128,key:45,swing:0,
  bars:[...A,...A,...B,...A],lead:[...LEAD_A,...LEAD_A,...LEAD_B,...LEAD_A]},
};
const ARP=[0,1,2,3,2,1,2,3,0,1,2,3,1,2,3,2];

// Everything that sounds on one 16th step. mix: {level 0–1, final, grid}.
// Event: {v: voice, n: MIDI note or list, d: length in 16ths, g: velocity, o: delay in 16ths}.
export function notesAt(song,step,mix={}){
 const bars=song.bars,bar=Math.floor(step/16)%bars.length,pos=step%16,sub=pos&3,ev=[];
 const shift=mix.final?2:0,key=song.key+shift,c=bars[bar],root=key+((c[0]%12)+12)%12;
 const add=(v,n,d,g,o=0)=>ev.push({v,n,d,g,o});
 if(song===SONGS.garage){
  const L=mix.level??.6;
  if(pos===0)add('keys',chord(key+12,c),6,.5);
  if(pos===6)add('keys',chord(key+12,c),3,.32);
  if(pos===10)add('keys',chord(key+12,c),5,.4);
  if(pos===0)add('bass',root,5,.8);if(pos===7)add('bass',root,2,.5);
  if(pos===10)add('bass',root+7,3,.6);if(pos===14)add('bass',root+12,2,.45);
  if(pos===0||pos===10)add('kick',0,1,.55);
  if(pos===4||pos===12)add('rim',0,1,.5);
  if(L>.3)add('shaker',0,1,pos&1?.18:.3);
  // The bell answers in the second half of the eight bars.
  if(bar>=4&&L>.45)for(const [p,s,d] of BELL[bar-4])if(p===pos)add('bell',key+24+s,d,.42);
  return ev;
 }
 const L=mix.grid?0:mix.final?1:mix.level??.5;
 if(pos===0)add('pad',chord(key+12,c),16,mix.grid?.32:.38);
 if(mix.grid){
  // On the grid: pad and a heartbeat on every beat, nothing else.
  if(sub===0)add('bass',root,1,pos===0?.7:.45);
  return ev;
 }
 if(sub===0)add('kick',0,1,pos===0?1:.88);
 if(sub===0)add('bass',root,1,.85);if(sub===2)add('bass',root+12,1,.65);if(sub===3)add('bass',root,1,.5);
 if(step%(16*bars.length)===0)add('crash',0,8,.55);
 if(L>=.3){
  if(pos===4||pos===12)add('snare',0,1,.8);
  if(sub===2)add('hat',0,1,.55);
 }
 if(L>=.55){
  if(sub!==2)add('hat',0,1,sub===0?.22:.32);
  // A snare fill in the last bar of each eight.
  if(bar%8===7&&pos>=8&&pos!==12)add('snare',0,1,.3+(pos-8)*.07);
 }
 if(L>=.75&&pos===10)add('open',0,2,.4);
 if(L>=.6){const t=chord(key+24,c);add('arp',(t[ARP[pos]]??t[0]+12),1,.36+(sub===0?.1:0));}
 if(mix.final)for(const [p,s,d] of song.lead[bar])if(p===pos)add('lead',key+24+s,d,.5);
 return ev;
}

// What the race is like right now, from a few numbers the game already has.
// o: {count, lap, laps, progress (0–1 of the race), v (m/s), near (m to the closest car), deploy}
export function raceMix(o){
 const grid=o.count>.45;
 const final=o.laps>1?o.lap>=o.laps:o.progress>.7;
 const battle=o.near<14?1:o.near<40?(40-o.near)/26:0;
 const level=clamp(.32+clamp(o.v/90,0,1)*.28+battle*.3+(o.deploy?.12:0),0,1);
 return {grid,final,level};
}

export function makeMusic(opts={}){
 let ctx=null,own=false,on=false,scene='garage',want='garage',song=SONGS.garage,duck=true,hidden=false,fresh=false;
 let master,muffle,limiter,buses,noise,delay,timer=0,next=0,step=0,barLevel=.5,level=.5,finalOn=false,finalAt=-1,wasGrid=true;
 const raw={count:9,lap:1,laps:2,progress:0,v:0,near:99,deploy:false};
 const live=new Set();
 let scheduled=0;
 // Master levels. Measured offline in CI: the race track sits roughly 10 dB under the engine.
 const LEVEL={garage:.9,result:.7,paused:.3,race:.45};
 function bus(type,freq,q,gain,to){
  const f=ctx.createBiquadFilter();f.type=type;f.frequency.value=freq;f.Q.value=q;
  const g=ctx.createGain();g.gain.value=gain;f.connect(g);g.connect(to);return f;
 }
 function build(given){
  const shared=given||opts.context&&opts.context();
  if(shared)ctx=shared;
  else{
   if(typeof window==='undefined')return false;
   const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;
   try{ctx=new AC({latencyHint:'playback'});}catch{ctx=new AC();}
   own=true;
   try{if(navigator.audioSession)navigator.audioSession.type='playback';}catch{}
  }
  limiter=ctx.createDynamicsCompressor();limiter.threshold.value=-9;limiter.ratio.value=6;limiter.attack.value=.003;limiter.release.value=.2;
  muffle=ctx.createBiquadFilter();muffle.type='lowpass';muffle.frequency.value=18000;muffle.Q.value=.5;
  master=ctx.createGain();master.gain.value=0;
  master.connect(muffle);muffle.connect(limiter);limiter.connect(ctx.destination);
  const len=ctx.sampleRate,b=ctx.createBuffer(1,len,ctx.sampleRate),d=b.getChannelData(0);
  let seed=7;for(let i=0;i<len;i++){seed=(seed*16807)%2147483647;d[i]=seed/1073741823.5-1;}
  noise=b;
  // A dotted-eighth echo for the arpeggio, lead, keys and bell.
  delay=ctx.createDelay(1);const fb=ctx.createGain(),wet=ctx.createGain(),tone=ctx.createBiquadFilter();
  fb.gain.value=.32;wet.gain.value=.3;tone.type='lowpass';tone.frequency.value=2600;
  delay.connect(tone);tone.connect(fb);fb.connect(delay);tone.connect(wet);wet.connect(master);
  const send=ctx.createGain();send.gain.value=1;send.connect(delay);
  buses={
   hat:bus('highpass',7200,.7,.5,master),snare:bus('bandpass',1900,.8,.9,master),click:bus('highpass',2500,.7,.45,master),
   bass:bus('lowpass',820,3.5,.55,master),pad:bus('lowpass',1500,.6,.16,master),
   lead:bus('lowpass',3400,.7,.2,master),dry:master,send,
  };
  buses.lead.connect(send);
  return true;
 }
 const keep=(s,...more)=>{live.add(s);s.onended=()=>{live.delete(s);s.disconnect();for(const n of more)n.disconnect();};};
 // One note. A pad holds most of its level and then fades; everything else is plucked.
 function osc(type,f,t,len,peak,to,attack=.005,send=0,pad=false){
  const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=f;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(peak,t+attack);
  if(pad)g.gain.linearRampToValueAtTime(peak*.7,t+len*.72);
  g.gain.exponentialRampToValueAtTime(.0008,t+len);
  o.connect(g);g.connect(to);let s=null;if(send){s=ctx.createGain();s.gain.value=send;g.connect(s);s.connect(buses.send);}
  o.start(t);o.stop(t+len+.03);if(s)keep(o,g,s);else keep(o,g);scheduled++;return o;
 }
 function hiss(t,len,peak,to,rate=1){
  const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=noise;s.playbackRate.value=rate;
  g.gain.setValueAtTime(peak,t);g.gain.exponentialRampToValueAtTime(.0008,t+len);
  s.connect(g);g.connect(to);s.start(t,(scheduled*.137)%.8);s.stop(t+len+.03);keep(s,g);scheduled++;
 }
 function play(e,t,sd){
  const len=e.d*sd,g=e.g;
  switch(e.v){
   case 'kick':{
    const o=osc('sine',150,t,.32,g*.9,buses.dry,.002);o.frequency.setValueAtTime(155,t);o.frequency.exponentialRampToValueAtTime(46,t+.13);
    hiss(t,.018,g*.35,buses.click);break;}
   case 'snare':osc('triangle',196,t,.09,g*.25,buses.dry);hiss(t,.17,g*.5,buses.snare);break;
   case 'rim':osc('triangle',820,t,.04,g*.12,buses.dry);hiss(t,.05,g*.2,buses.snare,1.4);break;
   case 'hat':hiss(t,.045,g*.4,buses.hat,1.3);break;
   case 'open':hiss(t,.26,g*.32,buses.hat,1.2);break;
   case 'shaker':hiss(t,.06,g*.3,buses.hat,.9);break;
   case 'crash':hiss(t,1.4,g*.45,buses.hat,.8);break;
   case 'bass':osc('sawtooth',hz(e.n),t,Math.max(.12,len*.92),g*.42,buses.bass,.006);osc('sine',hz(e.n-12),t,Math.max(.12,len*.92),g*.22,buses.dry,.008);break;
   case 'pad':for(const n of e.n)for(const det of [-7,7]){const o=osc('sawtooth',hz(n),t,len*1.05,g*.3,buses.pad,.35,0,true);o.detune.value=det;}break;
   case 'keys':for(const n of e.n){osc('sine',hz(n),t,len*1.4,g*.09,buses.dry,.004,.25);osc('triangle',hz(n+12),t,len*.5,g*.03,buses.dry,.002);}break;
   case 'arp':osc('square',hz(e.n),t,len*1.6,g*.11,buses.lead,.003,.6);break;
   case 'lead':{const o=osc('sawtooth',hz(e.n),t,len*1.1,g*.24,buses.lead,.02,.5);o.detune.setValueAtTime(0,t);o.detune.linearRampToValueAtTime(0,t+.18);o.detune.linearRampToValueAtTime(14,t+len);break;}
   case 'bell':osc('sine',hz(e.n),t,1.5,g*.16,buses.dry,.003,.55);osc('sine',hz(e.n)*2.76,t,.5,g*.04,buses.dry,.002,.3);break;
  }
 }
 function riser(t,len){
  const s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();s.buffer=noise;s.loop=true;
  f.type='bandpass';f.Q.value=2.2;f.frequency.setValueAtTime(350,t);f.frequency.exponentialRampToValueAtTime(7000,t+len);
  g.gain.setValueAtTime(.0008,t);g.gain.exponentialRampToValueAtTime(.32,t+len);g.gain.linearRampToValueAtTime(0,t+len+.03);
  s.connect(f);f.connect(g);g.connect(master);s.start(t);s.stop(t+len+.05);keep(s,f,g);
 }
 const stepDur=()=>60/song.bpm/4;
 function mixNow(){
  if(song!==SONGS.race)return {level:scene==='result'?.4:.7};
  const m=raceMix(raw);
  level+=(m.level-level)*.12;
  return {grid:m.grid,final:finalOn,level:barLevel,want:m.final};
 }
 // Schedule every step that starts before `until` (seconds on the audio clock).
 function fill(until){
  const sd=stepDur();
  if(next<ctx.currentTime){const skip=Math.ceil((ctx.currentTime+.02-next)/sd);step+=skip;next+=skip*sd;}
  while(next<until){
   const m=mixNow();
   if(song===SONGS.race){
    // Off the grid: start the groove from the top with a crash.
    if(wasGrid&&!m.grid){step=0;}
    wasGrid=m.grid;
    if(m.want&&!finalOn&&finalAt<0&&!m.grid){finalAt=(Math.floor(step/16)+(step%16>8?2:1))*16;riser(next,(finalAt-step)*sd);}
    // >= rather than ===: a pause in scheduling (music off, page hidden) can jump past the boundary.
    if(finalAt>=0&&step>=finalAt){finalOn=true;finalAt=-1;step=0;}
    if(step%16===0)barLevel=level;
    m.final=finalOn;m.level=barLevel;
   }
   const swing=(step&1)?song.swing*sd:0;
   for(const e of notesAt(song,step,m))play(e,next+swing+e.o*sd,sd);
   next+=sd;step++;
  }
 }
 function tick(){
  if(!ctx||ctx.state!=='running'||!on||hidden)return;
  if(want!==scene)change();
  fill(ctx.currentTime+.3);
 }
 function target(){return (LEVEL[scene]??.3)*(scene==='race'&&!duck?1.3:1);}
 function change(){
  const t=ctx.currentTime,old=scene;scene=want;
  muffle.frequency.setTargetAtTime(scene==='paused'?700:18000,t,.08);
  const nextSong=scene==='race'||scene==='paused'?SONGS.race:SONGS.garage;
  const restart=fresh;fresh=false;
  if(scene==='race'&&(old!=='paused'||restart)){raw.count=9;raw.lap=1;raw.progress=0;raw.v=0;raw.near=99;raw.deploy=false;}
  if(nextSong!==song||!old||restart){
   // A clean cut: fade out, silence anything still ringing, start the new song from the top.
   master.gain.cancelScheduledValues(t);master.gain.setTargetAtTime(0,t,.05);
   for(const s of live)try{s.stop(t+.18);}catch{}
   song=nextSong;step=0;next=t+.22;finalOn=false;finalAt=-1;wasGrid=true;level=barLevel=.5;
   delay.delayTime.setValueAtTime(stepDur()*3,t);
   master.gain.setTargetAtTime(target(),t+.22,scene==='result'?.8:.06);
  }else master.gain.setTargetAtTime(target(),t,.12);
 }
 function startTimer(){if(ctx&&!timer&&on&&!hidden)timer=setInterval(tick,60);}
 function stopTimer(){if(timer){clearInterval(timer);timer=0;}}
 // Call from inside a user gesture (pointerdown/touchend/keydown/click).
 function unlock(){
  if(!on)return;
  if(!ctx){
   // (a touch pointerdown is no gesture yet: wait for the touchend/click rather than make a context the browser blocks)
   if(typeof navigator!=='undefined'&&navigator.userActivation&&!navigator.userActivation.isActive)return;
   if(!build())return;scene='';next=0;delay.delayTime.value=stepDur()*3;
  }
  if(ctx.state!=='running')ctx.resume().catch(()=>{});
  opts.hold?.(true);
  startTimer();tick();
 }
 function setOn(v,gesture=true){
  on=!!v;
  if(ctx){
   const t=ctx.currentTime;
   if(on)master.gain.setTargetAtTime(target(),t,.1);
   else{master.gain.cancelScheduledValues(t);master.gain.setTargetAtTime(0,t,.05);for(const s of live)try{s.stop(t+.2);}catch{}}
  }
  if(!on){stopTimer();opts.hold?.(false);if(own&&ctx)setTimeout(()=>{if(!on&&ctx.state==='running')ctx.suspend().catch(()=>{});},400);}
  else if(gesture)unlock();else startTimer();
 }
 // 'garage', 'race', 'paused' or 'result'.
 // fresh: a new race on the same scene (再跑一次 / restart from the pause menu) starts the track again.
 function setScene(s,isFresh=false){want=s;if(isFresh)fresh=true;if(ctx&&on&&ctx.state==='running')tick();}
 // Per frame during a race: just remembers the numbers; the timer reads them.
 function race(o){raw.count=o.count;raw.lap=o.lap;raw.laps=o.laps;raw.progress=o.progress;raw.v=o.v;raw.near=o.near;raw.deploy=o.deploy;}
 function setDuck(v){duck=!!v;if(ctx&&on&&scene)master.gain.setTargetAtTime(target(),ctx.currentTime,.2);}
 // The page went to the background: stop scheduling (timers are throttled there) and fade out.
 function setHidden(h){
  hidden=!!h;
  if(!ctx)return;
  const t=ctx.currentTime;
  if(hidden){stopTimer();opts.hold?.(false);master.gain.cancelScheduledValues(t);master.gain.setTargetAtTime(0,t,.05);}
  else if(on){opts.hold?.(true);master.gain.setTargetAtTime(target(),t,.2);startTimer();}
 }
 return {unlock,setOn,setScene,race,setDuck,setHidden,
  get on(){return on;},get scene(){return scene||want;},get state(){return ctx?ctx.state:'none';},get notes(){return scheduled;},
  // For tests: schedule a stretch of music on a given (offline) context without the timer.
  _render(c,s,seconds,mix){build(c);on=true;want=s;scene='';change();if(mix)Object.assign(raw,mix);next=0;step=0;fill(seconds);master.gain.cancelScheduledValues(0);master.gain.setValueAtTime(target(),0);return scheduled;},
 };
}
