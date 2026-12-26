// Corvettes of the 100% series on their own shells (road100-fine-16.js): their dimensions and tyres, and their stripes and numbers laid
// out on those bodies. From photographs of the castings; every line is drawn here, and the maker's emblems are left out.
import {at,along} from './road100-ink-data.js?v=1';

const poly=(a,S,c,...p)=>a.fill(c,...along(S,p));
export const CARS=['100-19028-c53','100-22053-blue','100-22053-yellow','100-b2264-blue','100-b2264-red','100-56594-red','100-56594-silver','100-corvette-c5-22056-silver','100-20440-c98','100-b2266-black','100-b2266-red'].map(key=>({key}));
const SR=at(.860,2.59),W='#f1f0ea',R='#cf2229';
// a lance of white over the wing, a red one in it
const racer=R2=>a=>{a.both(()=>a.word('6',SR(3.050),.590,.330,W,{squash:.76}));
 a.top(()=>{for(const s of [1,-1]){const m=p=>p.map((v,i)=>i%2?s*v:SR(v));a.fill(W,...[[.02,.500],[.02,.760],[.36,.740,.70,.700,1.060,.640],[.70,.610,.36,.560,.02,.500]].map(m));a.fill(R2,...[[.20,.600],[.20,.690],[.46,.690,.66,.670,.860,.646],[.60,.630,.46,.610,.20,.600]].map(m));}});};
// the lower half in a colour of its own
const VC=at(.940,2.44),half=c=>a=>{a.both(()=>poly(a,VC,c,[-.10,.100],[-.10,.462],[0,.470],[.50,.515],[.940,.548],[1.60,.566],[4.60,.572],[4.60,.100]));a.tail(()=>a.fill(c,[-1,.100],[1,.100],[1,.572],[-1,.572]));};
export const ART={'100-19028-c53':[()=>{}],'100-22053-blue':[()=>{}],'100-22053-yellow':[()=>{}],
 '100-b2264-blue':[racer(R)],'100-b2264-red':[racer('#1f4fa3')],
 '100-56594-red':[half('#8f1820')],'100-56594-silver':[half('#54585c')],'100-corvette-c5-22056-silver':[()=>{}],'100-20440-c98':[()=>{}],
 '100-b2266-black':[()=>{}],'100-b2266-red':[()=>{}]};
