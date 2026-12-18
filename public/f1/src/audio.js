// FORMULA 26 sound: everything is synthesised with Web Audio, no audio files.
// The engine note follows a 1.6 L V6 turbo hybrid: three firing pulses per crank turn, so the
// firing frequency is rpm / 20, about 200 Hz at idle and 600 Hz near the 12 000 rpm limit.
// That range is what a phone speaker can play (the old 35–150 Hz hum was below it).
// Phones need three things for any sound at all: the context must be made and resumed inside a
// touch (iOS, WeChat), it must be resumed again after an interruption (call, app switch), and on
// iPhone Web Audio is silenced by the ring/silent switch unless the page asks for media playback.
const TAU=Math.PI*2;
export const GEAR_TOP=[0,24,34,44,54,64,74,84,99];   // m/s at the shift point of gears 1–8
export function gearOf(v){let g=1;while(g<8&&v>GEAR_TOP[g]*.98)g++;return g;}
export function rpmOf(v){
 const g=gearOf(v),lo=g>1?GEAR_TOP[g-1]*.98:0,hi=GEAR_TOP[g];
 // After an upshift the revs fall to about 10 500; first gear starts from the launch revs.
 const from=g>1?10500:5200,u=Math.max(0,Math.min(1,(v-lo)/(hi-lo)));
 return v<.5?4300:from+(12100-from)*u;
}

export function makeAudio(){
 let ctx=null,out,engine=null,rival=null,noise=null,wind,squeal,rumble,whine,turbo,silent=null,on=false,gear=1,last=0,tick=0;
 function curve(){const n=1024,c=new Float32Array(n);for(let i=0;i<n;i++){const x=i/(n-1)*2-1;c[i]=Math.tanh(x*2.4)/Math.tanh(2.4);}return c;}
 function noiseBuffer(){
  const len=ctx.sampleRate*2,b=ctx.createBuffer(1,len,ctx.sampleRate),d=b.getChannelData(0);
  for(let i=0;i<len;i++)d[i]=Math.random()*2-1;return b;
 }
 function loop(filterType,freq,q){
  const src=ctx.createBufferSource();src.buffer=noise;src.loop=true;
  const f=ctx.createBiquadFilter();f.type=filterType;f.frequency.value=freq;f.Q.value=q;
  const g=ctx.createGain();g.gain.value=0;src.connect(f);f.connect(g);g.connect(out);src.start();
  return {f,g};
 }
 function voice(level){
  // Firing order, half order (crank) and an exhaust rasp, through soft clipping and a cabin-ish filter.
  const a=ctx.createOscillator(),b=ctx.createOscillator(),c=ctx.createOscillator();
  a.type='sawtooth';b.type='square';c.type='sawtooth';
  const ga=ctx.createGain(),gb=ctx.createGain(),gc=ctx.createGain();ga.gain.value=.55;gb.gain.value=.22;gc.gain.value=.18;
  const shape=ctx.createWaveShaper();shape.curve=curve();
  const rasp=ctx.createBiquadFilter();rasp.type='peaking';rasp.frequency.value=1650;rasp.Q.value=1.1;rasp.gain.value=7;
  const lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2400;lp.Q.value=.7;
  const hp=ctx.createBiquadFilter();hp.type='highpass';hp.frequency.value=120;
  const g=ctx.createGain();g.gain.value=0;
  a.connect(ga);b.connect(gb);c.connect(gc);ga.connect(shape);gb.connect(shape);gc.connect(shape);
  shape.connect(rasp);rasp.connect(lp);lp.connect(hp);hp.connect(g);g.connect(out);
  a.start();b.start();c.start();
  return {a,b,c,lp,g,level};
 }
 function build(){
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;
  try{ctx=new AC({latencyHint:'interactive'});}catch{ctx=new AC();}
  const comp=ctx.createDynamicsCompressor();comp.threshold.value=-16;comp.ratio.value=5;comp.attack.value=.004;comp.release.value=.18;
  out=ctx.createGain();out.gain.value=on?.9:0;out.connect(comp);comp.connect(ctx.destination);
  noise=noiseBuffer();
  engine=voice(.30);rival=voice(.20);
  wind=loop('bandpass',700,.6);squeal=loop('bandpass',1900,9);rumble=loop('lowpass',170,1.2);
  whine=ctx.createOscillator();whine.type='triangle';const wg=ctx.createGain();wg.gain.value=0;whine.connect(wg);wg.connect(out);whine.start();whine.g=wg;
  turbo=ctx.createOscillator();turbo.type='sine';const tg=ctx.createGain();tg.gain.value=0;turbo.connect(tg);tg.connect(out);turbo.start();turbo.g=tg;
  return true;
 }
 // iPhone ring/silent switch: ask for media playback (iOS 17+), or keep a silent media element
 // playing on older iOS so the Web Audio output is routed like music instead of ringer sounds.
 function mediaSession(){
  try{if(navigator.audioSession){navigator.audioSession.type='playback';return;}}catch{}
  if(silent||!/iP(hone|ad|od)|Macintosh.*Mobile/.test(navigator.userAgent))return;
  try{
   const rate=8000,n=800,buf=new ArrayBuffer(44+n*2),d=new DataView(buf),w=(o,s)=>{for(let i=0;i<s.length;i++)d.setUint8(o+i,s.charCodeAt(i));};
   w(0,'RIFF');d.setUint32(4,36+n*2,true);w(8,'WAVEfmt ');d.setUint32(16,16,true);d.setUint16(20,1,true);d.setUint16(22,1,true);
   d.setUint32(24,rate,true);d.setUint32(28,rate*2,true);d.setUint16(32,2,true);d.setUint16(34,16,true);w(36,'data');d.setUint32(40,n*2,true);
   silent=new Audio(URL.createObjectURL(new Blob([buf],{type:'audio/wav'})));silent.loop=true;silent.setAttribute('playsinline','');silent.volume=.01;
   silent.play().catch(()=>{});
  }catch{}
 }
 // Call from inside a user gesture (pointerdown/touchend/keydown/click).
 function unlock(){
  if(!on)return;
  if(!ctx&&!build())return;
  mediaSession();
  if(silent&&silent.paused)silent.play().catch(()=>{});
  if(ctx.state!=='running')ctx.resume().catch(()=>{});
 }
 // gesture=false only records the choice: the context is built on the first real tap.
 function setOn(v,gesture=true){
  on=!!v;
  if(ctx)out.gain.setTargetAtTime(on?.9:0,ctx.currentTime,.03);
  if(!on&&silent)silent.pause();
  if(on&&gesture)unlock();
 }
 const live=()=>on&&ctx&&ctx.state==='running';
 const set=(p,v,t,k=.05)=>p.setTargetAtTime(v,t,k);
 // Per-frame engine state. o: {v, playing, brake, deploy, harvest, slip, off, wall, near:{d, v, closing}} — closing > 0 when the gap shrinks
 function update(o){
  if(!ctx)return;
  // Stopping always silences the voices, muted or not, so unmuting later never brings back a race.
  if(!o.playing){
   const t=ctx.currentTime;
   for(const g of [engine.g,rival.g,wind.g,squeal.g,rumble.g,whine.g,turbo.g]){g.gain.cancelScheduledValues(t);g.gain.setTargetAtTime(0,t,.05);}
   return;
  }
  if(!live())return;
  const t=ctx.currentTime;
  // Update the graph at about 40 Hz: enough for pitch glides, and it keeps the frame cheap.
  if(o.playing&&t-last<.024)return;last=t;tick++;
  const v=o.playing?o.v:0,g=gearOf(v),rpm=o.playing?rpmOf(v):0,load=o.playing?(o.brake?.25:1):0;
  if(o.playing&&g!==gear&&v>3){
   // Shift: the ignition cut drops the note for a few hundredths of a second.
   engine.g.gain.cancelScheduledValues(t);engine.g.gain.setValueAtTime(engine.g.gain.value*.35,t);
   engine.g.gain.linearRampToValueAtTime(engine.level*(.55+.45*load),t+.07);
  }
  gear=g;
  const f=Math.max(60,rpm/20);
  set(engine.a.frequency,f,t,.03);set(engine.b.frequency,f*.5,t,.03);set(engine.c.frequency,f*1.502,t,.03);
  set(engine.lp.frequency,1300+load*2600+v*14,t,.06);
  set(engine.g.gain,o.playing?engine.level*(.32+.68*load)*(o.pit?.7:1):0,t,.06);
  const k=Math.min(1,v/90);
  set(wind.g.gain,o.playing?.14*k*k:0,t,.1);set(wind.f.frequency,500+v*9,t,.1);
  set(squeal.g.gain,o.playing?Math.min(.14,Math.max(0,o.slip-.82)*.55)*(v>12?1:0):0,t,.05);
  set(rumble.g.gain,o.playing&&(o.off||o.wall)?.32*Math.min(1,v/30)+(o.wall?.12:0):0,t,.05);
  set(whine.frequency,600+v*34,t,.05);set(whine.g.gain,o.playing?(o.deploy?.05:o.harvest?.025:0)*k:0,t,.08);
  set(turbo.frequency,2400+rpm*.25,t,.2);set(turbo.g.gain,o.playing?.012*load*k:0,t,.2);
  // The nearest rival: louder as it closes, pitched by the closing speed (Doppler).
  const n=o.near;
  if(n&&o.playing&&n.d<70){
   const doppler=343/Math.max(250,343-(n.closing||0)),rf=Math.max(60,rpmOf(n.v)/20)*doppler;
   set(rival.a.frequency,rf,t,.04);set(rival.b.frequency,rf*.5,t,.04);set(rival.c.frequency,rf*1.502,t,.04);
   set(rival.g.gain,rival.level/(1+n.d*.09),t,.06);
  }else set(rival.g.gain,0,t,.12);
 }
 function tone(f,span=.2,type='sine',vol=.16,at=0){
  if(!live())return;
  const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+at;
  o.type=type;o.frequency.value=f;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+span);
  o.connect(g);g.connect(out);o.start(t);o.stop(t+span+.02);o.onended=()=>{o.disconnect();g.disconnect();};
 }
 function burst(freq,span,vol,at=0,type='bandpass',q=1){
  if(!live())return;
  const s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain(),t=ctx.currentTime+at;
  s.buffer=noise;f.type=type;f.frequency.value=freq;f.Q.value=q;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+span);
  s.connect(f);f.connect(g);g.connect(out);s.start(t,Math.random()*1.5);s.stop(t+span+.02);s.onended=()=>{s.disconnect();f.disconnect();g.disconnect();};
 }
 const sfx={
  light:()=>tone(520,.16,'square',.07),
  go:()=>{tone(880,.3,'square',.08);tone(1320,.3,'sine',.06);},
  hit:(k=1)=>{burst(140,.28,.5*k,0,'lowpass',1);burst(2400,.12,.16*k,0,'bandpass',2);},
  // Four wheel guns, then the jack drop.
  wheels:()=>{for(let i=0;i<4;i++)burst(3200,.16,.14,i*.11,'bandpass',4);burst(160,.22,.3,.62,'lowpass',1);},
  limiter:()=>{tone(1180,.07,'square',.05);tone(1180,.07,'square',.05,.12);},
  radio:()=>{burst(2200,.06,.06,0,'bandpass',3);tone(980,.09,'sine',.07,.05);},
  finish:()=>{[523,659,784,1047].forEach((f,i)=>tone(f,.42,'triangle',.11,i*.13));},
  warn:()=>{tone(740,.12,'square',.06);tone(560,.16,'square',.06,.14);},
 };
 // context: the music shares this AudioContext when it exists (one context is lighter on phones).
 return {unlock,setOn,update,sfx,get on(){return on;},get state(){return ctx?ctx.state:'none';},get context(){return ctx;}};
}
