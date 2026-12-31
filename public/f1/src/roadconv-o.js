// Convention cars, set o: the Chevrolets of 1955 to 1957, their estate and the Heavy Chevy, in the paint of the shows. Artwork and trim from
// photographs of each car: every flame is traced from its own side view (points in the picture, carried over to the car by `photo`).
// Emblems are drawn for this game, lettering is in plain type; no scans, no third-party meshes, no marks.
import {studio} from './roadconv-kit.js?v=2';
import {STRIDE} from './mesh.js?v=5';
import {trifive} from './roadrlc-tri.js?v=5';
import {recoat,sift,alike} from './road100-fine.js?v=1';
import {bare,rims,wall,glazed,crest,reveal,lettered,inside} from './roadhouse.js?v=1';
import {clubTools} from './roadclub.js?v=5';
const mix=(a,b,t)=>a+(b-a)*t,range=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n));
const several=(...fs)=>(...a)=>{for(const f of fs)f(...a);};

// ==== bodies ====
// A car drawn anew in place of its base's own drawing: pack and car give the shell, the parts and the lid; cut: which of its parts the casting
// does not have; after: what comes on top; closed: the lid does not open.
const rebuilt=(pack,car,{shape,wheel,cut,after,closed,...rest})=>{const S=pack.shapes[car];return {
 ...rest,shape:{rake:0,...S,...shape,cabin:{paint:undefined,plated:undefined,roofHole:undefined,...S.cabin,...shape?.cabin}},wheel:{...bare,...pack.wheels[car],...wheel},drop:()=>true,open:false,
 after:(ctx,kit,tools,first)=>{const t=ctx.g.i.length;pack.features(kit)[car](ctx);if(cut)sift(ctx,t,(p,c)=>cut(p,c,kit));after?.(ctx,kit,tools,first);},
 ...(closed?{}:{opens:(kit,api)=>pack.openers(kit,api)[car]}),
};};
const none=['#17181b','#1f2023'];
// (chrome in the mesh, as it comes from the kit)
const plated=(kit,m)=>alike(m,kit.CHROME);
// Everything plated round the side glass, or on the corners of the tail, in the colour of the body: these castings have no bright work there.
const frameless=(c,lo=1.10)=>(ctx,kit,t,first)=>recoat(ctx,first,([x,y,d],q,m)=>plated(kit,m)&&y>lo&&x>.40&&d>1.40,c?kit.lin(c):ctx.paint,ctx.PAINT);
const podless=(ctx,kit,t,first)=>recoat(ctx,first,([x,y,d],q,m)=>plated(kit,m)&&d>4.6&&x>.64&&y>.865,ctx.paint,ctx.PAINT);
// The inner sides of the fins take none of the print of the flank (the figure in their material tells the shader so).
const cleanFins=({g,G,PAINT})=>{const v=g.v;for(let o=0;o<v.length;o+=STRIDE)if(v[o+9]===PAINT[0]&&v[o+11]===PAINT[2]&&v[o+12]>1.005&&v[o+2]-G.z0>3.75&&Math.abs(v[o])>.55&&Math.abs(v[o])<.86)v[o+11]=.065;};
// The glass of the lamps in a plain colour.
const lamps=c=>(ctx,kit,t,first)=>recoat(ctx,first,([x,y,d],q,m)=>d<.30&&x>.62&&y>.70&&alike(m,kit.LENS),kit.lin(c),kit.C(.18,.05,.8));
const noMirror=p=>p.every(([x,y,d])=>x>.83&&y>.93&&d>1.2&&d<2.2),noPipes=p=>p.every(([x,y,d])=>x>.40&&x<.70&&y<.40&&d>3.9);
const plain=p=>noMirror(p)||noPipes(p);
// The gate of the older estates is smooth: no strips, no plate.
const smoothGate=p=>plain(p)||p.every(([x,y,d])=>x<.475&&y>.66&&y<1.005&&d>4.80);
// A plated pipe along each sill, its end ahead turned in under the wing.
const sidePipe=(d0,d1,y=.36,r=.036,x=.905)=>(ctx,kit)=>{const {steel,CHROME}=kit,{twin,close,hi}=ctx,{rod}=clubTools(kit).shop(ctx);twin(()=>rod([[x-.16,y+.06,d0-.10],[x-.05,y+.02,d0-.03],[x,y,d0+.06],[x,y,d1-.10],[x-.02,y-.01,d1],[x-.08,y-.05,d1+.06]],r,steel,CHROME,close?12:hi?8:5));};

// The hardtop of 1957 as the casting of 1977 has it: a deep flank on big wheels, a low roof.
const LOW=[[1.560,1.066],[1.640,1.185],[1.720,1.290],[1.800,1.366],[1.920,1.412],[2.120,1.434],[2.500,1.448],[2.850,1.446],[3.080,1.432],[3.230,1.398],[3.350,1.318],[3.450,1.205],[3.550,1.075]],CAB={b:1.830,c:3.200,d:3.610,quarter:3.300};
const own57=trifive('own57',{year:57,up:.115,tall:1.22,rake:-.020,r:[.465,.525],top:LOW,wheel:{},trimming:none,plain:true});
const big57=trifive('big57',{year:57,up:.115,tall:1.22,rake:-.020,r:[.470,.532],top:LOW,wheel:{},trimming:none,plain:true});
// The plain sedan of the same year: a post behind the door, a level spear with a slash that leans back, plated tips on the fins.
const spear=(t,{Y,D,trim,chrome,sheet})=>{trim([[2.44,.700],[2.62,.702],[3.30,.708],[4.00,.722],[4.93,.742]].map(([d,y])=>[D(d),Y(y)]),.0150,chrome);trim([[2.790,.712],[2.870,.800],[2.985,.945]].map(([d,y])=>[D(d),Y(y)]),.0150,chrome);sheet(D(4.62),D(4.965),()=>Y(1.004),()=>Y(1.060),chrome,.007);};
const own150=trifive('own150',{year:57,length:5,front:.75,plain:true,sedan:true,up:.030,r:[.402,.402],wheel:{},trim:spear});
// The Bel Air of 1955 in the car's own measure: a spear on the door that runs past the slash, another along the front wing.
const spear55=(t,{Y,trim,silver})=>{trim([[2.02,.700],[2.12,.704],[2.50,.700],[3.10,.708],[3.90,.728],[4.72,.750]].map(([d,y])=>[d,Y(y)]),.0140,silver);trim([[2.68,.712],[2.70,.820],[2.74,.985]].map(([d,y])=>[d,Y(y)]),.0300,silver);t.handle(2.38,Y(.880));trim([[.16,.784],[.60,.790],[1.30,.796],[2.00,.794]].map(([d,y])=>[d,Y(y)]),.0110,silver);};
const own55=trifive('own55',{year:55,front:.76,length:4.88,up:-.015,r:[.400,.418],wheel:{},trimming:none,trim:spear55});
// The hardtop of 1956: a line level to the back of the door that falls away along the hind wing, a slash from the waist.
const spear56=(t,{Y,trim,silver})=>{trim([[.13,.800],[1.0,.800],[2.0,.806],[2.9,.802],[3.45,.780],[3.95,.728],[4.45,.650],[4.88,.560]].map(([d,y])=>[d,Y(y)]),.0130,silver);trim([[2.66,.806],[2.70,.870],[2.78,.985]].map(([d,y])=>[d,Y(y)]),.0130,silver);};
const own56=trifive('own56',{year:56,up:.050,r:[.398,.415],wheel:{},trimming:['#8d8a88','#a09d9a'],trim:spear56});
// The estate: raised on wheels of two sizes, the hind ones in very deep openings; ribs across the roof, a hole in it ahead.
const estate={year:55,estate:true,front:.80,length:4.96,up:.110,hole:[.07,.31,.52],wheel:{},trimming:['#e6e2d8','#cfcabf']};
const wagon=trifive('wagon',{...estate,r:[.450,.560]}),wagon14=trifive('wagon14',{...estate,r:[.440,.510],trimming:none});
const brightPosts=(ctx,kit,t,first)=>recoat(ctx,first,([x,y,d],q,m)=>x>.55&&y>1.115&&y<1.56&&d>1.9&&d<4.5&&alike(m,ctx.PAINT),kit.steel,kit.CHROME);
const amber=(ctx,kit,t,first)=>recoat(ctx,first,([x,y,d],q,m)=>d<.2&&alike(q,[.98,.36,.02]),kit.steel,kit.CHROME);
const nomadPipes=several(sidePipe(1.36,2.20,.285,.036,.880),sidePipe(2.16,3.10,.288,.040,.876),amber);

// Injection through a hole in the bonnet: two rows of four trumpets on a finned block over a flat black plate.
const trumpets=(ctx,kit)=>{const {g,dz,bonnet,hero,close,hi,far}=ctx,{C,CHROME,METAL,steel,enamel}=kit,{rod,drum}=clubTools(kit).shop(ctx),y=bonnet(.90,0)[1],chrome=[steel,CHROME];
 const form=(x,rows,e=5)=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:far?6:hero?16:close?10:8,sub:1,c:steel,m:CHROME});
 form(0,[[.560,.30,y-.05,y+.040],[.580,.34,y-.05,y+.055],[1.230,.34,y-.05,y+.055],[1.250,.30,y-.05,y+.040]]);
 for(const s of [-1,1]){form(s*.300,[[.560,.10,y-.05,y+.030],[.575,.13,y-.05,y+.045],[1.235,.13,y-.05,y+.045],[1.250,.10,y-.05,y+.030]]);
  if(hero)for(let j=0;j<9;j++)g.box(s*.300,y+.046,dz(.62+j*.071),.200,.014,.020,...chrome);}
 for(const s of [-1,1])form(s*.105,[[.590,.13,y+.03,y+.115],[.605,.16,y+.03,y+.130],[1.205,.16,y+.03,y+.130],[1.220,.13,y+.03,y+.115]]);
 for(const s of [-1,1])for(let j=0;j<4;j++){const d=.665+j*.160;drum([s*.115,y+.13,d],'y',!close?[[.044,0],[.044,.14],[.056,.19],[.0005,.17]]:[[.044,-.02],[.044,.050],[.052,.054],[.052,.072],[.043,.078],[.042,.140],[.056,.180],[.058,.196],[.050,.196],[.040,.150],[.0005,.140]],...chrome,hero?14:close?10:6);}
 if(hi)rod([[-.02,y+.10,1.26],[.02,y+.10,1.32],[.02,y+.02,1.38]],.030,...chrome,close?10:6);};

// The Heavy Chevy: the casting stands a quarter taller on its wheels than the car it is made from.
const stretch=y=>y<.31?y+.05:.36+(y-.31)*1.24;
const stand=ctx=>{const {g,G}=ctx,v=g.v;for(let i=0;i<g.n;i++){const o=i*STRIDE,e=v[o+16],y=v[o+1],z=v[o+2];if(e>.9&&e<2.5||Math.abs(v[o])<.72&&(Math.hypot(z-G.zf,y-G.rF)<.045||Math.hypot(z-G.zr,y-G.rR)<.045))continue;
 v[o+1]=stretch(y);if(y>.31){const n=v[o+4]/1.24,l=Math.hypot(v[o+3],n,v[o+5])||1;v[o+3]/=l;v[o+4]=n/l;v[o+5]/=l;}if(e>=2.5)v[o+14]=stretch(v[o+14]);}};
const RIM=[.72,.016,.020];
// The black plate that fills the bay up to the wings; what it hides goes.
const plate=(ctx,kit)=>{const {g,bonnet,dz,close,hi}=ctx,half=d=>.590+.060*Math.min(1,Math.max(0,d-.1)),n=ctx.hero?10:close?6:hi?3:2;grid(kit,g,range(n,t=>{const d=mix(.112,1.436,t);return range(n,u=>{const x=mix(-half(d),half(d),u),p=bonnet(d,x);return [x,p[1]-.012,dz(d)];});}),kit.lin('#101114'),kit.C(.44,.05,.22));};
const grid=(kit,g,rows,c,m,back=true)=>kit.grid(g,rows,c,m,back);
const heavy=(o,...more)=>({shape:{crown:-.354,front:.83,arches:[[.400,o.a??-.095,0,1],[.460,o.b??-.112,0,1]],trimming:o.seats,roof:[[1.72,1.038],[1.84,1.140],[1.96,1.232],[2.08,1.290],[2.24,1.314],[2.50,1.326],[2.80,1.322],[3.05,1.303],[3.25,1.256],[3.44,1.186],[3.62,1.094],[3.78,1.016]],cabin:{d:3.850,quarter:3.420,...o.cabin}},wheel:{...bare,...o.wheel},
 drop:(p,c,kit)=>alike(c.slice(0,3),RIM)||p.every(([x,y,d])=>x<.66&&y<.86&&y>.30&&d>.17&&d<1.43&&(y<.80||x>.36))||noMirror(p),
 after:(ctx,...a)=>{if(!ctx.close)sift(ctx,0,p=>p.every(([x,y,d])=>y>.80&&d>1.500&&d<1.560));plate(ctx,a[0]);for(const f of more)f(ctx,...a);if(!ctx.hero)stand(ctx);},bay:stand});

// ==== artwork ====
// The points of a photograph on the car. xs: [across the picture, distance from the nose]; top, foot: a line of known height through two
// points of the picture each, [[x, y], [x, y], height].
const photo=(xs,top,foot)=>{const line=([[a,b],[c,d]],x)=>b+(d-b)*(x-a)/(c-a),D=x=>{let k=1;while(k<xs.length-1&&x>xs[k][0])k++;const [a,p]=xs[k-1],[b,q]=xs[k];return p+(q-p)*(x-a)/(b-a);};
 return s=>s.trim().split(/\s+/).map(q=>{const [x,y]=q.split(',').map(Number),t=line(top,x),f=line(foot,x);return [D(x),foot[2]+(top[2]-foot[2])*(y-f)/(t-f)];});};
const rect=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]];
const ALL=[[-.3,-1.3],[5.4,-1.3],[5.4,1.3],[-.3,1.3]],HIGH=y=>rect(-.3,y,5.4,2.4);
// A closed outline drawn from inside: nothing of its edges [[width, colour], ..] falls outside; shade: a copy under it, moved.
const inlay=(S,pts,fill,edges,shade)=>{const {c,trace,curve}=S,q=curve(pts,true);if(shade)trace(curve(pts.map(([x,y])=>[x+shade[0],y+shade[1]]),true),{fill:shade[2]});c.save();trace(q,{});c.closePath();c.clip();trace(q,{fill});for(const [w,col] of edges)trace(q,{line:col,w:w*2});c.restore();};
const strokes=(S,list,...styles)=>{for(const [w,col,dx=0,dy=0] of styles)for(const p of list)S.trace(S.curve(dx||dy?p.map(([x,y])=>[x+dx,y+dy]):p),{line:col,w});};
// Lettering of a given width; ends upright on either side of the car.
const fit=(S,text,x,y,h,w,ink,edge,ew,o={})=>{const {c}=S;c.save();c.font=(o.slant?'italic ':'')+(o.font||'900')+' '+h*S.M*1.38+'px '+(o.face||'Arial, Helvetica, sans-serif');const k=w*S.M/c.measureText(text).width;c.restore();S.cut(text,x,y,h,ink,edge,ew,{...o,squash:k});};
const SCRIPT={face:"'Brush Script MT','Segoe Script','Snell Roundhand',cursive",font:'700',slant:1},T={turn:-Math.PI/2};

// What the flames are to be seen through: the numbers a body's artwork is drawn with.
const G57={front:.75,wb:2.921,rake:-.020,half:2.62,y:.62},GN={front:.80,wb:2.921,half:2.60,y:.74},GH={front:.83,wb:2.84,half:2.62,y:.72};

// ---- blue under pearl, 2008 ----
const P1=photo([[62,5],[353,3.671],[1085,.75],[1288,0]],[[470,140],[1288,180],1.333],[[500,384],[950,386],.332]);
const art1=t=>{const S=studio(t,G57),{flank,plan,rear,fill,trace,curve,line}=S,W='#ebe9e6',ghost='rgba(96,132,206,.26)',dark='rgba(14,44,120,.24)';
 flank(()=>{
  const split=P1('1300,217 1200,212 1050,206 900,203 700,200 560,199 440,200 340,205 250,213 170,224 105,235 40,246');
  // dim fire on the blue
  strokes(S,['940,250 880,262 800,248 720,236 650,246 600,232 545,240','950,300 880,300 810,276 740,268 690,284 620,276 560,262 515,268','930,340 860,338 800,318 730,312 670,326 610,318 550,300 510,306','900,368 830,366 760,352 690,350 630,362 560,350 512,342','940,225 860,228 800,216 740,224 690,214','470,240 420,222 360,216 300,222 250,240 200,246 150,268','200,262 170,280 135,290'].map(P1),[.050,dark,0,-.014],[.026,ghost]);
  fill(W,...split,[5.4,1.0],[5.4,2.4],[-.3,2.4]);
  // (a streak of silver under the pearl that widens to the tail)
  fill('#a9adb4',...P1('820,199 640,191 500,189 380,192 280,198 180,207 100,217 85,224 105,236 170,225 250,214 340,206 440,201 560,200 700,201'));
  fit(S,'Forty Years',4.50,P1('150,186')[0][1],.066,.46,'#8f9298',null,0,SCRIPT);
 });
 plan(()=>{fill(W,...ALL);
  const cool='rgba(126,170,226,.55)';for(const [x,l,w] of [[-.46,.62,.11],[-.22,1.02,.12],[.03,.78,.13],[.28,1.06,.12],[.49,.60,.10]]){const e=x>0?1:-1;trace(curve([[1.92,x-w*.9],[2.10,x-w*.55],[2.24,x-w*.9],[2.42,x-w*.6],[2.0+l*.86,x-w*.15*e],[2.0+l+.18,x+.05*e],[2.0+l*.76,x+w*.30],[2.36,x+w*.55],[2.20,x+w*.95],[2.06,x+w*.60],[1.92,x+w*.9]],true),{fill:cool});}
  crest(S,4.33,0,.235,{flames:['#8c3a1c','#d2742c'],n:14,reach:.42,ring:'#15161a',field:'#a63a22',edge:'#d8d2c4',words:[['40',-.10,.62,W,'#15161a',.10,{slant:1}],['YEARS',.42,.20,W,'#15161a',.06],['22ND ANNUAL',-1.12,.17,'#d2742c','#3a1a10',.06],['LOS ANGELES 2008',1.16,.13,'#8c3a1c',null]]});});
 rear(()=>fill(W,[-1.3,1.085],[1.3,1.085],[1.3,2.2],[-1.3,2.2]));};

// ---- black and candy red, 2007 ----
const art2=t=>{const S=studio(t,{front:.75,wb:2.921,half:2.62,y:.74}),{flank,plan,rear,fill,line,trace,curve,disc}=S,R='#b30f1e',W='#ecebe8',N='#cf1c28';
 const skull=(x,z,r)=>{for(const s of [-1,1]){line(W,r*.22,[x+r*1.25,z-s*r*1.15],[x+r*.30,z+s*r*1.15]);for(const [a,b] of [[1.25,-s*1.15],[.30,s*1.15]])for(const q of [-.13,.13])disc(W,x+r*(a+q*.5),z+r*(b+q),r*.15);}
  trace(curve([[x-r*.95,z],[x-r*.70,z+r*.60],[x-r*.05,z+r*.66],[x+r*.18,z+r*.34],[x+r*.52,z+r*.30],[x+r*.52,z-r*.30],[x+r*.18,z-r*.34],[x-r*.05,z-r*.66],[x-r*.70,z-r*.60]],true),{fill:W});for(const s of [-1,1])disc('#0e0e10',x-r*.10,z+s*r*.28,r*.17);line('#0e0e10',r*.06,[x+r*.36,z-r*.12],[x+r*.52,z-r*.12]);line('#0e0e10',r*.06,[x+r*.36,z+r*.12],[x+r*.52,z+r*.12]);};
 flank(()=>{
  const g=S.blend(2.8,.95,4.9,.85,'#c41826','#a30c1a','#7d0812');fill(g,[2.815,.744],[3.30,.738],[4.00,.752],[5.4,.776],[5.4,1.6],[3.75,1.6],[3.60,1.085],[3.02,1.07]);
  fit(S,'TEN YEARS',2.080,.955,.052,.56,N,null,0,{slant:1,face:"Georgia,'Times New Roman',serif"});
  fit(S,'10',2.070,.610,.420,.680,'#c3c7ca','#c3c7ca',.026,{slant:1});fit(S,'10',2.070,.610,.420,.680,N,null,0,{slant:1});
  const w={face:"'Arial Black',Impact,Arial,sans-serif"};fit(S,'RACING GRAPHICS',3.880,.856,.100,1.48,'#0e0e10','#0e0e10',.020,w);fit(S,'RACING GRAPHICS',3.880,.860,.100,1.48,W,null,0,w);
 });
 plan(()=>{
  fill(R,[3.62,-1.3],[5.4,-1.3],[5.4,1.3],[3.62,1.3]);
  // two numbers on the roof, back to back; black fire that hardly shows
  for(const s of [-1,1]){const o={slant:1,turn:s>0?0:Math.PI};S.cut('10',2.32,s*.265,.300,'#c3c7ca','#c3c7ca',.024,o);S.cut('10',2.32,s*.265,.300,N,null,0,o);}
  strokes(S,[...[-.5,-.25,0,.25,.5].map(x=>[[2.62,x-.05],[2.80,x+.05],[3.02,x-.04],[3.25,x+.02]]),...[-.36,-.12,.12,.36].map(x=>[[.66,x],[.86,x+.06],[1.10,x-.05],[1.36,x+.03]])],[.030,'rgba(60,62,68,.55)']);
  for(const s of [-1,1])S.cut('10 YRS',1.02,s*.385,.070,W,null,0,{turn:s>0?0:Math.PI});skull(.30,0,.062);
  skull(4.62,0,.078);
  disc('#c9ccd0',4.28,0,.190);disc('#0e0e10',4.28,0,.176);disc(W,4.28,0,.132);fit(S,'21ST',4.24,0,.085,.20,N,'#0e0e10',.008,{...T,slant:1});fit(S,'2007',4.34,0,.052,.17,'#0e0e10',null,0,T);trace(curve([[4.12,-.20],[4.08,.02],[4.02,.20],[4.12,.16],[4.10,.27],[4.20,.17],[4.17,.02]],true),{fill:N,line:W,w:.008});
 });
 rear(()=>fill(R,[-1.3,.50],[1.3,.50],[1.3,2.2],[-1.3,2.2]));};

// ---- white, a dark roof, orange fire in black lines, 2004 ----
const P3=photo([[8,5],[305,3.671],[1030,.75],[1235,0]],[[440,160],[1235,192],1.333],[[450,386],[890,402],.332]);
const FIRE3='1110,300 1062,246 1030,222 990,209 940,203 890,204 840,211 790,215 745,212 710,204 682,196 720,214 760,221 810,222 860,219 900,222 930,231 942,244 932,258 905,259 880,250 850,242 820,241 790,245 760,245 720,237 690,226 660,208 630,193 600,183 560,178 520,180 480,190 440,197 400,190 440,203 490,198 530,192 560,193 575,203 575,217 560,229 530,232 500,224 470,209 500,230 545,238 590,231 620,226 650,230 700,247 745,258 790,258 825,264 850,280 852,298 835,310 805,311 770,300 730,279 690,261 650,250 620,249 590,254 560,256 525,242 560,262 600,260 630,263 641,273 632,284 605,288 575,283 550,272 525,250 500,230 475,214 445,208 410,207 380,210 340,212 300,208 275,198 250,183 225,170 200,167 175,170 140,182 110,189 80,190 38,180 80,195 115,196 150,187 180,182 205,184 225,194 232,207 225,218 205,222 180,221 150,214 115,204 90,203 55,209 90,208 115,209 140,218 165,228 195,235 225,235 250,228 280,240 330,240 380,240 400,219 425,226 440,240 437,255 420,264 390,270 390,283 425,281 450,270 475,266 492,271 495,282 485,293 460,300 420,306 420,326 455,310 490,304 525,305 545,317 553,330 545,343 520,350 490,350 460,346 442,350 470,352 500,358 525,360 555,353 580,336 595,316 615,300 640,290 680,287 715,291 740,305 750,320 742,332 720,334 690,328 660,322 630,324 600,335 630,328 660,326 690,335 720,346 760,354 800,352 830,341 850,336 856,346 846,361 820,374 790,379 760,376 720,366 680,355 640,350 600,352 565,362 535,371 570,366 610,358 650,362 690,376 720,390 745,420 890,430';
const art3=t=>{const S=studio(t,G57),{flank,plan,fill,line,trace,curve}=S,K='#14161f',B='#141c34',shade='#8e97a3';
 // fire: white at the root, a yellow bloom, orange where it meets the black line
 const burn=(pts,k=1)=>inlay(S,pts,'#f6f4ec',[[.105*k,'rgba(246,206,58,.55)'],[.080*k,'#f3c12e'],[.044*k,'#e2701e'],[.021*k,'#101015']],[.016*k,-.022*k,shade]);
 flank(()=>{burn(P3(FIRE3));fill(B,...HIGH(1.545));
  // (the dark roof comes down the hind post only)
  fill(B,[2.86,1.60],[3.02,1.52],[3.20,1.410],[3.52,1.410],[3.52,1.7],[2.6,1.7]);});
 plan(()=>{
  fill(B,[1.68,-1.3],[3.60,-1.3],[3.60,1.3],[1.68,1.3]);
  // rows of tongues on both lids, thrown back
  const row=(x0,L,xs)=>{for(const [x,l,w] of xs){const s=x>0?1:-1;burn([[x0,x-w],[x0+L*.18,x-w*.92],[x0+L*.34*l,x-w*.34],[x0+L*.60*l,x-w*.62*s-.02],[x0+L*l,x-w*.30*s],[x0+L*.62*l,x-w*.14*s],[x0+L*.44*l,x+w*.10],[x0+L*.60*l,x+w*.60],[x0+L*.92*l,x+w*.78*s],[x0+L*.56*l,x+w*.98],[x0+L*.30*l,x+w*.72],[x0+L*.16,x+w*.95],[x0,x+w]],.62);}};
  row(.12,1.18,[[-.50,.92,.15],[-.20,1,.14],[.10,.94,.14],[.38,1,.13],[.60,.80,.08]]);row(3.86,1.02,[[-.50,.94,.14],[-.22,1,.13],[.06,.92,.13],[.33,1,.13],[.56,.86,.08]]);
  // the badge of the show: a chequered flag, a red banner, words
  const c=2.52;for(let j=0;j<11;j++)for(let i=0;i<4;i++)fill((i+j)%2?'#e8e6e0':K,...rect(c-.17+i*.080+.02*Math.sin(j*.6),-.50+j*.090,c-.09+i*.080+.02*Math.sin(j*.6),-.41+j*.090));
  trace(curve([[c-.24,-.10],[c-.29,.16],[c-.25,.52],[c-.31,.36],[c-.33,.60],[c-.40,.40],[c-.44,.10],[c-.38,-.16]],true),{fill:'#b8242a',line:'#e8e6e0',w:.010});
  fit(S,'4TH ANNUAL',c-.345,.17,.066,.46,'#e8e6e0',null,0,T);fit(S,'COLLECTORS',c-.05,.16,.110,.74,'#c4262c','#e8e6e0',.012,T);fit(S,'NATIONALS',c+.095,.12,.110,.70,'#c4262c','#e8e6e0',.012,T);
  trace(curve([[c-.16,-.32],[c-.16,-.56],[c+.02,-.60],[c+.16,-.52],[c+.24,-.40],[c+.08,-.30]],true),{fill:'#3a3478',line:'#e8e6e0',w:.008});fit(S,'DALLAS',c+.0,-.44,.045,.22,'#e8e6e0',null,0,{...T,font:'700'});fit(S,'APRIL 1-4, 2004',c+.225,.10,.045,.46,'#e8e6e0',null,0,T);
 });};

// ---- red, a white roof, yellow fire edged in cream, 2003 ----
const P4=photo([[34,5],[343,3.671],[1028,.75],[1220,0]],[[450,240],[1220,262],1.333],[[480,464],[890,469],.332]);
const FIRE4='1130,410 1118,352 1092,326 1055,303 1015,288 985,281 940,280 875,281 940,286 972,291 985,302 975,313 940,311 895,301 850,300 800,307 765,316 735,315 692,299 740,320 770,321 810,313 850,308 890,310 915,321 930,337 922,356 895,358 860,349 830,338 800,334 770,341 745,343 715,336 690,322 655,300 620,295 580,297 545,306 510,312 470,312 445,305 430,290 415,283 380,284 330,289 270,292 215,291 163,291 215,296 270,298 330,295 380,292 402,296 414,306 416,340 432,334 470,326 520,319 575,316 620,320 638,330 644,342 634,353 605,354 560,349 510,345 470,347 425,350 425,364 448,356 500,353 550,357 600,368 650,373 700,368 750,358 790,353 820,356 840,367 842,380 830,393 800,398 760,396 710,388 670,386 630,391 595,392 565,384 530,370 490,363 430,361 430,370 500,371 540,379 562,392 572,404 560,411 530,411 490,405 440,404 440,410 505,412 540,422 570,434 610,432 650,419 685,403 710,396 740,403 780,417 810,423 840,417 860,408 875,412 881,425 872,440 850,446 820,444 780,434 740,425 693,424 735,431 770,444 810,457 850,464 880,500 980,500';
const art4=t=>{const S=studio(t,G57),{flank,plan,fill,line,trace,curve,disc}=S,W='#f4f2ee',N='#1b2a72',R='#b81a1c';
 flank(()=>{
  const X=x=>P4(x+',300')[0][0];inlay(S,P4(FIRE4),S.blend(X(1120),.8,X(163),.8,[0,'#f0d022'],[.20,'#f3d516'],[.30,'#f0c01c'],[.40,'#ea9420'],[.485,'#e0561a'],[.55,'#e6881e'],[.66,'#eebc3a'],[1,'#f4dc8e']),[[.018,'#f6e6b4']],[.010,-.018,N]);
  fit(S,"CHILDREN'S HOUSE CHARITIES",3.98,P4('262,259')[0][1],.062,1.56,W,N,.005,{face:"Georgia,'Times New Roman',serif",font:'700'});
  fill(W,...HIGH(1.505));fill(W,[1.60,1.42],[1.92,1.42],[1.92,1.7],[1.70,1.7]);fill(W,[2.90,1.55],[3.08,1.46],[3.20,1.380],[3.60,1.380],[3.60,1.7],[2.9,1.7]);});
 plan(()=>{
  fill(W,[1.66,-1.3],[3.60,-1.3],[3.60,1.3],[1.66,1.3]);
  // the plate under the engine
  fill('#0f1012',...rect(.42,-.46,1.42,.46));
  // a child's drawing of a house with a chimney and a heart
  const c=2.54;line(N,.020,[c-.30,-.30],[c+.42,-.27],[c+.40,.24],[c-.06,.34],[c-.32,.02],[c-.30,-.30]);trace(curve([[c+.34,-.10],[c+.20,-.18],[c+.06,-.10],[c+.02,.04],[c+.12,.12],[c+.24,.06],[c+.34,.04]],true),{fill:'#f0cc20',line:N,w:.008});fill(R,...rect(c-.12,-.06,c+.04,.06));fill(R,...rect(c-.02,.10,c+.12,.22));
  line(N,.014,[c-.36,.10],[c-.42,.16]);trace(curve([[c-.46,.16],[c-.56,.10],[c-.60,.19],[c-.52,.22],[c-.55,.30],[c-.46,.28]],true),{fill:W,line:N,w:.012});
  for(const s of [-1,1])S.cut("CHILDREN'S HOUSE CHARITIES",2.62,s*.500,.040,R,null,0,{turn:s>0?0:Math.PI,font:'700',face:"Georgia,'Times New Roman',serif",squash:.92});
  crest(S,4.32,0,.215,{flames:['#d2581c','#15161a'],n:14,reach:.40,ring:'#15161a',field:'#8c8f94',edge:'#e8d8a8',words:[['35',-.02,.70,R,'#f0e4c0',.16],['ANNIVERSARY',-1.10,.17,'#f0e4c0','#15161a',.08],['3RD NATIONALS',1.14,.14,'#e8d8a8','#15161a',.05]]});
 });};

// ---- the Bel Air: fire drawn in thin gold lines, 2006 ----
const P5=photo([[78,4.88],[318,3.681],[985,.76],[1140,0]],[[445,150],[1130,206],.980],[[420,322],[860,370],.267]);
const LINES5=['350,226 375,234 392,248 410,258 440,260 470,258 478,264 470,274 445,278 418,276','400,238 430,247 470,247 495,250 520,264 545,268 580,265 612,264 640,276 665,290 695,295 740,295 760,306 778,316 800,320 835,322 852,330 853,342 838,354 805,355 785,346 765,330 748,312 735,300','405,257 440,255 480,256 505,262 530,274 550,284 575,288 600,286 620,292 640,310 660,328 685,334 720,334 742,332 747,340 735,350 705,354 680,350 655,338 640,322 622,306 605,295','420,290 450,292 480,288 510,286 522,288 526,298 515,310 495,314 460,312 425,306','500,320 530,322 555,328 580,334 610,336 645,340 668,348','520,308 550,310 580,312 595,320 593,330 575,332','560,290 590,300 602,302 598,294 580,290','555,213 585,212 612,212 635,218 655,228 690,232 740,234 790,236 812,246 806,254 780,252 745,246 720,242 700,248 670,252 650,245 636,238','620,275 645,278 668,284 700,282 740,286 770,304 790,314 815,314 835,306 838,294 828,286 800,284 770,280 745,268 720,260 695,262 678,268','720,232 760,240 800,252 830,266 855,285 865,297 878,294 882,282 872,274 850,272 828,276','655,202 680,202 700,210 715,216','745,218 775,216 815,220 860,224 890,222 897,228 890,236','870,196 895,207 930,210 960,213 990,222 1015,236 1020,250','825,242 855,256 885,270 910,280 938,280 948,268 946,258','895,224 925,232 945,246 955,252','640,262 655,274 680,284 715,284 742,290','700,356 745,360 790,362 830,368','640,300 655,308 690,304 722,304 732,312 728,324 705,330 675,326 655,314'];
const art5=t=>{const S=studio(t,{front:.76,wb:2.921,half:2.62,y:.74}),{flank,plan,trace,curve,fill,line}=S,O='#e88c22',Y='#f2bc3c',D='rgba(70,4,12,.75)';
 flank(()=>{
  fill('rgba(74,2,14,.34)',...P5('1060,240 1020,236 990,225 930,214 860,228 780,242 700,250 640,262 600,290 560,300 520,312 480,330 520,345 700,372 870,385 940,310 1000,270 1060,262'));
  const L=LINES5.map(P5);strokes(S,L,[.022,D,.006,-.014],[.0190,O],[.0100,Y]);
  // a line of script ahead of the slash of the hind wing
  fit(S,'Bel Air Show',...P5('450,206')[0],.060,.46,'#d9dcdf',null,0,SCRIPT);
 });
 plan(()=>{
  // on the bonnet the same lines, thrown back from the nose over both halves
  const L=[];for(const s of [-1,1]){for(const [x,a,b] of [[.62,.16,1.20],[.44,.22,1.34],[.26,.16,1.26],[.10,.24,1.38]])L.push([[b,s*x],[mix(a,b,.70),s*(x+.050)],[mix(a,b,.42),s*(x-.015)],[mix(a,b,.16),s*(x+.020)],[a,s*(x-.010)],[a+.02,s*(x-.060)],[mix(a,b,.20),s*(x-.080)],[mix(a,b,.46),s*(x-.095)],[mix(a,b,.72),s*(x-.030)],[b-.10,s*(x-.075)]]);L.push([[.30,s*.80],[.60,s*.76],[.90,s*.80],[1.24,s*.74]]);}
  strokes(S,L,[.018,D,.012,0],[.0155,O],[.0075,Y]);
  // on the deck: a big grey 20 between two flames of blue and orange
  const c=4.18;for(const s of [-1,1])trace(curve([[c+.24,s*.08],[c+.20,s*.36],[c+.02,s*.46],[c-.12,s*.40],[c-.26,s*.46],[c-.12,s*.52],[c+.06,s*.55],[c+.28,s*.44],[c+.32,s*.16]],true),{fill:'#ee8a26',line:'#2c62c0',w:.016});
  fit(S,'20',c-.10,.02,.255,.50,'#a7aba6','#16181c',.018,{...T,face:"Georgia,'Times New Roman',serif"});fit(S,'TH',c-.13,-.33,.075,.13,'#a7aba6','#16181c',.008,T);fit(S,'COLLECTORS',c+.090,0,.066,.56,'#f0efea','#16181c',.012,T);fit(S,'CONVENTION',c+.175,0,.066,.56,'#f0efea','#16181c',.012,T);fit(S,'OCTOBER 2006',c+.265,0,.042,.36,'#e0601c','#16181c',.006,T);
 });};

// ---- purple flake with a white tail, 2010 ----
const P6=photo([[75,5],[450,3.671],[1367,.75],[1608,0]],[[300,62],[1600,66],1.046],[[640,312],[1230,318],.302]);
const DARK6='1240,226 1145,226 1120,234 1090,232 1040,220 1000,205 960,190 920,180 890,177 850,181 810,190 770,194 730,192 685,188 730,197 780,200 820,197 860,197 890,204 910,215 919,227 910,243 890,254 850,259 810,258 770,250 720,235 680,222 640,204 600,189 550,177 500,172 440,171 390,174 345,183 320,194 290,209 250,221 210,225 180,222 220,227 260,224 290,214 310,203 325,200 333,208 328,218 310,232 280,244 240,248 200,244 155,239 200,250 250,253 290,248 330,233 360,214 400,196 440,184 500,181 550,186 590,197 612,208 621,218 617,226 600,222 570,208 540,198 510,195 475,193 520,200 555,209 580,223 600,239 625,252 660,255 700,253 740,255 775,262 810,266 850,269 880,266 910,255 950,243 1000,239 1025,242 1040,255 1040,275 1025,290 1000,297 950,297 870,294 830,285 790,277 740,272 700,270 670,269 710,274 750,283 780,293 787,303 778,316 760,345 1240,350';
const art6=t=>{const S=studio(t,{front:.75,wb:2.921,half:2.62,y:.74}),{flank,plan,rear,fill,trace,curve,disc,line}=S,W='#eeedea';
 flank(()=>{
  // white under the bright line, the purple licks out of it down to the flake; a sliver of white at the sill
  fill(W,...P6('60,200 110,212 200,190 300,172 400,160 500,153 600,150 750,150 1000,155 1110,162'),...P6('1140,174 1160,184 1172,198 1165,214 1145,227 1145,350 60,350'));
  reveal(S,()=>trace(curve(P6(DARK6),true),{fill:'#000'}));
  trace(curve(P6('885,302 930,300 970,303 985,307 960,311 910,310'),true),{fill:W});
  // white from the slash back, and the roof
  fill(W,[2.655,.850],[2.70,.925],[2.80,1.06],[2.80,1.30],[5.4,1.30],[5.4,.50],[4.88,.612],[4.45,.700],[3.95,.780],[3.45,.832],[2.90,.852]);
  fill(W,...HIGH(1.32));fill(W,[2.70,1.045],[5.4,1.045],[5.4,1.5],[2.95,1.5],[2.70,1.25]);
  fit(S,'St. Louis',...P6('238,118')[0],.072,.50,'#4a484c',null,0,SCRIPT);
 });
 plan(()=>{fill(W,[1.60,-1.3],[5.4,-1.3],[5.4,1.3],[1.60,1.3]);reveal(S,()=>{for(const s of [-1,1])fill('#000',...rect(1.40,s*.70,2.72,s*1.3));});
  // the badge on the roof: an arch over a town, a dark red banner, grey fire at both ends
  const c=2.50,K='#26262c',V='#6d2450',A='#9a989e';
  for(const s of [-1,1])for(const [a,l,w] of [[-.16,.10,.09],[0,.15,.10],[.15,.09,.08]])trace(curve([[c+a-w*.5,s*.28],[c+a-w*.7,s*(.40+l*.3)],[c+a-.05,s*(.42+l)],[c+a+w*.2,s*(.36+l*.4)],[c+a+w*.6,s*.30]],true),{fill:K});
  trace(curve([[c+.18,-.30],[c-.16,-.26],[c-.34,-.10],[c-.36,0],[c-.34,.10],[c-.16,.26],[c+.18,.30]],true),{fill:A,line:K,w:.018});for(const [x,h] of [[-.20,.10],[-.12,.17],[-.05,.13],[.04,.20],[.12,.12],[.20,.16]])fill(K,...rect(c+.05-h,x-.030,c+.06,x+.030));
  fit(S,'10TH',c-.225,0,.085,.20,W,K,.012,T);trace(curve([[c-.02,-.44],[c-.05,-.10],[c-.03,.20],[c-.10,.46],[c+.02,.34],[c+.04,.48],[c+.10,.26],[c+.10,-.10],[c+.13,-.40]],true),{fill:V,line:W,w:.010});fit(S,'ANNUAL',c+.035,-.02,.075,.50,W,null,0,{...T,slant:1});
  fit(S,'COLLECTORS',c+.175,0,.070,.50,W,K,.014,T);fit(S,'NATIONALS',c+.265,0,.076,.54,W,K,.014,T);fit(S,'APRIL 14-18, 2010',c+.345,0,.036,.38,K,null,0,T);
 });
 rear(()=>fill(W,[-1.3,.20],[1.3,.20],[1.3,2.2],[-1.3,2.2]));};

// ---- the estates: black with pale fire, 2014 ----
const P7=photo([[65,4.96],[313,3.721],[930,.80],[1092,0]],[[300,142],[1092,144],1.106],[[450,318],[810,318],.330]);
const FIRE7='1120,172 1040,174 980,176 930,178 895,182 870,178 850,173 820,172 798,171 780,165 765,163 754,170 743,181 730,190 716,197 740,184 760,178 790,180 815,184 832,190 837,200 829,211 810,215 793,214 792,222 784,231 765,235 745,232 725,223 704,207 707,222 705,232 690,236 665,235 640,229 615,223 600,215 588,212 598,224 620,229 635,237 640,246 632,255 615,260 600,262 588,268 605,270 625,266 645,256 665,248 690,245 705,250 712,262 712,275 730,266 745,257 760,255 775,262 779,277 790,283 797,291 795,302 780,330 830,360 1120,360';
const art7=t=>{const S=studio(t,GN),{flank,plan,trace,curve,fill,line,cut}=S,B='#28508a',X=x=>P7(x+',300')[0][0];
 const wash=(a,b)=>S.blend(a,.8,b,.8,[0,'#eef0e6'],[.20,'#efe9bc'],[.44,'#ecdc84'],[.66,'#efb650'],[.85,'#dd6a2c'],[1,'#a82c1e']);
 const flick=(x,y,l,h)=>{const q=P7(`${x},${y} ${x-l*.3},${y+h*.25} ${x-l*.6},${y-h*.1} ${x-l},${y+h*.2} ${x-l*.62},${y+h*.75} ${x-l*.75},${y+h*1.2} ${x-l*.35},${y+h*.9} ${x-l*.1},${y+h*.5}`);trace(curve(q,true),{fill:'#8e2018'});trace(curve(q.map(([a,b],i)=>[a+(i<3?0:.004),b+(i<4?-.010:.006)]),true),{fill:'#e2803a'});};
 flank(()=>{
  // dim blue fire that runs back from the tongues
  strokes(S,['600,198 560,196 530,186 500,190 470,204 440,208','600,214 565,216 535,205 505,212 475,222 445,220','596,238 560,240 530,228 500,222 470,232 442,234','600,252 565,258 535,246 510,240 480,250 445,252','620,276 580,270 550,282 515,270 480,268 448,276','700,276 660,282 620,290 580,286 540,294 500,284 460,292','780,300 730,296 690,304 640,300 590,306 540,302','560,176 520,182 490,176 455,186 420,182 390,176','440,196 410,186 385,176 360,170','720,200 690,206 650,202 620,210','770,212 740,206 710,214'].map(P7),[.046,'#0f1c3a'],[.014,'#16305c'],[.006,B]);
  for(const q of [[600,168,90,14],[545,164,75,15],[700,167,62,14],[660,176,50,12],[470,160,70,12],[215,168,60,14],[280,150,50,12],[370,150,45,12],[745,160,40,12]])flick(...q);
  inlay(S,P7(FIRE7),wash(X(1090),X(588)),[[.034,'rgba(226,120,40,.55)'],[.018,'#9c2418']]);
  strokes(S,['1120,160 1040,163 980,166 925,168 890,170 860,163 830,162 800,158'].map(P7),[.020,'#b8341e'],[.008,'#ee9a44']);
 });
 plan(()=>{
  // the same fire over the bonnet, from its front edge
  const c=0;for(const s of [-1,1])inlay(S,[[-.2,s*1.0],[.55,s*.98],[.95,s*.90],[1.18,s*.76],[.86,s*.74],[.72,s*.66],[.92,s*.58],[1.22,s*.52],[1.40,s*.40],[1.08,s*.42],[.78,s*.36],[.66,s*.26],[.84,s*.17],[1.10,s*.13],[1.34,s*.05],[1.02,0],[.6,0],[-.2,0]],wash(.05,1.35),[[.040,'rgba(226,120,40,.5)'],[.020,'#9c2418']]);
  // behind the hole in the roof the shield of the show
  const m=3.02;trace(curve([[m-.40,-.13],[m-.40,.13],[m-.29,.17],[m-.24,.33],[m+.10,.27],[m+.34,0],[m+.10,-.27],[m-.24,-.33],[m-.29,-.17]],true),{fill:'#7f97d4',line:'#b9bec6',w:.030});for(const x of [-.20,-.10,0,.10,.20])line('#a3b4e0',.018,[m-.20,x],[m+.12,x*.8]);
  fit(S,'28TH',m-.325,0,.090,.22,'#c8262a','#f2efe8',.010,T);fit(S,'ANNUAL',m-.225,0,.050,.24,'#15161c',null,0,T);fit(S,'COLLECTORS',m-.085,0,.085,.52,'#f2efe8','#15161c',.018,T);fit(S,'Convention',m+.075,0,.150,.74,'#c8262a','#15161c',.018,{...T,...SCRIPT});fit(S,'OCT. 1-5, 2014',m+.215,0,.040,.26,'#f2efe8',null,0,T);
 });};

// ---- red flake under a white roof, a racer's stripes and plates, 1998 ----
const P8=photo([[60,4.96],[297,3.721],[913,.80],[1082,0]],[[180,207],[720,213],1.106],[[420,378],[800,382],.352]);
const art8=t=>{const S=studio(t,GN),{flank,plan,rear,trace,curve,fill,line,disc,cut}=S,W='#e6e3dd',K='#1a1a1f',Y='#e2c23a',G='#9b9ea3';
 const oval=(c,x,y,a,b)=>trace(curve(Array.from({length:14},(_,i)=>[x+a*Math.cos(i*Math.PI/7),y+b*Math.sin(i*Math.PI/7)]),true),{fill:c});
 const lab=(x0,y0,x1,y1,c,text,ink)=>{const [[a,b],[e,f]]=P8(`${x0},${y0} ${x1},${y1}`);fill(c,...rect(a,b,e,f));if(text)fit(S,text,(a+e)/2,(b+f)/2,Math.abs(b-f)*.66,Math.abs(a-e)*.86,ink);};
 flank(()=>{
  fill(W,...HIGH(1.128));
  // a broad band along the sill that climbs behind the front wheel and runs out along the wing, a thin line on either side of it
  trace(curve(P8('1062,250 1000,249 900,248 838,248 814,254 800,268 782,300 766,328 752,337 720,338 560,337 412,336')),{line:W,w:.026});
  fill('#d9d6d0',...P8('1034,257 870,256 836,259 818,270 798,305 778,342 764,350 740,351 412,349 414,373 764,374 784,368 800,345 822,306 842,276 856,271 1034,270'));
  trace(curve(P8('1030,275 872,277 856,282 838,312 812,354 796,376 780,382 700,381 416,380')),{line:W,w:.013});
  for(const [a,b,c,x,i] of [[420,470,'#b9b7b2','SPEED',K],[478,516,'#c43a2c','OIL',W],[540,575,K,'TUNE',W],[672,716,'#d9d6d0','427',K]])lab(a,354,b,369,c,x,i);
  line(K,.008,...P8('512,350 524,372'));
  fill(W,...P8('40,329 106,330 116,352 40,349'));fill(W,...P8('116,330 170,331 168,353 126,352'));
  // the name behind the door, pale with a dark shadow
  fit(S,'Pyro Wagon',...P8('352,242')[0],.150,1.42,K,K,.016,SCRIPT);fit(S,'Pyro Wagon',P8('356,0')[0][0],P8('356,239')[0][1],.150,1.42,W,null,0,SCRIPT);lab(430,262,505,270,W);
  // the badge of the show on the door: rays, wings, a shield
  const [[x,y]]=P8('625,286');for(let j=0;j<16;j++){const a=j*Math.PI/8,r=j%2?.27:.215;fill(j%2?Y:'#c9a530',[x+.13*Math.cos(a-.16),y+.12*Math.sin(a-.16)],[x+r*Math.cos(a),y+r*Math.sin(a)],[x+.13*Math.cos(a+.16),y+.12*Math.sin(a+.16)]);}
  fill(W,...rect(x-.36,y+.098,x+.36,y+.124));for(const s of [-1,1]){for(const [q,l] of [[.066,.41],[.022,.35],[-.022,.29],[-.062,.22]])fill(G,[x+s*.08,y+q+.018],[x+s*l,y+q+.022],[x+s*(l-.05),y+q-.016],[x+s*.08,y+q-.016]);}
  trace(curve([[x-.13,y+.09],[x,y+.115],[x+.13,y+.09],[x+.12,y-.03],[x,y-.12],[x-.12,y-.03]],true),{fill:K,line:Y,w:.012});cut('30',x,y+.012,.105,W,'#c4342a',.008,{slant:1});
  // small plates of the trade
  {const [[a,b]]=P8('122,244');oval(W,a,b,.150,.052);oval('#7c1a24',a,b,.134,.040);fit(S,'MOTOR',a,b,.036,.19,W);const [[e,f]]=P8('120,292');fill(W,...rect(e-.075,f+.012,e+.075,f+.062));fill(W,...rect(e-.075,f-.066,e+.075,f-.004));fit(S,'TOOLS',e,f+.037,.032,.12,K);fit(S,'98',e,f-.035,.044,.07,'#7c1a24');
   const [[i,j]]=P8('462,312');trace(curve([[i-.15,j-.040],[i-.13,j+.010],[i-.06,j+.022],[i,j+.044],[i+.07,j+.022],[i+.13,j+.012],[i+.15,j-.040]],true),{fill:W});fit(S,'RADIAL',i,j-.012,.034,.20,'#7c1a24',null,0,{slant:1});}
 });
 plan(()=>{
  fill(W,[1.52,-1.3],[1.52,1.3],[4.55,1.3],[4.55,-1.3]);reveal(S,()=>{for(const s of [-1,1])fill('#000',...rect(4.44,s*.62,5.4,s*1.3));fill('#000',...rect(1.40,-.66,1.60,.66));});
  for(const s of [-1,1]){fill('#dedbd5',[.10,s*.10],[1.34,s*.13],[1.40,s*.23],[1.22,s*.33],[.10,s*.28]);line(W,.018,[.10,s*.315],[1.18,s*.370]);line(W,.018,[.10,s*.350],[1.02,s*.405]);cut('427',.98,s*.215,.090,K,null,0,{slant:1,turn:s>0?0:Math.PI});}
  for(const s of [-1,1])S.cut('CREW 1998',2.10,s*.590,.034,K,null,0,{turn:s>0?0:Math.PI,slant:1});
 });};

// ---- dark red over black fire, cream bonnet and roof, 2003 ----
const P9=photo([[80,4.96],[298,3.721],[940,.80],[1110,0]],[[200,283],[1000,300],1.106],[[440,452],[800,460],.330]);
const FIRE9='1140,480 1108,404 1090,382 1096,373 1070,361 1050,352 1025,345 1005,338 988,331 1008,344 1030,350 1046,357 1052,364 1042,371 1015,371 995,364 978,351 960,338 935,330 915,331 890,336 860,336 842,331 828,324 845,339 870,343 905,342 925,342 935,350 930,359 910,363 880,362 845,359 825,350 805,337 790,331 770,327 740,330 710,335 680,332 652,321 668,332 700,340 740,340 765,341 780,349 780,361 760,365 725,362 690,355 655,345 630,330 610,323 590,321 565,328 540,340 520,340 505,335 490,328 508,342 535,346 565,341 590,334 605,336 616,347 613,358 590,364 565,367 535,364 505,346 485,340 460,326 430,317 400,318 370,325 345,330 322,326 308,319 325,334 350,338 385,332 415,328 445,332 470,343 485,357 470,362 450,366 440,360 415,352 385,346 412,357 438,364 446,368 436,375 452,385 475,392 500,394 525,388 550,381 592,377 562,371 585,368 620,361 660,358 700,364 730,370 704,376 734,382 743,392 735,401 700,404 660,401 625,393 595,387 570,389 545,398 520,407 495,411 465,407 500,416 530,412 560,402 590,397 603,403 608,411 600,421 575,427 550,431 525,430 495,421 465,419 437,431 468,425 500,430 530,438 560,440 590,434 640,418 680,412 720,413 750,421 768,431 763,439 735,440 705,433 680,427 650,427 610,440 645,432 680,433 715,442 755,453 800,462 830,500 1000,520';
const art9=t=>{const S=studio(t,GN),{flank,plan,rear,trace,curve,fill,line}=S,C='#ecd596',K='#17110f',L='#e6bda0',R='#a8141c';
 flank(()=>{
  inlay(S,P9(FIRE9),K,[[.016,L]]);
  // scrolls on the corner of the tail
  strokes(S,['78,312 95,319 112,322 135,318 155,312 145,324 125,330 100,334 78,333','150,340 190,336 230,328 270,326 298,330','152,330 155,342 135,349 110,350','92,370 112,362 145,362 152,360 150,384 144,408 146,428 134,410 135,382 105,378 92,370','78,386 90,396 110,398 128,402 142,424','165,322 185,318 215,322 240,318'].map(P9),[.015,'#5a0a12',.008,-.008],[.012,L]);
  fill(C,...HIGH(1.130));});
 plan(()=>{
  fill(C,[-.2,-.60],[.06,-.62],[1.30,-.66],[1.54,-.70],[1.54,-1.3],[4.55,-1.3],[4.55,1.3],[1.54,1.3],[1.54,.70],[1.30,.66],[.06,.62],[-.2,.60]);reveal(S,()=>{for(const s of [-1,1])fill('#000',...rect(4.44,s*.62,5.4,s*1.3));});
  // a dark field on the bonnet with the badge of the show in cream lines, read from the windscreen
  trace(curve([[.20,-.40],[.17,0],[.20,.40],[.30,.50],[1.22,.55],[1.30,.48],[1.34,0],[1.30,-.48],[1.22,-.55],[.30,-.50]],true),{fill:'#241513'});
  const c=.62,q=(x,z)=>[c+x,z],F=[C,.012];
  const fork=s=>[[q(.42,s*.10),q(.36,s*.34),q(.10,s*.44),q(-.12,s*.40),q(-.34,s*.44),q(-.10,s*.48),q(.20,s*.49),q(.46,s*.36)],[q(.30,s*.42),q(.44,s*.44),q(.60,s*.36),q(.54,s*.46),q(.38,s*.49)],[q(-.10,s*.34),q(-.26,s*.30),q(-.36,s*.18),q(-.32,s*.32),q(-.20,s*.38)]];
  for(const s of [-1,1])for(const p of fork(s)){trace(curve(p),{line:R,w:.026});trace(curve(p),{line:F[0],w:F[1]});}
  trace(curve([q(-.24,-.26),q(-.28,0),q(-.24,.26),q(.02,.30),q(.12,.12),q(.15,0),q(.12,-.12),q(.02,-.30)],true),{fill:C,line:R,w:.016});
  const V={turn:Math.PI/2};fit(S,'35',c-.085,0,.215,.42,'#8e1a1c','#241513',.014,V);fit(S,'ANNIVERSARY',c+.235,0,.100,.72,C,R,.012,V);fit(S,'3RD NATIONALS',c+.42,0,.070,.60,C,R,.010,V);fit(S,'1968-2003',c-.325,0,.052,.36,C,null,0,V);
  // a red scrawl across the hind edge of the roof
  fit(S,'Cincinnati 2003',4.02,0,.120,.94,R,null,0,{...T,...SCRIPT});
 });};

// ---- blue flake with a white nose, 2005 ----
const PA=photo([[70,4.96],[352,3.721],[1125,.80],[1320,0]],[[300,262],[900,264],1.106],[[510,468],[960,468],.330]);
const NOSEA='910,250 880,281 828,297 850,298 876,297 885,306 884,317 870,325 845,326 820,318 795,306 765,294 730,288 690,290 650,300 620,312 596,317 560,312 530,302 490,291 503,301 492,314 525,306 560,313 590,321 640,338 690,345 740,344 780,338 810,333 840,333 856,341 857,351 845,359 820,360 805,361 830,364 860,362 885,363 891,370 885,380 860,384 830,383 790,375 750,363 710,357 680,358 650,365 625,374 605,378 580,373 550,358 520,345 490,330 460,315 485,328 487,348 478,352 500,350 540,360 575,374 605,383 640,400 690,411 740,410 780,403 820,397 850,395 874,400 879,410 870,419 845,420 815,418 823,424 825,432 815,439 790,440 760,437 730,428 700,422 670,423 640,430 615,435 600,434 570,425 540,413 500,395 515,402 518,415 505,420 535,422 570,430 600,438 630,452 660,458 700,458 740,454 780,450 800,451 808,460 806,490 1000,500 1000,250';
const LOOPSA=['604,319 640,306 680,301 720,301 742,308 748,319 742,330 715,336 680,336 640,329','612,381 640,373 680,368 720,369 742,377 748,388 740,399 715,403 680,402 645,394','632,440 650,433 675,432 695,436 700,441 692,448 670,451 648,448'];
const artA=t=>{const S=studio(t,GN),{flank,plan,rear,trace,curve,fill,line,disc}=S,W='#ebe8df',N='#2c4a8c',K='#15161a';
 flank(()=>{
  trace(curve(PA(NOSEA),true),{fill:W});fill(W,[1.62,1.4],[1.62,.2],[-.3,.2],[-.3,1.4]);reveal(S,()=>{for(const l of LOOPSA)trace(curve(PA(l),true),{fill:'#000'});});
  for(const l of ['600,317 575,323 545,328 520,332 550,331 580,326 602,321','606,377 575,379 545,380 515,379 545,383 580,383 606,381','606,433 575,439 545,442 515,443 545,446 580,443 608,437','480,322 440,308 400,299 350,298 300,302 250,312 215,321 190,325 158,321 184,330 192,338 178,347 205,343 235,332 270,317 310,307 350,303 400,304 440,314 470,328'])trace(curve(PA(l),true),{fill:W});
  fill(W,...HIGH(1.505));});
 plan(()=>{
  fill(W,[-.3,-1.3],[1.60,-1.3],[1.60,1.3],[-.3,1.3]);fill(W,[1.70,-1.3],[4.46,-1.3],[4.46,1.3],[1.70,1.3]);
  // a line of plain type on the bonnet with a gold star, read from the side
  fit(S,"Children's",.88,.06,.145,.64,N,null,0,{...T,face:"Georgia,'Times New Roman',serif",font:'400'});fit(S,'Hospital Fund',1.04,.02,.070,.56,N,null,0,{...T,face:"Georgia,'Times New Roman',serif",font:'400'});line(N,.008,[1.095,-.30],[1.095,.32]);
  fill(N,...rect(1.12,-.40,1.24,-.20));fit(S,'2005',1.18,-.30,.060,.15,W,null,0,T);
  const a=.86,b=-.36;fill('#e0a62c',...Array.from({length:10},(_,i)=>{const r=i%2?.030:.078,q=i*Math.PI/5-Math.PI/2;return [a+r*Math.cos(q),b+r*Math.sin(q)];}));
 });
 rear(()=>{
  // the badge of the show on the gate
  const y=.830;disc('#e8e4da',0,y+.045,.205);disc(K,0,y+.045,.190);disc('#b8242a',0,y+.045,.176);disc(K,0,y+.045,.164);
  for(const s of [-1,1])for(let i=0;i<3;i++)for(let j=0;j<3;j++)fill((i+j)%2?'#e8e4da':K,...rect(s*(.10+i*.060),y+.03+j*.040+i*.012,s*(.16+i*.060),y+.07+j*.040+i*.012));
  fit(S,'CHICAGO',0,y+.205,.040,.20,'#e8e4da',K,.008);fit(S,'5TH',0,y+.130,.080,.15,'#e8e4da','#b8242a',.010);trace(curve([[-.26,y+.02],[-.10,y+.075],[.10,y+.05],[.25,y+.075],[.22,y-.02],[.06,y+.005],[-.10,y-.012],[-.20,y-.030]],true),{fill:'#b8242a',line:'#e8e4da',w:.010});fit(S,'COLLECTORS',0,y+.025,.050,.32,'#e8e4da',null,0,{slant:1});
  fit(S,'NATIONALS',0,y-.070,.080,.44,'#e8e4da','#b8242a',.012);fit(S,'APRIL 13-17, 2005',0,y-.145,.034,.32,'#e8e4da');
 });};

// ==== the Heavy Chevys ====
// ---- red with silver lines, 2008 ----
const PB=photo([[40,4.691],[290,3.67],[1052,.83],[1250,0]],[[450,228],[760,232],1.116],[[440,440],[950,432],.360]);
const LINESB=['60,283 100,278 140,262 190,254 220,242 240,240 251,247 250,256 232,264 205,270 175,274 140,274 110,277','75,281 100,288 130,290 160,286 174,291 177,302 167,318 148,328 128,327 106,314 88,305 62,312','165,332 188,322 205,303 225,285 250,268 285,259 320,260 345,265 370,280 392,303 412,330 430,355 448,368 468,376','425,350 440,375 458,390 480,400 505,407 530,408 548,404','265,226 290,235 320,249 350,260 372,263 382,254 375,244 355,235 330,230 305,228','345,232 372,236 395,250 415,270 435,295 450,320 470,340 490,355 520,363 550,362 580,357 610,357 635,365 650,380 648,395 630,405 605,404 580,396 550,388 520,387 495,392','408,238 425,262 445,283 470,297 500,301 530,305 550,312 565,328 560,340 540,350','436,332 429,314 438,309 455,330 475,345','480,288 520,287 555,294 585,315 610,340 625,352 650,357 670,355 682,340 685,325 675,310 655,302 630,301 600,300 575,294 555,285 530,273','628,263 650,275 680,287 710,287 740,280 770,276 800,278 830,290 860,303 890,312 920,315 945,308 950,295 940,285 915,282 880,284 850,280 820,272 790,268 760,269 742,274','600,292 640,290 670,295 700,306 735,322 765,329 790,326 808,312 808,298 795,290 770,290 740,294 710,296','695,322 720,335 750,340 780,340 820,334 850,333 880,342 890,354 875,362 845,362 810,357 770,352 740,353 700,362 665,372','815,330 850,322 890,325 930,330 980,327','500,398 540,405 590,411 640,411 680,400 720,386 750,377 790,374 830,380 850,393 852,404 838,411 810,411 780,406 745,402 710,406','830,375 870,373 900,365 940,348 975,335','880,412 900,395 925,370 955,345 985,325 1010,312 1040,300','1020,303 995,315 975,318 960,308 958,295 965,285 990,275 1030,271 1080,271 1120,277 1150,288 1170,300 1185,315 1195,325','940,275 980,266 1020,262 1070,264 1110,264','1066,263 1100,259 1130,259 1160,268 1180,285 1192,305 1195,325','1110,263 1140,268 1160,280 1162,290 1148,286'];
const ROOFB=['378,212 400,220 430,221 460,215 490,200 520,185 550,173 590,168 630,170 680,178 730,190 780,200','430,221 470,215 500,203 530,196 550,200 555,210 540,230 520,243 490,251 440,251 400,245 362,236','780,200 740,199 700,192 660,187 630,190 605,200 580,218 555,235 530,250 500,258 465,260','545,255 570,245 600,235 640,232 670,238 700,235 703,222 690,208 660,202 630,205 600,215 575,230','600,238 640,238 680,250 720,257 770,253 760,275 740,295 710,312 680,322 645,325','353,300 385,296 415,285 400,285 380,278 382,266 400,262 440,272 480,276 530,274 570,262 610,254 650,258 668,272 665,288 640,296 600,294 560,284 530,281 490,286 450,302 400,332','455,315 490,308 540,309 590,315 640,313 680,300 710,285 730,275 736,282 720,300 695,315','440,305 480,295 520,290 560,292 580,302','378,162 410,147 440,139 480,139 520,150 560,158 610,158 660,148 710,132 750,125 778,129','400,128 430,118 470,111 510,110 545,117 557,128 550,138 530,141','475,102 520,102 560,110 600,125 630,131','570,108 600,118 640,122 680,118 695,105 690,90','420,55 460,67 510,70 560,65 600,52 640,47 660,58 650,72 620,77','770,80 740,55 710,35 680,28 650,30'];
const roofB=s=>s.split(' ').map(q=>{const [x,y]=q.split(',').map(Number);return [2.08+(782-x)*1.10/425,(y-196)/262];});
const artB=t=>{const S=studio(t,GH),{flank,plan,fill,trace,curve}=S,A='#b9b4b6',D='rgba(24,2,6,.85)';
 const lay=L=>strokes(S,L,[.020,D,.010,-.012],[.0125,A]);
 flank(()=>{lay(LINESB.map(PB));fill('#e0752c',...PB('1212,284 1236,285 1236,299 1212,299'));});
 plan(()=>{lay(ROOFB.map(roofB));
  crest(S,4.18,0,.200,{flames:['#3a0a12','#b9b4b6'],n:14,reach:.44,ring:'#1a0c10',field:'#7a1a26',edge:'#b9b4b6',words:[['40',-.12,.64,'#d8d2d2','#1a0c10',.12,{slant:1}],['YEARS',.42,.20,'#d8d2d2','#1a0c10',.06],['22ND ANNUAL',-1.10,.17,'#b9b4b6','#1a0c10',.06]]});
 });};

// ---- plated under a black roof, 2017 ----
const PC=photo([[38,4.691],[293,3.67],[1028,.83],[1222,0]],[[420,140],[770,145],1.116],[[430,322],[920,325],.360]);
const artC=t=>{const S=studio(t,GH),{flank,plan,fill,trace,curve,line}=S,K='#0d0e10',W='#efeeea',R='#c81c22',N='#23306e';
 const box=(a,b,c,d,col)=>{const [[x0,y0],[x1,y1]]=PC(`${a},${b} ${c},${d}`);fill(col,...rect(x0,y0,x1,y1));return [(x0+x1)/2,(y0+y1)/2,Math.abs(x0-x1),Math.abs(y0-y1)];};
 flank(()=>{
  fill(K,...HIGH(1.190));fill(K,[3.02,1.150],[3.62,1.175],[3.62,1.3],[3.0,1.3]);
  // the board on the door
  let b=box(604,184,700,290,K);const [x,y,w]=b;b=box(609,205,695,262,W);
  trace(curve([[x-w*.44,y+.225],[x-w*.20,y+.262],[x-w*.26,y+.300],[x+.0,y+.272],[x+w*.26,y+.292],[x+w*.42,y+.250],[x+w*.40,y+.205],[x,y+.222],[x-w*.30,y+.208]],true),{fill:'#e8701e',line:R,w:.012});
  fit(S,'COLLECTORS',x,PC('650,195')[0][1],.034,w*.88,W);const go=t.flipped()?-1:1;fit(S,'17',x-go*.040,PC('0,234')[0][1],.180,w*.56,R,K,.006,{slant:1});fit(S,'TH',x+go*.125,PC('0,246')[0][1],.062,w*.20,K,null,0,{slant:1});fit(S,'ANNUAL',x,PC('0,268')[0][1],.026,w*.80,W);fit(S,'NATIONALS',x,PC('0,281')[0][1],.034,w*.88,W);
  // plates of the trade ahead of the door, the place and the year above them
  const put=(q,text,ink)=>{const [a,c,e,f]=box(...q);fit(S,text,a,c,f*.62,e*.84,ink,null,0,{slant:1});};
  fit(S,'PITTSBURGH, PA',PC('866,0')[0][0],PC('0,219')[0][1],.030,.33,K);fit(S,'2017',PC('866,0')[0][0],PC('0,231')[0][1],.034,.13,R);
  put([804,254,857,274,N],'RACE',W);put([861,257,907,274,R],'OILS',W);put([862,277,894,305,'#3a3b40'],'TUNE',W);{const [[a,c]]=PC('836,289');trace(curve(Array.from({length:12},(_,i)=>[a+.092*Math.cos(i*Math.PI/6),c+.042*Math.sin(i*Math.PI/6)]),true),{fill:W,line:R,w:.012});fit(S,'TIRES',a,c,.034,.12,R);}
  fit(S,'Finale',...PC('135,192')[0],.120,.36,R,'#3a0608',.004,SCRIPT);
 });
 plan(()=>{fill(K,[1.98,-1.3],[3.72,-1.3],[3.72,1.3],[1.98,1.3]);});};

// ---- blue flake over white, 2007 ----
const PD=photo([[50,4.691],[305,3.67],[1063,.83],[1262,0]],[[440,232],[780,235],1.116],[[440,447],[945,440],.360]);
const artD=t=>{const S=studio(t,GH),{flank,plan,rear,fill,trace,curve,line,disc}=S,W='#eceadf',R='#c23a26',B='#3f94c8',N='#27306c';
 const edge=PD('30,330 60,326 100,314 150,300 200,287 245,279 300,275 360,280 430,290 500,296 600,297 700,293 800,287 900,283 1000,280 1100,281 1180,288 1262,302 1300,308');
 flank(()=>{
  trace((m,l,b)=>{curve(edge.map(([x,y])=>[x,y+.040]))(m,l,b);l(-.3,-.2);l(5.4,-.2);},{fill:W});
  trace(curve(edge),{line:R,w:.046});trace(curve(edge.map(([x,y])=>[x,y-.066])),{line:B,w:.018});
  fit(S,'FOR CHARITY',...PD('655,375')[0],.105,1.20,N,null,0,{face:"Georgia,'Times New Roman',serif",font:'700'});{const [[x,y]]=PD('768,332');for(let j=0;j<8;j++){const a=j*Math.PI/4,r=j%2?.022:.048;line(N,.008,[x,y],[x+r*Math.cos(a),y+r*Math.sin(a)]);}line(N,.009,[x+.02,y-.04],[x+.06,y-.10]);}
 });
 plan(()=>{
  // a white band over roof and deck with two dark stripes in it
  for(const s of [-1,1]){fill(W,[1.98,0],[1.98,s*.40],[4.9,s*.42],[4.9,0]);line(R,.012,[1.98,s*.412],[4.9,s*.432]);fill('#5a2440',...rect(1.98,s*.125,4.9,s*.225));fill(N,...rect(1.98,s*.140,4.9,s*.210));}
  const c=2.62;for(const s of [-1,1])for(let i=0;i<4;i++)for(let j=0;j<3;j++)fill((i+j)%2?'#efece4':'#1a1c24',...rect(c-.14+i*.075,s*(.24+j*.055),c-.065+i*.075,s*(.295+j*.055)));
  for(const s of [-1,1])trace(curve([[c+.20,s*.10],[c+.14,s*.34],[c+.02,s*.38],[c-.10,s*.30],[c-.24,s*.34],[c-.12,s*.20]],true),{fill:'#d2622c',line:'#1a1c24',w:.010});
  disc('#1f2a66',c,0,.235);disc('#efece4',c,0,.215);disc('#1f2a66',c,0,.203);fit(S,'7TH',c-.125,0,.090,.18,'#efece4',null,0,T);fit(S,'ANNUAL',c-.030,0,.060,.30,'#efece4',null,0,T);fill(R,...rect(c+.02,-.30,c+.185,.30));fit(S,'COLLECTORS',c+.065,0,.056,.42,'#efece4',null,0,T);fit(S,'NATIONALS',c+.140,0,.070,.50,'#efece4',null,0,T);
 });
 rear(()=>{fill(W,[-1.3,-.2],[1.3,-.2],[1.3,PD('60,326')[0][1]],[-1.3,PD('60,326')[0][1]]);});};

// ==== the cars ====
// What gives way to the blurred disc when the wheel turns fast: all that was drawn from vertex u on.
const fast=(g,u)=>{for(let i=u;i<g.n;i++)g.v[i*STRIDE+16]+=.1;};
// The deep plated dish of the hard-tyred wheels: a lip, a trough, a middle that swells in five soft lobes round a dull axle.
const dish=(ctx,kit,{turning})=>{if(ctx.far)return;const {g,G,spec,hero,close,hi}=ctx,{CHROME,METAL,grid}=kit,c=kit.lin('#e2e5e8'),dim=c.map(v=>v*.40),n=hero?30:close?20:hi?10:8;
 for(const k of [0,1]){const R=(k?spec.tyres.rimR:spec.tyres.rimF)*.0127,X=(k?G.trackR:G.trackF)/2+(k?G.wR:G.wF)/2,y=k?G.rR:G.rF,z=k?G.zr:G.zf;
  ctx.twin(()=>{let u=0;turning(ctx,k,1,()=>{const lathe=(p,col,m=CHROME,e=n)=>g.lathe([X,y,z],p.map(([q,o])=>[q*R,o]),{segs:e,c:col,m});
   lathe([[1.03,.002],[1.0,.0085],[.965,.0095],[.93,.002],[.90,-.014]],c);if(close){lathe([[.90,-.014],[.82,-.042],[.74,-.052]],dim);lathe([[.75,-.052],[.60,-.054]],[.03,.03,.033],METAL);}
   u=g.n;grid(g,range(n,t=>{const a=t*2*Math.PI,e=1+.07*Math.cos(5*a);return (close?[[.66,-.054],[.61,-.040],[.52,-.024],[.40,-.018],[.30,-.024],[.22,-.040]]:[[.90,-.014],[.56,-.030],[.22,-.034]]).map(([q,o],i)=>[X+o,y+q*(close&&i<4?e:1)*R*Math.cos(a),z+q*(close&&i<4?e:1)*R*Math.sin(a)]);}),c,CHROME,false);
   lathe([[.23,-.040],[.20,-.040]],[.03,.03,.033],METAL,hero?18:10);lathe([[.20,-.040],[.16,-.020],[.0005,-.017]],kit.lin('#6a625c'),METAL,hero?18:10);
   if(close)for(let j=0;j<5;j++){const a=(j+.5)*2*Math.PI/5;g.lathe([X,y+.76*R*Math.cos(a),z+.76*R*Math.sin(a)],[[.013,-.050],[.010,-.040],[.0005,-.039]],{segs:hero?8:5,c:dim,m:CHROME});}
  });fast(g,u);});}};

const street=rims('street'),light=rims('street',{light:true}),rims56=(ctx,...a)=>rims('street',{cap:'#7a4a40',phase:.3})({...ctx,hero:false},...a);
export const TRIM={
 'cv-l8741':{...rebuilt(big57,'big57',{shape:{cabin:CAB},cut:plain,after:several(street,podless,frameless('#ebe9e6',1.30),sidePipe(1.36,3.24,.350,.030,.890))}),art:art1},
 'cv-l7874':{...rebuilt(own150,'own150',{shape:{trimming:['#5c0c14','#1a1a1d']},wheel:{count:0,holes:undefined},cut:p=>plain(p)||p.every(([x,y,d])=>x<.27&&y>.60&&y<.95&&d>4.70),
  after:several(steel,glazed('#8c0a18',.82),lettered('TEN YEARS',{h:.040,arc:.56,near:true}),lamps('#d01820'))}),art:art2},
 'cv-g5551':{...rebuilt(own57,'own57',{shape:{cabin:CAB,trimming:['#6e5a12','#5a4a10']},cut:plain,after:several(cleanFins,dish,wall('#eef1f4',.74,.150),podless,frameless(null,1.30),glazed('#7c6608',.82),sidePipe(1.36,3.24))}),art:art3},
 'cv-b9608':{...rebuilt(own57,'own57',{shape:{cabin:CAB,columns:11,cuts:[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.18,.34,.54,.76,1]],trimming:['#6e5a12','#5a4a10']},closed:true,cut:plain,after:several(cleanFins,dish,wall('#eef0f0',.815,.052),podless,frameless('#f4f2ee',1.30),glazed('#7c6608',.82),sidePipe(1.36,3.24),trumpets)}),art:art4},
 'cv-k3829':{...rebuilt(own55,'own55',{shape:{columns:12},cut:p=>plain(p)||inside([.88,1.0,.836,.90,2.62,2.84])(p)&&p.every(q=>q[1]<.893),after:several(dish,wall('#eceae4',.77,.170),glazed('#0a0b0d',.86),frameless(null,1.03))}),art:art5},
 'cv-r8428':{...rebuilt(own56,'own56',{cut:plain,after:several(rims56,wall('#8c4a3c',.700,.085))}),art:art6},
 'cv-blr42':{...rebuilt(wagon14,'wagon14',{shape:{arches:[[.440,-.010,0,1],[.500,-.085,0,1]]},cut:plain,after:several(street,glazed('#15171c',.86),brightPosts,nomadPipes)}),art:art7},
 'cv-22245':{...rebuilt(wagon,'wagon',{shape:{arches:[[.450,0,0,1],[.545,-.105,0,1]]},cut:smoothGate,after:several(dish,wall('#a8332e',.86,.040),frameless('#e6e3dd',1.03),nomadPipes)}),art:art8},
 'cv-b8531':{...rebuilt(wagon,'wagon',{shape:{arches:[[.450,0,0,1],[.545,-.105,0,1]]},cut:smoothGate,after:several(dish,wall('#a8332e',.86,.045),frameless('#ecd596',1.03),glazed('#15171c',.86),nomadPipes)}),art:art9},
 'cv-h9271':{...rebuilt(wagon,'wagon',{shape:{arches:[[.450,0,0,1],[.545,-.105,0,1]]},cut:smoothGate,after:several(dish,wall('#eceadf',.775,.230),frameless(null,1.03),glazed('#1a1c20',.86),nomadPipes)}),art:artA},
 'cv-l8739':{...heavy({seats:['#b9bdc2','#8d9196']},light,lettered('SPEED YEAR',{h:.046,arc:.52,arcs:[0,.5],at:.52,near:true})),art:artB},
 'cv-fcm54':{...heavy({seats:['#b5121a','#7a0c12'],cabin:{paint:'#0c0d0f'},wheel:{tone:'#2a2726'}},rims('street',{c:'#5a5450',cap:'#8a8078',light:true}),wall('#d8261e',.755,.095),glazed('#1a1c20',.82)),art:artC},
 'cv-l7868':{...heavy({seats:['#b5121a','#7a0c12']},dish),art:artD},
};// The red steel wheels of the sedan: a plain disc with a ring of round holes and a cap.
function steel(ctx,kit,{turning}){if(ctx.far)return;const {g,G,spec,hero,close,hi}=ctx,{enamel}=kit,c=kit.lin('#d01722'),dark=kit.lin('#6a0a12');
 for(const k of [0,1]){const R=(k?spec.tyres.rimR:spec.tyres.rimF)*.0127,X=(k?G.trackR:G.trackF)/2+(k?G.wR:G.wF)/2,r=k?G.rR:G.rF,z=k?G.zr:G.zf,n=hero?22:close?20:hi?12:8;
  ctx.twin(()=>{let u=0;turning(ctx,k,1,()=>{const lathe=(p,col=c,m=n)=>g.lathe([X,r,z],p.map(([q,o])=>[q*R,o]),{segs:m,c:col,m:enamel});
   u=g.n;lathe([[1.03,.002],[1.0,.0085],[.95,.0085],[.92,-.004],[.88,-.022],[.80,-.026],[.76,-.016],[.70,-.010],[.56,-.012],[.50,-.018],[.40,-.018],[.36,-.008],[.32,.012],[.22,.020],[.0005,.022]].filter((_,i)=>hi||i%2===0||i===14));
   if(close){lathe([[.885,-.0215],[.870,-.0225]],dark);lathe([[.385,-.0130],[.370,-.0095]],dark);for(let j=0;j<5;j++){const a=j*2*Math.PI/5;g.lathe([X,r+.455*R*Math.cos(a),z+.455*R*Math.sin(a)],[[.013,-.018],[.012,-.010],[.0005,-.009]],{segs:6,c:dark,m:enamel});}
    for(let j=0;j<8;j++){const a=(j+.5)*2*Math.PI/8;g.lathe([X,r+.63*R*Math.cos(a),z+.63*R*Math.sin(a)],[[.014,-.0100],[.0005,-.0098]],{segs:6,c:[.02,.004,.005],m:enamel});}}
  });fast(g,u);});}}
