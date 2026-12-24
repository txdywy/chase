// Six exact 2006 Kalifornia Kustoms physical editions. Road dynamics are estimates,
// with toy-scale silhouette matched to published photographs rather than OEM dimensions asserted.
const castings=[
 ['H2988','H2988-70-mach-1-mustang-lt-olive-green','U00',1970,'Ford','Mustang Mach 1','#aebd80','#252529',[4.72,1.95,1.34,2.72,1.58,1.58],['235/48 R18','255/46 R18',18,18],300,510,1550,6.4,233,'1970-ford-mustang-boss-2006-vert-h2988','1970-ford-mustang-78mm-2000','78mm casting','metalflake'],
 ['J2807','J2807-70-el-camino-white','U01',1970,'Chevrolet','El Camino SS 454','#f0eddf','#eeeae0',[5.26,2.00,1.40,2.96,1.63,1.63],['235/50 R18','255/50 R18',18,18],365,590,1780,6.5,218,'1970-chevy-el-camino-2006-blanc-j2807','1970-el-camino-78mm-1999','78mm casting','pearl'],
 ['J2811','J2811-66-gto-dk-blue','U02',1966,'Pontiac','GTO','#1d44ce','#e9e8d8',[5.12,1.99,1.38,2.84,1.61,1.61],['235/48 R18','265/44 R18',18,18],335,580,1620,6.8,218,'66-pontiac-gto-2006-bleu-j2811','66-pontiac-gto-78mm-2005','78mm casting','metalflake'],
 ['J2814','J2814-67-shelby-gt500-white','U03',1967,'Ford','Shelby GT500','#f4f2e8','#1c1d1c',[4.67,1.94,1.35,2.74,1.56,1.57],['225/50 R18','245/49 R18',18,18],355,570,1590,6.0,230,'67-shelby-gt500-2006-blanc-j2814','67-mustang-gt500-70mm-2000','70mm casting','solid'],
 ['J2818','J2818-67-corvette-red','U04',1967,'Chevrolet','Corvette Stingray 427','#c82128','#b9bcb9',[4.42,1.94,1.24,2.49,1.57,1.58],['225/45 R18','245/45 R18',18,18],390,620,1450,5.4,245,'67-corvette-2006-rouge-j2818','67-corvette-stingray-69mm-1998','69mm casting','metalflake'],
 ['J2819','J2819-70-firebird-pearl-white','U05',1970,'Pontiac','Firebird Trans Am','#f0eee5','#eeeae0',[4.83,1.96,1.335,2.76,1.58,1.59],['235/48 R18','255/46 R18',18,18],345,575,1620,6.7,228,'1970-firebird-ta-2006-blanc-j2819','1970-firebird-t-a-78mm-2000','78mm casting','pearl']
];
const source='https://hwcollectorsnews.com/2006-kalifornia-kustoms/';
const exactPhotos={
 H2988:'https://images.hwcollectorsnews.com/images/Variation/wm/1970%20Ford%20Mustang%20(Boss%20429)-25579-906f99b6.jpg?v=',
 J2807:'https://images.hwcollectorsnews.com/images/Variation/wm/1970%20El%20Camino-25847-4b6a2679.jpg?v=',
 J2811:'https://images.hwcollectorsnews.com/images/Variation/wm/66%20Pontiac%20GTO-19274-835871f5.jpg?v=',
 J2814:'https://images.hwcollectorsnews.com/images/Variation/wm/67%20Mustang%20GT500-25848-1053fe5a.jpg?v=',
 J2818:'https://images.hwcollectorsnews.com/images/Variation/wm/67%20Corvette%20Stingray-19200-993a62f7.jpg?v=',
 J2819:'https://warmwheels.b-cdn.net/wiki/b/b4/Kalifornia_Kustoms_2006__2770_Firebird_China_J2819.jpg'
};
export const CARS=castings.map((a,i)=>{const [sku,physicalEdition,code,year,make,short,paint,trim,d,t,ps,nm,kg,zero100,vmax,hwc,hcn,dimNote,finish]=a; const [length,width,height,wheelbase,trackF,trackR]=d,[front,rear,rimF,rimR]=t;return {
 id:2600+i,key:'hundred-'+sku.toLowerCase(),code,physicalSku:sku,physicalEdition,hundredReleaseYear:2006,year,series:'100% 限定',collection:'Hot Wheels 100% / Kalifornia Kustoms 2006 · '+sku,
 name:short+' · 100%',short,make:make+' · Hot Wheels 100%',estimated:true,engine:'大排量 V8 · 游戏估算',layout:'前置后驱',drive:'RWD',gearbox:'4 速手动 · 仿真',gears:4,shift:.30,ps,kw:Math.round(ps*.7355),nm,kg,zero100,vmax,rpm:{torque:[3600,3600],power:[5400,5400]},ratios:null,dims:{length,width,height,wheelbase,trackF,trackR},tyres:{front,rear,rimF,rimR},est:{lat:.85+(i===4?.07:0),brake:.9,down:0,downAt:250,redline:6200,front:.53,cda:i===0?undefined:i===4?.78:1.01},paint,trim,wheel:'#c7c8c8',open:{name:['开机盖','关机盖'],view:1,angle:sku==='J2818'?-.95:1.04},sources:[['实物款号 / 照片','https://www.hwcgarage.com/en/vehicle/'+hwc],['原始系列工艺与配色',source],['实体模具和开盖','https://hwcollectorsnews.com/'+hcn+'/'],['实体照片',exactPhotos[sku]],...(sku==='J2818'?[['同模实物前铰链照片','https://blogger.googleusercontent.com/img/a/AVvXsEh-VBt___qXCIgpgZqIPRZEIxYEy2v4lxYlqboXIv_DpUjWllmNxYo89t5ZyhfwW-fnkA6O35b_v9Yx3vm6CFEq4lc73kPzT9tXWwpXJGqgU2zSKkC65LppK8hVjOmPXTIhJknDwU3Q7I2kdeannFxUtcKWMqWddxIFyo5198uTIKsurdU6zNxy1Bd5=s974']]:[])],dimensionNote:dimNote+' · 游戏尺寸从模型比例估算'
 };});
const coats={'metalflake':[.14,.10,.18,0],'pearl':[.065,.39,.17,0],'solid':[-1,.10,.17,0]};
export const PAINT=Object.fromEntries(CARS.map((c,i)=>[c.key,{id:c.id,number:'HW100-'+c.physicalSku,finishes:[
 {name:c.physicalSku+' 原厂实体漆',paint:c.paint,ink:c.paint,coat:coats[castings[i].at(-1)],art:1},
 {name:c.physicalSku+' 模拟素色',paint:c.paint,ink:c.paint,coat:coats[castings[i].at(-1)]},
 {name:c.physicalSku+' 模拟深蓝',paint:'#253e75',ink:'#253e75',coat:[.16,.1,.18,0]},
 {name:c.physicalSku+' 模拟铂银',paint:'#b2b5b7',ink:'#b2b5b7',coat:[.11,.22,.16,0]}
]}]));
const B='#122e86',R='#bd142b',K='#151619',S='#b9bec2',W='#f6f4ed';
const stripes=(api,c,segments,span=.26)=>api.top(()=>{for(const [a,b] of segments){api.fill(c,[a,-span],[b,-span],[b,span],[a,span]);}});
export const ART={
 'hundred-h2988':[({top,both,fill,word,line})=>{top(()=>fill(K,[-2.18,-.63],[-.85,-.66],[-.85,.66],[-2.18,.63]));both(()=>{fill('#777976',[-2.03,.32],[2.10,.32],[2.08,.395],[-2.03,.39]);word('MACH 1',-.95,.39,.053,K);});}],
 'hundred-j2807':[a=>{a.top(()=>{for(const s of[-1,1])a.fill(R,[-2.36,s*.028],[-.98,s*.028],[-.96,s*.34],[-2.34,s*.39]);});}],
 'hundred-j2811':[({both,line})=>both(()=>line(S,.015,[-2.37,.67],[2.20,.67]))],
 'hundred-j2814':[a=>{a.top(()=>{for(const s of[-1,1])for(const [x,y] of [[-2.13,-.76],[-.26,1.03],[1.42,2.37]])a.fill(B,[x,s*.033],[y,s*.033],[y,s*.24],[x,s*.24]);});a.both(()=>{a.line(B,.036,[-2.05,.32],[1.93,.32]);a.line(B,.011,[-2.05,.38],[1.93,.38]);a.word('G.T.500',-.75,.35,.067,B);});}],
 'hundred-j2818':[a=>{a.top(()=>a.fill(K,[-1.8,-.19],[-.66,-.19],[-.66,.19],[-1.8,.19]));a.both(()=>a.word('427',-1.18,.65,.046,S));}],
 'hundred-j2819':[a=>{stripes(a,'#1c6ab1',[[-2.15,-.78],[-.22,.89],[1.52,2.24]],.27);a.both(()=>a.word('TRANS AM',-1.09,.63,.055,'#1d6aaf'));}]
};
