// Exact 1999 collector 930 body and five verified same-tool physical variants.
// Geometry follows loose-model evidence, not digital-card illustrations or the RLC 930's custom kit.
import {pack as J} from './road100-99-b.js?v=1';
import {pack as F} from './road100-early-c.js?v=1';
import {clubTools} from './roadclub.js?v=5';
import {STRIDE} from './mesh.js?v=4';
const u=t=>Math.max(0,Math.min(1,t)),s=t=>u(t)**2*(3-2*u(t)),mix=(a,b,t)=>a+(b-a)*t,B=(x,w)=>Math.exp(-((x/w)**2));
const porsche={
 front:.935,length:4.25,thin:true,eye:.20,fairing:.055,crisp:.012,clearance:.026,ownDoors:true,fan:31,columns:16,shoulder:[.104,.070],sill:.16,well:.55,flare:[0,.55,.63],
 cuts:[[0,.025,.05,.08,.12,.19,.27,.37,.48,.60,.71,.81,.90,.96,1],[0,.08,.18,.30,.45,.60,.75,.88,1]],
 body:[[0,.45,.49,.76],[.09,.50,.58,.80],[.22,.53,.69,.82],[.40,.56,.77,.845],[.65,.60,.82,.855],[.935,.65,.83,.854],[1.18,.692,.83,.82],[1.40,.735,.82,.795],[1.61,.765,.812,.788],[1.90,.80,.825,.790],[2.25,.817,.831,.795],[2.57,.837,.858,.822],[2.85,.86,.891,.87],[3.15,.858,.881,.90],[3.36,.822,.849,.91],[3.60,.752,.77,.89],[3.82,.674,.708,.858],[4.05,.598,.634,.81],[4.25,.53,.582,.76]],
 nose:[[.18,.10],[.29,.045],[.40,.015],[.48,0],[.55,.04],[.67,.10]],tail:[[.18,.10],[.30,.025],[.45,.004],[.58,.015],[.67,.065]],sweep:[.17,.115],
 roof:[[1.35,.80],[1.52,1.006],[1.75,1.205],[1.96,1.285],[2.18,1.316],[2.39,1.30],[2.62,1.245],[2.86,1.10],[3.06,.997],[3.30,.853]],
 cabin:{a:1.33,b:1.93,c:2.58,d:3.35,base:.686,roof:.54,door:2.47,quarter:3.06,crown:.034,round:.093,trim:.019,margin:[.91,.77],blend:.27,chrome:false,pull:[.11,.04,-.04,-.08],taper:.22,oval:.20},seat:2.17,trimming:['#202123','#191a1b',true],
 shoulderAt(d){const f=B(d-.52,.59),r=B(d-3.29,.63);return [.094+.086*f+.067*r,.067+.065*f+.047*r];},
 sideWidth(d,y,{w,t}){return w-.045*t*t+.022*B(d-.91,.40)*B(y-.55,.22)+.023*B(d-3.29,.45)*B(y-.58,.22);},
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)-.019*B(d-.65,.74)*B(x,.22)+.031*B(d-.46,.44)*B(Math.abs(x)-.59,.115);}
};
const P=['100-56575-silver','100-56575-yellow'],X=['100-56578-red','100-56578-silver'],FB=['100-56579-blue','100-56579-green'];
const jk='100-22320-xke',jr='100-22320-xkr',fk='100-firebird-22055-green';
const recolorShape=(shape,trim)=>({...shape,trimming:[trim,trim,true]});
export const shapes=Object.fromEntries([...P.map(k=>[k,porsche]),...X.map(k=>[k,{...recolorShape(J.shapes[jk],'#202123'),cabin:{...J.shapes[jk].cabin,chrome:true}}]),['100-56576',recolorShape(J.shapes[jr],'#a58c73')],...FB.map(k=>[k,{...F.shapes[fk],trimming:['#17191b','#17191b',true]}])]);
const mag={count:5,width:.025,lip:.026,dish:.018,twist:0,polished:true,bright:true,hub:true,tone:'#d6d7d4',cap:'#dfdfdd',holes:[.125,.026],taper:[1.1,.95,.96,1.15]};
export const wheels=Object.fromEntries([...P.map(k=>[k,{...mag,width:.019,lip:.021,dish:.035,holes:[.125,.039],taper:[1.02,.83,.90,1.18]}]),...X.map(k=>[k,{...J.wheels[jk],tone:'#d8d8d5',cap:'#e4e4df'}]),['100-56576',{...J.wheels[jr],tone:'#dadbd8'}],...FB.map(k=>[k,{...F.wheels[fk],...mag,holes:[.104,.030],dish:.025}])]);
const alias=(f,k)=>(c,p)=>{const old=c.key;c.key=k;try{return f(c,p);}finally{c.key=old;}};
export function features(kit){
 const {C,CHROME,METAL,LIGHT,LENS,lin,range,grid,tint,seal,grille}=kit,{shop,letters,turned,spin}=clubTools(kit),Jf=J.features(kit),Ff=F.features(kit);
 const black=lin('#151619'),deep=lin('#090b0d'),silver=lin('#d4d5d2'),red=lin('#c61c20'),amber=lin('#d89029'),white=lin('#f0efea'),mat=C(.48,.05,.30);
 const panel=(c,f,x0,x1,y0,y1,col,m,l=.018)=>grid(c.g,range(c.close?18:c.hi?10:6,t=>[f(mix(x0,x1,t),y0,l),f(mix(x0,x1,t),y1,l)]),col,m,true);
 const rod=(c,f,pts,r=.012,col=black,m=mat,l=.014)=>c.g.tube(pts.map(([x,y])=>f(x,y,l)),r,r,{sides:c.hi?10:5,c:col,m,up:[0,1,0]});
 const pFeatures=c=>{const {g,G,S,hi,hero,far,close,paint,PAINT,twin,bonnet,side,prow,stern,dz}=c,{lamp,box,rod:pipe}=shop(c);
  // The loose physical castings show smoke-grey, not blue, glazing. Use
  // the existing per-edition tint opt-in and leave other car windows alone.
  const tintGlass=lin('#4a4c4e');
  for(let o=0;o<g.v.length;o+=STRIDE)if(g.v[o+9]===kit.GLASS[0]){
   for(let j=0;j<3;j++)g.v[o+6+j]=tintGlass[j];
   g.v[o+11]=.86;
  }
  // The original stock 930's upright lamp bowls and raised outer fenders, not the RLC slantnose.
  twin(()=>{
   // The molded 67 mm wing swells gently into the optics. As on the NFT
   // 911, sample all rings on the same curved casting surface rather than
   // adding a second tubular housing: otherwise a floating barrel or a
   // tangent bezel visibly interrupts the shoulder.
   const n=hero?36:close?23:hi?14:8;
   const lens=(r,h,a)=>bonnet(.207+.80*r*Math.sin(a),.610+r*Math.cos(a),h);
   spin(g,lens,[[.102,-.002],[.096,.005],[.091,.007],[.086,.007]],n,paint,PAINT);
   spin(g,lens,[[.086,.006],[.081,.012],[.073,.011]],n,silver,METAL);
   spin(g,lens,[[.073,.011],[.055,.017],[.001,.021]],n,c.key===P[1]?white:silver,LENS);
   panel(c,prow,.48,.73,.36,.415,amber,LENS,.020);panel(c,prow,.42,.47,.35,.427,black,grille,.023);
   rod(c,side,[[1.43,.79],[1.42,.34],[2.38,.32],[2.46,.80]],.0045,tint(paint,.26),seal,.011);
   rod(c,side,[[2.23,.735],[2.37,.735]],.011,black,mat,.016);
   // Real black rising stoneguards ahead of the rear wheel and thin rocker.
   grid(g,range(hi?19:7,t=>{const d=mix(1.33,2.77,t),q=s((d-2.43)/.34);return [side(d,.23,.012),side(d,.275+.24*q,.013)];}),black,mat,true);
   if(!far){
    const m=[.82,.94,1.61];pipe([[.69,.855,1.65],[.75,.91,1.62],[.79,.94,1.61]],.018,paint,PAINT,hi?8:5);
    g.loft([[-.07,.10],[-.035,.16],[.04,.15]].map(([d,w])=>({x:m[0],z:dz(m[2]+d),w,bot:.898,top:.980,e:3.3})),{seg:hi?14:8,sub:1,c:paint,m:PAINT});
   }
  });
  const fascia=(f,profile,col,M,l)=>c.blob(f,profile,col,M,l,{n:hero?28:close?16:hi?9:7,across:hero?4:close?3:2,r0:.009,r1:.009});
  // Body-colored impact bumpers with their narrow black rubber inserts,
  // continuous red reflector and two separate black rear bumper blocks.
  fascia(prow,[[-.75,.26,.333],[-.4,.252,.333],[0,.248,.325],[.4,.252,.333],[.75,.26,.333]],paint,PAINT,.020);
  rod(c,prow,[[-.73,.35],[0,.327],[.73,.35]],.011,black,mat,.021);
  fascia(prow,[[-.50,.267,.296],[-.25,.267,.303],[.25,.267,.303],[.50,.267,.296]],black,grille,.024);
  fascia(stern,[[-.74,.27,.42],[-.40,.26,.415],[0,.255,.406],[.40,.26,.415],[.74,.27,.42]],paint,PAINT,.022);
  fascia(stern,[[-.77,.478,.531],[-.55,.467,.537],[0,.468,.537],[.55,.467,.537],[.77,.478,.531]],red,LIGHT,.022);
  twin(()=>fascia(stern,[[.22,.314,.402],[.30,.308,.408],[.47,.308,.408],[.54,.314,.402]],black,mat,.032));
  panel(c,stern,-.155,.155,.30,.397,silver,METAL,.025);
  if(close&&c.screen){
   for(const k of [0,2]){
    const edge=k===0?.895:.762,face=(t,u)=>{const a=c.screen(k,t,u);return [a[0],a[1]+.0045,a[2]+(k===0?-.003:.003)];};
    for(const t of [.035,.965])g.tube(range(hero?19:11,q=>face(t,mix(-edge,edge,q))),.009,.009,{sides:hero?7:5,c:black,m:mat,up:[0,1,0]});
    for(const u of [-edge,edge])g.tube(range(hero?19:11,q=>face(mix(.035,.965,q),u)),.009,.009,{sides:hero?7:5,c:black,m:mat,up:[0,1,0]});
   }
   // Molded horizontal lines are evident in both loose rear views.
   // Trace the actual curved rear pane, not a floating planar texture.
   for(let j=0;j<(hero?9:6);j++){
    const t=.20+j*(hero?.071:.113);
    g.tube(range(hero?18:9,q=>{const p=c.screen(2,t,mix(-.73,.73,q));return [p[0],p[1]+.0035,p[2]+.004];}),.0025,.0025,{sides:5,c:lin('#697070'),m:mat,up:[0,1,0]});
   }
  }
  // Rear whale-tail is a single sculpted engine lid with black rubber perimeter.
  // The complete separate spoiler range moves with the documented rear hinge.
  c.tail=[g.i.length];
  const W=.585,w=t=>mix(.45,W,s((t-.02)/.24))-.025*s((t-.83)/.17);
  const tail=(t,x,l=0)=>{const X=x*w(t),d=mix(3.26,4.16,t)-.07*x*x*s(t);return [X,mix(.811,.970,s(t))+.033*x*x-.023*Math.sin(Math.PI*t)+l,dz(d)];};
  const n=hero?20:close?17:hi?10:7,m=hero?17:close?14:hi?8:6;
  // A short cast root joins the forward spoiler to the rear deck. The root
  // is part of the same moving engine lid range.
  grid(g,range(n,t=>range(m,z=>{const q=mix(-1,1,z),a=tail(t*.26,q,-.054);const d=a[2]-G.z0,base=bonnet(d,a[0])[1]-.015;return [a[0],mix(base,a[1],t),a[2]];})),paint,PAINT,true);
  grid(g,range(n,t=>range(m,z=>tail(t,z*2-1))),paint,PAINT,true);
  grid(g,range(n,t=>range(m,z=>tail(t,z*2-1,-.055))),black,mat,true);
  for(const q of [-1,1])grid(g,range(n,t=>[tail(t,q),tail(t,q,-.055)]),black,mat,true);
  grid(g,range(m,t=>[tail(1,t*2-1),tail(1,t*2-1,-.055)]),black,mat,true);
  // Black inset cooling grille with densely spaced slats, and a solid rubber rim.
  grid(g,range(close?15:hi?9:6,t=>range(close?15:hi?8:5,z=>tail(mix(.23,.86,t),mix(-.78,.78,z),.010))),deep,grille,true);
  if(hi)for(let j=0;j<(close?13:6);j++){const t=.245+j*(close?.046:.098);g.tube(range(10,z=>tail(t,mix(-.76,.76,z),.019)),.006,.006,{sides:5,c:black,m:mat,up:[0,1,0]});}
  for(const q of [-1,1])g.tube(range(hi?24:8,t=>tail(t,q,.008)),.020,.020,{sides:hi?8:5,c:black,m:mat,up:[0,1,0]});
  for(const t of [0,1])g.tube(range(hi?17:9,z=>tail(t,z*2-1,.014)),.022,.022,{sides:hi?8:5,c:black,m:mat,up:[0,1,0]});
  c.tail.push(g.i.length);
  if(!far){rod(c,bonnet,[[1.34,-.56],[1.34,.56]],.0033,tint(paint,.39),seal,.010);rod(c,bonnet,[[3.22,-.57],[3.22,.57]],.0045,tint(paint,.35),seal,.012);twin(()=>rod(c,bonnet,[[3.22,.56],[3.62,.59],[4.13,.54]],.0045,tint(paint,.35),seal,.011));}
  pipe([[-.49,.22,3.95],[-.49,.22,4.22]],.028,silver,CHROME,hi?10:6);
 };
 const stripOldFrontLenses=(c,start)=>{const g=c.g,n=g.i.length,keep=g.i.slice(0,start);
  for(let t=start;t<n;t+=3){const tri=g.i.slice(t,t+3),o=tri[0]*STRIDE,m=g.v[o+9],d=tri.reduce((v,j)=>v+g.v[j*STRIDE+2]-c.G.z0,0)/3,y=tri.reduce((v,j)=>v+g.v[j*STRIDE+1],0)/3;
   if(m===LENS[0]&&d<.65&&y>.45)continue;keep.push(...tri);
  }g.i=keep;
 };
 const xkr=c=>{const start=c.g.i.length;alias(Jf[jr],jr)(c);stripOldFrontLenses(c,start);
  const oval=(f,x,y,w,h,col,m,l=.022)=>c.blob(f,range(c.hi?12:6,t=>{const q=2*t-1;return [x+w*q,y-h*Math.sqrt(Math.max(.002,1-q*q)),y+h*Math.sqrt(Math.max(.002,1-q*q))];}),col,m,l,{n:c.hi?12:6,across:3,r0:.006,r1:.006});
  // Exact red edition: silver oval lenses end at the front fascia, white reverse bands on tail.
  c.twin(()=>{oval(c.prow,.62,.52,.105,.047,white,LENS,.018);oval(c.stern,.66,.68,.13,.028,white,LENS,.028);});
  oval(c.prow,0,.31,.28,.062,black,grille,.019);
  if(c.hi)rod(c,c.prow,[[-.22,.311],[.22,.311]],.008,silver,METAL,.025);
 };
 const xke=c=>{const start=c.g.i.length;alias(Jf[jk],jk)(c);stripOldFrontLenses(c,start);
  c.twin(()=>{c.blob((x,d,l)=>c.bonnet(d,x,l),[[.43,.255,.364],[.48,.19,.44],[.57,.167,.47],[.63,.21,.42],[.67,.275,.35]],white,LENS,.016,{n:c.hi?15:8,across:4,r0:.009,r1:.009,rim:[.0055,silver,CHROME,.015]});});
  c.twin(()=>{if(c.hi){rod(c,c.prow,[[.22,.277],[.44,.270],[.61,.29]],.012,silver,CHROME,.028);rod(c,c.stern,[[.20,.31],[.46,.31],[.62,.35]],.013,silver,CHROME,.022);panel(c,c.prow,.51,.60,.278,.315,amber,LENS,.022);}});
 };
 const map=[['#a6292c','#141616'],['#939558','#232426'],['#7e8048','#171819'],['#b5ad70','#c6c7c4']].map(([a,b])=>[lin(a),lin(b)]);
 const fb=c=>{const n=c.g.n;alias(Ff[fk],fk)(c);for(let i=n;i<c.g.n;i++){const o=i*STRIDE+6;for(const [a,b] of map)if(a.every((x,j)=>Math.abs(x-c.g.v[o+j])<1e-6))for(let j=0;j<3;j++)c.g.v[o+j]=b[j];}c.twin(()=>{if(c.close)for(let j=0;j<2;j++){const y=.48+j*.09;rod(c,c.stern,[[.37,y-.025],[.73,y-.025],[.73,y+.025],[.37,y+.025],[.37,y-.025]],.007,silver,CHROME,.022);}});};
 return Object.fromEntries([...P.map(k=>[k,pFeatures]),...X.map(k=>[k,xke]),['100-56576',xkr],...FB.map(k=>[k,fb])]);
}
export function openers(kit,more){
 const {lin,C}=kit,{lid,flatSix,tools,moving}=more,Jo=J.openers(kit,more),Fo=F.openers(kit,more);
 const rear=(c,p)=>{const {g}=c,[t0,t1]=c.tail,hinge=[7,0,.827,3.24],{rod}=tools(c);
  lid(c,p,{outline:[[0,3.235],[.55,3.235],[.61,3.48],[.58,3.85],[.52,4.15],[0,4.15]],hinge,floor:.355,narrow:.51,depth:.058,carry:(_,t)=>t>=t0&&t<t1});
  const n=g.n;flatSix({...c,dz:d=>c.dz(d+.04)},{shroud:lin('#303338'),finish:C(.49,.06,.22),fan:lin('#969898')});
  for(let i=n;i<g.n;i++)g.v[i*STRIDE+1]-=.17;
  moving(c,hinge,()=>{for(const x of [-.46,.46])rod([[x,.80,3.34],[x,.72,3.70]],.009,lin('#292b2d'),C(.55),6);});
 };
 return Object.fromEntries([...P.map(k=>[k,rear]),...X.map(k=>[k,alias(Jo[jk],jk)]),['100-56576',alias(Jo[jr],jr)],...FB.map(k=>[k,alias(Fo[fk],fk)])]);
}
export const pack={shapes,wheels,features,openers};
