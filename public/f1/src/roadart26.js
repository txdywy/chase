// The artwork on the cars of roadpaint26.js, in the form roadpaint.js describes. A quarter of a megabyte that
// only a car in the studio or on the grid needs: roadload.js fetches it with the first one that is chosen.
import {studio} from './roadconv-kit.js?v=2';
import {crest as sealJ,reveal} from './roadhouse.js?v=2';
const INK='#101318',PAPER='#f4f3ee';
// A smooth run of points through a few knots [z, y].
const run=(pts,n=6)=>pts.flatMap((p,i)=>{
 if(i===pts.length-1)return [p];
 const a=pts[Math.max(0,i-1)],b=pts[i+1],c=pts[Math.min(pts.length-1,i+2)];
 return Array.from({length:n},(_,k)=>{const t=k/n;return [0,1].map(j=>.5*(2*p[j]+(b[j]-a[j])*t+(2*a[j]-5*p[j]+4*b[j]-c[j])*t*t+(3*p[j]-a[j]-3*b[j]+c[j])*t**3));});
});
// Points of four numbers (a control point and an end) as cubics, the only curve that roadpaint.js draws.
const bend=pts=>pts.map((p,i)=>{if(p.length!==4)return p;const [a,b]=pts[i-1].slice(-2);return [a+(p[0]-a)*2/3,b+(p[1]-b)*2/3,p[2]+(p[0]-p[2])*2/3,p[3]+(p[1]-p[3])*2/3,p[2],p[3]];});
const smoothd=t=>{const u=Math.min(1,Math.max(0,t));return u*u*(3-2*u);};
const mixd=(a,b,t)=>a+(b-a)*t;
// The street racer's skirt: one colour below a line along the flank and in a band round each wheel, a thin line over it, a black bonnet.
const dusty=({both,top,fill,line,word},c,l)=>{const S=d=>d-2.3805,A=.830,Z=3.573,arc=(a,r,h)=>Array.from({length:17},(_,i)=>{const t=Math.PI*(1-i/16);return [S(a+r*Math.cos(t)),h+r*Math.sin(t)];});
 both(()=>{const band=k=>[[S(-.10),.602+k],...arc(A,.472+k,.340).filter(p=>p[1]>.602+k),...arc(Z,.504+k,.370).filter(p=>p[1]>.602+k),[S(4.90),.602+k]];
  fill(c,...band(0),[S(4.90),.10],[S(-.10),.10]);line(c,.011,...band(.026));
  word('thrust',S(1.930),.520,.072,l,{slant:.3});word('kick up',S(.400),.735,.046,'#e8eaee',{slant:.3});});
 top(()=>{for(const s of [1,-1])fill('#0a0b0d',[S(.11),0],[S(.11),s*.610],[S(.80),s*.650],[S(1.395),s*.680],[S(1.42),s*.640],[S(1.42),0]);});
};
// The Tri-Baby: three cups in a row on the quarter behind the door, a wisp of steam that curls away from them.
const cups=({fill,line},S,c)=>{
 for(let j=0;j<3;j++){const d=2.480+j*.135,y=.880-j*.004;fill(c,[S(d-.048),y],[S(d+.048),y],[S(d+.030),y-.086],[S(d-.030),y-.086]);line(c,.008,[S(d+.046),y-.012],[S(d+.070),y-.030],[S(d+.036),y-.056]);}
 line(c,.008,...run([[S(2.460),.905],[S(2.440),.955,S(2.540),.960,S(2.600),.932],[S(2.680),.898,S(2.780),.950,S(2.880),.920]]));
};
// ---- Convention flames, plotted from photographs: a sheet of fire, tongues of it that run back to a point, and round-headed drops of the
// body's colour that swim in it. Every row is [half width, x, y, x, y, ..] from its head to its tail, in the pixels of a photograph; `at` turns
// a pixel into metres. looks: {fire, hole: colours, edge: [colour, width] of the fire's line, halo: [colour, width] along the drops, rim: [colour, width] round them}.
const bezel=(pts,n)=>{const m=pts.length,P=i=>pts[Math.max(0,Math.min(m-1,i))];return Array.from({length:n+1},(_,k)=>{const s=Math.min(m-1.0001,k/n*(m-1)),i=Math.floor(s),f=s-i,[a,b,c,d]=[P(i-1),P(i),P(i+1),P(i+2)];return [0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*f+(2*a[j]-5*b[j]+4*c[j]-d[j])*f*f+(3*b[j]-a[j]-3*c[j]+d[j])*f**3));});};
const plume=(row,at,kind)=>{
 const [r,...v]=row,o=at(0,0),e=at(100,0),R=r*Math.hypot(e[0]-o[0],e[1]-o[1])/100,q=[];for(let i=0;i<v.length;i+=2)q.push(at(v[i],v[i+1]));
 const c=bezel(q,30),len=[0];for(let i=1;i<c.length;i++)len.push(len[i-1]+Math.hypot(c[i][0]-c[i-1][0],c[i][1]-c[i-1][1]));
 const L=len.at(-1),A=[],B=[],put=(i,g)=>{const a=c[Math.max(0,i-1)],b=c[Math.min(c.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/l*g,ny=(b[0]-a[0])/l*g;A.push([c[i][0]+nx,c[i][1]+ny]);B.push([c[i][0]-nx,c[i][1]-ny]);};
 // (a drop: half a circle at its head, a waist, a tail that thins to a hair; a tongue: broad at its root, a belly, a point)
 for(let i=0;i<c.length;i++){const s=len[i],u=s/L;put(i,kind?R*(1-u)**.80*(1+.25*Math.sin(Math.PI*u))*Math.sqrt(Math.min(1,u/.10)):u<1&&R*(1-.80*smoothd(u/.75))*(1-u)**.35);}
 if(kind)return [...A,...B.reverse()];
 // the round head stands ahead of the first point
 const a=Math.atan2(c[0][1]-c[1][1],c[0][0]-c[1][0]),head=Array.from({length:9},(_,k)=>{const w=a+Math.PI/2-(k+1)*Math.PI/10;return [c[0][0]+R*Math.cos(w),c[0][1]+R*Math.sin(w)];});
 const near=Math.hypot(A[0][0]-head[0][0],A[0][1]-head[0][1])<Math.hypot(B[0][0]-head[0][0],B[0][1]-head[0][1]);
 return near?[...A.reverse(),...head,...B]:[...B.reverse(),...head,...A];
};
const soft=p=>bezel([...p,p[0]],p.length*5); // (a sheet with a rounded outline)
const blaze=(t,at,{sheet=[],tongues=[],drops=[],clip=true,over=[]},{fire,hole,edge,halo,rim})=>{
 const {c,X,Y,metre:M}=t,wind=p=>p.reduce((s,[x,y],i)=>{const [u,v]=p[(i+1)%p.length];return s+x*v-u*y;},0)<0?[...p].reverse():p;
 const add=p=>{p.forEach(([x,y],i)=>i?c.lineTo(X(x),Y(y)):c.moveTo(X(x),Y(y)));c.closePath();},paint=(list,f,l)=>{if(!list.length)return;c.beginPath();list.forEach(add);if(l){c.strokeStyle=l[0];c.lineWidth=l[1]*M;c.lineJoin='round';c.stroke();}if(f){c.fillStyle=f;c.fill();}};
 const S=[...sheet.map(p=>wind(p.map(([x,y])=>at(x,y)))),...tongues.map(r=>wind(plume(r,at,1)))],D=drops.map(r=>wind(plume(r,at,0)));
 if(edge)paint(S,null,edge);if(fire==='paint'){c.save();c.globalCompositeOperation='destination-out';paint(S,'#000');c.restore();}else if(fire)paint(S,fire);for(const [p,f] of over)paint([p.map(([x,y])=>at(x,y))],f); // (over: more colour within the sheet)
 c.save();if(clip&&S.length){c.beginPath();S.forEach(add);c.clip();}
 for(const h of halo?Array.isArray(halo[0])?halo:[halo]:[])paint(D,null,h);if(rim)paint(D,null,rim);if(hole==='paint'){c.globalCompositeOperation='destination-out';paint(D,'#000');}else if(hole)paint(D,hole);c.restore(); // ('paint': cut out, so that the body shows)
};
// The badge of a show, drawn for this game: licks of flame round a shield, a band of chequers, a ribbon, plain lettering. (d, x) its middle, w its
// breadth in metres; turn -1: read from behind the car, 1: from ahead. fire: [colour, its line]; rows of lettering: [text, height, size, colour, edge].
const crest=(t,d,x,w,{turn=-1,fire=['#c8281e','#17181a'],plate='#f1efe8',line='#17181a',ribbon='#c8281e',check=true,rows=[]})=>{
 const at=(u,v)=>turn<0?[d-v*w,x-u*w]:[d+v*w,x+u*w],both=l=>l.flatMap(([r,...p])=>[[r,...p],[r,...p.map((q,i)=>i%2?q:-q)]]);
 blaze(t,at,{tongues:both([[.085,.26,-.10,.40,.08,.37,.30,.47,.56],[.070,.16,.02,.27,.22,.21,.40,.27,.60],[.060,.34,-.20,.52,-.08,.56,.10,.68,.26],[.055,.26,-.26,.44,-.32,.54,-.24,.64,-.10],[.045,.12,-.32,.26,-.42,.36,-.42,.46,-.34]])},{fire:fire[0],edge:[fire[1],w*.040]});
 const S=soft([[-.36,.10],[0,.16],[.36,.10],[.41,-.03],[.33,-.24],[0,-.40],[-.33,-.24],[-.41,-.03]]).map(([u,v])=>at(u,v)),draw=(p,o)=>t.trace((m,l)=>{m(...p[0]);for(const q of p.slice(1))l(...q);l(...p[0]);},o);
 draw(S,{line,w:w*.050});draw(S,{fill:plate});
 if(check)for(let i=0;i<10;i++)for(let j=0;j<2;j++)if((i+j)%2)draw([[-.35+i*.07,-.205-j*.05],[-.28+i*.07,-.205-j*.05],[-.28+i*.07,-.255-j*.05],[-.35+i*.07,-.255-j*.05]].map(([u,v])=>at(u,v)),{fill:line});
 if(ribbon){const R=[[-.50,.05],[-.40,.10],[0,.13],[.40,.10],[.50,.05],[.46,-.03],[.50,-.11],[.38,-.07],[0,-.04],[-.38,-.07],[-.50,-.11],[-.46,-.03]].map(([u,v])=>at(u,v));draw(R,{line,w:w*.040});draw(R,{fill:ribbon});}
 for(const [text,v,size,ink,edge] of rows){const [a,b]=at(0,v);t.cut(text,a,b,size*w,ink,edge,w*.014,{turn:turn*Math.PI/2});}
};
// The kit of the convention cars, in distances from the nose; mid: where the middle of the wheelbase stands.
const lay=(t,mid)=>studio(t,{front:mid,wb:0,half:1});
// A stroke of a sign-writer's brush along a curve: thin at both ends, w wide in the middle.
const brush=({trace,curve},pts,w,col)=>{
 const n=pts.length,P=i=>pts[Math.max(0,Math.min(n-1,i))],at=u=>{const s=Math.min(n-1.0001,Math.max(0,u)*(n-1)),i=Math.floor(s),f=s-i,[p,q,r,z]=[P(i-1),P(i),P(i+1),P(i+2)];return [0,1].map(k=>.5*(2*q[k]+(r[k]-p[k])*f+(2*p[k]-5*q[k]+4*r[k]-z[k])*f*f+(3*q[k]-p[k]-3*r[k]+z[k])*f**3));},L=[],R=[];
 for(let i=0;i<=18;i++){const u=i/18,[x,y]=at(u),[a,b]=at(u-.02),[d,e]=at(Math.min(1,u+.02)),l=Math.hypot(d-a,e-b)||1,g=.0018+w/2*Math.sin(Math.PI*u)**.9;L.push([x-(e-b)/l*g,y+(d-a)/l*g]);R.push([x+(e-b)/l*g,y-(d-a)/l*g]);}
 trace(curve([...L,...R.reverse()],true),{fill:col});
};
// The monogram on the lids of the two dinner cars: strokes laid crossing on the middle line, seen from the nose. o: where its middle lies, k: its scale.
const glyph=(patch,o,k)=>{for(const p of [[[.300,-.250],[.360,-.215],[.330,-.060],[.345,.110],[.395,.215],[.300,.250],[.255,.110],[.245,-.060],[.262,-.170]],[[.400,-.055],[.400,.035],[.060,.050],[-.060,.030],[-.060,-.040],[.060,-.050]],[[.110,-.330],[.150,-.320],[.085,.300],[.040,.340],[-.030,.300],[.010,.020],[.030,-.230]],[[.040,.045],[-.110,.165],[-.270,.340],[-.340,.255],[-.190,.090],[-.060,.010]],[[.040,-.045],[-.090,-.130],[-.215,-.290],[-.290,-.215],[-.170,-.080],[-.060,-.010]]])patch(p.map(([d,x])=>[o+d*k,x*k]));};
// ==== The convention cars among the finishes, traced off photographs of the castings in the photograph's own points; banners and words of our own. ====
// at(ox, kx, oy, ky): a point of the photograph as [metres from the nose, metres up]
const at26=(ox,kx,oy,ky)=>(u,v)=>[ox-kx*u,oy-ky*v];
const pack26=(s,P)=>s.trim().split(/\s+/).map(q=>P(...q.split(',').map(Number)));
// a streamlined pennant: a round head, two streamers behind it; dir 1: the head lies towards larger x. pts in a box 1 x 1
const pennant=(S,x,y,L,h,dir,col,edge,w,text,ink,size=.50)=>{const {trace}=S,p=(a,b)=>[x+dir*a*L,y+b*h],path=(m,l,b)=>{const B=(...q)=>b(...q.flatMap((v,i)=>i%2?[]:[p(v,q[i+1])]).flat());
  m(...p(.52,-.06));B(.50,.26,.34,.42,.12,.42);B(-.10,.42,-.24,.34,-.58,.56);B(-.46,.30,-.36,.22,-.30,.16);B(-.42,.14,-.52,.06,-.62,-.02);B(-.48,-.02,-.36,-.08,-.30,-.14);B(-.38,-.24,-.44,-.34,-.50,-.50);B(-.26,-.36,-.06,-.36,.12,-.40);B(.32,-.44,.46,-.34,.52,-.06);};
 if(edge)trace(path,{line:edge,w:w*2});trace(path,{fill:col});if(text)fit26(S,text,x+dir*L*.09,y+h*.01,h*size,L*.68,ink,'#17181b',w*.4,{slant:1});};
const hiwayShow=t=>{const S=studio(t,{front:1.000,wb:3.860,half:3.96,y:.52}),{flank,trace,curve,line,fill,disc,cut,blend}=S;
 flank(()=>{const P=at26(2.340+960*.00488,.00488,1.245+645*.00488,.00488),F=at26(2.067,.002242,3.145,.002242),fl=t.flipped(),poly=(c,s)=>fill(c,...pack26(s,P)),ln=(c,w,s)=>line(c,w,...pack26(s,P)),bend=(c,w,s)=>trace(curve(pack26(s,P)),{line:c,w});
  // evening over the park: lilac sky, two banks of cloud
  const [x0,y0]=P(83,645),[x1,y1]=P(960,313);
  t.c.save();t.c.beginPath();t.c.rect(Math.min(t.X(x0),t.X(x1)),t.Y(y1),Math.abs(t.X(x0)-t.X(x1)),t.Y(y0)-t.Y(y1));t.c.clip();
  fill(blend(x0,y1,x0,y0,[0,'#565078'],[.35,'#7472a8'],[.62,'#8d97cc'],[.80,'#b4a9d2'],[1,'#c2aac8']),[x0,y0],[x1,y0],[x1,y1],[x0,y1]);
  for(const [c,o] of [['#8ea6d4',10],['#dfe6f2',0]]){for(const [u,v,r] of [[118,482,20],[150,458,26],[190,430,32],[232,414,34],[272,404,38],[312,398,36],[350,412,32],[385,432,30],[415,452,26],[250,440,40],[320,440,40],[180,460,28],[360,455,28],[440,475,18],[780,345,26],[815,330,30],[850,338,34],[890,346,34],[925,362,28],[950,380,20],[860,362,30],[800,365,22]])disc(c,...P(u,v+o),r*.00488);}
  // far hills, the near ridge with its castle, palms
  poly('#5a4870','83,592 130,570 190,583 240,560 300,566 360,572 390,566 430,582 470,590 560,578 600,560 700,585 800,590 830,560 870,556 905,585 930,592 960,588 960,645 83,645');
  poly('#1c1722','83,606 140,604 200,612 260,600 330,606 400,592 450,604 505,600 522,584 536,582 540,560 545,548 550,560 554,582 575,586 600,602 680,612 760,612 850,604 960,612 960,645 83,645');
  for(const [u,v,r] of [[122,498,28],[326,528,20],[382,560,13],[918,520,20],[941,494,22]]){ln('#1c1722',.020,`${u},${v} ${u+2},640`);for(let k=0;k<9;k++){const a=k*Math.PI*2/9+.3;bend('#1c1722',.026,`${u},${v} ${u+r*.55*Math.cos(a)},${v-r*.55*Math.sin(a)-4} ${u+r*Math.cos(a)},${v-r*.72*Math.sin(a)+5}`);}}
  // the tower, the yellow posts, the orange track with its loop
  ln('#241c2a',.034,'503,440 503,640');poly('#241c2a','493,440 513,440 511,462 495,462');ln('#241c2a',.012,'503,425 503,445');
  for(const [u,v] of [[158,486],[300,486],[469,352]])for(const o of [-13,0,13])ln('#f2c828',.017,`${u},${v} ${u+o},645`);for(const u of [620,632,847,951])ln('#f2c828',.020,`${u},585 ${u-4},645`);
  for(const [c,w] of [['#8a2410',.066],['#f2622c',.046]]){bend(c,w,'80,629 150,629 215,630 280,627 330,606 366,558 396,482 424,412 450,391 478,388 512,402 545,428 600,470');trace(curve(pack26('232,478 268,490 293,520 298,556 286,596 258,622 224,622 190,600 168,560 168,522 190,490',P),true),{line:c,w});bend(c,w,'860,572 910,552 962,534');}
  t.c.restore();
  // the sign (its boards read the right way on either side of the lorry)
  const m=u=>fl?u:2*736-u,Q=(u,v)=>P(m(u),v),box=(c,a,b,d,e)=>fill(c,Q(a,b),Q(d,b),Q(d,e),Q(a,e)),say=(s,u,v,h,ink,edge,w,o)=>cut(s,...Q(u,v),h,ink,edge,w,o);
  for(const [u,a,b] of [[631,395,410],[689,395,410],[738,395,410],[806,392,500]])box('#c0341c',u-6,a,u+6,b);
  for(const [a,b] of [[606,655],[664,714],[727,748]]){box('#a8a49c',a-4,322,b+4,403);box('#17120f',a,326,b,399);}
  say('2',631,362,.250,'#ec3a20',null,0,{squash:.78});say('6',689,362,.250,'#ec3a20',null,0,{squash:.78});say('th',738,378,.070,'#f4f0e4',null,0,{slant:1});
  fill('#ece038',Q(751,362),Q(862,362),Q(852,390),Q(751,390));say('ANNUAL',804,376,.082,'#f8f6ee','#17120f',.012,{slant:1});
  fill('#d8d2e4',Q(566,487),Q(894,487),Q(862,592),Q(600,592));fill('#f0e02c',Q(572,492),Q(888,492),Q(858,586),Q(604,586));fill('#d2331c',Q(592,506),Q(868,506),Q(845,572),Q(616,572));
  say('COLLECTORS',729,525,.122,'#ffffff','#7a1408',.006,{squash:.98});say('CONVENTION',729,554,.122,'#ffffff','#7a1408',.006,{squash:.98});
  fill('#c4d0d4',Q(640,588),Q(822,588),Q(806,634),Q(656,634));fill('#7e9aa2',Q(645,591),Q(817,591),Q(802,630),Q(660,630));say('GARDEN GROVE, CA',731,603,.050,'#f4f6f4',null,0,{squash:.95});say('OCT 3-7, 2012',731,619,.050,'#f4f6f4',null,0,{squash:.95});box('#d0402a',716,634,727,645);
  {const [x,y]=Q(726,448);pennant(S,x,y,2.00,.62,fl?-1:1,'#d83820','#f6f2ea',.022,'ON TOUR','#ffffff',.42);}
  // the flames on the cab
  trace(curve(pack26('820,850 745,800 640,715 560,685 500,690 430,720 365,720 330,690 290,645 240,630 150,640 240,637 285,655 320,700 360,729 430,729 500,706 550,715 575,750 560,780 520,786 470,765 410,740 370,745 340,765 290,760 240,735 200,690 150,668 60,675 150,681 200,705 245,750 300,775 350,775 400,768 435,800 425,825 400,838 372,850 330,830 270,795 200,790 130,795 50,770 130,803 200,800 265,806 320,840 370,865 420,860 470,830 540,800 620,790 690,795 735,815 725,855 710,885 680,885 630,860 590,835 540,834 480,855 540,842 590,846 640,885 690,912 730,890 770,866',F),true),{fill:'#5d62c6',line:'#e2502a',w:.020});
 });};
// letters pressed into a given width
const fit26=(S,text,x,y,h,w,ink,edge,ew,o={})=>{const c=S.c;c.save();c.font=(o.slant?'italic ':'')+(o.font||'900')+' '+h*S.M*1.38+'px '+(o.face||'Arial, Helvetica, sans-serif');const k=w*S.M/c.measureText(text).width;c.restore();S.cut(text,x,y,h,ink,edge,ew,{...o,squash:k});};
const script26={font:'700',face:'"Snell Roundhand","Brush Script MT","Segoe Script","Dancing Script",cursive',slant:1};
// 1: the convention's own; 2: an invented haulier. Black flames pour forward from the tail over the sides and the roof.
const coeShow=own=>t=>{const S=studio(t,{front:.620,wb:5.600,half:5.40,y:.50}),{flank,plan,trace,curve,line,fill,disc,cut,fire}=S,K='#0b0a0c',R='#c8381c',G='#a6a8ae';
 const P=at26(1885/213,1/213,1.34+380*.00479,.00479),edge=(q,k=1)=>trace(q,{line:'#c8705c',w:.030*k});
 flank(()=>{
  const front=curve(pack26('752,40 756,60 738,78 690,82 668,84 700,85 752,88 808,108 842,146 814,164 768,152 722,136 690,136 738,148 766,164 768,186 738,200 686,203 762,210 808,193 848,158 905,138 962,152 990,182 955,200 908,190 882,199 914,210 965,215 1100,219 1430,219',P));
  trace((m,l,b)=>{m(...P(40,40));front((x,y)=>l(x,y),l,b);l(...P(1430,386));l(...P(40,386));l(...P(40,40));},{fill:K});edge(front);
  for(const s of ['80,94 160,98 222,118 252,97 318,89 288,108 292,128 345,148 270,146 240,136 180,112','350,136 400,141 470,134 424,150 410,166 368,182 384,158','424,152 500,157 560,150 645,152 562,161 526,174 530,196 488,199 484,174','350,92 430,121 520,112 600,92 690,90 672,108 684,130 655,148 600,147 556,137 612,122 606,103 530,122 430,130']){const q=curve(pack26(s,P),true);trace(q,{fill:t.c.canvas?'#000':K});eye(q);}
  for(const v of [229,324])line('#cf4a24',.072,P(40,v),P(1430,v));
  const say=(s,u,v,h,w,ink,o)=>fit26(S,s,...P(u,v),h,w,ink,null,0,o),m=u=>t.flipped()?u:1470-u;
  if(own){say('Los Angeles',m(272),276,.255,1.74,'#eb9a90',script26);say('COLLECTORS CONVENTION',m(928),284,.225,4.18,'#e8e8ea');say('SEPTEMBER 30 - OCTOBER 4, 2009',735,357,.105,4.85,'#d8d8dc');}
  else{say('Valley',m(250),276,.270,1.30,'#eb9a90',script26);say('MOTOR FREIGHT LINES',m(900),284,.225,4.30,'#e8e8ea');say('COAST TO COAST - SINCE 1938',735,357,.105,4.85,'#d8d8dc');}
  const [x,y]=P(1180,158);pennant(S,x,y,1.62,.44,t.flipped()?1:-1,'#c4202c','#f4f2ee',.020,'DIECAST','#ffffff',.46);
 });
 function eye(q){t.c.save();t.c.globalCompositeOperation='destination-out';trace(q,{fill:'#000'});t.c.restore();edge(q,.9);}
 plan(()=>{
  // the crown of the cab
  fill(K,[1.02,-.86],[2.12,-.86],[2.12,.86],[1.02,.86]);
  const L=[[0,4.02,.24],[.20,4.62,.17],[-.20,4.62,.17],[.42,4.16,.22],[-.42,4.16,.22],[.64,4.80,.17],[-.64,4.80,.17],[.86,3.90,.20],[-.86,3.90,.20]].map(([x,e,w],i)=>{const s=Math.sign(x)||1,k=i%2?1:-1;return [[[6.90,x],[6.20,x-.05*s*k],[5.60,x+.08*s*k],[(5.6+e)/2,x-.05*s*k],[e,x+.05*s*k]],w];});
  fire([[8.80,-1.10],[7.6,-1.10],[6.75,-1.08],[6.60,-.6],[6.70,0],[6.60,.6],[6.75,1.08],[7.6,1.10],[8.80,1.10],[9.2,0]],L,[{line:'#c8604a',w:.050},{fill:K}]);
  for(const s of [-1,1])for(const [d,x,k] of [[6.55,.12,1],[7.35,.30,1.2],[6.75,.54,1],[7.70,.70,1.1],[8.15,.16,.9],[7.10,.90,.7]])eye(curve([[-.75,.02],[-.35,.055],[-.10,.03],[.10,.10],[.42,.07],[.75,.13],[.35,.01],[.20,-.05],[.45,-.12],[.05,-.10],[-.15,-.04],[-.45,.0]].map(([a,b])=>[d+a*k,s*(x+b*k)]),true));
  // the seal over the front of the box: a ring of small flames round a blue field
  const [d0,r]=[3.42,.66];for(let i=0;i<22;i++){const a=i/22*Math.PI*2,q=(o,e)=>[d0+Math.cos(a+o)*e,Math.sin(a+o)*e];trace(curve([q(-.10,r*.86),q(.02,r*1.05),q(.20,r*1.12),q(.14,r*.98),q(.16,r*.84)],true),{fill:'#5c1016',line:R,w:.014});}
  disc('#5c1016',d0,0,r*.93);disc(R,d0,0,r*.80);disc('#ead9d4',d0,0,r*.76);disc('#2a1c4c',d0,0,r*.72);
  const T={turn:-Math.PI/2};
  fill(R,[d0-.30,-.40],[d0-.30,.34],[d0-.25,.44],[d0-.16,.40],[d0-.13,-.40],[d0-.22,-.50]);cut(own?'23rd ANNUAL':'EST. 1938',d0-.215,0,.095,'#ffffff',null,0,{...T});
  cut(own?'COLLECTORS':'VALLEY',d0-.03,0,.130,'#f2efe8',null,0,{...T,squash:.92});cut(own?'CONVENTION':'FREIGHT',d0+.14,0,.130,'#f2efe8',null,0,{...T,squash:.92});cut(own?'Los Angeles':'Lines',d0+.31,0,.105,'#eb9a90',null,0,{...T,...script26});
 });
 S.rear(()=>fill(K,[-1.2,.5],[1.2,.5],[1.2,3.0],[-1.2,3.0]));};
const bustedShow=t=>{const S=studio(t,{front:.840,wb:3.205,half:2.75,y:.54}),{flank,plan,trace,curve,line,fill,disc,cut}=S,W='#f0efea',R='#cf1c26',Y='#f2c62a',B='#2430a0';
 const P=at26(.84+1435*.002995,.002995,895*.0028,.0028),poly=(c,s)=>fill(c,...pack26(s,P));
 flank(()=>{const fl=t.flipped();
  poly(W,'30,528 560,528 560,726 30,726');poly(R,'30,652 560,652 560,680 30,680');
  // the white that runs on under the banner and turns down to the sill
  trace(curve(pack26('470,640 700,655 900,668 1010,690 1052,735 1035,790 962,850 1000,800 1000,762 950,738 800,728 640,730 470,728',P),true),{fill:W});
  const red=curve(pack26('1010,862 1062,800 1096,742 1088,708 1040,684 940,668 800,664 660,668 560,652 480,618 400,592 345,540 300,470 372,520 440,548 500,536 470,500 400,470 330,420 285,352 372,402 440,430 408,362 470,430 520,466 620,482 800,488 950,514 1080,578 1180,636 1224,650 1290,612 1400,590 1500,597 1568,640 1596,712',P));
  const area=(m,l,b)=>{red(m,l,b);l(...P(1540,900));l(...P(1010,900));};trace(area,{fill:R});trace(red,{line:W,w:.042});
  const m=u=>fl?u:840-(u-840);
  const say=(s,u,v,h,ink,e,w,o)=>cut(s,...P(u,v),h,ink,e,w,o);
  // along the banner the letters follow its slope
  {const s='ROADSHOW',n=s.length;[...s].forEach((h,i)=>{const u=530+(i+.5)*(1090-530)/n,q=(u-530)/560,v=(566+58*q*q*1.5),r=Math.atan(.10+.32*q);cut(h,...P(fl?u:1620-u,fl?v:566+58*((1620-u-530)/560)**2*1.5),.235-.03*(fl?q:1-q),Y,'#7a1016',.010,{slant:1,squash:.86,turn:fl?r:-Math.atan(.10+.32*(1-q))});});}
  for(const [w,u,l,i,e] of [['RACE',168,.42,'#cf2a34',W],['TEAM',343,.51,'#e9d27a','#7c6a20'],['TRANSPORT',636,1.06,W,'#8c90a8']])fit26(S,w,...P(fl?u:910-u,431),.165,l,i,e,.010);
  say('DOWNHILL',fl?178:178,589,.090,'#8c9490',null,0,{slant:1,squash:.9});say('NITRO',705,802,.125,'#f08a2a','#7a3a08',.008,{slant:1});
  {const [x,y]=P(908,800);disc(W,x,y,.112);disc('#17181c',x,y,.100);disc(W,x,y,.062);cut('A1',x,y,.070,'#17181c',null,0,{squash:.8});}
 });
 plan(()=>{
  // white roof with the sign of the show, a red panel on the bonnet inside a white line
  fill(W,[1.98,-.66],[2.12,-.78],[4.52,-.78],[4.66,-.66],[4.66,.66],[4.52,.78],[2.12,.78],[1.98,.66]);
  const T={turn:-Math.PI/2},c=3.30;for(const [x,s] of [[.24,'2'],[-.02,'6']]){fill('#17181c',[2.62,x-.115],[2.98,x-.115],[2.98,x+.115],[2.62,x+.115]);cut(s,2.80,x,.26,R,null,0,{...T,squash:.8});}
  cut('ANNUAL',2.86,-.38,.085,'#17181c',null,0,{...T,slant:1});fill('#f0dc30',[3.12,-.60],[3.12,.60],[3.74,.48],[3.74,-.48]);fill(R,[3.17,-.545],[3.17,.545],[3.69,.435],[3.69,-.435]);fit26(S,'COLLECTORS',c+.02,0,.125,.92,'#ffffff',null,0,T);fit26(S,'CONVENTION',c+.24,0,.125,.84,'#ffffff',null,0,T);
  fill('#86a4b4',[3.79,-.34],[3.79,.34],[4.02,.28],[4.02,-.28]);cut('GARDEN GROVE, CA',3.86,0,.052,'#ffffff',null,0,T);cut('OCT 3-7, 2012',3.95,0,.052,'#ffffff',null,0,T);
  trace(curve([[.30,0],[.36,.18],[.56,.30],[1.0,.42],[1.60,.52],[1.60,-.52],[1.0,-.42],[.56,-.30],[.36,-.18]],true),{fill:R,line:W,w:.040});
 });
 S.rear(()=>{fill(W,[-1.3,.476],[1.3,.476],[1.3,1.02],[-1.3,1.02]);fill(R,[-1.3,.600],[1.3,.600],[1.3,.680],[-1.3,.680]);cut('RACE TEAM',0,1.315,.110,R,W,.014);});};
// The motorhome: fine lines of fire over the whole flank, glowing where they part, a black blaze in front.
const homeShow=t=>{const S=studio(t,{front:.960,wb:4.400,half:3.62,y:.62}),{flank,trace,curve,blend}=S,A=at26(4.149,.002078,2.296,.001702),B=at26(7.036,.001831,2.296,.0015);
 flank(()=>{
  const glow=(P,s)=>{const p=pack26(s,P),q=curve(p,true),m=[0,1].map(k=>p.reduce((a,v)=>a+v[k],0)/p.length);trace(q,{fill:'#e0601c',line:'#b02410',w:.034});trace(curve(p.map(v=>v.map((n,k)=>m[k]+(n-m[k])*.86)),true),{fill:'#f6b43a'});trace(curve(p.map(v=>v.map((n,k)=>m[k]+(n-m[k])*.52)),true),{fill:'#fbe6a4'});};
  const wire=(P,s)=>{const q=curve(pack26(s,P));trace(q,{line:'#a01c0c',w:.032});trace(q,{line:'#ee9a86',w:.011});};
  for(const s of ['620,70 760,118 900,98 1000,95 1120,130 1250,165 1400,175 1600,152 1680,165','760,118 920,115 1040,115 1120,150 1130,195 1090,215 1000,212 880,170 760,145 570,155','570,155 700,140 820,165 940,220 1060,240 1200,235 1400,200 1560,190 1680,215','570,198 680,195 800,220 920,260 1060,285 1250,270 1450,275 1600,300 1680,298','570,215 680,225 760,250 770,280 740,300 660,285 580,245','580,262 680,305 780,340 900,340 1080,320 1300,325 1500,345 1680,380','600,310 700,370 800,385 950,365 1080,365 1180,395 1235,440 1230,475 1180,495 1060,490 950,445 820,410 700,410 620,375','1100,330 1250,360 1400,420 1520,470 1680,500','620,430 720,475 830,440 920,460 1040,520 1160,545 1320,540 1500,550 1640,590 1710,650 1710,690 1660,700 1580,670 1480,620 1350,585 1150,575','625,515 720,480 830,475 900,505 900,540 860,550 780,520 720,500 630,510','700,505 780,530 870,570 1000,580 1180,578 1350,595 1480,640 1540,700 1530,745 1470,750 1330,730 1180,660 1040,625 900,620 760,630 640,600','630,630 720,665 850,670 950,690 980,720 960,750 880,745 760,700 640,680 470,645','70,610 150,655 260,660 350,675 375,705 345,735 270,720 190,680 130,645','150,715 260,755 370,740 480,690 600,690 700,720 790,770 900,785 1020,765 1150,760 1260,790 1400,850 1550,870 1700,865','190,765 300,805 420,795 500,770 555,800 555,835 510,855','80,832 200,828 320,870','600,860 720,820 880,825 1060,862','1150,760 1300,800 1450,815 1600,825 1750,815 1900,800 2000,800'])wire(B,s);
  for(const s of ['0,730 130,705 280,725 390,770 405,810 370,825 270,805 120,770 0,765','0,780 120,785 230,820 350,880 460,890 580,870 700,865 780,885 800,920 770,945 640,940 500,950 400,960 330,960','0,860 100,865 170,890 185,940 150,975 0,985','700,535 780,570 900,600 1060,595 1140,610 1155,640 1120,660 1000,665 860,640 760,585','830,535 1000,545 1200,540 1320,550 1480,585 1640,640 1760,700 1860,790 1890,870 1860,940','1400,520 1560,520 1740,570 1880,620 1960,700','0,480 70,520 125,580 110,610 60,600 0,570','375,440 430,480 430,520 390,550 300,540','370,165 420,200 400,235 370,235','375,340 520,350','370,370 525,390'])wire(A,s);
  for(const s of ['1180,655 1260,720 1380,770 1480,800 1600,810 1700,795 1650,750 1680,700 1600,690 1550,650 1560,720 1540,760 1460,765 1340,735 1250,690','1140,165 1190,165 1240,185 1320,190 1230,205 1150,220 1160,190','780,265 840,280 900,305 840,310 770,305 790,290','1210,385 1300,425 1400,490 1500,540 1400,525 1300,515 1210,520 1260,470 1250,430','920,515 960,530 990,555 940,555 910,550','985,685 1040,695 1100,725 1150,745 1080,740 1000,750 1000,715','545,765 620,765 710,795 650,810 590,835 550,862 585,815 570,785','390,675 430,690 400,705'])glow(B,s);
  for(const s of ['425,145 520,150 520,235 470,245 435,225 440,190','410,445 470,460 525,490 520,530 505,560 490,590 440,605 370,595 430,560 440,510','130,550 195,555 165,585 150,620 135,580','370,725 440,735 500,735 540,760 510,780 520,815 580,845 620,865 500,880 400,860 410,800 400,760','180,870 260,900 350,930 410,945 300,960 215,970 205,920','1130,575 1250,575 1235,610 1250,660 1300,675 1200,700 1080,705 970,680 1060,690 1140,670 1170,630','1725,735 1780,700 1840,750 1875,830 1860,900 1820,945 1830,880 1800,800 1760,755','1250,800 1290,795 1260,850 1250,830','1200,110 1310,115 1310,185 1250,150 1185,130','780,830 830,850 820,890 850,930 800,945 810,900'])glow(A,s);
  S.fill('#2c2d30',[1.60,.30],[4.42,.30],[4.42,.570],[1.60,.570]);
  for(const s of ['80,660 110,640 200,640 290,632 230,618 180,595 195,580 250,590 350,615 430,622 520,610 600,597 540,590 500,568 530,558 620,575 700,610 800,660 900,700 1000,722 1100,730 1200,725 1320,700 1430,665 1560,662 1480,650 1350,655 1260,640 1245,615 1300,595 1400,598 1520,615 1640,655 1720,690 1725,715 1680,725 1560,730 1440,740 1300,770 1160,792 1220,800 1250,825 1230,860 1180,885 1110,900 1190,910 1205,935 1180,975 1160,1060 850,1060 880,975 980,915 1040,905 940,910 840,905 825,880 850,865 940,865 990,855 1010,838 900,860 840,845 760,825 640,815 540,815 510,795 540,775 640,770 700,755 600,745 480,710 350,685 230,690 110,690','195,1050 215,975 260,962 330,965 450,985 560,1050','1180,285 1310,350 1310,450 1345,470 1310,500 1250,505 1210,480 1280,465 1180,425','1175,150 1310,195 1310,245 1175,190','375,265 520,262 520,335 430,330 475,295 420,290 375,285','1350,458 1830,455 1890,480 1940,570 1950,640 1900,590 1840,570 1920,580 1890,500 1830,468 1400,470','1740,640 1850,690 1930,750 1950,700 1920,660 1955,700 1945,780 1920,795 1880,745 1800,690'])trace(curve(pack26(s,A),true),{fill:'#0c0808',line:'#e6b0a0',w:.014});
 });};
// The hoarding on its lorry: black over red with a chequered line, a black roundel with the figures of the anniversary in front.
const signShow=t=>{const S=studio(t,{front:.960,wb:2.320,half:2.30,y:.44}),{flank,line,fill,disc,cut,trace,curve}=S,W='#f2f1ec',K='#101012',R='#d8421c';
 flank(()=>{const fl=t.flipped(),P=(u,v)=>[fl?3.940-u*.00273:1.660+u*.00273,2.440-v*.0025],box=(c,a,b,d,e)=>fill(c,P(a,b),P(d,b),P(d,e),P(a,e)),say=(s,u,v,h,w,ink,o)=>fit26(S,s,...P(u,v),h,w,ink,null,0,o);
  fill(W,[1.495,1.075],[4.4,1.075],[4.4,3.0],[1.495,3.0]);fill(W,[1.690,.80],[2.640,.80],[2.640,1.2],[1.690,1.2]);
  box(K,0,0,835,490);box(R,0,88,835,402);
  // the checks on either side
  box(W,0,216,835,256);for(let i=0;i<42;i++)box(K,i*20,i%2?216:236,i*20+20,i%2?236:256);
  say('40 Years Later and Still the Fastest !',415,47,.105,1.80,W,{slant:1});say('1968',78,448,.105,.26,W,{slant:1});say('2008',742,446,.105,.28,W,{slant:1});
  const [x,y]=P(412,290);disc(W,x,y,.462);disc(K,x,y,.440);for(let i=0;i<60;i++){const a=i/60*Math.PI*2;line('#8c8c8c',.006,[x+.405*Math.cos(a),y+.405*Math.sin(a)],[x+.428*Math.cos(a),y+.428*Math.sin(a)]);}disc(W,x,y-.03,.262);disc(R,x,y-.03,.244);disc(W,x,y-.03,.200);
  cut('40',x-.01,y+.305,.360,W,K,.040,{squash:.86,slant:1});cut('40',x-.01,y+.305,.360,W,null,0,{squash:.86,slant:1});say('TH',412+118,202,.065,.12,W);
  pennant(S,x,y+.040,1.02,.270,fl?1:-1,R,W,.016,'DIECAST',W,.50);say('SINCE 68',412,342,.052,.24,K,{slant:1});
  {const w='ANNIVERSARY',W1=[...w].map(h=>h==='I'?.5:1),n=W1.reduce((a,b)=>a+b)-1;let q=-.5;[...w].forEach((h,i)=>{q+=W1[i]/2;const a=(q-n/2)*.225;q+=W1[i]/2;cut(h,x+Math.sin(a)*.330*(fl?-1:1),y-.03-Math.cos(a)*.330,.082,W,null,0,{turn:-a});});}
  fit26(S,'ROLLING ADS',2.165,.975,.062,.54,K,null,0,{slant:1});
  // two lines on the bright sheet between the wheels
 });
 S.plan(()=>fill(W,[1.495,-1],[4.3,-1],[4.3,1],[1.495,1]));S.rear(()=>fill(W,[-1,1.075],[1,1.075],[1,3],[-1,3]));};
// The step-side: a string of small black flames under the belt, the cab black from the belt up, flames and the seal of the show on the bed's cover.
const flashCab=(S,K)=>{S.flank(()=>{S.fill(K,[1.255,1.500],[1.255,1.186],[1.34,1.176],[2.482,1.176],[2.482,1.9],[1.255,1.9]);});S.plan(()=>S.fill(K,[1.262,-1.1],[2.484,-1.1],[2.484,1.1],[1.262,1.1]));};
const flashShow=t=>{const S=studio(t,{front:.553,wb:2.896,half:2.32,y:.80}),{flank,plan,trace,curve,fill,disc,cut,fire}=S,K='#0b0b0d',P=at26(2.417,.001212,1.180,.001300);flashCab(S,K);
 flank(()=>{for(const s of ['190,115 240,97 300,93 360,97 450,108 462,118 380,113 320,101 270,113 220,123','300,97 380,91 450,99 560,116 640,111 760,100 880,109 902,126 800,109 720,106 640,123 540,140 440,140 340,119','420,61 520,53 640,67 760,85 892,110 780,105 680,117 654,111 666,95 640,79 560,65','935,90 1000,104 1120,119 1260,129 1290,119 1380,124 1400,106 1480,119 1600,134 1680,116 1760,131 1840,117 1900,101 1932,109 1860,120 1790,141 1720,161 1640,166 1560,159 1480,141 1400,131 1340,149 1260,146 1120,127 1000,113','1180,99 1260,90 1340,96 1402,112 1380,126 1330,110 1260,101','1050,159 1150,156 1270,148 1200,164','1460,139 1560,164 1660,181 1740,169 1800,143 1740,181 1650,193 1550,175','55,58 76,86 190,93 130,101 64,92','70,133 140,132 200,117 140,143'])trace(curve(pack26(s,P),true),{fill:K,line:K,w:.004});});
 plan(()=>{fill(K,[2.49,-.72],[4.40,-.72],[4.40,.72],[2.49,.72]);
  // yellow licks from the cab back over the black
  const Y='#e2ba04',L=[[.50,3.42,.115],[.24,3.05,.10],[0,3.22,.10],[-.24,3.05,.10],[-.50,3.42,.115]].map(([x,e,w],i)=>{const k=i<2.5?1:-1;return [[[2.46,x],[2.62,x+.02*k],[2.46+(e-2.46)*.55,x-.045*k],[e,x+.05*k]],w*1.5];});for(const [p,w] of L)fire(null,[[p,w]],[{fill:Y}]);
  // the seal: two chequered flags behind a red oval
  const c=3.80,W='#efeee8',R='#b3202a';for(const s of [-1,1]){const q=(a,b)=>[c+s*(.10+a*.34),-.02+b*.20-s*0+a*.05];fill(W,q(0,-1),q(1,-1),q(1,1),q(0,1));for(let i=0;i<4;i++)for(let j=0;j<4;j++)if((i+j)%2)fill('#121214',q(i/4,-1+j/2),q(i/4+.25,-1+j/2),q(i/4+.25,-.5+j/2),q(i/4,-.5+j/2));}
  const oval=(a,b,col)=>trace(curve(Array.from({length:16},(_,i)=>[c+a*Math.cos(i*Math.PI/8),b*Math.sin(i*Math.PI/8)]),true),{fill:col});
  oval(.300,.300,W);oval(.284,.284,R);oval(.190,.190,'#121214');const T={turn:Math.PI};
  fill(W,[c-.40,-.075],[c+.40,-.075],[c+.36,.075],[c-.36,.075]);fill(R,[c-.385,-.062],[c+.385,-.062],[c+.345,.062],[c-.345,.062]);
  fit26(S,'DIECAST',c,0,.082,.56,W,null,0,{...T,slant:1});cut('8th',c,.140,.100,W,null,0,T);fit26(S,'NATIONALS',c,-.128,.062,.34,W,null,0,T);fit26(S,'CHICAGO 2008',c,-.215,.040,.28,W,null,0,T);});
};
const flashPlain=t=>{const S=studio(t,{front:.553,wb:2.896,half:2.32,y:.80}),{flank,plan,line,trace,curve,fill}=S,K='#0b0b0d',w='#e4e0d6';flashCab(S,K);
 flank(()=>{line(w,.012,[.10,1.040],[1.20,1.048]);trace(curve([[1.18,1.042],[1.50,1.052],[1.85,1.078],[2.22,1.076],[1.80,1.052],[1.42,1.030],[1.75,1.018],[2.10,1.006],[1.80,.998],[1.50,1.006]],true),{fill:w});});
 plan(()=>{fill(K,[2.49,-.72],[4.40,-.72],[4.40,.72],[2.49,.72]);for(const s of [-1,1])fill(w,[2.60,s*.560],[4.18,s*.560],[4.18,s*.572],[2.60,s*.572]);});};
// Something drawn about a point of the plan, turned: fn works in metres from that point.
const turned26=(S,d,x,a,fn)=>{const c=S.c;c.save();c.translate(S.X(d),S.Y(x));c.rotate(a);c.translate(-S.X(0),-S.Y(0));fn();c.restore();};
// The hardtop of 1957: white fire from the nose over the lacquer, each tongue of the lacquer with a blue crest.
const chevy57Show=t=>{const S=studio(t,{front:.750,wb:2.921,rake:-.020,half:2.62,y:.62}),{flank,plan,trace,curve,line,fill,disc,cut}=S,W='#f2f1ee',B='#3c54c4',R='#b81c30',P=at26(2.941,.001405,.300+1068*.00130,.00130);
 const cutout=q=>{S.c.save();S.c.globalCompositeOperation='destination-out';trace(q,{fill:'#000'});S.c.restore();};
 const tongue=(pts,dy)=>{trace(curve(pts,true),{fill:B});cutout(curve(pts.map(([a,b],i)=>[a+(dy?0:.004),b-dy]),true));};
 flank(()=>{
  fill(W,...pack26('2300,-100 1560,-100 1560,372 1500,480 1192,520 1190,575 940,520 900,590 1010,640 830,702 800,770 590,695 560,770 650,800 665,882 640,930 410,883 370,940 480,1000 480,1200 2300,1200',P));
  for(const s of ['1050,380 1200,440 1400,440 1480,405 1560,360 1510,420 1560,440 1640,402 1710,412 1736,450 1730,490 1690,525 1600,515 1480,485 1350,500 1200,460','1180,500 1350,520 1440,503 1487,520 1475,555 1400,578 1320,570 1240,545 1190,520','930,500 1050,520 1150,503 1192,520 1175,560 1120,577 1040,565 960,535','640,558 760,552 880,600 960,570 1010,568 1022,600 970,640 880,650 760,600','940,660 1010,640 1080,608 1140,596 1180,625 1160,660 1100,680 1030,690','820,690 960,692 1060,683 1120,688 1132,715 1100,748 1020,762 940,745 860,715','590,680 700,700 780,688 824,705 815,735 770,755 700,745 630,715','300,738 420,733 540,785 610,750 657,748 655,790 600,820 500,820 400,770','600,850 660,808 730,778 790,780 802,820 770,850 700,875 640,880','760,890 850,828 930,783 1000,773 1042,800 1035,845 980,860 900,875','660,865 780,880 880,863 950,868 967,895 930,930 870,940 790,925 710,895','400,870 520,885 610,868 657,883 650,920 600,938 530,930 450,905','90,913 230,911 370,960 440,923 490,928 487,965 430,990 320,985 200,945','450,1020 540,963 610,955 640,985 620,1040 580,1130 480,1130','640,1080 740,978 810,951 844,975 835,1020 800,1130 660,1130','850,1080 920,988 965,963 977,1000 960,1130 870,1130'])tongue(pack26(s,P),.022);
  // the roof, white to its posts
  fill(W,[1.50,1.268],[1.62,1.268],[3.18,1.262],[3.62,1.250],[3.72,1.30],[3.72,2.0],[1.40,2.0]);
  fit26(S,'CINCINNATI',4.300,1.130,.050,.46,W,null,0,{slant:.3});{const o={...script26};fit26(S,'Special',4.312,.995,.185,.62,'#2a3a80',null,0,o);fit26(S,'Special',4.300,1.010,.185,.62,'#e6eaf2',null,0,o);}
  // four small plates behind the door
  const x=3.000,bx=(c,y,w,h)=>fill(c,[x-w,y-h],[x+w,y-h],[x+w,y+h],[x-w,y+h]);fit26(S,'SPEED+',x,.845,.042,.19,W,null,0,{slant:1});const ov=(c,y,a,b)=>trace(curve(Array.from({length:12},(_,i)=>[x+a*Math.cos(i*Math.PI/6),y+b*Math.sin(i*Math.PI/6)]),true),{fill:c});ov(W,.735,.092,.052);ov(R,.735,.080,.042);fit26(S,'BOLT',x,.735,.036,.11,W);bx(W,.605,.080,.064);bx(R,.632,.070,.030);bx('#17181c',.580,.070,.022);fit26(S,'FUEL',x,.632,.034,.10,W);ov('#17181c',.485,.080,.044);ov('#f0c81c',.485,.074,.038);fit26(S,'OILS',x,.485,.030,.09,'#17181c');
 });
 plan(()=>{
  fill(W,[-.2,1.1],[1.02,1.1],[.92,.80],[1.36,.62],[.86,.50],[1.42,.30],[.84,.18],[1.46,0],[.84,-.18],[1.42,-.30],[.86,-.50],[1.36,-.62],[.92,-.80],[1.02,-1.1],[-.2,-1.1]);
  for(const [x,d,w] of [[.80,.42,.075],[.50,.34,.085],[.18,.46,.080],[-.18,.46,.080],[-.50,.34,.085],[-.80,.42,.075]]){const e=x>0?1:-1,q=[[1.50,x-.02*e],[1.10,x+w*.9*e],[.80,x+w*.62*e],[d+.10,x+w*1.05*e],[d,x+w*.35*e],[d+.05,x-w*.55*e],[.80,x-w*.60*e],[1.10,x-w*1.0*e]];trace(curve(q,true),{fill:B});cutout(curve(q.map(([a,b])=>[a+.012,b-.022*e]),true));}
  fill(W,[1.54,-.86],[1.54,.86],[3.68,.86],[3.68,-.86]);for(const s of [-1,1])line('#5c6474',.010,[1.92,s*.40],[2.02,s*.54,2.20,s*.575,2.55,s*.575],[2.90,s*.575,3.10,s*.54,3.18,s*.42]);
  // the badge of the show
  const T={turn:-Math.PI/2},c=2.55;for(const s of [-1,1])for(const [a,b,l] of [[.30,.10,.34],[.24,.26,.28]])trace(curve([[c+.18,s*.12],[c+.10,s*(a)],[c-.10,s*(a+b)],[c-.10-l,s*(a+b*.4)],[c-.02,s*(a+b*.7)*.92],[c+.14,s*(a-.02)]],true),{fill:R,line:B,w:.008});
  cut('11',c-.24,.03,.27,'#3c70c8','#17181c',.016,{...T,slant:1});cut('TH',c-.30,-.24,.070,'#3c70c8','#17181c',.008,{...T,slant:1});fit26(S,'ANNUAL',c-.115,0,.062,.42,W,R,.018,{...T,slant:1});
  turned26(S,c+.03,0,-Math.PI/2,()=>pennant(S,0,0,.86,.20,1,R,'#f2f1ee',.012,'DIECAST',W,.52));
  fit26(S,'COLLECTORS',c+.175,0,.090,.74,W,'#17181c',.018,T);fit26(S,'NATIONALS',c+.300,0,.100,.72,'#17181c',null,0,T);fit26(S,'APRIL 13-17 2011',c+.400,0,.045,.44,'#3c70c8',null,0,T);fit26(S,'CINCINNATI, OHIO',c+.470,0,.045,.46,R,null,0,T);
 });};
// The hardtop of 1955: white over the colour from the slash behind the door, a dart of plate along the wing, the date in gold, a sign on either lid.
const chevy55Show=t=>{const S=studio(t,{front:.790,wb:2.921,rake:-.015,half:2.50,y:.62}),{flank,plan,trace,curve,line,fill,cut}=S,W='#f3f2ee',K='#17181c',R='#c8202c',N='#28306c';
 flank(()=>{
  fill(W,[1.36,2.0],[1.42,1.262],[2.94,1.240],[3.02,1.200],[2.84,.960],[2.80,.918],[3.60,.950],[4.95,.985],[4.95,2.0]);
  // (the bright bar at the slash with a dark edge on both sides, the bright line behind it)
  fill(K,[2.985,1.205],[3.125,1.205],[2.945,.930],[2.785,.930]);fill('#d4d8dc',[3.010,1.200],[3.095,1.200],[2.925,.935],[2.820,.935]);line(K,.026,[2.90,.922],[3.6,.952],[4.75,.984]);line('#d4d8dc',.014,[2.90,.924],[3.6,.954],[4.75,.986]);
  const dart=[[.10,1.098],[.60,1.112],[1.20,1.108],[1.32,1.082],[2.24,1.050],[2.24,1.040],[1.30,1.036],[.70,1.062],[.10,1.082]];fill(K,...dart.map(([d,y])=>[d,y+(y>1.075?.012:-.012)]));fill('#cfd3d8',...dart.map(([d,y])=>[d+.02,y]));
  fit26(S,'APRIL 2002',3.86,1.105,.058,.62,'#c8a24a',null,0,{font:'700'});
  const [x,y]=[2.20,.560];pennant(S,x,y,.46,.120,t.flipped()?1:-1,'rgba(255,255,255,.0)','#f3f2ee',.006,'DIECAST','#f3f2ee',.44);
 });
 plan(()=>{
  fill(W,[1.52,-.80],[1.52,.80],[3.06,.80],[3.06,1.05],[4.95,1.05],[4.95,-1.05],[3.06,-1.05],[3.06,-.80]);
  const T={turn:-Math.PI/2};fit26(S,'2ND ANNUAL',3.80,0,.080,.74,N,null,0,T);turned26(S,3.945,0,-Math.PI/2,()=>pennant(S,0,0,1.02,.175,-1,R,null,0,'DIECAST',W,.56));fit26(S,"COLLECTOR'S",4.105,0,.078,.72,N,null,0,T);fit26(S,'NATIONALS',4.255,0,.135,1.00,W,R,.016,T);
  // on the bonnet a house with a heart over its chimney
  const c=.66;fill(K,[c-.215,-.222],[c-.215,.222],[c+.16,.222],[c+.335,0],[c+.16,-.222]);fill(W,[c-.20,-.205],[c-.20,.205],[c+.155,.205],[c+.315,0],[c+.155,-.205]);
  const heart=(d,x,r,col)=>trace((m,l,b)=>{m(d-r,x);b(d-r*.2,x+r*.9,d+r*.9,x+r*1.25,d+r*.72,x+r*.40);b(d+r*.68,x+r*.15,d+r*.52,x+r*.02,d+r*.45,x);b(d+r*.52,x-r*.02,d+r*.68,x-r*.15,d+r*.72,x-r*.40);b(d+r*.9,x-r*1.25,d-r*.2,x-r*.9,d-r,x);},{fill:col});
  heart(c+.03,0,.150,R);heart(c+.03,0,.085,'#f0c040');line(W,.024,[c+.20,-.12],[c+.40,-.12]);heart(c+.46,-.12,.060,W);heart(c+.46,-.12,.034,R);const T2={turn:Math.PI/2};fit26(S,'CARS FOR',c-.285,0,.048,.32,W,null,0,T2);fit26(S,'CHARITY',c-.355,0,.048,.32,W,null,0,T2);
 });
 S.rear(()=>{fill(W,[-1.1,.985],[1.1,.985],[1.1,1.9],[-1.1,1.9]);line('#d4d8dc',.014,[-1.1,.985],[1.1,.985]);});};
// Older artwork of a body that has since been drawn taller: G carries its heights over.
const taller26=(old,G)=>t=>{let on=false;const W=p=>on?p.map(q=>q.map((v,i)=>i%2?G(v):v)):p;old({...t,both:f=>t.both(()=>{on=true;f();on=false;}),fill:(c,...p)=>t.fill(c,...W(p)),line:(c,w,...p)=>t.line(c,w,...W(p))});};
const up55=y=>y<1.092?(y-.096)*1.16+.070:y+.133;
// The estate of 1957: a wedge of brushed plate let into its hind flank, the roof and its broad post in their own colour; pins: the show car's roof.
const nomadShow=(T,pins)=>t=>{const S=studio(t,{front:.750,wb:2.921,half:2.60,y:.74}),{flank,plan,trace,curve,line,fill,cut,disc}=S,C='#e4e7ea';
 flank(()=>{
  if(T){fill(T,[1.62,1.075],[3.40,1.075],[3.40,1.9],[1.62,1.9]);fill(T,[3.30,1.468],[4.60,1.468],[4.60,1.9],[3.30,1.9]);fill('#c4c9ce',[3.40,1.02],[4.75,1.02],[4.75,1.468],[3.40,1.468]);}
  const top=[[3.10,.808],[3.22,.866],[3.42,.898],[3.90,.918],[4.40,.940],[5.10,.968]],low=[[5.10,.545],[4.60,.640],[4.10,.720],[3.60,.780],[3.10,.808]],w=(o)=>[...top.map(([d,y])=>[d,y+o]),...low.map(([d,y])=>[d,y-o])];
  trace((m,l,b)=>{m(...w(0)[0]);for(const p of w(0).slice(1))l(...p);},{fill:'#d9dcdf'});for(let j=1;j<16;j++){const v=j/16;trace(curve([0,.25,.5,.75,1].map(u=>{const d=3.28+u*1.80,hi=.880+u*.088,lo=.800-.255*u**1.25;return [d,lo+(hi-lo)*v];})),{line:'rgba(120,126,134,.45)',w:.004});}
  line(C,.022,[.06,.830],[1.2,.824],[2.2,.814],[3.10,.808]);trace(curve(top),{line:C,w:.018});trace(curve(low),{line:C,w:.018});
  fit26(S,'Estate',4.50,.800,.070,.34,'#4a4e56',null,0,script26);for(const o of [0,.050,.100])line(C,.018,[.255+o,.905],[.235+o,.965]);
 });
 if(!T)return;
 plan(()=>{fill(T,[1.62,-.82],[1.62,.82],[4.36,.82],[4.36,-.82]);if(!pins)return;
  const O='#d8661c',N='#5c7aa4',I='#efe6cc',F=s=>(u,v)=>[1.92+(u-150)*.00144,(v-600)*.00132*s];
  for(const s of [-1,1]){const P=F(s),L=(c,w,q)=>trace(curve(pack26(q,P)),{line:c,w}),A=(c,q)=>trace(curve(pack26(q,P),true),{fill:I,line:c,w:.009});
   A(O,'527,330 620,250 740,205 830,210 700,226 600,290 540,350');A(O,'735,258 860,250 980,290 1080,360 960,305 860,275 740,280');A(O,'1085,182 1250,155 1400,165 1560,212 1710,282 1560,226 1400,188 1250,178 1085,212');A(O,'835,412 880,440 900,485 855,450');A(N,'785,395 860,375 960,385 1060,435 950,402 860,395 790,412');A(N,'580,430 610,398 670,395 720,430 670,412 610,420');A(N,'372,375 430,374 470,392 380,392');
   for(const q of ['527,335 430,450 395,530 390,600','530,350 556,430 562,520 556,600','950,215 1085,182','950,215 1040,265 1140,355 1080,440 1055,520 1055,600','735,262 600,370 700,378 800,430 835,520 838,600','735,262 760,340 800,420 850,480 930,505','715,335 760,420 790,510 870,522 800,440 715,335','240,505 300,470 370,458 430,465 370,490 300,508 240,505','410,530 440,465 515,530 410,530','600,550 700,520 780,500 830,500 940,560 1050,598'])L(O,.012,q);
   for(const q of ['465,255 500,330 530,420 536,520 530,600','300,445 360,400 430,390 500,420 545,470','540,520 600,430 680,405 745,455','685,490 740,455','685,490 780,545 900,556 1010,520 1110,480','785,395 850,470 950,545 1090,590 1190,598','1060,435 1110,475 1162,525','590,600 575,540 620,440 700,420'])L(N,.011,q);}
  const P=F(1);trace(curve(pack26('160,600 230,574 400,567 640,577 940,600 640,623 400,633 230,626',P),true),{fill:I,line:N,w:.006});
  // the badge: a hot rod in a round field under a pennant
  const c=3.905,K='#17181c',ring=(r,col)=>disc(col,c,0,r),T1={turn:-Math.PI/2};ring(.292,O);ring(.268,K);ring(.250,I);
  turned26(S,c,0,-Math.PI/2,()=>{const q=(...p)=>p;disc(K,.12,.10,.085);disc('#aab4c4',.12,.10,.052);disc(K,-.10,.075,.060);disc('#aab4c4',-.10,.075,.034);fill('#33456c',q(-.20,.085),q(-.18,.0),q(-.02,-.02),q(.0,.03),q(.16,.035),q(.17,.075),q(.0,.10));fill(K,q(-.19,-.005),q(-.15,-.10),q(-.05,-.10),q(-.02,-.02));fill('#aab4c4',q(.02,.03),q(.03,-.05),q(.12,-.05),q(.13,.03));});
  fit26(S,'2007',c+.175,0,.052,.20,O,null,0,T1);turned26(S,c-.235,0,-Math.PI/2,()=>pennant(S,0,0,1.02,.185,1,O,K,.012,'DIECAST','#fff',.54));
  for(const [w,a0,k] of [['21st Annual Collectors Convention',0,1]]){const n=w.length;[...w].forEach((h,i)=>{const a=((i-(n-1)/2)*.094)*k,r=.330;S.c.save();cut(h,c+r*Math.cos(a),-r*Math.sin(a),.040,K,null,0,{turn:-Math.PI/2-a+0,squash:.85});S.c.restore();});}
 });};
// The high truck: a word and a row of slashes along the bed, a line that runs back into a small flame, a broad band along the sill.
const powerShow=(W,own)=>t=>{const S=studio(t,{front:.850,wb:2.950,half:2.60,y:.60}),{flank,plan,trace,curve,line,fill,cut,disc}=S;
 const P=(u,v)=>{const a=u-1108,b=v-525;return [.850-(a*.9957-b*.092)*.003718,.545+(-a*.092-b*.9957)*.003718];},poly=q=>fill(W,...pack26(q,P));
 flank(()=>{
  trace(curve(pack26('1080,291 895,302 600,326 400,345 260,355 200,372 160,390 125,397 100,389 66,384 95,402 122,406 104,417 86,417 110,429 150,421 200,399 260,379 400,358 600,336 895,309 1080,294',P),true),{fill:W});
  poly('46,309 205,299 194,350 160,356 118,363 80,374 54,374');for(let j=0;j<12;j++){const f=j/11,x=232+f*352,y0=301-f*26,y1=347-f*26;fill(W,P(x-9,y0),P(x+9,y0-1),P(x-10,y1),P(x-28,y1+1));}
  {const [x,y]=P(127,336);fit26(S,'MULE',x,y-.025,.125,.40,own?'#4a1070':W==='#14110e'?'#e4dccb':'#16181c');}
  poly('430,455 620,437 980,404 980,470 905,475 600,505 440,512');line(W,.012,P(425,445),P(980,395));
 });
 plan(()=>{for(const s of [-1,1])fill(W,[.44,s*.035],[.44,s*.255],[1.22,s*.255],[1.22,s*.035]);if(!own)return;
  const c=2.18,T={turn:-Math.PI/2},ov=(a,b,col,l)=>trace(curve(Array.from({length:20},(_,i)=>[c+a*Math.cos(i*Math.PI/10),b*Math.sin(i*Math.PI/10)]),true),{fill:col,...l?{line:l,w:.012}:{}});
  for(const s of [-1,1])for(const e of [-1,1])trace(curve([[c+e*.24,0],[c+e*.33,s*.22],[c+e*.27,s*.48],[c+e*.10,s*.62]]),{line:'#d86ae0',w:.012});
  ov(.270,.560,'#d9d6e0','#8f6aa8');ov(.250,.535,'#17121c');S.c.save();S.c.beginPath();S.c.ellipse(S.X(c),S.Y(0),.250*S.M,.535*S.M,0,0,7);S.c.clip();fill('#7a4a9a',[c-.3,-.6],[c-.3,.6],[c-.11,.6],[c-.11,-.6]);fill('#e8784c',[c-.13,-.6],[c-.13,.6],[c-.04,.6],[c-.04,-.6]);fill('#17121c',[c+.3,-.6],[c-.02,-.6],[c-.075,-.36],[c-.01,-.18],[c-.09,.04],[c-.02,.24],[c-.07,.42],[c-.01,.6],[c+.3,.6]);S.c.restore();
  fit26(S,'29th ANNUAL',c-.185,0,.046,.42,'#f2f0f4',null,0,T);turned26(S,c-.095,0,-Math.PI/2,()=>pennant(S,0,0,.60,.105,1,'#e0482c','#f0c23a',.006,'DIECAST','#f6d23c',.56));fit26(S,'COLLECTORS',c+.015,0,.092,.86,'#f2f0f4',null,0,T);fit26(S,'Convention',c+.110,0,.064,.58,'#f2f0f4',null,0,{...T,...script26});fit26(S,'LOS ANGELES 2015',c+.180,0,.036,.44,'#f2f0f4',null,0,T);
 });
 S.rear(()=>{fill(W,[-.640,1.215],[.640,1.215],[.640,1.500],[-.640,1.500]);});};
// The jet truck: its name in a brush hand on the doors, the banner of the show on the bonnet.
const turbineShow=t=>{const S=studio(t,{front:.629,wb:4.403,half:3.30,y:.575}),{flank,plan,trace,curve}=S,R='#d2341a',W='#e9e6dd',o={...script26,font:'900',turn:-.05};
 flank(()=>{const fl=t.flipped(),q=fl?-1:1;fit26(S,'Turbine',2.030-q*.050,1.325,.140,.580,R,null,0,o);fit26(S,'Time',2.030+q*.060,1.155,.140,.360,R,null,0,o);fit26(S,'TRUCKING',2.030,1.010,.058,.340,R,null,0);});
 plan(()=>{const T={turn:-Math.PI/2};trace(curve([[.560,0],[.600,.220],[.700,.330],[.900,.345],[1.030,.250],[1.080,0],[1.030,-.250],[.900,-.345],[.700,-.330],[.600,-.220]],true),{fill:W});trace(curve([[.580,0],[.618,.205],[.710,.310],[.895,.325],[1.015,.236],[1.060,0],[1.015,-.236],[.895,-.325],[.710,-.310],[.618,-.205]],true),{fill:'#1c3f8f'});
  fit26(S,'15th ANNUAL',.690,0,.066,.400,W,null,0,T);turned26(S,.800,0,-Math.PI/2,()=>pennant(S,0,0,.600,.130,1,R,W,.008,'DIECAST','#f6d23c',.56));fit26(S,'COLLECTORS',.905,0,.066,.470,W,null,0,T);fit26(S,'NATIONALS',.985,0,.056,.340,'#f6d23c',null,0,T);});};
// ==== (end of the convention cars) ====
export const ART26={
 // Furrows: green lines ploughed side by side along the flank, turning up together behind the front wheel.
 oxbow:[({line,both})=>{const S=d=>d-2.36,G='#0d6a4c',C='#b8733c';
  // furrows: they run level along the cab, climb behind the door and go on along the sleeper
  both(()=>{for(let j=0;j<5;j++){const y=1.60+j*.085;line(j===2?C:G,.030,[S(.20),y-.10],[S(1.02),y-.10],[S(1.18),y-.10,S(1.22),y+.12,S(1.40),y+.12],[S(1.52),y+.12]);line(j===2?C:G,.030,[S(1.67),y+.12],[S(2.43),y+.12]);}
   for(let j=0;j<3;j++)line(j===1?C:G,.026,[S(1.25),.94+j*.055],[S(1.52),.94+j*.055]);});}],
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
 huayra:[
  // 碳影流光: strakes of orange drawn out of the nose, over the wings and along the door.
  ({fill,line,word,both,top,sides})=>{
   const O='#ff6a1a',Y='#ffb04a',G='#5a616c';
   both(()=>{
    fill(O,...run([[-.62,.640],[.10,.560],[.80,.560],[1.70,.720]]),...run([[1.70,.690],[.80,.505],[.10,.505],[-.62,.622]]));
    line(Y,.009,...run([[-.62,.600],[.10,.470],[.80,.470],[1.70,.665]]));line(G,.006,...run([[-.62,.575],[.10,.435],[.80,.435],[1.70,.640]]));
    word('NOTTURNO',.02,.620,.040,O,{slant:1});
   });
   top(()=>sides(s=>{fill(O,...run([[-2.24,s*.20],[-1.70,s*.27],[-1.15,s*.43]]),...run([[-1.15,s*.50],[-1.70,s*.33],[-2.24,s*.23]]));line(Y,.009,...run([[-2.24,s*.17],[-1.70,s*.235],[-1.15,s*.39]]));line(O,.030,...run([[.95,s*.50],[1.5,s*.46],[2.2,s*.42]]));}));
  },
  // 三色赛道日 16: the Italian colours sweeping back from the front wheel, a number on the door.
  ({fill,line,word,roundel,both,top,sides})=>{
   const G='#0a7a43',R='#c3101a',K='#101318';
   both(()=>{
    for(const [q,o] of [[G,0],[R,-.092]])fill(q,...run([[-.70,.440+o],[.15,.375+o],[.95,.440+o],[1.75,.700+o]]),...run([[1.75,.632+o],[.95,.360+o],[.15,.300+o],[-.70,.395+o]]));
    roundel(-.10,.560,.140);word('PETRAXA',.47,.590,.036,K,{slant:1});
   });
   top(()=>{sides(s=>line(K,.008,...run([[-2.24,s*.150],[-1.70,s*.185],[-1.15,s*.26]])));fill(G,[-2.24,-.12],[-1.15,-.19],[-1.15,-.07],[-2.24,-.045]);fill(R,[-2.24,.12],[-1.15,.19],[-1.15,.07],[-2.24,.045]);});
  },
 ],
 p312:[
  // 赛道红 1 号: white discs with a plain figure one on the nose, both doors and the tail deck, a few small stickers.
  ({line,disc,word,both,top,plate})=>{
   const W='#f4f3ee',K='#0c0d10',Y='#f4c414';
   both(()=>{
    disc(W,-.215,.480,.196);word('1',-.215,.476,.250,K);
    disc(Y,.055,.560,.030);word('C',.055,.560,.030,K);disc(W,.445,.560,.034);disc('#c3101a',.445,.560,.026);disc(W,.445,.560,.014);
    disc(Y,1.780,.500,.058);word('VELTRIX',1.780,.500,.017,'#c3101a');
    disc('#1d5fc0',1.620,.660,.036);word('MIKAN',1.620,.660,.013,W);
    word('HELIOR',-1.70,.335,.026,W);
   });
   top(()=>{disc(W,-1.590,0,.215);word('1',-1.590,0,.250,K,{turn:-Math.PI/2});disc(W,1.500,-.060,.215);word('1',1.500,-.060,.250,K,{turn:Math.PI/2});});
  },
  // 深蓝私人车队 312: a broad yellow band from nose to tail and yellow boards for the number.
  ({fill,line,disc,word,both,top})=>{
   const Y='#ffd23a',W='#f4f3ee',B='#0a2c74';
   both(()=>{disc(Y,-.215,.480,.200);disc(W,-.215,.480,.180);word('312',-.215,.477,.140,B);line(Y,.014,[-.62,.315],[.60,.315]);word('SILIQA',.47,.560,.032,Y,{slant:1});});
   top(()=>{fill(Y,[-2.4,-.17],[2.4,-.17],[2.4,.17],[-2.4,.17]);for(const s of [-1,1])line(Y,.012,[-2.4,s*.205],[2.4,s*.205]);word('312',-1.590,0,.170,B,{turn:-Math.PI/2});word('312',1.500,0,.170,B,{turn:Math.PI/2});});
  },
  // 电镀红 25 号: the heritage set's car, white discs and a slim 25 on nose, flanks and tail.
  ({disc,word,both,top})=>{
   const W='#f4f3ee',K='#0c0d10';
   both(()=>{disc(W,-.215,.480,.196);word('25',-.215,.476,.200,K,{squash:.80});});
   top(()=>{disc(W,-1.590,0,.215);word('25',-1.590,0,.215,K,{turn:Math.PI/2,squash:.80});disc(W,1.500,-.060,.215);word('25',1.500,-.060,.215,K,{turn:-Math.PI/2,squash:.80});});
  },
 ],
 rockster:[
  // 雪夜星光: snowflakes over the roof.
  ({line,disc,top})=>{
   const W='#eef4ff',L='#8ab8f0';
   top(()=>{
    for(const [z,x,r] of [[-.95,-.32,.17],[-.42,.28,.21],[-.30,-.40,.10],[-1.12,.30,.10],[-.72,-.02,.08],[-.18,-.10,.07]])for(let k=0;k<6;k++){
     const a=k*Math.PI/3+z,u=[Math.cos(a),Math.sin(a)],n=[-u[1],u[0]];line(W,r*.09,[z,x],[z+u[0]*r,x+u[1]*r]);
     for(const q of [-1,1])line(W,r*.07,[z+u[0]*r*.55,x+u[1]*r*.55],[z+(u[0]*.80+q*n[0]*.24)*r,x+(u[1]*.80+q*n[1]*.24)*r]);
    }
    for(let k=0;k<40;k++)disc(k%3?L:W,-1.28+(k*.618%1)*1.30,-.60+(k*.377%1)*1.20,.006+.006*(k%3));
   });
  },
  // 姜饼 25: icing piped round the roof, sugar buttons and the date.
  ({line,disc,word,top})=>{
   const W='#fbf3e4',D=['#d3141c','#1f8a4a','#ffc21a'];
   top(()=>{
    for(const x of [-.56,.56]){const a=[];for(let k=0;k<=44;k++)a.push([-1.24+k*.028,x+.026*Math.sin(k*Math.PI/2)]);line(W,.018,...a);}
    word('25',-.62,0,.34,W,{turn:-Math.PI/2});
    for(let k=0;k<6;k++)for(const s of [-1,1])disc(D[(k+(s>0?1:0))%3],-1.12+k*.20,s*.42,.030);
   });
  },
 ],
 nova:[
  // 电镀水蓝白条: two broad white ribbons with a fine line round each, on the bonnet and the boot.
  ({fill,line,top,sides})=>{
   const W='#f4f3ee';
   top(()=>sides(s=>{for(const [a,b] of [[-2.035,-.815],[1.86,2.47]]){fill(W,[a,s*.036],[b,s*.036],[b,s*.262],[a,s*.262]);line(W,.006,[a,s*.020],[b,s*.020]);line(W,.006,[a,s*.280],[b,s*.280]);}}));
  },
  // 午夜烈焰: three layers of flame licking back from the front wheel over black.
  ({fill,line,word,both,top,sides})=>{
   const Y='#ffd23c',O='#ff7a1a',R='#b81c10';
   both(()=>{
    for(const [c,o,k] of [[R,0,1],[O,.014,.82],[Y,.030,.60]])fill(c,...run([[-2.2,.24+o],[-1.4,.62+o*.4],[-.95,.66],[-.5,.36+o],[1.55*k-.3,.30+o]]),...run([[1.55*k-.3,.30+o],[.55*k-.2,.40],[.10*k-.2,.40],[1.15*k-.2,.52],[.25*k-.2,.565],[-.30,.53],[.75*k-.2,.70-o*.3],[-.10*k-.2,.725-o*.6],[-.75,.70-o*.6],[-1.4,.78-o*.6],[-2.2,.72-o]]));
    word('350',.95,.275,.105,Y,{slant:1});
   });
   top(()=>sides(s=>{for(const [c,o,k] of [[R,0,1],[O,.02,.80],[Y,.04,.58]])fill(c,...run([[-2.10,s*(.06+o)],[-1.60,s*(.10+o)],[-1.60+.95*k,s*.16]]),...run([[-1.60+.95*k,s*.16],[-1.50,s*.24],[-1.55+.62*k,s*.34],[-1.60,s*.40],[-1.62+.75*k,s*.54],[-1.75,s*(.60-o)],[-2.10,s*(.62-o)]]));}));
  },
 ],
 p959:[
  // 沙海拉力: blue, red and gold ribbons climb from the nose to the tail over pearl, a number on the door.
  ({fill,line,word,roundel,both,top,tail,sides})=>{
   const B='#1c4fb8',R='#d3202a',G='#d8a02c',at=(o,w)=>[...run([[-2.0,.40+o],[-1.2,.50+o],[-.5,.40+o],[.5,.42+o],[1.1,.62+o],[2.1,.72+o]]),...run([[-2.0,.40+o+w],[-1.2,.50+o+w],[-.5,.40+o+w],[.5,.42+o+w],[1.1,.62+o+w],[2.1,.72+o+w]]).reverse()];
   both(()=>{fill(B,...at(-.075,.060));fill(R,...at(-.010,.040));fill(G,...at(.034,.022));roundel(-.02,.560,.150,PAPER,INK,INK);word('DUNE RALLY',.10,.330,.050,B,{slant:1});word('MIKAN',1.60,.500,.050,INK,{slant:1});});
   top(()=>{sides(s=>{fill(B,[-1.95,s*.30],[-.62,s*.44],[-.62,s*.54],[-1.95,s*.38]);line(R,.030,[-1.95,s*.27],[-.62,s*.41]);line(G,.016,[-1.95,s*.245],[-.62,s*.385]);});word('59',-1.18,0,.30,INK,{turn:-Math.PI/2});});
   tail(()=>word('DUNE RALLY',0,.420,.050,B,{slant:1}));
  },
  // 银箭晨雾: bands of mist in cool greys along the lower body, a thin teal thread above them.
  ({fill,line,both,top,sides})=>{
   both(()=>{for(const [k,q] of ['#3c4650','#5a6670','#7c8892'].entries())fill(q,...run([[-2.1,.20+k*.06],[-1.0,.30+k*.05],[0,.26+k*.05],[1.0,.40+k*.05],[2.1,.46+k*.05]]),...run([[2.1,.42+k*.05],[1.0,.35+k*.05],[0,.21+k*.05],[-1.0,.25+k*.05],[-2.1,.13+k*.06]]));line('#1a9a96',.010,...run([[-2.1,.40],[-1.0,.455],[0,.415],[1.0,.555],[2.1,.615]]));});
   top(()=>sides(s=>line('#1a9a96',.014,[-1.9,s*.20],[-.62,s*.30])));
  },
 ],
 ht:[
  // 五十胜 73: a works racer's red flash from the grille to the tail on white, number boards.
  ({fill,line,word,roundel,both,top,tail,sides})=>{
   const R='#d8301c',N='#17233f';
   both(()=>{fill(R,[-2.2,.62],[-.85,.62],[-.55,.47],[2.4,.47],[2.4,.60],[-.45,.60],[-.75,.745],[-2.2,.745]);line(N,.012,[-2.2,.600],[-.87,.600],[-.57,.450],[2.4,.450]);roundel(-.02,.560,.165,PAPER,INK,N);word('HAKO RACING',.62,.665,.044,N,{slant:1});});
   top(()=>{fill(R,[-.70,-.16],[2.5,-.16],[2.5,.16],[-.70,.16]);sides(s=>line(N,.014,[-.70,s*.190],[2.5,s*.190]));});
   tail(()=>word('MIKAN',0,.690,.045,N,{slant:1}));
  },
 ],
 fd:[
  // 山道新月: a thin moon on the door, ridges in blue dusk behind it and one bright line of road.
  ({c,fill,disc,line,word,both,top,sides,X,Y,metre})=>{
   const L='#7fe0ff',A='#26406e',B='#182c50';
   both(()=>{
    c.save();c.beginPath();c.arc(X(.02),Y(.560),.140*metre,0,Math.PI*2);c.arc(X(.075),Y(.585),.122*metre,0,Math.PI*2,true);c.fillStyle='#ffe9a8';c.fill('evenodd');c.restore();
    fill(A,...run([[-2.2,.30],[-1.5,.46],[-.8,.32],[-.1,.40],[.6,.30],[1.3,.52],[1.8,.44],[2.3,.58]]),[2.3,0],[-2.2,0]);fill(B,...run([[-2.2,.18],[-1.2,.30],[-.4,.22],[.5,.27],[1.3,.36],[2.3,.38]]),[2.3,0],[-2.2,0]);
    line(L,.012,...run([[-2.2,.36],[-1.2,.42],[-.6,.26],[.2,.33],[.8,.24],[1.4,.46],[2.3,.50]]));
    for(let i=0;i<26;i++)disc('#eaf6ff',-1.8+(i*.618%1)*3.6,.60+(i*.377%1)*.24,.003+(i%3)*.0022);
    word('13',1.72,.655,.095,L,{slant:1});word('TOUGE CLUB',-.30,.200,.036,L,{slant:1});
   });
   top(()=>sides(s=>line(L,.012,...run([[-1.85,s*.06],[-1.5,s*.22],[-1.1,s*.16],[-.62,s*.36]]))));
  },
 ], f499:[
  // 电镀赛车红 24 号: the three colours of the flag in one broad band, over the roof and pods and down
  // the flanks to the sill, black pinstripes before and behind it; number on the nose and the doors.
  // (this car is longer than the sheet: roadpaint.js and the shader both draw it an eighth smaller)
  ({fill,line,disc,word,both,top})=>{
   const W='#f6f5f0',G='#1c9a58',R='#c4121a',K='#141013';
   both(()=>{
    // along the band: a = metres behind its leading edge, h = height; steeper up on the canopy
    const at=(a,h)=>[a+(h>.66?-.02-(h-.66)*1.0:.36*(.66-h)/.26-.02),h];
    const strip=(c,a,b)=>fill(c,...[1.2,.66,.40,.10].map(h=>at(a,h)),...[.10,.40,.66,1.2].map(h=>at(b,h)));
    strip(W,.120,.640);strip(G,.165,.235);strip(R,.560,.600);
    for(const a of [.005,.040,.075,.690,.725,.760])strip(K,a,a+.017);
    word('24',-.735,.350,.128,W,{squash:1.25});
   });
   top(()=>{
    // straight across the pods, a shallow vee over the roof
    const strip=(c,a,b)=>{const q=[[-1.2,0],[-.46,0],[-.40,-.10],[0,-.42],[.40,-.10],[.46,0],[1.2,0]];fill(c,...q.map(([x,o])=>[a+o,x]),...q.map(([x,o])=>[b+o,x]).reverse());};
    strip(W,.120,.640);strip(G,.165,.235);strip(R,.560,.600);for(const a of [.005,.040,.075,.690,.725,.760])strip(K,a,a+.017);
    disc(W,-2.216,0,.270);disc(R,-2.216,0,.260);disc(W,-2.216,0,.252);word('24',-2.216,0,.200,R,{turn:Math.PI/2,squash:1.35});
   });
  },
  // 摩德纳黄箭 99: black arrowheads pointing down the road and a number board on each flank.
  ({fill,line,word,roundel,both,top,sides})=>{
   const K='#15171b',W='#f6f5f0';
   both(()=>{for(const [z,w] of [[.10,.26],[.48,.13],[.72,.06]])fill(K,[z,.42],[z+.40,.90],[z+.40+w,.90],[z+w,.42],[z+.40+w,.05],[z+.40,.05]);word('99',-.735,.350,.128,K,{squash:1.2,slant:1});word('ROTOR',1.86,.600,.050,K,{slant:1});});
   top(()=>{sides(s=>line(K,.030,[-2.55,s*.34],[-1.40,s*.30]));fill(K,[-2.50,0],[-2.10,.20],[-1.98,.20],[-2.36,0],[-1.98,-.20],[-2.10,-.20]);for(const [z,w] of [[.10,.26],[.48,.13]])fill(K,[z,0],[z+.40,1.2],[z+.40+w,1.2],[z+w,0],[z+.40+w,-1.2],[z+.40,-1.2]);});
  },
 ],
 p4:[
  // 镀铬红白条: red edged with white from nose to roof, brush strokes of red, white and black over the
  // wings, checks over the rear wheels.
  ({fill,line,word,both,top,sides})=>{
   const W='#f6f5f0',R='#d8281c',K='#121316';
   both(()=>{
    // the strokes come down off the haunch and run out over the wheel arch
    fill(K,...run([[.34,.600],[.70,.720],[1.10,.790],[1.60,.760],[2.10,.700]]),...run([[2.10,.640],[1.60,.690],[1.10,.735],[.74,.660],[.34,.585]]));
    fill(R,...run([[.42,.640],[.66,.742],[1.00,.812]]),...run([[1.00,.790],[.70,.708],[.42,.628]]));
    const arc=(c,a0,a1,r0,r1)=>{const p=(a,r)=>[1.20+r*Math.cos(a),.325+r*Math.sin(a)];fill(c,...Array.from({length:7},(_,i)=>p(a0+(a1-a0)*i/6,r0)),...Array.from({length:7},(_,i)=>p(a1+(a0-a1)*i/6,r1)));};
    arc(W,2.75,2.30,.365,.455);arc(K,2.30,2.02,.365,.455);arc(W,2.02,1.62,.365,.455);arc(R,1.62,1.28,.365,.455);
    word('VELTRIX',.545,.462,.026,K);fill(W,[.660,.500],[.740,.500],[.700,.430]);fill(R,[.678,.490],[.722,.490],[.700,.452]);
   });
   top(()=>{
    fill(W,[-2.4,-.200],[.42,-.200],[.42,.200],[-2.4,.200]);fill(R,[-2.4,-.095],[.42,-.095],[.42,.095],[-2.4,.095]);
    sides(s=>{
     // nose: black tongues either side of the stripe, stripes over each front wing
     fill(K,...run([[-2.04,s*.225],[-1.72,s*.235],[-1.54,s*.270]]),...run([[-1.50,s*.430],[-1.66,s*.560],[-1.90,s*.545],[-2.06,s*.420]]));
     fill(W,...run([[-1.86,s*.560],[-1.50,s*.600],[-1.05,s*.640],[-.82,s*.700]]),...run([[-.82,s*.760],[-1.10,s*.740],[-1.50,s*.735],[-1.80,s*.720]]));
     fill(R,...run([[-1.74,s*.630],[-1.45,s*.660],[-1.05,s*.690],[-.76,s*.770]]),...run([[-.76,s*.800],[-1.05,s*.760],[-1.45,s*.735],[-1.72,s*.700]]));
     // tail: white between two black strokes along each haunch, red where they start
     fill(K,...run([[.46,s*.560],[.90,s*.520],[1.40,s*.500],[2.05,s*.560]]),...run([[2.05,s*.640],[1.40,s*.575],[.90,s*.590],[.46,s*.600]]));
     fill(W,...run([[.46,s*.600],[.90,s*.590],[1.40,s*.575],[2.05,s*.640]]),...run([[2.05,s*.740],[1.40,s*.700],[.90,s*.690],[.46,s*.650]]));
     fill(K,...run([[.60,s*.690],[.90,s*.690],[1.40,s*.700],[2.05,s*.740]]),...run([[2.05,s*.840],[1.40,s*.800],[.95,s*.780],[.60,s*.740]]));
     fill(R,...run([[.44,s*.640],[.70,s*.650],[.96,s*.700]]),...run([[.96,s*.760],[.70,s*.720],[.44,s*.700]]));
    });
   });
  },
  // 长夜黄灯 67: a yellow nose band and discs for a night race.
  ({fill,line,word,roundel,both,top})=>{
   const Y='#ffd23a',W='#f6f5f0',K='#121316';
   both(()=>{roundel(-.30,.440,.150,W,K,Y);line(Y,.012,[-1.0,.235],[.62,.235]);word('SILIQA',.545,.470,.034,Y,{slant:1});});
   top(()=>{fill(Y,[-2.4,-1.2],[-1.92,-1.2],[-1.92,1.2],[-2.4,1.2]);fill(Y,[-2.4,-.10],[.42,-.10],[.42,.10],[-2.4,.10]);for(const s of [-1,1])line(Y,.012,[-1.92,s*.140],[.42,s*.140]);roundel(-1.30,0,.190,W,K,Y);});
  },
 ],
 supra:[
  // 午夜高架 97: two ribbons of light drawn along the flank, a number board on the door.
  ({line,fill,word,roundel,both,top,sides})=>{
   const A='#7de8b0',B='#e8f7ee';
   both(()=>{
    fill(A,...run([[-2.2,.430],[-1.3,.500],[-.4,.520],[.6,.600],[1.4,.740],[2.2,.800]]),...run([[2.2,.770],[1.4,.690],[.6,.555],[-.4,.490],[-1.3,.478],[-2.2,.418]]));
    fill(B,...run([[-2.2,.395],[-1.3,.455],[-.4,.470],[.6,.520],[1.4,.640],[2.2,.720]]),...run([[2.2,.708],[1.4,.624],[.6,.506],[-.4,.458],[-1.3,.444],[-2.2,.388]]));
    roundel(-.10,.560,.150,B,INK,A);word('VELTRIX',.32,.330,.042,B,{slant:1});
   });
   top(()=>sides(s=>{line(A,.016,[-2.1,s*.36],[-1.3,s*.44],[-.75,s*.48]);line(B,.007,[-2.1,s*.32],[-1.3,s*.40],[-.75,s*.44]);}));
  },
 ],
 itr:[
  // 电镀钴蓝: a small word and a red initial low behind the doors, as on the casting.
  ({fill,line,word,both})=>{
   both(()=>{word('ROTOR',.660,.300,.034,'#f4f3ee',{slant:1});word('X',.815,.308,.070,'#d8281c',{slant:1});});
  },
  // 环道十二号: a white band down the flank with number boards.
  ({fill,line,word,roundel,both,top,sides})=>{
   const W='#f4f3ee';
   both(()=>{
    fill(W,[-2.3,.225],[-.10,.225],[1.30,.395],[2.3,.395],[2.3,.300],[1.45,.300],[.10,.110],[-2.3,.110]);
    line(W,.008,[-2.3,.245],[-.12,.245],[1.28,.418],[2.3,.418]);roundel(.02,.560,.150,W,INK,INK);word('MIKAN',.62,.560,.056,W,{slant:1});
   });
   top(()=>{sides(s=>line(W,.030,[-2.1,s*.20],[-.80,s*.30]));roundel(-1.32,0,.170,W,INK,INK);});
  },
 ],
 e36:[
  // 电镀雪山白: three slanted bars in blue, violet and red over the rear wing and along the sill.
  ({fill,line,word,roundel,both,top,sides})=>{
   const C=['#4aa3df','#2b2f86','#d8281c'];
   both(()=>{
    C.forEach((c,i)=>{fill(c,[.52+i*.17,.10],[.92+i*.17,1.1],[1.07+i*.17,1.1],[.67+i*.17,.10]);line(c,.012,[-2.2,.355-i*.032],[.60+i*.15,.355-i*.032]);});
    roundel(-.10,.690,.120,'#f4f3ee',INK,INK);
   });
   top(()=>C.forEach((c,i)=>fill(c,[-2.4,.12+i*.10],[2.4,.12+i*.10],[2.4,.21+i*.10],[-2.4,.21+i*.10])));
  },
 ],
 etype:[
  // 晨雾赛道 64: green over cream, as a club racer of its day: a nose band, number discs, one stripe.
  ({line,fill,word,roundel,both,top,sides})=>{
   const V='#0b4a30',W='#f7f3e8';
   both(()=>{fill(V,[-2.3,.1],[-1.86,.1],[-1.80,.9],[-2.3,.9]);line('#c8a24a',.010,[-1.835,.1],[-1.775,.9]);roundel(.36,.560,.165,W,INK,V);word('HELIOR',-.60,.300,.040,V,{slant:1});});
   top(()=>{fill(V,[-2.3,-.9],[-1.80,-.9],[-1.80,.9],[-2.3,.9]);sides(s=>line(V,.020,[-1.80,s*.075],[2.3,s*.075]));roundel(-1.30,0,.180,W,INK,V);});
  },
 ],
 e46:[
  // 电镀焰心红: three bars slanting back over the rear wing, the same three down the left of the bonnet,
  // number boards on the doors and the lid, small words along the sill.
  ({c,fill,line,word,both,top,X,Y,metre})=>{
   const C=['#e23a34','#1668c8','#a9d8ef'],W='#f6f5f0';
   const board=(x0,x1,y0,y1)=>{fill(INK,[x0,y0],[x1,y0],[x1,y1],[x0,y1]);fill(W,[x0+.010,y0+.010],[x1-.010,y0+.010],[x1-.010,y1-.010],[x0+.010,y1-.010]);};
   both(()=>{
    C.forEach((c,i)=>{const o=i*.195;fill(c,[.14+o,.05],[.335+o,.05],[.735+o,1.02],[.540+o,1.02]);});
    board(-.690,-.330,.385,.800);fill(INK,[-.680,.672],[-.340,.672],[-.340,.680],[-.680,.680]);word('3',-.510,.530,.225,INK);
    C.forEach((c,i)=>fill(c,[-.572+i*.030,.700],[-.545+i*.030,.700],[-.505+i*.030,.770],[-.532+i*.030,.770]));
    fill(W,[-.985,.215],[-.720,.215],[-.720,.285],[-.985,.285]);word('MIKAN',-.852,.250,.050,'#b0141c');word('VELTRIX',-.500,.250,.040,W,{slant:1});word('CHASE',-.180,.250,.040,W,{slant:1});
   });
   top(()=>{
    C.forEach((c,i)=>{const o=.330+.105*(2-i);fill(c,[-2.075+.10*(2-i)*.42,-o],[-.86,-o-.020],[-.86,-o-.125],[-2.045+.10*(2-i)*.42,-o-.105]);});
    const s=Math.sin(.16),k=Math.cos(.16),p=(a,b)=>[-1.560+a*k-b*s,.235+a*s+b*k],box=(q,...r)=>fill(q,...r.map(([a,b])=>p(a,b)));
    box(INK,[-.200,-.165],[.200,-.165],[.200,.165],[-.200,.165]);box(W,[-.190,-.155],[.190,-.155],[.190,.155],[-.190,.155]);box(INK,[.080,-.155],[.088,-.155],[.088,.155],[.080,.155]);
    word('3',...p(-.055,0),.215,INK,{turn:-Math.PI/2+.16});
   });
  },
  // 凤凰黄昏 46: evening bands across the gold, thin over thick, and a pair of peaks on the doors.
  ({fill,line,word,both,top,sides})=>{
   const D='#3a0f2c',R='#a82a1c';
   both(()=>{for(const [c,w,y] of [[D,.050,.330],[D,.026,.386],[R,.014,.424]])line(c,w,[-2.4,y],[2.4,y+.050]);fill(D,[-.70,.45],[-.42,.70],[-.30,.60],[-.12,.76],[.24,.47]);word('BAHN 46',.86,.660,.060,D,{slant:1});});
   top(()=>{line(D,.075,[-2.4,0],[2.4,0]);sides(s=>line(R,.014,[-2.4,s*.066],[2.4,s*.066]));});
  },
 ],
 gt40:[
  // 亮黑银双条: two silver stripes from nose to tail, white discs with a black two, a silver band low
  // along the sides with a word in it (made up).
  ({fill,line,disc,word,both,top,sides})=>{
   const S='#b9bcc0',W='#f7f6f2';
   both(()=>{
    fill(S,[-.80,.205],[.80,.205],[.80,.310],[-.80,.310]);line(INK,.005,[-.80,.294],[.80,.294]);line(INK,.005,[-.80,.222],[.80,.222]);word('CHASE',-.655,.258,.052,INK);
    disc(W,-.310,.445,.245);word('2',-.310,.445,.360,INK);
   });
   top(()=>{
    sides(s=>fill(S,[-2.4,s*.014],[2.4,s*.014],[2.4,s*.122],[-2.4,s*.122]));
    disc(W,-1.190,0,.205);word('2',-1.190,0,.300,INK,{turn:-Math.PI/2});
    disc(W,1.700,.560,.215);word('2',1.700,.560,.310,INK,{turn:Math.PI/2});
   });
  },
  // 湖光长夜 6: pale blue with one broad orange band, dark-edged, and white discs.
  ({fill,line,word,roundel,both,top,sides})=>{
   const O='#f07a18',N='#12294e',W='#f7f6f2';
   both(()=>{fill(O,[-.80,.205],[.80,.205],[.80,.310],[-.80,.310]);line(N,.008,[-.80,.314],[.80,.314]);roundel(-.310,.480,.190,W,INK,N);});
   top(()=>{fill(O,[-2.4,-.150],[2.4,-.150],[2.4,.150],[-2.4,.150]);sides(s=>line(N,.014,[-2.4,s*.160],[2.4,s*.160]));});
  },
 ],
 charger:[
  // 黑蜂尾带 69: a white band round the tail between two thin ones, a thin line along the flanks.
  ({fill,line,word,both,top})=>{
   const W='#f2efe6',P='#e8285c';
   both(()=>{fill(W,[1.98,.2],[2.18,.2],[2.18,1.1],[1.98,1.1]);line(P,.020,[1.930,.2],[1.930,1.1]);line(P,.020,[2.230,.2],[2.230,1.1]);line(W,.008,[-2.4,.745],[1.90,.745]);word('CHASER 440',.10,.500,.060,W,{slant:1});});
   top(()=>{fill(W,[1.98,-1.1],[2.18,-1.1],[2.18,1.1],[1.98,1.1]);line(P,.020,[1.930,-1.1],[1.930,1.1]);line(P,.020,[2.230,-1.1],[2.230,1.1]);});
  },
 ],
 cobrar:[
  // 电镀眼镜蛇红: plain, but for a black word across the rear bumper (made up).
  ({word,tail})=>{tail(()=>{word('CHASER',0,.572,.082,INK);});},
  // 公路雷暴 300: two broad blue stripes over the car, a bolt along each side, the figure on the doors.
  ({fill,line,word,both,top,tail,sides})=>{
   const B='#173f9e',R='#d8281c';
   both(()=>{fill(B,[-1.30,.330],[.10,.360],[-.02,.450],[1.70,.500],[1.95,.560],[.30,.560],[.42,.470],[-1.30,.390]);line(R,.010,[-1.30,.312],[.12,.342]);word('300',-.30,.640,.170,B,{slant:1});});
   top(()=>sides(s=>{fill(B,[-2.4,s*.060],[2.4,s*.060],[2.4,s*.260],[-2.4,s*.260]);line(R,.010,[-2.4,s*.285],[2.4,s*.285]);}));
   tail(()=>{word('CHASER',0,.572,.082,B);});
  },
 ],
 typhoon:[
  // 雪线救援 92: a slanting block of orange behind the doors, black edged, with the figure ahead of it.
  ({fill,line,word,both,top,tail,sides})=>{
   const O='#e8570c',K='#15171b';
   both(()=>{fill(O,[.33,.54],[.72,.54],[1.00,1.02],[.61,1.02]);fill(K,[.76,.54],[.82,.54],[1.10,1.02],[1.04,1.02]);word('92',-.30,.680,.190,K,{slant:1});word('REDLINE',-.390,.420,.048,K,{slant:1});});
   top(()=>{fill(O,[-1.72,-.30],[-1.06,-.44],[-1.06,.44],[-1.72,.30]);word('92',-1.360,0,.300,K,{turn:-Math.PI/2});sides(s=>line(K,.022,[-1.74,s*.33],[-1.05,s*.475]));});
   tail(()=>{word('REDLINE',-.34,.640,.070,K,{slant:1});word('92',.46,.640,.090,O,{slant:1});});
  },
 ],
 ss454:[
  // 加州青彩带: two violet lines and a blue one along the bed, the blue sweeping up over the front wheel
  // in a long ribbon with a second, shorter one under it.
  ({fill,line,word,both})=>{
   const V='#8b4fd6',B='#2f7fe0',L='#58c4ea';
   both(()=>{
    for(const y of [.612,.650])line(V,.017,[2.60,y],[-.02,y]);
    line(L,.034,[2.60,.520],[-.20,.520]);line(B,.012,[2.60,.502],[-.20,.502]);
    // the long ribbon
    fill(L,[-.10,.500],[-.30,.500],[-.46,.700,-.74,.830,-1.32,.836],[-2.05,.770],[-1.34,.856],[-.62,.858,-.28,.740,.02,.500]);
    line(B,.013,[-.30,.500],[-.46,.700,-.74,.826,-1.32,.834],[-2.05,.768]);line(B,.013,[.02,.500],[-.28,.740,-.62,.862,-1.34,.858],[-2.05,.776]);
    // the short one, with the violet lines cut off against it
    for(const y of [.612,.650])line(V,.017,[-.700,y],[-.930,y]);
    fill(B,[-.510,.500],[-.700,.500],[-.760,.640,-.900,.750,-1.22,.800],[-.760,.780,-.600,.660,-.510,.500]);
    line(L,.010,[-.700,.500],[-.760,.640,-.900,.750,-1.22,.800]);line(L,.010,[-.510,.500],[-.600,.660,-.760,.780,-1.22,.800]);
    word('454',2.250,.860,.070,B,{slant:1});word('RLC',2.010,.860,.070,V,{slant:1});
   });
  },
  // 电镀樱桃红: thin gold lines along the shoulder, and the figure on the bed side.
  ({line,word,both,top,sides})=>{
   const G='#d8b05a';
   both(()=>{line(G,.010,[-2.05,.720],[-.95,.760],[2.60,.760]);line(G,.005,[-2.05,.700],[-.95,.738],[2.60,.738]);word('454',2.05,.850,.080,G,{slant:1});});
   top(()=>sides(s=>line(G,.008,[-2.1,s*.20],[-1.02,s*.30])));
  },
 ],
 sr5:(()=>{
  // Two ribbons that come down behind the door's shut line, turn forward and run on to the nose.
  const ribbons=(A,B,K)=>({fill,line,word,both})=>both(()=>{
   const v=[[-.105,1.272],[-.277,.870,-.292,.826,-.350,.826],[-1.897,.826]],w=[[-.377,1.272],[-.503,.900,-.516,.866,-.575,.866],[-1.897,.866]],u=[[-.620,1.272],[-.641,.960,-.641,.905,-.700,.905],[-1.897,.905]];
   fill(A,...v,[-1.897,.859],[-.575,.859],[-.523,.859,-.510,.893,-.384,1.272]);
   fill(B,...w,[-1.897,.900],[-.700,.900],[-.648,.900,-.646,.950,-.626,1.272]);
   for(const p of [v,w,u])line(K,.010,...p);
   word('REDLINE',-.930,1.066,.026,K,{slant:1});word('4X4',-1.130,1.066,.046,K,{slant:1});
  });
  return [ribbons('#f2a81c','#f2a81c','#14161a'),ribbons('#ffc23a','#7c1206','#14161a'),
   // 深夜越野黑: three bands, yellow to red, along the whole flank and up over the bed.
   ({fill,both})=>both(()=>{['#ffc21c','#f0761a','#d02a18'].forEach((c,i)=>{const y=1.090-i*.050;fill(c,[-1.897,y],[.560,y],[.900,y+.150],[2.32,y+.150],[2.32,y+.108],[.915,y+.108],[.575,y-.042],[-1.897,y-.042]);});}),
  ];
 })(),
 brookwood:(()=>{
  // Scallops: broad ribbons with a drawn gold edge, along the flanks and in long frames on the lids.
  const scallops=(A,L,E)=>({fill,line,both,top,sides,word})=>{
   const D=x=>(1048-x)*.005081-2.1775,H=y=>(467-y)*.005081,q=p=>p.map((v,i)=>i%2?H(v):D(v));
   const ribbon=(w,...pts)=>{const P=pts.map(q);line(E,w+.022,...P);line(A,w,...P);};
   both(()=>{
    ribbon(.056,[1052,367],[900,366],[846,368,846,411,790,411],[440,411],[404,410,410,363,320,363],[252,363,240,402,122,405]);
    ribbon(.050,[500,352],[812,357],[826,358,818,370],[790,409]);
    fill(A,q([410,351]),q([512,347]),q([512,358]));fill(A,q([130,401]),q([60,412]),q([130,410]));
    fill(E,q([1036,338]),q([870,325,500,331]),q([250,342,100,343]),q([100,350]),q([250,354,500,346]),q([870,343,1036,338]));
    fill(A,q([1020,338]),q([870,328,500,334]),q([250,344,104,345]),q([104,348]),q([250,351,500,343]),q([870,340,1020,338]));
    line(L,.018,q([506,369]),q([796,372]),q([774,397]),q([530,400]));
    line(A,.026,q([132,362]),q([190,360,216,369]),q([196,392,128,398]));line(E,.007,q([132,358]),q([196,356,222,369]),q([200,396,128,402]));
   });
   top(()=>sides(s=>{
    const at=(d,x)=>[d-2.1775,s*x],rib=(c,w,...p)=>{if(c===A)line(E,w+.020,...p);line(c,w,...p);};
    // roof: a long frame each side of the middle, a hooked line between
    rib(A,.040,at(3.70,.215),at(2.18,.215),at(2.06,.545),at(4.18,.520),at(4.32,.235),at(3.80,.250));
    rib(L,.014,at(3.60,.330),at(2.32,.330),at(2.27,.440),at(3.40,.430));
    rib(A,.032,at(4.02,.085),at(1.97,.085),at(2.07,.250));fill(E,at(4.40,.075),at(3.70,.150),at(3.72,.128));
    // bonnet: one large frame, a thinner one inside it
    rib(A,.046,at(1.02,.560),at(.225,.540),at(.170,.110),at(1.02,.060));
    rib(L,.016,at(.96,.455),at(.345,.440),at(.300,.200),at(.90,.165));fill(E,at(1.04,.150),at(.62,.150),at(.62,.158));
   }));
  };
  return [scallops('#74e4fa','#e2f8fb','#d0a040'),scallops('#e58fe0','#fbe3f8','#d8b25a')];
 })(),
 impala:(()=>{
  // Gold pinstripe along the flank, framed bars above the sill, stepped bars between leaf outlines on both lids.
  const lines=(E,Y)=>({fill,line:draw,word,both,top,sides,disc})=>{
   const line=(c,w,...p)=>draw(c,w,...bend(p));
   const G='#dba82c',S=d=>d-2.2415;
   const frame=(a,b,y0,y1,bars,w=.0105)=>{const r=.034;line(E,w,[S(a+r),y0],[S(b-r),y0],[S(b),y0,S(b),y0+r],[S(b),y1-r],[S(b),y1,S(b-r),y1],[S(a+r),y1],[S(a),y1,S(a),y1-r],[S(a),y0+r],[S(a),y0,S(a+r),y0]);for(const [p,q] of bars)fill(Y,[S(p),y0+.036],[S(q),y0+.036],[S(q),y1-.036],[S(p),y1-.036]);};
   both(()=>{
    fill(G,[S(.012),.578],[S(1.6),.594],[S(3.6),.596],[S(5.16),.578],[S(5.16),.612],[S(3.6),.634],[S(1.6),.632],[S(.012),.612]);
    frame(1.255,3.340,.166,.284,[[1.305,1.520],[1.610,2.100],[2.190,2.735],[2.850,3.270]]);
    frame(4.220,5.060,.200,.290,[]);fill(Y,[S(4.275),.230],[S(5.005),.236],[S(5.005),.262],[S(4.275),.262]);
    line(E,.0105,[S(3.350),.176],[S(3.470),.314,S(3.753),.314],[S(4.036),.314,S(4.170),.200]);fill(Y,[S(3.520),.226],[S(3.940),.226],[S(3.900),.260],[S(3.560),.260]);
    disc(G,S(4.905),.462,.034);disc(E,S(4.905),.462,.020);word('CHASER',S(4.690),.462,.036,G);
   });
   top(()=>{
    // (from the point near the nose, or the tail, back to the glass: at(u, x), u from 0 to 1)
    for(const [d0,d1] of [[.42,1.33],[5.02,4.08]]){const at=(u,x)=>[S(d0+(d1-d0)*u),x];
     line(G,.012,at(0,0),at(1,0));
     // three fingers a side, each a rounded outline with bars in it, the outer ones shorter
     sides(s=>{for(const [x,u0,u1,b] of [[.082,.03,.97,[[.09,.30],[.35,.60],[.65,.90]]],[.196,.14,.90,[[.20,.40],[.45,.63],[.68,.84]]],[.306,.30,.80,[[.36,.54],[.59,.74]]]]){
      const h=.046,e=(u,v)=>at(u,s*(x+v-.050*((u-.55)/.45)**2)),r=.055;
      line(E,.0105,e(u0+r,-h),e((u0+u1)/2,-h),e(u1-r,-h),[...e(u1,-h),...e(u1,0)],[...e(u1,h),...e(u1-r,h)],e((u0+u1)/2,h),e(u0+r,h),[...e(u0,h),...e(u0,0)],[...e(u0,-h),...e(u0+r,-h)]);
      for(const [p,q] of b)fill(Y,e(p,-.017),e(q,-.017),e(q,.017),e(p,.017));}
     });}
   });
  };
  return [lines('#f0604c','#f8bc28'),lines('#7fb4f0','#f8d060')];
 })(),
 monte:(()=>{
  // Ribbons that follow the wings: over the front wheel and down across the door, over the rear one to the tail,
  // tapering to a point, with a framed wedge behind each wheel; the same bands run over lids and roof.
  const ribbons=(N,L,W)=>({fill:paint,line:draw,both,top,sides})=>{
   const line=(c,w,...p)=>draw(c,w,...bend(p)),fill=(c,...p)=>paint(c,...bend(p));
   const S=d=>d-2.373,q=p=>p.map((v,i)=>i%2?v:S(v)),P=pts=>pts.map(q);
   const fore=[[.215,.655],[.55,.672],[.95,.672],[1.45,.612],[2.10,.466],[2.70,.330],[3.02,.262]],aft=[[3.115,.330],[3.170,.460],[3.300,.560],[3.480,.622],[3.78,.652],[4.20,.640],[4.70,.600],[5.12,.560]];
   // (off: how far under the crest; both sets close up towards their point)
   const ribbon=(pts,o,w,col,keep)=>{const p=run(pts,8),m=p.length,at=(i,v)=>{const a=p[Math.max(0,i-1)],b=p[Math.min(m-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]),k=v*keep(i/(m-1))/l;return [S(p[i][0]+(b[1]-a[1])*k),p[i][1]-(b[0]-a[0])*k];};
    fill(col,...p.map((_,i)=>at(i,o)),...p.map((_,i)=>at(m-1-i,o+w)));};
   const f=t=>1-.86*smoothd((t-.42)/.58),a=t=>.62+.38*smoothd(t/.4);
   both(()=>{
    // front corner: the bands turn down ahead of the wheel
    for(const [o,w,col] of [[0,.013,W],[.018,.052,N],[.075,.013,W],[.092,.036,L],[.134,.022,N]]){
     ribbon(fore,o,w,col,f);
     const x=.215-.115+o,y=.655-o;fill(col,...P([[x+.115-o*0,y],[x,y,x,y-.100],[x+.012,.190],[x+.012+w,.190],[x+w,y-.100],[x+w,y-w,x+.115,y-w]]));
    }
    for(const [o,w,col] of [[0,.012,W],[.017,.046,N],[.068,.012,W],[.084,.030,L],[.119,.020,N]])ribbon(aft,o,w,col,a);
    const wedge=(p,k)=>{fill(N,...P(p));const cx=p.reduce((s,v)=>s+v[0],0)/p.length,cy=p.reduce((s,v)=>s+v[1],0)/p.length,sh=(v,m)=>[cx+(v[0]-cx)*(1-m*.22),cy+(v[1]-cy)*(1-m)];fill(W,...P(p.map(v=>sh(v,k))));fill(L,...P(p.map(v=>sh(v,k+.14))));};
    // the sail behind the small window: a framed wedge
    fill(W,...P([[3.145,.905],[3.160,1.130],[3.300,1.110],[3.620,.905]]));fill(N,...P([[3.160,.915],[3.174,1.118],[3.292,1.098],[3.590,.915]]));fill(L,...P([[3.200,.945],[3.208,1.085],[3.280,1.066],[3.480,.945]]));
    wedge([[1.315,.415],[1.60,.392],[2.10,.318],[2.62,.236],[1.360,.232]],.20);
    wedge([[4.300,.226],[4.440,.402],[4.80,.392],[5.060,.366],[5.060,.232]],.18);
   });
   top(()=>{
    fill(N,...P([[.16,0],[.16,.330],[.40,.395],[1.56,.560],[1.60,.400],[1.60,0]]));fill(N,...P([[.16,0],[.16,-.330],[.40,-.395],[1.56,-.560],[1.60,-.400],[1.60,0]]));
    fill(N,...P([[2.30,-.52],[3.36,-.52],[3.36,.52],[2.30,.52]]));fill(N,...P([[3.94,-.62],[5.02,-.60],[5.02,.60],[3.94,.62]]));
    line(W,.007,...P([[.18,0],[1.58,0]]));
    sides(s=>{
     line(W,.011,...P([[1.58,s*.535],[.42,s*.372],[.19,s*.335,.19,s*.270],[.19,s*.120],[.19,s*.045,.40,s*.045],[1.58,s*.050]]));
     line(L,.028,...P([[1.56,s*.440],[.56,s*.300],[.36,s*.265,.36,s*.200],[.36,s*.105,.56,s*.105],[1.56,s*.130]]));
     line(W,.007,...P([[1.56,s*.350],[.74,s*.235],[.60,s*.170,.78,s*.165],[1.56,s*.200]]));
     // roof: long narrow loops, open at the front
     for(const [x,w,e,col] of [[.470,.012,3.33,W],[.415,.026,3.24,L],[.350,.010,3.34,W],[.270,.024,3.12,L],[.205,.010,3.34,W],[.130,.022,3.20,L],[.060,.010,3.34,W]])line(col,w,...P([[2.32,s*(x-.03)],[2.60,s*x],[e,s*(x+.012)]]));
     // boot: a leaf in the middle, loops outside it
     line(W,.012,...P([[3.96,s*.560],[4.60,s*.545],[4.98,s*.530,4.98,s*.400],[4.98,s*.270,4.70,s*.300],[4.05,s*.420]]));line(L,.030,...P([[3.98,s*.490],[4.62,s*.470],[4.86,s*.450,4.86,s*.390],[4.86,s*.350,4.66,s*.375],[4.10,s*.460]]));
     line(W,.010,...P([[3.98,s*.055],[4.20,s*.060,4.36,s*.150],[4.52,s*.240,4.66,s*.120],[4.76,s*.040,4.92,s*.004]]));line(L,.020,...P([[4.00,s*.150],[4.22,s*.170,4.34,s*.235],[4.50,s*.300,4.66,s*.225]]));
     fill(L,...P([[4.40,0],[4.46,s*.075,4.60,s*.045],[4.68,s*.020,4.74,0]]));fill(W,...P([[4.90,s*.03],[4.82,s*.10,4.84,s*.19],[4.90,s*.12,4.96,s*.10]]));
    });
   });
  };
  return [ribbons('#124a6c','#7fdcd6','#dff6f4'),ribbons('#2c1258','#e08ad0','#f6dcf0'),
   // 糖果苹果红 75: fine gold lines over the crests, a number on the door.
   ({line,word,both,top,sides})=>{const G='#e6b84a',S=d=>d-2.373;both(()=>{for(const o of [.030,.052])line(G,o<.04?.012:.006,...run([[.12,.625],[.55,.660],[.95,.668],[1.45,.612],[2.10,.470],[2.75,.320]].map(([d,y])=>[S(d),y-o])));for(const o of [.030,.052])line(G,o<.04?.012:.006,...run([[3.20,.480],[3.38,.590],[3.62,.655],[3.95,.672],[4.50,.640],[5.12,.590]].map(([d,y])=>[S(d),y-o])));word('75',S(2.20),.640,.130,G,{slant:1});});
    top(()=>sides(s=>{line(G,.012,[S(.16),s*.330],[S(1.56),s*.500]);line(G,.006,[S(.16),s*.300],[S(1.56),s*.465]);line(G,.012,[S(3.96),s*.560],[S(5.05),s*.540]);}));}];
 })(),
 wagon:(()=>{
  // The door of a farm truck: a red disc with its number, the farm's name round and under it.
  const S=d=>d-2.105,R='#b3221c',W='#f4ead0';
  return [({both,disc,word,line})=>{both(()=>{const x=S(1.705),y=1.190;disc(R,x,y,.150);disc(W,x,y,.134);disc(R,x,y,.122);word('52',x,y+.004,.150,W);word('MULE CREEK',x,.985,.052,R);word('FARM & FEED',x,.915,.036,R);line(R,.008,[x-.26,1.045],[x+.26,1.045]);});}];
 })(),
 w200:(()=>{
  // The figure at the end of the bed and on one corner of the lid, a red band across it.
  const S=d=>d-2.514,K='#15171b',W='#eeeeea',R='#d01c20';
  const figure=({word,fill},x,y,h,turn=0)=>{for(const [k,c] of [[1.16,W],[1,K]])word('413',x,y,h*k,c,{turn});if(!turn){fill(R,[x-.020,y-h*.56],[x+.020,y-h*.56],[x+.020,y+h*.56],[x-.020,y+h*.56]);}else fill(R,[x-.018,y-h*.80],[x+.018,y-h*.80],[x+.018,y+h*.80],[x-.018,y+h*.80]);};
  return [d=>{d.both(()=>figure(d,S(5.220),1.330,.140));d.top(()=>figure(d,S(.430),.690,.150,-Math.PI/2));},
   // 山地白红线: a red band along the belt over a thin black one.
   d=>{d.both(()=>{d.fill(R,[S(.02),1.262],[S(5.60),1.262],[S(5.60),1.312],[S(.02),1.312]);d.line(K,.010,[S(.02),1.246],[S(5.60),1.246]);figure(d,S(5.220),1.410,.115);});}];
 })(),
 c10:(()=>{
  // The broad panel between the mouldings, and a small name on the front wing.
  const panel=W=>({fill,word,both})=>both(()=>{const S=d=>d-2.1775;fill(W,[S(.050),.333],[S(4.695),.333],[S(4.695),.731],[S(.050),.731]);word('CHASER',S(1.235),.655,.030,'#15171b',{slant:1});});
  return [panel('#eef0f1'),panel('#ece2c8')];
 })(),
 g63:[
  // 越野白彩带 44: three bands that run back along the doors and climb behind them, a number on the front door.
  ({line,word,both})=>{
   both(()=>{['#f0a81c','#e4601a','#b81c2a'].forEach((c,i)=>{const o=i*.062;line(c,.052,[-2.1,1.130-o],[.62,1.130-o],[1.05,1.130-o,1.16,1.360-o,1.46,1.420-o]);line(c,.052,[1.46,1.420-o],[2.4,1.420-o]);});word('44',-.300,.890,.150,'#17181b',{slant:1});});
  },
 ],
 boss302:[
  // 亮黄黑曲棍条: a black band along the flank that turns up behind the front wheel, thin lines beside it;
  // over the bonnet a black middle with its own ribbons, squared off across the cowl to the wings.
  ({fill,line,word,both,top,sides})=>{
   const K='#0e0f11';
   both(()=>{const S=d=>d-.985-1.3715;
    fill(K,[S(5),.356],[S(1.620),.356],[S(1.365),.735],[S(1.595),.735],[S(1.745),.424],[S(5),.424]);
    line(K,.009,[S(5),.336],[S(1.590),.336],[S(1.320),.735]);line(K,.009,[S(5),.442],[S(1.765),.442],[S(1.622),.735]);
    word('302',S(1.455),.785,.068,K,{slant:1});});
   top(()=>sides(s=>{const S=d=>d-.985-1.3715;fill(K,[S(.02),0],[S(.02),s*.165],[S(1.60),s*.165],[S(1.60),0]);
    for(const x of [.186,.212])line(K,.011,[S(.02),s*x],[S(1.60),s*x]);
    fill(K,[S(.02),s*.234],[S(.02),s*.318],[S(1.385),s*.318],[S(1.385),s*.90],[S(1.500),s*.90],[S(1.500),s*.234]);
    line(K,.009,[S(.02),s*.336],[S(1.362),s*.336],[S(1.362),s*.90]);line(K,.009,[S(1.523),s*.234],[S(1.523),s*.90]);}));
  },
  // 纯白赛车 302: bonnet and lower flank in dark blue, a black number on a white disc.
  ({fill,line,word,roundel,both,top,sides})=>{
   const B='#12295e',R='#d0201a';
   both(()=>{fill(B,[-2.5,.10],[2.5,.10],[2.5,.400],[-2.5,.400]);line(R,.020,[-2.5,.420],[2.5,.420]);roundel(-.020,.640,.190,'#f7f7f5',INK,INK);});
   top(()=>sides(s=>{fill(B,[-2.35,0],[-2.35,s*.42],[-.82,s*.62],[-.82,0]);line(R,.018,[-2.35,s*.445],[-.82,s*.645]);}));
  },
 ],
 ss69:[
  // 象牙白橙条 96: two broad orange bands over bonnet and tail, a thin line beside each, a number on the door.
  ({fill,line,word,both,top,sides})=>{
   const O='#e8500c',K='#17181b';
   both(()=>{word('96',-.120,.700,.200,K);line(O,.022,[-2.4,.300],[2.4,.300]);});
   top(()=>sides(s=>{fill(O,[-2.4,s*.085],[2.4,s*.085],[2.4,s*.330],[-2.4,s*.330]);line(O,.014,[-2.4,s*.362],[2.4,s*.362]);}));
  },
 ],
 mcf1:[
  // 石墨黑双橙条 98: two bands over the car, a line along the flank, a number on the door.
  ({fill,line,word,both,top,sides})=>{
   const O='#f07a12';
   both(()=>{word('98',-.300,.520,.190,O,{slant:1});line(O,.016,[-2.4,.205],[2.4,.205]);});
   top(()=>sides(s=>fill(O,[-2.5,s*.045],[2.5,s*.045],[2.5,s*.150],[-2.5,s*.150])));
  },
 ],
 jesko:[
  // 电镀灰钛橙线: one thread of orange from the beak to the tail, two more along the roof that turn back in the sails.
  ({line,word,both,top,sides})=>{
   const O='#f08a10';
   both(()=>word('VELTRIX',-.560,.735,.040,'#1a1b1e',{slant:1}));
   top(()=>{line(O,.020,[-2.45,0],[-1.10,0]);line(O,.020,[-.72,0],[-.24,0]);line(O,.018,[1.885,0],[2.60,0]);
    sides(s=>line(O,.017,[-.28,s*.205],[.10,s*.225],[.36,s*.258],[.70,s*.320],[.98,s*.385,1.10,s*.425],[1.06,s*.470,.92,s*.475],[.55,s*.520]));});
  },
  // 冰川白双橙线 106: two bands from beak to tail, a number on the door.
  ({fill,line,word,both,top,sides})=>{
   const O='#ee7a10',K='#17181b';
   both(()=>{word('106',-.330,.520,.190,K,{slant:1});line(O,.030,[-2.4,.205],[2.4,.205]);});
   top(()=>sides(s=>{fill(O,[-2.5,s*.050],[2.6,s*.050],[2.6,s*.190],[-2.5,s*.190]);line(K,.010,[-2.5,s*.210],[2.6,s*.210]);}));
  },
 ],
 tradesman:[
  // 电镀铜橙提基花纹: a yellow frieze of carved blocks along each flank (flowers, leaves, waves, teeth and
  // squared spirals, drawn for this car), a row of keys above it and another by the sill.
  ({c,fill,line,disc,both})=>{
   const Y='#f0b014',K='#4a1604',T='#34d8b4',D='#c04c0a';
   both(()=>{
    const box=(z,w,y0,y1)=>(u,v)=>[z+u*w,mixd(y0,y1,v)],poly=(p,c,...q)=>fill(c,...q.map(([u,v])=>p(u,v)));
    const key=(p,c,w,turn=0)=>line(c,w,...[[.08,.06],[.08,.92],[.92,.92],[.92,.22],[.32,.22],[.32,.66],[.66,.66],[.66,.44]].map(([u,v])=>turn?p(1-u,1-v):p(u,v)));
    for(const [y,h,n] of [[1.060,.080,46],[.480,.070,46]])for(let i=0;i<n;i++)key(box(-2.12+i*.0935,.080,y,y+h),D,.0095,i%2);
    fill(Y,[-2.15,.700],[2.13,.700],[2.13,.985],[-2.15,.985]);
    const flower=p=>{poly(p,K,[0,0],[1,0],[1,1],[0,1]);
     for(let i=0;i<5;i++){const a=i*Math.PI*.4+Math.PI/2,at=(r,o)=>p(.5+r*Math.cos(a)-o*Math.sin(a),.5+r*Math.sin(a)+o*Math.cos(a)),n=8,half=t=>.142*Math.sin(Math.PI*t**1.25)**.8;
      fill(Y,...Array.from({length:n+1},(_,k)=>at(.07+.42*k/n,half(k/n))),...Array.from({length:n},(_,k)=>at(.49-.42*k/n,-half(1-k/n))));line(K,.0055,at(.16,0),at(.38,0));}
     for(let i=0;i<5;i++){const a=i*Math.PI*.4+Math.PI/2;line(T,.010,p(.5,.5),p(.5+.10*Math.cos(a),.5+.10*Math.sin(a)));}};
    const leaf=p=>{poly(p,K,[0,0],[1,0],[1,1],[0,1]);fill(T,p(.06,.06),[...p(.02,.62),...p(.42,.98),...p(.95,.95)],[...p(.98,.45),...p(.62,.02),...p(.06,.06)]);line(K,.007,p(.06,.06),p(.92,.92));
     for(let i=0;i<5;i++){const t=.20+i*.15;line(K,.0075,p(t,t),p(t+.02,t+.34*(1-Math.abs(t-.5))));line(K,.0075,p(t,t),p(t+.34*(1-Math.abs(t-.5)),t+.02));}};
    const waves=p=>{for(const [v,c] of [[.88,T],[.70,K],[.52,D]])line(c,.026,...Array.from({length:9},(_,i)=>p(i/8,v+(i%2?.06:-.06))));for(let i=0;i<4;i++)poly(p,i%2?K:T,[i*.25+.01,.38],[i*.25+.24,.38],[i*.25+.125,.02]);};
    const keys=(p,c)=>{for(const [u,v,k] of [[0,0,0],[.52,0,1],[0,.52,1],[.52,.52,0]])key((a,b)=>p(u+a*.48,v+b*.48),c,.013,k);};
    const teeth=p=>{for(let i=0;i<4;i++)poly(p,i%2?T:K,[.04,i*.25+.02],[.04,i*.25+.23],[.94,i*.25+.125]);};
    const sun=p=>{for(let i=0;i<3;i++)line(i%2?K:T,.022,p(.02+i*.16,.02),[...p(.02+i*.16,.60-i*.08),...p(.50,.98-i*.16),...p(.98,.98-i*.16)]);poly(p,K,[.56,.04],[.96,.04],[.96,.44]);};
    const row=[[leaf,.27],[teeth,.10],[flower,.27],[waves,.28],[p=>keys(p,K),.27],[sun,.24],[teeth,.10],[leaf,.27],[p=>keys(p,T),.27],[flower,.27],[waves,.28],[leaf,.27],[p=>keys(p,K),.27],[teeth,.10],[flower,.27],[sun,.24],[waves,.28],[teeth,.10],[p=>keys(p,T),.12]];
    let z=-2.13;for(const [draw,w] of row){draw(box(z,w-.018,.716,.969));z+=w;}
    for(const y of [.700,.985])line(K,.007,[-2.15,y],[2.13,y]);
    // (the arches stay in the body's colour, right up to their rounded edge)
    c.globalCompositeOperation='destination-out';disc(K,-1.3845,.345,.505);disc(K,1.3845,.358,.518);c.globalCompositeOperation='source-over';
   });
  },
  // 日落公路 77: four bands from cream to red that run level, then climb behind the doors to the tail.
  ({line,word,both})=>{
   both(()=>{['#f4e2b0','#f6b52a','#ee7a1c','#c8301a'].forEach((c,i)=>{const o=i*.058;line(c,.050,[-2.3,.900-o],[.30,.900-o],[.80,.900-o,.90,1.20-o,1.40,1.30-o]);line(c,.050,[-2.3,.900-o],[2.3,.900-o]);});word('HELIOR 77',-.35,.560,.080,'#f4e2b0',{slant:1});});
  },
 ],
 cuda:[
  // 奶油白侧标 340: a black hockey stick along the flank that climbs over the hip, and a black bonnet.
  ({fill,line,word,both,top,sides})=>{
   const K='#101114';
   both(()=>{fill(K,[-1.02,.800],[.62,.800],[.90,.815,1.10,.880],[1.32,1.05],[1.50,1.05],[1.20,.845,1.00,.742],[.70,.742],[-1.02,.742]);line(K,.010,[-1.02,.722],[.74,.722]);word('340',-.66,.560,.090,K,{slant:1});});
   top(()=>sides(s=>fill(K,[-2.06,0],[-2.06,s*.62],[-.94,s*.65],[-.94,0])));
  },
 ],
 fox93:[
  // 暗夜双白条 107: two white bands from nose to wing, a number on the door, a made-up word along the strip.
  ({fill,line,word,both,top,sides})=>{
   const W='#f4f2ec';
   both(()=>{word('107',-.060,.690,.240,W,{slant:1});word('REDLINE',.600,.560,.052,W,{slant:1});line(W,.007,[-2.4,.835],[2.4,.835]);});
   top(()=>sides(s=>fill(W,[-2.4,s*.060],[2.4,s*.060],[2.4,s*.260],[-2.4,s*.260])));
  },
 ],
 miura:[
  // 米兰黑腰线 70: the flanks black below a thin white line, a white disc on the door, a word (made up) on the sill of the tail.
  ({fill,line,word,roundel,both,top,sides})=>{
   const W='#f7f6f2';
   both(()=>{fill(INK,[-2.4,.10],[2.4,.10],[2.4,.395],[-2.4,.395]);line(W,.010,[-2.4,.409],[2.4,.409]);roundel(-.060,.480,.180,W,INK,INK);word('HELIOR',.440,.300,.058,W);});
   top(()=>sides(s=>{line(INK,.050,[-1.75,s*.030],[-.90,s*.030]);line(INK,.050,[-.55,s*.030],[.62,s*.030]);}));
  },
 ],
 lincoln:[
  // 礼宾白金腰线 61: two fine gold lines along the flank and down the lids, a small number behind the front wheel.
  ({line,word,both,top,sides})=>{
   const G='#b8923a';
   both(()=>{line(G,.010,[-2.4,.700],[2.5,.700]);line(G,.004,[-2.4,.682],[2.5,.682]);word('61',-1.16,.590,.110,G,{slant:1});});
   top(()=>sides(s=>{line(G,.010,[-2.1,s*.30],[-.92,s*.42]);line(G,.004,[-2.1,s*.32],[-.92,s*.44]);line(G,.010,[1.25,s*.42],[2.6,s*.42]);}));
  },
 ],
 s964:[
  // 铜条: two copper stripes down the bonnet with a black field between them, a band of copper along the doors
  // and a small shield on each.
  ({fill,line,word,both,top,sides})=>{
   const Q='#6e3016',K='#07100c',R='#b01c14',W='#e8e4d8';
   both(()=>{fill(Q,[-.98,.362],[-.98,.282],[.92,.282],[.92,.362]);line(K,.0045,[-.98,.352],[.92,.352]);line(K,.0045,[-.98,.292],[.92,.292]);word('VELTRIX',-.02,.322,.046,K,{});
    fill(W,[-.055,.700],[.055,.700],[.055,.640],[0,.590],[-.055,.640]);fill(R,[-.044,.690],[.044,.690],[.044,.668],[-.044,.668]);fill(R,[-.044,.644],[.044,.644],[0,.604]);});
   top(()=>{fill(K,[-1.86,-.150],[-.72,-.235],[-.72,.235],[-1.86,.150]);sides(s=>fill(Q,[-1.86,s*.150],[-.72,s*.235],[-.72,s*.400],[-1.86,s*.300]));});
  },
 ],
 mangusta:[
  // 23: a black bonnet with a number plate and white bars, plates on the doors, a black sill with a made-up word.
  ({fill,line,word,both,top,sides})=>{
   const K='#0a0b0c',W='#f4f3ee',R='#c4231c';
   both(()=>{fill(K,[-1.02,.10],[1.02,.10],[1.02,.385],[-1.02,.385]);word('VELTRIX',.150,.312,.080,W,{slant:1});
    fill(W,[-.300,.400],[-.010,.400],[-.010,.690],[-.300,.690]);fill(R,[-.265,.632],[-.045,.632],[-.045,.678],[-.265,.678]);word('23',-.155,.515,.170,K,{});word('REDLINE',-.155,.655,.026,W,{});
    fill('#2f74b8',[-.560,.560],[-.480,.560],[-.480,.690],[-.560,.690]);word('S',-.520,.625,.070,W,{});
    word('REDLINE',.560,.625,.034,R,{});fill(W,[.470,.545],[.655,.545],[.655,.590],[.470,.590]);word('CHASER',.562,.567,.026,R,{});fill(K,[.480,.490],[.645,.490],[.645,.530],[.480,.530]);word('SLAB 61',.562,.510,.022,W,{});});
   top(()=>{fill(K,[-2.30,-.605],[-.72,-.614],[-.72,.614],[-2.30,.605]);
    fill(W,[-1.42,-.170],[-1.10,-.170],[-1.10,.170],[-1.42,.170]);fill(R,[-1.16,-.130],[-1.110,-.130],[-1.110,.130],[-1.16,.130]);word('23',-1.290,0,.175,K,{turn:-Math.PI/2});
    for(let j=0;j<13;j++)line(W,.0065,[-1.80+j*.0255,-.185],[-1.80+j*.0255,.185]);});
  },
 ],
 // 落日彩条: a thin line from the lamps to the doors that opens into three bands round the tail.
 willys:[
  // 白焰: white flames in a gold line round the wheels, stars, two words of our own on the door, a tree on the boot.
  ({fill,line,word,both,tail,sides})=>{
   const W='#f7f5ee',Y='#f2b41c',star=(x,y,r)=>{for(let k=0;k<4;k++){const a=k*Math.PI/4,q=k%2?r*.66:r;line('#f0eef0',.0065,[x-q*Math.cos(a),y-q*Math.sin(a)],[x+q*Math.cos(a),y+q*Math.sin(a)]);}};
   const flame=(c,o)=>{
    // over the front wheel, blown back to the door
    fill(c,[-1.690-o,.52],[-1.690-o,.700,-1.560,.845+o,-1.330,.868+o],[-1.100,.880+o,-1.000,.830+o,-.905,.752+o],[-.850,.710,-.760,.724,-.690+o,.760],[-.740,.700,-.800,.690-o,-.822,.668],[-.780,.640,-.700,.650,-.640+o,.680],[-.690,.610,-.760,.610-o,-.800,.578],[-.780,.545,-.700,.560,-.636+o,.590],[-.680,.500,-.800,.470,-.840,.400],[-1.05,.400],[-1.05,.52]);
    // and over the rear one, licking along the tail
    fill(c,[.700-o,.400],[.720-o,.700,.900,.905+o,1.180,.980+o],[1.390,1.020+o,1.530,.930,1.600+o,.965],[1.560,.880,1.500,.870-o,1.480,.840],[1.560,.800,1.680,.850,1.750+o,.830],[1.700,.760,1.610,.760-o,1.600,.715],[1.680,.670,1.790,.720,1.880+o,.660],[1.820,.610,1.740,.620-o,1.730,.575],[1.800,.530,1.900,.570,1.990+o,.500],[1.900,.480,1.850,.460,1.800,.400]);};
   both(()=>{flame(Y,.016);flame(W,0);
    word('MIDNIGHT',.060,.935,.074,'#c81420',{slant:1});word('MIDNIGHT',.054,.941,.074,W,{slant:1});
    word('SLEIGH',.120,.748,.170,'#7c0810',{squash:1.02});word('SLEIGH',.112,.757,.162,Y,{squash:1.04});
    for(const [x,y,r] of [[-.42,1.02,.050],[-.34,.86,.036],[-.42,.70,.044],[-.28,.58,.034],[-.06,.55,.040],[.18,.54,.034],[.42,.58,.044],[.55,.72,.036],[.50,.90,.052],[.66,1.00,.036],[.40,1.06,.034],[.86,1.06,.042],[-.50,.56,.030]])star(x,y,r);});
   tail(()=>{const T='#2fb8a0',O='#e89a20';line(O,.010,[0,.985],[0,.640]);
    for(let j=0;j<6;j++){const y=.950-j*.050,w=.060+j*.036;sides(x=>{line(j%2?O:T,.010,[0,y+.030],[x*w*.45,y+.004,x*w*.8,y-.020,x*w,y-.052]);line(T,.008,[x*w,y-.052],[x*w*.7,y-.060,x*w*.35,y-.040,x*.01,y-.034]);});}
    sides(x=>{line(O,.010,[x*.012,.690],[x*.080,.650,x*.120,.680,x*.070,.705]);});star(0,.990,.036);});
  },
 ],
 ford32:[
  // 扑克牌: a hand of four cards fanned out on the cowl, a word of our own on the plate.
  ({fill,line,word,both,tail})=>{
   both(()=>{const card=(x,y,a,red,n)=>{const c=Math.cos(a),s=Math.sin(a),p=(u,v)=>[x+u*c-v*s,y+u*s+v*c],q=(...l)=>l.flatMap((_,i)=>i%2?[]:p(l[i],l[i+1]));
     fill('#1a1a1c',q(-.043,-.060),q(.043,-.060),q(.043,.060),q(-.043,.060));fill('#f8f7f2',q(-.040,-.057),q(.040,-.057),q(.040,.057),q(-.040,.057));
     const k=red?'#d81e24':'#17171a',S=(u,v,r)=>{red?fill(k,q(u,v-r),q(u-r*1.5,v+r*.2,u-r*.9,v+r*1.3,u,v+r*.5),q(u+r*.9,v+r*1.3,u+r*1.5,v+r*.2,u,v-r)):fill(k,q(u,v+r*1.1),q(u-r*.6,v+r*.3,u-r*1.4,v-r*.2,u-r*.7,v-r*.6),q(u-r*.2,v-r*.7,u-r*.1,v-r*.4,u-r*.3,v-r*1.1),q(u+r*.3,v-r*1.1),q(u+r*.1,v-r*.4,u+r*.2,v-r*.7,u+r*.7,v-r*.6),q(u+r*1.4,v-r*.2,u+r*.6,v+r*.3,u,v+r*1.1));};
     S(.004,-.006,.020);S(-.027,.032,.007);line(k,.004,p(-.031,.042),p(-.027,.052),p(-.023,.042));void n;};
    card(-.452,.800,.20,0);card(-.412,.818,.10,1);card(-.366,.830,0,0);card(-.316,.834,-.12,1);});
   tail(()=>{fill('#1a5f9c',[-.134,.738],[.134,.738],[.134,.862],[-.134,.862]);word('LUCKY',0,.834,.026,'#f4f2ea');word('32 V8',0,.778,.066,'#f6d84a');});
  },
 ],
 // A pale panel along the flank between the wheels, a thin line over it, a script on the front wing.
 eldorado:['#f4f2ec','#d0a340'].map(W=>({fill,line,word,both})=>{const S=d=>d-2.544;both(()=>{
  fill(W,[S(1.425),.625],[S(3.640),.625],[S(3.560),.560,S(3.520),.500,S(3.505),.430],[S(1.560),.430],[S(1.550),.500,S(1.500),.560,S(1.425),.625]);
  line(W,.020,[S(1.390),.656],[S(3.690),.656]);word('Ruby Line',S(1.640),.778,.070,W,{slant:1});line(W,.007,[S(1.480),.728],[S(1.800),.728]);});}),
 // Two contour lines climbing along the tub.
 mb44:[({line,word,both})=>{both(()=>{for(const o of [0,.030])line('#f0ece0',.012,[-.20,.90+o],[.10,.90+o],[.28,1.02+o],[.46,.98+o],[.70,1.30+o],[1.46,1.30+o]);word('104',-.250,1.130,.075,'#f0ece0');});}],
 // Two cream lines round the shoulder of cab and sleeper, a broad one and a fine one.
 // A black band from the rear wheel that turns up behind the front one and runs back thin along the door; the scoop in black.
 // A band along the flank, broad from the tail to the door, then a step up to a thin line that runs on to the nose; two bands
 // 1: a white nose into which the body's colour licks forward in round-ended tongues edged with blue; a white roof; a made-up
 // 1: a black roof, a gold line along the flank, a row of gold bulbs low down with stars over it, black runs edged with the same
 // Flames licking back from the front wheels and over the bonnet, deep red in a white edge, a made-up name on a red shield on the
 // White over black with a band of colour between them, pale flames low on the flanks, two long panels of flame on the bonnet and
 // 1: a dark band that climbs from the bumper over the front wheel and thins to a point behind the door, a thin line low down; 2: the same,
 // 1: flames that start in yellow behind the front wheel and stream back along the flank in orange and red, a plain roundel over a strip of
 // 1: a red slab from the door to the tail, a flaming shield low on the doors, thin pale strokes that curl round the wheels; 2: the
 // 1: thin black licks that twist back from the lamp to the end of the door, yellow tongues and a round badge on the black cover; 2: one
 // Flames in one metal: they pour back from the nose over the bonnet and the wings, and forward again from the tail along the foot of the
 // A second colour over the wings, along the sills and in two hooks before the back wheel; skewed chequers on the door and the haunch, a
 // Red panels with a dark edge: arrows over the nose, a mark like an arrow cut in half on the hood, a long bent bar on the door that runs into
 // 1: a white roof, white over the bonnet and the tail with a pair of bands left in it, a red pennant along the doors, thin lines behind it
 // 1: a pair of yellow bands edged in blue whose ends break up into flames, a yellow line along the sill, a badge of our own on the tail;
 // 1: ghost flames, thin pale lines round darker tongues along the flanks, over the lid and the cover of the bed; 2: a broad dark band on
 // 1: flames a shade darker than the car with a pale edge, out of the front wheel and along the door; 2: two round eyes on the door with a word
 // 1: flames in fine lines over the hind half, a black sweep of flame from the nose to the middle; 2: broad ribbons that bend down behind the
 // 1: black flames in a silver line along the box, the high side and the roof; 2: two pairs of white stripes on the roof, broken by the light
 // 1: a heap of bones and skulls along the sill that climbs to the tail, one long fellow asleep on it with his arm over the front wheel;
 // 1: an orange front that breaks into black licks before the hind wheel, silver flames on the leaf, orange licks on the lid and on the roof;
 // 1: a white face that breaks into yellow-edged licks, a second burst under the sweep, a white roof with a badge of its own; 2: the house only; 3: the
 // Two broad stripes between thin red lines from the nose to the tail, a slanted white banner with a made-up name on the flank, a number on the
 // Flames drawn in a pale line over a darker ground along the doors: tongues that run back from the front wing, closed drops between them.
 // 1: grey above the wings, a green roof, a bed of yellow flames under the band, edged licks all over the bonnet; 2: the two tones only; 3: the same
 // 1: a dark wave down the flank with a pale crest, a word and a number in an oval, a silver patch with a ring on the roof; 2 and 3: the same in
 // A coloured nose that runs back to a point over the engine, pinstripes along its edge, a band down each flank; an arrow with a tail of sparks on the
 // The dinner car: a flat black back and foot with streaks of green, white and silver; then the first issue's stripe that rounds the haunch and
 // The painter's limousine: the dinner's pink and black brush strokes on the lid, a gold pin line, camouflage flames over roof and nose,
 // The hero's colours without his signs: a target of split rings round a bolt on the lid, stripes on the tail, a band along the flank. The club's
 // white car has blue along the waist and foot, panels of white edged in red round each wheel.
 patriot:(()=>{const S=d=>d-2.210,q=l=>l.map((v,i)=>i%2?v:S(v)),R='#c41c1c',W='#f2f1ec',B='#123c86';
  const target=({disc,fill,line},W2)=>{const c=S(.740);disc(R,c,0,.560);disc(W2,c,0,.440);disc(R,c,0,.320);disc(B,c,0,.205);
    for(let j=0;j<8;j++){const a=(j+.5)*Math.PI/4;line(B,.022,[c+.330*Math.cos(a),.330*Math.sin(a)],[c+.436*Math.cos(a),.436*Math.sin(a)]);}
    fill(W2,[c-.160,-.030],[c+.030,-.090],[c+.004,-.018],[c+.160,.030],[c-.030,.090],[c-.004,.018]);};
  const tail=({fill},l)=>{for(const [c,a,b] of l)for(const k of [-1,1])fill(c,[S(3.64),k*a],[S(3.64),k*b],[S(4.40),k*b*1.22],[S(4.40),k*a*1.22]);};
  return [d=>{const {both,top,fill,line}=d;
   top(()=>{target(d,W);tail(d,[[R,0,.070],[R,.190,.330],[R,.440,.540]]);fill(B,[S(2.42),-.22],[S(2.42),.22],[S(2.72),0]);for(const k of [-1,1])fill(B,...[[.16,k*.760],[.50,k*.800],[1.50,k*.770],[1.50,k*1.0],[.16,k*1.0]].map(q));});
   both(()=>{fill(B,...[[.44,.20],[.44,.880],[1.40,.940],[2.20,.915],[2.60,.975],[3.40,1.040],[4.44,1.110],[4.44,.20]].map(q));
    const f=[[.10,.440],[.08,.780],[.50,.850,1.10,.860,2.10,.836],[2.20,.780,2.16,.600,2.02,.520],[1.70,.450,1.30,.420,1.04,.300],[.90,.260],[.40,.280]].map(q),r=[[2.86,.480],[2.80,.700,2.84,.860,3.00,.900],[3.30,.990,3.80,1.020,4.26,1.010],[4.34,.900,4.34,.700,4.24,.520],[3.90,.440,3.40,.400,3.10,.300]].map(q);
    for(const p of [f,r]){fill(W,...p);line(R,.030,...p,p[0]);}});},
  d=>{const {both,top,fill,line}=d;
   top(()=>{target(d,'#c8ccd2');tail(d,[[R,0,.360],[W,.070,.230]]);});
   both(()=>{const f=[[.60,.840],[1.40,.850],[2.30,.846],[2.66,.900],[2.90,.960],[3.60,1.010],[4.36,1.020],[4.34,.800],[3.90,.790],[3.80,.850],[3.10,.850],[2.86,.740],[2.70,.690],[2.56,.690],[2.46,.770],[1.96,.790],[1.86,.740],[1.66,.740],[1.60,.800],[.60,.820]].map(q);fill(R,...f);line('#0a0c20',.010,...f,f[0]);});},
  d=>{const {both,top,fill}=d;
   top(()=>{target(d,W);tail(d,[[W,0,.080],[R,.080,.220],[W,.220,.350],[R,.350,.470]]);});
   both(()=>fill(W,...[[1.46,.780],[2.70,.760],[2.90,.860],[3.40,.960],[4.30,.970],[4.30,.930],[3.44,.920],[2.98,.830],[2.76,.720],[1.46,.750]].map(q)));},
  null];})(),
 // copper scrap along the flank.
 sentinel:[({both,fill,line,top,word})=>{const S=d=>d-3.000,q=l=>l.map((v,i)=>i%2?v:S(v)),K='#141316',P='#e0408c',W='#f4f2f0';
   top(()=>{for(const k of [-1,1]){fill(K,[S(.16),k*.10],[S(.50),k*.44,S(.86),k*.60,S(1.24),k*.66],[S(1.26),k*.44],[S(.90),k*.42,S(.60),k*.26,S(.16),k*.10]);fill(P,[S(.30),k*.06],[S(.62),k*.24,S(.92),k*.36,S(1.26),k*.38],[S(1.26),k*.24],[S(.90),k*.24,S(.62),k*.14,S(.30),k*.06]);line(W,.014,[S(.22),k*.09],[S(.60),k*.27,S(.92),k*.40,S(1.27),k*.41]);}
    for(const k of [-1,1])line(P,.016,[S(2.40),k*.565],[S(4.40),k*.565]);});
   both(()=>{line(K,.022,...[[1.42,.400],[2.6,.420,4.2,.470,5.66,.500]].map(q));line(P,.012,...[[1.42,.372],[2.6,.392,4.2,.440,5.66,.468]].map(q));word('DINNER RUN 2002',S(4.90),.615,.105,K,1.05);});},
  ({both,line,top})=>{const S=d=>d-3.000,q=l=>l.map((v,i)=>i%2?v:S(v));
   both(()=>line('#c8a040',.009,...[[1.42,.400],[2.6,.420,4.2,.470,5.66,.500]].map(q)));top(()=>{for(const k of [-1,1])line('#c8a040',.010,[S(.10),k*.40],[S(1.26),k*.56]);});},
  ({fill,top})=>{const S=d=>d-3.000;
   top(()=>{let z=5;const r=()=>(z=(z*16807)%2147483647)/2147483647;for(const c of ['#a8642c','#e8ece0','#0a3c18'])for(let i=0;i<20;i++){const d=.12+r()*4.9,x=(r()-.5)*1.10,l=.34+r()*.4,w=.030+r()*.035,k=(r()-.5)*.16;fill(c,[S(d),x],[S(d+l*.3),x-w*1.6,S(d+l*.6),x-w+k*.5,S(d+l),x+k],[S(d+l*.7),x+k*.6+w*.2,S(d+l*.5),x+w*1.8,S(d+l*.2),x+w*1.2],[S(d+l*.1),x+w,S(d),x+w*.6,S(d),x]);}});},
  ({both,fill,line,disc})=>{const S=d=>d-3.000,q=l=>l.map((v,i)=>i%2?v:S(v)),O='#b05c24',L='#e0a060';
   both(()=>{let z=11;const r=()=>(z=(z*16807)%2147483647)/2147483647;for(let i=0;i<34;i++){const d=1.50+r()*3.9,y=.27+r()*.24+.03*(d-1.5),w=.06+r()*.22,h=.012+r()*.022;fill(i%3?O:'#6c3414',[S(d),y],[S(d+w),y+h*.4],[S(d+w*.9),y+h+.010],[S(d+.02),y+h]);}
    fill(O,...[[4.30,.300],[4.60,.560],[4.90,.520],[5.20,.800],[5.30,.560],[5.66,.640],[5.50,.400],[5.10,.420],[4.80,.300]].map(q));line(L,.012,...[[4.30,.300],[4.60,.560],[4.90,.520],[5.20,.800],[5.30,.560],[5.66,.640]].map(q));
    for(const [d,y,R] of [[4.70,.420,.070],[5.24,.500,.090],[3.60,.400,.050]]){disc('#1a1410',S(d),y,R);disc(L,S(d),y,R*.62);disc('#1a1410',S(d),y,R*.28);}});}],
 // runs forward along the sill, a gold loop on the door, and flames of ice.
 goldenarrow:[({both,fill,line,top})=>{const S=d=>d-1.900,q=l=>l.map((v,i)=>i%2?v:S(v)),K='#141517',N='#20a048';
   both(()=>{fill(K,...[[1.36,1.20],[1.36,.86],[1.90,.850],[2.70,.880],[3.14,.930],[3.14,1.20]].map(q));fill(K,...[[.60,.100],[.90,.300],[1.60,.420,2.20,.460,2.74,.620],[3.00,.720,3.30,.740,3.80,.640],[3.80,.100]].map(q));
    fill(N,...[[.94,.330],[1.60,.460,2.20,.500,2.70,.660],[2.98,.760,3.30,.790,3.70,.720],[3.30,.760,2.98,.720,2.74,.620],[2.20,.450,1.60,.400,.94,.330]].map(q));
    line('#f2f2ee',.012,q([.96,.350]),q([1.60,.478,2.20,.520,2.70,.690]),q([2.98,.790,3.30,.820,3.66,.760]));line('#8c9096',.010,q([1.50,.300]),q([2.10,.320,2.50,.400,2.72,.540]));});
   top(()=>{for(const k of [-1,1])fill(K,[S(1.44),k*.40],[S(1.44),k*.63],[S(2.10),k*.63],[S(2.10),k*.30]);fill(K,[S(1.98),-.60],[S(1.98),.60],[S(3.20),.75],[S(3.20),-.75]);for(const k of [-1,1])line(N,.030,[S(.40),k*.16],[S(1.38),k*.34]);});},
  ({both,fill,line,top})=>{const S=d=>d-1.900,q=l=>l.map((v,i)=>i%2?v:S(v)),Y='#f0c020';
   both(()=>{fill('#b8bcc2',...[[1.36,1.20],[1.36,.86],[1.90,.850],[2.70,.880],[3.14,.930],[3.14,1.20]].map(q));const f=[[1.40,.235],[2.30,.235,2.66,.250,2.76,.330],[2.86,.560,2.94,.830,3.32,.830],[3.56,.830,3.70,.700,3.78,.560],[3.70,.640,3.56,.770,3.32,.770],[3.02,.770,2.96,.500,2.86,.280],[2.80,.190,2.40,.190,1.52,.190]].map(q);fill(Y,...f);line('#7c0a0a',.008,...f);line('#a0a4a8',.006,...f.slice(1,4));});
   top(()=>{for(const k of [-1,1])fill('#b8bcc2',[S(1.44),k*.40],[S(1.44),k*.63],[S(2.10),k*.63],[S(2.10),k*.30]);fill('#b8bcc2',[S(2.02),-.60],[S(2.02),.60],[S(3.20),.75],[S(3.20),-.75]);for(const k of [-1,1])line('#e08020',.014,[S(.30),k*.20],[S(.9),k*.42],[S(1.40),k*.58]);});},
  ({both,fill,line,top})=>{const S=d=>d-1.900,q=l=>l.map((v,i)=>i%2?v:S(v)),O='#a07c10',W='#f0f4e4',E='#1c4c10';
   both(()=>{const f=[[2.56,.700],[2.10,.700,1.70,.660,1.50,.500],[1.42,.400,1.50,.330,1.66,.330],[2.10,.330,2.44,.340,2.56,.400],[2.66,.480,2.66,.600,2.54,.620],[2.40,.620,2.20,.600,2.06,.560]].map(q);fill(O,...f.slice(0,4),q([2.70,.520,2.70,.700,2.56,.700]));line(E,.016,...f);line(W,.007,...f);
    line(O,.040,...[[2.80,.250],[2.86,.500,2.94,.800,3.32,.800],[3.54,.800,3.70,.690,3.78,.540]].map(q));line(W,.008,...[[1.20,.200],[2.40,.200,2.76,.200,2.84,.300],[2.90,.540,2.98,.768,3.32,.768]].map(q));
    fill(O,...[[0,.250],[.0,.480],[.30,.660],[.72,.790],[1.02,.760],[.72,.720,.44,.600,.30,.300]].map(q));});
   top(()=>fill(O,[S(0),-.60],[S(0),.60],[S(.50),.40],[S(1.42),.14],[S(1.42),-.14],[S(.50),-.40]));},
  ({both,fill,line})=>{const S=d=>d-1.900,q=l=>l.map((v,i)=>i%2?v:S(v)),T='#0c7068',B='#58b8d8';
   both(()=>{for(const [c,o] of [[T,0],[B,.060]])fill(c,...[[1.10+o,.180],[1.12+o,.620-o],[1.20+o,.520],[1.26+o,.600-o],[1.40+o,.440],[1.56+o,.560-o],[1.72+o,.400],[1.96+o,.500-o],[2.10+o,.340],[2.36+o,.420-o],[2.60+o,.250],[2.70+o,.180]].map(q));
    for(const [c,k] of [[T,.05],[B,.02]])fill(c,...[[2.96,.560],[3.00,.880,3.40,.930,3.72,.700],[3.50,.800-k*0,3.36,.830-k,3.20,.800-k],[3.08,.760-k,3.02,.660,2.96,.560]].map(q));});}],
 // The pickup is plain but for the last, whose flames come from the bonnet back over the door.
 pickup29:[null,null,null,({both,fill,line})=>{const S=d=>d-2.045,q=l=>l.map((v,i)=>i%2?v:S(v));
  const f=[[.60,1.12],[1.10,1.12,1.40,1.05,1.62,1.07],[1.90,1.10,2.05,1.13,2.26,1.10],[2.10,1.07,1.90,1.02,1.82,.97],[1.96,.95,2.20,.96,2.38,.92],[2.14,.90,1.92,.84,1.84,.80],[1.96,.78,2.12,.80,2.24,.76],[2.00,.72,1.86,.68,1.76,.64],[1.60,.58,1.30,.56,1.00,.56],[.60,.60]].map(q);
  both(()=>{fill('#f4c020',...f);line('#a01c10',.012,...f);});}],
 // The van: a badge of invented words behind the door, a gold line round the waist or flames on the flank, a black roof on the first.
 aok:[['#d8a838','#101014',0,'#f0d890'],['#6038b0',null,1,'#6038b0'],['#d8d8e8',null,0,'#f0f0f8'],['#2834a8',null,1,'#b01c1c']].map(([C,T,fire,W])=>({both,fill,line,top,word})=>{const S=d=>d-1.865,q=l=>l.map((v,i)=>i%2?v:S(v));
  both(()=>{line(C,.010,q([1.62,1.196]),q([3.36,1.196]));
   const wing=s=>fill(C,...[[2.835,1.400],[2.835+s*.10,1.440,2.835+s*.20,1.440,2.835+s*.30,1.410],[2.835+s*.22,1.395,2.835+s*.12,1.370,2.835,1.365]].map(q));wing(1);wing(-1);
   fill(C,...[[2.795,1.400],[2.795,1.455,2.875,1.455,2.875,1.400],[2.875,1.345,2.795,1.345,2.795,1.400]].map(q));
   word('DAWN PATROL',S(2.835),1.500,.082,W,.80);word('DELIVERY',S(2.835),1.318,.046,W,.40);
   if(fire){for(const [c,k] of [[C,0]])for(let j=0;j<5;j++){const y=1.080-j*.130,x=2.70+(j%2)*.34;line(c,.012,...[[1.66,y+.03],[1.90,y+.06,2.02,y-.05,2.16,y],[2.26,y+.05,2.40,y+.07,x,y+.045],[2.44,y+.02,2.34,y-.03,2.26,y-.055],[2.10,y-.10,1.92,y-.02,1.66,y-.05]].map(q));}}});
  if(T){top(()=>fill(T,[S(1.45),-.70],[S(1.45),.70],[S(3.45),.70],[S(3.45),-.70]));both(()=>fill(T,[S(1.45),1.692],[S(1.45),2.0],[S(3.45),2.0],[S(3.45),1.692]));}}),
 // The club's gold taxi with a feathered wing along the doors; the yellow one done up for a birthday, its number and shapes invented.
 londoncab:[({both,fill,line})=>{const S=d=>d-2.1450,q=l=>l.map((v,i)=>i%2?v:S(v)),K='#16120c',W='#f0e6c8',R='#a01c14';
   // (six feathers, each a curved blade that starts at the shield and ends higher and further back)
   both(()=>{const N=6;for(const [c,k] of [[K,.016],[W,0]])for(let j=N-1;j>=0;j--){const x0=1.66,y0=.715-j*.052,x1=3.10-j*.215,y1=.900-j*.090,h=.050+k;
     fill(c,...[[x0,y0+h*.7],[x0+(x1-x0)*.35,y0+h*.9,x0+(x1-x0)*.75,y0+(y1-y0)*.45+h,x1+k,y1+k],[x0+(x1-x0)*.8,y0+(y1-y0)*.35-h*.5,x0+(x1-x0)*.35,y0-h*.7,x0,y0-h*.6]].map(q));}
    const sh=[[1.56,.760],[1.62,.790,1.68,.790,1.74,.760],[1.75,.600,1.72,.480,1.65,.390],[1.58,.480,1.55,.600,1.56,.760]].map(q);fill(K,...sh);fill(R,...[[1.575,.748],[1.63,.772,1.67,.772,1.725,.748],[1.732,.600,1.705,.490,1.65,.415],[1.595,.490,1.568,.600,1.575,.748]].map(q));line(W,.012,q([1.65,.750]),q([1.65,.440]));line(W,.012,q([1.580,.640]),q([1.720,.640]));});},
  null,null,
  ({both,fill,line,text})=>{const S=d=>d-2.1450,q=l=>l.map((v,i)=>i%2?v:S(v)),B='#18a0b0',P='#e0207c',K='#141416';
   const dot=(x,y,r,c)=>{const k=.5523*r;fill(c,...[[x-r,y],[x-r,y+k,x-k,y+r,x,y+r],[x+k,y+r,x+r,y+k,x+r,y],[x+r,y-k,x+k,y-r,x,y-r],[x-k,y-r,x-r,y-k,x-r,y]].map(q));};
   both(()=>{dot(1.74,.600,.150,K);dot(1.74,.600,.138,B);dot(1.74,.600,.085,P);dot(1.74,.600,.040,'#f8f4e4');
    fill(K,...[[2.52,.420],[2.78,.900],[2.93,.420]].map(q));fill(P,...[[2.55,.435],[2.78,.860],[2.905,.435]].map(q));for(const [x,y] of [[2.70,.52],[2.82,.56],[2.77,.68]])dot(x,y,.032,B);
    line(B,.018,q([1.10,.860]),q([1.22,.800]),q([1.18,.740]),q([1.34,.690]));line(P,.018,q([2.02,.800]),q([2.14,.740]),q([2.10,.680]),q([2.28,.640]));line(B,.018,q([3.40,.900]),q([3.55,.840]),q([3.52,.780]),q([3.72,.740]));line(P,.016,q([2.02,.460]),q([2.16,.520]),q([2.24,.440]),q([2.38,.480]));});}],
 // The big wheels' car is plain in its club red; one with a champagne waist, one with a ribbon along the flank.
 escalade:[null,null,({both,fill,line})=>{const S=d=>d-2.3330,q=l=>l.map((v,i)=>i%2?v:S(v));
   both(()=>{fill('#c2a168',...[[.10,.640],[4.60,.640],[4.60,.100],[.10,.100]].map(q));line('#e8e2d2',.014,q([.10,.652]),q([4.60,.652]));});},
  ({both,fill,line})=>{const S=d=>d-2.2330,q=l=>l.map((v,i)=>i%2?v:S(v));
   both(()=>{fill('#6a30b0',...[[.10,1.060],[1.00,1.090,1.70,1.180,2.40,1.060],[3.10,.940,3.70,1.120,4.60,1.200],[4.60,1.080],[3.70,1.000,3.10,.760,2.40,.880],[1.70,1.000,1.00,.960,.10,.960]].map(q));
    fill('#1890c8',...[[.60,.930],[1.40,.960,1.90,.860,2.40,.780],[3.00,.700,3.50,.800,4.40,.960],[3.50,.740,3.00,.620,2.40,.700],[1.90,.780,1.40,.900,.60,.930]].map(q));});}],
 // The club's plain one; the stock car's yellow with a black waist and a silver wedge; two in two tones.
 regal87:[null,({both,fill,line,top,text})=>{const S=d=>d-2.2030,q=l=>l.map((v,i)=>i%2?v:S(v)),K='#121214',W='#c4c8cc';
   both(()=>{fill(K,...[[.55,.800],[2.40,.812],[4.80,.850],[4.80,.800],[3.60,.780],[2.40,.780]].map(q));
    fill(W,...[[1.20,.235],[1.44,.300],[3.20,.440],[3.60,.430],[1.60,.235]].map(q));fill(K,...[[1.60,.200],[1.70,.262],[3.60,.430],[4.80,.520],[4.80,.200]].map(q));});
   top(()=>{fill(K,[S(.30),-.20],[S(1.48),-.24],[S(1.48),.24],[S(.30),.20]);});},
  ({both,fill,line})=>{const S=d=>d-2.2030,q=l=>l.map((v,i)=>i%2?v:S(v));
   both(()=>{fill('#3a3d42',...[[.10,.560],[4.70,.560],[4.70,.200],[.10,.200]].map(q));line('#a81c20',.016,q([.10,.566]),q([4.70,.566]));});},
  ({both,fill,line})=>{const S=d=>d-2.2030,q=l=>l.map((v,i)=>i%2?v:S(v));
   both(()=>{fill('#101114',...[[.10,.540],[4.70,.540],[4.70,.200],[.10,.200]].map(q));line('#c0282a',.014,q([.10,.570]),q([4.70,.570]));});}],
 // The convention car's two tones, with the trim's kick in the flank; the striped black one; the one with long licks of white.
 chevy55:[chevy55Show,
  taller26(({both,fill,line})=>{const S=d=>d-2.2505,q=l=>l.map((v,i)=>i%2?v:S(v)),O='#e88418',B='#48b0cc';
   both(()=>{fill(O,...[[.18,.960],[1.50,.985],[4.70,1.080],[4.70,1.040],[1.52,.940],[1.58,.480],[3.20,.480],[3.20,.440],[1.50,.440],[1.44,.930],[.18,.880]].map(q));
    for(let j=0;j<7;j++){const y=.880-j*.052;line(B,.026,q([1.66,y]),q([3.40+.16*(6-j)*.9,y+.012+.010*(6-j)]));}});},up55),
  taller26(({both,fill,line,top})=>{const S=d=>d-2.2505,q=l=>l.map((v,i)=>i%2?v:S(v)),W='#f0efe9',E='#a85a3c';
   const f=[[4.90,1.20],[3.60,1.110],[3.10,1.090,2.60,1.070,2.02,1.050],[1.90,1.040,1.90,.955,2.02,.950],[2.50,.945,3.00,.950,3.46,.960],[3.10,.930,2.70,.880,2.20,.880],[2.08,.876,2.08,.790,2.20,.790],[2.60,.790,3.00,.790,3.26,.790],[3.00,.750,2.80,.700,2.38,.690],[2.28,.684,2.28,.610,2.38,.606],[2.70,.600,3.00,.590,3.40,.560],[4.90,.500]].map(q);
   both(()=>{fill(W,...f);line(E,.012,...f.slice(1,-1));fill(W,[S(1.30),1.70],[S(1.30),1.215],[S(1.64),1.150],[S(4.90),1.150],[S(4.90),1.70]);});
   top(()=>fill(W,[S(1.50),-.80],[S(1.50),.80],[S(4.90),.95],[S(4.90),-.95]));},up55),
  null],
 // The wedge let into the hind flank between two bright lines that run on forward as one; a roof of its own colour.
 nomad57:[nomadShow('#a88c50',true),nomadShow(null),nomadShow('#ecebe6')],
 // 1-3: long licks of flame that run back from behind the front wheel, the roof of its own colour; 4: a dark lower wing that breaks into spears.
 deville63:[['#f6eef2','#ff9ccc','#c9ced6'],['#d8e8f4','#2478c8',null],['#f0a820','#5068a8',null],null].map((k,i)=>({both,fill,line,top,c,X})=>{const S=d=>d-2.5445,B=l=>l.map((v,j)=>j%2?v:S(v)),st=(col,q)=>{c.strokeStyle=col;c.lineWidth=Math.abs(X(q)-X(0));c.lineJoin='round';c.stroke();};
  if(i===3){const R='#7c0a34',W='#d8d4da';both(()=>{fill(R,...[[.02,.560],[.02,.760],[.90,.830,1.40,.830,2.00,.830],[2.70,.835],[1.98,.780],[3.40,.800],[2.04,.705],[4.30,.745],[2.10,.620],[3.90,.640],[2.16,.530],[3.40,.520],[2.20,.430],[1.60,.300],[1.40,.270],[.02,.270]].map(B));st(W,.009);});top(()=>fill(R,[S(2.06),-.66],[S(2.06),.66],[S(3.75),.66],[S(3.75),-.66]));return;}
  const [W,E,T]=k;
  both(()=>{   // one sheet over the front wing that breaks into tongues, bays between them round and narrow
   fill(W,...[[.0,.560],[.0,.880],[.60,.945,1.20,.945,1.60,.930],[1.95,.915,2.20,.850,2.60,.905],[2.80,.935,3.00,.940,3.20,.925],[2.80,.915,2.62,.850,2.30,.835],[2.05,.825,1.90,.875,1.84,.835],[1.80,.800,2.00,.780,2.20,.790],[2.70,.815,3.10,.780,3.50,.810],[3.90,.840,4.30,.870,4.90,.800],[4.40,.830,4.10,.800,3.80,.760],[3.40,.700,3.00,.760,2.60,.735],[2.30,.715,2.06,.720,1.96,.690],[1.90,.650,2.10,.630,2.30,.640],[2.70,.660,3.00,.690,3.60,.650],[3.20,.650,2.90,.590,2.60,.570],[2.30,.550,2.02,.600,1.92,.560],[1.88,.520,2.10,.490,2.40,.500],[2.60,.505,2.80,.520,3.00,.500],[2.60,.470,2.30,.420,2.00,.440],[1.75,.450,1.60,.420,1.40,.380],[1.0,.300],[.0,.300]].map(B));st(E,.014);
   const lick=(...P)=>{fill(E,...P.map(B));};
   lick([.55,.800],[.95,.880,1.30,.850,1.64,.850],[1.35,.830,1.10,.790,.95,.780],[.80,.770,.66,.780,.55,.800]);
   lick([1.42,.640],[1.55,.700,1.70,.700,1.86,.720],[1.72,.680,1.66,.620,1.56,.600],[1.48,.590,1.42,.600,1.42,.640]);
   for(const [a,b,e,y] of [[1.9,.900,2.9,.925],[3.0,.880,4.2,.900],[3.3,.610,3.9,.590]])line(E,.007,[S(a),b],[S(mixd(a,e,.4)),b+.03,S(mixd(a,e,.7)),y-.03,S(e),y]);
  });
  if(T)top(()=>fill(T,[S(2.04),-.66],[S(2.04),.66],[S(3.74),.66],[S(3.74),-.66]));}),
 // The show's truck; then the haulier's invented name on the door in two lines, a rule under it; a pinstripe along the bonnet.
 turbinetime:[turbineShow,...['#e0b040','#dfe3e6'].map(K=>({line,word,both})=>{const S=d=>d-2.8305;
  both(()=>{word('IRON',S(2.030),1.330,.140,K,{});word('GALE',S(2.030),1.170,.140,K,{});word('JET FREIGHT',S(2.030),1.015,.060,K,{});line(K,.009,[S(1.720),1.071],[S(2.340),1.071]);
   line(K,.012,[S(.200),1.300],[S(1.440),1.385]);line(K,.006,[S(.200),1.275],[S(1.440),1.358]);});})],
 // Wood under the belt: planks with a grain, framed and braced in a paler one; over it a breaking wave, a pair of words, blossoms.
 koolkombi:[['#7e3a16','#b9762c'],['#7c3c18','#c09048'],['#6c3414','#b87c38']].map(([W,B],k)=>t=>{
  const {flank,plan,fill,line,disc,trace,curve,cut}=lay(t,1.461),K='#17110d';
  flank(()=>{
   fill(W,[.225,1.045],[2.860,1.045],[2.860,.10],[.225,.10]);
   for(let i=0;i<46;i++){const y=1.030-i*.0195,a=.23+((i*37)%23)*.085,l=.9+((i*13)%7)*.17;line(['#5c260c','#96501f','#6a2e10','#a15a26'][i%4],i%3?.0035:.006,...[[0,0],[.3,.006],[.65,-.005],[1,.004]].map(([k,h])=>[Math.min(2.845,a+l*k),y+h]));}
   for(const l of [[.225,1.030,2.860,1.030],[2.845,1.045,2.845,.10],[2.640,1.030,2.640,.10],[.240,1.045,.240,.10],[1.340,1.030,1.340,.10],[1.420,1.030,1.420,.10]])line(B,.026,l.slice(0,2),l.slice(2));
   line(B,.034,[.240,.630],[1.795,.735]);line(B,.040,[1.925,1.030],[1.560,.10]);for(const [a,b] of [[.990,1.075],[1.110,1.075]])line('#5c260c',.004,[a-.8,b-.36],[a+.8,b-.31]);
   // the wave: a curl that breaks forward over the name, pale water in its face, foam along its lip
   const wave=[[2.700,1.215],[2.690,1.330],[2.640,1.440],[2.550,1.520],[2.440,1.555],[2.330,1.545],[2.240,1.495],[2.205,1.430],[2.235,1.385],[2.290,1.375],[2.300,1.410],[2.340,1.440],[2.400,1.430],[2.440,1.380],[2.430,1.310],[2.370,1.262],[2.280,1.245],[2.100,1.240],[2.300,1.215],[2.500,1.205]];
   trace(curve(wave,true),{fill:K,line:K,w:.012});
   trace(curve([[2.655,1.235],[2.640,1.340],[2.590,1.430],[2.500,1.495],[2.410,1.515],[2.340,1.505],[2.430,1.485],[2.500,1.420],[2.515,1.340],[2.480,1.270],[2.430,1.235]],true),{fill:'#5f9cc4'});
   for(const p of [[[2.640,1.245],[2.620,1.350],[2.560,1.440],[2.460,1.500]],[[2.590,1.240],[2.580,1.340],[2.540,1.410],[2.480,1.462]],[[2.540,1.240],[2.545,1.320],[2.525,1.370]]])trace(curve(p),{line:'#d4e6f0',w:.011});
   for(const [d,y,r] of [[2.440,1.535,.020],[2.385,1.532,.026],[2.330,1.520,.028],[2.280,1.488,.028],[2.248,1.445,.024],[2.262,1.402,.019],[2.620,1.470,.013],[2.660,1.410,.010]]){disc(K,d,y,r+.007);disc('#eef1ee',d,y,r);}
   cut('Convention',1.905,1.330,.128,K,k?null:'#f4c04a',.006,{slant:1,squash:.86,font:'900',face:'Georgia, "Times New Roman", serif'});cut('SURF CLUB',1.830,1.215,.044,K,null,0,{});line(K,.010,[1.480,1.262],[2.120,1.262]);
   for(const [d,y,r] of [[1.500,1.505,.030],[2.755,1.330,.032],[1.560,1.170,.014]]){for(let q=0;q<5;q++){const a=q*2*Math.PI/5;disc('#7fa9d6',d+r*Math.cos(a),y+r*Math.sin(a),r*.72);}disc('#f4f0d8',d,y,r*.42);}
  });
  // on the brow of the roof: a round badge of the show, hills and a low sun under a banner
  plan(()=>{const o=.640,ring=(c,q)=>fill(c,...Array.from({length:40},(_,i)=>[o+q*.72*Math.cos(i*Math.PI/20),q*1.35*Math.sin(i*Math.PI/20)]));ring('#f2efe4',.200);ring(K,.186);ring('#2a4a86',.166);fill('#e8842a',[o+.02,-.215],[o+.02,.215],[o+.070,.170],[o+.112,.070],[o+.118,0],[o+.112,-.070],[o+.070,-.170]);fill('#c43a1e',[o-.044,-.245],[o-.044,.245],[o+.030,.255],[o+.030,-.255]);cut('29th',o-.006,0,.062,'#f6f2e6',null,0,{turn:-Math.PI/2});});}),
 // A numbered disc with a dark ring on each door, another on the bonnet, a pair of stripes over the roof.
 kafer:[['#e4541a','#14264c','18'],['#c42418','#14161a','27'],['#f0b020','#0a1430','41']].map(([W,K,N])=>({fill,line,disc,word,top,both,sides})=>{const S=d=>d-1.767;
  both(()=>{disc(K,S(1.640),.545,.142);disc(W,S(1.640),.545,.128);disc('#f4f4f0',S(1.640),.545,.092);word(N,S(1.640),.545,.115,K,{});});
  top(()=>{disc(K,S(.520),0,.150);disc(W,S(.520),0,.138);disc('#f4f4f0',S(.520),0,.098);word(N,S(.520),0,.120,K,{turn:Math.PI/2});sides(s=>{fill(W,[S(1.30),s*.070],[S(1.30),s*.190],[S(3.06),s*.190],[S(3.06),s*.070]);line('#f4f4f0',.010,[S(1.30),s*.060],[S(3.06),s*.060]);line('#f4f4f0',.010,[S(1.30),s*.200],[S(3.06),s*.200]);});});}),
 // The foot of the flank pale between the wheels under two fine lines, a line along the shoulder that ends in a flame behind, a badge and a row of slanted blocks along the bed.
 power70:[powerShow('#eeeef2',true),powerShow('#14110e'),powerShow('#eceff2')],
 // Two folded bands that run up the front door and forward over the bonnet; or a second colour along the flank between dark ends, with a bar through it.
 wagon510:[['#f07a10','#f0eee8','#0e0e12'],['#e8602a','#f0eee8','#2c9cd8'],['#c81c14','#c81c14','#ccc4ae']].map(([F,W,L],i)=>t=>{
  const {flank,plan,fill,line,trace,curve,cut,disc}=lay(t,1.900),q=(d,y)=>[d,y],dark=i===2?'#2a2622':W;
  flank(()=>{
   if(i===1){fill(L,q(.98,.20),q(1.16,.46),q(1.20,.700),q(1.42,.838),q(3.98,.846),q(4.12,.740),q(4.12,.38),q(3.60,.20));fill(W,q(1.62,.20),q(1.38,.845),q(1.66,.845),q(1.90,.20));fill(F,q(1.68,.20),q(1.44,.845),q(1.62,.845),q(1.86,.20));line(F,.010,q(1.42,.838),q(3.98,.846));cut('TOFU',2.440,.470,.200,W);cut('71',3.830,.560,.130,W);return;}
   // two slashes across the door: one comes down off the bonnet, the other runs back along the belt to a point
   fill(F,q(.846,.94),q(1.078,.94),q(1.110,.815),q(1.580,.170),q(1.352,.170),q(.852,.815));fill(F,q(1.990,.812),q(1.140,.806),q(1.648,.170),q(1.900,.170),q(1.408,.706));
   // on the quarter: a word in white, a small plate in red and white
   cut('RACING',3.800,.785,.064,dark,null,0,{slant:1});fill(dark,q(3.560,.668),q(3.796,.668),q(3.796,.532),q(3.560,.532));fill('#c8202a',q(3.568,.660),q(3.788,.660),q(3.788,.586),q(3.568,.586));cut('OIL',3.678,.622,.052,'#f4f2ec');cut('29',3.678,.560,.036,'#c8202a');});
  plan(()=>{for(const s of [-1,1]){const p=(d,x)=>[d,s*x];if(i===1){fill(F,p(.10,.10),p(.10,.18),p(1.16,.20),p(1.16,.10));fill(W,p(.10,.20),p(.10,.225),p(1.16,.250),p(1.16,.222));continue;}
    // in from the wing across the lid, then forward to a point
    fill(F,p(.846,.82),p(1.078,.82),p(1.078,.430),p(.965,.285),p(.300,.262),p(.760,.345),p(.846,.440));
    line(i?'#8a1410':'#8c3a9c',.013,p(1.66,.470),p(2.30,.545),p(3.60,.545));cut(s>0?'BLUEBIRD WAGON':'LOS ANGELES 2015',2.60,s*.488,.050,dark,null,0,{turn:s>0?Math.PI:0});}
   // the badge of the show on the roof: an oval of dusk and hills with a banner
   const oval=(c,a,b)=>fill(c,...Array.from({length:44},(_,k)=>[2.180+a*Math.cos(k*Math.PI/22),b*Math.sin(k*Math.PI/22)]));oval('#b04ab4',.190,.300);oval('#17131c',.176,.284);oval('#8c5a86',.158,.262);
   fill('#f09a3c',[2.180,-.262],[2.180,.262],[2.235,.245],[2.235,-.245]);fill('#17131c',[2.200,.262],[2.160,.17],[2.195,.09],[2.150,-.02],[2.190,-.12],[2.165,-.20],[2.200,-.262],[2.260,-.225],[2.310,-.140],[2.338,0],[2.310,.140],[2.260,.225]);
   cut('29th ANNUAL',2.095,0,.040,'#f4f0f4',null,0,{turn:-Math.PI/2});cut('CONVENTION',2.235,0,.058,'#f4f0f4',null,0,{turn:-Math.PI/2,squash:.92});});}),
 // One broad and two fine bars leaning across the door in a pale edge, a number at the door's front, an invented name over them, the same bars down the lid.
 svo84:[['#1c50b0','#f0eee8','#f0eee8'],['#e06818','#f0eee8','#101418'],['#30a050','#e8ece8','#f0eee8']].map(([B,W,T])=>({fill,line,top,both,word,sides})=>{const S=d=>d-2.255,q=(d,y)=>[S(d),y];
  both(()=>{const bar=(a,b,c)=>fill(c,q(a+.16,.300),q(a-.140,.905),q(b-.140,.905),q(b+.16,.300));
   bar(1.975,2.395,W);bar(2.075,2.375,B);bar(1.995,2.045,B);word('4',S(1.730),.690,.200,B,{});word('RALLY',S(2.350),.610,.150,T,{});});
  top(()=>{const p=(d,x)=>[S(d),x];for(const [a,b,c] of [[-.440,-.080,W],[-.420,-.200,B],[-.160,-.100,B]])fill(c,p(.10,a),p(.10,b),p(1.360,b),p(1.360,a));});}),
 // The tail end dark, breaking up into upright bars that thin out toward the door's front edge, a small dark plate with a number behind the front wheel.
 charger70:[['11,12,15','#f07a1c','#d8281c','#f3f1ea'],['13,11,9','#f0c040','#e8e0d0','#f0e8d8'],['10,12,8','#f0e060','#e8a020','#f0f0e0']].map(([D,F,R,W])=>t=>{const k=studio(t,{front:.970,wb:2.972,half:2.80,y:.62}),{flank,plan,fill,line,cut}=k,K='rgb('+D+')',A=a=>'rgba('+D+','+a.toFixed(3)+')';
  flank(()=>{
   // black over the hind quarter that thins out into the colour, upwards and forwards, then upright bars that grow fainter and thinner
   const top=(d,l)=>d<3.35?.835+l+.05*Math.max(0,(d-3)/.35):.885+l+.012*Math.min(1,(d-3.35)/.6);
   for(let i=0;i<9;i++){const f=3.300-i*.034,l=i*.0105-.030;fill(A(i===8?.16:.26),[f,.05],[f,top(f,l)],[3.40,top(3.40,l)],[3.70,top(3.70,l)],[4.30,top(4.3,l)],[4.80,top(4.8,l)-.008],[5.30,top(5.3,l)-.030],[5.30,.05]);}
   fill(K,[3.300,.05],[3.300,.800],[3.40,.842],[3.70,.856],[4.30,.862],[4.80,.856],[5.30,.836],[5.30,.05]);
   for(let j=0;j<9;j++){const d=2.985-j*.112,w=.041-j*.0022,a=.90-j*.090;for(let i=0;i<5;i++){const e=i*.018;fill(A(a*.42),[d-w,.325-e],[d-w,.752+e],[d+w,.752+e],[d+w,.325-e]);}}
   fill(K,[1.700,.520],[1.700,.735],[1.880,.735],[1.880,.520]);line('rgba(255,255,255,.16)',.006,[1.700,.520],[1.700,.735],[1.880,.735],[1.880,.520],[1.700,.520]);cut('7/0',1.790,.630,.082,R,null,0,{slant:1,squash:1.05});});
  plan(()=>{
   // a lid without shine
   fill('#17181b',[-.10,-.64],[-.10,.64],[1.56,.72],[1.56,-.72]);
   // splinters round a warm middle on the roof
   const x=2.780,S=[[-.34,.02,-.05,.11,-.02,-.03],[-.24,.30,-.03,.12,.02,.05],[-.02,.46,.03,.09,.05,.17],[.26,.34,.07,.05,.04,.14],[.40,.02,.05,-.06,.07,.07],[.24,-.32,.06,-.14,.02,-.04],[-.02,-.46,-.03,-.15,.05,-.10],[-.26,-.28,-.06,-.02,-.01,-.13]];
   for(const [w,c] of [[1.16,W],[1,null]])S.forEach(([a,b,e,f,g,h],i)=>fill(c||(i%2?R:F),[x+a*w*.86,b*w],[x+e*w*1.5,f*w*1.5],[x+g*w*1.5,h*w*1.5]));
   fill(W,[x-.10,-.17],[x-.13,.15],[x+.07,.20],[x+.13,-.13]);fill(F,[x-.075,-.140],[x-.100,.120],[x+.055,.165],[x+.100,-.105]);cut('70',x-.004,.010,.120,K,null,0,{turn:-Math.PI/2,slant:1});});}),
 // The flank below the edge pale with a fine stripe over it, a tongue of flame with an invented name in it, a roof in a second colour, dark scoops on the lid.
 challenger70:[['#e2e7ec','#d01c1c','#d01c1c','#f6d020','#17309c','#ffffff'],['#ece2c8','#14120f','#14120f','#f08020','#c84c06','#f3ead2'],['#121412','#e8e8e0','#e0b428','#101210','#087030','#f4f4ee']].map(([L,R,F,W,B,H])=>t=>{const k=studio(t,{front:.930,wb:2.794,half:2.60,y:.62}),{flank,plan,fill,line,fire,trace,curve,cut,disc}=k,dark=F==='#d01c1c'?'#7c0c10':'#1c1a16';
  flank(()=>{const e=[[-.05,.652],[1.20,.660],[2.40,.668],[3.60,.676],[4.90,.668]];fill(L,...e,[4.90,.05],[-.05,.05]);line(R,.024,...e);
   // a broad wave of flame along the door: deep behind the front wheel's arch, a hollow under its middle, three tongues that rise over the hip
   fire([[1.300,.330],[1.380,.440],[1.580,.560],[1.860,.630],[2.200,.640],[2.560,.626],[2.860,.620],[3.060,.560],[3.120,.440],[2.980,.310],[2.700,.262],[2.300,.272],[1.900,.320],[1.560,.330]],[[[[2.70,.560],[2.98,.660],[3.22,.740],[3.50,.905]],.105],[[[2.80,.480],[3.10,.540],[3.26,.640],[3.44,.735]],.085],[[[2.86,.390],[3.08,.410],[3.24,.440],[3.40,.560]],.070]],[{fill:H,line:H,w:.040},{line:W,w:.016},{fill:F}]);
   cut('COMET',2.250,.452,.250,W,dark,.018,{slant:1,squash:.98});
   cut('SPEEDWAY',.900,.762,.038,H,null,0,{slant:1,squash:1.15});
   fill(dark,[4.230,.470],[4.440,.470],[4.440,.410],[4.230,.410]);cut('CLUB',4.335,.440,.040,H,null,0,{squash:1.1});
   fill(R,[1.70,1.40],[4.05,1.40],[4.05,.968],[3.17,.968],[3.10,1.10],[3.00,1.190],[2.30,1.190],[2.06,1.085],[1.86,.965]);});
  plan(()=>{fill(R,[2.04,-.80],[2.04,.80],[3.97,.80],[3.97,-.80]);
   for(const s of [-1,1]){fill('#141518',[.800,s*.085],[.860,s*.055],[1.440,s*.055],[1.500,s*.085],[1.500,s*.310],[1.440,s*.345],[.940,s*.330],[.800,s*.250]);line('#4a4e58',.008,[.800,s*.085],[.860,s*.055],[1.440,s*.055],[1.500,s*.085],[1.500,s*.310],[1.440,s*.345],[.940,s*.330],[.800,s*.250],[.800,s*.085]);}
   // the shield of the meeting on the roof
   const x=2.720,O=[[x-.24,-.34],[x-.27,0],[x-.24,.34],[x-.05,.44],[x+.10,.40],[x+.24,.20],[x+.31,0],[x+.24,-.20],[x+.10,-.40],[x-.05,-.44]];trace(curve(O,true),{fill:H,line:H,w:.030});trace(curve(O,true),{fill:B});for(let i=0;i<4;i++)for(const s of [-1,1])fill(H,[x-.03+i*.055,s*(.355-i*.045)],[x-.005+i*.055,s*(.355-i*.045)],[x-.005+i*.055,s*(.300-i*.045)],[x-.03+i*.055,s*(.300-i*.045)]);
   const q={turn:-Math.PI/2};cut('14TH ANNUAL',x-.165,0,.066,H,null,0,q);cut('COMET',x-.055,0,.130,W,'#c01818',.022,{...q,slant:1,squash:1.15});cut('COLLECTORS',x+.055,0,.066,H,null,0,q);cut('NATIONALS',x+.135,0,.062,W,null,0,q);});}).concat((({both,top,fill,line})=>{const S=d=>d-2.327,q=l=>l.map((v,i)=>i%2?v:S(v));const K='#0e100c',Y='#f4cc18';
  // the convention car of 2007: light green plate, a black lid, a dark band down the flank with yellow licks out of it
  both(()=>{const f=[[.10,.690],[1.30,.710],[3.00,.760],[4.60,.740],[4.60,.700],[3.20,.710],[2.80,.700,2.60,.660,2.30,.660],[2.54,.640,2.70,.600,2.90,.600],[2.50,.570,2.20,.600,1.96,.620],[2.16,.560,2.36,.520,2.60,.500],[2.10,.480,1.70,.540,1.44,.600],[1.10,.610],[.10,.610]].map(q);fill(Y,...f.map(r=>r.map((v,i)=>i%2?v-.014:v+.050)));fill(K,...f);line(Y,.008,...f);});
  top(()=>{fill(K,[S(.06),-.60],[S(.06),.60],[S(1.44),.66],[S(1.44),-.66]);for(const k of [-1,1])line(Y,.012,[S(.10),k*.62],[S(1.42),k*.68]);});})),
 // The lower half dark from the tail to the front wheel under long licks of flame, the same trimmed in a fine pale line, an invented name on the door, a number on the quarter and the lid.
 chevelle69:[['#0c0b0d','#d8b070','#f0a010','#d02414'],['#0c0b0c','#f0e8d8','#f0b428','#e8e4d8'],['#0a0c14','#d8dce4','#e8ecf0','#c8d0dc']].map(([D,Y,W,N])=>({fill,line,top,both,word,sides})=>{const S=d=>d-2.3925,q=(d,y)=>[S(d),y];
  const bz=(a,...c)=>{const o=[a];for(const [x1,y1,x2,y2,x,y] of c){const [x0,y0]=o.at(-1);for(let t=1;t<=8;t++){const k=t/8,m=1-k;o.push([m*m*m*x0+3*m*m*k*x1+3*m*k*k*x2+k*k*k*x,m*m*m*y0+3*m*m*k*y1+3*m*k*k*y2+k*k*k*y]);}}return o.map(([d,y])=>q(d,y));};
  both(()=>{
   // the dark field: its upper edge is the flames, their points toward the tail
   const f=bz([.62,.05],[.62,.40,.70,.620,.980,.660],[1.20,.69,1.30,.760,1.620,.770],[1.44,.72,1.46,.670,1.580,.660],[1.84,.63,1.96,.760,2.320,.800],[2.12,.73,2.14,.690,2.260,.680],[2.56,.66,2.70,.800,3.120,.850],[2.88,.78,2.90,.730,3.020,.720],[3.36,.69,3.50,.840,3.980,.870],[3.72,.80,3.74,.750,3.860,.735],[4.20,.70,4.40,.760,4.800,.740],[4.62,.70,4.62,.660,4.700,.640],[4.86,.61,4.96,.620,5.060,.610]);
   fill(D,...f,q(5.06,.05));line(Y,.010,...f);
   // a red tongue under the name
   const g=bz([1.500,.300],[1.90,.270,2.20,.340,2.560,.330],[2.90,.32,3.14,.420,3.300,.620],[3.32,.38,3.10,.250,2.760,.240],[2.30,.22,1.90,.210,1.500,.300]);fill(N,...g);line(Y,.007,...g);
   word('WILDFIRE',S(2.180),.480,.170,W,{});word('8',S(4.500),.560,.190,N,{});});
  top(()=>{sides(s=>{const p=(d,x)=>[S(d),s*x],t=[[.34,.10],[.70,.16],[.56,.20],[1.00,.25],[.80,.29],[1.18,.34],[.60,.38],[.20,.36]];line(Y,.007,...t.map(([d,x])=>p(d,x)));});word('8',S(.420),0,.200,Y,{});});}),
 // Licks of flame off the front wheel and all along the flank, the same down the lid, a solid roof, fine pale lines at the edge, a number on the door, an invented name behind.
 challfc:[['#b01810','#c8a868','#f4f0e8'],['#e07010','#f0c040','#f4f0e8'],['#e8e6dc','#c89830','#0a2a24']].map(([F,Y,W])=>({fill,line,top,both,word,sides})=>{const S=d=>d-2.195,q=(d,y)=>[S(d),y];
  const bz=(a,...c)=>{const o=[a];for(const [x1,y1,x2,y2,x,y] of c){const [x0,y0]=o.at(-1);for(let t=1;t<=8;t++){const k=t/8,m=1-k;o.push([m*m*m*x0+3*m*m*k*x1+3*m*k*k*x2+k*k*k*x,m*m*m*y0+3*m*m*k*y1+3*m*k*k*y2+k*k*k*y]);}}return o.map(([d,y])=>q(d,y));};
  both(()=>{
   const f=bz([-.05,.40],[.00,.56,.10,.640,.260,.640],[.18,.58,.22,.540,.300,.550],[.42,.57,.50,.680,.760,.690],[.66,.64,.66,.590,.760,.580],[1.00,.58,1.10,.640,1.440,.640],[1.28,.60,1.26,.540,1.360,.520],[1.60,.49,1.74,.600,2.160,.600],[1.96,.55,1.94,.500,2.040,.480],[2.30,.44,2.46,.560,2.880,.570],[2.70,.52,2.66,.460,2.760,.430],[2.94,.40,3.06,.520,3.280,.560],[3.16,.42,2.96,.300,2.700,.260],[2.20,.20,1.70,.220,1.100,.140]);
   fill(F,...f,q(1.10,.05),q(-.05,.05));line(Y,.010,...f);
   const h=bz([1.700,.330],[2.00,.300,2.20,.440,2.560,.430],[2.36,.38,2.34,.330,2.420,.310],[2.10,.26,1.90,.300,1.700,.330]);fill('#0c0b0a',...h);
   for(const [k,c] of [[0,F],[.022,Y]])line(c,.008,q(.10,.745-k),q(.36,.778-k),q(.70,.803-k),q(1.80,.832-k),q(2.60,.846-k),q(3.10,.876-k),q(3.50,.906-k));
   word('3',S(2.440),.640,.380,W,{});word('3',S(2.440),.640,.310,F,{});word('EMBER',S(4.390),.800,.100,W,{});});
  top(()=>sides(s=>{const p=(d,x)=>[S(d),s*x],t=[[.06,.36],[.30,.40],[.80,.33],[.62,.29],[1.20,.27],[.96,.23],[1.42,.17],[1.10,.13],[1.36,.05],[1.30,-.02]];fill(F,p(.06,-.02),...t.map(([d,x])=>p(d,x)));line(Y,.008,...t.map(([d,x])=>p(d,x)));
   fill(F,p(2.04,-.02),p(2.04,.62),p(3.26,.62),p(3.26,-.02));}));
  both(()=>fill(F,q(1.69,.945),q(1.86,1.40),q(3.98,1.40),q(3.98,.965),q(3.62,.965),q(3.26,.935),q(2.90,.912),q(2.30,.906),q(1.86,.912)));}),
 // A dark belly that climbs to the tail, a flame out of the front wheel with an invented name in it, a number over the hind wheel, a dark panel down the bonnet.
 caddyfc:[['#0c0c0d','#b8160c','#f0b41c'],['#0c0c0d','#c8ccd4','#e8b020'],['#081828','#e8e6dc','#d84018']].map(([K,F,Y],i)=>({fill,line,top,both,word,sides})=>{const S=d=>d-2.195,q=(d,y)=>[S(d),y];
  const bz=(a,...c)=>{const o=[a];for(const [x1,y1,x2,y2,x,y] of c){const [x0,y0]=o.at(-1);for(let t=1;t<=8;t++){const k=t/8,m=1-k;o.push([m*m*m*x0+3*m*m*k*x1+3*m*k*k*x2+k*k*k*x,m*m*m*y0+3*m*m*k*y1+3*m*k*k*y2+k*k*k*y]);}}return o.map(([d,y])=>q(d,y));};
  both(()=>{
   fill(K,...bz([1.10,.060],[1.30,.50,2.10,.24,2.70,.420],[3.00,.56,3.20,.760,3.70,.780],[4.20,.790,4.70,.780,5.10,.780]),q(5.10,.05));
   const f=bz([1.080,.130],[1.06,.40,1.14,.660,1.420,.760],[1.80,.84,2.30,.800,2.700,.830],[2.90,.86,2.98,.930,3.100,.990],[3.02,.86,2.94,.780,2.900,.750],[3.06,.76,3.26,.860,3.480,.900],[3.24,.78,3.10,.660,2.940,.590],[2.84,.56,2.80,.600,2.700,.560],[2.30,.32,1.90,.300,1.560,.360],[1.30,.40,1.16,.32,1.080,.130]);
   fill(F,...f);line(Y,.020,...f);word('NIGHT SHIFT',S(2.060),.580,.210,i?'#101114':Y,{});
   const h=bz([-.05,.36],[-.05,.52,.02,.600,.140,.610],[.10,.55,.16,.520,.240,.530],[.34,.55,.42,.670,.640,.690],[.54,.62,.58,.590,.660,.600],[.80,.62,.90,.740,1.140,.750],[1.02,.68,1.00,.60,.980,.500],[.60,.58,.30,.50,-.05,.36]);fill(F,...h);line(Y,.012,...h);
   const w=bz([3.10,.30],[3.14,.62,3.36,.740,3.72,.750],[4.10,.76,4.40,.700,4.60,.560],[4.40,.62,4.10,.660,3.80,.640],[3.50,.62,3.34,.50,3.30,.30]);fill(F,...w);line(Y,.012,...w);
   word('3',S(4.640),.850,.270,i===2?Y:'#d8300c',{});});
  top(()=>sides(s=>fill(K,[S(.16),-s*.02],[S(.16),s*.56],[S(1.90),s*.58],[S(1.90),-s*.02])));
  top(()=>word('3',S(2.900),0,.62,i===2?Y:'#d8300c',{}));}),
 // The bonnet, the doors and the bed in a second colour between dark wings, flames on the door and both wings, an invented name, a number on the roof.
 truck56:[['#a8480c','#b8160c','#f0c030'],['#146c90','#d8dcdc','#e8b028'],['#0c4428','#0c4428','#c89a30']].map(([B,F,Y],i)=>({fill,line,top,both,word,sides,tail})=>{const S=d=>d-2.197,q=(d,y)=>[S(d),y];
  const bz=(a,...c)=>{const o=[a];for(const [x1,y1,x2,y2,x,y] of c){const [x0,y0]=o.at(-1);for(let t=1;t<=8;t++){const k=t/8,m=1-k;o.push([m*m*m*x0+3*m*m*k*x1+3*m*k*k*x2+k*k*k*x,m*m*m*y0+3*m*m*k*y1+3*m*k*k*y2+k*k*k*y]);}}return o.map(([d,y])=>q(d,y));};
  both(()=>{
   fill(B,q(-.1,.880),q(.90,.880),q(1.230,.905),q(1.40,.700),q(1.42,.560),...bz([1.42,.560],[1.80,.50,2.10,.62,2.50,.640]).slice(1),q(2.80,.640),q(2.80,.900),q(4.70,.900),q(4.70,1.055),q(2.52,1.055),q(2.52,1.110),q(1.36,1.110),q(1.20,1.40),q(-.1,1.40));
   if(i<2){
    const d=bz([1.440,.760],[1.56,.90,1.70,.980,1.980,.970],[1.86,.94,1.86,.900,1.940,.890],[2.06,.88,2.10,.970,2.400,.950],[2.26,.92,2.24,.870,2.320,.850],[2.42,.83,2.46,.860,2.580,.840],[2.44,.80,2.40,.740,2.440,.690],[2.10,.56,1.70,.660,1.440,.560]);fill(F,...d);line(Y,.012,...d);
    word('COPPERLINE',S(1.905),.762,.090,i?'#146c90':Y,{});word('2',S(2.180),.460,.190,i?Y:'#e04014',{});
    const w=bz([.050,.300],[.04,.50,.10,.660,.300,.720],[.26,.66,.30,.630,.380,.640],[.50,.66,.56,.770,.860,.780],[.76,.73,.78,.700,.860,.700],[1.00,.70,1.04,.760,1.240,.740],[1.12,.70,1.16,.560,1.100,.480],[.80,.76,.50,.66,.360,.300]);fill(F,...w);line(Y,.010,...w);
    const h=bz([2.900,.300],[2.92,.60,3.02,.800,3.300,.810],[3.80,.82,4.00,.800,4.300,.790],[4.12,.76,4.02,.720,3.940,.700],[3.70,.74,3.34,.74,3.180,.300]);fill(F,...h);line(Y,.010,...h);}});
  top(()=>sides(s=>{fill(B,[S(.10),-s*.02],[S(.10),s*.62],[S(.40),s*.70],[S(1.24),s*.88],[S(1.40),s*.90],[S(1.52),s*.90],[S(1.46),-s*.02]);fill(B,[S(2.505),s*.40],[S(2.505),s*.745],[S(4.62),s*.745],[S(4.62),s*.40]);}));
  if(i<2)top(()=>word('2',S(1.990),0,.44,i?Y:'#d8380c',{}));
  tail(()=>fill(B,[-.70,.400],[-.70,1.06],[.70,1.06],[.70,.400]));}),
 // Flames over a dark lower half with an invented name in them, a broad stripe on the bonnet, a number on the hind corner and the gate. Or a pale middle band.
 blazer70:[['#0a0b10','#1c4ca8','#b8160c','#f0b41c'],['#0a0a0b','#0a0a0b','#b8160c','#f0d060'],['#e8e6dc','#e8e6dc','#0a2858','#c8ccd0']].map(([K,F,R,Y],i)=>({fill,line,top,both,word,sides,tail})=>{const S=d=>d-2.130,q=(d,y)=>[S(d),y];
  const bz=(a,...c)=>{const o=[a];for(const [x1,y1,x2,y2,x,y] of c){const [x0,y0]=o.at(-1);for(let t=1;t<=8;t++){const k=t/8,m=1-k;o.push([m*m*m*x0+3*m*m*k*x1+3*m*k*k*x2+k*k*k*x,m*m*m*y0+3*m*m*k*y1+3*m*k*k*y2+k*k*k*y]);}}return o.map(([d,y])=>q(d,y));};
  both(()=>{
   if(i===2){fill(K,q(-.1,.560),q(-.1,.868),q(4.7,.868),q(4.7,.560));for(const y of [.560,.868])line(Y,.012,q(-.1,y),q(4.7,y));return;}
   const f=bz([-.10,.640],[.14,.700,.20,.900,.300,1.000],[.32,.90,.38,.860,.470,.850],[.60,.88,.74,1.010,1.000,1.060],[.92,.99,.98,.950,1.080,.940],[1.28,.94,1.36,1.080,1.700,1.110],[1.58,1.05,1.62,.985,1.720,.970],[1.98,.95,2.06,1.090,2.420,1.110],[2.28,1.06,2.30,.990,2.400,.970],[2.64,.93,2.80,1.080,3.200,1.090],[3.02,1.05,2.98,.980,3.080,.950],[3.34,.88,3.60,.960,3.960,.930],[3.70,.91,3.64,.860,3.720,.840],[3.92,.80,4.10,.830,4.60,.760]);
   fill(K,q(-.1,.20),...f,q(4.7,.20));
   if(!i)fill(F,q(-.1,.20),...bz([-.10,.640],[.14,.700,.20,.900,.300,1.000],[.32,.90,.38,.860,.470,.850],[.60,.88,.74,1.010,1.000,1.060],[.92,.99,.98,.950,1.080,.940],[1.28,.94,1.36,1.080,1.700,1.110],[1.58,1.05,1.62,.985,1.720,.970],[1.60,.90,1.36,.84,1.240,.560]),q(1.24,.20));
   line(i?'#e8501c':'#dfe4ea',.010,...f);
   const g=bz([1.260,.560],[1.70,.86,2.20,.780,2.760,.900],[2.70,.84,2.78,.800,2.860,.790],[3.00,.78,3.10,.840,3.340,.900],[3.24,.80,3.10,.700,2.900,.660],[2.30,.54,1.80,.480,1.260,.560]);fill(R,...g);line(Y,.010,...g);
   word('DUNE CLUB',S(2.060),.664,.150,Y,{});word('1',S(4.200),1.000,.270,'#d8300c',{});});
  if(i<2){top(()=>sides(s=>fill(i?K:F,[S(.075),-s*.02],[S(.075),s*.34],[S(1.34),s*.38],[S(1.34),-s*.02])));top(()=>word('1',S(.76),0,.40,'#e8501c',{}));}}),
 // The roof and the middle of the bonnet in another colour, flames from the front wheel back over a dark lower half, an invented name in them, a number behind.
 wagoneer:[['#0c0c0d','#b8160c','#f0b41c','#0c0c0d'],['#e8e4d4','#e8e4d4','#c89a20','#0a2418'],['#0c0c0d','#c8ccd0','#e8501c','#08142c']].map(([R,F,Y,K],i)=>({fill,line,top,both,word,sides})=>{const S=d=>d-2.220,q=(d,y)=>[S(d),y];
  const bz=(a,...c)=>{const o=[a];for(const [x1,y1,x2,y2,x,y] of c){const [x0,y0]=o.at(-1);for(let t=1;t<=8;t++){const k=t/8,m=1-k;o.push([m*m*m*x0+3*m*m*k*x1+3*m*k*k*x2+k*k*k*x,m*m*m*y0+3*m*m*k*y1+3*m*k*k*y2+k*k*k*y]);}}return o.map(([d,y])=>q(d,y));};
  both(()=>{
   if(i===1){fill(F,q(-.1,.70),q(-.1,.985),q(4.8,.985),q(4.8,.70));line(Y,.014,q(-.1,1.005),q(4.8,1.005));word('RIDGELINE',S(2.340),1.130,.110,F,{});return;}
   fill(K,q(-.1,.60),q(-.1,1.020),...bz([1.40,1.020],[2.2,1.02,2.8,1.16,3.40,1.185],[3.9,1.20,4.2,1.20,4.80,1.200]),q(4.8,.60));
   const f=bz([-.10,1.150],[.10,1.165,.20,1.250,.560,1.235],[.42,1.215,.40,1.160,.480,1.135],[.70,1.13,.78,1.270,1.200,1.250],[1.03,1.225,1.00,1.165,1.090,1.130],[1.32,1.10,1.45,1.285,1.900,1.250],[1.72,1.225,1.68,1.165,1.780,1.125],[2.05,1.06,2.25,1.260,2.780,1.235],[2.56,1.20,2.52,1.140,2.640,1.095],[2.86,1.03,3.02,1.180,3.480,1.140],[3.10,1.10,2.90,.900,2.500,.845],[2.10,.80,1.70,.800,1.400,.760]);
   fill(F,q(-.1,.60),...f,q(1.40,.60));line(Y,.020,...f);
   word('RIDGELINE',S(2.080),.985,.150,Y,{});word('4',S(4.300),1.080,.250,i?'#e8501c':'#d8300c',{});});
  both(()=>fill(R,q(1.40,1.420),q(1.40,2.0),q(4.80,2.0),q(4.80,1.420)));
  top(()=>sides(s=>{fill(R,[S(1.555),-s*.02],[S(1.70),s*.90],[S(4.52),s*.90],[S(4.52),-s*.02]);if(i!==1)fill(K,[S(-.05),-s*.02],[S(-.05),s*.40],[S(1.46),s*.42],[S(1.46),-s*.02]);}));
  if(i===0)top(()=>word('4',S(.90),0,.40,'#d8300c',{}));}),
 // Two pale threads along the flank, over and under the crease.
 deora:[({line,both})=>{const S=d=>d-2.423;both(()=>{line('#eef0e4',.020,[S(.12),.720],[S(1.2),.700],[S(3.2),.700],[S(4.82),.715]);line('#eef0e4',.008,[S(.14),.690],[S(1.2),.672],[S(3.2),.672],[S(4.82),.690]);});}],
 // cover, gold numerals and an invented oil's name.
 watson:[['#c81414','#1c2c9c','#c89838','#101114','#1c2c9c','1'],['#e85c14','#0c2450','#f4f2ec','#0c2450','#0c2450','6'],['#0c5c38','#c81414','#c89838','#101114','#0c5c38','16']].map(([R,B,N,K,W,T])=>({fill,line,both,top,word})=>{const S=d=>d-1.800;
  both(()=>{fill(R,[S(-.02),.10],[S(-.02),1],[S(.70),1],[S(.74),.70],[S(.82),.56],[S(.80),.10]);line(B,.012,[S(.715),1],[S(.755),.70],[S(.835),.565]);
   fill(R,[S(.76),.500],[S(1.80),.480],[S(2.62),.500],[S(3.30),.520],[S(2.60),.440],[S(1.80),.425],[S(.76),.430]);line(B,.010,[S(.80),.515],[S(1.80),.496],[S(2.62),.516],[S(3.34),.536]);line(B,.010,[S(.80),.412],[S(1.80),.408],[S(2.60),.424],[S(3.30),.506]);
   word('SPEEDOIL',S(2.150),.610,.105,W,{});word('SPEEDOIL',S(1.250),.335,.060,W,{});word(T,S(3.420),.640,.200,K,{slant:-.1,stroke:0});word(T,S(3.426),.642,.176,N,{slant:-.1});});
  top(()=>{fill(R,[S(-.05),-.5],[S(.74),-.5],[S(.76),-.30],[S(.86),-.16,S(1.02),-.06,S(1.24),0],[S(1.02),.06,S(.86),.16,S(.76),.30],[S(.74),.5],[S(-.05),.5]);word(T,S(.400),0,.200,K,{});word(T,S(.404),0,.172,N,{});
   for(const s of [-1,1]){line(B,.012,[S(.785),s*.42],[S(.800),s*.30],[S(.900),s*.180],[S(1.050),s*.090],[S(1.330),s*.022]);
    fill(R,[S(1.18),s*.205],[S(1.27),s*.262],[S(1.262),s*.226],[S(1.44),s*.232],[S(1.56),s*.270],[S(1.50),s*.216],[S(1.60),s*.205],[S(1.50),s*.194],[S(1.56),s*.140],[S(1.44),s*.178],[S(1.262),s*.184],[S(1.27),s*.148]);}});}),
 // Ghost flames in a darker shade run back from the cowl; over them a lens on the door with an invented word and three licks behind it; a small flame on the bed's cover.
 tbucket:[['#0a3a9e','#d42418','#f4d02a','#f4f2ec','#0a5ad0'],['#b87c04','#c81810','#fff0c0','#101114','#e0a808'],['#780604','#f0a010','#f8dc50','#f4f2ec','#b80c08']].map(([G,R,Y,E])=>o=>{const t=studio(o,{front:.310,wb:2.540,half:1.80,y:.80}),{flank,plan,trace,curve,cut,blend}=t,side=(x,y)=>[.31+(1340-x)/455,.40+(575-y)/455];
  flank(()=>{
   // dark flames of the ground's own colour, red ones that come round the cowl
   blaze(t,side,{tongues:[[13,720,414,650,400,590,392,540,372],[12,720,436,660,436,600,414,540,404,480,408,430,384],[10,560,420,500,404,440,410,396,396,350,350],[13,712,490,670,476,650,446,600,434],[13,706,540,674,520,668,488,650,462],[10,660,420,620,436,590,428,560,436]]},{fire:G});
   blaze(t,side,{sheet:[soft([[760,372],[716,386],[694,404],[690,424],[704,446],[730,462],[760,468]]),soft([[760,488],[700,500],[676,516],[664,548],[640,574],[760,590]])],tongues:[[13,712,398,650,388,590,386,524,377],[10,704,418,670,404,630,410,590,396],[11,716,454,680,444,664,460,632,456],[11,690,512,672,498,668,480,650,470]],drops:[[8,716,424,740,424]]},{fire:R,hole:G});
   // a plate that streams back in three tongues of its own, drawn for this game, with the name of the car
   const plate=(k,o)=>trace(curve([[650,500],[640,470],[596,452],[540,438],[470,430],[410,424],[372,410],[352,376],[344,398],[314,366],[318,412],[330,440],[312,434],[330,476],[372,500],[420,516],[480,522],[560,524],[604,536],[632,556],[626,528]].map(([x,y])=>side(484+(x-484)*k,474+(y-474)*(1+(k-1)*2.4))),true),o);
   plate(1.035,{fill:E});plate(1,{fill:R});plate(.900,{fill:blend(1.9,.6,2.7,.6,Y,Y,'#e0701c')});
   const [x,y]=side(478,478);cut('BUCKET',x,y,.112,R,E,.010,{slant:1,squash:.92});});
  plan(()=>{blaze(t,(u,v)=>[u,v],{tongues:[[.075,2.80,0,2.90,.03,3.00,-.03],[.055,2.80,.09,2.88,.12,2.98,.08],[.055,2.80,-.09,2.88,-.12,2.97,-.13]]},{fire:R,edge:[E,.018]});
   blaze(t,(u,v)=>[u,v],{tongues:[[.040,2.80,0,2.87,.02,2.94,-.02],[.026,2.80,.08,2.86,.10,2.92,.08],[.026,2.80,-.08,2.86,-.10,2.92,-.11]]},{fire:Y});});}),
 // A black hood with a thin frame on each side: a paw print that trails licks of flame; or a cream hood with an invented name.
 muttmobile:[['#0b0c0e','#c87828','#2c8cd8','#e8e2d4',0],['#eee8d6','#0a4c50','#0a4c50','#111214',1],['#0b0c0e','#e8b8d0','#e85c98','#f2ece0',0]].map(([K,L,F,W,N])=>({fill,line,disc,both,top,word})=>{const S=d=>d-2.055;
  both(()=>{fill(K,[S(2.05),1.00],[S(2.10),1.80],[S(4.00),1.80],[S(4.00),.950],[S(2.80),.950],[S(2.70),1.00]);
   line(L,.012,[S(2.880),1.415],[S(3.560),1.425],[S(3.700),1.020],[S(2.960),1.020],[S(2.870),1.415]);
   if(N){word('STRAY',S(3.300),1.300,.150,W,{slant:-.1});word('PATROL',S(3.310),1.130,.135,W,{slant:-.1});return;}
   for(const [y,l,h] of [[1.300,.42,.040],[1.215,.52,.046],[1.125,.40,.038]])fill(F,[S(3.16),y+h],[S(3.24),y+h*1.5,S(3.16+l*.5),y+h*.2,S(3.16+l),y+h*1.3],[S(3.16+l*.7),y-h*.4,S(3.16+l*.5),y+h*.4,S(3.16+l*.42),y-h*.3],[S(3.30),y-h*1.3,S(3.22),y-h*.9,S(3.16),y-h]);
   const pad=(d,y,a,b)=>fill(W,...Array.from({length:18},(_,k)=>[S(d+a*Math.cos(k*Math.PI/9)),y+b*Math.sin(k*Math.PI/9)]));
   pad(3.150,1.215,.085,.105);for(const [d,y] of [[3.075,1.335],[3.005,1.270],[2.990,1.180],[3.050,1.105]])pad(d,y,.036,.030);});
  top(()=>fill(K,[S(2.108),-.695],[S(3.76),-.695],[S(3.76),.695],[S(2.108),.695]));}),
 // Small lettering on the waist with a little chevron over it; or three pale bars across the nose as well.
 twinmill:[['#f4f2ec','#f07818',0],['#141a08','#f4f2ec','#e8f060']].map(([W,F,B])=>({fill,both,word,top})=>{const S=d=>d-2.270;
  both(()=>{word('DUO MILL',S(2.160),.610,.052,W,{});fill(F,[S(2.090),.680],[S(2.130),.700],[S(2.210),.692],[S(2.170),.680],[S(2.200),.664],[S(2.130),.666]);});
  if(B)top(()=>{for(let j=0;j<3;j++)fill(B,[S(.86+j*.052),.090],[S(.89+j*.052),.090],[S(.89+j*.052),.300],[S(.86+j*.052),.300]);});}),
 // Dark bands full of bright rivets round the door and along the foot, pale slats inside them, a small star on the cowl; thorny scratches on the roof.
 surfcrate:[['#08090b','#dfe4e8','#8fa6b8','#b01418'],['#041c40','#e8eef2','#8cc4e0','#f0b020'],['#5c1c04','#f8ead0','#f0c890','#1c1410']].map(([K,W,B,R])=>({fill,line,disc,both,top,sides})=>{const S=d=>d-2.130;
  const at=(l,d)=>{let i=0;while(i<l.length-2&&l[i+1][0]<d)i++;const [a,p]=l[i],[b,q]=l[i+1];return p+(q-p)*Math.min(1,Math.max(0,(d-a)/(b-a)));};
  const T=[[1.90,.682],[2.00,.705],[2.60,.790],[3.05,.846],[3.60,.890],[4.11,.908]],F=[[1.90,.222],[2.30,.242],[2.70,.322],[3.05,.388]];
  both(()=>{
   for(let j=0;j<5;j++){const a=d=>{const t=at(T,d)-.060,f=at(F,d)+.060;return [t-(t-f)*(j+.10)/5,t-(t-f)*(j+.72)/5];},D=[2.130+.030*j,2.45,2.72,2.985];fill(j%2?W:B,...D.map(d=>[S(d),a(d)[0]]),...D.reverse().map(d=>[S(d),a(d)[1]]));}
   line(K,.066,...[1.95,2.3,2.7,3.1,3.6,4.10].map(d=>[S(d),at(T,d)]));line(K,.060,[S(3.040),.86],[S(3.040),.39]);line(K,.060,...[1.98,2.3,2.7,3.05].map(d=>[S(d),at(F,d)]));line(K,.056,[S(2.060),.70],[S(2.010),.24]);
   const dots=(p,n)=>{for(let j=0;j<n;j++){const t=j/(n-1),i=Math.min(p.length-2,Math.floor(t*(p.length-1))),u=t*(p.length-1)-i;disc(W,S(p[i][0]+(p[i+1][0]-p[i][0])*u),p[i][1]+(p[i+1][1]-p[i][1])*u,.0095);}};
   dots([1.98,2.4,2.8,3.2,3.6,4.0].map(d=>[d,at(T,d)]),32);dots([[3.040,.800],[3.040,.430]],7);dots([2.02,2.35,2.70,3.04].map(d=>[d,at(F,d)]),17);dots([[2.052,.640],[2.020,.290]],6);
   for(let i=0;i<9;i++)for(let j=0;j<16;j++){const d=3.095+i*.022,y=.420+j*.026;if(Math.hypot(d-3.58,y-.37)>.485&&y<.835)disc(B,S(d),y,.0070);}
   {const c=[S(1.948),.520];fill(W,...Array.from({length:10},(_,k)=>{const a=k*Math.PI/5,r=k%2?.012:.030;return [c[0]+r*Math.sin(a),c[1]+r*Math.cos(a)];}));}});
  top(()=>sides(s=>{for(const [d,x,l,q] of [[2.26,.06,.60,1],[2.40,.22,.80,-1],[2.70,.05,.70,1],[2.95,.30,.62,1],[3.05,.12,.50,-1]]){
   fill(R,[S(d),s*x],[S(d+l*.30),s*(x+.030*q)],[S(d+l*.36),s*(x+.090*q)],[S(d+l*.42),s*(x+.034*q)],[S(d+l*.66),s*(x+.010*q)],[S(d+l*.70),s*(x-.050*q)],[S(d+l*.76),s*(x+.006*q)],[S(d+l),s*(x+.040*q)],[S(d+l*.72),s*(x-.010*q)],[S(d+l*.44),s*(x+.012*q)],[S(d+l*.24),s*(x+.004*q)]);}}));}),
 // Black above the edge of the flank; hollow black teardrops with long tails stream back over the colour from a black face.
 eviltwin:[['#8a880c','#0e0f10'],['#2c78b0','#080c14'],['#c04808','#140804']].map(([P,K])=>({fill,both,top,sides})=>{const S=d=>d-2.515;
  // (a round head, a neck, a long tail that swings once up and down: d and y of the head, length, half height, rise, swing)
  const flame=(d,y,l,h,rise,a)=>{const e=t=>Math.min(1,Math.max(0,t)),c=t=>y+rise*e(t)**2*(3-2*e(t))+a*Math.sin(t*6.6)*e(t*3),w=t=>h*(t<.10?Math.sqrt(1-((.10-t)/.10)**2):t<.46?1-.74*e((t-.10)/.36)**2*(3-2*e((t-.10)/.36)):.26*(1-((t-.46)/.54)**2)),
   loop=(p,q,k)=>{const T=Array.from({length:26},(_,j)=>p+(q-p)*j/25),n=t=>k===1?w(t):k*w(.10+(t-p)/(q-p)*.40)*Math.min(1,Math.sqrt(8*(t-p)/(q-p)));return [...T.map(t=>[S(d+l*t),c(t)+n(t)]),...T.reverse().map(t=>[S(d+l*t),c(t)-n(t)])];};
   fill(K,...loop(0,1,1));fill(P,...loop(.030,.36,.50));};
  both(()=>{for(const q of [[.130,.765,1.75,.068,-.02,.016],[.290,.600,1.50,.060,.05,.018],[.830,.672,1.85,.056,-.02,-.020],[1.810,.645,1.40,.054,.08,-.020],[2.540,.560,.80,.056,.20,.004],[2.850,.440,.72,.052,.20,.004],[2.230,.430,.95,.048,-.07,.012],[3.240,.700,1.50,.056,-.04,-.022],[4.290,.640,.88,.046,-.05,.010],[3.820,.300,1.20,.040,.02,.008]])flame(...q);
   fill(K,[S(-.2),.30],[S(-.2),.95],[S(.020),.95],[S(.060),.80],[S(.180),.62],[S(.230),.30]);
   fill(K,[S(.40),.938],[S(4.42),.938],[S(4.42),1.60],[S(.40),1.60]);});
  top(()=>sides(s=>fill(K,[S(.330),0],[S(.330),s*.500],[S(.700),s*.700],[S(2.100),s*.800],[S(3.700),s*.830],[S(4.300),s*.640],[S(4.780),s*.300],[S(4.900),0])));}).concat((({fill,both,line,word})=>{const S=d=>d-2.515,q=l=>l.map((v,i)=>i%2?v:S(v));const e=[[-.20,.800],[1.00,.815],[2.00,.815],[2.80,.850,3.40,.880,3.90,.860],[4.40,.820,4.80,.700,5.20,.520]].map(q);
  // the 2004 convention's two tones: silver below the belt from the nose to the point of the tail, a warm line between
  both(()=>{fill('#b0b3b8',...e,q([5.20,-.10]),q([-.20,-.10]));line('#b8280c',.026,...e);line('#f09028',.010,...e);
   fill('#e06018',...[[3.40,.590],[3.62,.590],[3.62,.700],[3.40,.700]].map(q));for(let i=0;i<4;i++)for(let j=0;j<2;j++)if((i+j)%2)fill('#141416',...[[3.40+i*.055,.590+j*.055],[3.455+i*.055,.590+j*.055],[3.455+i*.055,.645+j*.055],[3.40+i*.055,.645+j*.055]].map(q));word('MEET No.4',S(3.51),.525,.062,'#141416');});})),
 // A black roof over thin airbrushed flames: teardrops with long hooked tails, dark on the outside, warm within.
 shoebox:[['#0c0c0e','#5e3008','#b97a10','#e8cd72','#f0c010','#dfb43c'],['#0c1424','#0c2c58','#2a68a0','#c4dcea','#3c94c8','#8cbcdc'],['#3c1010','#6c1a10','#c8562a','#f0d8b0','#e4d8b8','#e09a6c']].map(([K,D,O,F,P,A])=>o=>{const t=studio(o,{front:.620,wb:2.950,half:2.44,y:.62}),{flank,plan,blend,fill}=t,side=(x,y)=>[(1450-x)/316,(470-y)/316],looks=()=>({fire:blend(0,0,4.6,0,[0,F],[.45,F],[.62,A],[1,O]),hole:'paint',edge:[D,.018],halo:[O,.060],rim:[D,.026]});
  flank(()=>{const look=looks();
   const plot={sheet:[[[1425,445],[1404,385],[1384,325],[1322,276],[1240,248],[1180,245],[1130,246],[1090,234],[1050,221],[1005,213],[960,212],[920,215],[880,222],[840,234],[812,262],[826,300],[790,330],[840,345],[880,372],[860,395],[840,445]]],
    tongues:[[24,850,246,690,211,620,207,540,220,450,198,380,183,300,183,220,199,95,206],[20,830,302,750,285,680,270,620,268,550,272,480,262,410,272],[18,860,326,760,302,690,304,640,300,580,291,520,292,450,304],[20,800,324,700,332,620,344,540,342,450,346],[18,980,386,880,380,800,376,740,362,680,362,600,376,520,374,450,379],[14,860,410,740,409,680,414,600,406,540,398,460,404],[11,300,288,240,294,170,295,110,291,45,279],[10,280,346,205,342,150,331,100,332,45,340],[10,430,222,300,236,250,244,200,235,150,235,95,246]]};
   blaze(t,side,plot,{...look,edge:[O,.044]});
   blaze(t,side,{...plot,drops:[[27,1094,300,1040,300,980,310,900,323],[21,944,258,890,254,830,262,760,278,690,282],[16,650,240,600,240,550,250,490,264,430,270],[16,360,214,320,208,260,212,200,222,95,240],[14,606,320,560,315,520,322,455,342],[17,894,350,840,346,780,352,700,366,620,370],[13,738,386,700,384,640,389,560,397,470,400],[19,1056,401,1000,397,940,404,880,413,780,420]]},look);
   fill(K,[1.26,.955],[3.66,.955],[3.66,1.60],[1.26,1.60]);});
  plan(()=>{const look=looks();fill(K,[1.300,-1],[3.625,-1],[3.625,1],[1.300,1]);
   for(const s of [1,-1])blaze(t,(x,y)=>[x,s*y],{sheet:[[[.05,.30],[.05,.90],[.36,.86],[.46,.76],[.40,.62],[.50,.50],[.34,.40]]],tongues:[[.060,.34,.80,.62,.84,.90,.78,1.20,.80],[.050,.40,.60,.66,.62,.92,.56,1.18,.60],[.050,.30,.40,.58,.42,.86,.36,1.12,.40]],drops:[[.050,.26,.70,.44,.70,.68,.73,.98,.69],[.046,.24,.50,.42,.50,.66,.52,.96,.48]]},look);
   crest(t,4.05,0,.50,{fire:['#17181a','#8fb4c0'],plate:'#f3efe0',ribbon:'#2a4a9a',check:false,rows:[['16th',.270,.170,'#f3efe0','#17181a'],['ANNUAL',.030,.082,'#f3efe0'],['CONVENTION',-.120,.070,'#17181a'],['2002',-.230,.080,'#17181a']]});});}),
 // White below the crease and on the two panels of the bed cover, a red bird on the door, an invented oil on the bed.
 apache58:[['#f2efe8','#a80c10','#1c3c9c'],['#f2efe8','#1c6c94','#123048'],['#f0ead4','#3c8468','#1c3c30']].map(([W,B,K])=>({fill,top,both,word,sides,tail})=>{const S=d=>d-2.228;
  both(()=>{fill(W,[S(-.12),.10],[S(-.12),.800],[S(4.84),.800],[S(4.84),.10]);
   const p=(x,y)=>[S(1.905+x*1.22),.575+y*1.22];
   fill(B,...run([p(-.330,.020),p(-.200,.055),p(-.110,.020),p(-.020,.030)]),...run([p(-.020,.030),p(-.110,.130),p(-.190,.180),p(-.300,.205)]),...run([p(-.300,.205),p(-.130,.215),p(.010,.170),p(.085,.052)]),...run([p(.085,.052),p(.140,.092),p(.200,.096),p(.232,.060)]),p(.300,.040),p(.232,.026),...run([p(.232,.026),p(.200,-.050),p(.110,-.090),p(.010,-.070)]),...run([p(.010,-.070),p(-.110,-.040),p(-.200,-.030),p(-.330,-.080)]),p(-.250,-.018));
   fill(W,...run([p(.030,.045),p(-.010,.105),p(-.080,.145),p(-.190,.170)]),...run([p(-.190,.170),p(-.090,.128),p(-.030,.090),p(.006,.038)]));
   word('Larkoil',S(2.905),.590,.140,K,{squash:.9});word('ROAD SERVICE',S(2.905),.470,.054,'#1a1a1c',{squash:.94});});
  top(()=>sides(s=>fill(W,[S(2.640),s*.206],[S(4.554),s*.206],[S(4.554),s*.864],[S(2.640),s*.864])));
  tail(()=>{fill(W,[-1.1,.10],[-1.1,.800],[1.1,.800],[1.1,.10]);word('ROADSIDE',0,.692,.130,'#1a1a1c',{});});}),
 // 1: a big pale number leaning on the flank with invented small plates under it. 2: a flower of long petals round the lamp of the side window.
 hypermite:[t=>{
  // two tall numerals in ice blue, three small names and a plate stacked under them
  const {flank,cut,trace,curve,frame,disc}=lay(t,.9425),W='#a9d2f0',K='#0b0b10',R='#c42a38',q=(d,y)=>[.240+(d-.245)*.92,y+(d-.56)*.16];
  flank(()=>{
   frame([q(.245,1.055),q(.330,1.215),q(.465,1.215),q(.465,.665),q(.330,.665),q(.330,1.045)],[{line:'#3c78c0',w:.012},{fill:W}]);
   trace(curve([[.505,.700],[.500,.940],[.505,1.180],[.550,1.215],[.690,1.215],[.835,1.215],[.880,1.180],[.885,.940],[.880,.700],[.835,.665],[.690,.665],[.550,.665]].map(p=>q(...p)),true),{line:'#3c78c0',w:.012});
   trace(curve([[.505,.700],[.500,.940],[.505,1.180],[.550,1.215],[.690,1.215],[.835,1.215],[.880,1.180],[.885,.940],[.880,.700],[.835,.665],[.690,.665],[.550,.665]].map(p=>q(...p)),true),{fill:W});
   trace(curve([[.625,.800],[.622,.940],[.625,1.050],[.645,1.075],[.690,1.078],[.740,1.075],[.760,1.050],[.763,.940],[.760,.800],[.740,.775],[.690,.772],[.645,.775]].map(p=>q(...p)),true),{fill:K,line:R,w:.008});
   cut('YEARS',...q(.692,1.142),.062,'#2f68b8',null,0,{turn:-.155});cut('MITE',...q(.400,.700),.028,'#2f68b8',null,0,{turn:-.155});
   frame([[.470,.592],[.530,.647],[.840,.690],[.810,.630]],[{fill:'#e6e8ee'}]);cut('SPEED',.670,.640,.052,R,null,0,{slant:1,turn:-.13});
   c0(.735,.535);cut('OIL',.735,.535,.058,'#e8f2fa',null,0);cut('RACING',.725,.415,.058,R,null,0,{slant:1,squash:.9});
   frame([[.590,.275],[.850,.290],[.850,.375],[.590,.360]],[{fill:W}]);cut('NO 10',.720,.325,.050,R,null,0);});
  function c0(d,y){const o=(a,b)=>Array.from({length:12},(_,i)=>[d+a*Math.cos(i*Math.PI/6),y+b*Math.sin(i*Math.PI/6)]);trace(curve(o(.120,.058),true),{fill:'#8cc4ec'});trace(curve(o(.108,.047),true),{fill:'#2458a0'});}
 },
 t=>{
  // half a daisy that hangs from under the side window, its petals drops; two broad petals of a second one rising from the foot
  const {flank,plan,trace,curve}=lay(t,.9425),M='#a4ecd4',G='#1f9c5c',Y='#f0924a',drop=(c,a,l,w,col=M)=>{const p=(u,v)=>[c[0]+Math.cos(a)*l*u-Math.sin(a)*w*v,c[1]+Math.sin(a)*l*u+Math.cos(a)*w*v],o=curve([p(.16,0),p(.42,.34),p(.72,.92),p(.90,.80),p(1,0),p(.90,-.80),p(.72,-.92),p(.42,-.34)],true);trace(o,{line:G,w:.034});trace(o,{fill:col});};
  flank(()=>{const c=[.520,1.440];for(const [a,l,w] of [[-.20,.46,.046],[-.62,.52,.062],[-1.04,.62,.078],[-1.50,.72,.090],[-1.98,.66,.078],[-2.42,.46,.058]])drop(c,a,l,w);
   const b=[.700,.180];drop([.560,.060],1.36,.640,.130);drop([.740,-.060],1.62,.600,.150,Y);trace(curve([[.430,.150],[.470,.330],[.580,.400],[.640,.260],[.640,.140]],true),{fill:Y,line:G,w:.016});});
 }],
 // Curled licks in gold over a darker shade from the front wing along the doors, a pinstriped plume on the bonnet, a wreath of flame on the boot.
 swoop:[['#d3bd84','#2a3f9c','#e9e4d4','17th'],['#b8c4d8','#3c1070','#f0f0f0','SWOOP'],['#f0d0a0','#3a0c08','#f4e6c8','SWOOP']].map(([L,F,T,name],n)=>o=>{const t=studio(o,{front:.450,wb:3.100,half:2.52,y:.62}),{flank,plan,trace,curve,blend}=t,side=(x,y)=>[.45+(1315-x)/291,1.035-(y-205)/280],lid=(x,y)=>[.03+(1470-x)/302,(y-300)/312];
  // a knot of flame with round curls in it, gold on every edge
  flank(()=>blaze(t,side,{sheet:[soft([[1010,268],[1020,330],[955,345],[915,385],[880,402],[810,398],[792,372],[806,350],[850,338],[880,316],[830,322],[772,312],[780,290],[800,262],[850,240],[910,238],[960,262]])],
    tongues:[[13,1010,300,1080,268,1140,248,1210,246],[14,850,250,800,254,740,264,690,260,650,248,612,228],[8,720,258,690,242,655,232,630,214,590,220,545,232],[17,810,306,755,310,700,293,655,284,630,290,605,304],[9,790,322,720,312,680,316,630,330,585,327],[17,830,388,770,384,710,370,660,361,600,372],[8,850,346,800,341,750,343,690,346],[9,1000,274,960,258,925,232,885,222],[10,900,388,950,356,1000,346]],
    drops:[[36,858,274,838,300,800,320,750,326],[20,775,281,735,274,690,276,640,268],[15,905,334,870,330,830,346,770,350],[20,862,378,838,392,790,402],[12,792,364,750,358,700,352,640,350],[13,1016,276,985,274,945,258,905,238],[9,935,300,960,318,1010,322],[10,918,364,950,346,990,340]]},{fire:blend(.9,.8,2.6,.8,'#8d86b8',F,F,'#141432'),hole:'paint',edge:[L,.018],halo:['#0e0c22',.040],rim:[L,.018]}));
  plan(()=>{
   // the scroll on the bonnet: every line gold beside its own in blue
   const lines=[[[1430,300],[1330,297],[1230,304],[1130,294],[1056,300]],[[1400,304],[1330,318],[1240,302],[1190,280],[1130,284],[1060,316]],[[1146,212],[1200,202],[1270,210],[1348,236]],[[1146,212],[1160,232],[1162,244],[1186,236],[1206,228],[1228,232],[1244,222],[1242,246],[1262,260],[1290,264],[1348,280],[1400,284]],[[1240,222],[1275,214],[1310,226]],[[1112,234],[1124,262],[1132,284],[1108,290]],[[1330,240],[1322,262],[1300,286],[1240,276],[1186,262],[1150,274]],[[1210,250],[1250,282],[1290,298]],[[1180,262],[1220,300],[1260,320]],[[1130,268],[1180,288],[1230,270],[1270,252]]];
   for(const [w,c,e] of [[.013,F,.010],[.0075,L,0]])for(const s of [1,-1])for(const l of lines)trace(curve(l.map(([x,y])=>{const [d,q]=lid(x,y);return [d+e,s*q];})),{line:c,w});
   crest(t,3.900,0,.74,{fire:[F,L],plate:'#efeae0',line:'#15131c',ribbon:'#15131c',check:false,rows:n?[[name,.030,.100,T]]:[['17th ANNUAL',.300,.070,'#efeae0','#15131c'],['ANNIVERSARY',.030,.082,'#efeae0'],['35',-.200,.200,'#b04a78','#3a2a50'],['1968-2003',-.460,.056,'#efeae0','#15131c']]});});}),
 // Thin blue and yellow flames over the bonnet and the edges of the open roof, a sun with a number; an invented desert race on the doors.
 bajabug:[['#16205c','#f0c414','#16205c'],['#0a3c50','#f0ece0','#f0ece0']].map(([L,Y,T])=>t=>{
  const {flank,plan,fill,line,trace,curve,cut,blend,c}=lay(t,1.718),sun=.445,R=.215,
  // a tongue of fire in line, its root coloured: points down one edge to the tip and back up the other
  tongue=(s,root,tip,a,b)=>{const p=curve([...a,tip,...b].map(([d,x])=>[d,s*x]));trace(p,{fill:blend(root,0,root+(tip[0]-root)*.55,0,Y,Y,[1,Y+'00'])});trace(p,{line:L,w:.0140});};
  plan(()=>{for(const s of [1,-1]){
    // round the sun on the bonnet
    tongue(s,.60,[1.000,.105],[[.640,.010],[.700,.035],[.780,.040],[.870,.060]],[[.880,.115],[.790,.105],[.720,.110],[.620,.150]]);
    tongue(s,.58,[.930,.215],[[.620,.120],[.690,.150],[.760,.145],[.840,.170]],[[.830,.225],[.750,.205],[.680,.225],[.560,.225]]);
    tongue(s,.40,[1.040,.300],[[.420,.225],[.560,.262],[.700,.250],[.820,.238],[.920,.262]],[[.900,.312],[.790,.292],[.680,.318],[.540,.322],[.380,.268]]);
    tongue(s,.32,[.960,.385],[[.300,.240],[.440,.318],[.600,.348],[.760,.332]],[[.780,.372],[.600,.392],[.430,.365],[.280,.290]]);
    // along the rails of the roof, from the screen back over the scoop
    tongue(s,1.42,[2.420,.470],[[1.420,.430],[1.560,.480],[1.720,.440],[1.900,.452],[2.060,.482],[2.240,.462]],[[2.260,.500],[2.060,.522],[1.880,.498],[1.720,.500],[1.560,.545],[1.410,.500]]);
    tongue(s,1.90,[2.620,.420],[[1.860,.462],[2.040,.452],[2.200,.418],[2.400,.440]],[[2.420,.468],[2.220,.452],[2.060,.482],[1.880,.490]]);
    // across the brow, ahead of the open roof
    tongue(s,1.38,[1.660,.240],[[1.375,.120],[1.455,.140],[1.510,.190],[1.580,.200]],[[1.560,.262],[1.480,.245],[1.440,.300],[1.375,.330]]);
    tongue(s,1.38,[1.640,.385],[[1.375,.300],[1.460,.310],[1.500,.345],[1.570,.350]],[[1.560,.408],[1.480,.400],[1.440,.440],[1.375,.450]]);
    fill(Y,[1.372,0],[1.372,s*.460],[1.402,s*.450],[1.410,0]);line(L,.008,[1.372,0],[1.372,s*.470]);}
   const oval=(col,d,q)=>fill(col,...Array.from({length:44},(_,i)=>[d+q*Math.cos(i*Math.PI/22),q*Math.sin(i*Math.PI/22)]));
   oval(L,1.500,.098);oval('#e8ecf4',1.500,.080);oval(L,1.500,.068);cut('17',1.500,0,.058,'#e8ecf4',null,0,{turn:-Math.PI/2});
   oval('#14141a',sun,R+.013);oval(Y,sun,R);cut('35',sun,0,.215,'#14141a',null,0,{slant:1,turn:-Math.PI/2,squash:.92});});
  flank(()=>{const F='Georgia, "Times New Roman", serif',star=(d,y,r)=>fill(Y==='#f0ece0'?'#e8b41c':Y,...Array.from({length:10},(_,i)=>{const a=-Math.PI/2+.25+i*Math.PI/5,q=i%2?r*.46:r;return [d+q*Math.cos(a),y+q*Math.sin(a)];}));
   // the charity's board: a word with a star, a second line, a box at its end; the words are the garage's own
   star(1.500,1.060,.098);cut('Charity',1.850,1.050,.135,T,null,0,{font:'500',face:F});cut('Childrens Benefit Run',1.660,.915,.060,T,null,0,{font:'500',face:F});line(T,.007,[2.200,.868],[1.130,.868]);
   fill(T,[1.130,.855],[1.450,.855],[1.450,.720],[1.130,.720]);cut('2003',1.290,.788,.078,T==='#f0ece0'?L:'#f4f4ee',null,0,{font:'700'});});}),
 // An invented mark on the brow of the roof: rings like the grain of a log, in gold on black.
 woody40:[o=>{const t=studio(o,{front:.620,wb:2.845,half:2.42,y:.62}),{plan,trace,curve,cut}=t,K='#1a0d07',G='#c79a4c',R='#8c3a1c',O='#1a0d07';
  // the brown rosette in gold lines that shows ahead of the boards, with the name of the show (its small print cannot be read in the photographs)
  plan(()=>{const x=1.930,ring=(a,b,k,q=.10)=>curve(Array.from({length:28},(_,i)=>{const w=i*Math.PI/14,r=1+q*Math.sin(w*5+k)+q*.5*Math.sin(w*9+k*2);return [x+a*r*Math.cos(w),b*r*Math.sin(w)];}),true);
   blaze(t,(u,v)=>[u,v],{tongues:[1,-1].flatMap(s=>[[.050,x+.02,s*.26,x-.06,s*.36,x+.03,s*.43],[.050,x+.08,s*.20,x+.17,s*.27,x+.16,s*.37],[.045,x-.08,s*.16,x-.16,s*.24,x-.13,s*.33]])},{fire:O,edge:[G,.016]});
   trace(ring(.175,.300,0,.05),{line:G,w:.030});trace(ring(.175,.300,0,.05),{fill:K});for(const [a,b,k,c] of [[.150,.262,.6,R],[.122,.214,1.3,G]])trace(ring(a,b,k),{line:c,w:.010});
   cut('3rd',x-.050,0,.090,'#e7cf96',null,0,{turn:Math.PI/2});cut('NATIONALS',x+.055,0,.046,G,null,0,{turn:Math.PI/2});});}],
 // Tone on tone: licks along both wings, an invented name on the pressed panel, small squares down the sides of the roof.
 panel56:[['#2a4ccc','#071056'],['#d8483c','#4c0408'],['#8c3c18','#f4e6b8']].map(([L,K])=>({fill,top,both,word,sides})=>{const S=d=>d-2.257;
  const lick=(d,y,l,h,k=1)=>fill(L,...run([[S(d),y+h],[S(d+l*.34*k),y+h*.95],[S(d+l*.70*k),y+h*.52],[S(d+l*k),y+h*.62]]),...run([[S(d+l*k),y+h*.62],[S(d+l*.62*k),y+h*.20],[S(d+l*.30*k),y+h*.22],[S(d),y]]));
  both(()=>{for(const [d,y,l,h] of [[.03,.780,.52,.130],[.03,.660,.62,.110],[.03,.560,.44,.090],[.03,.460,.34,.080]])lick(d,y,l,h);
   fill(L,[S(4.76),.46],[S(4.76),.86],[S(4.46),.86],[S(4.46),.70]);for(const [d,y,l,h] of [[4.50,.780,.90,.080],[4.50,.700,.62,.080],[4.50,.620,.30,.070]])lick(d,y,l,h,-1);
   fill(L,...run([[S(2.66),1.470],[S(2.90),1.586],[S(3.40),1.622],[S(3.96),1.560]]),...run([[S(3.96),1.560],[S(3.40),1.400],[S(2.94),1.352],[S(2.66),1.470]]));word('NIGHT MILL',S(3.290),1.488,.128,K,{slant:.2});});
  top(()=>sides(s=>{for(let i=0;i<24;i++)for(let j=0;j<3;j++)if((i+j)%2)fill(L,[S(1.98+i*.088),s*(.400+j*.066)],[S(2.068+i*.088),s*(.400+j*.066)],[S(2.068+i*.088),s*(.466+j*.066)],[S(1.98+i*.088),s*(.466+j*.066)]);}));}).concat((({both,top,fill,line,disc,word,sides})=>{const S=d=>d-2.257,q=l=>l.map((v,i)=>i%2?v:S(v));const K='#160a1c',O='#f06a10',P='#5a1c88',N='#a8d828';
  // the charity car of 2005 for a Halloween party: a moon, bats, grinning gourds and a hill, all drawn for this game
  const bat=(d,y,w,F=S)=>fill(K,[F(d),y+w*.10],[F(d+w*.12),y+w*.24],[F(d+w*.18),y+w*.10],[F(d+w*.55),y+w*.34],[F(d+w),y+w*.05],[F(d+w*.72),y+w*.08],[F(d+w*.58),y-w*.12],[F(d+w*.36),y-w*.02],[F(d),y-w*.30],[F(d-w*.36),y-w*.02],[F(d-w*.58),y-w*.12],[F(d-w*.72),y+w*.08],[F(d-w),y+w*.05],[F(d-w*.55),y+w*.34],[F(d-w*.18),y+w*.10],[F(d-w*.12),y+w*.24]);
  const gourd=(d,y,r)=>{disc(O,S(d-r*.45),y,r*.72);disc(O,S(d+r*.45),y,r*.72);disc('#f88a28',S(d),y,r*.78);fill('#2c5a14',[S(d-r*.10),y+r*.7],[S(d+r*.12),y+r*.7],[S(d+r*.22),y+r*1.08],[S(d),y+r*1.02]);for(const k of [-1,1])fill(K,[S(d+k*r*.62),y+r*.12],[S(d+k*r*.16),y+r*.12],[S(d+k*r*.40),y+r*.46]);fill(K,[S(d-r*.76),y-r*.10],[S(d-r*.36),y-r*.24],[S(d-r*.20),y-r*.12],[S(d),y-r*.28],[S(d+r*.20),y-r*.12],[S(d+r*.36),y-r*.24],[S(d+r*.76),y-r*.10],[S(d+r*.40),y-r*.52],[S(d+r*.14),y-r*.36],[S(d),y-r*.56],[S(d-r*.14),y-r*.36],[S(d-r*.40),y-r*.52]);};
  both(()=>{fill(P,...[[2.56,1.32],[4.30,1.32],[4.24,1.80],[2.58,1.80]].map(q));disc('#f6e8a8',S(3.86),1.520,.150);bat(3.84,1.505,.150);bat(3.06,1.655,.085);bat(3.42,1.640,.060);word('MIDNIGHT RUN',S(3.17),1.440,.110,N,.80);
   fill(K,...[[1.98,.30],[2.02,.440],[2.12,.640,2.40,.780,2.70,.800],[3.10,.860,3.50,.980,3.96,.900],[4.20,.860,4.36,.900,4.60,.980],[4.60,.30]].map(q));gourd(2.36,.700,.130);gourd(2.78,.610,.100);for(const [d,y,w] of [[2.70,1.060,.120],[3.30,1.150,.090],[3.80,1.080,.110]])bat(d,y,w);
   for(const [d,h] of [[.10,.16],[.30,.22],[.52,.13],[.74,.18]])fill(N,...[[d-.12,1.02],[d+.14,1.02],[d+.06,1.02-h*.5],[d+.03,1.02-h],[d-.02,1.02-h*.5]].map(q));});
  top(()=>{for(const [d,x,w] of [[2.20,.10,.20],[2.90,-.24,.15],[3.40,.26,.17],[3.96,-.10,.21]])bat(d,x,w);});})),
 // A black panel under the slats of the bonnet, a small callout on the wing; or with a stripe that follows the hip as well.
 charger71:[['#e8601c',0],['#141416','#b01c14']].map(([O,B])=>({fill,top,both,word})=>{const S=d=>d-2.4705,K='#101113';
  top(()=>{fill(K,[S(.520),-.232],[S(1.260),-.262],[S(1.260),.262],[S(.520),.232]);for(const s of [-1,1])word('440 MAGNA',S(1.080),s*.305,.034,O);});
  both(()=>{word('C/T',S(1.440),.742,.052,O,{slant:.3});
   if(B)fill(B,...run([[S(1.62),.862],[S(2.20),.856],[S(2.60),.868],[S(3.00),.902],[S(3.40),.944],[S(3.80),.958],[S(4.10),.942],[S(4.50),.900],[S(5.10),.832]]),...run([[S(5.10),.772],[S(4.50),.832],[S(4.10),.872],[S(3.80),.886],[S(3.40),.870],[S(3.00),.828],[S(2.60),.796],[S(2.20),.786],[S(1.62),.846]]));});}),
 // Wings, boards, the spare's cover, the roof and the blind quarter in the lighter colour, an invented line of script on the quarter.
 packard:[['#3a78b0','#0a1030'],['#e4d4a8','#5c0c18'],['#a8b0b8','#101216']].map(([L,K])=>({fill,word,disc,line,both,top,tail,sides})=>{const S=d=>d-2.725,V=(l,o)=>l.map(([d,y])=>[S(d),y+o]);
  both(()=>{fill(L,[S(.10),0],[S(.10),.50],...V([[.205,.50],[.25,.65],[.30,.74],[.35,.80],[.42,.865],[.51,.92],[.60,.962],[.71,.985],[.91,.985],[1.01,.965],[1.11,.935],[1.33,.848],[1.56,.735],[1.75,.635],[1.90,.565],[2.09,.50],[2.32,.45]],.014),[S(2.48),.442],[S(4.00),.442],[S(4.00),0]);
   disc(L,S(1.830),.800,.350);
   fill(L,[S(3.90),0],[S(3.925),.436],...V([[3.947,.436],[4.004,.56],[4.05,.64],[4.11,.72],[4.19,.80],[4.273,.86],[4.37,.915],[4.484,.95],[4.57,.967],[4.653,.968],[4.72,.957],[4.793,.93],[4.87,.885],[4.933,.83],[5.045,.69],[5.136,.545],[5.185,.44]],.014),[S(5.24),0]);
   fill(L,[S(4.130),1.235],[S(5.10),1.235],[S(5.10),1.95],[S(2.30),1.95],[S(2.30),1.646],[S(4.130),1.646]);
   word('Regent Club',S(4.460),1.345,.068,K,{slant:.30});line(K,.006,[S(4.68),1.300],[S(4.24),1.300]);});
  top(()=>{fill(L,[S(.05),-.95],[S(.690),-.95],[S(.690),.95],[S(.05),.95]);fill(L,[S(2.470),-.66],[S(5.00),-.66],[S(5.00),.66],[S(2.470),.66]);
   sides(s=>fill(L,[S(.680),s*.250],[S(1.20),s*.350],[S(1.80),s*.477],[S(2.16),s*.575],[S(2.36),s*.640],[S(2.465),s*.660],[S(2.472),s*.560],[S(3.60),s*.560],[S(3.70),s*.690],[S(5.30),s*.640],[S(5.30),s*.95],[S(.680),s*.95]));});
  tail(()=>{fill(L,[-.90,1.235],[.90,1.235],[.90,1.95],[-.90,1.95]);sides(s=>fill(L,[s*.618,0],[s*1.0,0],[s*1.0,1.02],[s*.618,1.02]));});}).concat((({both,top,line})=>{const S=d=>d-2.725,q=l=>l.map((v,i)=>i%2?v:S(v));const G='#c89a38',V='#dfe4ea';
  // the dinner car of 2008: thin lines of gold and silver along the lid, the doors, the roof and the wings
  both(()=>{for(const [c,o] of [[G,0],[V,-.022]]){line(c,.007,...[[.62,1.205+o],[2.20,1.225+o],[4.70,1.235+o]].map(q));line(c,.007,...[[2.56,.560-o],[4.02,.560-o],[4.02,1.130+o],[2.56,1.130+o],[2.56,.560-o]].map(q));line(c,.006,...[[2.56,1.640+o],[4.60,1.640+o],[4.92,1.560+o]].map(q));}
   for(const [c,o] of [[G,.050],[V,.072]])line(c,.007,...[[.24,.500],[.34,.730],[.56,.900],[.82,.945],[1.10,.900],[1.50,.720],[1.90,.530],[2.30,.440]].map(([d,y])=>q([d,y-o+.02])));});
  top(()=>{for(const k of [-1,1])for(const [c,o] of [[G,0],[V,.020]]){line(c,.006,[S(.62),k*(.090+o)],[S(2.20),k*(.300+o)]);line(c,.006,[S(2.60),k*(.520-o)],[S(4.60),k*(.520-o)]);}});})),
 // 1: three warm bands right round the flank under big outlined words of its own; 2: the same in cream and brown.
 bajavan:(()=>{const S=d=>d-2.375,van=(A,B,D,W,E,K)=>({both,fill,line,word})=>both(()=>{
   fill(A,[S(-.1),1.290],[S(4.9),1.290],[S(4.9),1.352],[S(-.1),1.352]);fill(B,[S(-.1),1.224],[S(4.9),1.224],[S(4.9),1.292],[S(-.1),1.292]);fill(D,[S(-.1),1.096],[S(4.9),1.096],[S(4.9),1.226],[S(-.1),1.226]);
   for(const [u,v] of [[1,1],[1,-1],[-1,1],[-1,-1],[1.4,0],[-1.4,0],[0,1.4],[0,-1.4]])word('WILD DUNES',S(3.35)+u*.011,1.580+v*.011,.268,E,{slant:.18});word('WILD DUNES',S(3.35),1.580,.268,W,{slant:.18});
   word('Tall tyres for the long way home',S(1.66),1.452,.042,K);
   const c=S(3.36),y=1.980;fill(A,[c-.32,y],[c-.12,y+.085,c+.10,y+.070,c+.34,y+.020],[c+.14,y-.080,c-.10,y-.085,c-.32,y]);word('SAND PILOT',c,y+.004,.070,K);
   fill(D,[S(3.80),y+.02],[S(3.70),y+.10,S(3.60),y+.09,c+.10,y+.090],[S(3.60),y+.05,S(3.70),y+.02,S(3.80),y+.02]);});
  return [van('#e0401c','#f08a1c','#f8e018','#f8d818','#d8401c','#f4f2ec'),van('#6c2c0c','#a8541c','#f0dcae','#f4e8cc','#4c1c08','#f8f4ea')];})(),
 // 1 to 3: rows of short curling licks in a paler shade of the paint, each with a fine tail, from the cowl over the door to the hind wing.
 coupe40:(()=>{const S=d=>d-2.1375,
  // one lick: a hooked head at (d,y) whose two horns run back to fine points
  lick=(d,y,k)=>{const X=u=>S(d+u*k),Y=v=>y+v*k;return [[X(0),Y(0)],[X(.02),Y(.12),X(.12),Y(.19),X(.26),Y(.17)],[X(.46),Y(.14),X(.62),Y(.20),X(.98),Y(.25)],[X(.72),Y(.11),X(.52),Y(.07),X(.36),Y(.055)],[X(.27),Y(.045),X(.27),Y(-.02),X(.36),Y(-.035)],[X(.58),Y(-.06),X(.84),Y(-.02),X(1.22),Y(.06)],[X(.88),Y(-.11),X(.60),Y(-.17),X(.36),Y(-.155)],[X(.18),Y(-.145),X(.05),Y(-.10),X(0),Y(0)]];};
  const L=[[1.50,.905,.50],[1.54,.715,.50],[1.52,.525,.48],[1.80,.820,.50],[1.86,.625,.50],[1.82,.430,.42],[2.12,.930,.48],[2.18,.735,.50],[2.16,.535,.48],[2.48,.850,.42],[2.52,.650,.36],[2.76,.955,.34],[2.46,.420,.30]];
  const row=(A,E)=>({both,fill,line})=>both(()=>{
   fill(A,[S(1.36),.44],[S(1.345),.97],[S(1.48),.98,S(1.54),.93,S(1.46),.84],[S(1.42),.78,S(1.46),.74,S(1.54),.70],[S(1.46),.68,S(1.42),.60,S(1.48),.55],[S(1.52),.50,S(1.46),.46,S(1.44),.44]);
   for(const q of L)line(E,.010,...lick(...q));for(const q of L)fill(A,...lick(...q));});
  return [row('#9a6ae0','#1c0438'),row('#f0788c','#480410'),row('#8cd4f0','#04283c')];})(),
 // 1 and 2: a front end in another colour that breaks into long outlined licks over the doors, and licks back over the roof from the screen.
 blown34:(()=>{
  // plotted from a photograph taken from above the hind wing: the pixel is first set upright
  const door=(x,y)=>[1.49+(x-575)/348,1.00-(y-440-.365*(x-805))/342],side=(x,y)=>[x,y];
  const fires=(A,O,Y,P,tag)=>o=>{const t=studio(o,{front:.300,wb:2.692,half:1.95,y:.68}),{flank,plan,fill,blend}=t;
   flank(()=>{const F=blend(1.2,.8,2.6,.8,A,A,O),look={fire:F,hole:'paint',edge:[Y,.026],halo:[Y,.024],rim:[Y,.022]};
    fill(A,[.10,.30],[.10,1.13],[1.40,1.13],[1.36,.30]);
    blaze(t,door,{sheet:[[[300,130],[575,270],[640,338],[668,372],[640,392],[600,392],[560,392],[552,418],[556,440],[600,448],[640,470],[600,480],[560,492],[540,520],[520,540],[300,480]]],
     tongues:[[24,545,300,620,342,690,368,740,392,785,424],[24,520,392,620,418,700,448,780,470,870,496,985,540],[17,640,392,700,412,760,438,830,452],[30,530,430,620,470,690,508,790,538,860,556,950,590,1035,606],[12,900,545,950,556,1015,566],[24,560,498,640,528,710,562,790,598,860,630,940,660],[10,840,612,890,616,975,612],[20,510,470,590,528,650,562,715,586]],
     drops:[[8,566,334,600,350,650,386,710,418],[17,560,364,600,388,650,416,730,446,800,470],[13,678,398,730,418,800,444,870,470],[18,596,428,660,446,730,476,800,498,900,520],[21,584,472,640,500,700,534,770,566,850,590],[13,722,480,780,500,850,512,900,522],[15,760,524,810,540,900,560],[13,640,522,690,548,760,590,820,618],[13,718,552,770,576,840,600],[19,978,574,1040,592,1100,600],[19,898,628,960,650,1010,660]]},look);});
   plan(()=>{fill(A,[.05,-.60],[1.42,-.60],[1.42,.60],[.05,.60]);
    for(const s of [1,-1])blaze(t,(x,y)=>side(x,s*y),{sheet:[[[1.40,0],[1.49,0],[1.49,.12],[1.52,.25],[1.62,.30],[1.62,.44],[1.52,.50],[1.40,.52]]],
     tongues:[[.075,1.50,.36,1.66,.375,1.80,.415,1.96,.455],[.068,1.52,.345,1.76,.315,1.94,.330,2.10,.375,2.34,.425],[.022,1.90,.325,2.12,.320,2.36,.355],[.036,1.46,.235,1.54,.165,1.62,.155,1.68,.185],[.026,1.46,.07,1.54,.05,1.60,.075]],
     drops:[[.034,1.79,.372,1.92,.385,2.10,.435],[.028,2.09,.350,2.22,.362,2.38,.395],[.036,1.56,.245,1.68,.235,1.84,.245]]},{fire:A,hole:'paint',edge:[Y,.026],halo:[Y,.022],rim:[Y,.020]});
    if(tag)crest(t,3.02,0,.34,{fire:['#2f5fc8','#f1efe8'],plate:'#f1efe8',ribbon:'#c4221c',rows:[['4th',.270,.150,'#f1efe8','#17205a'],['NATIONALS',.030,.076,'#f1efe8'],['DALLAS',-.120,.080,'#17205a']]});});};
  return [fires('#d2200f','#c03418','#e6c42c','#0c2f9c',1),fires('#d2200f','#c03418','#e6c42c','#0b0c0f',0),fires('#e88a14','#d84010','#3c0c06','#c8c0ac',0)];})(),
 // 1 to 3: a solid panel at the cowl that breaks into long licks along the door and the hind quarter, edged in a darker line.
 window34:[['#6a0a18','#d8962c','#dcc21e','#4a060e',-1],['#0c2478','#8fa4c0','#d4dce8','#0a1440',0],['#0c0d10','#c83c10','#f09a24','#2a0604',0]].map(([P,O,Y,E,badge])=>o=>{const t=studio(o,{front:.400,wb:2.845,half:2.15,y:.62}),{flank,plan,blend}=t,side=(x,y)=>{const d=(1411-x)/336,W=[[2.55,.40],[2.64,.49],[2.74,.632],[2.84,.796],[2.96,.926],[3.12,1.0],[3.5,1.0]],i=W.findIndex(q=>d<q[0]);return [d,Math.max(.478,1.150-(y-190)/348,i<1?0:mixd(W[i-1][1],W[i][1],(d-W[i-1][0])/(W[i][0]-W[i-1][0]))+.045)];}; // (above the wings and the boards)
  // commas of the paint in a sheet of fire that starts at the open side of the bonnet
  flank(()=>blaze(t,side,{sheet:[[[1003,214],[1003,452],[900,440],[820,428],[700,424],[620,410],[556,378],[528,334],[518,298],[560,296],[600,326],[660,344],[760,352],[772,326],[704,318],[686,292],[690,258],[650,248],[552,216],[600,199],[680,203],[760,199],[806,212],[860,232],[900,224]]],
    tongues:[[11,680,210,600,199,530,197,470,204,410,213],[15,680,282,600,236,550,216,500,208,430,216],[15,640,334,570,282,520,256,470,241,400,240,320,254],[14,570,366,530,322,500,292,460,268,400,257,340,260,300,270],[7,900,300,840,300]],
    drops:[[13,933,244,926,222,900,204],[24,772,296,720,312,660,298,610,270,560,236,520,214,450,206],[14,850,290,884,290,890,270,840,257,770,259,716,272,692,266],[21,876,335,820,337,770,346,720,346,670,335,640,318,600,290,560,262,500,236],[17,732,232,704,238,676,240],[17,638,234,610,225,580,214,520,204],[9,852,226,820,219,780,209,730,203],[21,590,336,560,318,535,300,510,280,480,260,440,248],[12,622,357,590,354,560,338],[13,650,364,646,350,640,338],[13,728,364,700,360,672,350],[7,780,384,740,388,700,384,630,374],[15,916,396,890,410,850,420],[11,815,407,780,410,740,418],[10,680,411,640,405,590,392],[11,972,408,940,430]]},
   {fire:blend(1.2,.8,2.6,.8,badge<0?'#e0a236':O,O,Y),hole:'paint',edge:[Y,.018],halo:[Y,.036],rim:[E,.010]}));
  // over the bonnet from the grille, a badge on the roof (the first from what the side view shows of it, the second drawn for this game)
  plan(()=>{for(const s of [1,-1])blaze(t,(x,y)=>[x,s*y],{sheet:[[[.26,0],[.26,.24],[.52,.26],[.62,.19],[.56,.11],[.64,0]]],tongues:[[.040,.52,.055,.74,.05,.96,.09,1.20,.05],[.040,.50,.19,.72,.20,.94,.17,1.24,.24],[.024,.44,.13,.64,.13,.82,.12]],drops:[[.026,.42,.115,.54,.12,.70,.13,.96,.13],[.024,.50,.022,.64,.02,.90,.01],[.022,.48,.225,.62,.24,.86,.27]]},{fire:O,hole:'paint',edge:[Y,.024],halo:[Y,.030],rim:[E,.010]});
   if(badge<0)crest(t,2.18,0,.56,{fire:['#d8641c','#17181a'],plate:'#f0ddb0',ribbon:'#b81c1c',check:false,rows:[['18th',.270,.150,'#f3efe2','#17181a'],['ANNUAL',.030,.082,'#f3efe2'],['IRVINE, CA',-.130,.070,'#17181a'],['2004',-.250,.075,'#b81c1c']]});});}),
 // 1: a small script of its own and two pennants on the wing; 2: that and a pair of dark bands from nose to tail.
 vette63:(()=>{const S=d=>d-2.200,wing=({both,fill,line,word},K)=>both(()=>{word('Ridgeline',S(1.47),.722,.040,K,{slant:.2});for(const s of [1,-1]){line(K,.004,[S(1.47),.752],[S(1.47)+s*.040,.790]);fill(K,[S(1.47)+s*.022,.772],[S(1.47)+s*.040,.792],[S(1.47)+s*.064,.780],[S(1.47)+s*.044,.760]);}});
  return [o=>wing(o,'#eef0f2'),o=>{const K='#14161a';wing(o,K);o.top(()=>{for(const s of [1,-1])o.fill(K,[S(-.05),s*.030],[S(4.5),s*.030],[S(4.5),s*.125],[S(-.05),s*.125]);});}];})().concat((({both,fill,line,disc,word})=>{const S=d=>d-2.2,q=l=>l.map((v,i)=>i%2?v:S(v));const Y='#f0c008',e=[[-.10,.600],[.70,.606],[1.60,.616],[2.10,.620],[2.60,.640,3.00,.670,3.50,.676],[3.90,.680],[4.60,.660]].map(q);
  // the convention racer of 2006: black above, yellow below, red and white between them, a number on the door
  both(()=>{fill(Y,...e,q([4.60,-.10]),q([-.10,-.10]));line('#f2f0ea',.030,...e);line('#c81c18',.018,...e);disc('#0c0c0f',S(2.080),.545,.172);disc('#f4f3ee',S(2.080),.545,.156);word('6',S(2.080),.545,.215,'#0c0c0f');
   fill('#f4f3ee',...[[1.66,.500],[1.86,.500],[1.86,.580],[1.66,.580]].map(q));word('MEET',S(1.76),.540,.052,'#0c0c0f',.17);for(let j=0;j<3;j++)fill('#0c0c0f',...[[1.30,.420+j*.055],[1.52,.420+j*.055],[1.50,.446+j*.055],[1.28,.446+j*.055]].map(q));});})),
 // 1 to 3: one broad band from the nose to the tail with a fine line under it, a badge of its own on each door, words behind.
 charger67:(()=>{const band=(R,K,W,L,Q,edge)=>t=>{const k=studio(t,{front:.880,wb:2.970,half:2.70,y:.62}),{flank,plan,fill,line,trace,curve,cut,disc}=k;
   // chequers over the bonnet and the roof that pale towards their ends
   if(Q)plan(()=>{for(const [a,b,h] of [[.10,1.50,.60],[2.12,3.50,.52]]){const n=9,m=6,u=(b-a)/n,v=2*h/m;for(let i=0;i<n;i++)for(let j=0;j<m;j++){const x=a+i*u,z=-h+j*v,f=Math.min(1,(i+1)/3,(n-i)/3);fill((i+j)%2?Q[0]+(.88*f).toFixed(2)+')':Q[1]+(.55*f).toFixed(2)+')',[x,z],[x+u,z],[x+u,z+v],[x,z+v]);}}});
   flank(()=>{
    // one broad band from end to end, drawn back a little round the wheels
    const U=[[-.06,.812],[.40,.842],[1.00,.872],[1.60,.888],[2.40,.898],[3.20,.900],[3.90,.892],[4.60,.862],[5.25,.836]],D=[[5.25,.520],[4.60,.506],[3.20,.490],[1.60,.492],[-.06,.500]];
    trace((m,l,b)=>{curve(U)(m,l,b);for(const p of D)l(...p);},{fill:R});if(edge)for(const P of [U.map(([d,y])=>[d,y+.014]),D.map(([d,y])=>[d,y-.014])])trace(curve(P),{line:L,w:.010});
    for(const a of [.880,3.850])reveal(k,()=>{disc('#000',a,.304,.420);});
    cut('10 YEARS',4.590,.694,.128,'#26272a',edge?W:'#d6d8da',.013,{slant:1,squash:.98});
    cut('Club',3.720,.985,.050,K,null,0,{slant:1,font:'700',face:'Georgia, serif'});fill(K,[1.34,.672],[1.52,.672],[1.52,.646],[1.34,.646]);
    // the emblem on the door: two chequered flags behind a dark wheel of words, a red cloth across it, a plate below
    const x=2.140,y=.678;for(const s of [1,-1]){trace(curve([[x+s*.10,y+.170],[x+s*.20,y+.150],[x+s*.36,y+.170],[x+s*.33,y-.040],[x+s*.12,y-.030]],true),{fill:K,line:K,w:.020});for(let i=0;i<5;i++)for(let j=0;j<4;j++){const u=.085+i*.050,v=-.030+j*.045+.010*Math.sin(i*1.5);fill((i+j)%2?K:W,...[[u,v],[u+.050,v],[u+.050,v+.045],[u,v+.045]].map(([a,b])=>[x+s*a,y+b]));}}
    disc(K,x,y,.222);disc(R==='#101113'?'#888':'#c01c18',x,y,.206);disc(K,x,y,.194);cut('CHICAGO',x,y+.138,.044,W,null,0,{squash:.95});cut('5TH',x,y+.074,.084,W,'#c01c18',.007);
    const F=[[-.300,.075],[-.180,.030],[-.02,.040],[.160,.020],[.250,-.045],[.225,-.090],[.10,-.050],[-.06,-.045],[-.20,-.052],[-.255,-.020],[-.230,.010]].map(([u,v])=>[x-(t.flipped()?-1:1)*-u,y+v-.015]);
    trace(curve(F,true),{line:K,w:.034});trace(curve(F,true),{line:W,w:.020});trace(curve(F,true),{fill:'#cc1f1a'});cut('LONG LINE',x,y-.012,.062,W,null,0,{slant:1,squash:.98});
    cut('COLLECTORS',x,y-.108,.036,W,null,0);cut('NATIONALS',x,y-.166,.078,W,K,.012,{squash:.98});});};
  return [band('#dc2018','#17181b','#f3f1ec','#8a8e94',['rgba(120,124,130,','rgba(226,228,231,'],false),band('#c01a12','#050506','#e8e6de','#c8a040',null,true),band('#ece6d6','#2a1604','#f4f0e6','#ece6d6',null,true)];})(),
 // 1 to 3: a dark band along the foot of the flank, a number in a disc on each door and on the lid, small words of its own ahead of it.
 vette65:(()=>{const S=d=>d-2.200,race=(K,W,N,no,R)=>({both,top,fill,line,word})=>{
   const disc=(c,y,r)=>{const k=r*.5523,q=[[c-r,y],[c-r,y+k,c-k,y+r,c,y+r],[c+k,y+r,c+r,y+k,c+r,y],[c+r,y-k,c+k,y-r,c,y-r],[c-k,y-r,c-r,y-k,c-r,y]];fill(W,...q);line(K,.014,...q);};
   both(()=>{fill(K,[S(1.24),.440],[S(1.24),.492],[S(2.82),.512],[S(2.90),.440]);line(R,.007,[S(1.24),.506],[S(2.83),.526]);disc(S(2.16),.640,.170);word(no,S(2.16),.640,.215,N);
    word('DRY LAKE',S(1.54),.750,.034,W);fill(W,[S(1.62),.462],[S(1.68),.486],[S(1.78),.486],[S(1.84),.462],[S(1.78),.446],[S(1.68),.446]);word('OCTO',S(1.73),.466,.026,K);fill(R,[S(1.30),.452],[S(1.30),.488],[S(1.52),.490],[S(1.52),.453]);word('SPARK',S(1.41),.471,.026,W);
    word('Club',S(3.24),.800,.060,K,{slant:1});});
   top(()=>{const c=S(.86);disc(c,0,.185);word(no,c,0,.230,N);});};
  return [race('#111315','#eef0ea','#101214','8','#d8e060'),race('#0c1838','#eef0f2','#0c1838','27','#e8a020'),o=>{race('#c8201c','#f0eee6','#101114','65','#f0eee6')(o);}];})(),
 // 1: a black top, a white blaze from the grille that breaks into orange flames with dark edges along the bonnet and the box; 2: the black top only.
 deliv34:(()=>{const S=d=>d-2.045,K='#0b0c0f';
  const cap=({both,top,tail,fill})=>{tail(()=>fill(K,[-.85,1.012],[.85,1.012],[.85,1.80],[-.85,1.80]));both(()=>fill(K,[S(.36),1.012],[S(4.10),1.012],[S(4.10),1.75],[S(.36),1.75]));top(()=>fill(K,[S(.38),-.80],[S(4.10),-.80],[S(4.10),.80],[S(.38),.80]));};
  const side=(x,y)=>[.40+(1345-x)/341,1.012-(y-365)/387];
  // white heat at the nose that turns yellow, then red, in long tongues with a dark line round them; W, Y, O, E: those colours
  const fires=(W,Y,O,E,mark,rows)=>o=>{const t=studio(o,{front:.600,wb:2.840,half:2.20,y:.68}),{flank,fill,trace,curve,cut}=t;
   flank(()=>{const heat=[[1400,398],[1250,402],[1205,440],[1130,470],[1080,462],[1050,482],[1020,470],[985,462],[1005,490],[1055,500],[1052,545],[985,566],[900,562],[850,530],[800,500],[745,478],[738,512],[780,530],[840,560],[832,592],[700,598],[640,585],[570,540],[525,500],[512,530],[560,550],[620,565],[640,600],[560,605],[520,650],[1400,650]],glow=[[1400,425],[1255,430],[1222,462],[1130,486],[1080,500],[1066,555],[960,585],[866,572],[845,604],[660,612],[640,650],[1400,650]];
    blaze(t,side,{sheet:[[[1420,388],[1290,392],[1200,396],[1140,404],[1110,420],[1070,410],[1010,424],[980,442],[900,480],[830,500],[770,450],[728,476],[690,530],[640,556],[600,540],[540,474],[504,490],[480,520],[500,540],[580,560],[610,596],[560,596],[500,650],[1420,650]]],over:[[bezel([...heat,heat[0]],150),Y],[bezel([...glow,glow[0]],80),W]],
     tongues:[[13,1200,403,1130,411,1070,396,1010,386,950,389],[14,1100,440,1050,414,990,406,900,419,860,406,810,396,757,396],[15,1010,446,930,448,860,452,800,436,740,412,690,402,630,403],[16,1010,508,930,506,860,492,800,466,750,440,690,426,620,428,560,402,480,388],[16,750,482,700,454,620,448,570,428,520,404,470,394,404,391],[18,720,534,650,526,600,496,550,462,500,428,440,410,360,406,300,404,238,388],[17,680,580,600,546,550,508,510,470,460,454,390,446,340,438,303,426],[19,540,540,460,522,400,492,340,456,270,435,210,433,130,450],[13,630,608,560,598,510,584,460,566]],
     drops:[[21,1188,428,1130,430,1090,412,1050,400,980,392],[21,1070,462,1040,444,1000,426,930,434,870,430,820,412,760,404],[15,962,475,900,479,850,470,800,449,750,428,700,414,620,410],[20,1014,530,950,540,880,524,820,494,770,464,720,442,640,438,580,420,500,398],[22,694,496,640,490,590,460,540,430,490,408,420,398],[17,790,570,720,569,650,558,600,528,550,490,500,454,440,434,350,422],[23,474,488,430,478,370,456,320,440,250,420],[13,600,582,540,570,480,560,420,540]]},
     {fire:O,hole:'paint',edge:[E,.024],halo:[[Y,.120],[O,.086]],rim:[E,.022]});
    // the panel of the box: a flame-tailed plate drawn for this game and the lines of the show
    const x=3.250;trace(curve([[x+.42,1.352],[x+.26,1.326],[x+.10,1.336],[x-.10,1.336],[x-.32,1.318],[x-.40,1.262],[x-.30,1.246],[x-.10,1.236],[x+.12,1.232],[x+.26,1.226],[x+.36,1.196],[x+.32,1.244],[x+.46,1.246],[x+.36,1.276]],true),{line:'#e9e7df',w:.018,fill:mark});
    cut(rows[0],x-.03,1.284,.058,'#f2f0ea','#3a0c08',.006,{slant:1});cut(rows[1],x,1.164,.036,'#dcdee2');cut(rows[2],x,1.110,.036,'#dcdee2');});};
  return [o=>{cap(o);fires('#eef0ea','#eda628','#c4501e','#2c0e12','#c0281c',['NATIONALS','5th ANNUAL COLLECTORS','CHICAGO, IL  APRIL 2005'])(o);},cap,o=>{cap(o);fires('#f0c020','#ec7018','#b81c10','#3c0808','#b81c14',['FAST FREIGHT','PARTS BY SUNDOWN','OPEN ALL NIGHT'])(o);}];})(),
 // other colours.
 deora2:(()=>{
  // a breaker down the flank, read off photographs of both sides: K its face, W the foam, E its edge, R the word, O the oval, B the banner over the word
  const wave=(K,W,E,R,O,B,F)=>t=>{
   const {flank,plan,fill,line,trace,curve,cut}=lay(t,2.350),both=(pts,f,e,w)=>{const p=curve(pts,true);trace(p,{fill:f,line:e,w});};
   flank(()=>{
    both([[4.060,.735],[3.900,.825],[3.700,.868],[3.480,.866],[3.310,.836],[3.400,.905],[3.300,.965],[3.160,.880],[2.980,.815],[2.700,.785],[2.300,.780],[1.850,.790],[1.640,.850],[1.480,.905],[1.280,.918],[1.060,.875],[.820,.775],[1.020,.815],[1.200,.800],[1.320,.700],[1.360,.500],[1.340,.300],[1.290,.100],[2.300,.085],[3.360,.100],[3.420,.300],[3.480,.520],[3.600,.690],[3.800,.745]],W,E,.017);
    both([[3.560,.812],[3.330,.780],[3.080,.765],[2.700,.752],[2.300,.748],[1.850,.758],[1.620,.815],[1.460,.868],[1.300,.870],[1.180,.835],[1.330,.760],[1.400,.600],[1.410,.420],[1.375,.215],[1.700,.200],[2.300,.195],[2.760,.205],[2.930,.270],[2.880,.360],[2.700,.400],[2.900,.420],[3.080,.500],[2.960,.560],[2.760,.590],[2.980,.610],[3.180,.690],[3.340,.770]],K,E,.010);
    line(E,.008,[3.900,.770],[3.700,.812],[3.500,.815]);line(E,.008,[3.360,.200],[3.300,.330],[3.330,.480],[3.420,.620]);
    // the word, wide and leaning, with its edge; over it a banner that tears into fire behind
    cut('DEORA',2.150,.600,.235,R,E,.011,{slant:1,squash:1.16});
    both([[1.440,.815],[1.500,.860],[1.700,.852],[2.000,.835],[2.260,.838],[2.420,.862],[2.560,.905],[2.480,.835],[2.640,.850],[2.520,.800],[2.400,.785],[2.550,.765],[2.380,.755],[2.100,.768],[1.760,.782],[1.560,.790]],B,K,.008);cut('TEN YEARS',1.900,.812,.050,F,K,.004,{slant:1,squash:1.12});
    const o=1.720,y=.352,q=k=>curve(Array.from({length:20},(_,i)=>{const a=i*Math.PI/10;return [o+.335*k*Math.cos(a)+.03*Math.sin(a),y+.148*k*Math.sin(a)];}),true);trace(q(1),{fill:O,line:E,w:.016});cut('10',o,y-.004,.205,R,null,0,{slant:1,squash:1.05});});
   plan(()=>{
    // a grey panel over the cab with the badge of the show, the name on the black brow
    fill('#a5a3a2',[.985,-.50],[1.500,-.50],[1.500,.50],[.985,.50]);fill(K,[.30,-.56],[.930,-.56],[.985,-.30],[.995,0],[.985,.30],[.930,.56],[.30,.56]);cut('DEORA',.790,0,.110,'#eef0f0',null,0,{slant:1,squash:1.2,turn:-Math.PI/2});
    const C=1.240,ring=(c,a,b,f=0,l=48)=>fill(c,...Array.from({length:l+1},(_,k)=>{const q=(f+k*2/48)*Math.PI;return [C+a*Math.cos(q),b*Math.sin(q)];}));
    ring('#16161a',.205,.330);ring('#d8d6d0',.190,.312);ring('#a3121a',.178,.298);ring('#2a5cb4',.150,.262,.5,24);ring('#d8602a',.150,.262,1.5,24);ring('#16161a',.118,.222);cut('19th',C-.016,0,.120,'#f2f0ea','#a3121a',.008,{turn:-Math.PI/2});cut('ANNUAL',C+.076,0,.042,'#f2f0ea',null,0,{turn:-Math.PI/2});
    for(const s of [1,-1])both([[C-.205,s*.060],[C-.235,s*.160],[C-.205,s*.300],[C-.240,s*.430],[C-.165,s*.360],[C-.120,s*.400],[C-.140,s*.280],[C-.165,s*.160]],'#a3121a','#e8e6e0',.007);cut('IRVINE 2005',C+.166,0,.030,'#16161a',null,0,{turn:-Math.PI/2});});};
  return [wave('#0c0d12','#e4e5e4','#3f86d0','#c8202c','#f0efea','#ee8a1c','#2a5cb4'),wave('#0c0d12','#e2e4e6','#e8901c','#e8b01c','#ecebe6','#e2e4e6','#c8202c'),wave('#b81810','#1a1b1e','#8a8d90','#f0eee8','#101114','#e8e6e0','#101114')];})(),
 // bed in oranges.
 sofine51:(()=>{const S=d=>d-2.655;
  // everything above the wings; the roof keeps the paint
  const tones=G=>({both,top,fill})=>{
   both(()=>{fill(G,[S(.06),.925],[S(.60),.955],[S(1.40),.968],[S(2.00),.945],[S(2.60),.885],[S(3.20),.825],[S(3.33),.812],[S(3.44),.868,S(3.62),.918,S(3.86),.935],[S(4.40),.938],[S(5.00),.900],[S(5.36),.850],[S(5.36),1.60],[S(.06),1.60]);});
   top(()=>{fill(G,[S(-.05),-.60],[S(1.3),-.735],[S(1.9),-.86],[S(3.3),-.96],[S(3.7),-.80],[S(4.2),-.72],[S(5.36),-.640],[S(5.36),.640],[S(4.2),.72],[S(3.7),.80],[S(3.3),.96],[S(1.9),.86],[S(1.3),.735],[S(-.05),.60]);});};
  const roof=P=>({both,top,fill})=>{both(()=>fill(P,[S(1.98),1.44],[S(2.24),1.405],[S(3.10),1.412],[S(3.42),1.370],[S(3.70),1.250],[S(3.90),1.100],[S(3.96),1.070],[S(4.30),1.070],[S(4.40),1.55],[S(1.98),1.55]));top(()=>{fill(P,[S(2.12),-.53],[S(2.16),-.595,S(2.24),-.61,S(2.34),-.61],[S(3.70),-.595],[S(3.84),-.58,S(3.90),-.55,S(3.92),-.47],[S(3.92),.47],[S(3.90),.55,S(3.84),.58,S(3.70),.595],[S(2.34),.61],[S(2.24),.61,S(2.16),.595,S(2.12),.53]);});};
  const side=(x,y)=>[(1420-x)/258,(455-y)/258],same=(x,y)=>[x,y];
  // under the band: a broad patch of fire behind the front wheel, burnt through by drops of the grey; the same over the lid of the bonnet
  const flames=(G,Y,D,M,tag)=>o=>{const t=studio(o,{front:.900,wb:3.280,half:2.76,y:.66}),{flank,plan,fill,cut,trace,curve}=t;
   flank(()=>{fill(G,[1.10,.540],[1.40,.580],[1.90,.548],[2.40,.500],[2.80,.430],[3.16,.340],[3.45,.200],[3.52,.05],[1.10,.05]);
    blaze(t,side,{sheet:[[[1124,322],[1040,322],[985,326],[900,332],[800,346],[700,362],[620,380],[590,392],[600,404],[720,414],[1000,414],[1088,428]]],
     tongues:[[10,660,366,600,372,560,384,520,404],[8,640,404,580,408,530,416]],
     drops:[[10,1058,352,1030,350,1000,338,950,322],[11,1046,386,1010,390,980,400,920,410,860,410],[11,952,350,930,346,900,334],[10,950,385,920,388,880,402,840,410],[13,866,350,830,350,790,360,740,366],[10,858,392,830,396,790,410,740,414],[9,766,364,730,366,690,376,650,380],[10,776,392,750,394,720,408,680,412],[10,660,379,630,381,590,386],[9,694,396,670,398,640,410],[6,1050,424,980,422,900,425,800,424]]},{fire:Y,hole:G,edge:[D,.030],halo:[M,.060],rim:[D,.036]});});
   plan(()=>{const K=D;for(const s of [1,-1]){const at=(x,y)=>[x,s*y];
     blaze(t,at,{sheet:[[[.09,0],[.09,.30],[.14,.50],[.34,.57],[.70,.55],[1.02,.60],[1.16,.52],[1.26,.40],[1.12,.26],[1.24,.12],[1.10,0]]],
      tongues:[[.050,1.00,.09,1.20,.07,1.42,.11],[.050,1.04,.31,1.22,.33,1.44,.28],[.046,.98,.53,1.16,.55,1.36,.51]],
      drops:[[.040,.19,.075,.32,.08,.48,.04,.70,.06],[.042,.17,.235,.30,.22,.46,.25,.66,.22],[.042,.20,.405,.34,.42,.50,.38,.70,.41],[.030,.32,.525,.46,.54,.66,.51],
       [.040,.45,.155,.58,.16,.74,.12,.94,.15],[.042,.47,.325,.60,.31,.76,.34,.96,.30],[.036,.55,.475,.68,.48,.84,.45,1.0,.48],
       [.040,.74,.055,.86,.05,1.02,.08,1.24,.04],[.040,.76,.225,.88,.23,1.04,.20,1.26,.23],[.040,.80,.400,.92,.39,1.08,.42,1.28,.39],[.030,.84,.545,.96,.55,1.12,.52],
       [.034,1.03,.135,1.14,.14,1.28,.11],[.036,1.06,.305,1.16,.30,1.30,.33],[.032,1.08,.470,1.18,.47,1.32,.44]].map(([w,...p])=>[w*100/100,...p])},{fire:Y,hole:G,edge:[K,.026],halo:[M,.066],rim:[K,.040]});}
    // on the boot a dark disc in a ring, a sweep of flame at its front (drawn for this game)
    fill('#17191a',...[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15].map(i=>[4.86+.205*Math.cos(i*Math.PI/8),.235*Math.sin(i*Math.PI/8)]));
    blaze(t,same,{sheet:[soft([[4.60,-.25],[4.55,-.06],[4.60,.05],[4.56,.24],[4.70,.17],[4.78,.19],[4.80,.0],[4.77,-.19],[4.70,-.17]])]},{fire:Y,edge:[D,.018]});
    trace(curve([0,1,2,3,4,5,6,7,8].map(i=>[4.86+.205*Math.cos(-1.45+i*2.9/8),.235*Math.sin(-1.45+i*2.9/8)])),{line:Y,w:.020});
    cut(tag[0],4.68,0,.066,'#17191a',null,0,{turn:-Math.PI/2});cut(tag[1],4.865,0,.082,'#e9e7dc',null,0,{turn:-Math.PI/2});cut(tag[2],4.965,0,.040,Y,null,0,{turn:-Math.PI/2});});};
  return [o=>{tones('#565a5b')(o);roof('#74ad20')(o);flames('#565a5b','#dede2e','#14380e','#4f9a22',['LIMELITE','19th','ANNUAL'])(o);},o=>{tones('#a8abae')(o);roof('#a8abae')(o);},o=>{tones('#33363a')(o);roof('#0c0d10')(o);flames('#33363a','#f0a028','#3a0a06','#c83410',['EMBER','51','HARDTOP'])(o);}];})().concat((({both,top,fill,line,word})=>{const S=d=>d-2.655;const B='#1c4c9c',V='#a8b0ba';
  // the dinner car of 2006: pearl white with long licks of blue edged in silver over the lid, the roof and the flanks
  const lick=(F,d,y,l,h,k)=>[[F(d),y],[F(d+l*.10),y-h*1.2,F(d+l*.45),y-h*.9+k*.3,F(d+l*.60),y+k*.7],[F(d+l*.75),y+k*1.2,F(d+l*.88),y+k*1.1,F(d+l),y+k],[F(d+l*.86),y+k*1.3+h*.3,F(d+l*.70),y+k*1.3+h*.4,F(d+l*.52),y+k+h*.7],[F(d+l*.36),y+h*1.2,F(d+l*.08),y+h*1.2,F(d),y]];
  both(()=>{for(const [d,y,l,h,k] of [[.10,.800,2.30,.050,.070],[.10,.660,1.90,.050,-.050],[1.40,.560,1.60,.040,.060],[2.70,.860,1.90,.045,-.060],[3.00,.700,1.70,.045,.060],[3.50,.520,1.40,.040,.050]]){const f=lick(S,d,y,l,h,k);fill(B,...f);line(V,.014,...f);}word('DINNER 2006',S(2.30),.420,.072,B,.9);});
  top(()=>{for(const s of [-1,1])for(const [d,x,l,h,k] of [[.16,.12,1.50,.046,.060],[.20,.36,1.40,.046,-.050],[2.10,.14,1.50,.044,.080],[2.20,.38,1.20,.036,-.060],[3.90,.18,1.10,.040,.060]]){const f=lick(S,d,x,l,h,k).map(r=>r.map((v,i)=>i%2?v*s:v));fill(B,...f);line(V,.012,...f);}});})),
 // (ground, line, core)
 bugopen:[['#5a0230','#e87ab8','#d2589c'],['#04304c','#80d0f0','#3c9cc8'],['#e4f0e4','#3c7c5c','#6cac8c'],['#6c2802','#ffc070','#e88c3c']].map(([K,Y,M])=>t=>{
  // a net of flames in line: teardrops lying in rows, a band round each, a filled web where three bands meet; read off a photograph of the doors
  const {flank,plan,trace,curve}=lay(t,1.767),q=(x,y)=>[.798+x/926,.180+(.664-y/926)*1.10],drop=(x,y,r,a,b)=>{const L=a-x,p=(u,v,m=0)=>[x+L*u,y+(b-y)*m+r*v];return [p(0,0),p(.05,-.80),p(.17,-1.02),p(.32,-.80),[x+L*.50,y+(b-y)*.35-r*.28],[x+L*.72,b-r*.10],[a,b],[x+L*.70,b+r*.16],[x+L*.48,y+(b-y)*.30+r*.42],p(.30,.86),p(.16,1.04),p(.05,.80)];};
  const D=[[248,205,58,640,215],[385,262,58,640,290],[552,165,46,850,165],[672,245,58,985,255],[873,150,46,1200,128],[1038,220,50,1300,240],[1330,195,58,1600,200],[400,382,48,640,425],[555,360,55,790,356],[868,335,64,1190,328],[322,466,54,610,520],[715,435,54,965,442],[1003,430,50,1215,395]];
  const tails=[[[640,215],[700,235],[760,215]],[[1200,128],[1235,132],[1250,155]],[[1300,240],[1210,228],[1120,275]],[[985,255],[930,240],[870,248]],[[1190,328],[1140,320],[1080,345]],[[1190,455],[1150,435],[1090,480]],[[920,495],[880,465],[800,490]],[[965,442],[910,440],[880,436]]];
  const webs=[[[165,168],[250,176],[262,240],[300,268],[375,232],[388,322],[215,310],[185,240]],[[290,372],[330,348],[402,350],[400,420],[345,416],[296,432]],[[474,150],[552,126],[545,206]],[[620,222],[672,206],[668,288]],[[805,152],[880,102],[868,190]],[[998,200],[1044,180],[1034,242]],[[1284,190],[1334,158],[1326,224]],[[484,338],[552,322],[556,412]],[[792,316],[878,278],[884,398]],[[664,432],[716,404],[740,500]],[[966,408],[1012,380],[1002,456]]];
  flank(()=>{const P=D.map(d=>curve(drop(...d).map(p=>q(...p)),true)),T=tails.map(l=>curve(l.map(p=>q(...p)))),W=webs.map(w=>w.map(p=>q(...p)));
   for(const p of [...P,...T])trace(p,{line:K,w:.026});for(const p of [...P,...T])trace(p,{line:M,w:.014});for(const p of [...P,...T])trace(p,{line:Y,w:.004});
   for(const w of W){const p=(m,l)=>{w.forEach((v,i)=>(i?l:m)(...v));l(...w[0]);};trace(p,{fill:M,line:Y,w:.008});}});
  plan(()=>{for(const s of [1,-1])for(const [d,x,l,r] of [[.30,.075,.44,.024],[.52,.130,.42,.026],[.36,.215,.46,.026],[.62,.275,.40,.026],[.48,.350,.40,.022]]){const p=curve(drop(d,x,r,d+l,x+.012).map(([a,b])=>[a,s*b]),true);trace(p,{line:K,w:.020});trace(p,{line:M,w:.013});trace(p,{line:Y,w:.004});}});
 }),

 // 1: flames in three colours over the roof round a horned mask and a fork, more on the wings, the flank and the prow; 2: a small signature only.
 imp70:[t=>{
  const {flank,plan,cut,fire,frame,trace,curve,disc}=lay(t,2.085),R='#d6301c',K='#120608',hot=(root,licks)=>{for(const [col,w] of [['#cc2c14',.038],['#f8a820',.019],['#fdf0c4',0]]){if(root)trace(curve(root,true),{fill:col,line:col,w:w*1.15+.001});fire(null,licks.map(([q,e])=>[q,e+w]),[{fill:col}]);}};
  // the roof is laid out in steps of about two millimetres from the middle of its front edge: u back, v out
  const at=s=>([u,v])=>[2.035+u*.00207,s*v*.00290],red=(s,...l)=>{for(const p of l)trace(curve(p.map(at(s)),true),{fill:R});},burn=(s,root,licks)=>hot(root&&root.map(at(s)),licks.map(([q,w])=>[q.map(at(s)),w*.66]));
  plan(()=>{for(const s of [-1,1]){
    // a corner of flame at the front, a bar ahead of it
    burn(s,[[52,76],[50,120],[60,158],[74,164],[84,148],[92,124],[108,102],[106,74]],[[[[62,150],[130,150],[200,166],[300,168]],.060],[[[96,128],[128,122],[150,150],[210,146],[282,143]],.075],[[[130,96],[176,98],[210,78],[262,106]],.060]]);
    red(s,[[6,74],[20,76],[20,130],[25,160],[14,164],[6,130]]);
    // a long ribbon that swings out from the tail of the fork
    red(s,[[214,22],[262,38],[292,74],[322,118],[368,152],[420,176],[352,168],[302,140],[272,98],[250,56]]);
    // the fire beside the mask
    burn(s,[[306,24],[322,56],[352,78],[392,96],[442,100],[470,112],[462,136],[430,130],[404,112],[368,104],[336,84],[316,54]],[[[[352,80],[388,66],[420,76],[462,66],[510,90]],.050],[[[440,104],[480,90],[530,112],[610,103]],.060],[[[462,122],[500,122],[540,148],[628,138]],.066],[[[420,124],[460,142],[510,164],[590,164]],.050]]);
    // the burst behind the mask
    burn(s,[[524,-4],[536,26],[552,50],[592,66],[630,78],[650,72],[640,40],[632,-4]],[[[[640,0],[720,0],[780,20],[908,27]],.070],[[[660,40],[710,48],[770,46],[900,66]],.070],[[[660,74],[720,82],[780,72],[890,92]],.074],[[[600,72],[650,96],[720,108],[790,98],[880,112]],.050]]);
    // brackets at the corners behind, a barb inside each
    red(s,[[640,134],[668,130],[652,150],[646,186],[700,194],[800,196],[900,202],[938,186],[922,210],[840,212],[720,206],[636,198],[634,160]]);
    red(s,[[888,104],[842,112],[828,138],[800,176],[836,164],[882,162],[850,146],[856,124]]);
    // half of the fork, half of the mask with its horn, its brow and its beard
    frame([[286,0],[288,14],[262,8],[196,5],[152,8],[146,40],[60,42],[20,50],[34,38],[18,34],[62,30],[122,28],[126,6],[20,14],[34,5],[-4,0]].map(at(s)),[{fill:R}]);
    red(s,[[492,0],[498,18],[506,34],[520,46],[536,62],[522,66],[494,60],[470,50],[446,48],[420,44],[398,32],[384,24],[372,34],[352,30],[332,16],[328,0]]);
    frame([[470,8],[440,30],[446,34],[432,30],[438,20]].map(at(s)),[{fill:K}]);trace(curve([[478,6],[458,24],[448,40]].map(at(s))),{line:K,w:.010});trace(curve([[416,4],[408,12],[414,20]].map(at(s))),{line:K,w:.008});trace(curve([[392,0],[388,12],[374,22]].map(at(s))),{line:K,w:.009});trace(curve([[366,8],[350,8],[338,6]].map(at(s))),{line:K,w:.006});
    // the wings: a red lip round the nose of each, the fire running back off it; two brackets on the lid of the prow
    hot([[.310,.500],[.300,.610],[.330,.720],[.390,.775],[.450,.750],[.520,.670],[.640,.655],[.740,.610],[.690,.575],[.560,.590],[.440,.560],[.390,.490]].map(([d,x])=>[d,s*x]),[[[[.440,.740],[.620,.810],[.800,.760],[1.080,.790]],.080],[[[.680,.640],[.840,.680],[.980,.610],[1.320,.650]],.100],[[[.700,.580],[.860,.510],[1.020,.490],[1.260,.440]],.074],[[[.400,.500],[.560,.440],[.700,.460],[.920,.420]],.060]].map(([q,w])=>[q.map(([d,x])=>[d,s*x]),w*.66]));
    frame([[.460,.270],[.180,.250],[.165,.130],[.205,.130],[.215,.215],[.560,.262],[.400,.285],[.215,.282]].map(([d,x])=>[d,s*x]),[{fill:R}]);
   }
   frame([[528,-8],[632,-8],[632,8],[528,8]].map(at(1)),[{fill:'#fdf0c4'}]);
   // the word, set round the back of the mask
   'DEMON'.split('').forEach((l,i)=>{const a=(i-2)*.50,q=[654-95*(1-Math.cos(a)),(i-2)*48];const [d,x]=at(1)(q);cut(l,d,x,.136,R,K,.013,{turn:Math.PI/2+a*.85,squash:.95});});
   // a round badge on the prow
   fire(null,[-1,1].flatMap(s=>[[[[.500,s*.060],[.600,s*.100],[.660,s*.060],[.760,s*.080]],.050],[[[.460,s*.110],[.560,s*.160],[.620,s*.140],[.700,s*.170]],.040]]),[{line:'#c42a14',w:.018},{fill:'#f6b028'}]);
   disc('#f6b028',.420,0,.140);disc('#a81810',.420,0,.128);disc('#f8f0dc',.420,0,.096);cut('6th',.455,0,.088,'#a81810',null,0,{turn:Math.PI/2});cut('NATIONALS',.383,0,.023,'#17151a',null,0,{turn:Math.PI/2});});
  flank(()=>{hot(null,[[[[1.740,.940],[1.880,.930],[2.060,.880],[2.260,.808],[2.480,.790],[2.720,.850],[3.060,.862]],.060],[[[1.740,.940],[1.920,.945],[2.120,.930],[2.360,.905],[2.640,.930],[3.060,.930]],.044],[[[1.740,.940],[1.830,.890],[1.920,.835],[2.020,.812],[2.160,.822]],.050],[[[2.180,.850],[2.320,.780],[2.480,.730],[2.660,.740],[2.820,.790]],.040]]);});},
   ({both,word})=>both(()=>word('imp',2.840-2.085,.850,.070,'#f1efea',{slant:.3}))],
 // rear pillar, a red line along the foot with small words on it. (stripe, pinstripe, lettering)
 barracudafc:[['#d8dade','#c01c28','#2a0c60'],['#e8e8e4','#e07818','#0a2460'],['#c89838','#8a1c1c','#16100a'],['#101114','#e8e8e0','#1c3404']].map(([A,R,L],q)=>({both,top,fill,line,word})=>{const S=d=>d-2.195,W=q===2?'#e8dcc0':'#eceae4';
  both(()=>{fill(W,[S(1.140),.590],[S(3.060),.625],[S(2.985),.520],[S(3.060),.425],[S(1.260),.390]);line(R,.012,[S(1.140),.590],[S(3.060),.625],[S(2.985),.520],[S(3.060),.425],[S(1.260),.390],[S(1.140),.590]);
   word('PLUM RIOT',S(1.930),.502,.150,L,{slant:1,squash:.92});
   fill('#b81820',[S(2.620),.600],[S(2.72),.625,S(2.90),.615,S(3.02),.600],[S(2.95),.520],[S(2.99),.450],[S(2.86),.430,S(2.72),.430,S(2.62),.455],[S(2.585),.500,S(2.585),.555,S(2.620),.600]);word('FUEL',S(2.79),.522,.095,'#f0e8d8',{slant:1});
   line(R,.014,[S(1.10),.335],[S(3.20),.350]);word('RED LINES',S(2.86),.270,.052,'#e8c020',{slant:1});word('NEO',S(2.34),.268,.052,'#d8dade',{slant:1});word('STICKY RUBBER',S(1.86),.266,.046,'#e8c020',{slant:1});word('MAGS',S(1.34),.264,.052,'#d8dade',{slant:1});
   word('6',S(3.47),1.010,.130,W,{slant:1});word('CLUB',S(4.44),.700,.070,W,{slant:1});word('70',S(.30),.625,.075,W,{slant:1});});
  top(()=>{for(const [a,b] of [[.02,1.80],[2.16,3.22],[3.86,4.86]])for(const s of [1,-1]){const k=a>2&&a<3?.92:1;fill(A,[S(a),s*.055*k],[S(a),s*.375*k],[S(b),s*.375*k],[S(b),s*.055*k]);line(R,.016,[S(a),s*.402*k],[S(b),s*.402*k]);line(R,.009,[S(a),s*.034*k],[S(b),s*.034*k]);}
   for(const s of [1,-1]){const c=S(.92);word('PLUM RIOT',c,s*.545,.120,W,{slant:1});}});
 }),
 // same burst in blues.
 buick50:(()=>{const S=d=>d-2.443;
  // the wood of the house, down to a line that falls over the door and rises again on to the hind wing
  const house=(roof,mark)=>o=>{const {both,top,fill}=o,W='#dcc078';
   both(()=>{fill(W,[S(1.40),.955],[S(2.80),.925],[S(2.92),.945,S(3.00),1.010,S(3.16),1.024],[S(4.92),1.030],[S(4.92),1.60],[S(1.30),1.60]);});
   top(()=>{fill(W,[S(1.86),-.80],[S(4.86),-.80],[S(4.86),.80],[S(1.86),.80]);fill(W,[S(1.40),-.96],[S(4.70),-.96],[S(4.70),-.70],[S(1.52),-.70]);fill(W,[S(1.40),.96],[S(4.70),.96],[S(4.70),.70],[S(1.52),.70]);fill(roof,[S(1.95),-.57],[S(1.98),-.62,S(2.08),-.64,S(2.20),-.64],[S(4.02),-.62],[S(4.14),-.62,S(4.20),-.56,S(4.20),-.50],[S(4.20),.50],[S(4.20),.56,S(4.14),.62,S(4.02),.62],[S(2.20),.64],[S(2.08),.64,S(1.98),.62,S(1.95),.57]);});
   if(mark){const t=studio(o,{front:.900,wb:3.086,half:2.76,y:.66});t.plan(()=>crest(t,2.52,0,.62,{turn:1,fire:['#b8301e','#1a1b1c'],ribbon:mark,rows:[['6th',.275,.150,'#f1efe8','#1a1b1c'],['ANNUAL',.030,.080,'#f4f2ea'],['ATLANTA, GA',-.120,.062,'#1a1b1c'],['NATIONALS',.165,.052,'#1a1b1c','#f1efe8'],['2006',-.345,.060,'#1a1b1c','#f1efe8']]}));}};
  const side=(x,y)=>[(1410-x+.12*Math.max(0,x-1200))/244.7,(450-y)/244.7],lid=(x,y,s)=>[(1412-x)/245,s*((y-222-(x-1095)*.09)/236)];
  // P: the paint, W: the white of the nose, Y: the fire it turns to, E: the thin line between that and the paint
  const burst=(P,W,Y,E)=>o=>{const t=studio(o,{front:.900,wb:3.086,half:2.76,y:.66}),{flank,plan,blend}=t,look={fire:Y,hole:'paint',edge:[E,.016],halo:[Y,.066],rim:[E,.018]};
   flank(()=>{
    // behind the sweep
    blaze(t,side,{sheet:[[[706,308],[640,310],[600,316],[555,316],[532,330],[488,340],[466,352],[500,372],[466,400],[440,425],[570,425],[574,400],[600,376],[650,354],[712,334]]],over:[[[[570,425],[574,400],[600,376],[640,358],[640,340],[600,336],[570,344],[546,360],[534,385],[532,425]],W]],
     tongues:[[13,680,318,620,308,596,297,560,292,530,290],[13,600,330,540,310,500,303,455,309,405,290],[13,570,345,490,340,430,334,405,322,370,318],[11,440,344,380,341,325,338,295,318,250,315,190,322],[13,500,340,430,345,385,352,345,364,290,360],[14,560,392,490,380,462,373,425,378],[13,530,410,440,396,410,384,376,388],[11,480,412,372,394,330,375,290,380,230,384],[9,400,410,310,402,270,391,230,387,180,392],[8,290,398,222,385,195,372,155,376,125,362],[7,240,404,210,397,170,391,125,376]],
     drops:[[13,600,312,560,306,520,296,460,282],[13,530,328,490,316,450,312,410,302],[7,474,333,440,325,395,310],[9,394,331,360,329,330,321,285,312],[13,286,336,250,335,200,336,130,332],[9,371,354,330,350,280,353,190,356],[16,490,366,450,358,410,366,370,378,330,371,280,370,190,370],[9,467,390,440,385,405,377],[8,416,396,390,391,350,380],[9,337,388,310,384,270,386,220,380],[9,207,386,180,384,140,380],[8,271,402,240,398,190,404]]},look);
    // from the nose back over the front wing and the door
    blaze(t,side,{sheet:[[[1500,120],[1392,188],[1360,212],[1290,222],[1180,236],[1140,252],[1120,280],[1020,276],[1010,300],[960,300],[960,340],[930,345],[960,380],[930,392],[900,425],[1500,425]]],over:[[[[1500,120],[1388,190],[1386,240],[1380,284],[1220,288],[1190,304],[1150,308],[1130,340],[1116,372],[1086,392],[1060,425],[1500,425]],W]],
     tongues:[[11,1320,222,1300,206,1262,202,1220,198],[11,1300,232,1240,230,1212,214,1175,212,1130,216],[11,1200,236,1140,222,1095,242,1050,230,1015,226,970,242],[10,1130,300,1080,304,1050,296,1015,280,980,282],[12,1130,332,1070,324,1030,312,1005,304,950,302],[12,1080,336,1000,347,960,333,900,338],[11,1000,322,940,332,915,317,880,311,840,320],[11,1060,386,985,380,960,362,920,364,885,372],[9,940,382,860,376,835,361,785,366],[9,1000,392,915,385,880,379,820,392],[9,1090,404,1000,398,950,391,880,398,810,400],[8,790,396,705,388,690,374,640,374],[7,760,408,690,400,640,404]],
     drops:[[13,1366,223,1330,233,1290,241,1240,240,1200,250,1130,246],[9,1222,229,1180,226,1140,237,1060,250],[8,1100,224,1050,221],[7,1296,222,1265,214,1220,203],[7,1205,210,1170,206],[8,1366,268,1330,262,1285,257],[8,1284,268,1250,264,1190,260],[9,1213,272,1180,270,1130,272],[10,1153,288,1110,288,1060,290,1010,282],
      [14,1116,313,1060,305,1010,290,940,292],[16,1096,350,1040,344,1000,352,950,349,900,344,830,328],[11,1068,370,1040,368,1000,361,950,348],[9,1014,322,970,317,920,308],[12,914,332,880,327,840,321,780,318],[9,991,344,950,340,880,350],[8,1029,384,1000,375,960,358],[9,964,372,930,368,890,378,820,372],[10,844,374,800,376,760,365,700,358],[9,894,388,850,386,780,392],[8,974,398,930,396,840,398],[10,689,388,650,384,600,390],[9,759,402,720,398,680,402],[7,1039,404,1000,406],[7,849,404,810,402]]},look);
   });
   plan(()=>{for(const s of [1,-1]){const at=(x,y)=>lid(x,y,s);
    blaze(t,at,{sheet:[[[1500,240],[1500,470],[1330,470],[1280,400],[1290,340],[1240,320],[1290,300],[1230,280],[1290,250],[1290,240]]],over:[[[[1500,240],[1500,470],[1345,470],[1352,330],[1364,300],[1372,250]],W]],
     tongues:[[10,1330,262,1285,257,1250,246,1200,244],[10,1230,252,1190,253,1168,244,1110,243],[13,1320,302,1240,292,1200,275,1155,269,1095,272],[10,1200,292,1125,285,1105,274,1070,272],[12,1370,318,1300,309,1275,287,1230,280],[9,1210,290,1160,294,1130,288,1080,292],[13,1310,336,1220,326,1200,318,1140,306],[11,1320,356,1262,350,1230,356,1190,346],[11,1330,385,1250,372,1200,380,1130,372]],
     drops:[[7,1396,258,1350,250,1300,244],[7,1356,258,1310,254,1250,250],[13,1368,287,1330,276,1290,270,1240,265,1160,260],[7,1273,256,1230,255,1180,250],[7,1266,293,1230,284,1180,267,1100,260],[11,1337,302,1300,297,1250,287],[14,1200,306,1170,304,1120,312],[8,1187,284,1150,280,1100,280],[8,1104,286,1075,286],[10,1147,296,1120,294,1080,300],[12,1270,317,1230,314,1180,322],[15,1326,330,1290,335,1220,342],[8,1292,360,1250,358],[12,1340,372,1290,370,1220,364],[11,1190,350,1150,346,1090,350]]},look);}});};
  return [o=>{burst('#700c12','#efeadb','#e9bf1c','#7a3a10')(o);house('#f1eee3','#b8301e')(o);},house('#ece8dc',null),o=>{burst('#0c0d10','#b8d0ee','#2050c0','#0a1c50')(o);house('#ece8dc','#2050c0')(o);}];})(),
 // 1: black over the grey, a checked line between red pinstripes, two red stripes over lid and boot; 2 and 3: two stripes only.
 nova68:(()=>{const S=d=>d-2.2495,EDGE=[[0,.752],[.5,.790],[1.4,.822],[2.5,.822],[2.8,.842],[3.15,.880],[3.5,.884],[3.95,.846],[4.66,.778]],Y=d=>{let i=0;while(i<EDGE.length-2&&EDGE[i+1][0]<d)i++;const [a,b]=[EDGE[i],EDGE[i+1]],t=(d-a[0])/(b[0]-a[0]);return a[1]+(b[1]-a[1])*t*t*(3-2*t);};
  const pair=(c,l,D0=[-.02,1.44],D1=[3.88,4.70])=>({top,fill,line})=>top(()=>{for(const [a,b] of [D0,D1])for(const s of [1,-1]){fill(c,[S(a),s*.150],[S(a),s*.420],[S(b),s*.420],[S(b),s*.150]);if(l)for(const x of [.142,.428])line(l,.010,[S(a),s*x],[S(b),s*x]);}});
  return [o=>{const {both,top,fill,line,word}=o,K='#0c0d10',W='#e8e8e4',R='#c02028',D=[];for(let d=0;d<=4.66;d+=.0466)D.push(d);
   const k=studio(o,{front:.840,wb:2.819,rake:-.030,half:2.36,y:.62}),y=Y;
   k.flank(()=>{fill(K,...D.map(d=>[d,y(d)]),[4.80,y(4.66)],[4.80,1.60],[-.10,1.60],[-.10,y(0)]);
    line(R,.014,...D.map(d=>[d,y(d)+.032-.022*Math.max(0,(d-3.2)/1.46)]));
    fill(W,...D.map(d=>[d,y(d)-.004]),...[...D].reverse().map(d=>[d,y(d)-.050]));
    for(let j=0;j<2;j++)for(let i=j;i<180;i+=2){const a=i*.026,b=a+.026,q=(d,v)=>[d,y(Math.min(d,4.66))-.004-v*.023];fill(K,q(a,j),q(b,j),q(b,j+1),q(a,j+1));}
    line(K,.012,...D.map(d=>[d,y(d)-.055]));line(K,.010,...D.map(d=>[d,y(d)+.002]));
    k.cut('Club',3.990,.926,.042,W,null,0,{slant:1,font:'700',face:'Georgia, serif'});});
   k.plan(()=>{fill(K,[-.10,-.99],[4.80,-.99],[4.80,.99],[-.10,.99]);
    for(const [a,b] of [[-.10,1.50],[3.86,4.80]])for(const s of [1,-1]){fill(R,[a,s*.205],[a,s*.590],[b,s*.622],[b,s*.205]);line('#b4b8bc',.015,[a,s*.193],[b,s*.193]);line('#b4b8bc',.015,[a,s*.604],[b,s*.636]);}
    sealJ(k,4.250,0,.200,{flames:['#d9dbdd','#17181b'],n:12,reach:.52,ring:'#17181b',field:'#c9ccd0',edge:'#f0f0ee',words:[['6TH ANNUAL',-.64,.17,'#f0f0ee',null],['ATLANTA',-.22,.32,'#17181b',null],['COLLECTORS',.12,.26,'#f0f0ee','#17181b',.5],['NATIONALS',.46,.30,'#f0f0ee','#17181b',.5]]});});},
   pair('#e8e4da',null),pair('#c4c8cc','#101114')];})(),
 // 2: a silver leaf with a fine second line; 3: a green one.
 merc51:(()=>{const S=d=>d-2.4285,COVE=[[.900,.640],[1.40,.628],[1.90,.600],[2.45,.548],[2.82,.490],[3.10,.410],[3.28,.310],[3.375,.200],[3.390,.150],[3.300,.135],[.900,.135]].map(([d,y])=>[S(d),y]);
  const silver=(c1,c2)=>({both,fill,line})=>both(()=>{fill(c1,...COVE);line(c2,.010,...COVE.slice(0,9).map(([x,y])=>[x*.97,y-.045]));});
  return [o=>{const t=studio(o,{front:.930,wb:2.997,half:2.68,y:.62}),{flank,plan,blend,curve,trace,cut}=t,K='#0a0a0c',G='#7c7872',side=(x,y)=>[(1443-x)/264.3,(476-y)/264],roof=(x,y)=>[(1447-x)/268,(197-y)/246],lid=(x,y)=>[(1447-x)/268,(262-y)/250];
   flank(()=>{const O=blend(0,.4,5.2,.4,[0,'#d4731f'],[.55,'#cf6a1c'],[.75,'#c04c1a'],[1,'#a03c18']),look={fire:O,hole:'paint',edge:[G,.022],halo:['#b5441a',.046],rim:[G,.020]};
    blaze(t,side,{sheet:[[[1470,215],[1400,252],[1250,262],[1060,281],[1012,258],[950,262],[926,278],[845,284],[815,290],[735,299],[708,307],[645,325],[608,332],[600,346],[545,330],[515,332],[500,350],[498,372],[505,480],[1470,480]]],
     tongues:[[13,1290,280,1240,265,1170,278,1100,285,1040,275,1000,261,960,256],[12,990,292,955,274,910,283,870,282],[10,880,298,845,287,800,284,755,293,715,291],[10,790,314,740,307,710,307,675,318,635,319],[9,670,338,635,326,612,334,585,333],
      [22,550,372,470,330,400,322,345,329,300,343,265,330,225,325,190,341,150,361,90,367],[22,540,400,480,382,450,366,405,356,365,357,325,375,290,382,240,372,200,370,150,385,95,386],[20,540,425,470,424,420,411,385,406,340,427,290,424,250,412,220,396,180,386,130,398,100,400],[18,520,448,440,427,390,419,340,436,280,438,210,424,140,430],[9,430,392,380,376,345,378,300,398]],
     drops:[[9,1248,287,1200,283,1120,293,1060,288,1010,266,960,250],[7,1362,284,1335,268,1300,255],[6,1312,281,1290,268,1255,255],[8,1003,285,975,270,945,258],[9,942,293,905,293,870,283,820,268],[9,832,297,790,300,740,296,690,284],[8,722,323,680,328,640,318,600,300],[8,618,345,590,352,560,343,530,325,500,308],[7,523,342,490,330,450,314],
      [13,508,370,480,358,430,340,390,337,350,350,310,366,260,366,200,355,150,364,110,374],[11,496,404,460,411,410,398,360,386,320,395,290,402,240,385,190,378,140,391],[7,464,391,430,392,390,388,350,380],[6,421,377,390,372,355,366],[5,395,363,370,360,340,370],[8,451,360,435,348,410,342],[10,358,411,320,417,280,411,240,394,205,388],[8,270,343,240,338,200,346,160,362],[6,310,357,285,361,250,360],[7,328,328,300,326,270,316,240,308],[7,184,397,160,401,120,394],[7,235,420,200,412,160,414],[6,391,430,360,432,320,428,280,432],[8,459,440,430,436,400,446,350,456]]},look);
    // within the cove: silver drops on the same fire, all silver towards its foot
    trace(curve([[2.50,.500],[2.80,.462],[3.06,.385],[3.24,.285],[3.33,.170],[3.33,.100],[2.60,.100],[2.70,.24],[2.55,.36]],true),{fill:'#aab2b6'});
    blaze(t,side,{drops:[[10,1030,342,1000,347,950,338,900,342,840,352,780,364,700,384],[12,1066,364,1040,375,990,380,930,368,880,362,830,380,760,398],[7,948,355,920,350,880,352,850,360],[6,1016,365,1000,371,970,373],[8,895,390,860,392,820,385,770,385,700,395],[12,1034,414,990,410,940,419,900,427,840,418,790,406,730,403,680,414],[8,924,412,890,417,850,414],[10,980,433,930,435,870,428,820,421,760,414],[8,760,375,720,378,660,395],[8,799,437,760,435,700,432,660,440]]},{hole:'#aab2b6',rim:['#8a3a14',.022]});
   });
   plan(()=>{const O=blend(1.7,0,3.6,0,'#d27526','#ca6a20','#b0461a'),look={fire:O,hole:'paint',edge:[G,.024],halo:['#c0561e',.040],rim:[G,.022]};
    // the roof, from the head of the windscreen back
    blaze(t,roof,{sheet:[[[1000,30],[1000,365],[905,345],[820,330],[745,312],[735,262],[745,215],[735,165],[765,130],[800,60],[880,36]]],
     tongues:[[12,790,330,720,318,660,321,600,333],[12,770,308,700,300,660,310,600,322,540,331,515,341],[12,760,268,690,263,640,264,590,272,540,286,510,306],[13,750,264,690,252,650,232,610,235,560,250,495,257],[12,790,210,740,214,690,214,640,204,590,197,545,212,495,228],[13,760,168,700,183,650,188,590,182,540,184,495,204],[11,760,163,700,150,650,147,600,151,550,165,495,172],[10,780,137,680,133,620,144,570,143,520,158],[10,800,82,700,76,640,60,590,65,530,76],[10,800,112,700,112,620,118,530,124],[10,840,50,760,42,680,38,600,50]],
     drops:[[9,783,152,740,150,700,143,640,140,590,150,540,157],[17,676,165,640,168,580,164,530,170,470,180],[9,781,179,740,178,700,190,650,195,600,190,550,184,490,196],[14,886,197,850,192,800,202,760,220,710,232,670,225,630,212,590,207,540,218,480,215],[9,736,203,700,205,660,200,615,196],[8,827,219,800,217,770,225,725,238],[8,804,246,770,247,730,254,690,240,650,222,610,214],[6,626,226,600,225,560,214],[9,581,246,550,252,480,262],[11,662,253,630,250,590,262,550,275,490,302],[7,720,275,690,276,650,280,590,278],[9,792,273,760,283,720,290,680,284],[9,859,271,830,285,790,297,740,300,700,290,640,284],[8,671,297,640,292,590,290],[9,626,310,590,308,540,325,490,344],[12,897,297,860,305,800,316,740,314,690,312],[8,565,208,535,211,490,204],[6,889,143,850,140,800,128,765,122],[6,736,132,690,130,640,135,580,130],[8,855,68,820,60,780,48,720,50,660,55,590,70],[7,790,64,750,58,700,60,640,74,550,79],[5,722,67,680,66],[6,896,55,860,45,790,38],[6,800,88,760,83,690,86]]},look);
    // the lid of the bonnet
    blaze(t,lid,{sheet:[soft([[1225,165],[1330,172],[1392,205],[1418,262],[1392,322],[1330,352],[1225,372],[1240,340],[1215,300],[1240,262],[1210,228],[1240,200]])],
     tongues:[[11,1260,362,1180,362,1130,356,1078,354],[10,1240,300,1190,312,1130,297,1085,296],[10,1260,245,1190,246,1120,262,1085,264],[11,1260,176,1180,170,1080,164],[8,1240,205,1180,214,1120,206]],
     drops:[[8,1281,238,1240,235,1180,226,1130,226,1050,190],[8,1332,258,1290,267,1250,264,1210,252,1170,257,1120,274,1060,274],[8,1234,277,1200,277,1170,284,1130,292,1070,284],[8,1355,287,1310,292,1270,307,1220,321,1170,330,1100,318],[6,1206,299,1170,303,1110,313],[7,1313,306,1280,312,1240,316],[10,1342,323,1310,334,1250,330,1200,344,1150,350,1090,335],[6,1270,354,1230,361,1180,374],[8,1325,206,1280,212,1220,204,1150,198,1090,190]]},look);
    // on the boot a tag of flame with the year of the show (drawn for this game)
    blaze(t,(x,y)=>[4.60+x,y],{sheet:[soft([[-.19,-.17],[-.23,-.05],[-.20,.06],[-.23,.17],[-.10,.20],[.06,.24],[.02,.17],[.16,.21],[.22,.10],[.17,.02],[.22,-.10],[.14,-.21],[.04,-.17],[.07,-.24],[-.08,-.20]])]},{fire:blend(4.4,0,4.85,0,'#c23418','#e58a2c'),edge:[G,.016]});
    cut('20th',4.555,0,.150,'#d9d6cc',K,.012,{turn:-Math.PI/2});cut('COLLECTORS',4.675,0,.036,K,null,0,{turn:-Math.PI/2});cut('CONVENTION',4.730,0,.036,K,null,0,{turn:-Math.PI/2});});},
  o=>{silver('#c4c8d0','#5a3aa8')(o);},o=>{silver('#1f7a50','#e8e2d0')(o);}];})(),
 // 1: blue flames in red lines that run back over the roof, round a badge of its own; a thin line along each wing.
 woody37:[o=>{const t=studio(o,{front:.640,wb:2.845,half:2.36,y:.72}),{flank,plan,line}=t,B='#1f3f9e',R='#c23a34',L='#6f98e6',look={fire:B,edge:[R,.018]},drop={hole:'#101218',rim:[R,.014]};
  plan(()=>{for(const s of [1,-1]){const at=(x,y)=>[x,s*y];
    // flames from the screen back and from the gate forward; the badge of the show between them
    blaze(t,at,{sheet:[soft([[1.86,0],[1.86,.66],[2.02,.64],[2.10,.52],[2.06,.42],[2.14,.30],[2.06,.20],[2.12,.08],[2.06,0]])],tongues:[[.055,2.02,.08,2.24,.05,2.42,.10],[.060,2.06,.30,2.30,.34,2.52,.27,2.74,.31],[.055,2.02,.56,2.30,.60,2.58,.54,2.90,.59]],drops:[[.034,1.99,.19,2.12,.18,2.32,.21],[.036,1.99,.44,2.14,.46,2.36,.41]]},{...look,...drop});
    blaze(t,at,{sheet:[soft([[4.24,0],[4.24,.66],[4.10,.62],[4.04,.48],[4.10,.38],[4.00,.26],[4.08,.14],[4.02,0]])],tongues:[[.055,4.06,.08,3.88,.04,3.74,.09],[.060,4.04,.28,3.82,.33,3.60,.27,3.44,.30],[.055,4.08,.54,3.82,.59,3.52,.55,3.26,.60]],drops:[[.034,4.13,.18,4.0,.19,3.82,.17],[.036,4.13,.44,3.98,.42,3.78,.46]]},{...look,...drop});
    // two licks on the bonnet
    blaze(t,at,{tongues:[[.050,.42,.06,.62,.10,.84,.05,1.10,.10],[.040,.46,.20,.70,.24,.96,.20,1.22,.27]]},look);}
   crest(t,3.08,0,.62,{fire:['#c8402e','#e9e4d6'],plate:'#efeade',ribbon:'#2a4aa0',rows:[['20th',.275,.150,'#efeade','#17181a'],['ANNUAL',.030,.080,'#efeade'],['CONVENTION',-.120,.066,'#17181a'],['2006',-.345,.060,'#efeade','#17181a']]});});
  flank(()=>{line(R,.010,[.40,.842],[.62,.872,.86,.846,1.10,.700]);line(L,.008,[.42,.822],[.64,.850,.86,.824,1.08,.682]);});}],
 // 2: thin silver scrolls along the flank.
 coach63:[({both,fill,line})=>{const S=d=>d-2.881,W='#e9e6dc',G2='#a9a59c',K='#0c0b10',V='#9a2a8c';
  const oval=(d,y,a,b,c)=>{const x=S(d),k=.5523;fill(c,[x-a,y],[x-a,y+b*k,x-a*k,y+b,x,y+b],[x+a*k,y+b,x+a,y+b*k,x+a,y],[x+a,y-b*k,x+a*k,y-b,x,y-b],[x-a*k,y-b,x-a,y-b*k,x-a,y]);};
  // a skull seen a little from the side: brow, jaw, two hollows, a nose, teeth
  const skull=(d,y,r,s=1)=>{oval(d,y,r*1.10,r*1.06,K);oval(d,y,r,r*.96,W);oval(d-s*r*.10,y-r*.78,r*.58,r*.42,K);oval(d-s*r*.10,y-r*.76,r*.50,r*.36,W);
   oval(d-s*r*.48,y-r*.10,r*.24,r*.28,K);oval(d+s*r*.22,y-r*.12,r*.28,r*.30,K);const x=S(d-s*r*.16);fill(K,[x,y-r*.32],[x-r*.10,y-r*.56],[x+r*.10,y-r*.56]);
   if(r>.075)for(const q of [-.24,-.08,.08])line(K,.007,[S(d+q*r),y-r*.72],[S(d+q*r),y-r*1.02]);};
  const bone=(a,b,w=.016)=>{line(K,w*1.9,[S(a[0]),a[1]],[S(b[0]),b[1]]);line(W,w,[S(a[0]),a[1]],[S(b[0]),b[1]]);const l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[-(b[1]-a[1])/l*w*.8,(b[0]-a[0])/l*w*.8];for(const p of [a,b])for(const s of [-1,1])oval(p[0]+s*n[0],p[1]+s*n[1],w*.95,w*.95,W);};
  both(()=>{
   // the heap: grey behind, then rows of small skulls, higher toward the tail
   const up=d=>d<4.0?.395+.03*Math.sin(d*5):d<5.0?.40+(d-4)*.34:.74+.03*Math.sin(d*7);
   fill(G2,[S(1.42),.27],...Array.from({length:40},(_,i)=>{const d=1.42+i*.123;return [S(d),up(d)-.02];}),[S(6.22),.27]);
   for(let y=.80,j=0;y>.29;y-=.070,j++)for(let d=1.48+(j%2)*.055;d<6.2;d+=.112)if(y<up(d))skull(d+.012*Math.sin(d*37+j*5),y+.008*Math.sin(d*23+j),.046+.012*Math.abs(Math.sin(d*11+j*3)),Math.sin(d*17+j*7)>0?1:-1);
   // the sleeper: skull, ribs, hips, an arm stretched forward over the wheel, a leg along the heap
   for(let j=0;j<6;j++){const d=2.34-j*.072;bone([d,.480],[d-.020,.690-j*.010],.0105);}bone([1.92,.575],[2.42,.590],.012);skull(2.660,.600,.150);
   bone([1.900,.640],[1.560,.770],.015);bone([1.540,.775],[1.080,.835],.014);for(const [a,b] of [[.95,.800],[.93,.835],[.94,.868],[.98,.893]])bone([1.060,.840],[a,b],.007);
   // two more big ones, a bone that stands in the heap
   skull(3.280,.555,.128,-1);oval(2.690,.695,.020,.030,V);oval(3.260,.640,.017,.026,V);bone([3.700,.420],[3.750,.800],.021);skull(3.980,.500,.090);skull(5.300,.860,.090,-1);skull(5.640,.845,.082);skull(4.620,.665,.088);});},
 ({both,line})=>{const S=d=>d-2.881,A='#c8ccd6',B='#8a6ad0';
  both(()=>{line(A,.010,[S(.40),.860],[S(1.20),.895,S(2.60),.900,S(4.20),.870],[S(5.00),.850,S(5.60),.860,S(6.00),.910]);line(B,.006,[S(.50),.835],[S(1.30),.865,S(2.60),.868,S(4.20),.838],[S(4.90),.820,S(5.40),.822,S(5.90),.860]);
   for(const [d,k] of [[1.62,1],[2.75,1],[3.70,-1],[4.24,-1]])for(const s of [1,-1]){const f=(a,b)=>[S(d+k*a),.700+s*b];const q=(...p)=>p.flat();line(A,.009,f(0,0),q(f(.12,.09),f(.30,.12),f(.38,.03)),q(f(.42,-.03),f(.34,-.07),f(.29,-.03)),q(f(.26,.0),f(.29,.03),f(.32,.015)));line(A,.007,f(.06,.04),q(f(.02,.10),f(.08,.14),f(.14,.11)),q(f(.17,.09),f(.14,.06),f(.12,.08)));}});}],
 // in it, and a word of the garage's own under a wave on the box.
 beachtoo:[t=>{
  // black fire that breaks from the cab and streams back over the roof, the upper side and the box, a pale line round it; read off photographs of both sides
  const {flank,plan,fill,line,trace,curve,fire,cut,c}=lay(t,1.990),K='#07090a',W='#b9cdb0',lo=([x,y])=>[.79+(1255-x)/360,1.05*(715-y)/415],up=([x,y])=>[.79+(1255-x)/360,1.10+(245-y)*.0036];
  const burn=(root,licks,holes,m,k,w,W='#9db394')=>{fire(root&&root.map(m),licks.map(([p,q])=>[p.map(m),q/k]),[{line:W,w:w*1.7},{fill:K,line:K,w:.002}]);
   const H=holes.map(([x,y,r,a,b])=>{const L=a-x;return curve([[x+r,y],[x+r*.5,y-r*.9],[x-r*.5,y-r],[x+L*.36,mixd(y,b,.3)-r*.62],[x+L*.68,b-r*.12],[a,b],[x+L*.68,b+r*.22],[x+L*.36,mixd(y,b,.3)+r*.62],[x-r*.5,y+r],[x+r*.5,y+r*.9]].map(m),true);});
   c.save();c.globalCompositeOperation='destination-out';for(const h of H)trace(h,{fill:'#000'});c.restore();for(const h of H)trace(h,{line:W,w});};
  flank(()=>{
   burn([[1022,560],[1022,440],[985,415],[940,430],[930,500],[950,556]],[[[[1000,432],[925,388],[830,372],[700,352],[560,352],[455,330]],46],[[[1000,470],[900,428],[780,418],[650,388],[520,372],[410,352]],58],[[[1000,522],[900,512],[800,494],[680,488],[560,440],[480,384],[425,366]],66],[[[985,546],[880,530],[790,512],[705,522]],26],[[[640,470],[560,470],[470,420],[340,412],[250,418]],20]],
    [[930,408,15,740,372],[700,382,16,520,352],[945,452,17,770,432],[982,500,16,850,462],[820,470,17,680,446],[598,424,16,470,372],[880,516,12,760,506]],lo,360,.0085);
   // the fire over the belt, then the cab's frame in black
   burn(null,[[[[1095,96],[960,84],[820,92],[660,78],[500,86],[380,74]],44],[[[1095,130],[960,118],[830,122],[700,108],[540,112],[430,96]],50],[[[1095,180],[950,166],[820,162],[690,160],[590,166]],56],[[[1095,230],[960,216],[850,214],[720,208],[600,196]],46],[[[1095,155],[1000,150],[900,142],[800,146]],44],[[[1095,205],[1010,196],[910,190],[820,186]],44]],
    [[1012,150,17,860,128],[1058,194,17,905,166],[898,182,17,775,168],[742,186,15,630,164],[950,220,11,840,218],[770,134,11,650,120]],up,300,.0085,'#c2d4b8');
   fill(K,[-.2,1.130],[1.262,1.130],[1.262,1.090],[1.330,1.090],[1.330,2.2],[-.2,2.2]);
   // a broad and a fine line under the belt
   line(K,.020,[.10,1.052],[3.99,1.052]);line(K,.008,[.10,1.018],[3.99,1.018]);
   cut('CHARITY 2007',.640,.862,.066,'#e6ece2',null,0,{font:'700',face:'Georgia, "Times New Roman", serif',squash:.88});for(const [a,b] of [[.040,0],[0,.052],[.026,.026],[-.026,.026]])line('#e6ece2',.005,[.300-a,.985-b],[.300+a,.985+b]);});
  plan(()=>{
   const licks=[],holes=[];for(const s of [1,-1]){for(const [x,l,w] of [[.075,2.55,.150],[.225,2.05,.140],[.370,2.75,.150],[.505,2.20,.130]])licks.push([[[1.14,s*x],[1.14+l*.22,s*(x+.030)],[1.14+l*.46,s*(x-.034)],[1.14+l*.72,s*(x+.030)],[1.14+l,s*(x-.010)]],w]);
    for(const [d,x,r,l] of [[1.40,0,.034,.55],[1.34,.150,.036,.50],[1.46,.300,.036,.55],[1.34,.448,.036,.52]])holes.push([d,s*x,r,l]);}
   fire(null,licks,[{line:W,w:.020},{fill:K,line:K,w:.002}]);const H=holes.map(([d,x,r,l])=>curve([[d-r,x],[d-r*.5,x+r],[d+r*.6,x+r],[d+l*.45,x+r*.5],[d+l,x+r*.1],[d+l*.45,x-r*.5],[d+r*.6,x-r],[d-r*.5,x-r]],true));
   c.save();c.globalCompositeOperation='destination-out';for(const h of H)trace(h,{fill:'#000'});c.restore();for(const h of H)trace(h,{line:W,w:.0085});fill(K,[-.2,-.9],[1.180,-.9],[1.180,.9],[-.2,.9]);});},
 ({both,top,fill,line,word})=>{const S=d=>d-1.990,W='#eef0f0',K='#08090c',R='#d8301c',O='#f09018';
  top(()=>{for(const s of [1,-1])for(const [x0,x1] of [[.060,.190],[.225,.300]])for(const [a,b] of [[.30,1.600],[2.600,3.78]])fill(W,[S(a),s*x0],[S(b),s*x0],[S(b),s*x1],[S(a),s*x1]);});
  both(()=>{// a wave with a flame for its crest, the word, a small sun
   fill(R,[S(1.62),.985],[S(1.80),1.035,S(2.10),1.030,S(2.36),.985],[S(2.56),.955,S(2.72),.975,S(2.86),1.010],[S(2.76),.930,S(2.62),.900,S(2.44),.905],[S(2.52),.880,S(2.60),.880,S(2.68),.890],[S(2.52),.840,S(2.36),.850,S(2.20),.900],[S(2.02),.955,S(1.84),.985,S(1.62),.985]);
   line(O,.010,[S(1.62),.985],[S(1.80),1.035,S(2.10),1.030,S(2.36),.985],[S(2.56),.955,S(2.72),.975,S(2.86),1.010]);
   word('LOWTIDE',S(2.120),.850,.140,W,{slant:.22});word('SURF CO',S(1.960),.660,.080,R,{slant:.22});
   word('No.2',S(.760),1.000,.075,W,{slant:.2});fill(O,[S(.560),.935],[S(.66),.965,S(.76),.965,S(.86),.935],[S(.76),.920,S(.66),.920,S(.560),.935]);});}],
 // cab; 3: three stripes of the seventies along the belt.
 motorhome:[homeShow,
 ({both,fill,line})=>{const S=d=>d-3.160,W='#a8dcf0',N='#0a2050',R='#c03424';
  both(()=>{const rib=(o,w,c)=>fill(c,[S(.10),1.06+o],[S(1.4),1.06+o,S(1.7),1.10+o,S(2.2),.92+o],[S(2.8),.70+o,S(3.4),.62+o,S(4.4),.66+o],[S(5.4),.72+o,S(6.1),1.02+o,S(6.92),1.10+o],[S(6.92),1.10+o-w],[S(6.1),1.02+o-w,S(5.4),.72+o-w,S(4.4),.66+o-w],[S(3.4),.62+o-w,S(2.8),.70+o-w,S(2.2),.92+o-w],[S(1.7),1.10+o-w,S(1.4),1.06+o-w,S(.10),1.06+o-w]);
   rib(.22,.17,W);rib(.025,.030,R);rib(-.030,.10,N);fill(W,[S(4.00),1.36],[S(5.00),1.38,S(5.60),1.60,S(5.84),2.24],[S(5.30),2.24],[S(5.20),1.80,S(4.80),1.62,S(4.08),1.60]);fill(R,[S(4.10),1.65],[S(4.80),1.67,S(5.12),1.84,S(5.22),2.24],[S(5.16),2.24],[S(5.06),1.88,S(4.78),1.71,S(4.10),1.69]);
   line(N,.016,[S(3.30),.500],[S(4.10),.500]);});},
 ({both,fill})=>{const S=d=>d-3.160;both(()=>{for(const [c,o] of [['#5c2c10',0],['#b4521c',.085],['#e09c34',.170]])fill(c,[S(.02),1.00+o],[S(4.3),1.00+o],[S(5.0),1.00+o,S(5.1),1.30+o,S(5.76+o*.3),1.66+o],[S(5.76+o*.3),2.27],[S(5.70+o*.3),2.27],[S(5.70+o*.3),1.72+o],[S(5.05),1.36+o,S(4.95),1.07+o,S(4.3),1.07+o],[S(.02),1.07+o]);});}],
 // on each side, in a frame that follows the sill.
 byefocal:[({both,top,fill,line,word})=>{const S=d=>d-2.297,K='rgba(4,16,60,.50)',L='rgba(210,235,255,.80)';
  const lick=(p)=>{const q=p.map(v=>v.map((n,i)=>i%2?n:S(n)));fill(K,...q);line(L,.0075,...q,q[0]);};
  both(()=>{lick([[1.300,.640],[1.40,.700,1.52,.760,1.74,.760],[2.04,.760,2.30,.690,2.62,.720],[2.34,.700,2.14,.640,1.94,.660],[1.84,.670,1.84,.620,1.94,.610],[2.30,.590,2.64,.660,3.02,.610],[2.68,.590,2.40,.510,2.12,.540],[2.02,.555,2.00,.500,2.10,.490],[2.44,.460,2.72,.530,3.10,.470],[2.72,.430,2.40,.380,2.08,.420],[1.96,.430,1.94,.390,2.02,.370],[2.24,.330,2.44,.350,2.66,.310],[2.10,.270,1.60,.290,1.300,.300]]);
   lick([[4.02,.700],[4.12,.760,4.24,.770,4.34,.745],[4.26,.735,4.22,.715,4.30,.700],[4.40,.690,4.50,.720,4.62,.700],[4.48,.660,4.34,.640,4.20,.640],[4.10,.640,4.04,.660,4.02,.700]]);word('CLUB',S(4.40),.480,.050,'#eef4fa',{slant:.12});});},
 ({both,fill,line,word,c,X,Y})=>{const S=d=>d-2.297,W='#f0efe8',K='#121318',O='#e07018';
  both(()=>{const F=[[1.42,.300],[1.42,.420],[1.56,.560],[1.66,.560],[1.66,.700],[2.96,.700],[2.96,.560],[3.06,.560],[3.20,.420],[3.20,.300]].map(([d,y])=>[S(d),y]);fill(K,...F);line(W,.014,...F,F[0]);
   for(const [d,k] of [[2.14,1],[2.48,-1]]){const o=(r,col,q=0)=>fill(col,...Array.from({length:28},(_,i)=>[S(d+q)+r*Math.cos(i*Math.PI/14),.500+r*Math.sin(i*Math.PI/14)]));o(.150,W);o(.138,O);o(.090,'#f0a040');o(.050,K,.050*k);o(.016,W,.036*k);}
   word('TWO',S(1.82),.500,.110,W);word('LENS',S(2.82),.500,.110,W);});}],
 // Long scallops that start behind the front wheel and end in points on the door, and one over the hind wheel, a fine pale line round each.
 sled49:[['#7a48c8','#b49cf0'],['#f0b428','#fbe4a0'],['#b81830','#d8a848']].map(([W,L])=>({both,top,fill,line})=>{const S=d=>d-2.2585,B=l=>l.map((v,i)=>i%2?v:S(v)),go=(...p)=>{const q=p.map(B);fill(W,...q);line(L,.011,...q,q[0]);};
  both(()=>{const F=1.240,R=1.320;
   go([F,.830],[R+.10,.860],[1.90,.850,2.30,.780,2.86,.770],[2.40,.745,1.90,.720,1.56,.726],[R+.04,.735,R+.04,.690,1.56,.682],[1.90,.670,2.20,.590,2.62,.572],[2.20,.555,1.90,.560,1.56,.580],[R+.04,.592,R+.04,.545,1.56,.534],[1.90,.510,2.10,.440,2.42,.412],[2.10,.405,1.80,.420,1.56,.440],[R+.04,.450,R+.02,.400,1.50,.384],[1.80,.350,2.00,.310,2.24,.296],[F,.290],[1.215,.40,1.205,.70,F,.830]);
   go([2.88,.660],[3.40,.690,4.10,.690,4.62,.600],[4.90,.550,5.10,.480,5.26,.400],[4.90,.430,4.40,.560,3.90,.600],[3.50,.630,3.20,.560,3.10,.440],[3.06,.560,2.98,.630,2.88,.660]);});
  top(()=>{for(const s of [-1,1]){const m=p=>p.map((v,i)=>i%2?s*v:v);go(...[[.16,.060],[.60,.130,1.00,.170,1.30,.180],[1.00,.230,.70,.250,.44,.250],[.26,.245,.18,.180,.16,.060]].map(m));go(...[[4.18,.08],[4.60,.10],[4.90,.14],[4.70,.30,4.40,.40,4.18,.44]].map(m));}});}),
 // each swelling of the lid and a thin line along the flank.
 camino68:[({both,top,fill,line,c})=>{const S=d=>d-2.353,L='#f0dca8',K='rgba(20,8,2,.60)';
  // (licks: tips [d, y, sway] with a round notch [d, y, radius] between each two, drawn as one run from the root and back)
  const licks=(at,root,tips,notch)=>{const p=[at(...root[0])];let q=root[0];tips.forEach(([d,y,v],i)=>{const l=d-q[0],w=v*1.9;p.push([...at(q[0]+l*.40,q[1]-w),...at(d-l*.35,y+w*1.4),...at(d,y)]);const n=notch[i];
    if(n){const [a,b,o]=n,r=o*1.35,k=d-a;p.push([...at(d-k*.35,y+w*.9),...at(a+k*.30,b+r-w*.5),...at(a,b+r)],[...at(a-r*1.35,b+r),...at(a-r*1.35,b-r),...at(a,b-r)]);q=[a,b-r];}
    else p.push([...at(d-l*.35,y+w*.8),...at(root[1][0]+l*.40,root[1][1]-w*.6),...at(...root[1])]);});
   fill(K,...p);line(L,.0110,...p);};
  // (the flank: two sheets of flame that break into waving tongues with round bays between them; each run of points is a smooth curve from tip to tip)
  const sheet=(...runs)=>{const o=runs.flatMap(p=>p.flatMap((q,i)=>{if(i===p.length-1)return [q];const u=p[Math.max(0,i-1)],v=p[i+1],w=p[Math.min(p.length-1,i+2)];return [0,1,2,3,4,5].map(k=>{const t=k/6;return [0,1].map(j=>.5*(2*q[j]+(v[j]-u[j])*t+(2*u[j]-5*q[j]+4*v[j]-w[j])*t*t+(3*q[j]-u[j]-3*v[j]+w[j])*t**3));});})).map(([d,y])=>[S(d),y]);fill('rgba(206,146,74,.34)',...o);line(L,.0120,...o,o[0]);};
  both(()=>{
   sheet([[.10,.800],[.45,.835],[.80,.815],[1.25,.790],[1.60,.825],[1.94,.800],[2.35,.770],[2.63,.700],[2.98,.640],[3.36,.665]],
    [[3.36,.665],[2.98,.590],[2.62,.640],[2.36,.690],[2.22,.668],[2.19,.622],[2.27,.580],[2.50,.560],[2.76,.560],[3.05,.520],[3.38,.535]],
    [[3.38,.535],[3.05,.450],[2.72,.480],[2.36,.480],[2.02,.512],[1.68,.522],[1.53,.492],[1.52,.452],[1.62,.424],[2.00,.424],[2.40,.420],[2.80,.370],[3.20,.385]],
    [[3.20,.385],[2.70,.320],[2.20,.350],[1.80,.340],[1.40,.330]],[[1.40,.330],[1.20,.560],[1.05,.690],[.85,.720],[.60,.700],[.44,.725],[.30,.700],[.32,.655],[.42,.600]],[[.42,.600],[.24,.620],[.10,.640]]);
   sheet([[2.62,.850],[2.95,.862],[3.35,.915],[3.80,.920],[4.20,.860],[4.55,.800],[4.98,.830]],[[4.98,.830],[4.55,.745],[4.22,.790],[3.90,.845],[3.55,.840],[3.26,.815],[3.14,.768],[3.20,.722],[3.45,.700],[3.80,.735],[4.15,.725],[4.55,.665],[5.02,.700]],
    [[5.02,.700],[4.66,.610],[4.48,.622],[4.39,.590],[4.44,.548],[4.66,.530],[5.04,.565]],[[5.04,.565],[4.70,.450],[4.45,.440],[4.28,.520]],[[4.28,.520],[4.05,.650],[3.75,.670],[3.45,.640],[3.20,.660],[3.00,.730],[2.80,.800],[2.62,.850]]);});
  top(()=>{const f=(d,x)=>[S(d),x],g=(d,x)=>[S(8.84-d),x];licks(f,[[.08,.62],[.08,-.62]],[[1.10,.54,.02],[1.36,.34,.03],[1.20,.16,.02],[1.46,0,.03],[1.20,-.16,.02],[1.36,-.34,.03],[1.10,-.54,.02]],[[.42,.45,.026],[.30,.25,.026],[.46,.08,.026],[.46,-.08,.026],[.30,-.25,.026],[.42,-.45,.026]]);
   licks(g,[[3.76,.64],[3.76,-.64]],[[4.70,.56,.02],[5.00,.34,.03],[4.76,.17,.02],[5.06,0,.03],[4.76,-.17,.02],[5.00,-.34,.03],[4.70,-.56,.02]],[[4.06,.45,.026],[3.98,.25,.026],[4.12,.08,.026],[4.12,-.08,.026],[3.98,-.25,.026],[4.06,-.45,.026]]);});},
 ({both,top,fill,line})=>{const S=d=>d-2.353,K='#15120c';
  top(()=>{for(const s of [-1,1]){fill(K,[S(.30),s*.160],[S(1.49),s*.160],[S(1.49),s*.390],[S(.30),s*.360]);}});
  both(()=>{fill(K,[S(.10),.690],[S(1.0),.712],[S(3.0),.724],[S(5.08),.752],[S(5.08),.730],[S(3.0),.690],[S(1.0),.684],[S(.10),.672]);line(K,.008,[S(.10),.655],[S(1.0),.668],[S(3.0),.674],[S(5.08),.712]);});}],
 // 2 and 3: two plain broad bands from end to end and the same line, blue or gold.
 gt350:[t=>{const k=studio(t,{front:.820,wb:2.743,half:2.42,y:.84}),{flank,plan,fill,line,fire,trace,curve,cut,disc}=k,Y='#f2c91e',B='#2a62b4',K='#10131c',W='#f1efe8';
  plan(()=>{for(const s of [-1,1]){const q=l=>l.map(([d,x])=>[d,s*x]),F=(body,licks)=>fire(q(body),licks.map(([p,w,o])=>[q(p),w,o]),[{fill:B,line:B,w:.030},{fill:Y}]);
    // bands down the lid whose outer edge breaks into tongues that blow back; over the cowl they run on
    fill(B,...q([[-.05,.047],[1.62,.047],[1.62,.248],[-.05,.232]]));
    fire(null,[[q([[.10,.200],[.32,.262],[.52,.300],[.74,.300]]),.075],[q([[.30,.195],[.52,.240],[.72,.282],[.98,.285]]),.070],[q([[.62,.200],[.86,.250],[1.08,.310],[1.36,.330]]),.080],[q([[.92,.200],[1.16,.235],[1.34,.262],[1.50,.300]]),.062]],[{fill:B,line:B,w:.028},{fill:Y}]);
    fill(Y,...q([[-.05,.060],[1.62,.060],[1.62,.235],[-.05,.218]]));
    // on the roof the bands start full width at the screen and lick out behind; an empty loop of blue beside each
    fire(q([[1.86,.055],[1.86,.250],[2.20,.252],[2.44,.246],[2.52,.150],[2.44,.058],[2.20,.055]]),[[q([[2.36,.085],[2.56,.075],[2.74,.095],[2.98,.070]]),.085],[q([[2.38,.150],[2.60,.165],[2.80,.140],[3.12,.175]]),.095],[q([[2.36,.218],[2.52,.240],[2.66,.222],[2.86,.262]]),.080]],[{line:B,w:.034},{fill:Y}]);fill(Y,...q([[1.84,.058],[2.30,.058],[2.30,.248],[1.84,.248]]));line(B,.014,...q([[1.84,.050],[2.30,.050]]));line(B,.014,...q([[1.84,.258],[2.30,.258]]));
    trace(curve(q([[1.92,.330],[2.40,.334],[2.76,.316],[3.00,.350],[2.74,.372],[2.40,.392],[1.92,.392]]),true),{line:B,w:.011});}
   // the emblem of the meeting on the boot: chequered flags, a red cloth, a panel of words
   const x=4.300;for(const s of [-1,1])for(let i=0;i<4;i++)for(let j=0;j<4;j++)fill((i+j)%2?W:K,[x-.115+j*.050,s*(.13+i*.045)],[x-.065+j*.050,s*(.13+i*.045)],[x-.065+j*.050-.008,s*(.175+i*.045)],[x-.115+j*.050-.008,s*(.175+i*.045)]);
   const R='#c8241c',panel=[[x+.005,.285],[x+.105,.300],[x+.120,.0],[x+.105,-.300],[x+.005,-.285]];trace((m,l)=>{panel.forEach((p,i)=>(i?l:m)(...p));l(...panel[0]);},{fill:R,line:W,w:.012});
   trace(curve([[x-.095,.250],[x-.115,.05],[x-.100,-.140],[x-.125,-.300],[x-.050,-.240],[x-.005,-.270],[x-.010,-.05],[x+.005,.140],[x-.030,.290]],true),{fill:'#e8701c',line:W,w:.014});cut('CLUB 350',x-.056,.010,.074,'#ffe36a',R,.005,{turn:-Math.PI/2,slant:1,squash:.95});
   cut('7TH ANNUAL',x-.150,0,.044,W,K,.006,{turn:-Math.PI/2});cut('COLLECTORS',x+.034,0,.040,W,null,0,{turn:-Math.PI/2,squash:1.05});cut('NATIONALS',x+.082,0,.044,W,null,0,{turn:-Math.PI/2,squash:1.1});});
  // a yellow band between two pale lines at the very foot of the flank, and a dart of it behind the hind wheel
  flank(()=>{fill(Y,[1.180,.304],[3.220,.304],[3.220,.250],[1.180,.250]);for(const y of [.316,.238])line(W,.008,[1.180,y],[3.220,y]);fill(K,[1.215,.294],[1.560,.294],[1.560,.260],[1.215,.260]);cut('CLUB 350',1.388,.277,.024,Y,null,0,{squash:1.15});
   fill(Y,[3.905,.408],[4.340,.420],[4.250,.395],[4.420,.386],[4.300,.350],[3.905,.330]);line(W,.007,[3.905,.420],[4.350,.434]);line(W,.007,[3.905,.318],[4.320,.338]);});},
 ...[['#1c3a88','#ecebe4'],['#c8a24c','#15161a']].map(([k,w])=>({both,top,fill,word})=>{const S=d=>d-2.1915;
  top(()=>{for(const s of [-1,1])for(const [a,b] of [[.02,1.500],[1.900,2.960],[4.060,4.540]])fill(k,[S(a),s*.045],[S(b),s*.045],[S(b),s*.250],[S(a),s*.250]);});
  both(()=>{fill(k,[S(1.22),.320],[S(3.16),.320],[S(3.16),.254],[S(1.22),.254]);word('CLUB 350',S(1.56),.287,.040,w);});})],
 // 1: a black roof, a word along the hind quarter, a ring on each fin; 2: that roof, a numeral on the doors, a white dart along the flank.
 superbird:[({both,top,fill,line,word,c})=>{const S=d=>d-2.863,K='#101114';
  top(()=>fill(K,[S(2.37),-.80],[S(4.78),-.80],[S(4.78),.80],[S(2.37),.80]));
  both(()=>{fill(K,[S(2.14),.935],[S(2.30),1.40],[S(4.30),1.40],[S(4.74),.930],[S(4.06),.925]);word('LONGNOSE',S(4.97),.752,.088,K,{slant:.10});
   const o=(r,w)=>{const p=Array.from({length:33},(_,i)=>[S(5.29)+r*Math.cos(i*Math.PI/16),1.190+r*Math.sin(i*Math.PI/16)]);line(K,w,...p);};o(.095,.009);o(.070,.005);fill(K,[S(5.23),1.180],[S(5.29),1.245],[S(5.35),1.180],[S(5.29),1.200]);});},
 ({both,top,fill,line,word})=>{const S=d=>d-2.863,K='#101114',W='#f2f1ec';
  top(()=>fill(K,[S(2.37),-.80],[S(4.78),-.80],[S(4.78),.80],[S(2.37),.80]));
  both(()=>{fill(K,[S(2.14),.935],[S(2.30),1.40],[S(4.30),1.40],[S(4.74),.930],[S(4.06),.925]);fill(W,[S(.30),.560],[S(1.2),.700,S(2.0),.700,S(2.30),.690],[S(2.30),.640],[S(1.8),.640,S(1.0),.610,S(.30),.530]);fill(W,[S(3.20),.690],[S(4.0),.700,S(4.8),.730,S(5.50),.800],[S(5.50),.690],[S(4.8),.660,S(4.0),.640,S(3.20),.640]);
   word('70',S(2.76),.620,.330,W,{slant:.08});word('LONGNOSE',S(5.00),.735,.060,K,{slant:.10});});}],
 // and a numeral; 2: a black roof, a black swelling on the bonnet, a dusty streak from the nose to the tail.
 runner70:[t=>{const k=studio(t,{front:.950,wb:2.946,rake:-.016,half:2.72,y:.84}),{flank,plan,fill,line,trace,curve,cut}=k,W='#f3f2ee',R='#cc1a20',K='#14161c';
  // the banner: a red cloth that runs back from the front wheel and frays into three tongues, in a white hem
  const cloth=(X,Y)=>[[1.165,.500],[1.36,.590],[1.72,.655],[2.20,.652],[2.70,.640],[2.92,.668],[3.06,.745],[3.05,.670],[3.18,.660],[3.36,.700],[3.20,.590],[3.06,.545],[3.18,.500],[3.34,.470],[3.12,.415],[2.86,.392],[2.40,.372],[1.90,.360],[1.62,.320],[1.44,.215],[1.300,.215],[1.255,.340]].map(([d,y])=>[X(d),Y(y)]);
  flank(()=>{const all=[[1.50,.905],[4.60,.905],[4.60,1.50],[1.50,1.50]];fill(W,...all);
   fill(W,[1.33,.10],[1.33,.300],[1.62,.300],[2.60,.318],[3.42,.318],[3.42,.10]);line(K,.010,[1.52,.262],[1.70,.318],[2.10,.336],[2.86,.352],[3.42,.352]);
   fill(W,[4.335,.10],[4.335,.330],[4.95,.402],[5.20,.410],[5.20,.10]);
   for(const y of [.560,.632])line(W,.031,[3.34,y],[5.20,y+.010]);
   const one=[[4.850,.730],[4.700,.730],[4.520,.400],[4.640,.400],[4.760,.625],[4.860,.655]];trace((m,l)=>{one.forEach((p,i)=>(i?l:m)(...p));l(...one[0]);},{fill:R,line:R,w:.034});fill(W,...one);
   const c=curve(cloth(d=>d,y=>y),true);trace(c,{line:W,w:.075});trace(c,{fill:R});
   cut('CLUB ROD',2.130,.505,.185,W,K,.007,{slant:1,squash:.92});
   cut('426',.250,.640,.052,W,null,0,{squash:1.25});cut('CLUB',.250,.590,.030,W,null,0,{squash:1.35});});
  // a white roof; broad white stripes down the lid and the boot, two fine ones between; the banner once more across the lid
  plan(()=>{fill(W,[1.90,-.80],[4.30,-.80],[4.30,.80],[1.90,.80]);
   for(const [a,b,w,g] of [[.01,1.70,.560,.03],[4.05,5.20,.560,0]])for(const s of [-1,1]){fill(W,[a,s*.215],[b,s*.215],[b,s*(w+g)],[a,s*(w-g)]);fill(W,[a+(g?.42:0),s*.016],[b,s*.016],[b,s*.042],[a+(g?.42:0),s*.042]);}
   const F=[[.250,.40],[.215,.20],[.250,-.05],[.300,-.26],[.235,-.42],[.315,-.38],[.330,-.52],[.395,-.36],[.470,-.40],[.440,-.24],[.430,-.02],[.415,.20],[.460,.40]];
   const c=curve(F,true);trace(c,{line:W,w:.040});trace(c,{fill:R});cut('CLUB ROD',.330,.09,.115,W,K,.004,{turn:-Math.PI/2,slant:1,squash:.9});
   for(const s of [-1,1]){cut('426',.98,s*.40,.075,'#8d9096',null,0,{turn:-Math.PI/2,squash:1.3});cut('CLUB',1.06,s*.40,.036,'#8d9096',null,0,{turn:-Math.PI/2,squash:1.3});}});},
 ({both,top,fill,line,word})=>{const S=d=>d-2.423,K='#101114';
  top(()=>{fill(K,[S(1.93),-.80],[S(4.34),-.80],[S(4.34),.80],[S(1.93),.80]);fill(K,[S(.12),-.055],[S(1.2),-.27],[S(1.62),-.31],[S(1.62),.31],[S(1.2),.27],[S(.12),.055]);});
  both(()=>{fill(K,[S(1.70),.935],[S(1.86),1.40],[S(4.0),1.40],[S(4.30),.930],[S(3.62),.925]);
   fill('#c89820',[S(.12),.690],[S(1.4),.716,S(2.6),.716,S(4.9),.770],[S(4.9),.740],[S(2.6),.680,S(1.4),.680,S(.12),.664]);for(let j=0;j<5;j++)fill('#c89820',[S(4.0-j*.34),.690],[S(4.12-j*.34),.697],[S(4.04-j*.34),.655]);word('BEEP',S(4.62),.690,.060,K,{slant:.12});});}],
 // a wedge before the front wheel. 1 red, 2 grey, 3 pale blue.
 whip2:[['#d8383a','#2c0c08','#f4f0e6'],['#aeb4ba','#3c4046','#f4f0e6'],['#58a8d0','#0c1430','#e8f0a0']].map(([col,rim,w])=>t=>{
  const {flank,plan,cut,frame,disc,fill,line}=lay(t,2.206),patch=P=>frame(P,[{fill:col},{line:rim,w:.0085}]);
  flank(()=>{
   // a bracket behind the front wheel, its arms run back to the slits; a fin under it that follows the sill; a block with a foot behind
   patch([[1.180,.742],[1.420,.752],[2.920,.762],[2.920,.748],[1.520,.722],[1.440,.660],[2.920,.690],[2.920,.676],[1.440,.640],[1.300,.636],[1.110,.640]]);
   patch([[2.900,.606],[1.780,.600],[1.500,.590],[1.300,.560],[1.215,.440],[1.180,.250],[1.330,.360],[1.470,.480],[1.640,.555],[1.900,.584],[2.900,.592]]);
   patch([[2.960,.690],[3.170,.690],[3.190,.862],[3.070,.862],[3.055,.735],[2.960,.735]]);
   cut('TURBINE II',2.260,.862,.056,w,rim,.012,{slant:1,squash:1.05});
   for(const s of [-1,1])for(let i=0;i<3;i++)for(let j=0;j<3;j++)fill((i+j)%2?'#f1efe6':'#141416',...[[0,0],[1,0],[1,1],[0,1]].map(([u,v])=>[1.790+s*(.095+(i+u)*.026),.670+(j+v-1.5)*.028]));
   disc('#f4f0e6',1.790,.690,.112);disc('#a01616',1.790,.690,.102);disc('#17151a',1.790,.690,.078);cut('8th',1.790,.706,.066,'#f4f0e6',null,0);cut('NATIONALS',1.790,.650,.019,'#e8b04a',null,0);});
  plan(()=>{for(const s of [-1,1])patch([[.115,.020],[.215,.300],[.330,.545],[1.120,.605],[.480,.440],[.330,.250],[.265,.060],[.900,.034],[.900,.020]].map(([d,x])=>[d,s*x]));
   glyph(patch,.985,.80);line(rim,.006,[1.32,0],[1.64,0]);});}),
 // figure on the riveted panel, names nobody owns. 1 lime, 2 white, 3 yellow.
 amazoom:[['#c4ce14','#0c0d0c'],['#e6e9ec','#101216'],['#f0b818','#120c0a']].map(([L,K])=>({both,top,fill,word,line})=>{const S=d=>d-2.185,W='#f2f1ec',B=l=>l.map((v,i)=>i%2?v:S(v)),q=(col,p)=>fill(col,...p.map(B));
  // chequers in a sheared lattice: o the corner, a and b its two steps
  const cheq=(o,a,b,cells)=>cells.forEach(([i,j])=>q(K,[[0,0],[1,0],[1,1],[0,1]].map(([u,v])=>[o[0]+(i+u)*a[0]+(j+v)*b[0],o[1]+(i+u)*a[1]+(j+v)*b[1]])));
  both(()=>{
   q(L,[[-.10,.700],[.30,.735],[.70,.800,1.00,.815,1.22,.790],[1.34,.770,1.38,.660,1.30,.430],[1.30,.380],[1.86,.380],[1.66,.520,1.62,.640,1.74,.780],[1.84,.860,2.05,.905,2.40,.925],[2.40,1.03],[1.0,1.03],[-.10,.800]]);
   q(L,[[-.2,.06],[.36,.06],[.42,.260,.36,.340,.20,.420],[-.2,.400]]);
   for(const [d,k] of [[2.16,1],[2.52,.80]])q(L,[[d,.430],[d+.10,.600,d+.34*k,.760,d+.86*k,.880],[d+.60*k,.740,d+.40*k,.600,d+.30,.430]]);
   q(L,[[3.24,1.08],[3.36,.960,3.60,.850,4.00,.700],[4.5,.640],[4.5,.800],[4.10,.960,3.70,1.00,3.44,1.08]]);q(L,[[4.02,.150],[4.5,.200],[4.5,.420],[4.20,.440,4.06,.330,4.02,.150]]);
   q(L,[[1.24,.05],[1.66,.05],[1.74,.300],[1.24,.340]]);q(L,[[2.30,.300],[2.96,.330],[3.05,.05],[2.86,.05],[2.80,.250],[2.30,.250]]);
   cheq([1.200,.735],[.150,.014],[.052,.066],[[0,0],[2,0],[4,0],[1,1],[3,1],[5,1],[0,2],[2,2],[4,2],[1,-1],[1,-3],[0,-2],[2,-2]]);
   cheq([3.560,.800],[.125,-.002],[.040,.062],[[0,0],[2,0],[1,1],[3,1],[4,0]]);
   word('1',S(3.050),1.100,.185,K,{slant:.12});word('1',S(3.040),1.106,.165,W,{slant:.12});
   q('#b8281c',[[2.080,.700],[2.440,.712],[2.440,.782],[2.080,.770]]);word('ZOOMA',S(2.260),.741,.046,W,{});word('VINTE',S(1.940),.580,.060,K,{slant:.3});
   q(W,[[1.700,.190],[2.040,.190],[2.040,.265],[1.700,.265]]);word('RIO 8',S(1.870),.228,.048,K,{});q(K,[[2.110,.190],[2.380,.190],[2.380,.265],[2.110,.265]]);word('PISTA',S(2.245),.228,.042,W,{});});
  top(()=>{for(const s of [-1,1]){fill(L,...[[-.1,.30],[.30,.400],[1.20,.560],[1.20,1.0],[-.1,1.0]].map(([d,x])=>[S(d),s*x]));line(K,.008,[S(.10),s*.345],[S(1.10),s*.535]);line(L,.016,[S(.24),s*.350],[S(1.08),s*.500]);
    for(let i=0;i<3;i++)for(let j=0;j<2;j++)if((i+j)%2===0)fill(L,...[[.075+j*.075,i*.105],[.075+j*.075,i*.105+.105],[.150+j*.075,i*.105+.105],[.150+j*.075,i*.105]].map(([d,x])=>[S(d),s*x]));}
   fill(L,...[[1.60,-.70],[1.835,-.70],[1.835,.70],[1.60,.70]].map(([d,x])=>[S(d),x]));});}),
 // doors, each with a fine dark edge; a round badge on the falling deck. 1 silver, 2 pale, 3 gold.
 purple:[['#c9cfd5','#7a4632','#7e0f19'],['#b9b0c8','#1c0830','#4a1080'],['#c89a3c','#3a2408','#0e0e12']].map(([W,E,P])=>o=>{const t=studio(o,{front:.760,wb:2.997,half:2.60,y:.80}),{flank,plan,fill}=t;
  const side=(x,y)=>[(1465-x)/285,.20+(520-y)/190],lid=(x,y)=>[(1465-x)/285,(y-222)/250],red={hole:'paint',rim:[E,.022]},bright={fire:'paint',edge:[E,.020],hole:W,rim:[E,.022]};
  flank(()=>{
   // plate from the nose along the top of the wing, and over the whole of the flank from the door back to the tail
   fill(W,[-.10,.30],[-.10,1.02],[1.30,.965],[2.30,1.000],[3.30,.970],[4.10,.840],[4.70,.640],[5.20,.40],[5.20,.05],[1.40,.05],[1.40,.700],[1.10,.735],[.60,.745],[.30,.700],[.16,.30]);
   blaze(t,side,{clip:false,drops:[[14,505,396,450,396,400,402,300,404],[14,634,411,580,408,530,414,480,424,430,428,300,425,180,438],[15,856,387,820,388,770,400,700,406,640,400,560,384],[8,790,420,740,420,680,426],[19,212,414,170,420,120,430,40,458],[13,700,378,640,378,580,372,480,372]]},red);
   // the red that comes back from the front wheel in long tongues, bright drops in it
   blaze(t,side,{sheet:[[[1158,540],[1158,414],[1050,414],[980,418],[900,424],[820,440],[812,470],[806,500],[720,520],[600,545]]],
    tongues:[[13,900,436,820,440,740,456,680,466,620,470,540,464],[20,870,488,780,480,700,484,600,484,500,492,400,502,330,494,250,486],[17,760,512,640,508,560,520,480,530,420,520,360,510,290,512,230,500,160,510,40,516]],
    drops:[[13,988,452,930,456,870,452,820,458,760,467,690,476],[8,984,503,930,502,870,508,790,516],[7,762,497,730,498,680,500],[9,522,502,470,508,420,508,370,498],[7,287,516,230,518,130,511]]},bright);});
  plan(()=>{for(const s of [1,-1]){const at=(x,y)=>{const [d,q]=lid(x,y);return [d,s*q];};
    blaze(t,at,{sheet:[[[1500,222],[1240,222],[1255,240],[1235,262],[1270,285],[1250,310],[1290,335],[1270,365],[1300,400],[1230,470],[1500,470]]],
     tongues:[[11,1290,236,1220,236,1165,244,1110,256],[12,1300,284,1245,280,1190,288,1130,300],[13,1320,330,1262,328,1200,336,1130,330],[14,1330,382,1250,378,1180,390,1110,384]],
     drops:[[12,1312,224,1260,220,1200,226,1130,224],[11,1370,252,1320,256,1270,250,1210,240,1140,228],[12,1216,260,1160,260,1090,262],[14,1290,272,1240,276,1190,288,1110,286],[13,1352,306,1300,306,1250,298,1190,306,1110,312],[12,1236,326,1190,316,1110,318],[14,1316,354,1260,352,1200,360,1110,356],[13,1376,386,1320,398,1260,392,1180,408,1100,410]]},{fire:W,hole:'paint',edge:[E,.016],rim:[E,.020]});}
   crest(t,4.42,0,.46,{fire:['#17181a',W],plate:'#17181a',line:'#efece2',ribbon:P,check:false,rows:[['40',-.225,.200,'#f3f0e6'],['ANNUAL',.030,.084,'#f3f0e6'],['22nd',.265,.130,'#f3f0e6','#17181a']]});});}),
 // pale line that parts into two licks on the door, the same cover with a plain ring.
 flashsider:[flashShow,flashPlain],
 // factory's sweep, a white wedge behind the door between two bright lines.
 nomad56:[({both,fill,word,line,c,X})=>{const S=d=>d-2.2105,B=l=>l.map((v,i)=>i%2?v:S(v)),R='#c82a18',w='#e4e0d8',st=(col,q)=>{c.strokeStyle=col;c.lineWidth=Math.abs(X(q)-X(0));c.lineJoin='round';c.stroke();};
  both(()=>{fill(R,...[[2.99,.965],[3.03,1.06],[5.0,1.06],[5.0,.420],[4.66,.380],[4.50,.500,4.30,.610,4.05,.680],[3.70,.745,3.40,.775,3.01,.790]].map(B));line(R,.022,[S(.30),.922],[S(2.99),.815]);
   for(const [col,o,q] of [[w,0,.018],[R,-.034,.014],[w,-.064,.008]]){fill('rgba(0,0,0,0)',...[[2.86,.700+o],[3.30,.735+o,3.80,.690+o,4.16,.580+o],[4.40,.500+o,4.52,.430+o,4.60,.340+o],[4.40,.500+o,4.16,.580+o,4.16,.580+o],[3.80,.690+o,3.30,.735+o,2.86,.700+o]].map(B));st(col,q);
    fill('rgba(0,0,0,0)',...[[.16,.790+o*.7],[.60,.900+o*.6,.95,.850+o*.7,1.22,.750+o],[1.34,.700+o,1.44,.720+o,1.52,.690+o],[1.44,.720+o,1.34,.700+o,1.22,.750+o],[.95,.850+o*.7,.60,.900+o*.6,.16,.790+o*.7]].map(B));st(col,q);}
   const P=[[1.52,.640],[1.70,.735,1.95,.755,2.20,.735],[2.45,.715,2.62,.660,2.98,.740],[2.86,.660,2.78,.620,2.80,.580],[2.90,.560,3.02,.580,3.12,.560],[2.96,.520,2.86,.470,2.84,.400],[2.70,.440,2.60,.420,2.48,.390],[2.20,.330,1.90,.360,1.62,.400],[1.54,.470,1.50,.560,1.52,.640]].map(B);fill(w,...P);st(w,.044);fill(R,...P);st('#1a1010',.007);
   word('ROAM ON',S(2.12),.535,.150,w,{slant:.4});});},
 ({both,fill,line})=>{const S=d=>d-2.2105,B=l=>l.map((v,i)=>i%2?v:S(v));both(()=>{fill('#e8e4da',...[[2.88,.770],[2.98,.940],[3.02,1.06],[5.0,1.06],[5.0,.610],[4.40,.690,3.60,.752,2.88,.770]].map(B));
   line('#cfd2d6',.018,[S(.10),.800],[S(1.5),.796],[S(2.88),.772],[S(3.7),.738],[S(4.3),.690],[S(4.95),.610]);line('#cfd2d6',.015,[S(2.88),.775],[S(2.98),.940],[S(3.02),1.04]);});}],
 // gold bands edged in white that run up the hood and along each flank, a square knot of bars on the hood's middle; 2: the same in red.
 whipcream:[['#c08f3e','#f0dcb0'],['#b41410','#f4d070']].map(([col,rim])=>t=>{
  const {flank,plan,cut,frame,disc,fill,c}=lay(t,2.327),patch=P=>frame(P,[{fill:col},{line:'rgba(60,10,8,.55)',w:.016},{line:rim,w:.008}]);
  // brackets: a thick stroke ahead that folds back into two arms, each drawn out to a point
  flank(()=>{patch([[3.080,.668],[1.620,.698],[1.380,.668],[1.270,.452],[1.500,.452],[3.060,.528],[1.650,.492],[1.490,.492],[1.580,.640],[1.700,.652]]);
   patch([[4.150,.800],[3.640,.940],[3.230,.968],[3.300,.830],[3.420,.815],[4.140,.785],[3.440,.836],[3.390,.900],[3.620,.905]]);
   cut('TURBINE',2.060,.905,.074,'#f6f2ea','rgba(60,8,8,.7)',.004,{slant:1,font:'900'});
   for(const s of [-1,1])for(let i=0;i<3;i++)for(let j=0;j<3;j++)fill((i+j)%2?'#efeee8':'#141416',...[[0,0],[1,0],[1,1],[0,1]].map(([u,v])=>[2.530+s*(.108+(i+u)*.029),.580+(j+v-1.5)*.031]));
   disc('#f1ede2',2.530,.600,.128);disc('#8c1010',2.530,.600,.117);disc('#17151a',2.530,.600,.090);cut('8th',2.530,.620,.078,'#f4f0e6',null,0);cut('NATIONALS',2.530,.554,.022,'#e8b04a',null,0);});
  plan(()=>{for(const s of [-1,1])patch([[1.080,.440],[.180,.385],[.150,.090],[.660,.070],[.270,.130],[.285,.330]].map(([d,x])=>[d,s*x]));glyph(patch,1.010,.92);});}),
 // chequers on the lid; 2: three bands along the flank and the lid.
 ghia:[t=>{
  const {flank,plan,fill,line,disc,trace,curve,blend,fire,cut,c}=lay(t,1.900);
  // fire off the front wheel: a yellow root down the edge of the arch, five tongues that turn orange and red as they run back; drops of the body's colour between them
  flank(()=>{const G=blend(.85,0,3.30,0,'#f8f02c',[.14,'#fbdc20'],[.34,'#f79a16'],[.56,'#ea5f1c'],[.80,'#d2431a'],[1,'#a82e12']),R='#c23410';
   const root=[[.800,.832],[1.000,.838],[1.240,.838],[1.330,.815],[1.280,.700],[1.330,.560],[1.300,.420],[1.340,.300],[1.260,.170],[1.080,.160],[1.060,.300],[1.010,.440],[.950,.560],[.880,.680],[.790,.790]];
   const licks=[[[[1.200,.790],[1.560,.800],[1.950,.768],[2.360,.815],[2.780,.775],[3.250,.800],[3.700,.760]],.105],[[[1.180,.700],[1.480,.675],[1.780,.720],[2.120,.645],[2.480,.700],[2.860,.660]],.110],[[[1.200,.545],[1.500,.520],[1.820,.560],[2.140,.485],[2.460,.520]],.105],[[[1.220,.390],[1.540,.352],[1.860,.395],[2.150,.330],[2.380,.350]],.100],[[[1.200,.235],[1.500,.205],[1.800,.235],[2.080,.200],[2.300,.215]],.085],
    [[[1.700,.735],[1.920,.700],[2.160,.735],[2.400,.690]],.050],[[[1.640,.440],[1.860,.420],[2.080,.450],[2.300,.415]],.048]];
   fire(root,licks,[{line:'#3a0c06',w:.034},{line:R,w:.022},{fill:G}]);
   c.save();c.globalCompositeOperation='destination-out';const holes=[[1.360,.772,.036,.42],[1.330,.622,.042,.40],[1.360,.470,.040,.40],[1.340,.310,.036,.38]].map(([d,y,r,l])=>curve([[d-r,y],[d-r*.5,y+r*.95],[d+r*.6,y+r],[d+l*.45,y+r*.45],[d+l,y+r*.1],[d+l*.45,y-r*.45],[d+r*.6,y-r],[d-r*.5,y-r*.95]],true));for(const p of holes)trace(p,{fill:'#000'});c.restore();for(const p of holes)trace(p,{line:R,w:.011});
   // a small mark on the quarter
   disc('#d8481a',3.850,.610,.046);disc('#f6c02a',3.850,.610,.028);cut('CHARITY',3.840,.520,.034,'#d8481a');});
  // the badge of the show on the lid, its flags to either side
  plan(()=>{const ring=(col,a,b)=>fill(col,...Array.from({length:48},(_,i)=>[.640+a*Math.cos(i*Math.PI/24),b*Math.sin(i*Math.PI/24)]));
   for(const s of [-1,1])for(let i=0;i<4;i++)for(let j=0;j<4;j++)fill((i+j)%2?'#efeee8':'#141416',...[[0,0],[1,0],[1,1],[0,1]].map(([u,v])=>[.560+(i+u)*.036,s*(.190+(j+v)*.034)]));
   ring('#e8e6de',.168,.262);ring('#b8240e',.156,.248);ring('#f0a81e',.122,.212);ring('#16161a',.108,.196);cut('8th',.590,0,.098,'#f4f2ea','#b8240e',.008,{turn:-Math.PI/2});cut('CHICAGO',.690,0,.040,'#f0a81e',null,0,{turn:-Math.PI/2});
   for(const s of [-1,1]){const p=curve([[.500,s*.030],[.470,s*.080],[.420,s*.110],[.455,s*.150],[.520,s*.160],[.545,s*.110]],true);trace(p,{fill:'#d8481a',line:'#f0a81e',w:.008});}});},
 ({both,top,fill})=>{const S=d=>d-1.900;both(()=>{for(const [y,h,col] of [[.640,.050,'#a81c18'],[.575,.030,'#d87818'],[.525,.018,'#1c3c64']])fill(col,[S(.32),y-.01],[S(1.4),y+.010,S(2.6),y+.010,S(3.98),y-.02],[S(3.98),y-.02-h],[S(2.6),y+.010-h,S(1.4),y+.010-h,S(.32),y-.01-h]);});
  top(()=>{for(const [x,w,col] of [[.05,.060,'#a81c18'],[.13,.036,'#d87818'],[.185,.020,'#1c3c64']])for(const s of [-1,1])fill(col,[S(.02),s*x],[S(1.24),s*x],[S(1.24),s*(x+w)],[S(.02),s*(x+w)]);});}],
 // 1: fine pale scrolls that fan out over the nose and the deck; 2: five-coloured daisies on the flanks, the nose and the deck.
 sandcrab:[t=>{
  // a sign-writer's scrolls on the lid and the tail, both halves alike
  const T=lay(t,1.365),{flank,plan,line,cut}=T,w='#ffe4ee';
  plan(()=>{for(const s of [-1,1]){const b=(q,...p)=>brush(T,p.map(([d,x])=>[d,s*x]),q,w);
    b(.030,[.980,.105],[.820,.058],[.640,.056],[.480,.095]);b(.040,[1.020,.350],[.920,.290],[.790,.165]);b(.026,[.930,.215],[.840,.180],[.730,.120]);
    for(const [k,q] of [[0,.030],[.034,.018],[.066,.013],[-.030,.014]])b(q,[.880-k*.4,.385+k*.5],[.740,.330+k],[.620,.235+k*1.1],[.540,.120+k*.4]);
    b(.026,[.930,.445],[.740,.402],[.560,.452],[.360,.430],[.215,.300]);b(.018,[.800,.480],[.600,.500],[.400,.480],[.250,.380]);b(.034,[.570,.590],[.520,.520],[.420,.452],[.330,.440]);b(.022,[.420,.610],[.390,.540],[.330,.480]);
    b(.016,[.600,.205],[.420,.262],[.230,.268],[.165,.215],[.215,.170],[.340,.190]);b(.014,[.560,.160],[.400,.215],[.250,.222],[.150,.165],[.190,.120],[.300,.140]);b(.014,[.480,.300],[.330,.335],[.200,.330],[.140,.275],[.180,.235]);
    b(.014,[.300,.120],[.180,.108],[.120,.070],[.150,.030],[.220,.035]);b(.012,[.230,.090],[.150,.060],[.115,0]);b(.016,[.800,.300],[.710,.160],[.670,0]);
    // the fan on the tail
    for(const [d,x,q,k] of [[2.420,.050,.030,.02],[2.440,.150,.034,.05],[2.480,.255,.030,.06],[2.550,.360,.030,.07],[2.640,.470,.026,.08],[2.740,.540,.020,.07]]){b(q,[2.885,.012+x*.10],[mixd(2.885,d,.45),x*.45+k],[d,x]);b(q*.45,[2.870,.020+x*.12],[mixd(2.885,d,.50),x*.62+k],[d+.02,x+.018]);}
    b(.018,[2.500,.410],[2.600,.300],[2.740,.250],[2.840,.300]);}
   line(w,.006,[2.90,0],[2.42,0]);});
  flank(()=>cut('SAND CRAB',1.600,.330,.050,w,null,0,{slant:1}));},
 ({both,top,fill})=>{const S=d=>d-1.365,f=(u,v,r,a,b)=>{const n=8,p=[];for(let i=0;i<48;i++){const t=i*Math.PI/24,k=r*(.80+.20*Math.abs(Math.cos(t*n/2))**.55);p.push([u+k*Math.cos(t),v+k*Math.sin(t)]);}fill(a,...p);fill(b,...Array.from({length:24},(_,i)=>[u+r*.44*Math.cos(i*Math.PI/12),v+r*.44*Math.sin(i*Math.PI/12)]));};
  both(()=>{f(S(1.560),.425,.128,'#d8e040','#5c98c8');f(S(.930),.420,.106,'#f088a8','#f0a820');});
  top(()=>{f(S(.700),0,.150,'#f4f4f0','#58a0d8');f(S(.330),.330,.110,'#f090a8','#58a0d8');f(S(.330),-.330,.110,'#e0e048','#f090a8');f(S(2.680),.240,.120,'#d8e040','#f0a820');f(S(2.680),-.240,.120,'#f4f4f0','#f0a820');});}],
 // fading from yellow through red to black.
 torino70:[t=>{const k=studio(t,{front:.920,wb:2.972,half:2.72,y:.84}),{flank,plan,fill,line,trace,curve}=k,K='#15130e',G='#cfcabc';
  // a black band that comes off the grille, over the front wheel and back to a point on the hip, a silver line under it; a second one low on the wing
  flank(()=>{const U=[[-.02,.700],[.16,.752],[.46,.786],[1.00,.798],[1.63,.788],[2.30,.754],[2.93,.710],[3.40,.684],[3.80,.668]],D=[[3.40,.674],[2.93,.692],[2.30,.722],[1.63,.732],[1.10,.728],[.78,.704],[.54,.650],[.42,.560],[.34,.440],[.30,.345]];
    trace((m,l,b)=>{curve(U)(m,l,b);curve([[3.80,.668],...D])((x,y)=>l(x,y),l,b);l(.24,.290);l(-.05,.290);},{fill:K});
    trace(curve([[3.80,.660],...D.map(([d,y])=>[d+.010,y-.014])]),{line:G,w:.0075});
    fill(K,[1.330,.352],[1.70,.350],[2.42,.342],[1.70,.322],[1.330,.314]);line(G,.006,[1.330,.303],[1.70,.311],[2.20,.327]);});
  // a flat black lid, the emblem of the meeting on the roof
  plan(()=>{const e=d=>.640+.075*Math.min(1,d/1.6);trace((m,l)=>{m(.110,-e(.1));for(const d of [.4,.8,1.2,1.66])l(d,-e(d));for(const d of [1.66,1.2,.8,.4,.11])l(d,e(d));},{fill:'#181713'});
    sealJ(k,2.780,0,.235,{flames:['#c8281a','#ee8a1e'],n:14,reach:.42,ring:'#121315',field:'#1a1b1e',edge:'#d8d6cc',words:[['22ND ANNUAL',-.62,.17,'#ee8a1e',null],['40',-.16,.62,'#f6f4ee',null],['YEARS',.28,.24,'#f6f4ee','#c8281a',.6],['LOS ANGELES',.62,.15,'#ee8a1e',null]]});});},
 ({both,fill})=>{const S=d=>d-2.406;both(()=>{for(const [col,o,l] of [['#f0c818',.030,.0],['#c81c10',.010,.10],['#17140c',-.012,.22]])fill(col,[S(.02+l*.3),.640+o],[S(.22),.722+o],[S(.7),.752+o,S(1.0),.748+o,S(1.3),.734+o],[S(2.2),.712+o*.8,S(2.9),.682+o*.5,S(3.72-l),.636+o*.3],[S(2.9),.664+o*.4,S(2.2),.688+o*.6,S(1.3),.706+o],[S(.7),.724+o,S(.5),.716+o,S(.22),.690+o]);});}],
 // 1: a pair of silver bands from end to end with a fine line beside them, a chequered hem at the front of the roof; 2: the same in blue.
 bird69:[...['#d4d2da','#1c4a9c'].map(col=>({top,fill,line})=>{const S=d=>d-2.2475;top(()=>{for(const s of [-1,1])for(const [a,b] of [[.620,1.500],[2.095,3.095],[3.905,4.640]]){fill(col,[S(a),s*.190],[S(b),s*.190],[S(b),s*.320],[S(a),s*.320]);line(col,.0055,[S(a),s*.338],[S(b),s*.338]);}
  for(let i=0;i<2;i++)for(let j=0;j<17;j++)if((i+j)%2){const x=-.2125+j*.025,a=2.140+i*.025;fill('rgba(40,30,60,.35)',[S(a),x],[S(a+.025),x],[S(a+.025),x+.025],[S(a),x+.025]);}});})],
 // 1: the hollow in the flank a shade lighter in a silver line, three small flames on the lid; 2: two broad stripes from end to end.
 mustang65:[({both,top,fill,line,word})=>{const S=d=>d-2.1915;
  both(()=>{const P=[[1.300,.722],[2.960,.722],[3.008,.704],[3.020,.660],[3.010,.530],[2.992,.480],[2.940,.462],[1.235,.462]].map(([d,y])=>[S(d),y]);fill('rgba(120,140,210,.30)',...P);line('#c4c8d4',.0070,...P,P[0]);});
  top(()=>{for(const [y,s] of [[-.150,.78],[0,1.05],[.150,.78]]){const f=(d,x)=>[S(1.020-d*s),y+x*s],P=[[0,-.030],[.040,-.064],[.110,-.070],[.180,-.046],[.240,-.052],[.330,-.016],[.270,-.010],[.300,.012],[.400,.022],[.300,.052],[.200,.046],[.140,.070],[.060,.066],[0,.030]].map(([d,x])=>f(d,x));fill('#c8ccd6',...P);fill('#a01018',...P.map(([d,x])=>[S(.990)+(d-S(.990))*.62,y+(x-y)*.55]));}
   line('#c8ccd6',.010,[S(1.090),-.230],[S(1.090),.230]);});},
 ({top,fill})=>{const S=d=>d-2.1915;top(()=>{for(const s of [-1,1])for(const [a,b] of [[.02,1.500],[1.980,3.060],[3.560,4.520]])fill('#20356c',[S(a),s*.050],[S(b),s*.050],[S(b),s*.230],[S(a),s*.230]);});}],
 // 1: a sheet of flame in outline that runs back from the front wheel along both flanks.
 samba:[({both,line})=>{const S=d=>d-2.120,K='rgba(255,226,236,.86)';
  // tongues [height at the root, tip d, tip y, half width, phase of the wave] and the round hollows between them [d]; one line round them all
  const T=[[1.022,3.260,1.040,.030,0],[.915,2.760,.985,.036,1.0],[.800,3.200,.870,.038,.3],[.685,2.640,.745,.036,1.3],[.570,2.960,.640,.036,.5],[.462,2.380,.500,.028,1.1]],H=[.420,1.980,1.560,1.940,1.500,1.840,1.420],p=[];
  T.forEach(([y,d,z,w,f],i)=>{const edge=(from,s,n)=>Array.from({length:n+1},(_,k)=>{const t=k/n,u=1-t,q=from+(d-from)*t;return [q,y+(z-y)*t+.030*(Math.sin(f+t*7.2)-Math.sin(f)*u-Math.sin(f+7.2)*t)*(1-.35*t)+s*w*u**.72];});
   const up=edge(H[i],1,26),lo=edge(H[i+1],-1,26).reverse();p.push(...up,...lo);
   if(T[i+1]){const a=lo.at(-1)[1],b=T[i+1][0]+T[i+1][3],r=(a-b)/2,x=H[i+1];for(let k=1;k<9;k++){const g=k/9*Math.PI;p.push([x-r*1.5*Math.sin(g),(a+b)/2+r*Math.cos(g)]);}}});
  both(()=>line(K,.0085,...p.map(([d,y])=>[S(d),y])));}],
 // 1: dark panels in the roof; a red line back along the waist and up over the roof, two more that part round the scoop; 2: the same in gold.
 hotbird:[...['#d8301c','#dca63a'].map(R=>({both,top,line,fill})=>{const S=d=>d-2.373,K='#08090b';
  top(()=>{for(const s of [-1,1]){fill(K,[S(2.360),s*.105],[S(2.985),s*.105],[S(2.985),s*.640],[S(2.360),s*.640]);line('#8a8378',.0040,[S(2.360),s*.640],[S(2.360),s*.105],[S(2.985),s*.105],[S(2.985),s*.640]);
    line(R,.021,[S(1.640),s*.262],[S(1.180),s*.262],[S(1.040),s*.240],[S(.860),s*.170],[S(.640),s*.060],[S(.300),s*.026]);}
   fill(R,[S(3.196),-.660],[S(3.252),-.660],[S(3.252),.660],[S(3.196),.660]);});
  both(()=>{const p=[[1.180,.764],[1.700,.782],[2.300,.792],[2.900,.798],[3.060,.812],[3.160,.850],[3.214,.920],[3.232,1.020],[3.226,1.210]];line(R,.026,...p.map(([d,y])=>[S(d),y]));
   line(R,.006,[S(1.480),.712],[S(1.700),.706],[S(1.600),.574],[S(1.480),.544],[S(1.480),.712]);});})],
 // 1: a chequered band down the roof and the lid, a shade lighter than the paint; 2: a three-coloured stripe over the hip of each flank.
 goat69:[t=>{const {flank,plan,fill,line,fire}=studio(t,{front:.970,wb:2.845,rake:-.012,half:2.70,y:.90}),G='rgba(82,16,0,.36)',E='rgba(255,196,120,.10)';
  // ghost flames, a shade darker than the dye: back from the nose over the lid, from the front wheel along the doors; a faint chequer down the roof
  flank(()=>fire([[.02,.60],[.30,.70],[.70,.78],[1.30,.76],[1.44,.60],[1.40,.46],[1.20,.72],[.80,.80],[.45,.66],[.30,.46],[.06,.44]],[[[[1.10,.74],[1.60,.80],[2.10,.72],[2.70,.78],[3.30,.72]],.10],[[[1.30,.66],[1.80,.64],[2.30,.56],[2.80,.63],[3.36,.58]],.11],[[[1.36,.54],[1.80,.48],[2.30,.42],[2.75,.46],[3.10,.41]],.10],[[[1.40,.42],[1.70,.36],[2.10,.34],[2.45,.37]],.07],[[[3.60,.82],[4.00,.84],[4.40,.76],[4.90,.80]],.07]],[{fill:G},{line:E,w:.005}]));
  plan(()=>{for(const s of [-1,1])fire([[.06,s*.10],[.06,s*.62],[.30,s*.66],[.34,s*.40],[.24,s*.16]],[[[[.22,s*.20],[.55,s*.27],[.85,s*.18],[1.20,s*.24]],.10],[[[.24,s*.38],[.62,s*.46],[1.00,s*.38],[1.46,s*.47]],.12],[[[.22,s*.56],[.60,s*.62],[.95,s*.58],[1.30,s*.66]],.09]],[{fill:G},{line:E,w:.005}]);
   const n=18,a=2.36,b=3.24,u=(b-a)/n;for(let i=0;i<n;i++)for(let j=0;j<6;j++){const f=Math.min(1,(i+1)/4,(n-i)/4);fill((i+j)%2?`rgba(255,214,140,${(.26*f).toFixed(3)})`:`rgba(70,14,0,${(.26*f).toFixed(3)})`,[a+i*u,-.147+j*.049],[a+i*u+u,-.147+j*.049],[a+i*u+u,-.098+j*.049],[a+i*u,-.098+j*.049]);}
   for(const s of [-1,1])for(const [q,w] of [[.205,.010],[.235,.005]])line('rgba(74,14,0,.34)',w,[2.32,s*q],[3.28,s*q]);});},
 ({both,line})=>{const S=d=>d-2.3925,P=[[.760,.800],[1.500,.842],[2.300,.846],[2.900,.850],[3.300,.872],[3.640,.892],[4.000,.884],[4.400,.860]].map(([d,y])=>[S(d),y]);
  both(()=>{for(const [o,col,w] of [[.018,'#e8a21a',.018],[0,'#1c1c20',.012],[-.018,'#c8261c',.018]])line(col,w,...P.map(([d,y],i)=>[d,y+o*(i===0||i===P.length-1?.25:1)]));});}],
 // 1: a line along the crease of the hull.
 signtruck:[signShow],
 // 1: a line along the crease of the hull.
 vendtruck:[({both,line})=>{const S=d=>d-2.120;
  both(()=>{const p=[[.300,.834]];for(const c of [.960,3.280])for(let i=0;i<=16;i++){const q=-.300+i*.0375;p.push([c+q,Math.max(.834,.379+Math.sqrt(.545*.545-q*q))]);}p.push([4.150,.834]);line('#e04030',.0070,...p.map(([d,y])=>[S(d),y]));line('#e04030',.0050,[S(2.700),1.010],[S(4.120),1.010]);});}],
 // 1: a pale line along the crease of the hull.
 ramptruck:[({both,line})=>{const S=d=>d-2.120;
  both(()=>{const p=[[.300,.834]];for(const c of [.960,3.280])for(let i=0;i<=16;i++){const q=-.300+i*.0375;p.push([c+q,Math.max(.834,.379+Math.sqrt(.545*.545-q*q))]);}p.push([4.150,.834]);line('#ece8ee',.0070,...p.map(([d,y])=>[S(d),y]));line('#ece8ee',.0050,[S(2.600),1.010],[S(4.120),1.010]);});}],
 // 1: a yellow line along the crease of the hull.
 racetruck:[({both,line})=>{const S=d=>d-2.120;
  both(()=>{const p=[[.300,.834]];for(const c of [.960,3.280])for(let i=0;i<=16;i++){const q=-.300+i*.0375;p.push([c+q,Math.max(.834,.379+Math.sqrt(.545*.545-q*q))]);}p.push([4.150,.834]);line('#f0d020',.0070,...p.map(([d,y])=>[S(d),y]));line('#f0d020',.0060,[S(2.600),1.010],[S(4.150),1.010],[S(4.150),.834]);line('#f0d020',.0060,[S(.300),.834],[S(.180),1.004],[S(1.640),1.004]);});}],
 // 1: a pair of red pinstripes along the crease of the hull that fork behind the front wheel.
 towtruck:[({both,line,fill})=>{const S=d=>d-2.120;
  both(()=>{const run=(k,a,b)=>{const p=[[a,.830+k]];for(const c of [.960,3.280])for(let i=0;i<=16;i++){const q=-.300+i*.0375;p.push([c+q,Math.max(.830,.375+Math.sqrt(.545*.545-q*q))+k]);}p.push([b,.830+k]);return p.map(([d,y])=>[S(d),y]);};
   line('#e02418',.0085,...run(.004,.300,4.150));line('#e02418',.0055,...run(.034,.340,4.120));
   fill('#e02418',[S(1.62),.906],[S(2.10),.914],[S(2.66),.900],[S(2.95),.930],[S(2.62),.886],[S(2.10),.888]);});}],
 // 1: two words in gold with an eight-pointed badge between them, a number by the tail, gold panels on the bonnet.
 chief:[({word,disc,both,top,fill,flipped})=>{const S=d=>d-2.4075;
  both(()=>{const f=flipped();word(f?'DEPT':'FIRE',S(1.900),.640,.150,'#f0c41c',{squash:1.12});word(f?'FIRE':'DEPT',S(2.900),.640,.150,'#f0c41c',{squash:1.12});word('11',S(4.690),.690,.110,'#f0c41c',{squash:1.1});
   const o=[S(2.400),.640],arm=q=>{const c=Math.cos(q),s=Math.sin(q),f=(u,v)=>[o[0]+u*c-v*s,o[1]+u*s+v*c];return [f(.020,-.036),f(.066,-.062),f(.104,-.074),f(.116,0),f(.104,.074),f(.066,.062),f(.020,.036)];};
   for(let i=0;i<4;i++)fill('#f2efe6',...arm(i*Math.PI/2));disc('#8a0812',...o,.056);disc('#f2efe6',...o,.048);word('1',...o,.066,'#1a1a1e',{squash:1.1});});
  top(()=>{for(const s of [-1,1])fill('#efb818',[S(.420),s*.125],[S(1.470),s*.110],[S(1.470),s*.400],[S(.420),s*.385]);});}],
 // 1: a fire behind the front wheels that licks back over the doors, orange with a yellow heart and dark gaps in it.
 openfire:[({both,fill})=>{const S=d=>d-2.389;
  // a tongue of fire: a line through points, how broad it is at its root, one colour inside the other
  const lick=(P,w,L)=>{const n=P.length-1,at=t=>{const i=Math.min(n-1,Math.floor(t)),u=t-i,[a,b,c,d]=[P[Math.max(0,i-1)],P[i],P[i+1],P[Math.min(n,i+2)]];return [0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*u+(2*a[j]-5*b[j]+4*c[j]-d[j])*u*u+(3*b[j]-a[j]-3*c[j]+d[j])*u**3));},m=n*7,c=Array.from({length:m+1},(_,k)=>at(k/m*n));
   for(const [ink,k,e] of L){const q=c.slice(0,Math.round(m*e)+1),z=q.length-1,o=q.map((p,i)=>{const a=q[Math.max(0,i-1)],b=q[Math.min(z,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1,h=w*k*Math.min(1,(i+.15)/(z*.09))**.5*(1-i/z)**.8*(1+.45*Math.sin(i/z*Math.PI*1.7));return [p,-(b[1]-a[1])/s*h,(b[0]-a[0])/s*h];});
    fill(ink,...o.map(([p,x,y])=>[S(p[0]+x),p[1]+y]),...o.reverse().map(([p,x,y])=>[S(p[0]-x),p[1]-y]));}};
  both(()=>{const F=[[[[2.125,.812],[2.34,.838],[2.60,.806],[2.88,.846],[3.18,.822],[3.42,.862]],.030],[[[2.130,.752],[2.36,.738],[2.56,.768],[2.76,.744],[2.96,.772],[3.10,.806]],.027],[[[2.125,.688],[2.38,.700],[2.66,.652],[2.94,.698],[3.20,.682],[3.40,.738]],.030],[[[2.140,.622],[2.38,.628],[2.58,.592],[2.78,.618],[2.92,.652]],.026],[[[2.150,.556],[2.44,.538],[2.72,.560],[2.98,.532],[3.20,.560],[3.38,.622]],.027],
     [[[2.50,.716],[2.70,.700],[2.84,.712],[2.872,.738],[2.830,.752],[2.795,.738]],.015],[[[2.74,.628],[2.96,.606],[3.12,.622],[3.160,.650],[3.115,.668],[3.075,.652]],.016],[[[2.40,.866],[2.62,.862],[2.76,.880],[2.92,.876]],.012],[[[2.42,.500],[2.62,.506],[2.80,.496],[2.96,.504]],.011],[[[3.00,.800],[3.14,.776],[3.26,.786],[3.34,.806]],.013],[[[3.02,.560],[3.16,.590],[3.30,.592],[3.40,.640]],.012]];
   for(const [P,w] of F)lick(P,w,[['#c84a08',1.28,1]]);for(const [P,w] of F)lick(P,w,[['#f08a10',1,.97],['#fcc824',.58,.86]]);});}],
 // 1: a number in a cream disc on each door, a pair of white bands over the left of the car, on the roof and both ends.
 // 1: black bands edged in silver along the top; on the door a glass globe of sweets on its red stand, a year and a name.
 nitty:[t=>{const k=studio(t,{front:.860,wb:2.819,rake:-.014,half:2.70,y:1.05}),{flank,plan,fill,line,trace,curve,cut,disc}=k,K='#121216',G='#c4c8cd',W='#f6f3ea',R='#cf1a22';
  plan(()=>{for(const s of [-1,1]){fill(K,[1.350,s*.060],[4.800,s*.060],[4.800,s*.300],[1.350,s*.300]);for(const x of [.045,.315])fill(G,[1.350,s*(x-.013)],[4.800,s*(x-.013)],[4.800,s*(x+.013)],[1.350,s*(x+.013)]);fill(G,[1.350,s*.342],[4.800,s*.342],[4.800,s*.354],[1.350,s*.354]);}});
  flank(()=>{const x=2.090,y=.700,ball=[['#e8302c',-.085,-.070],['#2c6cd8',-.030,-.095],['#f2f0e8',.030,-.080],['#f08a1c',.085,-.065],['#38a44c',-.110,-.015],['#f4d020',-.055,-.035],['#e8302c',.005,-.030],['#2c6cd8',.060,-.015],['#d848a0',.112,-.005],['#f08a1c',-.085,.040],['#f2f0e8',-.025,.025],['#38a44c',.035,.032],['#f4d020',.090,.050],['#d848a0',-.045,.080],['#e8302c',.015,.085]];
   // (the stand, the globe, the sweets, a light on the glass)
   trace(curve([[x-.085,y-.120],[x+.085,y-.120],[x+.112,y-.225],[x+.165,y-.300],[x-.165,y-.300],[x-.112,y-.225]],true),{line:K,w:.030});disc(K,x,y,.186);
   trace((m,l)=>{m(x-.085,y-.120);l(x+.085,y-.120);l(x+.108,y-.225);l(x+.160,y-.295);l(x-.160,y-.295);l(x-.108,y-.225);l(x-.085,y-.120);},{fill:R});line(G,.012,[x-.100,y-.232],[x+.100,y-.232]);disc(G,x,y-.262,.018);
   disc(W,x,y,.172);disc('#cfe0ea',x,y,.160);for(const [c,a,b] of ball){disc(K,x+a,y+b,.0325);disc(c,x+a,y+b,.0275);disc('rgba(255,255,255,.55)',x+a-.008,y+b+.010,.008);}
   line('rgba(255,255,255,.75)',.014,[x-.120,y+.075],[x-.085,y+.115],[x-.040,y+.138]);fill(R,[x-.075,y+.160],[x+.075,y+.160],[x+.055,y+.196],[x-.055,y+.196]);
   cut('09',2.560,.690,.250,W,K,.026,{slant:1,squash:1.02});cut('GRITTY',2.560,.500,.082,K,null,0,{slant:1,squash:1.1});
   // side lamps
   fill(K,[.215,.628],[.375,.628],[.375,.562],[.215,.562]);fill('#f08a18',[.226,.618],[.364,.618],[.364,.572],[.226,.572]);fill(K,[4.450,.690],[4.610,.690],[4.610,.624],[4.450,.624]);fill('#d01c1c',[4.461,.680],[4.599,.680],[4.599,.634],[4.461,.634]);});}],
 // 1: a number in a pale disc on the door, flames in a fine silver line that run back from the front wings.
 weevil:[t=>{
  const {flank,plan,trace,curve,disc,cut}=lay(t,1.718),G='#f3b6e0',B='rgba(255,196,236,.20)',D='rgba(70,0,50,.55)';
  // ghost flames: a pale line round a breath of colour, over the front wing, the door and the quarter, with a hook at each end of the roof
  const F=[[[.930,.900],[1.060,.985],[1.260,.975],[1.420,.925],[1.560,.935],[1.720,.975],[1.900,.965],[2.080,.905],[2.260,.905],[2.420,.945],[2.250,.880],[2.090,.850],[1.930,.885],[1.830,.880],[1.800,.830],[1.860,.795],[2.040,.800],[2.200,.770],[2.330,.705],[2.170,.735],[2.030,.735],[1.900,.710],[1.850,.655],[1.900,.605],[2.050,.605],[2.230,.560],[2.330,.495],[2.170,.530],[2.000,.545],[1.850,.520],[1.700,.450],[1.500,.425],[1.330,.455],[1.180,.440],[1.105,.470],[1.180,.500],[1.300,.510],[1.350,.555],[1.310,.600],[1.180,.590],[1.060,.560],[.990,.600],[1.060,.640],[1.210,.655],[1.260,.705],[1.210,.755],[1.080,.735],[.960,.690],[.880,.730]],
   [[.330,.700],[.420,.752],[.540,.762],[.650,.735],[.760,.670],[.700,.660],[.620,.690],[.560,.678],[.585,.640],[.500,.690],[.410,.705]],
   [[2.560,.880],[2.700,.955],[2.840,.960],[2.960,.920],[3.060,.930],[3.170,.985],[3.080,.890],[2.960,.870],[2.880,.890],[2.820,.865],[2.860,.820],[2.740,.880],[2.640,.890]],
   [[1.300,1.330],[1.400,1.415],[1.520,1.455],[1.640,1.450],[1.760,1.480],[1.860,1.470],[1.740,1.440],[1.620,1.415],[1.500,1.420],[1.400,1.380]],
   [[2.560,1.300],[2.680,1.330],[2.800,1.300],[2.920,1.330],[3.020,1.400],[2.950,1.290],[2.830,1.240],[2.720,1.270]]];
  flank(()=>{for(const f of F){const p=curve(f,true);trace(p,{fill:B,line:D,w:.026});trace(p,{line:G,w:.012});}
   disc(D,1.545,.700,.190);disc('#ecd9e6',1.545,.700,.178);cut('4',1.545,.695,.235,'#1c1620',null,0,{squash:1.12,font:'900',face:'Georgia, "Times New Roman", serif'});});
  plan(()=>{for(const s of [1,-1])for(const f of [[[.60,.300],[.74,.335],[.88,.318],[.99,.350],[.90,.285],[.78,.280],[.68,.300]],[[2.30,.060],[2.44,.120],[2.60,.105],[2.76,.160],[2.66,.070],[2.52,.040],[2.40,.060]],[[2.20,.260],[2.36,.320],[2.52,.300],[2.70,.350],[2.58,.255],[2.42,.235],[2.30,.255]]]){const p=curve(f.map(([d,x])=>[d,s*x]),true);trace(p,{fill:B,line:D,w:.020});trace(p,{line:G,w:.010});}});}],
 // 1: a black band under the name; the flames over it and the two rules are cut out in road09r.js.
 coe38:[coeShow(true),coeShow(false)], // 1: black scallops along the flank with a spear of the body colour between them, a black wedge under each fin, black panels on both lids.
 eldo59:[({both,top,fill})=>{const S=d=>d-2.511,K='#0b0b0d',F=(a,b)=>[S(a),b];
  both(()=>{
   fill(K,F(.16,.700),[S(.30),.760,S(.90),.775,S(1.70),.782],[S(2.40),.788,S(2.90),.780,S(3.30),.758],[S(3.90),.726,S(4.60),.630,S(5.34),.500],[S(5.44),.470,S(5.46),.400,S(5.30),.352],F(4.60,.352),[S(4.54),.352,S(4.60),.500,S(4.50),.512],F(3.64,.512),[S(3.54),.512,S(3.60),.345,S(3.50),.345],F(1.66,.345),[S(1.50),.345,S(1.34),.470,S(1.315),.555],[S(1.75),.545,S(2.40),.590,S(2.96),.700],[S(2.20),.690,S(1.40),.690,S(.80),.672],[S(.56),.664,S(.36),.670,S(.16),.700]);
   fill(K,F(3.50,.885),[S(3.90),.905,S(4.20),.940,S(4.62),.955],[S(4.50),.925,S(4.52),.890,S(4.66),.868],[S(4.30),.880,S(3.90),.868,S(3.50),.885]);});
  top(()=>{for(const m of [-1,1]){const T=(d,x)=>[S(d),m*x];
   // the bonnet: two lobes a side, drawn to points at the front corners and split by a spear from the cowl
   fill(K,T(1.27,.045),T(.24,.045),[S(.20),m*.045,S(.19),m*.060,S(.21),m*.090],[S(.34),m*.24,S(.60),m*.320,S(1.27),m*.330]);
   fill(K,T(1.27,.360),[S(.80),m*.360,S(.44),m*.330,S(.22),m*.250],T(.20,.500),[S(.24),m*.590,S(.40),m*.630,S(1.27),m*.655]);
   // the boot: two panels a side
   fill(K,T(4.42,.050),T(5.44,.050),[S(5.50),m*.050,S(5.50),m*.110,S(5.46),m*.170],[S(5.44),m*.290,S(5.36),m*.300,S(5.24),m*.310],[S(4.90),m*.320,S(4.64),m*.290,S(4.42),m*.220]);
   fill(K,T(4.42,.300),[S(4.70),m*.345,S(4.95),m*.360,S(5.24),m*.350],[S(5.38),m*.350,S(5.46),m*.380,S(5.44),m*.460],[S(5.44),m*.560,S(5.38),m*.580,S(5.24),m*.585],T(4.50,.600),[S(4.42),m*.600,S(4.42),m*.560,S(4.42),m*.520]);
   // a thin blade on each front wing
   fill(K,T(.30,.900),[S(.70),m*.900,S(1.20),m*.915,S(1.70),m*.930],[S(1.20),m*.880,S(.70),m*.850,S(.30),m*.900]);}});}],
 // 1: red over the back half of the flank, drawn forward in tongues with a silver edge; a red panel above the belt with made-up lettering; a red strip along the roof.
 decovan:[({both,top,fill,line,word})=>{const S=d=>d-2.250,R='#c01424',G='#c4c8ce',W='#eef0f2',F=(a,b)=>[S(a),b];
  both(()=>{
   // (a tongue: from (a, y) forward to a round drop at (b, z), thin just behind it)
   const drop=(a,y,b,z,w,q)=>{const n=26,mid=t=>[mixd(a,b,t),mixd(y,z,smoothd(t))+.020*Math.sin(t*Math.PI*2)],wide=t=>t<.55?mixd(w,q*.50,smoothd(t/.55)):q*(.50+.50*smoothd((t-.55)/.30))*Math.sqrt(Math.max(0,1-Math.max(0,(t-.84)/.16)**2)),e=k=>Array.from({length:n+1},(_,i)=>{const t=i/n,[d,v]=mid(t);return F(d,v+k*wide(t)/2);});return [...e(1),...e(-1).reverse()];};
   const body=run([F(5.10,1.200),F(2.60,1.196),[S(2.44),1.190,S(2.66),1.120,S(2.62),1.060],[S(2.60),1.000,S(2.90),.960,S(2.94),.880],[S(2.98),.800,S(3.00),.700,S(3.00),.470],[S(3.30),.420,S(3.60),.360,S(3.90),.420],[S(4.04),.450,S(4.10),.440,S(4.30),.390],F(5.10,.335)]);
   const all=[body,drop(2.86,1.150,1.44,1.150,.150,.084),drop(2.80,1.120,2.02,1.075,.140,.074),drop(2.96,1.050,1.74,.985,.160,.090),drop(3.00,.930,2.10,.850,.150,.092),drop(3.02,.830,2.40,.750,.130,.080)];
   for(const q of all)line(G,.030,...q,q[0]);for(const q of all)fill(R,...q);
   {const q=drop(5.10,.330,4.02,.395,.060,.060);line(G,.024,...q);fill(R,...q);}
   line(G,.012,F(5.05,1.262),F(1.45,1.262),F(1.10,1.235));
   const P=[F(2.300,1.690),F(4.060,1.690),F(4.140,1.640),F(4.270,1.440),F(2.480,1.440),F(2.380,1.500)];fill(R,...P);line(G,.009,...P,P[0]);
   word('NIGHT FREIGHT',S(3.300),1.590,.120,W,{slant:.2});fill(W,F(2.720,1.505),F(3.880,1.505),F(3.850,1.462),F(2.750,1.462));word('coast to coast 09',S(3.300),1.484,.038,'#14161a');});
  top(()=>{fill(R,[S(1.50),-.34],[S(4.06),-.34],[S(4.06),.34],[S(1.50),.34]);});}],
 // 1: cream below a line that dips at the door, a dark and a pale thread along it; two white bands down the lid and the boot, each in a thin frame; a made-up sun on the roof.
 camaro70:[t=>{const k=studio(t,{front:.830,wb:2.743,half:2.42,y:.80}),{flank,plan,fill,line,trace,curve,cut}=k,W='#efead8',P='#f6f6f3',K='#171a22';
  // cream below the waist; over its edge a black line, a cream one, one in the colour of the car
  const L=[[-.06,.744],[.30,.780],[.80,.803],[1.60,.822],[2.40,.822],[2.95,.826],[3.30,.846],[3.75,.852],[4.20,.832],[4.72,.798]],o=e=>L.map(([d,y])=>[d,y+e]);
  flank(()=>{trace((m,l,b)=>{curve(L)(m,l,b);l(4.72,.02);l(-.06,.02);},{fill:W});
   reveal(k,()=>trace(curve(o(-.046)),{line:'#000',w:.013}));trace(curve(o(-.012)),{line:K,w:.013});trace(curve(o(.010)),{line:P,w:.010});
   for(const s of [-1,1])line('#c81e18',.022,[1.490-s*.034,.566],[1.490+s*.034,.496]);cut('coast',1.352,.534,.046,K,null,0,{slant:1,squash:1.05});});
  // two broad white stripes on the lid and the boot, each in a fine line of its own; the emblem of the meeting on the roof
  plan(()=>{for(const s of [1,-1])for(const [a,b,g] of [[.150,1.470,.030],[3.985,4.500,0]]){const q=(d,x)=>[d,s*x];
    fill(P,q(a,.070),q(b,.070),q(b,.335+g),q(a,.300));line(P,.013,q(b,.040),q(a-.030,.040),q(a-.030,.332),q(b,.368+g));}
   sealJ(k,2.500,0,.262,{flames:['#ee7a1c','#1a2f8c'],n:18,reach:.34,ring:'#15171c',field:'#24499e',edge:'#e8782a',words:[['23RD ANNUAL',-.52,.17,'#f08a30',null],['COLLECTORS',-.10,.27,'#f6f4ec','#14161a',.35],['CONVENTION',.24,.27,'#f6f4ec','#14161a',.35],['Los Angeles',.55,.19,'#f2c890',null,0,{slant:1,font:'700'}]]});});}],
 // 1: bone from the cowl to the door's front edge, with flames that lick back over the door from it; a small made-up word.
 bonerod:[({both,fill,line,word})=>{const S=d=>d-1.790,W='#eeeae0',K='#17130c',F=(a,b)=>[S(a),b];
  // (a tongue from the root (d, y): l long, w thick, wandering by h, thin at its end)
  const tongue=(d,y,l,w,h)=>{const n=16,r=k=>Array.from({length:n+1},(_,i)=>{const t=i/n;return F(d+l*t,y+h*Math.sin(t*4.6)*(.3+.7*t)+k*w*.5*(1-t)**.8*(1+.35*Math.sin(t*6)));});return [...r(1),...r(-1).reverse()];};
  both(()=>{fill(W,F(1.50,.985),F(1.760,.985),F(1.800,.93),F(1.790,.62),F(1.800,.29),F(1.50,.29));
   for(const q of [[1.770,.905,.40,.130,.030],[1.770,.775,.26,.120,.026],[1.770,.640,.46,.140,.034],[1.770,.500,.28,.120,.026],[1.770,.370,.44,.130,.028]]){const p=tongue(...q);fill(W,...p);line(K,.005,...p.slice(3,-3));}
   word('rattle',S(2.400),.640,.060,W,{slant:.3});});}],
 // 1: a black bonnet with two grey stripes along it, that stop short of the nose.
 camino80:[({top,fill})=>{const S=d=>d-2.510;top(()=>{for(const s of [1,-1]){fill('#08090b',[S(.10),0],[S(.10),s*.640],[S(.80),s*.690],[S(1.43),s*.700],[S(1.43),0]);fill('#5a5e66',[S(.10),s*.070],[S(.10),s*.190],[S(1.43),s*.210],[S(1.43),s*.070]);}});}],
 // 1: white below a line along the flank and round both wheels, a black bonnet, small made-up words. 2: the same with black for white.
 duster:[a=>dusty(a,'#eef0f2','#8c9098'),a=>dusty(a,'#0c0d10','#c8ccd2')],
 // 1: brown and gold stripes over the engine cover, spikes in gold on the nose, a dark panel along the door with a gold line, three cups and a wisp of steam. 2: the cups alone.
 tribaby:[({both,top,fill,line})=>{const S=d=>d-2.020,Y='#e8b050',B='#5a2a08';
  both(()=>{fill(B,[S(1.10),.810],[S(1.22),.700],[S(1.60),.690],[S(2.30),.756],[S(2.37),.500],[S(1.26),.500]);line(Y,.009,[S(1.10),.810],[S(1.22),.700],[S(1.60),.690],[S(2.30),.756],[S(2.37),.500],[S(1.26),.500],[S(1.10),.810]);
   fill(B,[S(2.42),.560],[S(2.32),.985],[S(2.98),.965],[S(2.80),.840],[S(2.70),.680]);line(Y,.009,[S(2.42),.560],[S(2.32),.985],[S(2.98),.965],[S(2.80),.840],[S(2.70),.680],[S(2.42),.560]);cups({fill,line},S,Y);});
  top(()=>{for(const s of [1,-1]){for(const [a,b] of [[0,.100],[.190,.300]])fill(B,[S(2.36),s*a],[S(2.36),s*b],[S(3.50),s*b*.92],[S(3.50),s*a*.92]);for(const x of [.120,.170,.320])line(Y,.010,[S(2.36),s*x],[S(3.50),s*x*.92]);
   for(const [x,a,b] of [[.060,.42,1.02],[.180,.44,.94],[.300,.48,.84]]){fill(Y,[S(a),s*(x-.006)],[S(a),s*(x+.006)],[S(b),s*x*1.12]);line(Y,.007,[S(a+.10),s*x],[S(a+.02),s*(x+.045)],[S(a-.06),s*(x+.055)]);}}});
 },({both,fill,line})=>{const S=d=>d-2.020;both(()=>cups({fill,line},S,'#f2e2b8'));}],
 // 1: a coach line in two blues along the flank, the crew's name over it, a blue band with white squares down the middle of the roof and the hatch. 2: the same in cream.
 pitcrew:['#1c3ea8','#f0ead6'].map((K,i)=>({both,top,line,fill,word})=>{const S=d=>d-2.149,P=i?'#e0b040':'#8fb4f0',U=i?'#1a1c22':'#f4f4f0';
  both(()=>{for(const [c,w,o] of [[P,.030,0],[K,.014,0]])line(c,w,[S(.06),.620+o],[S(.34),.742],[S(.62),.790],[S(1.20),.780],[S(1.36),.600],[S(2.86),.600],[S(3.02),.780],[S(3.70),.800],[S(4.02),.760],[S(4.24),.620]);
   word('PIT CREW',S(2.020),.735,.142,K);word('box 71',S(3.840),.700,.050,K,{slant:.3});});
  top(()=>{for(const s of [1,-1]){for(const [a,b] of [[1.40,2.88],[2.94,4.10],[.02,.40]]){fill(K,[S(a),0],[S(a),s*.066],[S(b),s*.066],[S(b),0]);line(P,.010,[S(a),s*.076],[S(b),s*.076]);}
   for(let d=1.50;d<4.05;d+=.128)if(d<2.80||d>3.00)fill(U,[S(d),0],[S(d),s*.024],[S(d+.048),s*.024],[S(d+.048),0]);}});}).concat((({both,top,line,fill,disc})=>{const S=d=>d-2.149,q=l=>l.map((v,i)=>i%2?v:S(v));const K='#120c18',R='#d01c1c',B='#2050d0',a=[200,124,16],b=[92,28,152];
  // the charity car of 2009: plate that turns from gold to purple, a web over its roof with a red and a blue spider
  const shade=t=>'#'+a.map((v,i)=>Math.round(v+(b[i]-v)*t).toString(16).padStart(2,'0')).join('');
  both(()=>{for(let j=0;j<16;j++){const y=.30+j*.042;fill(shade(j/16),...[[-.1,y],[4.40,y],[4.40,y+.044],[-.1,y+.044]].map(q));}
   const c=[2.02,.700];for(let j=0;j<10;j++){const t=j*Math.PI/5+.2;line(K,.008,q(c),q([c[0]+.80*Math.cos(t),c[1]+.42*Math.sin(t)]));}for(const r of [.25,.50,.75,1])line(K,.007,...Array.from({length:21},(_,j)=>{const t=j*Math.PI/10+.2,w=r*(j%2?.90:1);return q([c[0]+.80*w*Math.cos(t),c[1]+.42*w*Math.sin(t)]);}));});
  const spider=(d,x,r,C)=>{for(const k of [-1,1])for(let j=0;j<4;j++){const u=(j-1.5)*.55;line(K,r*.16,[S(d),x],[S(d+r*u*1.5),x+k*r*1.3],[S(d+r*u*2.6),x+k*r*2.2]);}disc(C,S(d+r*.5),x,r);disc(C,S(d-r*.75),x,r*.56);line('#f4e8c0',r*.14,[S(d+r*.1),x],[S(d+r*.95),x]);};
  top(()=>{fill(shade(.15),[S(-.1),-.95],[S(-.1),.95],[S(.10),.95],[S(.10),-.95]);for(let j=0;j<24;j++){const t=.10+j*.06;fill(shade(.10+j*.036),[S(t),-.95],[S(t),.95],[S(t+.062),.95],[S(t+.062),-.95]);}
   for(let j=0;j<12;j++){const t=j*Math.PI/6;line(K,.009,[S(2.35),0],[S(2.35+1.5*Math.cos(t)),.75*Math.sin(t)]);}for(const r of [.2,.4,.6,.8,1])line(K,.008,...Array.from({length:25},(_,j)=>{const t=j*Math.PI/12,w=r*(j%2?.90:1);return [S(2.35+1.5*w*Math.cos(t)),.75*w*Math.sin(t)];}));spider(1.86,-.12,.105,R);spider(2.72,.14,.105,B);});})),
 // 1: a small made-up signature on the wing ahead of the door.
 sugarcad:[({both,word})=>{const S=d=>d-2.485;both(()=>{word('two lumps',S(1.560),.900,.066,'#f1efea',{slant:.3});});}],
 // 1: a small made-up signature low on the tub.
 redbaron:[({both,word})=>{const S=d=>d-1.45;both(()=>{word('triplane',S(1.660),.520,.062,'#f1efea',{slant:.3});});}],
 // 1: flames in cream with a yellow edge, in two rows along the flank, over the bonnet, the roof and the deck, each from a squared root. 2: a small made-up signature.
 goat67:[({both,top,fill,line,word})=>{const S=d=>d-2.2505,Y='#eca41c',K='#f0dfa4';
  const cubic=(a,b,c,e,n=9)=>Array.from({length:n},(_,i)=>{const t=i/n,u=1-t;return [0,1].map(k=>u*u*u*a[k]+3*u*u*t*b[k]+3*u*t*t*c[k]+t*t*t*e[k]);});
  // One sheet of flame: its root at d0 from y1 down to y0, the tips of its tongues and, between them, the round hollows [d, y, radius]; x maps it to the flank or to a lid.
  const sheet=(d0,y1,y0,tips,hollows,x=(d,y)=>[d,y],curl=.03)=>{const H=[[d0,y1,0],...hollows,[d0,y0,0]],p=[];
   tips.forEach(([d,y],i)=>{const [a,b,r]=H[i],[e,f,q]=H[i+1],L=d-a,M=d-e,A=[a,b-r*(i?1:0)],E=[e,f+q];
    p.push(...cubic(A,[a+L*.40,A[1]-curl*(i?.8:0)],[d-L*.42,y+curl*1.3],[d,y]),...cubic([d,y],[d-M*.38,y+curl*.2],[e+M*.36,E[1]+curl*.7],E));
    if(q)for(let k=0;k<7;k++){const t=k/7*Math.PI;p.push([e-q*1.25*Math.sin(t),f+q*Math.cos(t)]);}});
   p.push([d0,y0]);const m=p.map(([a,b])=>{const z=x(a,b);return [S(z[0]),z[1]];});fill(K,...m);line(Y,.015,...m,m[0]);};
  both(()=>{
   // (a lone lick: pointed at both ends, full near the front, with a wave in it)
   const lick=(a,b,c,e,w)=>{const n=22,at=(t,k)=>[S(a+(c-a)*t),b+(e-b)*t+.022*Math.sin(t*6.6)*(1-t*.4)+k*w*Math.min(1,t*5)**.7*(1-t)**.8],m=[1,-1].flatMap(k=>{const r=Array.from({length:n+1},(_,q)=>at(q/n,k));return k>0?r:r.reverse();});fill(K,...m);line(Y,.014,...m,m[0]);};
   sheet(1.330,.706,.402,[[2.56,.716],[3.06,.630],[2.80,.520],[2.34,.410]],[[1.50,.636,.022],[1.66,.548,.024],[1.46,.456,.020]],undefined,.040);
   lick(2.02,.668,3.10,.716,.030);lick(2.16,.470,3.02,.446,.026);lick(1.86,.566,2.62,.590,.018);
   line(Y,.018,[S(1.02),.752],[S(1.200),.724],[S(1.250),.690],[S(1.250),.420],[S(1.215),.352],[S(1.42),.350]);
   lick(.400,.750,1.16,.838,.046);lick(.98,.796,2.02,.826,.034);lick(1.72,.784,2.86,.838,.036);lick(2.52,.786,3.66,.900,.036);lick(3.34,.870,4.36,.872,.030);
   word('2',S(4.260),.640,.130,Y,{slant:.1});});
  top(()=>{
   const lid=(d0,w,s,box,tips,hol)=>{const x=(d,y)=>[d0+s*(d-d0),y];line(Y,.030,...box.map(([d,y])=>[S(d),y]));line(Y,.030,...box.map(([d,y])=>[S(d),-y]));
    sheet(d0,w,-w,[...tips,...tips.slice(0,-1).reverse().map(([d,y])=>[d,-y])],[...hol,...hol.slice().reverse().map(([d,y,r])=>[d,-y,r])],x,.022);};
   lid(.170,.480,1,[[.105,0],[.105,.520],[.160,.575],[1.10,.640]],[[.98,.500],[1.26,.330],[1.12,.170],[1.34,0]],[[.32,.390,.026],[.44,.245,.026],[.36,.085,.026]]);
   lid(2.020,.420,1,[[1.965,0],[1.965,.450],[2.020,.500],[3.04,.470]],[[2.84,.440],[3.06,.290],[2.90,.150],[3.12,0]],[[2.16,.340,.024],[2.26,.215,.024],[2.19,.075,.024]]);
   lid(4.010,.480,1,[[4.930,0],[4.930,.560],[4.870,.610],[4.16,.640]],[[4.50,.500],[4.72,.330],[4.56,.170],[4.76,0]],[[4.16,.390,.028],[4.22,.245,.028],[4.18,.085,.028]]);});
 },({both,word})=>{const S=d=>d-2.2505;both(()=>{word('goat 67',S(4.340),.640,.060,'#f4f4f0',{slant:.3});});}],
 // An invented firm on the doors, in black with a pale edge, under a small purple flash.
 funnymoney:[({both,word,line,fill})=>{const S=d=>d-2.539,K='#17121c',W='#e6d8f0',V='#8c5cc0';both(()=>{for(const [t,y,h] of [['SAFE',1.200,.165],['BET',1.010,.165]]){word(t,S(2.300),y-.004,h*1.10,W);word(t,S(2.300),y,h,K);}
  fill(V,[S(1.96),1.385],[S(2.20),1.420],[S(2.62),1.365],[S(2.30),1.385],[S(2.10),1.350]);line(W,.008,[S(1.96),1.385],[S(2.20),1.420],[S(2.62),1.365]);});}],
 // Fine outlines of flame along the flank above and below the moulding, over the bonnet and the roof, a chequered patch ahead of the hatch.
 scoolbus:['#c4a0e4','#1c1a18','#a8c8f4','#e4c860'].map(L=>({both,top,line,fill})=>{const S=d=>d-2.859;
  // one lick from (d, y): out along its back, round its hollow and home again, k times as long as it is made
  const lick=(d,y,k,h,x=(a,b)=>[a,b])=>line(L,.013,...[[0,0],[.10,.055],[.24,.070],[.40,.045],[.56,.030],[.74,.050],[.92,.095],[.76,.020],[.58,-.012],[.42,-.004],[.30,.018],[.20,.016],[.14,-.010],[.18,-.040],[.30,-.052],[.46,-.040]].map(([a,b])=>x(S(d+a*k),y+b*h)));
  both(()=>{for(const [d,y,k,h] of [[1.72,1.120,.90,1.0],[2.36,1.130,.95,1.05],[3.06,1.110,.95,1.0],[3.72,1.150,.80,.8],[4.40,1.165,.85,.7],[2.30,.780,.90,1.1],[2.96,.800,.80,1.1],[2.58,.660,.70,.9],[3.24,.650,.52,.8],[1.90,.905,.70,.9],[2.66,.905,.80,.9],[3.44,1.010,.60,.8],[2.02,1.030,.80,.7],[2.84,1.030,.70,.7],[.62,1.085,.80,.5],[4.86,1.060,.66,.8],[5.10,.930,.50,.8],[5.06,.800,.55,1.0],[5.04,.660,.52,.8],[.12,1.060,.50,.6],[1.42,.900,.20,.8]])lick(d,y,k,h);});
  top(()=>{for(const s of [1,-1])for(const [d,x,k,h] of [[.16,.16,.90,1.1],[.20,.42,1.05,1.1],[.24,.66,.90,.9],[1.86,.12,1.05,1.2],[1.90,.36,1.20,1.2],[1.88,.60,1.05,1.1],[4.66,.20,.75,1.0],[4.64,.50,.75,1.1]])lick(d,x,k,h,(a,b)=>[a,s*b]);
   for(let i=0;i<3;i++)for(let j=0;j<8;j++)if((i+j)%2===0){const d=3.10+i*.120,x=-.48+j*.120;fill('#f2f0ea',[S(d),x],[S(d+.120),x],[S(d+.120),x+.120],[S(d),x+.120]);}});
 }),
 // 1: a small made-up signature on the flank ahead of the rear wheel.
 dbldemon:[({both,word})=>{const S=d=>d-2.085;both(()=>{word('two imps',S(2.840),.830,.060,'#f1efea',{slant:.3});});}],
 // 1: a small made-up signature on the wing behind the front wheel.
 nomad:[({both,word})=>{const S=d=>d-2.2605;both(()=>{word('roam',S(1.480),.800,.080,'#f1efea',{slant:.35});});}],
 // 1: a white spear down the whole flank, thin at the headlamp and full at the tail, a dark line round it; a made-up word on the wing.
 falcon64:[({both,fill,line,word})=>{const S=d=>d-2.1405;both(()=>{const top=[[.150,.655],[.300,.690],[1.000,.704],[2.400,.722],[4.440,.738]],low=[[4.440,.570],[2.400,.566],[1.000,.566],[.480,.574],[.260,.604]].map(p=>p);
   const all=[...top,...low].map(([d,y])=>[S(d),y]);line('#16171a',.010,...all,all[0]);fill('#f1efea',...all);word('Sprint 9',S(1.330),.335,.066,'#f1efea',{slant:.3});});}],
 // 1: a made-up word at the foot of each door, underlined.
 gremlin:[({both,word,line})=>{const S=d=>d-1.909;both(()=>{word('Grind',S(2.255),.545,.090,'#f0ece0',{slant:.35});line('#f0ece0',.005,[S(2.420),.512],[S(2.080),.512]);});}],
 // two on the roof with a white line down the middle.
 vwfast:[['#c8141a','#f0b414','#e85a14'],['#1c68b8','#8fd0f0','#2c90d8']].map(([band,hot,edge])=>({both,top,fill,line,sides})=>{const S=d=>d-1.98,K='#101114',W='#efece6',G='#26282c';
   const soft=(l,n=5)=>l.flatMap((_,i)=>{const L=l.length,[a,b,q,e]=[l[(i+L-1)%L],l[i],l[(i+1)%L],l[(i+2)%L]];return Array.from({length:n},(_,k)=>{const u=k/n;return [0,1].map(j=>.5*(2*b[j]+(q[j]-a[j])*u+(2*a[j]-5*b[j]+4*q[j]-e[j])*u*u+(3*b[j]-a[j]-3*q[j]+e[j])*u**3));});});
   const belt=[[-.1,.590],[.18,.628],[.50,.672],[.95,.712],[1.50,.752],[2.20,.782],[3.00,.800],[4.4,.800]],down=k=>belt.map(([d,y])=>[S(d),y-k]).reverse();
   const lick=(c,p)=>fill(c,...soft(p).map(([d,y])=>[S(d),y]));
   both(()=>{fill(K,[S(-.1),-.1],[S(4.4),-.1],...down(.036));fill(band,...belt.map(([d,y])=>[S(d),y+.036]),...down(.036));line('#f4f2ee',.006,...belt.map(([d,y])=>[S(d),y+.040]));
    for(const [d,y,l,h] of [[1.24,.560,1.00,.060],[1.30,.470,1.25,-.050],[1.26,.385,.95,.055],[1.34,.300,1.20,-.040],[.42,.500,.30,.030],[3.56,.600,.36,.045],[3.58,.480,.34,-.035]]){
     const w=t=>h*Math.sin(t*5.4)*(1-.3*t),a=[],b=[];for(let k=0;k<=14;k++){const t=k/14,q=.026*(1-t)**.7;a.push([S(d+l*t),y+w(t)+q]);b.push([S(d+l*t),y+w(t)-q]);}
     line('#6a6c72',.0065,...a);line('#6a6c72',.0065,...b);}});
   top(()=>{sides(s=>{const put=(c,p,n)=>fill(c,...soft(p,n).map(([d,x])=>[S(d),s*x]));
    const pod=k=>[[.235+k,.200],[.270+k,.110+k*.6],[.360+k,.052+k],[.700,.050+k],[1.215,.050+k],[1.215,.225],[1.215,.415-k],[.700,.392-k],[.380+k,.335-k],[.270+k,.280-k*.6]];
    put(K,pod(0));put('#f4f2ee',pod(.016));put(K,pod(.024));put(hot,pod(.036));
    // (the dark comes in from the screen in long drops)
    for(const [a,x,w] of [[.560,.110,.030],[.700,.170,.026],[.480,.225,.032],[.660,.285,.028],[.780,.340,.024]]){put(edge,[[a-.030,x],[a+.060,x+w+.010],[a+.200,x+w*.55+.010],[1.10,x+w*.75+.008],[1.10,x-w*.75-.008],[a+.200,x-w*.55-.010],[a+.060,x-w-.010]]);put(G,[[a,x],[a+.065,x+w],[a+.200,x+w*.45],[1.12,x+w*.75],[1.12,x-w*.75],[a+.200,x-w*.45],[a+.065,x-w]]);}
    fill(K,[S(1.10),s*.074],[S(1.10),s*.392],[S(1.19),s*.392],[S(1.19),s*.074]);for(let k=0;k<5;k++)fill([hot,W,band][k%3],[S(1.115),s*(.090+k*.060)],[S(1.115),s*(.128+k*.060)],[S(1.172),s*(.128+k*.060)],[S(1.172),s*(.090+k*.060)]);
    fill(K,...[[1.54,.045],[1.54,.470],[3.30,.430],[3.46,.400],[3.46,.045]].map(([d,x])=>[S(d),s*x]));fill('#f4f2ee',...[[1.54,.452],[1.54,.460],[3.30,.420],[3.30,.412]].map(([d,x])=>[S(d),s*x]));fill(G,...[[1.56,.062],[1.56,.438],[3.30,.398],[3.44,.372],[3.44,.062]].map(([d,x])=>[S(d),s*x]));
    for(const [c,q,z] of [[edge,.012,.05],[hot,0,0]])for(const [x,l,w,b] of [[.110,.72,.014,.018],[.180,1.36,.024,.026],[.262,.98,.018,.026],[.335,1.45,.024,.024],[.405,.60,.013,.014]]){const a=[],e=[];for(let k=0;k<=16;k++){const t=k/16,v=x+b*Math.sin(t*6.6),r=(w+q)*(1-t)**.8*(1+.55*Math.sin(t*9+.6));a.push([S(1.57+(l+z)*t),s*(v+r)]);e.unshift([S(1.57+(l+z)*t),s*(v-r)]);}fill(c,...a,...e);}
   });});}),
 // Frost that has settled on the nose and thins out over the bonnet, the doors and the roof, with a few whole flakes in it.
 gangster:['#f2f1ee','#e4eef6'].map(W=>({both,top,fill,line,disc,sides})=>{const S=d=>d-2.273;let seed=7;
  const rnd=()=>(seed=seed*16807%2147483647)/2147483647,dust=(n,far,put)=>{for(let k=0;k<n;k++){const t=rnd()**1.7;put(t*far,rnd(),(.005+.013*rnd()*(1-t*.6)));}};
  const flake=(x,y,r)=>{for(let k=0;k<3;k++){const a=Math.PI*k/3+.26,c=Math.cos(a)*r,s=Math.sin(a)*r;line(W,r*.16,[x-c,y-s],[x+c,y+s]);}};
  // a field of white whose edge runs out into tongues of different lengths
  const tongues=(lo,hi,n,base,reach)=>{const p=[];for(let k=0;k<n;k++){const a=lo+(hi-lo)*k/n,b=lo+(hi-lo)*(k+1)/n,l=reach*(.35+.65*rnd());p.push([S(base),a],[S(base+l*.45),a+(b-a)*.30],[S(base+l),a+(b-a)*(.4+.2*rnd())],[S(base+l*.40),a+(b-a)*.72]);}p.push([S(base),hi]);return p;};
  both(()=>{fill(W,[S(-.1),1.1],[S(-.1),.1],...tongues(.10,1.06,6,1.26,.20),[S(1.26),1.1]);dust(300,.45,(l,v,r)=>disc(W,S(1.28+l),.18+.84*v,r*1.5));
   fill(W,[S(1.2),.14],[S(3.4),.14],[S(3.0),.200],[S(2.5),.215],[S(2.0),.235],[S(1.2),.30]);
   dust(520,1.85,(l,v,r)=>disc(W,S(1.34+l),.20+.74*v,r));
   for(const [x,y,n] of [[2.05,.700,34],[2.34,.660,46],[2.62,.740,30],[2.92,.690,36],[1.86,.420,26],[2.20,.330,30]])for(let k=0;k<n;k++){const a=rnd()*6.283,q=.115*rnd();disc(W,S(x+q*1.5*Math.cos(a)),y+q*.62*Math.sin(a),.006+.012*rnd());}
   flake(S(2.22),.345,.050);flake(S(2.78),.560,.034);flake(S(1.90),.560,.030);});
  top(()=>{sides(s=>{fill(W,[S(-.2),0],...tongues(0,1.02,9,.80,.62).map(([x,y])=>[x+.44*y*y,s*y]),[S(-.2),s*1.02]);
   dust(520,1.35,(l,v,r)=>disc(W,S(.92+l),s*(.98*v),r));dust(130,1.3,(l,v,r)=>disc(W,S(1.95+l),s*(.35+.33*v),r));
   flake(S(1.36),s*.42,.040);flake(S(2.5),s*.44,.030);});});}),
 // Ribbons in a second colour that curl over the wheels, a number in a white disc, two broad stripes along the top.
 monte70:[['#1a78d0','#58b8f0'],['#38b070','#90e0b0']].map(([c,rim])=>({both,top,fill,word,disc,sides})=>{const S=d=>d-2.378,W='#f2f1ee';
   const soft=(l,n=5)=>l.flatMap((_,i)=>{const L=l.length,[a,b,q,e]=[l[(i+L-1)%L],l[i],l[(i+1)%L],l[(i+2)%L]];return Array.from({length:n},(_,k)=>{const u=k/n;return [0,1].map(j=>.5*(2*b[j]+(q[j]-a[j])*u+(2*a[j]-5*b[j]+4*q[j]-e[j])*u*u+(3*b[j]-a[j]-3*q[j]+e[j])*u**3));});});
   const RIBBONS=[[[0.013,0.830],[0.472,0.867],[0.924,0.867],[1.300,0.830],[1.469,0.792],[1.432,0.733],[1.564,0.658],[1.940,0.606],[2.391,0.569],[2.692,0.521],[2.783,0.446],[2.711,0.391],[2.391,0.353],[2.053,0.346],[1.676,0.346],[1.469,0.428],[1.564,0.532],[1.789,0.547],[1.865,0.577],[1.488,0.599],[1.357,0.554],[1.375,0.391],[1.564,0.279],[1.977,0.272],[2.768,0.309],[2.542,0.257],[1.375,0.249],[1.262,0.465],[1.074,0.606],[0.811,0.644],[0.510,0.569],[0.378,0.391],[0.171,0.353],[0.013,0.391],[0.284,0.465],[0.397,0.629],[0.322,0.744],[0.013,0.688]],
    [[4.800,0.830],[4.311,0.889],[3.821,0.897],[3.407,0.837],[3.182,0.718],[3.114,0.539],[3.182,0.391],[3.340,0.346],[3.302,0.465],[3.407,0.599],[3.671,0.651],[4.047,0.651],[4.292,0.569],[4.367,0.428],[4.687,0.420],[4.781,0.539],[4.499,0.569],[4.367,0.670],[4.499,0.733],[4.770,0.718]]];
   both(()=>{for(const l of RIBBONS){const p=soft(l).map(([d,y])=>[S(d),y]),n=p.length;fill(rim,...p);
     // (the same ribbon drawn in a little, so that its rim shows)
     let area=0;for(let i=0;i<n;i++)area+=p[i][0]*p[(i+1)%n][1]-p[(i+1)%n][0]*p[i][1];const T=area>0?-1:1;
     fill(c,...p.map(([d,y],i)=>{const a=p[(i+n-2)%n],b=p[(i+2)%n],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [d+(b[1]-a[1])/s*.011*T,y-(b[0]-a[0])/s*.011*T];}));}
    disc('#0c0d10',S(2.330),.640,.180);disc(W,S(2.330),.640,.168);word('2',S(2.330),.640,.270,'#0c0d10');word('RAPID',S(2.820),.690,.075,W,{slant:.3});});
   top(()=>{sides(s=>{for(const [a,b] of [[-.10,1.90],[2.24,3.52],[4.20,5.3]])fill(W,...[[a,.060],[a,.230],[b,.230],[b,.060]].map(([d,x])=>[S(d),s*x]));});});}),
 // A black band round the tail between two hairlines; a plain disc in it with a made-up word.
 superbee:[t=>{const k=studio(t,{front:.890,wb:2.972,half:2.70,y:.88}),{flank,plan,fill,line,disc,trace,cut}=k,K='#0b0c0e';
   const band=(a,b)=>{fill(K,[4.800,a],[4.800,b],[5.010,b],[5.010,a]);for(const d of [4.780,5.030])line(K,.007,[d,a],[d,b]);};
   // round the tail one broad band between two fine lines; on the quarter a ring over it with a fat little bee of our own
   flank(()=>{band(.1,1.2);const x=4.905,y=.775;reveal(k,()=>disc('#000',x,y,.112));
     trace((m,l)=>{for(let i=0;i<=40;i++)(i?l:m)(x+.106*Math.cos(i*Math.PI/20),y+.106*Math.sin(i*Math.PI/20));},{line:K,w:.013});
     const oval=(u,v,a,b,q)=>trace((m,l)=>{const c=Math.cos(q),s=Math.sin(q);for(let i=0;i<=24;i++){const p=a*Math.cos(i*Math.PI/12),r=b*Math.sin(i*Math.PI/12);(i?l:m)(x+u+p*c-r*s,y+v+p*s+r*c);}},{fill:K});
     oval(.006,-.004,.056,.034,.35);oval(-.052,-.012,.024,.022,0);oval(.018,.050,.040,.016,1.1);oval(-.012,.052,.034,.014,1.7);
     reveal(k,()=>{for(const u of [-.012,.012,.034])line('#000',.007,[x+u-.010,y+.034],[x+u+.012,y-.040]);});
     cut('BUZZ',x,y-.066,.030,K);
     cut('Spark',1.470,.560,.048,K,null,0,{slant:1,squash:1.15});});
   plan(()=>{band(-1.1,1.1);
     // a striped ball and two lines of words on the roof, the emblem of the meeting on the scoop
     const x=2.36,z=-.0,R=.150;for(let j=0;j<7;j++){const a=-R+j*2*R/7,b=a+2*R/7,h=v=>Math.sqrt(Math.max(0,R*R-v*v));fill(j%2?'#f0cc18':'#c21a1c',...Array.from({length:7},(_,i)=>{const v=a+(b-a)*i/6;return [x+h(v)*.96,z+v];}),...Array.from({length:7},(_,i)=>{const v=b+(a-b)*i/6;return [x-h(v)*.96,z+v];}));}
     trace((m,l)=>{for(let i=0;i<=40;i++)(i?l:m)(x+R*.97*Math.cos(i*Math.PI/20),z+R*Math.sin(i*Math.PI/20));},{line:'#7c1414',w:.008});
     cut('Good Day',2.640,0,.135,'#7c1414',null,0,{turn:-Math.PI/2,font:'700',face:'Georgia, serif'});cut('KIDS FUND',2.770,0,.062,'#7c1414',null,0,{turn:-Math.PI/2,font:'700',face:'Georgia, serif'});
     sealJ(k,.955,0,.200,{flames:['#101114','#c8201c'],n:14,reach:.26,ring:'#17181b',field:'#c4c8cc',edge:'#e8e9ea',words:[['10',-.38,.50,'#17181b','#f4f4f2'],['ANNUAL',.02,.24,'#f4f2ea','#c8201c',.5],['ST. LOUIS',.40,.18,'#17181b',null]]});});}],
 // Ribbons in a second colour that curl over the wheels and round the hollow, a number in a white disc, two broad stripes along the top.
 vette62:[['#1a78d0','#58b8f0'],['#e08820','#f8c860']].map(([c,rim])=>({both,top,fill,word,disc,sides})=>{const S=d=>d-1.9555,W='#f2f1ee';
   const soft=(l,n=5)=>l.flatMap((_,i)=>{const L=l.length,[a,b,q,e]=[l[(i+L-1)%L],l[i],l[(i+1)%L],l[(i+2)%L]];return Array.from({length:n},(_,k)=>{const u=k/n;return [0,1].map(j=>.5*(2*b[j]+(q[j]-a[j])*u+(2*a[j]-5*b[j]+4*q[j]-e[j])*u*u+(3*b[j]-a[j]-3*q[j]+e[j])*u**3));});});
   const RIBBONS=[[[0.123,0.686],[0.384,0.736],[0.844,0.766],[1.304,0.792],[1.733,0.805],[1.932,0.785],[1.902,0.719],[1.978,0.653],[2.224,0.630],[2.500,0.597],[2.638,0.505],[2.668,0.406],[2.592,0.330],[2.423,0.317],[2.515,0.383],[2.536,0.472],[2.438,0.548],[2.224,0.581],[1.917,0.604],[1.610,0.630],[1.319,0.660],[1.197,0.627],[1.218,0.521],[1.335,0.389],[1.457,0.290],[1.764,0.251],[1.764,0.224],[1.273,0.218],[1.120,0.422],[0.997,0.548],[0.813,0.630],[0.568,0.637],[0.384,0.521],[0.323,0.416],[0.123,0.422]],
    [[3.910,0.719],[3.665,0.802],[3.358,0.835],[3.051,0.802],[2.837,0.670],[2.745,0.488],[2.760,0.323],[2.868,0.218],[2.837,0.422],[2.929,0.604],[3.143,0.670],[3.450,0.653],[3.634,0.554],[3.757,0.323],[3.864,0.290],[3.873,0.455],[3.787,0.620],[3.941,0.571],[4.017,0.620]]];
   both(()=>{for(const l of RIBBONS){const p=soft(l).map(([d,y])=>[S(d),y]),n=p.length;fill(rim,...p);
     // (the same ribbon drawn in a little, so that its rim shows)
     let area=0;for(let i=0;i<n;i++)area+=p[i][0]*p[(i+1)%n][1]-p[(i+1)%n][0]*p[i][1];const T=area>0?-1:1;
     fill(c,...p.map(([d,y],i)=>{const a=p[(i+n-2)%n],b=p[(i+2)%n],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [d+(b[1]-a[1])/s*.011*T,y-(b[0]-a[0])/s*.011*T];}));}
    disc('#0c0d10',S(1.590),.462,.128);disc(W,S(1.590),.462,.120);word('1',S(1.590),.462,.190,'#0c0d10');word('RAPID',S(2.080),.430,.080,W,{slant:.3});});
   top(()=>{sides(s=>{for(const [a,b] of [[-.10,1.60],[1.90,2.86],[3.06,4.5]])fill(W,...[[a,.045],[a,.185],[b,.185],[b,.045]].map(([d,x])=>[S(d),s*x]));});disc('#0c0d10',S(.780),0,.188);disc(W,S(.780),0,.176);});}),
 // Plain spectraflame, as the casting is. 1: silver arrows down its back, a finish of our own.
 rocketbye:[({top,fill})=>{const S=d=>d-2.3315,C='#d4d8de';top(()=>{for(const s of [-1,1])for(const o of [0,.090])fill(C,...[[2.02,s*(.10+o)],[4.10,s*(.30+o)],[4.10,s*(.345+o)],[2.02,s*(.135+o)]].map(([d,x])=>[S(d),x]));});}],
 // White from the drop of the bright line back: over the tail and the roof, and forward under the line in long licks.
 chevy56:[({both,top,fill,word})=>{const S=d=>d-2.2105,W='#f2f1ee';
   // (a tongue: a line through [distance, height, half its thickness], round at its front end)
   const lick=(P,l)=>{const at=(t,j)=>{const n=l.length-1,x=Math.min(n-1e-6,t*n),i=Math.floor(x),u=x-i,[a,b,c,d]=[l[Math.max(0,i-1)],l[i],l[i+1],l[Math.min(n,i+2)]].map(q=>q[j]);return .5*(2*b+(c-a)*u+(2*a-5*b+4*c-d)*u*u+(3*b-a-3*c+d)*u**3);},N=36,up=[],lo=[];
    for(let i=0;i<=N;i++){const t=i/N,d=at(t,0),y=at(t,1),h=Math.max(0,at(t,2));up.push(P(d,y+h));lo.unshift(P(d,y-h));}return [...up,...lo];};
   both(()=>{const P=(d,y)=>[S(d),y],L=[[[3.40,.668,.060],[2.90,.690,.042],[2.40,.700,.022],[1.96,.672,.026],[1.62,.648,.048],[1.40,.656,.046],[1.30,.676,.018],[1.27,.690,.001]],
     [[3.30,.560,.052],[2.80,.572,.038],[2.42,.548,.030],[2.12,.520,.040],[1.92,.524,.036],[1.80,.550,.014],[1.76,.566,.001]],
     [[3.20,.430,.060],[2.70,.440,.040],[2.20,.424,.020],[1.80,.404,.022],[1.52,.402,.042],[1.36,.420,.034],[1.27,.450,.012],[1.24,.466,.001]],
     [[3.12,.310,.050],[2.70,.318,.036],[2.40,.306,.026],[2.14,.312,.024],[2.00,.336,.010],[1.96,.350,.001]]];
    fill(W,[S(1.50),1.085],[S(1.62),1.7],[S(3.72),1.7],[S(3.72),1.052],[S(3.40),1.052],[S(1.80),1.062]);
    fill(W,...[[2.720,.772],[2.752,.880],[2.800,.980],[2.850,1.120],[5.10,1.120],[5.10,.590],[4.920,.604],[4.600,.646],[4.200,.688],[3.700,.728],[3.200,.756]].map(q=>P(...q)));
    for(const l of L)fill(W,...lick(P,l));fill(W,...[[3.30,.735],[3.70,.722],[4.20,.682],[4.60,.640],[5.10,.580],[5.10,.10],[3.00,.10],[3.04,.400],[3.12,.560]].map(q=>P(...q)));
    word('River City',S(4.360),.900,.085,'#4a4a52',{slant:.3});});
   top(()=>fill(W,[S(1.52),-1],[S(1.52),1],[S(5.2),1],[S(5.2),-1]));}],
 // Silver below the bright line that runs from wheel to wheel.
 cougar68:[({both,fill})=>{const S=d=>d-2.2695;both(()=>fill('#c4cacf',...[[.050,.432],[.300,.402],[4.560,.432],[4.780,.432],[4.780,.100],[.050,.100]].map(([d,y])=>[S(d),y])));}],
 // Plain spectraflame, as the casting is. 1: a cream coach line, a finish of our own, drawn out along the flank to a point.
 cord:[({both,fill})=>{const S=d=>d-2.2875,C='#efe6cc';both(()=>{fill(C,...[[1.722,.952],[2.60,.958],[3.40,.952],[3.80,.930],[4.20,.835],[3.80,.968],[3.40,.998],[2.60,1.004],[1.722,.996]].map(([d,y])=>[S(d),y]));fill(C,...[[1.722,.924],[2.60,.930],[3.40,.924],[3.40,.932],[2.60,.938],[1.722,.932]].map(([d,y])=>[S(d),y]));});}],
 // Pale silver below the sweeping line.
 buick57:[({both,fill})=>{const S=d=>d-2.3995;both(()=>fill('#c4cacf',...[[.060,.780],[.600,.752],[1.200,.722],[1.800,.690],[2.400,.638],[2.900,.588],[3.250,.556],[3.450,.546],[3.540,.566],[3.640,.640],[3.760,.706],[3.920,.738],[4.100,.746],[4.500,.738],[5.120,.722],[5.120,.100],[1.260,.100],[1.180,.500],[1.060,.660],[.900,.725],[.500,.735],[.060,.760]].map(([d,y])=>[S(d),y])));}],
 // A small made-up word ahead of the front wheel.
 larger:[({both,word})=>{both(()=>word('BIG PLUG',.480-2.506,.745,.046,'#f2f0e8',{slant:.2}));}],
 // 1: a black band between two white lines along the sill with a made-up word in it, a number in a white disc on flanks and nose.
 jcar:[({both,sides,top,fill,line,word,disc})=>{const S=d=>d-2.2065;both(()=>{fill('#0c0d0f',[S(.72),.320],[S(4.158),.320],[S(4.158),.395],[S(.72),.395]);line('#eef0ee',.012,[S(.72),.318],[S(4.158),.318]);line('#eef0ee',.012,[S(.72),.398],[S(4.158),.398]);
   fill('#eef0ee',[S(1.70),.322],[S(1.96),.322],[S(1.96),.394],[S(1.70),.394]);word('J-FOUR',S(1.83),.358,.050,'#0c0d0f');disc('#f0f1ee',S(2.92),.590,.138);word('1',S(2.92),.590,.200,'#0c0d0f');});
  top(()=>{disc('#f0f1ee',S(.225),0,.135);word('1',S(.225),0,.190,'#0c0d0f');});}],
 // 1: the light that catches the edges of the four pressings in the skirt.
 mixer:[({both,line})=>{const S=d=>d-3.4;both(()=>{for(let j=0;j<4;j++){const d=2.480+j*.245;line('#b87040',.016,[S(d-.092),1.000],[S(d-.092),.625],[S(d-.070),.604],[S(d+.070),.604],[S(d+.092),.625],[S(d+.092),1.000]);}});}],
 // 1: swept bands from the quarter forward along the flank in bronze, a fine pale edge to each; a made-up word by the sill.
 supervan:[({both,line,word,fill})=>{const S=d=>d-2.139,o='#8c4e08',y='#ffe08a';both(()=>{const p=(w,...q)=>{for(const [c,k] of [[y,w+.012],[o,w]])line(c,k,...q.map(([d,h])=>[S(d),h]));};
  p(.024,[4.000,1.640],[3.860,1.560],[3.640,1.040],[3.520,.965],[1.800,.940]);
  p(.018,[3.620,1.650],[3.520,1.600],[3.330,1.300],[3.180,1.220],[1.800,1.140]);
  p(.018,[3.340,1.650],[3.240,1.590],[3.080,1.360],[2.940,1.290],[1.800,1.210]);
  p(.016,[3.020,.480],[1.780,.480],[1.300,.640],[1.700,.760],[2.880,.790]);
  word('GOLD RUSH',S(2.360),.600,.090,'#fff4d0',{slant:.25});});}],
 // 1: a dark sign on the side of the cab, a made-up word in it, drips hanging from its foot.
 icet:[({both,fill,word,disc})=>{const S=d=>d-1.865,c='#2a1420';both(()=>{fill(c,...[[2.725,1.015],[3.190,1.015],[3.190,1.250],[2.725,1.250]].map(([d,y])=>[S(d),y]));
  word('BRRR',S(2.957),1.190,.105,'#b8c418');fill('#b8c418',...[[2.750,1.115],[3.165,1.115],[3.165,1.095],[3.140,1.040],[3.112,1.092],[3.070,1.092],[3.040,1.028],[3.005,1.092],[2.955,1.092],[2.925,1.050],[2.895,1.092],[2.850,1.092],[2.815,1.030],[2.782,1.095],[2.750,1.095]].map(([d,y])=>[S(d),y]));});}],
 // 1: two fine silver lines up the side of the cab, made-up words between them.
 turbine:[({both,line,word})=>{const S=d=>d-1.725,c='#c8d0dc';both(()=>{for(const o of [0,.030])line(c,.006,...[[2.560+o,.850],[2.560+o,1.280],[2.480+o,1.420]].map(([d,y])=>[S(d),y]));line(c,.006,[S(2.660),.850],[S(3.260),.850]);
  word('HOT AIR',S(2.930),1.040,.090,c,{slant:.2});});}],
 // 1: orange bands with a fine yellow edge: a hook along the belt, a long tongue on the door, a dash over the back wheel, round the field.
 pinto:[({both,line,word})=>{const S=d=>d-2.0175,o='#a8480a',y='#ffd060';both(()=>{const p=(...q)=>{for(const [c,w] of [[y,.034],[o,.022]])line(c,w,...q.map(([d,h])=>[S(d),h]));};
  p([3.900,1.010],[2.400,.985],[1.560,.930],[1.440,.880],[1.420,.800],[1.500,.690],[1.640,.655],[2.760,.690],[2.660,.470],[1.250,.450]);
  p([.260,.830],[.860,.900],[1.080,.880],[1.180,.800],[1.240,.660],[1.330,.610]);
  p([4.120,.790],[3.720,.790],[3.800,.690],[4.100,.690]);
  p([2.640,1.100],[2.600,1.140],[2.600,1.320],[2.640,1.350],[3.540,1.350],[3.620,1.325],[3.720,1.180],[3.700,1.140],[3.640,1.125],[2.640,1.100]);
  word('ANTIDOTE',S(1.950),.560,.070,'#f4f0e4',{slant:.25});});}],
 // 1: a red line round each end of the scallop, a made-up word on the quarter.
 rodger:[({both,line,word})=>{const S=d=>d-2.395,c='#a01810';both(()=>{line(c,.014,...[[1.780,.850],[1.600,.845],[1.560,.810],[1.570,.740],[1.640,.620],[1.780,.560]].map(([d,y])=>[S(d),y]));line(c,.014,...[[3.120,.880],[2.960,.830],[2.660,.780],[2.900,.770],[3.040,.700],[3.080,.600]].map(([d,y])=>[S(d),y]));
  word('SLIPPERY',S(4.560),.945,.070,'#f0ece0',{slant:.3});});}],
 // 1: a dark line that climbs the flank from the sill, made-up words along it.
 goat73:[({both,line,word})=>{const S=d=>d-1.595,c='#1e3406';both(()=>{line(c,.010,...[[1.270,.905],[1.420,.780],[1.600,.560],[1.760,.430],[2.060,.400]].map(([d,y])=>[S(d),y]));line(c,.006,...[[1.310,.940],[1.460,.810],[1.640,.590]].map(([d,y])=>[S(d),y]));
  word('UPHILL',S(1.900),.520,.085,c,{slant:.2});word('ALL DAY',S(2.900),.865,.060,c,{slant:.2});});}],
 // 1: a small made-up signature ahead of the engine.
 noodlist:[({both,word})=>{const S=d=>d-2.185;both(()=>{word('al dente',S(1.780),.625,.060,'#f6ead0',{slant:.3});});}],
 // 1: a silver line that follows the foot of the paint over both wheels.
 ambulance:[({both,line,word})=>{const S=d=>d-2.120,run=k=>{const p=[[.30,.830+k]];for(const a of [.960,3.280]){for(let i=0;i<=16;i++){const q=-.300+i*.0375,y=.375+Math.sqrt(.545*.545-q*q);p.push([a+q,Math.max(.830,y)+k]);}}p.push([4.150,.830+k],[4.150,.950]);return p.map(([d,y])=>[S(d),y]);};both(()=>{line('#e8e4ec',.0075,...run(0));word('HAPPY TO HELP',S(3.36),.957,.030,'#f4f0f4',{slant:.2});});}],
 // 1: a tea merchant's board on each flank of the box, its names made up.
 ttotaller:[({both,word,fill,line})=>{const S=d=>d-1.570,box=(a,b,c,d,k)=>[[S(a+k),c],[S(b-k),c],[S(b),c+k],[S(b),d-k],[S(b-k),d],[S(a+k),d],[S(a),d-k],[S(a),c+k]];both(()=>{
  fill('#d8b468',...box(1.835,2.885,1.035,1.540,.03));fill('#6a4a24',...box(1.850,2.870,1.050,1.525,.03));fill('#d8b468',...box(1.858,2.862,1.058,1.517,.03));
  fill('#1c2c48',...box(1.900,2.820,1.115,1.460,.09));fill('#d8b468',...box(1.914,2.806,1.129,1.446,.085));fill('#1c2c48',...box(1.922,2.798,1.137,1.438,.082));
  word('TEA TIME',S(2.360),1.332,.128,'#6a4a24',{squash:.92});word('TEA TIME',S(2.360),1.338,.128,'#f0d088',{squash:.92});
  word('LEAF & KETTLE',S(2.360),1.195,.058,'#f0d088',{});
  for(const d of [1.880,2.840])for(const y of [1.085,1.490])fill('#6a4a24',...box(d-.014,d+.014,y-.014,y+.014,.012));});}],
 // Two pale blue bands with a dark one between, leaning back from the bonnet to the sill behind the front wheels.
 bajabruiser:[({both,top,sides,fill,word})=>{const S=d=>d-1.98,L='#78b8d8',D='#1c3470',W='#f0ece4';
   both(()=>{const at=(a,b,c)=>fill(c,[S(1.128+a),1.152],[S(1.128+b),1.152],[S(1.300+b),.84],[S(1.390+b),.69],[S(1.390+a),.69],[S(1.300+a),.84]);
    at(0,.066,L);at(.078,.170,D);at(.182,.248,L);word('Good Club',S(3.795),.790,.028,W,{slant:1});});}],
 // Flowers of five petals strung along the sill, large by the front wheel and dwindling to the back one.
 surfpickup:[({both,fill,line,disc})=>{const S=d=>d-2.08,O='#f0581c',P='#e83c78',Y='#ffc83c';
   const flower=(d,y,r,c,a0=0)=>{for(let i=0;i<5;i++){const a=a0+i*2*Math.PI/5,at=(q,b)=>[S(d)+q*Math.sin(a+b),y+q*Math.cos(a+b)];
     fill(c,at(r*.10,0),at(r*.52,-.44),at(r*.84,-.50),at(r*1.00,-.30),at(r*.95,-.10),at(r*1.02,.10),at(r*.98,.32),at(r*.78,.50),at(r*.48,.40));
     if(r>.05)line(c===O?P:O,r*.045,at(r*.16,0),at(r*.72,.03));}
    disc(c===O?P:O,S(d),y,r*.17);if(r>.05)line(Y,r*.085,[S(d),y],[S(d)+r*.36*Math.cos(a0+.6),y+r*.46],[S(d)+r*.52*Math.cos(a0+.6),y+r*.56]);};
   both(()=>{for(const [d,y,r,c,a] of [[1.480,.650,.050,P,.3],[1.470,.500,.040,O,0],[1.640,.590,.140,O,.2],[1.810,.470,.055,P,.5],[1.860,.655,.110,P,.6],[2.000,.500,.058,O,0],[2.090,.610,.100,O,.4],[2.220,.480,.048,P,.2],[2.270,.620,.078,P,0],[2.400,.545,.070,O,.7],[2.520,.480,.036,P,.1],[2.540,.610,.050,O,.3],[2.640,.540,.040,P,.5]])flower(d,y,r,c,a);});}],
 // An orange band over a blue line from the lamps to the tail, filling the box ahead of the bed; made-up names on the door and flank.
 wrecker:[({both,line,word,fill})=>{const S=d=>d-2.23,O='#f07018',B='#4a90d0';
   both(()=>{line(O,.024,[S(.03),.985],[S(.30),1.010],[S(2.44),1.030]);
    fill(O,[S(2.440),1.020],[S(2.440),1.262],[S(2.965),1.262],[S(3.120),1.052],[S(4.64),1.040],[S(4.64),1.012],[S(3.02),1.018]);
    line(B,.010,[S(.03),.952],[S(.30),.976],[S(2.44),.994],[S(4.64),.988]);
    word('Hank & Son',S(1.830),.835,.128,O,{slant:1});word('BACKROAD TOWING',S(1.830),.735,.044,B);
    word('GOOD HANDS',S(2.735),1.140,.050,'#1a1412',{slant:1});word('DAY AND NIGHT SERVICE',S(3.900),.915,.046,O);word('Good Club',S(4.470),.700,.046,'#e8e8e4',{slant:1});});}],
 // One white line that runs level to the door and steps up over the hip.
 showoff:[({both,line,word})=>{const S=d=>d-2.25,W='#f6f2e6';
   both(()=>{const p=[[.03,.700],[.40,.728],[.90,.738],[2.00,.742],[2.60,.742],[2.72,.748],[2.84,.772],[2.98,.812],[3.10,.830],[3.30,.836],[3.80,.834],[4.30,.812],[4.59,.782]];line(W,.017,...p.map(([d,y])=>[S(d),y]));
    word('Good Club',S(1.560),.400,.050,W,{slant:1});});}],
 // door, licks round a number on the quarter.
 chargerfc:[({both,top,sides,fill,line,word})=>{const S=d=>d-2.195,M='#4c0c12',R='#c41c1c',W='#f6eedc',Y='#ffd03c',O='#7a3c10';
   // a closed outline drawn smooth through its points
   const flow=(l,n=7)=>l.flatMap((_,i)=>Array.from({length:n},(_,k)=>{const t=k/n,m=l.length,[a,b,c,d]=[-1,0,1,2].map(j=>l[(i+j+m)%m]);return [0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t**3));}));
   const flame=(c,l,s=1,e=W,w=.016)=>{const p=flow(l).map(([d,y])=>[S(d),y*s]);fill(c,...p);line(e,w,...p,p[0]);};
   both(()=>{
    flame(M,[[.99,.12],[.985,.34],[1.02,.54],[1.13,.665],[1.36,.735],[1.80,.752],[2.30,.752],[2.80,.775],[3.22,.850],[3.66,.905],[3.24,.815],[3.02,.752],[2.92,.712],[2.92,.672],[3.02,.652],[3.18,.668],[3.36,.735],[3.24,.600],[3.08,.500],[2.88,.440],[2.79,.400],[2.79,.355],[2.88,.330],[3.04,.340],[3.29,.410],[3.12,.265],[2.96,.190],[2.80,.12]]);
    // the shield and the name
    flame(R,[[1.14,.560],[1.30,.640],[1.70,.668],[2.20,.650],[2.58,.610],[2.74,.540],[2.60,.430],[2.20,.345],[1.75,.300],[1.36,.300],[1.16,.400]],1,W,.018);
    word('GOLD RUSH',S(1.925)+.014,.462,.215,'#1a0c0c',{slant:1,squash:.86});word('GOLD RUSH',S(1.915),.476,.215,Y,{slant:1,squash:.86});
    // licks behind the back wheel, the number among them
    flame(M,[[4.235,.480],[4.225,.640],[4.150,.780],[4.02,.875],[4.24,.862],[4.50,.850],[4.72,.875],[4.56,.800],[4.44,.768],[4.42,.735],[4.52,.722],[4.70,.760],[4.56,.655],[4.44,.610],[4.42,.572],[4.54,.560],[4.72,.600],[4.56,.490],[4.38,.440]]);
    word('2',S(4.345)+.012,.628,.170,W,{slant:1});word('2',S(4.335),.638,.170,R,{slant:1});
    // a short lick on the front wing
    flame(M,[[.03,.640],[.10,.745],[.30,.790],[.60,.815],[.94,.812],[.62,.768],[.42,.735],[.30,.700],[.16,.655]],1,W,.012);
   });
   top(()=>{
    // half a field about the middle line: only its outer edge is drawn
    const half=(c,l,s,w)=>{const p=[];for(let i=0;i<l.length-1;i++)for(let k=0;k<8;k++){const t=k/8,[a,b,c,d]=[-1,0,1,2].map(j=>l[Math.min(l.length-1,Math.max(0,i+j))]);p.push([0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t**3)));}
     const q=[...p,l.at(-1)].map(([d,x])=>[S(d),Math.max(0,x)*s]);fill(c,...q,[q.at(-1)[0],0],[q[0][0],0]);line(W,w,...q);};
    sides(s=>{half(O,[[.03,.30],[.10,.44],[.24,.530],[.50,.590],[.90,.640],[1.46,.690],[1.10,.590],[.86,.535],[.76,.490],[.80,.450],[.94,.438],[1.20,.468],[1.70,.560],[1.36,.420],[1.14,.345],[1.06,.300],[1.10,.262],[1.22,.250],[1.38,.262],[1.56,.290],[1.36,.190],[1.24,.135],[1.22,.095],[1.30,.070],[1.44,.055],[1.72,0]],s,.018);
     // the roof and the deck behind the glass
     half(M,[[2.21,.44],[2.40,.500],[2.70,.530],[3.14,.560],[2.88,.450],[2.72,.395],[2.68,.350],[2.76,.318],[2.92,.330],[3.18,.380],[2.98,.240],[2.86,.175],[2.84,.130],[2.92,.095],[3.02,.075],[3.20,0]],s,.014);
     half(M,[[4.34,.600],[4.46,.680],[4.77,.740],[4.60,.590],[4.54,.520],[4.60,.460],[4.77,.450],[4.64,.330],[4.58,.250],[4.64,.180],[4.78,.140]],s,.012);});});}],
 // bulbs on the bonnet. 2: the black roof and the line alone.
 olds67:[({both,top,sides,fill,line,disc})=>{const S=d=>d-2.3405,K='#0c0d0f',G='#e0b850',W='#fbf4dc';
   const star=(d,y,r)=>{for(let i=0;i<5;i++){const a=i*2*Math.PI/5,p=(q,b)=>[S(d)+q*Math.sin(b),y+q*Math.cos(b)];fill(G,p(r*1.16,a),p(r*.50,a+Math.PI/5),p(0,0),p(r*.50,a-Math.PI/5));fill(W,p(r*.94,a),p(r*.38,a+Math.PI/5),p(0,0));fill('#a8802c',p(r*.94,a),p(0,0),p(r*.38,a-Math.PI/5));}};
   both(()=>{fill(K,[S(1.70),.985],[S(2.05),1.7],[S(3.40),1.7],[S(4.13),1.7],[S(4.13),.978],[S(3.60),.976],[S(3.22),.968],[S(2.90),.950]);
    line(G,.0065,...Array.from({length:21},(_,i)=>{const d=.06+i*.244;return [S(d),(d<2.8?.850+.006*Math.sin(d):.856+.040*Math.min(1,(d-2.8)/.5))-(d<.3?(.3-d)*.16:0)];}));
    for(let d=.10;d<4.95;d+=.090){if(Math.abs(d-.88)<.44||Math.abs(d-3.801)<.46)continue;disc(G,S(d),.500,.0165);disc(W,S(d),.503,.0095);}
    for(const [d,y,q] of [[2.46,.505,.066],[2.97,.665,.088],[3.22,.800,.040],[3.24,.640,.046],[3.44,.800,.028],[4.30,.750,.078],[4.62,.690,.052],[4.82,.770,.036]])star(d,y,q);});
   top(()=>sides(s=>{fill(K,[S(2.02),0],[S(2.02),s*.80],[S(4.13),s*.90],[S(4.13),0]);fill(K,[S(.13),s*.420],[S(.13),s*.560],[S(1.48),s*.590],[S(1.48),s*.450]);for(let d=.17;d<1.46;d+=.090){const x=.600+.030*(d-.13)/1.35;disc(G,S(d),s*x,.0165);disc(W,S(d),s*x,.0095);}}));},
  ({both,top,sides,fill,line})=>{const S=d=>d-2.3405,K='#0c0d0f',G='#e0b850';
   both(()=>{fill(K,[S(1.70),.985],[S(2.05),1.7],[S(3.40),1.7],[S(4.13),1.7],[S(4.13),.978],[S(3.60),.976],[S(3.22),.968],[S(2.90),.950]);line(G,.0065,...Array.from({length:21},(_,i)=>{const d=.06+i*.244;return [S(d),(d<2.8?.850+.006*Math.sin(d):.856+.040*Math.min(1,(d-2.8)/.5))-(d<.3?(.3-d)*.16:0)];}));});
   top(()=>sides(s=>fill(K,[S(2.02),0],[S(2.02),s*.80],[S(4.13),s*.90],[S(4.13),0])));}],
 // 1: a black nose and bonnet into which the body's colour licks forward in round-ended tongues with a pale outline.
 coupe36:[o=>{const t=studio(o,{front:.400,wb:2.845,half:2.16,y:.62}),{flank,plan,fill,trace,curve}=t,K='#0a0b0e',L='#9cc4f0',look={fire:K,hole:'paint',edge:[L,.014],rim:[L,.013]},side=(x,y)=>[(1440-x)/351,1.095-(y-325)/402],lid=(x,y)=>[(1440-x)/351,(y-240)/200];
   flank(()=>{blaze(t,side,{sheet:[[[1600,-300],[1040,-300],[1055,200],[1100,300],[1150,322],[1214,326],[1206,362],[1140,384],[1060,364],[1040,386],[980,396],[930,380],[890,366],[874,392],[900,420],[862,432],[880,456],[852,470],[898,490],[870,505],[888,520],[848,548],[900,558],[990,572],[1040,604],[1600,604]]],
     tongues:[[13,1140,380,1070,350,1010,354,970,356,944,346],[16,1030,398,950,381,900,356,860,352,810,365,765,356],[10,950,398,900,388,860,392,800,384,740,366,690,362,645,374],[15,1040,425,960,410,900,418,850,432,810,426,780,412],[22,930,452,850,455,780,440,720,402,670,389,600,395,560,378,543,350],[16,800,444,700,420,600,440,540,404,480,374,430,360,380,360,345,338],[12,660,425,600,440,540,436,480,414,430,398,385,386],[20,940,520,860,505,780,496,740,474,690,462,620,470,570,462,538,446],[13,800,525,740,505,700,502,650,508,600,493,555,493],[12,960,548,880,540,800,543,740,520,675,520],[11,1000,476,940,480,900,468,850,474]]
     ,drops:[[12,1174,354,1120,354,1085,336,1040,322,980,318],[10,1034,370,985,380,940,364,900,342,860,330],[10,852,372,820,384,790,380,740,364,680,350],[9,930,402,900,392,860,399,830,405,770,395],[13,1086,397,1050,399,1010,415,960,432,910,422,860,404],[9,856,443,820,445,790,430,740,402,690,380],[12,662,407,620,408,580,395,550,372,520,340],[10,748,444,720,432,690,432,650,440,590,452],[9,574,428,545,415,510,415,460,424],[9,470,388,440,378,400,375,350,384],[15,1010,465,970,485,920,481,860,479,800,480,740,470,690,448],[8,938,460,900,456,860,466,810,470],[10,845,508,800,505,760,490,720,472,670,466],[11,658,490,620,486,580,490,520,482],[8,756,526,730,516,700,512,640,518],[12,920,528,880,526,840,538,780,552]]},look);});
   plan(()=>{for(const s of [1,-1])blaze(t,(x,y)=>{const [d,q]=lid(x,y);return [d,s*q];},{sheet:[[[1500,239],[1140,239],[1120,250],[1180,262],[1140,276],[1160,300],[1120,330],[1100,400],[1500,400]]],
      tongues:[[9,1160,256,1110,252,1060,250,1010,254],[9,1190,284,1130,276,1080,272,1030,280],[9,1190,318,1120,318,1070,306,1020,316],[9,1150,356,1100,350,1050,348,1000,356]],
      drops:[[8,1218,247,1170,243,1120,240,1050,239],[7,1150,262,1100,262,1050,266,1000,264],[9,1210,275,1160,268,1110,262,1070,262],[11,1190,302,1140,296,1080,292,1020,298],[10,1160,332,1100,332,1040,328],[9,1220,340,1170,334,1130,332]]},look);
    // thin scrolls on the point of the bonnet
    for(const s of [1,-1])for(const p of [[[.30,0],[.40,.05],[.52,.035],[.64,.075],[.78,.03],[.86,0]],[[.34,.03],[.46,.085],[.58,.07],[.68,.11],[.78,.085]],[[.36,.0],[.48,.03],[.60,0],[.70,.04],[.80,.0]],[[.44,.10],[.54,.125],[.62,.105]]])trace(curve(p.map(([d,x])=>[d,s*x])),{line:'#8fc0dc',w:.010});
    crest(t,1.98,0,.60,{fire:['#c22a22','#dfe6f0'],plate:'#dfe3ea',line:'#17181c',ribbon:'#c22a22',rows:[['11th',.270,.160,'#5a90e0','#f3f3f3'],['ANNUAL',.030,.082,'#f3f3f3'],['NATIONALS',-.120,.076,'#17181c'],['CINCINNATI',-.350,.055,'#f3f3f3','#17181c']]});});}],
 // 1: a small made-up signature low on each side of the cowl.
 vicky32:[({both,word,disc})=>{const S=d=>d-1.713;both(()=>{word('vicky',S(1.250),.640,.070,'#f4f4f0',{slant:.3});disc('#e8c040',S(1.110),.640,.012);});}],
 // signature on the rear wings with four plain dots before the wheel.
 chevy57:[chevy57Show],
 // 1: a small made-up signature behind the rear wheel. 2: the same with a black roof and bonnet, as on the card.
 gtowagon:[({both,word})=>{const S=d=>d-2.3205;both(()=>{word('haul club',S(4.660),.640,.046,'#f4f4f0',{slant:.3});});},
  ({both,top,fill,word})=>{const S=d=>d-2.3205,K='#08080a';both(()=>{word('haul club',S(4.660),.640,.046,'#f4f4f0',{slant:.3});});top(()=>{fill(K,[S(.02),-.660],[S(.02),.660],[S(1.46),.720],[S(1.46),-.720]);fill(K,[S(1.96),-.74],[S(1.96),.74],[S(4.66),.74],[S(4.66),-.74]);});}],
 // 1: a small made-up signature with a dot on each front wing. 2: the same and two broad white stripes over bonnet and boot.
 ssexpress:[({both,word,disc})=>{const S=d=>d-2.1975;both(()=>{word('xprs',S(1.400),.735,.066,'#f4f4f0',{slant:.3});disc('#e8c040',S(1.275),.737,.014);});},
  ({both,top,sides,word,disc,fill,line})=>{const S=d=>d-2.1975,W='#f0eee8';both(()=>{word('xprs',S(1.400),.735,.066,W,{slant:.3});disc('#d81818',S(1.275),.737,.014);});top(()=>sides(s=>{for(const [a,b] of [[.04,1.44],[4.020,4.80]]){fill(W,[S(a),s*.170],[S(a),s*.400],[S(b),s*.430],[S(b),s*.170]);line(W,.012,[S(a),s*.430],[S(b),s*.460]);}}));}],
 // 1: a small made-up signature with a red dot high on each front wing. 2: the same and a black band with white edges round the tail.
 dart68:[({both,word,disc})=>{const S=d=>d-2.2795;both(()=>{word('slab',S(.440),.745,.066,'#f4f4f0',{slant:.3});disc('#d81818',S(.310),.748,.014);});},
  ({both,top,word,disc,fill,line})=>{const S=d=>d-2.2795,K='#0c0d10',W='#f2f0ea';both(()=>{word('slab',S(.360),.725,.066,W,{slant:.3});disc('#f4f4f0',S(.235),.728,.014);fill(K,[S(4.520),.20],[S(4.460),1.05],[S(4.660),1.05],[S(4.720),.20]);line(W,.012,[S(4.500),.20],[S(4.440),1.05]);line(W,.012,[S(4.740),.20],[S(4.680),1.05]);});top(()=>{fill(K,[S(4.468),-1],[S(4.468),1],[S(4.668),1],[S(4.668),-1]);line(W,.012,[S(4.448),-1],[S(4.448),1]);line(W,.012,[S(4.688),-1],[S(4.688),1]);});}],
 // 1: two white panels edged in black on the bonnet, a white line that climbs over each wheel. 2: a staff car, star and stencils.
 olds442:[t=>{const {flank,plan,line,fill,trace,curve,cut}=studio(t,{front:.985,wb:2.845,rake:-.016,half:2.70,y:.90}),W='#efeeea',K='#0f1013';
  // two white panels on the raised runs, each in a black edge that runs on past its front corners; a black line round the lid
  plan(s=>{const p=(d,x)=>[d,s*x];for(const s of [-1,1]){const p=(d,x)=>[d,s*x];
    fill(K,p(1.500,.058),p(.250,.058),p(.360,.088),p(.360,.420),p(.200,.455),p(1.500,.480));
    fill(W,p(1.465,.088),p(.392,.088),p(.350,.405),p(1.465,.445));
    line(K,.030,p(.150,.560),p(.40,.618),p(1.00,.655),p(1.545,.690),p(1.580,.655),p(1.600,.300),p(1.604,0));}});
  // a silver-white band low on the flank with a fine line over it; both climb to each wheel opening and follow it round
  flank(()=>{const band=(o,w)=>{for(const l of [[[.02,.440+o],[.34,.402+o],[.505,.590+o]],[[1.440,.610+o],[1.640,.395+o],[3.170,.385+o],[3.360,.600+o]],[[4.300,.610+o],[4.450,.405+o],[5.10,.425+o]]])trace((m,q)=>{m(...l[0]);for(const p of l.slice(1))q(...p);},{line:W,w,join:'miter'});};
   band(0,.036);band(.040,.0075);
   for(const [a,h,r] of [[.985,.345,.452],[3.830,.345,.490]])for(const [o,w] of [[-.012,.012]])trace((m,q)=>{for(let i=0;i<=20;i++){const b=(-72+i*7.2)*Math.PI/180;(i?q:m)(a+(r+o)*Math.sin(b),h+(r+o)*Math.cos(b));}},{line:W,w});
   cut('CLUB',.165,.610,.044,W,null,0,{slant:1});});},
  ({both,word,fill,line})=>{const S=d=>d-2.4075,W='#eef0ea';both(()=>{word('STAFF CAR',S(2.300),.735,.085,W);const p=[];for(let i=0;i<10;i++){const a=i*Math.PI/5,r=i%2?.052:.130;p.push([S(2.300)+r*Math.sin(a),.560+r*Math.cos(a)]);}fill(W,...p);word('UNIT 71',S(2.300),.375,.060,W);word('No. 20106',S(4.640),.690,.070,W);for(let i=0;i<4;i++)line(W,.018,[S(1.480),.640+i*.036],[S(1.640),.640+i*.036]);});}],
 // Two yellow words, made up, on each door.
 bigf1:[({both,word})=>{const S=d=>d-2.387;both(()=>{word('MUDDY',S(2.305),2.690,.122,'#f0d428');word('SHOVEL',S(2.305),2.505,.122,'#f0d428');});}],
 // A pink lower half with a white edge that curls over the front wheel, a white pinstripe, invented words, a pink bonnet.
 camarofc:[t=>{const k=studio(t,{front:.620,wb:3.150,half:2.66,y:.95}),{flank,plan,fill,line,fire,trace,curve,cut,disc}=k,W='#f6f1f4',M='#d3216f',P='#f06aa8',V='#2a0e50',O='#f08020';
  flank(()=>{
   // the magenta belt: from the front wheel to the tail under a pale line, a lighter band along its foot
   const e=[[1.030,.628],[1.60,.640],[2.40,.650],[3.20,.664],[3.90,.680],[4.50,.668],[4.90,.650]];
   trace((m,l,b)=>{curve(e)(m,l,b);l(4.90,.02);l(1.030,.02);},{fill:M});fill(P,[1.030,.02],[1.030,.205],[2.40,.215],[3.40,.250],[4.30,.420],[4.90,.460],[4.90,.02]);line(M,.012,[1.030,.232],[2.40,.242],[3.40,.277],[4.30,.447],[4.90,.487]);
   trace(curve([[.620,.632],[1.030,.632],...e.slice(1)]),{line:W,w:.024});
   // the title: a comet with its tail over two heavy words
   fire([[1.340,.700],[1.330,.745],[1.390,.780],[1.500,.782],[1.560,.750],[1.545,.700],[1.450,.672]],[[[[1.50,.755],[1.70,.775],[1.90,.752],[2.12,.790]],.050],[[[1.50,.720],[1.72,.728],[1.88,.706],[2.02,.722]],.042]],[{line:W,w:.026},{fill:'#d8202c'}]);disc(O,1.430,.728,.036);disc('#ffe08a',1.424,.732,.018);
   cut('SUNDAY',1.640,.560,.182,W,V,.020,{slant:1,turn:.03,squash:1.0});cut('MIRACLE',1.700,.382,.182,'#ffd6e8',V,.020,{slant:1,turn:.03,squash:.98});
   cut('GOOD WISHES',2.800,.735,.098,W,V,.010,{squash:1.0,face:'Georgia, serif',font:'700'});trace(curve([[3.300,.845],[3.310,.808],[3.345,.800],[3.310,.790],[3.300,.755],[3.290,.790],[3.255,.800],[3.290,.808]],true),{fill:W});
   for(const [w,d,y,h,b] of [['NO. 26',2.560,.560,.052,.170],['PLUG CO',2.640,.440,.050,.190],['JOKERS',3.010,.530,.050,.170]]){fill(W,[d-b,y-.044],[d-b+.02,y+.044],[d+b,y+.044],[d+b-.02,y-.044]);cut(w,d,y-.003,h,M,null,0,{slant:1});}
   disc(W,3.010,.400,.066);disc(M,3.010,.400,.053);cut('26',3.010,.398,.060,W,null,0,{});
   fill(W,[4.300,.525],[4.320,.615],[4.690,.607],[4.670,.517]);cut('ACE OIL',4.495,.564,.056,M,null,0,{slant:1});});
  plan(()=>{
   // a pink lid that widens towards the screen, a deck to match
   fill(M,[.02,-.215],[.02,.215],[1.74,.345],[1.74,-.345]);for(const s of [-1,1]){line(W,.016,[.02,s*.215],[1.74,s*.345]);fill(P,[.30,s*.055],[1.70,s*.100],[1.70,s*.170],[.30,s*.105]);line(W,.014,[4.10,s*.52],[4.78,s*.52]);}
   fill(M,[4.10,-.52],[4.10,.52],[4.78,.52],[4.78,-.52]);cut('MIRACLE',4.480,0,.150,W,V,.014,{turn:-Math.PI/2,slant:1});cut('70',.560,0,.200,W,V,.016,{turn:-Math.PI/2,slant:1});
   // words and a sunburst in warm colours on the roof
   for(let j=0;j<12;j++){const a=j*Math.PI/6,p=(r,b)=>[2.560+r*Math.cos(a+b),r*Math.sin(a+b)];fill(j%2?O:'#ffd23c',p(.08,-.12),p(.22,0),p(.08,.12));}cut('26TH ANNUAL',2.860,0,.080,'#ffb060',null,0,{turn:-Math.PI/2,squash:1.1});cut('CONVENTION',2.980,0,.080,O,null,0,{turn:-Math.PI/2,squash:1.1});});}],
 // Green wings with orange panels edged in white, berries and a made-up name on the doors of a white cab.
 coe50:[({fill,line,disc,both,top,sides,word})=>{const S=d=>d-2.37,G='#4c9c1c',O='#e0581c',W='#f4f2ea',R='#b81c34';
  const bow=l=>l.map(([d,y])=>[S(d),y]),soft=l=>l.flatMap((p,i)=>i&&i<l.length-1?[-1,1].map(s=>[p[0]*.75+l[i+s][0]*.25,p[1]*.75+l[i+s][1]*.25]):[p]);
  both(()=>{
   fill(G,...soft(bow([[.08,.25],[.08,.86],[.26,1.02],[.42,1.04],[1.08,1.03],[1.30,.90],[1.41,.74],[1.46,.54],[3.30,.54],[3.36,.54]])),[S(3.36),1.05],[S(4.95),1.05],[S(4.95),.25]);
   for(const p of [[[.36,.30],[.30,.50],[.34,.70],[.46,.84],[.66,.905],[.92,.90],[1.08,.85],[1.20,.76],[1.30,.60],[1.36,.44],[1.38,.30]],[[3.52,.30],[3.53,.50],[3.60,.68],[3.74,.83],[3.92,.90],[4.10,.895],[4.28,.85],[4.42,.77],[4.40,.62],[4.46,.46],[4.58,.38],[4.58,.30]]]){const q=soft(soft(bow(p)));fill(O,...q);line(W,.022,...q);}
   for(const [d,y,r] of [[1.46,1.02,.060],[1.55,1.075,.052],[1.56,.965,.056]]){disc(R,S(d),y,r);disc('#f08a98',S(d)-.018,y+.018,r*.22);}line('#2c6c10',.016,[S(1.46),1.08],[S(1.50),1.17],[S(1.58),1.18]);line('#2c6c10',.016,[S(1.55),1.12],[S(1.50),1.17]);
   word('ORCHARD',S(2.12),1.060,.105,O);word('MORNINGS',S(2.12),.915,.088,G);
  });

  top(()=>{fill(G,[S(.08),-1.1],[S(.08),1.1],[S(.255),1.1],[S(.255),-1.1]);sides(s=>{fill(G,[S(.25),0],[S(.262),s*.17],[S(.29),s*.31],[S(.36),s*.43],[S(.50),s*.53],[S(.72),s*.625],[S(.95),s*.715],[S(1.10),s*.83],[S(4.80),s*.83],[S(4.80),s*1.1],[S(.08),s*1.1],[S(.08),0]);fill(G,[S(3.38),s*.775],[S(4.80),s*.775],[S(4.80),s*.90],[S(3.38),s*.90]);});});}],
 // Hand-drawn pinstripes on pearl violet; the pattern is our own.
 hotheap:[({line,both,top,sides})=>{const S=d=>d-1.69,W='#f4ecd8',G='#c89838';
  // a small diamond, long tapering strokes either side of it
  const spear=(c,x,y,l,h,k)=>{line(G,.006,[c(x-.07),y],[c(x),y+h],[c(x+.07),y],[c(x),y-h],[c(x-.07),y]);for(const s of [-1,1]){line(W,.008,[c(x+s*.10),y],[c(x+s*l),y]);line(W,.006,[c(x+s*.08),y+h*.55],[c(x+s*l*.62),y+h*k]);line(W,.006,[c(x+s*.08),y-h*.55],[c(x+s*l*.62),y-h*k]);}};
  both(()=>{line(W,.009,[S(1.10),1.055],[S(1.52),1.062],[S(1.76),1.100],[S(1.98),1.170],[S(2.12),1.215],[S(2.13),1.06],[S(2.10),.90],[S(2.06),.83],[S(1.12),.83],[S(1.09),.87],[S(1.10),1.055]);
   line(G,.006,[S(1.13),1.030],[S(1.52),1.037],[S(1.76),1.075],[S(1.98),1.143],[S(2.10),1.185],[S(2.108),1.06],[S(2.08),.91],[S(2.045),.855],[S(1.14),.855],[S(1.115),.885],[S(1.13),1.030]);spear(S,1.60,.945,.38,.040,1);});
  top(()=>sides(s=>{line(W,.009,[S(2.38),s*.02],[S(2.38),s*.19],[S(2.90),s*.19],[S(2.90),0]);line(W,.009,[S(2.38),0],[S(2.38),s*.03]);line(G,.006,[S(2.41),0],[S(2.41),s*.165],[S(2.87),s*.165],[S(2.87),0]);line(W,.007,[S(2.46),0],[S(2.60),s*.10],[S(2.64),s*.10],[S(2.78),0]);line(G,.006,[S(2.53),0],[S(2.62),s*.065],[S(2.71),0]);line(W,.009,[S(2.96),s*.80],[S(2.96),s*.57],[S(3.16),s*.57],[S(3.16),s*.80]);line(W,.009,[S(.18),s*.80],[S(.18),s*.71],[S(.46),s*.71],[S(.46),s*.80]);}));}],
 // Copper panels edged in a darker line on pearl white, after the way the car itself was painted; the shapes are our own.
 bandit:[({fill,line,both,top,sides})=>{const S=d=>d-1.86,R='#8a3c16',D='#4a1a06';
  const soft=a=>a.flatMap((p,i)=>{const q=a[(i+1)%a.length];return [[p[0]*.78+q[0]*.22,p[1]*.78+q[1]*.22],[p[0]*.22+q[0]*.78,p[1]*.22+q[1]*.78]];}),put=(...a)=>{const b=soft(soft(a));fill(R,...b);line(D,.012,...b,b[0]);};
  both(()=>{put([S(1.42),.560],[S(2.36),.600],[S(2.44),.520],[S(2.36),.460],[S(1.60),.440],[S(1.36),.480]);put([S(1.60),.360],[S(2.30),.380],[S(2.36),.310],[S(2.30),.262],[S(1.72),.255],[S(1.56),.300]);});
  top(()=>sides(s=>{put([S(.44),s*.62],[S(.80),s*.70],[S(1.40),s*.655],[S(1.40),s*.610],[S(.86),s*.590],[S(.50),s*.540]);put([S(3.02),s*.060],[S(3.52),s*.060],[S(3.52),s*.400],[S(3.10),s*.400],[S(3.02),s*.300]);put([S(2.80),s*.70],[S(3.10),s*.775],[S(3.46),s*.745],[S(3.46),s*.700],[S(3.10),s*.715],[S(2.84),s*.665]);put([S(.12),s*.050],[S(.56),s*.040],[S(.56),s*.150],[S(.34),s*.150],[S(.14),s*.230]);}));}],
 // A racing team's stripes, two colours with flames, a pale plain bus, a yellow one: all the words are invented or plain signs.
 busted:(()=>{const S=d=>d-2.4425,P=(k,c,a)=>k.fill(c,...a.map(([d,y])=>[S(d),y])),W='#f2f2ee',K='#101114';
  const lower=(k,c)=>{P(k,c,[[0,0],[1.60,0],[1.60,1.10],[.10,1.10]]);P(k,c,[[1.55,.10],[4.00,.10],[4.00,.425],[1.55,.425]]);k.disc(c,S(4.045),.411,.576);P(k,c,[[4.00,.10],[5.20,.10],[5.20,.425],[4.00,.425]]);},
   sign=(k,bg,ink,t)=>k.tail(()=>{k.fill(bg,[-.690,1.245],[.690,1.245],[.690,1.385],[-.690,1.385]);k.word(t,0,1.315,.100,ink);}),
   // licks of flame trailing back from one root: [length, thickness, how far it wanders, start height]
   flame=(k,c,d,y,s)=>{for(const [L,h,w,o] of [[1.15,.046,.045,.075],[.78,.040,-.040,.015],[1.05,.044,-.048,-.050]]){const n=14,at=(t,e)=>[d+L*s*t,y+o*(.25+1.5*t)+w*Math.sin(t*5.2)+e*h*Math.sin(Math.PI*Math.min(1,.10+t*.9))**.8*(1-t*.55)];P(k,c,[...Array.from({length:n+1},(_,i)=>at(i/n,1)),...Array.from({length:n+1},(_,i)=>at(1-i/n,-1))]);}};
  return [
   bustedShow,
   k=>{const M='#b0106c';k.both(()=>{lower(k,M);k.line(W,.022,[S(1.800),.520],[S(3.180),.520],[S(3.440),.860],[S(3.80),1.080],[S(4.30),1.080],[S(4.66),.86],[S(4.98),.60],[S(4.98),1.330],[S(1.800),1.330],[S(1.800),.520]);for(const [d,y,s] of [[1.92,1.22,.9],[2.02,.62,.9],[2.90,1.24,.9],[3.95,1.22,.9]])flame(k,K,d,y,s);
     k.word('BUSTED',S(2.660),.920,.330,'#d01828',{slant:-.16});k.line(W,.014,[S(1.80),.180],[S(3.44),.180],[S(3.44),.360],[S(1.80),.360],[S(1.80),.180]);});
    k.top(()=>{k.fill(K,[S(1.96),-.72],[S(4.86),-.72],[S(4.86),.72],[S(1.96),.72]);k.fill('#c4c8cc',[S(1.90),-.15],[S(4.90),-.15],[S(4.90),.15],[S(1.90),.15]);k.sides(s=>{k.line(W,.018,[S(2.10),s*.24],[S(4.70),s*.24],[S(4.70),s*.64],[S(2.10),s*.64],[S(2.10),s*.24]);for(const d of [2.20,3.44])flame({fill:(c,...a)=>k.fill(c,...a.map(([x,y])=>[x,s*y]))},'#b8bcc0',d,.44,1.15);
      k.fill(M,[S(0),s*0],[S(.33),0],[S(.36),s*.20],[S(.50),s*.36],[S(.76),s*.50],[S(1.18),s*.66],[S(1.60),s*.82],[S(1.60),s*1.2],[S(0),s*1.2]);});});
    k.tail(()=>k.fill(M,[-1.2,.10],[1.2,.10],[1.2,.425],[-1.2,.425]));sign(k,K,'#d8dadc','SCHOOL BUS');},
   k=>{k.both(()=>{const G='#e8f2fa';for(const [d,y] of [[2.05,1.20],[2.25,1.08],[2.15,.96]])k.line(G,.024,[S(1.80),y],[S(d+.5),y]);
     P(k,G,[[2.62,.62],[2.64,1.10],[2.74,1.26],[2.90,1.31],[3.06,1.26],[3.16,1.10],[3.20,.62],[3.10,.70],[3.01,.61],[2.91,.70],[2.81,.61],[2.72,.70]]);for(const d of [2.82,2.98])k.disc('#3c5ca0',S(d),1.12,.040);k.word('MOON BUS',S(3.950),1.225,.170,'#3c5ca0',{squash:.92});});
    k.top(()=>k.sides(s=>k.fill('#e8f2fa',[S(1.95),s*.30],[S(4.80),s*.30],[S(4.80),s*.42],[S(1.95),s*.42])));sign(k,'#e8f2fa','#3c5ca0','MOON BUS');},
   k=>{k.both(()=>{for(const y of [.50,.74,1.330])k.line(K,.040,[S(1.60),y],[S(5.10),y]);k.word('SCHOOL BUS',S(3.050),1.030,.240,K,{squash:.95});});k.top(()=>k.fill('#f0efe8',[S(2.0),-.70],[S(4.80),-.70],[S(4.80),.70],[S(2.0),.70]));sign(k,K,'#f0b020','SCHOOL BUS');},
  ];})(),
 // The roof over the cab in its own colour, down to the belt behind the doors; an invented line of gold script across its front.
 towncar:['#cc0e58','#e6dab6'].map(R=>({fill,line,word,both,top,tail})=>{const S=d=>d-2.855,A='#c89a3c';
  top(()=>{fill(R,[S(3.380),-.690],[S(5.480),-.690],[S(5.480),.690],[S(3.380),.690]);word('HOLIDAY 12',S(3.640),0,.120,A,{turn:-Math.PI/2,slant:-.2});
   for(const s of [-1,1]){line(A,.014,[S(3.500),s*.08],[S(3.520),s*.20],[S(3.490),s*.32],[S(3.530),s*.42]);line(A,.014,[S(3.800),s*.06],[S(3.790),s*.24],[S(3.830),s*.40]);}});
  both(()=>fill(R,[S(3.380),1.650],[S(4.180),1.650],[S(4.370),1.600],[S(4.480),1.500],[S(4.540),1.380],[S(4.560),1.225],[S(5.480),1.225],[S(5.480),2.02],[S(3.380),2.02]));
  tail(()=>fill(R,[-.90,1.225],[.90,1.225],[.90,1.93],[-.90,1.93]));}),
 // A white roof with red stripes and a blue corner, two white stripes on the bonnet, an invented team's word on the doors.
 mini01:[({fill,line,word,disc,both,top,sides,tail})=>{const S=d=>d-1.8585,K='#0a0b0d',W='#eef0f0',R='#b8202c',B='#20409a';
  top(()=>{fill(K,[S(1.000),-.72],[S(3.470),-.72],[S(3.470),.72],[S(1.000),.72]);fill(W,[S(1.395),-.640],[S(3.150),-.640],[S(3.150),.640],[S(1.395),.640]);
   for(let j=0;j<7;j++){const x=-.455+j*.1400;fill(R,[S(1.580),x],[S(3.050),x],[S(3.050),x+.070],[S(1.580),x+.070]);}
   fill(B,[S(2.410),-.455],[S(3.050),-.455],[S(3.050),.035],[S(2.410),.035]);for(let i=0;i<5;i++)for(let j=0;j<4;j++)disc(W,S(2.490+i*.120),-.390+j*.120,.022);
   sides(s=>{fill(W,[S(.150),s*.170],[S(.965),s*.200],[S(.965),s*.330],[S(.150),s*.275]);});});
  tail(()=>{fill(W,[-.80,1.304],[.80,1.304],[.80,1.5],[-.80,1.5]);});
  both(()=>{word('TEAM 12',S(1.700),.640,.125,W,{squash:.95});line(W,.014,[S(1.440),.560],[S(1.960),.560]);for(const d of [1.55,1.70,1.85])disc(W,S(d),.490,.036);
   fill(W,[S(1.300),1.318],[S(3.260),1.318],[S(3.260),1.500],[S(1.300),1.500]);});}],
 // The box: a night sky with a swirl of cloud, bats and a moon over an invented haulier's name; or a loop of road beside the sea at dusk.
 hiway:[({fill,line,word,disc,both})=>{const S=d=>d-2.930,K='#0c0808',T='#9a6238',M='#3a1e12',W='#f0e2b8';
  both(()=>{const P=(c,a)=>fill(c,...a.map(([d,y])=>[S(d),y]));
   P(K,[[2.340,1.245],[6.620,1.245],[6.620,2.910],[2.340,2.910]]);
   for(const [d,y,r] of [[3.30,2.42,.40],[3.72,2.62,.27],[4.12,2.30,.44],[4.62,2.52,.34],[5.02,2.20,.30],[3.05,1.92,.36],[3.60,1.80,.48],[4.40,1.74,.44],[5.00,1.70,.30],[2.78,1.62,.30]])disc(T,S(d),y,r);
   P(T,[[2.60,1.300],[5.10,1.300],[5.20,1.70],[2.60,1.80]]);
   disc(W,S(3.300),2.420,.255);disc(T,S(3.215),2.470,.225);
   const bat=(d,y,k)=>P(M,[[0,.05],[.05,.14],[.09,.05],[.24,.16],[.52,.13],[.44,.03],[.40,-.08],[.29,-.02],[.21,-.11],[.11,-.05],[0,-.17],[-.11,-.05],[-.21,-.11],[-.29,-.02],[-.40,-.08],[-.44,.03],[-.52,.13],[-.24,.16],[-.09,.05],[-.05,.14]].map(([a,b])=>[d+a*k,y+b*k]));
   bat(4.05,2.440,.95);bat(4.80,2.630,.42);bat(5.42,2.500,.34);bat(3.62,2.720,.30);
   P(M,[[2.60,1.300],[2.60,1.44],[2.80,1.60],[2.95,1.50],[3.15,1.68],[3.35,1.52],[3.60,1.58],[3.80,1.44],[4.10,1.50],[4.40,1.40],[5.10,1.380],[5.10,1.300]]);
   word('MIDNIGHT',S(5.330),2.080,.360,W,{squash:.92,slant:-.10});word('FREIGHT CO.',S(5.330),1.700,.270,W,{squash:.92,slant:-.10});
   P(M,[[.420,1.280],[.500,1.760],[.620,1.560],[.760,1.740],[.860,1.500],[1.180,1.420],[.900,1.300]]);});},
 hiwayShow],
 // A dark band along the box with a lime-framed panel in it, long-pointed scallops on the doors and behind the wheel, more on the roof and the tail.
 milkvan:[({fill,line,word,both,top,tail,sides})=>{const S=d=>d-1.850,L='#8cc020',D='#0a5c28',K='#04120c',W='#e4f2e6';
  both(()=>{const P=(c,a)=>fill(c,...a.map(([d,y])=>[S(d),y]));
   P(K,[[1.840,1.580],[2.120,1.130],[3.960,1.130],[3.960,1.590]]);
   P(L,[[2.020,1.520],[2.200,1.215],[3.930,1.205],[3.930,1.222],[2.300,1.236],[2.200,1.460],[2.260,1.500],[3.930,1.500],[3.930,1.520]]);
   P(D,[[2.060,1.505],[2.215,1.232],[2.268,1.232],[2.150,1.490]]);
   line(L,.009,[S(2.300),1.370],[S(3.900),1.366]);for(const d of [2.380,3.820])P(L,[[d-.080,1.369],[d,1.392],[d+.080,1.369],[d,1.346]]);
   P(K,[[2.520,1.290],[3.660,1.290],[3.660,1.450],[2.520,1.450]]);word('FRESH MILK',S(3.090),1.370,.140,W,{squash:1.0,slant:-.14});
   line(L,.012,[S(1.050),.965],[S(3.930),.965]);
   const F=(a,b)=>{P(L,a);P(D,b);};
   F([[.760,.870],[1.880,.835],[1.330,.812],[1.215,.780],[1.180,.720],[1.215,.660],[1.330,.630],[1.880,.600],[1.180,.590],[1.040,.640],[.930,.760]],[[.850,.850],[1.320,.830],[1.200,.800],[1.150,.720],[1.185,.650],[1.260,.620],[1.180,.612],[1.060,.655],[.960,.770]]);
   F([[2.930,.850],[2.100,.835],[2.560,.805],[2.640,.760],[2.660,.690],[2.620,.620],[2.500,.575],[1.300,.560],[1.250,.470],[1.300,.330],[1.420,.290],[2.660,.310],[1.500,.345],[1.420,.380],[1.390,.450],[1.430,.505],[2.560,.520],[2.690,.570],[2.760,.690]],[[2.880,.835],[2.580,.825],[2.670,.780],[2.690,.690],[2.650,.605],[2.520,.555],[1.320,.542],[1.275,.470],[1.320,.345],[1.420,.310],[1.480,.325],[1.400,.365],[1.365,.450],[1.415,.525],[2.550,.540],[2.665,.585],[2.735,.690]]);
   F([[3.420,.870],[3.960,.850],[3.940,.660],[3.760,.690],[3.640,.780]],[[3.490,.856],[3.930,.836],[3.915,.685],[3.775,.710],[3.655,.798]]);
   word('2',S(3.790),.460,.260,W,{slant:-.20});});
  top(()=>sides(s=>{
   fill(L,[S(1.120),0],[S(3.780),0],[S(3.780),s*.150],[S(1.120),s*.130]);fill(K,[S(1.260),0],[S(3.700),0],[S(3.700),s*.056],[S(1.260),s*.056]);line(W,.008,[S(1.300),s*.034],[S(3.660),s*.034]);
   fill(L,[S(1.120),s*.190],[S(3.780),s*.210],[S(3.780),s*.560],[S(1.120),s*.500]);fill(D,[S(1.300),s*.260],[S(3.740),s*.300],[S(3.740),s*.360],[S(1.340),s*.330]);fill(D,[S(1.300),s*.400],[S(3.740),s*.430],[S(3.740),s*.500],[S(1.300),s*.440]);}));
  tail(()=>{for(const s of [-1,1]){fill(K,[0,1.090],[s*.760,1.090],[s*.700,1.600],[0,1.600]);fill(L,[s*.050,1.040],[s*.620,1.040],[s*.600,.640],[s*.520,.700],[s*.520,.960],[s*.150,.960],[s*.150,.700],[s*.300,.700],[s*.300,.600],[s*.050,.600]);}});}],
 // Two fine cream lines down the bonnet and the boot, one along each flank.
 bird57:[({line,both,top,sides})=>{const S=d=>d-1.936,W='#efe6cc';
  both(()=>line(W,.010,[S(1.10),.700],[S(1.90),.716],[S(2.68),.740]));
  top(()=>sides(s=>{line(W,.012,[S(.20),s*.230],[S(1.34),s*.260]);line(W,.012,[S(3.34),s*.260],[S(4.32),s*.210]);}));}],
 // A red swoosh with licks of flame at its tail, edged in white; a slanted red panel with a number in a white frame over the rear wheel.
 dragtruck:[({fill,line,word,both})=>{const S=d=>d-1.910,R='#c02414',W='#eef0f2',B='#1c2c9c',K='#0a1030';
  both(()=>{const P=(c,a)=>fill(c,...a.map(([d,y])=>[S(d),y])),L=(c,w,a)=>line(c,w,...a.map(([d,y])=>[S(d),y]));
   const top=[[2.485,.985],[2.400,.880],[2.300,.835],[2.200,.838],[2.175,.880],[2.160,.985],[2.090,.880],[1.980,.838],[1.700,.835],[1.300,.856],[.900,.890],[.620,.908],[.420,.890],[.260,.830],[.170,.740],[.135,.620],[.140,.500],[.170,.370]],low=[[.990,.395],[1.250,.372],[1.560,.372],[1.800,.400],[2.000,.455],[2.180,.530],[2.330,.625],[2.420,.735],[2.300,.680],[2.180,.650],[2.060,.650],[1.990,.690],[2.000,.735],[2.080,.750],[2.220,.752],[2.360,.800]];
   P(W,[[.110,.330],[.095,.560],[.130,.760],[.240,.880],[.420,.950],[.640,.968],[1.000,.950],[1.240,.905],[.900,.935],[.620,.940],[.400,.912],[.225,.840],[.150,.700],[.120,.560],[.150,.360]]);
   P(R,[...top,...low]);L(W,.018,[...top,...low,top[0]]);
   P(W,[[.985,.340],[1.300,.318],[1.650,.330],[1.900,.378],[1.700,.288],[1.400,.246],[1.000,.246]]);
   word('RAPID',S(1.430),.605,.290,W,{slant:-.16,squash:1.10});
   P(R,[[3.345,1.052],[2.640,1.052],[2.885,.325],[3.640,.325]]);
   L(W,.028,[[3.980,1.046],[3.560,1.046],[3.430,1.020],[3.370,.950],[3.655,.325]]);L(W,.028,[[1.040,1.046],[2.470,1.046],[2.590,1.020],[2.650,.940],[2.870,.325]]);
   P(W,[[3.010,1.052],[2.950,1.052],[3.225,.325],[3.285,.325]]);
   P(W,[[3.310,.935],[2.870,.935],[2.800,.915],[2.780,.870],[2.850,.590],[2.890,.548],[2.940,.533],[3.370,.533],[3.430,.550],[3.445,.600],[3.390,.880],[3.360,.920]]);
   word('11',S(3.115),.735,.270,R,{slant:-.20});word('11',S(3.115),.735,.245,B,{slant:-.20});void K;});}],
 // Two words in plated letters over a dark red oval on the doors, a line in pink along the roof, holes shot round them.
 mobster:[({fill,line,word,both})=>{const S=d=>d-1.774,R='#7c0c1c',N='#f090c0',W='#f4e8f0',Y='#d8cc70',K='#050508';
  both(()=>{const oval=(d,y,a,b,c)=>fill(c,...Array.from({length:28},(_,i)=>[S(d+a*Math.cos(i*Math.PI/14)),y+b*Math.sin(i*Math.PI/14)]));
   oval(2.200,.622,.300,.105,N);oval(2.200,.622,.290,.095,R);
   for(const [t,d,y] of [['NIGHT',2.175,.770],['OWL',2.090,.500]]){for(const [a,b] of [[-.010,0],[.010,0],[0,-.010],[0,.010],[-.007,-.007],[.007,.007],[-.007,.007],[.007,-.007]])word(t,S(d+a),y+b,.158,N,{slant:-.18,squash:1.06});word(t,S(d),y,.158,'#20222c',{slant:-.18,squash:1.06});}
   fill(R,[S(2.440),.655],[S(2.030),.640],[S(1.930),.612],[S(1.930),.596],[S(2.030),.606],[S(2.440),.600]);
   word('AFTER MIDNIGHT ONLY',S(3.225),1.262,.056,N,{squash:1.02});
   for(const [d,y] of [[3.560,1.150],[3.450,1.075],[2.900,1.185],[2.830,1.150],[2.780,1.030],[2.520,.830],[1.600,.760],[1.560,.700],[1.450,.820]]){const p=(r,c,n,e=0)=>fill(c,...Array.from({length:n},(_,i)=>{const q=r*(1+(i%2?e:-e));return [S(d+q*Math.cos(i*2*Math.PI/n)),y+q*Math.sin(i*2*Math.PI/n)];}));p(.034,Y,14,.12);p(.021,W,10);p(.016,K,10);}
   line(N,.006,[S(3.400),1.150],[S(3.180),1.176],[S(2.990),1.150]);});}],
 // Chartreuse scallops the length of the van: a dark panel with a word up on the side, forks and darts below it, stripes along the roof.
 dodgevan:[({fill,line,word,both,top,sides})=>{const S=d=>d-2.028,L='#a8cc1c',Y='#d8e040',K='#04140c',W='#dff2e4';
  both(()=>{const P=(c,a)=>fill(c,...a.map(([d,y])=>[S(d),y])),dart=(d,y,w,h)=>P(Y,[[d-w,y],[d,y+h],[d+w,y],[d,y-h]]);
   P(K,[[1.310,1.710],[1.310,1.092],[3.820,1.092],[3.640,1.710]]);
   P(L,[[1.431,1.530],[1.551,1.095],[1.640,1.095],[2.875,1.180],[1.751,1.175],[1.670,1.205],[1.640,1.250],[1.612,1.410],[1.640,1.455],[1.700,1.478],[2.200,1.508],[2.980,1.590]]);
   line(L,.010,[S(1.700),1.330],[S(3.740),1.440]);for(const [d,y] of [[1.760,1.333],[3.680,1.437]])dart(d,y,.095,.028);
   P(K,[[2.010,1.250],[3.540,1.250],[3.540,1.494],[2.010,1.494]]);word('GREENLINE',S(2.775),1.395,.178,W,{squash:1.02,slant:-.14});
   line(Y,.012,[S(1.180),.896],[S(3.840),1.036]);dart(1.250,.900,.080,.022);dart(3.770,1.032,.080,.020);
   P(L,[[3.650,.908],[.560,.772],[.174,.756],[.254,.360],[.468,.374],[.520,.430],[.575,.494],[.700,.500],[3.877,.600],[3.890,.640],[.420,.524],[.360,.548],[.345,.574],[.350,.660],[.380,.690],[.450,.713],[3.650,.881]]);
   P(L,[[3.890,.574],[1.123,.436],[1.324,.180],[1.420,.170],[2.554,.200],[1.500,.206],[1.468,.222],[1.404,.350],[1.430,.380],[1.537,.396],[3.440,.500],[3.516,.490],[3.560,.460],[3.620,.390],[3.717,.227],[3.890,.236],[3.760,.276],[3.730,.300],[3.660,.440],[3.670,.480],[3.720,.500]]);
   dart(3.176,.716,.300,.040);
   word('4',S(3.750),.775,.230,W,{slant:-.16});});
  top(()=>sides(s=>{
   fill(L,[S(.640),0],[S(3.560),0],[S(3.560),s*.120],[S(.640),s*.150]);fill(K,[S(.800),0],[S(3.570),0],[S(3.570),s*.045],[S(.800),s*.055]);
   fill(L,[S(.640),s*.210],[S(3.560),s*.180],[S(3.400),s*.230],[S(.790),s*.270],[S(.790),s*.360],[S(3.400),s*.380],[S(3.560),s*.430],[S(.640),s*.430]);
   fill(L,[S(.660),s*.500],[S(3.560),s*.490],[S(3.560),s*.520],[S(.660),s*.560]);}));}],
 // Chartreuse scallops with long points: a dark panel over the load bay, forks on the doors, a run over the rear arch; more on the lid and the roof.
 panel55:[({fill,line,word,both,top,tail,sides})=>{const S=d=>d-2.048,L='#a8cc1c',Y='#d8e040',K='#04140c',W='#dff2e4';
  both(()=>{const P=(c,a)=>fill(c,...a.map(([d,y])=>[S(d),y]));
   P(K,[[2.300,1.590],[2.480,1.262],[4.330,1.252],[4.060,1.610]]);
   P(L,[[2.296,1.570],[2.480,1.262],[2.560,1.258],[3.390,1.264],[2.640,1.310],[2.590,1.345],[2.525,1.490],[2.555,1.530],[2.836,1.556],[2.40,1.574]]);
   line(L,.009,[S(2.640),1.420],[S(4.140),1.412]);for(const d of [2.700,4.080])P(L,[[d-.085,1.416],[d,1.438],[d+.085,1.416],[d,1.394]]);
   P(K,[[2.830,1.330],[3.880,1.330],[3.880,1.500],[2.830,1.500]]);word('GREENLINE',S(3.355),1.412,.150,W,{squash:1.02,slant:-.14});
   line(Y,.011,[S(.250),.980],[S(4.410),.955]);P(Y,[[.190,.980],[.260,.996],[.330,.980],[.260,.964]]);P(Y,[[4.330,.956],[4.400,.972],[4.470,.955],[4.400,.939]]);
   P(L,[[2.546,.862],[.924,.878],[1.020,.720],[1.109,.612],[1.170,.585],[2.704,.580],[1.330,.648],[1.265,.672],[1.196,.785],[1.240,.817]]);
   P(L,[[4.440,.812],[3.010,.840],[2.960,.810],[2.936,.717],[2.902,.590],[2.860,.545],[2.800,.533],[1.160,.527],[1.188,.400],[1.293,.264],[2.730,.262],[1.410,.306],[1.354,.361],[1.326,.440],[1.350,.467],[2.860,.467],[2.950,.500],[3.010,.580],[3.050,.655],[3.110,.682],[3.690,.682],[3.760,.655],[3.830,.590],[4.000,.400],[4.050,.320],[4.110,.314],[4.456,.374],[4.140,.384],[4.070,.420],[3.960,.640],[3.935,.717],[3.980,.757]]);
   word('1',S(4.235),.575,.310,W,{slant:-.20});});
  top(()=>sides(s=>{const B=(x0,x1,a,b,w,e)=>{fill(L,[S(a),s*x0],[S(b),s*x0],[S(b),s*x1],[S(a),s*x1]);fill(e,[S(a+w),s*(x0+w*.6)],[S(b-w),s*(x0+w*.6)],[S(b-w),s*(x1-w*.6)],[S(a+w),s*(x1-w*.6)]);};
   const G='#0a7a38';
   // the lid: a bracket each side of a dark line, narrowing to the nose
   fill(L,[S(.200),0],[S(1.240),0],[S(1.240),s*.175],[S(.200),s*.150]);fill(K,[S(.340),0],[S(1.250),0],[S(1.250),s*.055],[S(.340),s*.045]);
   fill(L,[S(.200),s*.200],[S(1.240),s*.230],[S(1.240),s*.640],[S(1.130),s*.600],[S(1.130),s*.300],[S(.330),s*.262],[S(.330),s*.330],[S(1.240),s*.640],[S(.200),s*.380]);
   fill(L,[S(1.780),0],[S(4.050),0],[S(4.050),s*.150],[S(1.780),s*.175]);fill(K,[S(1.990),0],[S(4.060),0],[S(4.060),s*.052],[S(1.990),s*.052]);
   fill(L,[S(1.780),s*.225],[S(4.050),s*.225],[S(3.900),s*.270],[S(1.930),s*.285],[S(1.930),s*.460],[S(3.900),s*.480],[S(4.050),s*.530],[S(1.780),s*.540]);void B;void G;}));
  tail(()=>{for(const s of [-1,1])fill(L,[s*.040,1.080],[s*.560,1.080],[s*.545,.620],[s*.480,.680],[s*.480,1.010],[s*.110,1.010],[s*.110,.740],[s*.215,.740],[s*.215,.850],[s*.270,.850],[s*.270,.670],[s*.040,.670]);});}],
 // The bonnet and the deck are black from edge to edge.
 mightymav:[({fill,top})=>{const S=d=>d-2.128,K='#101114';top(()=>{fill(K,[S(-.02),-.655],[S(1.535),-.700],[S(1.535),.700],[S(-.02),.655]);fill(K,[S(3.965),-.660],[S(4.46),-.660],[S(4.46),.660],[S(3.965),.660]);});}],
 // One red line on each side under the fold, broken by an invented name on the door.
 dmc:[({line,both,word})=>{const S=d=>d-2.124,R='#a8161a';both(()=>{line(R,.026,[S(.10),.520],[S(1.620),.520]);line(R,.026,[S(2.260),.520],[S(4.16),.520]);word('NORTHWIND',S(1.940),.520,.050,R,{slant:.2});});}],
 // Two hand-drawn lines that follow the wings, an invented name behind the door.
 dragger:[({line,both,word})=>{const S=d=>d-2.390,W='#e6d6f2',P='#f07ac0';both(()=>{
  line(W,.007,[S(1.800),.830],[S(2.300),.800],[S(2.780),.700],[S(2.900),.560]);line(P,.005,[S(1.800),.806],[S(2.290),.776],[S(2.750),.680],[S(2.860),.560]);
  word('LOW TIDE',S(2.290),.560,.060,W,{slant:.25});});}],
 // along the bonnet that go on either side of the engine.
 cyclone65:[({fill,both,top,sides})=>{const S=d=>d-2.188,W='#e4e5e4',K='#26272a';
  const band=(c,o)=>fill(c,[S(.060-o),1.160-o*.5],[S(1.215),1.146-o],[S(1.300),1.128-o],[S(1.395),1.062-o],[S(1.450),1.048-o],[S(2.700),1.020-o],[S(4.300),.905-o],[S(4.700+o),.876-o],[S(4.790+o*1.4),.950],[S(4.735+o),1.034+o],[S(4.200),1.076+o],[S(2.700),1.152+o],[S(1.400),1.184+o],[S(.060-o),1.182+o*.5]);
  both(()=>{band(K,.006);band(W,0);});
  top(()=>sides(s=>fill(W,[S(.02),s*.130],[S(1.555),s*.170],[S(1.555),s*.375],[S(.02),s*.330])));}],
 // Two fine pale lines right along the flank, the lower one just above the skirt, an invented name between them on the door.
 irocz:[({line,both,word})=>{const S=d=>d-2.3725,W='#d6d9dc';both(()=>{for(const [y,z] of [[.500,.545],[.366,.372]])line(W,.007,[S(.42),y],[S(1.60),y+(z-y)*.3],[S(3.2),y+(z-y)*.7],[S(4.60),z]);word('TURBINE-Z',S(2.120),.440,.060,W,{slant:.2,squash:1.1});});}],
 // The dome of the bonnet is black; three short bars of orange low on each wing, a small number behind the door.
 gtx71:[({fill,top,both,word})=>{const S=d=>d-2.4605,K='#101113',O='#e8501c';top(()=>fill(K,[S(.360),-.322],[S(1.690),-.322],[S(1.690),.322],[S(.360),.322]));
  both(()=>{for(const a of [.330,.375,.420])fill(O,[S(a+.02),.690],[S(a+.055),.690],[S(a+.055),.645],[S(a+.02),.645]);for(const a of [4.640,4.685,4.730])fill(O,[S(a),.690],[S(a+.035),.690],[S(a+.035),.645],[S(a),.645]);word('440',S(3.330),.610,.052,'#d9dce0',{slant:.2});});}],
 // An invented inn's name in cream on the painted half of the doors, a thin line under it.
 woody31:[({line,word,both})=>{const S=d=>d-1.7345,C='#e6d9b0';both(()=>{word('SEASIDE INN',S(1.985),.560,.082,C,{squash:.9});line(C,.007,[S(1.60),.478],[S(2.37),.478]);});}],
 // A pale scallop from the front wheel to behind the door, edged in silver that runs on to the nose and swells round its end.
 merc:[({fill,both})=>{const S=d=>d-2.279,V='#c9cdcf',P='#9fd36a';both(()=>{
  fill(V,[S(.200),.735],[S(.80),.742,S(1.60),.700,S(2.250),.610],[S(2.780),.530,S(3.110),.420,S(3.110),.150],[S(1.0),.150],[S(1.0),.680],[S(.200),.705]);
  fill(P,[S(.660),.700],[S(1.00),.702,S(1.62),.655,S(2.200),.566],[S(2.660),.490,S(2.960),.390,S(2.980),.150],[S(.990),.150],[S(1.0),.600]);});}],
 // A small plain name ahead of the door.
 hornet:[({word,both})=>{const S=d=>d-2.415;both(()=>word('TWIN SIX',S(1.400),.800,.036,'#e6dcb8'));}],
 // A pale panel on the bonnet that widens to the screen; a stripe low on the flank that climbs over both wheels.
 maverick:[({fill,line,top,both,word})=>{const S=d=>d-2.128,W='#c9ced2';top(()=>fill(W,[S(.075),-.170],[S(1.410),-.300],[S(1.410),.300],[S(.075),.170]));
  both(()=>{const arc=(a,r)=>{const o=[];for(let i=0;i<=14;i++){const t=Math.PI*(.185+.63*i/14);o.push([S(a-r*Math.cos(t)),.318+r*Math.sin(t)]);}return o;},run=(y,r)=>[[S(.34),y],...arc(.820,r),...arc(3.436,r),[S(4.15),y]];
   line(W,.040,...run(.512,.425));line(W,.010,...run(.549,.462));word('GRABBER',S(1.690),.690,.034,W);});}],
 // A plain invented name on the skirt between the wheels.
 dumper:[({word,both})=>{const S=d=>d-2.97;both(()=>word('ROCK & SON',S(2.040),.780,.070,'#f0ece0'));}],
 // Two thin lines run back along the snout to the glass; a small invented name on the door.
 vision:[({line,sides,top,both,word})=>{const S=d=>d-2.29;top(()=>sides(s=>{line('#6cc8d4',.010,[S(.10),s*.120],[S(1.52),s*.300]);line('#e6e4de',.006,[S(.10),s*.142],[S(1.52),s*.330]);}));both(()=>word('TWIN EIGHT',S(2.60),.440,.044,'#e6e4de'));}],
 // The foot of the body is black ahead of the front wheel and behind the rear one, under a thin line; a small invented name.
 otto:[({fill,line,both,word})=>{const S=d=>d-2.305,K='#0c0d10';both(()=>{fill(K,[S(-.05),.20],[S(.62),.20],[S(.62),.372],[S(-.05),.398]);line(K,.008,[S(-.05),.426],[S(.62),.400]);
  fill(K,[S(4.00),.20],[S(4.85),.20],[S(4.85),.420],[S(4.00),.366]);line(K,.008,[S(4.00),.394],[S(4.85),.452]);word('GT SPECIAL',S(1.560),.560,.036,'#e6e4de');});}],
 // A small plain name behind the front wheel.
 mark3:[({word,both})=>{const S=d=>d-2.4235;both(()=>word('GRAND TOUR',S(1.560),.700,.038,'#e6e4de'));}],
 // The framed panels of the wagon's sides and roof are black under licks of white flame; an invented surf club's name.
 passion:[({fill,word,both,top,sides})=>{const S=d=>d-2.1685,K='#0c0c0f',W='#e9e7ec',G='#8f9097',Q='#c8202c';
  // a lick of flame from (d, y), l long, that rises by h in a wave and thins from w to nothing
  const lick=(at,c,d,y,l,h,w,k=1)=>{const n=14,mid=t=>[d+l*t,y+h*t+.022*k*Math.sin(t*Math.PI*1.7)],e=t=>w*(1-t)**.75*(1-.25*Math.sin(t*Math.PI))*(d===1.56||d===2.80?1:Math.sqrt(Math.min(1,t*4))),P=[];
   for(let i=0;i<=n;i++){const [a,b]=mid(i/n);P.push(at(a,b+e(i/n)));}for(let i=n;i>=0;i--){const [a,b]=mid(i/n);P.push(at(a,b-e(i/n)));}fill(c,...P);};
  both(()=>{const at=(d,y)=>[S(d),y],R=(c,a,b,y,z)=>fill(c,at(a,y),at(b,y),at(b,z),at(a,z));
   R(K,1.56,2.66,.61,.88);R(G,1.56,2.66,.30,.56);fill(K,at(2.80,.61),at(4.455,.61),at(4.325,.88),at(2.80,.88));fill(K,at(2.80,.492),at(4.52,.492),at(4.49,.56),at(2.80,.56));R(K,2.80,2.992,.31,.50);
   for(const [d,y,l,h,w,k] of [[1.56,.800,.42,.030,.050,1],[1.72,.735,.46,.060,.036,-1],[1.98,.775,.40,.030,.032,1],[1.56,.655,.60,.020,.030,1],[2.02,.665,.52,.060,.030,-1],[2.26,.765,.36,.040,.026,1]])lick(at,W,d,y,l,h,w,k);
   for(const [d,y,l,h,w,k] of [[1.56,.505,.44,.010,.030,1],[1.60,.400,.50,.070,.034,-1],[1.90,.455,.42,.030,.026,1],[1.72,.345,.60,.020,.022,1],[2.14,.400,.44,.060,.026,-1],[2.28,.500,.34,.010,.020,1]])lick(at,K,d,y,l,h,w,k);
   for(const [d,y,l,h,w,k] of [[2.80,.800,.40,.020,.044,1],[2.88,.690,.46,.050,.036,-1],[3.10,.750,.36,.040,.030,1],[2.80,.650,.52,.010,.022,1]])lick(at,W,d,y,l,h,w,k);
   word('SURF CLUB',S(3.730),.752,.104,Q,{slant:.22,squash:.88});word('13',S(4.215),.752,.150,W);
   fill(G,at(2.84,.520),at(4.48,.516),at(4.48,.532),at(2.84,.534));lick(at,W,2.82,.400,.12,.05,.030,1);});
  top(()=>sides(s=>{const at=(d,x)=>[S(d),s*x];fill(K,at(1.74,.22),at(4.08,.22),at(4.08,.55),at(1.74,.55));
   for(const [d,x,l,h,w,k] of [[1.94,.470,.70,.010,.050,1],[1.94,.300,.86,.030,.046,-1],[2.30,.400,.80,-.030,.040,1],[2.70,.290,.80,.030,.034,1],[2.86,.470,.72,-.020,.034,-1],[3.30,.370,.62,.030,.026,1]])lick(at,W,d,x,l,h,w,k);}));}],
 // White flames lick back from the cowl along the flank, a thin red line round them.
 honkytonk:[({fill,line,both})=>{const S=d=>d-1.805,W='#eeeae0',Q='#c81e22';
  both(()=>{const f=[[1.500,.850],[1.700,.842],[1.950,.850],[2.200,.838],[2.560,.800],[2.260,.788],[2.050,.760],[1.960,.722],[2.080,.690],[2.300,.690],[2.760,.640],[2.340,.628],[2.080,.600],[1.930,.560],[1.980,.515],[2.160,.500],[2.480,.440],[2.120,.440],[1.880,.420],[1.760,.370],[1.700,.320],[1.500,.310]].map(([d,y])=>[S(d),y]);
   fill(W,...f);line(Q,.009,...f);});}],
 // Orange from the front wing back to two rounded tongues of the body's colour, a white disc with a number and a chequered
 // flag on the door; an orange stripe over bonnet and roof.
 dragbug:[({fill,line,word,disc,both,top,sides})=>{const S=d=>d-1.767,O='#ea5c10',N='#12294e',W='#f4f2ea';
  both(()=>{
   const edge=[[2.02,.768],[1.80,.752],[1.58,.728],[1.46,.700],[1.415,.668],[1.44,.636],[1.54,.604],[1.66,.584],[1.76,.570],[1.62,.546],[1.42,.520],[1.30,.490],[1.255,.450],[1.27,.405],[1.36,.360],[1.52,.318],[1.74,.284],[1.90,.262]].map(([d,y])=>[S(d),y]);
   fill(O,[S(.40),.768],...edge,[S(1.90),.10],[S(.40),.10]);line(N,.010,...edge);
   disc(N,S(2.240),.590,.122);disc(W,S(2.240),.590,.110);word('13',S(2.240),.590,.125,INK);
   for(let i=0;i<5;i++)for(let j=0;j<5;j++){const d=1.920+i*.030,y=.560+j*.032+.010*Math.sin(i*1.4)+i*.008;fill((i+j)%2?W:'#0d0d0f',[S(d),y],[S(d+.030),y+.008],[S(d+.030),y+.040],[S(d),y+.032]);}
   word('STRIP TESTED',S(1.660),.450,.036,W);word('DRAG 600',S(1.500),.390,.030,W);
  });
  top(()=>{fill(O,[S(-.1),-.120],[S(4),-.120],[S(4),.120],[S(-.1),.120]);sides(s=>line(N,.010,[S(-.1),s*.126],[S(4),s*.126]));
   disc(N,S(.480),0,.148);disc(W,S(.480),0,.138);word('13',S(.480),0,.165,INK,{turn:-Math.PI/2});});}],
 // A broad orange stripe over nose, roof and tail with a dark edge; white discs with a black number on flanks, nose and tail.
 k917:[({fill,line,word,disc,both,top,sides})=>{const S=d=>d-2.190,O='#ee6a14',N='#12294e',W='#f7f6f2';
  both(()=>{disc(W,S(1.780),.430,.225);word('20',S(1.780),.430,.285,INK);word('GRAND 24',S(2.520),.470,.044,N);});
  top(()=>{fill(O,[S(-.1),-.170],[S(4.4),-.170],[S(4.4),.170],[S(-.1),.170]);sides(s=>line(N,.014,[S(-.1),s*.178],[S(4.4),s*.178]));
   disc(W,S(.850),0,.170);word('20',S(.850),0,.230,INK,{turn:-Math.PI/2});sides(s=>{disc(W,S(3.800),s*.780,.118);word('20',S(3.800),s*.780,.142,INK,{turn:Math.PI/2});});});}],
 // A plain name on the front wing.
 mustang92:[({word,both})=>{const S=d=>d-2.2065;both(()=>word('FIVE LITRE',S(1.500),.560,.040,'#e2e2de'));}],
 mustang69:[({fill,line,both})=>{const S=d=>d-2.3565,K='#0d0d0f',G='#c8b45a';
  both(()=>{
   fill(K,[S(3.300),.236],[S(1.460),.236],[S(1.400),.262],[S(1.262),.560],[S(1.268),.592],[S(1.300),.604],[S(3.010),.604],[S(3.010),.590],[S(1.560),.552],[S(1.476),.540],[S(1.470),.520],[S(1.556),.336],[S(1.600),.318],[S(3.300),.318]);
   line(G,.008,[S(3.300),.336],[S(1.610),.336],[S(1.572),.350],[S(1.496),.514],[S(1.500),.526],[S(1.566),.536],[S(3.010),.576]);
   fill(K,[S(4.130),.236],[S(4.800),.250],[S(4.800),.318],[S(4.100),.318]);line(G,.008,[S(4.100),.336],[S(4.800),.336]);
  });}],
 // A plain name on the front wing, a small crossed pair of pennants low behind the wheel.
 galaxie:[({word,line,both})=>{const S=d=>d-2.3615,W='#e6e4de';both(()=>{word('STARLIGHT 65',S(.395),.705,.040,W);for(const s of [-1,1])line(W,.007,[S(1.440+s*.045),.455],[S(1.440-s*.045),.505]);word('V8',S(1.440),.435,.028,W);});}],
 // A white lower half, a flame along the flank with an invented word in it, a bird of flame on the bonnet, two stripes.
 firebirdfc:[({fill,line,word,both,top})=>{const S=d=>d-2.195,W='#f1f0ea',R='#c81a18',O='#ee7a1c',Y='#f8cc20',K='#4a0a0c';
  const flow=runs=>runs.flatMap(r=>Array.from({length:(r.length-1)*8},(_,n)=>{const i=Math.floor(n/8),t=n%8/8,[a,b,c,d]=[r[Math.max(0,i-1)],r[i],r[i+1],r[Math.min(r.length-1,i+2)]];return [0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t**3));})).map(([d,y])=>[S(d),y]);
  both(()=>{
   const low=flow([[[-.10,.370],[.12,.400],[.30,.500],[.50,.610],[.72,.645],[.95,.600],[1.40,.560],[2.20,.560],[2.75,.590],[3.05,.700],[3.30,.830],[3.60,.880],[4.00,.880],[4.35,.850],[4.58,.780]],[[4.58,.780],[4.40,.740],[4.27,.640],[4.25,.520],[4.34,.360]],[[4.34,.360],[4.34,-.10]],[[4.34,-.10],[-.10,-.10]],[[-.10,-.10],[-.10,.370]]]);
   fill(W,...low);line(R,.016,...low.slice(0,17*8));
   // the flame: blunt behind the front wheel, two long tongues ahead of the rear one
   const f=flow([[[.98,.300],[1.00,.520],[1.16,.660],[1.60,.735],[2.10,.735],[2.55,.690],[2.90,.690],[3.26,.800]],[[3.26,.800],[3.08,.640],[2.84,.590],[2.70,.560],[2.72,.500],[2.90,.490],[3.14,.560]],[[3.14,.560],[2.96,.390],[2.64,.310],[2.20,.250],[1.70,.225],[1.30,.250],[.98,.300]]]);
   fill(W,...f.map(([u,y])=>[u+(u-S(2.0))*.020,y+(y-.49)*.085]));fill(R,...f);line(O,.012,...f,f[0]);
   const c=flow([[[2.60,.600],[2.78,.640],[2.98,.660],[2.84,.560],[2.66,.545],[2.60,.600]]]);fill(O,...c);
   word('WILDFIRE',S(1.835),.478,.262,K,{squash:.98});word('WILDFIRE',S(1.822),.490,.262,Y,{squash:.98});
   word('No.77',S(1.36),.180,.066,R,{slant:1});
  });
  top(()=>{
   for(const s of [-1,1]){const p=(...q)=>q.map(([d,x])=>[S(d),x*s]);
    fill(W,...p([.62,.075],[1.68,.120],[1.68,.230],[.62,.150]));fill(W,...p([2.70,.070],[3.42,.070],[3.42,.230],[2.70,.230]));
    // feathers, long ones outside
    for(let j=0;j<7;j++){const a=1.95-j*.235,L=.56+.05*Math.sin(j*.45),o=[1.02+j*.030,.040],X=[Math.cos(a),Math.sin(a)],P=(r,k)=>[o[0]+X[0]*L*r-X[1]*k,o[1]+X[1]*L*r+X[0]*k];
     const h=flow([[o,P(.35,.040),P(.72,.062),P(1,.012)],[P(1,.012),P(.80,-.004),P(.45,-.024),o]]).map(([u,v])=>[u,v*s]);fill(j%2?R:O,...h);line(Y,.009,...h,h[0]);}
    fill(O,...p([.66,0],[.76,.050],[.90,.040],[1.06,.085],[1.34,.050],[1.60,.110],[1.52,0]));}
   line(Y,.010,[S(.72),0],[S(1.50),0]);
  });}],
 // Two black stripes from the grille over bonnet and roof to the tail.
 customamx:[({line,top})=>{top(()=>{for(const s of [-1,1])for(const [a,b] of [[-2.20,-.55],[-.13,.86],[1.52,2.42]])line('#0c0c0f',.118,[a,s*.098],[b,s*.098]);});}],
 // An invented oil firm: its roundel with a comet, words either side.
 rocketoil:[({fill,word,disc,both,flipped})=>{const S=d=>d-2.8185,O='#e2570f',W='#f6f3ea',N='#12306e';
  both(()=>{const x=S(3.05),y=1.905;disc(N,x,y,.232);disc(W,x,y,.216);disc(O,x,y,.196);fill(W,[x-.215,y-.062],[x+.215,y-.062],[x+.215,y+.062],[x-.215,y+.062]);word('COMET',x,y,.088,N);
   const s=flipped()?-1:1;word('RACING',x-.590*s,y,.105,W);word('FUEL',x+.510*s,y,.105,W);});}],
 // A chequered band between the wheels that runs out to a point over the front one; an invented firm's name; a red bolt.
 maxitaxi:[({fill,word,both})=>{const S=d=>d-2.2225,K='#121214',W='#f0eef4',R='#cf1f2a',T=.812,B=.362,c=.165,h=.110;
  const f=y=>.800+Math.sqrt(Math.max(.2,.505**2-(y-.350)**2))-.02+.10*Math.max(0,(y-.70)/.11),b=y=>3.645-Math.sqrt(Math.max(.05,.545**2-(y-.408)**2));
  both(()=>{const ys=Array.from({length:12},(_,i)=>B+(T-B)*i/11);
   fill(K,...ys.map(y=>[S(f(y)),y]),...[...ys].reverse().map(y=>[S(b(y)),y]));
   fill(K,[S(.170),.800],[S(.60),T],[S(1.30),T],[S(1.30),.770],[S(1.12),.775],[S(.80),.800],[S(.42),.795]);
   for(let j=0;j<4;j++)for(let i=0;i<16;i++)if((i+j)%2===0){const y0=B+.012+j*h,y1=Math.min(T-.022,y0+h),x0=1.02+i*c,x1=x0+c,p=y=>[Math.max(x0,f(y)+.012),Math.min(x1,b(y)-.012)],[a0,a1]=p(y0),[c0,c1]=p(y1);if(a1>a0||c1>c0)fill(W,[S(Math.min(a0,Math.max(a0,a1))),y0],[S(Math.max(a0,a1)),y0],[S(Math.max(c0,c1)),y1],[S(c0),y1]);}
   fill(W,[S(1.62),.575],[S(3.02),.575],[S(3.02),.735],[S(1.62),.735]);fill(W,[S(1.95),.480],[S(2.70),.480],[S(2.70),.580],[S(1.95),.580]);
   word('CITY CAB CO.',S(2.320),.655,.128,R);word('FARE 25 A MILE',S(2.320),.530,.052,R);
   fill(R,[S(4.190),.735],[S(4.330),.735],[S(4.285),.672],[S(4.370),.672],[S(4.200),.560],[S(4.250),.640],[S(4.160),.640]);word('CALL 442',S(4.270),.775,.030,R);
  });}],
 // A long black dart from the front wing to the tail, with a name in it.
 bucket:[({fill,line,word,both})=>{const S=d=>d-2.170;both(()=>{fill('#101113',[S(1.300),.860],[S(3.050),.905],[S(3.400),1.030],[S(4.640),1.060],[S(4.640),.985],[S(3.560),.960],[S(3.180),.800],[S(1.620),.780]);line('#f2ead0',.006,[S(1.300),.872],[S(3.040),.917],[S(3.390),1.042],[S(4.640),1.072]);word('BREAKAWAY',S(2.900),.850,.050,'#f2ead0',{slant:1});});}],
 // A band between two creases, cut round the wheels, in a dark line; a name on the front wing.
 silverado:(()=>{
  const S=d=>d-2.2625,A=.770,Z=3.755,lip=(a,r)=>Array.from({length:21},(_,i)=>{const q=Math.PI*(i/20*1.2-.1);return [S(a-r*Math.cos(q)),Math.max(1.105,.780+r*Math.sin(q))];});
  const band=(W,L,T)=>({fill,line,word,both})=>both(()=>{const r=.588;
   const edge=[[S(-.1),1.560],[S(-.1),1.105],...lip(A,r),...lip(Z,r),[S(4.9),1.105],[S(4.9),1.560]];
   fill(W,...edge);line(L,.008,...edge,edge[0]);line(L,.006,[S(-.1),1.576],[S(4.9),1.576]);
   word('HIGHLAND',S(1.440),1.420,.050,T,{slant:1});word('4x4',S(1.440),1.350,.044,T);});
  return [band('#ece6d2','#2a1a10','#a8842c'),band('#c4c6c8','#1c1d20','#8a0c1c'),band('#bd9440','#0d0e10','#17181b')];
 })(),
 // Small bright lettering at the end of the spear.
 dodge330:[({word,both})=>{const S=d=>d-2.5115;both(()=>{word('330',S(5.060),.735,.058,'#e6e4de');word('BIG EIGHT 426',S(1.520),.850,.030,'#e6e4de');});}],
 // The cab in orange, drawn out in long flames over the box; an invented name on a dark red banner; a stripe over the brow.
 haulflame:[({fill,line,word,both,top})=>{const S=d=>d-2.410,O='#cc4212',Y='#f0c078',W='#f4efe4',M='#6e0f1a',G='#f2b81c';
  const flow=runs=>runs.flatMap(r=>Array.from({length:(r.length-1)*10},(_,n)=>{const i=Math.floor(n/10),t=n%10/10,[a,b,c,d]=[r[Math.max(0,i-1)],r[i],r[i+1],r[Math.min(r.length-1,i+2)]];return [0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t**3));})).map(([d,y])=>[S(d),y]);
  const blaze=(...runs)=>{const p=flow(runs);fill(O,...p);line(Y,.014,...p,p[0]);};
  both(()=>{
   blaze([[-0.23,2.68],[2.30,2.68]],
    [[2.30,2.68],[2.21,2.34],[2.53,2.28],[2.99,2.42],[3.45,2.52],[3.73,2.45],[4.02,2.29],[4.37,2.20],[4.88,2.13]],
    [[4.88,2.13],[4.47,2.07],[4.08,2.14],[3.68,2.27],[3.39,2.30],[3.10,2.21],[2.82,2.02],[2.53,1.88],[2.34,1.93],[2.30,1.84],[2.47,1.74],[2.76,1.79],[3.10,1.97],[3.45,2.13],[3.73,2.07],[4.05,1.90],[4.48,1.96],[4.94,2.00]],
    [[4.94,2.00],[4.62,1.85],[4.36,1.70],[3.99,1.68],[3.70,1.83],[3.45,1.82],[3.18,1.64],[2.87,1.41],[2.53,1.28],[2.34,1.37],[2.30,1.26],[2.47,1.15],[2.78,1.19],[3.10,1.41],[3.39,1.61],[3.68,1.61],[4.31,1.62]],
    [[4.31,1.62],[3.79,1.50],[3.45,1.50],[3.16,1.33],[2.93,1.06],[2.76,0.81],[2.57,0.54]],
    [[2.57,0.54],[2.30,0.35],[1.95,0.38],[1.60,0.59],[1.38,0.79],[1.09,0.93],[0.80,0.98],[-0.23,0.96]],
    [[-0.23,0.96],[-0.23,2.68]]);
   // the banner: blunt ahead, a long curl behind
   const b=o=>flow([[[3.10-o,.86],[3.12-o,1.18],[3.40,1.40+o],[4.10,1.43+o],[4.70,1.50+o],[5.36+o*2,1.86+o]],[[5.36+o*2,1.86+o],[5.16+o,1.50],[4.90+o,1.22-o],[4.40,1.07-o],[3.80,1.06-o],[3.36,1.02-o],[3.10-o,.86]]]);
   fill(W,...b(.026));fill(M,...b(0));word('FIRE BUS',S(3.960),1.235,.270,G);
  });
  top(()=>{fill(O,[S(-.20),-1.2],[S(2.35),-1.2],[S(2.35),1.2],[S(-.20),1.2]);
   for(const s of [-1,1]){const p=flow([[[2.30,1.04],[3.10,.94],[4.90,.90]],[[4.90,.90],[4.00,.74],[3.30,.80],[2.70,.80],[2.60,.72],[2.80,.62],[3.40,.60],[4.40,.66]],[[4.40,.66],[3.50,.44],[2.90,.42],[2.60,.46],[2.50,.36],[2.70,.24],[3.30,.20],[3.90,.24]],[[3.90,.24],[3.10,.08],[2.60,.09],[2.30,.09]],[[2.30,.09],[2.30,1.04]]]).map(([d,x])=>[d,x*s]);fill(O,...p);line(Y,.014,...p.slice(0,-10));}
   fill('#0a3c80',[S(1.00),-.075],[S(2.62),-.075],[S(2.62),.075],[S(1.00),.075]);});}],
 // Red flames in gold lines ahead of, between and behind the wheels, a figure on the door, red down the bonnet and the deck.
 greenwood:[({fill,line,word,both,top,flipped})=>{const S=d=>d-2.2295,W='#f2efe6',Y='#d8961c',R='#b8141c';
  const flow=runs=>runs.flatMap(r=>Array.from({length:(r.length-1)*10},(_,n)=>{const i=Math.floor(n/10),t=n%10/10,[a,b,c,d]=[r[Math.max(0,i-1)],r[i],r[i+1],r[Math.min(r.length-1,i+2)]];return [0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t**3));})).map(([d,y])=>[S(d),y]);
  const blaze=(...runs)=>{const p=flow(runs);fill(R,...p);line(Y,.012,...p,p[0]);};
  both(()=>{
   blaze([[.120,.180],[.170,.330],[.330,.470],[.620,.610]],[[.620,.610],[.470,.440],[.420,.330],[.500,.180]],[[.500,.180],[.300,.170],[.120,.180]]);
   blaze([[1.330,.200],[1.360,.420],[1.330,.600],[1.420,.690],[1.900,.700],[2.420,.640]],[[2.420,.640],[2.080,.610],[1.860,.570],[1.800,.520],[1.900,.480],[2.140,.490],[2.460,.460]],[[2.460,.460],[2.160,.400],[1.780,.370],[1.700,.320],[1.800,.280],[2.200,.290],[2.700,.240]],[[2.700,.240],[2.300,.190],[1.800,.180],[1.330,.200]]);
   blaze([[2.520,.190],[2.760,.300],[2.860,.440],[2.900,.620],[3.040,.790]],[[3.040,.790],[3.020,.600],[3.060,.420],[3.080,.200]],[[3.080,.200],[2.800,.180],[2.520,.190]]);
   blaze([[3.880,.330],[3.880,.560],[3.980,.690],[4.250,.740],[4.640,.760]],[[4.640,.760],[4.400,.660],[4.200,.610],[4.140,.550],[4.240,.500],[4.440,.500],[4.640,.460]],[[4.640,.460],[4.400,.390],[4.120,.330],[3.880,.330]]);
   word('WIDE LOAD',S(4.080),.806,.056,W);
   const s=flipped()?1:-1,X=(u,y)=>[S(2.250)-s*(u+(y-.47)*.17),y],one=(c,o)=>{fill(c,...[[-.200-o,.370-o],[-.200-o,.440+o],[.010-o,.720+o],[.110+o,.720+o],[.110+o,.440+o],[.170+o,.440+o],[.170+o,.370-o],[.110+o,.370-o],[.110+o,.262-o],[.000-o,.262-o],[.000-o,.370-o]].map(p=>X(...p)));};
   one(W,.024);one(R,0);fill('#0a0a0e',...[[-.090,.440],[.005,.440],[.005,.575]].map(p=>X(...p)));});
  top(()=>{fill(R,[S(.560),-.150],[S(.640),-.215],[S(1.745),-.345],[S(1.745),.345],[S(.640),.215],[S(.560),.150]);for(const s of [-1,1])line(W,.010,[S(.600),.120*s],[S(.660),.190*s],[S(1.730),.315*s]);line(W,.010,[S(.600),-.125],[S(.600),.125]);
   for(const s of [-1,1]){const p=flow([[[.150,.420],[.500,.470],[1.000,.560],[1.520,.640]],[[1.520,.640],[1.150,.640],[.900,.680],[.960,.740],[1.300,.800]],[[1.300,.800],[.900,.830],[.500,.840],[.300,.840]],[[.300,.840],[.500,.700],[.440,.560],[.150,.420]]]).map(([d,x])=>[d,x*s]);fill(R,...p);line(Y,.012,...p,p[0]);fill(R,[S(3.560),.060*s],[S(4.240),.060*s],[S(4.240),.560*s],[S(3.560),.560*s]);line(Y,.010,[S(3.560),.060*s],[S(4.240),.060*s],[S(4.240),.560*s],[S(3.560),.560*s],[S(3.560),.060*s]);}});}],
 // Fine black coach lines: round the wheel covers and the panels of bonnet and roof, with scrolls where they end.
 airflow:[({line,both,top})=>{const S=d=>d-2.115,K='#120d0c';
  // a scroll: a curl of n turns at (d, y) that unwinds towards the angle a0; k: which way round
  const curl=(d,y,r,a0,k,n=1.35)=>Array.from({length:29},(_,i)=>{const t=i/28,q=r*(.10+.90*t),a=a0-k*(1-t)*n*2*Math.PI;return [S(d+q*Math.cos(a)),y+q*Math.sin(a)];});
  const bow=(...p)=>Array.from({length:17},(_,i)=>{const t=i/16,a=(1-t)**3,b=3*(1-t)**2*t,c=3*(1-t)*t*t,e=t**3;return [S(a*p[0][0]+b*p[1][0]+c*p[2][0]+e*p[3][0]),a*p[0][1]+b*p[1][1]+c*p[2][1]+e*p[3][1]];});
  both(()=>{
   // the cover over the rear wheel
   line(K,.020,...bow([3.345,.170],[3.360,.480],[3.440,.700],[3.640,.780]),...bow([3.640,.780],[3.860,.840],[4.060,.700],[4.200,.520]),...bow([4.200,.520],[4.300,.380],[4.380,.260],[4.500,.170]));line(K,.012,[S(3.345),.170],[S(4.500),.170]);
   line(K,.022,...curl(3.500,.300,.085,-1.9,1));line(K,.017,...curl(3.440,.470,.050,1.2,-1));line(K,.017,...curl(3.670,.250,.050,2.6,-1));line(K,.012,...bow([3.360,.430],[3.420,.420],[3.440,.360],[3.520,.386]));line(K,.012,...bow([3.560,.225],[3.700,.215],[3.760,.190],[3.900,.176]));
   // the back of the front wing
   line(K,.022,...curl(1.040,.330,.075,-1.6,1));line(K,.017,...curl(.985,.480,.044,1.0,-1));line(K,.022,...bow([.955,.560],[.930,.690],[.800,.800],[.640,.862]));line(K,.012,...bow([1.060,.258],[1.180,.235],[1.260,.215],[1.400,.206]));
   });
  top(()=>{for(const s of [-1,1]){const m=l=>l.map(([d,x])=>[d,x*s]);
   // bonnet: a frame, curls at its front corners and along the middle
   line(K,.013,...m([[S(1.800),0],[S(1.840),.300],[S(1.780),.420],[S(1.200),.375],[S(.600),.290]]));line(K,.011,...m(curl(.560,.235,.052,1.4,-1)));line(K,.011,...m([[S(1.800),.040],[S(1.420),.040]]));line(K,.010,...m(curl(1.380,.052,.034,-1.2,1)));line(K,.010,...m(bow([1.340,.040],[1.220,.070],[1.180,-.040],[1.060,.000])));line(K,.010,...m([[S(1.040),.030],[S(.700),.030]]));line(K,.010,...m(curl(.670,.048,.030,-1.2,1)));
   // roof
   line(K,.013,...m([[S(2.360),0],[S(2.350),.300],[S(2.420),.400],[S(3.000),.420],[S(3.420),.400],[S(3.460),.340],[S(3.460),0]]));line(K,.010,...m(curl(2.430,.060,.034,3.4,1)));line(K,.010,...m(curl(2.420,.150,.024,3.4,1)));}});}],
 // Red flames in gold lines back from both wheels and over the bonnet's edges, a slab-footed figure one on the door.
 elcamino:[({fill,line,word,both,top,flipped})=>{const S=d=>d-2.213,W='#f2efe6',Y='#d8961c',R='#b8141c';
  const flow=runs=>runs.flatMap(r=>Array.from({length:(r.length-1)*10},(_,n)=>{const i=Math.floor(n/10),t=n%10/10,[a,b,c,d]=[r[Math.max(0,i-1)],r[i],r[i+1],r[Math.min(r.length-1,i+2)]];return [0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t**3));})).map(([d,y])=>[S(d),y]);
  const blaze=(k,...runs)=>{const p=flow(runs.map(r=>r.map(([d,y])=>[d,y*k])));fill(R,...p);line(Y,.013,...p,p[0]);};
  both(()=>{
   blaze(1,[[.060,.740],[.800,.752],[1.700,.744],[2.600,.728],[3.640,.770]],[[3.640,.770],[3.180,.672],[2.860,.640],[2.560,.642],[2.440,.606],[2.560,.570],[2.860,.576],[3.260,.640]],[[3.260,.640],[2.960,.520],[2.560,.500],[2.140,.560],[1.880,.566],[1.780,.520],[1.900,.476],[2.260,.470],[2.620,.430],[3.140,.480]],[[3.140,.480],[2.760,.350],[2.300,.318],[1.700,.310],[1.260,.316]],[[1.260,.316],[1.160,.560],[.740,.700],[.320,.560],[.200,.400],[.060,.400]],[[.060,.400],[.060,.740]]);
   blaze(1,[[4.080,.440],[4.050,.600],[4.120,.720],[4.420,.765],[5.000,.800]],[[5.000,.800],[4.780,.690],[4.560,.660],[4.460,.616],[4.560,.576],[4.760,.590],[5.000,.560]],[[5.000,.560],[4.760,.470],[4.400,.420],[4.080,.440]]);
   // two black licks in the red behind the front wheel, and the name on a swept red panel
   for(const [d,y,l,h] of [[1.560,.590,.300,.046],[1.440,.420,.260,.040]]){const p=Array.from({length:25},(_,i)=>{const a=i/24*2*Math.PI,k=Math.cos(a);return [S(d+l*(k>0?k:k*.42)),y+(k>0?.030*k*k:0)+h*Math.sin(a)*(k>0?(1-k)**.8:1)];});fill('#0a0a0d',...p);line(Y,.011,...p,p[0]);}
   {const p=flow([[[4.640,.905],[4.250,.900],[3.900,.880]],[[3.900,.880],[3.830,.830],[3.840,.770]],[[3.840,.770],[4.250,.782],[4.560,.785]],[[4.560,.785],[4.660,.820],[4.860,.900]],[[4.860,.900],[4.760,.888],[4.640,.905]]]);fill(R,...p);line(W,.012,...p,p[0]);}
   word('RED BED',S(4.215),.838,.088,W);
   // the numeral leans back on both sides of the car
   const s=flipped()?1:-1,one=(c,o)=>{const p=[[-.128-o,.300-o],[-.128-o,.372+o],[-.066-o*.6,.372+o],[-.066-o*.6,.660-o],[-.128-o,.640-o],[-.128-o,.712+o*.6],[-.030,.780+o],[.072+o,.780+o],[.072+o,.372+o],[.120+o,.372+o],[.120+o,.300-o]];fill(c,...p.map(([u,y])=>[S(2.130)-s*(u+(y-.54)*.16),y]));};
   one(W,.030);one(R,0);
   });
  top(()=>{for(const s of [-1,1]){const p=flow([[[.060,.300],[.300,.360],[.660,.420],[1.180,.470]],[[1.180,.470],[.860,.500],[.700,.540],[.760,.590],[.900,.600],[1.340,.640]],[[1.340,.640],[1.000,.690],[.700,.700],[.400,.720],[.060,.760]],[[.060,.760],[.060,.300]]]).map(([d,x])=>[d,x*s]);fill(R,...p);line(Y,.013,...p,p[0]);}});}],
 // Red between the two bright lines of the spear and up the end of the fin; a small word ahead of it.
 fury58:[({fill,word,both})=>{const S=d=>d-2.2335;
  both(()=>{fill('#b0141c',[S(.090),.560],[S(1.6),.612],[S(3.0),.642],[S(4.560),.672],[S(4.810),1.030],[S(5.02),1.080],[S(5.02),.660],[S(4.880),.572],[S(3.0),.572],[S(1.6),.566],[S(.090),.552]);word('REDFIN',S(4.330),.745,.050,'#d8b448');});}],
 // White flames in yellow and red along the flank, the bonnet and the roof, a broad red stripe over the top, a name in a red flame.
 dairy:[({fill,line,word,both,top})=>{const S=d=>d-2.12,W='#f4eedc',Y='#f0a41c',R='#c4201c';
  // a lick: from a root it swells, bends and ends in a point behind; o widens it for the lines round it
  const lick=(c,o,x0,y0,h,x1,y1,b)=>{const up=[],dn=[],n=20;for(let i=0;i<=n;i++){const t=i/n,x=x0+(x1-x0)*t,y=y0+(y1-y0)*t+b*Math.sin(Math.PI*t),w=h*(1-t)**.75*(1+.35*Math.sin(Math.PI*Math.min(1,t*1.6)))+o*(1-t*.6);up.push([S(x),y+w]);dn.push([S(x),y-w]);}fill(c,...up,...dn.reverse());};
  // a field of flame: runs of points, each drawn as one smooth curve, that meet in sharp tips
  const flow=runs=>runs.flatMap(r=>Array.from({length:(r.length-1)*10},(_,n)=>{const i=Math.floor(n/10),t=n%10/10,[a,b,c,d]=[r[Math.max(0,i-1)],r[i],r[i+1],r[Math.min(r.length-1,i+2)]];return [0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t**3));})).map(([d,y])=>[S(d),y]);
  const blaze=(runs)=>{const p=flow(runs);fill(W,...p);line(R,.034,...p,p[0]);line(Y,.018,...p,p[0]);};
  const drop=(d,y,l,h)=>{const p=Array.from({length:25},(_,i)=>{const a=i/24*2*Math.PI,k=Math.cos(a);return [S(d+l*(k>0?k:k*.45)),y+h*Math.sin(a)*(k>0?(1-k)**.8:1)];});fill('#0f6472',...p);line(R,.016,...p);line(Y,.008,...p);};
  both(()=>{
   blaze([[[1.200,.800],[1.500,.830],[1.900,.770],[2.400,.760],[3.020,.850]],[[3.020,.850],[2.640,.700],[2.300,.690],[2.080,.690],[2.020,.635],[2.100,.590],[2.350,.610],[2.660,.590],[3.060,.690]],[[3.060,.690],[2.820,.520],[2.520,.500],[2.330,.505],[2.260,.445],[2.340,.400],[2.560,.420],[2.800,.390],[3.090,.450]],[[3.090,.450],[2.760,.300],[2.420,.330],[2.180,.330],[2.130,.285],[2.200,.250],[2.400,.250],[2.700,.205]],[[2.700,.205],[2.100,.185],[1.600,.190],[1.300,.190],[1.260,.340],[1.200,.500],[1.080,.680],[1.200,.800]]]);
   drop(1.640,.640,.280,.052);drop(1.560,.420,.300,.048);
   blaze([[[1.320,.965],[1.900,.995],[2.330,1.000],[2.345,1.160],[2.280,1.260],[2.500,1.290],[2.860,1.300]],[[2.860,1.300],[2.680,1.215],[2.540,1.190],[2.500,1.130],[2.560,1.070],[2.700,1.060],[2.900,1.090]],[[2.900,1.090],[2.700,.965],[2.300,.940],[1.800,.940],[1.320,.965]]]);
   blaze([[[4.250,.480],[4.280,.640],[4.400,.700],[4.690,.840]],[[4.690,.840],[4.560,.640],[4.500,.560],[4.690,.540]],[[4.690,.540],[4.520,.420],[4.500,.360],[4.690,.330]],[[4.690,.330],[4.480,.230],[4.260,.200],[4.250,.480]]]);
   // the name, in a flame blown back
   const F=o=>[[2.900,1.020-o],[2.900-o,1.200],[2.960,1.330+o],[3.140,1.250+o],[3.500,1.290+o],[3.900,1.300+o],[4.180,1.270+o],[4.520+o*3,1.370+o],[4.330+o,1.230],[4.560+o*3,1.210],[4.280,1.110-o*.5],[4.470+o*3,1.030-o],[4.120,.995-o],[3.500,.985-o],[3.100,.960-o]].map(([d,y])=>[S(d),y]);
   fill(W,...F(.020));fill(R,...F(0));word('MILK RUN',S(3.600),1.142,.205,'#5c0c0a',{slant:.12});word('MILK RUN',S(3.592),1.150,.205,'#f8c818',{slant:.12});
   word('4',S(4.480),.500,.300,W);word('4',S(4.480),.500,.262,R);});
  top(()=>{
   for(const [c,o] of [[W,.022],[Y,.013],[R,0]]){fill(c,[S(.330-o),-.215-o],[S(1.270+o),-.225-o],[S(1.270+o),.225+o],[S(.330-o),.215+o]);fill(c,[S(1.530-o),-.225-o],[S(4.640+o),-.225-o],[S(4.640+o),.225+o],[S(1.530-o),.225+o]);}
   for(const s of [-1,1])for(const [c,o] of [[R,.022],[Y,.012],[W,0]]){
    lick(c,o,.340,s*.430,.085,1.200,s*.600,-s*.05);lick(c,o,.360,s*.520,.040,.920,s*.380,0);
    lick(c,o,1.560,s*.500,.110,2.500,s*.600,-s*.05);lick(c,o,1.560,s*.420,.080,3.300,s*.420,s*.06);lick(c,o,2.250,s*.540,.055,3.500,s*.580,-s*.03);lick(c,o,2.900,s*.400,.045,4.300,s*.500,s*.04);}});}],
 // A round badge with a ribbon across it on the door, the number and the town low on the sleeper.
 convoy:[({fill,line,word,disc,both})=>{const S=d=>d-2.805,K='#121212',R='#a8201c',W='#f2efe6',N='#14202c';
  both(()=>{const x=2.350,y=1.060;
   for(const s of [-1,1]){const n=5,m=3;for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=x+s*(.130+i*.036),b=y+.050+j*.036+i*.010;fill((i+j)%2?W:K,[S(a),b],[S(a+s*.036),b+.010],[S(a+s*.036),b+.046],[S(a),b+.036]);}}
   disc(K,S(x),y,.172);disc(W,S(x),y,.156);disc(K,S(x),y,.146);disc(W,S(x),y,.060);disc(R,S(x),y,.048);
   for(let k=0;k<6;k++){const a=k*Math.PI/3;line(W,.016,[S(x+.05*Math.cos(a)),y+.05*Math.sin(a)],[S(x+.140*Math.cos(a)),y+.140*Math.sin(a)]);}
   const rib=(o)=>[...Array.from({length:13},(_,i)=>{const t=i/12*2-1;return [S(x+t*(.300+o)),y+.058+o-.050*t*t];}),...Array.from({length:13},(_,i)=>{const t=1-i/12*2;return [S(x+t*(.300+o)),y-.052-o-.050*t*t];})];
   fill(K,...rib(.012));fill(R,...rib(0));word('MILE WIDE FREIGHT',S(x),y-.002,.046,W);
   word('NO. 37',S(3.495),.905,.080,N);word('FARGO · TULSA',S(3.495),.810,.050,N);});}],
 // Black over the back of the sleeper, swept off two gold corners; black spears down the cab and bonnet, all edged in pale gold.
 longgone:[({fill,line,word,both,top})=>{const S=d=>d-2.9435,K='#0c0b0a',E='#d8cc84',G='#b8861c';
  const curve=(...p)=>Array.from({length:25},(_,i)=>{const t=i/24,a=(1-t)**3,b=3*(1-t)**2*t,c=3*(1-t)*t*t,e=t**3;return [S(a*p[0][0]+b*p[1][0]+c*p[2][0]+e*p[3][0]),a*p[0][1]+b*p[1][1]+c*p[2][1]+e*p[3][1]];});
  both(()=>{
   const up=curve([3.690,2.62],[3.700,2.05],[3.420,1.730],[2.690,1.700]),dn=curve([3.690,.86],[3.560,1.120],[3.260,1.170],[2.690,1.180]);
   fill(K,...up,...[...dn].reverse(),[S(4.10),.86],[S(4.10),2.62]);line(E,.022,...up);line(E,.022,...dn);
   // the spears
   const spear=(y0,y1,h0,h1,d1)=>{const a=curve([2.720,y0+h0],[1.5,y0+h0],[d1-.02,y1+h1*1.7],[d1,y1]),b=curve([2.720,y0-h0],[1.5,y0-h0],[d1-.02,y1-h1*1.7],[d1,y1]);fill(K,...a,...[...b].reverse());line(E,.016,...a);line(E,.016,...b);};
   spear(1.545,1.300,.070,.058,.330);spear(1.345,1.215,.075,.052,.330);
   // the plate on the sleeper: a gold frame, square invented letters
   const box=o=>{const a=2.900-o,b=3.900+o,y0=1.290-o,y1=1.560+o,r=.05;return [[S(a+r),y0],[S(b-r),y0],[S(b),y0+r],[S(b),y1-r],[S(b-r),y1],[S(a+r),y1],[S(a),y1-r],[S(a),y0+r]];};
   fill(E,...box(.024));fill(K,...box(0));word('ROAD GOLD',S(3.400),1.423,.108,E);});
  top(()=>{fill(K,[S(3.990),-1.2],[S(3.560),-1.06],[S(3.280),-.60],[S(3.520),-.30],[S(3.520),.30],[S(3.280),.60],[S(3.560),1.06],[S(3.990),1.2]);
   for(const s of [-1,1]){fill(K,[S(.360),s*.250],[S(.60),s*.310],[S(1.42),s*.350],[S(1.42),s*.130],[S(.60),s*.190]);line(E,.014,[S(1.42),s*.130],[S(.60),s*.190],[S(.360),s*.250],[S(.60),s*.310],[S(1.42),s*.350]);}});}],
 // Orange arches, bumpers and sills on pale blue; an orange band with two white lines from nose to roof; a number on the door.
 gt293:[({fill,line,word,disc,both,top,tail})=>{const S=d=>d-1.856,O='#e8641a',W='#f0eee8',N='#16285c',A=.720,Z=2.992;
  const arc=(a,r,y0,p,q,n=20)=>Array.from({length:n+1},(_,i)=>{const t=p+(q-p)*i/n;return [S(a-r*Math.cos(t)),y0+r*Math.sin(t)];});
  both(()=>{for(const a of [A,Z])fill(O,...arc(a,.492,.325,0,Math.PI),[S(a+.492),.10],[S(a-.492),.10]);
   fill(O,[S(-.20),.478],[S(.34),.478],[S(.34),.08],[S(-.20),.08]);fill(O,[S(3.36),.490],[S(4.20),.490],[S(4.20),.08],[S(3.36),.08]);fill(O,[S(1.0),.300],[S(2.7),.300],[S(2.7),.08],[S(1.0),.08]);
   disc(W,S(1.545),.565,.158);word('93',S(1.545),.562,.150,'#0c0c0d');
   disc(N,S(2.030),.560,.120);disc(O,S(2.030),.560,.106);fill(W,[S(1.932),.605],[S(2.128),.605],[S(2.128),.515],[S(1.932),.515]);word('TIDE',S(2.030),.560,.052,N);
   word('AIR COOLED FLAT SIX',S(1.850),.235,.058,'#181a20');});
  top(()=>{fill(O,[S(-.20),-.260],[S(1.30),-.300],[S(1.80),-.300],[S(2.70),-.300],[S(2.70),.300],[S(1.80),.300],[S(1.30),.300],[S(-.20),.260]);
   for(const s of [-1,1])line(W,.030,[S(-.20),s*.085],[S(2.70),s*.100]);fill(O,[S(-.20),-1],[S(.050),-1],[S(.050),1],[S(-.20),1]);
   disc(N,S(.860),0,.165);disc(O,S(.860),0,.148);fill(W,[S(.800),-.138],[S(.920),-.138],[S(.920),.138],[S(.800),.138]);
   for(const s of [-1,1])for(const a of [A,Z])fill(O,[S(a-.47),s*.852],[S(a+.47),s*.852],[S(a+.47),s*1.05],[S(a-.47),s*1.05]);});
  tail(()=>{fill(O,[-1,.490],[1,.490],[1,.05],[-1,.05]);});}],
 // White below the crease, scalloped round two drops of the body's colour with a red line; a greeting on the blind side.
 gmc64:[({fill,line,word,both})=>{const S=d=>d-2.1105,W='#e9e6dc',R='#a80c14',K='#16120a';
  both(()=>{const P=[[-.02,.770],[2.430,.770],[2.200,.756],[1.980,.722],[1.760,.678],[1.560,.620],[1.450,.560],[1.425,.510],[1.450,.455],[1.560,.385],[1.760,.330],[2.000,.300],[2.300,.290],[2.700,.286],[2.880,.300],[2.980,.350],[3.040,.430],[3.090,.540],[3.150,.625],[3.220,.660],[3.330,.668],[3.900,.668],[4.180,.660],[4.290,.625],[4.350,.560],[4.360,.500],[4.330,.440],[4.260,.395],[4.150,.375],[4.72,.372]];
   // (the drop at the tail points forward)
   const A=P.slice(0,21),B=[[4.72,.668],[4.420,.655],[4.270,.610],[4.180,.550],[4.165,.495],[4.200,.435],[4.300,.395],[4.450,.380],[4.72,.376]];
   fill(W,...[...A,[3.900,.668],...B,[4.72,.10],[-.02,.10]].map(([d,y])=>[S(d),y]));
   line(R,.013,...[...A,[3.900,.668],[4.72,.668]].map(([d,y])=>[S(d),y]));line(R,.013,...B.map(([d,y])=>[S(d),y]));
   word('Happy Holidays',S(3.330),1.425,.170,K);word('Happy Holidays',S(3.341),1.433,.170,'#f2efe6');word('FROM THE SNOW DAY WORKSHOP',S(3.330),1.300,.054,K);});}],
 // Pinstripes with a dart at each wheel, a shop's name on the door, small decals ahead of the rear wheel.
 champ63:[({fill,line,word,both})=>{const S=d=>d-2.0075,K='#0a0a0b',W='#e8e4da';
  both(()=>{line(K,.012,[S(.30),.792],[S(1.20),.806],[S(4.36),.806]);line(W,.004,[S(.32),.780],[S(1.20),.794],[S(4.36),.794]);
   line(K,.007,[S(.96),.678],[S(3.800),.678]);fill(K,[S(1.150),.680],[S(.950),.680],[S(1.060),.560],[S(1.115),.400],[S(1.100),.560]);line(W,.004,[S(1.170),.668],[S(1.120),.560],[S(1.128),.400]);
   line(K,.007,[S(3.830),.678],[S(4.380),.678]);fill(K,[S(3.830),.680],[S(4.010),.680],[S(3.920),.570],[S(3.880),.430],[S(3.885),.560]);line(W,.004,[S(4.030),.668],[S(3.935),.570],[S(3.892),.430]);
   word('MIDNIGHT',S(1.725),.585,.098,W);word('Speed Shop',S(1.725),.490,.066,W);word('EST 1963',S(1.725),.420,.032,W);
   fill('#1c3f96',[S(2.700),.635],[S(2.900),.635],[S(2.900),.580],[S(2.700),.580]);word('OCTANE',S(2.800),.607,.034,W);
   fill(W,[S(2.660),.565],[S(2.840),.565],[S(2.840),.420],[S(2.660),.420]);fill('#b01020',[S(2.672),.555],[S(2.828),.555],[S(2.828),.512],[S(2.672),.512]);word('VALVES',S(2.750),.532,.028,W);word('GEARS',S(2.750),.480,.030,K);word('& CAMS',S(2.750),.444,.026,K);});}],
 // Small white lettering on the rear wing, a badge-sized plate behind the front wheel.
 goat64:[({word,both})=>{const S=d=>d-2.2505;
  both(()=>{word('TRI 389',S(4.700),.690,.052,'#e6e4de');word('6.5 LITRE',S(1.330),.560,.026,'#e6e4de');});}],
 // A gold band along the sill that turns up behind the front wheel; gold down the middle of the bonnet, the roof and the tail.
 torino:[({fill,line,word,both,top})=>{const S=d=>d-2.418,G='#a8921c',K='#1c2006';
  both(()=>{fill(G,[S(3.40),.462],[S(1.745),.462],[S(1.520),.705],[S(1.290),.705],[S(1.555),.372],[S(3.40),.372]);line(K,.010,[S(3.40),.418],[S(1.690),.418],[S(1.600),.500]);word('429',S(1.452),.650,.062,K);});
  top(()=>{fill(G,[S(.10),-.200],[S(.96),-.330],[S(1.62),-.372],[S(1.62),.372],[S(.96),.330],[S(.10),.200]);line(K,.010,[S(.12),0],[S(.96),0]);
   for(const [a,b] of [[2.42,3.40],[4.70,5.10]]){line(G,.560,[S(a),0],[S(b),0]);line(K,.010,[S(a),0],[S(b),0]);}});}],
 // A roundel on the door; or that and one broad band over the roof and the boot.
 tntbird:[({disc,word,both})=>{const S=d=>d-2.3775;both(()=>{disc('#f2f0e8',S(2.52),.690,.170);word('1',S(2.52),.682,.250,'#0e0f12');});},
  ({line,disc,word,both,top})=>{const S=d=>d-2.3775;both(()=>{disc('#f2f0e8',S(2.52),.690,.170);word('1',S(2.52),.682,.250,'#0e0f12');});top(()=>{line('#f0eee4',.420,[S(2.02),0],[S(3.50),0]);line('#f0eee4',.420,[S(3.92),0],[S(5.0),0]);});}],
 // A roundel on the door, a white line along the sill.
 lightfire:['2','9'].map(n=>({line,disc,word,both})=>{const S=d=>d-2.2715;both(()=>{disc('#f2f0e8',S(2.56),.600,.158);word(n,S(2.56),.592,.235,'#0e0f12');line('#f2f0e8',.044,[S(1.42),.402],[S(3.14),.402]);});}),
 // The tail in deep blue, its flames blown forward along the box in a pale line.
 cabbin:[({fill,line,both,top,sides})=>{const S=d=>d-2.686,N='#0c18b0',E='#5a8cd8';
const tongues=[[S(6.40),0.400],[S(6.40),1.760],[S(4.40),1.760],
   [S(3.90),1.770,S(3.60),1.680,S(3.25),1.720],[S(2.95),1.760,S(2.75),1.690,S(2.50),1.725],[S(2.38),1.740,S(2.36),1.610,S(2.50),1.615],[S(2.80),1.625,S(2.95),1.670,S(3.20),1.610],
   [S(3.45),1.550,S(3.60),1.600,S(3.90),1.630],[S(3.55),1.560,S(3.35),1.470,S(3.10),1.520],[S(2.95),1.550,S(2.88),1.530,S(2.80),1.520],[S(2.69),1.500,S(2.70),1.400,S(2.83),1.405],
   [S(3.05),1.420,S(3.20),1.450,S(3.40),1.410],[S(3.60),1.380,S(3.80),1.440,S(4.05),1.470],[S(3.70),1.380,S(3.45),1.290,S(3.15),1.330],[S(2.90),1.370,S(2.70),1.310,S(2.45),1.345],
   [S(2.32),1.360,S(2.32),1.230,S(2.46),1.235],[S(2.75),1.240,S(2.90),1.290,S(3.15),1.240],[S(3.40),1.200,S(3.55),1.240,S(3.80),1.270],[S(3.50),1.190,S(3.30),1.120,S(3.05),1.160],
   [S(2.90),1.180,S(2.80),1.170,S(2.72),1.165],[S(2.62),1.150,S(2.64),1.080,S(2.76),1.080],[S(3.20),1.060],[S(3.60),1.020],
   [S(3.60),0.400]];
  both(()=>{fill(N,...tongues);line(E,.026,...tongues.slice(2,-2));});
  top(()=>sides(s=>fill(N,[S(3.6),0],[S(6.5),0],[S(6.5),s*1.2],[S(3.6),s*1.2])));}],
 // A white roundel on the door with its number, two white bands round the tail.
 kingkuda:[({line,disc,word,both,top,sides})=>{const S=d=>d-2.2215,W='#f2f0e8',K='#0e0f12';
  both(()=>{disc(W,S(2.32),.620,.168);word('3',S(2.32),.612,.250,K);for(const d of [4.42,4.50])line(W,.040,[S(d),.42],[S(d),.95]);});
  top(()=>sides(s=>{for(const d of [4.42,4.50])line(W,.040,[S(d),0],[S(d),s*1.0]);}));}],
 // A roundel on the door; or that and two broad bands over the roof and the tail.
 heavychevy:[({disc,word,both})=>{const S=d=>d-2.163;both(()=>{disc('#f2f0e8',S(2.20),.610,.165);word('4',S(2.20),.602,.245,'#0e0f12');});},
  ({line,disc,word,both,top,sides})=>{const S=d=>d-2.163,W='#f0eee4';both(()=>{disc(W,S(2.20),.610,.165);word('7',S(2.20),.602,.245,'#4a1030');});
   top(()=>sides(s=>{for(const [a,b] of [[2.02,3.18],[3.86,4.72]])line(W,.300,[S(a),s*.180],[S(b),s*.180]);}));}],
 // A wave that breaks along the flank over the rear wheel, two slim lines on the bonnet and the boot.
 barracuda:[({line,fill,both,top,sides})=>{const S=d=>d-2.2215;
  both(()=>{fill('#1c78b8',[S(.30),.600],[S(1.40),.585],[S(2.40),.600],[S(3.00),.660],[S(3.45),.800],[S(3.90),.845],[S(4.45),.800],[S(4.02),.800],[S(3.72),.752],[S(3.50),.690],[S(3.20),.590],[S(2.40),.540],[S(1.40),.540],[S(.30),.565]);
   line('#0c3c70',.012,[S(.30),.545],[S(1.40),.520],[S(2.40),.520],[S(3.22),.565]);});
  top(()=>sides(s=>{line('#1c78b8',.030,[S(-.05),s*.300],[S(1.45),s*.280]);line('#1c78b8',.030,[S(4.25),s*.300],[S(4.95),s*.300]);}));}],
 // Two broad stripes from nose to tail with a pinstripe outside each, a slim pair along the flank.
 firebird:[({line,both,top,sides})=>{const S=d=>d-2.2715,K='#123e8c';
  top(()=>sides(s=>{line(K,.150,[S(-.05),s*.115],[S(4.85),s*.115]);line(K,.014,[S(-.05),s*.222],[S(4.85),s*.222]);}));
  both(()=>{line(K,.030,[S(.20),.455],[S(4.80),.545]);line(K,.010,[S(.20),.485],[S(4.80),.575]);});}],
 // Rosettes: broken rings of dark spots, scattered over the flanks, the wings and the deck.
 cheetah:[({fill,both,top})=>{const S=d=>d-2.370,K='#241408',M='#a86a1c',spot=(x,y,r,k)=>{const n=7,at=(q,a)=>[x+q*Math.cos(a),y+q*Math.sin(a)*.86],a0=k*2.4;fill(M,...Array.from({length:n},(_,i)=>at(r*.62,a0+i*2*Math.PI/n)));for(let j=0;j<3;j++){const a=a0+j*2.094,b=a+1.35;fill(K,at(r,a),at(r*1.10,(a+b)/2),at(r,b),at(r*.62,b),at(r*.58,(a+b)/2),at(r*.62,a));}};
  both(()=>{for(let i=0;i<30;i++)for(let j=0;j<4;j++){const k=i*4+j,d=.25+i*.142+(j%2)*.071,y=.52+j*.105+.024*Math.sin(k*2.3);spot(S(d),y,.034+.010*Math.sin(k*1.7),k);}});
  top(()=>{for(let i=0;i<30;i++)for(let j=-4;j<5;j++){const k=i*9+j+4,d=.22+i*.142+(j&1)*.071;spot(S(d),j*.170+.020*Math.sin(k*2.1),.038+.010*Math.sin(k*1.3),k);}});}],
 // Three ribbons that rise from the front arch to the tail, a pair of lines down the nose.
 silhouette:[({line,both,top,sides})=>{const S=d=>d-2.440;
  both(()=>{for(const [k,c] of ['#d8306c','#f08a2c','#2a7cc8'].entries())line(c,.022,[S(1.45),.560+k*.034],[S(2.4),.640+k*.034],[S(3.3),.760+k*.034],[S(4.7),.800+k*.034]);});
  top(()=>sides(s=>{line('#d8306c',.020,[S(.03),s*.420],[S(1.02),s*.150]);line('#f08a2c',.012,[S(.03),s*.380],[S(1.02),s*.120]);}));}],
 // Two wine-red lines under the crest from the wing to the tail, a third along the low crease, a pair on the bonnet.
 cougar:[({line,word,both,top,sides})=>{const S=d=>d-2.2695,K='#5a0f1c';
  both(()=>{line(K,.018,[S(-.1),.770],[S(1.2),.800],[S(2.7),.812],[S(4.9),.770]);line(K,.006,[S(-.1),.748],[S(1.2),.778],[S(2.7),.790],[S(4.9),.748]);word('PROWLER',S(1.500),.690,.044,K,{slant:1});});
  top(()=>sides(s=>{line(K,.014,[S(.05),s*.300],[S(1.37),s*.330]);line(K,.006,[S(.05),s*.324],[S(1.37),s*.354]);}));}],
 // A black line that rides the crease of the flank over a thin one, and two over the bonnet from the bulge.
 tbird:[({line,word,both,top,sides})=>{const S=d=>d-2.3775,K='#141416',Y=d=>d<2.5?.665+.210*(t=>t*t*(3-2*t))(Math.min(1,(d+.10)/1.5)):.875-.220*(t=>t*t*(3-2*t))(Math.min(1,Math.max(0,(d-3.25)/1.35)));
  const run=(a,b,o)=>Array.from({length:25},(_,i)=>{const d=a+(b-a)*i/24;return [S(d),Y(d)+o];});
  both(()=>{line(K,.020,...run(-.05,5.12,.030));line(K,.006,...run(-.05,5.12,.052));word('NITEBIRD',S(1.640),.560,.046,K,{slant:1});});
  top(()=>sides(s=>{line(K,.016,[S(.05),s*.560],[S(1.47),s*.520]);line(K,.006,[S(.05),s*.532],[S(1.47),s*.494]);line(K,.016,[S(4.08),s*.420],[S(5.10),s*.440]);}));}],
 // The lower flank in a second colour between moulding and sill, clear of the lips of the openings; a name on the door.
 texas:(()=>{
  const S=d=>d-2.231,A=.745,Z=3.717,lip=(a,r)=>Array.from({length:19},(_,i)=>{const q=Math.PI*(i/18*1.2-.1);return [S(a-r*Math.cos(q)),Math.max(.845,.600+r*Math.sin(q))];});
  const hem=(W,T,L)=>({fill,line,word,both})=>both(()=>{const r=.600;
   fill(W,[S(-.1),1.222],[S(-.1),.845],...lip(A,r),...lip(Z,r),[S(5.1),.845],[S(5.1),1.222]);
   line(L,.007,...lip(A,r+.012));line(L,.007,...lip(Z,r+.012));
   word('Snow Line',S(1.990),1.130,.074,T,{slant:1});word('WINTER HAULAGE',S(1.990),1.030,.036,L);word('POLAR ROAD 8',S(1.990),.965,.025,T);
   word('SUMMIT 4x4',S(4.560),1.330,.040,'#e8e4da',{slant:1});});
  return [hem('#ece5cf','#c8901c','#a01228'),hem('#c39a46','#17181b','#17181b')];
 })(),
 // Two white lines along the flank from wing to wing, a word between them.
 customvw:[({line,word,both})=>{const S=d=>d-1.718,W='#f2f0ea';both(()=>{for(const y of [.880,.750])line(W,.016,[S(1.02),y],[S(2.44),y]);word('BUZZ BOMB',S(1.52),.815,.074,W,{squash:1.1});});}],
 // A gilt line along the wall of the bed, a pair round the cab under its windows.
 steampunk:[({line,both})=>{const S=d=>d-2.6965,W='#d8b05a';both(()=>{line(W,.040,[S(3.80),1.030],[S(5.98),1.030]);line(W,.044,[S(1.40),1.868],[S(2.44),1.868]);line(W,.016,[S(1.40),1.815],[S(2.44),1.815]);});}],
 thunder:[({line,both})=>{const S=d=>d-2.064,W='#efe6cc';both(()=>{line(W,.040,[S(.60),2.250],[S(2.60),2.250]);line(W,.014,[S(.50),2.190],[S(2.60),2.190]);});}],
 // Two broad stripes from the bonnet over the roof to the tail, parted round the scoop, the whole tail panel in their
 // colour; along the sill a band between two thin lines, broken by a word.
 mustang67:['#c9dfe6','#f4f2ec','#d2a548'].map(W=>({fill,line,word,both,top,tail,sides})=>{const S=d=>d-2.1615;
  top(()=>sides(s=>{const p=(...l)=>fill(W,...l.map(([d,x])=>[S(d),s*x]));
   p([.044,.085],[.400,.085],[.560,.330],[.560,.385],[.044,.395]);p([.550,.318],[.680,.335],[1.070,.325],[1.110,.300],[1.130,.085],[4.60,.085],[4.60,.385],[.550,.385]);}));
  both(()=>{const l=(w,y,a,b)=>line(W,w,[S(a),y],[S(b),y]);l(.014,.490,1.00,3.30);l(.014,.340,1.00,3.30);l(.078,.415,1.00,1.660);l(.078,.415,2.330,3.30);word('WILDFIRE',S(1.995),.415,.074,W,{squash:1.12});});
  tail(()=>fill(W,[-.835,.622],[.835,.622],[.845,.80],[.830,.905],[.70,.938],[0,.934],[-.70,.938],[-.830,.905],[-.845,.80]));}),
 // Two fine lines sweeping back along the flank.
 tvbat:[({line,both})=>{const S=d=>d-2.644;both(()=>{for(const [o,w] of [[0,.018],[.034,.007]])line('#1a1a1e',w,[S(1.55),.700+o],[S(2.70),.690+o],[S(3.60),.720+o],[S(4.40),.800+o]);});}],
 // Broad straight-edged patches over the flanks, the bonnet and the roof: [colour, points along the car and up it, in centimetres from the nose].
 raptor:[['#d2ad76','#957557','#6f4a2b','#e0902e'],['#a8a468','#5c6a3c','#2c3a1e','#c0a030'],['#eef0f2','#a4b0bc','#5a6a7c','#c8d8e6']].map(C=>({fill,both,top})=>{
  const S=d=>d/100-2.4365,put=(c,p,h)=>fill(C[c],...Array.from({length:p.length/2},(_,i)=>[S(p[2*i]),p[2*i+1]/h]));
  both(()=>{for(const [c,...p] of [
   [2,178,154,204,155,211,135,217,123,226,105,243,114,264,102,266,80,204,80,190,110,175,127,191,128],[1,138,151,147,146,152,129,141,117,135,123,125,139,119,143],
   [0,144,119,153,130,155,98,166,99,166,80,142,80],[3,147,150,179,137,158,127],[3,197,155,227,160,218,143,212,122],[1,225,143,231,160,262,162,262,133,239,119,227,112],[3,239,114,266,124,259,86],
   [3,56,155,98,159,97,144,63,145,50,143],[1,26,149,56,155,49,142,35,135,28,122,22,127],[3,102,157,108,157,120,142,112,141,98,149],
   [0,274,161,299,160,299,139,278,148],[1,299,160,325,160,297,122,294,135,299,139],[0,300,114,299,102,301,80,271,80,288,100],[2,300,104,315,119,327,112,327,80,301,80],[1,317,192,326,184,326,160,317,160],
   [3,326,128,335,127,331,94],[0,336,164,477,164,472,157,399,157,360,156,351,147,341,148],[3,360,154,399,163,396,147,382,139,370,139],[0,370,138,396,146,394,141,376,127,364,137],
   [1,415,156,443,157,436,139,415,147],[3,443,157,455,156,464,137,452,130,435,140],[1,456,157,473,156,475,138,464,137,452,130],
   [0,477,164,509,164,510,152,488,151,480,143,490,131,479,125,472,137,474,157],[1,454,130,472,137,479,125,490,130,492,112,466,110],[3,341,119,353,123,352,110,339,98],[2,339,98,352,110,349,80,336,80]])put(c,p,100);});
  top(()=>{for(const [c,...p] of [
   [0,8,-30,22,-34,34,-6,20,8,8,-4],[3,24,-32,46,-36,40,-12,32,-10],[0,8,14,24,12,36,34,8,34],[2,36,-4,58,-20,66,6,48,22],[0,50,24,70,16,68,38,46,38],[3,60,-36,72,-37,70,-18],[1,40,8,48,20,40,32,28,14],
   [0,98,-40,112,-36,110,-4,97,-12],[3,98,6,112,2,112,26],[1,97,24,112,30,111,42,97,42],[1,12,-90,60,-94,46,-66,20,-66],[0,60,-94,108,-94,90,-60,66,-62],[3,10,66,40,66,58,94,14,88],[0,56,68,104,60,110,92,76,94],
   [0,186,-60,204,-66,232,-48,196,-44],[3,188,8,197,-20,197,30],[1,186,40,197,46,230,62,200,68],[0,238,-60,262,-66,270,-30,246,-18],[3,240,-8,262,-14,254,10],[2,268,-26,300,-50,304,-8,282,6],[0,240,18,262,8,282,30,258,60,238,50],[3,288,14,308,4,302,34],[1,284,36,306,46,300,68,270,66],[0,304,-68,316,-66,316,-20,306,-26],[2,238,-30,244,-18,238,14],[0,308,18,317,24,317,60,308,54]])put(c,p,100);});}),
 grosser:[
  // 银色腰线: a coachline just above the crease, a finer one under it.
  ({line,both})=>{both(()=>{line('#cfd4d9',.009,[-2.27,.662],[2.62,.690]);line('#cfd4d9',.003,[-2.27,.646],[2.62,.674]);});},
 ],
 hauler:[
  // The white scallop of the casting: round both wheels, along the sill, and back to a point over a pill of body colour.
  ({fill,word,both})=>{both(()=>{fill('#f4f3ee',[-2.254,0.129],[-2.254,0.254],[-1.793,0.242],[-1.741,0.326,-1.741,0.458,-1.576,0.565],[-1.478,0.601,-1.346,0.594,-1.050,0.584],[0.644,0.544],[0.200,0.522,-0.260,0.503,-0.507,0.475],[-0.629,0.462,-0.629,0.304,-0.507,0.297],[0.727,0.262],[0.819,0.285,0.819,0.410,0.908,0.532],[0.990,0.628,1.089,0.632,1.286,0.626],[1.826,0.612],[1.740,0.572,1.740,0.526,1.779,0.413],[1.826,0.279,1.845,0.213,1.858,0.140],[1.858,-0.083],[-0.918,-0.045]);word('SLAB 61',-1.560,.985,.042,'#f4f3ee',{slant:1});});},
 ],
 fleetside:[
  // 镀铬玫红白色火舌: three white tongues blown back from the front wheel, lined in gold, a word on the bed.
  ({fill,line,word,both})=>{const W='#f6f3ec',O='#e8b63c';both(()=>{
   for(const [c,k] of [[O,.012],[W,0]]){
    fill(c,[-1.090-k*2,.874],[-1.05,.900+k,-.86,.912+k,-.74,.914+k],[-.50,.930+k,-.20,.905+k,.62+k*3,.868],[.10,.856-k,-.24,.846-k,-.62,.838-k],[-.86,.836-k,-1.04,.846-k,-1.090-k*2,.874]);
    fill(c,[-1.060-k*2,.770],[-1.02,.794+k,-.84,.804+k,-.72,.804+k],[-.50,.812+k,-.10,.786+k,.98+k*3,.752],[.34,.740-k,-.10,.730-k,-.50,.726-k],[-.80,.724-k,-1.01,.740-k,-1.060-k*2,.770]);
    fill(c,[-.990-k*2,.668],[-.96,.686+k,-.80,.692+k,-.70,.692+k],[-.50,.692+k,-.20,.676+k,.50+k*3,.650],[.10,.638-k,-.24,.632-k,-.56,.630-k],[-.76,.630-k,-.95,.644-k,-.990-k*2,.668]);}
   word('MIDNIGHT EXPRESS',2.000,.860,.058,W,{slant:1});});},
  // 镀铬水蓝车侧色带: a white band along the flank above the crease, edged in orange.
  ({line,word,both})=>{both(()=>{line('#f4f1e8',.070,[-1.980,.800],[2.480,.812]);line('#f07a1c',.014,[-1.980,.748],[2.480,.760]);line('#f07a1c',.014,[-1.980,.852],[2.480,.864]);word('CHASER SPEED SHOP',.300,.807,.046,'#0a4a78');});},
 ],
 delivery:[
  // The casting carries nothing but its plate: a word of our own on black.
  ({fill,word,tail})=>{tail(()=>{fill('#141416',[-.156,.570],[.156,.570],[.156,.710],[-.156,.710]);word('ROSIE',0,.652,.066,'#e4dc2c');word('PANEL 34',0,.592,.024,'#e4dc2c');});},
  // The same van in the colours of a shop of our own.
  ({fill,line,word,both,tail})=>{tail(()=>{fill('#141416',[-.156,.570],[.156,.570],[.156,.710],[-.156,.710]);word('ROSIE',0,.652,.066,'#e4dc2c');word('PANEL 34',0,.592,.024,'#e4dc2c');});
   both(()=>{word('RED LINE EXPRESS PARCELS',1.330,1.082,.092,'#141013',{slant:1});word('RED LINE EXPRESS PARCELS',1.322,1.088,.090,'#f7f2e4',{slant:1});line('#f2c22c',.010,[.20,1.024],[2.46,1.024]);word('NO. 34',.500,.700,.105,'#f7f2e4',{slant:1});line('#f2c22c',.007,[.32,.640],[.68,.640]);});},
 ],
 bosshoss:[
  // 016: a black band between two lines along the waist, a small number on the deck.
  ({fill,line,word,both,top,c,X,Y})=>{
   const K='#0c0d0f';
   both(()=>{line(K,.010,[-2.05,.760],[-1.10,.772],[.72,.790]);fill(K,[-2.05,.706],[-1.10,.716],[.74,.730],[.74,.774],[-1.10,.758],[-2.05,.746]);line(K,.010,[-2.05,.692],[-1.10,.702],[.74,.714]);word('SLAB 61',.560,.672,.034,K,{slant:1});});
   top(()=>{c.save();c.translate(X(1.900),Y(0));c.rotate(-Math.PI/2);c.font='900 34px Arial, Helvetica, sans-serif';c.fillStyle='#d8e84a';c.textAlign='center';c.textBaseline='middle';c.scale(1.35,1);c.fillText('016',0,0);c.restore();});
  },
 ],
 vette:['#f4402c','#f2f1ec'].map((R,k)=>
  // 珊瑚红饰带 / 白饰带: a band over the nose that thins out along the crests of the wings, a loop round the dome of the lid.
  ({fill,word,both,top,sides})=>{
   both(()=>word('RENEGADE',-.600,.655,.042,k?'#14161a':'#e8e8e6',{slant:1}));
   top(()=>sides(s=>{
    fill(R,[-2.180,0],[-2.165,s*.500],[-2.110,s*.735],[-1.900,s*.765,-1.500,s*.790,-1.200,s*.745],[-.960,s*.700,-.680,s*.610,-.420,s*.520],[-.440,s*.500],[-.760,s*.560,-1.100,s*.640,-1.300,s*.655],[-1.560,s*.650,-1.700,s*.520,-1.800,s*.360],[-1.850,s*.320],[-1.850,0]);
    fill(R,[-1.560,0],[-1.560,s*.150],[-1.500,s*.212],[-.470,s*.262],[-.470,s*.205],[-1.400,s*.150],[-1.440,s*.110],[-1.440,0]);
   }));
  }),
 camaro67:[
  // 全镀铬黑红双条 20: black bands lined in red over bonnet and tail, a red line above a black sill, a number in a ring.
  ({fill,line,word,disc,both,top,sides})=>{
   const R='#dc1c14',K='#0c0d0f';
   both(()=>{fill(K,[-1.02,.10],[1.02,.10],[1.02,.500],[-1.02,.500]);line(R,.018,[-1.02,.510],[1.02,.510]);
    disc(R,-.060,.640,.146);disc('#f6f6f3',-.060,.640,.132);word('20',-.060,.636,.150,K,{squash:.80});
    word('RED LINE',-.060,.815,.036,K);word('2002',-.300,.640,.050,K,{squash:.8});word('2022',.180,.640,.050,K,{squash:.8});
    // a flame blown back over the wing
    fill('#f4f4f0',[-.900,.620],[-.800,.690,-.720,.705,-.560,.690],[-.640,.676],[-.560,.664,-.560,.660,-.530,.646],[-.640,.642],[-.600,.622,-.590,.616,-.570,.604],[-.740,.590,-.830,.600,-.900,.620]);
    fill(R,[-.880,.624],[-.800,.678,-.730,.692,-.620,.684],[-.690,.668],[-.620,.660,-.600,.658,-.580,.648],[-.690,.636],[-.650,.624,-.640,.620,-.630,.612],[-.740,.602,-.820,.608,-.880,.624]);
    word('HELIOR',1.960,.800,.036,K);word('VELTRIX',2.000,.745,.042,R,{slant:1});word('SLAB 61',1.980,.695,.032,K);});
   top(()=>sides(s=>{for(const [a,b,x0,x1] of [[-1.990,-.560,.075,.440],[1.800,2.350,.075,.440]]){
    fill(R,[a+.03,s*x0],[b,s*x0],[b,s*x1],[a+.03,s*x1],[a,s*(x1-.03)],[a,s*(x0+.03)]);fill(K,[a+.045,s*(x0+.015)],[b-.014,s*(x0+.015)],[b-.014,s*(x1-.015)],[a+.045,s*(x1-.015)],[a+.015,s*(x1-.040)],[a+.015,s*(x0+.040)]);}}));
  },
  // 镀铬海蓝黑条: a black band round the nose, a line along the waist.
  ({fill,line,both,top,sides})=>{
   const K='#0c0d0f';
   both(()=>{line(K,.016,[-1.98,.742],[2.0,.770]);line(K,.050,[-1.98,.700],[2.0,.728]);});
   top(()=>sides(s=>fill(K,[-2.02,0],[-2.02,s*.90],[-1.86,s*.90],[-1.86,0])));
  },
 ],
 snova:[['#ffd60a','#ff7a1a','#e8241c'],['#f4efe2','#e8b23a','#101114']].map(([Y,O,R])=>({fill,both,tail})=>{
  both(()=>{fill(Y,[-2.4,.704],[.66,.704],[2.7,.686],[2.7,.738],[.66,.722],[-2.4,.722]);
   fill(O,[.640,.728],[2.7,.746],[2.7,.796],[.96,.780],[.84,.778,.76,.756,.640,.728]);fill(R,[.860,.786],[2.7,.804],[2.7,.856],[1.16,.840],[1.02,.838,.94,.814,.860,.786]);});
  tail(()=>{fill(Y,[-.790,.688],[.790,.688],[.790,.736],[-.790,.736]);fill(O,[-.790,.746],[.790,.746],[.790,.794],[-.790,.794]);fill(R,[-.790,.804],[.790,.804],[.790,.854],[-.790,.854]);});
 }),
 kawabug:['#f4f4f0','#f0e2c0'].map(c=>
  // 白腰 / 奶油腰: the doors and the sides around them in a pale colour, between the wings, the waist line and the sill.
  ({fill,both})=>{
   both(()=>fill(c,[-.612,.165],[-.655,.300],[-.712,.440],[-.795,.578],[-.880,.668],[-.990,.752],[1.045,.752],[.985,.668],[.905,.555],[.838,.400],[.775,.253],[.735,.165]));
  }),
};
