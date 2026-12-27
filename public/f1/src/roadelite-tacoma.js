// HNJ64 2017 Toyota Tacoma Mod Shop, the Hot Wheels designer's own real
// white Double Cab with #58 graphics, black overland bed rack and gray boxes.
// Default expedition, native base, canopy, and tent configs are one physical SKU.
import {tailor,shell,lipOver}from'./road100-tailor.js?v=1';
import {fit}from'./road100-sport.js?v=1';
import {five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';
import {overlandKit}from'./roadelite-overland-kit.js?v=1';
import {clubTools}from'./roadclub.js?v=5';
import {lin}from'./mesh.js?v=5';
const key='elite-hnj64',L=5.30,F=.94,WB=3.23,Z=F+WB,BED0=3.57,BED1=5.17;
const shape=fit({...shell,eliteCompactLOD:true,front:F,length:L,ownDoors:true,sill:.44,clearance:.03,arches:[[.450,.021,0,1],[.45,.022,0,1]],fairing:.05,crisp:.013,shoulder:[.091,.073],well:.62,
 body:[[0,1.155,1.17,.803],[.07,1.203,1.212,.869],[.24,1.25,1.261,.902],[.57,1.283,1.299,.935],[.94,1.304,1.318,.954],[1.20,1.308,1.320,.95],[1.52,1.313,1.318,.933],[1.83,1.32,1.321,.915],[2.28,1.325,1.326,.917],[2.73,1.332,1.332,.918],[3.17,1.331,1.331,.929],[3.48,1.324,1.325,.944],[3.69,1.316,1.317,.953],[3.94,1.31,1.313,.972],[4.17,1.309,1.315,.984],[4.45,1.302,1.309,.981],[4.76,1.297,1.302,.957],[5.05,1.281,1.288,.929],[5.24,1.262,1.269,.908],[5.30,1.249,1.255,.887]],
 nose:[[.45,.056],[.60,.021],[.80,.015],[.99,.017],[1.14,.03]],tail:[[.46,.046],[.63,.02],[.84,.012],[1.10,.017],[1.25,.023]],sweep:[.082,.040],
 roof:[[1.44,1.32],[1.58,1.47],[1.83,1.74],[2.08,1.91],[2.31,1.96],[2.68,1.966],[3.13,1.952],[3.41,1.91],[3.53,1.73],[3.57,1.33]],
 cabin:{a:1.44,b:2.16,c:3.43,d:3.58,base:.83,roof:.743,door:2.57,quarter:3.41,closed:false,flat:true,crown:.022,round:.067,blend:.15,margin:[.94,.9],trim:.012,header:.045,drop:.095,glassTint:'#34373a',low:.33},seat:2.36,trimming:['#212324','#343438'],columns:14,
 lid:{start:BED0,end:BED1,half:()=>.71,open:.93,c:'#25282c',m:[.5,.05,.3]},
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.018*bump(x-.46,.15)*smooth(d/.22)*smooth((1.4-d)/.28);},
 sideWidth(d,y,{w,t,top,axles}){return w-.028*t*t-.021*smooth((.62-y)/.22)+lipOver(axles,d,y,top,.026);},hem:(d,o)=>Math.max(o,.44),floor:()=>.445,eye:.10},[.416,.416])(WB);
const black=lin('#202227'),grey=lin('#66696b'),silver=lin('#c7c7c5'),red=lin('#c8282c'),amber=lin('#d69a22'),white=lin('#f2f2ed');
const wheel={...five,count:10,width:.016,lip:.032,dish:.038,tone:'#73777b',cap:'#33363b',capRadius:.058,bright:false,polished:false,unpolished:true,hub:true,caliper:'#202123',lug:.008};
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const{ctx,g,G,dz,hi,close,hero,far,prow,stern,side,bonnet,twin,grid,range,line,mouth,beam,joint,rod,drum,disc,blob,box,paint,PAINT,ink,clear,LENS,LIGHT,chrome,gloss,satin,ruby,C}=t,body=[paint,PAINT],dark=[black,satin],kit=overlandKit(t),cfg=ctx.spec.physicalConfiguration||'overland',over=cfg==='overland'||cfg==='tent',cap=cfg==='cap',tent=cfg==='tent',cm=C(.30,.61,.38);
 // Tacoma 3rd generation hexagonal grille with wide sharp headlight sockets,
 // white angular hood, separate black trim and low recovery bumper.
 mouth(prow,[[-.01,.82,1.089],[.36,.82,1.09],[.51,.865,1.06],[.56,.956,1.025]],.014,dark,.017);
 if(hi){const {letters}=clubTools(t.kit);letters(g,(x,y,l)=>prow(-x,y,l),'TOYOTA',0,.965,.73,.105,white,satin,{lift:.035,pen:.21});}
 twin(()=>{
  blob(prow,[[.57,.91,1.115],[.70,.90,1.10],[.83,.951,1.075],[.90,1.00,1.071]],black,satin,.014,{n:hi?17:6,r0:.014,r1:.009,across:4});
  if(hi){line(prow,[[.59,1.083],[.72,1.061],[.85,1.048]],.014,white,LENS,.023);line(prow,[[.80,1.012],[.865,1.044]],.016,amber,LIGHT,.024);}
  disc(prow,.744,.62,.026,[[.062,.052,.005,black,satin],[.052,.0005,.008,clear,LENS]]);
  // Actual black fender flare around all four wheels.
  for(const a of [F,Z]){const r=G.rF+.043;grid(g,range(hi?20:8,u=>{const q=mix(-.02,Math.PI+.02,u),d=a-r*Math.cos(q),y=G.rF+r*Math.sin(q);return [side(d,y,.018),side(a-(r+.06)*Math.cos(q),G.rF+(r+.06)*Math.sin(q),.042),side(a-(r+.085)*Math.cos(q),G.rF+(r+.085)*Math.sin(q),.009)];}),black,satin,true);}
  if(over){rod([[.78,.54,.05],[.86,.59,-.10],[.66,.62,-.17],[.49,.61,-.18]],.043,black,satin,hi?10:5);rod([[.55,.53,-.15],[.55,.58,-.19]],.022,red,gloss,8);}
  if(hi){for(const[a,b]of[[1.71,2.56],[2.60,3.46]]){joint(side,[[a,1.30],[a,.73],[b,.73],[b,1.28]],.004,black,satin,.007);let p=side(b-.24,1.205,.009);box(p[0]+.007,1.205,b-.24,.025,.030,.14,black,satin);}
   rod([[.81,1.34,1.66],[1.00,1.39,1.72]],.022,black,satin,8);box(1.02,1.41,1.73,.11,.13,.17,black,satin);line(side,[[1.56,.66],[3.46,.66]],.025,black,satin,.015);}
  // Rear vertical black tail light housing and two red lenses.
  blob(stern,[[.75,.84,1.225],[.85,.84,1.225]],black,satin,.013,{n:8,r0:.011,r1:.011});
  for(const y of [.93,1.09])blob(stern,[[.768,y-.06,y+.06],[.842,y-.06,y+.06]],ruby,LIGHT,.021,{n:6,r0:.007,r1:.007});
 });
 beam(prow,.86,[[.45,-.003],[.51,.065],[.65,.076],[.72,.003]],()=>[0,0,1],dark);
 beam(stern,.89,[[.44,-.004],[.49,.055],[.65,.057],[.70,-.005]],()=>[0,0,1],dark);
 if(over)rod([[-.49,.61,-.18],[.49,.61,-.18]],.043,black,satin,8);
 // Narrow raised, dark hood intake on the physical custom Tacoma.
 if(hi){grid(g,range(9,u=>{let d=mix(.53,.91,u);return range(6,v=>{let p=bonnet(d,mix(-.23,.23,v),.008);p[1]+=.027*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);return p;});}),black,satin,true);}
 // Correct open pickup load floor and independent modular racks and
 // accessories; bed cap and tent can replace the actual overland structure.
 box(0,.941,(BED0+BED1)/2,1.35,.035,BED1-BED0-.06,black,satin);
 if(hi)for(let j=-4;j<=4;j++)rod([[j*.145,.968,BED0+.04],[j*.145,.968,BED1-.06]],.007,grey,satin,5);
 if(over){
  // Real 4-legged bed rack and diagonal stays, dark crossbars.
  for(const s of [-1,1]){
   for(const d of [3.67,5.03])rod([[s*.73,1.30,d],[s*.69,1.95,d]],.046,black,satin,8);
   rod([[s*.69,1.95,3.67],[s*.69,1.95,5.03]],.037,black,satin,8);rod([[s*.72,1.31,3.80],[s*.69,1.95,4.46]],.030,black,satin,8);
   if(!tent){kit.caseBox({x:s*.715,y:1.54,d:4.31,w:.174,h:.37,l:.87,color:silver});kit.board({side:s,a:3.76,b:4.95,x:.83,y:1.91,w:.13,color:grey});}
  }
  kit.rack({a:3.63,b:5.07,y:1.985,w:.68,color:black,top:.13,slats:6});
  kit.rack({a:2.10,b:3.20,y:2.01,w:.58,top:.065,slats:4});
  if(tent)kit.tent({x:0,y:2.12,d:4.31,w:1.42,l:1.34,h:.23,color:grey});
  else {kit.caseBox({x:0,y:2.12,d:4.30,w:.69,h:.18,l:1.04,color:black});kit.spare({x:.31,y:1.18,d:5.35,r:.35,w:.17,wheel:black});kit.jerry({x:-.35,y:.95,d:5.42,color:red});}
  kit.snorkel({x:.81,d:1.28,y:1.94,bottom:1.26,end:1.90});
 }else if(cap){
  // Real alternate shell cap, fitted over bed, dark tinted fixed glazing.
  g.loft([[3.61,1.40,1.31,1.38],[3.70,1.58,1.31,1.91],[4.03,1.63,1.31,1.96],[4.89,1.61,1.31,1.96],[5.10,1.53,1.31,1.91],[5.18,1.45,1.31,1.64]].map(([d,w,bot,top])=>({x:0,z:dz(d),w,bot,top,e:5})),{seg:hi?16:8,sub:close?2:1,c:black,m:satin});
  twin(()=>{grid(g,[[[.825,1.47,dz(3.75)],[.825,1.79,dz(3.75)]],[[.825,1.47,dz(4.93)],[.825,1.79,dz(4.93)]]],grey,t.kit.GLASS,true);});
 }
 rod([[-.70,.41,F],[.70,.41,F]],.042,silver,t.kit.METAL,hi?8:6);rod([[-.70,.41,Z],[.70,.41,Z]],.042,silver,t.kit.METAL,hi?8:6);
}});
