// Five period Preferred 100% editions. Same proven H1 and AMX tools;
// independent 1968 Cougar body profile, roof vinyl and compact hood bay.
import {pack as D} from './road100-99-c.js?v=1';
import {clubTools} from './roadclub.js?v=5';
import {STRIDE} from './mesh.js?v=4';
const u=t=>Math.max(0,Math.min(1,t)),s=t=>u(t)**2*(3-2*u(t)),mix=(a,b,t)=>a+(b-a)*t,B=(x,w)=>Math.exp(-((x/w)**2));
const cougar={
 front:1.03,length:4.82,eye:.20,fairing:.065,crisp:.012,clearance:.029,ownDoors:true,fan:30,columns:15,shoulder:[.083,.069],sill:.175,well:.55,flare:[0,.55,.63],
 cuts:[[0,.03,.06,.10,.17,.24,.33,.44,.56,.68,.78,.87,.94,1],[0,.08,.18,.30,.45,.60,.75,.88,1]],
 body:[[0,.616,.625,.82],[.07,.677,.692,.89],[.20,.739,.76,.94],[.50,.796,.818,.967],[.78,.817,.841,.975],[1.03,.824,.855,.966],[1.35,.828,.851,.938],[1.65,.839,.848,.92],[1.96,.844,.852,.903],[2.26,.856,.864,.905],[2.59,.864,.871,.911],[2.91,.869,.887,.933],[3.20,.875,.908,.967],[3.53,.881,.924,.976],[3.85,.861,.906,.973],[4.16,.826,.866,.947],[4.41,.795,.825,.918],[4.68,.767,.812,.881],[4.82,.754,.812,.843]],
 nose:[[.20,.09],[.30,.025],[.45,.0],[.59,.015],[.70,.045]],tail:[[.18,.10],[.30,.03],[.48,0],[.62,.022],[.75,.033]],sweep:[.105,.075],
 roof:[[1.72,.85],[1.91,1.09],[2.13,1.32],[2.33,1.366],[2.58,1.37],[2.78,1.36],[3.02,1.31],[3.25,1.12],[3.46,.937]],
 cabin:{a:1.68,b:2.28,c:2.95,d:3.49,base:.742,roof:.603,door:2.83,quarter:3.29,crown:.034,round:.035,trim:.020,margin:[.90,.75],blend:.16,chrome:true,paint:'#18191b',matt:true,pull:[.10,.04,-.04,-.08]},seat:2.37,trimming:['#212223','#161719',true],
 sideWidth(d,y,{w,t}){return w-.034*t*t-.022*B(d-2.31,.67)*B(y-.50,.20)+.021*B(d-3.65,.45)*B(y-.70,.14);},
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.012*B(x,.25)*s(d/.20)*s((1.60-d)/.30);}
};
cougar.body=cougar.body.map(([d,y,h,w])=>[d,y,h,w*.96]);
const H=['100-56577-orange','100-56577-silver'],U=['100-56581-orange','100-56581-red'],a='100-56580',h='100-26796',am='100-26789';
const shape=(d,trim)=>({...D.shapes[d],trimming:[trim,trim,true]});
export const shapes=Object.fromEntries([...H.map(k=>[k,{...shape(h,'#191a1a'),sill:.43,roof:[...D.shapes[h].roof.slice(0,-2),[4.49,1.95],[4.57,1.94],[4.665,1.29]],cabin:{...D.shapes[h].cabin,c:4.54,d:4.665}}]),[a,shape(am,'#1b1c1c')],...U.map(k=>[k,cougar])]);
const chrome={count:5,width:.029,lip:.024,dish:.025,twist:0,polished:true,bright:true,hub:true,tone:'#d7d8d5',cap:'#dcdcd8',taper:[1.10,.94,.98,1.18]};
export const wheels=Object.fromEntries([...H.map(k=>[k,{...D.wheels[h],count:8,tone:'#d4d5d2',cap:'#e1e1de',bright:true,matt:false,polished:true,unpolished:false,dish:.023}]),[a,{...D.wheels[am],tone:'#d6d8d5',cap:'#d5d5d2'}],...U.map(k=>[k,{...chrome,tone:'#d0d1ce',cap:'#d6d7d1'}])]);
const alias=(f,key)=>(ctx,p)=>{const k=ctx.key;ctx.key=key;try{return f(ctx,p);}finally{ctx.key=k;}};
export function features(kit){
 const {C,CHROME,METAL,LIGHT,LENS,lin,range,grid,tint,seal,grille}=kit,{shop}=clubTools(kit),Cf=D.features(kit);
 const black=lin('#151718'),silver=lin('#d7d8d6'),dark=lin('#343639'),white=lin('#ecebe4'),red=lin('#b92022'),amber=lin('#d58c22'),mat=C(.45,.04,.27);
 const panel=(c,f,x0,x1,y0,y1,col,m,l=.018)=>grid(c.g,range(c.close?18:c.hi?10:6,t=>[f(mix(x0,x1,t),y0,l),f(mix(x0,x1,t),y1,l)]),col,m,true);
 const rod=(c,f,pts,r=.012,col=silver,m=CHROME,l=.018)=>c.g.tube(pts.map(([x,y])=>f(x,y,l)),r,r,{sides:c.hi?9:5,c:col,m,up:[0,1,0]});
 const cougarFeature=c=>{const {g,G,hi,far,bonnet,side,prow,stern,dz,twin,paint,PAINT}=c,{box,rod:pipe}=shop(c);
  // Original 1968 Cougar's full-width hidden-headlamp grille (shut) and twin
  // dark red sequential taillight panels; no modern exposed quad lamps.
  panel(c,prow,-.79,.79,.48,.70,silver,CHROME,.014);panel(c,prow,-.75,.75,.51,.67,black,grille,.024);
  for(let j=0;j<(hi?15:6);j++){const x=-.72+j*1.44/(hi?14:5);rod(c,prow,[[x,.52],[x,.66]],.0045,dark,METAL,.028);}
  rod(c,prow,[[0,.49],[0,.71]],.018,silver,CHROME,.032);
  rod(c,prow,[[-.81,.42],[0,.40],[.81,.42]],.032,silver,CHROME,.020);
  twin(()=>{
   panel(c,prow,.59,.73,.34,.38,amber,LENS,.023);
   panel(c,stern,.13,.76,.50,.695,silver,CHROME,.017);panel(c,stern,.16,.73,.535,.661,red,LIGHT,.024);
   for(let j=0;j<(hi?9:4);j++){const x=.17+j*.54/(hi?8:3);rod(c,stern,[[x,.539],[x,.661]],.0055,silver,METAL,.029);}
   rod(c,side,[[1.73,.857],[1.72,.36],[3.02,.34],[3.08,.865]],.005,tint(paint,.27),seal,.010);
   rod(c,side,[[2.77,.798],[2.96,.798]],.010,silver,CHROME,.018);
   // Four small black side exit pipes under the door visible on exact loose model.
   for(let i=0;i<4;i++){const d=2.24+i*.15;pipe([[.64,.23,d-.03],[.85,.19,d],[.927,.185,d+.03]],.023,black,METAL,hi?9:5);pipe([[.918,.186,d+.027],[.935,.184,d+.033]],.023,dark,METAL,hi?9:5);}
   if(!far)rod(c,side,[[1.74,.25],[3.03,.25]],.010,black,mat,.013);
   // Dual raised molded hood ribs on the actual photo; no bolted-on blower.
   if(!far)for(const x of [.28,.40])rod(c,bonnet,[[.28,x],[.42,x],[1.30,x],[1.48,x]],.010,paint,PAINT,.014);
  });
  rod(c,stern,[[-.81,.407],[0,.382],[.81,.407]],.031,silver,CHROME,.020);
  panel(c,stern,-.15,.15,.431,.51,black,mat,.020);
  // Subtle rear deck kick on this modified diecast's small spoiler.
  grid(g,range(hi?18:8,t=>{const x=mix(-.70,.70,t),h=.055*Math.sqrt(Math.max(0,1-(x/.72)**2));return [bonnet(4.43,x,.008),bonnet(4.59,x,.040+h),bonnet(4.74,x,.048+h),bonnet(4.77,x,.018)];}),paint,PAINT,true);
  // Preserve declared bumper-to-bumper envelope at every LOD; a smooth small
  // inward end correction does not touch the wheels or the hinge axes.
  for(let i=0;i<g.n;i++){let k=i*STRIDE,d=g.v[k+2]-G.z0;if(g.v[k+16]!==0)continue;const t=d<.30?u((.30-d)/.30):d>G.L-.30?u((d-G.L+.30)/.30):0;if(t===0)continue;
   g.v[k+2]+=(d<.30?.025:-.025)*s(t);const der=1-.025*6*t*(1-t)/.30,z=g.v[k+5]/der,l=Math.hypot(g.v[k+3],g.v[k+4],z);g.v[k+3]/=l;g.v[k+4]/=l;g.v[k+5]=z/l;
  }
 };
 const amxFeature=c=>{
  const {g,hi,far,bonnet,side,prow,stern,dz,twin,paint,PAINT}=c;
  panel(c,prow,-.62,.62,.421,.594,silver,CHROME,.012);panel(c,prow,-.59,.59,.443,.571,black,grille,.019);
  for(let j=0;j<(hi?6:3);j++){const y=.45+j*.113/(hi?5:2);rod(c,prow,[[-.55,y],[.55,y]],.006,dark,METAL,.024);}
  rod(c,prow,[[-.77,.32],[0,.30],[.77,.32]],.030,silver,CHROME,.017);
  rod(c,stern,[[-.72,.36],[0,.35],[.72,.36]],.023,silver,CHROME,.015);
  twin(()=>{
   c.blob(prow,range(hi?12:6,t=>{const x=.68+(t*2-1)*.08,y=.54,h=.082*Math.sqrt(Math.max(.003,1-(t*2-1)**2));return [x,y-h,y+h];}),white,LENS,.021,{n:hi?14:6,across:4,r0:.008,r1:.008,rim:[.006,silver,CHROME,.018]});
   panel(c,prow,.62,.75,.353,.383,amber,LENS,.020);
   panel(c,stern,.49,.70,.60,.68,silver,CHROME,.014);panel(c,stern,.515,.68,.616,.665,red,LIGHT,.022);
   rod(c,side,[[1.55,.84],[1.57,.32],[2.81,.32],[2.85,.86]],.0046,tint(paint,.31),seal,.010);
   rod(c,side,[[2.61,.812],[2.76,.812]],.009,silver,CHROME,.017);
  });
  // Actual 390 hood uses two low molded ramps, not separate exposed engines.
  const y=bonnet(1.03,0)[1];g.loft([[.75,.11,.0,.04],[.85,.19,.0,.08],[1.17,.18,.0,.07],[1.34,.11,.0,.02]].map(([d,w,b,t])=>({z:dz(d),w,bot:y+b-.01,top:y+t,e:3.4})),{seg:hi?15:8,sub:1,c:paint,m:PAINT});
  if(!far)rod(c,bonnet,[[.80,-.073],[.80,.073]],.012,black,mat,.034);
 };
 const hummer=c=>{const start=c.g.i.length;alias(Cf[h],h)(c);
  // Remove the donor's rear glass overlay only, retaining its opaque rear shell.
  const keep=c.g.i.slice(0,start);for(let t=start;t<c.g.i.length;t+=3){let tri=c.g.i.slice(t,t+3),k=tri[0]*STRIDE,d=tri.reduce((v,j)=>v+c.g.v[j*STRIDE+2]-c.G.z0,0)/3;
   if(c.g.v[k+9]===kit.GLASS[0]&&d>4.30)continue;keep.push(...tri);}c.g.i=keep;

  const {g,hi,far,pane,rail,bonnet,screen,paint,PAINT,twin,side,stern}=c;
  // Authentic squared-off diecast hood vents, and heavy steel guard stays fixed.
  if(!far)for(let i=0;i<(hi?10:5);i++){const d=.35+i*.049;rod(c,bonnet,[[d,-.23],[d,.23]],.012,black,mat,.026);}
  // Real H1 has smaller, inset rectangular glazing and thick stamped door frames.
  if(pane&&rail)twin(()=>{
   const win=(d,y,l)=>{const q=pane(d,y);q[0]+=l;return q;};
   grid(g,range(hi?24:10,t=>{const d=mix(1.64,4.51,t),top=rail(d)[1],low=bonnet(d,.84)[1];return [win(d,low+.004,.018),win(d,Math.min(low+.14,top-.15),.018)];}),paint,PAINT,true);
   grid(g,range(hi?24:10,t=>{const d=mix(1.65,4.49,t),top=rail(d)[1];return [win(d,top-.11,.018),win(d,top-.015,.018)];}),paint,PAINT,true);
   if(hi){for(const d of [1.94,2.73,3.59]){
    rod(c,side,[[d-.07,1.17],[d+.075,1.17]],.012,tint(paint,.50),mat,.019);
    for(const y of [.71,1.14])panel(c,side,d-.34,d-.27,y,y+.042,tint(paint,.74),METAL,.018);
   }}
  });
  // Tiny twin rear cargo windows are almost black on the orange and silver toys.
  if(screen){const f=(t,u,l=.010)=>{const p=screen(2,t,u);p[2]+=l;return p;};
   twin(()=>{grid(g,range(hi?9:5,t=>range(hi?8:4,q=>f(mix(.37,.72,t),mix(.17,.49,q),.012))),black,C(.30,.04,.55),true);
    if(hi){panel(c,stern,.72,.82,.86,1.09,black,mat,.027);panel(c,stern,.745,.795,.884,1.035,red,LIGHT,.031);rod(c,stern,[[.07,.70],[.07,1.04]],.008,tint(paint,.43),mat,.016);}
   });
  }
 };
 return Object.fromEntries([...H.map(k=>[k,hummer]),[a,amxFeature],...U.map(k=>[k,cougarFeature])]);
}
export function openers(kit,more){const Co=D.openers(kit,more),{lid,tools}=more,{lin,C,CHROME,METAL,pair}=kit;
 const cougarOpen=(c,p)=>{const {box,rod,drum}=tools(c),hinge=[7,0,c.bonnet(1.57,0)[1],1.57],black=lin('#18191b'),silver=lin('#c9cac8'),iron=lin('#505252'),blue=lin('#35526d');
  lid(c,p,{outline:[[0,.12],[.54,.12],[.67,.30],[.69,1.36],[.61,1.55],[0,1.55]],hinge,floor:.32,narrow:.59,depth:.054,carry:([x,y,d])=>d>.20&&d<1.50&&Math.abs(x)<.68&&y>c.bonnet(d,x)[1]-.02,lining:[black,C(.56)]});
  const d=.92,Y=.60;
  box(0,.42,d,.40,.24,.70,blue,C(.48,.1,.28));pair(c.g,()=>{box(.23,Y,d,.23,.15,.59,silver,CHROME);for(let j=0;j<4;j++)rod([[.27,Y-.02,d-.22+j*.14],[.40,.46,d-.22+j*.14],[.43,.36,d-.20+j*.14]],.026,iron,METAL,9);});
  box(0,Y+.06,d,.30,.10,.34,iron,METAL);drum([0,Y+.10,d],'y',[[.14,-.014],[.16,0],[.16,.047],[.001,.055]],silver,CHROME,20);
  box(0,.48,.28,.70,.26,.09,black,C(.55));pair(c.g,()=>rod([[.29,.65,.63],[.41,.60,.43],[.36,.50,.32]],.026,black,C(.55),9));
 };
 return Object.fromEntries([...H.map(k=>[k,alias(Co[h],h)]),[a,alias(Co[am],am)],...U.map(k=>[k,cougarOpen])]);
}
export const pack={shapes,wheels,features,openers};
