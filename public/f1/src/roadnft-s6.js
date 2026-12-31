// Procedural models of the six individual Series 6 redemption castings.
// body sections are traced from distinct model silhouettes in full-size metres.
import {clubTools} from './roadclub.js?v=5';
import {valhalla,valhallaShape} from './roadvalhalla.js?v=1';
import {moby,mobyShape} from './roadlongtail.js?v=1';
import {wide} from './roadmopar.js?v=1';
import {SHAPES26D} from './road26d.js?v=3';
import {parts26} from './road26f.js?v=4';
import {shape69,parts69} from './roadchevelle.js?v=2';
import {SHAPES13D,features13d} from './road13d.js?v=2';
const clamp=t=>Math.min(1,Math.max(0,t)),s=t=>clamp(t)**2*(3-2*clamp(t)),m=(a,b,t)=>a+(b-a)*t,bump=(v,w)=>Math.exp(-((v/w)**2));
const fine=[[0,.04,.10,.16,.22,.30,.40,.50,.60,.70,.8,.89,.95,1],[0,.10,.23,.38,.55,.73,1]];
export const shapes={
 'nft-hww85':{
 front:.94,ownArchTrim:true,length:5.03,fairing:.07,crisp:.012,clearance:.033,fan:28,ownDoors:true,shoulder:[.043,.038],sill:.83,flare:[.045,.66,.7],sidewall:[.105,.105],arches:[[.63,.06,0,1],[.63,.06,0,1]],
 body:[[0.000,1.53,1.53,.89],[0.081,1.60,1.59,.93],[0.271,1.63,1.62,.94],[0.610,1.65,1.64,.96],[0.940,1.67,1.66,.98],[1.260,1.68,1.67,.96],[1.640,1.70,1.68,.955],[1.740,1.71,1.69,.954],[2.180,1.71,1.69,.95],[2.960,1.71,1.69,.95],[3.710,1.70,1.69,.97],[3.810,1.69,1.68,.98],[4.260,1.69,1.68,.96],[4.590,1.68,1.67,.95],[5.030,1.65,1.65,.92]],
 nose:[[.65,.135],[.75,.085],[.95,.045],[1.38,.045],[1.43,.07]],tail:[[.65,.135],[.75,.085],[.95,.045],[1.52,.06]],sweep:[.065,.05],
 roof:[[1.62,1.71],[1.84,1.94],[2.03,2.18],[2.14,2.29],[2.34,2.30],[3.46,2.30],[4.43,2.29],[4.497,2.267],[4.564,2.167],[4.682,1.947],[4.81,1.70]],pull:.023,
 cabin:{a:1.61,b:2.14,c:4.54,d:4.84,base:.87,roof:.81,door:2.668,quarter:4.615,taper:.22,crown:.02,round:.055,blend:.2,margin:[.93,.92],trim:.029,header:.066,cap:'#e9e4db',frit:1.69,pull:[.04,.04,-.02,-.02]},seat:2.64,trimming:['#342820','#2b241d'],cuts:fine,
 bonnet(d,x,{yc,yh}){
  const u=Math.abs(x),lid=s(d/.22)*(1-s((d-1.21)/.34));
  return m(yc,yh,s(u/.86))+lid*(.023*bump(u,.51)-.018*bump(u-.596,.075));
 },
 sideWidth:(d,y,{w,t})=>w-.019*t*t+.013*bump(y-1.28,.14)+.012*bump(y-1.57,.042),hem:(d,o)=>Math.max(.82,o),floor:()=>.82
 },
 // (the shell of roadchevelle.js, down on its wheels)
 'nft-hww87':{...shape69(0),seat:2.55,trimming:['#1a1a1b','#242529']},
 'nft-hww83':{...SHAPES26D.demon,relief:undefined,stations:undefined,front:.94,length:4.83,roof:SHAPES26D.demon.roof.map(([d,y])=>[d,y===0?1.365:y]),body:[...SHAPES26D.demon.body.slice(0,-1),[4.79,1.004,.970,.860],[4.83,.99,.96,.855]],bonnet(d,x,{yc,yh,f}){
  const u=Math.abs(x),hood=s((d-.12)/.21)*(1-s((d-1.23)/.19));
  return yc+(yh-yc)*f*f+hood*(.013*bump(u-.536,.045)-.011*bump(u-.418,.067));
 },cabin:{...SHAPES26D.demon.cabin,cap:undefined},lid:undefined,trimming:['#17181d','#242529',true],sidewall:[0,0]},
 // the concept of roadvalhalla.js
 'nft-hww84':valhallaShape,
 // the long tail of roadlongtail.js
 'nft-hww86':mobyShape,
 'nft-hxn06':SHAPES13D.k917 // (the same short-tailed casting as the garage's 917 K)
};
export const wheels={
 'nft-hww85':{count:5,width:.055,lip:.018,dish:.035,twist:0,matt:true,lug:.036,cap:'#bab6a9'},
 'nft-hww87':{count:5,width:.048,lip:.015,dish:.035,twist:0,matt:true,hub:true,cap:'#dfdcd3',taper:[1.31,.83,.95,1.26]},
 'nft-hww83':{count:5,width:.049,lip:.014,dish:.04,twist:.012,matt:true,holes:[.146,.017,1.1],cap:'#b1b0ac'},
 'nft-hww84':{count:10,width:.016,lip:.014,dish:.03,twist:.042,polished:true,hub:true,taper:[.83,.93,1.05,1.23]},
 'nft-hww86':{count:10,lace:2,width:.012,lip:.027,dish:.033,twist:0,bright:true,tone:'#bf9146',cap:'#d3bf78'},
 'nft-hxn06':{count:5,width:.048,lip:.013,dish:.035,twist:0,matt:true,hub:true,taper:[1.34,.94,.76,1.16]}
};
export function features(kit){
 const {C,LIGHT,LENS,CHROME,METAL,CARBON,RUBBER,steel,range,grid,tint,lin}=kit,{shop}=clubTools(kit),{hoop,branded,turning,block}=parts26(kit);
 const ink=lin('#141619'),dark=lin('#050609'),ice=lin('#e9ecee'),red=lin('#ab121b'),orange=lin('#e98123'),gray=lin('#717478'),yellow=lin('#d8c943'),satin=C(.41,.1,.3),gloss=C(.19,.1,.7);
 const disc=(ctx,f,x,y,r,c,mat=LENS,l=.015)=>grid(ctx.g,range(ctx.hi?16:8,t=>{const a=t*Math.PI*2;return [f(x,y,l),f(x+Math.cos(a)*r,y+Math.sin(a)*r,l)];}),c,mat);
 const lip=(ctx,color,material=gloss,delta=0)=>{for(let k=0;k<2;k++){let rr=(ctx.spec?.tyres?.[k?'rimR':'rimF']||0)*.0127||((k?ctx.G.rR:ctx.G.rF)-.1+delta);hoop(ctx,k,[[rr,.001],[rr-.009,.004],[rr-.014,.001]],color,material);}};
 const door=(ctx,front,back,y)=>{ctx.line(ctx.side,[[front,y],[front+.03,y-.5],[back,y-.50],[back+.04,y]],.006,tint(ctx.paint,.15),satin,.012,true);};
 const slots=(ctx,side,x,y,w,h,n)=>ctx.blob(side,[[x,y,y+h],[x+w,y,y+h]],dark,satin,.012,{n,across:3,r0:.009,r1:.009});
 const black69=parts69(0,{bar:[ink,satin],dark:true});
 return {
 'nft-hww85'(ctx){
 const {g,G,dz,twin,blob,line,side,prow,stern,paint,PAINT,hi,far}=ctx,{box,rod}=shop(ctx);
 const {close,hero,bonnet}=ctx,n=hero?18:close?10:5;
 const panel=(f,x,X,y,Y,c,m,l,r=.009)=>blob(f,[[x,y,Y],[X,y,Y]],c,m,l,{n,across:3,r0:r,r1:r});
 panel(prow,-.889,.889,1.008,1.475,ink,satin,.025,.034);
 panel(prow,-.601,.601,1.081,1.446,dark,satin,.032,.024);
 for(let j=-3;j<=3;j++){
  const x=.163*j;
  panel(prow,x-.054,x+.054,1.111,1.416,ink,METAL,.043,.019);
  if(hi)line(prow,[[x-.049,1.13],[x-.049,1.392]],.011,gray,METAL,.052);
 }
 box(0,.917,.045,1.89,.179,.20,ink,satin);
 box(0,.924,4.965,1.866,.171,.197,ink,satin);
 box(0,1.047,-.015,.516,.212,.104,dark,METAL);
 twin(()=>{
  panel(prow,.64,.864,1.194,1.418,gray,METAL,.043);
  panel(prow,.659,.846,1.214,1.398,ice,LENS,.051);
  panel(prow,.687,.819,1.118,1.166,orange,LENS,.044);
  if(hi)for(let j=1;j<6;j++){
   const x=.659+.031*j;
   line(prow,[[x,1.226],[x,1.384]],.004,steel,CHROME,.058);
  }
  rod([[.466,.948,.014],[.466,1.141,.014]],.029,gray,METAL,8);
  for(const [r,c,m,z] of [[.115,ink,satin,.019],[.084,gray,METAL,-.047],[.071,yellow,LENS,-.061]])
   g.lathe([.466,1.108,dz(z)],[[r,.046],[r,-.008],[r*.92,-.016],[.001,-.016]],{axis:'z',c,m,segs:close?24:10});
  // Rear quarter glass extends to the tail pillar, separated by a painted post.
  grid(g,range(hi?10:4,t=>{
   const y=1.678+.597*t;
   return [3.483,3.555,3.57].map((e,i)=>{
    const [x,,z]=ctx.pane(e-.068*t,y);
    return [x+(i===1?.021:.012),y,z];
   });
  }),paint,PAINT);
  if(!far){
   line(bonnet,[[.128,.513],[.46,.585],[1.016,.617],[1.498,.625]],.007,ink,satin,.006,true);
   for(const e of [1.674,2.67,3.531])line(side,[[e,1.666],[e,1.46],[e,1.272],[Math.min(e,3.206),e>3?1.146:.881]],.009,ink,satin,.016,true);
   for(const e of [2.422,3.293])panel(side,e,e+.141,1.54,1.579,steel,CHROME,.019);
   line(side,[[1.622,.894],[2.105,.891],[2.813,.89],[3.135,.918]],.026,gray,METAL,.012);
   line(stern,[[.68,1.61],[.68,1.12],[.624,1.056],[0,1.056]],.009,ink,satin,.014,true);
  }
  panel(stern,.732,.867,1.116,1.523,ink,satin,.013);
  panel(stern,.747,.852,1.134,1.503,red,LIGHT,.02);
  panel(stern,.747,.852,1.225,1.309,ice,LENS,.025);
  if(!far)for(const e of [G.S.front,G.S.front+G.WB]){
   const arc=range(close?24:10,t=>{const a=.42+2.302*t;return [e-.645*Math.cos(a),.582+.645*Math.sin(a)];});
   line(side,arc,.024,paint,PAINT,.009);
  }
  // Separate axles and dampers leave daylight between the wheel pairs.
  rod([[.387,.817,.431],[.387,.737,1.494],[.387,.737,3.196],[.387,.817,4.393]],.065,ink,satin,6);
  for(const e of [G.S.front,G.S.front+G.WB]){
   rod([[.045,.522,e],[.84,.522,e]],.071,ink,METAL,8);
   rod([[.605,.526,e],[.512,.834,e+.138]],.041,steel,METAL,6);
   if(hi)rod([[.547,.719,e+.085],[.491,.941,e+.19]],.054,orange,METAL,6);
  }
 });
 for(const e of [G.S.front,G.S.front+G.WB])box(0,.522,e,.321,.248,.262,ink,METAL);
 panel(stern,-.144,.144,1.405,1.451,ink,satin,.016);
 for(const k of [0,1])hoop(ctx,k,[[.299,.005],[.291,.012],[.274,.012],[.269,.005]],orange,gloss);
 if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF,X=(k?G.trackR:G.trackF)/2,Z=k?G.zr:G.zf,h=(k?G.wR:G.wF)/2;for(const sign of [-1,1])turning(ctx,k,sign,()=>{const n=hero?40:close?24:15;for(let j=0;j<n;j++){const a=j*2*Math.PI/n;for(const q of [-1,1]){const at=(u,v,l)=>{const t=a+(q*.024+u)/(R-.036);return [sign*(X+q*h*.62+v),R+(R-.036+l)*Math.cos(t),Z+(R-.036+l)*Math.sin(t)];};block(g,at,h*.95,Math.PI*2*R/n*.67,.036,.83);}}});}
 },
 'nft-hww87'(ctx){
  const {g,line,blob,stern,bonnet,paint,PAINT,hi,close,hero,twin}=ctx,n=hero?20:close?12:6;
  const chrome=lin('#d9e0e5');black69(ctx,kit);
  twin(()=>{
   // Cowl bulges with recessed cross slats on the trailing edges.
   if(!hi)return;
   const at=(x,e,l)=>bonnet(e,x,l);
   grid(g,range(n,t=>{const e=.430+.800*t,h=.026*s(t*3)*(1-s((t-.89)/.11));return [-1,-.68,0,.68,1].map(v=>bonnet(e,.200+v*.085,.004+h*(1-v*v)));}),paint,PAINT);
   blob(at,[[.140,1.040,1.140],[.260,1.040,1.140]],ink,CARBON,.034,{n,across:3,r0:.008,r1:.008});
   for(const e of [1.060,1.090,1.120])line(at,[[.150,e],[.250,e]],.008,gray,METAL,.038);
  });
  if(hi)for(let k=0;k<2;k++){
   const R=k?ctx.G.rR:ctx.G.rF;
   hoop(ctx,k,[[.205,.002],[.198,.011],[.184,.011],[.178,.006]],chrome,CHROME);
   if(close)branded(ctx,k,'HOT WHEELS',R-.046,.021,.345);
  }
 },
 'nft-hww83'(ctx){
 const {g,dz,twin,blob,line,side,prow,stern,bonnet,paint,PAINT,hi}=ctx,{tip}=shop(ctx);
 const {close,hero}=ctx,n=hero?24:close?14:hi?8:4;
 wide(ctx,kit,false);
 // Raised Air-Grabber shell with an inset throat and separate chin.
 const lip=(u,e,h)=>bonnet(e,u*(.411+.045*s((e-.33)/.84)),h*(1-s((Math.abs(u)-.758)/.242))+.003);
 grid(g,[[.346,.094],[.37,.103],[.445,.103],[.75,.084],[1.074,.061],[1.244,.029],[1.332,.002]].map(([e,h])=>range(n,t=>lip(t*2-1,e,h))),paint,PAINT);
 grid(g,range(n,t=>[lip(t*2-1,.346,.094),lip(t*2-1,.357,.079),lip(t*2-1,.392,.073)]),ink,CARBON);
 grid(g,range(n,t=>[lip(t*2-1,.392,.073),lip(t*2-1,.392,0),lip(t*2-1,.326,0)]),dark,satin);
 if(close)for(let i=-5;i<=5;i++){
  const u=i*.124;
  g.tube([lip(u,.384,.005),lip(u,.384,.071)],.003,.003,{sides:5,c:gray,m:METAL,up:[0,0,1]});
 }

 twin(()=>{blob(prow,[[-.01,.49,.69],[.86,.49,.69]],ink,satin,.023,{n:hi?16:8,across:hi?4:3,r0:0,r1:.016});
 for(const x of [.59,.77]){
  disc(ctx,prow,x,.594,.081,dark,satin,.032);
  disc(ctx,prow,x,.594,.069,steel,METAL,.038);
  disc(ctx,prow,x,.594,.059,ice,LENS,.041);
  disc(ctx,prow,x,.594,.048,ink,gloss,.045);
  if(x>.7&&hi)disc(ctx,prow,x,.594,.032,gray,LENS,.049);
 }
 blob(prow,[[-.02,.27,.42],[.78,.27,.42]],dark,satin,.022,{n:hi?12:6,across:3,r0:0,r1:.024});
 blob(prow,[[.71,.285,.39],[.84,.29,.39]],ink,gloss,.029,{n:8,across:2,r0:.009,r1:.009});
 line(prow,[[.03,.20],[.91,.20]],.038,ink,CARBON,.045);
 if(hi){ // Fine grille louvers only on the mid/close/hero meshes.
  for(let j=0;j<14;j++){let x=.025+j*.035;g.tube([prow(x,.50,.027),prow(x,.55,.027),prow(x,.61,.027),prow(x,.675,.027)],.0035,.0035,{sides:5,c:gray,m:METAL});}
  for(let j=0;j<2;j++)line(prow,[[.04,.29+j*.067],[.74,.29+j*.067]],.007,gray,METAL,.027);
 }
 if(hi){
  line(side,[[1.464,.90],[1.521,.618],[1.552,.291],[1.625,.265],[2.827,.265],[2.916,.32],[2.958,.657],[2.941,.911]],.006,tint(paint,.13),satin,.011,true);
  for(const e of [.94,3.89]){
   const arc=range(n,t=>{const a=.04+3.06*t;return [e-.444*Math.cos(a),.355+.444*Math.sin(a)];});
   line(side,arc,.009,tint(paint,.29),satin,.009);
  }
 }
 line(side,[[1.421,.231],[1.794,.212],[2.898,.212],[3.392,.239]],.033,ink,CARBON,.013);

 blob(side,[[2.73,.84,.86],[2.88,.84,.86]],ink,satin,.012,{n:5,across:2,r0:.006,r1:.006});
 blob(stern,[[0,.639,.872],[.78,.659,.867],[.854,.684,.84]],ink,gloss,.022,{n,across:3,r0:0,r1:.021});
 const strip=[[.148,.737],[.162,.804],[.204,.817],[.731,.813],[.791,.794],[.801,.751],[.78,.708],[.715,.695],[.21,.693],[.163,.703],[.148,.737]];
 line(stern,strip,.018,lin('#ed132b'),LIGHT,.034,true);
 if(hi)line(stern,[[.201,.751],[.468,.753],[.745,.753]],.009,red,LIGHT,.036);
 blob(stern,[[0,.272,.442],[.397,.266,.425],[.769,.285,.378]],ink,CARBON,.022,{n,across:3,r0:0,r1:.023});
 if(hi){
  for(const x of [.493,.581])tip(x,.328,4.795,.044,steel,METAL);
  for(const x of [.127,.295])grid(g,[[[x,.24,dz(4.538)],[x,.199,dz(4.551)]],[[x,.379,dz(4.793)],[x,.227,dz(4.767)]]],ink,CARBON);
 }
 line(bonnet,[[.265,.603],[.72,.637],[1.21,.675],[1.39,.678]],.006,tint(paint,.23),satin,.006,true);
 });
 // 2018 car has a small full-width deck lip, no 2023 drag chute.
 g.loft([[4.562,1.508,.962,1.029],[4.681,1.628,.942,1.057],[4.751,1.632,.93,1.081],[4.777,1.58,.944,1.074]].map(([e,w,bot,top])=>({z:dz(e),w,bot,top,e:5})),{seg:close?24:10,sub:1,c:paint,m:PAINT});
 if(close)for(const k of [0,1]){
  branded(ctx,k,'HOT WHEELS',.309,.026,.424);
  if(hero)branded(ctx,k,'SRT',.31,.025,.145,Math.PI);
 }
 },
 'nft-hww84'(ctx){valhalla(kit)(ctx);const {G,hero,close}=ctx;for(const k of [0,1]){const r=(k?G.rR:G.rF)*.765;hoop(ctx,k,[[r+.013,.009],[r+.009,.016],[r-.009,.016],[r-.013,.009]],orange,C(.24,.35,.73),hero?56:close?36:18);}},
 'nft-hww86':moby(kit),
 'nft-hxn06'(ctx){
  features13d(kit).k917(ctx,{band:false,letters:false,boxes:true});
  for(const k of [0,1])hoop(ctx,k,[[.21,.003],[.206,.012],[.192,.012],[.185,.002]],orange,gloss,ctx.hero?56:ctx.close?36:18);
 }
 };
}
export const pack={shapes,wheels,features,openers:()=>({})};
