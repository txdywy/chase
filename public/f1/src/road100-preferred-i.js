// Four distinct 2003 Preferred tools drawn against their own physical photos.
// A donor hot-rod's engine/radiator tooling is reused as construction code only;
// the 18587 coupe's axles, shell and proportions are independent.
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=3';
import {features as hot} from './road100-mid-a.js?v=1';
const U=t=>Math.max(0,Math.min(1,t)),s=t=>U(t)**2*(3-2*U(t)),mix=(a,b,t)=>a+(b-a)*t,B=(x,r)=>Math.exp(-((x/r)**2));
const P=o=>({fairing:.06,crisp:.009,clearance:.022,ownDoors:true,fan:29,columns:14,shoulder:[.085,.075],sill:.16,flare:[0,.54,.67],cuts:[[0,.04,.09,.16,.23,.31,.40,.50,.60,.70,.80,.90,.96,1],[0,.10,.22,.38,.54,.70,.84,.94,1]],...o});
const cab=(a,b,c,d,base,roof,door,quarter,more={})=>({a,b,c,d,base,roof,door,quarter,crown:.032,round:.045,trim:.015,margin:[.91,.77],blend:.21,pull:[.075,.045,-.025,-.04],...more});
const ford=P({thin:true,front:.55,length:3.68,eye:.22,sill:.29,well:d=>d<1.13?.18:.52,shoulder:[.047,.038],arches:[[.008,-.23,0,1],[.425,.021,0,.87]],
 body:[[0,.36,.36,.125],[.18,.37,.38,.18],[.55,.38,.38,.23],[.76,.40,.40,.25],[1.05,.41,.41,.25],[1.27,.51,.50,.40],[1.43,.90,.89,.56],[1.55,1.045,1.02,.61],[1.81,1.074,1.036,.62],[2.15,1.07,1.03,.63],[2.46,1.065,1.02,.63],[2.72,1.04,.99,.60],[2.98,.98,.96,.59],[3.22,.89,.87,.56],[3.46,.72,.70,.51],[3.68,.61,.60,.43]],
 nose:[[.30,.022],[.37,0]],tail:[[.31,.09],[.44,.03],[.56,0],[.61,.03]],sweep:[.028,.075],
 roof:[[1.44,1.08],[1.455,1.31],[1.48,1.48],[1.54,1.57],[1.65,1.61],[1.83,1.61],[2.26,1.61],[2.40,1.60],[2.49,1.57],[2.55,1.49],[2.59,1.31],[2.64,1.07]],
 cabin:cab(1.43,1.52,2.52,2.66,.59,.56,2.27,2.53,{round:.021,flat:true,closed:true,header:.09,margin:[.64,.60],drop:.095,trim:.023,low:.12,pull:[.012,.008,-.009,-.012]}),seat:2.02,trimming:['#eee8db','#d8d3c8',true],
 sideWidth(d,y,{w,t}){return w-.017*t*t+.013*B(y-.94,.055)*s((d-1.38)/.15);},hem:(d,o)=>Math.max(o,.29),floor:()=>.29});
const shoe=P({front:.94,length:4.78,eye:.17,sill:.18,shoulder:[.11,.082],
 body:[[0,.77,.80,.79],[.08,.83,.88,.86],[.25,.89,.92,.91],[.52,.92,.96,.94],[.94,.948,.977,.947],[1.23,.96,.971,.94],[1.55,.966,.966,.925],[1.79,.970,.962,.907],[2.12,.97,.962,.905],[2.45,.967,.961,.911],[2.77,.970,.967,.921],[3.09,.956,.976,.935],[3.44,.933,.980,.947],[3.67,.915,.973,.949],[3.96,.897,.950,.942],[4.24,.877,.918,.921],[4.51,.835,.873,.884],[4.67,.799,.823,.831],[4.78,.762,.791,.78]],
 nose:[[.19,.10],[.31,.032],[.45,0],[.63,.025],[.79,.048]],tail:[[.19,.09],[.32,.03],[.50,0],[.77,.015]],sweep:[.095,.071],
 roof:[[1.56,.966],[1.70,1.105],[1.91,1.292],[2.12,1.422],[2.30,1.452],[2.60,1.453],[2.83,1.447],[3.05,1.397],[3.30,1.25],[3.56,1.065],[3.72,.92]],
 cabin:cab(1.55,2.15,3.3,3.73,.73,.59,2.79,3.43,{flat:false,header:.066,round:.07,chrome:true,margin:[.94,.88],trim:.014}),seat:2.42,trimming:['#eae6da','#c7c5be',true],
 shoulderAt:d=>[.066+.035*B(d-.94,.53)+.046*B(d-3.66,.63),.05+.035*B(d-.94,.56)+.033*B(d-3.65,.6)],
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.012*B(x,.24)*s(d/.22)*s((1.47-d)/.26);},sideWidth(d,y,{w,t}){return w-.036*t*t+.014*B(y-.68,.085)-.016*B(d-2.32,.72)*B(y-.38,.15);},hem:(d,o)=>Math.max(.18,o),floor:()=>.18});
const rod=P({front:.70,length:4.23,eye:.20,sill:.18,shoulder:[.18,.13],well:.53,
 body:[[0,.67,.46,.39],[.10,.76,.54,.56],[.32,.82,.68,.74],[.53,.84,.77,.84],[.70,.85,.79,.89],[.97,.87,.76,.86],[1.20,.89,.74,.82],[1.44,.92,.77,.76],[1.67,.93,.82,.73],[1.94,.94,.87,.72],[2.23,.94,.88,.73],[2.55,.93,.87,.76],[2.85,.91,.84,.81],[3.12,.89,.80,.87],[3.23,.88,.79,.89],[3.50,.83,.73,.86],[3.75,.73,.66,.79],[4.02,.61,.56,.68],[4.23,.53,.49,.50]],
 nose:[[.17,.13],[.28,.036],[.43,0],[.63,.03]],tail:[[.19,.12],[.31,.026],[.44,0],[.57,.018]],sweep:[.105,.125],
 cabin:{...cab(1.60,1.94,2.98,3.08,.62,.59,2.60,3.06,{header:.07}),open:{foot:[1.60,.62],top:[1.90,.54,1.26],bow:.015,bare:true,plain:true}},seat:2.39,
 lid:{start:1.64,end:3.08,half:d=>.52*s((d-1.64)/.12)*s((3.08-d)/.15)+.026,open:.31},trimming:['#d3d3cc','#aeb0ae',true],
 shoulderAt:d=>[.09+.11*B(d-.7,.55)+.13*B(d-3.23,.58),.07+.10*B(d-.7,.55)+.11*B(d-3.23,.58)],
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)-.120*B(x-.34,.12)*s(d/.16)*s((1.42-d)/.26);},sideWidth(d,y,{w,t}){return w-.039*t*t+.026*B(y-.43,.090)-.12*B(d-1.13,.29)*B(y-.68,.17);},hem:(d,o)=>Math.max(.18,o,.22*s((d-1.15)/.2)*s((3.03-d)/.25)),floor:()=>.18});
const ang=P({front:.59,length:3.50,eye:.19,sill:.20,shoulder:[.105,.085],well:.55,clearance:.024,
 body:[[0,.66,.71,.50],[.05,.73,.77,.58],[.16,.79,.84,.68],[.35,.86,.92,.735],[.59,.915,.963,.78],[.81,.955,.975,.77],[1.00,.99,.99,.745],[1.18,1.02,1.01,.72],[1.40,1.035,1.025,.70],[1.71,1.038,1.03,.705],[2.04,1.04,1.035,.716],[2.35,1.04,1.04,.738],[2.71,1.04,1.06,.78],[2.96,1.025,1.042,.775],[3.22,1.016,1.025,.76],[3.42,.985,1.008,.735],[3.5,.96,.99,.69]],
 nose:[[.22,.07],[.31,.03],[.47,0],[.70,.02],[.90,.055]],tail:[[.22,.08],[.32,.03],[.50,0],[.78,.02],[.97,.025]],sweep:[.095,.055],
 roof:[[1.16,1.028],[1.25,1.25],[1.39,1.47],[1.56,1.61],[1.73,1.66],[1.96,1.67],[2.31,1.67],[2.69,1.67],[3.05,1.66],[3.28,1.61],[3.43,1.48],[3.49,1.03]],
 cabin:cab(1.16,1.57,3.23,3.49,.66,.61,1.96,2.05,{closed:true,flat:true,round:.045,crown:.04,margin:[.88,.79],trim:.018,header:.10}),seat:1.78,trimming:['#c4c5c8','#b7b8bd',true],
 shoulderAt:d=>[.075+.057*B(d-.59,.43)+.048*B(d-2.71,.46),.061+.051*B(d-.59,.43)+.045*B(d-2.71,.46)],
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.022*B(x,.30)*s(d/.14)*s((1.13-d)/.16);},sideWidth(d,y,{w,t}){return w-.028*t*t+.016*B(y-.80,.065);},hem:(d,o)=>Math.max(.20,o),floor:()=>.20});
const F=['100-56567-yellow','100-56567-orange'],S=['100-56568-black','100-56568-mint'],R=['100-56569-orange','100-56569-blue'];
export const shapes={...Object.fromEntries(F.map(k=>[k,ford])),...Object.fromEntries(S.map(k=>[k,shoe])),...Object.fromEntries(R.map(k=>[k,rod])),'100-56570':ang};
const hub={count:5,width:.028,lip:.024,twist:0,dish:.045,bright:true,polished:true,tone:'#d4d4cf',cap:'#d9d9d6',holes:[.091,.014,1.1]};
export const wheels={...Object.fromEntries(F.map(k=>[k,{...hub,count:10,width:.010,holes:[.087,.015,1.0],front:{...hub,count:10,width:.009,holes:[.080,.012,1.0]}}])),...Object.fromEntries(S.map(k=>[k,{...hub,count:10,width:.010,holes:[.095,.013,1.0]}])),...Object.fromEntries(R.map(k=>[k,{...hub,count:5,width:.034,dish:.024,holes:undefined}])),'100-56570':{...hub,count:10,width:.010,holes:[.082,.012,1.0]}};
export function features(kit){
 const {C,CHROME,METAL,LENS,LIGHT,GLASS,lin,grid,range,tint,seal,grille}=kit,{shop,letters}=clubTools(kit),H=hot(kit,{graffiti:true}),{branded}=parts26(kit),steel=lin('#d7d7d1'),ice=lin('#f0eee0'),black=lin('#17191b'),red=lin('#b51c23'),white=lin('#f0eee4'),mat=C(.46,.05,.40),dark=C(.36,.03,.60);
 const pipe=(c,f,pts,r=.013,col=steel,m=CHROME,l=.018)=>c.g.tube(pts.map(([x,y])=>f(x,y,l)),r,r,{sides:c.hi?8:5,c:col,m,up:[0,1,0]});
 const face=(c,f,a,b,y0,y1,col,m,l=.02,reverse=true)=>grid(c.g,range(c.hi?16:7,t=>[f(mix(a,b,t),y0,l),f(mix(a,b,t),y1,l)]),col,m,reverse);
 const bumper=(c,f,w,y)=>pipe(c,f,range(c.hi?18:8,t=>{let x=mix(-w,w,t);return [x,y+.035*(x/w)**2]}),.036,steel,CHROME,.035);
 const lamp=(c,f,x,y,r,col=ice,m=LENS)=>{const p=f(x,y,.027);shop(c).lamp([p[0],p[1],p[2]-c.G.z0],[0,0,f===c.prow?-1:1],r,{c:col,m,ring:steel,out:.016,bucket:.027});};
 const doors=(c,a,b,y,floor=.34)=>c.twin(()=>{c.line(c.side,[[a,y],[a+.04,floor],[b-.04,floor],[b,y]],.006,tint(c.paint,.24),seal,.009,true);c.line(c.side,[[b-.28,y-.10],[b-.12,y-.10]],.013,steel,CHROME,.018,true);});
 const license=(c,label,y,w=.15)=>{face(c,c.stern,-w,w,y-.05,y+.05,black,mat,.03,false);if(c.hi)letters(c.g,(x,y,l)=>c.stern(x,y,l+.032),label,0,y,2*w*.88,.058,ice,mat,{pen:.14});};
 const f32=c=>{const k=c.key;c.key='hundred-54508';try{H['hundred-54508'](c);}finally{c.key=k;}
  const {g,dz,twin}=c,{box,rod}=shop(c);
  // Actual little #5 car's separate painted radiator rim and rectangular rear lamps.
  grid(g,range(c.hi?18:8,t=>{const z=.104+.012*Math.sin(t*Math.PI*2),x=mix(-.235,.235,t);return [[x,.963,dz(z)],[x,.994,dz(z)],[x,1.001,dz(z+.03)]];}),c.paint,c.PAINT,true);
  twin(()=>{face(c,c.stern,.26,.40,.57,.65,red,LIGHT,.040,false);pipe(c,c.stern,[[.25,.56],[.41,.56],[.41,.66],[.25,.66],[.25,.56]],.008,steel,CHROME,.043);if(c.close){rod([[.30,.34,.48],[.43,.29,.55],[.56,.29,.58]],.022,steel,CHROME,7);}});
  bumper(c,c.stern,.43,.43);license(c,'RACER',.49,.13);
  if(c.close)for(const k of [0,1])branded(c,k,'GOODYEAR',(k?c.G.rR:c.G.rF)-.020,.016,.33);
  if(c.close){ // White upholstered backs and the narrow real rear slot.
   twin(()=>{g.loft([[2.14,.145,1.12,1.385],[2.19,.155,1.10,1.43],[2.26,.15,1.11,1.426],[2.31,.128,1.13,1.39]].map(([d,w,bot,top])=>({x:.32,z:dz(d),w,bot,top,e:3.2})),{seg:c.hi?14:7,sub:1,c:white,m:C(.65,.03,.3)});
    if(c.pane&&c.rail){const patch=(a,b,lo,hi,material,color,lift)=>grid(g,range(c.hi?12:6,t=>{const d=mix(a,b,t),bot=c.bonnet(d,c.S.cabin.base)[1]-.012,top=c.rail(d)[1]-.004;return range(c.hi?4:3,u=>{const y=mix(Math.max(bot,Math.min(top-.003,lo(d))),Math.min(top,hi(d)),u),p=c.pane(d,y);p[0]+=lift;return [p[0],p[1],p[2]];});}),color,material,true);
     // Stamp the one long chopped side aperture from the exact side photo.
     const lo=()=>1.247,up=()=>1.426;patch(1.48,1.57,()=>.9,()=>1.65,c.PAINT,c.paint,.020);patch(2.36,2.63,()=>.9,()=>1.65,c.PAINT,c.paint,.020);
     patch(1.57,2.36,()=>.9,lo,c.PAINT,c.paint,.020);patch(1.57,2.36,up,()=>1.65,c.PAINT,c.paint,.020);
     patch(1.57,2.36,lo,up,GLASS,lin('#24272a'),.024);
    }
    if(c.screen){
     grid(g,range(c.hi?9:4,t=>range(c.hi?8:4,u=>{const p=c.screen(2,.39+.22*t,.52*u);p[1]+=.010;p[2]+=.019;return p;})),lin('#24282a'),GLASS,true);
    }
   });
  }
 };
 const sh=c=>{const {g,twin,bonnet,dz,hi}=c,{box,rod}=shop(c);
  bumper(c,c.prow,.72,.42);bumper(c,c.stern,.73,.37);
  face(c,c.prow,-.68,.68,.53,.76,black,grille,.025);for(let j=0;j<4;j++)pipe(c,c.prow,[[-.64,.55+j*.055],[0,.55+j*.055],[.64,.55+j*.055]],.011);
  g.lathe([0,.65,dz(.015)],[[.121,-.03],[.124,-.01],[.10,.006],[.001,.019]],{axis:'z',segs:hi?24:10,c:steel,m:CHROME});
  twin(()=>{lamp(c,c.prow,.72,.80,.100);face(c,c.stern,.71,.82,.57,.70,red,LIGHT,.026,false);c.line(c.side,[[.27,.76],[1.3,.79],[2.12,.70],[3.24,.52],[4.45,.50]],.015,steel,CHROME,.016,true);});
  doors(c,1.73,2.90,.96,.38);license(c,'2 COOL',.48);
  const d=.79,y=bonnet(d,0)[1];box(0,y-.035,d,.27,.075,.34,black,mat);box(0,y+.042,d,.25,.073,.29,steel,METAL);box(0,y+.095,d-.023,.26,.066,.24,steel,CHROME);box(0,y+.095,d-.147,.18,.045,.02,black,grille);
  if(hi){for(let j=0;j<6;j++)rod([[-.106+j*.042,y+.138,d-.12],[-.106+j*.042,y+.138,d+.11]],.009,steel,CHROME,6);const {drum}=shop(c);for(const x of [-.076,0,.076])drum([x,y+.155,d-.045],'y',[[.033,-.01],[.036,0],[.028,.018],[.014,.018]],steel,CHROME,12);}
 };
 const ro=c=>{const {g,hi,twin,dz,bonnet}=c,{box,rod,drum}=shop(c);
  // Actual vertical grille, chrome exposed engine and full flowing fenders.
  const {x,y}= {x:.23,y:.58};g.loft([{z:dz(.035),w:.25,bot:.30,top:.89,e:3.5},{z:dz(.11),w:.25,bot:.30,top:.89,e:3.5}],{seg:hi?22:10,c:steel,m:CHROME});
  face(c,c.prow,-.21,.21,.34,.82,black,grille,.04);if(hi)for(let i=0;i<9;i++){let x=-.18+i*.045;pipe(c,c.prow,[[x,.35],[x,.81]],.007,steel,CHROME,.047);}
  twin(()=>{const p=c.prow(.56,.74,.014);shop(c).lamp([p[0],p[1],p[2]-c.G.z0],[0,0,-1],.088,{c:ice,m:LENS,ring:steel,out:.022,bucket:.031});rod([[.33,.45,.19],[.48,.51,.22],[.56,.55,.25]],.025,steel,CHROME,7);
   box(.53,.70,1.05,.19,.16,.61,steel,CHROME);
   // Fixed exposed chrome side bank, four raised pipes visible above the fender.
   c.blob(c.side,[[.79,.58,.78],[.92,.56,.82],[1.16,.55,.84],[1.42,.57,.86]],black,mat,.012,{n:c.hi?14:6,across:4,r0:.012,r1:.014});
   for(let j=0;j<4;j++){const d=.84+j*.14;const q=c.side(d,.685,.025);rod([[q[0]-.025,.775,d],[q[0]+.017,.668,d],[q[0]+.032,.555,d+.055]],.028,steel,CHROME,hi?9:5);}rod([[.65,.245,1.02],[.73,.245,1.45],[.76,.245,2.48]],.039,steel,CHROME,8);
   face(c,c.stern,.32,.45,.50,.61,red,LIGHT,.024,false);
  });
  box(0,.60,.95,.38,.28,.66,steel,METAL);box(0,.80,.93,.22,.10,.35,steel,CHROME);bumper(c,c.prow,.54,.36);bumper(c,c.stern,.57,.37);doors(c,1.66,2.82,.89,.36);
  if(!c.far){twin(()=>{const form=(rows)=>g.loft(rows.map(([d,w,bot,top])=>({x:.28,z:dz(d),w,bot,top,e:3.2})),{seg:c.hi?14:7,sub:1,c:lin('#cdcfcc'),m:C(.64,.06,.23)});form([[2.02,.22,.36,.54],[2.16,.31,.35,.56],[2.48,.31,.35,.57],[2.54,.23,.38,.55]]);form([[2.49,.26,.45,.86],[2.55,.31,.44,.94],[2.64,.31,.44,.94],[2.69,.23,.47,.86]]);});
   const wheelX=-.275,wheelY=.88,wheelD=2.03,begin=g.n;
   g.tube(range(c.hi?36:17,t=>[wheelX+.115*Math.cos(t*2*Math.PI),wheelY+.115*Math.sin(t*2*Math.PI),dz(wheelD+.055*Math.sin(t*2*Math.PI))]),.011,.011,{sides:c.hi?7:5,c:black,m:mat,up:[0,0,1]});
   for(let j=begin;j<g.n;j++){const o=j*17;g.v[o+13]=wheelX;g.v[o+14]=wheelY;g.v[o+15]=dz(wheelD);g.v[o+16]=3;}
  }
 };
 const va=c=>{const {g,twin,hi,pane,dz,paint,PAINT}=c;
  bumper(c,c.prow,.61,.38);bumper(c,c.stern,.62,.37);
  face(c,c.prow,-.37,.37,.40,.83,black,grille,.021);pipe(c,c.prow,[[-.39,.41],[-.39,.84],[.39,.84],[.39,.41],[-.39,.41]],.018,steel,CHROME,.032);
  for(let j=0;j<(hi?12:6);j++){let x=mix(-.33,.33,j/(hi?11:5));pipe(c,c.prow,[[x,.43],[x,.81]],.006,steel,CHROME,.034);}
  twin(()=>{lamp(c,c.prow,.60,.79,.088);face(c,c.stern,.59,.67,.48,.59,red,LIGHT,.023,false);
   // Opaque rear cargo sides fitted to the same shell as the cab, no transparent invented rear side doors.
   grid(g,range(c.close?17:8,t=>{const d=mix(1.99,3.42,t),q=c.rail(d),bottom=1.04;return range(c.hi?8:4,u=>{const y=mix(bottom,q[1]-.016,u),p=pane(d,y);return [p[0]+.008,y,p[2]];});}),paint,PAINT,true);
   c.line(c.side,[[1.18,.98],[1.25,.45],[1.96,.45],[1.99,1.04]],.006,tint(paint,.23),seal,.012,true);
   c.line(c.side,[[1.68,.93],[1.86,.93]],.012,steel,CHROME,.017,true);
   c.line(c.side,[[.26,.73],[.77,.82],[1.16,.91]],.006,tint(paint,.24),seal,.009,true);
   if(!c.far){const surface=(d,y,l=0)=>{const p=pane(d,y);return [p[0]+.022+l,p[1],p[2]];};
    c.blob(surface,[[2.03,1.24,1.44],[2.15,1.20,1.48],[2.38,1.19,1.43],[2.78,1.20,1.40],[3.14,1.24,1.37],[3.30,1.27,1.32]],lin('#c52325'),mat,.006,{n:c.hi?22:8,across:4,r0:.022,r1:.008});
    c.line(surface,[[2.03,1.32],[2.15,1.46],[2.38,1.42],[2.78,1.39],[3.14,1.36],[3.30,1.30],[3.14,1.24],[2.78,1.20],[2.38,1.19],[2.15,1.22],[2.03,1.32]],.008,lin('#f3de68'),mat,.013,true);

   }
  });
  if(c.hi)for(const sign of [-1,1])letters(g,(x,y,l)=>{const p=pane(2.64-sign*x,y);return [sign*(p[0]+.037+l),p[1],p[2]];},'HOT WHEELS',0,1.322,.98,.105,lin('#f1d62c'),mat,{pen:.16,slant:.30,gap:1.04});
  license(c,'ANGLIA',.48,.13);pipe(c,c.stern,[[0,.45],[0,.99]],.006,tint(paint,.22),seal,.017);
 };
 return {...Object.fromEntries(F.map(k=>[k,f32])),...Object.fromEntries(S.map(k=>[k,sh])),...Object.fromEntries(R.map(k=>[k,ro])),'100-56570':va};
}
export function openers(kit,more){const {C,CHROME,METAL,lin,pair,tint}=kit,{carve,tools}=more,steel=lin('#c7c8c5'),iron=lin('#35383b'),black=lin('#17191b'),mat=C(.55,.05,.14);
 return {'100-56570'(c,parts){const {g,G,paint}=c,{box,rod,drum}=tools(c),hinge=[7,0,.40,.09],cut=[[1,0,0,.48],[-1,0,0,.48],[0,0,1,1.16],[0,-1,0,-.40]];
  // Narrow central clip incl grille, as exact opened specimen shows stationary wheel arches.
  carve(c,[{pick:(p,t)=>t<parts.cabin||t>=parts.features,cut,hinge,back:(r,t)=>t<parts.cabin?[.014,tint(paint,.62),c.PAINT]:null}],kit);
  box(0,.33,.71,.70,.08,.89,black,mat);box(0,.55,.80,.34,.26,.58,iron,mat);box(0,.75,.78,.24,.13,.40,steel,CHROME);pair(g,()=>{box(.23,.72,.80,.19,.16,.54,steel,CHROME);for(let j=0;j<4;j++){let d=.58+j*.12;rod([[.22,.62,d],[.36,.52,d],[.38,.43,d+.04]],.020,steel,METAL,8);}});drum([0,.85,.77],'y',[[.115,-.02],[.14,0],[.14,.023],[.001,.023]],steel,CHROME,20);
 }};
}
export const pack={shapes,wheels,features,openers};
