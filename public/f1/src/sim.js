export const DT=1/120;
export const TRACKS=[
 {id:'Monza',name:'蒙扎',country:'意大利',official:5793,note:'长直道与重刹减速弯',gp:'italy',palette:['#a1c9dd','#dce5cc','#385542','#506347']},
 {id:'Silverstone',name:'银石',country:'英国',official:5891,note:'高速连续弯，讲究转向节奏',gp:'great-britain',palette:['#9cb3ce','#e2dfdc','#455e55','#59644b']},
 {id:'Shanghai',name:'上海',country:'中国',official:5451,note:'首弯不断收紧，后直道末端重刹',gp:'china',palette:['#c7b8ce','#f5dfca','#47655f','#586e57']},
 {id:'Spa',name:'斯帕',country:'比利时',official:7004,note:'长距离高速组合弯',gp:'belgium',palette:['#9fbacc','#e4e3c6','#345346','#4c6952']},
];
// Identifiers/power units are documented; numerical offsets are game balance, not telemetry.
export const TEAMS=[
 ['McLaren','MCL40','Mercedes','#ff8c18','#1c2538',.01,.05,.01,'高速弯均衡'],
 ['Mercedes','W17','Mercedes','#b8d2d6','#00d9bc',.03,.01,.03,'能量部署持久'],
 ['Red Bull','RB22','Red Bull Ford','#22438a','#fc423e',.025,.04,0,'转向敏锐'],
 ['Ferrari','SF-26','Ferrari','#e51432','#f9e8e6',.035,.025,.01,'出弯响应快'],
 ['Racing Bulls','VCARB 03','Red Bull Ford','#eaf4ff','#3e68ff',0,.025,.01,'均衡易上手'],
 ['Haas','VF-26','Ferrari','#e8e8ed','#ee4356',.015,-.02,0,'偏直道取向'],
 ['Williams','FW48','Mercedes','#2379f1','#e6f4fd',.045,-.025,0,'直道效率'],
 ['Aston Martin','AMR26','Honda','#008e7f','#d3f840',-.01,.045,.015,'高速弯抓地'],
 ['Audi','R26','Audi','#bfc8cd','#f34157',0,.01,.015,'中性平衡'],
 ['Cadillac','MAC-26','Ferrari','#e5e5db','#292d37',-.02,.015,.01,'线性可控'],
 ['Alpine','A526','Mercedes','#467ddd','#f992ba',.015,.01,0,'适合流畅走线'],
].map(([name,model,pu,color,accent,power,grip,regen,style],i)=>({name,model,pu,color,accent,power,grip,regen,style,id:i}));
export const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export const mod=(x,n)=>((x%n)+n)%n;
const at=(a,i)=>a[mod(i,a.length)];
const lerp=(a,b,t)=>a+(b-a)*t;
export function readCSV(text){
 const pts=text.split(/\r?\n/).filter(s=>s.trim()&&!s.trimStart().startsWith('#')).map((s,i)=>{
  const a=s.split(',').map(Number);if(a.length<4||a.slice(0,4).some(x=>!Number.isFinite(x))||a[2]<1||a[3]<1)throw new Error('Bad circuit point '+i);
  return a.slice(0,4);
 });
 if(pts.length<50)throw new Error('Circuit is incomplete');
 return pts;
}
export function modelTrack(rows){
 const source=[...rows];if(Math.hypot(source[0][0]-source.at(-1)[0],source[0][1]-source.at(-1)[1])<.3)source.pop();
 const xy=source.map(([x,y,r,l])=>[x-source[0][0],-(y-source[0][1]),r,l]);
 const distance=[0];
 for(let i=0;i<xy.length;i++){const a=xy[i],b=at(xy,i+1);distance.push(distance[i]+Math.hypot(b[0]-a[0],b[1]-a[1]));}
 const length=distance.at(-1), n=Math.ceil(length/4), delta=length/n, p=[];let k=0;
 for(let i=0;i<n;i++){
  const s=i*delta;while(distance[k+1]<=s)k++;
  const a=xy[k],b=at(xy,k+1),u=(s-distance[k])/(distance[k+1]-distance[k]);
  p.push({x:lerp(a[0],b[0],u),z:lerp(a[1],b[1],u),r:lerp(a[2],b[2],u),l:lerp(a[3],b[3],u)});
 }
 for(let i=0;i<n;i++){
  const a=at(p,i-2),b=at(p,i+2),q=p[i],d=Math.hypot(b.x-a.x,b.z-a.z)||1;q.tx=(b.x-a.x)/d;q.tz=(b.z-a.z)/d;
 }
 for(let i=0;i<n;i++){
  const a=at(p,i-3),b=at(p,i+3);p[i].k=Math.atan2(a.tx*b.tz-a.tz*b.tx,a.tx*b.tx+a.tz*b.tz)/(6*delta);
 }
 const best=new Float32Array(n);
 const base=p.map(q=>clamp(Math.sqrt(23/(Math.abs(q.k)+.0015)),24,95));
 for(let i=0;i<n;i++){let v=base[i];for(let j=3;j<62;j+=3)v=Math.min(v,Math.sqrt(at(base,i+j)**2+2*18*j*delta));best[i]=v;}
 return {p,length,delta,best};
}
export function pose(t,s,side=0,out={}){
 const f=mod(s,t.length)/t.delta,i=Math.floor(f),u=f-i,a=t.p[i],b=at(t.p,i+1);
 let tx=lerp(a.tx,b.tx,u),tz=lerp(a.tz,b.tz,u);const inv=1/(Math.hypot(tx,tz)||1);tx*=inv;tz*=inv;
 out.x=lerp(a.x,b.x,u)-tz*side;out.z=lerp(a.z,b.z,u)+tx*side;
 out.tx=tx;out.tz=tz;out.k=lerp(a.k,b.k,u);out.r=lerp(a.r,b.r,u);out.l=lerp(a.l,b.l,u);return out;
}
export function makeRace(track,team,{mode='race',assist=true,equal=false}={}){
 const players=mode==='race'?TEAMS.filter(x=>x.id!==team.id).slice(0,7).map((car,i)=>({team:car,s:8+Math.floor(i/2)*11,x:i%2===0?-2.35:2.35,v:0,box:{},lapAt:0,best:Infinity,done:false,time:null})):[];
 return {track,team,mode,assist,equal,players,laps:mode==='race'?2:1,s:0,x:0,yaw:0,v:0,ers:.66,count:3.5,t:0,lapAt:0,split:[],place:players.length+1,penalty:0,hits:0,off:false,done:false,box:{},cool:0,deploy:false,aero:false,steering:0,wall:0,contact:0,offFor:0,slowFor:0,rescue:0,rescues:0,order:null};
}
function target(t,s,grip){
 const i=mod(Math.floor(s/t.delta),t.p.length);return t.best[i]*Math.sqrt(1+grip);
}
export function step(g,input,dt=DT){
 if(g.done)return;
 if(g.count>0){g.count=Math.max(0,g.count-dt);return;}
 const t=g.track,car=g.team,grip=g.equal?0:car.grip,power=g.equal?0:car.power;
 const q=pose(t,g.s,0,g.box), roadMin=-q.l+.45, roadMax=q.r-.45;
 const off=g.x<roadMin||g.x>roadMax;g.off=off;
 // Barrier faces come from the 3D scenery (track.walls: distance from the centre line per sample,
 // 0 where none is drawn), so the car stops at the wall the player sees, not in the grass before it.
 const wi=mod(Math.floor(g.s/t.delta),t.p.length),wl=t.walls?.[0][wi]||0,wr=t.walls?.[1][wi]||0;
 const wallMin=wl>q.l+1.4?-(wl-.95):roadMin-5.4, wallMax=wr>q.r+1.4?wr-.95:roadMax+5.4;
 let steer=clamp(input.steer||0,-1,1);
 g.steering+=(steer-g.steering)*Math.min(1,dt*14);
 const push=clamp((g.v*g.v*q.k)/21,-1.7,1.7)*(g.assist?.30:.61);
 // On the grass the car still answers the wheel, and the slower it goes the further the nose can
 // be pointed back towards the track, as a real car can at walking pace.
 const slow=clamp((26-g.v)/26,0,1),reach=off?.62*(1+slow*.9):.79;
 g.yaw+=(g.steering*reach*(1+grip)-g.yaw-push*(off?.3:.37))*Math.min(1,dt*(off?8:10));
 g.x+=Math.sin(g.yaw)*g.v*dt*.55;
 const braked=!!input.brake, demand=target(t,g.s,grip), automatic=g.assist&&g.v>demand;
 // Approximate usable straight zones from the recorded line. This is not the FIA zone map.
 const look=t.p[mod(Math.floor((g.s+42)/t.delta),t.p.length)];
 g.aero=g.v>42&&Math.abs(q.k)<.004&&Math.abs(look.k)<.006&&!off&&!braked&&!automatic;
 const allowedBoost=Math.abs(q.k)<.020&&!braked&&!automatic&&!off&&g.v>=15;
 g.deploy=!!input.boost&&allowedBoost&&g.ers>.006;
 g.harvest=!g.deploy&&(braked||automatic);
 if(g.deploy)g.ers=Math.max(0,g.ers-.24*dt);
 else g.ers=Math.min(1,g.ers+(braked||automatic?.125+(g.equal?0:car.regen):.026)*dt);
 const drag=(g.v/((92+(g.aero?3.5:0))*(1+power)))**2;
 const accel=braked?-29:automatic?-Math.min(23,6+(g.v-demand)*2.7):(12.6*(1+power)+ (g.deploy?8:0))*(1-drag);
 g.v=clamp(g.v+(accel-(off?(7+g.v*.12):0))*dt,0,g.deploy?99:96);
 const fresh=g.contact<=0;g.contact=Math.max(0,g.contact-dt);g.wall=0;
 if(g.x<wallMin||g.x>wallMax){
  // The barrier turns the car along it. Arriving at the wall costs speed by the angle of the hit,
  // so a glance costs little and a square hit a lot; staying on it is a scrape, never a string of
  // fresh crashes, so a car leaning on the wall is not ground down and can steer straight off it.
  const side=g.x>wallMax?1:-1;g.x=clamp(g.x,wallMin,wallMax);g.wall=side;g.contact=.6;
  const into=Math.max(0,Math.sin(g.yaw)*side);
  if(fresh&&g.cool<=0&&into>.1){g.v*=1-clamp(into*1.3,.08,.55);g.cool=.5;g.hits++;}
  if(into>0)g.yaw-=side*Math.asin(Math.min(1,into))*.85;
  g.v=Math.max(0,g.v-g.v*(.3+into*1.2)*dt);
 }
 // Marshals: a car beached off the track (barely moving, or off for a long time) is put back at the
 // edge of the road, pointing down the track, with the time it lost already counted.
 g.offFor=off?g.offFor+dt:0;g.slowFor=off&&g.v<4?g.slowFor+dt:0;g.rescue=Math.max(0,g.rescue-dt);
 if(g.slowFor>1.6||g.offFor>6){
  g.x=g.x>0?roadMax-.8:roadMin+.8;g.yaw=0;g.steering=0;g.v=Math.max(g.v,9);
  g.offFor=0;g.slowFor=0;g.rescue=2.2;g.rescues++;g.wall=0;
 }
 if(off)g.penalty+=dt*.35;
 g.cool=Math.max(0,g.cool-dt);g.t+=dt;
 const oldLap=Math.floor(g.s/t.length);
 g.s+=g.v*Math.max(.64,Math.cos(g.yaw*.6))*dt;
 if(Math.floor(g.s/t.length)>oldLap&&g.s<g.laps*t.length){g.split.push(g.t-g.lapAt);g.lapAt=g.t;}
 aiStep(g,dt,true);
 const total=g.laps*t.length;
 if(g.s>=total){
  // Cross the line between two steps: the finish time is interpolated to the line itself.
  const over=g.s-total,speed=g.v*Math.max(.64,Math.cos(g.yaw*.6)),end=g.t;
  g.t-=speed>0?Math.min(dt,over/speed):0;g.s=total;g.done=true;
  if(g.split.length<g.laps)g.split.push(g.t-g.lapAt);
  finishRace(g,end);
 }else g.place=1+g.players.filter(a=>a.done||a.s>g.s).length;
}
// Rival cars follow the racing line at their own pace. Each one records lap and finish times,
// so the result is a classification by time, not by where the cars happen to be on the road.
function aiStep(g,dt,live){
 const t=g.track,total=g.laps*t.length;
 for(let i=0;i<g.players.length;i++){
  const a=g.players[i];
  const base=target(t,a.s,g.equal?0:a.team.grip);
  // After the flag a car rolls on at cool-down pace, so nobody parks on the finish line.
  const pace=(.78+((i*5)%8)*.018)*(a.done?.62:1);
  a.v=clamp(a.v+clamp((base*pace-a.v)*.85,-22,9.2)*dt,0,89);
  const before=a.s;a.s+=a.v*dt;
  if(!a.done&&Math.floor(a.s/t.length)>Math.floor(before/t.length)){
   const at=g.t+(a.v>0?(Math.floor(a.s/t.length)*t.length-a.s)/a.v:0);
   a.best=Math.min(a.best,at-a.lapAt);a.lapAt=at;
  }
  if(!a.done&&a.s>=total){a.time=g.t+(a.v>0?(total-a.s)/a.v:0);a.done=true;}
  const lateral=(i%2===0?-1:1)*(1.7+Math.sin(a.s*.016+i)*.6);
  a.x+=clamp(lateral-a.x,-4*dt,4*dt);
  if(!live)continue;
  const gap=a.s-g.s;
  if(g.cool<=0&&Math.abs(gap)<3.1&&Math.abs(a.x-g.x)<1.42&&g.v>8&&!a.done){
   g.v*=.83;g.hits++;g.cool=.85;g.penalty+=.6;g.x+=g.x<=a.x?-.46:.46;
  }
 }
}
// When the player takes the flag the others drive on (off screen, in a few milliseconds) until
// they finish too. Classified time = race time + penalties; the player's place comes from it.
// end: the clock at the end of the last step, where the rivals' positions were taken.
export function finishRace(g,end=g.t){
 if(g.order)return g.order;
 const t0=g.t;let guard=0;
 const clock={...g,players:g.players,t:end};
 while(g.players.some(a=>!a.done)&&guard++<120*900){clock.t+=DT;aiStep(clock,DT,false);}
 for(const a of g.players)if(!a.done){a.time=clock.t;a.done=true;}
 const best=g.split.length?Math.min(...g.split):Infinity;
 const rows=[{player:true,team:g.team,time:g.t,penalty:g.penalty,total:g.t+g.penalty,best},
  ...g.players.map(a=>({player:false,team:a.team,time:a.time,penalty:0,total:a.time,best:a.best}))];
 rows.sort((a,b)=>a.total-b.total||(a.player?-1:1));
 rows.forEach((r,i)=>{r.place=i+1;r.gap=r.total-rows[0].total;});
 g.order=rows;g.place=rows.findIndex(r=>r.player)+1;
 // Road order at the line, for the "penalties changed your place" note.
 g.roadPlace=1+g.players.filter(a=>a.time<t0-1e-9).length;
 return rows;
}
export function stamp(time){if(!Number.isFinite(time))return '—';const unit=Math.round(time*1000);return Math.floor(unit/60000)+':'+String(Math.floor(unit/1000)%60).padStart(2,'0')+'.'+String(unit%1000).padStart(3,'0');}
