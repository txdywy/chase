// American cars of the fifties in the 100% series, redrawn on the garage's hand-drawn bodies (road100-fine-1.js): their dimensions and
// tyres, and their two-tone paint, flames and panels laid out on those bodies. From photographs of the castings; every flame and
// letter is drawn here, and makers' marks are left out.
const W='#f1f0ea',SILVER='#cfd3d6',STEEL='#dfe3e6';
const at=(front,wb)=>d=>d-front-wb/2,S56=at(.750,2.921),S55=at(.790,2.921),S51=at(.930,2.997),S49=at(.620,2.950);
const along=(S,pts)=>pts.map(p=>p.map((v,i)=>i%2?v:S(v)));

// Flames in one sheet that runs back from the nose and breaks into tongues. S: distance to the artwork's z; from: where the sheet begins,
// lo and hi: its foot and top there; root: [distance, ...] of the round bays between the tongues; rows: [middle of the tongue's root,
// half its height there, where it ends, how high it ends], from the lowest to the highest. paint: a colour or [[share, colour], ...] from nose to tip.
function flames(a,S,{from,lo,hi,root,rows,paint,edge,w=.012,cx=.5}){
 const p=[[S(from),lo]],n=rows.length,bay=j=>root[Math.min(j,root.length-1)];
 rows.forEach(([y,h,tip,end],j)=>{
  const back=j?bay(j-1):from,l=tip-bay(j),sw=(end-y);
  if(j)p.push([S(back-.035),(rows[j-1][0]+rows[j-1][1]+y-h)/2-.004,S(back-.01),y-h,S(back+.10),y-h]);else p.push([S(bay(0)),lo]);
  // (it swells once more behind the bay, then draws out in a double curve)
  p.push([S(bay(j)+l*.22),y-h*1.0,S(bay(j)+l*.30),y-h*.45,S(bay(j)+l*.42),y-h*.62+sw*.10]);
  p.push([S(bay(j)+l*.56),y-h*.80+sw*.30,S(bay(j)+l*.70),y-h*.05+sw*.55,S(bay(j)+l*.80),y+h*.02+sw*.86]);
  p.push([S(bay(j)+l*.88),y+h*.10+sw,S(bay(j)+l*.94),end-h*.10,S(tip),end]);
  p.push([S(bay(j)+l*.88),end+h*.42,S(bay(j)+l*.74),y+h*1.00+sw*.84,S(bay(j)+l*.58),y+h*.58+sw*.45]);
  p.push([S(bay(j)+l*.44),y+h*.26+sw*.15,S(bay(j)+l*.26),y+h*1.10,S(bay(j)+.06),y+h]);
 });
 const last=rows[n-1];p.push([S(bay(n-1)),last[0]+last[1],S(bay(n-1)-.10),hi,S(bay(n-1)-.22),hi]);p.push([S(from),hi]);
 let ink=paint;
 if(Array.isArray(paint)){const far=Math.max(...rows.map(r=>r[2]));ink=a.c.createLinearGradient(a.X(S(from)),0,a.X(S(far)),0);for(const [t,c] of paint)ink.addColorStop(t,c);}
 a.fill(ink,...p);if(edge)a.line(edge,w,...p.slice(1,-1));
}
// (the same on the bonnet, both halves from the middle outwards)
const lid=(a,S,o)=>a.top(()=>a.sides(s=>flames({...a,fill:(c,...q)=>a.fill(c,...q.map(p=>p.map((v,i)=>i%2?v*s:v))),line:(c,w,...q)=>a.line(c,w,...q.map(p=>p.map((v,i)=>i%2?v*s:v)))},S,o)));

// ---- 1956: everything above the bright strip behind the door, the deck and the roof in a second colour ----
const STRIP56=[[.080,.792],[.700,.790],[1.400,.786],[2.100,.780],[2.700,.772],[3.200,.756],[3.700,.728],[4.200,.688],[4.600,.646],[4.960,.604]];
const roof=(a,S,c,[front,belt,slash,foot,end],strip,high=1.80)=>a.both(()=>a.fill(c,[S(front-.12),high],[S(front),belt+.030],[S(slash),belt],[S(foot),strip[0][1]],...along(S,strip),[S(end+.2),strip.at(-1)[1]],[S(end+.2),high]));
const above=(a,S,c,[front,slash,end])=>a.top(()=>{a.fill(c,[S(front),-.74],[S(front),.74],[S(slash),.74],[S(slash),1.05],[S(end+.2),1.05],[S(end+.2),-1.05],[S(slash),-1.05],[S(slash),-.74]);});
const two56=c=>a=>{const s=STRIP56.filter(p=>p[0]>2.71);roof(a,S56,c,[1.52,1.052,2.832,2.722,4.92],[[2.722,.774],...s]);above(a,S56,c,[1.56,2.84,4.92]);a.tail(()=>a.fill(c,[-1.05,.61],[1.05,.61],[1.05,1.10],[-1.05,1.10]));};

// ---- 1957: the plain sedan's two colours part along a level bright line; the estate has a bright wedge let into its flank ----
const two57=(c,tail)=>a=>{roof(a,S56,c,[1.52,1.052,2.862,2.742,4.92],[[2.742,.806],[4.96,.790]]);above(a,S56,c,[1.56,2.87,4.92]);a.tail(()=>a.fill(c,[-1.12,tail],[1.12,tail],[1.12,1.16],[-1.12,1.16]));};
const WEDGE=[[2.74,.800],[2.86,.905,3.10,.925,3.40,.930],[3.90,.940,4.50,.965,5.0,.985],[5.0,.570],[4.40,.700,3.80,.780,2.74,.800]];
const INNER=[[2.92,.812],[3.02,.880,3.20,.896,3.46,.902],[3.90,.910,4.50,.935,5.0,.955],[5.0,.605],[4.40,.730,3.80,.802,2.92,.812]];
const estate=(top,panel='#aeb4b9')=>a=>{a.both(()=>{a.fill(STEEL,...along(S56,WEDGE));a.fill(panel,...along(S56,INNER));a.line(STEEL,.020,...along(S56,[[.06,.830],[1.2,.822],[2.0,.812],[2.80,.800]]));
  if(top)a.fill(top,[S56(1.36),1.80],[S56(1.50),1.10],[S56(1.60),1.085],[S56(4.30),1.105],[S56(4.40),1.80]);});if(top)a.top(()=>a.fill(top,[S56(1.60),-.74],[S56(1.60),.74],[S56(4.24),.74],[S56(4.24),-.74]));};

// ---- 1955 ----
const DIP=[[1.30,1.80],[1.30,1.235],[1.64,1.150],[2.60,1.150],[2.60,1.06],[2.90,.830],[3.60,.870],[4.95,.900],[4.95,1.80]];

// ---- the leaf let into the flank of the 1951 car ----
const LEAF=[[1.170,.700],[1.80,.690],[2.60,.668],[3.05,.625],[3.36,.520],[3.560,.380],[3.590,.310],[3.540,.282],[3.00,.276],[2.20,.274],[1.560,.276],[1.470,.330],[1.420,.420],[1.350,.560],[1.260,.640],[1.170,.700]];

const merc=(key,extra)=>({key,dims:{length:5.33,width:1.99,height:1.40,wheelbase:2.997,trackF:1.56,trackR:1.48},tyres:{front:'205/65 R15',rear:'205/65 R15',rimF:15,rimR:15},...extra});
const open=(angle,R,h,y,z)=>({name:['开机盖','关机盖'],view:1,angle,shot:{a:.66,R,h,y,z}});
const d56={length:5.09,width:1.877,height:1.59,wheelbase:2.921,trackF:1.48,trackR:1.47},small={front:'205/75 R15',rear:'255/60 R15',rimF:15,rimR:15};
const chevy56=key=>({key,dims:d56,tyres:small,open:open(.88,7.6,3.3,.80,-1.3)});
const chevy57=key=>({key,dims:{...d56,trackR:1.45},tyres:{front:'225/75 R15',rear:'235/75 R15',rimF:15,rimR:15},open:open(.88,7.6,3.3,.80,-1.3)});
const nomad57=key=>({key,dims:{length:5.09,width:1.88,height:1.53,wheelbase:2.921,trackF:1.48,trackR:1.48},tyres:{front:'205/70 R15',rear:'215/70 R15',rimF:15,rimR:15},open:open(.80,7.8,3.3,.84,-1.3)});
const nomad55=key=>({key,dims:{length:5.02,width:1.86,height:1.53,wheelbase:2.921,trackF:1.50,trackR:1.50},tyres:{front:'225/65 R14',rear:'245/75 R16',rimF:14,rimR:16}});
const chevy55=key=>({key,dims:{length:4.75,width:1.88,height:1.60,wheelbase:2.921,trackF:1.48,trackR:1.46},tyres:{front:'225/70 R15',rear:'255/70 R15',rimF:15,rimR:15},open:open(.84,7.6,3.3,.86,-1.3)});
const shoebox=key=>({key,dims:{length:4.76,width:1.88,height:1.31,wheelbase:2.95,trackF:1.54,trackR:1.52},tyres:{front:'225/70 R15',rear:'255/75 R15',rimF:15,rimR:15}});

export const CARS=[
 merc('100-17632-merc51'),merc('hundred-j2816'),
 merc('100-mercury-14641'),merc('100-17632-merc49'),merc('100-57347'),merc('100-27009-merc'),merc('hundred-j0409'),
 shoebox('100-56568-black'),shoebox('100-56568-mint'),
 chevy57('hundred-54521'),chevy57('100-54651-chevy150'),
 chevy56('100-29705'),chevy56('100-54531'),chevy56('100-57350'),chevy56('100-22330-chevy210'),chevy56('100-29785-chevy210'),chevy56('100-m3696-210'),
 nomad57('100-24553-nomad'),nomad57('100-57346'),nomad57('100-29785-nomad'),nomad57('100-54653-nomad'),nomad57('100-m3696-nomad'),
 nomad55('100-56591-aqua'),nomad55('100-56591-red'),
 chevy55('100-19025-belair'),chevy55('100-22052'),chevy55('100-29785-belair'),
];

const merc49=o=>[a=>{a.both(()=>flames(a,S51,o));lid(a,S51,o.lid);}];
const swoosh=[a=>a.both(()=>{ // a white wave that hangs from the front wheel, thins to a point ahead of the hind one and comes back behind it
 a.fill(W,...along(S49,[[-.05,.20],[-.05,.63],[.22,.660],[.60,.735,1.05,.800,1.40,.745],[1.80,.680,2.20,.560,3.04,.470],[2.60,.470,2.20,.430,1.80,.330],[1.62,.20]]));
 a.line(SILVER,.014,...along(S49,[[.22,.660],[.60,.735,1.05,.800,1.40,.745],[1.80,.680,2.20,.560,3.04,.470],[2.60,.470,2.20,.430,1.80,.330]]));
 a.fill(W,...along(S49,[[3.98,.20],[4.02,.430],[4.18,.560,4.40,.600,4.70,.600],[4.70,.20]]));
})];

export const ART={
 '100-17632-merc51':[a=>a.both(()=>a.fill('#145d45',...along(S51,LEAF)))],
 // metallic red; the leaf in ivory, the body's red licking back into it
 'hundred-j2816':[a=>a.both(()=>{a.fill('#f1e6d3',...along(S51,LEAF));
  const R='#c2331c';for(const [y,x,l,h] of [[.600,1.34,1.30,.030],[.520,1.43,1.62,.030],[.440,1.45,1.90,.030],[.350,1.50,1.70,.034]])
   a.fill(R,...along(S51,[[x-.10,y-h*1.3],[x+l*.22,y-h*1.4,x+l*.40,y-h*.6,x+l*.55,y-h*.1],[x+l*.72,y+h*.5,x+l*.88,y-h*.1,x+l,y-h*.6],[x+l*.86,y+h*.9,x+l*.66,y+h*1.5,x+l*.50,y+h*.8],[x+l*.36,y+h*.2,x+l*.18,y+h*.9,x-.10,y+h*1.1]]));})],
 '100-mercury-14641':merc49({from:-.05,lo:.20,hi:.95,root:[1.46,1.40,1.36,1.30,1.10],edge:'#7ec2d8',w:.013,paint:[[0,'#f6c22a'],[.30,'#f0a024'],[.60,'#dc5a22'],[1,'#b01f34']],
  rows:[[.310,.060,2.95,.335],[.440,.052,2.55,.470],[.560,.050,3.15,.585],[.680,.050,2.60,.720],[.800,.050,2.25,.840]],
  lid:{from:-.05,lo:0,hi:.95,root:[.46,.50,.46],edge:'#7ec2d8',w:.013,paint:[[0,'#f6c22a'],[.35,'#f0a024'],[.65,'#dc5a22'],[1,'#b01f34']],rows:[[.075,.066,1.55,.050],[.250,.060,1.35,.240],[.440,.070,1.45,.460]]}}),
 '100-17632-merc49':[a=>{const pin=(z,y)=>{for(const s of [-1,1]){a.line('#e7c158',.011,[z,y],[z+s*.055,y+.17,z+s*.12,y+.08,z+s*.26,y-.012]);a.line('#b4d7ed',.008,[z,y-.012],[z+s*.040,y+.12,z+s*.09,y+.038,z+s*.18,y-.018]);}};a.tail(()=>pin(0,.700));
  a.top(()=>a.sides(s=>{a.line('#e7c158',.011,...along(S51,[[.30,0],[.42,s*.14,.58,s*.05,.86,s*.12],[.98,s*.14,1.08,s*.05,1.16,0]]));a.line('#b4d7ed',.008,...along(S51,[[.38,0],[.50,s*.08,.62,s*.02,.98,0]]));}));}],
 '100-57347':merc49({from:-.05,lo:.20,hi:.95,root:[1.44,1.40,1.36,1.30,1.12],edge:'#b8342a',w:.012,paint:[[0,'#e2cf12'],[.45,'#e6c91a'],[.80,'#efa928'],[1,'#ee8a2c']],
  rows:[[.310,.058,3.00,.350],[.430,.050,2.45,.460],[.560,.056,3.75,.600],[.690,.050,3.20,.735],[.800,.044,2.35,.820]],
  lid:{from:-.05,lo:0,hi:.95,root:[.40,.44,.40],edge:'#b8342a',w:.011,paint:[[0,'#e2cf12'],[.55,'#e6c91a'],[1,'#ee8a2c']],rows:[[.075,.062,1.30,.070],[.245,.056,1.62,.250],[.430,.066,1.35,.440]]}}),
 '100-27009-merc':[a=>{const I='#f1e9cf',P='#6a3a86';a.both(()=>{
   flames(a,S51,{from:-.05,lo:.20,hi:.95,root:[1.42,1.38,1.34,1.26,1.08],edge:P,w:.022,paint:I,rows:[[.310,.060,2.70,.330],[.440,.052,2.35,.455],[.560,.052,2.85,.580],[.690,.052,2.40,.715],[.800,.046,2.05,.825]]});
   for(const [y,h,x,l] of [[.350,.050,3.72,1.02],[.480,.050,3.62,1.22],[.610,.048,3.70,1.00]]){const q=k=>along(S51,[[x-.10,y],[x-.04,y-h*k,x+l*.16,y-h*k,x+l*.36,y-h*.6*k],[x+l*.62,y,x+l*.82,y+h*.2,x+l,y+h*.1],[x+l*.80,y+h*.7*k,x+l*.56,y+h*.9*k,x+l*.36,y+h*.9*k],[x+l*.16,y+h*k,x-.04,y+h*k,x-.10,y]]);a.fill(P,...q(1.25));a.fill(I,...q(.80));}});
  lid(a,S51,{from:-.05,lo:0,hi:.95,root:[.62,.66,.62],edge:P,w:.022,paint:I,rows:[[.075,.066,1.60,.055],[.250,.060,1.34,.245],[.440,.070,1.42,.450]]});}],
 'hundred-j0409':[a=>{const C='#d9c39a',side=[[-.05,.815],[.60,.845,1.10,.835,1.70,.800],[2.40,.760,2.90,.700,3.30,.745],[3.70,.790,4.30,.800,5.45,.745]];
  a.both(()=>{a.fill(C,[S51(-.05),1.6],...along(S51,side),[S51(5.45),1.6]);a.line('#8a3f1c',.010,...along(S51,side));});
  a.top(()=>{a.fill(C,[S51(-.05),-1.1],[S51(5.5),-1.1],[S51(5.5),1.1],[S51(-.05),1.1]);a.sides(s=>{a.line('#7a3f78',.010,...along(S51,[[.28,0],[.40,s*.16,.56,s*.04,.82,s*.15],[.98,s*.18,1.10,s*.06,1.20,0]]));a.line('#7a3f78',.007,...along(S51,[[.36,0],[.48,s*.09,.62,s*.02,1.00,0]]));});});
  a.tail(()=>a.fill(C,[-1.1,.745],[1.1,.745],[1.1,1.1],[-1.1,1.1]));}],
 '100-56568-black':swoosh,'100-56568-mint':swoosh,
 'hundred-54521':[two57('#17181a',.792)],'100-54651-chevy150':[two57('#1f9eae',.792)],
 '100-29705':[two56(W)],'100-54531':[two56('#e2501e')],
 '100-57350':[a=>a.both(()=>{const x=S56(2.14);a.word('56',x,.560,.250,'#15181c',{squash:1.06});a.word('56',x,.560,.215,'#ead81c',{squash:1.06});a.word('B/GS',S56(3.02),.540,.060,'#c9d3da',{slant:1});
  const bar=(c,y,w)=>a.fill(c,[S56(1.42),y],[S56(1.42+w),y],[S56(1.42+w),y+.030],[S56(1.42),y+.030]);bar('#c8302a',.620,.16);bar(W,.578,.13);bar('#c8302a',.536,.15);bar(W,.494,.12);})],
 '100-22330-chevy210':[()=>{}],
 '100-29785-chevy210':[a=>{const Y=[[0,'#eef0d8'],[.16,'#dfe27a'],[.45,'#d8dc50'],[.80,'#cfcf58'],[1,'#8fb4d8']];
  a.both(()=>flames(a,S56,{from:-.05,lo:.20,hi:.95,root:[1.34,1.30,1.24,1.20,1.00],edge:'#8fb4d8',w:.011,paint:Y,rows:[[.355,.050,2.55,.375],[.465,.046,3.05,.500],[.575,.046,2.60,.600],[.690,.046,2.85,.715],[.830,.046,2.10,.860]]}));
  lid(a,S56,{from:-.05,lo:0,hi:.98,root:[.38,.42,.38],edge:'#8fb4d8',w:.011,paint:Y,rows:[[.085,.070,1.32,.070],[.270,.064,1.05,.265],[.470,.072,1.28,.480]]});}],
 '100-m3696-210':[a=>a.both(()=>{const x=S56(1.42);a.word('Chevy',x,.590,.080,STEEL,{slant:1});a.word('power',x,.505,.070,STEEL,{slant:1});})],
 '100-24553-nomad':[estate(W)],'100-57346':[estate(W)],'100-29785-nomad':[estate(W)],'100-54653-nomad':[estate(null)],'100-m3696-nomad':[estate(W,'#81c7cf')],
 '100-56591-aqua':[()=>{}],'100-56591-red':[()=>{}],
 '100-19025-belair':[()=>{}],
 '100-22052':[a=>{const F=[[0,'#f6f1dc'],[.14,'#f4dc5a'],[.34,'#f2b428'],[.62,'#ea7a22'],[1,'#d8421e']];
  a.both(()=>flames(a,S55,{from:-.05,lo:.24,hi:1.02,root:[1.40,1.34,1.28,1.22,1.00],edge:'#c8361e',w:.010,paint:F,rows:[[.440,.050,3.05,.455],[.550,.048,3.60,.580],[.660,.048,3.10,.690],[.775,.050,3.75,.815],[.905,.050,2.60,.945]]}));
  lid(a,S55,{from:-.05,lo:0,hi:1.02,root:[.40,.44,.40],edge:'#c8361e',w:.010,paint:F,rows:[[.090,.074,1.25,.075],[.285,.068,1.05,.280],[.495,.078,1.22,.510]]});}],
 '100-29785-belair':[a=>{const I='#efe8d6';a.both(()=>{a.fill(I,...along(S55,DIP));a.line(STEEL,.022,...along(S55,[[.10,.900],[1.4,.880],[2.80,.846],[2.90,.830],[3.60,.870],[4.80,.900]]));a.line(STEEL,.022,...along(S55,[[2.90,.830],[2.60,1.06],[2.58,1.14]]));});
  a.top(()=>a.fill(I,[S55(1.50),-.80],[S55(1.50),.80],[S55(2.62),.80],[S55(2.62),1.05],[S55(4.95),1.05],[S55(4.95),-1.05],[S55(2.62),-1.05],[S55(2.62),-.80]));a.tail(()=>a.fill(I,[-1.1,.90],[1.1,.90],[1.1,1.18],[-1.1,1.18]));}],
};
