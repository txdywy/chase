// Hot Wheels NFT Garage Series 7 physical 2024 fulfillment castings.
// Performance and full-size styling are estimated from references; no
// scanned geometry or downloaded model assets are shipped.
const list='https://www.hwcgarage.com/en/series/virtual-garage-series-7-main-series';
function car(id,sku,code,name,short,brand,year,spec,dims,tyres,paint,wheel,src){
 const [ps,nm,kg,zero100,vmax,redline,gears,engine,layout,gearbox,drive,front,cda,lat,brake,down]=spec;
 const [length,width,height,wheelbase,trackF,trackR]=dims;
 const [f,r,rimF,rimR]=tyres;
 return {key:'nft-'+sku.toLowerCase(),sku,id,code,name:name+' · NFT',short,make:brand+' · Hot Wheels NFT',year,series:'NFT 限定',collection:'NFT GARAGE / SERIES 7 • '+sku+' (2024)',engine,layout,gearbox,drive,gears,shift:gears>5?.12:.21,
 estimated:true,ps,kw:Math.round(ps*.7355),nm,kg,zero100,vmax,rpm:{torque:[Math.round(redline*.65),Math.round(redline*.65)],power:[Math.round(redline*.91),Math.round(redline*.91)]},ratios:null,dims:{length,width,height,wheelbase,trackF,trackR},tyres:{front:f,rear:r,rimF,rimR},
 est:{lat,brake,down,downAt:250,redline,front,cda},paint,trim:'#141618',wheel,sources:[['NFT Garage Series 7 实物完整目录',list],['实物图、涂装、车轮及款号','https://warmwheels.com/hw/'+src]]};
}
export const CARS=[
 car(932,'HWW89','AVN','兰博基尼 Aventador LP700-4','Aventador','Lamborghini',2011,[700,690,1575,2.9,350,8500,7,'6.5 L 自然吸气 V12','中置四驱','7 速 ISR','AWD',.43,.62,1.17,1.22,125],[4.78,2.03,1.14,2.92,1.72,1.70],['255/35 R19','335/30 R20',19,20],'#214c9d','#c6a15a','lamborghini-aventador-lp-700-4/spectraflame-blu-astraeus-2023-mcrr'),
 car(933,'HWW88','ZNR','帕加尼 Zonda R','Zonda R','Pagani',2009,[750,710,1070,2.8,350,8500,6,'6.0 L AMG 自然吸气 V12','中置后驱','6 速序列式','RWD',.44,.70,1.36,1.42,420],[4.88,2.09,1.14,2.785,1.75,1.76],['265/35 R19','325/35 R20',19,20],'#b21b2e','#17181b','pagani-zonda-r/spectraflame-rosso-dubai-2024'),
 car(934,'HWW92','DWN','日产 Datsun 510 旅行车 招财猫','Datsun Wagon','Datsun',1971,[150,165,1050,8.8,183,7000,5,'1.8 L 改装直列四缸','前置后驱','5 速手动','RWD',.53,.72,.91,.90,0],[4.15,1.64,1.36,2.60,1.35,1.38],['185/50 R15','215/55 R15',15,15],'#36b746','#b47d41','71-datsun-bluebird-510-wagon/spectraflame-green-2024-rre'),
 car(935,'HWW90','PWN','道奇 Power Wagon 70','70 Power Wagon','Dodge',1970,[300,570,2350,9.3,170,5700,4,'426 HEMI 改装 V8','前置四驱','4 速手动','AWD',.53,1.25,.73,.76,0],[4.91,2.0,2.22,3.55,1.62,1.63],['285/75 R16','305/70 R16',16,16],'#18745c','#efeee5','70-dodge-power-wagon/spectraflame-forest-green-2024-orrrprf'),
 car(936,'HWW91','96N','保时捷 962 耐力赛车','Porsche 962','Porsche',1984,[680,700,850,3.0,350,8200,5,'2.6 L 涡轮增压水平对置六缸','中置后驱','5 速序列式','RWD',.44,.59,1.41,1.48,390],[4.77,2.05,1.07,2.77,1.65,1.65],['275/35 R17','325/35 R19',17,19],'#d89323','#c4a258','porsche-962/spectraflame-gold-2024-rra'),
 car(937,'HXN07','GCN','GMC 64 Panel 厢式车 ZAMAC','64 GMC Panel','GMC',1964,[270,415,1770,8.8,190,6200,4,'改装 5.7 L V8','前置后驱','4 速手动','RWD',.55,.99,.86,.88,0],[4.83,1.93,1.75,2.921,1.56,1.56],['235/45 R20','275/35 R24',20,24],'#c3c5c6','#191b20','64-gmc-panel/zamac-2024-brr5sp')
];
CARS[0].sources.push(['HWW89 实物','https://www.hwcgarage.com/en/vehicle/lamborghini-aventador-coupe-2023-bleu-hww89']);
CARS[0].sources.push(['Lamborghini Aventador LP 700-4 原型','https://www.lamborghini.com/en-en/history/aventador']);
CARS[1].sources.push(['HWW88 实物多视角','https://www.hwcgarage.com/en/vehicle/pagani-zonda-r-2024-rouge-hww88']);
CARS[1].sources.push(['Pagani · Zonda R','https://www.pagani.com/zonda-r/']);
CARS[4].sources.push(['Porsche · 962 C','https://www.porsche.com/international/accessoriesandservice/classic/models/962-c/']);
CARS[4].sources.push(['HWW91 实物多视角','https://www.hwcgarage.com/en/vehicle/porsche-962-2024-dore-hww91']);
CARS.find(c=>c.id===935).rpm={torque:[3400,3400],power:[4800,4800]};
// Wheelbases are full-size equivalents of approximate packaged side-photo
// axle-centre ratios, rather than claiming the real road-car specification.
const names=['NFT 星蓝金线','NFT 迪拜深红','NFT 翠绿招财猫','NFT 森林绿白顶','NFT 赛道亮金','NFT 裸锌橙纹'];
export const PAINT=Object.fromEntries(CARS.map((c,i)=>[c.key,{id:c.id,number:'S7-'+c.id,finishes:[
 {name:names[i],paint:c.paint,ink:c.paint,coat:i===2?[.19,.084,.182,.14]:i===5?[.104,.234,.263,.048]:[0,.13,.10,0],art:1},
 {name:names[i]+' · 移印关闭',paint:c.paint,ink:c.paint,coat:[0,.13,.10,0]},
 {name:names[i]+' · 模拟银色',paint:'#acadb2',ink:'#acadb2',coat:[0,.16,.12,0]},
 {name:names[i]+' · 模拟夜色',paint:'#252d3e',ink:'#252d3e',coat:[0,.13,.12,0],art:1}
]}]));
PAINT['nft-hxn07'].atlas={half:2.64,y:.62,side:.64,tail:4.43};
PAINT['nft-hww91'].atlas={half:2.636,y:1,side:.851};
const W='#f3efe3',K='#14151a',G='#cba351',R='#c72a2a',B='#284da6',T='#17824d',F='#dc9caa',O='#ed792c';
const hw=(word,x,y,h=.05,c=W)=>word('Hot Wheels',x,y,h,c,{slant:1,squash:.84});
const badge=(fill,z,x)=>{fill(G,[z-.045,x-.035],[z+.055,x-.032],[z+.072,x],[z+.055,x+.032],[z-.045,x+.035]);fill(K,[z-.033,x-.025],[z+.045,x-.022],[z+.058,x],[z+.044,x+.022],[z-.033,x+.025]);};
function cat({fill,line,disc},x,y,s){
 // Original small maneki-neko vector interpretation: pink ears, raised paw,
 // cream face, orange bib, golden oval koban; hand-stamped silhouette.
 const p=(a,b)=>[x+a*s,y+b*s],D=(c,a,b,r)=>disc(c,x+a*s,y+b*s,r*s);
 const shape=(c,...pts)=>fill(c,...pts.map(([a,b])=>p(a,b)));
 D(K,0,0,.29);D(W,0,0,.275);D(K,0,.38,.29);D(W,0,.38,.274);
 shape(K,[-.27,.53],[-.24,.78],[-.045,.60],[.045,.60],[.235,.78],[.27,.53]);shape(W,[-.247,.54],[-.22,.73],[-.06,.60],[.06,.60],[.218,.73],[.246,.54]);shape(F,[-.205,.58],[-.198,.67],[-.105,.588]);shape(F,[.115,.586],[.195,.67],[.218,.58]);
 // Calico markings, closed eyes, whiskers and a ribbed gold coin.
 shape('#d28636',[-.236,.576],[-.113,.642],[.007,.64],[-.021,.521],[-.127,.474]);
 shape(K,[.086,.616],[.19,.63],[.238,.561],[.186,.509],[.112,.527]);
 for(const sign of [-1,1]){
  line(K,.021*s,p(.047*sign,.391),p(.101*sign,.427),p(.161*sign,.392));
  for(let i=0;i<3;i++)line(K,.011*s,p(.135*sign,.334-i*.034),p(.326*sign,.373-i*.069));
 }
 D(F,0,.34,.024);line(K,.014*s,p(-.082,.292),p(-.037,.279),p(0,.315),p(.038,.28),p(.081,.298));
 D(K,-.241,.18,.116);D(W,-.241,.18,.095);D(K,-.32,.46,.12);D(W,-.32,.46,.105);
 for(const a of [-.373,-.32,-.267])D(F,a,.49,.019);
 D(F,-.32,.435,.038);
 shape(R,[-.184,.205],[.184,.205],[.149,.128],[-.149,.128]);D(K,0,.143,.067);D(G,0,.143,.048);
 D(K,.14,-.026,.166);D('#d88a32',.14,-.026,.149);
 for(let i=0;i<4;i++)line(K,.013*s,p(.038,.05-i*.052),p(.242,.05-i*.052));
 D(W,-.12,-.23,.085);D(W,.13,-.23,.085);
}
function blossom(disc,x,y,r){
 for(let n=0;n<5;n++){const a=n*2*Math.PI/5;disc(F,x+r*.52*Math.cos(a),y+r*.52*Math.sin(a),r*.44);}disc('#fbdfa4',x,y,r*.20);
}
export const ART={
 'nft-hww89':[({fill,line,word,both,top,tail,flipped})=>{
  const foil='#eac073';
  both(()=>{
   fill(foil,[-.843,.239],[.706,.239],[.753,.353],[1.111,.729],[1.71,.798],[1.34,.779],[.966,.724],[.622,.348],[.66,.29],[-.843,.29]);
   for(const [i,c] of [T,W,R].entries())fill(c,[-.756+i*.24,.244],[-.521+i*.24,.244],[-.564+i*.24,.306],[-.8+i*.24,.306]);
   // Hollow numerals preserve the moving specular highlight through the print.
   const numeral=(...pts)=>line(foil,.013,...pts.map(([x,y])=>[-.371+(flipped()?-x:x)+.24*(y-.49),y]));
   numeral([-.023,.585],[-.202,.585],[-.238,.55],[-.238,.421],[-.214,.396],[-.046,.396],[-.022,.42],[-.022,.50],[-.17,.50],[-.17,.535],[-.023,.535],[-.023,.585]);
   numeral([-.172,.461],[-.086,.461],[-.086,.435],[-.172,.435],[-.172,.461]);
   numeral([.024,.585],[.201,.585],[.231,.56],[.231,.514],[.209,.49],[.231,.472],[.231,.421],[.206,.396],[.024,.396],[.024,.443],[.164,.443],[.164,.47],[.072,.47],[.072,.511],[.164,.511],[.164,.538],[.024,.538],[.024,.585]);
   hw(word,-.722,.598,.032,foil);word('NFTG',.455,.304,.048,foil,{slant:1});
  });
  top(()=>badge(fill,-2.219,0));
  tail(()=>word('Lamborghini',0,.584,.046,foil,{slant:1}));
 }],
 'nft-hww88':[({fill,line,word,both,top})=>{
  both(()=>{
   fill(K,[-1.02,.237],[-.96,.595],[-.66,.561],[.21,.633],[.958,.705],[.947,.226],[.376,.214],
    [.114,.321],[-.573,.256]);
   fill('#951623',[-1.014,.228],[-.694,.274],[.117,.334],[.314,.233]);
   for(const [i,c] of [T,W,R].entries()){
    const dy=i*.021;
    line(c,.02,[-1.073,.371+dy],[-.914,.4+dy],[.121,.44+dy],[.986,.522+dy]);
    line(c,.018,[1.718,.605+dy],[1.977,.565+dy],[2.291,.524+dy]);
   }
   hw(word,-.724,.5,.041,W);word('Zonda R',.639,.367,.069,W,{slant:1});
   word('HWNFTG',.637,.289,.036,W);word('Horacio Pagani',.672,.671,.043,W,{slant:1});
  });
  top(()=>{
   fill(K,[-2.4,-.043],[-2.4,.043],[-1.197,.229],[-1.069,.173],[-1.069,-.173],[-1.197,-.229]);
   for(const [i,c] of [T,W,R].entries())line(c,.018,[-2.324,(i-1)*.019],[-1.147,(i-1)*.019]);
   fill(K,[.609,-.402],[.609,.402],[1.676,.462],[1.676,-.462]);
  });
 }],
 'nft-hww92':[({fill,line,word,disc,both,top,tail})=>{
  both(()=>{
   const bronze='#c29141';
   fill(K,[-1.016,.69],[2.139,.69],[2.17,.54],[1.719,.482],[.976,.419],[.72,.285],[-.778,.285]);
   fill('#3a3937',[-.716,.457],[1.123,.457],[.878,.296],[-.566,.296]);
   for(const [h,c,w] of [[.675,bronze,.022],[.521,bronze,.016],[.308,W,.017],[.248,K,.031]])line(c,w,[-.862,h],[.389,h],[.979,h]);
   line(bronze,.022,[1.502,.534],[1.926,.524],[2.194,.571]);
   for(let j=0;j<4;j++)fill(bronze,[-.982+j*.263,.667],[-.847+j*.263,.667],[-.748+j*.263,.587],[-.913+j*.263,.587]);
   for(const [z,y,r] of [[-.498,.345,.056],[-.368,.486,.064],[-.114,.334,.081],[.075,.586,.077],[.32,.739,.06],[.839,.673,.069],[.723,.323,.076]])blossom(disc,z,y,r);
   cat({fill,line,disc},.532,.447,.575);
   word('HWNFTG',-.281,.422,.047,W,{slant:1});word('510',1.938,.367,.127,W,{slant:1});
   word('D A T S U N',1.788,.746,.047,K);
  });
  top(()=>{cat({fill,line,disc},-.10,0,.68);cat({fill,line,disc},-1.40,0,.41);for(const [z,x,r] of [[-1.78,.35,.07],[-1.74,-.46,.08],[-.48,.36,.10],[.27,-.45,.08],[.68,.48,.08],[1.11,-.35,.07]])blossom(disc,z,x,r);});
  tail(()=>word('510',.42,.75,.04,W));
 }],
 'nft-hww90':[({fill,line,word,disc,both,top,tail})=>{
  both(()=>{
   const green='#125140',white='#f2f5ea';
   fill(white,[-1.406,1.192],[-.991,.755],[.449,.755],[1.244,1.199],[.736,1.199],[.179,.862],[-.777,.862],[-1.178,1.192]);
   fill(white,[-1.109,1.191],[-.765,1.191],[-.148,.784],[-.632,.809]);
   fill(white,[.059,1.188],[.637,1.19],[.204,.905]);
   fill(K,[-.789,.732],[-.196,.732],[-.349,1.454],[-.946,1.454]);
   for(const [y,w] of [[1.212,.016],[1.252,.025],[1.291,.012]])line(white,w,[-2.339,y],[-.888,y],[.327,y],[1.313,y+.009],[2.296,y+.009]);
   line(green,.014,[-1.102,1.179],[-.763,1.179],[-.267,.873]);
   disc(K,-.568,1.042,.235);disc(white,-.568,1.042,.204);word('70',-.568,1.042,.187,K,{slant:1});
   word('HEMI',-1.557,1.36,.061,W,{slant:1});word('Dodge',1.897,1.355,.061,W,{slant:1});
   word('HWNFTG',2.227,1.035,.034,W);hw(word,.608,.858,.04,W);
   fill(W,[2.051,1.194],[2.364,1.194],[2.315,1.095],[2.125,1.096]);
  });
  top(()=>{for(const x of [-.64,.64])line(W,.015,[-2.264,x],[-1.239,x]);});
  tail(()=>{fill(K,[-.19,.883],[.19,.883],[.19,1.002],[-.19,1.002]);word('HWNFTG',0,.94,.044,W);});
 }],
 'nft-hww91':[({fill,line,word,both,top,disc})=>{
  both(()=>{
   // The Racing Project wedge runs under the exhaust, leaving the gold
   // field around 68 and a second white panel behind the rear wheel.
   fill(W,[-.456,.104],[.075,.663],[1.503,.663],[1.518,.102]);
   fill('#ce2133',[-.587,.113],[-.696,.186],[-.344,.186],[-.192,.653],[.255,.653],[-.264,.11]);
   fill(B,[.019,.389],[.081,.449],[.947,.468],[.934,.422]);
   fill('#18366e',[-.181,.146],[-.063,.251],[.756,.251],[.838,.146]);
   word('68',-.63,.363,.31,K,{squash:1.18});word('PORSCHE',.597,.57,.052,K,{squash:1.38});
   word('HW Racing Project',.337,.199,.051,W,{slant:1,squash:1.18});
   disc(K,.934,.188,.066);disc(W,.934,.188,.047);word('hw',.934,.19,.036,K,{slant:1});
   fill(W,[1.723,.657],[2.455,.655],[2.07,.235],[1.701,.119]);
   fill(R,[1.967,.4],[2.199,.62],[2.381,.634],[2.096,.382]);
   fill(B,[2.031,.727],[2.527,.727],[2.527,.951]);
   hw(word,2.237,.81,.062,K);
   fill(B,[-2.218,.119],[-1.802,.117],[-1.782,.217],[-1.986,.217]);
  });
  top(()=>{
   fill(W,[-1.827,-.248],[-1.363,-.24],[-1.363,.24],[-1.827,.248]);
   word('68',-1.53,0,.207,K,{turn:Math.PI/2,squash:1.04});
   word('PORSCHE',-1.745,0,.049,K,{turn:Math.PI/2,squash:1.09});
   badge(fill,-1.993,0);
   for(const s of [-1,1]){
    line(R,.043,[-1.81,s*.243],[-1.365,s*.246],[-1.252,s*.321]);
    line(B,.026,[-1.81,s*.287],[-1.382,s*.291]);
    fill(R,[.182,s*.341],[1.214,s*.61],[1.376,s*.47],[.68,s*.206]);
   }
   word('HWNFTG',-.16,0,.071,W,{turn:Math.PI/2});
  });
 }],
 'nft-hxn07':[a=>{const {both,top,tail}=a;
  // (drawn for a taller van with a longer wheelbase: brought to the measures of this one)
  const q=([z,y])=>[z*.955+.02,y>1.1?y*.99-.066:y*.93],fill=(c,...p)=>a.fill(c,...p.map(q)),line=(c,w,...p)=>a.line(c,w,...p.map(q)),word=(t,z,y,...r)=>a.word(t,...q([z,y]),...r);
  both(()=>{
   const cobalt='#236ead',coal='#27272a',orange='#f07128';
   fill(coal,[-1.137,.807],[2.475,.807],[2.497,.420],[2.250,.420],[2.080,.640],[1.900,.670],[1.180,.670],[1.090,.610],[.960,.215],[-.880,.215]);
   fill(orange,[-1.102,.784],[-.747,.766],[-.830,.270],[-.930,.250]);
   line(orange,.031,[-1.104,.827],[2.496,.827]);
   line(cobalt,.025,[-2.303,.951],[-.926,.991],[.258,1.019],[2.429,1.039]);
   for(const y of [.285,.383,.497])line(cobalt,.018,[-.812,y],[.676,.749],[-.093,.538],[.456,.577],[-.314,.309]);
   fill(coal,[.323,1.215],[.324,1.627],[2.196,1.601],[2.34,1.221]);
   line(orange,.026,[.32,1.644],[2.187,1.619]);
   line(cobalt,.018,[.354,1.242],[2.269,1.242]);
   fill(orange,[.343,1.241],[.655,1.241],[.791,1.605],[.342,1.605]);
   for(const y of [1.305,1.493,1.557])line(cobalt,.016,[.752,y],[1.509,1.547],[1.016,1.443],[1.714,1.285]);
   word('2',.531,1.423,.252,W,{slant:1});word('HWNFTG',1.871,1.381,.062,cobalt,{slant:1});
  });
  top(()=>{for(const x of [-1,1]){
   line(B,.017,[-2.166,x*.485],[-1.181,x*.522]);
   line(O,.021,[-2.142,x*.42],[-1.825,x*.25],[-1.983,x*.26],[-1.39,x*.048]);
  }});
  tail(()=>{a.fill('#101115',[-.520,.560],[-.190,.560],[-.190,.700],[-.520,.700]);a.word('HWNFTG',-.355,.630,.047,W);});
 }]
};
