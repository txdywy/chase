// Convention cars, set x: Chargers, Barracudas and their kin. Artwork, trim and shape from photographs of each car; words and emblems are this game's own.
import {STRIDE} from './mesh.js?v=5';
import {studio,redline,several} from './roadconv-kit.js?v=1';
import {clubTools} from './roadclub.js?v=5';
import {bare,rims,wall,lettered,windowFrame,raised} from './roadhouse.js?v=1';
import {recoat,sift} from './road100-fine.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const alike=(a,b)=>b.every((v,j)=>Math.abs(v-a[j])<.0015); // (a may be a colour with its material)
const lin=h=>[1,3,5].map(i=>(parseInt(h.slice(i,i+2),16)/255)**2.2);
const all=(p,a,b,c,e,f,h)=>p.every(([x,y,d])=>x>=a&&x<=b&&y>=c&&y<=e&&d>=f&&d<=h);
const box=(...b)=>p=>all(p,...b),any=(...f)=>(...a)=>f.some(q=>q(...a));
const inked=(...cs)=>(p,c)=>cs.some(q=>alike(c,q));
const STEEL=[.62,.63,.64];
// everything the base car drew on its wheels: what lies inside the tyre, outboard
const wheels=(front,wb,r=.33)=>p=>p.every(([x,y,d])=>x>.60&&[front,front+wb].some(a=>Math.hypot(d-a,y-.32)<r));
// dyed glass; n: how dense
const glass=(col,n=.95)=>(ctx,{GLASS})=>{const {g}=ctx,c=lin(col);for(let k=0;k<g.v.length;k+=STRIDE)if(g.v[k+9]===GLASS[0]&&g.v[k+10]===GLASS[1]){for(let j=0;j<3;j++)g.v[k+6+j]=c[j];g.v[k+11]=n;}};
// a licence plate of its own in place of the base's
const plate=(y,d,text,ink='#e6e4dc',field='#101114',w=.24,h=.076)=>(ctx,kit,{tag})=>{if(ctx.hero)tag(ctx,y,d(ctx),1,text,lin(field),lin(ink),w,h);};

// ---- drawing ----
const UP=-Math.PI/2; // letters on a lid that are read from behind the car
const SERIF={face:'Georgia,"Times New Roman",serif'},SCRIPT={font:'italic 700',face:'"Brush Script MT","Segoe Script","Comic Sans MS",cursive'};
// a sheet through rows of places, facing out
const ctxGrid=(ctx,rows,c,m)=>{const {g}=ctx,n=rows[0].length,a=g.n;rows.forEach((r,i)=>r.forEach((p,j)=>{const u=rows[Math.min(rows.length-1,i+1)][j],v=rows[Math.max(0,i-1)][j],s=r[Math.min(n-1,j+1)],q=r[Math.max(0,j-1)],e=u.map((w,z)=>w-v[z]),f=s.map((w,z)=>w-q[z]);let N=[e[1]*f[2]-e[2]*f[1],e[2]*f[0]-e[0]*f[2],e[0]*f[1]-e[1]*f[0]];const l=Math.hypot(...N)||1,k=N[1]<0?-l:l;N=N.map(w=>w/k);g.add(p,N,c,m);}));for(let i=0;i<rows.length-1;i++)for(let j=0;j<n-1;j++){const p=a+i*n+j;g.quad(p,p+1,p+n+1,p+n);}};
const start=(t,o)=>{
 const k=studio(t,o),{c,X,Y,M,trace,curve,fill,cut}=k;
 // a stroke along points that swells to w and runs out at its ends; a, b: how blunt the two ends are
 const swash=(col,w,pts,a=.05,b=.05,peak=.45)=>{
  const n=pts.length,P=i=>pts[Math.max(0,Math.min(n-1,i))],at=u=>{const s=Math.min(n-1.0001,u*(n-1)),i=Math.floor(s),f=s-i,[p,q,r,z]=[P(i-1),P(i),P(i+1),P(i+2)];return [0,1].map(m=>.5*(2*q[m]+(r[m]-p[m])*f+(2*p[m]-5*q[m]+4*r[m]-z[m])*f*f+(3*q[m]-p[m]-3*r[m]+z[m])*f**3));};
  const l=[],r=[],N=8*n;for(let i=0;i<=N;i++){const u=i/N,[x,y]=at(u),[e,f]=at(Math.max(0,u-.01)),[g,h]=at(Math.min(1,u+.01)),q=Math.hypot(g-e,h-f)||1,k=w/2*(u<peak?mix(a,1,smooth(u/peak)**.7):mix(b,1,smooth((1-u)/(1-peak))**.7));l.push([x-(h-f)/q*k,y+(g-e)/q*k]);r.push([x+(h-f)/q*k,y-(g-e)/q*k]);}
  fill(col,...l,...r.reverse());
 };
 // lettering made to fill a width, whatever face the device has
 const fit=(text,x,y,size,width,col,edge,w,q={})=>{c.save();c.font=(q.slant?'italic ':'')+(q.font||'900')+' '+size*M*1.38+'px '+(q.face||'Arial, Helvetica, sans-serif');const s=width*M/c.measureText(text).width;c.restore();cut(text,x,y,size,col,edge,w,{...q,squash:s});};
 const shape=(pts,s)=>trace(curve(pts,true),s),oval=(x,y,a,b,col,line,w)=>trace((m,l)=>{for(let i=0;i<=40;i++){const q=i/20*Math.PI;(i?l:m)(x+a*Math.cos(q),y+b*Math.sin(q));}},{fill:col,line,w});
 const rect=(col,a,b,d,e)=>fill(col,[a,b],[d,b],[d,e],[a,e]);
 return {...k,swash,fit,shape,oval,rect,dir:()=>t.flipped()?-1:1};
};
// pixels of an enlarged photograph -> metres: [pixel, distance] of two places along the car, [pixel, height] of two up it
const plot=([a,b],[c,d],[e,f],[g,h])=>(x,y)=>[b+(x-a)*(d-b)/(c-a),f+(y-e)*(h-f)/(g-e)],run=(P,s)=>s.split(' ').map(q=>P(...q.split(',').map(Number)));
// a small banner that streams back from x0 to x1 (the mark of the shows, in a shape of this game's own)
const streamer=(k,x0,x1,y,h,cols,edge)=>{const L=x1-x0,p=(u,v)=>[x0+L*u,y+h*(v+.12*Math.sin(u*5+.5))],l=[[0,-.30],[.02,.30],[.22,.46],[.50,.40],[.74,.50],[1,.86],[.86,.34],[.98,.16],[.80,.02],[.92,-.30],[.66,-.34],[.30,-.44]].map(q=>p(...q));k.shape(l,{line:edge||cols[0],w:edge?.014:.002});k.shape(l,{fill:k.blend(x0,y,x1,y,...cols)});};
// the emblem of a show for a roof or a lid: an oval a wide and b high in a comb of flames, with words [text, up, size, width, colour, edge]
const crest=(k,d,x,a,b,{field,ring,flames,n=22,reach=.24,words=[],turn=UP})=>{
 const spot=turn===UP?(u,v)=>[d-v,x+u]:turn?(u,v)=>[d+v,x-u]:(u,v)=>[d+u*k.dir(),x+v];
 if(flames)flames.forEach((col,i)=>{const q=i?.86:1;k.trace((m,l,z)=>{for(let j=0;j<=n;j++){const e=j/n*2*Math.PI,f=(j+.5)/n*2*Math.PI,g=(j+.75)/n*2*Math.PI,r=1.04*q,o=(1+reach*(j%2?1:.62)*(1+.35*Math.abs(Math.cos(e))))*q+.02*i;const p=spot(a*r*Math.cos(e),b*r*Math.sin(e));if(!j)m(...p);else l(...p);if(j<n)z(...spot(a*r*1.05*Math.cos(f),b*r*1.05*Math.sin(f)),...spot(a*o*.92*Math.cos(f),b*o*.92*Math.sin(f)),...spot(a*o*Math.cos(g+.10),b*o*Math.sin(g+.10)));}},{fill:col});});
 const ov=(r,f)=>k.trace((m,l)=>{for(let j=0;j<=44;j++){const e=j/22*Math.PI;(j?l:m)(...spot(a*r*Math.cos(e),b*r*Math.sin(e)));}},{fill:f});
 if(ring)ov(1,ring);if(field)ov(.93,field);for(const [text,v,size,width,col,edge,o={}] of words)k.fit(text,...spot(o.u||0,v),size,width,col,edge,edge?.010:0,{turn,...o});
};
// a wheel of n narrow windows round a flat face, in a broad flat lip: silver, not plated
const windows=({n=10,c='#c9c8c2',cap='#9c9b95',a=.42,b=.76,lip=.86})=>(ctx,kit,{turning})=>{
 if(ctx.far)return;const {g,G,spec,hero,close,hi}=ctx,{C,enamel,grid,range}=kit,pale=lin(c),m=C(.30,.55,.55);
 for(const k of [0,1]){const R=(k?spec.tyres.rimR:spec.tyres.rimF)*.0127,X=(k?G.trackR:G.trackF)/2+(k?G.wR:G.wF)/2,r=k?G.rR:G.rF,z=k?G.zr:G.zf,lathe=(p,q,w,s)=>g.lathe([X,r,z],p.map(([u,o])=>[u*R,o]),{segs:s,c:q,m:w});
  ctx.twin(()=>{const v=g.n;let i0=v,i1=v;turning(ctx,k,1,()=>{
   lathe(hi?[[1.03,.002],[1.015,.010],[.97,.011],[.92,.007],[lip,-.012],[b,-.018]]:[[1.03,.002],[.97,.011],[b,-.018]],pale,m,hero?44:close?26:12);
   if(hi)lathe([[b+.03,-.040],[.0005,-.040]],[.012,.012,.014],enamel,hero?24:12);
   i0=g.n;for(let j=0;j<n;j++){const e=j*2*Math.PI/n,at=(q,s,o)=>[X+o,r+q*R*Math.cos(e+s),z+q*R*Math.sin(e+s)];
    grid(g,(close?[a,mix(a,b,.25),mix(a,b,.6),mix(a,b,.88),b]:[a,b]).map((q,i,l)=>{const t=i/(l.length-1),w=Math.PI/n*mix(1.02,1.0,t)*(close?[1,.62,.44,.52,1][i]:.5);return (hi?[[-1,-.026],[-.8,0],[.8,0],[1,-.026]]:[[-1,0],[1,0]]).map(([s,o])=>at(q,s*w,-.018+.004*(1-t)+o*(close&&(i===0||i===4)?.1:1)));}),pale,m);}
   i1=g.n;lathe([[a+.03,-.022],[a,-.013],[.34,-.010],[.22,.002],[.17,.004],[.165,.010]],pale,m,hero?28:close?16:8);lathe([[.165,.010],[.0005,.012]],lin(cap),m,hero?20:close?12:6);
   if(close)for(let j=0;j<5;j++){const e=(j+.5)*Math.PI*.4;g.lathe([X,r+.27*R*Math.cos(e),z+.27*R*Math.sin(e)],[[.0095,-.006],[.0085,.004],[.0005,.005]],{segs:6,c:pale,m});}
  });for(let i=i0;i<i1;i++)g.v[i*STRIDE+16]+=.1;});}
};

// a deep plain dish behind a bright lip, a pin in its middle
const dish=({lip='#d8b070',bowl='#6b4522',pin='#d5d7d9'}={})=>(ctx,kit,{turning})=>{
 if(ctx.far)return;const {g,G,spec,hero,close,hi}=ctx,{CHROME,METAL,C}=kit;
 for(const k of [0,1]){const R=(k?spec.tyres.rimR:spec.tyres.rimF)*.0127,X=(k?G.trackR:G.trackF)/2+(k?G.wR:G.wF)/2,r=k?G.rR:G.rF,z=k?G.zr:G.zf,lathe=(p,q,w,s=hero?44:close?26:hi?14:9)=>g.lathe([X,r,z],p.map(([u,o])=>[u*R,o]),{segs:s,c:q,m:w});
  ctx.twin(()=>{const v=g.n;let a=v,b=v;turning(ctx,k,1,()=>{
   lathe(hi?[[1.03,.002],[1.015,.011],[.97,.013],[.93,.008],[.905,-.004]]:[[1.03,.002],[.97,.013],[.905,-.004]],lin(lip),CHROME);
   lathe(hi?[[.905,-.004],[.86,-.045],[.83,-.060],[.80,-.062]]:[[.905,-.004],[.80,-.062]],lin(bowl),CHROME);lathe([[.80,-.062],[.60,-.058],[.36,-.050],[.30,-.040],[.20,-.036]].filter((_,i)=>hi||i%2===0),lin(bowl).map(q=>q*.7),METAL);
   a=g.n;for(let j=0;j<8;j+=close?1:2){const e=j*Math.PI/4;g.lathe([X,r+.66*R*Math.cos(e),z+.66*R*Math.sin(e)],[[.0145,-.0585],[.0005,-.0580]],{segs:hero?12:close?8:4,c:[.012,.010,.009],m:C(.42,.1,.35)});}
   b=g.n;lathe([[.20,-.036],[.13,-.034],[.11,-.010],[.095,-.004],[.0005,-.003]],lin(pin),METAL,hero?20:close?12:6);
  });for(let i=a;i<b;i++)g.v[i*STRIDE+16]+=.1;});}
};

// ==== the Charger of 1969 and 1968 ====
const CH={front:1.020,wb:2.972,half:2.958,y:1};
const CHSILL=(p,c)=>p.every(([x,y,d])=>x>.8&&y>.24&&y<.30&&d>1.38&&d<3.6);
const CHOFF=any(box(0,.75,.24,.40,4.9,9),box(.84,1.1,.90,1.06,1.80,2.02),box(.70,1.2,.61,.71,4.66,4.90),box(.70,1.2,.53,.63,.32,.54),box(.80,1.2,.54,.73,4.4,5.00)); // pipes, mirrors, lamps on the flanks
const CHPOST=p=>p.every(([x,y,d])=>x>.6&&y>.915&&y<1.26&&d>2.09&&d<2.26);
// ==== the Daytona ====
const DA={front:1.390,wb:2.946,half:2.95,y:.92};

const CLEAR='#070809'; // (a colour that stands for the body's own until the car is drawn)
const bodied=(...cs)=>(ctx,kit)=>{for(const c of cs)recoat(ctx,0,(p,k)=>alike(k,Array.isArray(c)?c:lin(c)),ctx.paint,ctx.PAINT);};
// the nose drawn in: what lies ahead of d1 is set back, the tip by as much as `by`
const shortened=(d1,by,rise=0)=>ctx=>{const {g,G}=ctx;for(let k=0;k<g.v.length;k+=STRIDE){if(g.v[k+16]>.9&&g.v[k+16]<3)continue;const d=g.v[k+2]-G.z0;if(d<d1){const u=Math.min(1.1,(d1-d)/d1);g.v[k+2]+=by*u;g.v[k+1]+=rise*u*u;}}};
// a thin line round a rectangle on a lid
const ring=(k,c,w,a,b,d,e)=>k.line(c,w,[a,b],[d,b],[d,e],[a,e],[a,b]);
const KUOFF=any(box(.80,1.02,.88,1.03,1.74,1.92),box(.70,1.1,.71,.89,3.93,4.11)); // mirrors, the filler cap
const KU={front:.850,wb:2.743,half:2.7608,y:1};

export const TRIM={
 // ---- solid orange, black roof and lid, a black hoop round the tail between two thin lines ----
 'cv-hgk64':{shape:{trimming:['#17181b','#26282c'],cabin:{paint:'#101114'}},wheel:bare,drop:any(CHSILL,CHPOST,CHOFF),
  after:several(windows({}),glass('#1c1a1c',.80),plate(.652,c=>c.rear(0,.652,.012)[2]+.002,'CLT 22')),art(t){
  const k=start(t,CH),{flank,plan,rear,rect,line,fit,fill}=k,K='#121315',P=plot([500,3.992],[1553,1.020],[560,.245],[300,.960]);
  flank(()=>{const [a]=P(145,0),[b]=P(228,0);rect(K,a,-.1,b,1.2);line(K,.012,[P(133,0)[0],0],[P(133,0)[0],1.2]);line(K,.012,[P(239,0)[0],0],[P(239,0)[0],1.2]);
   fit('22',(a+b)/2,.660,.070,.13,'#b9bab8',null,0,{slant:1});streamer(k,P(1345,0)[0],P(1460,0)[0],.625,.060,['#17181a','#8f918f'],'#17181a');});
  plan(()=>{const [a]=P(145,0),[b]=P(228,0);rect(K,a,-1,b,1);for(const x of [133,239])line(K,.012,[P(x,0)[0],-1],[P(x,0)[0],1]);
   fill(K,[.112,-.700],[1.40,-.735],[1.66,-.80],[1.66,.80],[1.40,.735],[.112,.700]);});
 }},
 // ---- metallic orange: two black panels on the lid, a black band with three bars on the roof, silver figures on the doors ----
 'cv-hwla2026':{shape:{trimming:['#121316','#1c1d20',true],cabin:{paint:CLEAR}},wheel:bare,drop:any(CHSILL,CHPOST,CHOFF,box(.42,.44,.53,.68,-.1,.2),p=>p.every(([x,y,d])=>x>.13&&y>.77&&y<.885&&d>5.0)),
  after:several((ctx,kit)=>{
   // one grille from side to side; at the tail two round lamps a side; round lamps on the flanks
   const {g,far,hi,close,hero,twin,front,stern,side,blob}=ctx,{CHROME,LIGHT,LENS,steel,grille,grid,range}=kit,n=hero?24:close?16:hi?10:6;
   const disc=(f,x,y,l,rs)=>{for(const [a,b,q,c,m] of rs)grid(g,range(n,t=>[a,b].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
   twin(()=>{blob(front,[[-.02,.541,.667],[.075,.541,.667]],[.004,.005,.007],grille,.013,{n:4,across:3,r0:0,r1:0});if(hi){for(const y of [.533,.675])ctx.line(front,[[0,y],[.085,y]],.0085,steel,CHROME,.0165);for(let j=0;j<4;j++)ctx.line(front,[[0,.560+j*.030],[.080,.560+j*.030]],.0036,[.020,.021,.024],kit.C(.42,.1,.35),.016);}
    for(const x of [.330,.600])disc(stern,x,.826,.006,far?[[.050,.0005,.004,[.74,.03,.022],LIGHT]]:[[.060,.050,.010,steel,CHROME],[.050,.022,.006,[.74,.03,.022],LIGHT],[.022,.0005,.012,[.74,.03,.022],LIGHT]]);
    if(hi)for(const [d,y,c] of [[.430,.590,[.80,.27,.012]],[4.780,.655,[.66,.026,.020]]])disc(side,d,y,.004,[[.034,.027,.006,steel,CHROME],[.027,.0005,.006,c,LENS]]);});
  },dish(),bodied(CLEAR),glass('#0a0b0d'),plate(.652,c=>c.rear(0,.652,.012)[2]+.002,'LA 40')),art(t){
  const k=start(t,CH),{flank,plan,rect,fill,fit,line,cut}=k,K='#0e0f11',G='#e3cf86',S='#b9bcc8',B='#27304f';
  flank(()=>{const s=k.dir();
   cut('40',2.400-s*.045,.585,.250,S,B,.016,{...SERIF,squash:.94});cut('th',2.400+s*.245,.640,.130,S,B,.010,{...SERIF,squash:.9});
   fit('COLLECTOR',4.270,.805,.115,1.10,S,B,.012);
   fit('ANNUAL COLLECTORS CONVENTION',.930,.790,.066,1.36,'#c9b26a','#4a2a14',.008,{font:'700'});
   fit('40 YEARS 1987–2026',3.060,.345,.040,.44,'#d9b45c',null,0,{font:'700'});});
  plan(()=>{
   for(const s of [-1,1]){fill(K,[1.400,s*.205],[1.400,s*.640],[.900,s*.640],[.560,s*.520],[.500,s*.250],[.520,s*.205]);
    fit('426 V8',1.000,s*.420,.150,.62,G,null,0,{turn:s<0?Math.PI:0});}
   rect(K,2.150,-.420,2.990,.420);for(const [a,b] of [[3.030,3.165],[3.205,3.330],[3.370,3.480]])rect(K,a,-.420,b,.420);
   fit('40',2.450,0,.230,.40,G,null,0,{...SERIF,turn:-UP});
   fit('GOOD CAUSE',4.800,0,.100,.94,'#2c50a8','#e9eef6',.012,{turn:UP});line('#e9eef6',.034,[4.700,-.30],[4.640,-.10,4.640,.14,4.690,.34]);line('#2c50a8',.018,[4.700,-.30],[4.640,-.10,4.640,.14,4.690,.34]);
   fit('CONVENTION CHARITY CAR',4.905,0,.036,.70,'#e9eef6',null,0,{turn:UP});});
 }},
 // ---- silver with a pointed nose: black hoop and wing, figures edged twice, a black lid between silver scoops ----
 'cv-29252':{wheel:bare,shape:{columns:13,rake:0,trimming:['#a8301f','#7c2016',true],
   roof:[[2.200,.950],[2.330,1.050],[2.460,1.166],[2.570,1.252],[2.700,1.304],[2.920,1.326],[3.240,1.330],[3.500,1.306],[3.760,1.246],[4.020,1.166],[4.280,1.076],[4.500,.996],[4.640,.940]],
   cabin:{a:2.150,b:2.560,c:3.500,d:4.640,door:3.390,quarter:4.050,drop:undefined,slant:true,pillarless:true,taper:.40,round:.080}},
  drop:any(wheels(1.39,2.946),p=>p.every(([x,y,d])=>x>.45&&y>.885&&d>2.2&&d<4.2&&y<1.36&&x<.90),box(.40,.75,.20,.34,4.9,9),box(.78,1.1,.84,1.0,2.15,2.50),box(0,.60,.19,.34,.1,.45),box(.7,1.1,.53,.62,5.2,5.5),box(.7,1.1,.40,.48,.48,.70)),
  after:several(rims('slots',{cap:'#b9bcc0'}),glass('#35191a',.62),windowFrame([[[[2.270,.945],[2.400,1.060],[2.520,1.170],[2.600,null],[2.90,null],[3.30,null],[3.55,null,.010],[3.75,1.130],[3.95,1.010],[4.030,.945],[3.4,.930],[2.8,.930],[2.270,.945]],1.2],[[[2.690,.935],[2.700,1.10],[2.705,null]],1.7]],{c:'#b9bcba'}),
   (ctx,kit,x,first)=>recoat(ctx,first,([x,y,d],c,m)=>m[0]===ctx.PAINT[0]&&d>4.72&&y>.90,[.012,.013,.015],kit.C(.18,.05,.85)),shortened(.80,.240,.060)),art(t){
  const k=start(t,DA),{flank,plan,rear,rect,fill,fit,line,disc,shape,swash,cut,oval}=k,K='#111215',S='#b9bcb8',P=plot([480,4.336],[1535,1.390],[535,.200],[275,.905]);
  flank(()=>{const s=k.dir(),[a]=P(68,0),[b]=P(258,0);rect(K,a,-.1,b,2);fit('SPEEDWAY',(a+b)/2-.05,P(0,352)[1],.070,.37,'#c9ccca',null,0);
   const [x]=P(1078,0),[,y]=P(0,394);for(const [c,w] of [[K,.052],['#d3d6d3',.036],[K,.012]])cut('15',x,y,.425,w===.012?K:c,c,w,{slant:1,squash:1.06,font:'900'});
   // the wheel in flames, in a ring
   {const [u,v]=P(700,370),r=.185;disc('#15120f',u,v,r+.014);disc('#e8b53a',u,v,r);disc('#7a1a14',u,v,r*.72);for(const [c,w] of [['#f08a1e',.085],['#f6cf3c',.045]])for(const q of [-.075,-.015,.050])swash(c,w,[[u+s*.02,v+q],[u-s*.07,v+q*1.3+.02],[u-s*.15,v+q*1.2-.01],[u-s*.23,v+q*1.5+.03]],.9,.04,.2);
    oval(u+s*.080,v+.005,.080,.118,'#101114');oval(u+s*.088,v+.005,.044,.066,'#b9bcbe');oval(u+s*.088,v+.005,.022,.033,'#a02018');
    fit('15',u+s*.215,v-.170,.105,.120,K,null,0,{...SCRIPT});fit('th',u+s*.300,v-.140,.045,.050,K,null,0,SCRIPT);line(K,.005,[u+s*.13,v-.235],[u-s*.20,v-.235]);fit('Fifteen Years',u-s*.01,v-.285,.062,.42,K,null,0,SCRIPT);}
   streamer(k,P(500,0)[0],P(330,0)[0],P(0,312)[1],.105,['#c23a2c','#d8604c'],'#e9e4da');disc('#c8302a',P(472,0)[0],P(0,350)[1],.026);
   // small plates ahead of the door and on the nose
   {const q=(x,y)=>P(x,y);disc('#c23a2c',...q(1335,380),.052);disc('#ece9e0',...q(1335,380),.042);rect('#c23a2c',q(1335,0)[0]-.012,q(0,380)[1]-.034,q(1335,0)[0]+.012,q(0,380)[1]+.034);rect('#c23a2c',q(1335,0)[0]-.034,q(0,380)[1]-.012,q(1335,0)[0]+.034,q(0,380)[1]+.012);
    {const [u,v]=q(1330,438);rect('#ece9e0',u-.095,v-.036,u+.095,v+.036);rect('#c23a2c',u-.09,v+.006,u+.09,v+.030);fit('SPARK',u,v-.014,.024,.15,K,null,0);}
    {const [u,v]=q(1342,486);fill('#ece9e0',[u-.13,v],[u,v+.050],[u+.13,v],[u,v-.050]);line(K,.006,[u-.12,v],[u,v+.042],[u+.12,v],[u,v-.042],[u-.12,v]);fit('OIL',u,v,.026,.09,K,null,0);}
    rect(K,q(1385,0)[0],q(0,408)[1],q(1450,0)[0],q(0,398)[1]);disc('#c23a2c',...q(1452,403),.018);fit('FUEL',q(1552,0)[0],.765,.080,.32,'#e4e6e4','#6d7070',.006,{slant:1});
    disc('#c8302a',...q(1745,424),.060);disc('#e8b0a8',...q(1745,424),.030);{const [u,v]=q(1745,484);rect(K,u-.068,v-.045,u+.068,v+.045);rect('#e9e9e4',u-.055,v+.002,u+.055,v+.034);fit('GAS',u,v-.020,.026,.09,'#e9e9e4',null,0);}
    rect('#e9e4da',q(1840,0)[0],q(0,484)[1],q(1795,0)[0],q(0,470)[1]);rect('#c23a2c',q(1820,0)[0],q(0,484)[1],q(1795,0)[0],q(0,470)[1]);rect('#b8241c',q(1088,0)[0],q(0,517)[1],q(1028,0)[0],q(0,500)[1]);}
  });
  plan(()=>{const [a]=P(68,0),[b]=P(258,0);rect(K,a,-1.1,b,1.1);
   fill(K,[.380,-.30],[.860,-.645],[1.70,-.665],[2.080,-.700],[2.110,0],[2.080,.700],[1.70,.665],[.860,.645],[.380,.30]);
   crest(k,1.300,0,.330,.200,{turn:0,flames:['#e9e6de','#c8302a'],field:'#17181b',ring:'#e9e6de',words:[['14TH ANNUAL',.090,.046,.36,'#e9e6de'],['2000',-.010,.120,.34,'#c8302a','#e9e6de'],['CONVENTION',-.120,.042,.34,'#e9e6de']]});
   crest(k,3.080,0,.300,.210,{turn:0,flames:['#e8a02a','#c8341e'],field:'#e8b53a',ring:'#17181b',words:[['ANNIVERSARY',.105,.046,.34,'#7a1a14'],['15',-.030,.170,.26,'#17181b','#f4e6c0']]});
   for(const s of [-1,1])fit('FIFTEEN YEARS',3.020,s*.520,.040,.56,K,null,0,{turn:s<0?Math.PI:0});});
  rear(()=>rect(K,-1.1,.55,1.1,2));
 }},
 // ---- solid red, white over the glass, two broad yellow chevrons ----
 'cv-53958':{shape:{trimming:['#e6e2d8','#d6d2c8']},drop:any(wheels(.88,2.97),box(.80,1.1,.20,.222,1.3,3.5),box(.7,1.1,.52,.61,.15,.34),box(.7,1.1,.53,.62,4.81,5.05)),after:several(rims('slots',{cap:'#b9bcc0'}),glass('#b9bdbe',.30),plate(.572,c=>c.stern(0,.572,.012)[2]+.002,'IRV 01')),art(t){
  const k=start(t,{front:.880,wb:2.970,half:2.9064,y:1}),{flank,plan,rear,rect,fill,fit,line,shape,trace,curve}=k,Y='#f2c41c',W='#f2f0ea',R='#cf1c18',B='#1d2f86';
  const heart=(x,y,r,c,turn=0)=>{const q=(u,v)=>turn?[x-v*r,y+u*r]:[x+u*r,y+v*r];trace((m,l,b)=>{m(...q(0,-1));b(...q(-.5,-.5),...q(-1,0),...q(-1,.45));b(...q(-1,1.0),...q(-.2,1.0),...q(0,.45));b(...q(.2,1.0),...q(1,1.0),...q(1,.45));b(...q(1,0),...q(.5,-.5),...q(0,-1));},{fill:c});};
  flank(()=>{const s=k.dir();
   fill(W,[2.020,1.40],[2.020,1.215],[2.200,1.215],[3.30,1.20],[3.42,.965],[4.780,.925],[4.90,1.40]);line('#c9ccce',.012,[.03,.770],[.60,.800],[1.60,.815],[3.00,.830],[4.30,.838],[5.10,.800]);
   fit('COLLECTORS',2.300,.600,.080,.98,W,null,0,{...SERIF,font:'700'});fit('FOR CHARITY',2.300,.500,.074,.90,W,null,0,{...SERIF,font:'700'});
   fill(W,[1.360,.420],[1.600,.420],[1.600,.610],[1.480,.690],[1.360,.610]);heart(1.480,.545,.070,'#d8241e');rect(Y,1.390,.440,1.570,.462);
   for(const o of [0,.21])fill(Y,[4.250+o,.440],[4.320+o,.440],[4.480+o,.600],[4.320+o,.760],[4.250+o,.760],[4.400+o,.600]);});
  plan(()=>{
   rect(W,2.080,-.72,3.640,.72);for(const s of [-1,1]){fill(W,[3.40,s*.455],[4.780,s*.560],[4.840,s*.640],[4.40,s*.86],[3.40,s*.86]);fit("CHILDREN'S CHARITY CAR",2.800,s*.545,.052,1.12,R,null,0,{...SERIF,turn:s<0?0:Math.PI});}
   // a badge of a heart over a sun in a hand-drawn frame, a small heart on a string
   shape([[2.340,-.330],[3.300,-.350],[3.330,0],[3.300,.340],[2.330,.330],[2.310,0]],{line:B,w:.022});
   for(let j=0;j<10;j++){const a=j*Math.PI/5;fill(Y,[2.830+.13*Math.cos(a-.16),.13*Math.sin(a-.16)],[2.830+.27*Math.cos(a),.27*Math.sin(a)],[2.830+.13*Math.cos(a+.16),.13*Math.sin(a+.16)]);}
   heart(2.850,0,.165,'#d8241e',1);for(const q of [-.22,.22])for(const o of [0,.035,.07])line(B,.012,[2.480+o,q-.05],[2.480+o,q+.05]);
   line(B,.012,[2.310,.05],[2.230,.12,2.210,.02,2.190,.10]);heart(2.140,.13,.040,B,1);
   for(const o of [0,.42])fill(Y,[.170+o,-.700],[.350+o,-.700],[.760+o,0],[.350+o,.700],[.170+o,.700],[.560+o,0]);
   crest(k,4.930,0,.250,.070,{flames:['#e88a2a','#d8d8d4'],field:'#16245c',ring:'#d8d8d4',words:[['15',.004,.085,.13,'#f4f3ee','#16245c']]});});
  rear(()=>{});
 }},
 // ---- plated pink, a white roof with its pillars, two white panels on the lid and a white hoop at the tail ----
 'cv-dhh95':{shape:{cabin:{paint:'#ebe8e2',quarter:3.440,taper:.30,slant:true},
   sideWidth(d,y,{w,t,top,axles}){let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.020*smooth((.150-q)/.130)*smooth((top-.010-y)/.09));});const e=mix(.560,.690,smooth((d-2.6)/.9)),u=(d-3.62)/.40,v=(y-.76)/.10;return w-.008-.030*unit((y-e-.02)/.24)**2-.034*smooth((.48-y)/.34)+.012*Math.exp(-u*u-v*v)+o;}},
  drop:(p,c)=>c[5]===.30&&all(p,.6,1.1,.13,.87,1.82,3.03)||all(p,.6,1.1,.75,.80,2.80,2.96)||p.every(([x,y,d])=>x>.60&&[[.62,.29],[3.77,.36]].some(([a,h])=>Math.hypot(d-a,y-h)>.20&&Math.hypot(d-a,y-h)<.42)),after:several(plate(.712,c=>c.stern(0,.712,.010)[2]+.002,'KY 15'),(ctx,kit)=>{
   const {g,hero,close,hi,dz,twin,side,paint,PAINT,bonnet}=ctx,{CHROME,steel,grille,grid,range,seal,tint,C}=kit,{drum}=clubTools(kit).shop(ctx),chrome=[steel,CHROME];
   twin(()=>{for(const y of [.400,.545]){const L=[[1.760,y],[1.985,y+.012],[1.985,y+.100],[1.800,y+.090],[1.760,y]];if(hi){grid(g,[0,1].map(j=>[1.79,1.88,1.975].map(d=>side(d,y+.012+j*.078,.0015))),tint(paint,.40),seal,true);ctx.line(side,L,.0085,paint,PAINT,.013);}}});
   if(hero)ctx.frame=g.i.length;
   // the hat of the blower stands out of the lid at the foot of the glass
   const y=bonnet(1.55,0)[1],e=close?7:4,F=(rows,c,m)=>g.loft(rows.map(([d,w,b,q])=>({x:0,z:dz(d),w,bot:y+b,top:y+q,e})),{seg:hero?30:close?16:8,sub:1,c,m});
   F([[1.500,.300,-.03,.118],[1.512,.330,-.03,.136],[1.640,.330,-.03,.140],[1.760,.290,-.03,.110],[1.800,.250,-.03,.060]],...chrome);
   if(hi){F([[1.4985,.270,.020,.110],[1.4990,.004,.05,.06]],[.008,.009,.010],grille);for(const x of [-.09,0,.09])drum([x,y+.066,1.497],'z',[[.032,.004],[.030,-.006],[.0005,-.008]],...chrome,hero?16:9);}
  },lettered('LEXINGTON',{h:.050,arc:.62,arcs:[.06],at:.46,axles:[1]}),lettered('KENTUCKY',{h:.050,arc:.56,arcs:[.56],at:.46,axles:[1]}),glass('#0b0c0f')),art(t){
  const k=start(t,{front:.620,wb:3.150,half:2.7048,y:1}),{flank,plan,rear,rect,fill,fit,line}=k,W='#ece9e3',D='#6e0c3c';
  const hoop=(y0,y1)=>{rect(W,4.440,y0,4.650,y1);for(const d of [4.412,4.678])line(W,.008,[d,y0],[d,y1]);for(const d of [4.426,4.664])line(D,.006,[d,y0],[d,y1]);};
  flank(()=>{hoop(-.1,1.5);fit('CLUB',4.535,.700,.060,.17,'#d6257c',D,.004,{slant:1});});
  plan(()=>{hoop(-1.1,1.1);for(const s of [-1,1]){const q=o=>[[.560-o,s*(.250-o)],[1.660+o,s*(.250-o)],[1.640+o,s*(.560+o)],[.600-o,s*(.560+o)]];fill(W,...q(.034));fill(D,...q(.024));fill('#cf2a78',...q(.018));fill(W,...q(0));}});
 }},
 // ---- burgundy on tall tyres: black lid, a blue band over a flag that waves along the sill ----
 'cv-blr35':(()=>{const up=raised(.100);return {shape:{columns:12,crown:-.100,trimming:['#2a2b2f','#3a3b40']},wheel:bare,drop:any((p,c)=>alike(c,[.72,.016,.020]),KUOFF),after:several(rims('street',{cap:'#6b6f74'}),glass('#4a5054',.55),plate(.645,c=>c.stern(0,.645,.018)[2]+.002,'IL 14'),up.after),bay:up.bay,art(t){
  const H=.100,k=start(t,{...KU,y:.98}),{flank,plan,rear,rect,fill,fit,line,trace,curve,c,X,Y}=k,B='#1f48b4',K='#101114',P=plot([495,3.593],[1535,.850],[255,.31+H],[10,.925+H]);
  flank(()=>{
   k.shape(run(P,'88,12 200,4 400,4 600,20 755,43 600,33 400,30 200,42 100,68'),{fill:B});k.shape(run(P,'1610,66 1750,74 1842,86 1856,130 1836,142 1824,102 1750,86'),{fill:B});
   fill(B,...run(P,'60,112 500,106 500,300 60,300'));
   const edge='690,136 800,143 900,150 1040,165 1180,185 1290,203 1390,212';
   c.save();c.beginPath();[...run(P,edge),...run(P,'1340,248 1200,262 500,300 500,120')].forEach(([x,y],i)=>i?c.lineTo(X(x),Y(y)):c.moveTo(X(x),Y(y)));c.closePath();c.clip();
   fill('#e9eae8',...run(P,'400,60 1500,60 1500,330 400,330'));
   const top=x=>136+(x-690)*.115,wave=x=>9*Math.sin((x-690)/92);for(let i=-3;i<13;i++)for(let j=0;j<4;j++)if((i+j)%2===0){const a=(u,v)=>{const x=690+(u+v*.28)*64,q=Math.max(.35,1-(x-690)/1100);return P(x,top(x)+wave(x)+v*34*q+2);};fill('#17181b',...[0,.5,1].map(u=>a(i+u,j)),...[1,.5,0].map(u=>a(i+u,j+1)));}
   k.shape(run(P,'600,222 760,228 900,250 1000,262 800,290 600,290'),{fill:B});k.shape(run(P,'1040,205 1120,212 1200,226 1330,244 1300,258 1180,256 1110,236'),{fill:B});c.restore();
   fill(B,...run(P,'560,104 690,117 800,130 900,143 1040,158 1180,177 1300,202 1180,187 1040,168 900,153 800,146 690,138 560,134'));
   fit('Nationals',P(250,0)[0],P(0,48)[1],.048,.32,'#d5d8dc',null,0,SCRIPT);fit('Coupe',P(1360,0)[0],P(0,113)[1],.050,.32,'#aeb1b5',null,0,SCRIPT);});
  plan(()=>{fill(K,[-.05,-.84],[.10,-.700],[1.32,-.655],[1.60,-.70],[1.60,.70],[1.32,.655],[.10,.700],[-.05,.84]);for(const s of [-1,1])fill(B,[4.90,s*.50],[4.90,s*.86],[4.45,s*.84]);
   crest(k,2.450,0,.420,.170,{field:'#eceae4',ring:'#1b2a5c',flames:['#c0282a','#2b4aa8'],reach:.20,words:[['14TH ANNUAL',.080,.044,.40,'#1b2a5c'],['COLLECTORS',-.004,.066,.60,'#c0282a'],['NATIONALS · 2014',-.090,.044,.50,'#1b2a5c']]});});
 }};})(),
 // ---- coarse silver flake all over, black dishes in bright lips ----
 'cv-hnl07':{shape:{columns:12,cabin:{paint:undefined},trimming:['#121316','#1c1d21']},wheel:bare,drop:any((p,c)=>alike(c,[.66,.030,.026]),p=>p.every(([x,y,d])=>y<.25&&d<.60&&x<1.0),p=>p.every(([x,y,d])=>x<.25&&y>.30&&y<.47&&d<.16),box(.70,1.1,.73,.87,3.91,4.06)),
  after:several((ctx,kit)=>{
   // a plain chin in the body's colour where the donor has a shelf
   const {twin,prow,dz,close,hi,g,paint,PAINT}=ctx,{grid,range,C}=kit;twin(()=>{grid(g,range(close?10:hi?6:3,u=>{const p=prow(u*.800,.290,.0015);return [p,[p[0],.215,p[2]+.030],[p[0],.172,p[2]+.075]];}),paint,PAINT);
    grid(g,range(close?10:hi?6:3,u=>{const p=prow(u*.800,.290,0);return [[p[0],.172,p[2]+.075],[p[0],.172,dz(.70)]];}),[.012,.013,.015],C(.42,.1,.35));});
  },(ctx,kit,x)=>{rims('deep',{c:'#1a1b1e',cap:'#c9ccd0',light:true})(ctx,kit,x);if(!ctx.hi)return;const {G,spec}=ctx;for(const j of [0,1]){const R=(j?spec.tyres.rimR:spec.tyres.rimF)*.0127;x.hoop(ctx,j,[[R*1.03,.004],[R*1.01,.013],[R*.95,.014],[R*.915,.006]],lin('#d9dadb'),kit.CHROME);}},glass('#0c0d10'),
   (ctx,kit,x,first)=>recoat(ctx,first,([x,y,d],c,m)=>x>.90&&y<.21&&d>2.9&&d<3.3,STEEL,kit.METAL),plate(.424,c=>c.dz(4.849)+.034,'LA 23','#e6e4dc','#101114',.262,.116)),art(t){
  const k=start(t,{front:.880,wb:2.743,half:2.7423,y:1}),{flank,rear,rect,fit}=k;
  flank(()=>{const s=k.dir(),x=1.405;rect('#e9e9e6',x-.040,.660,x+.040,.706);rect('#b8241c',x-.040*s,.660,x-.012*s,.706);});
 }},
 // ---- deep violet: a white roundel whose edge runs back in flames ----
 'cv-k3831':{shape:{sill:.235,trimming:['#22232a','#2e3038'],arches:[[.400,.012,0,1],[.448,.012,0,1]],hem:(d,open)=>Math.max(open,d<.56?mix(.440,.300,smooth(d/.50)):d>3.90?mix(.300,.430,smooth((d-4.00)/.75)):.235)},
  drop:any((p,c)=>alike(c,[.72,.016,.020]),KUOFF,p=>p.every(([x,y,d])=>x>.70&&y>.26&&y<.32&&d>1.2&&d<3.2)),
  after:several(wall('#dc2838',.862,.064,[0]),wall('#dc2838',.900,.058,[1]),glass('#1b1c22',.55),plate(.645,c=>c.stern(0,.645,.018)[2]+.002,'OC 20')),art(t){
  const k=start(t,KU),{flank,plan,shape,disc,fill,fit,cut,blend}=k,W='#e9edf2',P=plot([706,3.593],[2227,.850],[472,.250],[63,.935]);
  flank(()=>{
   const g1=blend(...P(1480,0),...P(150,0),[0,W],[.035,'#f3d512'],[.30,'#f4cf16'],[.50,'#f8a81c'],[.66,'#fb6a14'],[.76,'#fb5a12'],[.84,'#f8c024'],[1,'#fbe24a']),g2=blend(...P(1480,0),...P(1000,0),[0,W],[.10,'#f3d512'],[.42,'#f4c418'],[.66,'#f88a1c'],[.90,'#f4582a'],[1,'#f4582a']);
   shape(run(P,'1600,150 1540,172 1480,180 1400,178 1340,163 1300,138 1262,117 1205,109 1250,124 1282,147 1304,166 1250,160 1180,140 1100,115 1000,88 900,70 790,60 700,60 620,69 560,82 500,89 430,87 360,79 300,84 245,105 310,97 380,97 440,103 458,109 440,125 400,145 340,164 270,174 200,175 148,171 150,180 200,188 290,188 360,176 415,156 440,152 412,186 372,222 320,246 262,257 330,257 390,237 420,206 450,171 500,136 560,108 620,95 700,87 800,89 900,99 1000,119 1100,146 1180,170 1260,190 1318,198 1350,220 1390,242 1440,248 1460,236 1420,224 1395,207 1450,206 1525,200 1600,190'),{fill:g1});
   shape(run(P,'1460,236 1385,252 1330,261 1290,258 1250,249 1200,225 1150,201 1090,192 1040,194 1004,206 1060,204 1110,208 1160,226 1198,247 1212,256 1160,271 1110,284 1058,289 1120,295 1180,286 1250,278 1310,283 1380,296 1402,303 1340,302 1280,308 1224,323 1290,320 1350,320 1410,328 1460,338 1520,364 1600,418 1600,240'),{fill:g2});
   for(const [s,g] of [['178,146 240,138 290,122 336,122 300,140 240,152',g1],['248,230 310,215 360,190 395,183 370,212 310,232',g1],['1018,231 1060,228 1100,232 1126,242 1085,250 1045,243',g2],['1250,215 1290,220 1346,243 1310,245 1275,235',g1],['1150,360 1200,352 1260,340 1306,338 1270,360 1220,372 1180,370',g1]])shape(run(P,s),{fill:g});
   fill(W,...run(P,'1440,210 1560,185 1620,150 1620,410 1560,385 1440,330'));const [x,y]=P(1665,277);k.oval(x,y,.282,.262,W);
   fit('2',x,P(0,266)[1],.350,.355,'#0d0d10',null,0,{font:'700',face:'"Times New Roman",Times,serif'});fit('Speedster',P(1930,0)[0],P(0,258)[1],.040,.27,'#c9cbd6',null,0,SCRIPT);});
  plan(()=>crest(k,2.440,0,.360,.180,{flames:['#f4582a','#f3d512'],field:'#e9732a',ring:'#17181b',words:[['20TH ANNUAL',.090,.044,.40,'#f6ecd0'],['2ND',.000,.110,.30,'#f3e06a','#7a2410'],['CONVENTION 2006',-.100,.040,.44,'#f6ecd0']]}));
 }},
 // ---- plated yellow-green: black roof, lid, shoulder line and foot, yellow flames from the front wheel ----
 'cv-l2115':{shape:{trimming:['#1c1613','#14100e'],cabin:{paint:'#0f1012'}},wheel:bare,drop:any(wheels(.93,2.794),p=>p.every(([x,y,d])=>x>.80&&y>.24&&y<.285&&d>1.38&&d<3.42)),after:several(rims('redline',{cap:'#8c8f93'}),wall('#cc2338',.875,.075),glass('#241a16',.70),plate(.691,c=>c.stern(0,.691,.016)[2]+.002,'MI 07')),art(t){
  const k=start(t,{front:.930,wb:2.794,half:2.7216,y:1}),{flank,plan,shape,fill,rect,fit,swash,c}=k,K='#0f0f11',F='#cdb51e',P=plot([-402,3.724],[1833,.930],[600,.275],[52,.935]),Q=plot([482,3.724],[1510,.930],[552,.275],[300,.935]);
  flank(()=>{
   shape(run(Q,'85,360 170,322 300,300 450,290 600,288 740,293 900,306 1200,316 1500,335 1700,352 1900,369 1900,380 1700,368 1500,353 1200,346 900,336 740,326 600,321 450,325 300,333 170,350'),{fill:K});rect(K,1.2,-.1,3.5,.288);
   const v=(w,s,a=.05,b=.9,p=.8)=>swash(F,w/820,run(P,s),a,b,p);
   v(52,'325,243 420,235 500,214 560,240 640,286 700,297 760,280 830,236 910,222 990,236 1060,274 1120,304 1200,314 1300,303 1400,286 1470,290');
   v(52,'145,290 240,299 330,280 390,287 450,335 540,361 640,346 740,322 800,332 870,362 960,350 1050,338 1130,352 1200,385 1280,408 1380,410 1500,420');
   v(40,'190,402 330,418 450,404 560,424 680,461 780,448 850,415 940,385 1040,360');
   v(32,'880,432 960,425 1030,458 1120,481 1200,456 1290,424 1400,414 1480,430');v(44,'1066,209 1150,190 1220,214 1290,253 1380,270 1480,262 1560,248 1650,262 1760,300');
   shape(run(P,'940,250 1010,262 1070,310 1120,345 1050,350 980,345 950,330 965,300'),{fill:F});shape(run(P,'700,300 790,305 850,340 850,380 790,410 760,370 730,335'),{fill:F});
   shape(run(P,'1420,280 1480,300 1540,350 1590,366 1650,330 1700,290 1800,290 1760,330 1660,400 1590,480 1555,560 1540,610 1515,560 1500,480 1470,430 1430,410 1450,360 1440,320'),{fill:F});
   v(34,'1552,177 1640,210 1750,236 1860,238 1960,228 2050,210 2110,190',.05,.05,.5);v(26,'1700,300 1800,280 1900,282 2000,296 2080,318',.6,.05,.3);
   fit('440 R',P(1555,0)[0],P(0,255)[1],.034,.12,'#c23a34',null,0,{slant:1});fit('NATIONALS 2007',P(1290,0)[0],.268,.022,.34,'#a9aaa8',null,0);});
  plan(()=>{fill(K,[.075,0],[.090,-.300],[.140,-.655],[1.525,-.735],[1.62,-.80],[1.62,.80],[1.525,.735],[.140,.655],[.090,.300]);for(const s of [-1,1])fit('426 V8',1.180,s*.155,.040,.24,'#c9cac8',null,0,{turn:s<0?Math.PI:0,slant:1});});
 }},
 // ---- solid white: orange over black from nose to tail, a panel of orange waves along the flank ----
 'cv-25443':{shape:{rake:0,arches:[[.392,-.040,0,1],[.410,-.150,0,1]],cabin:{paint:CLEAR},trimming:['#17181b','#111214']},wheel:bare,drop:any(wheels(.95,2.946),box(.12,.23,.7,1.0,.88,1.05),box(.6,1.1,.53,.62,.11,.33),box(.6,1.1,.53,.62,4.81,5.05)),
  after:several(rims('slots',{cap:'#b9bcc0'}),bodied(CLEAR),glass('#23272c',.72),windowFrame([[[[1.800,.930],[1.950,1.060],[2.090,1.190],[2.180,null],[2.60,null],[3.00,null],[3.180,null,.020],[3.340,1.110],[3.440,.990],[3.400,.925],[2.60,.915],[1.800,.930]],1.3],[[[2.200,.925],[2.200,1.10],[2.195,null]],.9]],{c:'#d9dcdc'}),
   ctx=>{const {g,hi,close,twin,bonnet,paint,PAINT}=ctx;if(!hi)return;const W=[[-1,0],[-.9,.8],[-.6,1],[.6,1],[.9,.8],[1,0]];twin(()=>g&&ctxGrid(ctx,(close?[.62,.66,.80,1.0,1.16,1.20]:[.62,.70,1.12,1.20]).map((d,i,l)=>W.map(([u,h])=>bonnet(d,.530+u*.058,(i===0||i===l.length-1?0:h)*.026+.001))),paint,PAINT));},
   plate(.356,c=>c.stern(0,.356,.012)[2]+.002,'DBN 99')),art(t){
  const k=start(t,{front:.950,wb:2.946,half:2.8902,y:1}),{flank,plan,rear,rect,fill,fit,line,trace,curve,c,X,Y,cut,oval}=k,O='#ec7a24',K='#15161a',G='#c8b878',W='#f0f1ef',P=plot([517,3.896],[1600,.950],[597,.200],[330,.915]);
  flank(()=>{
   // the black roof with its hind pillars
   fill(K,[1.98,1.40],[2.10,1.232],[2.90,1.245],[3.10,1.180],[3.28,1.060],[3.40,.928],[4.10,.922],[4.10,1.40]);
   const path=(q)=>(m,l,b)=>{const p=(x,y)=>P(x,y);m(...p(150-q,430));b(...p(150-q,400-q),...p(160,392-q),...p(190,392-q));l(...p(700,402-q));l(...p(1350,402-q));l(...p(1848+q*1.6,394-q));l(...p(1790+q,472+q));l(...p(1640,496+q));l(...p(700,520+q));l(...p(150-q,520+q));l(...p(150-q,430));};
   trace(path(26),{line:K,w:.018,join:'miter'});trace(path(0),{fill:O,line:K,w:.020});
   c.save();c.beginPath();path(-3)((x,y)=>c.moveTo(X(x),Y(y)),(x,y)=>c.lineTo(X(x),Y(y)),(a,b,d,e,x,y)=>c.bezierCurveTo(X(a),Y(b),X(d),Y(e),X(x),Y(y)));c.closePath();c.clip();
   for(let j=-6;j<20;j++)trace(curve(Array.from({length:40},(_,i)=>{const x=290+i*41;return P(x,384+j*15.5+17*Math.sin(x/46+j*.16)*(.75+.25*Math.sin(x/170))+6*Math.sin(x/19+j*.3));})),{line:W,w:.0150});c.restore();
   const y=P(0,421)[1];fit('426',P(312,0)[0],y,.135,.66,W,K,.018,{font:'900'});const f=t.flipped();fit('STREET',f?3.10:2.34,P(0,458)[1],.130,.50,'#a88c4c',K,.016);fit('Bros',f?2.45:2.99,P(0,450)[1],.120,.72,'#b0944e',K,.014,{slant:1,face:'"Arial Black",Arial,sans-serif'});
   for(const [x,s,w,q] of [[735,'STREET LAB',.22],[840,'OIL',.22,1],[1000,'SPEED SHOP',.29],[1147,'RACE GAS',.24],[1295,'DEARBORN',.30]]){const [u]=P(x,0),v=P(0,560)[1];if(q){oval(u,v,.105,.042,O,W,.006);fit(s,u,v,.036,.10,W,null,0);}else{rect(O,u-w/2,v-.032,u+w/2,v+.032);rect(W,u-w/2+.008,v-.024,u+w/2-.008,v+.024);fit(s,u,v,.028,w*.86,x===735||x===1295?K:O,null,0,{slant:1});}}});
  plan(()=>{
   for(const s of [-1,1])fill(K,[2.12,s*.70],[3.10,s*.40],[4.08,s*.44],[4.08,s*.90],[3.30,s*.96],[2.12,s*.96]);rect(K,2.10,-.75,3.56,.75);
   const bands=(a,b,tip,roof)=>{const h=(col,x0,x1)=>{for(const s of [-1,1])fill(col,[a+(tip?x0*.22:0),s*x0],[b,s*x0],[b,s*x1],[a+(tip?x1*.22:0),s*x1]);};
    h(K,.160,.290);h(O,.198,.228);h(O,0,.163);if(roof){h(G,.305,.316);h(G,.418,.429);}else{const e=tip?.05:0;for(const s of [-1,1]){fill(G,[a+e,s*.322],[b,s*.322],[b,s*.418],[a+e,s*.418]);fill(K,[a+e+.012,s*.332],[b,s*.332],[b,s*.408],[a+e+.012,s*.408]);}}};
   bands(.120,1.70,true);bands(2.10,3.58,false,true);bands(4.02,5.06,false);
   crest(k,4.610,0,.215,.215,{field:'#4a4430',ring:G,words:[]});for(const [c,w] of [[G,.007]]){for(const q of [-.10,0,.10])line(c,w,[4.610+q,-.18],[4.610+q,.18]);for(const q of [-.10,0,.10])line(c,w,[4.43,q],[4.79,q]);}
   {const s=(x0,x1,d,h)=>{const p=(u,v)=>[d-h*(v+.12*Math.sin(u*5+.5)),x0+(x1-x0)*u];const l=[[0,-.30],[.02,.30],[.22,.46],[.50,.40],[.74,.50],[1,.86],[.86,.34],[.98,.16],[.80,.02],[.92,-.30],[.66,-.34],[.30,-.44]].map(q=>p(...q));k.shape(l,{line:'#f3f2ee',w:.014});k.shape(l,{fill:O});};s(.46,-.40,4.610,.150);}
   fit('13TH ANNUAL',4.440,0,.052,.56,K,'#f3f2ee',.006,{turn:UP,slant:1});fit("COLLECTORS CONVENTION",4.800,0,.044,.80,K,'#f3f2ee',.006,{turn:UP,slant:1});
   for(const s of [-1,1])fit('Motor City Runner',.880,s*.735,.075,1.18,'#3a3c40',null,0,{slant:1,font:'700',turn:s<0?Math.PI:0});});
 }},
 // ---- plated gold all over: a black band between silver lines, one long line along the shoulder ----
 'cv-l8735':{shape:{columns:12,cabin:{paint:undefined,cap:undefined,c:3.560},trimming:['#a5a49e','#8f8e88']},wheel:bare,drop:any(inked([.70,.71,.73]),box(0,.09,.80,1.1,4.36,4.54),(p,c)=>c[0]>.5&&c[1]<.03&&p.every(([x,y,d])=>x>.6&&(Math.abs(d-.93)<.5||Math.abs(d-3.68)<.5)&&y<.80),box(.84,1.02,.84,.98,1.78,1.96),p=>p.every(([x,y,d])=>x>.84&&y>.195&&y<.35&&d>1.33&&d<3.29&&x<.965)),
  after:several(rims('street',{cap:'#9a7a7a'}),wall('#cc3340',.925,.050),bodied([.0037,.0040,.0052]),(ctx,kit)=>{
   // the window behind is a slot across the roof: the paint runs on below it, a thin frame round what is left
   const {screen,bonnet,twin,close,hero,hi,far,g,paint,PAINT}=ctx,{range,grid,CHROME,steel}=kit,T=.60,V=.93,at=(q,u,l)=>{const p=screen(2,q,u);return [p[0],p[1]+l,p[2]+l*.4];};
   // (and the deck closes up to the narrow tail of the cabin)
   twin(()=>{grid(g,range(close?8:3,q=>[.36,.50,.62,.74,.82].map(x=>bonnet(mix(3.50,4.42,q),x,.0025))),paint,PAINT);grid(g,range(close?8:3,q=>range(close?8:3,u=>at(mix(T,.995,q),u*.995,.006))),paint,PAINT);if(!far)grid(g,range(4,q=>[V,.995].map(u=>at(mix(.02,T,q),u,.006))),paint,PAINT);
    if(hi)g.tube([...range(5,u=>at(T,u*V,.006)),...range(5,q=>at(mix(T,.04,q),V,.006)).slice(1),...range(5,u=>at(.04,V*(1-u),.006)).slice(1)],.0075,.0055,{sides:hero?6:4,c:steel,m:CHROME});});
  },glass('#8f9290',.34),plate(.670,c=>c.stern(0,.670,.014)[2]+.002,'LA 08')),art(t){
  const k=start(t,{front:.930,wb:2.750,half:2.7048,y:1}),{flank,plan,rect,line,fit,trace,curve,c,X,Y,fill}=k,K='#17171a',S='#c4c5c4',P=plot([535,3.680],[1570,.930],[455,.215],[195,.905]);
  flank(()=>{
   const L=run(P,'120,276 200,244 340,214 430,207 500,207 640,214 760,231 880,234 1100,227 1290,230 1500,243 1700,272 1900,318');trace(curve(L),{line:S,w:.052});trace(curve(L.map(([x,y])=>[x,y+.008])),{line:K,w:.020});
   {const [u,v]=P(262,290);rect('#6f7274',u-.150,v-.105,u+.150,v+.105);rect('#a5a7a8',u-.140,v-.095,u+.140,v+.095);streamer(k,u-.120*k.dir(),u+.120*k.dir(),v,.095,['#c8342a','#e0553a'],'#f0efea');fit('22ND ANNUAL',u,v+.074,.028,.22,'#f0efea',null,0);fit('DINNER 2008',u,v-.076,.028,.21,'#f0efea',null,0);}
   const [x]=P(1385,0);k.disc('#8f9092',x,P(0,322)[1],.012);});
  plan(()=>{
   for(const [a,b] of [[.02,1.66],[2.02,3.62],[3.80,4.85]]){rect(S,a,-.150,b,.150);rect('#8f6a10',a,-.138,b,.138);rect(K,a,-.118,b,.118);}
   // the lines round the lid and its scoop, across the nose
   ring(k,K,.014,.305,-.665,1.480,.665);line(K,.014,[.720,-.350],[1.420,-.320]);line(K,.014,[.720,.350],[1.420,.320]);line(K,.014,[.720,-.350],[.720,.350]);
   for(const [c,w,o] of [[S,.040,0],[K,.018,.004]])line(c,w,[.200+o,-.80],[.150+o,-.40],[.130+o,0],[.150+o,.40],[.200+o,.80]);
   crest(k,4.330,0,.215,.130,{flames:['#c23a26','#7a1c16'],field:'#17181b',ring:'#d8d6d0',words:[['40',.000,.130,.20,'#f2f0ea','#c23a26']]});
   for(const s of [-1,1]){fit('22ND ANNUAL',4.290,s*.345,.026,.20,'#f0d890',null,0,{turn:UP});fit('CONVENTION',4.340,s*.345,.026,.20,'#f0d890',null,0,{turn:UP});}
   fit('2008',4.560,0,.045,.13,'#f0d890',null,0,{turn:UP});});
 }},
 // ---- plated pink, a ring with the sign of money on the doors, black frame and bar, red lines on the tyres ----
 'cv-l8700':{wheel:{...bare,front:bare},after:several(glass('#0a0b0d'),(ctx,kit)=>{const {C}=kit,ink=[.012,.013,.015],satin=C(.34,.1,.45),pale=[.78,.78,.79];
    recoat(ctx,0,([x,y,d],c)=>alike(c,pale)&&y<.72&&d>.70&&!(x>.60&&(Math.abs(d-1.12)<.30||Math.abs(d-4.12)<.30)),ink,satin);recoat(ctx,0,([x,y,d],c)=>alike(c,pale)&&d<.70&&y<.52,ink,satin);recoat(ctx,0,([x,y,d],c)=>alike(c,pale)&&d<.60&&y>.75&&x>.55,ctx.paint,ctx.PAINT);},
   ctx=>sift(ctx,0,(p,c)=>all(p,.94,1.4,1.46,1.70,0,2.0)||alike(c,[.80,.80,.78])),plate(.510,c=>c.dz(5.074)+.002,'PINK 08','#17181b','#e6e4dc',.330,.100),
   // (the shell is hung on its pin before the wheels are drawn)
   ctx=>{const {g,G,hero,frame:[a]}=ctx;if(hero)for(let i=a;i<g.n;i++){const o=i*STRIDE;g.v[o+13]=0;g.v[o+14]=.460;g.v[o+15]=G.z0+4.900;g.v[o+16]=7.5;}ctx.frame=[0,0];},rims('redline',{cap:'#8c8f93'}),wall('#c8543c',.84,.045)),art(t){
  const k=start(t,{front:1.120,wb:3.000,half:2.8616,y:.80}),{flank,oval,fit,cut,line,trace,c,X,Y}=k,L='#e39ac0',x=2.330,y=1.180;
  flank(()=>{for(const [r,w] of [[.300,.012],[.262,.007],[.205,.007]])oval(x,y,r,r*.98,null,L,w);
   // laurels between the rings, words above and below
   for(const s of [-1,1])for(let j=0;j<7;j++){const a=-1.2+j*.34,q=.150,u=x+s*q*Math.cos(a),v=y+q*Math.sin(a);oval(u,v,.022,.011,L);}
   fit('MONEY',x,y+.232,.034,.20,L,null,0,{...SERIF,font:'700'});fit('ARMORED',x,y-.232,.034,.22,L,null,0,{...SERIF,font:'700'});cut('$',x,y,.150,'#f0c4da',null,0,{...SERIF,font:'700'});});
 }},
};
