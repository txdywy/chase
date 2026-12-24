// Ten individually photo-verified Preferred 2003 variants. Original toy castings, not mainline or OEM CAD.
import {clubTools} from './roadclub.js?v=5';
import {pack as D} from './road100-early-d.js?v=1';
import {pack as B} from './road100-early-b.js?v=1';
import {pack as C} from './road100-early-c.js?v=1';
import {pack as A} from './road100-99-a.js?v=1';
const u=t=>Math.max(0,Math.min(1,t)),s=t=>u(t)**2*(3-2*u(t)),mix=(a,b,t)=>a+(b-a)*t,G=(x,r)=>Math.exp(-((x/r)**2));
const P=o=>({fairing:.055,crisp:.009,clearance:.025,ownDoors:true,fan:27,columns:15,shoulder:[.085,.065],sill:.17,well:.55,flare:[0,.54,.66],cuts:[[0,.035,.075,.14,.23,.32,.42,.52,.63,.74,.85,.94,1],[0,.10,.22,.38,.54,.70,.84,.94,1]],...o});
const cab=(a,b,c,d,base,roof,door,quarter,more={})=>({a,b,c,d,base,roof,door,quarter,crown:.028,round:.035,trim:.017,margin:[.88,.77],blend:.20,pull:[.11,.035,-.035,-.05],chrome:true,...more});
// Same collector Camaro family, no later Pro Street slicks or exposed engine.
const cam={...D.shapes['100-24060'],cabin:{...D.shapes['100-24060'].cabin,quarter:3.22,door:2.70,round:.023,margin:[.88,.81]},bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.043*G(x,.24)*s((d-.23)/.25)*s((1.53-d)/.22);}};
const cuda={...A.shapes['100-20282-gold'],roof:[[1.73,.98],[1.91,1.16],[2.11,1.34],[2.27,1.44],[2.45,1.46],[2.67,1.46],[2.82,1.44],[3.03,1.39],[3.25,1.27],[3.50,1.12],[3.76,1.02]],cabin:{...A.shapes['100-20282-gold'].cabin,paint:'#202123',cap:'#202123',matt:true,pillarless:false,door:2.76,quarter:3.49,taper:.50,slant:true,round:.032,chrome:true},trimming:['#17181a','#202123',true],bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.047*(1-s((x-.29)/.085))*s((d-.76)/.18)*s((1.40-d)/.16);}};
const vip={...B.shapes['100-viper-16742'],body:B.shapes['100-viper-16742'].body.map(([d,y,h,w])=>{const f=G(d-.74,.70);return [d,y+.019*f,h-.060*f,w];}),cabin:{...B.shapes['100-viper-16742'].cabin,chrome:false,quarter:3.28},shoulderAt:d=>[.10+.048*G(d-.99,.64)+.053*G(d-3.76,.70),.075+.033*G(d-.99,.64)+.038*G(d-3.76,.74)],bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.022*G(x,.34)*s(d/.26)*s((1.64-d)/.32)-.018*G(x-.44,.18)*G(d-.98,.40);}};
const bird={...C.shapes['100-superbird-20286-green'],cabin:{...C.shapes['100-superbird-20286-green'].cabin}};
const ram=P({front:.95,length:5.38,eye:.23,sill:.30,well:.56,shoulder:[.105,.077],arches:[[.35,.01,0,1],[.37,.01,0,1]],
 body:[[0,.85,.98,.81],[.08,.94,1.06,.91],[.28,1.07,1.18,.96],[.55,1.14,1.27,.988],[.95,1.23,1.34,1.00],[1.40,1.24,1.32,.975],[1.77,1.26,1.30,.955],[2.08,1.27,1.29,.948],[2.43,1.28,1.30,.962],[2.75,1.27,1.29,.977],[3.04,1.27,1.29,.981],[3.50,1.28,1.30,.996],[4.00,1.29,1.30,.999],[4.25,1.29,1.30,1.00],[4.74,1.28,1.28,.989],[5.14,1.26,1.26,.953],[5.38,1.23,1.24,.88]],
 nose:[[.36,.10],[.54,.025],[.87,0],[1.19,.02]],tail:[[.35,.11],[.57,.03],[.93,0],[1.22,.02]],sweep:[.08,.05],
 roof:[[1.69,1.27],[1.85,1.48],[2.01,1.73],[2.19,1.90],[2.32,1.95],[2.51,1.965],[2.73,1.965],[2.87,1.93],[2.97,1.84],[3.03,1.30]],
 cabin:cab(1.67,2.23,2.87,3.05,.81,.71,2.91,3.03,{chrome:false,flat:true,pillarless:true,round:.03,header:.11,margin:[.76,.71]}),seat:2.50,trimming:['#222326','#28282a',true],
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.055*G(x,.36)*s(d/.27)*s((1.70-d)/.26);},
 sideWidth(d,y,{w,t}){return w-.024*t*t+.025*G(d-.95,.43)*G(y-.89,.22)+.020*G(d-4.25,.48)*G(y-.9,.21);}});
const keys=[['100-56582-blue','100-56582-green'],['100-56583-green','100-56583-yellow'],['100-56584-red','100-56584-yellow'],['100-56585-green','100-56585-yellow'],['100-56586-blue','100-56586-yellow']];
export const shapes=Object.fromEntries(keys.flatMap((ks,i)=>ks.map(k=>[k,[cam,cuda,vip,ram,bird][i]])));
const rr={count:5,width:.037,lip:.025,twist:0,dish:.018,polished:true,bright:true,cap:'#d9d9d5',tone:'#c4c3bf'};
const wheelspec=[{...rr,taper:[1.05,.78,.70,1.16],dish:.024}, {...rr,taper:[1.08,.80,.70,1.18]}, {...rr,taper:[1.05,.78,.70,1.16],dish:.022}, {...rr,count:10,width:.012,holes:[.10,.023,1],hub:true}, {...rr,count:8,width:.013,holes:[.09,.021,1],dish:.022}];
export const wheels=Object.fromEntries(keys.flatMap((ks,i)=>ks.map(k=>[k,wheelspec[i]])));
const wrap=(f,key)=>(c,p)=>{const k=c.key;c.key=key;try{return f(c,p);}finally{c.key=k;}};
export function features(kit){
 const {C:mat,CHROME,METAL,LENS,LIGHT,GLASS,lin,grid,range,grille,seal}=kit,{shop,letters}=clubTools(kit),steel=lin('#d1d1ce'),black=lin('#17181a'),red=lin('#c02325'),amber=lin('#dc8b20'),white=lin('#f5f0e8'),m=mat(.45,.05,.38);
 const ferr=(c,f,a,b,y0,y1,col,m,l=.025,rev=true)=>grid(c.g,range(c.hi?18:8,t=>[f(mix(a,b,t),y0,l),f(mix(a,b,t),y1,l)]),col,m,rev);
 const pipe=(c,f,pts,r=.01,col=steel,M=CHROME,l=.022)=>c.g.tube(pts.map(([x,y])=>f(x,y,l)),r,r,{sides:c.hi?8:5,c:col,m:M,up:[0,1,0]});
 const lamp=(c,f,x,y,r,col=white,M=LENS)=>{const p=f(x,y,.025);shop(c).lamp([p[0],p[1],p[2]-c.G.z0],[0,0,f===c.prow?-1:1],r,{c:col,m:M,ring:steel,out:.012,bucket:.017});};
 const camF=D.features(kit)['100-24060'],birdF=C.features(kit)['100-superbird-20286-green'];
 const camArt=c=>{camF(c);const {g,hi,dz,paint,PAINT,bonnet}=c;
  // Cast-in upturned rear deck lip. Bottom intersected with deck: no suspended wing.
  const lip=[[4.09,.68,.025],[4.19,.72,.067],[4.27,.71,.108],[4.32,.65,.070]];
  g.loft(lip.map(([d,w,h])=>{const y=bonnet(d,0)[1];return {z:dz(d),w,bot:y-.052,top:y+h,e:7};}),{seg:hi?24:10,sub:1,c:paint,m:PAINT});
 };
 const cudaArt=c=>{const {g,hi,twin,bonnet}=c,{box,rod}=shop(c);
  ferr(c,c.prow,-.76,.76,.40,.66,black,grille);
  for(let j=0;j<4;j++)pipe(c,c.prow,[[-.64,.43+j*.06],[.64,.43+j*.06]],.008,steel,CHROME,.035);
  twin(()=>{lamp(c,c.prow,.65,.60,.085);
   pipe(c,c.side,[[1.72,.94],[1.72,.34],[3.0,.34],[3.07,.94]],.006,black,seal,.010);
   pipe(c,c.side,[[2.77,.89],[2.94,.89]],.012);
   rod([[.63,.27,1.75],[.83,.26,2.05],[.86,.25,3.22]],.037,black,m,hi?8:4);
   
  });ferr(c,c.stern,-.72,.72,.55,.72,black,grille,.018,false);
  for(let j=0;j<2;j++)twin(()=>ferr(c,c.stern,.48+j*.12,.59+j*.12,.575,.678,red,LIGHT,.028,false));
  pipe(c,c.prow,[[-.80,.28],[0,.27],[.80,.28]],.034);pipe(c,c.stern,[[-.81,.30],[0,.29],[.81,.30]],.033);
 };
 const vipF=c=>{const {g,hi,twin,bonnet,side,prow,stern,dz}=c;
  // Exact 75mm GTS: lamps follow the sloped bonnet rather than a protruding flat plate.
  const hood=(x,d,l)=>bonnet(d,x,l);
  twin(()=>{
   c.blob(hood,[[.44,.085,.22],[.52,.064,.32],[.63,.08,.36],[.72,.14,.29]],white,LENS,.008,{n:hi?20:8,across:4,r0:.006,r1:.008,rim:[.008,steel,CHROME,.003]});
   c.blob(hood,[[.42,1.16,1.30],[.47,1.12,1.36],[.53,1.14,1.35]],black,grille,.006,{n:hi?16:7,across:3,r0:.010,r1:.009});
   c.blob(prow,[[.63,.22,.29],[.72,.22,.29]],amber,LIGHT,.012,{n:hi?10:5,across:3,r0:.013,r1:.013});
   c.blob(side,[[1.48,.38,.64],[1.57,.35,.65],[1.66,.36,.60]],black,grille,.008,{n:hi?14:6,across:3,r0:.008,r1:.009});
   pipe(c,side,[[1.76,.79],[1.76,.33],[2.91,.33],[2.97,.81]],.005,black,seal,.008);
   pipe(c,side,[[2.69,.77],[2.83,.77]],.008,black,seal,.009);
   c.blob(stern,[[.44,.50,.58],[.58,.49,.60],[.74,.50,.56]],red,LIGHT,.020,{n:hi?18:8,across:3,r0:.010,r1:.010});
  });
  c.blob(prow,[[-.49,.20,.35],[0,.20,.35],[.49,.20,.35]],black,grille,.010,{n:hi?18:8,across:3,r0:.024,r1:.024});
  pipe(c,prow,[[-.45,.272],[.45,.272]],.012,c.paint,c.PAINT,.018);pipe(c,prow,[[0,.21],[0,.34]],.011,c.paint,c.PAINT,.019);
  c.blob(stern,[[-.23,.39,.49],[0,.39,.49],[.23,.39,.49]],red,LIGHT,.020,{n:hi?16:8,across:3,r0:.016,r1:.016,rim:[.009,black,m,.006]});
  for(const x of [-.24,.24])g.lathe([x,.19,dz(4.73)],[[.038,-.045],[.039,.019],[.027,.022],[.027,-.015]],{axis:'z',segs:hi?16:6,c:steel,m:CHROME});
  // Tiny molded rear lip attached to deck, no floating aero wing.
  g.loft([[4.39,.73,.018],[4.53,.77,.048],[4.65,.73,.05]].map(([d,w,h])=>{const y=bonnet(d,0)[1];return{z:dz(d),w,bot:y-.025,top:y+h,e:6};}),{seg:hi?16:6,sub:1,c:c.paint,m:c.PAINT});
 };
 const ramArt=c=>{const {g,hi,twin,dz}=c,{box}=shop(c),cream=lin('#f4f1e9'); 
  // Independent white camper shell with two actual inset panes per side, no floating cover.
  const a=3.005,b=5.31,base=1.245;
  const top=d=>1.945-.105*s((d-5.05)/.26)-.045*(1-s((d-a)/.16));
  const width=(d,y)=>.88-.04*s((d-5.05)/.26)-.028*s((y-1.73)/.20)+.04*(1-s((y-base)/.12));
  const pane=(d,y,l=0)=>[width(d,y)+l,y,dz(d)];
  const band=(d0,d1,y0,y1,l=0)=>grid(g,range(hi?14:5,t=>{const d=mix(d0,d1,t);return[pane(d,typeof y0==='function'?y0(d):y0,l),pane(d,typeof y1==='function'?y1(d):y1,l)];}),cream,mat(.35,.02,.40),true);
  twin(()=>{
   // Separate top and lower rails, narrow end posts and central divider.
   // These are literal openings through the white plastic, not detached decals.
   band(a,b,base,1.50);band(a,b,1.75,top);
   for(const [d0,d1] of [[a,3.28],[4.07,4.24],[5.00,b]])band(d0,d1,1.50,1.75);
   for(const [d0,d1] of [[3.28,4.07],[4.24,5.00]]){
    grid(g,range(hi?12:4,t=>{const d=mix(d0,d1,t);return[pane(d,1.50,-.055),pane(d,1.75,-.055)];}),lin('#15191a'),m,true);
    for(const y of [1.50,1.75])grid(g,range(hi?12:4,t=>{const d=mix(d0,d1,t);return[pane(d,y),pane(d,y,-.035)];}),cream,m,y===1.50);
    for(const d of [d0,d1])grid(g,range(hi?8:3,t=>{const y=mix(1.50,1.75,t);return[pane(d,y),pane(d,y,-.035)];}),cream,m,d===d1);
   }
   grid(g,range(hi?18:6,t=>{const d=mix(a,b,t),y=top(d);return range(hi?9:4,q=>[width(d,y)*q,y+.018*(1-q*q),dz(d)]);}),cream,mat(.35,.02,.40),false);
   for(const d of [a,b])grid(g,range(hi?10:4,t=>{const y=mix(base,top(d),t);return [[0,y,dz(d)],pane(d,y)];}),cream,m,d===a);
   ferr(c,c.prow,.70,.86,.62,.86,white,LENS);ferr(c,c.prow,.85,.93,.62,.80,amber,LIGHT);
   ferr(c,c.stern,.85,.92,.55,1.02,red,LIGHT,.028,false);
   pipe(c,c.side,[[1.78,1.21],[1.78,.44],[2.96,.44],[2.98,1.26]],.008,black,seal,.012);
   pipe(c,c.side,[[2.70,1.18],[2.85,1.18]],.014);
   for(const [a,b] of [[.065,.43],[.47,.63]]){ferr(c,c.prow,a,b,.84,1.04,black,grille,.03);ferr(c,c.prow,a,b,.59,.78,black,grille,.03);}
  });
  pipe(c,c.prow,[[-.67,.80],[.67,.80]],.025,c.paint,c.PAINT,.037);
  pipe(c,c.prow,[[0,.56],[0,1.07]],.026,c.paint,c.PAINT,.037);
  ferr(c,c.stern,-.82,.82,.34,.51,black,m,.03,false);box(0,.36,5.30,.77,.20,.136,black,m);
  pipe(c,c.stern,[[-.80,1.26],[.80,1.26]],.011,black,seal,.023);
 };
 const birdArt=c=>{wrap(birdF,'100-superbird-20286-green')(c);if(!c.hi)return;const {g,G}=c;for(const sign of [-1,1])for(const [xx,r,z,w,f] of [[G.trackF/2,G.rF,G.zf,G.wF,2],[G.trackR/2,G.rR,G.zr,G.wR,1]]){const x=sign*xx,p=g.n,at=(a,y,l)=>[x+sign*(w/2+.005+l),r+(r-.05+y)*Math.cos(a),z-sign*(r-.05+y)*Math.sin(a)];letters(g,at,'GOODYEAR',0,0,1.68,.035,white,seal,{pen:.13,flip:sign>0});for(let j=p;j<g.n;j++){const k=j*17;g.v[k+13]=x;g.v[k+14]=r;g.v[k+15]=z;g.v[k+16]=f+.1;}}
  // small Road Runner badge on wing pylon, intentionally geometric rather than invented sponsor deck.
  c.twin(()=>{const {rod}=shop(c);rod([[.79,1.18,4.71],[.80,1.22,4.75],[.79,1.25,4.80]],.012,black,m,5);});
 };
 return Object.fromEntries(keys.flatMap((ks,i)=>ks.map(k=>[k,[camArt,cudaArt,vipF,ramArt,birdArt][i]])));
}
export function openers(kit,more){
 const d=D.openers(kit,more),c=C.openers(kit,more),{C:mat,CHROME,METAL,lin,tint,pair}=kit,{shop}=clubTools(kit);
 const viper=(ctx,parts)=>{const {g,paint,PAINT,bonnet}=ctx,{box,rod}=shop(ctx),red=lin('#9a291b'),gray=lin('#383b3d'),steel=lin('#dedbd5'),black=lin('#17181a');
  more.carve(ctx,[{pick:(c,t)=>t<parts.cabin||t>=parts.features,cut:[[0,0,1,1.71]],hinge:[7,0,.38,.08],back:(r,t)=>t<parts.cabin?[.011,tint(paint,.55),PAINT]:null}],kit);
  const top=Math.min(...[.64,.85,1.07,1.28].flatMap(z=>[0,.18,.34].map(x=>bonnet(z,x)[1])))-.062;
  box(0,top-.24,.99,.48,.24,.85,gray,METAL);
  pair(g,()=>{box(.24,top-.12,.99,.22,.13,.76,red,mat(.30,.04,.75));for(let i=0;i<5;i++)rod([[.18,top-.046,.68+i*.15],[.35,top-.046,.68+i*.15]],.008,steel,METAL,8);rod([[.32,top-.14,.76],[.41,.36,.85],[.42,.26,1.40]],.020,steel,CHROME,8);});
  box(0,top-.058,.94,.28,.06,.63,gray,METAL);
  const front=Math.min(...[.20,.27,.35].flatMap(z=>[0,.18,.30].map(x=>bonnet(z,x)[1])))-.063;
  box(0,front-.12,.28,.67,.24,.09,black,mat(.7));
 };
 return Object.fromEntries([...keys[0].map(k=>[k,wrap(d['100-24060'],'100-24060')]),...keys[2].map(k=>[k,viper]),...keys[4].map(k=>[k,wrap(c['100-superbird-20286-green'],'100-superbird-20286-green')])]);
}
export const pack={shapes,wheels,features,openers};
