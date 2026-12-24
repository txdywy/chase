// Six physical collectible models: 2002 magazine sets and red 2003 Miura.
// Shape donors are deliberately limited to proven identical casting families.
import {pack as F} from './road100-late-f.js?v=1';
import {pack as E} from './road100-early-e.js?v=1';
import {pack as B} from './road100-mid-b.js?v=1';
import {clubTools} from './roadclub.js?v=5';
const mix=(a,b,t)=>a+(b-a)*t,u=t=>Math.max(0,Math.min(1,t)),s=t=>u(t)**2*(3-2*u(t)),bump=(x,w)=>Math.exp(-((x/w)**2));
const P=o=>({fairing:.055,crisp:.011,clearance:.026,ownDoors:true,fan:28,columns:15,shoulder:[.095,.075],sill:.125,well:.58,flare:[0,.5,.62],cuts:[[0,.03,.08,.14,.23,.32,.42,.5,.60,.70,.80,.90,1],[0,.10,.22,.38,.53,.70,.85,1]],...o});
const cabin=(a,b,c,d,base,roof,door,quarter,more={})=>({a,b,c,d,base,roof,door,quarter,crown:.026,round:.052,trim:.012,margin:[.91,.80],blend:.20,chrome:false,pull:[.125,.045,-.06,-.10],...more});
const civic=P({front:.89,length:4.46,eye:.18,shoulder:[.073,.05],body:[
 [0,.55,.58,.77],[.09,.61,.62,.87],[.28,.67,.70,.925],[.60,.710,.754,.975],[.89,.735,.79,.985],[1.17,.765,.79,.964],[1.47,.783,.79,.938],[1.76,.794,.798,.922],[2.09,.80,.807,.914],[2.36,.81,.820,.926],[2.67,.818,.833,.946],[3.00,.811,.855,.977],[3.51,.805,.87,.987],[3.78,.79,.86,.965],[4.05,.760,.81,.92],[4.28,.72,.76,.88],[4.46,.68,.71,.79]],
 nose:[[.14,.11],[.23,.046],[.37,0],[.51,.02],[.59,.078]],tail:[[.15,.055],[.29,.016],[.51,0],[.65,.020]],sweep:[.16,.08],
 roof:[[1.42,.80],[1.63,1.02],[1.84,1.17],[2.06,1.29],[2.28,1.35],[2.54,1.36],[2.82,1.34],[3.04,1.29],[3.31,1.16],[3.60,.93],[3.79,.82]],
 cabin:cabin(1.39,2.04,3.02,3.80,.735,.64,2.81,3.34,{round:.066,header:.075,pull:[.14,.03,-.07,-.10]}),seat:2.26,trimming:['#212327','#383b3e',true],
 sideWidth(d,y,{w,t}){return w-.042*t*t+.019*bump(d-.89,.5)*bump(y-.54,.18)+.018*bump(d-3.51,.56)*bump(y-.55,.21);},bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.016*bump(x,.30)*bump(d-.93,.45);}});
const miura=P({front:.88,length:4.36,sill:.115,eye:.20,shoulder:[.105,.076],well:.61,arches:[[.22,-.055,0,1],[.22,-.06,0,1]],body:[
 [0,.36,.405,.68],[.10,.41,.46,.79],[.29,.49,.55,.885],[.55,.545,.645,.965],[.88,.574,.704,.998],[1.12,.605,.715,.987],[1.36,.622,.686,.935],[1.59,.638,.65,.899],[1.86,.648,.65,.884],[2.14,.65,.661,.888],[2.43,.655,.686,.918],[2.72,.667,.73,.956],[3.06,.671,.752,.989],[3.38,.656,.744,.995],[3.67,.63,.70,.976],[4.03,.58,.63,.91],[4.26,.545,.585,.854],[4.36,.52,.56,.8]],
 nose:[[.12,.12],[.22,.047],[.33,.015],[.43,.03]],tail:[[.14,.10],[.24,.028],[.40,0],[.53,.03]],sweep:[.295,.13],
 roof:[[1.36,.643],[1.56,.82],[1.78,.965],[2.02,1.049],[2.20,1.074],[2.42,1.074],[2.61,1.052],[2.84,.986],[3.06,.862],[3.32,.746],[3.57,.664]],
 cabin:cabin(1.32,2.02,2.65,3.57,.61,.49,2.66,2.97,{round:.080,chrome:true,header:.06,margin:[.86,.73],pull:[.17,.035,-.035,-.065]}),
 seat:2.10,trimming:['#17191c','#303136',true],shoulderAt:d=>[.088+.086*bump(d-.88,.47)+.062*bump(d-3.38,.55),.066+.056*bump(d-.88,.48)+.049*bump(d-3.38,.57)],
 sideWidth(d,y,{w,t}){return w-.041*t*t-.025*bump(d-2.18,.51)*bump(y-.52,.16)+.020*bump(d-3.33,.50)*bump(y-.62,.16);},bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.024*bump(d-1.00,.56)*bump(x,.30);}});
civic.body=civic.body.map(([d,y,h,w])=>[d,y,h,w*.89]);
miura.body=miura.body.map(([d,y,h,w])=>[d,y,h,w*.91]);
const biz='100-54548',fox='100-54549',stock='100-20440-c67',pro='hundred-54526';
export const shapes={
 '100-53540-bizarro':{...F.shapes[biz],trimming:['#b79779','#a58c7c',true]},
 '100-53543-stock':{...E.shapes[stock],trimming:['#1b1d20','#33363a',true],bonnet(d,x,p){return E.shapes[stock].bonnet(d,x,p)+.078*s((d-.41)/.26)*s((1.39-d)/.19)*s((.42-Math.abs(x))/.14);}},
 '100-53543-prostreet':{...B.shapes[pro]},
 '100-53546-focus':{...F.shapes[fox],cabin:{...F.shapes[fox].cabin,margin:[.90,.76]}},
 '100-53546-civic':civic,'100-54554':miura
};
const chrome5={count:5,twist:0,width:.039,lip:.022,dish:.026,polished:true,bright:true,hub:true,tone:'#d4d5d1',cap:'#dededc',taper:[1.1,.94,1.01,1.18]};
export const wheels={
 '100-53540-bizarro':{...F.wheels[biz],polished:false,bright:false,tone:'#a9a29d',cap:'#a6a49e',wall:[.018,.041]},
 '100-53543-stock':{...E.wheels[stock],count:18,width:.009,holes:undefined,bright:true,polished:true,tone:'#f1f0ed'},
 '100-53543-prostreet':{...B.wheels[pro],bright:true,polished:true},
 '100-53546-focus':{...F.wheels[fox],tone:'#e3e5e3',cap:'#e5e5df'},
 '100-53546-civic':chrome5,
 '100-54554':{...chrome5,count:18,width:.010,twist:.027,dish:.018,tone:'#eae9e5',cap:'#dededc'}
};
export function features(kit){
 const {C,CHROME,METAL,LENS,LIGHT,GLASS,lin,grid,range,tint,seal,grille}=kit,{shop,letters}=clubTools(kit),ff=F.features(kit),ef=E.features(kit),bf=B.features(kit);
 const black=lin('#16181b'),white=lin('#f1f1ed'),steel=lin('#d6d6d3'),red=lin('#bd1c24'),amber=lin('#d98929'),blue=lin('#165cbd'),mat=C(.46,.025,.3);
 const rod=(c,f,xy,r=.010,col=steel,m=CHROME,l=.01)=>c.g.tube(xy.map(([a,b])=>f(a,b,l)),r,r,{sides:c.close?10:c.hi?7:4,c:col,m,up:[0,1,0]});
 const panel=(c,f,x0,x1,y0,y1,col=black,m=grille,l=.010)=>grid(c.g,range(c.close?24:c.hi?14:8,t=>{let x=mix(x0,x1,t);return [f(x,y0,l),f(x,y1,l)];}),col,m,true);
 const noseLight=(c,d,x,w0,w1,end,co=white)=>c.blob(c.bonnet,[[d,x-w0,x+w0],[d+.10,x-w1,x+w1],[end,x-w0*.65,x+w0*.65]],co,LENS,.012,{n:c.hi?18:8,across:4,r0:.010,r1:.010,rim:[.005,steel,CHROME,.006]});
 const banner=(c,label)=>{if(!c.screen||!c.hi)return;const f=(x,y,l=0)=>{const p=c.screen(0,y,-x);p[1]+=l+.007;p[2]-=.007;return p;};grid(c.g,range(c.close?22:12,t=>{let x=mix(-.81,.81,t);return [f(x,.785),f(x,.965)];}),white,mat,true);letters(c.g,f,label,0,.875,1.20,.069,black,mat,{pen:.13});};
 const seam=(c,a,b,y,top)=>c.twin(()=>rod(c,c.side,[[a,top],[a+.03,y],[b-.05,y],[b,top]],.005,tint(c.paint,.3),seal,.009));
 const civicFeature=c=>{const {g,hi,close,twin,side,front,prow,stern,bonnet,screen}=c,{box,rod:bar}=shop(c);
  panel(c,front,-.55,.55,.25,.40,black,grille,.017);
  panel(c,front,-.26,.26,.49,.555,black,grille,.018);
  for(let i=0;i<3;i++)rod(c,front,[[-.52,.27+i*.05],[.52,.27+i*.05]],.008,lin('#303235'),METAL,.022);
  twin(()=>{c.blob(bonnet,[[.12,.49,.68],[.24,.47,.76],[.43,.57,.78]],black,mat,.010,{n:hi?18:8,across:4,r0:.012,r1:.012});c.blob(bonnet,[[.15,.52,.65],[.26,.51,.72],[.39,.59,.74]],lin('#c9d0d0'),LENS,.020,{n:hi?18:8,across:4,r0:.012,r1:.012,rim:[.005,steel,CHROME,.006]});panel(c,front,.58,.76,.25,.39,black,grille,.020);
   c.blob(stern,[[.46,.56,.67],[.73,.55,.69],[.82,.57,.68]],red,LIGHT,.015,{n:hi?16:8,across:3,r0:.008,r1:.008,rim:[.006,black,seal,.009]});
   panel(c,stern,.47,.67,.605,.631,white,LENS,.026);
   rod(c,side,[[1.36,.21],[3.05,.21]],.019,c.paint,c.PAINT,.010);rod(c,side,[[2.51,.77],[2.67,.77]],.009,black,mat,.018);
   bar([[.48,.79,3.90],[.48,1.015,3.99]],.024,black,mat,hi?10:6);
  });
  box(0,1.032,4.02,1.38,.051,.27,black,mat);
  panel(c,stern,-.42,.42,.29,.40,black,grille,.013);panel(c,stern,-.14,.14,.47,.56,black,mat,.017);
  if(hi){letters(g,(x,y,l)=>[-x,1.065+(l||0),c.dz(4.02+y)],'SUPER STREET',0,0,1.1,.081,white,mat,{pen:.13});letters(g,(x,y,l)=>stern(x,y,(l||0)+.028),'H',0,.62,.065,.061,steel,CHROME,{pen:.14});}
  banner(c,'SUPER STREET');seam(c,1.40,2.86,.29,.80);
  if(screen){grid(g,range(hi?20:9,t=>[-.34,.34].map(x=>{let p=screen(1,mix(.24,.65,t),x/.59);p[1]+=.008;return p;})),black,GLASS,true);}
 };
 const miuraFeature=c=>{const {g,hi,twin,front,prow,stern,bonnet,side,screen,dz}=c,{box}=shop(c);
  panel(c,prow,-.62,.62,.19,.30,black,grille,.016);
  twin(()=>{ // Oval black surround, silver inset lens; lashes never obscure the lens.
   const el=(r,d,x)=>bonnet(.34+.15*r*Math.sin(d),.59+.105*r*Math.cos(d),x);
   for(const [r0,r1,col,m,l] of [[0,1,black,mat,.012],[.64,.87,steel,CHROME,.019],[0,.65,lin('#e5e7e2'),LENS,.026]])grid(g,range(hi?28:12,t=>[r0,r1].map(r=>el(r,t*Math.PI*2,l))),col,m,true);
   if(hi)for(let i=0;i<5;i++){let x=.59+(i-2)*.030;rod(c,bonnet,[[.34-.149,x],[.34-.120,x]],.004,black,mat,.021);rod(c,bonnet,[[.34+.149,x],[.34+.120,x]],.004,black,mat,.021);}
   c.blob(bonnet,[[.65,.20,.37],[.82,.20,.37],[1.0,.21,.36]],black,grille,.010,{n:hi?18:8,across:4,r0:.012,r1:.012});
   for(let i=0;i<3;i++)rod(c,bonnet,[[.68+i*.092,.22],[.68+i*.092,.35]],.005,lin('#3a3a3d'),METAL,.016);
   c.blob(stern,[[.37,.42,.49],[.62,.405,.51],[.76,.425,.49]],red,LIGHT,.019,{n:hi?16:8,across:3,r0:.012,r1:.012,rim:[.006,black,seal,.010]});
   rod(c,side,[[1.32,.22],[2.99,.22]],.020,black,mat,.013);
   // Actual Miura casting has the air inlet in the window surround, not an
   // invented round opening in the quarter panel. The clamshell shut lines
   // curl down into the sill just ahead of the door and behind the window.
   rod(c,side,[[2.61,.66],[2.70,.53],[2.77,.23]],.006,tint(c.paint,.35),seal,.009);
   rod(c,side,[[1.49,.65],[1.44,.48],[1.42,.23]],.005,tint(c.paint,.35),seal,.009);
   rod(c,side,[[2.38,.65],[2.53,.65]],.009,steel,CHROME,.018);
  });
  seam(c,1.43,2.66,.27,.637);
  panel(c,stern,-.73,.73,.185,.29,black,grille,.018);
  for(let i=0;i<3;i++)rod(c,stern,[[-.69,.20+i*.036],[.69,.20+i*.036]],.008,black,METAL,.021);
  // The real cast has a black louvered rear backlight with transverse slats.
  // Follow the rear roof envelope instead of floating over the body.
  if(screen){const f=(v,x,h)=>{const p=screen(2,v,x);p[1]+=h;p[2]+=.005;return p;};grid(g,range(hi?24:7,t=>{let v=mix(.09,.952,t);return range(hi?12:5,u=>f(v,mix(-.90,.90,u),.009));}),black,mat,true);for(let i=0;i<8;i++){let v=.115+i*.102;grid(g,range(hi?22:6,t=>{let x=mix(-.85,.85,t);return [f(v,x,.015),f(v+.061,x,.027)];}),lin('#25282a'),mat,true);}}
  c.frame=g.i.length; // the entire rear fascia and louvers travel with the shell
 };
 const proFeature=c=>{const {g,hi,twin,side,bonnet,prow,stern,dz}=c,{box}=shop(c);
  twin(()=>{rod(c,bonnet,[[.20,.53],[.41,.57]],.004,tint(c.paint,.40),seal,.010);rod(c,side,[[1.67,.80],[1.71,.36],[2.85,.36],[2.91,.80]],.005,tint(c.paint,.33),seal,.01);});
  panel(c,prow,-.54,.54,.24,.36,black,grille,.019);
  // Painted blue raised blower hood/cowl, chrome nozzle and black mouth.
  g.loft([[.47,.22,.62,.76],[.71,.32,.70,.91],[.98,.32,.78,1.06],[1.22,.31,.80,1.10],[1.47,.27,.80,1.05],[1.67,.20,.80,.91]].map(([d,w,b,t])=>({z:dz(d),w,bot:b,top:t,e:3.5})),{seg:hi?20:10,sub:1,c:blue,m:c.PAINT});
  g.loft([[1.08,.104,1.02,1.09],[1.18,.125,1.05,1.13],[1.40,.125,1.05,1.13],[1.45,.095,1.02,1.07]].map(([d,w,b,t])=>({z:dz(d),w,bot:b,top:t,e:4})),{seg:hi?12:6,c:steel,m:CHROME});box(0,1.086,1.09,.15,.056,.024,black,grille);
  for(let i=0;i<9;i++){const x=-.60+i*.15;const p=stern(x,.53,.014);g.lathe(p,[[.043,0],[.043,.006],[.001,.006]],{axis:'z',segs:hi?12:7,c:black,m:grille});}
 };
 return {'100-53540-bizarro':ff[biz],'100-53543-stock':ef[stock],'100-53543-prostreet':proFeature,'100-53546-focus':c=>{ff[fox](c);banner(c,'WINGS WEST');if(c.hi)letters(c.g,(x,y,l)=>[-x,1.387+(l||0),c.dz(3.56+y)],'HOTWHEELS.COM',0,0,1.19,.070,black,mat,{pen:.12});},'100-53546-civic':civicFeature,'100-54554':miuraFeature};
}
export function openers(kit,more){
 const f=F.openers(kit,more),e=E.openers(kit,more),{C,lin,METAL,CHROME}=kit,{lid}=more,{shop}=clubTools(kit);
 const civic=(c,p)=>{const {box,rod}=shop(c),black=lin('#1b1c20'),chrome=lin('#d4d7d9');lid(c,p,{outline:[[0,.16],[.44,.16],[.64,.39],[.65,1.17],[.57,1.36],[0,1.36]],hinge:[7,0,.76,1.36],floor:.28,narrow:.55,depth:.045});
  box(0,.43,.87,.57,.22,.58,lin('#4c4e52'),METAL);box(0,.59,.88,.50,.095,.41,chrome,CHROME);for(let i=0;i<4;i++)rod([[-.195+i*.13,.65,.72],[-.195+i*.13,.65,1.03]],.013,black,C(.44),8);box(-.40,.43,.98,.20,.20,.29,black,C(.55));box(0,.39,.30,.78,.17,.07,black,C(.5));
 };
 return {'100-53540-bizarro':f[biz],'100-53543-stock':e[stock],'100-53546-focus':f[fox],'100-53546-civic':civic,'100-54554':miuraRear(kit,more)};
}
// Same 1999 100% casting, now independently verified via the actual yellow
// Jay Leno component rear-open photograph. Rear clamshell only: the RLC
// dual-opening front is a different tool and must NOT be copied.
export function miuraRear(kit,more){
 const {C,CHROME,METAL,lin,range,grid,pair}=kit,{carve,moving,tools,lacquer}=more;
 return (ctx,parts)=>{
  const {g,G,S,dz,paint,PAINT,bonnet,side}=ctx,{box,rod,drum}=tools(ctx),E=2.70,tail=[7,0,.30,4.27],ar=S.front+G.WB,hub=G.trackR/2-G.wR/2;
  const dark=lin('#1e2022'),alloy=lin('#777b7e'),steel=lin('#d6d6d3'),rub=C(.72,.01,.06),iron=C(.42,.52,.12);
  // Keep the rear axle and all existing wheel vertex flags independent.
  // The cut follows the proven rear panel seam, including louvered glass,
  // lights and bumper behind it. Remove generic closed-bay obstructing faces.
  carve(ctx,[
   {pick:([x,y,d],t)=>t<parts.cabin&&d>E+.10&&d<4.04&&Math.abs(x)<.62&&y<.36||t>=parts.interior&&t<parts.features&&d>E&&y<.61},
   {pick:([x,y,d],t)=>(t<parts.interior||t>=parts.features&&t<ctx.frame)&&d>E-.10,cut:[[0,0,-1,-E]],hinge:tail,back:r=>lacquer(r)?[.014,dark,iron]:null}
  ],kit);
  // Real inner shell, a fingerbreadth inside the outer die casting; no
  // duplicate tyres under the opening. The stationary chassis carries V12.
  moving(ctx,tail,()=>pair(g,()=>{
   grid(g,range(23,t=>{const d=mix(E+.012,4.25,t),x=side(d,.48)[0]-.09;return range(9,q=>bonnet(d,mix(0,x,q),-.019));}),dark,iron,true);
   grid(g,range(17,t=>{let d=mix(E+.018,4.24,t),x=side(d,.47)[0]-.024;const r=G.rR,reach=r+.055,dy=Math.abs(d-ar),foot=dy<reach?r+Math.sqrt(Math.max(0,reach*reach-dy*dy)):.23;return range(6,u=>{const y=mix(Math.min(.62,bonnet(d,x)[1]-.06),Math.min(.57,foot),u),p=side(d,y,-.022);return p;});}),dark,iron,true);
  }));
  // Molded transverse chrome V12 block with paired covers and carburettor array.
  box(0,.22,3.52,1.08,.065,1.52,dark,rub);box(0,.40,3.30,.90,.27,.46,alloy,iron);
  for(const d of [3.12,3.48]){box(0,.53,d,.80,.12,.17,steel,CHROME);for(let j=0;j<6;j++){const x=-.31+j*.124;box(x,.60,d,.026,.021,.135,alloy,METAL);rod([[x,.55,d],[x,.40,d<3.3?2.99:3.67],[x*.75,.29,d<3.3?2.9:3.76]],.019,alloy,METAL,8);}}
  for(const x of [-.30,-.10,.10,.30]){box(x,.63,3.30,.16,.07,.14,steel,CHROME);for(const dx of [-.045,0,.045])drum([x+dx,.68,3.30],'y',[[.020,-.009],[.026,.018],[.029,.031],[.001,.031]],steel,CHROME,12);}
  box(0,.39,3.83,.57,.21,.29,alloy,iron);
  pair(g,()=>{rod([[.45,.24,2.85],[.43,.25,4.06]],.034,dark,iron,10);rod([[.35,.45,ar-.18],[hub-.04,G.rR,ar]],.025,alloy,METAL,8);rod([[.35,.20,ar+.16],[hub-.04,G.rR,ar]],.025,alloy,METAL,8);rod([[hub-.07,G.rR+.025,ar],[.39,.60,ar-.04]],.021,steel,CHROME,8);});
  grid(g,range(8,t=>[.28,.70].map(y=>[mix(-.67,.67,t)*(1-.18*(y-.28)),y,dz(E-.02)])),dark,rub,true);
 };
}
export const pack={shapes,wheels,features,openers};
