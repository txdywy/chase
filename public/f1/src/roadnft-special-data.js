// Physical NFT Garage themed and annual redemption releases, not digital-only cards.
// Real-car specifications where available. Deora II concept and Batmobile cinematic
// performance, as well as retro pickup speed/grip, are explicitly simulator estimates.
const refs={
 hvx88:'https://warmwheels.com/hw/deora-ii/spectraflame-white-blue-2023-rr5spm',
 jfj03:'https://warmwheels.com/hw/nissan-skyline-gt-r-bnr34/spectraflame-dark-blue-2024-steele',
 jfj04:'https://warmwheels.com/hw/tv-series-batmobile/spectraflame-ice-brown-2024-rl',
 hpw90:'https://warmwheels.com/hw/83-chevy-silverado/spectraflame-purple-2023-ww',
 hyt31:'https://warmwheels.com/hw/nissan-skyline-2000gt-r/spectraflame-green-2023-c4sprr',
 jdk54:'https://warmwheels.com/hw/lamborghini-huracan-lp-610-4/spectraflame-blu-cepheus-2024-mcrr',
};
const make=(sku,id,name,short,brand,year,collection,paint,wheel,spec)=>({
 key:'nft-'+sku,id,code:'N'+String(id%100).padStart(2,'0'),name,short,make:brand+' · Hot Wheels NFT',year,series:'NFT 限定',
 collection:collection+' · '+sku.toUpperCase(),paint,wheel,trim:'#15151b',ratios:null,...spec,
 sources:[[sku.toUpperCase()+' 实物及移印、轮圈资料',refs[sku]],...spec.sources],
});
export const CARS=[
make('hvx88',953,'Deora II · TEKU NFT','Deora II','Hot Wheels',2000,'ACCELERACERS (2023)','#fffdf3','#e9ecf1',{
 engine:'机械增压 V8（概念车估算）',layout:'中置后驱',gearbox:'5 速自动（模拟）',drive:'RWD',gears:5,shift:.24,
 ps:400,kw:294,nm:500,kg:1600,zero100:5.7,vmax:245,rpm:{torque:[4000,4000],power:[6000,6000]},
 dims:{length:4.48,width:1.90,height:1.24,wheelbase:2.85,trackF:1.57,trackR:1.57},tyres:{front:'235/40 R18',rear:'275/40 R18',rimF:18,rimR:18},
 est:{lat:1.02,brake:1.02,down:15,downAt:250,redline:6800,front:.44},sources:[['Deora II 模具及冲浪板参考；赛用参数均估算','https://hwcollectorsnews.com/deora-ii-70mm-2000/'],['HVX88 实物多角度','https://www.hwcgarage.com/en/vehicle/deora-ii-2023-blanc-hvx88'],['HVX88 实物包装照片','https://www.ebay.com/itm/296315548745']]
}),
make('jfj03',954,'日产 Skyline GT-R R34 · 速激 NFT','GT-R R34','Nissan',1999,'FAST & FURIOUS: QUARTER MILE LIFE (2024)','#164baa','#65728a',{
 engine:'2.6 L 双涡轮直列六缸',layout:'前置四驱',gearbox:'6 速手动',drive:'AWD',gears:6,shift:.28,ps:280,kw:206,nm:392,kg:1560,zero100:5.4,vmax:250,
 rpm:{torque:[4400,4400],power:[6800,6800]},ratios:{gears:[3.827,2.360,1.685,1.312,1,.793],final:3.545},
 dims:{length:4.6,width:1.785,height:1.36,wheelbase:2.665,trackF:1.48,trackR:1.49},tyres:{front:'245/40 R18',rear:'245/40 R18',rimF:18,rimR:18},
 est:{lat:1.04,brake:1.08,down:40,downAt:250,redline:8000,front:.55,lag:.55,boost:3200,spool:.45},
 sources:[['J-Garage · BNR34 技术数据','https://j-garage.com/nissan/skyline34spec2.html'],['JFJ03 实物包装及镀蓝枪灰轮','https://minkara.carview.co.jp/userid/2570592/blog/48286651/'],['2025 MSR1 与 JFJ03 车身同款（签名编号包装另计）','https://warmwheels.com/hw/nissan-skyline-gt-r-bnr34/spectraflame-dark-blue-2025-rr5spm']]
}),
make('jfj04',955,'蝙蝠车 · 1966 TV NFT','Batmobile','George Barris',1966,'BATMAN (2024)','#d28739','#18181b',{
 engine:'6.4 L Ford FE V8（电影车）',layout:'前置后驱',gearbox:'3 速自动',drive:'RWD',gears:3,shift:.36,
 ps:305,kw:224,nm:520,kg:2041,zero100:8.5,vmax:190,rpm:{torque:[2800,2800],power:[4600,4600]},
 dims:{length:5.74,width:2.286,height:1.40,wheelbase:3.20,trackF:1.84,trackR:1.88},tyres:{front:'245/65 R15',rear:'275/60 R15',rimF:15,rimR:15},
 est:{lat:.83,brake:.85,down:0,redline:5500,front:.53},sources:[['1966 电影车 Ford FE V8、轴距、长度；速度及动力估算','https://www.sixtiescity.net/Batman/Batman.htm'],['JFJ04 实物四面照片','https://www.hwcgarage.com/en/vehicle/classic-tv-series-batmobile-2024-marron-jfj04']]
}),
make('hpw90',956,"雪佛兰 ’83 Silverado · NFT 奖励",'83 Silverado','Chevrolet',1983,'2022 SERIES COMPLETION','#88419f','#ffc14a',{
 engine:'5.7 L 350 V8',layout:'前置后驱',gearbox:'3 速自动',drive:'RWD',gears:3,shift:.35,ps:175,kw:129,nm:370,kg:1770,zero100:11.8,vmax:158,rpm:{torque:[2000,2000],power:[3800,3800]},
 dims:{length:4.86,width:1.97,height:1.70,wheelbase:2.984,trackF:1.67,trackR:1.66},tyres:{front:'235/65 R15',rear:'255/60 R15',rimF:15,rimR:15},
 est:{lat:.76,brake:.80,down:0,redline:4800,front:.56},sources:[['1983 Chevrolet Pickup 厂家手册，C10 短床；速度/加速估算','https://xr793.com/wp-content/uploads/2017/07/1983-Chevrolet-pickups-CN.pdf']]
}),
make('hyt31',957,'日产 Skyline H/T 2000GT-R · NFT 奖励','Skyline H/T','Nissan',1973,'2023 SERIES COMPLETION','#218d79','#ffc341',{
 engine:'2.0 L 直列六缸 DOHC',layout:'前置后驱',gearbox:'5 速手动',drive:'RWD',gears:5,shift:.28,ps:160,kw:118,nm:177,kg:1145,zero100:8.6,vmax:200,rpm:{torque:[5600,5600],power:[7000,7000]},
 dims:{length:4.460,width:1.695,height:1.380,wheelbase:2.610,trackF:1.395,trackR:1.375},tyres:{front:'205/60 R14',rear:'205/60 R14',rimF:14,rimR:14},
 est:{lat:.95,brake:.96,down:0,redline:7500,front:.55},sources:[['日产历史车馆 · Skyline Hardtop 2000GT-R','https://www.nissan-global.com/EN/HERITAGE_COLLECTION/068_skyline_2000gtr.html'],['HYT31 实物绿金配色与金轮','https://www.hwcgarage.com/en/vehicle/nissan-skyline-2000gt-r-2023-vert-hyt31']]
}),
make('jdk54',958,'兰博基尼 Huracán LP610-4 · NFT 奖励','Huracán','Lamborghini',2014,'2024 SERIES COMPLETION','#14bada','#20242a',{
 engine:'5.2 L 自然吸气 V10',layout:'中置四驱',gearbox:'7 速双离合',drive:'AWD',gears:7,shift:.08,ps:610,kw:449,nm:560,kg:1422,zero100:3.2,vmax:325,rpm:{torque:[6500,6500],power:[8250,8250]},
 dims:{length:4.459,width:1.924,height:1.165,wheelbase:2.620,trackF:1.668,trackR:1.620},tyres:{front:'245/30 R20',rear:'305/30 R20',rimF:20,rimR:20},
 est:{lat:1.13,brake:1.17,down:75,downAt:250,redline:8500,front:.42},sources:[['Lamborghini Huracán LP610-4 press pack','https://preview.thenewsmarket.com/Previews/lamb/DocumentAssets/321602_v2.pdf'],['JDK54 实物照片','https://www.hwcgarage.com/en/vehicle/hw-lamborghini-huracan-lp-lp610-4-2024-bleu-jdk54'],['JDK54 透明展示盒实物','https://hwpriceguide.com/group/nft-garage/series-completion-exclusive/']]
})
];
const names=['TEKU 雪白赛装','速激深海蓝','蝙蝠侠冰铜金','Silverado 白紫双拼','Kenmeri 翡翠金线','Huracán Blu Cepheus'];
export const PAINT=Object.fromEntries(CARS.map((car,i)=>[car.key,{id:car.id,number:'NFT'+car.id,finishes:[
 {name:names[i],ink:car.paint,paint:car.paint,wheel:car.wheel,coat:i===5?[.148,.112,.184,.117]:i===4?[.158,.113,.185,.098]:i===3?[.129,.127,.165,.085]:i===2?[.184,.103,.179,.115]:i===1?[.174,.092,.186,.122]:i===0?[.063,.163,.18,.073]:[0,.26,.105,0],art:1},
 {name:car.short+' · 模拟素色',ink:car.paint,paint:car.paint,wheel:car.wheel,coat:[0,.25,.12,0]},
 {name:car.short+' · 模拟曜石',ink:'#25272d',paint:'#25272d',wheel:car.wheel,coat:[.11,.18,.14,0],art:1},
 {name:car.short+' · 模拟银锌',ink:'#989ca4',paint:'#989ca4',wheel:'#353840',coat:[.09,.12,.14,0]},
]}]));
export function hvx88({both,top,line,fill,word,tail}){
 const navy='#112957',blue='#125cab',orange='#f5911e',white='#fffdf5';
 both(()=>{
  fill(navy,[-1.046,.119],[1.023,.119],[1.029,.328],[.783,.297],[-.974,.269]);
  line(white,.009,[-.971,.244],[.927,.27]);
  line(blue,.024,[-.959,.289],[.798,.321]);
  for(const y of [.614,.657])line(orange,.016,[-2.251,y-.121],[-1.628,y-.027],[-.636,y],[.16,y-.021],[.93,y+.008]);
  word('TEKU',-.042,.44,.191,orange,{slant:1,squash:1.56});
  word('TEKU',-.068,.455,.185,blue,{slant:1,squash:1.55});
  // Two sweeping bars around the rear wheel, separated by exposed porcelain white.
  fill(navy,[.611,.503],[.814,.638],[1.17,.689],[1.654,.758],[1.89,.625],[1.703,.679],[1.302,.636],[.928,.412],[.83,.417],[.982,.586]);
  fill(navy,[.622,.368],[.759,.375],[1.018,.504],[.932,.328],[.796,.29]);
  line(orange,.015,[.642,.529],[.843,.66],[1.239,.723],[1.597,.773]);
  line(blue,.022,[.684,.352],[.818,.342],[.975,.411]);
  word('CLONE',-.728,.188,.051,white,{slant:1});
  word('TEKU',-1.976,.348,.045,navy,{slant:1});
  word('WASCO',.298,.207,.044,white,{slant:1});
 });
 top(()=>{
  fill(orange,[-.498,-.637],[1.292,-.637],[1.292,.637],[-.498,.637]);
  for(const k of [-1,1])line(blue,.014,[-.439,k*.673],[1.241,k*.673]);
 });
 tail(()=>fill(blue,[-.905,.237],[.905,.237],[.905,.64],[-.905,.64]));
}
export function jfj03({both,top,tail,fill,line,word}){
 const silver='#d0d3dc',slate='#929ba9',deep='#0c254b';
 both(()=>{
  // Staggered silver blocks grow toward the rear haunch, with a narrow navy break.
  for(let j=0;j<7;j++){
   const d=-.95+j*.274,y=.38+j*.029;
   fill(silver,[d,.315+j*.009],[d+.245,.323+j*.009],[d+.383,y+.036],[d+.117,y]);
   fill(slate,[d,.207],[d+.242,.207],[d+.335,.287+j*.008],[d+.09,.277+j*.008]);
  }
  fill(silver,[-.39,.475],[.623,.688],[1.682,.829],[1.392,.752],[.692,.613]);
  line(slate,.014,[-.647,.485],[.05,.633],[1.453,.836]);
  fill(slate,[1.703,.678],[2.346,.784],[2.345,.687],[1.811,.542]);
  line(silver,.023,[1.817,.536],[2.335,.665]);
  line(deep,.012,[-.988,.181],[.948,.181]);
 });
 top(()=>{
  for(const k of [-1,1]){
   fill(silver,[-2.109,k*.021],[-2.109,k*.229],[-.881,k*.303],[-.881,k*.021]);
   line(slate,.011,[-2.103,k*.252],[-.894,k*.331]);
  }
 });
 tail(()=>{
  fill('#141a22',[-.211,.396],[.211,.396],[.211,.605],[-.211,.605]);
  fill('#faf7e9',[-.176,.416],[.176,.416],[.176,.577],[-.176,.577]);
  word('QTRMLFE',0,.483,.059,deep,{squash:.85});
  word('California',0,.549,.023,'#c12430',{slant:1});
  word('S K Y L I N E',0,.647,.032,silver);
  word('GT',.254,.802,.04,silver,{slant:1});
  word('R',.254,.759,.055,'#fe352e',{slant:1});
 });
}
export function jfj04({both,top,tail,fill,line,word,disc}){
 const red='#e02020',cream='#ffe4a4',white='#fff4df',black='#251916';
 both(()=>{
  for(const [c,w,y] of [[black,.058,.493],[red,.017,.531],[cream,.012,.553]])
   line(c,w,[-2.564,y-.04],[-2.203,y],[-1.621,y+.054],[-.895,y],[.619,y],[1.57,y+.086],[2.05,y+.038],[2.79,y+.026]);
  line(cream,.012,[-1.15,.726],[-.619,.678],[.339,.704],[.965,.794]);
  line(white,.013,[-1.064,.297],[-.994,.409],[1.021,.417],[.944,.287],[-1.064,.297]);
  line(cream,.009,[-.911,.374],[.903,.385]);
  for(let j=0;j<5;j++)line(cream,.009,[.621+j*.049,.299],[.659+j*.049,.376]);
  for(const x of [-1.60,1.60]){
   const arch=Array.from({length:25},(_,i)=>[x-.448*Math.cos(Math.PI*i/24),.331+.434*Math.sin(Math.PI*i/24)]);
   line(red,.018,...arch);
  }
  const bat=[[-.23,.625],[-.18,.654],[-.15,.61],[-.11,.65],[-.08,.615],[-.04,.65],[.00,.61],[.035,.654],[.09,.625],[.047,.60],[.016,.554],[-.04,.58],[-.08,.55],[-.13,.58],[-.18,.554],[-.20,.60]];
  fill(cream,...bat.map(([x,y])=>[-.07+(x+.07)*1.18,.607+(y-.607)*1.23]));
  fill(red,...bat);
 });
 top(()=>{for(const k of [-1,1]){
  line(red,.017,[-2.69,k*.686],[-2.15,k*.762],[-1.69,k*.836],[-.911,k*.875]);
  line(cream,.009,[-2.567,k*.622],[-2.052,k*.705],[-1.543,k*.774]);
 }});
}
export function hpw90({both,tail,top,fill,line,word}){
 const white='#fffdf7',gold='#d09a51',shadow='#482955';
 both(()=>{
  // Stagger the two swept tips and carry both bands across the box seam.
  for(const [lo,hi,z] of [[.413,.521,-.421],[.584,.711,-.559]]){
   fill(white,[z,hi],[z+.062,hi-.018],[z+.14,lo+.01],[z+.19,lo],[2.593,lo],[2.593,hi]);
   line(gold,.012,[z,hi+.013],[2.59,hi+.013]);
   line(shadow,.009,[z+.18,lo-.012],[2.59,lo-.012]);
  }
  line(gold,.011,[-2.166,.778],[-1.584,.807],[-.891,.814],[.347,.816],[2.49,.807]);
  word('SILVERADO',-1.056,.717,.042,white,{squash:.85});
  word('10',-1.053,.662,.041,gold);
  word('Hot Wheels',.742,.349,.043,gold,{slant:1});
 });
 top(()=>{
  for(const sign of [-1,1]){
   fill(white,[-2.278,sign*.042],[-1.008,sign*.042],[-1.008,sign*.331],[-2.278,sign*.297]);
   line(gold,.012,[-2.271,sign*.322],[-1.016,sign*.356]);
  }
 });
 tail(()=>{
  word('C H E V R O L E T',0,.76,.099,shadow);
  word('C H E V R O L E T',0,.766,.093,white);
 });
}
export function hyt31({both,top,tail,fill,line,word}){
 const gold='#d3a552',green='#12483e',dark='#102321';
 both(()=>{
  line(gold,.011,[-2.125,.697],[-1.315,.726],[-.754,.763],[.326,.769],[.788,.795],[1.319,.824],[2.249,.767]);
  line(gold,.009,[-2.09,.652],[-1.431,.668],[-.868,.655],[-.681,.619],[-.65,.368],[-.596,.338],[.277,.338],[.482,.379],[.806,.437],[.914,.564],[1.086,.697]);
  fill(gold,[-.296,.367],[.152,.367],[.152,.623],[-.296,.623]);
  word('73',-.072,.491,.209,green,{slant:1});
  word('HWNFTG',-.481,.426,.042,gold,{slant:1});
  word('Hot Wheels',1.337,.769,.049,gold,{slant:1});
  word('Skyline',1.986,.626,.048,gold,{slant:1});
  fill(gold,[.646,.342],[.946,.355],[.844,.432]);
 });
 top(()=>{
  for(const sign of [-1,1])line(gold,.011,[-2.049,sign*.529],[-1.866,sign*.523],[-1.645,sign*.321],[-.912,sign*.328]);
  fill(gold,[-2.058,-.246],[-1.669,-.246],[-1.669,.246],[-2.058,.246]);
  word('73',-1.862,0,.265,green,{turn:-Math.PI/2,slant:1});
 });
 tail(()=>{
  fill(dark,[-.185,.493],[.185,.493],[.185,.638],[-.185,.638]);
  word('HWNFTG',0,.563,.049,gold);
  word('GT',.24,.636,.032,'#eeeeea');
  word('R',.24,.603,.041,'#fa3122');
 });
}
export function jdk54({both,top,tail,fill,line,word}){
 const ink='#0a2435',petrol='#095a76',azure='#1384a7',gold='#cfae53';
 top(()=>{
  for(const k of [-1,1]){
   line(petrol,.012,[-2.023,.323*k],[-1.659,.404*k],[-1.106,.417*k]);
   line(azure,.008,[-2.038,.302*k],[-1.641,.378*k],[-1.122,.393*k]);
  }
  fill(gold,[-2.074,0],[-2.035,-.035],[-1.986,-.04],[-1.977,0],[-1.986,.04],[-2.035,.035]);
  fill(ink,[-2.063,0],[-2.03,-.027],[-1.993,-.03],[-1.987,0],[-1.993,.03],[-2.03,.027]);
 });
 both(()=>{
  // Layer the long, fine blue shards over a dark broken sill stripe.
  fill(ink,[-.96,.154],[-.674,.256],[-.778,.189],[-.15,.285],[-.359,.178],[.401,.321],[.267,.207],[.92,.352],[.691,.137]);
  fill(petrol,[-.981,.305],[-.432,.421],[-.554,.338],[.376,.537],[.032,.367],[.889,.508],[.503,.34],[.659,.414],[-.296,.26],[-.107,.369]);
  fill(azure,[-.851,.389],[-.187,.532],[-.3,.446],[.619,.641],[.141,.469],[.176,.508],[-.516,.382],[-.405,.453]);
  fill('#12b8d8',[-.698,.167],[-.098,.347],[-.268,.252],[.251,.359],[-.301,.181],[-.209,.257]);
  line(ink,.012,[-.816,.212],[-.253,.328],[-.377,.271],[.423,.455]);
  line(petrol,.013,[-.784,.15],[.204,.19],[.076,.141],[.62,.22]);
  word('HWVG',-.596,.529,.059,ink,{slant:1});
 });
 tail(()=>word('Lamborghini',0,.584,.041,'#d9dbde',{slant:1,squash:.87}));
}
export const ART={'nft-hvx88':[hvx88],'nft-jfj03':[jfj03],'nft-jfj04':[jfj04],'nft-hpw90':[hpw90],'nft-hyt31':[hyt31],'nft-jdk54':[jdk54]};
