// The hatchback of 1992 with a cowl bonnet and a black lower half, one of the 2013 Red Line Club releases, on the body and
// over the engine of the 1993 car in road25g.js: slim lamps with amber corners, a long hatch with a wing standing on it,
// five-slot wheels. From photographs of the casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {SHAPES25G,openers25g} from './road25g.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const BASE=SHAPES25G.fox93;

export const SHAPES13C={
 mustang92:{...BASE,sidewall:[.005,.007],sill:.190,clearance:.020,
  roof:[[1.52,.985],[1.68,1.090],[1.84,1.188],[1.98,1.258],[2.12,1.296],[2.44,0],[2.90,1.308],[3.12,1.288],[3.40,1.232],[3.68,1.150],[3.92,1.058],[4.08,.985]],
  cabin:{...BASE.cabin,c:3.080,d:4.100,quarter:3.620,door:2.850},
  trimming:['#17181b','#2a2c31'],
  hem:(d,open)=>Math.max(open,mix(0,.050,smooth((d-3.95)/.40))),floor:d=>mix(.170,.270,smooth((d-3.70)/.40)),
  sideWidth(d,y,s){
   // skirts that stand out between the wheels, below the strip
   const w=BASE.sideWidth(d,y,s),[f,b]=s.axles,k=smooth((d-f[0]-.40)/.06)*(1-smooth((d-b[0]+.46)/.06));
   return w+k*.026*smooth((.445-y)/.030);
  },
 },
};
export const WHEELS13C={
 // bright and dished, five long slots round a small centre
 mustang92:{count:5,lip:.022,holes:[.120,.0300,1.70],cap:'#d9dcdf',caliper:'#33363a',dish:.036,polished:true,hub:true},
};

export function features13c(kit){
 const {C,LIGHT,LENS,CHROME,METAL,black,steel,red,rubber,enamel,grille,seal,range,tint,grid}=kit,{shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),coat=C(.30,.25,.55),deep=[.004,.005,.007],ink=[.010,.011,.013],skirt=[.016,.017,.019],indicator=[.90,.30,.012],clear=[.80,.83,.86],chrome=[steel,CHROME];
 return {
 mustang92(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,rear,bonnet,side,dz,line,twin,blob,prow,stern,pane}=ctx,{rod,tip,box,drum}=shop(ctx);
  const shut=tint(paint,.14),soft=tint(paint,.45),pin=[.62,.012,.018],deck=(x,d,l)=>bonnet(d,x,l),n=hero?13:close?12:hi?8:4;
  // Everything below the strip is black, cut round by the wheel openings; a fine red line runs along the top of it.
  const Y=.450,ax=S.front+G.WB,edge=(a,r,y)=>Math.sqrt(Math.max(.0001,(r+.028)**2-(y-r)**2));
  for(let i=0;i<g.n;i++){const o=i*17;if(g.v[o+1]<.440&&[0,1,2].every(k=>Math.abs(g.v[o+6+k]-paint[k])<1e-5)){for(let k=0;k<3;k++)g.v[o+6+k]=skirt[k];for(let k=0;k<4;k++)g.v[o+9+k]=coat[k];}}
  const cloth=(d0,d1,k)=>grid(g,range(close?6:hi?4:2,t=>{const y=mix(Y,S.sill+.004,t),a=d0(y),b=d1(y);return range(k,u=>side(mix(a,b,u),y,.0035));}),skirt,coat,false);
  twin(()=>{
   cloth(()=>.045,y=>S.front-edge(S.front,G.rF,y),far?1:4);cloth(y=>S.front+edge(S.front,G.rF,y),y=>ax-edge(ax,G.rR,y),far?2:hero?14:10);cloth(y=>ax+edge(ax,G.rR,y),()=>4.52,far?1:5);
   grid(g,range(close?5:2,t=>range(far?3:n,u=>prow(mix(0,1.12,u),mix(Y,.206,t),.0045))),skirt,coat);
   grid(g,range(close?5:2,t=>range(far?3:n,u=>stern(mix(0,1.12,u),mix(Y,.258,t),.0045))),skirt,coat);
   // Nose: no grille, a slim slot under the lid; lamps in one black frame, clear glass inside, amber round the corner.
   blob(prow,[[-.02,.612,.640],[.255,.612,.640],[.285,.616,.636]],deep,grille,.004,{n:close?10:4,across:2,r0:0,r1:.010,rim:far?null:[.006,soft,PAINT,.006]});
   blob(prow,[[.330,.586,.700],[.420,.584,.710],[.700,.586,.716],[.900,.592,.710],[.965,.606,.684]],ink,gloss,.004,{n:close?20:8,across:close?5:3,r0:.010,r1:.030,rim:far?null:[.006,shut,PAINT,.006]});
   blob(prow,[[.346,.600,.690],[.420,.598,.698],[.690,.600,.704]],clear,LENS,.011,{n:close?12:5,across:4,r0:.008,r1:.004});
   blob(prow,[[.706,.600,.704],[.880,.604,.698],[.950,.616,.676]],indicator,LENS,.011,{n:close?12:5,across:4,r0:.004,r1:.024});
   if(close)for(let j=1;j<8;j++)line(prow,[[.350+j*.043,.604],[.350+j*.043,.698]],.0016,[.52,.55,.58],seal,.0135);
   if(hi)line(prow,dense([[.350,.650],[.690,.652]],.1),.0024,[.40,.42,.45],seal,.0135);
   if(far)return;
   // Bumper: the strip and its red line carry on round it; a long mouth and round fog lamps in the black.
   blob(prow,[[-.02,.292,.372],[.330,.292,.372],[.372,.304,.362]],deep,grille,.007,{n:close?10:5,across:3,r0:0,r1:.020,rim:[.007,skirt,coat,.011]});
   if(hi)for(let j=1;j<4;j++)line(prow,[[0,.292+j*.020],[.345,.292+j*.020]],.0030,[.075,.077,.083],satin,.012);
   if(hi)for(const [r0,r1,q,c,m] of [[.046,.036,.010,...chrome],[.036,.0005,.008,clear,LENS]])grid(g,range(close?14:9,t=>[r0,r1].map(k=>prow(.560+k*Math.cos(t*2*Math.PI),.330+k*Math.sin(t*2*Math.PI),q+.004))),c,m);
   for(const [f,e] of [[prow,1.0],[stern,1.0]]){line(f,dense([[0,.494],[e*.8,.494],[e,.494]],.12),.0190,ink,satin,.0075);line(f,dense([[0,.458],[e*.8,.458],[e,.458]],.12),.0055,pin,gloss,.0075);}
   for(const [a,b] of [[.130,S.front-edge(S.front,G.rF,.478)-.02],[S.front+edge(S.front,G.rF,.478)+.02,ax-edge(ax,G.rR,.478)-.02],[ax+edge(ax,G.rR,.478)+.02,4.440]]){line(side,dense([[a,.494],[b,.494]],.16),.0190,ink,satin,.0075);line(side,dense([[a,.458],[b,.458]],.16),.0055,pin,gloss,.0075);}
   // Bonnet: shut line; a raised black-edged cowl that opens toward the screen, a crease either side of it.
   line(bonnet,[[.040,.290],[.060,.360],[.130,.440],[.150,.620],...range(hi?8:3,t=>[mix(.180,1.330,t),mix(.640,.690,t)]),[1.350,.665],[1.356,0]],.0050,shut,seal,.003);
   {const W=d=>mix(.250,.345,unit((d-.400)/.900)),H=d=>.046*smooth((d-.400)/.620),D=close?[.400,.50,.62,.76,.92,1.08,1.22,1.322]:[.400,.70,1.0,1.322];
    grid(g,D.map(d=>[[0,1],[.5,1],[.86,.97],[.95,.80],[1.02,.32],[1.07,-.06]].map(([k,h])=>bonnet(d,k*W(d),h*H(d)+.001))),paint,PAINT);
    grid(g,[.92,.06].map(h=>[0,.5,.92].map(k=>bonnet(1.3235,k*W(1.322),h*.046))),deep,grille,true);
    if(hi)line(bonnet,D.map(d=>[d,W(d)*1.085]),.0042,shut,seal,.003);}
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
   line(bonnet,dense([[4.130,.690],[4.330,.686],[4.530,.670]],.1),.0044,shut,seal,.003);line(side,[[4.440,.515],[4.440,.780]],.0044,shut,seal,.003);
   rod([[.460,.240,4.10],[.460,.246,4.560]],.030,...chrome);if(close)tip(.460,.246,4.570,.034);
  });
  // The wing: a low bow that stands on the edge of the hatch and comes down on the haunches.
  twin(()=>{
   const P=[[0,4.340,4.560,.990,1.018],[.34,4.340,4.560,.990,1.018],[.58,4.336,4.556,.984,1.012],[.690,4.300,4.545,.960,.996],[.742,4.230,4.520,.916,.966],[.762,4.150,4.480,.876,.922]].filter((_,i)=>!far||i!==1&&i!==3);
   grid(g,P.map(([x,a,b,y0,y1])=>[[a,y0-.006],[a+.018,y0+.012],[mix(a,b,.55),mix(y0,y1,.45)+.022],[b-.014,y1+.014],[b,y1+.006],[b-.004,y1-.012],[mix(a,b,.55),mix(y0,y1,.40)-.012],[a,y0-.006]].map(([d,y])=>[x,y,dz(d)])),paint,PAINT,true);
   if(!far)for(const [x0,x1] of [[.200,.250],[.640,.735]])g.loft([[4.300,.5],[4.330,.9],[4.430,1],[4.510,.8]].map(([d,k])=>({x:(x0+x1)/2,z:dz(d),w:(x1-x0)*k,bot:bonnet(d,(x0+x1)/2)[1]-.010,top:.996,e:4})),{seg:close?12:6,sub:1,c:paint,m:PAINT});
  });
  // Fuel door on the right.
  if(hi)blob(side,[[4.030,.640,.776],[4.150,.640,.776]],null,PAINT,.003,{n:10,across:2,r0:.014,r1:.014,rim:[.0065,shut,PAINT,.004]});
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.016,.0010],[R-.018,.0060],[R-.034,.0060],[R-.036,.0010]],[.72,.016,.020],enamel);}
  if(!far){
   tag(ctx,.712,rear(0,.712,.016)[2],1,'FOX 92',[.90,.90,.88],[.03,.06,.30],.300,.120);
   box(0,.180,2.300,1.30,.030,1.60,ink,satin);
   grid(g,range(close?10:4,t=>{const x=mix(-.54,.54,t);return [[3.95,.215],[4.20,.240],[4.440,.285],[4.480,.310]].map(([d,y])=>[x,y+.02*(x/.6)**2,dz(d)]);}),[.030,.031,.034],satin,true);
  }
 },
 };
}

export function openers13c(kit,more){
 const {fox93}=openers25g(kit,more);
 return {mustang92:fox93};
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES13C,wheels:WHEELS13C,features:features13c,openers:openers13c};
