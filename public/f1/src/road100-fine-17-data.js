// Sports and racing cars of the 100% series on their own shells (road100-fine-17.js): their dimensions and tyres, and their stripes and
// numbers laid out on those bodies. From photographs of the castings; every line is drawn here, and the makers' emblems are left out.
import {at} from './road100-ink-data.js?v=1';

const DAYTONA={dims:{length:4.20,width:1.74,height:1.20,wheelbase:2.286,trackF:1.42,trackR:1.44}};
export const CARS=['100-daytona-16742','100-22051-green','100-22051-red','hundred-54510'].map(key=>({key,...DAYTONA})).concat(['100-19486-boxster','100-57348','100-53810-series1'].map(key=>({key}))).concat(['100-viper-16742','100-viper-23400','100-56584-red','100-56584-yellow'].map(key=>({key,
 dims:{length:4.448,width:1.924,height:1.195,wheelbase:2.444,trackF:1.514,trackR:1.530},tyres:{front:'275/40 R17',rear:'335/35 R17',rimF:17,rimR:17}})),['100-22320-xkr','100-56576'].map(key=>({key,dims:{length:4.76,width:1.86,height:1.31,wheelbase:2.62,trackF:1.54,trackR:1.54}})),{key:'100-22320-xkss',dims:{length:4.23,width:1.68,height:1.17,wheelbase:2.30,trackF:1.36,trackR:1.36},tyres:{front:'175/80 R16',rear:'175/80 R16',rimF:16,rimR:16}},{key:'100-22320-xj13',dims:{length:4.42,width:1.80,height:1.10,wheelbase:2.41,trackF:1.46,trackR:1.47}},{key:'100-19486-550',
 // (its whole tail tips up about a pin under the lamps)
 open:{name:['开后舱','关后舱'],view:3,angle:.95,shot:{a:2.481592653589793,R:6.1,h:2.4,y:.62,z:.9,f:[.42,.76],w:3.5}}});
const SD=at(.900,2.286),SV=at(.880,2.444),SS=at(.835,2.44),W='#f1f0ea';
// stripes from nose to tail: [distance of a stripe from the middle, its width]; the tail's too
const bands=(S,L,c,list,end=.96)=>a=>{a.top(()=>{for(const [x,w] of list)for(const s of x?[1,-1]:[1])a.line(c,w,[S(-.10),s*x],[S(L),s*x]);});a.tail(()=>{for(const [x,w] of list)for(const s of x?[1,-1]:[1])a.line(c,w,[s*x,.20],[s*x,end]);});};
export const ART={
 '100-daytona-16742':[bands(SD,4.60,W,[[.135,.200]])],'100-22051-green':[bands(SD,4.60,'#e0d118',[[.120,.150]])],'100-22051-red':[bands(SD,4.60,W,[[0,.310]])],
 'hundred-54510':[a=>{bands(SD,4.60,W,[[.135,.200]])(a);const K='#17181b',R='#cf2229',disc=(x,y,r)=>a.disc(W,x,y,r);
  a.both(()=>{disc(SD(2.360),.520,.180);a.word('15',SD(2.360),.520,.200,K);for(let j=0;j<3;j++){const d=1.862+j*.098;a.fill(W,[SD(d),.480],[SD(d+.08),.480],[SD(d+.08),.546],[SD(d),.546]);a.line(R,.014,[SD(d+.010),.504],[SD(d+.070),.504]);}a.word('COBRA',SD(1.950),.690,.042,W);});
  a.top(()=>{disc(SD(.580),0,.160);a.word('15',SD(.580),0,.180,K,{turn:Math.PI/2});});}],
 '100-viper-16742':[bands(SV,4.90,W,[[.160,.230]])],'100-56584-red':[bands(SV,4.90,W,[[.160,.230]])],'100-56584-yellow':[bands(SV,4.90,W,[[.160,.230]])],
 // red on the left, blue on the right, a broad white band between them
 '100-viper-23400':[a=>{const B='#243c9c',w=.325;a.both(()=>{if(a.flipped())a.fill(B,[-3,0],[3,0],[3,1.6],[-3,1.6]);});a.top(()=>{a.fill(B,[-3,-w],[3,-w],[3,-1.4],[-3,-1.4]);a.fill(W,[-3,-w],[3,-w],[3,w],[-3,w]);});a.tail(()=>{a.fill(B,[w,0],[1.4,0],[1.4,1.4],[w,1.4]);a.fill(W,[-w,0],[w,0],[w,1.4],[-w,1.4]);});}],
 '100-22320-xkss':[()=>{}],'100-22320-xj13':[()=>{}],'100-22320-xkr':[()=>{}],'100-56576':[()=>{}],'100-19486-550':[()=>{}],'100-19486-boxster':[()=>{}],
 '100-57348':[bands(SS,4.40,'#a9acae',[[.092,.120]],.90)],'100-53810-series1':[bands(SS,4.40,'#2b5fc0',[[.092,.120]],.90)],
};
