// The turbocharged hatchback of 1984, a collectors' car of 2019, on the body and over the engine of the 1993 car in road25g.js: one large lamp each side
// with no grille between them, a scoop off to one side of the bonnet, two wings one above the other at the hatch, a pale band right round it.
// From photographs of the casting and published dimensions; no scans, third-party meshes or badges, and the words on it are invented.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=4';
import {parts26} from './road26f.js?v=4';
import {SHAPES25G,openers25g} from './road25g.js?v=3';
import {square} from './muscle-lines.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const BASE=SHAPES25G.fox93;

export const SHAPES15H={
 svo84:square({...BASE,sidewall:[.005,.007],sill:.190,clearance:.020,
  // a short triangle of glass behind the door, sheet metal from there back
  cabin:{...BASE.cabin,quarter:3.380,outline:[...BASE.cabin.outline.filter(p=>p[0]<2.7),[2.880,.898,1.256],[2.925,.899,1.240],[2.965,.899,1.208],[3.320,.902,.950],[3.365,.902,.915],[3.380,.904,.906]]},
  trimming:['#17181b','#2a2c31'],
  hem:(d,open)=>Math.max(open,mix(0,.050,smooth((d-3.95)/.40))),floor:d=>mix(.170,.270,smooth((d-3.70)/.40)),
  sideWidth(d,y,s){
   // skirts that stand out between the wheels, below the strip
   const w=BASE.sideWidth(d,y,s),[f,b]=s.axles,k=smooth((d-f[0]-.40)/.06)*(1-smooth((d-b[0]+.46)/.06));
   return w+k*.026*smooth((.445-y)/.030);
  },
 },{nose:[.742,.748,.850]}),
};
export const WHEELS15H={
 // six flat plated spokes from a small hub to a slim lip, a red line on each tyre
 svo84:{count:6,width:.0330,lip:.016,twist:0,caliper:'#33363a',dish:.012,polished:true,hub:true,taper:[.92,.95,1.05,1.20],cap:'#a8acb0'},
};

export function features15h(kit){
 const {C,LIGHT,LENS,CHROME,METAL,black,steel,red,rubber,enamel,grille,seal,range,tint,grid}=kit,{shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),coat=C(.30,.25,.55),deep=[.004,.005,.007],ink=[.010,.011,.013],skirt=[.016,.017,.019],indicator=[.90,.30,.012],clear=[.80,.83,.86],chrome=[steel,CHROME];
 return {
 svo84(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,rear,bonnet,side,dz,line,twin,blob,prow,stern,pane}=ctx,{rod,tip,box,drum}=shop(ctx);
  const shut=tint(paint,.14),soft=tint(paint,.45),pin=[.62,.012,.018],deck=(x,d,l)=>bonnet(d,x,l),n=hero?13:close?12:hi?8:4;
  // The band and the skirts between the wheels are pale.
  const Y=.318,ax=S.front+G.WB,edge=(a,r,y)=>Math.sqrt(Math.max(.0001,(r+.028)**2-(y-r)**2));
  const milk=[.80,.79,.75];
  const cloth=(d0,d1,k)=>grid(g,range(close?6:hi?4:2,t=>{const y=mix(Y,S.sill+.004,t),a=d0(y),b=d1(y);return range(k,u=>side(mix(a,b,u),y,.0035));}),milk,PAINT,false);
  twin(()=>{
   cloth(y=>S.front+edge(S.front,G.rF,y)+.02,y=>ax-edge(ax,G.rR,y)-.02,far?2:hero?14:10);
   // Nose: no grille, a slim slot under the lid; lamps in one black frame, clear glass inside, amber round the corner.
   if(hi)line(prow,[[0,.700],[.250,.700],[.330,.690]],.0050,shut,seal,.003);
   blob(prow,[[.420,.566,.690],[.440,.556,.702],[.780,.560,.706],[.930,.572,.700],[.970,.592,.676]],ink,gloss,.004,{n:close?20:8,across:close?5:3,r0:.010,r1:.030,rim:far?null:[.007,shut,PAINT,.006]});
   blob(prow,[[.446,.574,.686],[.470,.570,.690],[.770,.574,.692]],clear,LENS,.011,{n:close?12:5,across:4,r0:.010,r1:.004});
   blob(prow,[[.786,.576,.692],[.900,.582,.688],[.952,.600,.668]],indicator,LENS,.011,{n:close?12:5,across:4,r0:.004,r1:.024});
   if(close)for(let j=1;j<9;j++)line(prow,[[.446+j*.036,.578],[.446+j*.036,.684]],.0016,[.52,.55,.58],seal,.0135);
   if(hi)for(const y of [.612,.650])line(prow,dense([[.450,y],[.770,y+.001]],.1),.0020,[.40,.42,.45],seal,.0135);
   if(far)return;
   // Bumper: the strip and its red line carry on round it; a long mouth and round fog lamps in the black.
   blob(prow,[[-.02,.292,.372],[.330,.292,.372],[.372,.304,.362]],deep,grille,.007,{n:close?10:5,across:3,r0:0,r1:.020,rim:[.007,paint,PAINT,.011]});
   if(hi)for(let j=1;j<4;j++)line(prow,[[0,.292+j*.020],[.345,.292+j*.020]],.0030,[.075,.077,.083],satin,.012);
   if(hi)for(const [r0,r1,q,c,m] of [[.046,.036,.010,...chrome],[.036,.0005,.008,clear,LENS]])grid(g,range(close?14:9,t=>[r0,r1].map(k=>prow(.560+k*Math.cos(t*2*Math.PI),.330+k*Math.sin(t*2*Math.PI),q+.004))),c,m);
   for(const [f,e] of [[prow,1.0],[stern,1.0]]){line(f,dense([[0,.494],[e*.8,.494],[e,.494]],.12),.0290,milk,PAINT,-.0030);if(hi)line(f,dense([[0,.494],[e*.8,.494],[e,.494]],.12),.0026,[.42,.41,.39],seal,.0050);}
   for(const [a,b] of [[.130,S.front-edge(S.front,G.rF,.478)-.02],[S.front+edge(S.front,G.rF,.478)+.02,ax-edge(ax,G.rR,.478)-.02],[ax+edge(ax,G.rR,.478)+.02,4.440]]){line(side,dense([[a,.494],[b,.494]],.16),.0290,milk,PAINT,-.0030);if(hi)line(side,dense([[a,.494],[b,.494]],.16),.0026,[.42,.41,.39],seal,.0050);}
   // Bonnet: shut line; a raised black-edged cowl that opens toward the screen, a crease either side of it.
   line(bonnet,[[.040,.290],[.060,.360],[.130,.440],[.150,.620],...range(hi?8:3,t=>[mix(.180,1.330,t),mix(.640,.690,t)]),[1.350,.665],[1.356,0]],.0050,shut,seal,.003);
   if(hi)line(bonnet,dense([[.300,.300],[.800,.360],[1.330,.400]],.2),.0036,shut,seal,.003);
   if(hi)for(const [a,b] of [[.02,.30],[.36,.66]])rod([[a,bonnet(1.440,a)[1]+.014,1.440],[b,bonnet(1.440,b)[1]+.016,1.450]],.0060,black,rubber);
   // Doors, dished black handles, a crease under the glass.
   const door=[[1.550,.905],[1.515,.820],[1.510,.300],[1.535,.236],[2.810,.236],[2.846,.280],[2.856,.910]];
   if(hi)line(side,close?dense(door,.12):door,.0056,shut,seal,.004);
   blob(side,[[2.600,.722,.768],[2.670,.718,.772],[2.780,.720,.770]],ink,satin,.002,{n:12,across:3,r0:.014,r1:.014,rim:[.005,shut,PAINT,.004]});
   blob(side,[[2.622,.742,.764],[2.760,.742,.764]],[.030,.031,.034],gloss,.012,{n:8,across:3,r0:.010,r1:.010});
   // A post in the body's colour between the two side windows, black felt round the glass.
   if(hi){const p=(d,y,l=0)=>{const q=pane(d,y);return [q[0]+.005+l,q[1],q[2]];};grid(g,range(5,t=>{const y=mix(.905,1.262,t);return [-.030,0,.030].map((e,i)=>p(mix(2.875,2.810,t)+e,y,i===1?.004:0));}),paint,PAINT,true);}
   // Tail: long red lamps behind level ribs, reversing glass next to the plate.
   blob(stern,[[.186,.628,.798],[.700,.628,.798],[.850,.632,.794]],ink,gloss,.004,{n:close?16:8,across:close?5:3,r0:.006,r1:.012,rim:[.006,shut,PAINT,.006]});
   blob(stern,[[.206,.640,.786],[.310,.640,.786]],clear,LENS,.010,{n:5,across:3,r0:.004,r1:.004});
   blob(stern,[[.318,.640,.786],[.836,.642,.784]],red,LIGHT,.010,{n:close?12:6,across:3,r0:.004,r1:.010});
   if(hi)for(let j=0;j<(close?6:3);j++){const y=close?.653+j*.0240:.664+j*.048;line(stern,dense([[.200,y],[.838,y]],.1),.0050,soft,PAINT,.0165);}
   line(side,[[4.440,.540],[4.440,.780]],.0044,shut,seal,.003);
   // the pressed edge of the panel behind the last pane
   if(hi){const p=(d,y,l)=>{const q=pane(d,y);return [q[0]+l,q[1],q[2]];};line(p,[[2.985,1.262],[3.040,1.245],[3.545,.945],[3.555,.918],[3.440,.908]],.0040,shut,seal,.009);line(p,[[3.040,1.215],[3.480,.935]],.0034,shut,seal,.009);}
   rod([[.460,.240,4.10],[.460,.246,4.560]],.030,...chrome);tip(.460,.246,4.570,.034);
  });
  // Two wings: a flat one at the end of the deck, turned up behind, and a narrower one that stands over the foot of the hatch glass.
  twin(()=>{
   const X=[0,.30,.52,.66,.72].filter((_,i)=>!far||i%2===0),plate=(d0,d1,y0,y1,w,lean,skew)=>{const sec=close?[[0,.0],[.02,.018],[.5,.026],[.92,.022],[1,.012],[.98,-.006],[.5,-.004],[.03,-.012],[0,.0]]:[[0,0],[.4,.024],[1,.012],[.5,-.004],[0,0]];
     grid(g,X.map(x=>{const k=x/.72,dy=-lean*k*k,dd=-skew*k*k;return sec.map(([t,h])=>[k*w,mix(y0,y1,t)+dy+h,dz(mix(d0,d1,t)+dd)]);}),paint,PAINT,true);
     grid(g,[sec.slice(0,close?5:3).map(([t,h])=>[w,mix(y0,y1,t)-lean+h,dz(mix(d0,d1,t)-skew)]),sec.slice(0,close?5:3).map(([t,h],i,q)=>[w,mix(y0,y1,t)-lean+(sec[sec.length-1-i]||[0,0])[1],dz(mix(d0,d1,t)-skew)])],paint,PAINT,true);};
   plate(4.160,4.560,1.000,1.052,.730,.040,.060);plate(3.700,3.960,1.186,1.176,.600,.016,.050);
   if(!far){for(const [x,a,b,y0,y1] of [[.640,4.180,4.480,.880,1.000],[.200,4.200,4.440,.900,1.010],[.560,3.720,3.900,1.040,1.184]])g.loft([[a,.6],[mix(a,b,.2),1],[mix(a,b,.7),1],[b,.7]].map(([d,k])=>({x,z:dz(d),w:.020*k,bot:y0,top:y1,e:3})),{seg:close?10:6,sub:1,c:paint,m:PAINT});}
  });
  // The scoop, off to one side of the lid, its mouth toward the screen's foot.
  if(!far){const c=x=>.180+x,H=d=>.043*smooth((d-.700)/.040)*(1-.80*smooth((d-.84)/.36)),D=close?[.700,.722,.760,.82,.92,1.02,1.12,1.18]:[.700,.76,.92,1.18];
   grid(g,D.map(d=>[-1.12,-1,-.92,-.5,0,.5,.92,1,1.12].map((k,i)=>bonnet(d,c(k*.135),[-.004,.35,.86,.98,1,.98,.86,.35,-.004][i]*Math.max(.004,H(d))))),paint,PAINT,true);
   grid(g,[.94,.10].map(h=>[-.86,0,.86].map(k=>bonnet(.7360,c(k*.135),.042*h))),deep,grille);}
  // Fuel door on the right.
  if(hi)blob(side,[[4.030,.640,.776],[4.150,.640,.776]],null,PAINT,.003,{n:10,across:2,r0:.014,r1:.014,rim:[.0065,shut,PAINT,.004]});
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.016,.0010],[R-.018,.0060],[R-.034,.0060],[R-.036,.0010]],[.72,.016,.020],enamel);}
  if(!far){
   tag(ctx,.712,rear(0,.712,.016)[2],1,'RALLY 84',[.90,.90,.88],[.03,.06,.30],.300,.120);
   box(0,.180,2.300,1.30,.030,1.60,ink,satin);
   grid(g,range(close?10:4,t=>{const x=mix(-.54,.54,t);return [[3.95,.215],[4.20,.240],[4.440,.285],[4.480,.310]].map(([d,y])=>[x,y+.02*(x/.6)**2,dz(d)]);}),[.030,.031,.034],satin,true);
  }
 },
 };
}

export function openers15h(kit,more){
 const {fox93}=openers25g(kit,more);
 return {svo84:fox93};
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES15H,wheels:WHEELS15H,features:features15h,openers:openers15h};
