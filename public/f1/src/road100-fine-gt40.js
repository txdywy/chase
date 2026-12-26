// The GT40 of the 100% castings: the hand-drawn body of the 1966 car (road25c.js) in the trim of this road-racer tool:
// a smooth tail without snorkels, painted corners, plated five-slot wheels, a mirror at the foot of each screen post.
// From photographs of the two B2272 castings (both sides, three-quarter view). No scans or third-party meshes.
import {SHAPES25C,features25c} from './road25c.js?v=1';
import {parts26} from './road26f.js?v=3';
import {alike,axleEnds,recoat,sift,slotted,tidy} from './road100-fine.js?v=1';

export const gt40Shape={...SHAPES25C.gt40,rhd:false,trimming:['#eeeae3','#dcd8d0',true]};
export const gt40Wheel={...slotted,hub:true};

export function gt40Feature(kit){
 const {C,LENS,range,tint,seal}=kit,donor=features25c(kit).gt40,{hoop}=parts26(kit),plate=[.075,.078,.085];
 return ctx=>{
  const {g,hero,close,hi,far,paint,PAINT,bonnet,line,twin,side,dz}=ctx,start=g.i.length,first=g.n;
  donor(ctx);
  // Left out: the snorkels, the letters on the tyres, the bubble in the roof.
  sift(ctx,start,(p,c)=>p.every(([x,y,d])=>x>.30&&x<.50&&d>3.17&&d<3.66&&y>bonnet(d,x)[1]-.03)||p.every(([x,y,d])=>x>.65&&y<.70)&&c[0]>.5&&c[1]>.5&&c[2]>.5&&p.every(([x,y,d])=>Math.hypot(y-.32,Math.min(Math.abs(d-.88),Math.abs(d-3.293)))<.34&&Math.hypot(y-.32,Math.min(Math.abs(d-.88),Math.abs(d-3.293)))>.22)
   ||p.every(([x,y,d])=>y>.965&&x<.42&&d>1.7&&d<2.4));
  recoat(ctx,first,([x,y,d],c)=>d<.45&&y<.31&&alike(c,plate),paint,PAINT);
  // (white covers over the lamps)
  recoat(ctx,first,([x,y,d],c)=>d<.46&&x>.49&&y>.40&&alike(c,[.012,.013,.016]),[.52,.54,.56],LENS);
  axleEnds(ctx,kit,hoop);tidy(ctx,first);
  if(far)return;
  twin(()=>{
   // a pod on a short stalk where the wing meets the screen
   const x=.700,d=1.500,y=bonnet(d,x)[1],n=close?16:8;
   g.tube([[x,y-.01,dz(d)],[x+.040,y+.050,dz(d+.010)]],.014,.012,{sides:hi?8:4,c:paint,m:PAINT});
   g.loft([[-.075,.18],[-.050,.62],[-.010,.95],[.030,1],[.040,.92]].map(([v,k])=>({z:dz(d+.010+v),x:x+.055,w:.120*k,top:y+.082+.042*k,bot:y+.082-.042*k,e:2.2})),{seg:n,sub:close?2:1,c:paint,m:PAINT});
   // a panel of slots let into each side of the tail
   if(hi)for(let j=0;j<(close?6:4);j++){const e=3.420+j*(close?.034:.055);line(bonnet,[[e,.250],[e+.004,.400]],.0070,tint(paint,.18),seal,.003);}
  });
 };
}
