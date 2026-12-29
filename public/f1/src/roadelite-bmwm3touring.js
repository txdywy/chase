// HWR93 Elite 64 BMW M3 Touring: G81 Frozen Portimao Blue satin wagon
// with separate long kidney grilles, LED optics, black roof rails and four exhausts.
import{tailor,shell,lipOver}from'./road100-tailor.js?v=1';
import{fit,wipers}from'./road100-sport.js?v=1';
import{five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';
const key='elite-hwr93',L=4.80,F=.94,WB=2.857,Z=F+WB;
const shape=fit({...shell,eliteCompactLOD:true,front:F,length:L,sill:.143,arches:[[.352,.008,0,1],[.365,.01,0,1]],ownDoors:true,shoulder:[.103,.083],fairing:.071,crisp:.012,
 body:[[0,.78,.78,.733],[.05,.80,.82,.815],[.16,.837,.855,.864],[.38,.875,.89,.911],[.62,.909,.930,.955],[.94,.935,.955,.979],[1.20,.946,.960,.972],[1.42,.955,.960,.942],[1.68,.963,.965,.928],[2.08,.969,.97,.927],[2.50,.971,.975,.930],[2.94,.974,.981,.949],[3.39,.976,.986,.986],[3.797,.973,.988,1.0],[4.16,.962,.973,.984],[4.45,.945,.949,.947],[4.65,.921,.927,.904],[4.80,.882,.900,.861]],
 nose:[[.15,.035],[.26,.016],[.40,.010],[.52,.008],[.66,.011],[.75,.018],[.80,.03]],tail:[[.15,.037],[.26,.02],[.46,.012],[.65,.013],[.80,.018],[.90,.025]],sweep:[.09,.065],
 roof:[[1.46,.966],[1.57,1.07],[1.79,1.27],[2.04,1.423],[2.19,1.452],[2.43,1.466],[2.85,1.468],[3.27,1.46],[3.72,1.436],[4.05,1.416],[4.21,1.394],[4.38,1.29],[4.56,1.06],[4.68,.93]],
 cabin:{a:1.46,b:2.12,c:4.13,d:4.68,base:.772,roof:.707,door:2.76,quarter:4.335,drop:.24,cap:"#11131a",glassTint:"#696358",separateGlazing:{inset:.016,lip:.007},flat:true,crown:.025,round:.08,blend:.13,margin:[.94,.93],trim:.012,header:.032,frit:.97},seat:2.34,trimming:['#beb9ae','#202124',true],columns:15,
 bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*smooth(f)+(.032*bump(x-.32,.089)-.013*bump(x-.43,.067))*smooth(d/.3)*(1-smooth((d-1.37)/.24));},
 sideWidth(d,y,{w,t,top,axles}){return w-.014*bump(y-.505,.17)-.031*unit((y-.69)/.30)**1.55-.039*smooth((.37-y)/.23)+.014*bump(d-F,.55)+.031*bump(d-Z,.56)+.033*smooth((d-1.26)/.20)*(1-smooth((d-3.43)/.22))*smooth((.30-y)/.12)-.004*t+lipOver(axles,d,y,top,.014);},
 hem:(d,o)=>Math.max(o,.143),floor:()=>.147,eye:.09},[.34,.352])(WB);
const wheels={...five,count:10,split:.06,width:.014,lip:.017,dish:.026,taper:[1.12,.90,.86,1.12],tone:'#232426',cap:'#35373a',bright:false,polished:false,unpolished:true,hub:true,caliper:'#292e35'};
export const pack=tailor(key,{shape,wheel:wheels,parts:t=>{
 const {g,dz,hi,close,hero,far,prow,stern,side,bonnet,twin,grid,range,line,lights,beam,joint,trim,handle,rod,drum,blob,box,disc,paint,PAINT,ink,clear,LENS,LIGHT,chrome,gloss,satin,ruby,C}=t,black=[ink,satin],body=[paint,PAINT],tint=t.tint(paint,.65);
 // Vertical G81 kidney pair: dark sculpted inset, a thin black center rib and horizontal slats.
 twin(()=>{blob(prow,[[.023,.22,.61],[.052,.194,.699],[.115,.19,.72],[.256,.195,.718],[.336,.26,.69],[.390,.36,.565]],ink,satin,.014,{n:hi?20:8,across:hi?5:3,r0:.022,r1:.022,rim:hi?[.007,[.08,.087,.09],gloss,.018]:null});
 if(hi)for(let j=0;j<8;j++){const y=.25+j*.059;const a=.047,b=.366-.068*smooth((y-.56)/.125)-.056*smooth((.36-y)/.11);line(prow,[[a,y],[b,y]],.008,[.064,.072,.085],gloss,.029);}
 // Thin slanted headlights with two blue/white LED elements.
 blob(prow,[[.409,.665,.764],[.48,.656,.788],[.61,.673,.796],[.75,.699,.783],[.862,.735,.760]], [.048,.053,.066],gloss,.010,{n:hi?18:8,across:3,r0:.012,r1:.015,rim:hi?[.004,...black,.009]:null});
 if(hi){line(prow,[[.451,.686],[.537,.683],[.673,.701],[.793,.744]],.006,[.72,.75,.78],LENS,.022);for(const [x,y]of [[.51,.697],[.68,.722]]){if(close)disc(prow,x+.013,y+.025,.016,[[.039,.031,.003,...chrome],[.031,.0005,.006,[.18,.23,.29],LENS]]);line(prow,[[x-.025,y+.014],[x,y-.012],[x+.052,y+.019]],.010,[.84,.87,.88],LENS,.024);line(prow,[[x-.01,y+.033],[x+.037,y+.041]],.005,[.19,.45,.70],LENS,.023);}}
 // Angular three intake inlets, lower black chin wrap and front fender gills.
 blob(prow,[[.373,.218,.302],[.465,.199,.399],[.615,.208,.409],[.731,.25,.32]],ink,satin,.012,{n:hi?15:6,across:3,r0:.02,r1:.02});
 if(hi){for(const x of [.46,.535,.61])line(prow,[[x,.23],[x-.031,.378]],.009,[.058,.064,.078],gloss,.024);line(prow,[[.811,.25],[.819,.476]],.016,...black,.017);blob(side,[[1.31,.772,.806],[1.356,.66,.827],[1.39,.627,.817],[1.482,.726,.762]],ink,satin,.009,{n:10,r0:.006,r1:.009});if(close)line(side,[[1.35,.795],[1.426,.773]],.003,[.33,.35,.37],gloss,.017);}
 });
 beam(prow,.90,[[.132,-.008],[.145,.032],[.174,.055],[.205,.028],[.218,.004]],u=>[.017*smooth((u-.62)/.19),.005,1],black);
 lights({front:[1.56,2.16],back:[4.01,4.334],belt:.975,post:[[2.78,2.77,.014],[3.57,3.49,.032]],w:.014,drop:.032,c:black,pillar:.013});
 for(const [a,b]of [[1.64,2.76],[2.79,3.565]]){joint(side,[[a,.956],[a-.028,.74],[a-.03,.30],[a,.20],...(b>3?[[3.19,.20],[3.34,.39],[3.435,.625]]:[[b-.03,.20],[b,.37]]),[b,.953]],.004,t.shut);if(hi)twin(()=>{line(side,[[b-.30,.835],[b-.119,.84]],.017,...black,.006);line(side,[[b-.288,.842],[b-.13,.847]],.013,...body,.019);});}
 if(hi)twin(()=>{rod([[.79,.987,1.77],[.912,1.027,1.77]],.017,...black,7);g.loft([[1.68,.07,1.007,1.06],[1.74,.20,1.002,1.093],[1.83,.215,1.00,1.091],[1.92,.13,1.012,1.057]].map(([d,w,bot,top])=>({x:.918,z:dz(d),w,bot,top,e:3.5})),{seg:close?16:8,sub:1,c:ink,m:gloss});rod([[.57,1.435,2.18],[.575,1.482,2.53],[.577,1.48,3.02],[.576,1.446,3.87],[.57,1.399,4.12]],.023,...black,hi?9:5);});
 if(hi)trim([[1.32,.247],[1.62,.19],[3.22,.188],[3.44,.22]],.025,black,.010);
 // Wagon hatch black roof spoiler, rear LED L clusters and real quad tailpipes.
 g.wing({x0:-.694,x1:.694,z:dz(4.253),y:1.39,chord:.29,aoa:.035,th:.22,camber:.025,steps:hi?12:5,c:ink,m:gloss});
 if(hi){
  box(0,1.361,4.382,.49,.019,.023,ruby,LIGHT);
  rod([[0,1.444,3.69],[0,1.494,3.82],[0,1.437,3.86]],.026,...black,7);
 }
 blob(stern,[[-.753,.713,.767],[.753,.713,.767]],ink,gloss,.009,{n:hi?15:5,r0:.004,r1:.004});
 twin(()=>{
  blob(stern,[[.222,.694,.762],[.345,.66,.767],[.617,.665,.771],[.75,.707,.827],[.84,.734,.836],[.91,.704,.817],[1.015,.741,.84],[1.10,.818,.837]],ink,gloss,.016,{n:hi?26:9,across:3,r0:.006,r1:.01});
  line(stern,[[.265,.718],[.372,.697],[.611,.703],[.77,.78],[.815,.788],[.85,.787],[.874,.779],[.907,.756],[.949,.753],[1.012,.774],[1.073,.822]],.023,ruby,LIGHT,.028);
  if(hi){
   line(stern,[[.32,.743],[.618,.749],[.733,.795]],.009,[.71,.037,.019],LENS,.028);

   line(stern,[[.794,.33],[.794,.479]],.012,ruby,LENS,.012);
   for(const x of [.186,.324]){
    drum([x,.228,4.781],'z',[[.062,-.09],[.062,.062],[.056,.07],[.047,.07],[.045,.028]],...chrome,close?18:10);
    drum([x,.228,4.781],'z',[[.047,.061],[.001,.06]],...black,close?18:10);
   }
  }
 });
 beam(stern,.91,[[.145,-.005],[.164,.035],[.221,.062],[.30,.035],[.34,.005]],()=>[0,0,1],black);
 if(hi){
  // The two stamped plates use opposite reading directions.
  // Coordinates in a 5 x 7 lettering grid, top left origin.
  const letters={H:['0006','4046','0343'],W:['0016233640'],E:['40000646','0333'],L:['000646'],I:['2026'],T:['0040','2026'],6:['400006464303'],4:['000343','4046']};
  for(const [face,y,sign,lift] of [[prow,.441,-1,.049],[stern,.582,1,.022]]){
   blob(face,[[-.299,y-.066,y+.066],[.299,y-.066,y+.066]],ink,satin,lift,{n:6,r0:.007,r1:.007});
   blob(face,[[-.287,y-.055,y+.055],[.287,y-.055,y+.055]],clear,satin,lift+.005,{n:6,r0:.005,r1:.005});
   line(face,[[-sign*.262,y-.051],[-sign*.262,y+.051]],.019,[.035,.09,.34],satin,lift+.01);
   if(hero)Array.from('HW ELITE64').forEach((ch,i)=>{
    for(const path of letters[ch]||[])line(face,path.match(/../g).map(([u,v])=>
     [sign*(-.221+i*.048+u*.008+(6-v)*.0015),y+.031-v*.0103]),.0045,...black,lift+.013);
   });
   disc(face,0,face===prow?.752:.825,.013,[[.039,.032,.005,...chrome],[.032,.023,.008,...black],[.023,.0005,.009,[.035,.22,.55],gloss]]);
  }
  if(close){
   line(side,[[3.757,.769],[3.737,.784],[3.737,.904],[3.755,.92],[3.95,.92],[3.967,.905],[3.967,.785],[3.947,.769],[3.757,.769]],.003,t.shut,satin,.005);
   for(const [j,c] of [[0,[.034,.43,.83]],[1,[.026,.06,.37]],[2,[.76,.016,.018]]]){
    const x=.363+j*.018;
    line(stern,[[x,.819],[x+.018,.857]],.008,c,gloss,.015);
   }
   line(stern,[[.427,.818],[.443,.858],[.452,.827],[.482,.858],[.47,.818]],.007,...black,.016);
  }
  for(const x of [-.42,-.071,.071,.42])box(x,.178,4.775,.022,.075,.162,ink,satin);
  t.under([],4.5);if(close)wipers(t,...black);
 }
}});
