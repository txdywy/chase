// Procedural models of the six individual Series 6 redemption castings.
// body sections are traced from distinct model silhouettes in full-size metres.
import {clubTools} from './roadclub.js?v=5';
import {porscheParts} from './roadnft-porsche.js?v=1';
import {SHAPES26D} from './road26d.js?v=2';
import {parts26} from './road26f.js?v=3';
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
 'nft-hww87':{
 front:1.05,length:5.02,fairing:.12,crisp:.012,clearance:.035,ownDoors:true,shoulder:[.10,.07],sill:.18,flare:[.023,.55,.65],
 body:[[0,.72,.72,.89],[.08,.77,.77,.93],[.35,.82,.83,.96],[1.05,.88,.89,.97],[1.5,.91,.91,.95],[1.82,.93,.91,.93],[2.4,.93,.91,.92],[2.86,.941,.924,.933],[3.092,.962,.961,.951],[3.346,.98,1.011,.967],[3.746,.99,1.029,.965],[4.059,.989,1.015,.963],[4.45,.973,.982,.961],[4.8,.952,.94,.931],[5.02,.93,.92,.89]],
 nose:[[.19,.12],[.27,.08],[.49,.05],[.67,.065],[.72,.09]],tail:[[.22,.15],[.30,.08],[.49,.05],[.70,.065],[.92,.075]],sweep:[.12,.055],
 roof:[[1.71,.97],[1.88,1.07],[2.07,1.21],[2.28,1.32],[2.45,1.36],[2.64,1.37],[2.856,1.369],[3.086,1.346],[3.314,1.27],[3.534,1.131],[3.78,.985]],pull:.065,
 cabin:{a:1.68,b:2.33,c:3.11,d:3.84,base:.79,roof:.66,door:3.02,quarter:3.418,pillarless:true,crown:.026,round:.088,blend:.24,margin:[.93,.88],trim:.018,frit:.94,pull:[.11,.08,-.02,-.025]},seat:2.55,trimming:['#1a1a1b','#242529'],cuts:fine,
 bonnet:(d,x,{yc,yh})=>m(yc,yh,s(Math.abs(x)/.93))+.046*s((d-.25)/.24)*(1-s((d-1.4)/.27))*(1-s((Math.abs(x)-.34)/.12)),
 sideWidth:(d,y,{w,t})=>w-.041*t*t+.017*bump(y-.77,.048)+.019*bump(y-.693,.147)*s((d-2.9)/.45)-.019*bump(y-.52,.126)*bump(d-2.32,.88),hem:(d,o)=>Math.max(.16,o),floor:()=>.2
 },
 'nft-hww83':{...SHAPES26D.demon,front:.94,length:4.83,roof:SHAPES26D.demon.roof.map(([d,y])=>[d,y===0?1.365:y]),body:[...SHAPES26D.demon.body.slice(0,-1),[4.79,1.004,.970,.860],[4.83,.99,.96,.855]],bonnet(d,x,{yc,yh,f}){
  const u=Math.abs(x),hood=s((d-.12)/.21)*(1-s((d-1.23)/.19));
  return yc+(yh-yc)*f*f+hood*(.013*bump(u-.536,.045)-.011*bump(u-.418,.067));
 },cabin:{...SHAPES26D.demon.cabin,cap:undefined},lid:undefined,trimming:['#17181d','#242529',true],sidewall:[0,0]},
 // HWW84 side-on span 1000 px, centres 190/802, detached nose lip and raised
 // rear engine cover. A cab-forward concept, not the Vulcan's long GT bonnet.
 'nft-hww84':{
 front:.94,length:4.70,eye:.24,fairing:.065,crisp:.007,clearance:.020,fan:30,well:.58,ownDoors:true,
 shoulder:[.13,.09],sill:.095,flare:[0,.52,.63],columns:16,
 shoulderAt(d){const f=s((d-.28)/.30)*(1-s((d-1.25)/.30)),r=s((d-2.96)/.45)*(1-s((d-4.23)/.30));return [.068+.095*f+.100*r,.045+.085*f+.078*r];},
 body:[[0,.297,.317,.67],[.050,.335,.355,.74],[.14,.388,.452,.81],[.25,.449,.575,.88],[.40,.514,.665,.92],[.56,.578,.750,.96],[.75,.615,.819,.992],[.94,.648,.849,1.00],[1.13,.71,.831,.988],[1.30,.77,.79,.953],[1.46,.815,.80,.90],[1.63,.845,.83,.853],[1.83,.861,.85,.842],[2.10,.864,.851,.84],[2.35,.845,.84,.855],[2.58,.830,.835,.89],[2.80,.842,.886,.944],[3.05,.875,.945,.987],[3.30,.904,.995,1.0],[3.55,.938,1.015,1.013],[3.83,.954,1.022,1.018],[4.07,.923,1.008,1.013],[4.28,.884,.962,.990],[4.46,.864,.924,.965],[4.70,.855,.892,.935]].map(([d,y,h,w])=>{const front=.092*bump(d-.17,.37)+.060*bump(d-.90,.58),aft=.041*bump(d-3.94,.76);return[d,y+front+aft,h+front+aft+.017*bump(d-.96,.49)-.018*bump(d-3.57,.54),w];}),
 nose:[[.095,.105],[.15,.038],[.25,0],[.31,.025]],tail:[[.15,.08],[.29,.23],[.46,.23],[.62,.14],[.74,.02],[.86,.012]],sweep:[.26,.055],
 roof:[[1.02,.83],[1.19,.905],[1.40,1.039],[1.58,1.147],[1.75,1.230],[1.91,1.262],[2.13,1.270],[2.37,1.268],[2.55,1.255],[2.70,1.241],[2.78,1.249],[2.88,1.259],[3.03,1.249],[3.19,1.225],[3.37,1.188],[3.61,1.105],[3.79,1.035]],pull:.11,
 cabin:{a:1.00,b:1.85,c:2.73,d:3.80,base:.685,roof:.465,door:2.65,quarter:2.80,crown:.019,round:.095,blend:.20,margin:[.94,.55],trim:.008,header:.060,taper:.36,closed:true,paint:'#101617',cap:'#121819',frit:.83,pull:[.29,.16,-.055,-.065],plan(d){return .065*bump(d-2.10,.60);}},
 seat:2.21,trimming:['#15171a','#22272b',true],cuts:fine,
 crease:{half:d=>.33+.08*s((d-.25)/1.1),share:.44},
 bonnet(d,x,{yc,yh}){let u=Math.abs(x),f=s((u-.30)/.46),h=s(d/.12)*(1-s((d-1.22)/.30));const scuttle=.085*bump(d-1.02,.26)*(1-s((u-.28)/.39));return m(yc+.041*h,yh,f)-.041*bump(u-.40,.13)*h+.006*bump(u-.26,.045)*h+scuttle;},
 sideWidth(d,y,{w,t,axles}){const mid=s((d-1.24)/.36)*(1-s((d-3.22)/.38)),scoop=.016+.047*bump(d-1.83,.59),intake=mid*((.086+scoop)*bump(y-.431-.052*bump(d-2.63,.42),.218)+.018*bump(y-.64,.115));let a=0;for(const [z,r] of axles){const q=Math.hypot(d-z,Math.max(0,y-r))-(r+.023);a=Math.max(a,.008*bump(q-.019,.036));}return w-.047*t*t-intake+.007*bump(y-.775,.07)+a;},
 hem:(d,o)=>Math.max(.115,o,.13*s((d-4.0)/.36)),floor:d=>.113+.08*s((d-4)/.6)
 },
 // HWW86: the door sits inboard of both fenders, with a swept return
 // into the wide back arch. The underside climbs into the hollow long tail.
 'nft-hww86':{
 front:1.099,length:4.89,eye:.171,fairing:.082,crisp:.008,clearance:.023,fan:34,ownDoors:true,
 shoulder:[.084,.065],sill:.109,flare:[.018,.55,.6],sidewall:[.032,.029],well:.644,cuts:fine,columns:19,
 body:[[0,.367,.398,.905],[.076,.406,.437,.958],[.155,.452,.495,.983],[.27,.479,.573,.998],
  [.45,.515,.666,1.009],[.639,.551,.745,1.015],[.887,.605,.801,1.017],[1.114,.66,.833,1.013],
  [1.363,.715,.83,1.005],[1.496,.739,.804,.978],[1.579,.748,.779,.906],[1.744,.756,.773,.881],
  [2.119,.764,.778,.869],[2.394,.771,.794,.881],[2.596,.786,.835,.919],[2.757,.799,.882,.976],
  [2.96,.807,.919,1.009],[3.314,.82,.944,1.026],[3.561,.821,.931,1.025],[3.943,.793,.86,1.016],
  [4.306,.755,.798,1.003],[4.612,.738,.759,.989],[4.77,.742,.758,.976],[4.89,.763,.769,.962]],
 nose:[[.109,.003],[.14,.024],[.223,.062],[.33,.109],[.38,.124],[.41,.139]],
 tail:[[.431,.065],[.491,.032],[.62,.011],[.69,.005],[.771,.013]],sweep:[.079,.042],
 roof:[[1.414,.849],[1.563,.96],[1.728,1.086],[1.894,1.162],[2.08,1.195],[2.282,1.199],[2.51,1.166],
  [2.79,1.093],[3.042,1.011],[3.32,.916],[3.538,.853]],pull:.117,
 cabin:{a:1.292,b:1.93,c:2.606,d:3.711,base:.757,roof:.602,door:2.548,quarter:3.038,crown:.034,round:.128,
  blend:.21,cover:.535,inset:.153,margin:[.944,.784],trim:.017,oval:.074,taper:.403,pull:[.19,.099,-.043,-.061]},
 seat:2.094,trimming:['#15171a','#202127',true],
 shoulderAt(d){
  const pod=s((d-.29)/.47)*s((1.615-d)/.225)+s((d-2.48)/.535)*s((4.431-d)/.84);
  return [.061+.054*pod,.054+.015*pod];
 },
 bonnet(d,x,{yc,yh,t}){
  const hood=s(d/.361)*s((1.554-d)/.323),crease=.407+.159*s((d-.12)/1.16);
  return m(yc,yh,s((t-.329)/.451))+.005*Math.sin(Math.PI*t)**2
   +hood*(.017*bump(x-crease,.044)-.019*bump(x-(crease+.057),.047));
 },
 sideWidth(d,y,{w,t}){
  const inset=s((d-1.525)/.129)*s((2.764-d-.236*s((.734-y)/.486))/.17);
  return w-.017*t**3-inset*(.077*s((.745-y)/.161)*s((y-.238)/.077)+.022*bump(y-.59,.148))
   +.063*s((d-1.4)/.248)*s((2.914-d)/.312)*s((.303-y)/.086);
 },
 hem:(d,o)=>Math.max(o,.109+.322*s((d-3.767)/1.12)),
 floor:d=>.099+.322*s((d-3.767)/1.12)
 },
 'nft-hxn06':{
 front:1.01,length:4.12,eye:.28,fairing:.085,crisp:.01,clearance:.025,fan:28,ownDoors:true,shoulder:[.14,.11],sill:.10,flare:[.018,.6,.7],sidewall:[.014,.014],
 body:[[0,.29,.32,.74],[.09,.315,.377,.829],[.225,.354,.481,.889],[.368,.392,.582,.95],[.571,.438,.694,.99],[.797,.475,.751,1.005],[.974,.507,.759,1.006],[1.18,.555,.725,.99],[1.5,.59,.65,.97],[1.88,.63,.64,.96],[2.27,.65,.66,.95],[2.72,.64,.71,.99],[3.21,.65,.80,1.02],[3.50,.665,.807,1.019],[3.69,.666,.808,1.016],[3.88,.683,.827,1.008],[4.12,.704,.864,.993]],
 nose:[[.10,.07],[.15,.03],[.24,0],[.29,.013]],tail:[[.12,.30],[.23,.29],[.35,.255],[.54,.14],[.61,.091],[.69,.04],[.76,.02]],sweep:[.24,.035],
 roof:[[1.08,.628],[1.24,.775],[1.42,.91],[1.61,.985],[1.73,1.01],[1.86,1.017],[2.03,1.017],[2.16,1.01],[2.24,.995],[2.50,.89],[2.75,.78],[2.88,.72]],pull:.20,
 cabin:{a:1.04,b:1.62,c:2.19,d:2.89,base:.69,roof:.44,door:2.17,quarter:2.374,crown:.019,round:.18,blend:.25,margin:[.94,.4],trim:.009,pillarless:true,closed:true,frit:.67,pull:[.36,.22,-.03,-.04]},seat:1.78,trimming:['#151719','#242529',true],cuts:fine,
 bonnet:(d,x,{yc,yh})=>m(yc,yh,s((Math.abs(x)-.265)/(.485-.125*bump(d-3.25,.47)-.097*bump(d-1.01,.42))))-.016*bump(d-.65,.43)*bump(Math.abs(x)-.384,.108),sideWidth:(d,y,{w,t})=>w-.048*t*t+.010*bump(y-.57,.08)*s((d-2.7)/.35)-.032*bump(y-.42,.16)*s((d-1.42)/.30)*(1-s((d-2.55)/.35)),hem:(d,o)=>Math.max(.095,o),floor:d=>.09+.06*s((d-3.6)/.5)
 }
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
  const {g,dz,twin,blob,line,side,prow,stern,bonnet,paint,PAINT,hi,close,hero}=ctx,{tip}=shop(ctx);
  const n=hero?20:close?12:6,seal=tint(paint,.12),chrome=lin('#d9e0e5');
  const panel=(f,x,X,y,Y,c,mat,l,r=.008)=>blob(f,[[x,y,Y],[X,y,Y]],c,mat,l,{n,across:3,r0:r,r1:r});
  // Continuous grille, with a narrow divider beneath each pair of sealed beams.
  panel(prow,-.867,.867,.39,.708,ink,satin,.024,.024);
  panel(prow,-.481,.481,.435,.662,dark,satin,.029,.015);
  for(let i=0;i<5;i++){
   const y=.455+i*.045;
   line(prow,[[-.461,y],[-.24,y],[0,y],[.24,y],[.461,y]],.009,gray,METAL,.035);
  }
  panel(prow,-.074,.074,.514,.602,ink,satin,.044);
  if(hi)for(const x of [-.054,.008])line(prow,[[x+.041,.582],[x,.582],[x,.559],[x+.041,.559],[x+.041,.533],[x,.533]],.008,chrome,CHROME,.052);
  twin(()=>{
   for(const x of [.589,.769]){
    disc(ctx,prow,x,.565,.086,dark,satin,.032);
    disc(ctx,prow,x,.565,.074,steel,CHROME,.039);
    disc(ctx,prow,x,.565,.06,ice,LENS,.045);
    if(hi){
     disc(ctx,prow,x,.565,.036,gray,gloss,.049);
     disc(ctx,prow,x,.565,.022,ice,LENS,.054);
    }
   }
   line(prow,[[0,.691],[.382,.692],[.668,.695],[.86,.683]],.012,steel,CHROME,.035);
   panel(prow,.532,.807,.407,.448,orange,LENS,.038);
   for(const f of [prow,stern]){
    const y=f===prow?.316:.432;
    panel(f,0,.862,y-.074,y+.068,ink,satin,.044,.022);
    line(f,[[0,y+.058],[.332,y+.058],[.656,y+.055],[.838,y+.046]],.013,gray,METAL,.051);
   }
   // Cowl bulges with recessed cross slats on the trailing edges.
   if(hi){
    const at=(x,e,l)=>bonnet(e,x,l);
    grid(g,range(n,t=>{
     const e=.543+.849*t,h=.032*s(t*3)*(1-s((t-.89)/.11));
     return [-1,-.68,0,.68,1].map(v=>bonnet(e,.269+v*.096,.004+h*(1-v*v)));
    }),paint,PAINT);
    panel(at,.207,.331,1.193,1.29,ink,CARBON,.041);
    for(const e of [1.21,1.245,1.28])line(at,[[.215,e],[.32,e]],.008,gray,METAL,.046);
   }
   line(bonnet,[[.203,.555],[.527,.577],[1.135,.605],[1.613,.641]],.006,seal,satin,.007,true);
   line(side,[[1.749,.896],[1.78,.61],[1.799,.289],[1.859,.252],[2.982,.252],[3.049,.286],[3.092,.621],[3.103,.925]],.008,seal,satin,.011,true);
   line(side,[[1.501,.206],[1.897,.203],[2.687,.203],[3.38,.21]],.015,steel,CHROME,.014);
   panel(side,2.817,2.977,.813,.845,steel,CHROME,.019);
   if(hi)disc(ctx,side,2.95,.772,.015,chrome,CHROME,.016);
   panel(stern,0,.852,.563,.81,ink,satin,.019,.018);
   panel(stern,.481,.843,.603,.764,steel,CHROME,.029,.019);
   panel(stern,.494,.83,.614,.754,red,LIGHT,.035,.015);
   for(const x of [.609,.718])line(stern,[[x,.621],[x,.747]],.009,ink,satin,.043);
   if(hi){
    line(stern,[[.497,.682],[.826,.682]],.008,chrome,CHROME,.04);
    tip(.567,.285,4.987,.044,steel,METAL);
   }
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
 'nft-hww84'(ctx){
 const {g,G,hero,close,hi,far,dz,twin,blob,line,side,prow,stern,bonnet,paint,PAINT}=ctx,d=(x,z,l)=>bonnet(z,x,l);
 const N=hero?22:close?14:hi?8:4,clearRear=[LIGHT[0],.155,.93,.96];
 for(let j=0;j<g.v.length;j+=17)if(g.v[j+9]===5){const c=lin('#3e3b35');g.v[j+6]=c[0];g.v[j+7]=c[1];g.v[j+8]=c[2];g.v[j+11]=.86;}
 // Central roof duct, fitted to the canopy and the sloping engine cover.
 const spine=(z,u,h)=>{
  const k=z<2.73?1:2,t=k===1?(z-1.85)/.88:(z-2.73)/1.07;
  const p=ctx.screen(k,t,u);p[1]+=h;return p;
 };
 grid(g,[[2.214,.207,.048],[2.26,.235,.053],[2.48,.261,.047],[2.714,.249,.036],[2.945,.209,.026],[3.273,.112,.004]].map(([z,w,h])=>
  range(close?12:6,t=>spine(z,w*(2*t-1),.003+h*(1-s((Math.abs(2*t-1)-.69)/.31))))),ink,gloss);
 grid(g,range(close?12:6,t=>{const u=.207*(2*t-1);return [spine(2.214,u,.05*(1-s((Math.abs(u)-.143)/.064))),spine(2.228,u,.002)];}),dark,satin);
 twin(()=>{
  const front=[[0,-.036],[.28,-.027],[.46,.012],[.66,.068],[.80,.16],[.90,.32],[.94,.48]];
  grid(g,front.map(([x,z])=>[[x,.13,dz(z+.12)],[x,.117,dz(z+.025)],[x,.093,dz(z)],[x,.085,dz(z+.035)],[x,.087,dz(z+.14)]]),ink,CARBON,true);
  blob(prow,[[-.008,.12,.235],[.28,.12,.24],[.47,.13,.228],[.67,.15,.25],[.76,.18,.24]],dark,gloss,.019,{n:N,across:4,r0:0,r1:.013});
  // Two tapered headlamp cavities over wheel shoulder, actual sculpt not painted stripe.
  blob(d,[[.62,.11,.28],[.69,.20,.35],[.76,.33,.49],[.82,.47,.59]],ink,gloss,.009,{n:N,across:5,r0:.025,r1:.017});
  line(d,[[.647,.192],[.69,.272],[.75,.371],[.804,.497]],.012,ice,LENS,.018,true);
  if(hi)for(const [x,z] of [[.684,.305],[.735,.387],[.783,.473]]){
   disc(ctx,d,x,z,.024,gray,CHROME,.022);
   disc(ctx,d,x,z,.017,ice,LENS,.028);
  }
  line(bonnet,[[.331,.463],[.533,.505],[.734,.513],[.924,.465]],.008,tint(paint,.16),satin,.006,true);
  if(hi)for(let i=1;i<12;i++){
   const x=.053*i;
   line(prow,[[x,.148],[x,.216]],.005,gray,METAL,.025);
  }
  line(d,[[.72,.34],[.79,.48]],.012,ice,LENS,.016,true);
  // Swept triangular side inlet physically inset and covered by a dark aperture.
  // The exact casting has a crisp forward-pointed, triangular side inlet.
  // One continuous fitted surface, no bulging circular opening.
  grid(g,range(N,t=>{const z=m(1.43,1.78,t),yTop=m(.614,.557,t),yBot=m(.614,.277,t);return range(hi?5:3,u=>side(z,m(yBot,yTop,u),.008));}),dark,satin,true);
  line(side,[[1.43,.614],[1.58,.452],[1.78,.277]],.010,tint(paint,.68),satin,.012,true);
  line(side,[[1.43,.614],[1.60,.585],[1.78,.557]],.006,tint(paint,.50),satin,.011,true);
  line(side,[[2.96,.79],[2.84,.50],[2.75,.26],[1.57,.24]],.005,tint(paint,.20),satin,.008,true);
  // Sculpted front/rear aero foot and thick black blade above actual floor.
  grid(g,range(N,t=>{let z=m(1.26,3.38,t),x=.81+.10*s(t);return [[x-.15,.17,dz(z)],[x,.15,dz(z)],[x+.035,.134,dz(z)],[x+.013,.108,dz(z)],[x-.17,.110,dz(z)]];}),ink,CARBON);
  // Actual molded black triangular engine cover rises just behind the
  // roof lip before falling toward the deck. Surface-coupled ribs preserve
  // this profile instead of faking a continuous smooth fastback.
  if(!far)grid(g,range(N,t=>{const u=.39+.12*t,v=.70+.04*t,bulge=.083*Math.sin(Math.PI*(.19+.81*t))*(1-t);return [u,u+.045,v-.04,v].map((x,i)=>{const p=ctx.screen(2,.045+.92*t,x);p[1]+=(i===1||i===2?bulge:.004);return p;});}),ink,gloss,true);
  // Rear roof cover with ribbed triangular nacelles, upper tail panel stays in green.
  grid(g,range(N,t=>{const z=m(3.74,4.31,t);return [.10,.22,.34,.46,.55].map((x,i)=>{const p=bonnet(z,x,.012);p[1]+=.018*Math.sin(Math.PI*t)*(i===1||i===2?1:0);return p;});}),ink,satin,true);
  if(hi)for(let j=0;j<3;j++){let z=3.85+j*.14;grid(g,[[bonnet(z,.14,.031),bonnet(z+.02,.39,.031)],[bonnet(z+.055,.14,.030),bonnet(z+.077,.39,.030)]],dark,CARBON);}
  // Rounded diffuser lobes meet at a recessed central valley. Close both ends
  // with the same cross-section so the end caps follow the rear curvature.
  const lobe=t=>{
   const x=.009+.854*t,corner=(2*t-1)**6,e=.092*t*t+.026*corner;
   const base=.147+.061*corner,top=.56-.068*corner-.03*t;
   return [[x,base+.022,dz(4.345)],[x,base,dz(4.596-e)],[x,base+.02,dz(4.699-e)],
    [x,base+.060,dz(4.729-e)],[x,top-.089,dz(4.735-e)],[x,top-.035,dz(4.717-e)],
    [x,top,dz(4.656-e)],[x,top-.019,dz(4.419)],[x,base+.022,dz(4.345)]];
  };
  const graphite=lin('#494d50');
  grid(g,range(N,lobe),graphite,satin,true);
  for(const t of [0,1]){
   const row=lobe(t),center=[row[0][0],.348,dz(4.538)];
   grid(g,row.map(p=>[center,p]),graphite,satin,t===0);
  }
  if(hi)for(const x of [.188,.486,.729]){
   const e=.092*((x-.009)/.854)**2;
   grid(g,[[[x,.148,dz(4.353)],[x,.116,dz(4.34)]],[[x,.172,dz(4.679-e)],[x,.127,dz(4.648-e)]]],ink,CARBON);
  }
  blob(stern,[[-.008,.46,.68],[.4,.47,.66],[.7,.47,.65],[.84,.49,.61]],dark,gloss,.018,{n:N,across:4,r0:0,r1:.012});
  blob(stern,[[.489,.658,.765],[.703,.657,.766],[.837,.677,.75]],ink,satin,.019,{n:N,across:3,r0:.018,r1:.019});
  if(hi){
   for(let i=0;i<4;i++){
    const z=3.068+i*.123;
    grid(g,range(6,t=>[spine(z,.25+.57*t,.012),spine(z+.036,.25+.57*t,.016)]),dark,CARBON);
   }
  }
  // HWW84 actual rear has two short silver patterned lamp clusters
  // under a painted ribbed deck, not illuminated full-width red bars.
  if(hi)for(let j=0;j<7;j++)for(let k=0;k<2;k++){const x=.53+j*.041,y=.685+k*.047;line(stern,[[x,y],[x+.026,y]],.018,lin('#b7b9b5'),clearRear,.029);}
  else line(stern,[[.52,.73],[.82,.73]],.027,gray,clearRear,.025);
 });
 // Integrated rear blade, twin ridges formed in the cast metal.
 grid(g,range(N,t=>{let x=(t-.5)*1.83,z=4.70-.035*(Math.abs(x)/.915)**2;return [[x,.929,dz(4.27)],[x,.948,dz(4.48)],[x,.952,dz(z)],[x,.932,dz(z+.006)],[x,.917,dz(z-.007)],[x,.908,dz(z+.004)],[x,.886,dz(z-.018)],[x,.875,dz(4.45)]];}),paint,PAINT,true);
 for(const k of [0,1]){const r=(k?G.rR:G.rF)*.765;hoop(ctx,k,[[r+.013,.009],[r+.009,.016],[r-.009,.016],[r-.013,.009]],orange,C(.24,.35,.73),hero?56:close?36:18);}
 },
 'nft-hww86'(ctx){
  const {g,dz,twin,blob,line,side,prow,stern,bonnet,paint,PAINT,close,hero,hi,far}=ctx;
  const {duct,form,mirror,racingRim}=porscheParts(kit,ctx),{bar,tip}=shop(ctx);
  const shut=tint(paint,.19),white=C(.38,.03,.52);
  // Trapezoidal centre radiator and two swept brake scoops. The lamps
  // follow the flanks of the slant nose above them, not the grille plane.
  duct(prow,[[-.496,.163,.201],[-.425,.145,.35],[0,.146,.348],[.425,.145,.35],[.496,.163,.201]],{r:.013});
  if(hi)for(let i=0;i<6;i++)line(prow,[[-.427,.164+i*.03],[0,.164+i*.03],[.427,.164+i*.03]],.004,gray,satin,.017,true);
  twin(()=>{
   duct(prow,[[.66,.156,.274],[.714,.147,.342],[.859,.14,.345],[.921,.15,.272]],{r:.017,n:16,lip:.021});
   blob(side,[[.064,.133,.227],[.14,.13,.344],[.361,.134,.346],[.422,.141,.25]],ink,gloss,.009,
    {n:18,r0:.023,r1:.026,across:4,rim:[.009,steel,METAL,.014]});
   if(hi)line(side,[[.13,.287],[.212,.312],[.376,.309]],.011,gray,satin,.021,true);
   blob(prow,[[.526,.164,.234],[.561,.149,.351],[.614,.175,.334]],shut,satin,.012,{r0:.022,r1:.026,n:12,across:4});
   const deck=(x,d,l)=>bonnet(d,x,l);
   blob(deck,[[.481,.055,.146],[.626,.047,.185],[.83,.077,.211],[.895,.126,.203]],ink,gloss,.011,{n:22,across:4,r0:.018,r1:.038});
   line(deck,[[.515,.125],[.63,.14],[.742,.159],[.829,.18],[.877,.186]],.018,ice,LENS,.022,true);
   bar([[0,.014],[.471,.014],[.777,.039],[.948,.087],[1.006,.192],[1.005,.432],[.987,.624]],
    [[.137,.065],[.123,-.006],[.098,-.028],[.084,-.020],[.08,.084]],paint,PAINT);
   // Twin exhausts and the deep black opening between the rear lights.
   blob(stern,[[0,.444,.689],[.371,.44,.69],[.454,.49,.668]],dark,satin,.014,{n:16,r0:0,r1:.052,across:4});
   blob(stern,[[.488,.514,.669],[.878,.496,.671],[.946,.526,.648]],shut,gloss,.012,{n:14,across:3,r0:.026,r1:.024});
   blob(stern,[[.512,.54,.649],[.905,.535,.649]],red,LIGHT,.022,{n:11,r0:.014,r1:.013,across:3});
   tip(.246,.439,4.861,.053);
   form(.471,[[4.22,.061,.742,.797],[4.278,.072,.729,.98],[4.341,.068,.72,1.126],
    [4.501,.073,.706,1.136],[4.552,.075,.723,1.104],[4.615,.072,.752,.773]]);
   form(.935,[[4.238,.044,1.032,1.087],[4.291,.048,1.021,1.149],[4.59,.049,1.076,1.207],[4.663,.044,1.105,1.185]],ink,gloss);
   racingRim(true,ice,white);racingRim(false,ice,white);
   if(far)return;
   mirror(.921,.841,1.694,[.739,.781,dz(1.624)]);
   grid(g,range(close?30:6,t=>{
    const z=1.511+t*1.392;
    return [side(z,.155),side(z,.127,.012),side(z,.10,.012),side(z,.093,-.017)];
   }),paint,PAINT);
   if(!hi)return;
   line(side,[[1.607,.706],[1.602,.45],[1.637,.307],[1.727,.283],[2.398,.284],[2.465,.318],[2.605,.579],[2.626,.732]],.006,shut,satin,.011,true);
   line(side,[[2.392,.693],[2.421,.704],[2.548,.707]],.011,shut,gloss,.017);
   line(bonnet,[[.084,.388],[.166,.41],[.406,.434],[.77,.49],[1.082,.536],[1.342,.534]],.006,shut,satin,.012,true);
   line(stern,[[.539,.57],[.893,.568]],.012,orange,LENS,.026,true);
   if(!close)return;
   // Pressed rows of open gills run over the crowns of all four arches.
   const bank=(start,n,x,w,pitch)=>{
    for(let j=0;j<n;j++){
     const d=start+j*pitch;
     grid(g,range(hero?8:4,u=>{
      const a=x+w*u,h=.016*Math.sin(Math.PI*u);
      return [bonnet(d,a,.005),bonnet(d+.014,a,.007+h),bonnet(d+.037,a,.005)];
     }),shut,gloss);
     line(bonnet,[[d+.014,x],[d+.014,x+w*.5],[d+.014,x+w]],.004,paint,PAINT,.018,true);
    }
   };
   bank(.559,8,.668,.186,.064);bank(2.963,5,.705,.158,.061);
   for(const [d,x] of [[.385,.345],[.973,.264]]){
    disc(ctx,bonnet,d,x,.039,shut,satin,.009);disc(ctx,bonnet,d,x,.026,steel,METAL,.013);
    disc(ctx,bonnet,d,x,.013,dark,gloss,.017);
   }
   for(let j=0;j<4;j++)line(bonnet,[[3.801+.066*j,0],[3.801+.066*j,.217],[3.801+.066*j,.398]],.013,shut,satin,.015,true);
   for(let j=0;j<5;j++)line(prow,[[.073+j*.08,.158],[.073+j*.08,.325]],.005,ink,gloss,.022,true);
  });
  g.wing({x0:-.94,x1:.94,z:dz(4.259),y:1.097,chord:.368,aoa:.17,th:.169,camber:-.018,te:.052,steps:close?10:3,c:paint,m:PAINT});
 },
 'nft-hxn06'(ctx){
  const {g,dz,twin,blob,line,side,prow,stern,bonnet,paint,PAINT,hi,far,close,hero}=ctx;
  const {rod,box}=shop(ctx),deck=(x,e,l)=>bonnet(e,x,l);
  const n=hero?24:close?16:hi?9:5,alloy=lin('#afb2b2'),shut=lin('#505456'),lens=lin('#283138');
  // Horizontal cooling fan between the two rising rear shoulders.
  if(hi){
   const hub=[0,.664,dz(3.244)];
   g.lathe(hub,[[.212,-.032],[.212,.027],[.185,.027],[.177,.012],[.001,.012]],{axis:'y',segs:n*2,c:ink,m:satin});
   g.lathe(hub,[[.214,.018],[.211,.031],[.194,.031]],{axis:'y',segs:n*2,c:alloy,m:METAL});
   for(let j=0;j<12;j++)grid(g,range(4,t=>{
    const r=.045+.13*t,a=j*Math.PI/6+.43*t;
    return [0,.281].map(v=>[r*Math.sin(a+v),.682+v*.032,dz(3.244+r*Math.cos(a+v))]);
   }),gray,METAL);
   g.lathe(hub,[[.05,0],[.049,.04],[.001,.047]],{axis:'y',segs:n,c:steel,m:METAL});
  }
  twin(()=>{
   blob(deck,[[.541,.051,.186],[.644,.093,.315],[.765,.181,.492],[.872,.344,.538],[.898,.425,.502]],ink,gloss,.011,{n,across:5,r0:.017,r1:.027,rim:[.009,shut,METAL,.017]});
   for(const [x,e,r] of [[.664,.208,.056],[.791,.363,.071]]){
    disc(ctx,deck,x,e,r,alloy,CHROME,.022);
    disc(ctx,deck,x,e,r*.79,lens,gloss,.028);
    if(hi)disc(ctx,deck,x,e,r*.51,gray,LENS,.033);
   }
   line(deck,[[.598,.137],[.711,.24],[.809,.351],[.864,.45]],.006,ice,LENS,.037,true);
   blob(prow,[[0,.128,.228],[.259,.137,.236],[.418,.147,.202]],ink,satin,.016,{n,across:3,r0:0,r1:.017});
   if(hi)for(let j=0;j<7;j++){
    const x=.029+j*.051;
    line(prow,[[x,.152],[x,.207]],.005,gray,METAL,.022);
   }
   line(side,[[1.407,.604],[1.453,.238],[2.336,.238],[2.457,.672]],.006,shut,satin,.009,true);
   if(!far){
    for(const z of [2.198,2.296]){
     const rail=range(n,t=>ctx.screen(2,(z-2.19)/.70,t));
     rod(rail.map(([x,y,p])=>[x,y+.004,p-dz(0)]),.009,alloy,METAL,6);
    }
    for(let j=0;j<5;j++){
     const e=2.998+j*.116;
     line(deck,[[.299,e],[.389,e+.013],[.47,e+.05]],.019,ink,satin,.006);
    }
   }
   // Follow the deck height so the raised short-tail lips never float.
   grid(g,range(n,t=>{
    const e=m(3.51,4.112,t),h=.058*s(t);
    return [[.372,.003],[.473,h*.74+.003],[.723,h+.004],[.947,h+.003],[.955,.001]].map(([x,l])=>bonnet(e,x,l));
   }),paint,PAINT);
   grid(g,range(n,t=>{
    const x=.375+.579*t,h=.058*s(t/.34);
    return [bonnet(4.112,x,h+.003),bonnet(4.112,x,-.016)];
   }),alloy,METAL);
   blob(stern,[[0,.229,.602],[.393,.225,.608],[.757,.286,.631],[.901,.328,.609]],ink,satin,.017,{n,across:5,r0:0,r1:.018});
   box(.777,.552,4.02,.292,.137,.102,ink,satin);
   box(.767,.561,4.076,.176,.074,.017,red,LIGHT);
   box(.874,.561,4.075,.032,.074,.017,orange,LENS);
   rod([[.192,.325,3.847],[.193,.309,4.068]],.049,gray,METAL,hi?12:6);
   rod([[.106,.238,3.927],[.624,.534,4.053]],.018,gray,METAL,hi?8:5);
   rod([[.547,.252,3.944],[.348,.544,4.029]],.016,shut,METAL,hi?8:5);
   rod([[0,.226,3.942],[.523,.238,3.95],[.723,.401,4.016]],.022,ink,CARBON,8);
   g.lathe([.193,.309,dz(4.09)],[[.053,-.056],[.053,.017],[.041,.019],[.041,-.024]],{axis:'z',segs:n,c:steel,m:METAL});
   g.lathe([.193,.309,dz(4.09)],[[.041,.004],[.001,.004]],{axis:'z',segs:n,c:dark,m:satin});
  });
  for(const k of [0,1])hoop(ctx,k,[[.21,.003],[.206,.012],[.192,.012],[.185,.002]],orange,gloss,hero?56:close?36:18);
 }
 };
}
export const pack={shapes,wheels,features,openers:()=>({})};
