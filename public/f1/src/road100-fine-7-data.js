// The Cadillacs of the 100% series, redrawn on the garage's hand-drawn bodies (road100-fine-7.js): their dimensions and tyres, and their
// flames, bright spears and wooden sides laid out on those bodies. From photographs of the castings; every flame and letter is drawn here,
// and the emblems of the makers and of the cafés that ordered some of them are left out or stand as a round sign of our own.
import {at,along,flames,lid} from './road100-ink-data.js?v=1';
import {traced} from './road100-trace-data.js?v=1';

const S59=at(.860,3.302),SW=at(.860,3.702),S63=at(.900,3.289),SC=at(.900,3.962);
const SILVER='#cfd3d6',W='#f3f2ec',BLUE='#2c4fae',Y='#f4cf2c',O='#ee7a22',R='#cf2f27',PLUM='#7a2f22',TAN='#e6cb95';
// A flame sheet from the nose along the flank to the door and past it, and its half on the lid.
const fire=(S,paint,edge,{top=paint,long=0,lo=.300,hi=.860,root=[1.46,1.56,1.50,1.40]}={})=>a=>{
 a.both(()=>flames(a,S,{from:-.06,lo,hi,root,paint,edge,w:.014,rows:[[.390,.050,2.30+long,.400],[.520,.052,3.05+long,.540],[.645,.050,2.60+long,.690],[.775,.046,3.20+long*.6,.830]]}));
 lid(a,S,{from:-.06,lo:0,hi:1.06,root:[.44,.54,.46,.58],paint:top,edge,w:.012,rows:[[.085,.058,1.16,.090],[.250,.056,1.30,.265],[.410,.056,1.12,.440],[.570,.056,1.28,.600]]});};
// a round sign on the lid of the boot: a star in a ring, ours
const sign=(S,d,c,edge)=>a=>a.top(()=>{const z=S(d);a.disc(edge,z,0,.165);a.disc(c,z,0,.150);const p=[];for(let j=0;j<10;j++){const r=j%2?.044:.110,q=j*Math.PI/5;p.push([z+r*Math.cos(q),r*Math.sin(q)]);}a.fill(edge,...p);});
const spear=(c,edge)=>a=>a.both(()=>{const p=along(S59,[[.90,.775],[2.40,.768],[3.50,.785],[4.40,.835],[5.10,.900],[5.70,.945],[5.70,1.000],[4.90,.925],[4.10,.850],[3.20,.806],[2.40,.790],[.90,.790]]);a.fill(c,...p);if(edge)a.line(edge,.006,...p);});

// ---- the wooden sides: three bays a side, each a thin dark panel over a deep one in a pale frame; the last draws in towards the tail ----
const wood=a=>a.both(()=>{
 const top=d=>d<3.9?.806:.806-.080*((d-3.9)/1.88)**1.3,foot=d=>d<4.2?.300:.300+.150*((d-4.2)/1.58),mid=d=>top(d)-.158*(top(d)-foot(d))/.506;
 const strip=(f,g,d0,d1)=>{const n=8,q=[];for(let j=0;j<=n;j++){const d=d0+(d1-d0)*j/n;q.push([d,f(d)]);}for(let j=n;j>=0;j--){const d=d0+(d1-d0)*j/n;q.push([d,g(d)]);}return along(SW,q);};
 a.fill(TAN,...strip(top,foot,1.760,5.800));
 for(const [d0,d1] of [[1.792,2.862],[2.926,3.884],[3.950,5.766]])for(const [f,g] of [[d=>top(d)-.030,d=>mid(d)+.014],[d=>mid(d)-.014,d=>foot(d)+.032]]){
  a.fill(PLUM,...strip(f,g,d0,d1));
  for(let k=0;k<4;k++){const y=d=>f(d)+(g(d)-f(d))*(k+.5)/4,m=(d0+d1)/2;a.line(k%2?'#8d3a2a':'#64251b',.006,...along(SW,[[d0+.02,y(d0)],[m-.1,y(m)+.006*(k%3-1)],[m+.15,y(m)-.006*(k%2)],[d1-.02,y(d1)+.003]]));}
  a.line('#b8925c',.005,...strip(f,g,d0,d1));}
 for(const d of [2.894,3.917])a.line('#a88350',.006,...along(SW,[[d,top(d)],[d,foot(d)]]));
 a.fill(SILVER,...along(SW,[[4.900,.948],[5.20,.962],[6.00,.985],[6.00,1.018],[5.20,.990]]));});

// ---- 1963, satin black: white under the front wing that runs back along the flank in crossing blades edged in blue, set point by point ----
const BLADES={
 A:[[.143,.671,1],[.394,.74],[.702,.812],[1.063,.84],[1.343,.861],[1.623,.857],[1.931,.819,1],[1.623,.826],[1.446,.761],[1.362,.676],[1.353,.59,1],[1.409,.667],[1.577,.734],[1.81,.764],[1.975,.775],[2.2,.817],[2.6,.856],[3.1,.834],[3.387,.764],[3.56,.676],[3.76,.682,1],[3.56,.65],[3.387,.651],[3.2,.602],[2.8,.62],[2.525,.637],[2.2,.598],[1.975,.535],[2,.502],[2.3,.549],[2.7,.557],[3.1,.508],[3.387,.539],[3.56,.609],[3.778,.655],[3.995,.649],[4.213,.624],[4.453,.531,1],[4.213,.603],[3.951,.628],[3.734,.603],[3.517,.537],[3.3,.481],[2.9,.458],[2.6,.463],[2.85,.442],[3.115,.328,1],[2.85,.411],[2.55,.436],[2.25,.4],[1.975,.362],[1.913,.306],[1.922,.198,1],[1.511,.189,1],[1.46,.214],[1.297,.381],[1.157,.496],[1.063,.524],[.702,.527],[.438,.536],[.174,.546],[.042,.538,1],[.042,.661,1]],
 B:[[3.16,.625,1],[3.343,.656],[3.495,.743],[3.56,.808],[3.691,.837],[3.821,.829],[3.921,.774],[3.791,.766,1],[3.995,.762],[4.213,.726],[4.444,.644],[4.305,.727],[4.147,.824,1],[4.328,.736],[4.49,.675],[4.72,.644],[4.905,.673],[5.075,.735,1],[4.905,.653],[4.72,.629],[4.467,.652,1],[4.605,.537,1],[4.374,.624],[4.168,.689],[3.951,.735],[3.734,.735],[3.56,.701],[3.43,.637],[3.3,.604]],
 C:[[2.72,.687,1],[2.9,.764],[3.15,.769],[3.322,.724],[3.422,.689,1],[3.322,.668],[3.1,.646],[2.9,.657]],
 D:[[2.525,.627,1],[2.7,.562],[3,.527],[3.3,.553],[3.517,.629,1],[3.322,.617],[3.1,.605],[2.8,.615]],
 E:[[1.553,.496,1],[1.763,.472],[1.95,.593],[2.09,.638,1],[1.95,.558],[2.2,.598],[2.4,.602],[2.6,.534],[2.7,.506,1],[2.4,.525],[2.15,.51],[1.903,.455],[1.717,.446]],
 F:[[1.567,.576,1],[1.717,.538],[1.903,.552],[2.05,.61,1],[1.903,.531],[1.717,.507]],
 G:[[1.647,.386,1],[1.81,.356],[2,.38],[2.3,.447,1],[2.1,.392],[1.95,.323],[1.763,.345]],
 H:[[1.88,.625,1],[2,.706],[2.2,.751],[2.4,.734],[2.55,.702,1],[2.45,.761],[2.3,.784],[2.1,.77]],
 I:[[.746,.701,1],[.856,.752],[1.063,.795],[1.343,.851,1],[1.11,.826],[.878,.775]],
 J:[[.328,.71,1],[.482,.741],[.649,.731,1],[.482,.716]],
};
const blades=[a=>{const I='#eef2f6',D='#141516',B='#2464b4';
 a.both(()=>{for(const k of 'AB'){const p=traced(S63,BLADES[k]);a.fill(I,...p);a.line(B,.020,...p);}for(const k of 'CDEFGHIJ'){const p=traced(S63,BLADES[k]);a.fill('CDE'.includes(k)?D:B,...p);a.line(B,.014,...p);}});
 // (a fine mirrored ornament on the lid and one on the boot)
 a.top(()=>a.sides(s=>{for(const [d,g] of [[.42,1],[5.10,-1]]){const q=(c,w,...p)=>a.line(c,w,...p.map(r=>r.map((v,i)=>i%2?v*s:S63(d+g*v))));
  q(I,.009,[.03,.004],[.10,.05,.02,.08,.06,.16],[.08,.20,.05,.26,.05,.36]);q(B,.008,[-.02,.01],[.02,.08,.10,.06,.09,.14],[.08,.20,.03,.18,.03,.12]);q(I,.007,[-.05,.03],[-.01,.09,.05,.10,.03,.24]);q(B,.008,[.13,.004],[.10,.03,.06,.03,-.06,.004]);}}));
}];

const t15=(f,r)=>({front:f+' R15',rear:r+' R15',rimF:15,rimR:15}),name=['开机盖','关机盖'];
const c59=key=>({key,dims:{length:5.715,width:2.037,height:1.415,wheelbase:3.302,trackF:1.549,trackR:1.549},tyres:t15('225/75','225/75'),open:{name,view:1,angle:1.02,shot:{a:.70,R:9.6,h:3.4,y:.90,z:-.60}}});
const cw=key=>({key,dims:{length:6.115,width:2.037,height:1.530,wheelbase:3.702,trackF:1.549,trackR:1.549},tyres:t15('225/75','225/75'),open:{name,view:1,angle:1.02,shot:{a:.70,R:10.2,h:3.5,y:.92,z:-.60}}});
export const CARS=[...['100-27835-cad59-hardtop','100-29699-cad-black','100-29699-cad-purple','100-m3687'].map(c59),
 {...c59('100-27835-cad59-drop'),dims:{length:5.715,width:2.037,height:1.385,wheelbase:3.302,trackF:1.549,trackR:1.549}},...['100-24560','100-20977-woodie','100-29216-eldorado-woody'].map(cw),
 ...['100-27835-cad63','100-54665-cad63'].map(key=>({key,dims:{length:5.69,width:2.05,height:1.39,wheelbase:3.289,trackF:1.56,trackR:1.56},tyres:t15('225/70','225/70'),open:{name,view:1,angle:1.02,shot:{a:.70,R:9.6,h:3.4,y:.90,z:-.60}}})),
 ...['100-20977-hearse','100-29707-hearse-black','100-29707-hearse-white'].map(key=>({key,dims:{length:6.31,width:2.05,height:1.68,wheelbase:3.962,trackF:1.56,trackR:1.56},tyres:t15('235/75','235/75'),...(key.includes('29707')?{open:{name,view:1,angle:1.02,shot:{a:.74,R:10.6,h:3.7,y:1.02,z:-.60}}}:{})}))];
export const ART={
 '100-54665-cad63':blades,'100-29216-eldorado-woody':[wood],
 '100-27835-cad59-hardtop':[a=>{a.both(()=>{a.line('#c5a269',.013,...along(S59,[[.30,.770],[2.4,.772],[4.0,.800],[5.60,.900]]));});sign(S59,4.95,'#d9762a',W)(a);}],
 '100-27835-cad59-drop':[a=>{const p=[[0,Y],[.22,Y],[.50,O],[1,'#e0502c']];fire(S59,p,BLUE,{long:1.90,root:[1.46,1.60,1.50,1.42]})(a);sign(S59,4.95,O,W)(a);}],
 '100-29699-cad-black':[fire(S59,[[0,W],[.12,W],[.24,Y],[.46,O],[.72,R],[1,R]],BLUE)],'100-29699-cad-purple':[()=>{}],'100-m3687':[spear(SILVER,'#8f7436')],
 '100-24560':[wood],'100-20977-woodie':[wood],
 '100-27835-cad63':[a=>{a.both(()=>a.line(SILVER,.013,...along(S63,[[.35,.780],[3.0,.800],[5.25,.860]])));sign(S63,4.90,O,W)(a);}],
 '100-20977-hearse':[fire(SC,[[0,Y],[.20,O],[.50,'#d8452a'],[.80,'#9a3f9a'],[1,'#5a3fae']],'#4a56b8',{lo:.330,hi:.850,root:[1.50,1.60,1.54,1.44]})],
 '100-29707-hearse-black':[()=>{}],'100-29707-hearse-white':[()=>{}],
};
