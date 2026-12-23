// 2006 Kalifornia Kustoms six verified loose physical editions, separate from wave A.
// Dimensions and dynamics are game estimates, not OEM or measured casting dimensions.
const rows=[
 ['H2984','H2984-karman-ghia-purple','V00',1966,'Volkswagen','Karmann Ghia','#53149a','#f3e7c9',[4.20,1.69,1.45,2.48,1.36,1.37],['195/58 R16','205/55 R16',16,16],95,130,870,12,165,'rear',[.10,.22,.22,0]],
 ['J0409','J0409-49-merc-champagne-mtflk-copper','V01',1949,'Mercury','Mercury Custom','#de6b18','#f2e4c9',[5.23,1.99,1.43,3.00,1.60,1.49],['225/65 R16','225/65 R16',16,16],215,390,1650,10,185,null,[.13,.17,.18,0]],
 ['J2815','J2815-34-ford-mtflk-red','V02',1934,'Ford','Ford Roadster','#ba2529','#e6ce8b',[4.28,1.77,1.46,2.60,1.40,1.44],['185/65 R15','235/65 R16',15,16],245,370,1180,6.8,195,null,[.14,.15,.17,0]],
 ['J2816','J2816-51-merc-satin-red','V03',1951,'Mercury','Hirohata Merc','#e8471b','#f5e3ae',[5.28,2.05,1.44,3.02,1.60,1.48],['225/65 R16','225/65 R16',16,16],230,390,1640,9.5,185,null,[.14,.16,.19,0]],
 ['J2820','J2820-52-chevy-black','V04',1952,'Chevrolet','Chevy Custom','#181719','#eee3c8',[4.94,1.90,1.57,3.01,1.53,1.53],['215/55 R17','235/55 R17',17,17],245,420,1500,8.0,198,'front',[-1,.08,.20,0]],
 ['G7407','G7407-94-camaro-jack-baldwin-blue-white','V05',1994,'Chevrolet','Camaro Baldwin Race','#1768c8','#ededed',[4.88,2.09,1.38,2.87,1.59,1.62],['285/45 R17','345/45 R18',17,18],520,650,1330,4.6,282,null,[-1,.10,.24,0]]
];
const metadata = [
 ['3b35debe-df9b-45da-83f3-9826e6547ace', '4db46fc6-226e-45d6-95cd-37c85239101f'],
 ['ef16a1b1-695f-48ea-97b3-d20cf3aeb3ce', '179225bf-6e24-404f-be51-249ab47240c2'],
 ['4227abeb-aff5-4e8c-af96-4ca80fbf33c0', '370d7dd5-a63f-4d13-a6be-5aa828933c11'],
 ['9e9a2b63-044f-44fc-9e07-88ab6716a5cc', '9a293c27-0f6a-42ba-8d11-47a2ff30aa98'],
 ['aff330d0-a909-4470-910c-fefb0b5c1de8', 'a61c5c6f-8f50-41a1-9b60-a55c7b8d431e'],
 ['b7ff09f4-ca7b-4418-bbb1-3581914dbe8e', '88d81779-8697-41ae-9b41-84e5def41294']
];
export const CARS=rows.map((r,i)=>{const [sku,physicalEdition,code,year,make,short,paint,trim,d,t,ps,nm,kg,zero100,vmax,opener]=r,[length,width,height,wheelbase,trackF,trackR]=d,[front,rear,rimF,rimR]=t;
 return {id:2606+i,key:'hundred-'+sku.toLowerCase(),code,physicalSku:sku,physicalEdition,hundredReleaseYear:2006,year,series:'100% 限定',collection:'Hot Wheels 100% / Kalifornia Kustoms 2006 · '+sku,
 name:short+' · 100%',short,make:make+' · Hot Wheels 100%',estimated:true,engine:i===0?'水平对置四缸 · 游戏估算':'V8 · 游戏估算',layout:i===0?'后置后驱':'前置后驱',drive:'RWD',gearbox:'手动 · 仿真',gears:i===5?5:4,shift:.30,ps,kw:Math.round(ps*.7355),nm,kg,zero100,vmax,rpm:{torque:[3400,3400],power:i===5?[6100,6100]:[5200,5200]},ratios:null,dims:{length,width,height,wheelbase,trackF,trackR},tyres:{front,rear,rimF,rimR},est:{lat:i===5?1.04:.78,brake:i===5?1.04:.83,down:i===5?.14:0,downAt:250,redline:i===5?7300:6100,front:i===0?.42:.54,cda:i===0?undefined:i===5?.84:1.03},paint,trim,wheel:'#c9cacc',
 ...(opener?{open:{name:opener==='rear'?['打开后机盖','关闭后机盖']:['打开机盖','关闭机盖'],view:opener==='rear'?3:1,angle:opener==='rear'?-1.04:1.04,...(opener==='rear'?{shot:{a:Math.PI-.66,R:8.2,h:2.6,y:.76,z:.25,f:[.45,.78]}}:{shot:{a:.88,R:8.9,h:2.9,y:.78,z:-.24,f:[.45,.78]}})}}:{}),
 sources:[['实物系列','https://hwcollectorsnews.com/2006-kalifornia-kustoms/'],['实物目录','https://southtexasdiecast.com/hwguide/hwbox.html'],...(metadata[i]?[['实物款号','https://hwcollectorsnews.com/Variation/Details/'+metadata[i][0]],['实体模具','https://hwcollectorsnews.com/Castings/Details/'+metadata[i][1]]]:[])],dimensionNote:'依据实物照片投影比例估算；非原车测量尺寸'};
});
export const PAINT=Object.fromEntries(CARS.map((c,i)=>[c.key,{id:c.id,number:'HW100-'+c.physicalSku,atlas:{half:Math.max(2.4,c.dims.length*.56),y:Math.min(1,1.55/c.dims.height),side:c.dims.width*.34},finishes:[
 {name:c.physicalSku+' 原厂实体漆',paint:c.paint,ink:c.paint,coat:rows[i].at(-1),art:1},
 {name:c.physicalSku+' 模拟素色',paint:c.paint,ink:c.paint,coat:rows[i].at(-1)},
 {name:c.physicalSku+' 模拟深蓝',paint:'#243b74',ink:'#243b74',coat:[.16,.10,.18,0]},
 {name:c.physicalSku+' 模拟铂银',paint:'#b1b4b5',ink:'#b1b4b5',coat:[.11,.22,.16,0]}
]}]));
const ivory='#efdbab',chrome='#d8d8ce',gold='#ffd257',flame='#f74d24',dark='#20171c';
export const ART={
 'hundred-h2984':[a=>a.both(()=>a.line(chrome,.012,[-1.75,.56],[-.67,.57],[.04,.60],[.84,.61],[1.79,.62]))],
 'hundred-j0409':[a=>{a.both(()=>a.fill('#d7bd8b',[-2.57,.82],[-2.10,.82],[2.58,.82],[2.59,1.62],[-2.57,1.62]));a.top(()=>{a.fill('#d7bd8b',[-2.60,-1.02],[2.62,-1.02],[2.62,1.02],[-2.60,1.02]);for(const s of [-1,1])a.line('#8d415f',.015,[-2.12,0],[-1.88,s*.17],[-1.58,s*.10],[-1.25,s*.28],[-1.06,s*.12],[-.88,0]);});}],
 'hundred-j2815':[a=>a.both(()=>{a.fill(ivory,[-1.33,1.01],[-.92,1.02],[.68,1.03],[1.14,.93],[1.30,.76],[.87,.54],[.42,.39],[-.64,.40],[-1.15,.57],[-1.40,.70]);a.line('#216b7c',.022,[-1.33,1.01],[-.92,1.02],[.68,1.03],[1.14,.93]);a.line(gold,.008,[-1.33,.993],[-.92,1.003],[.68,1.013],[1.14,.913]);})],
 'hundred-j2816':[a=>a.both(()=>{a.fill(ivory,[-1.10,.32],[-.95,.46,-.72,.55,-.46,.56],[.08,.57],[.53,.56,.79,.49,1.05,.36],[.99,.30],[-.86,.30]);for(let i=0;i<3;i++){const y=.35+i*.065,x=-1.02+i*.04,tip=.87-i*.11;a.fill('#ce4923',[x,y],[x+.18,y+.058,x+.43,y+.055,x+.66,y+.008],[x+.83,y-.005,x+.99,y+.052,tip,y+.020],[tip-.24,y-.027,tip-.48,y-.015,x+.69,y-.016],[x+.46,y-.033,x+.24,y+.014,x,y]);a.line(gold,.008,[x,y+.017],[x+.18,y+.067,x+.43,y+.063,x+.66,y+.016],[x+.83,y+.008,x+.99,y+.060,tip,y+.029]);}})],
 'hundred-j2820':[a=>{const blaze=(x,y,len)=>{const pts=[[x,y+.07],[x+.18,y+.15,x+.43,y+.14,x+.58,y+.045],[x+.73,y-.02,x+.91,y+.07,x+len,y+.02],[x+.96,y-.04,x+.70,y-.03,x+.58,y-.014],[x+.41,y-.045,x+.27,y+.035,x+.08,y-.02],[x-.03,y-.04,x-.09,y+.03,x,y+.07]];a.fill('#f5ad49',...pts);a.fill('#e22d20',[x+.025,y+.07],[x+.19,y+.12,x+.40,y+.11,x+.55,y+.049],[x+.76,y+.003,x+.86,y+.058,x+len-.10,y+.023],[x+.90,y-.018,x+.71,y-.013,x+.58,y+.005],[x+.42,y-.027,x+.28,y+.048,x+.10,y-.002],[x+.025,y+.005,x-.01,y+.03,x+.025,y+.07]);};
 a.both(()=>{for(const x of[-2.12,.62])for(let i=0;i<3;i++)blaze(x+i*.025,.38+i*.133,1.31-i*.03);});
 a.top(()=>{for(const s of[-1,1]){a.fill('#f2a549',[-2.35,s*.31],[-2.17,s*.52,-2.01,s*.38,-1.92,s*.20],[-1.79,s*.03,-1.60,s*.32,-1.30,s*.16],[-1.49,s*.06,-1.66,s*.02,-1.86,s*.09],[-2.08,s*.12,-2.14,s*.27,-2.35,s*.20]);a.fill('#ce3224',[-2.32,s*.30],[-2.17,s*.47,-2.03,s*.34,-1.92,s*.21],[-1.80,s*.08,-1.61,s*.26,-1.44,s*.16],[-1.66,s*.08,-1.86,s*.12,-2.00,s*.16],[-2.12,s*.20,-2.16,s*.31,-2.32,s*.23]);}});}],
 'hundred-g7407':[a=>{a.both(()=>{a.fill('#f3eada',[-1.95,.35],[2.40,.35],[2.40,.87],[.70,.82],[-1.93,.86]);a.fill('#fff4df',[-1.65,.55],[-1.41,.73,-1.15,.83,-.91,.74],[-.55,.59,-.40,.74,-.17,.78],[.05,.78,.18,.72,.32,.68],[.57,.65,.72,.60,.84,.53],[.62,.48,.32,.44,.12,.43],[-.42,.45,-.71,.38,-1.10,.44],[-1.38,.46,-1.55,.53,-1.65,.55]);
 a.fill('#bb1424',[-1.59,.55],[-1.40,.71,-1.16,.79,-.92,.71],[-.57,.57,-.40,.72,-.17,.75],[.05,.75,.18,.70,.32,.65],[.56,.62,.65,.58,.77,.53],[.58,.49,.32,.46,.12,.46],[-.42,.47,-.71,.41,-1.10,.46],[-1.35,.48,-1.52,.54,-1.59,.55]);
 a.word('HOT WHEELS',-.37,.602,.122,gold,{slant:1,squash:.91});
 a.word('1',.75,.56,.30,'#f3eee6',{slant:1});a.word('1',.75,.56,.255,'#1a1a1c',{slant:1});a.line('#e64330',.022,[-2.11,.33],[2.31,.33]);a.line('#255db4',.018,[-2.10,.30],[2.30,.30]);});a.top(()=>{a.fill('#fff1cf',[-2.15,-.08],[-1.97,-.45,-1.63,-.49,-1.43,-.24],[-1.26,-.12,-1.16,-.35,-1.08,-.02],[-1.17,.32,-1.33,.42,-1.55,.37],[-1.87,.42,-2.07,.22,-2.15,-.08]);
 a.fill('#c92529',[-2.10,-.08],[-1.94,-.40,-1.65,-.43,-1.45,-.22],[-1.27,-.10,-1.19,-.30,-1.13,-.02],[-1.21,.27,-1.35,.37,-1.56,.32],[-1.86,.37,-2.03,.19,-2.10,-.08]);
 a.word('HOT WHEELS',-1.62,0,.12,gold,{slant:1,turn:-Math.PI/2,squash:.88});a.word('1',.10,0,.38,'#db3a30');});}]
};
