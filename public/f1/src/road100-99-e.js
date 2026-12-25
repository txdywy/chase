// Photograph-grounded standalone editions, independent finish, exact same-tool
// donors only. Original donor packs remain unchanged unless opted in.
import {clubTools} from './roadclub.js?v=5';
import {shapes as e,wheels as ew,features as ef,openers as eo} from './road100-early-b.js?v=1';
import {shapes as b,wheels as bw,features as bf,openers as bo} from './road100-99-b.js?v=1';
const redwood=e['100-elwoody-18076'],daytona=e['100-daytona-16742'],el59=b['100-21694-el59'];
const wood=(pink)=>({...redwood,cabin:{...redwood.cabin,own:true,cap:null,paint:'#e4cc86'},trimming:[pink?'#f1eada':'#ad6d3a',pink?'#d3bd93':'#784024',true]});
const tunedDaytona={...daytona,body:daytona.body.map(([d,y,h,w])=>[d,y-.017*Math.exp(-(((d-4.52)/.28)**2)),h-.024*Math.exp(-(((d-4.49)/.28)**2)),w-.066*Math.exp(-(((d-4.54)/.29)**2))]),
 tail:[[.19,.13],[.35,.045],[.51,.015],[.72,.0],[.89,.018]]};
const camino=(white)=>({...el59,cabin:{...el59.cabin,cap:white?'#f0eee9':'#252528',own:true},lid:{...el59.lid,c:white?'#f0eee9':'#161719'},trimming:['#a12d34','#742326',true]});
export const shapes={'100-20280-pink':wood(true),'100-20280-red':wood(false),'100-22051-green':{...tunedDaytona},'100-22051-red':{...tunedDaytona},'100-26791-black':camino(true),'100-26791-red':camino(false)};
const wheel=(tone)=>({count:6,width:.027,lip:.021,dish:.012,tone,cap:tone,twist:0,bright:false,polished:true});
export const wheels={'100-20280-pink':{...ew['100-elwoody-18076']},'100-20280-red':{...ew['100-elwoody-18076']},'100-22051-green':wheel('#dfd311'),'100-22051-red':wheel('#e7e6df'),'100-26791-black':{...bw['100-21694-el59']},'100-26791-red':{...bw['100-21694-el59']}};
const alias=(f,key)=>(c,p)=>{const k=c.key;c.key=key;try{return f(c,p);}finally{c.key=k;}};
export function features(kit,{physicalFirewood=false,driveInWood=false}={}){
 const {C,CHROME,METAL,LIGHT,LENS,lin,grid,range,tint,seal,grille}=kit,{shop}=clubTools(kit),E=ef(kit,{physicalRedwood:true}),B=bf(kit),steel=lin('#daddda'),black=lin('#202123');
 const tube=(c,f,pts,r=.017,col=steel,m=CHROME,push=.032)=>c.g.tube(pts.map(([x,y])=>f(x,y,push)),r,r,{sides:c.close?9:c.hi?5:4,c:col,m,up:[0,1,0]});
 const woodArt=pink=>c=>{
  E['100-elwoody-18076'](c);const {g,hi,dz,bonnet}=c,{rod}=shop(c),wood=lin('#e4c88a'),grain=lin('#bba067'),board=lin(physicalFirewood?'#8b4030':driveInWood?'#d99648':pink?'#98442f':'#d98535'),soft=C(.5,.05,.32);
  // The toy's chrome grille is a raised sculpted bumper with separate teeth.
  const front=c.front,rear=c.rear,face=range(c.close?32:hi?18:10,t=>{const x=-.69+t*1.38,u=x/.69;return [front(x,.31+.04*u*u,.032),front(x,.64-.08*u*u,.034)];});
  grid(g,face,black,grille,true);
  const contour=[[-.73,.34],[-.69,.55],[-.48,.63],[0,.65],[.48,.63],[.69,.55],[.73,.34],[.60,.28],[0,.27],[-.60,.28],[-.73,.34]];
  tube(c,front,contour,.025,steel,CHROME,.054);
  const n=c.close?17:hi?9:5;
  for(let j=0;j<n;j++){const x=-.62+1.24*j/(n-1),u=x/.62;tube(c,front,[[x,.25+.05*u*u],[x,.34+.05*u*u],[x,.54-.05*u*u],[x,.63-.07*u*u]],.019,steel,CHROME,.073);}
  const bar=(f,y,w)=>tube(c,f,range(hi?22:11,t=>{const x=-w+2*w*t;return [x,y+.075*(x/w)**4];}),.047,steel,CHROME,.063);
  bar(front,.246,.85);bar(rear,.267,.86);
  c.twin(()=>{
   // Headlight glass and polished bezel conform to the curved cast fender:
   // use the surface itself rather than a floating forward-facing cylinder.
   const x=.72,y=.737,rx=.091,ry=.094,pod=(r,k,l)=>c.prow(x+r*rx*Math.cos(k*Math.PI*2),y+r*ry*Math.sin(k*Math.PI*2),l);
   grid(g,range(c.close?27:hi?15:9,k=>[pod(.80,k,.015),pod(1,k,.015)]),steel,CHROME,true);
   grid(g,range(c.close?27:hi?15:9,k=>[pod(.006,k,.017),pod(.79,k,.017)]),lin('#e7e9e6'),LENS,true);
   // Continuous exact Redwood side spear: thin at front, bending down and
   // broadening at rear. A conforming strip (not a tube spanning wheel arch).
   const sweep=[[.42,.684,.010],[.90,.696,.017],[1.40,.704,.024],[1.86,.703,.027],[2.32,.698,.029],[2.80,.677,.035],[3.15,.642,.049],[3.43,.595,.071],[3.60,.535,.077],[3.70,.469,.055],[3.74,.423,.018]];
   const strip=knots=>{const rows=knots.flatMap(([d,h,w],j)=>j===knots.length-1?[[d,h,w]]:range(c.close?5:hi?3:1,q=>{const n=knots[j+1];return [d+(n[0]-d)*q,h+(n[1]-h)*q,w+(n[2]-w)*q];}));const unique=rows.filter((v,i)=>!i||Math.abs(v[0]-rows[i-1][0])>1e-6);grid(g,unique.map(([d,h,w])=>range(c.close?4:2,q=>c.side(d,h-w+2*w*q,.014))),steel,CHROME,true);};
   strip(sweep);strip([[3.36,.405,.009],[3.52,.405,.013],[3.65,.412,.014],[3.74,.427,.020]]);
   for(const yy of [.53,.61,.69]){const p=c.stern(.755,yy,.035);g.lathe(p,[[.037,-.005],[.040,.006],[.032,.016],[.001,.016]],{axis:'z',segs:c.close?16:hi?9:6,c:steel,m:CHROME});g.lathe([p[0],p[1],p[2]+.017],[[.029,0],[.026,.008],[.001,.010]],{axis:'z',segs:c.close?16:hi?9:6,c:lin('#b7232a'),m:LIGHT});}
  });
  grid(g,range(c.close?17:hi?9:5,t=>range(c.close?13:hi?6:4,w=>bonnet(4.78+(5.36-4.78)*t,-.64+1.28*w,.022))),wood,soft,true);
  // The wood rear tailgate continues down, between three-light towers.
  grid(g,range(c.close?17:hi?9:5,t=>{const x=-.62+1.24*t;return range(c.close?9:hi?5:3,q=>c.rear(x,.348+(.442-.025*(x/.62)**2)*q,.028));}),wood,soft,true);
  tube(c,c.rear,[[-.64,.35],[-.64,.76],[0,.79],[.64,.76],[.64,.35],[-.64,.35]],.009,grain,soft,.021);
  if(c.close)for(let j=0;j<7;j++){const y=.39+j*.055;tube(c,c.rear,[[-.60,y],[.0,y+.007],[.60,y]],.004,grain,soft,.022);}
  if(c.close)for(let j=0;j<10;j++)c.line(bonnet,[[4.80,-.57+j*.126],[5.34,-.57+j*.126]],.006,grain,soft,.028,true);
  g.loft([[4.55,.12,.96,1.01],[4.73,.19,.99,1.04],[5.08,.18,1.01,1.06],[5.33,.13,1.025,1.075],[5.55,.015,1.035,1.08]].map(([d,w,b,t])=>({z:dz(d),w,bot:b,top:t,e:3.3})),{seg:c.close?16:8,sub:1,c:board,m:soft});
  if(c.close){for(let j=-1;j<=1;j++)rod([[j*.051,1.065,4.85],[j*.028,1.084,5.30],[0,1.083,5.50]],.006,pink?lin('#ef7b39'):steel,pink?soft:METAL,5);}
  // Exact physical hood break, front end lifts around firewall.
  if(c.hi)c.twin(()=>c.line(bonnet,[[.18,.57],[.29,.68],[1.67,.70],[1.77,.61],[1.77,0]],.005,tint(c.paint,.22),seal,.012,true));
 };
 const dayArt=green=>c=>{E['100-daytona-16742'](c);const {g,hi,dz}=c;const rim=lin(green?'#dfd311':'#e7e6df');
  // The display spare under the rear window is seen through original clear glass.
  if(hi){g.lathe([0,.865,dz(3.59)],[[.145,-.035],[.22,-.035],[.235,-.015],[.235,.025],[.215,.039],[.15,.039]],{axis:'y',segs:30,c:black,m:C(.68,.01,.12)});
  g.lathe([0,.90,dz(3.59)],[[.153,-.005],[.153,.007],[.125,.012],[.03,.012],[.001,.012]],{axis:'y',segs:24,c:rim,m:C(.40,.10,.35)});
  for(let j=0;j<6;j++){const a=j*Math.PI/3, x=.10*Math.cos(a),d=3.59+.10*Math.sin(a);g.lathe([x,.915,dz(d)],[[.027,0],[.025,.004],[.001,.004]],{axis:'y',segs:12,c:black,m:C(.6)});}
  }
  // Two dark bonnet ports seen on the physical casting and small auxiliary lamps.
  c.twin(()=>{c.blob(c.bonnet,[[.76,.30,.33],[.90,.30,.33],[1.02,.31,.30]],black,grille,.012,{n:hi?12:6,across:3,r0:.004,r1:.008});
  const p=c.prow(.43,.36,.031);shop(c).lamp([p[0],p[1],p[2]-c.G.z0],[0,0,-1],.050,{c:lin('#dddeda'),m:LENS,out:.014,bucket:.017,ring:steel});
  c.line(c.side,[[1.42,.53],[1.42,.65]],.023,black,seal,.016,true);
  c.blob(c.stern,[[.65,.29,.50],[.72,.30,.62],[.77,.38,.60]],black,grille,.016,{n:hi?13:7,across:3,r0:.018,r1:.014});
  });
 };
 const elArt=c=>{B['100-21694-el59'](c);const {box,rod}=shop(c),{hi,g}=c;
  box(0,.21,5.26,.08,.075,.13,black,C(.62));rod([[0,.22,5.29],[0,.22,5.36]],.024,black,C(.62),hi?9:5);
  // Correct actual full-width chromed rectilinear grille and double bumper.
  const panel=range(hi?24:12,t=>{const x=-.81+1.62*t;return [c.front(x,.39,.031),c.front(x,.65,.031)];});
  grid(g,panel,steel,CHROME,true);
  for(const y of [.405,.476,.548,.617])tube(c,c.front,range(hi?22:10,t=>{const x=-.81+1.62*t;return [x,y+.025*(x/.81)**2];}),.010,black,grille,.035);
  const nn=hi?15:7;for(let j=0;j<nn;j++){const x=-.79+1.58*j/(nn-1);tube(c,c.front,[[x,.416],[x,.624]],.006,steel,CHROME,.039);}
  const bar=(f,y,r=.025)=>tube(c,f,range(hi?24:12,t=>{const x=-.84+1.68*t;return[x,y+.033*(x/.84)**4];}),r,steel,CHROME,.035);
  bar(c.front,.34,.034);bar(c.front,.29,.027);bar(c.rear,.31,.038);
  c.twin(()=>{tube(c,c.prow,[[.18,.71],[.52,.71],[.82,.68]],.012,steel,CHROME,.036);});
 
 };
 return {'100-20280-pink':woodArt(true),'100-20280-red':woodArt(false),'100-22051-green':dayArt(true),'100-22051-red':dayArt(false),'100-26791-black':elArt,'100-26791-red':elArt};
}
export function openers(kit,more){
 const E=eo(kit,more),B=bo(kit,more),{C,CHROME,METAL,lin,pair}=kit,{lid}=more,{shop}=clubTools(kit);
 const wood=(c,p)=>{const {bonnet,g}=c,{box,rod,drum}=shop(c),steel=lin('#d2d4d0'),dark=lin('#252627'),b=1.77,w=.69;
  lid(c,p,{outline:[[0,.19],[w*.79,.19],[w,.33],[w,b-.12],[w*.87,b],[0,b]],hinge:[7,0,bonnet(b,0)[1],b],floor:.28,narrow:.55,depth:.061});
  const y=Math.min(...[.53,.70,1.01,1.37,1.56].flatMap(d=>[0,.20,.30].map(x=>bonnet(d,x)[1])))-.085;
  box(0,y-.18,.96,.43,.28,.90,dark,METAL);pair(g,()=>{box(.18,y-.01,.97,.20,.10,.70,steel,CHROME);for(let j=0;j<4;j++)rod([[.21,y-.02,.67+j*.15],[.37,y-.11,.71+j*.15],[.42,y-.17,.79+j*.15]],.019,steel,CHROME,8);});drum([0,y+.055,.92],'y',[[.13,0],[.13,.027],[.001,.035]],steel,CHROME,16);
 };
 return {'100-20280-pink':wood,'100-20280-red':wood,'100-22051-green':alias(E['100-daytona-16742'],'100-daytona-16742'),'100-22051-red':alias(E['100-daytona-16742'],'100-daytona-16742'),'100-26791-black':alias(B['100-21694-el59'],'100-21694-el59'),'100-26791-red':alias(B['100-21694-el59'],'100-21694-el59')};
}
export const pack={shapes,wheels,features,openers};
