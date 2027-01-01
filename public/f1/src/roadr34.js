// The square coupe of 1999 for the id series: the body and the face of the garage's own (roadclub.js), at the casting's stance and quarter window,
// with a lid in the car's colour, its five rows of slots and the raised wing on two swept legs.
import {SHAPES,clubFeatures,clubTools} from './roadclub.js?v=5';
import {sift,recoat,alike} from './road100-fine.js?v=1';
import {bench,mix,unit} from './roadbench.js?v=1';
import {STRIDE,lin} from './mesh.js?v=5';
const LID=d=>.590+.075*Math.min(1,Math.max(0,d/.55))**2*(3-2*Math.min(1,Math.max(0,d/.55)));
export const shape34=({lid,trimming,m=[.23,.045,1]})=>({...SHAPES.r34,length:4.600,front:.855,thin:true,columns:14,fan:26,sidewall:[.016,.008],trimming,
 lid:{start:.075,end:1.315,half:LID,c:lid,carbon:false,m},
 // the roof runs on over the rear seat: a longer turret than the garage's, its backlight down to a short boot
 roof:[[1.68,1.052],[1.84,1.148],[2.00,1.238],[2.15,1.292],[2.32,1.306],[2.62,0],[3.00,1.302],[3.24,1.276],[3.44,1.206],[3.74,1.092],[3.92,1.022]],
 cuts:[SHAPES.r34.cuts[0],[0,.10,.22,.36,.52,.67,.82,1]],cabin:{...SHAPES.r34.cabin,frame:undefined,a:1.440,b:2.130,c:3.260,d:4.060,door:2.930,quarter:3.500,lean:-.03,
  outline:[[1.660,.925,.925],[1.700,.925,.965],[1.900,.926,1.105],[2.100,.928,1.208],[2.240,.929,1.247],[2.420,.930,1.258],[2.800,.934,1.258],[3.020,.937,1.238],[3.180,.939,1.186],[3.340,.942,1.092],[3.460,.945,.992],[3.500,.948,.950]]}});
// slots: the colour in the lid's openings; wing: its colour; lip: the blade, skirts and tray
export const r34=({plate,ink='#101114',field='#e8e8e4',wing,slots='#0a0b0c'})=>(ctx,kit)=>{
 const first=ctx.g.n,start=ctx.g.i.length;clubFeatures(kit).r34(ctx);
 // the donor's own vent, plate and long mirrors go
 const {g,G,paint}=ctx,shut=paint.map(v=>v*.16);
 sift(ctx,start,(p,c)=>p.every(([x,y,d])=>x<.30&&y>.70&&d>.385&&d<.73)||p.every(([x,y,d])=>x<.42&&y>.31&&y<.50&&d>4.45)||p.every(([x,y,d])=>x>.70&&y>.60&&y<.66&&d>1.27&&d<1.38)||p.every(([x,y,d])=>x>.70&&y>.715&&y<.785&&d>2.48&&d<2.72)||p.every(([x,y,d])=>x>.70&&y>.28&&y<.88&&d>1.30&&d<2.96)&&c.slice(0,3).every((v,j)=>Math.abs(v-shut[j])<.0005));
 // (the mirrors stand by the later screen)
 for(let k=first*STRIDE;k<g.v.length;k+=STRIDE){const d=g.v[k+2]-G.z0;if(Math.abs(g.v[k])>.755&&g.v[k+1]>.90&&d>1.55&&d<1.86)g.v[k+2]+=.085;}
 const b=bench(ctx,kit),{hi,close,hero,PAINT,bonnet,side,front,line,twin,blob}=ctx,{LENS,METAL,seal,grille,range,grid}=kit,W=wing?lin(wing):paint;
 // the wing in the car's colour, its legs swept back from the boot
 for(let k=first*STRIDE;k<g.v.length;k+=STRIDE){const d=g.v[k+2]-G.z0;if(g.v[k+1]>1.0&&d>4.05){const h=unit((g.v[k+1]-1.0)/.225);if(Math.abs(g.v[k])<.48&&h<1)g.v[k+2]-=.150*(1-h);for(let j=0;j<3;j++)g.v[k+6+j]=W[j];for(let j=0;j<4;j++)g.v[k+9+j]=PAINT[j];}}
 recoat(ctx,first,(p,c)=>alike(c,[.33,.35,.38]),[.024,.026,.031],LENS); // (dark bowls behind the lamps)
 if(!hi)return;
 const slot=lin(slots);
 twin(()=>{
  for(let j=0;j<5;j++){const d=.385+j*.128,w=.300-.018*Math.abs(j-1);
   if(!hero)grid(g,[d,d+.046].map(z=>[-.002,w].map(x=>bonnet(z,x,.005))),slot,b.satin);
   else{blob(bonnet,[[d,-.002,w-.010],[d+.020,-.002,w],[d+.046,-.002,w-.006]],slot,grille,.0035,{n:6,across:4,r0:.004,r1:.004});
    grid(g,[[d-.034,.002],[d+.002,.018],[d+.028,.007]].map(([z,l])=>range(hero?8:3,u=>bonnet(z,mix(0,w-.008,u),l))),paint,PAINT);}}
  if(close)line(bonnet,[[.330,.300],[.960,.345],[1.020,.330],[1.020,0]],.0030,b.shut,seal,.003);
  if(hi){blob(side,[[1.295,.716,.754],[1.375,.720,.758]],[.62,.34,.14],LENS,.007,{n:6,across:2,r0:.010,r1:.010,rim:close?[.004,b.ink,seal,.007]:undefined});
   blob(side,[[2.640,.796,.830],[2.815,.796,.830]],b.shut,seal,.004,{n:close?8:2,across:close?2:1,r0:.010,r1:.010});if(close)blob(side,[[2.652,.806,.832],[2.802,.806,.832]],paint,PAINT,.012,{n:hero?8:4,across:2,r0:.008,r1:.008});}
  if(hi){const door=[[1.560,.890],[1.516,.70],[1.500,.50],[1.508,.34],[1.530,.304],[2.700,.304],[2.780,.36],[2.850,.47],[2.900,.62],[2.935,.80],[2.940,.905]];line(side,close?door:door.filter((_,i)=>i%2===0),.0036,b.shut,seal,.003);line(side,[[1.32,.302],[1.9,.300],[3.06,.300]],.0028,b.shut,seal,.003);}
  if(close)line(side,[[3.885,.800],[4.085,.800],[4.100,.815],[4.100,.915],[4.085,.930],[3.885,.930],[3.872,.915],[3.872,.815],[3.885,.800]],.0034,b.shut,seal,.004);
 });
 b.wipers(1.380,.62);
 // A dark panel behind the bars of the grille; on them the two small bars, silver over red, that stand for the letters.
 blob(front,[[-.02,.566,.640],[.372,.566,.640],[.396,.574,.634]],[.012,.012,.014],grille,.011,{n:10,across:2,r0:0,r1:.010});if(close)for(let j=0;j<3;j++)line(front,[[0,.582+j*.021],[.380,.582+j*.021]],.0035,[.07,.07,.075],seal,.014);
 if(close)for(const [y,c] of [[.618,[.70,.71,.73]],[.592,b.ruby]])blob(front,[[-.034,y-.010,y+.010],[.034,y-.010,y+.010]],c,METAL,.018,{n:4,across:2,r0:.003,r1:.003});
 if(close&&plate)b.plate(.400,plate,field,ink,{w:.310,h:.135,out:.016});
};
