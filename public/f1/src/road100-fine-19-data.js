// The last cars of the thirties of the 100% series on their own curves (road100-fine-19.js): dimensions and the artwork laid out on
// those bodies. From photographs of the castings; every flame and letter is drawn here.
import {at,along} from './road100-ink-data.js?v=1';

const atlas={side:.20},tall={side:.20,half:3.3,y:.93};
const dT={length:3.48,width:1.67,height:1.62,wheelbase:2.620,trackF:1.36,trackR:1.40},dK={length:3.79,width:1.74,height:1.67,wheelbase:2.620,trackF:1.42,trackR:1.44},dC={length:5.25,width:2.09,height:1.61,wheelbase:2.780,trackF:1.52,trackR:1.60},
 dW={length:4.88,width:1.97,height:1.27,wheelbase:2.890,trackF:1.52,trackR:1.50},dH={length:4.46,width:1.82,height:1.24,wheelbase:2.980,trackF:1.58,trackR:1.50},dM={length:5.40,width:1.97,height:1.365,wheelbase:3.120,trackF:1.52,trackR:1.44};
export const CARS=[{key:'100-57349',atlas:tall,dims:dT},{key:'100-17632-ala',atlas:tall,dims:dK},{key:'100-53825-ala-kart',atlas:tall,dims:dK},{key:'hundred-54528',atlas,dims:dC},{key:'100-29214-pro-mod',atlas:{side:.20,y:.93},dims:dC},{key:'100-56573-green',atlas,dims:dW},{key:'100-56573-yellow',atlas,dims:dW},{key:'100-53695-hemisfear',atlas,dims:dH},{key:'100-53695-manhattan',atlas,dims:dM}];
const ST=at(.360,2.620),SK=at(.560,2.620),SC=at(.860,2.780),SW=at(.700,2.890),SH=at(.420,2.980),SM=at(.860,3.120),K='#141416',W='#f1f0eb',R='#d2232b',Y='#f4d21c',V='#5a35a6',G='#a07b2c';
const poly=(a,S,c,...p)=>a.fill(c,...along(S,p)),rule=(a,S,c,w,...p)=>a.line(c,w,...along(S,p)),mix=(a,b,t)=>a+(b-a)*t;
const oval=(a,S,c,d,y,p,q)=>a.fill(c,...Array.from({length:28},(_,i)=>[S(d)+p*Math.cos(i*Math.PI/14),y+q*Math.sin(i*Math.PI/14)]));
// ---- 1932: a black cloth top and bed cover on primer grey, a chequered roundel between two arched words on the door ----
const garage=a=>{a.top(()=>{a.fill(K,[ST(1.42),.7],[ST(2.30),.7],[ST(2.30),-.7],[ST(1.42),-.7]);a.fill(K,[ST(2.36),.7],[ST(3.56),.7],[ST(3.56),-.7],[ST(2.36),-.7]);});
 a.tail(()=>a.fill(K,[-.7,.935],[.7,.935],[.7,1.70],[-.7,1.70]));
 a.both(()=>{poly(a,ST,K,[1.40,1.470],[2.26,1.450],[2.305,1.380],[2.36,1.75],[1.36,1.75]);poly(a,ST,K,[2.36,.935],[3.56,.930],[3.56,1.04],[2.36,1.04]);
  const c=1.80,y=.735,r=.150;oval(a,ST,W,c,y,r,r);for(let i=-3;i<3;i++)for(let j=-3;j<3;j++)if((i+j)%2===0){const q=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]].map(([u,v])=>[u*r/3,v*r/3]).map(([u,v])=>{const l=Math.hypot(u,v),k=l>r?r/l:1;return [ST(c)+u*k,y+v*k];});a.fill(K,...q);}
  a.word('ELWOODS',ST(c)+.006,.905,.092,K,{squash:.78});a.word('ELWOODS',ST(c),.910,.092,R,{squash:.78});a.word('GARAGE',ST(c)+.007,y-.004,.112,K,{slant:1,squash:.84});a.word('GARAGE',ST(c),y+.003,.110,Y,{slant:1,squash:.84});a.word('CALIFORNIA',ST(c),.550,.038,K,{squash:.95});});};
// ---- the kart: violet and gold spears on nose, bonnet and wings, a gold panel on the bed, dark pinstripes over top and cover ----
const spear=(a,S,d0,d1,y0,y1,h)=>{const L=(k,c)=>{const b=mix(d0,d1,.42),y=t=>mix(y0,y1,t),q=h*k;poly(a,S,c,[mix(d0,d1,.5-.5*k),y(.5-.5*k)],[mix(d0,b,.4),y(.2)+q],[b,y(.42)+q*.9],[mix(d0,d1,.5+.5*k),y(.5+.5*k)+q*.9],[mix(b,d1,.55*k+.2),y(.75)],[mix(d0,d1,.5+.5*k),y(.5+.5*k)-q*.9],[b,y(.42)-q*.9],[mix(d0,b,.4),y(.2)-q]);};L(1,V);L(.80,W);L(.66,G);L(.34,W);L(.22,V);};
const kart=a=>{const I='#3b3a40';a.both(()=>{spear(a,SK,.340,1.420,.905,.905,.060);rule(a,SK,V,.026,[1.62,1.075],[1.95,1.090],[2.30,1.098],[2.52,1.120]);});
 a.top(()=>{for(const s of [-1,1])for(let j=0;j<4;j++){const x=s*(.150+j*.030);a.line(I,.008,[SK(1.70),x],[SK(2.44),x]);a.line(I,.008,[SK(2.70),x],[SK(3.64),x]);}
  const L=(k,c)=>{const m=.78;a.fill(c,[SK(m-.40*k),0],[SK(m-.30*k),.052*k],[SK(m),.075*k],[SK(m+.42*k),.050*k],[SK(m+.22*k),0],[SK(m+.42*k),-.050*k],[SK(m),-.075*k],[SK(m-.30*k),-.052*k]);};L(1,V);L(.76,W);L(.60,G);L(.30,W);L(.18,V);
  a.sides(h=>{const s=x=>x*h;for(const [k,c] of [[1,V],[.72,W],[.56,G]])a.fill(c,[SK(.30),s(.660)],[SK(.36),s(.660+.105*k)],[SK(.62),s(.660+.060*k)],[SK(1.02),s(.690)],[SK(.62),s(.660-.060*k)],[SK(.36),s(.660-.105*k)]);
   for(const [k,c] of [[1,V],[.66,W],[.46,G]])a.fill(c,[SK(3.66),s(.700)],[SK(3.58),s(.700+.085*k)],[SK(3.36),s(.700+.045*k)],[SK(3.10),s(.700)],[SK(3.36),s(.700-.045*k)],[SK(3.58),s(.700-.085*k)]);});});};
// ---- 1937: blue over white, a red banner of flame along the doors with the series' name, small flames on nose and tail ----
const race=a=>{a.both(()=>{poly(a,SC,W,[1.66,.352],[1.70,.700],[2.10,.835],[2.60,.920],[2.94,.960],[3.16,.975],[3.50,.985],[4.00,.985],[4.64,.930],[4.70,.250],[2.96,.250],[2.86,.352]);
  const flag=[[1.70,.470],[1.76,.690],[1.90,.860],[2.10,.900],[2.40,.880],[2.70,.925],[2.90,.955],[3.10,1.020],[3.34,1.100],[3.20,.985],[3.30,.960],[3.04,.930],[2.96,.880],[3.12,.850],[2.86,.760],[2.60,.650],[2.30,.590],[2.00,.600],[1.84,.560]];
  poly(a,SC,W,...flag.map(([d,y])=>[d+(d-2.4)*.03,y+(y-.78)*.10]));poly(a,SC,R,...flag);
  a.word('Hot Wheels',SC(2.38)+.008,.738,.215,K,{slant:1,squash:.62});a.word('Hot Wheels',SC(2.38),.745,.215,Y,{slant:1,squash:.62});
  a.word('GOODYEAR',SC(3.72),.880,.062,K,{slant:1,squash:.9});for(const [t,d,y] of [['SIMPSON',2.06,.465],['BELL',2.42,.480],['AMERICAN RACING',2.20,.390]])a.word(t,SC(d),y,.046,R,{squash:.9});
for(const [k,c] of [[1,K],[.62,R]])for(const [d0,d1,y0,y1,w] of [[3.96,4.40,1.040,1.000,.020],[3.98,4.52,1.075,1.060,.022],[4.00,4.62,1.110,1.125,.020]])poly(a,SC,c,[d0,y0-w*.5*k],[mix(d0,d1,.25),y0+w*k],[mix(d0,d1,.6),mix(y0,y1,.6)+w*.3*k],[d1,y1],[mix(d0,d1,.55),mix(y0,y1,.55)-w*.6*k],[mix(d0,d1,.2),y0-w*k]);});
 a.top(()=>a.sides(h=>{const s=x=>x*h;for(const [k,c] of [[1,K],[.62,R]])for(const [d0,d1,x0,x1,w] of [[.34,1.30,.150,.400,.044],[.70,1.50,.250,.470,.026],[.80,1.62,.215,.420,.022]])a.fill(c,[SC(d0),s(x0-w*.6*k)],[SC(mix(d0,d1,.25)),s(mix(x0,x1,.25)-w*k)],[SC(mix(d0,d1,.6)),s(mix(x0,x1,.6)-w*.4*k)],[SC(d1),s(x1)],[SC(mix(d0,d1,.55)),s(mix(x0,x1,.55)+w*.5*k)],[SC(mix(d0,d1,.2)),s(mix(x0,x1,.2)+w*k)]);}));};
// ---- 1941: black over the colour with a pink line between, chequers that run out to the tail, a pair of eyes on the door ----
const eyes=ink=>a=>{const P='#e0357a',line=[[.02,.690],[.26,.770],[.50,.822],[.90,.828],[1.60,.842],[2.40,.875],[3.30,.895],[3.86,.905]],belt=[...line,[3.80,.965],[4.30,.985],[4.82,1.020]];
 a.top(()=>{a.sides(h=>a.fill(K,...[[.05,0],[.10,.13],[.50,.33],[1.00,.52],[1.50,.72],[1.72,.95],[4.90,.95],[4.90,0]].map(([d,x])=>[SW(d),x*h])));});
 a.both(()=>{poly(a,SW,K,...belt,[4.90,1.50],[-.10,1.50]);
  // (the chequers lean forward and grow towards the tail)
  const up=d=>{let i=0;while(i<line.length-2&&line[i+1][0]<d)i++;const p=line[i],q=line[i+1];return d>3.86?mix(.925,1.000,(d-3.86)/.96):mix(p[1],q[1],(d-p[0])/(q[0]-p[0]));},lo=d=>d<2.70?mix(up(1.50),.600,(d-1.50)/1.20):mix(.600,.680,(d-2.70)/2.10),n=15,ds=Array.from({length:n+1},(_,i)=>1.50+3.32*(i/n)**1.02),pt=(d,t)=>[d-(1-t)*.10,mix(lo(d),up(d),t)-.006];
  for(let i=0;i<n;i++)for(let j=0;j<3;j++)poly(a,SW,(i+j)%2?K:W,pt(ds[i],j/3),pt(ds[i+1],j/3),pt(ds[i+1],(j+1)/3),pt(ds[i],(j+1)/3));
  rule(a,SW,P,.022,...belt);rule(a,SW,P,.014,[1.46,.545],[2.68,.565]);rule(a,SW,P,.012,[4.02,.600],[4.50,.660],[4.80,.690]);
  for(const s of [-1,1]){const d=2.330+s*.170;oval(a,SW,K,d,.590,.168,.262);oval(a,SW,W,d,.590,.150,.243);oval(a,SW,K,d-.016,.510,.098,.150);a.fill(W,[SW(d)-.045,.660],[SW(d)-.012,.560],[SW(d)-.030,.400],[SW(d)-.070,.520]);}
  a.fill(W,[SW(2.12),.640],[SW(2.54),.640],[SW(2.54),.730],[SW(2.12),.730]);a.word('MOON',SW(2.330),.645,.092,K,{squash:1.05});
  a.word('30',SW(2.95),.945,.110,ink,{slant:1});a.word('GOODYEAR',SW(4.20),.500,.060,K,{slant:1,squash:.9});
  for(const [t,d,y,h] of [['HOLLEY',1.86,.330,.048],['EDELBROCK',2.02,.235,.052],['BELL',1.26,.440,.040],['CHAMPION',1.27,.350,.036],['ISKY',2.62,.235,.044]]){const w=t.length*h*.36;a.fill(R,[SW(d)-w,y-h*.62],[SW(d)+w,y-h*.62],[SW(d)+w,y+h*.62],[SW(d)-w,y+h*.62]);a.word(t,SW(d),y,h,W,{squash:.8});}});};
// ---- Foose's two: a name behind the door; a white skirt that sweeps up over the hind wheel to the tail ----
const name=a=>a.both(()=>a.word('HEMISFEAR',SH(2.640),.480,.064,K,{slant:1,squash:.8}));
const skirt=a=>{a.tail(()=>a.fill(W,[-.9,.10],[.9,.10],[.9,.470],[-.9,.470]));a.both(()=>poly(a,SM,W,[2.94,.10],[2.95,.300],[3.02,.395],[3.40,.420],[3.90,.450],[4.40,.480],[4.90,.500],[5.44,.470],[5.44,.10]));};
// ---- 1937, white over red: a blue line down the bonnet that breaks into a chequered ribbon and widens to the tail, three white letters on the door ----
const ribbon=a=>{const B='#2a3a8e',up=d=>d<1.66?mix(.968,1.035,(d-.45)/1.21):mix(1.035,1.335,(d-1.66)/3.04),lo=d=>d<1.66?up(d)-.042:up(d)-mix(.052,.150,(d-1.66)/3.04);
 a.both(()=>{poly(a,SC,W,[.10,1.75],[.10,.950],[.45,up(.45)],[1.66,up(1.66)],[4.80,up(4.80)],[4.80,1.75]);poly(a,SC,B,[.10,.905],[.45,lo(.45)],[1.66,lo(1.66)],[1.66,up(1.66)],[.45,up(.45)],[.10,.950]);
  // (two rows of leaning squares that grow towards the tail)
  const n=15,D=i=>1.66+3.10*(i/n)**1.12,P=(i,t)=>{const d=D(i)+(t-.5)*.06;return [d,mix(lo(d),up(d),t)];};poly(a,SC,W,[1.66,lo(1.66)],[4.80,lo(4.80)],[4.80,up(4.80)],[1.66,up(1.66)]);
  for(let i=0;i<n;i++)for(let j=0;j<2;j++)if((i+j)%2||i<2)poly(a,SC,B,P(i,j/2),P(i+1,j/2),P(i+1,(j+1)/2),P(i,(j+1)/2));rule(a,SC,B,.010,...[1.66,2.4,3.2,4.0,4.8].map(d=>[d,lo(d)]));
  a.word('BDS',SC(2.400),.790,.250,W,{slant:1,squash:.92});for(let j=0;j<4;j++)poly(a,SC,W,[1.840+j*.045,.870-j*.036],[2.08-j*.012,.870-j*.036],[2.075-j*.012,.850-j*.036],[1.855+j*.045,.850-j*.036]);a.word('BLOWER DRIVE SERVICE',SC(2.370),.610,.058,W,{squash:.84});});
 a.top(()=>{a.sides(h=>a.fill(W,...[[.44,0],[.48,.16],[.70,.29],[1.00,.42],[1.66,.62],[1.80,.70],[4.90,.70],[4.90,0]].map(([d,x])=>[SC(d),x*h])));});
 a.tail(()=>a.fill(W,[-1.1,1.18],[1.1,1.18],[1.1,1.8],[-1.1,1.8]));};
export const ART={
 '100-29214-pro-mod':[ribbon],'100-57349':[garage],'100-17632-ala':[kart],'100-53825-ala-kart':[kart],'hundred-54528':[race],'100-56573-green':[eyes('#42e557')],'100-56573-yellow':[eyes('#f7df22')],'100-53695-hemisfear':[name],'100-53695-manhattan':[skirt]};
export const COATS={'100-53825-ala-kart':{paint:'#f0ede6',coat:[.10,.20,.14,.30]}};
