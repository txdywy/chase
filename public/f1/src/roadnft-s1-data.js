// NFT Garage Series 1 (physical 2022 redemptions). Mattel's official finish
// descriptions and photographs of actual loose cars informed the decals.
// Fantasy castings have explicitly estimated full-scale simulator properties.
const mattel='https://community.creations.mattel.com/news/hot-wheels/public-news-stories/all-the-physical-cars-from-hot-wheels-nft-garage-drops-r2101/';
const catalog='https://catalog.hwcollectorsnews.com/SeriesDefinitions/Details/1612';
const make=(id,sku,name,short,code,year,paint,wheel,dims,tyres,ps,nm,kg,vmax,zero100,engine,layout,ref,options={})=>({
 key:'nft-'+sku.toLowerCase(),id,code,name: name+' · NFT',short,make:options.make||'Hot Wheels · NFT',year,
 series:'NFT 限定',collection:'NFT GARAGE / SERIES 1 · '+sku+' (2022)',estimated:!options.real,
 engine,layout,gearbox:options.real?'6 速手动':'模拟 6 速序列式',drive:'RWD',gears:6,shift:.18,
 ps,kw:Math.round(ps*.7355),nm,kg,zero100,vmax,rpm:{torque:[4400,4600],power:[5900,6500]},ratios:null,
 dims:{length:dims[0],width:dims[1],height:dims[2],wheelbase:dims[3],trackF:dims[4],trackR:dims[5]},
 tyres:{front:tyres[0],rear:tyres[1],rimF:tyres[2],rimR:tyres[3]},
 est:{lat:options.lat||.99,brake:options.brake||1.0,down:options.down||0,downAt:250,redline:6800,front:options.front||.48,cda:options.cda||.85},
 paint,trim:options.trim||'#15171a',wheel,sources:[['Mattel · NFT Garage 实物装饰与轮圈规格',mattel],['实物目录与款号',catalog],['实物照片 · '+sku,'https://www.hwcgarage.com/en/vehicle/'+ref],...(options.sources||[])]
});
export const CARS=[
 make(901,'HLP65','Bone Shaker','Bone Shaker','BSH',2006,'#d51320','#131417',[4.07,1.90,1.46,3.00,1.48,1.46],['245/55 R18','345/50 R19',18,19],510,680,1110,225,4.0,'模拟机械增压 V8','前置后驱','bone-shaker-2022-marron-hlp65',{lat:.83,brake:.82,cda:1.0,front:.48}),
 make(902,'HLP64','雪佛兰 Camaro SS','Camaro SS','CMR',2018,'#ff771c','#c4c7cb',[4.784,1.898,1.330,2.812,1.601,1.592],['245/40 R20','275/35 R20',20,20],461,617,1671,290,4.3,'6.2 L LT1 自然吸气 V8','前置后驱','18-camaro-ss-2022-orange-hlp64',{real:true,make:'Chevrolet · Hot Wheels NFT',lat:1.01,brake:1.08,cda:.78,front:.53,sources:[['Chevrolet 2018 Camaro 规格（SS）','https://media.chevrolet.com/media/us/en/chevrolet/vehicles/camaro/2018.html']]}),
 make(903,'HLP61','Twin Mill','Twin Mill','TWM',1969,'#e9db11','#c0c3c8',[4.86,2.03,1.04,3.10,1.60,1.65],['260/40 R19','325/43 R20',19,20],970,1100,1570,310,3.0,'模拟双机械增压 V8','前中置后驱','twin-mill-2022-jaune-hlp61',{lat:.97,brake:.99,cda:.79,trim:'#b9bbbf'}),
 make(904,'HLP63','Mach Speeder','Mach Speeder','MCH',2018,'#ff641c','#151821',[4.74,2.04,1.07,2.78,1.70,1.72],['265/30 R20','305/30 R21',20,21],650,740,1220,325,3.2,'模拟涡轮增压 V8','中置后驱','mach-speeder-2022-orange-hlp63',{lat:1.24,brake:1.18,down:210,cda:.72,front:.43}),
 make(905,'HLP62','Rodger Dodger','Rodger Dodger','RDG',1974,'#2057ce','#111318',[4.80,1.99,1.45,2.99,1.57,1.57],['245/45 R18','315/40 R19',18,19],760,1000,1540,265,3.5,'模拟机械增压 V8','前置后驱','rodger-dodger-2022-bleu-hlp62',{lat:.90,brake:.91,cda:.96,front:.54})
];
// The five photographed side profiles establish the relative casting proportions.
// Full-scale numbers on fantasy castings are reconstruction estimates, not Mattel dimensions.
for(const [i,slug] of ['bone-shaker','18-camaro-ss','twin-mill','mach-1-speeder','rodger-dodger'].entries())CARS[i].sources.push(['实物侧视轮廓 · Hall’s Guide','https://www.hallsguide.com/wp-content/uploads/2025/07/'+slug+'-1024x1024.jpg']);
const colors=['红宝石','橘焰','亮黄','烈橙','钴蓝'];
export const PAINT=Object.fromEntries(CARS.map((car,i)=>[car.key,{id:car.id,number:'S1'+String(i+1).padStart(2,'0'),finishes:[
 {name:'NFT S1 '+car.short+' '+colors[i],paint:car.paint,ink:car.paint,coat:i===4?[.21,.088,.196,.145]:i===3?[.17,.087,.203,.14]:i===2?[.19,.082,.22,.13]:i===1?[.22,.084,.208,.14]:[0,.14,.105,0],art:1},
 {name:car.short+' 素色',paint:car.paint,ink:car.paint,coat:[0,.14,.105,0]},
 {name:car.short+' 模拟银灰',paint:'#a0a3a9',ink:'#a0a3a9',coat:[0,.15,.12,0]},
 {name:car.short+' 模拟曜黑移印',paint:'#272831',ink:'#272831',coat:[0,.16,.12,0],art:1}
]}]));
const white='#fcf6e8',red='#d62928',yellow='#ffdc17',blue='#0a79b9',black='#16171a',gray='#47494d';
// Small flame-shaped brand plate and outlined letterforms, newly drawn in
// the procedural atlas (no downloaded raster).
function flame({fill,word},z,y,s=1){
 const p=(x,v)=>[z+s*x,y+s*v];
 fill(red,p(-.44,-.065),p(-.34,.055),p(-.54,.085),p(-.32,.08),p(-.41,.145),p(-.09,.10),p(.23,.145),p(.43,.08),p(.46,-.04),p(.29,-.10),p(-.12,-.115));
 word('HOT WHEELS',z,y,.071*s,yellow,{slant:1,squash:.88});
}
export const ART={
 'nft-hlp65':[a=>{const {both,tail,disc,fill,line,word}=a;
  both(()=>{
   const z=.116,y=.622,gold='#e5be7a',edge='#43201c';
   for(const [w,c] of [[.025,edge],[.009,gold]])
    line(c,w,[-.16,.855],[.424,.855],[.424,.394],[-.16,.394],[-.16,.855]);
   for(const k of [-1,1]){
    const a=[z-.159*k,y-.103],b=[z+.159*k,y+.099];
    line(black,.062,a,b);line(white,.031,a,b);
    for(const [x,h] of [a,b])for(const v of [-1,1])disc(white,x+v*.009*k,h-v*.014,.018);
   }
   disc(black,z,y,.108);disc(white,z,y+.008,.092);
   fill(white,[z-.062,y],[z+.062,y],[z+.047,y-.096],[z-.047,y-.096]);
   for(const k of [-1,1])line(black,.043,[z+.023*k,y+.008],[z+.06*k,y+.026]);
   fill(black,[z,y-.011],[z-.018,y-.044],[z+.018,y-.044]);
   for(const k of [-1,0,1])line(black,.007,[z+k*.022,y-.094],[z+k*.022,y-.061]);
   for(const [label,h,size] of [['BONE SHAKER',.775,.069],['nfTH',.456,.068]]){
    word(label,z,h-.005,size*1.07,black,{slant:1,squash:.89});
    word(label,z,h,size,gold,{slant:1,squash:.89});
   }
   word('H/W',.554,.625,.057,white,{slant:1});
  });tail(()=>{word('nfTH',0,.62,.06,white);flame(a,0,.46,.48);});}],
 'nft-hlp64':[a=>{const {both,top,tail,fill,disc,word}=a;
  top(()=>{for(const s of [-1,1])for(const [a,b] of [[-2.25,-.64],[1.52,2.46]]){
   for(const [l,r,c] of [[.032,.296,'#c3bcb2'],[.042,.286,'#343842'],[.257,.274,'#70717a']])
    fill(c,[a,s*l],[b,s*l],[b,s*r],[a,s*r*.925]);
  }});
  both(()=>{
   const z=-.815,y=.593;
   fill(black,[z-.146,y+.03],[z+.14,y+.056],[z+.081,y-.013],[z-.063,y-.037]);
   disc('#d9d8d0',z,y,.062);disc('#35343a',z,y,.052);
   word('50',z,y,.056,white,{slant:1});
   word('HOT WHEELS',z,y-.08,.024,white,{slant:1});
  });
  tail(()=>word('SS',.52,.62,.053,white));}],
 'nft-hlp61':[a=>{const {both,top,tail,line,fill}=a;
  const pearl='#f3f3ee',edge='#50565e';
  top(()=>{
   for(const k of [-1,1]){
    for(const [w,c] of [[.218,edge],[.201,pearl]]){
     fill(c,[-2.795,0],[-2.795,k*w*.76],[-2.16,k*w],[-1.46,k*w*.91],[-.79,k*w*.68],[-.62,0]);
     fill(c,[1.071,0],[1.202,k*w*.71],[1.65,k*w*.88],[2.06,k*w*.83],[2.06,0]);
    }
   }
  });
  both(()=>{
   fill(edge,[-.64,.6],[.36,.697],[.999,.798],[.803,.562],[-.623,.536]);
   fill(pearl,[-.617,.591],[.36,.678],[.946,.768],[.785,.583],[-.606,.552]);
   fill('#f1d523',[-.612,.566],[.239,.619],[-.609,.584]);
  });
  tail(()=>{line(edge,.103,[-.144,.333],[.144,.333]);line(pearl,.067,[-.093,.332],[.093,.332]);});
 }],
 'nft-hlp63':[a=>{const {both,top,fill,line,disc,word}=a;
  const cyan='#28baf0';
  top(()=>{
   for(const [w,c] of [[.236,white],[.204,cyan]]){
    fill(c,[-2.357,-w*.52],[-1.51,-w],[-.756,-w*.93],[-.756,w*.93],[-1.51,w],[-2.357,w*.52]);
    fill(c,[.372,-w],[1.656,-w*.88],[1.656,w*.88],[.372,w]);
   }
   for(const k of [-1,1])disc(white,.815,k*.448,.151);
  });
  both(()=>{
   fill(cyan,[-1.021,.526],[-.707,.526],[-.813,.427],[-.949,.396]);
   fill(cyan,[.319,.326],[.563,.589],[.992,.656],[.908,.42]);
   line(white,.014,[.354,.332],[.887,.402]);
   disc(white,-.886,.492,.043);word('01',-.886,.492,.039,black);
   word('NFT',.736,.537,.052,white,{slant:1});
   word('MACH  SPEEDER',-.384,.247,.046,white,{slant:1});
   flame(a,.611,.285,.281);
  });}],
 'nft-hlp62':[a=>{const {both,top,fill,line,word,flipped}=a;
  const scarlet='#d92524',gold='#ffca32',pearl='#f5f5ee';
  top(()=>{
   for(const d of [-2.009,.333,2.034]){
    const w=d<0?.438:.362;
    const badge=(color,r)=>fill(color,...[[-.101,-1],[-.164,-.44],[-.155,.41],[-.071,.84],[.025,.98],[.119,.55],[.166,-.25],[.148,-.85],[.056,-.57],[.069,-1.14],[-.025,-.82]].map(([u,v])=>[d+r*u,r*w*v]));
    badge(pearl,1.05);badge(scarlet,.973);
    word('HOT WHEELS',d,0,.099,gold,{slant:1,turn:Math.PI/2,squash:.77});
   }
  });
  both(()=>{
   const ribbon=(c,s)=>fill(c,...[[-1.002,.052],[-.792,.129],[-.46,.199],[-.035,.223],[.421,.181],[.702,.151],[.543,.228],[.869,.169],[1.22,.312],[1.038,.098],[.808,.023],[.99,.013],[.832,-.092],[.583,-.177],[.162,-.211],[-.272,-.231],[-.602,-.196],[-.866,-.092],[-.701,-.083]].map(([x,y])=>[x*s,.690+y*s]));
   ribbon(pearl,1.045);ribbon(scarlet,1);
   line(pearl,.035,[.829,.885],[1.250,1.010],[1.560,1.030],[1.880,.985]);
   fill(pearl,[.589,.895],[.862,.990],[1.250,1.012],[.895,.930]);
   // Letter centres follow the arch, independently oriented on each flank.
   const dir=flipped()?-1:1;
   for(const [k,ch] of [...'HOTWHEELS'].entries()){
    const t=[-.654,-.503,-.364,-.163,.015,.161,.293,.427,.559][k];
    word(ch,-.032+dir*t,.695-.132*t*t,.228-.108*t*t,gold,{slant:1,turn:.26*t,squash:ch==='W'?.692:.664});
   }
   word('R/T',-.782,.430,.067,pearl,{slant:1});
   for(const [size,c] of [[.183,pearl],[.154,scarlet],[.127,pearl]])word('68',2.050,.830,size,c,{slant:1,squash:.83});
  });
 }]
};
