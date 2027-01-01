// The lift-body drag car of 1970 that members chose for 2006: the shell of a notch-backed coupe, a grille parted by a painted post, a blister on
// the lid, broad pale stripes over it all, tipped up from the tail over the same frame as road11i.js. From photographs of the casting and the
// painting on its card; no scans, third-party meshes or badges, and the words on it are invented.
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=4';
import {chassis} from './road14g.js?v=3';
import {partsCU,shapeCU} from './roadfunny.js?v=1';
const mix=(a,b,t)=>a+(b-a)*t;

// The pin the shell tips about [height, distance]. (The frame is that of road14g.js, the shell that of roadfunny.js.)
const PIN=[.330,4.690];

export const SHAPES06E={
 barracudafc:shapeCU(),
};
export const WHEELS06E={
 // five plated spokes, open between, a red line on each tyre
 barracudafc:{count:5,width:.0420,lip:.030,twist:0,dish:.050,polished:true,hub:true,taper:[.85,1.0,1.25,1.55],caliper:'#1c1d20',cap:'#d9dcdf',
  front:{count:5,width:.0300,lip:.020,twist:0,dish:.018,polished:true,hub:true,taper:[.85,1.0,1.25,1.55],cap:'#d9dcdf',caliper:'#1c1d20'}},
};

export function features06e(kit){
 const {C,LIGHT,LENS,CHROME,steel,enamel,seal,range,tint,grid}=kit,{shop}=clubTools(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),deep=[.004,.005,.007],ink=[.010,.011,.013],chrome=[steel,CHROME],amber=[.90,.30,.02],mesh=[.030,.032,.035],coal=[.014,.015,.017];
 return {
 barracudafc(ctx){
  const {g,G,hero,close,hi,far,paint,PAINT,bonnet,side,screen,dz,line,twin,blob,prow,stern}=ctx,{box,drum}=shop(ctx),shut=tint(paint,.12);
  const face=prow,pick=(a,b,c,d)=>hero?a:close?b:hi?c:d,n=pick(22,14,9,5),K=(k,a,b)=>range(k,t=>mix(a,b,t));
  partsCU({lamps:'bars'})(ctx,kit);
  // ---- the shut lines the full-size car has painted on, handles ----
  if(close)twin(()=>{line(side,[[1.720,.820],[1.660,.700],[1.650,.500],[1.664,.180],[1.700,.150],[2.930,.150],[2.970,.190],[3.010,.440],[3.020,.880]],.0036,shut,seal,.003);line(side,[[2.800,.786],[2.930,.792]],.0100,...chrome,.006);});
  // The seams of the bonnet, a row of pins.
  if(close)twin(()=>{for(const [d,x] of [[.250,.560],[1.560,.620]]){const p=bonnet(d,x,.002);drum([p[0],p[1],p[2]-dz(0)],'y',[[.020,0],[.018,.006],[.0005,.008]],...chrome,pick(16,10,6,5));}});
  // The blister on the lid ahead of the screen: narrow in front, six-sided, a slot across its face; a lip that turns up along the end of the deck.
  {const R=[[1.160,.150,.004],[1.195,.176,.052],[1.250,.205,.074],[1.410,.225,.076],[1.550,.190,.056],[1.645,.130,.010]],top=(d,x)=>bonnet(d,Math.abs(x),0)[1],ds=hi?R.flatMap((p,i)=>i===R.length-1?[p]:close?[p,p.map((v,j)=>mix(v,R[i+1][j],.5))]:[p]):R.filter((_,i)=>i%2===0||i===5);
   grid(g,ds.map(([d,w,h])=>(hi?[[-1.10,0],[-1.04,.5],[-.94,.92],[-.80,1],[-.4,1.04],[0,1.05],[.4,1.04],[.80,1],[.94,.92],[1.04,.5],[1.10,0]]:[[-1.08,0],[-.85,1],[0,1.05],[.85,1],[1.08,0]]).map(([k,v])=>[w*k,top(d,w*k)-.004+(h+.004)*v,dz(d)])),paint,PAINT,true);
   if(hi)grid(g,[[1.172,.022],[1.190,.046]].map(([d,h])=>[-.125,0,.125].map(x=>[x,top(d,x)+h,dz(d-.004)])),deep,satin,true);
   const W=.780,m=hero?22:close?14:hi?8:4;grid(g,range(m,t=>[[4.520,.003],[4.620,.020],[4.700,.046],[4.728,.056],[4.734,.046],[4.728,.004]].map(([d,l])=>{const x=mix(-W,W,t),q=bonnet(Math.min(d,4.74),Math.abs(x),0);return [x,q[1]+l*(1-.6*Math.abs(x/W)**6),dz(d)];})),paint,PAINT,true);}
  if(hero)tag(ctx,.744,stern(0,.744,.010)[2],1,'PLUM 70',[.012,.012,.013],[.86,.86,.82],.230,.072);
  if(hi)box(0,.440,4.610,.300,.120,.060,ink,satin);
  for(const k of [0,1]){const q=k?G.rR:G.rF;hoop(ctx,k,[[q-.050,.0010],[q-.052,.0050],[q-.058,.0050],[q-.060,.0010]],[.70,.018,.022],enamel);}
  ctx.frame=g.i.length;
  if(!hero)chassis(ctx,kit,true);
 },
 };
}

export function openers06e(kit,{carve}){
 const {C}=kit;
 return {
 // The whole shell, its glass with it, tips up about a pin under the tail.
 barracudafc(ctx,parts){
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
export const pack={shapes:SHAPES06E,wheels:WHEELS06E,features:features06e,openers:openers06e};
