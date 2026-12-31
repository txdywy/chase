// Exact loose-toy references: three independent body grids, same-tool Riviera,
// Civic and Miura. Studio-only adjustment matches the real physical play feature.
import {pack as G} from './road100-mid-g.js?v=5';
import {pack as C} from './road100-99-c.js?v=2';
import {clubTools} from './roadclub.js?v=5';
import {STRIDE} from './mesh.js?v=5';
const mix=(a,b,t)=>a+(b-a)*t,unit=t=>Math.min(1,Math.max(0,t)),s=t=>unit(t)**2*(3-2*unit(t)),bump=(d,w)=>Math.exp(-((d/w)**2));
function shell(L,W,H,front,rows,roof,cab,more={}){
 const w=W/2,[a,b,c,d,base,top,door,q]=cab;
 return {front:front*L,length:L,eye:.22,fairing:.06,crisp:.012,clearance:.03,ownDoors:true,fan:31,columns:16,shoulder:[.12,.081],sill:.22,well:.64,flare:[0,.55,.63],cuts:[[0,.025,.05,.08,.12,.19,.27,.37,.48,.60,.71,.81,.90,.96,1],[0,.08,.18,.30,.45,.60,.75,.88,1]],body:rows.map(([d,y,h,u])=>[d*L,y*H,h*H,u*w]),roof:roof.map(([d,y])=>[d*L,y*H]),nose:[[.20,.10],[.32,.04],[.54,0],[.75,.054]],tail:[[.21,.12],[.32,.031],[.49,0],[.72,.04]],sweep:[.10,.09],
 cabin:{a:a*L,b:b*L,c:c*L,d:d*L,base:base*w,roof:top*w,door:door*L,quarter:q*L,crown:.027,round:.058,trim:.017,margin:[.90,.74],blend:.16,chrome:true,pull:[.12,.035,-.05,-.10]},seat:(b+c)*L*.5,trimming:['#d7d5cf','#45484b',true],sideWidth(d,y,{w,t}){return w-.03*t*t+.015*bump(y-.63,.15);},bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f);},...more};
}
const bel=shell(5.02,1.92,1.54,.205,[[0,.52,.54,.86],[.055,.56,.58,.96],[.14,.58,.61,.987],[.205,.59,.62,1],[.28,.60,.62,.97],[.34,.606,.62,.94],[.42,.612,.62,.945],[.52,.615,.624,.947],[.62,.62,.635,.96],[.70,.625,.645,.987],[.79,.622,.635,1],[.88,.59,.61,.98],[.95,.56,.57,.92],[1,.535,.55,.82]],[[.28,.61],[.34,.845],[.39,.958],[.42,.993],[.47,1],[.57,1],[.62,.994],[.66,.956],[.70,.83],[.75,.68],[.80,.622]],[.28,.405,.65,.80,.82,.72,.64,.74],{sill:.15,shoulder:[.08,.065],nose:[[.23,.10],[.40,.02],[.73,0],[.84,.04]],tail:[[.20,.11],[.36,.025],[.70,0],[.82,.04]],trimming:['#d0ceca','#414144',true]});
const chev=shell(4.34,1.79,1.61,.17,[[0,.60,.60,.37],[.065,.69,.46,.63],[.12,.73,.55,.92],[.17,.75,.57,1],[.23,.76,.58,.97],[.30,.76,.57,.865],[.40,.77,.66,.70],[.49,.77,.71,.72],[.59,.75,.71,.76],[.7,.69,.55,.93],[.79,.65,.55,1],[.88,.59,.49,.94],[.95,.46,.45,.75],[1,.425,.45,.65]],[[.35,.75],[.39,.89],[.43,.975],[.47,.998],[.54,1],[.59,.987],[.64,.90],[.69,.81],[.74,.70],[.80,.63]],[.35,.43,.61,.80,.77,.70,.59,.72],{sill:.20,shoulder:[.14,.14],nose:[[.26,.063],[.45,.026],[.75,0],[1.07,.032]],tail:[[.19,.08],[.39,.02],[.68,0],[.79,.07]],sideWidth(d,y,{w,t}){const f=bump(d-.74,.32)+bump(d-3.55,.40);return w-.16*t*t+.075*f*bump(y-.60,.19);},bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.04*bump(d-.86,.45)*bump(x,.25);},trimming:['#202023','#25272b',true]});
const willys=shell(4.20,1.85,1.58,.19,[[0,.58,.58,.48],[.055,.67,.65,.71],[.11,.70,.68,.88],[.19,.73,.70,.96],[.25,.75,.71,.98],[.32,.76,.72,.85],[.40,.76,.72,.75],[.48,.75,.72,.77],[.56,.73,.71,.79],[.64,.70,.70,.88],[.73,.66,.68,1],[.79,.64,.69,1],[.87,.61,.66,.94],[.94,.54,.57,.83],[1,.48,.50,.68]],[[.36,.76],[.41,.90],[.47,.98],[.53,.993],[.58,.99],[.63,.96],[.69,.84],[.75,.70]],[.35,.45,.62,.77,.80,.64,.61,.70],{sill:.25,shoulder:[.125,.115],rake:.027,arches:[[.35,-.06,0,1],[.40,-.065,0,1]],nose:[[.26,.10],[.43,.035],[.68,0],[.82,.035]],tail:[[.24,.12],[.38,.04],[.60,0],[.68,.045]],sideWidth(d,y,{w,t}){return w-.09*t*t+.065*bump(d-.79,.38)*bump(y-.56,.23)+.10*bump(d-3.35,.46)*bump(y-.56,.23);},trimming:['#2c2c2d','#1a1b1d',true]});
export const shapes={'100-54550':bel,'100-54551':chev,'100-54552':willys,'100-54553':{...C.shapes['100-24561'],trimming:['#ebe8e0','#e4e1db',true]},'100-57340':G.shapes['100-53546-civic'],'100-19899-miura':G.shapes['100-54554']};
chev.body=chev.body.map(([d,y,h,w])=>[d,y,h,w*.92]);willys.body=willys.body.map(([d,y,h,w])=>[d,y,h,w*.935]);chev.thin=true;chev.well=d=>.25+.32*s(d/.6)*s((4.34-d)/.65);willys.well=d=>.32+.28*s(d/.6)*s((4.20-d)/.65);
Object.assign(chev.cabin,{paint:'#e97808',chrome:false,round:.032,margin:[.79,.66],closed:true});
const chrome={twist:0,bright:true,polished:true,dish:.018,lip:.02,tone:'#dcdcdc',cap:'#e0e0df',hub:true};
export const wheels={'100-54550':{...chrome,count:20,width:.012,twist:.019},'100-54551':{...chrome,count:5,width:.042,taper:[1.2,.90,.90,1.25]},'100-54552':{...chrome,count:5,width:.038,front:{...chrome,count:5,width:.032}},'100-54553':{...C.wheels['100-24561'],tone:'#e7e7e4',cap:'#dfdfdf'},'100-57340':{...G.wheels['100-53546-civic'],tone:'#f0efe9',cap:'#f0efe9',bright:false,polished:false,matt:true,unpolished:true},'100-19899-miura':G.wheels['100-54554']};
export function features(kit,{goldLowrider=false,physicalChevyPaint=false}={}){
 const {C,CHROME,METAL,LENS,LIGHT,GLASS,lin,grid,range,tint,seal,grille}=kit,{shop}=clubTools(kit),gf=G.features(kit);
 const black=lin('#15161a'),chrome=lin('#d7d9d8'),dark=lin('#33373b'),white=lin('#ecebe4'),red=lin('#bb1822'),blue=lin('#2666aa'),satin=C(.45,.05,.28);
 const band=(c,f,x0,x1,y0,y1,col,m,l=.014)=>grid(c.g,range(c.hi?18:8,t=>[f(mix(x0,x1,t),y0,l),f(mix(x0,x1,t),y1,l)]),col,m,true);
 const rod=(c,f,xy,r,col=chrome,m=CHROME,l=.015)=>c.g.tube(xy.map(([a,b])=>f(a,b,l)),r,r,{sides:c.hi?10:5,c:col,m,up:[0,1,0]});
 const tuckNose=(c,shift)=>{const {g,G}=c;
 for(let i=0;i<g.n;i++){let k=i*STRIDE,d=g.v[k+2]-G.z0,f=g.v[k+16];
  if(f!==0||d>=.30)continue;const t=unit((.30-d)/.30),der=d>0?1-shift*6*t*(1-t)/.30:1;
  g.v[k+2]+=shift*s(t);const z=g.v[k+5]/der,l=Math.hypot(g.v[k+3],g.v[k+4],z);g.v[k+3]/=l;g.v[k+4]/=l;g.v[k+5]=z/l;
 }
 };
 const bumpers=(c,w,yf,yr)=>{rod(c,c.prow,[[-w,yf+.025],[0,yf],[w,yf+.025]],.039);rod(c,c.stern,[[-w,yr+.025],[0,yr],[w,yr+.025]],.033);};
 const doors=(c,a,b,lo,hi)=>c.twin(()=>{rod(c,c.side,[[a,hi],[a+.03,lo],[b-.04,lo],[b,hi]],.005,tint(c.paint,.37),seal,.007);rod(c,c.side,[[b-.19,hi-.07],[b-.05,hi-.07]],.010);});
 const lamp=(c,x,y,d,r=.10)=>shop(c).lamp([x,y,d],[0,0,-1],r,{out:.02,ring:chrome});
 function whitewall(c){c.twin(()=>{for(const [x,z,r,w,flag] of [[c.G.trackF/2,c.G.zf,c.G.rF,c.G.wF,2],[c.G.trackR/2,c.G.zr,c.G.rR,c.G.wR,1]])c.g.lathe([x,r,z],[[r-.022,w/2],[r-.030,w/2+.003],[r-.070,w/2+.003],[r-.077,w/2]],{segs:c.hi?48:20,c:white,m:satin,e:[x,r,z,flag]});});}
 const low=c=>{const {g,G,S,hi,twin}=c;
  if(goldLowrider){const gold=lin('#d6bd61');rod(c,c.prow,[[-.84,.455],[0,.43],[.84,.455]],.039,gold,CHROME);rod(c,c.stern,[[-.84,.445],[0,.42],[.84,.445]],.033,gold,CHROME);}else bumpers(c,.84,.43,.42);
  const {box,drum}=shop(c);
  // The full-width sculpted tooth grille and round lamps form the front,
  // rather than a detached light above the flat deck.
  band(c,c.prow,-.73,.73,.52,.79,chrome,CHROME,.025);
  band(c,c.prow,-.68,.68,.55,.74,black,grille,.036);
  rod(c,c.prow,[[-.70,.65],[0,.61],[.70,.65]],.036,chrome,CHROME,.048);
  for(let i=0;i<5;i++){const x=-.44+i*.22;rod(c,c.prow,[[x,.568],[x,.746]],.032,chrome,CHROME,.051);}
  twin(()=>{
   g.loft([[.02,.13,.59,.89],[.10,.17,.61,.93],[.25,.18,.62,.92],[.50,.16,.60,.87],[.72,.10,.60,.85]].map(([d,w,b,t])=>({x:.74,z:c.dz(d),w,bot:b,top:t,e:3.2})),{seg:hi?16:8,sub:2,c:c.paint,m:c.PAINT});
   lamp(c,.74,.795,.012,.105);band(c,c.prow,.53,.67,.49,.54,white,LENS,.038);
   band(c,c.stern,.69,.78,.55,.80,chrome,CHROME,.027);band(c,c.stern,.71,.76,.58,.76,red,LIGHT,.035);
   rod(c,c.side,[[.38,.83],[1.8,.86],[3.3,.86],[4.72,.79]],.010);
   if(c.pane){const d=1.82,y0=c.B(d).yh+.015,y1=c.rail(d)[1]-.05;rod(c,(x,y,l)=>{let p=c.pane(x,y);p[0]+=l;return p;},[[d-.05,y0],[d+.08,y1]],.018);}
  });
  doors(c,1.43,3.20,.31,.91);
  whitewall(c);tuckNose(c,.062);
 };
 const coupe=(c,drag=false)=>{
  const {g,hi,twin,bonnet,dz,screen}=c,{box}=shop(c);
  if(!drag){ // upright narrow waterfall, free-standing chromed round lamps
   const width=y=>.115+.116*Math.sin(Math.PI*unit((y-.33)/.77))**.60;
   for(const [factor,col,mat,l] of [[1,chrome,CHROME,.035],[.84,black,grille,.047]])grid(g,range(hi?25:10,t=>{const y=mix(.33,1.10,t),w=width(y)*factor;return range(hi?14:7,u=>c.prow(mix(-w,w,u),y,l));}),col,mat,true);
   for(let j=0;j<(hi?13:5);j++){let t=-.83+j*1.66/(hi?12:4);rod(c,c.prow,range(hi?12:5,u=>{let y=mix(.355,1.075,u);return [t*width(y)*.85,y];}),.008,chrome,CHROME,.059);}
   twin(()=>{lamp(c,.49,.82,.12,.103);rod(c,c.side,[[.65,.79],[1.25,.70],[1.59,.41]],.010,black,satin,.009);band(c,c.stern,.47,.54,.58,.64,red,LIGHT,.018);});
   // Tiny rounded rectangular rear window in the orange steel back of
   // the five-window coupe, not a full-width modern hatchback glass.
   if(screen){
    const f=(t,u)=>{const p=screen(2,t,u);p[2]+=.008;p[1]+=.006;return p;};
    grid(g,range(hi?16:7,t=>{let v=mix(.19,.46,t),w=.58*Math.sqrt(Math.max(.08,1-((t-.5)*2)**6));return range(hi?14:6,u=>f(v,mix(-w,w,u)));}),blue,GLASS,true);
   }
   // More glass is hidden by the authentic orange quarter pillar.
   if(c.pane)twin(()=>{for(const [d,w] of [[2.46,.070],[2.68,.067]]){const f=(d,y,l)=>{const p=c.pane(d,y);p[0]+=l;return p;};grid(g,range(6,t=>{let z=d+(t-.5)*w,y0=c.B(z).yh+.01,y1=c.rail(z)[1]-.032;return [f(z,y0,.012),f(z,y1,.012)];}),physicalChevyPaint?c.paint:lin('#e97808'),C(.24,.05,.80),true);}});
  }else{
   bumpers(c,.75,.46,.38);band(c,c.prow,-.52,.52,.57,.72,chrome,CHROME,.015);band(c,c.prow,-.49,.49,.60,.69,black,grille,.023);for(let i=0;i<4;i++)rod(c,c.prow,[[-.47,.607+i*.025],[.47,.607+i*.025]],.009);
   twin(()=>{lamp(c,.61,.83,.19,.098);band(c,c.stern,.66,.72,.49,.58,red,LIGHT,.018);rod(c,c.side,[[.31,.72],[1.60,.69],[3.80,.61]],.012);});
   // Silver scoop on the real hood, with a narrow black mouth.
   const y=bonnet(.91,0)[1];g.loft([[.65,.10,.02,.09],[.76,.18,.04,.15],[1.04,.18,.03,.14],[1.17,.105,0,.05]].map(([d,w,a,b])=>({z:dz(d),w,bot:y+a,top:y+b,e:3.5})),{seg:hi?16:8,sub:1,c:chrome,m:CHROME});box(0,y+.105,.69,.105,.051,.025,black,grille);
   if(screen){
    // The real Willys has two narrow rear windows inside a black metal deck.
    const f=(t,u)=>{const p=screen(2,t,u);p[2]+=.009;p[1]+=.005;return p;};
    grid(g,range(hi?24:10,t=>range(hi?15:6,u=>f(t,mix(-.94,.94,u)))),c.paint,c.PAINT,true);
    twin(()=>{const w=.34,v=.32;grid(g,range(hi?14:7,t=>{let q=mix(.23,.59,t),m=Math.sqrt(Math.max(.08,1-((t-.5)*2)**2));return range(hi?10:5,u=>f(q,w+(u*2-1)*v*m));}),dark,GLASS,true);
     rod(c,(u,t,l)=>{const p=f(t,u);p[2]+=l;return p;},range(24,t=>{let a=t*2*Math.PI;return [w+v*.88*Math.cos(a),.41+.18*Math.sin(a)];}),.006,chrome,CHROME,.007);});
   }
  }
  doors(c,1.61,2.73,.35,1.07);if(!drag)tuckNose(c,.033);
 };
 const riv=c=>{bumpers(c,.88,.43,.43);band(c,c.prow,-.84,.84,.56,.72,chrome,CHROME,.018);band(c,c.prow,-.75,.75,.58,.68,black,grille,.023);for(let j=0;j<(c.hi?20:8);j++){const x=-.74+j*1.48/(c.hi?19:7);rod(c,c.prow,[[x,.58],[x,.68]],.008);}
  c.twin(()=>{band(c,c.stern,.26,.78,.60,.70,chrome,CHROME,.019);band(c,c.stern,.29,.76,.625,.673,red,LIGHT,.026);rod(c,c.side,[[1.52,.29],[3.60,.29]],.015);});doors(c,1.72,3.16,.36,.91);whitewall(c);tuckNose(c,.012);
 };
 const civic=c=>{gf['100-53546-civic'](c); // identical physical body and front opening; bespoke yellow lenses and rear fascia.
  const rearPaint=(a,b,y0,y1,l)=>grid(c.g,range(c.hi?18:8,t=>[c.stern(mix(a,b,t),y0,l),c.stern(mix(a,b,t),y1,l)]),c.paint,c.PAINT,false);
  rearPaint(-.44,.44,.51,.62,.035);c.twin(()=>{rearPaint(.42,.74,.49,.71,.044);c.blob(c.stern,[[.45,.57,.62],[.52,.54,.66],[.65,.54,.66],[.71,.57,.62]],dark,LENS,.052,{n:c.hi?18:8,across:5,r0:.018,r1:.018});c.blob(c.stern,[[.48,.577,.615],[.55,.556,.642],[.64,.558,.64],[.69,.577,.615]],black,LENS,.059,{n:c.hi?16:6,across:4,r0:.012,r1:.012});});
 };
 return {'100-54550':low,'100-54551':c=>coupe(c,false),'100-54552':c=>coupe(c,true),'100-54553':riv,'100-57340':civic,'100-19899-miura':gf['100-54554']};
}
export function openers(kit,more){
 const {C,lin,CHROME,METAL,range,pair}=kit,{lid,tools,moving}=more,g=G.openers(kit,more),black=lin('#16191b'),steel=lin('#c6c8c7'),iron=lin('#4b4d50'),mat=C(.68,.12,.08),chrome=C(.30,.78,.40);
 // Four physical wheel assemblies stay on ground, two axle beams and four
 // linkage pairs stay attached to the wheels; upper links follow the lifted shell.
 const raise=(c,parts)=>{const {g,G,S}=c,{box,rod,drum}=tools(c);
  for(let i=0;i<g.n;i++){const o=i*STRIDE,f=g.v[o+16];if(f===3){g.v[o+16]=22.5;}else if(f<.5){g.v[o+13]=g.v[o+14]=g.v[o+15]=0;g.v[o+16]=19.5;}}
  for(const [d,r,track] of [[S.front,G.rF,G.trackF],[S.front+G.WB,G.rR,G.trackR]]){rod([[-track*.44,r,d],[track*.44,r,d]],.052,iron,mat,12);drum([0,r,d],'x',[[.08,-.17],[.13,-.11],[.13,.11],[.08,.17]],black,mat,16);
   pair(g,()=>{const x=track*.39;
    rod([[x,r,d],[x-.15,r-.06,d-.26]],.038,black,mat,9);
    for(const off of [-.15,.15]){
     let start=g.n;rod([[x,r-.07,d+off],[x-.22,r+.12,d+off*1.9]],.037,iron,mat,10);
     for(let i=start;i<g.n;i++){let o=i*STRIDE;g.v[o+13]=0;g.v[o+14]=r-.07;g.v[o+15]=0;g.v[o+16]=20.5;}
    }
    rod([[x-.10,r-.06,d],[x-.10,r+.04,d]],.083,black,mat,14);
    let start=g.n;rod([[x-.10,r+.03,d],[x-.10,r+.15,d]],.036,steel,CHROME,12);for(let i=start;i<g.n;i++){let o=i*STRIDE;g.v[o+13]=0;g.v[o+14]=r-.07;g.v[o+15]=0;g.v[o+16]=20.5;}
   });
  }
  // Main chassis platform rises with body. Avoid floating wheels or detached axle.
  moving(c,[19,0,0,0],()=>{box(0,.23,S.length*.50,.88,.10,S.length*.69,black,mat);for(const x of [-.35,.35])box(x,.30,S.length*.49,.10,.12,S.length*.63,iron,mat);});
 };
 const engine=(c,drag)=>{const {g}=c,{box,rod,drum}=tools(c),d=.98;
  box(0,.67,d,.42,.33,.68,iron,mat);pair(g,()=>{box(.25,.91,d,.26,.12,.62,steel,CHROME);for(let j=0;j<4;j++){let z=.73+j*.15;rod([[.28,.84,z],[.41,.67,z],[.42,.47,z+.05]],.029,steel,METAL,10);}});box(0,.97,d,.28,.10,.33,black,mat);drum([0,1.015,d],'y',[[.12,-.025],[.15,0],[.15,.036],[.001,.04]],steel,CHROME,20);
  box(0,.53,.37,.65,.29,.10,black,mat);pair(g,()=>rod([[.38,.65,1.15],[.43,.38,1.46]],.023,steel,METAL,8));
 };
 const hood=(c,parts,drag)=>{const {bonnet}=c,hinge=drag?[7,0,bonnet(1.48,0)[1],1.48]:[21,0,0,0];
  lid(c,parts,{outline:[[0,.16],[.17,.19],[.27,.43],[.39,.89],[.44,1.37],[.40,1.48],[0,1.48]],hinge,floor:.39,narrow:.42,depth:.057,carry:([x,y,d],t)=>drag&&Math.abs(x)<.20&&d>.55&&d<1.22&&y>bonnet(d,x)[1]+.01,lining:[black,mat]});engine(c,drag);
 };
 return {'100-54550':raise,'100-54551':(c,p)=>hood(c,p,false),'100-54552':(c,p)=>hood(c,p,true),'100-54553':raise,'100-57340':g['100-53546-civic'],'100-19899-miura':g['100-54554']};
}
export const pack={shapes,wheels,features,openers};
