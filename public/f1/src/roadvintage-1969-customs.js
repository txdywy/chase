// The remaining American custom castings from Mattel's 1969 lineup, based on
// original US produced loose examples. Actual body tooling, bright zinc
// engines and simple bearing-type mag redlines; no modern club markings.
import {pack as amx} from './road14f.js?v=1';
import {pack as continental} from './road12.js?v=4';
import {pack as charger} from './road25d.js?v=4';
import {tailor,shell,lipOver} from './road100-tailor.js?v=1';
import {fit} from './road100-sport.js?v=1';
import {five,mix,smooth,bump} from './road100-trim.js?v=1';
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=3';
import {lin,STRIDE} from './mesh.js?v=5';
import {K} from './car.js?v=7';
const A='vintage-6267-us-green',C='vintage-6266-us-pink',D='vintage-6268-us-blue',P='vintage-6269-us-white';
const cream='#e4d6bd',cast=lin('#b9bab3'),silver=lin('#c7c8c1'),dark=lin('#212220'),red=lin('#af2529'),orange=lin('#c44c20'),ink=lin('#181918'),policeBlack=lin('#202322');
const redline=[.72,.016,.020],w={...five,count:5,width:.031,twist:0,holes:undefined,lip:.022,dish:.022,polished:true,bright:false,hub:true,taper:[1.15,.91,1.02,1.2],cap:'#c8c7c3',tone:'#b8b8b2',caliper:null};
const classic=(donor,key,changes={})=>{
 const s=donor.shapes[key],out={...s,...changes,cabin:{...s.cabin,paint:undefined,cap:undefined,matt:false,chrome:false,glassTint:undefined,periodSeat:true,...changes.cabin},trimming:[cream,'#cbbd9e',true],eliteCompactLOD:true};
 return out;
};
const amxShape=classic(amx,'customamx',{sill:.275,arches:[[.365,.01,0,1],[.365,.01,0,1]],cabin:{round:.052,margin:[.96,.80],low:.055}});
const lincolnShape=classic(continental,'mark3',{arches:[[.365,.01,0,1],[.365,.01,0,1]],cabin:{round:.045,margin:[.96,.85],low:.06}});
const chargerShape=classic(charger,'charger',{cabin:{round:.052,pillarless:false,margin:[.96,.84],low:.055},arches:[[.366,.01,0,1],[.366,.01,0,1]]});
const PF=.995,PWB=3.02,PL=5.30,PZ=PF+PWB;
const policeShape=fit({...shell,eliteCompactLOD:true,ownDoors:true,front:PF,length:PL,sill:.255,well:.61,shoulder:[.085,.052],fairing:.085,crisp:.011,clearance:.026,arches:[[.370,.012,0,1],[.370,.012,0,1]],sidewall:[.003,.003],eye:.11,
 body:[[0,.72,.73,.90],[.06,.746,.75,.95],[.18,.78,.78,.971],[.42,.805,.807,.986],[.77,.832,.837,.995],[1.05,.851,.849,1.0],[1.48,.862,.858,1.0],[1.92,.866,.861,.995],[2.42,.867,.861,.991],[2.90,.869,.863,.989],[3.34,.874,.869,.990],[3.79,.883,.879,.992],[4.18,.887,.884,.989],[4.62,.876,.878,.975],[4.98,.851,.863,.951],[5.19,.825,.843,.935],[5.30,.797,.818,.908]],
 nose:[[.25,.13],[.36,.062],[.47,.026],[.61,.008],[.74,.018]],tail:[[.26,.12],[.39,.045],[.53,.019],[.68,.006],[.80,.018]],sweep:[.045,.055],
 roof:[[1.65,.92],[1.80,1.09],[1.93,1.23],[2.08,1.36],[2.28,1.40],[2.63,1.40],[3.07,1.399],[3.37,1.395],[3.54,1.34],[3.71,1.23],[3.86,1.07],[4.03,.89]],pull:.065,
 cabin:{a:1.65,b:2.10,c:3.47,d:4.04,base:.800,roof:.695,door:2.87,quarter:3.33,crown:.018,round:.035,blend:.19,margin:[.96,.88],trim:.013,periodSeat:true,low:.045,glassTint:'#a5b8c7'},seat:2.57,trimming:[cream,'#b9a98b',true],
 lid:{start:.10,end:1.60,half:d=>.77-.10*smooth((1.48-d)/.45),c:'#17191a',m:[.28,.05,.70]},
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.009*bump(d-.95,.70)*bump(x,.45);},
 sideWidth(d,y,{w,t,top,axles}){return w-.019*t*t-.022*bump(y-.42,.21)+lipOver(axles,d,y,top,.008);},hem:(d,o)=>Math.max(.255,o),floor:()=>.255
},[.345,.345])(PWB);
const bumper=(t,front,w,y,h=.085)=>{
 const f=front?t.prow:t.stern;
 t.beam(f,w,[[y-h*.5,.001],[y-h*.42,.052],[y+h*.27,.055],[y+h*.50,.004]],u=>[.013*smooth((u-w*.75)/.22),0,1],[cast,t.kit.METAL]);
};
const rings=t=>{const {hoop}=parts26(t.kit);for(let k=0;k<2;k++){let r=k?t.G.rR:t.G.rF;if(t.hi)hoop(t.ctx,k,[[r-.025,.001],[r-.027,.004],[r-.043,.004],[r-.045,.001]],redline,t.kit.enamel,t.pick(30,20,12,8));else{const G=t.G,x=(k?G.trackR:G.trackF)/2,z=k?G.zr:G.zf,h=(k?G.wR:G.wF)/2,flag=k?1:2;t.twin(()=>t.g.lathe([x,r,z],[[r-.025,h+.006],[r-.045,h+.006]],{segs:t.far?10:15,c:redline,m:t.kit.enamel,e:[x,r,z,flag]}));}}};
function frontLamp(t,x,y,r){
 t.twin(()=>t.disc(t.prow,x,y,.012,[[r*1.15,r*.95,.004,cast,t.kit.METAL],[r*.95,.001,.015,silver,t.LENS]],.94));
}
function engrave(t,hood,half,backDoor){
 const {hi,twin,line,side,bonnet,paint,PAINT}=t;
 if(!hi)return;
 twin(()=>{
  line(bonnet,[[.10,.06],[.10,half*.83],[.26,half],[hood,half*.94],[hood,0]],.0045,t.tint(paint,.35),t.seal,.010,true);
  line(side,[[hood+.19,.82],[hood+.23,.42],[hood+.35,.31],[backDoor,.31],[backDoor+.04,.83]],.006,t.tint(paint,.32),t.satin,.012,true);
  line(side,[[backDoor-.20,.78],[backDoor-.08,.78]],.014,cast,t.kit.METAL,.018);
 });
}
const amxPack=tailor(A,{shape:amxShape,wheel:w,parts:t=>{
 const{g,hi,twin,prow,stern,side,bonnet,line,blob,paint,PAINT}=t,M=t.kit.METAL;
 // Original tool has an unpainted zinc front frame and circular lamps.
 blob(prow,[[-.78,.47,.73],[-.56,.46,.74],[0,.46,.745],[.56,.46,.74],[.78,.47,.73]],cast,M,.011,{n:t.pick(22,14,8,4),r0:.018,r1:.025,across:4});
 blob(prow,[[-.59,.54,.67],[0,.532,.677],[.59,.54,.67]],lin('#72746d'),M,.026,{n:t.pick(22,14,8,4),r0:.011,r1:.013,across:3});
 frontLamp(t,.727,.645,.085);
 bumper(t,true,.80,.44,.10);bumper(t,false,.83,.46,.13);
 blob(stern,[[-.78,.57,.787],[0,.565,.79],[.78,.57,.787]],cast,M,.012,{n:t.pick(24,16,10,5),r0:.014,r1:.015,across:4});
 blob(stern,[[-.76,.690,.747],[0,.685,.749],[.76,.690,.747]],orange,t.LIGHT,.032,{n:t.pick(24,16,10,5),r0:.006,r1:.006,across:4});
 engrave(t,1.35,.665,2.68);
 if(hi)twin(()=>{for(let k=0;k<5;k++)line(bonnet,[[.49+k*.030,.31],[.49+k*.030,.44]],.006,t.tint(paint,.48),t.seal,.010,true);});
 rings(t);
}});
const lincolnPack=tailor(C,{shape:lincolnShape,wheel:w,parts:t=>{
 const{g,hi,twin,prow,stern,side,bonnet,line,blob,range,dz,paint,PAINT}=t,M=t.kit.METAL,CH=t.kit.CHROME;
 // Tall vertical center grille, body-colored hidden headlights and a broad
 // raw-zinc bumper from the original 1969/70 Continental tool.
 blob(prow,[[-.27,.38,.86],[0,.36,.89],[.27,.38,.86]],dark,t.satin,.043,{n:t.pick(24,16,10,5),r0:.008,r1:.017,across:4});
 // Cast ribs are strongly raised against the darker vertical recessed
 // grille web; even low LOD retains distinct bars.
 for(let i=-(hi?7:4);i<=(hi?7:4);i++){const x=i*(hi?.033:.055);line(prow,[[x,.40],[x,.84-.06*Math.abs(x)/.23]],hi?.0085:.013,silver,M,.068,true);}
 line(prow,[[-.255,.41],[-.255,.813],[.255,.813],[.255,.41],[-.255,.41]],.025,cast,M,.070,true);
 twin(()=>{line(prow,[[.29,.60],[.86,.60]],.006,t.tint(paint,.33),t.seal,.009);line(prow,[[.29,.78],[.86,.79]],.004,t.tint(paint,.35),t.seal,.008);});
 bumper(t,true,.93,.35,.13);bumper(t,false,.93,.37,.14);
 // Round Continental spare-wheel bulge already in the cast shell. Real
 // original rear relief is body colored, no modern inset plate.
 const hump=[];for(let j=0;j<=22;j++){const a=Math.PI*j/22;hump.push([.36*Math.cos(a),.736+.174*Math.sin(a)]);}
 if(hi)line(stern,hump,.014,paint,PAINT,.022,true);
 const n=t.pick(23,15,9,5);t.grid(g,t.range(n,u=>{const a=Math.PI*u;return [[.34*Math.cos(a),.725+.165*Math.sin(a),0],[.32*Math.cos(a),.725+.154*Math.sin(a),.021]].map(([x,y,l])=>stern(x,y,l));}),paint,PAINT,true);
 twin(()=>blob(stern,[[.60,.61,.75],[.82,.62,.75],[.91,.63,.73]],orange,t.LIGHT,.011,{n:12,r0:.004,r1:.005,across:4}));
 engrave(t,1.54,.71,3.33);
 rings(t);
}});
const dodgePack=tailor(D,{shape:chargerShape,wheel:w,parts:t=>{
 const{g,hi,twin,prow,stern,side,bonnet,line,blob,paint,PAINT}=t,M=t.kit.METAL;
 // Correct US Custom Charger face: full hidden-headlight black grille,
 // split into two cast recesses, silver surround, not four exposed bulbs.
 blob(prow,[[-.88,.49,.70],[0,.48,.73],[.88,.49,.70]],cast,M,.008,{n:t.pick(22,14,9,5),r0:.012,r1:.013,across:4});
 twin(()=>blob(prow,[[.055,.515,.68],[.43,.508,.694],[.82,.52,.678]],ink,t.satin,.023,{n:t.pick(24,15,10,5),r0:.009,r1:.009,across:4}));
 line(prow,[[0,.48],[0,.71]],.018,cast,M,.028,true);
 bumper(t,true,.88,.43,.075);bumper(t,false,.87,.49,.11);
 twin(()=>{blob(stern,[[.04,.68,.79],[.43,.68,.79],[.84,.67,.775]],cast,M,.012,{n:t.pick(18,12,8,4),r0:.008,r1:.008,across:4});blob(stern,[[.072,.696,.765],[.42,.698,.766],[.807,.696,.755]],orange,t.LIGHT,.027,{n:t.pick(18,12,8,4),r0:.006,r1:.006,across:4});});
 // Original black grille is not a decal; small front corner painted marker.
 twin(()=>t.disc(prow,.85,.52,.008,[[.023,.001,.003,cast,t.LENS]],.55));
 engrave(t,1.50,.69,3.05);
 rings(t);
}});
const policePack=tailor(P,{shape:policeShape,wheel:w,parts:t=>{
 const{g,G,hi,hero,twin,prow,stern,side,bonnet,line,blob,range,dz,paint,PAINT,drum,box}=t,M=t.kit.METAL;
 blob(prow,[[-.87,.48,.70],[0,.47,.705],[.87,.48,.70]],cast,M,.012,{n:t.pick(22,14,8,4),r0:.018,r1:.018,across:4});
 blob(prow,[[-.53,.51,.655],[0,.51,.655],[.53,.51,.655]],dark,t.satin,.024,{n:t.pick(18,12,8,4),r0:.008,r1:.009,across:4});
 for(const x of [.62,.78])frontLamp(t,x,.61,.063);
 bumper(t,true,.91,.42,.105);bumper(t,false,.90,.42,.11);
 twin(()=>blob(stern,[[.56,.62,.72],[.82,.62,.72],[.89,.62,.70]],red,t.LIGHT,.014,{n:t.pick(16,12,8,4),r0:.006,r1:.006,across:4}));
 // 1969 Cruiser's single original small transparent red rotating beacon.
 // It is molded to the roof and is not an automated flashing light.
 const x=0,d=2.80,y=1.411;
 drum([x,y,d],'y',[[.115,-.010],[.126,0],[.126,.027],[.088,.031]],cast,M,t.pick(24,16,10,6));
 drum([x,y+.03,d],'y',[[.076,0],[.077,.043],[.069,.092],[.049,.113],[.001,.123]],lin('#c51725'),[K.GLASS,.12,.91,.82],t.pick(24,16,10,6));
 if(hi)box(0,y+.04,d,.049,.058,.05,cast,M);
 // Genuine black police lettering and six-point badge printed on the
 // white factory side panels, as surface-conforming vector geometry.
 const {letters}=clubTools(t.kit),badge=lin('#86734a'),mat=t.C(.60,.02,.20);
 for(const sign of [-1,1]){
   const at=(u,v,l)=>{const p=side(2.30-sign*u,v,l);return [sign*p[0],p[1],p[2]];};
   letters(g,at,'POLICE',0,.60,.99,.295,ink,mat,{lift:.011,pen:.105,flip:sign<0});
   const atBadge=(u,v,l)=>{const p=side(3.43+u,.61+v,l);return [sign*p[0],p[1],p[2]];};
   for(let q=0;q<12;q++){const a=Math.PI/2+q*Math.PI/6,b=a+Math.PI/6,r=q%2?.07:.145,s=q%2?.145:.07,col=q%2?badge:ink,n=[sign,0,0];
    const p0=g.add(atBadge(0,0,.010),n,col,mat),p1=g.add(atBadge(r*Math.cos(a),r*Math.sin(a),.010),n,col,mat),p2=g.add(atBadge(s*Math.cos(b),s*Math.sin(b),.010),n,col,mat);if(sign>0)g.tri(p0,p2,p1);else g.tri(p0,p1,p2);}
 }
 // Standard issue white fenders, and painted black hood and rear deck.
 for(let i=0;i<g.v.length;i+=STRIDE){const v=g.v,dd=v[i+2]-G.z0; if(v[i+16]===0&&v[i+9]===K.COLOR&&v[i+12]>.90&&dd>4.16&&dd<5.29&&Math.abs(v[i])<.79&&v[i+4]>.52){for(let j=0;j<3;j++)v[i+6+j]=policeBlack[j];v[i+10]=.32;v[i+11]=.03;v[i+12]=.62;}}
 if(hi)twin(()=>{for(const dd of [1.82,2.88,3.66])line(side,[[dd,.83],[dd,.36]],.005,t.tint(paint,.37),t.seal,.011,true);line(side,[[2.62,.78],[2.75,.78]],.012,cast,M,.014);line(side,[[3.42,.78],[3.54,.78]],.012,cast,M,.014);});
 rings(t);
}});
function originalEngine(ctx,parts,kit,api,{edge,half,base,d,front=.14}){
 const{g,bonnet}=ctx,{box,rod,drum,form}=api.tools(ctx),{C,pair,CHROME,METAL}=kit,zinc=C(.32,.58,.36),ey=bonnet(edge,0)[1];
 api.lid(ctx,parts,{outline:[[0,front],[half*.83,front],[half,.32],[half,edge-.13],[half*.94,edge],[0,edge]],hinge:[7,0,ey-.018,edge],floor:base,narrow:half-.075,from:.20,depth:.045,lining:[cast,zinc],ribs:[[.014,[[.12,.37],[half-.12,.40],[half-.12,edge-.19],[.12,edge-.13]]]]});
 // The 1969 original tool has a single pale zinc engine casting. Nothing
 // modern such as colored silicone hoses or multiple chrome accessories.
 box(0,base+.056,d,half*1.8,.055,edge-.35,cast,zinc);
 box(0,base+.17,d,.48,.23,.72,cast,zinc);
 pair(g,()=>{form(.265,[[d-.34,.13,base+.19,base+.28],[d-.27,.20,base+.21,base+.34],[d+.24,.20,base+.21,base+.34],[d+.34,.13,base+.19,base+.29]],cast,zinc,{e:4,seg:15});
  for(let j=0;j<4;j++)rod([[.22+j*.036,base+.346,d-.22],[.22+j*.036,base+.346,d+.21]],.007,cast,zinc,6);});
 drum([0,base+.39,d],'y',[[.002,0],[.15,0],[.165,.020],[.158,.037],[.001,.037]],cast,CHROME,24);
 box(0,base+.18,.30,half*1.55,.21,.067,cast,zinc);box(0,base+.16,edge-.09,half*1.7,.20,.064,cast,zinc);
}
const packs=[amxPack,lincolnPack,dodgePack,policePack];
export const pack={shapes:Object.assign({},...packs.map(x=>x.shapes)),wheels:Object.assign({},...packs.map(x=>x.wheels)),features:kit=>Object.assign({},...packs.map(x=>x.features(kit))),openers:(kit,api)=>({
 [A]:(ctx,parts)=>originalEngine(ctx,parts,kit,api,{edge:1.35,half:.65,base:.34,d:.77}),
 [C]:(ctx,parts)=>originalEngine(ctx,parts,kit,api,{edge:1.54,half:.71,base:.31,d:.83}),
 [D]:(ctx,parts)=>originalEngine(ctx,parts,kit,api,{edge:1.50,half:.68,base:.32,d:.83})
})};
