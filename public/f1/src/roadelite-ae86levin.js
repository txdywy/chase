// JCV06 Elite 64 Toyota Corolla Levin AE86 Custom, Turn14 competition
// white-teal livery, cast lowered cambered suspension and large GT wing.
// Levin has fixed rectangular lamps (not the Trueno pop-up nose).
import{tailor,shell,lipOver}from'./road100-tailor.js?v=1';
import{fit,wipers}from'./road100-sport.js?v=1';
import{five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';
import{lin,STRIDE}from'./mesh.js?v=5';
const key='elite-jcv06',L=4.27,F=.84,WB=2.40,Z=F+WB;
const shape=fit({...shell,eliteCompactLOD:true,front:F,length:L,sill:.09,arches:[[.335,.01,0,1],[.34,.01,0,1]],studioCamber:.096,ownDoors:true,rhd:true,shoulder:[.075,.058],fairing:.051,crisp:.013,well:.53,
 body:[[0,.67,.69,.729],[.06,.696,.712,.768],[.18,.727,.746,.797],[.42,.757,.778,.829],[.84,.783,.8,.863],[1.10,.794,.807,.862],[1.36,.807,.81,.836],[1.62,.824,.82,.815],[1.92,.837,.829,.817],[2.26,.846,.833,.826],[2.55,.85,.845,.842],[2.88,.849,.871,.88],[3.24,.845,.884,.913],[3.52,.838,.868,.906],[3.79,.820,.839,.868],[4.04,.795,.810,.829],[4.21,.762,.785,.799],[4.27,.747,.769,.765]],
 nose:[[.105,.042],[.15,.009],[.242,.015],[.33,.017],[.45,.019],[.63,.022],[.70,.025]],tail:[[.13,.042],[.24,.017],[.41,.014],[.57,.016],[.72,.022]],sweep:[.057,.067],
 roof:[[1.31,.814],[1.43,.927],[1.59,1.097],[1.80,1.247],[1.95,1.277],[2.15,1.288],[2.35,1.281],[2.60,1.261],[2.86,1.186],[3.11,1.083],[3.36,.984],[3.65,.861],[3.77,.833]],
 cabin:{a:1.31,b:1.90,c:2.54,d:3.77,base:.698,roof:.605,door:2.64,quarter:3.46,drop:.19,separateGlazing:{inset:.015,lip:.007},glassTint:"#575454",crown:.023,round:.068,blend:.13,margin:[.94,.89],trim:.012,header:.025,frit:1.01,low:.055},seat:2.15,trimming:['#55b5d1','#188fa5',true],columns:14,
 bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*f*f+.013*bump(x-.42,.12)*smooth(d/.22)*(1-smooth((d-1.2)/.24));},
 sideWidth(d,y,{w,t,top,axles}){return w-.022*unit((y-.57)/.25)**1.4-.026*smooth((.32-y)/.18)+.026*bump(d-F,.44)+.026*bump(d-Z,.48)+.034*smooth((d-1.15)/.15)*(1-smooth((d-2.91)/.19))*smooth((.29-y)/.10)-.003*t+lipOver(axles,d,y,top,.016);},
 hem:(d,o)=>Math.max(o,.10),floor:()=>.10,eye:.07},[.318,.325])(WB);
const wheel={...five,count:5,width:.044,taper:[1.18,.89,.91,1.08],tone:'#ac8744',cap:'#b99758',capRadius:.045,dish:.056,lip:.031,bright:true,polished:true,hub:true,caliper:'#3c3a34'};
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const{g,dz,hi,close,hero,far,prow,stern,bonnet,side,twin,grid,range,line,lights,mouth,crate,beam,joint,trim,handle,rod,drum,blob,disc,box,paint,PAINT,ink,clear,LENS,LIGHT,chrome,gloss,satin,ruby,C}=t,black=[ink,satin],body=[paint,PAINT],tint=t.tint(paint,.68);
 // Levin twin clear rectangular lamps, black grille, ribbed cooler and drift bumper.
 mouth(prow,[[-.01,.508,.658],[.26,.508,.657],[.37,.523,.645]],.003,black,.012);
 if(hi)for(let j=0;j<4;j++)line(prow,[[-.36,.524+j*.037],[0,.524+j*.037],[.36,.524+j*.037]],.008,[.059,.064,.072],gloss,.021);
 twin(()=>{blob(prow,[[.381,.506,.665],[.438,.495,.678],[.655,.502,.675],[.746,.526,.645]],[.44,.49,.51],LENS,.010,{n:hi?15:7,across:3,r0:.012,r1:.013,rim:hi?[.004,...black,.009]:null});if(hi){for(let j=0;j<(close?10:4);j++){const x=.402+j*(close?.025:.061);line(prow,[[x,.521],[x,.65]],.003,[.74,.8,.82],LENS,.022);}blob(prow,[[.649,.52,.663],[.725,.533,.643]],[.67,.58,.45],LENS,.018,{n:7,r0:.009,r1:.01});}
 blob(prow,[[.54,.182,.318],[.69,.173,.322],[.76,.201,.30]],ink,satin,.012,{n:hi?12:5,r0:.012,r1:.016});});
 mouth(prow,[[-.015,.178,.365],[.31,.18,.366],[.46,.205,.345]],.0,black,.011);if(hi)crate(prow,.383,.188,.341,9,5,{l:.023,w:.005,c:[[.51,.55,.57],satin]});
 beam(prow,.78,[[.37,-.005],[.395,.021],[.432,.025],[.458,.001]],()=>[0,0,1],black);beam(prow,.78,[[.085,-.006],[.097,.034],[.133,.055],[.17,.032],[.188,.006]],()=>[0,0,1],black);
 if(hi){
  beam(prow,.777,[[.143,.005],[.185,.017],[.39,.021],[.427,.012]],()=>[0,0,1],black);
  twin(()=>{
   line(prow,[[.704,.407],[.74,.406],[.782,.4],[.853,.397],[.971,.396]],.011,lin('#cd1e31'),gloss,.028);
   blob(prow,[[.429,.36,.434],[.673,.365,.432]],clear,LENS,.038,{n:7,r0:.014,r1:.014});
   disc(prow,.544,.255,.031,[[.064,.048,.003,...chrome],[.048,.001,.005,...black]]);
   disc(bonnet,.30,.507,.003,[[.035,.029,.004,...chrome],[.029,.001,.007,...black]]);
  });
 }
 lights({front:[1.44,1.92],back:[2.74,3.46],belt:.844,post:[[2.64,2.62,.014]],w:.013,drop:.033,c:black,pillar:.011});
 joint(side,[[1.53,.825],[1.5,.65],[1.50,.26],[1.55,.165],[2.69,.165],[2.75,.31],[2.76,.819]],.003,tint);
 if(hi){handle(2.47,.755,body);twin(()=>{rod([[.72,.866,1.61],[.87,.915,1.60]],.016,...black,8);box(.869,.94,1.6,.125,.067,.125,...black);box(.868,.943,1.534,.112,.055,.012,...chrome);});trim([[1.16,.196],[1.50,.142],[2.65,.145],[2.90,.172]],.025,body,.008);}
 // Fixed competition wing bolted through the rear hatch, cyan/black hatch garnish.
 // Triangulated uprights leave both openings clear. The leading edge
 // of the foil starts at the forward bolt, not at the middle of the chord.
 const carbon=[ink,gloss];
 twin(()=>{
  const strut=points=>g.plateX(.689,points.map(([d,y])=>[dz(d),y]),.033,...carbon);
  strut([[3.738,.796],[3.807,.795],[4.027,1.121],[3.961,1.119]]);
  strut([[3.741,.801],[3.813,.787],[4.268,1.14],[4.214,1.164]]);
  strut([[3.94,1.071],[3.935,1.15],[4.285,1.201],[4.276,1.111]]);
  strut([[3.859,.934],[3.893,.979],[4.05,.992],[3.99,.945]]);
  box(.684,.823,3.789,.102,.045,.217,...black);
  if(close)for(const d of [3.995,4.208])drum([.69,1.128,d],'x',[[.012,.011],[.012,.022],[.001,.022]],...chrome,9);
 });
 const foil=g.n;
 g.wing({x0:-.69,x1:.69,z:dz(3.958),y:1.097,chord:.303,aoa:.113,th:.104,camber:.014,steps:hi?12:5,c:ink,m:gloss});
 // Paint on the wing follows its actual sampled airfoil. The same
 // strokes are smaller on the windscreen sun strip.
 if(close){
  const wing=(x,v)=>{
   const k=5.62-v*4.18,j=Math.floor(k),o=(foil+j)*STRIDE;
   return [-x*.856,mix(g.v[o+1],g.v[o+STRIDE+1],k-j)+.0018,mix(g.v[o+2],g.v[o+STRIDE+2],k-j)];
  };
  const glass=(x,v,l=.007)=>{
   const p=t.screen(0,.824+v*.093,-x*.62);
   return [p[0],p[1]+l,p[2]-l];
  };
  grid(g,range(3,v=>range(20,u=>glass((u-.5)*2.85,1.13-v*1.38,.002))),...black);
  const marks=[
   [[0,1,1,1],[.5,1,.5,0]],
   [[0,1,0,.22],[0,.22,.17,.04],[.17,.04,.85,.04],[.85,.04,1,.22],[1,.22,1,1]],
   [[0,1,.9,1],[.9,1,1,.86],[1,.86,1,.59],[1,.59,.87,.48],[.87,.48,0,.48],[0,.48,0,0],[.6,.48,1,0]],
   [[0,0,0,1],[0,1,1,0],[1,0,1,1]],
   [[0,.76,.24,1],[.24,1,.24,0]],
   [[.72,1,0,.35],[0,.35,.9,.35],[.7,.58,.7,0]]
  ];
  for(const surface of [wing,glass])marks.forEach((strokes,i)=>{
   const origin=i===5?5.15:i*1.17;
   for(const [x,y,X,Y] of strokes){
    const a=X-x,b=Y-y,len=Math.hypot(a,b),w=.109/len;
    grid(g,range(5,u=>[-1,1].map(s=>{
     const v=mix(y,Y,u)+s*w*a;
     return surface((origin+mix(x,X,u)-s*w*b+.34*v-3.22)/6.52,v);
    })),i>=4?lin('#09c0df'):[.91,.93,.93],satin);
   }
  });
 }
 twin(()=>{
  blob(stern,[[.325,.493,.636],[.43,.483,.646],[.694,.488,.645],[.771,.509,.626]],ruby,LIGHT,.013,{n:hi?15:6,across:3,r0:.011,r1:.011});
  if(hi){
   line(stern,[[.346,.611],[.618,.612],[.758,.606]],.009,[.72,.039,.034],LENS,.026);
   line(stern,[[.337,.57],[.337,.625]],.012,...chrome,.024);
   line(stern,[[.675,.38],[.732,.38],[.771,.38],[.843,.38],[.967,.38]],.011,lin('#cd1e31'),gloss,.015);
  }
 });
 beam(stern,.76,[[.10,-.007],[.122,.043],[.17,.06],[.231,.037],[.259,-.003]],()=>[0,0,1],black);
 if(hi){
  drum([.508,.171,4.26],'z',[[.053,-.12],[.056,.052],[.045,.055],[.037,.035]],...chrome,close?20:9);
  drum([.508,.171,4.26],'z',[[.04,.04],[.001,.04]],...black,close?20:9);
 }
 if(!far){const teal=lin('#02b9d5');for(const s of [-1,1]){rod([[s*.49,.69,2.34],[s*.51,1.12,2.40],[s*.46,1.18,2.57],[s*.43,.55,3.14]],.023,teal,gloss,hi?9:5);rod([[s*.49,1.16,2.52],[-s*.46,.57,3.13]],.016,teal,gloss,hi?8:4);}if(hi)t.under([],4.04);if(close)wipers(t,...black);}
}});
