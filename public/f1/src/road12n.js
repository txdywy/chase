// The wide version of the 1971 compact, one of the 2012 Red Line Club releases, on the body of road12e.js: blisters over big
// tyres, a black bonnet with a scoop on it, a black roof, a tall black wing on the tail, pipes along the sills. From
// photographs of the casting; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=4';
import {sidewall} from './road26b.js?v=3';
import {coupeBay} from './road13.js?v=5';
import {SHAPES12E,features12e} from './road12e.js?v=7';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const LID=1.410,EDGE=d=>mix(.630,.690,unit(d/1.3)),M=SHAPES12E.maverick,HUBS=[[.820,.4035,.392,.058],[3.436,.405,.420,.076]];

export const SHAPES12N={
 mightymav:{...M,mighty:true,sill:.225,
  arches:[[HUBS[0][2],.060,0,1],[HUBS[1][2],.020,0,1]],
  cabin:{...M.cabin,cap:'#101114'},trimming:['#17181b','#24262b'],
  bonnet(d,x,{yc,yh,t,f}){
   return yc+(yh-yc)*f*f+.004*(1-smooth((x-.660)/.03))*smooth((d-.04)/.10)*(1-smooth((d-LID)/.06))+.022*smooth((d-4.20)/.16);
  },
  sideWidth(d,y,{w,top}){
   // a round blister over each wheel, with a turned edge, that dies away into the flank
   let o=0;for(const [a,cy,R,k] of HUBS){const q=Math.hypot(d-a,Math.max(0,y-cy))-R;o=Math.max(o,k*smooth((.135-q)/.115)*smooth((top+.014-y)/.090));}
   const c=y-mix(.735,.775,smooth((d-2.6)/.8));
   return w-.004-.030*unit(c/.14)**2-.040*smooth((.44-y)/.24)-.008*Math.exp(-(((y-.60)/.10)**2))+o;
  },
  hem:(d,open)=>Math.max(open,d<.46?mix(.290,.235,smooth(d/.44)):d>3.90?mix(.235,.330,smooth((d-3.90)/.50)):.225),floor:d=>d<.46?mix(.420,.280,smooth((d-.18)/.20)):d>4.0?.330:.220,
 },
};
export const WHEELS12N={
 // five short broad spokes in a deep bright rim
 mightymav:{count:5,width:.0350,lip:.036,twist:0,caliper:'#1c1d20',dish:.020,polished:true,hub:true,taper:[1.10,.95,1.0,1.40],cap:'#c9cdd1'},
};

export function features12n(kit){
 const {C,CHROME,steel,enamel,grille,range,grid,pair}=kit,{letters,shop}=clubTools(kit),{tag}=parts26(kit),base=features12e(kit).maverick;
 const gloss=C(.16,.05,.89),satin=C(.42,.1,.35),jet=[.008,.009,.011],deep=[.004,.005,.007],chrome=[steel,CHROME];
 return {
 mightymav(ctx){
  const {g,hero,close,hi,far,bonnet,side,dz,twin,stern}=ctx,{rod,drum}=shop(ctx);
  base(ctx);
  const form=(rows,c,m,{e=4,seg=14}={})=>g.loft(rows.map(([d,w,bot,top])=>({x:0,z:dz(d),w,bot,top,e})),{seg:far?6:hero?seg:close?10:hi?8:4,sub:1,c,m});
  // ---- the scoop: a low wedge in the middle of the bonnet, its mouth towards the nose ----
  {const Y=d=>bonnet(d,0)[1];form([[.360,.420,Y(.36)-.02,Y(.36)+.052],[.376,.450,Y(.376)-.02,Y(.376)+.064],[.700,.420,Y(.70)-.02,Y(.70)+.052],[1.060,.330,Y(1.06)-.02,Y(1.06)+.006]],jet,gloss,{e:5,seg:18});
   if(hi)grid(g,[.012,.046].map(h=>[-.180,.180].map(x=>[x,Y(.36)+h,dz(.3575)])),deep,grille,true);if(close)for(const x of [-.06,.06])rod([[x,Y(.36)+.010,.356],[x,Y(.36)+.050,.356]],.0035,jet,satin,4);}
  // ---- the wing: two swept fins off the deck, a deep blade across them ----
  twin(()=>{
   const X=.560,F=[[3.930,.955,4.320,.950],[4.060,1.020,4.390,1.040],[4.170,1.150,4.450,1.160],[4.225,1.290,4.500,1.300]];
   for(const [x,f] of [[X-.014,true],[X+.014,false]])grid(g,F.map(([a,y,b,z])=>range(hi?3:1,t=>[x,mix(y,z,t),dz(mix(a,b,t))])),jet,gloss,f);
   if(hi)for(const k of [0,2])grid(g,F.map(q=>[X-.014,X+.014].map(x=>[x,q[k+1],dz(q[k])])),jet,gloss,k===0);
   if(far)return;
   // ---- the pipe along the sill, its end cut off ahead of the rear wheel ----
   rod([[.70,.250,1.180],[.860,.200,1.300],[.880,.196,1.60],[.880,.196,2.70],[.905,.192,2.900]],.034,...chrome,close?14:hi?8:4);
   if(hi)drum([.9065,.192,2.908],'z',[[.0005,-.006],[.026,-.005],[.034,.001]],deep,grille,close?14:8);
   if(close)for(const d of [1.70,2.50])rod([[.880,.196,d],[.820,.250,d]],.010,jet,satin,5);
  });
  {const n=hi?10:1,P=[[4.150,1.292],[4.170,1.322],[4.300,1.340],[4.520,1.366],[4.548,1.352],[4.540,1.322],[4.340,1.302],[4.170,1.282],[4.150,1.292]].filter((_,i)=>hi||i%2===0);
   grid(g,range(n,t=>P.map(([d,y])=>[mix(-.640,.640,t),y,dz(d)])),jet,gloss,true);
   for(const x of [-.640,.640])grid(g,[P.slice(0,(P.length>>1)+1),P.slice(P.length>>1).reverse()].map(r=>r.map(([d,y])=>[x,y,dz(d)])),jet,gloss,x<0);}
  // A made-up word round each tyre.
  if(close)for(const k of [0,1])sidewall(ctx,letters,'GRANITE',k,{m:enamel,arc:1.10,h:.044,at:.032});
  if(hero)tag(ctx,.655,stern(0,.655,.012)[2],1,'MAV 12',[.012,.012,.013],[.86,.86,.84],.240,.074);
 },
 };
}

export function openers12n(kit,api){
 return {
 // The lid turns up at the cowl, over a painted bay.
 mightymav:coupeBay(kit,api,{LID,EDGE,half:.630,high:.890,lip:9,D:.010,Y:-.055,start:.076,shelf:.010}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES12N,wheels:WHEELS12N,features:features12n,openers:openers12n};
