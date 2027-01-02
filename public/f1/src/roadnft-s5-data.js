// Series 5: physical redemption castings. No imported image texture. Real-car
// dimensions are approximate simulator references; the Chevrolet is a custom estimate.
const mk=(id,sku,code,name,short,make,year,paint,wheel,dim,tyres,perf,engine,src,real,extra={})=>{
 const [length,width,height,wheelbase,trackF,trackR]=dim,[front,rear,rimF,rimR]=tyres,[ps,nm,kg,zero100,vmax,torque,power,redline,gears,weight,lat,brake,down]=perf;
 return {key:'nft-'+sku.toLowerCase(),id,code,name,short,make:make+' · Hot Wheels NFT',year,series:'NFT 限定',collection:'NFT GARAGE SERIES 5 · '+sku+' (2023)',
 engine,layout:id===921?'后置后驱':weight>.49?'前置后驱':'中置后驱',gearbox:gears+' 速变速箱',drive:'RWD',gears,shift:.22,estimated:true,
 ps,kw:Math.round(ps*.7355),nm,kg,zero100,vmax,rpm:{torque:[torque,torque],power:[power,power]},ratios:null,
 dims:{length,width,height,wheelbase,trackF,trackR},tyres:{front,rear,rimF,rimR},est:{lat,brake,down,downAt:250,redline,front:weight},paint,trim:'#141517',wheel,
 sources:[['实体 NFT Garage Series 5 '+sku+'（照片、漆面、印刷及轮圈）','https://warmwheels.com/hw/'+src],['Mattel 实体兑换车系列清单','https://community.creations.mattel.com/news/hot-wheels/public-news-stories/all-the-physical-cars-from-hot-wheels-nft-garage-drops-r2101/'],['真实车型资料（模拟参考）',real]],...extra};
};
export const CARS=[
 mk(921,'HRX26','PGR','保时捷 911 GT3 RS · NFT','911 GT3 RS','Porsche',2011,'#f3742b','#17181b',[4.46,1.852,1.28,2.355,1.49,1.55],['245/35 R19','325/30 R19',19,19],[450,430,1370,4,310,6750,7900,8500,6,.39,1.16,1.2,75],'3.8 L 水平对置六缸','porsche-911-gt3-rs-2011/spectraflame-burnt-orange-2023-rr10sp','https://en.wikipedia.org/wiki/Porsche_911_GT3'),
 mk(922,'HRX24','AVL','阿斯顿马丁 Vulcan · NFT','Vulcan','Aston Martin',2015,'#c51c2c','#16171a',[4.81,2.075,1.22,2.74,1.71,1.73],['285/35 R19','345/35 R19',19,19],[831,780,1350,2.9,325,6500,7750,8200,6,.51,1.35,1.32,320],'7.0 L 自然吸气 V12','aston-martin-vulcan/spectraflame-volcano-red-2023-rr10spm','https://en.wikipedia.org/wiki/Aston_Martin_Vulcan'),
 mk(923,'HRX22','MFN','迈凯伦 F1 · NFT','McLaren F1','McLaren',1993,'#67943c','#dfe3e3',[4.315,1.836,1.150,2.720,1.540,1.472],['235/45 R17','315/45 R17',17,17],[627,650,1260,3.4,386,5600,7400,7500,6,.42,1.08,1.08,0],'6.1 L V12','mclaren-f1/spectraflame-silverstone-green-2023-rr10spm','https://en.wikipedia.org/wiki/McLaren_F1',{trim:'#d39942',shift:.26}),
 mk(924,'HRX23','PHR','帕加尼 Huayra Roadster · NFT','Huayra Roadster','Pagani',2017,'#ed9e1c','#242326',[4.605,2.036,1.169,2.98,1.68,1.68],['255/30 R20','355/25 R21',20,21],[764,1000,1280,3.0,350,4000,6200,6800,7,.44,1.2,1.25,110],'6.0 L 双涡轮 V12','17-pagani-huayra-roadster/spectraflame-varennesite-arancione-2023-rr5spm','https://www.pagani.com/huayra-roadster/',{ratios:{gears:[3.19,2.10,1.60,1.29,1.10,.96,.789],final:3.0}}),
 mk(925,'HRX25','CPL','雪佛兰 55 Panel Skate Shop · NFT','55 Chevy Panel','Chevrolet',1955,'#68c6df','#141618',[4.87,1.95,1.75,2.885,1.62,1.56],['215/47 R21','255/33 R24',21,24],[360,520,1710,6.8,205,3600,5400,5800,4,.54,.88,.9,0],'定制 V8（模拟估计）','55-chevy-panel/spectraflame-powder-blue-2023','https://en.wikipedia.org/wiki/Chevrolet_Task_Force',{trim:'#ac232d',shift:.3,est:{lat:.88,brake:.9,down:0,redline:5800,front:.54,cda:1.2}})
];
CARS[1].sources.push(['HRX24 实物四视角（FYB45 铸件）','https://www.hwcgarage.com/en/vehicle/aston-martin-vulcan-2023-rouge-hrx24']);
const Black='#17171b',White='#e9e8e4',Silver='#b9bfc0',Red='#a92a32';
const coat=[0,.13,.105,0];
export const PAINT=Object.fromEntries(CARS.map((c,i)=>[c.key,{id:c.id,...(i===4?{atlas:{half:2.62,y:.72,side:.65,tail:4.08}}:{}),number:'NFT'+c.id,finishes:[
 {name:['NFT 烧橙棋旗','NFT 火山红','NFT 银石绿','NFT 琥珀金','NFT 粉蓝滑板店'][i],ink:c.paint,paint:c.paint,coat:i===1?[.19,.084,.184,.142]:i===2?[.215,.088,.192,.12]:i===3?[.203,.082,.193,.125]:i===4?[.146,.098,.18,.134]:[...coat],art:1},
 {name:['GT3 素橙','Vulcan 素红','F1 素绿','Roadster 素金','Panel 素蓝'][i],ink:c.paint,paint:c.paint,coat:[...coat]},
 {name:['GT3 模拟灰','Vulcan 模拟灰','F1 模拟灰','Roadster 模拟灰','Panel 模拟灰'][i],ink:'#92989c',paint:'#92989c',coat:[0,.13,.13,0]}]}]));

export const ART={
 'nft-hrx26':[({both,top,tail,fill,line,word})=>{
  both(()=>{
   // The flag tapers into a single black spear just above the rocker.
   fill(Black,[-.735,.247],[-.735,.278],[-.185,.296],[.102,.346],[.192,.247]);
   for(let row=0;row<3;row++)for(let i=0;i<6;i++)if((row+i)%2===0){
    const point=(a,b)=>[.034+.124*a+.061*b,.245+b*(.053+a*.009)];
    fill(Black,point(i,row),point(i+1,row),point(i+1,row+1),point(i,row+1));
   }
   word('NFTH',-.52,.343,.077,Black,{slant:1});
   word('Hot Wheels',-.52,.429,.037,Black,{slant:1,squash:.94});
  });
  top(()=>{
   fill(Black,[-2.026,0],[-1.98,-.084],[-.93,-.107],[.64,-.107],[.64,.107],[-.93,.107],[-1.98,.084]);
   for(const x of [-1,1])line('#914223',.01,[-1.98,x*.097],[-.91,x*.12],[.64,x*.12]);
   word('GT3 RS',-1.916,0,.042,Silver,{turn:Math.PI/2});
   word('PORSCHE',1.982,0,.11,Black,{turn:Math.PI/2,squash:1.36});
  });
  tail(()=>word('GT3 RS',0,.645,.061,Black,{slant:1}));
 }],
 'nft-hrx24':[({both,top,tail,fill,line,word})=>{
  both(()=>{
   fill(Black,[-1.03,.12],[1.1,.12],[1.04,.422],[.46,.404],[-.55,.426],[-.9,.35]);
   const sweep=[[-.938,.331],[-.61,.497],[-.18,.485],[.465,.467],[1.06,.485]];
   line(Silver,.088,...sweep);
   line(White,.022,[-.92,.357],[-.60,.528],[-.18,.516],[.465,.498],[1.06,.516]);
   line('#f16766',.017,[-.78,.32],[-.56,.408],[.19,.388],[.93,.411]);
   word('HWNFTG',.366,.341,.053,White,{slant:1});word('HOT WHEELS',-.73,.568,.043,White,{slant:1});
   line(Silver,.024,[-.81,.811],[.36,.834],[1.06,.93],[1.48,.922],[1.80,.854]);
  });
  top(()=>{for(const x of [-1,1]){
   line(Silver,.051,[-2.24,x*.04],[-1.76,x*.075],[-.86,x*.30],[-.58,x*.43]);
   line(White,.013,[-2.24,x*.022],[-1.76,x*.057],[-.86,x*.282],[-.58,x*.412]);
   line('#e27879',.021,[-2.18,x*.09],[-1.68,x*.128],[-.81,x*.35]);
  }});
 }],
 'nft-hrx22':[({both,top,tail,fill,line,word})=>{
  both(()=>{
   const glint='#f3f6e6',shadow='#608054';
   fill(Silver,[-1.03,.635],[-.68,.507],[.29,.667],[.71,.78],[.34,.697],[-.64,.575]);
   line(glint,.014,[-1.03,.645],[-.64,.581],[.34,.704],[.71,.787]);
   line(shadow,.014,[-.79,.481],[-.34,.535],[.44,.634],[.84,.778]);
   line(Silver,.024,[-.94,.279],[-.14,.27],[.59,.417],[.949,.564]);
   line(glint,.016,[-.94,.239],[.76,.242]);
   word('F1',-.815,.328,.073,White,{slant:1});word('Hot Wheels',.538,.284,.04,White,{slant:1});
  });
  top(()=>{for(const s of [-1,1]){
   line(Silver,.047,[-2.18,s*.105],[-2.038,s*.193],[-1.68,s*.308],[-1.44,s*.41]);
   line(White,.011,[-2.15,s*.098],[-2.028,s*.17],[-1.68,s*.285],[-1.44,s*.387]);
  }});
  tail(()=>word('McLaren',0,.560,.050,Silver,{slant:1}));
 }],
 'nft-hrx23':[({both,top,tail,fill,line,word})=>{
  both(()=>{
   fill(Black,[-1.114,.514],[-.6,.559],[-.362,.712],[1.445,.822],[1.12,.68],[.765,.61],[.192,.53],[-.88,.426]);
   fill(Black,[.046,.252],[.392,.626],[.956,.73],[.846,.387],[.671,.222],[.312,.188]);
   const gold='#f6b93c';
   line(gold,.041,[-1.12,.539],[-.36,.608],[.52,.691],[1.43,.79]);
   line(White,.012,[-1.066,.538],[-.34,.603],[.549,.688]);
   line(Black,.032,[-1.06,.211],[-.281,.208],[.042,.252],[.269,.361]);
   line(White,.014,[-1.06,.236],[-.273,.233],[.013,.272],[.274,.393]);
   word('92',.549,.528,.267,gold,{slant:1});
   word('PAGANI',.118,.766,.041,Black);word('HWNFTG',-.639,.367,.038,Black,{slant:1});
  });
  top(()=>{
   fill(Black,[-2.41,-.318],[-1.34,-.483],[-1.025,-.549],[-1.025,.549],[-1.34,.483],[-2.41,.318]);
   for(const e of [-1,1])line(Silver,.016,[-2.36,e*.351],[-1.385,e*.503],[-1.027,e*.577]);
   line(White,.052,[-2.32,0],[-1.065,0]);line('#2f914e',.016,[-2.32,-.038],[-1.065,-.038]);line('#a8292a',.016,[-2.32,.038],[-1.065,.038]);
  });
  tail(()=>word('Huayra',.365,.641,.049,Black,{slant:1}));
 }],
 'nft-hrx25':[a=>{const {both,top,tail}=a;
  // (drawn for a van whose cargo sides stood further back and higher: the upper board is moved to this one's)
  const q=([z,y])=>y>1.1?[z-.31,y*.95+.005]:[z,y],fill=(c,...p)=>a.fill(c,...p.map(q)),line=(c,w,...p)=>a.line(c,w,...p.map(q)),word=(t,z,y,...r)=>a.word(t,...q([z,y]),...r),disc=(c,z,y,r)=>a.disc(c,...q([z,y]),r);
  both(()=>{
   const wine='#982633',ink='#191c25',cream='#ffe9bc';
   fill(wine,[-1.07,.826],[1.92,.852],[2.266,.806],[-.828,.379]);
   fill(ink,[-1.018,.805],[2.147,.819],[-.809,.412]);
   line(wine,.024,[-.808,.359],[.437,.36],[.971,.39]);
   word('DECKS   •   TRUCKS   •   WHEELS   •   GRIP TAPE   •   HARDWARE',.09,1.033,.063,wine,{slant:1});
   disc(White,-.091,.634,.211);disc(wine,-.091,.634,.19);disc(ink,-.091,.634,.142);
   word("Ralphy Boy's",-.092,.655,.108,White,{slant:1});
   word('SKATE SHOP',-.086,.494,.093,White,{slant:1});
   word('HWNFTG',1.68,.771,.053,White,{slant:1});
   word('SINCE 1955',2.288,.522,.049,ink);
   fill(wine,[.735,1.553],[2.177,1.538],[2.338,1.258],[.958,1.275]);
   fill(ink,[.794,1.528],[2.157,1.512],[2.258,1.292],[.97,1.303]);
   word('HOT WHEELS',1.378,1.418,.101,'#80dbec',{slant:1});
   for(let j=0;j<3;j++)line(wine,.016,[1.37,1.232-j*.039],[2.28,1.232-j*.039]);
   // Original shop mascot on a tilted board.
   line(ink,.046,[1.984,1.105],[2.288,1.146],[2.34,1.186]);
   for(const x of [2.052,2.243])disc(ink,x,1.101+(x-2)*.10,.034);
   line(ink,.067,[2.064,1.125],[2.19,1.177],[2.237,1.151]);
   line(wine,.103,[2.196,1.146],[2.098,1.283]);
   disc(White,2.049,1.407,.203);disc(ink,2.049,1.407,.186);disc(cream,2.046,1.373,.139);
   for(const x of [1.995,2.094])disc(ink,x,1.394,.024);
   line(ink,.014,[1.989,1.333],[2.043,1.308],[2.105,1.341]);
   line(wine,.036,[1.862,1.484],[2.194,1.508]);
  });
  tail(()=>{word('RALPHY B.',-.30,.822,.072,Black);word('SKATE SHOP',-.30,.718,.06,Red);word('HWNFTG',.31,.949,.061,Black);});
 }]
};
