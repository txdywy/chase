// Smooth motion on screen. The simulation takes whole 1/120 s steps while frames come whenever the
// display wants one, so a frame shows two steps, the next one or three, and at 300 km/h each step is
// 0.7 m of road: without the two helpers here the scenery visibly judders. Neither touches the race
// itself, which stays on its fixed steps.
import {DT} from './sim.js?v=10';

// Frame times as the display really paces them. requestAnimationFrame timestamps wobble (iPhone
// Safari rounds them to whole milliseconds: 16, 17, 17), so ordinary frames follow their own running
// average and what is left over is paid back a little at a time: no time is lost or made up. A real
// hitch or a change of refresh rate passes straight through.
export function makePacer(){
 let mean=0,debt=0,odd=0;
 return {
  reset(){mean=debt=odd=0;},
  // ms since the last frame -> ms to advance the race by
  next(ms){
   if(!mean||Math.abs(ms-mean)>Math.max(2,mean*.15)){
    if(!mean||++odd>3){mean=ms;odd=0;}
    const out=Math.max(0,ms+debt);debt=Math.min(0,ms+debt);return out;
   }
   odd=0;mean+=(ms-mean)*.05;debt+=ms-mean;
   const back=debt*.1;debt-=back;return mean+back;
  },
 };
}

// The stationary grid clock is wall time, not the renderer's step budget.
// Once the lights go out, the caller discards excess grid frame time before
// the first moving physics step. Hidden tabs pause the session in main.js.
export function frameElapsed(frameMs,pacedMs,count){
 return count>0?Math.min(Math.max(0,frameMs)/1000,count+DT):Math.min(.055,Math.max(0,pacedMs)/1000);
}

// Draws the cars where they are between two steps: mark(cars) before each step remembers where they
// were, show(cars, k) carries each on by the share k (0..1) of a step that the clock is ahead, and
// restore(cars) puts the exact simulated values back once the frame is drawn. A car that has jumped
// (put back on the track) or turned about is drawn where it is.
const KEYS=['s','x','yaw','slip'],N=KEYS.length;
export function makeLookahead(max=12){
 const was=new Float64Array(max*N),now=new Float64Array(max*N);let shown=false;
 return {
  mark(cars){for(let i=0;i<cars.length&&i<max;i++){const c=cars[i],o=i*N;was[o]=c.s;was[o+1]=c.x;was[o+2]=c.yaw;was[o+3]=c.slip;}},
  show(cars,k){
   shown=k>0;if(!shown)return;
   for(let i=0;i<cars.length&&i<max;i++){
    const c=cars[i],o=i*N;for(let j=0;j<N;j++)now[o+j]=c[KEYS[j]];
    const ds=c.s-was[o],dx=c.x-was[o+1],dy=c.yaw-was[o+2],dp=c.slip-was[o+3];
    if(!(Math.abs(ds)<2&&Math.abs(dx)<1))continue;
    c.s+=ds*k;c.x+=dx*k;
    if(Math.abs(dy)<.3)c.yaw+=dy*k;if(Math.abs(dp)<.3)c.slip+=dp*k;
   }
  },
  restore(cars){
   if(!shown)return;shown=false;
   for(let i=0;i<cars.length&&i<max;i++)for(let j=0;j<N;j++)cars[i][KEYS[j]]=now[i*N+j];
  },
 };
}
// The share of a step the race clock (acc seconds not yet simulated) is ahead of the last step.
export const ahead=acc=>Math.min(1,Math.max(0,acc/DT));
