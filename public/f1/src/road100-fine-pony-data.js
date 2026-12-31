// Three pony cars of the 100% series of 2001 and 2002, redrawn (road100-fine-pony.js): their dimensions, tyres and artwork laid out on those
// bodies. From photographs of the castings; every stripe and letter is drawn here.
import {at,along} from './road100-ink-data.js?v=1';
const K='#18191b',B='#2b86d0',W='#f5f5ef',Y='#e0c62b',R='#b52a2e',S7=at(.960,2.746),SC=at(.930,2.794),S67=at(.790,2.743);
const t15=(f,r)=>({front:f+' R15',rear:r+' R15',rimF:15,rimR:15}),lift=(angle,view=1,R=7.8)=>({name:['开机盖','关机盖'],view,angle,shot:{a:view===1?.66:.66,R,h:3.2,y:.76,z:-1.2}});
export const CARS=[
 {key:'100-53969-firebird',dims:{length:4.86,width:1.94,height:1.28,wheelbase:2.746,trackF:1.57,trackR:1.57},tyres:t15('225/60','245/60'),open:lift(.95)},
 {key:'100-53969-challenger',dims:{length:4.88,width:1.945,height:1.29,wheelbase:2.794,trackF:1.54,trackR:1.56},tyres:t15('225/60','245/60'),open:lift(.95)},
 {key:'100-56291-gt500',dims:{length:4.60,width:1.87,height:1.37,wheelbase:2.743,trackF:1.52,trackR:1.54},tyres:t15('225/60','245/60'),open:lift(-.98,2,7.6)},
];
export const ART={
 '100-53969-firebird':[a=>{
  a.top(()=>{const run=(u,v,x)=>{a.fill(K,[S7(u),-x-.018],[S7(v),-x-.018],[S7(v),x+.018],[S7(u),x+.018]);a.fill(B,[S7(u)+.012,-x],[S7(v)-.012,-x],[S7(v)-.012,x],[S7(u)+.012,x]);};
   run(.14,1.62,.225);run(2.24,3.22,.250);run(4.24,4.90,.225);});
  a.tail(()=>a.fill(B,[-.225,.80],[.225,.80],[.225,1.1],[-.225,1.1]));
  a.both(()=>{const x=S7(2.42);a.word('8',x,.560,.52,K,{squash:1.10});a.word('8',x,.560,.49,W,{squash:1.10});a.word('8',x,.560,.445,B,{squash:1.10});
   a.fill(Y,[S7(1.43),.560],[S7(1.500),.605],[S7(1.62),.605],[S7(1.69),.560],[S7(1.62),.515],[S7(1.500),.515]);a.word('SUNOCO',S7(1.56),.560,.030,K);a.word('TRANS AM',S7(1.56),.470,.046,'#184277',{squash:.9});
   a.fill(R,[S7(1.50),.310],[S7(1.62),.310],[S7(1.62),.420],[S7(1.50),.420]);a.word('8',S7(1.56),.365,.055,W);
   for(const y of [.545,.575])a.line(R,.014,[S7(4.28),y],[S7(4.46),y]);});}],
 '100-53969-challenger':[a=>{
  a.both(()=>{a.fill(K,...along(SC,[[.10,.665],[1.40,.690,2.10,.696,2.72,.700],[3.02,.704,3.22,.752,3.52,.765],[3.96,.775,4.40,.765,4.76,.748],[4.76,.706],[4.40,.722,3.96,.732,3.52,.722],[3.22,.708,3.02,.660,2.72,.656],[2.10,.652,1.40,.648,.10,.628]]));
   a.word('77',SC(2.44),.600,.50,K,{squash:.80,slant:1});a.word('T/A',SC(1.46),.655,.044,'#d7ea5c',{slant:1});});}],
 '100-56291-gt500':[a=>{
  a.top(()=>{for(const [u,v] of [[-.05,1.62],[1.90,3.30],[3.90,4.60]])for(const s of [-1,1])a.fill('#dfe5ea',[S67(u),s*.148-.120],[S67(v),s*.148-.120],[S67(v),s*.148+.120],[S67(u),s*.148+.120]);});
  a.tail(()=>{for(const s of [-1,1])a.fill('#dfe5ea',[s*.148-.12,.80],[s*.148+.12,.80],[s*.148+.12,.96],[s*.148-.12,.96]);});
  a.both(()=>{const L='#cfdbe4';for(const y of [.312,.418])a.line(L,.011,[S67(1.36),y],[S67(3.10),y]);a.fill(L,[S67(1.36),.328],[S67(3.08),.328],[S67(3.08),.402],[S67(1.36),.402]);
   // (the four letters on the door, each in its own colour, reading the same way on both sides)
   const w=[['e','#d8322d'],['b','#2c58b0'],['a','#e9b530'],['y','#4fa83d']],s=a.flipped?.()?-1:1;w.forEach(([q,c],j)=>a.word(q,S67(2.18)+s*(j-1.5)*.165,.605+(j%2?.022:0),.225,c));});}],
};
