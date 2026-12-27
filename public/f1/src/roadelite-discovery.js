// HNJ65 1994 Land Rover Discovery, Mod Shop physical yellow and tan cabin.
// Actual boxy four-door Series 1 body, black bonnet panel, raised rear roof,
// independent yellow steels or silver alloy set, removable roof accessories.
import {tailor,shell,lipOver}from'./road100-tailor.js?v=1';
import {fit}from'./road100-sport.js?v=1';
import {five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';
import {overlandKit}from'./roadelite-overland-kit.js?v=1';
import {clubTools}from'./roadclub.js?v=5';
import {lin}from'./mesh.js?v=5';
const key='elite-hnj65',L=4.52,F=.87,WB=2.54,Z=F+WB;
const shape=fit({...shell,eliteCompactLOD:true,front:F,length:L,ownDoors:true,shoulder:[.059,.051],sill:.345,clearance:.035,fairing:.045,crisp:.010,well:.61,arches:[[.415,.014,0,1],[.415,.014,0,1]],
 body:[[0,1.067,1.05,.782],[.06,1.107,1.095,.829],[.18,1.153,1.143,.857],[.48,1.191,1.181,.875],[.87,1.209,1.197,.895],[1.18,1.217,1.208,.889],[1.44,1.227,1.215,.883],[1.7,1.237,1.226,.875],[2.26,1.242,1.234,.878],[2.84,1.247,1.239,.885],[3.41,1.25,1.24,.90],[3.82,1.25,1.24,.897],[4.22,1.247,1.235,.891],[4.46,1.236,1.224,.875],[4.52,1.221,1.21,.86]],
 nose:[[.36,.045],[.48,.017],[.62,.009],[.81,.015],[1.04,.025]],tail:[[.35,.036],[.53,.015],[.76,.012],[.96,.013],[1.2,.016]],sweep:[.072,.036],
 roof:[[1.34,1.23],[1.45,1.48],[1.58,1.74],[1.71,1.86],[1.87,1.89],[2.14,1.89],[2.40,1.92],[2.65,1.98],[3.03,1.99],[3.70,1.99],[4.22,1.99],[4.43,1.94],[4.50,1.72],[4.52,1.23]],
 cabin:{a:1.34,b:1.73,c:4.37,d:4.51,base:.79,roof:.71,door:2.52,quarter:4.28,closed:false,flat:true,crown:.023,round:.05,blend:.11,margin:[.93,.88],trim:.014,drop:.05,header:.165,glassTint:'#303335',low:.43},seat:2.05,trimming:['#906c41','#664b2e',true],columns:14,
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.012*smooth(d/.14)*smooth((1.28-d)/.21);},sideWidth(d,y,{w,t,top,axles}){return w-.027*t*t-.014*smooth((.55-y)/.18)+lipOver(axles,d,y,top,.017);},hem:(d,o)=>Math.max(.345,o),floor:()=>.35,eye:.13},[.385,.385])(WB);
const black=lin('#202125'),yellow=lin('#e8a712'),silver=lin('#c4c5c3'),red=lin('#b8292c'),gray=lin('#3e4143'),white=lin('#eceae3');
const wheel={...five,count:8,width:.020,lip:.022,dish:.032,tone:'#f4b512',cap:'#eeb00d',capRadius:.084,bright:false,polished:false,unpolished:true,hub:true,caliper:'#222324',holes:[.127,.026],variantSteel:{...five,count:5,width:.027,lip:.026,dish:.030,tone:'#bdbfbd',cap:'#d0d2d0',capRadius:.047,bright:true,polished:true,hub:true,caliper:'#292a2b'}};
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const{ctx,g,G,dz,hi,close,hero,far,prow,stern,side,bonnet,twin,grid,range,line,mouth,beam,joint,rod,drum,disc,blob,box,paint,PAINT,ink,clear,LENS,LIGHT,chrome,gloss,satin,ruby,C}=t,body=[paint,PAINT],dark=[black,satin],kit=overlandKit(t),cfg=ctx.spec.physicalConfiguration||'overland',over=cfg==='overland'||cfg==='competition',comp=cfg==='competition',steel=cfg==='base-steel',cm=C(.30,.68,.35);
 // Yellow enamel body with genuine matte-black bonnet and black square grille.
 grid(g,range(hi?16:7,u=>{const d=mix(.22,1.28,u);return range(hi?10:4,v=>bonnet(d,.66*(2*v-1),.006));}),black,satin,true);
 mouth(prow,[[-.005,.696,.94],[.43,.696,.94],[.51,.73,.925]],.008,dark,.012);
 if(hi){for(let j=0;j<5;j++){let y=.71+j*.04;line(prow,[[-.47,y],[.47,y]],.007,gray,satin,.023);}const {letters}=clubTools(t.kit);letters(g,(x,y,l)=>prow(-x,y,l),'LAND ROVER',0,1.077,.74,.078,black,satin,{lift:.012,pen:.18});}
 twin(()=>{
  blob(prow,[[.53,.713,.94],[.76,.713,.94],[.84,.752,.91]],black,satin,.012,{n:hi?12:6,r0:.009,r1:.012});
  blob(prow,[[.545,.74,.914],[.72,.74,.914]],clear,LENS,.021,{n:8,r0:.008,r1:.007});blob(prow,[[.735,.735,.915],[.82,.755,.91]],yellow,LIGHT,.022,{n:8,r0:.008,r1:.008});
  if(over){rod([[.77,.52,.04],[.76,.67,-.12],[.59,.74,-.17],[.45,.74,-.17]],.046,black,satin,hi?10:5);rod([[.67,.47,.03],[.67,.52,-.105]],.040,black,satin,7);}
  for(const [a,b]of[[1.55,2.48],[2.55,3.49]])if(hi){joint(side,[[a,1.20],[a,.59],[b,.59],[b,1.20]],.005,black,satin,.007);let p=side(b-.22,1.13,.009);box(p[0]+.009,1.13,b-.22,.021,.035,.13,black,satin);}
  if(hi){line(side,[[1.45,.67],[4.38,.67]],.017,black,satin,.010);rod([[.77,1.22,1.52],[.94,1.29,1.57]],.019,black,satin,8);box(.96,1.31,1.59,.095,.13,.16,black,satin);}
  // Period Discovery ribbed black window surrounds, B and C pillars.
  if(hi){for(const [d,w,y] of [[2.50,.085,1.80],[3.49,.115,1.83],[4.26,.16,1.91]]){const pane=ctx.pane;grid(g,[[pane(d-w/2,1.231),pane(d-w/2,y)],[pane(d+w/2,1.231),pane(d+w/2,y)]].map(row=>row.map(p=>[p[0]+.009,p[1],p[2]])),d===4.26?paint:black,d===4.26?PAINT:satin,true);}}
  // Black plastic overfenders, prominent on the original yellow Mod Shop release.
  for(const a of [F,Z]){const r=G.rF+.035;grid(g,range(hi?18:7,u=>{const q=Math.PI*u;return[side(a-r*Math.cos(q),G.rF+r*Math.sin(q),.010),side(a-(r+.046)*Math.cos(q),G.rF+(r+.046)*Math.sin(q),.035)]}),black,satin,true);}
  // Rear vertical lamp housing with separate amber/red segments.
  blob(stern,[[.76,.70,1.17],[.83,.70,1.17]],black,satin,.011,{n:7,r0:.011,r1:.010});
  for(const [y,col] of [[.77,ruby],[.91,yellow],[1.04,ruby]])blob(stern,[[.77,y-.05,y+.05],[.83,y-.05,y+.05]],col,LIGHT,.019,{n:6,r0:.006,r1:.006});
 });
 beam(prow,.84,[[.35,-.006],[.39,.065],[.52,.065],[.57,.008]],()=>[0,0,1],dark);
 beam(stern,.86,[[.35,-.006],[.40,.065],[.53,.06],[.57,.008]],()=>[0,0,1],dark);
 if(over)rod([[-.45,.74,-.17],[.45,.74,-.17]],.046,black,satin,hi?10:6);
 if(hi){box(0,.72,-.035,.34,.11,.019,black,satin);box(0,.72,4.58,.30,.10,.02,white,satin);}
 // Rear spare is physically mounted, fixed to the tailgate on this display.
 if(!comp)kit.spare({x:.25,y:1.13,d:4.56,r:.334,w:.17,wheel:steel?silver:yellow});
 if(over){
  kit.rack({a:2.15,b:4.24,y:2.05,w:.70,top:.125,color:black,slats:7,lights:true});
  if(!comp){kit.caseBox({x:0,y:2.18,d:3.36,w:1.12,h:.19,l:.94,color:gray});for(const s of [-1,1])kit.board({side:s,a:2.50,b:4.20,x:.73,y:2.32,w:.27,color:silver});kit.ladder({x:-.49,d:4.57,y:2.10,bottom:1.13});}
  else{kit.board({side:1,a:2.55,b:4.18,x:.72,y:2.25,w:.23,color:gray});kit.caseBox({x:.14,y:2.18,d:3.55,w:.7,h:.16,l:.65,color:black});}
  if(!comp){kit.snorkel({x:.79,d:1.18,y:1.86,bottom:1.17,end:1.74});if(hi)kit.jerry({x:-.50,y:1.16,d:4.60,color:red});}
 }
 // A genuine black rocker with metallic axle and bumper support.
 rod([[-.65,.43,F],[.65,.43,F]],.041,silver,t.kit.METAL,hi?8:5);
 rod([[-.65,.43,Z],[.65,.43,Z]],.041,silver,t.kit.METAL,hi?8:5);
}});
