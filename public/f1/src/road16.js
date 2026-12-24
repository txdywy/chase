// Two more of the hot rods of the 1970 castings, as the Red Line Club brought them back in 2016: the coupe of
// road18b.js and the open car of road18f.js, without their bonnets, over the blown eight of road17.js. From
// photographs of the castings and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=3';
import {bay17} from './road17.js?v=1';
import {SHAPES18B,WHEELS18B,SEAM18B,features18b} from './road18b.js?v=2';
import {SHAPES18F,WHEELS18F,features18f} from './road18f.js?v=2';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const T=SHAPES18B.tbird,TBAY=[.105,1.500],thalf=d=>.640+.020*smooth((d-.1)/1.0);

export const SHAPES16={
 tntbird:{...T,
  arches:[[.402,.015,0,1],[.446,.015,0,1]],
  lid:{start:TBAY[0],end:TBAY[1],half:thalf,open:.42},
  bonnet:(d,x,{yc,yh,t,f})=>yc+(yh-yc)*f*f-.014*Math.exp(-(((d-4.10)/.16)**2))*(1-smooth((x-.55)/.25)),
 },
 lightfire:{...SHAPES18F.firebird,trimming:['#1b1c20','#101114']},
};
export const WHEELS16={tntbird:WHEELS18B.tbird,lightfire:WHEELS18F.firebird};

export function features16(kit){
 const {C,CHROME,steel,red,seal,range,tint,grid}=kit,{shop}=clubTools(kit),{tag}=parts26(kit),bay=bay17(kit),chrome=[steel,CHROME],satin=C(.42,.1,.35),ink=[.010,.011,.013];
 // What the open car gains: a floor to the bay, a lip across the tail, two doors that come away.
 const hot=(ctx,{lay,side,crest,reach,nose,roll,flank,EDGE,DOOR,face,form,even,z,tones:[pale,shade,hide],LID,LX,LIP})=>{
  const into=([x,d],k)=>[x*(1-.075*k),d],{g,hero,close,hi,far,paint,PAINT,twin}=ctx,{rod,drum}=shop(ctx),P=[paint,PAINT],O=[1,0,0],B=[0,0,1],F=[0,0,-1],U=[0,1,0],m=hero?28:close?18:hi?10:6,[D0,D1]=DOOR,b0=.285;
  // the painted strip between the beak and the bay
  face(range(hi?4:1,t=>range(m,u=>{const x=mix(-LX,LX,u),d=mix(nose(Math.abs(x))+LIP,b0,t);return z([x,lay(d,Math.abs(x)),d]);})),...P,U);
  // the tail swept up into a lip from side to side
  {const at=x=>{const u=Math.abs(x)/.850;return [[4.300,.0015],[4.440,.014],[4.580,.050],[4.690,.094],[4.752,.114],[4.778,.104],[4.772,.064],[4.756,.010],[4.750,-.050]].map(([d,l])=>z([x*(d>4.6?mix(1,.985,unit((d-4.6)/.15)):1),lay(Math.min(d,4.620),Math.abs(x))+l*(1-.10*u**6),d-.030*u**4]));};
   face(range(m,t=>at(mix(-.850,.850,t))),...P,U);
   if(!far)for(const s of [-1,1]){const r=at(s*.850),c=[r[4][0],r[8][1],r[4][2]-.03];face([r,r.map(()=>c)],...P,[s,0,0]);}}
  even(0);
  bay({...ctx,bonnet:(d,x,l=0)=>z([x,lay(d,Math.abs(x))+l,d])},[b0,LID],()=>LX+.012,{D:.150,Y:.020,tall:true});
  // the frames of the doors: a post before and behind, a sill
  const inner=.585,dim=paint.map(v=>v*.62),H=d=>[.385,.52,.66,crest(d)-.012],post=(d,l=0)=>H(d).map((h,i)=>[i>1&&!l?.648:inner,side(d,h)-.004].map(x=>z([x,h,d+l])));
  twin(()=>{face(post(D0),dim,PAINT,B);face(post(D1),dim,PAINT,F);
   if(hi){face([D0,D1].map(d=>[[inner,.330],[inner,.420],[.800,.420],[.850,.385],[.850,.355]].map(([x,h])=>z([x,h,d]))),dim,PAINT,[.3,1,0]);face([.28,.42].map(h=>[D0,D1].map(d=>z([inner-.002,h,d]))),pale,hide,[-1,0,0]);
    if(close)for(let j=0;j<5;j++)rod([[.640+j*.034,.424,D0+.06],[.640+j*.034,.424,D1-.06]],.0045,...chrome,5);}});
  const from=g.n;
  twin(()=>{
   const n=hero?14:close?4:hi?3:1,Ds=range(n,t=>mix(D0,D1,t));
   face(Ds.map(d=>roll(d,.655)),...P,U);flank(Ds);
   const RIM=hero?range(14,t=>[.655,mix(D0,D1,t)]):EDGE.slice(0,4);
   face([[0,.002],[.10,.012],[.45,.016],[.85,.008],[1,-.010]].filter((_,i)=>hi||!(i%2)).map(([k,l])=>RIM.map(p=>{const [x,d]=into(p,k);return z([x,lay(p[1],p[0])+l,d]);})),pale,hide,U);
   face([-.010,-.14,-.40].map((l,i)=>RIM.map(p=>{const [x,d]=into(p,1+i*.12);return z([x,lay(p[1],p[0])+l,d]);})),pale,hide,[-1,0,0]);
   face(post(D0,.002),dim,PAINT,F);face(post(D1,-.002),dim,PAINT,B);face([D0,D1].map(d=>[inner,side(d,.40)].map(x=>z([x,.395,d]))),ink,satin,[0,-1,0]);
   if(hi){form(.565,[[2.36,.05,.660,.690],[2.40,.09,.655,.700],[2.74,.09,.655,.700],[2.78,.05,.660,.690]],shade,hide,{e:3,seg:12});
    form(side(2.86,.735)+.010,[[2.800,.012,.738,.750],[2.815,.026,.734,.756],[2.935,.026,.734,.756],[2.950,.012,.738,.750]],...chrome,{e:3,seg:10});}
   if(close){rod([[.580,.760,2.30],[.555,.760,2.30],[.552,.735,2.37]],.008,...chrome,6);drum([side(2.86,.695)+.004,.695,2.86],'x',[[.016,-.01],[.016,.004],[.0005,.006]],...chrome,12);
    // pleats, a bright strip under them, a kick plate
    for(let j=0;j<(hero?13:0);j++)rod([[.584,.625,2.22+j*.058],[.592,.725,2.22+j*.058]],.0055,pale,hide,5);rod([[.582,.615,2.18],[.582,.615,2.93]],.0045,...chrome,5);
    face([.485,.600].map(h=>[2.24,2.88].map(d=>z([.5835-.004*(h-.5),h,d]))),shade,hide,[-1,0,0]);}
  });
  even(from);
  ctx.frame=[from,g.n];
 };
 const bird=features18b(kit,{open:true}).tbird,fire=features18f(kit,{open:true,hot}).firebird;
 return {
 tntbird(ctx){
  const {g,G,hero,close,hi,far,paint,PAINT,bonnet,stern,dz}=ctx,m=hero?26:close?16:hi?8:4;
  bird(ctx);bay(ctx,TBAY,thalf,{D:.080,Y:.085});
  // The wing: a plated blade right across the tail, dished in front, stepped behind.
  {const W=.905,at=(x,k=1)=>[[4.920,.935],[4.962,.968],[5.000,1.028],[5.026,1.090],[5.042,1.106],[5.060,1.100],[5.066,1.056],[5.058,1.034],[5.072,1.020],[5.070,.930],[5.052,.840]].filter((_,i)=>hi||i%2===0).map(([d,y])=>{const u=Math.abs(x)/W;return [x,mix(.90,y-.030*unit((u-.86)/.14)**2*unit((y-.95)/.1),k),dz(mix(5.02,d,k)-.040*u**4)];});
   grid(g,range(m,t=>at(mix(-W,W,t))),...chrome,true);
   for(const s of [-1,1])grid(g,[at(s*W),at(s*W,0)],...chrome,s>0);}
  if(hero){tag(ctx,.545,stern(0,.545,.074)[2],1,'FUSE 1',[.012,.012,.013],[.86,.86,.84],.220,.080);}
 },
 lightfire:fire,
 };
}

export function openers16(kit,{doors}){
 return {
 // Doors, both (the castings' are fixed).
 tntbird(ctx,parts){doors(ctx,parts,{seam:SEAM18B,post:2.000,hinge:[8,.895,.66,1.905],wide:[.450,.850],tub:{w:.76,y0:.360,d0:1.620,d1:3.420,cushion:.18,ty:.08,rug:[.060,.056,.046]}});},
 lightfire({g,G,frame:[a,b]}){for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=Math.sign(g.v[o])*.872;g.v[o+14]=.62;g.v[o+15]=G.z0+2.116;g.v[o+16]=8.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES16,wheels:WHEELS16,features:features16,openers:openers16};
