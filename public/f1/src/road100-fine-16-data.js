// Corvettes of the 100% series on their own shells (road100-fine-16.js): their dimensions and tyres, and their stripes and numbers laid
// out on those bodies. From photographs of the castings; every line is drawn here, and the maker's emblems are left out.
import {at,along} from './road100-ink-data.js?v=1';

const poly=(a,S,c,...p)=>a.fill(c,...along(S,p));
export const CARS=['100-19028-c53','100-22053-blue','100-22053-yellow','100-b2264-blue','100-b2264-red'].map(key=>({key}));
const c5=(key,H,rear,r)=>({key,dims:{length:4.566,width:1.869,height:H,wheelbase:2.654,trackF:1.575,trackR:1.577},tyres:{front:'245/45 R17',rear,rimF:17,rimR:r}});
CARS.push(...['100-corvette-c5-22056-silver','100-20440-c98'].map(k=>c5(k,1.212,'255/40 R17',17)),...['100-b2266-black','100-b2266-red'].map(k=>c5(k,1.212,'275/40 R18',18)));
CARS.push(...['100-56594-red','100-56594-silver'].map(key=>({key,dims:{length:4.483,width:1.803,height:1.186,wheelbase:2.443,trackF:1.514,trackR:1.534},tyres:{front:'255/50 R16',rear:'255/50 R16',rimF:16,rimR:16}})));
const SR=at(.860,2.59),W='#f1f0ea',R='#cf2229';
// a lance of white over the wing, a red one in it
const racer=R2=>a=>{a.both(()=>a.word('6',SR(3.050),.590,.330,W,{squash:.76}));
 a.top(()=>{for(const s of [1,-1]){const m=p=>p.map((v,i)=>i%2?s*v:SR(v));a.fill(W,...[[.02,.500],[.02,.760],[.36,.740,.70,.700,1.060,.640],[.70,.610,.36,.560,.02,.500]].map(m));a.fill(R2,...[[.20,.600],[.20,.690],[.46,.690,.66,.670,.860,.646],[.60,.630,.46,.610,.20,.600]].map(m));}});};
// the lower half in a colour of its own
const VC=at(1.060,2.443),half=c=>a=>{a.both(()=>poly(a,VC,c,[-.10,.100],[-.10,.518],[0,.516],[.30,.528],[1.06,.542],[2.40,.547],[4.60,.560],[4.60,.100]));a.tail(()=>a.fill(c,[-1,.100],[1,.100],[1,.559],[-1,.559]));};
export const ART={'100-19028-c53':[()=>{}],'100-22053-blue':[()=>{}],'100-22053-yellow':[()=>{}],
 '100-b2264-blue':[racer(R)],'100-b2264-red':[racer('#1f4fa3')],
 '100-56594-red':[half('#8f1820')],'100-56594-silver':[half('#54585c')],'100-corvette-c5-22056-silver':[()=>{}],'100-20440-c98':[()=>{}],
 '100-b2266-black':[()=>{}],'100-b2266-red':[()=>{}]};
