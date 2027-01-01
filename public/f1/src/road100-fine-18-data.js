// Tuned cars of the 100% series on their own shells (road100-fine-18.js): their dimensions and tyres. Most decals stay as they were laid out;
// those that the new shells broke up are drawn again here. From photographs of the castings; every line is drawn here.
import {at} from './road100-ink-data.js?v=1';

export const CARS=['100-54549','100-53546-focus','100-b5339','100-56587-blue','100-56587-purple-tinted','100-56587-purple-clear','100-53546-civic','100-57340','100-b2261-rr6','100-b2261-pc6','100-b2262-silver-rr6','100-b2262-silver-pc6','100-b2262-white','100-56588-orange','100-56588-white','100-85736','100-b2259-blue','100-b2259-red','100-b2263-magenta','100-b2263-pearl-white','100-56585-green','100-56585-yellow'].map(key=>({key}));
const SF=at(.850,2.61),SM=at(.870,2.70),SC=at(.890,2.62),K='#17181b',W='#f2f1ec',R='#d3232b';
const poly=(a,S,c,...p)=>a.fill(c,...p.map(q=>q.map((v,i)=>i%2?v:S(v)))),rule=(a,S,c,w,...p)=>a.line(c,w,...p.map(q=>q.map((v,i)=>i%2?v:S(v))));
// letters built of lines, that stand on a slope: strokes as [[u, v], …] in a cell one wide and one high
const Z=[[[0,1],[1,1],[0,0],[1,0]]],X=[[[0,1],[1,0]],[[0,0],[1,1]]],THREE=[[[0,1],[1,1],[.35,.55],[.95,.42],[.80,.02],[0,0]]];
const cougar=a=>{a.both(()=>{poly(a,SM,'#eef01c',[-.2,0],[1.260,0],[1.240,.836],[1.080,.822,.900,.800],[.640,.750,.400,.650],[.160,.572],[-.2,.520]);
  // (orange tongues out of the yellow, each to a point, in a grey line; a red one that sweeps back over the rear wing)
  const fire=[[1.180,.225],[1.260,.840],[1.420,.850,1.500,.822],[1.900,.800,2.300,.690,2.560,.735],[2.300,.640,2.050,.700,1.780,.640],[2.050,.650,2.300,.560,2.540,.640],[2.300,.520,2.050,.590,1.600,.520],[1.900,.540,2.100,.430,2.380,.490],[2.100,.380,1.900,.450,1.540,.395],[1.800,.410,1.950,.320,2.180,.365],[1.900,.260,1.700,.330,1.420,.290],[1.560,.260,1.700,.235]];
  poly(a,SM,'#f0861c',...fire);a.line('#6d6a7c',.012,...fire.map(q=>q.map((v,i)=>i%2?v:SM(v))));
  poly(a,SM,'#eef01c',[1.150,.225],[1.150,.600],[1.240,.836],[1.330,.790,1.360,.690],[1.300,.560,1.290,.400],[1.300,.300,1.280,.225]);
  const sweep=[[1.900,.720],[2.200,.790,2.420,.800],[2.900,.800,3.300,.850,3.700,.930],[3.300,.800,2.900,.735,2.420,.728],[2.200,.735,2.060,.730,1.900,.720]];poly(a,SM,'#e8452c',...sweep);a.line('#6d6a7c',.010,...sweep.map(q=>q.map((v,i)=>i%2?v:SM(v))));
  for(const [y,c,t] of [[.640,R,'SIMPSON'],[.560,'#26408f','NGK'],[.480,R,'EIBACH']]){poly(a,SM,c,[2.860,y-.026],[3.060,y-.026],[3.060,y+.026],[2.860,y+.026]);a.word(t,SM(2.960),y,.028,W,{squash:.8});}});
 a.top(()=>a.sides(s=>{const m=p=>p.map((v,i)=>i%2?v*s:SM(v));a.fill('#eef01c',...[[-.1,0],[.062,0],[.074,.42],[.118,.68],[.180,1.2],[-.1,1.2]].map(m));a.fill(K,...[[.155,0],[.175,.375],[.335,.455],[.90,.655],[1.210,.712],[1.320,.640],[1.330,0]].map(m));}));};
const strip=a=>{a.both(()=>{poly(a,SC,'#f1f0ea',[.96,.20],[1.000,.720],[1.200,.660],[1.560,.560],[3.020,.600],[3.300,.860],[3.700,.960],[4.60,1.00],[4.60,.20]);
  const P=[[1.460,.440],[1.500,.560,1.700,.640,1.960,.660],[2.400,.690,2.800,.700,3.100,.860],[3.060,.760],[3.180,.790],[3.080,.690],[3.340,.760],[3.120,.600],[2.900,.500,2.600,.440,2.300,.430],[2.000,.420,1.700,.420,1.460,.440]];poly(a,SC,'#f7f4ea',...P.map(q=>q.map((v,i)=>i%2?.55+(v-.55)*1.16:2.35+(v-2.35)*1.03)));poly(a,SC,R,...P);a.word('HOT WHEELS',SC(2.180),.552,.150,'#f7d21e',{slant:1,squash:.86});a.word('Racing',SC(2.340),.360,.110,R,{slant:1});
  for(const y of [.352,.384])for(const [p,q] of [[2.700,3.080],[3.980,4.40],[1.300,1.920]])rule(a,SC,R,.011,[p,y],[q,y]);a.word('3',SC(1.330),.600,.150,R);
  for(const [y,t] of [[.860,'YOKOHAMA'],[.800,'Eibach'],[.740,'HONDA']])a.word(t,SC(4.020),y,.040,K,{squash:.84});});
 a.top(()=>{a.fill('#f1f0ea',[SC(.16),-.36],[SC(1.28),-.60],[SC(1.28),.60],[SC(.16),.36]);const d=SC(.96);a.fill(R,[d-.15,-.40],[d+.10,-.46],[d+.15,.40],[d-.10,.46]);a.word('HOT WHEELS',d,0,.125,'#f7d21e',{turn:Math.PI/2,slant:1,squash:.76});a.fill('#f1f0ea',[SC(3.74),-1],[SC(4.5),-1],[SC(4.5),1],[SC(3.74),1]);});
 a.tail(()=>{a.fill('#f1f0ea',[-1,.20],[1,.20],[1,1.1],[-1,1.1]);for(const y of [.352,.384])a.line(R,.011,[-.9,y],[.9,y]);});};
export const ART={
 // ---- the big outlined letters over the door, the name across them; a black lid with the same in red and grey ----
 '100-54549':[a=>{const big=(cells,x0,y0,w,h,lean,put)=>cells.forEach((g,i)=>{for(const stroke of g)put(stroke.map(([u,v])=>[x0+i*w*1.12+u*w+lean*(1-v)*-1,y0+v*h]));});
  a.both(()=>{const f=a.flipped(),order=f?[THREE,X,Z]:[Z,X,THREE],turn=g=>f?g.map(s=>s.map(([u,v])=>[1-u,v])):g;
   for(const [w,c] of [[.110,K],[.058,'#bec1c3']])big(order.map(turn),1.560,.300,.400,.440,f?-.10:.10,p=>rule(a,SF,c,w,...p));
   a.word('focus',SF(2.140),.520,.230,W,{slant:1,turn:f?.10:-.10,squash:1.14});a.word('focus',SF(2.140),.520,.222,R,{slant:1,turn:f?.10:-.10,squash:1.12});
   a.disc(W,SF(3.180),.800,.075);a.disc('#1d4fa3',SF(3.180),.800,.066);a.word('Ford',SF(3.180),.800,.046,W,{slant:1});a.word('MODERN',SF(1.340),.420,.026,K);a.disc(K,SF(1.340),.350,.030);});
  a.top(()=>{a.sides(s=>a.fill(K,...[[.165,0],[.170,.380],[.310,.500],[.70,.625],[1.050,.690],[1.110,.640],[1.120,0]].map(([d,x])=>[SF(d),x*s])));for(const [w,c] of [[.060,R],[.034,K]])[Z,X,THREE].forEach((g,i)=>{for(const st of g)a.line(c,w,...st.map(([u,v])=>[SF(.900-v*.330),-.440+i*.310+u*.260]));});a.word('focus',SF(.720),0,.190,'#c4c7c9',{slant:1,turn:Math.PI/2,squash:1.1});a.word('MODERN IMAGE',SF(.330),0,.050,R,{turn:Math.PI/2});});
  a.tail(()=>{a.word('focus',-.480,.700,.066,K);a.word('ZX3',.480,.700,.062,K);a.word('HOT WHEELS',0,.710,.070,K,{slant:1,squash:.8});});}],
 '100-56588-orange':[cougar],'100-56588-white':[cougar],'100-b2261-rr6':[strip],'100-b2261-pc6':[strip],
};
