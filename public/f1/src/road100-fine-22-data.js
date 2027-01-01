// The fuel altereds of the 100% series (road100-fine-22.js): dimensions, tyres and the artwork laid out on their bodies. From photographs of the castings;
// every flame and letter is drawn here.
import {at,along} from './road100-ink-data.js?v=1';
const W='#f2f0e8',K='#17181a',S=at(.400,2.370),mix=(a,b,t)=>a+(b-a)*t;
const topo=key=>({key,atlas:{half:2.0,y:1,side:.20,tail:2.55},dims:{length:3.12,width:1.77,height:1.540,wheelbase:2.370,trackF:1.400,trackR:1.410},tyres:{front:'105/80 R17',rear:'335/60 R15',rimF:17,rimR:15}});
export const CARS=[...['100-57341','100-53571-pure-hell'].map(topo),{key:'100-53571-winged-express',atlas:{half:2.2,y:.90,side:.20},dims:{length:3.68,width:1.82,height:1.700,wheelbase:2.720,trackF:1.480,trackR:1.460},tyres:{front:'115/80 R16',rear:'345/60 R15',rimF:16,rimR:15}}];
// A shape on one flank: points [distance, height, ...] of car c.
const X=at(.360,2.720),ring=(S,d,y,w,h,n=40,p=1)=>Array.from({length:n},(_,i)=>{const t=i/n*2*Math.PI,q=v=>Math.sign(v)*Math.abs(v)**p;return [S(d+w*q(Math.cos(t))),y+h*q(Math.sin(t))];});
const rows=(a,S,c,w,...l)=>l.forEach(p=>a.line(c,w,...along(S,p)));
export const ART={
 '100-57341':[a=>{const Y='#efe21e',O='#e58a2a',D='#6e2418';
   a.top(()=>{const edge=[[1.40,.40],[1.62,.405],[1.90,.385],[2.30,.385],[2.52,.360],[2.60,.34]],deck=[[2.66,.36],[2.85,.32],[3.02,.24],[3.10,.12]];
    for(const [c,o] of [[O,.018],[Y,0]]){a.fill(c,...[...edge.map(([d,x])=>[S(d),x+o]),...edge.toReversed().map(([d,x])=>[S(d),-x-o])]);a.fill(c,...[...deck.map(([d,x])=>[S(d-(d<2.7?o:0)),x+o]),[S(3.12+o),0],...deck.toReversed().map(([d,x])=>[S(d-(d<2.7?o:0)),-x-o])]);}
    });
   a.tail(()=>{const q=(w,h,n=40)=>Array.from({length:n},(_,i)=>{const t=i/n*2*Math.PI;return [w*Math.cos(t),.885+h*Math.sin(t)];});for(const [c,o] of [[O,.020],[Y,0]])a.fill(c,[-.48-o,1.15],[.48+o,1.15],[.40+o,.86-o],[.24+o,.68-o],[.10,.62-o],[-.10,.62-o],[-.24-o,.68-o],[-.40-o,.86-o]);a.fill('#2147aa',...q(.228,.205));a.fill(O,...q(.150,.132));});
   a.both(()=>{a.fill(Y,...along(S,[[1.40,1.20],[1.40,.990],[1.90,1.040],[2.30,1.030],[2.60,.960],[2.62,1.20]]));a.line(O,.018,...along(S,[[1.40,.985],[1.90,1.035],[2.30,1.025],[2.60,.955]]));
    a.fill(O,...ring(S,1.905,.640,.395,.212));a.fill(Y,...ring(S,1.905,.640,.372,.192));
    const n=a.flipped()?-1:1;for(let j=0;j<8;j++){const c='Rat Trap'[j],o=(j-3.5)*.082;if(c!==' '){a.word(c,S(1.905)+n*o,.660+.018*Math.sin(j*2.1),.150,K,{squash:.98,turn:.06*Math.sin(j*2.6)});a.word(c,S(1.905)+n*o,.660+.018*Math.sin(j*2.1),.132,D,{squash:1,turn:.06*Math.sin(j*2.6)});}}
    a.word('DON GREEN · DALE EMERY',S(1.900),.782,.030,'#b8442c',{slant:1,squash:.95});
    // (the two rats under the name, no more than two shapes with tails)
    for(const [d,s] of [[1.80,1],[2.00,-1]]){a.fill('#3a2f63',...along(S,[[d-.050,.515],[d-.060,.555,d-.020,.585,d+.010,.580],[d+.050,.580,d+.066,.545,d+.060,.515]]));a.disc('#3a2f63',S(d-.020*s),.590,.016);a.disc('#3a2f63',S(d+.018*s),.592,.014);a.line('#3a2f63',.007,...along(S,[[d+.050*s,.520],[d+.090*s,.535,d+.100*s,.560,d+.130*s,.555]]));}});}],
 '100-53571-pure-hell':[a=>{const Y='#f0b81f',R='#c8202a',F='#dfe1e2';
   a.both(()=>{const D=(e)=>[[1.500+e,.395+e],[2.120,.395+e],[2.260-e*.6,.395+e,2.330-e,.500,2.330-e,.600],[2.330-e,.720,2.230-e*.6,.782-e,2.080,.782-e],[1.500+e,.782-e]];
    a.fill(Y,...along(S,D(0)));a.fill(R,...along(S,D(.024)));
    // tongues of a flame that rises from the lower corner by the engine and runs back
    const L=[[1.530,.480],[1.660,.445,1.790,.430,1.950,.440],[2.080,.450,2.180,.500,2.290,.560],[2.170,.545,2.080,.500,1.970,.505],[1.900,.510,1.860,.530,1.840,.560],[1.950,.560,2.060,.600,2.240,.665],[2.100,.660,2.020,.620,1.920,.625],[1.820,.630,1.790,.650,1.760,.680],[1.880,.680,1.960,.720,2.110,.760],[1.960,.770,1.850,.730,1.740,.735],[1.650,.740,1.600,.760,1.530,.770]];
    a.fill(F,...along(S,L));a.fill(R,...along(S,[[1.640,.560],[1.700,.500,1.800,.490,1.890,.485],[1.800,.520,1.760,.560,1.720,.610],[1.690,.660,1.640,.690,1.600,.700],[1.640,.660,1.610,.620,1.640,.560]]));
    const n=a.flipped()?-1:1;for(let j=0;j<9;j++){const c='Pure Hell'[j],o=(j-4)*.072;if(c!==' ')for(const [h,k] of [[.150,'#17181a'],[.128,'#f1efe8']])a.word(c,S(1.930)+n*o,.866+(j%2)*.010,h*.76,k,{squash:.92,turn:.05*Math.sin(j*2.3)});}
    a.word('B B / F A',S(2.330),.815,.028,'#f1efe8');});}],
 '100-53571-winged-express':[a=>{const L='#f2efe8';
   a.both(()=>{const box=(d0,d1,y0,y1,w=.010)=>a.line(L,w,...along(X,[[d0,y0],[d1,y0],[d1,y1],[d0,y1],[d0,y0]]));
    box(1.590,1.920-.33+.33,.390,.890,0);rows(a,X,L,.010,[[1.600,.860],[1.600,.400],[2.420,.400],[2.420,.430]],[[1.730,.430],[2.290,.430],[2.290,.860],[1.730,.860],[1.730,.430]],[[2.340,.860],[2.360,.700,2.460,.580,2.580,.500]],[[2.340,.860],[2.500,.862],[2.640,.930]]);
    const n=a.flipped()?-1:1;for(const [t,y,w] of [['WINGED',.735,.088],['EXPRESS',.560,.0765]])for(let j=0;j<t.length;j++){const x=X(2.010)+n*(j-(t.length-1)/2)*w,s={squash:.86,turn:.07*Math.sin(j*2.4+y*9)},q=y+.012*Math.sin(j*3);a.word(t[j],x,q,.128,L,{...s,squash:.74});}
    a.word('MARCELLUS & BORSCH',X(2.010),.828,.034,L,{squash:.88});a.fill('#17181a',...along(X,[[1.630,.740],[1.700,.740],[1.700,.850],[1.630,.850]]));a.word('5',X(1.665),.795,.060,'#e2c021');a.disc('#e9e7df',X(1.665),.640,.034);a.disc('#1f5fb0',X(1.665),.640,.026);
    a.line(L,.010,...along(X,[[2.840,.750],[3.500,.625]]));a.line(L,.010,...along(X,[[2.840,.560],[3.500,.500]]));});
   a.top(()=>{for(const [d0,d1,w] of [[2.860,3.120,.300],[3.200,3.420,.290]])a.line(L,.012,[X(d0),-w],[X(d1),-w],[X(d1),w],[X(d0),w],[X(d0),-w]);a.line(L,.011,[X(1.600),-.36],[X(1.690),-.40],[X(1.690),.40],[X(1.600),.36],[X(1.600),-.36]);a.word('MARCELLUS & BORSCH',X(1.648),0,.052,L,{turn:-Math.PI/2,squash:.95});});}],
};
void W;void mix;
