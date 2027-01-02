// Physical 2022 case C boxed id, exact SKU & photo references. No cancelled cases.
import {CARS as E} from './roadid-19e-data.js?v=2';
import {CARS as Y21} from './roadid-21a-data.js?v=2';
import {idCoat} from './roadid-tools.js?v=1';
const roster=[[1500, "id-hbg11", "I3G", "HBG11", "Rig Heat", "Speed Rigs", "4/4", "https://www.hwcgarage.com/en/vehicle/rig-heat-2022-bleu-hbg11", "https://idchecklist.com/rig-heat/", "https://idchecklist.com/wp-content/uploads/2022/02/Rig-Heat-id-1.jpg", "https://idchecklist.com/wp-content/uploads/2022/02/Rig-Heat-Right.jpg", "https://idchecklist.com/wp-content/uploads/2022/02/Rig-Heat-id-2.jpg"], [1501, "id-hbg24", "I3H", "HBG24", "Dune Daddy", "Baja Blazers", "1/3", "https://www.hwcgarage.com/en/vehicle/dune-daddy-2022-bleu-hbg24", "https://idchecklist.com/dune-daddy/", "https://idchecklist.com/wp-content/uploads/2022/02/Dune-Daddy-id-1.jpg", "https://idchecklist.com/wp-content/uploads/2022/02/Dune-Daddy-Right.jpg", "https://idchecklist.com/wp-content/uploads/2022/02/Dune-Daddy-id-2.jpg"], [1502, "id-hbg25", "I3I", "HBG25", "Freightliner Race Truck", "HW Hot Trucks", "2/3", "https://www.hwcgarage.com/en/vehicle/freightliner-race-truck-2022-non-peint-zamac-hbg25", "https://idchecklist.com/freightliner-race-truck/", "https://idchecklist.com/wp-content/uploads/2022/02/Freightliner-Race-Truck-id-1.jpg", "https://idchecklist.com/wp-content/uploads/2022/02/Freightliner-Race-Truck-Right.jpg", "https://idchecklist.com/wp-content/uploads/2022/02/Freightliner-Race-Truck-id-4.jpg"], [1503, "id-hbg26", "I3J", "HBG26", "Back to the Future Time Machine (Dirty)", "HW Screen Time", "3/3", "https://www.hwcgarage.com/en/vehicle/back-to-the-future-time-machine-2022-non-peint-zamac-hbg26", "https://idchecklist.com/back-to-the-future-time-machine-dirty/", "https://idchecklist.com/wp-content/uploads/2022/02/Back-to-the-Future-Time-Machine-Dirty-id-1.jpg", "https://idchecklist.com/wp-content/uploads/2022/02/Back-to-the-Future-Time-Machine-Dirty-Right.jpg", "https://idchecklist.com/wp-content/uploads/2022/02/Back-to-the-Future-Time-Machine-Dirty-id-2.jpg"], [1504, "id-hbg27", "I3K", "HBG27", "McLaren F1 GTR", "HW Euro Sport", "3/3", "https://www.hwcgarage.com/en/vehicle/mclaren-f1-gtr-2022-noir-hbg27", "https://idchecklist.com/mclaren-f1-gtr/", "https://idchecklist.com/wp-content/uploads/2022/02/McLaren-F1-GTR-id-1.jpg", "https://idchecklist.com/wp-content/uploads/2022/02/McLaren-F1-GTR-Right.jpg", "https://idchecklist.com/wp-content/uploads/2022/02/McLaren-F1-GTR-id-2.jpg"], [1505, "id-hbg28", "I3L", "HBG28", "Porsche Taycan Turbo S", "Moving Forward", "2/3", "https://www.hwcgarage.com/en/vehicle/porsche-taycan-turbo-s-2022-noir-hbg28", "https://idchecklist.com/porsche-taycan-turbo-s-2/", "https://idchecklist.com/wp-content/uploads/2022/02/Porsche-Taycan-Turbo-S-id-1.jpg", "https://idchecklist.com/wp-content/uploads/2022/02/Porsche-Taycan-Turbo-S-Right.jpg", "https://idchecklist.com/wp-content/uploads/2022/02/Porsche-Taycan-Turbo-S-id-2.jpg"]];
const data=[
 // Toy-scaled plausible simulation figures, not real-world Mattel performance.
 [2020,'Hot Wheels','幻想赛车牵引车 · 涡轮 V8 模拟',540,780,1640,5.4,248,6500,6,[4.51,2.04,2.48,2.92,1.65,1.67],['265/45 R21','295/45 R21',21,21], '#07849f','#171b1d','冰海蓝绿 · 金纹赛车牵引车','spectraflame'],
 [2020,'Hot Wheels','幻想越野竞赛车 · 涡轮 V6 模拟',340,460,1500,5.9,205,6500,5,[4.20,1.98,1.92,2.66,1.58,1.60],['265/55 R18','275/55 R18',18,18],'#007f9b','#191c1c','海蓝越野 · 荧黄备胎灯','spectraflame'],
 [2020,'Freightliner','赛车牵引车 · 涡轮柴油机 模拟',820,2000,3800,7.7,215,4300,6,[5.35,2.24,2.36,3.48,1.82,1.86],['285/45 R20','315/45 R20',20,20],'#c5c4bc','#141619','裸锌银 · 10号雷纹竞速','zamac'],
 [1985,'DeLorean','影视虚构 2.85L V6 仿真',null,null,null,null,null,null,null,null,null,'#949087','#191b1e','暗银烟尘 · Dirty Time Machine','zamac'],
 [1995,'McLaren','6.1 L 自然吸气 V12 GTR 赛车模拟',600,680,1100,3.4,320,7500,6,[4.315,1.89,1.16,2.72,1.555,1.56],['265/35 R18','310/35 R19',18,19],'#202123','#191b1e','曜黑赤线 · 1号金圈 GTR','spectraflame'],
 [2020,'Porsche','双电机 AWD 综合输出模拟',null,null,null,null,null,null,null,null,null,'#222329','#17191e','曜黑白纹 · Safety Car','spectraflame']
];
export const CARS=roster.map(([id,key,code,sku,name,series,num,cat,ref,p1,p2,p3],i)=>{
 const [year,make,engine,ps,nm,kg,zero100,vmax,rpm,gears,d,ty,paint,wheel]=data[i],base=i===3?E.find(c=>c.key==='id-fxb44'):i===5?Y21.find(c=>c.key==='id-gtd65'):null;
 const [length,width,height,wheelbase,trackF,trackR]=d||[],[front,rear,rimF,rimR]=ty||[];
 const common={id,key,code,sku,physicalSku:sku,physicalEdition:sku,idReleaseYear:2022,name:name+' · id',short:name,make:make+' · Hot Wheels id',year,series:'id 限定',collection:'Hot Wheels id / 2022 / '+series+' '+num+' · '+sku,estimated:true,paint,wheel,trim:'#222327',sources:[['实体 SKU 目录',cat],['实体完整图录',ref],['实体照片 1',p1],['实体照片 2',p2],['实体照片 3',p3]]};
 if(base)return {...base,...common,engine:base.engine};
 return {...common,engine,layout:i===1?'四轮驱动':'后轮驱动',drive:i===1?'AWD':'RWD',gearbox:gears+' 速模拟变速箱',gears,shift:.19,ps,kw:Math.round(ps*.7355),nm,kg,zero100,vmax,rpm:{torque:[Math.round(rpm*.58),Math.round(rpm*.58)],power:[Math.round(rpm*.89),Math.round(rpm*.89)]},ratios:null,dims:{length,width,height,wheelbase,trackF,trackR},tyres:{front,rear,rimF,rimR},est:{lat:[.92,.92,.95,0,1.28][i],brake:[.94,.95,.94,0,1.22][i],down:[30,0,260,0,210][i],downAt:250,redline:rpm,front:[.52,.5,.51,0,.43][i],cda:[1.11,.94,1.58,0,.72][i]}};
});
export const PAINT=Object.fromEntries(CARS.map((c,i)=>[c.key,{id:c.id,number:'ID'+c.id,finishes:[
 {name:c.physicalSku+' · '+data[i][14],ink:c.paint,paint:c.paint,coat:idCoat(data[i][15]),art:1},
 {name:c.physicalSku+' · 模拟素色',ink:c.paint,paint:c.paint,coat:idCoat(data[i][15])},
 {name:c.physicalSku+' · 模拟钛银',ink:'#a0a4a6',paint:'#a0a4a6',coat:idCoat('metalflake')},
 {name:c.physicalSku+' · 模拟暗夜',ink:'#262b34',paint:'#262b34',coat:idCoat('spectraflame'),art:1}
]}]));
const W='#eeeee7',K='#17191d',B='#17a7b3',Y='#d3d957',R='#c1362d',S='#a2a1a0',O='#a45b38';
const badge=(a,z,y,c=W)=>{a.word('HW',z,y+.055,.046,c,{slant:1});a.word('id',z+.075,y,.068,c);};
const zig=(a,x,y,dx,dy,c)=>a.fill(c,[x,y],[x+dx*.76,y+dy],[x+dx*.45,y+dy*.12],[x+dx,y+dy*.15],[x+dx*.13,y-dy*.44]);
const H=(a,z,y,c=Y)=>{a.fill(c,[z-.30,y+.075],[z+.30,y+.04],[z+.08,y-.075],[z-.21,y-.055]);a.word('HOT WHEELS',z,y,.067,K,{slant:1});};
for(const f of PAINT['id-hbg11'].finishes.slice(0,2))f.coat=[0,0.158,0.09,0];
for(const f of PAINT['id-hbg24'].finishes.slice(0,2))f.coat=[0,0.15,0.082,0];
for(const f of PAINT['id-hbg27'].finishes.slice(0,2))f.coat=[0,0.149,0.083,0];
for(const f of PAINT['id-hbg28'].finishes.slice(0,2))f.coat=[0,0.163,0.091,0];
export const ART={
 'id-hbg11':[a=>{a.both(()=>{for(const y of [.38,.43,.49])a.line(Y,.021,[.55,y],[1.25,y],[1.59,y+.15],[2.14,y+.15]);a.line(Y,.033,[-2.07,1.36],[-1.32,1.36]);a.line(Y,.022,[-2.04,1.52],[-1.35,1.52]);H(a,-1.55,.96,Y);badge(a,1.57,.63,W);a.word('RIG HEAT',1.974,.725,.065,W);});a.top(()=>{for(const x of [-.18,.18]){a.line(Y,.11,[-2.14,x],[-1.28,x],[-.9,x]);a.line(W,.014,[-2.14,x*1.45],[-.92,x*1.45]);}});}],
 'id-hbg24':[a=>{a.both(()=>{for(let j=0;j<6;j++)for(let k=0;k<2;k++)a.fill((j+k)%2?Y:K,[-1.70+j*.22,.84+k*.10],[-1.48+j*.22,.84+k*.10],[-1.48+j*.22,.94+k*.10],[-1.70+j*.22,.94+k*.10]);H(a,1.24,.86,Y);a.word('DUNE DADDY',-.12,.749,.129,Y,{slant:1});badge(a,.738,.759,Y);});a.top(()=>{for(let j=0;j<4;j++)for(let k=0;k<4;k++){const z=-1.85+j*.17,x=-.45+k*.24;a.fill((j+k)%2?K:Y,[z,x],[z+.17,x],[z+.17,x+.24],[z,x+.24]);}H(a,-1.52,0,W);badge(a,1.789,0,Y);});}],
 'id-hbg25':[a=>{a.both(()=>{for(let j=0;j<4;j++){zig(a,-2.49+j*.29,.823,.786,.305,j%2?R:K);zig(a,.793+j*.281,.519,.631,.245,j%2?R:K);}
 a.fill(W,[-1.313,.613],[-.847,.613],[-.847,.989],[-1.313,.989]);a.word('10',-1.08,.802,.253,K,{slant:1});badge(a,-.653,.771,K);
 a.fill(K,[-.367,.386],[.712,.386],[.769,.653],[-.303,.653]);a.word('FREIGHTLINER',.193,.555,.089,W,{slant:1});a.word('HOT WHEELS',.184,.449,.06,R);
 });a.top(()=>{for(let j=0;j<5;j++)zig(a,-2.571+j*.146,-.18,.53,.924,j%2?R:K);a.fill(K,[-2.411,-.46],[-2.188,-.46],[-2.188,.46],[-2.411,.46]);a.word('FREIGHTLINER',-2.298,0,.101,W,{turn:Math.PI/2});});}],
 'id-hbg26':[a=>{const noise=(i,j)=>{let x=Math.sin(i*127.1+j*311.7)*43758.5453;return x-Math.floor(x);};a.both(()=>{a.fill('#494642',[-2.1,.20],[2.13,.20],[2.13,.35],[-2.1,.34]);a.fill('#716b60',[-2.0,.34],[-1.6,.38],[-.8,.35],[.2,.39],[1.0,.34],[1.7,.37],[2.12,.34],[2.12,.27],[-2,.28]);for(let j=0;j<420;j++){const z=(noise(j,1)-.5)*4.25,y=.26+noise(j,2)*.67;a.disc(['#676155','#7e786a','#a29a87','#555148'][j%4],z,y,.003+noise(j,3)*.007);}for(let j=0;j<680;j++){
   const rear=j%2===0,u=noise(j,11),v=noise(j,12),z=(rear?1.13:-1.49)+u*.944-.155,y=.286+v*v*(.135+.407*u);
   a.disc(['#89775d','#51493c','#ae9c79','#645b4d'][j%4],z,y,.003+noise(j,13)*.012*(1-v*.57));
  }
  badge(a,-.096,.596,K);});a.top(()=>{for(let j=0;j<470;j++){const x=(noise(j,4)-.5)*1.72,z=(noise(j,5)-.5)*4.25;a.disc(['#787264','#a8a18d','#5f5b50'][j%3],z,x,.003+noise(j,6)*.006);}});a.tail(()=>{for(let j=0;j<270;j++)a.disc(j%2?'#574e41':'#85765f',(noise(j,14)-.5)*1.63,.232+noise(j,15)*.282,.004+noise(j,16)*.011);
  a.fill(K,[-.233,.469],[.233,.469],[.233,.659],[-.233,.659]);a.fill('#ede7cd',[-.214,.489],[.214,.489],[.214,.642],[-.214,.642]);a.word('OUTATIME',0,.552,.058,'#263452');a.word('CALIFORNIA',0,.613,.023,R);});}],
 'id-hbg27':[a=>{a.both(()=>{const r=.052;a.line(R,r,[-1.10,.590],[-.70,.632],[.36,.755],[.62,.765],[.98,.685]);a.fill(R,[1.42,.850],[1.56,.850],[1.70,.690],[1.58,.670]);
 a.fill(W,[-.965,.150],[-.560,.150],[.02,.330],[-.330,.300],[-.560,.385],[-.965,.385]);a.line(W,.022,[-.10,.300],[.99,.455]);a.word('1',-.80,.262,.170,K);
 a.word('McLaren',.10,.585,.140,W,{slant:1});a.word('F1',.13,.452,.080,R,{slant:1});a.word('HOT WHEELS',.72,.530,.044,O,{slant:1});badge(a,-.68,.455,W);});
 a.top(()=>{for(const s of [-1,1]){a.line(R,.050,[-2.05,.20*s],[-1.90,.245*s],[-1.36,.352*s]);a.line(W,.018,[-2.05,.165*s],[-1.90,.208*s],[-1.36,.313*s]);a.line(R,.050,[-.46,.215*s],[.18,.205*s]);}});}],
 'id-hbg28':[a=>{a.both(()=>{for(let j=0;j<4;j++){const z=-1.67+j*.83;a.fill(W,[z,.92],[z+.43,.92],[z+.65,.55],[z+.24,.55]);}a.word('SAFETY CAR',.277,.415,.103,'#fa4347',{slant:1});badge(a,-.628,.408,W);});a.top(()=>{a.fill(W,[-2.28,-.77],[-1.20,-.83],[-.92,-.39],[-.92,.39],[-1.20,.83],[-2.28,.77]);a.line(R,.08,[-2.30,0],[2.21,0]);});a.tail(()=>{a.word('P O R S C H E',0,.567,.057,S);});}]
};
