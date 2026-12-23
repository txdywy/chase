// FORMULA 26 sound: procedural Web Audio, no samples. The 1.6 L V6 is an rpm-locked harmonic
// series: one four-stroke cycle is two crank turns with six firings, so the firing order is the
// 6th harmonic of the cycle (rpm / 20: 200 Hz at 4,000 rpm, 600 Hz at 12,000) and each bank adds
// the half orders. That 200-600 Hz band and its overtones are what a phone speaker can play, so
// the voice is high-passed below it (no sub-bass hum eating the headroom) and given presence
// around 1.6 kHz. On top: throttle-dependent timbre and grit, gear-shift cuts, overrun crackle,
// the held revs and limiter stutter of a launch, turbo whistle, MGU-K whine (deploy and harvest),
// tyre scrub near the grip limit, kerb and verge rumble, wind, reverse-gear whine, impacts, two
// nearby rivals with distance, pan and Doppler, and one-shots for the start lights, flags, pit
// stops and the flag. About a dozen oscillators and one shared noise buffer: cheap on phones.
// Sound is on by default and starts with the first tap (browsers allow nothing earlier); the
// context is suspended whenever no race is running (garage, pause, results, hidden page), unless
// the background music (music.js, which shares this context) holds it awake.
import {clamp} from './sim.js?v=10';

// Harmonic amplitudes of one engine cycle: 6n = firing order and its harmonics, 3 + 6n = bank
// (half) orders, small other orders = cylinder-to-cylinder irregularity (the "firing-order feel").
function harmonics(on){
 const a=new Float32Array(64);
 for(let n=2;n<64;n++){
  const fire=n%6===0,bank=n%3===0&&!fire;
  a[n]=fire?(on?1:.75)*Math.pow(n/6,on?-.7:-1.1):bank?(on?.46:.5)*Math.pow(n/3,on?-.8:-1.2):(on?.05:.07)*(1+Math.sin(n*2.3))/(1+n*.09);
 }
 return a;
}
const curve=k=>{const c=new Float32Array(1024);for(let i=0;i<1024;i++){const x=i/511.5-1;c[i]=Math.tanh(k*x)/Math.tanh(k);}return c;};

export function makeAudio(){
 let ctx=null,N=null,on=true,racing=false,lastT=0,quiet=0,doze=0,silent=null,held=false;
 const AC=typeof window!=='undefined'&&(window.AudioContext||window.webkitAudioContext);
 const prev={cut:0,gear:1,impact:0,bump:0,boost:0,thr:0};
 const E={g:null,n:-1,launched:false,flag:null,recover:false,wrong:false,wrongAt:-9,pit:null};   // race-event edges, tracked even while silent
 const near=[{a:null,gap:0},{a:null,gap:0}];   // the two nearest rivals (reused: no garbage per frame)

 function build(){
  context(true);
  const c=ctx,now=c.currentTime;
  const comp=c.createDynamicsCompressor();comp.threshold.value=-16;comp.knee.value=12;comp.ratio.value=4;comp.attack.value=.004;comp.release.value=.18;
  const master=c.createGain();master.gain.value=0;master.connect(comp);comp.connect(c.destination);
  // Two seconds of white noise, shared by every noisy voice (each loops it from its own offset).
  const buf=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=buf.getChannelData(0);let s=12345;
  for(let i=0;i<d.length;i++){s=(s*1103515245+12345)>>>0;d[i]=s/2147483648-1;}
  const noise=off=>{const n=c.createBufferSource();n.buffer=buf;n.loop=true;n.start(now,off);return n;};
  const gain=(v=0,to)=>{const g=c.createGain();g.gain.value=v;if(to)g.connect(to);return g;};
  const filt=(type,f,q=.7,to)=>{const b=c.createBiquadFilter();b.type=type;b.frequency.value=f;b.Q.value=q;if(to)b.connect(to);return b;};
  const osc=(type,f,to)=>{const o=c.createOscillator();if(typeof type==='string')o.type=type;else o.setPeriodicWave(type);o.frequency.value=f;if(to)o.connect(to);o.start(now);return o;};
  const wave=on=>c.createPeriodicWave(new Float32Array(64),harmonics(on));
  const waveOn=wave(true),waveOff=wave(false);
  // Continuous voices share the bus (faded out when the race stops); one-shots go to master, so
  // the chequered-flag fanfare still plays over the results.
  const bus=gain(0,master);
  // Engine: on/off-throttle voices -> soft clipper (more drive with load) -> low-pass -> presence
  // peak -> high-pass under the firing band -> level.
  const eng=gain(0,bus),hp=filt('highpass',150,.75,eng),peak=filt('peaking',1650,1.1,hp);peak.gain.value=6;
  const tone=filt('lowpass',1800,.9,peak),shape=c.createWaveShaper();shape.curve=curve(2.2);shape.oversample='2x';shape.connect(tone);
  const drive=gain(.6,shape),gOn=gain(0,drive),gOff=gain(0,drive);
  const fOn=osc(waveOn,50,gOn),fOff=osc(waveOff,50,gOff);
  // Exhaust rasp: noise around twice the firing frequency, opened with the throttle.
  const raspG=gain(0,tone),rasp=filt('bandpass',900,2.2,raspG);noise(0).connect(rasp);
  // Turbo whistle (lagging boost), MGU-K whine (geared to the crank), reverse-gear whine.
  const turboG=gain(0,bus),turbo=osc('sine',2400,turboG);
  const kG=gain(0,bus),kBand=filt('bandpass',1800,6,kG),mguk=osc('sawtooth',1800,kBand);
  const revG=gain(0,bus),rev=osc('triangle',300,revG);
  // Tyre scrub / lock-up squeal, kerb rumble, verge (grass, gravel) and wind.
  const scrubG=gain(0,bus),scrub=filt('bandpass',1100,1.4,scrubG);noise(.5).connect(scrub);
  const kerbG=gain(0,bus),kerbF=filt('lowpass',1300,1.2,kerbG),kerb=osc('square',30,kerbF);
  const vergeG=gain(0,bus),verge=filt('lowpass',420,.8,vergeG);noise(1).connect(verge);
  const windG=gain(0,bus),wind=filt('bandpass',600,.6,windG);noise(1.5).connect(wind);
  // Two rival voices (the nearest cars), panned and attenuated, high-passed like the engine.
  const rivals=filt('highpass',170,.7,bus);
  const ai=[0,1].map(()=>{const p=c.createStereoPanner?c.createStereoPanner():null,g=gain(0),lp=filt('lowpass',1500,.8,g);
   if(p){g.connect(p);p.connect(rivals);}else g.connect(rivals);
   return {o:osc(waveOn,40,lp),g,p,lp,car:null,d:0,t:0};});
  N={master,bus,eng,tone,drive,gOn,gOff,fOn,fOff,rasp,raspG,turbo,turboG,mguk,kBand,kG,rev,revG,scrub,scrubG,kerb,kerbG,vergeG,verge,windG,wind,ai,buf};
 }
 // Every automation goes through here; values that did not change are skipped (cheap frames).
 const set=(p,v,tc=.03)=>{if(Math.abs(p._v-v)<=Math.abs(v)*.002+1e-5)return;p._v=v;p.setTargetAtTime(v,ctx.currentTime,tc);};
 const live=()=>on&&!!N&&ctx.state==='running';
 // iPhone ring/silent switch: ask for media playback (iOS 17+), or keep a silent media element
 // playing on older iOS so the Web Audio output is routed like music instead of ringer sounds.
 function mediaSession(){
  try{if(navigator.audioSession){navigator.audioSession.type='playback';return;}}catch{}
  const ua=navigator.userAgent;   // (iPadOS asks for desktop pages: a "Macintosh" with a touch screen)
  if(silent||!(/iP(hone|ad|od)/.test(ua)||/Macintosh/.test(ua)&&navigator.maxTouchPoints>1))return;
  try{
   const rate=8000,n=800,b=new ArrayBuffer(44+n*2),v=new DataView(b),w=(o,s)=>{for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i));};
   w(0,'RIFF');v.setUint32(4,36+n*2,true);w(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);
   v.setUint32(24,rate,true);v.setUint32(28,rate*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,n*2,true);
   silent=new Audio(URL.createObjectURL(new Blob([b],{type:'audio/wav'})));silent.loop=true;silent.setAttribute('playsinline','');
  }catch{silent=null;}
 }
 // Suspend once the race has stopped and the last one-shot has rung out.
 function sleep(){
  clearTimeout(doze);
  doze=setTimeout(function z(){
   if(!ctx||racing&&on||held)return;
   const left=quiet-ctx.currentTime;if(left>0&&on){doze=setTimeout(z,left*1000+60);return;}
   if(ctx.state==='running')ctx.suspend().catch(()=>{});
   silent?.pause();
  },160);
 }
 function wake(){
  clearTimeout(doze);
  // A suspend request can already be queued while state still reads running.
  // Always queue resume after it; relying on the snapshot can leave the race silent.
  ctx.resume().catch(()=>{});
  if(silent?.paused)silent.play().catch(()=>{});
 }
 // Call from every user gesture (tap, click, key). Builds the graph on the first one that counts
 // as a gesture (so loading the page creates nothing and logs no autoplay warning) and resumes the
 // context in a race, also after a phone call or a trip to the home screen interrupted it. Built
 // outside a race (a tap in the garage) it is suspended again a moment later, unless that same
 // tap starts the race (发车).
 function unlock(){
  if(!on||!AC)return;
  if(navigator.userActivation&&!navigator.userActivation.isActive)return;   // (a touch pointerdown is no gesture yet)
  try{
   mediaSession();
   if(!N){   // (the music may have made the context already)
    const had=ctx;
    try{build();}catch{if(!had){try{ctx?.close();}catch{}ctx=null;}N=null;return;}   // (no half-built graph left behind)
    race(racing);
   }else if(racing)wake();
  }catch{}
 }
 // The shared AudioContext, made on first use (create: inside a gesture) without the engine graph:
// the music plays on it even while the sound effects are off.
function context(create=false){
 if(!ctx&&create&&AC){try{ctx=new AC({latencyHint:'interactive'});}catch{ctx=new AC();}}
 return ctx;
}
// The music holds the context awake out of a race (garage, pause, results) and lets go when it
// stops or the page is hidden; with nothing else playing the context is then suspended again.
function hold(v){
 held=!!v;if(!ctx)return;
 if(held){try{mediaSession();}catch{}wake();}
 else if(!(racing&&on&&N))sleep();
}
// The 声音 switch; gesture=false (the saved setting at load) only records it.
 function setOn(v,gesture=true){
  on=!!v;
  if(on&&gesture)unlock();
  if(N)race(racing);
 }
 // racing: true while the race clock runs; false when paused, finished or back in the garage.
 // Out of a race the continuous voices fade and the context is suspended once the last one-shot
 // (the flag fanfare) has rung out; muted, everything goes quiet at once.
 function race(v){
  racing=!!v;if(!N)return;
  const go=racing&&on;
  set(N.master.gain,on?.9:0,.04);set(N.bus.gain,go?1:0,go?.04:.03);
  if(go)wake();else sleep();
 }

 // One-shots: a tone or a filtered noise burst, at = delay (s).
 function tone(f,span=.2,type='sine',vol=.1,at=0){
  if(!live())return;
  const t=ctx.currentTime+at,o=ctx.createOscillator(),g=ctx.createGain();
  o.type=type;o.frequency.value=f;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+span);
  o.connect(g);g.connect(N.master);o.start(t);o.stop(t+span+.02);o.onended=()=>{o.disconnect();g.disconnect();};
  quiet=Math.max(quiet,t+span);
 }
 function burst(f,span,vol,at=0,type='bandpass',q=1){
  if(!live())return;
  const t=ctx.currentTime+at,s=ctx.createBufferSource(),b=ctx.createBiquadFilter(),g=ctx.createGain();
  s.buffer=N.buf;b.type=type;b.frequency.value=f;b.Q.value=q;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+span);
  s.connect(b);b.connect(g);g.connect(N.master);s.start(t,Math.random()*1.8);s.stop(t+span+.02);s.onended=()=>{s.disconnect();b.disconnect();g.disconnect();};
  quiet=Math.max(quiet,t+span);
 }
 function thump(k){
  if(!live())return;
  const t=ctx.currentTime,o=ctx.createOscillator(),g=ctx.createGain();
  o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(55,t+.2);
  g.gain.setValueAtTime(k,t);g.gain.exponentialRampToValueAtTime(.0001,t+.25);o.connect(g);g.connect(N.master);o.start(t);o.stop(t+.27);o.onended=()=>{o.disconnect();g.disconnect();};
 }
 const sfx={
  light:()=>tone(520,.16,'square',.06),                         // one pair of red lights
  count:()=>tone(600,.14,'square',.05),                         // time-trial countdown
  go:()=>{tone(880,.3,'square',.07);tone(1320,.3,'sine',.05);},  // lights out
  launch:()=>burst(1500,.45,.07,0,'bandpass',1.4),               // wheelspin chirp off the line
  hit:(k=1)=>{k=clamp(k,.1,1.6);burst(900,.28,.18*k,0,'bandpass',.7);burst(2400,.12,.12*k,0,'bandpass',2);thump(.32*k);},
  crackle:()=>burst(1800+Math.random()*900,.07,.06,0,'bandpass',1.2),
  chuff:(k=1)=>burst(2600,.22,.045*k,0,'bandpass',.9),            // wastegate on a lift
  // Pit stop: four wheel guns, then the jack drop; the pit-lane limiter; a radio click.
  wheels:()=>{for(let i=0;i<4;i++)burst(3200,.16,.14,i*.11,'bandpass',4);burst(160,.22,.3,.62,'lowpass',1);},
  limiter:()=>{tone(1180,.07,'square',.05);tone(1180,.07,'square',.05,.12);},
  radio:()=>{burst(2200,.06,.06,0,'bandpass',3);tone(980,.09,'sine',.07,.05);},
  warn:()=>{tone(740,.12,'square',.06);tone(560,.16,'square',.06,.14);},
  finish:(best=false)=>{[523,659,784,1047].forEach((f,i)=>tone(f,.42,'triangle',.11,i*.13));if(best)tone(1319,.6,'triangle',.09,.55);},
 };

 // Race events from the state's edges: start lights, lights out, the launch, flags, contact, the
 // recovery offer, facing the wrong way and the pit stop. play=false only keeps the edges current
 // (muted), so turning the sound on later never replays an old event.
 function events(g,play){
  const race=g.mode==='race',n=g.count>0?(race?g.lights:Math.min(3,Math.ceil(g.count))):0,ph=g.pit?.phase||null;
  if(E.g!==g){E.g=g;E.n=-1;E.launched=g.launched;E.flag=g.flag;E.recover=g.recover;E.wrong=g.wrong;E.wrongAt=-9;E.pit=ph;}
  if(n!==E.n){if(play)if(g.count>0&&n>0)(race?sfx.light:sfx.count)();else if(g.count<=0&&E.n>0)sfx.go();E.n=n;}
  if(g.launched&&!E.launched&&race&&play)sfx.launch();
  if(g.flag!==E.flag&&g.flag&&play)(g.flag.kind==='penalty'||g.flag.kind==='jump'||g.flag.kind==='pass'?sfx.warn:sfx.radio)();
  if(g.recover&&!E.recover&&play)sfx.radio();
  if(g.wrong&&!E.wrong&&g.count<=0&&g.t-E.wrongAt>6){E.wrongAt=g.t;if(play)sfx.warn();}
  if(ph!==E.pit&&play){if(ph==='in')sfx.limiter();else if(ph==='stop')sfx.wheels();else if(ph==='out')sfx.radio();}
  E.launched=g.launched;E.flag=g.flag;E.recover=g.recover;E.wrong=g.wrong;E.pit=ph;
 }

  // Per frame (throttled to ~40 Hz, allocation-free): g = the player's car (sim state), cockpit =
 // the onboard camera.
 function update(g,cockpit=false){
  if(!g)return;
  // (while the context is still resuming at the start, the edges wait: the first light still rings)
  if(!live()||!racing){if(!(on&&racing&&N))events(g,false);return;}
  const t=ctx.currentTime;if(t-lastT<.024)return;lastT=t;
  events(g,true);
  const v=g.v||0,held=g.count>0||!g.launched,pit=!!g.pit?.phase&&g.pit.phase!=='stop';
  // Held revs on the grid and in the pit lane: the launch map / limiter bounces the note a little.
  const wob=held||pit?Math.sin(t*44)*140+Math.sin(t*17)*60:0;
  // (in reverse the sim holds the revs high for torque; the note stays a slow crawl's)
  const base=g.rgear?Math.min(g.rpm||4000,5000+1500*clamp(g.throttle??0,0,1)+v*500):g.rpm||4000;
  const rpm=clamp(base+wob,3000,13000),fc=rpm/120;
  const load=held?.45:pit?.35:g.rgear?.4+.3*clamp(g.throttle??0,0,1):clamp(g.throttle??0,0,1),lift=1-load,r=rpm/12500;
  // Engine pitch: the cycle frequency (the firing order is its 6th harmonic: 600 Hz at 12,000 rpm).
  set(N.fOn.frequency,fc,.012);set(N.fOff.frequency,fc,.012);
  set(N.gOn.gain,.12+.30*load*r,.03);set(N.gOff.gain,.2*lift*(.55+.45*r),.03);
  set(N.drive.gain,.5+.9*load,.04);
  set(N.tone.frequency,800+2600*load*r+700*r,.04);
  set(N.rasp.frequency,fc*12,.02);set(N.raspG.gain,.04*load*r,.05);
  // Gear shifts: a 40 ms torque cut on the way up, a crackle on the way down under braking.
  const gear=g.gear||1,level=(cockpit?.6:.52)*(held?.8:pit?.7:1);
  if(gear>prev.gear&&!held){N.eng.gain.cancelScheduledValues(t);N.eng.gain.setValueAtTime(level*.25,t);N.eng.gain.linearRampToValueAtTime(level,t+.05);N.eng.gain._v=level;prev.cut=t+.06;}
  else{if(gear<prev.gear&&(g.brake||0)>.2&&Math.random()<.7)sfx.crackle();if(t>prev.cut)set(N.eng.gain,level,.06);}
  prev.gear=gear;
  // Turbo spools with load and rpm (with lag: 2026 engines have no MGU-H to keep it spinning), and
  // a sudden lift at high boost dumps it through the wastegate; the MGU-K whines when it deploys
  // or harvests (also "clipping" at full throttle at the end of a straight).
  if(prev.thr>.8&&load<.25&&prev.boost>.35&&v>25&&!held)sfx.chuff(prev.boost);
  prev.thr=load;prev.boost+=(load*r-prev.boost)*.08;
  set(N.turbo.frequency,1900+4300*prev.boost,.08);set(N.turboG.gain,.011*prev.boost,.08);
  const harvest=(g.brake||0)>.05&&v>8?clamp(g.brake,0,1):g.clip?.5:0,deploy=g.deploy?1:load>.5&&g.ers>.12&&!held?.3:0;
  set(N.mguk.frequency,rpm/60*8.5,.02);set(N.kBand.frequency,rpm/60*8.5,.02);set(N.kG.gain,.05*Math.max(deploy,harvest*.8),.05);
  // Reverse gear: a straight-cut whine that rises with the speed backwards.
  set(N.rev.frequency,260+v*190,.04);set(N.revG.gain,g.rgear?.045*clamp(v*1.5,.2,1):0,.05);
  // Tyres: scrub rises from 85 % of the friction circle, understeer and lock-ups add squeal.
  const surf=g.surface||'asphalt',A=Math.max(g.grip||1,5),use=Math.abs(g.alat||0)/A,all=Math.hypot(g.alat||0,g.along||0)/A;
  const lock=(g.brake||0)>.85&&v>12&&all>.97?.5:0,spin=g.launched&&v<14&&load>.8&&!g.rgear&&surf==='asphalt'?.35:0;
  const sc=clamp((use-.85)/.15,0,1)*.7+clamp((g.under||0)*3,0,1)+lock+spin;
  set(N.scrub.frequency,650+700*clamp(use,0,1.3)+lock*500,.05);set(N.scrubG.gain,.07*clamp(sc,0,1.4)*clamp(v/(spin?4:18),0,1),.04);
  // Kerbs (stripes about a metre apart), grass and gravel rumble.
  const onKerb=surf==='kerb'?1:0,rough=surf==='gravel'?1:surf==='grass'?.65:surf==='runoff'?.25:0;
  set(N.kerb.frequency,clamp(v/1.05,8,95),.02);set(N.kerbG.gain,.075*onKerb*clamp(v/15,0,1),.02);
  set(N.vergeG.gain,.14*rough*clamp(v/12,0,1),.04);set(N.verge.frequency,350+rough*700+v*4,.05);
  // Wind: grows with the square of speed; muffled a little in the cockpit.
  const w=(v/90)**2;set(N.wind.frequency,400+v*14,.1);set(N.windG.gain,(cockpit?.045:.07)*clamp(w,0,1.4),.1);
  // Impacts: barrier hits and car contact.
  const hit=Math.max((g.impact||0)-prev.impact,(g.bump||0)-prev.bump);
  if(hit>1.2)sfx.hit(clamp(hit/9,.15,1.6));
  prev.impact=g.impact||0;prev.bump=g.bump||0;
  // A crash between rivals close by (crash.js events, before the view turns them into sparks) is heard too.
  const L=g.track.length,q=g.fx;
  if(q&&q.length&&hit<=1.2){let loud=0;for(let i=0;i<q.length;i++){const e=q[i];if(e.heard||e.k!=='hit'||e.car===g)continue;e.heard=true;const d=Math.abs(((e.s-g.s)%L+L*1.5)%L-L*.5);if(d<90)loud=Math.max(loud,clamp(e.p,0,1)*(1-d/90));}if(loud>.08)sfx.hit(loud);}
  // Rivals: the two nearest cars within 160 m, Doppler from how fast the distance changes.
  const P=g.players||[],n0=near[0],n1=near[1],x0=N.ai[0],x1=N.ai[1];n0.a=n1.a=null;
  for(let i=0;i<P.length;i++){
   const a=P[i],gap=((a.s-g.s)%L+L*1.5)%L-L*.5,d=Math.abs(gap);if(d>=160||a.out)continue;   // (a retired car is silent)
   if(!n0.a||d<Math.abs(n0.gap)){n1.a=n0.a;n1.gap=n0.gap;n0.a=a;n0.gap=gap;}else if(!n1.a||d<Math.abs(n1.gap)){n1.a=a;n1.gap=gap;}
  }
  for(let k=0;k<2;k++){const vo=N.ai[k];if(vo.car&&vo.car!==n0.a&&vo.car!==n1.a){vo.car=null;set(vo.g.gain,0,.08);}}
  for(let k=0;k<2;k++){
   const n=near[k];if(!n.a)continue;
   const vo=x0.car===n.a?x0:x1.car===n.a?x1:!x0.car?x0:!x1.car?x1:null;if(!vo)continue;
   const d=Math.hypot(n.gap,(n.a.x||0)-(g.x||0));
   if(vo.car!==n.a){vo.car=n.a;vo.d=d;vo.t=t-.025;}
   const rate=clamp((d-vo.d)/Math.max(t-vo.t,.016),-120,120);vo.d=d;vo.t=t;
   const fa=clamp(n.a.rpm||10000,3000,13000)/120*343/(343+rate);
   set(vo.o.frequency,fa,.03);set(vo.lp.frequency,900+1600*clamp(n.a.throttle??1,0,1),.05);
   set(vo.g.gain,.2/(1+(d/9)**1.4)*(n.gap<0?.8:1),.05);
   if(vo.p)set(vo.p.pan,clamp(((n.a.x||0)-(g.x||0))/(Math.abs(n.gap)+3),-.85,.85),.05);
  }
 }
 return {unlock,setOn,race,update,sfx,context,hold,get on(){return on;},get state(){return ctx?ctx.state:'none';}};
}
