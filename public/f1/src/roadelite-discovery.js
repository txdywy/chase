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
const shape=fit({...shell,eliteCompactLOD:true,front:F,length:L,ownDoors:true,shoulder:[.059,.051],sill:.424,clearance:.035,fairing:.045,crisp:.010,well:.61,arches:[[.415,.014,0,1],[.415,.014,0,1]],
 body:[[0,1.067,1.05,.782],[.06,1.107,1.095,.829],[.18,1.153,1.143,.857],[.48,1.191,1.181,.875],[.87,1.209,1.197,.895],[1.18,1.217,1.208,.889],[1.44,1.227,1.215,.883],[1.7,1.237,1.226,.875],[2.26,1.242,1.234,.878],[2.84,1.247,1.239,.885],[3.41,1.25,1.24,.90],[3.82,1.25,1.24,.897],[4.22,1.247,1.235,.891],[4.46,1.236,1.224,.875],[4.52,1.221,1.21,.86]],
 nose:[[.562,.017],[.62,.009],[.81,.015],[1.04,.025]],tail:[[.562,.015],[.76,.012],[.96,.013],[1.2,.016]],sweep:[.072,.036],
 roof:[[1.27,1.22],[1.48,1.48],[1.69,1.756],[1.834,1.884],[1.94,1.913],[2.37,1.915],[2.47,1.933],[2.55,1.984],[3.03,1.99],[3.70,1.99],[4.22,1.99],[4.43,1.94],[4.50,1.72],[4.52,1.23]],
 cabin:{a:1.27,b:1.85,c:4.276,d:4.51,base:.824,roof:.743,door:2.48,quarter:4.224,separateGlazing:{inset:.014,lip:.006},closed:false,flat:true,crown:.023,round:.05,blend:.11,margin:[.93,.88],trim:.014,drop:.05,header:.115,glassTint:'#303335',low:.39},seat:2.05,trimming:['#906c41','#664b2e',true],columns:14,
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.012*smooth(d/.14)*smooth((1.28-d)/.21);},sideWidth(d,y,{w,t,top,axles}){return w-.027*t*t-.014*smooth((.55-y)/.18)+lipOver(axles,d,y,top,.017);},hem:(d,o)=>Math.max(.424+.138*smooth((.55-d)/.37)+.138*smooth((d-3.84)/.34),o),floor:()=>.438,eye:.13},[.385,.385])(WB);
const black=lin('#202125'),yellow=lin('#e8a712'),silver=lin('#c4c5c3'),red=lin('#b8292c'),gray=lin('#3e4143'),white=lin('#eceae3');
const wheel={...five,count:8,width:.034,lip:.022,dish:.032,tone:'#ffae07',cap:'#eeb00d',capRadius:.084,bright:false,polished:false,unpolished:true,hub:true,caliper:'#222324',holes:[.127,.026],variantSteel:{...five,count:5,width:.027,lip:.026,dish:.030,tone:'#bdbfbd',cap:'#d0d2d0',capRadius:.047,bright:true,polished:true,hub:true,caliper:'#292a2b'}};
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const{ctx,g,G,dz,hi,close,hero,far,prow,stern,side,bonnet,twin,grid,range,line,mouth,beam,joint,rod,drum,disc,blob,box,paint,PAINT,ink,clear,LENS,LIGHT,chrome,gloss,satin,ruby,C}=t,body=[paint,PAINT],dark=[black,satin],kit=overlandKit(t),cfg=ctx.spec.physicalConfiguration||'overland',over=cfg==='overland'||cfg==='competition',comp=cfg==='competition',steel=cfg==='base-steel',cm=C(.30,.68,.35);
 // Radiused satin bonnet mask, wider at the screen.
 grid(g,range(hi?16:7,u=>{const d=mix(.243,1.25,u),w=.58+.068*smooth(u/.115)+.046*u;return range(hi?10:4,v=>bonnet(d,w*(2*v-1),.008));}),black,satin);
 mouth(prow,[[0,.755,1.00],[.417,.756,1.00],[.485,.776,.986]],0,dark,.013);
 if(hi)for(let j=0;j<4;j++){const y=.797+j*.049;line(prow,[[-.47,y],[0,y],[.47,y]],.01,gray,satin,.023);}
 twin(()=>{
  blob(prow,[[.483,.751,.993],[.694,.753,.992],[.807,.786,.963]],black,satin,.014,{n:hi?10:5,r0:.012,r1:.021});
  blob(prow,[[.495,.775,.978],[.686,.776,.975]],clear,LENS,.024,{n:7,r0:.009,r1:.009});
  blob(prow,[[.698,.774,.976],[.811,.79,.956]],lin('#ec8219'),gloss,.025,{n:7,r0:.008,r1:.011});
  if(over){
   rod([[.36,.665,-.151],[.731,.665,-.147],[.821,.736,-.118],[.821,.918,-.105],[.756,.999,-.107],[.36,1.003,-.149]],.026,black,gloss,hi?8:4);
   rod([[.36,.543,-.155],[.36,1.032,-.155]],.033,black,gloss,hi?8:4);
   if(hi){
    for(const y of [.776,.881])rod([[.365,y,-.146],[.821,y,-.112]],.016,black,satin,6);
    box(.226,.909,-.107,.182,.094,.059,gray,satin);
    box(.226,.909,-.14,.152,.073,.011,silver,LENS);
   }
  }
  if(hi){
   for(const [a,b]of[[1.48,2.478],[2.497,3.35]]){
    joint(side,[[a,1.214],[a,.447],[Math.min(b,2.94),.447],[b,b>3?.845:.447],[b,1.212]],.004,lin('#856117'),satin,.005);
    const p=side(b-.135,1.113,.009);
    box(p[0]+.009,1.113,b-.135,.026,.087,.144,black,satin);
   }
   line(side,[[1.349,.638],[2.45,.64],[2.947,.64]],.019,paint,PAINT,.009);
   rod([[.779,1.245,1.534],[.917,1.289,1.568]],.017,black,satin,7);
   box(.932,1.299,1.581,.133,.11,.125,black,gloss);
   box(.932,1.299,1.647,.113,.088,.009,silver,cm);
   const panel=(d,y,l=0)=>{const p=ctx.pane(d,y);return[p[0]+.009+l,y,p[2]];};
   for(const [a,b]of [[3.312,3.511],[4.135,4.304]]){
    grid(g,[[panel(a,1.225),panel(a,1.858)],[panel(b,1.225),panel(b,1.858)]],paint,PAINT,true);
   }
   grid(g,[[panel(3.45,1.22),panel(3.45,1.309)],[panel(4.24,1.22),panel(4.24,1.309)]],paint,PAINT,true);
   line(panel,[[3.51,1.324],[3.511,1.787],[3.539,1.817],[4.128,1.817],[4.189,1.774],[4.103,1.334],[4.075,1.307],[3.542,1.307],[3.51,1.324]],.019,black,gloss,.017);
  }
  for(const a of [F,Z]){
   const r=G.rF+.035;
   grid(g,range(hi?16:7,u=>{const q=Math.PI*u;return[side(a-r*Math.cos(q),G.rF+r*Math.sin(q),.007),side(a-(r+.044)*Math.cos(q),G.rF+(r+.044)*Math.sin(q),.016)]}),paint,PAINT,true);
  }
  blob(stern,[[.735,.744,1.082],[.821,.741,1.094],[.852,.767,1.044]],red,gloss,.014,{n:7,r0:.017,r1:.017});
  for(const [y,col,m] of [[.783,ruby,LIGHT],[.855,clear,LENS],[.951,ruby,LIGHT]])blob(stern,[[.746,y-.034,y+.034],[.838,y-.034,y+.034]],col,m,.026,{n:5,r0:.006,r1:.006});
  box(.59,.543,4.581,.216,.073,.023,ruby,LIGHT);
  box(.677,.543,4.596,.07,.073,.011,yellow,gloss);
 });
 beam(prow,.867,[[.515,-.006],[.528,.065],[.668,.065],[.71,.008]],()=>[0,0,1],dark);
 beam(stern,.868,[[.49,-.006],[.511,.065],[.598,.06],[.631,.008]],()=>[0,0,1],dark);
 if(over){
  rod([[-.37,1.003,-.15],[.37,1.003,-.15]],.027,black,gloss,hi?8:5);
  box(0,.601,-.102,.389,.157,.151,black,satin);
  if(close)rod([[0,.628,-.189],[0,.55,-.198],[.041,.551,-.198],[.042,.583,-.198]],.01,silver,cm,7);
 }
 if(hi){
  box(-.475,.816,4.547,.322,.124,.041,black,satin);
  box(-.475,.816,4.571,.215,.076,.013,lin('#174431'),gloss);
 }
 if(!comp)kit.spare({x:.161,y:1.045,d:4.575,r:.368,w:.192,wheel:steel?silver:yellow});
 if(over){
  kit.rack({a:1.89,b:4.298,y:2.044,w:.719,top:.164,color:black,slats:5});
  for(const x of [-.503,-.281,.281,.503]){
   drum([x,2.142,1.851],'z',[[.09,.051],[.104,.035],[.104,-.039],[.086,-.041]],black,satin,hi?14:7);
   drum([x,2.142,1.81],'z',[[.085,0],[.001,-.004]],white,LENS,hi?14:7);
   if(hero)rod([[x-.065,2.183,1.8],[x-.02,2.118,1.8],[x+.011,2.151,1.8],[x+.065,2.115,1.8]],.009,black,satin,5);
  }
  if(!comp){
   for(const x of [-.331,.331])box(x,2.147,2.392,.636,.214,.934,black,gloss);
   box(0,2.19,3.58,1.408,.193,1.389,gray,satin);
   box(0,2.305,3.58,1.425,.056,1.406,silver,cm);
   for(const s of [-1,1]){
    const x=.772*s;
    if(close){
     // Three aligned rows of open, round punched holes.
     for(let j=0;j<3;j++)for(let i=0;i<15;i++){
      const d=2.53+.12*i,y=2.113+.132*j;
      grid(g,range(hero?16:8,u=>{
       const a=u*2*Math.PI,dy=Math.cos(a),dd=Math.sin(a),k=Math.max(Math.abs(dy),Math.abs(dd));
       return [[x,y+.041*dy,dz(d+.041*dd)],[x,y+.066*dy/k,dz(d+.06*dd/k)]];
      }),silver,cm,s>0);
     }
     for(const y of [2.047,2.179,2.311,2.443])box(x,y,3.37,.044,.016,1.81,silver,cm);
     for(const d of [2.814,3.94])drum([x,2.243,d],'x',[[.09,-s*.036],[.09,s*.031],[.063,s*.052],[.001,s*.054]],black,gloss,12);
    }else box(x,2.245,3.37,.041,.394,1.8,silver,cm);
   }
   for(const x of [-.621,-.319])rod([[x,1.143,4.578],[x,1.845,4.494],[x,2.078,4.331]],.022,black,gloss,7);
   for(let j=0;j<4;j++)rod([[-.62,1.169+j*.216,4.579-j*.026],[-.32,1.169+j*.216,4.579-j*.026]],.021,black,satin,6);
   rod([[-.56,2.161,4.353],[.201,2.162,4.353]],.031,red,satin,7);
   box(.199,2.157,4.352,.146,.099,.069,red,satin);
   rod([[-.841,1.139,1.23],[-.845,1.284,1.361],[-.782,1.864,1.771],[-.79,1.895,1.839]],.044,black,gloss,hi?9:5);box(-.791,1.889,1.837,.129,.082,.132,black,satin);
  }else{
   kit.board({side:1,a:2.55,b:4.18,x:.72,y:2.25,w:.23,color:gray});
   kit.caseBox({x:.14,y:2.18,d:3.55,w:.7,h:.16,l:.65,color:black});
  }
 }else for(const [d,y] of [[2.14,1.935],[3.633,2.011]])box(0,y,d,1.053,.024,.429,black,gloss);
 // A genuine black rocker with metallic axle and bumper support.
 rod([[-.65,.43,F],[.65,.43,F]],.041,silver,t.kit.METAL,hi?8:5);
 rod([[-.65,.43,Z],[.65,.43,Z]],.041,silver,t.kit.METAL,hi?8:5);
}});
