// Individually sectioned 1969 Hot Wheels Grand Prix open-wheel HK castings.
// Original factory plastic chrome engines/axles and blue windscreens, not a
// full-size modern F1 shell. Reference: each original physical SKU's own
// photos, including the period applied water-slide racing numbers.
import{tailor,shell}from'./road100-tailor.js?v=2';
import{five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';import{parts26}from'./road26f.js?v=4';import{clubTools}from'./roadclub.js?v=5';import{lin,STRIDE}from'./mesh.js?v=5';
const zinc=lin('#bfc5c6'),chrome=lin('#e0e1de'),black=lin('#182020'),blue=lin('#4b92b8'),ivory=lin('#e9e7d9'),paper=lin('#f3ece3'),red=lin('#a62528');
const L='vintage-6262-hk-rose',E='vintage-6263-hk-aqua',B='vintage-6264-hk-green',S='vintage-6265-hk-green';
const profiles={
 [L]:{front:.79,wb:2.43,len:3.86,top:.86,cut:[1.39,2.64],cx:0,half:.267,bot:.37,seat:'#222826',
 // Lotus type 56: nose drops from steep triangular scoop to pointed wedge;
 // turbine body has tall planar, near-rectangular rear body with square tail.
 rows:[[0,.283,.292,.132],[.055,.298,.307,.195],[.17,.331,.336,.231],[.32,.366,.37,.255],[.52,.424,.416,.278],[.67,.474,.459,.302],[.79,.516,.493,.331],[1.04,.61,.56,.39],[1.23,.66,.62,.44],[1.39,.67,.65,.465],[1.66,.65,.64,.48],[1.95,.65,.64,.49],[2.22,.67,.66,.49],[2.49,.70,.68,.49],[2.64,.71,.69,.49],[2.85,.70,.69,.49],[3.08,.70,.69,.49],[3.22,.70,.69,.49],[3.66,.68,.68,.49],[3.86,.68,.68,.475]]},
 [E]:{front:.65,wb:2.51,len:3.67,top:.90,cut:[1.29,2.42],cx:0,half:.237,bot:.34,seat:'#e6dfc9',
 // Eagle: rounded flat eagle beak, long narrow fuselage and separate shiny
 // engine between the rear wheels, swept back pipes with transverse brace.
 rows:[[0,.281,.305,.084],[.05,.313,.344,.178],[.115,.364,.383,.258],[.22,.425,.407,.324],[.335,.448,.422,.348],[.445,.463,.437,.341],[.52,.47,.443,.337],[.65,.483,.457,.32],[.85,.505,.477,.31],[1.07,.555,.51,.34],[1.29,.606,.55,.37],[1.48,.629,.58,.392],[1.70,.64,.60,.398],[1.96,.65,.62,.406],[2.20,.64,.61,.412],[2.42,.633,.599,.408],[2.58,.597,.57,.402],[2.75,.54,.51,.39],[2.96,.513,.49,.36],[3.16,.485,.45,.31],[3.38,.43,.41,.23],[3.57,.38,.37,.17],[3.67,.35,.335,.12]]},
 [B]:{front:.63,wb:2.54,len:3.60,top:.965,cut:[1.31,2.43],cx:0,half:.25,bot:.34,seat:'#1d2420',
 // Repco: tall round cigar flanks, bulbous nose, cockpit at middle, abrupt
 // narrowing behind headrest for the tall vertical injection stack array.
 rows:[[0,.363,.35,.185],[.04,.428,.394,.254],[.11,.489,.441,.314],[.21,.534,.473,.36],[.34,.561,.494,.388],[.50,.581,.517,.40],[.63,.59,.528,.407],[.86,.62,.558,.437],[1.10,.655,.59,.449],[1.31,.682,.605,.46],[1.54,.674,.626,.465],[1.80,.672,.632,.47],[2.04,.672,.631,.471],[2.27,.674,.628,.462],[2.43,.685,.620,.445],[2.61,.64,.58,.418],[2.79,.54,.51,.36],[2.97,.48,.46,.32],[3.17,.45,.42,.28],[3.42,.38,.36,.20],[3.60,.31,.30,.14]]},
 [S]:{front:.77,wb:2.48,len:3.89,top:.88,cut:[1.39,2.66],cx:-.235,half:.448,bot:.36,seat:'#1b2321',
 // Shelby's left cockpit and right turbine pod occupy a very broad,
 // narrow-nose asymmetric casting. Separate painted pod covers its half
 // of the cut-out, leaving the actual offset cockpit open.
 rows:[[0,.266,.275,.144],[.073,.292,.296,.193],[.16,.315,.315,.236],[.28,.347,.339,.267],[.46,.401,.378,.315],[.64,.461,.422,.365],[.77,.515,.46,.411],[.97,.604,.528,.48],[1.17,.65,.56,.54],[1.39,.684,.59,.595],[1.61,.72,.61,.624],[1.89,.737,.635,.638],[2.15,.75,.65,.64],[2.38,.755,.668,.645],[2.66,.761,.689,.64],[2.88,.764,.70,.62],[3.07,.75,.699,.60],[3.25,.733,.674,.56],[3.49,.698,.63,.51],[3.70,.65,.59,.43],[3.89,.62,.56,.38]]}
};
// The shell cross-sections above are independent. Shared tooling is only the
// original redline hubs, zinc linkage and a one-seat blue windshield system.
function shape(k,p){const [a,b]=p.cut,wing=k===S;const width=d=>{let i=p.rows.findIndex(r=>r[0]>=d);if(i<1)return p.rows[Math.max(0,i)][3];const x=p.rows[i-1],y=p.rows[i];return mix(x[3],y[3],unit((d-x[0])/(y[0]-x[0])));};
 return {...shell,eliteCompactLOD:true,central:k!==S,front:p.front,length:p.len,sill:.218,well:.107,shoulder:[.036,.033],sidewall:[.011,.017],arches:[[.013,-.27,0,1],[.013,-.35,0,1]],clearance:.016,fairing:k===L?.025:.058,crisp:k===L?.023:.035,body:p.rows,columns:13,eye:.255,
 nose:[[.218,.026],[.27,.008],[.32,.005]],tail:[[.218,.035],[.29,.014],[.43,.008],[.55,.005]],sweep:[.07,.04],
 roof:[[a,.64],[a+.13,p.top],[b-.07,p.top],[b,.64]],
 cabin:{a,b:a+.13,c:b-.12,d:b,base:wing?.47:.31,roof:.23,door:b-.12,quarter:b-.06,solo:true,open:{foot:[a,p.half],top:[a+.14,p.half,p.top],bow:.07,bare:true,opaqueCowl:true},crown:.016,round:.035},seat:a+.76,trimming:[p.seat,p.seat],
 lid:{start:a,end:b,half:d=>Math.min(Math.max(.025,width(d)-.058),p.half-(wing?.08:.045)*bump(d-a,.17)-.035*bump(d-b,.15)),open:p.bot,c:p.seat,m:[.57,.03,.23]},
 bonnet(d,x,{yc,yh,f,t}){if(k===E)return mix(yc,yh,f*f)+(.032*bump(x,.089)*bump(d-.203,.32)+.025*bump(x-.24,.072)*bump(d-.40,.32))*(1-t);
  let n=k===L?bump(d-.96,.53)*(.041*bump(x-(.094+.093*d),.059)-.025*bump(x,.15)):k===S?bump(d-.91,.72)*(.045*bump(x,.048)-.017*bump(x-.09,.051)+.036*bump(x-.235,.092)):0;return mix(yc,yh,k===L?f**6:f*f)+n*(1-t);},
 sideWidth(d,y,{w,t}){if(k===B)return w-.012-.06*t*t-.028*bump(d-2.78,.32)*bump(y-.49,.25);return w-.012-.015*t*t;},hem:(d,o)=>Math.max(.218,o),floor:()=>.22
 };
}
const wheel={...five,count:5,width:.022,lip:.026,dish:.026,bright:true,polished:true,hub:true,cap:'#d9dbdc',tone:'#d3d6d6',taper:[1.18,.78,.86,1.22],holes:undefined};
function fittings(k,p,t){const{ctx,g,G,dz,hi,close,hero,far,twin,grid,range,pick,rod,box,drum,line,paint,PAINT,bonnet,side,satin}=t,{CHROME,METAL,GLASS}=t.kit;
 const [a,b]=p.cut,LEN=p.len,F=p.front,Z=F+p.wb,cx=p.cx,half=k===S?.213:p.half-.012,seatColor=lin(p.seat),hide=t.C(.56,.035,.28);
 // Original exposed axle pins and short polished hubs (the physical toy
 // has simple axles, not modern Formula One wings or elaborate suspension).
 for(const [d,r,x] of [[F,G.rF,G.trackF/2-G.wF/2],[Z,G.rR,G.trackR/2-G.wR/2]]){
  rod([[-x-.022,r,d],[x+.022,r,d]],.037,zinc,METAL,hi?10:6);
  twin(()=>{drum([x-.035,r,d],'x',[[.041,-.055],[.070,-.025],[.070,.028],[.035,.044]],chrome,CHROME,hi?16:8);});
 }
 if(hi)twin(()=>{rod([[.12,G.rF+.035,F-.11],[G.trackF/2-G.wF/2-.03,G.rF,F]],.014,zinc,METAL,8);rod([[.14,G.rF-.052,F+.095],[G.trackF/2-G.wF/2-.035,G.rF,F]],.013,zinc,METAL,8);if(k===E||k===B){rod([[.14,.31,Z-.44],[G.trackR/2-G.wR/2-.02,G.rR,Z]],.016,zinc,METAL,8);}});
 g.loft(p.rows.map(([d,,,w])=>({z:dz(mix(.06,LEN-.055,d/LEN)),w:w*.86,bot:.215,top:.247,e:4})),{seg:hi?16:8,sub:1,c:zinc,m:METAL});
 // Cabin floor and single-piece molded seat, actually visible within opening.
 g.loft([[a+.12,.12,p.bot+.015,p.bot+.08],[a+.30,half*.79,p.bot+.015,p.bot+.10],[b-.38,half*.82,p.bot+.015,p.bot+.11],[b-.23,half*.77,p.bot+.045,p.bot+.16]].map(([d,w,bot,top])=>({x:cx,z:dz(d),w,bot,top,e:3.3})),{seg:pick(17,13,7,5),sub:1,c:seatColor,m:hide});
 const back=(u,v,l=0)=>{const x=cx+mix(-half*.82,half*.82,v);return[x,mix(p.bot+.08,p.bot+.34-.045*Math.abs(2*v-1)**3,u),dz(b-.21+.10*u-.04*(2*v-1)**2+l)];};
 grid(g,range(pick(12,8,5,3),u=>range(pick(13,9,6,4),v=>back(u,v))),seatColor,hide,true);
 grid(g,range(pick(12,8,5,3),u=>range(pick(13,9,6,4),v=>back(u,v,.027))),seatColor,hide,false);
 for(const u of[0,1])grid(g,range(9,v=>[back(u,v),back(u,v,.027)]),seatColor,hide,u>0);
 if(hi)for(let j=0;j<7;j++){const v=(j+.5)/7;g.tube(range(9,u=>back(.08+.84*u,v,-.005)),.004,.004,{sides:4,c:seatColor.map(n=>n*.73),m:hide});}
 // Actual curved blue polycarbonate front U-shaped glazing with short swept sides.
 // It is separate from the painted shell and no generic passenger cabin is kept.
 const W=half*.99,Y=(k===B?.67:k===E?.63:k===L?.68:.70),H=p.top-.022;
 const wind=(u,v)=>{let q=mix(-1,1,v),d=mix(a+.025,a+.21,u)+.21*q*q+.066*u*Math.abs(q);return[cx+q*W*(1-.06*u),mix(Y,H+.008*(1-q*q)-.07*Math.abs(q)**4,u),dz(d)];};
 grid(g,range(pick(10,7,4,3),u=>range(pick(24,16,10,7),v=>wind(u,v))),blue,GLASS,false);
 for(const s of[-1,1]){
  const p0=wind(0,s<0?0:1),p1=wind(1,s<0?0:1);
  // The top rail starts further aft than the sill. Both must meet the wrap exactly.
  const sweep=range(pick(20,14,8,5),u=>{
   const end=dz(a+(k===E?.875:k===S?.91:.81)),x=cx+s*W*(1+.035*Math.sin(Math.PI*u));
   return [[mix(p0[0],x,u),mix(p0[1],k===S?.691:k===B?.646:k===E?.623:.654,u),mix(p0[2],end,u)],
    [mix(p1[0],x,u),mix(p1[1],k===S?.706:k===B?.653:k===E?.632:.659,u*u),mix(p1[2],end,u)]];
  });
  grid(g,sweep,blue,GLASS,s>0);
  if(hi)g.tube(sweep.map(row=>row[0]),.006,.006,{sides:5,c:paint,m:PAINT});
 }
 if(hi)g.tube(range(18,v=>wind(0,v)),.006,.006,{sides:4,c:paint,m:PAINT});
 // Tiny steering wheel and its real pivot. No animation on the collectible
 // body itself: the four race cars have no factory opening feature.
 if(hi){const d=a+.31,y=p.bot+.265;rod([[cx,p.bot+.10,d-.13],[cx,y,d]],.013,black,satin,7);const i0=g.n,r=.11,sw=(q,k)=>[cx+k*Math.cos(q),y+k*.88*Math.sin(q),dz(d-k*.46*Math.sin(q))];g.tube(range(20,u=>sw(u*2*Math.PI,r)),.010,.010,{sides:6,c:black,m:hide});for(let i=0;i<3;i++)g.tube([sw(i*Math.PI*2/3,.016),sw(i*Math.PI*2/3,r*.90)],.008,.008,{sides:5,c:zinc,m:METAL});if(close)for(let i=i0;i<g.n;i++){const o=i*STRIDE;g.v[o+13]=cx;g.v[o+14]=y;g.v[o+15]=dz(d);g.v[o+16]=3;}}
 // Period molded details distinguish the turbine and piston engine shells.
 if(k===L||k===S){
  if(k===S){
   // Right turbine pod covers only its own half of the shell opening; its
   // long painted ridge is not a mirrored second cockpit.
   const pod=(u,v)=>{const d=mix(a,b,u),x=mix(-.003,p.half,v),q=bonnet(d,x);return[x,q[1]+.014+.05*Math.sin(Math.PI*v)*Math.sin(Math.PI*u),q[2]];};
   grid(g,range(pick(23,15,9,5),u=>range(pick(13,9,4,3),v=>pod(u,v))),paint,PAINT,false);
   grid(g,range(13,u=>{const q=pod(u,0);return[q,[q[0],p.bot+.02,q[2]]];}),paint,PAINT,true);
   // Stitch the outer boundary down to the original shell, rather than
   // leave a slit where its raised panel meets the deck.
   grid(g,range(pick(26,18,10,6),u=>{const q=pod(u,1),d=mix(a,b,u);return[q,bonnet(d,p.half+.022,.004)];}),paint,PAINT,false);
   for(const u of[0,1])grid(g,range(13,v=>{const q=pod(u,v),d=mix(a,b,u);return[q,bonnet(d,q[0],.004)];}),paint,PAINT,u>0);

   if(hi)twin(()=>{
    const seam=range(pick(28,18,12,7),u=>[.265+1.06*u,.048+.327*smooth(u)]);
    line(bonnet,seam,.004,t.tint(paint,.57),satin,.007);
   });
  }
  if(k===L){
   // Silver-painted scoop on a flared casting behind the cockpit.
   const sections=[[2.648,.176,.693,.768],[2.675,.208,.687,.791],[2.738,.222,.685,.803],
    [2.827,.212,.681,.790],[2.926,.170,.678,.754],[3.018,.084,.677,.710],[3.044,.047,.674,.694]];
   g.loft(sections.map(([d,w,bot,top])=>({z:dz(d),w:2*w,bot,top,e:2.9})),{seg:pick(32,20,12,8),sub:1,c:chrome,m:METAL});
   if(hi){
    const intake=range(pick(26,18,12,8),u=>{
     const q=2*u-1,h=Math.sqrt(1-q*q);
     return [[.162*q,.731-.012*h,dz(2.645)],[.162*q,.731+.025*h,dz(2.645)]];
    });
    grid(g,intake,t.tint(zinc,.27),satin,true);
    g.tube(intake.map(row=>row[1]),.005,.005,{sides:6,c:chrome,m:METAL});
    twin(()=>{
     const rail=range(pick(26,18,12,8),u=>{
      const d=.35+.97*u;
      return [d,.094+.093*d+.043*Math.sin(Math.PI*u)];
     });
     line(bonnet,rail,.005,t.tint(paint,.59),satin,.007);
    });
   }
  }else{
   // Cast silver intake with a rolled shoulder and a slatted crown.
   const cowl=[[2.662,.176,.734,.775],[2.694,.26,.718,.817],[2.752,.277,.710,.838],
    [2.948,.274,.704,.838],[3.016,.241,.69,.807],[3.087,.156,.683,.75]];
   g.loft(cowl.map(([d,w,bot,top])=>({x:.236,z:dz(d),w,bot,top,e:3.8})),{seg:pick(28,18,12,8),sub:1,c:chrome,m:METAL});
   if(hi){
    const face=(u,v,h)=>[.236+.102*u,.839-.006*u**4+h,dz(2.85+.106*v)];
    grid(g,range(11,u=>range(7,v=>face(2*u-1,2*v-1,0))),t.tint(zinc,.24),satin,true);
    for(let i=-3;i<=3;i++)grid(g,range(pick(15,9,6,4),u=>
     [[-.103,0],[-.046,.009],[.053,.009],[.094,.001]].map(([v,h])=>face(2*u-1,i*.282+v,h))),chrome,METAL,true);
   }
  }
 }else{
  if(k===E){
   // The white molded bucket projects above the rear cockpit lip.
   const mould=(rows,color,mat)=>g.loft(rows.map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:3.1})),{seg:pick(28,18,12,8),sub:1,c:color,m:mat});
   mould([[2.144,.238,.57,.689],[2.235,.348,.56,.752],[2.30,.367,.56,.786],[2.38,.334,.58,.780],[2.447,.276,.60,.695]],seatColor,hide);
   mould([[2.428,.26,.53,.648],[2.52,.466,.484,.70],[2.96,.468,.43,.698],[3.195,.399,.416,.676],[3.38,.32,.39,.63],[3.525,.128,.344,.51]],chrome,CHROME);
   twin(()=>{
    const n=pick(24,16,10,7);
    for(let j=0;j<4;j++){
     const d=2.548+j*.145,center=[.132,.700,d];
     drum(center,'y',[[.058,-.069],[.048,.012],[.058,.059],[.056,.07],[.041,.07]],chrome,CHROME,n);
     drum(center,'y',[[.041,.07],[.036,.058],[.028,.024],[.001,.021]],black,satin,n);
     if(hi)rod([[.181,.653,d],[.232,.629,d+.023],[.25,.566,d+.075],[.212,.549,3.146]],.023,chrome,CHROME,9);
    }
    rod([[.218,.543,3.064],[.207,.604,3.18],[.181,.684,3.30],[.165,.732,3.56],[.165,.753,3.79],[.165,.753,3.912]],.052,chrome,CHROME,n);
    const end=[.165,.753,3.91];
    drum(end,'z',[[.052,-.018],[.061,.024],[.059,.049],[.045,.052]],chrome,CHROME,n);
    drum(end,'z',[[.045,.052],[.041,.044],[.034,.014],[.001,.01]],black,satin,n);
   });
   mould([[3.719,.31,.741,.754],[3.749,.326,.732,.768],[3.842,.329,.737,.775],[3.868,.31,.746,.763]],chrome,CHROME);
  }else{
   // Repco has a broad exposed V8 and two independent curved exhausts.
   const block=[[2.418,.286,.522,.686],[2.49,.507,.475,.747],[2.605,.567,.404,.761],
    [2.965,.548,.402,.753],[3.12,.479,.396,.689],[3.297,.322,.365,.604],[3.55,.168,.322,.47]];
   g.loft(block.map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:3.3})),{seg:pick(26,18,12,8),sub:1,c:chrome,m:CHROME});
   twin(()=>{
    const n=pick(24,16,8,6);
    for(let j=0;j<4;j++){
     const d=2.538+.144*j,base=[.147,.755,d];
     drum(base,'y',[[.068,-.062],[.053,.012],[.046,.071],[.061,.108],[.061,.118],[.045,.119]],chrome,CHROME,n);
     drum(base,'y',[[.045,.119],[.037,.097],[.031,.063],[.001,.06]],black,satin,n);
     if(close)rod([[.216,.70,d],[.288,.681,d+.02],[.327,.612,d+.082],[.293,.548,3.074+.026*j]],.031,chrome,CHROME,10);
    }
    if(close)for(let j=0;j<5;j++)rod([[.258,.57+j*.022,2.58],[.258,.57+j*.022,2.985]],.008,zinc,METAL,6);
    rod(range(pick(28,18,10,6),u=>[.283-.108*smooth(u),.546+.149*smooth(u)+.047*Math.sin(Math.PI*u),3.08+.798*u]),.055,chrome,CHROME,n);
    const end=[.175,.695,3.88];
    drum(end,'z',[[.055,-.045],[.063,.024],[.063,.053],[.059,.066],[.045,.066]],chrome,CHROME,n);
    drum(end,'z',[[.045,.066],[.041,.052],[.037,.012],[.001,.009]],black,satin,n);
   });
  }
 }
 // Tiny native period decals, not video-game sponsorship textures.
 const {letters}=clubTools(t.kit);
 const flank=(sign,center)=>(d,y,l)=>{let q=side(center-sign*(d-center),y,l);return[q[0]*sign,q[1],q[2]];};
 const top=(d,x,l)=>{const q=bonnet(d,x,l);if(k===S&&d>=a&&d<=b&&x>=-.003&&x<=p.half){const u=(d-a)/(b-a),v=(x+.003)/(p.half+.003);q[1]+=.019+.05*Math.sin(Math.PI*v)*Math.sin(Math.PI*u);}return q;};
 if(k===L||k===B){
  // One thin printed layer conforming to the right flank, without a tubular rim.
  const center=k===B?2.369:1.97,f=flank(1,center);
  const outline=[[-.338,.066,.066],[-.255,.011,.053],[-.216,.004,.054],[-.181,-.031,.066],
   [-.106,-.054,.077],[.075,-.068,.076],[.211,-.066,.069],[.275,-.050,.048],[.303,-.026,.022],[.314,0,0]];
  const ink=(x,y,l)=>k===B?f(center+.76*x,.456+.77*y,l):f(center+x,.46+y,l);
  grid(g,outline.map(([x,lo,up])=>range(5,v=>ink(x,mix(lo,up,v),.007))),paper,satin,false);
  grid(g,[[-.31,-.026,-.026],[-.215,-.045,.016],[-.13,-.048,.005],[-.05,-.050,-.050]].map(([x,lo,up])=>[ink(x,lo,.008),ink(x,up,.008)]),paper,satin,false);
  letters(g,(x,y,l)=>ink(x+.21*y,y,l),'HOT WHEELS',.039,.006,.445,.084,red,satin,{lift:.013,pen:.16});
 }
 if(k===E){
  // Nose paper is read with the tip pointing down. Follow the crown all the way across.
  const label=(x,y,h)=>bonnet(.955+y,-x,h);
  grid(g,range(pick(19,13,9,5),u=>range(9,v=>label((2*u-1)*.168,(2*v-1)*(.121-.014*(2*u-1)**12),.009))),paper,satin,false);
  const stroke=(a,b,c,d)=>grid(g,range(5,u=>[label(mix(a,c,u),b,.015),label(mix(a,c,u),d,.015)]),black,satin,false);
  stroke(-.066,-.089,-.038,.089);
  stroke(-.137,-.046,-.015,-.018);
  grid(g,range(8,u=>[label(-.137+.072*u,-.018+.107*u,.015),label(-.105+.069*u,-.018+.107*u,.015)]),black,satin,true);
  for(const sign of [-1,1])grid(g,range(pick(32,24,16,10),u=>{
   const q=u*2*Math.PI;
   return [1,.53].map(k=>label(.074+k*(.062-.004*sign)*Math.cos(q),sign*.041+k*.051*Math.sin(q),.015));
  }),black,satin,false);
 }
 if(k===B){
  // Paper discs and angled black numerals use the same outward-facing frame.
  const one=(surface,r)=>{
   grid(g,range(pick(44,28,18,12),u=>{
    const q=2*Math.PI*u;
    return range(pick(7,5,3,2),v=>surface(r*v*Math.cos(q),r*v*Math.sin(q),.012));
   }),paper,satin,true);
   const stroke=(x0,x1,y0,y1,dx)=>grid(g,range(5,u=>[surface(mix(x0,x1,u),y0,.018),
    surface(mix(x0,x1,u)+dx,y1,.018)]),black,satin,false);
   stroke(-.022,.018,-.088,.088,.021);
   stroke(-.056,-.014,.034,.088,.033);
   stroke(-.058,.051,-.088,-.064,.002);
  };
  grid(g,range(pick(26,16,10,6),u=>range(5,v=>top(mix(.10,1.253,u),mix(-.079,.079,v),.006))),paper,satin,false);
  one((x,y,h)=>bonnet(.736+y,-x,h),.145);
  for(const sign of [-1,1]){
   const f=flank(sign,1.727);
   one((x,y,h)=>f(1.727+x,.444+y,h),.136);
  }
 }
 if(k===S){
  // Nose-facing rear number and port/starboard frames each read from outside.
  const raceNumber=(f,w,h)=>{
   grid(g,range(pick(16,11,8,5),u=>range(7,v=>f((u-.5)*w,(v-.5)*h*(1-.12*(2*u-1)**12),.009))),paper,satin,false);
   for(const sign of [-1,1]){
    const point=(x,y)=>f(sign*w*(.208-x),sign*h*(.145-y),.015);
    grid(g,range(pick(26,18,12,8),u=>{
     const q=2*Math.PI*u;
     return [1,.47].map(r=>point(.173*r*Math.cos(q),.23*r*Math.sin(q)));
    }),red,satin,false);
    grid(g,range(pick(16,11,8,5),u=>{
     const q=Math.PI*(1-.74*u);
     return [[.173,.535],[.081,.408]].map(([rx,ry])=>point(rx*Math.cos(q),ry*Math.sin(q)));
    }),red,satin,true);
   }
  };
  raceNumber((x,y,h)=>top(3.107+y,-.228-x,h),.305,.232);
  for(const sign of [-1,1]){
   const view=flank(sign,2.12);
   raceNumber((x,y,h)=>view(2.12+x,.462+y,h),.283,.202);
  }
  const panel=(x,y,h)=>top(1.934-x,.235-y,h);
  grid(g,range(pick(28,18,12,6),u=>range(7,v=>panel((u-.5)*.768,(v-.5)*.183,.005))),paper,satin,false);
  letters(g,panel,'SHELBY',0,0,.674,.117,red,satin,{lift:.012,pen:.17});
 }
 if(hi){const{hoop}=parts26(t.kit);for(let i of[0,1]){const r=i?G.rR:G.rF;hoop(ctx,i,[[r-.017,.001],[r-.019,.0035],[r-.033,.0035],[r-.035,.001]],[.61,.016,.023],t.kit.enamel);}}
}
const packs=Object.entries(profiles).map(([k,p])=>tailor(k,{shape:shape(k,p),wheel,parts:t=>fittings(k,p,t)}));
export const pack={shapes:Object.assign({},...packs.map(p=>p.shapes)),wheels:Object.assign({},...packs.map(p=>p.wheels)),features:kit=>Object.assign({},...packs.map(p=>p.features(kit))),openers:()=>({})};
