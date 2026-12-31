import {DESIGNER_CARS,DESIGNER_PAINT,DESIGNER_ART} from './roaddesigner-data.js?v=1';
import {VINTAGE_CARS,VINTAGE_PAINT} from './roadvintage-data.js?v=1';
import {EMPLOYEE_CARS,EMPLOYEE_PAINT,EMPLOYEE_ART} from './roademployee-data.js?v=2';
// The finishes of the 名车车库 road cars: two plain colours and two original liveries each (the GT500
// has three plated colours). Every name, stripe and board on them is made up for this game.
// paint: the body colour (sRGB). coat: [flake, pearl, clear-coat roughness, satin], see roadfinish.js:
// how much metal flake lies in the base, how far the colour travels towards the edges, how sharp the
// lacquer reflects, and how much of a satin film lies over it. art: which livery to draw on top.
// For the plated GT500: paint is the dye over the chrome, stripe the second colour, art 1 the rocker stripe.
import {NFT_PAINT,venenoArt} from './roadnft-data.js?v=1';
import {NFT_PAINT as PACK_PAINT,NFT_ART} from './roadnft-registry.js?v=6';
import {ID_CARS,ID_PAINT,ID_ART} from './roadid-registry.js?v=6';
import {HUNDRED_CARS,HUNDRED_PAINT,HUNDRED_ART} from './road100-registry.js?v=8';
import {CONV_CARS} from './garage-data.js?v=56';
import {convPaint} from './roadconv-registry.js?v=5';
import {valkyrie} from './roadmural.js?v=3';
import {FINISH26,PAINT26} from './roadpaint26.js?v=37';
import {ELITE_CARS,ELITE_PAINT,ELITE_ART} from './roadelite-data.js?v=1';
const FINISH={
 f40:[
  {name:'电镀赛车红',ink:'#c4121a',paint:'#c00a12',coat:[0,.24,.13,0]},
  {name:'意式耐力',ink:'#fff5d9',paint:'#c80c12',coat:[0,0,.09,0],art:1},
  {name:'摩德纳黄',ink:'#f5c400',paint:'#f2b705',coat:[0,.1,.09,0]},
  {name:'午夜蓝箭',ink:'#1c3f95',paint:'#12296b',coat:[.45,.35,.085,0],art:2},
 ],
 quattro:[
  {name:'阿尔卑斯白',ink:'#e9e6dc',paint:'#ebe7dc',coat:[.03,.3,.10,0]},
  {name:'雪山拉力',ink:'#d5271b',paint:'#efece3',coat:[.03,.3,.10,0],art:1},
  {name:'火星红',ink:'#9c1a1c',paint:'#8f1115',coat:[.5,.25,.095,0]},
  {name:'林道夜赛',ink:'#ffd21f',paint:'#0f3f2d',coat:[.4,.3,.095,0],art:2},
 ],
 '22b':[
  {name:'山道蓝',ink:'#1f4fa8',paint:'#0a55c2',coat:[.72,.6,.09,0]},
  {name:'山道拉力',ink:'#f5d234',paint:'#0a55c2',coat:[.72,.6,.09,0],art:1},
  {name:'电镀枪灰粉线',ink:'#e0305c',paint:'#59534d',coat:[0,.16,.10,0],art:3},
  {name:'橘宝号',ink:'#ff8a1f',paint:'#fbf3e4',coat:[.03,.3,.09,0],art:2},
 ],
 amg:[
  {name:'岩浆橙',ink:'#ef5a12',paint:'#f0520d',coat:[.34,.15,.09,0]},
  {name:'黑橙冲刺',ink:'#191b20',paint:'#f0520d',coat:[.34,.15,.09,0],art:1},
  {name:'哑光石墨',ink:'#5b6068',paint:'#4a4f57',coat:[.5,.1,.30,1]},
  {name:'北环夜行',ink:'#b7f52a',paint:'#17191d',coat:[.35,.2,.22,.7],art:2},
 ],
 mustang:[
  {name:'电镀靛蓝',ink:'#114abc',paint:'#0050fe',stripe:'#56d5fe',coat:[0,0,.094,0]},
  {name:'钛灰红线',ink:'#ac9f91',paint:'#b5aa9f',stripe:'#d60505',coat:[0,0,.094,0],art:1},
  {name:'熔岩红',ink:'#c1121f',paint:'#f01010',stripe:'#e9e4dc',coat:[0,0,.094,0]},
 ],
 rwb:[
  {name:'电镀亮橙',ink:'#ff7a10',paint:'#ff7c0c',coat:[0,.34,.18,0]},
  {name:'电镀青金',ink:'#0c93a0',paint:'#06a0ae',coat:[0,.34,.18,0],art:1,wheel:'#8f5f33'},
  {name:'电镀墨黑',ink:'#3a3e46',paint:'#2a2e36',coat:[0,.25,.15,0],wheel:'#b08a3c'},
  {name:'橙底白带',ink:'#fff5e6',paint:'#ff7c0c',coat:[0,.34,.18,0],art:2},
 ],
 r34:[
  {name:'电镀酒红',ink:'#b0123a',paint:'#d20c4a',coat:[0,.10,.18,0]},
  {name:'夜行金橘',ink:'#8a3aa8',paint:'#8a2f9c',coat:[0,.16,.16,0],art:1,wheel:'#23262b'},
  {name:'紫蓝变色',ink:'#5a35c8',paint:'#4a1cb8',stripe:'#0a86c8',coat:[.85,.16,.18,0]},
  {name:'电镀海湾蓝',ink:'#0c62d8',paint:'#0a58de',coat:[0,.22,.18,0],wheel:'#c9ced4'},
 ],
 gasser:[
  {name:'电镀粉',ink:'#e0208e',paint:'#e8189a',coat:[0,.24,.16,0]},
  {name:'粉白双拼',ink:'#fff0f6',paint:'#e8189a',coat:[0,.24,.16,0],art:1},
  {name:'电镀冰蓝',ink:'#1b8fd0',paint:'#1488d8',coat:[0,.24,.16,0]},
  {name:'墨夜火焰',ink:'#ff7a10',paint:'#34303a',coat:[0,.20,.14,0],art:2},
 ],
 d510:[
  {name:'电镀紫',ink:'#7a2ed6',paint:'#6a22c4',coat:[0,.22,.16,0]},
  {name:'18 号战车',ink:'#f4f1e8',paint:'#6a22c4',coat:[0,.22,.16,0],art:1},
  {name:'电镀蜜柑',ink:'#ff6a10',paint:'#f4600a',coat:[0,.30,.17,0],wheel:'#23262b'},
  {name:'三色耐力',ink:'#d3202a',paint:'#e4e6ea',coat:[0,.30,.18,0],art:2,wheel:'#c9ced4'},
 ],
 countach:[
  {name:'电镀柠黄',ink:'#f5b800',paint:'#f2b400',coat:[0,.32,.17,0]},
  {name:'黑金楔形',ink:'#d9ab4e',paint:'#24272e',coat:[0,.18,.14,0],art:1,wheel:'#b08a3c'},
  {name:'电镀曜黑',ink:'#4a4f59',paint:'#24272e',coat:[0,.18,.14,0]},
  {name:'赤色夜航',ink:'#e01818',paint:'#d40e12',coat:[0,.24,.16,0],art:2},
 ],
 sl300:[
  {name:'电镀牛血红',ink:'#9c0f1c',paint:'#8c0a16',coat:[0,.20,.15,0]},
  {name:'银箭 54',ink:'#d3d8de',paint:'#c3c9d0',coat:[0,.20,.16,0],art:1,wheel:'#8c0a16'},
  {name:'电镀橄榄',ink:'#7d8a1e',paint:'#6f7d12',coat:[0,.24,.16,0]},
  {name:'千里公路',ink:'#1f5fae',paint:'#0d4a9c',coat:[0,.22,.16,0],art:2},
 ],
 dragbus:[
  {name:'电镀湖青',ink:'#0aa8a4',paint:'#06a3a0',coat:[0,.30,.17,0]},
  {name:'糖果条纹',ink:'#ff7ab8',paint:'#e8308e',coat:[0,.26,.16,0],art:1},
  {name:'电镀橙汁',ink:'#ff7a1a',paint:'#f56a08',coat:[0,.32,.17,0]},
  {name:'鱼干外送',ink:'#ffc21a',paint:'#1a3f9a',coat:[0,.22,.15,0],art:2},
 ],
 // (this car is known by its artwork, so the livery comes first)
 s2000:[
  {name:'NFT 女武神',ink:'#ff5288',paint:'#ff2a72',coat:[.101,.166,.184,.082],art:1},
  {name:'电镀素粉',ink:'#ff86b0',paint:'#ff2a72',coat:[0,.30,.15,0]},
  {name:'电镀明黄',ink:'#ffc400',paint:'#ffb800',coat:[0,.32,.16,0],wheel:'#23262b'},
  {name:'夜樱女武神',ink:'#5b2a86',paint:'#3c1466',coat:[0,.22,.15,0],art:2,wheel:'#d9ab4e'},
 ],
};
export const ROAD_PAINT={
 f40:{id:1,number:'40'},quattro:{id:2,number:'80'},'22b':{id:3,number:'22'},amg:{id:4,number:'63'},mustang:{id:5,number:'500'},rwb:{id:6,number:'93'},r34:{id:7,number:'34'},gasser:{id:8,number:'55'},
 d510:{id:9,number:'18'},countach:{id:10,number:'82'},sl300:{id:11,number:'54'},dragbus:{id:12,number:'21'},s2000:{id:13,number:'20'},
};
Object.assign(FINISH,FINISH26);Object.assign(ROAD_PAINT,PAINT26);
ROAD_PAINT['veneno-nft']=NFT_PAINT;
Object.assign(ROAD_PAINT,PACK_PAINT,ID_PAINT,HUNDRED_PAINT,ELITE_PAINT,DESIGNER_PAINT,VINTAGE_PAINT,EMPLOYEE_PAINT,convPaint());
// Larger independent series need their own physical atlas scale, not growing
// lists of shader-specific numeric IDs. Prior RLC/NFT mappings are unchanged.
for(const c of [...ID_CARS,...HUNDRED_CARS,...CONV_CARS,...ELITE_CARS,...DESIGNER_CARS,...VINTAGE_CARS,...EMPLOYEE_CARS]){const d=c.dims;ROAD_PAINT[c.key].atlas={half:Math.max(2.4,d.length*.56),y:Math.min(1,1.55/d.height),side:d.width*.34,...c.atlas};}
for(const k in FINISH)ROAD_PAINT[k].finishes=FINISH[k];
// A saved choice: a finish number; older saves held only "livery on" (true) or off.
export const finishOf=(key,saved)=>{const n=saved===true?1:Number.isInteger(saved)?saved:0;return ROAD_PAINT[key]?.finishes[n]?n:0;};
// Only non-factory choices are persisted. Old saves with hundreds of zeroes
// or booleans remain compatible; unknown/invalid editions are discarded.
export const savedPaintChoices=saved=>Object.fromEntries(Object.entries(saved&&typeof saved==='object'?saved:{}).filter(([k])=>Object.hasOwn(ROAD_PAINT,k)).map(([k,v])=>[k,finishOf(k,v)]).filter(([,v])=>v!==0));

// The artwork of these cars comes later, with the first of them that is shown (roadload.js).
let ART26={};
export const lateArt=key=>Object.hasOwn(FINISH26,key),addArt=art=>{ART26=art;};
// The artwork of the convention cars comes with each car.
const OWN_ART={};
export const addOwnArt=(key,art)=>{OWN_ART[key]=[art];};

// Artwork: one square atlas of four projections in a 1024 x 1280 design space (the shader's clubInk
// reads it back): the two flanks, the plan view and the tail. Everything is placed in metres:
// side (z from the middle of the wheelbase, height), top (z, distance from the centre line),
// tail (across, height). Both flanks are drawn from one design, lettering set after the mirroring.
const BLACK='#101318',WHITE='#fdf9ee';
export function roadDecals(key,scale=1,art=1){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=1024*scale;
 const c=canvas.getContext('2d'),{number}=ROAD_PAINT[key];
 // (a car longer than the sheet is drawn smaller: the same figure as in clubInk, roadfinish.js)
 const atlas=ROAD_PAINT[key].atlas;
 const half=atlas?atlas.half:['impala','monte','w200','wagon','lincoln','nft-hpm56','nft-hpm57','nft-hww85','nft-hxn09','nft-jfj04','nft-hpw90'].includes(key)?3:['f499','c10','ss454','sr5','brookwood','nft-hww87','nft-hww83','nft-hww90','nft-hxn07','nft-jdk57'].includes(key)?2.7:2.4,M=512/half;
 const atlasY=atlas?atlas.y:['nft-hpm57','nft-hww85','nft-hww90','nft-hxn07','nft-hxn09','nft-hpw90'].includes(key)?.70:1;
 c.scale(scale,.8*scale);
 let X,Y,flip=false,sy=1;
 const path=(pts,close=true)=>{
  c.beginPath();
  for(const [i,p] of pts.entries()){
   if(!i)c.moveTo(X(p[0]),Y(p[1]));
   else if(p.length===6)c.bezierCurveTo(X(p[0]),Y(p[1]),X(p[2]),Y(p[3]),X(p[4]),Y(p[5]));
   else c.lineTo(X(p[0]),Y(p[1]));
  }
  if(close)c.closePath();
 };
 const fill=(col,...pts)=>{path(pts);c.fillStyle=col;c.fill();};
 const line=(col,w,...pts)=>{path(pts,false);c.strokeStyle=col;c.lineWidth=w*M;c.lineJoin='round';c.stroke();};
 const disc=(col,x,y,r)=>{c.beginPath();if(sy===1)c.arc(X(x),Y(y),r*M,0,Math.PI*2);else c.ellipse(X(x),Y(y),r*M,r*M*sy,0,0,Math.PI*2);c.fillStyle=col;c.fill();};
 // Lettering stands upright whatever side it is on: size is the capital height in metres.
 const word=(text,x,y,size,col,{slant=0,turn=0,align='center',squash=1}={})=>{
  c.save();c.translate(X(x),Y(y));if(sy!==1)c.scale(1,sy);if(flip)c.scale(-1,1);if(turn)c.rotate(turn);if(squash!==1)c.scale(squash,1);
  c.font=(slant?'italic ':'')+'900 '+size*M*1.38+'px Arial, Helvetica, sans-serif';
  c.fillStyle=col;c.textAlign=flip&&align!=='center'?(align==='left'?'right':'left'):align;c.textBaseline='middle';c.fillText(text,0,0);c.restore();
 };
 const plate=(x,y,w,h,bg,ink,edge=BLACK,bar='')=>{
  fill(edge,[x-w/2-.012,y-h/2-.012],[x+w/2+.012,y-h/2-.012],[x+w/2+.012,y+h/2+.012],[x-w/2-.012,y+h/2+.012]);
  fill(bg,[x-w/2,y-h/2],[x+w/2,y-h/2],[x+w/2,y+h/2],[x-w/2,y+h/2]);
  if(bar){fill(edge,[x-w/2,y+h/2-.062],[x+w/2,y+h/2-.062],[x+w/2,y+h/2],[x-w/2,y+h/2]);word(bar,x,y+h/2-.03,.026,bg);}
  word(number,x,y-(bar?.028:0),h*(bar?.52:.62),ink);
 };
 const roundel=(x,y,r,bg=WHITE,ink=BLACK,ring=BLACK)=>{disc(ring,x,y,r+.014);disc(bg,x,y,r);disc(ring,x,y,r-.012);disc(bg,x,y,r-.02);word(number,x,y,r*.98,ink,{slant:1});};
 const both=fn=>{
  for(let s=0;s<2;s++){
   c.save();c.beginPath();c.rect(0,s*256,1024,256);c.clip();c.translate(0,s*256);
   if(s){c.translate(1024,0);c.scale(-1,1);}
   flip=!!s;sy=atlasY;X=z=>(z+half)*M;Y=h=>256-h*M*sy;fn();c.restore();
  }
  flip=false;sy=1;
 };
 const top=fn=>{c.save();c.beginPath();c.rect(0,512,1024,512);c.clip();X=z=>(z+half)*M;Y=x=>768+x*M;fn(s=>x=>x*s);c.restore();};
 const tail=fn=>{c.save();c.beginPath();c.rect(0,1024,1024,256);c.clip();sy=atlasY;X=x=>512+x*M;Y=h=>1280-h*M*sy;fn();sy=1;c.restore();};
 const sides=fn=>{fn(1);fn(-1);};
 (key==='veneno-nft'?[venenoArt]:(OWN_ART[key]||ELITE_ART[key]||DESIGNER_ART[key]||EMPLOYEE_ART[key]||HUNDRED_ART[key]||ID_ART[key]||NFT_ART[key]||ART[key]||ART26[key]))[art-1]({c,fill,line,disc,word,plate,roundel,both,top,tail,sides,number,X:v=>X(v),Y:v=>Y(v),metre:M,flipped:()=>flip,scaleY:()=>sy});
 return canvas;
}

const GREEN='#0a7a43',RED='#c3101a';
const ART={
 f40:[
  // 意式耐力: a white sash with a tricolour edge climbs from the front wheel to the tail and crosses the deck.
  ({fill,line,word,roundel,both,top,tail,sides})=>{
   both(()=>{
    const band=(col,a,b)=>fill(col,[-1.02,.12+a],[-.55,.12+a,.35,.36+a,.95,.64+a],[1.30,.80+a,1.7,.86+a,2.4,.88+a],[2.4,.88+b],[1.7,.86+b,1.30,.80+b,.95,.64+b],[.35,.36+b,-.55,.12+b,-1.02,.12+b]);
    band(WHITE,-.02,.20);band(GREEN,.205,.245);band(RED,-.075,-.028);band('#7d060b',-.13,-.08);
    roundel(-.18,.585,.155);
    word('CORSA',.44,.275,.085,WHITE,{slant:1});
    word('PETRAXA',-.66,.565,.038,WHITE);word('AEROVANCE',-.66,.515,.024,'#ffd9d2');
    line(WHITE,.006,[-1.9,.36],[-1.62,.375]);
   });
   top(()=>{
    fill(WHITE,[-2.4,-.10],[2.4,-.10],[2.4,.10],[-2.4,.10]);
    fill(GREEN,[-2.4,-.155],[2.4,-.155],[2.4,-.108],[-2.4,-.108]);fill(RED,[-2.4,.108],[2.4,.108],[2.4,.155],[-2.4,.155]);
    fill('#7d060b',[-2.4,.155],[2.4,.155],[2.4,.175],[-2.4,.175]);
    roundel(-1.36,0,.24);
    sides(s=>{fill(WHITE,[1.25,s*.98],[1.9,s*.98],[2.2,s*.62],[1.62,s*.62]);});
   });
   tail(()=>{word('CORSA',-.36,.36,.075,WHITE,{slant:1});word('40',.40,.36,.10,WHITE,{slant:1});fill(WHITE,[-.10,.0],[.10,.0],[.10,.44],[-.10,.44]);fill(GREEN,[-.155,.0],[-.108,.0],[-.108,.44],[-.155,.44]);fill(RED,[.108,.0],[.155,.0],[.155,.44],[.108,.44]);});
  },
  // 午夜蓝箭: nested arrowheads in white and signal orange point down the road.
  ({fill,line,word,roundel,both,top,tail,sides})=>{
   const O='#ff6a13';
   both(()=>{
    const arrow=(col,z,w)=>fill(col,[z,.49],[z+.62,.92],[z+.62+w,.92],[z+w,.49],[z+.62+w,.06],[z+.62,.06]);
    fill(WHITE,[.62,.49],[1.24,.92],[2.4,.92],[2.4,.06],[1.24,.06]);
    arrow(O,.36,.17);arrow(WHITE,.12,.12);arrow(O,-.04,.07);
    fill(O,[-2.4,.405],[-.10,.455],[-.10,.525],[-2.4,.475]);line(WHITE,.008,[-2.4,.392],[-.12,.442]);
    word('HELIOR',1.80,.775,.05,'#12296b',{slant:1});word('SILIQA',1.80,.715,.026,O);
    roundel(-.42,.60,.15,WHITE,'#12296b','#12296b');
    word('VELTRIX',-.46,.30,.055,WHITE,{slant:1});
   });
   top(()=>{
    sides(s=>{fill(WHITE,[-2.2,0],[-1.05,s*.62],[-.86,s*.62],[-1.86,0]);fill(O,[-1.80,0],[-.80,s*.62],[-.70,s*.62],[-1.64,0]);fill(WHITE,[1.24,s*1.2],[1.24,s*.80],[1.78,s*.55],[2.4,s*.55],[2.4,s*1.2]);fill(O,[1.02,s*1.2],[1.02,s*.86],[1.74,s*.50],[2.4,s*.50],[2.4,s*.55],[1.78,s*.55],[1.18,s*.85],[1.18,s*1.2]);});
   });
   tail(()=>{fill(WHITE,[-1,.0],[1,.0],[1,.45],[-1,.45]);fill(O,[-1,.40],[1,.40],[1,.45],[-1,.45]);word('40',.50,.345,.08,'#12296b',{slant:1});word('HELIOR',-.46,.345,.05,'#12296b',{slant:1});});
  },
 ],
 quattro:[
  // 雪山拉力: stepped slabs in three colours lean into the wind and run over the shoulders onto the deck.
  ({fill,line,word,plate,both,top,tail,sides})=>{
   const G='#8b9096',R='#d3201c';
   both(()=>{
    const slab=(col,z,w)=>fill(col,[z,.0],[z+w,.0],[z+w+.86,1.2],[z+.86,1.2]);
    slab(R,.62,.62);slab(G,.44,.13);slab(BLACK,.18,.21);slab(R,.06,.07);
    fill(BLACK,[1.02,.0],[2.4,.0],[2.4,.30],[1.235,.30]);
    fill(R,[-2.4,.52],[-1.58,.52],[-1.30,.90],[-2.4,.90]);fill(G,[-1.55,.52],[-1.47,.52],[-1.19,.90],[-1.27,.90]);fill(BLACK,[-1.44,.52],[-1.30,.52],[-1.02,.90],[-1.16,.90]);
    line(BLACK,.012,[-1.6,.235],[.30,.235]);line(R,.007,[-1.6,.215],[.28,.215]);
    plate(-.38,.625,.44,.40,WHITE,BLACK,BLACK,'BERG 1980');
    word('ALPEN',1.42,.80,.062,WHITE,{slant:1});
    word('PAYLUME',-.38,.345,.036,BLACK);
   });
   top(()=>{sides(s=>{
    fill(R,[1.12,s*1.2],[1.74,s*1.2],[2.1,s*.30],[1.48,s*.30]);fill(G,[.94,s*1.2],[1.07,s*1.2],[1.43,s*.30],[1.30,s*.30]);fill(BLACK,[.68,s*1.2],[.89,s*1.2],[1.25,s*.30],[1.04,s*.30]);
    fill(R,[-2.4,s*1.2],[-1.37,s*1.2],[-1.02,s*.36],[-1.42,s*.36],[-2.4,s*.62]);fill(G,[-1.29,s*1.2],[-1.21,s*1.2],[-.86,s*.36],[-.94,s*.36]);fill(BLACK,[-1.18,s*1.2],[-1.04,s*1.2],[-.69,s*.36],[-.83,s*.36]);
   });
   word('ALPEN',-1.55,0,.16,BLACK,{slant:1,turn:-Math.PI/2});word('80',.30,0,.42,BLACK,{turn:-Math.PI/2});});
   tail(()=>{fill(R,[-.9,.52],[-.34,.52],[-.22,.66],[-.9,.66]);fill(G,[-.30,.52],[-.24,.52],[-.12,.66],[-.18,.66]);fill(BLACK,[-.20,.52],[-.10,.52],[.02,.66],[-.08,.66]);word('ALPEN',.42,.595,.078,BLACK,{slant:1});});
  },
  // 林道夜赛: forest green, a stepped yellow and white belt, a yellow bonnet against the dazzle.
  ({fill,line,word,plate,both,top,tail,sides})=>{
   const Yl='#ffcf14',DG='#0a2c20';
   both(()=>{
    fill(Yl,[-2.4,.50],[.15,.50],[.40,.74],[2.4,.74],[2.4,.90],[.30,.90],[.03,.64],[-2.4,.64]);
    fill(WHITE,[-2.4,.455],[.18,.455],[.43,.695],[2.4,.695],[2.4,.725],[.40,.725],[.16,.485],[-2.4,.485]);
    for(let i=0;i<5;i++)fill(i%2?WHITE:Yl,[.62+i*.17,.17],[.70+i*.17,.17],[.90+i*.17,.44],[.82+i*.17,.44]);
    plate(-.42,.60,.46,.38,Yl,BLACK,BLACK,'NACHT');
    word('SCHNEE',1.0,.82,.075,DG,{slant:1});word('ALTIMERE',-1.83,.57,.034,DG,{slant:1});
    line(Yl,.008,[-1.55,.20],[.60,.20]);
   });
   top(()=>{
    fill(BLACK,[-1.95,-.62],[-.98,-.62],[-.98,.62],[-1.95,.62]);
    sides(s=>{fill(Yl,[-2.4,s*.62],[-.75,s*.62],[-.75,s*1.2],[-2.4,s*1.2]);fill(WHITE,[-2.4,s*.585],[-.75,s*.585],[-.75,s*.61],[-2.4,s*.61]);fill(Yl,[-.6,s*.30],[1.4,s*.30],[1.4,s*.44],[-.6,s*.44]);});
    word('80',.35,0,.34,WHITE,{turn:-Math.PI/2});
   });
   tail(()=>{fill(Yl,[-1,.52],[1,.52],[1,.635],[-1,.635]);word('SCHNEE',-.40,.578,.07,DG,{slant:1});word('80',.52,.578,.085,DG,{slant:1});});
  },
 ],
 '22b':[
  // 山道拉力: contour lines of a mountain pass rise towards the tail over a solid yellow ridge.
  ({c,fill,line,word,plate,both,top,tail,sides})=>{
   const Yl='#ffd21a',ridge=(z,k)=>.10+.60*Math.max(0,(z+1.15)/3.55)**1.25+.035*Math.sin(z*5.1+k*.35)*(1+.12*k)+.022*Math.sin(z*11.3-k*.8);
   both(()=>{
    const crest=k=>Array.from({length:61},(_,i)=>{const z=-1.2+3.6*i/60;return [z,ridge(z,k)+k*(.030+.010*k*.35)];});
    fill(Yl,...crest(0),[2.4,0],[-1.2,0]);
    for(let k=1;k<=8;k++)line(k%4===0?WHITE:Yl,k%4===0?.010:.0065,...crest(k));
    plate(-.33,.62,.42,.38,WHITE,BLACK,'#0a1f57','MOUNTAIN');
    word('STAGE',.62,.185,.052,'#0a2a78',{slant:1});word('VELTRIX',-.33,.335,.038,WHITE,{slant:1});
   });
   top(()=>{
    sides(s=>{for(let k=0;k<7;k++)line(k%4===0?WHITE:Yl,k%4===0?.012:.008,...Array.from({length:41},(_,i)=>{const z=-2.3+1.5*i/40;return [z,s*(.34+.055*k+.10*Math.sin(z*2.1+.4+k*.22)+.02*Math.sin(z*9+k))];}));});
    word('22',.30,0,.40,WHITE,{turn:-Math.PI/2});
    sides(s=>fill(Yl,[1.35,s*1.2],[2.4,s*1.2],[2.4,s*.78],[1.70,s*.78]));
   });
   tail(()=>{word('STAGE',0,.80,.075,Yl,{slant:1});fill(Yl,[-1,.12],[1,.12],[1,.28],[-1,.28]);word('22',.55,.40,.10,WHITE,{slant:1});});
  },
  // 橘宝号: the runner's ginger cat rides along: tabby stripes for a tail, a face on the door, paws behind.
  ({c,fill,line,disc,word,plate,both,top,tail,sides})=>{
   const O='#ff8419',D='#d85f06',P='#ff9fa6',INK='#3a2012';
   const face=(x,y,r,turn=0)=>{
    const rot=(a,b)=>[x+r*(a*Math.cos(turn)-b*Math.sin(turn)),y+r*(a*Math.sin(turn)+b*Math.cos(turn))];
    const tri=(col,...p)=>fill(col,...p.map(q=>rot(...q)));
    sides(s=>{tri(INK,[s*.97,.24],[s*.815,1.30],[s*.12,.84]);tri(O,[s*.93,.28],[s*.80,1.22],[s*.18,.82]);tri(P,[s*.80,.48],[s*.735,1.0],[s*.38,.78]);});
    disc(INK,...rot(0,0),r*1.03);disc(O,...rot(0,0),r);
    sides(s=>disc(WHITE,...rot(s*.27,-.40),r*.36));disc(WHITE,...rot(0,-.55),r*.32);
    tri(D,[-.07,.98],[.07,.98],[.045,.52],[-.045,.52]);sides(s=>tri(D,[s*.22,.95],[s*.35,.90],[s*.23,.55],[s*.17,.58]));
    sides(s=>{disc(INK,...rot(s*.40,.02),r*.17);disc('#ffffff',...rot(s*.40+.05,.09),r*.06);line(INK,r*.035,rot(s*.62,-.30),rot(s*1.10,-.22));line(INK,r*.035,rot(s*.62,-.42),rot(s*1.08,-.48));tri(D,[s*.98,.12],[s*.70,.16],[s*.99,.02]);});
    tri(P,[-.10,-.18],[.10,-.18],[0,-.30]);
    line(INK,r*.045,rot(-.20,-.42),rot(-.09,-.50),rot(0,-.42),rot(.09,-.50),rot(.20,-.42));
   };
   const paw=(x,y,r,col)=>{disc(col,x,y,r);for(const [a,b] of [[-.95,.75],[-.35,1.25],[.35,1.25],[.95,.75]])disc(col,x+a*r,y+b*r,r*.40);};
   both(()=>{
    fill(O,[.62,.0],[.58,.34,.86,.62,1.02,1.2],[2.4,1.2],[2.4,.0]);
    for(let i=0;i<5;i++){const z=1.02+i*.27;fill(D,[z,1.2],[z+.02,.92,z+.05,.80,z+.085,.66],[z+.12,.80,z+.13,.94,z+.12,1.2]);}
    fill(WHITE,[.62,.0],[.62,.10,.68,.17,.80,.215],[1.3,.27],[2.4,.27],[2.4,.0]);
    face(-.30,.575,.215);
    paw(.36,.44,.040,O);paw(.52,.62,.034,P);paw(.30,.72,.030,O);
    word('CHASE',.12,.245,.058,O,{slant:1});
    fill(O,[-2.4,.0],[-1.55,.0],[-1.42,.12],[-1.35,.21],[-2.4,.21]);
    word('NYAN GP',1.87,.44,.036,WHITE,{slant:1});
   });
   top(()=>{
    c.save();face(-1.42,0,.34,Math.PI/2);c.restore();
    sides(s=>{fill(O,[1.02,s*1.2],[2.4,s*1.2],[2.4,s*.0],[1.62,s*.0],[1.40,s*.30,1.18,s*.55,1.02,s*1.2]);for(let i=0;i<4;i++)fill(D,[1.30+i*.27,s*1.2],[1.33+i*.27,s*.72],[1.40+i*.27,s*1.2]);});
    word('22',.35,0,.34,O,{turn:-Math.PI/2});
   });
   tail(()=>{fill(O,[-1,.62],[1,.62],[1,1.2],[-1,1.2]);for(let i=0;i<5;i++)fill(D,[-.29+i*.13,.95],[-.23+i*.13,.95],[-.26+i*.13,.80]);paw(.56,.40,.045,O);word('22',.0,.725,.09,WHITE);});
  },
  // 电镀枪灰粉线: one line of deep pink along the sill between the wheels, an outlined word at its front end.
  ({fill,line,word,both,tail})=>{
   const P='#ff3a68';
   both(()=>{fill(P,[-.545,.262],[.860,.268],[.860,.322],[-.520,.316]);word('CHASE',-.685,.290,.066,P,{slant:1});});
   tail(()=>word('CHASE',-.300,.690,.052,P,{slant:1}));
  },
 ],
 amg:[
  // 黑橙冲刺: a black wedge breaks up into flying shards towards the nose.
  ({fill,line,word,plate,both,top,tail,sides})=>{
   const O='#ff6414';
   both(()=>{
    fill(BLACK,[-.55,.0],[.55,.55],[1.35,.90],[1.9,1.2],[2.4,1.2],[2.4,.0]);
    for(let r=0;r<9;r++)for(let k=0;k<13;k++){
     const z=-1.72+k*.155+r*.115,h=.17+r*.082,d=(h-(.27*(z+.55)+.0))/.55-.06;if(d<.02||d>.8||h<.5*(z+.55))continue;
     const q=.066*(1-d)**1.25;if(q<.008)continue;
     fill(BLACK,[z-q*1.7,h-q*.62],[z+q*.7,h-q*.62],[z+q*1.7,h+q*.62],[z-q*.7,h+q*.62]);
    }
    line(WHITE,.016,[-.62,.0],[.53,.575],[1.33,.925],[1.86,1.2]);line(O,.010,[-.40,.0],[.60,.50],[1.40,.845],[2.05,1.2]);
    word('63',.36,.32,.21,WHITE,{slant:1});word('BLACK SPRINT',-.28,.83,.036,BLACK,{slant:1});
   });
   top(()=>{
    fill(BLACK,[-2.4,-.085],[2.4,-.085],[2.4,.085],[-2.4,.085]);
    sides(s=>{line(WHITE,.012,[-2.4,s*.112],[2.4,s*.112]);fill(BLACK,[1.55,s*1.2],[2.4,s*1.2],[2.4,s*.60],[2.1,s*.60]);line(WHITE,.016,[1.50,s*1.2],[2.06,s*.60]);});
    word('63',-1.93,0,.12,WHITE,{slant:1,turn:-Math.PI/2});
   });
   tail(()=>{sides(s=>fill(BLACK,[s*.95,.60],[s*.50,.60],[s*.60,.70],[s*.95,.70]));});
  },
  // 北环夜行: the made-up forest circuit drawn in acid green down the flanks of a satin black car.
  ({c,fill,line,word,plate,both,top,tail,sides})=>{
   const L='#b7f52a';
   const lap=(ox,oy,s)=>[[0,0],[.10,.06,.20,-.02,.31,.03],[.40,.07,.42,.20,.55,.19],[.66,.18,.62,.05,.76,.04],[.92,.03,.92,.22,1.06,.24],[1.20,.26,1.22,.10,1.36,.13],[1.52,.17,1.44,.36,1.62,.38],[1.78,.39,1.80,.22,1.98,.24]].map(p=>p.map((v,i)=>i%2?oy+v*s:ox+v*s));
   both(()=>{
    for(let k=5;k>=0;k--)line(k?['','#90c31c','#6d9517','#4b6712','#33450f','#22300d'][k]:L,k?.006:.020,...lap(-.95-.05*k,.30+.036*k,1.62));
    fill(L,[-2.4,.0],[2.4,.0],[2.4,.155],[-2.4,.155]);
    word('63',-.22,.665,.20,L,{slant:1});
    word('NORDWALD',.38,.245,.040,L,{slant:1});word('20.8 KM',.38,.19,.024,'#8f9a80');
   });
   top(()=>{
    sides(s=>{fill(L,[-2.4,s*.155],[2.4,s*.155],[2.4,s*.175],[-2.4,s*.175]);fill(L,[-2.4,s*1.2],[-1.75,s*1.2],[-1.95,s*.70],[-2.4,s*.50]);});
    word('63',-1.95,0,.13,L,{slant:1,turn:-Math.PI/2});
   });
   tail(()=>{fill(L,[-.95,.632],[.95,.632],[.95,.655],[-.95,.655]);word('NORDWALD',0,.70,.045,L,{slant:1});});
  },
 ],
 rwb:[
  // 青金: gold pinstripes and a gold script along the skirt, over teal plating.
  ({fill,line,word,both,top,tail,sides})=>{
   const G='#d9ab4e';
   both(()=>{
    word('KATZENWELT',.02,.205,.082,G,{slant:1});
    line(G,.008,[-.62,.125],[.66,.125]);line(G,.004,[-.62,.108],[.66,.108]);
    word('930',1.12,.745,.050,G,{slant:1});
   });
   top(()=>sides(s=>{line(G,.012,[-1.82,s*.150],[-.62,s*.150]);line(G,.005,[-1.82,s*.172],[-.62,s*.172]);}));
   tail(()=>{word('KATZENWELT',0,.835,.080,G,{slant:1});line(G,.006,[-.42,.765],[.42,.765]);});
  },
  // 白带: one broad white band with fine lines beside it, up the bonnet and over the tail.
  ({fill,line,word,both,top,tail,sides})=>{
   const W='#f7f3ea';
   both(()=>{word('930',1.12,.745,.050,W,{slant:1});});
   top(()=>{fill(W,[-1.82,-.088],[-.60,-.088],[-.60,.088],[-1.82,.088]);sides(s=>line(W,.007,[-1.82,s*.108],[-.60,s*.108]));});
   tail(()=>{word('KATZENWELT',0,.835,.080,W,{slant:1});});
  },
 ],
 r34:[
  // 夜行金橘: midnight purple with a tangerine wedge that climbs from the sill to the boot, cut by an ink line.
  ({fill,line,word,roundel,both,top,tail,sides})=>{
   const O='#ff6d12',I='#14181f';
   both(()=>{
    fill(I,[-1.10,.18],[-.20,.18],[1.15,.62],[2.4,.78],[2.4,.95],[1.05,.80],[-.42,.33],[-1.10,.255]);
    fill(O,[-.55,.18],[.42,.18],[1.32,.50],[2.4,.64],[2.4,.755],[1.18,.60],[-.05,.205]);
    line(WHITE,.007,[-1.10,.272],[-.43,.348],[1.04,.822],[2.4,.972]);
    roundel(-.12,.625,.135);
    word('MIKAN',.44,.365,.095,WHITE,{slant:1});word('NIGHT RUN',-.62,.225,.034,WHITE,{slant:1});
   });
   top(()=>{sides(s=>{fill(O,[.70,s*.62],[2.4,s*.36],[2.4,s*.50],[.92,s*.78]);line(I,.012,[.70,s*.59],[2.4,s*.33]);});fill(I,[-.55,-.20],[1.0,-.20],[1.0,.20],[-.55,.20]);fill(O,[-.55,-.15],[1.0,-.15],[1.0,.15],[-.55,.15]);});
   tail(()=>{word('MIKAN',0,.755,.085,O,{slant:1});line(O,.008,[-.30,.70],[.30,.70]);});
  },
 ],
 gasser:[
  // 粉白双拼: white deck and rear quarters down to the trim that sweeps to the tail.
  ({fill,line,both,top,tail,sides})=>{
   const W='#f2efe8',S='#b9bec4';
   both(()=>{
    fill(W,[.84,1.16],[.78,1.02],[.655,.775],[1.05,.764],[1.55,.750],[2.08,.728],[2.52,.712],[2.56,.44],[2.4,.44],[2.4,1.16]);
    line(S,.018,[.84,1.16],[.78,1.02],[.655,.775],[.33,.768]);line(S,.018,[.655,.775],[1.55,.750],[2.40,.716]);
   });
   top(()=>{fill(W,[.66,-1],[2.4,-1],[2.4,1],[.66,1]);});
   tail(()=>{fill(W,[-1.1,.46],[1.1,.46],[1.1,1.1],[-1.1,1.1]);});
  },
  // 墨夜火焰: hot-rod flames licking back from the wing tips, orange over a yellow heart.
  ({fill,both,word,tail})=>{
   const flame=(col,g)=>fill(col,[-2.4,1.06-g],[-2.0,1.09-g,-1.5,1.09-g,-1.05,1.04-g],[-.75,1.0-g*.6,-.45,1.02-g*.4,-.10,1.055],[-.48,.985,-.80,.965+g*.3,-.92,.925+g*.4],
     [-1.02,.90+g*.2,-.86,.86-g*.1,-.60,.865-g*.2],[-.25,.87-g*.2,.10,.905,.62,.955],[.16,.835,-.22,.79+g*.4,-.52,.775+g*.5],[-.72,.765+g*.4,-.66,.715,-.42,.705-g*.2],[-.10,.69,.05,.70,.34,.725],
     [.0,.63,-.30,.585+g*.4,-.62,.58+g*.5],[-.86,.58+g*.3,-1.2,.72+g*.2,-1.55,.80+g],[-1.9,.84+g,-2.2,.80+g,-2.4,.78+g]);
   both(()=>{
    flame('#d8300a',-.010);flame('#ff7d10',.008);flame('#ffc92e',.034);word('MIKAN SPEED',.60,.60,.060,'#ffc21a',{slant:1});});
   tail(()=>{word('MIKAN SPEED',0,.845,.060,'#ffc21a',{slant:1});});
  },
 ], d510:[
  // 18 号战车: a white bonnet and roof, a white sash along the doors with the number board, orange pinline.
  ({fill,line,word,roundel,both,top,tail})=>{
   const O='#ff7a14';
   both(()=>{
    fill(WHITE,[-2.4,.33],[2.4,.33],[2.4,.565],[-2.4,.565]);
    line(O,.022,[-2.4,.592],[2.4,.592]);line(O,.010,[-2.4,.306],[2.4,.306]);
    roundel(-.10,.520,.180,WHITE,BLACK,BLACK);
    word('MIKAN',.44,.445,.085,'#4a1596',{slant:1});word('KATZENWELT',-.55,.445,.036,'#4a1596',{slant:1});
   });
   top(()=>{fill(WHITE,[-2.4,-.30],[2.4,-.30],[2.4,.30],[-2.4,.30]);for(const s of [-1,1])line(O,.018,[-2.4,s*.330],[2.4,s*.330]);word('18',-1.05,0,.34,BLACK,{turn:-Math.PI/2});});
   tail(()=>{word('MIKAN',0,.755,.050,WHITE,{slant:1});});
  },
  // 三色耐力: red over the shoulders and a blue wedge along the sill of a bright silver car.
  ({fill,line,word,roundel,both,top,tail})=>{
   const R='#cf1b24',B='#143a8c';
   both(()=>{
    fill(R,[-2.4,.640],[-.95,.640],[.10,.700],[2.4,.700],[2.4,1.0],[-2.4,1.0]);
    fill(B,[-2.4,.0],[2.4,.0],[2.4,.470],[1.10,.400],[-.60,.300],[-2.4,.300]);
    line(WHITE,.014,[-2.4,.316],[-.60,.316],[1.10,.416],[2.4,.486]);
    roundel(.02,.520,.165,WHITE,BLACK,B);word('CHASE',-.60,.500,.070,B,{slant:1});
   });
   top(()=>{for(const s of [-1,1])fill(R,[-2.4,s*.34],[-.9,s*.46],[2.4,s*.46],[2.4,s*1.0],[-2.4,s*1.0]);fill(B,[-2.4,-.10],[2.4,-.10],[2.4,.10],[-2.4,.10]);word('18',-1.05,0,.30,WHITE,{turn:-Math.PI/2});});
   tail(()=>{word('CHASE',0,.755,.050,B,{slant:1});});
  },
 ],
 countach:[
  // 黑金楔形: gold keylines that follow the wedge, a gold blade along the skirt.
  ({fill,line,word,both,top,tail,sides})=>{
   const G='#d9ab4e';
   both(()=>{
    line(G,.009,[-2.4,.385],[-1.2,.470],[.2,.545],[2.4,.655]);line(G,.004,[-2.4,.365],[-1.2,.450],[.2,.525],[2.4,.635]);
    fill(G,[-.80,.170],[.85,.170],[.80,.212],[-.70,.212]);word('LP 82',-.42,.330,.060,G,{slant:1});
   });
   top(()=>sides(s=>{line(G,.010,[-2.1,s*.22],[-1.05,s*.40]);line(G,.005,[-2.1,s*.25],[-1.05,s*.43]);line(G,.010,[1.10,s*.60],[1.95,s*.62]);}));
   tail(()=>{line(G,.008,[-.80,.785],[.80,.785]);});
  },
  // 赤色夜航: a black lower half torn into speed lines, white number on the nose.
  ({fill,line,word,both,top,tail,sides})=>{
   both(()=>{
    fill(BLACK,[-2.4,.0],[2.4,.0],[2.4,.560],[.95,.455],[-.4,.385],[-2.4,.300]);
    for(let k=0;k<3;k++)line(k===1?WHITE:BLACK,.010-.002*k,[-1.9+k*.12,.335+k*.026],[-.4,.410+k*.026],[.95,.482+k*.028],[2.4,.590+k*.030]);
    word('AEROVANCE',-.30,.300,.046,WHITE,{slant:1});
   });
   top(()=>{fill(BLACK,[-2.4,-.16],[-1.0,-.30],[-1.0,.30],[-2.4,.16]);sides(s=>line(WHITE,.010,[-2.4,s*.19],[-1.0,s*.335]));word('82',-1.42,0,.24,WHITE,{turn:-Math.PI/2});});
   tail(()=>{word('AEROVANCE',0,.780,.036,WHITE,{slant:1});});
  },
 ],
 sl300:[
  // 银箭 54: silver with one dark red band over the car and plain race numbers.
  ({fill,line,word,roundel,both,top,tail,sides})=>{
   const R='#8c0a16';
   both(()=>{roundel(.14,.690,.105,WHITE,BLACK,R);line(R,.010,[-1.0,.340],[1.0,.340]);});
   top(()=>{fill(R,[-2.4,-.15],[2.4,-.15],[2.4,.15],[-2.4,.15]);sides(s=>line(R,.012,[-2.4,s*.185],[2.4,s*.185]));word('54',-1.10,0,.22,WHITE,{turn:-Math.PI/2});});
  },
  // 千里公路: a thousand-mile road car: cream numbers painted by hand on the doors, bonnet and tail.
  ({fill,line,word,both,top,tail,sides})=>{
   const W='#f6eedb',R='#cf1b24';
   both(()=>{word('54',.14,.690,.200,W);line(W,.014,[-1.05,.330],[1.05,.330]);line(R,.007,[-1.05,.305],[1.05,.305]);});
   top(()=>{word('54',-1.05,.0,.30,W,{turn:-Math.PI/2});sides(s=>{line(W,.030,[-2.0,s*.40],[-.62,s*.46]);line(R,.010,[-2.0,s*.43],[-.62,s*.49]);});});
  },
 ],
 dragbus:[
  // 糖果条纹: upright pink and white candy stripes along the lower body, a script over them.
  ({fill,line,word,both})=>{
   const W='#fff4f9';
   both(()=>{
    for(let z=-2.4;z<2.4;z+=.150)fill(W,[z,.0],[z+.072,.0],[z+.072,.500],[z,.500]);
    fill(W,[-2.4,.500],[2.4,.500],[2.4,.545],[-2.4,.545]);
    word('CANDY PAWS',.16,.745,.150,W,{slant:1});line(W,.010,[-.62,.640],[.94,.640]);
   });
  },
  // 鱼干外送: the delivery bus of the runner's cat, with a dried fish along each side.
  ({fill,line,disc,word,both})=>{
   const Y='#ffc21a',W='#fdf6e6',N='#122c6c';
   both(()=>{
    fill(Y,[-2.4,.0],[2.4,.0],[2.4,.460],[-2.4,.400]);line(W,.014,[-2.4,.425],[2.4,.485]);
    // the fish: body, tail fin, ribs, eye
    fill(W,[-.66,.790],[-.50,.905,-.10,.905,.26,.800],[.44,.900],[.40,.790],[.44,.680],[.26,.780],[-.10,.675,-.50,.675,-.66,.790]);
    for(let i=0;i<4;i++)line(N,.012,[-.28+i*.125,.850-i*.010],[-.24+i*.125,.790],[-.28+i*.125,.730+i*.010]);
    disc(N,-.520,.815,.020);
    word('小鱼干',.86,.800,.130,Y);word('24H EXPRESS',.10,.560,.060,W,{slant:1});
   });
  },
 ],
 s2000:[
  // NFT 女武神: magenta, violet and white over the pink, as on the casting.
  tools=>valkyrie(tools,{ink:'#6c238e',deep:'#a044a2',mid:'#d756b6',pale:'#ffbbdf',light:'#fffafd',skin:'#ff729d',shade:'#ce307b',fade:'#d756b600'}),
  // 夜樱女武神: the same drawing by night, in rose and lilac over deep violet.
  tools=>valkyrie(tools,{ink:'#1c0630',deep:'#8a1c74',mid:'#e0489f',pale:'#ffc4de',light:'#ffe6f1',skin:'#a855c9',shade:'#7d36a6',fade:'#e0489f00'}),
 ],
};
