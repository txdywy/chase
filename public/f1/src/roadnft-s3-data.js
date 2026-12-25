// Series 3 physical redemption castings, 2022 release. Independent SKU ids;
// simulator dimensions and figures are scaled styling/handling targets, not toy measurements.
const series='NFT 限定', collection='NFT GARAGE / SERIES 3 (2022)';
const catalogue='https://catalog.hwcollectorsnews.com/SeriesDefinitions/Details/1720';
const mk=(id,sku,code,name,short,make,year,paint,trim,wheel,dims,tyres,p,source)=>({
 key:'nft-'+sku.toLowerCase(),id,code,name:name+' · NFT',short,make:make+' · Hot Wheels NFT',year,series,collection:collection+' / '+sku,
 paint,trim,wheel,dims,tyres,estimated:true,ratios:null,
 engine:p[0],layout:p[1],gearbox:p[2],drive:p[3],gears:p[4],shift:p[5],ps:p[6],kw:Math.round(p[6]*.7355),nm:p[7],kg:p[8],zero100:p[9],vmax:p[10],rpm:{torque:[p[11],p[11]],power:[p[12],p[12]]},est:{redline:p[13],lat:p[14],brake:p[15],down:p[16],downAt:250,front:p[17]},
 sources:[['实物照片及 SKU（涂装与车轮）',source],['实体兑换系列目录',catalogue]]
});
const dim=(length,width,height,wheelbase,trackF,trackR)=>({length,width,height,wheelbase,trackF,trackR});
const tyre=(front,rear,rimF,rimR)=>({front,rear,rimF,rimR});
export const CARS=[
 mk(911,'HNV32','CVR','凯迪拉克 ATS-V.R','ATS-V.R','Cadillac',2016,'#24282e','#27282a','#b9bec4',dim(4.91,2.08,1.40,2.80,1.68,1.68),tyre('285/35 R18','325/30 R18',18,18),['3.6 L 双涡轮 V6','前置后驱','6 速序列式','RWD',6,.10,600,740,1315,3.6,285,4500,6500,7200,1.25,1.36,340,.53],'https://www.hwcgarage.com/en/vehicle/16-cadillac-ats-v-r-2022-noir-hnv32'),
 mk(912,'HNV35','BDB','Bad to the Blade','Bad to the Blade','Hot Wheels',2012,'#295a99','#d12121','#23242a',dim(4.76,2.00,1.055,3.00,1.61,1.64),tyre('255/40 R18','295/40 R18',18,18),['涡轮增压 1.0 L 四缸（游戏估计）','中置后驱','6 速序列式','RWD',6,.11,310,230,720,3.5,250,8500,12000,13200,1.36,1.30,300,.45],'https://www.hwcgarage.com/en/vehicle/bad-to-the-blade-2022-bleu-hnv35'),
 mk(913,'HNV33','2JZ','2 Jet Z','2 Jet Z','Hot Wheels',2018,'#777337','#f04e27','#a06d3b',dim(4.28,1.91,1.52,3.31,1.54,1.57),tyre('255/40 R19','305/40 R19',19,19),['3.0 L 增压直六（游戏估计）','中后置后驱','6 速手动','RWD',6,.21,500,610,760,3.8,270,4100,6800,7250,1.08,1.10,35,.43],'https://www.hwcgarage.com/en/vehicle/2-jet-z-2022-vert-hnv33'),
 mk(914,'HNV34','N17','讴歌 NSX','NSX','Acura',2017,'#d52738','#15151a','#19181b',dim(4.55,2.00,1.215,2.94,1.655,1.615),tyre('245/35 R19','305/30 R20',19,20),['3.5 L 双涡轮 V6 混合动力','中置四驱','9 速双离合','AWD',9,.075,581,645,1725,3.3,307,3500,6500,6700,1.13,1.22,90,.42],'https://warmwheels.com/hw/17-acura-nsx/spectraflame-red-2022-rr5spm'),
 mk(915,'HNV36','F77','庞蒂亚克 Firebird T/A','Firebird','Pontiac',1977,'#24529a','#232327','#c5c6c8',dim(5.105,1.94,1.25,2.84,1.56,1.55),tyre('235/50 R18','255/50 R19',18,19),['6.6 L 自然吸气 V8','前置后驱','4 速手动','RWD',4,.25,200,445,1670,8.0,205,2500,4000,4750,.84,.85,0,.57],'https://warmwheels.com/hw/77-pontiac-firebird-t-a/spectraflame-steel-blue-2022-hot')
];
CARS.find(c=>c.id===914).sources.push(['HNV34 实物多视角','https://www.hwcgarage.com/en/vehicle/17-acura-nsx-2022-rouge-hnv34']);
// The first finish is the actual casting; other finishes clearly marked as simulations.
export const PAINT=Object.fromEntries(CARS.map((c,i)=>[c.key,{id:c.id,number:['S3-01','S3-13','S3-26','S3-39','S3-51'][i],finishes:[
 {name:['NFT 凯迪拉克曜黑','NFT 刀锋钢蓝','NFT 喷气军绿','NFT NSX 电镀红','NFT 火鸟钢蓝'][i],paint:c.paint,ink:c.paint,coat:c.id===913?[.24,.072,.19,.14]:c.id===912?[.17,.086,.185,.14]:c.id===911?[.16,.075,.205,.13]:[0,.12,.115,0],art:1},
 {name:c.short+([912,913].includes(c.id)?' 原色补漆模拟':' 素色模拟'),paint:c.paint,ink:c.paint,coat:[0,.12,.115,0]},
 {name:c.short+' 银灰模拟',paint:'#90959c',ink:'#90959c',coat:[.12,.16,.14,0],...([912,913].includes(c.id)?{art:1}:{})}
]}]));
const W='#f3eee5',R='#d51e22',B='#131519',Y='#f3b420';
const flame=({fill},z,y,L,H,c)=>fill(c,[z,y],[z+L*.25,y+H*.06,z+L*.18,y+H*.8,z+L*.44,y+H*.86],[z+L*.62,y+H*.89,z+L*.32,y+H*.46,z+L*.59,y+H*.42],[z+L*.80,y+H*.37,z+L*.85,y+H*.89,z+L,y+H*.9],[z+L*.86,y+H*.61,z+L*.95,y+H*.09,z+L*.73,y+H*.08],[z+L*.47,y+H*.0,z+L*.48,y+H*.35,z+L*.36,y+H*.34],[z+L*.23,y+H*.31,z+L*.33,y+H*.02,z,y]);
export const ART={
 'nft-hnv32':[({fill,line,word,both,tail})=>{
  const gold='#e6b238',blue='#008ec6',red='#b91d2b',graphite='#555861';
  both(()=>{
   fill(graphite,[-.645,.329],[-.614,.823],[.63,.853],[.908,.324]);
   fill('#b6b9c3',[-.62,.344],[-.624,.827],[-.297,.82],[-.302,.34]);
   fill(W,[-.594,.369],[-.598,.738],[-.313,.738],[-.318,.364]);
   word('1',-.432,.552,.269,B,{squash:.75});
   word('V RACING',-.462,.778,.036,B,{slant:1});
   fill(gold,[-.084,.507],[.449,.515],[.705,.834],[.167,.828]);
   fill(red,[.698,.504],[1.137,.751],[1.875,.896],[2.364,.833],[1.692,.714],[.861,.377]);
   fill('#1472a8',[.334,.695],[.492,.75],[.521,.77],[.378,.727]);
   line(B,.021,[.256,.733],[.43,.673],[.532,.749]);
   fill(gold,[-.418,.164],[.138,.163],[.292,.315],[-.258,.315]);
   fill(blue,[.168,.161],[1.068,.164],[.948,.348],[.346,.315]);
   word('CADILLAC',-.658,.224,.052,W,{slant:1,squash:.76});
   word('nfTH',-.094,.387,.059,W,{slant:1});
   word('V',.799,.244,.074,W,{slant:1});
  });
  tail(()=>{
   for(const [i,c] of [gold,red,blue].entries())line(c,.026,[-.166+i*.019,.461-i*.029],[.141+i*.022,.461-i*.029]);
  });
 }],
 'nft-hnv35':[({fill,top,line,word})=>top(()=>{
  for(const k of [-1,1]){
   fill(W,[-2.425,.048*k],[-1.41,.193*k],[-.737,.302*k],[-.68,.411*k],[-1.42,.233*k]);
   fill(R,[-1.231,.194*k],[-.61,.262*k],[-.512,.364*k],[-.967,.307*k]);
   for(let j=0;j<4;j++)line(W,.033,[-.81+j*.074,k*.297],[-.757+j*.074,k*.387]);
  }
  word('HW',-1.652,0,.108,W,{turn:Math.PI/2,slant:1});
 })],
 'nft-hnv33':[({fill,line,word,top,both})=>{
  top(()=>{
   for(const [i,c] of [W,R,W].entries()){
    const x=-.096+.064*i;
    fill(c,[-2.054,x],[-1.183,x],[-1.183,x+.064],[-2.054,x+.064]);
   }
  });
  both(()=>{
   fill(W,[-.337,.772],[.087,.807],[.178,.988],[-.241,.951]);
   word('02',-.079,.877,.137,'#b47c32',{squash:.8,slant:1});
   fill(R,[-.373,.79],[-.5,.834],[-.417,.912]);
   fill(R,[.113,.803],[.273,.894],[.192,.972]);
   line(W,.009,[-.8,.749],[-.298,.776],[.388,.817]);
   word('HW',-.679,.811,.052,W,{slant:1});
  });
 }],
 'nft-hnv34':[({fill,line,word,both,top,tail})=>{
   const paper='#fffaf3';
   both(()=>{
    line(paper,.013,[-.806,.325],[-.08,.307],[.321,.313],[.916,.333]);
    fill(paper,[-.763,.325],[-.113,.372],[-.059,.313]);
    for(let j=0;j<5;j++){
     const z=-.076+j*.104,h=.376+.008*j;
     fill(paper,[z,h],[z+.063,h+.004],[z+.118,.317+j*.003],[z+.058,.317+j*.003]);
    }
    fill(paper,[.454,.416],[.964,.468],[.977,.336],[.52,.324]);
    word('NSX',.662,.501,.077,paper,{slant:1,squash:1.81});
    line(paper,.014,[-.735,.394],[-.43,.394],[-.43,.712],[-.735,.712],[-.735,.394]);
    fill(paper,[-.74,.632],[-.427,.632],[-.427,.714],[-.74,.714]);
    word('Hot Wheels',-.582,.67,.044,B,{slant:1,squash:.84});
    word('17',-.582,.514,.175,paper,{slant:1});
   });
   top(()=>{
    line(paper,.014,[-1.997,-.153],[-1.628,-.153],[-1.628,.153],[-1.997,.153],[-1.997,-.153]);
    line(paper,.072,[-1.673,-.15],[-1.673,.15]);
    word('Hot Wheels',-1.672,0,.043,B,{slant:1,turn:Math.PI/2,squash:.84});
    word('17',-1.846,0,.169,paper,{turn:Math.PI/2,slant:1});
   });
   tail(()=>word('HWNFTG',0,.477,.064,paper));
 }],
 'nft-hnv36':[a=>{const {fill,word,both,top,tail}=a;
  both(()=>{
   for(let i=0;i<5;i++){let y=.24+i*.09,z=.76-i*.10,L=-1.80+(i%2)*.20;
    flame(a,z,y,L,.18,B);flame(a,z-.012,y+.015,L*.96,.148,Y);flame(a,z-.04,y+.025,L*.88,.10,'#df6820');flame(a,z-.07,y+.04,L*.75,.055,B);}
   word('FIREBIRD',.75,.63,.062,Y,{slant:1});
   word('HOT WHEELS',-.45,.85,.036,Y,{slant:1});
  });
  top(()=>{
   // stylised gold phoenix on the hood, wings extended to the bonnet edges.
   for(const s of [-1,1])for(let j=0;j<5;j++){
    let x=s*(.13+j*.072);fill(j%2===0?Y:'#db6f13',[-1.57,0],[-1.37,x*.53],[-1.60-j*.045,x],[-1.97+j*.035,x*.73],[-1.76,x*.25]);
   }
   fill(Y,[-1.72,-.07],[-1.44,-.06],[-1.37,0],[-1.44,.06],[-1.72,.07],[-1.9,0]);
  });
  tail(()=>{fill(W,[-.16,.30],[.16,.30],[.16,.44],[-.16,.44]);word('HWNFTG',0,.36,.04,B);});
 }]
};
