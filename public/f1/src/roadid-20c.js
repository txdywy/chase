// Physical Hot Wheels id 2020: exact old molds keep the individually-authored mechanical
// surfaces; their new finishes, trim and wheel overlays are separate. New castings are sculpted.
import {pack as p19c} from './roadid-19c.js?v=2';
import {pack as p19d} from './roadid-19d.js?v=1';
import {pack as p19e} from './roadid-19e.js?v=1';
import {pack as p19f} from './roadid-19f.js?v=3';
import {pack as pZ} from './roadnft-s8.js?v=4';
import {clubTools} from './roadclub.js?v=5';
import {idHardware,id5WheelRecipe} from './roadid-tools.js?v=1';
import {STRIDE,lin} from './mesh.js?v=5';
const clamp=t=>Math.max(0,Math.min(1,t)),s=t=>clamp(t)**2*(3-2*clamp(t)),bump=(x,w)=>Math.exp(-((x/w)**2)),mix=(a,b,t)=>a+(b-a)*t;
const base={ownDoors:true,fan:24,fairing:.085,crisp:.010,clearance:.032,shoulder:[.08,.06],flare:[.015,.56,.68],sill:.14,cuts:[[0,.045,.105,.17,.24,.32,.40,.49,.58,.67,.76,.84,.91,1],[0,.08,.16,.28,.42,.56,.72,.90,1]]};
const same=(p,k,more={})=>({...p.shapes[k],...more});
export const shapes={
 'id-gml25':same(p19e,'id-fxb47',{trimming:['#38393a','#29292a']}),
 'id-gml27':same(p19d,'id-fxb38',{trimming:['#171b1d','#28467c'],cabin:{...p19d.shapes['id-fxb38'].cabin,paint:'#1a3792',frit:.82}}),
 'id-gml39':same(p19c,'id-fxb21',{trimming:['#1a1a1b','#3d3e3e']}),
 'id-gvy30':same(p19e,'id-fxb43',{trimming:['#e48332','#cc6d27']}),
 'id-gwt05':same(p19f,'id-fxb50',{trimming:['#ac8a30','#e0b24c']}),
 // RS200 short rally car, big round arches with a compact upright cabin, intake and tall rear deck wing.
 'id-hbf88':{...base,front:.78,length:4.06,eye:.19,shoulder:[.10,.066],sill:.16,body:[[0,.56,.61,.78],[.10,.59,.66,.85],[.35,.67,.75,.90],[.78,.74,.83,.935],[1.10,.77,.83,.91],[1.46,.80,.82,.87],[1.79,.805,.83,.86],[2.26,.82,.84,.87],[2.72,.84,.89,.90],[3.04,.86,.93,.94],[3.33,.87,.93,.93],[3.62,.85,.89,.91],[3.89,.81,.83,.87],[4.06,.77,.80,.84]],nose:[[.16,.09],[.23,.05],[.37,.015],[.50,0],[.62,.024]],tail:[[.17,.07],[.34,.025],[.52,0],[.80,.018]],sweep:[.14,.09],roof:[[1.19,.83],[1.39,.975],[1.60,1.14],[1.79,1.275],[1.97,1.314],[2.20,1.32],[2.45,1.31],[2.67,1.26],[2.95,1.14],[3.21,.98],[3.45,.87]],cabin:{a:1.10,b:1.87,c:2.46,d:3.48,base:.69,roof:.56,door:2.39,quarter:2.72,crown:.026,round:.049,trim:.018,margin:[.91,.80]},seat:2.13,trimming:['#222227','#323133'],
 sideWidth(d,y,{w,t}){return w-.028*t*t-.050*bump(d-2.13,.56)*bump(y-.48,.17)+.012*bump(d-3.33,.38)*bump(y-.75,.1);},
 shoulderAt:d=>[.072+.045*bump(d-.78,.53)+.055*bump(d-3.33,.52),.052+.039*bump(d-.78,.5)+.041*bump(d-3.33,.5)]},
 'id-hbf89':same(pZ,'nft-jcx87',{front:.79,trimming:['#1b1c20','#393839']}),
 // Track Manga: low open silhouette, exposed red two-seat cockpit, raised angular chin spoiler and kick-up tail.
 'id-hbf90':{...base,front:.85,length:4.40,eye:.23,sill:.13,shoulder:[.055,.045],crisp:.007,body:[[0,.42,.48,.84],[.11,.48,.51,.89],[.37,.52,.59,.915],[.85,.60,.68,.93],[1.21,.64,.70,.92],[1.56,.68,.73,.89],[1.88,.70,.77,.875],[2.22,.72,.77,.87],[2.60,.75,.80,.88],[2.92,.78,.84,.89],[3.25,.84,.89,.91],[3.46,.88,.90,.935],[3.77,.87,.89,.926],[4.08,.83,.85,.91],[4.40,.74,.76,.875]],nose:[[.12,.07],[.20,.022],[.35,0],[.47,.015]],tail:[[.13,.11],[.26,.05],[.50,0],[.76,.02]],sweep:[.15,.09],cabin:{open:{foot:[1.56,.58],top:[1.99,.47,1.105],bow:.03,plain:true},a:1.56,b:1.99,c:2.78,d:3.37,base:.61,roof:.52,door:2.78,quarter:3.04},seat:2.37,lid:{open:.35,start:1.92,end:3.12,half:()=>.58,c:'#bd3d2c',m:[.67,0,.16]},trimming:['#d23126','#cc3023'],sideWidth(d,y,{w,t}){return w-.030*t*t-.048*bump(d-2.12,.64)*bump(y-.42,.14);}},
 // Centenario roadster: extremely low faceted nose and massive front splitter; mid-engine wedge, no roof;
 // pronounced rear vent ducts and the five vertical rear diffuser fins.
 'id-hbf91':{...base,front:.94,length:4.93,eye:.18,fairing:.032,crisp:.005,shoulder:[.060,.048],sill:.115,body:[[0,.34,.40,.78],[.12,.40,.48,.93],[.34,.48,.58,.98],[.75,.59,.74,1.02],[1.04,.67,.80,1.03],[1.40,.72,.79,.98],[1.78,.75,.78,.95],[2.17,.77,.80,.92],[2.57,.79,.82,.93],[2.95,.83,.89,.96],[3.26,.88,.96,1.01],[3.57,.91,.97,1.03],[3.88,.91,.98,1.03],[4.27,.87,.92,1.01],[4.58,.83,.87,.98],[4.80,.78,.81,.94],[4.93,.75,.78,.91]],nose:[[.11,.055],[.17,.021],[.29,0],[.39,.04]],tail:[[.12,.16],[.24,.10],[.44,.04],[.64,0],[.78,.01]],sweep:[.28,.12],cabin:{open:{foot:[1.50,.69],top:[2.06,.54,1.12],bow:.09,plain:true},a:1.50,b:2.06,c:2.83,d:3.40,base:.70,roof:.53,door:2.80,quarter:3.1},seat:2.31,lid:{open:.35,start:1.99,end:3.02,half:()=>.62,c:'#1c1d1d',m:[.67,0,.16]},trimming:['#111315','#242527'],
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.032*bump(x-.55,.14)*bump(d-.65,.48)-.024*bump(x-.26,.15)*bump(d-.85,.47);},
 sideWidth(d,y,{w,t}){return w-.028*t*t-.138*bump(d-2.74,.63)*bump(y-.40,.19)+.015*bump(d-3.83,.55)*bump(y-.82,.095);}},
 // Porsche 918, round shoulder caps, central low bonnet, tapered rear desk, two high exhaust outlets.
 'id-hbg09':{...base,front:.88,length:4.69,eye:.19,shoulder:[.122,.084],sill:.125,body:[[0,.44,.48,.81],[.15,.49,.58,.91],[.37,.54,.69,.96],[.68,.60,.78,.98],[.95,.64,.82,.99],[1.25,.69,.81,.97],[1.60,.74,.78,.92],[1.97,.77,.80,.90],[2.32,.78,.82,.91],[2.68,.81,.86,.94],[3.03,.86,.91,.97],[3.35,.89,.98,.99],[3.68,.90,.96,.99],[3.97,.88,.92,.97],[4.29,.82,.85,.95],[4.53,.77,.80,.90],[4.69,.74,.77,.86]],nose:[[.14,.10],[.23,.042],[.37,.013],[.45,0]],tail:[[.13,.12],[.28,.045],[.48,.013],[.75,0]],sweep:[.15,.13],cabin:{open:{foot:[1.43,.66],top:[2.0,.53,1.158],bow:.11,plain:true},a:1.43,b:2.0,c:2.83,d:3.34,base:.69,roof:.53,door:2.73,quarter:2.91},seat:2.30,lid:{open:.35,start:1.91,end:3.11,half:()=>.62,c:'#16191b',m:[.67,0,.16]},trimming:['#141517','#282a2c'],
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,s((x-.22)/.57))-.022*bump(x-.46,.15)*bump(d-.78,.49);},
 sideWidth(d,y,{w,t}){return w-.035*t*t-.075*bump(d-2.77,.50)*bump(y-.40,.19)+.017*bump(d-3.63,.52)*bump(y-.86,.11);}},
};
export const wheels=Object.fromEntries(Object.keys(shapes).map(k=>[k,id5WheelRecipe()]));
const configs=[
 {face:'#141618',rimColor:'#c8cbcc',band:'#cc302b',series:'NIGHTBURNERZ'},
 {face:'#121416',rimColor:'#d7d9df',band:'#3673c4',series:'SPEED RIGS'},
 {face:'#d8d8d4',metal:true,band:'#cd2e2a',series:'ROD SQUAD'},
 {face:'#be9842',metal:true,band:'#306db2',series:'SCOOB!'},
 {face:'#13171a',rimColor:'#dfbb56',band:'#ecece6'},
 {face:'#161819',rimColor:'#d1d3d4',band:'#edeeec',bandSegments:8,series:'HW DAREDEVILS'},
 {face:'#17191b',rimColor:'#e2e4e1',band:'#e9e9e6',series:'NIGHTBURNERZ'},
 {face:'#15171a',rimColor:'#d5d9d7',band:'#e5c933',bandSegments:8,series:'NIGHTBURNERZ'},
 {face:'#111315',band:'#c32726',series:'NIGHTBURNERZ'},
 {face:'#161719',rimColor:'#d3d6d4',band:'#c92b2b',series:'SUPERCARS'}
];
export function features(kit){
 const {C,CHROME,LENS,LIGHT,METAL,CARBON,grid,range,tint,red,steel}=kit,{shop}=clubTools(kit),hw=idHardware(kit);
 const fC=p19c.features(kit),fD=p19d.features(kit),fE=p19e.features(kit),fF=p19f.features(kit),fZ=pZ.features(kit);
 const ink=lin('#121416'),W=lin('#e9e9e6'),gold=lin('#d1a243'),orange=lin('#e33e28'),satin=C(.38,.05,.25),gloss=C(.20,.07,.74);
 const h=(ctx,i)=>{hw.wheelFaces(ctx,configs[i]);hw.underside(ctx,{center:ctx.G.L*.54,length:Math.min(1.38,ctx.G.L*.30),width:.70,evidence:ctx.spec.sources[1][1]});};
 // Change only matching donor material colors; hardware overlay explicitly skipped
 // on the source edition and reapplied once in the new SKU.
 const donor=(ctx,f,i,replace)=>{const {g,G}=ctx,start=g.n;f({...ctx,skipIdHardware:true});
 if(replace)for(let k=start*STRIDE;k<g.v.length;k+=STRIDE){const c=replace(g.v,k,G);if(c){g.v[k+6]=c[0];g.v[k+7]=c[1];g.v[k+8]=c[2];}}
 h(ctx,i);};
 const tintGlass=(ctx,hex)=>{const c=lin(hex),v=ctx.g.v;for(let k=0;k<v.length;k+=STRIDE)if(v[k+9]===5){v[k+6]=c[0];v[k+7]=c[1];v[k+8]=c[2];v[k+11]=.86;}};
 const eq=(v,k,hex)=>lin(hex).every((x,j)=>Math.abs(x-v[k+6+j])<1e-5);
 const isChrome=(v,k)=>v[k+9]===4&&v[k+16]<3;
 function fin(ctx,rows,c,m){const {g,dz,hi,close}=ctx;g.loft(rows.map(([d,w,bot,top,x=0])=>({z:dz(d),x,w,bot,top,e:3})),{seg:close?16:hi?10:6,sub:1,c,m});}
 function cockpit(ctx,seat,color=ink){const {g,dz,hi,close}=ctx,{box}=shop(ctx),a=ctx.S.cabin.a;
 ctx.twin(()=>{box(.34,.70,seat,.37,.19,.40,color,C(.62,.04,.12));fin(ctx,[[seat-.03,.18,.63,.89,.34],[seat+.11,.19,.65,1.04,.34],[seat+.22,.14,.66,1.08,.34]],color,C(.66,.04,.12));});
 if(hi){const x=-.34,y=.91,z=dz(a+.63),n=g.n;g.tube(range(close?28:16,t=>{const a=t*Math.PI*2;return [x+.125*Math.cos(a),y+.125*Math.sin(a),z-.025*Math.sin(a)];}),.012,.012,{sides:6,c:ink,m:gloss,up:[0,0,1]});for(let j=n*STRIDE;j<g.n*STRIDE;j+=STRIDE){g.v[j+13]=x;g.v[j+14]=y;g.v[j+15]=z;g.v[j+16]=3;}}
 }
 function wing(ctx,d,y,w,ch,c=ctx.paint){ctx.g.wing({x0:-w,x1:w,z:ctx.dz(d),y,chord:ch,aoa:.10,th:.07,camber:.012,te:.027,steps:ctx.hi?4:2,c,m:ctx.PAINT});}
 function roadster(ctx,kind){const {g,G,paint,PAINT,twin,hi,close,dz,blob,line,prow,stern,side,bonnet}=ctx,{box,rod,drum,tip}=shop(ctx);
 const isL=kind==='cent',isP=kind==='918',isM=kind==='manga';
 twin(()=>{
  blob(prow,isL?[[.19,.22,.31],[.43,.22,.36],[.68,.23,.34],[.84,.29,.33]]:[[.15,.23,.40],[.43,.24,.41],[.72,.29,.42],[.84,.31,.41]],ink,satin,.014,{n:hi?12:6,across:3,r0:.015,r1:.02});
  if(!isP)blob((x,d,l)=>bonnet(d,x,l),isL?[[.47,.12,.18],[.62,.21,.27],[.75,.33,.39],[.86,.48,.51]]:[[.46,.13,.22],[.63,.16,.36],[.78,.30,.48],[.87,.34,.53]],isL?ink:W,isL?gloss:LENS,.012,{n:hi?13:7,r0:.014,r1:.012,rim:[.009,ink,satin,.008]});
  if(isP){const at=(r,t,l)=>bonnet(.43+.22*r*Math.sin(t),.69+.105*r*Math.cos(t),l);
  const rings=(r,rr,c,m,l)=>grid(g,range(close?26:12,t=>[at(r,t*6.283,l),at(rr,t*6.283,l)]),c,m);
  rings(.001,1,ink,gloss,.010);rings(.83,.97,steel,CHROME,.017);rings(.001,.80,lin('#273443'),gloss,.018);
  for(const dx of [-.037,.037])for(const dz of [-.060,.060]){const at2=(r,t)=>bonnet(.43+dz+r*Math.sin(t),.69+dx+r*Math.cos(t),.024);grid(g,range(hi?14:7,t=>[at2(.001,t*6.283),at2(.028,t*6.283)]),W,LENS);}
 }
 line(prow,[[.02,.18],[.75,.18],[.88,.21]],.035,ink,satin,.02);
  line(side,[[1.65,.74],[1.77,.32],[2.61,.34],[2.87,.78]],.008,ink,satin,.012);
  if(isL||isP){
    blob(side,isP?[[2.49,.38,.43],[2.70,.40,.52],[2.93,.48,.67],[3.08,.59,.72]]:[[2.28,.34,.43],[2.58,.33,.54],[2.85,.48,.70],[3.10,.67,.81]],ink,satin,.017,{n:hi?13:7,r0:.009,r1:.025});
    fin(ctx,[[2.77,.065,.77,.95,.51],[2.97,.12,.80,1.03,.56],[3.21,.14,.81,1.02,.61],[3.53,.12,.85,.95,.66]],paint,PAINT);
  }
  line(stern,[[isP?.295:.19,.73],[.48,.74],[.72,.75],[.85,.70]],.035,red,LIGHT,isP?.012:.018);
  if(isL){line((x,d,l)=>bonnet(d,x,l),[[.24,.12],[.38,.52],[.58,1.12]],.014,ink,satin,.006);line(side,[[1.78,.50],[2.38,.33],[2.86,.44],[3.23,.85]],.012,ink,satin,.013);line(stern,[[.38,.73],[.53,.66],[.70,.72]],.028,red,LIGHT,.030);line(prow,[[.25,.24],[.58,.19],[.83,.23]],.027,ink,satin,.047);}
  if(isL){
   blob(stern,[[0,.208,.586],[.31,.188,.623],[.68,.211,.615],[.865,.293,.52]],ink,CARBON,.017,{n:15,across:4,r0:0,r1:.016});
   for(const x of [.273,.458,.649,.793])fin(ctx,[[4.46,.012,.151,.233,x*.89],[4.71,.017,.119,.285,x*.96],[4.927,.014,.136,.384,x],[4.979,.009,.201,.399,x]],ink,CARBON);
   fin(ctx,[[1.42,.046,.159,.196,.924],[1.62,.069,.123,.215,.931],[2.72,.079,.122,.222,.946],[3.22,.073,.143,.384,.97],[3.35,.041,.181,.445,.974]],ink,CARBON);
   line(side,[[1.49,.201],[2.76,.215],[3.26,.406]],.017,steel,METAL,.026);
   if(hi){
    rod([[.856,.758,1.947],[.982,.827,1.876],[1.06,.854,1.832]],.023,ink,CARBON,6);
    fin(ctx,[[1.741,.032,.85,.881,1.084],[1.811,.123,.822,.922,1.092],[1.893,.111,.821,.901,1.102]],paint,PAINT);
    box(1.101,.861,1.898,.167,.055,.009,steel,CHROME);
    for(let j=0;j<6;j++){
     const d=3.246+j*.17;
     line(bonnet,[[d,.053],[d+.089,.413],[d+.087,.498]],.073,ink,CARBON,.017);
    }
    for(let j=0;j<3;j++)line(stern,[[.313,.443+j*.062],[.702,.448+j*.062],[.799,.405+j*.059]],.009,steel,METAL,.028);
    line(bonnet,[[.161,.494],[.295,.675],[.469,.831]],.022,W,LIGHT,.028);
    line(bonnet,[[.295,.675],[.496,.712]],.019,W,LIGHT,.029);
    line(side,[[2.487,.735],[2.656,.761]],.018,ink,satin,.019);
   }
  }
  if(isP){
   const deck=(x,d,l)=>bonnet(d,x,l);
   blob(deck,[[.032,3.17,4.028],[.24,3.157,4.064],[.443,3.203,3.916],[.513,3.47,3.734]],ink,CARBON,.014,{n:14,across:5,r0:.028,r1:.038});
   drum([.318,1.003,3.392],'y',[[.133,-.108],[.131,.001],[.108,.017],[.089,.014],[.084,-.014]],steel,CHROME,hi?24:10);
   drum([.318,1.003,3.392],'y',[[.088,.009],[.001,.009]],ink,CARBON,hi?20:9);
   blob(stern,[[0,.187,.539],[.394,.198,.528],[.614,.221,.516],[.792,.337,.456]],ink,CARBON,.011,{n:13,across:4,r0:0,r1:.026});
   line(stern,[[0,.32],[.51,.309],[.74,.356]],.021,steel,METAL,.014);
   line(side,[[1.38,.228],[1.69,.19],[2.622,.209],[3.02,.301]],.04,ink,CARBON,.019);
   if(hi){
    for(let j=0;j<5;j++)line(deck,[[.065,3.569+j*.092],[.319,3.58+j*.082],[.415,3.568+j*.081]],.009,steel,METAL,.025);
    rod([[.819,.702,1.87],[.924,.791,1.787],[.998,.842,1.802]],.02,ink,satin,7);
    fin(ctx,[[1.704,.031,.847,.889,1.012],[1.741,.095,.806,.924,1.017],[1.816,.111,.807,.924,1.023],[1.858,.092,.818,.908,1.025]],paint,PAINT);
    box(1.024,.862,1.859,.133,.064,.009,steel,CHROME);
    for(const y of [.293,.347,.391])line(prow,[[.362,y],[.443,y],[.741,y+.027]],.012,steel,METAL,.017);
    for(const x of [.145,.348,.541])line(stern,[[x,.201],[x,.318]],.024,ink,satin,.016);
    line(stern,[[.293,.71],[.505,.695],[.739,.715]],.019,red,LIGHT,.014);
   }
  }
  if(isM){box(.37,.823,3.23,.35,.05,.18,orange,gloss);tip(.66,.31,G.L-.038,.045);
    fin(ctx,[[1.39,.046,.145,.175,.843],[1.54,.104,.106,.203,.858],[2.52,.11,.113,.184,.845],[2.87,.115,.131,.259,.852],[2.95,.069,.152,.295,.84]],orange,gloss);
    line(prow,[[0,.179],[.624,.179],[.854,.2]],.042,orange,gloss,.043);
    line(stern,[[0,.275],[.624,.275],[.785,.306]],.046,orange,gloss,.025);
    blob(stern,[[0,.42,.65],[.53,.43,.657],[.734,.491,.64]],ink,CARBON,.016,{r0:0,r1:.023});
    line(stern,[[.29,.576],[.58,.579],[.686,.553]],.044,red,LIGHT,.026);
    if(hi){
     for(const y of [.268,.32,.372])line(prow,[[.206,y],[.428,y+.009],[.695,y+.028]],.01,steel,METAL,.021);
     line(side,[[2.41,.714],[2.539,.724]],.021,steel,CHROME,.019);
     for(const d of [.77,.89,1.01])line(bonnet,[[d,.365],[d+.046,.564]],.031,ink,satin,.015);
     box(.698,.793,1.427,.107,.074,.012,steel,CHROME);
     for(const x of [.371,.49,.605])line(stern,[[x,.547],[x,.601]],.009,ink,satin,.034);
    }
    fin(ctx,[[1.18,.075,.68,.77,.66],[1.30,.090,.69,.88,.70],[1.42,.075,.67,.86,.70]],orange,gloss);}
 });
 if(isL){
   for(const x of [-.143,0,.143]){
    const d=G.L-.003;
    drum([x,.437,d],'z',[[.074,-.13],[.071,.021],[.058,.026],[.055,.018]],steel,CHROME,hi?16:8);
    drum([x,.437,d],'z',[[.056,.016],[.001,.016]],ink,CARBON,hi?16:8);
   }
   fin(ctx,[[.015,.74,.115,.18],[.09,.91,.118,.185],[.23,.98,.12,.188],[.36,.91,.12,.178]],ink,satin);}
 if(isM){fin(ctx,[[3.83,.70,.81,.85],[3.99,.82,.83,.98],[4.12,.85,.86,1.09],[4.26,.83,.86,1.13],[4.34,.75,.85,1.055]],paint,PAINT);
   fin(ctx,[[-.018,.798,.116,.164],[.012,.897,.108,.19],[.09,.926,.11,.188],[.28,.94,.133,.208],[.367,.903,.142,.232]],orange,gloss);
   fin(ctx,[[4.207,.76,.213,.284],[4.323,.838,.176,.324],[4.401,.785,.184,.293],[4.432,.646,.212,.261]],orange,gloss);
  }
 cockpit(ctx,ctx.S.seat,isM?orange:ink);
 }
 return {
 'id-gml25'(ctx){donor(ctx,fE['id-fxb47'],0,(v,k)=>eq(v,k,'#43b528')?lin('#bc2028'):null);
  const {g,dz,twin,hi,line,bonnet}=ctx,{rod,drum}=shop(ctx);
  twin(()=>{
   g.loft([[2.39,.091,.683,.753],[2.54,.15,.69,.812],[2.82,.152,.716,.825],[3.01,.103,.737,.785]].map(([d,w,bot,top])=>({z:dz(d),x:.202,w,bot,top,e:3.3})),{seg:hi?10:5,c:ink,m:CARBON});
   if(hi){
    drum([.20,.77,2.834],'z',[[.104,0],[.098,.017],[.001,.017]],ink,satin,14);
    drum([.20,.77,2.853],'z',[[.043,0],[.037,.011],[.001,.011]],steel,CHROME,10);
    rod([[.299,.817,2.741],[.409,.854,2.898],[.487,.91,3.163],[.568,.949,3.381]],.016,steel,METAL,6);
   }
   line(bonnet,[[.263,.272],[.518,.377],[.87,.422],[1.185,.374]],.009,lin('#bd2427'),gloss,.012);
   for(const x of [.126,.522])g.loft([[4.146,.128,.186],[4.308,.099,.246],[4.449,.116,.274]].map(([d,bot,top])=>({z:dz(d),x,w:.013,bot,top,e:4})),{seg:6,c:ink,m:CARBON});
  });
 },
 'id-gml27'(ctx){donor(ctx,fD['id-fxb38'],1,(v,k,G)=>((v[k+1]<.5||v[k+2]<G.z0+.6)&&v[k+9]===7&&v[k+6]>.25&&v[k+7]<.1)?lin('#234aa0'):null);tintGlass(ctx,'#1455d8');
  const {prow,stern,side,twin,line,blob,g,hi}=ctx;
  grid(g,range(hi?28:12,t=>[.081,.095].map(r=>prow(r*Math.cos(t*2*Math.PI),.862+r*Math.sin(t*2*Math.PI),.031))),steel,CHROME,true);
  twin(()=>{
   line(prow,[[0,.862],[.035,.938]],.014,steel,CHROME,.032);
   line(prow,[[0,.846],[.034,.792],[.082,.899]],.014,steel,CHROME,.032);
   blob(side,[[1.37,.189,.2],[1.55,.15,.248],[3.02,.144,.225],[3.18,.16,.29]],ink,CARBON,.018,{r0:0,r1:.01});
   line(side,[[1.45,.203],[1.56,.226],[3.01,.204],[3.15,.264]],.014,lin('#2866dc'),gloss,.027);
   if(hi){
    line(stern,[[0,.84],[.115,.84],[.131,.824]],.024,steel,CHROME,.022);
    line(stern,[[0,.96],[.56,.96]],.009,steel,METAL,.016);
    for(let i=0;i<5;i++)line(side,[[3.663+i*.075,.84],[3.703+i*.073,.96]],.006,steel,METAL,.017);
   }
  });
 },
 'id-gml39'(ctx){donor(ctx,fC['id-fxb21'],2,(v,k,G)=>v[k+1]>1.42&&v[k+2]-G.z0>.78&&v[k+9]===7?lin('#d6d6d3'):null);
  if(ctx.close){
   const {rod,box}=shop(ctx);
   ctx.twin(()=>{
    rod([[.265,1.374,.975],[.322,1.38,.954],[.351,1.326,.937],[.353,1.19,.937],[.395,1.125,1.01]],.018,steel,CHROME,8);
    rod([[.204,1.435,1.33],[.278,1.431,1.385],[.329,1.36,1.389],[.329,1.14,1.389]],.014,gold,METAL,8);
    for(const y of [1.22,1.29])box(.353,y,.937,.045,.023,.046,ink,CARBON);
    ctx.line(ctx.side,[[1.39,.26],[1.62,.236],[3.04,.236],[3.27,.28]],.016,steel,CHROME,.018);
   });
  }
 },
 'id-gvy30'(ctx){donor(ctx,fE['id-fxb43'],3);
  const {prow,stern,g,hi,twin,line,dz}=ctx,{rod,box}=shop(ctx);
  grid(g,range(hi?28:14,t=>[.141,.153].map(r=>prow(r*Math.cos(t*2*Math.PI),.67+r*Math.sin(t*2*Math.PI),.017))),lin('#72992e'),gloss,true);
  twin(()=>{
   if(hi){
    rod([[.82,1.11,.525],[.964,1.14,.453],[1.008,1.201,.45]],.014,steel,CHROME,hi?8:5);
    g.loft([[.41,.994,.042,1.207,1.316],[.44,1,.075,1.175,1.35],[.489,1,.078,1.18,1.345]].map(([d,x,w,bot,top])=>({z:dz(d),x,w,bot,top,e:4})),{seg:hi?16:8,c:steel,m:CHROME});
    box(1,1.263,.491,.122,.141,.009,lin('#53768b'),gloss);
    for(const y of [.548,.603,.658])line(prow,[[.24,y],[.532,y]],.007,steel,METAL,.025);
    line(stern,[[0,1.082],[.532,1.082]],.009,ink,satin,.015);
    for(const y of [.526,.988])line(stern,[[.514,y],[.555,y]],.026,steel,CHROME,.019);
    line(stern,[[0,.583],[.091,.583],[.11,.57]],.021,steel,CHROME,.021);
   }
  });
 },
 'id-gwt05'(ctx){donor({...ctx,headerSteps:11},fF['id-fxb50'],4,(v,k)=>isChrome(v,k)?gold:null);
  if(ctx.close){
   const {rod,box}=shop(ctx);
   ctx.twin(()=>{
    rod([[.41,.807,1.29],[.476,.848,1.367],[.52,.875,1.5],[.53,.856,1.612]],.012,ink,CARBON,6);
    for(const d of [2.89,3.35,3.78])box(.643,1.09,d,.105,.016,.028,gold,CHROME);
    ctx.line(ctx.stern,[[0,.746],[.425,.746],[.459,.713]],.013,gold,CHROME,.021);
    ctx.line(ctx.stern,[[0,.523],[.425,.523],[.459,.556]],.013,gold,CHROME,.021);
   });
  }
 },
 'id-hbf88'(ctx){const {g,G,paint,PAINT,twin,hi,blob,line,prow,stern,side,bonnet}=ctx,{box,rod,lamp,tip}=shop(ctx);
 twin(()=>{blob(prow,[[.36,.52,.68],[.70,.52,.67],[.80,.54,.66]],ink,satin,.014,{n:hi?12:7});const lampPos=prow(.65,.60,.006);lamp([lampPos[0],lampPos[1],lampPos[2]-ctx.dz(0)],[.04,0,-1],.085,{c:W,m:LENS,out:.006,bucket:.025});blob(prow,[[.11,.30,.45],[.70,.30,.44]],ink,satin,.012,{r0:0,r1:.014});line(side,[[1.14,.81],[1.17,.34],[2.39,.34],[2.54,.77]],.008,ink,satin,.012);rod([[.67,.91,3.45],[.67,1.08,3.62],[.67,1.15,3.70]],.028,ink,satin);line(stern,[[.52,.71],[.79,.71]],.065,red,LIGHT,.018);tip(.54,.34,G.L-.035,.043);});fin(ctx,[[2.14,.11,1.30,1.33],[2.25,.16,1.31,1.36],[2.33,.15,1.30,1.35],[2.43,.10,1.29,1.31]],paint,PAINT);wing(ctx,3.72,1.15,.83,.24);h(ctx,5);tintGlass(ctx,'#e86a16');
  twin(()=>{
   const rim=[.012,steel,METAL,.004];
   blob(stern,[[0,.422,.642],[.455,.42,.64],[.532,.46,.62]],ink,CARBON,.013,{n:9,across:3,r0:0,r1:.02});
   blob(side,[[2.54,.50,.74],[2.68,.486,.781],[2.96,.57,.766]],ink,satin,.017,{n:9,across:3,r0:.022,r1:.015,rim});
   line(side,[[1.27,.234],[1.4,.201],[2.39,.198],[2.62,.24]],.042,ink,CARBON,.018);
   line(prow,[[0,.212],[.54,.213],[.714,.248]],.042,ink,CARBON,.024);
   if(hi){
    for(let j=0;j<4;j++){
     const y=.449+j*.052;
     line(stern,[[0,y],[.441,y],[.499,y+.009]],.011,steel,METAL,.021);
     line(prow,[[.138,.321+.035*j],[.62,.32+.035*j]],.009,steel,METAL,.019);
    }
    for(const d of [2.67,2.742,2.814])line(side,[[d,.544],[d+.04,.74]],.02,steel,METAL,.027);
    line(side,[[2.22,.779],[2.359,.779]],.022,ink,satin,.02);
    line(stern,[[.695,.71],[.776,.71]],.056,lin('#ff952a'),LENS,.026);
    line(stern,[[.533,.71],[.58,.71]],.043,W,LENS,.025);
    line(prow,[[.516,.475],[.643,.475]],.029,lin('#ff9c24'),LENS,.026);
    rod([[.778,.856,1.364],[.918,.909,1.35]],.021,ink,satin,6);
    g.loft([[1.284,.938,.032,.89,.94],[1.337,.949,.091,.874,.973],[1.391,.95,.094,.879,.969]].map(([d,x,w,bot,top])=>({z:ctx.dz(d),x,w,bot,top,e:3})),{seg:12,c:paint,m:PAINT});
    box(.95,.924,1.394,.148,.059,.008,steel,CHROME);
   }
  });},
 'id-hbf89'(ctx){const n=ctx.g.n;donor(ctx,fZ['nft-jcx87'],6);
 const {g,twin,hi,close,dz,side,stern,prow,line}=ctx,{rod,box}=shop(ctx);
 if(hi)twin(()=>{
  rod([[.677,.792,1.03],[.719,.89,1.058],[.764,.932,1.09]],.016,ink,satin,6);
  g.loft([[1.023,.764,.018,.924,.967],[1.064,.771,.062,.899,.998],[1.134,.776,.068,.899,.999],[1.151,.776,.064,.902,.996]].map(([d,x,w,bot,top])=>({z:dz(d),x,w,bot,top,e:2.45})),{seg:close?14:8,c:ink,m:gloss});
  box(.776,.948,1.153,.093,.065,.008,steel,CHROME);
  line(side,[[2.449,.718],[2.595,.719]],.014,steel,CHROME,.033);
  line(stern,[[0,.665],[.185,.665]],.012,steel,CHROME,.024);
  line(prow,[[.615,.39],[.741,.379]],.032,lin('#ff9821'),LENS,.03);
  for(const y of [.267,.309,.351])line(prow,[[0,y],[.433,y],[.542,y-.009]],.008,steel,METAL,.044);
  if(close)for(const [d,r] of ctx.axles)for(let i=0;i<7;i++){
   const t=.32+i*.416;
   const p=side(d-(r+.061)*Math.cos(t),r+(r+.061)*Math.sin(t),.032);
   box(p[0],p[1],p[2]-dz(0),.012,.015,.015,steel,CHROME);
  }
 });
 // Physical HBF89 has a body-color raised ducktail bonded to its hatch;
 // connect donor's trim blade to the deck and color it like the yellow casting.
 for(let k=n*STRIDE;k<ctx.g.v.length;k+=STRIDE){const v=ctx.g.v;if(v[k+9]===2&&v[k+2]-ctx.G.z0>3.72){v[k+6]=ctx.paint[0];v[k+7]=ctx.paint[1];v[k+8]=ctx.paint[2];v[k+9]=7;v[k+10]=.22;v[k+11]=.05;v[k+12]=.85;}}
 fin(ctx,[[3.71,.65,.76,.82],[3.84,.73,.77,.92],[3.96,.72,.78,.96],[4.05,.68,.79,.91]],ctx.paint,ctx.PAINT);
 },
 'id-hbf90'(ctx){roadster(ctx,'manga');h(ctx,7);},
 'id-hbf91'(ctx){roadster(ctx,'cent');h(ctx,8);},
 'id-hbg09'(ctx){roadster(ctx,'918');h(ctx,9);}
 };
}
export const pack={shapes,wheels,features,openers:()=>({})};
