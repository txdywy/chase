// Barris four-car set and American Graffiti physical two-car set. Independent
// cast sections for Ala Kart and Elvis Dream Cadillac; exact donor tools only.
import {clubTools} from './roadclub.js?v=5';
import {shapes as l,wheels as lw,features as lf} from './road100-late-b.js?v=1';
import {shapes as m,wheels as mw,features as mf} from './road100-mid-a.js?v=2';
import {shapes as n,wheels as nw,features as nf,openers as no} from './road100-99-d.js?v=2';
const u=t=>Math.max(0,Math.min(1,t)),s=t=>u(t)**2*(3-2*u(t)),mix=(a,b,t)=>a+(b-a)*t,B=(x,r)=>Math.exp(-((x/r)**2));
const P=o=>({fairing:.065,crisp:.011,clearance:.024,ownDoors:true,fan:27,columns:14,shoulder:[.12,.09],sill:.17,flare:[0,.54,.65],cuts:[[0,.04,.09,.16,.23,.31,.40,.50,.60,.70,.80,.90,.96,1],[0,.12,.25,.42,.58,.74,.9,1]],...o});
const ala=P({front:.64,length:3.93,eye:.22,sill:.18,well:d=>Math.min(.46,.16+.43*s(d/.82)),arches:[[.35,.015,0,1],[.38,.012,0,1]],body:[
 [0,.88,.49,.295],[.09,.99,.61,.47],[.32,1.055,.76,.735],[.64,1.10,.77,.87],[.91,1.11,.72,.85],[1.16,1.09,.70,.76],[1.42,1.07,.72,.67],[1.62,1.055,.84,.64],[1.90,1.04,.86,.66],[2.22,1.03,.85,.67],[2.52,.93,.85,.72],[2.75,.86,.89,.83],[3.00,.84,.98,.87],[3.26,.83,1.00,.88],[3.53,.81,.91,.84],[3.75,.77,.77,.75],[3.93,.72,.68,.65]],
 roof:[[1.48,1.08],[1.53,1.42],[1.59,1.54],[1.66,1.56],[1.78,1.57],[2.21,1.57],[2.30,1.55],[2.37,1.43],[2.43,1.05]],
 cabin:{a:1.46,b:1.63,c:2.29,d:2.44,base:.61,roof:.55,door:2.13,quarter:2.34,crown:.026,round:.038,chrome:true,margin:[.70,.65],header:.16,flat:true,trim:.018,closed:true},
 seat:1.98,lid:{start:2.59,end:3.78,half:d=>.55*s((d-2.59)/.075)*s((3.78-d)/.10)+.036,c:'#c8c7bc',m:[.49,.04,.29]},trimming:['#e4dfd2','#28272a',true],nose:[[.20,.10],[.33,.035],[.49,0],[.67,.038],[.86,.105]],tail:[[.16,.10],[.27,.032],[.49,0],[.68,.027]],sweep:[.20,.105],
 shoulderAt:d=>[.08+.088*B(d-.64,.50)+.09*B(d-3.26,.50),.07+.12*B(d-.64,.50)+.10*B(d-3.26,.50)],
 bonnet(d,x,{yc,yh,t,f}){if(d<1.46){const w=.28+.035*s(d/.72),valley=mix(yc,yh-.17,s((x-w)/.17));return valley+.17*s((x-.45)/.23)*s(d/.18);}const yy=mix(yc,yh,f*f),bed=s((d-2.56)/.15)*s((3.82-d)/.17),rail=s((.61-Math.abs(x))/.17);return yy-.17*bed*rail;},
 sideWidth(d,y,{w,t}){return w-.036*t*t-.095*B(d-1.98,.64)*B(y-.42,.16);}});
const elvis=P({front:1.05,length:5.69,eye:.16,sill:.18,body:[
 [0,.68,.73,.89],[.08,.75,.80,.94],[.28,.81,.845,.99],[.53,.86,.87,1.01],[1.05,.90,.91,1.015],[1.43,.925,.94,1.01],[1.80,.94,.94,.995],[2.12,.94,.945,.975],[2.55,.935,.945,.985],[3.02,.933,.95,.997],[3.43,.93,.96,1.01],[3.84,.926,.965,1.012],[4.34,.916,.98,1.015],[4.80,.901,.97,1.00],[5.17,.88,.955,.99],[5.49,.845,.925,.96],[5.69,.80,.87,.91]],
 cabin:{a:1.91,b:2.23,c:3.82,d:3.93,base:.76,roof:.69,door:2.95,quarter:3.93,crown:.035,round:.04,chrome:true,margin:[.95,.83],open:{foot:[1.91,.73],top:[2.25,.66,1.30],bow:.16,bare:true,plain:true}},
 lid:{open:.36,start:2.03,end:3.92,half:d=>.69*s((d-2.03)/.17)*s((3.92-d)/.18)+.038,c:'#e7dfce',m:[.50,.04,.33]},seat:2.67,trimming:['#f0e5ce','#c2984a',true],nose:[[.19,.07],[.31,.035],[.50,0],[.65,.013],[.78,.025]],tail:[[.20,.085],[.32,.030],[.50,0],[.75,.017]],sweep:[.12,.07],
 shoulderAt:d=>[.07+.026*B(d-1.05,.61)+.029*B(d-4.75,.72),.064+.044*B(d-1.05,.61)+.051*B(d-4.75,.72)],
 sideWidth(d,y,{w,t}){return w-.033*t*t+.014*B(y-.77,.056)-.016*B(d-2.89,.81)*B(y-.38,.17);},
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.012*B(x,.25)*B(d-1.02,.69);}});
const merc51={...l['hundred-j2816'],roof:l['hundred-j2816'].roof.map(([d,y])=>[d,.94+.88*(y-.94)+.025*B(d-3.23,.67)]),trimming:['#f1ead4','#267252',true],cabin:{...l['hundred-j2816'].cabin,pillarless:false,margin:[.85,.66],header:.145}};
const merc49={...l['hundred-j0409'],fan:30,columns:14,roof:l['hundred-j0409'].roof.map(([d,y])=>[d,.95+.88*(y-.95)+.024*B(d-3.38,.67)]),trimming:['#eee1c9','#b42b2a',true],cabin:{...l['hundred-j0409'].cabin,c:3.74,quarter:4.06,cap:null,paint:null,own:true,header:.17,margin:[.68,.53]}};
const ford={...m['hundred-54508'],cabin:{...m['hundred-54508'].cabin,cap:null,own:true,margin:[.60,.52],header:.18},trimming:['#202021','#292929']};
const belair={...n['100-22052'],roof:n['100-22052'].roof.map(([d,y])=>[d,y+.025*B(d-2.80,.55)]),cabin:{...n['100-22052'].cabin,b:2.08,c:3.28,header:.095},trimming:['#1c1d1f','#272829',true]};
export const shapes={'100-17632-merc51':merc51,'100-17632-merc49':merc49,'100-17632-ala':ala,'100-17632-elvis':elvis,'100-19025-ford':ford,'100-19025-belair':belair};
const wh=(tone,wall=true,opt={})=>({count:10,width:.011,lip:.023,twist:0,bright:true,polished:true,tone,cap:'#d8d8d5',dish:.011,...(wall?{wall:[.006,.082],holes:[.093,.011,1]}:{}),...opt});
export const wheels={'100-17632-merc51':{...lw['hundred-j2816']},'100-17632-merc49':{...lw['hundred-j0409']},'100-17632-ala':wh('#c7c8c6'),'100-17632-elvis':wh('#d9b366',true,{count:18,width:.007,cap:'#d4b669'}),'100-19025-ford':{...mw['hundred-54508']},'100-19025-belair':wh('#c7c9c7',false,{count:9,width:.010})};
const alias=(f,key)=>(c,p)=>{const k=c.key;c.key=key;try{return f(c,p);}finally{c.key=k;}};
export function features(kit,{physicalMerc51Gray=false,physicalMercPlate=null,physicalMercPillar=null,physicalMercLimbo=false,physicalMerc51Tint=null}={}){
 const {C,CHROME,METAL,LENS,LIGHT,lin,grid,range,tint,seal,grille}=kit,{shop,letters}=clubTools(kit),L=lf(kit,{merc49Pillar:physicalMercPillar??'#cf2f2a',physicalMercLimbo}),M=mf(kit,{graffiti:true}),N=nf(kit),steel=lin('#deded8'),black=lin('#171819'),red=lin('#ba2628'),cream=lin('#efe4d0'),gold=lin('#d3aa54'),soft=C(.50,.04,.32);
 const tube=(c,f,pts,r=.014,col=steel,mat=CHROME,lift=.019)=>c.g.tube(pts.map(([x,y])=>f(x,y,lift)),r,r,{sides:c.close?8:c.hi?5:4,c:col,m:mat,up:[0,1,0]});
 const plate=(c,f,w,y0,y1,col,mat=C(.45,.05,.38),push=.023)=>grid(c.g,range(c.hi?13:6,t=>range(c.close?6:3,q=>f(-w+2*w*t,mix(y0,y1,q),push))),col,mat,true);
 const plateText=(c,label,y,w=.17,ink=cream,back=black)=>{plate(c,c.rear,w,y-.057,y+.057,back,soft,.021);if(c.hi)letters(c.g,(x,y,l)=>c.rear(x,y,l+.026),label,0,y,2*w*.88,.065,ink,soft,{pen:.14});};
 const bar=(c,f,y,w,r=.027)=>tube(c,f,range(c.hi?15:8,t=>{const x=-w+2*w*t;return [x,y+.043*(x/w)**4];}),r);
 const alaArt=c=>{const {g,dz,hi,twin}=c,{box,rod,drum,lamp}=shop(c);
  // Narrow upright radiator with black recess and decorative bright studs.
  const rad=(x,y,p)=>[x,y,dz(.024-.010*Math.sqrt(Math.max(0,1-(x/.20)**2))-p)];
  const outline=range(c.close?30:hi?18:11,t=>{const a=t*Math.PI*2;return [.185*Math.cos(a),.62+.28*Math.sin(a)];});
  grid(g,outline.map(([x,y])=>[rad(0,.62,0),rad(x,y,0)]),black,grille,true);
  tube(c,rad,outline,.018,steel,CHROME,.013);
  if(hi)for(let j=-2;j<=2;j++)for(let k=-3;k<=3;k++){const x=j*.054,y=.59+k*.054;if((x/.16)**2+((y-.59)/.21)**2>.94)continue;drum([x,y,.025],'z',[[.011,0],[.010,.006],[.001,.007]],steel,CHROME,c.close?10:6);}
  twin(()=>{ // raised sculptural fenders, exposed chrome suspension and twin low headlamps.
   for(const x of [.42,.56])lamp([x,.41,.045],[0,0,-1],.073,{c:cream,m:LENS,ring:steel,out:.013,bucket:.025});
   rod([[.30,.28,.35],[.55,.28,.60],[.63,.27,.70]],.028,steel,CHROME,7);
   rod([[.52,.24,1.12],[.72,.25,1.52],[.72,.24,2.48]],.034,steel,CHROME,c.hi?8:5);
   g.loft([[1.14,.045,.20,.31],[1.43,.085,.19,.27],[1.78,.105,.18,.27],[2.32,.11,.18,.27],[2.59,.075,.21,.31]].map(([d,w,b,t])=>({z:dz(d),x:.73,w,bot:b,top:t,e:3.5})),{seg:c.close?14:hi?9:5,sub:1,c:c.paint,m:c.PAINT});
   if(hi)c.line(c.side,[[1.53,1.02],[1.56,.45],[2.40,.44],[2.44,1.03]],.004,tint(c.paint,.26),seal,.010,true);
   for(const yy of [.48,.55])lamp([.48,yy,3.83],[0,0,1],.036,{c:red,m:LIGHT,ring:steel,out:.009,bucket:.012});
   rod([[.65,.99,2.67],[.67,1.02,3.50],[.61,.98,3.68]],.018,steel,CHROME,hi?7:5);
   rod([[.63,.92,2.67],[.66,.94,3.63]],.015,steel,CHROME,6);
   for(const d of [2.69,3.63])rod([[.63,.83,d],[.65,1.01,d]],.018,steel,CHROME,6);
   for(const x of [.12,.29]){rod([[x,.26,3.6],[x,.26,3.91]],.036,steel,CHROME,hi?9:5);drum([x,.26,3.92],'z',[[.034,-.032],[.036,0],[.026,0],[.026,-.022]],steel,CHROME,hi?12:7);}
  });
  if(c.close){
   for(const sign of [-1,1])for(let i=0;i<3;i++){const x=sign*(.19+i*.033);rod([[x,1.557,1.77],[x,1.574,1.93],[x,1.574,2.18],[x,1.554,2.30]],.006,black,soft,5);}
   // Violet-edged scalloped fender tips and small gold centres.
   for(const sign of [-1,1]){const f=(d,x,l)=>c.bonnet(d,sign*x,l);
    tube(c,f,[[.22,.52],[.37,.55],[.56,.57],[.75,.61]],.027,lin('#8245a5'),soft,.016);
    tube(c,f,[[.25,.54],[.37,.565],[.55,.586],[.72,.619]],.012,gold,soft,.018);
   }
  }
  if(c.hi&&c.screen){const glass=kit.glass,GLASS=kit.GLASS;const pane=(t,u)=>{const p=c.screen(2,t,u);p[2]+=.007;return p;};
   c.twin(()=>{grid(g,range(c.close?8:4,i=>range(c.close?10:5,j=>pane(.35+.25*i,j*.65))),glass,GLASS,true);
   g.tube([pane(.35,0),pane(.35,.65),pane(.60,.65),pane(.60,0)],.007,.007,{sides:c.close?7:4,c:steel,m:CHROME,up:[0,1,0]});});
  }
  plate(c,c.rear,.45,.49,.78,gold,soft,.023);tube(c,c.rear,[[-.47,.48],[-.47,.78],[.47,.78],[.47,.48],[-.47,.48]],.015,steel,CHROME,.028);
  if(hi)for(let j=0;j<7;j++)tube(c,c.rear,[[-.37+j*.123,.50],[-.37+j*.123,.75]],.005,steel,CHROME,.031);
  plateText(c,'ALAKART',.35,.13,black,gold);if(c.close)for(let j=-4;j<=4;j++)c.line(c.bonnet,[[2.72,j*.11],[3.63,j*.11]],.008,steel,METAL,.009,true);
 };
 const elArt=c=>{const {g,dz,hi,twin}=c,{box,rod,drum}=shop(c);
  // Wide 1965 Cadillac horizontal grid with gold bars between stacked lights.
  plate(c,c.front,.78,.34,.70,gold,CHROME,.019);
  for(const y of [.37,.43,.50,.57,.64,.69])tube(c,c.front,[[-.76,y],[0,y+.005],[.76,y]],.007,black,grille,.024);
  for(let j=0;j<(hi?15:8);j++){const x=-.73+1.46*j/((hi?15:8)-1);tube(c,c.front,[[x,.35],[x,.69]],.006,gold,CHROME,.026);}
  bar(c,c.front,.275,.87,.030);bar(c,c.rear,.29,.87,.031);
  twin(()=>{for(const y of [.55,.72]){const p=c.prow(.84,y,.028);shop(c).lamp([p[0],p[1],p[2]-c.G.z0],[.04,0,-1],.068,{c:cream,m:LENS,ring:gold,bucket:.025,out:.012});}
   c.blob(c.stern,[[.78,.40,.78],[.88,.40,.78]],red,LIGHT,.023,{n:hi?14:6,across:4,r0:.010,r1:.010,rim:[.010,gold,CHROME,.008]});
   tube(c,c.side,[[.24,.81],[1.05,.84],[2.2,.86],[3.65,.88],[5.49,.86]],.011,gold,CHROME,.012);
   if(hi)tube(c,c.side,[[1.93,.89],[1.96,.36],[3.18,.35],[3.21,.91]],.004,tint(c.paint,.24),seal,.008);
  });
  plate(c,c.rear,.76,.43,.59,black,grille,.020);tube(c,c.rear,[[-.76,.43],[-.76,.59],[.76,.59],[.76,.43],[-.76,.43]],.015,gold,CHROME,.030);plate(c,c.rear,.12,.452,.548,black,soft,.012);if(hi)letters(g,(x,y,l)=>c.rear(x,y,l+.015),'ELVIS',0,.50,.21,.057,gold,soft,{pen:.14});
  // White rear deck and paired seats, four black sockets plus figurine.
  if(c.hi){box(0,.86,3.63,1.36,.14,.52,cream,soft);box(0,.97,3.87,1.39,.10,.27,cream,soft);
   if(c.close){box(0,.46,2.83,1.38,.09,1.57,lin('#c2a46f'),soft);
    g.loft([[2.42,.63,.53,.64],[2.58,.67,.53,.71],[2.82,.65,.53,.73],[2.96,.61,.56,.69]].map(([d,w,b,t])=>({z:dz(d),w,bot:b,top:t,e:3.4})),{seg:18,sub:1,c:cream,m:soft});
    g.loft([[2.85,.61,.67,1.06],[2.98,.64,.67,1.12],[3.07,.62,.69,1.10],[3.15,.59,.70,1.04]].map(([d,w,b,t])=>({z:dz(d),w,bot:b,top:t,e:3.4})),{seg:18,sub:1,c:cream,m:soft});
    if(hi)for(let j=-3;j<=3;j++){rod([[j*.17,.70,2.56],[j*.17,.73,2.87]],.006,gold,soft,5);rod([[j*.17,.77,2.99],[j*.17,1.08,3.02]],.007,gold,soft,6);}
    const x=-.33,y=.99,d=2.38;rod([[x,.78,d-.15],[x,y,d]],.017,gold,CHROME,8);const first=g.n;g.tube(range(28,t=>{const a=t*Math.PI*2;return [x+.122*Math.cos(a),y+.122*Math.sin(a),dz(d+.037*Math.sin(a))];}),.013,.013,{sides:c.hero?9:6,c:cream,m:soft,up:[0,0,1]});for(let j=0;j<3;j++){const a=j*2*Math.PI/3;rod([[x,y,d],[x+.115*Math.cos(a),y+.115*Math.sin(a),d+.035*Math.sin(a)]],.010,gold,CHROME,8);}for(let j=first;j<g.n;j++){const k=j*17;g.v[k+13]=x;g.v[k+14]=y;g.v[k+15]=dz(d);g.v[k+16]=3;}}

   grid(g,range(c.close?12:6,t=>range(c.close?12:6,u=>c.bonnet(3.91+.48*t,-.70+1.40*u,.025))),cream,soft,true);
   for(const x of [-.38,.38])for(const d of [4.02,4.26]){const y=c.bonnet(d,x)[1]+.034;g.lathe([x,y,dz(d)],[[.114,0],[.114,.006],[.098,.011],[.001,.011]],{axis:'y',segs:c.close?21:10,c:black,m:C(.6)});}
   // Fixed cast sculptural display pieces. No motion claimed.
   if(c.close){const guitar=(x,y,d,rot=1)=>{g.loft([{z:dz(d-.14),x:x-.05*rot,w:.025,bot:y,top:y+.065,e:3},{z:dz(d-.06),x,w:.072,bot:y-.02,top:y+.09,e:3},{z:dz(d+.07),x,w:.055,bot:y,top:y+.064,e:3},{z:dz(d+.15),x:x+.06*rot,w:.018,bot:y+.025,top:y+.05,e:3}],{seg:13,sub:1,c:gold,m:CHROME});rod([[x+.06*rot,y+.035,d+.14],[x+.20*rot,y+.06,d+.21]],.015,gold,CHROME,8);};
    guitar(-.34,1.295,2.24,1);guitar(.34,1.295,2.24,-1);
    const d=3.49,y=1.11;g.loft([{z:dz(d-.055),w:.075,bot:y,top:y+.16,e:3.1},{z:dz(d+.035),w:.09,bot:y,top:y+.17,e:3.1}],{seg:12,sub:1,c:gold,m:CHROME});g.lathe([0,y+.216,dz(d)],[[.035,-.035],[.045,-.016],[.041,.024],[.001,.046]],{axis:'y',segs:13,c:gold,m:CHROME});
    rod([[-.08,y+.13,d],[ -.16,y+.21,d-.015],[-.21,y+.27,d-.02]],.018,gold,CHROME,8);rod([[.07,y+.12,d],[.14,y+.19,d-.03],[.20,y+.21,d]],.018,gold,CHROME,8);guitar(.02,y+.08,d-.07,1);
    rod([[-.24,1.015,4.48],[0,1.10,4.32],[.24,1.015,4.48]],.018,gold,CHROME,8);
   }
  }
 };
 const mercBright=(c,hiro)=>{const {g,hi,twin}=c;
  bar(c,c.front,.29,.85,.037);if(!physicalMercLimbo||hiro)bar(c,c.rear,.29,.84,.037);
  if(hiro){bar(c,c.front,.38,.76,.031);bar(c,c.rear,.37,.78,.025);}
  const n=c.close?14:hi?8:5;
  if(!hiro)for(let j=0;j<n;j++){const x=-.65+1.30*j/(n-1);tube(c,c.front,[[x,.42],[x,.58]],.018,steel,CHROME,.044);}
  else {tube(c,c.front,[[-.76,.53],[-.51,.54],[-.24,.51],[0,.51],[.24,.51],[.51,.54],[.76,.53]],.026,steel,CHROME,.028);}
  twin(()=>{const x=.73,y=.74,pod=(r,k,l)=>c.prow(x+r*.093*Math.cos(k*Math.PI*2),y+r*.093*Math.sin(k*Math.PI*2),l);
   if(!physicalMercLimbo||hiro)grid(g,range(c.close?25:hi?14:8,k=>[pod(.76,k,.015),pod(1,k,.015)]),steel,CHROME,true);
   grid(g,range(c.close?25:hi?14:8,k=>[pod(.006,k,.017),pod(physicalMercLimbo&&!hiro?.43:.76,k,.017)]),hiro?lin(physicalMerc51Tint??(physicalMerc51Gray?'#222426':'#4d6461')):physicalMercLimbo?lin('#393f2d'):cream,LENS,true);
   c.blob(c.stern,[[.76,.47,.65],[.82,.49,.69]],red,LIGHT,.025,{n:c.hi?12:7,across:4,r0:.010,r1:.010,rim:[.010,steel,CHROME,.008]});
   if(hiro){for(const x of [.21,.62]){tube(c,c.prow,[[x,.28],[x,.47]],.024,steel,CHROME,.034);tube(c,c.stern,[[x,.27],[x,.48]],.024,steel,CHROME,.034);}}
  });
 };
 return {
  '100-17632-merc51'(c){L['hundred-j2816'](c);mercBright(c,true);if(physicalMercPlate!==false)plateText(c,physicalMercPlate|| (physicalMerc51Gray?'HOP UP':'RGC 432'),.37,.16,gold,black);},
  '100-17632-merc49'(c){L['hundred-j0409'](c);mercBright(c,false);if(physicalMercPlate!==false)plateText(c,physicalMercPlate||'KUSTOM',.36,.16,gold,black);},
  '100-17632-ala':alaArt,'100-17632-elvis':elArt,
  '100-19025-ford'(c){alias(M['hundred-54508'],'hundred-54508')(c);plateText(c,'THX 1138',.53,.12,gold,black);const {g,dz}=c;const outline=range(c.close?26:14,t=>{const a=t*Math.PI*2;return [.23*Math.cos(a),.665+.30*Math.sin(a)];});g.tube(outline.map(([x,y])=>[x,y,dz(.074)]),.022,.022,{sides:c.close?9:5,c:c.paint,m:c.PAINT,up:[0,0,1]});
   const {rod}=shop(c);for(let j=0;j<(c.hi?11:5);j++){const x=-.18+j*.36/((c.hi?11:5)-1),s=Math.sqrt(Math.max(.1,1-(x/.22)**2));rod([[x,.665-.267*s,.060],[x,.665+.267*s,.060]],.008,steel,CHROME,5);}
   // Only the flat roof insert is black, the rear panel remains body yellow.
   if(c.screen){c.twin(()=>grid(g,range(c.close?14:c.hi?9:5,t=>range(c.close?8:4,u=>{const p=c.screen(1,.10+.76*t,u*(.72+.075*Math.sin(t*Math.PI)));p[1]+=.007;return p;})),black,soft,true));}
  },
  '100-19025-belair':alias(N['100-22052'],'100-22052')
 };
}
export function openers(kit,more){const N=no(kit,more);return {'100-19025-belair':alias(N['100-22052'],'100-22052')};}
export const pack={shapes,wheels,features,openers};
