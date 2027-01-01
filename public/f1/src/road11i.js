// The lift-body drag car of 1969 as the collector's replica of 2011 has it: the shell of a fastback coupe with one dark mouth
// from corner to corner, drawn out low over a blown eight in a tube frame, flames all over. The shell tips up from the tail, as
// on the full-size cars. In the form of road12zb.js, from photographs of the casting and the drawing on its card; no scans,
// third-party meshes or badges, and the words on it are invented.
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=4';
import {chassis} from './road14g.js?v=3';
import {partsCG,shapeCG} from './roadfunny.js?v=1';
const mix=(a,b,t)=>a+(b-a)*t,smooth=t=>(t=Math.min(1,Math.max(0,t)))*t*(3-2*t);

// The pin the shell tips about [height, distance]. (The frame is that of road14g.js, the shell that of roadfunny.js.)
const PIN=[.330,4.690];

export const SHAPES11I={
 chargerfc:shapeCG,
};
export const WHEELS11I={
 // five open spokes, plated, deep behind
 chargerfc:{count:5,width:.0420,lip:.030,twist:0,dish:.050,polished:true,hub:true,taper:[.85,1.0,1.25,1.55],caliper:'#1c1d20',cap:'#d9dcdf',
  front:{count:5,width:.0300,lip:.020,twist:0,dish:.018,polished:true,hub:true,taper:[.85,1.0,1.25,1.55],cap:'#d9dcdf',caliper:'#1c1d20'}},
};

export function features11i(kit){
 const {C,LIGHT,LENS,CHROME,steel,enamel,seal,range,tint,grid}=kit,{shop}=clubTools(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),deep=[.004,.005,.007],ink=[.010,.011,.013],chrome=[steel,CHROME],amber=[.90,.30,.02],mesh=[.030,.032,.035],coal=[.014,.015,.017];
 return {
 chargerfc(ctx){
  const {g,G,hero,close,hi,far,paint,PAINT,bonnet,side,screen,dz,line,twin,blob,prow,stern}=ctx,{box,drum}=shop(ctx),shut=tint(paint,.12);
  const face=prow,pick=(a,b,c,d)=>hero?a:close?b:hi?c:d,n=pick(22,14,9,5),K=(k,a,b)=>range(k,t=>mix(a,b,t));
  partsCG()(ctx,kit);
  // ---- the shut lines the full-size car has painted on, handles ----
  if(close)twin(()=>{line(side,[[1.790,.840],[1.740,.700],[1.728,.500],[1.742,.180],[1.778,.150],[2.930,.150],[2.970,.190],[3.010,.440],[3.020,.880]],.0036,shut,seal,.003);line(side,[[2.790,.786],[2.920,.792]],.0100,...chrome,.006);});
  // The seams of the bonnet, a row of pins.
  if(close)twin(()=>{for(const [d,x] of [[.250,.560],[1.560,.620]]){const p=bonnet(d,x,.002);drum([p[0],p[1],p[2]-dz(0)],'y',[[.020,0],[.018,.006],[.0005,.008]],...chrome,pick(16,10,6,5));}});
  // The spoiler: a low blade across the deck, its ends carried forward along the shoulders.
  {const W=.800,m=hero?22:hi?6:4,rise=[[4.420,.004],[4.530,.012],[4.630,.040],[4.730,.088],[4.830,.136],[4.890,.158],[4.902,.160],[4.904,.146],[4.830,.108],[4.730,.050],[4.670,.004]];
   const at=(d,x,l)=>{const q=bonnet(Math.min(d,4.80),x,0);return [x,q[1]+l*(1-.10*(1-(x/W)**2)),dz(d)];};
   grid(g,range(m,t=>rise.map(([d,l])=>at(d,mix(-W,W,t),l))),paint,PAINT,true);
   twin(()=>{
    const up=t=>{const d=mix(4.250,4.904,t);return [d,bonnet(Math.min(d,4.80),.800)[1]+.006+.170*smooth(t*1.02)**1.05];},T=range(hero?14:hi?5:4,t=>t);
    const wall=o=>T.map(t=>{const [d,y]=up(t),x=Math.abs(side(Math.min(d,4.86),.780,.002)[0]);return [[x,.780,dz(d)],[mix(x,W+.040,.55)+o,mix(.780,y,.45),dz(d)],[W+.030+o,y,dz(d)]];});
    const out=wall(0),inn=wall(-.022);grid(g,out,paint,PAINT,true);grid(g,inn,paint,PAINT);
    grid(g,T.map((_,i)=>[out[i][2],inn[i][2]]),paint,PAINT,true);grid(g,[0,1,2].map(j=>[out.at(-1)[j],inn.at(-1)[j]]),paint,PAINT);
   });}
  if(hero)tag(ctx,.761,stern(0,.761,.010)[2],1,'GOLD 69',[.012,.012,.013],[.86,.86,.82],.230,.072);
  if(hi)box(0,.440,4.780,.300,.120,.060,ink,satin);
  for(const k of [0,1]){const q=k?G.rR:G.rF;hoop(ctx,k,[[q-.050,.0010],[q-.052,.0050],[q-.058,.0050],[q-.060,.0010]],[.55,.018,.022],enamel);}
  ctx.frame=g.i.length;
  if(!hero)chassis(ctx,kit,true);
 },
 };
}

export function openers11i(kit,{carve}){
 const {C}=kit;
 return {
 // The whole shell, its glass with it, tips up about a pin under the tail.
 chargerfc(ctx,parts){
  const {S}=ctx,hinge=[7,0,...PIN],inside=[.012,[.050,.052,.056],C(.45,.04,.40)],back=r=>r[12]>.84?inside:null;
  carve(ctx,[
   // (the shared body's own floor is thrown away)
   {pick:([x,y,d],t)=>t<parts.cabin&&Math.abs(x)<.80&&y<S.floor(d)+.012&&d>.12&&d<4.30},
   {pick:(c,t)=>t<parts.cabin,hinge,back},
   {pick:(c,t)=>t<parts.interior||t>=parts.features&&t<ctx.frame,hinge},
  ],kit);
  chassis(ctx,kit,true);
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES11I,wheels:WHEELS11I,features:features11i,openers:openers11i};
