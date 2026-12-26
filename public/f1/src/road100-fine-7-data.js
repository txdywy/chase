// The Cadillacs of the 100% series, redrawn on the garage's hand-drawn bodies (road100-fine-7.js): their dimensions and tyres, and their
// flames, bright spears and wooden sides laid out on those bodies. From photographs of the castings; every flame and letter is drawn here,
// and the emblems of the makers and of the cafés that ordered some of them are left out or stand as a round sign of our own.
import {at,along,flames,lid} from './road100-ink-data.js?v=1';

const S59=at(.860,3.302),SW=at(.860,3.702),S63=at(.900,3.289),SC=at(.900,3.962);
const SILVER='#cfd3d6',W='#f3f2ec',BLUE='#2c4fae',Y='#f4cf2c',O='#ee7a22',R='#cf2f27',PLUM='#7a2f22',TAN='#e6cb95';
// A flame sheet from the nose along the flank to the door and past it, and its half on the lid.
const fire=(S,paint,edge,{top=paint,long=0,lo=.300,hi=.860,root=[1.46,1.56,1.50,1.40]}={})=>a=>{
 a.both(()=>flames(a,S,{from:-.06,lo,hi,root,paint,edge,w:.014,rows:[[.390,.050,2.30+long,.400],[.520,.052,3.05+long,.540],[.645,.050,2.60+long,.690],[.775,.046,3.20+long*.6,.830]]}));
 lid(a,S,{from:-.06,lo:0,hi:1.06,root:[.44,.54,.46,.58],paint:top,edge,w:.012,rows:[[.085,.058,1.16,.090],[.250,.056,1.30,.265],[.410,.056,1.12,.440],[.570,.056,1.28,.600]]});};
// a round sign on the lid of the boot: a star in a ring, ours
const sign=(S,d,c,edge)=>a=>a.top(()=>{const z=S(d);a.disc(edge,z,0,.165);a.disc(c,z,0,.150);const p=[];for(let j=0;j<10;j++){const r=j%2?.044:.110,q=j*Math.PI/5;p.push([z+r*Math.cos(q),r*Math.sin(q)]);}a.fill(edge,...p);});
const spear=(c,edge)=>a=>a.both(()=>{const p=along(S59,[[.90,.775],[2.40,.768],[3.50,.785],[4.40,.835],[5.10,.900],[5.70,.945],[5.70,1.000],[4.90,.925],[4.10,.850],[3.20,.806],[2.40,.790],[.90,.790]]);a.fill(c,...p);if(edge)a.line(edge,.006,...p);});

// ---- the wooden sides: two rows of dark panels in pale frames, from behind the front wheel to the tail ----
const wood=a=>a.both(()=>{
 const E=[1.355,1.98,3.06,4.03,4.92,5.92],foot=d=>d>3.95&&d<5.12?.470:.345,q=(c,d0,d1,y0,y1)=>a.fill(c,...along(SW,[[d0,y0],[d1,y0],[d1,y1],[d0,y1]]));
 a.fill(TAN,...along(SW,[[1.335,.310],[1.415,.310],[3.96,.310],[4.04,.430],[5.05,.430],[5.12,.310],[5.95,.330],[6.06,.560],[6.06,.905],[1.335,.905]]));
 for(let j=0;j<5;j++){const d0=E[j]+.032,d1=E[j+1]-.032;
  for(const [y0,y1] of [[.655,.868],[foot(mix(d0,d1)),.592]]){if(y1-y0<.05)continue;q(PLUM,d0,d1,y0,y1);
   for(let k=0;k<5;k++){const y=y0+(y1-y0)*(k+.5)/5;a.line(k%2?'#8d3a2a':'#64251b',.006,...along(SW,[[d0+.02,y],[(d0+d1)/2-.1,y+.010*(k%3-1)],[(d0+d1)/2+.15,y-.008*(k%2)],[d1-.02,y+.004]]));}
   a.line('#b8925c',.005,...along(SW,[[d0,y0],[d1,y0],[d1,y1],[d0,y1],[d0,y0]]));}}
 for(const [d,y] of [[1.98,.624],[3.06,.624],[4.03,.624],[4.92,.624]])a.disc('#a88350',SW(d),y,.010);
 a.fill(SILVER,...along(SW,[[3.60,.948],[4.80,.958],[6.00,.985],[6.00,1.018],[4.80,.990]]));});
const mix=(a,b)=>(a+b)/2;

const t15=(f,r)=>({front:f+' R15',rear:r+' R15',rimF:15,rimR:15}),name=['开机盖','关机盖'];
const c59=key=>({key,dims:{length:5.715,width:2.037,height:1.415,wheelbase:3.302,trackF:1.549,trackR:1.549},tyres:t15('225/75','225/75'),open:{name,view:1,angle:1.02,shot:{a:.70,R:9.6,h:3.4,y:.90,z:-.60}}});
const cw=key=>({key,dims:{length:6.115,width:2.037,height:1.458,wheelbase:3.702,trackF:1.549,trackR:1.549},tyres:t15('225/75','225/75'),open:{name,view:1,angle:1.02,shot:{a:.70,R:10.2,h:3.5,y:.92,z:-.60}}});
export const CARS=[...['100-27835-cad59-hardtop','100-29699-cad-black','100-29699-cad-purple','100-m3687'].map(c59),
 {...c59('100-27835-cad59-drop'),dims:{length:5.715,width:2.037,height:1.385,wheelbase:3.302,trackF:1.549,trackR:1.549}},...['100-24560','100-20977-woodie'].map(cw),
 {key:'100-27835-cad63',dims:{length:5.69,width:2.05,height:1.42,wheelbase:3.289,trackF:1.56,trackR:1.56},tyres:t15('225/70','225/70'),open:{name,view:1,angle:1.02,shot:{a:.70,R:9.6,h:3.4,y:.90,z:-.60}}},
 ...['100-20977-hearse','100-29707-hearse-black','100-29707-hearse-white'].map(key=>({key,dims:{length:6.31,width:2.05,height:1.68,wheelbase:3.962,trackF:1.56,trackR:1.56},tyres:t15('235/75','235/75'),...(key.includes('29707')?{open:{name,view:1,angle:1.02,shot:{a:.74,R:10.6,h:3.7,y:1.02,z:-.60}}}:{})}))];
export const ART={
 '100-27835-cad59-hardtop':[a=>{a.both(()=>{a.line('#c5a269',.013,...along(S59,[[.30,.770],[2.4,.772],[4.0,.800],[5.60,.900]]));});sign(S59,4.95,'#d9762a',W)(a);}],
 '100-27835-cad59-drop':[a=>{const p=[[0,Y],[.22,Y],[.50,O],[1,'#e0502c']];fire(S59,p,BLUE,{long:1.90,root:[1.46,1.60,1.50,1.42]})(a);sign(S59,4.95,O,W)(a);}],
 '100-29699-cad-black':[fire(S59,[[0,W],[.12,W],[.24,Y],[.46,O],[.72,R],[1,R]],BLUE)],'100-29699-cad-purple':[()=>{}],'100-m3687':[spear(SILVER,'#8f7436')],
 '100-24560':[wood],'100-20977-woodie':[wood],
 '100-27835-cad63':[a=>{a.both(()=>a.line(SILVER,.013,...along(S63,[[.35,.845],[3.0,.850],[5.25,.860]])));sign(S63,4.90,O,W)(a);}],
 '100-20977-hearse':[fire(SC,[[0,Y],[.20,O],[.50,'#d8452a'],[.80,'#9a3f9a'],[1,'#5a3fae']],'#4a56b8',{lo:.330,hi:.850,root:[1.50,1.60,1.54,1.44]})],
 '100-29707-hearse-black':[()=>{}],'100-29707-hearse-white':[()=>{}],
};
