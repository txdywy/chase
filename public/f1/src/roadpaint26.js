// Finishes and artwork of the 2026 releases (road26.js), in the form roadpaint.js describes.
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
};
export const PAINT26={e30:{id:14,number:'91'},nsx:{id:15,number:'94'},golf:{id:16,number:'1'}};
const INK='#101318',PAPER='#f4f3ee';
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
    for(const [a,b] of [[1.140,.950],[1.262,.912]])for(const [col,w] of [['#6b2c06',.036],[O,.026]])line(col,w,[a-.030,b+.052],[a-.052,b-.010,a-.046,b-.052,a+.010,b-.052],[a+.062,b-.046,a+.056,b+.006,a+.022,b+.056]);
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
};
