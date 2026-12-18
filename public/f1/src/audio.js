// FORMULA 26 sound: procedural Web Audio, no samples. The 1.6 L V6 is an rpm-locked harmonic
// series (one four-stroke cycle = two crank turns, six firings: the firing order is the 6th
// harmonic of the cycle, each bank adds the half orders), with throttle-dependent timbre and
// grit, gear-shift cuts and overrun crackle, then turbo whistle, MGU-K whine (deploy and
// harvest), tyre scrub near the grip limit, kerb and verge rumble, wind, impacts, nearby rivals
// with distance and Doppler, and start-light beeps. About ten oscillators and one shared noise
// buffer: cheap enough for phones. The context is suspended whenever the race is not running.
import {clamp} from './sim.js?v=1';

// Harmonic amplitudes of one engine cycle: 6n = firing order and its harmonics, 3 + 6n = bank
// (half) orders, small low orders = cylinder-to-cylinder irregularity (the "firing-order feel").
function harmonics(on){
 const a=new Float32Array(64);
 for(let n=1;n<64;n++){
  const fire=n%6===0,bank=n%3===0&&!fire;
  a[n]=fire?(on?1:.75)*Math.pow(n/6,on?-.72:-1.15):bank?(on?.34:.42)*Math.pow(n/3,on?-.8:-1.2):(on?.05:.07)*(1+Math.sin(n*2.3))/(1+n*.09);
 }
 return a;
}
const curve=k=>{const c=new Float32Array(1024);for(let i=0;i<1024;i++){const x=i/511.5-1;c[i]=Math.tanh(k*x)/Math.tanh(k);}return c;};

export function makeAudio(){
 let ctx=null,N=null,muted=true,racing=false,lastT=0;
 const prev={cut:0,gear:1,impact:0,bump:0,brake:0,surface:'asphalt',boostLvl:0};
 const AC=typeof window!=='undefined'&&(window.AudioContext||window.webkitAudioContext);

 function build(){
  ctx=new AC({latencyHint:'interactive'});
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
  const wave=on=>{const a=harmonics(on);return c.createPeriodicWave(new Float32Array(64),a);};
  const waveOn=wave(true),waveOff=wave(false);
  // Engine bus: on/off-throttle voices -> soft clipper (more drive with load) -> low-pass.
  const eng=gain(0,master),tone=filt('lowpass',1800,.9,eng),shape=c.createWaveShaper();shape.curve=curve(2.2);shape.oversample='2x';shape.connect(tone);
  const drive=gain(.6,shape),gOn=gain(0,drive),gOff=gain(0,drive),gSub=gain(0,drive);
  // (sub: a pure tone at the cycle frequency itself, two crank turns: body on big speakers.)
  const on=osc(waveOn,50,gOn),offv=osc(waveOff,50,gOff),sub=osc('sine',50,gSub);
  // Exhaust rasp: noise around twice the firing frequency, opened with the throttle.
  const raspG=gain(0,tone),rasp=filt('bandpass',900,2.2,raspG);noise(0).connect(rasp);
  // Turbo whistle (lagging boost) and MGU-K whine (geared to the crank).
  const turboG=gain(0,master),turbo=osc('sine',2400,turboG);
  const kG=gain(0,master),kBand=filt('bandpass',1800,6,kG),mguk=osc('sawtooth',1800,kBand);
  // Tyre scrub / lock-up squeal, kerb rumble, verge (grass, gravel) and wind.
  const scrubG=gain(0,master),scrub=filt('bandpass',1100,1.4,scrubG);noise(.5).connect(scrub);
  const kerbG=gain(0,master),kerbF=filt('lowpass',240,1,kerbG),kerb=osc('square',30,kerbF);
  const vergeG=gain(0,master),verge=filt('lowpass',420,.8,vergeG);noise(1).connect(verge);
  const windG=gain(0,master),wind=filt('bandpass',500,.6,windG);noise(1.5).connect(wind);
  // Two rival voices (the nearest cars), panned and attenuated.
  const ai=[0,1].map(()=>{const p=c.createStereoPanner?c.createStereoPanner():null,g=gain(0),lp=filt('lowpass',1500,.8,g);
   if(p){g.connect(p);p.connect(master);}else g.connect(master);
   return {o:osc(waveOn,40,lp),g,p,lp,car:null,d:0};});
  N={master,comp,eng,tone,drive,gOn,gOff,gSub,on,offv,sub,rasp,raspG,turbo,turboG,mguk,kBand,kG,scrub,scrubG,kerb,kerbG,vergeG,verge,windG,wind,ai,noise,gain,filt,osc};
 }
 const set=(p,v,tc=.03)=>p.setTargetAtTime(v,ctx.currentTime,tc);

 // The graph is only built from a user gesture (the start, resume and sound taps call unlock), so a
 // page load with sound saved on creates nothing and the browser logs no autoplay warnings. Built
 // outside a race (the sound tap in the garage), it is suspended straight away: nothing runs while
 // the race clock does not (the check waits for the rest of the tap: 发车 starts the race in it).
 function unlock(){
  if(muted||!AC)return;
  try{
   if(!ctx){build();queueMicrotask(()=>{if(!racing&&ctx.state==='running')ctx.suspend().catch(()=>{});});}
   if(ctx.state==='suspended'&&racing)ctx.resume().catch(()=>{});
  }catch{}
 }
 function setMuted(m){
  muted=m;if(!ctx)return;
  set(N.master.gain,m||!racing?0:.9,.05);
  if(m)setTimeout(()=>{if(muted&&ctx.state==='running')ctx.suspend().catch(()=>{});},150);
  else if(racing)ctx.resume().catch(()=>{});
 }
 // racing: true while the race clock runs; false when paused, finished or back in the garage.
 function race(on){
  racing=on;if(!ctx)return;
  if(on&&!muted){ctx.resume().catch(()=>{});set(N.master.gain,.9,.05);}
  else{set(N.master.gain,0,.03);setTimeout(()=>{if(!racing&&ctx.state==='running')ctx.suspend().catch(()=>{});},160);}
 }
 // Short one-shot voices: start-light beeps, impacts, overrun crackle.
 function beep(f,span=.2,vol=.05){
  if(muted||!ctx||ctx.state!=='running')return;
  const t=ctx.currentTime,o=ctx.createOscillator(),g=ctx.createGain();
  o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+span);
  o.connect(g);g.connect(N.comp);o.start(t);o.stop(t+span+.02);o.onended=()=>{o.disconnect();g.disconnect();};
 }
 function burst(f,q,span,vol,thump=0){
  const t=ctx.currentTime,src=N.noise(Math.random()*1.8),g=N.gain(0,N.master),b=N.filt('bandpass',f,q,g);
  src.connect(b);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+span);src.stop(t+span+.02);
  src.onended=()=>{src.disconnect();b.disconnect();g.disconnect();};
  if(thump){const o=ctx.createOscillator(),k=ctx.createGain();o.frequency.setValueAtTime(90,t);o.frequency.exponentialRampToValueAtTime(38,t+.2);
   k.gain.setValueAtTime(thump,t);k.gain.exponentialRampToValueAtTime(.0001,t+.25);o.connect(k);k.connect(N.master);o.start(t);o.stop(t+.27);o.onended=()=>{o.disconnect();k.disconnect();};}
 }

 // Per frame (throttled to ~40 Hz): g = the player's car, cockpit = onboard camera.
 function update(g,{cockpit=false}={}){
  if(muted||!ctx||!racing||ctx.state!=='running'||!g)return;
  const t=ctx.currentTime;if(t-lastT<.024)return;lastT=t;
  const v=g.v||0,rpm=clamp(g.rpm||4000,3000,13000),thr=g.count>0?.35:clamp(g.throttle??0,0,1),fc=rpm/120;
  // Engine pitch: the cycle frequency (firing order = 6th harmonic: 600 Hz at 12,000 rpm).
  set(N.on.frequency,fc,.012);set(N.offv.frequency,fc,.012);set(N.sub.frequency,fc,.012);
  const load=g.count>0?.3:thr,lift=1-load,r=rpm/12500;
  set(N.gOn.gain,.10+.30*load*r,.03);set(N.gOff.gain,.16*lift*(.5+.5*r),.03);set(N.gSub.gain,.03+.03*load,.05);
  set(N.drive.gain,.45+.9*load,.04);
  set(N.tone.frequency,700+2600*load*r+600*r,.04);
  set(N.rasp.frequency,fc*12,.02);set(N.raspG.gain,.035*load*r,.05);
  // Gear shifts: a 40 ms torque cut on the way up, a crackle on the way down under braking.
  const gear=g.gear||1,level=(cockpit?.5:.42)*(g.count>0?.75:1);
  if(gear>prev.gear){N.eng.gain.cancelScheduledValues(t);N.eng.gain.setValueAtTime(.12,t);N.eng.gain.linearRampToValueAtTime(level,t+.05);prev.cut=t+.06;}
  else{if(gear<prev.gear&&(g.brake||0)>.2&&Math.random()<.7)burst(1800+Math.random()*900,1.2,.07,.06);if(t>prev.cut)set(N.eng.gain,level,.06);}
  prev.gear=gear;
  // Turbo spools with load and rpm (with lag); the MGU-K whines when it deploys or harvests.
  prev.boostLvl+=(load*r-prev.boostLvl)*.08;
  set(N.turbo.frequency,1900+4300*prev.boostLvl,.08);set(N.turboG.gain,.010*prev.boostLvl,.08);
  const harvest=(g.brake||0)>.05&&v>8?clamp(g.brake,0,1):0,deploy=g.deploy?1:load>.5&&g.ers>.12?.3:0;
  set(N.mguk.frequency,rpm/60*8.5,.02);set(N.kBand.frequency,rpm/60*8.5,.02);set(N.kG.gain,.05*Math.max(deploy,harvest*.8),.05);
  // Tyres: scrub rises from 85 % of the friction circle, understeer and lock-ups add squeal.
  const use=Math.abs(g.alat||0)/Math.max(g.grip||1,5),lock=(g.brake||0)>.85&&v>12?.4:0;
  const sc=clamp((use-.85)/.15,0,1)*.7+clamp((g.under||0)*3,0,1)+lock;
  set(N.scrub.frequency,650+700*clamp(use,0,1.3)+lock*500,.05);set(N.scrubG.gain,.07*clamp(sc,0,1.4)*clamp(v/18,0,1),.04);
  // Kerbs (stripes about a metre apart), grass and gravel rumble.
  const surf=g.surface||'asphalt',onKerb=surf==='kerb'?1:0,rough=surf==='gravel'?1:surf==='grass'?.65:surf==='runoff'?.25:0;
  set(N.kerb.frequency,clamp(v/1.05,8,95),.02);set(N.kerbG.gain,.11*onKerb*clamp(v/15,0,1),.02);
  set(N.vergeG.gain,.12*rough*clamp(v/12,0,1),.04);set(N.verge.frequency,260+rough*300+v*2,.05);
  // Wind: grows with the square of speed; muffled a little in the cockpit.
  const w=(v/90)**2;set(N.wind.frequency,320+v*16,.1);set(N.windG.gain,(cockpit?.035:.05)*clamp(w,0,1.4),.1);
  // Impacts: barrier hits and car contact.
  const hit=Math.max((g.impact||0)-prev.impact,(g.bump||0)-prev.bump);
  if(hit>1.2)burst(900,.7,.28,clamp(hit/14,.05,.32),clamp(hit/10,.05,.5));
  prev.impact=g.impact||0;prev.bump=g.bump||0;
  // Rivals: the two nearest cars within 160 m, Doppler from how fast the gap opens or closes.
  const L=g.track.length,near=[];
  for(const a of g.players||[]){const gap=((a.s-g.s)%L+L*1.5)%L-L*.5;if(Math.abs(gap)<160)near.push({a,gap});}
  near.sort((p,q)=>Math.abs(p.gap)-Math.abs(q.gap));
  for(const vo of N.ai)if(vo.car&&!near.slice(0,2).some(n=>n.a===vo.car)){vo.car=null;set(vo.g.gain,0,.08);}
  for(const n of near.slice(0,2)){
   let vo=N.ai.find(x=>x.car===n.a)||N.ai.find(x=>!x.car);if(!vo)continue;
   const d=Math.hypot(n.gap,(n.a.x||0)-(g.x||0));
   if(vo.car!==n.a){vo.car=n.a;vo.d=d;}
   const rate=clamp((d-vo.d)/Math.max(t-(vo.t||t-.025),.016),-120,120);vo.d=d;vo.t=t;
   const dop=343/(343+rate),fa=clamp(n.a.rpm||10000,3000,13000)/120*dop;
   set(vo.o.frequency,fa,.03);set(vo.lp.frequency,900+1400*clamp(n.a.throttle??1,0,1),.05);
   set(vo.g.gain,.16/(1+(d/9)**1.4)*(n.gap<0?.8:1),.05);
   if(vo.p)set(vo.p.pan,clamp(((n.a.x||0)-(g.x||0))/(Math.abs(n.gap)+3),-.85,.85),.05);
  }
 }
 return {unlock,setMuted,race,beep,update,get muted(){return muted;},get running(){return !!ctx&&ctx.state==='running';}};
}
