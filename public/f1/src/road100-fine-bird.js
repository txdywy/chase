// The 1970 Superbird of the 100% castings, on the drawing of the winged car in roadbird.js:
// black lids over the lamps, chrome slotted wheels, straps over the backlight, a net in the driver's window.
// From photographs of the 20286 casting (both sides, front, rear). No scans or third-party meshes.
import {tidy} from './road100-fine.js?v=1';
import {shapeBird,partsBird,bayBird} from './roadbird.js?v=1';
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=4';
const mix=(a,b,t)=>a+(b-a)*t,unit=t=>Math.min(1,Math.max(0,t));

export const birdShape={...shapeBird,fan:32,cabin:{...shapeBird.cabin}};
export const birdWheel={count:5,lip:.026,twist:0,dish:.010,polished:true,bright:true,ribs:[.86,.66],tone:'#d3d5d6',cap:'#dfe0e0'};

export function birdFeature(kit){
 const {C,CHROME,METAL,steel,range,grid}=kit;
 const {shop,stud}=clubTools(kit),{hoop,turning}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),ink=[.010,.011,.013],lid=[.020,.022,.026],chrome=[steel,CHROME];
 const bird=partsBird({ring:[[.075,.080,.082],satin],thick:.0090,lids:[lid,gloss],handle:[[.40,.41,.42],METAL]});
 return ctx=>{
  const {g,G,S,hero,close,hi,far,paint,PAINT,screen,rail,pane,dz,twin}=ctx,first=g.n,{rod,box,drum}=shop(ctx),P=[paint,PAINT],A=S.front,Z=A+G.WB;
  bird(ctx,kit);
  if(far)return tidy(ctx,first);
  twin(()=>{
   if(close)for(const x of [.355])drum([x,.438,S.length+.060],'z',[[.046,-.03],[.044,.010],[.030,.018],[.0005,.020]],...chrome,14);
  // two straps over the backlight, held by a lug at each end
   if(hi){const Y=t=>{const p=screen(2,mix(.02,.99,unit(t)),.330);return [p[0],p[1]+.007,p[2]];};
    g.tube(range(close?12:6,t=>Y(t)),.0120,.0050,{sides:close?6:4,c:[.30,.32,.32],m:satin,up:[0,1,0]});
    for(const t of [.02,.98]){const p=Y(t);g.box(p[0],p[1]+.004,p[2],.046,.018,.062,...P);}}
  });
  // ---- one side only: bright pipes under the driver's door, and the net in the driver's window ----
  if(hi)for(const j of [0,1])rod([[-.44,.215,2.80+j*.10],[-.74,.190,3.10+j*.10],[-.90,.165,3.24+j*.10]],.030,steel,METAL,close?10:6);
  if(close){const at=(d,y)=>{const p=pane(d,y);return [-p[0]-.010,p[1],p[2]];},a=2.820,b=3.260,lo=.935,top=d=>Math.min(1.225,rail(d)[1]-.055);
   for(let j=0;j<6;j++){const d=mix(a,b,j/5);g.tube([at(d,lo),at(d,mix(lo,top(d),.5)),at(d,top(d))],.0085,.0050,{sides:4,c:ink,m:satin,up:[1,0,0]});}
   for(let j=0;j<5;j++)g.tube([a,mix(a,b,.5),b].map(d=>at(d,mix(lo,top(d),j/4))),.0085,.0050,{sides:4,c:ink,m:satin,up:[1,0,0]});}
  // a bright strip down the middle of the windscreen
  if(hi)grid(g,range(close?10:5,t=>[-.011,.011].map(x=>{const p=screen(0,mix(.03,.97,t),0);return [x,p[1]+.007,p[2]-.004];})),steel,METAL);
  box(0,.194,A+1.68,1.40,.030,1.95,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.70,r,d],[.70,r,d]],.034,lid,gloss,close?12:6);
  drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);
  // ---- plated wheels: rings, a raised centre and five nuts ----
  if(hi)for(const k of [0,1]){const n=hero?32:close?20:10;
   hoop(ctx,k,[[.110,-.012],[.100,.004],[.074,.008],[.060,.002]],...chrome,n);hoop(ctx,k,[[.046,.000],[.044,.030],[.036,.038],[.0005,.040]],...chrome,hero?20:close?14:8);
   if(close)twin(()=>turning(ctx,k,1,()=>{const X=(k?G.trackR:G.trackF)/2+(k?G.wR:G.wF)/2,y=k?G.rR:G.rF,z=k?G.zr:G.zf;for(let j=0;j<5;j++){const a=j*2*Math.PI/5;stud(g,(u,v,l)=>[X+.006+l,y+u,z+v],.086*Math.cos(a),.086*Math.sin(a),.011,...chrome,6);}}));}
  tidy(ctx,first);
 };
}
export const birdOpener=bayBird;
