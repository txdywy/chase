// 2008 Hot Wheels 100% 40th Anniversary exact physical releases, separate pack.
// All dimensions, driving figures and unobserved details are gameplay estimates.
const rows=[
 ['M1677','M1677-volkswagen-truck-black-flames','W00',1964,'Volkswagen','T1 Pickup Surf Truck','#c9d4d9','#28282a',[4.30,1.77,1.68,2.56,1.44,1.38],['205/55 R16','215/55 R16',16,16],90,145,1210,14,150,false,[.06,.29,.20,0],'volkswagen-truck-2008-noir-m1677','?page_id=64907&preview=true','vwpickuptruck'],
 ['M1678','M1678-69-chevelle-orange','W01',1969,'Chevrolet','Chevelle SS 396','#cf531c','#ecdfc4',[4.92,2.02,1.60,2.85,1.56,1.57],['225/55 R17','235/55 R17',17,17],350,565,1570,6.1,226,true,[.17,.12,.16,0],'69-chevy-chevelle-2008-orange-m1678','chevrolet-chevelle-1969-77mm-1999/','69chevelle'],
 ['M1679','M1679-70-nova-gold','W02',1970,'Chevrolet','Nova 350','#ba9925','#242425',[4.83,1.88,1.48,2.87,1.53,1.55],['215/55 R17','235/55 R17',17,17],300,475,1430,6.5,215,true,[.16,.14,.17,0],'70-chevy-nova-2008-dore-m1679','70-chevy-nova-73mm-2008/','70novacoupe'],
 ['M1680','M1680-53-cadillac-blue','W03',1953,'Cadillac','Biarritz Custom Convertible','#729bac','#f2ecdc',[5.71,2.00,1.43,3.15,1.59,1.46],['225/65 R16','225/65 R16',16,16],205,405,2050,10.9,175,true,[.14,.22,.20,0],'53-cadillac-2008-bleu-m1680','1953-biarritz-80mm-2002/','53cadillac'],
 ['M1681','M1681-70-superbird-purple','W04',1970,'Plymouth','Superbird','#8e259b','#414246',[5.52,1.96,1.74,2.87,1.59,1.61],['225/58 R17','255/55 R17',17,17],410,650,1730,6.0,258,false,[.13,.14,.19,0],'1970-plymouth-superbird-2008-rose-m1681','70-plymouth-superbird-85-mm-1998/','70superbird'],
 ['M1683','M1683-70-challenger-trans-am-yellow','W05',1970,'Dodge','Challenger T/A 340','#e7c222','#252525',[4.82,2.01,1.45,2.82,1.57,1.57],['225/55 R17','245/55 R17',17,17],290,465,1550,6.8,217,true,[-1,.07,.19,0],'70-dodge-challenger-trans-am-2008-jaune-m1683','70-dodge-charger-70mm-2002/','70dodgechallenger'],
];
export const CARS=rows.map((r,i)=>{const [sku,physicalEdition,code,year,make,short,paint,trim,d,t,ps,nm,kg,zero100,vmax,hood,coat,hwc,hcn,st]=r,[length,width,height,wheelbase,trackF,trackR]=d,[front,rear,rimF,rimR]=t;
 return {id:2612+i,key:'hundred-'+sku.toLowerCase(),code,physicalSku:sku,physicalEdition,hundredReleaseYear:2008,year,series:'100% 限定',collection:'Hot Wheels 100% / 40th Anniversary 2008 · '+sku,name:short+' · 100%',short,make:make+' · Hot Wheels 100%',estimated:true,engine:i===0?'水平对置四缸 · 游戏估算':'V8 · 游戏估算',layout:i===0?'后置后驱':'前置后驱',drive:'RWD',gearbox:'手动 · 仿真',gears:4,shift:.30,ps,kw:Math.round(ps*.7355),nm,kg,zero100,vmax,rpm:i===3?{torque:[2700,2700],power:[4300,4300]}:{torque:[3400,3400],power:[5200,5200]},ratios:null,dims:{length,width,height,wheelbase,trackF,trackR},tyres:{front,rear,rimF,rimR},est:{lat:i===0?.74:i===3?.73:.88,brake:i===3?.75:.90,down:0,downAt:250,redline:i===3?5000:6100,front:i===0?.43:.55,cda:i===0?undefined:i===4?.82:1.01},paint,trim,wheel:'#c9cacc',
 ...(hood?{open:{name:['打开机盖','关闭机盖'],view:1,angle:1.04,shot:{a:.88,R:i===3?9.5:8.9,h:2.9,y:.78,z:-.24,f:[.45,.78]}}}:{}),sources:[['实物款号和照片','https://www.hwcgarage.com/en/vehicle/'+hwc],['实体模具','https://hwcollectorsnews.com/'+hcn],['实物档案','https://southtexasdiecast.com/hwguide/hwbox.html'],['实物图片与车身细节','https://t-hunted.blogspot.com/2021/12/hot-wheels-100-comemorativos-de-40-anos.html']],dimensionNote:'实体照片投影比例估算；非原车测量尺寸'};
});
export const PAINT=Object.fromEntries(CARS.map((c,i)=>[c.key,{id:c.id,number:'HW100-'+c.physicalSku,atlas:{half:Math.max(2.4,c.dims.length*.56),y:Math.min(1,1.55/c.dims.height),side:c.dims.width*.34},finishes:[
 {name:c.physicalSku+' 原厂实体漆',paint:c.paint,ink:c.paint,coat:rows[i][16],art:1},
 {name:c.physicalSku+' 模拟素色',paint:c.paint,ink:c.paint,coat:rows[i][16]},
 {name:c.physicalSku+' 模拟深蓝',paint:'#243b74',ink:'#243b74',coat:[.16,.10,.18,0]},
 {name:c.physicalSku+' 模拟铂银',paint:'#b1b4b5',ink:'#b1b4b5',coat:[.11,.22,.16,0]}
]}]));
const silver='#d8d9d8',white='#f0eee8',red='#8e2026',black='#151617';
export const ART={
 'hundred-m1677':[a=>{a.both(()=>{a.fill(black,[-2.2,.91],[2.18,.91],[2.18,1.65],[-2.2,1.65]);
 a.fill(black,[-2.00,.90],[-1.73,.90],[-1.36,.83],[-1.21,.71],[-1.30,.56],[-1.56,.53],[-1.66,.45],[-1.94,.49]);
 // Flame fingers rise from the front black scallop and stream rearwards, alternating cream interiors and red outline.
 for(let i=0;i<4;i++){const y=.54+i*.089,x=-1.56+i*.08,tip=1.95-i*.27;a.fill(black,[x,y+.055],[x+.36,y+.091,x+.62,y+.065,x+.76,y+.012],[x+1.01,y-.014,x+1.2,y+.068,x+1.47,y+.068],[x+1.75,y+.071,tip-.18,y+.017,tip,y+.032],[tip-.34,y-.041,tip-.95,y-.026,x+1.19,y-.041],[x+.83,y-.055,x+.44,y+.014,x,y-.006]);a.line(red,.021,[x,y+.054],[x+.36,y+.091,x+.62,y+.065,x+.76,y+.012],[x+1.01,y-.014,x+1.2,y+.068,x+1.47,y+.068],[x+1.75,y+.071,tip-.18,y+.017,tip,y+.032],[tip-.34,y-.041,tip-.95,y-.026,x+1.19,y-.041],[x+.83,y-.055,x+.44,y+.014,x,y-.006]);a.line('#f0eaea',.011,[x+.22,y+.038],[x+.58,y+.018],[x+1.06,y+.036],[tip-.23,y+.023]);}});
 a.top(()=>a.fill(black,[-2.13,-.89],[2.13,-.89],[2.13,.89],[-2.13,.89]));}],
 'hundred-m1678':[a=>{a.top(()=>{for(const s of [-1,1])for(const [x,y] of [[-2.37,-.87],[1.23,2.36]]){a.fill(white,[x,s*.045],[x,s*.27],[y,s*.27],[y,s*.045]);a.line(silver,.018,[x,s*.295],[y,s*.295]);}});a.both(()=>{a.word('SS',-1.10,.59,.085,white);a.word('396',-1.10,.53,.045,white);});}],
 'hundred-m1679':[a=>a.both(()=>{a.line(silver,.016,[-2.32,.88],[2.31,.88]);a.word('350',-1.35,.70,.038,black);a.word('NOVA',.98,.70,.046,black);})],
 'hundred-m1680':[a=>a.both(()=>a.line(silver,.012,[-2.45,.53],[-1.64,.59],[1.12,.59],[2.45,.53]))],
 'hundred-m1681':[a=>a.both(()=>a.word('Plymouth',2.01,.63,.12,silver,{slant:1,squash:.93}))],
 'hundred-m1683':[a=>{a.top(()=>a.fill(black,[-2.36,-.69],[-.75,-.69],[-.75,.69],[-2.36,.69]));a.both(()=>{a.fill(black,[-2.24,.68],[-1.66,.76],[-.66,.785],[.62,.81],[1.18,.875],[1.45,.78],[1.15,.65],[.45,.67],[-1.15,.668],[-2.24,.65]);a.line('#e5c23a',.014,[-2.20,.767],[-.65,.795],[.65,.82],[1.18,.87],[1.43,.78]);a.word('T/A',-.73,.722,.062,'#edc727',{slant:1});a.word('340 SIX PAK',-.79,.58,.048,black,{slant:1});});}]
};
