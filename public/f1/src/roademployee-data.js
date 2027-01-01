import {studio} from './roadconv-kit.js?v=2';
// Documented Mattel employee gifts are a separate physical collection. The
// 1989 D1/D2 catalog references are variation labels, NOT invented toy SKUs.
const otto='employee-2008-p3114',pink='#dd25a4',white='#f4f4ed',chrome='#c4c5c6';
const common={make:'Chevrolet · Hot Wheels',year:1957,employeeReleaseYear:1989,series:'员工限定',collection:'MATTEL EMPLOYEE HOLIDAY / 1989 / 57 CHEVY',engine:'镀铬八喉 V8（模拟）',layout:'前置后驱',drive:'RWD',gearbox:'4 速手动',gears:4,shift:.31,ps:435,kw:320,nm:620,kg:1660,zero100:5.5,vmax:220,rpm:{torque:[3800,3900],power:[5300,5500]},dims:{length:5.09,width:1.877,height:1.840,wheelbase:2.921,trackF:1.480,trackR:1.450},tyres:{front:'245/70 R17',rear:'275/71 R20',rimF:17,rimR:20},atlas:{half:2.62,y:.62},est:{lat:.78,brake:.78,down:0,redline:6100,front:.57},trim:'#53272d',wheel:'#c3c4c3',estimated:true,physicalSku:null,sku:null,dimensionNote:'1989 员工节日原版，Happy Holidays 与冬青彩印、亮绿尾翼饰板、红色透明车窗、裸露八喉发动机及黑边轮，非后期 RLC 57 Chevy。HCN D1/D2 为变体标识，原始 SKU 不详。车身按两台实物照片重画：高尾翼硬顶、漆色窗柱、开孔机盖上的双排八支短喉管、侧排气和黑边轮。游戏动力为估算。'};
export const EMPLOYEE_CARS=[
 {id:7000,key:otto,sku:'P3114',physicalSku:'P3114',physicalEdition:'employee-2008-p3114-spectraflame-pink-black-roof',employeeReleaseYear:2008,series:'员工限定',name:'Custom Otto 粉红黑顶 · 2008 员工节日',short:'Custom Otto Pink Employee',make:'Hot Wheels · Fantasy',year:1968,code:'EOT',collection:'MATTEL EMPLOYEE HOLIDAY / 2008 / P3114',engine:'7.0 L V8（游戏估算）',layout:'前置后驱',drive:'RWD',gearbox:'4 速手动',gears:4,shift:.30,ps:390,kw:287,nm:630,kg:1540,zero100:6.0,vmax:226,rpm:{torque:[3200,3200],power:[5200,5200]},dims:{length:4.830,width:1.960,height:1.364,wheelbase:2.750,trackF:1.560,trackR:1.590},tyres:{front:'225/65 R15',rear:'255/70 R15',rimF:15,rimR:15},est:{lat:.84,brake:.82,down:0,redline:5800,front:.54},paint:pink,trim:'#17181b',wheel:'#d2d6da',estimated:true,physicalPlainPaint:true,open:{name:['开机盖','关机盖'],view:1,angle:.88,shot:{a:.66,R:7,h:3,y:.68,z:-1.15}},sources:[['Mattel · 官方 2008 员工限定 Custom Otto 名单','https://community.creations.mattel.com/news/hot-wheels/public-news-stories/custom-otto-is-back-by-collector-request-r1612/'],['Hot Wheels Collectors News · 员工节日原版黑顶变体','https://hwcollectorsnews.com/custom-otto-77mm-2008/'],['Die Carz · 原版实物及带员工节日标签的泡壳','https://diecarz.com/cars/hotwheels/custom-otto-173583'],['Warm Wheels · 粉红员工款独立实物照片','https://warmwheels.com/hw/custom-otto/spectraflame-pink-2008-ncrl-2'],['South Texas Diecast · 员工节日款实物照片（2008 P3114）','https://southtexasdiecast.com/hwguide/employeeholiday.html'],['HW Price Guide · 2008 员工款侧面照片','https://hwpriceguide.com/item/2008-mattel-employee-holiday-custom-otto/'],['HWRLC · 同铸模粉色车右前照片','https://hwrlc.com/custom-otto-pink/'],['164 Custom · 同铸模 2012 版卡图与卡背五视图','https://164custom.com/hotwheels/custom-otto/Y4538/spectraflame-orange.html']],dimensionNote:'2008 P3114 员工节日款，按员工卡装实物和两辆同铸模实物的照片重画：楔形长车头，尖唇下是带竖条的黑色进气口，没有前保险杠和圆灯；车身同色的低进气罩，粉色细窗框里是一整块侧窗；黑色从车顶经侧后板、后窗一直收窄到车尾，前轮后四根短排气管，红线五辐轮，前盖可向前窗方向掀开。车尾没有正面照片，灯和尾唇按同铸模 2012 收藏版卡背小图估计。非粉红 L8693 RLC 销售款，不重复计数。概念车尺寸与动力为估算。'},
 {...common,id:7001,key:'employee-1989-57chevy-d1',physicalEdition:'employee-1989-57chevy-d1-white',employeeCode:'HCN D1',name:'雪佛兰 1957 白色 Happy Holidays · 1989 员工限定',short:'57 Chevy White Holiday',code:'E57',paint:white,sources:[['HCN · 1989 D1 白色员工 Holiday 实物','https://catalog.hwcollectorsnews.com/Variation/Details/0aabc40b-413e-4290-b245-676e953ce8c0'],['HCN · 原始 1984 铸模变体清单','https://catalog.hwcollectorsnews.com/Castings/Details/b39c9c61-44fb-4568-b82d-5ec24da5e500']]},
 {...common,id:7002,key:'employee-1989-57chevy-d2',physicalEdition:'employee-1989-57chevy-d2-chrome',employeeCode:'HCN D2',name:'雪佛兰 1957 镀铬 Happy Holidays · 1989 员工限定',short:'57 Chevy Chrome Holiday',code:'E5C',paint:chrome,sources:[['HCN · 1989 D2 镀铬员工 Holiday 实物','https://catalog.hwcollectorsnews.com/Variation/Details/8c7257a5-f0c1-4cec-8439-1230e99f7821'],['HCN · 原始 1984 铸模变体清单','https://catalog.hwcollectorsnews.com/Castings/Details/b39c9c61-44fb-4568-b82d-5ec24da5e500']]}
];
export const EMPLOYEE_PAINT={
 [otto]:{id:7000,number:'P3114',finishes:[{name:'Spectraflame 粉红黑顶 · P3114 员工实物',ink:pink,paint:pink,coat:[.0,.18,.105,0]},{name:'Otto 深粉（模拟）',ink:'#b3187e',paint:'#b3187e',coat:[.06,.15,.14,0]},{name:'Otto 石墨（模拟）',ink:'#35323a',paint:'#35323a',coat:[.18,.18,.15,0]}]},
 'employee-1989-57chevy-d1':{id:7001,number:'HCN D1',finishes:[{name:'白色 Happy Holidays · D1 原版',ink:'#d23a34',paint:white,coat:[-1,.18,.17,0],art:1},{name:'1957 D1 白净漆（模拟）',ink:white,paint:white,coat:[-1,.16,.18,0]},{name:'1957 D1 深红（模拟）',ink:'#ab282e',paint:'#ab282e',coat:[.23,.18,.18,0]}]},
 'employee-1989-57chevy-d2':{id:7002,number:'HCN D2',finishes:[{name:'亮镀铬 Happy Holidays · D2 原版',ink:'#d0342f',paint:chrome,coat:[0,.0,.10,0],art:1},{name:'1957 D2 铬净面（模拟）',ink:chrome,paint:chrome,coat:[0,.0,.1,0]},{name:'1957 D2 钢青（模拟）',ink:'#666d78',paint:'#666d78',coat:[.22,.13,.14,0]}]}
};
// The print of 1989, from the side view of the white car: a green fin in a dark line, a bow of red ribbon with holly on the door, the wish below it.
const holiday=light=>a=>{const z=d=>d-2.2105,green='#58a765',dark='#1f2a22',red='#c4202a',wine='#6b161c',ink=light?'#e2383c':'#a81f26',leaf='#3f9a58',
  poly=(c,...q)=>a.fill(c,...q.map(([d,y])=>[z(d),y])),edge=(w,...q)=>a.line(dark,w,...q.map(([d,y])=>[z(d),y]));
 a.both(()=>{
  const fin=[[3.06,1.030],[3.40,1.085],[3.90,1.190],[4.40,1.290],[4.80,1.350],[5.12,1.390],[5.12,.860],[4.66,.820],[4.44,.985],[4.16,1.095],[3.80,1.110],[3.46,1.080]];
  poly(green,...fin);edge(.014,...fin,fin[0]);
  // (the line that runs on along the door to the front wheel)
  edge(.013,[3.06,1.030],[2.70,1.016],[2.20,1.002],[1.62,.950],[1.42,.925]);
  const ribbon=(c,k)=>{poly(c,[2.42,1.065+k],[2.66,1.100+k],[2.86,1.055+k],[3.02,1.135+k],[3.13,1.090],[3.04,1.015-k],[2.84,.970-k],[2.64,1.018-k],[2.42,.995-k]);
   poly(c,[2.00,1.055+k],[1.82,1.075+k],[1.66,1.000+k],[1.46,1.015+k],[1.52,.940],[1.44,.865-k],[1.68,.915-k],[1.84,.995-k],[2.00,.985-k]);};
  ribbon(wine,.010);ribbon(red,-.006);poly(wine,[2.84,1.055],[2.96,1.105],[2.97,1.065],[2.86,1.018]);poly(wine,[1.67,.995],[1.56,1.000],[1.58,.965],[1.69,.955]);
  const sprig=(d,y,l,w,turn)=>{const c=Math.cos(turn),s=Math.sin(turn),n=4,pts=[];for(const k of [1,-1])for(let i=0;i<=n*2;i++){const u=(k>0?i:n*2-i)/(n*2),h=k*w*(Math.sin(Math.PI*u)**.7)*(i%2?.62:1);pts.push([d+(u*l)*c-h*s,y+(u*l)*s+h*c]);}
   poly(leaf,...pts);edge(.007,...pts,pts[0]);edge(.006,[d,y],[d+l*.85*c,y+l*.85*s]);};
  for(const [l,w,t] of [[.34,.062,.42],[.36,.066,2.80],[.33,.060,-.34],[.34,.060,3.52],[.20,.050,1.45]])sprig(2.20,1.035,l,w,t);
  for(const [d,y] of [[2.15,1.055],[2.26,1.060],[2.205,.995]]){a.disc(wine,z(d),y,.060);a.disc(red,z(d),y,.050);a.disc('#e8606a',z(d-.014),y+.016,.012);}
  a.word('Happy Holidays',z(2.33),.800,.180,ink,{squash:.86});
  a.word('HOT WHEELS 1989',z(2.50),.648,.076,light?'#6cc088':'#2f7a4c',{squash:1.02});
  poly(green,[1.94,.695],[1.50,.695],[1.50,.680],[1.94,.680]);poly(green,[1.94,.670],[1.50,.670],[1.50,.646],[1.94,.646]);
 });
};
export const EMPLOYEE_ART={'employee-1989-57chevy-d1':[holiday()],'employee-1989-57chevy-d2':[holiday(true)]};
// ---- what the holiday prints are drawn with ----
// letters one by one along a path: at(share of the way) -> [distance, height, turn], from the first letter to the last; they fill its length whatever the face of the browser
const strung=(s,text,size,long,at,ink,edge,w,{face='Arial, Helvetica, sans-serif',font='900',gap=0,...o}={})=>{
 const {c,cut}=s;c.save();c.font=font+' 100px '+face;const W=[...text].map(h=>c.measureText(h).width*.0138*size+gap*size),n=W.reduce((a,b)=>a+b,0);c.restore();
 let q=0;[...text].forEach((h,i)=>{const [x,y,r=0]=at((q+W[i]/2)/n);q+=W[i];cut(h,x,y,size,ink,edge,w,{face,font,squash:long/n,turn:r,...o});});};
const unitOf=v=>Math.min(1,Math.max(0,v)),mixOf=(a,b,v)=>a+(b-a)*v;
const SERIF="Georgia, 'Times New Roman', serif",PEN="'Snell Roundhand', 'Brush Script MT', 'Dancing Script', cursive";
// The name on a plain round-ended plate. (x, y) its middle, L and H its size; over: seen from above
const ribbonMark=(s,x,y,L,H,{ink='#ffd83a',body='#c4202a',edge='#f6efe0',w=.012,text='HOT WHEELS'}={})=>{
 const {trace,cut}=s,a=L/2,h=Math.min(H*.40,L*.109),b=h*1.05,k=.45,p=(u,v)=>[x+u,y+v];
 const plate=(m,l,c)=>{m(...p(b-a,-b));l(...p(a-b,-b));c(...p(a-b*k,-b),...p(a,-b*k),...p(a,0));c(...p(a,b*k),...p(a-b*k,b),...p(a-b,b));l(...p(b-a,b));c(...p(b*k-a,b),...p(-a,b*k),...p(-a,0));c(...p(-a,-b*k),...p(b*k-a,-b),...p(b-a,-b));};
 trace(plate,{line:edge,w:w*2});trace(plate,{fill:body});cut(text,x,y,h,ink,'#7d1016',h*.06,{squash:L*.80/(h*9.2)});
};
// A sprig of holly: two notched leaves with their ribs and three berries. (turn: how the pair lies)
const sprig=(s,x,y,r,{leaf='#2f7d3c',dark='#173f22',berry='#c8242c',turn=0,leaves=[.35,2.79],berries=3}={})=>{
 const {trace,curve,disc}=s,tip=(a,l)=>[x+r*l*Math.cos(a),y+r*l*Math.sin(a)];
 for(const a of leaves){const b=a+turn,n=5,pts=[];for(const k of [1,-1])for(let i=0;i<=n*2;i++){const u=(k>0?i:n*2-i)/(n*2),h=k*.30*(Math.sin(Math.PI*Math.min(1,u*1.02))**.75)*(i%2?.58:1),p=[u*Math.cos(b)-h*Math.sin(b),u*Math.sin(b)+h*Math.cos(b)];pts.push([x+r*p[0],y+r*p[1]]);}
  trace((m,l)=>{m(...pts[0]);for(const p of pts.slice(1))l(...p);l(...pts[0]);},{fill:leaf,line:dark,w:r*.055});trace((m,l)=>{m(x,y);l(...tip(b,.86));},{line:dark,w:r*.045});}
 for(let i=0;i<berries;i++){const a=i*2.094+.5+turn,q=berries>1?.13:0;disc(dark,x+r*q*Math.cos(a),y+r*q*Math.sin(a),r*.165);disc(berry,x+r*q*Math.cos(a),y+r*q*Math.sin(a),r*.130);disc('#f2b3ae',x+r*(q*Math.cos(a)-.04),y+r*(q*Math.sin(a)+.045),r*.036);}
};
// Santa Claus with both arms up, drawn for this game: p(u, v) puts a point of the sketch on the car, u to the right of his middle and v up from his belt, in hat-to-hem heights.
const santa=({trace,curve},p,w)=>{
 const K='#16181b',R='#d31f2b',W='#fbfaf5',skin='#f6d3bb',path=(q,closed=true)=>curve(q.map(([a,b])=>p(a,b)),closed),hard=q=>(m,l)=>{m(...p(...q[0]));for(const a of q.slice(1))l(...p(...a));l(...p(...q[0]));};
 const ink=(f,c,k=1)=>{trace(f,{line:K,w:w*k*2});trace(f,{fill:c});},oval=(x,y,a,b)=>path(Array.from({length:12},(_,i)=>[x+a*Math.cos(i*Math.PI/6),y+b*Math.sin(i*Math.PI/6)]));
 for(const s of [-1,1]){
  ink(path([[s*.10,.30],[s*.20,.38],[s*.34,.57],[s*.42,.52],[s*.33,.30],[s*.26,.10],[s*.12,.12]]),R);
  ink(path([[s*.335,.590],[s*.375,.630],[s*.455,.575],[s*.430,.530]]),W); // cuff
  ink(path([[s*.37,.62],[s*.34,.70],[s*.37,.76],[s*.39,.72],[s*.42,.78],[s*.48,.77],[s*.51,.70],[s*.49,.63],[s*.44,.59]]),W); // mitten
 }
 ink(hard([[-.27,.28],[.27,.28],[.245,.06],[-.245,.06]]),R);ink(hard([[-.265,-.06],[.265,-.06],[.185,-.335],[.01,-.335],[0,-.29],[-.01,-.335],[-.185,-.335]]),R);
 trace(hard([[-.255,.30],[.255,.30],[.235,.07],[-.235,.07]]),{fill:R});ink(hard([[-.265,.06],[.265,.06],[.270,-.065],[-.270,-.065]]),K,.5);
 ink(hard([[-.075,.085],[.075,.085],[.075,-.09],[-.075,-.09]]),'#f0c33a',.8);trace(hard([[-.040,.045],[.040,.045],[.040,-.05],[-.040,-.05]]),{fill:K});
 for(const y of [.13,.20])trace(oval(0,y,.014,.014),{fill:K});
 // (head: face, beard, moustache, hat with its fur)
 ink(path([[-.155,.60],[-.165,.47],[-.13,.36],[-.07,.29],[0,.235],[.07,.29],[.13,.36],[.165,.47],[.155,.60],[0,.66]]),W);
 trace(path([[-.120,.625],[-.128,.55],[-.095,.475],[0,.455],[.095,.475],[.128,.55],[.120,.625]]),{fill:skin});
 for(const s of [-1,1]){trace(oval(s*.050,.580,.019,.030),{fill:K});trace(path([[s*.022,.622],[s*.055,.640],[s*.088,.622]],false),{line:K,w:w*.8});ink(path([[0,.488],[s*.055,.512],[s*.115,.478],[s*.140,.505],[s*.120,.445],[s*.050,.440]]),W,.45);trace(oval(s*.088,.520,.022,.016),{fill:'#ee9a90'});}
 ink(oval(0,.532,.026,.024),'#ee9a8c',.5);trace(path([[-.030,.438],[0,.424],[.030,.438]],false),{line:'#a81f26',w});
 ink(path([[-.145,.69],[-.120,.79],[-.04,.87],[.07,.87],[.17,.80],[.225,.745],[.190,.715],[.145,.735],[.140,.68]]),R);trace(path([[.05,.84],[.10,.79],[.145,.735]],false),{line:'#7d1016',w:w*.8});
 ink(path([[-.172,.66],[-.160,.715],[0,.755],[.160,.715],[.172,.66],[.150,.625],[0,.675],[-.150,.625]]),W);ink(oval(.235,.735,.052,.048),W);
};
// Black letter of our own: each stroke a broad nib held aslant. (x to the right, y up, the small letters one high)
const NIB={S:[1.02,[1.0,1.35,.70,1.62,.24,1.36,.24,1.04,.86,.62,.86,.26,.50,-.02,.04,.20],[.06,.20,-.06,.44]],G:[1.20,[1.04,1.28,.72,1.60,.22,1.28,.22,.34,.62,-.02,1.02,.22,1.02,.76],[.66,.78,1.10,.78],[.62,-.02,.16,-.32,-.30,-.14]],
 e:[.72,[.62,.20,.38,0,.12,.18,.12,.82,.38,1,.62,.80,.62,.66,.14,.46]],a:[.82,[.12,.86,.36,1,.60,.82,.60,.12,.74,0],[.60,.58,.12,.40,.12,.14,.32,0,.60,.18]],s:[.70,[.60,.88,.40,1,.12,.82,.12,.62,.58,.40,.58,.18,.34,0,.05,.14]],o:[.76,[.38,1,.12,.82,.12,.18,.38,0,.64,.18,.64,.82,.38,1]],
 n:[.88,[.04,.86,.20,1,.20,.12,.34,0],[.22,.82,.48,1,.66,.84,.66,.12,.82,0]],r:[.60,[.04,.86,.20,1,.20,.12,.34,0],[.22,.80,.44,1,.58,.86]],t:[.58,[.22,1.30,.22,.14,.40,0,.56,.12],[.04,.96,.50,.96]],i:[.44,[.04,.86,.20,1,.20,.12,.36,0],[.18,1.34,.24,1.28]],g:[.78,[.60,.84,.36,1,.12,.82,.12,.30,.36,.12,.60,.30],[.60,.96,.60,-.20,.34,-.42,.04,-.24]],"'":[.26,[.12,1.50,.06,1.18]],' ':[.40]};
const blackLetter=(s,text,x,y,h,long,ink,edge,w)=>{
 const r=s.flipped(),n=[...text].reduce((a,c)=>a+NIB[c][0]+.06,0),k=long/n,f=[.105*Math.cos(.72),.105*Math.sin(.72)],sg=r?-1:1,parts=[];let q=0;
 for(const ch of text){const [adv,...strokes]=NIB[ch];for(const l of strokes)for(let i=0;i<l.length-2;i+=2){const at=(j,e)=>[x+sg*((q+l[j]+e*f[0])*k-long/2),y+(l[j+1]+e*f[1])*h],P=[at(i,1),at(i,-1),at(i+2,-1),at(i+2,1)];parts.push(P);parts.push([at(i,1),at(i,-1),[at(i,-1)[0]+sg*.02*k,at(i,-1)[1]+.05*h],[at(i,1)[0]+sg*.02*k,at(i,1)[1]-.05*h]]);}q+=adv+.06;}
 for(const o of [edge&&{line:edge,w},{line:ink,w:h*.05},{fill:ink}])if(o)for(const p of parts)s.trace((m,l)=>{m(...p[0]);for(const a of p.slice(1))l(...a);l(...p[0]);},o);
};
// a star of light with n long rays
const glint=(s,x,y,r,ink,n=4)=>s.fill(ink,...Array.from({length:n*4},(_,i)=>{const a=i*Math.PI/(n*2)+Math.PI/2,q=i%4===0?1:i%2?.16:n>2?.45:.16;return [x+r*q*Math.cos(a),y+r*q*Math.sin(a)];}));
// The edges of the milk van's wings (those of its shells in roadconv-h.js): what lies on them is taken off again.
const offWings=({trace,c})=>{const was=c.globalCompositeOperation;c.globalCompositeOperation='destination-out';
 trace((m,l,b)=>{m(.070,-.2);l(.070,.30);b(.10,.52,.24,.72,.44,.772);b(.66,.806,.89,.70,1.035,.50);b(1.125,.37,1.180,.22,1.205,.105);l(1.21,-.2);l(.070,-.2);},{fill:'#000'});
 trace((m,l,b)=>{m(2.585,-.2);l(2.590,.105);b(2.605,.42,2.68,.66,2.84,.80);b(3.00,.925,3.26,.925,3.42,.80);b(3.58,.66,3.655,.42,3.670,.105);l(3.675,-.2);l(2.585,-.2);},{fill:'#000'});c.globalCompositeOperation=was;};
// A running hand of our own: thin lines through points, joined from letter to letter. (x to the right, y up, the small letters one high)
const HAND={a:[1.05,[.75,.85,.45,1,.12,.6,.15,.12,.42,.02,.72,.45,.82,1],[.82,1,.74,.3,.88,0,1.15,.35]],p:[1.08,[0,.35,.30,1,.26,.2,.08,-.9],[.22,.35,.50,.98,.84,.84,.80,.25,.50,0,.28,.22],[.50,0,.85,.05,1.15,.4]],y:[1,[0,.5,.18,1,.16,.3,.38,0,.68,.4,.82,1],[.82,1,.66,-.2,.40,-.95,.05,-.8,.30,-.35,1.05,.35]],o:[.95,[.50,1,.14,.65,.18,.12,.48,0,.78,.40,.68,.9,.50,1,.62,.75,1.05,.8]],l:[.60,[0,.2,.40,1.2,.46,2,.30,2.05,.20,1.2,.24,.15,.44,0,.70,.35]],i:[.52,[0,.4,.20,1,.16,.2,.32,0,.58,.35],[.30,1.42,.33,1.50]],d:[1.02,[.72,.8,.42,1,.12,.6,.16,.1,.42,0,.70,.45,.94,2],[.94,2,.74,.4,.86,0,1.12,.35]],s:[.76,[0,.3,.36,1.05,.46,.7,.56,.25,.34,0,.08,.12],[.34,0,.7,.2,.85,.4]],'!':[.5,[.32,2,.12,.55],[.05,.02,.07,.08]],
 H:[1.50,[.20,1.6,.10,1.95,.50,2.05,.46,1,.20,0,-.15,.1],[1.35,2.1,1.15,1.2,1.02,.2,1.25,0,1.55,.3],[.28,.95,.7,1.12,1.2,1.05]],F:[1.02,[.05,1.6,.3,2,1.3,2.05],[.75,2,.6,1,.35,.1,0,.1],[.4,1.05,.95,1.1]],r:[.86,[0,.4,.22,1,.30,1.12,.42,.9,.66,.92,.58,.3,.72,0,.98,.35]],m:[1.18,[0,.5,.18,1,.14,0],[.15,.4,.44,1,.54,.7,.46,0],[.48,.4,.78,1,.90,.7,.84,.1,1,0,1.22,.35]],M:[1.56,[0,.1,.35,.6,.45,2],[.45,2,.72,.5],[.72,.5,1.2,2,1.12,.3,1.3,0,1.6,.3]],t:[.62,[0,.3,.28,1.1,.34,1.7,.24,.2,.40,0,.66,.35],[.05,1.15,.55,1.2]],e:[.76,[0,.25,.45,.6,.58,.9,.40,1.02,.16,.6,.22,.1,.48,0,.80,.35]],
 0:[.92,[.40,1.9,.1,1.2,.14,.3,.42,0,.74,.6,.70,1.6,.40,1.9]],2:[.92,[.1,1.5,.4,1.9,.72,1.5,.45,.8,.05,.05,.4,.12,.8,.02]],9:[.88,[.72,1.5,.4,1.9,.1,1.5,.3,1,.68,1.2,.72,1.6,.62,.6,.3,0]],7:[.82,[.08,1.8,.4,1.85,.78,1.9,.45,.9,.25,0]],'’':[.36,[.2,2,.1,1.6]],' ':[.62]};
// put(along, up) -> [distance, height or width]: along the line in metres from its middle, in the way it reads
const handwritten=(s,text,put,h,long,ink,w,edge,ew)=>{const n=[...text].reduce((a,c)=>a+HAND[c][0],0),k=long/n,lines=[];let q=0;for(const ch of text){const [adv,...L]=HAND[ch];for(const l of L){const p=[];for(let i=0;i<l.length;i+=2)p.push(put((q+l[i]+l[i+1]*.24)*k-long/2,l[i+1]*h));lines.push(p);}q+=adv;}
 for(const [c,t] of [[edge,w+(ew||0)*2],[ink,w]])if(c)for(const p of lines)s.trace(s.curve(p),{line:c,w:t});};
const emplBus='employee-1996-drag-bus-white',emplDairy='employee-1998-00026',dairyGreen='#147c48',busWhite='#f1f1e8';
EMPLOYEE_CARS.push(
 {id:7003,key:emplBus,physicalSku:null,sku:null,employeeCode:'1996 HOLIDAY',physicalEdition:'employee-1996-vw-drag-bus-white-season-greetings',employeeReleaseYear:1996,series:'员工限定',name:'VW Drag Bus 白色圣诞老人 · 1996 员工节日',short:'VW Drag Bus Holiday 1996',make:'Volkswagen · Hot Wheels',year:1963,code:'E96',collection:'MATTEL EMPLOYEE HOLIDAY / 1996 / VW DRAG BUS',engine:'2.3 L 机械增压水平对置四缸（模拟估算）',layout:'中置后驱',drive:'RWD',gearbox:'3 速自动',gears:3,shift:.27,ps:406,kw:299,nm:520,kg:1190,zero100:3.9,vmax:214,rpm:{torque:[4400,4400],power:[6400,6400]},ratios:{gears:[2.52,1.52,1],final:5.75},dims:{length:4.240,width:1.75,height:1.90,wheelbase:2.66,trackF:1.40,trackR:1.29},tyres:{front:'205/48 R15',rear:'365/52 R22',rimF:15,rimR:22},est:{lat:.86,brake:.88,redline:7000,front:.40},atlas:{half:2.25,y:.52,side:.515,tail:1.95},paint:busWhite,trim:'#303030',wheel:'#c5c8c5',estimated:true,tall:true,open:{name:['翻开整车壳','合上车壳'],view:2,angle:1.04,shot:{a:2.45,R:10.1,h:3.45,y:1.18,z:-.1}},sources:[['Warm Wheels · 1996 白色 Employee Holiday 原版 5SP / 10DOT 实物','https://warmwheels.com/hw/volkswagen-drag-bus/white-1996-rl5sp'],['South Texas Diecast · 原始 1996 员工圣诞款','https://southtexasdiecast.com/hwguide/vwbus.html'],['Hot Wheels Collectors News · 原始 1996 Drag Bus 铸模','https://hwcollectorsnews.com/vw-drag-bus-85mm-1996/'],['South Texas Diecast · 员工节日款实物照片（1996 白色）','https://southtexasdiecast.com/hwguide/employeeholiday.html'],['HW Price Guide · 1996 员工款侧面照片（图中文字经过修改，以实物照片为准）','https://hwpriceguide.com/item/1996-mattel-employee-holiday-volkswagen-drag-bus/']],dimensionNote:'独立员工节日实体，无可信公开玩具号（不编造）。按两张卡装实物照片重画：白车身几乎水平，前轮口高、后轮口低，高大的后散热槽，铆接尾翼；圣诞老人举着绿色飘带，飘带上是节日祝词，下面是 & A GREAT ’97 和署名、两条绿杠；前五辐、后十钉深碟轮。整个车壳向前翻起，车架、座椅和带增压器的发动机留在原处（车壳里面没有照片，为估计）。动力为模拟估算。与后续 RLC 节日及展会版本严格分开。'},
 {id:7004,key:emplDairy,physicalSku:'00026',sku:'00026',employeeCode:'00026',physicalEdition:'employee-1998-00026-dairy-delivery-green-gold',employeeReleaseYear:1998,series:'员工限定',name:'Dairy Delivery 绿色三十周年 · 1998 员工节日',short:'Dairy Delivery Holiday 1998',make:'Hot Wheels · Dairy Delivery',year:1998,code:'E98',collection:'MATTEL EMPLOYEE HOLIDAY / 1998 / 00026',engine:'复古 V8 热棒送奶车（模拟估算）',layout:'前置后驱',drive:'RWD',gearbox:'4 速自动',gears:4,shift:.35,ps:350,kw:257,nm:522,kg:1740,zero100:7.3,vmax:185,rpm:{torque:[3300,3500],power:[4900,5200]},ratios:{gears:[3.06,1.63,1,.70],final:4.95},dims:{length:4.050,width:1.900,height:1.740,wheelbase:2.560,trackF:1.610,trackR:1.590},tyres:{front:'205/38 R18',rear:'255/50 R18',rimF:18,rimR:18},est:{lat:.78,brake:.82,down:0,redline:5900,front:.56},atlas:{half:2.40,y:.68,side:.60},paint:dairyGreen,trim:'#272923',wheel:'#c69a32',estimated:true,tall:true,sources:[['Warm Wheels · 1998 编号 00026 Spectraflame Green，金5辐实物','https://warmwheels.com/hw/dairy-delivery/spectraflame-green-1998-5sp'],['South Texas Diecast · 00026 员工 Happy Holidays、30 Years 车顶及金轮规格','https://www.southtexasdiecast.com/hwguide/dairydelivery_new.html'],['South Texas Diecast · 员工节日款实物照片（1998 00026）','https://southtexasdiecast.com/hwguide/employeeholiday.html'],['HW Price Guide · 1998 员工款侧面照片','https://hwpriceguide.com/item/1998-mattel-employee-holiday-dairy-delivery/']],dimensionNote:'1998 员工节日款 00026，按两张卡装实物照片重画：绿色金属漆，车厢上方金色长牌写节日祝词，配冬青；腰线是金边红带，车门上是火焰名牌，车厢上用金色写着各部门名字，车顶是 30 YEARS 和火焰名牌；金色五辐轮。窗玻璃深色，车门固定：原始版本没有可开门的证据，不套用 2012 收藏版。车尾没有照片，为估计；驾驶参数为估算。'}
);
EMPLOYEE_PAINT[emplBus]={id:7003,number:'1996 HOLIDAY BUS',finishes:[{name:'白色 Season’s Greetings · 1996 员工原版',ink:busWhite,paint:busWhite,coat:[-1,.15,.18,0],art:1},{name:'Drag Bus 白净漆（模拟）',ink:busWhite,paint:busWhite,coat:[-1,.18,.18,0]},{name:'Drag Bus 深红（模拟）',ink:'#8c272b',paint:'#8c272b',coat:[-1,.19,.18,0]}]};
EMPLOYEE_PAINT[emplDairy]={id:7004,number:'00026',finishes:[{name:'Spectraflame 绿 · 00026 员工原版',ink:dairyGreen,paint:dairyGreen,coat:[.05,.21,.15,0],art:1},{name:'Dairy 深绿净漆（模拟）',ink:'#225738',paint:'#225738',coat:[.08,.19,.15,0]},{name:'Dairy 深红（模拟）',ink:'#843137',paint:'#843137',coat:[.09,.18,.15,0]}]};
EMPLOYEE_ART[emplBus]=[t=>{
 // Read off the two photographs of the carded car: Santa holds up a green ribbon with the wish, the senders stand below it over two green bars.
 const s=studio(t,{front:.73,wb:2.66,rake:-.026,half:2.25,y:.52}),{flank,trace,curve,cut,fill,c}=s,G='#158a35',D='#0c5c24',K='#16181b',N='#f3e04a';
 const P=(x,y)=>[3.406-.0012057*x,y<319.5?1.155+(319.5-y)*.000911:1.155-(y-319.5)*.00120],run=(...q)=>q.map(([x,y])=>P(x,y)),line=(q,o)=>trace((m,l)=>{m(...q[0]);for(const p of q.slice(1))l(...p);l(...q[0]);},o);
 flank(()=>{
  const r=s.flipped(),w=.0055;
  // (the far end of the ribbon, behind him)
  for(const q of [run([165,76],[300,140],[300,330],[215,305]),run([470,190],[600,130],[640,300],[690,450],[520,490])])line(q,{fill:G,line:K,w});
  line(run([605,415],[710,405],[708,484],[668,456],[640,486],[622,458]),{fill:K});
  // (its end curls under at the nose)
  trace(curve(run([1645,440],[1650,530],[1720,556],[1840,552],[1850,400],[1868,285],[1846,285],[1800,360],[1775,480]),true),{fill:G,line:K,w});line(run([1645,440],[1775,482],[1740,496],[1652,470]),{fill:K});
  const top=u=>[570+1260*u,148-26*Math.sin(Math.PI*Math.min(1,u*1.25))+(u>.8?(u-.8)*240:0)],low=u=>[612+1168*u,414-44*Math.sin(Math.PI*Math.min(1,u*1.12))+(u>.5?(u-.5)*130:0)],n=18,band=[...Array.from({length:n+1},(_,i)=>P(...top(i/n))),P(1856,240),P(1838,330),...Array.from({length:n+1},(_,i)=>P(...low(1-i/n)))];
  line(band,{line:K,w:w*2});line(band,{fill:G});line([P(...low(0)),P(592,300),P(570,160),P(600,150),P(640,410)],{fill:D});
  // the wish, white above and yellow below, on the bend of the ribbon
  const mid=u=>{const e=.075+.86*u,[a,b]=top(e),[x,y]=low(e);return P((a+x)/2,(b+y)/2+4);},at=u=>{const k=r?u:1-u,[x,y]=mid(k),[a,b]=mid(Math.min(1,k+.02)),[e,f]=mid(Math.max(0,k-.02));return [x,y,-Math.atan2(b-f,a-e)*1+0];};
  const long=.0012057*1168*.86,flat=u=>{const [x,y]=at(u);return [x,y,0];};
  strung(s,"SEASON'S GREETINGS",.118,long,flat,N,K,.010);
  c.save();c.beginPath();for(let i=0;i<=20;i++){const [x,y]=mid(i/20);c[i?'lineTo':'moveTo'](s.X(x),s.Y(y+.012));}c.lineTo(s.X(1),s.Y(1.5));c.lineTo(s.X(2.9),s.Y(1.5));c.clip();strung(s,"SEASON'S GREETINGS",.118,long,flat,'#fdfbf2');c.restore();
  santa(s,(u,v)=>[P(352,0)[0]-(r?1:1)*u*.86,P(0,555)[1]+v*.540],.0055);
  // (on the left the lines read from the nose: what stands first is at the front)
  const X=x=>P(r?x:2420-x,0)[0],Y=y=>P(0,y)[1];
  cut("& A GREAT ’97",X(1170),Y(470),.082,K,null,0,{squash:.98});cut('FROM',X(r?1010:880),Y(566),.052,K,null,0);cut('THE',X(r?1250:1190),Y(r?592:580),.052,K,null,0);
  ribbonMark(s,X(872),Y(690),.66,.245,{edge:'#f3f2ec'});cut('TEAM',X(1462),Y(738),.100,K,null,0,{slant:1,squash:1.12});
  for(const [a,b] of [[530,1008],[1196,1895]])fill('#1f9a41',P(a,806),P(b,806),P(b,868),P(a,868));
 });
}];
EMPLOYEE_ART[emplDairy]=[t=>{
 // Read off two photographs of the carded van: a gold board with the wish and holly, a red line in gold edges along the crease, the name on the door and, in gold, who built it.
 const s=studio(t,{front:.57,wb:2.56,half:2.4,y:.68}),{flank,plan,trace,cut,line}=s,R='#c8281f',Y='#e6b93a',B='#dcae4c',W='#f6efdc',G='#d8b13c';
 const board=(k,o)=>{const q=[[1.905+k*1.3,1.590-k],[2.095+k*.8,1.240+k],[3.815-k,1.240+k],[3.800-k,1.590-k]];trace((m,l)=>{m(...q[0]);for(const p of q.slice(1))l(...p);l(...q[0]);},o);};
 const SEAM=[[.10,.560],[.17,.700],[.27,.810],[.40,.890],[.56,.940],[.80,.962],[1.10,.965],[2.4,.965],[3.88,.965]];
 flank(()=>{
  const r=s.flipped(),X=(a,b)=>r?b:a,k=r?-1:1;
  board(0,{fill:R});board(.016,{fill:Y});board(.030,{fill:B});for(let i=0;i<5;i++)line('rgba(246,222,150,.55)',.006,[2.02+i*.03,1.530-i*.058],[3.74,1.530-i*.058]);
  // (the sprig stands at the beginning of the wish on either side)
  sprig(s,X(2.215,3.650),1.430,.135,{turn:r?.1:-.1,leaves:[-.55,-1.5,3.7],leaf:'#2e7a35',berries:3});
  strung(s,'HAPPY HOLIDAYS',.155,1.30,u=>{const e=r?1-u:u;return [X(2.400,2.160)+1.30*e,1.405+(r?-1:1)*(u-.5)*0+.018*Math.sin((u-.25)*5.6)+.030*(u-.5),0];},W,R,.020,{face:SERIF,font:'italic 900'});
  trace(s.curve(SEAM),{line:Y,w:.046});trace(s.curve(SEAM),{line:R,w:.030});
  ribbonMark(s,1.590,.690,.74,.34,{edge:'#f3f1ea',w:.014});
  const word=(a,d,y,h,w=.9)=>cut(a,d,y,h,G,null,0,{font:'700',face:SERIF,squash:w});
  word('Delivers',1.560-(r?-.075:.075),.445,.080);word('Holiday Fun',1.575,.350,.080);
  word('Engineering',2.345,.865,.062,1.1);word('Marketing',2.325,.785,.062,1.1);word('Costing',2.275,.640,.056,1.1);word('Planning',2.300,.565,.056,1.1);word('HKVO',2.300,.350,.088,.95);
  // (over the hind wheel the letters follow the arch)
  strung(s,'M.M.S.B.',.078,.44,u=>{const a=(r?1-u:u)*.62-.31;return [3.130+.50*Math.sin(a*1.45),.358+.452*Math.cos(a*1.1),0];},G,null,0,{face:SERIF,font:'700'});
  word('Design',3.745,.880,.062,1.05);word('M.T.S.B.',3.765,.800,.046,1.0);word('PPD',3.800,.640,.054);word('Legal',3.800,.570,.054);word('C.P.I.',3.830,.340,.060);
  for(const [a,b,c,d] of [[2.07,.260,2.52,.440],[3.700,.260,3.945,.430]])line('rgba(8,46,24,.55)',.007,[a,c===undefined?0:b],[c,b],[c,d],[a,d],[a,b]);
 });
 plan(()=>{
  // two lines over the bonnet, the years and the name on the roof
  for(const k of [-1,1]){const q=[[.05,k*.150],[.30,k*.175],[.60,k*.205],[.860,k*.235]];trace(s.curve(q),{line:Y,w:.058});trace(s.curve(q),{line:R,w:.036});}
  cut('30 YEARS',1.740,0,.180,Y,R,.014,{face:SERIF,font:'italic 900',squash:.74});ribbonMark(s,2.990,0,1.14,.47,{edge:'#f3f1ea',w:.014});
 });
}];

const passionHoliday='employee-1992-purple-passion-silver',passionSilver='#c2c6c7';
EMPLOYEE_CARS.push({id:7005,key:passionHoliday,code:'EPP',physicalSku:null,sku:null,employeeCode:'1992-SEASONS-GREETINGS-93',physicalEdition:'employee-1992-purple-passion-silver-seasons-greetings-1993',employeeReleaseYear:1992,series:'员工限定',name:'Purple Passion 银色 25 周年 · 1992 员工节日',short:'Purple Passion Holiday 1992',make:'Mercury · Hot Wheels',year:1951,collection:'MATTEL EMPLOYEE HOLIDAY / 1992 / SEASON’S GREETINGS 1993',engine:'复古 Mercury V8 改装（模拟估算）',layout:'前置后驱',drive:'RWD',gearbox:'4 速手动',gears:4,shift:.35,ps:250,kw:184,nm:410,kg:1560,zero100:8.1,vmax:195,rpm:{torque:[2800,3200],power:[4200,4800]},dims:{length:5.05,width:1.915,height:1.345,wheelbase:2.92,trackF:1.50,trackR:1.44},tyres:{front:'205/80 R13',rear:'205/80 R13',rimF:13,rimR:13},atlas:{half:2.6,y:.84,side:.62,tail:4.72},est:{lat:.76,brake:.80,down:0,redline:5300,front:.55},paint:passionSilver,trim:'#b73534',wheel:'#bfc2c0',estimated:true,sources:[['Warm Wheels · 1992 员工圣诞银色原版与绿火焰、红色内饰、白边轮资料','https://warmwheels.com/hw/purple-passion/silver-1992-ww'],['Hot Wheels Collectors News · 1990 原始铸模、25周年车顶字样','https://hwcollectorsnews.com/purple-passion-75mm-1990/'],['Purple-Passion.nl · 原始1993贺年卡及1992同时期实体铸模照片','https://www.purple-passion.nl/PP-1990/PP-1990.htm']],dimensionNote:'1992 年末员工圣诞礼物，1993 年 25 周年贺年题字。按两张员工卡里的实物照片重画：低顶溜背改装车、平滑后轮裙、镀铬车身，前轮后和前盖上是绿底红边的火焰，车顶印红绿两色贺词，红色座舱、透明玻璃、白边轮。员工原始 SKU 未公开；不同包装不虚增数量，未确认可开的部件保持固定。车辆参数为模拟估算。'});
EMPLOYEE_PAINT[passionHoliday]={id:7005,number:'1992-SEASONS-GREETINGS-93',finishes:[{name:'银色绿扇形 · 1992 圣诞员工原版',ink:passionSilver,paint:passionSilver,coat:[0,.24,.12,0],art:1},{name:'Purple Passion 镀铬净面（模拟）',ink:passionSilver,paint:passionSilver,coat:[0,.0,.10,0]},{name:'Purple Passion 钢青（模拟）',ink:'#727e84',paint:'#727e84',coat:[.18,.22,.15,0]}]};
// Flames that run back from behind the front wheel and over the bonnet, read off the photographs of 1992: green at the root, then only their red lines.
EMPLOYEE_ART[passionHoliday]=[t=>{const s=studio(t,{front:.56,wb:2.92}),{flank,plan,fire,blend,cut,c}=s,R='#b3262b',G='#1f9a4a',N='rgba(31,154,74,0)';
 // (the line first, then all that lies inside it down to the plating, then the green)
 const flames=(body,licks,ink,w)=>{fire(body,licks,[{line:R,w}]);const was=c.globalCompositeOperation;c.globalCompositeOperation='destination-out';fire(body,licks,[{fill:'#000'}]);c.globalCompositeOperation=was;fire(body,licks,[{fill:ink}]);};
 const at=(...q)=>q.map(([x,y])=>[(1122-x)/249+.56,(435-y)/249*.80]);
 flank(()=>{
  flames(at([1012,226],[985,214],[950,222],[915,240],[885,262],[870,285],[885,305],[912,326],[940,356],[962,330],[985,285],[1006,250]),[
   [at([950,236],[860,222],[780,238],[690,226],[588,244]),.080],[at([905,268],[830,258],[750,274],[680,260],[596,272]),.070],
   [at([895,296],[830,312],[765,294],[690,306],[556,294]),.080],[at([930,335],[870,340],[795,328],[715,338],[630,326]),.050]],blend(1.20,0,2.15,0,G,[.55,G],N),.030);
  // (a small one of its own under the window)
  flames(at([650,156],[625,150],[590,168],[555,166],[520,148],[478,146],[498,160],[470,172],[428,178],[470,188],[520,182],[560,188],[600,186],[636,176]),[],N,.024);
 });
 plan(()=>{
  flames([[.10,0],[.16,-.20],[.30,-.34],[.50,-.36],[.44,-.22],[.60,-.10],[.52,0],[.60,.10],[.44,.22],[.50,.36],[.30,.34],[.16,.20]],[-1,1].flatMap(k=>[
   [[[.40,k*.30],[.62,k*.36],[.80,k*.29],[1.10,k*.34]],.100],[[[.42,k*.20],[.66,k*.19],[.86,k*.24],[1.18,k*.17]],.095],[[[.46,k*.07],[.70,k*.10],[.92,k*.04],[1.22,k*.07]],.090]]),blend(.10,0,.95,0,G,[.45,G],N),.028);
  const row=(text,d,h,ink,o)=>cut(text,d,0,h,ink,null,0,{turn:Math.PI/2,...o});
  row("SEASON'S",2.06,.125,G,{squash:1.05});row('GREETINGS',2.24,.125,R,{squash:.95});row('25',2.50,.250,R,{squash:1.25});row('ANNIVERSARY',2.72,.085,G);row('1993',2.87,.110,R,{squash:1.1});row('HOT WHEELS',3.02,.075,G,{slant:1});
 });}];

// Independently sourced employee Holiday physical editions, no convention duplicates.
EMPLOYEE_CARS.push({"engine":"12.7 L 直六 涡轮柴油","layout":"前置后双桥驱动","drive":"RWD","gearbox":"6 速手动","ps":558,"kw":410,"nm":2300,"kg":5600,"zero100":12,"vmax":155,"gears":6,"shift":0.42,"rpm":{"torque":[1200,1500],"power":[2300,2300]},"dims":{"length":7.28,"width":2.17,"height":2.39,"wheelbase":4.197,"trackF":1.64,"trackR":1.56},"tyres":{"front":"235/65 R21","rear":"235/65 R21","rimF":21,"rimR":21},"est":{"lat":0.66,"brake":0.64,"down":0,"redline":2700,"front":0.42,"cda":3},"open":{"name":["翻起外壳","放下外壳"],"view":2,"angle":-0.7,"shot":{"a":1.9,"R":15.5,"h":4.6,"y":1.95,"z":-0.2}},"trim":"#a3a3a0","tall":true,"id":7006,"key":"employee-2000-00003","code":"ER0","name":"Rocket Oil 银绿三色 · 2000 员工节日","short":"Rocket Oil Holiday 2000","make":"Hot Wheels · Mattel Employee","year":2000,"employeeReleaseYear":2000,"physicalSku":"00003","sku":"00003","employeeCode":"00003","physicalEdition":"employee-2000-00003","series":"员工限定","collection":"MATTEL EMPLOYEE HOLIDAY / 2000 / 00003","paint":"#23774b","wheel":"#c6c8c6","estimated":true,"sources":[["HW Price Guide · 正版员工实物包装与涂装照片","https://hwpriceguide.com/item/2000-mattel-employee-holiday-rocket-oil/"],["Hot Wheels Collector Newsletter · 00003 绿银与红黑条纹原版","https://hwcollectorsnews.com/rocket-oil-112mm-2000/"],["Wheel Wonderland · 2000 00003 物理编号","https://www.wheelwonderland.com/en/hot-wheels-2000/rocket-oil-00003/"],["South Texas Diecast · 员工节日款实物照片（2000 00003）","https://southtexasdiecast.com/hwguide/employeeholiday.html"]],"dimensionNote":"2000 员工节日款 00003，按盒装实物照片重画：流线三轴油罐车，腰线以上绿色、以下银色，分界处一条红线夹在两条浅线中间，车身写 HAPPY HOLIDAYS，下方面板上是铸出的小翼饰和 2000，车厢上是火焰名牌；黄色玻璃，黑色轮胎（没有白边），碟形轮。整个车壳向前翻起。有的网站图片画有冬青，实物上没有，因此不画。尺寸与动力为估算。"});
EMPLOYEE_PAINT["employee-2000-00003"]={"id":7006,"number":"00003","finishes":[{"name":"2000 原版员工涂装","ink":"#23774b","paint":"#23774b","coat":[0.0,0.15,0.11,0],"art":1},{"name":"2000 净漆（模拟）","ink":"#23774b","paint":"#23774b","coat":[0.0,0.15,0.11,0]},{"name":"2000 石墨（模拟）","ink":"#39383b","paint":"#39383b","coat":[0.08,0.19,0.18,0]}]};
EMPLOYEE_CARS.push({"engine":"复古 V8 热棒送奶车（模拟估算）","layout":"前置后驱","drive":"RWD","gearbox":"4 速自动","ps":350,"kw":257,"nm":522,"kg":1740,"zero100":7.3,"vmax":185,"gears":4,"shift":0.35,"rpm":{"torque":[3300,3500],"power":[4900,5200]},"dims":{"length":4.05,"width":1.9,"height":1.74,"wheelbase":2.56,"trackF":1.61,"trackR":1.59},"tyres":{"front":"225/60 R14","rear":"255/65 R15","rimF":14,"rimR":15},"est":{"lat":0.78,"brake":0.82,"down":0,"redline":5900,"front":0.56},"trim":"#e4e2dc","tall":true,"id":7007,"key":"employee-2010-w1326","code":"EDD","name":"Dairy Delivery 红白花纹 · 2010 员工节日","short":"Dairy Holiday 2010","make":"Hot Wheels · Mattel Employee","year":1950,"employeeReleaseYear":2010,"physicalSku":"W1326","sku":"W1326","employeeCode":"W1326","physicalEdition":"employee-2010-W1326","series":"员工限定","collection":"MATTEL EMPLOYEE HOLIDAY / 2010 / W1326","paint":"#b31b34","wheel":"#c6c8c6","estimated":true,"atlas":{"half":2.60,"y":0.66,"side":0.60},"sources":[["HW Price Guide · 正版员工实物包装与涂装照片","https://hwpriceguide.com/item/2010-mattel-employee-holiday-dairy-delivery/"],["Die Carz · W1326 2010 实体红色、白内饰、透明玻璃、白边轮","https://diecarz.com/cars/hotwheels/dairy-delivery-173577"],["Wheel Wonderland · W1326 原始员工编号","https://www.wheelwonderland.com/en/hot-wheels-2010/dairy-delivery-w1326/"],["South Texas Diecast · 员工节日款实物照片（2010 W1326）","https://southtexasdiecast.com/hwguide/employeeholiday.html"]],"dimensionNote":"2010 员工节日款 W1326，按卡装实物照片重画：红色金属漆，前翼子板后是一堆薄荷糖，车厢上用哥特体写 Season’s Greetings，四周有星，下面是 HOT WHEELS · 2010，腰线是一条银白带；白色内饰，白边轮胎配五辐轮。车厢和车门固定。车尾与车顶没有照片，为估计；动力为估算。"});
EMPLOYEE_PAINT["employee-2010-w1326"]={"id":7007,"number":"W1326","finishes":[{"name":"2010 原版员工涂装","ink":"#b31b34","paint":"#b31b34","coat":[0.0,0.15,0.11,0],"art":1},{"name":"2010 净漆（模拟）","ink":"#b31b34","paint":"#b31b34","coat":[0.0,0.15,0.11,0]},{"name":"2010 石墨（模拟）","ink":"#39383b","paint":"#39383b","coat":[0.08,0.19,0.18,0]}]};
EMPLOYEE_CARS.push({"engine":"2.3 L 机械增压水平对置四缸（模拟估算）","layout":"中置后驱","drive":"RWD","gearbox":"3 速自动","ps":406,"kw":299,"nm":520,"kg":1190,"zero100":3.9,"vmax":214,"gears":3,"shift":0.27,"rpm":{"torque":[4400,4400],"power":[6400,6400]},"dims":{"length":4.24,"width":1.75,"height":1.90,"wheelbase":2.66,"trackF":1.4,"trackR":1.29},"tyres":{"front":"205/50 R17","rear":"365/52 R22","rimF":17,"rimR":22},"est":{"lat":0.86,"brake":0.88,"redline":7000,"front":0.4},"open":{"name":["翻开整车壳","合上车壳"],"view":2,"angle":1.04,"shot":{"a":2.45,"R":10.1,"h":3.45,"y":1.18,"z":-0.1}},"trim":"#bfc2c2","tall":true,"id":7008,"key":"employee-2009-p9116","code":"EVB","name":"VW Drag Bus 镀铬红轮 · 2009 员工节日","short":"Drag Bus 2009 Chrome","make":"Volkswagen · Mattel Employee","year":1963,"employeeReleaseYear":2009,"physicalSku":"P9116","sku":"P9116","employeeCode":"P9116","physicalEdition":"employee-2009-P9116","series":"员工限定","collection":"MATTEL EMPLOYEE HOLIDAY / 2009 / P9116","paint":"#c6c8c9","wheel":"#b31b2e","estimated":true,"atlas":{"half":2.25,"y":0.52,"side":0.515,"tail":1.95},"sources":[["HW Price Guide · 正版员工实物包装与涂装照片","https://hwpriceguide.com/item/2009-mattel-employee-holiday-volkswagen-drag-bus/"],["Warm Wheels · P9116 2009 原版铬面、红玻璃与红白边五辐","https://warmwheels.com/hw/volkswagen-drag-bus/chrome-2009"],["South Texas Diecast · 员工节日款实物照片（2009 P9116）","https://southtexasdiecast.com/hwguide/employeeholiday.html"]],"dimensionNote":"2009 员工节日款 P9116，按卡装实物照片重画：全车电镀，车门和门槛是哑银色，向后拉成火焰，火焰之间露出电镀；车门上红色手写 Happy Holidays!，尾翼根部红色手写 From Mattel 2009；红色透明玻璃，白色轮胎配红色五辐轮。整个车壳向前翻起，车架和发动机留在原处（车壳里面为估计）。动力为估算。"});
EMPLOYEE_PAINT["employee-2009-p9116"]={"id":7008,"number":"P9116","finishes":[{"name":"2009 原版员工涂装","ink":"#c6c8c9","paint":"#c6c8c9","coat":[0,0,0.1,0],"art":1},{"name":"2009 净漆（模拟）","ink":"#c6c8c9","paint":"#c6c8c9","coat":[0,0,0.1,0]},{"name":"2009 石墨（模拟）","ink":"#39383b","paint":"#39383b","coat":[0.08,0.19,0.18,0]}]};
EMPLOYEE_CARS.push({"engine":"5.7 L V8 350","layout":"前置后驱","drive":"RWD","gearbox":"4 速手动","ps":325,"kw":239,"nm":475,"kg":1290,"zero100":6.6,"vmax":206,"gears":4,"shift":0.3,"rpm":{"torque":[3600,3600],"power":[5400,5400]},"dims":{"length":4.28,"width":1.82,"height":1.676,"wheelbase":2.845,"trackF":1.5,"trackR":1.51},"tyres":{"front":"205/52 R16","rear":"205/55 R16","rimF":16,"rimR":16},"est":{"lat":0.78,"brake":0.78,"down":0,"redline":5800,"front":0.5},"atlas":{"half":2.35,"y":0.62,"side":0.15},"trim":"#b21f31","id":7009,"key":"employee-1997-fat-fendered-40-white","code":"EF4","name":"Fat Fendered ’40 白色冬青 · 1997 员工节日","short":"Fat Fendered 40 Holiday","make":"Ford · Mattel Employee","year":1940,"employeeReleaseYear":1997,"physicalSku":null,"sku":null,"employeeCode":"1997 WHITE BW HOLIDAY","physicalEdition":"employee-1997-fat-fendered-40-white-bw","series":"员工限定","collection":"MATTEL EMPLOYEE HOLIDAY / 1997 / FAT FENDERED 40","paint":"#f3f0e9","wheel":"#c6c8c6","estimated":true,"sources":[["HW Price Guide · 正版员工实物包装与涂装照片","https://hwpriceguide.com/item/1997-mattel-employee-holiday-fat-fendered-40/"],["South Texas Diecast · 1997 员工白色款（BW 黑壁轮胎）","https://southtexasdiecast.com/hwguide/fatfendered40.html"],["Warm Wheels · 1997 白色 BW 实体变体","https://warmwheels.com/hw/fat-fendered-40/white-1997-bw"],["South Texas Diecast · 员工节日款实物照片（1997 白色）","https://southtexasdiecast.com/hwguide/employeeholiday.html"]],"dimensionNote":"1997 员工节日款，按两张卡装实物照片重画：双门轿车（不是溜背小轿跑），车顶高，白色车身；窗下是一品红和冬青花环，接金色丝带的两端，前盖有金红两色的花，车顶手写 Happy Holidays ’97；红色玻璃，银色六孔轮、黑色轮胎，素踏板。没有可开的部件。车尾没有照片，为估计；动力为估算。无公开玩具号。"});
EMPLOYEE_PAINT["employee-1997-fat-fendered-40-white"]={"id":7009,"number":"1997 HOLIDAY","finishes":[{"name":"1997 原版员工涂装","ink":"#f3f0e9","paint":"#f3f0e9","coat":[-1,0.16,0.16,0],"art":1},{"name":"1997 净漆（模拟）","ink":"#f3f0e9","paint":"#f3f0e9","coat":[-1,0.16,0.16,0]},{"name":"1997 石墨（模拟）","ink":"#39383b","paint":"#39383b","coat":[0.08,0.19,0.18,0]}]};
EMPLOYEE_CARS.push({"engine":"5.0 L V8 机械增压","layout":"前置后驱","drive":"RWD","gearbox":"3 速自动","ps":406,"kw":299,"nm":610,"kg":1780,"zero100":6.6,"vmax":188,"gears":3,"shift":0.3,"rpm":{"torque":[3400,3400],"power":[5600,5600]},"dims":{"length":4.83,"width":1.95,"height":1.82,"wheelbase":2.794,"trackF":1.56,"trackR":1.56},"tyres":{"front":"225/70 R15","rear":"235/70 R15","rimF":15,"rimR":15},"est":{"lat":0.76,"brake":0.76,"down":0,"redline":6000,"front":0.52},"open":{"name":["翻开前部车壳","合上前部车壳"],"view":1,"angle":-1.0,"shot":{"a":1.35,"R":7.8,"h":3.20,"y":1.0,"z":-0.82}},"trim":"#bd923f","tall":true,"id":7010,"key":"employee-1999-00002","code":"EF6","name":"1956 Ford F-100 Panel 红金 · 1999 员工节日","short":"Ford Panel 1999 Holiday","make":"Ford · Mattel Employee","year":1956,"employeeReleaseYear":1999,"physicalSku":"00002","sku":"00002","employeeCode":"00002","physicalEdition":"employee-1999-00002","series":"员工限定","collection":"MATTEL EMPLOYEE HOLIDAY / 1999 / 00002","paint":"#ad1834","wheel":"#c9a13e","estimated":true,"atlas":{"half":2.70,"y":0.65,"side":0.53,"tail":4.52},"sources":[["HW Price Guide · 正版员工实物包装与涂装照片","https://hwpriceguide.com/item/1999-mattel-employee-holiday-56-ford-truck/"],["Model Car Database · 00002 1999 独立实体编号","https://modelcardatabase.com/model/ford-56-truck-hot-wheels-00002-452499"],["Hot Wheels Collector Newsletter · 原版铸造与开启机构","https://hwcollectorsnews.com/56-ford-truck-70mm-1999/"],["Original First Edition · 真实前部翻开","https://warmwheels.com/hw/56-ford-truck/light-blue-gray-1999-5sp"],["Warm Wheels 00002 实际拆卡顶侧照片、黄色玻璃及镀金内饰","https://warmwheels.com/hw/56-ford-truck/spectraflame-red-1999-cddrr"]],"dimensionNote":"根据原版员工金卡实车，深红 Spectraflame、金色 Real Riders、金镀铬底盘与 V8、黄透明塑料，Happy Holidays、车顶礼物标签、银金蝴蝶结和丝带以及浅金 Hot Wheels 侧标。原模完整前翼/机盖向前翻开，固定镀铬 V8 和独立轮轴。 Warm Wheels 00002 实际拆卡多角度色彩核实，原版照片与目录交叉核实，游戏动力为估算。"});
EMPLOYEE_PAINT["employee-1999-00002"]={"id":7010,"number":"00002","finishes":[{"name":"1999 原版员工涂装","ink":"#ad1834","paint":"#ad1834","coat":[0.0,0.15,0.11,0],"art":1},{"name":"1999 净漆（模拟）","ink":"#ad1834","paint":"#ad1834","coat":[0.0,0.15,0.11,0]},{"name":"1999 石墨（模拟）","ink":"#39383b","paint":"#39383b","coat":[0.08,0.19,0.18,0]}]};

// A hand-redrawn Hot Wheels flame mark using the same distinctive period
// colors and wordmark layout as the photographed employee gifts.
function holidayMark(a,z,y,w,h){
 const R='#b51f25',Y='#ffe16a',W='#fff1ca';
 a.fill(R,[z-w*.69,y+h*.07],[z-w*.50,y+h*.28],[z-w*.60,y+h*.44],[z-w*.23,y+h*.34],[z+w*.34,y+h*.39],[z+w*.56,y+h*.22],[z+w*.58,y-h*.16],[z+w*.34,y-h*.40],[z-w*.20,y-h*.32],[z-w*.48,y-h*.20]);
 a.line(W,.012,[z-w*.30,y+h*.32],[z+w*.31,y+h*.39],[z+w*.56,y+h*.22],[z+w*.58,y-h*.16],[z+w*.34,y-h*.40],[z-w*.20,y-h*.32]);
 a.word('HOT WHEELS',z+.025,y,h*.48,Y,{slant:1,squash:.72});
}
function holly(a,z,y,dx=.10,dy=.055){
 const G='#37623d',L='#618f43',R='#c32c31',D='#7c2228';
 for(const s of[-1,1]){a.fill(G,[z,y],[z+s*dx*.26,y+dy*.3],[z+s*dx*.22,y+dy*.87],[z+s*dx*.66,y+dy*.60],[z+s*dx*.86,y+dy*1.02],[z+s*dx,y+dy*.42],[z+s*dx*.61,y+dy*.26],[z+s*dx*.66,y-dy*.18],[z+s*dx*.23,y-dy*.12]);a.line(L,.008,[z,y],[z+s*dx*.84,y+dy*.56]);}
 for(const [x,h]of [[-.022,-.008],[.022,-.008],[0,.027]]){a.disc(D,z+x,y+h,.030);a.disc(R,z+x-.004,y+h+.004,.024);}
}
EMPLOYEE_ART['employee-2000-00003']=[t=>{
 // Read off the boxed car: a red line between two pale ones under the green shell, the wish on the hull, the year in the panel below its winged badge.
 const s=studio(t,{front:.720,wb:4.197,half:4.0768,y:.6485}),{flank,trace,curve,cut}=s,R='#cf2a33',D='#a5222b',P='#eceeec';
 const SEAM=[[-.2,1.425],[4.60,1.425],[5.10,1.410],[5.60,1.335],[5.90,1.240],[6.40,.975],[6.80,.680],[7.05,.470],[7.30,.370]],low=k=>SEAM.slice(0,-1).map(([d,y],i)=>[d,y-k*(i>5?.75:1)]);
 flank(()=>{
  trace(curve(low(.006)),{line:P,w:.030});trace(curve(low(.060)),{line:R,w:.082});trace(curve(low(.108)),{line:'#55181c',w:.010});
  ribbonMark(s,2.870,1.800,1.50,.47,{edge:P,w:.022});
  cut('HAPPY HOLIDAYS',2.700,1.205,.172,D,null,0,{font:'800',squash:.96});cut('2000',3.010,.560,.190,D,null,0,{font:'900',face:SERIF,squash:1.0});
 });
}];
EMPLOYEE_ART['employee-2010-w1326']=[t=>{
 // Read off two photographs of the carded van: a heap of peppermint drops behind the front wing, the wish in black letter among stars, a silver band along the crease.
 const s=studio(t,{front:.57,wb:2.56,half:2.60,y:.66}),{flank,trace,curve,cut,disc,c}=s,W='#f4f1ec',R='#d3202c',S='#d2d0cb',K='#3a0a12';
 const at=(x,y)=>[.57+(1375-x)/380.9,(688-y)/380.9];
 // a drop: white, six red blades that curl out from the middle, a word on each of the big ones
 const drop=(x,y,r,turn)=>{const [d,h]=at(x,y),q=r/380.9,k=s.flipped()?-1:1,P=(a,e)=>[d+k*q*e*Math.cos(a),h+q*e*Math.sin(a)],n=5;
  disc('#b9a9a4',d,h,q*1.025);disc(W,d,h,q*.985);
  for(let j=0;j<n;j++){const a=turn+j*2*Math.PI/n,e=[],f=[];for(let i=0;i<=10;i++){const u=i/10,b=a-1.25*u**1.25;e.push(P(b,.985*u));f.push(P(b+.66*Math.min(1,u*1.3)-.10*u,.985*u));}const o=[];for(let i=0;i<=5;i++)o.push(P(a-1.25+.56*i/5,.985));
   trace((m,l)=>{m(...e[0]);for(const p of [...e,...o,...f.reverse()])l(...p);},{fill:R});
   if(r>44)cut('HOT',...P(a-1.00+.34,.70),q*.235,W,null,0,{font:'800',squash:.80,turn:k*(-(a-.66)+Math.PI/2)+(k<0?0:0)});}
 };
 flank(()=>{
  const r=s.flipped(),X=x=>at(r?x:950-x,0)[0],Y=y=>at(0,y)[1];
  // (the band narrows to the front, where it runs down beside the grille)
  const band=[[.15,.700,.012],[.22,.800,.022],[.34,.900,.032],[.50,.972,.040],[.72,1.012,.042],[1.0,1.020,.042],[2.4,1.020,.042],[3.86,1.020,.042]],strip=(k,o)=>trace((m,l,b)=>{const a=band.map(([d,y,w])=>[d,y+w*k]),e=band.map(([d,y,w])=>[d,y-w*k]).reverse();curve(a)(m,l,b);curve(e)((...q)=>l(...q),l,b);},o);
  strip(1.14,{fill:'#4b3b3c'});strip(1,{fill:S});trace(curve(band.slice(2).map(([d,y])=>[d,y+.014])),{line:'#efedea',w:.022});
  c.save();c.beginPath();[[1.0,1.0],[2.95,1.0],[2.95,.04],[.9,.04],[.9,.9]].forEach(([d,y],i)=>c[i?'lineTo':'moveTo'](s.X(d),s.Y(y)));c.clip();
  for(const q of [[682,418,50,.3],[1205,428,86,1.0],[578,428,48,0],[640,600,62,.9],[700,515,40,.2],[618,468,60,.5],[1140,610,70,.4],[740,620,58,1.3],[778,435,80,.2],[820,600,70,.7],[1005,452,98,.9],[940,600,76,.1],[1040,620,60,.8],[862,505,88,.6],[1110,505,124,.35]])drop(...q);c.restore();
  offWings(s);
  blackLetter(s,"Season's Greetings",X(470),1.300,.118,1.46,S,K,.022);
  cut('HOT WHEELS · 2010',X(475),1.165,.060,S,null,0,{font:'700',face:SERIF,squash:1.12});
  for(const [x,y,q,n] of [[165,115,.050,4],[165,188,.024,2],[322,110,.022,2],[268,200,.024,2],[375,118,.012,2],[440,108,.012,2],[548,112,.012,2],[598,118,.018,2],[672,112,.012,2],[725,125,.032,4],[772,145,.018,2],[768,205,.026,2],[615,210,.020,2],[570,200,.010,2],[700,205,.012,2]])glint(s,X(x),Y(y)-.020,q,'#eae7e2',n);
 });
}];
EMPLOYEE_ART['employee-2009-p9116']=[t=>{
 // Traced from the carded car: satin silver over the door and the sill that runs back into flames, the plating bare between them. Red script on the door.
 const s=studio(t,{front:.73,wb:2.66,rake:-.026,half:2.25,y:.52}),{flank,plan,curve,trace,cut}=s,S='#a9adae',R='#c01f2e';
 const P=([x,y])=>[3.0728-.0010565*x,1.2022-.001093*y],open=(q,first)=>(m,l,b)=>{const n=q.length,g=i=>P(q[Math.max(0,Math.min(n-1,i))]);if(first)m(...P(q[0]));else l(...P(q[0]));for(let i=0;i<n-1;i++){const [e,f,h,k]=[g(i-1),g(i),g(i+1),g(i+2)];b(f[0]+(h[0]-e[0])/6,f[1]+(h[1]-e[1])/6,h[0]-(k[0]-f[0])/6,h[1]-(k[1]-f[1])/6,...h);}};
 // (from tip to tip, clockwise; then what shows bright inside it)
 const runs=[[[2587,40],[2060,40],[1760,52],[1600,80],[1480,92],[1440,70],[1330,48],[1230,65],[1130,92],[1000,92],[900,76],[805,42]],[[805,42],[860,92],[960,118],[1180,122],[1355,120],[1375,150],[1340,185],[1250,207],[1150,205],[1060,180],[980,140],[900,116],[790,75],[700,62],[600,75],[520,98],[440,80],[360,50],[260,38],[165,72]],
  [[165,72],[250,55],[330,70],[420,110],[500,135],[560,125],[640,108],[720,108],[750,130],[735,165],[660,195],[560,212],[470,205],[400,180],[320,145],[230,125],[120,118],[20,122]],[[20,122],[130,128],[240,140],[310,165],[400,220],[480,245],[560,250],[640,235],[720,212],[800,210],[840,235],[840,270],[800,300],[720,308],[620,290],[520,280],[430,285],[350,305],[295,335]],
  [[295,335],[380,303],[470,300],[560,310],[640,340],[720,365],[800,368],[880,350],[930,315],[980,275],[1060,250],[1105,258],[1105,288],[1050,318],[1000,335],[1080,335],[1180,305],[1280,270],[1380,230],[1480,218],[1600,235],[1680,265],[1700,300],[1650,350],[1560,378],[1470,385],[1380,360],[1280,348],[1180,360],[1060,395]],
  [[1060,395],[1130,385],[1240,380],[1340,405],[1400,440],[1420,490],[1390,530],[1330,540],[1260,520],[1180,470],[1080,435],[980,425],[880,440],[780,470],[680,480],[580,470],[500,450],[440,430]],[[440,430],[520,480],[620,505],[720,505],[820,490],[920,472],[1000,475],[1045,505],[1050,545],[1010,585],[910,608],[820,595],[740,565],[640,550],[540,560],[440,590],[330,600],[230,595],[160,580],[85,548]],
  [[85,548],[170,600],[280,630],[400,640],[500,615],[600,592],[690,600],[730,640],[700,690],[600,712],[500,718],[420,712],[315,690]],[[315,690],[390,735],[470,770],[540,800],[620,1000],[2587,1000],[2587,40]]];
 const bare=[[[1500,108],[1590,150],[1700,160],[1850,150],[1960,150],[2030,180],[2020,210],[1940,222],[1830,212],[1700,180],[1590,164]],[[815,712],[880,680],[980,660],[1060,665],[1100,695],[1060,718],[950,722]],[[1235,716],[1300,680],[1390,660],[1460,675],[1485,705],[1440,725],[1340,728]]];
 flank(()=>{
  trace((m,l,b)=>{runs.forEach((q,i)=>open(q,!i)(m,l,b));for(const q of bare)curve(q.map(P),true)(m,l,b);},{fill:S});
 });
 flank(()=>{const k=s.flipped()?-1:1,d=.655,at=(a,b,t)=>(u,v)=>[d+k*(u+a),b+v+(u)*t];
  handwritten(s,'Happy',at(-.055,.955,.14),.062,.285,R,.0125);handwritten(s,'Holidays!',at(.020,.850,.14),.062,.440,R,.0125);
  trace(curve([[-.185,.870],[-.245,.845],[-.250,.815],[-.19,.800],[-.05,.812],[.10,.820],[.17,.806],[.155,.786],[.10,.790]].map(([u,y])=>[d+k*u,y])),{line:R,w:.0085});
 });
 // (the senders' line is on top, where the card shows it: across the foot of the wing)
 plan(()=>handwritten(s,'From Mattel 2009',(u,v)=>[3.70-v,-u],.085,1.00,R,.016));
}];
EMPLOYEE_ART['employee-1997-fat-fendered-40-white']=[t=>{
 // Read off two photographs of the carded car: a garland of poinsettias and holly under the windows with the two ends of a gold ribbon, more on the bonnet, the wish along the roof.
 const s=studio(t,{front:.520,wb:2.845,half:2.35,y:.62}),{flank,plan,trace,curve}=s,K='#33301a',R='#d42a24',L='#4cb043',O='#a5852c',Y='#f1c838';
 const at=(x,y)=>[.520+(1362-x)/340,(700-y)/340+.038];
 // one leaf: pointed, with a rib and a dark edge; turned by a
 const leaf=(x,y,a,l,w,c,e=K)=>{const p=(u,v)=>[x+u*l*Math.cos(a)-v*w*Math.sin(a),y+u*l*Math.sin(a)+v*w*Math.cos(a)];trace((m,l,b)=>{m(...p(0,0));b(...p(.25,.62),...p(.62,.58),...p(1,0));b(...p(.62,-.58),...p(.25,-.62),...p(0,0));},{fill:c,line:e,w:.0048});trace((m,l)=>{m(...p(.08,0));l(...p(.86,0));},{line:e,w:.0035});};
 const star=(x,y,r,n,c,turn=0,w=.34)=>{for(let i=0;i<n;i++)leaf(x,y,turn+i*2*Math.PI/n,r,r*w,Array.isArray(c)?c[i%c.length]:c);};
 const heart=(x,y,r)=>{for(let i=0;i<6;i++)s.disc(i%2?Y:'#8fbf3a',x+r*Math.cos(i*1.05),y+r*Math.sin(i*1.05),r*.42);};
 // a bunch: holly above and round it, red below
 const bunch=(x,y,r,big)=>{const [d,h]=at(x,y),j=x*.37%1;star(d,h,r*1.05,big?10:9,big?[R,O]:[L,O,L],.35+j,.26);for(const a of big?[.75,1.20,1.62,2.05,2.45]:[])leaf(d,h,a,r*(a>1.3&&a<1.9?1.20:1.02),r*.34,R);for(const a of [-1.05,-1.50,-1.95].concat(big?[-.55,-2.5]:[]))leaf(d,h,a-(j-.5)*.4,r*1.08,r*.36,R);
  star(d,h,r*.66,8,big?[O,L]:['#7ccb5a',L],.1+j,.34);if(big)for(const a of [-1.15,-1.57,-1.98])leaf(d,h,a,r*.86,r*.30,'#e2483a');heart(d,h,r*.085);};
 // an end of the ribbon: it narrows, turns and is cut to a swallow's tail
 const tail=q=>{const p=q.map(a=>at(...a)),path=(m,l)=>{m(...p[0]);for(const a of p.slice(1))l(...a);l(...p[0]);};trace(path,{fill:O,line:K,w:.007});trace((m,l)=>{m(...p[1]);l(...p[2]);l(...p[3]);},{line:'#e3c25a',w:.007});};
 flank(()=>{
tail([[696,436],[722,440],[708,472],[692,496],[668,500],[650,508],[632,533],[630,519],[610,523],[640,494],[668,490],[684,486],[694,462]]);tail([[980,446],[1002,466],[1010,500],[1022,516],[1056,521],[1034,531],[1022,549],[1006,538],[996,514],[992,480]]);
  for(const q of [[598,410,.140],[682,406,.130],[1108,398,.140],[1040,402,.130],[764,408,.155],[948,404,.165]])bunch(...q);bunch(858,402,.222,true);
 });
 plan(()=>{
  // the flower on the bonnet in gold and red, holly either side of it
  for(const k of [-1,1]){star(.72,k*.215,.115,8,[O,L],.2,.34);star(.47,k*.120,.085,7,[L,O],0,.34);star(.30,k*.060,.060,6,L,.3,.34);}
  star(.78,0,.215,10,[O,'#b9973a'],.1,.32);star(.78,0,.150,8,[R,'#e2483a'],.35,.36);heart(.78,0,.018);
  handwritten(s,'Happy Holidays ’97',(u,v)=>[2.30-u*1,1*(-.02+v)],.125,1.42,'#5f7a35',.021,'#c9a747',.004);
 });
}];
// Read off the car in its gold card: a gold band runs down from the roof to the sill, a flame with the name lies across it, the wish is on the panel behind.
EMPLOYEE_ART['employee-1999-00002']=[t=>{const s=studio(t,{front:.86,wb:2.794}),{flank,plan,trace,curve,fire,blend,cut,c}=s,W='#fff4dc',A='#cda24a',B='#ecd08a',R='#d3202a',K='#3a0812';
 const px=(x,y)=>[(636-x)/88+.86,(948-y)/88*1.11],run=(...q)=>q.map(([x,y])=>px(x,y));
 const band=(q,w)=>{const off=(k,o=0)=>q.map(([d,y])=>[d+k*w/2+o,y]),strip=(a,b,ink)=>t.fill(ink,...a,...b.reverse());strip(off(-1),off(1),A);strip(off(-.10),off(.62),B);strip(off(.30),off(.44),'#fbeec0');};
 flank(()=>{
  cut("HAPPY HOLIDAYS '99",3.43,1.505,.145,W,null,0,{slant:1,squash:.77});
  band([[3.02,1.86],[2.90,1.60],[2.70,1.24],[2.42,.82],[2.10,.40],[1.96,.20]],.150);
  // (the flame: its head to the front, tongues licking up behind)
  const body=run([572,886],[566,872],[545,866],[520,868],[500,872],[486,868],[474,860],[463,852],[467,864],[474,874],[466,876],[476,884],[490,892],[510,896],[530,899],[552,904],[566,899]);
  trace(curve(body,true),{line:K,w:.070});trace(curve(body,true),{line:W,w:.050});trace(curve(body,true),{fill:blend(1.60,0,2.80,0,R,[.62,R],'#f08a24')});
  c.save();cut('HOT WHEELS',2.120,.820,.170,'#ffd83a',K,.012,{slant:1,squash:.64});c.restore();
  for(const [text,y] of [['THE LAST',.650],['CAR OF THE',.570],['20TH CENTURY',.490]])cut(text,2.590,y,.054,W,null,0,{squash:.92});
 });
 plan(()=>{
  // ---- the ribbon goes on over the roof, tied in a bow ----
  const bar=(w,ink)=>t.fill(ink,[3.02-w,-.80],[3.02+w,-.80],[3.02+w,.80],[3.02-w,.80]);bar(.075,A);bar(.045,B);
  for(const k of [-1,1]){const m=q=>q.map(([d,x])=>[d,x*k]),loop=m([[3.02,.02],[2.88,.16],[2.84,.36],[2.96,.46],[3.10,.40],[3.10,.18]]),eye=m([[3.01,.13],[2.93,.22],[2.92,.34],[3.00,.38],[3.05,.32],[3.06,.20]]),end=m([[3.03,.02],[3.18,.12],[3.42,.30],[3.36,.16],[3.44,.10],[3.16,.03]]);
   trace(curve(end,true),{line:K,w:.022});trace(curve(end,true),{fill:A});trace(curve(loop,true),{line:K,w:.026});trace(curve(loop,true),{fill:blend(2.84,0,3.12,0,B,A)});trace(curve(eye,true),{fill:'#8a6420'});}
  t.disc(K,3.02,0,.085);t.disc('#f3dfa0',3.02,0,.070);
  // (the label that hangs from it)
  t.fill(K,[2.22,-.37],[2.66,-.37],[2.74,-.28],[2.74,.28],[2.66,.37],[2.22,.37]);t.fill(W,[2.24,-.35],[2.65,-.35],[2.72,-.27],[2.72,.27],[2.65,.35],[2.24,.35]);
  cut('HAPPY HOLIDAYS',2.58,0,.072,R,null,0,{turn:Math.PI/2,squash:.84});cut('FROM THE',2.46,0,.056,R,null,0,{turn:Math.PI/2});cut('HOT WHEELS GROUP',2.34,0,.060,R,null,0,{turn:Math.PI/2,squash:.80});
 });
}];

EMPLOYEE_CARS.push({"key":"employee-2002-88519","code":"EB2","name":"Beach Bomb Too 粉红后装冲浪板 · 2002 员工节日","short":"Beach Bomb Too Rear Loader 2002","make":"Volkswagen · Mattel Employee","year":1969,"tall":true,"engine":"3.0 L 水平对置六缸","layout":"后置后驱","gearbox":"5 速手动","drive":"RWD","gears":5,"shift":0.32,"estimated":true,"ps":230,"kw":169,"nm":270,"kg":1320,"zero100":7.9,"vmax":186,"rpm":{"torque":[4200,4200],"power":[6200,6200]},"dims":{"length":4.06,"width":1.68,"height":1.81,"wheelbase":2.4,"trackF":1.35,"trackR":1.35},"tyres":{"front":"225/53 R17","rear":"235/51 R17","rimF":17,"rimR":17},"est":{"lat":0.8,"brake":0.82,"down":0,"redline":6700,"front":0.42,"cda":1.55},"paint":"#b82872","trim":"#d1b187","wheel":"#d2d6da","sources":[["HW Price Guide · 2002 原装粉红员工实物侧面","https://hwpriceguide.com/item/2002-mattel-employee-holiday-beach-bomb-too/"],["HCN · 2002 88519 65mm 后装铸件","https://hwcollectorsnews.com/1969-beach-bomb-too-rear-65mm-2002/"],["HCN 原版铸件目录","https://catalog.hwcollectorsnews.com/Castings/Details/968e737f-d1e0-4f0e-8e15-6394abe32aeb"],["2002 同铸件原版实物前侧与开放天窗","https://hwrlc.com/beach-bomb-too-red/"],["2002 实体原版重新开模与月窗资料","https://orangetrackdiecast.com/2017/08/16/hotwheelscollectors-com-series-1-beach-bomb-too/"],["Wheel Wonderland · 2002 B6328 与 HCN 编号差异记录","https://www.wheelwonderland.com/it/hot-wheels-2002/beach-bomb-too-b6328/"],["South Texas Diecast · 员工节日款实物照片（2002 88519）","https://southtexasdiecast.com/hwguide/employeeholiday.html"],["South Texas Diecast · 同铸模后装版实物照片","https://southtexasdiecast.com/hwguide/beachbomb2.html"]],"id":7011,"sku":"88519","physicalSku":"88519","physicalEdition":"employee-2002-88519","employeeCode":"88519","employeeReleaseYear":2002,"series":"员工限定","collection":"MATTEL EMPLOYEE HOLIDAY / 2002 / 88519","physicalPlainPaint":true,"headline":"窄身后装冲浪巴士 · 两块原版冲浪板","dimensionNote":"HCN 以 88519 收录，与 Wheel Wonderland 员工款编号 B6328 存在目录差异；只计同一辆粉红 LE275 实体。车身按员工实物和同铸模 2002 年实物的照片全部重画：梯形轮口，凸起的车门线条，平顶上开着长方形大天窗，后窗敞开，两块平冲浪板从后窗伸出（右橙左黄，各有一片高尾鳍），车尾下方缺口露出发动机；车灯只有铸出的圆圈，没有上色；棕色内饰，红线五辐轮。没有可开的部件。游戏动力估算。","studioLength":4.436});
EMPLOYEE_PAINT["employee-2002-88519"]={"id":7011,"number":"88519","finishes":[{"name":"2002 原版员工粉红","ink":"#b82872","paint":"#b82872","coat":[0,0.15,0.11,0]},{"name":"2002 深紫（模拟）","ink":"#823779","paint":"#823779","coat":[0,0.15,0.14,0]},{"name":"2002 石墨（模拟）","ink":"#37363d","paint":"#37363d","coat":[0.08,0.19,0.18,0]}]};

EMPLOYEE_CARS.push({"key":"employee-2003-85788","code":"EB3","name":"Beach Bomb Too 红色四冲浪板 · 2003 员工节日","short":"Beach Bomb Too Holiday 2003","make":"Volkswagen · Mattel Employee","year":1969,"tall":true,"engine":"3.0 L 水平对置六缸","layout":"后置后驱","gearbox":"5 速手动","drive":"RWD","gears":5,"shift":0.32,"estimated":true,"ps":230,"kw":169,"nm":270,"kg":1320,"zero100":7.9,"vmax":186,"rpm":{"torque":[4200,4200],"power":[6200,6200]},"dims":{"length":4.06,"width":1.93,"height":1.81,"wheelbase":2.4,"trackF":1.4,"trackR":1.56},"tyres":{"front":"225/53 R17","rear":"235/51 R17","rimF":17,"rimR":17},"est":{"lat":0.8,"brake":0.82,"down":0,"redline":6700,"front":0.42,"cda":1.55},"paint":"#ae1929","trim":"#c4c6c8","wheel":"#d2d6da","sources":[["HW Price Guide · 2003 员工节日原版实体包装","https://hwpriceguide.com/item/2003-mattel-employee-holiday-beach-bomb-too/"],["HCN · 明确 85788 红色搭配四块绿板与独特节日字样","https://hwcollectorsnews.com/beach-bomb-too-side-65mm-2003/"],["Wheel Wonderland · 2003 85788 独立物理编号","https://www.wheelwonderland.com/it/hot-wheels-2003/beach-bomb-too-85788/"],["2003 同铸件绿色零售版实物照片，非员工红版","https://hwrlc.com/beach-bomb-too-3/"],["South Texas Diecast · 员工节日款实物照片（2003 85788）","https://southtexasdiecast.com/hwguide/employeeholiday.html"],["South Texas Diecast · 同铸模侧装版实物照片","https://southtexasdiecast.com/hwguide/beachbomb2.html"]],"id":7012,"sku":"85788","physicalSku":"85788","physicalEdition":"employee-2003-85788","employeeCode":"85788","employeeReleaseYear":2003,"series":"员工限定","collection":"MATTEL EMPLOYEE HOLIDAY / 2003 / 85788","headline":"侧装与后装四块冲浪板 · 35周年节日涂装","atlas":{"half":2.65,"y":0.65,"side":0.55,"tail":3.70},"dimensionNote":"2003 员工节日款 85788，车身按员工实物和同铸模绿色实物的照片全部重画：两侧各有一道放冲浪板的宽台，四块绿色冲浪板（两块斜靠车侧，两块从后窗伸出），平顶大天窗，车尾缺口露出发动机。红色金属漆，车侧卷曲字母 HAPPY HOLIDAYS、黄色 2003、雪花和绿色圣诞球，窗后两行黄色 35 周年文字，车尾写 Mattel Inc., Toy Makers；镀铬内饰，红线五辐轮。没有可开的部件，不是 2006/2007 RLC 的尾盖。车尾文字的位置为估计，游戏动力估算。","studioLength":4.307});
EMPLOYEE_PAINT["employee-2003-85788"]={"id":7012,"number":"85788","finishes":[{"name":"2003 原版员工节日涂装","ink":"#ae1929","paint":"#ae1929","coat":[0,0.15,0.11,0],"art":1},{"name":"2003 红净漆（模拟）","ink":"#ae1929","paint":"#ae1929","coat":[0,0.15,0.11,0]},{"name":"2003 石墨（模拟）","ink":"#37363d","paint":"#37363d","coat":[0.08,0.19,0.18,0]}]};
EMPLOYEE_ART['employee-2003-85788']=[t=>{
 // Read off the photograph of the carded car and two of its green sister: curly letters that grow towards the front, the year below, flakes, a glass ball at the tail, the line of the anniversary under the roof.
 const s=studio(t,{front:.800,wb:2.400,half:2.65,y:.65}),{flank,plan,rear,trace,curve,cut,line,disc}=s,W='#eceee9',K='#15100f',Y='#eebf1e',L='#63b534';
 const flake=(x,y,r,c=W)=>{for(let i=0;i<6;i++){const a=i*Math.PI/3+.52,p=(q,o)=>[x+r*(q*Math.cos(a)-o*Math.sin(a)),y+r*(q*Math.sin(a)+o*Math.cos(a))];line(c,r*.15,[x,y],p(1,0));for(const [q,l] of [[.42,.24],[.68,.20]])for(const k of [1,-1])line(c,r*.13,p(q,0),p(q+l,k*l));}};
 const CURL={H:[.94,[.10,1,.14,.5,.06,0],[.74,1,.70,.5,.80,0],[0,.44,.35,.57,.88,.50]],A:[.94,[.04,0,.26,.5,.42,1,.58,1,.70,.5,.88,0],[.10,.36,.45,.46,.82,.36],[.44,1,.22,1,.14,.84]],P:[.84,[.20,1,.22,.5,.14,0],[0,.90,.3,1.02,.70,.92,.74,.66,.46,.48,.22,.55]],Y:[.86,[.05,1,.12,.62,.40,.50,.66,.62,.74,1],[.74,1,.72,.3,.50,0,.18,.06,.16,.2]],O:[.86,[.42,1,.08,.72,.06,.3,.40,0,.76,.3,.74,.72,.42,1]],L:[.78,[.17,1,.20,.5,.14,.05,.45,0,.72,.08,.70,.24]],I:[.40,[.18,1,.22,.5,.16,0]],D:[.94,[.24,.95,.26,.5,.18,.02],[0,.94,.45,1.02,.84,.72,.82,.30,.50,.02,.14,.03],[.30,.72,.50,.76,.56,.58,.42,.50]],S:[.84,[.74,.84,.50,1,.16,.86,.22,.62,.62,.45,.76,.2,.50,-.04,.14,0,.06,.25,.26,.36,.40,.2]],
  2:[.90,[.06,.74,.25,1,.62,.95,.68,.66,.34,.28,.04,.02,.40,.10,.84,0]],0:[.84,[.42,1,.08,.72,.06,.3,.40,0,.76,.3,.74,.72,.42,1]],3:[.80,[.08,.90,.42,1,.70,.80,.38,.56,.74,.36,.60,.02,.10,.06]],' ':[.40]};
 // put(u, v): u along the line from its first letter to its last, v from the foot of the letters to their head
 const curly=(text,put,ink,w,edge)=>{const n=[...text].reduce((a,c)=>a+CURL[c][0],0),q=[];let o=0;for(const h of text){const [adv,...l]=CURL[h];for(const k of l){const p=[];for(let i=0;i<k.length;i+=2)p.push(put((o+k[i])/n,k[i+1]));q.push(p);}o+=adv;}for(const [c,e] of [[K,w+edge*2],[ink,w]])for(const p of q)trace(curve(p),{line:c,w:e});};
 flank(()=>{
  const r=s.flipped(),top=d=>1.118-.030*unitOf((d-3.0)/.8),low=d=>d<2.70?mixOf(.500,.740,unitOf((d-1.62)/1.08)):mixOf(.740,.872,unitOf((d-2.70)/.36)),a=1.560,b=3.800;
  const at=(u,v)=>{const d=r?b-(b-a)*u:a+(b-a)*u;return [d,low(d)+(top(d)-low(d))*v];};curly('HAPPY HOLIDAYS',at,W,.036,.010);
  const c=2.245,g=.37;curly('2003',(u,v)=>[c+(r?1:-1)*g*(1-2*u),.415+.215*v+.04*(r?u:1-u)*0],Y,.030,.007);
  flake(2.830,1.500,.066);flake(2.610,1.440,.098);flake(.840,1.045,.125);flake(.300,.960,.090);flake(1.215,.905,.058);flake(1.690,.430,.045);
  cut('35 Years of Smiles',1.915,1.500,.082,Y,null,0,{font:'700',face:SERIF,squash:.92});cut('From Hot Wheels!',1.865,1.375,.082,Y,null,0,{font:'700',face:SERIF,squash:.92});
  // the ball: a loop, a cap, a drop with its light
  const x=3.855;disc(K,x,.905,.040);disc('#c9cdca',x,.905,.030);disc(K,x,.905,.015);s.fill('#c9cdca',[x-.040,.855],[x+.040,.855],[x+.034,.885],[x-.034,.885]);
  const drop=[[x,.560],[x-.085,.685],[x-.098,.765],[x-.060,.845],[x,.865],[x+.060,.845],[x+.098,.765],[x+.085,.685]];trace(curve(drop,true),{line:K,w:.018});trace(curve(drop,true),{fill:L});trace(curve([[x-.055,.710],[x-.066,.765],[x-.045,.815]]),{line:'#d4f0b4',w:.014});
 });
 plan(()=>{for(const [d,x,r] of [[2.72,-.30,.085],[2.86,.24,.110],[3.10,-.05,.075],[3.26,-.36,.090],[3.36,.30,.070],[.95,.34,.080],[1.18,-.30,.100],[1.36,.10,.065]])flake(d,x,r);});
 rear(()=>{cut('Mattel Inc.,',0,1.105,.092,W,K,.006,{font:'700',face:SERIF});cut('Toy Makers',0,.975,.092,Y,K,.006,{font:'700',face:SERIF});for(const k of [-1,1])flake(k*.420,1.045,.070);});
}];

EMPLOYEE_CARS.push({"key":"employee-2001-54509","id":7013,"code":"EE1","name":"Elwoody 红金圣诞 · 2001 员工节日","short":"Elwoody 2001 Christmas Car","make":"Buick · Mattel Employee","year":1950,"series":"员工限定","physicalSku":"54509","estimated":true,"engine":"V8（模拟动力）","layout":"前置后驱","gearbox":"4 速模拟变速箱","drive":"RWD","gears":4,"shift":0.26,"ps":260,"kw":191,"nm":420,"kg":1650,"zero100":8.3,"vmax":190,"rpm":{"torque":[3600,3600],"power":[5100,5100]},"ratios":{"gears":[2.6658,1.7137,1.2377,0.9521],"final":3.55},"dims":{"length":5.45,"width":2,"height":1.55,"wheelbase":3.086,"trackF":1.58,"trackR":1.56},"tyres":{"front":"205/70 R15","rear":"205/70 R15","rimF":15,"rimR":15},"est":{"lat":0.9,"brake":0.9,"down":0,"downAt":250,"redline":5600,"front":0.52},"paint":"#b52032","trim":"#f4eee0","wheel":"#b69b50","sources":[["HW Price Guide · 2001 原版金罩、红金涂装与开启机盖实体包装","https://hwpriceguide.com/item/2001-mattel-employee-holiday-elwoody/"],["HCN · 单独 2001 Christmas Car 红、金机盖车顶尾门、文字与白内饰","https://hwcollectorsnews.com/50s-buick-woody-80mm-1997/"],["Retrodex · 2001 员工红金白和 2002 橙白独立发行记录","https://retronig.com/en/retrodex/model-araclar/hot-wheels/model/50s-buick-woody-2cd748bbf1"],["同铸件实物前后侧、车顶与真实可开启机盖物理结构","https://my1bloggyexp.blogspot.com/2014/11/1950-buick-roadmaster-estate-wagon.html?showComment=1415795393668"]],"sku":"54509","physicalEdition":"employee-2001-54509","employeeCode":"2001 CHRISTMAS CAR","employeeReleaseYear":2001,"collection":"MATTEL EMPLOYEE HOLIDAY / 2001 / ELWOODY","headline":"Larry Wood 经典低趴车身 · 镀金机盖、车顶与尾门","atlas":{"half":3.25,"y":0.8,"side":0.6,"tail":5.47},"open":{"name":["掀开金色机盖","合上机盖"],"view":1,"angle":0.81,"shot":{"a":1.18,"R":8.2,"h":3.55,"y":0.75,"z":-1.2}},"dimensionNote":"实体包装图可见独立镀金开启机盖、金色车顶、金色尾门及金轮，红色金属车身、白银弧形侧板、2001 与绿色 Hot Wheels 侧标及员工团队金色丝带；原版开模低姿态、尾鳍与四颗独立子弹尾灯。仅员工红金白实体，不重复普通 2002 橙白 54509；动力与尺寸为游戏估算。"});
EMPLOYEE_PAINT["employee-2001-54509"]={"id":7013,"number":"54509 · 2001 HOLIDAY","finishes":[{"name":"2001 原版员工红金白","ink":"#b52032","paint":"#b52032","coat":[0.02,0.16,0.13,0],"art":1},{"name":"2001 红净漆（模拟）","ink":"#b52032","paint":"#b52032","coat":[0.02,0.16,0.13,0]},{"name":"2001 石墨（模拟）","ink":"#37363d","paint":"#37363d","coat":[0.08,0.19,0.18,0]}]};
EMPLOYEE_ART['employee-2001-54509']=[a=>{
 const z=d=>d-2.443,W='#f0f2e8',S='#c3c8c4',G='#bda85f',L='#e6d394',D='#313226',V='#216f39',K='#133e27',q=l=>l.map(([d,y])=>[z(d),y]);
 a.both(()=>{
  // Silver flank under the sweep, a gold band that follows it from the nose, drops ahead of the rear wheel and runs level to the
  // tail; period green Hot Wheels flame and 2001 lettering match the red/gold package.
  a.fill(S,...q([[.42,.770],[.80,.758],[1.40,.732],[2.00,.698],[2.50,.655],[2.85,.600],[3.10,.535],[3.30,.450],[3.44,.355],[3.53,.270],[3.57,.200],[3.57,.05],[.30,.05],[.30,.770]]));
  const up=[[.16,.905],[.80,.900],[1.40,.876],[2.00,.842],[2.50,.800],[2.90,.742],[3.20,.660],[3.46,.560],[3.62,.500]],low=[[3.74,.400],[3.52,.440],[3.32,.530],[3.10,.612],[2.85,.672],[2.50,.722],[2.00,.768],[1.40,.802],[.80,.828],[.16,.836]];
  const band=q([...up,...low]);a.fill(G,...band);a.line(L,.012,...band,band[0]);
  const foot=q([[3.62,.500],[5.22,.470],[5.24,.340],[3.74,.368]]);a.fill(G,...foot);a.line(L,.012,...foot,foot[0]);
  a.word('DESIGN GRAPHICS, PACKAGING, ENGINEERING, MARKETING, LEGAL',z(1.51),.838,.044,D,{squash:.77,turn:a.flipped()?-.045:.045});
  a.word('VODC · FROM THE HOT WHEELS TEAM',z(4.48),.420,.058,D,{squash:.75});
  a.word('2001',z(4.42),.640,.20,D,{slant:1,squash:1.12});
  // Thin white letterform on the green elongated Hot Wheels flame.
  const x=z(2.27),y=.420;
  a.fill(V,[x-.76,y+.045],[x-.41,y+.085],[x-.65,y+.12],[x-.18,y+.14],[x+.40,y+.13],[x+.58,y+.07],[x+.64,y-.025],[x+.33,y-.10],[x-.10,y-.10],[x-.58,y-.04]);
  a.line(K,.007,[x-.18,y+.14],[x+.40,y+.13],[x+.58,y+.07],[x+.64,y-.025],[x+.33,y-.10],[x-.10,y-.10]);
  a.word('HOT WHEELS',x+.055,y,.145,W,{slant:1,squash:.90});
 });
 a.top(()=>{
   a.word('HAPPY HOLIDAYS',z(3.10),0,.17,D,{turn:Math.PI/2,squash:.82});
 });
}];
EMPLOYEE_CARS.push({id:7014,key:'employee-1994-viper-dark-chrome',code:'EV9',name:'Dodge Viper RT/10 深色镀铬 · 1994 员工节日',short:'Viper RT/10 1994 Holiday',make:'Dodge · Mattel Employee',year:1992,physicalSku:null,sku:null,physicalEdition:'employee-1994-viper-dark-chrome-gold-pc6',employeeCode:'1994 DARK CHROME GOLD PC6',employeeReleaseYear:1994,series:'员工限定',collection:'MATTEL EMPLOYEE HOLIDAY / 1994 / VIPER RT/10',engine:'8.0 L V10',layout:'前置后驱',drive:'RWD',gearbox:'6 速手动',gears:6,shift:.28,ps:400,kw:294,nm:630,kg:1510,zero100:4.6,vmax:266,rpm:{torque:[3600,3600],power:[4600,4600]},dims:{length:4.448,width:1.924,height:1.12,wheelbase:2.444,trackF:1.514,trackR:1.53},tyres:{front:'275/40 R17',rear:'335/35 R17',rimF:17,rimR:17},est:{lat:.89,brake:.86,down:0,redline:6000,front:.51,cda:.72},studioHeight:1.036,paint:'#62585d',trim:'#c4a16c',wheel:'#c5a13c',estimated:true,atlas:{half:2.75,y:.88,side:.5,tail:4.45},sources:[['HW Price Guide · 1994 原版实物包装和金色节日机盖字样','https://hwpriceguide.com/item/1994-mattel-employee-holiday-dodge-viper-rt10/'],['Warm Wheels · 1994 员工深铬金六辐实体拆卡照片','https://warmwheels.com/hw/dodge-viper-rt-10/1994-pc6'],['Wheel Vault · 原版 Gold PC6 与金色 Seasons Greetings 94 的版本独立记录','https://wheelvault.app/casting/dodge-viper-rt-10'],['Wheel Wonderland · 1994 Employee Holiday Release 深色镀铬','https://www.wheelwonderland.com/fr/hot-wheels-1994/dodge-viper-rt-10/']],dimensionNote:'原版 1994 深色镜面镀铬、金色六辐 PC6、棕米色开放座舱和透明整体风挡，铸造固定防滚框与原版金色 Seasons Greetings ’94。编号未可靠核实，不编造 SKU 或活动机构。按实际拆卡实体图复刻前灯、车身肩线与侧排气，发动机参数为真实车型接近值。'});
EMPLOYEE_PAINT['employee-1994-viper-dark-chrome']={id:7014,number:'1994 HOLIDAY',finishes:[{name:'1994 深铬原版员工节日',ink:'#62585d',paint:'#62585d',coat:[0,.04,.10,0],art:1},{name:'1994 深铬净面（模拟）',ink:'#62585d',paint:'#62585d',coat:[0,.04,.10,0]},{name:'1994 银铬（模拟）',ink:'#a7a4a2',paint:'#a7a4a2',coat:[0,.04,.11,0]}]};
EMPLOYEE_ART['employee-1994-viper-dark-chrome']=[a=>{
 const z=d=>d-2.102,Y='#cbb359';
 a.top(()=>{
   const gold=(txt,d,h)=>{const c=a.c;c.save();c.translate(a.X(z(d)),a.Y(0));c.rotate(Math.PI/2);c.font='italic 700 '+h*a.metre*1.4+'px Georgia, Times New Roman, serif';c.fillStyle=Y;c.textAlign='center';c.textBaseline='middle';c.fillText(txt,0,0);c.restore();};
   gold('Seasons',1.12,.146);gold('Greetings',.94,.146);gold("'94",.76,.132);
 });
}];

EMPLOYEE_CARS.push({"id":7015,"key":"employee-2004-h6498","code":"EP4","physicalSku":"H6498","sku":"H6498","employeeCode":"H6498","employeeReleaseYear":2004,"series":"员工限定","name":"Passion Too 雪花红绿 · 2004 员工节日","short":"Passion Too Holiday 2004","make":"Mercury · Mattel Employee","year":1949,"engine":"复古 Mercury V8 改装（模拟估算）","layout":"前置后驱","drive":"RWD","gearbox":"4 速手动","gears":4,"shift":0.35,"ps":250,"kw":184,"nm":410,"kg":1560,"zero100":8.1,"vmax":195,"rpm":{"torque":[2800,3200],"power":[4200,4800]},"dims":{"length":5.05,"width":1.915,"height":1.345,"wheelbase":2.92,"trackF":1.5,"trackR":1.44},"tyres":{"front":"205/66 R16","rear":"205/66 R16","rimF":16,"rimR":16},"est":{"lat":0.76,"brake":0.8,"down":0,"redline":5300,"front":0.55},"paint":"#a31e32","trim":"#eeeadd","wheel":"#c7c8c5","estimated":true,"sources":[["HW Price Guide · 2004 原版白顶红绿雪花员工实物包装","https://hwpriceguide.com/item/2004-mattel-employee-holiday-passion-too/"],["We-R-Toys · 原版编号 141 / 275 实体多角度照片","https://wertoys.com/hot-wheels-2004-employee-holiday-car-passion-too-141-of-275-mint/"],["Wheel Wonderland · 2004 H6498 独立实体编号","https://www.wheelwonderland.com/it/hot-wheels-2004/49-merc-h6498/"],["South Texas Diecast · Passion Too 原型铸件目录","https://www.southtexasdiecast.com/hwguide/49merc.html"]],"dimensionNote":"原版 H6498 员工礼品，275 辆编号；白色软篷、红色 Spectraflame 金属漆，前部是向后散开的乳白雪花，前轮后伸出三条绿色长舌和黑色阴影，后翼 Happy Holidays 2004，红线五辐轮。按两台实物（其中一台编号 141/275）的照片重画，车身是 Purple Passion 同款铸模改软篷，不重复 1992 Purple Passion；没有证据的可动件不添加。动力为游戏估算。","physicalEdition":"employee-2004-h6498","collection":"MATTEL EMPLOYEE HOLIDAY / 2004 / H6498","headline":"白色篷顶 · 红绿金属漆节日雪花 · 原版红线轮","atlas":{"half":2.6,"y":0.84,"side":0.62,"tail":4.72}});
EMPLOYEE_PAINT["employee-2004-h6498"]={"id":7015,"number":"H6498","finishes":[{"name":"2004 原版红绿雪花","ink":"#a31e32","paint":"#a31e32","coat":[0,0.15,0.115,0],"art":1},{"name":"2004 红净漆（模拟）","ink":"#a31e32","paint":"#a31e32","coat":[0,0.15,0.115,0]},{"name":"2004 石墨（模拟）","ink":"#37363d","paint":"#37363d","coat":[0.08,0.19,0.18,0]}]};
// Read off the side of car 141: px(x, y) turns a point of that picture into a distance from the nose and a height.
EMPLOYEE_ART['employee-2004-h6498']=[t=>{const s=studio(t,{front:.56,wb:2.92}),{flank,plan,trace,curve,blend,line,disc,c,X,Y,M}=s;
 const W='#f6f2df',K='#0e0807',G='#58a82c',Y1='#f5ea8c',px=(x,y)=>[(1305-x)/323.6+.56,(540-y)*.00290],run=(...q)=>{const r=q.map(([x,y])=>px(x,y));return (m,l)=>{m(...r[0]);for(const p of r.slice(1))l(...p);};};
 // (a flake: six arms with two barbs each, its middle open)
 const flake=(x,y,r,turn=0,col=W)=>{for(let k=0;k<6;k++){const q=k*Math.PI/3+turn,u=Math.cos(q),v=Math.sin(q),P=(a,b)=>[x+(a*u-b*v)*r,y+(a*v+b*u)*r];line(col,r*.17,P(.12,0),P(1,0));if(r>.022)for(const b of [-1,1]){line(col,r*.14,P(.48,0),P(.80,b*.27));if(r>.05)line(col,r*.12,P(.22,0),P(.44,b*.20));}}};
 let seed=6498;const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 // The frost on the nose: nearly solid in front, then flakes that thin out to the rear.
 const frost=(d0,d1,spot,n)=>{for(let i=0;i<n;i++){const u=rnd()**1.7,d=d0+(d1-d0)*u,[x,y]=spot(d);flake(x,y,.012+.030*rnd()*(1-.35*u)+(u>.7?.010:0),rnd()*1.05);}};
 const serif=(text,x,y,h,wide,o={})=>{c.save();c.translate(X(x),Y(y));c.scale(t.flipped()?-1:1,t.scaleY());c.rotate(t.flipped()?-.130:.130);c.scale(wide,1);c.font='700 '+h*M*1.42+'px Georgia, "Times New Roman", serif';c.textAlign='center';c.textBaseline='middle';
  // (the letters grow towards the tail)
  const n=text.length,size=i=>1.17-.34*(t.flipped()?i/(n-1):1-i/(n-1));let w=0;const ws=[...text].map((ch,i)=>{const k=size(i),v=c.measureText(ch).width*k;w+=v;return [ch,k,v];});let q=-w/2;
  for(const pass of [0,1]){q=-w/2;for(const [ch,k,v] of ws){c.save();c.translate(q+v/2,0);c.scale(k,k);if(pass){c.fillStyle=Y1;c.fillText(ch,0,0);}else{c.strokeStyle=K;c.lineWidth=.030*M;c.lineJoin='round';c.strokeText(ch,0,0);}c.restore();q+=v;}}c.restore();};
 flank(()=>{
  const dark=blend(1.02,0,2.95,0,K,[.55,K],'rgba(14,8,7,0)');
  trace(run([800,292],[1050,290],[1120,300],[1176,336],[1120,348],[1000,346],[800,358],[560,374],[620,345],[700,312]),{fill:dark});
  trace(run([640,374],[1060,372],[1125,384],[1150,408],[1120,416],[1000,414],[760,426],[560,436],[500,436]),{fill:dark});
  trace(run([820,300],[940,290],[1010,280],[1110,262],[1210,250],[1420,244],[1420,345],[1330,335],[1262,345],[1216,400],[1202,480],[1140,480],[1108,464],[1040,452],[650,449],[190,445],[190,440],[650,433],[900,418],[1060,416],[1128,412],[1146,404],[1120,384],[1060,371],[900,370],[560,372],[600,365],[900,349],[1060,344],[1172,336],[1152,317],[1110,304],[1050,300]),{fill:G});
  const snow=blend(-.02,0,.62,0,W,[.50,W],'rgba(246,242,223,0)');trace((m,l)=>{m(-.2,0);l(.8,0);l(.8,1.1);l(-.2,1.1);},{fill:snow});
  frost(.30,1.25,d=>[d,.30+rnd()*(.68-.20*(d-.3))],210);
  for(const [x,y,r] of [[687,275,.098],[790,290,.112],[948,292,.118],[1088,308,.100],[862,362,.088],[1015,248,.044],[1017,350,.042],[1053,376,.054],[730,435,.080],[898,436,.072],[965,432,.038],[813,474,.048],[1093,450,.076],[1143,457,.066],[1187,432,.070],[425,427,.042],[1110,236,.054],[1127,275,.060],[1160,375,.080],[1125,346,.050]])flake(...px(x,y),r,x*.37%1);
  serif('HAPPY HOLIDAYS',...px(383,333),.300,.445);
  s.cut('2004',...px(568,412),.130,Y1,K,.020,{squash:1.12});
 });
 plan(()=>{
  const snow=blend(.30,0,.92,0,W,[.35,W],'rgba(246,242,223,0)');trace((m,l)=>{m(-.2,-1);l(1,-1);l(1,1);l(-.2,1);},{fill:snow});
  frost(.45,1.42,d=>[d,(rnd()-.5)*1.84],330);
  for(const [d,x,r] of [[1.08,.46,.060],[1.20,-.38,.066],[1.34,.20,.056],[1.30,-.62,.050],[1.02,-.12,.062],[1.38,.62,.046]])flake(d,x,r,d);
 });
}];
