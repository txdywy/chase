// Muscle cars, drag racers and customs of the 100% series redrawn on the garage's hand-drawn bodies (road100-fine-11.js): their dimensions
// and tyres, and their stripes, flames and letters laid out on those bodies. From photographs of the castings; every flame and letter is
// drawn here, and the makers' emblems and the racers' mascots are left out.
import {at,along,flames,lid} from './road100-ink-data.js?v=1';

const S70=at(.930,2.794),S65=at(.730,3.023),S57=at(.750,2.921),SF=at(.735,2.997),K='#131416',W='#f1f1ec';
const poly=(a,S,c,...p)=>a.fill(c,...along(S,p));

// ---- the 1970 Barracuda: a black lid and strobe bars that grow from the nose to the tail; a thin line over the hip that ends in a block ----
const SHOULDER=d=>d<2.4?.735:d<3.0?.735+.040*((d-2.4)/.6):d<3.7?.775+.014*((d-3)/.7):.789-.040*((d-3.7)/1.1);
const strobe=a=>{a.top(()=>a.fill(K,[S70(.150),-.655],[S70(1.560),-.690],[S70(1.560),.690],[S70(.150),.655]));
 a.both(()=>{for(let j=0;j<46;j++){const d=.300+j*.0935,h=.014+.066*(j/45),w=.052,y=SHOULDER(d);if(d<4.60)poly(a,S70,K,[d,y-h*.70],[d+w,y-h*.70],[d+w,y+h*.45],[d,y+h*.45]);}a.word('AAR',S70(4.42),.660,.050,K,{squash:1});});};
const stick=(word,from=2.55)=>a=>a.both(()=>{const y=d=>SHOULDER(d)+.012,p=[];for(let d=from;d<=4.25;d+=.17)p.push([d,y(d)+.006]);for(let d=4.25;d>=from;d-=.17)p.push([d,y(d)-.010]);poly(a,S70,K,...p);
 poly(a,S70,K,[4.06,y(4.06)+.006],[4.70,y(4.70)+.006],[4.70,.612],[4.30,.612],[4.20,.660],[4.12,y(4.1)-.03]);if(word)a.word(word,S70(4.49),.688,.060,W,{squash:1.05});});
const gills=c=>a=>a.both(()=>{for(let j=0;j<20;j++){const d=1.44+j*.098;poly(a,S70,c,[d,.290],[d+.050,.290],[d+.050,.362],[d,.362]);}});

// ---- the Impala of 1965: a black lower half, a red line along the split, and flames over it ----
const split=a=>{a.both(()=>{poly(a,S65,K,[-.2,.590],[1.2,.592],[2.6,.580],[4.1,.566],[5.4,.560],[5.4,0],[-.2,0]);
  flames(a,S65,{from:-.2,lo:.560,hi:.720,root:[1.16,1.34,1.22],paint:[[0,W],[.30,'#f7e47a'],[.55,'#f2b22c'],[.80,'#e4562a'],[1,'#c8262a']],edge:'#c8262a',w:.011,rows:[[.590,.030,3.10,.600],[.645,.030,3.70,.640],[.695,.026,2.90,.715]]});
  a.line('#c8262a',.014,...along(S65,[[-.2,.592],[1.2,.592],[2.6,.580],[4.1,.566],[5.4,.560]]));});};

// ---- the custom Nomads: flames from the nose ----
const nomadic=a=>{const paint=[[0,'#f4d62a'],[.40,'#f3b428'],[.70,'#ea7a26'],[1,'#e05a28']],edge='#3f7fd0';
 a.both(()=>flames(a,S57,{from:-.1,lo:.16,hi:1.3,root:[1.34,1.52,1.40,1.26],paint,edge,w:.012,rows:[[.400,.058,3.05,.380],[.540,.060,3.50,.520],[.690,.056,3.20,.725],[.850,.050,2.90,.905]]}));
 lid(a,S57,{from:-.1,lo:0,hi:.95,root:[.72,.86,.76],paint,edge,w:.012,rows:[[.060,.040,1.36,.065],[.200,.044,1.44,.235],[.350,.040,1.30,.395]]});};

// (a silver panel on the hind wing, drawn out to a point at the door, with two licks of flame at its tail and a darker edge)
const panel57=a=>a.both(()=>{const C='#d3d8da',E='#56716f',P=[[2.66,.790],[2.86,.880,3.06,.902,3.40,.905],[3.90,.910,4.30,.926,4.72,.950],[4.60,.900,4.62,.880,4.80,.860],[4.72,.820,4.70,.780,4.86,.730],[4.66,.740,4.52,.700,4.50,.600],[4.20,.600,3.90,.690,3.55,.745],[3.20,.790,2.90,.800,2.66,.790]];
 poly(a,S57,C,...P);a.line(E,.016,...along(S57,P));a.word('Hot Wheels',S57(4.02),.836,.098,E,{slant:1,squash:.95});});

// ---- the Fury of 1957: a gold band that widens along the fin ----
const band=a=>a.both(()=>poly(a,SF,'#c9a85c',[.090,.566],[1.6,.612],[3.0,.642],[4.56,.672],[4.80,1.010],[5.10,1.010],[5.10,.572],[3.0,.572],[1.6,.566],[.090,.552]));

// ---- the racers whose shell tips up: names and numbers in plain letters, no sponsors' marks and no mascots ----
const SR=at(.620,3.15);
// stripes along the whole car, seen from above, and what runs over its roof
const along3=(a,c,x,w)=>a.top(()=>a.sides(s=>a.fill(c,[SR(-.1),s*(x-w)],[SR(5),s*(x-w)],[SR(5),s*(x+w)],[SR(-.1),s*(x+w)])));
const star=(a,c,z,x,r)=>{const p=[];for(let j=0;j<10;j++){const q=j*Math.PI/5,k=j%2?r*.42:r;p.push([z+k*Math.cos(q),x+k*Math.sin(q)]);}a.fill(c,...p);};
const snake1=a=>{const B='#2b56b4';along3(a,B,.300,.072);along3(a,'#d2452c',.180,.016);a.top(()=>a.sides(s=>{for(let d=.35;d<4.8;d+=.26)star(a,W,SR(d),s*.300,.044);}));
 a.both(()=>{poly(a,SR,W,[1.20,.360],[3.02,.330],[3.12,.760],[2.90,.800],[1.44,.770],[1.24,.700]);a.line('#2c3a34',.010,...along(SR,[[1.20,.360],[3.02,.330],[3.12,.760],[2.90,.800],[1.44,.770],[1.24,.700],[1.20,.360]]));
  a.word('the',SR(1.52),.690,.085,'#2c3a34',{slant:1});a.word('SNAKE',SR(2.16),.560,.230,'#c08a34',{slant:1,squash:1.02});a.word('SNAKE',SR(2.155),.566,.212,'#e4a343',{slant:1,squash:1.02});
  a.fill('#cf3a2c',[SR(1.36),.385],[SR(2.90),.360],[SR(2.90),.415],[SR(1.36),.440]);a.word('1970',SR(4.52),.760,.070,B,{squash:1});});};
const licks=(a,paint,edge)=>{lid(a,SR,{from:-.1,lo:0,hi:.78,root:[.96,1.12,1.00],paint,edge,w:.016,rows:[[.075,.055,1.86,.060],[.240,.060,1.72,.260],[.430,.055,1.50,.470]]});
 a.top(()=>a.sides(s=>{const f=(d0,rows)=>{for(const [x,h,l] of rows){const q=k=>along(SR,[[d0,s*(x-h*k)],[d0+l*.30,s*(x-h*k),d0+l*.55,s*(x+h*.4),d0+l,s*(x+h*.8)],[d0+l*.60,s*(x+h*1.1*k),d0+l*.30,s*(x+h*k),d0,s*(x+h*k)]]);if(edge)a.fill(edge,...q(1.28));a.fill(paint,...q(1));}};f(2.26,[[.075,.070,1.02],[.230,.066,.80],[.385,.060,.62]]);f(3.92,[[.085,.080,.88],[.270,.080,.72],[.470,.080,.56]]);}));};
const snake2=a=>{licks(a,'#d3342e');a.both(()=>{const B='#2b4f9e';poly(a,SR,B,[1.36,.235],[3.05,.235],[2.98,.760],[1.56,.760]);poly(a,SR,'#d3342e',[-.1,.185],[4.9,.185],[4.9,.215],[-.1,.215]);
  poly(a,SR,'#d3342e',[1.62,.560],[2.02,.700],[2.84,.700],[2.90,.480],[1.96,.480]);a.word('SNAKE II',SR(2.36),.590,.135,W,{slant:1,squash:.98});a.word('SNAKE II',SR(2.30),.345,.105,W,{squash:1.1});
  a.word('SNAKE',SR(4.44),.700,.080,B,{slant:1});a.word('70',SR(.42),.560,.085,B,{squash:1});});};
const goose=a=>{licks(a,'#e2383a',W);a.both(()=>{poly(a,SR,W,[1.22,.330],[2.10,.300,2.70,.320,3.02,.440],[3.08,.560,2.96,.700,2.70,.740],[2.20,.760,1.80,.660,1.22,.330]);
  poly(a,SR,'#d3342e',[1.40,.395],[2.10,.560,2.60,.640,2.96,.600],[2.70,.540,2.20,.440,1.40,.395]);a.word('MONGOOSE',SR(2.40),.475,.120,'#17191c',{slant:1,squash:.92});a.word('II',SR(2.78),.675,.090,'#d3342e',{squash:1.1});
  a.word('713',SR(3.36),1.000,.095,W,{squash:1});a.word('713',SR(4.52),.720,.095,W,{slant:1,squash:1});});};
const blaze=a=>a.both(()=>{const Y='#f2c62a',R='#cf3530';poly(a,SR,W,[1.10,.130],[5.0,.130],[5.0,.800],[4.2,.800],[3.10,.720],[1.90,.560],[1.10,.420]);
 poly(a,SR,R,[1.24,.640],[2.20,.900,3.20,.980,4.70,.930],[4.70,.690],[3.40,.760,2.20,.720,1.24,.640]);a.line(Y,.018,...along(SR,[[1.24,.640],[2.20,.900,3.20,.980,4.70,.930]]));a.line(Y,.014,...along(SR,[[4.70,.690],[3.40,.760,2.20,.720,1.24,.640]]));
 a.word('FIREBIRD',SR(3.10),.812,.140,Y,{slant:1,squash:1.05});a.word('TOP FUEL',SR(2.56),.330,.110,'#1b3f86',{slant:1,squash:1.05});});

const t=(f,r,i=15,j=i)=>({front:`${f} R${i}`,rear:`${r} R${j}`,rimF:i,rimR:j});
const c70=k=>({key:k,dims:{length:4.86,width:1.945,height:1.29,wheelbase:2.794,trackF:1.52,trackR:1.54},tyres:t('235/60','255/60')}),v70=k=>({...c70(k),dims:{length:4.86,width:1.945,height:1.26,wheelbase:2.794,trackF:1.52,trackR:1.54}});
const i65=k=>({key:k,dims:{length:5.331,width:2.022,height:1.33,wheelbase:3.023,trackF:1.62,trackR:1.60},tyres:t('205/65','215/65',14)});
const m65=k=>({key:k,dims:{length:4.61,width:1.78,height:1.29,wheelbase:2.743,trackF:1.43,trackR:1.43},tyres:t('215/60','225/60')});
const n57=k=>({key:k,dims:{length:5.09,width:1.88,height:1.49,wheelbase:2.921,trackF:1.48,trackR:1.48},tyres:t('205/60','255/65')});
export const CARS=[
 ...['100-56583-green','100-56583-yellow','100-85626'].map(c70),...['100-b2278-blue','100-b2278-magenta'].map(v70),
 {key:'100-20282-gold',dims:{length:4.93,width:1.90,height:1.36,wheelbase:2.743,trackF:1.55,trackR:1.56},tyres:t('235/60','275/60')},
 ...['100-b2271-purple','100-b2271-white'].map(i65),...['100-56589-black','100-56589-silver'].map(m65),
 ...['100-24553-custom','100-29697-nomad-black','100-29697-nomad-aqua'].map(n57),
 {key:'100-fury-16452',dims:{length:5.09,width:1.96,height:1.385,wheelbase:2.997,trackF:1.56,trackR:1.56},tyres:t('205/70','275/65',14)},
 {key:'100-54663-fury',dims:{length:5.09,width:1.98,height:1.414,wheelbase:2.997,trackF:1.56,trackR:1.52},tyres:t('205/60','255/60')},
 ...[['100-snake-17824',1.94,1.30,1.56],['hundred-54511',1.94,1.30,1.56],['100-54543',1.94,1.30,1.56],['100-54533',1.93,1.36,1.56]].map(([key,width,height,trackF])=>({key,dims:{length:key==='100-54533'?5.05:4.83,width,height,wheelbase:3.15,trackF,trackR:1.44},tyres:t('165/55','400/45')})),
];
const none=()=>{};
export const ART={
 '100-56583-green':[strobe],'100-56583-yellow':[strobe],'100-85626':[stick('')],'100-b2278-blue':[a=>{stick('CUDA',2.95)(a);gills(K)(a);}],'100-b2278-magenta':[a=>{stick('CUDA',2.95)(a);gills(K)(a);}],
 '100-20282-gold':[none],'100-b2271-purple':[split],'100-b2271-white':[split],'100-56589-black':[none],'100-56589-silver':[none],
 '100-24553-custom':[panel57],'100-29697-nomad-black':[a=>{nomadic(a);panel57(a);}],'100-29697-nomad-aqua':[panel57],'100-fury-16452':[band],'100-54663-fury':[none],
 '100-snake-17824':[snake1],'hundred-54511':[snake2],'100-54543':[goose],'100-54533':[blaze],
};
