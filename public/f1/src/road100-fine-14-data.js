// Finned cars of 1957 of the 100% series on their own shells (road100-fine-14.js): their dimensions and tyres, and their numbers, flames
// and two-tone paint laid out on those bodies. From photographs of the castings; every letter and flame is drawn here, and the makers'
// and sponsors' emblems are left out or stand as plain words.
import {at,along,flames} from './road100-ink-data.js?v=1';

// (the stock car's artwork was laid out on a body a little longer between the axles)
const SO=d=>(d-2.520)*.9745,S5=at(.830,3.099),W='#f2f1ec',K='#121315';
const poly=(a,S,c,...p)=>a.fill(c,...along(S,p)),rule=(a,S,c,w,...p)=>a.line(c,w,...along(S,p));

export const CARS=[
 ...['100-olds-20283-blue-white','100-57343','100-54659-oldsmobile'].map(key=>({key,dims:{length:5.31,width:1.96,height:1.482,wheelbase:3.099,trackF:1.55,trackR:1.53},tyres:{front:'215/70 R15',rear:'225/70 R15',rimF:15,rimR:15}})),
 {key:'hundred-54518',dims:{length:5.66,width:2.03,height:1.50,wheelbase:3.30,trackF:1.56,trackR:1.56}},...['100-20977-eldorado','100-26792-black','100-26792-green'].map(key=>({key,dims:{length:5.66,width:2.03,height:1.50,wheelbase:3.30,trackF:1.56,trackR:1.56}})),
 ...['100-eldorado-16452','100-53692-eldorado','100-29786-eldorado'].map(key=>({key,dims:{length:5.70,width:2.02,height:1.46,wheelbase:3.21,trackF:1.56,trackR:1.56}})),
 ...['100-b2270-copper','100-b2270-magenta'].map(key=>({key,dims:{length:5.73,width:1.99,height:1.41,wheelbase:3.20,trackF:1.56,trackR:1.56}})),
 ...['100-fairlane-16452','100-52576-fairlane-black','100-52576-fairlane-red'].map(key=>({key,dims:{length:5.49,width:1.99,height:1.40,wheelbase:3.00,trackF:1.56,trackR:1.54}})),
 ...['100-m3684','100-57337'].map(key=>({key,dims:{length:5.146,width:1.98,height:1.46,wheelbase:2.85,trackF:1.53,trackR:1.49}})),{key:'100-chezoom-15328',dims:{length:5.10,width:1.94,height:1.22,wheelbase:2.86,trackF:1.56,trackR:1.53}},...['100-mongoose-16452','100-54655-design-center'].map(key=>({key,dims:{length:5.55,width:2.00,height:1.41,wheelbase:3.15,trackF:1.50,trackR:1.50}})),
];
// ---- Oldsmobile: black letters edged in white; flames over a yellow nose; a yellow roof and quarter above the spear ----
const number=(a,S,n,d,y,h,c,o,turn)=>{for(const [u,v] of [[-1,0],[1,0],[0,1],[0,-1],[-.7,.7],[.7,-.7],[.7,.7],[-.7,-.7],[1.7,-1]])a.word(n,S(d)+u*h*.045,y+v*h*.045,h,o,{squash:1.05,...turn});a.word(n,S(d),y,h,c,{squash:1.05,...turn});};
// (above the spear, and the roof with its posts)
const over=[[2.905,1.60],[2.905,.960],[2.950,.945],[3.310,.668],[3.440,.646],[4.300,.640],[5.150,.652],[5.300,.652],[5.300,1.60]];
// ---- the Ranchero: long licks from the front wing to the tail, a pale lower half behind them on the copper one ----
const SR=at(.890,2.850),lick=(paint,edge)=>a=>a.both(()=>flames(a,SR,{from:-.10,lo:.590,hi:.740,root:[1.10,.90,1.30],paint,edge,w:.012,rows:[[.580,.044,3.30,.500],[.670,.040,4.60,.640],[.745,.034,3.90,.860]]}));
const SE=at(1.000,3.210),SG=at(.970,3.150);
export const ART={
 '100-olds-20283-blue-white':[a=>{a.both(()=>{number(a,SO,'43',2.420,.610,.420,W,K);a.word('PETTY ENGINEERING',SO(4.420),.800,.090,W,{squash:.72});
   a.disc('#d8332c',SO(3.840),.800,.052);a.word('AIR LIFT',SO(3.840),.800,.040,W,{squash:.86});a.disc('#17181b',SO(3.330),.520,.046);a.disc('#17181b',SO(1.960),.500,.042);a.disc('#d8332c',SO(1.960),.640,.050);a.fill(W,[SO(1.900),.745],[SO(2.020),.745],[SO(2.020),.800],[SO(1.900),.800]);a.word('PURE',SO(1.960),.772,.036,K);
   a.fill(W,[SO(1.440),.560],[SO(1.620),.560],[SO(1.620),.780],[SO(1.440),.780]);a.disc(K,SO(1.530),.670,.066);a.disc(W,SO(1.530),.670,.044);});
  a.top(()=>{number(a,SO,'43',2.560,0,.620,W,K,{turn:Math.PI/2});a.word('277 H.P.',SO(.620),.330,.120,W,{turn:0});a.word('277 H.P.',SO(.620),-.330,.120,W,{turn:0});});}],
 '100-57343':[a=>{const F=[[0,'#f6e21e'],[.30,'#f59a1c'],[1,'#e2451f']];a.both(()=>{flames(a,SO,{from:-.10,lo:.300,hi:.960,root:[1.10,1.26,1.16],paint:F,edge:'#6a2a72',w:.010,rows:[[.560,.040,1.70,.520],[.655,.036,1.96,.640],[.745,.036,1.76,.750],[.835,.034,2.02,.870]]});
   poly(a,SO,W,[2.330,.440],[2.590,.440],[2.590,.760],[2.330,.760]);a.word('133',SO(2.460),.580,.130,K,{squash:.95});poly(a,SO,'#2e8f4c',[2.330,.440],[2.420,.440],[2.420,.500],[2.330,.500]);poly(a,SO,'#d8332c',[2.500,.440],[2.590,.440],[2.590,.500],[2.500,.500]);a.word('LA CARRERA',SO(2.460),.715,.034,K,{squash:.8});
   poly(a,SO,'#f2cf2c',[1.880,.600],[2.240,.600],[2.240,.680],[1.880,.680]);a.word('Cosmos',SO(2.060),.640,.062,K);poly(a,SO,'#2f5fae',[1.880,.510],[2.240,.510],[2.240,.588],[1.880,.588]);a.word('telcel',SO(2.060),.548,.056,W,{slant:1});
   poly(a,SO,'#d9a83a',[3.900,.730],[4.880,.750],[4.880,.850],[3.900,.830]);a.word('MUEBLEQUIPO',SO(4.390),.790,.082,'#8f1a1c',{squash:.80});a.word('MOCKETT',SO(3.560),.420,.050,W);
   a.word('La Carrera Panamericana',SO(2.560),1.372,.060,W,{slant:1,squash:.8});});
  a.top(()=>{a.sides(s=>{const y=v=>v*s;a.fill('#f6e21e',[SO(-.05),0],[SO(-.05),y(1.0)],[SO(.42),y(1.0)],[SO(.42),0]);for(let j=0;j<6;j++){const x=.060+j*.150;a.fill('#f59a1c',[SO(.36),y(x-.075)],[SO(.70),y(x-.060),SO(.94),y(x-.010),SO(1.36-.10*(j%2)),y(x)],[SO(.94),y(x+.020),SO(.70),y(x+.050),SO(.36),y(x+.075)]);}});a.disc('#2f55a8',SO(4.62),0,.260);});}],
 '100-54659-oldsmobile':[a=>{const Y='#f2df1c';a.both(()=>{poly(a,S5,Y,...over);poly(a,S5,Y,[1.74,1.345],[3.10,1.345],[3.10,1.60],[1.74,1.60]);});a.top(()=>a.fill(Y,[S5(1.86),1.02],[S5(5.35),1.02],[S5(5.35),-1.02],[S5(1.86),-1.02]));}],
 '100-29786-eldorado':[a=>{a.both(()=>{flames(a,SE,{from:-.05,lo:.300,hi:.930,root:[1.02,1.30,1.16],paint:[[0,'#a7d84a'],[1,'#6fbf45']],edge:'#7a45a8',w:.016,rows:[[.460,.062,2.60,.420],[.590,.060,3.80,.540],[.715,.056,3.10,.720],[.830,.050,4.40,.850]]});});
  a.top(()=>a.sides(s=>{const y=v=>v*s;a.fill('#a7d84a',[SE(-.05),0],[SE(-.05),y(1)],[SE(.30),y(1)],[SE(.30),0]);for(let j=0;j<4;j++){const x=.110+j*.210,e=1.30-.22*(j%2);a.fill('#a7d84a',[SE(.26),y(x-.105)],[SE(.60),y(x-.080),SE(.90),y(x-.012),SE(e),y(x)],[SE(.90),y(x+.026),SE(.60),y(x+.070),SE(.26),y(x+.105)]);a.line('#7a45a8',.016,[SE(.30),y(x-.100)],[SE(.60),y(x-.080),SE(.90),y(x-.012),SE(e),y(x)],[SE(.90),y(x+.026),SE(.60),y(x+.070),SE(.30),y(x+.100)]);}}));}],
 '100-m3684':[a=>{const S='#d9d9d5';a.both(()=>{poly(a,SR,S,[2.72,.30],[2.80,.560],[3.02,.680],[3.30,.690],[3.60,.660],[4.20,.560],[4.60,.560],[5.10,.640],[5.10,.20],[2.72,.20]);});lick(S,'#efeeea')(a);a.top(()=>a.fill('#eeece6',[SR(1.86),.70],[SR(2.74),.70],[SR(2.74),-.70],[SR(1.86),-.70]));a.both(()=>poly(a,SR,'#eeece6',[1.90,1.345],[2.72,1.345],[2.72,1.60],[1.90,1.60]));}],
 '100-mongoose-16452':[a=>{const A='#c9ccce',Y='#f2c928',labels=['CRANE','ERSON','SIMPSON','MSD','CHAMPION','CRAGAR','HOLLEY','B&M','ARP','FRAM'];
  a.both(()=>{poly(a,SG,A,[3.560,.745],[3.700,.850],[3.950,.900],[4.500,.935],[5.480,.985],[5.480,.560],[5.150,.640],[4.850,.720],[4.400,.750],[3.900,.735]);rule(a,SG,A,.016,[.250,.690],[1.40,.735],[2.60,.745],[3.600,.745]);
   a.word('Danchuk',SG(1.900),.815,.075,W,{slant:true});a.word('Danchuk',SG(1.900),.815,.062,K,{slant:true});a.word('TOM MONGOOSE McEWEN',SG(3.060),.838,.076,Y,{squash:.78});for(let j=0;j<3;j++)a.line(Y,.016,[SG(.300+j*.045),.745],[SG(.315+j*.045),.790]);
   a.disc(Y,SG(1.470),.610,.060);a.word('PENNZOIL',SG(1.470),.610,.044,K,{squash:.8});poly(a,SG,K,[.260,.560],[.520,.560],[.520,.660],[.260,.660]);poly(a,SG,'#c9ccce',[.275,.572],[.505,.572],[.505,.648],[.275,.648]);
   for(let j=0;j<labels.length;j++){const d=1.560+j*.200,y=.300+j*.0250,q=[W,'#2456a8',Y,W][j%4];if(d+.17<3.60){poly(a,SG,q,[d,y],[d+.170,y+.016],[d+.170,y+.066],[d,y+.050]);a.word(labels[j],SG(d+.085),y+.033,.030,q==='#2456a8'?W:K,{squash:.72});}}
   for(let j=0;j<4;j++){const y=.330+j*.066;poly(a,SG,j%2?Y:'#2456a8',[3.460,y],[3.620,y],[3.620,y+.052],[3.460,y+.052]);}a.word('CLASSIC',SG(4.860),.640,.050,Y,{slant:1});a.word('ARP',SG(4.950),.480,.060,'#e98f8a',{slant:1});a.word('EVERCRAFT',SG(4.980),.850,.042,Y,{slant:1});});
  a.top(()=>{a.fill(Y,[SG(1.10),.110],[SG(1.42),.250],[SG(1.42),-.250],[SG(1.10),-.110]);a.fill('#8a2a1c',[SG(1.15),.090],[SG(1.37),.200],[SG(1.37),-.200],[SG(1.15),-.090]);a.word('MONGOOSE',SG(1.44),0,.070,Y,{turn:Math.PI/2});a.line(Y,.018,[SG(.200),.130],[SG(.110),0],[SG(.200),-.130]);a.fill('#141517',[SG(4.10),.700],[SG(4.45),.810],[SG(5.60),.850],[SG(5.60),-.850],[SG(4.45),-.810],[SG(4.10),-.700]);a.fill('#f3dede',[SG(4.60),-.300],[SG(5.05),-.380],[SG(5.05),.380],[SG(4.60),.300]);a.word('MONGOOSE',SG(4.84),0,.130,'#d5302a',{turn:-Math.PI/2,squash:.8});});}],
 '100-54655-design-center':[a=>{const R='#d8371f',Y='#e8ee22',LW=[[1.560,.150],[1.600,.330],[1.780,.560],[2.100,.700],[2.700,.760],[3.300,.780],[3.900,.860],[4.280,.955],[4.420,.900],[5.480,.900],[5.480,.10],[1.560,.10]];
  a.both(()=>{poly(a,SG,W,...LW);poly(a,SG,R,[1.640,.130],[1.660,.360,1.860,.560,2.200,.665],[2.700,.750,3.300,.730,3.640,.790],[3.900,.840,4.120,.900,4.260,.950],[4.140,.780,3.980,.700,3.760,.660],[3.580,.630,3.560,.590,3.640,.560],[3.560,.560,3.460,.590,3.420,.620],[3.440,.500,3.400,.420,3.300,.360],[3.000,.200,2.400,.330,2.000,.300],[1.800,.270,1.680,.200,1.640,.130]);
   a.disc('#c9402a',SG(1.930),.150,.110);a.word('HOT WHEELS',SG(2.640),.510,.235,Y,{squash:.86,slant:.4});a.word('L WOOD',SG(3.020),.860,.048,W,{slant:1});
   for(const [w,d,y,c] of [['SIMPSON',4.900,.780,R],['CHAMPION',4.840,.700,'#2456a8'],['GOODYEAR',4.880,.610,K]])a.word(w,SG(d),y,.044,c,{squash:.9});for(const [w,d,y,c] of [['PENSKE',1.180,.640,W],['WYNNS',1.420,.640,'#e98f8a'],['K&N',1.300,.580,'#e98f8a'],['MSD',1.440,.560,W]])a.word(w,SG(d),y,.036,c,{squash:.9});});
  a.top(()=>{a.fill('#141517',[SG(4.10),.700],[SG(4.45),.810],[SG(5.60),.850],[SG(5.60),-.850],[SG(4.45),-.810],[SG(4.10),-.700]);a.disc(W,SG(4.74),0,.285);a.disc(R,SG(4.74),0,.260);a.word('HOT WHEELS',SG(4.70),0,.110,Y,{turn:-Math.PI/2,squash:.8});a.word('DESIGN CENTER',SG(5.06),0,.080,W,{turn:-Math.PI/2,squash:.95});});}],
 '100-57337':[lick([[0,'#e8502a'],[.6,'#e2602c'],[1,'#d9482a']],'#4a3f9c')],
};
for(const c of CARS)ART[c.key]??=[a=>a.both(()=>{})];
