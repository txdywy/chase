// NFT Garage Series 8 physical cars, independently keyed per SKU. All dimensions,
// road handling, drag-car performance and non-published ratios are simulator estimates.
const mk=(id,sku,code,name,short,make,year,paint,wheel,dim,tyres,perf,engine,src,real,extra={})=>{
 const [length,width,height,wheelbase,trackF,trackR]=dim,[front,rear,rimF,rimR]=tyres,[ps,nm,kg,zero100,vmax,torque,power,redline,gears,weight,lat,brake,down]=perf;
 return {key:'nft-'+sku.toLowerCase(),id,code,name,short,make:make+' · Hot Wheels NFT',year,series:'NFT 限定',collection:'NFT GARAGE SERIES 8 · '+sku+' (2024)',engine,layout:weight>.49?'前置后驱':'中置后驱',gearbox:gears+' 速变速箱',drive:'RWD',gears,shift:.26,estimated:true,
 ps,kw:Math.round(ps*.7355),nm,kg,zero100,vmax,rpm:{torque:[torque,torque],power:[power,power]},ratios:null,
 dims:{length,width,height,wheelbase,trackF,trackR},tyres:{front,rear,rimF,rimR},est:{lat,brake,down,downAt:250,redline,front:weight},paint,trim:'#141517',wheel,
 sources:[['实物 NFT Garage Series 8 '+sku+'（照片与移印）','https://warmwheels.com/hw/'+src],['实物系列目录','https://catalog.hwcollectorsnews.com/SeriesDefinitions/Details/1887'],['真实车型资料（模拟参考）',real]],...extra};
};
export const CARS=[
 mk(938,'JCX87','FZN','日产 Fairlady Z · NFT','Fairlady Z','Nissan',1971,'#d21850','#35363a',[4.17,1.76,1.24,2.305,1.49,1.48],['205/55 R15','255/50 R17',15,17],[153,198,1068,8.4,201,4400,5600,7000,4,.50,.96,.98,0],'2.4 L 直列六缸','nissan-fairlady-z/spectraflame-pink-2024','https://zhome.com/History/240Spec.htm',{ratios:{gears:[3.549,2.197,1.42,1],final:3.364}}),
 mk(939,'JCX83','AQN','奥迪 Sport quattro · NFT','Sport quattro','Audi',1984,'#334c83','#f0eee7',[4.215,1.810,1.410,2.350,1.550,1.550],['245/45 R18','245/45 R18',18,18],[306,350,1298,4.9,250,3700,6700,7400,5,.59,1.03,1.04,0],'2.1 L 涡轮直列五缸','84-audi-sport-quattro/spectraflame-steel-blue-2024-wrr6spm','https://en.wikipedia.org/wiki/Audi_Quattro',{drive:'AWD',layout:'前置四驱',est:{lat:1.03,brake:1.04,down:0,redline:7400,front:.59,lag:.42,boost:3200,spool:.65}}),
 mk(940,'JCX84','C9N','雪佛兰 69 Camaro SS · NFT','69 Camaro','Chevrolet',1969,'#424449','#17181b',[4.690,1.90,1.310,2.745,1.56,1.56],['225/45 R17','275/50 R17',17,17],[380,563,1719,6.9,220,3600,5600,6000,4,.58,.82,.86,0],'6.5 L V8 396','69-camaro/spectraflame-black-2024-hot','https://en.wikipedia.org/wiki/Chevrolet_Camaro_(first_generation)',{ratios:{gears:[2.20,1.64,1.27,1],final:3.55}}),
 mk(941,'JCX85','CFN','普利茅斯 72 Cuda Funny Car · NFT','Cuda FC','Plymouth',1972,'#3f9d25','#b8bdc0',[4.84,1.95,1.26,3.17,1.40,1.52],['185/60 R15','355/55 R15',15,15],[900,1050,1250,3.4,260,4200,6500,7000,3,.49,.83,.9,80],'机械增压 HEMI V8（赛道化模拟估计）','72-plymouth-cuda-fc/spectraflame-green-2024-hot','https://en.wikipedia.org/wiki/Funny_Car',{layout:'前置后驱',shift:.20,est:{lat:.83,brake:.9,down:80,downAt:250,redline:7000,front:.49,cda:1.4}}),
 mk(942,'JDJ57','L6N','林肯 64 Continental · NFT','64 Continental','Lincoln',1964,'#ce8738','#244236',[5.39,2.03,1.37,3.35,1.66,1.66],['205/65 R15','225/60 R15',15,15],[324,631,2280,11.0,190,2000,4100,4700,3,.55,.68,.70,0],'7.0 L V8 430','64-lincoln-continental-2007/spectraflame-gold-2024','https://en.wikipedia.org/wiki/Lincoln_Continental',{shift:.36,est:{lat:.68,brake:.70,down:0,redline:4700,front:.55,cda:1.25}}),
 mk(943,'HXN08','M7N','迈凯伦 720S · NFT ZAMAC','720S','McLaren',2018,'#babec3','#242528',[4.545,1.93,1.196,2.70,1.66,1.60],['245/35 R19','305/30 R20',19,20],[720,770,1419,2.9,341,5500,7500,8200,7,.42,1.20,1.25,60],'4.0 L 双涡轮 V8','mclaren-720s/zamac-2024','https://en.wikipedia.org/wiki/McLaren_720S',{shift:.08,ratios:{gears:[3.51,2.40,1.87,1.53,1.29,1.13,.953],final:3.0}})
];
CARS[0].sources.push(['实物多视角','https://www.hwcgarage.com/en/vehicle/nissan-fairlady-z-2024-rose-jcx87']);
CARS[5].sources.push(['实物多视角','https://www.hwcgarage.com/en/vehicle/mclaren-720s-2024-non-peint-zamac-hxn08']);
CARS[1].sources.push(['JCX83 实物四视角（FWG04 铸件，实物侧照轴距及轮胎比例）','https://www.hwcgarage.com/en/vehicle/84-audi-sport-quattro-2024-bleu-jcx83']);
CARS[2].sources.push(['JCX84 实物多视角','https://www.hwcgarage.com/en/vehicle/69-camaro-2024-noir-jcx84']);
// Wheelbases of the four visibly exaggerated side profiles are approximate
// physical-casting equivalent proportions, not claimed OEM measurements.
const ink='#15171b',white='#f2ede6',silver='#b6b9bd',cream='#e9d4a7',red='#b54130',blue='#096cae',orange='#e36d19';
const tag=['Fairlady','Sport quattro','69 Camaro','Cuda FC','Continental','720S'];
export const PAINT=Object.fromEntries(CARS.map((c,i)=>[c.key,{id:c.id,number:'NFT'+c.id,finishes:[
 {name:['NFT 66 号粉樱','NFT 钢蓝四环','NFT 曜黑 SS','NFT HEMI 电镀绿','NFT 铜金火焰','NFT 裸锌冲刺'][i],ink:c.paint,paint:c.paint,coat:i===4?[.18,.093,.189,.135]:i===5?[0,.174,.184,.08]:i===1?[.162,.095,.187,.123]:i===2?[.189,.124,.168,.097]:i===3?[.189,.088,.163,.117]:[0,.11,.105,0],art:1},
 {name:tag[i]+' 素色',ink:c.paint,paint:c.paint,coat:[0,.11,.12,0]},
 {name:tag[i]+' 模拟银',ink:'#92979a',paint:'#92979a',coat:[0,.16,.14,0]},
 {name:tag[i]+' 模拟夜黑',ink:'#24272b',paint:'#24272b',coat:[0,.12,.18,0],art:1}]}]));
export const ART={
 'nft-jcx87':[({both,top,tail,fill,line,word})=>{
  both(()=>{
   fill(white,[-.805,.324],[.855,.324],[.826,.443],[-.81,.443]);
   line(white,.011,[-.757,.672],[.686,.668]);
   fill(ink,[.159,.443],[.376,.826],[.705,.842],[.798,.44]);
   fill(ink,[-.851,.446],[-.765,.536],[-.433,.537],[-.346,.615],[-.391,.486],[-.778,.484]);
   word('66',-.064,.602,.277,ink,{slant:1,squash:1.14});
   word('nfTH',-.514,.636,.069,white,{slant:1});
   word('Hot Wheels',.455,.537,.042,'#ec5371',{slant:1,squash:.82});
   // Small two-finger victory sign on the rear quarter.
   const sign=[[1.701,.51],[1.658,.57],[1.66,.618],[1.691,.628],[1.704,.699],[1.733,.707],[1.724,.624],
    [1.789,.685],[1.811,.668],[1.765,.605],[1.79,.562],[1.757,.514],[1.701,.51]];
   line(white,.012,...sign);line(white,.01,[1.67,.594],[1.738,.597],[1.765,.573],[1.704,.554]);
  });
  top(()=>{
   fill(ink,[-2.038,-.404],[-1.579,-.472],[-.506,-.497],[-.506,.497],[-1.579,.472],[-2.038,.404]);
   fill('#751331',[-1.87,0],[-1.67,-.101],[-.644,-.074],[-.644,.074],[-1.67,.101]);
   fill('#23232b',[-1.85,0],[-1.66,-.082],[-.703,-.055],[-.703,.055],[-1.66,.082]);
  });
  tail(()=>word('FAIRLADY Z',0,.742,.040,white));
 }],
 'nft-jcx83':[({both,top,tail,disc,line,word})=>{
 both(()=>{
  for(let i=0;i<4;i++)line(white,.018,...Array.from({length:33},(_,j)=>[-.236+i*.147+.098*Math.cos(j*Math.PI/16),.519+.098*Math.sin(j*Math.PI/16)]));
  word('quattro',1.500,.842,.053,white,{slant:1});
  line('#1e3356',.008,[-.54,.338],[.544,.338]);
 });
 tail(()=>{word('quattro',.548,.862,.042,white);word('Audi',-.534,.864,.045,white);});
 }],
 'nft-jcx84':[({both,top,tail,fill,line,word})=>{
 both(()=>{
  const smoke='#77787d';
  line(smoke,.008,[-1.99,.712],[-1.37,.712],[-.40,.690],[.20,.672],[.75,.746],[1.15,.778],[2.172,.778]);
  line(silver,.009,[-.938,.254],[.855,.261]);
  word('Camaro',-.883,.74,.041,silver,{slant:1});word('SS',-.781,.701,.029,silver);
  word('396',-1.947,.612,.033,silver);word('HWNFTG',1.153,.84,.035,silver,{slant:1});
 });
 top(()=>{for(const x of [-1,1])line('#5d5d64',.012,[-2.075,x*.262],[-1.568,x*.318],[-.873,x*.327]);});
 tail(()=>{word('SS',0,.677,.083,silver,{slant:1});word('HW NFT',0,.379,.041,ink);});
 }],
 'nft-jcx85':[({both,top,tail,fill,line,word})=>{
 both(()=>{
  const edge=[[.447,.650],[.720,.735,.930,.872,1.420,.905],[2.189,.900],[2.62,.850]];
  fill('#212326',[.447,.240],...edge,[2.62,.430],[1.816,.330],[1.13,.200]);
  line('#122113',.012,...edge);
  for(let i=0;i<8;i++){
   const z=.196+i*.033;
   line(ink,.013,[z,.359+.003*i],[z,.652+.003*i]);
  }
  word('HW NFT G',-1.004,.316,.057,white,{slant:1});
 });
 top(()=>{
  fill(ink,[-2.268,-.473],[-.767,-.512],[-.767,.512],[-2.268,.473]);
  for(const x of [-.428,.428])line(silver,.011,[-2.213,x],[-.839,x]);
  line('#494c50',.025,[-2.193,0],[-1.178,0]);
  fill(ink,[-.06,-.40],[.95,-.38],[.95,.38],[-.06,.40]);
  for(const x of [-.34,.34])line(silver,.011,[-.05,x],[.94,x*.96]);
 });
 tail(()=>word('cuda',-.315,.708,.05,silver,{slant:1}));
 }],
 'nft-jdj57':[({both,top,tail,fill,line,word})=>{
 both(()=>{
  const lick=(z,y,w,h)=>{
   const path=[[0,0],[.18,.07,.29,.54,.52,.39],[.73,.25,.77,.69,1,.39],[.79,.49,.76,.03,.55,.15],[.42,.24,.31,-.07,.51,-.03],[.69,.03,.68,-.31,.91,-.22],[.68,-.48,.56,-.12,.43,-.25],[.29,-.38,.26,-.13,.14,-.25],[.23,-.12,.08,-.11,0,0]].map(p=>p.map((v,i)=>i%2?y+h*v:z+w*v));
   fill(ink,...path);
   line(cream,.017,...path);
  };
  lick(-1.57,.686,1.43,.347);
  lick(-.61,.601,1.47,.478);
  lick(.41,.652,1.46,.353);
  lick(-1.21,.377,1.39,.236);
  lick(-.13,.379,1.372,.266);
  line(red,.012,[-2.42,.798],[-1.85,.888,-1.37,.751,-1.04,.824]);
  line(red,.009,[-1,.844],[.73,.852],[2.57,.811]);
  word('Continental',2.184,.724,.051,cream,{slant:1,squash:.68});
  word('Hot Wheels',2.163,.438,.05,ink,{slant:1,squash:.68});
 });
 top(()=>fill(cream,[-.63,-.76],[.99,-.76],[.99,.76],[-.63,.76]));
 tail(()=>word('CONTINENTAL',0,.737,.047,white));
 }],
 'nft-hxn08':[({both,top,tail,fill,line,word,flipped})=>{
  const flame='#ff691e';
  both(()=>{
   fill(ink,[-1.116,.539],[-.928,.576],[-.653,.363],[-.294,.338],[.832,.445],[-.754,.281],[-1.108,.254]);
   fill('#108ada',[-1.056,.213],[-1.057,.32],[-.574,.342],[.317,.393],[.976,.462],[.405,.356],[-.467,.246]);
   fill(flame,[-1.073,.59],[-.949,.685],[-.399,.677],[-.331,.591]);
   for(const [x,w] of [[.225,.34],[.79,.474],[1.404,.403]]){
    fill(flame,[x,.626],[x+.182,.765],[x+w+.163,.79],[x+w,.649]);
   }
   word('HWNFTG',-.694,.633,.045,ink,{slant:1});
   word('720S',-.826,.398,.055,white,{slant:1});
   word('McLaren',.18,.535,.152,ink,{slant:1,squash:1.11});
   const z=flipped()?-.466:.706;
   fill(ink,[z,.581],[z+.089,.614],[z+.151,.605],[z+.098,.545],[z+.115,.582]);
   word('Hot Wheels',.612,.301,.047,ink,{slant:1,squash:.847});
  });
  top(()=>{
   fill(ink,[-2.281,0],[-2.055,-.266],[-1.253,-.42],[-1.253,.42],[-2.055,.266]);
   fill(flame,[-2.116,0],[-1.948,-.147],[-1.354,-.264],[-1.354,.264],[-1.948,.147]);
   for(const s of [-1,1])line(silver,.014,[-2.134,.169*s],[-1.38,.341*s]);
  });
  tail(()=>word('McLaren',0,.689,.049,ink,{slant:1}));
 }]
};
