// Original US 1968 casting editions, not the later RLC/100% reissues.
// 6212 Custom Firebird: transparent windshield, molded cream interior,
// no rare late doorlines, two hood power bulges, opening metal hood.
// 6213 Custom Fleetside: long low El Camino-inspired body, black vinyl
// roof, flush black hinged bed tonneau, original notch and zinc tail panel.
import{tailor,shell,lipOver}from'./road100-tailor.js?v=1';
import{fit}from'./road100-sport.js?v=1';
import{five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';
import{parts26}from'./road26f.js?v=3';
import{lin,STRIDE}from'./mesh.js?v=5';
const fb='vintage-6212-us-red',fl='vintage-6213-us-blue';
const oldShell={...shell,eliteCompactLOD:true,ownDoors:true,eye:.095,clearance:.032,sill:.296,fairing:.072,crisp:.012,sidewall:[.007,.008],arches:[[.345,.012,0,1],[.37,.014,0,1]],well:.52};
const fFront=.82,fWB=2.74,fRear=fFront+fWB,fL=4.62;
const fshape=fit({...oldShell,front:fFront,length:fL,shoulder:[.078,.059],
 body:[[0,.754,.748,.828],[.07,.807,.794,.858],[.21,.85,.84,.907],[.46,.894,.884,.948],[.82,.925,.914,.964],[1.11,.937,.926,.963],[1.43,.941,.934,.951],[1.71,.948,.942,.943],[2.04,.944,.936,.928],[2.32,.945,.938,.931],[2.62,.959,.948,.965],[2.94,.980,.971,.997],[3.25,.989,.979,1.014],[3.56,.988,.979,1.025],[3.83,.978,.970,1.010],[4.13,.949,.938,.977],[4.40,.915,.903,.931],[4.55,.875,.868,.886],[4.62,.861,.855,.86]],
 nose:[[.300,.083],[.380,.051],[.46,.018],[.60,.010],[.79,.018],[.85,.04]],tail:[[.36,.080],[.43,.045],[.63,.008],[.78,.010],[.87,.034]],sweep:[.070,.048],
 roof:[[1.58,.951],[1.72,1.09],[1.88,1.31],[1.96,1.39],[2.15,1.39],[2.76,1.33],[3.02,1.13],[3.18,1.005]],
 cabin:{a:1.58,b:1.95,c:2.95,d:3.16,base:.743,roof:.66,door:2.76,quarter:3.02,solo:true,open:{foot:[1.60,.715],top:[1.93,.642,1.355],bow:.026,bare:true},crown:.029,round:.058,frit:.80,glassTint:'#899997'},seat:2.25,trimming:['#ded2b7','#d9ccb2',true],columns:15,
 lid:{start:1.68,end:3.21,half:d=>.715-.042*bump(d-1.73,.18),open:.43,c:'#d0c7ad',m:[.64,.04,.24]},
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.048*bump(x-.258,.105)*smooth((d-.36)/.20)*smooth((1.40-d)/.12)+.008*bump(x,.04);},
 sideWidth(d,y,{w,t,top,axles}){return w-.051-.030*t*t+.018*bump(d-fFront,.42)+.024*bump(d-fRear,.46)-.020*bump(d-2.20,.76)*bump(y-.58,.21)+lipOver(axles,d,y,top,.016);},hem:(d,o)=>Math.max(.296,o),floor:()=>.296},[.321,.350])(fWB);
const pFront=.86,pWB=2.91,pRear=pFront+pWB,pL=4.85,B0=2.80,B1=4.72;
const pshape=fit({...oldShell,front:pFront,length:pL,shoulder:[.068,.052],
 body:[[0,.790,.788,.833],[.09,.836,.831,.856],[.25,.876,.869,.883],[.50,.91,.902,.915],[.86,.937,.929,.932],[1.14,.947,.938,.938],[1.43,.95,.941,.94],[1.73,.95,.94,.94],[2.08,.95,.94,.942],[2.41,.949,.942,.947],[2.78,.953,.946,.951],[3.04,.965,.955,.954],[3.39,.973,.965,.963],[3.77,.979,.971,.972],[4.08,.977,.967,.968],[4.44,.956,.949,.950],[4.72,.921,.917,.919],[4.85,.889,.884,.883]],
 nose:[[.30,.08],[.37,.038],[.52,.008],[.72,.009],[.83,.023]],tail:[[.30,.079],[.43,.033],[.65,.007],[.79,.012],[.87,.018]],sweep:[.025,.025],
 roof:[[1.43,.94],[1.57,1.07],[1.75,1.22],[1.97,1.365],[2.15,1.416],[2.36,1.415],[2.55,1.367],[2.67,1.20],[2.80,.95]],
 cabin:{a:1.43,b:1.99,c:2.52,d:2.80,base:.734,roof:.55,door:2.47,quarter:2.53,sideOpen:true,periodSeat:true,crown:.029,round:.063,blend:.15,margin:[.93,.86],header:.058,trim:.014,low:.046,glassTint:'#6e858b',paint:'#29292c',matt:true,flat:true,screenInset:[[.04,.94],[.08,.91]]},seat:2.24,trimming:['#252529','#1c1c20',true],columns:15,
 lid:{start:B0,end:B1,half:d=>.811-.018*bump(d-4.69,.13),open:.76,c:'#272729',m:[.65,.04,.24]},
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.062*bump(x,.20)*smooth((d-.37)/.12)*smooth((1.14-d)/.12);},
 sideWidth(d,y,{w,t,top,axles}){return w-.018-.028*t*t+.020*bump(d-pFront,.43)+.024*bump(d-pRear,.49)+lipOver(axles,d,y,top,.014);},hem:(d,o)=>Math.max(.296,o),floor:()=>.295},[.322,.350])(pWB);
const wheel={...five,count:5,holes:[.128,.048,1.18],width:.028,lip:.027,dish:.028,bright:true,polished:true,hub:true,taper:[1.18,.88,1,1.22],cap:'#d7dbdc',tone:'#bfc4c4',caliper:'#383738',front:{...five,count:5,holes:[.122,.044,1.18],width:.026,lip:.025,dish:.023,bright:true,polished:true,hub:true,cap:'#d7dbdc',taper:[1.16,.90,1,1.20],tone:'#bfc4c4'}};
const black=lin('#1c1c1d'),cast=lin('#c2c3c1'),red=lin('#ac3029'),cream=lin('#dcd0b4'),creamDark=lin('#bcb097'),blackRoof=lin('#242426');
function ring(t){const{ctx,G,hi}=t;if(hi){const{hoop}=parts26(t.kit);for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.018,.001],[R-.020,.0035],[R-.033,.0035],[R-.035,.001]],[.61,.016,.023],t.kit.enamel);}}}
function baseDetails(t,length){
 const {ctx,g,G,hi,far,box,rod,drum,C}=t,zinc=C(.3,.63,.37);
 if(!far){box(0,.29,length*.50,1.43,.037,length*.64,cast,t.kit.METAL);if(hi)for(const d of [G.S.front,G.S.front+G.WB])rod([[-.61,.30,d],[.61,.30,d]],.026,cast,zinc,8);}
 ring(t);
}
const fOutline=[[0,.13],[.57,.13],[.645,.24],[.66,1.31],[.61,1.51],[0,1.55]];
const fPack=tailor(fb,{shape:fshape,wheel,parts:t=>{
 const{ctx,g,G,dz,hi,close,hero,prow,stern,side,bonnet,twin,grid,range,line,mouth,beam,joint,rod,disc,blob,box,drum,paint,PAINT,clear,LENS,LIGHT,satin,gloss,ruby,C}=t,zinc=C(.29,.60,.37),metal=[cast,zinc],uphol=C(.58,.03,.26),dark=[black,satin];
 // 1968 casting's two black nose apertures, center spear, zinc perimeter;
 // physical original does not have modern LED optics.
 twin(()=>{blob(prow,[[.055,.59,.796],[.31,.586,.803],[.67,.595,.795],[.758,.62,.772]],black,satin,.012,{n:hero?20:hi?12:7,r0:.010,r1:.015,rim:[.018,...metal,.028]});
 if(hi)for(let j=0;j<5;j++){const y=.625+j*.027;line(prow,[[.10,y],[.70,y]],.004,lin('#353538'),satin,.021);}
 // US early car has no door molding at all; real side exhaust below sill.
 if(hi){line(side,[[.55,.917],[1.05,.943],[1.48,.946]],.003,lin('#8f2727'),satin,.007);for(let j=0;j<4;j++){const d=1.75+j*.090;rod([[.76,.350,d],[.87,.305,d+.06],[.985,.305,d+.09]],.028,cast,zinc,8);}rod([[.91,.312,1.80],[.98,.306,1.92],[.98,.306,2.20]],.027,cast,zinc,8);}
 });
 blob(prow,[[-.035,.587,.819],[.035,.587,.819]],cast,zinc,.025,{n:7,r0:.004,r1:.004});beam(prow,.80,[[.451,-.004],[.472,.060],[.535,.066],[.553,.003]],()=>[0,0,1],metal);
 if(hi)twin(()=>line(bonnet,fOutline.slice(1,-1).map(([x,d])=>[d,x]),.004,t.tint(paint,.48),t.kit.seal,.007));
 // Rear cast wide end plate, twin red stamped horizontal lens bars.
 blob(stern,[[-.81,.578,.815],[0,.578,.818],[.81,.578,.815]],cast,zinc,.014,{n:hi?18:8,r0:.012,r1:.012});
 twin(()=>{blob(stern,[[.052,.650,.747],[.69,.650,.741]],red,LIGHT,.025,{n:hi?17:8,r0:.012,r1:.012});if(hi)line(stern,[[.08,.693],[.70,.693]],.007,cast,zinc,.031);});
 beam(stern,.79,[[.473,-.004],[.50,.055],[.556,.065],[.583,.004]],()=>[0,0,1],metal);
 // Original US cream molded cockpit contours. The raised back seat and
 // front two bucket seat backs are fixed into the zinc frame.
 box(0,.57,2.46,1.37,.07,1.37,creamDark,uphol);
 box(0,.872,1.75,1.25,.15,.22,cream,uphol);
 for(const x of [-.34,.34]){
  g.loft([[1.98,.24,.59,.74],[2.11,.25,.59,.79],[2.34,.24,.60,.78],[2.42,.23,.61,.73]].map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e:3.6})),{seg:hi?14:8,sub:2,c:cream,m:uphol});
  g.loft([[2.34,.21,.72,.955],[2.42,.245,.72,1.045],[2.50,.235,.72,1.041],[2.55,.205,.73,.983]].map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e:3.8})),{seg:hi?16:8,sub:1,c:cream,m:uphol});
  if(hi)for(let j=0;j<5;j++){const u=x+(j-2)*.075;rod([[u,.79,2.12],[u,.752,2.34]],.005,creamDark,uphol,5);rod([[u,.77,2.38],[u,.968,2.41]],.006,creamDark,uphol,5);}
 }
 box(0,.812,2.83,1.31,.22,.44,cream,uphol);
 g.loft([[2.95,.62,.75,1.015],[3.02,.655,.75,1.055],[3.12,.62,.76,1.047],[3.18,.59,.77,1.016]].map(([d,w,bot,top])=>({x:0,z:dz(d),w,bot,top,e:3.5})),{seg:hi?18:8,sub:1,c:cream,m:uphol});
 if(hi){
 rod([[-.34,.82,1.74],[-.34,1.00,1.92]],.015,cream,uphol,8);const i0=g.n,sw=(a,r)=>[-.34+r*Math.cos(a),.997+r*.82*Math.sin(a),dz(1.924-r*.52*Math.sin(a))];g.tube(range(25,u=>sw(u*Math.PI*2,.135)),.014,.014,{sides:7,c:cream,m:uphol});for(let j=0;j<3;j++)g.tube([sw(j*2*Math.PI/3,.02),sw(j*2*Math.PI/3,.123)],.011,.011,{sides:5,c:cream,m:uphol});if(close)for(let i=i0;i<g.n;i++){const o=i*STRIDE;g.v[o+13]=-.34;g.v[o+14]=.997;g.v[o+15]=dz(1.924);g.v[o+16]=3;}}
 baseDetails(t,fL);
}});
const pPack=tailor(fl,{shape:pshape,wheel,parts:t=>{
 const{ctx,g,G,dz,hi,close,hero,prow,stern,side,bonnet,twin,grid,range,line,mouth,beam,joint,rod,disc,blob,box,drum,paint,PAINT,clear,LENS,LIGHT,satin,gloss,ruby,C}=t,zinc=C(.28,.62,.37),metal=[cast,zinc],dark=[black,satin];
 // Single deep rectangular black grille with the cast zinc border, as on
 // the first physical Fleetside. Hood is fixed; visible cast supercharger.
 blob(prow,[[-.765,.589,.792],[-.41,.568,.819],[.41,.568,.819],[.765,.589,.792]],black,satin,.018,{n:hero?24:hi?15:8,r0:.016,r1:.016,rim:[.027,...metal,.040]});
 beam(prow,.83,[[.448,-.005],[.470,.061],[.541,.070],[.57,-.001]],()=>[0,0,1],metal);
 const scoop=bonnet(.77,0,.007);
 box(0,scoop[1]+.034,.78,.27,.062,.60,paint,PAINT);
 for(const x of [-.080,.080])for(let j=0;j<3;j++)drum([x,scoop[1]+.075,.59+j*.16],'y',[[.031,-.014],[.035,.006],[.026,.018],[.002,.018]],paint,PAINT,hi?14:7);
 twin(()=>{if(hi){
  joint(side,[[1.48,.941],[1.49,.65],[1.54,.40],[2.55,.40],[2.58,.65],[2.58,.945]],.0035,t.tint(paint,.49));
  line(side,[[.24,.786],[1.14,.809],[2.78,.808],[4.66,.811]],.004,cast,zinc,.007);
  for(let j=0;j<4;j++){const d=1.72+j*.076;rod([[.72,.326,d],[.82,.293,d+.045],[.875,.293,d+.075]],.025,cast,zinc,8);}
 }});
 // US late-run notch in the body at rear of the black tonneau; tail plate
 // cast in metal with narrow red horizontal insert and chrome bumper.
 blob(stern,[[-.81,.579,.827],[0,.58,.837],[.81,.579,.827]],cast,zinc,.018,{n:hi?19:8,r0:.012,r1:.012});
 blob(stern,[[-.697,.65,.742],[.0,.65,.745],[.697,.65,.742]],red,LIGHT,.025,{n:hi?18:8,r0:.009,r1:.009});
 beam(stern,.82,[[.476,-.004],[.501,.057],[.555,.069],[.585,.004]],()=>[0,0,1],metal);
 const start=g.n,cap=(d,x,l=0)=>[x,.951+.016*bump(d-3.72,1.0)+l,dz(d)],top=C(.52,.025,.18);
 // Real bed lid is an independent rigid plate. Entire black top and thin
 // underside translate together about its documented front hinge.
 const n=hi?20:8,m=hi?12:6,rm=(v)=>mix(-.82,.82,v);
 grid(g,range(n,u=>range(m,v=>cap(mix(B0+.02,B1-.019,u),rm(v),.015))),blackRoof,top,true);
 grid(g,range(n,u=>range(m,v=>cap(mix(B0+.02,B1-.019,u),rm(v),-.022))),blackRoof,top,false);
 for(const s of [-1,1])grid(g,range(n,u=>[cap(mix(B0+.02,B1-.019,u),s*.82,-.022),cap(mix(B0+.02,B1-.019,u),s*.82,.015)]),blackRoof,satin,s>0);
 for(const d of [B0+.02,B1-.019])grid(g,range(m,v=>[cap(d,rm(v),-.022),cap(d,rm(v),.015)]),blackRoof,satin,d>B0+.04);
 if(hi){const end=B1-.015;rod([[-.09,.939,end],[.09,.939,end]],.012,black,satin,7);}
 if(hero)for(let i=start;i<g.n;i++){const o=i*STRIDE;g.v[o+13]=0;g.v[o+14]=.948;g.v[o+15]=dz(B0+.03);g.v[o+16]=10.5;}
 // Actual fixed dark shallow cargo tray and walls under the opening.
 box(0,.735,(B0+B1)*.5,1.55,.036,B1-B0-.08,blackRoof,C(.65,.03,.22));
 for(const s of [-1,1])box(s*.78,.833,(B0+B1)*.5,.047,.20,B1-B0-.075,blackRoof,satin);
 box(0,.83,B0+.06,1.53,.20,.035,blackRoof,satin);box(0,.83,B1-.04,1.53,.20,.04,blackRoof,satin);
 if(hi)for(let j=-5;j<=5;j++)rod([[j*.12,.764,B0+.12],[j*.12,.764,B1-.10]],.007,lin('#3b3b3c'),satin,6);
 baseDetails(t,pL);
}});
const openers=(kit,api)=>({[fb]:(ctx,parts)=>{
 const{g,bonnet}=ctx,{box,rod,drum,form}=api.tools(ctx),{C,CHROME,pair}=kit,zinc=C(.30,.61,.37),edge=1.55,ey=bonnet(edge,0)[1],D=.76;
 api.lid(ctx,parts,{outline:fOutline,hinge:[7,0,ey-.018,edge],floor:.38,narrow:.56,from:.20,depth:.045,lining:[cast,zinc],ribs:[[.016,[[.13,.35],[.43,.38],[.43,edge-.16],[.13,edge-.13]]]]});
 box(0,.406,D,1.18,.039,edge-.33,cast,zinc);box(0,.485,D,.50,.23,.70,cast,zinc);
 pair(g,()=>{box(.57,.506,D,.034,.16,edge-.41,cast,zinc);form(.24,[[D-.34,.11,.57,.68],[D-.26,.18,.59,.734],[D+.29,.19,.58,.734],[D+.36,.11,.58,.68]],cast,zinc,{e:3,seg:15});for(let j=0;j<4;j++)rod([[.20+j*.032,.735,D-.22],[.20+j*.032,.735,D+.22]],.006,cast,zinc,7);});
 drum([0,.765,D],'y',[[.002,0],[.142,0],[.161,.025],[.161,.043],[.134,.051],[.001,.051]],cast,CHROME,24);
 box(0,.54,.32,.79,.17,.075,cast,zinc);box(0,.515,edge-.10,1.07,.196,.065,cast,zinc);
}});
export const pack={shapes:{...fPack.shapes,...pPack.shapes},wheels:{...fPack.wheels,...pPack.wheels},features:kit=>({...fPack.features(kit),...pPack.features(kit)}),openers};
