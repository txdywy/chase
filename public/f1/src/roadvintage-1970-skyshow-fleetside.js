// Original US 1968 casting editions, not the later RLC/100% reissues.
// 6212 Custom Firebird: transparent windshield, molded cream interior,
// no rare late doorlines, two hood power bulges, opening metal hood.
// 6213 Custom Fleetside: long low El Camino-inspired body, black vinyl
// roof, flush black hinged bed tonneau, original notch and zinc tail panel.
import{tailor,shell,lipOver}from'./road100-tailor.js?v=1';
import{fit}from'./road100-sport.js?v=1';
import{five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';
import{parts26}from'./road26f.js?v=3';
import{skyShowRamp}from'./roadvintage-1970-skyshow-ramp.js?v=1';
import{lin,STRIDE}from'./mesh.js?v=5';
const fl='vintage-6436-us-fleetside-red';
const oldShell={...shell,eliteCompactLOD:true,ownDoors:true,eye:.095,clearance:.032,sill:.296,fairing:.072,crisp:.012,sidewall:[.007,.008],arches:[[.345,.012,0,1],[.37,.014,0,1]],well:.52};
const pFront=.86,pWB=2.91,pRear=pFront+pWB,pL=4.85,B0=2.80,B1=4.72;
const pshape=fit({...oldShell,front:pFront,length:pL,shoulder:[.068,.052],
 body:[[0,.790,.788,.833],[.09,.836,.831,.856],[.25,.876,.869,.883],[.50,.91,.902,.915],[.86,.937,.929,.932],[1.14,.947,.938,.938],[1.43,.95,.941,.94],[1.73,.95,.94,.94],[2.08,.95,.94,.942],[2.41,.949,.942,.947],[2.78,.953,.946,.951],[3.04,.965,.955,.954],[3.39,.973,.965,.963],[3.77,.979,.971,.972],[4.08,.977,.967,.968],[4.44,.956,.949,.950],[4.72,.921,.917,.919],[4.85,.889,.884,.883]],
 nose:[[.30,.08],[.37,.038],[.52,.008],[.72,.009],[.83,.023]],tail:[[.30,.079],[.43,.033],[.65,.007],[.79,.012],[.87,.018]],sweep:[.025,.025],
 roof:[[1.43,.94],[1.57,1.07],[1.75,1.22],[1.97,1.365],[2.15,1.416],[2.36,1.415],[2.55,1.367],[2.67,1.20],[2.80,.95]],
 cabin:{a:1.43,b:1.99,c:2.52,d:2.80,base:.734,roof:.55,door:2.47,quarter:2.53,sideOpen:true,periodSeat:true,crown:.029,round:.063,blend:.15,margin:[.93,.86],header:.058,trim:.014,low:.046,glassTint:'#9bada7',flat:true,screenInset:[[.04,.94],[.08,.91]]},seat:2.24,trimming:['#252529','#1c1c20',true],columns:15,
 lid:{start:B0,end:B1,half:d=>.811-.018*bump(d-4.69,.13),open:.61,c:'#272729',m:[.65,.04,.24]},
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.062*bump(x,.20)*smooth((d-.37)/.12)*smooth((1.14-d)/.12);},
 sideWidth(d,y,{w,t,top,axles}){return w-.018-.028*t*t+.020*bump(d-pFront,.43)+.024*bump(d-pRear,.49)+lipOver(axles,d,y,top,.014);},hem:(d,o)=>Math.max(.296,o),floor:()=>.295},[.322,.350])(pWB);
const wheel={...five,count:5,holes:[.128,.048,1.18],width:.028,lip:.027,dish:.028,bright:true,polished:true,hub:true,taper:[1.18,.88,1,1.22],cap:'#d7dbdc',tone:'#bfc4c4',caliper:'#383738',front:{...five,count:5,holes:[.122,.044,1.18],width:.026,lip:.025,dish:.023,bright:true,polished:true,hub:true,cap:'#d7dbdc',taper:[1.16,.90,1,1.20],tone:'#bfc4c4'}};
const black=lin('#1c1c1d'),cast=lin('#c2c3c1'),red=lin('#ac3029'),cream=lin('#dcd0b4'),creamDark=lin('#bcb097'),blackRoof=lin('#242426');
function ring(t){const{ctx,G,hi}=t;{const{hoop}=parts26(t.kit);for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(hi?ctx:{...ctx,hi:true},k,hi?[[R-.018,.001],[R-.020,.004],[R-.033,.004],[R-.035,.001]]:[[R-.020,.003],[R-.033,.003]],[.72,.016,.020],t.kit.enamel,hi?undefined:10);}}}
function baseDetails(t,length){
 const {ctx,g,G,hi,far,box,rod,drum,C}=t,zinc=C(.3,.63,.37);
 if(!far){box(0,.29,length*.50,1.43,.037,length*.64,cast,t.kit.METAL);if(hi)for(const d of [G.S.front,G.S.front+G.WB])rod([[-.61,.30,d],[.61,.30,d]],.026,cast,zinc,8);}
 ring(t);
}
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
 blob(stern,[[-.697,.65,.742],[.0,.65,.745],[.697,.65,.742]],red,C(.52,.03,.24),.025,{n:hi?18:8,r0:.009,r1:.009});
 blob(stern,[[-.73,.57,.635],[0,.57,.637],[.73,.57,.635]],black,satin,.041,{n:hi?16:7,r0:.006,r1:.006});
 beam(stern,.82,[[.476,-.004],[.501,.057],[.555,.069],[.585,.004]],()=>[0,0,1],metal);
 // Do not create the 1968 tonneau or its hinge. The two slots in
 // the red bed and actual removable orange track accessory replace it.
 skyShowRamp(t,false);
 baseDetails(t,pL);
}});

export const pack={...pPack,openers:()=>({[fl]:()=>{}})};
