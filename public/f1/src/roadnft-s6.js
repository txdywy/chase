// Procedural models of the six individual Series 6 redemption castings.
// body sections are traced from distinct model silhouettes in full-size metres.
import {clubTools} from './roadclub.js?v=5';
import {SHAPES26D} from './road26d.js?v=2';
import {parts26} from './road26f.js?v=3';
const clamp=t=>Math.min(1,Math.max(0,t)),s=t=>clamp(t)**2*(3-2*clamp(t)),m=(a,b,t)=>a+(b-a)*t,bump=(v,w)=>Math.exp(-((v/w)**2));
const fine=[[0,.04,.10,.16,.22,.30,.40,.50,.60,.70,.8,.89,.95,1],[0,.10,.23,.38,.55,.73,1]];
export const shapes={
 'nft-hww85':{
 front:.78,length:4.76,fairing:.07,crisp:.012,clearance:.033,fan:28,ownDoors:true,shoulder:[.043,.038],sill:.83,flare:[.045,.66,.7],sidewall:[.105,.105],
 body:[[0,1.53,1.53,.89],[.06,1.60,1.59,.93],[.20,1.63,1.62,.94],[.45,1.65,1.64,.96],[.78,1.67,1.66,.98],[1.1,1.68,1.67,.96],[1.48,1.70,1.68,.955],[1.58,1.71,1.69,.954],[2.02,1.71,1.69,.95],[2.8,1.71,1.69,.95],[3.55,1.70,1.69,.97],[3.65,1.69,1.68,.98],[4.10,1.69,1.68,.96],[4.43,1.68,1.67,.95],[4.76,1.65,1.65,.92]],
 nose:[[.65,.135],[.75,.085],[.95,.045],[1.38,.045],[1.43,.07]],tail:[[.65,.135],[.75,.085],[.95,.045],[1.52,.06]],sweep:[.065,.05],
 roof:[[1.46,1.71],[1.68,1.94],[1.87,2.18],[1.98,2.29],[2.18,2.30],[3.30,2.30],[4.27,2.29],[4.38,2.24],[4.48,2.01],[4.65,1.70]],pull:.023,
 cabin:{a:1.45,b:1.98,c:4.38,d:4.68,base:.87,roof:.81,door:3.12,quarter:4.30,crown:.02,round:.055,blend:.2,margin:[.93,.92],trim:.029,header:.066,cap:'#e9e4db',frit:1.69,pull:[.04,.04,-.02,-.02]},seat:2.48,trimming:['#342820','#2b241d'],cuts:fine,
 sideWidth:(d,y,{w,t})=>w-.01*t*t+.024*bump(y-1.28,.14),hem:(d,o)=>Math.max(.82,o),floor:()=>.82
 },
 'nft-hww87':{
 front:1.05,length:5.02,fairing:.12,crisp:.012,clearance:.035,ownDoors:true,shoulder:[.10,.07],sill:.18,flare:[.023,.55,.65],
 body:[[0,.72,.72,.89],[.08,.77,.77,.93],[.35,.82,.83,.96],[1.05,.88,.89,.97],[1.5,.91,.91,.95],[1.82,.93,.91,.93],[2.4,.93,.91,.92],[2.9,.95,.93,.94],[3.2,.98,.99,.96],[3.9,.99,1,.97],[4.45,.985,.98,.96],[4.8,.96,.94,.92],[5.02,.93,.92,.89]],
 nose:[[.19,.12],[.27,.08],[.49,.05],[.67,.065],[.72,.09]],tail:[[.22,.15],[.30,.08],[.49,.05],[.70,.065],[.92,.075]],sweep:[.12,.055],
 roof:[[1.71,.97],[1.88,1.07],[2.07,1.21],[2.28,1.32],[2.45,1.36],[2.64,1.37],[2.83,1.365],[3.03,1.33],[3.24,1.26],[3.50,1.11],[3.78,.985]],pull:.065,
 cabin:{a:1.68,b:2.33,c:3.11,d:3.84,base:.79,roof:.66,door:3.02,quarter:3.35,crown:.03,round:.12,blend:.24,margin:[.93,.88],trim:.018,frit:.94,pull:[.11,.08,-.02,-.025]},seat:2.55,trimming:['#1a1a1b','#242529'],cuts:fine,
 bonnet:(d,x,{yc,yh})=>m(yc,yh,s(Math.abs(x)/.93))+.03*s((d-.25)/.24)*(1-s((d-1.4)/.27))*(1-s((Math.abs(x)-.34)/.12)),
 sideWidth:(d,y,{w,t})=>w-.042*t*t+.014*bump(y-.76,.050)+.020*bump(y-.69,.14)*s((d-2.9)/.45),hem:(d,o)=>Math.max(.16,o),floor:()=>.2
 },
 'nft-hww83':{...SHAPES26D.demon,front:.94,length:4.83,roof:SHAPES26D.demon.roof.map(([d,y])=>[d,y===0?1.365:y]),body:[...SHAPES26D.demon.body.slice(0,-1),[4.79,1.004,.970,.860],[4.83,.99,.96,.855]],cabin:{...SHAPES26D.demon.cabin,cap:'#15161a'},lid:undefined,trimming:['#17181d','#242529',true],sidewall:[0,0]},
 'nft-hww84':{
 front:.94,length:4.74,eye:.155,fairing:.075,crisp:.007,clearance:.03,fan:28,well:.58,ownDoors:true,shoulder:[.14,.1],sill:.12,flare:[.011,.58,.66],
 body:[[0,.31,.32,.78],[.16,.40,.53,.87],[.43,.49,.70,.94],[.70,.58,.81,.99],[1.015,.65,.85,1.0],[1.22,.71,.82,.98],[1.55,.77,.76,.93],[1.96,.78,.76,.91],[2.35,.79,.77,.91],[2.72,.79,.80,.96],[3.08,.80,.86,1.0],[3.76,.82,.90,1.01],[4.10,.79,.85,.99],[4.46,.76,.81,.97],[4.74,.73,.79,.95]],
 nose:[[.095,.09],[.15,.03],[.25,0],[.31,.025]],tail:[[.20,.08],[.30,.01],[.46,0],[.73,.02]],sweep:[.26,.08],
 roof:[[1.10,.88],[1.34,1.00],[1.62,1.17],[1.85,1.27],[2.05,1.30],[2.35,1.31],[2.65,1.29],[2.86,1.21],[3.12,1.08],[3.42,.92]],pull:.14,
 cabin:{a:1.02,b:1.84,c:2.80,d:3.42,base:.73,roof:.5,door:2.56,quarter:2.63,crown:.024,round:.13,blend:.24,margin:[.93,.55],trim:.011,pillarless:true,closed:true,frit:.82,pull:[.31,.14,-.04,-.04]},seat:2.20,trimming:['#15171a','#22272b',true],cuts:fine,
 bonnet:(d,x,{yc,yh})=>m(yc,yh,s((Math.abs(x)-.27)/.43))-.038*bump(Math.abs(x)-.43,.12)*s(d/.25)*(1-s((d-.8)/.3)),
 sideWidth:(d,y,{w,t})=>w-.035*t*t-.106*bump(y-.44,.18)*s((d-1.32)/.40)*(1-s((d-2.82)/.46))+.023*bump(y-.79,.10)*s((d-2.82)/.43),hem:(d,o)=>Math.max(.10,o),floor:d=>.09+.12*s((d-4)/.6)
 },
 'nft-hww86':{
 front:1.04,length:4.89,eye:.155,fairing:.075,crisp:.007,clearance:.03,fan:30,ownDoors:true,shoulder:[.095,.075],sill:.11,flare:[.025,.55,.6],
 body:[[0,.43,.43,.92],[.07,.455,.47,.98],[.12,.47,.51,.99],[.27,.49,.57,1.01],[.43,.515,.63,1.01],[.73,.57,.72,1.02],[1.05,.60,.75,1.02],[1.32,.67,.77,1.01],[1.55,.74,.79,.99],[2,.77,.76,.95],[2.4,.80,.79,.96],[2.8,.82,.87,1.02],[3.32,.86,.91,1.04],[3.7,.86,.91,1.04],[4.1,.83,.85,1.02],[4.52,.77,.78,.99],[4.89,.73,.75,.95]],
 nose:[[.12,.06],[.20,.02],[.31,0],[.38,.015]],tail:[[.17,.25],[.29,.05],[.47,0],[.75,.015]],sweep:[.09,.035],
 roof:[[1.30,.87],[1.46,.96],[1.68,1.10],[1.87,1.17],[2.06,1.20],[2.28,1.204],[2.47,1.18],[2.73,1.12],[3.02,1.035],[3.39,.93],[3.80,.84]],pull:.07,
 cabin:{a:1.28,b:1.97,c:2.58,d:3.72,base:.74,roof:.57,door:2.65,quarter:2.87,crown:.03,round:.16,blend:.24,margin:[.93,.8],trim:.015,closed:true,frit:.80,pull:[.2,.12,-.04,-.03]},seat:2.13,trimming:['#15171a','#202127',true],cuts:fine,
 bonnet:(d,x,{yc,yh})=>m(yc,yh,s((Math.abs(x)-.36)/.52)),sideWidth:(d,y,{w,t})=>w-.035*t*t-.065*bump(y-.42,.14)*s((d-1.3)/.35)*(1-s((d-2.75)/.35))+.006*bump(y-.72,.09)*s((d-2.9)/.3),hem:(d,o)=>Math.max(.1,o),floor:d=>.115+.06*s((d-4.5)/.3)
 },
 'nft-hxn06':{
 front:1.01,length:4.12,eye:.28,fairing:.085,crisp:.01,clearance:.025,fan:28,ownDoors:true,shoulder:[.14,.11],sill:.10,flare:[.018,.6,.7],sidewall:[.014,.014],
 body:[[0,.29,.32,.74],[.1,.35,.40,.83],[.3,.42,.54,.93],[.55,.49,.65,.99],[.91,.51,.74,1.01],[1.18,.57,.72,.99],[1.5,.59,.65,.97],[1.88,.63,.64,.96],[2.27,.65,.66,.95],[2.72,.64,.71,.99],[3.21,.65,.80,1.02],[3.50,.66,.78,1.02],[3.83,.68,.76,1.01],[4.12,.70,.76,1.0]],
 nose:[[.10,.07],[.15,.03],[.24,0],[.29,.013]],tail:[[.12,.17],[.23,.07],[.35,.01],[.60,0],[.76,.02]],sweep:[.24,.035],
 roof:[[1.08,.67],[1.24,.80],[1.42,.94],[1.61,1.04],[1.73,1.075],[1.86,1.085],[2.03,1.085],[2.16,1.08],[2.24,1.05],[2.50,.92],[2.75,.78],[2.88,.72]],pull:.20,
 cabin:{a:1.04,b:1.62,c:2.19,d:2.89,base:.69,roof:.44,door:2.17,quarter:2.30,crown:.019,round:.18,blend:.25,margin:[.94,.4],trim:.009,pillarless:true,closed:true,frit:.67,pull:[.36,.22,-.03,-.04]},seat:1.78,trimming:['#151719','#242529',true],cuts:fine,
 bonnet:(d,x,{yc,yh})=>m(yc,yh,s((Math.abs(x)-.27)/.48)),sideWidth:(d,y,{w,t})=>w-.048*t*t+.010*bump(y-.57,.08)*s((d-2.7)/.35)-.032*bump(y-.42,.16)*s((d-1.42)/.30)*(1-s((d-2.55)/.35)),hem:(d,o)=>Math.max(.095,o),floor:d=>.09+.06*s((d-3.6)/.5)
 }
};
export const wheels={
 'nft-hww85':{count:5,width:.03,lip:.026,dish:.03,twist:0,matt:true,cap:'#bab6a9'},
 'nft-hww87':{count:5,width:.036,lip:.03,dish:.028,twist:0,bright:true,hub:true},
 'nft-hww83':{count:10,width:.0125,lip:.018,dish:.02,twist:0,matt:true,cap:'#b1b0ac'},
 'nft-hww84':{count:10,width:.012,lip:.019,dish:.022,twist:.012,polished:true,hub:true},
 'nft-hww86':{count:5,lace:2,width:.009,lip:.03,dish:.027,twist:0,bright:true,cap:'#d3bf78'},
 'nft-hxn06':{count:5,width:.033,lip:.02,dish:.022,twist:.02,matt:true,hub:true}
};
export function features(kit){
 const {C,LIGHT,LENS,CHROME,METAL,CARBON,RUBBER,steel,range,grid,tint,lin}=kit,{shop}=clubTools(kit),{hoop,branded,turning,block}=parts26(kit);
 const ink=lin('#141619'),dark=lin('#050609'),ice=lin('#e9ecee'),red=lin('#ab121b'),orange=lin('#e98123'),gray=lin('#717478'),yellow=lin('#d8c943'),satin=C(.41,.1,.3),gloss=C(.19,.1,.7);
 const disc=(ctx,f,x,y,r,c,mat=LENS,l=.015)=>grid(ctx.g,range(ctx.hi?16:8,t=>{const a=t*Math.PI*2;return [f(x,y,l),f(x+Math.cos(a)*r,y+Math.sin(a)*r,l)];}),c,mat);
 const strip=(ctx,pts,col,mat)=>grid(ctx.g,pts.map(([x,d,y])=>[[x,y,ctx.dz(d)],[x,y+.06,ctx.dz(d-.02)],[x,y+.06,ctx.dz(d+.14)]]),col,mat);
 const lip=(ctx,color,material=gloss,delta=0)=>{for(let k=0;k<2;k++){let rr=(ctx.spec?.tyres?.[k?'rimR':'rimF']||0)*.0127||((k?ctx.G.rR:ctx.G.rF)-.1+delta);hoop(ctx,k,[[rr,.001],[rr-.009,.004],[rr-.014,.001]],color,material);}};
 const door=(ctx,front,back,y)=>{ctx.line(ctx.side,[[front,y],[front+.03,y-.5],[back,y-.50],[back+.04,y]],.006,tint(ctx.paint,.15),satin,.012,true);};
 const slots=(ctx,side,x,y,w,h,n)=>ctx.blob(side,[[x,y,y+h],[x+w,y,y+h]],dark,satin,.012,{n,across:3,r0:.009,r1:.009});
 return {
 'nft-hww85'(ctx){
 const {g,G,dz,twin,blob,line,side,prow,stern,paint,PAINT,hi,far}=ctx,{box,rod}=shop(ctx);
 twin(()=>{blob(prow,[[-.02,.96,1.43],[.91,.96,1.43]],ink,satin,.024,{n:12,across:4,r0:0,r1:.018});
 blob(prow,[[.67,1.26,1.40],[.87,1.26,1.40]],ice,LENS,.035,{n:6,across:2,r0:.008,r1:.008});
 for(let j=0;j<4;j++){let x=.07+j*.14;slots(ctx,prow,x,1.19,.078,.18,4);line(prow,[[x-.022,1.14],[x-.022,1.37]],.018,gray,METAL,.032);if(hi)line(prow,[[x+.035,1.14],[x+.035,1.37]],.008,gray,METAL,.037);}
 box(.70,.83,.09,.49,.11,.12,ink,satin);disc(ctx,prow,.51,1.03,.078,yellow,LENS,.037);disc(ctx,prow,.80,1.03,.07,yellow,LENS,.037);
 for(const d of [1.84,2.90,3.86])line(side,[[d,1.52],[d,1.05],[d+.02,.76]],.007,ink,satin,.014,true);
 for(const e of [2.53,3.51])blob(side,[[e,1.44,1.48],[e+.14,1.44,1.48]],gray,METAL,.019,{n:6,across:2,r0:.006,r1:.006});
 blob(stern,[[.72,1.13,1.43],[.89,1.13,1.43]],red,LIGHT,.025,{n:6,across:3,r0:.009,r1:.009});
 line(stern,[[0,.88],[.9,.88]],.065,ink,satin,.012);
 rod([[.65,.65,.95],[.4,.46,.95],[.65,.65,3.7]],.04,gray,METAL,6);
 });
 box(0,.62,2.3,.75,.14,3.30,ink,satin);lip(ctx,orange,gloss,-.097);
 if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF,X=(k?G.trackR:G.trackF)/2,Z=k?G.zr:G.zf,h=(k?G.wR:G.wF)/2;for(const sign of [-1,1])turning(ctx,k,sign,()=>{const n=ctx.close?40:24;for(let j=0;j<n;j++){const a=j*2*Math.PI/n;for(const q of [-1,1]){const at=(u,v,l)=>{const t=a+(q*.23+u)/(R-.013);return [sign*(X+q*h*.44+v),R+(R-.013+l)*Math.cos(t),Z+(R-.013+l)*Math.sin(t)];};block(g,at,h*.74,Math.PI*2*R/n*.70,.010,.83);}}});}
 },
 'nft-hww87'(ctx){
 const {g,dz,twin,blob,line,side,prow,stern,paint,PAINT,hi}=ctx,{box}=shop(ctx);
 twin(()=>{blob(prow,[[-.015,.40,.70],[.87,.40,.70]],ink,satin,.024,{n:14,across:3,r0:0,r1:.016});
 for(const x of [.59,.77]){disc(ctx,prow,x,.576,.071,steel,CHROME,.031);disc(ctx,prow,x,.576,.051,ice,LENS,.036);}
 for(let j=0;j<3;j++)line(prow,[[.005,.44+j*.043],[.47,.44+j*.043]],.008,gray,METAL,.028);
 line(prow,[[0,.31],[.88,.31]],.055,ink,satin,.034);
 door(ctx,1.78,3.1,.91);
 blob(side,[[2.75,.82,.85],[2.90,.82,.85]],steel,CHROME,.016,{n:6,across:2,r0:.005,r1:.005});
 blob(stern,[[.50,.63,.74],[.84,.63,.74]],red,LIGHT,.028,{n:8,across:3,r0:.01,r1:.01,rim:[.008,steel,CHROME,.034]});
 line(stern,[[0,.45],[.89,.45]],.046,ink,satin,.032);
 });
 if(hi)for(let k=0;k<2;k++){const R=k?ctx.G.rR:ctx.G.rF;hoop(ctx,k,[[R-.030,.002],[R-.04,.004]],ice,gloss);if(ctx.close)branded(ctx,k,'HOT WHEELS',R-.045,.02,.34);}
 },
 'nft-hww83'(ctx){
 const {g,dz,twin,blob,line,side,prow,stern,bonnet,paint,PAINT,hi}=ctx,{box}=shop(ctx);
 twin(()=>{blob(prow,[[-.01,.49,.69],[.86,.49,.69]],ink,satin,.023,{n:hi?16:8,across:hi?4:3,r0:0,r1:.016});
 for(const x of [.59,.77]){disc(ctx,prow,x,.594,.065,gray,METAL,.03);disc(ctx,prow,x,.594,.045,dark,LENS,.037);disc(ctx,prow,x,.594,.036,ice,LENS,.039);}
 blob(prow,[[-.02,.27,.42],[.78,.27,.42]],dark,satin,.022,{n:hi?12:6,across:3,r0:0,r1:.024});
 blob(prow,[[.71,.285,.39],[.84,.29,.39]],ink,gloss,.029,{n:8,across:2,r0:.009,r1:.009});
 line(prow,[[.03,.20],[.91,.20]],.038,ink,CARBON,.045);
 if(hi){ // Fine grille louvers only on the mid/close/hero meshes.
  for(let j=0;j<18;j++){let x=.025+j*.028;g.tube([prow(x,.50,.027),prow(x,.55,.027),prow(x,.61,.027),prow(x,.675,.027)],.0035,.0035,{sides:5,c:gray,m:METAL});}
  for(let j=0;j<2;j++)line(prow,[[.04,.29+j*.067],[.74,.29+j*.067]],.007,gray,METAL,.027);
 }
 if(hi)door(ctx,1.46,2.92,.89);
 blob(side,[[2.73,.84,.86],[2.88,.84,.86]],ink,satin,.012,{n:5,across:2,r0:.006,r1:.006});
 blob(stern,[[.12,.68,.82],[.83,.68,.82]],ink,gloss,.02,{n:hi?14:7,across:3,r0:.014,r1:.016});
 line(stern,[[.15,.77],[.77,.77],[.79,.72],[.16,.72],[.15,.77]],.014,red,LIGHT,.03);
 line(bonnet,[[.36,.05],[.46,.29],[.92,.33],[1.13,.30]],.012,ink,gloss,.012,true);
 });
 // 2018 car has a small full-width deck lip, no 2023 drag chute.
 g.wing({x0:-.83,x1:.83,z:dz(4.64),y:1.027,chord:.13,aoa:.06,th:.14,camber:0,te:.03,zf:()=>0,steps:hi?5:2,c:ink,m:CARBON});
 for(let k=0;k<2;k++)if(ctx.close)branded(ctx,k,'HOT WHEELS', (k?ctx.G.rR:ctx.G.rF)-.052,.02,.36);
 },
 'nft-hww84'(ctx){
 const {g,dz,twin,blob,line,side,prow,stern,bonnet,paint,PAINT,hi,far}=ctx,{box,rod}=shop(ctx),deck=(x,e,l)=>bonnet(e,x,l);
 twin(()=>{blob(prow,[[-.01,.13,.28],[.56,.13,.34],[.85,.16,.34]],dark,satin,.018,{n:14,across:4,r0:0,r1:.02});
 blob(deck,[[.65,.15,.36],[.78,.24,.58],[.88,.35,.64]],ink,gloss,.012,{n:12,across:3,r0:.02,r1:.014});
 line(deck,[[.68,.22],[.77,.32],[.85,.51]],.012,ice,LENS,.019,true);
 blob(side,[[1.98,.20,.34],[2.57,.25,.62],[3.18,.37,.71]],dark,satin,.017,{n:16,across:4,r0:.02,r1:.022});
 line(side,[[1.42,.69],[1.48,.29],[2.35,.26],[2.59,.70]],.006,tint(paint,.18),satin,.01,true);
 grid(g,[[1.43,.11],[2.24,.085],[3.18,.12]].map(([d,y])=>[[.86,y,dz(d)],[.995,y,dz(d)],[.96,y+.06,dz(d)]]),ink,CARBON);
 line(stern,[[.25,.676],[.66,.699],[.89,.74]],.012,red,LIGHT,.025,true);
 g.lathe([.36,.50,dz(4.67)],[[.044,-.10],[.044,0],[.035,.001],[.035,-.032]],{axis:'z',segs:hi?12:6,c:steel,m:METAL});
 if(!far)rod([[.63,.77,1.44],[.93,.86,1.48],[1.01,.88,1.51]],.02,ink,satin,7);
 });
 // Concept car's movable wing lies low in the body rather than a giant separate wing.
 g.wing({x0:-.9,x1:.9,z:dz(4.42),y:.806,chord:.25,aoa:.05,th:.09,camber:-.023,te:.035,zf:()=>0,steps:hi?5:2,c:paint,m:PAINT});lip(ctx,orange,gloss,.007);
 },
 'nft-hww86'(ctx){
 const {g,dz,twin,blob,line,side,prow,stern,bonnet,paint,PAINT,hi,far}=ctx,{rod,box}=shop(ctx);
 twin(()=>{blob(prow,[[.02,.13,.31],[.71,.13,.30]],dark,satin,.018,{n:12,across:3,r0:0,r1:.015});
 blob(prow,[[.77,.20,.39],[.94,.20,.39]],ink,gloss,.028,{n:7,across:3,r0:.01,r1:.012});disc(ctx,prow,.845,.295,.061,ice,LENS,.037);blob(prow,[[.75,.315,.391],[.915,.315,.391]],ice,LENS,.032,{n:6,across:3,r0:.009,r1:.009});
 line(prow,[[.02,.105],[.96,.11]],.025,paint,PAINT,.04);
 blob(side,[[2.72,.23,.60],[3.15,.25,.62]],ink,satin,.015,{n:10,across:3,r0:.01,r1:.02});
 door(ctx,1.55,2.64,.76);
 for(let j=0;j<5;j++)line(bonnet,[[3.24+j*.12,.21],[3.24+j*.12,.65]],.014,ink,satin,.015,true);
 rod([[.64,.86,4.18],[.64,1.20,4.28],[.64,1.205,4.39]],.04,paint,PAINT,7);
 strip(ctx,[[.97,4.17,1.10],[.97,4.39,1.10],[.97,4.55,1.08]],paint,PAINT);
 line(stern,[[.53,.64],[.91,.64]],.036,red,LIGHT,.012);
 // Twin straight exhaust mouths under the long-tail 935, metal at every LOD.
 g.lathe([.62,.285,dz(4.84)],[[.055,-.13],[.055,0],[.045,.005],[.045,-.035]],{axis:'z',segs:hi?12:6,c:steel,m:METAL});
 g.lathe([.62,.285,dz(4.83)],[[.045,-.022],[.001,-.022]],{axis:'z',segs:hi?12:6,c:dark,m:satin});
 });
 g.wing({x0:-.97,x1:.97,z:dz(4.36),y:1.205,chord:.39,aoa:.10,th:.085,camber:-.02,te:.04,zf:()=>0,steps:hi?5:2,c:paint,m:PAINT});
 for(let k=0;k<2;k++)hoop(ctx,k,[[ (k?ctx.G.rR:ctx.G.rF)-.028,.002],[(k?ctx.G.rR:ctx.G.rF)-.04,.004]],ice,gloss);
 },
 'nft-hxn06'(ctx){
 const {g,dz,twin,blob,line,side,prow,stern,bonnet,paint,PAINT,hi,far}=ctx,{rod,box}=shop(ctx),deck=(x,e,l)=>bonnet(e,x,l);
 twin(()=>{blob(deck,[[.60,.05,.24],[.74,.12,.37],[.91,.25,.42]],ink,gloss,.015,{n:14,across:3,r0:.035,r1:.02});disc(ctx,deck,.70,.22,.06,ice,LENS,.023);disc(ctx,deck,.82,.31,.06,ice,LENS,.024);
 blob(prow,[[-.02,.12,.23],[.51,.12,.24]],ink,satin,.016,{n:10,across:3,r0:0,r1:.016});
 line(side,[[1.20,.65],[1.24,.28],[2.32,.26],[2.43,.65]],.005,tint(paint,.28),satin,.009,true);
 for(let j=0;j<4;j++)line(deck,[[.32,3.10+j*.14],[.60,3.10+j*.14]],.013,ink,satin,.012,true);
 // 917 KH's twin rising tail channels, separated by recessed centre.
 grid(g,range(10,t=>{const d=m(3.08,4.10,t);return [[.45,.68+.09*t,dz(d)],[.68,.72+.15*t,dz(d)],[.97,.74+.12*t,dz(d)],[.99,.69+.10*t,dz(d)]];}),paint,PAINT);
 blob(stern,[[.73,.46,.54],[.91,.46,.54]],red,LIGHT,.022,{n:7,across:3,r0:.01,r1:.01});
 rod([[.25,.39,3.76],[.25,.37,4.15]],.04,steel,METAL,hi?8:5);
 });
 lip(ctx,orange,gloss,-.024);
 }
 };
}
export const pack={shapes,wheels,features,openers:()=>({})};
