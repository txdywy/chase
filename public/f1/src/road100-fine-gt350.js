// The Shelby of the 100% castings: the hand-drawn body of the 1965 car (road07b.js) in the trim of this older tool:
// an open black mouth, two bright pins and a scoop on the bonnet, a plain hollow in the flank, no plate, pipes or mirrors.
// From photographs of the 19902, 29362 and 54661 castings (both sides, front, opened bonnet). No scans or third-party meshes.
import {SHAPES07B,WHEELS07B,features07b,openers07b} from './road07b.js?v=1';
import {parts26} from './road26f.js?v=3';
import {alike,axleEnds,recoat,sift,tidy} from './road100-fine.js?v=1';

export const gt350Shape=(trim='#1b1b1e')=>({...SHAPES07B.gt350,trimming:[trim,trim,true]});
export const gt350Wheel={...WHEELS07B.gt350,width:.0165,lip:.034,tone:'#dcdddb',cap:'#e4e4e2',bright:true};

// nose: the colour of the face, where it is not that of the car; letters: the white words round the tyres of the black car.
export function gt350Feature(kit,{letters=false,nose}={}){
 const {C,CHROME,METAL,steel,grille,seal,range,grid,tint}=kit,donor=features07b(kit).gt350,{branded,hoop}=parts26(kit),deep=[.004,.005,.007];
 return ctx=>{
  const {g,G,hero,close,hi,far,paint,twin,bonnet,prow,line,blob}=ctx,start=g.i.length,first=g.n;
  donor(ctx);
  sift(ctx,start,(p,c)=>p.every(([x,y,d])=>x<.14&&y>.27&&y<.40&&d>4.46)                       // the plate
   ||p.every(([x,y,d])=>x>.755&&y>.89&&d>1.70&&d<1.86)                                          // mirrors
   ||p.every(([x,y,d])=>x>.72&&y<.205&&d>2.26&&d<2.94)                                          // side pipes
   ||c[3]===CHROME[0]&&p.every(([x,y,d])=>x<.43&&d<.10&&y>.48&&y<.72)                             // the frame of the mouth and what stands in it
   ||p.every(([x,y,d])=>x<.075&&d>4.45&&y>.575&&y<.725));                                       // the cap in the tail
  recoat(ctx,first,([x,y,d],c,m)=>x>.75&&d>2.68&&d<3.04&&y>.44&&y<.74&&m[0]===CHROME[0],tint(paint,.14),seal);
  // (the pale face of the flamed car, which its artwork carries on over the wings and the bonnet)
  if(nose)recoat(ctx,0,([x,y,d],c)=>d<.085&&alike(c,paint),nose,C(.16,.05,.89));
  axleEnds(ctx,kit,hoop);tidy(ctx,first);
  if(far)return;
  // an egg-crate deep in the mouth, a painted cap on the filler's place
  if(close)for(let j=0;j<6;j++)line(prow,[[0,.520+j*.030],[.20,.520+j*.030],[.386,.522+j*.030]],.0050,[.030,.031,.034],METAL,.006);
  twin(()=>{if(hi){const n=close?16:8;grid(g,range(n,t=>[1,.6,.0005].map(q=>{const p=bonnet(.300+.017*q*Math.cos(t*2*Math.PI),.420+.017*q*Math.sin(t*2*Math.PI));return [p[0],p[1]+.004+.010*(1-q*q),p[2]];})),steel,CHROME,true);}});
  if(hero&&letters)for(const k of [0,1])branded(ctx,k,'VELTRIX',(k?G.rR:G.rF)-.052,.034,.62);
 };
}
export const gt350Opener=(kit,api)=>openers07b(kit,api).gt350;
