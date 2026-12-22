// Finishes and artwork of the 2026 releases (road26.js, road26b.js, road26c.js), in the form roadpaint.js describes.
// stripe on the hatchback: the arches, sills and lower doors, masked in the shader (roadfinish.js).
export const FINISH26={
 e30:[
  {name:'电镀青橄榄',ink:'#aaa61c',paint:'#a8aa12',coat:[0,.26,.15,0]},
  {name:'橄榄耐力',ink:'#f3ead2',paint:'#a8aa12',coat:[0,.26,.15,0],art:1},
  {name:'电镀冰川',ink:'#b9c6d2',paint:'#a9b8c6',coat:[0,.22,.16,0],wheel:'#c9ced4'},
  {name:'山路夜袭',ink:'#ff8a1f',paint:'#23262e',coat:[0,.18,.14,0],art:2},
 ],
 nsx:[
  {name:'电镀湛蓝',ink:'#1460e0',paint:'#0c62f4',coat:[0,.24,.15,0]},
  {name:'霓虹跑者',ink:'#3fe0ff',paint:'#0c62f4',coat:[0,.24,.15,0],art:1},
  {name:'电镀绯红',ink:'#d3141c',paint:'#cc0c14',coat:[0,.24,.15,0]},
  {name:'银翼 94',ink:'#cdd3da',paint:'#b8c0c8',coat:[0,.22,.16,0],art:2,wheel:'#b08a3c'},
 ],
 // (known by its livery, so that comes first)
 golf:[
  {name:'蓝橙耐力',ink:'#7cc4e4',paint:'#5fb4dc',stripe:'#f07c14',coat:[0,.34,.16,0],art:1},
  {name:'电镀水蓝',ink:'#4aa6d6',paint:'#5fb4dc',stripe:'#101114',coat:[0,.34,.16,0]},
  {name:'电镀火星红',ink:'#c8141a',paint:'#c00c12',stripe:'#101114',coat:[0,.24,.15,0],wheel:'#c9ced4'},
  {name:'橘猫拉力',ink:'#ffb21a',paint:'#d8dce0',stripe:'#f07c14',coat:[0,.30,.17,0],art:2},
 ],
 r32:[
  {name:'电镀岩灰',ink:'#8c867a',paint:'#5e564b',coat:[0,.22,.14,0]},
  {name:'湾岸极光',ink:'#46e0c8',paint:'#5e564b',coat:[0,.22,.14,0],art:1},
  {name:'电镀酒神红',ink:'#b0121e',paint:'#8e0a16',coat:[0,.24,.15,0]},
  {name:'晴空耐力 32',ink:'#2f7fe0',paint:'#1450b8',coat:[0,.26,.15,0],art:2,wheel:'#e8eaec'},
 ],
 // (another known by its livery)
 z240:[
  {name:'水蓝赛车 24',ink:'#35b4ea',paint:'#1194d4',coat:[0,.24,.15,0],art:1},
  {name:'镀铬追逐版 24',ink:'#dfe3e8',paint:'#dadde2',coat:[0,.12,.10,0],art:1},
  {name:'电镀水手蓝',ink:'#1a6fb4',paint:'#1194d4',coat:[0,.24,.15,0],wheel:'#c9ced4'},
  {name:'荒原拉力',ink:'#f0a02a',paint:'#b01a14',coat:[0,.26,.15,0],art:2},
 ],
 targa:[
  {name:'电镀古铜',ink:'#c87a34',paint:'#a4561a',coat:[0,.22,.14,0]},
  {name:'镀铬追逐版',ink:'#dfe3e8',paint:'#dadde2',coat:[0,.12,.10,0]},
  {name:'日落海岸线',ink:'#ff8a4a',paint:'#a4561a',coat:[0,.22,.14,0],art:1},
  {name:'高地格纹',ink:'#3f8f6a',paint:'#0d4a34',coat:[0,.24,.15,0],art:2,wheel:'#b08a3c'},
 ],
 s1:[
  {name:'拉力彩带 4',ink:'#2f74ff',paint:'#0a45c4',coat:[0,.26,.13,0],art:1},
  {name:'电镀赛蓝',ink:'#1450d0',paint:'#0a45c4',coat:[0,.26,.13,0]},
  {name:'电镀冰银',ink:'#c3ccd6',paint:'#b2bcc6',coat:[0,.20,.15,0],wheel:'#f0f0ec'},
  {name:'雪夜特殊赛段',ink:'#f2b81c',paint:'#1a1d24',coat:[0,.18,.14,0],art:2,wheel:'#f0f0ec'},
 ],
 // (the steel blue turns violet where the panels curve away)
 k720:[
  {name:'钢蓝飘带',ink:'#4a9cf0',paint:'#1626a4',stripe:'#5a34c8',coat:[.75,.24,.15,0],art:1},
  {name:'电镀钢蓝',ink:'#2434b8',paint:'#1626a4',stripe:'#5a34c8',coat:[.75,.24,.15,0]},
  {name:'糖果樱桃',ink:'#c4122c',paint:'#a80a20',stripe:'#d8501c',coat:[.6,.24,.15,0]},
  {name:'九零年代贴纸',ink:'#20c8b8',paint:'#0c8c90',stripe:'#12509c',coat:[.5,.24,.15,0],art:2},
 ],
 // (solid enamel, faded into the second colour along the sills)
 j2000:[
  {name:'烈日渐变',ink:'#ffd400',paint:'#f6d80a',stripe:'#e0200f',coat:[-1,.24,.13,0],art:1},
  {name:'赛道柠黄',ink:'#f6d80a',paint:'#f6d80a',stripe:'#f6d80a',coat:[-1,.24,.13,0]},
  {name:'电镀葡萄紫',ink:'#7a2cc0',paint:'#5a16a0',stripe:'#b01478',coat:[0,.24,.15,0]},
  {name:'加州海风',ink:'#46b4f0',paint:'#e8ecef',stripe:'#1468d0',coat:[-1,.24,.13,0],art:2},
 ],
 // (a dye that glows orange face on and pink wherever a panel turns away)
 demon:[
  {name:'电镀恶魔粉',ink:'#ff3aa0',paint:'#d23a1c',stripe:'#ff1f9c',coat:[1,.26,.14,0]},
  {name:'零百一秒七',ink:'#c9ced4',paint:'#d23a1c',stripe:'#ff1f9c',coat:[1,.26,.14,0],art:1},
  {name:'电镀李子紫',ink:'#7a2cc0',paint:'#3c1690',stripe:'#b01cb0',coat:[.8,.24,.15,0]},
  {name:'直线加速夜',ink:'#e8ff3a',paint:'#1a1c22',stripe:'#3a3f4c',coat:[.4,.18,.14,0],art:2},
 ],
 // (stripe: the enamel above the waist)
 f100:[
  {name:'湖水蓝双拼',ink:'#2a9ab4',paint:'#12809a',stripe:'#e6dcc2',coat:[0,.30,.14,0]},
  {name:'樱桃双拼',ink:'#b0141e',paint:'#980a14',stripe:'#ece4d0',coat:[0,.26,.14,0]},
  {name:'橄榄双拼',ink:'#6e7a2c',paint:'#5a6a14',stripe:'#20221e',coat:[0,.26,.14,0],wheel:'#b08a3c'},
  {name:'冲浪店送货车',ink:'#ffb84a',paint:'#12809a',stripe:'#e6dcc2',coat:[0,.30,.14,0],art:1},
 ],
 // (stripe: the pair of ribbons, on the finishes that wear them)
 cobra:[
  {name:'毒蛇红白带',ink:'#e01820',paint:'#c80a12',stripe:'#f2f0ea',coat:[0,.28,.12,0],art:1},
  {name:'电镀毒蛇红',ink:'#c80a12',paint:'#c80a12',stripe:'#f2f0ea',coat:[0,.28,.12,0]},
  {name:'湛蓝白带',ink:'#1c50c8',paint:'#0c2f9c',stripe:'#f2f0ea',coat:[0,.26,.13,0],art:1},
  {name:'黑金 427',ink:'#d8a83a',paint:'#15171c',stripe:'#c8942c',coat:[0,.18,.13,0],art:2},
 ],
 // (three colours along the body, in roadfinish.js, on the finishes whose satin share is not nought)
 javelin:[
  {name:'街头怪兽三色',ink:'#2478d8',paint:'#0a52b4',stripe:'#e8e8e4',coat:[0,.26,.13,.01],art:1},
  {name:'电镀标枪蓝',ink:'#1470d8',paint:'#0a52b4',coat:[0,.26,.13,0]},
  {name:'电镀酸橙绿',ink:'#6cc018',paint:'#4a9a0a',coat:[0,.26,.14,0]},
  {name:'赛道火线',ink:'#ff7a1c',paint:'#17191e',coat:[0,.18,.13,0],art:2},
 ],
 // (stripe: roof and boot)
 fleetline:[
  {name:'金棕双拼',ink:'#e0a818',paint:'#d49a0c',stripe:'#6a2014',coat:[0,.24,.13,.01]},
  {name:'镀铬追逐版 48',ink:'#dfe3e8',paint:'#dadde2',stripe:'#0c0d10',coat:[0,.12,.10,0]},
  {name:'翡翠银顶',ink:'#1c9a6a',paint:'#0a7048',stripe:'#a8b0b8',coat:[0,.24,.14,0]},
  {name:'周日巡游',ink:'#e86a9a',paint:'#5a1690',stripe:'#d8c8a0',coat:[0,.24,.14,0],art:1},
 ],
 // (stripe: the hard top)
 bronco:[
  {name:'越野红白带',ink:'#c8141c',paint:'#ae0e18',stripe:'#e2d8c0',coat:[0,.26,.13,0],art:1},
  {name:'镀铬追逐版 21',ink:'#dfe3e8',paint:'#cfd3d8',stripe:'#101114',coat:[0,.12,.10,0],art:2,wheel:'#c9ced4'},
  {name:'电镀湖蓝白顶',ink:'#2a90c8',paint:'#1478b0',stripe:'#e6e2d6',coat:[0,.26,.14,0]},
  {name:'沙漠黎明',ink:'#ffb04a',paint:'#c86a1c',stripe:'#2a2420',coat:[0,.26,.14,0],art:3},
 ],
};
export const PAINT26={e30:{id:14,number:'91'},nsx:{id:15,number:'94'},golf:{id:16,number:'1'},r32:{id:17,number:'32'},z240:{id:18,number:'24'},targa:{id:19,number:'88'},s1:{id:20,number:'4'},k720:{id:21,number:'72'},j2000:{id:22,number:'2'},demon:{id:23,number:'170'},f100:{id:24,number:'62'},cobra:{id:25,number:'427'},javelin:{id:26,number:'71'},fleetline:{id:27,number:'48'},bronco:{id:28,number:'66'}};
const INK='#101318',PAPER='#f4f3ee';
// A smooth run of points through a few knots [z, y].
const run=(pts,n=6)=>pts.flatMap((p,i)=>{
 if(i===pts.length-1)return [p];
 const a=pts[Math.max(0,i-1)],b=pts[i+1],c=pts[Math.min(pts.length-1,i+2)];
 return Array.from({length:n},(_,k)=>{const t=k/n;return [0,1].map(j=>.5*(2*p[j]+(b[j]-a[j])*t+(2*a[j]-5*p[j]+4*b[j]-c[j])*t*t+(3*p[j]-a[j]-3*b[j]+c[j])*t**3));});
});
export const ART26={
 e30:[
  // 橄榄耐力: a cream sash along the crease, a hand of chequers behind the door, number boards.
  ({fill,line,word,roundel,both,top,tail,sides})=>{
   const W='#f3ead2',G='#c8912c';
   both(()=>{
    fill(W,[-2.4,.520],[2.4,.560],[2.4,.700],[-2.4,.660]);line(G,.014,[-2.4,.495],[2.4,.535]);line(INK,.007,[-2.4,.678],[2.4,.718]);
    for(let i=0;i<7;i++)for(let j=0;j<3;j++)if((i+j)%2)fill(INK,[.60+i*.047,.548+j*.044],[.647+i*.047,.548+j*.044],[.647+i*.047,.592+j*.044],[.60+i*.047,.592+j*.044]);
    roundel(-.12,.600,.165,W,INK,INK);word('KATZENWELT',-.52,.395,.036,W,{slant:1});word('MIKAN',1.70,.632,.060,INK,{slant:1});
   });
   top(()=>{fill(W,[-2.4,-.17],[2.4,-.17],[2.4,.17],[-2.4,.17]);sides(s=>line(G,.014,[-2.4,s*.200],[2.4,s*.200]));word('91',-1.42,0,.26,INK,{turn:-Math.PI/2});});
   tail(()=>{word('MIKAN',0,.850,.050,W,{slant:1});});
  },
  // 山路夜袭: a mountain road's bends in amber along a black car.
  ({fill,line,word,both,top,tail,sides})=>{
   const O='#ff8a1f',D='#8a3d08';
   both(()=>{
    for(const [c,w,o] of [[D,.030,-.030],[O,.020,0],['#ffd9a8',.006,.024]])line(c,w,[-2.4,.40+o],[-1.7,.40+o,-1.3,.66+o,-.8,.62+o],[-.3,.58+o,-.2,.36+o,.25,.38+o],[.75,.40+o,.70,.70+o,1.25,.70+o],[1.7,.70+o,1.9,.56+o,2.4,.58+o]);
    word('NIGHT PASS',.20,.605,.060,O,{slant:1});
   });
   top(()=>sides(s=>{line(O,.016,[-2.2,s*.24],[-1.05,s*.38]);line(D,.010,[-2.2,s*.28],[-1.05,s*.42]);}));
   tail(()=>{word('NIGHT PASS',0,.850,.040,O,{slant:1});});
  },
 ],
 nsx:[
  // 霓虹跑者: cyan and magenta light trails that rise from the nose and gather at the intake.
  ({fill,line,word,both,top,tail,sides})=>{
   const N='#39e2ff',P='#ff3fa8';
   both(()=>{
    for(let k=0;k<5;k++)line(k%2?P:N,.013-.002*k,[-2.4,.300+k*.030],[-1.2,.300+k*.034,-.4,.330+k*.050,.55,.400+k*.055],[1.1,.44+k*.050,1.7,.56+k*.036,2.4,.62+k*.030]);
    word('LIT RUNNER',-.32,.262,.050,'#e8fbff',{slant:1});
   });
   top(()=>sides(s=>{line(N,.012,[-2.1,s*.52],[-1.75,s*.72]);line(P,.008,[-2.1,s*.56],[-1.75,s*.76]);}));
  },
  // 银翼 94: a blood-red blade over silver, numbers on the doors.
  ({fill,line,word,roundel,both,tail})=>{
   const R='#c3101a';
   both(()=>{fill(R,[-2.4,.0],[2.4,.0],[2.4,.500],[.95,.385],[-.6,.290],[-2.4,.260]);line(INK,.010,[-2.4,.280],[-.6,.310],[.95,.405],[2.4,.520]);roundel(-.18,.560,.135,PAPER,INK,R);word('HELIOR',.52,.262,.060,PAPER,{slant:1});});
  },
 ],
 golf:[
  // 蓝橙耐力: the endurance colours of the casting: white keyline over the orange sills, a number
  // board on the door, a round emblem behind it and three small boards ahead. The words are made up.
  ({c,fill,line,disc,word,both,X,Y,metre,flipped})=>{
   const O='#f07c14',B='#1d3f9c',W='#f6f6f2';
   const board=(z0,z1,h0,h1,r,col)=>{c.beginPath();c.roundRect(X(z0),Y(h1),(z1-z0)*metre,(h1-h0)*metre,r*metre);c.fillStyle=col;c.fill();};
   both(()=>{
    line(W,.011,[-1.0,.326],[1.0,.326]);
    board(-.425,-.075,.385,.755,.032,INK);board(-.413,-.087,.397,.743,.024,W);
    // the figure one, as a slab-serif numeral
    const one=[[-.068,.455],[.068,.455],[.068,.495],[.034,.495],[.034,.690],[-.018,.690],[-.068,.665],[-.068,.625],[-.034,.632],[-.034,.495],[-.068,.495]],s=flipped()?1:-1;
    fill(INK,...one.map(([a,b])=>[-.25-a*s,b]));
    const x=.555,y=.575;disc(W,x,y,.178);disc(B,x,y,.166);disc(W,x,y,.146);disc(O,x,y,.136);
    c.save();c.beginPath();c.rect(X(x-.2),Y(y+.046),.4*metre,.092*metre);c.clip();disc(W,x,y,.146);c.restore();
    word('CHASE',x,y,.064,B);
    board(-.690,-.470,.700,.745,.006,INK);word('VELTRIX',-.580,.722,.030,W);
    word('silica',-.580,.640,.046,INK);line(INK,.006,[-.665,.606],[-.495,.606]);
    word('MIKAN',-.580,.545,.038,INK,{slant:1});line(INK,.007,[-.660,.514],[-.500,.514]);
    // two lucky horseshoes on the pillar
    for(const [a,b] of [[1.120,.980],[1.240,.958]])for(const [col,w] of [['#6b2c06',.036],[O,.026]])line(col,w,[a-.030,b+.052],[a-.052,b-.010,a-.046,b-.052,a+.010,b-.052],[a+.062,b-.046,a+.056,b+.006,a+.022,b+.056]);
   });
  },
  // 橘猫拉力: orange tabby stripes over silver, paw prints up the door.
  ({fill,line,disc,word,both,top,sides})=>{
   const O='#f07c14',D='#b84e08';
   const paw=(x,y,r,col)=>{disc(col,x,y,r);for(const [a,b] of [[-.95,.75],[-.35,1.25],[.35,1.25],[.95,.75]])disc(col,x+a*r,y+b*r,r*.40);};
   both(()=>{
    for(let i=0;i<6;i++){const z=.42+i*.20;fill(i%2?D:O,[z,1.2],[z+.03,.92,z+.01,.70,z-.05,.50],[z+.09,.66,z+.13,.92,z+.12,1.2]);}
    paw(-.46,.460,.046,O);paw(-.24,.600,.046,O);paw(-.02,.470,.046,D);line(INK,.010,[-1.0,.326],[1.0,.326]);word('NYAN GTI',-.24,.775,.050,INK,{slant:1});
   });
   top(()=>sides(s=>{for(let i=0;i<3;i++)fill(i%2?D:O,[-1.70+i*.24,s*1.0],[-1.64+i*.24,s*.30],[-1.56+i*.24,s*1.0]);}));
  },
 ],
 r32:[
  // 湾岸极光: bands of green and violet light running off the doors.
  ({fill,line,word,both,top,sides})=>{
   const A='#36e0c4',V='#8a5cff';
   both(()=>{
    for(let k=0;k<6;k++)line(k%2?V:A,.015-.0018*k,[-2.4,.30+k*.022],[-1.1,.30+k*.026,-.3,.34+k*.050,.6,.47+k*.046],[1.2,.55+k*.040,1.8,.66+k*.028,2.4,.70+k*.024]);
    word('BAYSHORE',.05,.300,.050,'#eafffb',{slant:1});
   });
   top(()=>sides(s=>{line(A,.012,[-2.2,s*.30],[-1.0,s*.46]);line(V,.008,[-2.2,s*.34],[-1.0,s*.50]);}));
  },
  // 晴空耐力 32: a white flash over blue with number boards.
  ({fill,line,word,roundel,both,top,tail})=>{
   const W='#f4f6f8',R='#d8202a';
   both(()=>{fill(W,[-2.4,.0],[2.4,.0],[2.4,.44],[.6,.50],[-.9,.36],[-2.4,.40]);line(R,.016,[-2.4,.425],[-.9,.385],[.6,.525],[2.4,.465]);roundel(-.02,.560,.150,W,INK,R);word('MIKAN',1.96,.340,.058,INK,{slant:1});word('VELTRIX',-.70,.262,.050,R,{slant:1});});
   top(()=>word('32',-1.40,0,.34,W,{turn:-Math.PI/2}));
   tail(()=>word('MIKAN',0,.450,.045,W,{slant:1}));
  },
 ],
 z240:[
  // 赛车 24: a white disc cut off by the black sill, small names ahead of the door.
  ({c,fill,disc,word,both,X,Y,metre})=>{
   const W='#f6f6f2',G='#3a4148';
   both(()=>{
    c.save();c.beginPath();c.rect(X(-.2),Y(.90),.9*metre,.505*metre);c.clip();disc(W,.235,.580,.290);c.restore();
    word('24',.235,.585,.330,INK,{squash:.56});
    word('VELTRIX',-.52,.775,.056,G,{slant:1});word('MIKAN',-.42,.680,.052,G);word('CHASE',-.40,.590,.040,G);word('HELIOR',-.40,.500,.040,G);
   });
  },
  // 荒原拉力: black bonnet line, a dusty sash of yellow, orange and white.
  ({fill,line,word,roundel,both,tail})=>{
   both(()=>{for(const [k,q] of ['#f4c832','#f0862a','#f4f0e4'].entries())fill(q,[-2.4,.46+k*.050],[2.4,.62+k*.050],[2.4,.67+k*.050],[-2.4,.51+k*.050]);roundel(.235,.570,.185,PAPER,INK,INK);word('SAFARI',-.50,.440,.066,PAPER,{slant:1});});
   tail(()=>word('24',0,.800,.05,PAPER));
  },
 ],
 targa:[
  // 日落海岸线: the sun going down in stripes along the flanks.
  ({fill,line,word,both,top,sides})=>{
   const S=['#5c1440','#b8203c','#f0562a','#ffa53a','#ffe08a'];
   both(()=>{S.forEach((q,k)=>fill(q,[-2.4,.285+k*.040],[.35,.285+k*.040],[2.4,.44+k*.044],[2.4,.476+k*.044],[.35,.318+k*.040],[-2.4,.318+k*.040]));word('SEASIDE',.22,.560,.060,'#ffe08a',{slant:1});});
   top(()=>sides(s=>S.slice(1).forEach((q,k)=>line(q,.018,[-1.95,s*(.08+k*.045)],[-.85,s*(.14+k*.060)]))));
  },
  // 高地格纹: a tartan band between two gold lines.
  ({c,fill,line,both,top,word})=>{
   const N='#0a2a4a',R='#b8232a',Y='#e0b23c',W='#e8e4d4';
   both(()=>{
    fill('#12603f',[-2.4,.300],[2.4,.300],[2.4,.520],[-2.4,.520]);c.save();c.globalAlpha=.62;
    for(let i=0;i<17;i++){const z=-2.4+i*.30;fill(N,[z,.300],[z+.13,.300],[z+.13,.520],[z,.520]);line(R,.018,[z+.215,.300],[z+.215,.520]);line(W,.006,[z+.065,.300],[z+.065,.520]);}
    fill(N,[-2.4,.350],[2.4,.350],[2.4,.415],[-2.4,.415]);line(R,.014,[-2.4,.465],[2.4,.465]);line(W,.005,[-2.4,.382],[2.4,.382]);c.restore();
    line(Y,.009,[-2.4,.300],[2.4,.300]);line(Y,.009,[-2.4,.520],[2.4,.520]);
   });
  },
 ],
 s1:[
  // 拉力彩带: white below a sash of gold, white and red that dives to the chin and climbs over the rear arch.
  ({c,fill,line,word,both,top,tail,X,Y,metre})=>{
   const W='#f1f1ec',G='#bf8416',R='#c4261c',B='#1a4fc0',at=(pts,o=0)=>run(pts.map(([d,y])=>[d-2.062,y+o]));
   const edge=[[-.05,.215],[.05,.262],[.20,.372],[.40,.535],[.60,.665],[.80,.738],[1.0,.762],[1.25,.760],[1.5,.750],[2.0,.748],[2.55,.752],[2.75,.770],[3.0,.796],[3.2,.835],[3.42,.915],[3.6,1.0]];
   const oval=(z,y,a,b)=>{c.beginPath();c.ellipse(X(z),Y(y),a*metre,b*metre,0,0,Math.PI*2);c.fillStyle='#a5331f';c.fill();};
   both(()=>{
    fill(W,...at(edge,-.004),[2.4,1.0],[2.4,0],[-2.4,0]);line(R,.020,...at(edge,-.004));
    fill(G,...at([[-.05,.165],[.05,.212],[.20,.318],[.40,.480],[.60,.612],[.80,.688],[1.0,.712],[1.25,.712],[1.5,.702],[2.0,.700],[2.55,.704],[2.75,.720],[3.0,.748],[3.2,.788],[3.42,.862],[3.55,.905],[3.95,.905]]),
     ...at([[-.05,.085],[.05,.135],[.20,.245],[.40,.405],[.60,.545],[.80,.628],[1.0,.655],[1.25,.655],[1.5,.644],[2.0,.642],[2.55,.644],[2.75,.656],[3.0,.680],[3.2,.704],[3.42,.738],[3.7,.790],[3.88,.868],[3.95,.905]]).reverse());
    word('4',-.365,.505,.300,INK,{squash:.86});
    word('REDLINE',.105,.545,.118,B,{squash:.86});line(R,.008,[-.170,.470],[.380,.470]);word('RALLY CLUB',.105,.420,.062,'#5a78c0',{squash:1.0});line(R,.008,[-.170,.372],[.380,.372]);
    oval(1.635,.540,.165,.100);word('CHASE',1.635,.540,.072,W);
   });
   top(()=>{
    c.save();c.beginPath();c.ellipse(X(-1.060),Y(0),.105*metre,.235*metre,0,0,Math.PI*2);c.fillStyle=W;c.fill();c.beginPath();c.ellipse(X(-1.060),Y(0),.093*metre,.222*metre,0,0,Math.PI*2);c.fillStyle='#a5331f';c.fill();c.restore();
    word('CHASE',-1.060,0,.098,W,{turn:Math.PI/2});
   });
   tail(()=>{fill(W,[-1,0],[1,0],[1,.868],[-1,.868]);word('MIKAN',-.26,.893,.034,W,{slant:1});word('KATZENWELT',.24,.893,.034,W,{slant:1});});
  },
  // 雪夜特殊赛段: yellow beams across black, a drift of snow along the sills.
  ({fill,line,disc,word,roundel,both,top,tail})=>{
   const Y='#f2b81c',W='#eef2f6';
   both(()=>{
    fill(Y,...run([[-2.1,.20],[-1.7,.50],[-1.2,.700],[-.5,.700],[.6,.700],[1.3,.860],[1.6,1.0]]),...run([[1.9,1.0],[1.4,.760],[.6,.610],[-.5,.610],[-1.2,.600],[-1.7,.400],[-2.1,.08]]));
    fill(W,...run([[-2.4,.16],[-1.6,.30],[-.8,.25],[.1,.34],[1.0,.27],[1.7,.42],[2.4,.36]]),[2.4,0],[-2.4,0]);
    for(let i=0;i<46;i++){const z=-1.9+(i*.618%1)*3.8,y=.30+(i*.377%1)*.52;disc(W,z,y,.006+(i%4)*.0035);}
    roundel(-.10,.520,.150,W,INK,INK);word('MIKAN',1.66,.560,.070,W,{slant:1});
   });
   top(()=>{fill(Y,[-1.95,-.10],[-.55,-.24],[-.55,.24],[-1.95,.10]);word('4',-1.20,0,.24,INK,{turn:-Math.PI/2});});
   tail(()=>word('SS9  NIGHT',0,.893,.036,Y,{slant:1}));
  },
 ],
 k720:[
  // 钢蓝飘带: long ribbons in three lighter blues, crossing from the front arch to the tail.
  ({c,fill,both})=>{
   const L='#4f9ff2',M='#2468cc',D='#173f9c';
   // a ribbon through knots [d, y], swelling to w in the middle and closing to a point at both ends
   const rib=(col,w,...k)=>{const p=run(k.map(([d,y])=>[d-2.2375,y]),8),n=p.length-1,o=s=>p.map(([z,y],i)=>[z,y+s*w*.5*Math.sin(Math.PI*Math.min(1,(i+.0)/n))**.7]);fill(col,...o(1),...o(-1).reverse());};
   both(()=>{
    c.globalAlpha=.92;
    rib(D,.200,[1.10,.16],[1.7,.34],[2.4,.32],[3.1,.42],[3.7,.60],[4.3,.44],[4.72,.36]);
    rib(D,.110,[1.12,.08],[1.8,.10],[2.5,.20],[3.0,.42],[3.6,.56],[4.2,.54],[4.74,.30]);
    rib(M,.060,[1.08,.46],[1.6,.60],[2.1,.60],[2.7,.48],[3.1,.52],[3.7,.68],[4.3,.60],[4.74,.46]);
    rib(M,.052,[1.16,.14],[1.7,.22],[2.2,.36],[2.8,.52],[3.4,.56],[4.0,.60],[4.74,.52]);
    rib(M,.048,[1.10,.30],[1.6,.45],[2.1,.44],[2.6,.32],[3.0,.36],[3.35,.54],[3.9,.60],[4.72,.42]);
    rib(M,.040,[1.20,.05],[1.9,.06],[2.6,.13],[3.0,.30],[3.3,.50],[3.8,.62],[4.4,.50],[4.74,.34]);
    rib(L,.036,[.98,.45],[1.4,.545],[1.9,.555],[2.5,.470],[3.0,.515],[3.6,.655],[4.1,.640],[4.72,.50]);
    rib(L,.030,[1.14,.40],[1.6,.515],[2.2,.500],[2.7,.545],[3.3,.625],[3.8,.690],[4.4,.600],[4.74,.54]);
    rib(L,.030,[1.12,.18],[1.5,.185],[2.0,.270],[2.5,.400],[3.0,.480],[3.5,.590],[4.1,.560],[4.74,.38]);
    rib(L,.026,[1.18,.24],[1.7,.300],[2.2,.180],[2.7,.110],[3.0,.200],[3.24,.420],[3.6,.560],[4.2,.500],[4.74,.24]);
    rib(L,.022,[1.30,.36],[1.8,.420],[2.3,.400],[2.8,.240],[3.1,.250]);
    rib(L,.020,[1.16,.09],[1.7,.150],[2.3,.120],[2.9,.060]);
    rib('#86c4ff',.012,[1.05,.50],[1.6,.580],[2.2,.575],[2.9,.560],[3.6,.705],[4.3,.640],[4.74,.56]);
    rib('#86c4ff',.010,[1.20,.28],[1.8,.360],[2.4,.260],[2.9,.330],[3.3,.545]);
    c.globalAlpha=1;
   });
  },
  // 九零年代贴纸: squiggles, triangles and a splash of pink on teal.
  ({fill,line,word,both,top,sides})=>{
   const P='#ff4f9a',Y='#ffd23c',V='#5a35c8';
   both(()=>{
    fill(V,...run([[-1.2,.22],[-.6,.40],[.2,.30],[1.0,.52],[1.8,.44],[2.4,.62]]),...run([[2.4,.40],[1.8,.26],[1.0,.34],[.2,.13],[-.6,.22],[-1.2,.14]]));
    for(const [a,b,w] of [[-.75,.52,.026],[1.66,.62,.024]])line(P,w,...Array.from({length:9},(_,i)=>[a+i*.075,b+(i%2?.040:-.040)]));
    for(const [a,b,r,k] of [[.12,.42,.075,Y],[.52,.18,.055,P],[2.06,.34,.060,Y],[-.98,.40,.045,Y]])fill(k,[a-r,b-r*.7],[a+r,b-r*.55],[a-.1*r,b+r]);
    word('CRUISE',-.28,.250,.092,Y,{slant:1});
   });
   top(()=>sides(s=>{line(P,.030,...Array.from({length:11},(_,i)=>[-1.96+i*.075,s*(.42+(i%2?.045:-.045))]));}));
  },
 ],
 j2000:[
  // 烈日渐变: a big square C in navy and pink behind the front wheel, bands trailing to the tail.
  ({fill,line,both,tail})=>{
   const N='#14146a',K='#e08cc8',S='#7fb4dc',A='#c9cbd0',F='#f0a832',R='#d24a28',G='#1c4a40',at=pts=>pts.map(([d,y])=>[d-2.205,y]);
   both(()=>{
    // three thin lines through the front wheel, stepping round the outside of the C
    line(S,.016,...at([[.12,.272],[.62,.290],[1.30,.318],[1.62,.330]]));line(A,.012,...at([[.12,.252],[.62,.268],[1.30,.294],[1.62,.306]]));line(G,.012,...at([[.12,.234],[.62,.250],[1.30,.270],[1.62,.280]]));
    fill(K,...at([[1.545,.215],[1.600,.350],[1.640,.372],[1.86,.380],[1.86,.215]]));fill(R,...at([[1.575,.232],[1.622,.345],[1.648,.356],[1.86,.362],[1.86,.232]]));
    line(S,.013,...at([[1.64,.326],[1.86,.332]]));line(A,.011,...at([[1.63,.300],[1.86,.306]]));line(G,.016,...at([[1.62,.268],[1.86,.274]]));
    fill(K,...at([[1.780,.160],[1.790,.225],[1.905,.510],[1.950,.540],[2.10,.545],[2.10,.160]]));
    // the bands behind: silver white, sky, green, under a navy keyline that runs to the tail
    fill('#dfe2e8',...at([[2.05,.540],[4.50,.640],[4.50,.430],[2.05,.380]]));
    fill(N,...at([[1.835,.160],[1.845,.215],[1.985,.515],[2.030,.545],[2.90,.592],[4.50,.640],[4.50,.622],[2.95,.572],[2.12,.520],[2.075,.480],[1.965,.215],[3.02,.240],[2.95,.196],[2.20,.160]]));
    fill(F,...at([[1.965,.208],[2.085,.490],[2.125,.515],[3.0,.560],[3.10,.500],[2.24,.470],[2.09,.262],[2.88,.292],[3.12,.300],[3.00,.236]]));
    fill('#f3dc62',...at([[2.60,.533],[3.0,.557],[3.35,.545],[3.35,.480],[2.75,.462]]));
    fill('#e07a34',...at([[2.150,.405],[2.185,.460],[2.95,.486],[2.85,.432]]));
    fill(S,...at([[2.120,.345],[2.150,.398],[4.50,.432],[4.50,.405],[3.2,.388]]));fill(A,...at([[2.12,.322],[2.13,.345],[3.25,.386],[4.50,.405],[4.50,.394],[3.25,.366]]));
    fill('#8c2a20',...at([[2.090,.262],[2.115,.322],[3.25,.366],[4.50,.394],[4.50,.372],[3.25,.330],[2.75,.284]]));fill(G,...at([[2.10,.284],[2.108,.304],[3.25,.350],[4.50,.384],[4.50,.374],[3.25,.334]]));
   });
   tail(()=>{fill('#e4e7ec',[-1,.468],[1,.468],[1,.560],[-1,.560]);fill('#4f8ec8',[-1,.436],[1,.436],[1,.470],[-1,.470]);line('#8c2a20',.030,[-1,.420],[1,.420]);line(G,.016,[-1,.392],[1,.392]);});
  },
  // 加州海风: rolling waves in two blues and a low sun on the door.
  ({c,fill,disc,line,word,both,top,sides})=>{
   const B='#1468d0',L='#46b4f0',O='#ff8c3a';
   both(()=>{
    disc(O,.20,.400,.190);for(let i=0;i<4;i++)line('#e8ecef',.010+i*.004,[-.10,.440-i*.044],[.50,.440-i*.044]);
    for(const [k,y,q] of [[L,.330,.0],[B,.270,.35]])fill(k,...run(Array.from({length:15},(_,i)=>[-2.4+i*.343,y+(i%2?.055:-.035)+q*.02])),[2.4,0],[-2.4,0]);
    word('PACIFIC',1.72,.500,.070,B,{slant:1});
   });
   top(()=>sides(s=>{line(L,.026,[-2.1,s*.34],[-.75,s*.48]);line(B,.014,[-2.1,s*.39],[-.75,s*.53]);}));
  },
 ],
 demon:[
  // 零百一秒七: a white timing slip along the door and thin lines off the front wheel.
  ({fill,line,word,both,tail})=>{
   const W='#f4f3ee',K='#101318';
   both(()=>{
    fill(W,[-.72,.300],[1.02,.300],[1.02,.345],[-.72,.345]);fill(K,[-.72,.262],[1.02,.262],[1.02,.292],[-.72,.292]);
    word('REDLINE STRIP',.15,.3225,.030,K);
    word('170',.62,.560,.200,W,{slant:1});for(let i=0;i<5;i++)line(W,.007,[-.95,.470+i*.040],[.10-i*.070,.470+i*.040]);
    word('8.91 SEC',-.30,.720,.050,W,{slant:1});
   });
   tail(()=>word('LAUNCH',-.52,.640,.050,W,{slant:1}));
  },
  // 直线加速夜: acid flames streaming back over black.
  ({fill,line,word,both})=>{
   const Y='#e8ff3a',G='#46d83a',D='#1c5a24';
   both(()=>{
    for(const [c,o,k] of [[D,.0,1],[G,.012,.80],[Y,.024,.56]])fill(c,...run([[-2.30,.30+o],[-1.4,.27+o],[-.6,.29+o],[1.9*k,.31+o]]),...run([[1.9*k,.31+o],[.9*k,.40],[.35*k,.375],[1.30*k,.52],[.45*k,.555],[-.10,.50],[.60*k,.68],[-.30,.70-o],[-.95,.62-o],[-1.7,.68-o],[-2.30,.60-o]]));
    word('MIDNIGHT 170',1.15,.800,.044,Y,{slant:1});
   });
  },
 ],
 f100:[
  // 冲浪店送货车: a shop sign on the door, a board along the bed.
  ({c,fill,line,disc,word,both,top,sides})=>{
   const W='#efe6cf',O='#ff9a3a',R='#d8402a';
   both(()=>{
    disc(O,.0,.500,.170);for(let i=0;i<4;i++)line('#12809a',.012+i*.004,[-.18,.470-i*.036],[.18,.470-i*.036]);
    word('CHASE',-.0,.690,.060,W);word('SURF SHOP',.0,.225,.046,W);
    fill(W,...run([[.62,.70],[1.1,.735],[1.8,.735],[2.35,.70]]),...run([[2.35,.70],[1.8,.665],[1.1,.665],[.62,.70]]));line(R,.012,[.68,.70],[2.28,.70]);
   });
   top(()=>sides(s=>{line(R,.026,[.62,s*.40],[2.42,s*.40]);line(O,.026,[.62,s*.44],[2.42,s*.44]);line('#12809a',.026,[.62,s*.48],[2.42,s*.48]);}));
  },
 ],
 cobra:[
  // 毒蛇红白带: the ribbons alone (roadfinish.js), a fine script on the wing.
  ({word,both})=>{both(()=>word('CHASE',-.40,.700,.020,'#f2f0ea'));},
  // 黑金 427: gold ribbons, a roundel on the door and a gold pinstripe.
  ({line,word,roundel,both})=>{
   const G='#d8a83a',W='#f2efe4';
   both(()=>{roundel(.16,.560,.170,W,G,'#101318');line(G,.009,[-1.0,.330],[.85,.330]);line(G,.004,[-1.0,.350],[.85,.350]);});
  },
 ],
 javelin:[
  // 街头怪兽三色: the colours alone (roadfinish.js), a line of script behind the door.
  ({word,both})=>{both(()=>word('STREET SERIES',.10,.700,.030,'#101318'));},
  // 赛道火线: an orange spear along the flank, a roundel on the door.
  ({fill,line,word,roundel,both,top,sides})=>{
   const O='#ff7a1c',Y='#ffc23a',W='#f4f3ee';
   both(()=>{fill(O,[-2.2,.90],[-.6,.96],[2.1,1.08],[2.1,.98],[-.6,.88],[-2.2,.80]);line(Y,.014,[-2.2,.775],[-.6,.855],[2.1,.955]);roundel(.02,.900,.150,W,O,'#101318');});
   top(()=>sides(s=>{line(O,.050,[-.25,s*.16],[2.15,s*.16]);line(Y,.014,[-.25,s*.205],[2.15,s*.205]);}));
  },
 ],
 fleetline:[
  // 周日巡游: hand-laid pinstripes and scallops in gold and rose.
  ({fill,line,word,both,top,sides})=>{
   const G='#e8c060',P='#f08ab4';
   both(()=>{
    for(const [z,w] of [[-.58,.62],[.56,.44]])fill(P,...run([[z,.60],[z+w*.4,.585],[z+w,.500]]),...run([[z+w,.500],[z+w*.4,.545],[z,.54]]));
    line(G,.007,...run([[-.62,.80],[-.2,.79],[.3,.77],[.85,.70]]));line(G,.005,...run([[-.62,.48],[-.2,.50],[.3,.46],[.85,.40]]));
    word('DOMINGO',.18,.330,.066,G,{slant:1});
   });
   top(()=>sides(s=>{line(G,.008,...run([[-1.95,s*.05],[-1.6,s*.20],[-1.1,s*.32],[-.75,s*.46]]));line(P,.014,...run([[-1.95,s*.02],[-1.6,s*.12],[-1.1,s*.22],[-.75,s*.36]]));}));
  },
 ],
 bronco:[
  // 越野红白带: two cream ribbons to a matt patch before the screen.
  ({fill,top,sides})=>{const W='#e2d8c0',K='#0c0d10';top(()=>{sides(s=>fill(W,[-1.90,s*.115],[-1.18,s*.115],[-1.06,s*.300],[-1.06,s*.520],[-1.10,s*.520],[-1.24,s*.235],[-1.90,s*.235]));fill(K,[-1.155,-.120],[-1.035,-.300],[-1.035,-.560],[-.66,-.600],[-.66,.600],[-1.035,.560],[-1.035,.300],[-1.155,.120]);});},
  // 镀铬追逐版 21: black over the bonnet, red ribbons.
  ({fill,top,sides})=>{const K='#0c0d10',R='#b0141c';top(()=>{fill(K,[-1.90,-.42],[-1.10,-.60],[-.66,-.62],[-.66,.62],[-1.10,.60],[-1.90,.42]);sides(s=>fill(R,[-1.90,s*.030],[-1.10,s*.030],[-1.10,s*.150],[-1.90,s*.150]));});},
  // 沙漠黎明: bands of a sunrise over dunes along the doors.
  ({fill,line,both,top,sides})=>{
   const S=['#5c1a2a','#a8321e','#e8641c','#ffb04a','#ffe0a0'];
   both(()=>S.forEach((q,k)=>fill(q,...run([[-1.75,.86+k*.045],[-.8,.80+k*.045],[.1,.87+k*.045],[1.1,.80+k*.045],[1.95,.88+k*.045]]),...run([[1.95,.835+k*.045],[1.1,.755+k*.045],[.1,.825+k*.045],[-.8,.755+k*.045],[-1.75,.815+k*.045]]))));
   top(()=>sides(s=>S.slice(1).forEach((q,k)=>line(q,.030,[-1.88,s*(.10+k*.050)],[-.75,s*(.18+k*.060)]))));
  },
 ],
};
