// The wide drag coupe of 1970, a collector car of 2015: four round lamps in one deep dark mouth, a flank with an edge that lifts over the hip, three
// butterflies at the foot of the screen; the shell tips up from the tail over the frame of road11i.js. From photographs of the casting; no scans,
// third-party meshes or badges, and the words on it are invented.
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=4';
import {chassis} from './road14g.js?v=3';
import {partsCHF,shapeCHF} from './roadfunny.js?v=1';
const mix=(a,b,t)=>a+(b-a)*t;

// The pin the shell tips about [height, distance]. (The frame is that of road14g.js, the shell that of roadfunny.js.)
const PIN=[.330,4.690];

export const SHAPES15G={
 challfc:shapeCHF,
};
export const WHEELS15G={
 // dark steel wheels with slots behind a polished lip, a red line on each tyre
 challfc:{count:5,width:.0360,lip:.044,twist:0,dish:.050,polished:true,hub:true,taper:[.95,1.05,1.25,1.50],caliper:'#1c1d20',cap:'#c8ccd0',
  front:{count:5,width:.0290,lip:.030,twist:0,dish:.018,polished:true,hub:true,taper:[.95,1.05,1.25,1.50],cap:'#c8ccd0',caliper:'#1c1d20'}},
};

export function features15g(kit){
 const {C,LIGHT,LENS,CHROME,steel,enamel,seal,range,tint,grid}=kit,{shop}=clubTools(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),deep=[.004,.005,.007],ink=[.010,.011,.013],chrome=[steel,CHROME],amber=[.90,.30,.02],mesh=[.030,.032,.035],coal=[.014,.015,.017];
 return {
 challfc(ctx){
  const {g,G,hero,close,hi,far,paint,PAINT,bonnet,side,screen,dz,line,twin,blob,prow,stern}=ctx,{box,drum}=shop(ctx),shut=tint(paint,.12);
  const face=prow,pick=(a,b,c,d)=>hero?a:close?b:hi?c:d,n=pick(22,14,9,5),K=(k,a,b)=>range(k,t=>mix(a,b,t));
  partsCHF(ctx,kit);
  // ---- the shut lines the full-size car has painted on, handles ----
  if(close)twin(()=>{line(side,[[1.720,.840],[1.660,.700],[1.650,.500],[1.664,.180],[1.700,.150],[2.930,.150],[2.970,.190],[3.010,.440],[3.020,.880]],.0036,shut,seal,.003);line(side,[[2.800,.806],[2.930,.812]],.0100,...chrome,.006);});
  // The seams of the bonnet, a row of pins.
  if(close)twin(()=>{for(const [d,x] of [[.250,.560],[1.560,.620]]){const p=bonnet(d,x,.002);drum([p[0],p[1],p[2]-dz(0)],'y',[[.020,0],[.018,.006],[.0005,.008]],...chrome,pick(16,10,6,5));}});
  // Three butterflies in a plated box at the foot of the screen; a lip that turns up along the end of the deck.
  {const top=(d,x)=>bonnet(d,Math.abs(x),0)[1],y=top(1.56,0);if(!far){for(const [w,h0,h1,a,b] of [[.320,-.01,.044,1.50,1.70],[.380,.040,.120,1.46,1.71]])g.loft([[a,w*.92,h0+.006,h1-.010],[a+.014,w,h0,h1],[b-.03,w,h0,h1-.006],[b,w*.86,h0+.01,h1-.024]].map(([d,q,p,t])=>({x:0,z:dz(d),w:q,bot:y+p,top:y+t,e:6})),{seg:pick(18,12,8,5),sub:1,c:steel,m:CHROME});
    for(const x of [-.115,0,.115])drum([x,y+.080,1.454],'z',[[.0005,-.002],[.032,-.002],[.034,-.012],[.040,-.012],[.040,.006]],...(hi?[[.42,.010,.012],enamel]:chrome),pick(18,12,8,5));}
   const W=.800,m=hero?22:close?14:hi?8:4;grid(g,range(m,t=>[[4.470,.003],[4.590,.020],[4.690,.050],[4.722,.062],[4.728,.050],[4.720,.004]].map(([d,l])=>{const x=mix(-W,W,t),q=bonnet(Math.min(d,4.73),Math.abs(x),0);return [x,q[1]+l*(1-.6*Math.abs(x/W)**6),dz(d)];})),paint,PAINT,true);}
  if(hero)tag(ctx,.748,stern(0,.748,.016)[2],1,'EMBER 70',[.012,.012,.013],[.86,.86,.82],.230,.072);
  if(hi)box(0,.440,4.600,.300,.120,.060,ink,satin);
  for(const k of [0,1]){const q=k?G.rR:G.rF;hoop(ctx,k,[[q-.050,.0010],[q-.052,.0050],[q-.058,.0050],[q-.060,.0010]],[.70,.018,.022],enamel);}
  ctx.frame=g.i.length;
  if(!hero)chassis(ctx,kit,true);
 },
 };
}

export function openers15g(kit,{carve}){
 const {C}=kit;
 return {
 // The whole shell, its glass with it, tips up about a pin under the tail.
 challfc(ctx,parts){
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
export const pack={shapes:SHAPES15G,wheels:WHEELS15G,features:features15g,openers:openers15g};
