// 2022 physical ID editions: five individually sculpted castings and the exact
// unwinged Aventador LP700-4 body family. No digital-only vehicle or donor paint.
import {pack as av} from './roadnft-s7.js?v=1';
import {clubTools} from './roadclub.js?v=5';
import {idHardware,id5WheelRecipe} from './roadid-tools.js?v=1';
import {parts26} from './road26f.js?v=3';
import {STRIDE,lin} from './mesh.js?v=5';
import {BRR,broncoR,UMG,unimog} from './roadtruck.js?v=1';
const u=t=>Math.max(0,Math.min(1,t)),s=t=>u(t)**2*(3-2*u(t)),bump=(x,w)=>Math.exp(-((x/w)**2)),mix=(a,b,t)=>a+(b-a)*t;
const base={ownDoors:true,fan:24,fairing:.075,crisp:.010,clearance:.032,shoulder:[.08,.066],flare:[.016,.57,.68],sill:.14,cuts:[[0,.04,.095,.16,.23,.32,.40,.49,.58,.67,.76,.84,.91,1],[0,.08,.16,.28,.42,.56,.72,.90,1]]};
const truck={...base,fairing:.043,crisp:.007,clearance:.045,sill:.43,flare:[.012,.45,.62],sidewall:[.007,.007],shoulder:[.045,.035],well:.65};
export const shapes={
 // Bull Whip: open tubular cockpit below a broad inverted airfoil roof;
 // four distinct flat squared fenders and a comb of rear engine vents.
 'id-hbg30':{...truck,front:.73,length:4.28,eye:.28,sill:.30,fairing:.025,crisp:.004,shoulder:[.030,.026],body:[[0,.49,.53,.73],[.11,.58,.70,.90],[.32,.72,.83,.97],[.54,.78,.89,1.00],[.73,.80,.91,1.01],[1.05,.81,.91,.98],[1.32,.79,.82,.86],[1.60,.76,.78,.75],[1.87,.74,.77,.75],[2.16,.74,.77,.76],[2.45,.77,.80,.79],[2.71,.84,.87,.91],[2.97,.89,.94,.99],[3.40,.89,.94,1.01],[3.67,.83,.89,.99],[4.02,.75,.81,.94],[4.28,.68,.72,.83]],nose:[[.27,.060],[.45,.024],[.63,0],[.72,.03]],tail:[[.28,.09],[.46,.025],[.70,0]],sweep:[.08,.08],
 cabin:{open:{foot:[1.35,.45],top:[1.59,.42,1.27],bow:.02,plain:true},a:1.35,b:1.59,c:2.59,d:2.79,base:.50,roof:.46,door:2.36,quarter:2.50},seat:2.10,lid:{open:.42,start:1.45,end:2.74,half:()=>.55,c:'#62251d',m:[.65,0,.12]},trimming:['#b82920','#c44329'],sideWidth(d,y,{w,t}){return w-.02*t*t-.11*bump(d-2.13,.60)*bump(y-.55,.20);},floor:()=>.31,hem:(d,o)=>Math.max(o,.30)},
 'id-hbg31':UMG,
 'id-hbg32':BRR,
 'id-hbg33':{...av.shapes['nft-hww89'],trimming:['#141518','#202226'],cabin:{...av.shapes['nft-hww89'].cabin,frit:.88}},
 // Second-generation Roadster (2017 concept): much longer glasshouse than the
 // original Lotus-derived model, continuous glass roof, short rear deck.
 'id-hbg34':{...base,front:.70,length:4.55,eye:.18,shoulder:[.086,.062],sill:.125,body:[[0,.44,.49,.80],[.14,.49,.58,.90],[.36,.55,.69,.96],[.66,.62,.77,.99],[.89,.66,.80,.995],[1.19,.71,.79,.974],[1.53,.75,.77,.940],[1.92,.77,.78,.925],[2.24,.78,.80,.928],[2.57,.80,.82,.94],[2.94,.82,.85,.966],[3.32,.84,.90,.991],[3.67,.84,.89,.995],[4.04,.81,.85,.967],[4.35,.75,.80,.919],[4.55,.72,.76,.873]],nose:[[.13,.06],[.23,.027],[.38,0],[.48,.02]],tail:[[.14,.11],[.28,.04],[.48,0],[.72,.02]],sweep:[.17,.14],
 roof:[[1.25,.77],[1.45,.91],[1.67,1.055],[1.88,1.166],[2.13,1.23],[2.43,1.245],[2.74,1.22],[3.02,1.16],[3.28,1.07],[3.56,.96],[3.87,.84]],cabin:{a:1.19,b:2.07,c:2.78,d:3.94,base:.72,roof:.56,door:2.65,quarter:3.05,pillarless:true,cap:'#171a21',crown:.025,round:.077,trim:.012,margin:[.94,.84]},seat:2.16,trimming:['#161719','#242527'],sideWidth(d,y,{w,t}){return w-.032*t*t-.052*bump(d-2.23,.66)*bump(y-.45,.19);},bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.016*bump(x-.52,.17)*bump(d-.74,.51);}},
 // Battista: lower, broader front and white sculpted sail-like fenders,
 // black teardrop canopy, recessed door channel feeding prominent rear haunch.
 'id-hbg35':{...base,front:.86,length:4.74,eye:.18,shoulder:[.12,.084],sill:.11,body:[[0,.40,.46,.80],[.12,.46,.56,.90],[.36,.50,.67,.95],[.66,.55,.77,.99],[.90,.61,.83,1.006],[1.26,.69,.82,.99],[1.62,.73,.79,.95],[1.98,.75,.78,.922],[2.31,.76,.79,.913],[2.67,.79,.84,.941],[3.03,.85,.91,.975],[3.42,.90,.98,1.005],[3.81,.89,.97,1.005],[4.15,.86,.91,.98],[4.47,.81,.85,.94],[4.74,.75,.80,.88]],nose:[[.12,.065],[.21,.026],[.39,0],[.46,.021]],tail:[[.13,.15],[.28,.05],[.49,.012],[.76,0]],sweep:[.23,.15],
 roof:[[1.31,.78],[1.53,.91],[1.74,1.045],[1.97,1.132],[2.19,1.177],[2.46,1.184],[2.73,1.155],[2.97,1.09],[3.25,1.00],[3.59,.92],[3.80,.85]],cabin:{a:1.22,b:2.00,c:2.73,d:3.85,base:.70,roof:.53,door:2.67,quarter:2.95,pillarless:true,cap:'#16191d',crown:.023,round:.082,trim:.011,margin:[.94,.80]},seat:2.18,trimming:['#17181a','#2c2e31'],
 sideWidth(d,y,{w,t}){return w-.036*t*t-.105*bump(d-2.68,.62)*bump(y-.44,.18)+.020*bump(d-3.77,.53)*bump(y-.84,.10);},bonnet(d,x,{yc,yh,f}){return mix(yc,yh,s((x-.25)/.56))-.012*bump(x-.48,.135)*bump(d-.63,.45);}}
};
export const wheels=Object.fromEntries(Object.keys(shapes).map(k=>[k,id5WheelRecipe()]));
for(const k of ['id-hbg30','id-hbg31','id-hbg32'])wheels[k]={...id5WheelRecipe(),knob:true};
const configs=[
 {face:'#c9a04b',metal:true,rimColor:'#c89e4a',band:'#e6c955',series:'BAJA BLAZERS'},
 {face:'#303235',rimColor:'#d8b653',band:'#bf312b',series:'BAJA BLAZERS'},
 {face:'#303236',rimColor:'#b92d30',band:'#3262a0',bandSegments:8,series:'HW HOT TRUCKS'},
 {face:'#41444a',metal:true,rimColor:'#232527',band:'#e8e8e4',series:'SCREEN TIME'},
 {face:'#393b41',metal:true,rimColor:'#191b20',band:'#bb282d',series:'MOVING FORWARD'},
 {face:'#393c40',metal:true,rimColor:'#181a1e',band:'#e5e5e3',bandSegments:10,series:'MOVING FORWARD'}
];
export function features(kit){
 const {C,CHROME,LENS,LIGHT,METAL,CARBON,RUBBER,grid,range,steel,red,tyre}=kit,{shop}=clubTools(kit),{block}=parts26(kit),hw=idHardware(kit),fa=av.features(kit);
 const ink=lin('#111315'),silver=lin('#d0d3d1'),white=lin('#e7e9e8'),blue=lin('#2469b0'),r=lin('#b32d2b'),satin=C(.39,.04,.25),gloss=C(.18,.05,.80);
 const tintGlass=(ctx,hex)=>{const c=lin(hex),v=ctx.g.v;for(let k=0;k<v.length;k+=STRIDE)if(v[k+9]===5){v[k+6]=c[0];v[k+7]=c[1];v[k+8]=c[2];v[k+11]=.86;}};
 function wheelsAndBase(ctx,i){
  hw.wheelFaces(ctx,configs[i]); // Exact underside photos absent: do not invent NFC inlay location or shape.
  if(i>=3)return;
  // Actual off-road moulded tread shoulders (not extra ground contact radius).
  const {g,G,hero,close,hi}=ctx,steps=hero?24:close?18:hi?12:8;
  for(const [x,z,rad,wide,flag] of [[G.trackF/2,G.zf,G.rF,G.wF,2],[G.trackR/2,G.zr,G.rR,G.wR,1]])for(const sign of [-1,1])for(let j=0;j<steps;j++)for(const q of [-1,1]){
   const angle=(j+(q>0?.39:0))*Math.PI*2/steps,center=sign*x,n=g.n;
   const at=(l,w,h)=>[center+q*wide*.27+w,rad+(rad-.019+h)*Math.cos(angle)-l*Math.sin(angle),z+(rad-.019+h)*Math.sin(angle)+l*Math.cos(angle)];
   block(g,at,wide*.34,2*Math.PI*rad/steps*.60,.014,.78);
   for(let k=n*STRIDE;k<g.n*STRIDE;k+=STRIDE){g.v[k+13]=center;g.v[k+14]=rad;g.v[k+15]=z;g.v[k+16]=flag;}
  }
 }
 function fin(ctx,rows,c,m){const {g,dz,hi,close}=ctx;g.loft(rows.map(([d,w,bot,top,x=0])=>({z:dz(d),x,w,bot,top,e:3.3})),{seg:close?16:hi?10:6,sub:1,c,m});}
 function seats(ctx,seat,h,col){const {g,dz,hi,close}=ctx,{box}=shop(ctx),a=ctx.S.cabin.a;
  ctx.twin(()=>{box(.29,h-.15,seat,.33,.16,.35,col,C(.64,.04,.12));fin(ctx,[[seat-.03,.16,h-.19,h+.08,.29],[seat+.10,.18,h-.17,h+.15,.29],[seat+.22,.13,h-.12,h+.21,.29]],col,C(.65,.03,.12));});
  if(hi){const x=-.29,y=h+.035,z=dz(a+.65),n=g.n;g.tube(range(close?28:16,t=>{const a=t*Math.PI*2;return[x+.124*Math.cos(a),y+.124*Math.sin(a),z-.025*Math.sin(a)];}),.013,.013,{sides:6,c:ink,m:gloss,up:[0,0,1]});for(let k=n*STRIDE;k<g.n*STRIDE;k+=STRIDE){g.v[k+13]=x;g.v[k+14]=y;g.v[k+15]=z;g.v[k+16]=3;}}
 }
 function superFeatures(ctx,i){
  const {g,G,paint,PAINT,hi,close,dz,blob,line,prow,stern,side,bonnet,twin}=ctx,{box,rod}=shop(ctx),tesla=i===4,deck=(x,d,l)=>bonnet(d,x,l);
  twin(()=>{
   // Smooth grille-less electric nose: high slender lamp slots, separate
   // lower cooling inlet. Battista has sculpted white fenders and tapering black intake.
   blob(prow,tesla?[[.18,.20,.27],[.50,.20,.28],[.78,.25,.29]]:[[.16,.20,.33],[.45,.21,.34],[.73,.28,.38],[.83,.30,.36]],ink,satin,.013,{n:hi?14:7,r0:.012,r1:.016});
   blob(deck,tesla?[[.56,.12,.22],[.68,.20,.34],[.79,.32,.46],[.88,.43,.51]]:[[.52,.12,.25],[.65,.21,.38],[.78,.32,.49],[.87,.46,.55]],ink,gloss,.012,{n:hi?14:6,r0:.008,r1:.012});
   line(deck,tesla?[[.58,.16],[.73,.28],[.86,.45]]:[[.55,.18],[.65,.26],[.78,.40],[.85,.46]],.017,white,LENS,.009);
   if(hi)for(let j=0;j<3;j++)line(deck,[[.67+j*.052,.26+j*.063],[.67+j*.052,.30+j*.063]],.013,silver,LENS,.012);
   line(prow,[[.03,.13],[.71,.15],[.87,.19]],.036,ink,satin,.015);
   line(side,[[1.51,.75],[1.63,.32],[2.55,.31],[2.77,.80]],.008,ink,satin,.012);
   if(tesla){line(side,[[1.43,.66],[1.62,.67]],.023,ink,gloss,.019);line(side,[[2.35,.77],[2.49,.77]],.017,ink,satin,.010);}
   else{blob(side,[[2.38,.34,.43],[2.62,.33,.54],[2.96,.50,.73],[3.15,.68,.79]],ink,satin,.013,{n:hi?15:7,r0:.009,r1:.016});line(side,[[1.76,.43],[2.53,.36],[2.86,.47],[3.12,.80]],.009,ink,satin,.009);}
   line(stern,tesla?[[.27,.70],[.48,.74],[.74,.73],[.83,.70]]:[[.28,.72],[.52,.77],[.69,.76],[.86,.70]],.035,red,LIGHT,.025);
   if(!tesla){line(stern,[[.29,.65],[.55,.66],[.76,.64]],.024,red,LIGHT,.021);for(let j=1;j<3;j++)box(.31*j,.22,G.L-.07,.034,.17,.20,ink,satin);}
   blob(stern,[[.19,.28,.38],[.71,.28,.40]],ink,satin,.015,{r0:.01,r1:.015});
  });
  if(!tesla){box(0,.23,G.L-.065,.035,.18,.20,ink,satin);fin(ctx,[[.015,.76,.10,.15],[.11,.89,.11,.16],[.29,.94,.11,.17]],ink,satin);}
 }
 return {
 'id-hbg30'(ctx){const {g,G,paint,PAINT,hi,close,dz,twin,blob,line,prow,stern,side}=ctx,{box,rod}=shop(ctx);
  twin(()=>{blob(prow,[[0,.34,.57],[.68,.35,.57],[.82,.39,.56]],ink,satin,.016,{r0:0,r1:.02});line(prow,[[.12,.55],[.65,.55],[.80,.57]],.023,r,gloss,.021);for(let j=0;j<2;j++)line(prow,[[.25+j*.27,.60],[.38+j*.27,.60]],.038,white,LENS,.016);line(stern,[[.44,.66],[.81,.66]],.045,red,LIGHT,.018);box(.79,.34,2.19,.19,.12,1.51,paint,PAINT);blob(side,[[1.47,.44,.66],[1.65,.43,.73],[2.24,.43,.75],[2.57,.47,.71]],r,gloss,.013,{n:hi?15:7,r0:.008,r1:.016,rim:[.034,ink,satin,.010]});for(const d of [ctx.S.front,ctx.S.front+G.WB]){const archTop=[[d-.49,.55],[d-.44,.79],[d-.31,.94],[d+.28,.94],[d+.44,.80],[d+.48,.55]];line(side,archTop,.045,paint,PAINT,.025);}
   // Structural oblique A-pillar plus X-shaped open frame. Roof wing has short upturned edges.
   rod([[.53,.76,1.41],[.52,1.23,1.65],[.60,1.43,1.95]],.063,paint,PAINT);
   rod([[.61,.79,2.63],[.57,1.32,2.74],[.52,1.42,2.59]],.055,paint,PAINT);
   rod([[.72,.47,1.62],[.76,.77,2.39]],.045,paint,PAINT);
   fin(ctx,[[1.46,.07,1.39,1.48,.65],[1.74,.10,1.42,1.53,.67],[2.11,.10,1.41,1.53,.68],[2.48,.08,1.40,1.51,.67],[2.72,.05,1.39,1.48,.65]],paint,PAINT);
   for(let j=0;j<4;j++)box(.56,.89+j*.005,3.46+j*.15,.42,.10,.085,paint,PAINT);
  });
  const lime=lin('#f2cc37');
  twin(()=>{
   blob(stern,[[0,.37,.573],[.463,.39,.546],[.658,.443,.534]],ink,kit.grille,.009,{n:9,across:3,r0:0,r1:.026});
   line(stern,[[0,.294],[.452,.306],[.697,.356]],.043,ink,satin,.013);
   fin(ctx,[[2.107,.261,.944,1.106,.29],[2.166,.336,.94,1.176,.29],[2.257,.305,.918,1.225,.29],[2.318,.254,.923,1.204,.29]],r,satin);
   if(hi){
    for(const x of [.213,.358])rod([[x,1.19,2.246],[x,1.152,2.077],[x,.974,2.026]],.019,ink,satin,6);
    rod([[.42,1.385,2.608],[.526,1.118,2.955],[.681,.879,3.292]],.035,paint,PAINT,7);
    line(side,[[1.532,.454],[2.49,.705]],.021,ink,satin,.043);
    for(const x of [.138,.278,.418])line(stern,[[x,.408],[x,.527]],.014,steel,METAL,.016);
   }
  });
  // The roof is a separate loft, so the graphic must follow its own crown.
  const roof=(x,d,l)=>[x,1.489+.047*(d-2)-.003*Math.pow(Math.abs(x)/.32,4)+l,dz(d)];
  for(const [a,b,col] of [[1.78,2.321,white],[2.346,2.464,lime]])grid(g,range(9,t=>[roof(-.302+t*.604,a,0),roof(-.302+t*.604,b,0)]),col,gloss,true);
  if(hi)clubTools(kit).letters(g,(u,v,l)=>roof(-u,2.054+v,l),'94',0,0,.419,.316,ink,satin,{pen:.22,lift:.007});
  // Distinct wing-shaped roof plate, broad centre with lifted front/back edges.
  fin(ctx,[[1.44,1.24,1.40,1.47],[1.64,1.33,1.39,1.45],[1.90,1.35,1.42,1.475],[2.31,1.35,1.40,1.486],[2.61,1.32,1.41,1.50],[2.75,1.21,1.43,1.52]],paint,PAINT);seats(ctx,2.10,1.02,r);wheelsAndBase(ctx,0);},
 'id-hbg31'(ctx){unimog(ctx,kit);if(ctx.hi)wheelsAndBase(ctx,1);},
 'id-hbg32'(ctx){broncoR(ctx,kit);if(ctx.hi)wheelsAndBase(ctx,2);},
 'id-hbg33'(ctx){fa['nft-hww89'](ctx);
  const {twin,line,side,nose,close,paint,PAINT}=ctx,{rod,box}=shop(ctx);
  twin(()=>{
   line(nose,[[.487,.432],[.581,.46],[.676,.507],[.782,.602]],.012,white,LENS,.032);
   if(!close)return;
   rod([[.801,.738,1.464],[.893,.773,1.543],[.964,.802,1.586]],.018,ink,CARBON,6);
   fin(ctx,[[1.492,.049,.793,.819,.986],[1.546,.144,.779,.859,.997],[1.653,.145,.781,.849,1.008],[1.672,.121,.786,.835,1.007]],paint,PAINT,8);
   box(1.005,.812,1.674,.11,.038,.007,steel,METAL);
   line(side,[[2.571,.362],[2.812,.458],[3.098,.655]],.012,lin('#44464a'),CARBON,.023);
   for(const x of [.309,.522,.707])fin(ctx,[[4.401,.014,.161,.229,x],[4.56,.018,.107,.27,x],[4.698,.015,.144,.241,x]],ink,CARBON,6);
  });
  wheelsAndBase(ctx,3);},
 'id-hbg34'(ctx){superFeatures(ctx,4);
   // Actual second-generation toy has one transparent panoramic roof, not
   // a painted cap. Convert precisely the roof panel material, not adjacent
   // painted body triangles; all roof triangles retain one uniform K.GLASS.
   const v=ctx.g.v,c=lin('#15202d');for(let k=0;k<v.length;k+=STRIDE)if(v[k+9]===7&&Math.abs(v[k+10]-.40)<1e-5&&Math.abs(v[k+11]-.10)<1e-5&&Math.abs(v[k+12]-.45)<1e-5){v[k+6]=c[0];v[k+7]=c[1];v[k+8]=c[2];v[k+9]=5;v[k+10]=.12;v[k+11]=.25;v[k+12]=.85;}
   const {twin,bonnet,side,stern,prow,blob,line,hi,close}=ctx,deck=(x,d,l)=>bonnet(d,x,l);
   twin(()=>{
    line(deck,[[.584,.183],[.683,.257],[.78,.357],[.851,.461]],.021,white,LENS,.029);
    blob(stern,[[.204,.612,.693],[.528,.619,.718],[.802,.638,.694]],ink,gloss,.012,{n:14,across:3,r0:.013,r1:.019});
    line(stern,[[.241,.656],[.467,.677],[.721,.68],[.789,.663]],.017,r,LIGHT,.024);
    blob(stern,[[0,.163,.318],[.46,.157,.312],[.743,.223,.377],[.814,.304,.414]],ink,CARBON,.012,{n:14,across:4,r0:0,r1:.022});
    fin(ctx,[[1.191,.086,.154,.192,.881],[1.517,.128,.108,.185,.883],[2.653,.126,.121,.174,.864],[2.935,.11,.127,.249,.901],[3.062,.056,.164,.268,.923]],ink,CARBON,8);
    if(hi){
     line(side,[[1.52,.316],[2.575,.285],[2.89,.393]],.011,ctx.paint,ctx.PAINT,.021);
     line(prow,[[0,.155],[.503,.16],[.779,.211]],.018,ink,CARBON,.021);
     for(const x of [.187,.39,.605])line(stern,[[x,.18],[x,.288]],.016,lin('#343539'),satin,.022);
    }
   });
   wheelsAndBase(ctx,4);},
 'id-hbg35'(ctx){superFeatures(ctx,5);
  const {hi,close,paint,PAINT,twin,side,bonnet,line,blob,stern}=ctx,deck=(x,d,l)=>bonnet(d,x,l);
  const {rod,box}=shop(ctx);
  twin(()=>{
   line(deck,[[0,.093],[.315,.119],[.56,.213],[.706,.347],[.828,.465]],.026,ink,gloss,.024);
   line(deck,[[0,.094],[.315,.12],[.56,.214],[.706,.348],[.828,.466]],.011,white,LENS,.032);
   blob(stern,[[0,.17,.427],[.403,.162,.447],[.697,.193,.446],[.842,.329,.389]],ink,CARBON,.014,{n:12,across:4,r0:0,r1:.024});
   blob(stern,[[.284,.628,.722],[.489,.621,.781],[.687,.607,.761],[.824,.629,.698]],ink,gloss,.011,{n:12,across:3,r0:.016,r1:.022});
   fin(ctx,[[1.318,.082,.166,.214,.911],[1.645,.125,.112,.188,.892],[2.445,.124,.109,.195,.874],[2.861,.104,.146,.316,.906],[3.011,.055,.227,.364,.918]],ink,CARBON,8);
   if(hi){
    line(side,[[2.374,.323],[2.682,.356],[2.976,.571]],.014,steel,METAL,.021);
    rod([[.746,.788,1.494],[.858,.853,1.562],[.978,.862,1.601]],.019,ink,CARBON,7);
    fin(ctx,[[1.504,.051,.859,.898,.976],[1.579,.171,.84,.921,.992],[1.682,.143,.84,.908,1.011],[1.699,.101,.851,.893,1.012]],paint,PAINT,8);
    box(1.011,.873,1.701,.097,.036,.008,steel,METAL);
   }
  });
  wheelsAndBase(ctx,5);}
 };
}
export const pack={shapes,wheels,features,openers:()=>({})};
