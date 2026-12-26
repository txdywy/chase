// Convention cars, batch one: artwork and trim, from photographs of each car (side, and roof where there is one).
import {studio,redline,branded,glazed,several} from './roadconv-kit.js?v=1';
const BUS={front:.73,wb:2.66,rake:-.050,half:2.25,y:.52};
const SEAM=1.418,STEP=1.085,END=4.3;
const rect=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]];
export const TRIM={
 // Blue with a white cap. On each side a banner of fire that streams back from the door, over the name of the show.
 'cv-53960':{shape:{cap:[.86,.82,.72]},after:several(redline([0,1],{at:.30,w:.016}),glazed('#0a0b0d')),art(t){
  const {flank,plan,rear,fill,line,trace,blend,curve,cut,fire,fringe,disc,c}=studio(t,BUS),W='#efece2',R='#d3211b';
  flank(()=>{
   fill(W,...rect(-1,SEAM,5,2.4));fill(R,...rect(.30,SEAM+.012,3.10,SEAM+.030));
   // the wisps at its tail
   const wisp=[[2.55,1.16],[2.86,1.22],[3.06,1.345],[3.36,1.345],[3.62,1.30],[3.40,1.27],[3.22,1.245],[3.55,1.215],[3.78,1.12],[3.50,1.125],[3.26,1.085],[3.52,1.02],[3.62,.93],[3.32,.955],[3.05,.90],[2.80,.80]];
   trace(curve(wisp,true),{line:R,w:.022});trace(curve(wisp,true),{fill:blend(2.5,0,3.8,0,'#ef8a1c','#f6a81e',[1,'#fbd23a'])});
   for(const p of [[[2.70,1.10],[3.05,1.20],[3.30,1.315],[3.54,1.31]],[[2.75,1.02],[3.10,1.12],[3.40,1.175],[3.70,1.135]],[[2.7,.94],[3.02,.97],[3.30,1.02],[3.54,.96]]])trace(curve(p),{line:'#e2561a',w:.013});
   // the banner itself: silver, black, then red to yellow
   const flag=[[.98,.62],[.955,.80],[1.03,.97],[1.24,1.105],[1.55,1.155],[1.92,1.10],[2.30,1.05],[2.62,1.10],[2.90,1.245],[2.86,1.115],[3.00,1.10],[3.12,1.13],[2.98,.99],[2.74,.845],[2.40,.715],[2.05,.655],[1.70,.675],[1.38,.775],[1.17,.80],[1.05,.735]];
   trace(curve(flag,true),{line:'#d9d7cf',w:.056});trace(curve(flag,true),{line:'#17181c',w:.036});
   trace(curve(flag,true),{fill:blend(.95,0,3.0,0,'#d6231c','#dd3a1d',[.62,'#ee7a1c'],[1,'#fbd130'])});
   trace(curve([[1.10,.90],[1.30,1.04],[1.56,1.09],[1.92,1.03],[2.30,.98],[2.66,1.03]]),{line:'#f6b53a',w:.010});
   cut('15th ANNUAL',1.83,.895,.150,'#f3efe4','#17181c',.013,{slant:1,squash:.92});
   // speed lines ahead of it
   for(let j=0;j<5;j++)fill('#e7e5de',...rect(.80,.86+j*.044,.98-.004*j,.878+j*.044));
   cut('15th Annual',1.44,.560,.060,'#c4c7cc','#122a5a',.004,{slant:1});cut("Collector's Convention",1.86,.478,.066,'#c4c7cc','#122a5a',.004,{slant:1});
  });
  rear(()=>fill(W,...rect(-1,SEAM+.03,1,2.4)));
  plan(()=>{const both=t.sides;
   fill(W,...rect(-1,-1,5,1));both(s=>fill(R,[.42,s*.800],[3.10,s*.800],[3.10,s*.788],[.42,s*.788]));
   // the emblem: a star over two flames, with the number of the show
   const x=1.42;for(const s of [-1,1])fire(null,[[[[x+.10,s*.16],[x-.02,s*.38],[x-.22,s*.44],[x-.36,s*.40],[x-.62,s*.52]],.17],[[[x+.04,s*.20],[x+.02,s*.50],[x-.12,s*.60],[x-.34,s*.62]],.14],[[[x,s*.12],[x-.24,s*.26],[x-.44,s*.22],[x-.70,s*.28]],.13]],[{line:R,w:.022},{fill:blend(x-.7,0,x+.1,0,'#f9cf3b','#ea7a1d')}]);
   const star=k=>Array.from({length:10},(_,i)=>{const a=i*Math.PI/5,r=(i%2?.17:.42)*k;return [x-r*Math.cos(a),r*Math.sin(a)];});
   fill('#1d1f25',...star(1.06));fill('#a9adb3',...star(1));fill('#24439b',...star(.72));
   cut('15',x-.02,0,.30,'#f4f1e6','#17181c',.016,{slant:1,turn:-Math.PI/2});
   cut('COLLECTORS CONVENTION',x+.40,0,.062,'#1c1d22',null,0,{squash:.84,turn:-Math.PI/2});cut('IRVINE, CA  OCTOBER 2001',x+.52,0,.044,'#1c1d22',null,0,{turn:-Math.PI/2});
  });
 }},
 // Black under a plated cap. A mural in blues along the flank: a long show coupe at the back, a fastback ahead of it.
 'cv-b9887':{shape:{cap:[.58,.62,.66]},after:several(branded('HOT WHEELS'),glazed('#08090a')),art(t){
  const {flank,plan,rear,fill,line,trace,blend,curve,cut,disc,c,X,Y,M}=studio(t,BUS),CH='#c9cfd5';
  flank(()=>{
   fill(CH,...rect(-1,SEAM,5,2.4));
   const box=[[.36,1.075],[1.17,1.10],[1.17,1.405],[4.02,1.405],[4.02,.62],[3.0,.62],[2.90,.40],[1.24,.40],[1.24,.60],[.50,.62],[.36,.76]];
   fill(blend(0,1.42,0,.40,'#1b57c4','#1a4bb4',[.55,'#1f2f86'],[1,'#2a1550']),...box);
   c.save();c.beginPath();box.forEach((p,i)=>c[i?'lineTo':'moveTo'](X(p[0]),Y(p[1])));c.clip();
   // light trails
   for(const [a,y,b,z,w,o] of [[1.2,1.33,4.0,1.21,.030,.5],[1.2,1.26,4.0,1.30,.016,.7],[1.2,1.18,3.4,1.10,.022,.45],[.4,1.02,2.0,1.10,.018,.6],[1.6,1.385,4.0,1.35,.010,.8],[.4,.90,1.6,.98,.012,.5],[2.0,1.02,4.0,.80,.016,.35]]){c.globalAlpha=o;trace((m,l)=>{m(a,y);l(b,z);},{line:'#58b4f0',w});}
   c.globalAlpha=1;
   // the show coupe: nose towards the front, low roof far back
   const A=[[2.14,.72],[2.16,.80],[2.32,.92],[2.62,1.03],[2.98,1.10],[3.16,1.20],[3.42,1.285],[3.70,1.285],[3.90,1.20],[4.06,1.06],[4.10,.86],[4.04,.70],[3.70,.64],[3.40,.62],[2.80,.60],[2.34,.62]];
   trace(curve(A,true),{line:'#0f2c78',w:.026});trace(curve(A,true),{fill:blend(0,1.29,0,.60,'#d9f0fb','#7cc4ee',[.55,'#3f93d8'],[1,'#1c4fa6'])});
   trace(curve([[3.08,1.105],[3.24,1.205],[3.46,1.255],[3.66,1.245],[3.78,1.14],[3.50,1.075],[3.24,1.075]],true),{fill:'#12265c'});trace(curve([[3.12,1.12],[3.30,1.205],[3.46,1.235]]),{line:'#8fd0f2',w:.010});
   trace(curve([[2.20,.80],[2.50,.90],[2.90,.965],[3.40,1.0],[3.98,.98]]),{line:'#e9f7fd',w:.016});trace(curve([[2.30,.72],[2.70,.80],[3.30,.83],[4.0,.80]]),{line:'#153a86',w:.014});
   for(const w of [2.78,3.82]){disc('#0b1530',w,.64,.118);disc('#c9e6f5',w,.64,.082);for(let j=0;j<5;j++){const a=j*1.2566;trace((m,l)=>{m(w,.64);l(w+.08*Math.cos(a),.64+.08*Math.sin(a));},{line:'#1c3a78',w:.018});}disc('#1c3a78',w,.64,.018);}
   trace(curve([[2.15,.735],[2.27,.70],[2.42,.665]]),{line:'#0b1530',w:.034});disc('#f1fafd',2.30,.80,.028);
   // the fastback ahead
   const B=[[.62,.84],[.66,.93],[.98,.975],[1.18,.99],[1.36,1.085],[1.58,1.10],[1.86,1.02],[2.02,.975],[2.06,.86],[1.98,.76],[1.5,.71],[.9,.71],[.66,.76]];
   trace(curve(B,true),{line:'#0f2c78',w:.022});trace(curve(B,true),{fill:blend(0,1.10,0,.70,'#4fb0ea','#2f86d2',[1,'#1b4a9e'])});
   trace(curve([[1.22,.985],[1.38,1.062],[1.56,1.072],[1.68,1.0],[1.45,.975]],true),{fill:'#0c1c48'});fill('#d9f0fb',[.70,.955],[1.16,.985],[1.16,1.0],[.74,.972]);fill('#d9f0fb',[.80,.920],[1.90,.955],[1.90,.967],[.80,.934]);
   for(const w of [.92,1.76]){disc('#0b1530',w,.735,.085);disc('#8fcdee',w,.735,.054);disc('#0b1530',w,.735,.020);}
   c.restore();
   // the years of the hall, set round an arc
   const T='1968 · 1974 · 1975 · 2003 ·',n=T.length;for(let i=0;i<n;i++){const a=2.30-(i/(n-1))*2.75,cx=2.42,cy=.92,r=.40,f=t.flipped();const k=f?a:Math.PI-a;const px=cx+(f?1:1)*(-r)*Math.cos(k)*1,py=cy+r*Math.sin(k);cut(T[i],px,py,.066,'#cfe4f2',null,0,{turn:f?-(a-Math.PI/2):(Math.PI/2-(Math.PI-k)),font:'700'});}
  });
  rear(()=>fill(CH,...rect(-1,SEAM+.03,1,2.4)));
  plan(()=>{fill(CH,...rect(-1,-1,5,1));
   const K='#101114';for(const [w,x,s] of [['HALL OF FAME',.74,.105],['SUNDAY,',.96,.072],['OCTOBER 5TH',1.08,.072],['2003',1.25,.125]])cut(w,x,0,s,'#f6f7f8',K,.014,{turn:-Math.PI/2});
  });
 }},
 // Deep red metalflake under pearl. Flames lick back from the front wheel; the wing is black.
 'cv-r8434':{shape:{shelf:[.86,.82,.70],cap:[.010,.010,.012]},after:glazed('#0a0b0d'),art(t){
  const {flank,plan,rear,fill,trace,blend,curve,cut,fire,fringe,disc,c}=studio(t,BUS),W='#efeade',K='#17171a';
  flank(()=>{
   fill(W,...rect(-1,STEP+.012,5,2.4));fill(K,...rect(3.42,SEAM+.034,5,2.4));fill(K,[2.96,SEAM+.034],[3.43,SEAM+.034],[3.43,1.66]);
   const G=blend(.7,0,3.45,0,'#f3b13d','#ef9a32',[.45,'#e56a22'],[1,'#b51f1c']);
   // the solid heart over the arch, then five licks
   fire([[.45,.74],[.56,.87],[.74,.985],[.96,1.040],[1.16,.99],[1.24,.84],[1.20,.62],[1.26,.42],[1.10,.33],[1.02,.44],[1.06,.60],[.96,.70],[.62,.70]],[
    [[[1.05,.955],[1.50,.930],[1.95,1.005],[2.40,1.010],[2.90,.985],[3.46,1.045]],.105],[[[1.14,.86],[1.55,.800],[2.05,.875],[2.55,.870],[3.0,.830],[3.44,.865]],.100],
    [[[1.14,.72],[1.62,.660],[2.10,.735],[2.55,.740],[2.90,.700],[3.22,.725]],.095],[[[1.16,.57],[1.60,.530],[2.02,.590],[2.40,.595],[2.72,.565],[2.86,.580]],.080],[[[1.16,.44],[1.55,.410],[1.95,.455],[2.30,.450],[2.56,.425]],.062]],
    [{line:'#b5221c',w:.030},{line:'#f0c04c',w:.014},{fill:G}]);
   cut('24th Annual Collectors Convention',2.42,1.255,.118,'#f6f3ea',K,.022,{squash:.86,turn:0,font:'italic 700',face:"'Brush Script MT','Segoe Script','Snell Roundhand',cursive,serif"});
  });
  rear(()=>{fill(W,...rect(-1,STEP+.045,1,SEAM+.05));fill(K,...rect(-1,SEAM+.05,1,2.4));});
  plan(()=>{
   fill(W,...rect(-1,-1,5,1));fill(K,...rect(3.44,-1,5,1));
   const x=1.36,R='#b9231f';
   // the emblem: a board, a wheel, silver flames to both sides
   for(const s of [-1,1]){const f=[[.62,s*.10],[.80,s*.30],[1.10,s*.40],[1.36,s*.52],[1.72,s*.56],[2.36,s*.70],[2.02,s*.50],[1.80,s*.44],[2.30,s*.42],[2.62,s*.48],[2.20,s*.30],[1.72,s*.26],[1.40,s*.20]];trace(curve(f,true),{line:R,w:.022});trace(curve(f,true),{fill:'#b7b9bc'});}
   const board=[[.52,0],[.80,-.13],[1.5,-.20],[2.3,-.13],[2.66,0],[2.3,.13],[1.5,.20],[.80,.13]];trace(curve(board,true),{line:'#4b4d52',w:.012});trace(curve(board,true),{fill:blend(0,-.2,0,.2,'#8d9095','#e8e9ea',[1,'#8d9095'])});
   disc('#141417',x+.44,0,.335);disc('#c8cacd',x+.44,0,.20);for(let j=0;j<5;j++){const a=j*1.2566+.3;trace((m,l)=>{m(x+.44+.05*Math.cos(a),.05*Math.sin(a));l(x+.44+.18*Math.cos(a),.18*Math.sin(a));},{line:'#4b4d52',w:.05});}disc('#141417',x+.44,0,.04);
   cut('LOS ANGELES, CA',x+.72,0,.070,'#f4f1ea',R,.012,{turn:-Math.PI/2});
   cut('24th Annual',x+.09,0,.092,'#f4f1ea',R,.014,{slant:1,turn:-Math.PI/2});cut('COLLECTORS',x-.06,0,.110,'#f4f1ea',R,.016,{slant:1,turn:-Math.PI/2});cut('CONVENTION',x-.21,0,.110,'#f4f1ea',R,.016,{slant:1,turn:-Math.PI/2});cut('OCTOBER 13-17 2010',x-.36,0,.050,R,null,0,{turn:-Math.PI/2});
  });
 }},
 // Pink under candy purple, panelled like a lowrider: ribbons of yellow and blue round every field, flames inside.
 'cv-fcm56':{shape:{rivet:[.42,.46,.72],shelf:[.088,.003,.050],cap:[.088,.003,.050]},after:several(redline([0,1]),glazed('#0a0b0d')),art(t){
  const {flank,plan,rear,fill,trace,blend,curve,cut,fringe,c}=studio(t,BUS),P='#54093f',Yl='#e9d22c',B='#3a59b4',O='#f0a35c',PK='#d8386f';
  const ring=(pts,inset)=>{const cx=pts.reduce((a,p)=>a+p[0],0)/pts.length,cy=pts.reduce((a,p)=>a+p[1],0)/pts.length;return pts.map(([x,y])=>[x+Math.sign(cx-x)*inset*1.0,y+Math.sign(cy-y)*inset]);};
  const soft=(pts,r=.05)=>(m,l,b)=>{const n=pts.length;for(let i=0;i<n;i++){const p=pts[(i+n-1)%n],q=pts[i],s=pts[(i+1)%n],u=(a,z)=>{const L=Math.hypot(z[0]-a[0],z[1]-a[1]),k=Math.min(r,L/2)/L;return [a[0]+(z[0]-a[0])*k,a[1]+(z[1]-a[1])*k];},e=u(q,p),f=u(q,s);if(!i)m(...e);else l(...e);b(...q,...q,...f);}l(...[(()=>{const q=pts[0],p=pts[n-1],L=Math.hypot(p[0]-q[0],p[1]-q[1]),k=Math.min(r,L/2)/L;return [q[0]+(p[0]-q[0])*k,q[1]+(p[1]-q[1])*k];})()][0]);};
  const field=(pts,lines,r)=>{for(const [k,col,w] of lines)trace(soft(ring(pts,k),r),{line:col,w});};
  const fire=(x0,x1,hi,lo,col,edge,n=4)=>fringe(x0,x1,hi,lo,n,[{line:edge,w:.012},{fill:col}]);
  flank(()=>{
   fill(P,...rect(-1,STEP+.02,5,2.4));fill(Yl,...rect(.0,STEP+.004,4.1,STEP+.030));fill(O,...rect(.0,STEP-.018,4.1,STEP+.004));
   // the upper fields
   const U1=[[1.20,1.355],[3.06,1.355],[3.22,1.155],[1.20,1.155]],U2=[[3.14,1.355],[3.90,1.355],[3.90,1.155],[3.30,1.155]];
   for(const u of [U1,U2])field(u,[[0,Yl,.024],[.026,'#3f9fc6',.012]],.04);
   fire(1.28,3.02,1.31,1.20,blend(1.28,0,3.02,0,'#ecd63a','#ef8f7a',[1,'#7a3fa0']),'#4c74c8',2);fire(3.34,3.86,1.31,1.20,blend(3.34,0,3.86,0,'#ecd63a','#7a3fa0'),'#4c74c8',1);
   // the lower fields
   const L1=[[1.24,1.02],[3.06,1.02],[2.74,.60],[1.24,.66]],L2=[[3.13,1.02],[3.44,1.02],[3.44,.66],[2.90,.62]],L3=[[.18,1.00],[1.02,1.00],[1.02,.80],[.18,.80]];
   for(const u of [L1,L2,L3])field(u,[[0,Yl,.012],[.022,'#f0b38a',.010],[.040,B,.014],[.058,Yl,.010]],.05);
   fire(1.34,2.90,.945,.675,blend(1.34,0,2.90,0,'#ecd63a','#f3a87e',[.7,'#ee8f8f'],[1,'#e2607e']),'#5f49b0',3);fire(3.02,3.38,.93,.70,blend(3.0,0,3.4,0,'#f3a87e','#e2607e'),Yl,2);fire(.30,.94,.945,.85,blend(.3,0,.94,0,'#f3a87e','#8b52b8'),B,2);
   // wedges down to the sill
   for(const [a,z,y0,y1] of [[1.26,2.74,.575,.545],[1.26,2.62,.510,.490],[1.26,2.50,.450,.435]]){fill(Yl,[a,y0+.012],[z,y1+.004],[a,y1-.030]);fill('#ef8f7a',[a,y0],[z-.14,y1],[a,y1-.020]);}
   for(let j=0;j<4;j++){trace(soft(rect(1.36+j*.36,.232,1.62+j*.36,.272),.02),{line:Yl,w:.008});}
   trace(curve([[.10,.66],[.30,.70],[.36,.56],[.28,.42]]),{line:Yl,w:.012});trace(curve([[.13,.63],[.27,.66],[.32,.55],[.25,.44]]),{line:B,w:.010});
   for(let j=0;j<8;j++)trace((m,l)=>{m(3.54,.708+j*.0385);l(3.90,.708+j*.0385);},{line:Yl,w:.006});trace((m,l)=>{m(3.98,1.02);l(3.98,.50);l(3.40,.50);},{line:Yl,w:.008});
   // the fences
   fill(PK,[3.62,SEAM+.02],[3.98,SEAM+.02],[4.10,1.60]);trace((m,l)=>{m(3.58,SEAM+.012);l(4.0,SEAM+.012);l(4.12,1.64);l(3.58,SEAM+.012);},{line:Yl,w:.012});
  });
  rear(()=>{fill(P,...rect(-1,STEP+.05,1,2.4));fill(Yl,...rect(-1,STEP+.034,1,STEP+.060));});
  plan(()=>{const both=t.sides;
   fill(P,...rect(-1,-1,5,1));
   both(s=>{
    const q=pts=>pts.map(([x,y])=>[x,s*y]),L=q([[1.02,.40],[2.92,.40],[2.92,.05],[1.02,.05]]),N=q([[.62,.36],[.92,.38],[.92,.05],[.55,.05]]),E=q([[2.99,.40],[3.30,.34],[3.36,.12],[2.99,.05]]),O2=q([[.95,.72],[3.24,.76],[3.0,.45],[.95,.45]]);
    for(const u of [L,N,E])field(u,[[0,Yl,.022],[.024,'#e4662f',.010],[.042,B,.016]],.05);field(O2,[[0,'#6fc08a',.010],[.022,Yl,.010],[.044,'#e4662f',.010],[.066,B,.010]],.05);
    fire(1.12,2.84,s>0?.345:-.105,s>0?.105:-.345,blend(1.12,0,2.84,0,'#f0dc3e','#f3a07e',[.65,'#ec7f9f'],[1,'#8a4fc0']),'#4c8fc8',3);
    fire(.62,.87,s>0?.31:-.11,s>0?.11:-.31,'#efe9ee',B,2);fire(3.05,3.28,s>0?.30:-.12,s>0?.12:-.30,'#efe9ee',B,2);
   });
   // the board in the wing
   trace(soft(rect(3.50,-.66,4.06,.66),.05),{line:Yl,w:.014});trace(soft(rect(3.53,-.63,4.03,.63),.05),{line:'#e4662f',w:.008});
   const T={turn:-Math.PI/2};cut('31',3.79,.47,.24,'#e87fb8',Yl,.012,{...T,slant:1});cut('ANNUAL',3.67,-.16,.070,'#7fd0e0',null,0,T);cut('COLLECTORS CONVENTION',3.79,-.16,.064,Yl,null,0,{...T,squash:.86});cut('LOS ANGELES · OCT 4-8 2017',3.91,-.16,.052,O,null,0,{...T,squash:.86});
  });
 }},
 // Black with a silver cap, for the casting's twenty-fifth year: a fire that runs from the front wheel to the tail.
 'cv-gxj12':{shape:{cap:[.62,.63,.62]},after:several(redline([0,1]),glazed('#0a0b0d')),art(t){
  const {flank,plan,rear,fill,trace,blend,curve,cut,fire}=studio(t,BUS),W='#cdcfcd',R='#d9271e',Yl='#f6cf26';
  flank(()=>{
   fill(W,...rect(-1,SEAM,5,2.4));
   // the fire behind the banner, red over yellow
   fire([[.86,.44],[.92,.62],[1.10,.80],[1.42,.94],[1.9,.98],[2.5,.96],[2.9,.98],[2.84,.80],[2.2,.60],[1.6,.47],[1.10,.40]],[[[[1.10,.78],[1.40,.96],[1.70,1.04],[1.86,1.16]],.14],[[[1.50,.90],[1.84,1.04],[2.08,1.10],[2.20,1.27]],.16],[[[2.0,.95],[2.40,1.12],[2.74,1.14],[3.10,1.13],[3.36,1.22],[3.72,1.235]],.20],[[[2.5,.92],[2.9,1.02],[3.2,1.02],[3.40,1.10],[3.52,1.20]],.12],[[[1.1,.46],[1.5,.41],[1.8,.44],[2.2,.45],[2.50,.55]],.09]],[{fill:R}]);
   fire(null,[[[[.96,.50],[1.12,.76],[1.44,.92],[1.66,.955],[1.84,1.06]],.085],[[[1.60,.88],[1.96,.98],[2.16,1.03],[2.30,1.12]],.080],[[[2.1,.92],[2.52,1.06],[2.80,1.045],[2.98,1.06],[3.40,1.13]],.075],[[[1.16,.45],[1.52,.43],[1.84,.47],[2.2,.50]],.050]],[{fill:Yl}]);
   const flag=[[.98,.47],[1.04,.64],[1.24,.80],[1.60,.895],[2.10,.915],[2.60,.955],[2.92,1.06],[3.13,1.235],[3.10,1.05],[2.92,.88],[2.72,.835],[2.86,.80],[3.10,.905],[3.0,.74],[2.70,.62],[2.30,.555],[1.80,.520],[1.40,.475]];
   trace(curve(flag,true),{line:'#eceae4',w:.036});trace(curve(flag,true),{fill:R});
   cut('35th ANNUAL',1.96,.725,.200,Yl,'#a31712',.010,{slant:1,squash:.90});
   for(let j=0;j<5;j++)fill('#d8d6cf',...rect(.62,.86+j*.042,.80,.878+j*.042));
   cut('35TH ANNUAL COLLECTORS CONVENTION • LA, CA • OCT 6-10, 2021',1.98,.395,.044,'#e6e4de',null,0,{squash:.80});
   cut('25',3.22,.745,.150,'#f1efe9','#2a2b30',.006,{slant:1,squash:1.12});cut('1996 - 2021',3.30,.628,.054,Yl,null,0,{squash:1.05});
  });
  rear(()=>fill(W,...rect(-1,SEAM+.03,1,2.4)));
  plan(()=>{const K='#17181c',T={turn:-Math.PI/2};
   fill(W,...rect(-1,-1,5,1));
   fire(null,[-1,1].flatMap(s=>[[[[2.3,s*.10],[2.1,s*.40],[1.8,s*.42],[1.5,s*.36],[1.1,s*.50]],.20],[[[2.36,s*.22],[2.3,s*.52],[2.0,s*.62],[1.6,s*.62]],.16]]),[{line:K,w:.030},{fill:blend(1.1,0,2.4,0,Yl,R)}]);
   cut('25 YEARS',1.55,0,.150,'#f1efe9',K,.018,{...T,slant:1});cut('VOLKSWAGEN DRAG BUS',1.80,0,.072,K,null,0,{...T,squash:.84});cut('1996 - 2021',1.93,0,.062,R,null,0,T);
  });
 }},
};
