// Independent Series 8 casting profiles, reproduced from physical toy photos.
// Fairlady Z and Camaro share base body form with prior road casts, not their
// variant paint, moving parts, wheel patterns, or custom branding.
import {SHAPES26B} from './road26b.js?v=2';
import {SHAPES24B} from './road24b.js?v=1';
import {clubTools} from './roadclub.js?v=5';
const clamp=t=>Math.max(0,Math.min(1,t)),smooth=t=>clamp(t)**2*(3-2*clamp(t)),mix=(a,b,t)=>a+(b-a)*t;
const shape=o=>({fairing:.09,crisp:.012,clearance:.030,ownDoors:true,fan:26,well:.56,shoulder:[.09,.07],sill:.17,flare:[.012,.56,.68],cuts:[[0,.04,.11,.20,.30,.42,.54,.65,.76,.87,.95,1],[0,.1,.24,.42,.64,.84,1]],...o});
const {lid,...zbody}=SHAPES26B.z240;
export const shapes={
 'nft-jcx87':{...zbody,trimming:['#17171b','#3a303c',true]},
 'nft-jcx83':shape({front:.91,length:4.164,shoulder:[.045,.034],sill:.17,flare:[.052,.50,.73],body:[[0,.67,.67,.805],[.16,.73,.729,.856],[.44,.78,.794,.87],[.91,.851,.857,.872],[1.22,.905,.902,.882],[1.52,.932,.925,.878],[1.90,.948,.941,.872],[2.30,.965,.954,.873],[2.82,.977,.967,.88],[3.114,.988,.974,.88],[3.55,.986,.979,.87],[3.90,.978,.969,.858],[4.164,.952,.935,.837]],
 nose:[[.15,.09],[.26,.018],[.37,.006],[.48,.008],[.61,0],[.67,.01]],tail:[[.16,.1],[.3,.015],[.44,0],[.55,.013],[.75,.02],[.94,0]],sweep:[.075,.075],
 roof:[[1.23,1.0],[1.43,1.19],[1.68,1.318],[1.88,1.345],[2.37,1.345],[2.73,1.321],[3.1,1.220],[3.49,1.043]],
 cabin:{a:1.25,b:1.73,c:2.77,d:3.62,base:.773,roof:.589,door:2.48,quarter:3.20,frame:true,round:.035,crown:.02,blend:.18,margin:[.94,.90],trim:.016},seat:2.13,
 sideWidth(d,y,{w,t}){return w-.024*t*t;}}),
 'nft-jcx84':{...SHAPES24B.ss69,cabin:{...SHAPES24B.ss69.cabin,paint:undefined},trimming:['#151519','#343438',true]},
 'nft-jcx85':shape({front:.95,length:4.82,shoulder:[.06,.05],sill:.18,flare:[.022,.55,.7],body:[[0,.65,.64,.87],[.18,.692,.685,.91],[.48,.73,.728,.93],[.95,.772,.773,.95],[1.28,.797,.805,.94],[1.64,.824,.823,.934],[2.04,.846,.844,.932],[2.5,.864,.855,.931],[2.95,.885,.875,.94],[3.8,.907,.901,.955],[4.25,.908,.897,.941],[4.60,.886,.875,.922],[4.82,.871,.856,.895]],nose:[[.15,.07],[.25,.012],[.35,0],[.6,0],[.65,.01]],tail:[[.19,.07],[.33,.02],[.55,0],[.85,.012]],sweep:[.06,.05],
 roof:[[1.58,.868],[1.78,1.015],[2.02,1.129],[2.25,1.159],[2.67,1.16],[3.04,1.124],[3.40,1.045],[3.84,.925]],
 cabin:{a:1.56,b:2.16,c:2.85,d:3.89,base:.758,roof:.55,door:2.77,quarter:3.15,round:.055,crown:.015,blend:.20,frame:true,margin:[.94,.86],trim:.016},seat:2.38,trimming:['#111317','#202228',true],
 hem:(d,o)=>Math.max(o,.17),floor:()=>.17,sideWidth(d,y,{w,t}){return w-.033*t*t;}}),
 'nft-jdj57':shape({front:1.11,length:5.39,shoulder:[.035,.028],sill:.17,flare:[0,.55,.7],body:[[0,.87,.86,.925],[.09,.897,.894,.975],[.24,.919,.925,1.015],[.7,.941,.946,1.017],[1.11,.96,.957,1.016],[1.59,.967,.964,1.009],[2.03,.966,.962,1.006],[2.65,.965,.958,1.004],[3.4,.966,.963,1.006],[4.23,.967,.967,1.012],[4.65,.958,.958,1.014],[5.09,.944,.947,1.008],[5.39,.935,.94,.98]],nose:[[.17,.09],[.29,.018],[.44,0],[.70,.016],[.86,.015]],tail:[[.19,.09],[.31,.015],[.58,.008],[.86,0],[.94,.01]],sweep:[.045,.045],
 roof:[[1.82,.97],[1.98,1.14],[2.13,1.28],[2.29,1.351],[2.50,1.37],[3.25,1.373],[3.65,1.36],[3.86,1.315],[4.0,1.19],[4.14,.97]],
 cabin:{a:1.82,b:2.30,c:3.74,d:4.14,base:.853,roof:.733,door:3.08,quarter:3.94,round:.025,crown:.025,blend:.16,chrome:true,pillarless:true,margin:[.96,.9],trim:.014},seat:2.7,trimming:['#bfaa89','#6a543c',true],
 sideWidth(d,y,{w,t}){return w-.022*t*t;}}),
 'nft-hxn08':shape({front:.935,length:4.544,shoulder:[.145,.105],sill:.11,flare:[.012,.60,.70],body:[[0,.384,.408,.68],[.1,.445,.485,.81],[.25,.52,.625,.901],[.50,.602,.726,.952],[.935,.698,.800,.963],[1.22,.751,.781,.944],[1.50,.783,.765,.916],[1.95,.804,.775,.904],[2.38,.806,.800,.918],[2.72,.82,.86,.942],[3.12,.839,.929,.967],[3.605,.833,.944,.966],[4.03,.802,.859,.949],[4.34,.757,.788,.906],[4.544,.71,.735,.863]],
 nose:[[.12,.11],[.23,.045],[.32,.015],[.408,0]],tail:[[.13,.23],[.29,.08],[.45,.02],[.65,0],[.73,.01]],sweep:[.24,.09],
 roof:[[1.19,.825],[1.41,.956],[1.68,1.07],[1.97,1.160],[2.23,1.196],[2.55,1.181],[2.83,1.115],[3.13,1.012],[3.5,.89]],
 cabin:{a:1.13,b:2.02,c:2.55,d:3.50,base:.693,roof:.49,door:2.64,quarter:2.81,crown:.024,round:.14,blend:.22,trim:.011,margin:[.94,.84],pull:[.39,.14,-.02,-.05]},seat:2.12,
 bonnet(d,x,{yc,yh}){return mix(yc,yh,smooth((x-.27)/.56))-.026*Math.exp(-(((x-.54)/.14)**2))*smooth(d/.24)*(1-smooth((d-.9)/.4));},sideWidth(d,y,{w,t}){return w-.039*t*t-.06*Math.exp(-(((y-.46)/.14)**2))*smooth((d-1.30)/.4)*(1-smooth((d-3.05)/.40));}})
};
const wheel=(count,cap='#b0b0ac',other={})=>({count,width:count>=10?.015:count===6?.029:.037,lip:.023,dish:.038,twist:0,matt:true,cap,caliper:'#282a2d',...other});
export const wheels={'nft-jcx87':wheel(6,'#c7c9ca',{bright:true}),'nft-jcx83':wheel(6,'#ece9e0',{dish:.021}),'nft-jcx84':wheel(5,'#bfc1c3',{bright:true}),'nft-jcx85':{...wheel(5,'#bfc1c3',{dish:.055,bright:true}),front:wheel(5,'#c4c5c5',{width:.018,bright:true})},'nft-jdj57':wheel(16,'#9ca5a0',{bright:true,width:.012}),'nft-hxn08':wheel(10,'#e35b1b',{matt:true})};
function features(kit){
 const {C,CARBON,CHROME,METAL,LIGHT,LENS,lin,grid,range,tint}=kit,{shop,letters}=clubTools(kit),dark=lin('#111217'),black=lin('#08090b'),silver=lin('#c4c7c9'),ice=lin('#e7ecf1'),red=lin('#b8272d'),amber=lin('#d98725'),mat=C(.35,.05,.4),gloss=C(.13,.05,.85);
 const disc=(ctx,surf,x,y,r,c,m,l=.016)=>grid(ctx.g,range(ctx.hi?20:8,t=>[surf(x,y,l),surf(x+r*Math.cos(t*Math.PI*2),y+r*Math.sin(t*Math.PI*2),l)]),c,m);
 const seam=(ctx,points)=>ctx.line(ctx.side,points,.006,tint(ctx.paint,.16),mat,.012);
 const rect=(ctx,surf,x,y,w,h,c,m,l=.018)=>grid(ctx.g,[[surf(x-w/2,y-h/2,l),surf(x+w/2,y-h/2,l)],[surf(x-w/2,y+h/2,l),surf(x+w/2,y+h/2,l)]],c,m);
 const grille=(ctx,w,y0,y1,round=.025)=>{ctx.blob(ctx.prow,[[-w,y0,y1],[-w*.5,y0,y1],[0,y0,y1],[w*.5,y0,y1],[w,y0,y1]],black,mat,.018,{n:ctx.hi?20:8,across:4,r0:round,r1:round});};
 const bumper=(ctx,surf,w,y,c=silver,m=CHROME)=>ctx.blob(surf,[[-w,y-.034,y+.034],[0,y-.04,y+.04],[w,y-.035,y+.035]],c,m,.028,{n:ctx.hi?24:7,across:3,r0:.018,r1:.018});
 const tail=(ctx,w,y)=>ctx.twin(()=>rect(ctx,ctx.stern,w*.70,y,.38,.077,red,LIGHT,.025));
 const deck=ctx=>(x,d,l)=>ctx.bonnet(d,x,l);
 const blade=(ctx,d,y,x1,chord,painted=false)=>ctx.g.wing({x0:-x1,x1,z:ctx.dz(d),y,chord,aoa:.06,th:.09,camber:.01,steps:ctx.hi?5:2,c:painted?ctx.paint:black,m:painted?ctx.PAINT:CARBON});
 return {
 'nft-jcx87'(ctx){const {g,hi,far,prow,stern,side,dz,paint,PAINT,twin,blob,line}=ctx,d=deck(ctx);
 grille(ctx,.56,.367,.484);bumper(ctx,prow,.70,.54,dark,gloss);bumper(ctx,stern,.72,.49,dark,gloss);
 twin(()=>{blob(d,[[.48,.10,.30],[.57,.10,.34],[.66,.17,.40]],dark,gloss,.02,{n:hi?12:6,across:3,r0:.04,r1:.03});const p=d(.56,.22,.018);shop(ctx).lamp([p[0],p[1],p[2]-dz(0)],[.16,.86,-.68],.102,{c:ice,m:LENS,out:.023,bucket:.022});
 // Black riveted bolt-on fender arches at the edge of each tire.
 for(const [z,r] of ctx.axles){const p=range(hi?24:8,t=>{const a=t*Math.PI;return [z-(r+.052)*Math.cos(a),r+(r+.052)*Math.sin(a)];});line(side,p,.048,dark,gloss,.032);if(hi)for(let t=1;t<8;t++){const a=t*Math.PI/8,q=[z-(r+.068)*Math.cos(a),r+(r+.068)*Math.sin(a)];disc(ctx,side,q[0],q[1],.007,silver,METAL,.059);}}
 rect(ctx,stern,.52,.669,.38,.10,red,LIGHT,.025);if(!far){seam(ctx,[[1.80,.864],[1.72,.43],[2.55,.43],[2.68,.85]]);line(side,[[2.45,.76],[2.59,.76]],.018,silver,CHROME,.018);}
 });blade(ctx,3.92,.96,.72,.225,false);
 },
 'nft-jcx83'(ctx){const {g,hi,far,prow,stern,side,bonnet,dz,twin,blob,line,paint,PAINT}=ctx;
 grille(ctx,.76,.53,.68);bumper(ctx,prow,.82,.32,dark,mat);bumper(ctx,stern,.82,.32,dark,mat);
 twin(()=>{rect(ctx,prow,.62,.606,.20,.115,ice,LENS,.035);rect(ctx,prow,.61,.45,.13,.055,amber,LIGHT,.026);rect(ctx,stern,.61,.65,.34,.12,red,LIGHT,.023);
 if(hi){for(let i=0;i<5;i++)line(bonnet,[[.93+i*.055,.55],[.96+i*.055,.73]],.014,dark,mat,.012);for(let j=0;j<4;j++)line(prow,[[.02,.55+j*.03],[.40,.55+j*.03]],.007,silver,METAL,.023);seam(ctx,[[1.42,.919],[1.43,.33],[2.42,.33],[2.48,.939]]);line(side,[[2.25,.773],[2.4,.773]],.016,dark,gloss,.015);}
 });blade(ctx,3.87,1.04,.815,.25,true);
 if(!far){const on=(t,u,l=0)=>{const p=ctx.screen(0,t,Math.abs(u));return [Math.sign(u||1)*p[0],p[1]+l,p[2]-l*.60];};grid(g,range(hi?4:2,t=>range(hi?16:8,u=>on(mix(.745,.94,t),mix(-.92,.92,u),.010))),black,gloss);if(hi)letters(g,(x,y,l)=>on(.844+y,-x,.012+l),'HWNFTG',0,0,1.12,.112,ice,mat,{pen:.23,gap:1.25});}
 },
 'nft-jcx84'(ctx){const {g,hi,far,prow,stern,side,bonnet,dz,twin,blob,line}=ctx;
 grille(ctx,.83,.478,.66);bumper(ctx,prow,.87,.405);bumper(ctx,stern,.87,.49);
 line(prow,[[-.82,.664],[0,.664],[.82,.664]],.008,silver,CHROME,.024);line(prow,[[-.82,.478],[0,.478],[.82,.478]],.008,silver,CHROME,.024);
 if(hi)for(let j=0;j<5;j++){const y=.49+j*.038;line(prow,[[-.55,y],[.55,y]],.006,silver,METAL,.025);}
 twin(()=>{disc(ctx,prow,.668,.570,.096,silver,CHROME,.023);disc(ctx,prow,.668,.570,.079,ice,LENS,.029);disc(ctx,prow,.668,.570,.039,ice,LENS,.031);rect(ctx,prow,.38,.31,.115,.055,amber,LENS,.026);
 for(let i=0;i<3;i++)rect(ctx,stern,.33+i*.17,.66,.135,.065,red,LIGHT,.027);
 if(!far){seam(ctx,[[1.60,.878],[1.61,.31],[2.78,.31],[2.84,.876]]);line(side,[[2.60,.75],[2.76,.75]],.016,silver,CHROME,.014);line(side,[[1.27,.24],[3.05,.24]],.012,silver,CHROME,.013);line(bonnet,[[.12,.67],[1.37,.7]],.006,dark,mat,.009);for(let j=0;j<3;j++)line(side,[[2.94+j*.06,.37],[2.96+j*.06,.53]],.009,silver,METAL,.014);}
 });blade(ctx,4.49,.94,.832,.20,true);
 },
 'nft-jcx85'(ctx){const {g,hi,far,prow,stern,side,bonnet,dz,twin,blob,line}=ctx,{box}=shop(ctx);
 grille(ctx,.83,.42,.625);bumper(ctx,prow,.86,.34,silver,CHROME);bumper(ctx,stern,.85,.36,dark,gloss);
 twin(()=>{for(let j=0;j<2;j++){disc(ctx,prow,.60+j*.15,.53,.066,ice,LENS,.026);disc(ctx,prow,.60+j*.15,.53,.043,ice,LENS,.031);}rect(ctx,stern,.70,.64,.27,.105,red,LIGHT,.026);
 if(!far){seam(ctx,[[1.62,.82],[1.68,.28],[2.79,.28],[2.83,.855]]);line(side,[[2.56,.77],[2.72,.77]],.013,silver,METAL,.018);
 // Side-exit metallic exhaust headers; short and tucked underneath the drag body.
 for(let j=0;j<4;j++)g.lathe([.82,.25,dz(1.50+j*.065)],[[.027,-.035],[.027,.02],[.022,.02]],{axis:'x',segs:hi?8:5,c:silver,m:METAL});}
 });
 // Low scoop and molded rear lip match the physical closed-shell funny car.
 const rows=[[.64,.16,.78,.85],[.72,.28,.78,.92],[.92,.32,.78,.95],[1.11,.29,.81,.92],[1.26,.16,.82,.87]];
 g.loft(rows.map(([d,w,b,t])=>({z:dz(d),x:0,w,bot:b,top:t,e:3.1})),{seg:hi?12:6,sub:1,c:dark,m:gloss});if(hi)rect(ctx,(x,y,l)=>[x,y,dz(.69-l)],0,.855,.22,.06,silver,METAL,.012);
 blade(ctx,4.57,1.00,.89,.27,false);
 },
 'nft-jdj57'(ctx){const {g,hi,far,prow,stern,side,bonnet,dz,twin,blob,line,pane}=ctx;
 // Massive full-width bright grille and double round lamps, no exaggerated tail fins.
 bumper(ctx,prow,.935,.365,silver,CHROME);bumper(ctx,stern,.94,.32,silver,CHROME);grille(ctx,.91,.43,.71);
 for(let j=0;j<(hi?21:9);j++){const x=-.84+j*(1.68/((hi?21:9)-1));line(prow,[[x,.44],[x,.69]],.013,silver,CHROME,.029);}
 twin(()=>{for(const x of [.65,.81]){disc(ctx,prow,x,.57,.103,silver,CHROME,.036);disc(ctx,prow,x,.57,.083,ice,LENS,.044);}
 rect(ctx,stern,.89,.65,.065,.31,red,LIGHT,.025);
 if(!far){for(const z of [2.01,3.06,4.01])seam(ctx,[[z,.944],[z,.25]]);line(side,[[.20,.89],[5.22,.89]],.015,silver,CHROME,.015);line(side,[[1.55,.26],[3.78,.26]],.016,silver,CHROME,.017);
 for(const z of [2.86,3.20])line(side,[[z,.80],[z+.13,.80]],.017,silver,METAL,.018);
 // Cream C-pillar as independent body panels, preserving real hardtop side profile.
 grid(g,range(hi?12:5,t=>{const e=mix(3.74,4.095,t),q=ctx.rail(e);return range(hi?6:3,u=>{const y=mix(.964,q[1]-.006,u),p=pane(e,y);return [p[0]+.006,y,p[2]];});}),lin('#e9d4aa'),gloss);}
 }); 
 },
 'nft-hxn08'(ctx){const {g,hi,far,prow,stern,side,bonnet,dz,twin,blob,line,paint,PAINT}=ctx,d=deck(ctx);
 grille(ctx,.66,.18,.345,.04);bumper(ctx,prow,.80,.13,black,CARBON);
 twin(()=>{blob(d,[[.52,.22,.46],[.65,.26,.66],[.77,.40,.82],[.86,.49,.70]],black,gloss,.015,{n:hi?16:6,across:4,r0:.025,r1:.04});
 line(d,[[.54,.30],[.66,.42],[.74,.62],[.81,.65]],.014,ice,LENS,.030);if(hi)disc(ctx,d,.71,.46,.04,ice,LENS,.035);
 blob(side,[[1.59,.48,.72],[1.95,.44,.75],[2.55,.38,.80],[2.85,.40,.81]],black,mat,.019,{n:hi?22:8,across:4,r0:.025,r1:.025});
 if(!far){seam(ctx,[[1.25,.75],[1.41,.35],[2.55,.26],[2.89,.73]]);line(side,[[2.24,.70],[2.42,.70]],.016,dark,gloss,.014);}
 line(stern,[[.38,.55],[.63,.61],[.82,.59]],.019,red,LIGHT,.027);
 for(const x of [.29,.43])g.lathe([x,.56,dz(4.53)],[[.052,-.08],[.052,0],[.041,0],[.041,-.04]],{axis:'z',segs:hi?12:6,c:silver,m:METAL});
 grid(g,[[[.18,.09,dz(4.30)],[.20,.11,dz(4.54)]],[[.18,.23,dz(4.31)],[.20,.27,dz(4.53)]]],black,CARBON);
 });blade(ctx,4.25,.80,.77,.24,true);
 }
 };
}
export const pack={shapes,wheels,features,openers:()=>({})};
